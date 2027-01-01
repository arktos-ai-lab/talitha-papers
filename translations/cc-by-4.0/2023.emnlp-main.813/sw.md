> Machine translation (sw) of "XLM-V: Overcoming the Vocabulary Bottleneck in Multilingual Masked Language Models" by Davis Liang, Hila Gonen, Yuning Mao, Rui Hou, Naman Goyal, Marjan Ghazvininejad, Luke Zettlemoyer, Madian Khabsa, https://aclanthology.org/2023.emnlp-main.813/, licensed Creative Commons Attribution 4.0 International (https://creativecommons.org/licenses/by/4.0/). Translation by Ernst van Gassen (Arktos AI Lab), made with open models (fix-deepseek-v4-pro, fix-mistral-small3.2-24b, fix-qwen3.5-397b, fix-qwen3.6-27b, glossary, madlad-7b, qwen3.6-27b, rescue-deepseek-v4-pro-bank); checked against the original by automated review, and sentences with errors were replaced by another open-model translation; not reviewed by a human; changes were made.

## XLM-V: Kushinda Kikwazo cha Msamiati katika Modeli za Lugha Zilizoficha Maneno za Lugha Nyingi

Davis Liang, Hila Gonen, Yuning Mao, Rui Hou, Naman Goyal, Marjan Ghazvininejad, Luke Zettlemoyer, Madian Khabsa

**Taasisi**  
Davis Liang  
Hila Gonen  
Yuning Mao  
Rui Hou  
Naman Goyal  
Marjan Ghazvininejad  
Luke Zettlemoyer  
Madian Khabsa  
Meta AI

## Muhtasari

Modeli kubwa za lugha nyingi kwa kawaida hutegemea msamiati mmoja unaoshirikiwa katika lugha 100+. Modeli hizi zinapoongezeka kwa idadi ya vigezo na kina, ukubwa wa msamiati umebakia bila kubadilika kwa kiasi kikubwa. Kikwazo hiki cha msamiati kinazuia uwezo wa uwakilishi wa modeli za lugha nyingi kama XLM-R. Katika makala hii, tunatanguliza mbinu mpya ya kupanua hadi misamiati mikubwa sana ya lugha nyingi kwa kupunguza ushirikishwaji wa vipashio msingi kati ya lugha zenye mwingiliano mdogo wa kimsamiati na kugawa uwezo wa msamiati ili kufikia ufunikaji wa kutosha kwa kila lugha binafsi. Uundaji vipashio msingi kwa kutumia msamiati wetu kwa kawaida una maana zaidi kimsemantiki na ni mfupi ikilinganishwa na XLM-R. Kwa kutumia msamiati huu ulioboreshwa, tunafunza XLM-V, modeli ya lugha nyingi yenye msamiati wa vipashio msingi milioni moja. XLM-V inaishinda XLM-R kwenye kila kazi tuliyoifanyia majaribio kuanzia makisio ya lugha asilia (XNLI), kujibu maswali (MLQA, XQuAD, TyDiQA), hadi utambuzi wa huluki zenye majina (WikiAnn). XLM-V ni bora hasa kwenye kazi za lugha yenye rasilimali chache na inashinda XLM-R kwa 11.2% na 5.8% kamili kwenye MasakhaNER na Americas NLI, mtawalia.

## 1 Utangulizi

Ingawa modeli za lugha nyingi zimeongezeka katika idadi ya vigezo na kina kadri muda unavyopita, ukubwa wa msamiati kwa kiasi kikubwa umebaki bila kubadilika: mBART (vigezo 680M; Liu et al. 2020), XGLM (vigezo 7.5B, Lin et al. 2021), XLM-R XXL (vigezo 10.7B; Goyal et al. 2021), mT5 XXL (vigezo 13B; Xue et al. 2020); na BLOOM (vigezo 176B; Scao et al. 2022) zote zinashiriki ukubwa uleule wa msamiati wa vipashio msingi 250K kama XLM-R base (Conneau et al., 2019), modeli yenye vigezo 250M.

Kwa modeli kama mT5 na XLM-R, msamiati huu wa 250K unashirikiwa katika lugha 100+. Tukiondoa vipashio msingi vinavyoshirikiwa, hii inasababisha wastani wa vipashio msingi 2,500 vya kipekee kwa kila lugha, jambo linalotia shaka uwezo wa msamiati kuwakilisha uteuzi mbalimbali wa lugha ambazo zilikusudiwa kufanywa modeli. Kwa mfano, kuna herufi 8,105 katika Jedwali la Herufi za Kichina za Kawaida za Jumla na zaidi ya herufi 100,000 za kipekee kwa jumla; idadi ya maneno ya Kichina yanayotumiwa kwa kawaida (yanayojumuisha herufi nyingi) ni kubwa zaidi (Wikipedia, 2023). Kwa hakika, kazi za awali tayari zimeonyesha kwamba kikwazo hiki cha msamiati kinazuia utendaji wa modeli za lugha nyingi kwenye kujibu maswali na uwekaji lebo wa mfuatano ambapo uelewa wa kina wa kiwango cha kipashio msingi na kiwango cha mfuatano ni muhimu (Wang et al., 2019).

Katika makala hii, tunaunda msamiati mkubwa wa lugha nyingi kwa kuzingatia kanuni mbili za msingi: (1) misamiati inaweza kuboreshwa kwa kupunguza mkazo wa ushirikishwaji wa vipashio msingi kati ya lugha zenye mwingiliano mdogo wa msamiati na (2) ugawaji sahihi wa uwezo wa msamiati kwa lugha binafsi ni muhimu kwa kuhakikisha kwamba lugha mbalimbali zinawakilishwa vizuri. Kisha, tunaonyesha kwamba msamiati wetu mpya unaonyesha sifa nzuri ikiwemo uwezo wa kutoa mara kwa mara ugawaji wa vipashio msingi wenye maana ya kisemantiki huku ukipunguza ugawaji wa kupita kiasi kwa lugha zenye rasilimali chache. Hatimaye, tunawasilisha XLM-V, modeli ya kwanza ya lugha nyingi yenye msamiati wa vipashio msingi milioni moja, iliyofunzwa kwenye TB 2.5 za data kutoka Common Crawl (Conneau et al., 2019).

Michango yetu kuu ni kama ifuatavyo:

Katika Sehemu ya 3, tunawasilisha mbinu yetu ya kuunda misamiati mikubwa ya lugha nyingi. Hasa, tunaboresha algoriti ya upangaji makundi ya lugha kutoka Chung et al. (2020) kwa kuunda uwakilishi bora wa vekta kwa lugha binafsi na kutumia Zheng et al. (2021) kuboresha ugawaji wa uwezo wa msamiati kwa kila kundi.

Katika Sehemu ya 5, tunaonyesha kuwa XLM-V inazidi misingi linganishi yenye ukubwa sawa wa msamiati kwenye XNLI. Zaidi ya hayo, XLM-V inazidi XLM-R kwenye kila kazi ya uelewaji wa lugha nyingi tuliyoifanyia majaribio (ikijumuisha XNLI, WikiAnn, MLQA, XQuAD, na TyDiQA) kwa wastani wa pointi 3.5 kamili. XLM-V inafanya vizuri hasa kwenye seti za data za tathmini zenye rasilimali chache kama AmericasNLI na MasakhaNER, ikizidi XLM-R kwa usahihi kamili wa 5.8% na F1 kamili ya 11.2%, mtawalia.

