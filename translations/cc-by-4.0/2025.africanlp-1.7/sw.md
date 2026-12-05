> Machine translation (sw) of "Designing and Contextualising Probes for African Languages" by Wisdom Aduah, Francois Meyer, https://aclanthology.org/2025.africanlp-1.7/, licensed Creative Commons Attribution 4.0 International (https://creativecommons.org/licenses/by/4.0/). Translation by Ernst van Gassen (Arktos AI Lab), made with open models (fix-deepseek-v4-pro, glossary, madlad-7b, opus-mt, qwen3.6-27b); checked against the original by automated review, and sentences with errors were replaced by another open-model translation; not reviewed by a human; changes were made.

## Kubuni na Kuweka Katika Muktadha Vipimo vya Lugha za Afrika

Wisdom Aduah, Francois Meyer

**Taasisi**  
Wisdom Aduah  
Francois Meyer  
African Institute for Mathematical Sciences  
South Africa  
Department of Computer Science  
University of Cape Town  
  


## Muhtasari

Miundo ya lugha iliyofunzwa awali (PLMs) kwa ajili ya lugha za Afrika inaendelea kuboreshwa, lakini sababu za nyuma ya maendeleo haya bado hazijaeleweka. Makala hii inaonyesha uchunguzi wa kwanza wa kimfumo wa kuchunguza PLMs kwa ajili ya maarifa ya lugha kuhusu lugha za Afrika. Tunapima vipimo vya tabaka kwa lugha sita za Afrika zinazotofautiana kimfumo ili kuchambua jinsi vipengele vya kisarufi vinavyosambazwa. Pia tunapanga kazi za udhibiti, njia ya kuelezea utendaji wa vipimo, kwa seti ya data ya MasakhaPOS. Tunagundua kuwa PLMs zilizobadilishwa kwa lugha za Afrika zinaweka habari zaidi za kisarufi kuhusu lugha lengwa kuliko PLMs nyingi zenye lugha nyingi. Matokeo yetu yanathibitisha upya uchunguzi uliopita kwamba taarifa za sintaksia za kiwango cha tokeni zinakusanyika katika tabaka za kati hadi za mwisho, wakati taarifa za semantiki za kiwango cha sentensi zinasambazwa katika tabaka zote. Kupitia kazi za udhibiti na viwango vya kimsingi vya kupima, tunathibitisha kuwa utendaji unakadiri maarifa ya ndani ya PLMs badala ya kukumbuka kwa vipimo. Utafiti wetu unatumia mbinu zilizothibitishwa za kueleweka kwa PLMs za lugha za Afrika. Kwa kufanya hivyo, tunagundua mifumo ya ndani inayozungumza mafanikio ya mikakati kama vile kujifunza kwa shughuli na mabadiliko ya lugha nyingi.

## 1 Utangulizi

Miaka michache iliyopita imeshuhudia kuenea kwa miundo ya lugha iliyofunzwa awali (PLMs) katika nyanja mbalimbali ikiwemo elimu, huduma za afya, na fedha (Hadi et al., 2024). Tabia ya blackbox ya mifano hii, iliyounganishwa na ukubwa wao unaoongezeka na utata, imesababisha kuongezeka kwa sehemu ndogo ya tafsiri ya NLP (Luo na Specia, 2024). Mbinu hizi zinalenga ufahamu katika taratibu za ndani zinazosababisha mafanikio na kufeli kwa PLM. Mojawapo ya njia za mapema zaidi za kutafsiri za kushika usukani katika NLP ilikuwa kuchunguza (Alain na Bengio, 2017), ambayo huzoeza uwakilishi wa katikati wa PLM. Hatua za kupima ni kwa kadiri gani mambo hususa ya kilugha, kama vile makundi ya kisehemu-sopeech (POS) au dhana za lugha, yamefichwa katika matabaka yaliyofichika.

p01-01.png

Kielelezo 1: Matokeo ya mtihani wa POS (uchaguzi), kwa wastani wa lugha 6 za Afrika.

p01-02.png

Kielelezo 2: Matokeo ya uchunguzi wa NER (juu ya viwango vya kawaida) katika tabaka, kwa wastani katika lugha 6 za Afrika.

Uchunguzi unatoa ufahamu wa mifumo ya ndani ya PLMs kwa kuonyesha jinsi mifumo inavyopata, kuhifadhi, na kutumia taarifa za lugha katika tabaka zilizofichika. Hili huruhusu matabibu wa NLP kuelewa vizuri zaidi mifumo ambayo PLM hufanikiwa katika kazi fulani, na waweza pia kutaja sababu za msingi za kushindwa kwa wengine. Mbali na kuchangia uelewa mkubwa zaidi, wenye msingi wa kiisimu, wa hesabu za PLM, uchunguzi pia una uwezo wa kuchangia faida za utendaji kwa kuongoza mchakato wa kurekebisha modeli kwa ajili ya kazi za mkondo wa chini. Kwa mfano, kujua ni tabaka zipi husimba sifa maalum kunaweza kufahamisha ni tabaka zipi zinapaswa kulengwa kwa ajili ya kurekebisha modeli, na hivyo kuboresha utendaji na ufanisi (Katinskaia and Yangarber, 2024).

p02-01.png

Jedwali 1: Ufunikaji wa lugha wa PLM. ✩✩ inaonyesha hakuna data kutoka lugha hiyo iliyojumuishwa katika mafunzo ya awali au urekebishaji. ★✩ inaonyesha lugha hiyo ilijumuishwa katika modeli ya msingi lakini si katika modeli iliyorekebishwa. ★★ inaonyesha modeli ilikuwa imefunzwa awali au ilirekebishwa kwa ajili ya lugha hiyo.

Uchunguzi ni zana iliyothibitishwa katika ufasaha wa NLP, ikiwa imetumika na kuchunguzwa kwa kina katika mazingira mbalimbali. Eneo moja ambalo bado halijatumika ni kazi zinazoongezeka kuhusu PLMs kwa lugha za Afrika. Lugha nyingi za Afrika haziwakilishwi ipasavyo katika data za mafunzo ya awali ya PLMs za lugha nyingi, jambo ambalo hupunguza ufanisi wao. Juhudi za kushughulikia pengo hili zimeongoza kwa maendeleo ya PLMs zinazolenga lugha za Afrika, kama vile AfriBERTa (Ogueji et al., 2021), AfroLM (Dossou et al., 2022), na AfroXLMR (Alabi et al., 2022). Miundo hii hutumia mikakati kama vile uhamisho kati ya lugha (Conneau et al., 2020), ujifunzaji hai (Dossou et al., 2022), na uboreshaji modeli unaobadilika wa lugha nyingi (MAFT) (Alabi et al., 2022) ili kuboresha utendaji kwa lugha zenye rasilimali chache.

