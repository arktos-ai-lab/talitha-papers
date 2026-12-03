> Machine translation (sw) of "Lexicon and Rule-based Word Lemmatization Approach for the Somali Language" by Shafie Abdi Mohamed, Muhidin Abdullahi Mohamed, https://arxiv.org/abs/2308.01785, licensed Creative Commons Attribution 4.0 International (https://creativecommons.org/licenses/by/4.0/). Translation by Ernst van Gassen (Arktos AI Lab), made with open models (fix-deepseek-v4-pro, glossary, madlad-7b, opus-mt, qwen3.6-27b); checked against the original by automated review, and sentences with errors were replaced by another open-model translation; not reviewed by a human; changes were made.

## MSAMIATI NA ULEMISHAJI WA MANENO UNAOTEGEMEA KANUNI KWA LUGHA YA KISOMALI

Shafie Abdi Mohamed, Muhidin Abdullahi Mohamed

**Taasisi**  
Shafie Abdi Mohamed⋄, Muhidin Abdullahi Mohamed⋆,⋄  
⋄ Center for Graduate Studies, Jamhuriya University, Mogadishu, Somalia  
⋆ Operations and Information Management, Aston University, Birmingham, UK  
, 

## MUHTASARI

Ulemishaji ni mbinu ya Uchakataji wa Lugha Asilia (NLP) inayotumika kurekebisha maandishi kwa kubadilisha miundo ya kimofolojia ya maneno kuwa mizizi yake. Inatumika kama hatua ya msingi ya usindikaji wa awali katika kazi nyingi za NLP ikiwemo uorodheshaji wa maandishi, upataji wa habari, na kujifunza kwa mashine kwa NLP, miongoni mwa vingine. Makala hii ni ya kwanza katika kuendeleza ulemishaji wa maandishi kwa lugha ya Kisomali, lugha yenye rasilimali chache yenye matumizi madogo sana au yasiyopo kabla ya mbinu na seti za data za NLP. Tunatengeneza hasa msamiati na kilemishaji kinachotegemea sheria kwa maandishi ya Kisomali, ambayo ni hatua ya mwanzo kwa mfumo kamili wa ulemishaji wa Kisomali kwa kazi mbalimbali za NLP. Kwa kuzingatia sheria za kimofolojia za lugha, tumetengeneza msamiati wa awali wenye maneno 1247 ya mzizi na maneno 7173 yanayohusiana kimnyambuliko, uliojazwa sheria za kurejesha maneno yasiyopo katika msamiati huo. Tumejaribu algoriti hiyo kwenye hati 120 za urefu tofauti ikiwemo makala za habari, machapisho ya mitandao ya kijamii, na ujumbe wa maandishi. Matokeo yetu ya awali yanaonyesha kwamba algoriti inapata usahihi wa asilimia 57 kwa nyaraka ndefu kiasi (mfano makala kamili za habari), asilimia 60.57 kwa dondoo za makala za habari, na usahihi mkubwa wa asilimia 95.87 kwa maandishi mafupi kama vile ujumbe wa mitandao ya kijamii.

## 1 UTANGULIZI

Inakadiriwa kuwa idadi ya watu zaidi ya milioni 22, hasa katika Somalia, Djibouti, Kenya, Ethiopia, Uingereza, Marekani, na Ulaya huzungumza lugha ya Kisomali. Inajulikana sana kwamba hakuna namna ambayo mtu anaweza kuelewa na kupata habari vizuri zaidi kuliko kutumia lugha yake mwenyewe, hata hivyo, kuna vizuizi vikubwa vya kidijitali vinavyohusishwa na lugha ya Kisomali vinavyoizuia isishiriki kikamili katika ulimwengu wa leo wa kidigitali. Kwa mfano, Kisomali ni lugha yenye rasilimali chache, ambayo inamaanisha kuwa kuna seti za data chache sana au hakuna kabisa zinazopatikana kwa utafiti na matumizi ya AI kama tafsiri, unukuzi, uainishaji, uigaji wa lugha, na wengine wengi. Jambo hili huwaweka watu wanaozungumza Kisomali katika hali mbaya na kuwazuia kutumia teknolojia muhimu kama hii ya AI na NLP. Kwa hivyo, utafiti wa awali katika makala hii utakuwa hatua ya mwanzo katika kukabiliana na vikwazo hivi kwa kuanzisha ulemishaji kwa lugha ya Kisomali na ujenzi wa msamiati kwa kazi hii.

