> Machine translation (sw) of "The Geometry of Low-Resource Language Representations" by Francois Meyer, Jan Buys, https://aclanthology.org/2026.emnlp-main.2097/, licensed Creative Commons Attribution 4.0 International (https://creativecommons.org/licenses/by/4.0/). Translation by Ernst van Gassen (Arktos AI Lab), made with open models (fix-deepseek-v4-pro, glossary, madlad-7b, opus-mt, qwen3.6-27b, rescue-deepseek-v4-pro); checked against the original by automated review, and sentences with errors were replaced by another open-model translation; not reviewed by a human; changes were made.

## Jiometri ya Uwakilishi wa Lugha zenye Rasilimali Chache

Francois Meyer, Jan Buys

**Taasisi**  
Francois Meyer and Jan Buys  
Department of Computer Science  
University of Cape Town  
, 

## Muhtasari

Pengo la utendaji kati ya lugha zenye rasilimali chache na nyingi katika LLM linajulikana sana, lakini bado haijulikani ni mambo gani ya ndani ya modeli yanayosababisha tofauti hizi. Katika makala hii, tunabainisha pengo hili kupitia lenzi ya jiometri ya uwakilishi. Kulinganisha sifa za kijiometri za uwakilishi uliofichwa katika lugha 30 kunaonyesha kwamba jiometri ya LLM inahusiana kwa utaratibu na upatikanaji wa data za lugha. Athari thabiti zaidi iko katika tabaka za mwisho, ambapo lugha zenye rasilimali chache huonyesha kuharibika kwa uwakilishi. Ili kukabiliana na hili, tunachunguza ufanisi wa vipengele vya udhibiti ili kuadhibu kuharibika wakati wa mafunzo ya awali yanayoendelea (CPT). Majaribio ya kurekebisha kwa lugha moja LLM 9 za msingi kwa lugha 10 za Afrika yanaonyesha kwamba urekebishaji wa kijiometri unafanikiwa kupunguza kuharibika kwa uwakilishi wakati wa CPT. Kwa modeli kubwa zaidi, urekebishaji unaotegemea ufanano wa kosini unaboresha utendaji kwa kiasi kidogo ikilinganishwa na CPT ya kawaida, na mafanikio thabiti zaidi kwenye kazi zenye changamoto kubwa. Tunathibitisha kwamba jiometria ya uwakilishi ya lugha zenye rasilimali chache na nyingi katika LLM inaweza kutofautishwa kwa kipimo, na kwamba uingiliaji wa kijiometria uliolengwa ni mkakati unaowezekana wa kuboresha CPT kwa lugha zenye rasilimali chache.

## 1 Utangulizi

Uwezo wa LLM umepiga hatua kwa njia isiyo na ulinganifu kati ya lugha, na utendaji katika lugha zenye rasilimali chache ukiwa nyuma sana ya ule wa lugha zenye rasilimali nyingi (Adelani et al., 2025). Hii inahusishwa kimsingi na uhaba wa data (Joshi et al., 2020), huku lugha zenye rasilimali chache zikikosa data ya kutosha ya mafunzo ya awali ili kuwezesha ujumla katika kazi mbalimbali. Kwa mtazamo wa ufasirikaji, haijulikani ni mambo gani ya ndani ya modeli yanayochangia kuharibika kwa utendaji kwa lugha zenye rasilimali chache. Njia moja ya kuchunguza hili ni kulinganisha jinsi LLM za lugha nyingi zinavyowakilisha na kuchakata lugha zenye rasilimali chache dhidi ya zile zenye rasilimali nyingi, kwa lengo la kutambua sababu za msingi za tofauti za utendaji kati ya lugha.

p01-01.png

Kielelezo 1: Sifa za kijiometria za uwakilishi wa kipashio msingi katika safu ya mwisho katika Llama 3.1 8B (tazama Vielelezo 4 na 5 katika kiambatisho kwa modeli zote). Lugha zenye rasilimali chache zaidi zinaonyesha uharibifu mkubwa zaidi wa kiwakilishi.

Katika kazi hii, tunachunguza jukumu la jiometria ya LLM. Tunachambua jinsi sifa za kijiometria za nafasi za vekta za lugha (upachikaji wa vipashio msingi katika safu za modeli) zinavyohusiana na ukubwa wa data. Dhana yetu ni kwamba nafasi za vekta za lugha zenye rasilimali chache zimeharibika kijiometri, yaani, zinashindwa kutumia uwezo kamili wa uwakilishi. Ili kujaribu hili, tunatumia vipimo viwili vinavyobainisha jiometri ya uwakilishi kutoka mitazamo inayosaidiana: (1) Ufanano wa Cosine hupima jinsi vekta binafsi zinavyotofautiana kwa mwelekeo, huku ufanano wa juu ukionyesha mporomoko wa uwakilishi (Gao et al., 2019). (2) Isotropi hupima jinsi vipimo vinavyotumika kwa usawa – nafasi zisizo na isotropi zina upungufu wa ufanisi wa vipimo, jambo ambalo hufanya kazi kama kizuizi cha uwakilishi (Rudman et al., 2022). Ufanano wa Cosine ni kipimo cha ndani, cha uhusiano, wakati isotropi inapima matumizi ya nafasi ya jumla.

Kwanza, tunafanya uchambuzi wa lugha nyingi wa jiometri ya LLM. Kwa kutumia ufanano wa cosine na isotropi, tunalinganisha jinsi LLM zinavyowakilisha lugha zenye rasilimali chache na nyingi. Katika lugha 30 na modeli 9 za wazi, tunaona uhusiano wa wazi kati ya kiwango cha rasilimali na jiometri ya safu kwa safu. Mwelekeo thabiti zaidi katika vipimo ni katika uwakilishi wa safu ya mwisho: lugha zenye rasilimali chache zinaonyesha ufanano wa juu wa cosine na anisotropi (kama inavyoonyeshwa kwenye Mchoro 1), zote zikiakisi kuharibika kwa uwakilishi. Hii inaonyesha kwamba LLM hushindwa kujifunza uwakilishi wenye utajiri wa kijiometri kwa lugha zenye rasilimali chache, na hivyo kupunguza uwezo wao wa kutumia kikamilifu uwezo wao wa kiwakilishi.

Kisha, tunatumia matokeo haya kuongeza mafunzo ya awali yanayoendelea (CPT), ambapo LLM ya msingi hubadilishwa kwa ajili ya lugha yenye rasilimali chache. Tunatumia vipengele viwili vya udhibiti ambavyo huongeza lengo la mafunzo ili kuelekeza kwa uwazi uwakilishi wa LLM kuelekea sifa za kijiometri zinazotakikana: CosReg (Gao et al., 2019), ambayo hupunguza ufanano wa kosini wa jozi ili kuhimiza uwakilishi unaotenganika zaidi, na I-STAR (Rudman na Eickhoff, 2024), ambayo huongeza isotropi ili kuhimiza matumizi sawa zaidi ya nafasi ya upachikaji. Mbinu hizi za udhibiti hazijawahi kutumika kwa CPT hapo awali.

Tunabadilisha LLM 9 za msingi kupitia CPT ya lugha moja kwa lugha 10 za Afrika, tukilinganisha CPT ya kawaida na CPT iliyodhibitiwa kijiometri. Udhibiti wa kijiometri hupunguza kwa ufanisi kuharibika kwa uwakilishi, ukitoa njia rahisi ya uingiliaji wa kijiometri unaolengwa. Tukitathmini kwenye IrokoBench (Adelani et al., 2025), CosReg inaboresha kidogo CPT kwa modeli kubwa (Llama 3.1 8B, Qwen 3 8B, na Gemma 3 4/12B), ikitoa mafanikio yake makubwa zaidi kwenye AfriMGSM, kazi yenye changamoto kubwa kwa lugha zenye rasilimali chache. CosReg inashinda I-STAR, ikipendekeza kwamba utenganishaji wa ndani ni kipengele chenye ushawishi mkubwa zaidi katika uundaji wa modeli ya lugha yenye rasilimali chache kuliko kushinda vikwazo vya uwakilishi vya jumla.

