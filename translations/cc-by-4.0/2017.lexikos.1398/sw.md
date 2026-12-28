> Machine translation (sw) of "A Computational Approach to Zulu Verb Morphology within the Context of Lexical Semantics" by Sonja E. Bosch, Laurette Pretorius, https://lexikos.journals.ac.za/pub/article/view/1398, licensed Creative Commons Attribution 4.0 International (https://creativecommons.org/licenses/by/4.0/). Translation by Ernst van Gassen (Arktos AI Lab), made with open models (fix-qwen3.6-27b, glossary, madlad-7b, opus-mt, qwen3.6-27b); checked against the original by automated review, and sentences with errors were replaced by another open-model translation; not reviewed by a human; changes were made.

## Njia ya Kompyuta ya Mofolojia ya Vitenzi vya Kizulu ndani ya Muktadha wa Semantiki ya Msamiati

Sonja E. Bosch, Laurette Pretorius

**Taasisi**  
Sonja E. Bosch, Department of African Languages, University of South  
Africa, Pretoria, South Africa (),  
and  
Laurette Pretorius, School of Interdisciplinary Research and  
Graduate Studies, University of South Africa, Pretoria,  
South Africa ()

## Muhtasari

Swali kuu la utafiti linaloshughulikiwa katika makala hii ni: Jinsi gani ZulMorph, kichanganuzi cha mofolojia cha hali kikomo kwa Kizulu, kinaweza kutumika kuongeza thamani kwa semantiki ya msamiati wa Kizulu kwa marejeo maalum kwa vitenzi vya Kizulu? Kitenzi ni kategoria ngumu zaidi ya maneno katika Kizulu. Kwa sababu ya asili ya kuambatiza ya mofolojia ya Kizulu, habari chache zinaweza kutolewa kwa kompyuta kutoka kwa matini endelevu ya Kizulu bila msaada wa uchanganuzi wa kimofolojia wa kompyuta unaotegemeka vya kutosha kwa njia ambayo maana muhimu ya, miongoni mwa mambo mengine, vitenzi inaweza kufichuliwa. Katika makala hii tunaelezea njia inayotegemea korasi ya kuongeza maana ya Kiingereza kwa mizizi ya vitenzi vilivyopanuliwa ya Kizulu, hivyo kuimarisha ZulMorph kama msingi wa maarifa ya msamiati.

## Maneno Muhimu

Mofolojia ya vitenzi vya Kizulu, viunganishi vya vitenzi, semantiki ya msamiati, uchanganuzi wa kimofolojia wa kompyuta, Zulmorph, msingi wa maarifa ya msamiati wa Kizulu, bitext

Opsomming: 'n Rekenaarmatige benadering tot Zoeloe werkwoordmorfologie binne die konteks van leksikale semantiek. Die sentrale navorsingsvraag wat in hierdie artikel onder die loep kom, is: Hoe kan ZulMorph, 'n eindige toestand morfologiese ontleder vir Zoeloe, gebruik word om waarde toe te voeg tot Zoeloe leksikale semantiek, met spesifieke verwysing na Zoeloe werkwoorde? Die werkwoord is die mees komplekse woordkategorie in Zoeloe. As gevolg van die agglutinerende aard van Zoeloe morfologie kan net beperkte inligting sonder die ondersteuning van voldoende betroubare rekenaarmatige morfologiese analise uit lopende Zoeloe teks onttrek word. Die morfologiese inligting stel essensiële betekenisse van, onder andere, werkwoorde, bloot. In hierdie artikel beskryf ons 'n korpusgebaseerde benadering om die Engelse betekenis aan uitgebreide werkwoordwortels van Zoeloe toe te ken en sodoende ZulMorph as leksikale kennisbasis uit te brei.

Sleutelwoorde: ZOELOE WERKWOORDMORFOLOGIE, WERKWOORDUITBREIDINGS, LEKSIKALE SEMANTIEK, REKENAARMATIGE MORFOLOGIESE ANALISE, ZULMORPH, ZOELOE LEKSIKALE KENNISBASIS, BITEKS

## 1. Utangulizi

Jukumu la msingi la Mtandao na wavuti duniani kote katika kuwezesha uzalishaji na matumizi ya kiasi kikubwa cha habari katika nafasi ya kidijitali inategemea uwezo wa kompyuta kufanya shughuli mbalimbali zinazohusisha lugha ya binadamu. Hii inahitaji, miongoni mwa mambo mengine, njia za kihesabu za kuwakilisha na kuelewa maarifa ya dunia upande mmoja, na maarifa kuhusu lugha ya binadamu katika umbo linalochakatawa na mashine upande mwingine. Kitovu cha juhudi hii ni dhana ya maana au semantiki, na hasa semantiki ya msamiati, kwa ujumla inayofafanuliwa kama utafiti wa kisayansi wa lugha wa maana ya maneno binafsi, na uhusiano unaohusiana na maana kati ya maneno. Zaidi ya hayo, utafiti wa kisasa wa semantiki ya msamiati kama hivyo pia unategemea uchakataji wa lugha asilia (NLP) kwa ajili ya anuwai pana ya njia za kihesabu na korasi kubwa za kidijitali ambazo zime "badilisha uwezekano wa kuchunguza mifumo ya matumizi katika lugha halisi kupitia aina na tamaduni na kuendelea kukuza mawazo ya matumizi yanayotegemea uwezekano." (Paradis 2012).

Kazi za kawaida za semantiki ya msamiati ya kompyuta zinajumuisha kutofautisha maana ya neno katika muktadha, kuhesabu mfanano wa maneno na uhusiano wa maneno, pamoja na uhusiano mwingine kati ya maneno, na lebo za jukumu la semantiki (Jurafsky na Martin 2009). Kwa upande wake, matumizi ya NLP kama vile tafsiri ya mashine, kujibu maswali, utafutaji wa habari, utoaji wa habari, uainishaji wa maandishi na mawakala wa mazungumzo ya lugha nyingi, kutaja tu baadhi, inategemea kazi hizi za msingi katika kutekeleza nafasi ya kidijitali ambapo watumiaji wa lugha mbalimbali wanaweza kushiriki katika uzalishaji na matumizi ya maarifa kati ya lugha. Kufanya kazi za semantiki ya msamiati ya kompyuta kati ya lugha kunatoa utata wa ziada wa kuhitaji upatikanaji wa msaada wa NLP katika lugha nyingi. Kwa lugha zinazokosa rasilimali, imekuwa desturi ya kawaida kutumia lugha yenye rasilimali nyingi kama vile Kiingereza kama aina ya lugha egemeo kwa kutoa maana ya neno na semantiki ya msamiati kati ya lugha.

Maarifa ya semantiki ya msamiati hadi sasa yamenaswa hasa kupitia njia mbili. "Njia ya kwanza ni njia inayotegemea maarifa, ambapo maarifa ya lugha ya binadamu huandikwa moja kwa moja katika umbo lenye muundo, na kusababisha aina mbalimbali za vyanzo vya maarifa ya msamiati. Njia ya pili ni njia inayotegemea korasi, ambapo maarifa ya semantiki ya msamiati hupatikana kwa kujifunza kutoka kwenye korasi na kisha huwakilishwa kwa njia ya wazi au isiyo ya moja kwa moja." (Gurevych et al. 2016: xiii). Kwa ujumla, misingi ya maarifa ya msamiati ni misingi ya maarifa ambayo hutoa taarifa za msamiati kuhusu maneno ya lugha fulani.

Katika makala hii, makusudi ni kuzingatia Kizulu, lugha rasmi ya Afrika Kusini, ambayo, miongoni mwa mambo mengine, inatambulika kwa mofolojia yake ya ajumuishaji yenye utajiri ambapo kitenzi ni aina ngumu zaidi ya maneno. Licha ya hadhi yake rasmi, Kizulu kinaonwa kuwa lugha isiyo na rasilimali za kutosha. Wakati wa kushughulikia lugha zenye rasilimali chache, ni desturi ya kawaida kutumia data na rasilimali za lugha zinazopatikana kwa kiasi kikubwa iwezekanavyo. Kwa sababu hii, njia zote mbili za maarifa ya semantiki ya msamiati zinatumika: maarifa ya lugha/msamiati ya wataalamu yaliyotengenezwa kwa mikono katika umbo linaloweza kuchakatwa na mashine pamoja na kiasi kinachokua cha korasi za maandishi ya Kizulu za kidijitali. Pia kuna uhalalishaji wa kiisimu wa kutumia mbinu hizi mbili zinazokamilishana: ya kwanza inatumia utaratibu wa muundo wa lugha — katika kesi yetu muundo wa kimsingi wa mofolojia na maana zinazoweza kutabirika zinazohusiana na mofimu, katika kesi hii upanuzi wa kitenzi. Njia ya pili inahudumia hali zisizofuata kanuni, sifa za kipekee zinazotokea katika lugha zote, na maana ya msamiati "isiyotabirika" ya mizizi ya vitenzi vilivyopanuliwa. Hasa zaidi, tunaonyesha jinsi ZulMorph, kichanganuzi cha mofolojia ya hali kikomo kilichotengenezwa kwa mikono kwa Kizulu, na Katiba ya Afrika Kusini (SAC), korasi ndogo ya sambamba ya Kiingereza–Kizulu inayopatikana kidijitali ambayo ni hati rasmi ya daraja la juu kabisa, iliyotafsiriwa katika lugha zote rasmi, vinaweza kuchangia semantiki ya msamiati ya Kizulu ikiwa na Kiingereza kama lugha egemeo.

## 2. mbinu ya msingi

