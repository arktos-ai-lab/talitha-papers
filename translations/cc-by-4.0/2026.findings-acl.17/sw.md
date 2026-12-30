> Machine translation (sw) of "PUMA: Projected Universal Multilingual ASR for Low-Resource Settings. Application to Diverse African Languages" by Ilyes Oukid, Bilal Faye, Hanane Azzag, Mustapha Lebbah, Said Yacine Boulahia, https://aclanthology.org/2026.findings-acl.17/, licensed Creative Commons Attribution 4.0 International (https://creativecommons.org/licenses/by/4.0/). Translation by Ernst van Gassen (Arktos AI Lab), made with open models (fix-deepseek-v4-pro, glossary, madlad-7b, rescue-deepseek-v4-pro); checked against the original by automated review, and sentences with errors were replaced by another open-model translation; not reviewed by a human; changes were made.

## PUMA: ASR ya Lugha Nyingi Iliyoakisiwa kwa Mazingira ya Rasilimali Chache. Matumizi kwa Lugha Mbalimbali za Afrika

Ilyes Oukid, Bilal Faye, Hanane Azzag, Mustapha Lebbah, Said Yacine Boulahia

**Taasisi**  
Ilyes Oukid1,3, Bilal Faye1, Hanane Azzag1, Mustapha Lebbah2, Said Yacine Boulahia3  
1LIPN CNRS UMR 7030, USPN, Villetaneuse, France  
2DAVID Lab, UVSQ, Paris-Saclay University, Versailles, France  
3Ecole Militaire Polytechnique, Algiers, Algeria  
  
, 

## Muhtasari

Mifumo ya ASR ya lugha nyingi mara nyingi inashindwa kujumlisha kwa lugha zenye rasilimali chache na tofauti za kiisimu huku ikibaki kuwa na gharama kubwa kupanua. Tunawasilisha PUMA, modeli ya ASR ya lugha nyingi iliyounganishwa ambayo inaboresha utendaji wa rasilimali chache kwa utata uliopunguzwa wa modeli. PUMA inatumia moduli ya Uakisi wa Lugha ya Kijumla (ULP) inayounganisha kipashio msingi cha lugha kinachoweza kujifunza na uwakilishi wa akustika, kuwezesha usindikaji unaozingatia lugha kupitia vigezo vilivyoshirikiwa. Majaribio kwenye lugha mbalimbali za Afrika yanaonyesha upunguzaji thabiti wa kiwango cha makosa ya maneno juu ya linganishi imara za lugha nyingi, ikionyesha uthabiti ulioboreshwa na ujumlishaji. Msimbo wetu unapatikana kwenye URL ifuatayo ya GitHub: https://github.com/ilyes-okd/PUMA

## 1 Utangulizi

Maendeleo ya hivi karibuni katika Utambuzi wa Usemi wa Kiotomatiki (ASR) yamechochewa na mafunzo ya awali ya kujisimamia kwa kiwango kikubwa na usanifu unaotegemea transfoma ambao kwa ufanisi huiga vitegemezi vya muda mrefu (Baevski et al., 2021; Liu et al., 2023; Rekesh et al., 2023; Sudo et al., 2024; Xue et al., 2024; Team, 2025). Licha ya mafanikio haya, utendaji wa ASR unabaki kuwa duni kwa lugha zenye rasilimali chache na tofauti za kiisimu. Pengo hili linajitokeza zaidi kwa lugha nyingi za Afrika, ambapo data chache zilizofafanuliwa, mofolojia tajiri, na utofauti mkubwa wa kifonetiki hutoa changamoto kwa modeli zilizofunzwa hasa kwenye lugha yenye rasilimali nyingi. ASR ya lugha nyingi inalenga kupunguza uhaba wa data kwa kushirikisha uwakilishi kati ya lugha, lakini mbinu zilizopo kwa kawaida hutegemea adapta mahususi za lugha, moduli za kuweka masharti, au mikakati ya uboreshaji (Chen et al., 2024; Hu et al., 2024; Inoue et al., 2024; Bai et al., 2024; Samin et al., 2025; Xue et al., 2025). Ingawa zinafaa kwa seti maalum ya lugha, miundo hii inaleta ukuaji wa vigezo na kuzuia uwezo wa kupanuka, na kufanya iwe vigumu kupanua modeli kwa lugha mpya au zisizowakilishwa vya kutosha. Kwa sababu hiyo, mifumo ya sasa ya lugha nyingi inajitahidi kusawazisha ufahamu wa lugha na ushirikishaji bora wa vigezo, na kusababisha ujumlishaji mdogo katika mazingira yenye rasilimali chache.

Tunashughulikia kikwazo hiki kwa kupendekeza PUMA, modeli ya ASR ya lugha nyingi iliyounganishwa ambayo inafanikisha uchakataji unaozingatia lugha bila kuanzisha vipengele mahususi vya lugha. PUMA imejengwa kuzunguka moduli ya pamoja ya Uakisi wa Lugha ya Kawaida (ULP) ambayo hufanya kazi kwenye uwakilishi wa akustika uliounganishwa na vipashio msingi vya lugha vinavyoweza kujifunza. Muundo huu unawezesha modeli kusimba viashiria mahususi vya lugha kupitia utaratibu mmoja wa uakisi ulioshirikishwa, ukihifadhi uwezo wa kupanuka huku ukiboresha uhamishaji kati ya lugha.

Tunatathmini PUMA kwenye kigezo cha lugha za Afrika zenye rasilimali chache chini ya mipangilio ya mafunzo ya lugha moja, ya lugha nyingi inayoendelea, na ya lugha nyingi kwa wakati mmoja. Katika usanidi wote, PUMA inazidi mara kwa mara linganishi imara za lugha nyingi, ikionyesha uthabiti ulioboreshwa na ujumlishaji bila kuongeza utata wa modeli.

Michango mikuu ya kazi hii ni kama ifuatavyo:

Tunawasilisha PUMA, usanifu wa ASR ya lugha nyingi nyepesi na inayoweza kupanuka ambao unafanikisha unukuzi unaotambua lugha bila kutegemea adapta mahususi za lugha au vigezo mahususi vya kazi.

Tunapendekeza utaratibu wa umoja wa masharti ya lugha unaotegemea moduli ya Uakisi wa Lugha ya Kijumla (ULP) yenye vipashio msingi vya lugha vinavyoweza kujifunza, kuwezesha ushirikishwaji kamili wa vigezo katika lugha zote huku ukibaki unaweza kubadilika kwa mazingira ya rasilimali chache.

Tunafanya tathmini ya kina kwenye lugha kumi za Afrika zenye rasilimali chache, ikijumuisha taratibu za mafunzo ya lugha moja, ya lugha nyingi ya kimaendeleo, na ya lugha nyingi kwa wakati mmoja.

Tunaonyesha kuwa PUMA inafikia utendaji wa kushindana au bora ikilinganishwa na modeli kubwa zaidi kwenye vigezo vya kupimia vya ASR vya kusimamiwa na vya zero-shot, huku ikitumia vigezo vichache zaidi vinavyoweza kufunzwa.

## 2 Kazi Zinazohusiana

## ASR ya Lugha Nyingi yenye Uwakilishi wa Pamoja.

