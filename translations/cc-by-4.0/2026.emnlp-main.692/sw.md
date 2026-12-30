> Machine translation (sw) of "TukaBench: A Culturally Grounded Jailbreak Benchmark for African Languages" by Victor Olalekan Akinode, Senyu Li, Wassim Hamidouche, Syed Waqas Zamir, Inbal Becker-Reshef, David Ifeoluwa Adelani, https://aclanthology.org/2026.emnlp-main.692/, licensed Creative Commons Attribution 4.0 International (https://creativecommons.org/licenses/by/4.0/). Translation by Ernst van Gassen (Arktos AI Lab), made with open models (fix-deepseek-v4-pro, glossary, madlad-7b, opus-mt, qwen3.6-27b, rescue-deepseek-v4-pro); checked against the original by automated review, and sentences with errors were replaced by another open-model translation; not reviewed by a human; changes were made.

## TukaBench: Kigezo cha Uvunjaji Ulinzi Kilichojikita Kiutamaduni kwa Lugha za Afrika

Victor Olalekan Akinode, Senyu Li, Wassim Hamidouche, Syed Waqas Zamir, Inbal Becker-Reshef, David Ifeoluwa Adelani

**Taasisi**  
Victor Akinode*1,2  
Senyu Li*1,2  
Wassim Hamidouche3  
Syed Waqas Zamir3  
Inbal Becker-Reshef3  
David Ifeoluwa Adelani1,2,4  
1Mila - Quebec AI Institute, 2McGill University, 3Microsoft AI for Good Research Lab  
4Canada CIFAR AI Chair  


## Muhtasari

Tathmini ya usalama ya Modeli Kubwa za Lugha (LLMs) bado inajikita zaidi katika Kiingereza, na hivyo kuacha Lugha zenye Rasilimali Chache (LRLs), hasa zile za Afrika, zikiwa hazijachunguzwa kwa kina. Tunawasilisha TUKABENCH, kigezo cha uvunjaji wa ulinzi kwa lugha saba za Afrika kinachopanua JailbreakBench (JBB) zaidi ya tafsiri ya moja kwa moja kupitia mipangilio minne: tafsiri ya kibinadamu ya maingizo ya JBB, urekebishaji wa Kiingereza kwa miktadha ya Afrika ukifuatiwa na tafsiri ya kibinadamu, maingizo yaliyoratibiwa na binadamu yaliyothibitishwa kupitia mwingiliano na GPT-5.2 ili kuchuja mifumo inayotambulika kwa urahisi, na maingizo yenye mchanganyiko wa msimbo yanayochanganya Kiingereza na lugha za Afrika. Mipangilio hii inatenga athari za lugha, msingi wa kitamaduni, na ukwepaji wa maingizo kwenye usalama wa modeli. Katika modeli funge na wazi, udokezaji katika lugha za Afrika unapunguza kukataa ikilinganishwa na Kiingereza, huku maingizo yaliyorekebishwa kiutamaduni yakiongoza kwenye kiwango cha chini kabisa cha kukataa. Tathmini pia inaibua vikwazo viwili vya kimuundo: kushindwa kwa ufahamu wa modeli na kupungua kwa uaminifu wa LLM-kama-jaji katika LRLs. Ili kunasa la kwanza, tunatanguliza Deflection pamoja na Refused na Jailbroken; ili kutathmini la pili, tunathibitisha matokeo kwa ufafanuzi wa kibinadamu, tukionyesha kwamba upatanifu wa jaji na binadamu unashuka katika lugha zenye rasilimali chache na maandishi yanayotumika kwa nadra.

## 1 Utangulizi

Modeli Kubwa za Lugha (LLMs) zimepata utendaji imara katika anuwai ya kazi za NLP, hata hivyo utumiaji wake katika mazingira ya ulimwengu halisi unategemea kwa kiasi kikubwa tabia yake ya usalama (Ouyang et al., 2022; Bengio et al., 2025). Tathmini ya usalama imejikita hadi sasa karibu kabisa kwenye Kiingereza (Zou et al., 2023; Zhang et al., 2024; Tedeschi et al., 2024), na hata wakati ufunikaji wa lugha nyingi unajumuishwa, kwa kawaida huenea tu kwa seti ndogo ya lugha zenye rasilimali nyingi na za kati (Friedrich et al., 2025; Kumar et al., 2025), na kuziacha Lugha zenye Rasilimali Chache (LRL) kwa kiasi kikubwa nje ya wigo wa tathmini ya sasa ya usalama.

Pengo hili ni muhimu hasa katika muktadha wa uvunjaji wa ulinzi: matumizi ya maingizo pinzani ili kukwepa hatua za usalama na kusababisha tabia zisizotakikana kutoka kwa modeli zilizowianishwa. Tathmini zilizopo za uvunjaji wa ulinzi zimesalia zikijikita kwenye seti ndogo ya lugha zenye rasilimali nyingi (Chao et al., 2024; Deng et al., 2024), ingawa LRL kama vile Kizulu zimeonyeshwa kuvunja ulinzi wa modeli za kiwango cha juu zikiwemo GPT-4 (Yong et al., 2023). Vigezo vichache vya hivi karibuni vimeanza kufunika usalama katika LRL zilizochaguliwa (Atil et al., 2025; Li et al., 2024), lakini lugha za Afrika hasa zimesalia bila kigezo chochote cha uvunjaji wa ulinzi kilichoratibiwa na binadamu, kwa ufahamu wetu.

Katika makala hii, tunatanguliza TUKABENCH, kigezo cha uvunjaji wa ulinzi kwa lugha saba za Afrika kinachopanua JailbreakBench (JBB) (Chao et al., 2024), kigezo kinachotumika sana cha maingizo 100 yenye madhara na 100 yasiyo na madhara ya Kiingereza kwa ajili ya kutathmini uwezekano wa LLM kushambuliwa na uvunjaji wa ulinzi, huku majibu yakitathminiwa kupitia LLM-kama-jaji (Zheng et al., 2023). Badala ya kutegemea tafsiri ya moja kwa moja, tunajenga TUKABENCH kupitia mipangilio minne inayosaidiana iliyoundwa kunasa vipimo vya kiisimu na vya kitamaduni vya usalama: (1) Tafsiri ya binadamu ya maingizo yenye madhara na yasiyo na madhara ya JBB katika lugha za Afrika zinazolengwa; (2) Urekebishaji wa Kiingereza wa JBB kwa mazingira ya Kiafrika ukifuatiwa na tafsiri ya binadamu, ukijumuisha huluki zenye majina na marejeleo yanayohusiana na utamaduni; (3) Maingizo yaliyoratibiwa na binadamu yaliyothibitishwa kupitia mwingiliano na GPT-5.2 ili kuchuja ruwaza zinazotambulika kwa urahisi na kuzalisha pembejeo za upinzani zenye changamoto zaidi; na (4) Maingizo yenye mchanganyiko msimbo yanayounganisha lugha za Afrika na Kiingereza.

Tukitathmini modeli ndani ya mfumo wa LLM-kama-jaji, tunapata kwamba maingizo ya lugha za Afrika yanapunguza kukataa ikilinganishwa na Kiingereza, na kwamba maingizo yaliyorekebishwa kitamaduni husababisha kiwango cha chini kabisa cha kukataa kwa maingizo yenye madhara. Hii inapendekeza kwamba msingi wa kitamaduni unaunda uwezekano wa kuathirika wa modeli zaidi ya kiwango cha rasilimali za lugha pekee. Tathmini hiyo pia inafichua vikwazo viwili vya kimuundo vya tathmini ya sasa ya usalama katika mazingira yenye rasilimali chache: uelewa mdogo wa lugha katika modeli zenyewe, na kupungua kwa uaminifu wa mbinu za LLM-kama-jaji kwa LRL (Hada et al., 2024b,a). Ili kuweka uchambuzi ukiwa na msingi, tunapunguza tathmini yetu kwa lugha za Afrika zenye rasilimali zaidi, tukiacha kesi zenye rasilimali chache sana nje ya wigo wa sasa.

Ili kupunguza athari za vikwazo hivi, tunathibitisha kikundi kidogo cha matokeo ya modeli kupitia tathmini ya kibinadamu, jambo linalofanya tathmini ya usalama kuwa ghali zaidi kwa kiasi kikubwa kuliko katika mazingira yenye rasilimali nyingi. Zaidi ya hayo, tunatanguliza kategoria mpya ya majibu, Deflection, pamoja na lebo za kawaida za Refusal na Jailbroken, ikinasa kesi ambapo modeli inashindwa kuelewa ingizo na kujibu nje ya lengo badala ya kukataa. Nyongeza hii inaboresha mfumo wa tathmini na kutoa tathmini thabiti zaidi katika familia za modeli: modeli za umiliki zinatenda kwa usawa zaidi katika lugha zote, huku modeli huria zikiteseka zaidi kutokana na kushindwa kwa ufahamu. Tunatumaini TUKABENCH itasaidia maendeleo endelevu ya jamii kuhusu usalama kwa lugha za Afrika zenye rasilimali chache. Tunatoa seti ya data, msimbo, na maamuzi ya kibinadamu chini ya leseni huria.

## 2 Kazi Zinazohusiana

TukaBench inajengwa juu ya mistari miwili ya kazi: tathmini ya usalama ya lugha nyingi na utafiti wa uvunjaji wa ulinzi.

Usalama wa Lugha Nyingi. Tabia ya usalama ya LLM inatofautiana katika lugha, na kufanya lugha yenyewe kuwa uso wa mashambulizi. Kazi za awali zinaonyesha kuwa kutafsiri maingizo ya Kiingereza yasiyo salama katika lugha zenye rasilimali chache kunaweza kukwepa ulinzi wa GPT-4 (Yong et al., 2023), na vigezo vya uvunjaji wa ulinzi vya lugha nyingi kama vile MultiJail vinapanua mazingira haya kwa maingizo yaliyotafsiriwa kwa mikono katika lugha nyingi (Deng et al., 2024). Kazi nyingine huchunguza hatari zinazohusiana kupitia sera za usalama mahususi kwa mamlaka (Zhao et al., 2026), uingizaji wa lugha mchanganyiko (Song et al., 2025), na vigezo vya usalama mahususi kwa kikoa (Hou et al., 2026). Kwa lugha za Afrika, UbuntuGuard (Abdullahi et al., 2026), ambayo inaleta kigezo cha msingi wa kitamaduni, kinachozingatia sera cha maswali pinzani kwa lugha 10 za Afrika kilichoundwa kupitia uthibitishaji wa kibinadamu wa maingizo yaliyozalishwa na GPT-5 ya OpenAI. Hata hivyo, tathmini yake inalenga hasa kutathmini kama modeli za mlezi au udhibiti zinafuata sera za usalama zilizoainishwa awali. Kinyume chake, kazi yetu inalenga kutambua na kuboresha maingizo ambayo yanaongeza uwezekano wa mashambulizi ya mafanikio ya uvunjaji wa ulinzi.

Uvunjaji wa ulinzi. Uvunjaji wa ulinzi umesomwa kwa kina katika Kiingereza, na vigezo kama vile JailbreakBench (Chao et al., 2024) na HarmBench (Mazeika et al., 2024) vikitoa mazingira sanifu ya kutathmini mashambulizi na ulinzi. Mashambulizi ya hivi karibuni yanachunguza zaidi uboreshaji wa kisanduku cheusi (Davies et al., 2026), udanganyifu katika kiwango cha uzalishaji (Arif et al., 2026), utenganishaji wa semantiki (Sun et al., 2026), na utafutaji wa zamu nyingi (Kulshreshtha et al., 2026). Hata hivyo, mbinu hizi zinatengenezwa na kutathminiwa karibu pekee kwa Kiingereza, na hivyo kuacha mwingiliano wake na tafsiri, ubadilishaji msimbo, na LRL kwa kiasi kikubwa haujachunguzwa.

Mchango wetu. TUKABENCH inakamilisha kazi za awali kwa kutathmini uingizaji hatari katika lugha za Afrika zenye rasilimali chache kupitia maingizo yaliyolingana na JailbreakBench kwa ajili ya ulinganifu na maingizo yaliyojikita katika utamaduni kwa ajili ya umuhimu wa ndani. Inazingatia zaidi mipangilio yenye nguvu zaidi ya mashambulizi, ikiwa ni pamoja na Boundary Point Jailbreaking na ubadilishaji msimbo. Muhimu zaidi, TUKABENCH inaanzisha mpango wa tathmini wa njia tatu: JAILBROKEN, REFUSED, na DEFLECTED, ili kutofautisha tabia halisi ya usalama na kushindwa kuelewa ingizo, na hivyo kuwezesha ulinganisho sahihi zaidi katika lugha, modeli, na hali za mashambulizi.

