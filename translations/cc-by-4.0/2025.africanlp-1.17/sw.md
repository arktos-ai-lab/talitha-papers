> Machine translation (sw) of "Command R7B Arabic: a small, enterprise-focused, multilingual, and culturally aware Arabic LLM" by Yazeed Alnumay, Alexandre Barbet, Anna Bialas, William Darling, Shaan Desai, Joan Devassy, Kyle Duffy, Stephanie Howe, Olivia Lasche, Justin Lee, Anirudh Shrinivason, Jennifer Tracey, https://aclanthology.org/2025.africanlp-1.17/, licensed Creative Commons Attribution 4.0 International (https://creativecommons.org/licenses/by/4.0/). Translation by Ernst van Gassen (Arktos AI Lab), made with open models (fix-deepseek-v4-pro, glossary, madlad-7b, opus-mt, qwen3.6-27b); checked against the original by automated review, and sentences with errors were replaced by another open-model translation; not reviewed by a human; changes were made.

## Command R7B Kiarabu: LLM Ndogo, Yenye Mwelekeo wa Biashara, Yenye Lugha Nyingi, na Yenye Utambuzi wa Kitamaduni kwa Kiarabu

Yazeed Alnumay, Alexandre Barbet, Anna Bialas, William Darling, Shaan Desai, Joan Devassy, Kyle Duffy, Stephanie Howe, Olivia Lasche, Justin Lee, Anirudh Shrinivason, Jennifer Tracey

**Taasisi**  
Yazeed Alnumay*, Alexandre Barbet*, Anna Bialas*, William Darling*,  
Shaan Desai*, Joan Devassy*, Kyle Duffy*, Stephanie Howe*,  
Olivia Lasche*, Justin Lee*, Anirudh Shrinivason*, Jennifer Tracey*  
Cohere

## Muhtasari

Kujenga modeli kubwa za lugha (LLMs) zenye ubora wa juu kwa ajili ya matumizi ya Kiarabu ya kibiashara bado ni changamoto kutokana na upatikanaji mdogo wa data za Kiarabu zilizo katika mfumo wa kidijitali. Katika kazi hii, tunawasilisha mkakati wa usanisi na uboreshaji wa data ili kusaidia kushughulikia tatizo hili, yaani, kwa kutumia uzalishaji wa data sintetiki na uwekaji wa maelezo ya data (annotesheni) kwa ushiriki wa binadamu katika mchakato ili kupanua korasi yetu ya mafunzo ya Kiarabu. Zaidi tunawasilisha mapishi yetu ya mafunzo ya baada ya awamu ya kurudiarudia ambayo ni muhimu kwa kufikia utendaji wa hali ya juu katika kuoanisha modeli na mapendeleo ya binadamu, kipengele muhimu kwa kesi za matumizi ya kibiashara. Matokeo ya juhudi hii ni kutolewa kwa mfano mdogo, 7B, wa uzani wazi unaozidi wenzao wa ukubwa sawa katika ulinganishaji wa moja kwa moja na kwenye vigezo vinavyolenga Kiarabu vinavyoshughulikia maarifa ya kitamaduni, ufuataji wa maagizo, RAG, na uaminifu wa muktadha.

## 1 Utangulizi

Mifano ya lugha za kimataifa inazidi kukua kwa kasi (Huang et al., 2024b), lakini lugha maalum na uwezo bado haujaendelezwa, hasa katika maombi ya biashara. Ingawa miundo bora zaidi inaendelea kuboreshwa, mara nyingi hushindwa kuzoea mahitaji ya lugha na kitaalamu katika lugha kama Kiarabu (Gabriel Nicholas, 2023), lugha inayozungumzwa zaidi Afrika (Zucchet, 2024). Changamoto hii inadhihirika zaidi pale vikwazo vya ziada vinapoanzishwa: hitaji la kuweka mfano mdogo ili kuhakikisha ufikiaji hata kwa rasilimali chache, kukabiliana na uhaba wa data, na kuzingatia matamshi ya lugha ambayo hayatafsiriki vizuri kutoka Kiingereza, huku yote yakipewa kipaumbele cha kurudia kwa haraka ili kuendana na soko linalobadilika kwa kasi. Ili kushughulikia changamoto hizi, tulibuni mbinu ya mafunzo ya ziada ambayo hurekebisha kwa ufanisi miundo ya kisasa kwa uwezo maalumu. Ripoti hii inaelezea mbinu zetu na matokeo, kutoa ufahamu katika kurekebisha LLMs kwa lugha maalum na maeneo ya kitaalamu.

## 2 Kazi Zinazohusiana

Pamoja na maendeleo ya haraka ya hivi karibuni katika LLMs (Zhao et al., 2024), baadhi ya mkazo uliwekwa katika kuboresha mfano wa lugha nyingi kwa njia ya mbinu za upatikanaji wa lugha ya pili (Huang et al., 2024b). Mbinu hizi zina lengo la kuepuka upungufu wa data katika lugha nyingine isipokuwa Kiingereza kwa kuongeza uwezo wa lugha nyingine kwenye mifano ya Kiingereza, ambayo ni bora zaidi kwa ufanisi wa data. Kwa mfano, familia ya mifano ya Llama 3 inaongeza hatua ya mwisho ya mafunzo ya awali kwa kuongeza data ya mafunzo ya awali ya lugha nyingi iliyochanganywa na Kiingereza (Grattafiori et al., 2024). Mbinu hizi zimetumika kwenye mifano yenye mwelekeo wa Kiarabu, kama vile ALLaM (Bari et al., 2025), Jais (Sengupta et al., 2023; Inception, 2024), AceGPT (Huang et al., 2024a; Zhu et al., 2024; Liang et al., 2024), na Fanar (Fanar Team et al., 2025). Miradi hii ililenga hasa mchanganyiko wa data za mafunzo ya awali, upangaji wa hatua, na ubunifu wa tokenizer, ikiwemo upanuzi wa msamiati (ALLaM), upanuzi wa msamiati kwa kurudia (AceGPT), na tokenization inayotegemea mofolojia (Fanar). Ingawa wanachangia mifano imara ya msingi kwa jamii, hawatoi mbinu za ufanisi wa kompyuta baada ya mafunzo.

Mafunzo ya baada ya mafunzo yamekuwa muhimu katika kujenga mifano imara (Wei et al., 2022; Kumar et al., 2025; Ouyang et al., 2022). Maabara mengi ya utafiti yamechangia jumuiya ya programu huria kwa kuandika mbinu za kisasa za mafunzo ya baadae. Mifano mashuhuri ni pamoja na Tülu 3 (Lambert et al., 2025), ambayo inatoa muhtasari kamili wa mbinu za jumla za mafunzo ya baada ya mafunzo, na Aya Expanse (Dang et al., 2024), ambayo inazingatia urekebishaji wa lugha nyingi.

Kazi yetu inajenga kwenye juhudi hizi kwa kutengeneza njia ya kimfumo, ya kurudia na ya jumla ili kubadilisha kwa ufanisi LLM kwa lugha. Hasa, tunatumia mbinu za kurekebisha kwa kurudia (Grattafiori et al., 2024) zinazotegemea uchaguzi wa bora-kati-N kutengeneza data ya maagizo na mapendeleo kupitia mifano ya tuzo ya kiotomatiki au mapendeleo ya binadamu (Yuan et al., 2024). Pia tunapunguza zaidi mahitaji ya kuhesabu kwa kujumuisha mbinu za kuunganisha mifano (Goddard et al., 2024; Yang et al., 2024).

p02-01.png

