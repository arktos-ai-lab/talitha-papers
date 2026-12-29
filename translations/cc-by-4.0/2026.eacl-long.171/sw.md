> Machine translation (sw) of "AfriMTEB and AfriE5: Benchmarking and Adapting Text Embedding Models for African Languages" by Kosei Uemura, Miaoran Zhang, David Ifeoluwa Adelani, https://aclanthology.org/2026.eacl-long.171/, licensed Creative Commons Attribution 4.0 International (https://creativecommons.org/licenses/by/4.0/). Translation by Ernst van Gassen (Arktos AI Lab), made with open models (fix-deepseek-v4-pro, fix-qwen3.6-27b, glossary, madlad-7b, opus-mt, qwen3.6-27b); checked against the original by automated review, and sentences with errors were replaced by another open-model translation; not reviewed by a human; changes were made.

## AfriMTEB na AfriE5: Kipimo na Urekebishaji wa Mifumo ya Upachikaji wa Maandishi kwa Lugha za Afrika

Kosei Uemura, Miaoran Zhang, David Ifeoluwa Adelani

**Taasisi**  
Kosei Uemura1*  
Miaoran Zhang3  
David Ifeoluwa Adelani2,4  
1University of Toronto  
2Mila - Quebec AI Institute, McGill University  
3Saarland University, Saarland Informatic Campus  
4Canada CIFAR AI Chair  
  
  


## Muhtasari

Upachikaji wa maandishi ni vipengele muhimu vya ujenzi wa kazi nyingi za NLP kama vile utafutaji na upangaji makundi. Ingawa toleo la hivi karibuni la Massive Multilingual Text Embedding Benchmark (MMTEB) limetolewa, lugha za Afrika bado haziwakilishwi kwa kiasi kikubwa. Katika kazi hii, tunaanzisha AfriMTEB, upanuzi wa kikanda wa MMTEB unaoshughulikia lugha 59, kazi 14, na seti 38 za data. Tofauti na MMTEB, ambapo kazi nyingi zina lugha chache za Afrika au hakuna lugha za Afrika, AfriMTEB inaongeza ufunikaji kwa kiasi kikubwa, ikiwa na kazi zinazohusisha kati ya lugha 2 na 56 za Afrika. Ili kushughulikia ufunikaji usio sawa wa kazi–lugha na kuruhusu tathmini haki, tunatoa zaidi AfriMTEB-Lite, sehemu iliyosawazishwa inayofunika kwa usawa lugha tisa za Afrika katika kazi zote. Ili kukamilisha kipimo, tunawasilisha AfriE5, mabadiliko ya mfumo wa mE5 uliorekebishwa kwa maagizo kwa lugha za Afrika kupitia kujifunza kwa kulinganisha kati ya lugha. Matokeo yetu ya majaribio yanaonyesha kuwa AfriE5 inafikia wastani wa jumla wenye nguvu zaidi miongoni mwa mifumo ya upachikaji yenye uzito wazi kwenye AfriMTEB, na maboresho muhimu kitakwimu katika familia kadhaa za kazi, na inashindana na mifumo inayomilikiwa kama vile Gemini Embedding-001.

## 1 Utangulizi

Upachikaji wa maandishi ni vifaa vya msingi vya kujenga mifumo ya NLP katika utafutaji wa habari, upangaji makundi, mfanano wa semantiki, na uainishaji (Gao et al., 2022; Feng et al., 2022). Hata hivyo, tathmini kwenye kazi mbalimbali mara nyingi huwa na kikwazo cha lugha chache zenye rasilimali nyingi kama vile Kiingereza (Muennighoff et al., 2023) au Kichina (Xiao et al., 2024). Lugha nyingi zisizowakilishwa vizuri zimeachwa nje kwa sababu ya ukosefu wa seti za data au kutokugundulika kwa viwango vilivyotengenezwa na jamii (Ojo et al., 2025).

p01-01.png

Mchoro 1: Ukubwa wa mfano dhidi ya utendaji wa wastani kwenye AfriMTEB. Idadi ya vigezo (bilioni, kiwango cha logariti) inaonyeshwa kwenye mhimili wa x, na alama za wastani katika kazi za AfriMTEB-Full zote zinaonyeshwa kwenye mhimili wa y. AfriE5-large-instruct inafikia utendaji bora wa jumla (64.6) licha ya kuwa na vigezo vichache sana ikilinganishwa na mifano mingi.

Ingawa viwango vya upachikaji wa maandishi vya hivi karibuni vimeboresha ufunikaji wa lugha katika miaka ya hivi karibuni, kama vile MMTEB (Enevoldsen et al., 2025), lugha za Afrika bado haziwakilishwi kwa kiasi kinachostahili, ambapo kazi nyingi zinazofunikwa ama zinatokana na tathmini kubwa ya seti za data za tafsiri (NLLB-Team et al., 2022; Federmann et al., 2022), ama zinatokana au kubadilishwa kutoka kwa viwango vya tafsiri kama vile Belebele (Bandarkar et al., 2024a) na SIB-200 (Adelani et al., 2024). Kwa matokeo hayo, ubora wa upachikaji wa maandishi kwa lugha katika eneo la Afrika bado haujulikani, kwani eneo hilo lina zana chache sanifu za kulinganisha mifumo kati ya kazi na lugha (Alabi et al., 2025).

Katika makala hii, tunatangaza AfriMTEB, kipimo sanifu kilichobuniwa ili kutathmini upachikaji wa maandishi kwa lugha za Afrika katika shughuli mbalimbali na mazingira ya matumizi. AfriMTEB inashughulikia ukosefu wa tathmini zenye kazi mbalimbali na zinazoweza kulinganishwa kwa mfumo kwa eneo hili kwa kuunganisha na kuendeleza rasilimali zilizopo kuwa kiwango kimoja cha kurejelea. Kama ilivyoonyeshwa katika Picha 2, seti kamili (yaani, AfriMTEB-Full) inajumuisha lugha 59 na seti za data 38 zinazojumuisha uchimbaji wa bitext, uainishaji (lebo moja, jozi, na lebo nyingi), mfanano wa maandishi ya semantiki, utafutaji, upangaji makundi, na upangaji upya.

p02-01.png

Picha 2: Muhtasari wa AfriMTEB na AfriMTEB-Lite. Seti kamili inafunika lugha 59 na seti za data 38 katika familia 7; seti ya Lite inatoa ufunikaji sawa kwa lugha 9 na seti za data 13.

Ili kuwezesha tathmini iliyodhibitiwa, ya haki na yenye ufanisi wa kompyuta, tunawasilisha pia AfriMTEB-Lite, mkusanyiko mdogo wa lugha tisa za Afrika zinazotofautiana kijiografia na kitipolojia (Amharic, Oromo, Igbo, Yoruba, Hausa, Kiswahili, Kinyarwanda, Xhosa, na Zulu). AfriMTEB-Lite imetengenezwa kwa kuchagua, ndani ya kila familia ya kazi, seti za data zenye mwingiliano mkubwa wa lugha, kuhakikisha kuwa karibu kila kazi inajumuisha lugha zote tisa. Muundo huu unapunguza ufunikaji usio sawa wa kazi–lugha uliopo katika vipimo vikubwa vya lugha nyingi na kusaidia kulinganisha kwa uaminifu, uondoaji vipengele, na uchambuzi wa takwimu. Muhimu zaidi, AfriMTEB-Lite inaruhusu uchambuzi wa kina katika lugha na kazi, na kutuwezesha kuchunguza ni wapi mifano inafanikiwa au kufeli kwa lugha, kiwango cha rasilimali, na familia ya kazi – uchambuzi ambao ni vigumu kufanya kwa uhakika chini ya ufikiaji usio sawa wa vigezo vya lugha nyingi vilivyopo.

Zaidi ya kupima viwango, tunaunda AfriE5-Large-Instruct, tukirekebisha mifano imara ya upachikaji kwa lugha za Afrika. Tukianza na mE5-Large-Instruct iliyorekebishwa kwa maagizo (Wang et al., 2024a,c), tunatumia kujifunza kwa kutofautisha kati ya lugha pamoja na uchujaji wa maarifa. Tunatengeneza seti ya data ya kujifunza kwa kutofautisha kwa kutafsiri seti za data za MNLI na SNLI (Williams et al., 2018; Bowman et al., 2015) katika lugha za Afrika kwa kutumia NLLB-200 (3.3B) (NLLB-Team et al., 2022), ikifuatiwa na kuchujwa kwa moja kwa moja na SSA-COMET (Li et al., 2025), kipimo cha makadirio ya ubora (QE) kinachotegemea COMET cha Afrika. Kila mfano unapanuliwa katika vyanzo vingi au mwelekeo wa lengo ili kuhamasisha ulinganifu kati ya lugha. Aidha, tunatumia BGE Reranker v2 m3 (Chen et al., 2024) kukusanya alama za walimu kwa ajili ya uchujaji wa maarifa.

Tunatathmini mifano maarufu ya upachikaji wa maandishi, kama vile BGE-M3 (Chen et al., 2024), mE5 (Wang et al., 2024c), upachikaji wa Qwen (Zhang et al., 2025), Gemini embedding-001 (Lee et al., 2025), na Embedding Gemma (Vera et al., 2025). Kwenye AfriMTEB-Lite, mfano wetu ulioboreshwa wa AfriE5-Large-Instruct, uliofundishwa lugha tisa tu za Afrika, unapata alama ya wastani ya 63.7, ikizidi mE5-large-instruct (62.0) na Gemini embedding-001 (63.1). Kwa kushangaza, licha ya kurekebishwa kwa data na lugha zinazolingana na AfriMTEB-Lite, mfano wetu ulitumia uhamisho kati ya lugha ili kujumuisha ujuzi kwa kipimo kamili cha AfriMTEB kinachojumuisha lugha 59 na seti za data 38, ambapo pia hutoa utendaji bora na alama ya wastani ya 62.4, mbele ya mE5-large-instruct (61.3) na Gemini embedding-001 (60.6) kama ilivyoonyeshwa katika Kielelezo 1. Matokeo haya yanaonyesha kuwa urekebishaji maalum kati ya lugha kwenye sehemu ya lugha iliyochaguliwa kwa makini unaweza kuhamia kwa ufanisi hadi kwenye seti kubwa zaidi, ukitoa uboreshaji thabiti katika familia za kazi huku ukihifadhi matumizi ya jumla ya mfumo msingi.

## 2 Kipimo cha AfriMTEB

AfriMTEB ni kiwango maalum cha eneo kilichobuniwa ili kutathmini upachikaji wa maandishi kwa lugha za Afrika katika kazi nyingi. Ingawa viwango vilivyopo vya lugha nyingi kama vile MMTEB hutoa ufunikaji muhimu wa kimataifa, uwakilishi wao wa lugha za Afrika ni mwembamba na usio sawa sana. Familia kadhaa za kazi zinazotumika katika matumizi halisi ya upachikaji—kama vile utambuzi wa hotuba ya chuki, uainishaji wa nia, na uchambuzi wa hisia zenye lebo nyingi—hazijumuishi lugha yoyote ya Afrika katika MMTEB, wakati viwango vya msingi vya uainishaji mara nyingi hufunika lugha moja hadi tatu za Afrika tu (k.m., XNLI). Kinyume chake, AfriMTEB inakusanya na kuendeleza rasilimali zilizopo kuwa seti ya tathmini sanifu inayofunika lugha 59, kazi 14, na seti za data 38, ikiwa ni pamoja na seti sita mpya za data zilizotangazwa ambazo zinajaza pengo muhimu katika ufunikaji wa kazi na lugha.

p03-01.png

Jedwali 1: Kazi, familia za kazi na seti za data zilizojumuishwa katika AfriMTEB-Full. Familia za kazi ni Uchimbaji wa Bitext (Btxt), Uainishaji wa Jozi (Pr Clf), Uainishaji (Clf), Ufanano wa Semantiki wa Maandishi (STS), Uainishaji wa Lebo Nyingi (Multi. Clf), Utafutaji (Rtrvl), Upangaji Makundi (Clust) na Upangaji Upya (Rrnk). Tunatangaza seti sita za data zilizobainishwa kwa herufi nzito. Kila seti ya data inatangazwa katika Kiambatisho A.2.

AfriMTEB inafuata taksonomia ya MTEB (Muennighoff et al., 2023) na inaweka kazi katika makundi ya familia nane. Jedwali 1 linaorodhesha kazi, familia za kazi na seti za data zilizojumuishwa katika seti kamili. Kila seti ya data inatoka kwa moja ya familia nane za kazi: (1) Uchimbaji wa Bibtext (Btxt), (2) Uainishaji wa Jozi (Pr Clf), (3) Ufanano wa Semantiki wa Maandishi (STS), (4) Upangaji Makundi (Clust), (5) Uainishaji (Clf), (6) Uainishaji wa Lebo Nyingi (Multi. Clf), (7) Utafutaji (Rtrvl), (8) Upangaji Upya (Rrnk). Familia nne za kwanza za kazi hufanya kazi kulingana na jozi ya sentensi, kama vile kutambua jozi za tafsiri, kutambua uhusiano wa kimantiki wa maandishi, au kupima uhusiano wa semantiki. Familia mbili zinazofuata za kazi (5–6) zinazingatia uainishaji wa sentensi au hati katika moja au zaidi ya makundi. Hatimaye, familia mbili za mwisho za kazi (7–8) ni kazi za utafutaji wa habari, yaani kutafuta vitu muhimu kulingana na swali au kupanga upya matokeo yaliyotafutwa. Tunatoa ufafanuzi kamili katika Nyongeza A.1.

