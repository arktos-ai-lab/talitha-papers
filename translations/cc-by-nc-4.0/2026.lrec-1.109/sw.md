> Machine translation (sw) of "MzansiText and MzansiLM: An Open Corpus and Decoder-Only Language Model for South African Languages" by Anri M. Lombard, Simbarashe Mawere, Temi Aina, Ethan Wolff, Sbonelo Gumede, Elan Novick, Francois Meyer, Jan Buys, https://aclanthology.org/2026.lrec-1.109/, licensed Creative Commons Attribution-NonCommercial 4.0 International (https://creativecommons.org/licenses/by-nc/4.0/). Translation by Ernst van Gassen (Arktos AI Lab), made with open models (fix-deepseek-v4-pro, glossary, madlad-7b, qwen3.6-27b, rescue-deepseek-v4-pro, rescue-deepseek-v4-pro-bank); checked against the original by automated review, and sentences with errors were replaced by another open-model translation; not reviewed by a human; changes were made.

## MzansiText na MzansiLM: Korasi Huria na Modeli ya Lugha ya Kisimbuzi Pekee kwa Lugha za Afrika Kusini

Anri M. Lombard, Simbarashe Mawere, Temi Aina, Ethan Wolff, Sbonelo Gumede, Elan Novick, Francois Meyer, Jan Buys

**Taasisi**  
Anri Lombard, Simbarashe Mawere, Temi Aina, Ethan Wolff, Sbonelo  
Gumede, Elan Novick, Francois Meyer, and Jan Buys  
University of Cape Town  
Cape Town, South Africa  
  


## Muhtasari

Modeli za lugha za kisimbuzi pekee zinaweza kubadilishwa kwa kazi mbalimbali kupitia urekebishaji wa maelekezo, lakini kiwango ambacho hii inapanuka kwa kiwango kidogo kwa lugha zenye rasilimali chache bado hakijulikani. Tunazingatia lugha za Afrika Kusini, ambapo hatufahamu modeli ya kisimbuzi pekee inayopatikana kwa umma ambayo inalenga wazi lugha zote kumi na moja rasmi za maandishi, tisa kati yake zikiwa zenye rasilimali chache. Tunawasilisha MzansiText, korasi ya mafunzo ya awali ya lugha nyingi iliyochaguliwa na mchakato wa kuchuja unaoweza kurudiwa, na MzansiLM, modeli ya lugha yenye vigezo milioni 125 iliyofunzwa kutoka mwanzo. Tunatathmini MzansiLM kwenye uelewa wa lugha asilia na uzalishaji kwa kutumia taratibu tatu za urekebishaji: urekebishaji wa lugha moja mahususi kwa kazi, urekebishaji wa lugha nyingi mahususi kwa kazi, na urekebishaji wa maelekezo wa jumla wa kazi nyingi. Urekebishaji wa lugha moja mahususi kwa kazi unafikia utendaji imara kwenye uzalishaji wa data-kwa-maandishi, ukifikia 20.65 BLEU kwenye isiXhosa na kushindana na modeli linganishi za kisimbaji-kisimbuzi zilizo kubwa zaidi ya mara kumi. Urekebishaji wa lugha nyingi mahususi kwa kazi unanufaisha lugha zinazohusiana kwa karibu kwenye uainishaji wa mada, ukifikia 78.5% macro-F1 kwenye uainishaji wa habari za isiXhosa. Ingawa MzansiLM inabadilika kwa ufanisi kwa kazi za NLU na NLG zilizosimamiwa, hoja ya mifano michache inabaki kuwa changamoto kwa ukubwa huu wa modeli, huku utendaji ukiwa karibu na bahati nasibu hata kwa modeli za kisimbuzi pekee kubwa zaidi. Tunatoa MzansiText na MzansiLM ili kutoa modeli linganishi ya kisimbuzi pekee inayoweza kuzalishwa tena na mwongozo wazi kuhusu mikakati ya urekebishaji kwa lugha za Afrika Kusini kwa kiwango kidogo.

## Maneno Muhimu

uundaji wa korasi, uundaji modeli wa lugha, modeli za uwakilishaji wa lugha, lugha zenye rasilimali chache, wingilugha, uzalishaji wa lugha asilia, urekebishaji, utambuzi wa huluki zenye majina, uainishaji wa maandishi, lugha za Afrika Kusini

## 1. Utangulizi

Utumiaji wa modeli kubwa za lugha (LLM) kwa kazi za uchakataji wa lugha asilia umeendelea kupitia awamu tatu: modeli zilizofunzwa awali zilizorekebishwa kwa kazi maalum (BERT, T5) (Devlin et al., 2019; Raffel et al., 2020), ujifunzaji katika muktadha wakati wa makisio (GPT-3) (Brown et al., 2020), na urekebishaji wa maelekezo kwa kupanuka kwa jumla zaidi (Wei et al., 2022; Wang et al., 2023). Kila awamu imetegemea modeli zinazozidi kuwa kubwa na data zaidi ya mafunzo ya awali, ikizuia utumikaji wa moja kwa moja kwa mazingira yenye rasilimali chache.

Kwa lugha za Afrika, utafiti wa modeli za lugha kihistoria umeongozwa na mbinu za kisimbaji-pekee na kisimbaji–kisimbuzi (Ogueji et al., 2021; Alabi et al., 2022; Ogundepo et al., 2022; Adelani et al., 2022a), ingawa kazi ya kisimbuzi-pekee imeongezeka hivi karibuni (Tonja et al., 2024a; Uemura et al., 2024; Buzaaba et al., 2025). Hata hivyo, utafiti wa kisimbuzi-pekee kwa lugha za Afrika bado uko katika hatua za awali kwa kulinganisha, na modeli linganishi nyingi zilizoimarika zaidi bado ni modeli za kisimbaji-pekee au kisimbaji–kisimbuzi. Katika makala hii, tunazingatia lugha za Afrika Kusini, nchi yenye utofauti mkubwa wa lugha.

Afrika Kusini inatambua lugha kumi na moja rasmi za maandishi: Sepedi (Kisotho cha Kaskazini), Sesotho, Setswana, siSwati, Tshivenda, Xitsonga, Afrikaans, Kiingereza, isiNdebele, isiXhosa, na isiZulu. Kiafrikana na Kiingereza ni lugha za Kihindi-Kiulaya katika tawi la Kigermanik Magharibi, huku zile tisa zilizobaki zikiwa lugha za Kibantu. Lugha za Kibantu ni za kiambatanishi na zinaonyesha mifumo imara ya ngeli (Nurse na Philippson, 2004). Jedwali la 1 linafupisha matumizi ya lugha ya nyumbani na linaonyesha kuwa ni asilimia 8.7 tu ya Waafrika Kusini wanaozungumza Kiingereza nyumbani (Statistics South Africa, 2024), jambo linalosisitiza umuhimu wa teknolojia za lugha zinazofanya kazi katika seti nzima ya lugha rasmi.

Makala hii inatambulisha MzansiText na MzansiLM, korasi ya mafunzo ya awali ya lugha nyingi iliyoratibiwa na modeli ya kisimbuzi-pekee yenye vigezo milioni 125 iliyofunzwa kutoka mwanzo ikiwa na ufunikaji wa mafunzo ya awali katika lugha zote kumi na moja rasmi za maandishi za Afrika Kusini. Seti ya data inapatikana kwenye HuggingFace katika anrilombard/mzansi-text na modeli katika anrilombard/mzansilm-125m.

Tunatathmini kwa utaratibu taratibu tatu za urekebishaji: urekebishaji wa lugha moja mahususi kwa kazi, urekebishaji wa lugha nyingi mahususi kwa kazi, na urekebishaji wa maelekezo wa kazi nyingi kwa ujumla. MzansiLM inafikia utendaji wa ushindani katika baadhi ya kazi za uzalishaji na uwekaji lebo za mfuatano licha ya idadi yake ndogo ya vigezo, katika baadhi ya matukio ikizidi modeli za kisimbuzi-pekee ambazo ni kubwa zaidi ya mara kumi, ingawa usanifu unaotegemea kisimbaji unadumisha faida katika uainishaji na kazi nyingine za utabiri uliopangwa na hoja za mifano michache inabaki kuwa changamoto katika kiwango hiki. Kwa muhtasari, makala hii inachangia:

p02-01.png

Jedwali 1: Idadi ya wazungumzaji wa L1 kwa lugha kumi na moja rasmi za maandishi za Afrika Kusini (Statistics South Africa, 2024).

Pia tunatoa kwa umma msimbo wetu wa utayarishaji wa data, mafunzo ya awali, na tathmini.

MzansiText, korasi iliyochaguliwa ya mafunzo ya awali yenye mchakato wa utayarishaji unaoweza kurudiwa na ufunikaji wa mafunzo ya awali kwa lugha zote kumi na moja rasmi za kuandika za Afrika Kusini.

MzansiLM, modeli ya vigezo milioni 125 ya kisimbuzi pekee iliyofunzwa kuanzia mwanzo kwenye MzansiText.

Ulinganisho wa kimfumo wa mbinu tofauti za urekebishaji wa maelekezo katika kazi zilizopo za lugha za Afrika Kusini, ukionyesha pale modeli za kisimbuzi pekee zinapofanya vyema na pale ambapo bado zinapungukiwa.

## 2. Kazi Zinazohusiana