Kielelezo 1: Tathmini za vipengele vya utumiaji katika biashara (mArenaHard, vilivyoelezwa katika Sehemu ya 4). Viwango vya ushindi otomatiki kwenye kazi za mapendeleo ya binadamu za "Hard" za toleo la Kiarabu la LMSYS Arena (Dang et al., 2024). Command R7B Arabic inafanya vizuri zaidi kuliko miundo yote iliyoorodheshwa yenye ukubwa sawa.

## 3 Mbinu

Mchakato wetu wa mafunzo umeelezewa katika Picha 2. Tunaanza kwa kuchagua modeli imara ya kuanzia (Sehemu 3.1), ambayo juu yake tunafanya awamu tatu tofauti za mafunzo: (i) uboreshaji unaosimamiwa (SFT) (Wei et al., 2022), ambapo tunatumia mbinu za uboreshaji wa seti ya data kwa mizunguko (Sehemu 3.2 na 3.3), (ii) urekebishaji wa mapendeleo nje ya sera (nje ya mtandao), na (iii) urekebishaji wa mapendeleo kwa mizunguko. Hizi mbili za mwisho zimeelezewa katika Sehemu 3.4. Baada ya kila hatua ya mafunzo, tunachanganya mifano ya wataalamu kuwa mfano mmoja wa jumla (Sehemu 3.5).

## 3.1 Uchaguzi wa Mfano wa Msingi

Kama chekipointi ya kuanzia, tulichagua Command R7B (Cohere, 2024; Cohere et al., 2025) - mfano wenye nguvu, wa matumizi ya jumla, na wa uzito wazi ambao tayari umefundishwa kwa korasi kubwa ya data ya lugha nyingi, ikiwa ni pamoja na Kiarabu, na umebobea kwa matumizi ya biashara. Zaidi ya hayo, Robinson et al. (2025) walionyesha kuwa mifano ya Cohere inafanya vizuri zaidi katika Kiarabu cha lahaja ikilinganishwa na mifano mingine ya uzito wazi. Lengo letu kuu lilikuwa kufikia utendaji wa hali ya sanaa katika matumizi ya biashara ya Kiarabu huku ukihifadhi utendaji wa mfano katika uwezo mwingine wa msingi.

Kuanzia kwenye checkpoint iliyosafishwa tayari ilimaanisha kwamba tulikuwa tunaweza kutumia juhudi zaidi kwenye data yetu na juhudi za mafunzo ambazo ziliboresha kazi maalum za Kiarabu.

## 3.2 Arbitrage ya lugha nyingi kwa ajili ya kuimarisha uwezo

Kazi ya awali ya Aya (Odumakinde et al., 2024) imethibitisha kuwa uundaji wa data ya sintetiki ni muhimu kwa kufikia utendaji wa hali ya sota, na hii ni hasa kweli kwa nyanja zenye upatikanaji mdogo wa data kama vile Kiarabu. Hata hivyo, changamoto kuu wakati wa mafunzo ya LLM ya Kiarabu ni tofauti ya kipekee kati ya Kiarabu na Kiingereza. Si tu kwamba lugha hizi zinatofautiana katika muundo wa sentensi na muundo wa maneno, lakini pia kuna tofauti katika tamaduni na muktadha ambao hufanya tafsiri ya moja kwa moja kuwa changamoto. Kwa mfano, kazi za udhibiti wa msamiati kama vile kufuata urefu na uundaji ulio na muundo ni za kishaufu au hazina maana zinapotafsiriwa kwa Kiarabu.

Kukabiliana na hili, sisi kutekelezwa binadamu-katika-mzunguko mbinu:

Tulishirikiana na wafafanuzi wataalamu kutafsiri maagizo ya IFEval (Zhou et al., 2023) kwa Kiarabu. Zaidi ya hayo, tuliongeza seti hiyo kwa maagizo mawili mahususi kwa lugha ya Kiarabu: "add N diacritics to the response" na "tumia kitenzi mahususi cha sarufi kuanzisha sentensi". Hii ilihakikisha usawa bora wa lugha na utamaduni wa Kiarabu.

Maagizo haya yalitumika kama mbegu ili kuzalisha kwa njia sintetiki vidokezo vya kufuata maagizo katika Kiarabu na baadaye ukamilishaji unaolingana.

p03-01.png

Picha 2: Muhtasari wa mchakato wa mafunzo ya Command R7B ya Kiarabu wenye hatua tatu za mafunzo, kila moja ikifunza wataalamu wengi ambao huunganishwa kuwa mfumo mmoja wa jumla. Kwa mfano, katika hatua ya SFT, mifumo mingi ya wataalamu wa SFT hufunzwa ili kuwa bora katika nyanja maalum, kama vile hesabu au kufuata maagizo. Wataalamu hawa baadaye huunganishwa ili kuunda mfumo wa jumla wa SFT kupitia mchanganyiko wa mstari wa viwango vya wataalamu kwa kila kipengele.

Kwa mujibu wa kazi iliyofanywa katika Aya's Multilingual Arbitrage (Odumakinde et al., 2024), tulifunga alama na kuchuja ukamilishaji kwa kutumia mfano wa tuzo, jopo la waamuzi wa LLM kwa ubora wa lugha asilia ya Kiarabu, na tofauti ya juu ya tuzo kwa ajili ya uundaji wa seti ya data ya jozi za mapendeleo.

Mbinu hii iliyolengwa ilihakikisha kwamba modeli ilijifunza kufuata maagizo kwa njia asilia katika Kiarabu, jambo linaloonekana wazi katika viwango vya ushindi vya mtindo wa uwanja ambapo modeli yetu inapendelewa mara kwa mara kuliko modeli nyingine za washindani, kama inavyoonyeshwa katika Kielelezo 1.

## 3.3 Uteuzi na Usafishaji wa Seti ya Data kwa Uboreshaji wa Kurudia unaosimamiwa

p03-02.png

Kielelezo 3: Mchoro wa mtiririko wa mbinu yetu ya uboreshaji inayosimamiwa kwa kurudia. Inahakikisha kwamba seti zote za data zinazotumika zinaboresha utendaji wa modeli inayolengwa kwa kuchanganya mchanganyiko wa data ya msingi na seti ya data inayolengwa ambayo inaboreshwa kwa kurudia kupitia usuluhishi wa lugha nyingi.

Upatikanaji wa seti za data za Kiarabu za ubora wa juu ni changamoto iliyoandikwa vizuri (Gabriel Nicholas, 2023). Tulilenga kujumuisha seti za data zinazopatikana kwa umma, ikiwa ni pamoja na ArMATH (Alghamdi et al., 2022), ArabicaQA (Abdallah et al., 2024), na seti za data zilizozalishwa kisintetiki, huku tukitekeleza kiwango cha juu cha ubora wa data. Kwa kuzingatia hili, tulifafanua Uboreshaji wa Kisimamiwa wa Kurudiarudia wakati wa awamu ya mafunzo ya Uboreshaji wa Kisimamiwa (SFT) kama mchakato wa kuboresha muundo wa seti yetu ya data. Hatua hizi zimeelezewa katika Picha 3 na ni kama ifuatavyo:

1. Fafanua mchanganyiko wa msingi wa data unaotokana na data ya uboreshaji wa maagizo yenye ubora wa hali ya juu.

2. Kwa kila seti ya data mpya inayochunguzwa, iongeze kwenye mchanganyiko wa data ya msingi na urekebishe modeli.

3. Tathmini mfano uliotokana kwa kutumia zana ya tathmini ya benchmark ili kupima athari ya seti ya data mpya.

4. Ikiwa seti ya data inaboresha utendaji katika uwezo wowote muhimu, ihifadhi kwa ajili ya mzunguko unaofuata.