Msingi wa maarifa ya msamiati (LKB) ni msingi wa maarifa kidijitali "unaotoa taarifa za msamiati kuhusu maneno" (Gurevych et al. 2016). Kidhana, kitengo au ingizo cha msingi zaidi katika msingi wa maarifa ya msamiati ni jozi inayoitwa (lemma, maana) 2. Ingawa lengo letu la mwisho ni kujenga jozi hizi kwa maneno yote ya Kizulu, nomino na vitenzi ni muhimu hasa kwa sababu vinacheza jukumu kuu katika uwakilishi wa maarifa — nomino kwa kawaida hutaja dhana ambazo taarifa zinawakilishwa kuzihusu, na vitenzi mara nyingi huonyesha uhusiano kati ya dhana. Zaidi ya hayo, vitenzi ni kategoria ya neno yenye utata zaidi wa kimorfolojia katika Kizulu. Kitenzi katika lugha za Kibantu, kwa ujumla, hutia ndani habari nyingi sana, kwa kadiri ambayo huenda hata kikasimama peke yake kikiwa sentensi. Ni kwa sababu hii tunalenga kategoria ya neno ya mwisho katika makala hii.

Tunapendekeza njia ya kompyuta inayotegemea ZulMorph. Kama kichanganuzi cha kimofolojia cha hali kikomo kilichotengenezwa kwa mikono na kinachofunika yote, ZulMorph si tu ina lemmas za maneno mengi ya Kizulu, zikitokana na kamusi mbalimbali za karatasi, rasilimali nyingine za lugha na vitabu vya masomo vya Kizulu (Pretorius na Bosch 2003; Bosch na Pretorius 2006), bali pia inadhaniwa kuwa ni mfano kamili zaidi wa muundo wa kimofolojia wa maneno ya Kizulu. Hivyo, unapopewa neno halali la Kizulu, hutoa lemma kama sehemu ya uchanganuzi kamili wa kimofolojia wa neno hilo. Kile ambacho ZulMorph bado haitoi ni maana ya lemma.

Kuwakilisha maana, pia inajulikana kama maana, ya lemma inajulikana kuwa ngumu (angalia, kwa mfano, Faruqui 2016) na imechunguzwa sana kwa lugha kama vile Kiingereza, kwa ujumla inachukuliwa kuwa lugha iliyochunguzwa vizuri na iliyo na rasilimali za kidigitali. Jurafsky na Martin (2009) hutoa utangulizi mzuri na muhtasari wa mbinu za hesabu kwa uwakilishi wa maana ya neno na maana ya neno katika Kiingereza. Kwa hiyo, kwa kuwa njia za kuwakilisha maana ya neno za kompyuta na rasilimali (Lazaridou et al. 2013) kwa Kizulu hazipatikani kwa urahisi, tunapendekeza njia ya kati ya lugha ikiwa na Kiingereza kama lugha ya msingi kwa ajili ya kutoa maana ya lemma ya Kizulu. Hasa zaidi, tunaboresha ZulMorph ili kutoa lemma, pamoja na tafsiri yake ya Kiingereza kama maana ya lemma. Kwa kuwa na uwezo huu wa ziada, kisha tunapendekeza kuwa ZulMorph, kama LKB ya msingi ya Kizulu, ingewezesha mtumiaji kutegemea miundombinu ya kompyuta yenye utajiri wa kuwakilisha maana ya neno ya Kiingereza katika usindikaji na matumizi zaidi.

Muundo wa makala ni kama ifuatavyo: Sehemu ya 2 inaelezea mbinu iliyofuatwa ili kutatua tatizo lililotajwa. Sehemu ya 3 inatoa muhtasari mfupi wa mofolojia ya vitenzi vya Kizulu kwa marejeleo maalum kwa upanuzi wa kitenzi, utata wao, utabirikaji wa maana yao na masuala yanayohusiana na uleksikalishaji. Tunasisitiza hasa changamoto za mofolojia (lemma) na semantiki (maana). Katika sehemu ya 4 ZulMorph inaonyeshwa kama mbinu ya ulemishaji. Kama ilivyokuwa awali, jambo kuu ni vitenzi, mizizi yake na upanuzi wake. Katika Sehemu ya 5 uundaji kwa mikono wa LKB ya msingi ya Kizulu kutoka kamusi za karatasi zilizopo na maandishi ya sarufi kama "picha" ya maelezo ya maana ya maneno ya Kizulu imetolewa. Katika sehemu ya 6, mkazo ni njia inayotegemea korasi ya kuchimbua kwa nusu-otomatiki mizizi mipya ya kitenzi, upanuzi mpya na maana mpya zilizoleksikalishwa 3 ili ziweze kuongezwa kwenye LKB inayotegemea ZulMorph. Sehemu ya 7 inahitimisha makala na kutoa mapendekezo kwa ajili ya kazi ya baadaye.

## 3. Mofolojia ya vitenzi vya Kizulu

Muundo wa mofolojia wa kitenzi ni mgumu zaidi kuliko ule wa aina yoyote nyingine ya maneno kwa Kisulu. Idadi ya nafasi, zinazotangulia na pia zinazofuata mzizi wa kitenzi, zinaweza kuwa na mofimu nyingi zenye kazi kama vile utengenezaji, mabadiliko ya wakati-muonekano na alama za hoja za kitenzi. Mifano ni marejeleo ya kiima na yambwa kwa njia ya alama maalum za ngeli (au mtu/idadi), viambishi vya mahali, mofimu zinazotofautisha aina za kitenzi katika nafasi ya mwisho na isiyo ya mwisho ya kifungu, mofimu za ukanushi na kadhalika. Katika makala hii tunalenga kwenye mofimu zinazoitwa za upanuzi wa kitenzi (Poulos na Msimang 1998: 183-207). Kama ilivyo kwa lugha nyingi za Kibantu, mofolojia changamano ya kitenzi cha Kizulu inatambulika kwa matumizi ya upanuzi wa kitenzi ili kupanua au kurekebisha maana ya kitenzi fulani. Kwa njia ya upanuzi wa kitenzi au mchanganyiko wa upanuzi "tofauti halisi za maana hutokana, tofauti ambazo katika Kiingereza zinaweza kufanyika tu kwa kutumia vitendo vya msaada, viunganishi au viambishi." (Doke 1973: 135).

Katika mofolojia ya minyambuliko ya Kizulu, maana ya msingi ya mzizi wa kitenzi katika Kizulu inaweza kwa hiyo kubadilishwa kwa kuongeza mofimu moja au zaidi za upanuzi kwenye mzizi wa kitenzi 4, kwa mfano

-phind-a -verb.root-terminative

'kurudia, kufanya tena, kurudi, kurudi nyuma, kupinda, kufanya mara mbili, kunakili'

-phind-an-a -verb.root-reciproc.ext-terminative

-phind-el-a -verb.root-appl.ext-terminative

'kufunga moja ndani ya nyingine/kuzungusha pamoja'

'rudia kwa, pinda kwa; rudi'

p05-01.png

Ni muhimu kwamba mzizi wa kitenzi -phind unaweza kutumia michanganyiko 22 tofauti ya viambishi vya kitenzi, ambayo 6 kati yake inaonekana kama vidahizo katika Kamusi ya Kizulu–Kiingereza (ZED) (1964: 662-663). Katika sehemu ya mbele ya kamusi (ZED 1964: ix), inaelezwa kwamba maingizo tofauti yameundwa kwa "vinyambuo vya vitenzi" (vishina vya vitenzi vilivyopanuliwa) ambavyo "vinahusisha maana fulani au matumizi ya kinahau ambayo hayawezi kutolewa kutoka kwa maana asilia ya fomu ya kinyambuo", k.mf.

p05-02.png

Katika hali nyingine, ambapo "maana ya asili ya umbo nyambuliwa" inaweza kupatikana kwa urahisi kutoka kwa shina la kitenzi cha msingi, maumbo nyambuliwa yameorodheshwa katika mabano baada ya kidahizo cha umbo la msingi, k.mf.

(3) -pikiz-a

'kujinyonganyonga, kutikisika'

(pass. -pikizwa; ap. -pikizela; caus. -pikizisa)

Kulingana na Wilkes (1971: 261), hakuna kikomo kinachoweza kuwepo kwa idadi ya viambishi vya kitenzi vinavyoweza kuongezwa kwenye mzizi wa kitenzi. Hata hivyo, hifadhidata ya mifano zaidi ya 6000 iliyokusanywa kwa ajili ya utafiti wake (Wilkes op. cit.) ilikuwa na mifano michache sana ambapo zaidi ya viambishi vitatu vya upanuzi vilitumika kwa wakati mmoja.

Kwa ufupi, upanuzi wa kitenzi ni kipengele muhimu cha vitenzi vya Kizulu na maana zake, na lazima uzingatiwe katika LKB ya Kizulu, zikiwa ni pamoja na maana ambazo zinaweza kutambuliwa kwa urahisi na pia matumizi yaliyoleksikalishwa na ya kinahau.

## 3.1 Changamoto za kimorfolojia

Katika mtazamo unaotegemea kanuni za mofolojia, zifuatazo ni mifano ya changamoto za mofolojia (morfotaktiki na kanuni za mabadiliko ya mofofonolojia) zinazojitokeza katika upanuzi wa kitenzi:

(a) Baadhi ya mizizi ya kitenzi ya msingi inafanana na mizizi ya kitenzi iliyopanuliwa, kwa mfano mizizi ya kitenzi -hlangan- 'kuja pamoja; kuungana; kuunganisha' ambayo mofimu -an- inafanana na upanuzi wa kubadilishana. Katika hali hii, si upanuzi bali ni sehemu ya mzizi wa kitenzi.

(b) Ubadilishaji wa palatali kulingana na kanuni hutokea wakati wa uundaji wa kitenzi cha kauli ya kutendwa (passive) wakati silabi ya mwisho ya mzizi wa kitenzi inapoanza na konsonanti ya bilabiali, pia wakati mzizi huo wa kitenzi unapotengwa na upanuzi wa kauli ya kutendwa -w- na upanuzi mwingine, k.mf.

-boph-a

-verb.root-terminative

-bosh-w-a

-verb.root-pass.ext-terminative