Hatimaye, katika Sehemu ya 6, tunatoa mifano na uchanganuzi wa kiidadi ili kulinganisha msamiati wetu mpya na misingi mbalimbali. Muhimu zaidi, tunatoa ushahidi unaoonyesha kuwa kupanua msamiati zaidi ya vipashio msingi 1M kunaweza kuharibu utendaji kwenye kazi za mkondo wa chini.

## 2 Usuli

## 2.1 Sentencepiece

Modeli ya Lugha ya Unigram (ULM) kutoka kwa Kudo na Richardson (2018) ni algoriti maarufu ya ugawaji wa sehemu ya neno inayotumika kuunda misamiati. ULM huanza na msamiati mkubwa wa awali ambao hupunguzwa kwa kurudia ili kuongeza uwezekano wa korasi ya mafunzo (chini ya modeli ya lugha ya unigram ya vipashio msingi) hadi idadi ya vipashio msingi ishuke chini ya kizingiti fulani cha ukubwa wa msamiati kilichoamuliwa awali, |V|. Wakati wa uundaji vipashio, ULM hutambua ugawaji unaowezekana zaidi wa mfuatano kupitia algoriti ya Viterbi (Viterbi, 1967). Mbinu hii inatumiwa na XLM-R na kazi yetu.

## 2.2 Upangaji makundi

Chung et al. (2020) walipendekeza mbinu ya uundaji wa msamiati wa lugha nyingi inayosawazisha usawa kati ya kuboresha ushiriki wa sehemu ya neno kati ya lugha na hitaji la uwakilishi imara wa lugha binafsi.

Utaratibu wao wa kujenga msamiati wa lugha nyingi una hatua kadhaa. Kwanza, waandishi hufunza modeli za sentencepiece binafsi kwa kila lugha: kwa kila lugha l katika seti ya lugha L, msamiati V<sup>l</sup> unazalishwa. Kisha, wanaunda msamiati wa pamoja V<sup>L</sup> kwa kuchukua muungano wa kila msamiati mahususi wa lugha, V<sup>L</sup> = ∪<sub>l∈L</sub>V<sup>l</sup>. Ifuatayo, kwa kila lugha l, wanaunda vekta ya jozi v<sup>l</sup> yenye ukubwa |V<sup>L</sup>| ambayo inawakilisha msamiati wa l. Kila sehemu ya v<sup>l</sup> inalingana na sehemu ya neno katika V<sup>L</sup>. Kwa maneno mengine, vekta jozi v<sup>l</sup> ina 1 inayolingana na kila sehemu ya neno iliyopo katika msamiati wa l. Mchoro wa hatua hii unaonyeshwa katika Kielelezo 1. Kisha, waandishi hukusanya vekta za jozi ili kuweka pamoja lugha zinazofanana kimsamiati. Hatimaye, wanaunda msamiati kwa kila kundi na kuunganisha misamiati ya kila kundi pamoja ili kuunda msamiati mmoja wa lugha nyingi.

## 2.3 Ugawaji wa msamiati

Zheng et al. (2021) walipendekeza wastani wa uwezekano wa logariti (ALP) ili kutathmini uwezo wa msamiati kuwakilisha lugha fulani. Hasa, kwa kuzingatia korasi ya lugha moja inayoundwa na sentensi D<sub>i</sub> = {s<sub>1</sub>, ..., s<sub>|Di|</sub>} kutoka lugha ya i-th na iliyogawanywa vipashio kwa msamiati V, wastani wa uwezekano wa logariti unafafanuliwa kama;

p02-01.png

ambapo s<sup>k</sup><sub>j</sub> ni sehemu ya neno ya k-th ya sentensi s<sub>j</sub> na p<sub>uni</sub>(·) ni usambazaji wa unigramu uliohesabiwa kwenye korasi ya lugha moja D<sub>i</sub>. Waandishi kwanza wanaonyesha kuwa ALP ina uhusiano wa juu na utendaji wa kazi za mkondo wa chini na kisha wanapendekeza algoriti ya ulafi ili kubaini uwezo unaotakiwa wa msamiati kwa lugha binafsi katika msamiati wa lugha nyingi.

## 3 Mbinu

## 3.1 Kujenga msamiati

Katika kifungu hiki kidogo, tunaelezea mbinu yetu ya kujenga misamiati ya lugha nyingi. Kwa kiwango cha juu, sisi (1) tunafunza modeli za sentencepiece za lugha moja (SPM) kwa kila lugha katika seti yetu ya data kwa kutumia algoriti ya Unigram Language Model (ULM) (Kudo na Richardson, 2018), (2) tunatumia misamiati ya kila lugha kujenga vekta za uwakilishi wa msamiati kwa kila lugha, (3) tunapanga katika makundi vekta za uwakilishi wa msamiati kwa kutumia K-Means, tunagawanya uwezo wa msamiati kwa kila kundi kwa kutumia ALP, na kisha tunajenga misamiati ya kila kundi kwa kutumia algoriti ya ULM, na (4) tunaunda msamiati wa mwisho wa lugha nyingi kwa kuchukua muungano wa misamiati ya kila kundi.

## Mafunzo ya SPM za lugha moja

Ili kupata data ya kujenga msamiati, tunafanya sampuli kwa jotoridi t = 2 ili kuchukua sampuli ya mistari bilioni 1 ya maandishi kutoka CC100 (tukiongeza sampuli za lugha zenye rasilimali chache na kupunguza sampuli za data kutoka lugha zenye rasilimali nyingi). Kisha, kwa kila lugha katika CC100, tunafunza modeli ya sentencepiece mahususi kwa lugha yenye ukubwa wa msamiati wa 30,000 (kwa kila lugha) kwa kutumia data hii.

p03-01.png

Jedwali la 1: Matokeo ya upangaji makundi ya msamiati kwa XLM-V yenye idadi ya makundi k = 8 na uwezo wa jumla wa msamiati wa 1M.

p03-02.png

Kielelezo cha 1: Sawa na Chung et al. (2020), sisi pia tunatumia misamiati ya sentencepiece ya kila lugha kama "alama ya vidole ya msamiati" kwa upangaji makundi. Hata hivyo, badala ya kutumia vekta za jozi, tunatumia uwezekano wa logi wa unigram badala yake.

## Kujenga alama za vidole za msamiati

Kisha tunajenga uwakilishi wa vekta wa kila lugha kwa kutumia misamiati ya kila lugha kama inavyoonyeshwa katika Kielelezo cha 1. Tofauti na Chung et al. (2020), ambapo lugha inawakilishwa na vekta ya jozi iliyo na 1 inayolingana na kila sehemu ya neno iliyopo katika msamiati wa lugha hiyo, sisi badala yake tunatumia uwezekano hasi wa logi kwamba kila kipashio msingi kinaonekana katika korasi ya lugha moja ya lugha husika. Tunadhania kwamba kupima kila kipashio msingi kwa uwezekano wake wa kutokea kunawakilisha vyema alama ya vidole ya msamiati ya lugha.

## Upangaji makundi na ugawaji wa uwezo

