> Machine translation (sw) of "Automated hate speech detection in a low-resource environment" by Ethan Roberts, https://upjournals.up.ac.za/index.php/dhasa/article/view/5018, licensed Creative Commons Attribution-ShareAlike 4.0 International (https://creativecommons.org/licenses/by-sa/4.0/). Translation by Ernst van Gassen (Arktos AI Lab), made with open models (fix-qwen3.6-27b, glossary, madlad-7b, opus-mt, qwen3.6-27b); checked against the original by automated review, and sentences with errors were replaced by another open-model translation; not reviewed by a human; changes were made.

## Utambuzi wa kiotomatiki wa matamshi ya chuki katika mazingira yenye rasilimali chache

Ethan Roberts

**Taasisi**  
Roberts, Ethan  
University of Cape Town  


## Muhtasari

Tatizo la matamshi ya chuki kwenye mitandao ya kijamii ni shida inayoongezeka. Kazi nyingi zimefanywa ili kukabiliana na chuki mtandaoni, ikiwa ni pamoja na kazi ya kugundua matamshi ya chuki kwa njia ya otomatiki. Hata hivyo, tatizo la ugunduzi wa matamshi ya chuki kwa njia ya kiutomatiki kwa kiwango kikubwa bado halijatuliwa kwa kiasi kikubwa. Hii ni kwa sehemu kutokana na ugumu wa uainishaji wa maandishi mafupi bila taarifa za muktadha, changamoto za kuhakikisha ubora thabiti wa ufafanuzi, tofauti za muktadha katika maeneo na mazingira ya kijamii tofauti, na lugha isiyo rasmi na yenye tofauti fiche za maana zinazotumika kwenye mitandao ya kijamii. Ugunduzi wa kiotomatiki wa matamshi ya chuki hufanywa kuwa vigumu zaidi katika maeneo ya chini ya rasilimali ambapo mikusanyiko mikubwa ya matamshi ya chuki haipatikani. Hapa, ninawasilisha mfumo wa kuchagua sampuli kutatua baadhi ya changamoto hizi. Mfumo huu hutumia awamu za mfululizo za ufafanuzi wa data, kila moja ikiruhusu mafunzo ya chujio cha matamshi ya chuki ambacho huiboresha zaidi uwezo wetu wa kukusanya data muhimu katika awamu zinazofuata. Mfumo huu unatekelezwa kwa awamu mbili kwenye data ya Twitter iliyokusanywa kuhusu mijadala nchini Afrika Kusini, na ufanisi wake unatathminiwa kwa njia ya uchambuzi mtambuka wa seti za data kati ya awamu, pamoja na uchambuzi wa kuamua utendaji wa uainishaji wa mbinu zinazotegemea mti wa uamuzi kwenye mikusanyiko midogo ya data. Ninahitimisha kuwa mfumo huu ni njia inayoweza kutumika kwa kutengeneza korasi za matamshi ya chuki kwa ajili ya ugunduzi wa kiotomatiki wa matamshi ya chuki katika mazingira yenye rasilimali chini.

## Maneno Muhimu

uainishaji, ujifunzaji wa mashine, uchakataji wa lugha asilia, utambuzi wa matamshi ya chuki

## 1 Utangulizi

Utafiti kuhusu matamshi ya chuki kwenye mitandao ya kijamii ni eneo ambalo limepata umaarufu mkubwa katika miaka ya hivi karibuni.

Idadi ya makala zinazochunguza utambuzi wa kiotomatiki wa matamshi ya chuki, pamoja na idadi ya utafiti unaochunguza matamshi ya chuki ndani ya muktadha maalum, imeongezeka kwa kasi. Ukuaji huu umechangiwa kwa sehemu na ongezeko la watu wanaojihusisha katika nafasi ya mtandao, na uhusiano kati ya mazungumzo kwenye mitandao ya kijamii na matukio yanayohusiana na ulimwengu halisi. Mfano mmoja kama huo ni uasi wa Marekani (Lee et al. 2022). Kwa kuzingatia kiasi kikubwa cha data inayohitaji kuchambuliwa ili kutatua tatizo hili, ujifunzaji wa mashine unaweza kuwa zana muhimu ya uchambuzi. Hata hivyo, utafiti mwingi kuhusu ujifunzaji wa mashine kwa ajili ya kugundua matamshi ya chuki umelenga Kaskazini mwa dunia, na suluhisho za algoriti na seti za data zilizotengenezwa nje ya nchi (Poletto et al. 2021; Qian et al. 2019; Velankar et al. 2022) hazina ufanisi zinapotumika Afrika Kusini kwa sababu ya tofauti katika lugha na mazingira maalum ya masuala ya kijamii na kisiasa.

Kazi nyingi tayari zimefanyika kwa kutumia kanuni au mbinu zinazotegemea kamusi ili kuhesabu sumu na hisia (Hutto na Gilbert 2014; Loria 2018; Watanabe et al. 2018). Hata hivyo, njia hizi zinaugua kutokana na ukosefu wa uelewa wa habari za muktadha, na mara nyingi zinaathiriwa na upendeleo. Kwa mfano, Sap et al. (2019) wanaonyesha kuwa ufafanuzi wa matamshi ya chuki unaweza kuwa na upendeleo kulingana na lahaja au lugha ya kila siku, hasa, tweet zilizoundwa kwa "African-AmericanEnglish" zina uwezekano wa mara 1.5 zaidi wa kutajwa kama ya kuudhi. Zaidi ya hayo, ubora wa ufafanuzi umethibitishwa kuwa na athari mbaya kwa mifano ya uainishaji (Waseem 2016). Ufafanuzi sahihi pia umethibitishwa kuwa mgumu kwa ajili ya kutofautisha lugha yenye kuudhi na lugha yenye chuki. Hii imeshughulikiwa katika utafiti unaochunguza uainishaji katika makundi matatu wa hotuba ya mtandaoni (Davidson et al. 2017), ingawa upendeleo bado unatokea wakati wa kutambua hotuba ya kuudhi na yenye chuki kati ya makundi yaliyolengwa. Njia za kupunguza makosa ya mfumo na upendeleo pia zimechunguzwa, na ni michango muhimu kwa uwanja huu. Hizi ni pamoja na ujalizaji data (Vidgen et al. 2021) ili kuboresha utendaji wa uainishaji na vigezo vya kutambua machapisho ambayo yana uwezekano zaidi wa kuonyesha upendeleo kati ya wafafanuzi (Akhtar et al. 2019), ingawa ya mwisho inahitaji wafafanuzi kadhaa kuweka lebo kwa kila chapisho.

