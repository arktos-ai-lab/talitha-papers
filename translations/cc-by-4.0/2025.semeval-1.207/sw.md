> Machine translation (sw) of "UoB-NLP at SemEval-2025 Task 11: Leveraging Adapters for Multilingual and Cross-Lingual Emotion Detection" by Frances Adriana Laureano De Leon, Yixiao Wang, Yue Feng, Mark Lee, https://aclanthology.org/2025.semeval-1.207/, licensed Creative Commons Attribution 4.0 International (https://creativecommons.org/licenses/by/4.0/). Translation by Ernst van Gassen (Arktos AI Lab), made with open models (fix-mistral-small3.2-24b, fix-qwen3.6-27b, glossary, madlad-7b, rescue-deepseek-v4-pro-bank); checked against the original by automated review, and sentences with errors were replaced by another open-model translation; not reviewed by a human; changes were made.

## UoB-NLP katika SemEval-2025 Kazi 11: Kutumia Adapta kwa Utambuzi wa Hisia za Lugha Nyingi na Kati ya Lugha

Frances Adriana Laureano De Leon, Yixiao Wang, Yue Feng, Mark Lee

**Taasisi**  
Frances Laureano De Leon and Yixiao Wang and Yue Feng and Mark G. Lee  
University of Birmingham  
Birmingham B15 2TT

## Muhtasari

Utambuzi wa hisia katika uchakataji wa lugha asilia ni kazi yenye changamoto kutokana na uchangamano wa hisia za binadamu na utofauti wa lugha. Ingawa maendeleo makubwa yamefanyika kwa lugha zenye rasilimali nyingi, utambuzi wa hisia katika lugha zenye rasilimali chache bado haujachunguzwa kwa kina. Katika kazi hii, tunashughulikia utambuzi wa hisia za lugha nyingi na kati ya lugha kwa kutumia uboreshaji unaotegemea adapta na modeli za lugha za lugha nyingi zilizofunzwa awali. Adapta huanzisha idadi ndogo ya vigezo vinavyoweza kufunzwa huku uzani wa modeli iliyofunzwa awali ukibaki thabiti, ikitoa mbinu ya ufanisi wa vigezo kwa ugeuzaji. Tunafanya majaribio na mikakati tofauti ya usanidi wa adapta, ikiwa ni pamoja na adapta za kazi pekee, adapta za kazi zilizo tayari kwa lugha lengwa, na adapta zinazotegemea familia za lugha. Matokeo yetu yanaonyesha kuwa adapta za kazi zilizo tayari kwa lugha lengwa hufikia utendaji bora zaidi kwa jumla, hasa kwa lugha za Afrika zenye rasilimali chache huku timu yetu ikishika nafasi ya 7 kwa Kitigrinya, na ya 8 kwa Kinyarwanda katika Mkondo A. Katika Mkondo C, mfumo wetu ulishika nafasi ya 3 kwa Kiamhara, na ya 4 kwa Kioromo, Kitigrinya, Kinyarwanda, Kihausa, na Kiigbo. Mbinu yetu inazishinda modeli kubwa za lugha katika lugha 11 na inalingana na utendaji wake katika lugha nyingine nne, licha ya modeli zetu kuwa na vigezo vichache kwa kiasi kikubwa. Zaidi ya hayo, tunagundua kuwa modeli zenye msingi wa adapta huhifadhi uwezo wa uhamishaji kati ya lugha huku zikihitaji rasilimali chache za kikompyuta ikilinganishwa na uboreshaji kamili kwa kila lugha.

## 1 Utangulizi

Ugunduzi wa hisia katika Uchakataji wa Lugha Asilia (NLP) unasalia kuwa kazi yenye changamoto kutokana na utata na upekee wa hisia za binadamu. Lugha mara nyingi hutumika kwa njia fiche na tata kuelezea hisia (Wiebe et al., 2005; Mohammad and Kiritchenko, 2018) na kufanya ugunduzi wa hisia kuwa mgumu si tu kwa binadamu bali pia kwa modeli za kisasa za ujifunzaji wa mashine. Kutambua hisia kwa usahihi katika maandishi kuna matumizi mapana katika nyanja mbalimbali, ikiwemo biashara, afya ya umma, kukabiliana na majanga, na uundaji sera (Mohammad et al., 2018), na hivyo kufanya utafiti endelevu katika eneo hili kuwa muhimu. Ugunduzi wa hisia unaweza kuchukua aina tofauti, kama vile kutambua hisia za mzungumzaji, kubainisha hisia gani kipande cha maandishi kinawasilisha, au kugundua hisia zinazoibuliwa kwa msomaji (Mohammad, 2023). Ingawa maendeleo makubwa yamefanyika katika lugha zenye rasilimali nyingi kama vile Kiingereza na Kihispania, ugunduzi wa hisia katika lugha zenye rasilimali chache bado haujachunguzwa vya kutosha.

