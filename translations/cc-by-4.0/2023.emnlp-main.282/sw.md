> Machine translation (sw) of "GradSim: Gradient-Based Language Grouping for Effective Multilingual Training" by Mingyang Wang, Heike Adel, Lukas Lange, Jannik Strötgen, Hinrich Schuetze, https://aclanthology.org/2023.emnlp-main.282/, licensed Creative Commons Attribution 4.0 International (https://creativecommons.org/licenses/by/4.0/). Translation by Ernst van Gassen (Arktos AI Lab), made with open models (fix-deepseek-v4-pro, glossary, madlad-7b, qwen3.6-27b, rescue-deepseek-v4-pro-bank); checked against the original by automated review, and sentences with errors were replaced by another open-model translation; not reviewed by a human; changes were made.

## GradSim: Upangaji Lugha kwa Kutegemea Gradienti kwa Mafunzo Bora ya Lugha Nyingi

Mingyang Wang, Heike Adel, Lukas Lange, Jannik Strötgen, Hinrich Schuetze

**Taasisi**  
Mingyang Wang1,2  
Heike Adel3  
Lukas Lange1  
Jannik Strötgen4  
Hinrich Schütze2  
1Bosch Center for Artificial Intelligence, Renningen, Germany  
2LMU Munich, Germany  
3Hochschule der Medien, Stuttgart, Germany  
4Karlsruhe University of Applied Sciences, Germany  


## Muhtasari

Lugha nyingi za dunia zinaleta changamoto za rasilimali chache kwa modeli za uchakataji wa lugha asilia. Kwa mafunzo ya lugha nyingi, maarifa yanaweza kushirikishwa baina ya lugha. Hata hivyo, si lugha zote zinazoathiriana vyema na ni swali la utafiti lililo wazi jinsi ya kuchagua seti inayofaa zaidi ya lugha kwa mafunzo ya lugha nyingi na kuepuka uingiliaji hasi miongoni mwa lugha ambazo sifa zake au usambazaji wa data haupatani. Katika makala hii, tunapendekeza GradSim, mbinu ya kupanga lugha kulingana na ufanano wa gradienti. Majaribio yetu kwenye seti tatu tofauti za data za kipimo cha lugha nyingi yanaonyesha kuwa inaleta mafanikio makubwa zaidi ya utendaji ikilinganishwa na vipimo vingine vya ufanano na inahusiana vyema zaidi na utendaji wa modeli kati ya lugha. Kwa matokeo, tunaweka matokeo bora mapya kwenye AfriSenti, seti ya data ya kipimo cha uchambuzi wa hisia kwenye lugha za Afrika zenye rasilimali chache. Katika uchambuzi wetu wa kina, tunafichua zaidi kwamba kando na vipengele vya kiisimu, mada za seti za data zina jukumu muhimu kwa upangaji lugha na kwamba tabaka za chini za modeli za Transformer husimba vipengele mahususi vya lugha wakati tabaka za juu hunasa taarifa mahususi za kazi.

## 1 Utangulizi

Utafiti mwingi wa uchakataji wa lugha asilia (NLP) leo bado unazingatia idadi ndogo ya lugha. Kupanua modeli za NLP kwa lugha zaidi kunaleta changamoto tofauti, miongoni mwa mengine, data chache (zilizo na maelezo) (Hedderich et al., 2021). Mafunzo ya lugha nyingi yanaweza kusaidia katika hali hizo kwa kushiriki maarifa kati ya lugha. Hata hivyo, kuongeza lugha mpya kwa seti ya mafunzo ya lugha nyingi huenda hakupelekei kuongezeka kwa ufanisi. Kwa hakika, lugha fulani zinaweza kuumiza utendaji kwenye kazi za mtiririko wa chini katika lugha lengwa mahususi (Adelani et al., 2022; Snæbjarnarson et al., 2023), kwa mfano, kutokana na kutohusiana na lugha lengwa.

p01-01.png

Kielelezo 1: Mpangilio wa mfano wa kuhamisha mafunzo na lugha za Afrika: Motisha ya kazi hii ni kwamba si familia ya lugha (inayoonyeshwa na rangi za nodi) wala umbali wa kitipolojia (inayoonyeshwa na umbali wa lugha kwenye grafu) ni vitabiri thabiti vya utendaji mzuri wakati wa kuchagua lugha chanzo kwa uhamishaji kati ya lugha. Alama nyekundu ya X: lugha chanzo inayoathiri utendaji vibaya. Alama ya kijani ya tiki: lugha chanzo inayoathiri utendaji vyema.

Kama suluhisho, kazi za awali zinachunguza vipimo tofauti vya ufanano wa lugha na kuchagua lugha zinazofanana na lugha lengwa pekee kwa seti ya mafunzo ya lugha nyingi (miongoni mwa mengine Tan et al., 2019; Lin et al., 2019; Pires et al., 2019; Oncevay et al., 2020; Shaffer, 2021; Snæbjarnarson et al., 2023). Hata hivyo, ni swali la utafiti lililo wazi kama ufanano wa lugha unatafsirika kuwa mafanikio ya utendaji ya modeli za lugha nyingi. Kwa mafunzo ya lugha nyingi, sifa nyingine zinaweza kuwa na umuhimu, kama vile mabadiliko ya mada katika data zoezi. Kwa hivyo, bado haijulikani jinsi ya kuchagua seti ya lugha inayopelekea mpangilio bora zaidi wa mafunzo ya lugha nyingi.

Katika makala hii, tunachunguza uboreshaji wa lugha nyingi wa modeli za lugha kwa seti mbalimbali za lugha za mafunzo. Hasa, tunaonyesha kuwa ufanano wa lugha unaotegemea isimu una uhusiano dhaifu tu na utendaji wa uhamishaji kati ya lugha. Kielelezo 1 kinaonyesha kisa cha sampuli ambapo si taarifa ya familia ya lugha (inayoonyeshwa kwa rangi za nodi) wala ufanano wa upachikaji wa lugha (unaoonyeshwa kwa ukaribu katika nafasi ya vekta) hausaidii kupata lugha zenye alama chanya ya uhamishaji kati ya lugha na lugha lengwa. Hivyo, taarifa za awali kuhusu lugha, kama vile familia zao za lugha au vipengele vya kitipolojia, pekee haitoshi kwa mafunzo bora ya lugha nyingi. Badala yake, vipimo vya ufanano vinavyokusanya taarifa za ziada kuhusu data na kazi zaidi ya ufanano wa kiisimu vinaweza kufikia utendaji bora. Wang et al. (2020), kwa mfano, wanaonyesha kuwa ufanano wa gradienti kati ya lugha unaopimwa kwenye njia ya uboreshaji unahusiana na ukaribu wa lugha na utendaji kati ya lugha.

Tunapata msukumo kutokana na uchunguzi huu. Hata hivyo, badala ya kuondoa gradienti zinazokinzana katika mchakato mzima wa mafunzo, tunapendekeza kutumia ufanano wa gradienti kuweka lugha katika vikundi kwa kutumia algoriti inayofanana na tawi-na-kikomo ambayo inaboresha alama ya jumla ya ufanano wa lugha zote. Mbinu hii ina faida zifuatazo: (i) Inaweza kutumika bila ujuzi wowote wa awali wa lugha au mada za seti za data zilizotolewa, (ii) inahusiana vyema na utendaji wa kazi za mkondo wa chini wa modeli ya lugha nyingi, (iii) inapata vikundi bora vya lugha kutoka mtazamo wa jumla, yaani, badala ya kuchagua lugha chanzo kwa kujitegemea (jambo ambalo linaweza kuunda vikundi vya lugha zinazoingiliana), tunaunda kila kikundi kwa kuzingatia kigezo kinachotathmini kikundi kwa ujumla.

Katika majaribio yetu, tunaonyesha utendaji bora wa mbinu yetu ya kuweka katika vikundi ikilinganishwa na mbinu mbalimbali za msingi kwenye seti tatu za data za lugha nyingi zenye kazi tofauti na kuweka matokeo bora mapya kwenye AfriSenti, seti ya data ya uchambuzi wa hisia katika lugha 12 za Afrika zenye rasilimali chache.

