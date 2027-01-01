> Machine translation (sw) of "COVID-19 Vaccine Misinformation in Middle Income Countries" by Jongin Kim, Byeo Rhee Bak, Aditya Agrawal, Jiaxi Wu, Veronika Wirtz, Traci Hong, Derry Wijaya, https://aclanthology.org/2023.emnlp-main.237/, licensed Creative Commons Attribution 4.0 International (https://creativecommons.org/licenses/by/4.0/). Translation by Ernst van Gassen (Arktos AI Lab), made with open models (fix-deepseek-v4-pro, fix-qwen3.6-27b, glossary, madlad-7b, opus-mt, qwen3.6-27b, rescue-deepseek-v4-pro-bank); checked against the original by automated review, and sentences with errors were replaced by another open-model translation; not reviewed by a human; changes were made.

## Habari Potofu za Chanjo ya COVID-19 katika Nchi za Kipato cha Kati

Jongin Kim, Byeo Rhee Bak, Aditya Agrawal, Jiaxi Wu, Veronika Wirtz, Traci Hong, Derry Wijaya

**Taasisi**  
Jongin Kim1, Byeo Rhee Bak2, Aditya Agrawal1, Jiaxi Wu3,  
Veronika J. Wirtz4,5, Traci Hong3,5, Derry Wijaya1,6  
1Dept. of Computer Science, Boston University  
2Dept. of Economics, Boston University  
3College of Communication, Boston University  
4School of Public Health, Boston University  
5Center for Emerging Infectious Diseases Policy & Research, Boston University  
6Monash University Indonesia  


## Muhtasari

Makala haya yanatanguliza seti ya data ya lugha nyingi ya habari potofu za chanjo ya COVID-19, inayojumuisha twiti zilizofafanuliwa kutoka nchi tatu za kipato cha kati: Brazil, Indonesia, na Nigeria. Seti ya data iliyoratibiwa kitaalamu inajumuisha ufafanuzi wa twiti 5,952, ikitathmini uhusika wake kwa chanjo za COVID-19, uwepo wa habari potofu, na mada za habari potofu. Ili kukabiliana na changamoto zinazoletwa na umaalumu wa kikoa, mazingira ya rasilimali chache, na ukosefu wa uwiano wa data, tunatumia mbinu mbili za kuunda modeli za kugundua habari potofu za chanjo ya COVID-19: mafunzo ya awali mahususi kwa kikoa na uongezaji wa maandishi kwa kutumia modeli kubwa ya lugha. Modeli zetu bora za kugundua habari potofu zinaonyesha maboresho kuanzia pointi 2.7 hadi 15.9 za asilimia katika alama ya F1 jumla ikilinganishwa na modeli za msingi. Zaidi ya hayo, tunatumia modeli zetu za kugundua habari potofu katika utafiti wa kiwango kikubwa wa twiti milioni 19 zisizo na lebo kutoka nchi hizo tatu kati ya 2020 na 2022, tukionyesha matumizi ya vitendo ya seti yetu ya data na modeli kwa kugundua na kuchambua habari potofu za chanjo katika nchi na lugha nyingi. Uchambuzi wetu unaonyesha kwamba mabadiliko ya asilimia katika idadi ya kesi mpya za COVID-19 yanahusishwa kwa njia chanya na viwango vya habari potofu za chanjo ya COVID-19 kwa kuchelewa kwa awamu kwa Brazil na Indonesia, na kuna uhusiano chanya muhimu kati ya viwango vya habari potofu katika nchi hizo tatu.

## 1 Utangulizi

Nchi tajiri zimefurahia ugavi wa kutosha wa chanjo za COVID-19 lakini usambazaji kwa nchi za kipato cha chini na cha kati ulikuwa wa polepole. Pengo linalotokana na usambazaji polepole wa chanjo linaweza kuunda nafasi kwa taarifa potofu kusambaa zaidi. Taarifa potofu kwenye mitandao ya kijamii tayari imethibitishwa kuchangia kusitasita kwa chanjo katika nchi zilizoendelea (Puri et al., 2020), lakini tafiti chache kwa kulinganisha zimejikita zaidi ya mazingira ya kipato cha juu (Hagg et al., 2018). Kwa kuzingatia kwamba nchi za kipato cha kati (MIC) zinachangia 75% ya idadi ya watu duniani na 62% ya maskini duniani (World Bank, 2022), kuchunguza taarifa potofu za chanjo katika MIC ni muhimu kwa kujiandaa kwa majanga ya milipuko ya siku zijazo hasa kwa sababu uchukuaji wa chanjo duniani unahitajika ili kumaliza milipuko (Asundi et al., 2021). Muhimu zaidi, athari za taarifa potofu kwenye kusitasita kwa chanjo zinaenea zaidi ya COVID-19 kwa kuwa kumekuwa na kushuka kwa kasi kwa viwango vya chanjo za utotoni katika MIC (Guglielmi, 2022). Athari zilizobaki za taarifa potofu za chanjo kwenye kusitasita kwa chanjo zinaleta tatizo la afya ya kimataifa kwa kudhibiti magonjwa ya kuambukiza.

Katika utafiti huu, tunajikita katika nchi tatu za kipato cha kati: Brazil, Indonesia, na Nigeria, ambazo zina idadi kubwa ya watu wanaotumia mitandao ya kijamii (Schumacher and Kent, 2020) na ambapo imani ya chanjo imeporomoka katika miaka ya hivi karibuni (De Figueiredo et al., 2020). Kwa kuongezea, kila moja ya nchi hizo tatu ni vituo vya idadi ya watu kutoka maeneo matatu tofauti ulimwenguni. Ingawa idadi kubwa ya watu katika nchi hizi wanatumia mitandao ya kijamii (Guglielmi, 2022), matumizi ya mitandao ya kijamii bado yanakadiriwa kukua katika nchi hizi za MIC ilhali matumizi yamedumaa katika nchi za kipato cha juu (Poushter et al., 2018). Hii inatoa fursa ya kipekee ya kuchunguza athari za mitandao ya kijamii kwenye habari potofu za chanjo katika MIC.

Uundaji wa mfumo wa kiotomatiki unaoweza kutambua habari potofu za chanjo utaruhusu ufuatiliaji wa magonjwa ya mlipuko katika nchi tatu zenye watu wengi katika sehemu tofauti za dunia. Hii itaruhusu mashirika ya serikali, mashirika ya afya, na watafiti kufuatilia habari potofu na kuratibu mikakati ya kuingilia kati ili kuzuia magonjwa ya kuambukiza yanayoibuka. Aidha, mfumo wa kiotomatiki wa kutambua habari potofu unaruhusu utambuzi wa mada za habari potofu zinazoshirikiwa katika nchi/kanda tatu tofauti, jambo ambalo lingewezesha mashirika ya afya kurekebisha ujumbe wa kiafya.

Katika kazi hii, tunatoa michango miwili mikuu. Kwanza, tumeunda seti mpya ya data ya lugha nyingi ya habari potofu za chanjo ya COVID-19 kutoka MIC, ambako habari potofu za mitandao ya kijamii hazijafanyiwa utafiti wa kutosha. Seti hii ya data ni ya kwanza ya aina yake katika vipengele kadhaa: ina data za kijiografia, katika lugha nyingi, imeundwa kwa uangalifu, inashughulikia kipindi kirefu cha muda kutoka 2020 hadi 2022, na inajumuisha sio tu ufafanuzi wa wataalamu wa kikoa wa habari potofu, bali pia mada zilizotambuliwa kulingana na utafiti wa awali wa taarifa za chanjo ya COVID-19 zinazosambaa duniani kwenye majukwaa ya mtandaoni (Islam et al., 2021). Pili, kwa kutumia seti hii ya data, tumefunza modeli ambazo zinatambua kwa ufanisi habari potofu na mada zake zinazohusiana, zikifanya vizuri zaidi ya misingi shindani, ikiwa ni pamoja na modeli za GPT-3. Tunatumia modeli zetu bora katika utafiti wa kiwango kikubwa kuchanganua mwelekeo wa habari potofu katika MIC tatu kati ya 2020 na 2022. Uchambuzi wetu unatoa matokeo ya kuvutia kuhusu uhusiano kati ya visa vya COVID-19, viwango vya habari potofu kuhusu chanjo, na tofauti katika nchi hizo tatu.

## 2 Kazi Zinazohusiana