5. Ikiwa hakuna uboreshaji ulioonekana, tumia Multilingual Arbitrage, ukiboresha maingizo kabla ya kuanzisha upya mchakato.

Njia hii ilituwezesha kubuni mchanganyiko bora wa seti ya data ambao uliongeza uwezo wa mfano wa kufuata maagizo huku ukidumisha kiwango cha juu cha ubora wa data.

## 3.4 Urekebishaji wa Mapendeleo kwa Uboreshaji wa Mfano wa Mwisho

Kwa kuwa tulianza kutoka kwenye mfano imara wa Command R7B, ilikuwa muhimu kuhakikisha kuwa uboreshaji katika Kiarabu haukushusha utendaji kwenye vipimo vingine. Sawa na mbinu iliyoelezwa na Aya (Üstün et al., 2024), tulitumia hatua mbili za urekebishaji wa mapendeleo kama hatua za mwisho za ung'arishaji ili kuboresha utendaji wa modeli na kuipatanisha na mapendeleo ya binadamu. Katika awamu ya kwanza, tulifanya mafunzo ya mapendeleo nje ya mtandao kwenye seti za data za mapendeleo ya jumla ili kuboresha ufasaha wa mazungumzo wa mfano. Katika awamu ya pili, tuliendesha mafunzo ya upendeleo wa kurudia, tukijumuisha seti ya data iliyotafsiriwa kwa Kiarabu na inayolenga hoja na hesabu (Alghamdi et al., 2022), ambayo ilionekana kuwa na manufaa hasa kwa kudumisha utendaji wa juu katika kesi mbalimbali za matumizi ya biashara. Hatua zote mbili za kurekebisha mapendeleo hutumia algoriti ya uboreshaji wa mapendeleo ya moja kwa moja (DPO) (Rafailov et al., 2024).

p04-01.png

Jedwali 1: Ulinganisho kamili wa utendaji dhidi ya mifano ya ushindani kwenye vipimo maalum vya Kiarabu. Alama ya juu zaidi kila safu iko kwa herufi nzito. Command R7B Arabic ni bora zaidi katika darasa ikilinganishwa na mifano yenye ukubwa sawa kwenye vipimo vyote vya Kiarabu, isipokuwa ArabicMMLU.

## 3.5 Muunganisho wa Mifano ya Wataalamu

Baada ya kumaliza mchakato wa kuboresha kwa uangalifu wa kurudia ulioelezewa katika Sehemu 3.3 ili kuunda mifano mingi ya wataalamu kutoka kwenye data mbalimbali, njia moja ya mbele ni kufundisha upya mfano mpya wa jumla kwa kuchanganya data zinazofaa kulingana na maarifa yaliyopatikana kutoka kwenye majaribio haya. Hata hivyo, tunaweza kuondoa upungufu wa kikokotozi kwa kuunganisha mifano mbalimbali mtaalamu. Hii ni mazoea ya kawaida na mfumo uliokomaa (Goddard et al., 2024). Maandiko hayana misingi thabiti ya kinadharia kuhusu ufanisi wa uunganishaji wa modeli, lakini majaribio mengi yameonyesha kuwa ni mkakati wenye mafanikio katika vitendo (Yang et al., 2024).

Ili kupunguza nafasi ya utafiti wa muunganisho wa wataalamu, tulichukua tu muunganisho wa mstari (Utans, 1996) wa mifano ya wataalamu. Tulipima mipango kadhaa ya uzito kulingana na umuhimu wa kila uwezo na ukubwa wa data ya mafunzo ya kila mtaalamu. Mwishowe, mfano wetu bora ulipatikana kwa kutoa uzito sawa kwa kila mtaalamu.

Katika mazoezi, mchanganyiko wa mfano hupunguza gharama ya hesabu. Hata hivyo, hiyo hufanya iwe vigumu kutengeneza na huongeza chanzo kingine cha makosa yanayoweza kutokea.

## 4 Majaribio na Matokeo

## 4.1 Lugha ya Kiarabu

Ili kupima utendaji wa mifumo mbalimbali katika uzalishaji na uelewa wa lugha ya Kiarabu kwa ujumla, pamoja na matumizi ya shirika, kama vile kuweka msingi wa uzalishaji wa mfumo kwa kutumia data maalum ya shirika kupitia RAG na kufuata maagizo kwa usahihi, tulitumia mfumo ufuatao wa tathmini:

IFEval AR: Tafsiri ya ndani ya Kiarabu ya seti ya data ya asili ya Kiingereza (Zhou et al., 2023) yenye sampuli 541 za majaribio. Inapima uwezo wa modeli kufuata maagizo kwa usahihi, ikiwa na maagizo kama vile "tumia angalau maneno 300" au "usitumie koma."

AlGhafa-Native: Sehemu ya kazi za AlGhafa (Almazrouei et al., 2023) ambazo zilitengenezwa na wasemaji asilia wa Kiarabu, ambayo inajumuisha yafuatayo:

Mitihani ya MCQ ya Kiarabu (sampuli 562) (Hardalov et al., 2020).

Belebele Lahaja za Kiarabu (sampuli 5,400) na Belebele Kiarabu cha MSA (sampuli 900) (Bandarkar et al., 2024).

AraFacts sawa (sampuli 80) (Sheikh Ali et al., 2021).

SOQAL (sampuli 155) (Mozannar et al., 2019).

XGLUE (sampuli 155) (Liang et al., 2020).

Hisia za ukadiriaji bila upande wowote (sampuli 8,000) na hisia za ukadiriaji (sampuli 6,000) kutoka HARD-Arabic-Dataset (Elnagar et al., 2018).

Hisia (sampuli 1,725) (Abu Farha et al., 2021).

Tunaripoti wastani usio na uzito wa asilima ya utendaji katika kazi zote.

TyDiQA-GoldP Kiarabu: Sampuli 921 za Kiarabu kutoka kwenye kazi ya pili ya kifungu cha dhahabu (GoldP) ya TyDiQA asili (Clark et al., 2020), ambapo mifumo hupewa swali na kifungu kimoja chenye jibu la swali hilo. Miundo inapewa amri za kubainisha sehemu ndogo ya maandishi katika kifungu inayojibu swali.

p05-01.png

Jedwali 2: Ulinganisho wa utendaji wa R7B Kiarabu dhidi ya mifano yenye ukubwa sawa kwenye vipimo vingi. Alama ya juu zaidi katika kila safu imeandikwa kwa herufi nzito. Command R7B Kiarabu huhifadhi uwezo mwingi wa jumla na wa Kiingereza wa mfano wake wa msingi, Command R7B, kama inavyoonyeshwa na wastani wa alama zinazofanana.

Kipimo cha MATH kilichotumika katika orodha hii ya viongozi kilibadilika mapema Januari kutokana na notisi ya kuondoa ya DMCA kwa kipimo cha awali.

ArabicMMLU (Koto et al., 2024): Ikichochewa na MMLU asili (Hendrycks et al., 2021a) katika Kiingereza, ArabicMMLU ni mkusanyiko wa maswali 14,575 ya Kiarabu asilia yenye chaguo nyingi yanayolenga ujuzi na hoja. Inashughulikia kazi 40 katika ngazi mbalimbali za elimu (shule ya msingi hadi chuo kikuu) na mikoa (Afrika ya Kaskazini, Levant, na Ghuba).

FaithEval Kiarabu: Tafsiri ya ndani ya Kiarabu ya sampuli 500 ya dataset ya awali ya Kiingereza (Ming et al., 2024). Inapima utendaji wa RAG wa mfano unapopewa muktadha usio na jibu, usiolingana, au unaopingana na ukweli.

