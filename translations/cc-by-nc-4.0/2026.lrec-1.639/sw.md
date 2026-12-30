> Machine translation (sw) of "Enhancing Multi-Label Emotion Analysis and Corresponding Intensities for Ethiopian Languages" by Tadesse Destaw Belay, Dawit Ketema Gete, Abinew Ali Ayele, Olga Kolesnikova, Iqra Ameer, Grigori Sidorov, Seid Muhie Yimam, https://aclanthology.org/2026.lrec-1.639/, licensed Creative Commons Attribution-NonCommercial 4.0 International (https://creativecommons.org/licenses/by-nc/4.0/). Translation by Ernst van Gassen (Arktos AI Lab), made with open models (fix-deepseek-v4-pro, glossary, madlad-7b, opus-mt, qwen3.6-27b, rescue-deepseek-v4-pro, rescue-deepseek-v4-pro-bank); checked against the original by automated review, and sentences with errors were replaced by another open-model translation; not reviewed by a human; changes were made.

## Kuboresha Uchambuzi wa Hisia za Lebo Nyingi na Ukali Wake kwa Lugha za Ethiopia

Tadesse Destaw Belay, Dawit Ketema Gete, Abinew Ali Ayele, Olga Kolesnikova, Iqra Ameer, Grigori Sidorov, Seid Muhie Yimam

**Taasisi**  
Tadesse Destaw Belay1, Dawit Ketema Gete2, Abinew Ali Ayele3,  
Olga Kolesnikova1, Iqra Ameer4, Grigori Sidorov1 and Seid Muhie Yimam5  
1Instituto Politécnico Nacional, Mexico City, Mexico, 2Wollo University, Kombolcha, Ethiopia,  
3Bahir Dar University, Bahir Dar, Ethiopia, 4Pennsylvania State University, PA, USA,  
5University of Hamburg, Hamburg, Germany  
, , ,  
, , 

## Muhtasari

Kutengeneza na kuunganisha modeli za kuelewa hisia ni muhimu kwa anuwai ya kazi za mwingiliano wa binadamu na kompyuta, ikiwemo uchambuzi wa maoni ya wateja, utafiti wa masoko, na ufuatiliaji wa mitandao ya kijamii. Kwa kuzingatia kwamba watumiaji mara nyingi huonyesha hisia nyingi kwa wakati mmoja ndani ya kisa kimoja, kufafanua seti za data za hisia katika muundo wa lebo nyingi ni muhimu ili kunasa utata huu. Seti ya data ya EthioEmo, seti ya data ya hisia ya lugha nyingi na ya lebo nyingi kwa lugha za Ethiopia, haina ufafanuzi wa ukali wa hisia, ambao ni muhimu kwa kutofautisha viwango tofauti vya hisia, kwani si hisia zote zinazoonyeshwa kwa ukali sawa. Tunapanua seti ya data ya EthioEmo ili kushughulikia pengo hili kwa kuongeza ufafanuzi wa ukali wa hisia. Zaidi ya hayo, tunapima viwango vya modeli za kisasa zaidi za lugha zilizofunzwa awali zenye kisimbaji pekee (PLMs) na Modeli Kubwa za Lugha (LLMs) kwenye seti hii ya data iliyoboreshwa. Matokeo yetu yanaonyesha kuwa modeli zenye kisimbaji pekee zinazolenga Afrika mara kwa mara hufanya vizuri zaidi kuliko LLM za programu huria, ikionyesha umuhimu wa modeli ndogo zilizoboreshwa kiutamaduni na kiisimu katika uelewa wa hisia. Kujumuisha kipengele cha ukali wa hisia kwa uainishaji wa hisia za lebo nyingi huleta utendaji bora. Data hiyo inapatikana katika https://huggingface.co/datasets/Tadesse/EthioEmo-intensities.

## 1. Utangulizi

Uelewa wa hisia za binadamu ni mojawapo ya kazi zenye changamoto kubwa na za kibinafsi katika Uchakataji wa Lugha Asilia (NLP) (Ziems et al., 2024). Tofauti na kazi nyingine nyingi za NLP, inahitaji kupeana lebo ya hisia kwa maandishi inayoakisi kwa usahihi zaidi hali ya kiakili ya mwandishi au msomaji. Uwezo wa kutambua hisia katika maandishi una matumizi mengi, kuanzia kutambua kuridhika/kutoridhika katika maoni ya wateja hadi kutathmini ustawi wa kihisia wa watu binafsi na jamii (Machová et al., 2023; Zhang et al., 2024c; Pereira et al., 2024). Jinsi watu wanavyowasilisha maoni na hisia zao ni tofauti kiasili, mara nyingi ikichangiwa na mambo ya kijamii na kidemografia kama vile asili ya kitamaduni, uzoefu wa kibinafsi, mitindo ya mawasiliano, na hali za kihisia (Hoemann et al., 2025).

Ni muhimu kutumia mbinu za kimfumo za kupanga hisia katika data ya maandishi ili kuchambua na kufasiri kwa ufanisi njia tata na tofauti ambazo hisia hizo zinaonyeshwa. Hii inahusisha kutumia mbinu za ufafanuzi zilizopangwa ili kuainisha hisia na viwango vyake vya ukali kwa maana (Zhang et al., 2024a). Kuna mbinu mbili katika kufafanua seti ya data ya hisia: lebo moja na lebo nyingi. Katika mbinu ya lebo moja, maandishi hupewa ama kundi moja la hisia au hakuna hisia. Kinyume chake, mbinu ya lebo nyingi inaruhusu maandishi kuhusishwa na hakuna, moja, nyingi, au lebo zote za hisia zilizolengwa. Ufafanuzi wa lebo moja na lebo nyingi unaweza kuwa wa makundi mengi, yaani, seti za data zenye zaidi ya makundi mawili. Zaidi ya hayo, ukali wa hisia ni nyongeza ya kazi ya uainishaji wa hisia inayopima nguvu au kiwango cha kila hisia inayoelezwa (Mashal and Asnani, 2017). Katika ufafanuzi wa hisia, hasa katika hisia za lebo nyingi, kuongeza ukali wa kila hisia inayolingana ni muhimu sana, kwani kila hisia iliyowekwa lebo huenda isionyeshwe kwa usawa kila wakati katika maudhui (Firdaus et al., 2020; Labat et al., 2022).

Kutambua nguvu/ukali wa hisia husaidia kuelewa uharaka na msisitizo wake. Kwa mfano, baadhi ya hisia zinaweza kuwepo kwa hila, huku nyingine zikitawala kwa uwazi zaidi. Utata huu unaangazia umuhimu wa kutathmini ukali, kwani hutoa uelewa wa kina wa jinsi hisia zinavyoelezwa. Fikiria mfano wa sentensi, 'Ingawa nina furaha kubwa kuhusu kuanza kazi yangu mpya, ninahisi huzuni kidogo kuhusu kuwaacha marafiki zangu niliowafanya huko.' Hapa, hisia ya furaha (shangwe) inasisitizwa na ni ya msingi, ilhali hisia ya huzuni ni ya pili na haina nguvu sana. Kama inavyoonyeshwa katika Kielelezo 1, baadhi ya maandishi yana lebo moja ya hisia pamoja na thamani yake ya kiwango cha ukali, huku mengine yakiwa na hisia nyingi, kila moja ikiwa na kiwango chake cha ukali.

p02-01.png

Kielelezo 1: Seti ya data ya EthioEmo ni seti ya data ya hisia yenye lebo nyingi kwa lugha za Ethiopia, iliyoboreshwa kwa vipengele vipya vya ukali wa hisia. Kila maandishi yanaweza kueleza hisia moja, mbili, kadhaa, au zote, na kila hisia iliyofafanuliwa imepewa kiwango cha ukali kinachoanzia 1(chini), 2(kati), au 3(juu).

Kazi ya Belay et al. (2025b) iliunda EthioEmo, seti ya data ya hisia yenye lebo nyingi kwa lugha nne za Ethiopia zenye rasilimali chache, ambazo ni Kiamhari (amh), Kioromo (orm), Kisomali (som), na Kitigrinya (tir). Hata hivyo, seti hii ya data ya hisia yenye lebo nyingi imefafanuliwa bila kuzingatia ukali wa kila hisia iliyowekwa lebo. Michango mikuu ya kazi zetu ni:

Kupanua seti ya data ya EthioEmo ili kujumuisha hisia nyingi pamoja na ukali wake sambamba ili kutoa taarifa kamili za hisia za kisa fulani, hivyo kuboresha utumikaji wa seti ya data kwa uchambuzi wa hisia nyeti na ukali sambamba.

Kufanya tathmini ya kina ya modeli za lugha zilizofunzwa awali zenye kisimbaji pekee zenye msingi wa BERT (PLMs), modeli kubwa za lugha za programu huria (LLMs), na LLMs za umiliki kwa ufanisi wao katika uainishaji wa hisia za lebo nyingi na utabiri wa ukali.