Pamoja na maendeleo haya, kuna uelewa mdogo wa jinsi PLMs hizi zinavyorekodi lugha za Kiafrika ndani yake, ambayo ni mahali ambapo uchunguzi unatoa ahadi. Utafiti mwingi unalenga lugha za juu zaidi kama vile Kiingereza, Kifaransa, na Kirusi (Arps et al., 2024; Katinskaia na Yangarber, 2024; Conneau et al., 2018; Hou et al., 2024). Kazi zilizopita zimechunguza baadhi ya lugha zenye rasilimali chache, kama vile Tagalog, Hindi na Tamil (Arora et al., 2023; Li et al., 2024), lakini kwa ujuzi wetu, hakuna utafiti uliolenga lugha za Afrika.

Katika gazeti hili, tunaongoza uchunguzi wa kwanza wenye utaratibu wa PLM kwa kuzingatia lugha za Kiafrika. Sisi kubuni probes kwa POS tagging, jina shirika kutambua (NER), na habari mada uainishaji (NTC), kwa kutumia MasakhaPOS (Dione et al., 2023), MasakhaNER (Adelani et al., 2022), na MasakhaNEWS (Adelani et al., 2023) dataset mtawalia. Tunafunza vibainishi kwenye PLMs saba zilizofichwa (zilizoorodheshwa kwenye Jedwali 1), zinazowakilisha njia tofauti za kukuza PLMs kwa lugha zenye rasilimali chache. Tutachunguza jinsi taarifa za kisarufi na kisemantiki zinavyohifadhiwa kwa lugha sita za Afrika, ambazo zinajumuisha familia tofauti za lugha na viwango tofauti vya upatikanaji wa data, kama ilivyoonyeshwa katika Jedwali 1.

Ili kufasiri tafiti, ni lazima mtu atofautishe mchango wa ujuzi wa kiolezo, tofauti na kitafutaji chenyewe cha kujifunza kazi hiyo. Ili kuruhusu ufasaha wa kichunguzi kama hicho kwa lugha za Afrika, tunapanga kazi ya udhibiti (Hewitt and Liang, 2019) kwa MasakhaPOS. Udhibiti ni kazi za sanisia ambazo hupima ni kadiri gani wachunguzaji wanaweza kujifunza kazi fulani bila kuwa na ujuzi wa kimitindo. Kazi yetu ya udhibiti inawaruhusu watafiti kuweka matokeo ya uchunguzi kwa MasakhaPOS katika muktadha.

Matokeo yetu makuu yanaweza kufupishwa kama ifuatavyo:

1. Maarifa ya lugha ya kiwango cha neno (POS, NER) hujumuishwa katika tabaka za kati, huku taarifa za kiwango cha sentensi (NTC) zikisambazwa.

2. Ujumuishaji wa lugha lengwa katika mafunzo ya awali au mabadiliko ya kielu inaboresha utendaji wa vibaini katika kazi zote.

3. Uhamisho kati ya lugha huboresha utendaji wa vichunguzi kwa lugha zisizo katika mafunzo ya awali, lakini kwa kiasi kidogo kwa familia za lugha zenye rasilimali chache.

## 2 Usuli

## PLMs kwa Lugha za Afrika

Uundaji wa modeli za lugha nyingi umetumiwa kwa njia tofauti kujenga PLM za lugha za Afrika. XLM-R (Conneau et al., 2020) imefundishwa lugha 100, kati ya hizo 8 tu ni lugha za Kiafrika. AfroXLMR (Alabi et al., 2022) huboresha utendaji kwa kurekebisha XLM-R kwa lugha 17 za Afrika, wakati Nguni-XLMR (Meyer et al., 2024) inarekebisha XLM-R kwa lugha nne za Nguni (isiXhosa, isiZulu, isiNdebele, na Siswati). AfriBERTa (Ogueji et al., 2021) ni modeli ndogo iliyofunzwa awali kutoka mwanzo kwa lugha 11 za Afrika kwa data isiyozidi 1GB. AfroLM (Dossou et al., 2022) pia imefundishwa kutoka mwanzo katika lugha 23 za Afrika, kwa kutumia kujifunza kwa kujishughulisha (muundo unajifunza kutambua sampuli za mafunzo yenye manufaa).

## Kutathmini Utendaji wa Kichunguzi kwa Muktadha

Vichunguzi si vipimo vya moja kwa moja vya maarifa yaliyosimbwa na modeli, kwa kuwa kichunguzi chenyewe kinaweza kuchangia utendaji kwa kujifunza kazi. Uchunguzi wa masomo hutumia viwango vya msingi, kama vile utabiri wa darasa la wingi (Belinkov et al., 2017; Conneau et al., 2018) au vipimo vilivyofundishwa kwenye uwakilishi wa random (Zhang na Bowman, 2018; Conneau et al., 2018; Chrupała et al., 2020; Tenney et al., 2019b), ili kuweka mazingira ya utendaji.

Hata hivyo, hata viwango vya kawaida vinaweza kuhifadhi habari ambazo mtaalamu wa utambuzi anaweza kuzitumia. Kama mbadala, Hewitt na Liang (2019) wanapendekeza kazi za kudhibiti: kuunganisha aina za neno na lebo za random ili kuondoa habari za lugha zinazohitajika kwa kazi ya awali. Wanafafanua uchaguzi kama tofauti kati ya usahihi wa kazi ya asili na kazi ya udhibiti. Uchaguzi unashika mchango wa maarifa ya lugha kwa utendaji wa kichunguzi, kwa hivyo ni kipimo cha kuaminika zaidi cha maarifa ya mfano kuliko usahihi wa kichunguzi wa asili. Ili kuruhusu muktadho wa kichunguzi kwa lugha za Afrika, tunapanga kazi ya udhibiti kwa seti ya data ya MasakhaPOS.

## 3 Kuchunguza Mfumo

## 3.1 Ubunifu wa Vichunguzi