## 2.1 Seti za Data za MMTEB Zilizopo

AfriMTEB inajenga juu ya MMTEB kwa kuchagua kazi ambazo zinajumuisha lugha za Kiafrika. Kutoka kwenye kipimo cha awali, tunarithi seti za data zinazofunika uchimbaji wa maandishi mawili (k.m., Flores, NTREX, Tatoeba), uainishaji wa jozi (XNLI), uainishaji wa mada na hisia (SIB-200, AfriSenti, MasakhaNEWS), ulinganifu wa maandishi ya semantiki (SemRel24STS), utafutaji (MIRACL, XQuAD, XM3600), upangaji makundi (SIB-200, MasakhaNEWS), na upangaji upya (MIRACL).

Hata hivyo, ufunikaji wa lugha katika seti hizi za data si sawa: baadhi ya kazi zinajumuisha lugha chache tu za Afrika, wakati zingine zinajumuisha mazingira ya lugha nyingi. Ili kuhakikisha usawa, katika tathmini, tunahesabu wastani wa jumla wa lugha ndani ya kila kazi, kisha wastani wa kazi na familia ili kupata alama ya jumla ya AfriMTEB. Hii inazuia kazi yoyote au lugha yoyote kutawala kipimo.

## 2.2 Seti Mpya za Data katika AfriMTEB

Katika AfriMTEB, tunaanzisha seti sita mpya za data ili kupanua ufikiaji wa kazi, kuongeza ugumu, na kuboresha ufikiaji wa lugha. Maelezo ya seti hizi za ziada za data yametolewa hapa chini.

AfriXNLI Upanuzi wa Afrika wa kipimo cha XNLI unaotoa data ya makisio ya lugha asilia kwa lugha 15 za Afrika (Adelani et al., 2025). Kwa kujumuisha AfriXNLI, tunapanua ufunikaji wa lugha kwa ajili ya familia ya uainishaji wa jozi zaidi ya lugha moja ya Afrika (Kiswahili), kuhakikisha uwakilishi mpana wa lugha za Afrika katika kazi za uhusiano wa kimantiki.

EmotionAnalysisPlus seti ya data ya hisia ya lebo nyingi inayofunika lugha 32, ikiwa ni pamoja na lugha 14 za Afrika (Belay et al., 2025; Muhammad et al., 2025b). Kila sentensi inaweza kufanyiwa uainishaji wa lebo nyingi za hisia kama vile JOY, ANGER, SADNESS, au FEAR. Kwa kujumuisha seti hii ya data, AfriMTEB inaleta kazi ya kwanza ya uainishaji wa lebo nyingi kwa lugha za Afrika, na hivyo kupanua taksonomia zaidi ya mipangilio ya lebo moja.

AfriHate ni seti ya data ya uainishaji wa hotuba za chuki ya lugha nyingi inayofunika lugha 14 za Afrika (Muhammad et al., 2025a). Kila mfano umetajwa kama HATE, ABUSIVE, au NEUTRAL, ikitoa kiwango cha kawaida cha kupima utambuzi wa maudhui sumu katika lugha na rejista mbalimbali. Seti ya data hii hupanua tathmini kwa matumizi ya usalama yanayohusiana kijamii.

InjongoIntent seti ya data ya lugha nyingi kwa ajili ya utambuzi wa nia inayoshughulikia lugha 16 za Afrika (Yu et al., 2025). Inajumuisha maneno mafupi ya mazungumzo yaliyowekewa lebo na makundi 40 ya nia za kila siku, kwa mfano, maombi kama vile "freeze account" au "play music." Kwa kuzingatia uainishaji wa mtindo wa mazungumzo, Injongo inakamilisha viwango vilivyopo kama MASSIVE (FitzGerald et al., 2023), lakini inatoa ufikiaji wa lugha za Afrika unaopanuka zaidi.

KinNews ni seti ya data ya uainishaji wa mada za habari za Kinyarwanda yenye lebo zinazofunika sekta kama vile siasa, biashara, na michezo (Niyongabo et al., 2020). Tumejumuisha seti hii ya data kwa sababu MasakhaNEWS haifuniki Kinyarwanda. Kuongeza KinNews kunahakikisha tunaweza kufunika Kinyarwanda katika AfriMTEB-Lite, kwa sababu toleo la Lite linahitaji kazi zinazopishana kwa kiwango cha juu, ambayo inaelezwa katika sehemu inayofuata.

SIB200_14Classes Toleo lenye changamoto zaidi la seti ya data ya SIB-200, ambapo lebo zimeunganishwa katika makundi 14. Toleo hili bado linajumuisha lugha 56 za Afrika, lakini halizuiliwi kwa lugha hizo pekee (Adelani et al., 2024). Kwa kuchanganya mada za kina katika madaraja makubwa, utofauti ndani ya daraja huongezeka, jambo linaloongeza ugumu wa kazi. Ujumuishaji wa seti ya data hii hauimarishi tu tathmini ya lugha za Kiafrika bali pia huongeza ugumu kwa lugha nyingine zilizofunikwa katika SIB-200, jambo linalosababisha tathmini imara zaidi kati ya lugha.

## 2.3 Ujenzi wa AfriMTEB-Lite

Seti ya Lite imetangazwa ili kutatua kikwazo cha msingi cha MMTEB na AfriMTEB-Full zote: ufunikaji usio sawa wa kazi–lugha. Katika vipimo vikubwa vya lugha nyingi, kazi tofauti mara nyingi zinajumuisha seti tofauti sana za lugha, na kufanya ulinganisho wa wastani wa makro kuwa nyeti kwa jozi zinazokosekana za lugha–kazi na kuongeza tofauti. AfriMTEB-Lite inatatua suala hili wazi kwa kuweka ufunikaji sawa wa lugha tisa za Afrika zinazofanana katika kazi zote, kuwezesha kulinganisha kudhibitiwa, vipindi vya kuaminika zaidi, na masomo ya uondoaji vipengele yanayoweza kurudiwa. Mfumo wa Lite unalenga lugha tisa za Afrika zinazotofautiana kijiografia na kitipolojia, Amharic, Oromo, Igbo, Yoruba, Hausa, Kiswahili, Kinyarwanda, Xhosa, na Kizulu. Tunabaki na seti za data ambazo lugha zote tisa zinapatikana, na kutoa kipimo kidogo lakini kinachowakilisha cha seti 13 za data zinazojumuisha uainishaji, utafutaji, uchimbaji wa bitext, upangaji makundi, uainishaji wa jozi, na uainishaji wa lebo nyingi. Hasa, inajumuisha AfriHate, AfriSenti, AfriXNLI, Belebele retrieval, EmotionAnalysisPlus, Flores bitext mining, NTREX bitext mining, InjongoIntent, MasakhaNEWS (kwa lugha saba) na KinNews (kwa Kinyarwanda) kwa ajili ya uainishaji wa habari, SIB200Classification, SIB200_14Classes, na SIB200ClusteringFast.

## 3 Kubadilisha Mifano ya Upachikaji kwa Lugha za Afrika

Ingawa AfriMTEB inatoa mfumo wa tathmini uliowekwa viwango na wenye shughuli mbalimbali kwa ajili ya lugha za Afrika, pia inaonyesha mapengo ya wazi ya utendaji katika mifumo ya upachikaji ya lugha nyingi iliyopo. Ili kuonyesha jinsi mapengo hayo yanavyoweza kushughulikiwa kwa njia inayotumia data kwa ufanisi, tunawasilisha AfriE5-Large-Instruct, mfumo wa upachikaji uliobadilishwa kwa kutumia uchujaji wa kulinganisha kati ya lugha na kutathminiwa kwa mfumo chini ya AfriMTEB.

p05-01.png

Jedwali 2: Matokeo ya AfriMTEB-Full. Utendaji wa wastani wa mifumo ya upachikaji katika lugha, ukiwa umepangwa kwa familia ya kazi. Safu ya mwisho inaripoti wastani wa makro usio na uzito katika familia za kazi. Alama bora katika kila safu zimeangaziwa kwa herufi nzito. Tofauti kati ya AfriE5 na mE5 ambazo ni muhimu kitakwimu chini ya majaribio ya bootstrap ya jozi zimeripotiwa katika Kiambatisho A.6.

## 3.1 Mbinu

Njia yetu inachanganya kujifunza kwa kutofautisha na uchujaji wa maarifa katika lengo moja lililounganishwa. Ukizingatia kundi la maswali B, kila moja ikiwa na kundi la vifungu G, hasara ya jumla ni:

p05-02.png

Kujifunza kwa Kutofautisha Kipengele cha kujifunza kwa kutofautisha kinahesabiwa kama ifuatavyo:

p05-03.png

Hapa s<sub>i,j</sub> = cos(q<sub>i</sub>, p<sub>j</sub>) ni mfanano kati ya upachikaji wa hoja q<sub>i</sub> na upachikaji wa kifungu p<sub>j</sub>, na τ ni kigezo cha juu cha jotoridi. Kiasi kina mfanano kati ya hoja q<sub>i</sub> na kifungu chake chanya kinacholingana p<sub>pos</sub>. Asili inajumlisha mifanano kati ya q<sub>i</sub> na vifungu vyote katika kundi, ikifunika mifano hasi ngumu iliyochimbwa awali (zilizotokana na mifano ya mgongano wa NLI na uchimbaji wa mifano hasi ngumu) na mifano hasi ya ndani ya kundi (vifungu vinavyohusishwa na hoja nyingine katika kundi moja la mafunzo).

Uchujaji wa Maarifa Kipengele cha uchujaji kinalinganisha usambazaji uliopigwa makadirio na mwanafunzi na alama za mwalimu kwa kutumia entropi ya mseto:

p05-04.png

ambapo P<sup>(i,j)</sup><sub>teacher</sub> na P<sup>(i,j)</sup><sub>student</sub> ni alama zilizosawazishwa za softmax kwa swali la i na kifungu cha j, zilizotengenezwa na kipangaji upya cha mwalimu na enkoda ya mwanafunzi, kwa mtiririko huo. Alama za mwalimu hupatikana wakati wa ujenzi wa data zoezi, ambapo kila mfano unaonyeshwa na lebo chanya/hasi na alama ya mwalimu. Tunaelezea kwa undani mchakato huu wa uundaji wa data katika sehemu inayofuata.

## 3.2 Ujenzi wa Data ya Mafunzo ya Lugha Mtambuka

Tumeunda data zoezi kati ya lugha kwa kutumia korasi kubwa za makisio ya lugha asilia, ishara ya usimamizi ambayo imeonyeshwa kuwa na ufanisi wa kujifunza upachikaji wa sentensi (Gao et al., 2022; Reimers and Gurevych, 2019). Hasa, tulitumia MultiNLI na SNLI (Williams et al., 2018; Bowman et al., 2015) kama vyanzo vya data kwa Kiingereza. Kila jozi ya sentensi ilitafsiriwa katika lugha tisa za Afrika lengwa kwa kutumia NLLB-200 (3.3B) (NLLB-Team et al., 2022). Kisha tulikadiria ubora wa tafsiri kwa kutumia SSA-COMET-MTL (Li et al., 2025), aina ya COMET (Rei et al., 2020) ambayo inashughulikia lugha za Afrika zilizolengwa, na tukachuja jozi chini ya kiwango cha 0.75 ili kuhakikisha ubora wa data. Tunachagua SSA-COMET kwa sababu sasa inaonyesha uhusiano wenye nguvu zaidi na maamuzi ya binadamu kwa jozi za lugha za Afrika kati ya vipimo vinavyopatikana vya makadirio ya ubora wa MT.

p06-01.png

Jedwali 3: Matokeo ya AfriMTEB-Lite. Utendaji wa wastani wa mifumo ya upachikaji katika lugha tisa za Afrika (AMH, GAZ, HAU, IBO, KIN, SWA, XHO, YOR, ZUL) kwenye kazi 12. Safu ya mwisho inatoa wastani wa makro usio na uzito kwenye kazi. Alama bora kwa kila safu zimeangaziwa kwa herufi nzito. Tofauti kati ya AfriE5 na mE5 ambazo ni muhimu kitakwimu chini ya majaribio ya bootstrap ya jozi zimeripotiwa katika Kiambatisho A.6.

Ili kuhamasisha usawazishaji kati ya lugha, mfano kila mmoja ulipanuliwa kuwa mipangilio mingi: (i) kauli katika lugha lengwa na nadharia katika lugha chanzo, (ii) kauli katika lugha chanzo na nadharia katika lugha lengwa, (iii) zote mbili katika lugha lengwa, na (iv) zote mbili katika lugha chanzo (yaani, Kiingereza). Kwa MultiNLI, tulibadilisha tena mifano kuwa jozi za hoja–chanya/hasi (uhusiano wa kimantiki kama chanya, mgongano kama hasi). Kwa SNLI, tulifuata mkakati huo huo lakini tulijumuisha ufafanuzi wote wa njia mbili (chanya na hasi). Tunatumia uvinaji wa hasi ngumu kwa kutumia mE5-Large-Instruct (Wang et al., 2024c) kutambua mifano changamano ya hasi. Kwa kila hoja, tunasimba vifungu vyote vya korasi na kufanya utafutaji wa jirani wa karibu kulingana na FAISS ili kupata vifungu bora-k vinavyofanana zaidi. Tunachagua hasi ngumu 15 kutoka kwa dirisha la nafasi (nafasi 2-200), tukiondoa chanya na hoja yenyewe. Hasi ngumu ni zinazofanana kimantiki na hoja lakini hazihusiani, zikilazimisha mfumo kujifunza utofauti wa kina.