Multilingual ArenaHard (Dang et al., 2024): Tafsiri ya mashine ya maswali 500 kutoka kwa vichochezi vya awali vya Kiingereza vya LMArena (zamani LMSYS) Arena-Hard-Auto (Li et al., 2024) katika lugha nyingine mbalimbali. Tunaweka kikomo cha tathmini yetu kwenye sehemu ya Kiarabu. Tathmini inatumia GPT-4o kama mwamuzi kulinganisha matokeo kutoka kwa mifano miwili tofauti.

Jedwali 1 linaonyesha matokeo yaliyolinganishwa na mifumo mingine katika kategoria ileile ya ukubwa. Mfano wa Command R7B wa Kiarabu unazidi viwango vyote vya msingi katika vigezo muhimu vya Kiarabu, kufikia alama ya wastani ya 69.3, ikizidi Command R7B (65.8) na Gemma 9B (67.0). Inafanya kazi kwenye kiwango cha juu cha daraja lake la ukubwa katika vipimo vifuatavyo: Maarifa ya Kitamaduni (AlGhafa-Native), Kufuata Maagizo (IFEval AR) ikithibitisha mkakati wetu wa data wenye mwanadamu uzioni, Kujibu Maswali kwa RAG (TyDiQA-GoldP Arabic), na Uaminifu wa RAG (FaithEval Arabic). Katika elimu ya jumla (ArabicMMLU), Command R7B Arabic ilishika nafasi ya tatu, huku ikishindana na Gemma 9B na Qwen 2.7.

## 4.2 Uwezo wa jumla

Kuhifadhi uwezo wa jumla ni muhimu ili mfumo uwe na faida katika mazingira ya biashara. Tulipima kwa makini utendaji wa mfumo wetu na tunaonyesha matokeo ya vipimo vya Hugging Face Open LLM Leaderboard (Fourrier et al., 2024; Gao et al., 2021). Jedwali 2 linaonyesha kuwa mfano wetu unaongoza katika IfEval na MuSR, na kufikia alama za juu zaidi kati ya mifano yenye ukubwa sawa. Hasa, inashinda kituo cha ukaguzi cha awali kwenye vigezo vyote isipokuwa MATH, pengine kutokana na mabadiliko ya mbinu.

Matokeo haya ya kipimo (Jedwali 1 na Jedwali 2), pamoja na data ya kiwango cha ushindi wa kiotomatiki (Picha 1), yanathibitisha kuwa njia yetu inaboresha kwa ufanisi uwezo wa lugha ya Kiarabu huku ikidumisha utendaji imara katika matumizi ya biashara.

## 5 Hitimisho

Katika kazi hii, tulipiga mizunguko kwa haraka ili kutengeneza Command R7B Arabic, LLM ya Kiarabu ndogo lakini yenye uwezo iliyoboreshwa kwa matumizi ya biashara. Kwa kutumia uzalishaji wa data sintetiki, usuluhishi wa lugha nyingi, na uingiliaji kati wa mwanadamu uzioni, tumeboresha kwa kiasi kikubwa ufuataji wa maagizo, uzalishaji jalizi kwa upekuzi (RAG), na uwezo wa kujibu maswali kwa Kiarabu. Hata hivyo, kuhamisha maarifa kutoka seti za data za Kiingereza hadi Kiarabu bado ni changamoto ya wazi. Kazi ya baadaye inapaswa kuchunguza mikakati bora zaidi ya kubadilika, kuhakikisha usawa wa lugha na ukweli katika lugha zote.

## Mapungufu

Kazi yetu inazingatia Kiarabu cha Kisasa cha Kawaida (MSA), ambacho hutumika sana katika mazingira ya rasmi na ya kitaalamu lakini kinatofautiana sana na lahaja zinazozungumzwa katika dunia nzima ya wasemaji wa Kiarabu. Wakati MSA hutoa msingi imara kwa maombi ya biashara, kesi za matumizi ya ulimwengu halisi mara nyingi hujumuisha lahaja ya Kiarabu, ambayo hutofautiana kwa kanda na muktadha. Kazi za wakati ujao zapaswa kuchunguza mbinu za kubadili lugha ili kuboresha hali ya kuwa imara katika lugha mbalimbali za Kiarabu.

Tulirekebisha Uaminifu (FaithEval Kiarabu), Ujibu wa Maswali (TyDi QA Kiarabu), na Ufuatiliaji wa Maagizo (IFEval AR) ili kupima uwezo unaohusiana na biashara. Hata hivyo, vipimo hivi bado ni vigezo badala ya majaribio ya moja kwa moja ya changamoto za utekelezaji wa ulimwengu halisi. Ufanisi wa mfumo wetu katika mifumo ya kazi ya biashara unaweza kuthibitishwa kikamilifu tu kupitia utekelezaji wa ulimwengu halisi na maoni ya watumiaji.

## Shukrani

Kazi hii ilikuwa ushirikiano kati ya vikundi vingi katika Cohere. Tungependa kushukuru hasa watu wafuatao waliosaidia mradi kupitia ushauri na utunzaji wa miundombinu yetu ya msingi:

Timu ya Uundaji Miundo: Théo Dehaze, Jesse Willman, Lewis Stott, Florian Strub, Jay Alammar, Matthias Gallé, Samuel Cahyawijaya, Alexandre Bérard, Wei-Yin Ko, Kocmi Tom, Dennis Aumiller, Nathan Grinsztajn, Phil Blunsom, Jon Ander Campos, Yi Chern Tan, Sander Land, Nithya Govindarajan, Nick Jakobi, Adrien Morisot, Olivia Markham;

C4AI: Sungjin Hong, Alejandro Salamanca, Marzieh Fadaee, Ahmet Üstün, Sara Hooker;

Miundombinu: Cécile Robert-Michon, Jessica Xie, Adi Bongale, Ace Eldeib, Sudip Roy, Manoj Govindassamy, Maxime Brunet, Jeremy Pekmez, Terrence Zhao, Renjie Huang;

Applied ML Team: Neeral Beladia, Gokce Keskin, Utsav Garg, Jason Jung, Hermangani Nagarajan, Sanal Shivaprasad, Sam Passaglia, Edmond Wen, Trushant Kalyapur, Vivek Muppalla, Evren Tumer, Harri Bell-Thoma;

Wafafanuzi: Arwa Alaya, Noha Shehata, Eyas Shanaah, Abdullah Omran, Nermeen Isaac, Izzat Homsi, Mahmoud Mansour, Mayar Soliman, Israr Wahid, Vanessa Choueiry, Mona Knobloch, Fatima Zahra Zyad;

Shughuli za Wafafanuzi: Claire Cheng, Trisha Starostina, Brenda Malacara Lopez;

Uongozi: Aidan Gomez, Martin Kon, Saurabh Baji, Phil Blunsom;

Washirika wa nje: Neha Sengupta, Ali El Filali.

## Maelezo

* Mchango sawa. Waandishi wameorodheshwa kwa mpangilio wa alfabeti kwa jina la pili.

1 https://huggingface.co/datasets/OALL/AlGhafa-Arabic-LLM-Benchmark-Native

## Marejeo

Abdelrahman Abdallah, Mahmoud Kasem, Mahmoud Abdalla, Mohamed Mahmoud, Mohamed Elkasaby, Yasser Elbendary, and Adam Jatowt. 2024. Arabicaqa: A comprehensive dataset for arabic question answering. Preprint, arXiv:2403.17848.

