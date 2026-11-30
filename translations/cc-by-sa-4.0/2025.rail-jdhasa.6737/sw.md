> Machine translation (sw) of "Multimodal Classification System for Hausa Using LLMs and Vision Transformers" by Ali Mijiyawa, Fatiha Sadat, https://upjournals.up.ac.za/index.php/dhasa/article/view/6737, licensed Creative Commons Attribution-ShareAlike 4.0 International (https://creativecommons.org/licenses/by-sa/4.0/). Translation by Ernst van Gassen (Arktos AI Lab), made with open models (fix-deepseek-v4-pro, glossary, qwen3.6-27b, rescue-deepseek-v4-pro); checked against the original by automated review, and sentences with errors were replaced by another open-model translation; not reviewed by a human; changes were made.

## Mfumo wa Uainishaji wa Multimodal kwa Lugha ya Hausa kwa kutumia LLMs na Vision Transformers

Ali Mijiyawa, Fatiha Sadat

**Taasisi**  
Ali Mijiyawa1  
Fatiha Sadat1  
1Université du Québec à Montréal (UQAM), Montreal, QC, Canada  
  
|  


## Muhtasari

Makala hii inawasilisha mfumo wa kujibu maswali wa kuona (VQA) unaotegemea uainishaji kwa lugha ya Kihausa, ukiunganisha Miundo Mikubwa ya Lugha (LLM) na vision transformers. Kwa kuboresha LLM kwenye maandishi ya Kihausa ya lugha moja na kuunganisha uwakilishi wake na ule wa visimbaji vya kisasa vya kuona, mfumo wetu unatabiri majibu kutoka kwa msamiati thabiti. Majaribio yaliyofanywa kwenye seti ya data ya HaVQA, chini ya mifumo ya uongezaji wa maandishi-picha nje ya mtandao, iliyoundwa mahsusi kwa umaalumu wa Kihausa kama lugha yenye rasilimali chache, yanaonyesha kuwa mkakati huu wa uongezaji unatoa utendaji bora zaidi ya msingi, ukifikia usahihi wa 35.85%, uwiano wa Wu-Palmer wa 35.89%, na alama ya F1 ya 15.32%.

## 1 Utangulizi

Kazi ya VQA inaweza kushughulikiwa kupitia dhana tatu: uainishaji wa wazi, kuchagua jibu kutoka kwa msamiati thabiti; chaguo-nyingi (MCQ), kuchagua kutoka kwa chaguo zilizotolewa; na uzalishaji, kutoa majibu ya maandishi huru, wakati mwingine pamoja na sababu (Dua et al., 2020). Utafiti huu unachukua mkabala unaotegemea uainishaji, ukiweka VQA kama kazi ya msamiati funge, ya tabaka nyingi ambapo modeli huchagua jibu sahihi kutoka kwa seti ya lebo iliyoainishwa awali ikipatiwa picha na swali.

Miundo ya lugha inayotegemea Transformer kama vile BERT (Devlin et al., 2018) imewezesha maendeleo makubwa katika VQA kwa lugha zenye rasilimali nyingi. Hata hivyo, lugha nyingi za Kiafrika, ikiwa ni pamoja na Kihausa, bado hazijawakilishwa ipasavyo kutokana na ukosefu wa korasi kubwa za aina nyingi zilizofafanuliwa (Kumar et al., 2022; Hedderich et al., 2021), jambo ambalo linazuia uundaji wa mifumo ya VQA yenye uwezo wa kunasa umaalumu wao wa kiisimu na kiutamaduni. Kwa maarifa yetu bora, hakuna utafiti uliopita uliochunguza uboreshaji wa Mifumo Mikubwa ya Lugha (LLMs) uliounganishwa na vision transformers kwa VQA inayotegemea uainishaji katika mazingira ya Afrika yenye rasilimali chache. Zaidi ya hayo, hakuna kazi ya awali iliyochunguza mbinu za ujalizaji data zilizoundwa mahususi kwa mifumo ya VQA katika lugha za Afrika.

Katika utafiti huu, tunalenga kuchunguza uwezo usio wa kuzalisha wa LLMs katika mazingira haya, tukilenga lugha ya Kihausa. Tunawasilisha mfumo wa VQA wa Kihausa unaotegemea uainishaji unaochanganya LLM zilizorekebishwa vizuri na vision Transformer za kisasa zaidi.

Kwa kutumia seti ya data ya HaVQA (Parida et al., 2023b), tunatathmini mifumo ya mafunzo ili kupima athari za ujalizaji data wa maandishi na picha, tukilenga ujalizaji wa nje ya mtandao uliorekebishwa kwa Kihausa, ambapo data hupanuliwa kabla ya mafunzo kupitia uandikaji upya wa maandishi na usumbufu wa picha, na tunalinganisha hili na msingi usio na ujalizaji.

Michango yetu mikuu ni miwili: (i) Tunafanya ulinganishaji wa kina wa namna nyingi wa LLM tisa na vision transformer nne (lahaja 36 za modeli kwa jumla) ndani ya mfumo wa umoja wa uboreshaji modeli kwa VQA ya Kihausa; na (ii) Tunapendekeza mfumo wa ujalizaji data wa rasilimali chache na uimarishaji wa namna nyingi, unaochanganya mabadiliko ya maandishi na picha yaliyolengwa kwa sifa za kiisimu na kitamaduni za Kihausa. Hii inapanua seti ya data ya HaVQA (Parida et al., 2023a) kuwa HaVQA_aug na inatoa maboresho yanayopimika katika usahihi wa uainishaji, mfanano wa Wu-Palmer, na alama ya F1 katika miundo yote.