Baadhi ya kazi zinatetea uchunguzi wa mstari (Alain na Bengio, 2017; Hewitt na Liang, 2019), wakidai kuwa wana uwezekano mdogo wa kuhifadhi, wakati wengine wakidai kuwa baadhi ya vipengele vya lugha vinaweza kutotenganishwa kwa mstari katika nafasi ya uwakilishi (Conneau et al., 2018; Pimentel et al., 2020).

Kwa majaribio yetu, sisi kuchagua kuchunguza kwa strike uwiano kati ya utata na unyenyekevu. Kigunduzi chetu cha kichunguzi ni multilayer perceptron (MLP) yenye tabaka moja ya ndani yenye neuron 50, ambayo tunafafanua rasmi kama

p03-01.png

ambapo x ∈ ℝ<sup>n</sup> ni uwakilishi wa pembejeo, W<sub>1</sub> ∈ ℝ<sup>m×n</sup> ni matriki ya uzani kwa ajili ya tabaka fiche, W<sub>2</sub> ∈ ℝ<sup>k×m</sup> ni matriki ya uzani kwa ajili ya tabaka la towe, b<sub>1</sub> ∈ ℝ<sup>m</sup> na b<sub>2</sub> ∈ ℝ<sup>k</sup> ni vekta za upendeleo, σ(·) ni kitendakazi cha kuamilisha cha ReLu, na f(·) ni kitendakazi cha softmax kwa ajili ya utabiri wa lebo.

Kwa uwekaji tagi wa POS na NER, tunafafanua kazi ya kiwango cha neno kama chaguo la kukokotoa f linalolinganisha mfuatano wa kuingiza X na mfuatano wa kutoa Y. Yaani f : X ⟶ Y, ambapo X ni mfuatano wa uwakilishi wa muktadha uliofichwa (upachikaji) wa maandishi ya kuingiza, na Y ni mfuatano wa lebo za kutoa zinazolingana na maneno yaliyosimbwa na X. Kwa kuzingatia kwamba baadhi ya maneno yanagawanywa katika maneno madogo mengi, tunatumia neno dogo la kwanza katika kila neno kuwakilisha neno katika kiainishi.

Kwa ajili ya habari mada uainishaji (NTC), sisi kufafanua sentensi ngazi kazi sawa. Badala ya kupitisha upachikaji wa maneno kwa kiainishaji kichunguzi, tunapitisha upachikaji wa tokeni maalum kwa ajili ya uainishaji wa mfuatano (k.m. <s> kwa XLM-R). Tunakata ingizo linalojumuisha alama nyingi kuliko urefu wa juu wa mlolongo wa PLMs.

## 3.2 Kazi ya Udhibiti wa MasakhaPOS

Kama ilivyojadiliwa katika sehemu ya 2, kazi za udhibiti (Hewitt and Liang, 2019) zinaweza kutumika kuweka matokeo ya vipimo katika muktadha. Uchunguzi unaweza kufikia usahihi wa hali ya juu kwa kujifunza kutengeneza ramani ya aina za maneno kwa lebo, bila kutegemea maarifa ya lugha. Kwa mfano, kifaa cha kugundua (probe classifier) kinaweza kujifunza kuunganisha embedding ya neno "walk" na lebo ya POS "kitenzi", kwa kujifunza uhusiano kati ya aina ya neno na lebo (badala ya uhusiano kati ya jukumu la sintaksia na lebo). Hewitt na Liang (2019) wanapendekeza uteuzi kama njia mbadala ya usahihi halisi. Uchaguzi unafafanuliwa kama tofauti kati ya usahihi wa kazi ya lugha na usahihi wa kudhibiti. Kama kipimo, inatenga mchango wa maarifa ya lugha ya mfano-encoded kuchunguza utendaji.

Kazi ya kudhibiti inafanyizwa katika hatua mbili:

1. Fafanua tabia ya udhibiti wa nasibu kwa kila aina ya neno, yaani, toa lebo kwa nasibu kwa kila neno katika kamusi.

2. Weka lebo kwa njia ya kiamuzi kwenye korasi ya kazi asili kulingana na tabia ya udhibiti, yaani, weka kila neno na lebo yake nasibu iliyopangiwa.

Ili kufafanua kazi ya udhibiti kwa MasakhaPOS, tunaweka kila neno lenye sifa maalum katika seti ya data kwenye lebo ya POS yoyote kwa nasibu. Kisha, tunatumia uhusiano huu wa kisintetiki kurejesha alama za seti ya mafunzo / uthibitishaji / jaribio. Kulingana na Hewitt na Liang (2019), wakati wa kuunda mpangilio wa nasibu (tabia ya udhibiti), tunachagua lebo za POS kulingana na usambazaji wao wa kimajaribio katika seti ya data ya awali ya MasakhaPOS. Kazi za udhibiti zimeundwa kuwa na muundo na nasibu. Vituo vyetu vya MasakhaPOS vina muundo katika maana ya kwamba sikuzote aina ya neno imechorwa kwenye alama ileile, lakini mgawo huo hauna mpangilio wowote katika maana ya kwamba haitegemei fungu la maneno katika lugha.

## 3.3 Misingi ya Uchunguzi wa NTC na NER

Kazi za udhibiti hufafanua tabia za udhibiti wa kiwango cha neno, kwa hivyo haziwezi kutumika kwa kazi za kiwango cha sentensi. Ili kufafanua vibugio vya NTC, tunalinganisha utendaji wa vibugio vilivyopimwa kwenye PLMs na hivyo vilivyopimwa kwenye maelezo ya muktadha ya nasibu. Kufuata Hewitt na Manning (2019), tunatumia bi-LSTM isiyojifunza, na kutoa matokeo ya kiwango cha maneno ya wastani ili kuzalisha uwakilishi mmoja wa sentensi. Vibugio vilivyopimwa kwenye matokeo haya vinaweza kutumia taarifa za muktadha, lakini hakuna maarifa ya lugha.

NER ni kazi ngumu sana, kwa hiyo kazi za udhibiti zingeweza kubuniwa kwa ajili ya MasakhaNER. Hata hivyo, taratibu ni ngumu kwa sababu ya ukweli kwamba NER ni kweli span-kiwango kazi (aina zilizotajwa inaweza span maneno mengi). Sio wazi jinsi ya kupanua muundo wa tabia ya udhibiti wa Hewitt na Liang (2019) hadi span za maneno mengi. Ili kutoa muktadho kwa matokeo ya NER, tunarekebisha kwa nasibu miundo ya PLMs saba tulizochunguza ili kutumika kama msingi wa nasibu (Zhang na Bowman, 2018; Conneau et al., 2018). Tunakadiria maarifa yaliyochanganywa na modeli kwa kutoa alama ya F1 ya modeli ya nasibu kutoka alama ya F1 ya PLM inayolingana. Kwa kila safu, sisi kutaja hii kama probe kupata juu ya mstari wa msingi random.