Zaidi ya hayo, tunachambua kwa kina modeli zetu kwa uchambuzi wa mada, uchambuzi unaozingatia uwiano na utafiti wa uondoaji vipengele, tukifichua maarifa muhimu, kwa mfano kwamba usambazaji wa mada wa data zoezi huathiri sana mafunzo ya lugha nyingi na kwamba tabaka za chini za modeli za Transformer husimba vipengele mahususi vya lugha huku tabaka za juu zikinasa taarifa mahususi za kazi. Hii inathibitisha matokeo kutoka kazi za awali (miongoni mwa mengine, Raganato na Tiedemann, 2018; Jawahar et al., 2019; Tenney et al., 2019; Kovaleva et al., 2019) kutoka mtazamo mwingine (unaozingatia uwiano).

Msingi wa msimbo wa GradSim unapatikana mtandaoni.

## 2 Kazi Zinazohusiana

Mafunzo ya lugha nyingi na ya kazi nyingi. Idadi inayoongezeka ya miradi ya utafiti inachunguza mafunzo ya lugha nyingi ili kufunika aina mbalimbali za lugha, ikiwa ni pamoja na lugha zenye rasilimali chache (Hu et al., 2020; Lange et al., 2020; Hedderich et al., 2021; FitzGerald et al., 2022). Katika muktadha wa uchambuzi wa hisia wa lugha zenye rasilimali chache, Wang et al. (2023) hivi karibuni wanatumia alama ya uhamishaji kati ya lugha kati ya jozi za lugha kuchagua lugha chanzo kwa mafunzo ya lugha nyingi. Mbinu yetu inatofautiana na kazi hizi kwa kuwa tunachunguza mwingiliano wa lugha kutoka kwa mtazamo wa uboreshaji wa jumla.

Kwa kuzingatia kila lugha kama kazi tofauti, mafunzo ya lugha nyingi yanaweza kuchukuliwa kama tatizo la ujifunzaji wa kazi nyingi (MTL) (Ruder, 2017). Msururu wa kazi zilizopo hutumia mbinu zenye msingi wa gradienti ili kuboresha ujifunzaji wa kazi nyingi (Chen et al., 2018; Sener and Koltun, 2018; Yu et al., 2020; Wang et al., 2020). Wanaonyesha kuwa ufanano hasi wa kosine kati ya gradienti husababisha uingiliaji hasi kwa uboreshaji wa MTL, na kuondoa gradienti zinazokinzana kunaweza kuboresha mienendo ya uboreshaji. Kazi yetu inafuata uchunguzi huu wa kina. Hata hivyo, tofauti na kazi yao, tunapendekeza kutumia gradienti za lugha nyingi kwa ajili ya kupanga lugha katika vikundi ili kuhakikisha kuwa gradienti zinalingana katika kila kundi la lugha.

Vipimo vya ufanano wa lugha. Ili kupanga lugha katika vikundi kwa ajili ya mafunzo ya lugha nyingi au kuhamisha mafunzo, kazi zinazohusiana zimependekeza njia tofauti za kukadiria ufanano kati ya lugha, kwa mfano, kutumia taksonomia ya familia ya lugha (Tan et al., 2019; Shaffer, 2021; Chronopoulou et al., 2023; Snæbjarnarson et al., 2023) au kuwakilisha lugha kama vekta zenye taarifa nyingi kulingana na vipengele vyao vya kitipolojia au vya kidhana (Littell et al., 2017; Lin et al., 2019; Oncevay et al., 2020; Liu et al., 2023).

Msururu mwingine wa kazi hupima ufanano wa lugha kulingana na upachikaji kutoka kwa modeli za lugha zilizofunzwa awali za lugha nyingi (mPLMs) (Raganato and Tiedemann, 2018; Lange et al., 2021b; Chang et al., 2022; Lin et al., 2023). Tan et al. (2019) na Shaffer (2021), kwa mfano, hufanya upangaji wa lugha katika vikundi kwa ajili ya utambuzi wa huluki zenye majina wa lugha nyingi na tafsiri ya mashine ya neva kulingana na upachikaji. Tofauti na tafiti hizi, tunapendekeza kutumia ufanano wa kosine wa gradienti kati ya lugha kama kipimo cha ufanano kwa ajili ya kupanga lugha katika vikundi. Kipimo hiki cha ufanano kinachotegemea modeli kinaonyesha jinsi kila lugha inavyoingiliana katika mchakato wa uboreshaji, bila hitaji la ujuzi wowote wa awali wa lugha hizo.

## 3 Mbinu

Katika sehemu hii, tunaelezea mbinu yetu iliyopendekezwa ya kupanga lugha katika vikundi na mafunzo ya jumla ya lugha nyingi ambamo tunatumia matokeo yake. Tambua kwamba ukadiriaji wa ufanano unaotegemea gradienti unategemea modeli pekee, hivyo, unaweza kutumika kwa mazingira mengine, k.m., matatizo ya vikoa vingi au kazi nyingi, pia.

## 3.1 Hatua ya I: Ufanano wa Gradienti

Kutokana na tofauti kubwa kati ya lugha, uboreshaji wa lugha nyingi mara nyingi unakumbwa na suala la gradienti zinazokinzana (Wang et al., 2020; Xu and Murray, 2022), yaani, gradienti za lugha tofauti zinaelekea pande tofauti. Kazi za awali zinaonyesha kwamba ufanano wa gradienti unahusiana na utendaji wa modeli (Chen et al., 2018; Sener and Koltun, 2018; Wang et al., 2020; Yu et al., 2020). Tukichochewa na uchunguzi huu, tunapendekeza kutumia ufanano wa gradienti kwa kupanga lugha katika makundi.

Kwa kuzingatia seti ya lugha L = {l<sub>1</sub>, l<sub>2</sub>, . . . , l<sub>N</sub> }, tunachunguza ufanano wa gradienti kati ya lugha kwa kufunza modeli ya lugha nyingi kwa pamoja kwenye lugha zote na kupima gradienti za lugha G = {g<sub>1</sub>, g<sub>2</sub>, . . . , g<sub>N</sub> } katika mchakato wa uboreshaji. Ili kupunguza gharama za kikokotozi, kwanza tunakokotoa wastani wa gradienti za lugha katika kiwango cha epoki na kuhesabu ufanano wa kosini wa gradienti kwa kila epoki kati ya lugha. Kisha tunakokotoa wastani wa ufanano wa gradienti katika epoki zote. Hatimaye, tunapata matriki ya ufanano wa gradienti S ∈ ℝ<sup>N×N</sup> kwa lugha N, ikiwa na s<sub>i,j</sub> = cos(g<sub>i</sub>, g<sub>j</sub>) = g<sub>i</sub>·g<sub>j</sub> / (|g<sub>i</sub>||g<sub>j</sub>|).

Kwa kuwa ni ghali sana kukokotoa ufanano wa gradienti kulingana na gradienti kuhusiana na vigezo vyote, tunachagua kutumia tu gradienti zinazotokana na safu ya uainishaji ya modeli. Uchambuzi wa gradienti za safu tofauti na tafiti za uondoaji vipengele unaweza kupatikana katika Sehemu za 5.2 na 5.3.

## 3.2 Hatua ya II: Upangaji wa Lugha katika Vikundi

Kulingana na matriki ya ufanano wa jozi S kutoka Hatua ya I, baadaye tunaamua upangaji bora katika idadi iliyoainishwa awali ya vikundi K.

Hasa, lengo letu ni kupata vikundi vya lugha K ambavyo (i) vinashughulikia lugha zote za seti ya lugha iliyotolewa L, na (ii) vinakuza alama ya jumla ya ufanano wa lugha zote, ambayo ni upunguzaji kutoka kwa tatizo la Set-Cover. Tunalitatua kwa kutumia algoriti inayofanana na tawi-na-kikomo kama ilivyo katika Standley et al. (2020) na Fifty et al. (2021). Algoriti inatathmini michanganyiko tofauti ya vikundi vya lugha K chini ya kikwazo kwamba kila lugha imejumuishwa katika angalau kikundi kimoja, lakini ikiwezekana vikundi vingi. Hatimaye tunachagua kundi la lugha ambalo linaongoza kwa alama ya juu zaidi ya ufanano wa jumla.