-boph-el-a -verb.root-appl.ext-terminative 'kufunga kwa, kufungwa kwa' -bosh-el-w-a

-verb.root-appl.ext-pass.ext-terminative

Hata hivyo, wakati mwingine hali za kipekee hutokea wakati bilabiali zinazojitokeza mahali pengine katika mzizi wa kitenzi zinapopalatalishwa, kwa mfano.

(5)

(5) ezisetshenziswa 'that are used' -sebenz-is-w-a -verb.root-caus.ext-pass.ext-terminative -setshenz-is-w-a (not -sebenz-is-w-a* as expected)

(c) The order of extensions is not always fixed. For instance the passive extension usually follows other extensions, e.g.

p06-01.png

-verb.root-appl.ext-pass.ext -terminative

Katika baadhi ya hali, hata hivyo, kauli ya kutendana inaweza kufuata upanuzi wa pasivu, kwa mfano,

-akh-el-w-an-a 'kujengwa kwa ajili ya kila mmoja' -verb.root-appl.ext-pass.ext-recip.ext -terminative (cf. Van Eeden 1956: 657)

Inabainishwa kwamba hatushughulikii kando mizizi ya vitenzi inayomalizwa na -k- na -l- na ambayo inapitia mabadiliko mbalimbali katika uundaji wa kitenzi cha kusababisha (k.mf. -vuk-is-a > vu-s-a; -vel-is-a > -ve-z-a). Sababu ni kwamba mizizi kama hiyo iliyopanuliwa imeelezewa kama hiyo katika kamusi nyingi, kwa mfano Dent na

kufunga (kamba), kukaza, kufunga vifungo

'kuunganishwa, kufungwa, kufungwa kwa vifungo'

'kufungwa kwa, kufungwa jela kwa'

Nyembezi (1969: 506-507) contains the entries -vuka (v) 'wake up; rise up' and -vusa (v) 'awaken; rouse up; warn against danger; lift up'.

## 3.2 Changamoto za semantiki

Ingawa maana ya msingi ya mizizi ya kitenzi inaweza kupatikana kwa urahisi kutoka kamusi zilizopo, changamoto ya semantiki iko katika maana zilizopanuliwa au za kileksikali ambazo hutokea wakati mizizi ya kitenzi inapanuliwa kwa njia ya aina na mchanganyiko wa upanuzi wa kitenzi. Katika maelezo mengi ya sarufi ya lugha za Kibantu, upanuzi wa kitenzi huchukuliwa kuwa ni viambishi tamati vya uambishaji kwa sababu "haubadilishi aina ya neno ambayo neno linatoka, bali huongeza maana ya kawaida na inayoweza kutabirika kwa neno" (Kosch 2006: 109). Maana zinazoweza kutabirika za mizizi ya kitenzi iliyopanuliwa zinaweza kufupishwa kama katika Jedwali 1 5 :

p07-01.png

Jedwali 1: Maana zinazotabirika za viambishi vya kitenzi cha Kizulu

Si kila kiini cha kitenzi kinaweza kuchukua upanuzi wote kwa hiari kwa sababu kuna vikwazo juu ya mchanganyiko wa maana fulani (Poulos na Msimang 1998: 183). Mifano ifuatayo si sahihi kisarufi (*) kwa sababu kiambishi cha kauli ya kutendeka hakilingani na maana ya vitenzi viwili na kwa hivyo huashiria kikwazo cha semantiki:

-ephuk-a 'kuvunjika; kufa ghafla' > -ephuk-ek-a*

-shon-a 'kuzama, kwenda chini, kufa n.k.' > -shon-ek-a*

Vighairi hutokea wakati maana ya mzizi wa kitenzi uliopanuliwa inapoleksikalishwa, na hivyo inakuwa haiwezekani kutabiri kwa kiasi kikubwa. Kosch (2006: 106) anaelezea upanuzi kama vile kisababishi ambacho kina uwezekano wa kuwa na leksikalisasi katika mchanganyiko na baadhi ya mizizi ya kitenzi. Matokeo yake ni maana isiyo na utabiri na uonyeshaji wa sifa za utengenezaji, kwa mfano.

(8a) bon-a

-verb.root-terminative

'angalia'

p08-01.png

Mpanuzi wa kitumishi pia hutumika kuonyesha "katika mwelekeo" unapofuatwa na nomino inayoonyesha mahali, kwa mfano

(9)

-gijim-el-a ezintabeni

-verb.root-appl.ext-terminative

Kesi ya kuvutia inapatikana kwa maana ya vitenzi -khohla 'kutoka kwenye kumbukumbu, kuponyoka kumbukumbuni' na -khola 'kukidhi, kuwa na imani na', kwa maana kwamba hutumika bila kutarajiwa kama vitenzi vinavyohusisha kitu kinachofanyiwa katika kauli ya kutendwa, kwa mfano.

p08-02.png

Mwonekano wa maana inayotabirika dhidi ya ile iliyobadilishwa kuwa ya msamiati umetazamwa kutoka kwa mitazamo mbalimbali ambayo ni muhimu kwa njia yetu ya kompyuta ya semantiki ya msamiati ya vitenzi vya Kizulu.

Kwa upande mmoja, asili inayoweza kutabirika ya maana imetajwa na inatoa sababu ya kutumia sheria hii katika mfano wetu wa kompyuta wa semantiki ya msamiati wa vitenzi vya Kizulu kupitia ufafanuzi wa semantiki wa "kawaida" (unaotegemea kanuni) wa viambishi tamati vya vitenzi katika ZulMorph. Kulingana na Wilkes (1971: 50-51), kuongeza kiambishi tamati cha kitenzi katika Kizulu hakumaanishi mabadiliko makubwa ya upande wa semantiki ya msamiati wa kitenzi kwani hii bado inabaki kuwa sawa. Mabadiliko yanayotokea ni ya njia ambayo mchakato unapita au unafanywa, wakati asili ya mchakato inabaki kuwa isiobadilika. Katika hali za mchanganyiko wa viambishi tamati vya vitenzi vinavyoongezwa kwenye kitenzi, ni kiambishi tamati cha kwanza baada ya mzizi wa kitenzi msingi pekee ambacho kinabadilisha. Kila moja ya nyongeza zifuatazo kwa upande mwingine hubadilisha nyongeza iliyotangulia (mzizi uliopanuliwa). Mchakato huu wa mabadiliko unaonyeshwa katika Picha 1. Tunarudi kwa mpangilio huu wa viambishi tamati na maana yao ya "mchanganyiko" katika Sehemu 5.1.

Kwa upande mwingine, Chabata (1998: 146) anadokeza kwamba upanuzi wa kitenzi katika lugha ya Kibantu ya Shona unachukuliwa kuwa ni mofimu za utokanaji na si mofimu za ubadilishaji, mojawapo ya sababu ikiwa ni kwamba "kwa kawaida hubadilisha maana za mizizi ya kitenzi katika njia muhimu sana". Hii inaashiria kuwa kuna sababu nzuri pia ya kufanya mpangilio katika LKB yetu ya Kizulu kwa

Viambishi vya kitenzi 'kutafuta makazi katika milima' kuwa na maana yaliyotolewa "isiyotarajiwa". Hizi si za mifumo na haziwezi kukamatwa kwa kutumia sheria. Zinapaswa kutafutwa moja moja hasa kupitia mbinu zinazotegemea korasi na kuongezwa kwenye LKB kama sehemu ya matengenezo yake na uboreshaji unaoendelea.

p09-01.png

Picha 1: Uunganishaji wa kushoto wa maana ya muundo wa kitenzi kilichopanuliwa -boniselan-, ambapo 'let see' imeleksikalishwa kuwa 'show'.

## 4. Mofolojia ya vitenzi vya Kizulu na ulemishaji wa kompyuta

Kabla ya kutoa maelezo muhimu ya ZulMorph kama msingi wa LKB ya Kizulu ya msingi, tunakuza dhana ya msingi ya jozi ya maana ya neno la Kizulu, katika hali hii kwa vitenzi.

## 4.1 Lema na maana ya neno ya kitenzi cha Kizulu ni nini?

Tunaanza kwa kuonyesha kwa kutumia mfano ni nini jozi ya maana ya neno — jozi ya (lemma, maana) kwa Kiingereza. Kisha tunatumia hili kueleza dhana ya jozi ya maana ya neno kwa Kizulu — jozi ya maana ya neno ambapo lemma iko kwa Kizulu na maana yake ni sawa na tafsiri ya Kiingereza 6.

Mfano 1: 'travels' ni neno katika sentensi ya Kiingereza 'He travels to Johannesburg.' Maana inayofaa ya 'travels', kulingana na Princeton WordNet 7, ni "undertake a journey or trip". Lemma ya 'travels' ni 'travel' 8 na hivyo jozi ya maana ya neno la Kiingereza ni (travel, undertake a journey or trip).

Lakini ni nini kinachounda jozi ya lemma na maana ya neno la Kizulu ya kitenzi cha Kizulu? Mambo manne muhimu yanahitaji kushughulikiwa:

(i) Uchanganuzi wa lemma kupitia uchanganuzi wa kimofolojia: njia sanifu ya uchanganuzi wa lemma ni kupitia uchanganuzi wa kimofolojia wa kompyuta (Jurafsky na Martin 2009: 645). Kwa Kizulu, muundo changamano wa kimofolojia wa kitenzi cha Kizulu unajumuisha, miongoni mwa mambo mengine, mzizi wa kitenzi na viambishi tamati vya kitenzi. Kwa madhumuni ya semantiki ya msamiati ya vitenzi vya Kizulu, mzizi wa kitenzi pamoja na viambishi tamati vyake, yaani mzizi uliopanuliwa wa kitenzi, huunda lemma ya kitenzi cha Kizulu. Uamuzi huu unategemea ufahamu kwamba semantiki ya msamiati ya kitenzi cha Kizulu huamuliwa na mzizi wa kitenzi NA viambishi tamati vyake kwa sababu, kama tulivyoshuhudia katika Sehemu 3, viambishi tamati hivyo ni viambishi tamati vinavyobadilisha maana kwa mzizi. Jambo hilo linazungumziwa katika Sehemu ya 4.3;