Kwa muhtasari: tunachanganua jinsi jiometri ya LLM inavyotofautiana kati ya lugha zenye rasilimali chache na lugha zenye rasilimali nyingi, tunaona tofauti za wazi katika uwakilishi wa tabaka la mwisho, na tunatumia CPT iliyodhibitiwa kijiometri ili kupunguza tofauti hizi. Matokeo yetu yanaangazia kuharibika kwa uwakilishi kama sababu ya utendaji duni wa lugha zenye rasilimali chache, na yanawasilisha CPT iliyodhibitiwa kijiometri kama chaguo la vitendo la kukabiliana nayo.

## 2 Kazi Zinazohusiana

Tafiti za awali kuhusu jiometri ya modeli zimetambua mara kwa mara kuharibika kwa uwakilishi: upachikaji unashindwa kutumia uwezo kamili wa nafasi. Kipimo cha kawaida zaidi cha kupima jambo hili ni mfanano wa kosini, ambapo mfanano wa juu unaonyesha upachikaji uliokusanyika katika eneo jembamba (Gao et al., 2019; Godey et al., 2024). Nafasi za uwakilishi za LM pia zimeonyeshwa kuwa anisotropiki: tofauti hutawaliwa na mihimili michache na vipimo vinavyopatikana havitumiki kwa usawa (Rajaee and Pilehvar, 2022; Rudman et al., 2022). Godey et al. (2024) walichunguza uhusiano kati ya kuharibika kwa uwakilishi na uwezo wa modeli, wakionyesha kwamba uwakilishi wa tabaka la mwisho wa LM ndogo huanguka kwenye nafasi ndogo ya vipimo vya chini ambayo hufanya kama kizuizi cha uwakilishi.

Mbinu kadhaa zimependekezwa kushughulikia kuanguka kwa uwakilishi. Mkakati wa kawaida ni kuadhibu kuharibika wakati wa mafunzo kwa vipengele vya udhibiti, kulingana na mfanano wa kosini (Gao et al., 2019), vipimo vya isotropiki (Zhang et al., 2022; Ji et al., 2023; Rudman and Eickhoff, 2024), au ujifunzaji wa kulinganisha (Zhang et al., 2022; Xiao et al., 2023). Matokeo yamekuwa mchanganyiko na hakuna makubaliano ya wazi kuhusu uhusiano kati ya sifa za kijiometri na utendaji wa kazi za matumizi. Kupunguza uharibifu wa uwakilishi kuliboresha utendaji katika baadhi ya miktadha (Gao et al., 2019; Rajaee na Pilehvar, 2022; Zhang et al., 2022; Hämmerl et al., 2023; Ji et al., 2023), lakini katika mingine haikuwa na athari au hata iliuharibu (Rajaee na Pilehvar, 2021; Kovaleva et al., 2021; Zhang et al., 2022; Ding et al., 2022; Rudman na Eickhoff, 2024).

Baadhi ya kazi zilizoainishwa hapo juu zimechunguza modeli za lugha nyingi (Rajaee na Pilehvar, 2022; Hämmerl et al., 2023; Ji et al., 2023) na kubuni mbinu za kukabiliana na mporomoko wa uwakilishi katika mazingira ya lugha nyingi, kama vile mafunzo kwenye korasi sambamba (Hämmerl et al., 2023) au data yenye mchanganyiko wa msimbo (Ji et al., 2023). Hata hivyo, tafiti hizi zilijikita kwenye LM zenye vificho na kazi za semantiki za kiwango cha sentensi. Katika LLM za kisasa za dekoda-pekee, uhusiano kati ya uhaba wa data na jiometri ya uwakilishi haujachunguzwa. Swali la kama lugha zenye rasilimali chache zina jiometri ya uwakilishi tofauti kimfumo na zile zenye rasilimali nyingi, na kama hili linaweza kushughulikiwa kupitia urekebishaji wa kijiometri, bado halijachunguzwa. Katika kazi hii tunachunguza yote mawili.

## 3 Mbinu

Makala hii inawasilisha tafiti mbili zinazokamilishana. Kwanza, tunalinganisha kwa utaratibu jiometri ya nafasi za uwakilishi za LLM katika lugha zenye rasilimali chache na lugha zenye rasilimali nyingi (Sehemu ya 4). Pili, kwa kuzingatia matokeo haya, tunajaribu vipengele vya udhibiti vinavyopinga upungufu wa kijiometri unaozingatiwa kwa lugha zenye rasilimali chache (Sehemu ya 5). Mbinu yetu kwa ujumla inafuata dhana ya ufasirikaji unaotekelezeka (Mosbach et al., 2024; Orgad et al., 2026): kutumia maarifa kutoka uchambuzi wa ufasirikaji ili kufahamisha maamuzi ya uundaji wa modeli. Katika sehemu hii, tunaelezea mpangilio wa majaribio wa uchambuzi wetu wa kijiometri (Sehemu ya 3.1) na majaribio yetu ya CPT yenye urekebishaji wa kijiometri (Sehemu za 3.2–3.3).

## 3.1 Uchambuzi wa Kijiometri

Hatua yetu ya mwanzo ni kulinganisha sifa za kijiometri za nafasi za uwakilishi katika lugha, modeli, na tabaka mbalimbali. Tunachunguza lugha 30, zilizochaguliwa ili kujumuisha wigo mpana wa upatikanaji wa data. Ili kukadiria uhaba wa data kwa kila lugha, tunatumia ukubwa wa korasi katika seti ya data ya MADLAD-400 (Kudugunta et al., 2023) kama kiwakilishi. MADLAD ni korasi maarufu ya mafunzo ya awali ya lugha nyingi inayotokana na CommonCrawl. Ingawa haionyeshi michanganyiko halisi ya mafunzo ya modeli tunazochanganua (korasi zao za mafunzo ya awali hazijatangazwa hadharani), inatoa makadirio ya kuridhisha ya upatikanaji wa data wa kiwango cha wavuti kwa kulinganisha katika lugha mbalimbali. Kulingana na ukubwa wa data ya MADLAD, tunagawanya lugha katika viwango vitano vya "utajiri wa rasilimali":

Juu sana (>200B herufi): Kiingereza, Kihispania, Kifaransa, Kiitaliano, Kiholanzi

Juu (>5B herufi): Kiestonia, Kituruki, Kiswidi, Kifini, Kidenishi, Kinorwe, Kilithuania, Kilatvia

Kati (herufi 500M–5B): Kiafrikana, Kiswahili, Kinyarwanda, Kihausa, Kiamhara

Chini (herufi 100M–500M): Kixhosa, Kishona, Kizulu, Kiigbo, Kiyoruba, Kisotho

Chini sana (<100M herufi): Kioromo, Kiganda, Kiewe, Kitwi, Kilingala, Kiwolofu

Tunalinganisha nafasi za uwakilishi wa lugha hizi katika modeli 9 za wazi: Llama 3.2 (1B, 3B), 3.1 (8B) (Llama Team, 2024), Gemma 3 (1B, 4B, 12B) (Gemma Team, 2025), na Qwen 3 (1.7B, 4B, 8B) (Qwen Team, 2025). Mpangilio wetu unahusisha lugha zenye viwango tofauti vya upatikanaji wa data, modeli zenye viwango tofauti vya umahiri wa lugha nyingi, na modeli kuanzia vigezo 1B hadi 12B.

Tunatumia vipimo viwili kukadiria jiometri ya nafasi ya vekta: ufanano wa kosine na isotropi. Kwa kila lugha, tunapitisha sentensi kutoka FLORES (Goyal et al., 2022) kupitia modeli na kukokotoa vipimo vyote viwili kulingana na upachikaji wa vipashio msingi kutoka kila tabaka.

## 3.1.1 Ufanano wa kosine

Kwa tabaka l, tunakokotoa wastani wa ufanano wa kosine wa jozi kama

p03-01.png

ambapo i, j yanahusiana na jozi za vipashio msingi zilizochukuliwa kwa nasibu kutoka sentensi za FLORES, na h<sub>i</sub>, h<sub>j</sub> ni uwakilishi fiche wa vipashio msingi hivi katika tabaka l. Tunachukua sampuli ya N = 1000 jozi za vipashio msingi kwa kila tabaka.