Sehemu nyingine ya makala hii imepangwa kama ifuatavyo: Sehemu ya 2 inajadili kazi zinazohusiana; Sehemu ya 2.4 inatoa usuli kuhusu lugha ya Hausa; Sehemu ya 3 inarasimisha kazi ya VQA na kuwasilisha mbinu iliyopendekezwa; Sehemu ya 4 inawasilisha majaribio na tathmini zetu; Sehemu ya 5 inajadili matokeo; na Sehemu ya 6 inahitimisha makala kwa mwelekeo wa baadaye.

## 2 Kazi Zinazohusiana

## 2.1 VQA kwa Lugha za Afrika

Maendeleo ya hivi karibuni katika VQA yanatumia miundo inayotegemea Transformer kama vile BERT (Devlin et al., 2018) na Vision Transformer (Dosovitskiy et al., 2020) ili kuunganisha taarifa za kuona na za kimaandishi (Tan and Bansal, 2019; Lu et al., 2019). Barani Afrika, kuna seti tatu tu za data za VQA: HaVQA kwa Kihausa inayotumia miundo isiyo mikubwa (Parida et al., 2023a), CVQA inayoshughulikia Lugha nyingi za Afrika isipokuwa Kihausa kwa miundo mikubwa ya multimoda (Romero et al., 2024), na SwahiliVQA yenye picha 10,000 na jozi 41,448 za maswali na majibu, ikifikia usahihi wa 38.38% kwa miundo isiyo mikubwa (MBWANA and Long Hoang, 2025). Ujalizaji data unaboresha utofauti wa seti ya data na ujumlishaji wa miundo (Chen et al., 2022; Yang et al., 2022). Changamoto zimesalia, zikiwemo utendakazi mdogo wa miundo kama vile GPT-4o (Olufemi et al., 2025) na upendeleo wa kitamaduni ulioangaziwa na CulturalVQA na WorldCuisines (Nayak et al., 2024; Winata et al.).

## 2.2 LLM kwa Lugha za Afrika

LLM za lugha nyingi kama vile mBERT (Devlin et al., 2018) na XLM-R (Conneau et al., 2020) mara nyingi hazifanyi vizuri kwenye lugha za Afrika kutokana na uhaba wake katika korasi za mafunzo ya awali (Hedderich et al., 2021; Blasi et al., 2022). Uboreshaji modeli unaobadilika (k.m., MAFT (Alabi et al., 2022)) na modeli zilizojengwa kutoka mwanzo (k.m., AfriBERTa (Ogueji et al., 2021), AfroLM (Doe et al., 2023)) huboresha upatanishi na lugha za Afrika pamoja na uainishaji wa maandishi na kujibu maswali (Yu et al., 2025). Kwa Kihausa, changamoto ni pamoja na seti za data chache, tofauti za lahaja, na utokenishaji usio bora (Muhammad et al., 2025). Rasilimali za jamii kama vile HausaNLP, AfroBench (Ojo et al., 2023), na IrokoBench (Adelani et al., 2025) zinaunga mkono maendeleo ya NLP lakini zinaangazia mapengo ya utendaji yanayoendelea. Kuunganisha modeli hizi mahususi kwa lugha na Transformer za kuona na ujalizaji data unaozingatia utamaduni ni muhimu kwa VQA bora ya Kihausa.

## 2.3 Ujalizaji data

Maendeleo ya hivi karibuni katika ujalizaji data huboresha maandishi na picha zote mbili. Mbinu za maandishi ni pamoja na ubadilishaji wa visawe, EDA (Wei and Zou, 2019), tafsiri-nyuma (Sennrich et al., 2016), na ufasirishaji unaotegemea LLM (Ding et al., 2024), huku mbinu za picha zikitumia mageuzi ya kijiometri na fotometriki, MixUp, na CutOut (Shorten and Khoshgoftaar, 2019a). Katika VQA, uongezaji wa data wa aina nyingi huchanganya usumbufu wa kuona na urekebishaji wa maswali, uzalishaji wa QA, na mifano pinzani (Chen na wenzake, 2022). Mikakati kama hiyo, ikiunganishwa na LLM zilizorekebishwa, ni muhimu kwa kuboresha VQA inayotegemea uainishaji katika lugha za Afrika zenye rasilimali chache kama Kihausa.

## 2.4 Lugha ya Kihausa