(ii) Kutoa maana kwa namna ya kisawe chake cha Kiingereza kwa mzizi wa kitenzi. Jambo hilo linazungumziwa katika Sehemu ya 4.4;

(iii) Kutaja maana ya Kiingereza kwa viambishi vya kitenzi ili viweze kuchanganywa (kujumuishwa) na maana ya mzizi wa kitenzi. Jambo hilo linazungumziwa katika Sehemu ya 4.4;

(iv) Kuunganisha taarifa katika (ii) na (iii) ili kutoa jozi ya lemma na maana ya neno kwa kitenzi chochote cha Kizulu kilichotolewa, ambapo maana inatolewa kama kisawe cha tafsiri cha Kiingereza cha lemma ya Kizulu, Kiingereza ikiwa ni lugha egemeo yetu.

Lakini ni jinsi gani maana hii ya mchanganyiko wa lemma ya Zulu, kama ilivyoelezwa katika (i), imepatikana? Katika Jedwali 1 la Sehemu ya 3.2 maana zinazoweza kutabirika za upanuzi wa kitenzi husika zimetolewa na swali sasa linaibuka kuhusu jinsi mpangilio wa maana unavyounganishwa katika maana moja kwa mzizi wa kitenzi uliopanuliwa kama lemma ya Kizulu. Ili kujibu swali hili, tunategemea asili ya muunganiko unaoanzia kushoto wa maana ya mzizi wa kitenzi na mfuatano wake wa upanuzi, kama ilivyorekodiwa tayari na Wilkes (1971) (angalia Sehemu 3.2 na Picha 1). Tunaelezea hili kwa kutumia Mfano 3. Ingawa tunajenga kwanza modeli yetu ya maana ya "mchanganyiko" kulingana na maana zinazotabirika za upanuzi, pia tunalenga maana iliyoleksikalishwa ambapo inahusika.

Mfano 2: Fikiria neno uyahamba 'anasafiri'. Kwa njia ya uchambuzi wa kimaumbo (angalia mfano (2a)) tunapata lemma hamb 9. Jozi sahihi ya maana ya neno ni (hamb, travel). Katika matumizi zaidi 10, lemma hamb inaweza kisha kuunganishwa na maana ya Princeton WordNet "undertake a journey or trip" kupitia sawa ya tafsiri ya Kiingereza 'travel'. Kwa maneno uyahambisa na uyahambela, jozi za maana ya neno ni (hambis, cause to travel) na (hambel, travel on behalf of/travel towards) au (hambel, visit) ikiwa maana iliyoleksikalishwa ya (2b) inatumika. Vilevile, kuunganishwa na Princeton WordNet kunaweza kuzalisha zaidi (hambis, cause to undertake a journey or trip) na (hambel, undertake a journey or trip on behalf of) au (hambel, go to certain places as for sightseeing).

Mfano 3: Kwa neno uyahambelisa lemma ni hambelis. Maana yake inapatikana kwa kutunga maana husika kutoka kushoto, kama ilivyoonyeshwa kwa njia ya uwakilishi wa lemma (((hamb)el)is) : 'cause to' (maana ya hambel) => 'cause to travel on behalf of', 'travel towards' au 'visit' ikiwa maana iliyoleksikalishwa inatumika. Hii inatoa jozi ya maana ya neno la Kizulu (hambelis, cause to travel on behalf of/travel towards) au (hambelis, cause to visit). Kama ilivyokuwa hapo awali, hii inaweza kisha kupanuliwa zaidi kupitia Princeton WordNet hadi (hambelis, cause to undertake a journey or trip on behalf of) au (hambelis, cause to go to certain places as for sightseeing).

Kwa kitenzi chochote cha Kizulu, sasa tunaweza kutoa kwa kimantiki jozi ya maana ya neno lake la Kizulu. Katika sehemu zinazofuata tunaonyesha jinsi taarifa hii ya semantiki ya msamiati inavyopatikana na kuandikwa kwa kihisabati katika ZulMorph kama LKB ya msingi ya Kizulu.

## 4.2 ZulMorph

ZulMorph ilibuniwa kwa kutumia zana za hali kikomo za Xerox (Beesley na Karttunen 2003) na pia imefanikiwa kukusanywa (compile) kwa Foma (Hulden 2009), zana huria za programu za hali kikomo. Matatizo mawili makuu ya mofolojia, yaani morphotactics (kanuni za mpangilio wa mofimu) na kanuni za mabadiliko ya mofofonolojia (kanuni za tahajia na mabadiliko ya sauti) huigwa kikompyuta na kutekelezwa kama transducers ya hali kikomo, ambayo kisha hujumuishwa ili kuunda transducer moja tu, ambayo huunda kichanganuzi cha mofolojia. Kwa ajili ya kuunda mfano wa morphotactics, lugha ya programu lexc pamoja na madaraja yake yanayofuatana ya mwendelezo ya misamiati ya mofimu (Beesley and Karttunen 2003: 210) inatolewa na kwa ajili ya kanuni za mabadiliko, xfst, lugha ya kutumia hesabu ya hali kikomo ya Xerox, inatumika 11.

Inajulikana vizuri kuwa ufikaji wa uchambuzi wa kimorfolojia wa hali ya mwisho kama ZulMorph unatambuliwa na (i) muundo kamili na sahihi wa muundo wa kimorfolojia wa lugha, na (ii) ukamilifu wa msamiati wa mashina ya nomino na mizizi ya vitenzi. Maneno sahihi ya Kizulu, ambayo mashina ya nomino au mizizi ya vitenzi yako katika msamiati husika, ndio yanaweza kuchambuliwa kwa usahihi. Ili uchambuzi huo wa kimorfolojia uwe na faida kubwa zaidi, msamiati huu wa mashina na mizizi unahitaji kudumishwa na kuongezwa kadiri maneno mapya yanavyoingia katika lugha. Hii inabaki kuwa kazi inayoendelea.

Kwa kanuni, darasa la kuendelea kwa mofimu za msamiati linaelezea kujazwa kwa nafasi katika muundo wa mofolojia wa kitenzi. Hata hivyo, sloti ambazo tunavutiwa nazo hapa ni zile za mzizi wa kitenzi na upanuzi wake, kwa sababu pamoja hizi huunda lemma. Ingawa mpangilio wa kiambishi awali cha kitenzi umethibitishwa (angalia Poulos na Msimang 1998: 305), hali hii si kweli kwa upanuzi. Hakuna utaratibu maalum au idadi kwa sababu hizi zimeamuliwa kisemantiki. Kwa kweli, kama ilivyozungumziwa katika Sehemu ya 2, mipanuko mbalimbali ya vitenzi haiendani na mizizi yote ya vitenzi, na hakuna kanuni thabiti zinazoamua michanganyiko inayowezekana, yaani, mizizi na mipanuko, pamoja na upanuzi wenyewe kwa wenyewe. Habari kamili kuhusu mchanganyiko huu haipatikani — hata kamusi zilizochapishwa hazitoi habari kamili kuhusu mchanganyiko na mfuatano kwa mizizi yote ya kitenzi. Ujumuishaji wa habari hizi “za kipekee” kuhusu mizizi ya kitenzi na upanuzi wake (wa maana) halali katika ZulMorph unaongeza umuhimu wake kama moja ya modeli za kikompyuta za mofolojia ya Kizulu zilizo kamili zaidi.

## 4.3 Kubuni lemma ya kitenzi cha Kizulu

Kabla ya kuelezea uigaji wa kompyuta wa lemma ya kitenzi cha Kizulu, tunarudi kwa changamoto za kimorfolojia za Sehemu 3.1 na jinsi tunavyozitatua. Changamoto (a) inahusu utata wa kawaida wa lugha ya binadamu ambapo hakuna suluhisho halisi lililoopo isipokuwa kulishughulikia kupitia utatuzi wa semantiki kulingana na muktadha katika hatua ya baadaye ya usindikaji — kwa kiwango cha kimorfolojia, uzalishaji wa ziada wenye kiwango kidogo huu utatokea. Changamoto (b) haitegemei kanuni na inatatuliwa kwa kuunda kichanganuzi kwa mikono ili kuiga kwa usahihi kesi zote zinazojulikana za binafsi.

Changamoto (c) inahusiana kwa karibu na kipengele (i) katika Sehemu 4.1 na ni kiini cha sehemu hii. Katika kuiga vitenzi na lemma zao katika ZulMorph, tunazingatia uwezekano tofauti: mzizi msingi uliojulikana bila upanuzi, mzizi msingi uliojulikana na mfuatano wake wa upanuzi uliopo na mzizi msingi uliojulikana na mfuatano wa upanuzi ambao bado haujathibitishwa (yaani, mpya). Vitenzi vilivyotokana na mizizi msingi ambayo haijajumuishwa katika ZulMorph haitachambuliwa. Kama tutavyoona katika sehemu hii, tofauti kati ya mofolojia na msamiati wa mizizi huwa kidogo isiyo wazi katika hali ya kitenzi cha Kizulu na upanuzi wake kwamba mifuatano ya upanuzi iliyothibitishwa ya kila mzizi msingi wa kitenzi maalum inapaswa kuashiriwa kwenye mzizi huo msingi na hivyo kuwa sehemu ya "msamiati".

Ili kuelezea uigaji wa lemma ya kitenzi cha Kizulu na maana yake, tunaeleza kwa ufupi dhana ya Msamiati katika lexc, pamoja na matumizi ya kiufundi ya diakritiki za bendera zinazoitwa hivyo katika zana za Xerox na Foma. Tunawasilisha jinsi zinavyotumika kurekodi taarifa kuhusu lemma ya kitenzi katika lexc.