Kazi hii inaangazia ugunduzi wa hisia wa lugha nyingi na kati ya lugha, ambapo lengo ni kutabiri hisia zinazotambuliwa za mzungumzaji kulingana na sentensi fulani au kipande kifupi cha maandishi. Kazi hii inaleta changamoto kadhaa. Kwanza, tabia yake ya kuwa na lugha nyingi na kuvuka mipaka ya lugha hufanya ugunduzi wa hisia kuwa mgumu kutokana na utofauti wa lugha. Utofauti huu unatokana si tu na anuwai pana ya familia za lugha zilizojumuishwa katika seti za data tunazotumia, bali pia na vyanzo mbalimbali vilivyotumika kukusanya seti za data (Muhammad et al., 2025a). Pili, hisia ni za kibinafsi na huathiriwa na kanuni za kitamaduni, jambo linalofanya iwe vigumu kusawazisha lebo za hisia katika lugha mbalimbali (Van Woensel and Nevil, 2019). Tatu, hisia nyingi zinaweza kuwepo pamoja ndani ya maandishi moja, jambo linalohitaji modeli kushughulikia uainishaji wa lebo nyingi kwa ufanisi.

Ili kukabiliana na changamoto hizi, tunatumia uboreshaji unaotegemea adapta na modeli za lugha za lugha nyingi. Adapta ni vipengele vyenye ufanisi wa vigezo na vya moduli ambavyo huanzisha idadi ndogo ya vigezo vinavyoweza kufunzwa huku vikiweka uzani wa modeli iliyofunzwa awali bila kubadilika (Houlsby et al., 2019). Tunachunguza mikakati tofauti ya urekebishaji wa adapta, tukijumuisha mbinu za lugha nyingi na kati ya lugha ili kuboresha utendaji wa modeli. Matokeo yetu yanaonyesha kuwa adapta za kazi zilizo tayari kwa lugha lengwa zinashinda mbinu za kawaida za uboreshaji. Zaidi ya hayo, kutumia adapta na Modeli za Lugha Zilizofunzwa Mapema (PLMs) za lugha nyingi kunatoa utendaji bora kuliko Modeli Kubwa za Lugha (LLMs) kwa lugha nyingi (Muhammad et al., 2025a). Hata hivyo, tunatambua pia changamoto katika kutumia mbinu ya adapta kwa lugha zenye rasilimali chache, ambapo PLM zina data ndogo ya mafunzo ya awali, na tunabainisha vikwazo vyake katika lugha zenye rasilimali nyingi.

Michango yetu inajumuisha:

Kutathmini mbinu tofauti zinazotegemea adapta kwa utambuzi wa hisia za lugha nyingi na kati ya lugha.

Kuchunguza athari za urekebishaji wa adapta unaotegemea familia ya lugha kwenye utendaji wa modeli.

Msimbo wetu na adapta zilizofunzwa zitapatikana kwa umma kwenye GitHub ili kusaidia utafiti zaidi katika eneo hili

## 2 Maandiko Yanayohusiana

