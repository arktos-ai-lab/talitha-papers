> Machine translation (sw) of "NLAPOST2021 1st Shared Task on Part-of-Speech Tagging for Nguni Languages" by Franziska Pannach, Francois Meyer, Edgar Jembere, Sibonelo Zamokuhle Dlamini, https://upjournals.up.ac.za/index.php/dhasa/article/view/3865, licensed Creative Commons Attribution-ShareAlike 4.0 International (https://creativecommons.org/licenses/by-sa/4.0/). Translation by Ernst van Gassen (Arktos AI Lab), made with open models (fix-mistral-small3.2-24b, fix-qwen3.6-27b, glossary, madlad-7b, opus-mt, qwen3.6-27b); checked against the original by automated review, and sentences with errors were replaced by another open-model translation; not reviewed by a human; changes were made.

## NLAPOST2021 Kazi ya 1 ya Kushirikiana ya Utambuzi wa Sehemu za Lugha kwa Lugha za Nguni

Franziska Pannach, Francois Meyer, Edgar Jembere, Sibonelo Zamokuhle Dlamini

**Taasisi**  
Pannach, Franziska*  
Göttingen Centre for Digital Humanities  
  
Meyer, Francois  
University of Cape Town  
  
Jembere, Edgar  
University of KwaZulu-Natal  
  
Dlamini, Sibonelo Zamokuhle  
University of KwaZulu-Natal  


## Muhtasari

Utambuzi wa sehemu ya usemi (POS tagging) ni mchakato wa kutoa lebo kwa kila neno katika maandishi, ili kuonyesha aina yake ya kileksika kulingana na muktadha unaoonekana. Tatizo la uwekaji lebo wa POS linachukuliwa kuwa tatizo limeshatatuliwa kwa kiasi kikubwa katika lugha zenye rasilimali nyingi za NLP kama vile Kiingereza. Hata hivyo, tatizo hili bado ni tatizo lililo wazi kwa lugha zenye rasilimali chache za NLP kama vile lugha za Nguni. Hii inatokana na kutokuwepo kwa data nyingi zilizowekewa lebo ili kufunza mifumo ya POS tagging. Muundo tajiri wa kimorfolojia na asili ambatizi ya lugha hizi hufanya tatizo la uwekaji lebo wa POS kuwa changamoto zaidi ikilinganishwa na lugha kama Kiingereza. Kwa kuzingatia hili, tumepanga shindano la kufunza mifumo ya POS tagging kwa kutumia kiasi kidogo cha data kwa lugha nne za Nguni: isiZulu, Siswati, isiNdebele, na isiXhosa.

## Maneno Muhimu

Kazi ya Pamoja, Mashindano, Uwekaji Lebo wa Aina za Maneno, Lugha za Kusini mwa Afrika

## 1 Utangulizi

Katika makala hii, tunawasilisha kazi ya pamoja na matokeo yaliyochanganywa ya NLAPOST2021, Uwekaji Lebo wa Aina za Maneno za Lugha za Nguni, iliyoandaliwa kwa pamoja na Mkutano wa Chama cha Humaniti za Kidijitali cha Kusini mwa Afrika (DHASA) [1] na Mkutano wa Kusini mwa Afrika wa Utafiti wa Akili Unde (SACAIR) [2].

Lengo la kazi iliyoshirikiwa lilikuwa ni kuwaalika watafiti, wanafunzi na wadau wengine wenye nia kutoa mifumo inayoweza kutabiri kwa uaminifu alama za aina za maneno kwa isiNdebele, isiXhosa, isiZulu na Siswati. Sababu za kufanya kazi hii ya pamoja zilikuwa tatu: Kwanza, tulitaka kuwaalika watafiti vijana na wanafunzi kushiriki katika mkutano unaohusiana na Humaniti za Kidijitali na Akili Unde, ambapo wangeweza kuonyesha ujuzi wao. Pili, tulitaka kutumia seti ya data ya POS ya CTexT iliyochapishwa hivi karibuni [3]. Tatu, tulitumaini kwamba washiriki wetu wangepata matokeo mazuri kwa mifumo mbalimbali ya kujifunza kupitia mashine.

Makala hii imepangwa kama ifuatavyo: Sehemu ya 2 ina maelezo ya data, Sehemu ya 3 inaelezea kazi iliyoshirikiwa, na kazi zinazohusiana zimeelezewa katika Sehemu ya 4. Uwasilishaji wa timu iliyoshinda unatambulishwa katika Sehemu ya 5, na matokeo yanaonyeshwa katika Sehemu ya 6. Makala inahitimishwa na Sehemu ya 7.

## 2 Data

Kazi ya pamoja ya kwanza juu ya Uwekaji lebo wa aina za maneno katika Lugha za Nguni (NLAPOST) ilifunika lugha nne tofauti za Afrika: isiNdebele, isiXhosa, isiZulu na Siswati.