Ufanano wa kosine ni kipimo cha ndani, cha uhusiano, kinachokadiria jinsi vekta zinavyotofautiana kwa mwelekeo. Kwa wastani katika sampuli ya upachikaji, inakadiria jinsi uwakilishi wa lugha ulivyojikita au kutawanyika kijiometri. Kwa uwakilishi wa LLM, ufanano wa kosine kwa kawaida huanzia 0 hadi 1. Thamani za chini zinaonyesha upachikaji uliotengana vizuri, huku thamani za juu zinaonyesha upachikaji ulioanguka kwenye koni nyembamba, yenye vipimo vingi.

## 3.1.2 Isotropi

Wastani wa ufanano wa kosine kwa jozi mara nyingi hutumika kama kipimo cha isotropi. Hata hivyo, Rudman et al. (2022) wanasema kuwa inashindwa kunasa fasili halisi ya isotropi: jinsi tofauti inavyosambazwa kwa usawa katika vipimo vya nafasi ya vekta.

Wanapendekeza IsoScore, kipimo kinachokadiria kiwango ambacho tofauti ya seti ya upachikaji inasambazwa kwa usawa katika vipimo vyote. Kulingana na thamani eigen za matriki ya kovarianzi, inakadiria jinsi tofauti inavyoenezwa kwa usawa katika vipimo. Tofauti na ufanano wa kosini, haibadiliki kwa mageuzi ambayo hayabadilishi isotropi (k.m. uhamishaji unaotegemea wastani). IsoScore hupima matumizi ya nafasi ya jumla, huku ufanano wa kosini unanasa utengano wa ndani kati ya vekta binafsi.

Kwa kufuata Rudman et al. (2022), tunakokotoa IsoScore kwa tabaka l, juu ya wingu la pointi X la N = 5000 za upachikaji wa vipashio msingi vilivyochukuliwa kwa nasibu kutoka sentensi za FLORES, kama

p03-02.png

ambapo d ni idadi ya vipimo vya upachikaji na δ(X) ∈ [0, 1] ni kasoro ya isotropi, inayopima jinsi usambazaji wa tofauti za X unavyokengeuka kutoka usawa (tunamwelekeza msomaji kwa Rudman et al. (2022) kwa uwasilishaji wa kina zaidi wa kipimo cha IsoScore). Alama ya 1 inaashiria uwakilishi wenye isotropia kamili (vipimo vyote vinatumika kwa usawa), huku thamani za chini zinaakisi anisotropia inayoongezeka.

## 3.2 CPT yenye Udhibiti wa Kijiometri

Uchambuzi wetu wa kijiometri, ulioainishwa hapo juu, ni utafiti wa ufasirikaji unaolenga kuangazia tofauti katika jiometri ya LLM katika lugha mbalimbali. Ifuatayo, tunazingatia matumizi ya vitendo ambapo tofauti hizi zinaweza kutoa maarifa yanayoweza kutekelezeka: mafunzo ya awali yanayoendelea (CPT). Katika CPT, nakala iliyohifadhiwa ya modeli iliyofunzwa awali hufunzwa zaidi kwenye korasi ya lugha lengwa chini ya lengo la awali la mafunzo ya awali ya modeli. Inatumika kurekebisha modeli zilizofunzwa awali kwa lugha maalum au seti ndogo ya lugha.

CPT ni mbinu sanifu ya kutengeneza LM za ubora wa juu kwa lugha zenye rasilimali chache, hasa katika mazingira ambapo mafunzo kutoka mwanzo hayawezekani kikokotozi. Kwa lugha za Afrika, CPT imetoa matokeo ya hali ya juu katika usanifu tofauti, kutoka kwa modeli za lugha zenye vificho (Alabi et al., 2022), hadi modeli za kisimbaji–kisimbuaji (Oladipo et al., 2023), na hivi karibuni zaidi LLM zenye msingi wa kisimbuaji (Buzaaba et al., 2025; Yu et al., 2026).

Tunatumia CPT ya lugha moja kwa LLM zote 9 kutoka uchambuzi wetu wa kijiometri, kwenye korasi kutoka lugha 10 za Afrika: Kinyarwanda, Hausa, Amharic, isiXhosa, chiShona, isiZulu, Igbo, Yorùbá, Sesotho, na Oromo. Kwa CPT tunatumia korasi ya WURA (Oladipo et al., 2023), kikundi kidogo kilichochujwa cha ubora wa juu cha mC4. Tunachagua lugha katika WURA ambazo ziko katika viwango vyetu vya rasilimali chache sana, chache, na za kati, kwani hapa ndipo CPT inatoa manufaa zaidi (tazama Jedwali 4 katika Kiambatisho kwa takwimu za korasi). Kwa kila modeli na lugha, tunaendelea mafunzo ya awali ya LLM msingi kwa kipindi 1 kwenye korasi ya lugha lengwa. Modeli zetu za msingi zinarekebishwa kwa CPT ya kawaida, ambapo hasara ya kawaida ya LM inapunguzwa kwenye korasi ya lugha lengwa. Mchakato wetu wa kurekebisha vigezo vya juu na usanidi wa mwisho wa CPT umefafanuliwa kwa kina katika Kiambatisho A.1.

CPT ya kawaida ni msingi imara wa urekebishaji wa lugha yenye rasilimali chache. Kwa sababu CPT inasasisha vigezo vya modeli kwenye data ya lugha lengwa, inatoa fursa ya kurekebisha mapungufu ya kijiometri yaliyorithiwa kutoka kwa mafunzo ya awali. Tunahimiza hili kwa uwazi kwa kuongeza lengo la CPT na masharti ya urekebishaji ambayo yanaadhibu uharibifu wa uwakilishi. Tunajaribu mikakati miwili ya urekebishaji, kila moja ikilenga mojawapo ya vipimo vya kijiometri kutoka kwa uchambuzi wetu. Tunarekebisha vigezo vya juu kwa virekebishaji vyote viwili, kama ilivyofafanuliwa kwa kina katika Kiambatisho A.2.

CosReg Kufuatia Gao et al. (2019), tunaongeza lengo la mafunzo kwa adhabu inayotokana na wastani wa ufanano wa kosini wa jozi wa uwakilishi wote wa vipashio msingi M kwenye tabaka l katika kundi:

p04-01.png

ambapo h<sub>1</sub>, . . . , h<sub>M</sub> ni uwakilishi wa vipashio msingi katika tabaka l ndani ya kundi-dogo la mafunzo. Tunaweka λ = 1 ili kuadhibu ufanano wa juu wa kosini wa jozi na kuhimiza uwakilishi unaotenganika zaidi.

I-STAR Rudman na Eickhoff (2024) wanapendekeza I-STAR, kipengele cha urekebishaji kinachokadiria isotropi kutoka kwa uwakilishi wa kundi. Inategemea IsoScore⋆, kibadala kinachoweza kutofautishwa kihisabati cha IsoScore ambacho kinaweza kuboreshwa wakati wa mafunzo. Wanakitumia wakati wa uboreshaji wa LM zenye vificho, lakini wanapendekeza matumizi yake katika mafunzo ya awali kama mwelekeo wenye matumaini kwa kazi ya baadaye. Tunatumia I-STAR kwa CPT ya LLM za dekoda.

Katika kila hatua ya mafunzo, tunakokotoa IsoScore⋆ kwa kikundi kidogo cha kundi kilichochukuliwa kwa nasibu cha M′ = 1,000 za upachikaji wa vipashio msingi katika tabaka l, na kuongeza lengo la mafunzo kama ifuatavyo:

p04-02.png

Tunaweka λ = 1 ili kuadhibu anisotropi na kuhimiza matumizi sawa zaidi ya vipimo. Rudman na Eickhoff (2024) waligundua kwamba kuhamasisha anisotropi kwa I-STAR (λ < 0) kulizalisha matokeo bora katika muktadha wa uboreshaji wa LM zenye vificho. Tulijaribu thamani hasi za λ wakati wa urekebishaji wa vigezo vya juu (Kiambatisho A.2) lakini hatukupata manufaa kwa CPT.

## 3.3 Tathmini