Ifuatayo, tunaunda makundi ya lugha na kufunza modeli za sentencepiece kwa kila kundi ili kuzuia ushirikishwaji wa msamiati kati ya lugha zisizofanana kimsamiati. Kabla ya kufunza modeli za sentencepiece kwa kila kundi, tunahitaji kwanza kuamua ukubwa wa msamiati, au uwezo wa msamiati, wa kugawa kwa kila kundi. Kwa bahati mbaya, tuligundua kuwa mbinu ya kugawa uwezo wa msamiati iliyotumiwa na Chung et al. (2020) (yaani, kwa uwiano wa muungano wa seti za misamiati ya kila lugha katika kila kundi) ilisababisha makundi kadhaa kuwa na uwezo duni wa msamiati. Kwa mfano, kundi c<sub>2</sub> katika Jedwali 1 (kundi dogo lenye lugha mbalimbali kimsamiati: Kichina Kilichorahisishwa, Kichina cha Jadi, na Kijapani), lilipewa uwezo wa vipashio msingi 28,593 tu.

Badala yake, tunatumia mgawanyo wa uwezo wa msamiati kwa kila lugha (Zheng et al., 2021) ulioboreshwa kwa seti ya data ya CC100. Kwa kufanya hivyo, uwezo wa msamiati uliogawiwa kwa c<sub>2</sub> uliongezwa hadi 102,722. Kwa kila lugha ya mkia (yenye rasilimali chache) ambayo haikushughulikiwa katika Zheng et al. (2021), tunagawia bajeti ya msamiati ya vipashio msingi 2,000. Badala ya kutumia mgao wa msamiati moja kwa moja, tunachukua thamani zao linganishi na kuzirekebisha ili zijumlishe hadi uwezo wa msamiati wa chaguo letu (k.m. 1M, 2M, n.k.). Hatimaye, tunafanya upangaji makundi wa K-Means kwa k = 8, kwa kuzingatia majaribio kutoka Chung et al. (2020) yanayoonyesha kuwa k = 8 husababisha utendaji bora kwenye kazi za mkondo wa chini. Tunatarajia idadi bora ya makundi itofautiane si kwa kuzingatia idadi ya lugha bali utambulisho wa lugha hizo na ufanano wao husika kati yao.

## Msamiati wa mwisho

Kwa kila kundi linalotokana, tunafunza modeli za sentencepiece kwa kila kundi na kuchanganya misamiati ya kila kundi kuwa msamiati mmoja wa lugha nyingi. Msamiati wa mwisho una vipashio msingi 901,629 (vipashio msingi 98,371 vilivyobaki vimepishana kati ya makundi 8), ikimaanisha kuwa kwa wastani zaidi ya 90% ya vipashio msingi vilivyojifunzwa katika kila kundi ni vya kipekee.

## 3.2 Kufunza modeli

Ili kufunza awali modeli yetu, tunafuata utaratibu ule ule wa mafunzo kutoka XLM-R (Conneau et al., 2019). Hasa, tunatumia seti ya data ya CC100 yenye jotoridi ya sampuli ya 0.3 ili kuongeza idadi ya mifano ya lugha zenye rasilimali chache na za kati inayoonekana wakati wa mafunzo. Tunatumia kiboreshaji cha Adam (Kingma na Ba, 2014) chenye vigezo chaguomsingi vya (β<sub>1</sub>, β<sub>2</sub>) na ϵ vya (0.9, 0.98) na 1e-6, mtawalia. Tunatumia kiwango cha kujifunza cha 6e-4, upashaji joto wa hatua 15,000, ukubwa wa kundi wa 8,192 uliosambazwa kwenye GPU 256 za A100, na tunafunza kwa jumla ya marudio 1.5M. Kila kundi lina mifano iliyounganishwa hadi kufikia urefu wa juu wa mfuatano wa 512. Tunafunza awali modeli kwa kutumia kazi ya Modeli ya Lugha yenye Maneno Yaliyofichwa (MLM) (Devlin et al., 2018) kwa kiwango sanifu cha ufichaji cha 15%.

Kuongeza ukubwa wa msamiati kunaweza kuongeza kwa kiasi kikubwa muda wa mafunzo ya awali kutokana na tabaka la softmax lenye mahitaji makubwa ya kikokotozi. Ili kukabiliana na hili, kazi za awali zimetumia mbinu za kukadiria kama vile softmax inayobadilika (Baevski na Auli, 2018) na pembejeo zinazobadilika (Joulin et al., 2017). Hata hivyo, tuligundua kuwa mbinu hizi zinahitaji kiasi kikubwa cha urekebishaji na zilisababisha muunganiko wa polepole na kuongezeka kwa ukosefu wa uthabiti wa mafunzo. Katika makala hii, tunafanya mafunzo ya awali bila hila zozote za kukadiria, tukibainisha kuwa mbinu hii inaweza isiwezekane wakati msamiati unapanuliwa zaidi ya 2M.

## 4 Mpangilio wa majaribio

## 4.1 Misingi ya Ulinganisho

Mbali na kufunza XLM-V, pia tunaunda misingi kadhaa ili kulinganisha modeli yetu dhidi yake. Ili kuunda misingi yetu, kwanza tunaunda misamiati husika na kisha tunafanya mafunzo ya awali ya visimbaji vya Transformer (tabaka 12, sawa na msingi wa XLM-R) kwa kutumia misamiati hii. Kwa sehemu iliyobaki ya makala, tutatumia majina yafuatayo kurejelea msamiati na modeli kwa kubadilishana.

## XLM-R (250K)

Msamiati wa XLM-R unaundwa kwa kutumia utaratibu uleule kutoka (Conneau et al., 2019) kwa kutumia algoriti ya ULM iliyoelezwa katika Sehemu ya 2 kwenye korasi ya mistari bilioni 1 ya maandishi yaliyochukuliwa kutoka CC100. Matokeo yake ni msamiati wa lugha nyingi wenye vipashio msingi 250,002. Kwa majaribio yetu, tunatumia tena kwa urahisi modeli ya sentencepiece ya XLM-R inayopatikana hadharani na modeli iliyohifadhiwa iliyofunzwa awali kutoka fairseq (Ott et al., 2019).

## XLM-R (1M)

Tunaunda msamiati wa vipashio msingi 1M kwa kufuata mbinu sawa na XLM-R (250K) kwa uwezo ulioongezeka wa msamiati.

## Chung et al. (2020) (1M)

Tunaunda msamiati wa vipashio msingi 1M kwa kutumia mbinu ya upangaji makundi ya msamiati kutoka Chung et al. 2020 kama ilivyoelezwa katika Sehemu ya 2.

## 4.2 Seti za Data

CC100 (Conneau et al., 2019) ni korasi ya lugha nyingi iliyoundwa kutoka nakala moja ya data ya Common Crawl kwa Kiingereza na nakala kumi na mbili za data kwa lugha nyingine zote. Korasi inayotokana ina data ya TB 2.5 iliyogawanywa kati ya lugha 116. Tunatumia seti hii ya data kwa ajili ya kuunda misamiati na kufunza modeli zetu awali pekee.