Takwimu zilitolewa kwetu na Kituo cha Teknolojia ya Maandishi katika Chuo Kikuu cha North-West [4].

Kila faili ya data iliyotengwa na tab inajumuisha vipashio msingi vya maandishi, uchanganuzi wa kimofolojia, lemma, aina za maneno mahususi kwa treebank (XPOS), na aina za maneno za jumla (UPOS). Hadi sasa, chapisho linaloelezea data iliyopewa ufafanuzi wa aina za maneno bado halijachapishwa. Kwa hiyo, waandishi wanatakiwa kurejelea itifaki za ndani za ufafanuzi zilizotolewa kwetu kwa ukarimu na CTexT (CTexT 2020, Pienaar 2021).

Jedwali 1 linaonyesha idadi ya vipashio msingi kwa kila faili ya lugha. Mfano wa muundo wa data uliotolewa kwa washiriki umebainishwa katika Jedwali 2.

Data ya kazi iliyoshirikiwa ilijumuisha safu za ishara, uchambuzi wa mofolojia, na sehemu ya jumla ya usemi. Seti ya awali ya data iligawanywa katika seti ya mafunzo (90%) na seti ya mtihani (10%) kwa faili ya lugha.

## 3 Kazi Shirikishi

Washiriki waliulizwa kutabiri vitambulisho vya sehemu ya usemi (UPOS) kwa lugha zote. Walipewa ugawaji wa kimofolojia, lakini si uchanganuzi kamili wa kimofolojia. Kazi ya pamoja ya NLAPOST2021 ilichapishwa kwenye codalab.com na kutangazwa kwenye orodha mbalimbali za barua pepe, mitandao ya kijamii, na mitandao ya utafiti wa msingi, kama vile Masakhane [5]. Washiriki waliombwa wasajiliwe, na baada ya hapo walipokea taarifa zilizohitajika kutoka kwa waandaaji. Baada ya awamu ya kwanza, ambapo washiriki waliojiandikisha walikuwa na ufikiaji tu wa seti ndogo ya maendeleo (sentensi mbili kwa lugha), data zoezi zilitolewa. Kwa jumla, washiriki walikuwa na wiki nane kutumia data ya mafunzo ya kuendeleza mifumo yao. Wiki tatu kabla ya mwisho wa shindano, data ya majaribio ilichapishwa.

Washiriki walikuwa huru kutumia ugawaji wa kimorfolojia, lakini hawakulazimishwa kufanya hivyo. Zaidi ya hayo, mifumo ya umoja (mfumo mmoja kwa lugha zote) au mifumo tofauti (mfumo mmoja kwa lugha) ilikubaliwa. Timu zinazoshiriki ziliombwa kutuma faili za kibinafsi kwa kila lugha, zikiwa na kipashio msingi tu na lebo ya UPOS iliyotabiriwa.

Jedwali 1: Ukubwa wa Seti ya Data ya Kazi ya Shirikishwa

p02-01.png

Jedwali 2: Mfano wa Ufafanuzi (Siswati)

p02-02.png

Kati ya washiriki kadhaa waliosajiliwa, licha ya kuongezwa kwa muda wa kuwasilisha mifumo, timu moja tu iliwasilisha matokeo (matokeo yaliyowasilishwa katika sehemu 5 na 6). Hata hivyo, timu iliyoshiriki ilitoa matokeo yanayotia moyo katika lugha zote nne. Kwa hivyo, tulialika timu hiyo kuungana kwenye makala hii [6].

## 4 Kazi Zinazohusiana

Idadi ya vitambuzi vya POS imeendelezwa kwa miaka mingi kwa ajili ya lugha za aglutinativu zenye rasilimali chache. Kazi ya kwanza iliyotangazwa kuhusu uainishaji wa POS kwa lugha nne za Kibantu tunazotumia kwa kazi yetu ya pamoja ilifanywa kama sehemu ya mradi wa ujenzi wa rasilimali kwa lugha kumi rasmi za Afrika Kusini (Eiselen & Puttkammer 2014). Kitambuzi cha programu huria HunPOS (Halácsy et al. 2007) kilitumika kwenye data za isiZulu, isiXhosa, isiNdebele, na Siswati na kufikia usahihi wa 83.83 %, 84.18 %, 82.57 %, na 82.08 % mtawalia.