Kadiri mawasiliano yanayotegemea maandishi yanavyoendelea kukua, kutoa hisia kutoka kwa maandishi kumekuwa eneo muhimu la utafiti (Maruf et al., 2024). Ingawa uchambuzi wa hisia umefanyiwa utafiti kwa mapana, kimsingi huainisha maandishi katika madarasa mapana kama vile hisia chanya, hasi, na zisizoegemea upande wowote (Muhammad et al., 2025a). Kinyume chake, utambuzi wa hisia unalenga kutambua hisia za kina zaidi kama vile hasira, woga, shangwe, na huzuni, ukilingana na modeli za hisia zilizotengwa kama hisia sita za msingi za Ekman (Ekman, 1992) na Gurudumu la Hisia la Plutchik (Plutchik, 1980). Utafiti mwingi wa utambuzi wa hisia umefanywa katika lugha zenye rasilimali nyingi kama vile Kiingereza, Kihispania, na Kiarabu (Maruf et al., 2024; Mohammad et al., 2018), huku baadhi ya tafiti zikichunguza Kihindi, Kibangla, na lugha zilizochanganyika kama Kihindi-Kiingereza, Kipunjabi-Kiingereza, na Kidravidi-Kiingereza (Maruf et al., 2024). Hata hivyo, changamoto bado zipo, hasa kwa lugha zenye rasilimali chache. Hizi ni pamoja na upatikanaji mdogo wa seti ya data, utata wa mipaka ya hisia (unahitaji uainishaji wa lebo nyingi), na ugumu wa kutambua hisia kutoka kwa maandishi pekee (Deng na Ren, 2023).

Ili kukabiliana na changamoto hizi, tunatumia adapta—moduli nyepesi zinazoruhusu uboreshaji bora wa modeli za lugha bila kurekebisha vigezo vyake vya asili (Houlsby et al., 2019). Adapta huingizwa ndani ya tabaka za modeli iliyogandishwa na kufunzwa kujifunza uwakilishi mahususi wa kazi, na kuzifanya kuwa bora kwa mazingira ya lugha zenye rasilimali chache na ya lugha nyingi (Houlsby et al., 2019; Pfeiffer et al., 2020b). Kazi za awali zimeonyesha kuwa modeli za Transformer za lugha nyingi kama vile mBERT na XLM-RoBERTa zinafanya vibaya katika lugha zenye rasilimali chache, lakini adapta husaidia kupunguza vikwazo hivi (Pfeiffer et al., 2020b). Dhana sanifu ya adapta inahusisha kufunza Adapta za Lugha (LAs) kwenye data isiyo na lebo kwa lengo la Uundaji Modeli wa Lugha kwa Ufunikaji (MLM), huku Adapta za Kazi (TAs) zikifunzwa kwenye data yenye lebo mahususi ya kazi katika lugha chanzo (Pfeiffer et al., 2020b; Parovic et al., 2023). Kwa uhamishaji kati ya lugha, adapta ya kazi hufunzwa juu ya adapta ya lugha chanzo iliyogandishwa na baadaye kutumika kwa makisio kwa kubadilisha na kuweka adapta ya lugha lengwa. Mbinu hii huongeza uwezo wa kuhamishika lakini haizibi kabisa mapengo ya utendaji katika lugha zenye rasilimali chache. Tafiti za hivi karibuni zimeanzisha adapta za kazi zilizo tayari kwa lugha lengwa, ambazo hufunza adapta ya kazi kwa kuzunguka kupitia adapta nyingi za lugha, na hivyo kuboresha ujumlishaji kati ya lugha (Parovic et al., 2023). Mbinu nyingine, mafunzo ya adapta yaliyochochewa na filojenia, hujumuisha mahusiano ya kiisimu kwa kupanga adapta kulingana na familia za lugha, na hivyo kuboresha uhamishaji kati ya lugha (Faisal and Anastasopoulos, 2022). Urekebishaji wa adapta unaotegemea filojenia pia umetumika kwa uchambuzi wa hisia wa lugha nyingi katika lugha za Afrika (Alam et al., 2023). Tukijenga juu ya mbinu hizi, tunachunguza ikiwa kuchanganya adapta za kazi zilizo tayari kwa lugha lengwa na wazo la kufunza adapta kwa kila familia ya lugha, huongeza utambuzi wa hisia katika lugha mbalimbali. Tunafanya hivi kwa sababu lugha ndani ya familia moja mara nyingi hushirikiana kwa kufanana kwa muundo na msamiati, jambo linalowezekana kufanya uhamishaji kati ya lugha kuwa na ufanisi zaidi ikilinganishwa na lugha kutoka familia tofauti (Faisal and Anastasopoulos, 2022). Kwa kuzingatia hili, tunafunza adapta za kazi kwa kutumia makundi ya familia za lugha ili kutumia vipengele hivi vilivyoshirikiwa, tukilenga kuimarisha uhamishaji wa maarifa na kuboresha utendaji ndani ya lugha zinazohusiana. Tunatathmini modeli zetu kwenye seti za data za BRIGHTER (Muhammad et al., 2025a) na EthioEmo (Belay et al., 2025), ambazo zinajumuisha seti pana ya lugha, ikiwa ni pamoja na nyingi ambazo hazijawakilishwa vya kutosha katika utafiti wa NLP (Muhammad et al., 2025a).