FLoRes-200 (Goyal et al., 2022) ni korasi ya tathmini inayojumuisha sentensi 3,001 zilizotolewa kutoka makala 842 za Wikipedia ya Kiingereza na inayoshughulikia mada na vikoa mbalimbali tofauti. Sentensi hizi zimetafsiriwa katika lugha 200 na watafsiri wa kitaalamu kupitia mchakato uliodhibitiwa kwa uangalifu.

XNLI (Conneau et al., 2018) huuliza kama sentensi ya kauli inathibitisha kimantiki, inapingana, au haina upande wowote kuelekea sentensi ya dhana. Data ya Kiingereza iliyokusanywa na umati inatafsiriwa katika lugha nyingine 10 na watafsiri binadamu wa kitaalamu na kutumika kwa tathmini, huku data ya Multi-Genre Natural Language Inference Corpus (MultiNLI) (Williams et al., 2018) ikitumika kwa mafunzo.

MLQA (Lewis et al., 2019) ni seti ya data ya tathmini ya QA iliyoundwa kwa kuchimba sentensi za lugha lengwa ambazo zinalingana na sentensi za Kiingereza kutoka Wikipedia, kukusanya ufafanuzi kwa umati kwa Kiingereza, na kutafsiri swali na kupatanisha sehemu za majibu katika mojawapo ya lugha lengwa 6. Inajumuisha zaidi ya visa 12K vya QA kwa Kiingereza na 5K katika kila lugha nyingine. Seti ya mafunzo ya MLQA ni SQuAD v1.1 (Rajpurkar et al., 2016).

XQuAD (Artetxe et al., 2019) hutafsiri seti ya maendeleo ya SQuAD v1.1 katika lugha nyingine 10 kupitia watafsiri wa kitaalamu. Seti ya data inayotokana inatumika kwa tathmini. Seti ya mafunzo ya XQuAD ni SQuAD v1.1.

TyDiQA-GoldP (Clark et al., 2020) ni seti ya data ya kujibu maswali (QA) inayoshughulikia lugha 11 mbalimbali za kitipolojia zenye jozi 200K za QA. Maswali katika TyDiQA yameandikwa bila kuona majibu, hivyo kusababisha mwingiliano mdogo zaidi wa msamiati kuliko XQuAD au MLQA. Lugha za TyDiQA zimechaguliwa kuwa mbalimbali kuhusiana na tipolojia yao. Tunatumia toleo la kifungu cha dhahabu cha seti ya data ya Kujibu Maswali kwa Tipolojia Mbalimbali.

p05-01.png

Jedwali 2: Matokeo ya jumla katika seti nyingi za data za lugha nyingi yakilinganisha modeli yetu dhidi ya misingi ya XLM na XLM-R. Matokeo yote yanatokana na uhamishaji wa lugha mtambuka baada ya uboreshaji kwenye data ya Kiingereza. Tulikokotoa matokeo ya wastani kwa kutumia usahihi au F1 ya kila kazi. "reimpl" ni utekelezaji wetu upya wa uboreshaji, unaotumiwa na XLM-R na XLM-V. Tafadhali rejelea kiambatisho kwa vigezo maalum vya juu ili kuzalisha kila matokeo. EM inasimamia ulinganifu kamili. ANLI inarejelea AmericasNLI na MNER inarejelea MasakhaNER.

NER (Pan et al., 2017) inajumuisha lugha 48 na inategemea seti ya data ya WikiAnn (PAN-X). Huluki zenye majina zilifafanuliwa kiotomatiki kwa lebo za LOC, PER, na ORG kupitia sifa za msingi wa maarifa, viungo vya lugha mtambuka na nanga, kujifundisha, na uteuzi wa data. Sawa na (Hu et al., 2020), tunatumia migawanyo ya uthibitishaji na majaribio iliyosawazishwa kutoka Rahimi et al. (2019).

Americas NLI (Ebrahimi et al., 2021) ni upanuzi wa XNLI kwa lugha 10 za kiasili za Amerika ulioundwa kwa kutafsiri kikundi kidogo cha XNLI kwa kutumia watafsiri binadamu. Lugha hizi zina vipengele vya kuvutia vya kiisimu kama vile mfumo tajiri wa viambishi tamati vya utendea (Asháninka), vitenzi vya mwelekeo (Bribri), na ujumuishaji wa nomino (Wixarika). Kwa sasa, lugha hizi zinaandikwa, zinazungumzwa, na zinatumika kwa hadhi rasmi na makumi ya maelfu hadi mamilioni kadhaa ya watu katika Amerika ya Kati na Kusini. Seti ya mafunzo ya Americas NLI ni MultiNLI.

MasakhaNER (Adelani et al., 2021) ni seti ya data ya kwanza kubwa, inayopatikana kwa umma, na yenye ubora wa juu kwa ajili ya utambuzi wa huluki zenye majina (NER) katika lugha kumi za Afrika ikijumuisha Kiamhara, Kihausa, Kiigbo, na nyinginezo. Lugha zinazoshughulikiwa katika seti hii ya data zina mifumo ya maandishi mbalimbali na zinaanzia wasemaji milioni 4 hadi milioni 98 katika maeneo ya Afrika ya Mashariki, Magharibi, Kati, na Kaskazini-Magharibi.

## 5 Matokeo

## 5.1 Ulinganishi kwa kutumia mafunzo ya sehemu

Kwanza tunafanya utafiti kupima athari ya msamiati wetu mpya kwenye utendaji wa kazi za mkondo wa chini. Hasa, tunafunza awali modeli ya kisimbaji cha Transformer ya tabaka 12 kwa kutumia Masked Language Modeling kwenye korasi ya CC100 kwa kila msingi na pia kwa mbinu yetu iliyopendekezwa. Kwa sababu mafunzo ya awali ni ghali, tunapunguza ukubwa wa kundi hadi 2,048 na idadi ya hatua zote hadi 300,000 kwa majaribio haya. Matokeo katika Kielelezo 2 yanaonyesha kuwa modeli yetu inashinda misingi yote kwenye XNLI ikiwemo XLM-R (1M) kwa usahihi kamili wa 1.34% na Chung et al. (2020) kwa 1.11%.

p05-02.png

Kielelezo 2: Tunalinganisha utendaji wa modeli ileile iliyofunzwa kwa misamiati tofauti ya sentencepiece. Modeli zote zimefunzwa kwa mizunguko 300K kwa ukubwa wa kundi wa 2,048 kwenye korasi ya CC100.

## 5.2 Modeli iliyofunzwa kikamilifu

Tunatathmini modeli ya XLM-V (1M), iliyofunzwa kwenye CC100 kwa mizunguko 1.5M kwa ukubwa wa kundi wa 8,192, kwenye kazi kadhaa ikiwemo makisio ya lugha asilia (XNLI), kujibu maswali (MLQA, TyDiQA, na XQuAD), utambuzi wa huluki zenye majina (WikiAnn), na kazi za lugha zenye rasilimali chache (AmericasNLI, MasakhaNER). Kazi zote hutumia uhamishaji kati ya lugha kutoka kwa uboreshaji wa Kiingereza pekee na hufunzwa kwa kutumia ushabaha wa float16 na kiboreshaji cha AdamW (Loshchilov na Hutter, 2017). Tunatumia vigezo vya juu vilivyochaguliwa kulingana na utendaji bora wa Kiingereza kwenye seti ya maendeleo, na hatimaye tunatathmini kwenye seti ya majaribio. Tunakusanya matokeo yetu yote katika Jedwali 2 kwa XLM-V na XLM-R. Pia tunajumuisha matokeo ya XLM (Lample na Conneau, 2019) kwa muktadha wa ziada.