Kwa kuzingatia Γ = {γ<sub>1</sub>, . . . , γ<sub>K</sub>} kama matokeo ya upangaji yanayowezekana, tunafafanua alama ya ufanano wa jumla kwa Γ kama ∑<sup>N</sup><sub>i=1</sub> Sim(l<sub>i</sub>|Γ) ambapo Sim(l<sub>i</sub>|Γ) ni alama ya ufanano wa pamoja ya lugha l<sub>i</sub> katika kundi lake la lugha γ<sub>j</sub> ∈ Γ. Alama ya ufanano wa pamoja ya l<sub>i</sub> ∈ γ<sub>j</sub> inafafanuliwa kama wastani wa ufanano wote wa jozi kati ya l<sub>i</sub> na lugha nyingine katika γ<sub>j</sub>.

## 3.3 Hatua ya III : Mafunzo na Makisio

Kwa kuzingatia makundi ya lugha Γ kutoka Hatua ya II, tunafunza modeli moja ya lugha nyingi kwa kila kundi γ<sub>j</sub> ∈ Γ, kwa kutumia data zoezi kutoka kwa lugha husika. Kwa makisio, tunachagua modeli sahihi ya lugha nyingi kwa kila lugha lengwa na kuitumia kwenye data ya majaribio. Ikiwa lugha lengwa l<sub>i</sub> inaonekana katika zaidi ya kundi moja, tunachagua kundi lenye alama ya juu zaidi ya ufanano wa pamoja ya l<sub>i</sub> kwa makisio.

## 4 Majaribio

Katika sehemu hii, tunaelezea mipangilio yetu ya majaribio pamoja na matokeo yetu kwa kazi tatu.

## 4.1 Kazi na Seti za Data

Tunafanya majaribio na seti tatu zifuatazo za data zinazoshughulikia lugha tofauti pamoja na kazi za uainishaji wa maandishi na uwekaji lebo za mfuatano. (Takwimu za seti ya data zimetolewa katika Jedwali 8 na 9 katika Kiambatisho A.)

AfriSenti (Muhammad et al., 2023a,b): Seti hii ya data ya kazi shirikishi inatoa uwanja wa majaribio wenye changamoto kwa uchambuzi wa hisia: Lugha zote (lugha 12 za Afrika) na aina ya maandishi (Twitter) vinaleta changamoto kwa modeli za NLP. Ili kuchunguza matokeo ya mafunzo ya lugha nyingi, tunazingatia kazi ndogo ya lugha nyingi ya kazi shirikishi (Kazi Ndogo B), na tunaripoti alama za F1 zenye uzani wa jumla kwa kufuata Muhammad et al. (2023b).

WikiAnn (Pan et al., 2017): Seti hii ya data inatoa lebo zilizotolewa kiotomatiki kwa ajili ya utambuzi wa huluki zenye majina (NER). Kwa kufuata Shaffer (2021), tunachagua lugha 15 kwa majaribio yetu na kutumia F1 iliyokadiriwa kwa wastani-mikro kama kipimo cha tathmini.

p04-01.png

Kielelezo 2: Muhtasari wa mbinu yetu iliyopendekezwa ya GradSim kwa upangaji wa lugha. (Hatua ya I) Tunafundisha lugha zote katika modeli moja ya lugha nyingi ili kupima ufanano wa gradienti kati ya lugha. (Hatua ya II) Tunaamua vikundi K bora vya lugha kulingana na kipimo cha ufanano kutoka hatua ya kwanza. (Hatua ya III) Tunafundisha modeli moja ya lugha kwenye kila kikundi cha lugha na kuisambaza kwa makisio.

Universal Dependency (UD) treebank v1.2 (Nivre et al., 2016): Tunafanya majaribio ya uwekaji tagi wa aina za maneno (POS) kwa kutumia lebo 17 za Universal POS. Kwa kufuata kazi za awali (Yasunaga et al., 2018; Lange et al., 2021a), tunatumia lugha 27 kutoka seti ya data ikiwa na lugha 21 zenye rasilimali nyingi na lugha 6 zenye rasilimali chache na tunaripoti usahihi kwa tathmini.

## 4.2 Maelezo ya Mafunzo

Kwa majaribio yetu kwenye AfriSenti, tunatumia modeli kubwa ya AfroXLM-R iliyofunzwa awali (Alabi et al., 2022), modeli ya XLM-R iliyorekebishwa kwa lugha za Afrika, kama modeli yetu ya msingi. Ili kupima gradienti za lugha katika Hatua ya I, tunatumia 25% ya data zoezi katika AfriSenti na kuweka ukubwa wa kundi kuwa 8 kwa ufanisi wa kikokotozi. Kwa mafunzo ya lugha nyingi na makisio (Hatua ya III), tunatumia data zoezi zote na ukubwa wa kundi wa 32. Katika hatua zote mbili, tunaboresha modeli kwa kiwango cha ujifunzaji cha 1e-5 na kuweka urefu wa juu wa mfuatano kuwa 128. Tunaweka idadi ya vikundi vya lugha kuwa K = 4 ambayo ni sawa na idadi ya familia za lugha katika seti ya data. Zaidi ya hayo, tunatoa ulinganisho wa K tofauti katika Sehemu ya 5.3.

Kwa kazi ya NER, tunafuata usanidi wa mafunzo uliotumika katika Shaffer (2021) kwa ulinganisho wa haki. Hasa, tunatumia XLM-R kama modeli yetu ya msingi na kuifanyia uboreshaji kwa epoki 3. Tunaweka ukubwa wa kundi kuwa 20 kwa kiwango cha ujifunzaji cha 2e-5 na urefu wa juu wa mfuatano wa 300. Kwa kufuata Shaffer (2021), tunaweka idadi ya vikundi vya lugha kuwa K = 4.

Kwa kazi ya kuweka tagi za POS, tunatumia modeli ya XLM-R pia na kuweka epoki ya mafunzo kuwa 20. Tunatumia ukubwa wa kundi wa 8, kiwango cha ujifunzaji cha 2e-5 na urefu wa juu wa mfuatano wa 128. Hapa, tunabainisha K = 6 kwa upangaji wa lugha, kwani familia 6 za lugha zinashughulikiwa na lugha 27 tunazozichunguza.

Kwenye seti zote tatu za data, tunatumia kiboreshaji cha AdamW (Loshchilov na Hutter, 2017). Mafunzo yalifanywa kwenye GPU za Nvidia A100. Matokeo yote yaliyoripotiwa yanakokotolewa wastani kwa mbegu 5 za nasibu.

## 4.3 Misingi ya Ulinganisho

Mbali na modeli ya lugha moja (iliyofunzwa kwenye lugha lengwa pekee) na modeli ya lugha nyingi kabisa (iliyofunzwa kwenye lugha zote zilizopo), tunazingatia misingi ifuatayo ya upangaji wa lugha ambayo imewasilishwa na kazi za awali:

Familia ya lugha. Tunapanga lugha kulingana na taarifa zao za familia ya lugha na kufunza modeli moja ya lugha nyingi kwa kila familia ya lugha. Upangaji unaozingatia familia ya lugha pia unachunguzwa na, miongoni mwa wengine, Tan et al. (2019); Shaffer (2021); Chronopoulou et al. (2023); Snæbjarnarson et al. (2023).

Ufanano wa kitipolojia. Lugha zinaweza kuwakilishwa kwa vipengele vya kitipolojia, k.m., sintaksi, fonolojia au vipengele vya orodha. Kwa kutumia zana ya lang2vec na msingi wa maarifa wa URIEL (Littell et al., 2017), tunapata vekta za lugha na kutumia umbali wa jozi kati yake kama kipimo cha mfanano cha algoriti yetu. Hii ni sawa na Lin et al. (2019) na Oncevay et al. (2020).

Umbali wa upachikaji. Modeli za lugha zilizofunzwa awali za lugha nyingi (mPLMs) pia husimba taarifa mahususi za lugha (Raganato and Tiedemann, 2018; Chang et al., 2022). Tan et al. (2019) na Shaffer (2021) wanatumia upachikaji wa lugha unaotegemea mPLM ili kubaini mfanano wa lugha kwa ajili ya kupanga lugha katika vikundi. Kwa kufuata wazo hili, tunakokotoa upachikaji wa sentensi kwa kutumia kisimbaji kilichofunzwa awali kutoka kwa modeli yetu msingi na tunakokotoa wastani wa upachikaji wa sentensi za lugha ileile. Kisha, tunatumia umbali wa upachikaji kati ya lugha kama kipimo cha mfanano katika Hatua ya I (inayojulikana kama Umbali wa upachikaji (PLM)). Kama njia mbadala, tunazingatia pia upachikaji kutoka kwa modeli ya lugha iliyorekebishwa vizuri kwenye kazi (inayojulikana kama Umbali wa upachikaji (FT)).