## 3.3 Mipangilio ya majaribio

Tuliboresha mE5-Large-Instruct (Wang et al., 2024c) kwenye data zoezi yetu tuliyoiteua kati ya lugha kwa kutumia hazina ya mafunzo ya FlagEmbedding huria. Tulifuata utekelezaji wa chaguo-msingi wa kujifunza kwa kutofautisha kwa kutumia mifano hasi ya vifaa mbalimbali na kuanzisha uchujaji wa maarifa kwa alama za mwalimu zilizotolewa na BGE Reranker v2 m3 (Chen et al., 2024). Sampuli zote katika kundi zilichukuliwa kutoka seti ya data sawa ili kudumisha usimamizi thabiti. Mafunzo yalifanywa kwenye GPU moja na vigezo vya juu muhimu vimeorodheshwa katika Jedwali 5. Tuliufunza mfumo huo kwa epoki moja na kurekodi kila hatua 100 na kuhifadhi kituo cha ukaguzi kila hatua 100. Mfano uliopatikana unajulikana kama AfriE5-Large-Instruct. Tunatoa maelezo mafupi ya mifano ya msingi katika Kiambatisho A.3.

## 4 Matokeo

## 4.1 Matokeo ya AfriMTEB

Matoleo madogo ya E5 yana utendaji sawa na Gemini Embedding. Kama ilivyoonyeshwa katika Jedwali 2, licha ya kuwa na mifano midogo (< 1B), familia ya mE5 inalingana au kuzidi mfano unaomilikiwa, gemini embedding 001, hasa kwenye uchimbaji wa maandishi mawili (yaani, Btxt). AfriE5-Large-Instruct inapata wastani bora wa 62.4, ikizidi Gemini embedding (60.6) na mE5-Large-Instruct (61.3). Hii inaonyesha kwamba ufunikaji thabiti wa lugha nyingi na urekebishaji uliolengwa unaweza kuzidi ukubwa wa mfano au upatikanaji wa data zoezi inayomilikiwa. Majaribio ya bootstrap ya jozi katika Kiambatisho A.6 yanaonyesha kuwa uboreshaji wa jumla wa makro wa AfriE5-Large-Instruct juu ya mE5-Large-Instruct ni muhimu kitakwimu kwenye AfriMTEB-Full.

AfriE5 na mE5 zinafaulu katika uchimbaji wa bitext na upangaji makundi. Katika uchimbaji wa bitext, mE5-Large-Instruct na AfriE5-Large-Instruct zina uwezo sawa wa alama 85, zote mbili ziko mbele sana ya zingine zilizo wazi na msingi wa API (upachikaji wa Gemini kwa 72.2). Kwa upangaji makundi, AfriE5-Large-Instruct inaongoza kwa 62.9 na mE5-Large-Instruct iko nyuma yake (61.9), huku mifumo mikubwa zaidi na upachikaji wa Gemini ikiwa nyuma. Familia hizi hutoa tuzo kwa mifumo inayojifunza nafasi za semantiki zisizo tegemezi lugha na usawazishaji thabiti kati ya lugha, ambayo inaonekana kuwa nguvu maalum ya familia ya E5.

AfriE5 huboresha upangaji upya kwa kutumia seti ya data ya mafunzo kati ya lugha na uchujaji wa maarifa. Ingawa mfumo wa msingi mE5-Large-Instruct unarekodi alama ya upangaji upya ya 61.9, AfriE5-Large-Instruct inaiinua hadi 64.0. Pia inazidi upachikaji wa Gemini 001 (63.4) kwenye kazi ileile (Jedwali 2). Uboreshaji huu unaweza kuhusishwa na maelekezo ya mafunzo, ambapo AfriE5-Large-Instruct hutumia uchujaji wa maarifa kutoka kwa BGE-M3 cross-encoder pamoja na usimamizi wa kulinganisha. Matokeo yanapendekeza kwamba kujumuisha lebo laini zilizotokana na reranker huongeza ulinganifu kati ya lugha kwa malengo ya mtindo wa kuorodhesha.

Upachikaji wa Gemini unafanikiwa katika kazi za uainishaji zaidi ya matoleo ya E5. Ingawa matoleo ya E5 yanaongoza kwa ujumla, upachikaji wa Gemini 001 ni imara zaidi katika familia nyingi za aina ya uainishaji: uainishaji wa lebo moja (50.0 dhidi ya 49.8 kwa mE5-Large-Instruct na 49.7 kwa AfriE5-Large-Instruct), uainishaji wa lebo nyingi (32.7 dhidi ya 28.6/29.8), na uainishaji wa jozi (71.6 dhidi ya 63.8/67.9). Pia inashinda katika utafutaji (77.5) na mfanano wa maandishi ya semantiki (65.0). Nguvu hizi zinaashiria kuwa mchanganyiko wa maagizo na data ya Gemini unafaa hasa kwa kazi za hukumu tofautishaji na upimaji wa alama wa mfanano wa kiwango cha sentensi.

Ufunikaji wa lugha ni muhimu zaidi kuliko ukubwa wa mifumo ya upachikaji wa maandishi. Enkoda kubwa za 7B na 8B hazileti alama za juu za AfriMTEB. Alama zote za mifano ya 7B/8B zinaungana katika masafa ya chini hadi katikati ya 50, kwa mfano, gte-Qwen2-7B-instruct iko 50.9, GritLM-7B iko 51.8, na Qwen3-Embedding-8B iko 50.5. Ziko waziwazi chini ya matoleo madogo ya E5 ya takriban alama 61.3. Tofauti hii inasisitiza kwamba ufunikaji wa lugha ulio mpana na wenye uwiano na utofauti wa kazi ni muhimu zaidi kuliko hesabu ya vigezo pekee.

AfriE5 inaweza kutumika kwa lugha 59 licha ya mafunzo kwa lugha 9 tu. Ingawa AfriE5-Large-Instruct imebadilishwa kwa kutumia usimamizi uliolenga lugha tisa tu za Afrika, inafikia wastani wa juu zaidi (62.4) katika lugha 59. Ikilinganishwa na mE5-Large-Instruct, AfriE5-Large-Instruct inaonyesha faida thabiti za kiwango cha familia katika uainishaji wa jozi (+4.1), upangaji upya (+2.1), utafutaji (+1.3), upangaji makundi (+1.0), na uainishaji wa lebo nyingi (+1.2), pamoja na hasara ndogo katika uchimbaji wa bitext (–0.3), uainishaji wa lebo moja (–0.1), na STS (–1.1). Muhimu zaidi, uchambuzi wa bootstrap uliounganishwa juu ya seli za kazi-lugha unaonyesha kwamba uboreshaji katika uainishaji wa jozi, upangaji upya, utafutaji, na uainishaji wa lebo nyingi ni muhimu kwa takwimu, wakati mabadiliko katika familia zingine si muhimu (Kiambatisho A.6). Mtindo huu unaonyesha kwamba uchujaji kati ya lugha uliolengwa unatoa faida zinazoweza kuhamishwa zaidi ya lugha za mafunzo, hasa kwa kazi za mtindo wa utafutaji na zinazotegemea ulinganifu.

## 4.2 Matokeo ya AfriMTEB-Lite

Hapa, tunawasilisha matokeo ya jumla yaliyokusanywa kwa seti ya data na lugha katika Jedwali 10 na Kielelezo 3. Matokeo kamili yamo katika Nyongeza A.5.

AfriE5 inapata utendaji bora zaidi kwa jumla kwenye AfriMTEB-Lite. Kwenye seti ya Lite ya lugha tisa za Afrika na kazi kumi na mbili, AfriE5-Large-Instruct inafikia wastani wa macro wa juu zaidi kwa ujumla na alama ya 63.7, ikilinganishwa na 62.0 kwa mE5-Large-Instruct na 63.1 kwa upachikaji wa Gemini (Jedwali 10). Ingawa tofauti za utendaji zinabadilika kati ya familia za kazi, majaribio ya bootstrap yaliyopigwa jozi juu ya lugha yanaonyesha uboreshaji muhimu kitakwimu kwa AfriE5-Large-Instruct kwenye kazi 9 kati ya 12, ikiwa ni pamoja na AfriXNLI, toleo la SIB200, upangaji makundi, na utafutaji, pamoja na wastani wa macro na micro kwa ujumla (Kiambatisho A.6). Zaidi ya hayo, majaribio ya mbegu nyingi yanathibitisha kuwa faida hizi ni thabiti, na mkengeuko wa kawaida ukiwa ndani ya ±0.1 kwenye alama ya macro ya Lite (Kiambatisho A.7). Matokeo haya yanaonyesha kwamba uchujaji wa kutofautisha kati ya lugha unaboresha ufanisi wa lugha za Afrika hata wakati mafunzo yanazuiliwa kwa seti ndogo ya lugha tisa.

p08-01.png

Picha 3: Utendaji kwenye AfriMTEB-Lite katika lugha tisa lengwa. Miraba inaonyesha alama za wastani kwa mifano minne ya upachikaji. AfriE5-large-instruct mara kwa mara hufikia alama za juu zaidi au karibu na za juu zaidi.

AfriE5 inafikia wastani wa makro wa juu zaidi kwa lugha 6 kati ya 9. Picha 3 inafupisha wastani wa makro wa kiwango cha lugha katika kazi zote za Lite, na thamani kamili zinaripotiwa katika Jedwali 10. AfriE5 inafikia utendaji wa wastani wa juu zaidi katika lugha sita kati ya tisa—Kiswahili, Kiamhara, Kixhosa, Kiigbo, Kiyoruba, na Kioromo; ikizidi mara kwa mara zote mbili mE5-Large-Instruct na Gemini embedding 001. Mafanikio haya yanaonekana hasa kwa lugha zenye rasilimali chache kama vile Oromo na Xhosa, ambapo AfriE5 inaonyesha uongozi wazi juu ya viwango vyote vya msingi.

Uboreshaji wetu unaongeza utendaji katika kazi za uainishaji, hasa SIB200_14Classes. Kulinganisha na mE5-Large-Instruct, AfriE5-Large-Instruct inaonyesha uboreshaji wazi kwenye vipimo kadhaa vya uainishaji. Inapata alama za juu katika AfriSenti (+3.7), AfriXNLI (+4.5), na SIB200clustering (+1.8). Ongezeko kubwa zaidi linaonekana kwenye SIB200_14Classes (+4.4; 26.2 dhidi ya 21.8), mazingira yanayohitaji kupanga maandishi tofauti semantiki katika makundi mapana ya mada. Maboresho haya yanaonyesha kwamba kujifunza kwa kulinganisha kwa mtindo wa NLI kati ya lugha, ambako kunatumika katika AfriE5, kunaimarisha ulinganifu wa semantiki kati ya lugha, na kusababisha uhamisho bora zaidi kati ya lugha kwa ajili ya kazi za uainishaji na upangaji makundi.

## 5 Uondoaji vipengele

Tunafanya majaribio yaliyodhibitiwa ambapo mipangilio yote ya mafunzo inashikiliwa imara (muundo wa msingi, hasara, uchujaji wa maarifa kutoka kwa BGE reranker, ukubwa wa kundi, idadi ya hatua, na usampulishaji) huku tukibadilisha kigezo kimoja kwa wakati mmoja. Matokeo yanaripotiwa kwenye Jedwali 4.

Athari ya upanuzi wa seti ya data kati ya lugha Kama ilivyoelezwa katika Sehemu §3.2, tunalinganisha mipangilio ya mafunzo ambayo yanatofautiana tu kwa kuwa na upanuzi wa seti ya data kati ya lugha. Bila upanuzi wa seti ya data kati ya lugha (×), mfano kila mmoja wa NLI hutumiwa ndani ya lugha moja kwa wakati mmoja; jozi za sentensi za lengo–lengo tu (k.m., Kiswahili–Kiswahili) hutengenezwa. Kwa upanuzi wa seti ya data kati ya lugha (✓), mfano kila mmoja hupanuliwa kuwa na mipangilio minne: lengo–lengo, Kiingereza–Kiingereza, lengo–Kiingereza, na Kiingereza–lengo. Kulinganisha safu 3 (×, 0.75) na safu 5 (✓, 0.75), wastani huongezeka kutoka 62.3 hadi 63.2. Upanuzi wa seti ya data kati ya lugha huweka mfano mbele ya tofauti zaidi kati ya lugha: Kwanza, alama kubwa zaidi katika kazi za uchimbaji wa bitext zinaonyesha kuwa upanuzi huo huboresha uwezo wa mfano wa kulinganisha sentensi zinazolingana maana kati ya lugha, na kutoa nafasi ya upachikaji ya lugha nyingi yenye mshikamano zaidi. Pili, kazi za uainishaji kama vile SIB200-14 hufaidika na ulinganifu huu imara zaidi, kwani mfano hujifunza kujumlisha juu ya maeneo mbalimbali ya mada bila kutegemea ishara maalum za lugha.