Ulemishaji ni mbinu ya NLP ya kubadilisha maneno yenye mzizi mmoja kuwa umbo lao la msingi. Kuna njia tofauti zinazoweza kutumika kutafuta maneno ya msingi, kwa mfano, kwa kutumia kanuni, njia ya kutafuta kama kamusi, au mchanganyiko wa njia zilizotajwa hapo juu. Mbinu tofauti za NLP na mbinu za ulemishaji zimependekezwa na seti za data zimeundwa kwa lugha kuu nyingi zilizoendelea, kama vile Kiingereza na Kifaransa, lakini rasilimali kama hizo hazipatikani kwa lugha nyingi zenye uhaba wa rasilimali ikiwemo Kisomali na ndipo umuhimu wa utafiti huu unapojitokeza.

Katika kazi hii, tunachunguza tatizo la ulemishaji katika lugha ya Kisomali ili kukuza mbinu ya kusanifisha maneno yanayotokana na mizizi ileile. Utafiti huu unalenga hasa ulemishaji wa "MAXAA TIRI", ambayo ni lahaja kuu na ya maandishi ya Lugha ya Kisomali. Lengo kuu la kilemishaji ni kutoa mizizi yenye maana kutoka kwa maumbo yao yaliyobadilika kwa kutumia mbinu za kuangalia na za kikanuni. Kwa maneno mengine, tulijenga njia mbili za kupata maneno ya mizizi: moja inayotegemea msamiati au kamusi (yaani, kutafuta maneno katika kamusi) na nyingine inayotegemea kanuni (kutazama mwanzo wa neno na kuamua mzizi wa neno lililotolewa). Kwa njia inayotegemea msamiati, tulijenga kamusi ya awali iliyojengwa kwenye uhusiano wa kimofolojia wa lemma za maneno na maumbo yake yaliyobadilika. Hatimaye, mbinu za pamoja za msamiati na zinazotegemea kanuni zinatumika kwa seti ya data ya majaribio, na kufikia usahihi wa wastani wa ulemishaji wa zaidi ya 95% kwa nyaraka fupi. Utendaji huu unaonyesha kuwa kuna uwezekano wa kukuza Kilemishaji kamili cha Kisomali kwa kupanua msamiati na kuimarisha kanuni. Maneno 'kamusi' na 'msamiati' yanatumika kwa kubadilishana katika muktadha wa makala hii.

Mchango wa kazi hii ni wa aina tatu:

1. Kwanza, tumetengeneza msamiati wa awali wa Kisomali kwa ajili ya ulemishaji wa maneno kwa kuzingatia sheria za kimofolojia za lugha.

2. Pili, tumebuni seti ya sheria kwa ajili ya kurekebisha maneno ambayo hayamo katika kamusi na kuendeleza algoriti ya ulemishaji wa neno la Kisomali iliyojengwa juu ya msamiati na sheria.

3. Tatu, tumepima algoriti hiyo kwenye nyaraka 120 za urefu mbalimbali, ikiwa ni pamoja na makala ya habari na machapisho ya mitandao ya kijamii, ili kukadiria utendaji wa algoriti iliyopendekezwa.

## 2 KAZI ZINAZOHUSIANA

