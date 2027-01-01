> Machine translation (sw) of "UB_Tel-U at SemEval-2025 Task 11: Emotions Without Borders - A Unified Framework for Multilingual Classification Using Augmentation and Ensemble" by Tirana Noor Fatyanosa, Putra Pandu Adikara, Rochmanu Purnomohadi Erfitra, Muhammad Rajendra Alkautsar Dikna, Sari Dewi Budiwati, Cahyana, https://aclanthology.org/2025.semeval-1.253/, licensed Creative Commons Attribution 4.0 International (https://creativecommons.org/licenses/by/4.0/). Translation by Ernst van Gassen (Arktos AI Lab), made with open models (fix-deepseek-v4-pro, fix-qwen3.5-397b, fix-qwen3.6-27b, glossary, madlad-7b, rescue-deepseek-v4-pro-bank); checked against the original by automated review, and sentences with errors were replaced by another open-model translation; not reviewed by a human; changes were made.

## UB_Tel-U katika SemEval-2025 Kazi 11: Hisia Bila Mipaka - Mfumo Uliounganishwa wa Uainishaji wa Lugha Nyingi Kwa Kutumia Ujalizaji na Mkusanyiko

Tirana Noor Fatyanosa, Putra Pandu Adikara, Rochmanu Purnomohadi Erfitra, Muhammad Rajendra Alkautsar Dikna, Sari Dewi Budiwati, Cahyana

**Taasisi**  
Tirana Noor Fatyanosa• Putra Pandu Adikara•∗ Rochmanu Purnomohadi Erfitra•  
Muhammad Rajendra Alkautsar Dikna• Sari Dewi Budiwati◦ Cahyana◦  
• Brawijaya University, ◦ Telkom University,  
  
  


## Muhtasari

Makala haya yanawasilisha uwasilishaji wa UB_Tel-U kwa SemEval 2025 Kazi 11, ambayo inashughulikia mikondo mitatu: Utambuzi wa Hisia zenye Lebo Nyingi, Ukali wa Hisia, na Utambuzi wa Hisia Kati ya Lugha. Mbinu yetu inatumia mkakati wa mafunzo uliounganishwa wa lugha nyingi ulioboreshwa na korasi mbalimbali za nje na mbinu za ujalizaji data, na hivyo kuongeza uanuwai na uthabiti wa seti ya data. Badala ya kujenga modeli tofauti kwa kila lugha, tunaunganisha data zote kuwa seti moja ya data ya lugha nyingi, na hivyo kuruhusu modeli kujifunza mifumo ya hisia kati ya lugha kwa ufanisi. Mfumo wetu wa mkusanyiko unachanganya uwezo wa lugha nyingi wa BERT, DistilBERT, XLM-RoBERTa, uwezo wa jumla wa bila mifano wa LLaMA 3.3, na modeli mahususi ya Kiingereza iliyorekebishwa kwa uainishaji wa hisia. Mfumo uliopendekezwa ulipata matokeo ya ushindani, ukishika nafasi ya 11 kwa Kiafrikana (afr) katika Mkondo A, ya 9 kwa Kiukraini (ukr) katika Mkondo B, na ya 3 kwa Kiamhari (amh), Kichina (chn), Kihindi (hin), Kimarathi (mar), Kireno cha Brazil (ptbr), Kirusi (rus), na Kiukraini (ukr) katika Mkondo C.

## 1 Utangulizi

Makala haya yanawasilisha uwasilishaji wa UB_Tel-U kwa SemEval 2025 Kazi 11, yakishughulikia mikondo mitatu: Utambuzi wa Hisia zenye Lebo Nyingi, Ukali wa Hisia, na Utambuzi wa Hisia Kati ya Lugha (Muhammad et al., 2025b). Ingawa utambuzi wa hisia una jukumu muhimu katika matumizi mbalimbali ya NLP, utafiti uliopo umejikita zaidi katika lugha zenye rasilimali nyingi, na hivyo kuacha pengo kubwa la utendaji kwa lugha zenye rasilimali chache ambazo mara nyingi hukosa data za kutosha zilizofafanuliwa (Muhammad et al., 2025a,b). Kazi shirikishi hutoa seti kubwa ya data ya lugha nyingi (Muhammad et al., 2025a; Belay et al., 2025a), ikitoa fursa ya kuchunguza mifumo ya utambuzi wa hisia inayoweza kupanuka na ya kati ya lugha.

Ili kushughulikia changamoto ya lugha nyingi, tunatumia mkakati wa uundaji modeli uliounganishwa kwa kuunganisha data kutoka lugha zote kuwa seti moja ya mafunzo ya lugha nyingi, kuwezesha modeli kujifunza uwakilishi wa hisia usiotegemea lugha. Mfumo wa UB_Tel-U unajumuisha mchanganyiko wa uchakataji wa awali wa data, ujalizaji data, na ujifunzaji wa pamoja ili kuimarisha uthabiti na ujumlishaji. Tunatumia modeli nyingi zenye msingi wa Transformer, zikiwemo usanifu wa lugha nyingi, bila mifano, na mahususi kwa Kiingereza, na tunaboresha data zoezi kwa korasi za nje kama vile SemEval 2018 Task 1. Utabiri wa mwisho unazalishwa kwa kutumia mbinu za pamoja, ambazo husaidia kuunganisha matokeo ya modeli yanayosaidiana na kupunguza udhaifu wa kibinafsi.