Kizingiti cha ubora wa tafsiri ya mashine (QE) Kwa upanuzi ukiwepo (safu 1–4), alama bora kabisa kwa ujumla inapatikana baada ya kuchuja kwa kutumia toleo la COMET, SSA-COMET-MTL QE=0.75 (63.2), ikilinganishwa na 62.5 katika 0.67 na kushuka kwa ghafla hadi 58.3 katika 0.80. Kizingiti cha chini (0.67) kinabaki na tafsiri nyingi zenye kelele (karibu sampuli 433K za mafunzo), jambo ambalo linapunguza kidogo utendaji katika kazi zinazotegemea hoja. Kinyume chake, kizingiti cha juu (0.80) kinachuja data nyingi sana (zikiachwa sampuli 7500 tu), kupunguza utofauti wa lugha na semantiki na kusababisha uhamisho dhaifu, hasa katika uainishaji. Nafasi ya kati (0.75) inasawazisha ubora wa tafsiri na kufunika kwa karibu sampuli 60K, ikitoa uboreshaji thabiti zaidi katika kazi mbalimbali. Tunatoa idadi ya sampuli zilizohifadhiwa na SSA-COMET-MTL katika nyongeza A.4.

p09-01.png

Jedwali 4: Utafiti wa uondoaji vipengele wa AfriE5-large-instruct kwenye AfriMTEB-Lite. Tunabadilisha matumizi ya upanuzi wa seti ya data kati ya lugha na kiwango cha ubora wa tafsiri wakati wa kuchuja. Alama bora kwa kila safu zimeangaziwa kwa herufi nzito. Kumbuka kwamba utafutaji wa Belebele haukujumuishwa katika utafiti huu wa uondoaji vipengele.

## 6 Kazi Zinazohusiana

Viwango vya upachikaji wa maandishi ya lugha nyingi The Massive Text Embedding Benchmark (MTEB) kilianzisha mfumo wa kawaida wa utaratibu na ubao wa alama kwa upachikaji wa sentensi (Muennighoff et al., 2023). Tangu wakati huo, matoleo kadhaa maalum kwa lugha au eneo yameonekana, ikiwa ni pamoja na MMTEB (ikiwa na mikondo ya Ulaya na Indic), SEA-BED kwa Asia ya Kusini-Mashariki, PL-MTEB kwa Kipolandi, na MTEB-French (Ponwitayarat et al., 2025; Poświata et al., 2024; Ciancone et al., 2024). Juhudi za ziada zinalenga familia maalum za lugha au mikoa: C-MTEB (Kichina), seti zinazolenga Kijerumani, JMTEB (Kijapani), seti zinazolenga Kikorea, ruMTEB (Kirusi), FaMTEB (Kiajemi/Kifarsi), na VN-MTEB (Kivietnam) (Xiao et al., 2024; Wehrli et al., 2024; Li et al., 2024; Snegirev et al., 2025; Zinvandi et al., 2025; Pham et al., 2025). Kazi yetu inafuata mwelekeo huu kwa kujenga upanuzi unaoelekezwa kwa Afrika wenye kufunika kazi nyingi.

Mifumo ya upachikaji wa maandishi ya lugha nyingi Mifumo ya Biashara/API inayotumika sana katika mazoezi inajumuisha mfululizo wa text-embedding-3 wa OpenAI, gemini-embedding-001 wa Google, na Embed v3 wa Cohere (Neelakantan et al., 2022; Lee et al., 2025). Mifumo ya uzito wazi ni eneo amilifu la utafiti: me5, e5, na e5-mistral-7b-instruct hutoa msingi imara wa matumizi ya jumla na uliobadilishwa kwa maagizo (Wang et al., 2024c,a); Qwen3-Embedding na Embedding Gemma hutoa chaguzi nyepesi za lugha nyingi (Zhang et al., 2025; Vera et al., 2025); GTE inapendekeza upachikaji wa jumla wenye ufanisi (Li et al., 2023a); na enkoda za zamani za lugha nyingi LaBSE zinabaki kuwa marejeleo imara (Feng et al., 2022). Mfano wa hivi karibuni wa BGE-M3 unaunganisha mafunzo ya lugha nyingi na ya kazi nyingi na ni msingi wa ushindani wa wazi (Chen et al., 2024). Licha ya maendeleo, ufunikaji na utendaji kwenye lugha nyingi za Afrika unabaki kuwa usio sawa, huku ukihamasisha tathmini maalum ya eneo na mabadiliko yaliyolengwa.

## 7 Hitimisho

Tuliwasilisha AfriMTEB, kipimo kikubwa cha lugha za Afrika kinachojumuisha lugha 59 na kazi 14, na AfriE5, mabadiliko ya mE5-large-instruct kupitia uchujaji wa kutofautisha kati ya lugha. AfriE5 inafikia wastani wa jumla wa macro wenye nguvu zaidi kati ya mifumo ya upachikaji yenye uzito wazi kwenye AfriMTEB-Full na AfriMTEB-Lite, na maboresho muhimu kitakwimu kwenye familia kadhaa za kazi, huku ikibaki na ushindani na mifumo ya msingi inayomilikiwa kama vile Gemini Embedding-001. Majaribio yetu ya uondoaji vipengele yanaonyesha kwamba upanuzi wa seti ya data kati ya lugha na uchujaji wa tafsiri wenye usawaziko ni muhimu kwa faida hizi. Pamoja, AfriMTEB na AfriE5 zinatoa mfumo wa tathmini sanifu na nukta ya marejeleo ya vitendo kwa kuendeleza utafiti wa upachikaji wa maandishi kwa lugha za Afrika.

## Mapungufu

AfriMTEB inaeneza ufunikaji hadi lugha 59, hata hivyo lugha nyingi za Afrika, lahaja, tahajia, na rejista za kuchanganya misimbo bado hazijawakilishwa ipasavyo. Seti kadhaa za data zinapata kelele au tofauti kutoka kwa lebo za watu wengi, kazi zilizobadilishwa matumizi, na usindikaji wa awali. Zaidi ya hayo, data yetu ya urekebishaji inategemea tafsiri ya mashine kupitia NLLB-200 na makadirio ya ubora wa kiotomatiki kwa kutumia SSA-COMET, ambayo inatofautiana kwa uaminifu kati ya jozi za lugha na maeneo. Uchujaji kutoka kwa mwalimu mmoja (BGE Reranker v2 m3) pia unaweza kuhamisha upendeleo wake, ikiruhusu lugha na mtindo ambazo zinalingana na mchakato wa MT/QE na mapendeleo ya mwalimu kupata faida.

Tathmini yetu imewekewa mipaka kwa upachikaji wa sentensi na aya za maandishi tu na inaripoti wastani wa makro kwenye kazi na lugha; uzito mbadala (k.m., kwa idadi ya watu au umuhimu wa matumizi) na vipimo vingine (usahihishaji, uthabiti, usawa katika akili unde) vinaweza kutoa hitimisho tofauti. Ubora wa RAG kutoka mwanzo hadi mwisho, utafutaji wa njia nyingi, na upachikaji wa hati za muktadha mrefu sana ni nje ya wigo, na ufunikaji wa nyanja unapinda kuelekea maandishi ya rasmi/habari kuliko maeneo ya kila siku au maalum. Usawa kamili na misingi ya uzito uliofungwa (k.m., mchanganyiko wa data, miundo, mipangilio ya makisio) haiwezekani; tathmini mara kwa mara za API zinaweza kuathiriwa na kutokuwa na uhakika, na baadhi ya mifumo wazi inaweza kuwa nyeti kwa muundo wa ingizo au poolers ambazo hatukurekebisha kikamilifu.

Ingawa AfriE5 iliyofunzwa kwa lugha tisa inafanya kazi vizuri kwa 59 katika majaribio yetu, uhamisho unaweza kupungua kwa lugha zilizo mbali kitipolojia au zenye rasilimali chache sana; seti za data za jamii pana na mafunzo ya walimu wengi/ishara nyingi ni njia zinazowezekana kupunguza vikwazo hivi.

## Shukrani

Utafiti huu uliungwa mkono kwa sehemu na Baraza la Utafiti wa Sayansi ya Asili na Uhandisi (NSERC) la Kanada. David Adelani anatambua ufadhili wa IVADO na Canada First Research Excellence Fund. Tunatambua matumizi ya zana za Gen AI kwa ukaguzi wa sarufi, na hakuna maudhui ya kisayansi yaliyozalishwa na zana hizo.

## Maelezo

* Kazi iliyofanyika wakati wa mazoezi ya kazi huko Mila

1 Msimbo unapatikana kwa umma kwenye https://github.com/LLMforLRL/FlagEmbedding-AfriE5.

2 Zulu haijajumuishwa katika uainishaji wa habari.

3 Tulitumia mfanano wa kosini wa upachikaji kwa enkoda ya mwanafunzi na logits za hoja na kifungu zilizounganishwa kwa kipangaji upya cha mwalimu.

4 Tunachambua athari ya viwango tofauti vya ubora kwenye ukubwa wa sampuli inayotokea katika Kiambatisho A.4.

5 https://github.com/FlagOpen/FlagEmbedding

6 Utafutaji wa Belebele uliongezwa kwenye AfriMTEB-Lite baada ya utafiti wa uondoaji vipengele kumalizwa; kwa hivyo, matokeo ya Belebele hayatajwa kwenye Jedwali 4.

## Marejeo

ExploreAI Academy and Joanne M. 2022. South african language identification. https://kaggle.com/competitions/south-african-language-identification. Kaggle.

David Ifeoluwa Adelani, Hannah Liu, Xiaoyu Shen, Nikita Vassilyev, Jesujoba O. Alabi, Yanke Mao, Haonan Gao, and Annie En-Shiun Lee. 2024. Sib-200: A simple, inclusive, and big evaluation dataset for topic classification in 200+ languages and dialects. Preprint, arXiv:2309.07445.

David Ifeoluwa Adelani, Marek Masiak, Israel Abebe Azime, Jesujoba Alabi, Atnafu Lambebo Tonja, and et. al. 2023. Masakhanews: News topic classification for african languages. Preprint, arXiv:2304.09972.

David Ifeoluwa Adelani, Jessica Ojo, Israel Abebe Azime, Jian Yun Zhuang, Jesujoba Oluwadara Alabi, Xuanli He, Millicent Ochieng, Sara Hooker, Andiswa Bukula, En-Shiun Annie Lee, Chiamaka Ijeoma Chukwuneke, Happy Buzaaba, Blessing Kudzaishe Sibanda, Godson Koffi Kalipe, Jonathan Mukiibi, Salomon Kabongo Kabenamualu, Foutse Yuehgoh, Mmasibidi Setaka, Lolwethu Ndolela, and 8 others. 2025. IrokoBench: A new benchmark for African languages in the age of large language models. In Proceedings of the 2025 Conference of the Nations of the Americas Chapter of the Association for Computational Linguistics: Human Language Technologies (Volume 1: Long Papers), pages 2732–2757, Albuquerque, New Mexico. Association for Computational Linguistics.

Jesujoba O Alabi, Michael A Hedderich, David Ifeoluwa Adelani, and Dietrich Klakow. 2025. Charting the landscape of african nlp: Mapping progress and shaping the road ahead. arXiv preprint arXiv:2505.21315.

Mikel Artetxe, Sebastian Ruder, and Dani Yogatama. 2020. On the cross-lingual transferability of monolingual representations. In Proceedings of the 58th Annual Meeting of the Association for Computational Linguistics, page 4623–4637. Association for Computational Linguistics.

Lucas Bandarkar, Davis Liang, Benjamin Muller, Mikel Artetxe, Satya Narayan Shukla, Donald Husa, Naman Goyal, Abhinandan Krishnan, Luke Zettlemoyer, and Madian Khabsa. 2024a. The belebele benchmark: a parallel reading comprehension dataset in 122 language variants. In Proceedings of the 62nd Annual Meeting of the Association for Computational Linguistics (Volume 1: Long Papers), pages 749–775, Bangkok, Thailand. Association for Computational Linguistics.

Lucas Bandarkar, Davis Liang, Benjamin Muller, Mikel Artetxe, Satya Narayan Shukla, Donald Husa, Naman Goyal, Abhinandan Krishnan, Luke Zettlemoyer, and Madian Khabsa. 2024b. The belebele benchmark: a parallel reading comprehension dataset in 122 language variants. In Proceedings of the 62nd Annual Meeting of the Association for Computational Linguistics (Volume 1: Long Papers), page 749–775. Association for Computational Linguistics.

Tadesse Destaw Belay, Israel Abebe Azime, Abinew Ali Ayele, Grigori Sidorov, Dietrich Klakow, Philip Slusallek, Olga Kolesnikova, and Seid Muhie Yimam. 2025. Evaluating the capabilities of large language models for multi-label emotion understanding. In Proceedings of the 31st International Conference on Computational Linguistics, pages 3523–3540, Abu Dhabi, UAE. Association for Computational Linguistics.

Samuel R. Bowman, Gabor Angeli, Christopher Potts, and Christopher D. Manning. 2015. A large annotated corpus for learning natural language inference. Preprint, arXiv:1508.05326.

Jianlv Chen, Shitao Xiao, Peitian Zhang, Kun Luo, Defu Lian, and Zheng Liu. 2024. Bge m3-embedding: Multi-lingual, multi-functionality, multi-granularity text embeddings through self-knowledge distillation. Preprint, arXiv:2402.03216.