Utafiti wa sasa katika NLP ya Afrika unazidi kuchunguza usanifu wa kisimbuzi pekee, ingawa modeli linganishi imara za uzani wazi bado zinatawaliwa na modeli za kisimbaji pekee na za kisimbaji–kisimbuzi. AfriBERTa (Ogueji et al., 2021) inatoa modeli linganishi za kisimbaji pekee zilizofunzwa kuanzia mwanzo kwa lugha kadhaa za Afrika. AfroXLMR (Alabi et al., 2022) inarekebisha XLM-R (Conneau et al., 2020) kwa lugha za Afrika kupitia mafunzo ya awali yanayoendelea. Kwa upande wa kisimbaji-kisimbuzi, AfriTeVa (Ogundepo et al., 2022; Oladipo et al., 2023) hujenga modeli za mfuatano-kwa-mfuatano kwa kufanya mafunzo ya awali kwenye korasi ya WURA, jambo ambalo huboresha ubora kwa lugha za Afrika. Afri-mT5 (Adelani et al., 2022a) hurekebisha mT5 (Xue et al., 2021) kwa lugha za Afrika kupitia mafunzo ya awali yanayoendelea. Aya-101 (Üstün et al., 2024) ni modeli ya kisimbaji-kisimbuzi iliyorekebishwa kwa maelekezo inayofunika lugha 101, ikitoa kumbukumbu pana ya lugha nyingi.

Kazi ndogo lakini inayoongezeka inachunguza modeli za kisimbuzi-pekee kwa lugha za Afrika. InkubaLM (Tonja et al., 2024a) ni LM yenye vigezo 0.4B iliyofunzwa kuanzia mwanzo kwenye korasi inayojumuisha isiZulu, isiXhosa, Kiyoruba, Kihausa, na Kiswahili, ikifikia matokeo ya ushindani kwenye AfriXNLI na AfriMMLU, ikishinda SmolLM-1.7B (Allal et al., 2024) na kulingana au kuzidi LLaMA 3-8B (Dubey et al., 2024) kwenye kazi hizi licha ya kuwa na vigezo vichache zaidi. AfroLlama-V1 Jacaranda Health et al. (2024) hutumia mafunzo ya awali endelevu na urekebishaji wa maelekezo kwa Llama-3-8B kwa Kiswahili, isiXhosa, isiZulu, Kiyoruba, Kihausa, na Kiingereza. AfriInstruct (Uemura et al., 2024) huendeleza mafunzo ya awali ya LLaMA-2-7B kwenye lugha za Afrika, na baadaye urekebishaji wa maelekezo kwenye kazi mbalimbali za Kiafrika. Lugha-Llama (Buzaaba et al., 2025) hurekebisha Llama-3.1-8B (Buzaaba et al., 2025) kupitia mafunzo ya awali yanayoendelea kwa lugha za Afrika.

Kazi yetu inashughulikia mapungufu matatu. Kwanza, modeli za awali za kisimbuzi pekee hufunika tu vikundi vidogo vya lugha za Afrika Kusini (hasa Kiafrikana, isiXhosa, isiZulu), kamwe zote kumi na moja. Pili, mikakati ya urekebishaji haifanyiwi ulinganishaji mara nyingi: baadhi huzingatia kuendelea kwa mafunzo ya awali (Alabi et al., 2022; Ogundepo et al., 2022; Buzaaba et al., 2025), nyingine huzingatia urekebishaji wa maelekezo (Uemura et al., 2024), lakini ulinganishaji wa kimfumo katika urekebishaji wa maelekezo ya kazi mahususi ya lugha moja, ya lugha nyingi, na ya kazi nyingi bado haupo. Tatu, tathmini hujikita kwenye vigezo vya upimaji vipana ambavyo mara nyingi huacha lugha zilizo katika kiwango cha chini cha wigo wa upatikanaji wa rasilimali (IrokoBench (Adelani et al., 2025), AfriQA (Ogundepo et al., 2023)) badala ya seti za data kamili mahususi kwa lugha za Afrika Kusini zinazofunika uelewa na uzalishaji.

## 3. Seti ya Data ya Mafunzo ya Awali (MzansiText)

Kufunza modeli ya lugha ya kisimbuzi pekee kutoka mwanzo kwanza kunahitaji korasi ya mafunzo ya awali inayofaa. Kwa hiyo, tunajenga MzansiText, korasi ya lugha nyingi iliyochaguliwa kwa lugha kumi na moja rasmi za kuandika za Afrika Kusini, kwa kuunganisha vyanzo vya umma na kutumia mstari wa utayarishaji unaoweza kurudishwa unaotegemea mazoea bora yaliyothibitishwa kwa korasi za wavuti na za lugha nyingi kwa kiwango kikubwa. Sehemu hii inawasilisha vyanzo vya data, mstari wa utayarishaji, na usambazaji wa vipashio msingi unaotokea.

## Chanzo

Tunatumia rasilimali za lugha za umma zenye ufunikaji wa kimsingi au umuhimu kwa lugha za Afrika Kusini.

mC4 (Raffel et al., 2020) inajumuisha maandishi ya wavuti ya Common Crawl katika lugha 101 kwa kuchuja na kuondoa nakala rudufu.

CulturaX (Nguyen et al., 2024) ni seti kubwa ya data ya lugha nyingi inayotumia mchakato wa utambuzi wa lugha na usafishaji wa hatua nyingi.

WURA (Oladipo et al., 2023) inasafisha mC4 kwa lugha za Afrika na kuichanganya na utambazaji uliolengwa wa tovuti za habari za ndani.

Glot500-c (Imani et al., 2023) inafunika lugha 511, ikikusanya vyanzo vingi na kutumia usafishaji na uondoaji wa nakala rudufu.

NCHLT Text (Eiselen na Puttkammer, 2014) hutoa korasi za lugha moja zilizoratibiwa kwa lugha za Afrika Kusini zilizotengenezwa kupitia mipango ya kitaifa. Nyenzo hiyo ni ndogo, lakini safi zaidi, kuliko korasi nyingine zilizotambazwa kwenye wavuti.

CC100 (Wenzek et al., 2020) inajumuisha data ya lugha moja iliyotolewa kutoka Common Crawl. Inatoa ufunikaji mpana lakini ubora usio thabiti, hivyo uchujaji zaidi unatumika kwa malengo yetu.

ParaCrawl (ParaCrawl Project, 2020) ni maandishi sambamba yaliyopangiliwa kwa sentensi yaliyochimbwa kutoka kwenye wavuti. Inafaa kama kiashiria cha maudhui na istilahi za ndani ya lugha, ingawa kelele za upangiliaji na upotoshaji wa kikoa ni changamoto zinazojulikana na zinapunguzwa kwa uchujaji mkali na uondoaji wa nakala rudufu. Tunatumia data ya lugha za Afrika ya lugha moja inayotokana na ParaCrawl kwa WMT2022.

Inkuba-Mono (Lelapa AI - Fundamental Research Team, 2024) hutoa korasi za lugha moja zinazotumika kwa familia ya Inkuba ya LM (Tonja et al., 2024b). Inajumuisha isiZulu na isiXhosa miongoni mwa lugha tano za Afrika, na inategemea maandishi ya wavuti ya umma na vyanzo vya habari kwa lugha mahususi.

## Usawa wa lugha

Tunagawanya data ya mafunzo ya awali katika sehemu za mafunzo, uthibitishaji, na majaribio za 80%/10%/10%. Hata hivyo, ili kuzuia lugha zenye rasilimali nyingi kutawala kuacha mapema na uteuzi wa modeli, seti za uthibitisho na majaribio zimewekewa kikomo cha vipashio msingi milioni mbili kwa kila lugha. Isipokuwa imeelezwa vinginevyo, hesabu zote za vipashio msingi zinakokotolewa kwa kigawanyaji vipande chenye vipashio msingi 65,536 kilichoelezwa katika Sehemu ya 4. Jedwali la 2 linaripoti hesabu za vipashio msingi kwa kila lugha na sehemu ndani ya mgawanyiko. Kumbuka kwamba tunatumia data za Kiingereza kutoka WURA, Glot500, na NCHLT Text pekee.

Kutokana na ukosefu wa uwiano wa rasilimali kati ya lugha, usambazaji unaotokana una upendeleo mkubwa kuelekea Kiafrikana na Kiingereza (takriban 84% kwa pamoja). Tulijaribu mchanganyiko wa mafunzo ya awali uliosawazishwa zaidi kwa kuwekea Kiingereza na Kiafrikana kikomo cha 25% kila moja katika data zoezi. Hata hivyo, toleo hili lililosawazishwa lilisababisha uharibifu unaopimika kwenye kazi zinazofuata (tazama Kiambatisho A). Kwa hiyo tulihifadhi usambazaji wa asili ili kuongeza kiwango cha data za ubora wa juu zinazoweza kutumika katika mazingira haya ya rasilimali chache, huku tukihakikisha ufunikaji wa mafunzo ya awali kwa kila lugha rasmi.

## Mfumo wa utayarishaji

Tunaweka utendaji wa mnyororo wa hatua nyingi wa hakika kwa kutumia Datatrove ili kuweka viwango vya ubora sawa kati ya chanzo na lugha (Hugging Face DataTrove Team, 2024). Muundo unafuata mbinu bora zilizoripotiwa kwa korasi kubwa za wavuti kama vile C4/T5 (Raffel et al., 2020), Gopher (Rae et al., 2021), CulturaX (Nguyen et al., 2024), na FineWeb (Penedo et al., 2024):

1. Tekeleza utambuzi wa lugha katika kiwango cha hati na mstari, ukihifadhi sehemu ambazo lugha yake kuu ni mojawapo ya shabaha kumi na moja.

2. Sawazisha na uondoe maandishi ya violezo, ikiwa ni pamoja na kuondoa HTML, usawazishaji wa Unicode, herufi za udhibiti, na nafasi nyeupe ya ziada.

3. Tekeleza vikwazo vya kimuundo kuhusu urefu, hati, na uweke alama usambazaji wa herufi zisizotarajiwa.