## 4.3.1 Msamiati wa mizizi ya vitenzi, mfuatano wa viunganishi na alama za bendera

Ili kuweka maelezo mafupi, mfano unatumika badala ya kujaribu kuelezea maelezo ya kiufundi katika mazingira ya jumla zaidi. Mfano wa maandishi ya lexc kwa mzizi -hambis umetolewa katika Kiambatisho A. Kama kipande cha msimbo kwa madhumuni ya ufafanuzi, hakionyeshi, kwa mfano, jinsi viambishi awali vya vitenzi vinavyoigwa. Ina sehemu nne kwa ujumla: utangulizi ambapo alama fulani zinazoitwa za herufi nyingi zinatangazwa, msamiati wa mizizi ya kitenzi ambao kwa kawaida una maelfu ya mizizi, lakini katika mfano huu una ingizo la -hamb- tu, uigaji wa upanuzi wa kitenzi na hatimaye msamiati wa mofimu wenye kiambishi tamati cha mwisho cha kitenzi -a. Kila sehemu inazungumziwa kwa ufupi.

Katika sehemu ya utangulizi, tezi mbili, [ATT] na [NEW], zinaelezewa ili kutofautisha kati ya mfuatano ulioidhinishwa wa viambishi vya -hamb- na uwezekano wa kugunduliwa kwa mfuatano mpya katika matokeo yaliyotengenezwa na ZulMorph, pamoja na idadi ya alama za diacritiki zinazoitwa bendera 12 ambazo hutumika kuashiria mfuatano ulioidhinishwa wa viambishi vya kitenzi chochote katika msamiati wa mizizi ya vitenzi (LEXICON VRoot) katika sehemu ya pili. Msamiati huu unajumuisha kumbukumbu mbalimbali za mzizi wa kitenzi -hambe, kila moja ikiashiriwa na alama ya diacritiki ya bendera P inayochora mfuatano maalum ulioidhinishwa wa viambishi. Pia inaonyesha darasa linalofuata la kuendelea (Lexicon VExt) lenye msamiati wa mofimu ambapo mofimu inayofuata katika kitenzi cha ingizo inapaswa kulinganishwa. Sehemu ya tatu inaonyesha msamiati wa mofimu zinazofuata (viambishi) ambazo zinaweza kufuata mzizi wa kitenzi kuu kulingana na muundo wa kitenzi. Kama ilivyotajwa hapo awali, tunatofautisha kati ya mzizi mkuu usio na viambishi, viambishi vilivyoidhinishwa na vipya. Hii inachorwa na LEXICON VExt na madarasa yake ya kuendelea VerbTerm, VExtAttested na VExtNew. Katika msamiati VExtAttested, alama ya diacritiki ya bendera R hutumika kulinganisha kwa usahihi mfuatano ulioidhinishwa wa viambishi ambao uliashiriwa na alama ya diacritiki ya bendera P inayolingana katika kumbukumbu ya msamiati wa mzizi wa kitenzi. Msamiati VExtNew na msamiati wa mzunguko VExtNew2 zinawakilisha mfuatano wowote mpya wa viambishi wa urefu wowote. Sehemu ya nne inaonyesha darasa la mwisho la kuendelea, LEXICON VerbTerm, ambalo linachora mofimu ya mwisho ya kitenzi, hapa -a, ikifuatiwa na # kuashiria kuwa hakuna mofimu zaidi (za ingizo) zinazoweza kufuata.

Ingawa mifuatano ya upanuzi iliyothibitishwa ni sahihi na kamili, uigaji wa mzunguko wa kutambua mifuatano mipya ambayo bado haijathibitishwa unaweza kusababisha uzalishaji wa kupitiliza kwa kuwa mfuatano wowote wa upanuzi (wenye kikomo), hata mifuatano ambayo haifai kimaana, utatambuliwa. Utekelezaji huu ni muhimu hasa kwa madhumuni ya kuchimba mifuatano mipya ya upanuzi kutoka kwenye korasi kwa kuelewa kuwa mfuatano wowote mpya utahakikiwa kwa kuwauliza wazungumzaji kabla ya kuongezwa kwenye ZulMorph kama mfuatano uliothibitishwa.

## 4.3.2 Ufunikaji

Kwa mfano, mzizi wa kitenzi -hambin katika Kiambatisho A una mfululizo wa upanuzi tofauti nane. Katika ZulMorph, -hambina mfululizo kumi na moja uliopo: -w-, -ek-, -el-, -is-, -isis-, -elw-, -elel-, -elan-, -isw-, -isel- na -isan-.

ZulMorph ina mizizi 8 031 ya msingi na mizizi 28 477 ya vitenzi (iliyopanuliwa) yenye mfuatano wa upanuzi ulioidhinishwa, na hivyo kuongeza idadi ya kumbukumbu katika msamiati wa mizizi ya vitenzi ya ZulMorph hadi takriban 36 000. Kutoka kwa data nyingi zilizokusanywa kutoka kwa kamusi zilizochapishwa zinazopatikana, vitabu vya sarufi na rasilimali nyingine zilizochapishwa, mifuatano 113 tofauti ya upanuzi ilitambuliwa, na mifuatano 20 ya kwanza yenye marudio zaidi (angalia Kiambatisho B) inawakilisha zaidi ya 97% ya upanuzi wote ulioidhinishwa. Takwimu kuhusu idadi ya upanuzi kwa kila mzizi wa kitenzi cha msingi zimetolewa katika Kiambatisho C. Tunaona kwamba mizizi 22 kati ya hiyo inaruhusu michanganyiko kati ya 20 na 30 ya upanuzi wa kitenzi mmoja au zaidi. Idadi ya vidahizo vilivyoleksikalishwa, kama ilivyorekodiwa na Doke na Vilakazi (1964), imetolewa katika mabano. Kwa mfano, mzizi wa kitenzi wa msingi katika ZulMorph wenye idadi kubwa zaidi ya upanuzi, yaani 30, ni -fan- ('kufanana'). Mzizi wa msingi -bon- ('kuona') una mifuatano 28 ya upanuzi. Zaidi ya hayo, ZulMorph ina mizizi 6 153 ya vitenzi ya msingi ambayo ina angalau upanuzi moja ulioidhinishwa na 1 878 ambazo hazina upanuzi ulioidhinishwa. Katika Kiambatisho D tunorodhesha mizizi ya vitenzi ya msingi ambayo ina mifuatano mirefu zaidi ya upanuzi iliyoidhinishwa, kama ilivyorekodiwa katika ZulMorph, kwa mfano:

p14-01.png

Ufunikaji mkubwa wa mofolojia ya Kizulu na mizizi yake ya kitenzi, ya msingi na iliyopanuliwa, katika ZulMorph hutoa msingi kwa LKB ya sehemu inayofuata.

## 5. Kutengeneza LKB ya msingi kwa lugha ya Kizulu

Kutengeneza kwa mikono LKB ya msingi kwa lugha ya Kizulu inajumuisha matumizi ya kimfumo na ya kina ya maarifa ya wataalamu ambayo yamechapishwa na kupatikana kwa lugha ya Kizulu. Aina tatu za habari zinahitaji kuwekwa ndani — kwanza mofolojia, pili lemma za Kizulu na tatu maana zao. Kwa kuwa ZulMorph ni muundo sahihi wa mofolojia ya Kizulu na ufunikaji wake wa kina wa lemma za kitenzi za Kizulu ulishughulikiwa katika sehemu iliyotangulia, sasa tunaelekeza umakini wetu kwa upataji na ujumuishaji wa maana zao kwa kutumia njia inayoitwa inayotegemea maarifa ya wataalamu, kama ilivyotajwa tayari katika Sehemu 4.1 (ii)–(iv). Hasa zaidi, maana katika umbo la sawa ya tafsili ya Kiingereza inawasilishwa kwa kila mzizi wa kitenzi na upanuzi wake. Ingawa lengo letu kuu ni kwenye maana inayotabirika kama hatua ya kwanza, maana iliyoleksikalishwa pia inazingatiwa.

## 5.1 Kuwakilisha maana ya lemma

Hatua ya kwanza ya kuongeza maana kwa kila mzizi wa kitenzi msingi katika ZulMorph ni kujumuisha tafsiri ya Kiingereza inayolingana na kila mzizi wa kitenzi msingi katika msamiati wa VRoot na maana inayotarajiwa kwa kila upanuzi katika misamiati ya Attested, VExtNew na VExtNew2. Kwa mfano, vipande vya msimbo Jozi za maana ya neno zinazolingana ni (hambel, travel for/travel towards) na (hambelisan, cause to travel for/towards each other). Kumbuka maana ya mchanganyiko katika jozi ya mwisho.

p14-02.png

p15-01.png

Kwa kuongeza maana msingi kwa mizizi 8 031 ya vitenzi vya msingi na kujumuisha maana zinazotarajiwa ya viendelezi mbalimbali (7 kwa jumla), tunaweza kutoa siyo tu makadirio ya kwanza ya maana ya kila moja ya kumbukumbu takriban 36 000 katika msamiati wa mizizi ya vitenzi, bali pia kutengeneza jozi za maana ya maneno kwa vitenzi vyote vya Kizulu vinavyotegemea mizizi hii ya msingi. Kwa kuzingatia kuwa Princeton WordNet pana ya Kiingereza ina vitenzi 11 529, ufunikaji wa ZulMorph wa semantiki ya mizizi ya vitenzi vilivyopanuliwa ya Kizulu ni muhimu na tayari unaweza kutumika katika matumizi, kama ilivyotajwa katika Sehemu 1.