Kuchunguza uwezekano wa kuhamisha mafunzo kati ya lugha katika mazingira ya lugha yenye rasilimali chache na uhamishikaji wa hisia katika lugha za Ethiopia.

## 2. Kazi Zinazohusiana

Hisia za Lebo Nyingi: Hisia ni kiini cha asili ya binadamu, na kadiri mwingiliano wa mtandaoni unavyokua, watumiaji hueleza na kuitikia maudhui kwa njia mbalimbali. Usemi wa maandishi ndio mkuu na unaweza wakati huo huo kudhihirisha hisia nyingi ili kuakisi tofauti fiche changamano za kihisia zinazowasilishwa (Mashal and Asnani, 2017). Ili kushughulikia usemi huu changamano wa hisia nyingi kwa wakati mmoja, baadhi ya seti za data za hivi karibuni za hisia za lebo nyingi ni SemEval-2018 Task 1 (Mohammad et al., 2018), GoEmotions (Demszky et al., 2020), EmoInHindi (Singh et al., 2022), WASSA-2024 Task 2 (Giorgi et al., 2024), BRIGHTER (Muhammad et al., 2025a), EthioEmo (Belay et al., 2025b), na data ya SemEval2025 Task 11 (Muhammad et al., 2025b) ni miongoni mwazo. Ingawa utambuzi wa hisia unafanyiwa utafiti sana, kutambua tu aina ya hisia katika maandishi mara nyingi hakutoshi kwa ufanyaji maamuzi (Al Maruf et al., 2024); ukali wake unaolingana ni muhimu sana.

Ukali katika Hisia za Lebo Nyingi: Pamoja na uainishaji wa hisia, kuchambua kiwango cha kila hisia kunatoa maarifa ya kina zaidi, na kusababisha maamuzi yenye taarifa zaidi na yenye ufanisi zaidi (Maruf et al., 2024). Kufafanua kwa usahihi ukali wa kila hisia iliyowekwa lebo ni muhimu kwa kuendeleza uwezo wa modeli za lugha, kwani kunaleta changamoto ya ziada kwa utambuzi wa hisia wenye tofauti fiche. Seti nyingi za data za hisia zenye lebo nyingi (Mohammad et al., 2018; Singh et al., 2022; Giorgi et al., 2024; Muhammad et al., 2025a) zinajumuisha mizani ya ukali kwa hisia husika iliyowekwa lebo. Hata hivyo, seti ya data ya EthioEmo imefafanuliwa katika mazingira ya ufafanuzi wa lebo nyingi bila kubainisha ukali wa kila hisia inayolingana. Kwa kuchochewa na kazi hii na umuhimu wa kujumuisha ukali katika ufafanuzi wa hisia za lebo nyingi, tunapanua seti ya data ya EthioEmo kwa kuongeza kipengele cha ukali. Kazi zinazohusiana kuhusu seti za data za hisia za lebo nyingi na ukali wa hisia zimefupishwa katika Jedwali la 1.

p03-01.png

Jedwali la 1: Muhtasari wa kazi zinazohusiana na seti za data za hisia za lebo nyingi na ukali.