Ulemishaji ni kazi ya NLP iliyochunguzwa kwa kina kwa lugha zenye rasilimali nyingi ikiwa ni pamoja na Kiingereza, Kifaransa, na Kichina, lakini bado ni tatizo la utafiti lililo wazi kwa lugha zenye rasilimali chache kama Kisomali [11, 5, 6]. Zaidi ya hayo, mbinu za msamiati na za kanuni ni baadhi ya njia zinazotumika sana kwa ajili ya ulemishaji wa maneno, hasa kwa lugha zenye rasilimali chache. Kwa mfano, waandishi katika [10] walichunguza maendeleo ya algoriti za ulemishaji kulingana na kanuni za ikiwa-basi kwa lugha ya Kislovenia. Vile vile, Prathibha na Padma [12] walipendekeza algoriti ya ulemishaji inayotegemea kanuni kwa lugha ya Kikannada kwa kuchanganya kanuni za lugha na maneno ya mizizi yenye maana. Kwa upande mwingine, kazi ya Eger et. al. [4] ilifanya utafiti wa kulinganisha wa mbinu zinazotegemea msamiati kwa Kilatini na kugundua kuwa ulemishaji unaotegemea msamiati unaweza kufikia usahihi wa juu ukizingatiwa uwepo wa seti ya data yenye ukubwa mkubwa.

Utafiti mdogo sana umefanyika kuhusu matumizi ya mbinu za NLP katika lugha ya Kisomali au ujenzi wa seti za data zinazohusiana. Katika mojawapo ya tafiti chache sana zinazohusiana, Mohammed [7] anachunguza tatizo la uwekaji lebo wa aina za maneno (POS) kwa lugha ya Kisomali kwa kutumia mbinu za kitakwimu na za ujifunzaji wa mashine. Kazi hiyo inaripoti kuwa kiainishaji cha aina za maneno cha Kisomali kilichotangazwa kilifikia usahihi wa juu wa 87.51% katika majaribio ya uthibitishaji mtambuko wa mara kumi. Aidha, kazi ya Abdillahi, et. al. [1] inatoa utafiti juu ya transkripsi ya kiotomatiki ya lugha ya Kisomali. Kazi yao inajenga korasi kutoka kwa sauti za audio za takriban masaa 10 ikifikia kiwango cha makosa ya maneno 21 (WER).

Katika utafiti mwingine muhimu wa hivi karibuni uliojengwa juu ya mifano iliyopo ya mafunzo ya awali, Adelani, et al. al. [2] walichunguza uwezekano wa kukuza mifano ya Tafsiri ya Mashine (MT) kwa lugha 16 za Afrika zenye rasilimali ndogo ikiwemo Kisomali. Matokeo ya utafiti huo yalipendekeza kwamba korasi ya tafsiri ya takriban jozi za sentensi elfu mbili inatosha kuendeleza modeli za MT kwa lugha zenye rasilimali chache kwa utendaji wa kuridhisha kwa kuboresha modeli zilizofunzwa awali. Pia kuna kazi nyingine kadhaa zinazohusiana ambazo zimechunguza mbinu za kupunguza uhaba wa data na upitishaji wa miundo iliyofunzwa awali kama vile BERT kwa lugha zenye rasilimali chache ikiwemo Kisomali [13, 3, 8, 9].

Kwa ufahamu wetu wote, hakuna kazi zozote za awali zilizofanywa kuhusu somo la ulemishaji kwa lugha ya Kisomali, jambo ambalo linafanya kazi hii kuwa ya kwanza ya aina yake katika kusanifisha maandishi yaliyoandikwa kwa Kisomali. Kwa hiyo, inafungua njia kwa utafiti zaidi juu ya uundaji wa rasilimali za NLP na mbinu kwa lugha ya Kisomali.

## 3 MBINU YA ULEMISHAJI INAYOPENDEKEZWA