Ibrahim Abu Farha, Wajdi Zaghouani, and Walid Magdy. 2021. Overview of the WANLP 2021 shared task on sarcasm and sentiment detection in Arabic. In Proceedings of the Sixth Arabic Natural Language Processing Workshop, pages 296–305, Kyiv, Ukraine (Virtual). Association for Computational Linguistics.

Reem Alghamdi, Zhenwen Liang, and Xiangliang Zhang. 2022. ArMATH: a dataset for solving Arabic math word problems. In Proceedings of the Thirteenth Language Resources and Evaluation Conference, pages 351–362, Marseille, France. European Language Resources Association.

Ebtesam Almazrouei, Ruxandra Cojocaru, Michele Baldo, Quentin Malartic, Hamza Alobeidli, Daniele Mazzotta, Guilherme Penedo, Giulia Campesan, Mugariya Farooq, Maitha Alhammadi, Julien Launay, and Badreddine Noune. 2023. AlGhafa evaluation benchmark for Arabic language models. In Proceedings of ArabicNLP 2023, pages 244–275, Singapore (Hybrid). Association for Computational Linguistics.

Lucas Bandarkar, Davis Liang, Benjamin Muller, Mikel Artetxe, Satya Narayan Shukla, Donald Husa, Naman Goyal, Abhinandan Krishnan, Luke Zettlemoyer, and Madian Khabsa. 2024. The belebele benchmark: a parallel reading comprehension dataset in 122 language variants. In Proceedings of the 62nd Annual Meeting of the Association for Computational Linguistics (Volume 1: Long Papers), page 749–775. Association for Computational Linguistics.

M Saiful Bari, Yazeed Alnumay, Norah A. Alzahrani, Nouf M. Alotaibi, Hisham Abdullah Alyahya, Sultan AlRashed, Faisal Abdulrahman Mirza, Shaykhah Z. Alsubaie, Hassan A. Alahmed, Ghadah Alabduljabbar, Raghad Alkhathran, Yousef Almushayqih, Raneem Alnajim, Salman Alsubaihi, Maryam Al Mansour, Saad Amin Hassan, Dr. Majed Alrubaian, Ali Alammari, Zaki Alawami, Abdulmohsen Al-Thubaity, Ahmed Abdelali, Jeril Kuriakose, Abdalghani Abujabal, Nora Al-Twairesh, Areeb Alowisheq, and Haidar Khan. 2025. ALLam: Large language models for arabic and english. In The Thirteenth International Conference on Learning Representations.

Jonathan H. Clark, Eunsol Choi, Michael Collins, Dan Garrette, Tom Kwiatkowski, Vitaly Nikolaev, and Jennimaria Palomaki. 2020. Tydi qa: A benchmark for information-seeking question answering in typologically diverse languages. Preprint, arXiv:2003.05002.

Cohere. 2024. Introducing command r7b: Fast and efficient generative ai.

Team Cohere, :, Aakanksha, Arash Ahmadian, Marwan Ahmed, Jay Alammar, Milad Alizadeh, Yazeed Alnumay, Sophia Althammer, Arkady Arkhangorodsky, Viraat Aryabumi, Dennis Aumiller, Raphaël Avalos, Zahara Aviv, Sammie Bae, Saurabh Baji, Alexandre Barbet, Max Bartolo, Björn Bebensee, Neeral Beladia, Walter Beller-Morales, Alexandre Bérard, Andrew Berneshawi, Anna Bialas, Phil Blunsom, Matt Bobkin, Adi Bongale, Sam Braun, Maxime Brunet, Samuel Cahyawijaya, David Cairuz, Jon Ander Campos, Cassie Cao, Kris Cao, Roman Castagné, Julián Cendrero, Leila Chan Currie, Yash Chandak, Diane Chang, Giannis Chatziveroglou, Hongyu Chen, Claire Cheng, Alexis Chevalier, Justin T. Chiu, Eugene Cho, Eugene Choi, Eujeong Choi, Tim Chung, Volkan Cirik, Ana Cismaru, Pierre Clavier, Henry Conklin, Lucas Crawhall-Stein, Devon Crouse, Andres Felipe Cruz-Salinas, Ben Cyrus, Daniel D'souza, Hugo Dalla-Torre, John Dang, William Darling, Omar Darwiche Domingues, Saurabh Dash, Antoine Debugne, Théo Dehaze, Shaan Desai, Joan Devassy, Rishit Dholakia, Kyle Duffy, Ali Edalati, Ace Eldeib, Abdullah Elkady, Sarah Elsharkawy, Irem Ergün, Beyza Ermis, Marzieh Fadaee, Boyu Fan, Lucas Fayoux, Yannis Flet-Berliac, Nick Frosst, Matthias Gallé, Wojciech Galuba, Utsav Garg, Matthieu Geist, Mohammad Gheshlaghi Azar, Ellen Gilsenan-McMahon, Seraphina Goldfarb-Tarrant, Tomas Goldsack, Aidan Gomez, Victor Machado Gonzaga, Nithya Govindarajan, Manoj Govindassamy, Nathan Grinsztajn, Nikolas Gritsch, Patrick Gu, Shangmin Guo, Kilian Haefeli, Rod Hajjar, Tim Hawes, Jingyi He, Sebastian Hofstätter, Sungjin Hong, Sara Hooker, Tom Hosking, Stephanie Howe, Eric Hu, Renjie Huang, Hemant Jain, Ritika Jain, Nick Jakobi, Madeline Jenkins, JJ Jordan, Dhruti Joshi, Jason Jung, Trushant Kalyanpur, Siddhartha Rao Kamalakara, Julia Kedrzycki, Gokce Keskin, Edward Kim, Joon Kim, Wei-Yin Ko, Tom Kocmi, Michael Kozakov, Wojciech Kryściński, Arnav Kumar Jain, Komal Kumar Teru, Sander Land, Michael Lasby, Olivia Lasche, Justin Lee, Patrick Lewis, Jeffrey Li, Jonathan Li, Hangyu Lin, Acyr Locatelli, Kevin Luong, Raymond Ma, Lukáš Mach, Marina Machado, Joanne Magbitang, Brenda Malacara Lopez, Aryan Mann, Kelly Marchisio, Olivia Markham, Alexandre Matton, Alex McKinney, Dominic McLoughlin, Jozef Mokry, Adrien Morisot, Autumn Moulder, Harry Moynehan, Maximilian Mozes, Vivek Muppalla, Lidiya Murakhovska, Hemangani Nagarajan, Alekhya Nandula, Hisham Nasir, Shauna Nehra, Josh Netto-Rosen, Daniel Ohashi, James Owers-Bardsley, Jason Ozuzu, Dennis Padilla, Gloria Park, Sam Passaglia, Jeremy Pekmez, Laura Penstone, Aleksandra Piktus, Case Ploeg, Andrew Poulton, Youran Qi, Shubha Raghvendra, Miguel Ramos, Ekagra Ranjan, Pierre Richemond, Cécile Robert-Michon, Aurélien Rodriguez, Sudip Roy, Sebastian Ruder, Laura Ruis, Louise Rust, Anubhav Sachan, Alejandro Salamanca, Kailash Karthik Saravanakumar, Isha Satyakam, Alice Schoenauer Sebag, Priyanka Sen, Sholeh Sepehri, Preethi Seshadri, Ye Shen, Tom Sherborne, Sylvie Shang Shi, Sanal Shivaprasad, Vladyslav Shmyhlo, Anirudh Shrinivason, Inna Shteinbuk, Amir Shukayev, Mathieu Simard, Ella Snyder, Ava Spataru, Victoria Spooner, Trisha Starostina, Florian Strub, Yixuan Su, Jimin Sun, Dwarak Talupuru, Eugene Tarassov, Elena Tommasone, Jennifer Tracey, Billy Trend, Evren Tumer, Ahmet Üstün, Bharat Venkitesh, David Venuto, Pat Verga, Maxime Voisin, Alex Wang, Donglu Wang, Shijian Wang, Edmond Wen, Naomi White, Jesse Willman, Marysia Winkels, Chen Xia, Jessica Xie, Minjie Xu, Bowen Yang, Tan Yi-Chern, Ivan Zhang, Zhenyu Zhao, and Zhoujie Zhao. 2025. Command a: An enterprise-ready large language model. Preprint, arXiv:2504.00698.

