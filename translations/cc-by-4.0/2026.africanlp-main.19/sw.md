> Machine translation (sw) of "Full Fine-Tuning vs. Parameter-Efficient Adaptation for Low-Resource African ASR: A Controlled Study with Whisper-Small" by Sukairaj Hafiz Imam, Muhammad Yahuza Bello, Hadiza Ali Umar, Tadesse Destaw Belay, Idris Abdulmumin, Seid Muhie Yimam, Shamsuddeen Hassan Muhammad, https://aclanthology.org/2026.africanlp-main.19/, licensed Creative Commons Attribution 4.0 International (https://creativecommons.org/licenses/by/4.0/). Translation by Ernst van Gassen (Arktos AI Lab), made with open models (fix-deepseek-v4-pro, glossary, madlad-7b, opus-mt, qwen3.6-27b); checked against the original by automated review, and sentences with errors were replaced by another open-model translation; not reviewed by a human; changes were made.

## Uboreshaji Kamili dhidi ya Urekebishaji Bora wa Vigezo kwa ASR ya Kiafrika yenye Rasilimali Chache: Utafiti Uliodhibitiwa kwa kutumia Whisper-Small

Sukairaj Hafiz Imam, Muhammad Yahuza Bello, Hadiza Ali Umar, Tadesse Destaw Belay, Idris Abdulmumin, Seid Muhie Yimam, Shamsuddeen Hassan Muhammad

**Taasisi**  
Sukairaj Hafiz Imam1,2, Muhammad Yahuza Bello1, Hadiza Ali Umar1,  
Tadesse Destaw Belay3, Idris Abdulmumin4, Seid Muhie Yimam5,  
Shamsuddeen Hassan Muhammad1,6  
1Bayero University Kano, 2Northwest University Kano, 3Instituto Politécnico Nacional,  
4University of Pretoria,5 University of Hamburg,6 Imperial College London  
Correspondence: 

## Muhtasari

Utambuzi wa usemi (ASR) kwa lugha za Kiafrika zenye rasilimali chache (LRLs) mara nyingi hukwamishwa na uhaba wa data iliyo na lebo na gharama kubwa za kurekebisha mifumo mikubwa ya msingi. Utafiti huu unatathmini kama uboreshaji wenye ufanisi wa vigezo (PEFT) unaweza kutumika kama mbadala wa vitendo kwa uboreshaji kamili (FFT) kwa ajili ya kurekebisha Whisper-Small kwa kutumia data chache za usemi zilizo na lebo na uwezo mdogo wa kikokotoo. Tulitumia sehemu ya masaa 10 ya NaijaVoices inayohusu lugha za Hausa, Yorùbá, na Igbo, na tukalinganisha FFT na mikakati kadhaa ya PEFT chini ya itifaki ya tathmini iliyowekwa. DoRA inafikia wastani-jumla wa WER wa 22.0%, ikikaribiana sana na 22.1% iliyofikiwa na FFT huku ikisasisha vigezo milioni 4 tu badala ya milioni 240, na tofauti hii inabaki ndani ya mabadiliko ya matokeo kati ya marudio ya mafunzo yanayotumia mbegu nasibu. Yorùbá daima hutoa kiwango cha chini cha makosa ya neno, huku Igbo ikibaki kuwa changamoto kubwa zaidi, ikionyesha kuwa PEFT inaweza kutoa usahihi wa karibu na FFT na mahitaji ya mafunzo na kuhifadhi ya chini kwa ASR ya Afrika yenye rasilimali ndogo.

## 1 Utangulizi

ASR ya Afrika imeendelea kwa kasi, ikiongozwa na mifumo mikubwa ya msingi ya kujifunza yenyewe na ya lugha nyingi kama wav2vec 2.0, HuBERT, MMS, na Whisper (Imam et al., 2025). Ingawa miundo hii hufikia utendaji imara kwa lugha nyingi zenye rasilimali nyingi (Yang et al., 2025; Palivela et al., 2025), usahihi wa utambuzi kwa LRL za Kiafrika mara nyingi unabaki chini, jambo linaloonekana kwa viwango vya juu vya makosa ya maneno na uhaba wa tathmini sanifu.

Maendeleo ya hivi karibuni katika ASR ya Afrika yamechochewa na mafunzo ya awali ya lugha nyingi, ugeuzaji uliolengwa, na utoaji wa korasi za sauti zenye utofauti zaidi kama vile AfriSpeech-200 iliyotengenezwa na Afonja et al. (2024), ÌròyìnSpeech iliyotengenezwa na Ogunremi et al. (2024), na NaijaVoices iliyotengenezwa na Emezue et al. (2025). Hata hivyo, kurekebisha mifano mikubwa ya kisimbuzi-kifumbuzi bado ni changamoto kivitendo kutokana na gharama ya kikokotozi ya FFT na utata wa kiisimu wa lugha nyingi za Afrika, ikiwemo toni, diakritiki, na ubadilishaji msimbo wa mara kwa mara.