p06-01.png

Jedwali 3: XLM-V inashinda XLM-R kwenye uhamishaji kati ya lugha kwa kila lugha katika XNLI ikiwa na maboresho makubwa kwenye lugha zenye rasilimali chache, Kiswahili na Kiurdu. Tunaona maboresho sawa kwenye translate-train-all. Modeli inafunzwa kwa epoki 12 (epoki 2 kwa translate-train-all) kwenye GPU 8 za A100 kwa ushabaha wa float16. Tunatumia kiwango cha ujifunzaji cha 7.5e-6 na urefu wa juu wa mfuatano wa 256, ukubwa wa kundi wa 16, hakuna uozo wa uzani, na hakuna upashaji joto.

p06-02.png

Jedwali 4: Tunaonyesha matokeo ya uhamishaji kati ya lugha bila mifano kwenye Americas NLI (iliyofunzwa kwa Kiingereza na kutathminiwa kwenye lugha ambazo hazijaonekana). Modeli yetu, XLM-V, inashinda XLM-R kwa tofauti kubwa ikiwa na maboresho makubwa kwenye Kiquechua na Kiguaraní. Urefu wa Kipashio Msingi (rel.) unarejelea tofauti linganifu katika idadi ya wastani ya vipashio msingi (baada ya utokenishaji) kati ya XLM-R na XLM-V. XLM-V hutoa mifuatano mifupi kila mara baada ya utokenishaji. Modeli inafunzwa kwa epoki 12 kwenye GPU 8 za A100 kwa ushabaha wa float16. Tunatumia kiwango cha ujifunzaji cha 7.5e-6 na urefu wa juu wa mfuatano wa 256, ukubwa wa kundi wa 16, hakuna uozo wa uzani, na hakuna upashaji joto.

Jedwali 2 linaonyesha kuwa XLM-V inashinda utekelezaji wetu upya wa XLM-R kwenye seti zote za data kwa wastani wa pointi 3.5 kamili (tunakokotoa matokeo ya wastani kwa kutumia ama usahihi au F1 ya kila kazi). Katika Jedwali 3, tunaonyesha kuwa XLM-V inashinda XLM-R kwenye lugha zote katika uhamishaji kati ya lugha (kufunza kwa Kiingereza na kutathmini kwenye lugha nyingine) na maboresho sawa kwenye translate-train-all (kuboresha modeli kwenye seti zote za mafunzo za Kiingereza na zilizotafsiriwa). Hasa, tunagundua kwamba XLM-V kila mara hufanya vizuri zaidi kuliko XLM-R kwenye lugha zenye rasilimali chache. Kwa mfano, katika Jedwali la 3, tunaona uboreshaji wa usahihi wa 4.7% na 2.9% kwenye Kiswahili (sw) na Kiurdu (ur) kwenye XNLI. Vivyo hivyo, tunaonyesha ongezeko la wastani la 11.2% F1 kwenye MasakhaNER, seti ya data ya NER ya lugha za Kiafrika zenye rasilimali chache.

Katika Jedwali la 4 tunaonyesha kwamba XLM-V sio tu kwamba kila mara hufanya vizuri zaidi kuliko XLM-R kwenye Americas NLI katika uhamishaji wa lugha mbalimbali bila mifano (zero-shot) bali pia inaweza kupata uboreshaji kamili wa F1 wa 18.2% kwenye Quechua (quy) na uboreshaji kamili wa 17.2% kwenye Guaraní (gn). Kwa kuvutia, Quechua na Guaraní pia ni lugha mbili zenye kushuka kwa kiasi kikubwa zaidi kwa wastani wa idadi ya vipashio msingi kwa kila sentensi – ikipendekeza kwamba lugha hizi zimegawanywa vipashio msingi kupita kiasi na XLM-R.

## 6 Uchambuzi

## 6.1 Kikomo cha Zipf

Tulichunguza kufunza modeli zenye ukubwa wa msamiati zaidi ya vipashio msingi milioni 1 lakini tukagundua kwamba modeli hizi hufanya vibaya zaidi kwa kulinganisha kwenye kazi za mkondo wa chini. Tunaonyesha kwa michoro kupungua kwa manufaa ya kuongeza ukubwa wa msamiati katika Mchoro wa 3. Hasa, tunaunda misamiati yenye vipashio msingi 500K, 1M, 1.5M, na 2M kwa kutumia mbinu yetu. Kisha, tunatumia misamiati hii kuweka vipashio msingi kwenye seti ya data ya FLoRes-200. Kwa ukubwa wa msamiati wa 500K, 1M, na 2M, tunagundua kuwa 99% ya maudhui yanashughulikiwa na vipashio msingi vya kipekee 140,337, 197,817, na 243,832 pekee, mtawalia.

p07-01.png

Jedwali 5: Tunatoa mifano ikilinganisha uwekaji vipashio msingi kwa kutumia msamiati wa XLM-V dhidi ya misingi. Tunagundua kuwa modeli yetu ya sentencepiece inapunguza uwekaji vipashio msingi kupita kiasi na inaweza kuwa nzuri kwa kushangaza katika kugawanya sentensi kuwa sehemu zenye maana bandia moja kwa moja.

p07-02.png

Jedwali 6: Wastani wa idadi ya vipashio msingi baada ya uwekaji vipashio msingi kwenye seti ya data ya FLoRes-200 kwa lugha kadhaa zenye rasilimali nyingi, za kati, na zenye rasilimali chache. AVG inaashiria wastani wa urefu wa vipashio msingi kwa kila sentensi katika lugha zote 200 za Flores-200.

p07-03.png

Kielelezo 3: Tunalinganisha matumizi ya vipashio msingi ya kila msamiati wa sentencepiece kwenye seti ya data ya FLoRes-200. Tunaona mapato yanayopungua kadri ukubwa wa msamiati unavyoongezwa zaidi ya vipashio msingi 1M.

Tunadhania kuwa kwa kuwa algoriti ya Unigram LM (Kudo na Richardson, 2018) inayotumika kuunda msamiati hupunguza seti kubwa ya awali kwa kurudia, kama ilivyojadiliwa katika Sehemu ya 2, kupanua msamiati zaidi ni sawa na kurithi vipashio msingi kutoka mkia mrefu wa usambazaji wa Zipfian. Upachikaji huu wa vipashio msingi una matatizo kwa sababu hufunzwa kwa data ndogo sana wakati wa mafunzo ya awali ya MLM na utajifunza uwakilishi usio bora kama matokeo. Kwa sababu hiyo, misamiati inayozidi ukubwa fulani itaacha kuboresha utendaji wa modeli na inaweza kuuharibu. Mfano wazi wa hili unaonyeshwa katika Kielelezo 2 ambapo modeli yetu yenye msamiati wa vipashio msingi 1M inaishinda modeli linganishi yenye vipashio msingi 1.5M iliyofunzwa kwa kutumia kiasi sawa cha data.

## 6.2 Maboresho ya kiubora katika uwekaji vipashio msingi