p05-01.png

Jedwali la 1: Matokeo kwenye AfriSenti, seti ya data ya kigezo cha uchambuzi wa hisia kwenye lugha za Afrika zenye rasilimali chache. Herufi nzito zinaonyesha matokeo bora, mstari wa chini unaangazia matokeo ya pili bora kwa kila lugha na kwa wastani. * inaonyesha mipangilio yenye maboresho muhimu kitakwimu (p-value < 0.05) kwa kutumia GradSim ikilinganishwa na Embedding dis. (FT), mfumo wa pili bora kwa jumla.

p05-02.png

Jedwali la 2: Matokeo kwenye AfriSenti kwa kulinganisha na hali ya juu kabisa (Wang et al., 2023). Tunatumia mafunzo ya awali yanayobadilika kwa kazi (TAPT) na mbinu za mjumuisho juu ya GradSim kwa ulinganisho wa haki na hali ya juu kabisa.

Kikomo cha juu cha oracle. Kama kikomo cha juu, tunakusanya lugha kulingana na utendaji wa uhamishaji kati ya lugha baada ya uchambuzi. Utendaji wa uhamishaji kati ya lugha mara nyingi hutumika kwa uteuzi wa lugha chanzo kama ilivyo katika Adelani et al. (2022) na Wang et al. (2023). Tunachukulia hii kama kikomo cha juu cha oracle kwa kuwa ni kiashiria cha moja kwa moja cha jinsi maarifa yaliyojifunza kutoka lugha moja yanavyoathiri utendaji kwenye lugha nyingine. Kumbuka kuwa mbinu hii ni ghali kimahesabu kwani inahitaji majaribio ya uhamishaji N ×N kwa lugha N, wakati mbinu yetu inayotegemea gradienti inahitaji tu zoezi moja la mafunzo kwa kukusanya taarifa za gradienti.

## 4.4 Matokeo

Uainishaji wa maandishi. Jedwali 1 linaonyesha matokeo yetu ya majaribio kwenye seti ya data ya AfriSenti (kwa kila lugha na kwa wastani). Ingawa kwa lugha chache, kikundi kinachotegemea mbinu zetu za msingi hufanya vizuri zaidi (k.m., umbali wa upachikaji kwa am na pcm, au ufanano wa kitipolojia kwa sw), GradSim hufanya vizuri zaidi au kwa nafasi ya pili kwa lugha nyingi na, kwa sababu hiyo, vizuri zaidi kwa wastani. Matokeo yake ya wastani yanakaribia sana kikomo cha juu cha oracle, ambacho, tofauti na mbinu yetu, kinahitaji maarifa ya awali kuhusu utendaji wa uhamishaji kati ya lugha.

Pia tunalinganisha GradSim na mbinu ya kisasa zaidi kwenye AfriSenti (Wang et al., 2023), ambayo hutumia AfroXLM-R pamoja na mafunzo ya awali yanayobadilika kulingana na kazi (TAPT) (Gururangan et al., 2020) na hufanya kuhamisha mafunzo baada ya kuchagua lugha chanzo bora zaidi kulingana na alama zao za uhamishaji kati ya lugha. Kwa ulinganisho wa moja kwa moja, pia tunatumia TAPT na kutumia GradSim kuweka lugha katika vikundi kwa mafunzo ya lugha nyingi. Kama inavyoonyeshwa katika Jedwali 2, GradSim inaweka matokeo bora mapya kwenye AfriSenti. Ni bora kuliko mbinu ya awali ya Wang et al. (2023) ambayo inazingatia tu alama za uhamishaji wa jozi, ikipuuza mwingiliano unaowezekana wa lugha chanzo tofauti. Badala yake, GradSim huongeza ufanano wa jumla wa gradienti kutoka mtazamo wa jumla.

Uwekaji tagi wa mfuatano. Jedwali la 3 linatoa matokeo yetu kwa utambuzi wa huluki zenye majina wa lugha nyingi. Tunaripoti matokeo ya hali ya juu kabisa kutoka kwa Shaffer (2021) kama matokeo ya msingi. Mbinu yetu GradSim inazidi hali ya juu kabisa ya awali kwenye lugha nyingi zenye rasilimali nyingi na lugha zote zenye rasilimali chache, tena ikiongoza kwenye matokeo bora zaidi kwa jumla.

Matokeo yetu kwa uwekaji tagi wa POS yametolewa katika Jedwali la 4. GradSim inafanya vizuri zaidi kuliko mafunzo ya lugha nyingi na ya lugha moja bila kugawanya lugha, pamoja na kugawanya lugha kulingana na vipimo vingine. Inafanya vizuri zaidi kwa wastani kwenye lugha zenye rasilimali chache na vilevile kwa wastani kwenye lugha zote.

Kwa kuzingatia matokeo kwenye kazi za kuweka tagi za mfuatano, tunapata kwamba lugha zenye rasilimali chache hunufaika zaidi kutokana na upangaji wa lugha. Kwa lugha zenye rasilimali nyingi, vyanzo vya mafunzo ya ziada kutoka lugha zingine vina athari ndogo wakati data ya kutosha ya mafunzo ya lugha inapatikana. Inaangazia thamani ya ujifunzaji wa lugha nyingi kwa kutumia lugha zinazofaa ili kuongeza utendaji wa lugha zenye rasilimali chache, ikitoa mkakati muhimu wa kuendeleza utafiti wa baadaye wa NLP kwa lugha zenye rasilimali chache.

p06-01.png

Jedwali la 3: Matokeo kwenye WikiAnn, kipimo cha NER, katika F1 ndogo. Nambari za mbinu nne za msingi / za awali za hali ya juu zimechukuliwa kutoka Shaffer (2021) na kukokotwa wastani mdogo katika madarasa tofauti. * inaonyesha mipangilio yenye maboresho muhimu kitakwimu kwa kutumia GradSim ikilinganishwa na Embed. (awali), mfumo wa pili bora. Matokeo zaidi ya msingi yametolewa katika Jedwali la 10 katika Kiambatisho B kwa sababu za nafasi.

Majaribio ya umuhimu. Tunafanya majaribio ya umuhimu yanayotegemea upangaji upya kwa kufuata Dror et al. (2018) kwa kiwango cha umuhimu cha 0.05 kati ya GradSim na mfumo wa pili bora husika kwenye seti zote tatu za data. Katika Majedwali 1, 3 na 4, mipangilio yenye maboresho muhimu kitakwimu wakati wa kutumia GradSim imewekwa alama ya *. Matokeo yanaonyesha kwamba GradSim ni bora zaidi kwa kiasi kikubwa kuliko mfumo wa pili bora katika mipangilio 32 kati ya 37 ya lugha moja ambapo GradSim inashinda mfumo wa pili bora katika seti tatu za data. Aidha, utendaji wake wa wastani katika lugha zote ni bora kwa kiasi kikubwa kuliko mifumo mingine kwenye seti zote tatu za data.

## 5 Uchambuzi

Ili kuchambua tabia ya modeli, tunafanya uchambuzi ufuatao kwenye seti ya data ya AfriSenti: Uchambuzi wa kimaelezo wa data ili kuelewa vizuri zaidi tofauti zinazotokana na sifa bainifu za data (Sehemu ya 5.1), uchambuzi wa uwiano ili kueleza kwa nini baadhi ya mbinu za kupanga vikundi zinafanya kazi vizuri zaidi kuliko nyingine (Sehemu ya 5.2), na utafiti wa uondoaji vipengele ili kuchunguza athari za chaguzi zetu za usanifu (Sehemu ya 5.3).

p06-02.png

Jedwali 4: Matokeo kwenye seti ya data ya UD POS tagging katika usahihi. * inaonyesha mipangilio yenye maboresho muhimu kitakwimu kwa kutumia GradSim ikilinganishwa na Embed. (FT), mfumo wa pili bora. Matokeo zaidi ya msingi yametolewa katika Jedwali 11 katika Kiambatisho B.

## 5.1 Uchambuzi wa Mada