PEFT hushughulikia kikwazo hiki kwa kugandisha muundo msingi na kusasisha tu idadi ndogo ya vigezo vipya vya adapta vilivyoanzishwa, badala ya modeli nzima (Ali et al., 2025). Mbinu kama vile LoRA (Kwok et al., 2024), DoRA (Joseph na Baby, 2024), AdaLoRA (Kwok et al., 2024), na IA3 (Wang et al., 2024) zimeonyesha kwamba urekebishaji mwepesi unaweza kukaribia utendaji wa FFT huku ukihitaji vigezo vichache sana vinavyoweza kufundishwa. Licha ya kuongezeka kwa hamu, tabia zao linganishi kwa ASR ya lugha nyingi za Kiafrika chini ya usimamizi wenye ukomo mkubwa wa rasilimali bado haijachunguzwa.

Katika kazi hii, tunatathmini kama PEFT inaweza kwa ufanisi kurekebisha Whisper-Small kwa lugha za Hausa, Yoruba, na Igbo katika hali ya rasilimali chache sana. Kwa kutumia NaijaVoices, tunatengeneza seti ndogo ya masaa 10 (takriban masaa 3.3 kwa kila lugha), tunatumia utaratibu wa kawaida wa usindikaji wa sauti na maandishi, na tunafundisha seti ya mikakati iliyodhibitiwa ya ubadilishaji (FFT na PEFT). Ili kuwezesha ulinganishaji wa haki kati ya vibadala vya mbinu za PEFT, tunadhibiti cheo cha adapta kuwa r = 32 na kipengele cha kuzidisha kuwa α = 64, na tunasawazisha uboreshaji na usimbuaji katika mikondo yote ya utekelezaji. Tunaripoti WER kwa kila lugha na WER ya wastani wa makro kwenye data ya majaribio iliyowekwa pembeni, tukisisitiza usawa kati ya usahihi na idadi ya vigezo wakati wa kurekebisha modeli kubwa za ASR katika mazingira ya lugha za Afrika yenye vikwazo vya rasilimali za kikokotoo na data.

Makala hii inachangia kwa njia tatu: (i) Kwanza, tunawasilisha mpangilio uliodhibitiwa wa kurekebisha Whisper-Small kwenye NaijaVoices kwa kutumia masaa 10 tu ya usemi ulionakiliwa. (ii) kulinganisha FFT dhidi ya mbinu za kawaida za PEFT katika lugha za Hausa, Yorùbá, na Igbo, na (iii) kuchambua tofauti kati ya usahihi wa kutambua na idadi ya vigezo vinavyoweza kufundishwa ili kuonyesha wakati PEFT ni mbadala wa vitendo kwa FFT kwa ASR za Afrika zenye rasilimali chache.

## 2 Kazi Zinazohusiana

Maendeleo ya hivi karibuni katika ASR ya Kiafrika yameungwa mkono na maendeleo ya kimbinu na pia kutolewa kwa korasi za usemi zenye utofauti zaidi. Seti za data zinazojulikana ni pamoja na AfriSpeech-200, korasi ya saa 200 ya Kiingereza yenye lafudhi za Kiafrika inayofunika lafudhi 120 (Afonja et al., 2024), pamoja na rasilimali maalum za lugha kama vile ÌròyìnSpeech, korasi ya saa 42 ya Kiyorùbá inayojumuisha habari na usemi wa ubunifu (Ogunremi et al., 2024), na NaijaVoices, seti kubwa ya data ya usemi ya Nigeria yenye lafudhi tofauti na mazingira ya kurekodi (Emezue et al., 2025). Kwa pamoja, juhudi hizi zinaangazia dhima kuu ya ukubwa wa seti ya data, upeo wa lugha, na ubora wa unukuzi katika kubainisha ufanisi wa miundo ya ASR iliyofunzwa awali kwa lugha za Afrika.

Pamoja na upanuzi wa seti ya data, uboreshaji umesababishwa na kujifunza kwa kujitegemea (SSL) na mikakati ya mafunzo ya lugha nyingi. Mdhaffar et al. (2024) walilinganisha visimbuzi kadhaa vya SSL kwa ASR na uelewa wa lugha ya kusema kwenye lahaja ya Tunisia, wakiripoti WER ya chini zaidi kati ya mifano iliyotathminiwa kwa kutumia w2v-BERT 2.0. Vile vile, Abdou Mohamed et al. (2024) walichunguza ASR ya lugha nyingi katika lugha nyingi za Afrika kwa kulinganisha mafunzo ya pamoja, mafunzo yanayotegemea lugha yenye utambuzi wa lugha, na ugawaji wa tokeni usiotegemea lugha, wakionyesha kuwa mafunzo ya lugha nyingi na usimamizi makini wa diakritiki yanaweza kuboresha utambuzi wa maandishi ya toni. Uboreshaji unasalia kuwa muhimu hasa katika mazingira nyeti kwa kikoa na mabadiliko ya msimbo. Kwa mfano, Babatunde et al. (2025) walitengeneza mfumo wa ASR wa mchanganyiko wa msimbo wa Kiyorùbá-Kiingereza kwa kuboresha mifano ya lugha moja na ya lugha nyingi, huku Chevtchenko et al. (2025) wakiboresha Wav2Vec 2.0, HuBERT, na Whisper kwa ajili ya tathmini ya usomaji wa watoto wa Kixhosa.

