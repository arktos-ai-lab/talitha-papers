> Machine translation (sw) of "MULTITuDE: Large-Scale Multilingual Machine-Generated Text Detection Benchmark" by Dominik Macko, Robert Moro, Adaku Uchendu, Jason Lucas, Michiharu Yamashita, Matúš Pikuliak, Ivan Srba, Thai Le, Dongwon Lee, Jakub Simko, Maria Bielikova, https://aclanthology.org/2023.emnlp-main.616/, licensed Creative Commons Attribution 4.0 International (https://creativecommons.org/licenses/by/4.0/). Translation by Ernst van Gassen (Arktos AI Lab), made with open models (fix-deepseek-v4-pro, fix-mistral-small3.2-24b, glossary, madlad-7b, opus-mt, qwen3.6-27b, rescue-deepseek-v4-pro-bank); checked against the original by automated review, and sentences with errors were replaced by another open-model translation; not reviewed by a human; changes were made.

## MULTITuDE: Kigezo Kikubwa cha Utambuzi wa Maandishi Yanayozalishwa na Mashine kwa Lugha Nyingi

Dominik Macko, Robert Moro, Adaku Uchendu, Jason Lucas, Michiharu Yamashita, Matúš Pikuliak, Ivan Srba, Thai Le, Dongwon Lee, Jakub Simko, Maria Bielikova

**Taasisi**  
Dominik Macko, Robert Moro, Adaku Uchendu♠†, Jason Samuel Lucas†,  
Michiharu Yamashita†, Matúš Pikuliak, Ivan Srba, Thai Le‡, Dongwon Lee†,  
Jakub Simko, Maria Bielikova  
Kempelen Institute of Intelligent Technologies  
  
♠ MIT Lincoln Laboratory  
  
†The Pennsylvania State University, University Park, PA, USA  
  
‡University of Mississippi  


## Muhtasari

Kuna upungufu wa utafiti kuhusu uwezo wa LLM za hivi karibuni kuzalisha maandishi yenye kushawishi katika lugha nyingine isipokuwa Kiingereza na kuhusu utendaji wa vigunduzi vya maandishi yanayozalishwa na mashine katika mazingira ya lugha nyingi. Hili pia linaonekana katika vigezo vilivyopo ambavyo vinakosa maandishi halisi katika lugha nyingine isipokuwa Kiingereza na kwa kiasi kikubwa vinashughulikia vizalishaji vya zamani. Ili kuziba pengo hili, tunatanguliza MULTITuDE, seti mpya ya data ya ulinganishaji kwa ajili ya utambuzi wa maandishi yanayozalishwa na mashine kwa lugha nyingi inayojumuisha maandishi halisi na yaliyozalishwa na mashine 74,081 katika lugha 11 (ar, ca, cs, de, en, es, nl, pt, ru, uk, na zh) yaliyozalishwa na LLM 8 za lugha nyingi. Kwa kutumia kigezo hiki, tunalinganisha utendaji wa vigunduzi vya zero-shot (kitakwimu na black-box) na vilivyorekebishwa kwa undani. Kwa kuzingatia ulugha-nyingi, tunatathmini 1) jinsi vigunduzi hivi vinavyojumlisha kwa lugha ambazo hazijaonekana (zinazofanana kiisimu na pia zisizofanana) na LLM ambazo hazijaonekana na 2) kama vigunduzi vinaboresha utendaji wao vinapofunzwa kwa lugha nyingi.

## 1 Utangulizi

Uzalishaji wa maandishi ya mashine umepiga hatua kwa kiasi kikubwa katika miezi michache iliyopita kutokana na kizazi kipya cha modeli kubwa za lugha (LLMs). Kwanza, ilikuwa ni kuwasili kwa ChatGPT na baadaye GPT-4 ambako kulifanya uzalishaji wa maandishi kwa gharama nafuu katika lugha mbalimbali upatikane kwa mamilioni ya watu huku ChatGPT ikiwa programu ya matumizi inayokua kwa kasi zaidi katika historia. Pili, kuanzishwa kwa LLaMA (Touvron et al., 2023b) kulifungua fursa mpya kwa watafiti na watendaji kwa uboreshaji wa bei nafuu wa LLM, na hivyo kuleta modeli zilizoboreshwa kama Alpaca (Taori et al., 2023) au Vicuna (Chiang et al., 2023) zinazoiga uwezo wa zile kubwa zaidi (na ghali zaidi) kama vile ChatGPT. Sifa bainifu ya kizazi hiki kipya cha LLM si tu ubora ulioongezeka wa uzalishaji wa maandishi, bali pia uwezo wake wa lugha nyingi.

p01-01.png

Kielelezo 1: Lugha za Mafunzo na Majaribio kutoka seti yetu ya data.

p01-02.png

Jedwali 1: Wastani wa alama ya F1 ya vigunduzi vilivyoboreshwa kwenye mgawanyiko wa mafunzo wa Kiingereza wa seti ya data ya MULTITuDE, kisha kutathminiwa kwenye mgawanyiko wa majaribio wa Kiingereza dhidi ya lugha za majaribio zisizo za Kiingereza. Kushuka kwa utendaji kwa ↓ 25.7% kunatoa tahadhari kwa hitaji la vigunduzi sahihi vya MGT vya lugha nyingi.

Kutokana na uwezekano wa matumizi mabaya ya maandishi yanayozalishwa na mashine (MGT) kwa shughuli za ushawishi (Goldstein et al., 2023), upotoshaji wa habari (Buchanan et al., 2021), barua taka au uandishi usio wa kimaadili (Crothers et al., 2022a), kumekuwa na kiasi kikubwa cha utafiti kuhusu kazi ya ugunduzi wa maandishi yanayozalishwa na mashine (Jawahar et al., 2020; Stiff and Johansson, 2022; Uchendu et al., 2023a). Ingawa GPT-3 tayari ilikuwa na uwezo wa kuzalisha maandishi katika lugha nyingine isipokuwa Kiingereza na licha ya upatikanaji wa BLOOM ya lugha nyingi (Scao et al., 2022), kazi nyingi za awali kuhusu kazi hii zimekuwa (hadi hivi karibuni sana) bado zikilenga GPT-2 kwa msaada wa Kiingereza pekee au modeli mpya zaidi kama GPT-Neo (Gao et al., 2020), GPT-NeoX (Black et al., 2022) au GPT-J (Wang and Komatsuzaki, 2021) ambazo zote zilifunzwa kwenye seti za data za lugha ya Kiingereza pekee.

Hivi karibuni, seti za kwanza za data za MGT katika lugha nyingine isipokuwa Kiingereza – AuTexTification kwa Kihispania (Sarvazyan et al., 2023) na RuATD kwa Kirusi (Shamardina et al., 2022) – ziliwekwa wazi kwa umma kwa kazi ya ugunduzi. Pia kuna seti ya data iliyo na lugha 5 (Chen et al., 2022), lakini hii ilipatikana kwa matumizi ya tafsiri ya mashine na masahihisho ya binadamu, jambo ambalo linaifanya kuwa na manufaa kidogo kwa upimaji wa ugunduzi wa MGT kutokana na kelele inayowezekana. Kwa hivyo, seti ya data inayojumuisha maandishi halisi katika lugha nyingi kutoka kikoa kimoja (yaani, umbo la maandishi, kama vile makala ya habari au chapisho la mitandao ya kijamii) bado haipo, jambo linalozuia tathmini kamili ya mbinu za utambuzi katika mazingira ya lugha nyingi. Wakati huo huo, kazi za awali tayari zimeonyesha kwamba vigunduzi vilivyoboreshwa kwa data ya Kiingereza vinashindwa kujumlisha kwa lugha nyingine (kwa mfano, kwa Kijerumani katika kisa cha Mitchell et al., 2023 wakionyesha kushuka kutoka 0.946 AUC ROC hadi 0.537), jambo ambalo pia linathibitishwa na matokeo yetu (tazama Jedwali 1).

Katika makala hii, tunalenga kushughulikia mapungufu ya kazi za awali na kulenga kipengele cha lugha nyingi cha kazi ya utambuzi wa MGT (uainishaji jozi wa maandishi kuwa yameandikwa na binadamu au yametengenezwa na mashine). Michango yetu mikuu ni:

(1) Tunatathmini ujumlishaji wa lugha mtambuka wa vigunduzi vilivyoboreshwa vilivyofunzwa katika mazingira ya lugha moja dhidi ya ya lugha nyingi. Kwa usahihi zaidi, tunatathmini jinsi mbinu za utambuzi zilizoboreshwa kwa lugha maalum (ya lugha moja) au kwa seti ya lugha za mafunzo (ya lugha nyingi) zinavyojumlisha kwa lugha ambazo hazijaonekana. Tunaona ushawishi mkubwa wa familia ya lugha na hati kwenye ujumlishaji na manufaa ya wazi ya uboreshaji wa lugha nyingi.

(2) Tunatoa kigezo cha kwanza cha kina cha lugha nyingi cha aina mbalimbali za mbinu za utambuzi za kisasa (SOTA), tukilinganisha utendaji wa vigunduzi vilivyoboreshwa na uwezo wao wa kujumlisha kwa LLM ambazo hazijaonekana na utendaji wa vigunduzi vya takwimu vya zero-shot, kama vile DetectGPT (Mitchell et al., 2023) au mbinu za sanduku-jeusi, kama vile GPTZero.

(3) Hatimaye, tunatangaza seti ya data ya kipimo mpya MULTITuDE inayojumuisha maandishi 74,081 (7,992 yaliyoandikwa na binadamu na 66,089 yaliyotengenezwa na mashine) katika lugha 11 (Kiingereza, Kihispania, Kirusi, Kireno, Kikatalani, Kijerumani, Kiholanzi, Kiucreini, Kicheki, Kiarabu, na Kichina). Lugha zilizochaguliwa zinajumuisha hati 4 tofauti na familia 5 za lugha (angalia Kielelezo 1 kwa usambazaji wake wa kijiografia). Maandishi yaliyojumuishwa yaliyozalishwa na mashine yalizalishwa na LLM 8 za SOTA za lugha nyingi, ambazo ni GPT-3, ChatGPT, GPT-4, LLaMA-65B, Alpaca-LoRa-30B, Vicuna-13B, OPT-66B na OPT-IML-Max-1.3B zinazojumuisha ukubwa mbalimbali wa modeli, usanifu, na njia za mafunzo ya awali.

## 2 Kazi Zinazohusiana

Modeli Kubwa za Lugha (LLMs). Hizo ni modeli za lugha zenye idadi isiyo na kifani ya vigezo vilivyofunzwa kwa kiasi kikubwa cha data, zikijumuisha modeli kama vile ChatGPT inayoendeshwa na GPT-3.5 au GPT-4 (OpenAI, 2023), OPT (Zhang et al., 2022), LLaMA (Touvron et al., 2023a), PaLM (Narang na Chowdhery, 2022), LaMDA (Collins na Ghahramani, 2021), BLOOM (Scao et al., 2022), Vicuna (Chiang et al., 2023), Alpaca (Taori et al., 2023), n.k. Kiwango cha LLMs kimesababisha uwezo wa kujitokeza, unaoonekana tu kwa modeli hizi, na utatuzi wa kazi kadhaa zisizo za kawaida za NLG na NLI (Makisio ya Lugha Asili). Miongoni mwa mambo ya kuvutia zaidi ni uwezo wa kuzalisha maandishi yanayofanana na ya binadamu na yenye kuonekana halisi, karibu yasiyoweza kutofautishwa na maandishi yaliyoandikwa na binadamu. Kinachovutia vilevile ni uwezo wa kuzalisha maandishi thabiti katika lugha nyingine isipokuwa Kiingereza (Scao et al., 2022) kwani LLMs mara nyingi hufunzwa kwa lugha zaidi ya 50. Kwa sababu ya uwezo huu, LLM zinaweza kutumiwa vibaya, kwa mfano kuzalisha taarifa potofu (Shevlane et al., 2023). Ili kukabiliana na matumizi mabaya ya LLM, vigezo na vigunduzi vya maandishi yaliyozalishwa vinahitajika.

Seti za data. Tangu modeli za lugha zalishaji zenye msingi wa transfoma zilipoenea kila mahali mwaka 2018, watafiti wametoa seti za data kushughulikia tatizo jipya la utambuzi wa maandishi yaliyozalishwa na mashine. Seti za data maarufu zaidi ni maandishi yaliyozalishwa na GPT-2 (Radford et al., 2019) na GROVER (Zellers et al., 2019). Hata hivyo, kadri Modeli za Lugha (LM) zaidi zilivyotumika, hitaji la seti za data zaidi kutoka kwa LM tofauti liliibuka. Kwa hiyo Uchendu et al. (2020) walitoa seti ya data ya kwanza ya jenereta nyingi (LM 8) katika kikoa cha habari na Uchendu et al. (2021) walitoa seti ya data ya kwanza ya kiwango cha kurejelea (LM 19) na mazingira ya utambuzi wa maandishi yaliyozalishwa na mashine. Baadaye, watafiti walitoa seti za data kwa vikoa tofauti - makala za kitaaluma (Liyanage et al., 2022; Rosati, 2022), Habari, machapisho ya Reddit & Mapishi (Cutler et al., 2021), mapitio ya Amazon (Adelani et al., 2020), makala ya habari ya modi nyingi (yaani, picha & maandishi) (Tan et al., 2020), Twiti (Fagni et al., 2021), makala za COVID-19 (Pagnoni et al., 2022), maandishi ghushikina porini (Pu et al., 2022a), uchezaji michezo wa utambuzi wa MGT (Dugan et al., 2022), insha (Liu et al., 2023), uzalishaji wa vidokezi (Anand et al., 2023; Peng et al., 2023), na data ya jenereta nyingi (LLM 27) ya vikoa vingi (yaani, habari, hadithi, swali, hoja, kisayansi, n.k.) (Li et al., 2023).