Majaribio ya Kati ya Lugha: Kuhamisha mafunzo kati ya lugha kumeibuka kama mbinu yenye matumaini ya kushughulikia uhaba wa data katika lugha zenye rasilimali chache (Maladry et al., 2024). Imetumika kuhamisha maarifa kutoka lugha zenye rasilimali nyingi hadi zenye rasilimali chache na miongoni mwa lugha zenye rasilimali chache (Zhang et al., 2024b). Kwa kutumia mbinu za kati ya lugha, lugha moja inaweza kufaidika na rasilimali na maarifa ya nyingine, hivyo kuimarisha ujumlishaji wa modeli kwenye kazi zinazohusiana na hisia (Zhu et al., 2024; Kadiyala, 2024; Cheng et al., 2024). Majaribio kati ya lugha yanaweza kuchunguza ikiwa uainishaji wa hisia unaweza kuboreshwa kwa kuhamisha maarifa kati ya lugha. Navas Alejo et al. (2020) walichunguza mikakati mbalimbali kati ya lugha ya utambuzi wa hisia na upangaji wa ukali, wakionyesha jinsi modeli zinavyoweza kuzoea katika lugha tofauti. Hata hivyo, tathmini ya uhamishaji kati ya lugha katika lugha tofauti zinazozungumzwa ndani ya nchi moja haijachunguzwa kwa kina. Katika kazi hii, tunafanya uchambuzi wa hisia kati ya lugha miongoni mwa lugha za Ethiopia, ambazo zina sifa ya mifumo tofauti ya hati: Kiamhari (amh) na Kitigrinya (tir) hutumia hati ya Kiethiopia (Ge'ez), wakati Kioromo (orm) na Kisomali (som) hutumia hati ya Kilatini.

## 3. Seti ya Data ya EthioEmo

Seti ya data ya hisia ya EthioEmo ni seti ya data ya hisia inayoshughulikia lugha nne za Ethiopia. Data ilikusanywa kutoka kwa majukwaa ya mitandao ya kijamii kama vile X(Twitter) na tovuti za habari na kufafanuliwa katika mpangilio wa lebo nyingi. Makundi ya hisia yaliyolengwa ni makundi sita ya msingi ya hisia (hasira, karaha, hofu, furaha, huzuni, na mshangao). Maandishi yasiyo na lebo ya hisia hupewa lebo isiyoegemea upande wowote "0". Kila mfano wa seti ya data hufafanuliwa na wafafanuzi wasiopungua watatu na wasiozidi watano. Lebo za mwisho za hisia huamuliwa kupitia kura ya wengi (kura mbili au zaidi kwa wafafanuzi watatu na kura tatu au zaidi kwa wafafanuzi watano).

Ufafanuzi wa Ukali wa Hisia Kiwango cha hisia katika seti ya data ya hisia ni muhimu kwa uelewa sahihi wa hisia changamano (Firdaus et al., 2020). Tuliimarisha seti ya data ya EthioEmo kwa kujumuisha ufafanuzi wa ukali wa kila hisia iliyotambuliwa. Wafafanuzi walifunzwa kupeana lebo ya ukali kwa kila kategoria ya hisia. Tulitumia toleo lililoboreshwa la zana ya ufafanuzi ya POTATO (Pei et al., 2022) pamoja na mazoea ya ufafanuzi ya ndani. Wafafanuzi wanafunzwa kupeana lebo ya ukali kwa kila kategoria ya hisia iliyotambuliwa. Tunafuata mbinu za vipimo vya ukali wa hisia kutoka kazi za awali (Mohammad et al., 2018; Singh et al., 2022; Muhammad et al., 2025b) na kipimo cha ukali kinajumuisha viwango vinne: 0 (hakuna ukali kwa kundi lolote la hisia — lisilo na upande), 1 (hisia ndogo, kwa mfano, hasira ndogo), 2 (hisia ya wastani, kwa mfano, hasira ya wastani), na 3 (hisia ya juu, kwa mfano, hasira kubwa). Kwa kufuata mpangilio wa ufafanuzi wa seti ya data asilia na kwa kuzingatia upatikanaji wa wafafanuzi, kila kisa katika orm, som, na tir kilifafanuliwa na angalau wafafanuzi watatu, wakati kila kisa katika amh kinafafanuliwa na wafafanuzi watano, na lebo ya mwisho iliamuliwa kwa kura ya wengi. Sababu ya kupeana angalau wafafanuzi watatu inategemea ufafanuzi wa awali wa seti za data zinazohusiana (Belay et al., 2025b; Mohammad et al., 2018; Muhammad et al., 2025b). Pia inawakilisha idadi ya chini yenye gharama nafuu inayohitajika kupata kura ya wengi, hasa katika mazingira yenye upatikanaji mdogo wa wafafanuzi. Miongozo ya ufafanuzi na maelezo ya wafafanuzi yanapatikana katika Kiambatisho G.

Alama ya mwisho ya ukali kwa kila hisia hupatikana kwa kutumia kanuni ifuatayo ya ujumlishaji. Kwa wafafanuzi watatu kwa kila kisa, angalau wafafanuzi wawili lazima wapeane thamani ya ukali isiyo sifuri (1, 2, au 3); visa vyenye ufafanuzi usio sifuri chini ya mbili hutupwa, tazama kanuni ya 1. Katika mpangilio wa wafafanuzi watano (kanuni ya 2), kanuni hiyo hutumika wakati wowote angalau wafafanuzi wawili wanapopeana ukali usio sifuri. Ukali wa kila hisia kwa mipangilio ya wafafanuzi watatu na watano kisha unakokotolewa kwa kutumia fomula zifuatazo.

Kwa wafafanuzi watatu kwa kila kisa (1):

p04-01.png

Kwa wafafanuzi watano kwa kila kisa (2):

p04-02.png

ambapo Avg ni wastani wa alama ya ukali miongoni mwa wafafanuzi wa kisa fulani.

Upatanifu wa Wafafanuzi Tulipata matokeo ya wastani ya upatanifu baina ya wafafanuzi (IAA) kulingana na Cohen's Kappa (tazama Jedwali 2), ambapo alama < 0.0 zinaonyesha upatanifu duni, 0.00–0.20 mdogo, 0.21–0.40 hafifu kiasi, 0.41–0.60 wa wastani, 0.61–0.80 mkubwa, na 0.81–1.00 karibu kamili (Sánchez-Velázquez and Sierra, 2016). Alama ya upatanifu ya IAA ya wastani inaonyesha ugumu wa kazi ya ufafanuzi wa ukali wa hisia.

p04-03.png

Jedwali 2: Alama za upatanifu baina ya wafafanuzi (IAA) za Cohen's Kappa (Cohen, 1960) za ukali wa hisia katika lugha na hisia mbalimbali.

Usambazaji wa Ukali wa Hisia Usambazaji wa hisia na ukali katika seti ya data umewasilishwa katika Kielelezo 2. Matukio mengi yana ukali wa chini au wa wastani wa hisia, wakati Furaha katika orm, Karaha katika tir, na lugha za orm zina matukio mengi yenye ukali wa juu wa hisia ikilinganishwa na makundi mengine ya hisia.

## 4. Mpangilio wa Majaribio

## 4.1. Uchaguzi wa Modeli

Tunachagua modeli za lugha kwa ajili ya tathmini kutoka mitazamo tofauti, kama vile PLM za jumla za lugha nyingi, PLM zinazojikita Afrika, LLM za programu huria, na LLM za wamiliki. Sababu ya kuchagua LLM ni kwamba vibadala vidogo na vikubwa (kama vile Llama-3.1-8B na Llama-3.3-70B) vinazingatia usaidizi wa lugha nyingi na umaarufu.

PLM za Jumla za Lugha Nyingi Tunatathmini PLM za kawaida za lugha nyingi zinazofanana na BERT kama vile LaBSE (Feng et al., 2022), RemBERT (Chung et al., 2021), XLM-RoBERTa (Conneau et al., 2020), mBERT (Libovický et al., 2019), na mDeBERTa (He et al., 2021).

PLM zinazojikita Afrika Tunafanya majaribio kwa uboreshaji wa modeli za lugha za kawaida zinazojikita Afrika kama vile AfriBERTa (Ogueji et al., 2021), AfroLM (Dossou et al., 2022), AfroXLMR (lugha 61 na 76) (Alabi et al., 2022), EthioLLM (Tonja et al., 2024), na AfroXLMR-Social (Belay et al., 2025a).

p05-01.png

Kielelezo 2: Usambazaji wa ukali wa hisia katika lebo za hisia zenye viwango vitatu vya ukali (chini, wastani, na juu ya hisia husika). Matukio ambayo hayajawekewa lebo katika hisia zozote zilizotolewa hayajajumuishwa katika takwimu, matukio ambayo hayana hisia zozote zilizolengwa ni kwa Kiamhari (amh) 1021, Kioromo (orm) 1357, Kisomali (som) 2156, na Kitigrinya (tir) 1336. Takwimu za kila hisia katika lugha zote zinaweza kupatikana katika Kiambatisho D.

LLM za programu huria Kulingana na umaarufu wake katika jumuiya ya programu huria na usaidizi bora wa lugha nyingi, tunatathmini LLM zifuatazo za programu huria: Gemma-3-12B (Kamath et al., 2025), Llama-3.1-8B (Dubey et al., 2024), Llama-3.3-70B (Dubey et al., 2024), na DeepSeek-R1-70B (Guo et al., 2025).

LLM za Umiliki Tunachunguza matoleo mepesi na ya hivi karibuni ya modeli za umiliki, GPT-4.1-mini (OpenAI et al., 2025) na Gemini-2.5-pro-flash (DeepMind, 2025) kwa ajili ya uwezo wa kurudiwa na ufanisi wa gharama.

## 4.2. Mpangilio wa Tathmini

Kwa modeli za kisimbaji pekee, tunaziboresha kwa kutumia mgawanyo wa mafunzo–majaribio wa seti ya data kwa ajili ya uainishaji wa hisia, utabiri wa ukali wa hisia, na majaribio ya uhamishaji kati ya lugha. Mipangilio ya majaribio ya mafunzo imewasilishwa katika Kiambatisho A kwa ajili ya uwezo wa kurudiwa. Kwa LLMs, udokezaji wa Chain-of-Thought (CoT) ni mkakati unaotumika sana, na una ufanisi hasa katika kazi mbalimbali za NLP, ikiwa ni pamoja na hoja za hisabati. Hata hivyo, udokezaji wa modeli kuchagua kutoka orodha iliyoainishwa mapema ya hisia, kama vile kudokeza LLM kuchagua hisia ya maandishi fulani kutoka [hasira, karaha, hofu, furaha, huzuni, mshangao], mara nyingi husababisha utabiri wa kupita kiasi, ambapo modeli hupeana makundi mengi ya hisia hata wakati matukio mengi yana hisia moja tu. Ili kupunguza hili, tumetumia udokezaji wa CoT (Wei et al., 2022) pamoja na utabiri wa hisia wa binari, tukikadiria hisia moja kwa wakati kwa jibu la ndiyo/hapana.

## 4.3. Kuunda Kazi za Tathmini

Kwa kutumia modeli za lugha zilizotajwa hapo juu na seti ya data ya hisia za lebo nyingi pamoja na mizani ya ukali inayolingana, tunafanya majaribio kwa mgawanyo wa 60:10:30 wa mafunzo-uthibitishaji-majaribio kutoka kwa jumla ya seti za data amh - 5,915, orm – 5,737, som – 5,654, na tir – 6,135. Kwa kutumia seti hizi za data, tunatathmini kazi zifuatazo za uchambuzi wa hisia:

Uainishaji wa hisia za lebo nyingi: Kazi ya uainishaji wa hisia imeundwa kama uamuzi wa namna mbili kwa kila hisia (hisia moja kwa wakati mmoja), ambapo modeli inatoa jibu la ndiyo/hapana (1/0) kwa maswali kama vile "Je, maandishi yanaonyesha hasira au la?" Mpangilio huo huo unatumika kwa hisia nyingine zote.

Utabiri wa ukali wa hisia: Kwa utabiri wa ukali, tunatoa maandishi pamoja na orodha ya hisia na kuuliza modeli kutabiri kiwango cha ukali cha kila hisia inayolingana kutoka 0 (hakuna), 1 (chini), 2 (wastani), au 3 (juu).

Tathmini ya hisia za lebo nyingi kati ya lugha: Mpangilio wetu wa majaribio kati ya lugha unahusisha aina mbili: 1) uboreshaji wa modeli za kisimbaji pekee zinazofanana na BERT kwenye seti za data kutoka lugha zote zilizopo isipokuwa lugha lengwa, ambayo imetengwa kwa ajili ya tathmini, na 2) uboreshaji wa modeli moja ya lugha nyingi inayojumuisha lugha zote.

## 4.4. Vipimo vya Tathmini

Kulingana na tathmini za kazi zenye lebo nyingi kutoka kazi tangulizi zinazofanana (Mohammad et al., 2018; Muhammad et al., 2025b) na kwa data isiyo na uwiano mkubwa, tulitumia alama ya Macro-F1 inayochukua wastani wa alama za F1 za hisia binafsi. Kwa utabiri wa ukali, tulitumia mgawo wa uwiano wa Pearson (r) (Schober et al., 2018) kati ya thamani za ukali zilizotabiriwa na halisi.

## 5. Matokeo ya Majaribio

## 5.1. Uainishaji wa Hisia wenye Lebo Nyingi

Matokeo ya uainishaji wa hisia wenye lebo nyingi yanawasilishwa katika Jedwali la 3. Kama inavyoonyeshwa, modeli za kisimbaji-pekee zinazofanana na BERT zinafikia utendakazi bora kuliko LLM za zero-shot. AfroXLMR-Social inafikia matokeo imara zaidi, ikiwezekana kutokana na sababu kuu tatu: (1) ni modeli iliyofunzwa awali kwa kuendelea kutoka modeli ya AfroXLMR inayozingatia Afrika kwa kutumia korasi ya mitandao ya kijamii mahususi ya kikoa - korasi kutoka X (Twitter) na habari, (2) inategemea XLM-RoBERTa ya lugha nyingi inayoshughulikia lugha 100 (Conneau et al., 2020) na kuboreshwa zaidi kwenye lugha 76 za Afrika, na (3) inanufaika na ukubwa mkubwa wa vigezo (ikilinganishwa kati ya modeli za kisimbaji-pekee) na data za mafunzo tofauti zaidi kuliko EthioLLM. AfroXLMR, msingi wa AfroXLMR-Social, ilifunzwa kwenye takriban ≈ GB 12 za maandishi ya lugha nyingi ya Afrika, jambo linalowezesha uhamishaji bora zaidi kati ya lugha kuliko EthioLLM (iliyofunzwa kwenye korasi ya ≈GB 3).