Kielelezo 1 kinatoa kielelezo cha kiwango cha juu cha kilemishaji cha maneno ya lugha ya Kisomali kilichopendekezwa. Kama ilivyoonyeshwa, uundaji wa msamiati ni hatua ya kwanza ya mbinu ambayo vigezo vya kuoanisha mizizi na maneno yaliyotokana viliundwa kabla ya kuanza ukusanyaji halisi wa msamiati. Msamiati umepangwa katika jozi za ufunguo-thamani, ambapo vifunguo vinawakilisha maneno ya mizizi na thamani zikiwa na maumbo yaliyotokana na mizizi hiyo. Kwa sababu ya ukubwa mdogo wa msamiati ulioundwa katika kazi hii ya awali, tumebuni pia kanuni rahisi za kushughulikia maneno ambayo hayapatikani katika msamiati ili kuboresha usahihi wa kilemishaji. Kwa maneno mengine, ulemishaji uliopendekezwa ni mchakato wa hatua mbili (unaoonyeshwa na hatua ya 1 na hatua ya 2 katika Kielelezo 1). Katika hatua ya kwanza, algoriti hujaribu kulemisha neno fulani kwa kulitafuta katika msamiati uliojengwa na kutumia kanuni zilizoandikwa katika hatua ya 2 ikiwa neno la mzizi halipatikani katika kamusi.

p03-01.png

Kielelezo 1: Kilemishaji cha maneno ya Kisomali kinachopendekezwa kinachotegemea msamiati na kanuni

Ulemishaji uliopendekezwa katika kazi hii ni hasa kwa lahaja kuu ya Kisomali, "MAXAA TIRI". Ili kutekeleza ulemishaji, kwanza tunasoma hifadhidata ya msamiati iliyotayarishwa. Data iliyopakiwa kisha hubadilishwa kuwa muundo wa JSON ili kutuwezesha kuchakata zaidi msamiati na kupata maneno ya mizizi. Kabla ya kutoa lemma, tulitumia uchakataji wa awali wa data kama vile kuondoa alama za uakifishaji na stop words kwa sababu lengo la kilemishaji ni maneno muhimu. Hatimaye, tunatafuta maneno mizizi katika msamiati ulio na muundo wa JSON. Ikiwa umbo la msingi la neno fulani limepatikana katika msamiati, linarudishwa kama mzizi. Kwa maneno yasiyo na maingizo katika kamusi, sehemu inayotegemea kanuni ya algoriti hutumika kufanya ulemishaji wa neno. Ikiwa neno bado halijasawazishwa katika hatua hii, linatambuliwa kuwa halijatatuliwa, yaani, algoriti haikuweza kulilemisha.

## 3.1 MSAMIATI

Waandishi hao, ambao ni wasemaji wenyeji wa Kisomali, walikusanya fungu la kwanza la maneno yanayotumiwa sana katika maeneo kadhaa kama vile habari, michezo, na mitandao ya kijamii. Kisha, tulifanya mashauriano na wataalamu wa lugha katika Akademia ya Lugha ya Kisomali, tume inayodhibiti maendeleo na kueneza lugha ya Kisomali. Kutokana na mashauriano haya na wataalamu katika akademia, mbinu ya kimfumo kwa ajili ya kujenga jozi ya mzizi na maneno yaliyotokana iliwekwa, kwa kuzingatia sarufi ya lugha na mofolojia. Maneno yaliyokusanywa yalikuwa hasa ya sehemu mbili: kitenzi na nomino. Kulingana na mofolojia ya lugha ya Kisomali, vitenzi vingi vinaweza kubadilishwa kuwa maneno yake ya mzizi kwa kuyarudisha kwenye umbo la amri la kitenzi, kwa mfano, maneno "cabay" (alilewa, zamani), "cabaya" (anakunywa, endelevu), "cabid" (kunywa, nomino) yote yanaweza kubadilishwa kuwa neno la mzizi "cab" (kunywa sasa, amri). Mizizi mingine inayofanana kama "cun" (kula sasa), "laq" (kumeza sasa), inaweza kupatikana kwa njia ileile. Kwa kategoria ya nomino, asili ya nomino ni umbo la umoja, kwa mfano, maneno "dowladda" (serikali), "dowladdeena" (serikali yetu) yanaweza kupunguzwa kuwa lemma "dowlad" (serikali). Kila neno linaweza kuwa na maumbo tofauti yenye maana tofauti kutoka kwa neno la msingi, kwa mfano, tuangalie kuingia kwa kamusi kwa maneno ya msingi, "cab" na "bariis" pamoja na yale yaliyotokana nayo:

Mfano 1: ingizo la kitenzi cha msingi "cab" (kunywa):

cab:["caba","cabay","cabeen","caba","cab"]

Mfano 2: ingizo la nomino ya mzizi "bariis" (mchele):

bariis:["bariis","bariiska"]

Huenda ukaona kwamba maumbo yanayotokana na neno yanaonyeshwa na mabadiliko katika viambishi tamati. Tumejenga kamusi katika umbo la ufunguo na thamani kama ilivyoelezwa katika mifano hapo juu (angalia kipande katika Picha 2). Muundo huu husaidia katika utafutaji wa maneno ya msingi, yaani, ikiwa ufunguo utapatikana kwenye kumbukumbu, unarudishwa kama msingi na kupunguza utata wa muda wa algoriti. Imejengwa katika jozi hizo za maneno ya mzizi na maumbo yaliyotokana, seti ya data ya msamiati huhifadhiwa katika kamusi inayoweza kusomwa na mashine, ambayo inatafutwa kwa urahisi na kupanuliwa ikiwa maneno mapya na maumbo yake yaliyotokana yanahitaji kuongezwa. Wakati wa kuandika makala hii, msamiati wa mwisho ulikuwa na jumla ya vipashio msingi 8420 vikiwemo maneno 1247 ya mizizi na maneno yaliyotokana 7173. Kama kielelezo cha mpangilio wa msamiati kwa ujumla, Kielelezo 2 kinaonyesha sehemu ya msamiati wetu wa ulemishaji ikijumuisha maneno: "laq" (kumeza), "fur" (wazi), "ceel" (kisima), "geel" (ngamia), na viasili vyake vya kimofolojia.

p04-01.png

Picha 2: Mfano wa sehemu kutoka kamusi ya lemmatizesheni ya Kisomali

## 3.2 KANUNI

Ili kupanua msamiati uliolemishwa, tumetumia mbinu inayotegemea kanuni ambapo mzizi unabainishwa kutoka mwanzo wa maneno. Ikiwa umbo tofauti la neno la msingi linaloanza na mfuatano uliobainishwa ufuatiwe na mipisho kadhaa inayowezekana, basi kanuni inaweza kujengwa kuzunguka hili ili kurudisha neno la msingi. Kwa mfano, usemi wa kawaida "jil(c|ic|eec)\w∗" (au kanuni sawa ya "ikiwa-kisha-vinginevyo") hutumika kulemisha maumbo yaliyobadilika ya neno "jilci" (ambalo linamaanisha 'fafanua' au 'punguza ugumu' kwa Kisomali). Algorithm 1 hutoa muhtasari wa mchakato wa kutambua neno msingi kama ilivyopendekezwa katika kazi hii.

Algorithm 1: Pata maneno ya msingi kutoka kwa kamusi au kanuni zilizotolewa

p04-02.png

Msimbo-bandia katika Algorithm 1 unakamilisha Kielelezo 1 katika muhtasari wa jinsi utafutaji wa neno mzizi na utekelezaji wa sheria za ulemishaji unavyofanya kazi katika pendekezo hili. Maandishi ya ingizo huchakatwa awali kwanza (k.mf. kutenganisha maneno, kuondoa alama za uakifishaji na maneno ya kusimamisha, n.k.) kabla ya kutafuta maneno katika msamiati au kwa kanuni. Maneno ambayo hayawezi kupatikana katika kamusi elezo wala kawaida na sheria iliyoundwa ni classified kama unresolved maneno.

## 4 TATHMINI YA MAJARIBIO