Ili kupima athari ya uingiliaji wa kijiometri, tunalinganisha utendaji wa lugha lengwa baada ya CPT ya kawaida na CPT iliyodhibitiwa kijiometri. Tunatathmini modeli zilizorekebishwa kwenye seti za data za lugha lengwa katika IrokoBench (Adelani et al., 2025), kigezo linganishi kilichotafsiriwa na binadamu kwa lugha za Afrika kinachojumuisha makisio ya lugha asilia (AfriXNLI), QA ya maarifa yenye chaguo nyingi (AfriMMLU), na hoja za hisabati (AfriMGSM). Tunatathmini kwa kutumia LM Evaluation Harness (Gao et al., 2024) katika mipangilio ya bila mfano na mifano michache (mifano 5 kwa AfriMMLU na AfriXNLI, mifano 8 kwa AfriMGSM), kwa kutumia violezo vya ingizo kutoka Adelani et al. (2025).

p05-01.png

Kielelezo 2: Ufanano wa kosini wa jozi wa uwakilishi katika tabaka za modeli, uliokokotolewa kama ilivyobainishwa katika Sehemu ya 3.1.1 na kukokotwa wastani katika lugha ndani ya kila daraja la upatikanaji wa data.

## 4 Uchambuzi wa Kijiometri wa Lugha Nyingi

Tunawasilisha uchambuzi wetu wa kijiometri (Sehemu ya 3.1) wa modeli tisa katika lugha 30.

## 4.1 Jiometri katika lugha na tabaka

Tunaona tofauti za wazi kati ya sifa za kijiometri za lugha zenye rasilimali nyingi na lugha zenye rasilimali chache. Kielelezo 2 kinapanga wastani wa ufanano wa kosine, ukiwa umepangwa kwa daraja la data. Lugha zenye rasilimali chache zaidi zina ufanano wa juu wa kosine katika tabaka nyingi, huku uwakilishi wa lugha zenye rasilimali nyingi zaidi ukiwa umetawanyika zaidi, ikionyesha utenganishaji bora wa ndani.

Mwelekeo huu si tofauti ya namna mbili tu kati ya lugha zenye rasilimali chache na zenye rasilimali nyingi. Katika tabaka nyingi, ukubwa wa data ya lugha na ufanano wa kosine vina uhusiano mkubwa: kadiri lugha inavyokuwa na rasilimali chache, ndivyo ufanano wake wa kosine unavyokuwa juu. Uhusiano huu unaweza kuonekana katika vielelezo vya Llama na Qwen vya Kielelezo 2, ambapo ufanano wa kosine unapungua kimonotoni kulingana na daraja la data kwa tabaka nyingi (kutoka lugha zenye rasilimali chache sana hadi zenye rasilimali nyingi sana). Ili kukadiria uhusiano huu, tunakokotoa migawo ya uwiano ya Spearman ρ kati ya ukubwa wa data ya MADLAD na ufanano wa kosine kwa kila tabaka. Jedwali 1 linaripoti ρ kwa tabaka zilizopangwa kwa usawa katika modeli zote. Tabaka za ndani zaidi zina uwiano hasi imara (ufanano hupungua kadri 'utajiri wa rasilimali' wa lugha unavyoongezeka).

Pia tunaona tofauti za wazi kati ya isotropi ya lugha zenye rasilimali nyingi na lugha zenye rasilimali chache katika baadhi ya tabaka. Nafasi za uwakilishaji za lugha yenye rasilimali chache huelekea kuwa na anisotropi zaidi. Hii ni ngumu kuibua taswira kwa sababu tofauti za IsoScore ni ndogo (angalia Kielelezo 3 katika kiambatisho), lakini uchanganuzi wa uwiano kati ya ukubwa wa data na IsoScore katika Jedwali 1 unaonyesha muundo wazi. Tabaka za pembejeo zina uwiano chanya dhaifu, tabaka za kati zina uwiano usio thabiti, na tabaka za mwisho zina uwiano chanya imara zaidi (IsoScore huongezeka kadri "utajiri wa rasilimali" wa lugha unavyoongezeka).

Lugha moja ilijitokeza kama kipekee: Kiamhara kilikengeuka mara kwa mara kutoka kwa kile upatikanaji wake wa data ungetabiri (kama inavyoonyeshwa katika Kielelezo 1). Wasifu wa kijiometri wa tabaka kwa tabaka wa Kiamhara pia ulikuwa tofauti sana na lugha nyingine katika ngazi yake ya rasilimali. Tunahusisha hili na matumizi ya Kiamhara ya hati ya Ge'ez, ambayo inakitofautisha na lugha zilizobaki, ambazo zote zinatumia hati ya Kilatini. Kiamhara hakishiriki vipashio msingi vya nusu-neno na lugha zetu nyingine. Uwakilishi wake unatokana na seti iliyojitenga kijiometri ya upachikaji wa pembejeo na hubaki tofauti kijiometri katika tabaka zote za modeli. Hii inaangazia kwamba kiwango cha rasilimali sio sababu pekee inayoathiri jiometri ya LLM na kwamba tipolojia ya lugha pia inaweza kuwa na jukumu.

p06-01.png

Jedwali 1: Spearman ρ kati ya ukubwa wa MADLAD na vipimo vya kijiometri katika tabaka (0% = upachikaji wa pembejeo, 100% = tabaka la mwisho, safu zilizobaki ni tabaka fiche zilizopangwa kwa usawa). Tunaandika kwa herufi nzito ρ < −0.5 kwa ufanano wa kosini na ρ > 0.5 kwa IsoScore.

## 4.2 Kuharibika kwa tabaka la mwisho

Mwelekeo thabiti zaidi katika vipimo na modeli unahusu uwakilishi wa tabaka la mwisho, ambapo lugha zenye rasilimali chache zinaonyesha kwa uhakika uharibifu mkubwa wa kiwakilishi kuliko zile zenye rasilimali nyingi. Kama inavyoonyeshwa kwenye Kielelezo 1 kwa Llama 3.1 8B (na Vielelezo 4 na 5 kwenye kiambatisho kwa modeli zote), uharibifu wa tabaka la mwisho unazidi kuwa mbaya kadri data ya lugha inavyopungua. Ingawa vipimo kamili vya kuharibika huboreka kwa baadhi ya modeli/lugha katika tabaka za mwisho (k.m. ufanano wa cosine wa modeli za Gemma katika Kielelezo 2, IsoScore ya modeli nyingi katika Kielelezo 3), tofauti za kijiometri kati ya lugha zinaendelea na, katika matukio mengi, huwa dhahiri zaidi. Safu wima ya mwisho ya Jedwali 1 inaonyesha kuwa tabaka la mwisho ndilo tabaka pekee ambapo kuharibika kwa uwakilishi kunahusiana na uhaba wa data katika modeli zote na vipimo vyote viwili (ρ ni hasi kwa uthabiti kwa ufanano wa cosine na chanya kwa IsoScore).

p06-02.png

Jedwali 2: Mabadiliko ya jiometri ya tabaka la mwisho kutoka modeli za msingi hadi CPT na CPT iliyodhibitiwa (+CR: udhibiti wa cosine, +IS: I-STAR), wastani kwa lugha 10 za CPT.

## 4.3 Jiometri Katika Modeli

Vielelezo 2 na 3 pia vinaonyesha tofauti za kijiometri kati ya familia za modeli. Yu et al. (2026) walionyesha kuwa Gemma 3 ina uwezo imara wa lugha nyingi, ikifuatiwa na Qwen 3 na Llama 3. Hii inaonekana katika jiometri ya LLM – tofauti kati ya lugha zenye rasilimali chache na nyingi hupungua kadri ufunikaji wa lugha nyingi unavyopanuka kutoka Llama, hadi Qwen, na Gemma. Jedwali 1 pia linaonyesha kuwa uwiano kati ya ukubwa wa data na kuharibika kwa tabaka la mwisho una nguvu zaidi katika Llama, dhaifu katika Qwen, na dhaifu zaidi katika Gemma (hii inashikilia kwa ufanano wa cosine na IsoScore). Hata hivyo, ufunikaji mpana wa lugha nyingi hauondoi tofauti kati ya lugha kabisa. Hata katika Gemma, ambapo tofauti za kijiometri ni ngumu kutambua katika michoro yetu, uhaba wa data bado unahusiana kwa uthabiti na kuharibika kwa uwakilishi katika tabaka za ndani zaidi.