Modeli kubwa za lugha (LLM) zinafanya kazi kwa ufanisi mdogo kwa lugha zilizotathminiwa zenye rasilimali chache, na utendaji wake unategemea sana ukubwa wa vigezo. Kwa mfano, Llama-3.1-8B inafanya vibaya zaidi miongoni mwa LLM zilizotathminiwa, wakati Llama-3.3-70B inafanya vizuri zaidi. Kwa kulinganisha, Kiamhari kinawakilishwa vizuri zaidi kuliko lugha nyingine za Ethiopia. Kwa ujumla, modeli za kisimbaji pekee zinaendelea kufanya vizuri zaidi kuliko LLM za programu huria na za umiliki katika uchanganuzi wa hisia za lebo nyingi kwa lugha zenye rasilimali chache. PLM zinazozingatia Afrika ni bora zaidi katika kuainisha hisia za lebo nyingi kuliko LLM.

Je, kuongeza vipengele vya ukali vinavyolingana kunaboreshaje utendaji wa hisia za lebo nyingi? Tunatathmini modeli yetu bora ya kisimbaji pekee, AfroXLMR-Social, ili kutathmini athari za kujumuisha kipengele cha ukali wa hisia kwa uainishaji wa hisia za lebo nyingi. Modeli inapata alama za F1 jumla za 82.13 kwa amh, 62.36 kwa orm, 57.53 kwa som, na 65.19 kwa lugha ya tir. Matokeo haya yanawakilisha maboresho kuanzia pointi 1.62 hadi 11.47 ikilinganishwa na matokeo ya msingi ya hisia pekee yenye lebo nyingi yanayoonyeshwa katika Jedwali 3. Mafunzo kwa kutumia ufafanuzi wa ukali wa hisia hutoa ishara ya usimamizi mnene zaidi kuliko lebo za hisia pekee za namna mbili. Hasa, modeli hujifunza kusisitiza ishara za hisia za ukali wa juu huku ikipunguza kiasili utata unaohusishwa na visa vya ukali wa chini au vya mpakani.

p07-01.png

Jedwali 3: Matokeo ya utabiri wa hisia zenye lebo nyingi kwa F1 jumla (kushoto) na matokeo ya utabiri wa ukali wa hisia (kulia) kwa kutumia uwiano wa Pearson. Alama za utendaji bora zimeangaziwa kwa herufi nzito. LLM zote za programu huria zilizotathminiwa ni matoleo yaliyofundishwa kufuata maelekezo.

## 5.2. Utabiri wa Ukali wa Hisia

Jedwali 4 linawasilisha matokeo ya utabiri wa ukali. Kwa kuwa lugha zote za Ethiopia hazijajumuishwa wakati wa mafunzo ya awali, mBERT hufanya vibaya zaidi; utendaji bora kidogo kwa orm na som huenda ni kwa sababu lugha hizi zinatumia hati ya Kilatini na zinashiriki msamiati fulani. Vivyo hivyo, katika kazi ya uainishaji wa hisia, AfroXLMR-Social hufikia utendaji wa juu zaidi katika utabiri wa ukali. LLM katika utabiri wa ukali ni mbaya zaidi kuliko kazi ya uainishaji wa hisia, hii inaweza kuwa kutokana na utegemezi wa mtazamo binafsi na utata wa utabiri wa ukali wa hisia kuleta changamoto kubwa hata kwa lugha zenye rasilimali nyingi, kama vile Kiingereza (Muhammad et al., 2025a). Matokeo ya jumla yanaonyesha kwamba kuelewa hisia na kutabiri ukali kutoka kwa maandishi ni changamoto.

Je, LLM zinasaidiaje kwa ufafanuzi wa hisia na ukali wake kwa lugha zenye rasilimali chache? LLM za kisasa, kama vile GPT, zinaonyesha utendaji karibu na kiwango cha binadamu katika kuzalisha ufafanuzi wa hali ya juu wa hisia na ukali kwa Kiingereza (Pavlovic and Poesio, 2024; Bagdon et al., 2024). Hata hivyo, kwa lugha zenye rasilimali chache, utendaji wao unashuka kwa kiasi kikubwa - chini ya 50% kwa lugha zote za Ethiopia. Uchunguzi wa karibu wa matokeo ya utabiri wa GPT unaonyesha kwamba modeli mara nyingi hujaribu kutafsiri maandishi ya ingizo kwenda Kiingereza kabla ya kutabiri hisia na ukali wake unaolingana (hasa kwa lugha za maandishi ya Kiethiopia kama vile amh na tir), licha ya maelekezo ya wazi ya ingizo kuepuka maelezo au tafsiri. Kwa hiyo, modeli mara nyingi hutoa matokeo ya "hakuna hisia" na "hakuna ukali" kwa lugha hizi.

p08-01.png

Jedwali la 4: Matokeo ya utabiri wa hisia kati ya lugha. Funza kwa lugha zote isipokuwa matokeo ya lugha iliyotengwa (kushoto) na funza kwa hati zinazofanana tu (kulia) safu. Utendaji bora umeangaziwa kwa herufi nzito.

p08-02.png

Kielelezo 3: Uchambuzi wa makosa ya hisia katika lugha na Lebo za Hisia kutoka kwa LLM bora zaidi (GPT-4.1-mini 5-shot). Hesabu ya Dhahabu ni idadi ya lebo zilizofafanuliwa na binadamu, Hesabu Sahihi ni lebo ambazo modeli ilitabiri kwa usahihi kutoka kwa jumla ya hesabu ya dhahabu iliyotolewa, na Hesabu Iliyotabiriwa ni jumla ya utabiri wa modeli kwa hisia hiyo mahususi.

## 5.3. Uainishaji wa Hisia Kati ya Lugha

Je, uhamishaji wa hisia kati ya lugha hufanya kazi vipi miongoni mwa lugha za Ethiopia? Jedwali la 4 linaripoti matokeo ya majaribio ya kuhamisha mafunzo kati ya lugha. AfroXLMR-Social tena inafikia utendaji wa juu zaidi kwa tathmini za kati ya lugha kwa sababu inajumuisha lugha zote za Ethiopia zilizolengwa wakati wa mafunzo ya awali. Kwa ujumla, wakati wa kulinganisha matokeo ya kati ya lugha katika mipangilio yote ya lugha nyingi na ya hati zinazofanana pekee, lugha zote zilifaidika na mafunzo ya lugha nyingi. Hasa, Kiamhari (amh) na Kitigrinya (tir) zilipata utendaji wa juu wa uhamishaji, labda kwa sababu zote mbili hutumia hati ya Kiethiopia (Ge'ez).

Miongoni mwa modeli zinazofanana na BERT, mBERT inafanya vibaya zaidi, kwani hakuna lugha lengwa iliyojumuishwa wakati wa mafunzo yake ya awali. Modeli ya AfroLM ina utendaji duni ya pili, kwani inajumuisha tu Kiamhari (amh) katika mafunzo yake ya awali.

Uchambuzi wa Makosa Tulifanya uchambuzi wa kina wa utabiri kwa utabiri wa hisia na ukali ili kuelewa kwa nini LLM (hasa GPT-4.1-mini 5-shot katika uchambuzi huu) zinafanya vibaya zaidi kuliko modeli zinazofanana na BERT. Kielelezo cha 3 kinawasilisha takwimu za kina, ikijumuisha idadi ya lebo zilizofafanuliwa na binadamu (Hesabu ya Dhahabu), idadi ya lebo zilizotabiriwa kwa usahihi (Hesabu Sahihi) kati ya jumla ya lebo za dhahabu na jumla ya idadi ya utabiri uliofanywa na modeli kwa kila hisia (Hesabu Iliyotabiriwa). Kulingana na takwimu: 1) Idadi ya lebo zilizotabiriwa kwa usahihi ni ya chini mara kwa mara kuliko idadi ya lebo za dhahabu, na 2) Mara nyingi modeli inaelekea kutabiri kupita kiasi, isipokuwa kwa kundi la hisia la Karaha katika lugha zote. Ijapokuwa hisia ya karaha ina mojawapo ya usambazaji wa juu zaidi katika lugha zote katika seti ya data ya EthioEmo, inatabiriwa mara chache zaidi kuliko makundi mengine ya hisia. Mwelekeo sawa unaonekana katika matokeo ya utabiri wa ukali, ambapo makosa mengi ni utabiri wa kupita kiasi, kwa mfano, kupeana ukali wa hisia kwa matukio ambayo hayajafafanuliwa na hisia yoyote, na kutabiri ukali wa 2 (wastani) na 3 (juu) kwa matukio ambayo yana ufafanuzi wa ukali wa chini.

## 6. Hitimisho