Kama ilivyotajwa awali, njia ya ulemishaji iliyopendekezwa imejengwa kwenye msamiati uliotengenezwa wa mizizi 1247 na maumbo 7173 ya kubadilika kwa maneno yanayohusiana, na seti ya kanuni za kuongeza. Idadi ya maneno yanayotokana na kila mzizi katika msamiati ilianzia 2 hadi zaidi ya maneno 20 yanayotokana. Baadhi ya changamoto za msingi zinazokabili ujenzi wa msamiati ni pamoja na ukosefu wa data zozote zilizopo za kimofolojia kwa lugha ya Kisomali na ugumu wa kutathmini kwa usahihi ubora wa lemma na maneno yaliyotokana nazo.

Kwa majaribio, ili kupata mzizi wa neno fulani katika maandishi, utafutaji rahisi wa msamiati hutumika kwanza. Ikiwa neno halipatikani katika kamusi, hatua inayofuata ni kutafuta kwenye orodha ya kanuni za lemmatization zilizobuniwa. Mtumiaji wa algoriti hii kwa kawaida atatoa maandishi ya kupelekwa kwa algoriti hiyo, baada ya hapo maandishi hayo yatachakatwa awali na kurekebishwa kwa kutumia kilemishaji. Kipimo cha msingi kinachotumika kutathmini ufanisi wa kilemishaji kilichopendekezwa ni usahihi. Kipimo hiki kinahesabiwa kama uwiano wa maneno yaliyolemmatizwa kwa mafanikio kwa maneno yote tofauti ya ingizo-yaliyobadilishwa. Mlinganyo ufuatao unaonyesha hesabu ya usahihi wa ulemishaji katika kazi hii.

p05-01.png

Kisha, tunawasilisha seti za majaribio ili kutathmini ufanisi wa mbinu iliyopendekezwa ya ulemishaji kwa kuzingatia kipimo cha usahihi kilichotajwa hapo juu. Katika tathmini hii ya awali, tulikusanya hati 120 za majaribio za ukubwa tofauti, zikiwa zaidi kutoka katika nyanja za habari na mitandao ya kijamii. Seti ya data ya majaribio kisha huchakanywa awali kwa kuitenganisha kwa vitengo (tokenizing), na kuondoa alama za uakifishaji, maneno ya kusimamisha, na nakala zinazorudiwa. Hebu tutumie sentensi ya mfano kueleza jinsi kilemishaji kilichopendekezwa kinavyofanya kazi (nambari ya mfano inaendelea kutoka mifano ya awali iliyotumika katika makala hii).

Example 3 (Somali): Waxaan kula taliyey inuu casriyeeyo xirfadihiisa shaqo.

Nimemshauri ajadili ujuzi wake wa kazi.

p05-02.png

Kielelezo 3: Ulemishaji wa maneno katika mfano wa kielelezo (Mfano 3)

Kielelezo 3 kinaonyesha mchakato wa kusanifisha maneno katika Mfano 3. Hatua ya kwanza ya kutumia kilemishaji kwenye data ya majaribio, kama mfano huu, ni kuchakata maandishi mapema (angalia Kielelezo 1). Maneno "waxan" "waxan", "kula", "inuuuu" yanatambuliwa kama maneno na kuondolewa. Vile vile, nukta (".") inatambuliwa kama herufi maalum na kuondolewa. Maneno yenye rangi ya bluu ("tali", "casriyee", "xirfad") ni maneno ya msingi yaliyopatikana kutoka kamusi kwa maneno yanayolingana, wakati neno "xirfad" (kijani) halikupatikana katika kamusi lakini lilitatuliwa kwa sehemu ya algoriti inayotegemea kanuni.

Jedwali 1: Takwimu fupi za ulemishaji wa Mfano 3

p05-03.png

Takwimu za muhtasari wa ulemishaji wa sentensi ya Mfano 3 pia zimetolewa katika Jedwali 1. Katika hali hii, asilimia ya maneno yaliyosanifishwa kwa mfano ilifikia 100%, ambayo inamaanisha kuwa maneno yote ya maudhui (isipokuwa stop words na herufi maalum) yamelemishwa. Huenda hiyo ikatokana na ukweli kwamba hii ni hati fupi, sentensi ya maneno 8. Tofauti na takwimu za ulemishaji wa mfano huu, sehemu ya maneno katika hati yoyote ya kawaida ya maandishi (yaani, ndefu kuliko sentensi) kwa kawaida itabaki bila kutatuliwa - maneno ambayo algoriti inashindwa kuyalemisha katika hatua zote mbili.