## 4 Mpangilio wa Majaribio

## 4.1 Data

Wote MasakhaPOS (Dione et al., 2023) na MasakhaNER (Adelani et al., 2022) hushughulikia lugha 20 za Afrika. MasakhaNEWS (Adelani et al., 2023) inajumuisha lugha 16 za Afrika na ina makala za habari zilizochorwa na moja ya lebo saba za mada (biashara, burudani, afya, siasa, dini, michezo, teknolojia).

## 4.2 Lugha

Lugha sita katika utafiti wetu (Kiswahili, Igbo, Hausa, Luganda, isiXhosa, na Naija Pidgin) zimejumuishwa katika seti zote tatu za data za Masakhane. Tulichagua lugha hizi hasa ili kufunika familia kadhaa za lugha, masafa pana ya upatikanaji wa data, na viwango tofauti vya uwakilishi katika PLM zinazopo (kama ilivyonyeshwa kwenye Jedwali 1). Kama ilivyoonyeshwa katika Jedwali 2, lugha zinajumuisha familia nne za lugha katika Afrika ya Mashariki, Magharibi na Kusini.

p04-01.png

Jedwali la 2: Lugha zilizotumika katika utafiti wetu. Idadi ni tokeni katika korasi ya mC4 (Xue et al., 2021) inatumika kutoa dalili ya upatikanaji wa data pana.

## 4.3 PLMs

PLMs saba zilizochaguliwa kwa ajili ya utafiti wetu zinawakilisha mbinu zilizoanzishwa kwa ajili ya kuendeleza PLMs kwa lugha za Afrika. XLM-R-base na XLM-R-large (Conneau et al., 2020) hutumia mafunzo ya awali yenye lugha nyingi sana, wakati AfroXLMR-base, AfroXLMR-large (Alabi et al., 2022), na Nguni-XLMR-large (Meyer et al., 2024) zinabadilisha XLM-R ili iweze kutumika kwa seti iliyopunguzwa ya lugha za Afrika. Afro-XLMR inachukua mkabala mpana zaidi wa urekebishaji kuliko Nguni-XLMR, ambao unazingatia tu lugha nne za Kinguni, kundi la lugha zinazohusiana linalojumuisha isiXhosa. AfriBERTa (Ogueji et al., 2021) inawakilisha mafunzo ya awali yenye ufanisi wa kumbukumbu – ni modeli yetu ndogo zaidi kwa vigezo na ukubwa wa data ya mafunzo. AfroLM (Dossou et al., 2022) inawakilisha mafunzo ya awali yanayotumia sampuli kwa ufanisi, kwani kujifunza kwa kazi yenyewe kunazidisha data inayopatikana kwa kutambua sampuli za mafunzo zinazofaa.

## 5 Matokeo

Tunachora matokeo ya uchunguzi kwa POS, NER, na NTC mtawalia katika Kielelezo 3, Kielelezo 4, na Kielelezo 5. Sisi ripoti na kulinganisha matokeo bora-tabaka kwa kila lugha, mfano, na kazi katika Jedwali 3.

## 5.1 Uchanganuzi wa POS

Tunatathmini vichunguzi vyetu vya POS kwa kuzingatia uteuzi, ambao unakokotolewa kwa kutumia kazi ya udhibiti ya MasakhaPOS iliyoelezwa katika kifungu kidogo cha 3.2. Kama ilivyoonyeshwa katika Kielelezo 3, PLMs huonyesha uteuzi chanya katika tabaka zote kwa lugha zote, isipokuwa katika kesi ya Igbo. Hii inalingana na matokeo ya PLM yaliyoripotiwa awali kwa MasakhaPOS (Dione et al., 2023), ambapo usahihi wa POS tagging kwa Kigbo ulikuwa chini kuliko lugha zingine zote. Kigbo ni kutoka kwa familia ya Volta-Niger, ambayo inawakilishwa kwa kiasi kidogo katika seti za data za mifano saba yote (kama ilivyooneshwa kwenye Jedwali 4 katika kiambatisho). Hii inazuia faida ya uhamishaji wa kati ya lugha kwa Kigbo.

p05-01.png

Kielelezo 3: Uteuzi wa kichunguzi kwa uwekaji tagi za POS (tofauti kati ya usahihi wa MasakhaPOS na usahihi wa kazi ya kudhibiti), katika tabaka zote na lugha 6 za Afrika.

Kwa lugha zote nyingine, uteuzi wa POS ni chanya kila mara, ikionyesha kwamba majukumu ya kisintaksia yanahifadhiwa kwa uaminifu katika maelezo yaliyofichwa ya PLM. Muundo wazi unaonekana katika usambazaji wa habari za POS kwenye tabaka. Uchaguzi wa probe ni chini katika tabaka za awali, huongezeka polepole katika tabaka za kati, hufikia kilele na hushikamana katika tabaka za kina, na hatimaye hupungua kidogo katika tabaka za mwisho. Muundo huu unalingana na utafiti uliopo unaonyesha kwamba tabaka za kati hadi za mwisho huhifadhi sifa za sintaksia kwa ufanisi zaidi (Rogers et al., 2020).

AfroLM inajitokeza kwa kusimba kiasi kikubwa cha taarifa za POS, ikifikia uteuzi wa juu kabisa kwa jumla katika lugha nne kati ya sita. Ingawa sababu halisi ya hili haijulikani, inawezekana kwamba ujifunzaji-kazi-husishi hutumiwa kuchagua mifano ya mafunzo ambayo huboresha maarifa ya kisintaksia ya mfano wakati wa mafunzo ya awali. Kati ya mifano ya kina zaidi, AfroXLMR-large inaonyesha ujuzi mkubwa zaidi wa ndani wa sintaksia kwa jumla, hata kufikia alama za uteuzi wa busara kwa Igbo katika tabaka za kina zaidi. Tofauti katika uteuzi kati ya AfroXLMR na XLM-R inaangazia uwezo wa urekebishaji wa lugha nyingi kusimba maarifa ya kiisimu kuhusu lugha maalum. Vile vile, Nguni-XLMR, inaonyesha utendaji bora wa kichunguzi kwa isiXhosa, moja ya lugha zake nne lengwa.