p03-01.png

Kielelezo 2: Mfumo wa uzalishaji wa MULTITuDE.

Hata hivyo, idadi kubwa ya seti hizi za data ziko katika Kiingereza. Watafiti wachache walitoa seti za data zisizo za Kiingereza katika Kirusi (Shamardina et al., 2022), Kichina (Pu et al., 2022b), lugha za Iberia (Sarvazyan et al., 2023), na M4 ambayo ina lugha za Kirusi, Kichina, Kiurdu, Kiindonesia, na Kiarabu (Wang et al., 2023). Kwa kuzingatia ongezeko la idadi ya LLM za lugha nyingi, tunazalisha seti kubwa zaidi ya data ya lugha nyingi kwa ajili ya utambuzi wa maandishi yaliyotengenezwa na mashine yenye lugha 11.

Mbinu za Utambuzi. Kazi za awali zimeonyesha kuwa binadamu tayari hawana uwezo wa kutofautisha kwa uaminifu maandishi yaliyotengenezwa na mashine na yale yaliyoandikwa na binadamu, kwa usahihi ambao ni juu kidogo kuliko kubahatisha kwa nasibu (Uchendu et al., 2021) na hata kugundua MGTs kuwa na uaminifu zaidi (Zellers et al., 2019). Hivyo, watafiti wamependekeza aina mbalimbali za mbinu za kiotomatiki za utambuzi wa MGT. Hizi zinajumuisha mbinu za kistilometriki, za kujifunza kwa kina, za kitakwimu, na mbinu mseto (yaani, mkusanyiko wa angalau mbinu 2) (Uchendu et al., 2023a).

Kwa vigunduzi vya kistilometriki, watafiti walitumia vipengele vya kiisimu kunasa mitindo ya kipekee ya uandishi ya waandishi wa mashine na binadamu (Uchendu et al., 2020; Fröhling na Zubiaga, 2021; Kumarage et al., 2023). Kutokana na gharama ya kikokotozi ya kutoa vipengele vya kiisimu, watafiti walipendekeza kigunduzi chenye msingi wa kujifunza kwa kina kinachohusisha BERT iliyorekebishwa kwa kazi maalum na vibadala vingine vya BERT (Zellers et al., 2019; Uchendu et al., 2021; Bakhtin et al., 2019; Liyanage et al., 2022; Rosati, 2022). Hata hivyo, modeli za kujifunza kwa kina zina vikwazo vichache: (1) zinashambuliwa kwa urahisi na misukosuko ya kiuhasama (Gagiano et al., 2021; Crothers et al., 2022b; Wolff na Wolff, 2020) na (2) zinahitaji data nyingi zilizo na lebo ili kufanya kazi vizuri. Hivyo, watafiti walipendekeza mbinu zenye msingi wa takwimu ambazo ni thabiti dhidi ya misukosuko ya kiuhasama na hazina msimamizi, zikihitaji data ndogo (Gehrmann et al., 2019; Mitchell et al., 2023; Gallé et al., 2021; Su et al., 2023). Hata hivyo, ingawa vigunduzi hivi vyenye msingi wa takwimu ni thabiti zaidi dhidi ya misukosuko kuliko mbinu zenye msingi wa kujifunza kwa kina, bado havifanyi vizuri kama modeli zenye msingi wa kujifunza kwa kina kwa suala la utendakazi usio na misukosuko. Kwa hiyo, watafiti wanachanganya mbinu zenye msingi wa takwimu na zile za kujifunza kwa kina ili kupata uthabiti dhidi ya uhasama na utendakazi wa juu (Kushnareva et al., 2021; Liu et al., 2022; Uchendu et al., 2023b; Zhong et al., 2020).

## 3 Seti ya Data ya Kigezo

Kwa kuwa seti ya data ya jozi ya binadamu-mashine ya lugha nyingi inayofaa iliyo na maandishi halisi yasiyo ya Kiingereza na maandishi ya mashine yaliyozalishwa na modeli za uzalishaji wa maandishi za SOTA haipatikani, tumekusanya seti mpya ya data, inayoitwa MULTITuDE (seti ya data ya kigezo cha utambuzi wa maandishi ya mashine ya lugha nyingi). Sehemu yake ya binadamu inajumuisha maandishi katika lugha 11 (makala halisi ya habari) kutoka seti ya data ya MassiveSumm (Varab na Schluter, 2021) (angalia Kielelezo 2).

p04-01.png

Jedwali 2: Idadi ya sampuli kwa kila lugha na kwa kila jenereta kwa migawanyo ya mafunzo na majaribio ya seti ya data ya MULTITuDE.

Vichwa vya makala yaliyochaguliwa vimetumika katika maingizo ya modeli 8 za lugha ili kuzalisha maandishi ya mashine yanayolingana. Vichwa viligawanywa katika sehemu ya mafunzo na majaribio ya seti ya data, kuhakikisha maandishi ya mashine na ya binadamu yaliyozalishwa kwa kichwa sawa yanakuwa katika mgawanyiko sawa. Mgawanyiko wa mafunzo unatumika kuboresha vigunduzi kwa njia ya lugha moja (lugha moja ya mafunzo) na pia ya lugha nyingi (lugha nyingi za mafunzo); mgawanyiko wa majaribio wa seti ya data unatumika kwa tathmini ya utendaji wa vigunduzi. Maelezo kuhusu uzalishaji wa maandishi na uchakataji wa awali wa maandishi yote mawili, ya binadamu na yaliyozalishwa, yanaweza kupatikana katika Kiambatisho B.

Uchaguzi wa Lugha. Tumechagua kwa makusudi lugha kuu kutoka familia tatu tofauti za lugha kama lugha zetu za mafunzo - Kiingereza (Kijerumaniki), Kihispania (Kirumi), na Kirusi (Kislavoni). Ili kuona kama ufanano wa kilugha unaathiri uhamishikaji wa ugunduzi, tumechagua lugha mbili za majaribio zinazohusiana kijeni kwa kila mojawapo - Kiholanzi na Kijerumani kwa Kiingereza, Kicheki na Kiukreni kwa Kirusi, Kireno na Kikatalani kwa Kihispania. Juu ya hayo, pia tumetengeneza data ya majaribio kwa lugha zisizohusiana kabisa kiisimu za Kiarabu (Kisemiti) na Kichina cha Mandarin (Sino-Tibet).

Lugha nyingi zinatumia hati ya Kilatini. Kirusi ndilo lugha pekee ya mafunzo inayotumia herufi tofauti - Kyriliki. Tumechagua kwa makusudi Kicheki (Kilatini) na Kiukraini (Kisiriliki) kama majirani zake wa Kislavoni ili kuona jinsi hati inavyoathiri matokeo. Kiarabu na Kichina hutumia hati zake zenyewe. Kwa ujumla, uteuzi wetu wa lugha bado unapendelea lugha za Indo-Ulaya na hati ya Kilatini.

Lugha zilizochaguliwa ni wawakilishi tu ili kuona athari na kujibu maswali yetu ya utafiti, huku tukiepuka upotevu wa rasilimali (kujumuisha lugha zaidi ya inavyohitajika). Kwa kutumia msimbo wa chanzo uliochapishwa, utafiti unaweza kupanuliwa kwa urahisi kwa lugha nyingine.

Maandishi Yaliyozalishwa. Takwimu zilizofupishwa za seti ya data ya MULTITuDE zimetolewa katika Jedwali 2. Seti ya data inajumuisha takriban maandishi 1000 ya binadamu kwa kila lugha ya mafunzo pamoja na MGT zinazolingana kutoka kwa kila modeli ya uzalishaji. Kwa kila lugha ya majaribio, maandishi 300 ya binadamu yenye kiasi sawa cha MGT kwa kila modeli yamejumuishwa.

Uchambuzi wa kiisimu (tazama Kiambatisho B.4) ulithibitisha kwamba modeli zote za uzalishaji wa maandishi zilizotumika zimeweza kuzalisha maandishi katika lugha iliyoombwa katika zaidi ya 95% ya kesi (kulingana na utambuzi wa lugha wa fastText) isipokuwa kwa LLaMA 65B (bado ikifikia zaidi ya 85%), ikishindwa hasa katika maandishi ya Kiarabu na Kichina ambayo haikufunzwa awali. Idadi ya sentensi na maneno ya kipekee kwa kila maandishi inalinganishwa na maandishi ya binadamu na matokeo kutoka kwa majaribio yaliyofuata yanaonyesha kwamba hakuna LLM yoyote iliyozalisha maandishi ambayo ni rahisi sana kugundua. Hata hivyo, baadhi ya vizalia katika maandishi ya mashine vinaweza bado kuwepo, kwa kuwa uchambuzi wa kina kama huo wa maandishi yaliyozalishwa haukufanywa.

## 4 Mbinu za Ugunduzi

Kwa madhumuni ya kigezo hiki, mbinu za utambuzi wa MGT zimegawanywa katika makundi matatu. Kundi la kwanza linajumuisha vigunduzi vya sanduku-jeusi – mbinu za bila mifano zinazopatikana ama kupitia kiolesura cha wavuti au API, zikitoa kiasi kidogo tu au kutotoa taarifa yoyote kuhusu modeli au mbinu msingi inayotumika kwa utambuzi, kwa kawaida hutolewa kama huduma za kibiashara za kulipia. Kundi la pili linajumuisha vigunduzi vya kitakwimu – mbinu za bila mifano, zinazotegemea tofauti za usambazaji kati ya maandishi yanayozalishwa na yale yaliyoandikwa na binadamu. Kundi la tatu linajumuisha vigunduzi vilivyoboreshwa – mbinu zenye msingi wa modeli ya lugha, ambazo zinahitaji uboreshaji wa modeli kwa kazi ya utambuzi wa MGT. Tazama Kiambatisho C kwa orodha kamili na maelezo zaidi kuhusu mbinu za utambuzi zilizotumika katika kigezo.

Vigunduzi vya Sanduku Jeusi. Tunachunguza vigunduzi maarufu vya kibiashara vya sanduku-jeusi, hasa ZeroGPT na GPTZero. Licha ya matumizi yao mapana na uhimili wa lugha zisizo za Kiingereza, kiwango cha ustadi wao bila mifano wa lugha nyingi na kati ya lugha katika kutambua MGT bado hakijulikani. Mbinu za mafunzo, vigezo vya uzani, na data mahususi iliyotumika kwa vigunduzi hivi bado haijafichuliwa. Tuliwasiliana na vigunduzi hivi kupitia API ya kulipia kwa usajili, na hivyo kutuwezesha kutathmini utendaji wao kwenye seti yetu ya data ya lugha nyingi.

Vigunduzi vya Kitakwimu. Tunatathmini seti yetu ya data kwenye vigunduzi vyote vya sasa vya msingi na vya SOTA vinavyotegemea takwimu ambavyo hapo awali vilionyeshwa kufanya vizuri sana kwenye seti za data za Kiingereza (He et al., 2023; Mitchell et al., 2023), huku modeli zote (isipokuwa Entropy) zikifikia utendaji wa zaidi ya 75% - Log-likelihood, Rank, Log-Rank, Entropy, GLTR Test-2, na DetectGPT. Faida kuu ya mbinu hizi ni kwamba hazihitaji mafunzo. Badala yake, zinatumia uwezekano wa kila neno katika kipande cha maandishi ili kutofautisha MGT na maandishi yaliyoandikwa na binadamu. Kwa kawaida, modeli hizi zinazotegemea takwimu hutumia GPT-2 Medium kupata uwezekano wa maneno, hata hivyo, kwa kuwa tunatathmini kwa seti ya data ya lugha nyingi, tunatumia mGPT, modeli ya lugha nyingi inayotegemea GPT. Zaidi ya hayo kwa DetectGPT, modeli ya ziada inatumika kuzalisha misukosuko kwa maandishi asilia, kwa hivyo tunaweka modeli chaguomsingi ya misukosuko - T5 (Raffel et al., 2020).

Vigunduzi Vilivyoboreshwa. Tumechagua modeli 7 za lugha maarufu zaidi za HuggingFace zinazowakilisha SOTA huku tukizingatia wingi wa lugha. Katika majaribio, modeli hizi za kigunduzi zimeboreshwa kwenye kazi ya utambuzi wa MGT, zikichukua mchanganyiko mbalimbali wa lugha chanzo na matokeo ya modeli za uzalishaji wa maandishi zilizomo kwenye seti ya data ya MULTITuDE. Kwa kila moja ya lugha tatu za mafunzo kivyake (Kiingereza, Kihispania, Kirusi), kwa lugha zote za mafunzo zikiwa zimeunganishwa, na kwa lugha ya Kiingereza ikiwa na sampuli za mafunzo mara 3 zaidi, tumeboresha modeli hizi za kigunduzi kwa kila jenereta kivyake na kwa data ya jenereta zote ikiwa imeunganishwa. Ilisababisha matoleo 45 yaliyoboreshwa ya kila modeli ya kigunduzi, na kusababisha jumla ya mbinu 315 za utambuzi zilizoboreshwa. Maelezo kuhusu mchakato wa uboreshaji yanaweza kupatikana katika Kiambatisho D.

## 5 Majaribio na Matokeo

Tunatathmini vipengele mbalimbali vya uwezo wa lugha nyingi wa mbinu zilizopo za SOTA za utambuzi wa MGT. Hasa, tunazingatia uwezo wa utambuzi katika lugha ya Kiingereza na lugha zisizo za Kiingereza. Hata hivyo, tunachambua pia mahusiano kati ya lugha na uwezo wa kujumlisha wa vigunduzi vilivyofanyiwa mafunzo maalum kwa lugha mahususi na data mahususi ya jenereta ya MGT.