Utafiti mwingi umechunguza matumizi ya kujifunza kwa kina katika utambuzi wa matamshi ya chuki mtandaoni, ikiwa ni pamoja na matumizi ya kuhamisha mafunzo yaliyotumika kwa mifumo ya Transformer kwa ajili ya utambuzi wa matamshi ya chuki (Adewumi et al. 2022; Mnassri et al. 2022; Subramaniam et al. 2022). Hata hivyo, bado kuna makubaliano machache kuhusu njia bora za utambuzi wa kiotomatiki wa matamshi ya chuki, hasa kutokana na changamoto zinazobadilika kwa asili katika utekelezaji wa utambuzi wa matamshi ya chuki katika muktadha tofauti. Kwa kushangaza, Galke na Scherp (2021) wameonyesha kuwa mifumo ya mfuko wa maneno (BoW) inaweza kushinda mifumo inayotegemea grafu katika kazi za uainishaji wa maandishi.

Changamoto ya ziada kwa watafiti wanaochunguza matamshi ya chuki mtandaoni katika mazingira yenye rasilimali chache, yaani katika muktadha maalum ambapo seti kubwa za data zilizopo hazipatikani, ni kwamba gharama ya kukusanya na kufafanua kiasi kikubwa cha data ni kizuizi kikubwa cha kushughulikia matatizo yanayoshughulikiwa kwa urahisi zaidi katika Kaskazini ya Dunia. Zaidi ya hayo, gharama ya kufunza mifano ya lugha ya hali ya sasa ni kizuizi kwa watafiti wengi pia (Schwartz et al. 2020).

Ili kushughulikia changamoto hizi, katika makala hii ninawasilisha mfumo wa ukusanyaji wa data na ufafanuzi katika mazingira yenye rasilimali chache. Mfumo huo ni njia ya kuongeza rasilimali za ufafanuzi, ambazo ni ghali na chache, ili kuzalisha korasi kwa ajili ya kutambua matamshi ya chuki kwa kiutomatiki katika mazingira yenye rasilimali chache. Sehemu ya 2 inaelezea mfumo uliopendekezwa na kuelezea ukusanyaji wetu wa data, Sehemu ya 3 inawasilisha matokeo ya kutambua matamshi ya chuki ikilinganisha idadi ya mbinu za kujifunza dhaifu, na Sehemu ya 4 inajadili hitimisho. Kazi ya wakati ujao, ambayo ina mambo mengi, inazungumziwa katika Sehemu ya 5.

## 2 Ukusanyaji wa Data na Mbinu

Hakuna utaratibu mmoja bora wa kukusanya data kwa ajili ya korasi za matamshi ya chuki mtandaoni. Hata hivyo, kusawazisha mikakati ya ukusanyaji wa data ni jambo muhimu la kuzingatia katika kuhakikisha utafiti unaoweza kurudiwa. Waandishi, hata hivyo, wameelezea mikakati pana ya ukusanyaji wa data kwa ajili ya masomo ya ubora katika uwanja huu (k.m. Gerbaudo (2016)). Hizi ni pamoja na sampuli ya machapisho maarufu zaidi, sampuli nasibu, na sampuli ya kuzingatia kwa karibu. Sampuli ya nasibu ni njia pekee ya kuhakikisha seti ya data inayowakilisha takwimu na kwa seti za majaribio ambazo vipimo vya kiwango kama sehemu ya matamshi ya chuki vinaweza kubainishwa, ingawa ni ngumu kutekeleza katika mazoezi, na si sahihi kwa kuandaa korasi za matamshi ya chuki kwa sababu sehemu ya matamshi ya chuki ni ndogo sana.

## 2.1 Mfumo wa Kuchuja

Hapa ninaelezea mfumo wa ukusanyaji wa data na ufafanuzi ili kuwezesha mafunzo ya mifumo ya kugundua matamshi ya chuki kwa otomatiki. Mfumo huu unalenga kuongeza faida ya rasilimali za ufafanuzi kwa njia inayoweza kupanuka kutoka kwa hali za data za chini sana hadi za rasilimali nyingi. Inahusisha hatua za mfululizo za ufafanuzi wa data, ambapo kila moja inawezesha maendeleo na uboreshaji wa chujio cha matamshi ya chuki ambacho kinaimarisha zaidi uwezo wetu wa kufafanua data muhimu katika hatua zinazofuata. Chujio cha matamshi ya chuki ni algoriti ambayo ni njia ya kuchuja kiasi kikubwa cha maudhui ya mtandaoni ambayo kwa kiasi kikubwa ni 'kawaida', na kuchagua kwa upendeleo data ambazo ni za chuki zaidi au za kukera. Njia hii ya kuchuja matamshi ya chuki inakuwa na ufanisi zaidi kwa kila hatua ya ukusanyaji wa data na ufafanuzi, na kusababisha seti ya data yenye maelezo zaidi na yenye lengo maalum ambapo wafafanuzi wa kibinadamu wanaweza kutoa lebo.

Ingawa mfumo huu unatekelezwa kwa awamu mbili katika makala hii, kwa ujumla unaweza kutumika kwa idadi yoyote ya awamu. Kwa awamu n, mtu huanza kwa kugawanya seti ya data iliyokusanywa yote katika sehemu n tofauti. Vipande hivi havihitaji kuwa na ukubwa sawa. Hii inafuatiwa na ufafanuzi wa data ya awamu ya kwanza, kufafanua kama kila chapisho ni ya chuki au la. Baada ya awamu ya kwanza ya ufafanuzi, kifaa cha kutambua kinaweza kufundishwa kwenye data ya awamu ya kwanza, ili kutabiri uwezekano kwamba chapisho la mtandao ni la chuki. Uwezekano huu ni kiashiria cha "chuki" ya kila chapisho. Ingawa hii inafanywa kwa kutumia Kifaa cha Kutambua cha Msitu wa Nasibu kilichofundishwa kwenye vipengele vya unigram na bigram vya chapisho katika jaribio hili, kuna chaguzi nyingi zinazowezekana za kifaa cha kutambua kinachotegemea maandishi. Kifaa cha kutambua kilichofundishwa kisha hutumika kuzalisha uwezekano uliotabirika wa chuki kwa chapisho zote katika awamu inayofuata.

Hatua inayofuata ni kuchagua kwa kipaumbele machapisho yenye kiwango cha juu cha chuki iliyotabiriwa kwa ajili ya ufafanuzi ili kupambana na tatizo kwamba data iliyokusanywa kutoka mitandao ya kijamii inaonyesha uwiano wa chuki/sio chuki usio sawa sana. Kwa kutumia uwezekano uliopewa kila chapisho, mtu anaweza kuchagua kwa kipaumbele data yenye uwezekano wa juu wa chuki. Hii inaweza kufanywa kwa kuchagua sampuli za data kutoka katika hatua hii mpya, ikiwa na uwezekano wa uteuzi sawia na uwezekano wa chuki kwa kila chapisho. Data iliyopunguzwa inayotokana na awamu hii inaweza kisha kufafanuliwa, na kiainishaji kufunzwa upya kwa kutumia data zote zilizofafanuliwa. Kwa hatua ya i, i ∈ [2, n], uwezekano kwamba kila chapisho ni cha chuki hutengenezwa kwa kutumia kiainishaji kilichojifunza kwenye hatua za awali (i −1).

