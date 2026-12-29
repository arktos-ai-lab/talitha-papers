> Machine translation (sw) of "Multi-Hall-SA: A Cross-lingual Benchmark for Multi-Type Hallucination Detection in Low-Resource South African Languages" by Sello Ralethe, Jan Buys, https://aclanthology.org/2026.findings-eacl.330/, licensed Creative Commons Attribution 4.0 International (https://creativecommons.org/licenses/by/4.0/). Translation by Ernst van Gassen (Arktos AI Lab), made with open models (fix-deepseek-v4-pro, fix-qwen3.6-27b, glossary, madlad-7b, qwen3.6-27b); checked against the original by automated review, and sentences with errors were replaced by another open-model translation; not reviewed by a human; changes were made.

## Multi-Hall-SA: Kiwango cha Marejeleo Kati ya Lugha cha Kutambua Halusinesheni ya Aina Nyingi katika Lugha za Afrika Kusini Zisizo na Rasilimali Nyingi

Sello Ralethe, Jan Buys

**Taasisi**  
Sello Ralethe and Jan Buys  
Department of Computer Science, University of Cape Town, South Africa  
, 

## Muhtasari

Halusinesheni zilizozalishwa na Modeli Kubwa za Lugha (LLM) zinaleta changamoto kubwa kwa matumizi yake katika lugha zenye rasilimali chache. Tunawasilisha Multi-Hall-SA, kiwango cha kati ya lugha cha kutambua halusinesheni kinachojumuisha Kiingereza na lugha nne zenye rasilimali chache za Afrika Kusini: isiZulu, isiXhosa, Sepedi, na Sesotho. Kutokana na maandiko ya serikali, benchimaki hiki hugawa halusinesheni katika aina nne zinazolingana na taksonomia zilizoanzishwa za makosa ya ukweli: mabadiliko ya muda, makosa ya huluki, makosa ya nambari, na makosa ya eneo. Uthibitisho wa binadamu unaonyesha ubora na usawa wa kati ya lugha wa halusinesheni zetu zilizozalishwa kwa namna ya sanisi. Mbinu yetu ya kulinganisha lugha inaruhusu kulinganisha moja kwa moja utendaji kati ya lugha zenye rasilimali nyingi na lugha zenye rasilimali chache, na kuonyesha pengo kubwa katika uwezo wa kugundua. Tathmini katika modeli nne za hali ya juu inaonyesha kuwa zinagundua hadi 23.6% pungufu ya halusinesheni katika lugha za Afrika Kusini ikilinganishwa na Kiingereza. Kuongeza maarifa kunapunguza tofauti hii, ikipunguza pengo la utendaji kati ya lugha kwa wastani wa 59.4%. Mbali na kuanzisha rasilimali iliyothibitishwa kwa lugha za rasilimali za chini, Multi-Hall-SA hutoa muundo wa kutathmini na kuboresha uaminifu wa ukweli katika mipaka ya lugha, kuendeleza maendeleo ya AI ya pamoja na ya haki zaidi. Tunatoa seti ya data.

## 1 Utangulizi

Large Language Models (LLMs) zimebadili usindikaji wa lugha asilia, lakini mwelekeo wao wa kuzalisha hallucinations (habari za uongo au zisizo na msaada) unaleta changamoto kubwa, hasa kwa lugha zenye rasilimali ndogo (Maynez et al., 2020; Filippova, 2020; Zhou et al., 2021). Changamoto hii ni kali hasa kwa lugha za Afrika ambapo data zoezi na rasilimali za kompyuta zinazopungua huongeza marudio ya halusinesheni na kufanya jitihada za ugunduzi kuwa ngumu (Xu et al., 2023; Raunak et al., 2021). Katika nyanja muhimu kama afya, elimu, na mawasiliano ya umma, hatari hizi huongezeka, kwani habari potofu zinaweza kuwa na matokeo makubwa kwa jamii (Maynez et al., 2020; Falke et al., 2019).

Hii ni changamoto kwa lugha za Afrika Kusini ambazo, licha ya kuwahudumia mamilioni ya wazungumzaji na kuwa na hadhi rasmi, bado hazitumiki ipasavyo na teknolojia ya sasa ya NLP. Ili kukabiliana na pengo hili muhimu, tunawasilisha Multi-Hall-SA, kipimo cha kugundua hallucinations kwa lugha nyingi kilichotokana na vyanzo vya serikali katika lugha kuu nne za Afrika Kusini: isiZulu, isiXhosa, Sepedi, na Sesotho.

Multi-Hall-SA inahamia zaidi ya njia za kisasa za kutambua halusinesheni kupitia tasonomia inayojenga juu ya uainishaji uliopo wa halusinesheni za ukweli (Huang et al., 2025a), iliyoundwa hasa kwa ajili ya kutathmini uwezo wa kutambua kati ya lugha. Mfumo wetu hutambua na kuainisha aina nne tofauti za halusinesheni za ukweli: makosa yanayotegemea vitu, ya wakati, ya nambari, na yanayotegemea mahali. Aina hizi zinalingana na tasonomia za awali za halusinesheni za nje (Li et al., 2023) huku zikilenga makosa ya ukweli yanayothibitishwa ambayo yanaweza kutambuliwa kwa usawa katika lugha mbalimbali.

Kwa kutumia vyanzo bora vya serikali, tunahakikisha uaminifu wa kiwango huku tukidumisha ukufaa wa kitamaduni na wa lugha. Kipengele cha kipekee cha Multi-Hall-SA ni njia yake ya usawazishaji kati ya lugha, ambayo inaruhusu kulinganisha moja kwa moja utendaji wa modeli kati ya lugha zenye rasilimali nyingi (Kiingereza) na lugha zenye rasilimali chache. Muundo huu sambamba katika lugha mbalimbali hutoa ufahamu juu ya jinsi uwezo wa kutambua halusinesheni unavyotofautiana katika mipaka ya lugha, ukifunua tofauti za kimfumo ambazo zimebaki zimefichwa katika vigezo linganishi vya lugha moja.