Tunajumuisha usahihi wa probe asilia kwa ajili ya POS tagging katika Picha 6 katika kiambatisho. Usahihi ni wa juu sana, ukilinganishwa kwa faida na utendaji wa PLM uliowahi kutangazwa kwa MasakhaPOS (Dione et al., 2023).

## 5.2 NER

Ili kuweka vichunguzi vyetu vya NER katika muktadha, tunakokotoa tofauti kwa kila tabaka kati ya alama za F1 za vichunguzi vilivyofunzwa kwenye PLM na wenzao walioanzishwa upya (vilivyoelezwa katika kifungu kidogo cha 3.3). Kama ilivyonyeshwa katika Picha 4, vipimo vilivyochunguzwa kwenye PLMs mara kwa mara vinaonyesha faida za utendaji juu ya msingi wa nasibu katika tabaka zote na lugha zote. Mwelekeo wa jumla ulioonekana kwa vipimo vya NER ni sawa na ule wa vipimo vya POS. AfroXLMR inapata faida za juu zaidi za uchunguzi katika lugha mbalimbali, huku Nguni-XLMR ikifanya vizuri hasa kwa isiXhosa. Kama katika uainishaji wa POS, utendaji wa vipima unafikia kilele katika tabaka za kati hadi za mwisho.

p06-01.png

Kielelezo 4: Mafanikio ya utendaji wa uchunguzi kwa utambulishaji wa NER (maboresho ya F1 juu ya usanifu wa PLM ulioanzishwa upya kwa nasibu), katika tabaka zote na lugha 6 za Afrika.

Pia tunaona ushahidi wa uwakilishi wa maarifa ya lugha mbalimbali. Luganda haijajumuishwa katika data ya mafunzo ya awali ya AfroXLMR wala Nguni-XLMR lakini zote mbili zinaonyesha ongezeko la juu la utendaji wa uchunguzi kwa Luganda kuliko AfroLM, ambayo imefunzwa awali kwa Luganda. Waganda ni wa familia ya lugha ya Bantu, ambayo inawakilishwa vizuri zaidi kuliko familia nyingine katika habari za kabla ya mafunzo ya PLM (kama inavyoonyeshwa kwenye Mchoro wa 4 kwenye nyongeza). Hii inaonyesha kwamba PLM zinasimba ufanano wa kilugha kati ya lugha tofauti. Ujifunzaji wa uwakilishi kati ya lugha huu ndio utaratibu nyuma ya utendaji wa kuvutia wa zero-shot wa PLMs ulioripotiwa hapo awali kwenye MasakhaNER (Adelani et al., 2022).

## 5.3 Uainishaji wa Mada za Habari (NTC)

Ili kuweka muktadha wa vichunguzi vyetu vya NTC, tunalinganisha usahihi wa uainishaji wa vichunguzi vilivyofunzwa kwenye PLM na vichunguzi vilivyofunzwa kwenye misingi ya nasibu, ya kimuktadha (iliyoelezwa katika kifungu kidogo cha 3.3). Kielelezo 5 kinapanga usahihi wa vichunguzi pamoja na utendaji wa msingi wa nasibu. Kwa upande wa POS na NER, ubadilishaji wa lugha mbalimbali unaboresha uwakilishi wa sentensi kwa ajili ya lugha zilizolengwa. Zaidi ya hayo, matokeo ya uchunguzi wa NTC yanatofautiana na mwenendo ulioripotiwa kwa POS na NER.

Usahihi wa vichunguzi unabakiwa kuwa thabiti kwa kiasi kikubwa katika tabaka zote, jambo linalolingana na kazi za awali zilizonyesha kuwa habari za maana za kiwango cha sentensi zimesambazwa katika tabaka (Tenney et al., 2019a). Kigezo kimoja cha kipekee hapa ni Luganda, ambayo inaonyesha tofauti kubwa katika tabaka na ndio lugha pekee ambayo baadhi ya tabaka za PLM zinaanguka chini ya utendaji wa kichunguzi nasibu. Hatuwezi kuelezea tabia hii. Inawezekana kwamba uhaba wa data ya Luganda (angalia Jedwali 2) ni sababu inayochangia na kwamba, kinyume na maarifa ya kisarufi, maarifa ya semantiki ya lugha mbalimbali hayahamishiki kwa ufanisi.

## 5.4 Uchambuzi wa Mifumo Kwa Kazi

Jedwali 3 orodhesha matokeo kwa tabaka bora zaidi kwa kila PLM, katika lugha na kazi zote. Kwa kila PLM na lugha, pia inaonyesha hadi kiwango gani lugha inawakilishwa na mfano: (1) haijajumuishwa kabisa, (2) imejumuishwa katika mafunzo ya awali lakini si katika urekebishaji, au (3) imejumuishwa katika mafunzo ya awali au urekebishaji. Jedwali linagundua mitindo inayoshikilia katika kazi zote tatu.

Uboreshaji wa lugha nyingi unajulikana kuwa njia thabiti ya kuboresha utendaji wa hatua zinazofuata kwa lugha zenye rasilimali chache. Matokeo yetu yanaonyesha kwamba hili linafanikiwa, kwa sehemu, kwa kuimarisha uwakilishi wa ndani wa lugha za lengo. AfroXLMR-large na Nguni-XLMR-large zina matukio zaidi ya tabaka zinazofanya kazi vizuri zaidi (kesi sita kila moja). AfroXLMR-large inafanya kazi vizuri zaidi katika Kiswahili, Kigbo, na Kihauza, zote tatu zinazotoka kwenye familia tofauti za lugha. Uboreshaji wa multilingual wa AfroXLMR ni wa ufanisi mkubwa katika kuboresha uigaji wa sifa za lugha katika lugha zinazotofautiana kimuundo. Nguni-XLMR-large inafanya kazi vizuri zaidi kwa isiXhosa na Luganda (ambayo pia ni ya familia ya lugha za Bantu). Urekebishaji wa Nguni-XLMR uliolenga zaidi na kuelekezwa kwa lugha huongeza kwa ufanisi maarifa ya lugha kwa seti ndogo zaidi ya lugha zinazohusiana.

p07-01.png