Kizuizi cha njia hii ya sampuli kwa awamu za mfululizo ni kwamba upendeleo wa mfumo unaweza kuingizwa katika awamu zote zinazofuata, na kulingana na data na lebo zote katika awamu za awali. Kwa mfano, mada za chuki zinazofunikwa kwa kina zaidi katika awamu za awali zina uwezekano mkubwa wa kuchaguliwa katika awamu zinazofuata, na mada zisizowakilishwa kwa kutosha zina uwezekano mdogo wa kuchaguliwa. Muhimu zaidi, hii inamaanisha kwamba data iliyokusanywa katika awamu zinazofuata ya kwanza ina uwezekano wa kuwakilisha kwa upungufu aina zinazoweza kuvutia utafiti za chuki ikiwa data katika awamu ya kwanza hazitoshi kuwa za kiwakilishi. Hii ina uwezekano wa kusababisha maeneo ya upofu katika algoriti zozote zinazotokana za kutambua kiotomatiki matamshi ya chuki.

Chaguo la mkakati wa sampuli linaweza kuwa na athari kubwa kwenye kiwango cha upendeleo wa mifumo. Chaguo zuri la mkakati wa sampuli linaweza kwa kiasi fulani kupunguza kiwango ambacho upendeleo wa mifumo unaweza kutokea. Kwa mfano, upendeleo dhaifu wa kuchagua maudhui yenye chuki zaidi utazalisha kiwango cha chini cha upendeleo (fafanua aina ya upendeleo) kuliko upendeleo imara. Mkakati mwingine wa sampuli unaofaa ni kuchagua sawasawa kutoka kwenye nafasi ndogo ya "uwezekano wa kuwa na chuki". Hii itasababisha seti ya data ambapo kila kitu kina uwezekano sawa wa kuwa na chuki sana kama vile kuwa na chuki kidogo sana. Hata hivyo, njia hii ya sampuli pia ina uwezekano wa kutoa kiwango kikubwa cha upendeleo kwa sababu idadi ya machapisho yenye chuki sana ni ndogo sana. Bila kujali chaguo la mkakati wa sampuli, faida inayowezekana ya kufunika data zaidi za chuki kwa rasilimali zilizopungua inahitaji kupimwa dhidi ya hatari ya kuingiza upendeleo kwenye seti ya data.

Katika makala hii, njia rahisi ya uteuzi wa data imetumika, ambapo awamu ya pili ya data imegawanywa katika sampuli ya uhasama mkubwa na sampuli ya uhasama mdogo, na data zinachaguliwa kutoka kwenye kila moja kwa uwezekano sawa. Kipimo cha kutofautisha sampuli zenye chuki nyingi na chuki chache kinatambuliwa kupitia tathmini ya ubora wa sampuli zinazotokana na majaribio na makosa. Ninaona njia hii ya ad hoc kuwa na ufanisi katika mazoezi, kwa sababu uwezekano unaorudishwa na kiainishaji haujarekebishwa vizuri na ukubwa mdogo wa mfumo unamaanisha kuna makundi ya machapisho yote yenye uwezekano sawa wa kuwa na chuki. Hii ya mwisho imeonyeshwa katika Kielelezo 1.

Mpangilio huu unatekelezwa kwa data zilizokusanywa karibu na matukio maalum au milipuko ambayo ina uwezekano wa kuvutia mazungumzo na chuki. Wakati kukusanya data kulingana na utafutaji wa matusi na lugha ya matusi pia inawezekana, aina hizi za machapisho hutambuliwa kwa urahisi zaidi na wasimamizi wa maudhui kwenye majukwaa ya mitandao ya kijamii, na kufanya utafutaji wa baadaye kwa maudhui haya kuwa vigumu. Ikiwa hii ni sababu kuu ya kukosekana kwa aina hii ya chuki katika takwimu tunazokusanya au la, aina hii ya chuki imeenea kidogo katika takwimu zilizokusanywa kwa ajili ya utafiti huu na pia katika uchunguzi wa kiethnografia mtandaoni tunaofanya ili kuchunguza mijadala. Mbali na kukusanya data karibu na maeneo fulani ya moto, machapisho hukusanywa kutoka kwa idadi ya watumiaji wenye chuki ambao huchapisha kwa wingi ndani ya mijadala hii na kuvutia mwingiliano mkubwa, kwa mfano kupitia retweets na majibu. Kutambua na kufuatilia watumiaji wenye chuki imechunguzwa (Horta Ribeiro et al. 2018) na imeonyeshwa kuwa mbinu muhimu katika kukabiliana na chuki mtandaoni. Kwa kutumia istilahi iliyozungumziwa na Gerbaudo (2016), mkakati wa ukusanyaji wa data uliopendekezwa hutumia mchanganyiko wa zoom-in na sampuli ya juu.

## 2.2 Data

Ukusanyaji wa data wa utafiti huu ulifanywa na kikundi cha watafiti na wafafanuzi, na hivyo ninarejelea "sisi" wa pamoja katika maelezo haya yote. Tunakusanya data ya Twitter kuhusu idadi ya mjadala nchini Afrika Kusini, hasa maandamano shuleni ya Brackenfell High School, na mauaji ya wakulima Senekal. Matukio yote mawili haya yalipata msukumo mkubwa katika vyombo vya habari vya kawaida na kwenye mitandao ya kijamii nchini Afrika Kusini. Seti ya data inajumuisha, kwa kiasi kikubwa, tweet zilizoundwa kwa Kiingereza, ingawa lugha nyingi za slang ni za kawaida. Twiti zilizoandikwa kwa lugha za Kiafrikaans, Sesotho, Xhosa na Zulu hufanya sehemu ndogo ya seti ya data. Sehemu sahihi inatambuliwa tu kupitia utambuzi wa lugha wa moja kwa moja wa Twitter, na si sahihi kwa lugha yenye rasilimali ndogo au iliyoundwa kwa namna isiyo rasmi sana. Kuweka lebo za makundi mawili "hate"/"not hate" kwenye seti hii ya data huunda data yetu ya awamu-I. Kwa awamu ya pili ya ukusanyaji wa data, tunazingatia idadi kubwa ya mada, ambazo zimeelezewa kwenye Jedwali 1. Tunakusanya tweets kwa kutumia mchanganyiko wa Twitter API, na Communalytic (Gruzd na Mai 2021). Faida ya kutumia Communalytic ni kwamba inakusanya majibu na majibu ya majibu ya tweet zinazochunguzwa moja kwa moja, ikitoa mazungumzo kamili zaidi na hivyo maelezo kamili ya mjadala unaochunguzwa. Hasa, matumizi ya Communalytic yanapinga kwa kiasi fulani mfumo wa kujichagua (Tufekci 2014) watu wanaopost na hashtag maalum au kutumia maneno maalum wanatangaza msaada wao kwa mtazamo maalum au mwelekeo wa kisiasa. Kwa kujumuisha majibu na majibu ya majibu, machapisho ambayo hayapo katika seti ya data kutokana na mfumo huu wa kujichagua yanajumuishwa.

