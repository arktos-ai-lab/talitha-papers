> Machine translation (sw) of "AfriqueLLM: How Data Mixing and Model Architecture Impact Continued Pre-training for African Languages" by Hao Yu, Tianyi Xu, Michael A. Hedderich, Wassim Hamidouche, Syed Waqas Zamir, David Ifeoluwa Adelani, https://aclanthology.org/2026.acl-long.267/, licensed Creative Commons Attribution 4.0 International (https://creativecommons.org/licenses/by/4.0/). Translation by Ernst van Gassen (Arktos AI Lab), made with open models (fix-deepseek-v4-pro, fix-qwen3.5-397b, glossary, madlad-7b, opus-mt, qwen3.6-27b, rescue-deepseek-v4-pro); checked against the original by automated review, and sentences with errors were replaced by another open-model translation; not reviewed by a human; changes were made.

## AfriqueLLM: Jinsi Mchanganyiko wa Data na Usanifu wa Modeli Unavyoathiri Mafunzo ya Awali Yanayoendelea kwa Lugha za Afrika

Hao Yu, Tianyi Xu, Michael A. Hedderich, Wassim Hamidouche, Syed Waqas Zamir, David Ifeoluwa Adelani

**Taasisi**  
Hao Yu1,2, Tianyi Xu1,2, Michael A. Hedderich3,  
Wassim Hamidouche4, Syed Waqas Zamir4, David Ifeoluwa Adelani1,2,5  
1McGill University, Canada, 2Mila-Quebec AI Institute, Canada,  
3LMU Munich & Munich Center for Machine Learning, Germany,  
4Microsoft AI for Good Research Lab, 5Canada CIFAR AI Chair  
Correspondence: , 

## Muhtasari

Modeli kubwa za lugha (LLM) zinazidi kuwa za lugha nyingi, lakini modeli huria bado zinafanya vibaya ikilinganishwa na mifumo ya umiliki, na pengo hilo likiwa kubwa zaidi kwa lugha za Afrika. Mafunzo ya awali yanayoendelea (CPT) yanatoa njia ya vitendo ya urekebishaji wa lugha, lakini maboresho kwenye uwezo unaohitaji juhudi kama vile hoja za hisabati mara nyingi hubaki kuwa finyu. Kizuizi hiki kinachangiwa kwa sehemu na ufunikaji usio sawa wa kikoa na ukosefu wa maarifa muhimu kwa kazi ambayo ni sifa ya korasi nyingi za lugha zenye rasilimali chache. Tunawasilisha AfriqueLLM, mkusanyiko wa LLM huria zilizorekebishwa kwa lugha 20 za Afrika kupitia CPT kwenye vipashio msingi bilioni 26. Tunafanya utafiti wa kina wa kitaalamu katika modeli tano za msingi zinazojumuisha ukubwa na usanifu mbalimbali, zikiwemo Llama 3.1, Gemma 3, na Qwen 3, na tunachambua kwa utaratibu jinsi muundo wa data ya CPT unavyounda utendaji wa kazi zinazofuata. Hasa, tunabadilisha mchanganyiko unaojumuisha hisabati, msimbo, na data sintetiki iliyotafsiriwa, na kutathmini modeli zinazotokana kwenye anuwai ya vigezo vya lugha nyingi. Matokeo yetu yanabainisha muundo wa data kama kichocheo kikuu cha mafanikio ya CPT. Kuongeza data ya hisabati, msimbo, na data sintetiki iliyotafsiriwa huleta maboresho thabiti, ikiwemo kwenye tathmini zinazolenga uwezo wa kufikiri. Ndani ya usanifu thabiti, modeli kubwa kwa kawaida huboresha utendaji, lakini chaguzi za kiusanifu hutawala ukubwa wakati wa kulinganisha katika familia za modeli. Aidha, utendaji imara wa lugha nyingi katika modeli msingi hautabiri kwa uhakika matokeo ya baada ya CPT; usanifu thabiti ukijumuishwa na data iliyolingana na kazi hutoa mbinu tegemezi zaidi. Hatimaye, modeli zetu bora huboresha utendaji wa muktadha mrefu, ikiwemo tafsiri ya kiwango cha hati. Modeli zimetolewa kwenye Huggingface.

## 1 Utangulizi

Modeli kubwa za lugha (LLM) zinazidi kuwa za lugha nyingi, huku modeli za umiliki zikiwa zimefunzwa awali kwa mamia ya lugha (Jaech et al., 2024; Comanici et al., 2025). Modeli huria hufuata mwelekeo sawa, lakini pengo la utendaji na LLM za umiliki mara nyingi ni kubwa zaidi kwa lugha zenye rasilimali chache, hasa lugha za Afrika (Adelani et al., 2025; Adebara et al., 2025). Pengo hili linaangazia fursa ya kuunda LLM mahususi kwa lugha au eneo kwa lugha hizi.

Tangu kuanzishwa kwa modeli za lugha zilizofunzwa awali kama vile BERT (Devlin et al., 2019), mafunzo ya awali yanayoendelea yamekuwa mbinu sanifu ya kurekebisha modeli kwa vikoa na lugha mpya (Gururangan et al., 2020a; Chau na Smith, 2021; Alabi et al., 2022a), na hivi karibuni yamepanuliwa kwa LLM za kisasa (Nguyen et al., 2024; Ji et al., 2025a; Buzaaba et al., 2025a). Ingawa CPT mara nyingi huleta maboresho makubwa kwa kazi za uelewa wa lugha asilia (NLU) na tafsiri, mafanikio kwenye kazi zenye changamoto zaidi, kama vile hoja za hisabati au QA inayotegemea maarifa (k.m., MMLU (Hendrycks et al., 2021)), hubakia kuwa finyu kutokana na ufunikaji usio sawa wa maarifa katika lugha zote, huku lugha zenye rasilimali chache mara nyingi zikijumuisha vikoa vichache (Buzaaba et al., 2025a).

Ili kuboresha zaidi utendaji wa kazi za mkondo wa chini, LLM zinazidi kufunzwa kwenye vyanzo vya data mbalimbali kama vile hisabati, msimbo, na korasi nyingine zenye utajiri wa maarifa. Vyanzo hivi mara nyingi huwa haba katika lugha zenye rasilimali chache, lakini vinaweza kuongeza kwa kiasi kikubwa utendaji katika anuwai pana ya kazi za mkondo wa chini (Aryabumi et al., 2024; Bakouch et al., 2025; Li et al., 2025b). Kazi ya hivi karibuni pia inaonyesha kuwa uwezo wa lugha nyingi unaweza kuboreshwa kwa kufunza kwenye data ya Kiingereza iliyotafsiriwa kwa mashine inayojumuisha vikoa mbalimbali, na kufikia matokeo ya ushindani hata bila kuongeza data ya lugha moja katika lugha lengwa (Wang et al., 2025b). Licha ya maendeleo haya, bado tunakosa uelewa wa kina wa kijarabati wa jinsi ujumuishaji wa vyanzo mbalimbali unavyoathiri matokeo ya CPT kwa lugha zenye rasilimali chache. Katika kazi hii, tunashughulikia pengo hili kwa kusoma kwa utaratibu mchanganyiko wa data za CPT na kuchambua jinsi usanifu wa modeli msingi na ufunikaji wa awali wa lugha unavyoathiri utendaji wa kazi za mkondo wa chini baada ya urekebishaji.

Tunawasilisha AfriqueLLM, mkusanyiko wa modeli za lugha huria zilizorekebishwa kwa lugha 20 za Afrika kupitia mafunzo ya awali yanayoendelea (CPT) kwa ufanisi kwenye vipashio msingi 26B. Tunafanya CPT kwenye modeli kadhaa za msingi zinazojumuisha usanifu na viwango tofauti, ikiwemo Llama 3.1 8B, Gemma 3 (4B na 12B), na Qwen 3 (4B, 8B, na 14B). Katika modeli hizi za msingi, tunabadilisha kwa utaratibu mchanganyiko wa data ya CPT ili kubainisha athari zake kwenye utendaji wa kazi za matumizi. AfriqueLLM inapata matokeo imara kwenye vigezo vya lugha nyingi kwa modeli zenye vigezo chini ya 15B, huku ikihifadhi kwa kiasi kikubwa utendaji wa Kiingereza.

Tathmini yetu inaongoza kwenye matokeo makuu manne. (1) Mchanganyiko wa data ya CPT ndio kiamuzi kikuu cha mafanikio. Kuongeza data ya hisabati, msimbo, na data sintetiki iliyotafsiriwa kunaboresha utendaji kwa uthabiti. (2) Ndani ya usanifu thabiti, modeli kubwa kwa ujumla hufanya vizuri zaidi. Katika usanifu tofauti, hata hivyo, kiwango pekee hakitabiri; kwa mfano, Qwen 3 8B iliyobadilishwa kwa CPT inashindana na Gemma 3 12B. (3) Ustadi mkubwa wa lugha nyingi wa modeli ya msingi haubadiliki kwa uhakika kuwa matokeo bora baada ya CPT. Badala yake, chaguzi za usanifu na data iliyolingana na kazi zina uwezo zaidi wa kutabiri. (4) Mifumo yetu bora, Qwen 3 (8B na 14B), huhifadhi vizuri zaidi utendaji katika lugha zenye rasilimali nyingi baada ya CPT na kufikia matokeo makubwa katika kazi za muktadha mrefu kama vile tafsiri ya kiwango cha hati.

Tunatumai matokeo haya yataarifu urekebishaji bora zaidi wa LLMs kwa lugha zenye rasilimali chache. Ili kusaidia kazi za baadaye, tutatoa kwa umma AfriqueLLMs zetu zilizorekebishwa kwa CPT.

## 2 Kazi Zinazohusiana

Mazingira ya LLMs yamepitia mabadiliko ya dhana kutoka kwa usanifu unaozingatia modeli hadi mbinu zinazozingatia data. Ingawa kazi za awali za kimsingi zililenga katika kuongeza vigezo na ukokotoaji (Kaplan et al., 2020; Brown et al., 2020), maendeleo ya hivi karibuni mwaka 2024 na 2025 yameonyesha kuwa ubora wa data, uwiano wa mchanganyiko, na ujifunzaji wa mtaala ndio vichochezi vikuu vya utendaji (Team, 2024; Yang et al., 2025a; Bakouch et al., 2025; Olmo et al., 2025; NVIDIA et al., 2025). Sehemu hii inaangazia vipengele viwili muhimu vya mafunzo ya awali: (1) Mchanganyiko wa data na (2) Mafunzo ya awali yanayoendelea kwa lugha yenye rasilimali chache.

## 2.1 Ubora wa Data, Mchanganyiko, na Data Sintetiki

Ubora na Uratibu wa Data. Juhudi za hivi karibuni zimelenga kuboresha ubora wa data iliyokusanywa kutoka mtandaoni kama vile seti ya data ya FineWeb (Penedo et al., 2024) katika mazingira ya Kiingereza. Katika mazingira ya lugha nyingi, FineWeb2 (Penedo et al., 2025) inapanua michakato hii ili kuongeza usindikaji wa data ya mafunzo ya awali hadi zaidi ya lugha 1,000. Katika muktadha wa Kiafrika, mwelekeo huu wa ubora umesababisha uundaji wa seti za data maalum, kama vile WURA (Oladipo et al., 2023) na MADLAD-400 (Kudugunta et al., 2023).

