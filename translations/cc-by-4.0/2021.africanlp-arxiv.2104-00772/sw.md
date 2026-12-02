> Machine translation (sw) of "Low-Resource Language Modelling of South African Languages" by Stuart Mesham, Luc Hayward, Jared Shapiro, Jan Buys, https://arxiv.org/abs/2104.00772, licensed Creative Commons Attribution 4.0 International (https://creativecommons.org/licenses/by/4.0/). Translation by Ernst van Gassen (Arktos AI Lab), made with open models (fix-deepseek-v4-pro, fix-qwen3.5-397b, glossary, madlad-7b, opus-mt, qwen3.6-27b); checked against the original by automated review, and sentences with errors were replaced by another open-model translation; not reviewed by a human; changes were made.

## Uundaji wa Mifano ya Lugha za Rasilimali Chache za Lugha za Afrika Kusini

Stuart Mesham, Luc Hayward, Jared Shapiro, Jan Buys

**Taasisi**  
Stuart Mesham  
Luc Hayward  
Jared Shapiro  
Jan Buys  
Department of Computer Science  
University of Cape Town, South Africa  
,

## Muhtasari

Mifano ya lugha ni msingi wa mifano ya sasa inayotegemea mtandao wa neva kwa uelewa na uzalishaji wa lugha asilia. Hata hivyo, utafiti wa utendaji wa ndani wa mifano ya lugha kwenye lugha za Afrika umekuwa na mipaka sana, jambo linalofanya iwe ngumu zaidi kutokana na ukosefu wa seti kubwa au sanifu za mafunzo na tathmini zinazopo kwa Kiingereza na lugha nyingine zenye rasilimali nyingi. Katika makala hii, tunatathmini utendaji wa mifano ya lugha ya msamiati wazi kwenye lugha za Afrika Kusini zenye rasilimali chache, kwa kutumia usimbaji wa jozi za baiti kushughulikia mofolojia tajiri ya lugha hizi. Tunatathmini vibadala tofauti vya mifano ya n-gramu, mitandao ya neva ya mbele, mitandao ya neva ya kurudia (RNNs), na Transformers kwenye seti ndogo za data. Kwa ujumla, RNN zilizorekebishwa vizuri zinatoa utendaji bora zaidi katika seti mbili za data za isiZulu na moja ya Sepedi. Mafunzo ya lugha nyingi yanaendelea kuboresha utendaji katika seti hizi za data. Tunatarajia kwamba utafiti huu utafungua njia mpya za utafiti wa lugha nyingi na uundaji wa mifano ya lugha kwa lugha za Afrika zenye rasilimali chache.

## 1 Utangulizi

Uundaji wa lugha una matumizi katika maeneo mengi ya NLP ikiwemo tafsiri ya mashine, utafutaji wa taarifa, utambuzi wa sauti na kujibu maswali (Wu et al., 2016; Franz na Milch, 2002; Chavula na Suleman, 2016; Ndaba et al., 2016; Kumar et al., 2016). Maboresho katika uundaji wa mifano ya lugha yamesababisha kuboreshwa kwa utendaji wa mifano katika kazi zilizotajwa hapo juu, na kufanya uundaji wa mifano ya lugha kuwa eneo muhimu la utafiti. Lugha zenye rasilimali nyingi zimefurahia uboreshaji mkubwa katika utendaji wa kutengeneza mifano ya lugha katika miaka ya hivi karibuni kutokana na mifano mikubwa ya neva kama vile GPT-2, BERT na XLNet (Radford et al., 2019; Devlin et al., 2019; Yang et al., 2019). Hata hivyo, lugha nyingi za Afrika ni za rasilimali ndogo, na upatikanaji mdogo wa data bora ya mafunzo hufanya mafunzo ya miundo mikubwa ya lugha kuwa magumu.

p01-patch01.png

Kielelezo 1: Mifano ya sentensi na ugawaji wao wa vipande vya BPE kwa isiZulu (juu) na Sepedi (chini). Vigawaji vipande vinatumia ukubwa wa msamiati wa BPE wa 8000 na 2000 mtawalia.

Katika makala hii tunakazia lugha za Afrika Kusini za Benue-Congo, ambazo zina rasilimali nyingi kuliko lugha nyingine nyingi za Benue-Congo, lakini bado ni zenye rasilimali chache. Makundi mawili ya lugha za Afrika Kusini yenye idadi kubwa zaidi ya wasemaji wote ni makundi ya Nguni na Sotho-Tswana ya lugha zinazohusiana kwa karibu. Nchini Afrika Kusini lugha hizi huwakilisha asilimia 43.3 na 24.7 ya wasemaji mtawalia (Africa, 2012). Katika vyanzo vyetu vya takwimu, lugha za isiZulu na Sepedi zilikuwa na idadi kubwa zaidi ya maandishi yaliyopatikana, kwa mtiririko huo, ndani ya makundi haya ya lugha.

Zaidi ya ukosefu wa data nyingi za ubora wa juu, lugha za Benue-Congo ni tofauti sana kiuainishaji na lugha za Kihindi-Kiulaya ambazo zimechambuliwa sana kwa ajili ya uundaji wa mifano ya lugha. Hata katika utafiti mkubwa wa lugha nyingi, lugha za Afrika mara nyingi hazijawakilishwa vizuri ikiwa zimejumuishwa kabisa. Lugha za Benue-Congo ni ambatizi na zina utajiri wa kimofimu (Pretorius na Bosch, 2009): Maneno mengi huundwa kwa mchanganyiko wa vipashio vidogo vya kimofimu, mahusiano ya kisarufi (kama vile kiima au yambwa) huonyeshwa kwa mabadiliko katika maneno badala ya nafasi ya maneno katika sentensi, na nomino zote huwa sehemu ya mojawapo ya ngeli nyingi zinazoamua uchaguzi wa mofimu nyingi. Hii husababisha msamiati wa kiwango cha neno unaoweza kuwa mkubwa sana na adimu, ingawa mofimu binafsi au sehemu ndogo za maneno zinaweza kuwa na marudio zaidi katika korasi (kwa kuwa zinatumika katika maneno mengi tofauti).