Jedwali 5 linaonyesha mifano michache iliyotokanizwa kutoka Kichina (zh), Kiingereza (en), Kifaransa (fr), Kihispania (es), na Kijerumani (de). Kwa lugha zilizo katika kundi moja (en, fr, es), mbinu yetu inaweza kutenganisha mizizi shiriki (k.m. narco) kutoka neno lilelile katika lugha tofauti. Kinachostahili kuzingatiwa, mbinu yetu inaonyesha uwezo wa kushangaza wa kugawa Kichina moja kwa moja, ikitambua vijenzi binafsi katika kirai asili. Kwa mfano, kigawanyaji vipashio msingi cha XLM-V kinaweza kuvunja kwa maana msemo 剑桥大学本科生和研究生, uliotafsiriwa kama wanafunzi wa shahada ya kwanza na wa uzamili wa Chuo Kikuu cha Cambridge. Hasa, matokeo ya kigawanyaji vipashio msingi cha XLM-V ni 剑桥大学(Chuo Kikuu cha Cambridge), 本科生(wanafunzi wa shahada ya kwanza), 和(na), na 研究生(wanafunzi wa uzamili). Kwa kiubora, kigawanyaji vipashio msingi chetu mara nyingi hufanya uundaji vipashio msingi ambao ni wenye maana ya kisemantiki, mchangiaji mmoja anayewezekana wa utendaji bora wa mkondo wa chini.

## 6.3 Ugawaji-vipashio kupita kiasi

Kuwakilisha data ya pembejeo kwa vipashio msingi vichache kunaweza kuharakisha makisio, kuruhusu modeli kutumia muktadha mrefu zaidi, na kusaidia kukabiliana na ugawanyaji vipashio kupita kiasi kwa lugha zenye rasilimali chache (Rust et al., 2020). Jedwali la 6 linaonyesha wastani wa idadi ya vipashio msingi vinavyotokana (baada ya ugawanyaji vipashio) kwa lugha kadhaa katika FLoRes-200. Kwa wastani, kigawanyaji cha XLM-V kinarudisha vipashio msingi vichache kwa lugha zenye rasilimali nyingi na za wastani huku Chung et al. (2020) wakirudisha vipashio msingi vichache zaidi kwa lugha zenye rasilimali chache. Kwa jumla, XLM-V inarudisha vipashio msingi vichache kwa asilimia 11.5 ikilinganishwa na kigawanyaji cha msingi cha XLM-R, ikimaanisha kuwa mfuatano wa pembejeo kwa wastani ni mfupi kwa asilimia 11.5.

p08-01.png

Kielelezo cha 4: Tunafuatilia kasi ya mafunzo dhidi ya ukubwa wa msamiati kwa kutumia mpangilio wa kawaida wa mafunzo kwenye XNLI: GPU moja ya A100, ukubwa wa kundi wa 16, urefu wa mfuatano wa 128, na ushabaha wa float16. Maandishi juu ya kila nukta yanaashiria ukubwa wa msamiati.

## 6.4 Kasi dhidi ya ukubwa

Kwa XLM-R, ambayo ina ukubwa wa msamiati wa vipashio msingi 250K, matriki ya upachikaji wa msamiati ina asilimia 77 ya vigezo vinavyoweza kufunzwa vya modeli. Kwa XLM-V, msamiati wa vipashio msingi milioni 1 unachangia 93% ya vigezo vinavyoweza kufunzwa vya modeli. Ingawa kupanua msamiati kunaweza kuongeza kwa kiasi kikubwa idadi ya vigezo vinavyoweza kufunzwa katika modeli, tunaweza kuuchukulia kama aina bora ya kompyuta yenye masharti (Bengio et al., 2015): ni sehemu ndogo tu ya matriki ya upachikaji inayotumika kwa kila ingizo lililotolewa. Tunaonyesha uhusiano kati ya ukubwa wa msamiati na kasi ya mafunzo katika Kielelezo 4. Kwa kuongeza msamiati kutoka vipashio msingi 250K hadi 1M, tunaweza kuongeza idadi ya vigezo vinavyoweza kufunzwa kwa mara 3.3 kwa ongezeko la 25% tu la muda wa mafunzo.

## 7 Kazi Zinazohusiana

## 7.1 Modeli zisizo na msamiati

Katika miaka ya hivi karibuni, modeli zisizo na msamiati kama ByT4 (Xue et al., 2022) na CANINE (Clark et al., 2022) zimeonyesha utendaji sawa au bora ikilinganishwa na zile zinazolingana zenye msingi wa ugawaji wa vipashio vidogo. Hata hivyo, dosari moja thabiti ya modeli hizi ni kasi ndogo ya mafunzo na makisio. Kwa mfano, ByT5 ni polepole kwa mara 6.4 hadi 9.5 kuliko mT5 (Xue et al., 2020) kwenye kazi za uainishaji kama XNLI. CANINE inafanya vizuri zaidi, ikitumia uboreshaji kama vile vipimo vya chini vya herufi za ingizo na usampulishaji pungufu mzito, lakini bado inabaki takriban mara 1.6 polepole kuliko msingi wa kulinganisha wa BERT. Kwa upande mwingine, kutumia tu msamiati mkubwa wa sentencepiece kunaweza kuboresha utendaji wa kazi za mkondo wa chini, kuongeza uwezo wa modeli, na kupunguza uwekaji-tokeni kupita kiasi na ufunikaji wa lugha zenye rasilimali chache yote kwa athari ndogo kwenye muda wa kusubiri wa makisio. Tunaamini kwamba pande zote mbili ni maeneo muhimu ya utafiti na yanaweza kuchunguzwa kwa wakati mmoja.

## 7.2 Kujenga misamiati mikubwa

Kazi ya awali juu ya upanuzi wa msamiati (Wang et al., 2019) ilitaka kuongeza msamiati wa modeli zilizopo ili kushughulikia matatizo ya nje ya msamiati (OOV) katika mazingira ya lugha nyingi. Ingawa matokeo haya yanaweza kuwa muhimu katika kuongeza modeli za sehemu ndogo za maneno kama BERT, modeli za sentencepiece kwa asili hukutana na OOV chache sana.

Kazi ya hivi karibuni zaidi juu ya kujenga misamiati mikubwa (Chung et al., 2020; Zheng et al., 2021) hutumia mbinu kama upangaji makundi ya msamiati na mbinu zenye kanuni zaidi za ugawaji wa msamiati zimeshughulikia masuala ya uwekaji-tokeni kupita kiasi na ufunikaji wa msamiati kwa lugha zenye rasilimali chache. Ingawa inavutia, kazi hizi kwa bahati mbaya zimewekewa mipaka na data (modeli zinafunzwa kwenye Wikipedia, korasi ndogo ya mafunzo ya awali) na kiwango (msamiati mkubwa zaidi uliochunguzwa ulikuwa 500K, mara mbili tu ya ukubwa wa msamiati katika XLM-R). Kwa hivyo, modeli zinazotokana hufanya vibaya zaidi ikilinganishwa na msingi wa umma wa XLM-R. Kazi yetu inalenga kuchanganya na kuboresha mbinu zilizopo za kujenga misamiati mikubwa, kufanya mafunzo ya awali kwa seti za data kubwa zaidi, na kuchunguza misamiati ya vipashio msingi milioni 1 na zaidi.