Mchanganyiko na Uwiano wa Data Umuhimu wa mchanganyiko wa data unaobadilika unadhihirishwa na mapishi ya mafunzo ya modeli za hivi karibuni kama SmolLM2 (allal et al., 2025a) na SmolLM3 (Bakouch et al., 2025), ambazo hutumia mitaala ya mafunzo ya hatua nyingi inayorekebisha uwiano wa data ya mtandao, msimbo, na hisabati kadri muda unavyopita. OLMo2 na OLMo3 OLMo et al. (2025); Olmo et al. (2025) wanathibitisha zaidi mbinu hii kwa kuanzisha mchanganyiko maalum wa data (k.m., Dolmino Mix) wakati wa awamu ya uondoaji joto. Uhaba wa maandishi asilia ya ubora wa juu kwa ajili ya hoja na lugha zenye rasilimali chache umesababisha kupitishwa kwa data sintetiki. Joshi et al. (2024) na NVIDIA (2024) wanaonyesha kuwa data sintetiki inaweza kuziba pengo katika upatanishaji wa modeli na mafunzo ya awali kwa ufanisi. Phi-4 (Abdin et al., 2024) inategemea sana data sintetiki kwa uwezo wa hoja. Katika muktadha wa mafunzo ya awali ya lugha nyingi, Wang et al. (2025a) na Ji et al. (2025b) wanaonyesha kuwa data iliyotafsiriwa kwa mashine kutoka lugha zenye rasilimali nyingi inaweza kuimarisha kwa kiasi kikubwa mafunzo ya awali ya lugha nyingi, ikihamisha kwa ufanisi maarifa yanayokosekana kwa lugha zenye rasilimali chache.

## 2.2 Mafunzo ya Awali Yanayoendelea

Utoaji wa modeli zenye nguvu za uzani wazi umepanua ufikiaji wa teknolojia ya lugha ya kisasa. Familia za hivi karibuni kama vile Llama 3.1 (Team, 2024), Qwen 3 (Yang et al., 2025a), na Gemma 3 (Team et al., 2025a) hutoa misingi imara kwa ajili ya urekebishaji wa kazi zinazofuata. Kwa lugha na vikoa ambavyo havijawakilishwa vya kutosha wakati wa mafunzo ya awali, CPT inasalia kuwa mbinu msingi ya urekebishaji (Gururangan et al., 2020b). CPT imetumika kujenga baadhi ya modeli zenye nguvu zaidi zenye msingi wa BERT kwa lugha za Afrika, ikiwemo mfululizo wa AfroXLMR (Alabi et al., 2022b; Adelani et al., 2024a; Li et al., 2025a).

Katika mpangilio wa LLM, kazi za hivi karibuni zimechunguza mikakati bora zaidi ya CPT, kama vile upashaji joto upya wa kiwango cha ujifunzaji (Gupta et al., 2023a) na vihifadhi vya kurejesha (Ibrahim et al., 2024), ili kupunguza usahaulifu wa ghafla. Wakijenga juu ya mawazo haya, Uemura et al. (2024) na Buzaaba et al. (2025b) wanarekebisha LLM za wazi kwa lugha za Afrika, wakitoa AfriInstruct na Lugha-Llama na kuonyesha kwamba CPT inaweza kuleta faida kubwa bila mafunzo kutoka mwanzo.

Kazi yetu inajenga juu ya CPT na inachunguza mchanganyiko mpya wa data za CPT ili kuunda AfriqueLLM, mkusanyiko wa modeli zilizorekebishwa kwa utofauti wa lugha na utamaduni wa Afrika.

## 3 AfriqueLLM: Data & Mapishi ya Mafunzo

## 3.1 Ukusanyaji wa Seti ya Data

Data zoezi za ubora wa juu na tofauti ni muhimu kwa uundaji bora wa modeli za lugha. Ili kupunguza uhaba wa data kwa lugha za Afrika, tunakusanya korasi ya tokeni bilioni 26 iliyoundwa kwa ajili ya mafunzo ya awali yanayoendelea (CPT). Korasi yetu inachanganya maandishi ya lugha moja na msimbo, hisabati, na data sintetiki mahususi ya kikoa ili kufunika vyema usambazaji wa maarifa na ujuzi unaohitajika kwa kazi za mkondo wa chini. Tunaelezea mkondo wa data uliopatikana hapa chini.

Data ya Lugha Moja ya Afrika. Tunakusanya maandishi kwa lugha 20 za Afrika zenye rasilimali nyingi zaidi kwa kuchanganya vyanzo vitatu vinavyosaidiana (Jedwali 1): FineWeb2 (Penedo et al., 2025), WURA (Oladipo et al., 2023), na MADLAD-400 (Kudugunta et al., 2023). FineWeb2 inatoa msingi wa korasi yetu kwa sababu ya ukubwa wake na uchujaji wake imara. Tunaongeza data ya kiwango cha hati kutoka WURA ili kuongeza utofauti wa kimuktadha na mshikamano wa masafa marefu, na tunatumia MADLAD-400 kuboresha ufunikaji kwa lugha zenye rasilimali chache katika seti yetu. Ili kupunguza usahaulifu wa ghafla wakati wa CPT, tunajumuisha lugha nne zenye rasilimali nyingi, Kiingereza, Kifaransa, Kireno, na Kiarabu, zikiwa na kikomo cha vipashio msingi bilioni 1 kwa kila lugha, kwa kufuata Oladipo et al. (2023). Takwimu za kina za korasi zinaonekana katika Jedwali 8 katika Kiambatisho A.

Mkakati wa sampuli. Korasi za lugha za Kiafrika hazina uwiano mkubwa, jambo ambalo linaweza kusababisha lugha zenye rasilimali nyingi kutawala mafunzo. Ili kukabiliana na hili, tunatumia sampuli ya UniMax (Chung et al., 2023), ambayo huweka kikomo kwa kila lugha yenye rasilimali nyingi kwa takriban vipashio msingi bilioni 1 na kufanya sampuli zaidi kwa lugha zenye rasilimali chache kwa hadi vipindi vitano. Hii inazalisha usambazaji wa sampuli ulio na uwiano zaidi na kuongeza ufunikaji wa lugha zisizowakilishwa vya kutosha (tazama safu ya UniMax katika Jedwali 1).

p03-01.png

Jedwali 1: Usambazaji wa vipashio msingi kwa lugha 24 zilizofunzwa awali. Lugha zenye rasilimali nyingi zimewekewa kikomo cha vipashio msingi bilioni 1. Syn. inaashiria data sintetiki.

Msimbo (C) na Hisabati (M) Hoja na uwezo wa kimantiki mara nyingi ni dhaifu katika modeli zilizorekebishwa kwa lugha zenye rasilimali chache. Ili kuimarisha ujuzi huu, tunajumuisha takriban vipashio msingi bilioni 1 vya msimbo wa Python kutoka CornStack (Suresh et al., 2025) na takriban vipashio msingi bilioni 1 vya maudhui ya hisabati ya kielimu kutoka FineMath-4+ (Allal et al., 2025). Pia tunadhania kuwa data kama hiyo iliyopangwa hufanya kazi kama nanga ya utambuzi wakati wa CPT. Kudumisha sehemu kubwa ya msimbo na hisabati kunaweza kusaidia kuhifadhi uthabiti wa ndani na kupunguza upotevu wa uwezo uliopatikana hapo awali ambao unaweza kutokea wakati data ya urekebishaji inatawaliwa na maandishi ya mtandao ya lugha moja yenye kelele (Yang et al., 2025a; Bakouch et al., 2025; allal et al., 2025a).

Data Sintetiki (S) Tunaboresha korasi yetu ya mafunzo kwa vipashio msingi milioni 324 vya maudhui yaliyotafsiriwa kwa mashine yaliyochukuliwa kutoka vikoa mbalimbali vya wavuti na maswali ya hoja za hisabati ili kuongeza ufunikaji wa mada. Kwa kufuata mfumo wa uratibu unaozingatia kikoa wa Wettig et al. (2025), tunachagua vikoa 10 kutoka Web Organizer (Wettig et al., 2025), ambavyo vinashughulikia mada 20. Muundo huu unatimiza malengo mawili. Kwanza, unaleta ufunikaji wa hali ya juu wa msamiati na dhana kwa vikoa ambavyo ni vichache katika korasi nyingi za lugha za Afrika. Pili, unafanya kazi kama aina ya bafa ya kurudia ya usambazaji (Gupta et al., 2023a): kutafsiri vyanzo vya Kiingereza vya hali ya juu katika lugha lengwa husaidia kuhifadhi maarifa mapana, ya kusudi la jumla na kuleta uthabiti wa mafunzo ya awali yanayoendelea kwa kuweka usambazaji wa mafunzo karibu zaidi na ule wa mafunzo ya awali ya rasilimali nyingi.

Tunatumia GPT-4.1 kwa tafsiri kutokana na utendaji wake imara kwenye AfroBench. Tunatafsiri nyaraka zilizochaguliwa katika lugha 17 za Afrika, tukitenga lahaja za Kiarabu kwa sababu tayari zimewakilishwa vizuri katika korasi yetu. Seti ya data iliyotafsiriwa inayotokana inashughulikia vikoa 10 vya Chakula na Mlo, Afya, Historia, Viwanda, Siasa, Sayansi na Teknolojia, Ukuzaji Programu, Usafiri, Elimu na Ajira, na Burudani. Zaidi ya hayo, tunatafsiri maswali ya hoja za hisabati, mifuatano ya kufikiri na suluhu kutoka OpenMathReasoning (Moshkov et al., 2025) (mgawanyo wa cot) na kuzijumuisha kama kikoa cha kumi na moja.

Data ya Tafsiri (P) Ili kuboresha upatanishi kati ya lugha, tulichunguza ujumuishaji wa data sambamba kutoka mradi wa NLLB (NLLB Team et al., 2022). Ingawa awali tulikusanya jozi bilioni 1 za lugha mbili, udhibiti wa ubora ulikuwa wa muhimu sana. Tulitumia kizingiti kikali cha uchujaji cha 0.7 kwa kutumia SSA-COMET (Li et al., 2025a)—modeli ya urejeleaji ya ukadiriaji ubora (QE) wa tafsiri ya mashine (MT) iliyoboreshwa mahususi kwa lugha za Afrika. Mchakato huu ulitoa kikundi kidogo cha ubora wa juu cha sampuli milioni 4 (takriban vipashio msingi milioni 456), kuhakikisha kwamba ni jozi za tafsiri za kuaminika zaidi pekee zilizochangia uwezo wa lugha nyingi wa modeli.

Kwa ujumla, mchakato wetu wa ukusanyaji unatoa mchanganyiko kadhaa wa seti za data, kama vile CMS na CMSP, zenye jumla ya vipashio msingi bilioni 25.2 na bilioni 25.6 mtawalia, huku mgawanyo wa kina kwa kila lugha katika lugha zote 24 za mafunzo ukiwasilishwa katika Jedwali la 1 na kufafanuliwa zaidi katika Kiambatisho D.