Licha ya maendeleo haya, kazi nyingi za awali katika ASR za Afrika bado zinategemea FFT, ambayo inasasisha vigezo vyote vya mfano, kwa kuongeza mahitaji ya kumbukumbu ya mafunzo na kuzalisha uzito wa mfano uliohifadhiwa ambao kwa kawaida huhitaji upatikanaji wa GPU za kisasa. Gharama hizi huwa na vikwazo zaidi wakati kuna kiasi kidogo tu cha usemi ulionakiliwa, kama ilivyo katika seti za data kama vile NaijaVoices. PEFT inatoa mbadala wa kivitendo kwa kugandisha backbone na kufunza tu moduli nyepesi maalum za kazi, ikipunguza idadi ya vigezo vinavyoweza kufunzwa na ukubwa wa uzito wa modeli uliohifadhiwa huku ikisaidia mafunzo ya kurudiarudia chini ya ukomo wa rasilimali za kikokotoo (Kwok et al., 2024; Wang et al., 2024; Joseph and Baby, 2024).

## 3 Mbinu

Kielelezo cha 1 kinafupisha mkondo wa uchakataji wa majaribio ulioundwa ili kutenganisha na kukadiria athari ya PEFT chini ya upungufu mkubwa sana wa data. Mfuatano wa hatua huo unajumuisha hatua nne: (i) utunzaji na usindikaji wa awali wa data zenye rasilimali chache, (ii) uanzishaji wa modeli ya msingi, (iii) tathmini sanifu linganishi ya mikakati ya FFT na PEFT yenye masasisho ya vigezo yaliyofafanuliwa, na (iv) tathmini sanifu chini ya usimbuaji na vipimo vya alama visivyobadilika. Ili kuhakikisha tathmini sanifu na thabiti kwenye mbinu zote, tulibakisha ukubwa wa seti ya mafunzo (masaa 10), usawazishaji wa maandishi, usanidi wa usimbuaji, na vipimo vya tathmini kwa majaribio yote.

## 3.1 Ukusanyaji na Uchakataji wa Awali wa Data

Tunatumia korasi ya NaijaVoices na kulenga katika lugha za Hausa, Yorùbá, na Igbo, lugha zinazozungumzwa sana nchini Nigeria zenye sifa mbalimbali za kifonolojia na tahajia, ikiwa ni pamoja na toni na diakritiki, ambazo huwezesha kulinganisha kwa kudhibitiwa ndani ya seti moja ya data. Ili kuakisi mazingira halisi ya upungufu wa rasilimali huku lugha zikilinganishwa, tunachukua sampuli nasibu ya kitabaka ya masaa 10 ambayo ina uwiano takriban sawa katika lugha zote tatu (takriban saa 3.3 kwa kila lugha). Hii inapunguza athari ya kutokuwa na usawa wa lugha katika matokeo, hivyo tofauti katika WER zina uwezekano mdogo wa kuongozwa na data isiyo sawa ya mafunzo katika lugha. Kisha tunagawanya kikundi hiki cha saa 10 katika migawanyo ya 60/20/20 ya mafunzo/uthibitishaji/majaribio kwa kutumia mgawanyo usiochanganya wasemaji (kwa speaker_id) ili kuzuia uvujaji wa wasemaji kati ya migawanyo. Sauti zote zimechukuliwa sampuli upya hadi 16 kHz ili kuendana na kiolesura cha kuingiza sauti cha Whisper, na kila sehemu imeongezewa kimya au kukatwa ili kutoshea dirisha la muktadha la sekunde 30 la Whisper (Simic na Bocklet, 2024). Unukuzi husawazishwa kwa tahajia thabiti huku zikihifadhiwa diakritiki za lugha mahususi ili kudumisha tofauti za msamiati na kuepuka makosa ya tathmini yanayotokana na usawazishaji uliokithiri.

## 3.2 Mfumo wa Msingi

Tunatumia Whisper-Small kama mfano wa msingi wa ASR wa kisimbuzi-kifumbuzi. Inabadilisha muundo wa wimbi wa pembejeo kuwa vipengele vya log-Mel na kuzalisha mfuatano wa vipashio msingi kupitia usimbuaji wa kujiendesha kiotomatiki. Ingawa Whisper inatoa uhamisho imara wa lugha nyingi, utendaji kwenye lugha zisizowakilishwa vya kutosha unaweza kubaki nyuma ya lugha zenye rasilimali nyingi (Pratama and Amrullah, 2024). Kwa hiyo tunatathmini urekebishaji uliolengwa kwa kutumia FFT na PEFT chini ya hali sawa za majaribio. Whisper-Small huchaguliwa kama muafaka wa kivitendo kati ya uwezo wa lugha nyingi na gharama za kikokotoozi, hivyo kuruhusu ulinganishaji unaodhibitiwa na urudiaji kwa mbegu mbalimbali chini ya ukomo wa rasilimali za kikokotoozi.

p03-01.png