Kipengele mashuhuri cha michoro yetu ni wasifu tofauti wa kijiometri wa Gemma ikilinganishwa na Llama na Qwen. Katika Kielelezo 2, Gemma ina ufanano mkubwa wa cosine katika tabaka nyingi na kushuka kwa kasi katika tabaka la mwisho. Hii huenda inaakisi tofauti katika usanifu na mafunzo ya awali kati ya familia za modeli. Kwa mfano, tofauti na Llama na Qwen, Gemma hutumia usawazishaji wa tabaka kabla na baada ya kila tabaka ndogo, jambo ambalo linaweza kuzuia mabadiliko ya pembe katika tabaka zote. Gemma pia hutumia msamiati mkubwa zaidi, ambao unahitaji uwakilishi bora zaidi wa tabaka la mwisho ili kutabiri vipashio msingi vifuatavyo. Mambo mengine katika mafunzo ya awali ya Gemma, kama vile ukamuaji wa maarifa na mafunzo ya awali ya modi nyingi, yanaweza pia kuathiri jiometri ya modeli. Kwa kuzingatia tofauti za kiusanifu na chaguo mbalimbali za mafunzo ya awali, haishangazi kwamba modeli zina profaili tofauti za kijiometri. Uchunguzi wa kina wa athari hizi uko nje ya wigo wa kazi hii. Badala yake, tunazingatia kile kinacholingana katika modeli zote: lugha zenye rasilimali chache zinaonyesha uharibifu mkubwa zaidi wa uwakilishi, bila kujali usanifu.

p07-01.png

Jedwali la 3: Utendaji wa wastani (%) katika lugha za CPT (Base = modeli iliyofunzwa awali, CPT = mafunzo ya awali ya kawaida yaliyoendelezwa, +CosReg / +I-STAR = CPT iliyodhibitiwa). Alama za AfriMGSM ni wastani wa tathmini za moja kwa moja na za mnyororo wa mawazo. Tunaweka herufi nzito kwa kibadala chenye utendaji bora zaidi kwa kila modeli. ∆ na ∆% zinaonyesha, mtawalia, mafanikio kamili na ya linganishi ya utendaji juu ya modeli za msingi.

## 5 CPT yenye Udhibiti wa Kijiometri

Katika sehemu iliyotangulia, tuligundua kwamba uharibifu wa tabaka la mwisho unazidi kuwa mbaya zaidi kwa uhaba wa data. Kwa hivyo tunatumia udhibiti (Milinganyo ya 3 na 4) kwa uwakilishi wa vipashio msingi vya tabaka la mwisho wakati wa CPT. Tunawasilisha majaribio yetu ya CPT (Sehemu za 3.2–3.3), tukilinganisha athari za CPT ya kawaida na CPT iliyodhibitiwa kijiometri kwenye jiometri ya LLM na utendaji wa kazi za mkondo wa chini katika lugha 10 za Afrika.

## 5.1 CPT na Uharibifu wa Uwakilishi

Kwanza, tunajaribu kama urekebishaji wa kijiometri unabadilisha kwa mafanikio jiometri ya LLM kama ilivyokusudiwa. Jedwali la 2 linathibitisha kwamba inafanya hivyo. CosReg inapunguza kwa uthabiti wastani wa ufanano wa kosini wa jozi katika tabaka la mwisho, hivyo uwakilishi wa vipashio msingi unakuwa unaweza kutenganishwa kwa ndani zaidi. I-STAR inaongeza kwa uthabiti IsoScore katika tabaka la mwisho, hivyo nafasi za uwakilishi zinatumia vipimo vinavyopatikana kwa usawa zaidi. Athari ya urekebishaji unaotegemea ufanano wa kosini kwenye isotropi, na kinyume chake, ni ndogo. Hii inathibitisha tena kwamba vipimo hivyo viwili vinapima vipengele tofauti vya jiometri ya LLM na kwamba kuingilia kimoja hakuathiri kingine. Athari ya urekebishaji wa tabaka la mwisho kwenye matabaka mengine pia ni ndogo (angalia Kielelezo 6 na 7 katika kiambatisho), hivyo uingiliaji wetu umebanwa sehemu moja. Tunabadilisha jiometri ya tabaka mahususi kama ilivyokusudiwa, bila kuvuruga jiometri ya uwakilishi ya tabaka nyingine.

Bila urekebishaji, CPT ya kawaida tayari inapunguza uharibifu wa tabaka la mwisho, lakini kwa kiwango kidogo tu. Jedwali la 2 linaonyesha kuwa ufanano wa kosini wa tabaka la mwisho unapungua baada ya CPT ya kawaida kwa modeli nyingi, na zaidi kwa modeli zenye uwezo mdogo wa lugha nyingi (Llama na Qwen) kuliko kwa Gemma. Modeli hujifunza uwakilishi unaotenganika zaidi kwa ndani kwa lugha zenye rasilimali chache, jambo ambalo linaweza kuelezea kwa kiasi mafanikio ya CPT. Ifuatayo, tunachunguza ikiwa kuhimiza kwa uwazi mabadiliko haya ya kijiometri kupitia urekebishaji kunaweza kuboresha utendaji wa kazi za baadaye ikilinganishwa na CPT ya kawaida.

## 5.2 Matokeo ya IrokoBench

Jedwali la 3 linafupisha utendaji wa modeli zetu za CPT kwenye IrokoBench, huku Majedwali ya 5 na 6 katika kiambatisho yakiripoti seti kamili ya matokeo. Matokeo yanachanganyika katika kazi na lugha binafsi, lakini muundo ulio wazi zaidi unajitokeza matokeo yanapotazamwa kwa ukubwa wa modeli, ndiyo maana Jedwali la 3 linapanga modeli kutoka ndogo hadi kubwa zaidi. Safu tatu za mwisho za Jedwali 3 zinaripoti kiwango cha wastani cha utendaji na faida za wastani juu ya modeli msingi (kwa viwango kamili na vya uwiano), katika kazi na lugha zote.

Utendaji wa CPT na urekebishaji wa kijiometri unakua kulingana na ukubwa wa modeli. Kwa modeli ndogo (3B na chini), CPT iliyodhibitiwa kijiometri haitoi faida zaidi ya CPT ya kawaida. Hata hivyo, katika kiwango hiki, aina zote za CPT hupata maboresho madogo tu (au hakuna) juu ya modeli msingi. Kwa modeli ndogo na data ndogo ya mafunzo ya awali, CPT kwa ujumla haina ufanisi kwa urekebishaji wa lugha, na urekebishaji wa kijiometri unashindwa kukabiliana na hili.

Kwa modeli kubwa (4B na juu), CPT inaboresha kwa uhakika zaidi juu ya modeli msingi, na CosReg inaboresha kidogo utendaji wa wastani juu ya CPT ya kawaida. Ingawa mafanikio ya wastani ni madogo, CosReg inapata maboresho makubwa juu ya CPT ya kawaida katika matukio kadhaa: AfriXNLI 5-shot kwa Llama 3.1 8B (35.3 → 36.1), na AfriXNLI na AfriMMLU 0-shot kwa Gemma 3 4B (36.1 → 36.9 na 31.9 → 32.7). Kwenye AfriMGSM, kazi yenye changamoto kubwa zaidi katika IrokoBench, CosReg inashinda CPT ya kawaida katika karibu modeli zote kubwa, ikiwa na mafanikio makubwa katika baadhi ya matukio (9.0 → 9.6 kwa Qwen3 8B na 15.6 → 16.5 kwa Gemma 3 12B). Katika viwango hivi vya chini vya utendaji kamili, maboresho hayo ni makubwa kwa uwiano na yanaakisi ongezeko la wastani katika lugha 10.