Picha ya 5: Probe kwa usahihi wa mada ya habari (iliyoratibiwa kwa kulinganisha na muktadha wa neno kwa neno) katika safu zote na lugha 6 za Afrika.

Mchoro ulio wazi katika Jedwali 3 ni ukweli kwamba tabaka zote zinazofanya vizuri zaidi (isipokuwa mbili) hutokea katika PLM zinazowakilisha lugha zilizochunguzwa katika hatua yao ya mwisho ya mafunzo ya awali (ama wakati wa urekebishaji au katika mafunzo ya awali bila urekebishaji uliofuata). Matokeo ya safu bora (herufi nzito katika jedwali) karibu kila mara hutokea pamoja na uwakilishi wa juu zaidi wa lugha (★★). Tofauti pekee na hii ni Luganda, ambayo Nguni-XLMR-large inapata matokeo mawili bora zaidi. Ingawa tayari tumejadili ushahidi wa kujifunza uwakilishi kati ya lugha bila mfano, ni wazi kwamba kujumuisha lugha katika mafunzo ya awali ni muhimu kwa kuweka maarifa ya kimuundo na semantiki maalum kwa lugha.

## 6 Hitimisho

Kazi hii inatoa uchambuzi wa mifumo wa maarifa ya lugha yaliyochanganywa katika PLMs kwa lugha za Afrika. Kupitia majaribio mengi ya kugundua katika PLMs saba na lugha sita za Afrika zinazotofautiana kwa aina, tunaangazia mienendo ya jinsi PLMs zinavyoonyesha habari za sintaksia na maana. Ili kuweka matokeo yetu katika muktadha tunabuni kazi ya kudhibiti kwa ajili ya kuweka alama za POS na kutumia viwango vya msingi vilivyowekwa kwa bahati nasibu ili kulinganisha na matokeo ya uchunguzi wa NER na NTC. Tunaonyesha kuwa urekebishaji wa lugha nyingi unaboresha kwa uaminifu uwakilishi fiche kwa lugha lengwa. Wakati maarifa ya kiisimu ya kiwango cha kipashio msingi kimsingi husimbwa katika tabaka za kati na za kina, habari za semantiki za kiwango cha sentensi husambazwa katika tabaka zote. Tunapata ushahidi kwamba kujifunza kati ya lugha huimarisha maelezo kwa lugha zenye rasilimali chache, kama vile Luganda, lakini haiwezi kutegemewa kufanya hivyo kwa lugha zisizowakilishwa vya kutosha, kama vile Igbo. Tunatumaini kazi hii itaangazia utafiti zaidi kwenye makutano ya uwezo wa kufasiriwa na NLP kwa lugha za Afrika.

p08-01.png

Jedwali 3: Utendaji wa safu bora kwa kila kazi ya uchunguzi, huku utendaji bora wa jumla wa kazi ukionyeshwa kwa herufi nzito. Tunaonyesha hili pamoja na ufunikaji wa lugha wa modeli ili kuashiria jinsi ujumuishaji wa lugha unaboresha utendaji wa uchunguzi. ✩✩ inaashiria hakuna lugha iliyojumuishwa katika mafunzo ya awali au urekebishaji, ★✩ inaonyesha lugha ilijumuishwa katika modeli msingi lakini si katika modeli iliyorekebishwa, huku ★★ ikionyesha modeli ilifunzwa awali au kurekebishwa kwa lugha hiyo.

## Mapungufu

Kama ilivyojadiliwa katika Sehemu ya 2, kubuni kazi za kudhibiti kwa NER ilionekana kuwa changamoto. Ingawa majukumu ya udhibiti yanabuniwa hasa kwa ajili ya majukumu ya kiwango cha neno, NER inatoa matatizo kwa sababu huluki zenye majina mara nyingi hushughulikia maneno mengi. Hilo hufanya iwe vigumu kutumia mfumo wa kawaida wa kudhibiti mambo kwa njia yenye maana. Badala yake, tulitegemea viwango vya msingi vya random, ambavyo, ingawa hutumiwa kwa kawaida, vinajulikana kuwa na vikwazo fulani (Belinkov, 2022; Hewitt na Liang, 2019).

Katika utafiti huu, sisi kutumika subword ya kwanza kama pembejeo kwa ajili ya classifier align ishara na uwakilishi wao siri. Hata hivyo, hata uchaguzi wa mkakati wa subword pooling unaweza kufanya tofauti katika utendaji wa kuchunguza (Ács et al., 2021). Mikakati mingine ya kukusanya, kama vile neno dogo la mwisho, ukusanyaji wastani, au uangalifu juu ya maneno madogo, inaweza kutoa ufahamu tofauti, hasa kwa lugha zenye utajiri wa mofolojia na viwango vya juu vya ugawaji wa maneno madogo. Kazi ya baadaye inapaswa kulinganisha athari za mbinu tofauti za kukusanya maneno katika kazi mbalimbali za kisarufi na semantiki kwa lugha za Kiafrika.

## Shukrani

Wisdom Aduah alikuwa mwanafunzi wa Google DeepMind katika AIMS Afrika Kusini, katika programu ya AI for Science Masters wakati alipofanya utafiti huu.

## Maelezo

1 https://www.masakhane.io/

## Marejeo

Judit Ács, Ákos Kádár, and András Kornai. 2021. Subword pooling makes a difference. In Proceedings of the 16th Conference of the European Chapter of the Association for Computational Linguistics, EACL 2021. Association for Computational Linguistics.

David Adelani, Graham Neubig, Sebastian Ruder, Shruti Rijhwani, Michael Beukman, Chester Palen-Michel, Constantine Lignos, Jesujoba Alabi, Shamsuddeen Muhammad, Peter Nabende, Cheikh M. Bamba Dione, Andiswa Bukula, Rooweither Mabuya, Bonaventure F. P. Dossou, Blessing Sibanda, Happy Buzaaba, Jonathan Mukiibi, Godson Kalipe, Derguene Mbaye, Amelia Taylor, Fatoumata Kabore, Chris Chinenye Emezue, Anuoluwapo Aremu, Perez Ogayo, Catherine Gitau, Edwin Munkoh-Buabeng, Victoire Memdjokam Koagne, Allahsera Auguste Tapo, Tebogo Macucwa, Vukosi Marivate, Mboning Tchiaze Elvis, Tajuddeen Gwadabe, Tosin Adewumi, Orevaoghene Ahia, Joyce Nakatumba-Nabende, Neo Lerato Mokono, Ignatius Ezeani, Chiamaka Chukwuneke, Mofetoluwa Oluwaseun Adeyemi, Gilles Quentin Hacheme, Idris Abdulmumin, Odunayo Ogundepo, Oreen Yousuf, Tatiana Moteu, and Dietrich Klakow. 2022. MasakhaNER 2.0: Africa-centric transfer learning for named entity recognition. In Proceedings of the 2022 Conference on Empirical Methods in Natural Language Processing, pages 4488–4508, Abu Dhabi, United Arab Emirates. Association for Computational Linguistics.