Hivi karibuni, Igbo, lugha asilia ya Nigeria yenye sifa za kuunganisha maneno, imekuwa mada ya juhudi za kukuza kifaa cha kuweka alama za POS chenye ufanisi kwa lugha hiyo (Onyenwe et al. 2019). Seti ya alama 70 iliyotumika ili kuweka alama kwa korasi iliyochanganywa ya maneno 303 816. Mbinu nyingi za kuweka alama za POS zinatumika kama msingi katika utafiti huu: unigram, ME, HMM, kujifunza kulingana na mabadiliko na kujifunza kulingana na mfanano. Algorithmu inayotegemea sheria imeundwa, ambayo inatumia faida ya uchanganuzi wa kimofolojia sahihi kwa kiasi. Kutokana na utata wa mofosintaksia ya lugha ya Igbo, waandishi waliweza kutengeneza kanuni maalumu ambazo zinatumia ujuzi huu wa lugha ili kuzalisha matokeo ambayo ni bora kuliko mifano ya msingi iliyoundwa kwa lugha isiyo ambatizi kama Kiingereza. Njia hii inayotegemea kanuni inatoa usahihi unaotoka 82-100% kwenye sehemu za korasi jumla.

Kibengali ni lugha inayozungumzwa zaidi nchini Bangladesh na lugha ya pili inayozungumzwa zaidi nchini India. Mifano miwili ilibuniwa kwa ajili ya lugha hii ya aglutinativu, mfano wa Markov uliofichika (HMM) na kifaa cha kuweka lebo cha Entropi ya Juu (ME) (Dandapat et al. 2007). Seti ya lebo 40 ilitumika kuweka alama sentensi 3625, ambazo zilikuwa sawa na maneno takriban 40 000. Mifano yote miwili ya HMM na ME pia iliunganisha taarifa za kimofolojia katika seti yao ya sifa, ambayo iliboresha kwa kiasi kikubwa usahihi wa mifano yote miwili. Katika utafiti huu, ilikuwa mfano ulioongozwa wa HMM uliofanya kazi vizuri zaidi, ukipata usahihi wa 88.75%.

HMM pia ilifanya vizuri katika lugha nyingine ya Kihindi, Kiasamesi (Saharia et al. 2009). Lugha hii ya taifa ya Uhindi inazungumzwa na watu takriban milioni 30. Katika kesi hii, seti ya lebo 172 ilitumika kuweka alama korasi ya maneno 10,000 kwa ajili ya mafunzo na upimaji wa korasi. Ingawa hakuna taarifa za kimorfolojia zilizotumika, kiwekaji lebo cha POS kilikuwa na uwezo wa kufikia usahihi wa 85.64%. Nambari hii ni ngumu kuweka katika muktadha<sub>t</sub> kwani makala haikuripoti matokeo yoyote ya mifumo mingine kwenye seti ya data ileile.

Ingawa mifano ya HMM na ME ni maarufu sana kwa ajili ya uwekaji lebo wa POS, mbinu nyingine zimejaribiwa pia kwenye kazi hiyo. Conditional Random Fields (CRFs), Support Vector Machines (SVMs) na mbinu inayotegemea sheria zililinganishwa kwenye uwekaji lebo wa POS wa Kokborok (Patra et al. 2012). Kokborok ni lugha inayozungumzwa na takriban watu milioni 2.5 wa asili wa India wanaoishi katika eneo la kaskazini la nchi hiyo. Seti ya lebo 26 ilitumika kutia lebo korasi ya maneno 42 537. Uchanganuzi wa kimofolojia ulitumika kuvunja maneno kuwa mofimu ili vipengele viweze kutengenezwa kwa mikono kwa ajili ya mbinu zinazotegemea kanuni na ujifunzaji wa mashine. Kati ya mbinu tatu, mfano wa SVM ulifanya kazi vizuri zaidi, ukiwa na usahihi wa 84.46%.

Jedwali 3: Chaguzi tofauti za muundo tulizojaribu wakati wa kukuza mfumo wetu. Mchango wetu kwa kazi ya pamoja umebainishwa kwa herufi nzito.

p03-01.png

## 5 Mbinu

Mchango wetu wa mwisho kwa kazi ya pamoja ulikuwa LSTM mbili-mwelekeo (bi-LSTM) yenye tabaka ya uga wa nasibu wa masharti (CRF), ikitumia 2-grams za herufi kama vipengele vya ingizo. Tulichagua mfumo huu kama mchango wetu wa mwisho baada ya kufanya majaribio na chaguzi tofauti za muundo, kama ilivyoorodheshwa kwenye jedwali 3. Katika sehemu hii tunawasilisha msingi tulioanzisha awali ili kulinganisha mifumo yetu ya baadaye nayo. Kisha tunapitia vipengele tofauti vya mfumo wetu wenyewe, na kueleza jinsi tulivyofika kwenye mfumo wetu wa mwisho.

## 5.1 Msingi