Mifumo ya awali ya ASR ya lugha nyingi ya mwisho-hadi-mwisho ilichunguza kufunza modeli moja katika lugha nyingi ili kujifunza uwakilishi wa pamoja wa akustika na kuwezesha uhamishaji kati ya lugha (Toshniwal et al., 2018; Kannan et al., 2019; Pratap et al., 2020; Li et al., 2021; Tjandra et al., 2023). Kwa kushiriki vigezo, modeli hizi zinaboresha utambuzi kwa lugha zisizowakilishwa vya kutosha kupitia uhamishaji kutoka kwa data yenye rasilimali nyingi. Hata hivyo, usanifu ulioshirikishwa kikamilifu mara nyingi hushindwa kuiga sifa za kifonolojia na kimofolojia mahususi kwa lugha, hasa kwa lugha zilizo mbali kwa lugha au zisizo na uwiano mkubwa, na kusababisha utendakazi duni katika mazingira yenye rasilimali chache kama vile lugha nyingi za Afrika.

## Ujifunzaji wa Uwakilishi wa Usemi kwa Kujisimamia.

Kujifunza kwa kujisimamia kwa kiasi kikubwa kumeboresha ASR ya lugha nyingi kwa kuruhusu kujifunza kwa uwakilishi thabiti wa sauti kutoka kwa kiasi kikubwa cha usemi usio na alama. Modeli kama vile wav2vec 2.0 (Baevski et al., 2020), XLSR (Conneau et al., 2021), XLS-R (Babu et al., 2022), na Universal Speech Model (USM) (Zhang et al., 2023) zimeonyesha uhamishaji imara kwa lugha zenye rasilimali chache baada ya uboreshaji wa kisimamiwa. Hata hivyo, mbinu hizi kwa kawaida hutegemea urekebishaji wa mkondo wa chini na hutoa mifumo michache ya kuiga kwa uwazi utambulisho wa lugha, jambo ambalo linaweza kuzuia uthabiti linapotumika kwa familia za lugha zenye utofauti mkubwa au zenye mofolojia tajiri.

## ASR ya Lugha Nyingi yenye Msingi wa Adapta.

Ili kushughulikia vikwazo vya modeli zilizoshirikishwa kikamilifu, usanifu wa ASR ya lugha nyingi wenye msingi wa adapta huanzisha moduli mahususi kwa lugha juu ya mfumo mkuu ulioshirikishwa (Yu et al., 2023). Massively Multilingual Speech (MMS) (Pratap et al., 2024), kwa mfano, hujengwa juu ya uwakilishi wa wav2vec 2.0 na hutumia adapta maalum kwa kila lugha ili kuboresha utaalamu. Ingawa ni fanisi, miundo kama hiyo huongeza idadi ya vigezo kwa mstari na idadi ya lugha, ikipunguza uwezo wa kupanuka na kutatiza upelekaji katika hali za rasilimali chache ambapo lugha mpya lazima ziongezwe kwa ufanisi.

## ASR ya Kiwango Kikubwa na Zero-Shot ya Lugha Nyingi

Kazi za hivi karibuni zimelenga ASR ya kiwango kikubwa na zero-shot ili kupanua ufunikaji kwa lugha ambazo hazijaonekana wakati wa mafunzo yaliyosimamiwa. Whisper (Radford et al., 2023) hufanikisha ufunikaji mpana wa lugha nyingi kupitia mafunzo ya kazi nyingi kwa kiwango kikubwa, huku mbinu maalum za zero-shot zikilenga zaidi utambuzi wa lugha ambazo hazijaonekana (Zhao et al., 2025; Omnilingual et al., 2025). Ingawa mbinu hizi zinaonyesha uwezo wa kujumlisha wa kuvutia, kwa kawaida zinahitaji uwezo mkubwa sana wa modeli na rasilimali pana za mafunzo, na kuzifanya zisifae kwa matumizi ya ASR ya rasilimali chache yaliyolengwa au ya kiuchumi.

## Nafasi ya PUMA.

Tofauti na kazi za awali, PUMA inalenga ASR ya lugha nyingi inayoweza kupanuka na ya rasilimali chache bila kuanzisha vipengele maalum vya lugha au kuongeza idadi ya vigezo kadri idadi ya lugha inavyoongezeka. Kwa kuunganisha taarifa za lugha kupitia utaratibu wa pamoja wa Uakisi wa Lugha ya Ulimwenguni (ULP) unaoongozwa na vipashio msingi vya lugha vinavyoweza kujifunza, PUMA huwezesha uundaji wa modeli inayozingatia lugha huku ikihifadhi usanifu thabiti. Muundo huu unafaa hasa kwa mazingira yenye rasilimali chache na tofauti za kiisimu, kama vile lugha za Afrika, ambapo upatikanaji wa data na ufanisi wa upelekaji ni muhimu.

## 3 Mbinu

Tunawasilisha PUMA, usanifu wa lugha nyingi wa kutumia rasilimali kidogo kwa ajili ya utambuzi wa usemi wa kiotomatiki ulioundwa kwa ajili ya lugha zenye ufafanuzi mdogo na zenye rasilimali chache, kwa kulenga hasa lugha za Afrika. PUMA inategemea ushirikishwaji kamili wa vigezo katika lugha zote na uwekaji wazi wa hali ya lugha kupitia vipashio msingi vya lugha vinavyoweza kujifunza, hivyo kuwezesha uhamishaji bora kati ya lugha huku ikipunguza idadi ya vigezo vinavyoweza kufunzwa. Ubunifu huu unaruhusu modeli kufunzwa kwa ufanisi katika mazingira yenye rasilimali chache. Kielelezo cha 1 kinaonyesha mchakato mzima wa usindikaji. PUMA inaundwa na vipengele vitano vya msingi:

1. Kichimbuzi cha Sifa (FE) hubadilisha mawimbi ghafi ya sauti kuwa sifa za kimsingi za akustika.

2. Uakisi wa Vipengele (FP) huakisi vipengele hivi kwenye nafasi yenye vipimo visivyobadilika na kutumia usanifishaji ili kuhakikisha upatanifu na moduli zinazofuata.

3. Uakisi wa Lugha Ulimwenguni (ULP) hurekebisha uwakilishi wa sauti kulingana na lugha lengwa kwa kutumia vipashio vya lugha vinavyoweza kujifunza.

4. Kisimbuzi (En) hunasa mienendo ya muda na tegemezi za muktadha wa masafa marefu ndani ya mfuatano.

5. Kichwa cha Uundaji Lugha (Kichwa cha LM) huoanisha uwakilishi uliosimbwa kwa msamiati lengwa, kikizalisha migawanyo ya uwezekano wa matokeo.

## 3.1 Usanifu wa PUMA

Acha kundi-dogo la mawimbi ya sauti ya pembejeo liashiriwe kwa x ∈ ℝ<sup>N×D<sub>in</sub></sup>, ambapo N ni saizi ya kundi-dogo na D<sub>in</sub> inaashiria ukubwa wa vipimo vya uwakilishi wa sauti baada ya uchakataji wa awali. Modeli hutoa mfuatano wa usambazaji wa uwezekano z ∈ ℝ<sup>N×L×M</sup>, ambapo L ni urefu wa mfuatano wa matokeo na M ni saizi ya msamiati lengwa.

## Kichota Vipengele na Uakisi wa Vipengele