Kielelezo 1: Mfumo unaonyesha mkondo wa kazi wa ASR wenye rasilimali chache: kikundi kidogo cha tabaka cha saa 10 kutoka NaijaVoices (Kihausa/Kiyoruba/Kiigbo) kinachakatwa awali (16 kHz, sekunde 30 za kuongeza/kupunguza, diakritiki zimehifadhiwa), kinatumika kurekebisha mfano wa Whisper uliofunzwa awali kwa mbinu za FFT na PEFT (DoRA, AdaLoRA, LoRA, IA3), na kisha kutathminiwa kwenye kipande thabiti cha majaribio kilichotengwa kutoka kwenye kikundi kidogo cha saa 10 (60/20/20).

## 3.3 Mikakati ya Uboreshaji

Kama inavyoonyeshwa katika Kielelezo 1, mkondo wetu wa kazi huweka seti ya data, hatua za usindikaji wa awali, na itifaki ya tathmini bila kubadilika na kisha hutumia mikakati mitano ya urekebishaji kwenye modeli ileile ya msingi ya Whisper iliyofunzwa awali. Tuchukue W ∈ Rd×k kuwakilisha matriksi ya uzito wa mfano, ambapo d ni vipimo vya sifa ya ingizo na k ni vipimo vya pato, na tuchukue W<sub>0</sub> ∈ Rd×k kuwakilisha matriksi ya uzito uliofunzwa awali inayolingana kutoka kwenye checkpoint ya Whisper. Uwakilishi huu wa kihisabati unatoa mtazamo mmoja wa matawi ya urekebishaji kwa kueleza kila mbinu kama njia mahususi ya kusasisha W ikilinganishwa na W<sub>0</sub>.

FFT (FFT): Kama msingi wenye uwezo mkubwa, FFT inasasisha vigezo vyote vya mfano (Simic na Bocklet, 2024):

p03-02.png

ambapo ∆W ∈ Rd × k haina vizuizi. Ingawa inatoa unyumbufu wa hali ya juu, FFT inatumia nguvu nyingi za kompyuta na kumbukumbu na ina uwezekano mkubwa wa kusababisha ufaafu kupita kiasi katika mazingira yenye data chache.

LoRA (Low-Rank Adaptation): LoRA hugandisha uzani zilizofunzwa awali W0 na hujifunza sasisho la cheo cha chini (Kwok et al., 2024):

p03-03.png

ambapo B ∈ Rd×r na A ∈ Rr×k ni vigawo vya cheo cha chini vinavyoweza kufundishwa. Hasa, B huchora nafasi fiche ya urekebishaji yenye vipimo r hadi kwenye nafasi ya matokeo yenye vipimo d, huku A ikichora pembejeo yenye vipimo k kuingia katika nafasi hiyohiyo yenye vipimo r. Cheo r kinadhibiti uwezo wa adapta, huku r ≪ min(d, k).

Matokeo ya safu kwa vekta ya pembejeo x yanakuwa

p03-04.png

kwa hivyo ni A na B pekee zinazosasishwa wakati wa mafunzo, hivyo kubana urekebishaji kwenye nafasi ndogo ya vipimo vya chini.

DoRA (Weight-Decomposed Low-Rank Adaptation): DoRA hutenganisha ukubwa wa uzito kutoka kwa mwelekeo wake ili kukaribia vizuri tabia ya FFT katika ukubwa wa kiwango cha PEFT (Joseph na Baby, 2024). Hasa, inawakilisha uzito kupitia vekta ya ukubwa m na matriksi ya mwelekeo V :

p04-01.png

ambapo ∥·∥<sub>c</sub> inaashiria urefu wa vekta kwa safu na ⊙ ni zao la Hadamard. Wakati wa urekebishaji, DoRA inatumia sasisho la LoRA kwenye mwelekeo huku ikijifunza ukubwa kwa uwazi:

p04-02.png

Muundo huu unaruhusu udhibiti huru wa vipimo vya sifa (kupitia m) na mabadiliko ya mwelekeo (kupitia V<sub>0</sub> + BA), jambo ambalo linaweza kuwa na manufaa katika mazingira yenye rasilimali chache ambapo masasisho yenye unyumbufu mkubwa kupita kiasi yanaweza kusababisha ufaafu kupita kiasi.

AdaLoRA: AdaLoRA hupanua LoRA kwa kugawa kwa nguvu uwezo wa cheo katika tabaka wakati wa mafunzo, ikikusanya vigezo katika tabaka zinazochangia zaidi kwenye kazi huku ikidumisha ukubwa jumla usiobadilika wa urekebishaji (Kwok et al., 2024; Ali et al., 2025).

IA3 : IA3 hurekebisha uamilishaji kwa kutumia vekta nyepesi zilizojifunza (Kwok et al., 2024). Utekelezaji wa kawaida huzidisha uamilishaji uliopangwa kama

p04-03.png

ambapo l inaweza kufundishwa na W<sub>0</sub> inabaki imefungwa. IA3 ina ufanisi mkubwa wa vigezo lakini inaweza kuwa na uwezo mdogo wa kujieleza kuliko masasisho ya uzani yenye cheo cha chini.

## 3.4 Itifaki Sanifu ya Tathmini