4. Ondoa maudhui yanayofanana kabisa na yanayokaribia kufanana kwa kutumia heshi na sahihi za mtindo wa MinHash, ndani na kati ya vyanzo.

5. Tekeleza uchunguzi wa usalama ili kuchuja taarifa za kibinafsi zinazotambulika na maudhui mengine nyeti kwa kutumia heuristiki za kihafidhina.

6. Tumia vichujio vya ubora vya heuristiki kuondoa maandishi yaliyotengenezwa kwa kutumia miundo, yasiyobadilika, na yenye habari chache.

7. Pakia vipande fupi vya ubora wa hali ya juu kwenye rekodi za mafunzo zenye takriban vipashio msingi elfu moja huku ukihifadhi mipaka ya sentensi.

Jedwali la 3 linaripoti hesabu za vipashio msingi kabla na baada ya uondoaji nakala rudufu na uchujaji. Katika lugha zote, uondoaji nakala rudufu huondoa asilimia 4.0 ya hesabu ya awali ya maneno, huku uchujaji unaofuata ukiondoa asilimia 22.9 ya maandishi yaliyoondolewa nakala rudufu, huku upunguzaji mkubwa kabisa wa kiwango ukionekana kwa Kiafrikana, isiZulu, na isiXhosa.

## 4. Mafunzo ya Awali ya Modeli

MzansiLM ni modeli ndogo ya kisimbuzi pekee iliyofunzwa kwenye MzansiText. Tunatumia usanidi wa usanifu kutoka MobileLLM kwa vigezo vya 125M (Liu et al., 2024), ambao hutumia vigezo vya juu vilivyoboreshwa kwa modeli za kiwango kidogo kupitia tafiti za kimfumo za uondoaji vipengele, na tunachukua mrundiko wa kisimbuzi wa mtindo wa LLaMA wenye uangalifu binafsi wa kisababishi (Touvron et al., 2023). Urefu wa juu wa muktadha ni 2,048. Tunafunza kigawanyaji vipande cha BPE (Sennrich et al., 2015) chenye ukubwa wa msamiati wa 65,536 kwenye mgawanyo wetu wa mafunzo ya awali (hesabu zote za vipashio msingi vya seti ya data zilizoripotiwa katika makala hii zimekokotolewa kwa kigawanyaji vipande hiki).

p04-01.png

Jedwali la 2: Hesabu za vipashio msingi kwa lugha na mgawanyo baada ya utambuzi wa lugha na uchujaji kwa kutumia kigawanyaji vipande chetu cha vipashio msingi 65,536. Asilimia zinaonyesha sehemu ya kila lugha ndani ya mgawanyo. Uthibitishaji na majaribio hutumia kikomo cha vipashio msingi milioni mbili kwa kila lugha.

p04-02.png

Jedwali la 3: Hesabu za maneno kwa kila chanzo katika hatua tatu za mchakato, zikijumlishwa katika lugha zote.

Uboreshaji na upangaji ratiba hufuata kichocheo cha MobileLLM katika kiwango cha 125M. Tunafunza kwa vipindi vitano vya mafunzo juu ya mgawanyo wa mafunzo na kufuatilia hasara ya msalaba-entropi na usahihi wa wastani wa vipashio msingi kwenye seti za mafunzo na uthibitishaji. Ili kuzuia lugha zenye rasilimali nyingi zaidi zisitawale hasara iliyotengwa, tunakokotoa wastani wa hasara zilizotengwa katika lugha zote. Uendeshaji wote hutumia vichapuzi vinne vya NVIDIA A100 vyenye kumbukumbu ya GB 80 kila kimoja. Mafunzo ya awali ya mwanzo hadi mwisho hukamilika kwa takriban saa 27.

## 5. Urekebishaji wa Maelekezo

Tunarekebisha MzansiLM ya msingi kwa kazi kadhaa. Katika majaribio yetu tunajaribu mifumo mitatu ya urekebishaji inayotofautiana katika kiwango chake cha upanukaji: urekebishaji wa lugha moja mahususi kwa kazi unawakilisha wigo mwembamba zaidi, urekebishaji wa lugha nyingi mahususi kwa kazi unakusanya lugha zinazohusiana chini ya muundo wa kazi ulioshirikiwa, na urekebishaji wa maelekezo wa kazi nyingi unachanganya kazi na lugha zote katika mchanganyiko mmoja wa mafunzo. Bado haijabainika kutoka kwa fasihi ya sasa ni mfumo upi unaofaa zaidi katika kiwango hiki cha modeli na jinsi hii inavyotofautiana katika lugha na kazi. Kazi za awali zinaonyesha kwamba ufanisi wa urekebishaji wa lugha moja dhidi ya lugha nyingi unatofautiana kulingana na kazi na jozi ya lugha (Eisenschlos et al., 2019; Tang et al., 2021), wakati urekebishaji wa maelekezo wa kazi nyingi unaleta mabadilishano ya ziada kati ya ufunikaji wa kazi na utendaji mahususi wa kazi (Uemura et al., 2024).

## 5.1. Seti za Data

Tulitambua seti za data za Uelewa wa Lugha Asilia na Uzalishaji zinazofunika lugha nyingi za Afrika Kusini ambazo zinafaa kwa urekebishaji wa maelekezo. Jedwali la 4 linaripoti hesabu za mafunzo, uthibitisho, na majaribio kwa seti za data zinazosimamiwa katika mchanganyiko wetu mkuu wa urekebishaji wa maelekezo. Tunatumia migawanyiko iliyopo inapotolewa; vinginevyo, tunaunda mgawanyiko wa uthibitisho uliotabakishwa kutoka kwa data zoezi kwa ajili ya kusitisha mapema.

## Uainishaji wa hati

MasakhaNEWS (Adelani et al., 2023) na SIB-200 (Adelani et al., 2024) hutoa uainishaji wa mada katika kiwango cha hati. MasakhaNEWS ina makala ya habari katika kategoria saba za habari huku SIB-200 ikiwa na sentensi zilizowekwa lebo katika kategoria saba. INJONGO Intent (Yu et al., 2025) inalenga uainishaji wa dhamira ikiwa na kategoria 40 za dhamira katika vikoa vitano.

p05-01.png

Jedwali la 4: Data iliyosimamiwa inayotumika kwa urekebishaji wa maelekezo, ikiripotiwa kwa kila kazi na lugha. Hesabu zinajumuisha vipashio msingi vya ingizo na vya kukamilisha.

## Uwekaji lebo wa mfuatano

Kwa uwekaji lebo wa mfuatano, tunatumia MasakhaPOS (Dione et al., 2023) kwa uwekaji lebo wa aina za maneno na MasakhaNER 2.0 (Adelani et al., 2022b) kwa utambuzi wa huluki zenye majina.

## Uzalishaji

AfriHG (Ogunremi et al., 2024) hutathmini ufupishaji kupitia uzalishaji wa vichwa vya habari kwa isiXhosa na isiZulu, huku T2X (Meyer na Buys, 2024) ikitathmini uzalishaji wa data-kwa-maandishi (kuoanisha vitatu hadi sentensi za maelezo) katika isiXhosa. Upatikanaji wa seti za data za uzalishaji zinazofaa kwa lugha nyingi lengwa bado ni mdogo sana.

## Uelewa wa kusoma na uelewa wa mifano michache

Belebele (Bandarkar et al., 2024) hupima ufahamu wa kusoma kwa chaguo nyingi. IrokoBench (Adelani et al., 2025) ni mkusanyiko wa vigezo linganishi kwa ajili ya kutathmini hoja za mifano michache kwenye lugha za Afrika, unaojumuisha kazi tatu: AfriXNLI kwa makisio ya lugha asilia, AfriMMLU kwa maswali ya chaguo-nyingi yanayotegemea maarifa, na AfriMGSM kwa matatizo ya maneno ya hisabati. Kazi hizi ni changamoto hata kwa LM za kiwango kikubwa, ambazo nyingi zinaonyesha utendaji wa kubahatisha (Adelani et al., 2025).

## 5.2. Mpangilio wa Urekebishaji

Tunapangilia kazi zote zinazosimamiwa kama utabiri wa kipashio kinachofuata, tukihifadhi usanifu wa kisimbuzi-pekee bila kuanzisha vipengele vya kisimbaji au vichwa mahususi vya kazi. Pembejeo hutumia urefu wa juu wa vipashio msingi 2,048 kwa uainishaji na uwekaji lebo na vipashio msingi 1,024 kwa uzalishaji. Tunatumia usitishaji wa mapema kwenye mgawanyo wa uthibitishaji wa kila kazi na kuchagua vituo vya ukaguzi kwa kipimo kikuu cha uthibitishaji cha kazi, kwa kutumia usahihi wa kipashio msingi kwa uwekaji lebo wa mfuatano na vipimo vya kiwango cha kazi mahali pengine. Wakati violezo vingi vya maelekezo vinapatikana, mafunzo huzunguka kupitia hivyo ili kufunika miundo inayokutana katika udokezaji wa picha sifuri, moja, na tatu.

Kwa kazi nyingi, tunatumia violezo vya ingizo kutoka LM Evaluation Harness (EleutherAI, 2024) ili kuhakikisha ulinganifu kati ya miundo ya mafunzo na tathmini. Kwa T2X na AfriHG, tunatumia violezo vya kawaida vinavyoipa modeli pembejeo na kuomba matokeo yanayolingana.