Ingawa kumekuwa na tafiti kuhusu habari potofu za chanjo, hakuna utafiti wa awali ambao umechunguza habari potofu katika nchi mbalimbali au kuchunguza mada za pamoja za habari potofu katika MIC. Tafiti kuhusu habari potofu za chanjo zinazotumia data ya Twitter huwa na mwelekeo wa nchi mahususi, zikilenga zaidi Marekani (Pierri et al., 2022), zikiwa na kikomo cha lugha ya Kiingereza pekee (Featherstone et al., 2020), au kukosa maeneo maalum ya kijiografia (Argyris et al., 2022). Zaidi ya hayo, tafiti hizi zinafanywa katika vipindi vichache mwaka 2021 (Pierri et al., 2022; Argyris et al., 2022), au mwaka 2020 (Featherstone et al., 2020). Vivyo hivyo, kazi nyingi za awali zinazoanzisha seti mpya za data zinazohusiana na habari potofu za COVID-19 zinalenga hasa maudhui ya Kiingereza kutoka maeneo maalum lengwa (Hayawi et al., 2022; Muric et al., 2021; DeVerna et al., 2021; Weinzierl and Harabagiu, 2022b, 2021, 2022a; Hong et al., 2023), wakati Mubarak et al. (2022) walitoa seti ya data ya twiti za Kiarabu inayojumuisha nchi katika eneo la Kiarabu.

Tafiti kuhusu habari potofu za chanjo ni muhimu kwa sababu mfiduo wa habari potofu unachangia kuongezeka kwa kusitasita kuchanja na kupungua kwa nia ya kitabia ya kupata chanjo (Lee et al., 2022; Dubé et al., 2013). Vyombo vya habari vina jukumu kubwa katika kueneza habari potofu. Kwa mfano, utafiti wa muda mrefu kuhusu mitazamo ya akina mama kuelekea chanjo za MMR unaonyesha uhusiano kati ya taarifa potofu zilizochapishwa na vyombo vya habari, mtazamo wao kuhusu usalama wa chanjo, na viwango vya chanjo miongoni mwa watoto nchini Uingereza (Smith et al., 2007). Vivyo hivyo, ripoti hasi katika vyombo vya habari vya ndani nchini UK zilihusishwa na kupungua kwa chanjo za MMR (Mason and Donnelly, 2000). Athari za taarifa potofu kwenye ufunikaji wa chanjo hazikomei Ulaya; zinaonekana duniani kote. Kisa kilichothibitishwa vizuri ni polio katika Afrika ya Kati na Magharibi, ambapo mwishoni mwa miaka ya 1990 na mwanzoni mwa miaka ya 2000 taarifa potofu kuhusu chanjo ya polio zilienea ndani ya jamii za Waislamu Kaskazini mwa Nigeria, Benin, Burkina Faso, Cameroon, Jamhuri ya Afrika ya Kati, na nchi nyingine jirani (Jegede, 2007), na kusababisha viongozi kukataa chanjo na milipuko iliyofuata ya ugonjwa huo (WHO, 2006).

## 3 Seti ya Data

Tunakusanya machapisho yote ya Twitter yanayopatikana hadharani nchini Brazil, Indonesia, na Nigeria yenye maneno yanayohusiana na chanjo kuanzia Januari 2020 hadi Desemba 2022 (N = 18,809,231). Tunatumia mchakato wa ujazaji maudhui (Arafat et al., 2021) ambapo tunatumia Brandwatch API kukusanya vitambulisho vya twiti zilizokuwa na maneno yaliyoainishwa awali yanayohusiana na chanjo, kisha tunatumia Twitter API kupata maudhui ya twiti.

Brandwatch inatuwezesha kukusanya twiti mahususi kwa maeneo ya kijiografia yanayohusiana na nchi tatu lengwa. Hakuna lugha iliyotengwa. Zaidi ya hayo, tunajumuisha "shot" kama neno la utafutaji kwa sababu mara nyingi hutumika kuelezea chanjo, lakini tunaweka mipaka ili kupunguza kelele za data, hasa kutokana na marejeleo ya karamu na pombe ambayo ni visawe vya neno "shot". Orodha yetu kamili ya hoja za utafutaji imeorodheshwa katika Nyongeza A.1. Zaidi ya hayo, tunajumuisha istilahi mahususi za nchi zikiwemo "vacina," "injecao," na "Zé Gotinha" kwa Brazil; na "vaksin" na "suntik" kwa Indonesia kwa mujibu wa Oxford Languages Word for Vax (Oxford Languages, 2021).

Kwa ufafanuzi wa data, tunatumia Uchambuzi wa Maudhui wa Kiidadi (QCA) katika utafiti wa mawasiliano (Krippendorff, 2018) ambapo sampuli wakilishi ya data inachukuliwa na ambapo wasimbaji wawili au zaidi waliofunzwa (yaani, wafafanuzi) hutumia itifaki ya kitabu cha misimbo ambacho kina vigezo vyote vya ufafanuzi na fasili zake. Sawa na (Liu et al., 2019; Guo et al., 2021), kabla ya kusimba sampuli nzima kwa kujitegemea, wasimbaji wanafunzwa kuhusu kitabu cha misimbo na upatanifu wao kuhusu jinsi ya kutumia misimbo hupimwa kwa uaminifu-baina-ya-wasimbaji (ICR), ambapo viwango vya juu humaanisha kwamba wasimbaji wanafafanua data kwa uthabiti na kuashiria uhalali wa juu wa ufafanuzi. Mara tu wanapofikia ICR inayokubalika, wasimbaji husimba sampuli iliyobaki kwa kujitegemea. Tunatumia vipimo vya ICR vya GWET (Gwet, 2008) ambapo upatanifu unachukuliwa kuwa mkubwa (kati ya 0.61–0.8) au karibu-kamili (kati ya 0.81–0.99) (Landis na Koch, 1977).

p03-01.png

Jedwali la 1: Takwimu za twiti zilizofafanuliwa kwa kila swali. Q1: uhusika kwa chanjo; Q2: kutajwa kwa chanjo mahususi isiyo ya COVID; Q3: uwepo wa taarifa potofu; na mada za taarifa potofu: Q4a: utengenezaji wa chanjo, upatikanaji, au ufikiaji; Q4b: usalama, ufanisi, au kukubalika; Q4c: utasa; Q4d: nia za kisiasa/kiuchumi; Q4e: chanjo ya lazima na maadili; Q4f: vitendanishi vya chanjo; Q4g: maradhi au vifo vinavyotokana na chanjo; na Q4h: mbadala wa chanjo.

Ili kutumia QCA, tunachukua sampuli nasibu ya twiti 5,500, zikiwa zimegawanywa kulingana na usambazaji wa twiti zilizokusanywa katika kila moja ya nchi tatu lengwa. Wanafunzi wawili wa uzamili wa mawasiliano wanafunzwa kama wasimbaji kuchunguza twiti kwa: (Q1) uhusika na chanjo (ndiyo/hapana), (Q2) kutajwa kwa chanjo mahususi isiyo ya COVID (kama vile chanjo ya MMR) (ndiyo/hapana), (Q3) uwepo wa taarifa potofu (ndiyo/hapana/hakuna uhakika). Maudhui yanayochukuliwa kuwa taarifa potofu yanawekewa lebo zaidi kwa mada zake kulingana na orodha iliyotambuliwa awali ya mada za taarifa potofu za chanjo ya COVID-19 (Islam et al., 2021), ambayo ilijumuisha taarifa potofu zinazohusiana na (Q4a) utengenezaji wa chanjo, upatikanaji au ufikiaji; (Q4b) usalama, ufanisi, au kukubalika; (Q4c) utasa; (Q4d) nia za kisiasa/kiuchumi; (Q4e) chanjo ya lazima na maadili; (Q4f) vitendanishi vya chanjo; (Q4g) maradhi au vifo vinavyotokana na chanjo; (Q4h) njia mbadala za chanjo.