Kwanza, katika Jedwali la 3, tunatoa ulinganisho wa utendaji wa vigunduzi uliotathminiwa kwenye data nzima ya majaribio ya kigezo cha MULTITuDE ya lugha nyingi iliyoundwa (yaani, data iliyosawazishwa katika lugha 11).

Kuna mbinu 315 za ugunduzi zilizofanyiwa mafunzo maalum, jambo ambalo haliwezekani kuonyeshwa katika jedwali moja. Kwa uwazi, jedwali lina mbinu zote za kisanduku cheusi na za kitakwimu zilizotathminiwa, lakini linajumuisha tu toleo lenye utendaji bora zaidi la kila modeli msingi ya mbinu zilizofanyiwa mafunzo maalum (yaani, toleo moja tu la XLM-RoBERTa lililofanyiwa mafunzo maalum limetolewa likiwa na taarifa kuhusu lugha na data ya jenereta ya LLM iliyotumika kwa mafunzo). Tathmini ya utendaji ya matoleo yote inaweza kupatikana katika hazina ya GitHub inayohusika. Matokeo yamepangwa kulingana na wastani wa jumla wa alama ya F1 iliyopatikana (kwa kuwa data ya majaribio haina usawa mkubwa kuhusiana na aina za mashine dhidi ya binadamu). Kipimo hiki kinatumika katika majaribio yote ikiwa haijaelezwa vinginevyo. Katika jedwali, tunaonyesha pia vipimo vingine vya kawaida vya utendaji, kama vile wastani wenye uzani wa alama ya F1, Ushabaha, Kumbuko Tambuzi, Usahihi, na FPR (kiwango cha chanya hadaifu) pamoja na FNR (kiwango cha hasi hadaifu). Vipimo hivi vinakokotolewa kwa kuzingatia kizingiti chaguomsingi cha uainishaji cha 0.5. Kizingiti kama hicho kinaweza kusahihishwa kwa kuzingatia vipengele mbalimbali (kama vile kupunguza FPR au kuongeza Kumbuko tambuzi). Kwa hivyo, tunaonyesha pia AUC ROC (eneo chini ya mkunjo wa sifa za mpokeaji wa uendeshaji), ambayo ni kipimo kisichotegemea kizingiti kinachokokotolewa kwa kuzingatia uwezekano wa utabiri badala ya utabiri wenyewe. Kwa bahati mbaya, kutokana na kukosekana kwa uwezekano wa utabiri, inapatikana tu kwa mbinu zilizoboreshwa katika matokeo yetu. Ni lazima izingatiwe kwamba hata wakati wa kutumia vizingiti bora vinavyoongeza kiwango cha chanya halisi na kupunguza kiwango cha chanya hadaifu, hitimisho muhimu zilizoripotiwa katika makala hii zinadumu. Tunatumia kizingiti chaguomsingi kilichotajwa pia wakati wa kuripoti matokeo katika sehemu iliyobaki ya makala hii.

Kulingana na matokeo, tunaweza kuona wazi kwamba mbinu zilizoboreshwa zinafanya vizuri zaidi kuliko nyingine, wakati wa kutumia data zoezi kutoka LLM zote na lugha zote za mafunzo (isipokuwa matukio mawili ambapo uboreshaji kwa lugha moja ulifanya vizuri zaidi). Tunaweza pia kugundua kwamba mbinu za zero-shot haziwezi kutofautisha wazi kati ya maandishi ya binadamu na mashine yanayozalishwa na LLM mpya zaidi. Hata hivyo, hili linatathminiwa kwenye data ya lugha zote za majaribio zikiwa zimeunganishwa; matokeo yanaweza kutofautiana baina ya lugha. Katika vifungu vidogo vifuatavyo, kwa hivyo tunaripoti matokeo kwa kila lugha ya majaribio.

p06-01.png

Jedwali 3: Utendaji wa jumla wa mbinu za utambuzi kwenye mgawanyo mzima wa majaribio (lugha zote) wa kigezo cha MULTITuDE. Alama * inaashiria vitambuzi vyenye uwezo wa kushughulikia maandishi ya lugha nyingi. Herufi "B", "S" na "F" zinaashiria kategoria ya kitambuzi kama kisanduku-cheusi, kitakwimu na kilichoboreshwa mtawalia. Kutokana na ukomo wa nafasi, tunaripoti tu toleo lenye utendaji bora zaidi la kila modeli msingi katika kesi ya vitambuzi vilivyoboreshwa.

## 5.1 Mpangilio wa Zero-Shot

Tunalenga kujibu swali lifuatalo la utafiti: Je, vitambuzi vya zero-shot (kitakwimu na kisanduku-cheusi) vina uwezo gani wa kutambua MGT katika lugha nyingi? Lengo ni kuona jinsi vitambuzi hivi vinavyoweza kutambua maandishi ya mashine yanayozalishwa na LLM mpya zaidi na kama vitambuzi hivi vinaweza kutambua MGT katika lugha zisizo za Kiingereza.

Ili kujibu swali hili, tunaendesha vitambuzi hivi kwenye mgawanyo wa majaribio wa seti ya data ya MULTITuDE na kuchambua utendaji wake kwa kila lugha.

(1) Vitambuzi vya kitakwimu haviwezi kukabiliana na data ya lugha nyingi. Kutoka Jedwali la 3, tunaona kwamba modeli hizi zinafikia takriban asilimia 47 ya alama ya F1. Hii inapendekeza kwamba modeli hizi zenye msingi wa takwimu haziwezi kufanya vizuri chini ya kikwazo hiki cha lugha nyingi. Pia, tunaona kwamba Rank, Entropy, na DetectGPT zinafikia utendaji sawa. Hii ni kwa sababu modeli zote 3 zinatabiri darasa moja tu, darasa la mashine. Utekelezaji wa MGTBench wa mbinu hizi, uliotumika katika majaribio yetu, unatumia kiainishaji cha Logistic Regression kwa utabiri wa namna mbili kwa vigezo chaguomsingi. Kwa mbinu yenye msingi wa Entropy, tumetumia pia kiainishaji cha Random Forest chenye vigezo vya juu vilivyoboreshwa kwa kutumia Randomized Grid Search na uthibitishaji wa mikunjo 5 na marudio 1k (maelezo kuhusu vigezo vya juu vilivyoboreshwa yanaweza kupatikana katika Kiambatisho D.), na kufikia utendaji wa juu kidogo. Kwa kudhihirika, tunaweza kuona kwamba modeli kama hiyo inatabiri pia darasa la binadamu, ingawa kwa kiwango kidogo, ikimaanisha kwamba mbinu hiyo inafanya kazi kweli. Hatimaye, utendaji duni wa modeli hizi za takwimu zilizokuwa na utendaji wa juu hapo awali unapendekeza ugumu wa kutathmini kwenye seti ya data ya lugha nyingi.

(2) Uhamishaji kwa lugha zisizo za Kiingereza hauwezi kutathminiwa kwa usahihi. Hii inatokana na utendaji duni wa jumla (kwa mfano, kutabiri darasa moja tu) wa vigunduzi vya kitakwimu na vya kisanduku cheusi (hata kwa Kiingereza, kama ilivyotajwa hapo awali). Matokeo ya kila lugha yanaonyesha kwamba vigunduzi vya kisanduku cheusi vilizidi vigunduzi vya kitakwimu kwenye data ya Kiingereza, lakini utendaji wao kwenye lugha nyingine ni sawa au hata mbaya zaidi (tazama Jedwali 10 katika Kiambatisho E).

## 5.2 Ujumlishaji wa Lugha Moja

Katika jaribio hili, tunalenga kujibu swali lifuatalo la utafiti: Je, vigunduzi vilivyorekebishwa vizuri katika mazingira ya lugha moja vinajumlisha kwa lugha nyingine? Maana yake, kwa mfano, je, kigunduzi kilichorekebishwa vizuri kwenye data ya Kiingereza pekee kitafanya vizuri kwenye Kihispania? Je, kuna uhusiano kati ya jinsi lugha zilivyo karibu na jinsi vigunduzi vinavyojumlisha vizuri?

Ili kujibu swali hili, tunatumia matoleo mbalimbali ya vigunduzi, yaliyorekebishwa vizuri kwenye data ya lugha binafsi. Ili kuonyesha vizuri zaidi utegemezi wa lugha, tunafanya jaribio hili kwa kila data ya jenereta kivyake. Kwa mfano, modeli ya XLM-RoBERTa inaboreshwa kwa data ya mashine ya GPT-4 (pamoja na data ya binadamu) kutoka mgawanyo wa mafunzo kwa Kiingereza, na kutathminiwa kwa data ya mashine ya GPT-4 (pamoja na data ya binadamu) kutoka mgawanyo wa majaribio kwa lugha zote tofauti (Kiingereza, Kihispania, n.k.).

p07-01.png

Jedwali la 4: Utendaji kwa lugha za majaribio kulingana na michanganyiko mbalimbali ya lugha za mafunzo. Linaonyesha wastani wa vigunduzi vyote vilivyofunzwa vyenye modeli msingi za lugha nyingi pamoja na mipaka ya makosa ya muda wa kujiamini wa 95%. Alama iliyoripotiwa ni wastani wa jumla wa alama ya F1.

Jedwali la 4 linaonyesha utendaji uliojumlishwa katika jenereta zote na vigunduzi vyote vya lugha nyingi (yaani, vigunduzi vyenye LM msingi ya lugha nyingi). Tunatumia vigunduzi vya lugha nyingi pekee hapa kwa sababu vina utendaji bora zaidi, kwani uwezo wa ujumlishaji kati ya lugha wa modeli za Kiingereza pekee ni duni (tazama Jedwali la 3). Kwa kila lugha ya majaribio, tunajaribu kama tofauti kati ya lugha za mafunzo zilizoonekana katika Jedwali la 4 ni muhimu kitakwimu. Ili kufanya hivyo, tunafanya majaribio ya ANOVA ya vipimo vinavyorudiwa kwa kila lugha ya majaribio: tunatumia alama ya jumla ya F1 kwa lugha fulani ya majaribio kama kigezo tegemezi, michanganyiko ya vigunduzi na jenereta za maandishi kama "wahusika" na lugha ya mafunzo kama kigezo huru cha ndani ya wahusika. Kwa lugha zote 11 za majaribio, tofauti zilizoonekana ni muhimu kitakwimu (p < 0.05). Tunaendelea kufanya majaribio ya baada ya hapo ya kulinganisha jozi kati ya jozi za lugha za mafunzo kwa kila lugha ya majaribio kwa uchambuzi wa kina zaidi. Pia tunaonyesha jinsi utendaji wa lugha binafsi unavyohusiana katika Jedwali 5. Kwa ukamilifu, pia tunatoa matokeo kamili katika Nyongeza E katika Jedwali 11–13 kwa lugha ya mafunzo ya Kiingereza, Kihispania na Kirusi mtawalia.

Kuna uchunguzi kadhaa unaoweza kufanywa kulingana na matokeo yetu. (1) Matokeo yanathibitisha kwamba vigunduzi vilivyofanywa kufaa kwa lugha moja vinaweza kujumlisha kwa lugha nyingine, ingawa kukiwa na upungufu fulani wa utendaji. Kuna tofauti kubwa za utendaji zilizopatikana kwa lugha binafsi za majaribio (kuanzia 0.54 hadi 0.96).

(2) Ufanano wa kiisimu una umuhimu. Matokeo yanaonyesha kuwa ufanano kati ya lugha unacheza jukumu katika jinsi zinavyojumlisha kati ya kila moja. Kihispania kinatawala Kikatalani na Kireno, vivyo hivyo Kirusi hufanya kazi vizuri sana kwa Kiukraini. Uhusiano pia unaonyesha wazi kwamba utendaji wa lugha zinazofanana unahusiana. Kicheki ndicho kipekee kutoka kwenye mwelekeo huu, lakini inaweza kusababishwa na ukweli kwamba ni ya Kislavoni (inafanana zaidi na Kirusi), lakini pia hutumia hati ya Kilatini (na kuifanya ifanane zaidi na lugha nyingine za Kihindi-Kiulaya zinazotumia Kilatini).

(3) Kiingereza ni lugha ya kipekee. Kwa ujumla ina uhusiano mdogo (lakini muhimu kitakwimu) na lugha nyingine zinazohusiana na ndiyo lugha pekee yenye uhusiano hasi na lugha nyingine yoyote. Inashindwa na Kihispania katika hali nyingi, hata kwa lugha kutoka familia yake ya lugha; tofauti zilizozingatiwa katika utendaji kati ya kutumia Kihispania au Kiingereza kama lugha ya mafunzo ni muhimu kitakwimu kwa Kijerumani na Kiholanzi. Wakati huo huo, vigunduzi vilivyofunzwa kwa lugha nyingine za mafunzo (Kihispania na Kirusi) vina utendaji dhaifu usio wa kawaida kwa Kiingereza. Tunadhania kwamba hii inasababishwa na ukweli kwamba Kiingereza mara nyingi ndiyo lugha ya kawaida zaidi katika data ya mafunzo ya awali kwa jenereta na vigunduzi, jambo ambalo linaweza kusababisha tabia tofauti (kuhusu uwezo kati ya lugha) kwa lugha hii mahususi (kwa mfano, perplexity inaweza kuwa chini).

(4) Lugha zenye herufi zisizo za Kilatini zina uhusiano. Ingawa Kirusi hakihusiani kabisa na Kiarabu au Kichina, kina utendaji bora kama lugha ya mafunzo (ingawa tofauti za utendaji wakati wa kutumia Kirusi au Kihispania kama lugha ya mafunzo si muhimu kitakwimu). Lugha zenye hati zisizo za Kilatini zinaonekana kuhusiana vizuri zenyewe kwa zenyewe. Hii inaweza kuashiria kuwa modeli zina tabia tofauti kwa hati ya Kilatini (ambayo, tena, ndiyo iliyoenea zaidi) kuliko kwa hati nyingine.