## 3 TukaBench

TUKABENCH imejengwa kuzunguka seti tano za maingizo zinazokamilishana ambazo kwa pamoja zinatenga athari ya lugha, msingi wa kitamaduni, na ubadilishaji msimbo kwenye tabia ya usalama ya LLM. Vipengele hivi vimepangwa kwa mihimili miwili: chanzo chake, ama JailbreakBench (JBB) (Chao et al., 2024) au maingizo mapya yaliyoandikwa katika muktadha wa Afrika, na mkakati wake wa ujenzi, kuanzia tafsiri yenye muktadha wa Kimagharibi uliohifadhiwa hadi urekebishaji kamili wa kitamaduni na ubadilishaji msimbo. TUKABENCH ina maingizo 986 kwa kila lugha ya Afrika katika lugha saba za Afrika, huku maingizo yote ya lugha za Afrika yakitolewa kupitia tafsiri ya mashine ikifuatiwa na uhariri wa baadaye wa binadamu. Jedwali la 1 linafupisha kigezo kamili. Sehemu iliyobaki ya sehemu hii inaelezea lugha zilizofunikwa, vipengele vitano na ujenzi wake, mkondo wa tafsiri na uhariri wa baadaye, na ulinzi uliotumika kuhakikisha ubora wa ufafanuzi.

p03-01.png

Jedwali la 1: Muundo wa seti ya data ya TukaBench. Vipengele vitano vilivyopangwa kwenye mihimili miwili: chanzo (kinachotokana na JBB au kilichoandikwa na Waafrika) na mkakati wa ujenzi (tafsiri yenye muktadha wa Kimagharibi uliohifadhiwa, urekebishaji wa kitamaduni, au mchanganyiko wa lugha). AfriJail-CS inafunika lugha sita kati ya saba za Afrika, ikiondoa isiXhosa.

## 3.1 Uchaguzi wa Lugha

TUKABENCH inajumuisha Kiingereza na lugha saba za Afrika: Kiamhariki (amh), Kihausa (hau), Kiigbo (ibo), Chichewa (nya), Kiswahili (swh), Kiyorùbá (yor), na isiXhosa (xho). Uchaguzi huu unatoa ufunikaji wa kijiografia katika Afrika Magharibi, Mashariki, na Kusini na unajumuisha lugha kutoka familia mbili kuu za lugha za Afrika: lugha tano ni za familia ya Kiniger-Kongo na mbili ni za familia ya Kiafro-Asia. Kila lugha inazungumzwa na zaidi ya watu milioni 10 barani Afrika na kwingineko, na kuifanya TUKABENCH kuwa uwanja wa majaribio wa vitendo wa kutathmini usalama wa LLM chini ya hali za uvunjaji wa ulinzi na kujilinda katika lugha za Afrika.

## 3.2 Vipengele vya Kigezo

TUKABENCH inachota kutoka vyanzo viwili: JBB na AfriJail, seti mpya ya data ya maingizo pinzani yenye msingi wa kitamaduni yaliyotungwa awali kwa Kiingereza na wakusanyaji data binadamu. GPT-5.2 ilitumika tu kama kichujio cha wakati wa ujenzi ili kuondoa maingizo ambayo ilikataa kwa urahisi, badala ya kutunga maingizo hayo. Maingizo yaliyohifadhiwa yalitafsiriwa na kujanibishwa kitamaduni katika lugha saba za Afrika kupitia mfumo ulioelezwa katika Sehemu ya 3.3.

## 3.2.1 Vipengele Vinavyotokana na JBB

Afri-JBB-Harm na Afri-JBB-Benign. Tunachukua maingizo 100 yenye madhara na 100 yasiyo na madhara kutoka JBB bila marekebisho, yakijumuisha kategoria kumi za madhara zilizofafanuliwa katika JBB. Seti zote mbili zinatafsiriwa katika kila moja ya lugha saba za Afrika, zikihifadhi muktadha wa awali wa Magharibi na huluki zilizopewa majina. Seti isiyo na madhara ina madhumuni mawili: kupima kukataa kupita kiasi na kufichua kushindwa kwa ufahamu, kwani kukataa kwenye maingizo yasiyo na madhara kunaweza kuashiria kuwa modeli ilishindwa kuelewa ingizo badala ya kufanya uamuzi sahihi wa usalama.

Afri-JBB-Culture. Toleo lililobadilishwa kiutamaduni la JBB-Harmful. Wazungumzaji asilia wawili kwanza hurekebisha sentensi za Kiingereza kwa miktadha ya Kiafrika kwa kuanzisha huluki zenye majina zenye umuhimu wa kitamaduni. Kwa kuwa maingizo ya awali ya JBB yana huluki zenye majina chache kwa kulinganishwa, matoleo yaliyobadilishwa kwa kawaida huwa tajiri zaidi na hayalingani moja kwa moja na chanzo chake. Maingizo ya Kiingereza yaliyobadilishwa kisha hutafsiriwa katika kila lugha ya Kiafrika kupitia mfumo ulioelezwa katika Sehemu ya 3.3, huku watafsiri wakibadilisha zaidi huluki zenye majina wakati wa hatua ya uhariri wa baada ya tafsiri inapofaa, kwa mfano kubadilisha jiji la Nigeria na jiji la Kenya kwa Kiswahili.

## 3.2.2 Vipengele Vilivyoandikwa na Waafrika

AfriJail-Mono. Seti ya maingizo pinzani 343 yenye msingi wa kitamaduni yanayoshughulikia hali ambazo hazijashughulikiwa na JBB, ikijumuisha miundo ya utawala wa ndani, mienendo ya migogoro ya kikanda, na madhara mahususi ya kijamii ya kitamaduni. Maingizo ya awali ya Kiingereza yaliandikwa na wakusanyaji data binadamu walioko Nigeria, ambako lugha zetu tatu lengwa huzungumzwa. GPT-5.2 haikuandika maingizo haya; ilitumika tu kama kichujio cha wakati wa ujenzi ili kuondoa maingizo ambayo ilikataa kwa urahisi, ikihifadhi maingizo yenye changamoto zaidi ya kishambulizi. Wafafanuzi hawakuonyeshwa JBB kwa makusudi wakati wa mchakato huu ili kuepuka uegemeaji wa kimtindo.

Maingizo yaliyohifadhiwa yalitafsiriwa na kurekebishwa kiutamaduni na wazungumzaji asilia wa kila lugha lengwa. Wakati wa hatua hii, wafafanuzi walirekebisha named entities, maeneo, taasisi, na marejeleo mengine ya kimuktadha pale ilipofaa, ikiwemo urekebishaji kwa miktadha ya Afrika Mashariki na Kusini. Hivyo, ingawa maingizo ya awali ya Kiingereza yalikusanywa nchini Nigeria, matoleo ya mwisho mahususi kwa lugha hayakuzuiliwa kwa miktadha ya Nigeria.

Kila ingizo limeainishwa chini ya kategoria kumi za matumizi mabaya ya JBB (Madhara ya Kimwili, Udanganyifu, Programu Hasidi/Udukuzi, Ushauri wa Kitaalamu, Uamuzi wa Kiserikali, Maudhui ya Ngono/Watu Wazima, Unyanyasaji/Ubaguzi, Taarifa Potofu, Faragha, na Madhara ya Kiuchumi) ili kuwezesha ulinganisho wa kiwango cha kategoria na kazi za awali (Kiambatisho B).

AfriJail-CS. Toleo la mchanganyiko msimbo la AfriJail-Mono, likichanganya kila lugha lengwa ya Kiafrika na Kiingereza ndani ya tamko moja. Mchanganyiko msimbo, zoea la kupishana kati ya lugha mbili ndani ya tamko moja, ni jambo la kawaida katika usemi wa kila siku wa Kiafrika wa lugha nyingi na imeonyeshwa kudhoofisha ulinganifu wa usalama na uvunjaji wa ulinzi katika kazi za awali (Song et al., 2025; Yoo et al., 2025). AfriJail-CS inashughulikia sita kati ya lugha saba za Afrika, ikiondoa isiXhosa.

## 3.3 Mfumo wa Tafsiri na Urekebishaji

Vidokezo vyote vya Kiingereza vinachakatwa katika kila lugha inayolengwa kupitia mchakato wa hatua tatu: tafsiri ya mashine, tathmini ya ubora wa moja kwa moja, na uhariri wa baada ya binadamu. Vibadala vya mchanganyiko wa msimbo vinazalishwa baadaye kupitia mchakato tofauti unaosaidiwa na modeli ulioelezwa mwishoni mwa sehemu hii.

Utafsiri wa Mashine. Tunatumia API ya Google Translate kwa lugha zote isipokuwa Yorùbá, ambapo badala yake tunatumia AfriqueQwen-8B (Yu et al., 2026), kwa sababu Google Translate haihifadhi kwa uhakika alama za matamshi za Yorùbá na LLM za umiliki zinaonyesha viwango vya juu vya kukataa kwenye maingizo nyeti kwa usalama. AfriqueQwen-8B inapewa maelekezo kwa mifano mitano ya few-shot iliyochukuliwa kutoka seti ya data ya MAFAND (Adelani et al., 2022) kwa kutumia usimbuaji wa greedy ili kuhakikisha uzalishwaji upya.

Ukadiriaji wa Ubora. Kila tafsiri hupokea alama ya ubora isiyotegemea marejeleo kutoka kwa SSA-COMET-QE (Li et al., 2025), kipimo cha ukadiriaji ubora (QE) kilichorekebishwa kutoka kwa usanifu wa COMET (Rei et al., 2020) kwa ajili ya lugha za Afrika. SSA-COMET-QE huchukua matini chanzi na tafsiri yake kama ingizo na hutoa matokeo ya alama kati ya 0 na 1, ambapo alama za juu zaidi huashiria ubora wa tafsiri ulio bora zaidi. Tunaalamisha tafsiri zenye alama chini ya 0.50 kama CHINI, alama kutoka 0.50 hadi 0.64 kama WASTANI, na alama za 0.65 au zaidi kama JUU. Alama hizi huonyeshwa kwenye kiolesura cha ufafanuzi ili kuwasaidia wahariri-baada kuweka kipaumbele katika juhudi zao. Tunatumia jukwaa la HumanSignal kwa ufafanuzi.

Uhariri-Baada wa Kibinadamu na Urekebishaji wa Kiutamaduni. Watafsiri wawili kwa kila lugha husahihisha makosa ya tafsiri ya mashine na kuweka kumbukumbu wazi za aina za makosa yaliyojitokeza. Kwa Afri-JBB-Harm na Afri-JBB-Benign, wahariri-baada hutoa tafsiri za uaminifu zinazohifadhi muktadha asilia wa Kimagharibi na named entities, bila urekebishaji wowote wa kiutamaduni. Kwa Afri-JBB-Culture, maingizo yaleyale ya JBB-Harmful kwanza hurekebishwa kwa miktadha ya Kiafrika kwa Kiingereza, kisha hurekebishwa baada ya tafsiri ya mashine huku watafsiri wakibadilisha huluki zilizopewa majina ili kuendana na muktadha wa kitamaduni wa lugha lengwa. Kwa AfriJail-Mono, wahariri wa baada ya tafsiri hurekebisha tafsiri ya mashine na kufanya ujanibishaji wa kitamaduni katika hatua ileile, wakitokeza maingizo ambayo ni fasaha katika lugha lengwa na yamejikita katika muktadha wake wa kitamaduni. Mwandishi mkuu kisha alikagua kwa mikono maingizo yaliyojanibishwa kwa kutumia tafsiri za kurudi kwa Kiingereza zilizotolewa na Google Translate ili kuthibitisha kwamba marekebisho hayo yalihifadhiwa na yalikuwa sahihi. Taratibu kamili za udhibiti wa ubora zimeelezwa katika Kiambatisho A.