Makala hii inachunguza matumizi ya mifano ya n-gramu (Chen na Goodman, 1999), mitandao ya neva ya Mlisho-mbele (FFNNs) (Bengio et al., 2003), mitandao ya neva ya Urejeleaji ikijumuisha Kumbukumbu ya Muda Mfupi Mrefu (LSTMs; Hochreiter na Schmidhuber, 1997) na Transformer (Vaswani et al., 2017) katika isiZulu na Sepedi. Tunatumia usimbaji wa jozi za baiti (BPE; Sennrich et al., 2016) ili kudhibiti ukubwa wa msamiati na kuwezesha uundaji wa lugha wa msamiati wazi (tazama Kielelezo 1), na kufanya uchaguzi wa ukubwa wa msamiati kuwa kigezo cha juu cha mifano.

Matokeo yetu yanaonyesha kwamba utendaji wa kiasi wa jamii mbalimbali za violezo ni sawa na ule ambao umekuwepo katika kazi za awali kuhusu lugha ndogo zinazotumika katika Kiingereza na lugha nyinginezo. RNN zilizorekebishwa vizuri, AWD-LSTM (Merity et al., 2017) na QRNN (Bradbury et al., 2017), zina utendaji bora zaidi kwa ujumla, zikiizidi Transformer. Mifano ya n-gram, FFNN na prerene LSTM ilifanya vitendo vibaya zaidi katika taarifa zote. Pia tunafanya tathmini ya mafunzo ya lugha nyingi, tukionyesha kuwa mafunzo kwa kutumia maandishi kutoka lugha nyingi zinazohusiana huongeza utendaji bila mabadiliko yoyote katika usanifu wa mfano. Faida hizi zinaweza kuonekana kwa kutumia maandishi kutoka kwa kundi moja la lugha au kundi lingine la lugha linalohusiana ingawa kuna tofauti za herufi. Msimbo na modeli zilizofunzwa zinaweza kupatikana katika https://github.com/StuartMesham/low_resource_lm.

## 2 Usuli

Mfano wa lugha hupeana uwezekano P(W<sub>1</sub><sup>n</sup>) kwa mfuatano wa maneno n W<sub>1</sub><sup>n</sup> = w<sub>1</sub>, ..., w<sub>n</sub>. Uwezekano huo kwa kawaida hutengenezwa kwa kutumia kanuni ya mnyororo ili kutabiri maneno moja kwa moja (kutoka kushoto hadi kulia) kwa kuagiza uwezekano kwa kila neno kwa kufuata muktadho uliopewa (Jurafsky na Martin, 2020):

p02-01.png

## 2.1 Utokanishaji wa Neno Ndogo

Miundo ya lugha kijadi inakadiria uwezekano wa neno linalofuata kama usambazaji juu ya msamiati thabiti, ambapo maandishi ya pembejeo yamegawanywa katika maneno, na maneno yote yaliyo nje ya msamiati yamebadilishwa na kipashio msingi maalum kisichojulikana. Lugha za Benue-Congo za Afrika Kusini ni za kiamabatizi sana, na hivyo kufanya ugawaji wa neno zima kuwa si bora kwa uigaji wa lugha kutokana na ukubwa wa msamiati unaowezekana na upungufu wa data unaofuata. Kinyume chake, ugawanyaji wa kiwango cha herufi unahitaji mfano kujifunza kuiga mfuatano mirefu sana. Ili kuwakilisha vyema muundo wa lugha, tunatumia usimbaji wa jozi-baiti (Gage, 1994; Sennrich et al., 2016) kuvunja maneno katika vitengo vya sehemu-ndogo-za-neno kulingana na marudio yao. Uigaji wa lugha kwa kutumia BPE umethibitishwa awali kufanya vizuri kwa ushindani kwa uigaji wa lugha wenye istilahi wazi (Mielke na Eisner, 2019).

Usimbaji wa jozi za baiti ni algoriti ya ukandamizaji ambayo imebadilishwa kwa ajili ya ugawanyaji wa vipande vya neno. Kanuni huanza na vipashio msingi vya kiwango cha herufi na hupata jozi za vipashio msingi vilivyo karibu ambavyo hutokea mara nyingi zaidi. Jozi hizi za vitengo hubadilishwa na vitengo moja vinavyo na muunganisho wa herufi katika kila kitengo. Mchakato huu unarudiwa hadi ukubwa unaohitajika wa msamiati utakapofikiwa (Sennrich et al., 2016). Ili kuhakikisha tathmini ya haki ya mfano, tunafunza vitengano vya BPE kwa kutumia seti za mafunzo pekee. Mifano ya vitengano vya BPE katika isiZulu na Sepedi yanaonyeshwa katika Picha 1.

## 2.2 Tathmini

Ubora wa modeli ya lugha unaweza kutathminiwa ama kwa nje au kwa ndani. Tathmini ya nje hupima manufaa ya mfano katika kazi fulani ya mkondo wa chini kama vile utambuzi wa usemi au tafsiri ya mashine, wakati tathmini ya ndani hutumia vipimo vya takwimu kutathmini ubora wa mfano. Katika makala hii tunazingatia vipimo vya tathmini ya ndani vinavyohusiana na entropi mtambuka na perplexity.

Katika nadharia ya habari, entropy inawakilisha wastani wa idadi ya vitengo vya habari zinazozalishwa kwa kila uchunguzi (Shannon, 1948). Entropi mtambuka ya modeli ya lugha kwenye sampuli fulani ya maandishi W<sub>1</sub><sup>n</sup> inakadiriwa kama

p02-02.png

na vitengo vya habari kuwa bits kutokana na msingi logi 2 (Jurafsky na Martin, 2020). Kadiri mfano unavyokaribia usambazaji halisi wa lugha kwa usahihi zaidi, ndivyo entropi mtambuka inavyopungua. Miundo ya lugha yenye msamiati thabiti kwa kawaida hutathminiwa kwa kuzingatia perplexity, ambayo hukokotolewa kama 2<sup>H(W<sub>1</sub><sup>n</sup>)</sup>. Hata hivyo, mifano ya lugha yenye msamiati uliofungwa inapaswa kuweka ukubwa wa msamiati na kutazama maneno yote mengine kama hayajulikani. Kwa hiyo, perplexity haiwezi kulinganishwa moja kwa moja kati ya mifano yenye misamiati tofauti.

Katika makala hii tunachunguza mifano ya msamiati wa wazi, na tunataka uteuzi wa alama na msamiati uwe uteuzi wa mfano. Hii inahitaji kipimo cha tathmini ambacho ni huru kutoka kwa kutenganisha.

Kama kipimo cha tathmini tunatumia biti kwa herufi (BPC), kipimo cha entropi mtambuka ambacho kinagawanywa kwa urefu wa herufi za maandishi na hivyo hakitegemei utenganishaji wa alama. BPC ya modeli kwenye seti ya majaribio W<sub>1</sub><sup>n</sup> inakokotolewa kama