Mfumo wetu wa msingi ni mfumo wa Markov uliofichika (HMM) (Baum & Petrie 1966) unaoitumia maneno kama vipengele vya ingizo. HMM ni mfumo wa takwimu unaochukulia kuwa kila uchunguzi katika mfuatano unatengenezwa na hali iliyofichika ambayo haijaonekana. Hali zilizofichika zinafuata mchakato wa Markov (usambazaji wa uwezekano wa kila hali iliyofichika unategemea tu hali iliyofichika iliyotangulia), na kwa upande wake hizi huzalisha uchunguzi kulingana na uwezekano wa kutolewa unaotegemea tu hali iliyofichika ya sasa.

Kwa msingi wetu wa uwekaji lebo wa POS, tunawakilisha maneno katika sentensi kama mfuatano ulioonekana x<sub>1</sub>, x<sub>2</sub>, ..., x<sub>n</sub> na aina zao za maneno kama hali zilizofichika z<sub>1</sub>, z<sub>2</sub>, ..., z<sub>n</sub>. Kufundisha HMM inahitaji kujifunza uwezekano wa mpito p(z<sub>t</sub>|zt−1) na uwezekano wa utoaji p(x<sub>t</sub>|zt). Katika kesi yetu tuna seti ya mafunzo yenye lebo inayopatikana, kwa hivyo tunafunza mfano wetu kwa kuhesabu mipito na utoaji tu, na kuyasawazisha ili kupata uwezekano. Ili kutabiri lebo za POS za sentensi ya majaribio isiyo na lebo, tunatekeleza algoriti ya Viterbi, ambayo inahesabu mfuatano uliofichika unaowezekana zaidi kulingana na mfuatano ulioonekana. Ni algoriti ya programu ya dinamik ambayo inahesabu uwezekano wa mfuatano wa hali zilizofichika katika upitishaji wa mbele, na kufuatilia mfuatano wa hali zilizofichika unaowezekana zaidi katika upitishaji wa nyuma.

## 5.2 Vipengele vya mfumo

Katika kuendeleza mfumo wetu, tulikabiliwa na idadi ya maamuzi kuhusu mbinu gani za kutumia katika vipengele vya mfumo wetu wa uwekaji lebo wa POS. Hapa tunajadili chaguzi tulizojaribu kwa modeli ya neva bandia, vipengele vya ingizo, na muundo wa maneno.

## Mifano ya neva

Mitandao ya kumbukumbu ndefu ya muda mfupi (LSTMs) (Hochreiter & Schmidhuber 1997) ni mitandao ya neva inayorudia kwa muundo wa mpangilio. Katika kila hatua katika mlolongo, husasisha vekta ya ndani ya hali iliyofichwa kupitia idadi ya milango iliyojifunza ambayo hufanya kama vichujio kwenye hali iliyofichwa. Milango hiyo inahesabiwa kutoka kwenye vekta ya ingizo ya sasa x<sub>t</sub> na hali ya ndani iliyotangulia h<sub>t−1</sub> kama ambapo f<sub>t</sub>, it, o<sub>t</sub> inaitwa milango ya kusahau, ya ingizo, na ya matokeo mtawalia, na W, U, b ni vigezo vilivyojifunza. Kwa kutumia milango hii, hali ya ndani h<sub>t</sub> inahesabiwa kama

p04-01.png

p04-02.png

ambapo c <sub>t</sub> inajulikana kama hali ya sasa ya seli. LSTM hushughulikia data mfululizo katika mwelekeo mmoja. Bi-LSTM kimsingi ni LSTM mbili zilizounganishwa - moja inashughulikia mpangilio katika mwelekeo wa mbele na nyingine inashughulikia katika mwelekeo wa nyuma. Vipengele hivi viwili vinaunganishwa kwa kuunganisha hali zilizofichwa za LSTMs mbili katika kila hatua ya wakati, kwa hivyo mtandao uliounganishwa huhifadhi habari kutoka pande zote mbili za mpangilio. Hali zilizofichika za LSTM kwa kawaida hupitishwa hadi tabaka za neva za ziada, ambazo hutoa matokeo maalum ya kazi (uwezekano wa lebo za POS katika kesi yetu).

Conditional random fields (CRFs) (Lafferty et al. 2001) ni modeli za grafu za uwezekano zisizo na mwelekeo (PGMs) kwa ajili ya kuweka lebo za mlolongo. Faida kuu inayotolewa nazo ikilinganishwa na LSTM ni kwamba huunda modeli ya utegemezi waziwazi kati ya matokeo yaliyotabiriwa (utabiri wa LSTM ni wa kujitegemea kwa masharti). Kwa kuzingatia mlolongo wa ingizo x na mlolongo wa lebo y, CRF huunda modeli ya usambazaji wa masharti p(y|x). Inafanya hivyo kwa kuhesabu alama f (x, y<sub>i</sub>, y<sub>i+1</sub>) kwa kila nafasi katika mlolongo, ambapo f inaitwa kitendakazi cha sifa. Alama hizi kisha huwekwa katika hali ya kawaida ili kupata uwezekano p(y|x), kwa kutumia algoriti ya programu badilifu (dynamic programming) kwa ajili ya hesabu yenye ufanisi. f mara nyingi ni mchanganyiko uliopangwa wa vitendakazi vilivyotengenezwa kwa mikono vinavyoashiria kanuni za lebo za mlolongo (k.m. kanuni za kisintaksia katika hali ya lebo za POS), lakini pia inawezekana kuashiria f kama kitendakazi kinachoweza kufundishwa kabisa (k.m. mfano wa takwimu, au mtandao wa neva). Kama katika kesi ya HMMs, mfuatano wa lebo unaowezekana zaidi ukizingatia mfuatano wa ingizo ulioonekana unahesabiwa kwa kutumia algoriti ya Viterbi.