## 3 Mpangilio wa Majaribio

Tunafanya majaribio kwa kutumia seti za data za utambuzi wa hisia za SemEval-2025 Task 11 (Muhammad et al., 2025b) (Muhammad et al., 2025a; Belay et al., 2025). Seti za data zina migawanyo iliyofafanuliwa awali ya mafunzo, maendeleo, na majaribio. Seti za maendeleo zinatumika kwa urekebishaji wa vigezo vya juu na uteuzi wa modeli, wakati seti za majaribio zinatumika kwa tathmini ya mwisho. Seti za maendeleo hazitumiki kufunza modeli za mwisho au adapta. SemEval Task 11 inajumuisha mikondo mitatu, ambapo tunashiriki katika miwili: Mkondo A, unaozingatia utambuzi wa hisia za lebo nyingi, na Mkondo C, unaojumuisha utambuzi wa hisia kati ya lugha. Katika mikondo yote miwili, lengo ni kubainisha ikiwa kila moja ya hisia sita—furaha, huzuni, woga, hasira, mshangao, na karaha—ipo katika maandishi. (Kwa Kiingereza na Kiafrikana kuna hisia tano tu.) Majaribio yote yanafanywa kwa kutumia xlm-roberta-base na afro-xlmr-base.

Waandaaji wanatoa msingi ambao tunautumia kama rejeleo. Zaidi ya hayo, tunaanzisha msingi wetu wenyewe kwa kufanya uboreshaji wa xlm-roberta-base na afro-xlmr-base kivyake kwa kila lugha. Misingi hii hutumika kama vigezo vya kulinganisha, na matokeo yake yameonyeshwa katika Jedwali 1. Tunafanya majaribio makuu manne. Jaribio la kwanza linafuata mpangilio wa awali wa adapta, ambapo adapta ya kazi inafunzwa ikiwa imepangwa juu ya LA, ambapo vigezo vimegandishwa. Lugha chanzo iliyochaguliwa kwa mpangilio huu ni Kihispania. Tunachagua Kihispania, badala ya Kiingereza, kwa sababu ni mojawapo ya lugha zenye rasilimali nyingi katika seti ya data, na ina lebo zote 6 za hisia. Zaidi ya hayo, tunatumia seti ya data ya SemEval-2018 Task 1 katika Kihispania ili kuongeza data ya hisia kwa jaribio hili, kuhakikisha mafunzo ya TA imara. Wakati wa makisio, TA iliyofunzwa kwenye data ya hisia ya Kihispania inawekwa juu ya LA inayolingana na lugha lengwa. Jaribio la pili linachunguza mpangilio wa kazi pekee, ambapo adapta za kazi zinafunzwa kwa utambuzi wa hisia bila LA. Jaribio la tatu linahusisha kufunza adapta za kazi zilizo tayari kwa lugha lengwa (TLR), kwa kufuata mbinu ya Parovic et al. (2023), ambapo adapta ya kazi inafunzwa kwa kutumia LA zote zinazopatikana zinazolingana na lugha zote katika seti ya data. Jaribio la nne linalenga adapta za kazi zilizo tayari kwa lugha lengwa za familia ya lugha (lang-fam TLR), ambapo TA zinafunzwa kwa kutumia mbinu ya mzunguko wa TLR iliyoelezwa hapo awali, lakini zikizunguka tu kupitia LA za lugha ndani ya familia moja. Kielelezo 1 kinatoa muhtasari wa familia za lugha zilizozingatiwa katika kazi hii. Kielelezo 2 kinaonyesha mpangilio wa adapta ndani ya Transformer, ambao unatumika katika majaribio ya TLR na adapta ya lang-fam TLR. Tunatumia maktaba za HuggingFace Transformers na AdapterHub (Pfeiffer et al., 2020a) kwa mafunzo na tathmini ya modeli.

p03-01.png

Kielelezo 1: Lugha zilizotumika katika utafiti huu na mgawanyo wake katika familia za lugha kwa mafunzo ya adapta.

## 4 Mbinu

