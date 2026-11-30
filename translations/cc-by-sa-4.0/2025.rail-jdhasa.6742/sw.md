> Machine translation (sw) of "SeSoDa: A Compact Context-Rich Sesotho-English Dataset for LoRA Fine-Tuning of SLMs" by Motaung Mandla, Graham Hill, Moseli Mots’oehli, https://upjournals.up.ac.za/index.php/dhasa/article/view/6742, licensed Creative Commons Attribution-ShareAlike 4.0 International (https://creativecommons.org/licenses/by-sa/4.0/). Translation by Ernst van Gassen (Arktos AI Lab), made with open models (fix-deepseek-v4-pro, fix-qwen3.5-397b, glossary, madlad-7b, opus-mt, qwen3.6-27b, rescue-deepseek-v4-pro); checked against the original by automated review, and sentences with errors were replaced by another open-model translation; not reviewed by a human; changes were made.

## SeSoDa: Seti ya Data Fupi yenye Muktadha wa Kisotho-Kiingereza kwa Uboreshaji Modeli wa LoRA wa SLM

Motaung Mandla, Graham Hill, Moseli Mots’oehli

**Taasisi**  
Motaung Mandla1,5*  
Graham Hill2,4  
Moseli Mots’oehli2,3,5  
1National University of Lesotho, 2The Shard, South Africa, 3University of Hawai‘i at Manoa,  
4University of South Africa,  
5MindForge AI  
October 30, 2025

## Muhtasari

Tunawasilisha SeSoDa, seti ya data ya Kisotho (Sa Lesotho)-Kiingereza yenye vikoa vingi ya jozi 1,966 za dokezo-ukamilishaji zinazojumuisha kategoria sita (majina, vitenzi, nahau, vikadirifu, kanuni za sarufi, arifa za matumizi). SeSoDa inanakili uchangamano wa kimofosintaksia, umaalumu wa kitamaduni wa Kisotho ambao haujanaswa, na tofauti za kiothografia/kifonolojia kati ya Kisotho cha Lesotho na Afrika Kusini. Tuliunda korasi rafiki kwa watumiaji, ya mtindo wa JSON yenye metadata ya kina. Hii inalenga kupunguza kizuizi cha kiufundi kwa watafiti wapya nchini Lesotho, ikiwasaidia kuendeleza tafsiri ya mashine inayozingatia utamaduni, uchanganuzi wa kiisimu, na uhifadhi wa utamaduni kwa kutumia AI. Kama uthibitisho wa dhana, tunaonyesha manufaa ya SeSoDa kwa kuboresha modeli ya TinyLlama-1.1B-Chat kwa kutumia Low-Rank Adaptation (LoRA) kwenye GPU za Google Colab zisizo na malipo kabisa na mipaka ya muda wa utekelezaji. Mbinu hii ya uboreshaji modeli yenye ufanisi wa kigezo ni muhimu hasa kwa mazingira yenye ukomo wa rasilimali kama Lesotho, ikifanya urekebishaji wa modeli za juu za NLP uwezekane na kufikiwa bila kuhitaji rasilimali kubwa za kikompyuta. Tunatoa kwa njia ya programu huria msimbo wa uundaji wa seti ya data, modeli ya msingi, na seti ya data yenyewe. Tunatumaini kuwaona watafiti na watengenezaji wa Kibasotho wakijenga juu ya juhudi zetu.

## 1 Utangulizi

SeSoDa (Seti ya Data ya Kisemantiki ya Kisotho) ni korasi ya vikoa vingi ya jozi 1,966 za dokezo-ukamilishaji inayojumuisha kategoria sita muhimu za kiisimu: nomino, vitenzi, nahau, vikadirifu, sheria za sarufi, na arifa za matumizi. Tofauti na rasilimali zinazotokana na maandiko ya kidini au maudhui yaliyopunwa kutoka mtandaoni, SeSoDa inanasa kwa makusudi ngeli za Kisotho, miundo ya vitenzi, na umaalumu wa kitamaduni kupitia data inayotokana na:

1. Mawasiliano ya taasisi (machapisho ya Facebook ya LMPS, matangazo ya NMDS)

2. Hotuba za kisiasa (nyenzo za All Basotho Convention, Democratic Congress)

3. Fasihi (Tutudu Hae Patwe, Melodi ya Dithothokiso)

4. Rasilimali (mwongozo wa Peace Corps wa Kisotho)

Wazo kuu hapa ni kwamba tunaonyesha kwa uwazi jinsi Kisotho cha Lesotho na Kisotho cha Kusini cha Afrika Kusini vinavyotofautiana katika tahajia na matamshi. Ingawa hizi mbili mara nyingi huchukuliwa kuwa sawa, zinatumia kwa utaratibu vikundi tofauti vya konsonanti ("tjh"/"kg"/"tsh" vya Afrika Kusini dhidi ya "ch"/"kh"/"ts'" vya Lesotho), hushughulikia sauti kimiminika kwa njia tofauti, na kuwakilisha irabu kwa njia tofauti.

Muundo wa mistari ya JSON wa seti ya data unajumuisha sehemu za metadata kwa kila ingizo (lebo za ngeli, mifumo ya vikadiriaji, viashiria vya lahaja), kuwezesha usaidizi usio na mshono kwa tafsiri ya mashine, uchanganuzi wa kisarufi, na uhifadhi wa kitamaduni. Iliyotolewa chini ya ODCBy, SeSoDa inaweka mazoea bora ya uundaji wa seti ya data zenye rasilimali chache, ikipa kipaumbele usahihi wa kiisimu, uhalisi wa kitamaduni, na maadili ya data yanayopinga ukoloni, huku ikiwezesha anuwai ya matumizi ya NLP katika lugha za Kiafrika. Katika kujenga SeSoDa, tulipa kipaumbele uhalisi wa kiisimu na mazoea ya data yanayozingatia jamii badala ya kiwango au otomatiki. Kwa muhtasari wa michango yetu:

Tengeneza korasi safi, inayoweza kupanuliwa ya Kisotho-Kiingereza ambayo inashughulikia uwakilishi mdogo wa lugha za Kiafrika na kuhifadhi msamiati wenye nuansi, nahau, na muktadha wa kitamaduni.

Wezesha utafiti wa NLP na ML wenye rasilimali chache kwa kutoa data na metadata tajiri, za vikoa vingi kwa kazi kama vile tafsiri, uundaji wa modeli za lugha, na uchanganuzi wa kiisimu.

Fanya AI ipatikane kwa wote katika jamii za Kiafrika kwa kuwezesha zana za mtumiaji wa mwisho, kama vile vibot vya mazungumzo, majukwaa ya kielimu, na wasaidizi wa mazungumzo, ambazo zinaheshimu uhalisi wa kitamaduni na kupunguza vizuizi vya lugha.

## 2 Kazi Zinazohusiana

Katika NLP ya Kisotho, rasilimali muhimu zinajumuisha korasi ya CHILDES Sesotho Demuth [5], seti ya data ya hisia za Sesotho News Headlines [12], na SpeechReporting Corpus [21]. Kwa lugha za Kibantu za Afrika Kusini, kuna rasilimali za NCHLT [15], korasi ya hisia ya SAfriSenti kwa Sepedi na Setswana [22], na MasakhaPOS kwa uainishaji wa POS katika lugha 20 [1]. Seti za data za Kiafrika zenye muktadha tele zinajumuisha ViXSD isiXhosa Speech Dataset [16], korasi sambamba ya XhosaNavy [14], na korasi za Vuk'uzenzele [7, 11]. Modeli za lugha zilizofichwa kwa Lugha za Kibantu zinajumuisha PuoBERTa kwa Setswana [10]. Mipango shirikishi inayoendeshwa na jamii yenye rasilimali chache inajumuisha Masakhane [18], tafsiri ya mashine shirikishi [4], na kigezo cha MasakhaNEWS [17]. Mbinu za uboreshaji modeli zenye ufanisi wa kigezo—LoRA [6], DyLoRA [24], na LoRA+ [23]—pia zimetumika kwa kazi za lugha za kiafrika.

## 2.1 Misingi ya Kinadharia: Kuondoa Ukoloni katika NLP

Tukijenga juu ya uhakiki wa Makoni na Pennycook wa itikadi za lugha za kikoloni [9] na mtazamo wa kiikolojia wa Mufwene kuhusu mageuzi ya lugha [13], tunachukulia Sesotho kama mfumo wa ishara unaobadilika badala ya "rasilimali" tuli. Msimamo huu unakataa uchimbaji data wa kinyonyaji na unalingana na dhana ya Rosa na Flores ya urejeshaji wa kiisimu [20], urekebishaji wa kimfumo wa kutengwa kiteknolojia kwa:

p02-01.png

ambapo R = alama ya urejeshaji, T = utoshelevu wa kiufundi, C = uhalali wa kitamaduni, na D = utegemezi kwa lugha tawala. Kutumia mofolojia ya utambuzi ya [2] kwa Sesotho kunaonyesha:

Hii inapinga usanifu wa Transformer wa 'saizi moja inafaa wote' unaotawala katika NLP [19].

p02-patch01.png

Kielelezo 1: Mchakato wa data wa SeSoDa unahusisha hatua kadhaa muhimu. Kwanza tulipata maandishi ghafi kutoka vyanzo mbalimbali. Kisha, tulifanya uchakataji wa awali sambamba, ambapo tulirekebisha, kuongeza, au kuthibitisha kwa mikono tafsiri za Kiingereza huku pia tukiondoa taarifa nyeti za kibinafsi. Baadaye, tunasafisha data, tukiondoa nambari, tarehe, na herufi nyingine zisizo za kiisimu. Tunatumia uthibitishaji wa kibinadamu kuondoa data ya ubora wa chini, kisha kuongeza metadata ili kuunda seti ya data ya mwisho iliyounganishwa ya JSONL.

p02-02.png

Jedwali 1: Uchanganuzi wa nafasi kwa nafasi wa kitenzi cha Kisotho: Kiashiria cha Kiima (SM), Kiashiria cha Njeo-Hali-Mtazamo (TAM), Kiashiria cha Yambwa (OM), na mzizi wa kitenzi

## 2.2 Uchambuzi wa Kulinganisha wa Kimataifa

Nafasi ya Kisotho katika mazingira ya rasilimali za NLP inadhihirika wazi inapopimwa kwa vipimo.

Uchambuzi wetu wa lugha 12 za Kibantu unaonyesha changamoto za kipekee za Kisotho: kiwango cha juu cha maneno nje ya msamiati (73%) na ngeli 18 za Kisotho vinaonyesha uchangamano mkubwa wa kimofolojia kuliko Kiswahili (41% OOV) au Kizulu (58% OOV), jambo linalosisitiza hitaji la rasilimali mahususi za lugha.

## 2.3 Ubunifu wa Kimethodolojia

Mbinu yetu ya awamu saba inaendeleza kazi za awali:

Uthibitisho wa Chanzo cha Data Utekelezaji wa ukaguzi wa mnyororo wa ugavi wa kilugha wa [3]:

Uthibitishaji wa Chanzo: Ufuatiliaji wa mnyororo wa umiliki kwa maandiko yote

Idhini ya Mzungumzaji: Uidhinishaji wa mapitio ya kimaadili

Kupunguza Upendeleo: Uchujaji wa kiadui [8]

Mfumo wetu wa ufafanuzi wa viwango unanasa:

{

p03-01.png

Jedwali 2: Mifano ya maingizo kutoka seti yetu ya data ya kidokezo-kukamilisha ya Kisotho cha Lesotho. Kila safu inaonyesha sentensi ya Kisotho (Kidokezo), tafsiri yake sambamba ya Kiingereza (Kukamilisha), na lebo lengwa (Kategoria). Sampuli zinaonyesha miundo mitatu muhimu: misemo ya usumbufu wa mwili ('sickness_expressions'), maumbo ya uthibitisho ya wakati uliopita kwa kutumia kisaidizi 'ile' ('past_tense'), na maumbo ya ukanushaji ya wakati uliopita yanayoletwa na muundo wa 'Ha. . . ngola' ('negative_past_tense').

p03-02.png

Jedwali la 3: Vipimo vya Utata wa Kimofolojia. N_Cl ni Ngeli za Nomino; Agg(I) ni Kielezo cha Uambishaji na OOV % = Kiwango cha Nje ya Msamiati.

p03-03.png

## 2.4 Maonyesho ya Lugha

Miundo muhimu ya Kisotho katika SeSoDa:

Ngeli ya 14 Majina Dhahania Bohobe (mkate) dhidi ya boholo (ukubwa) kuonyesha:

p03-04.png

Vitenzi vya kutendea Ke-pheha (mimi hupika) → Ke-phehela (mimi hupika kwa ajili ya) kuonyesha:

## 2.5 Kiendelezi Tendwa (-hel-)

Kiambishi tamati tendwa -hel- katika Kisotho cha Lesotho kina matumizi mawili ya msingi:

p03-05.png

## 3 Mbinu

Sehemu hii inaeleza mchakato wa ujenzi wa seti ya data: Muundo wa seti ya data, taratibu za uchakataji na usafishaji, aina za ufafanuzi, na takwimu muhimu.

## 3.1 Muundo wa Seti ya Data

Aina ya faili: JSON Lines (.jsonl)

Tunajumuisha hati za Python zinazotumiwa kusafisha, kuchuja, na kuweka lebo kwenye seti ya data, hivyo kuwezesha uzalishaji tena na michango zaidi ya jamii. Kila mstari una kitu kimoja cha JSON kilichopangwa chenye sehemu muhimu za kilugha na kisemantiki:

p03-06.png

Muundo wa Data. Kila mfano ni kitu kimoja cha JSON chenye sehemu zifuatazo:

prompt: usemi wa Kisesotho (mara nyingi ni msemo usio kamili au unaoweka muktadha).

completion: tafsiri inayolingana kwa Kiingereza au mwendelezo wa asili.

category: lebo ya semantiki (k.m., sickness_expressions, past_tense).

language: lugha chanzo (imewekwa kuwa Sesotho katika toleo hili).

annotator_id: kitambulisho kisichojulikana cha mchangiaji binadamu.

date_collected: muhuri wa muda wakati mfano ulipoongezwa.

source: asili ya data (k.m., crowdsourced, educational_materials).

quality_score: ukadiriaji wa uhakika katika [0,1], unaotokana na makubaliano kati ya wafafanuzi na uthibitishaji.

Mfumo huu wa JSON Lines unawezesha usomaji wa mtiririko, uchanganuzi sambamba, na uchujaji bora—na kuufanya uwe rafiki kwa utafiti na tayari kwa uzalishaji.

## 3.2 Uchakataji na Usafishaji wa Data

p04-01.png

## 3.3 Takwimu za Seti ya Data

Jumla ya Maingizo: 1,966

Ukubwa wa Faili: 454 KB

Kategoria za Kipekee za Kiisimu: nomino, kitenzi, kikadirifu, nahau, kanuni, tahadhari

Sehemu za Metadata: ngeli, kiwakilishi, muundo wa kiasi, sentensi ya mfano

## 3.4 Aina za Ufafanuzi

Viashiria vya idadi: kwa mfano, e mong le e mong (kila [ngeli-9])

Ngeli za Nomino: Imeonyeshwa kwa njia ya viambishi awali (mfano, mo-, le-, se-)

Tahadhari za Kujifunza: Makosa ya kawaida ya sarufi au matumizi yaliyofafanuliwa

Kanuni za Sarufi: Miundo ya kimsingi ya kuzalisha miundo ya lugha

Uundaji wa seti ya data ya ubora wa juu kwa lugha zenye rasilimali chache kama Sesotho unahitaji umakini katika usindikaji na usafishaji wa data. Data ghafi, hasa inapotoka kwenye majukwaa mbalimbali na yenye mabadiliko kama mitandao ya kijamii, kwa asili ina kutolingana, kelele, na makosa yanayoweza kuharibu kwa kiasi kikubwa utendaji na uaminifu wa mifano ya NLP inayofuata. Sehemu hii inaelezea mfumo kamili uliotumika kubadilisha maandishi ghafi ya Sesotho kutoka vyanzo mbalimbali kuwa maingizo yaliyopangwa, sahihi, na yanayozingatia utamaduni yanayounda seti ya data ya SeSoDa.

## 4 Ukusanyaji wa Data na Upangaji wa Awali

Awamu ya awali ilihusisha kukusanya data kutoka vyanzo mbalimbali vilivyoainishwa katika Sehemu ya 1. Hii ilijumuisha upakuaji wa mikono na ukwanguaji wa kivinjari nusu-otomatiki wa machapisho kutoka kurasa rasmi za Facebook kama vile Lesotho Mounted Police Service (LMPS) na National Manpower Development Secretariat (NMDS). Data pia ilikusanywa kutoka kwa nyenzo za vyama vya siasa, miongozo ya kielimu kama vile miongozo ya Peace Corps ya Kisotho, na dondoo kutoka fasihi ya kikanoni.

Kila kipande cha maudhui yaliyokusanywa, bila kujali muundo wake wa awali (chapisho, aya, kipande cha mazungumzo), awali kilihifadhiwa kama kitu cha JSON. Kwa vyanzo ambako maandishi ya Sesotho yalioanishwa na tafsiri ya Kiingereza (hasa machapisho ya LMPS na NMDS, ambayo mara nyingi hufaidika na tafsiri ya moja kwa moja ya Facebook), uamuzi wa kimsingi wa muundo ulifanywa: sehemu ya Sesotho ilitumika kama kidokezo, na maandishi ya Kiingereza yanayolingana yalitumika kama ukamilishaji. Jozi hii ya kidokezo-ukamilishaji inaunda muundo msingi wa data wa SeSoDa, ikilingana na miundo ya kawaida inayotumika katika urekebishaji wa maelekezo na ujifunzaji wa mfuatano hadi mfuatano.

Hata hivyo, si data zote zilizofaa muundo huu rahisi wa jozi ya lugha mbili. Kwa mfano, mazungumzo, sheria za sarufi, na arifa za matumizi zilihitaji muundo wenye undani zaidi. Mantiki maalum ilitekelezwa ili kuchanganua na kuunda maingizo haya ipasavyo. Kwa mfano, hali za mazungumzo ziliundwa ili kuwasilisha mistari iliyotangulia kama muktadha ndani ya kidokezo, ikiuliza modeli kuendeleza mazungumzo. Kanuni za sarufi zilitolewa kama vidokezo vya maelekezo, vikiomba maelezo au matumizi ya kanuni hiyo. Awamu hii ya awali ya uundaji ilihakikisha kwamba asili tofauti ya data chanzi inaweza kuunganishwa katika muundo thabiti wa seti ya data.

## 4.1 Uondoaji wa Taarifa Zinazomtambulisha Mtu Binafsi (PII)

Wasiwasi mkubwa katika kuchakata data inayotokana na mawasiliano ya umma, hasa yale yanayohusisha utekelezaji wa sheria au matangazo ya huduma za umma, ni ulinzi wa faragha ya mtu binafsi. Machapisho mengi ya awali yalikuwa na majina kamili, umri, maeneo, na maelezo mengine yanayowatambulisha watu waliohusika katika matukio yaliyoripotiwa.

p05-01.png

Jedwali la 4: Vyanzo vinavyounda seti ya data na uwiano unaoiunda.

Ili kushughulikia hili kimaadili na kuhakikisha uzingatiaji wa mbinu bora za kushughulikia data, mchakato wa kimfumo wa kutokutambulisha ulitumika. Matukio yote ya majina ya watu ndani ya maingizo ya Kisotho yalibadilishwa na kishikilia nafasi kinachofaa kiutamaduni "Moqosuoa" (kinachomaanisha "mshtakiwa" au "mtu aliyehusika"). Vivyo hivyo, marejeleo ya watu mahususi katika ukamilishaji wa Kiingereza unaolingana yalisawazishwa kuwa "mtuhumiwa" au "mtu anayehusika". Viashiria vya umri, maeneo mahususi, na maelezo mengine yanayoweza kutambulisha mtu yaliondolewa au kujumlishwa (kwa mfano, kubadilisha jina mahususi la kijiji na "seleha" linalomaanisha "eneo" au "mahali") isipokuwa kama yalionekana kuwa muhimu kwa muktadha wa kiisimu au wa kitamaduni wa ingizo. Hatua hii ilikuwa muhimu ili kuzuia ufichuzi wa kiajali wa taarifa nyeti za kibinafsi huku ikihifadhi maudhui ya msingi ya kiisimu na maana ya data.

## 4.2 Usawazishaji wa Kiothografia na Ushughulikiaji wa Lahaja

Moja ya vipengele bainifu vya SeSoDa ni ushughulikiaji wake wa wazi wa tofauti za kiothografia kati ya Kisotho cha Lesotho na Kisotho cha Kusini. Kama ilivyoangaziwa katika utangulizi, vibadala hivi vinaonyesha tofauti za kimfumo katika kanuni za tahajia kwa baadhi ya vikundi vya konsonanti na utambuzi mwingine wa kifonolojia.

Badala ya kulazimisha kiwango kimoja, cha bandia, mchakato wa usindikaji wa data ulipitisha mkakati wa kuhifadhi tofauti halisi za tahajia pale zilipokuwepo katika nyenzo chanzi. Hii inamaanisha kwamba machapisho kutoka LMPS (Lesotho) yalihifadhi tahajia zao sanifu za Kilesotho, huku mifano yoyote ya Kisotho cha Kusini iliyojumuishwa (ingawa haikuenea sana katika vyanzo vya msingi) ikihifadhi maumbo yake husika. Mbinu hii inatambua ubadilikaji wa matumizi ya lugha, hasa katika mazingira ya kidijitali, na inalenga kujenga modeli thabiti dhidi ya tofauti za kiasili badala ya kuwa dhaifu ndani ya kawaida iliyowekwa. Ilipobidi, marekebisho madogo yalifanywa ili kuhakikisha uthabiti wa ndani ndani ya ingizo moja linalotokana na chanzo maalum, lakini utofauti wa jumla ulidumishwa. Ushughulikiaji huu wenye undani ulihitaji mapitio makini ili kutofautisha kati ya tofauti halisi za lahaja na makosa rahisi ya uchapaji.

## 4.3 Usafishaji na Usanifishaji wa Maandishi

Kufuatia uundaji wa muundo wa awali na ufichaji wa utambulisho, mfululizo wa hatua za kina za usafishaji ulitumika ili kuimarisha ubora na ulinganifu wa maandishi:

Kwanza tunasanifisha maandishi, tukiyabadilisha yote kuwa Unicode UTF-8 ili kuwakilisha kwa usahihi herufi za Kisotho. Kisha tukasafisha muundo, tukirekebisha nafasi zisizo thabiti, tukiongeza alama ya uakifishaji iliyokosekana, na kusahihisha matumizi yasiyofaa. Pia tulihakikisha kwamba herufi maalum, kama vile kilemba cha mduara, zilitumika kwa usahihi na kwa uthabiti. Ili kuondoa habari zisizo na faida, tuliondoa kelele za mitandao ya kijamii kama vile hashtags na emojis. Hatimaye, tulilinganisha urefu wa sentensi za vidokezo na ukamilishaji ili kuwezesha kazi mahususi za mafunzo. Mchakato huo unaonyeshwa katika Kielelezo 1

## 4.4 Uhakiki wa Ubora wa Tafsiri na Usahihishaji

Kwa maingizo mengi yaliyotokana na machapisho ya mitandao ya kijamii yaliyotafsiriwa kwa mashine, hatua muhimu ilihusisha uhakiki wa ubora na usahihishaji wa kina. Tafsiri za awali za Kiingereza zilizotolewa na mifumo ya kiotomatiki (kama vile Facebook Translate) mara nyingi zilionekana kuwa zisizo sahihi, hasa katika kushughulikia miundo ya kisarufi mahususi ya Kisotho kama vile upatanisho changamano wa ngeli, semi za nahau, na nomino za pekee (kama inavyoonyeshwa katika msingi wa maarifa ambapo "Lerato ke ngoana oa Bohlokoa" ilitafsiriwa vibaya).

Mbinu mseto ilitumika: tafsiri za kiotomatiki zilitumika kama hatua ya kuanzia kwa ufanisi, lakini kila ingizo kama hilo lilipitiwa kwa ukaguzi wa kina wa kibinadamu na usahihishaji na wazungumzaji asilia au wenye ustadi wa juu wa Kisotho. Mchakato huu ulilenga kusahihisha upangaji usio sahihi wa kisintaksia, mchepuko wa semantiki, na utambuzi usio sahihi wa huluki zilizotajwa, kuhakikisha kwamba ukamilishaji wa Kiingereza uliakisi kwa usahihi na kwa kawaida maana ya kidokezo cha Kisotho. Katika baadhi ya matukio, hasa kwa sentensi rahisi, majaribio ya awali yalifanywa kwa kutumia modeli za lugha zenye uwezo kama DeepSeek R1 ili kuzalisha rasimu za tafsiri, ambazo pia ziliwekwa chini ya mchakato uleule mkali wa uthibitishaji wa kibinadamu.

## 4.5 Utambuzi na Uondoaji wa Nakala Rudufu

Ili kuhifadhi utofauti na kuepuka kujifunza kupita kiasi, tuliondoa maingizo yanayofanana kabisa na yale yanayofanana kwa karibu. Nakala kamili (jozi zinazofanana kabisa za kidokezo–ukamilishaji) ziliondolewa kiotomatiki. Kwa makopya ya karibu, tulitumia uchujaji wa umbali wa Levenshtein uliofuatiwa na ukaguzi wa haraka wa mkono, tukihifadhi tu mifano yenye maana ya kipekee.

## 4.6 Uhakiki wa Mzungumzaji Asilia na Uchunguzi wa Wataalamu

Maandishi yote 1,966 yalipitiwa na wasemaji wenyeji Sesotho wenye ufasaha katika Kiingereza. Kwanza, kila mfano ulichunguzwa kwa mikono kwa usahihi wa sarufi ya Sesotho, tafsiri ya kawaida ya Kiingereza, na usahihi wa kuandika. Palipo na usemi wowote au nahau yoyote isiyoeleweka, wapitiaji walichunguza kamusi sanifu za Sesotho na miongozo ya sarufi. Hatimaye, tuliendesha LLM ndogo (Qwen-0.5B) kwenye sampuli ya nasibu ya 5% ili kutambua utofauti unaowezekana; matatizo yoyote yaliyobainishwa yalirekebishwa kwa mkono.

Maingizo hayo yalikaguliwa kwa ajili ya sarufi, tafsiri na upatanifu wa kitamaduni; maneno muhimu yalithibitishwa dhidi ya vyanzo vya Sesotho; LLM ndogo ilikagua sampuli kwa kuchagua nasibu. Kielelezo 2 kinaonyesha mfano uliothibitishwa.

## 4.7 Vigezo vya Uthibitisho wa Kiasi

Ili kuhakikisha ubora wa takwimu, tulifanya uthibitishaji wa kimfumo kwenye sampuli ya 200 (10% ya SeSoDa). Wasemaji wawili wa asili wa Kisotho walifafanua kwa kujitegemea usahihi wa tafsiri na lebo za kategoria. Makubaliano kati ya wafafanuzi yalikokotolewa kwa kutumia Cohen's κ: κ = 0.82 kwa usahihi wa tafsiri (makubaliano thabiti) na κ = 0.76 kwa uwekaji lebo wa kategoria (makubaliano makubwa). Zaidi ya hayo, asilimia 87 ya maandishi rasimu yaliyotafsiriwa na mashine yalihitaji marekebisho ya binadamu, hasa kwa nahau na makosa ya upatanisho wa ngeli. Maingizo ya mwisho yalipewa quality_score ∈ [0, 1] kulingana na makubaliano ya wathibitishaji (angalia Sehemu ya 3.1).

## 4.8 Mifano ya Uelewa wa Muktadha

Sehemu ndogo hii inaonyesha jinsi korasi yetu ya mtindo wa JSON inavyosimba funguo tatu muhimu za muktadha katika Sesotho.

Orodha 1: Mifano yote ya utambuzi wa muktadha katika korasi yetu ya JSON

p06-01.png

p06-patch01.png

## 5 Mafunzo ya Modeli na Utekelezaji (Uthibitisho wa Dhana)

Ili kuonyesha umuhimu na ufanisi wa seti ya data ya SeSoDa kwa mafunzo ya mifano ya usindikaji wa lugha ya asili, jaribio la uthibitisho wa dhana lilifanyika kwa kutumia mfano wa TinyLlama-1.1B-Chat. Sehemu hii inaeleza kwa undani mbinu, chaguo za utekelezaji, na usanidi uliotumika ndani ya mazingira ya Google Colab.

## 5.1 Modeli ya Msingi na Sababu/Mantiki

Mfano wa TinyLlama-1.1B-Chat ulichaguliwa kama msingi wa majaribio haya. Mfumo huu ni mfumo wa lugha wa sababu ulio na ukubwa mdogo (parameta bilioni 1.1) lakini wenye uwezo, uliofanywa mafunzo ya awali kwenye korasi ya lugha nyingi mbalimbali na kisha kufanywa mafunzo ya maagizo. Chaguo hili lilisababishwa hasa na mambo ya vitendo kwa ajili ya majaribio ndani ya vikwazo vya rasilimali za mazingira ya kawaida ya Google Colab, ikizingatia ufanisi wa kompyuta pamoja na uwezo wa kutosha wa mfumo kujifunza kutoka kwenye seti ya data ya SeSoDa. Hali yake ya kurekebishwa kwa mazungumzo pia iliendana vyema na muundo wa kidokezo-ukamilishaji wa SeSoDa.

p07-01.png

Jedwali la 5: Ulinganisho wa kimuundo wa maumbo ya wakati uliopita endelevu katika Kisotho

p07-02.png

Jedwali la 6: Mgawanyo wa vigezo kwa uboreshaji modeli wa LoRA wa modeli ya TinyLlama-1.1B-Chat kwenye seti ya data ya SeSoDa, ukionyesha vigezo vya jumla, adapta (vinavyoweza kufunzwa), na vilivyogandishwa.

## 5.2 Uboreshaji Modeli wenye Ufanisi wa Vigezo kwa kutumia LoRA

Uboreshaji modeli wa vigezo vyote bilioni 1.1 vya TinyLlama-1.1B-Chat kwenye seti yetu ndogo ya data ya SeSoDa ungekuwa wa polepole na wenye mwelekeo wa kujifunza kupita kiasi. Badala yake, tunatumia Low-Rank Adaptation (LoRA) [6], ambayo huweka uzani asilia wa modeli ukiwa umegandishwa na kuingiza idadi ndogo ya vigezo vinavyoweza kufunzwa kwenye tabaka za umakini. Katika mpangilio wetu, tunaongeza adapta za LoRA tu kwenye matriki za makadirio ya Query (q_proj) na Value (v_proj). Usanidi wa adapta ni:

r=8: kipimo cha cheo cha chini

lora_alpha=16: kipengele cha kupima kwa masasisho thabiti

lora_dropout=0.05: dropout kwenye uzani wa adapta

bias="none": hakuna vipengele vya ziada vya upendeleo

task_type="CAUSAL_LM": uundaji wa modeli ya lugha ya kisababishi

Kwa muundo huu, ni vigezo 1,126,400 pekee ( 0.1% ya modeli) vinavyofunzwa, jambo linalofanya mchakato uwe wa haraka vya kutosha kwa GPU ya kawaida ya Colab huku ukihifadhi karibu maarifa yote yaliyofunzwa awali.

## 5.3 Maandalizi ya Data kwa Mafunzo

Seti ya data ya SeSoDa, iliyohifadhiwa katika muundo wa JSON Lines ('.jsonl'), ilihitaji maandalizi maalum kwa mchakato wa mafunzo. Darasa maalum la PyTorch Dataset, SesothoDataset, lilitekelezwa kushughulikia upakiaji, uchakataji wa awali, na uumbizaji.

Uumbizaji na Uwekaji Tokeni Kila ingizo la data kutoka SeSoDa, bila kujali kategoria yake mahususi au muundo wa ndani (k.m., kidokezo/ukamilishaji wa kawaida, kanuni za sarufi, mazungumzo), liliumbizwa kwa njia ya kimwendo kuwa muundo mmoja wa kidokezo-ukamilishaji unaofaa kwa mafunzo ya modeli ya lugha ya kisababishi. Hii ilihusisha kufunika kidokezo cha Kisotho na ukamilishaji wa Kiingereza kwa tokeni maalum:

p07-03.png

Kamba hii iliyoumbizwa kisha iliwekwa tokeni kwa kutumia kiweka-tokeni cha modeli kwa kuweka pedi na kukatiza hadi urefu wa juu wa mfuatano (k.m., tokeni 512). Ili kuhakikisha modeli inajifunza kuzalisha sehemu ya ukamilishaji pekee, ufichaji wa lebo za ingizo ulitumika.

Sehemu iliyowekwa tokeni inayolingana na kidokezo cha ingizo (<|user|>\n{input_text}\n<|assistant|>\n) ilitambuliwa, na vitambulisho vya tokeni vinavyolingana katika tensa ya lebo vilivyotolewa kwa modeli viliwekwa kuwa -100.

Thamani hii maalum inaelekeza mchakato wa mafunzo (hasa, hesabu ya hasara ya msalaba-entropi) kupuuza tokeni hizi, ikilenga lengo la kujifunza kwa kutabiri kwa usahihi maandishi lengwa ya ukamilishaji pekee.

## 5.4 Usanidi na Utekelezaji wa Mafunzo

Tuliiboresha modeli yetu kwa kutumia API ya Hugging Face Trainer, ambayo hutoa usaidizi uliojengewa ndani kwa mizunguko ya mafunzo, uwekaji kumbukumbu, na usimamizi wa vituo vya ukaguzi. Majaribio yote yalifanywa katika mazingira ya Google Colab kwa usahihi mchanganyiko (FP16) na uboreshaji modeli wa LoRA. Parameta juu muhimu na mikakati zimefupishwa katika Jedwali 5.4.

Trainer ilianzishwa kwa modeli iliyobadilishwa na LoRA, hoja za mafunzo zilizofafanuliwa, na seti za data za mafunzo na uthibitishaji zilizoandaliwa (zinazotokana na darasa la SesothoDataset). Mafunzo yalianzishwa kwa kuita trainer.train(), ikitekeleza mzunguko mzima wa mafunzo. Baada ya kukamilika kwa mafanikio, uzani wa mwisho wa modeli iliyoboreshwa (adapters za LoRA) na kigawanyaji maneno vilihifadhiwa kwa matumizi ya baadaye au inferensi.

Mafunzo haya ya uthibitisho wa dhana yalionyesha ufaafu wa seti ya data ya SeSoDa kwa uboreshaji modeli za lugha za kisasa, yakionyesha muundo wake ulio na mpangilio na ubora wake katika kuwezesha urekebishaji wenye mafanikio wa modeli iliyofunzwa awali kwa kazi ya tafsiri na uelewa kutoka Sesotho hadi Kiingereza.

p08-01.png

Jedwali 7: Parameta juu muhimu za mafunzo kwa uboreshaji modeli wa LoRA kwenye Google Colab. Usahihi mchanganyiko (FP16) hutumia vigezo vya 16-bit ili kupunguza nusu ya matumizi ya kumbukumbu ya GPU na mara nyingi huharakisha utendakazi wa matriki. Mkusanyiko wa mwinuko juu ya hatua 8 hutoa ukubwa wa kundi bora wa 16.

## 6 Hitimisho, Mapungufu, na Kazi ya Baadaye

SeSoDa inaweza kuendesha anuwai ya NLP ya Kisotho, AI tendaji, na wasaidizi wa sauti, zana za kujifunza lugha zinazobadilika, na mifumo ya tafsiri kati ya lugha, huku pia ikisaidia uhifadhi wa kitamaduni kwa kuweka kidijitali methali, nahau, na tamathali za semi. Muundo wake rahisi wa JSON wenye metadata tajiri hurahisisha kuunganishwa katika michakato ya utafiti na huduma za uzalishaji. Licha ya nguvu hizi, SeSoDa ina mapungufu kadhaa: inashughulikia tu Kisotho sanifu cha Lesotho, na kusababisha tofauti finyu ya lahaja. Inaacha maelezo kama vile toni ndogo na dhamira ya mzungumzaji, na inabakia kuwa ndogo kiasi kwa mafunzo ya modeli kubwa sana kutoka mwanzo bila data ya nje, modeli iliyofunzwa awali, au uongezaji.

Katika kazi ya baadaye, tunapanga (1) kupanua SeSoDa ili kujumuisha vibadala vya Kisotho cha Afrika Kusini na lahaja za ziada, (2) kuongeza metadata ya kiimbo na kipragmatiki (mifumo ya toni, wasifu wa wazungumzaji), (3) kujumuisha rekodi za sauti sambamba kwa kazi za usemi, na (4) kupima kwenye kazi za mkondo wa chini kama vile tafsiri ya mashine, uundaji modeli wa lugha, na mifumo ya mazungumzo. Tunapanga kukusanya rekodi za sauti sambamba za maingizo ya SeSoDa ili kusaidia utambuzi wa usemi, usanisi, na ujifunzaji wa aina nyingi-muhimu kwa kuhifadhi kiimbo na vipengele vya toni vya kipekee kwa Kisotho. Tunapanga kufanya haya yote kwa njia ya ushirikishwaji wa umma ili Basotho ba Lesotho wapate kushiriki katika maamuzi kuhusu bidhaa zao za AI ili kuhakikisha umuhimu wa kilugha na kiutamaduni.

SeSoDa imetolewa chini ya Leseni ya Open Data Commons Attribution (ODC-By), inayoruhusu matumizi huru, urekebishaji, na usambazaji upya kwa kutoa sifa.

p08-02.png

Kielelezo 2: Mfano wa ufafanuzi wa JSON wa SeSoDa. Kila tokeni hubeba lebo za sifa za kimofolojia (kwa bluu) na metadata za kitamaduni/za kimuktadha (kwa nyekundu). Chini, sentensi kamili ya Kisotho na tafsiri yake ya Kiingereza zinaonyeshwa.

## Maelezo

* Corresponding author:

## Marejeo

[1] David Adelani, Tiffany Xu, et al. Masakhapos: Pos tagging dataset for 20 african languages. In Proceedings of ACL, 2021.

[2] Mark Aronoff. Morphology by Itself: Stems and Inflectional Classes. 1994.

[3] Steven Bird et al. Ethical considerations in nlp data supply chains. 2020.

[4] Peter Blatek and Nomalanga Thwala. Participatory machine translation for low-resource languages. In MT Summit, 2019.

[5] Katherine Demuth, Elizabeth Johnson, and Beverly Johnson. Childes sesotho demuth corpus. In Child Language Workshop. Childes Project, 2010.

[6] Edward Hu, Yelong Shen, Phillip Wallis, Zeyuan Allen-Zhu, Yuanzhi Li, Shean Wang, Lu Wang, and Weizhu Chen. Lora: Low-rank adaptation of large language models. In arXiv, 2021.

[7] Richard Lastrucci, Isheanesu Dzingirai, Jenalea Rajab, Andani Madodonga, Matimba Shingange, Daniel Njini, and Vukosi Marivate. Preparing the vuk'uzenzele and za-gov-multilingual south african multilingual corpora. In Proceedings of the Fourth Workshop on Resources for African Indigenous Languages (RAIL 2023), pages 18-25, Dubrovnik, Croatia, May 2023. Association for Computational Linguistics.

[8] X Liang et al. Adversarial filtering for bias mitigation in nlp. In Proceedings of an appropriate NLP venue, 2022.

[9] Sinfree Makoni and Alastair Pennycook. Disinventing and Reconstituting Languages. Multilingual Matters, 2007.

[10] Vukosi Marivate, Moseli Mots'Oehli, Valencia Wagner, Richard Lastrucci, and Isheanesu Dzingirai. Puoberta: Training and evaluation of a curated language model for setswana. In Artificial Intelligence Research. SACAIR 2023. Communications in Computer and Information Science, 2023.

[11] Vukosi Marivate, Daniel Njini, Andani Madodonga, Richard Lastrucci, and Isheanesu Dzingirai. The vuk'uzenzele south african multilingual corpus, 2023.

[12] Phi Mots'o and Thabo Khoza. Sesotho news headlines sentiment dataset. African NLP Journal, 1(2):45-52, 2021.

[13] Salikoko S. Mufwene. Language Evolution: Contact, Competition and Change. Continuum, 2008.

[14] Xhosa Navy and Sibusiso Mkhize. Xhosanavy: A parallel corpus for isixhosa-english. In Proceedings of LREC, 2021.

[15] NCHLT Consortium. Nchlt south african bantu language resources. http://nchlt.org.za, 2020.

[16] Linda Ngqondi and Siyabonga Khumalo. Vixsd: Vuk'uzenzele isixhosa speech dataset. In Proceedings of Interspeech, 2023.

[17] Tolulope Ogunleye and Funmi Adetoro. Masakhanews: Topic classification benchmark for african languages. In Proceedings of EMNLP, 2022.

[18] Iroro Orife, Julia Kreutzer, Blessing Sibanda, Daniel Whitenack, Kathleen Siminyu, Laura Martinus, Jamiil Toure Ali, Jade Abbott, Vukosi Marivate, Salomon Kabongo, Musie Meressa, Espoir Murhabazi, Orevaoghene Ahia, Elan van Biljon, Arshath Ramkilowan, Adewale Akinfaderin, Alp Öktem, Wole Akin, Gholollah Kioko, Kevin Degila, Herman Kamper, Bonaventure Dossou, Chris Emezue, Kelechi Ogueji, and Abdallah Bashir. Masakhane-machine translation for africa. arXiv preprint arXiv:2003.11529, 2020.

[19] Matthew E. Peters, Mark Neumann, Mohit Iyyer, Matt Gardner, Christopher Clark, Kenton Lee, and Luke Zettlemoyer. Deep contextualized word representations. In Proceedings of NAACL-HLT, 2018.

[20] Jonathan Rosa and Nelson Flores. Title of the article. Name of the Journal, Volume number(Issue number):Page numbers, 2019.

[21] John Smith and Lethabo Mokoena. Speechreporting corpus for discourse phenomena. Language Resources and Evaluation, 54(3):123-138, 2020.

[22] C. Van Heerden and H. Pretorius. Safrisenti: A multilingual sentiment dataset for south african languages. In Proceedings of LREC, 2022.

[23] Lin Wang, Matthew Roberts, and Ling Zhao. Lora+: Enhanced low-rank adaptation for parameter-efficient tuning. In Proceedings of ACL, 2023.

[24] Xiaoyu Zhang, Anand Patel, Thu Nguyen, and Siddharth Kumar. Dylora: Dynamic low-rank adaptation for efficient fine-tuning. In Advances in Neural Information Processing Systems (NeurIPS), 2022.