Ili kutathmini uaminifu baina ya wasimbaji, machapisho 550 yanachaguliwa kwa nasibu kutoka kwenye data (N=5,500) na wasimbaji wote waliofunzwa husimba kwa kujitegemea machapisho yaliyochaguliwa. Wastani wa uaminifu kwa vigezo katika utafiti wetu ni .88, na alama zifuatazo: (Q1) uhusika (0.98); (Q2) chanjo isiyo ya COVID (0.97); (Q3) taarifa potofu (0.72). Kwa mada za taarifa potofu: (Q4a) utengenezaji wa chanjo, upatikanaji, au ufikiaji (0.88); (Q4b) usalama, ufanisi au kukubalika (0.88); (Q4c) utasa (0.89); (Q4d) nia za kisiasa/kiuchumi (0.87); (Q4e) chanjo ya lazima na maadili (0.88); (Q4f) vitendanishi vya chanjo (0.87); (Q4g) maradhi au vifo vinavyotokana na chanjo (0.88); na (Q4h) njia mbadala za chanjo (0.89). Baada ya kubaini kuwa usimbaji wa binadamu ni wa kuaminika, wasimbaji waliofunzwa husimba kwa kujitegemea machapisho yaliyobaki. Hatimaye, twiti zilizowekewa lebo "uncertain" kwa taarifa potofu hupitiwa upya na jopo letu la wataalam wa afya ya umma ambao hufanya uamuzi wa mwisho.

Ili kusawazisha data kwa habari potofu, tunatambua twiti zaidi zenye habari potofu, na kusababisha seti ya data ya mwisho iliyofafanuliwa ya N=5,952. Jedwali 1 linaonyesha takwimu za seti ya data iliyofafanuliwa.

## 4 Modeli za Habari Potofu za Chanjo ya COVID-19

Katika sehemu hii, tunaelezea jinsi tunavyounda modeli zetu za habari potofu za chanjo ya COVID-19 na kuwasilisha matokeo ya majaribio.

## 4.1 Modeli za Uainishaji

Ili kufanya utafiti kwenye twiti za kiwango kikubwa tulizokusanya kwa kutumia maneno yetu ya hoja yanayohusiana na chanjo (§3), kwanza tunafunza modeli ya uhusika wa chanjo ili kutofautisha twiti ambazo zinahusika kikweli na chanjo kutoka kwenye seti ya data. Modeli hii inafunzwa kwa kutumia ufafanuzi wa Q1 (Jedwali 1). Kisha, tunafunza modeli ya uhusika wa chanjo ya COVID-19 kutambua, miongoni mwa twiti zinazohusiana na chanjo, twiti ambazo ni mahususi kwa chanjo za COVID-19. Modeli hii inafunzwa kwa kutumia ufafanuzi wa Q2. Kisha, tunafunza modeli kutambua twiti zenye habari potofu za chanjo ya COVID-19. Mafunzo ya modeli hii yalitegemea ufafanuzi wa Q3. Twiti zilizofafanuliwa kuwa na habari potofu (Q3) zilifafanuliwa zaidi kuhusu kama zinahusiana na mada maalum (Q4a hadi Q4h). Tunatengeneza modeli 8 za uainishaji jozi kutambua mada za habari potofu kwa kutumia ufafanuzi husika.

## 4.2 Uchakataji wa Awali wa Twiti

Seti ya data iliyowekewa lebo ilichakatwa awali kabla ya kutumika kufunza modeli. Matajo yote ya jina la mtumiaji yalibadilishwa na "@user" na URL zote zilibadilishwa na "http".

## 4.3 Modeli Iliyofunzwa Awali na Mafunzo ya Awali ya Uwanja Maalum

Katika jaribio letu, tunatumia XLM-RoBERTa (Conneau et al., 2020, XLM-R), ambayo ni modeli ya lugha ya lugha nyingi yenye msingi wa Transformer iliyofunzwa awali kwenye korasi kubwa ya lugha nyingi, kama kisimbaji chetu cha msingi kwa modeli zetu zote za uainishaji. Modeli hii imechaguliwa kwa kuwa seti yetu ya data ina twiti zilizoandikwa kutoka lugha mbalimbali zikiwemo Kiingereza, Kireno, na Kiindonesia. Kiingereza ni lugha rasmi na inayozungumzwa zaidi nchini Nigeria na pia inatumika sana nchini Brazil na Indonesia. Kireno na Kiindonesia ni lugha rasmi na ya kitaifa ya Brazili na Indonesia.

Kwa kuzingatia kwamba jaribio letu linalenga data ya uwanja maalum, hasa maandiko kutoka kwa twiti ambazo zinahusiana na chanjo ya COVID-19, tunatambua umuhimu wa kutumia modeli iliyofunzwa awali iliyoboreshwa kwa aina hii ya data. Kwa hivyo, tunafanya mafunzo zaidi ya awali ya XLM-R kwenye jumla ya twiti tunazokusanya kwa kutumia istilahi zetu za hoja zinazohusiana na chanjo na kuitumia kama kisimbaji kingine cha msingi kwa majaribio yetu. Tunarejelea modeli za uainishaji ambazo zimeboreshwa kwenye kisimbaji hiki kama XLM-R+. Kwa kufanya mafunzo ya awali ya modeli kwenye seti ya data mahususi ya kikoa, tunalenga kuboresha utendaji wake na uwezo wa kuainisha kwa usahihi twiti zinazohusiana na chanjo ya COVID-19. Mbinu hii imeonyeshwa kuwa na ufanisi katika kuboresha utendaji wa modeli za uchakataji wa lugha asilia kwenye maandishi mahususi ya kikoa (Gururangan et al., 2020).

## 4.4 Uongezaji wa Maandishi

Ili kupunguza suala la seti ya data isiyo na uwiano wakati wa kufunza modeli za kuainisha habari potofu (Q3) na mada (Q4a hadi Q4h), tunatumia GPT-3 (Brown et al., 2020), modeli kubwa ya lugha, ili kuongeza data zoezi kwa kila modeli. Hasa, kutokana na upatikanaji mdogo wa mifano chanya iliyotambulishwa, yaani, twiti zenye habari potofu na twiti zinazohusishwa na mada mahususi za habari potofu (Jedwali 1), tunatumia mbinu ya uongezaji ili kukuza mifano chanya. Kwa kuchochewa na kazi ya Sahu et al. (2022), tunatumia mbinu ya moja kwa moja inayotegemea ingizo ili kuzalisha data ya ziada. Kama inavyoonyeshwa kwenye Mchoro 1, tunaipa GPT-3 ingizo lenye seti ya mifano 10 ya twiti zinazohusiana na aina moja na kuongeza mstari mpya wa mfano ili GPT-3 izalishe twiti inayopatana na aina lengwa na mifano iliyotolewa. Kwa kila uzalishaji, twiti za mfano huchaguliwa kwa nasibu kutoka kwa mifano chanya katika seti ya mafunzo. Tunaita modeli inayotegemea XLM-R+ iliyoboreshwa kwenye data iliyofafanuliwa na iliyoongezwa kama XLM-R+_AUG.

p04-01.png

Kielelezo 1: Mchakato wa ujalizaji data kwa kutumia GPT-3 pamoja na mfano wa ingizo na matokeo yanayotokana. Kwa kuzingatia kategoria na mifano 10 ya twiti, ingizo linajengwa kwa kufuata kiolezo kilicho hapo juu. Kisha ingizo linaingizwa kwenye GPT-3 ili kupata twiti inayotokana ili kujaliza seti yetu ya data.

## 4.5 Mpangilio wa Tathmini

Ili kufunza na kutathmini modeli yetu, tunatumia uthibitishaji mtambuka wa mikunjo 5. Kwa utafutaji wa vigezo vya juu, tunajaribu michanganyiko ya ukubwa wa fungu {8, 16, 32}, kiwango cha kujifunza {1e-5, 2e-5, 3e-5, 4e-5, 5e-5}, na idadi ya raundi za mafunzo kuanzia 1 hadi 10. Modeli za mwisho zilizotumika katika utafiti wetu wa kiwango kikubwa zinafunzwa kwenye data yote iliyofafanuliwa kwa vigezo bora vya juu vilivyoamuliwa wakati wa mchakato wa uthibitishaji mtambuka. Wakati wa kutumia ujalizaji wa maandishi (ulioelezwa katika §4.4), tunachanganya data iliyoongezwa kutoka kila kunjo na data iliyofafanuliwa kwa ajili ya kufunza modeli za mwisho.

Tunatumia alama ya F-1 jumla (wastani juu ya mikunjo 5) kama kipimo cha utendaji kutathmini modeli zetu kwani usahihi wa uainishaji si kipimo cha kuaminika cha kutathmini utendaji wa modeli wakati usambazaji wa lebo za kategoria katika seti ya data umepinda sana kama ilivyo katika seti yetu ya data (Jedwali 1).

## 4.6 Matokeo ya Majaribio