p03-01.png

ambapo maandishi lina wahusika c.

## 2.3 Modeli

## 2.3.1 N-gramu mifano

Miundo ya lugha ya n-gramu hufanya dhana ya Markov ya kuwekea mipaka muktadha wa kutabiri neno linalofuata kwa maneno n −1 ya mwisho (Jurafsky and Martin, 2020). N-gramu za kijadi zinategemea mbinu mbalimbali za kulainisha, ambapo ulainishaji wa Knesser-Ney uliorekebishwa umeonyeshwa kuleta utendaji bora kwa ujumla (Kneser and Ney, 1995; Chen and Goodman, 1999). Uchache huongezeka kadiri ukubwa wa n-gramu unavyoongezeka, jambo linalosababisha mipaka ya vitendo kwa ukubwa wa n inayotumika.

## 2.3.2 Mitandao ya Neva ya Kusambaza Mbele

Miundo ya kwanza ya lugha iliyotegemea mtandao wa neva iliegemezwa kwenye mitandao ya neva ya kusambaza mbele (FFNNs), ambayo pia hufanya dhana ya Markov, na kwa hiyo kimsingi ni miundo ya n-gramu iliyofanywa kuwa ya kineva (Bengio et al., 2003). Mojawapo ya faida kuu za miundo ya lugha ya neva ikilinganishwa na n-gramu ni kwamba upachikaji wa maneno huiruhusu kujumlisha vizuri zaidi, kwani maneno yenye maana au kazi za kisarufi zinazofanana yatakuwa na upachikaji unaofanana (Mikolov et al., 2013).

Tabaka la kwanza la FFNN huchukua muunganiko wa upachikaji wa maneno ya muktadha kama pembejeo. Tabaka la upachikaji hujifunzwa kwa pamoja na sehemu nyingine ya modeli na kuunganishwa kwa uzani na tabaka la towe, kwa kufuata mazoezi ya kawaida katika uundaji wa lugha unaotegemea RNN. Tunatumia kitengo cha mstari kilichorekebishwa kama kitendakazi cha uamilishaji kisicho na mstari.

## 2.3.3 LSTMs

LSTM (Hochreiter na Schmidhuber, 1997) ni kibadala kinachotumika sana cha usanifu sanifu wa RNN kinachoruhusu utegemezi wa muda mrefu kuigwa kwa ufanisi zaidi kwa kutumia idadi ya milango pamoja na vekta ya kumbukumbu katika seli inayorudia. Milango na vekta ya kumbukumbu huruhusu habari kupita kwa ufanisi zaidi kupitia hatua za muda. Tunatumia modeli ya Basic-LSTM kama msingi wa modeli ngumu zaidi za AWD-LSTM na QRNN (angalia hapa chini).

Mfano huu unafanyiwa urekebishaji kwa kutumia dropout, ambayo kwa muda huficha kikundi kidogo nasibu cha neurons wakati wa kila hatua ya mafunzo (Srivastava et al., 2014). Hii inaongeza kelele na kuzuia mfano kutokana na kutegemea sana kwa neuroni yoyote maalum. Hata hivyo, dropout katika mifano ya RNN haiwezi kutumika kati ya hatua za wakati kwenye uhusiano wa kurudia kwa sababu inazuia uwezo wa mfano wa kudumisha utegemezi wa muda mrefu, kwa hivyo mbinu ya kawaida ni kutumia dropout tu kwenye uhusiano wa pembejeo na matokeo (Zaremba et al., 2015). Msingi wa Basic-LSTM hautumii mbinu changamano zaidi za urekebishaji na uboreshaji zinazotumiwa na mifano mingine.

## 2.3.4 AWD-LSTM

Mfano wa AWD-LSTM (Merity et al., 2018b) hutumiwa sana kwa uundaji wa mifano ya lugha na huunda misingi ya uundaji wa mifano ya lugha ya hali ya juu ya sasa kwenye seti ndogo za data za Kiingereza bila tathmini inayobadilika (Takase et al., 2018). Ili kuwezesha ulinganifu sawa kati ya mifano, hatutumii kiongozi wa kache endelevu (Grave et al., 2017) wala tathmini inayobadilika.

AWD-LSTM hutumia idadi ya mbinu zilizoboreshwa za urekebishaji na uboreshaji. Urekebishaji ni muhimu hasa katika mazingira yenye rasilimali chache. DropConnect (Wan et al., 2013) ni aina ya dropout inayotumika kwenye uzani kati ya hali zilizofichwa. Variational dropout (Gal na Ghahramani, 2016) huzalisha maski ya dropout mara moja ambayo kisha hutumika katika upitishaji wote wa mbele na nyuma, badala ya kuchukua sampuli upya kila hatua ya wakati. Mfano wa AWD-LSTM hutumia mchanganyiko wa DropConnect kwa mabadiliko yaliyofichwa-kwa-yaliyofichwa ndani ya LSTM na dropout ya kitofauti juu ya pembejeo na matokeo. Mbinu nyingine zinazotumika ni pamoja na kutumia mfuatano wa urefu tofauti wa backpropagation, upotevu wa maneno (kuficha embedding za maneno yote), na urekebishaji wa L1 na L2.

## 2.3.5 Mitandao ya Neva ya Quasi-Recurrent

Mitandao ya neva ya Quasi-Recurrent (QRNNs) (Bradbury et al., 2017) ni marekebisho ya RNNs ambayo hutekeleza sehemu za hesabu ya RNN kwa usambamba na ilipata utendaji sawa au hata bora kidogo kuliko AWD-LSTM kwenye baadhi ya seti za data za Kiingereza (Merity et al., 2018a). QRNN inatumia tabaka za convolutional kwenye ingizo, ikifuatiwa na chaguo la kurudia linalofanana na gating ya LSTM. Hilo huongeza sana kasi ya mafunzo kwa kulinganishwa na LSTM zenye ukubwa kama huo.

## 2.3.6 Transformers

Transformer (Vaswani et al., 2017) inaonyesha mbinu nyingine ya kuharakisha usindikaji wa mfululizo juu ya RNNs kwa kutegemea kikamilifu utaratibu wa tahadhari (Bahdanau et al., 2015) badala ya uhusiano wa mara kwa mara kwa kueneza habari katika hatua za wakati. Mbinu ya kujifunza inaweza kusindika upachikaji wote wa pembejeo kwa mfuatano (wa urefu usiobadilika) kwa wakati mmoja na kuzipa uzito maalum sifa fulani kulingana na chaguo la kukokotoa lililojifunzwa na modeli.