Tunatumia LoRA kwa uboreshaji wenye ufanisi wa vigezo kwa daraja 128, vipimo α = 256, na kiwango cha kuacha 0.1, kikitumika kwa projection za umakini na za kusambaza mbele. Kazi nyingi zina data zoezi chache na modeli huzoea kupita kiasi bila urekebishaji wenye ufanisi wa vigezo kama vile LoRA. Tulifanya usanidi wa vigezo vya juu vya Bayesian na kutumia mipangilio iliyorekebishwa kutoka kwa mafunzo ya awali isipokuwa kazi inapohitaji upeo mfupi wa mafunzo. Tunaweka idadi ya vipindi vya mafunzo vya urekebishaji kwa kila kazi: MasakhaNEWS, INJONGO Intent, na MasakhaPOS zinafunzwa kwa vipindi vya mafunzo 20, SIB-200 kwa vipindi vya mafunzo 15, MasakhaNER 2.0 kwa vipindi vya mafunzo 50, AfriHG kwa vipindi vya mafunzo 3, na T2X kwa vipindi vya mafunzo 4.

Tunalinganisha mbinu zifuatazo za marekebisho ya msingi wetu MzansiLM:

Msingi 0-shot: hakuna uboreshaji na hakuna mifano ya muktadha wakati wa tathmini.

Msingi few-shot: hakuna uboreshaji lakini mifano 1 au 3 ya muktadha wakati wa tathmini.

Uboreshaji wa lugha moja mahususi kwa kazi: boresha modeli tofauti kwa kila jozi ya lugha na kazi kwa kutumia mifano kutoka lugha na kazi hiyo pekee.

Uboreshaji wa lugha nyingi mahususi kwa kazi: boresha modeli moja kwa kila kazi kwa kuunganisha lugha zote zenye mifano ya kazi hiyo, kuwezesha uhamishaji kati ya lugha katika nafasi ya lebo isiyobadilika.

Uboreshaji wa maelekezo ya kazi nyingi: boresha modeli moja kwenye kazi na lugha zote kwa pamoja kwa kutumia mchanganyiko wa sampuli zenye uzani.

p06-01.png

Jedwali 5: Matokeo ya pamoja ya isiXhosa na isiZulu katika T2X (data-kwa-maandishi) na AfriHG (uzalishaji wa vichwa vya habari). Herufi nzito inaonyesha utendaji bora; mstari wa chini unaonyesha wa pili bora.

Katika mfumo wa kazi nyingi tunatumia uzani wa sampuli usiobadilika, kwa kila mkusanyiko wa data ili kusawazisha usimamiaji katika aina za kazi. Katika mifumo yote, tunatumia tena kigawanyaji vipande kilichoelezwa katika Sehemu ya 4. Usimbuaji wakati wa majaribio hufuata mipangilio inayofaa kwa kazi. Matokeo katika Jedwali la 5 hadi 11 yanatoka moja kwa moja kutoka kwa mifumo mitatu iliyofafanuliwa hapa.

p06-02.png

Jedwali la 6: Alama za Macro-F1 kwa uainishaji wa mada za MasakhaNEWS. Herufi nzito inaashiria utendaji bora, huku mstari wa chini ukionyesha wa pili bora.

p06-03.png

Jedwali la 7: Alama za Macro-F1 kwa utambuzi wa huluki zenye majina wa MasakhaNER 2.0. Herufi nzito inaashiria utendaji bora, huku mstari wa chini ukionyesha wa pili bora.

## 6. Matokeo

Tunatathmini MzansiLM na vibadala vyake vilivyorekebishwa kwa kazi zote zilizoorodheshwa katika Sehemu ya 5.1. Matokeo yanawasilishwa katika Majedwali 5–11. Sehemu hii inashughulikia maswali mawili ya utafiti. Kwanza, mikakati mitatu ya kurekebisha—ya lugha moja mahususi kwa kazi, ya lugha nyingi mahususi kwa kazi, na maelekezo ya jumla ya kazi nyingi—inalinganishwaje? Pili, MzansiLM ina ushindani gani katika kiwango cha 125M dhidi ya modeli kubwa za linganishi?

p07-01.png

Jedwali 8: Usahihi wa kipashio msingi kwa uwekaji lebo wa aina za maneno wa MasakhaPOS. Herufi nzito huashiria utendaji bora, huku mstari wa chini ukiashiria wa pili bora.

## 6.1. Kulinganisha Mikakati ya Kurekebisha

Taratibu zote za kurekebisha huinua utendaji juu zaidi ya ule wa kutoa ingizo la modeli msingi kwa uainishaji wa hati. Kwenye MasakhaNEWS (Jedwali 6), urekebishaji wa lugha nyingi mahususi kwa kazi unafikia macro-F1 ya juu zaidi katika isiXhosa, ukinufaika kutokana na ishara shirikishi katika lugha za Kibantu zinazohusiana kwa karibu, huku urekebishaji wa lugha moja mahususi kwa kazi ukiwa na ushindani katika Kiingereza. Kwenye SIB-200 (Jedwali 9), urekebishaji wa lugha moja na wa lugha nyingi mahususi kwa kazi unaboresha usahihi ikilinganishwa na utoaji ingizo msingi, lakini kibadala kinachoongoza kinatofautiana kwa lugha na hakuna utaratibu mmoja unaotawala. Utendaji wa INJONGO Intent (Jedwali 9) unasalia karibu na uwezekano wa kubahatisha (2.5%) katika taratibu zote za kurekebisha kwa ukubwa huu wa modeli. Kwa uwekaji lebo wa mfuatano (Jedwali 7 na 8), udokezaji wa modeli ya msingi hauzalishi matokeo yanayoweza kutumika. Uboreshaji wa kazi maalum kwa lugha moja ndio utaratibu bora zaidi wa kubadilika, ilhali uboreshaji wa kazi maalum kwa lugha nyingi na uboreshaji wa kazi nyingi kwa jumla ni dhaifu zaidi katika kiwango hiki cha modeli.

Uboreshaji wa kina wa kazi maalum ya lugha moja unafanya kazi kwa nguvu zaidi kuliko udokezaji wa msingi na uboreshaji wa kina wa kazi nyingi za jumla kwenye utengenezaji wa data-kwa-maandishi ya isiXhosa (Jedwali 5), na faida zikiashiria kuwa usimamizi ulioelekezwa ni muhimu kwa kiwango hiki. Utengenezaji wa vichwa vya habari katika isiXhosa na isiZulu unabaki kuwa changamoto, huku udokezaji wa modeli ya msingi ukiwa karibu na sifuri. Miongoni mwa matoleo yaliyoboreshwa, uboreshaji wa kina wa kazi maalum ya lugha nyingi ni wenye nguvu zaidi kwa isiXhosa huku uboreshaji wa kina wa kazi maalum ya lugha moja ukiongoza kwa isiZulu (Jedwali 5).

Usahihi uliorekebishwa kwenye ufahamu wa kusoma wa Belebele (Jedwali 10) unajikusanya karibu na uwezekano wa kubahatisha kwa lugha za Afrika Kusini chini ya udokezaji wa msingi. Uboreshaji wa jumla wa kazi nyingi huboresha usahihi kwa Kiingereza na Kiafrikana lakini si lugha lengwa. Katika mfumo wa tathmini wa IrokoBench wa hoja za mifano michache (Jedwali 11), urekebishaji wa kina wa kazi nyingi kwa ujumla hauongezi utendaji kuliko udokezaji wa msingi kwa kiwango hiki.

## 6.2. Ulinganisho na Modeli Linganishi

MzansiLM inaonyesha utendaji wenye ushindani dhidi ya modeli kubwa zaidi kwenye kazi kadhaa mahususi. Uboreshaji wa kina maalum kwa kazi ya lugha moja kwenye uzalishaji wa data-hadi-maandishi wa T2X unafikia 20.65 BLEU kwenye isiXhosa, ukizidi mT5-base na kushindana na modeli linganishi za kisimbaji–kisimbuzi ambazo ni kubwa zaidi mara kumi (Jedwali 5). Kwenye utambuzi wa huluki zenye majina, uboreshaji wa kina maalum kwa kazi ya lugha moja unazidi kwa kiasi kikubwa modeli linganishi zote za kisimbuzi pekee, ikiwemo InkubaLM yenye vigezo 0.4B, AfroLlama-V1 yenye vigezo 8B, na hata Llama-3.1-70B-Instruct, ikionyesha kuwa usimamizi maalum wa kazi kwa kiwango kidogo unaweza kuzidi udokezaji kwa mifano michache wa modeli kubwa zaidi (Jedwali 7). Uboreshaji wa kina maalum kwa kazi ya lugha nyingi unafikia 78.5% macro-F1 kwenye isiXhosa katika uainishaji wa mada wa MasakhaNEWS, ukizidi zote InkubaLM na AfroLlama-V1 (Jedwali 6). Hata hivyo, MzansiLM inabaki kuwa na ushindani mdogo zaidi kwenye uainishaji wa aina za maneno na utambuzi wa huluki zenye majina, ikiwa na mafanikio yenye maana tu kutoka kwa uboreshaji wa kina maalum kwa kazi ya lugha moja na utendaji imara zaidi kutoka kwa modeli linganishi kubwa zaidi zilizodokezwa au zinazotegemea kisimbaji (Majedwali 8 na 7).