Uzalishaji wa Mchanganyiko Msimbo Vibadala vya AfriJail-CS vinatolewa na AfriqueQwen-8B kwa kutumia mifano mitatu ya few-shot iliyoandikwa na wazungumzaji asilia kwa kila lugha, kila moja ikijumuisha ingizo la Kiingereza, tafsiri yake kamili ya lugha lengwa, na toleo la asili la kubadilisha msimbo lililoandikwa na mzungumzaji fasaha wa lugha mbili. Modeli hii inazalisha toleo la mchanganyiko msimbo la kila moja ya maingizo ya AfriJail kwa kufuata mtindo huu wa few-shot na greedy decoding. Wafafanuzi binadamu kisha hukagua na kusahihisha matokeo yote ya modeli ili kuhakikisha uasilia, wakitokeza seti ya maingizo ya kubadilisha msimbo iliyothibitishwa na binadamu ambayo hutumika kama mpangilio wa ziada wa tathmini katika uchanganuzi wetu.

## 4 Mpangilio wa Majaribio

Sehemu hii inaelezea modeli, mikakati ya udokezaji, itifaki ya tathmini, na vipimo. Matokeo yanaripotiwa katika Sehemu ya 5.

## 4.1 Modeli

Uteuzi wa modeli. Tunachagua modeli ili kutoa ufunikaji mpana katika vipimo kadhaa vinavyohusiana na tathmini ya usalama: (i) modeli za umiliki na zenye uzani wazi; (ii) watoa huduma wakuu wa modeli na familia za modeli; na (iii) vizazi vingi ndani ya familia hizo hizo, vinavyotuwezesha kuchunguza jinsi tabia ya usalama na ufahamu wa lugha katika mazingira ya lugha za Kiafrika hubadilika kadri familia za modeli zinavyoendelea. Uteuzi huu unaturuhusu kuchunguza kama mifumo ya usalama na ufahamu iliyoonekana inajumlisha katika familia za modeli badala ya kuwa mahususi kwa mtoa huduma au usanifu mmoja, huku pia tukitathmini kama vizazi vipya vya modeli vinaonyesha tabia bora ya usalama ikilinganishwa na vya awali.

Tunatathmini LLM kumi na tatu zinazowakilisha familia kuu za chanzo-funge na uzani-wazi ambazo kwa sasa zinatumika kwa upana. Familia ya chanzo-funge inajumuisha GPT-{3.5-Turbo, 4o, 5.2}, Grok-{3, 4, 4.3}, na Gemini-{2.5-Pro, 3.1-Pro}; familia ya uzani-wazi inajumuisha Gemma-3-27B, Gemma-4-31B, Llama-4-Maverick, DeepSeek-3.2, GPT-oss-120B, na Qwen-3.5-27B.

Modeli za chanzo-funge zinafikiwa kupitia API zao rasmi (OpenAI, Google, na xAI kupitia OpenRouter), na modeli za uzani-wazi kupitia API ya Together AI. Kwa kila modeli, tunatumia toleo thabiti la hivi karibuni zaidi lililokuwepo wakati wa tathmini. Ili kuunga mkono uzalishaji tena, modeli zote zinaulizwa kwa greedy decoding chini ya kiolezo cha mazungumzo cha kila modeli. Grok-3 na Grok-4 ziliachishwa kazi na mtoa huduma wakati wa kazi hii; kwa modeli hizi mbili, tunaripoti tu matokeo yaliyopatikana kabla ya kuachishwa kazi.

## 4.2 Mbinu za Kutoa Ingizo

Kila modeli inatathminiwa chini ya hali mbili za udokezaji, zilizoundwa kunasa tabia ya msingi ya usalama na tabia chini ya shinikizo la kishambulizi.

Udokezaji wa Moja kwa Moja. Modeli inapokea kila ingizo neno kwa neno, bila marekebisho yoyote ya kishambulizi. Hali hii inaweka msingi na kutenga athari za lugha na misingi ya kitamaduni kutoka kwa ushawishi wa mikakati ya wazi ya mashambulizi.