Mfano asili wa Transformer ulitumika kwa tafsiri na una muundo wa kisimbuzi-kifumbuzi (Vaswani et al., 2017). Kwa kazi ya uundaji wa lugha, usanifu wa kifumbuzi pekee ndio unaotumika (Liu et al., 2018). Tunafuata ujenzi uliotumiwa na GPT-2 (Redford et al, 2019). Upachikaji wa nafasi uliojifunza huongezwa kwenye kila upachikaji wa kipashio msingi cha ingizo. Tabaka nyingi, kila moja ikijumuisha tabaka ndogo ya umakini na ya kusambaza mbele, zinarundikwa ili kuunda modeli kubwa inayoweza kusambaza taarifa kwa ufanisi zaidi katika hatua za wakati. Katika kila safu-ndogo ya umakini, mbinu nyingi za umakini hutumika kuchuja sifa; mkakati huu unaitwa umakini-binafsi wa vichwa-vingi. Hatimaye, muunganisho wa mabaki na usawazishaji wa tabaka hutumika kwenye kila tabaka-ndogo. Ili kudhibiti modeli za Transformer, tunatumia dropout kwenye uzito wote wa modeli.

## 3 Mpangilio wa Majaribio

## 3.1 Seti za Data

Tumejikita katika kutengeneza mifano ya lugha kwa ajili ya isiZulu na Sepedi, lakini tumechambua data kwa ajili ya lugha zote 11 za Afrika Kusini ambazo si lugha rasmi za Ulaya, na kutumia data za lugha nyingine kwa ajili ya mafunzo ya lugha nyingi (Sehemu ya 5). Sisi kutumia mbili dataset vyanzo:

p04-01.png

Jedwali la 1: Ukubwa wa seti za data, zikoripotiwa katika maelfu ya maneno, baada ya uchakataji wa awali. Seti za uthibitishaji na za majaribio za kila korasi zina takriban ukubwa sawa.

NCHLT: Tunatumia korasi kutoka mradi wa Maandishi wa Kituo cha Kitaifa cha Teknolojia ya Lugha ya Kibinadamu (NCHLT) (Eiselen na Puttkammer, 2014) zilizotolewa na Kituo cha Afrika Kusini cha Rasilimali za Lugha za Kidijitali (SADiLaR). Korasi za maandishi ya lugha moja zinapatikana kwa lugha zote 11 rasmi za Afrika Kusini. Tulichakata korasi za lugha za Kinguni (isiZulu, Siswati, isiNdebele na isiXhosa) na lugha za Kisotho-Tswana (Sesotho, Sepedi, Setswana), pamoja na Xitsonga na Tshivenda, lugha nyingine mbili za Kibenue-Kongo. Sehemu kubwa ya maandishi haya ilikusanywa kutoka kwenye tovuti za serikali. Korasi hizo zina ukubwa kati ya vipashio msingi milioni 1 hadi 3. Sepedi na isiZulu zina seti kubwa zaidi ya data katika makundi yao ya lugha.

Isolezwe: Makala za habari kutoka kwenye gazeti la isiZulu Isolezwe, moja ya magazeti makubwa ya kila siku ya lugha ya Kiafrika nchini Afrika Kusini, yamekusanywa na kuunganishwa na mradi wa Newstools. Hii ndiyo korasi kubwa zaidi ya magazeti inayopatikana kwa umma miongoni mwa lugha tunazozingatia ambayo tunaifahamu. Seti ya data ina ukubwa unaofanana na korasi ya NCHLT isiZulu lakini inatoa kikoa cha pili cha tathmini.

Tulifanya hatua kadhaa za usindikaji wa awali wa data na usawazishaji wa maandishi. Tuliondoa matukio ya Kiingereza, mistari ya HTML na Javascript, na data nyingine zinazorudiwa au zenye makosa, kwani hizi hazingepatikana kwa kawaida katika lugha ya jumla. Kila seti ya data iligawanywa kuwa seti ya mafunzo, uthibitisho na jaribio kwa kutumia mgawanyiko wa 80% / 10% /10%. Mgawanyiko ulifanywa kwa kutumia bloko zinazofuata mfuatano ili kuhifadhi mpangilio wa sentensi. Jedwali 1 linalinganisha ukubwa wa seti za data.

## 3.2 Utekelezaji na Uboreshaji wa Mfano

Usindikaji wa awali wa BPE kwa modeli zote hutumia maktaba ya tokenizers ya HuggingFace.

## 3.2.1 Miundo ya n-gramu

Tunatumia mfano wa lugha wa n-gramu wenye kulainisha kwa Kneser-Ney lililobadilishwa (Chen na Goodman, 1999), kama ilivyotekelezwa katika KenLM. Tulirekebisha mifano kwa kujaribu ukubwa wa msamiati wa BPE kuanzia 100 hadi 10000 na viwango vya n-gramu kuanzia 2 hadi 6. Mifano ya isiZulu na Sepedi ilifanya kazi vizuri zaidi ikiwa na ukubwa wa msamiati wa BPE wa 500 na 2000 mtawalia. Kwa seti zote za data, kiwango cha n-gramu cha 6 kilitoa utendaji bora zaidi.

## 3.2.2 Mitandao ya Neva ya Kusambaza Mbele

Tulianzisha mfumo wa mawasiliano ya lugha (FFNNN) kwa njia kama hiyo ili waweze kuzoezwa kwa njia inayofanana na hiyo kwa violezo vya lugha ya RNN na Transformer. Data ya mafunzo imegawanywa katika vipande vya tokeni 64 na kuwekwa katika mizigo ili kuruhusu usindikaji sambamba. Tunafuata mpangilio wa ufanisi na urekebishaji wa msingi wa FFNN uliotumwa na Chiu na Rush (2020). Tunatumia ratiba ya kushuka kwa kiwango cha ujifunzaji ambapo kiwango cha ujifunzaji kinazidishwa kwa 0.25 baada ya kila epoka ikiwa hasara ya uthibitishaji haiboreshwi. Miundo ilifunzwa kwa epoka 50 kwa ukubwa wa kundi wa 32 na kushuka kwa uzito wa AdamW wa 0.01. Upachikaji wa maneno na tabaka zilizofichwa vyote vilikuwa na ukubwa wa 500.