Mfumo wetu ulionyesha utendaji imara katika Mkondo C (Utambuzi wa Hisia Kati ya Lugha), ukishika nafasi ya tatu kwa lugha kadhaa, zikiwemo Kiamhari (amh), Kichina (chn), Kihindi (hin), Kimarathi (mar), Kireno cha Brazili (ptbr), Kirusi (rus), na Kiukraini (ukr). Katika Mkondo A, utendaji wetu bora ulikuwa katika Kihispania (esp) kwa alama ya 0.7083, wakati katika Mkondo B, Kirusi (rus) kilipata uwiano wa juu zaidi wa Pearson (0.7817). Licha ya mafanikio haya, mfumo ulitatizika na baadhi ya lugha zenye rasilimali chache, kama vile Emakhuwa (vmw) na Kiyoruba (yor), ikionyesha vikwazo vya mbinu za sasa kutokana na ukosefu wa data zoezi za kutosha. Aidha, utabiri wa ukali wa hisia (Mkondo B) uliendelea kuwa changamoto hasa, ukiwa na tofauti kubwa kati ya lugha.

Kwa muhtasari, makala hii inawasilisha mbinu kamili ya lugha nyingi ya utambuzi wa hisia. Mfumo wetu unalenga kutoa utendaji unaoweza kupanuka na kubadilika katika lugha zenye rasilimali nyingi na zenye rasilimali chache kwa kuunganisha data ya lugha nyingi, kutumia uongezaji, na kutumia mkusanyiko wa modeli. Matokeo ya mbinu yetu yanaangazia uwezo na vikwazo vya mbinu za sasa huku yakielekeza mielekeo ya baadaye ya kuboresha uelewa wa hisia kati ya lugha.

## 2 Usuli

## 2.1 Maelezo ya Kazi

Shindano la SemEval 2025 Task 11 linajumuisha kazi ndogo tatu, kila moja ikiwa na miundo tofauti ya pembejeo na matokeo (Muhammad et al., 2025a; Belay et al., 2025a). Mkondo A: Utambuzi wa Hisia kwa Lebo Nyingi unahitaji kutambua uwepo wa hisia sita—furaha, huzuni, hofu, hasira, mshangao, na karaha—kutoka kipande cha maandishi kilichotolewa. Matokeo yanajumuisha lebo za jozi zinazoonyesha kama kila hisia ipo (1) au haipo (0). Kwa mfano, ingizo "I can't believe he forgot my birthday." linaweza kutoa matokeo {'anger': 1, 'sadness': 1, 'joy': 0, 'fear': 0, 'surprise': 0, 'disgust': 0}.

Mkondo B: Utabiri wa Ukali wa Hisia unalenga kupima nguvu ya hisia inayoelezwa. Kwa kipande cha maandishi, mfumo unatoa thamani ya namba kati ya 0 na 3, ambapo 0 inaonyesha hakuna hisia na 3 inawakilisha hisia kali. Kwa mfano, ingizo "I am thrilled about my new job!" linaweza kusababisha matokeo {'joy': 3}.

Mkondo C: Utambuzi wa Hisia Kati ya Lugha unapanua uainishaji wa hisia kwa lugha ambazo hazijaonekana. Pembejeo ni kipande cha maandishi katika lugha lengwa bila data zoezi inayopatikana, na matokeo hufuata muundo ule ule kama Mkondo A, ikitabiri lebo za hisia katika muktadha wa lugha nyingi.

## 2.2 Kazi Zinazohusiana

Maendeleo ya hivi karibuni katika NLP ya lugha nyingi yameboresha kwa kiasi kikubwa utambuzi wa hisia za lebo nyingi, utabiri wa ukali wa hisia, na uainishaji wa hisia kati ya lugha. Usanifu unaotegemea Transformer, kama vile BERT na RoBERTa, ukijumuishwa na uchakataji wa awali mahususi wa kikoa, umeongeza usahihi wa uainishaji wa hisia katika maandishi ya mitandao ya kijamii (Ying et al., 2019). Uendelezaji wa Transformer za lugha nyingi kama mBERT pia umesababisha uchambuzi wa hisia ulioboreshwa kwa lugha zenye mchanganyiko wa msimbo na zenye rasilimali chache (Nazir et al., 2025).

Zaidi ya hayo, mifumo ya uzani badilifu imeanzishwa ili kushughulikia kutokuwa na usawa wa lebo katika seti kubwa za data za lugha nyingi (Yilmaz et al., 2023), huku seti kamili za data za lugha nyingi zikitoa vipimo linganishi muhimu kwa ajili ya kutathmini modeli za kugundua hisia (Augustyniak et al., 2023). Hata hivyo, utambuzi wa ukali wa hisia unasalia kuwa changamoto hasa katika lugha zenye rasilimali chache, ambapo data iliyowekwa lebo ni haba, na modeli zinajitahidi kujumlisha (Plisiecki et al., 2024; Zhang et al., 2024; Belay et al., 2025b).

Modeli zinazosimamiwa mara nyingi hushinda LLM za kusudi la jumla katika usahihi, lakini LLM hutoa mbadala unaowezekana wakati data iliyowekwa lebo ni chache (Plisiecki et al., 2024). Modeli zilizoboreshwa zinaonyesha utendaji bora katika uainishaji wa hisia wenye lebo nyingi, zikisisitiza umuhimu wa urekebishaji mahususi wa lugha (Belay et al., 2025b). Vivyo hivyo, katika tafsiri ya mashine ya lugha nyingi, uboreshaji umeonyeshwa kuimarisha utendaji wa modeli katika lugha mbalimbali (Budiwati et al., 2021). Sambamba na hayo, maendeleo katika Affective Computing (AC) yanasisitiza majukumu ya urekebishaji wa maelekezo, uhandisi vidokezo, na mifumo mseto ya AI kama mikakati yenye matumaini ya kuboresha utambuzi wa ukali wa hisia (Zhang et al., 2024).