Kuongeza maana ya msamiati ni sehemu inayotumia rasilimali zaidi katika kutoa uchambuzi wa vitenzi vya ZulMorph semantiki sahihi ya msamiati kwa sababu lazima iongezwe kwa mkono kwa kila mzizi wa kitenzi peke yake. Kwa kila mzizi wa kitenzi msingi na mfuatano maalum wa upanuzi ambao maana ya msamiati inapatikana, maana ya mzizi wa msingi hubadilishwa na maana ya msamiati ya mzizi uliopanuliwa wakati maana ya upanuzi uliosababisha msamiati huo haionyeshwi wazi tena. Tagi [LEX] inaonyesha kwamba uleksikalishaji umetokea. Kama ilivyokuwa hapo awali, maana zinazoweza kutabirika za upanuzi wowote wa baadaye, kama zipo, bado zinaonyeshwa. Kwa njia ya mfano tunazingatia mzizi uliopanuliwa -hambel-, ambao pia una maana ya msamiati ya 'tembelea'. Kwa hiyo, ingizo la msamiati wa mzizi wa kitenzi ni kama ifuatavyo:

p15-02.png

Jozi ya maana ya neno inayotokana ni (hambel, visit).

Kwa ufupi, kwa kufanya alama kwenye kila ingizo katika msamiati wa mizizi ya vitenzi kwa maana yake (ya kwamba inatabirika au imelexikalishwa) na kwa kutoa maana ya mfuatano wa 113 wa upanuzi, uchanganuzi wa kimofolojia wa kitenzi chochote cha Kizulu utakuwa na taarifa za kutosha za semantiki ili kusaidia dhana ya msingi ya kuunganisha semantiki au interoperability — uwezekano ambao haukuwepo hapo awali.

## 6. Kuimarisha LKB ya Kizulu kupitia mbinu inayotegemea korasi

Kuboresha na kusasisha LKB ya kidijitali ili iwe ya sasa na yenye faida zaidi, hasa kwa lugha yenye rasilimali chache kama Kizulu, ni muhimu kwa uwepo wake wa kidijitali (mtandaoni), kama ilivyojadiliwa katika Sehemu 1. Baada ya kutumia rasilimali zilizochapishwa zinazopatikana kama kamusi, vitabu vya sarufi, orodha za maneno na istilahi n.k., hatua inayofuata wazi ni "kuchimba" korasi za lugha zinazopatikana kidijitali kwa habari mpya za msamiati kuongezwa kwenye ZulMorph. Maelezo hayo ya kileksika yanajumuisha mizizi mipya ya kitenzi, mipangilio mipya ya upanuzi, na maana mpya (ambazo hazijarekodiwa) za kileksika za mizizi iliyopanuliwa kama zinavyotokea katika matumizi halisi ya lugha. Kwa lengo hili tunapendekeza katika sehemu hii njia ya nusu-otomatiki inayotegemea korasi ya kutolea habari mpya za msamiati kuhusu vitenzi.

Kwa mfano, SAC (matoleo sambamba ya Kiingereza na Kizulu) ambayo yamepangwa kwa sentensi hutumika. Ilichaguliwa kwa sababu kuu nne: kwanza, inapatikana kwa umma katika lugha zote rasmi za Afrika Kusini, pili, inadhaniwa kuwa imehakikishwa ubora wake kwa kitaalamu, tatu, kwa asili yake ni yenye muundo mzuri na inafaa kwa upangaji sambamba sahihi wa sentensi, na nne, inatumia lugha ya kisasa ya rasmi. Nia ni kwamba mchakato huu uendelee kadiri korasi sambamba mpya zinavyopatikana wakati unaofaa.

Utoaji wa habari za msamiati ya lugha mbili kutoka kwa bitexts 14 una historia ndefu. Tiedemann (2011) hutoa muhtasari wa mbinu ambazo zinaweza kutumika kwa madhumuni haya. Ingawa anazingatia mbinu za takwimu za usawazishaji wa maneno, pia anajadili kwa ufupi idadi ya mbinu zisizo za takwimu za utoaji wa msamiati kutoka kwa bitexts (Tiedemann 2011: 100-102). Ingawa mpangilio wa moja kwa moja wa maneno "ni kelele mno kuwa na manufaa kwa uchunguzi wa ubora", mbinu hizi zisizo za takwimu "huzingatia utoaji wa tafsiri zinazoaminika zinazolingana", kwa kawaida zikisisitiza viungo vya usahihi wa juu kati ya maneno na vitengo vya maneno mengi.

Njia ambayo tunafuata katika makala hii inaweza pia kuonekana kama mbinu isiyo ya takwimu inayolenga ushabaha wa juu.

Mizizi mipya ya vitenzi msingi husababisha kushindwa kwa uchanganuzi wa kimofolojia. Kwa kuwauliza wazungumzaji na kwa kuchunguza kila mojawapo ya hitilafu hizi, mizizi mipya ya msingi hujulikana na kuongezwa kwenye ZulMorph, pamoja na visawe vyake vya tafsiri kwa Kiingereza. Vile vile, tungeweza kutumia toleo la kukadiria la ZulMorph kwenye kushindwa na kwa njia hii kupata wagombea wapya wa mizizi ya kitenzi. Hizi pia zinahitaji kuwekwa chini ya ukaguzi wa lugha wa binadamu kabla ya kuongezwa kwenye ZulMorph. Kutokea kwa mpangilio mpya wa kitenzi hutambulishwa katika uchambuzi wa kisarufi wa kitenzi kama [NEW]. Mfuatano kama huo kisha hukaguliwa kwa mkono na kuongezwa kwenye ZulMorph, kama ilivyoelezwa katika Sehemu 5. Kwa mafuatano yaliyothibitishwa ya ziada kwa mizizi fulani ya vitenzi msingi, mchakato huo hufuatiwa kimsingi.

Ili kutoa maana mpya (zilizoleksikalishwa) na mizizi (iliyopanuliwa) kama inavyotokea katika matumizi halisi ya lugha, tunatumia bitexts — ndipo korasi sambamba iliyopangwa kwa sentensi inapochukua jukumu kuu. Kwa kila sentensi tunaweza kuendelea kama ifuatavyo:

2. Fanya uchanganuzi wa kimofolojia wa sentensi ya Kizulu, ukitumia ZulMorph.

3. Tenganisha vitenzi katika sentensi ya Kiingereza kwa kutumia lebo za POS, na mizizi ya kitenzi na viunganishi vyake katika sentensi ya Kizulu kwa kutumia lebo za uchanganuzi wa kimofolojia kwa mzizi wa kitenzi na kiunganishi chake cha kitenzi, na kulinganisha hizi (lebo za POS na lebo za kimofolojia). Hii inahusisha moja kwa moja lemma ya Kiingereza, yaani, maana mpya (iliyoingizwa katika kamusi), ambayo ni sawa yetu ya tafsiri kwa jozi mpya ya maana ya neno la Kizulu, na mzizi (ulioongezwa) wa kitenzi cha Kizulu, lemma ya Kizulu katika jozi yetu mpya ya maana ya neno.

4. Ongeza habari kwenye ZulMorph ili ijumuishe jozi mpya ya maana ya neno la Kizulu.

Katika mchakato huu wa nusu-otomatiki, hatua 1 na 2 zinafanywa kwa otomatiki, wakati hatua 3 na 4 bado zinahitaji mchango wa binadamu.

Mifano maalum ambayo imechujwa kwa njia hii inaonyeshwa katika Majedwali 2-6 17.

Katika Jedwali 2 tunaonyesha jinsi maana mpya iliyoleksikalishwa 'impart' ilivyogunduliwa kwa -dlulis- katika mchakato wa usawazishaji wa vitenzi. Katika sentensi <s103> 18, kitenzi cha Kiingereza 'impart' kinashikamana na mzizi uliopanuliwa wa kitenzi cha Kizulu -dlulis-, na kuunda nyongeza mpya iliyoleksikalishwa kwa yale yaliyoorodheshwa tayari kwa -dlulisa katika ZED (1964: 162), yaani 'cause to pass; carry past, send past …'. Usawazishaji wa vitenzi kati ya maana mpya iliyoleksikaliwa 'impart' na lemma ya Kizulu dlulis kwa hivyo inasababisha jozi mpya ya maana ya neno (dlulis, impart).

p17-01.png

Jedwali 2: Ulexikalisaji mpya wa lemma ya Kizulu dlulis

Jedwali 3 linaonyesha usawazishaji wa vitenzi kati ya maana iliyoleksikaliwa mpya 'limit' na lemma ya Kizulu nciphis ili kuunda jozi mpya ya maana ya neno (nciphis, limit). Kitenzi cha Kiingereza 'limit' katika sentensi <s286> kinaunganishwa na mzizi uliopanuliwa wa kitenzi cha Kizulu -nciphis- na hutoa nyongeza mpya iliyoleksikalishwa kwa zile zilizoorodheshwa kwa -nciphisa katika ZED (1964: 532): 'diminish; make small, less; minimize'.

p18-01.png

Jedwali 3: Ulexikalisaji mpya wa lemma ya Kizulu nciphis

Mpangilio wa kitenzi kati ya maana mpya iliyotolewa ya 'register' na mzizi uliopanuliwa wa kitenzi cha Kizulu -bhalis- unaonyeshwa katika Jedwali 4. Jozi mpya ya maana ya neno (bhalis, register) inatengenezwa kwa uwezekano wa kujumuishwa katika kamusi (k.m. ZED, na isiZulu.net) ambapo -bhalisa bado haijajumuishwa kama kidahizo. Inabainika hata hivyo, kuwa SZD (1969: 309) inajumuisha -bhalisa kama kidahizo chenye maana 'weka jina kwenye orodha ya kusubiri', wakati OZSD (2010: 18) kwa kweli inaorodhesha -bhalisa yenye maana 'register'.

p18-02.png

Jedwali 4: Ulexikalisaji mpya wa lemma ya Kizulu bhalis