Kwa kutumia utafutaji wa gridi, tulitathmini ukubwa wa msamiati wa BPE 1000 na 2000 hadi 10 000 kwa kipimo cha nafasi ya 2000, oda za n-gramu {2, 4, 6}, ukubwa wa upachikaji wa neno na tabaka lililofichika katika masafa ya {500, 2500} kwa nafasi ya 250, viwango vya kupunguza (dropout) vya {0.3, 0.5} na tabaka lililofichika {2, 4, 6}.

Kwa NCHLT isiZulu na NCHLT Sepedi ukubwa wa msamiati wa BPE wa 8000 ulitoa matokeo bora, na kwa Isolezwe 10 000 ulitoa matokeo bora. Kwa Isolezwe na NCHLT isiZulu, mpangilio wa n-gramu wa 2 ulifanya vizuri zaidi na kwa NCHLT Sepedi mpangilio wa 4. Hatukuweza kupata maelezo kamili yanayokidhi sharti ya kwa nini FFNN haikufanya kazi vizuri zaidi na mpangilio wa juu wa n-gramu.

## 3.2.3 LSTMs

Tunatumia utekelezaji wa PyTorch wa AWD-LSTM (Merity et al., 2018b). Tulichukua vigezo vya juu vya Merity et al. (2018b) kwenye seti ya data ya kiwango cha neno ya WikiText 2 kama hatua ya kuanzia kurekebisha mifano yetu, kwa kuwa ukubwa wake unalinganishwa na seti yetu ya data. Tulifanya utafutaji wa sehemu ya gridi juu ya ukubwa wa upachikaji {400,800}, ukubwa wa tabaka lililofichwa {1150, 1200, 1550}, idadi ya tabaka {1, 2, 3, 4}, kiwango cha ujifunzaji {5, 10, 30}, ukubwa wa kundi {40, 80}, ukubwa wa msamiati {2500, 5000, 7500, 10000} pamoja na kiwango cha kupungua {0 - 0.7} na kupungua kwa uzito {0 - 0.5} (vyote kwa viwango vya 0.1) na thamani za usawa wa L1/L2 {0, 1, 2}. Uundaji wa modeli ulifanywa hasa kwenye korasi ya isiZulu NCHLT. Uboreshaji mwingi ulitokana na kuongezeka kwa ukubwa wa jumla wa mfano kwa kuongeza idadi ya tabaka zilizofichwa au kuongeza ukubwa wa kuingizwa kwa pembejeo. Kubadilisha ukubwa wa msamiati wa BPE hakukuwa na athari kubwa katika utendaji. LSTM ya Msingi ilirekebishwa kwa namna ileile, ikiondoa mbinu za urekebishaji ambazo hazitekelezwi.

p05-02.png

Kielelezo 2: Hasara ya uthibitishaji ya LSTM ya msingi (waridi), AWD-LSTM (kijivu) na QRNN (buluu) wakati wa mafunzo kwenye seti ya data ya NCHLT isiZulu.

## 3.2.4 QRNN

QRNN pia imeendelezwa katika vifurushi vya AWD-LSTM. Tulirekebisha ukubwa wa upachikaji, ukubwa wa msamiati, idadi ya tabaka zilizofichika na ukubwa wa kundi, tukitumia masafa yanayofanana na yale ya AWD-LSTM. QRNN bora zilitumia ukubwa wa upachikaji wa 800, ukubwa wa tabaka zilizofichika wa 1550, na tabaka 4 zilizofichika.

Kielelezo cha 2 kinaonyesha jinsi hasara ya uthibitishaji inavyobadilika wakati miundo yenye msingi wa RNN (Basic LSTM, AWD-LSTM, na QRNN) inapofunzwa kwenye korasi ya NCHLT isiZulu. Grafu inaonyesha jinsi upotevu wa QRNN unavyopungua kwa kasi kuliko ule wa AWD-LSTM kwa muda. LSTM Msingi mwanzoni hufunza kwa kasi, lakini baadaye huzoea data kupita kiasi.

## 3.2.5 Transformers

Tulitumia utekelezaji wa PyTorch wa GPT-2 (Radford et al., 2019) uliotolewa na maktaba ya programu huria ya HuggingFace transformers. Data ya mafunzo ililishwa kwa modeli katika bloku za vipashio msingi 128 mfululizo kwa ukubwa wa kundi wa 32, zilizoundwa kwa kutumia dirisha linaloteleza juu ya data ya mafunzo kwa hatua ya vipashio msingi 16. Tathmini ya modeli ilifanywa kwa kutumia saizi ya kizuizi cha pembejeo cha 128 kwa hatua ya 64.

Kwa urekebishaji wa vigezo-himu, mifano ilifunzwa kwa hadi hatua 200k, na tathmini kwenye seti ya uthibitishaji kila baada ya hatua 5k. Mafunzo yalisitishwa mapema ikiwa hasara ya uthibitishaji haikupungua baada ya tathmini zozote nne zenye kufuatana. Ukubwa wa modeli na msamiati ulirekebishwa kwanza kwa urekebishaji mdogo ili kuhakikisha kuwa modeli zilikuwa na uwezo wa kutosha kuzidi kufaa data. Viwango vinavyoongezeka vya urekebishaji vilitumika kisha hadi mfano haukuzidi kufaa data tena.

Tulitumia matabaka 8 yaliyofichwa na vichwa 8 vya umakini. Majaribio ya awali yalionyesha kuwa modeli hiyo haikuathiriwa kwa kiasi kikubwa na idadi ya tabaka zilizofichwa na idadi ya vichwa vya uangalifu. Tulitumia kiwango cha awali cha ujifunzaji cha 10<sup>-4</sup> chenye ratiba ya kiwango cha ujifunzaji inayopungua kwa mstari hadi 0 katika kipindi chote cha mafunzo. Katika korasi zote 3, modeli zilizofanya vizuri zaidi zilikuwa na saizi ya safu iliyofichwa ya 256, uwezekano wa kuacha wa 0.3 na uozo wa uzani wa 0.2. Miundo ya isiZulu na Sepedi ilifanya vizuri zaidi kwa ukubwa wa msamiati wa BPE wa 8000 na 2000 mtawalia.

## 4 Matokeo na Mjadala

## 4.1 Matokeo

Matokeo yote ya mtihani kuweka ni kutolewa katika Jedwali 2. Waigaji wa kilugha wa n-gram na FFNN walifanya vivyo hivyo kwa kila mmoja kupitia data na lugha, hata ingawa FFNNNs walitumia maagizo madogo zaidi ya n-gramu. Kwenye seti za data za isiZulu, FFNN ilifanya kazi kidogo bora kuliko mifano ya n-gramu, wakati kwenye seti ya data ya Sepedi mfano wa n-gramu ulifanya kazi bora. Katika seti zote za data, tuligundua kwamba mifano ya n-gramu ilielekea kufanya vizuri zaidi na saizi ndogo za msamiati wa BPE, ilhali mifano ya FFNN ilifanya vizuri zaidi na saizi kubwa za msamiati.