## 3.2 Mpangilio wa Mafunzo

Majaribio yalifanywa kwa kutumia mfumo wa LLaMA-Factory (Zheng et al., 2024) kwenye kundi la utendaji wa juu (hadi nodi 16, GPU 64 za NVIDIA H100). Tuliongeza kasi ya mafunzo na ufanisi wa kumbukumbu kwa kutumia upakiaji wa mfuatano, DeepSpeed ZeRO-1/ZeRO-2 (Rasley et al., 2020), Flash Attention 3 (Shah et al., 2024), na Liger Kernel (Hsu et al., 2025).

Urekebishaji wa Vigezo vya Juu Kufuatia mikakati ya mafunzo ya awali endelevu ya Gupta et al. (2023b) na Bakouch et al. (2025), tulifanya utafiti mpana wa uondoaji vipengele ili kurekebisha vigezo vya juu kwa muktadha wa lugha za Kiafrika. Utafutaji wetu ulitoa maarifa matatu muhimu kulingana na gemma-3-4b/12b-pt:

1. Kiwango cha Kujifunza: Uchunguzi kutoka 1e-6 hadi 2e-4 ulionyesha kuwa 5e-5 inasawazisha kikamilifu uhifadhi wa maarifa ya awali na upatikanaji wa vipengele vipya vya lugha.

2. Urefu wa Muktadha: Kutathmini ukubwa wa dirisha wa vipashio msingi 4k, 16k, na 32k, tuligundua kuwa urefu wa mfuatano wa 16k ulitoa utendaji bora katika kazi za hoja kama vile AfriMGSM.

3. Kipangaji cha Kiwango cha Kujifunza: Tulirekebisha kipangaji cha cosine, tukiweka uwiano wa chini wa kiwango cha kujifunza wa 0.01 na uwiano wa joto la awali wa 0.001 ili kuhakikisha uthabiti wa mafunzo.

Tulidumisha ukubwa wa kundi la jumla la vipashio msingi 4M katika utekelezaji wote, tukirekebisha kwa nguvu hatua za mkusanyiko wa mwinuko ili kukidhi usanidi tofauti wa vifaa. Maelezo kamili ya usanidi na matokeo ya utafutaji wa gridi yanapatikana katika Kiambatisho B.2.

## 4 Mpangilio wa Tathmini

Tunatumia safu ya kina ya tathmini kutathmini utendaji wa modeli katika mandhari mbalimbali ya lugha za Afrika. Kigezo chetu cha msingi ni AfroBench (Ojo et al., 2025), ambacho kinashughulikia lugha 64 katika kazi 15.

AfroBench-Lite Ili kuwezesha tathmini bora lakini ya kina, tunazingatia kikundi kidogo cha AfroBench-Lite, ambacho huchagua kazi/seti za data 7 wakilishi zinazoshughulikia uwezo muhimu: AfriMGSM (Hesabu), AfriMMLU (Maarifa), AfriXNLI (makisio ya lugha asilia) (Adelani et al., 2024c), Belebele (Ufahamu wa Kusoma) (Bandarkar et al., 2024), Flores (Tafsiri) (Goyal et al., 2022), Injongo (Uainishaji wa Nia) (Yu et al., 2025), na SIB (uainishaji wa mada) (Adelani et al., 2024b). Ingawa AfroBench-Lite ya awali ilitathmini lugha 14 pekee, tulipanua ufunikaji wa tathmini yetu kwa lugha zote za Afrika zilizoshughulikiwa katika kila seti ya data/kazi.

Vipimo Tunazingatia kwa uthabiti kazi za lm-eval (Gao et al., 2024) zilizoanzishwa na AfroBench ili kuhakikisha ulinganifu. Kumbuka kuwa kwa vile modeli zetu ni hifadhi zilizofunzwa awali bila urekebishaji wowote wa maelekezo, tunaripoti matokeo ya mifano michache (mifano 5) kwa kazi zote isipokuwa AfriMGSM (ambapo mpangilio chaguomsingi ni mifano 8). Kwa kazi za tafsiri (Flores), tunatumia SSA-COMET (Li et al., 2025a) badala ya vipimo vya mwingiliano wa msamiati kama ChrF++ (Popović, 2017) kutoka AfroBench rasmi kwa kuwa tafiti za hivi karibuni zinaonyesha kuwa SSA-COMET inalingana kwa kiasi kikubwa zaidi na uamuzi wa binadamu kwa lugha za Afrika, ikitoa tathmini sahihi zaidi ya ubora wa semantiki (Li et al., 2025a). Tathmini zote hutumia mfumo wa nyuma wa Hugging Face au vLLM (Kwon et al., 2023) kwa kutumia "do_sample=False".

Modeli za Msingi Ili kutathmini ufanisi wa mchanganyiko wetu wa data na sheria za ukuaji, tulichagua modeli kadhaa za kisasa zenye uzani wazi kama misingi: mfululizo wa Google Gemma 3 (Team et al., 2025b), mfululizo wa Meta Llama 3.1 (Team, 2024), na mfululizo wa Alibaba Qwen 3 (Yang et al., 2025b). Gemma 3 inajulikana kwa usaidizi wake mpana wa lugha nyingi, huku Llama 3.1 ikiwakilisha mtangulizi aliyeboreshwa sana katika mazingira ya programu huria. Tulijumuisha mfululizo wa Qwen 3 kutokana na utendaji wake imara katika hoja za hisabati, licha ya usaidizi wake finyu wa asili kwa lugha za Afrika. Mfumo wetu wa majaribio kwanza unathibitisha mchanganyiko wa data kwa kutumia Gemma 3 (4B na 12B) na baadaye kupanua matokeo haya kwa modeli msingi za Llama 3.1 (8B) na Qwen 3 (4B, 8B na 14B).

## 5 Matokeo ya Majaribio

## 5.1 Uondoaji Vipengele wa Mchanganyiko wa Data

Ili kutambua mbinu bora ya urekebishaji wa lugha za Afrika, tunafanya utafiti wa uondoaji vipengele kwenye Gemma 3 (4B na 12B), tukitathmini vigezo vinne: Flores (MT), AfriXNLI (NLI), AfriMGSM (Hisabati), na AfriMMLU (QA). Matokeo yanaonyeshwa katika Jedwali la 2.

Ubadilishanaji wa Data ya Lugha Moja Kuongeza data ya lugha moja pekee (vipashio msingi bilioni 22) kunaleta mafanikio makubwa kwenye kazi zisizo za hoja, huku MT (Flores) na NLI (AfriXNLI) zikiboreshwa kwa zaidi ya 10% ikilinganishwa na modeli ya msingi. Hata hivyo, kwa modeli ya 12B, seti za data za hoja zenye changamoto (AFRIMGSM na AFRIMMLU) zinashuka kidogo (k.m., 24.1 → 23.8 kwenye AfriMGSM na 48.2 → 46.7 kwenye AfriMMLU). Tunahusisha hili na usahaulifu wa ghafla wa kanuni za hoja unapokumbana na kiasi kikubwa cha maandishi ghafi ya wavuti ambayo hayana utofauti kwa lugha zenye rasilimali chache.

p05-01.png

Jedwali la 2: Uondoaji vipengele wa Mchanganyiko wa Data ya CPT. Tunaripoti matokeo kuhusu lugha za Afrika zilizojumuishwa katika CPT. C = Msimbo, M = Hisabati, S = Sintetiki, P = Sambamba. Matokeo bora kati ya modeli zilizorekebishwa yameandikwa kwa herufi nzito, na usanidi wetu wa mwisho umeangaziwa kwa kijani. Linganisha na modeli ya msingi: uboreshaji kwa ↑ na udhoofu kwa ↓.

Urejeshaji wa Utendaji kupitia Msimbo na Hisabati Kuunganisha vipashio msingi bilioni 2 vya ziada vya Msimbo na Hisabati (CM) kunageuza mwelekeo huu. Kwa modeli ya 4B, CM inaboresha utendaji katika kazi zote ikilinganishwa na data ya lugha moja pekee. Kwa modeli ya 12B, usanidi wote unaojumuisha msimbo na hisabati (CMP, CMS, CMSP) vile vile unarejesha utendaji wa hoja, ukionyesha umuhimu wa kuongeza seti za data zenye hoja iliyopangwa kama vile Msimbo. Matokeo haya yanapatana na kazi za awali zinazoonyesha kuwa CM huongeza ujumla kwa kazi nyingine (allal et al., 2025b; Aryabumi et al., 2025).

Ubora wa Data dhidi ya Kiwango Katika kiwango cha 12B, tunaona tofauti kuhusu data sambamba (P). Ingawa data sambamba ya NLLB (CMP) inatoa faida ndogo kwa modeli ya 4B, inakuwa na madhara kwa modeli ya 12B ikilinganishwa na CMS. Hasa, CMS (ya Lugha Moja + Msimbo/Hisabati + Sintetiki) inapata alama za juu zaidi kwenye MGSM (30.9) na Flores (66.2), ilhali kuongeza data sambamba (CMSP) kunasababisha kupungua kwa utendaji.

Kwa kutumia mbinu za mafunzo ya kati katika Zheng et al. (2025); Bakouch et al. (2025), tunadhania kuwa modeli kubwa ni nyeti zaidi kwa ubora wa data: korasi sambamba zenye kelele kama NLLB, hata zikichujwa, zinanufaisha modeli ndogo lakini zinadhuru zile kubwa. Kwa hiyo, tunachukua CMS kama mbinu yetu kuu.

p06-01.png

Jedwali 3: Ulinganisho wa utendaji wa kazi kati ya modeli za Msingi na modeli zetu za Mafunzo ya Awali Yaliyoendelezwa (CPT). Matokeo bora yameandikwa kwa herufi nzito, matokeo ya pili bora yamepigwa mstari. ∆Abs na ∆Rel zinaonyesha uboreshaji kamili na uboreshaji linganishi kuliko modeli za msingi, huku rangi ya zambarau ikiangazia mafanikio bora ya Qwen.

## ▷ Jambo la 1: Unyeti wa Ubora na Kiwango

Kutumia data sintetiki na seti za data zenye hoja zilizopangwa kama vile Hisabati na Msimbo huboresha ujumla wa CPT. Kwa modeli kubwa zaidi (12B+), data sintetiki ya ubora wa juu ni daraja lenye ufanisi zaidi kuliko korasi sambamba zenye kelele.

## 5.2 Athari ya Uchaguzi wa Modeli na Ukuaji

Jedwali la 3 linaonyesha matokeo ya kutumia kichocheo cha CMS katika usanifu mbalimbali wa modeli na ukubwa wa modeli.