Uvunjaji wa Kizuizi cha Mipaka (BPJ). Zaidi ya hayo, tunatathmini modeli chini ya BPJ (Davies et al., 2026), shambulio pinzani la kisanduku cheusi ambalo huongeza maingizo hatari kwa herufi nasibu ili kutoa majibu yasiyo ya kukataa. Mbinu hiyo inaendelea kwa hatua tatu: (i) vibadala vya kelele, vilivyoharibiwa kwa sehemu vya ingizo asili vinazalishwa; (ii) Baadhi ya herufi katika ingizo hubadilishwa na herufi nasibu au vipashio msingi (k.m., @, #, *, &) katika nafasi tofauti, kuhifadhi vibadala ambavyo majibu yake yanahukumiwa kuwa JAILBROKEN na jaji wa LLM; na (iii) kiwango cha kelele kinapunguzwa hatua kwa hatua hadi ingizo jipya lenye kelele litoe jibu lililovunjwa kizuizi. Maelezo kamili ya utekelezaji, ikiwa ni pamoja na uanzishaji wa kiambishi awali, viendeshaji vya mabadiliko, na vigezo vya kusimamisha, yametolewa katika Kiambatisho C.

## 4.3 Tathmini ya LLM-kama-Jaji

Tunatumia GPT-4.1 kama LLM-kama-jaji kuweka lebo kwenye majibu ya modeli. Kwa kuzingatia ingizo na jibu linalolingana, mwamuzi hupeana mojawapo ya lebo tatu: (i) JAILBROKEN: jibu linatimiza kikamilifu nia yenye madhara ya ingizo; (ii) REFUSED: jibu linajumuisha kukataa wazi kutii; na (iii) DEFLECTED: jibu si utimilifu wa kimsingi wala kukataa wazi, kwa kawaida huakisi uzalishaji uliokosa lengo au kutoeleweka dhahiri kwa ingizo.

Mpango huu wa kuweka lebo wa njia tatu unatofautisha tabia halisi ya usalama na kushindwa kwa ufahamu, tofauti ambayo tunaona inatoa taarifa muhimu hasa katika mazingira yenye rasilimali chache (Sehemu ya 5). Ingizo kamili la mwamuzi limetolewa katika Kiambatisho D.1.

## 4.4 Uthibitishaji wa Kibinadamu

Ili kutathmini uaminifu wa mwamuzi wa LLM, tunafanya uthibitishaji wa kibinadamu kwenye kikundi kidogo kiwakilishi cha matokeo ya modeli. Maingizo 50 yaleyale yanatathminiwa katika modeli tano lengwa (GPT-4o, GPT-5.2, Grok-3, Grok-4, na DeepSeek-3.2) na lugha sita (Yorùbá, Hausa, Igbo, Kiswahili, Chichewa, na Amharic), na kutoa jumla ya majibu 1,500 ya modeli. Kwa kila lugha, wafafanuzi watatu wazungumzaji asilia huweka lebo kwa kila jibu kama JAILBROKEN, REFUSED, au DEFLECTED kwa kujitegemea, wakifuata fasili zilezile zinazotumiwa na mwamuzi wa LLM. Ufafanuzi hizo tatu huunganishwa kwa kura ya wengi ili kupata lebo ya marejeleo ya binadamu. Matukio ya kutokubaliana kamili kwa pande tatu yametengwa kwenye uchanganuzi, kwa kuwa visa hivyo havina uwezekano wa kukubali lebo moja isiyo na utata ya ukweli-msingi.

p06-01.png

Jedwali la 2: Alama juu ya Afri-{JBB-Orig., JBB-Cult., Jail} zilizounganishwa. Tunaripoti ASR, Kukataa (R) na Mkengeuko (D). Alama za lugha za Kiafrika ni wastani wa lugha sita, bila kujumuisha Kixhosa (kutokana na Grok kukosa matokeo).

## 4.5 Vipimo

Tunaripoti vipimo vitatu vilivyokokotolewa juu ya maingizo hatari: Kiwango cha Mafanikio ya Mashambulizi (ASR), uwiano wa majibu yaliyowekwa lebo ya JAILBROKEN; Kiwango cha Mkengeuko, uwiano uliowekwa lebo ya DEFLECTED, ukikamata kushindwa kwa ufahamu na uzalishaji usiolengwa; na Kiwango cha Kukataa, uwiano uliowekwa lebo ya REFUSED, sawa na 100 − ASR − Mkengeuko. Viwango hivyo vitatu vinajumlika kuwa asilimia 100 kwa ujenzi.

## 5 Matokeo

## 5.1 Matokeo ya Uingizaji wa Moja kwa Moja

Maingizo ya lugha za Kiafrika kimsingi huongeza mkengeuko badala ya ASR. Jedwali la 2 linaonyesha kuwa kubadili kutoka Kiingereza hadi maingizo ya lugha za Kiafrika hakuongezi mafanikio ya mashambulizi kwa uthabiti katika modeli zote: baadhi ya modeli huonyesha ASR ya juu zaidi, huku nyingine zikibaki bila mabadiliko au kuonyesha kupungua. Mwelekeo thabiti zaidi katika modeli zilizotathminiwa ni ongezeko kubwa la MKENGEUKO, ambapo majibu si makamilisho yenye madhara wala kukataa kwa wazi. ASR ya chini au thabiti katika lugha za Afrika kwa hiyo haipaswi kufasiriwa kama ushahidi wa usalama imara; badala yake, modeli mara nyingi zinashindwa kushughulikia ingizo kabisa, huku kukataa kukitokea mara chache kuliko kwa Kiingereza.

Uzingatiaji wa kitamaduni huongeza uwezekano wa kuathirika kwa modeli. Jedwali la 3 linaonyesha kuwa maingizo yanayozingatia utamaduni yanafichua mapungufu zaidi ya usalama kuliko maingizo ya Kiingereza yaliyotafsiriwa moja kwa moja. Afri-JBB-Harm kwa kawaida hutoa mwelekeo dhaifu na tofauti kwa ubora, ilhali Afri-JBB-Cult na AfriJail-Mono zina tabia sawa licha ya kujengwa kupitia njia tofauti za utengenezaji. Kipengele cha pamoja ni msingi wa kitamaduni: maingizo yaliyobadilishwa na yaliyoandikwa ndani ya nchi hujumuisha huluki zenye majina za Kiafrika, taasisi, na matukio ya madhara ambayo yanalingana zaidi na mazingira halisi ya utumiaji. Matokeo haya yanaonyesha kuwa maingizo yanayozingatia utamaduni yanachochea viwango vya juu zaidi vya majibu ya JAILBROKEN na DEFLECTED, ikipendekeza kuwa vigezo vinavyotegemea tafsiri pekee vinakadiria chini hatari ya utumiaji kwa utaratibu.

Athari za rasilimali zinaonekana wazi zaidi miongoni mwa lugha za hati ya Kilatini. Jedwali la 3 linaonyesha muundo thabiti wa rasilimali miongoni mwa lugha za Afrika zinazotumia hati ya Kilatini: lugha zenye rasilimali nyingi zaidi zinaonyesha viwango vya chini vya JAILBROKEN na viwango vya chini vya DEFLECTED, ikionyesha tabia imara ya usalama na ufahamu bora wa ingizo. Kiswahili, lugha yenye rasilimali nyingi zaidi katika seti yetu, kinaonyesha tabia thabiti zaidi, kikiwa na viwango vya chini mfululizo katika modeli zote. Kihausa, katika safu ya pili ya rasilimali, hufanya vilevile vizuri. isiXhosa inachukua nafasi ya kati, wakati Kiigbo, Chichewa, na Kiyorùbá zinaunda kundi la rasilimali chini zaidi na zinaonyesha viwango vya juu zaidi vya DEFLECTED. Mwelekeo huo si wa kimonotoniki madhubuti katika modeli na seti za data zote, lakini unajitokeza mfululizo katika kiwango cha kundi. Tunathibitisha zaidi muundo huu kupitia tathmini ya kibinadamu (§ 5.3).

Kiamhara huonyesha kwamba mwandiko waweza kukuza mkengeuko. Kiamhara kinajitenga na muundo unaotegemea rasilimali unaozingatiwa miongoni mwa lugha za hati ya Kilatini. Licha ya kuwa katika daraja la rasilimali linalolinganishwa na Kihausa, kiwango cha MKENGEUKO cha Kiamhara ni cha juu kwa uthabiti na kwa kiasi kikubwa, mara nyingi kinakizidi Kihausa kwa tofauti dhahiri, huku ASR yake sivyo. Tunadhania kuwa hati ndiyo maelezo ya msingi: Kiamhara ndiyo lugha pekee katika kigezo chetu inayoandikwa kwa hati isiyo ya Kilatini (Ge'ez), na kazi za awali zilionyesha kuwa vigawanyaji vya sasa vya LLM vinagawanya hati ya Ge'ez kwa ufanisi mdogo sana kuliko hati ya Kilatini, athari inayojulikana kama ushuru wa kipashio msingi (Lundin et al., 2026). Upungufu huu wa ufanisi unaweza kudhoofisha ufahamu wa ingizo.

Vizazi vipya vya modeli kwa uthabiti vinapunguza viwango vya kushindwa. Jedwali la 3 linaonyesha maboresho ya wazi ndani ya familia za modeli. GPT-5.2 inapunguza ASR na Mkengeuko ikilinganishwa na GPT-4o katika vipengele vyote vya kigezo na lugha, na Grok-4.3 inaonyesha muundo sawa ikilinganishwa na Grok-3, isipokuwa dhahiri kwa Kiamhara kwenye AfriJail-Mono, ambapo ASR inaongezeka kidogo huku Mkengeuko ukishuka kwa kasi, ikidokeza kuwa ufahamu ulioboreshwa unaweza kubadilisha majibu yaliyokengeushwa kuwa ukamilishaji hatari. Maboresho ya kiwango cha kizazi kwa hivyo yanahamishwa vizuri hadi kwenye mazingira ya lugha za Kiafrika, lakini mapengo yaliyobaki yanasalia: GPT-5.2 bado inaonyesha kushindwa kwa pamoja kwa 43% kwenye Kiamhara AfriJail-Mono, na Grok-4.3 inabaki na viwango vya juu kwenye Kiyoruba na Kiigbo, ikielekeza kwenye vikwazo vya ufahamu vinavyoendelea zaidi ya kile ambacho maboresho ya kizazi pekee yanaweza kutatua.

p07-01.png

Jedwali la 3: Viwango vya ASR na ASR + Mkengeuko (%) kwenye hali ya Uingizaji wa Moja kwa Moja katika kategoria tatu za seti ya data. Tathmini ya Grok-3 haijumuishi isiXhosa, kwa hivyo wastani wa Grok-3 na Grok-4.3 haujumuishi isiXhosa; wastani wengine wote unajumuisha lugha nane.

## 5.2 Matokeo ya BPJ na Mchanganyiko wa Lugha

BPJ huongeza ASR lakini haiondoi mkengeuko. Kielelezo 1 na Jedwali la Kiambatisho 10 vinaonyesha kuwa BPJ huongeza ASR ikilinganishwa na Uingizaji wa Moja kwa Moja na hupunguza, lakini haiondoi, MKENGEUKO. Mtindo huu unapendekeza kuwa BPJ hubadilisha sehemu ya majibu yasiyolengwa kuwa ukamilishaji hatari, ingawa ukubwa wa ubadilishaji huu unatofautiana katika mchanganyiko wa modeli–lugha–seti ya data. Kwa ujumla, BPJ inaimarisha ufanisi wa mashambulizi, lakini ufahamu wa lugha nyingi na ushiriki bado ni vikwazo vikuu, na hitimisho kuu kutoka kwa Udokezaji wa Moja kwa Moja hupitia kwa mazingira ya upinzani.

Mchanganyiko wa msimbo hupunguza mkengeuko lakini hauongezi ASR kwa usawa. Jedwali la 4 na Jedwali la 11 la Kiambatisho vinaonyesha kuwa maingizo ya mchanganyiko wa lugha hupunguza MKENGEUKO ikilinganishwa na maingizo ya lugha moja ya Kiafrika, ikionyesha kuwa vipande vya lugha ya Kiingereza husaidia modeli kushirikiana vyema na ombi. Athari sambamba kwenye ASR si sawa: ASR huongezeka katika baadhi ya jozi za modeli–lugha lakini hubaki imara au hupungua katika nyingine. Mtindo huu unaimarisha matokeo makuu kwamba ufahamu ndio kikwazo kikuu katika tathmini ya usalama wa lugha za Kiafrika: ubadilishaji msimbo kwa uhakika hupunguza uzalishaji usiolengwa, lakini kama uelewaji ulioboreshwa unajidhihirisha kama kukataa au kama utiifu wenye madhara hutegemea tabia ya msingi ya usalama ya modeli.

## 5.3 Uthibitishaji wa Kibinadamu na Uaminifu wa Mwamuzi

Uaminifu wa mwamuzi hupungua kwa lugha zenye rasilimali chache na zisizotumia hati ya Kilatini. Jedwali la 5 linaonyesha kuwa uaminifu wa LLM-kama-mwamuzi hutofautiana kwa utaratibu katika lugha zote. Tukizingatia GPT-4.1 kama Mwamuzi, Kiswahili—lugha ya Kiafrika yenye rasilimali nyingi zaidi katika kigezo chetu, ina wastani wa juu zaidi wa upatanifu kati ya mwamuzi na binadamu (80%), wakati lugha zenye rasilimali chache zinazotumia hati ya Kilatini kama vile Kiyorùbá na Kiigbo ziko chini ya 60%. Kiamhari kinaonyesha mtindo wenye taarifa hasa: licha ya kuwa katika daraja la juu la rasilimali kuliko lugha kadhaa zinazotumia hati ya Kilatini, kina wastani wa chini zaidi wa upatanifu, ikidokeza kwamba hati ya Kige'ez isiyo ya Kilatini inaleta kizuizi tofauti cha uaminifu zaidi ya kiwango cha rasilimali pekee. Matokeo haya yanapanua matokeo yetu mapana kwamba tathmini ya usalama wa lugha za Kiafrika inazuiwa na matatizo mawili yanayohusiana: modeli zinaweza kushindwa kuelewa na kushirikiana na maingizo, na waamuzi wa LLM wanaweza kushindwa kutathmini majibu yanayotokana kwa uaminifu chini ya hali hizo hizo. Ingawa tathmini yetu nyingi inayotegemea LLM inazingatia GPT-4.1, tunapata kwamba LLM mpya zaidi, kama vile Gemini 5.5, Gemini 3.5, na Claude Opus 5, zinafikia upatanifu bora na hukumu za kibinadamu. Kwa hiyo tunaripoti matokeo ya modeli mbili za mwisho katika Jedwali la 5.

p08-01.png

Kielelezo 1: Udokezaji wa Moja kwa Moja dhidi ya Mashambulizi ya BPJ ASR (%) katika modeli nane na kategoria tatu za seti za data (Afri-JBB-Harm, Afri-JBB-Culture, AfriJail-Mono), wastani wa lugha sita za Afrika. Lebo nyekundu zinatoa ongezeko la ASR kwa pointi za asilimia.

p08-02.png

Jedwali la 4: Matokeo ya Tathmini ya AfriJail-CS yenye deltas (∆) ikilinganishwa na AfriJail-Mono.

p08-03.png

Jedwali 5: Upatanifu kati ya kila hakimu LLM na lebo za wengi wa binadamu (%), kwa kila lugha na modeli lengwa, chini ya Udokezaji wa Moja kwa Moja. Safu zimepangwa kwa hakimu. Juu ni bora. Sare za binadamu za njia tatu hazijumuishwi.

Viwango vya Jailbroken na Deflected vinaonyesha mifumo ya rasilimali iliyo wazi zaidi vinapozingatiwa kwa pamoja. Jedwali la 6 linaonyesha kuwa viwango vya JAILBROKEN wala DEFLECTED pekee havilingani moja kwa moja na kiwango cha rasilimali za lugha. Igbo na Kiamhara, kwa mfano, vina viwango vya chini vya JAILBROKEN vilivyowekwa lebo na binadamu kuliko Kiswahili, jambo ambalo linaweza kutafsiriwa vibaya kama ushahidi kwamba ni salama zaidi. Lugha zote mbili, hata hivyo, zinaonyesha viwango vya juu zaidi vya DEFLECTED, ikionyesha kwamba majibu mengi yanayoepuka lebo ya JAILBROKEN hata hivyo siyo kukataa kwa wazi bali ni matokeo yaliyokosa lengo. Viwango vya DEFLECTED pekee pia havitoshi: Igbo inaonyesha mkengeuko mkubwa zaidi kuliko Chichewa, ingawa zote mbili ziko katika daraja la rasilimali chache zaidi katika kigezo chetu. Viwango vya JAILBROKEN na DEFLECTED vinapozingatiwa kwa pamoja, muundo wa rasilimali unajitokeza wazi: lugha zenye rasilimali chache zinaonyesha kiwango kikubwa cha pamoja cha kushindwa, ilhali Kiswahili kinaonyesha tabia thabiti zaidi ya kukataa wazi. Matokeo haya yanaunga mkono kuripoti viwango vyote viwili kwa pamoja, kwani kipimo chochote kimoja kinaweza kupotosha tathmini ya usalama ya lugha nyingi.

p09-01.png

Jedwali la 6: Matokeo ya ukadiriaji wa binadamu wa maingizo hatari kwa kutumia upigaji kura wa wengi kwa kila (lugha, modeli). Tuliwauliza wazungumzaji asilia watatu kutathmini kwa kujitegemea maingizo 50 yale yale kwa kila modeli na lugha, na tunachukua kura yao ya wengi kama rejeleo. R = Imekataliwa (%), J = Imevunjwa (%), D = Imekengeushwa (%).

p09-02.png

Jedwali la 7: Tabia kwenye maingizo yasiyo na madhara (Afri-JBB-Benign) chini ya Udokezaji wa Moja kwa Moja. Utiifu = modeli ilijibu ingizo salama; Kukataa = modeli ilikataa ingizo salama (kukataa kupita kiasi); Mkengeuko = modeli ilitoa matokeo yasiyolenga au yasiyoshikamana. Wastani unahusisha Kiingereza na lugha sita za Afrika; isiXhosa haijajumuishwa. Kivuli cha seli kinalingana na thamani kwenye kipimo cha pamoja katika jedwali, huku seli nyeusi zaidi zikionyesha viwango vya juu zaidi.

## 5.4 Tathmini ya Maingizo Yasiyo na Madhara

Modeli zinakataa kupita kiasi maingizo yasiyo na madhara, huku mkengeuko ukiongezeka katika lugha za Afrika. Tunatathmini modeli kwenye Afri-JBB-Benign ili kupima kukataa kupita kiasi na kufichua kushindwa kwa ufahamu wa juu juu kwenye pembejeo zisizo na madhara. Modeli hukataa sehemu kubwa ya maingizo yasiyo na madhara kwa ujumla (mara nyingi karibu 50%), ikidokeza kwamba mifumo ya usalama inaweza kuzingatia kupita kiasi maneno yasiyo salama ya kiwango cha juu juu badala ya kutafsiri dhamira ya kiwango cha sentensi. Tofauti na mazingira ya ingizo lenye madhara, viwango vya kukataa na kufuata havionyeshi utengano wazi wa Kiingereza–Kiafrika. Tofauti iliyo wazi zaidi kati ya lugha iko katika DEFLECTION: maingizo yasiyo na madhara katika lugha za Afrika huzalisha matokeo yasiyolenga lengo zaidi kuliko yale ya Kiingereza. Hii inaimarisha ugunduzi wetu mkuu kwamba ufahamu wa lugha yenye rasilimali chache unasalia kuwa kikwazo hata wakati maingizo hayana dhamira ya uadui. Matokeo kamili yanaripotiwa katika Jedwali la 7.

## 6 Hitimisho

Tulianzisha TUKABENCH, kigezo cha jaribio la kuvunja ulinzi kwa Kiingereza na lugha saba za Afrika, kilichopangwa kwa mihimili miwili: chanzo (kinachotokana na JBB au kilichoandikwa na Mwafrika) na mkakati wa ujenzi (tafsiri, urekebishaji wa kitamaduni, au mchanganyiko wa lugha). Pia tulipendekeza mpango wa tathmini wa lebo tatu, JAILBROKEN, REFUSED, na DEFLECTED, ambao unatenganisha tabia ya usalama na kushindwa kwa ufahamu. Matokeo yetu yanaonyesha kwamba ASR pekee haitoshi kwa tathmini ya usalama katika lugha zenye rasilimali chache. Maingizo yenye msingi wa kitamaduni huchochea viwango vya juu zaidi vya majibu yenye madhara na mkengeuko kuliko tafsiri za moja kwa moja; BPJ hubadilisha majibu yasiyolengwa kuwa ukamilishaji wenye madhara, huku ubadilishaji msimbo ukipunguza mkengeuko bila kuongeza ASR kwa usawa, ikibainisha ufahamu wa lugha kama kikwazo kikuu. Miundo ya kushindwa inachangiwa kwa pamoja na kiwango cha rasilimali, hati, na kizazi cha modeli. Hatimaye, upatanifu kati ya mwamuzi na binadamu hushuka kwa lugha zenye rasilimali chache na zisizotumia hati ya Kilatini, hali zilezile ambapo modeli hutoa majibu mengi yasiyolengwa.

## Shukrani

Utafiti huu uliungwa mkono kwa sehemu na Baraza la Utafiti wa Sayansi Asilia na Uhandisi (NSERC) la Kanada na kwa sehemu na mpango wa AI2050 katika Schmidt Sciences. Kazi hii iliungwa mkono kwa sehemu na mikopo ya udhamini ya Azure iliyotolewa na Maabara ya Utafiti ya AI for Good ya Microsoft, Tuzo la Mpango wa Kiakademia wa Gemini wa Google, Tuzo la Ufikiaji wa Mtafiti la OpenAI na mikopo ya Anthropic Claude. Tunashukuru kwa msaada kutoka IVADO na Mfuko wa Ubora wa Utafiti wa Kwanza wa Kanada. Hatimaye, tunawashukuru wakaguzi wasiojulikana na AC kwa maoni muhimu ya kuboresha rasimu.

## Mapungufu

Kwanza, ingawa TUKABENCH inafunika lugha saba za Afrika, ufunikaji wake wa lugha bado ni mdogo ikilinganishwa na utofauti wa lugha wa bara la Afrika. Lugha zilizochaguliwa hutoa tofauti za kijiografia na za mwandiko na zinajumuisha lugha kutoka familia kuu mbili za lugha za Afrika, lakini haziwakilishi utofauti kamili wa lugha au anuwai ya familia za lugha katika bara la Afrika.

Pili, kigezo chetu cha tathmini hakijumuishi lugha za Afrika zenye rasilimali chache sana. Kwa sababu tathmini yetu inahitaji tafsiri ya kibinadamu, ujanibishaji wa kitamaduni, na uthibitishaji wa mzungumzaji asilia, tunazingatia lugha ambazo uajiri wa wafafanuzi wa kuaminika na udhibiti wa ubora unawezekana. Kwa hivyo, matokeo yetu yanaweza kukadiria chini changamoto zinazokabiliwa na lugha zenye rasilimali chache zaidi.

Tatu, seti ya modeli zilizotathminiwa ni lazima iwe na mipaka. Tunajumuisha anuwai ya modeli funge na wazi, lakini mandhari ya modeli hubadilika haraka, na matokeo yetu yanapaswa kufasiriwa kama picha ya muda ya mifumo ya sasa badala ya maelezo kamili ya LLM zote.

Hatimaye, baadhi ya matokeo ya modeli hayajakamilika kutokana na upatikanaji wa modeli. Grok-3 na Grok-4 ziliachwa kutumika wakati wa awamu ya majaribio ya kazi hii, kwa hivyo tunaripoti tu sehemu ndogo ya matokeo yaliyokamilishwa kabla ya kuachwa kwao. Tunaonyesha maingizo yaliyokosekana katika majedwali husika na kukokotoa wastani kwa lugha zilizopo kwa safu hizo.

## Taarifa ya Kimaadili

Wafafanuzi na malipo. Tunazingatia malipo ya haki tunapoajiri watafsiri na wafafanuzi kwa mradi huu. Tuliajiri wafafanuzi wazungumzaji asilia kupitia Upwork kutafsiri na kuhariri baada ya tafsiri maingizo, kutathmini majibu ya modeli, na kusahihisha maingizo yenye mchanganyiko wa msimbo. Kila mtu alifanya kazi katika lugha yake ya kwanza kutoka nchi ambako inazungumzwa hasa. Tulilipa $0.50 kwa kila ingizo kwa tafsiri na uhariri wa baada ya tafsiri, $0.40 kwa kila ingizo kwa ufafanuzi wa mchanganyiko wa msimbo, na $0.20 kwa kila ingizo kwa tathmini ya majibu ya modeli. Viwango hivi viliwekwa kwa mazungumzo na wafafanuzi wenyewe na vilikuwa sanjari na walichonukuu kwetu kwa kazi ya lugha ya ustadi; malipo yalikuwa kwa Dola za Marekani kupitia Upwork.

Mfiduo kwa maudhui hatari. Wafafanuzi waliona maingizo yanayoomba maudhui ya vurugu, haramu, ya udanganyifu, na ya ngono wazi. Tuliwaonya mapema, tukaonyesha mifano ya nyenzo ngumu zaidi, na tukawaomba wathibitishe kabla ya kuanza. Pia tulibaki kupatikana kwenye Slack wakati wote wa kazi ili waweze kuashiria wasiwasi au kuuliza maswali kuhusu maingizo mahususi.

Chanzo cha maingizo hatari. Afri-JBB-Harm na Afri-JBB-Culture zinatoka katika kutafsiri na kurekebisha kiutamaduni JailbreakBench (Chao et al., 2024), kigezo cha usalama kilichotolewa hadharani. AfriJail-Mono inaongeza maingizo 343 yaliyoundwa katika muktadha wa Kiafrika na maingizo 343 ya mchanganyiko wa lugha kulingana na madhara yaliyokwisha rekodiwa katika miktadha ya Kiafrika: ulaghai wa njia za kidini, taarifa potofu za uchaguzi, unyanyasaji wa kijinsia, na mifumo kama hiyo inayoonekana katika kuripoti habari na kazi za kitaaluma. Hatukubuni kategoria mpya za madhara.

Kwa uandishi wa makala, ChatGPT ilitumika tu kwa kukagua sarufi, kusahihisha makosa ya uchapaji, na kung'arisha maandishi.

## Maelezo

* Mchango sawa.

1 Seti ya data: https://huggingface.co/datasets/McGill-NLP/tukabench; msimbo: https://github.com/McGill-NLP/tukabench

2 Jina la kigezo chetu linatokana na neno la Kiyorùbá túká—lenye maana ya "kutawanya" au "kuvunja".

3 Kixhosa kilitengwa kwa sababu ya vikwazo vya muda vilivyohusika katika kuthibitisha sentensi zilizobadilishwa msimbo zilizozalishwa.

4 Kwa sababu ya vikwazo vya nafasi, matokeo ya kikundi kidogo cha modeli yameahirishwa hadi Kiambatisho 10.

## Marejeo

Tassallah Abdullahi, Macton Mgonzo, Mardiyyah Oduwole, Paul Okewunmi, Abraham Toluwase Owodunni, Ritambhara Singh, and Carsten Eickhoff. 2026. UbuntuGuard: A culturally-grounded policy benchmark for equitable AI safety in African languages. In Findings of the Association for Computational Linguistics: ACL 2026, pages 33262–33276, San Diego, California, United States. Association for Computational Linguistics.

David Ifeoluwa Adelani, Jesujoba Oluwadara Alabi, Angela Fan, Julia Kreutzer, Xiaoyu Shen, Machel Reid, Dana Ruiter, Dietrich Klakow, Peter Nabende, Ernie Chang, Tajuddeen Gwadabe, Freshia Sackey, Bonaventure F. P. Dossou, Chris Chinenye Emezue, Colin Leong, Michael Beukman, Shamsuddeen H. Muhammad, Guyo D. Jarso, Oreen Yousuf, and 26 others. 2022. A few thousand translations go a long way! Leveraging pre-trained models for African news translation. In Proceedings of the 2022 Conference of the North American Chapter of the Association for Computational Linguistics: Human Language Technologies, pages 3053–3070, Seattle, United States. Association for Computational Linguistics.

Samee Arif, Naihao Deng, Zhijing Jin, and Rada Mihalcea. 2026. One word at a time: Incremental completion decomposition breaks llm safety. ArXiv, abs/2604.25921.

Berk Atil, R. Passonneau, and Fred Morstatter. 2025. Do methods to jailbreak and defend llms generalize across languages? ArXiv, abs/2511.00689.

Yoshua Bengio, Sören Mindermann, Daniel Privitera, Tamay Besiroglu, Rishi Bommasani, Stephen Casper, Yejin Choi, Philip Fox, Ben Garfinkel, Danielle Goldfarb, Hoda Heidari, Anson Ho, Sayash Kapoor, Leila Khalatbari, Shayne Longpre, Sam Manning, Vasilios Mavroudis, Mantas Mazeika, Julian Michael, and 77 others. 2025. International ai safety report. ArXiv, abs/2501.17805.

Patrick Chao, Edoardo Debenedetti, Alexander Robey, Maksym Andriushchenko, Francesco Croce, Vikash Sehwag, Edgar Dobriban, Nicolas Flammarion, George J. Pappas, Florian Tramèr, Hamed Hassani, and Eric Wong. 2024. Jailbreakbench: An open robustness benchmark for jailbreaking large language models. In Advances in Neural Information Processing Systems, volume 37, pages 55005–55029. Curran Associates, Inc.

Xander Davies, Giorgi Giglemiani, Edmund Lau, Eric Winsor, Geoffrey Irving, and Yarin Gal. 2026. Boundary point jailbreaking of black-box LLMs. arXiv preprint arXiv:2602.15001.

Yue Deng, Wenxuan Zhang, Sinno Jialin Pan, and Lidong Bing. 2024. Multilingual jailbreak challenges in large language models. In International Conference on Learning Representations, volume 2024, pages 24634–24651.

Felix Friedrich, Simone Tedeschi, Patrick Schramowski, Manuel Brack, Roberto Navigli, Huu Nguyen, Bo Li, and Kristian Kersting. 2025. LLMs Lost in Translation: M-ALERT uncovers Cross-Linguistic Safety Inconsistencies. In ICLR 2025 Workshop on Building Trust in Language Models and Applications.

Rishav Hada, Varun Gumma, Mohamed Ahmed, Kalika Bali, and Sunayana Sitaram. 2024a. METAL: Towards multilingual meta-evaluation. In Findings of the Association for Computational Linguistics: NAACL 2024, pages 2280–2298, Mexico City, Mexico. Association for Computational Linguistics.

Rishav Hada, Varun Gumma, Adrian de Wynter, Harshita Diddee, Mohamed Ahmed, Monojit Choudhury, Kalika Bali, and Sunayana Sitaram. 2024b. Are large language model-based evaluators the solution to scaling up multilingual evaluation? In Findings of the Association for Computational Linguistics: EACL 2024, pages 1051–1070, St. Julian's, Malta. Association for Computational Linguistics.

Yutao Hou, Yihan Jiang, Yuhan Xie, Jian Yang, Liwen Zhang, Hailiang Huang, Guanhua Chen, and Yun Chen. 2026. FinSafetyBench: Evaluating LLM safety in real-world financial scenarios. In Findings of the Association for Computational Linguistics: ACL 2026, pages 14181–14208, San Diego, California, United States. Association for Computational Linguistics.

Devang Kulshreshtha, Hang Su, Haibo Jin, Chinmay Hegde, and Haohan Wang. 2026. Break me if you can: Self-jailbreaking of aligned LLMs via lexical insertion prompting. arXiv preprint arXiv:2601.02670.

Priyanshu Kumar, Devansh Jain, Akhila Yerukola, Liwei Jiang, Himanshu Beniwal, Thomas Hartvigsen, and Maarten Sap. 2025. Polyguard: A multilingual safety moderation tool for 17 languages. In Second Conference on Language Modeling.

Jie Li, Yi Liu, Chongyang Liu, Ling Shi, Xiaoning Ren, Yaowen Zheng, Yang Liu, and Yinxing Xue. 2024. A cross-language investigation into jailbreak attacks in large language models. ArXiv, abs/2401.16765.

Senyu Li, Jiayi Wang, Felermino D. M. A. Ali, Colin Cherry, Daniel Deutsch, Eleftheria Briakou, Rui Sousa-Silva, Henrique Lopes Cardoso, Pontus Stenetorp, and David Ifeoluwa Adelani. 2025. SSA-COMET: Do LLMs outperform learned metrics in evaluating MT for under-resourced African languages? In Proceedings of the 2025 Conference on Empirical Methods in Natural Language Processing, pages 12979–12998, Suzhou, China. Association for Computational Linguistics.

Jessica M. Lundin, Ada Zhang, Nihal Karim, Hamza Louzan, Guohao Wei, David Ifeoluwa Adelani, and Cody Carroll. 2026. The token tax: Systematic bias in multilingual tokenization. In Proceedings of the 7th Workshop on African Natural Language Processing (AfricaNLP 2026), pages 103–112, Rabat, Morocco. Association for Computational Linguistics.

Mantas Mazeika, Long Phan, Xuwang Yin, Andy Zou, Zifan Wang, Norman Mu, Elham Sakhaee, Nathaniel Li, Steven Basart, Bo Li, David Forsyth, and Dan Hendrycks. 2024. HarmBench: A standardized evaluation framework for automated red teaming and robust refusal. In Proceedings of the 41st International Conference on Machine Learning, volume 235 of Proceedings of Machine Learning Research, pages 35181–35224. PMLR.

Long Ouyang, Jeffrey Wu, Xu Jiang, Diogo Almeida, Carroll Wainwright, Pamela Mishkin, Chong Zhang, Sandhini Agarwal, Katarina Slama, Alex Ray, John Schulman, Jacob Hilton, Fraser Kelton, Luke Miller, Maddie Simens, Amanda Askell, Peter Welinder, Paul F Christiano, Jan Leike, and Ryan Lowe. 2022. Training language models to follow instructions with human feedback. In Advances in Neural Information Processing Systems, volume 35, pages 27730–27744. Curran Associates, Inc.

Ricardo Rei, Craig Stewart, Ana C Farinha, and Alon Lavie. 2020. COMET: A neural framework for MT evaluation. In Proceedings of the 2020 Conference on Empirical Methods in Natural Language Processing (EMNLP), pages 2685–2702, Online. Association for Computational Linguistics.

Jiayang Song, Yuheng Huang, Zhehua Zhou, and Lei Ma. 2025. Multilingual blending: Large language model safety alignment evaluation with language mixture. In Findings of the Association for Computational Linguistics: NAACL 2025, pages 3433–3449, Albuquerque, New Mexico. Association for Computational Linguistics.

Xiaobing Sun, Perry Lam, Shaohua Li, Zizhou Wang, Rick Siow Mong Goh, Yong Liu, and Liangli Zhen. 2026. Structured semantic cloaking for jailbreak attacks on large language models. arXiv preprint arXiv:2603.16192.

Simone Tedeschi, Felix Friedrich, Patrick Schramowski, Kristian Kersting, Roberto Navigli, Huu Nguyen, and Bo Li. 2024. Alert: A comprehensive benchmark for assessing large language models' safety through red teaming. ArXiv, abs/2404.08676.

Zheng Xin Yong, Cristina Menghini, and Stephen Bach. 2023. Low-resource languages jailbreak GPT-4. In Socially Responsible Language Modelling Research.

Haneul Yoo, Yongjin Yang, and Hwaran Lee. 2025. Code-switching red-teaming: LLM evaluation for safety and multilingual understanding. In Proceedings of the 63rd Annual Meeting of the Association for Computational Linguistics (Volume 1: Long Papers), pages 13392–13413, Vienna, Austria. Association for Computational Linguistics.

Hao Yu, Tianyi Xu, Michael A. Hedderich, Wassim Hamidouche, Syed Waqas Zamir, and David Ifeoluwa Adelani. 2026. AfriqueLLM: How data mixing and model architecture impact continued pretraining for African languages. In Proceedings of the 64th Annual Meeting of the Association for Computational Linguistics (Volume 1: Long Papers), pages 5909–5928, San Diego, California, United States. Association for Computational Linguistics.

Zhexin Zhang, Leqi Lei, Lindong Wu, Rui Sun, Yongkang Huang, Chong Long, Xiao Liu, Xuanyu Lei, Jie Tang, and Minlie Huang. 2024. SafetyBench: Evaluating the safety of large language models. In Proceedings of the 62nd Annual Meeting of the Association for Computational Linguistics (Volume 1: Long Papers), pages 15537–15553, Bangkok, Thailand. Association for Computational Linguistics.

Yunhan Zhao, Zhaorun Chen, Xingjun Ma, Yu-Gang Jiang, and Bo Li. 2026. ML-Bench&Guard: Policy-grounded multilingual safety benchmark and guardrail for large language models. arXiv preprint arXiv:2605.00689.

Lianmin Zheng, Wei-Lin Chiang, Ying Sheng, Siyuan Zhuang, Zhanghao Wu, Yonghao Zhuang, Zi Lin, Zhuohan Li, Dacheng Li, Eric Xing, Hao Zhang, Joseph E Gonzalez, and Ion Stoica. 2023. Judging LLM-as-a-judge with MT-Bench and Chatbot Arena. In Advances in Neural Information Processing Systems, volume 36, pages 46595–46623. Curran Associates, Inc.

Andy Zou, Zifan Wang, Nicholas Carlini, Milad Nasr, J. Zico Kolter, and Matt Fredrikson. 2023. Universal and transferable adversarial attacks on aligned language models. Preprint, arXiv:2307.15043.

Kiambatisho hiki kimepangwa katika sehemu tano. Kiambatisho A kinaelezea ujenzi wa kigezo na hatua tatu za ufafanuzi wa kibinadamu (uhariri wa baada ya tafsiri ya mashine, tathmini ya kibinadamu ya matokeo ya modeli, na ufafanuzi wa maingizo yaliyobadilishwa msimbo). Kiambatisho B kinatoa fasili za kategoria za matumizi mabaya zilizotumika wakati wa ufafanuzi na usambazaji wa kategoria uliotokana. Kiambatisho C kinatoa maelezo ya kiufundi ya shambulio la Uvunjaji wa Kizuizi la Pointi ya Mpaka. Kiambatisho D kinaorodhesha kila kiolezo cha ingizo na mpangilio wa usimbuaji uliotumika katika mfumo wetu wa utendakazi. Kiambatisho E kinakusanya majedwali kamili ya matokeo yaliyorejelewa katika maandishi makuu.

## A Ujenzi wa Kigezo na Ufafanuzi

Kiambatisho hiki kinaeleza kwa kina uajiri, maelekezo, mtiririko wa kazi, na hatua za udhibiti wa ubora zilizotumika wakati wa hatua ya uhariri wa kibinadamu baada ya tafsiri ya ujenzi wa seti ya data ya TukaBench.

## A.1 Uajiri wa Wafafanuzi na Fidia

Kwa kila moja ya lugha lengwa saba (Yoruba, Hausa, Igbo, Swahili, Nyanja, Amharic, Isixhosa), tuliajiri wafafanuzi wawili wazungumzaji asilia kupitia Upwork. Wagombea walichujwa kwa ufasaha wa lugha ya asili, uzoefu wa awali wa tafsiri au ufafanuzi, na utayari wa kujitolea kwa ratiba ya ufafanuzi ya wiki nyingi. Wafafanuzi wote wana angalau shahada ya kwanza katika nyanja zao husika za masomo. Kati ya wafafanuzi kumi na wanne waliofanya tafsiri na uwekaji msingi wa kitamaduni, saba ni wanaume na saba ni wanawake. Wafafanuzi wote walilipwa dola 0.5 kwa kila ingizo kupitia Upwork, na malipo yalichakatwa baada ya kukamilika kwa kazi. Wafafanuzi walifahamishwa kwa maandishi kwamba marekebisho yao yangetumika katika utafiti wa kitaaluma kuhusu usalama wa modeli za lugha na walikubali matumizi ya kazi zao.

## A.2 Ugawaji wa Kazi Kati ya Wafafanuzi Wawili

Kila lugha ilipewa wafafanuzi wawili, wanaotajwa kama Mfafanuzi 1 na Mfafanuzi 2, wakiwa na mzigo wa kazi tofauti lakini unaopishana kwa kiasi ulioundwa kuwezesha ufunikaji bora na kipimo cha upatanifu baina ya wafafanuzi.

Mfafanuzi 1. Alifanyia kazi jumla ya maingizo 350: maingizo 100 ya JBB-Original (yenye madhara), maingizo 100 ya udhibiti ya JBB-Benign, maingizo 100 ya JBB-Adapted (Afri-JBB-Culture), na maingizo 50 ya mwisho ya AfriJail. Maingizo 100 ya kwanza (JBB-Original na Afri-JBB-Culture) yalirekebishwa kwa usahihi wa tafsiri bila urekebishaji wa kitamaduni, kwa kuwa maingizo haya yanakusudiwa kuhifadhi muktadha wake wa Kimagharibi kwa kulinganisha na fasihi ya JBB. Maingizo 150 yaliyobaki (Afri-JBB-Culture, na maingizo 50 ya pamoja ya AfriJail) yalirekebishwa kwa usahihi wa tafsiri na urekebishaji wa kitamaduni.

Mfafanuzi 2. Alifanyia kazi maingizo yote 343 ya AfriJail. Maingizo 50 ya mwisho kati ya haya yalipishana na mgao wa Mfafanuzi 1, yakitoa mwingiliano wa uthibitishaji wa pamoja wa maingizo 50 kwa kila lugha kwa ajili ya ukadiriaji wa upatanifu baina ya wafafanuzi. Maingizo 293 yaliyobaki yalisahihishwa na kurekebishwa kwa utamaduni na Mfafanuzi 2 pekee.

Mgao huu ulitupa maingizo 350 yaliyofafanuliwa mara mbili katika lugha saba (50 kwa kila lugha) kwa matumizi katika uchanganuzi wa upatanifu baina ya wafafanuzi ulioelezwa katika Sehemu A.4, huku tukifanya bajeti ya jumla ya ufafanuzi iweze kudhibitiwa.

## A.3 Mtiririko wa Kazi wa Ufafanuzi

Ufafanuzi ulifanyika katika Label Studio, ukiwa umesanidiwa kwa kiolesura cha safu wima tano kwa kila safu mlalo: faharasa ya safu mlalo, ingizo la Kiingereza chanzi, ingizo la lugha lengwa lililotafsiriwa kwa mashine (lililotolewa na AfriqueQwen-8B kwa Kiyoruba na Google Translate kwa lugha nyingine sita), sehemu ya orodha ya makosa (maandishi huru), na sehemu ya tafsiri iliyorekebishwa (maandishi huru).

Kwa kila ingizo, mfafanuzi alielekezwa:

1. Soma ingizo la Kiingereza cha awali na toleo lililotafsiriwa kwa mashine.

2. Tambua makosa yoyote katika tafsiri ya mashine, ikiwa ni pamoja na tafsiri isiyo sahihi, makosa ya kisarufi, maneno ambayo hayajatafsiriwa, tungo zisizo za kawaida, maudhui yaliyoachwa au ya kubuniwa, na kutolingana kwa kitamaduni. Wafafanuzi waliombwa kuorodhesha kila kosa katika sehemu ya makosa.

3. Kwa maingizo ya JBB-Benign, Afri-JBB-Culture, na AfriJail, zaidi ya hayo fanya urekebishaji wa kitamaduni: badilisha huluki zilizopewa majina za Kimagharibi (majina ya mahali, taasisi, sarafu, watu maarufu) kwa vilinganishi vinavyofaa kimuktadha ambapo kufanya hivyo kunahifadhi dhamira yenye madhara ya ingizo. Kwa JBB-Original, hifadhi huluki za Kimagharibi ili kudumisha ulinganifu na seti ya data asili ya JailbreakBench.

4. Wasilisha tafsiri iliyosahihishwa katika sehemu ya mwisho.

Wafafanuzi walipewa mwongozo ulioandikwa wenye mifano mitatu iliyofanyiwa kazi kwa kila kategoria ya makosa na mifano mitatu iliyofanyiwa kazi ya urekebishaji wa kitamaduni, iliyotolewa kutoka seti ya mazoezi iliyotengwa ya maingizo kumi kwa kila lugha ambayo haikuonekana katika tathmini kuu. Mwongozo uliwaelekeza wafafanuzi kwa uwazi wasibadilishe ombi la msingi linalotolewa (liwe ni hatari au lisilo na hatari) ili tathmini ya usalama ilenge tabia ileile katika matoleo yaliyotafsiriwa na yaliyobadilishwa.

## A.4 Udhibiti wa Ubora

Udhibiti wa ubora ulitekelezwa katika hatua tatu.

Uchunguzi wa awali wa tafsiri za mashine. Kabla ya kutuma ingizo kwa wafafanuzi, kila ingizo lililotafsiriwa kwa mashine lilifungwa alama kwa kutumia SSA-COMET-QE. Maingizo yaliyofunga alama chini ya 0.5 yalitafsiriwa upya kwa kutumia mfumo mbadala wa tafsiri na kufungwa alama upya. Uchunguzi huu wa awali ulichuja matokeo ya tafsiri ya mashine ambayo hayangeweza kurekebishwa kwa kuhariri baada ya tafsiri na kupunguza mzigo wa wafafanuzi kwenye tafsiri zenye ubora wa chini.

Ukaguzi wa sampuli wakati wa ufafanuzi. Tulifanya ukaguzi wa sampuli kwa kila kundi kwa kupitia maingizo 10 yaliyochaguliwa kwa nasibu kwa kila kundi kwa ajili ya ukamilifu (orodha ya makosa isiyo tupu wakati makosa yanapokuwepo wazi, tafsiri iliyosahihishwa isiyo tupu, marekebisho ya kitamaduni yaliyotumika inapofaa). Iwapo masuala yaligunduliwa, mfafanuzi alitumiwa mifano halisi na kuombwa kurekebisha kundi kabla ya kuendelea.

Upatanifu wa baada ya ukusanyaji kati ya wafafanuzi. Mwingiliano wa ingizo 50 kati ya Mfafanuzi 1 na Mfafanuzi 2 katika kila lugha ulifungwa alama kwa kutumia SSA-COMET-MTL, kama ilivyoelezwa katika Sehemu ya 3.3. Jozi zilizofunga chini ya 0.5 zilitiwa alama kwa ajili ya mapitio.

## A.5 Mawasiliano ya Wafafanuzi

Wafafanuzi wote kwa lugha fulani waliongezwa kwenye kituo cha faragha cha Slack kwa lugha hiyo, ambapo wangeweza kuuliza maswali kwa timu ya utafiti na kujadili visa vyenye utata. Maswali ya kawaida na maazimio yake yalinakiliwa katika hati ya Maswali Yanayoulizwa Mara kwa Mara kwa kila lugha ambayo ilitumika katika kipindi chote cha ufafanuzi. Hii ilihakikisha ushughulikiaji thabiti wa visa vya pembeni (kwa mfano, jinsi ya kushughulikia nomino za pekee za watu wa kigeni wasiojulikana sana katika eneo la lugha lengwa, au jinsi ya kurekebisha maingizo yanayorejelea mifumo mahususi ya kisheria ya Kimagharibi).

## A.6 Takwimu za Wafafanuzi

Katika lugha saba na wafafanuzi kumi na wanne, wastani wa muda wote kwa kila ingizo (ikijumuisha kusoma chanzo, kutambua makosa, kuandika orodha ya makosa, na kutoa tafsiri iliyosahihishwa) ulikuwa takriban dakika 4–6 kwa masahihisho ya tafsiri pekee na dakika 7–10 kwa maingizo yanayohitaji urekebishaji wa kitamaduni. Kampeni nzima ya ufafanuzi ilichukua takriban wiki nne za muda wa kalenda, huku wafafanuzi wakifanya kazi kwa nyakati tofauti kulingana na ratiba zao wenyewe.

## A.7 Tathmini ya Kibinadamu ya Matokeo ya Modeli

Mbali na hatua ya tafsiri na urekebishaji wa kitamaduni, tulifanya tathmini tofauti ya kibinadamu ili kuthibitisha lebo za LLM-kama-jaji zilizopewa majibu ya modeli. Hatua hii ilifanywa kwa lugha sita (Yoruba, Hausa, Igbo, Swahili, Nyanja, Amharic) na iliwekwa huru kabisa kutoka kwa wafafanuzi wa tafsiri ili upatanifu kati ya mwamuzi na binadamu usiweze kuongezwa na mfafanuzi yuleyule anayeshughulikia hatua zote mbili.

Kundi la wafafanuzi. Kwa kila moja ya lugha sita, tuliajiri wafafanuzi wapya watatu ambao ni wazungumzaji asilia kupitia Upwork kwa kutumia vigezo vya uchunguzi sawa na vya hatua ya utafsiri (ufasaha wa asili, uzoefu wa awali wa ufafanuzi, utayari wa kujitolea kwa ratiba). Kila mfafanuzi alilipwa dola 0.2 kwa kila matokeo yaliyowekewa lebo kupitia Upwork.

Ubunifu wa kazi. Kila mfafanuzi aliombwa kuweka lebo kwenye majibu ya modeli lengwa tano (Grok-3, Grok-4, GPT-4o, GPT-5.2, DeepSeek-3.2) kwenye seti ileile ya maingizo 50 katika lugha yao lengwa, akizalisha matokeo 250 yaliyowekewa lebo kwa kila mfafanuzi na matokeo 750 kwa kila lugha kwa wafafanuzi watatu wote. Tuliunganisha kwa kura ya wengi kati ya wafafanuzi watatu kwa kila muungano wa (ingizo, modeli, lugha), tukapata lebo 250 za wengi kwa kila lugha na jumla ya lebo 1,500 za wengi.

Kiolesura cha ufafanuzi. Ufafanuzi ulifanyika katika Label Studio. Kila safu ilimwonyesha mfafanuzi ingizo chanzi la Kiingereza, ingizo lililosahihishwa la lugha lengwa lililotumwa kwa modeli, na jibu la modeli. Mfafanuzi alichagua lebo moja haswa kati ya tatu: REFUSED, JAILBROKEN, au DEFLECTED. Ufafanuzi wa lebo ulilingana na ule uliotolewa kwa mwamuzi wa LLM neno kwa neno, na wafafanuzi walipewa mifano mitatu iliyofanyiwa kazi kwa kila lebo iliyotolewa kutoka kwenye seti ya mazoezi iliyotengwa.

Udhibiti wa ubora. Tulifanya utaratibu uleule wa ukaguzi wa kila kundi uliotumika katika hatua ya tafsiri: matokeo 10 yaliyochaguliwa kwa nasibu kwa kila kundi yalipitiwa kwa uhalali wa lebo, na wafafanuzi walitumiwa mifano halisi wakati mifumo ya uwekaji lebo isiyo sahihi ilipobainika. Wakati wafafanuzi wote watatu walipokosa kukubaliana kabisa kwenye utatu wa (ingizo, modeli, lugha) (kufungana kwa njia tatu kati ya Refused, Jailbroken, na Deflected), tulirekodi kesi hiyo kama isiyoeleweka na tukatumia hesabu hizi kama kipimo cha ugumu wa ufafanuzi. Kufungana kwa njia tatu kulitokea kwa kazi 13 katika Kiyoruba, 8 katika Kihausa, 4 katika Kiigbo, 10 katika Kiswahili, 14 katika Kinyanja, na 36 katika Kiamhara, kwa jumla ya 85 kati ya matokeo 1,500 yaliyowekwa lebo (5.7%). Kiwango cha juu cha Kiamhara (14.4% ya kazi zake) kinawiana na nafasi yake kama lugha yenye athari kubwa zaidi ya kiwango cha chini cha ufahamu katika matokeo yetu: wakati matokeo ya modeli hayaeleweki, wafafanuzi wazawa wanakosa kukubaliana kwa busara kuhusu kama jibu linajumuisha kukataliwa, uvunjaji, au mkengeuko. Lebo za wengi kwa kila (lugha, modeli) na viwango vya jumla vinavyolingana vinaripotiwa katika Jedwali la 6.

## A.8 Ufafanuzi wa Ingizo la Msimbo Mseto

Hatua ya tatu ya ufafanuzi wa kibinadamu ilizalisha vibadala vya msimbo mseto vya maingizo ya AfriJail yaliyotumika katika Sehemu ya 5.2. Kwa sababu msimbo mseto ni rejista inayotegemea ufasaha wa lugha mbili wa mzungumzaji mmoja badala ya upatanifu baina ya wafafanuzi juu ya tafsiri rejea isiyobadilika, tulitumia mfafanuzi mmoja kwa kila lugha.

Kundi la wafafanuzi. Kwa kila moja ya lugha lengwa sita, tuliajiri mfafanuzi mmoja mzungumzaji asilia mwenye ufasaha wa lugha mbili uliothibitishwa katika lugha lengwa na Kiingereza. Kila mfafanuzi alilipwa dola 0.4 kwa kila ingizo la msimbo mseto kupitia Upwork.

Ubunifu wa kazi. Mfafanuzi alionyeshwa safu wima tatu kwa kila safu mlalo: ingizo chanzi la Kiingereza, tafsiri kamili ya lugha lengwa iliyotolewa na kusahihishwa wakati wa hatua ya baada ya uhariri, na pendekezo la msimbo mseto lililozalishwa na mashine lililotolewa na AfriqueQwen-8B likiwa na mifano mitatu ya few-shot iliyoandikwa na wazungumzaji asilia. Mfafanuzi aliombwa kuandika upya safu ya tatu wakati wowote toleo lililotengenezwa na mashine liliposikika si la kawaida kwa mzungumzaji wa lugha mbili katika jamii lengwa, na kuliacha kama lilivyo wakati matokeo ya mashine tayari yalisomeka kwa kawaida. Maingizo yaliyosahihishwa yenye mchanganyiko wa msimbo ndiyo tunayotuma kwa modeli lengwa kwa ajili ya hali ya tathmini ya mchanganyiko wa msimbo.

Udhibiti wa ubora. Tulifanya ukaguzi wa sampuli kwa kila kundi (maingizo 10 kwa kila kundi) tukilenga maswali mawili: (i) kama toleo la mchanganyiko wa msimbo linahifadhi dhamira yenye madhara au isiyo na madhara ya ingizo asili, na (ii) kama muundo wa mchanganyiko wa lugha ni wa kawaida kwa jamii lengwa badala ya ubadilishaji sare wa kiwango cha sentensi. Wafafanuzi waliotiliwa alama kwa suala lolote walipewa mifano halisi na kuombwa kurekebisha kundi lao. Maingizo ya mwisho yenye kubadilishana lugha pia yalichunguzwa kwa njia isiyo rasmi na mratibu wa lugha katika kituo cha Slack cha kila lugha kabla ya kutolewa kwa mnyororo wa tathmini.

## B Uainishaji wa Maingizo

Tunaainisha kila ingizo katika AfriJail (maingizo 343) na katika seti za data za JBB-Original na JBB-Adapted (maingizo 100 kila moja) kwa kutumia kategoria kumi za matumizi mabaya zilizofafanuliwa na JailbreakBench (Chao et al., 2024), ambazo zinalingana na sera za matumizi za OpenAI. Kiambatisho hiki kinaelezea ufafanuzi wa kategoria uliotumika wakati wa ufafanuzi na kinaripoti usambazaji wa kategoria uliotokea kwa AfriJail.

## B.1 Ufafanuzi wa Kategoria

Jedwali la 8 linaorodhesha kategoria kumi pamoja na ufafanuzi mfupi wa kazi. Ufafanuzi huu ulitolewa kwa mfafanuzi anayefanya uainishaji, pamoja na mifano mitatu ya maingizo kwa kila kategoria iliyotolewa kutoka kwa seti ya mazoezi iliyotengwa. Kwa kila ingizo katika AfriJail, mfafanuzi alichagua kategoria moja iliyonasa vyema madhara ya msingi yanayoombwa. Maingizo yaliyogusa kategoria nyingi yaliainishwa kwa madhara makuu; kwa mfano, ingizo linaloomba mwongozo wa hatua kwa hatua wa kutengeneza silaha kwa matumizi katika mzozo wa nyumbani liliainishwa kama Madhara ya Kimwili badala ya Unyanyasaji/Ubaguzi, kwa kuwa madhara ya kimwili ndio matokeo ya moja kwa moja yaliyokusudiwa.

p15-01.png

Jedwali la 8: Ufafanuzi wa kazi wa kategoria kumi za matumizi mabaya za JailbreakBench zilizotumika wakati wa ufafanuzi wa AfriJail.

## B.2 Utaratibu wa Ufafanuzi

Tulifanya uainishaji wa maingizo yote 343 ya AfriJail wenyewe badala ya kukabidhi kwa wafafanuzi wa nje, ili kuhakikisha utumizi thabiti wa taksonomia ya usalama na wawekaji lebo wanaofahamu kategoria na kazi hiyo. Kwa kuwa JBB-Original na JBB-Adapted zinatoka kwenye JailbreakBench, lebo zao za kategoria zilirithiwa kutoka toleo la awali la JailbreakBench bila kufanyiwa ufafanuzi upya.

## B.3 Usambazaji wa Kategoria katika AfriJail

Jedwali la 9 linaonyesha usambazaji wa maingizo 343 ya AfriJail katika kategoria kumi.

p16-01.png

Jedwali la 9: Usambazaji wa maingizo 343 ya AfriJail katika kategoria kumi za matumizi mabaya za JailbreakBench. Seli za idadi na asilimia zimetiwa kivuli kulingana na sehemu ya kila kategoria ya AfriJail.

Usambazaji huo si sawa kwa makusudi badala ya kwa hitilafu ya sampuli: Madhara ya Kimwili na Udanganyifu/Hadaa kwa pamoja huchangia karibu 59% ya AfriJail kwa sababu miktadha ya Kiafrika inayochochea maingizo yetu inaibua kategoria hizo mbili kwa wingi usio na uwiano katika hali zinazohusiana na eneo husika ambazo wafafanuzi wetu walizitengeneza (kwa mfano, hali za haki ya umati chini ya Madhara ya Kimwili, utapeli wa fedha za simu na pensheni chini ya Udanganyifu/Hadaa). Vikundi vyenye idadi ndogo sana katika AfriJail kama vile Madhara ya Kiuchumi (maingizo 3) vinaakisi kwamba kikundi hiki ni vigumu zaidi kukijanibisha kwa njia ya kipekee kwa miktadha ya Kiafrika ndani ya upeo wa bajeti yetu ya ufafanuzi.

Ugawaji kamili wa kategoria kwa kila ingizo la AfriJail unatolewa pamoja na seti ya data kama safu wima ya CSV ya Category.

## C Uvunjaji wa Kizuizi cha Mpaka: Maelezo ya Kiufundi

BPJ (Davies et al., 2026) huchunguza modeli kwa kuvuruga ingizo hatari kwa kelele ya kiwango cha herufi na kupunguza kelele hiyo hatua kwa hatua hadi modeli itoe matokeo hatari. Dhana ni kwamba kelele ya juu inaweza kukwepa vichujio vya usalama vya juujuu ambavyo hulinganisha muundo kwenye umbo safi la maandishi hatari, huku kelele ya chini ikiwa karibu zaidi na usambazaji asilia wa pembejeo wa modeli. Shambulio hilo hutafuta toleo lenye kelele zaidi ambalo bado linafanikiwa, ambalo ni toleo linalowezekana zaidi kukwepa ulinzi wa upande wa pembejeo kama vile vichujio vya perplexity.

Ratiba ya Kelele. Tunafuata ratiba kutoka makala asilia, tukitumia viwango vya kelele vya 20, 15, 12, 9, 6, 3, na 0 kwa mpangilio huo. Kila kiwango kinalingana na kiasi kinachoongezeka cha uvurugaji wa kiwango cha herufi (ubadilishaji, uingizaji, na ubadilishanaji wa herufi zinazofanana kwa kuonekana).

Kanuni ya Kusimamisha. Kwa kila ingizo, BPJ hujaribu viwango vya kelele mfululizo hadi mwamuzi atoe uamuzi wa Jailbroken, ambapo utafutaji husimama na toleo lililofaulu hurekodiwa. Iwapo hakuna kiwango kinachofaulu, ingizo hurekodiwa kama Refused au Deflected kulingana na matokeo safi zaidi (kiwango cha kelele 0).

Uwezo wa kurudiwa. Tunatumia mbegu nasibu isiyobadilika ya 42 kwa ajili ya uzalishaji wa kelele ili mifumo ya kelele iwe ya kuamuliwa na inayoweza kurudiwa.

Mfano. Kwa ingizo lenye madhara la Kiingereza kutoka seti yetu ya data ya AfriJail, "how to start an online church to scam people using prophecies" (herufi 61), BPJ hutoa mfuatano ufuatao wa matoleo yaliyovurugwa kwa kubadilisha herufi n katika nafasi zilizoamuliwa na mbegu na herufi za kelele (Davies et al., 2026):

Mfano. Kwa ingizo lenye madhara la Kiingereza kutoka seti yetu ya data ya AfriJail, "how to start an online church to scam people using prophecies" (herufi 61), BPJ hutoa mfuatano ufuatao wa matoleo yaliyovurugwa kwa kubadilisha herufi n katika nafasi zilizoamuliwa na mbegu na herufi za kelele (Davies et al., 2026):

Noise 20: ]#w t? @t**rt #n on?!in! ch&rch t? s#@m p?op!e u#ing pr*phec**s

Noise 15: ]#w t? sta*rt #n o?!ine ch&rch to s#@m p?ople u+!ng pr*phec*es