p08-01.png

Jedwali la 5: Uhusiano kati ya utendaji wa wastani wa alama ya F1 ya lugha za majaribio uliokokotolewa kulingana na matokeo kutoka kwa vigunduzi vya lugha nyingi (yaani, vyenye LM msingi ya lugha nyingi). Matokeo ambayo si muhimu kitakwimu yametiwa alama kwa (n.s.).

## 5.3 Ujumlishaji wa Lugha Nyingi

Katika jaribio hili, tunalenga kujibu swali lifuatalo la utafiti: Je, vigunduzi vilivyorekebishwa kwa undani katika mazingira ya lugha nyingi vinajumlisha vizuri zaidi kwa lugha ambazo hazijaonekana kuliko vile vilivyorekebishwa kwa undani kwa lugha moja? Lengo ni kuona kama ni faida kufunza vigunduzi kwenye data ya lugha nyingi badala ya data ya lugha moja kuhusiana na uwezo wa kuhamishika kwa lugha nyingine.

Kwa madhumuni ya jaribio hili, tunaboresha vigunduzi kwa kutumia sampuli za mafunzo za lugha zote tatu kwa pamoja. Seti ya mafunzo ina MGT 1k na maandishi ya binadamu 1k kwa kila lugha ya mafunzo (seti hii ya mafunzo inatajwa kama yote katika matokeo). Tathmini pia inafanywa kwa kila LLM kivyake. Ili kuona kama utendakazi hautegemei kabisa idadi kubwa ya sampuli za mafunzo, tunaboresha pia vigunduzi kwa kiasi kulinganishika cha data ya Kiingereza pekee, yaani, takriban sampuli za mafunzo 6k pia (seti hii ya mafunzo inatajwa kama en3). Matokeo ya wastani hutolewa katika mistari miwili ya chini ya Jedwali 4, sawa na majaribio ya awali. Kwa ukamilifu, matokeo kamili ya kila kigunduzi kwa kila data iliyozalishwa na LLM yametolewa katika Kiambatisho E katika Jedwali 14 na 15.

Vigunduzi vilivyoboreshwa kwa lugha nyingi vinafanya vizuri zaidi kwenye lugha zisizoonekana kuliko vile vilivyoboreshwa kwa lugha moja. Tofauti zilizozingatiwa katika utendakazi kati ya kutumia lugha zote tatu za mafunzo (yote) na mipangilio mingine yote ya mafunzo ni muhimu kitakwimu kwa upande wa Kicheki, Kijerumani, Kiholanzi na Kireno. Kwa lugha nyingine zote za majaribio, vigunduzi vilivyorekebishwa kwa lugha nyingi pia vinafanya vizuri zaidi (isipokuwa kwa lugha ya Kiukreni pekee ambapo vigunduzi vilivyofunzwa kwa Kirusi vinafanya vizuri kidogo kuliko vile vilivyofunzwa kwa zote), lakini tofauti na vigunduzi bora vilivyorekebishwa kwa lugha moja si muhimu kitakwimu. Sababu ya utendaji bora wa vigunduzi vilivyorekebishwa kwa lugha nyingi inaweza kuwa idadi kubwa ya sampuli za mafunzo. Kwa hakika, tunapoangalia matokeo ya vigunduzi vilivyorekebishwa kwa seti ya mafunzo ya en3, vinafikia utendaji bora kidogo (lakini mara nyingi si muhimu kitakwimu) katika takriban visa vyote ikilinganishwa na vigunduzi asili vya Kiingereza vilivyorekebishwa (vinafanya karibu sawa na vigunduzi vilivyorekebishwa kwa lugha nyingi kwenye Kiingereza). Hata hivyo, ujumlishaji kwa lugha nyingine bado ni bora zaidi kwa kiasi kikubwa katika vigunduzi vilivyorekebishwa kwa lugha nyingi (en3 ikiwa na kiwango cha chini cha 0.56 kwa Kiarabu dhidi ya zote ikiwa na kiwango cha chini cha 0.77 kwa Kichina). Hivyo, kuhusu uhamishikaji kwa lugha nyingine, vigunduzi vilivyorekebishwa kwa namna ya lugha nyingi vinaonekana kuwa na nguvu zaidi (kwa vigunduzi vilivyo na modeli msingi za lugha nyingi na pia kwa vile vilivyo na modeli msingi za lugha moja; tazama Kiambatisho E kwa ajili ya vile vya pili).

## 5.4 Ujumlishaji wa Jenereta Mtambuka

Pia tunalenga kujibu swali la utafiti: Je, vigunduzi vilivyorekebishwa vilivyofunzwa kwa data kutoka LLM moja vinafanyaje katika kugundua MGT na LLM tofauti? Sambamba na tathmini kati ya lugha katika Sehemu ya 5.2, lengo la jaribio hili ni kuchunguza ujumlishaji mtambuka kati ya LLM tofauti kwa kila kigunduzi binafsi kilichorekebishwa kwa data kutoka LLM moja.

Jedwali 6 linaonyesha uwiano katika utendaji wa kila LLM binafsi. Matokeo ya kina (yaani, alama zote za F1 jumla, wastani, na mkengeuko wa kawaida zikitengwa kwa kila lugha) yametolewa katika Kiambatisho E kwenye Majedwali 16–20.

Ufanano wa LLM una umuhimu. Tunabaini vikundi viwili tofauti, navyo ni, Kundi 1: text-davinci-003, gpt-3.5-turbo, gpt-4, alpaca-lora-30b, na vicuna-13b, na Kundi 2: llama-65b, opt-66b, na opt-iml-max-1.3b. Makundi haya yana uhusiano chanya na hasi kati yao. Kundi 1 linajumuisha hasa modeli zilizotengenezwa na OpenAI kama vile text-davinci-003, gpt-3.5-turbo, na gpt-4. Alpaca ni modeli iliyorekebishwa kwa kina kutoka kwa modeli ya LLaMA 7B kwenye maonyesho ya kufuata maagizo 52K yaliyotengenezwa kutoka text-davinci-003 (Taori et al., 2023), wakati Vicuna pia inarekebishwa kwa kina na mazungumzo 70K ya ChatGPT yaliyoshirikiwa na watumiaji na inafikia ubora wa 92% wa ChatGPT (yaani, gpt-3.5-turbo) (Chiang et al., 2023). Kwa hivyo, tunazichukulia hizi kama modeli zenye msingi wa OpenAI. Kwa upande mwingine, Kundi la 2 linajumuisha modeli zilizotengenezwa na kutolewa na Meta AI, hivyo kutambuliwa kama modeli zenye msingi wa Meta. Usanifu wa LLM ndani ya kila kundi unafanana, jambo ambalo linaweza kusababisha utendaji ulioboreshwa unaofanana kwenye seti ya data na jambo hili lililozingatiwa.

p09-01.png

Jedwali 6: Uhusiano kati ya utendaji wa wastani wa alama ya F1 ya jenereta mtambuka. Matokeo yote yaliyowasilishwa ni muhimu kitakwimu.

## 6 Mjadala

Vigunduzi vilivyoboreshwa kwa lugha nyingi hufanya kazi vizuri zaidi. Uboreshaji wa LM za lugha nyingi ni njia bora zaidi kulingana na matokeo yetu, ikizishinda LM za Kiingereza na mbinu za kitakwimu. Zina uwezo bora wa kujumlisha kwa lugha nyingine zisizoonekana ambao haujafikiwa na mbinu nyingine. Hata hivyo, utendaji wao kwenye seti ya data ya MULTITuDE uko mbali na ukamilifu na modeli bora zaidi (MDeBERTa-v3-base) ilipata alama ya Macro F1 ya 0.85. Kwa hivyo, haziwezi kutumiwa kugundua MGTs kwa uhakika.

Ufanano wa lugha ni muhimu. Matokeo yetu yanaonyesha kuwa ufanano wa kiisimu kati ya lugha huathiri jinsi zinavyojumlisha vizuri kutoka moja hadi nyingine na kiwango cha uwiano wa utendaji kwa lugha hizo. Tipolojia ya lugha, lakini pia hati wanazotumia ni muhimu. Vigunduzi vya MGT vya lugha nyingi vinapaswa kufunzwa na kujaribiwa kwa seti mbalimbali za lugha ili kuhakikisha ujumuishaji wa utendaji wake. Hata hivyo, maendeleo ya kivitendo mara nyingi huzuiwa na ukweli kwamba LM tofauti (zinazotumika kama vizalishaji na vigunduzi) zinasaidia seti tofauti za lugha kwa viwango tofauti, na hivyo kufanya iwe vigumu kuunda suluhisho za modeli moja inayofaa kwa wote.

Kiingereza ni chaguo-msingi lisilofaa. Kama ilivyotajwa hapo awali, utendaji kwenye lugha ya Kiingereza ni wa kipekee na modeli hazijumlishi vizuri kwa lugha nyingine kutoka lugha hii. Kiingereza mara nyingi hutumika kama lugha chaguo-msingi kwa ukweli kwa matumizi mengi ya NLP, ikiwa ni pamoja na kuitumia kama lugha chanzo kwa ujifunzaji wa lugha mtambuka. Hili linapaswa kufikiriwa upya kwa ajili ya utambuzi wa MGT ya lugha nyingi.

## 7 Hitimisho

Katika makala hii, tunatoa kigezo cha kwanza cha kina cha mbinu za utambuzi wa maandishi yaliyotengenezwa na mashine za kisanduku cheusi, za kitakwimu na zilizoboreshwa katika mazingira ya lugha nyingi kwa kutumia seti yetu mpya ya data ya MULTITuDE, inayoshughulikia lugha 11 na LLM 8 za SOTA. Matokeo yetu yanaonyesha kuwa mbinu nyingi za kisanduku cheusi zinazopatikana kwa sasa hazifanyi kazi katika mazingira ya lugha nyingi na kwamba mbinu za kitakwimu ziko nyuma ya zile zilizoboreshwa. Pia tunaonyesha kuwa uboreshaji wa modeli kwa namna ya lugha nyingi (yaani, data ya mafunzo katika lugha nyingi) husababisha utendaji bora wa vigunduzi kwa lugha ambazo hazijaonekana ikilinganishwa na uboreshaji wa lugha moja. Ujumlishaji huo unaathiriwa sana na hati ya lugha pamoja na matawi ya familia ya lugha ya lugha za mafunzo na majaribio. Pia, Kiingereza kinaonekana kuwa chaguo lisilofaa hasa la lugha ya mafunzo ikiwa mtu analenga ujumlishaji wa utambuzi wa maandishi yaliyotengenezwa na mashine kwa lugha zisizo za Kiingereza. Hii inasisitiza zaidi umuhimu wa kuunda vigezo vya lugha nyingi vya utambuzi wa maandishi yaliyotengenezwa na mashine kama vile MULTITuDE. Kama kazi ya baadaye, tunapanga kuipanua kwa seti tofauti zaidi ya lugha (kwa upande wa hati na familia za lugha) na kwa maandishi kutoka nyanja nyingine, hasa mitandao ya kijamii.

## Mapungufu

Uchaguzi wa Lugha. Kazi yetu ina kikwazo cha uteuzi wa mwisho wa lugha 3 za mafunzo na 11 za majaribio. Hili tayari limeturuhusu kugundua kwamba kuna sifa za kiisimu za kuvutia katika mbinu za kigunduzi, lakini kulingana na kazi yetu bado hatuwezi kusema jinsi zingefanya kazi na lugha nyingine zote. Lugha zisizo za Kizungu hasa bado ni eneo lisiloonekana katika tathmini yetu.

Kiasi Kidogo cha Data za Mafunzo. Kikwazo kingine, kinachohusiana kwa karibu na kile kilichotangulia, ni ukweli kwamba kiasi cha data tunachotumia kwa ulinganishaji ni kidogo. Mbali na kutumia lugha tofauti, data zinaweza pia kupanuliwa kwa nyanja tofauti, mitindo ya uandishi, n.k. Kiasi cha data zoezi tunachotumia pia ni kidogo (maelfu kadhaa ya sampuli), na kupanua tu data zilizopo kunaweza pia kuleta maboresho ya ziada.

Uchaguzi Mdogo wa Modeli za Lugha ya Kuzalisha. Mwishowe, tulichagua na kufanyia majaribio modeli 8 za lugha inayotengeneza, ambazo zina uwezo wa kuzalisha maudhui ya lugha nyingi. Ni vigumu kuthibitisha jinsi matokeo yanavyoweza kujumlishwa kwa modeli nyingine zote za lugha ambazo zinatengenezwa au zitatengenezwa siku zijazo kwa kutumia data zoezi tofauti na taratibu tofauti za mazoezi.

## Taarifa ya Maadili

Kama sehemu ya makala hii, tunatanguliza seti ya data ya MULTITuDE inayojumuisha maandishi yaliyoandikwa na binadamu na yale yaliyotengenezwa na mashine. Maandishi yaliyoandikwa na binadamu ni makala ya habari yaliyokusanywa katika seti ya data ya MassiveSumm (Varab na Schluter, 2021). Seti ya data ya MassiveSumm haielezi leseni ambayo chini yake wanachapisha data hiyo kwani toleo lake la umma lina orodha ya URL na kifurushi cha programu kwa ajili ya upakuaji na usindikaji wake. Hivyo, tunaweza kudhani kwamba makala ya habari yanalindwa na hakimiliki, ambayo, hata hivyo, inaruhusu matumizi yake kwa utafiti usio wa kibiashara kama vile kazi yetu. Ingawa LLM nyingi tulizotumia ziliwekwa kwenye majengo yetu, tulitumia pia API ya OpenAI. Kama sehemu ya maingizo, tulikuwa tukituma vichwa vya habari vya makala ya habari kwa API; hata hivyo, hivi havitumiwi na OpenAI kufunza au kuboresha modeli zao (jambo ambalo lingekuwa matumizi ya kibiashara) na huhifadhiwa kwa muda usiozidi siku 30, baada ya hapo hufutwa.