Utambuzi wa hisia kati ya lugha unalenga kuhamisha modeli za uainishaji wa hisia katika lugha huku ukishughulikia changamoto kama vile data chache iliyowekwa lebo, tofauti za kiisimu, na athari za kitamaduni kwenye usemi wa hisia (Zhao et al., 2024; Cheng et al., 2024; Barnes, 2023; Navas Alejo et al., 2020). Mbinu zilizopo zinajumuisha mbinu za kutafsiri kwa mashine, modeli za embedding, na mikakati ya kuhamisha mafunzo ili kuimarisha urekebishaji wa hisia za lugha nyingi (Zhao et al., 2024).

Mbinu za mjumuisho zinazochanganya LLM na viainishaji vya kijadi zimeonyesha matokeo ya kuahidi, zikizifanya bora kuliko misingi katika kazi za utambuzi wa hisia za lugha nyingi (Cheng et al., 2024). Ingawa mbinu za kikanuni zinaendelea kuwa na ufanisi katika mazingira yenye rasilimali chache (Barnes, 2023), mbinu mseto zinazojumuisha vipengele vya kiisimu na kujifunza kwa kina zinatoa suluhu thabiti zaidi kwa miktadha mbalimbali ya lugha (Navas Alejo et al., 2020).

## 3 Muhtasari wa Mfumo

## 3.1 Ulinganisho wa Modeli Zinazotegemea Transformer

Modeli zinazotegemea transformer hutumia mbinu za umakini wa ndani ili kutambua uhusiano tata wa kimuktadha ndani ya maandishi. Katika utafiti huu, tunachunguza modeli nne maarufu zinazotegemea transformer kwa kazi za lugha nyingi na mahususi za hisia: bert-base-multilingual-cased (Devlin et al., 2019), distilbert-base-multilingual-cased (Sanh et al., 2019), xlm-roberta-base (Conneau et al., 2020), na j-hartmann/emotion-english-distilroberta-base (Hartmann, 2021).

Tunaboresha kila modeli kwa kutumia mpangilio wa uainishaji wenye lebo nyingi. Safu ya matokeo ya kila modeli ilisanidiwa kwa kitendakazi cha kuamilisha sigmoid na idadi ya nyuroni za matokeo sawa na idadi ya lebo za hisia. Mpangilio huu unaruhusu modeli kutabiri kwa kujitegemea uwepo wa kila hisia kwa kila mfano wa ingizo. Tulitumia hasara ya msalaba-entropi ya jozi kama kitendakazi cha lengo, kinachofaa kwa kazi za lebo nyingi. Kizingiti cha 0.5 kilitumika kwa matokeo ya sigmoid wakati wa tathmini ili kubaini ugawaji wa lebo. Vipimo vya tathmini vilijumuisha alama-F1 ya wastani-jumla na usahihi wa jumla. Modeli zilifunzwa kwa epoka tano kwa kutumia kiboreshaji AdamW chenye ukubwa wa kundi wa 32 na matoleo ya modeli yaliyohifadhiwa katika kila epoka.

## 3.2 Uchakataji wa Awali wa Data

Uchakataji wetu wa awali wa data unahusisha hatua tatu muhimu: kubadilisha maandishi kuwa herufi ndogo, kuunganisha lugha zote kuwa seti moja ya data, na kubadilisha vihisishi na emoji kuwa vipashio msingi vilivyosawazishwa. Kwanza, tunabadilisha maandishi yote kuwa herufi ndogo ili kupunguza utofauti. Kisha, ili kurahisisha mafunzo, tunaunganisha data kutoka lugha nyingi kuwa seti moja ya data iliyounganishwa. Kisha, tunaunda kamusi inayowianisha vihisishi vya kawaida (k.m., ":)", ":-D") na lebo maalum za hisia (k.m., "furaha", "furaha sana") na kubadilisha kila tukio katika maandishi na lebo yake inayolingana. Mwishowe, tunabadilisha emoji kuwa maelezo sanifu ya kimaandishi.

## 3.3 Ujalizaji Data

Ili kuimarisha uwezo wa modeli yetu wa uainishaji wa hisia za lugha nyingi, tulitumia ujalizaji data unaotegemea korasi kwa kujumuisha seti za data za nje zinazolingana kwa karibu na data yetu asili. Hasa, tunaboresha seti yetu ya mafunzo kwa data kutoka SemEval 2018 Task 1, ambayo inajumuisha maudhui katika Kiingereza, Kihispania, na Kiarabu (Mohammad et al., 2018). Utafiti wa awali (Wei and Zou, 2019; Ma, 2019) umeonyesha kwamba kuongeza data zoezi halisi na sintetiki kunaweza kuboresha kwa kiasi kikubwa utendaji wa modeli. Kwa hiyo, tulitumia ujalizaji data unaotegemea korasi ili kuimarisha data zoezi na kuboresha ujumlishaji wa modeli.

## 3.4 Uainishaji bila mifano

Tunatumia uainishaji bila mifano ili kutambua hisia kiotomatiki kutoka kwa maandishi yaliyotolewa. Uainishaji huu bila mifano unategemea LlaMa 3.3. Tunatumia ingizo mahususi na kujaribu maingizo mengi kama sehemu ya uhandisi vidokezo (Kiambatisho A). Kwa kuwa modeli hiyo imefunzwa zaidi kwa kutumia seti ya data ya Kiingereza, tunaiuliza modeli hiyo kwa Kiingereza kufanya utabiri. Jibu la ingizo lazima liwe fupi na litoe tu lebo: 'anger', 'disgust', 'fear', 'joy', 'sadness', 'surprise'. Hata hivyo, wakati mwingine jibu linaweza kuwa sentensi au hata aya, kwa hiyo tunaongeza hatua ya uchakataji wa baadaye. Uchakataji wa baadaye huchukua sentensi ya mwisho tu na kuchuja maneno mengine na kuacha tu lebo zinazotarajiwa. Zaidi ya hayo, kwa kuwa hii ni kazi ya lugha nyingi ya utambuzi wa hisia na si kwa Kiingereza pekee, tunauliza modeli kutabiri lugha ya maandishi yaliyotolewa kwanza, ikiwa maandishi hayako kwa Kiingereza, tafsiri maandishi kwa Kiingereza kwanza, ikiwa modeli haiwezi kutafsiri moja kwa moja kwa Kiingereza, modeli inaweza kuitafsiri kwa lugha nyingine kwa njia ya mpito hadi Kiingereza. Kama kielelezo, maandishi yanaweza kutafsiriwa kwanza kutoka Kiafrika, hadi Kifaransa, na kutoka Kifaransa hadi Kiingereza. Hata hivyo, kutokana na tofauti katika tamaduni na lugha, baadhi ya nahau au semi nyingine za kitamaduni, hasa zile zenye hisia, zinaweza kupotea katika tafsiri zinapotafsiriwa kwa Kiingereza.