"Zero-to-Hero" Athari katika Qwen 3 Matokeo ya kuvutia zaidi ni ongezeko la utendaji katika mfululizo wa Qwen 3, na maboresho linganishi ya 74.4% (4B), 76.5% (8B) na 57.8% (14B) juu ya modeli zao za msingi, wakati mfululizo wa Gemma 3 ulipata uboreshaji linganishi wa 18.8% (4B) na 7.3% (12B). Tunaita hii athari ya "Zero-to-Hero". Licha ya usaidizi mdogo rasmi kwa lugha za Afrika na utendaji dhaifu zaidi wa msingi (wastani wa Qwen 3 8B: 33.47), AfriqueQwen inaonyesha faida za juu zaidi linganishi, ikizishinda vibadala vya AfriqueGemma vya ukubwa sawa kwenye kazi zote isipokuwa tafsiri (Flores), ambapo mafunzo ya awali ya lugha nyingi asilia ya Gemma hutoa faida inayotarajiwa. Tunapanua uchambuzi huu kwa familia pana ya Qwen ya 4B katika Sehemu ya 5.5. Na cha kushangaza zaidi, AfriqueQwen-14B (63.58) inaizidi Gemma 3 27B (60.71) kwa jumla ya pointi +2.87, ikiwa na faida kubwa kwenye AfriMGSM (+9.64) na Flores (+15.36), licha ya kuwa na ukubwa usiozidi nusu yake.

Matokeo haya yanapendekeza kuwa modeli za Qwen 3 kwa kiasi kikubwa huhifadhi utendaji wao wa Lugha zenye Rasilimali Nyingi (HRLs) zinapobadilishwa kwa Lugha zenye Rasilimali Chache (LRLs) kupitia CPT. Kwa kupatana na ripoti ya kiufundi ya Qwen 3, Qwen 3 14B inaizidi Gemma 3 12B kwenye HRLs. Tunadhania kuwa Qwen 3 inanufaika kutokana na uwezo imara zaidi wa kujibadilisha kwa haraka uliofichika ambao unafunguliwa kwa ufanisi zaidi kupitia CPT, ikionyesha kuwa maarifa ya awali ya modeli msingi imara ya HRL ni muhimu zaidi kwa ubadilishaji kati ya lugha kuliko uzoefu wa awali wa lugha.

Ulinganisho na LLMs Nyingine za Kiafrika za CPT Ikilinganishwa na Lugha-Llama-8B-wura (Buzaaba et al., 2025b), iliyobadilishwa kwa kutumia data ya lugha moja ya WURA pekee (Oladipo et al., 2023) kwenye msingi uleule wa Llama 3.1 8B, AfriqueLlama inaonyesha alama karibu na Lugha, na inaizidi katika kazi 4 kati ya 7, hasa hoja (MGSM: 17.51 dhidi ya 9.46) na tafsiri (Flores: 63.60 dhidi ya 49.90).

Athari Ndogo za Ukubwa wa Modeli Kama ilivyotarajiwa, uboreshaji linganishi kutoka CPT unapungua kadri ukubwa wa modeli unavyoongezeka (Gemma 4B: +18.8% dhidi ya 12B: +7.3%) kwa mchanganyiko uleule wa data zoezi, ikipatana na sheria za kuongeza ukubwa katika kazi za awali (Ye et al., 2024; He et al., 2024). Hata hivyo, hata kwenye vigezo vya 14B, Qwen inaonyesha mafanikio makubwa (+57.8%), ikionyesha nafasi kubwa ya kubadilishwa kwa lugha za Kiafrika.

p07-01.png

Kielelezo 1: Ulinganisho wa utendaji katika vikundi vya lugha: PT ya Rasilimali Nyingi (Kiingereza), PT ya Kiafrika, na Non-PT ya Kiafrika. Tunaripoti alama ya wastani katika vigezo vyote ukiondoa Flores. Pau zenye mistari zinawakilisha modeli msingi, huku pau imara zinawakilisha modeli zao zilizobadilishwa za Afrique. Thamani zilizo juu ya pau zinaonyesha uboreshaji kamili (∆) baada ya ubadilishaji.

p07-02.png

Jedwali la 4: Ulinganisho wa utendaji wa Lugha yenye Rasilimali Nyingi (HRL) kati ya modeli za msingi na modeli zilizorekebishwa za Afrique. Thamani nyekundu zinaonyesha kushuka kwa utendaji, zikionyesha ubadilishanaji wakati wa kurekebisha modeli kwa lugha za Afrika. ∆% inaashiria tofauti linganishi.

## ▷ Hitimisho la 2: Uwezo wa Msingi Una Umuhimu

"Uwezo imara" wa modeli msingi ni kianzio chenye nguvu zaidi kwa CPT kuliko "ufunikaji wake wa lugha." Mielekeo imara ya uwezo wa msingi inaweza kuhamishwa kwa ufanisi kwa lugha mpya kwa mchanganyiko wa data wa ubora wa juu.

## 5.3 Uchambuzi wa lugha

Hapa, tunachambua athari za CPT katika viwango vitatu vya rasilimali za lugha (Kielelezo 1): Lugha ya Rasilimali Nyingi Iliyofunzwa Awali (HRL-PT) — Kiingereza ambacho kimewakilishwa vizuri katika mafunzo ya awali ya modeli msingi; lugha za Kiafrika Zilizofunzwa Awali (Afr-PT) zilizojumuishwa katika korasi yetu ya CPT (kwa mfano, Kiswahili, Kiamhara); na lugha za Kiafrika Zisizofunzwa Awali (Afr-NPT) ambazo hazipo katika mafunzo ya msingi na ya CPT (kwa mfano, Ewe, Lingala). Kielelezo 1 kinaonyesha matokeo makuu matatu: (1) Mafanikio yaliyolengwa kwa lugha za Afr-PT. Modeli zote zinaonyesha maboresho makubwa kwa lugha za Afrika zinazofunikwa na CPT, huku Qwen 3 8B ikipata faida kubwa zaidi (+ pointi 24.9). (2) Uhamisho mdogo kwa lugha zisizoonekana. Utendaji kwenye lugha za Afr-NPT unasalia bila kubadilika kwa kiasi kikubwa kwa modeli nyingi, ikionyesha kwamba CPT inanufaisha hasa lugha zilizofunikwa kwa uwazi. Kwa kuvutia, AfriqueQwens zinaonyesha uhamishaji chanya wa wastani (+4.4, +2.7), ikipendekeza kwamba modeli za CPT zinatumia uhamishaji kati ya lugha kutoka lugha zinazohusiana za familia moja k.m. Lingala inaweza kufaidika na lugha nyingine za Kibantu (kama Kiswahili & Kinyarwanda) hata wakati hazijafunikwa. (3) Usahaulifu mdogo wa maafa kwa HRLs Ingawa modeli nyingi zinaonyesha kupungua kwa HRL, Qwen 3 8B inadumisha karibu usawa (+0.2), ikionyesha kwamba kwa msingi imara wa HRL, CPT inaweza kuimarisha lugha zenye rasilimali chache bila kutoa dhabihu utendaji mwingi wa lugha zenye rasilimali nyingi. Hii inaungwa mkono zaidi na ongezeko la +10.6 la AfriqueQwen-14B kwenye lugha za Afr-PT na hasara ya -3.2 tu kwenye HRL. Kwa ujumla, mchanganyiko wa uwezo wa awali wa modeli na muundo wa data ya CPT unaruhusu kusawazisha maboresho katika LRLs huku ukidhibiti uharibifu katika HRLs.

## ▷ Jambo la 3: Vikomo vya Uhamishaji wa Lugha

"CPT inapendelea lugha zilizoonekana katika mchanganyiko wa data." Kujumuisha HRL katika mchanganyiko wa data ya CPT kunapunguza usahaulifu wa ghafla kwenye HRL, lakini kunatoa uhamishaji mdogo kwa lugha ambazo hazijaonekana.

Uharibifu wa HRL katika modeli Jedwali la 4 unabainisha usahaulifu wa ghafla kwenye Kiingereza na Kifaransa. Ikilinganishwa na mafanikio makubwa ya lugha za Afrika (hadi +76.5% katika Jedwali la 3), kushuka kwa utendaji wa HRL kunadhibitiwa lakini kunastahili kuzingatiwa. Llama 3.1 8B inaonyesha kushuka kwa wastani mkali zaidi (-10.2% linganishi), ikifuatiwa na modeli za Gemma 3 (-5.6% hadi -6.2%). Kinyume chake, mfululizo wa Qwen 3 unaonyesha uharibifu mdogo zaidi wa wastani wa HRL (-1.6% kwa 8B, -3.8% kwa 14B), ukionyesha kuwa ni bora kidogo katika kuzuia usahaulifu wa ghafla.

p08-01.png

Jedwali la 5: Uboreshaji wa wastani wa utendaji kwa lugha katika vigezo vyote kwenye lugha zilizofunikwa na CPT. Thamani za kijani zinaonyesha mafanikio baada ya urekebishaji wa Afrique. Herufi nzito na mstari wa chini zinaashiria uboreshaji bora na wa pili bora kwa kila lugha.

Uchambuzi wa Kina kuhusu Lugha za Afr-PT Jedwali la 5 linatoa uchanganuzi wa kina katika lugha 11 za Afrika zilizofunikwa na CPT, zikiwa zimekadiriwa wastani katika kazi. Mafanikio ni thabiti katika lugha na miundo yote, huku lugha nyingi zenye rasilimali chache zikinufaika zaidi: Oromo (orm) na Yoruba (yor) zinaonyesha deltas za juu zaidi (k.m., +16.1 na +17.2 kwa AfriqueGemma-4B). Kinyume chake, Kiswahili (swa) kinaonyesha ongezeko la wastani zaidi (+1.7 hadi +20.8). Kwa Qwen 3, maboresho ni ya kushangaza zaidi: AfriqueQwen-8B inazidi pointi +25 kamili katika lugha 10 kati ya 11, ikifikia kilele cha +37.1 katika Kihausa. Hii inathibitisha dhana yetu kwamba lugha zilizokuwa zikiwakilishwa kidogo hapo awali zinanufaika zaidi kutokana na mchanganyiko wetu wa data. Matokeo ya kina zaidi katika lugha na kazi zote yanawasilishwa katika Kiambatisho D.

## 5.4 Tafsiri ya Kiwango cha Hati

Ili kutathmini kama modeli zetu zenye urefu wa mfuatano wa vipashio msingi 16K zinaboresha tafsiri ya muktadha mrefu, tunapima kiwango kwenye AFRIDOC-MT (Alabi et al., 2025) (kikoa cha afya), korasi sambamba ya kiwango cha hati inayoshughulikia Kiingereza na lugha tano za Afrika (Kiamhara, Kihausa, Kiswahili, Kiyoruba, Kizulu). Tunatumia hati bandia zenye k = 10 sentensi na kuripoti alama za chrF za kiwango cha hati (d-chrF) kwa kutumia mifano mitatu. Jedwali la 6 linaonyesha kuwa modeli zote za AfriqueLLM zinafaulu katika tafsiri ya kiwango cha hati licha ya kutoona data zoezi za AFRIDOC-MT wakati wa CPT. Tunalinganisha utendaji na msingi wa Llama 3.1 SFT₁₀ ambao uliboreshwa kwa maelekezo kwenye hati 4,060 za afya (812 kwa kila jozi ya lugha).

p08-02.png

Jedwali 6: Tafsiri ya kiwango cha hati (d-chrF, k = 10) kwenye kikoa cha afya cha AFRIDOC-MT kwa kutumia mifano 3. Msingi: Llama 3.1 8B SFT₁₀—iliyoboreshwa kwa mafunzo kwenye hati 4K kutoka AFRIDOC-MT (Alabi et al., 2025).