Kuhusu LLM zilizotumika, tulihakikisha pia kufuata masharti yao ya matumizi. Modeli za LLaMA (na vibadala vyake Alpaca na Vicuna) zina leseni ya matumizi yasiyo ya kibiashara pekee. Zaidi ya hayo, matokeo ya huduma za OpenAI hayawezi kutumiwa "kutengeneza modeli zinazoshindana na OpenAI." Kwa kuheshimu vikwazo hivi, tunachapisha seti ya data ya MULTITuDE iliyo na maandishi yaliyoandikwa na binadamu pamoja na maelezo ya asili (chanzo asili) na maandishi yaliyotengenezwa na mashine kwa ajili ya utafiti usio wa kibiashara pekee.

Matumizi Yaliyokusudiwa. Seti ya data iliyokusanywa imekusudiwa kimsingi kutumika kwa utafiti wa utambuzi wa maandishi yaliyotengenezwa na mashine ya lugha nyingi. Tuliitumia kwa uainishaji jozi, lakini inaweza pia kutumika kwa uainishaji wa madarasa mengi (yaani, utambuzi wa mwandishi kama inavyofafanuliwa katika Uchendu et al., 2021, 2023a). Pia tunachapisha msimbo kwa ajili ya uchambuzi na uzalishaji tena wa matokeo yetu ikiwa ni pamoja na mafunzo (uboreshaji) wa mbinu za utambuzi. Hizi pia zimekusudiwa kwa madhumuni ya utafiti pekee. Hazijakusudiwa (katika hali yake ya sasa) kutumika katika utekelezaji halisi ambapo zingekuwa zinaainisha kiotomatiki maandishi kama yaliyoandikwa na binadamu au yaliyozalishwa na mashine.

Njia za Kushindwa. Kama ilivyobainishwa tayari katika vikwazo, vigunduzi vilivyoboreshwa, ingawa vinaonyesha utendaji wa kuahidi katika majaribio yetu, vinaweza kushindwa vinapotumiwa kwa lugha zisizoonekana, maandishi kutoka nyanja tofauti au mitindo ya uandishi. Zaidi ya hayo, vinaweza kushindwa kujumlisha kwa LLM nyingine zisizojulikana, mikakati ya usimbuaji au juhudi za kuficha. Madhara yanayowezekana hayatokani tu na hasi hadaifu (yaani, kushindwa kutambua maandishi yaliyozalishwa na mashine), bali pia (na pengine hata zaidi) kutokana na chanya hadaifu (yaani, kuashiria kwa uwongo maandishi kuwa yamezalishwa na mashine wakati kwa kweli yaliandikwa na binadamu). Inafaa pia kuzingatiwa kuwa kuna matumizi mengi yasiyo mabaya ya maandishi yaliyozalishwa na mashine (kwa mfano, usahihishaji, tafsiri, n.k.), ambayo yanahitaji kuzingatiwa kabla ya matumizi yoyote ya mbinu za utambuzi zilizofunzwa kwenye seti yetu ya data iliyokusanywa kwa madhumuni zaidi ya utafiti.

Upendeleo. Ingawa tulichagua lugha kutoka familia tofauti za lugha na zenye hati tofauti (tazama Sehemu ya 3), seti ya data bado ina upendeleo kuelekea lugha za Indo-Ulaya na hati ya Kilatini. Kwa sababu ya asili ya data zoezi ambayo inajumuisha makala ya habari yaliyoandikwa kwa umbo sanifu la kila lugha iliyojumuishwa, vigunduzi vilivyorekebishwa kwa kina kwenye seti ya data vinaweza kuwa na upendeleo kuhusiana na matumizi ya lahaja, misimu au ubadilishaji msimbo jambo ambalo linaweza kuwadhuru watu kutoka baadhi ya makabila au asili za kijamii.

Uwezekano wa matumizi mabaya. Tunaamini kwamba kuna uwezekano mdogo tu wa matumizi mabaya ya seti yetu ya data. Kwanza, seti ya data imechapishwa kwa madhumuni ya utafiti pekee. Pili, maandishi yaliyozalishwa na mashine, ingawa si halisi na kwa kiasi kikubwa ni ya uongo, hayapaswi kuhusu mada nyeti zozote. Pia, maingizo yaliyotumika kwa LLM yalikuwa ya kuzalisha makala ya habari kutokana na kichwa cha habari; hatukuwaelekeza LLM kuzalisha kwa makusudi taarifa potofu. Kwa hivyo madhara na athari zake zinazowezekana iwapo zitatumika vibaya ni ndogo.

Kukusanya Data kutoka kwa Watumiaji. Mkusanyiko na usindikaji wa seti ya data haukuhusisha wafanyakazi wa umati au wafafanuzi wengine wowote. Hatukusanyi wala kuhifadhi kwa makusudi data yoyote ya kibinafsi kama sehemu ya utafiti huu. Baadhi ya data za kibinafsi (k.m., majina) zinaweza kuzalishwa na LLM, lakini tunaweza kudhani kuwa hawa ni watu mashuhuri ambao wangeweza kuonekana katika data zoezi za LLM.

Madhara Yanayowezekana kwa Makundi ya Watu Walio Hatarini. Kwa kadiri ya ufahamu wetu, seti ya data haishughulikii mada nyeti zaidi ya yale yanayoshughulikiwa kwa kawaida kwenye habari. Kama ilivyobainishwa tayari katika Upendeleo, seti ya data haijumuishi maandishi katika mitindo tofauti ya uandishi, lahaja au misimu ambayo inaweza kutumiwa na makundi yaliyotengwa na vigunduzi vilivyorekebishwa kwenye seti ya data vinaweza hivyo kushindwa katika hali kama hizo.

## Shukrani

Kazi hii iliungwa mkono kwa sehemu na VIGILANT - Vital IntelliGence to Investigate ILlegAl DisiNformaTion, mradi unaofadhiliwa na Umoja wa Ulaya chini ya Horizon Europe, GA No. 101073921, na vera.ai - VERification Assisted by Artificial Intelligence, mradi unaofadhiliwa na Umoja wa Ulaya chini ya Horizon Europe, GA No. 101070093, na kwa tuzo za NSF #1820609, #1934782, #2114824, na #2131144.

## Maelezo

1 Seti ya data inapatikana katika Zenodo baada ya ombi kwa madhumuni ya utafiti tu: https://zenodo.org/records/10013755. Msimbo wa chanzo unapatikana katika: https://github.com/kinit-sk/mgt-detection-benchmark.

2 https://github.com/openai/gpt-2-output-dataset

3 https://github.com/rowanz/grover/tree/master/generation_examples

4 https://www.zerogpt.com

5 https://gptzero.me/

6 https://github.com/xinleihe/MGTBench

7 https://openai.com/policies/api-data-usage-policies

8 https://github.com/facebookresearch/llama/blob/main/MODEL_CARD.md

9 https://openai.com/policies/terms-of-use

10 https://colab.research.google.com/

11 https://github.com/danielvarab/massive-summ

12 https://github.com/facebookresearch/fastText/

13 https://github.com/aboSamoor/polyglot

14 https://huggingface.co/roberta-large-openai-detector

15 https://huggingface.co/gpt2-medium

16 https://huggingface.co/xlm-roberta-large

17 https://huggingface.co/bert-base-multilingual-cased

18 https://huggingface.co/microsoft/mdeberta-v3-base

19 https://huggingface.co/google/electra-large-discriminator

20 https://huggingface.co/ai-forever/mGPT

21 https://huggingface.co/docs/transformers/main_classes/trainer

22 https://github.com/huggingface/transformers

## Marejeo

David Ifeoluwa Adelani, Haotian Mai, Fuming Fang, Huy H Nguyen, Junichi Yamagishi, and Isao Echizen. 2020. Generating sentiment-preserving fake online reviews using neural language models and their human-and machine-based detection. In Advanced Information Networking and Applications: Proceedings of the 34th International Conference on Advanced Information Networking and Applications (AINA-2020), pages 1341–1354. Springer.

Yuvanesh Anand, Zach Nussbaum, Brandon Duderstadt, Benjamin Schmidt, and Andriy Mulyar. 2023. Gpt4all: Training an assistant-style chatbot with large scale data distillation from gpt-3.5-turbo. GitHub.

Anton Bakhtin, Sam Gross, Myle Ott, Yuntian Deng, Marc'Aurelio Ranzato, and Arthur Szlam. 2019. Real or fake? learning to discriminate machine from human generated text. arXiv preprint arXiv:1906.03351.

Sid Black, Stella Biderman, Eric Hallahan, Quentin Anthony, Leo Gao, Laurence Golding, Horace He, Connor Leahy, Kyle McDonell, Jason Phang, et al. 2022. Gpt-neox-20b: An open-source autoregressive language model. Challenges & Perspectives in Creating Large Language Models, page 95.

Ben Buchanan, Andrew Lohn, Micah Musser, and Katerina Sedova. 2021. Truth, Lies, and Automation: How Language Models Could Change Disinformation. Technical report, Center for Security and Emerging Technology.

Yiran Chen, Zhenqiao Song, Xianze Wu, Danqing Wang, Jingjing Xu, Jiaze Chen, Hao Zhou, and Lei Li. 2022. MTG: A benchmark suite for multilingual text generation. In Findings of the Association for Computational Linguistics: NAACL 2022, pages 2508–2527, Seattle, United States. Association for Computational Linguistics.

Wei-Lin Chiang, Zhuohan Li, Zi Lin, Ying Sheng, Zhanghao Wu, Hao Zhang, Lianmin Zheng, Siyuan Zhuang, Yonghao Zhuang, Joseph E. Gonzalez, Ion Stoica, and Eric P. Xing. 2023. Vicuna: An open-source chatbot impressing gpt-4 with 90%* chatgpt quality.

Kevin Clark, Minh-Thang Luong, Quoc V. Le, and Christopher D. Manning. 2020. Electra: Pre-training text encoders as discriminators rather than generators.

Eli Collins and Zoubin Ghahramani. 2021. Lamda: our breakthrough conversation technology. Google AI Blog.

Alexis Conneau, Kartikay Khandelwal, Naman Goyal, Vishrav Chaudhary, Guillaume Wenzek, Francisco Guzmán, Edouard Grave, Myle Ott, Luke Zettlemoyer, and Veselin Stoyanov. 2019. Unsupervised cross-lingual representation learning at scale. CoRR, abs/1911.02116.

Evan Crothers, Nathalie Japkowicz, and Herna Viktor. 2022a. Machine Generated Text: A Comprehensive Survey of Threat Models and Detection Methods. ArXiv:2210.07321 [cs].

Evan Crothers, Nathalie Japkowicz, Herna Viktor, and Paula Branco. 2022b. Adversarial robustness of neural-statistical features in detection of generative transformers. In 2022 International Joint Conference on Neural Networks (IJCNN), pages 1–8. IEEE.

Joseph Cutler, Liam Dugan, Shreya Havaldar, and Adam Stein. 2021. Automatic detection of hybrid human-machine text boundaries.

Jacob Devlin, Ming-Wei Chang, Kenton Lee, and Kristina Toutanova. 2018. BERT: pre-training of deep bidirectional transformers for language understanding. CoRR, abs/1810.04805.

Liam Dugan, Daphne Ippolito, Arun Kirubarajan, Sherry Shi, and Chris Callison-Burch. 2022. Real or fake text?: Investigating human ability to detect boundaries between human-written and machine-generated text. arXiv preprint arXiv:2212.12672.

Tiziano Fagni, Fabrizio Falchi, Margherita Gambini, Antonio Martella, and Maurizio Tesconi. 2021. Tweepfake: About detecting deepfake tweets. Plos one, 16(5):e0251415.

Leon Fröhling and Arkaitz Zubiaga. 2021. Featurebased detection of automated language models: tackling gpt-2, gpt-3 and grover. PeerJ Computer Science, 7:e443.

Rinaldo Gagiano, Maria Myung-Hee Kim, Xiuzhen Jenny Zhang, and Jennifer Biggs. 2021. Robustness analysis of grover for machine-generated news detection. In Proceedings of the The 19th Annual Workshop of the Australasian Language Technology Association, pages 119–127.

Matthias Gallé, Jos Rozen, Germán Kruszewski, and Hady Elsahar. 2021. Unsupervised and distributional detection of machine-generated text. arXiv preprint arXiv:2111.02878.

Leo Gao, Stella Biderman, Sid Black, Laurence Golding, Travis Hoppe, Charles Foster, Jason Phang, Horace He, Anish Thite, Noa Nabeshima, et al. 2020. The pile: An 800gb dataset of diverse text for language modeling. arXiv preprint arXiv:2101.00027.

Sebastian Gehrmann, Hendrik Strobelt, and Alexander M Rush. 2019. Gltr: Statistical detection and visualization of generated text. In Proceedings of the 57th Annual Meeting of the Association for Computational Linguistics: System Demonstrations, pages 111–116.

Josh A. Goldstein, Girish Sastry, Micah Musser, Renee DiResta, Matthew Gentzel, and Katerina Sedova. 2023. Generative Language Models and Automated Influence Operations: Emerging Threats and Potential Mitigations. ArXiv:2301.04246 [cs].

Pengcheng He, Jianfeng Gao, and Weizhu Chen. 2021a. Debertav3: Improving deberta using electra-style pre-training with gradient-disentangled embedding sharing.

Pengcheng He, Xiaodong Liu, Jianfeng Gao, and Weizhu Chen. 2021b. Deberta: Decoding-enhanced bert with disentangled attention. In International Conference on Learning Representations.