Mathieu Ciancone, Imene Kerboua, Marion Schaeffer, and Wissam Siblini. 2024. Mteb-french: Resources for french sentence embedding evaluation and analysis. Preprint, arXiv:2405.20468.

Alexis Conneau, Kartikay Khandelwal, Naman Goyal, Vishrav Chaudhary, Guillaume Wenzek, Francisco Guzmán, Edouard Grave, Myle Ott, Luke Zettlemoyer, and Veselin Stoyanov. 2020. Unsupervised cross-lingual representation learning at scale. Preprint, arXiv:1911.02116.

Alexis Conneau, Guillaume Lample, Ruty Rinott, Adina Williams, Samuel R. Bowman, Holger Schwenk, and Veselin Stoyanov. 2018. Xnli: Evaluating cross-lingual sentence representations. Preprint, arXiv:1809.05053.

Kenneth Enevoldsen, Isaac Chung, Imene Kerboua, Márton Kardos, Ashwin Mathur, David Stap, Jay Gala, Wissam Siblini, Dominik Krzemiński, Genta Indra Winata, Saba Sturua, Saiteja Utpala, Mathieu Ciancone, Marion Schaeffer, Diganta Misra, Shreeya Dhakal, Jonathan Rystrøm, Roman Solomatin, Ömer Veysel Çağatan, and 63 others. 2025. MMTEB: Massive multilingual text embedding benchmark. In The Thirteenth International Conference on Learning Representations.

Christian Federmann, Tom Kocmi, and Ying Xin. 2022. NTREX-128 – news test references for MT evaluation of 128 languages. In Proceedings of the First Workshop on Scaling Up Multilingual Evaluation, pages 21–24, Online. Association for Computational Linguistics.

Fangxiaoyu Feng, Yinfei Yang, Daniel Cer, Naveen Arivazhagan, and Wei Wang. 2022. Language-agnostic bert sentence embedding. Preprint, arXiv:2007.01852.

Jack FitzGerald, Christopher Hench, Charith Peris, Scott Mackie, Kay Rottmann, Ana Sanchez, Aaron Nash, Liam Urbach, Vishesh Kakarala, Richa Singh, Swetha Ranganath, Laurie Crist, Misha Britan, Wouter Leeuwis, Gokhan Tur, and Prem Natarajan. 2023. MASSIVE: A 1M-example multilingual natural language understanding dataset with 51 typologically-diverse languages. In Proceedings of the 61st Annual Meeting of the Association for Computational Linguistics (Volume 1: Long Papers), pages 4277–4302, Toronto, Canada. Association for Computational Linguistics.

Tianyu Gao, Xingcheng Yao, and Danqi Chen. 2022. Simcse: Simple contrastive learning of sentence embeddings. Preprint, arXiv:2104.08821.

Naman Goyal, Cynthia Gao, Vishrav Chaudhary, Peng-Jen Chen, Guillaume Wenzek, Da Ju, Sanjana Krishnan, Marc'Aurelio Ranzato, Francisco Guzmán, and Angela Fan. 2022. The Flores-101 evaluation benchmark for low-resource and multilingual machine translation. Transactions of the Association for Computational Linguistics, 10:522–538.

Xinshuo Hu, Zifei Shan, Xinping Zhao, Zetian Sun, Zhenyu Liu, Dongfang Li, Shaolin Ye, Xinyuan Wei, Qian Chen, Baotian Hu, and 1 others. 2025. Kalm-embedding: Superior training data brings a stronger embedding model. arXiv preprint arXiv:2501.01028.

Amanda Kann. 2024. Massively multilingual token-based typology using the parallel Bible corpus. In Proceedings of the 2024 Joint International Conference on Computational Linguistics, Language Resources and Evaluation (LREC-COLING 2024), pages 11070–11079, Torino, Italia. ELRA and ICCL.

Junseong Kim, Seolhwa Lee, Jihoon Kwon, Sangmo Gu, Yejin Kim, Minkyung Cho, Jy yong Sohn, and Chanyeol Choi. 2024. Linq-embed-mistral:elevating text retrieval with improved gpt data through task-specific control and quality refinement. Linq AI Research Blog.

Jinhyuk Lee, Feiyang Chen, Sahil Dua, Daniel Cer, Madhuri Shanbhogue, Iftekhar Naim, Gustavo Hernández Ábrego, Zhe Li, Kaifeng Chen, Henrique Schechter Vera, Xiaoqi Ren, Shanfeng Zhang, Daniel Salz, Michael Boratko, Jay Han, Blair Chen, Shuo Huang, Vikram Rao, Paul Suganthan, and 28 others. 2025. Gemini embedding: Generalizable embeddings from gemini. Preprint, arXiv:2503.07891.

Senyu Li, Jiayi Wang, Felermino D. M. A. Ali, Colin Cherry, Daniel Deutsch, Eleftheria Briakou, Rui Sousa-Silva, Henrique Lopes Cardoso, Pontus Stenetorp, and David Ifeoluwa Adelani. 2025. Ssa-comet: Do llms outperform learned metrics in evaluating mt for under-resourced african languages? Preprint, arXiv:2506.04557.

Shengzhe Li, Masaya Ohagi, and Ryokan Ri. 2024. JMTEB: Japanese Massive Text Embedding Benchmark. https://huggingface.co/datasets/sbintuitions/JMTEB.

Zehan Li, Xin Zhang, Yanzhao Zhang, Dingkun Long, Pengjun Xie, and Meishan Zhang. 2023a. Towards general text embeddings with multi-stage contrastive learning. Preprint, arXiv:2308.03281.

Zehan Li, Xin Zhang, Yanzhao Zhang, Dingkun Long, Pengjun Xie, and Meishan Zhang. 2023b. Towards general text embeddings with multi-stage contrastive learning. arXiv preprint arXiv:2308.03281.

Andani Madodonga, Vukosi Marivate, and Matthew Adendorff. 2023. Izindaba-tindzaba: Machine learning news categorisation for long and short text for isizulu and siswati. Preprint, arXiv:2306.07426.

Marc Marone, Orion Weller, William Fleshman, Eugene Yang, Dawn Lawrie, and Benjamin Van Durme. 2025. mmbert: A modern multilingual encoder with annealed language learning. Preprint, arXiv:2509.06888.

Rui Meng, Ye Liu, Shafiq Rayhan Joty, Caiming Xiong, Yingbo Zhou, and Semih Yavuz. 2024. Sfrembedding-mistral:enhance text retrieval with transfer learning. Salesforce AI Research Blog.

Niklas Muennighoff, Hongjin Su, Liang Wang, Nan Yang, Furu Wei, Tao Yu, Amanpreet Singh, and Douwe Kiela. 2024. Generative representational instruction tuning. Preprint, arXiv:2402.09906.

Niklas Muennighoff, Nouamane Tazi, Loic Magne, and Nils Reimers. 2023. MTEB: Massive text embedding benchmark. In Proceedings of the 17th Conference of the European Chapter of the Association for Computational Linguistics, pages 2014–2037, Dubrovnik, Croatia. Association for Computational Linguistics.

Shamsuddeen Hassan Muhammad, Idris Abdulmumin, Abinew Ali Ayele, David Ifeoluwa Adelani, Ibrahim Said Ahmad, Saminu Mohammad Aliyu, Nelson Odhiambo Onyango, Lilian D. A. Wanzare, Samuel Rutunda, Lukman Jibril Aliyu, Esubalew Alemneh, Oumaima Hourrane, Hagos Tesfahun Gebremichael, Elyas Abdi Ismail, Meriem Beloucif, Ebrahim Chekol Jibril, Andiswa Bukula, Rooweither Mabuya, Salomey Osei, and 8 others. 2025a. Afrihate: A multilingual collection of hate speech and abusive language datasets for african languages. Preprint, arXiv:2501.08284.

Shamsuddeen Hassan Muhammad, Idris Abdulmumin, Abinew Ali Ayele, Nedjma Ousidhoum, David Ifeoluwa Adelani, Seid Muhie Yimam, Ibrahim Sa'id Ahmad, Meriem Beloucif, Saif M. Mohammad, Sebastian Ruder, Oumaima Hourrane, Pavel Brazdil, Felermino Dário Mário António Ali, Davis David, Salomey Osei, Bello Shehu Bello, Falalu Ibrahim, Tajuddeen Gwadabe, Samuel Rutunda, and 7 others. 2023. Afrisenti: A twitter sentiment analysis benchmark for african languages. Preprint, arXiv:2302.08956.

Shamsuddeen Hassan Muhammad, David Ifeoluwa Adelani, Sebastian Ruder, Ibrahim Said Ahmad, Idris Abdulmumin, Bello Shehu Bello, Monojit Choudhury, Chris Chinenye Emezue, Saheed Salahudeen Abdullahi, Anuoluwapo Aremu, Alipio Jeorge, and Pavel Brazdil. 2022. Naijasenti: A nigerian twitter sentiment corpus for multilingual sentiment analysis. Preprint, arXiv:2201.08277.

Shamsuddeen Hassan Muhammad, Nedjma Ousidhoum, Idris Abdulmumin, Jan Philip Wahle, Terry Ruas, Meriem Beloucif, Christine de Kock, Nirmal Surange, Daniela Teodorescu, Ibrahim Said Ahmad, David Ifeoluwa Adelani, Alham Fikri Aji, Felermino D. M. A. Ali, Ilseyar Alimova, Vladimir Araujo, Nikolay Babakov, Naomi Baes, Ana-Maria Bucur, Andiswa Bukula, and 29 others. 2025b. Brighter: Bridging the gap in human-annotated textual emotion recognition datasets for 28 languages. Preprint, arXiv:2502.11926.

Shamsuddeen Hassan Muhammad, Nedjma Ousidhoum, Idris Abdulmumin, Seid Muhie Yimam, Jan Philip Wahle, Terry Ruas, Meriem Beloucif, Christine De Kock, Tadesse Destaw Belay, Ibrahim Said Ahmad, Nirmal Surange, Daniela Teodorescu, David Ifeoluwa Adelani, Alham Fikri Aji, Felermino Ali, Vladimir Araujo, Abinew Ali Ayele, Oana Ignat, Alexander Panchenko, and 2 others. 2025c. Semeval-2025 task 11: Bridging the gap in text-based emotion detection. Preprint, arXiv:2503.07269.

Arvind Neelakantan, Tao Xu, Raul Puri, Alec Radford, Jesse Michael Han, Jerry Tworek, Qiming Yuan, Nikolas Tezak, Jong Wook Kim, Chris Hallacy, Johannes Heidecke, Pranav Shyam, Boris Power, Tyna Eloundou Nekoul, Girish Sastry, Gretchen Krueger, David Schnurr, Felipe Petroski Such, Kenny Hsu, and 6 others. 2022. Text and code embeddings by contrastive pre-training. Preprint, arXiv:2201.10005.

Rubungo Andre Niyongabo, Hong Qu, Julia Kreutzer, and Li Huang. 2020. Kinnews and kirnews: Benchmarking cross-lingual text classification for kinyarwanda and kirundi. Preprint, arXiv:2010.12174.

NLLB-Team, Marta R. Costa-jussà, James Cross, Onur Çelebi, Maha Elbayad, Kenneth Heafield, Kevin Heffernan, Elahe Kalbassi, Janice Lam, Daniel Licht, Jean Maillard, Anna Sun, Skyler Wang, Guillaume Wenzek, Al Youngblood, Bapi Akula, Loic Barrault, Gabriel Mejia Gonzalez, Prangthip Hansanti, and 20 others. 2022. No language left behind: Scaling human-centered machine translation. Preprint, arXiv:2207.04672.

Jessica Ojo, Odunayo Ogundepo, Akintunde Oladipo, Kelechi Ogueji, Jimmy Lin, Pontus Stenetorp, and David Ifeoluwa Adelani. 2025. Afrobench: How good are large language models on african languages? Preprint, arXiv:2311.07978.

Nedjma Ousidhoum, Shamsuddeen Hassan Muhammad, Mohamed Abdalla, Idris Abdulmumin, Ibrahim Said Ahmad, Sanchit Ahuja, Alham Fikri Aji, Vladimir Araujo, Abinew Ali Ayele, Pavan Baswani, Meriem Beloucif, Chris Biemann, Sofia Bourhim, Christine De Kock, Genet Shanko Dekebo, Oumaima Hourrane, Gopichand Kanumolu, Lokesh Madasu, Samuel Rutunda, and 8 others. 2024. Semrel2024: A collection of semantic textual relatedness datasets for 13 languages. Preprint, arXiv:2402.08638.

Loc Pham, Tung Luu, Thu Vo, Minh Nguyen, and Viet Hoang. 2025. Vn-mteb: Vietnamese massive text embedding benchmark. Preprint, arXiv:2507.21500.

Wuttikorn Ponwitayarat, Raymond Ng, Jann Railey Montalan, Thura Aung, Jian Gang Ngui, Yosephine Susanto, William Tjhi, Panuthep Tasawong, Erik Cambria, Ekapol Chuangsuwanich, Sarana Nutanong, and Peerat Limkonchotiwat. 2025. Seabed: Southeast asia embedding benchmark. Preprint, arXiv:2508.12243.