John Dang, Shivalika Singh, Daniel D'souza, Arash Ahmadian, Alejandro Salamanca, Madeline Smith, Aidan Peppin, Sungjin Hong, Manoj Govindassamy, Terrence Zhao, Sandra Kublik, Meor Amer, Viraat Aryabumi, Jon Ander Campos, Yi-Chern Tan, Tom Kocmi, Florian Strub, Nathan Grinsztajn, Yannis Flet-Berliac, Acyr Locatelli, Hangyu Lin, Dwarak Talupuru, Bharat Venkitesh, David Cairuz, Bowen Yang, Tim Chung, Wei-Yin Ko, Sylvie Shang Shi, Amir Shukayev, Sammie Bae, Aleksandra Piktus, Roman Castagné, Felipe Cruz-Salinas, Eddie Kim, Lucas Crawhall-Stein, Adrien Morisot, Sudip Roy, Phil Blunsom, Ivan Zhang, Aidan Gomez, Nick Frosst, Marzieh Fadaee, Beyza Ermis, Ahmet Üstün, and Sara Hooker. 2024. Aya expanse: Combining research breakthroughs for a new multilingual frontier. Preprint, arXiv:2412.04261.

Ashraf Elnagar, Yasmin S Khalifa, and Anas Einea. 2018. Hotel arabic-reviews dataset construction for sentiment analysis applications. Intelligent natural language processing: Trends and applications, pages 35–52.

Fanar Team, Ummar Abbas, Mohammad Shahmeer Ahmad, Firoj Alam, Enes Altinisik, Ehsannedin Asgari, Yazan Boshmaf, Sabri Boughorbel, Sanjay Chawla, Shammur Chowdhury, Fahim Dalvi, Kareem Darwish, Nadir Durrani, Mohamed Elfeky, Ahmed Elmagarmid, Mohamed Eltabakh, Masoomali Fatehkia, Anastasios Fragkopoulos, Maram Hasanain, Majd Hawasly, Mus'ab Husaini, Soon-Gyo Jung, Ji Kim Lucas, Walid Magdy, Safa Messaoud, Abubakr Mohamed, Tasnim Mohiuddin, Basel Mousi, Hamdy Mubarak, Ahmad Musleh, Zan Naeem, Mourad Ouzzani, Dorde Popovic, Amin Sadeghi, Husrev Taha Sencar, Mohammed Shinoy, Omar Sinan, Yifan Zhang, Ahmed Ali, Yassine El Kheir, Xiaosong Ma, and Chaoyi Ruan. 2025. Fanar: An arabic-centric multimodal generative ai platform. Preprint, arXiv:2501.13944.

Clémentine Fourrier, Nathan Habib, Alina Lozovskaya, Konrad Szafer, and Thomas Wolf. 2024. Open llm leaderboard v2. https://huggingface.co/spaces/open-llm-leaderboard/open_llm_leaderboard.

Aliya Bhatia Gabriel Nicholas. 2023. Lost in translation: Large language models in non-english content analysis. Center for Democracy & Technology.

Leo Gao, Jonathan Tow, Stella Biderman, Sid Black, Anthony DiPofi, Charles Foster, Laurence Golding, Jeffrey Hsu, Kyle McDonell, Niklas Muennighoff, Jason Phang, Laria Reynolds, Eric Tang, Anish Thite, Ben Wang, Kevin Wang, and Andy Zou. 2021. A framework for few-shot language model evaluation.

Gemma Team, Morgane Riviere, Shreya Pathak, Pier Giuseppe Sessa, Cassidy Hardin, Surya Bhupatiraju, Léonard Hussenot, Thomas Mesnard, Bobak Shahriari, Alexandre Ramé, Johan Ferret, Peter Liu, Pouya Tafti, Abe Friesen, Michelle Casbon, Sabela Ramos, Ravin Kumar, Charline Le Lan, Sammy Jerome, Anton Tsitsulin, Nino Vieillard, Piotr Stanczyk, Sertan Girgin, Nikola Momchev, Matt Hoffman, Shantanu Thakoor, Jean-Bastien Grill, Behnam Neyshabur, Olivier Bachem, Alanna Walton, Aliaksei Severyn, Alicia Parrish, Aliya Ahmad, Allen Hutchison, Alvin Abdagic, Amanda Carl, Amy Shen, Andy Brock, Andy Coenen, Anthony Laforge, Antonia Paterson, Ben Bastian, Bilal Piot, Bo Wu, Brandon Royal, Charlie Chen, Chintu Kumar, Chris Perry, Chris Welty, Christopher A. Choquette-Choo, Danila Sinopalnikov, David Weinberger, Dimple Vijaykumar, Dominika Rogozińska, Dustin Herbison, Elisa Bandy, Emma Wang, Eric Noland, Erica Moreira, Evan Senter, Evgenii Eltyshev, Francesco Visin, Gabriel Rasskin, Gary Wei, Glenn Cameron, Gus Martins, Hadi Hashemi, Hanna Klimczak-Plucińska, Harleen Batra, Harsh Dhand, Ivan Nardini, Jacinda Mein, Jack Zhou, James Svensson, Jeff Stanway, Jetha Chan, Jin Peng Zhou, Joana Carrasqueira, Joana Iljazi, Jocelyn Becker, Joe Fernandez, Joost van Amersfoort, Josh Gordon, Josh Lipschultz, Josh Newlan, Ju yeong Ji, Kareem Mohamed, Kartikeya Badola, Kat Black, Katie Millican, Keelin McDonell, Kelvin Nguyen, Kiranbir Sodhia, Kish Greene, Lars Lowe Sjoesund, Lauren Usui, Laurent Sifre, Lena Heuermann, Leticia Lago, Lilly McNealus, Livio Baldini Soares, Logan Kilpatrick, Lucas Dixon, Luciano Martins, Machel Reid, Manvinder Singh, Mark Iverson, Martin Görner, Mat Velloso, Mateo Wirth, Matt Davidow, Matt Miller, Matthew Rahtz, Matthew Watson, Meg Risdal, Mehran Kazemi, Michael Moynihan, Ming Zhang, Minsuk Kahng, Minwoo Park, Mofi Rahman, Mohit Khatwani, Natalie Dao, Nenshad Bardoliwalla, Nesh Devanathan, Neta Dumai, Nilay Chauhan, Oscar Wahltinez, Pankil Botarda, Parker Barnes, Paul Barham, Paul Michel, Pengchong Jin, Petko Georgiev, Phil Culliton, Pradeep Kuppala, Ramona Comanescu, Ramona Merhej, Reena Jana, Reza Ardeshir Rokni, Rishabh Agarwal, Ryan Mullins, Samaneh Saadat, Sara Mc Carthy, Sarah Cogan, Sarah Perrin, Sébastien M. R. Arnold, Sebastian Krause, Shengyang Dai, Shruti Garg, Shruti Sheth, Sue Ronstrom, Susan Chan, Timothy Jordan, Ting Yu, Tom Eccles, Tom Hennigan, Tomas Kocisky, Tulsee Doshi, Vihan Jain, Vikas Yadav, Vilobh Meshram, Vishal Dharmadhikari, Warren Barkley, Wei Wei, Wenming Ye, Woohyun Han, Woosuk Kwon, Xiang Xu, Zhe Shen, Zhitao Gong, Zichuan Wei, Victor Cotruta, Phoebe Kirk, Anand Rao, Minh Giang, Ludovic Peran, Tris Warkentin, Eli Collins, Joelle Barral, Zoubin Ghahramani, Raia Hadsell, D. Sculley, Jeanine Banks, Anca Dragan, Slav Petrov, Oriol Vinyals, Jeff Dean, Demis Hassabis, Koray Kavukcuoglu, Clement Farabet, Elena Buchatskaya, Sebastian Borgeaud, Noah Fiedel, Armand Joulin, Kathleen Kenealy, Robert Dadashi, and Alek Andreev. 2024. Gemma 2: Improving open language models at a practical size. Preprint, arXiv:2408.00118.