Kwa ujumla na kama sehemu ya kutathmini mbinu iliyopendekezwa, tumepima algorithm kwenye nyaraka 120 za urefu mbalimbali ikiwa ni pamoja na makala za habari za jumla, na posts za mitandao ya kijamii. Kwa makala za habari, tumetumia dondoo (yaani, kichwa na aya 1-2 za kwanza) pamoja na makala kamili ili kuona athari ya urefu wa hati. Matokeo tulipata kwa ajili ya aina hizi tofauti hati ni muhtasari katika Jedwali 2. Alama #Docs, Avg Doc Len, na Avg Acc. katika jedwali zinawakilisha idadi ya nyaraka, wastani wa urefu wa hati katika maneno, na wastani wa usahihi wa ulemishaji. Kama ilivyoonyeshwa, matokeo yanaonyesha kwamba kanuni inapata usahihi mzuri kiasi wa 57% kwa nyaraka zenye urefu wa wastani (k.m. makala ya habari), 60.57% kwa dondoo za makala ya habari, na usahihi mkubwa wa 95.87% kwa maandishi mafupi kama vile ujumbe wa mitandao ya kijamii. Matokeo haya ya awali yanatia matumaini kwa lugha yenye rasilimali za awali za NLP zilizopungua sana au zisizotajika.

Jedwali 2: Matokeo ya majaribio ya algoriti ya ulemishaji

p06-01.png

Kutokana na matokeo haya, inaweza kufikiriwa kwamba msamiati uliotengenezwa na mbinu ya ulemishaji inayotegemea sheria hufanya kazi bora kwa nyaraka fupi za maandishi kama vile ujumbe wa mitandao ya kijamii. Kutokana na matokeo (taz. Jedwali 1), twaweza pia kuona kwamba maneno mengi hurekebishwa katika kiwango cha utafutaji wa kamusi, hasa inapokuja kwa maandishi mafupi na ya wastani. Hatimaye, maelezo ya utekelezaji ikiwa ni pamoja na kanuni ya chanzo, kamusi, na ukusanyaji wa seti za data za mtihani zinazotumika zinapatikana kwa umma kwa jamii ya utafiti kwenye ukurasa huu wa GitHub.

## 5 HITIMISHO NA KAZI ZA BAADAYE

Kazi hii ni ya kwanza ya aina yake kuchunguza lemmatization ya maandishi kwa lugha ya Kisomali. Inapendekeza msamiati na kilemishaji kinachotegemea kanuni kwa maandishi ya Kisomali, ambacho kinaweza kuzingatiwa kama sehemu ya kuanzia kwa mfumo kamili wa ulemishaji wa Kisomali na sehemu muhimu ya kazi nyingine za NLP. Kwa kuzingatia morfologia ya lugha ya Kisomali, tumetengeneza kwa mkono kamusi ya awali yenye mizizi 1247 na maneno 7173 yaliyotokana ili kutumika kama hifadhidata ya kutafuta kamusi kwa kazi ya lemmatization ya maneno. Zaidi ya hayo, tumetengeneza njia mbili za kupata maneno ya msingi: njia ya kutafuta inayotegemea kamusi (inayofikiwa kwa kutafuta katika kamusi), na inayotegemea kanuni (kutambua mizizi kulingana na usawazishaji wa mwanzo wa maneno). Hatimaye, tumefanya tathmini ya awali ya algoriti na kupata matokeo yanayovutia ikiwemo usahihi wa wastani wa lemmatization wa zaidi ya 95% kwa hati fupi. Hili lamaanisha kwamba uchunguzi huo umefikia kiwango kinachofaa cha usahihi, ukifungua njia ya utafiti zaidi katika kuwezesha lugha ya Kisomali na mbinu za NLP.