CosReg inashinda I-STAR. Katika modeli na kazi mbalimbali, CosReg inaelekea kufanya vizuri zaidi kuliko I-STAR. Hatuwezi kukanusha kuwa I-STAR inaweza kuwa na ufanisi kwa CPT chini ya hali tofauti, kama vile korasi kubwa za lugha lengwa au ikitumika katika tabaka nyingi (jambo la mwisho litahitaji kupunguza mzigo wa kikokotozi wa I-STAR). Hata hivyo, ulinganisho kati ya CosReg na I-STAR una taarifa muhimu kwa sababu, kama inavyoonyeshwa katika Jedwali 2, vidhibiti vyote viwili vinabadilisha jiometri ya modeli kama ilivyokusudiwa. Matokeo yetu yanaonyesha kuwa kupunguza ufanano wa kosini wa tabaka la mwisho ni njia ya kuaminika zaidi ya kuboresha utendaji wa kazi za mtiririko wa chini kuliko kuongeza isotropi ya tabaka la mwisho. Hii inaashiria kuwa, kwa urekebishaji wa lugha yenye rasilimali chache, utenganishaji wa ndani kati ya uwakilishi wa kipashio msingi ni muhimu zaidi kuliko matumizi ya jumla ya nafasi ya upachikaji.

## 6 Hitimisho

Kazi hii inafanya uchambuzi wa kimfumo wa jiometri ya LLM, ikionyesha tofauti za wazi katika jinsi modeli zinavyounda nafasi za uwakilishi kwa lugha zenye rasilimali chache na nyingi. Matokeo yetu yanaonyesha uhusiano wa moja kwa moja kati ya uhaba wa data na jiometri ya LLM: lugha zenye rasilimali chache zaidi zinaonyesha kuzorota kwa uwakilishi kunakozidi kuwa mbaya zaidi, hasa katika tabaka za mwisho. Kulingana na matokeo haya, tunatumia mbinu za udhibiti wa kijiometri na kuzitumia wakati wa CPT, ambapo zinafanikiwa kupunguza kuzorota kwa tabaka la mwisho kwa lugha lengwa. Udhibiti unaotegemea ufanano wa kosine mara nyingi huboresha utendaji wa kazi za mtiririko wa chini kwa modeli kubwa, ukitoa mbinu rahisi ya kuimarisha CPT.

Mbinu yetu inategemea ufasirikaji unaotekelezeka (Mosbach et al., 2024; Orgad et al., 2026), ambao unalenga kutumia maarifa kutoka kwa majaribio ya ufasirikaji ili kufahamisha maamuzi ya uundaji modeli. Kazi yetu inaonyesha jinsi mtazamo wa jiometri ya LLM unavyofaa kwa dhana hii: uchambuzi wa kijiometri unaweza kufichua mapungufu ya ndani, huku uingiliaji wa kijiometri uliolengwa unaweza kubadilisha jiometri ya uwakilishi kuelekea sifa zinazotamanika. Kwa upana zaidi, kazi yetu inaonyesha kwamba ufasirikaji unaotekelezeka unatoa mbinu yenye matumaini kwa NLP ya lugha zenye rasilimali chache. Kwa kuelewa kwanza kwa nini modeli hazifanyi vizuri katika mazingira ya rasilimali chache, tunaweza kusonga mbele zaidi ya majaribio-na-makosa kuelekea maamuzi ya uundaji modeli yenye kanuni kwa lugha zenye rasilimali chache.

## 7 Mapungufu

Upeo wa uchambuzi Uchambuzi wetu wa kijiometri unazingatia uhusiano kati ya kiwango cha rasilimali za lugha na kuzorota kwa uwakilishi. Ingawa matokeo yetu yanaangazia athari za vipengele vingine kwenye jiometri ya LLM, kama vile taipografia ya Kiamhara (Sehemu ya 4.1) na usanifu wa modeli (Sehemu ya 4.3), hatuchunguzi athari hizi kwa kina. Jukumu la taipolojia ya lugha na chaguo za usanifu katika kuunda jiometri ya LLM linahitaji utafiti zaidi, kwani ufahamu kama huo unaweza vilevile kufahamisha mikakati ya kuboresha uwakilishi wa lugha yenye rasilimali chache. Hatudai kwamba upatikanaji wa data ndio kiamuzi kikuu cha jiometri ya uwakilishi, bali tu kwamba ni kiamuzi imara na thabiti. Matokeo yetu makuu – kwamba tofauti za kijiometri kati ya lugha zinahusiana na upatikanaji wa data – yanashikilia katika modeli zote 9 na ni imara yanapowekewa mipaka kwa lugha za hati ya Kilatini katika seti yetu, ambapo athari za hati zinadhibitiwa.

Wigo wa mafunzo Kizuizi kikuu cha kiutendaji ni kwamba tunazingatia awamu moja tu ya mafunzo ya LLM, yaani CPT. Hatuwezi kuhakikisha kwamba urekebishaji wa kijiometri utaongoza jiometri ya LLM kwa ufanisi katika awamu nyingine, kama vile mafunzo kutoka mwanzo au urekebishaji wa maelekezo. Awali tulitumia urekebishaji wa kijiometri wakati wa urekebishaji wa maelekezo wa modeli za msingi, lakini aina zote za urekebishaji wa maelekezo zilishindwa kuboresha kwa uhakika utendaji wa IrokoBench. Kwa kuzingatia ukosefu wa data ya kufuata maelekezo ya ubora wa juu kwa lugha za Afrika, hii inabakia kuwa changamoto kwa lugha zetu lengwa. Kwa hiyo tunazingatia CPT, njia ya kuaminika ya kuboresha utendaji wa lugha yenye rasilimali chache na mazingira asilia ya kutathmini uingiliaji wa kijiometri.

Mafanikio ya utendaji Athari ya urekebishaji wa kijiometri kwenye utendaji hailingani katika kazi mbalimbali, na mafanikio mengi ni madogo kwa viwango kamili. CosReg inaboresha kidogo utendaji wa wastani juu ya CPT ya kawaida, lakini kwa modeli kubwa pekee. Mchango wetu mkuu wa kivitendo si njia mpya ya CPT ya hali ya juu. Badala yake, tunaonyesha kuwa jiometri ya uwakilishi ni kipengele kinachoweza kupimika na kutekelezeka katika uundaji wa modeli ya lugha yenye rasilimali chache. Mbinu yetu haihitaji data ya ziada. Hata hivyo inabadilisha jiometri ya tabaka la mwisho kwa uhakika kama ilivyokusudiwa, bila kuharibu utendaji, na katika baadhi ya matukio husababisha mafanikio yenye maana kwenye kazi ngumu kama AfriMGSM. Hii inatosha kuthibitisha urekebishaji wa kijiometri kama mwelekeo wenye matumaini kwa urekebishaji wa lugha yenye rasilimali chache.

## 8 Shukrani

Utafiti huu uliungwa mkono na Google.org na mpango wa Google Cloud Research Credits kwa ajili ya Gemma Academic Program. Hesabu zilifanywa pia kwa kutumia vifaa vilivyotolewa na timu ya ICTS High Performance Computing ya Chuo Kikuu cha Cape Town: hpc.uct.ac.za. Kazi hii pia inategemea utafiti ulioungwa mkono kwa sehemu na National Research Foundation ya Afrika Kusini (Nambari ya Ruzuku: 151601).

## Maelezo

1 Msimbo wa uchambuzi wetu wa kijiometri na CPT iliyodhibitiwa unapatikana katika github.com/francois-meyer/cpt-geometry.

2 Tunatumia modeli za msingi, badala ya matoleo yaliyorekebishwa kwa maelekezo, katika majaribio yetu yote. CPT inaongeza mafunzo ya awali, hivyo inatumika kwa kawaida zaidi kwa modeli za msingi ambazo hazijapitia mafunzo ya ziada ya baadae.

## Marejeo

David Ifeoluwa Adelani, Jessica Ojo, Israel Abebe Azime, Jian Yun Zhuang, Jesujoba Oluwadara Alabi, Xuanli He, Millicent Ochieng, Sara Hooker, Andiswa Bukula, En-Shiun Annie Lee, Chiamaka Ijeoma Chukwuneke, Happy Buzaaba, Blessing Kudzaishe Sibanda, Godson Koffi Kalipe, Jonathan Mukiibi, Salomon Kabongo Kabenamualu, Foutse Yuehgoh, Mmasibidi Setaka, Lolwethu Ndolela, Nkiruka Odu, Rooweither Mabuya, Salomey Osei, Shamsuddeen Hassan Muhammad, Sokhar Samb, Tadesse Kebede Guge, Tombekai Vangoni Sherman, and Pontus Stenetorp. 2025. IrokoBench: A new benchmark for African languages in the age of large language models. In Proceedings of the 2025 Conference of the Nations of the Americas Chapter of the Association for Computational Linguistics: Human Language Technologies (Volume 1: Long Papers), pages 2732–2757, Albuquerque, New Mexico. Association for Computational Linguistics.