Rafał Poświata, Sławomir Dadas, and Michał Perełkiewicz. 2024. Pl-mteb: Polish massive text embedding benchmark. Preprint, arXiv:2405.10138.

Ricardo Rei, Craig Stewart, Ana C Farinha, and Alon Lavie. 2020. COMET: A neural framework for MT evaluation. In Proceedings of the 2020 Conference on Empirical Methods in Natural Language Processing (EMNLP), pages 2685–2702, Online. Association for Computational Linguistics.

Nils Reimers and Iryna Gurevych. 2019. Sentence-bert: Sentence embeddings using siamese bert-networks. Preprint, arXiv:1908.10084.

Iyanuoluwa Shode, David Ifeoluwa Adelani, Jing Peng, and Anna Feldman. 2023. Nollysenti: Leveraging transfer learning and machine translation for nigerian movie sentiment classification. Preprint, arXiv:2305.10971.

Artem Snegirev, Maria Tikhonova, Anna Maksimova, Alena Fenogenova, and Alexander Abramov. 2025. The russian-focused embedders' exploration: rumteb benchmark and russian embedding model design. Preprint, arXiv:2408.12503.

Ashish V. Thapliyal, Jordi Pont-Tuset, Xi Chen, and Radu Soricut. 2022. Crossmodal-3600: A massively multilingual multimodal evaluation dataset. Preprint, arXiv:2205.12522.

Jörg Tiedemann. 2020. The tatoeba translation challenge - realistic data sets for low resource and multilingual mt. Preprint, arXiv:2010.06354.

Henrique Schechter Vera, Sahil Dua, Biao Zhang, Daniel Salz, and et. al. 2025. Embeddinggemma: Powerful and lightweight text representations. Preprint, arXiv:2509.20354.

Liang Wang, Nan Yang, Xiaolong Huang, Binxing Jiao, Linjun Yang, Daxin Jiang, Rangan Majumder, and Furu Wei. 2024a. Text embeddings by weakly-supervised contrastive pre-training. Preprint, arXiv:2212.03533.

Liang Wang, Nan Yang, Xiaolong Huang, Linjun Yang, Rangan Majumder, and Furu Wei. 2024b. Improving text embeddings with large language models. Preprint, arXiv:2401.00368.

Liang Wang, Nan Yang, Xiaolong Huang, Linjun Yang, Rangan Majumder, and Furu Wei. 2024c. Multilingual e5 text embeddings: A technical report. Preprint, arXiv:2402.05672.

Benjamin Warner, Antoine Chaffin, Benjamin Clavié, Orion Weller, Oskar Hallström, Said Taghadouini, Alexis Gallagher, Raja Biswas, Faisal Ladhak, Tom Aarsen, Griffin Thomas Adams, Jeremy Howard, and Iacopo Poli. 2025. Smarter, better, faster, longer: A modern bidirectional encoder for fast, memory efficient, and long context finetuning and inference. In Proceedings of the 63rd Annual Meeting of the Association for Computational Linguistics (Volume 1: Long Papers), pages 2526–2547, Vienna, Austria. Association for Computational Linguistics.

Silvan Wehrli, Bert Arnrich, and Christopher Irrgang. 2024. German text embedding clustering benchmark. Preprint, arXiv:2401.02709.

Adina Williams, Nikita Nangia, and Samuel R. Bowman. 2018. A broad-coverage challenge corpus for sentence understanding through inference. Preprint, arXiv:1704.05426.

Shitao Xiao, Zheng Liu, Peitian Zhang, Niklas Muennighoff, Defu Lian, and Jian-Yun Nie. 2024. C-pack: Packed resources for general chinese embeddings. Preprint, arXiv:2309.07597.

Hao Yu, Jesujoba O. Alabi, Andiswa Bukula, Jian Yun Zhuang, En-Shiun Annie Lee, Tadesse Kebede Guge, Israel Abebe Azime, Happy Buzaaba, Blessing Kudzaishe Sibanda, Godson K. Kalipe, Jonathan Mukiibi, Salomon Kabongo Kabenamualu, Mmasibidi Setaka, Lolwethu Ndolela, Nkiruka Odu, Rooweither Mabuya, Shamsuddeen Hassan Muhammad, Salomey Osei, Sokhar Samb, and 3 others. 2025. Injongo: A multicultural intent detection and slot-filling dataset for 16 african languages. Preprint, arXiv:2502.09814.

Xinyu Zhang, Xueguang Ma, Peng Shi, and Jimmy Lin. 2021. Mr. tydi: A multi-lingual benchmark for dense retrieval. Preprint, arXiv:2108.08787.

Xinyu Zhang, Nandan Thakur, Odunayo Ogundepo, Ehsan Kamalloo, David Alfonso-Hermelo, Xiaoguang Li, Qun Liu, Mehdi Rezagholizadeh, and Jimmy Lin. 2023. Miracl: A multilingual retrieval dataset covering 18 diverse languages. Transactions of the Association for Computational Linguistics, 11:1114–1131.

Yanzhao Zhang, Mingxin Li, Dingkun Long, Xin Zhang, Huan Lin, Baosong Yang, Pengjun Xie, An Yang, Dayiheng Liu, Junyang Lin, Fei Huang, and Jingren Zhou. 2025. Qwen3 embedding: Advancing text embedding and reranking through foundation models. Preprint, arXiv:2506.05176.

Erfan Zinvandi, Morteza Alikhani, Mehran Sarmadi, Zahra Pourbahman, Sepehr Arvin, Reza Kazemi, and Arash Amini. 2025. Famteb: Massive text embedding benchmark in persian language. Preprint, arXiv:2502.11571.

## A Kiambatisho

## A.1 Aina za Kazi

AfriMTEB hufuata taksonomia ya MTEB na hugawanya kazi katika familia nane. Jedwali 1 linaorodhesha familia na seti za data zilizojumuishwa katika seti kamili.

Uchimbaji wa Bitext. Ikipewa seti mbili za sentensi kutoka lugha tofauti, kazi ni kutambua jozi za tafsiri. Upachikaji hutumika kuhesabu mifanano na kupata ulinganifu bora kwa kila sentensi.

Uainishaji wa Jozi. Kazi hii inahusisha jozi ya sentensi za kuingia na lebo ya uhusiano wa jozi au kategoria (k.m., uhusiano wa kimantiki dhidi ya mgongano). Utabiri hutegemea mfanano wa upachikaji.

Uainishaji. Uainishaji wa maandishi moja ambapo kila ingizo huainishwa kwa lebo moja kati ya makundi kadhaa (k.m., mada, hisia, lugha ya chuki, au kitambulisho cha lugha). Kiainishaji cha mstari hufunzwa juu ya upachikaji.

Uainishaji wa Lebo Nyingi. Maandishi yanaweza kupewa lebo nyingi kwa wakati mmoja (k.m., hisia). Kiainishaji cha lebo nyingi hutumika juu ya upachikaji ili kushughulikia makundi yanayopishana.

Upangaji makundi. Ikipewa mkusanyo wa maandishi, kazi ni kuyapanga katika makundi yanayolingana na makundi sahihi ya marejeleo. Upachikaji hupangwa katika makundi kwa kutumia algoriti kama vile k-means.

Ulinganifu wa Maandishi ya Semantiki. Kazi hii inapima kiwango cha ufanano wa semantiki kati ya jozi za sentensi, iwe ndani au kati ya lugha, kulingana na ufanano wa upachikaji.

Utafutaji. Kwa kuzingatia swali, kazi ni kupata nyaraka muhimu kutoka kwenye korasi kubwa. Hoja zote na nyaraka zinapachikwa, na alama za kufanana huamua mpangilio.

Upangaji upya. Kwa kuzingatia hoja na seti ya hati za wagombea, lengo ni kupanga wagombea kwa kufuata uhusiano kwa kutumia upachikaji. Kazi hii inazingatia ubora wa mpangilio wa kina.

## A.2 Maelezo ya Seti ya Data

## A.2.1 Seti za data za Uchimbaji wa Bitexti

Flores (Goyal et al., 2022). FLORES ni korasi ya lugha nyingi ya pamoja inayotumika sana ili kusaidia tathmini ya uhamisho kati ya lugha. Inajumuisha tafsiri zilizopangwa kwa sentensi katika idadi kubwa ya lugha, ikiwa ni pamoja na lugha nyingi za Afrika. Katika AfriMTEB, FLORES inachukuliwa kama kazi ya uchimbaji wa maandishi mawili: ikipewa sentensi katika lugha moja, mfano lazima utafute tafsiri yake sahihi kutoka kwa mkusanyiko wa sentensi za wagombea katika lugha nyingine kwa kutumia ulinganifu wa upachikaji. Kazi hii inatathmini uwezo wa upachikaji kuweka sawa maudhui yanayolingana kwa maana kati ya lugha.

NTREX (Federmann et al., 2022). NTREX ni seti ya data ya lugha nyingi inayotokana na maudhui yaliyotafsiriwa kwa kitaalamu, yakifunika seti pana ya lugha. Kama FLORES, imepangwa kama kazi ya uchimbaji wa bitext katika AfriMTEB, ambapo upachikaji hutumika kupata tafsiri zilizolinganishwa. NTREX inakamilisha FLORES kwa kutoa maeneo tofauti na sifa za tafsiri, kuruhusu tathmini ya uthabiti katika mitindo ya tafsiri.

BibleNLP (Kann, 2024). BibleNLP inajumuisha tafsiri za Biblia zilizopangwa kwa ayati katika lugha nyingi, ikiwa ni pamoja na lugha za Afrika zenye rasilimali chache. Ingawa eneo ni maandishi ya kidini, mpangilio mkali wa ayati hufanya iwe na faida kubwa kwa kutathmini usawazishaji wa semantiki kati ya lugha. Katika AfriMTEB, kazi ni kupata tafsiri sahihi ya ayati ikipewa ayati ya chanzo, ikichunguza kama upachikaji unashika maana kwa usawa kati ya lugha licha ya utambulisho maalum wa eneo.

NollySenti (Shode et al., 2023). NollySenti ilianza kama seti ya data ya uchambuzi wa hisia kwa lugha za Nigeria lakini pia inatumika tena katika AfriMTEB kama kazi ya uchimbaji ya mtindo wa bitext kwa kutumia maudhui yaliyolinganishwa au sambamba. Seti ya data hii inatathmini kama upachikaji uliofunzwa hasa kwa mfanano wa semantiki pia unaweza kupata tena maandishi yaliyolinganishwa kati ya lugha katika eneo lisilo rasmi zaidi, linaloendeshwa na mitandao ya kijamii.

Tatoeba (Tiedemann, 2020). Seti ya data ya Tatoeba ina tafsiri zilizolinganishwa kwa sentensi zilizotengenezwa na jamii ya washiriki na inafunika masafa pana ya lugha. Katika AfriMTEB, Tatoeba inatumika kwa uchimbaji wa bitext, ambapo mifumo lazima itambue jozi za tafsiri kulingana na mfanano wa upachikaji. Seti ya data hii ina kelele zaidi kuliko korasi zilizotayarishwa na wataalamu.

## A.2.2 Seti za data za uainishaji wa jo

XNLI (Conneau et al., 2018). XNLI ni kipimo cha makisio ya lugha asilia kati ya lugha kilichotokana na MultiNLI. Kila mfano unajumuisha jozi ya sentensi za kauli–dhana zilizowekewa lebo kama uhusiano wa kimantiki, mgongano, au hakuna hata moja. Katika AfriMTEB, XNLI inachukuliwa kama kazi ya uainishaji wa jozi, ambapo upachikaji wa sentensi mbili unachanganywa kutabiri lebo ya uhusiano, ukitathmini kama upachikaji unahifadhi uhusiano wa semantiki wa kina.

AfriXNLI (Adelani et al, 2025). AfriXNLI inapanua muundo wa XNLI kwa lugha nyingine za Kiafrika. Inafuata muundo huo huo wa kauli–dhana na nafasi ya lebo kama XNLI, lakini inalenga lugha ambazo zinakosekana kwa kiasi kikubwa kutoka kwenye viwango vya NLI vilivyopo. Seti ya data hii inaruhusu AfriMTEB kutathmini kama upachikaji wa lugha nyingi unaweza kutumia hoja za mtindo wa NLI kwa lugha za Afrika.

## A.2.3 Seti za data za uainishaji

SIB200Classification (Adelani et al., 2024). SIB200Classification inatokana na kipimo cha SIB-200 na kufafanua uainishaji wa mada kwa kutumia seti iliyopunguzwa ya makundi ya jumla. Kila hati inapewa lebo moja tu ya mada. Katika AfriMTEB, hutumika kutathmini uainishaji wa mada kwa jumla katika idadi kubwa ya lugha na usambazaji wa lebo ulio sawa.

SIB200_14Classes (Adelani et al., 2024). SIB200_14Classes ni toleo lenye maelezo zaidi la uainishaji wa mada kutoka SIB-200, ambapo maandishi huainishwa katika moja ya makundi kumi na nne ya mada. Seti ya data hii ni changamoto zaidi kutokana na nafasi kubwa ya lebo na mwingiliano wa semantiki kati ya mada. Inajumuishwa katika AfriMTEB ili kutathmini jinsi upachikaji unavyotenganisha makundi ya mada yanayohusiana karibu katika lugha mbalimbali.