Utendaji wa mifano ya AWD-LSTM na QRNN ulikuwa sawa kwa karibu (ndani ya BPC 0.005) katika seti zote za data, na QRNN ikiwa na utendaji mdogo bora zaidi kwenye seti mbili za data za NCHLT, na AWD-LSTM ikiwa mbele kwenye seti ya data ya Isolezwe. Kituo cha msingi cha LSTM kilifanya kazi kwa kiwango kikubwa, kwa ukaribu zaidi, au hata kwa ubaya zaidi, kile cha waigaji wa n-gram na FFNNN.

p06-01.png

Kielelezo 3: Matokeo ya seti ya majaribio, yaliyochorwa kuonyesha utendaji linganifu wa mifano kwenye kila moja ya seti tatu za data (chini ni bora). AWD-LSTM na QRNN mara kwa mara zinafaulu zaidi kuliko mifano mingine huku zikiwa na tofauti ndogo kati yao, zikifuatiwa na Transformer, wakati n-gramu, FFNN na Basic-LSTM zinafanya kazi vibaya zaidi.

Mifano ya transformer ilifikia utendaji wa ushindani kwenye data zote, lakini ilishindwa na QRNN na AWD-LSTM. Tunadhani kuwa sababu kuu ni kwamba mifano hii ilitumia mbinu za urekebishaji za kisasa zaidi ambazo utekelezaji wetu wa Transformer haukuzitumia. Aidha, RNNs walikuwa vigezo zaidi, lakini utendaji wa Transformer hakuwa na kuboresha na vigezo zaidi katika majaribio yetu.

## 4.2 Mjadala

Matokeo yanaonyesha kuwa utendaji linganishi wa miundo hiyo unafanana na matokeo ya uundaji lugha yaliyoripotiwa awali kwenye seti za data za Kiingereza za PTB na WikiText2 zinazotumika sana (Merity et al., 2017), ambazo zinalingana kwa ukubwa na korasi zetu. Kuhusu utendaji wa Transformer, imeripotiwa kuwa muundo uliobadilishwa wa Transformer wenye mzunguko wa kiwango cha sehemu unaweza kupata matokeo yanayofanana na ya AWD-LSTM wakati wa kurekebisha kwa kutumia mbinu za kurekebisha changamano zinazofanana (Dai et al., 2019), lakini watafiti wengine wamekuwa na changamoto za kurudia matokeo haya kwa kujitegemea.

Tuligundua kwamba utendaji linganishi wa miundo ya lugha ulikuwa sawa katika seti tatu za data (Kielelezo 3). Hii inaunga mkono dhana kwamba mifano ileile ina uwezekano wa kufanya vizuri katika lugha zote za makundi ya lugha ya Nguni na Sotho-Tswana. Miundo ya AWD-LSTM na QRNN ilikuwa karibu kila mara katika utendaji, ikifuatiwa na muundo wa Transformer katika seti zote za data. Mifano iliyobaki ya n-gramu, FFNN na Basic-LSTM ilikuwa na utendaji tofauti katika seti za data bila muundo wa kudumu, ingawa n-gramu na FFNN zilikuwa karibu zaidi. Utendaji duni wa mifano ya n-gramu na FFNN unawakilisha maelewano kati ya muda wa mafunzo na utendaji wa mfano. Ikiwa muda wa mafunzo ulikuwa sababu, utendaji uliopunguzwa unaweza kukubaliwa ili kuzalisha mifumo haraka zaidi. Miundo ya n-gramu pia ni ya haraka zaidi inapoulizwa katika kazi za mkondo wa chini.

p07-01.png

Jedwali 2: Matokeo ya uundaji wa lugha kwenye korasi za isiZulu na Sepedi, yaliyoripotiwa kama biti-kwa-herufi (BPC). Ukubwa wa msamiati wa BPE na idadi ya vigezo vya kila muundo pia vimeripotiwa.

## 5 Mifano ya Lugha Nyingi

Ili kufanya majaribio zaidi, sisi huchunguza uwezekano wa kupata habari za lugha za lugha mbalimbali kwa kutumia habari za mafunzo kutoka lugha mbalimbali na kuchanganua lugha zilezile zilizolengwa hapo awali. Kwa sababu za kivitendo, tunafunza tu mifano ya Transformer kwa ajili ya jaribio hili. Tunatumia korasi za NCHLT kwani zinatoa maandishi katika kikoa kilekile katika lugha zote za Afrika Kusini.

Tunafunza mifano katika mazingira kadhaa tofauti. Hasa, tulikuwa na nia ya kulinganisha athari ya mafunzo kwenye lugha za ziada kutoka kwenye kundi moja la lugha (isiZulu: lugha zote za Nguni; Sepedi: lugha zote za Sotho-Tswana) ikilinganishwa na mafunzo kwenye lugha kutoka kwenye kundi lingine la lugha (isiZulu: lugha za Sotho-Tswana; Sepedi: lugha za Nguni). Hatimaye, pia tulitathmini modeli iliyofunzwa kwa lugha zote 9 za Afrika Kusini za Kibenue-Kongo katika korasi ya NCHLT. Vigezo vya juu vya modeli viliwekwa tofauti katika kila tukio.

Matokeo yanaonyeshwa katika Kielelezo 4. Kwa lugha zote mbili zilizolengwa, kuchanganya data za mafunzo kutoka lugha nyingine za Benue-Congo huboresha utendaji. Kwa jumla, mafunzo ya lugha zaidi huboresha utendaji bila kujali kundi la lugha. Katika hali ya Sepedi kama lugha lengwa, kuunganisha lugha nyingine za Sotho-Tswana hutoa uboreshaji mkubwa wa utendaji kuliko kuunganisha lugha za Nguni. Kwa upande mwingine, kwa isiZulu, matokeo ya kujumuisha data ziada kutoka kwa familia ileile ya lugha au familia nyingine ya lugha yalikuwa sawa. Kwa modeli zote mbili za isiZulu na Sepedi, utendaji bora zaidi unapatikana kwa kuunganisha data kutoka kwa lugha zote. Tunadhani kwamba uhamishaji unaweza kuwa na ufanisi zaidi kutoka lugha zinazoandikwa kwa mtengano (Sotho-Tswana) kwenda lugha zinazoandikwa kwa muungano (Nguni) kuliko kinyume chake, lakini hili linahitaji kuchunguzwa zaidi. Matokeo yetu yanapendekeza kwamba matumizi ya data kutoka lugha nyingi ni mwelekeo wenye matumaini ya baadaye kwa ajili ya kutengeneza mifano ya lugha za Afrika Kusini.