Jesujoba O. Alabi, David Ifeoluwa Adelani, Marius Mosbach, and Dietrich Klakow. 2022. Adapting pretrained language models to African languages via multilingual adaptive fine-tuning. In Proceedings of the 29th International Conference on Computational Linguistics, pages 4336–4349, Gyeongju, Republic of Korea. International Committee on Computational Linguistics.

Happy Buzaaba, Alexander Wettig, David Ifeoluwa Adelani, and Christiane Fellbaum. 2025. Lughallama: Adapting large language models for african languages. Preprint, arXiv:2504.06536.

Yue Ding, Karolis Martinkus, Damian Pascual, Simon Clematide, and Roger Wattenhofer. 2022. On isotropy calibration of transformer models. In Proceedings of the Third Workshop on Insights from Negative Results in NLP, pages 1–9, Dublin, Ireland. Association for Computational Linguistics.

Jun Gao, Di He, Xu Tan, Tao Qin, Liwei Wang, and Tieyan Liu. 2019. Representation degeneration problem in training natural language generation models. In International Conference on Learning Representations.

Leo Gao, Jonathan Tow, Baber Abbasi, Stella Biderman, Sid Black, Anthony DiPofi, Charles Foster, Laurence Golding, Jeffrey Hsu, Alain Le Noac'h, Haonan Li, Kyle McDonell, Niklas Muennighoff, Chris Ociepa, Jason Phang, Laria Reynolds, Hailey Schoelkopf, Aviya Skowron, Lintang Sutawika, Eric Tang, Anish Thite, Ben Wang, Kevin Wang, and Andy Zou. 2024. The language model evaluation harness.

Google Gemma Team. 2025. Gemma 3.

Nathan Godey, Éric Villemonte de la Clergerie, and Benoît Sagot. 2024. Why do small language models underperform? studying language model saturation via the softmax bottleneck. In First Conference on Language Modeling.

Naman Goyal, Cynthia Gao, Vishrav Chaudhary, Peng-Jen Chen, Guillaume Wenzek, Da Ju, Sanjana Krishnan, Marc'Aurelio Ranzato, Francisco Guzmán, and Angela Fan. 2022. The Flores-101 evaluation benchmark for low-resource and multilingual machine translation. Transactions of the Association for Computational Linguistics, 10:522–538.

Katharina Hämmerl, Alina Fastowski, Jindřich Libovický, and Alexander Fraser. 2023. Exploring anisotropy and outliers in multilingual language models for cross-lingual semantic sentence similarity. In Findings of the Association for Computational Linguistics: ACL 2023, pages 7023–7037, Toronto, Canada. Association for Computational Linguistics.

Yixin Ji, Jikai Wang, Juntao Li, Hai Ye, and Min Zhang. 2023. Isotropic representation can improve zero-shot cross-lingual transfer on multilingual language models. In Findings of the Association for Computational Linguistics: EMNLP 2023, pages 8104–8118, Singapore. Association for Computational Linguistics.

Pratik Joshi, Sebastin Santy, Amar Budhiraja, Kalika Bali, and Monojit Choudhury. 2020. The state and fate of linguistic diversity and inclusion in the NLP world. In Proceedings of the 58th Annual Meeting of the Association for Computational Linguistics, pages 6282–6293, Online. Association for Computational Linguistics.

Olga Kovaleva, Saurabh Kulshreshtha, Anna Rogers, and Anna Rumshisky. 2021. BERT busters: Outlier dimensions that disrupt transformers. In Findings of the Association for Computational Linguistics: ACL-IJCNLP 2021, pages 3392–3405, Online. Association for Computational Linguistics.

Sneha Kudugunta, Isaac Rayburn Caswell, Biao Zhang, Xavier Garcia, Derrick Xin, Aditya Kusupati, Romi Stella, Ankur Bapna, and Orhan Firat. 2023. MADLAD-400: A multilingual and document-level large audited dataset. In Thirty-seventh Conference on Neural Information Processing Systems Datasets and Benchmarks Track.

AI @ Meta Llama Team. 2024. The llama 3 herd of models. Preprint, arXiv:2407.21783.

Marius Mosbach, Vagrant Gautam, Tomás Vergara Browne, Dietrich Klakow, and Mor Geva. 2024. From insights to actions: The impact of interpretability and analysis research on NLP. In Proceedings of the 2024 Conference on Empirical Methods in Natural Language Processing, pages 3078–3105, Miami, Florida, USA. Association for Computational Linguistics.

Akintunde Oladipo, Mofetoluwa Adeyemi, Orevaoghene Ahia, Abraham Toluwalase Owodunni, Odunayo Ogundepo, David Ifeoluwa Adelani, and Jimmy Lin. 2023. Better quality pre-training data and t5 models for African languages. In Proceedings of the 2023 Conference on Empirical Methods in Natural Language Processing, pages 158–168, Singapore. Association for Computational Linguistics.

Hadas Orgad, Fazl Barez, Tal Haklay, Isabelle Lee, Marius Mosbach, Anja Reusch, Naomi Saphra, Byron Wallace, Sarah Wiegreffe, Eric Wong, Ian Tenney, and Mor Geva. 2026. Interpretability can be actionable. Preprint, arXiv:2605.11161.

Alibaba Group Qwen Team. 2025. Qwen3 technical report. Preprint, arXiv:2505.09388.

Sara Rajaee and Mohammad Taher Pilehvar. 2021. How does fine-tuning affect the geometry of embedding space: A case study on isotropy. In Findings of the Association for Computational Linguistics: EMNLP 2021, pages 3042–3049, Punta Cana, Dominican Republic. Association for Computational Linguistics.

Sara Rajaee and Mohammad Taher Pilehvar. 2022. An isotropy analysis in the multilingual BERT embedding space. In Findings of the Association for Computational Linguistics: ACL 2022, pages 1309–1316, Dublin, Ireland. Association for Computational Linguistics.

William Rudman and Carsten Eickhoff. 2024. Stable anisotropic regularization. In The Twelfth International Conference on Learning Representations.

William Rudman, Nate Gillman, Taylor Rayne, and Carsten Eickhoff. 2022. IsoScore: Measuring the uniformity of embedding space utilization. In Findings of the Association for Computational Linguistics: ACL 2022, pages 3325–3339, Dublin, Ireland. Association for Computational Linguistics.

Chenghao Xiao, Yang Long, and Noura Al Moubayed. 2023. On isotropy, contextualization and learning dynamics of contrastive-based sentence representation learning. In Findings of the Association for Computational Linguistics: ACL 2023, pages 12266–12283, Toronto, Canada. Association for Computational Linguistics.

Hao Yu, Tianyi Xu, Michael A. Hedderich, Wassim Hamidouche, Syed Waqas Zamir, and David Ifeoluwa Adelani. 2026. Afriquellm: How data mixing and model architecture impact continued pre-training for african languages. Preprint, arXiv:2601.06395.

Haode Zhang, Haowen Liang, Yuwei Zhang, Liming Zhan, Xiaolei Lu, Albert Lam, and Xiao-Ming Wu. 2022. Fine-tuning pre-trained language models for few-shot intent detection: Supervised pre-training and isotropization. In Proceedings of the 2022 Conference of the North American Chapter of the Association for Computational Linguistics: Human Language Technologies, pages 532–542, Seattle, United States. Association for Computational Linguistics.

## A Vigezo vya juu

## A.1 CPT ya Kawaida