Takwimu hizi zimewekewa lebo na kundi la wafafanuzi 8, ambao wengi wao ni wanafunzi wa shahada ya uzamili katika Chuo Kikuu cha Cape Town. Hii ni tofauti ya kipekee, na gharama kubwa, kutoka kwa tafiti nyingi (k.m. Burnap na Williams (2015); Davidson et al. (2017); Waseem (2016)) ambazo hutoa kazi ya ufafanuzi kwa wafanyakazi wa mbali kupitia majukwaa kama vile Mechanical Turk. Hii yenyewe, hata hivyo, haihakikishi viwango vya juu vya ubora wa ufafanuzi wala upatanifu kati ya wafafanuzi. Data zimefafanuliwa kwa makundi 2, na kila chapisho limechambuliwa kama sehemu ya mazungumzo/mfuatano badala ya peke yake. Kikundi cha kwanza ni uainishaji jozi wa kama chapisho hilo ni matamshi ya chuki au la, na cha pili ni kiwango cha kuudhi kwenye kiwango cha 1-10. Wafafanuzi walipewa maagizo kwa mchakato wa ufafanuzi kupitia warsha juu ya matamshi ya chuki na kufafanua kwa ajili ya matamshi ya chuki, na pia walishiriki katika mikutano ya kila wiki ya kufuata ili kujadili nyenzo. Waliagizwa kutoa alama za kiwango cha kuudhi kulingana na jinsi msomaji wa wastani angeona nyenzo hiyo kuwa ya kuudhi kiasi gani. Kuhusu uainishaji wa kategoria ya "chuki"/"si chuki", ufafanuzi wa matamshi ya chuki unafuata ulioelezewa katika Sehemu 10 ya Sheria ya Kuendeleza Usawa na Kuzuia Ubaguzi Usio wa Haki Namba 4 ya Mwaka 2000 (PEPUDA). Hasa, nyenzo zinahitaji kuonyesha nia wazi ya kuwajeruhi, kusababisha au kuchochea madhara, na kueneza au kusambaza chuki ili iweze kutangazwa kama matamshi ya chuki.

Hata hivyo, ni muhimu kuzingatia kwamba kelele katika viwango vya kuudhi, ndani ya makundi ya wafafanuzi na pia kati ya wafafanuzi, ni kubwa mno kiasi cha kutostahili kujumuishwa katika utafiti wa siku zijazo unaohusisha kiasi kidogo cha data, na uainishaji wa makundi matatu wa data za chuki, za kuudhi na safi kama ilivyopendekezwa na Davidson et al. (2017) unaweza kuwa na faida zaidi.

Kipima cha uainishaji cha msitu wa nasibu kilichojifunza kwenye data ya awamu-I iliyofafanuliwa hutumika kuzalisha uwezekano kwamba kila chapisho katika seti yetu ya data ya awamu-II ni ya uhasama. Ingawa njia zaidi zinazotegemea miti zinachunguzwa katika Sehemu 3, matumizi ya algoriti za kuongeza nguvu yameachwa hapa ili kuepuka ufaafu kupita kiasi kwenye seti ndogo ya data ya awamu-I. Vipengele vya n-gramu hutumika kwa uchambuzi huu, ambapo n ∈ [1, 2], ingawa ni muhimu kuzingatia kwamba vipengele vya marudio ya neno-mara nyingi ya hati (TF-IDF) ni chaguo mbadala chenye uwezo. Hata hivyo, tofauti inayotokana katika utendaji wa uainishaji kwa kutumia mbinu hizi mbili ni ndogo, na hivyo ni ile ya kwanza pekee inayoripotiwa kwa urahisi. Utekelezaji wa scikit-learn (Pedregosa et al. 2011) wa viainishaji vya msitu wa nasibu hutumika kwa uchambuzi huu, ambapo vigezo vya juu vinatambuliwa kwa kutumia utafutaji wa gridi kulingana na wastani wa utendaji wa uainishaji katika tathmini ya uthibitishaji wa mikunjo 5 kwenye data ya awamu-I pekee. Vigezo vya juu vinavyotokea kwa kutumia njia hii ni sawa na vile vilivyopatikana kwa kupunguza ufaafu kupita kiasi tu (yaani, kuchagua kina cha juu cha miti, idadi ya makadirio, na kuchagua thamani inayofaa kwa CCPα). Haishangazi kwamba utendaji bora unapatikana kwa kuzingatia tu (kwa kiasi kikubwa) kupunguza ufaafu kupita kiasi, ikizingatiwa ukubwa mdogo wa seti ya data ya awamu-I. Uwezekano unaotokea kwa kutumia njia huu unaonyeshwa katika Picha 1.

p05-01.png

Picha 1: Histogramu zinazoonyesha maudhui ya chuki yaliyotabiriwa kwa kila mada iliyoelezwa katika Jedwali 1 kwa data ya awamu ya pili. Uwezekano uliochorwa umetengenezwa kwa kutumia kifaa cha kutambua cha msitu wa nasibu kilichojifunza kutoka kwa data iliyokusanywa katika awamu ya kwanza kama ilivyojadiliwa katika Sehemu 2.2. Mistari iliyovunjika wima ni viwango vinavyotofautisha sampuli zenye chuki kubwa na ndogo kama ilivyoelezwa katika Jedwali 1.