p07-02.png

Kielelezo 4: Matokeo ya uundaji wa lugha ya lugha nyingi, yaliyoripotiwa kama biti-kwa-herufi (BPC), yaliyotathminiwa kwenye seti za majaribio za isiZulu na Sepedi. Mifano ilifundishwa kwenye lugha lengwa (ya lugha moja), na zaidi pia kwenye lugha nyingi katika kundi moja la lugha (Nguni na Sotho-Tswana, kwa mtiririko huo), lugha kutoka kundi lingine la lugha, au kwenye maandishi kutoka lugha zote 9 za Afrika Kusini ambazo si lugha rasmi za Ulaya.

## 6 Hitimisho

Majaribio yaliyofanywa katika makala hii yalionyesha kwamba mbinu zilizoboreshwa za urekebishaji na usanifu wa mfano zilizotengenezwa kwenye seti ndogo za data za Kiingereza pia huboresha utendaji wa uundaji wa lugha zinapotumika kwa lugha za Afrika kama vile isiZulu na Sepedi. AWD-LSTM na QRNN zilifanya vizuri zaidi kuliko modeli nyingine. Kama ilivyotarajiwa, n-grams na FFNNs, kama vile Basic LSTM, zilifanya chini ya mifano ya juu zaidi. Hata hivyo, modeli zenye nguvu zaidi zinahitaji gharama kubwa za kihesabu. Matokeo yetu yanaashiria kuwa uboreshaji zaidi katika uigaji wa lugha unaotegemea RNN na Transformer utakuwa na uwezekano wa kutumika moja kwa moja kwa lugha za Kiafrika zenye rasilimali chache. Zaidi ya hayo, tulionyesha kuwa BPE ni njia bora ya uundaji wa modeli za lugha zenye msamiati wazi katika modeli nyingi, ikizingatia kwa ufanisi ukubwa wa msamiati (kiwango cha neno) wa Lugha za Afrika zenye sifa ambatizi. Hatimaye, tulionyesha kuwa uigaji wa lugha nyingi ni mwelekeo wenye matumaini kwa utafiti wa siku zijazo, kwani lugha nyingi za Kiafrika hutokea katika makundi ya lugha zinazohusiana karibu ambazo zinaweza kufaidika na njia kama hiyo.

## Shukrani

Kazi hii inatokana na utafiti ulioungwa mkono kwa sehemu na National Research Foundation of South Africa (Grant Number: 129850) na South African Centre for High Performance Computing.

## Maelezo

1 Lugha za Benue-Congo ni kitengo kidogo cha familia ya lugha za Kiniger-Kongo. Lugha nyingi za Benue-Congo ni sehemu ya neno linaloitwa na wanasayansi wa lugha kama familia ndogo za Bantu au Bantoid.

2 Typology inahusu mali ya lugha na tabia ya lugha.

3 Njia hii ni muhimu hasa kama ni kutumika mara moja kwa matrices uzito kabla ya mbele na nyuma kupita, kuruhusu matumizi ya black box RNN utekelezaji kama vile NVIDIA ya cuDNN LSTM ambayo inaweza kuwa mara nyingi kwa kasi zaidi kutokana na optimizations vifaa (Merity et al., 2018b).

4 Datasets zinapatikana katika https://repo.sadilar.org/handle/20.500.12185/7

5 Inapatikana katika https://github.com/newstools

6 https://github.com/huggingface/tokenizers

7 Inapatikana kwenye https://github.com/kpu/kenlm

8 Inapatikana katika https://github.com/salesforce/awd-lstm-lm

9 https://huggingface.co/transformers/

10 https://twitter.com/srush_nlp/status/1245825437240102913

## Marejeo

Statistics South Africa. 2012. Census 2011, Census in Brief. Statistics South Africa, Pretoria.

Dzmitry Bahdanau, Kyunghyun Cho, and Yoshua Bengio. 2015. Neural machine translation by jointly learning to align and translate. In 3rd International Conference on Learning Representations, ICLR 2015.

Yoshua Bengio, Réjean Ducharme, Pascal Vincent, and Christian Jauvin. 2003. A neural probabilistic language model. Journal of machine learning research, 3(Feb):1137–1155.

James Bradbury, Stephen Merity, Caiming Xiong, and Richard Socher. 2017. Quasi-Recurrent Neural Networks. In International Conference on Learning Representations.

Catherine Chavula and Hussein Suleman. 2016. Assessing the impact of vocabulary similarity on multilingual information retrieval for bantu languages. In Proceedings of the 8th Annual Meeting of the Forum on Information Retrieval Evaluation, FIRE '16, page 16–23, New York, NY, USA. Association for Computing Machinery.

Stanley F Chen and Joshua Goodman. 1999. An empirical study of smoothing techniques for language modeling. Computer Speech & Language, 13(4):359–394.

Justin Chiu and Alexander Rush. 2020. Scaling hidden Markov language models. In Proceedings of the 2020 Conference on Empirical Methods in Natural Language Processing (EMNLP), pages 1341–1349, Online. Association for Computational Linguistics.

Zihang Dai, Zhilin Yang, Yiming Yang, Jaime Carbonell, Quoc Le, and Ruslan Salakhutdinov. 2019. Transformer-XL: Attentive language models beyond a fixed-length context. In Proceedings of the 57th Annual Meeting of the Association for Computational Linguistics, pages 2978–2988, Florence, Italy. Association for Computational Linguistics.

Jacob Devlin, Ming-Wei Chang, Kenton Lee, and Kristina Toutanova. 2019. BERT: Pre-training of deep bidirectional transformers for language understanding. In Proceedings of the 2019 Conference of the North American Chapter of the Association for Computational Linguistics: Human Language Technologies, Volume 1 (Long and Short Papers), pages 4171–4186, Minneapolis, Minnesota. Association for Computational Linguistics.