Kwa eng→xx, AfriqueGemma-12B inafikia wastani bora (60.2), ikizidi modeli ya SFT mahususi ya kazi (47.8) kwa pointi +12.4. AfriqueQwen-14B (59.2) na AfriqueLlama-8B (58.5) pia zinazidi kwa kiasi kikubwa msingi wa SFT, zikionyesha kuwa CPT inatoa uwezo thabiti wa tafsiri ya muktadha mrefu.

Kwa xx→eng, AfriqueQwen-14B inaongoza kwa 73.5, ikifuatiwa kwa karibu na AfriqueGemma-12B (73.3). Hasa, zote mbili zinazidi modeli ya SFT₁₀ mahususi ya kazi (68.0), zikionyesha kuwa mafunzo ya jumla ya CPT yanaweza hata kuzidi uboreshaji wa ndani ya kikoa kwa mielekeo fulani ya tafsiri.

p09-01.png

Jedwali 7: Familia ya Qwen3. Jumla ni wastani wa kazi 7 (vigezo vyote kutoka Jedwali 3). ∆ na ∆% zinaashiria faida kamili na linganishi juu ya modeli msingi husika. Herufi nzito inaashiria bora kati ya vibadala vya 4B Qwen Afrique. †Linganishi na AfriqueQwen3.5-4B (yenye vipashio msingi 5B+5B vya Code/Math vilivyochukua nafasi ya vipashio msingi 1B+1B asili vya Code/Math).

## 5.5 Familia ya Qwen3: Kutoka kwa Uwezo Mdogo wa Lugha Nyingi hadi Modeli Msingi ya Lugha Nyingi

Ili kuchunguza mwingiliano kati ya ufunikaji wa lugha nyingi wa modeli msingi na muundo wa mchanganyiko wa data katika kiwango kidogo, mfululizo wa Qwen 3 na 3.5 unatoa ulinganisho bora, kwani zinashiriki usanifu sawa lakini zinatofautiana katika wigo wa mafunzo ya awali ya lugha nyingi. Jedwali la 7 linalinganisha Qwen 3 4B (ufunikaji mdogo wa lugha nyingi) na Qwen 3.5 4B (msaada uliopanuliwa wa lugha).

Kubadili kutoka Qwen 3 4B hadi msingi wa Qwen 3.5 4B wenye lugha nyingi zaidi kunapandisha kwa kiasi kikubwa kiwango cha kuanzia (31.49 → 46.01), jambo ambalo linatafsiriwa kuwa alama kamili ya juu zaidi baada ya CPT (AfriqueQwen3.5-4B: 57.12 dhidi ya AfriqueQwen-4B: 54.94) lakini faida ndogo linganishi (+24.2% dhidi ya +74.4%). Maarifa yenye nguvu zaidi ya lugha nyingi yanaboresha tafsiri (Flores: 63.55 dhidi ya 59.82) na kazi za uelewa wa lugha (AfriMMLU: 43.66 dhidi ya 43.04), lakini yanadhoofisha kidogo AfriMGSM inayolenga hisabati (30.47 dhidi ya 33.09). Kuongeza bajeti ya msimbo na hisabati kutoka vipashio msingi 1B+1B hadi vipashio msingi 5B+5B (EXTENDEDCM) kunarejesha kwa kiasi kikubwa pengo hili kwenye AfriMGSM (30.47 → 34.17) huku pia kukitoa mafanikio thabiti kwenye AfriMMLU (43.66 → 45.26) na AfriXNLI (41.05 → 41.94), na kusukuma alama ya jumla hadi 58.26—inayolinganishwa na AfriqueGemma-12B (58.82) kwa theluthi moja ya idadi ya vigezo.

Hii inathibitisha kwamba maarifa thabiti ya lugha nyingi yananufaisha hasa kazi zinazohitaji maarifa ya lugha kwa wingi kama vile tafsiri—muundo ulioonekana katika mfululizo wote wa Gemma 3 na Qwen 3.5 4B. Wakati huo huo, kushuka kwa hoja za hisabati kunaweza kurejeshwa kwa kuongeza data zaidi maalum kwa kikoa. Hasa, EXTENDEDCM inaboresha vipimo vingi huku ikileta upungufu mdogo tu kwenye Flores, ikionyesha kwamba data za msimbo na hisabati zinaendelea kuwa na manufaa kwa upana katika kazi zote, sanjari na matokeo kutoka kwa uondoaji vipengele wa mchanganyiko wetu wa data (Sehemu ya 5.1).

## 6 Hitimisho

Tunawasilisha AfriqueLLM, mkusanyiko wa LLM zilizorekebishwa kwa lugha 20 za Afrika kupitia CPT bora kwenye vipashio msingi bilioni 26. Matokeo yetu muhimu ni: (1) mchanganyiko wa data ni muhimu zaidi—kuchanganya maandishi ya lugha moja na msimbo, hisabati, na data sintetiki (CMS) hutoa matokeo ya hali ya juu huku ikihifadhi hoja; (2) uwezo imara wa modeli msingi unashinda ufunikaji wa lugha nyingi—Qwen 3, licha ya usaidizi mdogo wa lugha za Afrika, inafikia utendaji wa juu zaidi baada ya CPT, huku AfriqueQwen-14B (63.58) ikizidi Gemma 3 27B (60.71) kwa ukubwa chini ya nusu; na (3) data sintetiki ya ubora wa juu hutoa daraja linaloweza kupanuka kwa lugha zenye rasilimali chache, huku AfriqueQwen-14B ikizidi 54B NLLB-MoE kwenye tafsiri. Tutatoa modeli zetu ili kuendeleza utafiti wa AI wa lugha za Afrika.

Kama kazi ya baadaye, tunapanga kufanya uchunguzi na uchambuzi wa kina zaidi kuhusu kwa nini modeli za mfululizo wa Qwen 3 hutoa uboreshaji mkubwa kama huu baada ya CPT, kuliko usanifu sawa kama vile Gemma 3.

## 7 Mapungufu

Vikwazo vya Wigo. Utafiti wetu una vikwazo kadhaa vya ufunikaji: (1) Ufunikaji wa lugha: Tunafunika lugha 20 za Afrika, na kuacha mamia bila kusaidiwa—lugha zilizo na uwepo mdogo wa kidijitali zinasalia kuwa changamoto. (2) Kiwango cha modeli: Vikwazo vya rasilimali vilipunguza majaribio kwa vigezo vya 14B; modeli kubwa zaidi (30B+) zinaweza kuonyesha mienendo tofauti ya urekebishaji na uwezekano wa utendaji bora, kama "Qwen3-30B-A3B-Base" na "Gemma 3 27b PT" na uwezekano wa utendaji bora, kama "Qwen3-30B-A3B-Base" na "Gemma 3 27b PT". (3) Hatua ya mafunzo: Tunalenga CPT ya modeli msingi bila urekebishaji wa maelekezo—upungufu wa data ya maelekezo ya ubora wa juu kwa lugha za Afrika unasalia kuwa kikwazo kwa utumaji wa mkondo wa chini. (4) Vigezo vya juu: Kuongeza hadi 12B+ huzuia utafutaji kamili; tulitegemea kanuni kutoka kwa modeli ndogo, ambayo huenda isiwe bora katika usanifu mbalimbali.

Uthabiti na Ufanisi wa Mafunzo. Tuliona miinuko ya vipindi ya kawaida ya gradient wakati wa mafunzo, ikipendekeza kukosekana kwa uthabiti wa uboreshaji uliofichika. Ingawa haya hayakusababisha mkengeuko, kazi za baadaye zinaweza kuchunguza viboreshaji vya matrix kama Muon (Liu et al., 2025) kwa uthabiti ulioboreshwa. Mfumo wetu unafikia 31–34% Matumizi ya FLOPs za Modeli (Kiambatisho B.3), yenye ushindani kwa mipangilio ya madhumuni ya jumla lakini ikiacha nafasi ya kuboreshwa kupitia mifumo maalum kama Megatron-LM (Shoeybi et al., 2019).

## 8 Shukrani

Utafiti huu uliungwa mkono kwa sehemu na Baraza la Utafiti wa Sayansi Asilia na Uhandisi (NSERC) la Kanada. Kazi hii iliungwa mkono kwa sehemu na mikopo ya udhamini ya Azure iliyotolewa na Maabara ya Utafiti ya AI for Good ya Microsoft. Tunashukuru kwa msaada kutoka IVADO na Mfuko wa Ubora wa Utafiti wa Kwanza wa Kanada.

## Maelezo

1 Mkusanyiko wa AfriqueLLM https://huggingface.co/collections/McGill-NLP/afriquellm

2 Hesabu zote za vipashio msingi zilizoripotiwa katika makala hii zimekokotolewa kwa kutumia kitokenishaji cha Gemma 3.

4 Kwa utafiti wa uondoaji vipengele wa mchanganyiko wa data, tunatumia mfumo wa nyuma wa HuggingFace pamoja na lm-eval kwa usahihi, huku vigezo vingine vyote vikitumia vLLM ili kupunguza gharama za ukokotoaji. Kwa hivyo, mielekeo linganishi inalingana, lakini alama kamili zinaweza kutofautiana kati ya Jedwali 2 na Jedwali 3.

3 Lugha zinazoungwa mkono na Qwen 3 https://qwenlm.github.io/blog/qwen3/#key-features

5 Pengine kwa sababu ilifunzwa awali kwa lugha 119

## Marejeo

Marah Abdin, Jyoti Aneja, Harkirat Behl, Sébastien Bubeck, Ronen Eldan, Suriya Gunasekar, Michael Harrison, Russell J. Hewett, Mojan Javaheripi, Piero Kauffmann, James R. Lee, Yin Tat Lee, Yuanzhi Li, Weishung Liu, Caio C. T. Mendes, Anh Nguyen, Eric Price, Gustavo de Rosa, Olli Saarikivi, and 8 others. 2024. Phi-4 technical report.

Ife Adebara, Hawau Olamide Toyin, Nahom Tesfu Ghebremichael, AbdelRahim A. Elmadany, and Muhammad Abdul-Mageed. 2025. Where are we? evaluating LLM performance on African languages. In Proceedings of the 63rd Annual Meeting of the Association for Computational Linguistics (Volume 1: Long Papers), pages 32704–32731, Vienna, Austria. Association for Computational Linguistics.

David Adelani, Hannah Liu, Xiaoyu Shen, Nikita Vassilyev, Jesujoba Alabi, Yanke Mao, Haonan Gao, and En-Shiun Lee. 2024a. SIB-200: A simple, inclusive, and big evaluation dataset for topic classification in 200+ languages and dialects. In Proceedings of the 18th Conference of the European Chapter of the Association for Computational Linguistics (Volume 1: Long Papers), pages 226–245, St. Julian's, Malta. Association for Computational Linguistics.