MasakhaNEWS (Adelani et al., 2023). MasakhaNEWS ni kipimo cha uainishaji wa habari za Afrika ya lugha nyingi kinachofunika lugha kadhaa za Afrika. Kila makala ya habari imewekewa lebo ya mada kama vile siasa, michezo, au biashara. Katika AfriMTEB, inatumika kama seti ya data ya msingi ya uainishaji wa mada za habari na inaakisi maandishi halisi, maalum kwa eneo husika, yanayokutana katika vyombo vya habari vya Afrika.

TswanaNews, SiswatiNews (Madodonga et al., 2023), SwahiliNews, IsiZuluNews (Madodonga et al., 2023), KinNews (Niyongabo et al., 2020). Seti hizi za data ni vipimo vya uainishaji wa habari maalum kwa lugha kwa Setswana, SiSwati, Kiswahili, isiZulu, na Kinyarwanda mtawalia. Seti ya data kila moja inafuata muundo sawa kama MasakhaNEWS, na makala zilizowekewa lebo za mada. KinNews imejumuishwa hivi karibuni katika AfriMTEB ili kueneza ufunikaji wa uainishaji wa habari hadi Kinyarwanda, kuhakikisha uwakilishi wa kijiografia unaopanuka.

NaijaSenti (Muhammad et al., 2022). NaijaSenti ni seti ya data ya uchambuzi wa hisia kwa lugha za Nigeria, hasa ikilenga maandishi yasiyo rasmi na ya kijamii. Kila mfano umewekewa lebo ya mwelekeo wa hisia (k.m., chanya, hasi, isiyoegemea upande). Katika AfriMTEB, inatathmini kama upachikaji unashika maana ya hisia katika aina za lugha zisizo rasmi.

AfriSenti (Muhammad et al., 2023). AfriSenti ni seti ya data ya hisia za lugha nyingi za Kiafrika inayoshughulikia lugha na maeneo mengi. Ukilinganisha na NaijaSenti, inajumuisha upeo wa lugha unaopanuka zaidi na vyanzo vya maandishi vinavyotofautiana zaidi. Inatumika kutathmini utendaji wa uainishaji wa hisia kati ya lugha.

MultilingualSentiment (Muennighoff et al., 2023). Seti ya data hii ni kipimo cha jumla cha hisia ya lugha nyingi kilichojumuishwa ili kutoa ufikivu wa ziada zaidi ya seti za data maalum za Afrika. Hii inaruhusu kulinganisha kati ya utendaji wa lugha ya Kiafrika na mazingira ya hisia za lugha nyingi zilizochunguzwa kwa upana zaidi.

AfriHate (Muhammad et al., 2025a). AfriHate ni seti ya data ya uainishaji wa hotuba za chuki na lugha ya kuudhi iliyobuniwa hasa kwa lugha za Afrika. Kila maandishi yamewekewa lebo kulingana na kama yanajumuisha maudhui ya chuki au ya matusi. Ujumuishaji wake unashughulikia pengo katika viwango vya awali, ambapo lugha za Afrika zilikuwa zimeondolewa kwa kiasi kikubwa kutoka kwa tathmini ya hotuba za chuki.

LanguageClassification, SouthAfricanLangClassification (Academy na M, 2022), AfriSentiLangClassification (Muhammad et al., 2023). Seti hizi za data hutumika kwa utambuzi wa lugha (LID). Kazi ni kutabiri lugha ya maandishi yaliyotolewa. SouthAfricanLangClassification inalenga lugha za Afrika Kusini zinazohusiana kwa karibu, wakati AfriSentiLangClassification inatokana na data ya hisia na inapima LID chini ya hali za maandishi yasiyo rasmi.

MassiveIntent (Ousidhoum et al., 2024). MassiveIntent inatoka kwenye seti ya data MASSIVE na inaundwa na maneno mafupi ya watumiaji yaliyowekwa lebo za makundi ya nia (k.m., ombi, amri). Inatathmini kama upachikaji unasimba semantiki ya kiwango cha nia katika lugha mbalimbali.

InjongoIntent (Yu et al., 2025). InjongoIntent ni seti ya data ya uainishaji wa nia inayolenga lugha za Afrika. Inafanana na muundo wa MassiveIntent lakini inazingatia lugha zisizowakilishwa vya kutosha na nia zinazohusiana na mazingira ya ndani, ikitoa tathmini halisi zaidi kwa mifumo ya mazungumzo ya Afrika.

MassiveScenario (Ousidhoum et al., 2024). MassiveScenario ni sehemu nyingine ya seti ya data MASSIVE, ambapo maneno yameainishwa kwa hali au eneo (k.m., safari, fedha). Katika AfriMTEB, inachukuliwa kama kazi ya kawaida ya uainishaji wa lebo moja.

## A.2.4 Seti za data za uainishaji wa lebo nyingi

EmotionAnalysisPlus (Muhammad et al., 2025c). EmotionAnalysisPlus ni seti ya data ya uainishaji wa hisia za lebo nyingi ambapo kila maandishi yanaweza kuonyesha hisia nyingi kwa wakati mmoja (k.m., furaha, hasira, huzuni). Tofauti na uchambuzi wa hisia, kazi hii inahitaji kuiga hisia zinazopishana. Inajumuishwa katika AfriMTEB ili kutathmini uwezo wa utabiri wa lebo nyingi katika lugha za Afrika.

## A.2.5 Seti za data za Ufanano wa Kisemantiki wa Maandishi

SemRel24STS (Ousidhoum et al., 2024). SemRel24STS ni seti ya data ya mfanano wa semantiki wa sentensi ambapo jozi za sentensi zimewekewa alama za mfanano uliopimwa. Mifano inatathminiwa kwa kuhusianisha mfanano unaotegemea upachikaji na maamuzi ya binadamu. Seti hii ya data inajaribu unyeti wa semantiki wa kina badala ya maamuzi ya kimakundi.

## A.2.6 Seti za data za utafutaji

Belebele (Bandarkar et al., 2024b). Belebele ni kipimo cha utafutaji cha lugha nyingi kilichotokana na data ya uelewa wa kusoma. Kwa kuzingatia hoja (mara nyingi swali), kazi ni kutafuta kifungu chenye uhusiano zaidi kutoka kwenye seti ya wagombea. Inapima utendaji wa utafutaji kati ya lugha chini ya hali halisi za mtindo wa QA.

MIRACL na MIRACLRetrievalHardNegatives (Zhang et al., 2023). MIRACL ni kipimo cha utafutaji wa habari cha kiwango kikubwa cha lugha nyingi kinachofunika lugha nyingi. Maswali yanaoanishwa na mkusanyiko mkubwa wa nyaraka, na mifano lazima itafute vifungu muhimu. Toleo la Hard Negatives huongeza kazi kwa kutumia vifungu vigumu visivyo na umuhimu, na kufanya mpangilio kuwa mgumu zaidi na wa utofautishaji.

MrTidy (Zhang et al., 2021), XQuAD (Artetxe et al., 2020), XM3600T2I (Thapliyal et al., 2022). Seti hizi za data zinaeneza tathmini ya utafutaji hadi katika nyanja na hali tofauti. MrTidy na XQuAD zinazingatia utafutaji unaotegemea maandishi, wakati XM3600T2I inatathmini utafutaji wa maandishi hadi picha kati ya lugha. Pamoja, zinapanua tathmini ya utafutaji zaidi ya utafutaji wa kawaida wa hati.

## A.2.7 Seti za data za upangaji makundi

SIB200ClusteringFast (Adelani et al., 2024). Seti ya data hii inatokana na SIB-200 na inatathmini upangaji makundi ya mada. Maandishi lazima yapangwe katika makundi yanayolingana na lebo sahihi za marejeleo za mada, kwa kutumia tu mfanano wa upachikaji na algoriti za upangaji makundi kama vile k-means.

MasakhaNEWSClusteringP2P na MasakhaNEWSClusteringS2S (Adelani et al., 2023). Seti hizi za data zinaunda kazi za upangaji makundi kutoka kwa makala za MasakhaNEWS kwa kutumia itifaki tofauti za upangaji makundi. Seti hizi hupima iwapo upachikaji husababisha muundo wa mada wenye maana katika maandishi ya habari za Afrika.

## A.2.8 Seti za data za upangaji upya

MIRACLReranking (Zhang et al., 2023). MIRACLReranking ni kazi ya mpangilio wa kina iliyojengwa juu ya MIRACL. Kutokana na swali na seti ndogo ya vifungu wagombea, lengo ni kuvipanga upya kwa umuhimu. Kazi hii inazingatia mpangilio sahihi badala ya utafutaji wa jumla, ikichunguza nguvu ya kutofautisha ya upachikaji.

p16-02.png

Jedwali 5: Mipangilio muhimu ya mafunzo inayotumika katika uboreshaji.

## A.3 Maelezo ya Mifano ya Msingi

mmBERT-base (Marone et al., 2025) ni enkoda ya kisasa ya lugha nyingi iliyofundishwa kwenye tokeni zaidi ya 3T zinazofunika lugha >1,800, ikipanua ModernBERT (Warner et al., 2025) (enkoda ya haraka na muktadha mrefu) kwa mazingira ya lugha nyingi. Mpango wa mafunzo unaanzisha kujifunza lugha kwa mtindo wa mtaala uliolainishwa polepole, ufichaji kinyume, na usampulishaji unaotegemea jotoridi ili kusisitiza lugha zenye rasilimali chache huku ukiweka utendaji mzuri kwenye lugha zenye rasilimali nyingi. Matokeo yaliyoripotiwa yanaonyesha kwamba mmBERT-base inazidi enkoda za lugha nyingi zilizotangulia kama vile XLM-R kwenye vipimo vya kawaida vya NLU na utafutaji, ikikaribia ModernBERT ya Kiingereza pekee kwenye GLUE licha ya kuwa imefundishwa hasa kwenye data isiyo ya Kiingereza. Makisio yanafuata matumizi ya kawaida ya enkoda (kuchanganya wastani juu ya hali zilizofichwa za mwisho na usawazishaji wa L2).

KaLM-Embedding (Hu et al., 2025) ni familia ya upachikaji ya lugha nyingi inayowapa kipaumbele ubora wa data zoezi kuliko ukubwa wa jumla, ikichanganya (i) mifano ya sintetiki inayotegemea wahusika iliyotolewa kutoka kwa LLM, (ii) uchujaji wa usawa wa mpangilio, na (iii) uchanganyaji wa kazi nusu-sawa kwa ajili ya kujifunza kwa kulinganisha kwa ufanisi. Vituo vingi vya umma vya ukaguzi vya modeli vimejengwa kwenye mifumo msingi midogo ya Qwen2 (k.m., ∼0.5B) na matoleo yaliyorekebishwa kwa maagizo kwa ajili ya kazi za baadaye za kupata na kufanana kwa semantiki. Ripoti za kiufundi zinaelezea sasisho za v1.5/v2 zenye ubora wa data na mkakati wa mafunzo ulioboreshwa, na kutoa utendaji mzuri wa MTEB kwa ukubwa wao.

Qwen3-Embedding (0.6B / 4B / 8B) (Zhang et al., 2025) ni mfululizo uliobuniwa maalum wa enkoda za dense kwa ajili ya upachikaji wa maandishi na upangaji upya, unaotolewa kwa ukubwa wa 0.6B/4B/8B na dirisha la muktadho wa tokeni 32k pamoja na ufunikaji wa lugha zaidi ya 100. Mifumo hiyo inajua maagizo na inasaidia vipimo vya matokeo vinavyoweza kubadilika (kupitia kukata kiambishi awali kwa mtindo wa MRL), ikiwa na ukubwa wa kawaida wa juu wa upachikaji wa 1,024 (0.6B), 2,560 (4B), na 4,096 (8B); mifumo inayolingana ya upangaji upya inapatikana kwa kila ukubwa. Mafunzo hutumia LLM za Qwen3 zikiwa ni msingi na kama vifaa vya kuunda data katika nyanja na lugha mbalimbali, kuimarisha uthabiti kwa ajili ya kazi za utafutaji na kupanga upya. Makisio hutumia wastani wa mchanganyiko na usawazishaji wa L2; mifumo ya kawaida ya usambazaji huonyesha idadi ya vipimo vya matokeo inayoweza kuchaguliwa na mtumiaji kwa ajili ya uwiano wa kuhifadhi/ucheleweshaji.

BGE-M3 (Chen et al., 2024) ni modeli ya upachikaji yenye matumizi mengi inayounganisha uwezo tatu katika enkoda moja: Uwezo wa Kazi Nyingi (utafutaji mnene, wa vekta nyingi, na tawanyifu), Uwezo wa Lugha Nyingi (lugha 100+), na Uwezo wa Kiwango Tofauti (imara kutoka maswali mafupi hadi nyaraka ndefu, hadi takriban vipashio msingi 8,192). Mfumo wa mafunzo hutumia uchujaji wa maarifa binafsi katika utafutaji ili kulinganisha uwakilishi na kuwezesha utafutaji mseto bila kubadilisha mifumo. Inatumika sana kama msingi imara wa lugha nyingi kwa ajili ya utafutaji, upangaji makundi, na uainishaji.