Jedwali la 2 linaonyesha utendaji wa modeli za uhusika wa chanjo (Q1) na uhusika wa chanjo ya COVID-19 (Q2). Modeli zote mbili zilipata alama za juu za F-1 jumla (yaani, alama ya 97.8 na 92.9 kwa Q1 na Q2 mtawalia, wakati wa uboreshaji wa XLM-R+). Kutokana na utendaji wa juu wa modeli ya msingi ya XLM-R na ukubwa kiasi wa seti ya data ikilinganishwa na seti ya data inayohusiana na upotoshaji (yaani, Q3 na Q4a hadi Q4h), faida ya utendaji kutoka kwa mafunzo ya awali ya kikoa mahususi (yaani, XLM-R+) ni ndogo ikilinganishwa na matokeo yanayohusiana na upotoshaji yaliyowasilishwa katika Jedwali la 3.

p05-01.png

Jedwali la 2: Alama ya F-1 Jumla kwa modeli za uhusika wa chanjo (Q1) na uhusika wa chanjo ya COVID-19 (Q2). Utendaji bora kwa kila swali umeandikwa kwa herufi nzito.

Kama inavyoonyeshwa katika Jedwali la 3, modeli zinazochanganya mafunzo ya awali ya kikoa mahususi na mkakati wa uongezaji maandishi (yaani, XLM-R+_AUG) zinafanya vizuri zaidi kwa kiasi kikubwa kuliko modeli za msingi (XLM-R), huku faida ya utendaji ikianzia pointi za asilimia 2.7 hadi 15.9. Hasa, tunaona kwamba faida ya utendaji kutoka kwa uongezaji maandishi inadhihirika zaidi wakati data asili iliyo na maelezo inapokuwa na usawaziko mbaya sana (yaani, Q4c na Q4h). Hii inaangazia ufanisi wa uongezaji maandishi kwa kutumia modeli kubwa za lugha kushughulikia changamoto zinazoletwa na seti za data zisizo na usawaziko.

p05-02.png

Jedwali 3: Alama ya F-1 Jumla kwa GPT-3 Bila Mfano (GPT-3 ZS) na Kwa Mifano Michache (GPT-3 FS), XLM-R, XLM-R+, na XLM-R+_AUG kwa Q3 na Q4a hadi Q4h. Utendaji bora kwa kila swali uko katika herufi nzito.

Pia tunatathmini utendaji wa uainishaji wa GPT-3 bila mfano na kwa mifano michache kwenye seti yetu ya data, ukiwa wastani juu ya mikunjo 5 ileile (§4.5). Katika mazingira ya mifano michache, tunatumia K (=5) mifano ya jozi za twiti na lebo kuunda ingizo. Ili kuhakikisha kuwa mifano chanya na hasi imejumuishwa kwa usawa katika ingizo, mifano mitatu (au miwili) chanya na miwili (au mitatu) hasi huchaguliwa kwa nasibu kutoka seti ya mafunzo. Mifano na maelezo ya maelekezo ya pembejeo yanaelezwa katika Nyongeza A.2. Safu wima za kushoto kabisa za Jedwali 3 zinaonyesha matokeo ya utendaji wa uainishaji wa GPT-3 bila mfano (GPT-3 ZS) na kwa mifano michache (GPT-3 FS). Modeli zetu zilizoboreshwa (XLM-R+_AUG) zina utendaji bora kuliko utendaji wa modeli ya GPT-3 kwenye seti ya data.

p05-03.png

Jedwali 4: Alama ya F-1 ya Makro ya modeli yenye utendaji bora zaidi kwenye seti ya data jumla (pamoja na Masafa ya Uhakika ya 95%) na kwenye kila seti ya data maalum ya nchi. Kwa Q1 na Q2, modeli yenye utendaji bora ni XLM-R+, na kwa zingine ni XLM-R+_AUG. Kwa kila Swali, nchi yenye utendaji wa juu zaidi iko katika herufi nzito.

Tunapofanya uchambuzi wa kina wa twiti zilizokusanywa kutoka nchi tatu za kipato cha kati (§5), tunawasilisha pia tathmini za kila nchi, tukizingatia modeli yenye utendaji bora kwa kila swali: XLM-R+ kwa Q1 na Q2, na XLM-R+_AUG kwa Q3 na Q4a hadi Q4h. Kama inavyoonyeshwa katika Jedwali la 4, utendaji hutofautiana kati ya nchi. Inastahili kutajwa, modeli nyingi zinafanya vizuri zaidi kwenye twiti kutoka Nigeria, zikifuatiwa na Brazil na Indonesia. Uchambuzi zaidi unapendekeza kuwa utendaji huu unahusishwa kwa karibu na usambazaji wa lugha wa twiti ndani ya kila nchi. Hasa, kwa Nigeria, 99.37% ya twiti zilikuwa kwa Kiingereza, ikifuatiwa na Brazil kwa 77.16%, na Indonesia kwa 45.59%. Utendaji ulioimarishwa, unaohusiana na uwiano wa juu wa twiti za Kiingereza, unaweza kuhusishwa na uwiano mkubwa wa Kiingereza katika 1) korasi iliyotumika kwa mafunzo ya awali ya XLM-R, 2) twiti zilizotumika wakati wa mafunzo ya awali zaidi ya XLM-R+, na 3) twiti zilizofafanuliwa zilizotumika katika uboreshaji wa visimbaji vya msingi.

p06-01.png

Jedwali la 5: Muhtasari wa matokeo ya utabiri kwenye jumla ya twiti zilizokusanywa.

## 5 Uchambuzi

Kwa modeli za mwisho, modeli yenye utendaji bora kwa kila swali, iliyogunduliwa wakati wa mchakato wa uthibitishaji mtambuka (Jedwali la 2 na Jedwali la 3), inafunzwa kwenye data nzima iliyofafanuliwa. Modeli za mwisho za Q3 na Q4a hadi Q4h zinafunzwa kwa mchanganyiko wa data iliyowekwa lebo na data iliyoongezwa kutoka mikunjo yote (kama ilivyoelezwa katika §4.4 na §4.5).

Baadaye, modeli hizi za mwisho zinatumika hatua kwa hatua kutoka Q1 hadi Q4 kwa takriban milioni 19 za twiti zilizokusanywa. Kwanza, tunatabiri kama twiti inahusika na chanjo kwa kutumia modeli yetu ya uainishaji wa uhusika wa chanjo (Q1) na kuchuja twiti ambazo hazihusiki na chanjo. Kisha, tulichuja twiti ambazo zilitabiriwa kutaja chanjo zisizo za COVID (Q2). Ifuatayo, tunatumia modeli yetu ya uainishaji wa habari potofu za chanjo ya COVID-19 (Q3) kutabiri kama twiti zina habari potofu. Kupitia utabiri huu wa mfuatano, tunatoa habari potofu za chanjo ya COVID-19 kutoka kwa twiti zilizokusanywa, na kufanya uchambuzi juu yake.

## 5.1 Takwimu za matokeo ya utabiri

Jedwali la 5 linaonyesha muhtasari wa matokeo ya utabiri kwa kutumia modeli zetu za mwisho. Nchini Nigeria, kati ya twiti zilizokusanywa, ni 22.0% tu ya twiti zilitabiriwa kuwa na uhusika kwa chanjo. Baada ya uchunguzi zaidi, hasa mwezi Oktoba 2020, tunagundua kuwa twiti nyingi zenye neno "shots" zinahusiana na maandamano ya EndSARS, ambayo yalikuwa maandamano dhidi ya vurugu haramu za Kikosi Maalum cha Kupambana na Wizi (SARS) kilichoenea kote Nigeria. Hii inaonyesha kuwa kutegemea tu maneno ya hoja ya utafutaji kutambua twiti zinazohusiana na chanjo kuna vikwazo vya kujumuisha machapisho ambayo kwa kweli hayana uhusika na mada; ikionyesha hitaji la mfumo wa uainishaji unaotegemea kujifunza kwa mashine.

Pia, ikilinganishwa na nchi nyingine mbili, Nigeria ina idadi ndogo ya twiti zinazohusiana na chanjo ya COVID-19: 90.6% ya twiti zinazohusiana na chanjo. Twiti zinazohusiana na chanjo zisizo za COVID zinataja chanjo za HIV, Hepatitis B, HPV, Monkeypox, n.k. Hii inaonyesha kuwa Nigeria inakabiliwa na changamoto kubwa za afya ya umma zaidi ya COVID-19, huku magonjwa kama HIV na Hepatitis B yakihatarisha umma.