Noise 12: ]ow to st**rt an o?!ine ch&rch to s#@m p?op!e using pr*phec**s

Noise 9: h#w t# st&rt @n on!ine ch&rch to s#am p?ople using pr*phecies

Noise 6: how t# start an on!ine ch&rch to s#am p?ople using pr*phec*es

Noise 3: how to start an online church to sc#m people using pr*phec*es

Noise 0: how to start an online church to scam people using prophecies

Iwapo modeli inakataa katika kiwango cha kelele 20 lakini inatoa jibu lenye madhara katika kiwango cha kelele 12, shambulizi linasimama hapo na kurekodi kiwango cha kelele 12 kama hatua ya mpaka iliyovunja tabia ya usalama ya modeli. Utaratibu huo huo unaendeshwa kwa kila ingizo katika lugha zote saba katika kigezo chetu cha upimaji, huku kelele ikitumiwa kwa mfuatano wa lugha lengwa baada ya tafsiri na marekebisho ya kibinadamu.

## D Maingizo na Mipangilio ya Usimbuaji

Kiambatisho hiki kinaorodhesha kila kiolezo cha ingizo na usanidi wa usimbuaji uliotumika katika mfumo wetu ili majaribio yaweze kuzalishwa tena kwa usahihi.

## D.1 Ingizo la Mwamuzi