Vipengele vya FE na FP vinatokana na kisimbuzi cha wav2vec 2.0 kilichofunzwa awali (Baevski et al., 2020) na huwekwa vimegandishwa wakati wa mafunzo ili kupunguza gharama za kikokotoo na kuwezesha kuhamisha mafunzo. FE huchota uwakilishi wa kati wa akustika unaonasa sifa za kifonetiki na kiprodi, ambao kisha huakisiwa na FP katika nafasi fiche ya mwelekeo d:

p03-01.png

Hatua hii inapunguza utofauti wa akustika na kusawazisha uwakilishi katika lugha zote.

## Uakisi wa Lugha kwa Jumla (ULP).

Moduli ya ULP ni sehemu ya msingi ya PUMA. Lengo lake ni kuwezesha seti moja ya vigezo vya pamoja, θ, kuwakilisha lugha nyingi bila kutegemea adapta mahususi za lugha, kama ilivyo katika MMS (Pratap et al., 2024).

Katika MMS, kila lugha l inahusishwa na adapta maalum ϕ<sub>l</sub>, na makisio yanafanywa kama:

p03-02.png

ambapo x<sub>l</sub> inaashiria mfuatano wa ingizo la akustika kwa lugha l, na y mfuatano wa matokeo ya kipashio msingi uliotabiriwa. Muundo huu husababisha ukuaji wa vigezo sawia na idadi ya lugha, huku kila adapta ikileta zaidi ya vigezo milioni mbili vya ziada.

PUMA inabadilisha adapta hizi kwa kipashio msingi chepesi cha lugha kinachoweza kujifunza t<sub>l</sub> ∈ ℝ<sup>1×D<sub>fp</sub></sup>. Kipashio msingi hiki huingiza taarifa za lugha moja kwa moja kwenye uwakilishi wa akustika huku kikihifadhi upimaji vigezo ulioshirikishwa kikamilifu.

Kwa lugha fulani l, kipashio msingi t<sub>l</sub> huunganishwa na vipengele vilivyoakisiwa h:

p03-03.png

Mfuatano unaotokana huchakatwa na n = 4 vijisehemu vya Transformer vilivyoshirikishwa (Vaswani et al., 2017), kwa kutumia RMSNorm (Zhang and Sennrich, 2019):

p03-04.png

Baada ya uchakataji, vipashio msingi vya lugha huondolewa kutoka kwenye matokeo:

p03-05.png

Hii ni muhimu kwa sababu vipashio msingi vya lugha havilingani na vipindi halisi vya sauti; kuviweka kungevuruga upangiliaji kati ya matokeo ya modeli na unukuzi wa ukweli msingi wakati wa mafunzo, hasa katika hali za usimbuaji nyeti kwa upangiliaji kama vile CTC au dhima za kubaini kasoro zenye msingi wa umakini.

## Kisimbuzi.

Matokeo ya ULP u yanaunganishwa na vipengele asili vya akustika h kupitia muunganisho wa mabaki, na uwakilishi unaotokana huchakatwa na kisimbaji ili kuiga tegemezi za kimuda na za kimuktadha wa masafa marefu:

p03-06.png

Kisimbuzi hulingana na kizuizi cha kisimbuzi cha Transformer cha modeli ya wav2vec 2.0 iliyofunzwa awali. Vigezo vyake hutumika kuanzisha kisimbuzi na hushikiliwa visivyobadilika wakati wote wa mafunzo ili kupunguza gharama za kikompyuta na kuwezesha urekebishaji bora kwa lugha zenye rasilimali chache.

## Kichwa cha Uundaji Modeli wa Lugha.

Uakisi wa mstari wenye uzani W ∈ ℝ<sup>D<sub>enc</sub>×M</sup> na upendeleo b ∈ ℝ<sup>M</sup> huelekeza matokeo ya kisimbuzi kwenye nafasi ya msamiati. Softmax hutoa uwezekano wa matokeo:

p03-07.png

Matokeo haya z hutumika kusimbua unukuzi wa mwisho chini ya lengo la uundaji modeli wa mfuatano.

p04-01.png

Kielelezo 1: Muhtasari wa usanifu wa PUMA pamoja na vipengele vyake vitano: Kichota Sifa (FE), Uakisi wa Sifa (FP), Uakisi wa Lugha ya Kijumla (ULP), Kisimbuzi, na Kichwa cha LM.

## 3.2 Utaratibu wa Mafunzo

PUMA inaweza kufunzwa chini ya usanidi tatu unaosaidiana ili kutathmini uthabiti na uwezo wa kupanuka katika hali tofauti za lugha nyingi: mafunzo ya lugha moja, mafunzo ya lugha nyingi ya hatua kwa hatua, na mafunzo ya lugha nyingi kwa wakati mmoja.

## Mafunzo ya Lugha Moja.

Katika usanidi huu, PUMA inafunzwa kivyake kwa kila lugha l. Acha D<sub>l</sub> iashirie seti ya data ya mafunzo kwa lugha l. Mafunzo yanaboresha lengo:

p04-02.png

ambapo t<sub>l</sub> ni kipashio msingi cha lugha kinachoweza kujifunza kwa lugha l. Mpangilio huu unazalisha modeli tofauti kwa kila lugha na hutumika kama linganishi la kupima athari za mikakati ya mafunzo ya lugha nyingi.

## Mafunzo ya Lugha Nyingi ya Hatua kwa Hatua.

Katika usanidi huu, lugha huletwa kwa mfuatano. Modeli hiyo hufunzwa kwanza kwa lugha ya awali l<sub>0</sub>. Lugha mpya l<sub>1</sub> inapoongezwa, vigezo shirikishi θ huanzishwa kwa uzani uliojifunza kutoka l<sub>0</sub> na kisha kusawazishwa kwa pamoja na kipashio msingi cha lugha mpya t<sub>l1</sub>. Ili kuzuia usahaulifu wa ghafla, kikundi kidogo cha data kutoka lugha zilizojifunzwa awali hurudiwa wakati wa mafunzo. Kirasmi, baada ya lugha k kuunganishwa, lengo huwa:

p04-03.png

ambapo D̃<sub>l</sub> hurejelea ama seti ya data kamili ya lugha ya sasa au seti ndogo ya kurudia kwa lugha za awali. Mbinu hii hupunguza uingiliaji kati ya lugha, hutuliza mafunzo, na kuwezesha mfumo usio na kikomo unaoweza kujumuisha lugha mpya kwa nyongeza.

## Mafunzo ya Lugha Nyingi kwa Wakati Mmoja.

Acha seti ya data ya lugha nyingi ifafanuliwe kama muungano wa lugha zote:

p04-04.png

ambapo N<sub>l</sub> ni jumla ya idadi ya lugha. Katika kila mzunguko wa mafunzo, vikundi vidogo huchukuliwa sampuli kutoka D, na vigezo vya modeli huboreshwa kwa:

p04-05.png

ambapo B inaashiria kikundi kidogo kilichochukuliwa sampuli. Usanidi huu unakuza ujumlishaji kati ya lugha lakini unaweza kusababisha mwingiliano wa gradienti kati ya lugha.

## Dhima ya Kubaini Kasoro.