Ingawa uchambuzi wa data ni muhimu kwa maendeleo ya utafiti, ni changamoto kwa lugha za kigeni. Kwa hivyo, tunachagua mbinu nusu-otomatiki inayohusisha tafsiri ya mashine na ukaguzi wa mikono kwa uelewa bora wa data ya pembejeo ya modeli zetu: Kwa kila lugha, kwanza tunatoa maneno muhimu 50 muhimu zaidi kupitia mbinu ya term frequency-inverse document frequency (TF-IDF). Kisha, tunatumia API ya pygoogletranslate kutafsiri maneno muhimu kwenda Kiingereza na kuondoa maneno yaliyorudiwa na maneno ya kusitisha. Jedwali 6 linatoa matokeo ya mfano kwa lugha tatu za seti ya data ya AfriSenti. Seti kamili ya maneno muhimu kwa lugha zote imetolewa katika Kiambatisho D (tazama Jedwali 15).

p07-01.png

Jedwali 5: Matokeo ya uchanganuzi wetu wa uhusiano kwenye seti ya data ya AfriSenti.

p07-02.png

Jedwali 6: Maneno muhimu ya mfano kutoka tweets za AfriSenti za lugha tofauti (yamepunguzwa kuwa kikundi kidogo kwa sababu za nafasi, seti kamili imetolewa katika Kiambatisho D (Jedwali 15)).

Wakati maneno muhimu yaliyotolewa kwa Kiswahili (sw) na Kiamhara (am) yanahusu zaidi mada za kisiasa na kiutawala, k.m., kitaifa, waziri, elimu, serikali n.k., maneno muhimu ya Xitsonge (ts) yanahusiana zaidi na vipengele vya maisha ya kila siku. Utendaji wa modeli ya lugha nyingi unaonyesha kwamba kwa hakika Kiswahili na Kiamhara vinaweza kufunzwa kwa pamoja kwa ufanisi wakati Kiswahili na Xitsonga vinadhuriana, ingawa Kiswahili na Xitsonga ni vya familia moja ya lugha na Kiswahili na Kiamhara sio. Wakati wa kuangalia matokeo ya upangaji wa lugha, GradSim kwa hakika inaweka sw na am pamoja (tazama Jedwali 12 katika Kiambatisho D), hivyo, inaweza kunasa ufanano wao wa mada, wakati upangaji unaozingatia familia ya lugha ungeweka sw na ts katika kundi moja.

## 5.2 Uchanganuzi wa Uhusiano

Jedwali 5 linatoa matokeo ya uchanganuzi wetu wa uhusiano ambao tunafanya kwenye seti ya data ya AfriSenti. Hasa, tunakokotoa mgawo wa uwiano wa Pearson kati ya mbinu tofauti za kupanga (vipimo vya ufanano) tunazozichunguza na sifa tofauti, kama vile sifa mahususi za modeli (zinazopimwa kwa alama ya uhamishaji kati ya lugha), sifa mahususi za lugha (zinazopimwa kwa ufanano wa kitipolojia) na sifa mahususi za mada (zinazopimwa kwa umbali wa upachikaji wa neno kuu).

Kutokana na matokeo, tunaweza kufikia hitimisho kadhaa la kuvutia, yaani:

Alama ya uhamishaji haihusiani na taarifa za familia ya lugha na ina uhusiano dhaifu tu na vipimo vya ufanano vinavyotegemea upachikaji vinavyotumika mara nyingi katika kazi zinazohusiana. Kwa ufanano wa gradienti, tunaona viwango vya juu zaidi vya uwiano, jambo linalounga mkono pendekezo letu la kutumia kipimo hiki cha ufanano kwa upangaji wa lugha.

(ii) Kuna uwiano dhaifu kiasi kati ya alama ya uhamishaji kati ya lugha na ufanano wa kitipolojia, wakati familia ya lugha na vipimo vya ufanano vinavyotegemea upachikaji vinaonyesha uwiano wa juu na ufanano wa lugha wa kitipolojia. Hii inaonyesha kwamba vipimo hivi vya ufanano vinanasa taarifa za lugha zinazotegemea isimu vizuri, jambo ambalo, hata hivyo, halitafsiriwi kuwa utendaji bora wa uhamishaji. Sawa na kipimo cha oracle (alama ya uhamishaji), ufanano wa gradienti unaotegemea vigezo vya kiainishaji una uhusiano dhaifu tu na ufanano wa lugha wa kitipolojia.

(iii) Kwa kuzingatia maneno muhimu yaliyotolewa kwa uchambuzi wetu katika Sehemu ya 5.1, tunapata upachikaji wa maneno muhimu kutoka kwa kisimbaji cha modeli iliyofunzwa awali na kukokotoa wastani wake kwa kila lugha. Kisha tunalinganisha ufanano wa upachikaji wa lugha unaotegemea maneno muhimu na vipimo vyetu tofauti vya ufanano kwa kutumia uwiano wa Pearson. Tunapata kwamba zina uhusiano dhaifu tu na taarifa za familia ya lugha na hata zina uhusiano hasi dhaifu na umbali wa upachikaji. Hata hivyo, uwiano na alama ya uhamishaji mtambuka na ufanano wa gradienti tuliopendekeza ni mkubwa, ikionyesha kwamba ufanano wa gradienti unaweza kweli kunasa taarifa za mada za data.

(iv) Ingawa tabaka za juu zina uwiano wa juu na utendaji wa kazi, tabaka za chini zinaonyesha uwiano wa juu na umbali wa kitipolojia. Hii inaonyesha kwamba tabaka za chini husimba taarifa za jumla mahususi za lugha wakati tabaka za juu hunasa taarifa zinazohusiana na kazi.

## 5.3 Utafiti wa Uondoaji Vipengele

Gradienti kutoka tabaka tofauti. Jedwali 7 linaonyesha utafiti wa uondoaji vipengele wa modeli yetu. Uamuzi mkuu wa muundo wa mbinu yetu ni nafasi katika modeli ambapo tunachukua gradienti. Katika uchambuzi wetu, tunalinganisha utendaji wa modeli tunapotumia gradienti kutoka tabaka tofauti. Tunaona mwelekeo wazi kwamba tabaka za juu zinafaa zaidi kuliko tabaka za chini. Hasa, kuchukua gradienti moja kwa moja kutoka kwa tabaka za uainishaji husababisha matokeo bora zaidi.

p08-01.png

Kielelezo 3: Utafiti wa uondoaji vipengele wa idadi tofauti ya makundi kwenye AfriSenti: wastani wa F1 kuhusiana na idadi ya makundi.

Idadi ya makundi ya lugha. Kwa majaribio yetu, tunachagua idadi ya makundi ya lugha K iwe sawa na idadi ya familia za lugha zilizojumuishwa katika seti za data. Hata hivyo, K ni kigezo cha juu cha mbinu yetu. Kwa hiyo, tunachunguza utendaji kwa K ∈ {1. . . 8} katika Kielelezo 3. Kuchagua K = 2 kunaweza tayari kuboresha utendaji ikilinganishwa na mafunzo ya lugha nyingi pekee (K = 1). Hadi K = 4, utendaji unaendelea kuboreshwa na kisha unatulia kwa K kubwa zaidi.

p08-02.png

Jedwali 7: Utafiti wa uondoaji vipengele wa gradienti kutoka tabaka tofauti kwenye seti ya data ya AfriSenti.

## 6 Mjadala

Katika sehemu hii, tunatoa muhtasari wa matokeo yetu makuu.

Ufanano wa lugha hautoshi kuamua ufaafu wa uhamishaji. Wakati wa kushiriki maarifa kati ya lugha, taarifa kuhusu ufanano wa lugha unaozingatia isimu (k.m., kama lugha zinatoka katika familia ya lugha moja au jinsi lugha zinavyofanana kitipolojia) haitoshi kwa utendaji bora. Uchunguzi huu unalingana na matokeo ya Tan et al. (2019), Shaffer (2021) na Malkin et al. (2022) kwamba lugha kutoka familia moja bado zinaweza kuonyesha vipengele tofauti vya kiisimu na, hivyo, upangaji wa makundi kwa msingi wa familia ya lugha unaweza kuimarisha utendaji wa modeli kwa kiwango fulani tu. Zaidi ya hayo, tunagundua kwamba kuna vipengele vingine ambavyo vitaathiri utendaji wa modeli ya lugha nyingi na, kwa hiyo, vinahitaji kuzingatiwa, kama vile usambazaji wa mada wa data.