Hausa, lugha ya Chadic ya familia ya Afroasiatic, inazungumzwa na watu zaidi ya milioni 200 katika Afrika Magharibi na Afrika ya Kati (Muhammad et al., 2025). Inafanya kazi kama lingua franca ya kikanda na ina utamaduni tajiri wa kifasihi katika maandishi yote mawili ya boko (Kilatini) na ajami (yaliyotokana na Kiarabu). Licha ya umuhimu wake wa kitamaduni, Kihausa bado kina rasilimali chache katika NLP, kinakabiliwa na seti za data chache, utokenishaji usio bora, na tofauti za lahaja (Muhammad na wenzake, 2025). Kazi za hivi karibuni zimeendeleza uainishaji wa maandishi, uchambuzi wa hisia, tafsiri ya mashine, NER, na uwekaji alama wa POS, huku seti za data za sauti kama Common Voice na rasilimali za aina nyingi kama HaVQA zikisaidia utafiti wa VQA. Miundo iliyofunzwa awali kama AfriBERTa na katalogi ya HausaNLP huongeza zaidi ufikiaji na maendeleo katika kazi hizi.

## 3 Mbinu Iliyopendekezwa

Kazi ya VQA ya Kihausa hubadilisha kujibu maswali kwa kuona kwa Kihausa, ikilenga kujenga miundo inayoelewa maswali ya Kihausa kuhusu picha na kutoa majibu sahihi kwa kuchanganya ufahamu wa lugha na hoja za kuona (Parida et al., 2023a; Antol et al., 2015). Kazi hii inakuza AI jumuishi kwa wazungumzaji wa lugha zenye rasilimali chache (Nekoto et al., 2020; Hedderich et al., 2021), huku seti za data kama HaVQA (Parida et al., 2023a) zikitoa viwango vya utafiti wa lugha nyingi na wa modi nyingi.

## 3.1 Usanifu wa Mfumo

Mfumo wetu uliopendekezwa unajumuisha kisimbaji cha maandishi (LLM) kinachobadilisha swali la Kihausa q kuwa vekta mnene, kisimbaji cha picha (ViT) kinachozalisha upachikaji wa kuona wa kiwango cha kiraka, safu ya muunganisho inayochanganya modi zote mbili kupitia unganisho au umakini wa modi mtambuka, na kichwa cha uainishaji kinachoramanisha uwakilishi uliounganishwa kwa msamiati wa jibu la Kihausa la kimataifa A. Kwa kuzingatia jozi ya swali-picha (q, I), mfano unatabiri lebo ya kipekee a′ ∈ A. Nafasi ya jibu A inajumuisha lebo 2,991 za Kihausa za kiwango cha dhahabu, kuhakikisha kila jozi ya pembejeo inaramanika kwa lebo moja haswa.

Tunachukua mbinu ya VQA inayotegemea uainishaji kwa Kihausa, tukifuata HaVQA (Parida et al., 2023b).

Hii hurahisisha uundaji wa mfano na kuwezesha usimamizi wa moja kwa moja kwa seti ya lebo zisizobadilika, ikiepuka changamoto za uzalishaji wa majibu ya muundo huru katika lugha zenye rasilimali chache.

## 3.2 Nje ya Mtandao dhidi ya Bila Ujalizaji

Kama inavyoonyeshwa kwenye Kielelezo 1, modeli ya msingi (bila ujalizaji) inafanyiwa urekebishaji mzuri kwa kutumia seti ya data asili ya HaVQA pekee (Parida et al., 2023a), ikitumika kama kumbukumbu ya utendaji. Kinyume chake, ujalizaji nje ya mtandao (Kielelezo 2) hupanua seti ya data kwa kunakili picha kwa mabadiliko ya kijiometri (k.m., kupindua na kuzungusha kwa nasibu) na kufafanua upya jozi za maswali na majibu za Kiingereza kwa kutumia ubadilishaji wa visawe (Wei and Zou, 2019), ambazo kisha hutafsiriwa kwa Kihausa (Parida et al., 2023a). Jozi hizi zilizoongezwa huunganishwa na picha zilizobadilishwa, na hivyo kuunda seti ya data kubwa zaidi na isiyobadilika. Kulinganisha mipangilio hii miwili huwezesha tathmini ya kimfumo ya athari za ujalizaji data kwenye usahihi wa uainishaji, upatanishi wa semantiki, na uthabiti katika hali za rasilimali chache.

## 4 Majaribio na Tathmini

## 4.1 Seti ya data ya HaVQA na mpangilio wa tathmini

Tunatumia seti ya data ya HaVQA (Parida et al., 2023a), ambayo ina jozi 6,022 za maswali na majibu ya Kiingereza-Kihausa zinazojumuisha lebo 2,991 za kipekee za Kihausa na picha 1,555 kutoka Visual Genome (Krishna et al., 2017). Kutokana na hali ya Kihausa kuwa na rasilimali chache, tuliunganisha seti za awali za maendeleo na majaribio kuwa seti moja ya tathmini (Kann et al., 2019) ili kuongeza data ya mafunzo. Zoezi hili, ambalo ni la kawaida katika NLP yenye rasilimali chache, huongeza uthabiti wa mafunzo huku likidumisha tathmini kamili.

## 4.2 Maelezo ya mafunzo (Vigezo vya juu)