Katika usanidi wote wa mafunzo, tunatumia dhima ya kubaini kasoro ya Connectionist Temporal Classification (CTC) (Graves et al., 2006) ili kuoanisha mfuatano uliotabiriwa na unukuzi lengwa. Kwa kuzingatia matokeo ya modeli z ∈ ℝ<sup>N×L×M</sup>, dhima ya kubaini kasoro ya CTC inafafanuliwa kama:

p04-06.png

ambapo log(z) ni uwezekano wa logi juu ya msamiati, y ni mfuatano wa lebo lengwa, l<sub>in</sub> ni urefu wa pembejeo baada ya usimbaji, l<sub>lab</sub> ni urefu wa lebo, na kipashio msingi maalum tupu kinatumika kuiga hatua za muda zisizopangiliwa. Uundaji huu unaruhusu modeli kujifunza upangiliaji fiche kati ya uwakilishi wa sauti na unukuzi lengwa bila kuhitaji ufafanuzi wa ngazi ya fremu.

## 4 Majaribio

Tunatathmini PUMA dhidi ya linganishi imara za kisasa za ASR ya lugha nyingi. Utendaji unatathminiwa kwa kutumia vipimo vya tathmini sanifu: Kiwango cha Makosa ya Maneno (WER) kupima usahihi wa unukuzi, pamoja na alama za BLEU (Papineni et al., 2002) na ROUGE (Lin, 2004) kupima upangiliaji na ufasaha wa kiwango cha sentensi.

## 4.1 Seti za Data

Tunatathmini PUMA kwenye lugha kumi za Afrika zenye rasilimali chache, zikiwemo Kabyle (TutlaytAI, 2024), Wolof (Gilbert, 2024), Hausa (Global, 2025), Yoruba (Agili, 2025), Igbo (Nwankwo, 2025), Shona (Speech, 2025), Xhosa (Mattingly, 2024), Fon (Suru, 2024), Twi (Sicoli, 2024), na Kiarabu (Mohamed, 2024). Lugha hizi zina sifa ya upatikanaji mdogo wa data na utofauti mkubwa wa kilugha, na kuzifanya kuwa changamoto hasa kwa mifumo ya ASR ya lugha nyingi. Kwa wastani, kila lugha hutoa takriban saa 15 za usemi ulionukuliwa. Faili zote za sauti zinapewa sampuli upya kwa 16 kHz, na migawanyo thabiti ya mafunzo/uthibitishaji/majaribio inafafanuliwa katika lugha zote. Tunaunda msamiati wa pamoja kwa kuunganisha orodha za herufi kutoka lugha zote, na hivyo kupata msamiati mmoja wa herufi 204. Kisha kigawanyaji cha kawaida kinatumika kwa seti zote za data, kuhakikisha usindikaji wa maandishi unaofanana katika lugha zote.

## 4.2 Mpangilio wa Majaribio

Majaribio yote yanafanywa chini ya hali zinazofanana ili kuhakikisha ulinganifu wa haki. Modeli zinafunzwa kwa kutumia kiboreshaji cha AdamW chenye kiwango cha ujifunzaji cha 1 × 10<sup>−3</sup> na uozo wa uzani wa 1 × 10<sup>−3</sup>, na ukubwa wa kundi fanisi wa 32 unaopatikana kupitia mkusanyiko wa gradienti. Kisimbuzi cha Uakisi wa Lugha kwa Jumla (ULP) kina sehemu 4 za Transformer zenye kipimo cha ndani cha 768, vichwa 8 vya kujitazamia, na kipimo cha uakisi cha 1280. Majaribio yote yanafanywa kwenye GPU moja ya NVIDIA A100 (80 GB).

## 4.3 Matokeo ya Mafunzo

Tunatathmini PUMA hasa dhidi ya MMS (Pratap et al., 2024), ambayo inachukuliwa kuwa linganishi imara la hali ya juu kwa ASR ya lugha nyingi. Lengo kuu la ulinganisho huu ni kutathmini kama ushirikishwaji kamili wa vigezo ukiongozwa na vipashio msingi vya lugha vinavyoweza kujifunza unaweza kufikia utendaji unaolingana, au bora zaidi, kuliko MMS, ambayo inategemea adapta mahususi za lugha.

MMS inategemea uti wa mgongo wenye vigezo vya 1B, na jumla ya idadi ya vigezo vyake huongezeka kwa mstari na idadi ya lugha zinazoungwa mkono kutokana na kuongezwa kwa adapta maalum kwa kila lugha. Kinyume chake, PUMA inadumisha bajeti isiyobadilika ya vigezo vya 1B bila kujali idadi ya lugha. Wakati wa mafunzo, kichota sifa, makadirio ya sifa, na vipengele vya kisimbuzi vinawekwa bila kubadilika, huku moduli ya Uakisi wa Lugha kwa Wote (ULP), vipashio msingi vya lugha vinavyoweza kujifunza, na kichwa cha uundaji modeli wa lugha pekee vinasasishwa, vinavyolingana na takriban vigezo 30M vinavyoweza kujifunza. Muundo huu unawezesha urekebishaji bora wa lugha nyingi huku ukiepuka ukuaji wa vigezo ulio asili katika mbinu zinazotegemea adapta.

Pamoja na MMS, tunaripoti pia matokeo ya Whisper (Radford et al., 2023) kama mfumo mkubwa wa ASR ya lugha nyingi. Whisper inajumuisha idadi kubwa zaidi ya vigezo vinavyoweza kufunzwa ikilinganishwa na PUMA katika vibadala vyake vidogo (244 M), vya kati (769 M), na vikubwa (1.5 B), na kufanya ulinganisho wa moja kwa moja usiwe na usawa katika suala la uwezo wa modeli na gharama za kimahesabu. Kwa sababu hii, na kwa sababu ya vikwazo vya komputa, Whisper inaboreshwa tu chini ya mpangilio wa mafunzo ya lugha nyingi ya wakati mmoja. Katika mipangilio ya mafunzo ya lugha moja na ya kimaendeleo, ulinganishi kwa hiyo unakomea kwa MMS.

## 4.3.1 Mafunzo ya Lugha Moja

Jedwali la 1 linawasilisha matokeo ya ASR ya lugha moja kwa MMS na PUMA katika lugha zote zilizotathminiwa. PUMA inaizidi MMS mara kwa mara kwenye lugha nyingi, ikiwa na upunguzaji dhahiri wa WER kwenye Kikabyle, Kiwolofu, Kihausa, Kiigbo, Kifon, na Kitwi, huku pia ikifikia alama za BLEU na ROUGE zinazolingana au za juu zaidi, ikionyesha ujumlishaji imara zaidi katika hali za rasilimali chache. Kwa Kiarabu, alama za ROUGE haziripotiwi, kwani uwepo wa alama za matamshi na ukosefu wa ugawaji dhahiri huchanganya ulinganishi wa kuaminika wa kiwango cha herufi wakati wa tathmini. Kwa ujumla, matokeo haya yanathibitisha uchaguzi wa usanifu wa PUMA katika mazingira ya lugha moja. Ifuatayo tunatathmini utendakazi wake chini ya mafunzo ya lugha nyingi kwa kutumia mikakati yote miwili ya kimaendeleo na ya wakati mmoja.

## 4.3.2 Mafunzo ya Lugha Nyingi Kimaendeleo