Katika kazi hii, tulipanua seti ya data ya hisia ya EthioEmo kwa kuongeza ukali wa hisia zilizofafanuliwa zinazolingana. Kwa kutumia seti ya data, tunafanya majaribio ya uainishaji wa hisia zenye lebo nyingi, utabiri wa ukali wa hisia, na kuhamisha mafunzo kati ya lugha miongoni mwa lugha za Ethiopia. Kwa ujumla, modeli ya lugha inayozingatia Afrika kama vile AfroXLMR-Social ambayo inajumuisha lugha za mageuzi wakati wa mafunzo ya awali hufanya vizuri zaidi kwa hisia, ukali, na uhamishaji wa hisia kati ya lugha kati ya lugha za Ethiopia. Seti hii ya data na benchmark zitachangia katika uundaji wa kazi thabiti zaidi ya tathmini ya hisia kwa lugha zenye rasilimali chache. Katika kazi ya baadaye, tunapanga kutoa data ya kiwango cha wafafanuzi na kupendekeza kuunda modeli ya data ya kiwango cha wafafanuzi badala ya kufanya kura ya wengi, kwani kufanya kura ya wengi hakuzingatii mitazamo ya wachache ya wafafanuzi kwa kazi za kibinafsi za NLP kama vile uchambuzi wa hisia na utabiri wa ukali wa hisia.

## Mapungufu

Kazi yetu haikosi vikwazo na tumebaini vikwazo vifuatavyo pamoja na mielekeo ya baadaye.

Wafafanuzi Wachache kwa Kila Kisa Ingawa ni kawaida kufafanua hisia zenye lebo nyingi kwa kutumia wakadiriaji watatu kwa kila kisa, kama vile seti ya data ya GoEmotions (Demszky et al., 2020), ukali wa hisia wa WRIME (Kajiwara et al., 2021), na vinginevyo, inapendekezwa kuwa kadiri wafafanuzi wanavyozidi kuwa wengi, ndivyo ubora wa seti ya data unavyoongezeka (Troiano et al., 2021; Suzuki et al., 2022). Kwa mfano, ukali wa hisia sambamba wa seti ya data ya hisia ya BRIGHTER (Muhammad et al., 2025a) hufafanuliwa na angalau wafafanuzi watano. Kulingana na upeo wetu, tunafafanua ukali kwa kutumia angalau wakadiriaji watatu kwa kila kisa, na amh ina wafafanuzi watano kwa kila kisa. Kazi ya baadaye inaweza kuongeza ufafanuzi zaidi juu ya wafafanuzi wetu watatu kwa ubora zaidi wa ukali wa hisia.

Kizuizi cha kura ya wengi Kuhusu kuamua ukali wa mwisho, tuliamua lebo ya ukali kwa kutumia kura ya wengi na wastani wa kizingiti wa thamani za ukali. Mbinu hii inaweza isijumuishe mitazamo yote ya wafafanuzi, kwani hiyo ni kasoro ya jumla ya kura ya wengi. Tuna mpango wa kufanya data ya kiwango cha mfafanuzi ipatikane kwa umma na kuifungua kwa uchunguzi zaidi ili kuamua ukali wa mwisho wa hisia. Vinginevyo, inaweza kutumika kuiga mitazamo ya wafafanuzi bila kutumia kura ya wengi.

Tathmini ya modeli chache Tulitathmini LLM chache katika mpangilio wa zero-shot kulingana na vikwazo vya rasilimali zetu. Tathmini hii inaweza kupanuliwa kwa kujumuisha LLM zaidi za programu huria, LLM za chanzo funge, na mipangilio mbalimbali ya tathmini ya few-shot. Zaidi ya hayo, data inaweza kuchunguzwa kwa njia nyingi kama vile ikiwa hisia au lugha fulani ni za kibinafsi zaidi kuliko nyingine.

## Masuala ya Kimaadili

Kama ilivyoanzishwa kutoka kwa seti ya data iliyochapishwa hapo awali (Belay et al., 2025b), ufafanuzi wa ukali wa hisia, mtazamo, na usemi ni wa kibinafsi na wenye utata kwani yanahusiana kwa nguvu na vipengele vya kijamii na idadi ya watu (k.m., asili ya kitamaduni, kikundi cha kijamii, uzoefu wa kibinafsi, muktadha wa kijamii). Hivyo, kamwe hatuwezi kutambua kikweli jinsi mtu anavyohisi kwa kutegemea tu vijisehemu vya maandishi vilivyotolewa kwa uhakika kamili. Tunahakikisha uchambuzi wa haki na waaminifu wakati tunafanya kazi yetu kwa maadili na bila kumdhuru yeyote.

## 7. Marejeo

Abdullah Al Maruf, Fahima Khanam, Md Mahmudul Haque, Zakaria Masud Jiyad, Muhammad Firoz Mridha, and Zeyar Aung. 2024. Challenges and opportunities of text-based emotion detection: a survey. IEEE access, 12:18416–18450.

Jesujoba O. Alabi, David Ifeoluwa Adelani, Marius Mosbach, and Dietrich Klakow. 2022. Adapting Pre-trained Language Models to African Languages via Multilingual Adaptive Fine-Tuning. In Proceedings of the 29th International Conference on Computational Linguistics, pages 4336–4349, Gyeongju, Republic of Korea. International Committee on Computational Linguistics.

Christopher Bagdon, Prathamesh Karmalkar, Harsha Gurulingappa, and Roman Klinger. 2024. "You are an expert annotator": Automatic Best–Worst-Scaling Annotations for Emotion Intensity Modeling" . In Proceedings of the 2024 Conference of the North American Chapter of the Association for Computational Linguistics: Human Language Technologies, pages 7924–7936, Mexico City, Mexico. Association for Computational Linguistics.

Tadesse Destaw Belay, Israel Abebe Azime, Ibrahim Said Ahmad, David Ifeoluwa Adelani, Idris Abdulmumin, Abinew Ali Ayele, Shamsuddeen Hassan Muhammad, and Seid Muhie Yimam. 2025a. AfroXLMR-Social: Adapting Pre-trained Language Modelsfor African Languages Social Media Text. arXiv preprint arXiv:2503.18247.

Tadesse Destaw Belay, Israel Abebe Azime, Abinew Ali Ayele, Grigori Sidorov, Dietrich Klakow, Philip Slusallek, Olga Kolesnikova, and Seid Muhie Yimam. 2025b. Evaluating the Capabilities of Large Language Models for Multi-label Emotion Understanding. In Long Cheng, Qihao Shao, Christine Zhao, Sheng Bi, and Gina-Anne Levow. 2024. TEII: Think, Explain, Interact and Iterate with Large Language Models to Solve Cross-lingual Emotion Detection. In Proceedings of the 14th Workshop on Computational Approaches to Subjectivity, Sentiment, & Social Media Analysis, pages 495–504, Bangkok, Thailand. Association for Computational Linguistics.

Hyung Won Chung, Thibault Fevry, Henry Tsai, Melvin Johnson, and Sebastian Ruder. 2021. Rethinking Embedding Coupling in Pre-trained Language Models. In International Conference on Learning Representations.

Alexandra Ciobotaru, Mihai Vlad Constantinescu, Liviu P. Dinu, and Stefan Dumitrescu. 2022. RED v2: Enhancing RED Dataset for Multi-Label Emotion Detection. In Proceedings of the Thirteenth Language Resources and Evaluation Conference, pages 1392–1399, Marseille, France. European Language Resources Association.

Jacob Cohen. 1960. A coefficient of Agreement for Nominal Scales. Educational and psychological measurement, 20(1):37–46.

Alexis Conneau, Kartikay Khandelwal, Naman Goyal, Vishrav Chaudhary, Guillaume Wenzek, Francisco Guzmán, Edouard Grave, Myle Ott, Luke Zettlemoyer, and Veselin Stoyanov. 2020. Unsupervised Cross-lingual Representation Learning at Scale. In Proceedings of the 58th Annual Meeting of the Association for Computational Linguistics, pages 8440–8451, Online. Association for Computational Linguistics.

DeepMind. 2025. Gemini 2.5: Our most intelligent AI model. https://blog.google/technology/google-deepmind/gemini-model-thinking-updates-march-2025/. [Accessed 15-10-2025].

Dorottya Demszky, Dana Movshovitz-Attias, Jeongwoo Ko, Alan Cowen, Gaurav Nemade, and Sujith Ravi. 2020. GoEmotions: A Dataset of Fine-Grained Emotions. In Proceedings of the 58th Annual Meeting of the Association for Computational Linguistics, pages 4040–4054, Online. Association for Computational Linguistics.

Bonaventure F. P. Dossou, Atnafu Lambebo Tonja, Oreen Yousuf, Salomey Osei, Abigail Oppong, Iyanuoluwa Shode, Oluwabusayo Olufunke Awoyomi, and Chris Emezue. 2022. AfroLM: A Self-Active Learning-based Multilingual Pretrained Language Model for 23 African Languages. In Proceedings of The Third Workshop on Simple and Efficient Natural Language Processing (SustaiNLP), pages 52–64, Abu Dhabi, United Arab Emirates (Hybrid). Association for Computational Linguistics.