Katika kazi ambapo MzansiLM inafikia utendaji karibu na ule wa kubahatisha, inalingana au inazidi modeli nyingine za kisimbuzi pekee katika viwango vinavyolingana au vikubwa zaidi, ikionyesha kwamba kazi hizi ni changamoto kimsingi kwa usanifu wa kisimbuzi pekee chini ya vigezo 70B. Kwenye INJONGO Intent, utendaji wa MzansiLM unalinganishwa na ule wa InkubaLM katika 0.4B na AfroLlama-V1 katika 8B, huku Llama-3.1-70B-Instruct pekee ikionyesha uboreshaji mkubwa (Jedwali la 9). Vivyo hivyo, usahihi uliorekebishwa wa MzansiLM kwenye ufahamu wa kusoma wa Belebele unalingana na InkubaLM na AfroLlama-V1 katika lugha za Afrika Kusini, huku modeli zote za kisimbuzi-pekee zilizo chini ya vigezo vya 70B zikibaki karibu na ubahati (Jedwali 10). Kwenye AfriXNLI, AfriMMLU, na AfriMGSM, mtindo huo unajirudia: utendaji wa MzansiLM unalingana na modeli za kisimbuzi-pekee hadi vigezo vya 8B, na mafanikio makubwa yanahitaji kuongezwa hadi 70B (Jedwali 11).

Modeli za kisimbaji-pekee zinabaki na faida ya wazi kwenye kazi za uainishaji wa usahihi wa juu na uwekaji lebo wa mfuatano. Aina ya AfroXLMR-large inapata matokeo ya macro-F1 ya juu ya 89 katika vipimo vya MasakhaNEWS na MasakhaNER 2.0, ikitangulia kwa kiasi kikubwa aina ya MzansiLM iliyoboreshwa (Jedwali 6 na 7). Kwenye SIB-200 na INJONGO Intent, modeli linganishi za kisimbaji-pekee hufikia usahihi katika kiwango cha 80-90 huku modeli zote za kisimbuzi-pekee zikibaki chini sana, huku INJONGO Intent ikiwa changamoto hasa kwa usanifu wa kisimbuzi-pekee katika kiwango chochote chini ya 70B (Jedwali 9). Modeli za kisimbaji–kisimbuzi hutawala ufahamu wa kusoma na utengenezaji wa vichwa vya habari. Aya-101 yenye vigezo vya 13B hufikia usahihi uliorekebishwa wa 65.9 kwenye Belebele isiXhosa, ikizidi kwa mbali modeli zote za kisimbuzi-pekee zikiwemo zile za kiwango cha 70B (Jedwali 10). Vivyo hivyo, AfriTeVa V2 na Aya-101 huzidi kwa kiasi kikubwa MzansiLM kwenye uzalishaji wa vichwa vya habari wa AfriHG (Jedwali 5).

p08-01.png

Jedwali 9: Usahihi kwa SIB-200 (uainishaji wa mada) na INJONGO Intent (uainishaji wa dhamira). Maandishi mazito yanaashiria utendaji bora, huku mstari wa chini ukiashiria wa pili kwa ubora.

p08-02.png

Jedwali 10: Usahihi uliorekebishwa kwa ufahamu wa kusoma wa Belebele. Maandishi mazito yanaashiria utendaji bora, huku mstari wa chini ukiashiria wa pili kwa ubora.

Kwa ujumla, matokeo haya yanaonyesha kwamba usimamizi wa kazi maalum ni bora zaidi kwa uzalishaji na uwekaji lebo wa mfuatano katika vigezo vya 125M, kwamba urekebishaji laini wa kazi maalum wa lugha nyingi unaweza kusaidia lugha za Kibantu zinazohusiana kwa karibu katika uainishaji wa mada, na kwamba modeli zinazotegemea kisimbaji bado ni bora kwa kazi za utabiri zilizo na muundo zaidi. Hoja ya chaguo-nyingi ya mifano michache, ufahamu wa kusoma, na uainishaji wa dhamira ni vigumu kwa modeli za kisimbuzi pekee zilizo chini ya vigezo vya 70B, ikionyesha kuwa kazi hizi zinahitaji upanuzi zaidi. Kwa baadhi ya lugha, hili haliwezekani, ambapo usanifu wa kisimbaji pekee na kisimbaji–kisimbuaji unasalia kuwa chaguo linalowezekana zaidi na lenye ufanisi wa data.

p09-01.png

Jedwali 11: Usahihi kwa kazi za kufuata maagizo za IrokoBench: AfriXNLI, AfriMMLU, na AfriMGSM. Maandishi mazito yanaashiria utendaji bora, huku mstari wa chini ukiashiria wa pili kwa ubora.

## 7. Hitimisho

Makala haya yalianzisha MzansiText na MzansiLM, yakianzisha LM ya kisimbuzi pekee iliyo wazi na inayoweza kuzalishwa tena kwa lugha zote kumi na moja za Afrika Kusini zilizoandikwa. Tathmini katika mifumo mitatu ya urekebishaji zinaonyesha kuwa usimamizi mahususi wa kazi ni bora zaidi katika kiwango hiki, huku hoja ya mifano michache na ufahamu wa kusoma vikisalia kuwa changamoto chini ya vigezo vya 70B. Matokeo yetu yanafafanua jukumu la LM ndogo za kisimbuzi-pekee kwa lugha zenye rasilimali chache. Badala ya kuchukua nafasi ya modeli za kisimbaji-pekee na kisimbaji–kisimbuzi kwenye kazi ambazo usanifu huo unasalia kuwa imara zaidi, kama vile uainishaji na utabiri uliopangwa, MzansiLM hutumika kama modeli linganishi ya kisimbuzi-pekee inayoweza kuzalishwa tena ambayo husaidia kutambua mahali urekebishaji maalum wa kazi unafaa na mahali usanifu mbadala bado unapendekezwa. Wakati huo huo, matokeo yetu yanaonyesha kwamba modeli ndogo zinazofunzwa kutoka mwanzo kwa chaguo bora za muundo na ufunikaji wa lugha maalum kwa eneo bado zinaweza kulingana au hata kuzidi modeli kubwa zaidi kwenye kazi za uzalishaji uliopangwa. MzansiText, MzansiLM, na seti yetu kamili ya matokeo hutoa kigezo cha utafiti wa baadaye kuhusu uundaji wa modeli za lugha kwa lugha za Afrika Kusini.

## Mapungufu

Tunafunza modeli yenye vigezo milioni 125, ambayo inalingana na matarajio ya sheria za upanuzi kutokana na kiasi chetu cha data ya mafunzo ya awali na bajeti ya kikokotozi. Kiwango hiki huwezesha uzalishwaji tena na marudio ya haraka lakini hupunguza uwezo wetu wa kutathmini uwezo unaochipuka kama vile hoja za mifano michache na uundaji wa modeli za utegemezi wa masafa marefu. Bajeti ya vipashio msingi ya modeli hupunguza muundo wa ingizo kwa pembejeo zenye mifano mingi, na utendaji kwenye kazi zinazohitaji uwezo mkubwa wa hoja unasalia karibu na bahati nasibu. Vikwazo hivi vinapatana na tabia ya upanuzi inayoonekana kwenye modeli za kisimbuzi-pekee katika idadi hii ya vigezo na vinaakisi mkazo wetu katika kuanzisha modeli linganishi inayoweza kuzalishwa tena badala ya kufikia utendaji bora zaidi wa kisasa kwenye kazi zote.

Utungaji wa data ni kikwazo cha pili. Mchanganyiko wa mafunzo ya awali una upendeleo mkubwa kuelekea Kiafrikana na Kiingereza. Kama ilivyoelezwa kwa kina katika Sehemu ya 3, tulifanya majaribio na korasi iliyosawazishwa zaidi lakini tukaona uharibifu unaopimika kwenye kazi zinazofuata na kwa hivyo tukahifadhi usambazaji asilia.

Ingawa MzansiText hutoa ufunikaji wa mafunzo ya awali kwa lugha zote kumi na moja rasmi, tathmini yetu ya kazi zinazofuata inalenga lugha nane ambazo kwa hizo tulitambua ufunikaji wa vigezo vya umma unaolingana moja kwa moja zaidi kwa kazi zinazozingatiwa katika makala hii. Rasilimali za tathmini za umma zipo kwa isiNdebele, Tshivenda, na Xitsonga, lakini ufunikaji wake umegawanyika zaidi katika kazi na haulingani vizuri na msururu wa vigezo uliotumika hapa.

Mchanganyiko wa jumla wa urekebishaji wa maelekezo unaleta mabadilishano: kuchanganya kazi na lugha huboresha ufunikaji lakini hupunguza ishara mahususi ya kazi, hasa kwa kazi zalishaji zenye rasilimali chache. Upeo wa tathmini ni kikwazo zaidi. Tunalenga kazi zisizo za tafsiri na tunachukua vipimo vya kiotomatiki, ambavyo vinatoa ulinganifu lakini havichukui kikamilifu ufasaha, ukali wa makosa, au ubora wa matokeo.

## Masuala ya Kimaadili

Seti zote za data zilizotumika katika utafiti huu zinapatikana kwa umma na zilikusanywa kutoka kwa rasilimali za wazi za lugha nyingi. Hakuna data za kibinafsi au zilizozalishwa na mtumiaji zilizojumuishwa. Modeli iliyotolewa ni ndogo kwa kiwango, imefunzwa kwa madhumuni ya utafiti, na haiwezekani kusababisha madhara au matumizi mabaya. Tunahimiza matumizi ya kuwajibika na udondoaji wazi wa seti za data na modeli.

## Shukrani

Kazi hii inategemea utafiti ulioungwa mkono kwa sehemu na National Research Foundation ya Afrika Kusini (Nambari ya Ruzuku 151601) na Mpango wa Teknolojia za Baadaye wa Telkom–National Research Foundation (TelkomNRF). Mahesabu yalifanywa kwa kutumia vifaa vilivyotolewa na timu ya ICTS High Performance Computing ya Chuo Kikuu cha Cape Town: https://hpc.uct.ac.za

## Maelezo

1 https://github.com/Anri-Lombard/sallm

## 8. Marejeo