Katika jedwali la 5 inaonekana wazi jinsi maana mpya ya kileksikali 'affirm' ilivyotambuliwa kwa lemma ya Kizulu qinisekis katika mchakato wa mpangilio wa kitenzi. Katika sentensi <s51> kitenzi cha Kiingereza 'affirm' kinaunganishwa na mzizi wa kitenzi cha Kizulu -qinisekis-, na kuunda nyongeza mpya ya kileksikali kwa zile zilizoorodheshwa tayari kwa -qinisekisa katika OZSD (2010: 198): 'hakikisha; jihakikishie'. Kwa hivyo, upatanishi wa vitenzi kati ya maana mpya iliyoingia katika msamiati 'affirm' na lemma ya Kizulu qinisekis husababisha jozi mpya ya maana ya neno (qinisekis, affirm), ambayo pia inaweza kustahili kujumuishwa katika kamusi kama ZED, ambapo -qinisekisa bado haijaorodheshwa kama kidahizo. Mchakato huo huo unatumika kwa tukio la mzizi uliopanuliwa wa kitenzi cha Kizulu -qinisekis kama inavyotokea katika <s45> na < s157> mtawalia, na kusababisha jozi mbili za ziada za maana ya neno (qinisekis, ensure) na (qinisekis, secure).

p19-01.png

Jedwali 5: Ulexikalisaji mpya wa lemma ya Kizulu qinisekis

Mfano katika Jedwali 6 unaonyesha upangaji sambamba wa vitenzi kati ya maana mpya iliyoleksikalishwa 'refer back' na lemma ya Kizulu buyisel inayosababisha jozi mpya ya maana ya neno (buyisel, refer back). Kitenzi cha Kiingereza 'refer' pamoja na kielezi chake (RB) 'back' katika sentensi <s364> huunganishwa na mzizi uliopanuliwa wa kitenzi cha Kizulu -buyiseland na hutoa nyongeza mpya ya kileksikali kwa zile zilizoorodheshwa tayari kwa -buyisela katika ZED (1964: 96), yaani 'restore to; return to … make amends to; replace for or by … retaliate … fill up again (as river)'. Neno hili pia linapatikana katika OZSD (2010: 22) ambapo -buyisela limeorodheshwa na maana ya 'kurudi; kurudisha … kurejesha (kwa)'. Mfano mwingine unaithibitisha jozi hii mpya ya maana ya neno hutokea katika <s766> ya SAC, yaani:

… referring a Bill back to the National Assembly …

… ukubuyisela uMthethosivivinywa emuva ePhalamende …

p20-01.png

Jedwali 6: Ulexikalisaji mpya wa lemma ya Kizulu buyisel

Hatimaye, majadiliano ya jinsi bitext iliyochaguliwa na mchakato wa nusu-kiautomatiki vilivyotumika kugundua taarifa mpya za msamiati yamekamilika kwa kuzingatia mifano zaidi katika Jedwali 7 (mzizi mpya), 8 (mfululizo mpya wa upanuzi) na 9 (uleksikalishaji mpya).

p20-02.png

Jedwali 7: Mzizi mpya -chibiyel uliotambuliwa kutoka kwenye korasi ya lugha mbili ya SAC yenye maneno sambamba

p20-03.png

p21-01.png

Jedwali 8a: Mfuatano mpya wa upanuzi -is-an-for -xoxilitokana na korasi ya lugha mbili ya SAC yenye sambamba

p21-02.png

Jedwali 8b: Mfuatano mpya wa upanuzi -ek-el-w- kwa -hlinzilitolewa kutoka korasi ya SAC ya lugha mbili

p21-03.png

Jedwali 9a: Ulexikalisaji mpya wa -shicilel uliotambuliwa kutoka kwenye korasi ya lugha mbili ya SAC yenye maneno sambamba

p22-01.png

Jedwali 9b: Ulexikalisaji mpya wa -khankas uliotambuliwa kutoka kwenye korasi ya lugha mbili ya SAC yenye maneno sambamba

## 7. Hitimisho na Kazi za Baadaye

Tumeshaonyesha jinsi ZulMorph, kichanganuzi cha kimorfolojia cha hali kikomo kilichotengenezwa kwa mikono na kinachofunika eneo kubwa kwa lugha ya Kizulu, pamoja na korasi ndogo ya Kiingereza–Kizulu inayopatikana kidijitali, yaani Katiba ya Afrika Kusini (SAC), ambayo ni hati rasmi ya daraja la juu kabisa, iliyotafsiriwa kwa lugha zote rasmi, inavyoweza kuongeza semantiki ya msamiati wa Kizulu kwa kutumia Kiingereza kama lugha egemeo.

Ingawa njia yetu ya kuboresha ZulMorph kuzalisha jozi za maana ya maneno ya Kizulu inatumika kwa kategoria zote za maneno, makini yetu ilikuwa kwenye kitenzi kama kategoria ya maneno yenye utata zaidi wa kimorfolojia katika Kizulu. Utata huu unatokana hasa na (mfululizo wa) viambishi vya kitenzi vinavyoongezwa kama viambishi vya mwisho kwenye mzizi wa kitenzi msingi ili kuzalisha maana yaliyobadilishwa au mapya ya kitenzi. Tulibaini kuwa ingawa kichanganuzi cha kimorfolojia kinaweza kutoa uchambuzi sahihi wa kimorfolojia wa miundo ya vitenzi vya Kizulu, uchambuzi huu hautoi habari nyingi kuhusu maana ya kitenzi. Hii ni kizuizi kikubwa kwa uelewa wa kompyuta wa maana ya kitenzi cha Kizulu, na kwa hivyo pia kwa matumizi kama vile, kwa mfano, utoaji wa habari kutoka kwa maandishi ya Kizulu, kujibu maswali katika na kutoka kwa Kizulu, tafsiri ya mashine kati ya Kizulu na lugha nyingine yoyote na uzalishaji wa lugha ya asili ya Kizulu. Katika makala hii tumewasilisha LKB ya Kizulu ambayo inatumia lugha ya Kiingereza yenye rasilimali nyingi kama lugha ya msingi katika kukabiliana na changamoto hii.

Ni muhimu kutambua kwamba kwa lugha kama Zulu (mchanganyiko wa mofolojia na chini ya rasilimali) mbinu za takwimu na kujifunza mashine bado hazijatoa matokeo sahihi ya kutosha kwa maombi yaliyotajwa hapo juu. Uzoefu wa hivi karibuni umethibitisha kuwa kujenga korasi za elektroniki za ubora wa juu zinazohitajika, zenye ukubwa wa kutosha kwa Zulu, imeonyeshwa kuwa ngumu na gharama kuliko kutengeneza ZulMorph kwa mikono. Hii ni wazi kutokana na ukweli kwamba ZulMorph kweli ipo wakati hakuna njia ya takwimu inayotegemea korasi ya mofolojia (ya kitenzi) ya kompyuta ya Zulu ambayo, hadi sasa, imetoa matokeo yanayolingana na hayo ya ZulMorph. Ni maoni yetu kwamba LKB ya Zulu ambayo tumeripoti katika makala hii ina uwezo wa kutumika kama sehemu muhimu na mpya katika mifumo ya mchanganyiko ya siku zijazo (mchanganyiko thabiti wa kutengenezwa kwa mikono, kulingana na kanuni, takwimu na njia za ujifunzaji wa mashine zinazotegemea data) kwa semantiki ya msamiati wa Zulu.

Sehemu ya msingi ya mchango wetu ni mbili:

uboreshaji wa ZulMorph ili kuunda LKB kubwa ya msingi kwa Kizulu ambayo, kwa kitenzi chochote cha ingizo, hutoa jozi ya maana ya neno inayojumuisha lemma ya Kizulu ya kitenzi (hapa mzizi uliopanuliwa) na maana yake (hapa sawa ya tafsiri yake ya Kiingereza). Maana yake imefanyizwa kulingana na maana ya mzizi na maana inayoweza kutabiriwa ya mipanuko ya kitenzi chake;

njia iliyopendekezwa ya nusu-otomatiki inayotegemea korasi ambapo zana za NLP zilizopo, yaani TreeTagger na ZulMorph, pamoja na bitext katika umbo la korasi sambamba ya Kiingereza–Kizulu iliyopangwa kwa sentensi na inayopatikana kidijitali, zinatumika kuonyesha mizizi mipya ya vitenzi, mifuatano mipya ya upanuzi na uleksikalishaji mpya wa vitenzi vilivyopo na upanuzi wake ili kuongezwa kwenye LKB ya Kizulu.

Kazi ya siku zijazo inaweza kujumuisha kuongeza utaratibu wa mchakato huo huku pia kueneza mchakato huo hadi katika makundi mengine ya maneno ili kutoa LKB ya Kizulu yenye maelezo zaidi. Tunatarajia pia kutumia korasi sambamba zaidi za Kiingereza–Kizulu katika nyanja mbalimbali kadiri zinavyopatikana ili kupanua ZulMorph na LKB ya Kizulu, na hatimaye kujaribu matumizi ya LKB ya Kizulu katika baadhi ya matumizi yaliyotajwa. Kwa muda mrefu, tunaweza kufikiria kukuza LKB kwa lugha nyingine ambazo vichanganuzi vya kimorfolojia vya hali kikomo vinapatikana.

## Maelezo ya mwisho

1. Umbo la kawaida au linaloitwa umbo la kunukuu kwa umbo la nje la neno. Kwa mfano, write ni lemma ya aina za uso writes, wrote na written (cf. Sehemu 3).

2. Angalia, kwa mfano, Gurevych et al. (2016: 1)

3. Ulexikalisaji pia umejadiliwa kwa undani katika sehemu zinazofuata.

4. Kwa ajili ya urahisi, mzizi wa kitenzi ukifuatiwa na upanuzi mmoja au zaidi, huitwa mzizi uliopanuliwa katika makala hii.

5. Pia tazama. De Schryver (2010: 178).