Matokeo yote yanaripotiwa kwenye kipande cha majaribio kilichotengwa kilichoundwa kutoka kwenye kikundi kidogo kilekile cha masaa 10 ili kuhakikisha tathmini ya haki na inayolinganishwa moja kwa moja kati ya mbinu. Hatutumii seti asili ya majaribio ya NaijaVoices kwa sababu lengo letu si kupima utendaji kwenye korasi kamili, bali kulinganisha mikakati ya urekebishaji chini ya kiasi kilichobainishwa na kudhibitiwa kwa ukaribu cha usemi ulionukuliwa. Kutathmini kwenye seti kamili ya majaribio kungehamisha tathmini nje ya mazingira haya yaliyodhibitiwa na kufanya iwe vigumu kuhusisha tofauti za utendaji na mbinu ya urekebishaji badala ya tofauti katika hali za data.

## 4 Matokeo na Mjadala

## 4.1 Mpangilio wa Tathmini

Majaribio yote yanatumia hifadhi ya hali ya modeli ya Whisper-Small kama modeli msingi na yanafuata utaratibu wa uteuzi na uchakataji wa awali wa data ulioelezwa katika Sehemu ya 3.1.

Mafunzo yalifanywa kwenye GPU moja ya NVIDIA A100 kwa kutumia optimiser ya AdamW na ratiba ya kiwango cha kujifunza cha mstari. Kwa mbinu za PEFT (LoRA, AdaLoRA, na DoRA), tulirekebisha usanidi wa adapta kwa kiwango r = 32 na kipimo cha upanuzi α = 64 ili kuwezesha ulinganishaji unaodhibitiwa na unaolingana kwa uwezo. IA3 haitegemei adapta za cheo cha chini na ilisanidiwa chini ya uundaji wake wa kawaida. Wakati wa makisio, tulitumia usimbuaji wa kuchagua kipengee chenye uwezekano mkubwa zaidi (jotoridi T = 0) ili kutoa dhahania za kiuhakika.

Urudiaji kwa mbegu nyingi. Kwa sababu tofauti ya DoRA-FFT ni ndogo sana (WER 0.1), tunapima zaidi tofauti kati ya marudio kwa kufundisha upya tu mipangilio miwili yenye nguvu zaidi (FFT na DoRA) kupitia mbegu nasibu nyingi (42, 43, 44), huku tukibaki na mgawanyiko wa data, usindikaji wa awali, na vigezo vyote vya juu visivyobadilika. Tunaripoti wastani±mkengeuko wa kawaida wa WER kwenye kipande kilekile cha majaribio kilichotengwa kwa ajili ya marudio haya.

## 4.2 Utendaji Mkuu wa ASR na Mielekeo ya Lugha

Jedwali 1 linafupisha utendaji linganishi wa mikakati kamili na ya ufanisi wa vigezo ya urekebishaji kwenye kipande cha mtihani kilichotengwa kutoka kwenye kikundi chetu kidogo cha saa 10 kilichopangwa kwa matabaka. Matokeo yanaonyesha mpangilio thabiti katika mbinu: DoRA inapata wastani bora wa WER, ikifuatiwa kwa karibu na FFT (FFT), kisha AdaLoRA, LoRA, na hatimaye IA3. DoRA inafikia wastani wa WER wa 22.0%, ikilingana na msingi wa FFT wa 22.1% ingawa inasasisha sehemu ndogo tu ya vigezo vya mfano. Ijapokuwa pengo kamili kati ya DoRA na FFT (0.1 WER) ni dogo na linaweza kuwa ndani ya tofauti ya kawaida ya majaribio, athari kuu ni ya kimbinu. Ili kuthibitisha hili, tunarudia FFT na DoRA kwa kutumia vianzio vitatu vya nasibu na kuripoti wastani±mkengeuko wa kawaida wa WER katika Jedwali 2. Matokeo yaliyorudiwa yanathibitisha tafsiri ileile kama ulinganisho wa utekelezaji mmoja: DoRA inalingana kitakwimu na FFT chini ya mazingira ya saa 10. Chini ya vikwazo vikali vya masaa 10, mbinu ya PEFT inaweza kufikia usawa na FFT, kuunga mkono PEFT kama mbadala wa vitendo wakati bajeti za hesabu na kumbukumbu zinazuiliwa au wakati FFT ina uwezekano wa kutokuwa na utulivu.