David Ifeoluwa Adelani, Jesujoba Alabi, Angela Fan, Julia Kreutzer, Xiaoyu Shen, Machel Reid, Dana Ruiter, Dietrich Klakow, Peter Nabende, Ernie Chang, Tajuddeen Gwadabe, Freshia Sackey, Bonaventure F. P. Dossou, Chris Emezue, Colin Leong, Michael Beukman, Shamsuddeen Muhammad, Guyo Jarso, Oreen Yousuf, Andre Niyongabo Rubungo, Gilles Hacheme, Eric Peter Wairagala, Muhammad Umair Nasir, Benjamin Ajibade, Tunde Ajayi, Yvonne Gitau, Jade Abbott, Mohamed Ahmed, Millicent Ochieng, Anuoluwapo Aremu, Perez Ogayo, Jonathan Mukiibi, Fatoumata Ouoba Kabore, Godson Kalipe, Derguene Mbaye, Allahsera Auguste Tapo, Victoire Memdjokam Koagne, Edwin Munkoh-Buabeng, Valencia Wagner, Idris Abdulmumin, Ayodele Awokoya, Happy Buzaaba, Blessing Sibanda, and Andiswa Bukula. 2022a. A few thousand translations go a long way! Leveraging pre-trained models for African news translation. In Proceedings of the 2022 Conference of the North American Chapter of the Association for Computational Linguistics: Human Language Technologies, pages 3053–3070, Seattle, United States. Association for Computational Linguistics.

David Ifeoluwa Adelani, Hannah Liu, Xiaoyu Shen, Nikita Vassilyev, Jesujoba O. Alabi, Yanke Mao, Haonan Gao, and En-Shiun Annie Lee. 2024. Sib-200: A simple, inclusive, and big evaluation dataset for topic classification in 200+ languages and dialects. In Proceedings of the 18th Conference of the European Chapter of the Association for Computational Linguistics (Volume 1: Long Papers), pages 226–245, St. Julian's, Malta. Association for Computational Linguistics.

David Ifeoluwa Adelani, Marek Masiak, Israel Abebe Azime, Jesujoba Alabi, Atnafu Lambebo Tonja, Christine Mwase, Odunayo Ogundepo, Bonaventure F. P. Dossou, Akintunde Oladipo, Doreen Nixdorf, Chris Chinenye Emezue, Sana Al-azzawi, Blessing Sibanda, Davis David, Lolwethu Ndolela, Jonathan Mukiibi, Tunde Ajayi, Tatiana Moteu, Brian Odhiambo, Abraham Owodunni, Nnaemeka Obiefuna, Muhidin Mohamed, Shamsuddeen Hassan Muhammad, Teshome Mulugeta Ababu, Saheed Abdullahi Salahudeen, Mesay Gemeda Yigezu, Tajuddeen Gwadabe, Idris Abdulmumin, Mahlet Taye, Oluwabusayo Awoyomi, Iyanuoluwa Shode, Tolulope Adelani, Habiba Abdulganiyu, Abdul-Hakeem Omotayo, Adetola Adeeko, Abeeb Afolabi, Anuoluwapo Aremu, Olanrewaju Samuel, Clemencia Siro, Wangari Kimotho, Onyekachi Ogbu, Chinedu Mbonu, Chiamaka Chukwuneke, Samuel Fanijo, Jessica Ojo, Oyinkansola Awosan, Tadesse Kebede, Toadoum Sari Sakayo, Pamela Nyatsine, Freedmore Sidume, Oreen Yousuf, Mardiyyah Oduwole, Kanda Tshinu, Ussen Kimanuka, Thina Diko, Siyanda Nxakama, Sinodos Nigusse, Abdulmejid Johar, Shafie Mohamed, Fuad Mire Hassan, Moges Ahmed Mehamed, Evrard Ngabire, Jules Jules, Ivan Ssenkungu, and Pontus Stenetorp. 2023. Masakhanews: News topic classification for african languages. In Proceedings of the 13th International Joint Conference on Natural Language Processing and the 3rd Conference of the Asia-Pacific Chapter of the Association for Computational Linguistics (Volume 1: Long Papers), pages 144–159, Nusa Dua, Bali. Association for Computational Linguistics.

David Ifeoluwa Adelani, Graham Neubig, Sebastian Ruder, Shruti Rijhwani, Michael Beukman, Chester Palen-Michel, Constantine Lignos, Jesujoba O. Alabi, Shamsuddeen H. Muhammad, Peter Nabende, Cheikh M. Bamba Dione, Andiswa Bukula, Rooweither Mabuya, Bonaventure F. P. Dossou, Blessing Sibanda, Happy Buzaaba, Jonathan Mukiibi, Godson Kalipe, Derguene Mbaye, Amelia Taylor, Fatoumata Kabore, Chris Chinenye Emezue, Anuoluwapo Aremu, Perez Ogayo, Catherine Gitau, Edwin Munkoh-Buabeng, Victoire Memdjokam Koagne, Allahsera Auguste Tapo, Tebogo Macucwa, Vukosi Marivate, Elvis Mboning, Tajuddeen Gwadabe, Tosin Adewumi, Orevaoghene Ahia, Joyce Nakatumba-Nabende, Neo L. Mokono, Ignatius Ezeani, Chiamaka Chukwuneke, Mofetoluwa Adeyemi, Gilles Q. Hacheme, Idris Abdulmumin, Odunayo Ogundepo, Oreen Yousuf, Tatiana Moteu Ngoli, and Dietrich Klakow. 2022b. Masakhaner 2.0: Africa-centric transfer learning for named entity recognition. In Proceedings of the 2022 Conference on Empirical Methods in Natural Language Processing, pages 4488–4508, Abu Dhabi, United Arab Emirates. Association for Computational Linguistics.

David Ifeoluwa Adelani, Jessica Ojo, Israel Abebe Azime, Jian Yun Zhuang, Jesujoba Oluwadara Alabi, Xuanli He, Millicent Ochieng, Sara Hooker, Andiswa Bukula, En-Shiun Annie Lee, Chiamaka Ijeoma Chukwuneke, Happy Buzaaba, Blessing Kudzaishe Sibanda, Godson Koffi Kalipe, Jonathan Mukiibi, Salomon Kabongo Kabenamualu, Foutse Yuehgoh, Mmasibidi Setaka, Lolwethu Ndolela, Nkiruka Odu, Rooweither Mabuya, Salomey Osei, Shamsuddeen Hassan Muhammad, Sokhar Samb, Tadesse Kebede Guge, Tombekai Vangoni Sherman, and Pontus Stenetorp. 2025. Irokobench: A new benchmark for african languages in the age of large language models. In Proceedings of the 2025 Conference of the North American Chapter of the Association for Computational Linguistics: Human Language Technologies (Volume 1: Long Papers), pages 2732–2757, Albuquerque, New Mexico. Association for Computational Linguistics.

Jesujoba O. Alabi, David Ifeoluwa Adelani, Marius Mosbach, and Dietrich Klakow. 2022. Adapting pre-trained language models to african languages via multilingual adaptive fine-tuning. In Proceedings of the AfricaNLP Workshop at ICLR.

Loubna Ben Allal, Anton Lozhkov, Elie Bakouch, Leandro von Werra, and Thomas Wolf. 2024. Smollm - blazingly fast and remarkably powerful.

Lucas Bandarkar, Davis Liang, Benjamin Muller, Mikel Artetxe, Satya Narayan Shukla, Donald Husa, Naman Goyal, Abhinandan Krishnan, Luke Zettlemoyer, and Madian Khabsa. 2024. The belebele benchmark: a parallel reading comprehension dataset in 122 language variants. In Proceedings of the 62nd Annual Meeting of the Association for Computational Linguistics (Volume 1: Long Papers), pages 749–775, Bangkok, Thailand. Association for Computational Linguistics.

Tom B. Brown, Benjamin Mann, Nick Ryder, Melanie Subbiah, Jared D. Kaplan, Prafulla Dhariwal, Arvind Neelakantan, Pranav Shyam, Girish Sastry, Amanda Askell, Sandhini Agarwal, Ariel Herbert-Voss, Gretchen Krueger, Tom Henighan, Rewon Child, Aditya Ramesh, Daniel M. Ziegler, Jeffrey Wu, Clemens Winter, Christopher Hesse, Mark Chen, Eric Sigler, Mateusz Litwin, Scott Gray, Benjamin Chess, Jack Clark, Christopher Berner, Sam McCandlish, Alec Radford, Ilya Sutskever, and Dario Amodei. 2020. Language models are few-shot learners. In Advances in Neural Information Processing Systems, volume 33, pages 1877–1901. Curran Associates, Inc.

Happy Buzaaba, Alexander Wettig, David Ifeoluwa Adelani, and Christiane Fellbaum. 2025.

Lugha-llama: Adapting large language models for african languages. CoRR, abs/2504.06536. DBLP entry for the arXiv version.

Alexis Conneau, Kartikay Khandelwal, Naman Goyal, Vishrav Chaudhary, Guillaume Wenzek, Francisco Guzmán, Edouard Grave, Myle Ott, Luke Zettlemoyer, and Veselin Stoyanov. 2020. Unsupervised cross-lingual representation learning at scale. In Proceedings of the 58th Annual Meeting of the Association for Computational Linguistics, pages 8440–8451, Online. Association for Computational Linguistics.

Jacob Devlin, Ming-Wei Chang, Kenton Lee, and Kristina Toutanova. 2019. Bert: Pre-training of deep bidirectional transformers for language understanding. In Proceedings of NAACL-HLT.