## 3.5 Mkusanyiko wa Modeli

Tunachunguza mbinu mbili za mkusanyiko: upigaji kura wa wengi na mkusanyiko wa kanuni ya AU. Upigaji kura wa wengi ni mbinu ya mkusanyiko inayotumiwa sana ambapo kila kiainishaji kinapiga kura kwa lebo ya darasa, na lebo yenye kura nyingi huchaguliwa kama utabiri wa mwisho. Upigaji kura wa wengi ni bora hasa wakati viainishaji viko tofauti na vinavyojitegemea (Zhu, 2013), na vinaweza kutekelezwa kwa aina mbili: upigaji kura mgumu (kulingana na lebo zilizotabiriwa) au upigaji kura laini (kulingana na uwezekano uliotabiriwa). Katika kazi hii, tunachukua mbinu ya upigaji kura mgumu.

Kinyume chake, mkusanyiko wa kanuni ya AU (unaojulikana pia kama mkusanyiko mtengano) hufuata mkakati jumuishi zaidi, ambapo uamuzi wa mwisho unafanywa ikiwa angalau kiainishi kimoja kinatabiri matokeo chanya. Badala ya kutegemea wengi, inatumia operesheni ya kimantiki ya "AU" kwenye matokeo ya viainishi ili kuongeza ufunikaji wa lebo.

Hasa kwa Mkondo B, ambapo utabiri unahusisha thamani za ukali wa hisia, tunarekebisha ujumuishaji kwa kuchagua ukali wa juu zaidi uliotabiriwa kwenye modeli kwa kila hisia. Kwa mfano, ikiwa Modeli 1 inatabiri ukali wa 1 na Modeli 2 inatabiri ukali wa 3 kwa hisia ileile, utabiri wa mwisho wa mkusanyiko utachagua thamani ya juu zaidi, 3.

## 4 Mpangilio wa Majaribio

Kwa ulinganisho wa modeli, tunatumia seti ya maendeleo (dev) kama seti ya majaribio na kugawanya seti ya mafunzo kuwa seti za mafunzo na uthibitisho kwa kutumia MultilabelStratifiedShuffleSplit kutoka maktaba ya iterative-stratification (Sechidis et al., 2011) ikiwa na 'n_splits=1', tunatenga 20% ya data kama seti ya uthibitisho (test_size=0.2) na kuweka 'random_state=42' kwa uzalishwaji tena. Safu za lebo zinajumuisha {'anger', 'disgust', 'fear', 'joy', 'sadness', 'surprise', 'lang'}, pamoja na nyongeza ya lebo ya 'lang' ili kuhakikisha ugawaji wa kitabaka unahifadhi usambazaji wa lugha katika seti za mafunzo na uthibitisho.

Kipimo cha tathmini kwa Mkondo A na Mkondo C ni wastani wa alama-F1 (jumla), inayokokotolewa kwa kwanza kuhesabu alama-F1 iliyowekwa wastani-jumla kwa kila lugha na kisha kukokotoa wastani wa alama hizi katika lugha zote. Kwa Mkondo B, ambapo viwango vya hisia ni thamani endelevu kuanzia 0 hadi 3, kipimo cha tathmini ni mgawo wa uwiano wa Pearson, pia hukokotwa wastani katika lugha zote.

Utafiti wetu unatumia seti kamili ya maktaba za Python kusaidia uchakataji wa awali wa data, mafunzo ya modeli, na tathmini ndani ya mfumo wetu wa uainishaji wa hisia za lugha nyingi. Kwa ushughulikiaji na uchakataji wa data, tunatumia emoji (Carreira, 2017) na pandas (Reback et al., 2020) kushughulikia data ya maandishi. Usimamizi na utayarishaji wa seti ya data unasaidiwa na maktaba ya Hugging Face Datasets (Lhoest et al., 2021) kwa upakiaji bora na uongezaji wa data, na kwa maktaba ya iterative-stratification (Sechidis et al., 2011) kwa kufanya mgawanyo wa kitabaka kwenye seti za data zenye lebo nyingi.

Kwa utengenezaji wa modeli, tunatumia maktaba ya Hugging Face transformers (Wolf et al., 2020) pamoja na PyTorch (Paszke et al., 2019) kama mfumo wa kujifunza kwa kina, kuwezesha muunganisho usio na mshono wa modeli zilizofunzwa awali na michakato bora ya mafunzo. Hatimaye, kwa tathmini ya modeli, tunatumia scikit-learn (Pedregosa et al., 2011) kukokotoa vipimo mbalimbali vya utendaji. Msimbo wetu unapatikana hadharani kwenye GitHub.

## 5 Matokeo

## 5.1 Ulinganisho wa Modeli Zinazotegemea Transformer

Jedwali 1 linawasilisha ulinganisho wa modeli zenye msingi wa Transformer katika mikondo mitatu ya tathmini, ambapo Mkondo A na C hutathminiwa kwa kutumia alama za F1 zilizokokotwa kwa wastani wa jumla, na Mkondo B hutathminiwa kwa kutumia uwiano wa Pearson. Miongoni mwa modeli, xlm-roberta-base hupata mara kwa mara utendaji bora katika mikondo yote, ikionyesha ufanisi wake katika kazi za uainishaji wa hisia za lugha nyingi.