Uchambuzi mahususi wa lugha unaangazia zaidi mifumo thabiti. Kiyoruba mara kwa mara kinatoa WER ya chini zaidi katika mbinu zote (20.1%-23.6%), ikipendekeza uhamishaji imara zaidi kutoka kwa usambazaji wa mafunzo ya awali ya uti wa mgongo au upatanishi bora zaidi wa kiakustika/kifonolojia chini ya kikundi chetu kidogo. Kinyume chake, Kiigbo kinasalia kuwa lugha yenye changamoto kubwa zaidi (23.5%–27.2%), ikidhihirisha ugumu wa kujifunza uchoraji ramani imara kutokana na mfiduo mdogo katika mazingira nyeti kwa toni ambapo kidatu cha sauti kinaweza kubadilisha maana ya msamiati; chini ya vikwazo hivyo, mabaki ya mkanganyiko wa toni yanaweza kuchangia makosa ya ubadilishaji na ufutaji hata pale tahajia inapohifadhiwa. Kwa kawaida Hausa huwa kati ya mambo hayo mawili yenye kupita kiasi. Muhimu zaidi, DoRA inaboresha LoRA ya kawaida kwa pointi 1.3 kamili za WER kwenye wastani wa makro (22.0% dhidi ya 23.3%), ikionyesha kuwa faida hizo si kwa sababu ya PEFT pekee, bali kwa sababu ya uboreshaji maalum wa usanifu wa DoRA. Kielelezo 2 kinaonyesha wasifu wa WER kwa kila lugha katika Jedwali 1, kikidhihirisha mwelekeo thabiti kwamba Kiyoruba ni rahisi zaidi na Kiigbo ni changamoto zaidi chini ya kikwazo cha masaa 10. Wakati huo huo, DoRA inabaki kuwa na ushindani katika lugha zote tatu.

p05-01.png

Jedwali 1: Ulinganisho wa WER kwenye kipande cha mtihani kilichotengwa kutoka kwa kikundi chetu cha NaijaVoices cha saa 10 kilichogawanywa kitabaka, kilichoripotiwa kwa kila lugha (Hausa, Yoruba, Igbo) na kama wastani wa jumla katika lugha zote kwa mikakati yote ya uboreshaji.

p05-02.png

Jedwali 2: Unyeti kwa mbegu kwenye kipande cha majaribio kilichotengwa (kisehemu kilekile cha saa 10): wastani±mkengeuko wa kawaida wa WER katika mbegu tatu za nasibu (42, 43, 44) kwa usanidi mbili bora zaidi.

## 4.3 Ufanisi wa Vigezo na Athari za Kivitendo

Zaidi ya usahihi, msukumo muhimu wa PEFT ni kupunguza idadi ya vigezo vinavyoweza kufunzwa na ukubwa wa sasisho maalum za kazi. Usasishaji kamili (FFT) hubadilisha takriban vigezo vyote vya Whisper-Small, jambo ambalo kwa kawaida huongeza mahitaji ya kumbukumbu wakati wa mafunzo kwa sababu mwinuko na hali za kiboreshaji ni lazima zihifadhiwe kwa vigezo vyote. Kinyume chake, DoRA hufunza seti ndogo tu ya vigezo ziada huku ikifikia ukaribu na FFT katika wastani wa makro wa WER. Seti ndogo ya vigezo vinavyoweza kufunzwa pia inamaanisha alama ndogo ya urekebishaji, jambo ambalo linaweza kupunguza hifadhi inayohitajika kuhifadhi na kushiriki mifano iliyorekebishwa na linaweza kufanya mchakato wa kurudia uwe rahisi zaidi chini ya ukomo wa rasilimali za kukokotoa. Kielelezo 3 kinatoa muhtasari wa usawa kati ya usahihi na ufanisi ulioonekana katika matokeo yetu.

p05-03.png

Kielelezo 2: Mchoro wa rada wa WER (↓) katika Kihausa, Kiyoruba, na Kiigbo. DoRA inaonyesha utendaji unaokaribia ule wa msingi ikilinganishwa na FFT katika lugha zote, AdaLoRA na LoRA zinatoa WER kubwa zaidi, na IA3 inafanya kazi vibaya zaidi; Kiyoruba kinapata WER ndogo zaidi huku Kiigbo kikiendelea kuwa changamoto kubwa zaidi.

p05-04.png

Kielelezo 3: Wastani wa WER (↓) iliyochorwa dhidi ya vigezo vinavyoweza kufundishwa. DoRA inafikia usahihi wa kiwango cha FFT (22.0 dhidi ya 22.1) huku ikifundisha vigezo ∼4M badala ya ∼240M, wakati IA3 ndiyo yenye ufanisi zaidi wa vigezo (<1M) lakini inasababisha upungufu mkubwa zaidi wa usahihi.

## 4.4 Uondoaji Vipengele: Mchango wa Ugawaji wa Uzito wa DoRA

Ili kutenga mchango wa mgawanyo wa ukubwa na mwelekeo wa DoRA, tunalinganisha DoRA moja kwa moja dhidi ya LoRA sanifu chini ya uwezo uliolinganishwa wa adapta (r = 32, α = 64). Tunachukulia ulinganisho huu kama uondoaji vipengele wa kiusanifu, kwa sababu LoRA hufanya tu sasisho la mwelekeo la cheo cha chini. Kinyume chake, DoRA pia hujifunza sehemu ya ukubwa wazi ambayo hutenganisha kurekebisha vipimo vya sifa kutoka kwa mabadiliko ya mwelekeo. Kama ilivyooneshwa kwenye Jedwali 1, kurudi kutoka DoRA kwenda LoRA huongeza wastani wa WER wa makro kutoka 22.0% hadi 23.3% (+1.3 kamili). Upungufu huu unapendekeza kwamba katika vikwazo vya rasilimali chache sana, kurekebisha tu kupitia nafasi ndogo ya uelekeo yenye daraja la chini kunaweza kukosa utoshelevu; uwezo wa kurekebisha kwa uwazi ukubwa wa vipengele husaidia kuoanisha uwakilishi wa Whisper uliofunzwa awali na kikoa cha lugha lengwa, hivyo kuboresha uthabiti na ujumlishaji. Kwa maana hii, kipengele cha ukubwa katika DoRA si cha ziada—kinaonekana kuwa utaratibu muhimu kwa urekebishaji bora wakati data yenye lebo ni haba.