Kwa kuwa utafiti huu bado unafanyika na unawakilisha hatua ya kuanzia kwa kazi muhimu ya NLP na maendeleo ya rasilimali za msingi, una vikwazo vyake mwenyewe. Kwa hiyo, mpango wetu wa haraka wa baadaye ni kuboresha zaidi mbinu iliyopendekezwa ya ulemishaji kwa kuongeza ukubwa wa hifadhidata ya msamiati na kupanua sheria zilizotumika. Pia tutachunguza uwezekano wa kubuni mbinu ya kujenga kamusi ya lemmatization moja kwa moja kutoka kwa mkusanyiko wa lugha ya Kisomali.

## Maelezo

1 https://www.worlddata.info/languages

2 https://aga.so/so/

3 inapatana na mfuatano wa herufi za "jil" unaofuatwa na "c", "ic" au "eec", kisha na herufi nyingine

4 https://github.com/ShafieAbdi/SomaliLemmatizer

## MAREJEO

[1] Nimaan Abdillahi, Nocera Pascal, and Bonastre Jean-François. "Towards automatic transcription of somali language". In: les actes de Language Resource and Evaluation Conference (LREC). 2006, pp. 131–134.

[2] David Adelani et al. "A Few Thousand Translations Go a Long Way! Leveraging Pre-trained Models for African News Translation". In: Proceedings of the 2022 Conference of the North American Chapter of the Association for Computational Linguistics: Human Language Technologies. Seattle, United States: Association for Computational Linguistics, July 2022, pp. 3053–3070.

[3] Jesujoba O Alabi et al. "Adapting Pre-trained Language Models to African Languages via Multilingual Adaptive Fine-Tuning". In: Proceedings of the 29th International Conference on Computational Linguistics. 2022, pp. 4336–4349.

[4] Steffen Eger, Tim vor der Brück, and Alexander Mehler. "Lexicon-assisted tagging and lemmatization in Latin: A comparison of six taggers and two lemmatization methods". In: Proceedings of the 9th SIGHUM Workshop on Language Technology for Cultural Heritage, Social Sciences, and Humanities (LaTeCH). 2015, pp. 105–113.

[5] Michael A Hedderich et al. "A survey on recent approaches for natural language processing in low-resource scenarios". In: arXiv preprint arXiv:2010.12309 (2020).

[6] Enrique Manjavacas, Ákos Kádár, and Mike Kestemont. "Improving lemmatization of non-standard languages with joint learning". In: arXiv preprint arXiv:1903.06939 (2019).

[7] Siraj Mohammed. "Using machine learning to build POS tagger for under-resourced language: the case of Somali". In: International Journal of Information Technology 12.3 (2020), pp. 717–729.

[8] Kelechi Ogueji, Yuxin Zhu, and Jimmy Lin. "Small data? no problem! exploring the viability of pretrained multilingual language models for low-resourced languages". In: Proceedings of the 1st Workshop on Multilingual Representation Learning. 2021, pp. 116–126.

[9] Odunayo Jude Ogundepo et al. "AfriTeVA: Extending? Small Data? Pretraining Approaches to Sequence-to-Sequence Models". In: Proceedings of the Third Workshop on Deep Learning for Low-Resource Natural Language Processing. 2022, pp. 126–135.

[10] Joël Plisson, Nada Lavrac, Dunja Mladenic, et al. "A rule based approach to word lemmatization". In: Proceedings of IS. Vol. 3. 2004, pp. 83–86.

[11] Martin F Porter. "An algorithm for suffix stripping". In: Program 14.3 (1980), pp. 130–137.

[12] RJ Prathibha and MC Padma. "Design of rule based lemmatizer for kannada inflectional words". In: 2015 International Conference on Emerging Research in Electronics, Computer Science and Technology (ICERECT). IEEE. 2015, pp. 264–269.

[13] Zihan Wang, Stephen Mayhew, Dan Roth, et al. "Extending multilingual BERT to low-resource languages". In: arXiv preprint arXiv:2004.13640 (2020).