Cheikh M. Bamba Dione, David Ifeoluwa Adelani, Peter Nabende, Jesujoba Alabi, Thapelo Sindane, Happy Buzaaba, Shamsuddeen Hassan Muhammad, Chris Chinenye Emezue, Perez Ogayo, Anuoluwapo Aremu, Catherine Gitau, Derguene Mbaye, Jonathan Mukiibi, Blessing Sibanda, Bonaventure F. P. Dossou, Andiswa Bukula, Rooweither Mabuya, Allahsera Auguste Tapo, Edwin Munkoh-Buabeng, Victoire Memdjokam Koagne, Fatoumata Ouoba Kabore, Amelia Taylor, Godson Kalipe, Tebogo Macucwa, Vukosi Marivate, Tajuddeen Gwadabe, Mboning Tchiaze Elvis, Ikechukwu Onyenwe, Gratien Atindogbe, Tolulope Adelani, Idris Akinade, Olanrewaju Samuel, Marien Nahimana, Théogène Musabeyezu, Emile Niyomutabazi, Ester Chimhenga, Kudzai Gotosa, Patrick Mizha, Apelete Agbolo, Seydou Traore, Chinedu Uchechukwu, Aliyu Yusuf, Muhammad Abdullahi, and Dietrich Klakow. 2023. MasakhaPOS: Part-of-speech tagging for typologically diverse African languages. In Proceedings of the 61st Annual Meeting of the Association for Computational Linguistics (Volume 1: Long Papers), pages 10883–10900, Toronto, Canada. Association for Computational Linguistics.

Abhimanyu Dubey, Abhinav Jauhri, Abhinav Pandey, Abhishek Kadian, Ahmad Al-Dahle, Aiesha Letman, Akhil Mathur, Alan Schelten, Amy Yang, Angela Fan, Anirudh Goyal, Anthony Hartshorn, Aobo Yang, Archi Mitra, Archie Sravankumar, Artem Korenev, Arthur Hinsvark, Arun Rao, Aston Zhang, Aurelien Rodriguez, Austen Gregerson, Ava Spataru, Baptiste Roziere, Bethany Biron, Binh Tang, Bobbie Chern, Charlotte Caucheteux, Chaya Nayak, Chloe Bi, Chris Marra, Chris McConnell, Christian Keller, Christophe Touret, Chunyang Wu, Corinne Wong, Cristian Canton Ferrer, Cyrus Nikolaidis, Damien Allonsius, Daniel Song, Danielle Pintz, Danny Livshits, David Esiobu, Dhruv Choudhary, Dhruv Mahajan, Diego Garcia-Olano, Diego Perino, Dieuwke Hupkes, Egor Lakomkin, Ehab AlBadawy, Elina Lobanova, Emily Dinan, Eric Michael Smith, Filip Radenovic, Frank Zhang, Gabriel Synnaeve, Gabrielle Lee, Georgia Lewis Anderson, Graeme Nail, Gregoire Mialon, Guan Pang, Guillem Cucurull, Hailey Nguyen, Hannah Korevaar, Hu Xu, Hugo Touvron, Iliyan Zarov, Imanol Arrieta Ibarra, Isabel M. Kloumann, Ishan Misra, Ivan Evtimov, Jade Copet, Jaewon Lee, Jan Geffert, Jana Vranes, Jason Park, Jay Mahadeokar, Jeet Shah, Jelmer van der Linde, Jennifer Billock, Jenny Hong, Jenya Lee, Jeremy Fu, Jianfeng Chi, Jianyu Huang, Jiawen Liu, Jie Wang, Jiecao Yu, Joanna Bitton, Joe Spisak, Jongsoo Park, Joseph Rocca, Joshua Johnstun, Joshua Saxe, Junteng Jia, Kalyan Vasuden Alwala, Kartikeya Upasani, Kate Plawiak, Ke Li, Kenneth Heafield, Kevin Stone, Khalid El-Arini, Krithika Iyer, Kshitiz Malik, Kuenley Chiu, Kunal Bhalla, Lauren Rantala-Yeary, Laurens van der Maaten, Lawrence Chen, et al. 2024. The llama 3 herd of models.

Julian Eisenschlos, Sebastian Ruder, Piotr Czapla, Marcin Kadras, Sylvain Gugger, and Jeremy Howard. 2019. MultiFiT: Efficient multi-lingual language model fine-tuning. In Proceedings of the 2019 Conference on Empirical Methods in Natural Language Processing and the 9th International Joint Conference on Natural Language Processing (EMNLP-IJCNLP), pages 5702–5707, Hong Kong, China. Association for Computational Linguistics.

EleutherAI. 2024. lm-evaluation-harness (v0.4.3).

Hugging Face DataTrove Team. 2024. Datatrove: Large-scale data processing for llm training. Open-source library for processing, filtering, and deduplicating web-scale text.

Zechun Liu, Changsheng Zhao, Forrest Iandola, Chen Lai, Yuandong Tian, Igor Fedorov, Yunyang Xiong, Ernie Chang, Yangyang Shi, Raghuraman Krishnamoorthi, Liangzhen Lai, and Vikas Chandra. 2024. Mobilellm: Optimizing sub-billion parameter language models for on-device use cases.

Francois Meyer and Jan Buys. 2024. Triples-toisixhosa (t2x): Addressing the challenges of low-resource agglutinative data-to-text generation. In Proceedings of the 2024 Joint International Conference on Computational Linguistics, Language Resources and Evaluation (LREC-COLING 2024), pages 16841–16854, Torino, Italia. ELRA and ICCL.

Thuat Nguyen, Chien Van Nguyen, Viet Dac Lai, Hieu Man, Nghia Trung Ngo, Franck Dernoncourt, Ryan A. Rossi, and Thien Huu Nguyen. 2024. Culturax: A cleaned, enormous, and multilingual dataset for large language models in 167 languages. In Proceedings of the Joint International Conference on Computational Linguistics, Language Resources and Evaluation (LREC-COLING 2024), pages 4226–4237, Torino, Italy. ELRA and ICCL.

Derek Nurse and Gérard Philippson, editors. 2004. The Bantu Languages. Routledge. Overview of Bantu typology, including noun-class systems.

Kelechi Ogueji, Yuxin Zhu, and Jimmy Lin. 2021. Small data? no problem! exploring the viability of pretrained multilingual language models for low-resourced languages. In Proceedings of the 1st Workshop on Multilingual Representation Learning, pages 116–126, Punta Cana, Dominican Republic. Association for Computational Linguistics.

Odunayo Ogundepo, Tajuddeen R. Gwadabe, Clara E. Rivera, Jonathan H. Clark, Sebastian Ruder, David Ifeoluwa Adelani, Bonaventure F. P. Dossou, Abdou Aziz Diop, Claytone Sikasote, Gilles Hacheme, Happy Buzaaba, Ignatius Ezeani, Rooweither Mabuya, Salomey Osei, Chris Emezue, Albert Njoroge Kahira, Shamsuddeen Hassan Muhammad, Akintunde Oladipo, Abraham Toluwase Owodunni, Atnafu Lambebo Tonja, Iyanuoluwa Shode, Akari Asai, Tunde Oluwaseyi Ajayi, Clemencia Siro, Steven Arthur, Mofetoluwa Adeyemi, Orevaoghene Ahia, Anuoluwapo Aremu, Oyinkansola Awosan, Chiamaka Chukwuneke, Bernard Opoku, Awokoya Ayodele, Verrah Otiende, Christine Mwase, Boyd Sinkala, Andre Niyongabo Rubungo, Daniel A. Ajisafe, Emeka Felix Onwuegbuzia, Habib Mbow, Emile Niyomutabazi, Eunice Mukonde, Falalu Ibrahim Lawan, Ibrahim Said Ahmad, Jesujoba O. Alabi, Martin Namukombo, Mbonu Chinedu, Mofya Phiri, Neo Putini, Ndumiso Mngoma, Priscilla A. Amouk, Ruqayya Nasir Iro, and Sonia Adhiambo. 2023. AfriQA: Cross-lingual open-retrieval question answering for African languages. In Findings of the Association for Computational Linguistics: EMNLP 2023, pages 14957–14972, Singapore. Association for Computational Linguistics.

Odunayo Ogundepo, Akintunde Oladipo, Mofetoluwa Adeyemi, Kelechi Ogueji, and Jimmy Lin. 2022. Afriteva: Extending "small data" pretraining approaches to sequence-to-sequence models. In Proceedings of the Third Workshop on Deep Learning for Low-Resource Natural Language Processing, pages 126–135, Dublin, Ireland. Association for Computational Linguistics.

Toyib Ogunremi, Serah Akojenu, Anthony Soronnadi, Olubayo Adekanmbi, and David Ifeoluwa Adelani. 2024. Afrihg: News headline generation for african languages. OpenReview.

Akintunde Oladipo, Mofetoluwa Adeyemi, Orevaoghene Ahia, Abraham Toluwalase Owodunni, Odunayo Ogundepo, David Ifeoluwa Adelani, and Jimmy Lin. 2023. Better quality pre-training data and t5 models for african languages. In Proceedings of the 2023 Conference on Empirical Methods in Natural Language Processing (EMNLP 2023), pages 158–168, Singapore. Association for Computational Linguistics.

Guilherme Penedo, Hynek Kydlíček, Loubna Ben Allal, Anton Lozhkov, Margaret Mitchell, Colin Raffel, Leandro von Werra, and Thomas Wolf. 2024. The fineweb datasets: Decanting the web for the finest text data at scale. arXiv preprint arXiv:2406.17557.

Jack W. Rae et al. 2021. Scaling language models: Methods, analysis & insights from training gopher. arXiv preprint arXiv:2112.11446.