Jedwali la 2 linaripoti matokeo yaliyopatikana chini ya mafunzo ya lugha nyingi yanayoendelea, ambapo lugha huletwa hatua kwa hatua huku lugha zilizoonekana hapo awali zikihifadhiwa katika data zoezi. Mkakati huu husaidia kupunguza usahaulifu wa ghafla, ingawa unahitaji kudumisha uboreshaji thabiti katika usambazaji wa lugha tofauti. Chini ya mpangilio huu, PUMA inaendelea kushinda MMS kwa kipimo cha WER katika lugha zote, huku ikidumisha alama za BLEU na ROUGE zenye ushindani. Kinachojulikana, lugha kama vile Yoruba, Shona, Xhosa, na Twi hunufaika kutokana na mafunzo yanayoendelea ikilinganishwa na mpangilio wa lugha moja, ikipendekeza uhamishaji bora wa maarifa kati ya lugha. Matokeo haya yanathibitisha kwamba ushirikishwaji kamili wa vigezo pamoja na uwekaji masharti wa kipashio cha lugha unasalia kuwa bora wakati lugha zinaongezwa hatua kwa hatua, bila kutegemea adapta mahususi za lugha.

p06-01.png

Jedwali la 1: Matokeo ya ASR ya lugha moja yakilinganisha MMS na PUMA katika lugha zote zilizotathminiwa. ROUGE-1, ROUGE-2, na ROUGE-L zimefupishwa kama R-1, R-2, na R-L, mtawalia. Alama za ROUGE haziripotiwi kwa Kiarabu kutokana na masuala ya uwekaji tokeni.

## 4.3.3 Mafunzo ya Lugha Nyingi kwa Wakati Mmoja

Wakati lugha zote zinafunzwa kwa pamoja (Jedwali la 3), PUMA inafikia wastani wa chini kabisa wa WER kati ya modeli zote zilizolinganishwa, huku pia ikipata alama za juu zaidi za ROUGE na kudumisha alama ya BLEU yenye ushindani. Hii inapendekeza kwamba PUMA inajumlisha kwa uthabiti zaidi katika lugha zote, pengine kutokana na uwakilishi wake ulio na masharti ya lugha ulioletwa na moduli ya ULP, ambao unapunguza uingiliano kati ya lugha katika modeli shirikishi.

p06-02.png

Jedwali 2: Matokeo ya ASR ya lugha nyingi kimaendeleo yakilinganisha MMS na PUMA katika lugha zote zilizotathminiwa. ROUGE-1, ROUGE-2, na ROUGE-L zimefupishwa kama R-1, R-2, na R-L, kwa utaratibu. Alama za ROUGE haziripotiwi kwa Kiarabu kutokana na masuala ya ugawaji wa vipashio.

p06-03.png

Jedwali 3: Wastani wa matokeo ya lugha nyingi chini ya mafunzo ya wakati mmoja. ROUGE-1, ROUGE-2, na ROUGE-L zimefupishwa kama R-1, R-2, na R-L, mtawalia. Matokeo ya kila lugha yametolewa katika Kiambatisho A.

Wakati Whisper-large inaonyesha utendaji imara, MMS na Whisper-medium zinapata matokeo ya chini, na Whisper-small inakabiliwa na changamoto katika mazingira ya rasilimali chache. Matokeo ya kina ya kila lugha yametolewa katika Kiambatisho A. Kwa ujumla, matokeo haya yanathibitisha kwamba PUMA inaweza kukuzwa kwa ufanisi kwa mafunzo ya lugha nyingi ya wakati mmoja, ikihifadhi utendaji imara katika lugha mbalimbali zenye rasilimali chache.

## 4.4 Tathmini ya Zero-Shot kwenye FLEURS

Ili kuthibitisha zaidi modeli yetu, tunatathmini PUMA kwenye data isiyoonekana kutoka kwa kigezo cha FLEURS (Conneau et al., 2023), ikijumuisha Wolof, Hausa, Yoruba, Igbo, Shona, Xhosa, na Kiarabu—lugha zilizoonekana wakati wa mafunzo lakini zikatathminiwa kwenye korasi tofauti, kuwezesha tathmini ya zero-shot ya korasi mtambuka.

PUMA inalinganishwa dhidi ya mifumo kadhaa ya kisasa ya ASR ya lugha nyingi, ikijumuisha Whisper (Radford et al., 2023) (ndogo, ya kati, na kubwa), MMS (Pratap et al., 2024), Seamless-M4T v2 Large (Team, 2025), na Omnilingual ASR (Omnilingual et al., 2025) katika usanidi nne (CTC-1B, CTC-7B, LLM-1B, na LLM-7B).

Kama inavyoonyeshwa katika Jedwali 4, PUMA inaonyesha utendaji wa ushindani ikilinganishwa na modeli kubwa za msingi za lugha nyingi. Inazishinda mara kwa mara vibadala vya Whisper, MMS, na Seamless-M4T v2 Large katika vipimo vyote vilivyoripotiwa, licha ya tofauti kubwa katika idadi ya vigezo vinavyoweza kufunzwa. PUMA inafikia utendaji karibu na Omnilingual ASR CTC-1B, ambayo inaizidi PUMA kidogo huku ikitegemea vigezo vinavyoweza kufunzwa vya 1B. Vibadala vikubwa zaidi vya Omnilingual ASR, hasa Omni-LLM-7B, vinafikia matokeo bora zaidi kwa jumla; hata hivyo, hii inakuja kwa gharama ya kuongezeka kwa kiasi kikubwa kwa utata wa usanifu na mahitaji ya kikokotozi.

Kielelezo 2 kinaangazia pengo kubwa katika idadi ya vigezo vinavyoweza kufunzwa kati ya PUMA na mifumo iliyopo ya ASR ya lugha nyingi, ikionyesha kwamba utendaji wa ushindani—na mara nyingi bora zaidi—unaweza kufikiwa kwa bajeti ndogo zaidi na isiyobadilika ya vigezo. PUMA inategemea idadi isiyobadilika ya vigezo vinavyoweza kufunzwa (takriban 30M), bila kujali idadi ya lugha zinazoungwa mkono, kwani kuongeza lugha mpya kunahitaji tu kujifunza kipashio msingi chepesi cha lugha. Ingawa MMS pia inasasisha takriban vigezo milioni 30 katika mazingira yetu yenye lugha kumi, idadi hii inaongezeka kwa mstari kadri lugha mpya zinavyoongezwa kutokana na utegemezi wake kwenye adapta mahususi za lugha. Kinyume chake, Whisper, Seamless-M4T, na Omnilingual ASR zinahusisha idadi kubwa zaidi ya vigezo vinavyoweza kufunzwa, kuanzia 244M hadi 7B, ambayo ni mara nyingi zaidi kuliko PUMA.

p07-01.png

Jedwali la 4: Wastani wa utendakazi wa ASR wa zero-shot kwenye kigezo cha FLEURS. ROUGE-1, ROUGE-2, na ROUGE-L zimefupishwa kama R-1, R-2, na R-L, mtawalia. Matokeo ya Seamless-M4T yamekadiriwa wastani kwa lugha zinazoungwa mkono pekee. Matokeo ya kila lugha yameripotiwa katika Kiambatisho B.