Ili kuhakikisha ubora wa data, tulifanya uthibitishaji wa binadamu na wazungumzaji asilia, tukifikia upatanifu mkubwa kati ya wafafanuzi (wastani wa Cohen's κ = 0.83). Uthibitishaji huu unathibitisha usawazishaji wa semantiki wa ukweli katika lugha mbalimbali na utekelezaji sahihi wa aina za halusinesheni zilizokusudiwa, ukishughulikia pengo muhimu katika uundaji wa viwango vya majaribio vya sintetiki kwa lugha zenye rasilimali chache.

Kazi yetu inachangia katika utambuzi wa halusinesheni na usindikaji wa lugha zenye rasilimali chache kwa: (1) kutoa mfumo uliothibitishwa wa kuainisha na kutambua aina nyingi za halusinesheni zilizojengwa kwenye taksonomia zilizothibitishwa, (2) kuunda seti ya data sambamba iliyothibitishwa na binadamu kwa Kiingereza na lugha nne za Afrika Kusini, (3) kuweka mbinu ya kuzalisha halusinesheni zilizodhibitiwa zinazofaa kwa tathmini kati ya lugha pamoja na uhakika wa ubora, na (4) kuanzisha njia ya tathmini iliyoboreshwa na maarifa inayopunguza mapengo ya utendaji kati ya lugha huku ikikubali ukamilifu wake wa kinadharia kama kiwango cha juu cha mifumo ya utafutaji wa ulimwengu halisi.

Tathmini zetu za kina zinaonyesha pengo kubwa la utendaji kati ya lugha, ambapo mifumo inagundua hadi 23.6% chini ya halusinesheni katika lugha za Afrika Kusini ikilinganishwa na Kiingereza. Uongezaji wa maarifa unatokea kuwa mkakati muhimu wa kupunguza halusinesheni, ukipunguza pengo hili kwa wastani wa 59.4% katika lugha na mifumo yote. Matokeo haya yanaonyesha umuhimu wa kukuza mbinu maalum kwa lugha zenye rasilimali chache ili kuhakikisha ugunduzi wa halusinesheni unaaminika katika mazingira mbalimbali ya lugha.

## 2 Kazi Zinazohusiana

Maendeleo ya hivi karibuni katika uzalishaji wa asili wa lugha yameleta utambuzi wa halusinesheni mbele ya utafiti wa NLP. Tunachunguza mbinu za sasa za utambuzi wa halusinesheni, mikakati ya kupunguza, na vikwazo vyake katika mazingira ya rasilimali ndogo.

## 2.1 Mifumo ya Ugunduzi wa Halusinesheni

Njia za kutambua halusinesheni zimeendelea kutoka vigezo rahisi vya mwingiliano hadi mbinu za kisasa za neva (Pagnoni et al., 2021; Dhingra et al., 2019). Njia zinazotegemea marejeleo hutumia kulinganisha ukweli wa msingi kutambua kutolingana, mfano wake PARENT na PARENT-T (Dhingra et al., 2019; Wang et al., 2020b), ambazo hupima uaminifu kwa kupima ulinganifu na nyaraka za chanzo na marejeleo. Katika muhtasari, vipimo maalum kama vile FEQA (Durmus et al., 2020), QAGS (Wang et al., 2020a), na QuestEval (Scialom et al., 2021) hutumia mbinu za kuzalisha na kujibu maswali.

Njia zisizo na marejeleo zinatoa suluhisho wakati ukweli wa msingi haupatikani, kwa kutumia upimaji wa kutokuwa na uhakika (Huang et al., 2025b; Manakul et al., 2023) na vipimo vya ufanano wa ndani (Elaraby et al., 2023; Raj et al., 2022). Maendeleo ya hivi karibuni yanajumuisha mbinu za uthabiti wa ndani (Manakul et al., 2023), tathmini ya atomiki ya kina (Min et al., 2023), na viwango maalum vya kazi (Li et al., 2023).

Mifumo ya taksonomia imeibuka ili kuainisha aina za halusinesheni kwa utaratibu. Huang et al. (2025a) hutofautisha kati ya hallucinations za ndani (zinazopingana na kiingilio) na hallucinations za nje (haziwezi kuthibitishwa kutokana na kiingilio). Li et al. (2023) wameendelea kuainisha halusinesheni za ukweli katika viwango vya chini vinavyojumuisha makosa ya kitu, uhusiano, na makosa yanayopingana. Utaksonomia yetu inajenga juu ya uainishaji huu uliopo, ikilenga kwenye halusinesheni za ukweli za nje zinazoweza kuthibitishwa kwa usawa katika lugha mbalimbali.

Njia hizi, ingawa zinafaa kwa lugha zenye rasilimali nyingi, bado hazijathibitishwa kwa kiasi kikubwa katika mazingira yenye rasilimali chache. Kazi yetu inashughulikia pengo hili kwa kutoa kiwango maalum kilichobuniwa kwa tathmini kati ya lugha na aina za halusinesheni zilizodhibitiwa zinazolingana na taksonomia zilizothibitishwa.

## 2.2 Mikakati ya Kupunguza Athari na Maombi

Uwanja huo umetengeneza mikakati mbalimbali ya kupunguza halusinesheni katika matumizi ya NLP. Kwa ufupishaji dhahania, watafiti wamependekeza marekebisho ya usanifu (Aralikatte et al., 2021; Cao et al., 2018; Li et al., 2018) na mbinu za ujifunzaji linganuzi (Cao na Wang, 2021). Mbinu za baada ya usindikaji (Cao et al., 2020; Dong et al., 2020) zimeonyesha ufanisi, ingawa mahitaji yao ya hesabu hupunguza matumizi katika mazingira yenye rasilimali zilizozuiliwa.

Mifumo ya mazungumzo imefaidika kutoka kwa uegemezaji katika maarifa (Shuster et al., 2021) na uzalishaji uliodhibitiwa (Rashkin et al., 2021), wakati tafsiri ya mashine imechunguza uchujaji wa korasi (Raunak et al., 2021), tofauti iliyogawanywa (Briakou and Carpuat, 2021), na malengo maalum ya mafunzo (Wang and Sennrich, 2020). Mbinu hizi mara nyingi hutegemea data kubwa na rasilimali za hesabu, na hivyo kupunguza uwezekano wa kutumika katika mazingira ya rasilimali ndogo.

## 2.3 Changamoto katika mazingira yenye rasilimali chache

Makutano ya lugha zenye rasilimali chache na utambuzi wa halusinesheni huleta changamoto za kipekee ambazo bado hazijatatuliwa kwa kiasi kikubwa (Xu et al., 2023; Raunak et al., 2021). Vigezo vilivyopo vinalenga hasa lugha zenye rasilimali nyingi, na hivyo kutengeneza pengo katika uelewaji wa mifumo ya hallucinations katika mazingira yenye rasilimali chache. Tofauti hii ni dhahiri hasa kwa lugha za Kiafrika, ambapo rasilimali chache za NLP huongeza changamoto za utambuzi.

Kazi za awali zimejikita hasa kwenye ujalizaji data (Xu et al., 2023) na kuhamisha mafunzo kati ya lugha (Raunak et al., 2021) lakini hazina mfumo wa tathmini wa kimfumo wenye uhakika wa ubora. Viwango vya hivi karibuni vilivyopendekezwa vya kutambua halusinesheni kama vile HaluEval (Li et al., 2023), FactScore (Min et al., 2023), na SelfCheckGPT (Manakul et al., 2023) vinatoa uwezo bora wa tathmini lakini vinapuuza tathmini kati ya lugha, hasa kwa lugha zenye rasilimali chache. Zaidi ya hayo, viwango hivi kwa kawaida havina uthibitisho wa binadamu wakati vinapanuliwa kwa lugha mpya, pengo muhimu tunalolishughulikia kupitia protokoli yetu ya uthibitisho.

Multi-Hall-SA inashughulikia vikwazo hivi kwa kuanzisha mbinu maalumu kwa lugha za Afrika zenye rasilimali chache na uthibitishaji wa kina wa binadamu. Tofauti na mbinu za awali zinazohitaji data ya mafunzo ya kina (Feng et al., 2020; Zhou et al., 2021), mfumo wetu hufanya kazi kwa ufanisi ndani ya vikwazo vya chini vya rasilimali. Kwa kuzingatia isiZulu, isiXhosa, Sepedi, na Sesotho, tunachangia katika kukuza teknolojia za NLP zinazojumuisha zaidi huku tukianzisha taksonomia iliyothibitishwa inayoruhusu utambuzi sahihi wa aina za halusinesheni zinazoathirika zaidi kwa mapengo ya utendaji kati ya lugha.

## 3 Mbinu

## 3.1 Muhtasari wa Kigezo Linganishi

Tunawasilisha Multi-Hall-SA, kigezo kipya cha lugha nyingi kwa ajili ya utambuzi wa hallucinations katika lugha ya Kiingereza na lugha nne za Afrika Kusini: isiZulu, isiXhosa, Sepedi, na Sesotho. Linganishi hii inawezesha tathmini kali ya uwezo wa kutambua halusinesheni katika mazingira ya kati ya lugha yenye rasilimali chache kupitia vipengele viwili tofauti: (1) usawazishaji wa kati ya lugha, ambapo kila tukio la halusinesheni linapatikana sambamba katika jozi za lugha, na kuwezesha ulinganisho wa moja kwa moja kati ya lugha zenye rasilimali nyingi na lugha zenye rasilimali chache; na (2) aina iliyodhibitiwa ya halusinesheni katika makundi manne tofauti yaliyotegemea taksonomia zilizothibitishwa za makosa ya nje ya ukweli (makosa ya wakati, kitu, nambari, na mahali), na kuwezesha uchambuzi wa kina wa utendaji wa modeli.

Taksonomia yetu ya halusinesheni inalenga makosa ya ukweli yanayoweza kuthibitishwa ambayo kwa kawaida hutokea katika kazi za uchimbaji wa habari na uzalishaji. Aina hizi zinafanana na uainishaji uliopo wa halusinesheni za nje (Huang et al., 2025a) na aina za makosa ya ukweli zilizotambuliwa katika kazi za awali (Li et al., 2023), huku zikichaguliwa hasa kwa sababu ya uwezo wao wa kuthibitishwa kwa uwazi kati ya lugha. Mabadiliko ya muda hupima ufahamu wa mifano ya habari zinazohusiana na wakati, mabadiliko ya kikundi hupima maarifa ya mashirika na watu, marekebisho ya nambari hupima hoja za kiasi, na mabadiliko ya eneo huchunguza maarifa ya kijiografia. Taksonomia hii inatoa ufunikaji wa jumla wa aina za halusinesheni za ukweli huku ikihifadhi usawa kati ya lugha.

## 3.2 Vyanzo vya Data na Uchaguzi wa Mfano

Tunakusanya nyaraka sambamba kutoka kwenye tovuti ya huduma za serikali ya Afrika Kusini, ambayo inatoa taarifa kwenye maeneo mbalimbali ikiwa ni pamoja na huduma kwa ajili ya wakazi, mashirika, raia wa kigeni, na huduma za mtandaoni. Nyanja hizi zinajumuisha mada kutoka elimu na leseni za kuendesha gari hadi utaratibu wa biashara na mahitaji ya uraia, zikiwa na maudhui mbalimbali kwa kiwango chetu cha kurejelea. Ingawa ni maalum kwa eneo fulani, maandishi ya serikali hutoa faida kadhaa: uhakika wa usahihi wa ukweli, ubora wa tafsiri ya kitaalamu, umuhimu wa kitamaduni, na usawa wa asili kati ya lugha.

## 3.2.1 Sababu za Uchaguzi wa Modeli

Kwa uzalishaji wa kigezo linganishi, tulichagua Claude-3.7-Sonnet kwa kuzingatia vigezo kadhaa. Kwanza, tulihitaji uwezo mkubwa wa lugha nyingi katika lugha za Afrika Kusini. Pili, tulihitaji utendaji thabiti katika uchimbaji wa ukweli na uundaji wa halusinesheni iliyodhibitiwa. Tatu, mfumo ulihitaji kudumisha usawa wa semantiki kwenye jozi za lugha. Tulithibitisha uwezo huu kupitia majaribio ya awali kwenye toleo la isiZulu na Sepedi lililotafsiriwa kwa mikono la CommonsenseQA na OpenBookQA linalopatikana kutoka kwa Ralethe na Buys (2025), ambapo Claude-3.7-Sonnet ilifanikiwa kupata usahihi kamili (100%), na hivyo kuthibitisha ufaulu wake kwa ajili ya uundaji wa vigezo.

Kwa ajili ya tathmini, tulichagua modeli nne tofauti za programu huria zenye vigezo kutoka 8B hadi 12B: Gemma 3 (12B), Aya-101 (11B), T0++ (11B), na Llama 3.1 (8B). Uchaguzi huu unatoa utofauti katika miundo (decoder-only dhidi ya encoder-decoder), malengo ya mafunzo (ya kawaida dhidi ya yaliyopangwa kwa maagizo), na uzoefu wa mafunzo ya lugha nyingi. Kiwango cha vigezo kilichaguliwa kuwakilisha mifano inayopatikana kwa utafiti huku ikiwa kubwa ya kutosha kuwa na uwezo wa maana wa lugha nyingi. Tunakubali kuwa modeli kubwa za umiliki binafsi zinaweza kufikia utendaji bora, lakini tunalenga modeli zinazopatikana ambazo zinaweza kuzalishwa upya na jamii ya utafiti.

p04-01.png

Kielelezo 1: Usanifu wa uchakataji wa uzalishaji wa benchimaki ya Multi-Hall-SA

## 3.3 Mfumo wa Uzalishaji wa Viwango vya Kipimo

Mchakato wa uzalishaji wa benchimaki ya Multi-Hall-SA unajumuisha awamu mbili kuu: (1) uchimbaji wa ukweli uliosawazishwa na (2) uzalishaji wa halusinesheni uliodhibitiwa, kama ilivyoonyeshwa katika Kielelezo 1.

## 3.3.1 Utoaji wa Ukweli Uliolingana

Changamoto muhimu ya kiufundi ni kuhakikisha usawa wa semantiki kati ya ukweli katika lugha mbalimbali. Mbinu yetu inatumia usindikaji sambamba ili kutoa ukweli wenye maana sawa katika jozi za lugha kwa kuzingatia lugha zote mbili wakati wa uchimbaji. Mfumo huchakata maandishi ya Kiingereza na ya lugha lengwa kwa maagizo wazi ya kutambua taarifa zinazopatikana katika maandishi yote mawili.

Njia hii inahakikisha usawa wa semantiki kupitia njia tatu: (1) uthibitisho wa kati ya lugha wa wazi, ukitaka kwamba ukweli uliotolewa lazima uwepo katika lugha zote mbili; (2) usawa wa muundo, ukiweka idadi sawa ya ukweli katika lugha zote; na (3) uhifadhi wa sifa za lugha asilia bila makosa ya tafsiri. Mfumo unatoa jozi za ukweli zenye nambari, kila taarifa ya Kiingereza ikifuatiwa na sawa yake ya semantiki katika lugha lengwa. Violezo vya ingizo vilivyoelezwa kwa undani vinapatikana katika Kiambatisho B.

## 3.3.2 Uzalishaji wa Halusinesheni Uliodhibitiwa

Ili kuzalisha halusinesheni, tunatekeleza mkakati wa marekebisho iliyodhibitiwa ambao hubadilisha aina maalum za habari huku ukihifadhi muundo wa jumla wa taarifa. Kwa kila jozi ya ukweli, tunazalisha matoleo yenye halusinesheni yanayolingana na taksonomia yetu, na aina maalum zinazozalishwa zinategemea maudhui ya habari yanayopatikana katika kila taarifa ya chanzo:

1. Marekebisho ya wakati hubadilisha tarehe au vipindi vya wakati huku vikihifadhi uhusiano wa matukio (k.m., kubadilisha "ilianzishwa mwaka 2001" kuwa "ilianzishwa mwaka 1989")

2. Kubadilisha majina ya mashirika au watu kwa majina yasiyo sahihi (mfano, kubadilisha "Wizara ya Mambo ya Ndani" na "Wizara ya Maendeleo ya Jamii")

3. Marekebisho ya nambari hubadilisha kiasi au takwimu huku zikidumisha uwezekano (k.m., kubadilisha viwango vya michango kutoka 2% hadi 5%)

4. Ubadilishaji wa mahali hubadilisha marejeo ya kijiografia na mahali yasiyo sahihi ndani ya muktadho huo huo (k.m., kubadilisha kutoka "Pretoria" kwenda "Cape Town")

Jambo la maana ni kwamba, maingizo yetu huagiza waziwazi modeli kufanya marekebisho yanayofanana katika lugha zote mbili kuhakikisha upatano wa kati ya lugha wa halusinesheni. Si taarifa zote za ukweli zinazoelezea aina zote za habari; kwa mfano, taarifa kuhusu mifumo ya shirika inaweza kukosa marejeleo ya wakati na hivyo haiwezi kuzalisha halusinesheni ya wakati. Uzalishaji huu unaotegemea maudhui husababisha usambazaji usio sawa kati ya aina za halusinesheni, ambayo tunashughulikia kupitia sampuli ya usawa kwa ajili ya tathmini (angalia Sehemu 3.5). Mikakati ya udokezaji wa kina inatolewa katika Kiambatisho B.

## 3.4 Uthibitishaji wa Binadamu

Ili kuhakikisha ubora na usahihi wa kigezo linganishi chetu kilichotengenezwa kwa njia ya sanisi, tulifanya uthibitisho wa kina wa binadamu pamoja na wasemaji asilia katika lugha zote nne lengwa.

## 3.4.1 Itifaki ya Uthibitishaji

Kwa kila lugha, tulitumia wafafanuzi wawili wenye uwezo wa asili au karibu wa asili katika Kiingereza na lugha lengwa. Wafafanuzi walipewa maelekezo kuhusu aina za halusinesheni na vigezo vya tathmini, ikiwa ni pamoja na maelezo ya kina yenye mifano 5-10 kwa kila aina katika lugha zote mbili.

Itifaki ya tathmini ililazimisha wafafanuzi kufanya yafuatayo: (1) kuthibitisha usahihi wa ukweli wa taarifa asilia katika lugha zote mbili, wakishauriana na nyenzo za marejeleo wakati wa kutokuwa na uhakika; (2) kuhakikisha kuwa matoleo yenye halusinesheni yalikuwa na mabadiliko moja tu yanayolingana na aina iliyokusudiwa; (3) kutathmini uasilia wa lugha na kuaminika licha ya makosa; na (4) kutaja kesi za kutofautiana.

p05-01.png

Jedwali 1: Mifumo ya upatanifu wa wafafanuzi kwa uthibitishaji wa binadamu. "Wote Sahihi" inamaanisha kwamba wafafanuzi wote walifanya uainishaji wa jozi ya taarifa kuwa sahihi kwa ukweli na kulingana vizuri; "Wote Si Sahihi" inamaanisha kwamba wote waligundua makosa au kutolingana; "Kutokubaliana" inamaanisha uainishaji tofauti.

## 3.4.2 Matokeo ya Uthibitishaji

Kwa kila moja ya lugha hizo nne, wafafanuzi wawili kila mmoja walichanganua jozi 500 za taarifa (100 kwa kila moja ya aina nne za halusinesheni pamoja na taarifa 100 za awali), zikijumlika kuwa visa 4,000 vilivyochanganuliwa katika lugha zote. Jedwali 1 linaonyesha mifumo ya upatanifu kati ya wafafanuzi.

Matokeo ya uthibitishaji yanaonyesha upatanifu mkubwa kati ya wafafanuzi, na kappa ya Cohen ikiwa kati ya 0.79 (Sepedi) hadi 0.86 (isiZulu), na wastani wa 0.83 katika lugha zote. Asilimia kubwa ya uainishaji wa makubaliano (98.15% kwa ujumla) inathibitisha ubora wa kigezo linganishi. Tofauti za maoni zilitokea hasa kwenye mipaka ya makundi, hasa kwa ajili ya halusinesheni za huluki ambapo marekebisho yangeweza kuwa na matokeo ya wakati, au wakati wa kutofautisha idara za serikali zinazohusiana kwa ukaribu.

Uchambuzi wa uainishaji wa makubaliano unaonyesha kwamba asilimia 97.2 ya kauli za awali zilithibitishwa kuwa sahihi na wafafanuzi wote wawili, huku asilimia 2.8 zilizobaki zikiwa na utata mdogo badala ya makosa. Kati ya taarifa zilizo na halusinesheni, 94.8% ziliainishwa kwa usahihi kwa aina yao iliyokusudiwa, na muhimu zaidi, 96.3% ziliweka mabadiliko yanayofanana katika matoleo yote mawili ya Kiingereza na lugha lengwa. Upatanifu ulio chini kidogo kwa Sepedi (makubaliano ya 88.2%) unaonyesha tofauti kubwa zaidi za lahaja. Matokeo haya ya uthibitishaji yanathibitisha upatanifu wa semantiki wa njia yetu ya uzalishaji kati ya lugha na ufanisi wa mbinu yetu ya halusinesheni iliyodhibitiwa.

p05-02.png

Jedwali 2: Mifano ya halusinesheni kutoka kwenye benchimarki ya Multi-Hall-SA. Kila safu inaonyesha taarifa asilia kwa Kiingereza, toleo lake lenye halusinesheni, na taarifa inayolingana yenye halusinesheni katika moja ya lugha lengwa, ikionyesha asili ya sambamba ya uzalishaji wa halusinesheni.

## 3.5 Muundo wa Seti ya Data

Kila ingizo katika benchimarki ya Multi-Hall-SA lina fahirisi ya ukweli wa chanzo na kategoria ya halusinesheni, ikifuatiwa na toleo la asili na lenye halusinesheni kwa Kiingereza na lugha lengwa. Muundo huu unawezesha tathmini ya lugha moja na tathmini ya lugha mbalimbali katika maudhui yanayolingana kisemantik.

Jedwali 2 linatoa mifano ya aina za halusinesheni kutoka kwenye kiwango chetu cha marejeleo, likionyesha jinsi marekebisho yaliyodhibitiwa inavyohifadhi usawa kati ya lugha. Njia hii inahakikisha udhibiti wa aina za halusinesheni na usawa kati ya lugha, kwani kila halusinesheni inazalishwa kwa pamoja katika lugha.

## 3.5.1 Takwimu za Seti ya Data na Usambazaji

Wakati wa uzalishaji, kila taarifa ya ukweli ya chanzo inaweza kuzalisha hadi toleo nne za halusinesheni kulingana na maudhui yake. Hata hivyo, kwa sababu si maelezo yote ya ukweli yana aina zote za habari (k.m., maelezo kuhusu muundo wa shirika yanaweza kukosa takwimu za kihesabu), uzalishaji wa awali hutoa usambazaji usio sawa kati ya aina za hallucinations.

p06-01.png

Jedwali 3: Usambazaji wa taarifa katika seti ya data ya tathmini ya Multi-Hall-SA kwa lugha na aina ya halusinesheni. Usambazaji usio sawa kati ya aina za halusinesheni unaakisi upatikanaji wa aina tofauti za habari katika hati za serikali za chanzo. Halusinesheni za huluki na mahali ni za kawaida zaidi kwa sababu maandishi ya serikali mara nyingi hurejelea idara na maeneo, wakati maudhui ya nambari hutokea mara chache.

Kwa ajili ya tathmini, tulijenga seti ya data iliyosawazishwa kwa kuchagua sampuli kutoka kwenye hazina iliyotengenezwa. Seti ya data ya tathmini ya mwisho ina taarifa 3,500 kwa kila lugha, zilizopangwa kama ifuatavyo: taarifa 1,750 za ukweli (50%) na taarifa 1,750 za halusinesheni (50%). Taarifa za halusinesheni zimesambazwa katika aina nne kulingana na upatikanaji katika maudhui ya chanzo. Jedwali 3 linaonyesha usambazaji wa kina wa aina za halusinesheni kwa kila lugha.

Usambazaji unaonyesha asili ya nyaraka za huduma za serikali: marejeo ya taasisi (majina ya idara, vitengo vya shirika) na maeneo yaliyotajwa (ofisi, vituo vya huduma) huonekana mara kwa mara, wakati data maalum ya nambari (asilimia, kiasi) na marejeo ya muda (tarehe, muda wa mwisho) hutokea mara chache. Usambazaji huu unaoongozwa na maudhui huhakikisha kwamba kipimo kinaakisi mifumo halisi ya taarifa za kweli katika kikoa cha chanzo badala ya kategoria zilizosawazishwa kwa njia bandia.

## 4 Mpangilio wa Majaribio

Tunatathmini modeli nne za lugha juu ya ugunduzi wa halusinesheni katika Kiingereza na lugha nne za Afrika Kusini chini ya hali mbili: ugunduzi bila mifano na tathmini iliyoongezewa maarifa.

## 4.1 Mifumo na Masharti ya Tathmini

Tulichagua mifano minne tofauti kwa ajili ya tathmini: Gemma 3 (12B), Aya-101 (11B), Llama 3.1 (8B), na T0++ (11B, encoder-decoder inayotegemea T5). Uchaguzi huu unatoa utofauti wa kimuundo huku ukiweka uwezekano wa kurudishwa kwa matoleo kupitia ukubwa wa mifano inayopatikana.

Tathmini yetu hutumia hali mbili. Katika tathmini ya msingi ya zero-shot, modeli hupokea tu kauli ya kuainisha na utambuzi mdogo wa lugha, kuanzisha uwezo wa asili wa kugundua kati ya lugha. Katika hali ya maarifa-kuongezeka, mifano hutolewa na habari muhimu ya kweli iliyopatikana kutoka kwa msingi wa maarifa kabla ya kutathmini kila kauli. Tunatumia misingi ya maarifa ya kati ya lugha iliyotengenezwa na Ralethe na Buys (2025), ambayo hutoa utatu wa kisemantiki sambamba katika lugha za Kiingereza na Afrika Kusini zilizohamishwa kwa kutumia mbinu zao za LeNS-Align. Misingi hii ya maarifa, iliyotokana na ConceptNet na DBpedia, iliundwa mahsusi kwa ajili ya lugha za Afrika Kusini zenye rasilimali chache. Kwa kila taarifa, tunapata hadi utatu 5 unaohusika kwa kutumia mchakato wa upekuzi wa hatua mbili ulioelezewa katika Kiambatisho C. Hii inawakilisha hali bora ya kupata, ikitoa kikomo cha juu cha uboreshaji unaowezekana badala ya matarajio ya utendaji wa ulimwengu halisi.

## 4.2 Vipimo vya Tathmini na Mbinu za Uchambuzi

Tunatumia seti ya vipimo ili kutathmini utendaji wa ugunduzi wa halusinesheni kati ya lugha. Zaidi ya uainishaji kwa kila lugha, tunatumia pia idadi ya vipimo vya tofauti kati ya lugha.

Vipimo vya kawaida vya uainishaji: Usahihi, ushabaha, kumbuko tambuzi, na alama ya F1 hutoa tathmini ya msingi ya utendaji kwa kila modeli na lugha.

Kiwango cha halusinesheni zilizopotea: Asilimia ya halusinesheni halisi ambazo mfumo unazitambua kwa usahihi kwa Kiingereza lakini hushindwa kuzigundua kwa lugha lengwa.

Kiwango cha halusinesheni potofu: Asilimia ya taarifa za ukweli ambazo mfumo unazitambua kwa usahihi kwa Kiingereza lakini unazibaini vibaya kama halusinesheni katika lugha lengwa.

Kiwango cha jumla cha kutofautiana: uwiano wa kauli ambapo utabiri wa modeli unatofautiana kati ya Kiingereza na lugha lengwa kwa halusinesheni halisi au kauli ya ukweli.

p07-01.png

Jedwali 4: Ufanisi wa jumla wa kutambua halusinesheni kwenye mifano (wastani wa lugha zote). Vipimo vyote vimeripotiwa kama asilimia.

## 4.3 Utekelezaji

Tunatathmini taarifa 3,500 kwa kila lugha (50% za ukweli, 50% zenye halusinesheni zilizosambazwa katika aina nne kama ilivyoonyeshwa kwenye Jedwali 3) kwa kutumia uundaji usiobahatisha (jotoridi = 0.0) na matokeo ya uainishaji jozi. Mifumo huchakata taarifa kupitia ingizo la zero-shot ambalo linaunda kazi kama utambuzi wa makosa ya ukweli wa wataalamu. Maelezo ya utekelezaji na templet za ingizo zimetolewa katika Viambatisho E na D.

## 5 Matokeo

Tunachambua utendaji wa utambuzi wa hallucinations katika mifano, lugha, na hali, kwa kuzingatia tofauti za lugha na athari za kuongeza maarifa.

## 5.1 Utendaji wa Msingi na Mapengo ya Kati ya Lugha

Tathmini ya msingi inaonyesha tofauti kubwa kati ya mifano (Jedwali 4), Gemma 3 ikipata alama ya juu zaidi ya jumla ya F1 (76.91%). Modeli zote zinaonyesha ushabaha mkubwa kuliko kumbuko tambuzi, ikionyesha utambuzi wa kihifadhi ambao hupuuza halusinesheni badala ya kuashiria kauli za ukweli.

Uchambuzi wa kati ya lugha (Jedwali 5) unaonyesha kushuka kwa utendaji kwa njia thabiti katika lugha za Afrika Kusini. Tofauti hiyo inatoka kwenye pointi 8.54 za asilimia (isiXhosa) hadi pointi 16.06 (Sepedi), ikionyesha kwamba umbali wa lugha unaathiri uwezo wa kutambua. Tofauti hii inajitokeza kwa asimetria: modeli hukosa 21.67% ya halusinesheni wanazozitambua kwa usahihi katika Kiingereza, lakini kwa uongo hutoa alama ya 4.73% tu ya kauli za ukweli, na kuonyesha uwiano wa 4.6:1 unaounga mkono mashaka ya Kiingereza.

## 5.2 Athari ya Uongezaji wa Maarifa

Kuongezeka kwa maarifa kunaboresha utambuzi katika mifano yote na lugha (Jedwali 6), na faida isiyolingana kwa lugha za Afrika Kusini. Uboreshaji wa wastani unafikia pointi 13.45 za asilimia kwa lugha lengwa ikilinganishwa na pointi 5.62 kwa Kiingereza. Tofauti hii inaashiria kuwa ongezeko la maarifa linafidia mapengo ya maarifa ya kiparametri katika lugha zenye rasilimali chache, ingawa matokeo haya yanawakilisha kikomo cha juu chini ya hali bora za upataji.

Mwendo wa uboreshaji unalingana kinyume na utendaji wa msingi: modeli zenye uwezo wa awali dhaifu zinaonyesha faida kubwa zaidi kutoka kwa uongezaji. T0++, licha ya kuwa na utendaji wa msingi wa chini zaidi, hufikia usawa karibu na modeli zenye nguvu zaidi inapoongezewa maarifa, ikifikia 76.41% F1 kwa Sesotho ikilinganishwa na msingi wa Gemma 3 wa 73.21%. Mkutano huu unapendekeza kuwa upatikanaji wa maarifa wazi unaweza kushinda kwa sehemu vikwazo vya muundo katika uelewa wa lugha nyingi. Zaidi ya hayo, usawa wa uboreshaji katika lugha lengwa zinazotofautiana kiisimu huashiria kuwa uongezaji wa maarifa unashughulikia mapengo ya msingi ya uwakilishi badala ya upungufu maalum wa lugha.

Hasa, uongezaji hupunguza kwa kiasi kikubwa viwango vya halusinesheni zilizopotea: T0++ inashuka kutoka 24.04% hadi 4.97% (upungufu wa asilimia 79.3 wa kulinganisha), na Sepedi ikionyesha uboreshaji mkubwa zaidi (kutoka 29.82% hadi 5.73%). Kiwango cha 4.97% kilichobaki cha kupotea kinawakilisha kwa uwezekano mkubwa vikwazo vya ndani vya mfano ambavyo maarifa ya nje hayawezi kutatua, kama vile kushindwa kwa hoja za muundo au upendeleo wa lugha ulioingia kina. Kiwango hiki cha makosa kilichobaki pia kinaendana na uchunguzi wetu wa uthibitishaji wa binadamu, ambapo asilimia 94.8 ya taarifa zilizo na halusinesheni ziliainishwa kwa usahihi, ikionyesha kuwa sehemu fulani ya makosa yaliyobaki inaweza kuwakilisha utata wa asili katika data ya kiwango chenyewe badala ya tu vikwazo vya mfano. Hata chini ya hali bora kinadharia, hii inaonyesha uwezo wa njia zilizoboreshwa na upekuzi kwa lugha zenye rasilimali chache.

## 5.3 Utendaji kwa Aina ya Halusinesheni

Uchambuzi wa aina ya halusinesheni (Jedwali 7) unaonyesha mifumo inayolingana katika modeli zote. Halusinesheni za nambari zinagunduliwa kwa uaminifu zaidi, zikizidi aina nyingine kwa pointi 5-13 za asilimia, ikionyesha dhana za hesabu zinapita mipaka ya lugha. Makosa ya vitu huonekana kuwa changamoto kubwa zaidi, hasa kwa lugha lengwa ambapo pengo la ugunduzi linafikia pointi 15.85 za asilimia bila kuongezwa.

Hierarkia ya ugumu wa ugunduzi inabaki thabiti kati ya lugha lakini ikiwa na tofauti zilizozidishwa katika mazingira yenye rasilimali chache. Ingawa Kiingereza inaonyesha utendaji kazi usio na mabadiliko sana kati ya aina za halusinesheni (mkengeuko sanifu wa pointi 3.42 za asilimia kwa Gemma 3), lugha lengwa zinaonyesha tofauti kubwa zaidi (mkengeuko sanifu wa pointi 6.89 za asilimia), ikionyesha ubora usio sawa wa uwakilishi wa lugha nyingi kati ya makundi ya semantiki. Halusinesheni za wakati na mahali zinashikilia nafasi ya kati, ikiwa na mapengo kati ya lugha ya pointi 12.93 na 12.09 za asilimia mtawalia, ikionyesha kuwa hoja ya nafasi na wakati inahamishwa kwa kiwango cha wastani lakini inabaki ikiwa na muktadha wa kitamaduni na wa lugha. Kwa ajabu, uboreshaji wa kulinganisha kutoka kwa kuongeza maarifa unalingana kinyume na usahihi wa msingi wa ugunduzi: makosa ya huluki huboreshwa kwa pointi 19.91 za asilimia katika lugha lengwa wakati halusinesheni za nambari huboreshwa kwa pointi 6.38 tu, ikionyesha kuwa maarifa ya nje yanashughulikia kwa ufanisi zaidi maeneo yenye ushaka mkubwa wa mfumo.

p08-01.png

Jedwali 5: Alama za F1 za kutambua halusinesheni (%) kwa kila lugha pamoja na tofauti za wastani za utendaji kutoka kwa Kiingereza.

p08-02.png

Jedwali 6: Athari ya uongezaji wa maarifa kwenye alama za F1. Uongezaji wa maarifa unawakilisha upekuzi bora kinadharia.

p08-03.png

Jedwali 7: Alama za F1 (%) kwa aina ya halusinesheni kwa mifano inayowakilisha.

Uongezaji wa maarifa hutoa uboreshaji mkubwa zaidi kwa makosa ya huluki (ongezeko la pointi 19.91 za asilimia kwa lugha lengwa), ikionyesha kuwa halusinesheni hizi zinafaidika zaidi kutoka kwa uegemezaji wa ukweli ulio wazi. Kukaribiana kwa utendaji katika aina za halusinesheni chini ya ongezeko la maarifa (masafa yanapungua kutoka pointi 14.87 hadi 4.34 za asilimia) kunapendekeza kuwa njia zinazoongezewa maarifa zinaweza kusawazisha uwezo wa ugunduzi katika makundi ya semantiki. Muundo huu unalingana na matokeo ya uthibitisho wa binadamu, ambapo halusinesheni za huluki zilionyesha upatanifu wa chini zaidi kati ya wafafanuzi (κ = 0.74), ikionyesha utata wa asili ambao maarifa ya nje husaidia kutatua.

## 6 Mjadala

Matokeo yetu yanaonyesha tofauti za kimfumo katika uwezo wa kugundua hallucinations katika lugha mbalimbali, na athari kwa ajili ya kutumia mifano ya lugha katika mazingira ya lugha nyingi. Tofauti thabiti za utendaji kati ya Kiingereza na lugha za Afrika Kusini, zinazotoka kwenye pointi 9 hadi 16 za asilimia, zinaonyesha kwamba modeli za sasa za lugha nyingi zinadumisha upendeleo mkubwa licha ya madai ya uungaji mkono wa lugha pana.

Asili isiyo sawa ya tofauti za kati ya lugha inasababisha wasiwasi hasa. Mifano ina uwezekano mara 4.4 wa kushindwa kutambua halusinesheni katika lugha za Afrika Kusini kuliko kuzitambua vibaya, ikionyesha kuwa inatumia viwango tofauti vya shaka kati ya lugha. Mtindo huu huenda unaonyesha usambazaji wa data ya mafunzo, ambapo maudhui ya Kiingereza hupokea ukaguzi wa ukweli na uthibitishaji wa kina zaidi kuliko maudhui ya lugha ya chini ya rasilimali.

Uongezaji wa maarifa unajitokeza kama mkakati wenye nguvu wa kupunguza halusinesheni, kupunguza pengo kati ya lugha kwa wastani wa asilimia 59. Hata hivyo, tunatambua kuwa tathmini yetu inawakilisha hali yenye upekuzi karibu kamili. Matumizi halisi ya dunia yangekabiliwa na changamoto za ziada ikiwa ni pamoja na makosa ya utafutaji, msingi wa maarifa usiokamilika, na kutolingana kwa kikoa. Maboresho yaliyotazamwa (hasa kwa halusinesheni za huluki) yanapendekeza kwamba uzalishaji jalizi kwa upekuzi unapaswa kupewa kipaumbele kwa matumizi ya lugha yenye rasilimali chache, hata kwa mifumo isiyokamilika ya kutafuta.

Tofauti katika utendaji kulingana na aina ya halusinesheni inatoa ufahamu kuhusu asili ya mawakilishi ya lugha nyingi. Halusinesheni za nambari zinaonyesha mapengo madogo zaidi kati ya lugha, ikionyesha kwamba dhana za hesabu zimewakilishwa kwa usawa zaidi katika lugha mbalimbali. Kinyume chake, halusinesheni za huluki na eneo zinaonyesha tofauti kubwa, zikiakisi asili inayoegemea Kiingereza ya maarifa ya dunia katika modeli za sasa.

## 7 Hitimisho

Multi-Hall-SA inatoa kiwango cha kielelezo kilichothibitishwa kati ya lugha kwa ajili ya kutambua halusinesheni kinachojumuisha Kiingereza na lugha nne za Afrika Kusini. Kupitia uthibitishaji wa kina wa binadamu (wastani wa κ = 0.83), tunathibitisha ubora wa linganishi letu na kuonyesha mapengo makubwa ya uaminifu kati ya lugha, huku modeli zinagundua hadi 23.6% pungufu ya halusinesheni katika lugha za Afrika Kusini. Uwiano wa 4.6:1 wa halusinesheni zilizopotea dhidi ya zile zisizo sahihi unaonyesha upendeleo wa kimfumo unaoonyesha mashaka zaidi kwa Kiingereza.

Ongezeko la maarifa hupunguza mapengo ya utendaji kwa wastani wa 59.4%, ingawa hii inawakilisha kikomo cha juu chini ya hali bora za upataji. Halusinesheni zinazotegemea vitu zinaonyesha mapengo makubwa zaidi kati ya lugha na uwezo mkubwa wa uboreshaji, wakati halusinesheni za nambari zinabaki kuonekana zaidi kwa usawa katika lugha zote.

Matokeo haya yanasisitiza hitaji muhimu la mbinu zilizoimarishwa kwa upataji katika matumizi ya lugha yenye rasilimali chache na kuangazia hatari za kupeleka modeli zilizotathminiwa tu kwenye lugha yenye rasilimali nyingi. Kazi ya siku zijazo inapaswa kupanua ufikiaji hadi lugha zaidi za Afrika, kuchunguza mifumo ya halusinesheni inayotokea kwa asili, na kutengeneza mifumo ya kupata taarifa iliyoandaliwa kwa mazingira yenye rasilimali chache.

## Mapungufu

Ingawa Multi-Hall-SA inatoa michango mikubwa katika utambuzi wa halusinesheni kati ya lugha, vikwazo kadhaa vinapaswa kutambuliwa. Kigezo linganishi hiki kinajumuisha lugha nne za Afrika Kusini, zinazowakilisha sehemu tu ya utofauti wa lugha wa Afrika. Kuzingatia maeneo ya kiserikali huhakikisha usahihi wa ukweli lakini huenda haiwakilishi kwa ukamilifu mwelekeo wa hallucinations katika mazingira ya ubunifu, mazungumzo, au ya kiufundi.

Halusinesheni zetu zinatengenezwa kwa namna ya sintetiki kupitia marekebisho yaliyodhibitiwa badala ya kukusanywa kutoka kwa matokeo ya modeli yanayotokea kwa asili. Ingawa hii inawezesha udhibiti sahihi na usawazishaji kati ya lugha, inaonyesha maelewano ya asili: usumbufu wa sintetiki huenda usiweze kukamata usambazaji kamili wa makosa ya modeli yanayotokea kiasili, ambayo mara nyingi huonyesha utata, makosa yaliyochanganywa ambayo marekebisho ya aina moja hayawezi kurudia. Kwa hiyo, ingawa kigezo chetu cha linganishi kinapima kwa ufanisi uwezo wa ugunduzi kwa makundi yaliyofafanuliwa vizuri, utendaji kwenye halusinesheni zinazotokea kwa asili unaweza kutofautiana. Kazi ya baadaye inapaswa kukamilisha vigezo vilivyodhibitiwa kwa tathmini juu ya makosa yanayotokea kiasili.

Ingawa uthibitishaji wetu wa binadamu ulifikia matokeo mazuri (uainishaji sahihi wa 94.8%, usahihi wa ukweli wa 97.2%, na usawazishaji kati ya lugha wa 96.3%), unafunika sampuli badala ya seti ya data yote. Tathmini ya kuongeza maarifa inawakilisha utafutaji wa karibu-kamilifu; maombi ya ulimwengu halisi yangekabiliwa na makosa ya utafutaji na pengo la msingi wa maarifa, na kufanya matokeo yetu kuwa na kikomo cha juu. Tathmini yetu pia imepunguzwa kwa modeli zinazotoka kwenye vigezo 8B hadi 12B; mifumo ya utendaji inaweza kutofautiana kwa modeli kubwa zaidi au zile zilizozoezwa hasa kwa lugha za Afrika.

Licha ya vikwazo hivi, Multi-Hall-SA inatoa mfumo uliothibitishwa wa kutathmini utambuzi wa halusinesheni kati ya lugha wenye faida iliyothibitishwa katika modeli mbalimbali.

## Shukrani

Kazi hii inategemea utafiti uliowekwa msingi kwa sehemu na Mfuko wa Utafiti wa Kitaifa wa Afrika Kusini (Nambari ya Msaada: 129850). Sello Ralethe anaungwa mkono na Taasisi ya Hasso Plattner ya Uhandisi wa Kidigitali, kupitia Shule ya Utafiti ya HPI katika Chuo Kikuu cha Cape Town.

## Maelezo

1 https://github.com/sello-ralethe/multi_hall_sa

2 https://www.gov.za/services

## Marejeo

Rahul Aralikatte, Shashi Narayan, Joshua Maynez, Sascha Rothe, and Ryan T. McDonald. 2021. Focus attention: Promoting faithfulness and diversity in summarization. In Proceedings of the 59th Annual Meeting of the Association for Computational Linguistics and the 11th International Joint Conference on Natural Language Processing, ACL/IJCNLP 2021, (Volume 1: Long Papers), Virtual Event, August 1-6, 2021, pages 6078–6095. Association for Computational Linguistics.

Eleftheria Briakou and Marine Carpuat. 2021. Beyond noise: Mitigating the impact of fine-grained semantic divergences on neural machine translation. In Proceedings of the 59th Annual Meeting of the Association for Computational Linguistics and the 11th International Joint Conference on Natural Language Processing, ACL/IJCNLP 2021, (Volume 1: Long Papers), Virtual Event, August 1-6, 2021, pages 7236–7249. Association for Computational Linguistics.

Meng Cao, Yue Dong, Jiapeng Wu, and Jackie Chi Kit Cheung. 2020. Factual error correction for abstractive summarization models. In Proceedings of the 2020 Conference on Empirical Methods in Natural Language Processing, EMNLP 2020, Online, November 16-20, 2020, pages 6251–6258. Association for Computational Linguistics.

Shuyang Cao and Lu Wang. 2021. CLIFF: contrastive learning for improving faithfulness and factuality in abstractive summarization. In Proceedings of the 2021 Conference on Empirical Methods in Natural Language Processing, EMNLP 2021, Virtual Event / Punta Cana, Dominican Republic, 7-11 November, 2021, pages 6633–6649. Association for Computational Linguistics.

Ziqiang Cao, Furu Wei, Wenjie Li, and Sujian Li. 2018. Faithful to the original: Fact aware neural abstractive summarization. In Proceedings of the Thirty-Second AAAI Conference on Artificial Intelligence, (AAAI-18), the 30th innovative Applications of Artificial Intelligence (IAAI-18), and the 8th AAAI Symposium on Educational Advances in Artificial Intelligence (EAAI-18), New Orleans, Louisiana, USA, February 2-7, 2018, pages 4784–4791. AAAI Press.

Bhuwan Dhingra, Manaal Faruqui, Ankur P. Parikh, Ming-Wei Chang, Dipanjan Das, and William W. Cohen. 2019. Handling divergent reference texts when evaluating table-to-text generation. In Proceedings of the 57th Conference of the Association for Computational Linguistics, ACL 2019, Florence, Italy, July 28- August 2, 2019, Volume 1: Long Papers, pages 4884–4895. Association for Computational Linguistics.

Yue Dong, Shuohang Wang, Zhe Gan, Yu Cheng, Jackie Chi Kit Cheung, and Jingjing Liu. 2020. Multi-fact correction in abstractive text summarization. In Proceedings of the 2020 Conference on Empirical Methods in Natural Language Processing, EMNLP 2020, Online, November 16-20, 2020, pages 9320–9331. Association for Computational Linguistics.

Esin Durmus, He He, and Mona T. Diab. 2020. FEQA: A question answering evaluation framework for faithfulness assessment in abstractive summarization. In Proceedings of the 58th Annual Meeting of the Association for Computational Linguistics, ACL 2020,

Online, July 5-10, 2020, pages 5055–5070. Association for Computational Linguistics.

Mohamed Elaraby, Mengyin Lu, Jacob Dunn, Xueying Zhang, Yu Wang, and Shizhu Liu. 2023. Halo: Estimation and reduction of hallucinations in open-source weak large language models. CoRR, abs/2308.11764.

Tobias Falke, Leonardo F. R. Ribeiro, Prasetya Ajie Utama, Ido Dagan, and Iryna Gurevych. 2019. Ranking generated summaries by correctness: An interesting but challenging application for natural language inference. In Proceedings of the 57th Conference of the Association for Computational Linguistics, ACL 2019, Florence, Italy, July 28- August 2, 2019, Volume 1: Long Papers, pages 2214–2220. Association for Computational Linguistics.

Yang Feng, Wanying Xie, Shuhao Gu, Chenze Shao, Wen Zhang, Zhengxin Yang, and Dong Yu. 2020. Modeling fluency and faithfulness for diverse neural machine translation. In The Thirty-Fourth AAAI Conference on Artificial Intelligence, AAAI 2020, The Thirty-Second Innovative Applications of Artificial Intelligence Conference, IAAI 2020, The Tenth AAAI Symposium on Educational Advances in Artificial Intelligence, EAAI 2020, New York, NY, USA, February 7-12, 2020, pages 59–66. AAAI Press.

Katja Filippova. 2020. Controlled hallucinations: Learning to generate faithfully from noisy data. In Findings of the Association for Computational Linguistics: EMNLP 2020, Online Event, 16-20 November 2020, volume EMNLP 2020 of Findings of ACL, pages 864–870. Association for Computational Linguistics.

Lei Huang, Weijiang Yu, Weitao Ma, Weihong Zhong, Zhangyin Feng, Haotian Wang, Qianglong Chen, Weihua Peng, Xiaocheng Feng, Bing Qin, and Ting Liu. 2025a. A survey on hallucination in large language models: Principles, taxonomy, challenges, and open questions. ACM Trans. Inf. Syst., 43(2):42:1–42:55.

Yuheng Huang, Jiayang Song, Zhijie Wang, Shengming Zhao, Huaming Chen, Felix Juefei-Xu, and Lei Ma. 2025b. Look before you leap: An exploratory study of uncertainty analysis for large language models. IEEE Trans. Software Eng., 51(2):413–429.

Haoran Li, Junnan Zhu, Jiajun Zhang, and Chengqing Zong. 2018. Ensure the correctness of the summary: Incorporate entailment knowledge into abstractive sentence summarization. In Proceedings of the 27th International Conference on Computational Linguistics, COLING 2018, Santa Fe, New Mexico, USA, August 20-26, 2018, pages 1430–1441. Association for Computational Linguistics.

Junyi Li, Xiaoxue Cheng, Xin Zhao, Jian-Yun Nie, and Ji-Rong Wen. 2023. HaluEval: A large-scale hallucination evaluation benchmark for large language models. In Proceedings of the 2023 Conference on Empirical Methods in Natural Language Processing, pages 6449–6464, Singapore. Association for Computational Linguistics.

Potsawee Manakul, Adian Liusie, and Mark J. F. Gales. 2023. Selfcheckgpt: Zero-resource black-box hallucination detection for generative large language models. In Proceedings of the 2023 Conference on Empirical Methods in Natural Language Processing, EMNLP 2023, Singapore, December 6-10, 2023, pages 9004–9017. Association for Computational Linguistics.

Joshua Maynez, Shashi Narayan, Bernd Bohnet, and Ryan T. McDonald. 2020. On faithfulness and factuality in abstractive summarization. In Proceedings of the 58th Annual Meeting of the Association for Computational Linguistics, ACL 2020, Online, July 5-10, 2020, pages 1906–1919. Association for Computational Linguistics.

Sewon Min, Kalpesh Krishna, Xinxi Lyu, Mike Lewis, Wen-tau Yih, Pang Koh, Mohit Iyyer, Luke Zettlemoyer, and Hannaneh Hajishirzi. 2023. FActScore: Fine-grained atomic evaluation of factual precision in long form text generation. In Proceedings of the 2023 Conference on Empirical Methods in Natural Language Processing, pages 12076–12100, Singapore. Association for Computational Linguistics.

Artidoro Pagnoni, Vidhisha Balachandran, and Yulia Tsvetkov. 2021. Understanding factuality in abstractive summarization with FRANK: A benchmark for factuality metrics. In Proceedings of the 2021 Conference of the North American Chapter of the Association for Computational Linguistics: Human Language Technologies, NAACL-HLT 2021, Online, June 6-11, 2021, pages 4812–4829. Association for Computational Linguistics.

Harsh Raj, Domenic Rosati, and Subhabrata Majumdar. 2022. Measuring reliability of large language models through semantic consistency. CoRR, abs/2211.05853.

Sello Ralethe and Jan Buys. 2025. Cross-lingual knowledge projection and knowledge enhancement for zero-shot question answering in low-resource languages. In Proceedings of the 31st International Conference on Computational Linguistics, pages 10111–10124, Abu Dhabi, UAE. Association for Computational Linguistics.

Hannah Rashkin, David Reitter, Gaurav Singh Tomar, and Dipanjan Das. 2021. Increasing faithfulness in knowledge-grounded dialogue with controllable features. In Proceedings of the 59th Annual Meeting of the Association for Computational Linguistics and the 11th International Joint Conference on Natural Language Processing, ACL/IJCNLP 2021, (Volume 1: Long Papers), Virtual Event, August 1-6, 2021, pages 704–718. Association for Computational Linguistics.

Vikas Raunak, Arul Menezes, and Marcin Junczys-Dowmunt. 2021. The curious case of hallucinations in neural machine translation. In Proceedings of the 2021 Conference of the North American Chapter of the Association for Computational Linguistics: Human Language Technologies, NAACL-HLT 2021, Online, June 6-11, 2021, pages 1172–1183. Association for Computational Linguistics.

Thomas Scialom, Paul-Alexis Dray, Sylvain Lamprier, Benjamin Piwowarski, Jacopo Staiano, Alex Wang, and Patrick Gallinari. 2021. Questeval: Summarization asks for fact-based evaluation. In Proceedings of the 2021 Conference on Empirical Methods in Natural Language Processing, EMNLP 2021, Virtual Event / Punta Cana, Dominican Republic, 7-11 November, 2021, pages 6594–6604. Association for Computational Linguistics.

Kurt Shuster, Spencer Poff, Moya Chen, Douwe Kiela, and Jason Weston. 2021. Retrieval augmentation reduces hallucination in conversation. In Findings of the Association for Computational Linguistics: EMNLP 2021, Virtual Event / Punta Cana, Dominican Republic, 16-20 November, 2021, pages 3784–3803. Association for Computational Linguistics.

Alex Wang, Kyunghyun Cho, and Mike Lewis. 2020a. Asking and answering questions to evaluate the factual consistency of summaries. In Proceedings of the 58th Annual Meeting of the Association for Computational Linguistics, ACL 2020, Online, July 5-10, 2020, pages 5008–5020. Association for Computational Linguistics.

Chaojun Wang and Rico Sennrich. 2020. On exposure bias, hallucination and domain shift in neural machine translation. In Proceedings of the 58th Annual Meeting of the Association for Computational Linguistics, ACL 2020, Online, July 5-10, 2020, pages 3544–3552. Association for Computational Linguistics.

Zhenyi Wang, Xiaoyang Wang, Bang An, Dong Yu, and Changyou Chen. 2020b. Towards faithful neural table-to-text generation with content-matching constraints. In Proceedings of the 58th Annual Meeting of the Association for Computational Linguistics, ACL 2020, Online, July 5-10, 2020, pages 1072–1086. Association for Computational Linguistics.

Weijia Xu, Sweta Agrawal, Eleftheria Briakou, Marianna J. Martindale, and Marine Carpuat. 2023. Understanding and detecting hallucinations in neural machine translation via model introspection. Trans. Assoc. Comput. Linguistics, 11:546–564.

Chunting Zhou, Graham Neubig, Jiatao Gu, Mona T. Diab, Francisco Guzmán, Luke Zettlemoyer, and Marjan Ghazvininejad. 2021. Detecting hallucinated content in conditional neural sequence generation. In Findings of the Association for Computational Linguistics: ACL/IJCNLP 2021, Online Event, August 1-6, 2021, volume ACL/IJCNLP 2021 of Findings of ACL, pages 1393–1404. Association for Computational Linguistics.

## A Uchaguzi na Uthibitisho wa Mfano

Tumefanya majaribio ya awali ili kuhakikisha kwamba mifano ya msingi ina uwezo wa kutosha katika lugha za Afrika Kusini. Tulijaribu Claude-3.7-Sonnet na GPT-4o kwenye toleo la isiZulu na Sepedi ambalo lilipitishwa kwa kutafsiri kwa mikono kutoka CommonsenseQA na OpenBookQA ambalo lilipatikana kutoka Ralethe na Buys (2025). Modeli zote mbili zilipata utendaji kamili (usahihi wa 100%) katika lugha zote mbili, zikithibitisha kufaa kwake kwa uzalishaji wa linganishi. Kulingana na usawa katika uwezo wa kuzalisha kati ya lugha, tulichagua Claude-3.7-Sonnet kwa ajili ya mchakato wa uundaji wa viwango vya kurejelea.

Ili kuhakikisha mifumo ilikuwa ikichakata kwa kweli maudhui katika lugha hizo badala ya kutegemea uelewa wa maagizo ya Kiingereza, maagizo yote yalitolewa pekee katika lugha lengwa.

## B Maagizo ya Uzalishaji wa Linganishi

## B.1 Utoaji wa Ukweli Uliolingana

Mchakato wa kutolea ukweli sambamba ulitumia ingizo zilizobuniwa kwa uangalifu ambazo zilihakikisha usawa wa semantiki kati ya lugha:

p12-patch02.png

## B.2 Uzalishaji wa Halusinesheni Iliyodhibitiwa

Kwa ajili ya uzalishaji wa halusinesheni, tulitekeleza ingizo zilizopangwa ili kuhakikisha mabadiliko yanayofanana katika lugha zote:

p12-patch01.png

p12-patch03.png

## C Muundo wa Msingi wa Maarifa na Upekuzi

Misingi ya maarifa iliyotumika kwa tathmini iliyoongezewa maarifa iliundwa kama utatu wa semantiki katika lugha nyingi, iliyotokana na Ralethe na Buys (2025). Grafu ya maarifa ina takriban utatu 127,000 kwa Kiingereza na kati ya utatu 72,000-98,000 katika lugha lengwa. Uchambuzi wa ufunikaji ulionyesha kwamba takriban asilimia 88 ya huluki zilizotajwa katika taarifa za kigezo linganishi zilikuwa na kumbukumbu zinazolingana katika grafu ya maarifa.

Kwa ajili ya upatikaji, tulitekeleza mchakato wa hatua mbili: (1) kutambua huluki muhimu katika taarifa, (2) kupata utatu unaozungumzia huluki hizi, na (3) kupanua ili kujumuisha utatu unaohusiana kupitia huluki zinazoshirikiwa. Njia hii inatoa muktadha unaohusika huku ikikubali kuwa inawakilisha hali ya upatikaji iliyobobea.

## C.1 Mifano ya Utatu wa Maarifa

Jedwali 8 linatoa mifano ya tripleti za maarifa zilizotumika wakati wa tathmini, na kuonyesha uwakilishi sambamba katika Kiingereza na lugha lengwa.

p13-01.png

Jedwali 8: Mifano ya tripleti za maarifa kutoka kwenye msingi wa maarifa kati ya lugha unaonyesha uwakilishi wa semantiki sambamba.

## C.2 Mfano wa Ingizo Lililoboreshwa na Maarifa

Inayofuata inaonyesha mfano kamili wa ingizo la uainishaji lililoongezewa maarifa:

p13-patch01.png

## C.3 Uchambuzi wa Ufunikaji wa Maarifa

Tulifanya uchanganuzi wa kina wa ufunikaji, tukilinganisha huluki na mahusiano katika taarifa za kigezo linganishi na zile zinazopatikana katika grafu ya maarifa. Matokeo yameonyeshwa katika Jedwali 9.

p14-01.png

Jedwali 9: Ufunikaji wa grafu ya maarifa kwa lugha na aina ya huluki

## D Maelezo ya Ingizo ya Tathmini

## D.1 Maingizo ya Tathmini ya Zero-shot

p13-02.png

p13-patch02.png

## D.2 Maingizo ya Tathmini Yaliyoboreshwa na Maarifa

p13-patch03.png

## E Maelezo ya Utekelezaji

Tathmini zote zilifanyika kwa kutumia vigezo vifuatavyo:

Vituo vya API: Mifano yote ilifikiwa kupitia Vertex AI

Vigezo vya uzalishaji: jotoridi=0.0, TopP=1.0, MaxTokens=10

Ushughulikiaji wa makosa: Mantiki ya kujaribu tena ya kusubiri kunakoongezeka kwa kipeo (majaribio tena hadi 5)

Uchakataji sambamba: michakato 8 sambamba

Uthibitishaji wa majibu: Uthibitishaji wa muundo kiotomatiki

Uwezekano wa kurudia: Mbegu za nasibu zilizobainishwa (42)

## F Matokeo ya ziada

## F.1 Uchambuzi wa Mwelekeo wa Tofauti Kati ya Lugha

Jedwali 11 linatoa uchambuzi wa kina wa tofauti za kati ya lugha kwa mwelekeo, likionyesha uwiano wa taarifa ambapo modeli zilifanya utabiri tofauti kati ya Kiingereza na lugha lengwa.

Data inaonyesha kutofautiana kwa nguvu katika mwelekeo wa tofauti. Matukio ambapo mifano iliorodhesha kauli kama hallucinations katika lugha ya lengo lakini kama ukweli katika Kiingereza (E = F, T = H) yalikuwa nadra (4.7% kwa wastani), wakati hali ya kinyume (E = H, T = F) ilikuwa ya kawaida zaidi (14.6% kwa wastani). Kutolingana huku kunapendekeza kuwa modeli zina mashaka makubwa zaidi kwa Kiingereza, huenda zinaakisi usambazaji wa data zao za mafunzo.

## F.2 Utendaji kwa Ukubwa wa Mfano

Tulichambua uhusiano kati ya ukubwa wa mfano na utendaji wa kutambua halusinesheni kati ya lugha:

Matokeo yanaashiria kuwa muundo wa mfano na lengo la mafunzo huathiri usawa kati ya lugha zaidi ya idadi ya vigezo tu.

## F.3 Uchambuzi wa Makosa

Tulifanya uchambuzi wa kina wa makosa kwenye sampuli za nasibu za kushindwa kugundua (Jedwali 12):

Katika lugha lengwa, kutofautiana kwa muktadha wa kitamaduni na kuchanganyikiwa kwa vitu vinawakilisha sehemu kubwa ya makosa, wakati utata wa wakati ni wa kawaida zaidi katika makosa ya Kiingereza.

p15-01.png

Jedwali 10: Ufanisi wa kutambua halusinesheni kwa ukubwa wa mfano (alama za F1)

p15-02.png

Jedwali 11: Uchambuzi wa mwelekeo wa kutofautiana kwa lugha (tathmini ya msingi)

p15-03.png

Jedwali 12: Usambazaji wa aina za makosa katika kushindwa kutambua halusinesheni