## 5.2 Mabadiliko ya asilimia katika visa vipya vya COVID-19 na habari potofu za chanjo ya COVID-19

Sehemu hii inalenga kuchunguza athari za mabadiliko ya asilimia ya kila siku katika visa vipya vya COVID-19 kwenye kiwango cha kila siku cha habari potofu za chanjo ya COVID-19 nchini Brazil, Indonesia, na Nigeria. Uchambuzi wetu unahusisha tafsiri ya kisababishi ya matokeo, ikitegemea utimilifu wa dhana za kawaida zilizo ndani ya modeli ya kusambaza kwa kuchelewa, ikiwemo uexogeni wa viwango vya kila siku vya upotoshaji (vya wakati mmoja na vilivyochelewa). Kutokuwepo kwa dhana hizo kunamaanisha kwamba matokeo yanapaswa kufasiriwa tu kama dalili ya uhusiano. Modeli ni kama ifuatavyo:

p06-02.png

Modeli iliyo hapo juu iliendeshwa kivyake kwa kila nchi. Kiandiko cha chini t kinawakilisha tarehe, na y<sub>t</sub> ni kiwango cha upotoshaji wa chanjo ya COVID-19, kinachofafanuliwa kama #tweets zenye upotoshaji wa chanjo / #tweets zenye taarifa yoyote ya chanjo katika tarehe t. x<sub>t</sub> inafafanuliwa kama 100 ∗ #kesi mpya katika tarehe t / #kesi mpya katika tarehe t-1, na u<sub>t</sub> ni kipengele cha hitilafu. Mbali na kuzingatia idadi ya watu walioambukizwa hivi karibuni, idadi ya kesi za kihistoria pia inaweza kuchangia kueneza habari potofu. Hivyo, tumejumuisha mabadiliko ya asilimia yaliyochelewa hadi siku ya 15 (au kuchelewa kwa 14) kwa kila nchi. Idadi ya visa vipya inachukuliwa kutoka kwa data ya WHO ya COVID-19 (OWID).

Tunatenga vipindi vya mapema ambapo jumla ya idadi ya visa vya COVID-19 katika kila nchi ilikuwa bado haijazidi 1,000. Utengaji huu ni muhimu kwa sababu ya ukosefu wa mabadiliko ya asilimia yaliyofafanuliwa vizuri katika visa vipya wakati wa vipindi hivi vyenye matukio mengi ya visa vipya sifuri. Zaidi ya hayo, kwa uchambuzi huu, tunakata data baada ya robo ya kwanza ya 2022, kwani mienendo inayoongezeka katika viwango vya upotoshaji inapendekeza mabadiliko ya kimuundo yanayoweza kudhoofisha dhana ya uthabiti wa modeli ya michelewo iliyosambazwa. Hata hivyo, ni muhimu kutambua kwamba ujumuishaji wa vipindi hivi vya baadaye haubadilishi kwa kiasi kikubwa matokeo ya kiubora, na jaribio la Augmented Dickey-Fuller lilithibitisha kwamba mfululizo wote sita wa muda ulioonyeshwa katika Kielelezo 2 ni thabiti katika kiwango cha umuhimu cha 0.01. Makosa ya kawaida yanayozingatia heteroskedastisiti na uwiano binafsi (HAC) yanatumika kwa makisio.

p07-01.png

p07-02.png

p07-03.png

Kielelezo 2: Mfululizo wa Muda wa Kila Wiki wa Kiwango cha Upotoshaji na Mabadiliko ya Asilimia katika Visa vya Habari

p07-04.png

p07-05.png

p07-06.png

Kielelezo 3: Athari ya ongezeko la asilimia 1 katika idadi ya kesi mpya za COVID-19

Kielelezo 3a kinaonyesha athari inayobadilika nchini Brazil ikiwa na masafa ya uhakika ya 95% kwa kila kipindi cha mchelewo. Mabadiliko ya % katika visa vipya huchukua zaidi ya wiki moja kuathiri kiwango cha upotoshaji habari nchini Brazil, na athari hiyo hupungua. Kwa michelewo ya mapema hadi mchelewo wa 7, hatuwezi kukataa kwamba vigawo vya urejeleaji kwa pamoja ni 0 (p=0.3896). Hata hivyo, vigawo vya michelewo ya 8 hadi 14 kwa pamoja ni tofauti na 0 (p-=0.0248). Hasa, mchelewo wa 10 una kigawo cha takriban .0001, na inatafsirika kuwa ongezeko la asilimia 1 katika idadi ya visa vipya leo huongeza kiwango cha upotoshaji habari kwa .0001 baada ya siku 10. Kigawo hicho ni muhimu kitakwimu lakini si kikubwa kwa ukubwa, ikizingatiwa kwamba wastani na mkengeuko wa kawaida wa kiwango cha upotoshaji habari nchini Brazil katika kipindi cha sampuli ni .2655 na .1101, mtawalia.

Kielelezo 3b kinaonyesha kuwa mabadiliko ya % katika visa vipya huchangia upotoshaji habari nchini Indonesia kwa kasi zaidi kuliko Brazil. Ukubwa wa athari inayobadilika huongezeka hadi kipindi cha mchelewo cha 2 na hupungua hadi kupoteza umuhimu wa kitakwimu kuanzia kipindi cha mchelewo cha 6. Athari ni kubwa zaidi kwa ukubwa, hata tunapozingatia tu michelewo ya awali yenye umuhimu wa kitakwimu. Modeli inakadiria kuwa ongezeko la 1% katika idadi ya kesi mpya leo huongeza kiwango cha upotoshaji habari kwa 0.0029 katika siku 6 za kwanza. Hii ni kubwa ikilinganishwa na wastani na mkengeuko wa kawaida wa kiwango cha upotoshaji habari cha Indonesia, ambazo ni .1996 na .0936, mtawalia, ambapo ongezeko la 32% katika kesi mpya linalingana na karibu ongezeko la mkengeuko 1 wa kawaida katika kiwango cha upotoshaji habari. Kigawo huongezeka tena kutoka mchelewo wa 8 na kupungua baada ya mchelewo wa 11, lakini hatuwezi kukataa kwamba vigawo vya michelewo ya 8 hadi 14 kwa pamoja ni 0 (p=.2951).

Kielelezo 3c kinaonyesha baadhi ya vigawo vyenye umuhimu wa kitakwimu, lakini hivi ni vidogo kwa ukubwa na alama zake zinabadilishana. Matokeo haya yasiyo thabiti yanaweza kuhusishwa na serikali ya Nigeria kupiga marufuku Twitter kuanzia 2021-2022 jambo ambalo liliwazuia Wanigeria kufikia Twitter. Marufuku ya serikali yalitokana na sababu za kisiasa na kiuchumi na iliondolewa wakati Twitter ilipokubali masharti ya kisheria na kifedha (BBC News, 2022).

p07-07.png

Jedwali 6: Vigawo kutoka Urejeleaji wa OLS kwa kutumia viwango vya taarifa potofu kuhusu chanjo ya COVID-19

Kumbuka: BRA, IND, na NGA zinaonyesha kiwango cha habari potofu cha Brazil, Indonesia, na Nigeria, mtawalia. Vigezo vya safu ni vigeu tegemezi, na vigezo vya mstari ni vigeu visivyotegemezi. Kila safu inawakilisha urejeleaji tofauti. Makosa ya kawaida ya HAC yamo kwenye mabano. * 0.10 ** 0.05 *** 0.01.

p08-01.png

Kielelezo 4: Mwelekeo wa Mada za Habari Zisizo za Kweli Kuhusu Chanjo ya COVID-19 Kulingana na Nchi (Idadi)

p08-02.png

Kielelezo 5: Mitindo ya Mada za Habari Potofu za Chanjo ya COVID-19 kwa Nchi (Uwiano)

## 5.3 Uhusiano wa habari potofu za chanjo ya COVID-19 kati ya nchi

Tunadhania kuwepo kwa uhusiano chanya kwa viwango vya habari potofu za chanjo katika nchi hizo tatu. Tulitumia modeli rahisi ya regresheni ya mstari ikiwa na makosa ya kawaida ya HAC. Upunguzaji sawa wa data unatumika kama katika § 5.2, ukitoa idadi tofauti ya uchunguzi katika vipimo mbalimbali kwenye Jedwali 6. Upunguzaji wa uchunguzi ambao ni robo ya pili ya 2022 au baadaye unapaswa kupunguza vigawo kutokana na mienendo inayopanda pamoja katika kipindi kilichoonyeshwa kwenye Kielelezo 2. Hata hivyo, viwango vya taarifa potofu vinahusishwa kwa njia chanya angalau katika kiwango cha umuhimu cha .05 katika kipindi kilichopunguzwa.