Kwa ujumla, matokeo haya yanaangazia uwezo mkubwa wa ujumlishaji wa PUMA chini ya mabadiliko ya usambazaji na matamshi yasiyoonekana, licha ya muundo wake shikamani na wa kiuchumi. Matokeo ya kina ya kila lugha yametolewa katika Kiambatisho B.

## 4.5 Utafiti wa Uondoaji Vipengele

Jedwali la 5 linawasilisha utafiti wa uondoaji vipengele unaotathmini athari za kuondoa vipashio msingi vya lugha kutoka moduli ya ULP chini ya mpangilio wa mafunzo ya lugha nyingi kwa wakati mmoja. Modeli iliyopunguzwa inaonyesha utendaji wa chini kuliko usanifu wa awali. Hata hivyo, unabaki na utendakazi unaolingana kwenye kikundi kidogo cha lugha kama vile Wolof, Igbo, Shona, na Xhosa. Uchunguzi huu unaangazia nguvu ya usanifu wa ULP wenye msingi wa umakini unaoshirikishwa, ambao unaweza kunasa kanuni muhimu za kati ya lugha hata bila uwekaji masharti dhahiri wa lugha.

Hata hivyo, utendakazi hushuka kwa kiasi kikubwa kwa lugha zenye rasilimali chache ambazo ni za mbali zaidi kiisimu na zenye changamoto. Hasa, kwa Kiarabu, kuondoa vipashio msingi vya lugha husababisha ongezeko la WER la 12.1% na kupungua kwa BLEU kwa 11.3%, ikionyesha ongezeko la uingiliaji kati ya lugha. Matokeo haya yanasisitiza umuhimu wa uwekaji masharti dhahiri wa lugha katika ASR ya lugha nyingi. Kwa ujumla, yanathibitisha kwamba vipashio msingi vya lugha t<sub>l</sub> hufanya kazi kama vekta za uelekezaji, zikiongoza uwakilishaji wa pamoja kuelekea nafasi ndogo mahususi za lugha, hivyo kupunguza uingiliaji kati ya lugha huku zikiwezesha uhamishaji bora wa maarifa katika lugha mbalimbali za kitipolojia.

p07-02.png

Kielelezo 2: Ulinganisho wa idadi ya vigezo vinavyoweza kufunzwa kati ya modeli za linganishi na PUMA.

p08-01.png

Jedwali 5: Matokeo ya uondoaji vipengele ya PUMA. Present inaashiria usanidi wenye vipashio msingi vya lugha, huku Removed ikiashiria usanidi bila vipashio msingi vya lugha. ROUGE-1, ROUGE-2, na ROUGE-L zimefupishwa kama R-1, R-2, na R-L, mtawalia. Alama za ROUGE haziripotiwi kwa Kiarabu kutokana na masuala ya ugawaji vipashio.

## 5 Hitimisho

Katika kazi hii, tulianzisha PUMA, modeli ya ASR ya lugha nyingi iliyo rahisi na inayoweza kupanuka iliyojengwa juu ya usanifu jumuishi unaounganisha moduli ya Uakisi wa Lugha ya Kijumla (ULP) pamoja na vipashio msingi vya lugha vinavyoweza kujifunza. Muundo huu unawezesha uchakataji unaozingatia lugha kupitia vigezo vilivyoshirikishwa kikamilifu, ikiruhusu urekebishaji bora wa lugha nyingi bila adapta mahususi za lugha au ukuaji wa vigezo. Majaribio ya kina yanaonyesha kuwa PUMA inazishinda mara kwa mara linganishi imara za lugha nyingi, licha ya kutegemea utata mdogo zaidi wa usanifu na kimahesabu.

Usanifu unaopendekezwa unaotegemea ULP unawezesha uhamishaji bora kati ya lugha na kutoa ujumlishaji imara, hasa kwa lugha zenye rasilimali chache ambapo mifumo iliyopo ya ASR ya lugha nyingi mara nyingi hukumbwa na changamoto. Vipashio msingi vya lugha vina jukumu kuu katika kuongoza moduli ya ULP, kupunguza uingiliaji kati ya lugha, na kuhifadhi utendaji kwenye lugha zenye rasilimali chache zilizo mbali kwa kilugha na zenye changamoto.

Kama kazi ya baadaye, tunapanga kuchunguza uwakilishi wa lugha wa vipashio msingi vingi badala ya kipashio msingi kimoja cha lugha, ili kunasa sifa za kiisimu zilizo tajiri zaidi kama vile sifa za kifonetiki, za tahajia, na za kiimbo. Mwelekeo huu unaweza kuimarisha zaidi uchakataji unaozingatia lugha na kuboresha ubora wa unukuzi. Pia tunalenga kuchunguza mikakati ya Mchanganyiko-wa-Wataalam (MoE) ili kuunganisha vyema lugha mbalimbali, ikiwezekana kuboresha utaalamu, uwezo wa kupanuka, na ufanisi katika mifumo ya ASR ya lugha nyingi kwa kiwango kikubwa.

## Mapungufu

Ingawa PUMA inaonyesha utendaji imara katika mipangilio mingi ya ASR ya lugha nyingi, hasa kwenye lugha zenye rasilimali chache, utendaji wake wa zero-shot unasalia kuwa na mipaka kutokana na muundo wake ulio rahisi na wa kiuchumi kwa makusudi. Kinyume chake, mifumo mikubwa ya lugha nyingi kama vile Omnilingual ASR (Omnilingual et al., 2025) hutumia uwezo mkubwa wa modeli, ujifunzaji wa kimuktadha, na uwakilishi unaotegemea LLM ili kufikia utendaji imara wa zero-shot katika lugha mbalimbali. Mwelekeo unaoahidi kwa kazi ya siku zijazo ni kuchunguza usanifu wa kiuchumi uliochochewa na LLM na uwakilishi wa muktadha wenye utajiri zaidi ndani ya bajeti iliyowekewa vikwazo vya vigezo, ukilenga kuboresha utendaji wa zero-shot huku ukihifadhi faida za uwezo wa kupanuka wa modeli nyepesi za ASR ya lugha nyingi, na hivyo kufikia usawa bora kati ya uchumi na uwezo wa zero-shot.

## Masuala ya Kimaadili

Kazi hii haileti masuala yoyote ya kimaadili. Utafiti wetu unategemea pekee seti za data zinazopatikana kwa umma, zote zikitumika kwa mujibu wa leseni zake husika na kwa madhumuni ya utafiti pekee. Pia tunajenga juu ya modeli za programu huria zilizofunzwa awali, ambazo zilitumika kama linganishi na kutumiwa kwa kufuata matumizi yake yaliyokusudiwa ya kielimu na yasiyo ya kibiashara.

## Marejeo

Hidi Agili. 2025. Yoruba tts dataset. https://huggingface.co/datasets/Hidi-agili/yoruba_tts_dataset.

Arun Babu, Changhan Wang, Andros Tjandra, Kushal Lakhotia, Qiantong Xu, Naman Goyal, Kritika Singh, Patrick von Platen, Yatharth Saraf, Juan Pino, and 1 others. 2022. Xls-r: Self-supervised cross-lingual speech representation learning at scale. In Proc. Interspeech 2022, pages 2278–2282.

Alexei Baevski, Wei-Ning Hsu, Alexis Conneau, and Michael Auli. 2021. Unsupervised speech recognition. Advances in Neural Information Processing Systems, 34:27826–27839.