Njia inayotegemea gradienti haihitaji maarifa yoyote ya awali. Mbinu yetu iliyopendekezwa ya msingi wa gradienti kwa ajili ya kupanga lugha katika makundi ni mbinu safi ya msingi wa modeli, hivyo, haihitaji maarifa yoyote ya awali kuhusu lugha, kazi au data. Kwa sababu hiyo, inaweza kutumika kwa mafanikio, hata wakati usambazaji wa data (k.m., usambazaji wa mada) haujulikani (k.m., kwa sababu tunashughulika na lugha za kigeni). Ingawa kazi yetu ya sasa inawasilisha tu matokeo ya upangaji wa lugha katika makundi kwa modeli za lugha nyingi, mbinu yenyewe ni ya jumla zaidi na inaweza kutumika kwa mipangilio mingine pia, kama vile ujifunzaji wa kazi nyingi au mipangilio ya vikoa vingi.

Tabaka za chini hufyonza lugha, tabaka za juu habari za kazi. Tukiongezea kazi za awali za kuchambua modeli za lugha zilizofunzwa awali za msingi wa transformer (Raganato na Tiedemann, 2018; Jawahar et al., 2019; Tenney et al., 2019), uchambuzi wetu wa uwiano unaonyesha kwamba ufanano wa gradienti kati ya lugha kutoka tabaka za chini unahusiana zaidi na umbali mahususi wa lugha, yaani, tabaka za chini zinaonekana kusimba habari mahususi za lugha, wakati ufanano wa gradienti kutoka tabaka za juu unahusiana zaidi na utendaji mahususi wa kazi, yaani, tabaka za juu zina mwelekeo wa kunasa habari mahususi za kazi.

## 7 Hitimisho

Katika makala hii, tulishughulikia tatizo lenye changamoto la kupanga lugha kwa ajili ya mafunzo bora ya lugha nyingi. Tulipendekeza mbinu ya kupanga inayotegemea gradienti na tukaonyesha katika majaribio yetu kwamba ina uhusiano bora na utendaji wa uhamishaji kati ya lugha kuliko upangaji unaotegemea familia ya lugha au upangaji unaotegemea upachikaji wa lugha. Katika uchambuzi wetu, tulitambua tofauti za usambazaji wa mada kama changamoto moja inayoweza kushughulikiwa kwa ufanisi na mbinu yetu. Zaidi ya hayo, uchambuzi wetu wa uhusiano ulithibitisha matokeo kutoka kazi za awali kwamba tabaka za chini za modeli zilizofunzwa awali zenye msingi wa transformer zinaonekana kusimba vipengele mahususi vya lugha, wakati tabaka za juu hunasa taarifa mahususi za kazi. Mbinu yetu inaonyesha utendaji bora ikilinganishwa na aina mbalimbali za mbinu za msingi za kupanga lugha kwenye seti tatu tofauti za data na, hasa, inaweka matokeo bora mapya kwenye seti ya data ya kigezo ya uchambuzi wa hisia ya lugha nyingi inayojumuisha lugha za Afrika zenye rasilimali chache.

## Mapungufu

Kikomo kimoja cha kazi yetu ni wigo wa tathmini. Ingawa tulifanya majaribio kwenye kazi tatu tofauti za uainishaji wa maandishi na utambulishaji wa mfuatano, GradSim kwa ujumla inatumika kwa anuwai ya kazi na hivyo inaweza kutathminiwa kwenye kazi zaidi.

Mbali na hayo, majaribio yetu kwa sasa yanalenga mipangilio na seti za data za lugha nyingi. Majaribio ya mipangilio ya vikoa vingi na kazi nyingi yako nje ya wigo wa kazi hii, hata hivyo, ni mwelekeo wa kuvutia kwa kazi ya siku zijazo.

Hatimaye, ikilinganishwa na idadi kubwa ya lugha duniani, seti ya lugha katika kazi yetu bado ni finyu na, hivyo basi, matokeo yetu huenda yasiwe kiwakilishi kwa lugha zote za dunia.

Hata hivyo, tulichagua seti za data kwa ajili ya majaribio yetu kwa lengo la kufunika aina pana ya lugha, ikiwa ni pamoja na lugha za Afrika ambazo kwa kawaida hazijachunguzwa sana katika utafiti wa NLP.

## Taarifa ya Maadili

Kazi yetu inazingatia mipangilio ya lugha nyingi na yenye rasilimali chache. Kwa mfano, tunachunguza modeli zetu kwenye lugha za Afrika ambazo kwa kawaida hazijawakilishwa vya kutosha na hazijachunguzwa sana katika utafiti wa NLP. Kuzijumuisha katika utafiti wa NLP ni muhimu kwa mtazamo wa kimaadili.

## Maelezo

1 Kumbuka kuwa mbinu yetu iliyopendekezwa ni ya jumla na inaweza pia kutumika kwa mafunzo ya awali ya lugha nyingi.

2 https://github.com/boschresearch/gradsim

3 Vinginevyo, kisuluhishi cha programu ya nambari kamili ya jozi (BIP) kinaweza kutumika kama ilivyo katika Zamir et al. (2018).

4 Majaribio yote yalifanywa kwenye kundi la GPU lisiloongeza kaboni.

5 https://github.com/Saravananslb/py-googletranslation

6 Isipokuwa kwa WikiAnn, ambapo tuliweka K kuwa sawa na idadi iliyotumika katika kazi za awali (Shaffer, 2021) ili kufanya ulinganifu wa haki.

## Marejeo

David Adelani, Graham Neubig, Sebastian Ruder, Shruti Rijhwani, Michael Beukman, Chester Palen-Michel, Constantine Lignos, Jesujoba Alabi, Shamsuddeen Muhammad, Peter Nabende, Cheikh M. Bamba Dione, Andiswa Bukula, Rooweither Mabuya, Bonaventure F. P. Dossou, Blessing Sibanda, Happy Buzaaba, Jonathan Mukiibi, Godson Kalipe, Derguene Mbaye, Amelia Taylor, Fatoumata Kabore, Chris Chinenye Emezue, Anuoluwapo Aremu, Perez Ogayo, Catherine Gitau, Edwin Munkoh-Buabeng, Victoire Memdjokam Koagne, Allahsera Auguste Tapo, Tebogo Macucwa, Vukosi Marivate, Mboning Tchiaze Elvis, Tajuddeen Gwadabe, Tosin Adewumi, Orevaoghene Ahia, Joyce Nakatumba-Nabende, Neo Lerato Mokono, Ignatius Ezeani, Chiamaka Chukwuneke, Mofetoluwa Oluwaseun Adeyemi, Gilles Quentin Hacheme, Idris Abdulmumin, Odunayo Ogundepo, Oreen Yousuf, Tatiana Moteu, and Dietrich Klakow. 2022. MasakhaNER 2.0: Africa-centric transfer learning for named entity recognition. In Proceedings of the 2022 Conference on Empirical Methods in Natural Language Processing, pages 4488–4508, Abu Dhabi, United Arab Emirates. Association for Computational Linguistics.

Jesujoba O. Alabi, David Ifeoluwa Adelani, Marius Mosbach, and Dietrich Klakow. 2022. Adapting pretrained language models to African languages via multilingual adaptive fine-tuning. In Proceedings of the 29th International Conference on Computational Linguistics, pages 4336–4349, Gyeongju, Republic of Korea. International Committee on Computational Linguistics.

Tyler Chang, Zhuowen Tu, and Benjamin Bergen. 2022. The geometry of multilingual language model representations. In Proceedings of the 2022 Conference on Empirical Methods in Natural Language Processing, pages 119–136, Abu Dhabi, United Arab Emirates. Association for Computational Linguistics.

Zhao Chen, Vijay Badrinarayanan, Chen-Yu Lee, and Andrew Rabinovich. 2018. Gradnorm: Gradient normalization for adaptive loss balancing in deep multitask networks. In International conference on machine learning, pages 794–803. PMLR.

Alexandra Chronopoulou, Dario Stojanovski, and Alexander Fraser. 2023. Language-family adapters for low-resource multilingual neural machine translation. In Proceedings of the The Sixth Workshop on Technologies for Machine Translation of Low-Resource Languages (LoResMT 2023), pages 59–72, Dubrovnik, Croatia. Association for Computational Linguistics.