Charles Goddard, Shamane Siriwardhana, Malikeh Ehghaghi, Luke Meyers, Vladimir Karpukhin, Brian Benedict, Mark McQuade, and Jacob Solawetz. 2024. Arcee's mergekit: A toolkit for merging large language models. In Proceedings of the 2024 Conference on Empirical Methods in Natural Language Processing: Industry Track, pages 477–485.

Aaron Grattafiori, Abhimanyu Dubey, Abhinav Jauhri, Abhinav Pandey, Abhishek Kadian, Ahmad Al-Dahle, Aiesha Letman, Akhil Mathur, Alan Schelten, Alex Vaughan, et al. 2024. The llama 3 herd of models. arXiv preprint arXiv:2407.21783.

Momchil Hardalov, Todor Mihaylov, Dimitrina Zlatkova, Yoan Dinkov, Ivan Koychev, and Preslav Nakov. 2020. Exams: A multi-subject high school examinations dataset for cross-lingual and multilingual question answering. arXiv preprint arXiv:2011.03080.

Dan Hendrycks, Collin Burns, Steven Basart, Andy Zou, Mantas Mazeika, Dawn Song, and Jacob Steinhardt. 2021a. Measuring massive multitask language understanding. Preprint, arXiv:2009.03300.

Dan Hendrycks, Collin Burns, Saurav Kadavath, Akul Arora, Steven Basart, Eric Tang, Dawn Song, and Jacob Steinhardt. 2021b. Measuring mathematical problem solving with the math dataset. Preprint, arXiv:2103.03874.

Huang Huang, Fei Yu, Jianqing Zhu, Xuening Sun, Hao Cheng, Dingjie Song, Zhihong Chen, Abdulmohsen Alharthi, Bang An, Juncai He, Ziche Liu, Zhiyi Zhang, Junying Chen, Jianquan Li, Benyou Wang, Lian Zhang, Ruoyu Sun, Xiang Wan, Haizhou Li, and Jinchao Xu. 2024a. Acegpt, localizing large language models in arabic. Preprint, arXiv:2309.12053.

Kaiyu Huang, Fengran Mo, Xinyu Zhang, Hongliang Li, You Li, Yuanchi Zhang, Weijian Yi, Yulong Mao, Jinchen Liu, Yuzhuang Xu, et al. 2024b. A survey on large language models with multilingualism: Recent advances and new frontiers. arXiv preprint arXiv:2405.10936.

Inception. 2024. Jais family model card. Hugging Face.

Fajri Koto, Haonan Li, Sara Shatanawi, Jad Doughman, Abdelrahman Boda Sadallah, Aisha Alraeesi, Khalid Almubarak, Zaid Alyafeai, Neha Sengupta, Shady Shehata, Nizar Habash, Preslav Nakov, and Timothy Baldwin. 2024. ArabicMMLU: Assessing massive multitask language understanding in arabic. In Findings of the Association for Computational Linguistics: ACL 2024.

Komal Kumar, Tajamul Ashraf, Omkar Thawakar, Rao Muhammad Anwer, Hisham Cholakkal, Mubarak Shah, Ming-Hsuan Yang, Phillip H. S. Torr, Salman Khan, and Fahad Shahbaz Khan. 2025. Llm post-training: A deep dive into reasoning large language models. Preprint, arXiv:2502.21321.

Nathan Lambert, Jacob Morrison, Valentina Pyatkin, Shengyi Huang, Hamish Ivison, Faeze Brahman, Lester James V. Miranda, Alisa Liu, Nouha Dziri, Shane Lyu, Yuling Gu, Saumya Malik, Victoria Graf, Jena D. Hwang, Jiangjiang Yang, Ronan Le Bras, Oyvind Tafjord, Chris Wilhelm, Luca Soldaini, Noah A. Smith, Yizhong Wang, Pradeep Dasigi, and Hannaneh Hajishirzi. 2025. Tulu 3: Pushing frontiers in open language model post-training. Preprint, arXiv:2411.15124.

Tianle Li, Wei-Lin Chiang, Evan Frick, Lisa Dunlap, Tianhao Wu, Banghua Zhu, Joseph E. Gonzalez, and Ion Stoica. 2024. From crowdsourced data to high-quality benchmarks: Arena-hard and benchbuilder pipeline. Preprint, arXiv:2406.11939.

Juhao Liang, Zhenyang Cai, Jianqing Zhu, Huang Huang, Kewei Zong, Bang An, Mosen Alharthi, Juncai He, Lian Zhang, Haizhou Li, Benyou Wang, and Jinchao Xu. 2024. Alignment at pre-training! towards native alignment for arabic LLMs. In The Thirty-eighth Annual Conference on Neural Information Processing Systems.

Yaobo Liang, Nan Duan, Yeyun Gong, Ning Wu, Fenfei Guo, Weizhen Qi, Ming Gong, Linjun Shou, Daxin Jiang, Guihong Cao, Xiaodong Fan, Ruofei Zhang, Rahul Agrawal, Edward Cui, Sining Wei, Taroon Bharti, Ying Qiao, Jiun-Hung Chen, Winnie Wu, Shuguang Liu, Fan Yang, Daniel Campos, Rangan Majumder, and Ming Zhou. 2020. XGLUE: A new benchmark dataset for cross-lingual pre-training, understanding and generation. In Proceedings of the 2020 Conference on Empirical Methods in Natural Language Processing (EMNLP), pages 6008–6018, Online. Association for Computational Linguistics.

Yifei Ming, Senthil Purushwalkam, Shrey Pandit, Zixuan Ke, Xuan-Phi Nguyen, Caiming Xiong, and Shafiq Joty. 2024. Faitheval: Can your language model stay faithful to context, even if "the moon is made of marshmallows". Preprint, arXiv:2410.03727.

Mistral. 2024. Ministral 8b instruct model card. Hugging Face.

Hussein Mozannar, Karl El Hajal, Elie Maamary, and Hazem Hajj. 2019. Neural arabic question answering. Preprint, arXiv:1906.05394.

Ayomide Odumakinde, Daniel D'souza, Pat Verga, Beyza Ermis, and Sara Hooker. 2024. Multilingual arbitrage: Optimizing data pools to accelerate multilingual progress. Preprint, arXiv:2408.14960.

Long Ouyang, Jeff Wu, Xu Jiang, Diogo Almeida, Carroll L. Wainwright, Pamela Mishkin, Chong Zhang, Sandhini Agarwal, Katarina Slama, Alex Ray, John Schulman, Jacob Hilton, Fraser Kelton, Luke Miller, Maddie Simens, Amanda Askell, Peter Welinder, Paul Christiano, Jan Leike, and Ryan Lowe. 2022. Training language models to follow instructions with human feedback. Preprint, arXiv:2203.02155.