Abhimanyu Dubey, Abhinav Jauhri, Abhinav Pandey, Abhishek Kadian, Ahmad Al-Dahle, Aiesha Letman, Akhil Mathur, Alan Schelten, Amy Yang, Angela Fan, et al. 2024. The Llama 3 Herd of Models. arXiv e-prints, pages arXiv–2407.

Fangxiaoyu Feng, Yinfei Yang, Daniel Cer, Naveen Arivazhagan, and Wei Wang. 2022. Language-agnostic BERT Sentence Embedding. In Proceedings of the 60th Annual Meeting of the Association for Computational Linguistics, pages 878–891, Dublin, Ireland. Association for Computational Linguistics.

Mauajama Firdaus, Hardik Chauhan, Asif Ekbal, and Pushpak Bhattacharyya. 2020. MEISD: A Multimodal Multi-Label Emotion, Intensity and Sentiment Dialogue Dataset for Emotion Recognition and Sentiment Analysis in Conversations. In Proceedings of the 28th International Conference on Computational Linguistics, pages 4441–4453, Barcelona, Spain (Online). International Committee on Computational Linguistics.

Salvatore Giorgi, João Sedoc, Valentin Barriere, and Shabnam Tafreshi. 2024. Findings of WASSA 2024 Shared Task on Empathy and Personality Detection in Interactions. In Proceedings of the 14th Workshop on Computational Approaches to Subjectivity, Sentiment, & Social Media Analysis, pages 369–379, Bangkok, Thailand. Association for Computational Linguistics.

Aaron Grattafiori, Abhimanyu Dubey, Abhinav Jauhri, Abhinav Pandey, Abhishek Kadian, Ahmad Al-Dahle, Aiesha Letman, Akhil Mathur, Alan Schelten, Alex Vaughan, et al. 2024. The llama 3 herd of models. arXiv preprint arXiv:2407.21783.

Daya Guo, Dejian Yang, Haowei Zhang, Junxiao Song, Ruoyu Zhang, Runxin Xu, Qihao Zhu, Shirong Ma, Peiyi Wang, Xiao Bi, et al. 2025. Deepseek-r1: Incentivizing Reasoning Capability in LLMs via Reinforcement Learning. arXiv preprint arXiv:2501.12948.

Pengcheng He, Jianfeng Gao, and Weizhu Chen. 2021. DeBERTaV3: Improving DeBERTa using ELECTRA-Style PreTraining with Gradient-Disentangled Embedding Sharing.

Katie Hoemann, Yeasle Lee, Èvelyne Dussault, Simon Devylder, Lyle H Ungar, Dirk Geeraerts, and Batja Mesquita. 2025. The construction of emotional meaning in language. Communications Psychology, 3(1):99.

Ram Mohan Rao Kadiyala. 2024. Cross-lingual Emotion Detection through Large Language Models. In Proceedings of the 14th Workshop on Computational Approaches to Subjectivity, Sentiment, & Social Media Analysis, pages 464–469, Bangkok, Thailand. Association for Computational Linguistics.

Tomoyuki Kajiwara, Chenhui Chu, Noriko Takemura, Yuta Nakashima, and Hajime Nagahara. 2021. WRIME: A New Dataset for Emotional Intensity Estimation with Subjective and Objective Annotations. In Proceedings of the 2021 Conference of the North American Chapter of the Association for Computational Linguistics: Human Language Technologies, pages 2095–2104, Online. Association for Computational Linguistics.

Aishwarya Kamath, Johan Ferret, Shreya Pathak, Nino Vieillard, Ramona Merhej, Sarah Perrin, Tatiana Matejovicova, Alexandre Ramé, Morgane Rivière, et al. 2025. Gemma 3 technical report. arXiv preprint arXiv:2503.19786.

Sofie Labat, Naomi Ackaert, Thomas Demeester, and Veronique Hoste. 2022. Variation in the Expression and Annotation of Emotions: A Wizard of Oz Pilot Study. In Proceedings of the 1st Workshop on Perspectivist Approaches to NLP @LREC2022, pages 66–72, Marseille, France. European Language Resources Association.

Jindřich Libovický, Rudolf Rosa, and Alexander Fraser. 2019. How Language-Neutral is Multilingual BERT?

Kristína Machová, Martina Szabóova, Ján Paralič, and Ján Mičko. 2023. Detection of emotion by text analysis using machine learning. Frontiers in Psychology, Volume 14 - 2023.

Aaron Maladry, Pranaydeep Singh, and Els Lefever. 2024. Findings of the WASSA 2024 EXALT shared task on Explainability for Cross-Lingual Emotion in Tweets. In Proceedings of the 14th Workshop on Computational Approaches to Subjectivity, Sentiment, & Social Media Analysis, pages 454–463, Bangkok, Thailand. Association for Computational Linguistics.

Abdullah Al Maruf, Fahima Khanam, Md. Mahmudul Haque, Zakaria Masud Jiyad, M. F. Mridha, and Zeyar Aung. 2024. Challenges and Opportunities of Text-Based Emotion Detection: A Survey. IEEE Access, 12:18416–18450.

Sonia Xylina Mashal and Kavita Asnani. 2017. Emotion intensity detection for social media data. In 2017 International Conference on Computing Methodologies and Communication (ICCMC), pages 155–158.

Saif Mohammad, Felipe Bravo-Marquez, Mohammad Salameh, and Svetlana Kiritchenko. 2018. SemEval-2018 Task 1: Affect in Tweets. In Proceedings of the 12th International Workshop on Semantic Evaluation, pages 1–17, New Orleans, LA, USA. Association for Computational Linguistics.

Shamsuddeen Hassan Muhammad, Nedjma Ousidhoum, Idris Abdulmumin, Jan Philip Wahle, Terry Ruas, Meriem Beloucif, Christine de Kock, Nirmal Surange, Daniela Teodorescu, Ibrahim Said Ahmad, David Ifeoluwa Adelani, Alham Fikri Aji, Felermino D. M. A. Ali, Ilseyar Alimova, Vladimir Araujo, Nikolay Babakov, Naomi Baes, Ana-Maria Bucur, Andiswa Bukula, Guanqun Cao, Rodrigo Tufiño, Rendi Chevi, Chiamaka Ijeoma Chukwuneke, Alexandra Ciobotaru, Daryna Dementieva, Murja Sani Gadanya, Robert Geislinger, Bela Gipp, Oumaima Hourrane, Oana Ignat, Falalu Ibrahim Lawan, Rooweither Mabuya, Rahmad Mahendra, Vukosi Marivate, Alexander Panchenko, Andrew Piper, Charles Henrique Porto Ferreira, Vitaly Protasov, Samuel Rutunda, Manish Shrivastava, Aura Cristina Udrea, Lilian Diana Awuor Wanzare, Sophie Wu, Florian Valentin Wunderlich, Hanif Muhammad Zhafran, Tianhui Zhang, Yi Zhou, and Saif M. Mohammad. 2025a. BRIGHTER: BRIdging the Gap in Human-Annotated Textual Emotion Recognition Datasets for 28 Languages. In Proceedings of the 63rd Annual Meeting of the Association for Computational Linguistics, pages 8895–8916, Vienna, Austria. Association for Computational Linguistics.

Shamsuddeen Hassan Muhammad, Nedjma Ousidhoum, Idris Abdulmumin, Seid Muhie Yimam, Jan Philip Wahle, Terry Ruas, Meriem Beloucif, Christine De Kock, Tadesse Destaw Belay, Ibrahim Said Ahmad, Nirmal Surange, Daniela Teodorescu, David Ifeoluwa Adelani, Alham Fikri Aji, Felermino Ali, Vladimir Araujo, Abinew Ali Ayele, Oana Ignat, Alexander Panchenko, Yi Zhou, and Saif M. Mohammad. 2025b. SemEval Task 11: Bridging the Gap in Text-Based Emotion Detection. In Proceedings of the 19th International Workshop on Semantic Evaluation (SemEval-2025), Vienna, Austria. Association for Computational Linguistics.

Irean Navas Alejo, Toni Badia, and Jeremy Barnes. 2020. Cross-lingual Emotion Intensity Prediction. In Proceedings of the Third Workshop on Computational Modeling of People's Opinions, Personality, and Emotion's in Social Media, pages 140–152, Barcelona, Spain (Online). Association for Computational Linguistics.

Kelechi Ogueji, Yuxin Zhu, and Jimmy Lin. 2021. Small Data? No Problem! Exploring the Viability of Pretrained Multilingual Language Models for Low-resourced Languages. In Proceedings of the 1st Workshop on Multilingual Representation Learning, pages 116–126, Punta Cana, Dominican Republic. Association for Computational Linguistics.

Emily Öhman, Marc Pàmies, Kaisla Kajava, and Jörg Tiedemann. 2020. XED: A Multilingual Dataset for Sentiment Analysis and Emotion Detection. In Proceedings of the 28th International Conference on Computational Linguistics, pages 6542–6552, Barcelona, Spain (Online). International Committee on Computational Linguistics.