Tulifanya majaribio na mifano miwili ya neva kwa mfumo wetu wa uwekaji lebo wa POS - bi-LSTM na CRF yenye bi-LSTM kama kitendakazi cha sifa. Mfano wetu wa bi-LSTM hutoa hali zilizofichwa zilizounganishwa kwa maneno yote katika sentensi. Hali hizi zilizofichwa kisha hupitishwa kwa tabaka la neva lililounganishwa kikamilifu, ambalo huzalisha uwezekano kwa vitambulisho vyote vinavyowezekana vya POS. Kwa mfano wetu wa CRF, bi-LSTM hutoa alama kwa kila nafasi katika sentensi (yaani, tunaweka vigezo vya kitendakazi cha sifa kwa kutumia bi-LSTM). Alama hizi hutumika kama ingizo na CRF, ambayo inahesabu uwezekano wa sentensi iliyowekewa lebo. Modeli zetu zote mbili hufunzwa kwa kuongeza hadi kiwango cha juu uwezekano wa sentensi zilizowekewa lebo katika seti ya mafunzo. Kwa ajili ya uboreshaji, tunatumia uboreshaji wa Adam (Kingma & Ba 2015), aina maarufu ya mteremko wa gradient wa nasibu inayobadilisha viwango vya kujifunza kulingana na kila kigezo.

## Vipengele vya pembejeo

Moja ya uchunguzi wetu wa awali wakati wa kukuza mfumo wetu ilikuwa kwamba mifumo inayotegemea sehemu za neno ilizidi kwa urahisi mifano inayotegemea maneno. Hii inatarajiwa, kwa sababu lugha zote zilizo kwenye kazi hii ni ambatizi (maneno yanaundwa kwa kuunganisha mofimu pamoja), hivyo habari za sehemu za neno ni muhimu. Zaidi ya hayo, kwa sababu seti za data za kazi ni ndogo kwa kiasi (ikiwa zikilinganishwa na zile za lugha zenye rasilimali nyingi), seti yoyote ya data iliyowekwa pembeni itakuwa na maneno mengi ambayo hayajawahi kuonekana hapo awali. Kuunganisha vipengele vya sehemu za neno kunaruhusu mfumo kudhibiti maneno mapya, kwa sababu inaweza kutumia habari za sehemu za neno kutabiri sifa za kiwango cha neno.

Tulianza kufikiria mafunzo ya kigawanyaji cha kimofolojia kwenye data iliyochambuliwa kimofolojia, lakini tuliamua kuyakataa. Data ya kazi inajumuisha maneno yaliyogawanywa kwa kanuni (maneno yamegawanywa katika mofimu zake sanifu, tofauti na umbo lao la uso) na ugawaji wa kanuni ni kazi ngumu. Moeng et al. (2021) walitumia mifano mbalimbali kwenye kazi ya ugawaji wa kanuni unaosimamiwa kwa lugha za Nguni, na kushindwa kuzidi F1 ya 0.75 kwa lugha yoyote. Kwa hivyo tulifikiri kuwa juhudi za kutengeneza kigawanyaji kikanuni kinachosimamiwa huenda zisistahili ikilinganishwa na faida inayowezekana kwa modeli.

Badala yake, tulijumuisha habari za sehemu za maneno kupitia njia mbili rahisi kwa dhana ambazo zilikuwa rahisi kutumika na kufanya majaribio nazo. Njia yetu ya kwanza inagawanya maneno tu katika herufi zao - neno "kuba" limewakilishwa kama mfuatano wa herufi "k-u-b-a". Njia yetu ya pili inawakilisha maneno kama mifuatano ya n-gramu za herufi. Katika majaribio yetu tuligundua kuwa 2-gramu zilifanya kazi vizuri, na hakukuwa na uboreshaji wowote wa kutumia n-gramu za daraja la juu. Hapa neno "kuba" limewakilishwa kama mfuatano wa 2-gramu "<k-ku-ub-ba-a>", ambapo < na > ni alama maalum zinazoashiria mwanzo na mwisho wa maneno.