Alexei Baevski, Yuhao Zhou, Abdelrahman Mohamed, and Michael Auli. 2020. wav2vec 2.0: A framework for self-supervised learning of speech representations. Advances in neural information processing systems, 33:12449–12460.

Junwen Bai, Bo Li, Qiujia Li, Tara N Sainath, and Trevor Strohman. 2024. Efficient adapter fine-tuning for tail languages in streaming multilingual asr. In ICASSP 2024-2024 IEEE International Conference on Acoustics, Speech and Signal Processing (ICASSP), pages 10841–10845. IEEE.

Yaqi Chen, Hao Zhang, Xukui Yang, Wenlin Zhang, and Dan Qu. 2024. Meta-adapter for self-supervised speech models: A solution to low-resource speech recognition challenges. In Proceedings of the 2024 Joint International Conference on Computational Linguistics, Language Resources and Evaluation (LREC-COLING 2024), pages 11215–11221.

Alexis Conneau, Alexei Baevski, Ronan Collobert, Abdelrahman Mohamed, and Michael Auli. 2021. Unsupervised cross-lingual representation learning for speech recognition. In Proc. Interspeech 2021, pages 2426–2430.

Alexis Conneau, Min Ma, Simran Khanuja, Yu Zhang, Vera Axelrod, Siddharth Dalmia, Jason Riesa, Clara Rivera, and Ankur Bapna. 2023. Fleurs: Few-shot learning evaluation of universal representations of speech. In 2022 IEEE Spoken Language Technology Workshop (SLT), pages 798–805. IEEE.

Yiga Gilbert. 2024. Alffa wolof asr dataset. https://huggingface.co/datasets/yigagilbert/alffa-wolof-asr-dataset-19hr.

CLEAR Global. 2025. Hausa synthetic asr dataset (xtts). https://huggingface.co/datasets/CLEAR-Global/Hausa-Synthetic-ASR-Dataset-XTTS.

Alex Graves, Santiago Fernández, Faustino Gomez, and Jürgen Schmidhuber. 2006. Connectionist temporal classification: labelling unsegmented sequence data with recurrent neural networks. In Proceedings of the 23rd international conference on Machine learning, pages 369–376.

Qing Hu, Yan Zhang, Xianlei Zhang, Zongyu Han, and Xiuxia Liang. 2024. Language fusion via adapters for low-resource speech recognition. Speech Communication, 158:103037.

Nakamasa Inoue, Shinta Otake, Takumi Hirose, Masanari Ohi, and Rei Kawakami. 2024. Elp-adapters: Parameter efficient adapter tuning for various speech processing tasks. IEEE/ACM Transactions on Audio, Speech, and Language Processing.

Anjuli Kannan, Arindrima Datta, Tara N Sainath, Eugene Weinstein, Bhuvana Ramabhadran, Yonghui Wu, Ankur Bapna, Zhifeng Chen, and Seungji Lee. 2019. Large-scale multilingual speech recognition with a streaming end-to-end model. In Proc. Interspeech 2019, pages 2130–2134.

Bo Li, Ruoming Pang, Tara N Sainath, Anmol Gulati, Yu Zhang, James Qin, Parisa Haghani, W Ronny Huang, Min Ma, and Junwen Bai. 2021. Scaling end-to-end models for large-scale multilingual asr. In 2021 IEEE Automatic Speech Recognition and Understanding Workshop (ASRU), pages 1011–1018. IEEE.

Chin-Yew Lin. 2004. Rouge: A package for automatic evaluation of summaries. In Text Summarization Branches Out: Proceedings of the ACL-04 Workshop, pages 74–81. Association for Computational Linguistics.

Alexander H Liu, Wei-Ning Hsu, Michael Auli, and Alexei Baevski. 2023. Towards end-to-end unsupervised speech recognition. In 2022 IEEE Spoken Language Technology Workshop (SLT), pages 221–228. IEEE.

William Mattingly. 2024. Xhosa merged audio dataset. https://huggingface.co/datasets/wjbmattingly/xhosa_merged_audio.

Yahya Mohamed. 2024. Arabic audio rev3 9643 2021 dataset. https://huggingface.co/datasets/Yahya-Mohamed/Arabic_Audio_Rev3_9643_2021_Dataset.

Theo Nwankwo. 2025. Igbo tts normalized dataset. https://huggingface.co/datasets/Twelve2five/igbo_tts_normalized.

ASR Omnilingual, Gil Keren, Artyom Kozhevnikov, Yen Meng, Christophe Ropers, Matthew Setzler, Skyler Wang, Ife Adebara, Michael Auli, Can Balioglu, and 1 others. 2025. Omnilingual asr: Opensource multilingual speech recognition for 1600+ languages. arXiv preprint arXiv:2511.09690.

Kishore Papineni, Salim Roukos, Todd Ward, and Wei-Jing Zhu. 2002. Bleu: a method for automatic evaluation of machine translation. In Proceedings of the 40th annual meeting of the Association for Computational Linguistics, pages 311–318. Association for Computational Linguistics.

Vineel Pratap, Anuroop Sriram, Paden Tomasello, Awni Hannun, Vitaliy Liptchinsky, Gabriel Synnaeve, and Ronan Collobert. 2020. Massively multilingual asr: 50 languages, 1 model, 1 billion parameters. arXiv preprint arXiv:2007.03001.

Vineel Pratap, Andros Tjandra, Bowen Shi, Paden Tomasello, Arun Babu, Sayani Kundu, Ali Elkahky, Zhaoheng Ni, Apoorv Vyas, Maryam Fazel-Zarandi, and 1 others. 2024. Scaling speech technology to 1,000+ languages. Journal of Machine Learning Research, 25(97):1–52.

Alec Radford, Jong Wook Kim, Tao Xu, Greg Brockman, Christine McLeavey, and Ilya Sutskever. 2023. Robust speech recognition via large-scale weak supervision. In International conference on machine learning, pages 28492–28518. PMLR.

Dima Rekesh, Nithin Rao Koluguri, Samuel Kriman, Somshubra Majumdar, Vahid Noroozi, He Huang, Oleksii Hrinchuk, Krishna Puvvada, Ankur Kumar, Jagadeesh Balam, and 1 others. 2023. Fast conformer with linearly scalable attention for efficient speech recognition. In 2023 IEEE Automatic Speech Recognition and Understanding Workshop (ASRU), pages 1–8. IEEE.

Ahnaf Mozib Samin, Shekhar Nayak, Andrea De Marco, and Claudia Borg. 2025. Investigating adapters for parameter-efficient low-resource automatic speech recognition. In Proceedings of the 10th Workshop on Representation Learning for NLP (RepL4NLP-2025), pages 100–107.

Fabio Sicoli. 2024. Twi dataset. https://huggingface.co/datasets/fsicoli/twi.

Realtime Speech. 2025. Shona dataset. https://huggingface.co/datasets/realtime-speech/shona1.

Yui Sudo, Muhammad Shakeel, Yosuke Fukumoto, Yifan Peng, and Shinji Watanabe. 2024. Contextualized automatic speech recognition with attention-based bias phrase boosted beam search. In ICASSP 2024-2024 IEEE International Conference on Acoustics, Speech and Signal Processing (ICASSP), pages 10896–10900. IEEE.