OpenAI, Ananya Kumar, Juahui Yu, John Hallman, and Michelle Pokrass et al. 2025. Introducing GPT-4.1 in the API. https://openai.com/index/gpt-4-1/. Accessed: 2025-10-22.

Maja Pavlovic and Massimo Poesio. 2024. The Effectiveness of LLMs as Annotators: A Comparative Overview and Empirical Analysis of Direct Representation. In Proceedings of the 3rd Workshop on Perspectivist Approaches to NLP (NLPerspectives) @ LREC-COLING 2024, pages 100–110, Torino, Italia. ELRA and ICCL.

Jiaxin Pei, Aparna Ananthasubramaniam, Xingyao Wang, Naitian Zhou, Apostolos Dedeloudis, Jackson Sargent, and David Jurgens. 2022. POTATO: The Portable Text Annotation Tool. In Proceedings of the 2022 Conference on Empirical Methods in Natural Language Processing: System Demonstrations, pages 327–337, Abu Dhabi, UAE. Association for Computational Linguistics.

Rafael Pereira, Carla Mendes, Jose Ribeiro, Roberto Ribeiro, Rolando Miragaia, Nuno Rodrigues, Nuno Costa, and António Pereira. 2024. Systematic review of emotion detection with computer vision and deep learning. Sensors, 24(11):3484.

Hubert Plisiecki, Piotr Koc, Maria Flakus, and Artur Pokropek. 2025. Predicting emotion intensity in polish political texts: comparing supervised models and large language models in a low-resource language. Quality & Quantity, 59:3405--3427.

Abu Bakar Siddiqur Rahman, Hoang-Thang Ta, Lotfollah Najjar, Azad Azadmanesh, and Ali Saffet Gönul. 2024. DepressionEmo: A novel dataset for multilabel classification of depression emotions. Journal of Affective Disorders, 366:445–458.

Octavio Sánchez-Velázquez and Gerardo E Sierra. 2016. Let's Agree to Disagree: Measuring Agreement between Annotators for Opinion Mining Task. Research on computing science, 110:9–19.

Patrick Schober, Christa Boer, and Lothar A Schwarte. 2018. Correlation Coefficients: Appropriate use and Interpretation. Anesthesia & analgesia, 126(5):1763–1768.

Gopendra Vikram Singh, Priyanshu Priya, Mauajama Firdaus, Asif Ekbal, and Pushpak Bhattacharyya. 2022. EmoInHindi: A Multi-label Emotion and Intensity Annotated Dataset in Hindi for Emotion Recognition in Dialogues. In Proceedings of the Thirteenth Language Resources and Evaluation Conference, pages 5829–5837, Marseille, France. European Language Resources Association.

Haruya Suzuki, Sora Tarumoto, Tomoyuki Kajiwara, Takashi Ninomiya, Yuta Nakashima, and Hajime Nagahara. 2022. Emotional Intensity Estimation based on Writer's Personality. In Proceedings of the 2nd Conference of the Asia-Pacific Chapter of the Association for Computational Linguistics and the 12th International Joint Conference on Natural Language Processing: Student Research Workshop, pages 1–7, Online. Association for Computational Linguistics.

Atnafu Lambebo Tonja, Israel Abebe Azime, Tadesse Destaw Belay, Mesay Gemeda Yigezu, Moges Ahmed Ah Mehamed, Abinew Ali Ayele, Ebrahim Chekol Jibril, Michael Melese Woldeyohannis, Olga Kolesnikova, Philipp Slusallek, Dietrich Klakow, and Seid Muhie Yimam. 2024. EthioLLM: Multilingual Large Language Models for Ethiopian Languages with Task Evaluation. In Proceedings of the 2024 Joint International Conference on Computational Linguistics, Language Resources and Evaluation (LREC-COLING 2024), pages 6341–6352, Torino, Italia. ELRA and ICCL.

Enrica Troiano, Sebastian Padó, and Roman Klinger. 2021. Emotion Ratings: How Intensity, Annotation Confidence and Agreements are Entangled. In Proceedings of the Eleventh Workshop on Computational Approaches to Subjectivity, Sentiment and Social Media Analysis, pages 40–49, Online. Association for Computational Linguistics.

Jason Wei, Xuezhi Wang, Dale Schuurmans, Maarten Bosma, Brian Ichter, Fei Xia, Ed H. Chi, Quoc V. Le, and Denny Zhou. 2022. Chain-of-thought prompting elicits reasoning in large language models. In Proceedings of the 36th International Conference on Neural Information Processing Systems, NIPS '22, Red Hook, NY, USA. Curran Associates Inc.

Fa Zhang, Jian Chen, Qian Tang, and Yan Tian. 2024a. Evaluation of emotion classification schemes in social media text: an annotation-based approach. BMC psychology, 12(1):503.

Jinghui Zhang, Yuan Zhao, Siqin Zhang, Ruijing Zhao, and Siyu Bao. 2024b. Enhancing Cross-Lingual Emotion Detection with Data Augmentation and Token-Label Mapping. In Proceedings of the 14th Workshop on Computational Approaches to Subjectivity, Sentiment, & Social Media Analysis, pages 528–533, Bangkok, Thailand. Association for Computational Linguistics.

Junbo Zhang, Qi Chen, Jiandong Lu, Xiaolei Wang, Luning Liu, and Yuqiang Feng. 2024c. Emotional expression by artificial intelligence chatbots to improve customer satisfaction: Underlying mechanism and boundary conditions. Tourism Management, 100:104835.

Xiliang Zhu, Shayna Gardiner, Tere Roldán, and David Rossouw. 2024. The Model Arena for Cross-lingual Sentiment Analysis: A Comparative Study in the Era of Large Language Models. In Proceedings of the 14th Workshop on Computational Approaches to Subjectivity, Sentiment, & Social Media Analysis, pages 141–152, Bangkok, Thailand. Association for Computational Linguistics.

Caleb Ziems, William Held, Omar Shaikh, Jiaao Chen, Zhehao Zhang, and Diyi Yang. 2024. Can large language models transform computational social science? Computational Linguistics, 50(1):237–291.

## Kiambatisho

## A. Vigezo vya Mafunzo/Majaribio ya Modeli

Vigezo vya juu vya uboreshaji vya PLM za kisimbaji pekee ni epoch 3, lrate = 5e-5, max-token 256, na ukubwa wa kundi 8.

Ingizo la uainishaji wa hisia kwa lebo nyingi:

"Evaluate whether the author of the following text conveys the emotion {{EMOTION}}. Think step by step before you answer. Answer with ONLY 'yes' or 'no'. Do not provide any explanation. Text: {text} "

p15-01.png

## B. Matokeo ya ziada

Jedwali la 5 linawasilisha matokeo ya kina katika kila ngazi ya kundi la hisia kutoka kwa modeli bora ya AfroXLMR-Social (Belay et al., 2025a).

p15-02.png

Jedwali la 5: Matokeo ya kiwango cha kundi la hisia kutoka kwa modeli bora (AfroXLML-Social).

## C. Uwepo wa Pamoja wa Hisia

Kielelezo cha 4 kinaonyesha uwepo wa pamoja kati ya makundi ya hisia. Kwa uthabiti katika lugha zote, hasira na karaha ndizo hisia za kawaida zinazojitokeza pamoja. Hasira, karaha, na furaha ndizo hisia tatu za juu zenye kiwango cha juu zaidi cha ukali, kwani pia zina takwimu nyingi zaidi miongoni mwa hisia nyingine, kama vile hofu na mshangao.

p16-01.png

Kielelezo cha 4: Uwepo wa pamoja wa hisia katika hisia sita za msingi na lugha

## D. Usambazaji wa lebo za hisia

Kielelezo cha 5 kinaonyesha usambazaji wa lebo za hisia katika lugha zote. Kwa vile EthioEmo imefafanuliwa kwa mbinu ya hisia yenye lebo nyingi, maandishi yanaweza kukosa hisia, kuwa na moja, mbili, nyingi, au lebo zote za hisia; visa vingi katika lugha zote vina lebo moja ya hisia.

p16-02.png

Kielelezo 5: Takwimu za hisia katika idadi ya lebo za hisia kwa kila kisa. Visa vingi katika seti ya data vina lebo moja ya hisia. Kiamhari (1600) na Kitigrinya (758) vina visa vya juu zaidi vya hisia mbili ikilinganishwa na Kioromo (371) na Kisomali (285).

## E. Uchambuzi wa utabiri wa ukali wa hisia

Jedwali 3 linaonyesha mgawanyo wa utabiri kutoka kwa GPT (GPT-4.1-mini 5-shot) viwango vya ukali kutoka 0 (hakuna) hadi 3 (juu) kwa hisia husika na katika lugha zote.

p17-01.png