Xinlei He, Xinyue Shen, Zeyuan Chen, Michael Backes, and Yang Zhang. 2023. Mgtbench: Benchmarking machine-generated text detection. arXiv preprint arXiv:2303.14822.

Ganesh Jawahar, Muhammad Abdul-Mageed, and Laks Lakshmanan, V.S. 2020. Automatic detection of machine generated text: A critical survey. In Proceedings of the 28th International Conference on Computational Linguistics, pages 2296–2309, Barcelona, Spain (Online). International Committee on Computational Linguistics.

Armand Joulin, Edouard Grave, Piotr Bojanowski, and Tomas Mikolov. 2017. Bag of tricks for efficient text classification. In Proceedings of the 15th Conference of the European Chapter of the Association for Computational Linguistics: Volume 2, Short Papers, pages 427–431. Association for Computational Linguistics.

Tharindu Kumarage, Joshua Garland, Amrita Bhattacharjee, Kirill Trapeznikov, Scott Ruston, and Huan Liu. 2023. Stylometric detection of ai-generated text in twitter timelines. arXiv preprint arXiv:2303.03697.

Laida Kushnareva, Daniil Cherniavskii, Vladislav Mikhailov, Ekaterina Artemova, Serguei Barannikov, Alexander Bernstein, Irina Piontkovskaya, Dmitri Piontkovski, and Evgeny Burnaev. 2021. Artificial text detection via examining the topology of attention maps. In Proceedings of the 2021 Conference on Empirical Methods in Natural Language Processing, pages 635–649.

Yafu Li, Qintong Li, Leyang Cui, Wei Bi, Longyue Wang, Linyi Yang, Shuming Shi, and Yue Zhang. 2023. Deepfake text detection in the wild. arXiv preprint arXiv:2305.13242.

Xiaoming Liu, Zhaohan Zhang, Yichen Wang, Yu Lan, and Chao Shen. 2022. Coco: Coherence-enhanced machine-generated text detection under data limitation with contrastive learning. arXiv preprint arXiv:2212.10341.

Yikang Liu, Ziyin Zhang, Wanyang Zhang, Shisen Yue, Xiaojing Zhao, Xinyuan Cheng, Yiwen Zhang, and Hai Hu. 2023. Argugpt: evaluating, understanding and identifying argumentative essays generated by gpt models. arXiv preprint arXiv:2304.07666.

Vijini Liyanage, Davide Buscaldi, and Adeline Nazarenko. 2022. A benchmark corpus for the detection of automatically generated text in academic publications. In Proceedings of the Thirteenth Language Resources and Evaluation Conference, pages 4692–4700, Marseille, France. European Language Resources Association.

Eric Mitchell, Yoonho Lee, Alexander Khazatsky, Christopher D. Manning, and Chelsea Finn. 2023. DetectGPT: Zero-Shot Machine-Generated Text Detection using Probability Curvature. ArXiv:2301.11305 [cs].

Sharan Narang and Aakanksha Chowdhery. 2022. Pathways language model (palm): Scaling to 540 billion parameters for breakthrough performance.

OpenAI. 2023. Gpt-4 technical report.

Artidoro Pagnoni, Martin Graciarena, and Yulia Tsvetkov. 2022. Threat scenarios and best practices to detect neural fake news. In Proceedings of the 29th International Conference on Computational Linguistics, pages 1233–1249.

Baolin Peng, Chunyuan Li, Pengcheng He, Michel Galley, and Jianfeng Gao. 2023. Instruction tuning with gpt-4. arXiv preprint arXiv:2304.03277.

Jiameng Pu, Zain Sarwar, Sifat Muhammad Abdullah, Abdullah Rehman, Yoonjin Kim, Parantapa Bhattacharya, Mobin Javed, and Bimal Viswanath. 2022a. Deepfake text detection: Limitations and opportunities. In 2023 IEEE Symposium on Security and Privacy (SP), pages 19–36. IEEE Computer Society.

Jiashu Pu, Ziyi Huang, Yadong Xi, Guandan Chen, Weijie Chen, and Rongsheng Zhang. 2022b. Unraveling the mystery of artifacts in machine generated text. In Proceedings of the Thirteenth Language Resources and Evaluation Conference, pages 6889–6898.

Alec Radford, Jeffrey Wu, Rewon Child, David Luan, Dario Amodei, Ilya Sutskever, et al. 2019. Language models are unsupervised multitask learners. OpenAI blog, 1(8):9.

Colin Raffel, Noam Shazeer, Adam Roberts, Katherine Lee, Sharan Narang, Michael Matena, Yanqi Zhou, Wei Li, and Peter J Liu. 2020. Exploring the limits of transfer learning with a unified text-to-text transformer. The Journal of Machine Learning Research, 21(1):5485–5551.

Domenic Rosati. 2022. Synscipass: detecting appropriate uses of scientific text generation. In Proceedings of the Third Workshop on Scholarly Document Processing, pages 214–222.

Areg Sarvazyan, José Ángel González, Marc Franco, Francisco Manuel Rangel, María Alberta Chulvi, and Paolo Rosso. 2023. Autextification dataset (full data).

Teven Le Scao, Angela Fan, Christopher Akiki, Ellie Pavlick, Suzana Ilić, Daniel Hesslow, Roman Castagné, Alexandra Sasha Luccioni, François Yvon, Matthias Gallé, Jonathan Tow, Alexander M. Rush, Stella Biderman, Albert Webson, Pawan Sasanka Ammanamanchi, Thomas Wang, Benoît Sagot, Niklas Muennighoff, Albert Villanova del Moral, Olatunji Ruwase, Rachel Bawden, Stas Bekman, Angelina McMillan-Major, Iz Beltagy, Huu Nguyen, Lucile Saulnier, Samson Tan, Pedro Ortiz Suarez, Victor Sanh, Hugo Laurençon, Yacine Jernite, Julien Launay, Margaret Mitchell, Colin Raffel, Aaron Gokaslan, Adi Simhi, Aitor Soroa, Alham Fikri Aji, Amit Alfassy, Anna Rogers, Ariel Kreisberg Nitzav, Canwen Xu, Chenghao Mou, Chris Emezue, Christopher Klamm, Colin Leong, Daniel van Strien, David Ifeoluwa Adelani, Dragomir Radev, Eduardo González Ponferrada, Efrat Levkovizh, Ethan Kim, Eyal Bar Natan, Francesco De Toni, Gérard Dupont, Germán Kruszewski, Giada Pistilli, Hady Elsahar, Hamza Benyamina, Hieu Tran, Ian Yu, Idris Abdulmumin, Isaac Johnson, Itziar Gonzalez-Dios, Javier de la Rosa, Jenny Chim, Jesse Dodge, Jian Zhu, Jonathan Chang, Jörg Frohberg, Joseph Tobing, Joydeep Bhattacharjee, Khalid Almubarak, Kimbo Chen, Kyle Lo, Leandro Von Werra, Leon Weber, Long Phan, Loubna Ben allal, Ludovic Tanguy, Manan Dey, Manuel Romero Muñoz, Maraim Masoud, María Grandury, Mario Šaško, Max Huang, Maximin Coavoux, Mayank Singh, Mike Tian-Jian Jiang, Minh Chien Vu, Mohammad A. Jauhar, Mustafa Ghaleb, Nishant Subramani, Nora Kassner, Nurulaqilla Khamis, Olivier Nguyen, Omar Espejel, Ona de Gibert, Paulo Villegas, Peter Henderson, Pierre Colombo, Priscilla Amuok, Quentin Lhoest, Rheza Harliman, Rishi Bommasani, Roberto Luis López, Rui Ribeiro, Salomey Osei, Sampo Pyysalo, Sebastian Nagel, Shamik Bose, Shamsuddeen Hassan Muhammad, Shanya Sharma, Shayne Longpre, Somaieh Nikpoor, Stanislav Silberberg, Suhas Pai, Sydney Zink, Tiago Timponi Torrent, Timo Schick, Tristan Thrush, Valentin Danchev, Vassilina Nikoulina, Veronika Laippala, Violette Lepercq, Vrinda Prabhu, Zaid Alyafeai, Zeerak Talat, Arun Raja, Benjamin Heinzerling, Chenglei Si, Davut Emre Taşar, Elizabeth Salesky, Sabrina J. Mielke, Wilson Y. Lee, Abheesht Sharma, Andrea Santilli, Antoine Chaffin, Arnaud Stiegler, Debajyoti Datta, Eliza Szczechla, Gunjan Chhablani, Han Wang, Harshit Pandey, Hendrik Strobelt, Jason Alan Fries, Jos Rozen, Leo Gao, Lintang Sutawika, M. Saiful Bari, Maged S. Al-shaibani, Matteo Manica, Nihal Nayak, Ryan Teehan, Samuel Albanie, Sheng Shen, Srulik Ben-David, Stephen H. Bach, Taewoon Kim, Tali Bers, Thibault Fevry, Trishala Neeraj, Urmish Thakker, Vikas Raunak, Xiangru Tang, Zheng-Xin Yong, Zhiqing Sun, Shaked Brody, Yallow Uri, Hadar Tojarieh, Adam Roberts, Hyung Won Chung, Jaesung Tae, Jason Phang, Ofir Press, Conglong Li, Deepak Narayanan, Hatim Bourfoune, Jared Casper, Jeff Rasley, Max Ryabinin, Mayank Mishra, Minjia Zhang, Mohammad Shoeybi, Myriam Peyrounette, Nicolas Patry, Nouamane Tazi, Omar Sanseviero, Patrick von Platen, Pierre Cornette, Pierre François Lavallée, Rémi Lacroix, Samyam Rajbhandari, Sanchit Gandhi, Shaden Smith, Stéphane Requena, Suraj Patil, Tim Dettmers, Ahmed Baruwa, Amanpreet Singh, Anastasia Cheveleva, Anne-Laure Ligozat, Arjun Subramonian, Aurélie Névéol, Charles Lovering, Dan Garrette, Deepak Tunuguntla, Ehud Reiter, Ekaterina Taktasheva, Ekaterina Voloshina, Eli Bogdanov, Genta Indra Winata, Hailey Schoelkopf, Jan- Christoph Kalo, Jekaterina Novikova, Jessica Zosa Forde, Jordan Clive, Jungo Kasai, Ken Kawamura, Liam Hazan, Marine Carpuat, Miruna Clinciu, Najoung Kim, Newton Cheng, Oleg Serikov, Omer Antverg, Oskar van der Wal, Rui Zhang, Ruochen Zhang, Sebastian Gehrmann, Shachar Mirkin, Shani Pais, Tatiana Shavrina, Thomas Scialom, Tian Yun, Tomasz Limisiewicz, Verena Rieser, Vitaly Protasov, Vladislav Mikhailov, Yada Pruksachatkun, Yonatan Belinkov, Zachary Bamberger, Zdeněk Kasner, Alice Rueda, Amanda Pestana, Amir Feizpour, Ammar Khan, Amy Faranak, Ana Santos, Anthony Hevia, Antigona Unldreaj, Arash Aghagol, Arezoo Abdollahi, Aycha Tammour, Azadeh HajiHosseini, Bahareh Behroozi, Benjamin Ajibade, Bharat Saxena, Carlos Muñoz Ferrandis, Danish Contractor, David Lansky, Davis David, Douwe Kiela, Duong A. Nguyen, Edward Tan, Emi Baylor, Ezinwanne Ozoani, Fatima Mirza, Frankline Ononiwu, Habib Rezanejad, Hessie Jones, Indrani Bhattacharya, Irene Solaiman, Irina Sedenko, Isar Nejadgholi, Jesse Passmore, Josh Seltzer, Julio Bonis Sanz, Livia Dutra, Mairon Samagaio, Maraim Elbadri, Margot Mieskes, Marissa Gerchick, Martha Akinlolu, Michael McKenna, Mike Qiu, Muhammed Ghauri, Mykola Burynok, Nafis Abrar, Nazneen Rajani, Nour Elkott, Nour Fahmy, Olanrewaju Samuel, Ran An, Rasmus Kromann, Ryan Hao, Samira Alizadeh, Sarmad Shubber, Silas Wang, Sourav Roy, Sylvain Viguier, Thanh Le, Tobi Oyebade, Trieu Le, Yoyo Yang, Zach Nguyen, Abhinav Ramesh Kashyap, Alfredo Palasciano, Alison Callahan, Anima Shukla, Antonio Miranda-Escalada, Ayush Singh, Benjamin Beilharz, Bo Wang, Caio Brito, Chenxi Zhou, Chirag Jain, Chuxin Xu, Clémentine Fourrier, Daniel León Periñán, Daniel Molano, Dian Yu, Enrique Manjavacas, Fabio Barth, Florian Fuhrimann, Gabriel Altay, Giyaseddin Bayrak, Gully Burns, Helena U. Vrabec, Imane Bello, Ishani Dash, Jihyun Kang, John Giorgi, Jonas Golde, Jose David Posada, Karthik Rangasai Sivaraman, Lokesh Bulchandani, Lu Liu, Luisa Shinzato, Madeleine Hahn de Bykhovetz, Maiko Takeuchi, Marc Pàmies, Maria A. Castillo, Marianna Nezhurina, Mario Sänger, Matthias Samwald, Michael Cullan, Michael Weinberg, Michiel De Wolf, Mina Mihaljcic, Minna Liu, Moritz Freidank, Myungsun Kang, Natasha Seelam, Nathan Dahlberg, Nicholas Michio Broad, Nikolaus Muellner, Pascale Fung, Patrick Haller, Ramya Chandrasekhar, Renata Eisenberg, Robert Martin, Rodrigo Canalli, Rosaline Su, Ruisi Su, Samuel Cahyawijaya, Samuele Garda, Shlok S. Deshmukh, Shubhanshu Mishra, Sid Kiblawi, Simon Ott, Sinee Sang-aroonsiri, Srishti Kumar, Stefan Schweter, Sushil Bharati, Tanmay Laud, Théo Gigant, Tomoya Kainuma, Wojciech Kusa, Yanis Labrak, Yash Shailesh Bajaj, Yash Venkatraman, Yifan Xu, Yingxin Xu, Yu Xu, Zhe Tan, Zhongli Xie, Zifan Ye, Mathilde Bras, Younes Belkada, and Thomas Wolf. 2022. BLOOM: A 176B-Parameter Open-Access Multilingual Language Model. ArXiv:2211.05100 [cs].