LLaMA 3.3 pia inaonyesha utendaji imara, ikipendekeza uwezo wake wa kujumlisha kwa ufanisi katika kazi mbalimbali. Kinyume chake, bert-base-multilingual-cased na distilbert-base-multilingual-cased hupata matokeo ya wastani. Wakati huo huo, emotion-english-distilroberta-base, ambayo imefunzwa hasa kwenye data ya Kiingereza, inabaki nyuma inapotathminiwa katika mazingira ya lugha nyingi. Matokeo haya yanaangazia umuhimu wa mafunzo ya awali kati ya lugha na muundo wa modeli ya lugha nyingi katika kufikia utendaji imara katika kazi za uainishaji wa hisia.

## 5.2 Ufanisi wa Mbinu za Pamoja

Tunalinganisha utendaji wa mikakati miwili ya pamoja, upigaji kura wa wengi na kanuni ya AU, katika mikondo yote, kama inavyoonyeshwa katika Jedwali 2. Kanuni ya AU inapata matokeo bora katika Mkondo A na Mkondo C, ikiwa na wastani wa alama za F1 macro za 0.4997 na 0.4619, mtawalia, ikionyesha usikivu ulioboreshwa katika kutambua lebo nyingi za hisia. Wakati huo huo, upigaji kura wa wengi unatoa uwiano wa juu zaidi wa Pearson katika Mkondo B (0.5827), ukipendekeza utendaji imara zaidi katika kutabiri ukali wa hisia. Matokeo haya yanaonyesha kwamba ingawa kanuni ya AU inafaa zaidi kwa kazi za uainishaji wa lebo nyingi, upigaji kura wa wengi unaweza kufaa zaidi kwa kunasa vipimo endelevu vya hisia.

Aidha, Jedwali 3 linaonyesha kuwa mkusanyiko unafanya vizuri zaidi mara kwa mara kwenye lebo ya 'joy' katika mikondo yote, ukifikia wastani wa juu zaidi wa alama za F1 Macro katika Mkondo A (0.7554) na Mkondo C (0.7263), na uwiano wa juu zaidi wa wastani wa Pearson katika Mkondo B (0.6889). Hisia kama vile 'sadness', 'anger', na 'fear' pia hutoa matokeo imara, wakati 'disgust' na hasa 'surprise' zinaonyesha alama za chini kiasi, hasa katika Mkondo B. Matokeo haya yanaonyesha uwezo wa mkusanyiko katika kutambua hisia maarufu kama 'joy' na 'sadness', lakini yanaangazia changamoto katika kushughulikia hisia zenye maonyesho ya hila zaidi au yenye utata.

## 5.3 Utendaji wa Jumla wa Mfumo

Jedwali 4 linaonyesha athari inayoongezeka hatua kwa hatua ya kila mbinu kwenye utendaji wa jumla wa mfumo katika mikondo yote mitatu. Tunaona kwamba kujumuisha uchakataji wa awali wa data pekee kunatoa maboresho madogo tu. Kinyume chake, ujalizaji data husababisha ongezeko la utendaji linalojulikana zaidi na thabiti katika kila mkondo. Mchanganyiko wa uchakataji awali na ujalizaji data husababisha mafanikio zaidi ya utendaji, ikionyesha ufanisi wa pembejeo za mafunzo zilizoboreshwa na zilizo na anuwai. Mchanganyiko huu unathibitika kuwa muhimu hasa katika mazingira ya lugha nyingi, ambapo tofauti katika ubora wa maandishi na muundo kati ya lugha inaweza kuwa kubwa.

Jedwali la 1: Matokeo ya ulinganisho wa modeli inayotegemea Transformer.

p05-01.png

Jedwali la 2: Matokeo ya modeli za pamoja.

p05-02.png

Jedwali la 3: Utendaji wa pamoja kwa kila lebo ya hisia.

p05-03.png

Alama za juu zaidi hupatikana kupitia mbinu ya pamoja, ikifikia 0.4997 katika Mkondo A, 0.5827 katika Mkondo B, na 0.4619 katika Mkondo C. Ujifunzaji wa pamoja hutumia kwa ufanisi nguvu za kukamilishana za kila modeli binafsi, ukifidia udhaifu wao na kupunguza hatari ya ufaafu kupita kiasi kwa lugha maalum au lebo za hisia.

## 5.4 Uwasilishaji

Kwa sababu ya vikwazo vya muda na mapungufu ya uwasilishaji, hatukuweza kuwasilisha modeli yenye utendaji bora zaidi iliyotambuliwa katika utafiti huu. Ni muhimu kutambua kwamba modeli zote zilizowasilishwa zilifunzwa kwa kutumia seti ya mafunzo + maendeleo iliyounganishwa, ilhali modeli zilizoripotiwa katika uchambuzi wetu zilifunzwa kwenye seti ya mafunzo na kutathminiwa kwenye seti ya maendeleo kwa madhumuni ya ulinganishaji pekee.

Modeli zote zilizowasilishwa zilitumia mbinu za uchakataji wa awali na uongezaji data. Kwa Mkondo A, tuliwasilisha mkusanyiko wa Kanuni ya AU unaojumuisha xlm-roberta-base (Conneau et al., 2020), j-hartmann/emotion-english-distilroberta-base (Hartmann, 2021), na llama3.3 (Meta AI, 2024). Kwa Mkondo B na Mkondo C, tuliwasilisha xlm-roberta-base kivyake kama modeli yetu ya mwisho.