## Muundo wa maneno

Sehemu ya mwisho ya mfumo wetu inahusu jinsi viwakilishi vya sehemu za neno vinavyounganishwa kuunda viwakilishi vya maneno. Kwa kuwa uainishaji wa POS ni kazi ya kiwango cha neno, tunahitaji njia fulani ya kujenga uwakilishi wa maneno ambayo yanaweza kuchakuliwa kama ingizo na mitandao yetu ya neva. Njia tuliyokubaliana ni kujumlisha tu uwakilishi wa vekta wa sehemu za neno kwa neno. Hili lilionyeshwa na Zhu et al. (2019) kuwa imara katika lugha tofauti, ikilinganishwa na vitendakazi vingine vya uunganishaji. Hata hivyo, inapuuza habari za mfuatano na nafasi, ikiwakilisha kila neno kama "begi-la-sehemu-za-neno". Pia tulifanya majaribio na bi-LSTM inayochakata neno kama mfuatano wa vitengo vya sehemu za neno, na kutoa uwakilishi wa vekta kwa neno. Ling et al. (2015) walionyesha kuwa hili liliboresha utendaji kwenye uainishaji wa POS, hasa kwa lugha zenye umbo la neno lenye utajiri. Hata hivyo, hili liliongeza sana wakati wa mafunzo ya mifano yetu, na tuligundua hakuna uboreshaji wa utendaji juu ya uunganishaji kwa kujumlisha. Kwa hiyo, tulikubaliana na uunganishaji kwa kujumlisha mapema katika majaribio yetu.

## 5.3 Mpangilio wa Majaribio

Zaidi ya vipengele vilivyozungumzwa hapo juu, pia tumetumia mikakati mbalimbali inayosaidia mafunzo ya mifano ya kujifunza kwa kina. Tumetumia ratiba kwa kiwango cha kujifunza, ambayo huamua ukubwa wa hatua ya shughuli ya mteremko wa gradient katika uboreshaji. Tulipunguza kiwango cha kujifunza mara kwa mara kwa kiasi fulani kulingana na ratiba iliyobainishwa. Hii inahakikisha kiwango cha juu cha kujifunza mwanzoni mwa mafunzo na viwango vya chini vya kujifunza kadiri mafunzo yanavyoendelea (kwa sababu hatua ndogo za uboreshaji zinahitajika karibu na vilele). Tulifunza mfano kwa idadi iliyobainishwa hapo awali ya mizunguko (epochs) ya seti ya mafunzo na kuchakata data katika vikundi vilivyotengenezwa kwa idadi iliyobainishwa hapo awali ya sentensi.

Zaidi ya hayo, tulitumia mikakati miwili ya urekebishaji kupambana na ufaafu kupita kiasi - dropout na upunguzaji wa uzito (weight decay). Tulitumia dropout katika tabaka zetu za mtandao wa neva, ambayo inapunguza (kufanya kuwa sifuri) kwa nasibu sehemu fulani ya vitengo katika uwakilishi wa vekta vilivyohesabiwa wakati wa mafunzo. Upunguzaji wa uzito (weight decay) hurekebisha mfano kwa kuadhibu thamani kubwa za vigezo. Pia tulitumia kukata gradient wakati wa mafunzo, ambayo hupunguza ukubwa wa thamani za gradient ikiwa zimepita kiwango fulani kilichobainishwa. Hii inazuia gradients kubwa mno, ambayo inaweza kuwa tatizo kwa LSTMs.

Jedwali 4: Thamani za vigezo vya juu tulivyotumia kwa mafunzo ya mifano yetu.

p06-01.png

Wakati wa maendeleo, tulitumia uthibitishaji wa mseto kutathmini mifumo yetu na vigezo vya juu. Hii ilihusisha kufunza mifumo yetu kwenye asilimia 90 ya seti ya mafunzo, na kuitathmini kwenye asilimia 10 iliyobaki (hatukuwa na ufikiaji wa seti ya majaribio hata kidogo wakati wa maendeleo). Ili kuhakikisha kuwa tathmini zetu hazitegemei sana mgawanyiko maalum wa mafunzo/uthibitishaji, tulifanya majaribio mengi ya uthibitishaji wa mseto kwa kila mfumo, kila wakati tukitathmini utendaji kwenye mgawanyiko tofauti wa asilimia 90-10. Ili kutathmini mfumo, tulihesabu alama za F1 zilizotathminiwa kwa wastani wa makro kwenye lebo zote za POS kwenye seti ya uthibitishaji (na tukawastanisha hii kwenye mgawanyiko tofauti wa uthibitishaji). Kisha tulilinganisha mifumo tofauti kulingana na kipimo hiki, kwani hiki ndicho kipimo cha tathmini kinachotumika kutathmini michango kwenye kazi ya pamoja. Tulirudia mchakato huu wa kurekebisha kwenye lugha zote, lakini kwa ujumla thamani zinazofaa zaidi za vigezo vya juu zilikuwa sawa. Thamani za vigezo vya juu ambazo tulikubali kupitia mchakato huu zimeorodheshwa kwenye jedwali 4.