Mbinu yetu inajumuisha hatua mbili muhimu: mafunzo ya LA na mafunzo ya TA. Tunatumia LA zilizopo tayari kwa Kiingereza, Kihispania, Kijerumani, Kiarabu, Kichina, Kiswahili, Kihindi, na Kirusi, zote zikipatikana kupitia maktaba ya AdapterHub (Pfeiffer et al., 2020a). Kwa lugha nyingine nyingi, tunafunza LA mpya, isipokuwa kwa Kiromania na Emakhuwa, kutokana na vikwazo vya rasilimali. Kwa jumla, majaribio yetu yanahusisha LA 27.

LA zinafunzwa kwa kutumia seti ya data ya OSCAR (Ortiz Su'arez et al., 2020, 2019) kwa lugha kama vile Kireno na Kiamhara, huku Wikipedia (Foundation) ikitumika kwa lugha za Afrika zenye rasilimali chache. Mafunzo yanafuata kazi za awali, na kila LA ikifunzwa kwa epoka 100 au hatua 100,000. Ukubwa wa kundi umewekwa kuwa 8, kiwango cha kujifunza kuwa 1e-5, na urefu wa juu wa mfuatano kuwa 256. Kwa lugha zenye rasilimali chache, mafunzo hufanywa kwa hatua 30,000. Tunatumia ukubwa wa shingo ya chupa wa 16 wa adapta. Adapta za kazi hufunzwa kwa kuzipangilia juu ya LA, huku vigezo vya modeli msingi na LA vikiwa vimegandishwa wakati wa mafunzo. Ukubwa wa shingo ya chupa wa 16 pia unatumika, sawa na kazi za awali. Kwa TA za TLR, mafunzo hufanywa kwa kutumia LA zote zinazohusiana na seti ya data na mpangilio wa majaribio.

## 5 Matokeo

Modeli iliyofanya vizuri zaidi kwa utambuzi wa hisia katika majaribio yetu ilikuwa TLR-TA, ikitumia XLM-RoBERTa-base kwa lugha zisizo za Afrika na Afro-XLMR-base kwa lugha za Afrika (tazama Jedwali 1 na 2).

p04-01.png

Jedwali 1: Matokeo ya Mkondo A kwa lugha zote zilizojumuishwa katika majaribio yetu. Majina ya modeli yanayoishia kwa target_TA yanarejelea adapta zilizo tayari kwa lugha lengwa. LA_t inarejelea LA kwa baadhi ya lugha lengwa.

p04-02.png

Jedwali la 2: Matokeo ya Mkondo C kwa lugha zote zilizojumuishwa katika majaribio yetu. Majina ya modeli yanayoishia kwa target_TA yanaashiria adapta zilizo tayari kwa lugha lengwa. Tunatenga alama ya esp kwa sababu tulifunza TA kwa kutumia LA ya lugha ya Kihispania.

p05-01.png

Kielelezo cha 2: Mchoro wa adapta ya kazi ya lugha nyingi (TA) yenye moduli iliyo tayari kwa lugha lengwa (TLR) katika safu moja ya PLM. Mchoro unaonyesha adapta za lugha (LAs) kwa lugha K lengwa pamoja na TA ya utambuzi wa hisia. Njia hii inatoka kwa Parovic et al. (2023).

Hata hivyo, utendaji ulitofautiana katika lugha zote. Katika Track A, mfumo wetu ulishika nafasi ya 7 kwa Kinyarwanda, 8 kwa Tigrinya, 11 kwa Hausa, 12 kwa Amharic, na Oromo. Katika Mkondo C, ilishika nafasi ya 3 kwa Kiamhara, na ya 4 kwa Kioromo, Kitigrinya, Kinyarwanda, Kihausa, na Kiigbo. Matokeo haya yanaonyesha kuwa njia yetu ilikuwa na ufanisi hasa kwa lugha za Kiafrika zenye rasilimali chache.

Ingawa mfumo wetu ulionyesha utendaji wa wastani kwa jumla, ulizidi LLM katika lugha 11 chini ya mazingira ya mifano michache. Katika lugha nne za ziada, ulifikia utendaji sawa na LLM, licha ya kuwa mdogo zaidi na wenye ufanisi zaidi kimahesabu (Muhammad et al., 2025a). LLM hufunzwa kwenye data kubwa ya wavuti na zina ukubwa mkubwa zaidi, lakini zinaendelea kukumbwa na changamoto katika mazingira yenye rasilimali chache. Hii inawezekana ni kutokana na uwepo mdogo wa lugha nyingi katika data za mtandaoni, jambo linaloathiri uwezo wa modeli kujumlisha katika miktadha mbalimbali ya lugha. Matumizi yetu ya adapta huwezesha ushirikishaji bora wa vigezo na kusaidia utendaji wa lugha mbalimbali huku ikihitaji rasilimali chache za kikompyuta ikilinganishwa na uboreshaji kamili kwa kila lugha. Matokeo haya yanapendekeza kuwa kutumia adapta pamoja na modeli ndogo za lugha zilizofunzwa awali kunabaki kuwa mbinu muhimu na yenye ufanisi, hasa katika hali zenye rasilimali chache.

Modeli bora ilichaguliwa kulingana na utendaji wa seti ya maendeleo wakati wa shindano. Hata hivyo, ilipotathminiwa kwenye seti ya majaribio, baadhi ya modeli zilifanya vizuri kuliko ilivyotarajiwa, huku nyingine zikifanya vibaya. Tofauti hii inaweza kusababishwa na ufaafu kupita kiasi kwa seti ya maendeleo, tofauti katika usambazaji wa data kati ya seti ya maendeleo na seti ya majaribio, au viwango tofauti vya mfiduo wa mafunzo ya awali kwa lugha fulani. Utendaji pia ulitofautiana kulingana na aina ya adapta iliyotumika. Adapta za kazi pekee zilifanya vizuri zaidi kwa Igbo, Pidgin, Tatar, na Emakhuwa, huku adapta za kazi za TLR zikipata alama za juu zaidi kwa lugha 14. Adapta za kazi zenye msingi wa Familia zilifanya vizuri zaidi kwa lugha mbili za Kiarabu, lugha mbili za Kirumi, na lugha za Kislavoni. Katika majaribio yetu, TA ya jadi iliyowekwa juu ya LA kwa lugha lengwa ilifanya vibaya, isipokuwa katika kisa cha Xhosa. Katika visa vyote, kutumia adapta za TLR kulifanya sawa na au bora kuliko uboreshaji wa PLM kwa kila lugha huku kikihifadhi uwezo wa uhamishaji wa lugha nyingi.

Matokeo haya yanaonyesha kwamba adapta hutoa mbinu ya kimoduli na yenye ufanisi kwa NLP ya lugha nyingi. Modeli moja ya msingi inaweza kubadilishwa kwa kazi na lugha tofauti kwa kuingiza moduli nyepesi, na hivyo kupunguza hitaji la mafunzo upya ya kina. Matokeo haya yanapatana na utafiti wa awali, na hivyo kuimarisha adapta kama mbadala unaonyumbulika na unaoweza kupanuka badala ya uboreshaji wa modeli nzima.

## 6 Hitimisho

Adapta hutoa mbinu yenye ufanisi wa vigezo kwa kufunza modeli katika lugha nyingi kwa kazi fulani. Ni nyepesi na huruhusu modeli za lugha kutumika kwa kazi na lugha tofauti bila kubadilisha uzani wa modeli asilia. Mbinu hii ni bora kwa uhamishaji kati ya lugha, ikizidi msingi katika lugha 28 na kupata matokeo imara katika utambuzi wa hisia za lugha nyingi katika lugha 16. Zaidi ya hayo, kutumia adapta na modeli za lugha zilizofunzwa mapema kunaendelea kuboresha utendaji kuliko LLM katika lugha zenye rasilimali za kati na chache. Utafiti wa baadaye utachunguza matumizi ya mbinu za kurekebisha ingizo na LLM ili kutathmini uwezo wake kwa kazi maalum na lugha zenye rasilimali chache.

## 7 Masuala ya Kimaadili

Adapta huboresha utendaji wa lugha nyingi, lakini hutegemea modeli zilizofunzwa mapema ambazo zinaweza kuanzisha upendeleo. Upendeleo huu unaweza kuathiri lugha maalum, lahaja, au vikundi, jambo ambalo linahitaji tathmini zaidi na upunguzaji. Ingawa adapta ni bora kwa lugha zenye rasilimali za kati na chache, mapungufu ya utendaji yanaendelea kuwapo ikilinganishwa na lugha zenye rasilimali nyingi, jambo linalohitaji uboreshaji bila kuimarisha ukosefu wa usawa wa kidijitali. Utafiti huu unashughulikia seti ndogo ya lugha, na kuacha lugha nyingi zenye rasilimali chache zikiwa na uwakilishi mdogo.

## Shukrani

Hesabu zilizoelezwa katika makala hii zilifanywa kwa kutumia huduma ya BEAR Cloud ya Chuo Kikuu cha Birmingham, ambayo hutoa rasilimali inayoweza kubadilika kwa kazi kubwa ya kikompyuta kwa jamii ya watafiti ya Chuo Kikuu. Angalia http://www.birmingham.ac.uk/bear kwa maelezo zaidi.

## Maelezo

1 https://github.com/francesita/Adapters-EmoDetection-SemEval2025

2 https://huggingface.co/

3 https://adapterhub.ml/

## Marejeo

Md Mahfuz Ibn Alam, Ruoyu Xie, Fahim Faisal, and Antonios Anastasopoulos. 2023. GMNLP at SemEval-2023 Task 12: Sentiment Analysis with Phylogeny-Based Adapters. In Proceedings of the 17th International Workshop on Semantic Evaluation (SemEval-2023), pages 1172–1182, Toronto, Canada. Association for Computational Linguistics.

Tadesse Destaw Belay, Israel Abebe Azime, Abinew Ali Ayele, Grigori Sidorov, Dietrich Klakow, Philip Slusallek, Olga Kolesnikova, and Seid Muhie Yimam. 2025. Evaluating the Capabilities of Large Language Models for Multi-label Emotion Understanding. In Proceedings of the 31st International Conference on Computational Linguistics, pages 3523–3540, Abu Dhabi, UAE. Association for Computational Linguistics.

Jiawen Deng and Fuji Ren. 2023. A Survey of Textual Emotion Recognition and Its Challenges. IEEE Transactions on Affective Computing, 14(1):49–67.

Paul Ekman. 1992. An argument for basic emotions. Cognition and Emotion, 6(3-4):169–200.

Fahim Faisal and Antonios Anastasopoulos. 2022. Phylogeny-Inspired Adaptation of Multilingual Models to New Languages. In Proceedings of the 2nd Conference of the Asia-Pacific Chapter of the Association for Computational Linguistics and the 12th International Joint Conference on Natural Language Processing (Volume 1: Long Papers), pages 434–452, Online only. Association for Computational Linguistics.

Wikimedia Foundation. Wikimedia Downloads.

Neil Houlsby, Andrei Giurgiu, Stanislaw Jastrzebski, Bruna Morrone, Quentin de Laroussilhe, Andrea Gesmundo, Mona Attariyan, and Sylvain Gelly. 2019. Parameter-Efficient Transfer Learning for NLP. ArXiv, abs/1902.00751.

Abdullah Al Maruf, Fahima Khanam, Md. Mahmudul Haque, Zakaria Masud Jiyad, Muhammad Firoz Mridha, and Zeyar Aung. 2024. Challenges and Opportunities of Text-Based Emotion Detection: A Survey. IEEE Access, 12:18416–18450.

Saif Mohammad. 2023. Best Practices in the Creation and Use of Emotion Lexicons. In Findings of the Association for Computational Linguistics: EACL 2023, pages 1825–1836, Dubrovnik, Croatia. Association for Computational Linguistics.

Saif Mohammad, Felipe Bravo-Marquez, Mohammad Salameh, and Svetlana Kiritchenko. 2018. SemEval-2018 Task 1: Affect in Tweets. In Proceedings of the 12th International Workshop on Semantic Evaluation, pages 1–17, New Orleans, Louisiana. Association for Computational Linguistics.

Saif Mohammad and Svetlana Kiritchenko. 2018. Understanding Emotions: A Dataset of Tweets to Study Interactions between Affect Categories. In Proceedings of the Eleventh International Conference on Language Resources and Evaluation (LREC 2018), Miyazaki, Japan. European Language Resources Association (ELRA).

Shamsuddeen Hassan Muhammad, Nedjma Ousidhoum, Idris Abdulmumin, Jan Philip Wahle, Terry Ruas, Meriem Beloucif, Christine de Kock, Nirmal Surange, Daniela Teodorescu, Ibrahim Said Ahmad, David Ifeoluwa Adelani, Alham Fikri Aji, Felermino D M A Ali, Ilseyar Alimova, Vladimir Araujo, Nikolay Babakov, Naomi Baes, Ana-Maria Bucur, Andiswa Bukula, Guanqun Cao, Rodrigo Tufino Cardenas, Rendi Chevi, Chiamaka Ijeoma Chukwuneke, Alexandra Ciobotaru, Daryna Dementieva, Murja Sani Gadanya, Robert Geislinger, Bela Gipp, Oumaima Hourrane, Oana Ignat, Falalu Ibrahim Lawan, Rooweither Mabuya, Rahmad Mahendra, Vukosi Marivate, Andrew Piper, Alexander Panchenko, Charles Henrique Porto Ferreira, Vitaly Protasov, Samuel Rutunda, Manish Shrivastava, Aura Cristina Udrea, Lilian Diana Awuor Wanzare, Sophie Wu, Florian Valentin Wunderlich, Hanif Muhammad Zhafran, Tianhui Zhang, Yi Zhou, and Saif M Mohammad. 2025a. BRIGHTER: BRIdging the Gap in Human-Annotated Textual Emotion Recognition Datasets for 28 Languages.

Shamsuddeen Hassan Muhammad, Nedjma Ousidhoum, Idris Abdulmumin, Seid Muhie Yimam, Jan Philip Wahle, Terry Ruas, Meriem Beloucif, Christine De Kock, Tadesse Destaw Belay, Ibrahim Said Ahmad, Nirmal Surange, Daniela Teodorescu, David Ifeoluwa Adelani, Alham Fikri Aji, Felermino Ali, Vladimir Araujo, Abinew Ali Ayele, Oana Ignat,

Alexander Panchenko, Yi Zhou, and Saif M Mohammad. 2025b. SemEval Task 11: Bridging the Gap in Text-Based Emotion Detection. In Proceedings of the 19th International Workshop on Semantic Evaluation (SemEval-2025), Vienna, Austria. Association for Computational Linguistics.

Pedro Javier Ortiz Su'arez, Laurent Romary, and Benoit Sagot. 2020. A Monolingual Approach to Contextualized Word Embeddings for Mid-Resource Languages. In Proceedings of the 58th Annual Meeting of the Association for Computational Linguistics, pages 1703–1714, Online. Association for Computational Linguistics.

Pedro Javier Ortiz Su'arez, Benoit Sagot, and Laurent Romary. 2019. Asynchronous pipelines for processing huge corpora on medium to low resource infrastructures. Proceedings of the Workshop on Challenges in the Management of Large Corpora (CMLC-7) 2019. Cardiff, 22nd July 2019, page 9 – 16, Mannheim. Leibniz-Institut f"ur Deutsche Sprache.

Marinela Parovic, Alan Ansell, Ivan Vulić, and Anna Korhonen. 2023. Cross-Lingual Transfer with Target Language-Ready Task Adapters. In Findings of the Association for Computational Linguistics: ACL 2023, pages 176–193, Toronto, Canada. Association for Computational Linguistics.

Jonas Pfeiffer, Andreas Rücklé, Clifton Poth, Aishwarya Kamath, Ivan Vulić, Sebastian Ruder, Kyunghyun Cho, and Iryna Gurevych. 2020a. AdapterHub: A Framework for Adapting Transformers. In Proceedings of the 2020 Conference on Empirical Methods in Natural Language Processing: System Demonstrations, pages 46–54, Online. Association for Computational Linguistics.

Jonas Pfeiffer, Ivan Vulić, Iryna Gurevych, and Sebastian Ruder. 2020b. MAD-X: An Adapter-Based Framework for Multi-Task Cross-Lingual Transfer. In Proceedings of the 2020 Conference on Empirical Methods in Natural Language Processing (EMNLP), pages 7654–7673, Online. Association for Computational Linguistics.

Robert Plutchik. 1980. Chapter 1 - A GENERAL PSYCHOEVOLUTIONARY THEORY OF EMOTION. In Robert Plutchik and Henry Kellerman, editors, Theories of Emotion, pages 3–33. Academic Press.

Lieve Van Woensel and Nissy Nevil. 2019. What if your emotions were tracked to spy on you? Technical report, European Parliamentary Research Service.

Janyce Wiebe, Theresa Wilson, and Claire Cardie. 2005. Annotating Expressions of Opinions and Emotions in Language. Language Resources and Evaluation, 39:165–210.