Matokeo katika Jedwali 5 yanaonyesha utendaji tofauti katika kazi zote tatu na lugha nyingi, yakionyesha uwezo na vikwazo vya mfumo wetu wa uainishaji wa hisia za lugha nyingi. Katika Mkondo A, mfumo ulipata alama zikianzia 0.1399 hadi 0.7083. Kwa dhahiri, Kiafrikana (afr) kilipata alama ya 0.5512, kikipata nafasi ya juu kiasi ya 11, ambayo inakiweka miongoni mwa lugha zenye utendaji bora. Kinyume chake, baadhi ya lugha kama vile Emakhuwa (vmw) na Kiyoruba (yor) zilionyesha utendaji wa chini, zikiwa na alama za 0.1399 na 0.225, mtawalia. Matokeo haya yanaangazia uwezo imara wa mfumo katika lugha zenye rasilimali nyingi au zinazoungwa mkono kwa kiasi, huku pia yakisisitiza changamoto zinazoendelea katika kufikia utendaji thabiti kwa lugha zenye rasilimali chache.

Katika mkondo huu, mfumo ulipata alama za uwiano wa Pearson kuanzia 0.3321 hadi 0.7817. Ni vyema kutambua, Kiukreni (ukr) kilipata alama ya 0.5365, na kufikia nafasi ya juu ya 9 kati ya lugha zilizoshiriki. Kirusi (rus) kilipata alama ya juu zaidi ya 0.7817, ikionyesha uwezo imara wa mfumo katika kushughulikia kazi za ukali wa hisia kwa lugha fulani. Hata hivyo, utendaji ulitofautiana kwa kiasi kikubwa katika lugha mbalimbali, ikidokeza kwamba uundaji sahihi wa modeli za ukali wa hisia endelevu unasalia kuwa changamoto zaidi ikilinganishwa na uainishaji wa lebo nyingi.

Jedwali 4: Utendaji wa jumla wa mfumo kwenye seti ya dev.

p06-01.png

Jedwali 5: Matokeo ya cheo.

p06-02.png

Katika mkondo C, mbinu yetu ya kati ya lugha inapimwa kwenye lugha ambazo hazina data zoezi za moja kwa moja. Utendaji katika mkondo huu unaonyesha masafa yenye matumaini, na alama kutoka 0.0423 hadi 0.8578. Ni vyema kutambua, Kiamhari (amh), Kichina (chn), Kihindi (hin), Kimarathi (mar), Kireno cha Brazil (ptbr), Kirusi (rus), na Kiukraini (ukr) vilishika nafasi ya tatu katika Mkondo C, ikionyesha nguvu ya modeli yetu katika kuhamisha lebo za hisia kati ya lugha.

## 6 Hitimisho

Katika utafiti huu, tuliwasilisha mfumo mmoja wa lugha nyingi wa uainishaji wa hisia, uliotathminiwa katika mikondo mitatu tofauti: uainishaji wa lebo nyingi, urejeleaji wa ukali wa hisia, na ujumlishaji kati ya lugha. Matokeo yetu ya majaribio yanaonyesha kuwa kuchanganya modeli nyingi zenye msingi wa Transformer na usindikaji wa data wa kimkakati, uongezaji, na mafunzo ya mkusanyiko kunaboresha kwa kiasi kikubwa utendaji wa mfumo. Miongoni mwa vipengele hivi, mbinu ya mkusanyiko ilionekana kuwa na ufanisi hasa, ikizishinda modeli binafsi mara kwa mara kwa kutumia nguvu zao za kukamilishana. Ujumuishaji huu uliboresha uthabiti katika lugha zote na kuangazia umuhimu wa utofauti wa modeli na uboreshaji wa data kwa utambuzi wa hisia za lugha nyingi.

Licha ya maendeleo haya, changamoto kadhaa zimesalia. Utabiri wa ukali wa hisia unaendelea kuonyesha tofauti katika lugha zote, na utendaji katika mazingira yenye rasilimali chache bado unazuiliwa na uhaba wa data na utofauti wa lugha. Ili kushughulikia masuala haya, utafiti wa siku zijazo unaweza kuchunguza mikakati ya kisasa zaidi ya ujalizaji data kama vile tafsiri-nyuma kati ya lugha zinazohusiana, uandishi upya wa kizalishaji, au mafunzo ya kishindani. Hatimaye, kujumuisha mafunzo ya awali yanayobadilika kwa kikoa au adapta mahususi kwa lugha kunaweza kuboresha zaidi usikivu wa modeli kwa tofauti ndogondogo za kitamaduni na za kiisimu.

## Maelezo

∗ Corresponding author: 

1 https://github.com/UB-Tel-U/semeval-2025-task-11

2 https://huggingface.co/google-bert/bert-base-multilingual-cased

3 https://huggingface.co/distilbert/distilbert-base-multilingual-cased

4 https://huggingface.co/FacebookAI/xlm-roberta-base

5 https://huggingface.co/j-hartmann/emotion-english-distilroberta-base

6 https://huggingface.co/meta-llama/Llama-3.3-70B-Instruct

## Marejeo

Łukasz Augustyniak, Szymon Woźniak, Marcin Gruza, Piotr Gramacki, Krzysztof Rajda, Mikołaj Morzy, and Tomasz Kajdanowicz. 2023. Massively multilingual corpus of sentiment datasets and multi-faceted sentiment classification benchmark. In Proceedings of the 37th International Conference on Neural Information Processing Systems, NIPS '23, Red Hook, NY, USA. Curran Associates Inc.

Jeremy Barnes. 2023. Sentiment and emotion classification in low-resource settings. In Proceedings of the 13th Workshop on Computational Approaches to Subjectivity, Sentiment, & Social Media Analysis, pages 290–304, Toronto, Canada. Association for Computational Linguistics.