## 6 Matokeo

Hapa tunatoa matokeo yaliyopatikana na mifumo yetu kwenye seti za data za majaribio za kazi iliyoshirikiwa, na kujadili uchunguzi wetu mkuu. Matokeo ya mifumo tuliyofanya majaribio yameorodheshwa kwenye jedwali 5, na tumejumuisha uchambuzi kamili wa utendaji wa wasilisho letu la mwisho (crf, char + sum) kwenye kiambatisho. Kwa ujumla mifumo yetu ilitenda vizuri, ikiendelea kupata usahihi na alama za F1 zaidi ya 0.85, mara nyingi ikizidi 0.9, na hata kufikia 0.95 katika hali ya isiXhosa.

Mifumo yetu yote inazidi kiwango cha msingi kwa urahisi. Muunganiko wa vipengele vya nusu-neno na mitandao ya neva ya mfululizo unathibitisha kuwa na ufanisi mkubwa kuliko HMM inayotegemea maneno. Mifano ya kujifunza kwa kina wakati mwingine hufanya vibaya kwenye seti ndogo za data, lakini matokeo yanathibitisha kuwa seti za data za kazi zilizoshirikiwa ni kubwa vya kutosha kwa mitandao ya neva kufundisha kwa ufanisi na kujifunza sheria za jumla.

Miongoni mwa mifumo yetu wenyewe, kuna mifumo miwili inayoibuka ikiwa mifumo bora zaidi ya kufanya mambo. Hizi ni CRF yenye vipengele vya 2-gram na bi-LSTM yenye vipengele vya herufi. Haijulikani kwa nini mchanganyiko huu maalum wa vipengele na mifano ya neva hufanya kazi vizuri, lakini kile ambacho ni wazi ni kwamba kuongeza taarifa za sehemu za neno huthibitisha kuwa na ufanisi mkubwa. Viwango vya utendaji vinatofautiana kati ya lugha, na mifumo yote (ikiwemo msingi) inafikia alama zake za juu zaidi kwenye isiXhosa na alama za chini zaidi kwenye Siswati. Hii inaashiria uwepo wa sifa maalum za lugha ambazo zinaweza kuchangia ugumu wa kazi hiyo kwa kiasi fulani.

## 7 Hitimisho

Katika makala hii, tulitangaza kazi ya pamoja ya kwanza ya kuweka alama za aina za maneno kwa lugha za Nguni (NLAPOST). Seti ya data, ambayo inajumuisha alama za POS kwa lugha nne za Afrika (isiNdebele, isiXhosa, isiZulu na Siswati), inapatikana kwa umma katika https://repo.sadilar.org/handle/20.500.12185/546.

Pia tulitangaza matokeo ya timu iliyowasilisha, ambayo ilieleza kifaa cha CRF na mfumo wa bi-LSTM. Mifumo yote miwili ilifanya vizuri kwenye seti ya majaribio, na matokeo bora kwa isiXhosa (alama ya F1 ya 0.94) na alama za chini kwa Siswati (alama ya F1 ya 0.84). Matokeo haya ni mchango wa kusisimua kwa uchakataji wa lugha asilia kwa lugha zilizo kwenye seti ya data.

Jedwali 5: Matokeo yaliyopatikana kwenye seti za majaribio za kazi ya pamoja na mifumo yetu. Tunaripoti alama za F1 zilizotolewa kwa wastani wa makro juu ya lebo za POS, na usahihi wa seti za majaribio.

p07-01.png

Ingawa ushiriki katika kazi iliyoshirikiwa ulikuwa wa chini kidogo ( licha ya idadi kubwa zaidi ya timu zilizosajiliwa), tunaamini kuwa kazi iliyoshirikiwa ya NLAPOST21 ilifanikiwa kwa maana kwamba kwanza, timu iliyoshinda ilitoa matokeo yanayoelekeza matumaini. Pili, uandaaji ulionyesha ushirikiano wenye mafanikio kati ya SACAIR na DHASA. Mwisho, ingawa timu moja tu ilituma matokeo, seti ya data ilitambulishwa na kupatikana kwa watafiti wengi walio mwanzoni mwa taaluma na wataalamu wenye nia, ambao tunatumaini wataendelea kushirikiana nayo.

## Maelezo

[1] https://dh2021.digitalhumanities.org.za/

[2] https://2021.sacair.org.za/

[3] https://repo.sadilar.org/handle/20.500.12185/546

[4] http://humanities.nwu.ac.za/CTexT

[5] https://www.masakhane.io/