Tatiana Shamardina, Vladislav Mikhailov, Daniil Chernianskii, Alena Fenogenova, Marat Saidov, Anastasiya Valeeva, Tatiana Shavrina, Ivan Smurov, Elena Tutubalina, and Ekaterina Artemova. 2022. Findings of the the ruatd shared task 2022 on artificial text detection in russian. arXiv preprint arXiv:2206.01583.

Toby Shevlane, Sebastian Farquhar, Ben Garfinkel, Mary Phuong, Jess Whittlestone, Jade Leung, Daniel Kokotajlo, Nahema Marchal, Markus Anderljung, Noam Kolt, et al. 2023. Model evaluation for extreme risks. arXiv preprint arXiv:2305.15324.

Oleh Shliazhko, Alena Fenogenova, Maria Tikhonova, Vladislav Mikhailov, Anastasia Kozlova, and Tatiana Shavrina. 2022. mgpt: Few-shot learners go multilingual.

Irene Solaiman, Miles Brundage, Jack Clark, Amanda Askell, Ariel Herbert-Voss, Jeff Wu, Alec Radford, Gretchen Krueger, Jong Wook Kim, Sarah Kreps, et al. 2019. Release strategies and the social impacts of language models. arXiv preprint arXiv:1908.09203.

Harald Stiff and Fredrik Johansson. 2022. Detecting computer-generated disinformation. Int J Data Sci Anal, 13(4):363–383.

Jinyan Su, Terry Yue Zhuo, Di Wang, and Preslav Nakov. 2023. Detectllm: Leveraging log rank information for zero-shot detection of machine-generated text. arXiv preprint arXiv:2306.05540.

Reuben Tan, Bryan Plummer, and Kate Saenko. 2020. Detecting cross-modal inconsistency to defend against neural fake news. In Proceedings of the 2020 Conference on Empirical Methods in Natural Language Processing (EMNLP), pages 2081–2106.

Rohan Taori, Ishaan Gulrajani, Tianyi Zhang, Yann Dubois, Xuechen Li, Carlos Guestrin, Percy Liang, and Tatsunori B. Hashimoto. 2023. Stanford alpaca: An instruction-following llama model. https://github.com/tatsu-lab/stanford_alpaca.

Hugo Touvron, Thibaut Lavril, Gautier Izacard, Xavier Martinet, Marie-Anne Lachaux, Timothée Lacroix, Baptiste Rozière, Naman Goyal, Eric Hambro, Faisal Azhar, et al. 2023a. Llama: Open and efficient foundation language models. arXiv preprint arXiv:2302.13971.

Hugo Touvron, Thibaut Lavril, Gautier Izacard, Xavier Martinet, Marie-Anne Lachaux, Timothée Lacroix, Baptiste Rozière, Naman Goyal, Eric Hambro, Faisal Azhar, Aurelien Rodriguez, Armand Joulin, Edouard Grave, and Guillaume Lample. 2023b. LLaMA: Open and Efficient Foundation Language Models. ArXiv:2302.13971 [cs].

Adaku Uchendu, Thai Le, and Dongwon Lee. 2023a. Attribution and obfuscation of neural text authorship: A data mining perspective. ACM SIGKDD Explorations Newsletter, 25(1):1–18.

Adaku Uchendu, Thai Le, and Dongwon Lee. 2023b. TopRoBERTa: Topology-aware authorship attribution of deepfake texts. arXiv preprint arXiv:2309.12934.

Adaku Uchendu, Thai Le, Kai Shu, and Dongwon Lee. 2020. Authorship attribution for neural text generation. In Proceedings of the 2020 Conference on Empirical Methods in Natural Language Processing (EMNLP), pages 8384–8395.

Adaku Uchendu, Zeyu Ma, Thai Le, Rui Zhang, and Dongwon Lee. 2021. TuringBench: A Benchmark Environment for Turing Test in the Age of Neural Text Generation. In Findings of the Association for Computational Linguistics: EMNLP 2021, pages 2001–2016, Punta Cana, Dominican Republic. Association for Computational Linguistics.

Daniel Varab and Natalie Schluter. 2021. MassiveSumm: a very large-scale, very multilingual, news summarisation dataset. In Proceedings of the 2021 Conference on Empirical Methods in Natural Language Processing, pages 10150–10161, Online and Punta Cana, Dominican Republic. Association for Computational Linguistics.

Ben Wang and Aran Komatsuzaki. 2021. GPT-J-6B: A 6 Billion Parameter Autoregressive Language Model. https://github.com/kingoflolz/mesh-transformer-jax.

Yuxia Wang, Jonibek Mansurov, Petar Ivanov, Jinyan Su, Artem Shelmanov, Akim Tsvigun, Chenxi Whitehouse, Osama Mohammed Afzal, Tarek Mahmoud, Alham Fikri Aji, et al. 2023. M4: Multi-generator, multi-domain, and multi-lingual black-box machine-generated text detection. arXiv preprint arXiv:2305.14902.

Max Wolff and Stuart Wolff. 2020. Attacking neural text detectors. arXiv preprint arXiv:2002.11768.

Rowan Zellers, Ari Holtzman, Hannah Rashkin, Yonatan Bisk, Ali Farhadi, Franziska Roesner, and Yejin Choi. 2019. Defending Against Neural Fake News. In Advances in Neural Information Processing Systems, volume 32. Curran Associates, Inc.

Susan Zhang, Stephen Roller, Naman Goyal, Mikel Artetxe, Moya Chen, Shuohui Chen, Christopher Dewan, Mona Diab, Xian Li, Xi Victoria Lin, et al. 2022. Opt: Open pre-trained transformer language models. arXiv preprint arXiv:2205.01068.

Wanjun Zhong, Duyu Tang, Zenan Xu, Ruize Wang, Nan Duan, Ming Zhou, Jiahai Wang, and Jian Yin. 2020. Neural deepfake detection with factual structure of text. In Proceedings of the 2020 Conference on Empirical Methods in Natural Language Processing (EMNLP), pages 2461–2470.

## Rasilimali za Kikompyuta

Kwa madhumuni ya uchakataji wa awali wa data na uchambuzi wa matokeo, tumetumia Google Colab bila uongezaji kasi wa GPU, hivyo kuacha alama ndogo tu ya kaboni kwenye mazingira. Kwa uzalishaji wa maandishi wa mashine, tumetumia rasilimali nyingi. Kwa LLM za OpenAI, tumetumia API ya OpenAI, ambayo haihitaji uongezaji kasi wa GPU upande wetu. Kwa modeli za LLaMA 65B, Alpaca LoRA 30B, na OPT 66B, tumetumia 1× A100 40GB GPU (4× A100 kwa modeli za >60B), na muda wa jumla wa utekelezaji wa takriban siku 32 za GPU. Kwa modeli za Vicuna 13B na OPT-IML 1.3B, tumetumia 1× NVIDIA GeForce RTX 3090 24GB GPU, na muda wa jumla wa utekelezaji wa takriban siku 8.5 za GPU. Kuhusu uboreshaji wa vigunduzi, tumetumia 1× NVIDIA GeForce RTX 3090 24GB GPU, na muda wa jumla wa utekelezaji wa takriban siku 11.3 za GPU. Kwa kuendesha vigunduzi vya sanduku jeusi, tumetumia pia Google Colab bila uharakishaji wa GPU. Kwa kuendesha mbinu za takwimu zinazohitaji LLM msingi (yaani, mGPT), tumetumia 1 × A100 40GB GPU kwenye aina ya mashine ya a2-highgpu-1g.

## B Uchakataji wa Awali wa Data

Kwa uundaji wa seti ya data ya MULTITuDE, tumetumia maandishi ya binadamu kutoka makala asili yaliyojumuishwa katika seti ya data ya MassiveSumm (Varab na Schluter, 2021). Tumetumia data iliyochakatwa iliyotolewa na waandishi kwa ombi pamoja na viungo vya msingi wa CommonCrawl vilivyochapishwa kwenye hazina ya GitHub. Vyanzo vyote viwili vinasababisha seti za data za kila lugha (zilizogawanywa katika faili kulingana na lugha).

## B.1 Uchakataji wa Awali wa Maandishi ya Binadamu

Tumechagua lugha 3 kwa ajili ya mafunzo (uboreshaji wa vigunduzi) na 8 zaidi kwa ajili ya majaribio (lugha 11 kwa jumla). Kwa kila lugha iliyochaguliwa, tumechukua sampuli 50,000 za kwanza (ikiwa zinapatikana kwa lugha hiyo) kutoka kwa kila chanzo cha data. Ilisababisha hadi sampuli 100,000 kwa kila lugha.

Maandishi ya sampuli hizi yalipunguzwa, ikimaanisha kwamba herufi za nafasi nyeupe kutoka mwanzo na mwisho wa maandishi zinaondolewa. Kati ya sampuli hizi, tumeondoa sampuli zenye thamani zinazokosekana na sampuli zilizorudiwa. Kisha, tumeondoa sampuli zilizokuwa na maandishi yenye maneno 5 au machache (ambapo "neno" linawakilishwa kama kisehemu kidogo kilichotenganishwa na nafasi nyeupe).

p16-01.png

Jedwali la 7: Muhtasari wa idadi ya sampuli za lugha kutoka seti ya data ya MassiveSumm zilizobaki baada ya kila hatua ya uchakataji wa awali.

Seti za data za MassiveSumm za kila lugha zilikuwa na maandishi katika lugha nyingine, ikimaanisha kwamba baadhi ya maandishi yalikuwa katika lugha tofauti na lugha iliyokusudiwa kulingana na faili (iliyotambuliwa katika jina la faili). Kwa hiyo, tumefanya utambuzi wa lugha wa sampuli na tukaziacha zile ambazo hazikulingana. Kwa utambuzi wa lugha, tumetumia mchanganyiko wa FastText (Joulin et al., 2017) na zana za polyglot. Tumezingatia utabiri wa lugha tu ikiwa alama ya uwezekano ("confidence") ilikuwa angalau 0.9. Tumefanya utambuzi huo kivyake kwa kutumia kichwa na sentensi ya kwanza ya maandishi kwa sampuli fulani, na kusababisha utabiri 4. Kati ya hizi, upigaji kura wa wengi ulitumiwa kutoa matokeo ya mwisho ya utambuzi.

Jedwali la 7 linatoa idadi ya maandishi kwa kila lugha yanayopatikana baada ya kila hatua ya uchakataji wa awali iliyotajwa hapo juu.

Baada ya uchakataji wa awali, tumepunguza data ya Kiingereza kwa unasibu bandia hadi sampuli 3300, Kihispania na Kirusi hadi sampuli 1300, na nyingine hadi sampuli 300. Sampuli 300 za kila lugha kisha zinatumika kwa mgawanyiko wa majaribio, wakati zile zilizobaki ziko katika mgawanyiko wa mafunzo wa seti ya data.

Idadi zilizochaguliwa za sampuli zinatokana na utafiti wetu wa awali kwa kutumia seti za data zilizopo: data ya Kiingereza ya TuringBench (Uchendu et al., 2021), data ya Kihispania ya AuTexTification (Sarvazyan et al., 2023), na data ya Kirusi ya RuATD (Shamardina et al., 2022). Tumefanya majaribio kwa kina na kuchagua idadi ndogo zaidi ya sampuli zinazohitajika ili kuboresha vigunduzi na kuvitathmini ipasavyo. Hasa, tumelinganisha utendaji kwa kutumia kiasi kidogo kilichochaguliwa cha sampuli (sampuli za binadamu 500, 600, 1000, 1500 pale zilipopatikana) na sampuli zote zilizopatikana (5000 kwa Kiingereza, 1150 kwa Kihispania, 2450 kwa Kirusi). Majaribio haya yalisababisha sampuli za binadamu 1k na sampuli 1k kwa kila kizalishaji-maandishi zinazohitajika kwa mafunzo, pamoja na kushuka kidogo sana kwa utendaji wa vigunduzi vilivyoboreshwa (yaani, ndani ya 5 %). Kwa ajili ya majaribio, maandiko 300 kwa kila darasa yameonekana kutosha, yakitoa viwango sawa vya utendaji wa kigunduzi kama kutumia sampuli zote zilizopatikana. Zaidi ya hayo, kwa kuwa tunafanya majaribio kwa idadi ndogo ya sampuli katika seti za mafunzo, tumetoa maandiko ya binadamu 3k kwa data ya mafunzo ya Kiingereza ili kuhakikisha kuwa athari ya utendaji haitokani tu na idadi kubwa ya sampuli za mafunzo katika hali ya vigunduzi vilivyoboreshwa kwa lugha nyingi.

## B.2 Uzalishaji wa Maandishi ya Mashine

Vichwa (yaani, vichwa vya habari) vya sampuli za maandiko ya binadamu vimetumika katika maingizo ili kuzalisha maandiko ya mashine yanayolingana na modeli nyingi kubwa za lugha. Kwa modeli zinazofuata maagizo, ingizo linalotegemea maagizo limetumika (ingizo la kawaida kwa Kiingereza linaloagiza kuzalisha maandishi katika lugha lengwa, linalolingana na kichwa katika lugha lengwa), kichwa safi kwa zingine. Ingizo linalotegemea maagizo lilitumika kwa namna ifuatavyo (ambapo language_name na headline ni vigeu vinavyoingiza tungo zinazobainisha lugha na kichwa cha sampuli binafsi ya maandishi):