Rotem Dror, Gili Baumer, Segev Shlomov, and Roi Reichart. 2018. The hitchhiker's guide to testing statistical significance in natural language processing. In Proceedings of the 56th Annual Meeting of the Association for Computational Linguistics (Volume 1: Long Papers), pages 1383–1392, Melbourne, Australia. Association for Computational Linguistics.

Chris Fifty, Ehsan Amid, Zhe Zhao, Tianhe Yu, Rohan Anil, and Chelsea Finn. 2021. Efficiently identifying task groupings for multi-task learning. Advances in Neural Information Processing Systems, 34:27503–27516.

Jack FitzGerald, Christopher Hench, Charith Peris, Scott Mackie, Kay Rottmann, Ana Sanchez, Aaron Nash, Liam Urbach, Vishesh Kakarala, Richa Singh, Swetha Ranganath, Laurie Crist, Misha Britan, Wouter Leeuwis, Gokhan Tur, and Prem Natarajan. 2022. Massive: A 1m-example multilingual natural language understanding dataset with 51 typologically-diverse languages.

Suchin Gururangan, Ana Marasović, Swabha Swayamdipta, Kyle Lo, Iz Beltagy, Doug Downey, and Noah A. Smith. 2020. Don't stop pretraining: Adapt language models to domains and tasks. In Proceedings of the 58th Annual Meeting of the Association for Computational Linguistics, pages 8342–8360, Online. Association for Computational Linguistics.

Michael A. Hedderich, Lukas Lange, Heike Adel, Jannik Strötgen, and Dietrich Klakow. 2021. A survey on recent approaches for natural language processing in low-resource scenarios. In Proceedings of the 2021 Conference of the North American Chapter of the Association for Computational Linguistics: Human Language Technologies, pages 2545–2568, Online. Association for Computational Linguistics.

Junjie Hu, Sebastian Ruder, Aditya Siddhant, Graham Neubig, Orhan Firat, and Melvin Johnson. 2020. Xtreme: A massively multilingual multi-task benchmark for evaluating cross-lingual generalization.

Ganesh Jawahar, Benoît Sagot, and Djamé Seddah. 2019. What does BERT learn about the structure of language? In Proceedings of the 57th Annual Meeting of the Association for Computational Linguistics, pages 3651–3657, Florence, Italy. Association for Computational Linguistics.

Olga Kovaleva, Alexey Romanov, Anna Rogers, and Anna Rumshisky. 2019. Revealing the dark secrets of BERT. In Proceedings of the 2019 Conference on Empirical Methods in Natural Language Processing and the 9th International Joint Conference on Natural Language Processing (EMNLP-IJCNLP), pages 4365–4374, Hong Kong, China. Association for Computational Linguistics.

Lukas Lange, Heike Adel, Jannik Strötgen, and Dietrich Klakow. 2021a. FAME: Feature-based adversarial meta-embeddings for robust input representations. In Proceedings of the 2021 Conference on Empirical Methods in Natural Language Processing, pages 8382–8395, Online and Punta Cana, Dominican Republic. Association for Computational Linguistics.

Lukas Lange, Anastasiia Iurshina, Heike Adel, and Jannik Strötgen. 2020. Adversarial alignment of multilingual models for extracting temporal expressions from text. In Proceedings of the 5th Workshop on Representation Learning for NLP, pages 103–109, Online. Association for Computational Linguistics.

Lukas Lange, Jannik Strötgen, Heike Adel, and Dietrich Klakow. 2021b. To share or not to share: Predicting sets of sources for model transfer learning. In Proceedings of the 2021 Conference on Empirical Methods in Natural Language Processing, pages 8744–8753, Online and Punta Cana, Dominican Republic. Association for Computational Linguistics.

Peiqin Lin, Chengzhi Hu, Zheyu Zhang, André F. T. Martins, and Hinrich Schütze. 2023. mplm-sim: Unveiling better cross-lingual similarity and transfer in multilingual pretrained language models.

Yu-Hsiang Lin, Chian-Yu Chen, Jean Lee, Zirui Li, Yuyan Zhang, Mengzhou Xia, Shruti Rijhwani, Junxian He, Zhisong Zhang, Xuezhe Ma, Antonios Anastasopoulos, Patrick Littell, and Graham Neubig. 2019. Choosing transfer languages for cross-lingual learning. In Proceedings of the 57th Annual Meeting of the Association for Computational Linguistics, pages 3125–3135, Florence, Italy. Association for Computational Linguistics.

Patrick Littell, David R. Mortensen, Ke Lin, Katherine Kairis, Carlisle Turner, and Lori Levin. 2017. URIEL and lang2vec: Representing languages as typological, geographical, and phylogenetic vectors. In Proceedings of the 15th Conference of the European Chapter of the Association for Computational Linguistics: Volume 2, Short Papers, pages 8–14, Valencia, Spain. Association for Computational Linguistics.

Yihong Liu, Haotian Ye, Leonie Weissweiler, Philipp Wicke, Renhao Pei, Robert Zangenfeind, and Hinrich Schütze. 2023. A crosslingual investigation of conceptualization in 1335 languages.

Ilya Loshchilov and Frank Hutter. 2017. Decoupled weight decay regularization. arXiv preprint arXiv:1711.05101.

Dan Malkin, Tomasz Limisiewicz, and Gabriel Stanovsky. 2022. A balanced data approach for evaluating cross-lingual transfer: Mapping the linguistic blood bank. In Proceedings of the 2022 Conference of the North American Chapter of the Association for Computational Linguistics: Human Language Technologies, pages 4903–4915, Seattle, United States. Association for Computational Linguistics.

Shamsuddeen Hassan Muhammad, Idris Abdulmumin, Abinew Ali Ayele, Nedjma Ousidhoum, David Ifeoluwa Adelani, Seid Muhie Yimam, Ibrahim Sa'id Ahmad, Meriem Beloucif, Saif Mohammad, Sebastian Ruder, Oumaima Hourrane, Pavel Brazdil, Felermino Dário Mário António Ali, Davis Davis, Salomey Osei, Bello Shehu Bello, Falalu Ibrahim, Tajuddeen Gwadabe, Samuel Rutunda, Tadesse Belay, Wendimu Baye Messelle, Hailu Beshada Balcha, Sisay Adugna Chala, Hagos Tesfahun Gebremichael, Bernard Opoku, and Steven Arthur. 2023a. AfriSenti: A Twitter Sentiment Analysis Benchmark for African Languages.

Shamsuddeen Hassan Muhammad, Idris Abdulmumin, Seid Muhie Yimam, David Ifeoluwa Adelani, Ibrahim Sa'id Ahmad, Nedjma Ousidhoum, Abinew Ali Ayele, Saif M. Mohammad, Meriem Beloucif, and Sebastian Ruder. 2023b. SemEval-2023 Task 12: Sentiment Analysis for African Languages (AfriSenti-SemEval). In Proceedings of the 17th International Workshop on Semantic Evaluation (SemEval-2023). Association for Computational Linguistics.