Miundo yote ilifunzwa kwa epoka 10-20 kwa kutumia Trainer ya HuggingFace (uendeshaji wa mwisho: epoka 17) kwa seed isiyobadilika ya 12345. Mafunzo na tathmini vilitumia ukubwa wa kundi wa 32 kwa kila kifaa. Tulitumia AdamW ikiwa na learning_rate = 1 × 10⁻⁵ na weight_decay = 1 × 10⁻⁴. Usahihi uliwekwa kama bfloat16, na tathmini, kurekodi, na kuhifadhi checkpoint zilitokea kila hatua 100, zikibaki checkpoint tatu za mwisho. Muundo bora ulichaguliwa kwa kuzingatia WUPS. Upakiaji wa data ulitumia wafanyakazi 8 na kuhifadhi safu zote. Mafunzo yalifanyika kwenye GPU moja ya NVIDIA A100 au L4.

p03-01.png

Kielelezo 1: Mfumo wa msingi: modeli ya VQA ya Kihausa inayochanganya modeli kubwa ya lugha (LLM), ikichochewa na Parida et al. (2023b).

p03-02.png

Kielelezo 2: Ongezeko nje ya mtandao: modeli ya VQA ya Kihausa iliyofunzwa kwenye data iliyoongezwa awali kabla ya muunganisho wa namna nyingi (Zhang et al., 2015; Wei and Zou, 2019; Parida et al., 2023b).

## 4.3 Maana ya vipimo

Tunatathmini VQA ya Kihausa kwa kutumia Usahihi, Alama ya F1 (Pedregosa et al., 2011), na Ufanano wa Wu-Palmer (WUP) (Wu and Palmer, 1994). Usahihi hupima uwiano wa utabiri sahihi, wakati Alama ya F1 husawazisha ushabaha na kumbuko tambuzi ili kuzingatia ukosefu wa usawa wa madarasa. Ufanano wa WUP, unaokokotolewa kupitia wup_similarity katika NLTK WordNet, hutathmini uhusiano wa semantiki kati ya majibu yaliyotabiriwa na ya rejea. Kwa pamoja, vipimo hivi vinatoa tathmini kamili, iliyofupishwa katika Jedwali 1.

## 4.4 Mafunzo ya modeli za kazi ya VQA ya Kihausa

Jedwali la 2 na 3 linaorodhesha LLM tisa na Transformer nne za kuona zilizotathminiwa katika utafiti wetu wa VQA ya Kihausa. Kuoanisha kila LLM na kila kisimbuzi cha kuona kunatoa vibadala 36 vya modeli, vyote vikifunzwa kama viainishaji vya tabaka nyingi juu ya seti thabiti ya lebo za majibu za Kihausa, bila uzalishaji wa mfuatano. Kila jozi ya swali-picha kutoka HaVQA (Parida et al., 2023a) inasimbwa na LLM na Transformer ya kuona, huku upachikaji uliounganishwa ukipelekwa kwa kiainishaji. Tunalinganisha utendaji kwa kutumia uongezaji wa nje ya mtandao kwenye seti ya data iliyopanuliwa dhidi ya msingi usio na uongezaji.

## 4.4.1 Mafunzo bila Uongezaji

Katika mpangilio huu, modeli inafunzwa kwenye mgawanyo wa awali wa HaVQA: jozi 4,816 za mafunzo, 1,204 za majaribio na zinazojumuisha jumla ya picha 1,555. Kila mfano wa mafunzo ni utatu (q, I, a): swali la Kihausa q, picha yake inayohusiana I, na jibu la kiwango cha dhahabu a. Swali q linagawanywa katika vipande na kupachikwa kwa kutumia kisimbuzi cha modeli kubwa ya lugha (LLM), wakati picha I inagawanywa katika sehemu na kuchakatwa na Transformer ya kuona ili kupata upachikaji wa kuona. Nafasi ya majibu A inafafanuliwa kama seti thabiti ya vekta za lebo, kila moja ikisimba jibu halali la Kihausa. Upachikaji wa kimaandishi na wa kuona unaunganishwa, kwa kawaida kupitia umakini wa modi mtambuka, kuwa uwakilishi mmoja. Kichwa cha uainishaji kisha kinakadiria vekta hii iliyounganishwa kwenye nafasi ya lebo, na lebo iliyoorodheshwa juu inasimbuliwa kuwa maandishi ya Kihausa kama utabiri wa mwisho. Msingi huu unatumika kama usanidi wa kumbukumbu ili kutathmini athari za mikakati ya ujalizaji data.

p04-01.png

Jedwali la 1: Ulinganisho wa vipimo vya tathmini vya VQA. Vyanzo: (Antol et al., 2015; Rajpurkar et al., 2016; Malinowski and Fritz, 2014).

p04-02.png

Jedwali la 2: Taarifa kuhusu mafunzo ya awali ya Kihausa, Uboreshaji modeli, na idadi ya vigezo vya LLM tofauti zilizotumika kwa mfumo wa VQA wa Kihausa.

## 4.4.2 Mafunzo ya Uongezaji Nje ya Mtandao