Jedwali 6: Mgawanyo wa ukali wa hisia katika lugha zote. Viwango vya ukali vinafafanuliwa kama 0 = hakuna hisia, 1 = chini, 2 = kati, na 3 = juu kwa kila kategoria ya hisia husika. Gold inaashiria idadi ya visa vilivyofafanuliwa na binadamu, Correct inaonyesha idadi ya visa ambavyo modeli ilitabiri kwa usahihi miongoni mwa lebo za Gold, na Pred. (Utabiri) inawakilisha jumla ya idadi ya visa ambavyo modeli ilitabiri kwa kiwango hicho maalum cha ukali. Matokeo yamepatikana kutoka kwa LLM yenye utendaji bora zaidi, GPT-4.1-mini, iliyotathminiwa katika mazingira ya 5-shot.

## F. Maelezo ya modeli, makala, na jina lake la Hugging-face

LaBSE (Feng et al., 2022) - sentence-transformers/LaBSE

RemBERT (Chung et al., 2021) - google/rembert

XLM-RoBERTa - FacebookAI/xlm-roberta-base (kubwa) (Conneau et al., 2020)

mDeBERTa (He et al., 2021) - microsoft/mdeberta-v3-base

mBERT (Libovický et al., 2019) - google-bert_bert-base-multilingual-cased

EthioLLM (Tonja et al., 2024) - EthioNLP/EthioLLM-l-70K : modeli za lugha nyingi kwa lugha tano za Ethiopia (amh, gez, orm, som, na tir) na Kiingereza.

AfriBERTa (Ogueji et al., 2021) - castorini/afriberta_large : imefunzwa awali kwa lugha 11 za Afrika. Inajumuisha lugha zetu nne lengwa za Ethiopia.

AfroXLMR (Alabi et al., 2022) - Davlan/afro-xlmr-large-61L (76L) - imechukuliwa kutoka XLM-R-large (Conneau et al., 2020) (ina matoleo mawili: lugha 61 na 76) kwa lugha za Afrika, ikijumuisha lugha nne za Ethiopia na lugha zenye rasilimali nyingi kama vile Kiingereza, Kifaransa, Kichina, na Kiarabu.

AfroLM (Dossou et al., 2022) - bonadossou/afrolm_active_learning - modeli ya lugha nyingi iliyofunzwa awali kwa lugha 23 za Afrika, ikijumuisha amh na orm kutoka lugha za Ethiopia.

AfroXLMR-Social (Belay et al., 2025a) - Tadesse/AfroXLMR-Social - modeli ya lugha nyingi iliyofunzwa awali kwenye lugha 23 za Afrika, ikijumuisha amh na orm kutoka lugha za Ethiopia.

DeepSeek-R1-70 (Guo et al., 2025) - deepseek-ai/DeepSeek-R1-Distill-Llama-70B

Gemma-3-12B (Kamath et al., 2025) - google/gemma-3-12b-it

Llama-3.1-8B (Dubey na wenzake, 2024) - meta-llama/Llama-3.1-8B-Instruct

Llama-3.3-70B (Grattafiori et al., 2024) - meta-llama/Llama-3.3-70B-Instruct

## G. Mwongozo wa Ufafanuzi

Kulingana na miongozo ya awali ya hisia na ufafanuzi wake wa ukali kwa lugha nyingine, tuliandaa miongozo ya ufafanuzi wa ukali. Tuliwauliza wafafanuzi ni ipi kati ya chaguzi zifuatazo inaelezea vyema hisia za msimulizi (chagua chaguo moja kwa kila safu): Kwa ufafanuzi wa ukali, tuliajiri wazungumzaji asilia wa kila lugha. Tulitoa miongozo ya kina ya ufafanuzi ikiwa na mifano ya maandishi, lebo za hisia, na kila kiwango cha ukali wa hisia. Tuliwalipa wafafanuzi mshahara wa saa nchini Ethiopia. Jumla ya wanaume 20 na wanawake watano walishiriki katika ufafanuzi. Hali yao ya kielimu ni shahada ya kwanza au zaidi.

p18-01.png

## G.1. Makundi na Ufafanuzi wa Hisia

Furaha: Maonyesho ya furaha, raha, au kuridhika. Chukulia furaha kuwa kundi pana linalojumuisha: mwenye furaha, aliyefurahishwa, aliyeridhika, mchangamfu, mwenye neema, aliyefurahishwa, mwenye shangwe, aliyeridhika, mwenye kusisimka, mwenye matumaini, aliyefurahishwa, n.k. "Nimefaulu mitihani yangu! "

Huzuni: Maonyesho ya kutokuwa na furaha, majonzi, au kukatishwa tamaa. Chukulia huzuni kuwa kategoria pana inayojumuisha: mwenye huzuni nzito, aliyekata tamaa, mwenye giza la moyo, aliyevunjika moyo, mwenye hamu, mwenye kuomboleza, aliyepungukiwa, aliyetazama chini, aliyenyong'onyea, aliyefadhaishwa, n.k. "Ninaikosa familia yangu sana. Umekuwa mwaka mgumu. "

Hasira: Maonyesho ya kufadhaika, kukerwa, au ghadhabu. Chukulia hasira kuwa kategoria pana inayojumuisha: aliyekerwa, aliyekasirishwa, aliyechokozwa, mwenye kinyongo, mwenye chuki, aliyekosewa, aliyechoshwa, mwenye hasira kali, mwenye ghadhabu. nk. "Kwa nini mtandao wa intaneti ni wa polepole sana leo?"

Hofu: Maonyesho ya wasiwasi, hangaiko, au kicho. Chukulia hofu kuwa kategoria pana inayojumuisha: mwenye kuogopa, aliyeshtushwa, mwenye hangaiko, aliyetishwa, mwenye wasiwasi, mwenye tahadhari, mwenye kicho, aliyetikiswa, n.k. Kuna dhoruba kubwa inakuja upande wetu. Natumai kila mtu atakuwa salama.

Mshangao: Maonyesho ya kustaajabisha au matukio yasiyotarajiwa. Chukulia mshangao kuwa kategoria pana inayojumuisha: kupigwa na butwaa, kutatanishwa, kushangazwa, kupigwa na mshangao, kushtushwa, kupigwa na bumbuazi, kupigwa na butwaa, kushtuliwa, kubaki bila neno, kufadhaishwa, kupumbazwa, n.k. Siwezi kuamini kwamba amependekeza kunioa!

Karaha: Mwitikio kwa kitu chenye kuudhi au kisichopendeza. Chukulia karaha kuwa inajumuisha kumtofautisha mtu binafsi/shirika kwa kuzingatia tu utambulisho wao/ubinadamu wao, yaani, dini, kabila, lugha, na maneno ya matusi, ya kudhalilisha, au machafu. Inamaanisha kumchukia mtu kwa sababu ya ubinadamu wake. "Nawachukia watu weusi"

Maagizo ya Muhtasari Soma kwa makini maagizo ya kina kabla ya kuendelea na kazi. Utapewa sentensi ya lugha iliyochukuliwa kwa nasibu kutoka kwenye mitandao ya kijamii (X, maoni ya video, na vichwa vya habari) na chaguo za majibu mengi kwa ajili ya hisia ambazo msimulizi anazihisi. Weka alama kwenye chaguo zote zinazohusika. Chaguo hizo zinalingana na hisia saba (hasira, huzuni, woga, karaha, furaha, na mshangao) na chagua ukali wa hisia iliyochaguliwa kwa kipimo kutoka hakuna hisia, hisia kidogo, hisia ya wastani, hadi hisia kubwa.

Udhibiti wa Ubora Baadhi ya maswali yana majibu sahihi yaliyoamuliwa mapema. Ikiwa utaweka alama kwenye maswali haya kimakosa, tutakupa maoni ya haraka katika kisanduku ibukizi. Kujibu kimakosa mara kwa mara kunakubalika. Hata hivyo, ikiwa kiwango cha kujibu kimakosa ni kikubwa (kwa mfano, >20%), basi HIT zote za mtu zinaweza kukataliwa.

## G.2. Matokeo ya ziada kutoka LLMs

Jedwali la 7 linaonyesha matokeo ya ziada ya LLM kutoka kwa 0-shot na 5-shot. Katika lugha zote zilizojaribiwa, modeli za Gemma-3 mara kwa mara zinashinda ushindani, huku kibadala cha 12b kikipata alama za juu zaidi katika mipangilio yote ya 0-shot na 5-shot. Ingawa modeli nyingi zinaonyesha mafanikio ya utendaji wakati wa kuhama kutoka kwa maingizo ya 0-shot hadi 5-shot, nyingine, kama vile LLaMa-3.1 na Ministral-8b, mara kwa mara zinaonyesha kushuka au kudumaa kwa utendaji, ikipendekeza ugumu wa ujifunzaji katika muktadha katika lugha hizi zenye rasilimali chache.

p20-01.png

Jedwali la 7: Matokeo ya ziada kutoka kwa 0-shot na 5-shot za LLM.