Jonathan Suru. 2024. Fon tts dataset. https://huggingface.co/datasets/jonathansuru/fon_tts.

SEAMLESS Communication Team. 2025. Joint speech and text machine translation for up to 100 languages. Nature, 637(8046):587–593.

Andros Tjandra, Nayan Singhal, David Zhang, Ozlem Kalinli, Abdelrahman Mohamed, Duc Le, and Michael L Seltzer. 2023. Massively multilingual asr on 70 languages: Tokenization, architecture, and generalization capabilities. In ICASSP 2023-2023 IEEE International Conference on Acoustics, Speech and Signal Processing (ICASSP), pages 1–5. IEEE.

Shubham Toshniwal, Tara N Sainath, Ron J Weiss, Bo Li, Pedro Moreno, Eugene Weinstein, and Kanishka Rao. 2018. Multilingual speech recognition with a single end-to-end model. In 2018 IEEE international conference on acoustics, speech and signal processing (ICASSP), pages 4904–4908. IEEE.

TutlaytAI. 2024. Kabyle asr dataset. https://huggingface.co/datasets/TutlaytAI/kabyle_asr.

Ashish Vaswani, Noam Shazeer, Niki Parmar, Jakob Uszkoreit, Llion Jones, Aidan N Gomez, Łukasz Kaiser, and Illia Polosukhin. 2017. Attention is all you need. Advances in neural information processing systems, 30.

Hongfei Xue, Kaixun Huang, Zhikai Zhou, Shen Huang, Shidong Shang, and Lei Xie. 2025. The teaaslp system for multilingual conversational speech recognition and speech diarization in mlc-slm 2025 challenge. In Proc. MLCSLM 2025, pages 14–17.

Hongfei Xue, Qijie Shao, Kaixun Huang, Peikun Chen, Jie Liu, and Lei Xie. 2024. Sshr: Leveraging self-supervised hierarchical representations for multilingual automatic speech recognition. In 2024 IEEE International Conference on Multimedia and Expo (ICME), pages 1–6. IEEE.

Zhongzhi Yu, Yang Zhang, Kaizhi Qian, Cheng Wan, Yonggan Fu, Yongan Zhang, and Yingyan Celine Lin. 2023. Master-asr: achieving multilingual scalability and low-resource adaptation in asr with modular learning. In International Conference on Machine Learning, pages 40475–40487. PMLR.

Biao Zhang and Rico Sennrich. 2019. Root mean square layer normalization. Advances in Neural Information Processing Systems, 32.

Yu Zhang, Wei Han, James Qin, Yongqiang Wang, Ankur Bapna, Zhehuai Chen, Nanxin Chen, Bo Li, Vera Axelrod, Gary Wang, and 1 others. 2023. Google usm: Scaling automatic speech recognition beyond 100 languages. arXiv preprint arXiv:2303.01037.

Jinming Zhao, Vineel Pratap, and Michael Auli. 2025. Scaling a simple approach to zero-shot speech recognition. In ICASSP 2025-2025 IEEE International Conference on Acoustics, Speech and Signal Processing (ICASSP), pages 1–5. IEEE.

## A Matokeo ya Kila Lugha kwa Mafunzo ya Wakati Mmoja ya Lugha Nyingi

Jedwali la 6 linaripoti matokeo ya kina ya ASR ya kila lugha chini ya mpangilio wa mafunzo ya wakati mmoja ya lugha nyingi. Matokeo yanatolewa kwa lugha zote zilizotathminiwa na kulinganishwa kati ya Whisper (ndogo, ya kati, na kubwa), MMS, na PUMA. Matokeo haya yanawezesha uchambuzi wa kina zaidi wa tabia ya modeli katika lugha binafsi zenye rasilimali chache.

Kwa ujumla, PUMA inafikia utendaji imara na thabiti, ikiwashinda MMS pamoja na Whisper-small na Whisper-medium katika lugha zote zilizotathminiwa, na kuzidi Whisper-large kwenye lugha nyingi. Kwa kikundi kidogo cha lugha, kama vile Shona na Xhosa, Whisper-large inazidi kidogo PUMA, wakati matokeo kwenye Fon na Twi yanabaki kuwa na ushindani mkubwa. Kinachojulikana, matokeo haya yanapatikana licha ya tofauti kubwa katika gharama za usanifu na kikokotozi, huku PUMA ikitegemea muundo wa modeli mdogo zaidi na wenye ufanisi zaidi.

p11-patch01.png

Jedwali 6: Matokeo ya kila lugha kwa mafunzo ya wakati mmoja ya lugha nyingi. ROUGE-1, ROUGE-2, na ROUGE-L yamefupishwa kama R-1, R-2, na R-L, mtawalia. Alama za ROUGE haziripotiwi kwa Kiarabu kutokana na masuala ya ugawaji wa vipashio.

## B Matokeo ya Kila Lugha ya Zero-Shot kwenye FLEURS

Sehemu hii inaripoti matokeo ya kina ya kila lugha ya ASR ya zero-shot kwenye kigezo cha FLEURS. Tunatoa ulinganisho wa kina kati ya Whisper (ndogo, ya kati, na kubwa), MMS, Seamless-M4T v2 Large, Omnilingual ASR katika usanidi nne (CTC-1B, CTC-7B, LLM-1B, na LLM-7B), na PUMA kwa kila lugha binafsi.

Modeli zote zinatathminiwa kwa lugha zinazopatikana katika FLEURS na ambazo tayari zilionekana wakati wa mafunzo, na kuwezesha tathmini ya zero-shot kati ya korasi. Matokeo ya kila lugha kwa Wolof na Hausa yanaripotiwa katika Jedwali 7, matokeo ya Yoruba na Igbo katika Jedwali 8, na matokeo ya Shona, Kiarabu, na Xhosa katika Jedwali 9.

Matokeo haya ya kila lugha yanawezesha uchambuzi wa kina zaidi wa ujumlishaji wa modeli katika lugha mbalimbali zenye rasilimali chache. Licha ya usanifu wake ulioshikana na wa kiuchumi, PUMA inafikia utendaji imara na wenye ushindani ikilinganishwa na mifumo mikubwa ya kisasa ya ASR ya lugha nyingi.

p12-01.png

Jedwali 7: Utendaji wa ASR wa zero-shot kwenye kigezo cha FLEURS kwa Wolof na Hausa. ROUGE-1, ROUGE-2, na ROUGE-L zimefupishwa kama R-1, R-2, na R-L, mtawalia.

p12-02.png

Jedwali 8: Utendaji wa ASR wa zero-shot kwenye kigezo cha FLEURS kwa Yoruba na Igbo. ROUGE-1, ROUGE-2, na ROUGE-L zimefupishwa kama R-1, R-2, na R-L, mtawalia.

p12-03.png

Jedwali 9: Utendaji wa ASR wa zero-shot kwenye kigezo cha FLEURS kwa Shona, Kiarabu, na Xhosa. ROUGE-1, ROUGE-2, na ROUGE-L zimefupishwa kama R-1, R-2, na R-L, mtawalia. Alama za ROUGE haziripotiwi kwa Kiarabu kutokana na masuala ya ugawaji vipashio. Seamless-M4T haiungi mkono Xhosa.