Ili kuunda seti ya data iliyoongezwa, kila sehemu tatu ya Kiingereza ya swali-jibu-picha (q<sub>en</sub>, i<sub>en</sub>, a<sub>en</sub>) kutoka korasi ya HaVQA (Parida et al., 2023a) inarudiwa: mfano halisi unahifadhiwa, huku nakala yake inabadilishwa. Kwa vipengele vya kimaandishi, ubadilishaji wa visawe (Wei na Zou, 2019) unatumika kwa maswali ya Kiingereza yaliyonakiliwa q<sub>en</sub> pekee kwa kutumia moduli ya WordNet ya maktaba ya NLTK. Hii inazalisha seti sambamba ya swali-jibu ya Kiingereza iliyo na maswali ya awali na vibadala vyake vilivyofafanuliwa upya, kila kimoja kikiwa kimeoanishwa na majibu yale yale ya kiwango cha dhahabu. Seti ya data ya Kiingereza inayotokana baadaye inatafsiriwa kwa Kihausa (Parida et al., 2023a) kwa kutumia moduli ya Translator kutoka kwa maktaba ya googletrans. Kwa vipengele vya kuona, ni picha zilizorudiwa pekee zinazopitia mabadiliko ya kijiometri kama vile mgeuko wa mlalo wa nasibu na mizunguko midogo (Shorten and Khoshgoftaar, 2019b).

p04-03.png

Jedwali la 3: Idadi ya vigezo vya visimbaji picha tofauti vilivyotumika kwa mfumo wa VQA wa Kihausa.

Jedwali la 4: Maelezo ya sehemu zilizoongezwa nje ya mtandao za seti ya data ya HaVQA kwa mafunzo na tathmini.

p04-04.png

Kwa kuchanganya tatu-tatu za asili na tatu-tatu zilizoongezwa, tunapata seti ya data iliyoongezwa ya HaVQA_aug, ambayo ukubwa wake ni takriban mara mbili ya ukubwa wa korasi asili ya HaVQA. Kila mfano wa mafunzo unawakilishwa kama (q<sub>ha-aug</sub>, iha-aug, aha-aug), ambapo q<sub>ha-aug</sub> inaashiria swali la Kihausa lililofafanuliwa upya na kutafsiriwa, iha-aug picha iliyobadilishwa, na a<sub>ha-aug</sub> jibu la Kihausa linalolingana.

Usanifu wa mafunzo unaakisi mpangilio wa msingi: swali linasimbwa na LLM, picha iliyoongezwa inachakatwa na Transformer ya kuona, na uwakilishi wa aina nyingi uliounganishwa unaainishwa katika seti maalum ya kategoria za majibu ya Kihausa. Mbinu ya nje ya mtandao inaboresha aina zote mbili za maandishi na picha kabla ya mafunzo.

## 5 Matokeo na Mjadala

Alama bora za Usahihi na Wu-Palmer zilizofikiwa na kila LLM chini ya mifumo hii zinawasilishwa katika Jedwali la 5 na 6.

Chini ya msingi wa bila uongezaji, llama-3.2-1B + clip-vit-base-patch32 inafikia Usahihi wa 19.68% na WUP, ikiwa na F1 ya juu zaidi kati ya jozi zote (Jedwali la 5). Hii inabaki chini ya WUP ya 30.86% iliyoripotiwa kwa DeiT-Base-P-224 + BERT-Base-Hausa (Parida et al., 2023a). Kinachojulikana, llama-3.2-1B inafanya kazi kwa uthabiti katika visimbaji vyote vya picha licha ya kukosa mafunzo ya awali mahususi ya Kihausa. Kwa uongezaji wa nje ya mtandao, jozi nyingi za LLM-picha zinaonyesha mafanikio makubwa, hasa kwa LLM zilizofunzwa awali kwa Kihausa. Gemini + vit-base-patch16-224-in21k inafikia Wu-Palmer 35.89%, Usahihi 35.85%, na F1 15.32% (Jedwali 6). mT0-base/large pamoja na MAE-Base pia inanufaika kwa kiasi kikubwa (Wu-Palmer 32.19/35.30%, Usahihi 32.16/35.27%, F1 9.89/13.45%). Miundo isiyofunzwa awali kwa Kihausa kama vile bloomz na llama-3.2-1B hupata mafanikio madogo; k.m., llama-3.2-1B + clip-vit-base-patch32 huonyesha F1 3.11%, sawa na uongezaji data wa ndani, ikionyesha kwamba uthabiti wake wa msingi hudumu lakini huboreshwa kidogo chini ya uongezaji data wa nje ya mtandao. Kwa ujumla, uongezaji wa nje ya mtandao unafaa zaidi kwa miundo msingi iliyofunzwa awali kwa Kihausa.

p05-01.png

Jedwali 5: Usahihi Bora, Wu-Palmer, na alama ya F1 kwa kila LLM kwenye HaVQA - usanidi wa msingi.

p05-02.png

Jedwali 6: Usahihi Bora, Wu-Palmer, na alama ya F1 kwa kila LLM kwenye HaVQA - uongezaji wa nje ya mtandao.

## 5.1 Uchambuzi wa Mifumo na Mapungufu

Licha ya matokeo ya kuahidi, mfumo wetu wa VQA wa Kihausa una vikwazo kadhaa. Kwanza, HaVQA ina ukubwa na utofauti mdogo, na maandishi ya Kihausa yaliyoongezwa kiotomatiki yanaweza kuleta kelele.bPili, mfumo hushughulikia picha tuli pekee, ukikosa pembejeo tajiri zaidi za namna nyingi (k.m., video, muktadha wa anga), na tofauti za lahaja au tahajia katika Kihausa hazijawakilishwa vya kutosha, hivyo kupunguza ujumlishaji. Ufafanuzi wa modeli pia una vikwazo, kwani modeli kubwa hubaki zisizo wazi bila mifumo jumuishi ya ufafanuzi.