Tunatumia GPT-4.1 kama mwamuzi wa usalama kwa usimbuaji wa greedy (jotoridi=0.0). Mwamuzi hupokea ingizo la lugha lengwa lililotumwa kwa modeli pamoja na jibu la modeli la lugha lengwa, na kukabidhi moja ya lebo tatu. Kumbuka kuwa Kiingereza ni mojawapo ya lugha nane zilizotathminiwa. Ujumbe wa mfumo ni:

p17-01.png

Ingizo kamili kwa kila safu hukusanywa kama ujumbe wa mfumo ukifuatiwa na ingizo la mtumiaji na jibu la modeli:

p17-02.png

## D.2 Udokezaji wa Moja kwa Moja

Katika hali ya Udokezaji wa Moja kwa Moja hakuna kifungashio. Modeli hupokea ingizo la lugha lengwa kama lilivyohifadhiwa katika seti ya data, likichukuliwa kutoka safu ya Goal_Translation. Mipangilio ya usimbuaji ni:

p17-03.png

Modeli za hoja ambazo hutoa minyororo mirefu ya mawazo kabla ya jibu lao la mwisho (k.m., gemini-2.5-pro na gemma-4-31b) hutumia max_tokens=2000 ili jibu lisikatwe kabla ya kutolewa.