Joakim Nivre, Marie-Catherine de Marneffe, Filip Ginter, Yoav Goldberg, Jan Hajič, Christopher D. Manning, Ryan McDonald, Slav Petrov, Sampo Pyysalo, Natalia Silveira, Reut Tsarfaty, and Daniel Zeman. 2016. Universal Dependencies v1: A multilingual treebank collection. In Proceedings of the Tenth International Conference on Language Resources and Evaluation (LREC'16), pages 1659–1666, Portorož, Slovenia. European Language Resources Association (ELRA).

Arturo Oncevay, Barry Haddow, and Alexandra Birch. 2020. Bridging linguistic typology and multilingual machine translation with multi-view language representations. In Proceedings of the 2020 Conference on Empirical Methods in Natural Language Processing (EMNLP), pages 2391–2406, Online. Association for Computational Linguistics.

Xiaoman Pan, Boliang Zhang, Jonathan May, Joel Nothman, Kevin Knight, and Heng Ji. 2017. Cross-lingual name tagging and linking for 282 languages. In Proceedings of the 55th Annual Meeting of the Association for Computational Linguistics (Volume 1: Long Papers), pages 1946–1958, Vancouver, Canada. Association for Computational Linguistics.

Telmo Pires, Eva Schlinger, and Dan Garrette. 2019. How multilingual is multilingual BERT? In Proceedings of the 57th Annual Meeting of the Association for Computational Linguistics, pages 4996–5001, Florence, Italy. Association for Computational Linguistics.

Alessandro Raganato and Jörg Tiedemann. 2018. An analysis of encoder representations in transformer-based machine translation. In Proceedings of the 2018 EMNLP Workshop BlackboxNLP: Analyzing and Interpreting Neural Networks for NLP, pages 287–297, Brussels, Belgium. Association for Computational Linguistics.

Sebastian Ruder. 2017. An overview of multi-task learning in deep neural networks. arXiv preprint arXiv:1706.05098.

Ozan Sener and Vladlen Koltun. 2018. Multi-task learning as multi-objective optimization. Advances in neural information processing systems, 31.

Kyle Shaffer. 2021. Language clustering for multilingual named entity recognition. In Findings of the Association for Computational Linguistics: EMNLP 2021, pages 40–45, Punta Cana, Dominican Republic. Association for Computational Linguistics.

Vésteinn Snæbjarnarson, Annika Simonsen, Goran Glavaš, and Ivan Vulić. 2023. Transfer to a low-resource language via close relatives: The case study on Faroese. In Proceedings of the 24th Nordic Conference on Computational Linguistics (NoDaLiDa), pages 728–737, Tórshavn, Faroe Islands. University of Tartu Library.

Trevor Standley, Amir Zamir, Dawn Chen, Leonidas Guibas, Jitendra Malik, and Silvio Savarese. 2020. Which tasks should be learned together in multi-task learning? In International Conference on Machine Learning, pages 9120–9132. PMLR.

Xu Tan, Jiale Chen, Di He, Yingce Xia, Tao Qin, and Tie-Yan Liu. 2019. Multilingual neural machine translation with language clustering. In Proceedings of the 2019 Conference on Empirical Methods in Natural Language Processing and the 9th International Joint Conference on Natural Language Processing (EMNLP-IJCNLP), pages 963–973, Hong Kong, China. Association for Computational Linguistics.

Ian Tenney, Dipanjan Das, and Ellie Pavlick. 2019. BERT rediscovers the classical NLP pipeline. In Proceedings of the 57th Annual Meeting of the Association for Computational Linguistics, pages 4593–4601, Florence, Italy. Association for Computational Linguistics.

Mingyang Wang, Heike Adel, Lukas Lange, Jannik Strötgen, and Hinrich Schütze. 2023. Nlnde at semeval-2023 task 12: Adaptive pretraining and source language selection for low-resource multilingual sentiment analysis. arXiv preprint arXiv:2305.00090.

Zirui Wang, Yulia Tsvetkov, Orhan Firat, and Yuan Cao. 2020. Gradient vaccine: Investigating and improving multi-task optimization in massively multilingual models. arXiv preprint arXiv:2010.05874.

Haoran Xu and Kenton Murray. 2022. Por qué não utiliser alla språk? mixed training with gradient optimization in few-shot cross-lingual transfer. In Findings of the Association for Computational Linguistics: NAACL 2022, pages 2043–2059, Seattle, United States. Association for Computational Linguistics.

Michihiro Yasunaga, Jungo Kasai, and Dragomir Radev. 2018. Robust multilingual part-of-speech tagging via adversarial training. In Proceedings of the 2018 Conference of the North American Chapter of the Association for Computational Linguistics: Human Language Technologies, Volume 1 (Long Papers), pages 976–986, New Orleans, Louisiana. Association for Computational Linguistics.

Tianhe Yu, Saurabh Kumar, Abhishek Gupta, Sergey Levine, Karol Hausman, and Chelsea Finn. 2020. Gradient surgery for multi-task learning. Advances in Neural Information Processing Systems, 33:5824–5836.

Amir R Zamir, Alexander Sax, William Shen, Leonidas J Guibas, Jitendra Malik, and Silvio Savarese. 2018. Taskonomy: Disentangling task transfer learning. In Proceedings of the IEEE conference on computer vision and pattern recognition, pages 3712–3722.

## A Taarifa za Seti ya Data

Jedwali 8 linatoa takwimu za AfriSenti, seti ya data ya kipimo tuliyochagua kwa majaribio yetu ya uainishaji wa maandishi. Jedwali 9 linatoa taarifa za lugha kwa seti za data za WikiAnn na Universal Dependencies. Tulichagua lugha 15 kutoka WikiAnn kwa NER kufuatia kazi ya awali (Shaffer, 2021) na lugha 27 kwa uwekaji tagi wa POS kufuatia Yasunaga et al. (2018); Lange et al. (2021a).

p13-01.png

Jedwali 8: Taarifa za lugha na takwimu za seti ya data za AfriSenti. Lugha 12 za Afrika kutoka familia 4 za lugha zimejumuishwa katika utafiti wetu.

## B Matokeo ya Ziada ya Majaribio ya Msingi

Hapa tunatoa matokeo ya majaribio kwenye seti ya data ya uwekaji tagi ya WikiAnn na UD POS kwa mbinu za kupanga vikundi kulingana na alama ya uhamishaji kati ya lugha, ufanano wa lugha wa kitipolojia na umbali wa upachikaji wa lugha.

Tukilinganisha GradSim na mbinu nyingine za msingi katika Jedwali 10 na 11, tunaweza kufikia hitimisho sawa na katika Sehemu ya 4.4: Kwanza, GradSim inafikia utendaji bora wa wastani na inafanya vizuri hasa katika lugha zenye rasilimali chache, ikifunua umuhimu wa ujifunzaji wa lugha nyingi kwa seti sahihi za lugha chanzo kwa lugha zenye rasilimali chache. Zaidi ya hayo, GradSim inakaribia sana kikomo cha juu cha oracle bila ujuzi wowote wa awali kuhusu utendaji wa uhamishaji kati ya lugha.

## C Matokeo ya Upangaji wa Lugha

Katika sehemu hii, tunatoa maelezo zaidi katika Jedwali 12, 13 na 14 ya matokeo yetu ya upangaji wa lugha na vikundi bora vya lugha kulingana na vipimo tofauti vya ufanano kwenye seti tatu za data.

p13-02.png

p13-03.png

Jedwali 9: Taarifa za lugha za seti za data za WikiAnn na Universal Dependencies kwa kazi za NER na uwekaji tagi wa POS, mtawalia.

## D Matokeo ya uchimbaji wa maneno muhimu

Katika Jedwali 15, tunatoa seti kamili ya maneno muhimu yaliyotolewa kutoka seti ya data ya AfriSenti ya lugha 12 za Afrika.

p14-01.png

Jedwali la 10: Matokeo ya ziada ya majaribio kwenye seti ya data ya WikiAnn. Tunalinganisha utendaji wa upangaji kulingana na vipimo tofauti vya ufanano wa lugha. Tuna matokeo sawa ya upangaji wa lugha kwa Umbali wa upachikaji (PLM) na Umbali wa upachikaji (FT) (Angalia Jedwali la 13) na tunayaunganisha katika safu wima moja.

p14-02.png

Jedwali la 11: Matokeo ya ziada ya majaribio kwenye seti ya data ya uwekaji tagi wa POS ya UD.

p15-01.png

Jedwali la 12: Matokeo ya upangaji wa lugha kwenye seti ya data ya AfriSenti. Lugha zisizo na herufi nzito ni lugha za chanzo pekee katika kundi, yaani, zinashiriki tu katika mafunzo ya lugha nyingi lakini zinatathminiwa katika kundi lingine la lugha wakati wa makisio (maelezo angalia Sehemu ya 3.2).

p15-02.png

Jedwali la 13: Matokeo ya upangaji wa lugha kwenye seti ya data ya WikiAnn. Lugha 15 tunazozichunguza zinahusisha familia 6 za lugha, huku tukitumia K = 4 idadi ya makundi kwa jaribio letu kufuatia kazi ya awali ya Shaffer (2021) kwa ulinganifu wa haki.

p15-03.png

Jedwali la 14: Matokeo ya upangaji wa lugha kwenye seti ya data ya uwekaji tagi wa POS ya Universal Dependency.

p16-01.png

Jedwali la 15: Matokeo ya uchimbaji wa maneno muhimu.