Jedwali 1: Muhtasari wa mada na/au hashtags (#) zinazounda seti ya data ya awamu-II. Safu ya kushoto zaidi inaonyesha nambari za mada, ambazo zinalingana na michoro katika Picha 1. Vizingiti vilivyotumika kutofautisha sampuli za chuki kubwa na chuki ndogo kutoka kwenye kila mada vinaonyeshwa katika safu ya kulia. Maelezo ya jinsi vizingiti vya uwezekano vinavyobainishwa na kutumika yanatolewa katika Sehemu 2.2.

p06-01.png

Data tuliyokusanya wakati wa awamu-I ya utafiti huu ina machapisho 4799 ambayo 9.8% yamealamishwa kama uhasama, na awamu-II ina machapisho 9115 ambayo 10.8% yamealamishwa kama uhasama. Hata hivyo, sehemu ndogo ya data ya awamu ya II inayounda sampuli ya chuki ya juu ina asilimia 15.7 ya machapisho yaliyotangazwa kama chuki na sampuli ya chuki ya chini ina asilimia 5.9 iliyotangazwa. Hii inaashiria kuwa mkakati tofauti wa kuchagua sampuli (kwa mfano, kuchagua data 10% kutoka sampuli ya uhasama mdogo badala ya 50%) kwa ajili ya kuandaa seti ya data ya awamu-II kunaweza kutoa seti ya data ya mwisho yenye sehemu kubwa zaidi ya maudhui ya uhasama. Zaidi ya hayo, mtu angetarajia mchakato huu kuwa na ufanisi zaidi na ujumuishaji wa awamu za ziada za ukusanyaji wa data, ingawa uchunguzi huu umeachiwa kazi ya baadaye.

## 2.3 Mifano na Vipengele

Viainishaji vitatu vinavyotegemea miti ya uamuzi vinachunguzwa katika chambuzi zinazofuata: viainishaji vya msitu wa nasibu, viainishaji vya mashine ya kuongeza gradient nyepesi (LightGBM) na viainishaji vya CatBoost. Katika kesi zote, chaguo za vigezo vya juu za makadirio hutengenezwa kwa kutumia uboreshaji wa Bayesian. Maelezo kuhusu uboreshaji huu wa vigezo vya juu yamejumuishwa katika Kiambatisho A.

Kama vile uchaguzi wa data ulioelezewa katika Sehemu 2.2, vipengele vya unigram na bigram vinatumika kwa uchambuzi wa kati ya seti za data ulioelezewa katika Sehemu 3. Ukubwa wa msamiati wa seti ya data kamili ni 24239, na idadi ya jumla ya vipengele (unigrams na bigrams) vilivyotumika katika uchambuzi ni 10 5, ambapo vipengele 75761 vilivyobaki ni bigrams zinazotokea mara nyingi zaidi katika seti ya data. Hata hivyo, vipengele vilivyotumika katika kila fold katika uchambuzi ulioelezewa katika Sehemu 3, vina msamiati mdogo zaidi wa matokeo, kwani vipengele huamuliwa kutoka kwa seti ya mafunzo ya fold hiyo pekee ili kuepuka uvujaji. Seti ya data kamili iliyotumika katika uchambuzi mtambuka wa seti za data ina machapisho/mifano 13914, na ina wastani wa hesabu ya maneno 26.6 kwa kila chapisho.

## 3 Matokeo

Kutoa ripoti juu ya ufanisi wa mbinu iliyoelezwa katika Sehemu ya 2 ni changamoto, kwani kwa kawaida mtu angependelea kulinganisha matokeo yanayotumia mfumo huu na matokeo yanayotumia seti sawa ya tweets zilizochaguliwa kwa nasibu juu ya mada hizo hizo. Gharama ya kufafanua seti za data kubwa vya kutosha kufanya uchambuzi huu ni bado kizuizi cha kutumia njia kama hiyo. Badala ya hili, ninafanya uchambuzi mbili, ambazo zinaonyesha vipengele vya mbinu ya ufafanuzi wa data iliyochukuliwa kwa hatua zilizoelezwa katika Sehemu 2.1. Kwanza ni uchambuzi mtambuka wa seti za data (k.mf. Chen et al. (2020); Thambawita et al. (2020); Zandamela et al. (2022)) kati ya awamu-I na II, ambayo hupima vipengele vya ubora wa data zilizokusanywa na kuchaguliwa kwa mfuatano. Pili ni uchambuzi wa kawaida unaojaribu utendaji wa uainishaji wa idadi ya viainishaji vinavyotegemea miti ya maamuzi kwenye seti ya data kamili (awamu-I na II zilizounganishwa), na kubaini ni kipi kinachofaa zaidi kwa kutambua matamshi ya chuki chini ya viwango vya data vya chini.

Seti ya data ya awamu-II inachakatwa kwa kutumia sampuli ya matabaka ya nasibu kwa uchambuzi wa kati ya seti za data, ili kuhakikisha ukubwa unaoweza kulinganishwa na seti ya data ya awamu-I. Ukubwa wa seti za data husika umetangazwa katika Sehemu 2.2. Uchambuzi wa kati ya seti za data unajumuisha uchambuzi mdogo wa nne: (1 na 2) uchambuzi wa kawaida unaopima utendaji wa uainishaji ndani ya awamu kwenye awamu I na II, (3) kupima utendaji wa uainishaji kwa kufunza kwenye awamu-I na kujaribu kwenye awamu-II, na (4) kupima utendaji wa uainishaji kwa kufunza kwenye awamu-II na kujaribu kwenye awamu-I. Matokeo ya uchambuzi wa sehemu hizi yameonyeshwa katika Kielelezo 2. Kielelezo kinaonyesha alama za wastani za Matthew's Correlation Coefficient (MCC), pamoja na makadirio ya kutokuwa na uhakika yanayozingatia tofauti kati ya mikunjo na matumizi tofauti ya mifumo ya uainishaji. Uchambuzi mdogo 1 na 2 unafanywa kwa kutumia uthibitishaji mtambuka wa matabaka wa foldi 5 kwa kutumia mifano iliyoelezwa katika Sehemu 2.3. Uchambuzi mdogo 3 na 4 unafanywa kwa kutumia sampuli ndogo 5 za matabaka kutoka kwenye seti ya data ya awamu-II. Matokeo ya wastani kwa uchambuzi huu yameonyeshwa katika Kielelezo 2.

Matokeo ya uchambuzi wa kati ya seti za data, ingawa hayakokusudiwa kutoa picha kamili ya ufanisi wa njia ya ukusanyaji wa data kwa hatua, yanatoa kiwango fulani cha ufahamu kuhusu muunganisho wa seti za data zilizokusanywa mfululizo. Kutengeneza utabiri kwenye data ya hatua ya pili hutoa utendaji mbaya wa uainishaji katika uchambuzi ulioelezewa hapo juu. Hii ni kwa sababu ya idadi kubwa ya mada zinazofunikwa na seti ya data ya hatua ya pili, na hivyo kiwango cha juu cha tofauti katika seti ya data.

Uchambuzi wa pili uliowasilishwa hapa unachunguza ufanisi wa viainishi vinavyotegemea miti kwa ajili ya kugundua matamshi ya chuki kwa kutumia seti ya data iliyochanganywa iliyojadiliwa katika Sehemu ya 2.2. Viainishi vilivyochukuliwa ni LightGBM, CatBoost na Random Forests. Utendaji kazi wa kila kiainishaji unatathminiwa kwa kutumia uthibitishaji mtambuka wa mikunjo 5 juu ya seti ya data iliyochanganywa. Hata hivyo, katika kila mkunjo, 10% ya data zinabaki kwa ajili ya uthibitishaji ili kuamua kiwango cha uainishaji kinachofaa. Hii ni hatua muhimu, kwani viainishaji vilivyofunzwa vina usawazishaji duni sana bila kutumia mbinu za usawazishaji kama vile usawazishaji wa Platt au urejeshaji wa isotonic. Matokeo ya uchambuzi huu yamefupishwa katika Jedwali 2.

p07-01.png

Picha 2: Alama za MCC za kati ya awamu zinazoonyesha utendaji wa uainishaji kwa uchambuzi wa kati ya seti za data ulioelezewa katika Sehemu 3. Alama zilizoonyeshwa ni wastani wa alama za kila mkunjo katika uchambuzi wa uainishaji kwa kutumia uthibitishaji mtambuka wa mikunjo 5, na makadirio ya kutokuwa na uhakika ni mkengeuko wa kawaida wa alama hizo. Alama ya 1 inaonyesha uainishaji kamili, na alama ya 0 inalingana na kubahatisha.

Jedwali 2: Matokeo ya uainishaji yanayoonyesha utendaji wa idadi ya viainishaji vinavyotegemea miti kwa ajili ya kutambua matamshi ya chuki. Vipimo vinavyozingatiwa ni Mgawo wa Uhusiano wa Matthew (MCC) na usahihi. Wakati wa kutathmini modeli za uainishaji zenye seti za data zisizolingana, MCC ni kipimo chenye habari zaidi kuliko usahihi kwa kuwa hakiathiriwi na kutolingana kwa makundi. Alama za MCC za 1 zinalingana na uainishaji kamili, 0 na kubahatisha, na -1 na uainishaji usio sahihi kabisa.

p07-02.png

RandomForest 0.232 ± 0.025 85.53 ± 0.85

LightGBM inaonyesha utendaji bora wa uainishaji chini ya vigezo vyote viwili vilivyochukuliwa, ingawa utendaji wa CatBoost uko ndani ya kiwango cha makosa. Zaidi ya hayo, napata gharama ya hesabu ya LightGBM kuwa chini kwa kiasi kikubwa kuliko ile ya CatBoost na Random Forests. Muhtasari wa gharama za kihesabu kwa kila algoriti unaonyeshwa kwenye Jedwali 3. Tofauti hii katika utendaji wa kompyuta ni hasa kutokana na mikakati tofauti ya ukuaji wa mti inayotumika na algorithms husika. Hasa, LightGBM hutumia mkakati wa kugawanya kwa kuzingatia majani kinyume na mkakati wa kugawanya kwa kuzingatia ngazi, ambayo inaruhusu maendeleo bora zaidi ya miti sahihi ya uainishaji. Hii ni muhimu hasa wakati idadi ya vipengele katika data ni kubwa sana. Ingawa mkakati huu wa ukuaji wa miti unaweza kuongeza uwezekano wa ufaafu kupita kiasi, hii inaweza kupunguzwa kidogo kupitia kikomo cha kina cha juu cha miti na matumizi ya urekebishaji.

Jedwali 3: Muda wa mafunzo na majaribio kwa viainishaji vilivyochunguzwa katika uchambuzi huu. Muda ulioripotiwa ni wa utekelezaji wa algoriti za CPU kwenye mkunjo mmoja (wa uthibitishaji wa mikunjo 5) kwenye seti kamili ya data. Uchambuzi huu ulifanywa kwenye kichakataji chenye Intel Quad-Core i7 yenye 2.9GHz.

p08-01.png

Mbali na uainishaji wa matamshi ya chuki, pia ninachambua utendaji wa utabiri kwa kutumia alama za kuudhi zilizoelezwa katika Sehemu 2.2. Hata hivyo, kama ilivyoelezwa katika Sehemu 2.2, kelele kwenye lebo na vipengele vya maandishi vilivyotawanyika hufanya kuwa vigumu kuzalisha utabiri wa kuudhi. Hii inakadiriwa kupitia uchambuzi wa urejeshi kwa kutumia urejesha wa msitu wa nasibu uliofunzwa kwenye vipengele vilevile vya maandishi kama katika uchambuzi ulio juu. Matokeo yanakamilika kwa Hitilafu ya Wastani ya Mraba (MSE) ya 4.159±0.124 na R 2 ya 0.094 ± 0.012. Kwa kuzingatia utendaji duni wa kutumia alama za kuudhi, uchambuzi zaidi wa kutumia alama hizi haujajumuishwa katika kazi hii.

## 4 Maoni ya mwisho

Uchunguzi sahihi wa moja kwa moja wa chuki mtandaoni bado ni kazi ngumu sana, hata wakati seti kubwa za mafunzo zinazohusiana zinapatikana. Hii ni kwa sehemu kutokana na ukweli kwamba machapisho mafupi kwenye mitandao ya kijamii yanategemea sana muktadha na tofauti fiche za maana, na kufanya uainishaji wake kuwa changamoto hata kwa wafafanuzi wa binadamu.

Kwa ujumla, mfumo uliopendekezwa katika kazi hii unaonyesha njia ya kimfumo ya kushughulikia tatizo la kutambua kiotomatiki matamshi ya chuki, na inatoa njia ya kuunda korasi ya matamshi ya chuki iliyofafanuliwa katika mazingira ya rasilimali ndogo. Utendaji uliopatikana katika uchambuzi uliotolewa katika Sehemu ya 3 unaonyesha ufanisi wa mfumo huu kwa kutumia tu vipengele rahisi vya maandishi. Hii inaonyesha kuwa mfumo huu ni njia inayoweza kutumika kwa kukabiliana na chuki mtandaoni katika muktadha maalum wa kijiografia au kisiasa, ambapo seti kubwa za data zilizopo hazipatikani. Uchambuzi ninaouwasilisha wa kati ya seti za data unaonyesha mshikamano kati ya awamu tofauti za ukusanyaji wa data katika pande zote mbili, ikionyesha kuwa njia hii inafaa kwa ajili ya kutumia kikamilifu rasilimali za ufafanuzi katika utafiti wowote wa kutambua matamshi ya chuki.

Ingawa takwimu zilizotayarishwa kwa awamu ya pili ya utafiti hazina sehemu kubwa ya chuki kuliko takwimu zilizokusanywa awali (10.8% dhidi ya 9.8%), wafafanuzi wanasema kuwa awamu ya pili ya takwimu ilikuwa na chuki zaidi kwa wastani. Tathmini hii ya ubora inahitaji uchunguzi zaidi, hasa kwa sababu kutenganisha lugha ya chuki na lugha ya kuudhi tu ni jambo muhimu la kuzingatia katika utayarishaji wa korasi za matamshi ya chuki mtandaoni (Davidson et al. 2017; Watanabe et al. 2018). Aidha, uchunguzi katika sampuli ya chuki ya juu katika data ya awamu ya II inaonyesha kwamba sehemu ya chuki inaweza kuongezeka hadi 15.7% kwa mkakati tofauti wa uteuzi.

Zaidi ya hayo, ninahitimisha kuwa LightGBM inatoa njia bora na ya vitendo zaidi ya uainishaji wa matamshi ya chuki inayotegemea miti ya uamuzi, na ni mgombea anayefaa zaidi, kati ya wale waliofikirwa hapa, kwa kulinganisha na mbinu za hali ya juu zaidi katika mazingira ya rasilimali ndogo.

## 5 Kazi za Baadaye

Tatizo la kutambua kiotomatiki matamshi ya chuki kwenye mitandao ya kijamii ni moja ambalo ni gumu kutatua, kwa sehemu kutokana na utofauti wa data ya msingi katika muktadha tofauti na maoni binafsi ya wafafanuzi. Ingawa utafiti mwingi tayari umefanyika juu ya mada hii, bado kuna nafasi kubwa ya kufanya kazi zaidi.

Baadhi ya upanuzi huo umeonyeshwa hapa chini:

1. Hatua za ziada za ukusanyaji wa data na ufafanuzi zingeweza kuruhusu tathmini ya kiidadi zaidi ya kama mfumo huu unatoa utambuzi bora wa kiotomatiki wa matamshi ya chuki ikilinganishwa na mbinu za kawaida za ukusanyaji wa data. Seti kubwa ya data pia ni muhimu katika mafunzo ya zana za uchambuzi za hali ya juu zaidi, kama vile Modeli Kubwa za Lugha (LLMs).

2. Kuhamisha mafunzo/uboreshaji wa LLM kwa ajili ya kugundua matamshi ya chuki tayari kumepata kiasi kikubwa cha umakini katika maandiko (Adewumi et al. 2022; Mnassri et al. 2022; Subramaniam et al. 2022). Mbinu hii inatumia kiasi kikubwa cha mafunzo ya awali ili kuzalisha mifano ya utambuzi wa matamshi ya chuki kwa kutumia kiasi kidogo cha data ya matamshi ya chuki. Kuchunguza kizingiti cha wingi wa data ya matamshi ya chuki ambapo mbinu hii inazidi mbinu za jadi zinazotegemea maneno muhimu au zinazotegemea ML ni mada ya kuvutia kwa watafiti wengi wanaokabiliana na chuki mtandaoni katika mikoa yenye rasilimali chache.

3. Uundaji wa modeli za mada na uelewa wa maudhui ni mambo muhimu katika uchambuzi wa mazungumzo ya mtandaoni na matamshi ya chuki. Ugumu wa kutumia zana hizi kwenye data za mitandao ya kijamii zenye kelele na ngumu unamaanisha kuwa matumizi yake bado hayajachunguzwa kwa kiasi kikubwa. Kujumuisha zana za kisasa za ML na mipango ya maelezo ya kina zaidi, ina uwezo wa kuimarisha uchambuzi, pamoja na kutoa uwezekano wa kuingilia kati kwa madhara ya mtandaoni (k.m. angalia Masud et al. (2022)).

4. Uchunguzi wa uaminifu kati ya wafafanuzi ni muhimu katika kuelewa upendeleo uliomo ndani ya modeli za uainishaji zinazotokana, na katika kuendeleza mbinu thabiti zaidi za ufafanuzi. Kukusanya kiasi kikubwa zaidi cha data ambapo wafafanuzi wengi wanaweka lebo kila chapisho kungewezesha uchambuzi wa uaminifu kati ya wafafanuzi.

Upanuzi huu umewekwa kazi ya baadaye.

## Shukrani

Ninawashukuru kwa dhati wahakiki kwa maoni yao, ambayo yalileta viongezeko muhimu kwa makala hii. Ingawa kazi iliyowasilishwa katika makala hii ni ya mwandishi mmoja, ni sehemu ya mradi mkubwa unaohusisha kikundi cha wanachama ambao bila wao, kazi hii ingekuwa haiwezekani. Ninaishukuru Adam Mendelsohn, Gavaza Maluleke na Thierry Rousset kwa uongozi wao wa mradi mzima, kwa usimamizi wao wa ukusanyaji wa data na ufafanuzi, na kwa majadiliano endelevu katika kukabiliana na chuki mtandaoni. Kazi ambayo wamefanya kwenye uchunguzi wa chuki kwenye mitandao ya kijamii nchini Afrika Kusini inapatikana katika ripoti hii Rousset et al. (2022). Pia ninaishukuru timu ya wafafanuzi 8 ambao kwa bidii walichunguza milima ya data ya mitandao ya kijamii, na kusababisha seti za data ambazo ni msingi wa kazi hii.

## Kiambatisho A: Uboreshaji wa vigezo vya juu

Maelezo ya uboreshaji wa vigezo vya juu ambavyo vimeelezwa kwa ufupi katika Sehemu 2.3 yanaonyeshwa kwenye jedwali zilizochapishwa hapa chini. Uboreshaji wa Bayesian hutumika kufaa vigezo vya juu kwa algoriti zilizochunguzwa katika kazi hii. Jedwali 4, 5 na 6 zinaonyesha vigezo gani vya juu vinaboreshwa kwa uchambuzi wa Random Forests, LightGBM na CatBoost mtawalia.

Jedwali 4: Maelezo ya uboreshaji wa vigezo vya juu kwa misitu ya nasibu kwa kutumia uboreshaji wa Bayesian. Vigezo vilivyorekebishwa vimeonyeshwa kama masafa katika safu ya thamani na vigezo visivyobadilika vimeelezewa kama nambari moja. Usambazaji wa awali kwenye vigezo diskreti ni sare kwa chaguo-msingi, na hivyo havijabainishwa hapa.

p10-01.png

Jedwali 5: Maelezo ya uboreshaji wa vigezo vya juu kwa LightGBM kwa kutumia uboreshaji wa Bayesian. Vigezo vilivyorekebishwa vimeonyeshwa kama masafa katika safu ya thamani, na vigezo visivyobadilika vimebainishwa kama nambari moja. Usambazaji wa awali kwenye vigezo diskreti ni sare kwa chaguo-msingi, na hivyo havijabainishwa hapa.

p10-02.png

Hata hivyo, uboreshaji zaidi wa uchaguzi wa vigezo vya juu unaweza kufanywa kwa kufuata mbinu zinazopendekezwa kwa kawaida za kupunguza ufaafu kupita kiasi, kama vile kuweka neno la urekebishaji na kupunguza kina cha juu cha mti. Umuhimu wa kupunguza ufaafu kupita kiasi na ugumu wa kupunguza ufaafu kupita kiasi kwa njia za kawaida za uboreshaji wa vigezo vya juu, kama vile uboreshaji wa Bayesian au utafutaji wa grid, ni mambo muhimu ya kuzingatia katika utambuzi wa kiotomatiki wa matamshi ya chuki kwa kutumia vigawanyiko vinavyotegemea miti ya uamuzi.

Jedwali 6: Maelezo ya uboreshaji wa vigezo vya juu kwa CatBoost kwa kutumia uboreshaji wa Bayesian. Vigezo vilivyorekebishwa vimeonyeshwa kama masafa katika safu ya thamani, na vigezo visivyobadilika vimebainishwa kama nambari moja. Usambazaji wa awali kwenye vigezo diskreti ni sare kwa chaguo-msingi, na hivyo havijabainishwa hapa.

p10-03.png

## Marejeo

Adewumi, T., Sabah Sabry, S., Abid, N., Liwicki, F. and Liwicki, M. (2022), 'T5 for Hate Speech, Augmented Data and Ensemble', arXiv e-prints p. arXiv:2210.05480.

Akhtar, S., Basile, V. and Patti, V. (2019), A new measure of polarization in the annotation of hate speech, in 'AI*IA'.

Burnap, P. and Williams, M. L. (2015), 'Cyber hate speech on Twitter: An application of machine classification and statistical modeling for policy and decision making', Policy & Internet 7(2), 223–242. URL: https://onlinelibrary.wiley.com/doi/abs/10.1002/poi3.85

Chen, Y., Liu, P., Zhong, M., Dou, Z.-Y., Wang, D.,

Qiu, X. and Huang, X. (2020), CDEvalSumm: An empirical study of cross-dataset evaluation for neural summarization systems, in 'Findings of the Association for Computational Linguistics: EMNLP 2020', Association for Computational Linguistics, Online, pp. "3679-3691". URL: https://aclanthology.org/2020.findings-emnlp.329

Davidson, T., Warmsley, D., Macy, M. and Weber, I. (2017), 'Automated Hate Speech Detection and the Problem of Offensive Language', arXiv e-prints p. arXiv:1703.04009.

Galke, L. and Scherp, A. (2021), 'Bag-of-Words vs. Graph vs. Sequence in Text Classification: Questioning the Necessity of Text-Graphs and the Surprising Strength of a Wide MLP', arXiv e-prints p. arXiv:2109.03777.

Gerbaudo, P. (2016), 'From data analytics to data hermeneutics. online political discussions, digital methods and the continuing relevance of interpretive approaches', Digital Culture and Society 2.

Gruzd, A. and Mai, P. (2021), 'Communalytic: A Research Tool For Studying Online Communities and Online Discourse. Available at https://Communalytic.com'.

Horta Ribeiro, M., Calais, P. H., Santos, Y. A., Almeida, V. A. F. and Meira, Wagner, J. (2018), 'Characterizing and Detecting Hateful Users on Twitter', arXiv e-prints p. arXiv:1803.08977.

Hutto, C. and Gilbert, E. (2014), 'Vader: A parsimonious rule-based model for sentiment analysis of social media text', Proceedings of the International AAAI Conference on Web and Social Media 8(1), 216–225. URL: https://ojs.aaai.org/index.php/ICWSM/article/view/14550

Lee, C. S., Merizalde, J., Colautti, J. D., An, J. and Kwak, H. (2022), 'Storm the capitol: Linking offline political speech and online Twitter extrarepresentational participation on QAnon and the January 6 insurrection', Frontiers in Sociology

7. URL: https://www.frontiersin.org/articles/10.3389/fsoc.2022.876070

Loria, S. (2018), 'TextBlob Documentation', Release 0.15 2.

Masud, S., Bedi, M., Aflah Khan, M., Shad Akhtar, M. and Chakraborty, T. (2022), 'Proactively Reducing the Hate Intensity of Online Posts via Hate Speech Normalization', In Proceedings of the 28th ACM SIGKDD Conference on Knowledge Discovery and Data Mining (KDD '22) pp. 3524–3534.

Mnassri, K., Rajapaksha, P., Farahbakhsh, R. and Crespi, N. (2022), 'BERT-based Ensemble Approaches for Hate Speech Detection', arXiv e-prints p. arXiv:2209.06505.

Pedregosa, F., Varoquaux, G., Gramfort, A., Michel, V., Thirion, B., Grisel, O., Blondel, M., Prettenhofer, P., Weiss, R., Dubourg, V., Vanderplas, J., Passos, A., Cournapeau, D., Brucher, M., Perrot, M. and Duchesnay, E. (2011), 'Scikitlearn: Machine learning in Python', Journal of Machine Learning Research 12, 2825–2830.

Poletto, F., Basile, V., Sanguinetti, M., Bosco, C. and Patti, V. (2021), 'Resources and benchmark corpora for hate speech detection: a systematic review', Language Resources and Evaluation 55(2), 477–523. URL: https://doi.org/10.1007/s10579-020-09502-8

Qian, J., Bethke, A., Liu, Y., Belding, E. and Wang, W. Y. (2019), A benchmark dataset for learning to intervene in online hate speech, in 'Proceedings of the 2019 Conference on Empirical Methods in Natural Language Processing and the 9th International Joint Conference on Natural Language Processing (EMNLP-IJCNLP)', Association for Computational Linguistics, Hong Kong, China, pp. "4755-4764". URL: https://aclanthology.org/D19-1482

Rousset, T., Maluleke, G. and Mendelsohn, A. (2022), 'The dynamics of racism, antisemitism and xenophobia on social media in South Africa'.

Sap, M., Card, D., Gabriel, S., Choi, Y. and Smith, N. A. (2019), The risk of racial bias in hate speech detection, in 'Proceedings of the 57th Annual Meeting of the Association for Computational Linguistics', Association for Computational Linguistics, Florence, Italy, pp. "1668-1678". URL: https://aclanthology.org/P19-1163

Schwartz, R., Dodge, J., Smith, N. and Etzioni, O. (2020), 'Green AI', Communications of the ACM 63, 54–63.

Subramaniam, A., Mehra, A. and Kundu, S. (2022), 'Exploring Hate Speech Detection with HateXplain and BERT', arXiv e-prints p. arXiv:2208.04489.

Thambawita, V., Jha, D., Lewi Hammer, H., Johansen, H. D., Johansen, D., Halvorsen, P. and Riegler, M. A. (2020), 'An Extensive Study on Cross-Dataset Bias and Evaluation Metrics Interpretation for Machine Learning applied to Gastrointestinal Tract Abnormality Classification', ACM Trans. Comput. Healthcare 1.

Tufekci, Z. (2014), 'Big questions for social media big data: Representativeness, validity and other methodological pitfalls', Proceedings of the International AAAI Conference on Web and Social Media 8(1), 505–514. URL: https://ojs.aaai.org/index.php/ICWSM/article/view/14517

Velankar, A., Patil, H. and Joshi, R. (2022), 'A Review of Challenges in Machine Learning based Automated Hate Speech Detection', arXiv e-prints p. arXiv:2209.05294.

Vidgen, B., Thrush, T., Waseem, Z. and Kiela, D. (2021), Learning from the worst: Dynamically generated datasets to improve online hate detection, in 'Proceedings of the 59th Annual Meeting of the Association for Computational Linguistics and the 11th International Joint Conference on Natural Language Processing (Volume 1: Long Papers)', Association for Computational Linguistics, Online, pp. "1667-1682". URL: https://aclanthology.org/2021.acl-long.132

Waseem, Z. (2016), Are you a racist or am I seeing things? Annotator influence on hate speech detection on Twitter, in 'NLP+CSS@EMNLP'.

Watanabe, H., Bouazizi, M. and Ohtsuki, T. (2018), 'Hate speech on twitter a pragmatic approach to collect hateful and offensive expressions and perform hate speech detection', IEEE Access PP, 1–1.

Zandamela, F., Ratshidaho, T., Nicolls, F. and Stoltz, G. (2022), 'Cross-dataset performance evaluation of deep learning distracted driver detection algorithms', MATEC Web of Conferences 370.