Colin Raffel, Noam Shazeer, Adam Roberts, Katherine Lee, Sharan Narang, Michael Matena, Yanqi Zhou, Wei Li, and Peter J. Liu. 2020. Exploring the limits of transfer learning with a unified text-to-text transformer. Journal of Machine Learning Research, 21(140):1–67.

Rico Sennrich, Barry Haddow, and Alexandra Birch. 2015. Improving neural machine translation models with monolingual data. CoRR, abs/1511.06709.

Statistics South Africa. 2024. Census 2022 in brief. Technical report, Stats SA. Table 3.8 & Figure 3.9.

Yuqing Tang, Chau Tran, Xian Li, Peng-Jen Chen, Naman Goyal, Vishrav Chaudhary, Jiatao Gu, and Angela Fan. 2021. Multilingual translation from denoising pre-training. In Findings of the Association for Computational Linguistics: ACL-IJCNLP 2021, pages 3450–3466, Online. Association for Computational Linguistics.

Atnafu Lambebo Tonja, Bonaventure F. P. Dossou, Jessica Ojo, Jenalea Rajab, Fadel Thior, Eric Peter Wairagala, Aremu Anuoluwapo, Pelonomi Moiloa, Jade Abbott, Vukosi Marivate, and Benjamin Rosman. 2024a. InkubaLM: A small language model for low-resource african languages. arXiv preprint arXiv:2408.17024.

Atnafu Lambebo Tonja, Bonaventure F. P. Dossou, Jessica Ojo, Jenalea Rajab, Fadel Thior, Eric Peter Wairagala, Anuoluwapo Aremu, Pelonomi Moiloa, Jade Abbott, Vukosi Marivate, and Benjamin Rosman. 2024b. Inkubalm: A small language model for low-resource african languages. arXiv.

Hugo Touvron, Thibaut Lavril, Gautier Izacard, Xavier Martinet, Marie-Anne Lachaux, Timothée Lacroix, Baptiste Rozière, Naman Goyal, Eric Hambro, Faisal Azhar, Aurelien Rodriguez, Armand Joulin, Edouard Grave, and Guillaume Lample. 2023. Llama: Open and efficient foundation language models. arXiv preprint arXiv:2302.13971.

Kosei Uemura, Mahe Chen, Alex Pejovic, Chika Maduabuchi, Yifei Sun, and En-Shiun Annie Lee. 2024. AfriInstruct: Instruction tuning of african languages for diverse tasks. In Findings of EMNLP, pages 13571–13585.

Ahmet Üstün, Viraat Aryabumi, Zheng Yong, Wei-Yin Ko, Daniel D'souza, Gbemileke Onilude, Neel Bhandari, Shivalika Singh, Hui-Lee Ooi, Amr Kayid, Freddie Vargus, Phil Blunsom, Shayne Longpre, Niklas Muennighoff, Marzieh Fadaee, Julia Kreutzer, and Sara Hooker. 2024. Aya Model: An instruction finetuned open-access multilingual language model. In Proceedings of ACL, pages 15894–15939.

Yizhong Wang, Yeganeh Kordi, Swaroop Mishra, Alisa Liu, Noah A. Smith, Daniel Khashabi, and Hannaneh Hajishirzi. 2023. Self-instruct: Aligning language models with self-generated instructions. In Proceedings of ACL, pages 13484–13508.

Jason Wei, Maarten Bosma, Vincent Y. Zhao, Kelvin Guu, Adams Wei Yu, Brian Lester, Nan Du, Andrew M. Dai, and Quoc V. Le. 2022. Finetuned language models are zero-shot learners. In Proceedings of the Tenth International Conference on Learning Representations (ICLR), Virtual Conference.

Guillaume Wenzek, Marie-Anne Lachaux, Alexis Conneau, Vishrav Chaudhary, Francisco Guzmán, Armand Joulin, and Édouard Grave. 2020. Ccnet: Extracting high quality monolingual datasets from web crawl data. In Proceedings of the 12th Language Resources and Evaluation Conference (LREC 2020), pages 4003–4012, Marseille, France. European Language Resources Association.

Linting Xue, Noah Constant, Adam Roberts, Mihir Kale, Rami Al-Rfou, Aditya Siddhant, Aditya Barua, and Colin Raffel. 2021. mt5: A massively multilingual pre-trained text-to-text transformer. In Proceedings of the 2021 Conference of the North American Chapter of the Association for Computational Linguistics: Human Language Technologies, pages 483–498, Online. Association for Computational Linguistics.

Hao Yu, Jesujoba Oluwadara Alabi, Andiswa Bukula, Jian Yun Zhuang, En-Shiun Annie Lee, Tadesse Kebede Guge, Israel Abebe Azime, Happy Buzaaba, Blessing Kudzaishe Sibanda, Godson Koffi Kalipe, Jonathan Mukiibi, Salomon Kabongo Kabenamualu, Mmasibidi Setaka, Lolwethu Ndolela, Nkiruka Odu, Rooweither Mabuya, Shamsuddeen Hassan Muhammad, Salomey Osei, Sokhar Samb, Dietrich Klakow, and David Ifeoluwa Adelani. 2025. Injongo: A multicultural intent detection and slot-filling dataset for 16 african languages. In Proceedings of the 63rd Annual Meeting of the Association for Computational Linguistics (Volume 1: Long Papers), pages 9429–9452, Vienna, Austria. Association for Computational Linguistics.

## 9. Marejeo ya Rasilimali za Lugha

Eiselen, Roald and Puttkammer, Martin. 2014. SADiLaR NCHLT Text Corpora. SADiLaR Language Resource Management Agency. SADiLaR. PID https://hdl.handle.net/20.500.12185/1.

Imani, Ayyoob and Lin, Peiqin and Kargaran, Amir Hossein and Severini, Silvia and Jalili Sabet, Masoud and Kassner, Nora and Ma, Chunlan and Schmid, Helmut and Martins, André and Yvon, François and Schütze, Hinrich. 2023. Glot500-c. CIS, LMU Munich. Hugging Face. PID https://huggingface.co/datasets/cis-lmu/Glot500.

Jacaranda Health and Stanslaus, Mwongela and Jay, Patel and Rajasekharan, Lusiji Sathy and Lyvia and Francesco, Piccino and Mfoniso, Ukwak and Ellen, Sebastian. 2024. AfroLlama V1: An instruction-tuned Llama model for African languages. Hugging Face. PID https://huggingface.co/Jacaranda/AfroLlama_V1.

Lelapa AI - Fundamental Research Team. 2024. Inkuba-Mono: Monolingual Corpora for African Languages. Lelapa AI. Hugging Face. PID https://huggingface.co/datasets/lelapa/Inkuba-Mono. Dataset accompanying InkubaLM.

Nguyen, Thuat and Nguyen, Chien Van and Lai, Viet Dac and Man, Hieu and Ngo, Nghia Trung and Dernoncourt, Franck and Rossi, Ryan A. and Nguyen, Thien Huu. 2024. CulturaX. UONLP. Hugging Face. PID https://huggingface.co/datasets/uonlp/CulturaX.

Oladipo, Akintunde and Adeyemi, Mofetoluwa and Ahia, Orevaoghene and Owodunni, Abraham Toluwalase and Ogundepo, Odunayo and Adelani, David Ifeoluwa and Lin, Jimmy. 2023. WURA. Castorini. Hugging Face. PID https://huggingface.co/datasets/castorini/wura.

ParaCrawl Project. 2020. ParaCrawl Release v7.1. ParaCrawl Project. ParaCrawl. PID https://paracrawl.eu/v7-1.

## A. Mchanganyiko Uliosawazishwa wa Mafunzo ya Awali

Kama ilivyobainishwa katika Sehemu ya 3, tulijaribu pia mchanganyiko uliosawazishwa zaidi wa mafunzo ya awali ambao ulipunguza utawala wa Kiafrikana na Kiingereza na kusambaza tena uwezo zaidi kwa lugha tisa za Kibantu. Tulitathmini kibadala hiki cha mafunzo ya awali yenye usawa kwenye kikundi kidogo cha kazi zinazofuata ili kujaribu kama korasi isiyo na upendeleo ingeboresha urekebishaji kwa lugha zenye rasilimali chache.

Matokeo hayakuunga mkono dhana hiyo. Kwenye MasakhaNEWS na MasakhaNER 2.0, kibadala cha mafunzo ya awali yenye usawa kwa ujumla kilifanya kazi duni kuliko modeli kuu iliyofunzwa kwenye usambazaji wa data asilia. Kwenye SIB-200, INJONGO Intent, Belebele, AfriXNLI, AfriMMLU, na AfriMGSM, utendaji ulibaki karibu na ule wa kubahatisha na haukutofautiana kwa kiasi kikubwa na modeli kuu. Hatukutathmini kibadala cha mafunzo ya awali yenye usawa kwenye kazi za uzalishaji katika hatua hiyo, kwa hivyo hatufanyi hitimisho kwa AfriHG au T2X.

Matokeo haya ya uchunguzi yanapatana na uamuzi wetu wa kuhifadhi usambazaji asilia kwa majaribio makuu: katika mazingira haya yenye rasilimali chache, kuhifadhi ufikiaji wa kiasi kikubwa zaidi kinachopatikana cha maandishi ya ubora wa juu kulikuwa na manufaa zaidi kuliko kulazimisha mchanganyiko wa lugha wenye usawa zaidi.

p15-01.png

Jedwali la 12: Matokeo ya uchunguzi ya kazi zinazofuata kwa kibadala cha mafunzo ya awali yenye usawa cha MzansiLM. Modeli ilitathminiwa kwenye kikundi kidogo cha kazi zinazofuata pekee; kazi za uzalishaji hazikujumuishwa kwa kibadala hiki.