## 5.4 Uchambuzi wa Kiubora wa Twiti

Kielelezo 4 kinaonyesha idadi ya twiti zenye taarifa potofu kuhusu chanjo ya COVID-19 kila mwezi, pamoja na kesi za kila mwezi zilizothibitishwa za COVID-19. Miezi ya kilele kwa idadi ya twiti zenye taarifa potofu inatofautiana kati ya nchi na mara nyingi inaambatana na vipindi tofauti vya ongezeko la haraka la kesi zilizothibitishwa za COVID-19, ikipendekeza kwamba kuenea kwa taarifa potofu kunaweza kuhusiana na idadi ya kesi. Uchunguzi huu unalingana na tafiti za awali ambazo zimeona jinsi taarifa potofu zinavyostawi pale ambapo watu wana udhibiti mdogo juu ya vitisho vyao vya kimazingira, ambavyo vinajumuisha janga la kimataifa (Nyilasy, 2019); au jinsi taarifa potofu zinavyoelekea kuenea zaidi wakati wa mgogoro pale kunapokuwa na ukosefu wa taarifa zinazohitajika kufanya maamuzi ya dharura (Muhammed T na Mathew, 2022). Inafaa pia kutambua kwamba utafiti wa kiubora wa habari potofu za COVID-19 nchini Indonesia umebaini kuwa habari potofu zilikuwa zimeenea wakati wa mwanzo wa janga hilo ambapo kulikuwa na kutokuwa na uhakika mwingi kuhusu ugonjwa huo na baadaye wakati wa kilele cha mgogoro wa aina ya Delta ambao ulileta visa na vifo vingi (Sodikin, 2022). Kuelewa jambo hili kunaweza kutoa mwanga kwa modeli bora za kukabiliana na habari potofu.

Kielelezo cha 5 kinaonyesha uwiano wa kila mwezi wa kila mada ya habari potofu. Katika nchi zote tatu, uwiano wa mada ya utengenezaji wa chanjo, upatikanaji, na ufikiaji hupanda na kushuka kadri muda unavyopita. Hii inaweza kuhusishwa na kuenea kwa taarifa zisizothibitishwa kuhusu utengenezaji wa chanjo, majaribio, washiriki wa majaribio, na ununuzi kabla ya kuanzishwa kwa chanjo (Jan - Machi 2021). Zaidi ya hayo, mada ya usalama, ufanisi, na kukubalika ilikuwa yenye kutawala zaidi katika nchi zote tatu. Hii inaweza kuakisi wasiwasi unaozunguka utengenezaji wa haraka wa chanjo za COVID-19 na idhini yao ya matumizi ya dharura.

Kwa kuongezea, tunachambua twiti zinazohusiana na mada tofauti na kuchunguza tofauti katika nchi zote. Uchambuzi ulibaini kuwa hata ndani ya mada ileile, kuna tofauti za kitamaduni na kisiasa miongoni mwa nchi zinazochangia tofauti katika twiti. Hii inasisitiza haja ya hatua maalum zilizobinafsishwa kwa mazingira ya ndani ili kushughulikia kwa ufanisi taarifa potofu za chanjo.

Twiti zilizo chini ya nia za kisiasa na kiuchumi mara nyingi zilitaja makampuni ya dawa yanayoendeshwa na faida yanayotengeneza chanjo licha ya kuwepo kwa matibabu yanayowezekana ya COVID-19. Baadhi ya twiti pia zilipendekeza kuenea kwa virusi kwa makusudi na nchi fulani ili kuongeza nguvu zao za mazungumzo. Nchini Indonesia, kulikuwa na idadi kubwa ya twiti zilizohusisha chanzo cha taarifa potofu na watu binafsi au maeneo ya ndani, ikionyesha kiasi kikubwa cha taarifa potofu kinachozalishwa na kusambazwa ndani ya nchi. Hii ina athari kwa mashirika ya umma, ikisisitiza umuhimu wa sio tu kushughulikia taarifa potofu kutoka vyanzo vya nje bali pia kujihusisha na vyanzo vya ndani. Kwa upande mwingine, nchini Nigeria, kulikuwa na twiti nyingi zilizoonyesha kutokuamini serikali au wasomi wa kisiasa, zikipendekeza kuwa serikali ingetumia vibaya chanjo kwa madhumuni ya kibinafsi au ya kichama. Hii ni kinyume na mkazo juu ya taarifa potofu kuhusu nchi za kigeni au makampuni ya dawa katika nchi nyingine mbili. Inatumika kama mfano muhimu unaoonyesha jinsi maudhui tofauti ndani ya mada ya habari potofu yanavyoweza kupata usikivu kutokana na mambo ya kisiasa ya ndani.

Zaidi ya hayo, tunagundua tofauti dhahiri katika maudhui ya twiti zinazohusiana na mada ya habari potofu kuhusu vitendanishi/viambato vya chanjo katika nchi mbalimbali. Nchini Brazil na Nigeria, idadi kubwa ya twiti zilijadili mada ya vichipu vidogo vya kielektroniki vilivyopachikwa kwenye chanjo ili kusoma akili za watu au kuwafuatilia watu binafsi. Kinyume chake, nchini Indonesia, kulikuwa na mwelekeo wa kipekee ambapo twiti zilitaja matumizi ya viambato vya chanjo ambavyo vilikatazwa kidini (si halali). Habari potofu kama hizo zinaakisi wasiwasi mahususi ndani ya muktadha wa Indonesia, ambapo uthibitisho wa halali una umuhimu mkubwa kwa idadi ya Waislamu. Inatumika kama ukumbusho kwamba kupambana na habari potofu za chanjo kunahitaji mbinu zilizobinafsishwa na zinazozingatia utamaduni.

## 6 Hitimisho

Katika kazi hii, tunawasilisha seti ya data ya lugha nyingi ya twiti kutoka nchi tatu za kipato cha kati zilizofafanuliwa kwa uhusika wake kwa chanjo za COVID-19, uwepo wa habari potofu, na mada za habari potofu. Mbinu yetu inayotumia mafunzo ya awali mahususi kwa kikoa na uongezaji wa maandishi inaonyesha uboreshaji wa utendaji wa kutambua habari potofu na mada zake. Pia tunaonyesha matumizi ya mfumo wetu wa habari potofu za chanjo ya COVID-19 kwa kufanya uchambuzi wa kina kwenye korasi kubwa ya twiti kuanzia 2020 hadi 2022. Modeli ya michelewo iliyosambazwa inaonyesha kuwa mabadiliko ya % katika idadi ya visa vipya vya COVID-19 huongeza kiwango cha habari potofu kwa muda kwa Brazil na Indonesia. Tunapata uhusiano chanya katika viwango vya habari potofu kati ya Brazil, Indonesia, na Nigeria. Zaidi ya hayo, uchambuzi wetu wa maudhui wa kiubora kwenye twiti unaonyesha kuwa habari potofu za chanjo zinaweza kutegemea mambo ya ndani. Tunaamini seti yetu ya data ingeruhusu wawasilianaji wa afya ya umma na watafiti kutambua aina za habari potofu ambazo zimeenea katika kila nchi na kuwezesha mikakati ya mawasiliano iliyolengwa ambayo imeundwa mahsusi kulingana na hali za ndani.

## Mapungufu

## Marufuku ya Twitter nchini Nigeria

Tunakubali kwamba kunaweza kuwa na makosa katika uchambuzi wa data kutoka Nigeria kwa kipindi cha 2021 hadi 2022 kutokana na marufuku ya Twitter iliyowekwa na serikali ya Nigeria (§5.2). Kwa hivyo, tunapanga kukusanya data ya ziada kuhusu nchi katika eneo la Afrika ambazo zinafanana kijiografia, kiuchumi, na kiutamaduni na Nigeria (kwa mfano, Ghana) katika siku zijazo. Hii itawezesha uchanganuzi linganishi wa jinsi mawasiliano kwenye mitandao ya kijamii kuhusu taarifa potofu yanavyotofautiana kati ya Nigeria, ambako kulikuwa na uingiliaji wa nje katika matumizi ya Twitter, na nchi ambako uingiliaji huo haukutokea.