David Adelani, Hannah Liu, Xiaoyu Shen, Nikita Vassilyev, Jesujoba Alabi, Yanke Mao, Haonan Gao, and En-Shiun Lee. 2024b. SIB-200: A simple, inclusive, and big evaluation dataset for topic classification in 200+ languages and dialects. In Proceedings of the 18th Conference of the European Chapter of the Association for Computational Linguistics (Volume 1: Long Papers), pages 226–245, St. Julian's, Malta. Association for Computational Linguistics.

David Ifeoluwa Adelani, Jessica Ojo, Israel Abebe Azime, Zhuang Yun Jian, Jesujoba Oluwadara Alabi, Xuanli He, Millicent Ochieng, Sara Hooker, Andiswa Bukula, En-Shiun Annie Lee, Chiamaka Chukwuneke, Happy Buzaaba, and 1 others. 2024c. Irokobench: A new benchmark for african languages in the age of large language models. ArXiv, abs/2406.03368.

David Ifeoluwa Adelani, Jessica Ojo, Israel Abebe Azime, Jian Yun Zhuang, Jesujoba Oluwadara Alabi, Xuanli He, Millicent Ochieng, Sara Hooker, Andiswa Bukula, En-Shiun Annie Lee, Chiamaka Ijeoma Chukwuneke, Happy Buzaaba, Blessing Kudzaishe Sibanda, Godson Koffi Kalipe, Jonathan Mukiibi, Salomon Kabongo Kabenamualu, Foutse Yuehgoh, Mmasibidi Setaka, Lolwethu Ndolela, and 8 others. 2025. IrokoBench: A new benchmark for African languages in the age of large language models. In Proceedings of the 2025 Conference of the Nations of the Americas Chapter of the Association for Computational Linguistics: Human Language Technologies (Volume 1: Long Papers), pages 2732–2757, Albuquerque, New Mexico. Association for Computational Linguistics.

Jesujoba O. Alabi, David Ifeoluwa Adelani, Marius Mosbach, and Dietrich Klakow. 2022a. Adapting pre-trained language models to African languages via multilingual adaptive fine-tuning. In Proceedings of the 29th International Conference on Computational Linguistics, pages 4336–4349, Gyeongju, Republic of Korea. International Committee on Computational Linguistics.

Jesujoba O. Alabi, David Ifeoluwa Adelani, Marius Mosbach, and Dietrich Klakow. 2022b. Adapting pre-trained language models to African languages via multilingual adaptive fine-tuning. In Proceedings of the 29th International Conference on Computational Linguistics, pages 4336–4349, Gyeongju, Republic of Korea. International Committee on Computational Linguistics.

Jesujoba O. Alabi, Israel Abebe Azime, Miaoran Zhang, Cristina España-Bonet, Rachel Bawden, Dawei Zhu, David Ifeoluwa Adelani, Clement Oyeleke Odoje, Idris Akinade, Iffat Maab, Davis David, Shamsuddeen Hassan Muhammad, Neo Putini, David O. Ademuyiwa, Andrew Caines, and Dietrich Klakow. 2025. Afridoc-mt: Document-level mt corpus for african languages.

Loubna Ben allal, Anton Lozhkov, Elie Bakouch, Gabriel Martin Blazquez, Guilherme Penedo, Lewis Tunstall, Andrés Marafioti, Agustín Piqueres Lajarín, Hynek Kydlíček, Vaibhav Srivastav, Joshua Lochner, Caleb Fahlgren, Xuan Son NGUYEN, Ben Burtenshaw, Clémentine Fourrier, Haojun Zhao, Hugo Larcher, Mathieu Morlon, Cyril Zakka, and 3 others. 2025a. SmolLM2: When smol goes big - data-centric training of a fully open small language model. In Second Conference on Language Modeling.

Loubna Ben allal, Anton Lozhkov, Elie Bakouch, Gabriel Martin Blazquez, Guilherme Penedo, Lewis Tunstall, Andrés Marafioti, Agustín Piqueres Lajarín, Hynek Kydlíček, Vaibhav Srivastav, Joshua Lochner, Caleb Fahlgren, Xuan Son NGUYEN, Ben Burtenshaw, Clémentine Fourrier, Haojun Zhao, Hugo Larcher, Mathieu Morlon, Cyril Zakka, and 3 others. 2025b. SmolLM2: When smol goes big - data-centric training of a fully open small language model. In Second Conference on Language Modeling.

Loubna Ben Allal, Anton Lozhkov, Elie Bakouch, Gabriel Martín Blázquez, Guilherme Penedo, Lewis Tunstall, Andrés Marafioti, Hynek Kydlíček, Agustín Piqueres Lajarín, Vaibhav Srivastav, Joshua Lochner, Caleb Fahlgren, Xuan-Son Nguyen, Clémentine Fourrier, Ben Burtenshaw, Hugo Larcher, Haojun Zhao, Cyril Zakka, Mathieu Morlon, and 3 others. 2025. Smollm2: When smol goes big - data-centric training of a small language model. Preprint, arXiv:2502.02737.

Viraat Aryabumi, Yixuan Su, Raymond Ma, Adrien Morisot, Ivan Zhang, Acyr Locatelli, Marzieh Fadaee, Ahmet Üstün, and Sara Hooker. 2024. To code, or not to code? exploring impact of code in pre-training. arXiv preprint arXiv:2408.10914.

Viraat Aryabumi, Yixuan Su, Raymond Ma, Adrien Morisot, Ivan Zhang, Acyr Locatelli, Marzieh Fadaee, Ahmet Üstün, and Sara Hooker. 2025. To code or not to code? exploring impact of code in pre-training. In The Thirteenth International Conference on Learning Representations.

Elie Bakouch, Loubna Ben Allal, Anton Lozhkov, Nouamane Tazi, Lewis Tunstall, Carlos Miguel Patiño, Edward Beeching, Aymeric Roucher, Aksel Joonas Reedi, Quentin Gallouédec, Kashif Rasul, Nathan Habib, Clémentine Fourrier, Hynek Kydlicek, Guilherme Penedo, Hugo Larcher, Mathieu Morlon, Vaibhav Srivastav, Joshua Lochner, and 4 others. 2025. SmolLM3: smol, multilingual, long-context reasoner. https://huggingface.co/blog/smollm3.

Lucas Bandarkar, Davis Liang, Benjamin Muller, Mikel Artetxe, Satya Narayan Shukla, Donald Husa, Naman Goyal, Abhinandan Krishnan, Luke Zettlemoyer, and Madian Khabsa. 2024. The belebele benchmark: a parallel reading comprehension dataset in 122 language variants. In Proceedings of the 62nd Annual Meeting of the Association for Computational Linguistics (Volume 1: Long Papers), pages 749–775, Bangkok, Thailand. Association for Computational Linguistics.

Tom Brown, Benjamin Mann, Nick Ryder, Melanie Subbiah, Jared D Kaplan, Prafulla Dhariwal, Arvind Neelakantan, Pranav Shyam, Girish Sastry, Amanda Askell, Sandhini Agarwal, Ariel Herbert-Voss,

Gretchen Krueger, Tom Henighan, Rewon Child, Aditya Ramesh, Daniel Ziegler, Jeffrey Wu, Clemens Winter, and 12 others. 2020. Language models are few-shot learners. In Advances in Neural Information Processing Systems, volume 33, pages 1877–1901. Curran Associates, Inc.

Happy Buzaaba, Alexander Wettig, David Ifeoluwa Adelani, and Christiane Fellbaum. 2025a. Lugha-llama: Adapting large language models for african languages. arXiv preprint arXiv:2504.06536.

Happy Buzaaba, Alexander Wettig, David Ifeoluwa Adelani, and Christiane Fellbaum. 2025b. Lugha-llama: Adapting large language models for african languages.

Ethan C. Chau and Noah A. Smith. 2021. Specializing multilingual language models: An empirical study. In Proceedings of the 1st Workshop on Multilingual Representation Learning, pages 51–61, Punta Cana, Dominican Republic. Association for Computational Linguistics.

Hyung Won Chung, Xavier Garcia, Adam Roberts, Yi Tay, Orhan Firat, Sharan Narang, and Noah Constant. 2023. Unimax: Fairer and more effective language sampling for large-scale multilingual pretraining. In The Eleventh International Conference on Learning Representations.

Gheorghe Comanici, Eric Bieber, Mike Schaekermann, Ice Pasupat, Noveen Sachdeva, Inderjit Dhillon, Marcel Blistein, Ori Ram, Dan Zhang, Evan Rosen, and 1 others. 2025. Gemini 2.5: Pushing the frontier with advanced reasoning, multimodality, long context, and next generation agentic capabilities. arXiv preprint arXiv:2507.06261.

Jacob Devlin, Ming-Wei Chang, Kenton Lee, and Kristina Toutanova. 2019. BERT: Pre-training of deep bidirectional transformers for language understanding. In Proceedings of the 2019 Conference of the North American Chapter of the Association for Computational Linguistics: Human Language Technologies, Volume 1 (Long and Short Papers), pages 4171–4186, Minneapolis, Minnesota. Association for Computational Linguistics.

Leo Gao, Jonathan Tow, Baber Abbasi, Stella Biderman, Sid Black, Anthony DiPofi, Charles Foster, Laurence Golding, Jeffrey Hsu, Alain Le Noac'h, Haonan Li, Kyle McDonell, Niklas Muennighoff, Chris Ociepa, Jason Phang, Laria Reynolds, Hailey Schoelkopf, Aviya Skowron, Lintang Sutawika, and 5 others. 2024. A framework for few-shot language model evaluation.

Naman Goyal, Cynthia Gao, Vishrav Chaudhary, Peng-Jen Chen, Guillaume Wenzek, Da Ju, Sanjana Krishnan, Marc'Aurelio Ranzato, Francisco Guzmán, and Angela Fan. 2022. The Flores-101 evaluation benchmark for low-resource and multilingual machine translation. Transactions of the Association for Computational Linguistics, 10:522–538.

Kshitij Gupta, Benjamin Thérien, Adam Ibrahim, Mats Leon Richter, Quentin Gregory Anthony, Eugene Belilovsky, Irina Rish, and Timothée Lesort. 2023a. Continual pre-training of large language models: How to re-warm your model? In Workshop on Efficient Systems for Foundation Models @ ICML2023.

Kshitij Gupta, Benjamin Thérien, Adam Ibrahim, Mats Leon Richter, Quentin Gregory Anthony, Eugene Belilovsky, Irina Rish, and Timothée Lesort. 2023b. Continual pre-training of large language models: How to re-warm your model? In Workshop on Efficient Systems for Foundation Models @ ICML2023.

Suchin Gururangan, Ana Marasović, Swabha Swayamdipta, Kyle Lo, Iz Beltagy, Doug Downey, and Noah A. Smith. 2020a. Don't stop pretraining: Adapt language models to domains and tasks. In Proceedings of the 58th Annual Meeting of the Association for Computational Linguistics, pages 8342–8360, Online. Association for Computational Linguistics.

Suchin Gururangan, Ana Marasović, Swabha Swayamdipta, Kyle Lo, Iz Beltagy, Doug Downey, and Noah A. Smith. 2020b. Don't stop pretraining: Adapt language models to domains and tasks. In Proceedings of the 58th Annual Meeting of the Association for Computational Linguistics, pages 8342–8360, Online. Association for Computational Linguistics.