## 8 Hitimisho

Katika makala hii, tuliwasilisha XLM-V, modeli ya lugha nyingi yenye msamiati wa vipashio msingi milioni 1. Tulionyesha kuwa modeli yetu inashinda XLM-R, ina faida kubwa kwenye kazi katika lugha zenye rasilimali chache, inasababisha ugawaji vipashio wenye maana ya kisemantiki, inapunguza urefu wa wastani wa mfuatano, na inatumika kama aina bora ya kompyuta ya masharti. Katika siku zijazo, tungependa kuchunguza zaidi kiwango cha juu cha Zipf kilichojadiliwa katika Sehemu ya 6 kwa kuongeza msamiati zaidi ya vipashio msingi milioni 2 huku pia tukitumia data zaidi. Mwelekeo mwingine unaowezekana kwa kazi ya siku zijazo ni kuchunguza misamiati mikubwa ya lugha nyingi kwa modeli za lugha zinazotabiri kwa mfuatano. Hatimaye, uchunguzi zaidi kwa kutumia mbinu tofauti za upangaji makundi kama vile upangaji makundi wa ngazi mbalimbali unaweza kuwa wa kuvutia na wenye ufanisi.

## Mapungufu

Ingawa nguvu za XLM-V ziko wazi, bado kuna masuala kadhaa ya upanuzi yanayojitokeza. Kwanza, ingawa kupanua msamiati ni njia bora ya hesabu ya masharti, kunaweza kusababisha muda mrefu zaidi wa mafunzo ya awali kutokana na utata wa kikokotozi wa softmax kwenye msamiati mzima. Tunaamini masuala haya yanaweza kutatuliwa kwa kutumia mbinu za ukadiriaji kama vile adaptive softmax (Joulin et al., 2017) na adaptive inputs (Baevski na Auli, 2018). Zaidi ya hayo, kupanua msamiati kunaweza pia kuongeza kwa kiasi kikubwa kumbukumbu inayotumiwa na modeli. Hata hivyo, tunaamini masuala yanayohusiana na kumbukumbu yanakuwa tatizo dogo tunapoanza kufanya kazi na modeli kubwa zaidi, ambapo idadi ya vigezo visivyo vya upachikaji inazidi kwa kiasi kikubwa ukubwa wa matriki ya upachikaji wa msamiati.

## Maelezo

1 Kwa modeli yenye ukubwa wa msamiati wa 1M, kila marudio ya mafunzo ya awali ya MLM yalichukua muda mara 2.5 zaidi ya modeli ileile yenye msamiati wa vipashio msingi 250K.

2 Kwa kazi za kujibu maswali, badala ya kuthibitisha sehemu za maandishi zilizochaguliwa baada ya kupata majibu bora ya n, tunapendekeza kupata tu sehemu za maandishi za majibu bora ya n ambazo ni halali (kwa mfano, fahirisi za mwanzo na mwisho wa sehemu ya maandishi ni sehemu ya muktadha wa kifungu). Mabadiliko haya yanaboresha utendaji wa QA kwa modeli za msingi na XLM-V.

3 Kwa kazi zilizofunzwa kwenye MNLI tunafuata Conneau et al. (2019) na kuchagua modeli iliyohifadhiwa yenye wastani bora wa utendaji katika lugha zote.

## Marejeo

David Ifeoluwa Adelani, Jade Abbott, Graham Neubig, Daniel D'souza, Julia Kreutzer, Constantine Lignos, Chester Palen-Michel, Happy Buzaaba, Shruti Rijhwani, Sebastian Ruder, et al. 2021. Masakhaner: named entity recognition for african languages. Transactions of the Association for Computational Linguistics, 9:1116–1131.

Mikel Artetxe, Sebastian Ruder, and Dani Yogatama. 2019. On the cross-lingual transferability of monolingual representations. arXiv preprint arXiv:1910.11856.

Alexei Baevski and Michael Auli. 2018. Adaptive input representations for neural language modeling. arXiv preprint arXiv:1809.10853.

Emmanuel Bengio, Pierre-Luc Bacon, Joelle Pineau, and Doina Precup. 2015. Conditional computation in neural networks for faster models. arXiv preprint arXiv:1511.06297.

Hyung Won Chung, Dan Garrette, Kiat Chuan Tan, and Jason Riesa. 2020. Improving multilingual models with language-clustered vocabularies. EMNLP.

Jonathan H Clark, Eunsol Choi, Michael Collins, Dan Garrette, Tom Kwiatkowski, Vitaly Nikolaev, and Jennimaria Palomaki. 2020. Tydi qa: A benchmark for information-seeking question answering in typologically diverse languages. Transactions of the Association for Computational Linguistics, 8:454–470.

Jonathan H Clark, Dan Garrette, Iulia Turc, and John Wieting. 2022. Canine: Pre-training an efficient tokenization-free encoder for language representation. Transactions of the Association for Computational Linguistics, 10:73–91.

Alexis Conneau, Kartikay Khandelwal, Naman Goyal, Vishrav Chaudhary, Guillaume Wenzek, Francisco Guzmán, Edouard Grave, Myle Ott, Luke Zettlemoyer, and Veselin Stoyanov. 2019. Unsupervised cross-lingual representation learning at scale. arXiv preprint arXiv:1911.02116.

Alexis Conneau, Guillaume Lample, Ruty Rinott, Adina Williams, Samuel R Bowman, Holger Schwenk, and Veselin Stoyanov. 2018. Xnli: Evaluating cross-lingual sentence representations. arXiv preprint arXiv:1809.05053.

Jacob Devlin, Ming-Wei Chang, Kenton Lee, and Kristina Toutanova. 2018. Bert: Pre-training of deep bidirectional transformers for language understanding. arXiv preprint arXiv:1810.04805.

Abteen Ebrahimi, Manuel Mager, Arturo Oncevay, Vishrav Chaudhary, Luis Chiruzzo, Angela Fan, John Ortega, Ricardo Ramos, Annette Rios, Ivan Vladimir, et al. 2021. Americasnli: Evaluating zero-shot natural language understanding of pretrained multilingual models in truly low-resource languages. arXiv preprint arXiv:2104.08726.

Naman Goyal, Jingfei Du, Myle Ott, Giri Anantharaman, and Alexis Conneau. 2021. Larger-scale transformers for multilingual masked language modeling. arXiv preprint arXiv:2105.00572.

Naman Goyal, Cynthia Gao, Vishrav Chaudhary, Peng-Jen Chen, Guillaume Wenzek, Da Ju, Sanjana Krishnan, Marc'Aurelio Ranzato, Francisco Guzman, and Angela Fan. 2022. The flores-101 evaluation benchmark for low-resource and multilingual machine translation. Transactions of the Association for Computational Linguistics, 10:522–538.

Junjie Hu, Sebastian Ruder, Aditya Siddhant, Graham Neubig, Orhan Firat, and Melvin Johnson. 2020. Xtreme: A massively multilingual multi-task benchmark for evaluating cross-lingual generalisation. In International Conference on Machine Learning, pages 4411–4421. PMLR.

Armand Joulin, Moustapha Cissé, David Grangier, Hervé Jégou, et al. 2017. Efficient softmax approximation for gpus. In International conference on machine learning, pages 1302–1310. PMLR.