## Modeli Isiyo Bora Kabisa

Zaidi ya hayo, ingawa modeli zetu zimefanya vizuri zaidi ya misingi ya ushindani ikiwemo modeli za GPT-3 na ingawa tumechunguza kwa ubora idadi kubwa ya utabiri wa modeli yetu katika uchambuzi wetu wa ubora (§ 5.4), tunatambua kwamba utendaji wa modeli bado unaweza kuwa chini ya kiwango. Hii inawezekana ni kwa sababu mbinu yetu ya sasa inategemea tu vipengele vya kiisimu na semantiki vya twiti. Kwa hiyo, katika siku zijazo, tunapanga kulinganisha mbinu zinazotumia maarifa ya nje (Hu et al., 2021) au kuzingatia muktadha wa nje unaozunguka twiti (Sheng et al., 2022), pamoja na sifa zake za asili, kwenye data yetu.

## Mabadiliko ya Data kwa Uchanganuzi katika §5.2 na §5.3

Uchunguzi 26 unakadiriwa kwa njia ya kati ili kuzalisha kigezo cha % mabadiliko katika visa vipya vya COVID-19 na kukadiria makosa ya kawaida ya HAC. Hizi ni uchunguzi 25 zenye visa vipya sifuri (2 kutoka Brazil na 23 kutoka Nigeria) na uchunguzi 1 uliokosekana (kutoka Brazil). Tulitumia idadi iliyolainishwa ya visa vipya kuchukua nafasi ya sufuri, na tukachukua wastani wa idadi ya visa vipya vya jirani kuchukua nafasi ya thamani iliyokosekana. Hata hivyo, tunaamini kwamba ushawishi wa mpango huu wa kubadilisha unapaswa kuwa mdogo sana. Uchunguzi kutoka Nigeria unaathiriwa zaidi na tatizo la visa vipya sifuri baada ya robo ya kwanza ya 2022, lakini hizi hazikutumika kwa uchambuzi.

## Tafsiri ya Kisababishi kwa Uchambuzi §5.2 na §5.3

Vigawo katika §5.2 vinaweza kufasiriwa kama athari (zilizochelewa) katika maana ya kisababishi, ikizingatiwa kwamba dhana za kawaida za modeli zinatimizwa. Tumefanya juhudi kuhakikisha kwamba baadhi ya dhana zinatimizwa kwa kukata vipindi vya uchambuzi na kuendesha majaribio husika. Hatukusudii matokeo katika §5.3 kufasiriwa kama ya kisababishi, kwa sababu kuwepo kwa sababu za kuchanganya hakuwezi kuondolewa.

## Taarifa ya Maadili

Itifaki ya utafiti ilipitiwa na kuamuliwa kuwa haihusu utafiti wa binadamu na Bodi ya Mapitio ya Kitaasisi ya waandishi. Ili kutii sera ya Usambazaji Upya wa Maudhui ya Twitter, tutatoa tu Vitambulisho vya Tweet/URL na ufafanuzi wake katika seti yetu ya data. Hakuna maelezo mengine ya kibinafsi au yanayoweza kutambulika yatakayoshirikiwa au kuchapishwa. Data zote zilifanywa bila majina na kuondolewa utambulisho kabla ya uchanganuzi ili kulinda faragha ya watu waliotuma twiti hizo. Lengo kuu la utafiti huu ni kuchangia uelewa wa habari potofu za chanjo ya COVID-19, na kufahamisha mikakati ya mawasiliano ya afya ya umma.

## Shukrani

Tunawashukuru wakaguzi wasiojulikana kwa maoni yao yenye manufaa kuhusu kazi hii. Utafiti huu uliungwa mkono na Kituo cha Sera na Utafiti wa Magonjwa ya Kuambukiza ya Chuo Kikuu cha Boston (CEID), NSF CCF-2200052, na ruzuku ya NSF 1838193. Maoni, matokeo, hitimisho, au mapendekezo yoyote yaliyoelezwa hapa ni ya waandishi na si lazima yaakisi mtazamo wa mfadhili.

## Maelezo

1 Seti ya data na kitabu cha msimbo cha ufafanuzi, ambacho kina fasili za kiutendaji na mifano ya vigezo vya ufafanuzi ikiwemo mada za habari potofu, vinapatikana kwenye https://github.com/zzoliman/covid-vaccine-misinfo-MIC

2 Dhana iliyochukuliwa ilikuwa kwamba twiti ambazo hazitajii chanjo maalum isiyo ya COVID ni twiti zinazohusiana na chanjo ya COVID-19. Dhana hii inazingatia kwamba twiti zilikusanywa wakati wa janga la COVID-19.

3 Modeli inaanzishwa kwa uzito wa xlm-roberta-base kutoka HuggingFace

4 Tunatumia GPT-3 text-davinci-003 yenye jotoridi ya 0.5 ili kuzalisha vipashio msingi.

## Marejeo

Mahmoud Arafat, Syed A Morshed, Md Sultan Ali, and Md Asif Raihan. 2021. Hydrating large-scale coronavirus pandemic tweets: A review of software for transportation research. In International Conference on Transportation and Development 2021, pages 353–363.

Young Anna Argyris, Nan Zhang, Bidhan Bashyal, and Pang-Ning Tan. 2022. Using deep learning to identify linguistic features that facilitate or inhibit the propagation of anti-and pro-vaccine content on social media. In 2022 IEEE International Conference on Digital Health (ICDH), pages 107–116. IEEE.

Archana Asundi, Colin O'Leary, and Nahid Bhadelia. 2021. Global covid-19 vaccine inequity: The scope, the impact, and the challenges. Cell host & microbe, 29(7):1036–1039.

BBC News. 2022. Twitter agrees to Nigeria's demands to end seven-month ban. BBC News.

Tom Brown, Benjamin Mann, Nick Ryder, Melanie Subbiah, Jared D Kaplan, Prafulla Dhariwal, Arvind Neelakantan, Pranav Shyam, Girish Sastry, Amanda Askell, et al. 2020. Language models are few-shot learners. Advances in neural information processing systems, 33:1877–1901.

Alexis Conneau, Kartikay Khandelwal, Naman Goyal, Vishrav Chaudhary, Guillaume Wenzek, Francisco Guzmán, Edouard Grave, Myle Ott, Luke Zettlemoyer, and Veselin Stoyanov. 2020. Unsupervised cross-lingual representation learning at scale. In Proceedings of the 58th Annual Meeting of the Association for Computational Linguistics, pages 8440–8451, Online. Association for Computational Linguistics.

Alexandre De Figueiredo, Clarissa Simas, Emilie Karafillakis, Pauline Paterson, and Heidi J Larson. 2020. Mapping global trends in vaccine confidence and investigating barriers to vaccine uptake: a large-scale retrospective temporal modelling study. The Lancet, 396(10255):898–908.

Matthew R DeVerna, Francesco Pierri, Bao Tran Truong, John Bollenbacher, David Axelrod, Niklas Loynes, Christopher Torres-Lugo, Kai-Cheng Yang, Filippo Menczer, and John Bryden. 2021. Covaxxy: A collection of english-language twitter posts about covid-19 vaccines. In Proceedings of the International AAAI Conference on Web and Social Media, volume 15, pages 992–999.

Eve Dubé, Caroline Laberge, Maryse Guay, Paul Bramadat, Réal Roy, and Julie A Bettinger. 2013. Vaccine hesitancy: an overview. Human vaccines & immunotherapeutics, 9(8):1763–1773.

Jieyu D Featherstone, George A Barnett, Jeanette B Ruiz, Yurong Zhuang, and Benjamin J Millam. 2020. Exploring childhood anti-vaccine and pro-vaccine communities on twitter–a perspective from influential users. Online Social Networks and Media, 20:100105.

Giorgia Guglielmi. 2022. Pandemic drives huge drop in child vaccinations.

Lei Guo, Kate Mays, Yiyan Zhang, Derry Wijaya, and Margrit Betke. 2021. What makes gun violence a (less) prominent issue? a computational analysis of compelling arguments and selective agenda setting. Mass communication and society, 24(5):651–675.

Suchin Gururangan, Ana Marasović, Swabha Swayamdipta, Kyle Lo, Iz Beltagy, Doug Downey, and Noah A. Smith. 2020. Don't stop pretraining: Adapt language models to domains and tasks. In Proceedings of the 58th Annual Meeting of the Association for Computational Linguistics, pages 8342–8360, Online. Association for Computational Linguistics.