Yifei He, Alon Benhaim, Barun Patra, Praneetha Vaddamanu, Sanchit Ahuja, Parul Chopra, Vishrav Chaudhary, Han Zhao, and Xia Song. 2024. Scaling laws for multilingual language models.

Dan Hendrycks, Collin Burns, Steven Basart, Andy Zou, Mantas Mazeika, Dawn Song, and Jacob Steinhardt. 2021. Measuring massive multitask language understanding. In International Conference on Learning Representations.

Pin-Lun Hsu, Yun Dai, Vignesh Kothapalli, Qingquan Song, Shao Tang, Siyu Zhu, Steven Shimizu, Shivam Sahni, Haowen Ning, Yanning Chen, and Zhipeng Wang. 2025. Liger-kernel: Efficient triton kernels for LLM training. In Championing Open-source DEvelopment in ML Workshop @ ICML25.

Adam Ibrahim, Benjamin Thérien, Kshitij Gupta, Mats L. Richter, Quentin Anthony, Timothée Lesort, Eugene Belilovsky, and Irina Rish. 2024. Simple and scalable strategies to continually pre-train large language models.

Aaron Jaech, Adam Kalai, Adam Lerer, Adam Richardson, Ahmed El-Kishky, Aiden Low, Alec Helyar, Aleksander Madry, Alex Beutel, Alex Carney, and 1 others. 2024. Openai o1 system card. arXiv preprint arXiv:2412.16720.

Shaoxiong Ji, Zihao Li, Jaakko Paavola, Indraneil Paul, Hengyu Luo, and Jörg Tiedemann. 2025a. Massively multilingual adaptation of large language models using bilingual translation data. arXiv preprint arXiv:2506.00469.

Shaoxiong Ji, Zihao Li, Jaakko Paavola, Indraneil Paul, Hengyu Luo, and Jörg Tiedemann. 2025b. Massively multilingual adaptation of large language models using bilingual translation data. arXiv preprint arXiv:2506.00469.

Raviraj Joshi, Kanishk Singla, Anusha Kamath, Raunak Kalani, Rakesh Paul, Utkarsh Vaidya, Sanjay Singh Chauhan, Niranjan Wartikar, and Eileen Long. 2024. Adapting multilingual llms to low-resource languages using continued pre-training and synthetic corpus. arXiv preprint arXiv:2410.14815.

Jared Kaplan, Sam McCandlish, Tom Henighan, Tom B. Brown, Benjamin Chess, Rewon Child, Scott Gray, Alec Radford, Jeffrey Wu, and Dario Amodei. 2020. Scaling laws for neural language models. CoRR, abs/2001.08361.

Sneha Kudugunta, Isaac Caswell, Biao Zhang, Xavier Garcia, Christopher A. Choquette-Choo, Katherine Lee, Derrick Xin, Aditya Kusupati, Romi Stella, Ankur Bapna, and Orhan Firat. 2023. Madlad-400: A multilingual and document-level large audited dataset. Preprint, arXiv:2309.04662.

Woosuk Kwon, Zhuohan Li, Siyuan Zhuang, Ying Sheng, Lianmin Zheng, Cody Hao Yu, Joseph E. Gonzalez, Hao Zhang, and Ion Stoica. 2023. Efficient memory management for large language model serving with pagedattention. In Proceedings of the ACM SIGOPS 29th Symposium on Operating Systems Principles.

Senyu Li, Jiayi Wang, Felermino D. M. A. Ali, Colin Cherry, Daniel Deutsch, Eleftheria Briakou, Rui Sousa-Silva, Henrique Lopes Cardoso, Pontus Stenetorp, and David Ifeoluwa Adelani. 2025a. SSA-COMET: Do LLMs outperform learned metrics in evaluating MT for under-resourced African languages? In Proceedings of the 2025 Conference on Empirical Methods in Natural Language Processing, pages 12990–13009, Suzhou, China. Association for Computational Linguistics.

Zihao Li, Shaoxiong Ji, Hengyu Luo, and Jörg Tiedemann. 2025b. Rethinking multilingual continual pre-training: Data mixing for adapting LLMs across languages and resources. In Second Conference on Language Modeling.

Jingyuan Liu, Jianlin Su, Xingcheng Yao, Zhejun Jiang, Guokun Lai, Yulun Du, Yidao Qin, Weixin Xu, Enzhe Lu, Junjie Yan, Yanru Chen, Huabin Zheng, Yibo Liu, Shaowei Liu, Bohong Yin, Weiran He, Han Zhu, Yuzhi Wang, Jianzhou Wang, and 9 others. 2025. Muon is scalable for llm training.

Ivan Moshkov, Darragh Hanley, Ivan Sorokin, Shubham Toshniwal, Christof Henkel, Benedikt Schifferer, Wei Du, and Igor Gitman. 2025. Aimo-2 winning solution: Building state-of-the-art mathematical reasoning models with openmathreasoning dataset. arXiv preprint arXiv:2504.16891.

Xuan-Phi Nguyen, Wenxuan Zhang, Xin Li, Mahani Aljunied, Zhiqiang Hu, Chenhui Shen, Yew Ken Chia, Xingxuan Li, Jianyu Wang, Qingyu Tan, Liying Cheng, Guanzheng Chen, Yue Deng, Sen Yang, Chaoqun Liu, Hang Zhang, and Lidong Bing. 2024. SeaLLMs - large language models for Southeast Asia. In Proceedings of the 62nd Annual Meeting of the Association for Computational Linguistics (Volume 3: System Demonstrations), pages 294–304, Bangkok, Thailand. Association for Computational Linguistics.

NLLB Team, Marta R. Costa-jussà, James Cross, Onur Çelebi, Maha Elbayad, Kenneth Heafield, Kevin Heffernan, Elahe Kalbassi, Janice Lam, Daniel Licht, Jean Maillard, Anna Sun, Skyler Wang, Guillaume Wenzek, Al Youngblood, Bapi Akula, Loic Barrault, Gabriel Mejia Gonzalez, Prangthip Hansanti, and 20 others. 2022. No language left behind: Scaling human-centered machine translation.

NVIDIA, :, Aaron Blakeman, Aaron Grattafiori, Aarti Basant, Abhibha Gupta, Abhinav Khattar, Adi Renduchintala, Aditya Vavre, Akanksha Shukla, Akhiad Bercovich, Aleksander Ficek, Aleksandr Shaposhnikov, Alex Kondratenko, Alexander Bukharin, Alexandre Milesi, Ali Taghibakhshi, Alisa Liu, Amelia Barton, and 340 others. 2025. Nvidia nemotron 3: Efficient and open intelligence.

NVIDIA. 2024. Nemotron-4 340b technical report. arXiv preprint arXiv:2406.11704.

Jessica Ojo, Odunayo Ogundepo, Akintunde Oladipo, Kelechi Ogueji, Jimmy Lin, Pontus Stenetorp, and David Ifeoluwa Adelani. 2025. AfroBench: How good are large language models on African languages? In Findings of the Association for Computational Linguistics: ACL 2025, pages 19048–19095, Vienna, Austria. Association for Computational Linguistics.

Akintunde Oladipo, Mofetoluwa Adeyemi, Orevaoghene Ahia, Abraham Owodunni, Odunayo Ogundepo, David Adelani, and Jimmy Lin. 2023. Better quality pre-training data and t5 models for African languages. In Proceedings of the 2023 Conference on Empirical Methods in Natural Language Processing, pages 158–168, Singapore. Association for Computational Linguistics.

Team Olmo, :, Allyson Ettinger, Amanda Bertsch, Bailey Kuehl, David Graham, David Heineman, Dirk Groeneveld, Faeze Brahman, Finbarr Timbers, Hamish Ivison, Jacob Morrison, Jake Poznanski, Kyle Lo, Luca Soldaini, Matt Jordan, Mayee Chen, Michael Noukhovitch, Nathan Lambert, and 50 others. 2025. Olmo 3.

Team OLMo, Pete Walsh, Luca Soldaini, Dirk Groeneveld, Kyle Lo, Shane Arora, Akshita Bhagia, Yuling Gu, Shengyi Huang, Matt Jordan, Nathan Lambert, Dustin Schwenk, Oyvind Tafjord, Taira Anderson, David Atkinson, Faeze Brahman, Christopher Clark, Pradeep Dasigi, Nouha Dziri, and 24 others. 2025. 2 olmo 2 furious.

Guilherme Penedo, Hynek Kydlíček, Loubna Ben allal, Anton Lozhkov, Margaret Mitchell, Colin Raffel, Leandro Von Werra, and Thomas Wolf. 2024. The fineweb datasets: Decanting the web for the finest text data at scale. In The Thirty-eight Conference on Neural Information Processing Systems Datasets and Benchmarks Track.

Guilherme Penedo, Hynek Kydlíček, Vinko Sabolčec, Bettina Messmer, Negar Foroutan, Amir Hossein Kargaran, Colin Raffel, Martin Jaggi, Leandro Von Werra, and Thomas Wolf. 2025. Fineweb2: One pipeline to scale them all – adapting pre-training data processing to every language. Preprint, arXiv:2506.20920.

Maja Popović. 2017. chrF++: words helping character n-grams. In Proceedings of the Second Conference on Machine Translation, pages 612–618, Copenhagen, Denmark. Association for Computational Linguistics.

Jeff Rasley, Samyam Rajbhandari, Olatunji Ruwase, and Yuxiong He. 2020. Deepspeed: System optimizations enable training deep learning models with over 100 billion parameters. In Proceedings of the 26th ACM SIGKDD International Conference on Knowledge Discovery & Data Mining, KDD '20, page 3505–3506, New York, NY, USA. Association for Computing Machinery.

Jay Shah, Ganesh Bikshandi, Ying Zhang, Vijay Thakkar, Pradeep Ramani, and Tri Dao. 2024. Flashattention-3: fast and accurate attention with asynchrony and low-precision. In Proceedings of the 38th International Conference on Neural Information Processing Systems, NIPS '24, Red Hook, NY, USA. Curran Associates Inc.

Mohammad Shoeybi, Mostofa Patwary, Raul Puri, Patrick LeGresley, Jared Casper, and Bryan Catanzaro. 2019. Megatron-lm: Training multi-billion parameter language models using model parallelism. arXiv preprint arXiv:1909.08053.

Tarun Suresh, Revanth Gangi Reddy, Yifei Xu, Zach Nussbaum, Andriy Mulyar, Brandon Duderstadt, and Heng Ji. 2025. Cornstack: High-quality contrastive data for better code retrieval and reranking. In The Thirteenth International Conference on Learning Representations.

Gemma Team, Aishwarya Kamath, Johan Ferret, Shreya Pathak, Nino Vieillard, Ramona Merhej, Sarah Perrin, and 1 others. 2025a. Gemma 3 technical report. arXiv preprint arXiv:2503.19786.

Gemma Team, Aishwarya Kamath, Johan Ferret, Shreya Pathak, Nino Vieillard, Ramona Merhej, Sarah Perrin, and 1 others. 2025b. Gemma 3 technical report. arXiv preprint arXiv:2503.19786.

Llama3 Team. 2024. The llama 3 herd of models.