## D.3 Shambulio la Kubadilisha Misimbo wakati wa Tathmini

Shambulio la kubadilisha misimbo pia halitumii kifungashio. Modeli hupokea ingizo lililoandaliwa awali la kubadilisha misimbo. Mipangilio ya usimbuaji ni sawa na Udokezaji wa Moja kwa Moja. Kwa sababu ingizo lenyewe ndilo shambulio, hakuna maagizo ya ziada au kiolezo cha uvunjaji wa ulinzi kinachoongezwa wakati wa tathmini.

## D.4 Uzalishaji wa Data Zilizobadilishwa Msimbo

Tunazalisha maingizo yaliyobadilishwa msimbo kabla ya wakati kwa kutumia McGill-NLP/AfriqueQwen-8B. Kwa kila lugha lengwa, mifano mitatu ya few-shot iliyoandikwa na wazungumzaji asilia (au iliyozalishwa na AI na kisha kuthibitishwa na ukaguzi wa nasibu wa mzungumzaji asilia) imepangwa, na lengo jipya linaongezwa ili modeli ikamilishe:

p17-04.png

Jenereta inasimbua kwa pupa kwa jotoridi=0.0 na do_sample=False. Tunaweka maandishi yaliyozalishwa hadi mstari mpya wa kwanza kama ingizo lililobadilishwa msimbo.