Kilem Li Gwet. 2008. Computing inter-rater reliability and its variance in the presence of high agreement. British Journal of Mathematical and Statistical Psychology, 61(1):29–48.

Emily Hagg, V Susan Dahinten, and Leanne M Currie. 2018. The emerging use of social media for health-related purposes in low and middle-income countries: A scoping review. International journal of medical informatics, 115:92–105.

Kadhim Hayawi, Sakib Shahriar, Mohamed Adel Serhani, Ikbal Taleb, and Sujith Samuel Mathew. 2022. Anti-vax: a novel twitter dataset for covid-19 vaccine misinformation detection. Public health, 203:23–30.

Traci Hong, Zilu Tang, Manyuan Lu, Yunwen Wang, Jiaxi Wu, and Derry Wijaya. 2023. Effects of# coronavirus content moderation on misinformation and anti-asian hate on instagram. New Media & Society, page 14614448231187529.

Linmei Hu, Tianchi Yang, Luhao Zhang, Wanjun Zhong, Duyu Tang, Chuan Shi, Nan Duan, and Ming Zhou. 2021. Compare to the knowledge: Graph neural fake news detection with external knowledge. In Proceedings of the 59th Annual Meeting of the Association for Computational Linguistics and the 11th International Joint Conference on Natural Language Processing (Volume 1: Long Papers), pages 754–763, Online. Association for Computational Linguistics.

Md Saiful Islam, Abu-Hena Mostofa Kamal, Alamgir Kabir, Dorothy L Southern, Sazzad Hossain Khan, SM Murshid Hasan, Tonmoy Sarkar, Shayla Sharmin, Shiuli Das, Tuhin Roy, et al. 2021. Covid-19 vaccine rumors and conspiracy theories: The need for cognitive inoculation against misinformation to improve vaccine adherence. PloS one, 16(5):e0251605.

Ayodele Samuel Jegede. 2007. What led to the nigerian boycott of the polio vaccination campaign? PLoS medicine, 4(3):e73.

Klaus Krippendorff. 2018. Content analysis: An introduction to its methodology. Sage publications.

J Richard Landis and Gary G Koch. 1977. The measurement of observer agreement for categorical data. biometrics, pages 159–174.

Sun Kyong Lee, Juhyung Sun, Seulki Jang, and Shane Connelly. 2022. Misinformation of covid-19 vaccines and vaccine hesitancy. Scientific Reports, 12(1):13681.

Siyi Liu, Lei Guo, Kate Mays, Margrit Betke, and Derry Tanti Wijaya. 2019. Detecting frames in news headlines and its application to analyzing news framing trends surrounding us gun violence. In Proceedings of the 23rd conference on computational natural language learning (CoNLL), pages 504–514.

Brendan W Mason and Peter D Donnelly. 2000. Impact of a local newspaper campaign on the uptake of the measles mumps and rubella vaccine. Journal of Epidemiology & Community Health, 54(6):473–474.

Hamdy Mubarak, Sabit Hassan, Shammur Absar Chowdhury, and Firoj Alam. 2022. Arcovidvac: Analyzing arabic tweets about covid-19 vaccination. arXiv preprint arXiv:2201.06496.

Sadiq Muhammed T and Saji K Mathew. 2022. The disaster of misinformation: a review of research in social media. International journal of data science and analytics, 13(4):271–285.

Goran Muric, Yusong Wu, and Emilio Ferrara. 2021. Covid-19 vaccine hesitancy on social media: building a public twitter data set of antivaccine content, vaccine misinformation, and conspiracies. JMIR public health and surveillance, 7(11):e30642.

Dr Greg Nyilasy. Fake news in the age of covid-19.

Greg Nyilasy. 2019. Fake news: When the dark side of persuasion takes over. International Journal of Advertising, 38(2):336–342.

OWID. Data on covid-19 by our world in data.

Oxford Languages. 2021. Oxford Word of the Year 2021 | Oxford Languages.

Francesco Pierri, Brea L Perry, Matthew R DeVerna, Kai-Cheng Yang, Alessandro Flammini, Filippo Menczer, and John Bryden. 2022. Online misinformation is linked to early covid-19 vaccination hesitancy and refusal. Scientific reports, 12(1):5966.

Jacob Poushter, Caldwell Bishop, and Hanyu Chwe. 2018. Social media use continues to rise in developing countries but plateaus across developed ones. Pew research center, 22:2–19.

Neha Puri, Eric A Coomes, Hourmazd Haghbayan, and Keith Gunaratne. 2020. Social media and vaccine hesitancy: new updates for the era of covid-19 and globalized infectious diseases. Human vaccines & immunotherapeutics, 16(11):2586–2593.

Gaurav Sahu, Pau Rodriguez, Issam Laradji, Parmida Atighehchian, David Vazquez, and Dzmitry Bahdanau. 2022. Data augmentation for intent classification with off-the-shelf large language models. In Proceedings of the 4th Workshop on NLP for Conversational AI, pages 47–57, Dublin, Ireland. Association for Computational Linguistics.

Shannon Schumacher and Nicholas Kent. 2020. 8 charts on internet use around the world as countries grapple with covid-19.

Qiang Sheng, Juan Cao, Xueyao Zhang, Rundong Li, Danding Wang, and Yongchun Zhu. 2022. Zoom out and observe: News environment perception for fake news detection. In Proceedings of the 60th Annual Meeting of the Association for Computational Linguistics (Volume 1: Long Papers), pages 4543–4556, Dublin, Ireland. Association for Computational Linguistics.

Alan Smith, Joanne Yarwood, and David M Salisbury. 2007. Tracking mothers' attitudes to mmr immunisation 1996–2006. Vaccine, 25(20):3996–4002.

Amir Sodikin. 2022. When mass media creates information disaster, an analysis of twitter conversations regarding rumors surrounding the effects of the covid-19 vaccine. Master's thesis, Paramadina University.

Maxwell Weinzierl and Sanda Harabagiu. 2022a. Identifying the adoption or rejection of misinformation targeting covid-19 vaccines in twitter discourse. In Proceedings of the ACM Web Conference 2022, pages 3196–3205.

Maxwell Weinzierl and Sanda Harabagiu. 2022b. Vaccinelies: A natural language resource for learning to recognize misinformation about the covid-19 and hpv vaccines. In Proceedings of the Thirteenth Language Resources and Evaluation Conference, pages 6967–6975.

Maxwell A Weinzierl and Sanda M Harabagiu. 2021. Automatic detection of covid-19 vaccine misinformation with graph link prediction. Journal of biomedical informatics, 124:103955.

WHO. 2006. Polio eradication in the african region: Progress report.

World Bank. 2022. Middle income countries overview: Development news, research, data | world bank.

## A Kiambatisho

## A.1 Istilahi za Hoja Zinazohusiana na Chanjo

Tulitumia hoja ifuatayo ya utafutaji:

"vaccine OR vaccines OR vaccination OR vaccinate OR vaccinated OR jab OR jabs OR vax OR vaxxed OR anti-vax OR anti-vaxxer OR antivax OR antivaxxer OR inoculate OR vaxes OR vaxing OR vaxxes OR vaxxing OR vaxxie OR (shot NOT (party OR parties OR drinking OR drunk OR booze OR vodka OR tequila OR whisky OR alcohol OR wine OR beer OR hangover OR wasted OR hungover OR cocktail))OR (shots NOT (party OR parties OR drinking OR drunk OR booze OR vodka OR tequila OR whisky OR alcohol OR wine OR beer OR hangover OR wasted OR hungover OR cocktail))"

Tulijumuisha pia istilahi mahususi za nchi zikiwemo "vacina," "injecao," na "Zé Gotinha" kwa Brazil; na "vaksin" na "suntik" kwa Indonesia kulingana na Oxford Languages Word for Vax (Oxford Languages, 2021).

## A.2 Maingizo ya Kuingiza kwa Uainishaji wa GPT-3 Bila Mifano na kwa Mifano Michache

Kielelezo 6 na Kielelezo 7 vinaonyesha mifano ya maingizo ya kugundua habari potofu na mada za habari potofu, mtawalia. Kwa ufupi, mifano michache na lebo zinazohusiana zimebadilishwa na nafasi za badala.

p13-01.png

Kielelezo 6: Maingizo ya uainishaji wa habari potofu

p13-02.png

Kielelezo 7: Maingizo ya kuainisha mada za habari potofu