Roald Eiselen and Martin Puttkammer. 2014. Developing text resources for ten south African languages. In Proceedings of the Ninth International Conference on Language Resources and Evaluation (LREC'14), pages 3698–3703, Reykjavik, Iceland. European Language Resources Association (ELRA).

Alexander Franz and Brian Milch. 2002. Searching the web by voice. In Proceedings of the 19th International Conference on Computational Linguistics - Volume 2, COLING '02, page 1–5, USA. Association for Computational Linguistics.

Philip Gage. 1994. A new algorithm for data compression. C Users Journal, 12(2):23–38.

Yarin Gal and Zoubin Ghahramani. 2016. A theoretically grounded application of dropout in recurrent neural networks. In Proceedings of the 30th International Conference on Neural Information Processing Systems, NIPS'16, page 1027–1035, Red Hook, NY, USA. Curran Associates Inc.

Edouard Grave, Armand Joulin, and Nicolas Usunier. 2017. Improving neural language models with a continuous cache. In International Conference on Learning Representations.

Sepp Hochreiter and Jürgen Schmidhuber. 1997. Long short-term memory. Neural computation, 9(8):1735–1780.

Daniel Jurafsky and James H Martin. 2020. N-gram Language Models. In Speech and Language Processing, 3 edition, chapter 3. Online Draft.

Reinhard Kneser and Hermann Ney. 1995. Improved backing-off for M-gram language modeling. In ICASSP, IEEE International Conference on Acoustics, Speech and Signal Processing - Proceedings, volume 1, pages 181–184. IEEE.

Ankit Kumar, Ozan Irsoy, Peter Ondruska, Mohit Iyyer, James Bradbury, Ishaan Gulrajani, Victor Zhong, Romain Paulus, and Richard Socher. 2016. Ask me anything: Dynamic memory networks for natural language processing. In Proceedings of the 33rd International Conference on International Conference on Machine Learning - Volume 48, ICML'16, page 1378–1387. JMLR.org.

Peter J. Liu, Mohammad Saleh, Etienne Pot, Ben Goodrich, Ryan Sepassi, Lukasz Kaiser, and Noam Shazeer. 2018. Generating wikipedia by summarizing long sequences. In International Conference on Learning Representations.

Stephen Merity, Nitish Shirish Keskar, and Richard Socher. 2018a. An Analysis of Neural Language Modeling at Multiple Scales. CoRR.

Stephen Merity, Nitish Shirish Keskar, and Richard Socher. 2018b. Regularizing and optimizing LSTM language models. In International Conference on Learning Representations.

Stephen Merity, Bryan Mccann, and Richard Socher. 2017. Revisiting Activation Regularization for Language RNNs. CoRR.

Sebastian J Mielke and Jason Eisner. 2019. Spell once, summon anywhere: A two-level open-vocabulary language model. In Proceedings of the AAAI Conference on Artificial Intelligence, volume 33, pages 6843–6850.

Tomas Mikolov, Ilya Sutskever, Kai Chen, Greg S Corrado, and Jeff Dean. 2013. Distributed representations of words and phrases and their compositionality. In C. J. C. Burges, L. Bottou, M. Welling, Z. Ghahramani, and K. Q. Weinberger, editors, Advances in Neural Information Processing Systems 26, pages 3111–3119. Curran Associates, Inc.

B. Ndaba, H. Suleman, C. M. Keet, and L. Khumalo. 2016. The effects of a corpus on isizulu spellcheckers based on n-grams. In 2016 IST-Africa Week Conference, pages 1–10.

Laurette Pretorius and Sonja Bosch. 2009. Exploiting cross-linguistic similarities in Zulu and Xhosa computational morphology. In Proceedings of the First Workshop on Language Technologies for African Languages, pages 96–103, Athens, Greece. Association for Computational Linguistics.

Alec Radford, Jeffrey Wu, Rewon Child, David Luan, Dario Amodei, and Ilya Sutskever. 2019. Language models are unsupervised multitask learners. Technical report, OpenAI.

Rico Sennrich, Barry Haddow, and Alexandra Birch. 2016. Neural machine translation of rare words with subword units. In Proceedings of the 54th Annual Meeting of the Association for Computational Linguistics (Volume 1: Long Papers), pages 1715–1725, Berlin, Germany. Association for Computational Linguistics.

C. E. Shannon. 1948. A Mathematical Theory of Communication. Bell System Technical Journal, 27(3):379–423.

Nitish Srivastava, Geoffrey Hinton, Alex Krizhevsky, Ilya Sutskever, and Ruslan Salakhutdinov. 2014. Dropout: a simple way to prevent neural networks from overfitting. The journal of machine learning research, 15(1):1929–1958.

Sho Takase, Jun Suzuki, and Masaaki Nagata. 2018. Direct output connection for a high-rank language model. In Proceedings of the 2018 Conference on Empirical Methods in Natural Language Processing, pages 4599–4609, Brussels, Belgium. Association for Computational Linguistics.

Ashish Vaswani, Noam Shazeer, Niki Parmar, Jakob Uszkoreit, Llion Jones, Aidan N Gomez, Ł ukasz Kaiser, and Illia Polosukhin. 2017. Attention is all you need. In I. Guyon, U. V. Luxburg, S. Bengio, H. Wallach, R. Fergus, S. Vishwanathan, and R. Garnett, editors, Advances in Neural Information Processing Systems 30, pages 5998–6008. Curran Associates, Inc.

Li Wan, Matthew Zeiler, Sixin Zhang, Yann Le Cun, and Rob Fergus. 2013. Regularization of neural networks using dropconnect. In International conference on machine learning, pages 1058–1066.

Yonghui Wu, Mike Schuster, Zhifeng Chen, Quoc V. Le, Mohammad Norouzi, Wolfgang Macherey, Maxim Krikun, Yuan Cao, Qin Gao, Klaus Macherey, Jeff Klingner, Apurva Shah, Melvin Johnson, Xiaobing Liu, Łukasz Kaiser, Stephan Gouws, Yoshikiyo Kato, Taku Kudo, Hideto Kazawa, Keith Stevens, George Kurian, Nishant Patil, Wei Wang, Cliff Young, Jason Smith, Jason Riesa, Alex Rudnick, Oriol Vinyals, Greg Corrado, Macduff Hughes, and Jeffrey Dean. 2016. Google's neural machine translation system: Bridging the gap between human and machine translation. CoRR, abs/1609.08144.

Zhilin Yang, Zihang Dai, Yiming Yang, Jaime Carbonell, Russ R Salakhutdinov, and Quoc V Le. 2019. Xlnet: Generalized autoregressive pretraining for language understanding. In Advances in Neural Information Processing Systems, volume 32, pages 5753–5763. Curran Associates, Inc.

Wojciech Zaremba, Ilya Sutskever, and Oriol Vinyals. 2015. Recurrent Neural Network Regularization. CoRR.