[6] FP, EJ na SD walitengeneza kazi ya pamoja, FM ilitoa mfumo kama mshiriki pekee.

## Shukrani

Tunashukuru CTexT, Chuo Kikuu cha North-West, hasa Martin Puttkammer, kwa kutupa seti ya data na nyaraka na kutupa ruhusa ya kuitumia katika kazi iliyoshirikiwa ya NLAPOST21. Kazi ya Francois Meyer iliungwa mkono kifedha na Taasisi ya Hasso Plattner ya Uhandisi wa Digital, kupitia Shule ya Utafiti wa HPI katika UCT.

## Marejeo

Baum, L. E. & Petrie, T. (1966), 'Statistical inference for probabilistic functions of finite state markov chains', The annals of mathematical statistics 37(6), 1554–1563.

CTexT (2020), Annotation protocol: Part-of-speech tagging (isiZulu). Unpublished Protocol.

Dandapat, S., Sarkar, S. & Basu, A. (2007), Automatic part-of-speech tagging for bengali: An approach for morphologically rich languages in a poor resource scenario, in 'Proceedings of the 45th Annual Meeting of the Association for Computational Linguistics Companion Volume Proceedings of the Demo and Poster Sessions', pp. 221–224.

Eiselen, R. & Puttkammer, M. (2014), Developing text resources for ten South African languages, in 'Proceedings of the Ninth International Conference on Language Resources and Evaluation (LREC'14)', European Language Resources Association (ELRA), Reykjavik, Iceland, pp. 3698–3703. URL: http://www.lrec-conf.org/proceedings/lrec2014/pdf/1151Paper.pdf

Halácsy, P., Kornai, A. & Oravecz, C. (2007), Hunpos: An open source trigram tagger, in 'Proceedings of the 45th Annual Meeting of the ACL on Interactive Poster and Demonstration Sessions', ACL '07, Association for Computational Linguistics, USA, p. 209–212.

Hochreiter, S. & Schmidhuber, J. (1997), 'Long short-term memory', Neural computation 9(8), 1735–1780.

Kingma, D. P. & Ba, J. (2015), Adam: A method for stochastic optimization, in 'International Conference on Learning Representations (ICLR)'.

Lafferty, J. D., McCallum, A. & Pereira, F. C. N. (2001), Conditional random fields: Probabilistic models for segmenting and labeling sequence data, in 'Proceedings of the Eighteenth International Conference on Machine Learning', ICML '01, Morgan Kaufmann Publishers Inc., San Francisco, CA, USA, p. 282–289.

Ling, W., Dyer, C., Black, A. W., Trancoso, I., Fermandez, R., Amir, S., Marujo, L. & Luís, T. (2015), Finding function in form: Compositional character models for open vocabulary word representation, in 'Proceedings of the 2015 Conference on Empirical Methods in Natural Language Processing', Association for Computational Linguistics, Lisbon, Portugal, pp. 1520–1530.

Moeng, T., Reay, S., Daniels, A. & Buys, J. (2021), 'Canonical and surface morphological segmentation for nguni languages'.

Onyenwe, I. E., Hepple, M., Chinedu, U. & Ezeani, I. (2019), 'Toward an effective igbo part-of-speech tagger', ACM Transactions on Asian and LowResource Language Information Processing (TALLIP) 18(4), 1–26.

Patra, B. G., Debbarma, K., Das, D. & Bandyopadhyay, S. (2012), Part of speech (pos) tagger for kokborok, in 'Proceedings of COLING 2012: Posters', pp. 923–932.

Pienaar, W. (2021), Annotation protocol: Morphological analysis (isiZulu). Unpublished Protocol.

Saharia, N., Das, D., Sharma, U. & Kalita, J. (2009), Part of speech tagger for assamese text, in 'Proceedings of the ACL-IJCNLP 2009 Conference Short Papers', pp. 33–36.

Zhu, Y., Vulić, I. & Korhonen, A. (2019), A systematic study of leveraging subword information for learning word representations, in 'Proceedings of the 2019 Conference of the North American Chapter of the Association for Computational Linguistics: Human Language Technologies, Volume 1 (Long and Short Papers)', Association for Computational Linguistics, Minneapolis, Minnesota, pp. 912–932.

## A Matokeo kamili ya kuwasilisha

Kwenye ukurasa unaofuata tunatoa uchambuzi wa kina wa utendaji wa mfumo wetu wa mwisho kwenye data ya majaribio. Matokeo yamegawanywa kwa lebo ya aina ya neno, na safu ya kulia zaidi ("support") inaonyesha idadi ya mifano ya mtihani kwa kila aina ya lebo. Mfumo wetu wa mwisho ulikuwa ni CRF juu ya bi-LSTM, ikitumia 2-grams kama vipengele vya ingizo.

p09-01.png