Rafael Rafailov, Archit Sharma, Eric Mitchell, Stefano Ermon, Christopher D. Manning, and Chelsea Finn. 2024. Direct preference optimization: Your language model is secretly a reward model. Preprint, arXiv:2305.18290.

David Rein, Betty Li Hou, Asa Cooper Stickland, Jackson Petty, Richard Yuanzhe Pang, Julien Dirani, Julian Michael, and Samuel R. Bowman. 2023. Gpqa: A graduate-level google-proof q&a benchmark. Preprint, arXiv:2311.12022.

Nathaniel R. Robinson, Shahd Abdelmoneim, Kelly Marchisio, and Sebastian Ruder. 2025. Al-qasida: Analyzing llm quality and accuracy systematically in dialectal arabic. Preprint, arXiv:2412.04193.

Neha Sengupta, Sunil Kumar Sahu, Bokang Jia, Satheesh Katipomu, Haonan Li, Fajri Koto, William Marshall, Gurpreet Gosal, Cynthia Liu, Zhiming Chen, Osama Mohammed Afzal, Samta Kamboj, Onkar Pandit, Rahul Pal, Lalit Pradhan, Zain Muhammad Mujahid, Massa Baali, Xudong Han, Sondos Mahmoud Bsharat, Alham Fikri Aji, Zhiqiang Shen, Zhengzhong Liu, Natalia Vassilieva, Joel Hestness, Andy Hock, Andrew Feldman, Jonathan Lee, Andrew Jackson, Hector Xuguang Ren, Preslav Nakov, Timothy Baldwin, and Eric Xing. 2023. Jais and jais-chat: Arabic-centric foundation and instruction-tuned open generative large language models. Preprint, arXiv:2308.16149.

Zien Sheikh Ali, Watheq Mansour, Tamer Elsayed, and Abdulaziz Al-Ali. 2021. AraFacts: The first large Arabic dataset of naturally occurring claims. In Proceedings of the Sixth Arabic Natural Language Processing Workshop, pages 231–236, Kyiv, Ukraine (Virtual). Association for Computational Linguistics.

Zayne Sprague, Xi Ye, Kaj Bostrom, Swarat Chaudhuri, and Greg Durrett. 2024. Musr: Testing the limits of chain-of-thought with multistep soft reasoning. Preprint, arXiv:2310.16049.

Mirac Suzgun, Nathan Scales, Nathanael Schärli, Sebastian Gehrmann, Yi Tay, Hyung Won Chung, Aakanksha Chowdhery, Quoc V. Le, Ed H. Chi, Denny Zhou, and Jason Wei. 2022. Challenging big-bench tasks and whether chain-of-thought can solve them. Preprint, arXiv:2210.09261.

Ahmet Üstün, Viraat Aryabumi, Zheng Yong, Wei-Yin Ko, Daniel D'souza, Gbemileke Onilude, Neel Bhandari, Shivalika Singh, Hui-Lee Ooi, Amr Kayid, Freddie Vargus, Phil Blunsom, Shayne Longpre, Niklas Muennighoff, Marzieh Fadaee, Julia Kreutzer, and Sara Hooker. 2024. Aya model: An instruction fine-tuned open-access multilingual language model. In Proceedings of the 62nd Annual Meeting of the Association for Computational Linguistics (Volume 1: Long Papers), pages 15894–15939, Bangkok, Thailand. Association for Computational Linguistics.

Joachim Utans. 1996. Weight averaging for neural networks and local resampling schemes. In Proc. AAAI-96 Workshop on Integrating Multiple Learned Models. AAAI Press, pages 133–138. Citeseer.

Yubo Wang, Xueguang Ma, Ge Zhang, Yuansheng Ni, Abhranil Chandra, Shiguang Guo, Weiming Ren, Aaran Arulraj, Xuan He, Ziyan Jiang, Tianle Li, Max Ku, Kai Wang, Alex Zhuang, Rongqi Fan, Xiang Yue, and Wenhu Chen. 2024. Mmlu-pro: A more robust and challenging multi-task language understanding benchmark. Preprint, arXiv:2406.01574.

Jason Wei, Maarten Bosma, Vincent Y. Zhao, Kelvin Guu, Adams Wei Yu, Brian Lester, Nan Du, Andrew M. Dai, and Quoc V. Le. 2022. Finetuned language models are zero-shot learners. Preprint, arXiv:2109.01652.

An Yang, Baosong Yang, Beichen Zhang, Binyuan Hui, Bo Zheng, Bowen Yu, Chengyuan Li, Dayiheng Liu, Fei Huang, Haoran Wei, Huan Lin, Jian Yang, Jianhong Tu, Jianwei Zhang, Jianxin Yang, Jiaxi Yang, Jingren Zhou, Junyang Lin, Kai Dang, Keming Lu, Keqin Bao, Kexin Yang, Le Yu, Mei Li, Mingfeng Xue, Pei Zhang, Qin Zhu, Rui Men, Runji Lin, Tianhao Li, Tianyi Tang, Tingyu Xia, Xingzhang Ren, Xuancheng Ren, Yang Fan, Yang Su, Yichang Zhang, Yu Wan, Yuqiong Liu, Zeyu Cui, Zhenru Zhang, and Zihan Qiu. 2025. Qwen2.5 technical report. Preprint, arXiv:2412.15115.

Enneng Yang, Li Shen, Guibing Guo, Xingwei Wang, Xiaochun Cao, Jie Zhang, and Dacheng Tao. 2024. Model merging in llms, mllms, and beyond: Methods, theories, applications and opportunities. Preprint, arXiv:2408.07666.

Weizhe Yuan, Richard Yuanzhe Pang, Kyunghyun Cho, Xian Li, Sainbayar Sukhbaatar, Jing Xu, and Jason Weston. 2024. Self-rewarding language models. Preprint, arXiv:2401.10020.

Wayne Xin Zhao, Kun Zhou, Junyi Li, Tianyi Tang, Xiaolei Wang, Yupeng Hou, Yingqian Min, Beichen Zhang, Junjie Zhang, Zican Dong, Yifan Du, Chen Yang, Yushuo Chen, Zhipeng Chen, Jinhao Jiang, Ruiyang Ren, Yifan Li, Xinyu Tang, Zikang Liu, Peiyu Liu, Jian-Yun Nie, and Ji-Rong Wen. 2024. A survey of large language models. Preprint, arXiv:2303.18223.

Jeffrey Zhou, Tianjian Lu, Swaroop Mishra, Siddhartha Brahma, Sujoy Basu, Yi Luan, Denny Zhou, and Le Hou. 2023. Instruction-following evaluation for large language models. Preprint, arXiv:2311.07911.

Jianqing Zhu, Huang Huang, Zhihang Lin, Juhao Liang, Zhengyang Tang, Khalid Almubarak, Abdulmohsen Alharthik, Bang An, Juncai He, Xiangbo Wu, Fei Yu, Junying Chen, Zhuoheng Ma, Yuhao Du, He Zhang, Emad A. Alghamdi, Lian Zhang, Ruoyu Sun, Haizhou Li, Benyou Wang, and Jinchao Xu. 2024. Second language (arabic) acquisition of llms via progressive vocabulary expansion. Preprint, arXiv:2412.12310.

Elinor Zucchet. 2024. African languages: The top 70 most spoken languages in Africa — berlitz.com. https://www.berlitz.com/blog/what-are-most-spoken-languages-africa. [Accessed 27-04-2025].