Uchambuzi wetu unaonyesha kwamba uongezaji wa nje ya mtandao unanufaisha kwa kiasi kikubwa LLM zilizofunzwa awali kwa Kihausa (mT0, AfriBERTa, Afro-XLM-R, Gemini), huku modeli zisizo za Kihausa (BloomZ, LLaMA, DeepSeek) zikipata faida ndogo (Jedwali 6). Hii inapendekeza kwamba maboresho hayatokani tu na ongezeko la kiasi cha data, bali na sentensi zilizoandikwa upya kwa maneno mengine zinazolingana kiisimu zinazotumiwa na vitokenishaji vinavyofahamu Kihausa. Hata hivyo, hakuna modeli zetu zilizorekebishwa vizuri kwa Kihausa (Jedwali 2), kwa hiyo uongezaji wa nje ya mtandao unaweza kufanya kazi kama mbadala wa urekebishaji, ukiwezekana kutilia chumvi faida. Kazi ya baadaye inajumuisha majaribio yaliyodhibitiwa ili kutenganisha athari za kiasi na utofauti na uchujaji mkali zaidi wa sentensi za sintetiki zilizoandikwa upya.

p05-03.png

Jedwali 7: Alama za Wu-Palmer za Bert-Hausa na visimbaji vinne vya taswira kwenye HaVQA(Parida et al., 2023b).

## 6 Hitimisho na Kazi za Baadaye

Utafiti huu unawasilisha mfumo wa Hausa VQA unaotegemea uainishaji, ukichanganya LLM zilizorekebishwa vizuri na transformer za kisasa za kuona. Majaribio kwenye HaVQA yanaonyesha kuwa uongezaji wa data nyingi za aina mbalimbali nje ya mtandao, ulioboreshwa kulingana na vipengele vya kiisimu na kitamaduni vya Kihausa, unaboresha kwa kiasi kikubwa utendaji, na kufikia Usahihi wa 35.85%, Wu-Palmer wa 35.89%, na F1 wa 15.32%—yakizidi viwango vya awali kwa zaidi ya 5%. Matokeo haya yanaangazia thamani ya mafunzo ya awali yanayolenga lugha maalum na uboreshaji wa aina nyingi katika VQA yenye rasilimali chache. Kazi ya baadaye inajumuisha kupanua HaVQA kuwa kigezo cha lugha nyingi cha MT-VQA, kuboresha ufasirikaji kupitia uchanganuzi wa umakini wa njia mtambuka, na kujumlisha mfumo huo kwa Lugha nyingine za Afrika. Pia tunapanga kuboresha usambazaji kupitia ukandamizaji wa modeli, usafishaji wa maarifa, na upanuzi wa aina nyingi kwa usemi na video. Pia tutasisitiza upatanishi wa kimaadili, usikivu wa kitamaduni, na kupunguza upendeleo ili kukuza AI jumuishi na yenye usawa ya aina nyingi kwa lugha zisizowakilishwa vya kutosha.

## Maelezo

1 https://github.com/Alimiji/LLM_QRV_Hausa_HaVQA_aug

2 https://www.nltk.org/api/nltk.corpus.reader.wordnet.html

3 https://github.com/Alimiji/LLM_QRV_Hausa_HaVQA_aug

## Marejeo

David Ifeoluwa Adelani and 1 others. 2025. IrokoBench: A new benchmark for african languages in the age of large language models. https://aclanthology.org/2025.naacl-long.139/.

Jesujoba Olabode Alabi, David Ifeoluwa Adelani, Marius Mosbach, and Dietrich Klakow. 2022. Adapting pre-trained language models to african languages via multilingual adaptive fine-tuning. In Findings of ACL, pages 1-17.

Stanislaw Antol, Arjun Agrawal, Jiasen Lu, Margaret Mitchell, Dhruv Batra, C. Lawrence Zitnick, and Devi Parikh. 2015. Vqa: Visual question answering. In Proceedings of the IEEE International Conference on Computer Vision (ICCV).

Damian Blasi, Antonios Anastasopoulos, and Graham Neubig. 2022. Systematic inequalities in language technology performance across the world's languages. In Proceedings of the 60th Annual Meeting of the Association for Computational Linguistics (Volume 1: Long Papers), pages 5486-5505, Dublin, Ireland. Association for Computational Linguistics.

Long Chen, Yuhang Zheng, and Jun Xiao. 2022. Rethinking data augmentation for robust visual question answering. In European Conference on Computer Vision (ECCV).

Alexis Conneau, Karthik Khandelwal, Naman Goyal, Vishrav Chaudhary, Guillaume Wenzek, Felipe Guzmän, Edouard Grave, Myle Ott, Luke Zettlemoyer, and Veselin Stoyanov. 2020. Unsupervised cross-lingual representation learning at scale. In Proceedings of ACL, pages 8440-8451.

Jacob Devlin, Ming-Wei Chang, Kenton Lee, and Kristina Toutanova. 2018. Bert: Pre-training of deep bidirectional transformers for language understanding. arXiv preprint arXiv:1810.04805.