## 4.5 Mipaka na Kazi ya Baadaye

Licha ya matokeo ya kutia moyo, bado kuna vikwazo kadhaa. Kwanza, pengo la utendaji kati ya DoRA na uboreshaji kamili ni dogo, hivyo tunakadiria kwa uwazi tofauti baina ya utekelezaji kwa kurudia utekelezaji wa mipangilio miwili yenye nguvu zaidi kwenye mbegu nyingi za nasibu (Jedwali 2). Hata hivyo, baseline za PEFT zilizobaki zinaripotiwa kutoka kwa marudio moja; urudiaji mpana na upimaji rasmi wa kitakwimu katika mbinu zote bado ni mielekeo muhimu kwa kazi ya baadaye.

Pili, uchunguzi huo unachanganua lugha tatu tu, ambazo ni tofauti kilugha na hutoka kwenye muktadha mmoja wa kitaifa. Kupanua uchambuzi hadi lugha kutoka maeneo na familia nyingine za Afrika kungesaidia kutathmini kama usawa ulioonekana wa PEFT-FFT unajitokeza katika masafa pana zaidi ya hali za lugha na kijiografia.

Tatu, majaribio yetu yanazingatia mfumo mmoja wa msingi, Whisper-Small. Kazi ya baadaye inapaswa kuchunguza kama mwelekeo sawa wa ufanisi wa vigezo unashikilia kwa miundo mingine ili kueleza kiwango ambacho matokeo ni ya mfano maalum.

Nne, tathmini zote hufanywa ndani ya kikoa husika kwenye kikundi kidogo maalumu cha NaijaVoices. Ingawa mpangilio huu unaodhibitiwa unawezesha ulinganishaji safi wa mikakati ya urekebishaji, majaribio ya ziada chini ya mabadiliko ya kikoa yangeakisi vyema zaidi utumiaji halisi wa ASR barani Afrika.

Hatimaye, uchambuzi wetu unazingatia mfumo mmoja wa uhaba wa rasilimali uliokithiri (saa 10 za usemi ulionakiliwa). Kuchunguza bajeti mbalimbali za data (kwa mfano, 2h, 5h, 20h) kungetoa ufahamu wa kina kuhusu wakati ambapo PEFT ina manufaa zaidi na jinsi manufaa yake yanavyobadilika kadiri data zaidi iliyo na lebo inavyopatikana.

## 5 Hitimisho

Utafiti huu ulitathmini FFT na urekebishaji wenye ufanisi wa vigezo wa Whisper-Small kwa Kihausa, Kiyoruba, na Kiigbo kwa kutumia kikundi kidogo kilichotabakishwa cha NaijaVoices cha saa 10, huku matokeo yakiripotiwa kwenye mgawanyo wa majaribio uliotengwa (60/20/20 train/val/test). DoRA ilifikia utendaji wa wastani wa makro usio tofautishika na FFT (22.0% WER), ikilingana na FFT (22.1%) huku ikisasisha takriban vigezo 4M badala ya 240M. Urejelezaji wa mbegu nyingi wa mipangilio miwili bora zaidi unathibitisha zaidi hitimisho hili la usawa chini ya mpangilio wa masaa 10. Matokeo haya yanaonyesha kuwa, katika vikwazo vya rasilimali ndogo sana, urekebishaji wa daraja la chini ulio na muundo unaweza kuhifadhi maarifa ya awali ya lugha nyingi ya Whisper huku ukitoa usahihi wa utambuzi wa kiwango cha FFT kwa gharama ndogo zaidi za mafunzo na uhifadhi. Kuchukulia DoRA dhidi ya LoRA kama uondoaji vipengele wa kiusanifu, mgawanyo wa ukubwa na mwelekeo ulioongezwa uliboresha wastani wa WER kwa pointi 1.3, ikipendekeza kuwa urekebishaji wa vipimo vya sifa kwa uwazi huimarisha uthabiti wa urekebishaji zaidi ya masasisho ya kiwango cha chini ya kimwelekeo pekee. Kwa vitendo, hii inafanya PEFT kuwa chaguo chenye nguvu kwa maendeleo ya ASR ya Afrika, ambapo mafunzo ya kurudia na uenezaji mara nyingi huingiliwa na vikwazo. Ingawa tathmini zaidi ya uthabiti inahitajika, matokeo yanaweka msingi imara kwa ajili ya urekebishaji bora na kuchochea tafiti pana zaidi katika vikoa, lahaja, na ufikiaji wa lugha nyingi zaidi.

## Marejeo