Diederik P Kingma and Jimmy Ba. 2014. Adam: A method for stochastic optimization. arXiv preprint arXiv:1412.6980.

Taku Kudo and John Richardson. 2018. Sentencepiece: A simple and language independent subword tokenizer and detokenizer for neural text processing. arXiv preprint arXiv:1808.06226.

Guillaume Lample and Alexis Conneau. 2019. Crosslingual language model pretraining. arXiv preprint arXiv:1901.07291.

Patrick Lewis, Barlas Oğuz, Ruty Rinott, Sebastian Riedel, and Holger Schwenk. 2019. Mlqa: Evaluating cross-lingual extractive question answering. arXiv preprint arXiv:1910.07475.

Xi Victoria Lin, Todor Mihaylov, Mikel Artetxe, Tianlu Wang, Shuohui Chen, Daniel Simig, Myle Ott, Naman Goyal, Shruti Bhosale, Jingfei Du, et al. 2021. Few-shot learning with multilingual language models. arXiv preprint arXiv:2112.10668.

Yinhan Liu, Jiatao Gu, Naman Goyal, Xian Li, Sergey Edunov, Marjan Ghazvininejad, Mike Lewis, and Luke Zettlemoyer. 2020. Multilingual denoising pretraining for neural machine translation. Transactions of the Association for Computational Linguistics, 8:726–742.

Ilya Loshchilov and Frank Hutter. 2017. Decoupled weight decay regularization. arXiv preprint arXiv:1711.05101.

Myle Ott, Sergey Edunov, Alexei Baevski, Angela Fan, Sam Gross, Nathan Ng, David Grangier, and Michael Auli. 2019. Fairseq: A fast, extensible toolkit for sequence modeling. arXiv preprint arXiv:1904.01038.

Xiaoman Pan, Boliang Zhang, Jonathan May, Joel Nothman, Kevin Knight, and Heng Ji. 2017. Cross-lingual name tagging and linking for 282 languages. In Proceedings of the 55th Annual Meeting of the Association for Computational Linguistics (Volume 1: Long Papers), pages 1946–1958.

Afshin Rahimi, Yuan Li, and Trevor Cohn. 2019. Massively multilingual transfer for ner. arXiv preprint arXiv:1902.00193.

Pranav Rajpurkar, Jian Zhang, Konstantin Lopyrev, and Percy Liang. 2016. Squad: 100,000+ questions for machine comprehension of text. arXiv preprint arXiv:1606.05250.

Phillip Rust, Jonas Pfeiffer, Ivan Vulić, Sebastian Ruder, and Iryna Gurevych. 2020. How good is your tokenizer? on the monolingual performance of multilingual language models. arXiv preprint arXiv:2012.15613.

Teven Le Scao, Angela Fan, Christopher Akiki, Ellie Pavlick, Suzana Ilić, Daniel Hesslow, Roman Castagné, Alexandra Sasha Luccioni, François Yvon, Matthias Gallé, et al. 2022. Bloom: A 176b-parameter open-access multilingual language model. arXiv preprint arXiv:2211.05100.

Andrew Viterbi. 1967. Error bounds for convolutional codes and an asymptotically optimum decoding algorithm. IEEE transactions on Information Theory, 13(2):260–269.

Hai Wang, Dian Yu, Kai Sun, Janshu Chen, and Dong Yu. 2019. Improving pre-trained multilingual models with vocabulary expansion. arXiv preprint arXiv:1909.12440.

Wikipedia. 2023. Table of general standard chinese characters — wikipedia, the free encyclopedia. http://en.wikipedia.org/w/index.php?title=Table%20of%20General%20Standard%20Chinese%20Characters&oldid=1123968033. [Online; accessed 05-January-2023].

Adina Williams, Nikita Nangia, and Samuel R Bowman. 2018. The multi-genre nli corpus.

Linting Xue, Aditya Barua, Noah Constant, Rami Al-Rfou, Sharan Narang, Mihir Kale, Adam Roberts, and Colin Raffel. 2022. Byt5: Towards a token-free future with pre-trained byte-to-byte models. Transactions of the Association for Computational Linguistics, 10:291–306.

Linting Xue, Noah Constant, Adam Roberts, Mihir Kale, Rami Al-Rfou, Aditya Siddhant, Aditya Barua, and Colin Raffel. 2020. mt5: A massively multilingual pre-trained text-to-text transformer. arXiv preprint arXiv:2010.11934.

Bo Zheng, Li Dong, Shaohan Huang, Saksham Singhal, Wanxiang Che, Ting Liu, Xia Song, and Furu Wei. 2021. Allocating large vocabulary capacity for cross-lingual language model pre-training. EMNLP.

## A Kiambatisho

## B Kiambatisho

Tunaonyesha matokeo ya kila lugha kwa kila kazi tuliyoijaribu. Kwa ajili ya uzalishwaji tena, tunatoa pia vigezo vya juu tulivyotumia kufanya uboreshaji wa modeli kwa kila kazi.

p11-01.png

Jedwali la 7: Matokeo ya MLQA (EM/F1). Modeli inafunzwa kwa epoki 2 kwenye GPU moja ya A100 kwa ushabaha wa float16. Tunatumia kiwango cha ujifunzaji cha 3e-5 na urefu wa juu wa mfuatano wa 512, ukubwa wa kundi wa 6, hakuna upunguzaji wa uzito, na hakuna upashaji joto.

p11-02.png

Jedwali la 8: Matokeo ya TyDiQA-GoldP (EM/F1). Modeli inafunzwa kwa epoki 8 kwenye GPU moja ya A100 kwa ushabaha wa float16. Tunatumia kiwango cha ujifunzaji cha 3e-5 na urefu wa juu wa mfuatano wa 512, ukubwa wa kundi wa 6, hakuna upunguzaji wa uzito, na hakuna upashaji joto.

p11-03.png

Jedwali la 9: Matokeo ya XQuAD (EM/F1). Modeli inafunzwa kwa epoki 2 kwenye GPU moja ya A100 kwa ushabaha wa float16. Tunatumia kiwango cha ujifunzaji cha 3e-5 na urefu wa juu wa mfuatano wa 512, ukubwa wa kundi wa 6, hakuna upunguzaji wa uzito, na hakuna upashaji joto.

p11-04.png

Jedwali la 10: Matokeo ya NER. Modeli inafunzwa kwa epoki 10 kwenye GPU moja ya A100 kwa ushabaha wa float16. Tunatumia kiwango cha ujifunzaji cha 2e-5 na urefu wa juu wa mfuatano wa 128, ukubwa wa kundi wa 32, hakuna upunguzaji wa uzito, na hakuna upashaji joto.

p11-05.png

Jedwali la 11: Tunaonyesha matokeo ya uhamishaji wa kati ya lugha bila mifano kwenye MasakhaNER (iliyofunzwa kwa Kiingereza na kutathminiwa kwenye lugha ambazo hazikuonekana). Modeli inafunzwa kwa epoki 10 kwenye GPU moja ya A100 kwa ushabaha wa float16. Tunatumia kiwango cha ujifunzaji cha 2e-5 na urefu wa juu wa mfuatano wa 128, ukubwa wa kundi wa 32, hakuna upunguzaji wa uzito, na hakuna upashaji joto.