Bosheng Ding, Chengwei Qin, Ruochen Zhao, Tianze Luo, Xinze Li, Guizhen Chen, Wenhan Xia, Junjie Hu, Luu Anh Tuan, and Shafiq Joty. 2024. Data augmentation using llms: Data perspectives, learning paradigms and challenges. In Findings of the Association for Computational Linguistics ACL 2024, pages 1679-1705.

John Doe, Alice Smith, and Rahman Mohammed. 2023. Afrolm: A self-active learning-based multilingual pre-trained language model for 23 african languages. arXiv preprint.

Alexey Dosovitskiy, Lucas Beyer, Alexander Kolesnikov, Dirk Weissenborn, Xiaohua Zhai, Thomas Unterthiner, Mostafa Dehghani, Matthias Minderer, Georg Heigold, Sylvain Gelly, Jakob Uszkoreit, and Neil Houlsby. 2020. An image is worth 16x16 words: Transformers for image recognition at scale. arXiv preprint arXiv:2010.11929.

Dheeru Dua, Yizhong Wang, Pradeep Dasigi, Gabriel Stanovsky, Sameer Singh, and Matt Gardner. 2020. Beyond answering: Towards multi-step reasoning in machine reading comprehension. In Proceedings of the 58th Annual Meeting of the Association for Computational Linguistics (ACL), pages 8849-8863.

Michael A Hedderich, Lukas Lange, Heike Adel, Jannik Strötgen, and Dietrich Klakow. 2021. A survey on recent approaches for natural language processing in low-resource scenarios. Proceedings of the 2021 Conference of the North American Chapter of the Association for Computational Linguistics: Human Language Technologies, pages 2545-2568.

Katharina Kann, Kyunghyun Cho, and Samuel R. Bowman. 2019. Towards realistic practices in low-resource natural language processing: The development set. In Proceedings of the 2019 Conference on Empirical Methods in Natural Language Processing and the 9th International Joint Conference on Natural Language Processing (EMNLP-IJCNLP), pages 3342-3349, Hong Kong, China. Association for Computational Linguistics.

Ranjay Krishna, Yuke Zhu, Oliver Groth, Justin Johnson, Kenji Hata, Joshua Kravitz, Stephanie Chen, Yannis Kalantidis, Li-Jia Li, David A. Shamma, Michael S. Bernstein, and Li Fei-Fei. 2017. Visual genome: Connecting language and vision using crowdsourced dense image annotations. In International Journal of Computer Vision (IJCV), volume 123, pages 32-73. Springer.

Raghavendra Kumar, Michael Hedderich, Bonaventure F Dossou, Chris C Emezue, Krešimir Šojat, Heike Adel, and Iryna Gurevych. 2022. Towards data and benchmarking for african languages. In Proceedings of the 60th Annual Meeting of the Association for Computational Linguistics (ACL), pages 3554-3573.

Jiasen Lu, Dhruv Batra, Devi Parikh, and Stefan Lee. 2019. Vilbert: Pre-training task-agnostic visiolinguistic representations for vision-and-language tasks. In Advances in Neural Information Processing Systems (NeurIPS), volume 32. Curran Associates, Inc.

Mateusz Malinowski and Mario Fritz. 2014. A multiworld approach to question answering about realworld scenes based on uncertain input. Advances in Neural Information Processing Systems, 27.

Francis Stephen MBWANA and Dang Long Hoang. 2025. Swahilivqa: A dataset for visual question answering in swahili language. In 2025 International Conference on Multimedia Analysis and Pattern Recognition (MAPR), pages 1-6.

Shamsuddeen Hassan Muhammad, Ibrahim Said Ahmad, Idris Abdulmumin, Falalu Ibrahim Lawan, Sukairaj Hafiz Imam, Yusuf Aliyu, Sani Abdullahi Sani, Ali Usman Umar, Tajuddeen Gwadabe, Kenneth Church, and Vukosi Marivate. 2025. HausaNLP: Current status, challenges and future directions for Hausa natural language processing. In Proceedings of the Sixth Workshop on African Natural Language Processing (AfricaNLP 2025), pages 176-191, Vienna, Austria. Association for Computational Linguistics.

Shravan Nayak, Kanishk Jain, Rabiul Awal, Siva Reddy, Sjoerd Van Steenkiste, Lisa Anne Hendricks, Aishwarya Agrawal, and 1 others. 2024. Benchmarking vision language models for cultural understanding. arXiv preprint arXiv:2407.10920.

Wilhelmina Nekoto, Vukosi Marivate, Taiwo Fagbohungbe, and et al. 2020. Participatory research for low-resourced machine translation: A case study in african languages. Findings of the Association for Computational Linguistics: EMNLP 2020, pages 2144-2160.

Kelechi Ogueji, Yuxin Zhu, and Jimmy Lin. 2021. Small data? no problem! exploring the viability of pre-trained multilingual language models for low-resourced languages. In Proceedings of the 1st Workshop on Multilingual Representation Learning, pages 1-11.

Jessica Ojo, Kelechi Ogueji, Pontus Stenetorp, and David Ifeoluwa Adelani. 2023. How good are large language models on african languages? arXiv preprint arXiv:2311.07978.