Naira Abdou Mohamed, Anass Allak, Kamel Gaanoun, Imade Benelallam, Zakarya Erraji, and Abdessalam Bahafid. 2024. Multilingual speech recognition initiative for african languages. International Journal of Data Science and Analytics, pages 1-16.

Tejumade Afonja, Tobi Olatunji, Sewade Ogun, and 1 others. 2024. Performant asr models for medical entities in accented speech. arXiv preprint arXiv:2406.12387.

Mohamed Nabih Ali, Daniele Falavigna, and Alessio Brutti. 2025. Efl-peft: A communication efficient federated learning framework using peft sparsification for asr. In ICASSP 2025 - 2025 IEEE International Conference on Acoustics, Speech and Signal Processing (ICASSP), pages 1-5.

Oreoluwa Boluwatife Babatunde, Victor Tolulope Olufemi, Emmanuel Bolarinwa, Kausar Yetunde Moshood, and Chris Chinenye Emezue. 2025. Beyond monolingual limits: Fine-tuning monolingual asr for yoruba-english code-switching. In Proceedings of the 7th Workshop on Computational Approaches to Linguistic Code-Switching, pages 18-25.

Sergio Chevtchenko, Nikhil Navas, Rafaella Vale, Franco Ubaudi, Sipumelele Lucwaba, Cally Ardington, Soheil Afshar, Mark Antoniou, and Saeed Afshar. 2025. An end-to-end approach for child reading assessment in the Xhosa language, pages 106-119. Lecture Notes in Computer Science. Springer. International Conference on Artificial Intelligence in Education, AIED; Conference date: 22-07-2025 Through 26-07-2025.

Chris Emezue, NaijaVoices Community, Busayo Awobade, Abraham Owodunni, Handel Emezue, Gloria Monica Tobechukwu Emezue, Nefertiti Nneoma Emezue, Sewade Ogun, Bunmi Akinremi, David Ifeoluwa Adelani, and 1 others. 2025. The naijavoices dataset: Cultivating large-scale, high-quality, culturally-rich speech data for african languages. arXiv preprint arXiv:2505.20564.

Sukairaj Hafiz Imam, Tadesse Destaw Belay, Kedir Yassin Husse, Ibrahim Said Ahmad, Idris Abdulmumin, Hadiza Ali Umar, Muhammad Yahuza Bello, Joyce Nakatumba-Nabende, Seid Muhie Yimam, and Shamsuddeen Hassan Muhammad. 2025. Automatic speech recognition (asr) for african low-resource languages: A systematic literature review. arXiv preprint arXiv:2510.01145.

George Joseph and Arun Baby. 2024. Speaker Personalization for Automatic Speech Recognition using Weight-Decomposed Low-Rank Adaptation. In Interspeech 2024, pages 2875-2879.

Chin Yuen Kwok, Sheng Li, Jia Qi Yip, and Eng Siong Chng. 2024. Low-resource language adaptation with ensemble of peft approaches. IEEE, pages 1-6.

Salima Mdhaffar, Haroun Elleuch, Fethi Bougares, and Yannick Estève. 2024. Performance analysis of speech encoders for low-resource SLU and ASR in Tunisian dialect. In Proceedings of the Second Arabic Natural Language Processing Conference, pages 130-139. Association for Computational Linguistics.

Tolulope Ogunremi, Kola Tubosun, Anuoluwapo Aremu, Iroro Orife, and David Ifeoluwa Adelani. 2024. ÌròyìnSpeech: A multi-purpose Yorùbá speech corpus. In Proceedings of the 2024 Joint International Conference on Computational Linguistics, Language Resources and Evaluation (LRECCOLING 2024), pages 9296-9303, Torino, Italia. ELRA and ICCL.

Hemant Palivela, Meera Narvekar, David Asirvatham, Shashi Bhusan, Vinay Rishiwal, and Udit Agarwal. 2025. Code-switching asr for low-resource indic languages: A hindi-marathi case study. IEEE Access.

Riefkyanov Surya Adia Pratama and Agit Amrullah. 2024. Analysis of whisper automatic speech recognition performance on low resource language. Jurnal Pilar Nusa Mandiri, 20(1):1-8.

Christopher Simic and Tobias Bocklet. 2024. Self-supervised adaptive av fusion module for pre-trained asr models. In ICASSP 2024-2024 IEEE International Conference on Acoustics, Speech and Signal Processing (ICASSP), pages 12787-12791. IEEE.

Luping Wang, Sheng Chen, Linnan Jiang, Shu Pan, Runze Cai, Sen Yang, and Fei Yang. 2024. Parameter-efficient fine-tuning in large models: A survey of methodologies. arXiv preprint arXiv:2410.19878.

Yifan Yang, Zheshu Song, Jianheng Zhuo, Mingyu Cui, Jinpeng Li, Bo Yang, Yexing Du, Ziyang Ma, Xunying Liu, Ziyuan Wang, and 1 others. 2025. Gigaspeech 2: An evolving, large-scale and multidomain asr corpus for low-resource languages with automated crawling, transcription and refinement. In Proceedings of the 63rd Annual Meeting of the Association for Computational Linguistics (Volume 1: Long Papers), pages 2673-2686.