David Ifeoluwa Adelani, Marek Masiak, Israel Abebe Azime, Jesujoba Alabi, Atnafu Lambebo Tonja, Christine Mwase, Odunayo Ogundepo, Bonaventure F. P. Dossou, Akintunde Oladipo, Doreen Nixdorf, Chris Chinenye Emezue, Sana Al-azzawi, Blessing Sibanda, Davis David, Lolwethu Ndolela, Jonathan Mukiibi, Tunde Ajayi, Tatiana Moteu, Brian Odhiambo, Abraham Owodunni, Nnaemeka Obiefuna, Muhidin Mohamed, Shamsuddeen Hassan Muhammad, Teshome Mulugeta Ababu, Saheed Abdullahi Salahudeen, Mesay Gemeda Yigezu, Tajuddeen Gwadabe, Idris Abdulmumin, Mahlet Taye, Oluwabusayo Awoyomi, Iyanuoluwa Shode, Tolulope Adelani, Habiba Abdulganiyu, Abdul-Hakeem Omotayo, Adetola Adeeko, Abeeb Afolabi, Anuoluwapo Aremu, Olanrewaju Samuel, Clemencia Siro, Wangari Kimotho, Onyekachi Ogbu, Chinedu Mbonu, Chiamaka Chukwuneke, Samuel Fanijo, Jessica Ojo, Oyinkansola Awosan, Tadesse Kebede, Toadoum Sari Sakayo, Pamela Nyatsine, Freedmore Sidume, Oreen Yousuf, Mardiyyah Oduwole, Kanda Tshinu, Ussen Kimanuka, Thina Diko, Siyanda Nxakama, Sinodos Nigusse, Abdulmejid Johar, Shafie Mohamed, Fuad Mire Hassan, Moges Ahmed Mehamed, Evrard Ngabire, Jules Jules, Ivan Ssenkungu, and Pontus Stenetorp. 2023. MasakhaNEWS: News topic classification for African languages. In Proceedings of the 13th International Joint Conference on Natural Language Processing and the 3rd Conference of the Asia-Pacific Chapter of the Association for Computational Linguistics (Volume 1: Long Papers), pages 144–159, Nusa Dua, Bali. Association for Computational Linguistics.

Jesujoba O. Alabi, David Ifeoluwa Adelani, Marius Mosbach, and Dietrich Klakow. 2022. Adapting pretrained language models to African languages via multilingual adaptive fine-tuning. In Proceedings of the 29th International Conference on Computational Linguistics, pages 4336–4349, Gyeongju, Republic of Korea. International Committee on Computational Linguistics.

Guillaume Alain and Yoshua Bengio. 2017. Understanding intermediate layers using linear classifier probes.

Arnav Arora, Lucie-aimée Kaffee, and Isabelle Augenstein. 2023. Probing pre-trained language models for cross-cultural differences in values. In Proceedings of the First Workshop on Cross-Cultural Considerations in NLP (C3NLP), pages 114–130, Dubrovnik, Croatia. Association for Computational Linguistics.

David Arps, Laura Kallmeyer, Younes Samih, and Hassan Sajjad. 2024. Multilingual nonce dependency treebanks: Understanding how language models represent and process syntactic structure. In Proceedings of the 2024 Conference of the North American Chapter of the Association for Computational Linguistics: Human Language Technologies (Volume 1: Long Papers), pages 7822–7844, Mexico City, Mexico. Association for Computational Linguistics.

Yonatan Belinkov. 2022. Probing Classifiers: Promises, Shortcomings, and Advances. Computational Linguistics, 48(1):207–219.

Yonatan Belinkov, Nadir Durrani, Fahim Dalvi, Hassan Sajjad, and James Glass. 2017. What do neural machine translation models learn about morphology? In Proceedings of the 55th Annual Meeting of the Association for Computational Linguistics (Volume 1: Long Papers), pages 861–872, Vancouver, Canada. Association for Computational Linguistics.

Grzegorz Chrupała, Bertrand Higy, and Afra Alishahi. 2020. Analyzing analytical methods: The case of phonology in neural models of spoken language. In Proceedings of the 58th Annual Meeting of the Association for Computational Linguistics, pages 4146–4156, Online. Association for Computational Linguistics.

Alexis Conneau, Kartikay Khandelwal, Naman Goyal, Vishrav Chaudhary, Guillaume Wenzek, Francisco Guzmán, Edouard Grave, Myle Ott, Luke Zettlemoyer, and Veselin Stoyanov. 2020. Unsupervised cross-lingual representation learning at scale. In Proceedings of the 58th Annual Meeting of the Association for Computational Linguistics, pages 8440–8451, Online. Association for Computational Linguistics.

Alexis Conneau, German Kruszewski, Guillaume Lample, Loïc Barrault, and Marco Baroni. 2018. What you can cram into a single $&!#* vector: Probing sentence embeddings for linguistic properties. In Proceedings of the 56th Annual Meeting of the Association for Computational Linguistics (Volume 1: Long Papers), pages 2126–2136, Melbourne, Australia. Association for Computational Linguistics.