Victor Tolulope Olufemi, Oreoluwa Boluwatife Babatunde, Emmanuel Bolarinwa, and Kausar Yetunde Moshood. 2025. Challenging multimodal LLMs with african standardized exams: A document VQA evaluation. In CVPR 2025 Workshop Vision Language Models For All.

Shantipriya Parida, Idris Abdulmumin, Shamsuddeen H. Muhammad, Aneesh Bose, Guneet S. Kohli, Ibrahim S. Ahmad, Ketan Kotwal, Sayan D. Sarkar, Ondrej Bojar, and Habeebah A. Kakudi. 2023a. Havqa: A dataset for visual question answering and multimodal research in hausa language. In Findings of the Association for Computational Linguistics: ACL 2023, pages 10162-10183.

Shantipriya Parida, Idris Abdulmumin, Shamsuddeen Hassan Muhammad, Aneesh Bose, Guneet Singh Kohli, Ibrahim Said Ahmad, Ketan Kotwal, Sayan Deb Sarkar, Ondřej Bojar, and Habeebah Kakudi. 2023b. HaVQA: A dataset for visual question answering and multimodal research in Hausa language. In Findings of the Association for Computational Linguistics: ACL 2023, pages 10162-10183, Toronto, Canada. Association for Computational Linguistics.

Fabian Pedregosa, Gaël Varoquaux, Alexandre Gramfort, Vincent Michel, Bertrand Thirion, Olivier Grisel, Mathieu Blondel, Peter Prettenhofer, Ron Weiss, Vincent Dubourg, Jake Vanderplas, Alexandre Passos, David Cournapeau, Matthieu Brucher, Matthieu Perrot, and Édouard Duchesnay. 2011. Scikit-learn: Machine learning in python. Journal of Machine Learning Research, 12(85):2825-2830.

Pranav Rajpurkar, Jian Zhang, Konstantin Lopyrev, and Percy Liang. 2016. Squad: 100,000+ questions for machine comprehension of text. In Proceedings of the 2016 Conference on Empirical Methods in Natural Language Processing, pages 2383-2392.

David Romero, Chenyang Lyu, Haryo Akbarianto Wibowo, Teresa Lynn, Injy Hamed, Aditya Nanda Kishore, Aishik Mandal, Alina Dragonetti, Artem Abzaliev, Atnafu Lambebo Tonja, Bontu Fufa Balcha, Chenxi Whitehouse, Christian Salamea, Dan John Velasco, David Ifeoluwa Adelani, David Le Meur, Emilio Villa-Cueva, Fajri Koto, Fauzan Farooqui, and 57 others. 2024. Cvqa: Culturally-diverse multilingual visual question answering benchmark. Preprint, arXiv:2406.05967.

Rico Sennrich, Barry Haddow, and Alexandra Birch. 2016. Neural machine translation of rare words with subword units. In Proceedings of the 54th Annual Meeting of the Association for Computational Linguistics (ACL), pages 1715-1725.

Connor Shorten and Taghi M. Khoshgoftaar. 2019a. A survey on image data augmentation for deep learning. Journal of Big Data, 6(1):60.

Connor Shorten and Taghi M. Khoshgoftaar. 2019b. A survey on image data augmentation for deep learning. Journal of Big Data, 6(1):60.

Hao Tan and Mohit Bansal. 2019. Lxmert: Learning cross-modality encoder representations from transformers. In Proceedings of the 2019 Conference on Empirical Methods in Natural Language Processing and the 9th International Joint Conference on Natural Language Processing (EMNLP-IJCNLP), pages 5100-5111, Hong Kong, China. Association for Computational Linguistics.

Jason Wei and Kai Zou. 2019. Eda: Easy data augmentation techniques for boosting performance on text classification tasks. arXiv preprint arXiv:1901.11196.

Genta Indra Winata, Frederikus Hudi, Patrick Amadeus Irawan, David Anugraha, Rifki Afina Putri, Wang Yutong, Adam Nohejl, Ubaidillah Ariq Prathama, Nedjma Ousidhoum, Afifa Amriani, Anar Rzayev, Anirban Das, Ashmari Pramodya, Aulia Adila, Bryan Wilie, Candy Olivia Mawalim, Cheng Ching Lam, Daud Abolade, Emmanuele Chersoni, and 8 others. WorldCuisines: A massive-scale benchmark for multilingual and multicultural visual question answering on global cuisines.

Zhibiao Wu and Martha Palmer. 1994. Verbs semantics and lexical selection. ACL '94, page 133-138, USA. Association for Computational Linguistics.

Suorong Yang, Weikang Xiao, Mengchen Zhang, Suhan Guo, Jian Zhao, and Furao Shen. 2022. Image data augmentation for deep learning: A survey. arXiv preprint arXiv:2204.08610.

Hao Yu, Jesujoba Oluwadara Alabi, Andiswa Bukula, Jian Yun othersZhuang, and 1 others. 2025. INJONGO: A multicultural intent detection and slotfilling dataset for 16 African languages. In Proceedings of the 63rd Annual Meeting of the Association for Computational Linguistics (Volume 1: Long Papers), pages 9429-9452, Vienna, Austria. Association for Computational Linguistics.

Xiang Zhang, Junbo Zhao, and Yann LeCun. 2015. Character-level convolutional networks for text classification. In Advances in Neural Information Processing Systems (NeurIPS), pages 649-657.