Tadesse Destaw Belay, Israel Abebe Azime, Abinew Ali Ayele, Grigori Sidorov, Dietrich Klakow, Philip Slusallek, Olga Kolesnikova, and Seid Muhie Yimam. 2025a. Evaluating the capabilities of large language models for multi-label emotion understanding. In Proceedings of the 31st International Conference on Computational Linguistics, pages 3523–3540, Abu Dhabi, UAE. Association for Computational Linguistics.

Tadesse Destaw Belay, Israel Abebe Azime, Abinew Ali Ayele, Grigori Sidorov, Dietrich Klakow, Philip Slusallek, Olga Kolesnikova, and Seid Muhie Yimam. 2025b. Evaluating the capabilities of large language models for multi-label emotion understanding. In Proceedings of the 31st International Conference on Computational Linguistics, pages 3523–3540, Abu Dhabi, UAE. Association for Computational Linguistics.

Sari Dewi Budiwati, Tirana Fatyanosa, Mahendra Data, Dedy Rahman Wijaya, Patrick Adolf Telnoni, Arie Ardiyanti Suryani, Agus Pratondo, and Masayoshi Aritsugi. 2021. To optimize, or not to optimize, that is the question: TelU-KU models for WMT21 large-scale multilingual machine translation. In Proceedings of the Sixth Conference on Machine Translation, pages 387–397, Online. Association for Computational Linguistics.

Vitor Carreira. 2017. emoji: Emoji for python. https://pypi.org/project/emoji/. Version 2.10.0.

Long Cheng, Qihao Shao, Christine Zhao, Sheng Bi, and Gina-Anne Levow. 2024. TEII: Think, explain, interact and iterate with large language models to solve cross-lingual emotion detection. In Proceedings of the 14th Workshop on Computational Approaches to Subjectivity, Sentiment, & Social Media Analysis, pages 495–504, Bangkok, Thailand. Association for Computational Linguistics.

Alexis Conneau, Kartikay Khandelwal, Naman Goyal, Vishrav Chaudhary, Guillaume Wenzek, Francisco Guzmán, Edouard Grave, Myle Ott, Luke Zettlemoyer, and Veselin Stoyanov. 2020. Unsupervised cross-lingual representation learning at scale. arXiv preprint arXiv:1911.02116.

Jacob Devlin, Ming-Wei Chang, Kenton Lee, and Kristina Toutanova. 2019. Bert: Pre-training of deep bidirectional transformers for language understanding. arXiv preprint arXiv:1810.04805.

Jan Hartmann. 2021. Emotion english distilroberta base. https://huggingface.co/j-hartmann/emotion-english-distilroberta-base.

Quentin Lhoest, Albert Villanova del Moral, Yacine Jernite, Abhishek Thakur, Patrick von Platen, Suraj Patil, Julien Chaumond, Mariama Drame, Julien Plu, Victor Sanh, and Thomas Wolf. 2021. Datasets: A community library for natural language processing. In Proceedings of the 2021 Conference on Empirical Methods in Natural Language Processing: System Demonstrations, pages 175–184, Online and Punta Cana, Dominican Republic. Association for Computational Linguistics.

Edward Ma. 2019. NLP augmentation. https://github.com/makcedward/nlpaug.

Meta AI. 2024. Llama 3.3 - 70b instruct. https://huggingface.co/meta-llama/Llama-3.3-70B-Instruct.

Saif Mohammad, Felipe Bravo-Marquez, Mohammad Salameh, and Svetlana Kiritchenko. 2018. SemEval-2018 task 1: Affect in tweets. In Proceedings of the 12th International Workshop on Semantic Evaluation, pages 1–17, New Orleans, Louisiana. Association for Computational Linguistics.

Shamsuddeen Hassan Muhammad, Nedjma Ousidhoum, Idris Abdulmumin, Jan Philip Wahle, Terry Ruas, Meriem Beloucif, Christine de Kock, Nirmal Surange, Daniela Teodorescu, Ibrahim Said Ahmad, David Ifeoluwa Adelani, Alham Fikri Aji, Felermino D. M. A. Ali, Ilseyar Alimova, Vladimir Araujo, Nikolay Babakov, Naomi Baes, Ana-Maria Bucur, Andiswa Bukula, Guanqun Cao, Rodrigo Tufino Cardenas, Rendi Chevi, Chiamaka Ijeoma Chukwuneke, Alexandra Ciobotaru, Daryna Dementieva, Murja Sani Gadanya, Robert Geislinger, Bela Gipp, Oumaima Hourrane, Oana Ignat, Falalu Ibrahim Lawan, Rooweither Mabuya, Rahmad Mahendra, Vukosi Marivate, Andrew Piper, Alexander Panchenko, Charles Henrique Porto Ferreira, Vitaly Protasov, Samuel Rutunda, Manish Shrivastava, Aura Cristina Udrea, Lilian Diana Awuor Wanzare, Sophie Wu, Florian Valentin Wunderlich, Hanif Muhammad Zhafran, Tianhui Zhang, Yi Zhou, and Saif M. Mohammad. 2025a. Brighter: Bridging the gap in human-annotated textual emotion recognition datasets for 28 languages.

Shamsuddeen Hassan Muhammad, Nedjma Ousidhoum, Idris Abdulmumin, Seid Muhie Yimam, Jan Philip Wahle, Terry Ruas, Meriem Beloucif, Christine De Kock, Tadesse Destaw Belay, Ibrahim Said Ahmad, Nirmal Surange, Daniela Teodorescu, David Ifeoluwa Adelani, Alham Fikri Aji, Felermino Ali, Vladimir Araujo, Abinew Ali Ayele, Oana Ignat, Alexander Panchenko, Yi Zhou, and Saif M. Mohammad. 2025b. SemEval task 11: Bridging the gap in text-based emotion detection. In Proceedings of the 19th International Workshop on Semantic Evaluation (SemEval-2025), Vienna, Austria. Association for Computational Linguistics.