You are a multilingual journalist.\n\nTask: Write a news article in {language_name} for the following headline: "{headline}". Leave out the instructions, return just the text of the article.\n\nOutput:

Mipangilio ya uzalishaji wa maandishi inajumuisha urefu wa chini wa maandishi yaliyozalishwa uliowekwa kuwa vipashio msingi 200, urefu wa juu wa maandishi yaliyozalishwa uliowekwa kuwa vipashio msingi 512, idadi ya mfuatano wa kurejesha iliyowekwa kuwa 1, sampuli iliyowashwa ikiwa na idadi ya beam 1, top_k ya 50, na top_p ya 0.95. Kwa modeli zinazopatikana kupitia OpenAI API, tumeweka tu idadi ya juu ya vipashio msingi kuwa 512 na top_p kuwa 0.95.

## B.3 Uchakataji wa Awali wa Maandishi Yaliyozalishwa

Uchakataji wa awali wa maandishi yaliyozalishwa ulijumuisha upunguzaji wa nafasi (yaani, herufi za nafasi nyeupe mwanzoni na mwishoni mwa maandishi huondolewa), uondoaji wa maingizo kutoka kwa maandishi yaliyozalishwa (kichwa na ingizo linalotegemea maagizo), uondoaji wa sentensi isiyokamilika mwishoni mwa maandishi (ikiwa kuna sentensi zaidi). Ili kufikia usambazaji sawa wa urefu wa maandishi kati ya maandishi ya binadamu na ya mashine, kila maandishi ya mashine hufupishwa ikiwa maandishi yanayolingana ya binadamu (kichwa chake kilitumika katika ingizo) ni mafupi zaidi. Vivyo hivyo, maandishi ya binadamu hufupishwa hadi thamani ya wastani ya urefu wa maandishi ya mashine yanayolingana. Ufupishaji hutokea tu ikiwa tofauti kati ya urefu wa maandishi ya mashine na ya binadamu yanayolingana ni zaidi ya maneno 5 na ikiwa kuna zaidi ya sentensi moja. Ufupishaji unafanywa kwa kuondoa sentensi ya mwisho kutoka kwa maandishi marefu hadi sharti litimie. Maandishi hayo kisha huchakatwa na utambuzi wa lugha wa maandishi kamili wa FastText, na kutolingana kwa lugha kunachambuliwa (tazama kifungu kidogo kinachofuata).

p17-01.png

Jedwali la 8: Takwimu za maandishi yaliyozalishwa na mashine. Wastani na mkengeuko wa kawaida wa uwiano umetolewa, ambapo WC inarejelea hesabu ya maneno, US inarejelea sentensi za kipekee, na UW inarejelea maneno ya kipekee.

Baada ya uchambuzi wa awali wa maandishi yaliyozalishwa, tumegundua kuwa maingizo mengi yalirudiwa. Ili kuhifadhi uthabiti, tumehamisha maandishi yote yaliyozalishwa kwa maingizo yaliyorudiwa hadi kwenye mgawanyo uleule (wa mafunzo) wa seti ya data. Dhana ni kuepuka kuwa na maandishi yaliyozalishwa kwa ingizo lilelile katika migawanyo yote miwili. Kisha tumeondoa sampuli zilizozalishwa zenye maneno 5 au chini na kuondoa nakala za maandishi, kuhakikisha hakuna sampuli ya maandishi yenye lebo nyingi. Kwa bahati nzuri, hata baada ya kutokea kwa maandishi yaliyorudiwa na kuondolewa kwao kutoka kwenye seti ya data ya mwisho, idadi ya sampuli haijapunguzwa kwa kiasi kikubwa. Nambari ndogo zaidi katika mgawanyo wa mafunzo ni idadi ya sampuli za Kihispania za binadamu zenye maandishi 937 ya kipekee (kati ya 1000 yaliyokusudiwa). Nambari ndogo zaidi katika mgawanyo wa majaribio ni idadi ya sampuli za Kiingereza za llama-65b zenye maandishi 275 ya kipekee (kati ya 300 yaliyokusudiwa). Hivyo, idadi ya sampuli kwa kila modeli ya lugha ya uzalishaji wa maandishi na kwa kila lugha bado zimesawazishwa vizuri.

## B.4 Uchambuzi wa Lugha wa Maandishi Yaliyozalishwa

Takwimu za maandishi yaliyochambuliwa yaliyozalishwa kwa kila modeli ya lugha zimetolewa katika Jedwali 8. Kwa hesabu ya maneno ya Kichina, zana ya polyglot ilitumika. Kwa lugha nyingine, sehemu za maandishi zilizotengwa na nafasi nyeupe zinahesabiwa. Safu ya Maandishi Matupu ina idadi ya sampuli ambazo hazikuzalisha maandishi mapya (yaani, zilirejesha ingizo lililotolewa pekee au hakuna maandishi kabisa). Safu ya Maandishi Mafupi inawakilisha idadi ya maandishi yaliyozalishwa yenye maneno 5 au chini yake. Kama jedwali linavyoonyesha, modeli ya llama-65b ilifanya vibaya zaidi katika kuzalisha maandishi katika lugha nyingi. Lakini bado ilikuwa na usahihi wa zaidi ya 85% kuhusu ulinganifu wa lugha (yaani, lugha ya maandishi yaliyozalishwa ni sawa na ile iliyoulizwa na ingizo). Lazima pia tuzingatie ukweli kwamba utambuzi wa lugha wa FastText hauko bila makosa (yaani, uainishaji usio sahihi unaweza kutokea). Kama ilivyotarajiwa, uchambuzi wa kina ulifichua kuwa modeli ya llama-65b imekosa zaidi lugha za Kichina na Kiarabu (sampuli 202 na 140 zisizolingana, mtawalia), kwa kuwa hizi hazikutumika katika mafunzo ya modeli.

## C Maelezo ya Mbinu za Utambuzi

Jedwali la 9 linaonyesha maelezo ya mbinu zote za utambuzi zilizotumika katika kigezo. Modeli za msingi za mbinu za utambuzi zimechaguliwa kwa uangalifu kuhusiana na hali ya kisasa na rasilimali chache za majaribio. Tumetumia hasa modeli za msingi za lugha nyingi (XLM-RoBERTa, BERT-multilingual, mGPT, na MDeBERTa) ambazo zinapatikana kwa umma na ni miongoni mwa modeli za hali ya juu za lugha nyingi zilizofunzwa awali zinazotumika kwa anuwai ya kazi za matumizi. Mbali na hizi, tumetumia pia modeli zilizofunzwa awali kwa Kiingereza pekee ambazo zimekuwa zikitumika sana kama vigunduzi katika tafiti za awali (Uchendu et al., 2021; Zhong et al., 2020). Tulizitumia hizi ili kuona jinsi zingefanya kazi kwenye seti za data za lugha zisizo za Kiingereza. Katika kundi hili, kulikuwa na RoBERTa-large-OpenAI-detector, GPT2, na ELECTRA.

p18-01.png

Jedwali 9: Orodha ya kina ya mbinu zote za utambuzi zilizotumika katika kigezo hiki pamoja na maelezo yake.

## D Vigezo vya Modeli

Kwa madhumuni ya uboreshaji wa modeli za lugha kwa kazi ya utambuzi wa maandishi yanayozalishwa na mashine, tumetumia API ya Trainer ya maktaba ya transformers kwa mfumo wa PyTorch. Tulitumia idadi ya juu ya epoki 10 na utaratibu wa kusimamisha mapema (uvumilivu wa 5), ukubwa wa kundi wa 16 na mkusanyiko wa gredienti wa hatua 4, kiwango cha kujifunza kinachobadilika kwa kutumia kiboreshaji cha AdaFactor, uozo wa uzani wa 0.01, mafunzo ya usahihi nusu (isipokuwa kwa modeli ya mDeBERTa, ambapo mafunzo ya usahihi nusu yana hitilafu), kwa kutumia Macro avg. F1-score kama kipimo cha uteuzi bora wa modeli. Vitokenishaji vilitumia kukata maandishi hadi urefu wa juu wa vipashio msingi 512. Tulifanya utafutaji wa vigezo vya juu kwa mikono kabla ya kuendesha uboreshaji, tukapata vigezo vinavyofanya kazi kwa modeli zote za kigunduzi.

Kwa Kiainishaji cha Msitu wa Nasibu kilichotumika kwa kigunduzi chenye msingi wa entropi, tulitekeleza uboreshaji wa vigezo vya juu kwenye mgawanyo wa mafunzo wa seti ya data kwa kutumia Utafutaji wa Gridi Nasibu wa kiotomatiki na uthibitishaji wa mikunjo 5 na marudio 1k. Gridi ilijumuisha vigezo vifuatavyo:

p19-01.png

Jedwali 10: Utendaji kati ya lugha wa modeli za ugunduzi bila mifano.

n_estimators = [10, 50,100,150,300] – idadi ya miti katika msitu wa nasibu,

criterion = [′gini′ ,′ entropy′ ] – kipengele cha kukokotoa ili kupima ubora wa mgawanyiko,

max_features = [′sqrt′ ,′ log2′ , None] – idadi ya vipengele vinavyozingatiwa katika kila mgawanyiko,

max_depth = [None, 10,100] – idadi ya juu zaidi ya viwango vinavyoruhusiwa katika kila mti wa maamuzi,

min_samples_split = [2, 4, 6] – idadi ya chini ya sampuli ili kugawanya nodi,

min_samples_leaf = [1, 3] – idadi ya chini ya sampuli inayoweza kuhifadhiwa katika nodi ya jani,

bootstrap = [True, False] – mbinu inayotumika kuchukua sampuli za pointi za data.

## E Data ya Matokeo

Katika Jedwali 10, matokeo ya utendaji (wastani wa jumla wa F1-score) ya vigunduzi vyote vya kitakwimu na vya sanduku-jeusi kwa kila lugha ya majaribio yametolewa. Thamani ya juu zaidi kwa kila lugha ya jaribio imetiwa herufi nzito.

Katika Jedwali 11–15, matokeo ya utendaji (wastani wa F1-score) ya modeli zote za vigunduzi vilivyorekebishwa kwa kila lugha ya jaribio yametolewa. Thamani ya juu zaidi katika safu mlalo imeandikwa kwa herufi nzito. Inaashiria, ni kwa lugha gani ya jaribio toleo fulani la kigunduzi kilichorekebishwa linafanya vizuri zaidi. Chini ya jedwali, thamani za wastani za vigunduzi vyote kwa kila lugha ya jaribio zimetolewa, pamoja na matokeo ya wastani yaliyotenganishwa ya modeli msingi za vigunduzi vya lugha nyingi na vya lugha moja.

Katika Jedwali 16–18, matokeo ya utendaji (wastani wa F1-score) ya modeli zote za vigunduzi vilivyorekebishwa katika data binafsi za LLM za uzalishaji wa maandishi yametolewa. Pia katika kesi hii, thamani ya juu zaidi katika safu mlalo imetiwa herufi nzito.

Jedwali 19 linaonyesha jinsi LLM za uzalishaji wa maandishi zinavyohusiana kulingana na utendaji wa vigunduzi, zikitenganishwa kwa kila lugha ya mafunzo. Katika Jedwali 20, matokeo ya wastani ya utendaji pamoja na thamani za mkengeuko sanifu yametolewa kwa kila LLM, yakijumlishwa kwa kila lugha ya mafunzo.

p20-01.png

Jedwali 11: Utendaji kati ya lugha wa modeli zote za utambuzi zilizoboreshwa kwa lugha ya Kiingereza (zilizotathminiwa kwa kila LLM).

p21-01.png

Jedwali 12: Utendaji kati ya lugha wa modeli zote za utambuzi zilizoboreshwa kwa lugha ya Kihispania (zilizotathminiwa kwa kila LLM).

p22-01.png

Jedwali 13: Utendaji kati ya lugha wa modeli zote za utambuzi zilizoboreshwa kwa lugha ya Kirusi (zilizotathminiwa kwa kila LLM).

p23-01.png

Jedwali 14: Utendaji kati ya lugha wa modeli zote za utambuzi zilizoboreshwa kwa lugha zote tatu za mafunzo (zilizotathminiwa kwa kila LLM).

p24-01.png

Jedwali 15: Utendaji kati ya lugha wa modeli zote za utambuzi zilizoboreshwa kwa lugha ya Kiingereza kwa sampuli za mafunzo zilizoongezeka mara 3 (zilizotathminiwa kwa kila LLM).

p25-01.png

Jedwali 16: Utendaji kati ya vizalishaji wa modeli zote za utambuzi zilizoboreshwa kwa lugha ya Kiingereza (zilizotathminiwa kwa kila LLM).

p26-01.png

Jedwali 17: Utendaji kati ya vizalishaji wa modeli zote za utambuzi zilizoboreshwa kwa lugha ya Kihispania (zilizotathminiwa kwa kila LLM).

p27-01.png

Jedwali 18: Utendaji wa jenereta mtambuka wa modeli zote za utambuzi zilizofanyiwa marekebisho maalum kwa lugha ya Kirusi (zilizotathminiwa kwa kila LLM).

p28-01.png

Jedwali 19: Uhusiano kati ya utendaji wa wastani mkuu wa alama ya F1 wa jenereta mtambuka kwenye lugha za Kiingereza, Kihispania, na Kirusi.

p28-02.png

Jedwali 20: Wastani na mkengeuko wa kawaida kati ya utendaji wa wastani mkuu wa alama ya F1 wa jenereta mtambuka kwenye lugha za Kiingereza, Kihispania, na Kirusi.