E5-Large na mE5-Large-Die (Wang et al., 2024c) ni washiriki wa lugha za kilugha wa familia ya E5 waliojengwa katika familia ya XLM-RoBERTa - kubwa (Conneau et al., 2020), waliozoezwa kwa maagizo mawili ya msingi ambayo kwa mara ya kwanza hufanya kazi kwa uangalifu mdogo kwa ajili ya kufanya kazi zinazohusiana na mambo yanayohusiana na lugha mbalimbali. Zote mbili hutumia enkoda yenye tabaka 24 inayotengeneza vekta zenye vipimo 1,024 na hupata ufunikaji mpana (zaidi ya lugha 100) kutoka kwa msingi wa XLM-RoBERTa. Wakati wa makisio hufuata desturi za ingizo za E5 (k.m., ingizo za mtindo wa swali / kifungu), hutumia wastani wa mchanganyiko juu ya hali za siri za mwisho, na husawazisha matokeo kwa L2, yakitoa utendaji imara kwenye viwango vya utafutaji, mfanano wa semantiki, upangaji makundi, na uainishaji katika mazingira yote ya lugha moja na kati ya lugha.

gte-Qwen2-7B-instruct (Li et al., 2023b) ni mfumo wa General Text Embedding wenye vigezo 7B uliorekebishwa kwa maagizo, uliojengwa juu ya Qwen2-7B, na lengo lake ni kupata upachikaji bora wa lugha nyingi kwa dirisha la muktadha wa 32k. Wakati wa kutolewa, iliripoti alama bora katika sehemu za MTEB za Kiingereza/Kichina, ikionyesha mchanganyiko wa mafunzo unaochanganya malengo ya kulinganisha kwa mtindo wa maagizo na mifano hasi. Inatumika kama msingi imara wa modeli kubwa kwa utafutaji, upangaji upya, na mfanano wa semantiki.

GritLM-7B (Muennighoff et al., 2024) inaunganisha uzalishaji na upachikaji katika mfano mmoja kupitia Generative Representational Instruction Tuning (GRIT). Sehemu maalum ya ujenzi wa mfumo inaongeza njia za umakini za pande mbili ili msingi huo uweze kufanya kazi kama enkoda imara kwa upachikaji bila kupunguza utendaji wa uzalishaji (Muennighoff et al., 2024). Makala hii inaripoti matokeo ya MTEB ya kiwango cha SOTA kwa mifano ya wazi ya darasa la 7B sambamba na vigezo imara vya uzalishaji, ikionyesha kwamba mfano mmoja unaweza kuwa bora kwa aina zote mbili za kazi (Muennighoff et al., 2024).

Linq-Embed-Mistral (Kim et al., 2024) ni mfumo wa upachikaji uliobuniwa kulingana na Mistral-7B, ambao umetengenezwa kwa kutumia data iliyobuniwa kwa ajili ya kazi maalum, uchujaji, na uchimbaji wa mifano hasi migumu ili kuboresha ubora wa utafutaji. Ripoti ya kiufundi na hati ya kadi ya mfano zinaandika alama za juu za utafutaji wa MTEB wakati wa kutolewa (k.m., wastani wa ∼68.2 kwenye seti za data 56; alama ya utafutaji ∼60.2), zilizofikiwa kupitia mpangilio wa kazi za aina moja na mikakati ya uboreshaji wa kazi mchanganyiko. Mara nyingi hutumika kama msingi wa ushindani wa enkoda 7B kwa ajili ya utafutaji wa msongamano.

SFR-Embedding-Mistral (Meng et al., 2024) hutumia kuhamisha mafunzo juu ya E5-mistral-7b-instruct na Mistral-7B-v0.1, pamoja na mafunzo ya ziada ya kazi nyingi na usampulishaji wa mifano hasi ulioboreshwa uliolenga kazi za utafutaji. Nyaraka za umma zinautambulisha kama modeli ya upachikaji ya 7B yenye utendaji bora kwa ajili ya kazi za utafutaji, upangaji makundi, na uainishaji.

E5 Mistral 7B Instruct (Wang et al., 2024b) huanza mapishi ya urekebishaji wa maelekezo ya E5 kutoka Mistral-7B-v0.1, na kuzalisha enkoda ya 7B iliyobobea kwa upachikaji unaoelewa maelekezo. Kama vile matoleo mengine ya E5, makisio yanapata faida kutoka kwa maelekezo ya kazi pamoja na kiambishi awali cha "query:/passage:", na wastani wenye usawazishaji wa L2 hutumika kwa vekta za mwisho. Inatumika kama msingi wa ushindani na kama msingi wa kuhamisha mafunzo zaidi (k.m., SFR-Embedding-Mistral).

Gemini Embedding-001 (Lee et al., 2025) ni mfumo wa upachikaji wa maandishi ya lugha nyingi wa Google, unapatikana kupitia API ya Gemini na Vertex AI, na umefunzwa kwa kutumia Matryoshka Representation Learning (MRL) ili vipimo vya mwanzo vya vekta vibaki kuwa na faida katika vipimo vidogo. Matokeo ya chaguo-msingi ni vipimo 3,072, lakini API zinaruhusu kuweka idadi ya vipimo ya matokeo (k.m., 1,536 au 768) kwa upotevu mdogo wa ubora, na kuruhusu uwiano unaonyumbulika wa uhifadhi/ucheleweshaji. Mfano huo unasaidia lugha 100+ na umekuwa mshindani mkali katika MTEB ya lugha nyingi tangu toleo lake la awali.

## A.4 Takwimu za Kina za Ubora wa Tafsiri ya Mashine

Ili kutathmini ubora wa data ya tafsiri ya mashine iliyotumika katika AfriMTEB, tunategemea tathmini ya kiotomatiki kwa kutumia SSA-COMET (Li et al., 2025). SSA-COMET ni kipimo kilichotolewa hivi karibuni kilichojifunza kutoka kwa SSA-MTE, seti ya data ya tathmini iliyowekewa alama na binadamu kwa kiwango kikubwa inayofunika jozi 13 za lugha za Afrika na zaidi ya maamuzi 63,000 ya kiwango cha sentensi. Ukilinganisha na vipimo vya zamani vilivyolenga Afrika kama vile AfriCOMET, SSA-COMET inatoa uhusiano imara zaidi na alama za binadamu na uthabiti bora katika mazingira yenye rasilimali chache.

p18-01.png

Jedwali 6: Idadi ya jozi za tafsiri zilizohifadhiwa baada ya kuchuja kwa kutumia SSA-COMET kwa viwango vitatu. Viwango vya chini hutoa data zaidi, wakati viwango vikali huhifadhi mifano michache lakini yenye ubora wa juu.

Kutoka kwenye Jedwali 6, tunaona mvutano wazi kati ya ukubwa wa seti ya data na ubora wake. Kwenye kiwango kilicholegezwa cha 0.67, zaidi ya jozi za sentensi 430k zinabaki, kuhakikisha ufunikaji wa upana katika lugha zote tisa lengwa. Kuongeza kizingiti hadi 0.75 hupunguza mkusanyiko hadi takriban mifano 60k, ikileta usawa kati ya kuchuja kelele na kuhifadhi data zoezi ya kutosha. Kwenye kikomo kali zaidi cha 0.80, jozi 7.5k pekee zinabaki, ikionyesha kuwa tafsiri za ubora wa juu ni chache kiasi. Tofauti za kiwango cha lugha pia ni dhahiri: Kiswahili, Oromo, na Kinyarwanda mara kwa mara huchangia idadi kubwa zaidi ya jozi, huku Igbo na Amharic zikiona upungufu mkubwa zaidi chini ya uchujaji mkali, unaoonyesha tofauti katika ubora wa MT kati ya lugha.

p18-02.png

Jedwali 7: Idadi iliyosasishwa ya jozi za tafsiri zilizohifadhiwa baada ya kuchuja kwa kutumia SSA-COMET katika viwango vitatu.

## A.5 Matokeo ya kina ya AfriMTEB-Lite

Jedwali 11 linaonyesha matokeo kamili katika seti zote za data na lugha zote zilizotathminiwa katika AfriMTEB-Lite.

## A.6 Umuhimu wa Kitakwimu

Ili kupima uthabiti wa uboreshaji ulioonekana wa AfriE5 ikilinganishwa na mE5, tunafanya uchambuzi wa umuhimu wa bootstrap ya jozi kwenye AfriMTEB-Lite na AfriMTEB-Full.

Kwa AfriMTEB-Lite, tunachukulia kila lugha ndani ya kazi kama uchunguzi mmoja na kuhesabu tofauti za jozi ∆ = AfriE5 − mE5 kwa kila seli ya kazi–lugha. Kisha tunafanya sampuli 10,000 za bootstrap zilizounganishwa juu ya lugha na kuripoti (i) tofauti ya wastani ∆ (katika pointi halisi), (ii) vipindi vya kuaminika vya 95% vilivyopatikana kupitia njia ya asilimia, na (iii) viwango vya p vya upande mmoja kwa nadharia ya null H<sub>0</sub> : ∆ ≤ 0. Matokeo ya kina yameonyeshwa katika Jedwali 8.

Jedwali 8: Umuhimu wa Kitakwimu katika Kazi za AfriMTEB-Lite. Tofauti ya wastani ya utendaji ∆ = AfriE5 − mE5 (katika %), vipindi vya uhakika vya 95% (CI), na thamani za p za upande mmoja (H<sub>0</sub> : ∆ ≤ 0) zilizokadiriwa kupitia bootstrap iliyopigwa jozi kwenye lugha.

p19-01.png

Katika AfriMTEB-Lite, kazi 9 kati ya 12 zinaonyesha uboreshaji muhimu kitakwimu katika p < 0.05, na wastani wa makro na mikro ni muhimu kitakwimu. Ongezeko kubwa zaidi linatokea kwenye AfriXNLI, SIB-200 (madaraja 14), upangaji makundi wa SIB-200, AfriSenti, na utafutaji wa Belebele, huku uchimbaji wa bitext wa Flores ukionyesha kushuka kidogo.

Kwa AfriMTEB-Full, tunapanga seli za kazi–lugha katika makundi manane yanayotangazwa katika makala kuu (uchimbaji wa bitext, uainishaji, upangaji makundi, uainishaji wa lebo nyingi, uainishaji wa jozi, upangaji upya, utafutaji, na STS). Ndani ya kila kategoria tunakokotoa tena tofauti za jozi kwa kila seli na kutumia mchakato huo huo wa bootstrap ya jozi ya usampulishaji upya 10,000. Jedwali 9 linaripoti tofauti ya wastani, vipindi vya uhakika vya 95%, thamani za p za upande mmoja, na idadi ya seli kwa kila kundi.

AfriE5 inashinda mE5 kwa kiasi kikubwa katika nne kati ya makundi manane (uainishaji wa lebo nyingi, uainishaji wa jozi, upangaji upya, utafutaji), wakati uchimbaji wa bitext na STS zinaonyesha kushuka kidogo kusiko na umuhimu. Wastani wa jumla wa macro ni chanya kwa kiwango muhimu kitakwimu, wakati wastani wa micro sio hivyo, hasa kwa sababu kundi kubwa la uainishaji linaonyesha faida ndogo, zisizo na umuhimu.

Jedwali 9: Umuhimu wa Takwimu kwa Kategoria (AfriMTEB-Full). Tofauti ya wastani wa utendaji ∆ = AfriE5 − mE5 iliyotolewa wastani kwenye kazi/lugha zote ndani ya kila kategoria. Thamani za p zimekokotolewa kupitia bootstrap iliyopigwa jozi.

p19-02.png

## A.7 Mafunzo ya Mbegu Nasibu Nyingi

Ili kutathmini utulivu wa AfriE5 chini ya mpango wetu wa mafunzo ya GPU moja, tumefundisha pia matoleo matatu ya AfriE5 kwa kutumia mbegu za nasibu tofauti (42, 123, 456), tukibaki na vigezo vya juu vingine vyote na data visivyobadilika. Jedwali 10 linaripoti matokeo ya AfriMTEB-Lite kwa mE5, jaribio kuu la AfriE5 lililoripotiwa katika makala kuu, na majaribio matatu ya ziada ya mbegu.

Katika mbegu tatu za ziada, wastani wa jumla wa AfriMTEB-Lite unatofautiana tu kati ya 63.5 na 63.6 (dhidi ya 63.7 kwa utekelezaji mkuu wa AfriE5). Alama za kila kazi pia ni thabiti sana, na tofauti kwa kawaida zikiwa chini sana ya pointi moja kamili na hakuna mageuko ya kimfumo ya muundo wa utendaji ikilinganishwa na mE5. Hii inathibitisha kwamba mchakato wetu wa urekebishaji ni thabiti kuhusu uanzishaji wa nasibu na mpangilio wa data, hata chini ya bajeti ya hesabu ya wastani (A100 moja, epoch moja juu ya seti ya mafunzo iliyochujwa).

p20-01.png

Jedwali 10: Matokeo ya AfriMTEB-Lite. Utendaji wa wastani wa mifumo ya upachikaji katika lugha tisa za Afrika (AMH, GAZ, HAU, IBO, KIN, SWA, XHO, YOR, ZUL) kwenye kazi 12. Safu zinaelezea wastani wa kiwango cha kazi, na safu ya mwisho inatoa wastani wa makro usio na uzito kwenye kazi. Alama bora kwa kila safu zimeangaziwa kwa herufi nzito.

p21-01.png

Jedwali 11: Utendaji wa kazi na kwa lugha. Ulinganisho wa mifano iliyochaguliwa katika lugha zote za Afrika kwa kila kazi.