6. Neno linachukuliwa kuwa umbo la uso la neno kama linavyopatikana katika sentensi au usemi; lemma ni umbo maalum la kisarufi la neno, mara nyingi pia linaitwa umbo la kutaja au umbo la msingi la kikanoni; ulemishaji ni mchakato wa kuunganisha neno na lemma; maana ni uashiriaji, kitu rejelewa, au dhana inayohusishwa na neno; na kisawe cha tafsiri ni neno au msemo unaolingana katika lugha nyingine (angalia, kwa mfano, Jurafsky na Martin 2009: 645; Gurevych et al. 2016: 1).

7. Princeton University "About WordNet." WordNet. Princeton University. 2010. <http:// wordnet. princeton.edu>

8. Kwa Kiingereza, umbo la msingi la kawaida la kitenzi (travel, travels, travelling, travelled) ni 'travel'.

9. Ingawa tunatumia mstari wa kati (-) kwa uthabiti kuonyesha mipaka ya mofimu, tunaona lemma kama kitu kinachoweza kuwa peke yake katika muktadha wa jozi ya maana ya neno na kwa hiyo dhana ya mpaka wa mofimu si muhimu na kwa hiyo haionyeshwi.

10. Mjadala wa matumizi kama hayo unaanguka nje ya wigo wa makala hii.

11. Maelezo ya kina ya lugha lexc na xfst inaanguka nje ya wigo wa makala. Msomaji anayehisi nia ya kujifunza zaidi anaelekezwa kwa Beesley na Karttunen (2003).

12. Alama za diakritiki za bendera zinatoa njia nyepesi ya kuweka na kuunganisha vipengele ili kuboresha usahihi wa uigaji na ufanisi wa muda wa utekelezaji. Matumizi maalum ni kutekeleza utegemezi tofauti na kugusia tabia ya morphotactic isiyo ya kawaida (angalia Beesley na Karttunen 2002 kwa maelezo kamili). Katika lexc na xfst, alama za bendera za diakritiki ni alama za herufi nyingi zenye tahajia maalum: @operator.feature.value@ na @operator.feature@ ambapo opereta ni P (kuweka upya chanya), N (kuweka upya hasi), R (jaribio la kuhitaji), D (jaribio la kuzuia), C (kufuta kipengele) na U (jaribio la kuunganisha). Vipengele na thamani zinaelezewa na mtumiaji. Katika ZulMorph, diakritiki za bendera hutumika kwa kiasi kikubwa ili, miongoni mwa mambo mengine, kuiga mfumo wa ngeli za nomino za Kizulu (Bosch na Pretorius 2002; Pretorius na Bosch 2003), utegemezi wa umbali mrefu (Pretorius na Bosch 2008), taarifa za aina za maneno na aina nyingi za vikwazo vya morphotactic vinavyotumika katika Kizulu. Katika makala hii, makusudi ni kuzingatia matumizi yao ya kuandika kila mzizi wa kitenzi msingi kwa mfuatano wake wa maeneo yanayothibitishwa na yaliyothibitishwa.

13. Lebo za kimorfolojia, zilizowekwa ndani ya [ na ], zimeorodheshwa katika Kiambatisho E.

14. Neno bitext awali lilirejelea "nyaraka pamoja na tafsiri zake kwa lugha nyingine ili kutumika katika utafiti wa tafsiri. Tangu wakati huo, bitexts zimevutia umakini mwingi katika jamii kubwa zaidi yenye matumizi mengi mengine yaliyomo akilini. Kwa hivyo, sasa ni kawaida kuruhusu neno bitext kurejelea masafa pana zaidi ya rasilimali sambamba, si nyaraka asilia na tafsiri zao moja kwa moja tu. … Sifa muhimu ya bitext ni sifa kwamba kuna aina fulani ya uhusiano kati ya maandishi mawili yaliyoshikamana, kwa mfano, usawa wa tafsiri." (Tiedemann 2011: 1)

15. http: //www.cis.uni-muenchen.de/~schmid/tools/TreeTagger/

16. Istilahi za TreeTagger

17. Lebo za POS za Kiingereza zipo http: //www.cis.uni-muenchen.de/~schmid/tools/TreeTagger/ data/Penn-Treebank-Tagset.pdf na lebo za Kizulu zinatolewa katika Kiambatisho E.

18. Kwa mfano, nambari <s103> inarejelea sentensi 103 katika bitext.

19. Idadi iliyo katika mabano baada ya mzizi inatoa idadi ya vidahizo vilivyoleksikalishwa, kama ilivyorekodiwa na Doke na Vilakazi (1964).

20. Nambari za ngeli zimeongezwa kwenye lebo kama [c] ambapo c ni nambari ya ngeli. Kwa mfano, [BPre][5] inamaanisha kiambishi cha msingi cha darasa la 5.

## Maelezo

1 Fanya uainishaji wa aina za maneno (POS) wa sentensi ya Kiingereza. Kwa lengo hili tulitumia TreeTagger 15 .

## Marejeo

Dictionaries and Corpora ISZ = Mbatha, M.O. (Ed.). 2006. Isichazamazwi SesiZulu. Pietermaritzburg: New Dawn Publishers.

OZSD = De Schryver, G.-M. (Ed.). 2010. Oxford Bilingual School Dictionary: Zulu and English / Isichazamazwi Sesikole Esinezilimi Ezimbili: IsiZulu NesiNgisi. Cape Town: Oxford University Press Southern Africa.

SAC = South African Constitution. Available at: http://www.justice.gov.za/legislation/constitution/SAConstitution-web-eng.pdf and http://www.constitutionalcourt.org.za/site/theconstitution/thetext.htm.

SZD = Dent, G.R. and C.L.S. Nyembezi. 1969. Scholar's Zulu Dictionary. Pietermaritzburg: Shuter & Shooter.

ZED = Doke, C.M. and B.W. Vilakazi. 1964. Zulu–English Dictionary. Second Edition. Johannesburg: Witwatersrand University Press. isiZulu.net. http: //isizulu.net Other literature

Beesley, K.R. and L. Karttunen. 2003. Finite State Morphology. Stanford: CSLI Publications.

Bosch, S.E. and L. Pretorius. 2002. The Significance of Computational Morphological Analysis for Zulu Lexicography. South African Journal of African Languages 22(1): 11-20.

Bosch, S.E. and L. Pretorius. 2006. A Finite-state Approach to Linguistic Constraints in Zulu Morphological Analysis. Studia Orientalia 103: 205-227.

Chabata, E. 1998. Using the Predictability Criterion for Selecting Extended Verbs for Shona Dictionaries. Lexikos 8: 140-153.

De Schryver, G.-M. 2010. Revolutionizing Bantu Lexicography — A Zulu Case Study. Lexikos 20: 161-201.

Doke, C.M. 1973. Textbook of Zulu Grammar. Sixth Edition. Cape Town/Johannesburg: Longman Southern Africa.

Faruqui, M. 2016. Diverse Context for Learning Word Representations. Ph.D. Thesis. Pittsburgh, PA: Language Technologies Institute, School of Computer Science, Carnegie Mellon University.

Gurevych, I., J. Eckle-Kohler and M. Matuschek. 2016. Linked Lexical Knowledge Bases: Foundations and Applications. Synthesis Lectures on Human Language Technologies. Morgan & Claypool.

Hulden, M. 2009. Foma: A Finite-state Compiler and Library. Proceedings of the EACL 2009, Demonstrations Session: 29-32, Athens: Association for Computational Linguistics.

Jurafsky, D. and J.H. Martin. 2009. Speech and Language Processing. Second Edition. New Jersey, USA: Pearson Education.

Kosch, I.M. 2006. Topics in Morphology in the African Language Context. Pretoria: Unisa Press.

Lazaridou, A., M. Marelli, R. Zamparelli and M. Baroni. 2013. Compositionally Derived Representations of Morphologically Complex Words in Distributional Semantics. Proceedings of the 51st Annual Meeting of the Association for Computational Linguistics, Sofia, Bulgaria, August 4–9 2013: 1517-1526. Association for Computational Linguistics.

Paradis, C. 2012. Lexical Semantics.

Chapelle, C.A. (Ed.). 2012. The Encyclopedia of Applied Linguistics: 3357-3356. Oxford: Wiley-Blackwell.

Poulos, G. and C.T. Msimang. 1998. A Linguistic Analysis of Zulu. Cape Town: Via Afrika.

Pretorius, L. and S.E. Bosch. 2003. Finite-State Computational Morphology: An Analyzer Prototype for Zulu. Machine Translation. Special Issue on Finite-state Language Resources and Language Processing 18: 195-216.

Pretorius, L. and S. Bosch. 2008. Containing Overgeneration in Zulu Computational Morphology. Southern African Linguistics and Applied Language Studies 26(2): 209-216.

Tiedemann, J. 2011. Bitext Alignment. Synthesis Lectures on Human Language Technologies, May 2011 (doi: 10.2200/S00367ED1V01Y201106HLT014).

Van Eeden, B.I.C. 1956. Zoeloe-grammatika. Stellenbosch/Grahamstown: Die Universiteitsuitgewers en -Boekhandelaars.

Wilkes, A. 1971. Agtervoegsels van die werkwoord in Zulu. Unpublished Doctoral Thesis. Johannesburg: Rand Afrikaans University.

Addendum

## Kiambatisho A: Mfano wa hati ya lexc kwa mzizi wa kitenzi -hamb- 'kwenda, safari'

p27-01.png

Kiambatisho B: Idadi na mzunguko wa mfuatano wa upanuzi katika kumbukumbu 28 477 za msamiati katika ZulMorph

p28-01.png

Kiambatisho C: Mizizi ya vitenzi msingi yenye mfuatano zaidi wa upanuzi

p29-01.png

Nyongeza D: Mizizi ya kitenzi cha msingi yenye mifuatano mirefu zaidi

p30-01.png

Kiambatisho E: Seti ya lebo za mofimu za ZulMorph (lebo zinazotokea katika mifano pekee zimetolewa)

p31-01.png