Tunarekebisha vigezo vya juu kwa CPT ya kawaida kulingana na lugha tatu za majaribio (Oromo, isiXhosa, isiZulu) kwa kutumia Llama 3.1 8B na Gemma 3 4B kama modeli wakilishi, tukichagua mipangilio ya mwisho kulingana na utendaji wa uthibitishaji wa AfriXNLI. Tunajaribu viwango viwili vya ujifunzaji, 1 × 10<sup>−5</sup> na 1 × 10<sup>−4</sup>. Kiwango cha juu kilifanya vibaya zaidi, kwa hivyo tunachukua 1 × 10<sup>−5</sup> na kupungua kwa cosine hadi 1 × 10<sup>−6</sup>. Tunafunza kwa epoki 1, 2, na 3 na kugundua kuwa utendaji unatulia baada ya epoki 1, kwa hivyo tunafunza modeli zote zinazofuata kwa epoki 1 pekee. Tunatumia urefu wa juu wa mfuatano wa vipashio msingi 512. Mipangilio hii inahamishwa bila kubadilika hadi CPT iliyodhibitiwa kijiometri.

## A.2 Udhibiti wa kijiometri

Kwa vidhibiti vyote viwili, tunarekebisha kwenye lugha tatu zilezile za majaribio, tukihamisha mipangilio ya CPT hapo juu. Tunachagua thamani za mwisho za vigezo vya juu kulingana na utendaji wa uthibitishaji wa AfriXNLI na kuzitumia kwa usawa kwa lugha na modeli nyingine zote.

CosReg. Tunarekebisha mgawo wa urekebishaji λ ∈ {−10, −1, 0.1, 1, 10}, ambapo thamani chanya huadhibu ufanano wa juu wa kosini (kuhimiza utengano) na thamani hasi hufanya kinyume. Tunapata kwamba λ = 1 hufanya vizuri zaidi, jambo linalopatana na matarajio yetu kwamba kuadhibu uharibifu wa uwakilishi kuna manufaa. Tunalinganisha pia kutumia CosReg kwenye tabaka la mwisho pekee, kwenye tabaka zote, na kwenye vikundi vidogo vya tabaka 3 na 5 za mwisho, na kupata kwamba kurekebisha tabaka nyingi zaidi hakuboreshi zaidi ya kutumia tabaka la mwisho pekee. Tunatumia λ = 1 inayotumika kwenye tabaka la mwisho kwa majaribio yote ya CosReg.

I-STAR. I-STAR inaleta vigezo kadhaa vya ziada vya juu, ambavyo tunavieleza kabla ya kufafanua utaratibu wetu wa urekebishaji.

Rudman na Eickhoff (2024) wanapendekeza I-STAR, kipengele cha urekebishaji kinachotegemea IsoScore⋆, ambacho ni kibadala kinachoweza kutofautishwa kihisabati cha IsoScore (Rudman et al., 2022). Kukadiria kovarianzi kutoka kundi moja kunakadiria chini IsoScore halisi ya nafasi ya uwakilishi, jambo ambalo I-STAR hushughulikia kupitia kusinyaa: kuingiliana kwa kovarianzi ya kundi na kovarianzi thabiti ya marejeleo. Kwa vipindi vya kawaida, tunakokotoa matriki ya kovarianzi ya marejeleo C<sub>0</sub> kutoka kwa sampuli ya vipachikaji vya vipashio msingi N kwenye tabaka l vilivyotolewa kutoka data zoezi ya WURA. Kwa kila hatua ya mafunzo, tunahesabu kovariansi ya kijarabati C juu ya kundi dogo lililochukuliwa kwa nasibu la M′ = 1,000 ya upachikaji wa vipashio msingi katika tabaka l, na kutengeneza makadirio ya kusinyaa:

p11-02.png

p11-01.png

Jedwali 4: Ukubwa wa korasi kwa CPT (hesabu za maneno zinategemea vipashio msingi vilivyotenganishwa kwa nafasi nyeupe katika maandishi ghafi).

ambapo ζ ∈ [0, 1] inadhibiti usawa kati ya makadirio ya bechi na ya jumla ya marejeleo. IsoScore⋆ inahesabiwa kutoka kwa Σ, ikitoa lengo la mafunzo:

p11-03.png

Ishara ya λ huamua mwelekeo wa uingiliaji: thamani chanya huhimiza isotropi zaidi, huku thamani hasi huhimiza anisotropi zaidi. Kama ilivyo kwa CosReg, urekebishaji unaweza kutumika kwa tabaka moja au kwa tabaka zote kwa wakati mmoja.

Katika majaribio yetu yote, tunatumia urekebishaji wa I-STAR kwa uwakilishi wa tabaka la mwisho. Kutumia I-STAR kwenye tabaka zote kunahitaji kukokotoa IsoScore⋆ katika kila tabaka kwa kila hatua ya mafunzo, jambo ambalo ni la polepole mno kwa kiwango cha majaribio yetu. Kuchagua tabaka la mwisho pia kunachochewa na uchambuzi wetu unaoonyesha kuwa athari kubwa zaidi ya uharibifu wa uwakilishi, kwa mujibu wa IsoScore, inapatikana katika tabaka la mwisho (Jedwali 1).

Tunarekebisha mgawo wa urekebishaji λ ∈ {−10, −1, 1, 10}, tukijaribu ishara zote mbili ili kutathmini kama kuhimiza au kukataza isotropi kunanufaisha zaidi. Pia tunarekebisha kigezo cha kusinyaa ζ ∈ {0.1, 0.2, 0.5, 0.8}, ambacho kinadhibiti kwa nguvu kiasi gani kovarianse ya kundi inarekebishwa kuelekea rejeleo la jumla. Mwishowe, tunarekebisha ukubwa wa sampuli ya rejeleo N ∈ {10,000, 50,000, 100,000, 250,000}, ambao huamua ni upachikaji wa vipashio msingi vingapi vinavyotumika kukokotoa kovarianse thabiti ya rejeleo C<sub>0</sub>.

p12-01.png

Kielelezo 3: Isotropi (IsoScore) ya uwakilishi katika tabaka za modeli, iliyokokotolewa kama ilivyobainishwa katika Sehemu ya 3.1.2 na kukokotwa wastani katika lugha ndani ya kila daraja la upatikanaji wa data.

Tunapata kuwa λ = 1, ζ = 0.2, na N = 250,000 hufanya vizuri zaidi na tunatumia thamani hizi katika modeli na lugha zote.

p13-01.png

Kielelezo 4: Uhusiano kati ya upatikanaji wa data ya mafunzo ya awali na wastani wa ufanano wa kosini wa jozi za uwakilishi wa tabaka la mwisho. Kila nukta inawakilisha lugha moja.

p13-02.png

Kielelezo 5: Uhusiano kati ya upatikanaji wa data za mafunzo ya awali na isotropi (IsoScore) ya uwakilishi wa tabaka la mwisho. Kila nukta inawakilisha lugha moja.

p14-01.png

Kielelezo 6: Je, CPT na urekebishaji wa kijiometri hubadilisha vipi ufanano wa kosini? Tunachora ufanano wa kosini wa kila tabaka, ukiwa wastani katika lugha zote 10 kutoka majaribio yetu ya CPT, tukilinganisha modeli za msingi na modeli za CPT za kawaida (ambazo huathiri ufanano wa kosini kwa kiasi kidogo tu), na modeli za CPT zilizorekebishwa kijiometri (CosReg inafanikiwa kupunguza ufanano wa kosini wa tabaka la mwisho, huku ikiacha tabaka nyingine bila kuathiriwa).

p14-02.png

Kielelezo 7: Je, CPT na urekebishaji wa kijiometri hubadilisha vipi isotropi? Tunachora IsoScore ya kila tabaka, ukiwa wastani katika lugha zote 10 kutoka majaribio yetu ya CPT, tukilinganisha modeli za msingi na modeli za CPT za kawaida (ambazo huathiri isotropi kwa kiasi kidogo tu), na modeli za CPT zilizorekebishwa kijiometri (I-STAR inafanikiwa kuongeza IsoScore ya tabaka la mwisho, huku ikiacha tabaka nyingine bila kuathiriwa).

p15-01.png

Jedwali 5: Utendaji wa AfriXNLI na AfriMMLU (%) katika lugha za CPT. Vibadala bora vimeandikwa kwa herufi nzito.

p16-01.png

Jedwali 6: Ufanisi wa moja kwa moja na wa mnyororo wa mawazo (%) wa AfriMGSM katika lugha za CPT. Vibadala bora vimeandikwa kwa herufi nzito.