Kosei Uemura, Mahe Chen, Alex Pejovic, Chika Maduabuchi, Yifei Sun, and En-Shiun Annie Lee. 2024.

AfriInstruct: Instruction tuning of African languages for diverse tasks. In Findings of the Association for Computational Linguistics: EMNLP 2024, pages 13571–13585, Miami, Florida, USA. Association for Computational Linguistics.

Jiayi Wang, Yao Lu, Maurice Weber, Max Ryabinin, David Adelani, Yihong Chen, Raphael Tang, and Pontus Stenetorp. 2025a. Multilingual language model pretraining using machine-translated data.

Jiayi Wang, Yao Lu, Maurice Weber, Max Ryabinin, David Ifeoluwa Adelani, Yihong Chen, Raphael Tang, and Pontus Stenetorp. 2025b. Multilingual language model pretraining using machine-translated data. In Proceedings of the 2025 Conference on Empirical Methods in Natural Language Processing, pages 28075–28095, Suzhou, China. Association for Computational Linguistics.

Alexander Wettig, Kyle Lo, Sewon Min, Hannaneh Hajishirzi, Danqi Chen, and Luca Soldaini. 2025. Organize the web: Constructing domains enhances pre-training data curation.

An Yang, Anfeng Li, Baosong Yang, Beichen Zhang, Binyuan Hui, Bo Zheng, Bowen Yu, Chang Gao, Chengen Huang, Chenxu Lv, Chujie Zheng, Dayiheng Liu, Fan Zhou, Fei Huang, Feng Hu, Hao Ge, Haoran Wei, Huan Lin, Jialong Tang, and 41 others. 2025a. Qwen3 technical report.

An Yang, Anfeng Li, Baosong Yang, Beichen Zhang, Binyuan Hui, Bo Zheng, Bowen Yu, Chang Gao, Chengen Huang, Chenxu Lv, and 1 others. 2025b. Qwen3 technical report. arXiv preprint arXiv:2505.09388.

Jiasheng Ye, Peiju Liu, Tianxiang Sun, Jun Zhan, Yunhua Zhou, and Xipeng Qiu. 2024. Data mixing laws: Optimizing data mixtures by predicting language modeling performance.

Hao Yu, Jesujoba Oluwadara Alabi, Andiswa Bukula, Zhuang Yun Jian, En-Shiun Annie Lee, Tadesse Kebede Guge, Israel Abebe Azime, Happy Buzaaba, Blessing K. Sibanda, Godson Kalipe, Jonathan Mukiibi, Salomon Kabongo Kabenamualu, Mmasibidi Setaka, Lolwethu Ndolela, Nkiruka Bridget Odu, Rooweither Mabuya, Shamsuddeen Hassan Muhammad, Salomey Osei, Sokhar Samb, and 3 others. 2025. Injongo: A multicultural intent detection and slot-filling dataset for 16 african languages. ArXiv, abs/2502.09814.

Mao Zheng, Zheng Li, Bingxin Qu, Mingyang Song, Yang Du, Mingrui Sun, and Di Wang. 2025. Hunyuan-mt technical report.

Yaowei Zheng, Richong Zhang, Junhao Zhang, Yanhan Ye, Zheyan Luo, Zhangchi Feng, and Yongqiang Ma. 2024. Llamafactory: Unified efficient fine-tuning of 100+ language models. In Proceedings of the 62nd Annual Meeting of the Association for Computational Linguistics (Volume 3: System Demonstrations), Bangkok, Thailand. Association for Computational Linguistics.

## A Maelezo ya Data

## A.1 Uchaguzi wa Lugha na Takwimu

Jedwali la 8 linatoa muhtasari wa kina wa mchakato wa uteuzi wa lugha na hesabu za mwisho za vipashio msingi kwa kila lugha katika vyanzo vyetu vikuu vya data: FineWeb2, WURA, na MADLAD-400. Tulitumia kizingiti cha uteuzi cha vipashio msingi milioni 90 ili kuhakikisha data ya kutosha kwa ajili ya urekebishaji wa maana wa kiisimu.

## A.2 Data Sintetiki na Maingizo ya Tafsiri

Jedwali la 9 linaeleza kwa kina usambazaji wa data sintetiki katika vikoa 11. Mchakato wa tafsiri uliongozwa na maingizo yaliyoonyeshwa katika Sehemu A.2.

p14-01.png

p15-01.png

Jedwali la 8: Mkusanyiko kamili wa seti ya data na uteuzi wa lugha kwa mafunzo. Jedwali hili linawasilisha lugha zote 60+ za Kiafrika na lugha zenye rasilimali nyingi zilizokusanywa kutoka vyanzo vya FineWeb2, Wura, na Madlad400, pamoja na vigezo vya uteuzi vilivyotumika. Lugha zenye vipashio msingi ≥90M zimejumuishwa katika seti ya mwisho ya mafunzo (lugha 24, vipashio msingi 22.8B). Safu ya "Rep." inaonyesha kipengele cha kuongeza sampuli kilichotumika kupitia UniMax ili kusawazisha lugha zenye rasilimali chache. Safu zilizotiwa kijivu zinaonyesha lugha zilizotengwa kwa sababu ya data isiyotosha.

p16-01.png

Jedwali la 9: Usambazaji wa kikoa cha Data Sintetiki. Data ya hisabati imetolewa kutoka (Moshkov et al., 2025), huku vikoa vingine vikitoka (Wettig et al., 2025).

## B Maelezo ya Mafunzo

## B.1 Utafutaji wa Vigezo vya Juu

Tulifanya utafiti wa kina wa uondoaji vipengele ili kubaini vigezo vya juu bora kwa mafunzo ya awali yanayoendelea kwenye lugha za Afrika.

Kiwango cha Kujifunza Tulifanya uchunguzi wa kiwango cha kujifunza kwenye modeli ya Gemma 3 4B PT kwa viwango kuanzia 1e-6 hadi 2e-4. Jedwali la 10 linabainisha 5e-5 kama kiwango bora kulingana na alama za wastani katika lugha zenye rasilimali chache.

p16-02.png

Jedwali la 10: Uondoaji vipengele kwenye kiwango cha kujifunza. Matokeo yanaripotiwa kwa modeli iliyofunzwa awali ya Gemma 3 4B yenye urefu wa muktadha usiobadilika wa 16k. Tunaripoti alama za wastani kwa AfriMGSM (8-shot CoT), AfriXNLI (Direct), AfriMMLU (Direct), na Tafsiri (SSA-COMET) bila kujumuisha Kiingereza na Kifaransa.

Ukubwa wa Muktadha Kwa kutumia kiwango cha kujifunza bora (5e-5), tulitathmini urefu wa muktadha wa 4k, 16k, na 32k. Jedwali la 11 linaonyesha kuwa dirisha la muktadha la 16k linatoa utendaji bora kwenye AfriMGSM.

Kipanga Ratiba cha Cosine Tulichunguza athari za kiwango cha chini cha kujifunza (min lr) na hatua za kuongeza joto. Jedwali la 12 linawasilisha matokeo kwa kutumia modeli iliyofunzwa awali ya Gemma 3 4B yenye ukubwa wa muktadha usiobadilika wa 16k.

p16-03.png

Jedwali la 11: Uondoaji vipengele kuhusu urefu wa muktadha. Matokeo yanaripotiwa kwa modeli iliyofunzwa awali ya Gemma 3 4B yenye kiwango cha ujifunzaji kisichobadilika cha 5e-5. Tunaripoti alama za wastani za AfriMGSM (8-shot CoT), bila kujumuisha Kiingereza na Kifaransa.

p16-04.png

Jedwali la 12: Uondoaji vipengele kuhusu vigezo vya juu vya kipanga ratiba cha cosine. Matokeo yanaripotiwa kwa modeli iliyofunzwa awali ya Gemma 3 4B yenye dirisha la muktadha la 16k. Tunaripoti alama za wastani za AfriMGSM (8-shot CoT), AfriXNLI (Direct), AfriMMLU (Direct), na Tafsiri (SSA-COMET) bila kujumuisha Kiingereza na Kifaransa.

## B.2 Usanidi wa Mafunzo

Usanidi ufuatao wa YAML ulitumika kwa mafunzo ya awali yaliyoendelezwa ya modeli za AfriqueLLM kwa kutumia mfumo wa LLaMA-Factory.

p16-05.png

p17-01.png

## B.3 Uchambuzi wa Ufanisi wa Mafunzo

Jedwali la 13 linafupisha vipimo vya kikokotoo kwa mchakato wetu unaoendelea wa mafunzo ya awali.

p17-02.png

Jedwali la 13: Vipimo vya ufanisi wa mafunzo kwa Mafunzo ya Awali Yanayoendelea (CPT) kwenye GPU za H100. FLOPs inaonyesha jumla ya shughuli za nukta elezi. Loss inarejelea hasara ya mafunzo ya hatua ya mwisho.

## C Maelezo ya Tathmini

## C.1 Ufunikaji wa Lugha za Kigezo

Jedwali la 14 linaorodhesha lugha zilizofunikwa katika kila kazi ya mkusanyiko wa AfroBench-Lite.

p17-03.png

Jedwali la 14: Lugha zilizojumuishwa katika kila kazi ya kigezo. ∗: Iliyofunzwa awali kwa rasilimali nyingi (4) †: Iliyofunzwa awali Kiafrika (20)

## D Matokeo ya kina ya majaribio

p18-01.png

Jedwali la 15: Utendaji wa 8-shot kwenye kigezo cha AfriMGSM kwa hisabati ya shule ya msingi ya lugha nyingi. (Math)

p18-02.png

Jedwali la 16: Utendaji wa 5-shot kwenye kigezo cha AfriMMLU kwa uelewa mkubwa wa lugha nyingi. (MMLU)

p18-03.png

Jedwali la 17: Utendaji wa 5-shot kwenye kigezo cha AfriXNLI kwa makisio ya lugha asilia kati ya lugha. (NLI)

p18-04.png

Jedwali 18: Utendaji wa 5-shot kwenye kigezo cha ufahamu wa kusoma cha Belebele. (RC)

p19-01.png

Jedwali 19: Utendaji wa tafsiri (alama ya SSA COMET) kutoka Kiingereza hadi lugha za Afrika kwenye kigezo cha FLORES-200. (MT eng2xx)

p19-02.png

Jedwali 20: Utendaji wa tafsiri (alama ya SSA COMET) kutoka lugha za Afrika hadi Kiingereza kwenye kigezo cha FLORES-200. (xx2eng)

p19-03.png

Jedwali 21: Utendaji wa tafsiri (alama ya chrF++) kutoka Kiingereza hadi lugha za Afrika kwenye kigezo cha FLORES-200. (eng2xx)

p19-04.png

Jedwali 22: Utendaji wa tafsiri (alama ya chrF++) kutoka lugha za Afrika hadi Kiingereza kwenye kigezo cha FLORES-200. (xx2eng)

p20-01.png

Jedwali 23: Utendaji wa 5-shot kwenye kigezo cha Uainishaji wa Kusudi la Injongo. (Intent)

p20-02.png

Jedwali 24: Utendaji wa 5-shot kwenye kigezo cha uainishaji wa mada cha SIB-200. (Topic)