Irean Navas Alejo, Toni Badia, and Jeremy Barnes. 2020. Cross-lingual emotion intensity prediction. In Proceedings of the Third Workshop on Computational Modeling of People's Opinions, Personality, and Emotion's in Social Media, pages 140–152, Barcelona, Spain (Online). Association for Computational Linguistics.

Muhammad Kashif Nazir, Cm Nadeem Faisal, Muhammad Asif Habib, and Haseeb Ahmad. 2025. Leveraging multilingual transformer for multiclass sentiment analysis in code-mixed data of low-resource languages. IEEE Access, 13:7538–7554.

Adam Paszke, Sam Gross, Francisco Massa, Adam Lerer, James Bradbury, Gregory Chanan, Trevor Killeen, Zeming Lin, Natalia Gimelshein, Luca Antiga, Alban Desmaison, Andreas Kopf, Edward Yang, Zachary DeVito, Martin Raison, Alykhan Tejani, Srinath Chilamkurthy, Benoit Steiner, Lu Fang, Junjie Bai, and Soumith Chintala. 2019. Pytorch: An imperative style, high-performance deep learning library. In Advances in Neural Information Processing Systems 32 (NeurIPS 2019), pages 8024–8035.

Fabian Pedregosa, Gaël Varoquaux, Alexandre Gramfort, Vincent Michel, Bertrand Thirion, Olivier Grisel, Mathieu Blondel, Peter Prettenhofer, Ron Weiss, Vincent Dubourg, Jake Vanderplas, Alexandre Passos, David Cournapeau, Matthieu Brucher, Matthieu Perrot, and Édouard Duchesnay. 2011. Scikit-learn: Machine learning in python. Journal of Machine Learning Research, 12:2825–2830.

Hubert Plisiecki, Piotr Koc, Maria Flakus, and Artur Pokropek. 2024. Predicting emotion intensity in polish political texts: Comparing supervised models and large language models in a resource-poor language.

Jeff Reback, Wes McKinney, jbrockmendel, Joris Van den Bossche, Tom Augspurger, Phillip Cloud, Simon Hawkins, Gfyoung, Sinhrks, Maxwell Roeschke, et al. 2020. pandas-dev/pandas: Pandas. Zenodo.

Victor Sanh, Lysandre Debut, Julien Chaumond, and Thomas Wolf. 2019. Distilbert, a distilled version of bert: smaller, faster, cheaper and lighter. arXiv preprint arXiv:1910.01108.

Konstantinos Sechidis, Grigorios Tsoumakas, and Ioannis Vlahavas. 2011. On the stratification of multi-label data. In Machine Learning and Knowledge Discovery in Databases, pages 145–158, Berlin, Heidelberg. Springer Berlin Heidelberg.

Jason Wei and Kai Zou. 2019. EDA: Easy data augmentation techniques for boosting performance on text classification tasks. In Proceedings of the 2019 Conference on Empirical Methods in Natural Language Processing and the 9th International Joint Conference on Natural Language Processing (EMNLP-IJCNLP), pages 6382–6388, Hong Kong, China. Association for Computational Linguistics.

Thomas Wolf, Lysandre Debut, Victor Sanh, Julien Chaumond, Clement Delangue, Anthony Moi, Pierric Cistac, Tim Rault, Rémi Louf, Morgan Funtowicz, and Jamie Brew. 2020. Transformers: State-of-the-art natural language processing. In Proceedings of the 2020 Conference on Empirical Methods in Natural Language Processing: System Demonstrations, pages 38–45. Association for Computational Linguistics.

Selim F. Yilmaz, E. Batuhan Kaynak, Aykut Koç, Hamdi Dibeklioğlu, and Suleyman Serdar Kozat. 2023. Multi-label sentiment analysis on 100 languages with dynamic weighting for label imbalance. IEEE Transactions on Neural Networks and Learning Systems, 34(1):331–343.

Wenhao Ying, Rong Xiang, and Qin Lu. 2019. Improving multi-label emotion classification by integrating both general and domain-specific knowledge. In Proceedings of the 5th Workshop on Noisy User-generated Text (W-NUT 2019), pages 316–321, Hong Kong, China. Association for Computational Linguistics.

Yiqun Zhang, Xiaocui Yang, Xingle Xu, Zeran Gao, Yijie Huang, Shiyi Mu, Shi Feng, Daling Wang, Yifei Zhang, Kaisong Song, and Ge Yu. 2024. Affective computing in the era of large language models: A survey from the nlp perspective.

Chuanjun Zhao, Meiling Wu, Xinyi Yang, Wenyue Zhang, Shaoxia Zhang, Suge Wang, and Deyu Li. 2024. A systematic review of cross-lingual sentiment analysis: Tasks, strategies, and prospects. ACM Comput. Surv., 56(7).

Mu Zhu. 2013. When is the majority-vote classifier beneficial? Cornell University.

## A Kiambatisho

Ingizo la bila mifano lililotumika kwa mikondo yote linawasilishwa katika Jedwali la 6. Maingizo hayo mawili yanatofautiana katika undani wa uainishaji na muundo wa matokeo. Ingizo la kwanza (Mkondo A na C) linapeana lebo za hisia pekee, likizalisha orodha rahisi iliyotenganishwa kwa koma, wakati la pili (Mkondo B) linajumuisha alama za ukali (0-3) kwa kila hisia iliyotambuliwa. La kwanza linatoa uainishaji jozi (hisia ipo au haipo), wakati la pili linakamata ukali wa hisia, likitoa uchambuzi wa hisia bora zaidi. Kwa sababu hiyo, ingizo la kwanza linafaa kwa utambuzi wa hisia za jumla, wakati la pili linalenga uchambuzi wa hisia wa kina, likikamata aina na ukali wa hisia.

p09-01.png

Jedwali la 6: Ingizo la bila mifano lililotumika katika mikondo yote.