Cheikh M. Bamba Dione, David Ifeoluwa Adelani, Peter Nabende, Jesujoba Alabi, Thapelo Sindane, Happy Buzaaba, Shamsuddeen Hassan Muhammad, Chris Chinenye Emezue, Perez Ogayo, Anuoluwapo Aremu, Catherine Gitau, Derguene Mbaye, Jonathan Mukiibi, Blessing Sibanda, Bonaventure F. P. Dossou, Andiswa Bukula, Rooweither Mabuya, Allahsera Auguste Tapo, Edwin Munkoh-Buabeng, Victoire Memdjokam Koagne, Fatoumata Ouoba Kabore, Amelia Taylor, Godson Kalipe, Tebogo Macucwa, Vukosi Marivate, Tajuddeen Gwadabe, Mboning Tchiaze Elvis, Ikechukwu Onyenwe, Gratien Atindogbe, Tolulope Adelani, Idris Akinade, Olanrewaju Samuel, Marien Nahimana, Th'eog'ene Musabeyezu, Emile Niyomutabazi, Ester Chimhenga, Kudzai Gotosa, Patrick Mizha, Apelete Agbolo, Seydou Traore, Chinedu Uchechukwu, Aliyu Yusuf, Muhammad Abdullahi, and Dietrich Klakow. 2023. MasakhaPOS: Part-of-speech tagging for typologically diverse African languages. In Proceedings of the 61st Annual Meeting of the Association for Computational Linguistics (Volume 1: Long Papers), pages 10883–10900, Toronto, Canada. Association for Computational Linguistics.

Bonaventure F. P. Dossou, Atnafu Lambebo Tonja, Oreen Yousuf, Salomey Osei, Abigail Oppong, Iyanuoluwa Shode, Oluwabusayo Olufunke Awoyomi, and Chris Emezue. 2022. AfroLM: A self-active learning-based multilingual pretrained language model for 23 African languages. In Proceedings of The Third Workshop on Simple and Efficient Natural Language Processing (SustaiNLP), pages 52–64, Abu Dhabi, United Arab Emirates (Hybrid). Association for Computational Linguistics.

Muhammad Usman Hadi, Qasem Al Tashi, Abbas Shah, Rizwan Qureshi, Amgad Muneer, Muhammad Irfan, Anas Zafar, Muhammad Bilal Shaikh, Naveed Akhtar, Jia Wu, et al. 2024. Large language models: a comprehensive survey of its applications, challenges, limitations, and future prospects. Authorea Preprints.

John Hewitt and Percy Liang. 2019. Designing and interpreting probes with control tasks. In Conference on Empirical Methods in Natural Language Processing. Association for Computational Linguistics.

John Hewitt and Christopher D. Manning. 2019. A structural probe for finding syntax in word representations. In Proceedings of the 2019 Conference of the North American Chapter of the Association for Computational Linguistics: Human Language Technologies, Volume 1 (Long and Short Papers), pages 4129–4138, Minneapolis, Minnesota. Association for Computational Linguistics.

Jue Hou, Anisia Katinskaia, Lari Kotilainen, Sathianpong Trangcasanchai, Anh-Duc Vu, and Roman Yangarber. 2024. What do transformers know about government? In Proceedings of the 2024 Joint International Conference on Computational Linguistics, Language Resources and Evaluation (LREC-COLING 2024), pages 17459–17472, Torino, Italia. ELRA and ICCL.

Anisia Katinskaia and Roman Yangarber. 2024. Probing the category of verbal aspect in transformer language models. In Findings of the Association for Computational Linguistics, pages 3347–3366, United States. The Association for Computational Linguistics. Findings of the Association for Computational Linguistics : NAACL 2024; Conference date: 16-06-2024 Through 21-06-2024.

Daoyang Li, Mingyu Jin, Qingcheng Zeng, Haiyan Zhao, and Mengnan Du. 2024. Exploring multilingual probing in large language models: A cross-language analysis. Preprint, arXiv:2409.14459.

Haoyan Luo and Lucia Specia. 2024. From understanding to utilization: A survey on explainability for large language models. Preprint, arXiv:2401.12874.

Francois Meyer, Haiyue Song, Abhisek Chakrabarty, Jan Buys, Raj Dabre, and Hideki Tanaka. 2024. NGLUEni: Benchmarking and adapting pretrained language models for nguni languages. In Proceedings of the 2024 Joint International Conference on Computational Linguistics, Language Resources and Evaluation (LREC-COLING 2024), pages 12247–12258, Torino, Italia. ELRA and ICCL.

Kelechi Ogueji, Yuxin Zhu, and Jimmy Lin. 2021. Small data? no problem! exploring the viability of pretrained multilingual language models for low-resourced languages. In Proceedings of the 1st Workshop on Multilingual Representation Learning, pages 116–126, Punta Cana, Dominican Republic. Association for Computational Linguistics.

Tiago Pimentel, Josef Valvoda, Rowan Hall Maudslay, Ran Zmigrod, Adina Williams, and Ryan Cotterell. 2020. Information-theoretic probing for linguistic structure. In Proceedings of the 58th Annual Meeting of the Association for Computational Linguistics, pages 4609–4622, Online. Association for Computational Linguistics.

Anna Rogers, Olga Kovaleva, and Anna Rumshisky. 2020. A primer in BERTology: What we know about how BERT works. Transactions of the Association for Computational Linguistics, 8:842–866.

Ian Tenney, Dipanjan Das, and Ellie Pavlick. 2019a. BERT rediscovers the classical NLP pipeline. In Proceedings of the 57th Annual Meeting of the Association for Computational Linguistics, pages 4593–4601, Florence, Italy. Association for Computational Linguistics.

Ian Tenney, Patrick Xia, Berlin Chen, Alex Wang, Adam Poliak, R Thomas McCoy, Najoung Kim, Benjamin Van Durme, Sam Bowman, Dipanjan Das, and Ellie Pavlick. 2019b. What do you learn from context? probing for sentence structure in contextualized word representations. In International Conference on Learning Representations.

Linting Xue, Noah Constant, Adam Roberts, Mihir Kale, Rami Al-Rfou, Aditya Siddhant, Aditya Barua, and Colin Raffel. 2021. mT5: A massively multilingual pre-trained text-to-text transformer. In Proceedings of the 2021 Conference of the North American Chapter of the Association for Computational Linguistics: Human Language Technologies, pages 483–498, Online. Association for Computational Linguistics.

Kelly Zhang and Samuel Bowman. 2018. Language modeling teaches you more than translation does: Lessons learned through auxiliary syntactic task analysis. In Proceedings of the 2018 EMNLP Workshop BlackboxNLP: Analyzing and Interpreting Neural Networks for NLP, pages 359–361, Brussels, Belgium. Association for Computational Linguistics.

## Habari za Data

p12-01.png

Jedwali la 4: Usambazaji wa seti za data za Kiafrika kwa familia ya lugha

## B Takwimu

p12-02.png

Kielelezo 6: Usahihi halisi kwa ajili ya POS tagging.

p13-01.png

Picha 7: Alama za F1 za asili kwa Utambuzi wa Huluki Zenye Majina.