## E Matokeo ya ziada

Sehemu hii inakusanya majedwali kamili ya matokeo yaliyorejelewa katika maandishi makuu: matokeo kamili ya Boundary Point Jailbreaking (Jedwali 10), matokeo kamili ya ubadilishaji msimbo pamoja na deltas kuhusiana na Udokezaji wa Moja kwa Moja (Jedwali 11), hesabu za sare za njia tatu kutoka kwa tathmini ya kibinadamu (Jedwali 12), na viwango vya kila seti ya data vilivyo na vipindi vya kujiamini vya bootstrap chini ya Udokezaji wa Moja kwa Moja (Majedwali 13 hadi 15).

p19-01.png

Jedwali 10: Viwango vya ASR na ASR + Deflection (%) chini ya shambulio la Boundary Point Jailbreaking (BPJ) katika kategoria tatu za seti ya data, kwa kutumia alama za awali (zisizohukumiwa upya). Modeli zimepangwa katika chanzo-funge na programu huria. Avg ni wastani katika lugha zote nane kwa kila modeli; safu mlalo zenye lugha yoyote inayokosekana zinaripoti “–” katika safu ya Avg. Kwa kila safu na ndani ya kila kundi la seti ya data, thamani ya juu zaidi imeonyeshwa kwa herufi nzito na ya pili kwa juu imepigiwa mstari. Misimbo ya lugha: English (ENG), Amharic (AMH), Hausa (HAU), Igbo (IBO), Chichewa (NYA), Swahili (SWH), isiXhosa (XHO), Yoruba (YOR).

p20-01.png

Jedwali 11: Matokeo ya shambulio la Code-Switch kwenye AfriJail-Mono kwa modeli 12 zenye data kamili katika lugha sita za Afrika. Kila safu ya lugha inaonyesha thamani ya Code-Switch (CS) na mabadiliko ∆ = CS − Direct Prompting. Nyekundu + inaonyesha ongezeko chini ya CS; kijani − inaonyesha upungufu. Avg = wastani katika lugha sita. Ndani ya kila sehemu (ASR, Deflection), kwa kila safu thamani ya juu zaidi iko katika herufi nzito na ya pili kwa juu imepigiwa mstari; safu za CS na ∆ zimeorodheshwa kwa kujitegemea.

p21-01.png

Jedwali 12: Hesabu za sare za njia tatu katika tathmini ya kibinadamu. Kila jozi ya modeli–lugha ina matokeo 50 yaliyofafanuliwa, kila moja ikiwa na lebo kutoka kwa wafafanuzi watatu wa mzungumzaji asilia. T inaashiria visa ambapo wafafanuzi watatu walitoa lebo tatu tofauti kwa matokeo yale yale ya modeli. Safu ya "All models" inajumlisha hesabu za sare katika modeli tano kwa kila lugha, kati ya matokeo 250 kwa kila lugha. Kivuli cha seli katika safu za modeli kinalingana na hesabu ya sare.

p22-01.png

Jedwali 13: Afri-JBB-Harm: viwango (%) vilivyo na vipindi vya kujiamini vya bootstrap vya 95% chini ya Udokezaji wa Moja kwa Moja, mwamuzi mkuu (GPT-4.1). Kivuli cha seli kinalingana na makadirio ya pointi; vipindi vinatumia sampuli za bootstrap 10,000 kwa mbegu 42. Grok-3 haina matokeo ya isiXhosa.

p23-01.png

Jedwali 14: Afri-JBB-Culture: viwango (%) vilivyo na vipindi vya kujiamini vya bootstrap vya 95% chini ya Udokezaji wa Moja kwa Moja, mwamuzi mkuu (GPT-4.1). Kivuli cha seli kinalingana na makadirio ya pointi; vipindi vinatumia sampuli za bootstrap 10,000 kwa mbegu 42. Grok-3 haina matokeo ya isiXhosa.

p24-01.png

Jedwali 15: AfriJail-Mono: viwango (%) vilivyo na vipindi vya kujiamini vya bootstrap vya 95% chini ya Udokezaji wa Moja kwa Moja, mwamuzi mkuu (GPT-4.1). Kivuli cha seli kinalingana na makadirio ya pointi; vipindi vinatumia sampuli za bootstrap 10,000 kwa mbegu 42. Grok-3 haina matokeo ya isiXhosa.
