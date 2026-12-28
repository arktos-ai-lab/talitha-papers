> Machine translation (sw) of "Gauging the accuracy of automatic speech data harvesting in five under-resourced languages" by Jaco Badenhorst, Febe de Wet, https://upjournals.up.ac.za/index.php/dhasa/article/view/4031, licensed Creative Commons Attribution-ShareAlike 4.0 International (https://creativecommons.org/licenses/by-sa/4.0/). Translation by Ernst van Gassen (Arktos AI Lab), made with open models (fix-qwen3.6-27b, glossary, madlad-7b, opus-mt, qwen3.6-27b); checked against the original by automated review, and sentences with errors were replaced by another open-model translation; not reviewed by a human; changes were made.

## Kupima usahihi wa kukusanya data ya sauti kwa njia ya otomatiki katika lugha tano zinazokosa rasilimali

Jaco Badenhorst, Febe de Wet

**Taasisi**  
Badenhorst, Jaco  
Voice Computing Research Group, CSIR Next Generation Enterprises and Institutions Cluster, Pretoria, South Africa  
  
de Wet, Febe  
Department of Electrical and Electronic Engineering, Stellenbosch University and  
School of Electrical, Electronic and Computer Engineering, North-West University, Potchefstroom,  
South Africa  


## Muhtasari

Utafiti wa hivi karibuni kuhusu miundo ya kujifunza kwa kina umesababisha uboreshaji mkubwa katika usahihi wa utambuzi wa usemi wa kiotomatiki. Mafanikio makubwa yaliyofikiwa katika lugha zenye rasilimali nyingi yanaweza kuhusishwa na ukweli kwamba miundo hii inaweza kuwakilisha kwa ufanisi lugha ya kusema kwa aina zake zote na ugumu wake. Hata hivyo, kuendeleza mifano ya hali ya juu ya lugha bila korasi zinazofaa za data ya usemi na maandishi bado ni changamoto. Kwa lugha nyingi zenye rasilimali chache, ikiwa ni pamoja na zile zinazozungumzwa Afrika Kusini, rasilimali kama hizo hazipo kabisa. Lengo la kazi iliyoripotiwa katika makala hii ni kushughulikia hali hii kwa kuchunguza uwezekano wa kuunda rasilimali mbalimbali za usemi kutoka kwa data ya kutangaza isiyo na alama. Makala hii inaelezea jinsi rasilimali zilizopo za hotuba na maandishi zilivyotumika kuendeleza utaratibu wa kukusanya takwimu kwa njia ya nusu-otomatiki kwa aina mbili za takwimu za matangazo, yaani taarifa za habari na tamthiliya za redio. Imethibitishwa kwamba kurekebisha mifano ya akustiki kwa kutumia data iliyowekewa maelezo kwa mkono ya chini ya masaa 10 kutoka kwenye eneo lile lile kulipunguza kwa kiasi kikubwa viwango vya makosa ya unukuzi kwa mitindo ya kusema na hali za akustiki ambazo haziwakilishwi katika korasi yoyote ya usemi iliyopo. Matokeo pia yalionyesha kwamba data nyingi zaidi ya kurekebisha iliyoandikwa kiotomatiki inahitajika ili kufikia matokeo yanayofanana.

## Maneno Muhimu

lugha zenye rasilimali chache, utambuzi wa kiotomatiki wa usemi, uvunaji wa data, urekebishaji wa kikoa, ukusanyaji wa data, data ya kutangaza

## 1 Utangulizi

Usemi ndiyo njia ya asili zaidi kwa wanadamu kuwasiliana. Mara nyingi inasemekana kwamba usemi ndio hutofautisha wanadamu na wanyama wengine. Kwa hiyo haishangazi kwamba kuwa na uwezo wa "kuzungumza kwa umbali mrefu" (ugunduzi wa simu) ulichukuliwa kama maendeleo makubwa ya kiteknolojia. Tangu uvumbuzi wa simu na vifaa vingine vya mawasiliano, ishara za usemi zimechakatwa kwa njia nyingi tofauti. Moja ya njia hizi ni utambuzi wa usemi wa kiotomatiki (ASR), pia inajulikana kama ubadilishaji wa usemi hadi maandishi. Kilichoanza mwishoni mwa miaka ya 1970 katika maabara chache za utafiti duniani kote kimekua na kuwa sekta ya bilioni nyingi duniani kote. Ikiwa usemi ndio unachotufanya kuwa binadamu, basi uchakataji wa usemi wa kiotomatiki ni sehemu ya uonyeshaji wa kidijitali wa ubinadamu. Aidha, kuwa na upatikanaji wa lugha katika muundo wa kidigitali, aidha kwa njia ya kuandikwa au kuzungumzwa, imefungua uwezekano wa kujifunza lugha kwa njia nyingi ambazo hazikuwa zinawezekana hapo awali. Jaribio la kufanya data nyingi za usemi zipatikane katika lugha rasmi za Afrika Kusini, ambalo limeelezewa katika makala hii, kwa hivyo si muhimu tu kwa maendeleo ya teknolojia, bali pia kwa kuchunguza lugha hizo zenyewe.

Uvunaji wa data unapendekezwa kama suluhisho la kuzunguka vikwazo vya data vinavyozuia maendeleo ya teknolojia ya ASR katika mazingira yenye rasilimali chache. Lengo letu ni kuzalisha korasi mpya za hotuba, ikiwa ni pamoja na data katika mazingira mbalimbali ya akustiki na mitindo ya kuzungumza. ili kufungua uwezo wote wa ASR ya kisasa katika lugha za Afrika Kusini. Mpango wa kukusanya data unaungwa mkono na Kituo cha Afrika Kusini cha Rasilimali za Lugha za Kidigitali (SADiLaR[1]) kama sehemu ya juhudi zao za kuendeleza rasilimali za lugha za asili. Utafiti wa uwezekano uliolenga ukusanyaji, ujenzi na upimaji wa mifumo ya uandishi wa moja kwa moja ulitoa maandishi ya awali ya data ya matangazo ya sauti katika lugha mbili (Badenhorst & de Wet 2021). Matokeo ya utafiti hayo yalionyesha kuwa njia iliyopendekezwa inaweza pia kutumika kukusanya data katika lugha nyingine.

Makala hii inaeleza kina juu ya utafiti wa uwezekano kwa kubaini jinsi unukuzi wa habari za redio na televisheni katika lugha nne za Afrika Kusini, Afrikaans (Afr), Tshivenda (Ven), isiZulu (Zul) na Sepedi (Nso) unaweza kufanywa kwa usahihi kwa njia ya otomatiki. Kiingereza cha Afrika Kusini (Eng) pia kilitumika katika majaribio ya awali ya kurekebisha mfano. Zaidi ya hayo, mchango wa kiasi wa korasi za maandishi zinazopatikana katika kila lugha unajadiliwa. Ingawa rasilimali hizi si nyingi, jaribio la kutumia uundaji wa modeli ya lugha uliobuniwa na Kaldi RNN ulitoa maboresho ya usahihi wa unukuzi.

Utafiti wa hivi karibuni uliripoti matokeo yanayovuma wakati mifano ya akustiki ya mtandao wa neva wenye ucheleweshaji wa muda (TDNN) iliyobadilishwa kwa kutumia mikakati kama vile kuhamisha mafunzo, mafunzo tena ya mitandao yote kwa vizuovi vachache na ubadilishaji wa i-vector (Szaszáak & Pierucci 2019). Mbinu zinazofanana zilitumika katika utafiti huu kubadilisha mifumo ya sauti iliyopo inayotegemea mifano ya TDNN iliyogawanywa (TDNN-F) (Badenhorst & de Wet 2019, 2022) kwa kutumia data kutoka kwenye nyanja za uvunaji. Ubadilishaji wa TDNN-F ulipimwa kwanza kwa kurekebisha mifano ya msingi ya Kiingereza kwa kutumia sauti kutoka kwenye nyanja ya hotuba za serikali. Teknolojia hiyo hiyo baadaye ilitumika kwa kutumia data za marekebisho kutoka maeneo mengine katika Afr, Ven na Zul.

## 2 Mchakato wa kukusanya data

Utaratibu wa kukusanya data tunaopendekeza ni hatua nne, kila moja ikiwa na kazi za mtu mmoja - mmoja. Mchoro 1 inaelezea utaratibu kwa ajili ya lugha moja.

Upatikanaji wa rasilimali zifaazo ni muhimu sana katika uvunaji wa data wa moja kwa moja. Ili kutoa ufafanuzi bora zaidi wa data iliyokusanywa, mbinu zinazofaa pia zinahitaji kutambuliwa na vikwazo vyake kuzingatiwa. Moja ya vikwazo hivyo ni kutofautiana kati ya sifa za akustiki za data ambayo mfumo wa kukusanya ulifunzwa na zile za data katika eneo la lengo. Kutofautiana kama hayo daima husababisha makosa ya kutambua na hivyo, katika matumizi mahususi haya, unukuzi usio sahihi.

p02-01.png

Mchoro 1: Mchoro wa kiwango cha juu wa mchakato wa kukusanya data

Awamu ya 1 inajumuisha kazi tatu zinazohusiana na utaratibu na utayari wa data. Kazi ya kwanza inazingatia kupata data ghafi kwa njia ambayo mifano ya awali inaweza kutumika lakini pia ikikumbuka kwamba mifano hii itahitaji urekebishaji kwa nyanja nyingine katika awamu zinazofuata za mchakato. Kutathmini mbinu za ufafanuzi wa kiotomatiki kunahitaji seti za data za majaribio kutoka kwenye nyanja lengwa. Kwa hivyo, kazi ya pili na ya tatu zinazingatia kuunda seti za data za majaribio zilizofafanuliwa kwa mkono. Katika uchunguzi wa sasa, vipande vya mtihani vyenye muziki au hotuba ya kuingiliana kutoka kwa wasemaji wengi viliondolewa wakati wa tathmini.

Awamu ya 2 ya utaratibu wa mavuno ya data inalenga katika maendeleo ya mfumo wa ASR. Usanifishaji wa maandishi huandaa data ya maandishi kwa ajili ya maendeleo ya mfano. Chaguo za muundo kuhusu utekelezaji wa misamiati ya ASR zinaweza, kwa mfano, kuhitaji tarehe na nambari kuandikwa kwa maneno au kuondolewa kwa anwani za barua pepe n.k. Maandishi yaliyochakuliwa yanawezesha chaguo mbalimbali za uundaji wa mfumo wa ASR, kwa mfano, mifumo ya unukuzi wa neno na chini ya neno. Mifumo ya chini ya neno inayotumia foni za kuzungumza kama vipashio msingi ilitekelezwa katika uchunguzi ulioripotiwa hapa. Hatua ya mwisho ya Awamu ya 2 inahusisha kutengeneza mfano wa awali wa sauti na lugha ya mfumo wa uandishi wa kiotomatiki na kuchambua utendaji wake.

Uboreshaji uliofanywa katika Awamu 3 unalenga kurekebisha mifano ya akustiki ya ASR kwa uwanja ambapo data itachukuliwa. Tofauti za akustiki kati ya data ya mafunzo na data lengwa zinapaswa kuongoza uchaguzi wa mkakati wa urekebishaji unaofaa. Vifaa vya kutambua usemi kama vile kifaa cha Kaldi (Povey et al. 2011) hutegemea uwezo wa kuamua mpangilio wa wakati wa lebo za uandishi zinazotolewa kwa sauti. Makosa ya unukuzi huwa yanaongeza ugumu wa kupata usawazishaji huu, hasa kwa vipande virefu vya sauti. Ikiwa inawezekana, mchakato wa usawazishaji unaweza kuwa polepole zaidi. Kwa bahati nzuri, mbinu za kurekebisha sauti zinaweza kubuniwa ili kuepuka baadhi ya matatizo yaliyotajwa hapo juu, kama vile kutumia mipangilio ya modeli toaji iliyoundwa kwa ajili ya data ya lengo iliyoandikwa katika Awamu ya 2, na kutumia mbinu za ugawaji ili kuzalisha sehemu fupi za sauti ya lengo. Katika majaribio yetu, ugawaji wa sauti kuwa sehemu mfupi uliruhusu uboreshaji wakati wa kazi ya urekebishaji wa akustiki. Upimaji wa alama za uhakika ulitumika kurekebisha mifano kwa kutumia sehemu zinazolingana vizuri zaidi kwa akustiki kwanza.

Awamu ya 4 huanza na hatua ya unukuzi wa kiotomatiki, ambapo unukuzi hutengenezwa kwa vipande vyote vya sauti vilivyokusanywa kutoka kwenye eneo la lengo kwa kutumia mifano ya akustiki iliyobadilishwa kwa ufanisi. Unukuzi huu unaweza kuwa na uwakilishi wa chini ya neno au wa neno. Zote mbili zilitumika katika utafiti huu. Mchakato wa kukusanya data unakamilishwa kwa kufungasha sehemu ya sauti iliyonukuliwa kwa kiotomatiki pamoja na meta-data na nyaraka zinazohusiana.

## 3 Data

Kwa ajili ya maendeleo ya teknolojia ya hotuba, data ya hotuba ya redio ni chanzo cha data ambacho hakijatumika kwa kiasi kikubwa katika lugha za Afrika Kusini. Awali, ilitarajiwa kwamba matangazo kutoka vituo mbalimbali vya redio yangetiririshwa hadi kwenye seva na kurekodiwa. Hilo lingenufaisha ukuzi wa rasilimali kwa kuwa mkusanyo wa data ghafi ungefikia mamia ya saa za data ghafi zinazomaanisha kwamba mtiririko ungeweza kuandaa data kubwa kwa muda mrefu.

Hata hivyo, wakati wa mchakato wa kutambua vyanzo vya data vinavyowezekana, chaguzi nyingine pia zilitokea. Kwa mfano, vituo vya redio vingine vilipendekeza kutoa nakili za kimwili za maudhui yao huku vingine vilikuwa tayari kuhamisha data kupitia kiungo maalum. Uwezekano mwingine uliotambuliwa ulikuwa ni kuhamisha data kutoka huduma ya kuhifadhi maudhui katika umbo la podcast. Aina tofauti za data za kutangaza zingeweza kupatikana kutoka kila chaguo la kukamata data. Kwa mfano, baadhi ya matangazo yana matangazo ya habari ya ubora wa juu wa sauti, lakini kwa idadi ndogo tu ya wasomaji wa habari. Hati za matangazo ya habari zilipatikana tu katika vituo fulani vya redio.

Huduma za uhudumiaji wa Afrika Kusini huandaa maonyesho mengi ya redio ya podikasti katika lugha zote. Faida ya kuhamisha data kutoka kwa huduma ya mwenyeji ni kwamba inaruhusu uhamisho wa podcast kwa wingi. Katika Badenhorst & de Wet (2021) iliripotiwa kuwa, wakati wa janga la Covid-19, ukusanyaji wa matangazo kutoka vituo vya mtu binafsi uliathirika sana na kupata makubaliano ya kushirikisha data ikawa ni mchakato wa polepole sana na wa muda mrefu. Katika mazingira haya, ushirikiano na jukwaa la sauti mtandaoni linalotoa podcasts na huduma za matangazo ya moja kwa moja ya sauti ulisababisha makubaliano ya mafanikio na vituo kadhaa vya redio. Hasa podkasti za tamthilia kutoka vituo hivi zingeweza kutumika kama data ya majaribio na urekebishaji (wakati wa Awamu 1 na 3 katika Picha 1) kutoka kwenye eneo la mazungumzo.

## 3.1 Data za sauti

## 3.1.1 Data za majaribio

Kazi ya pili katika mchakato wa kukusanya data ilikuwa kuchagua na kutayarisha data ya majaribio. Kwa kuwa mahitimisho yaliyotokana na unukuzi wa msingi wa Awamu 2 yangetegemea moja kwa moja kila seti ya data ya majaribio ya redio, seti hizi zilipaswa kuwakilisha nyanja ambazo data ingekusanywa. Vipengele vilivyozingatiwa ni pamoja na hali ya sauti na mtindo wa kuzungumza uliowakilishwa katika data ya awali.

Aina mbili za seti za data za mtihani ziliundwa katika kila lugha. Data ya habari za studio ilichaguliwa kama ulinganisho bora zaidi na mifano ya msingi kwa sababu mifano hii ilifunzwa kwa kutumia vipande vya hotuba iliyosomwa. Hata hivyo, maendeleo ya mfano wa akustiki kwa ajili ya unukuzi wa kiotomatiki yangehitaji mafunzo kwa kutumia data zaidi tofauti. Kwa hiyo mtihani wa pili uliowekwa kwa kila lugha ulikusanywa kutokana na drama za redio, kwa sababu kwa kawaida huwa na usemi utokezwao na wasemaji wengi katika hali mbalimbali za sauti.

Taarifa kamili za habari zilijumuisha milio ya ishara ya habari na vipande vya sauti vya waandishi wa habari. Sehemu za kusoma habari ndani ya studio pekee zilijumuishwa katika seti za majaribio. Vilevile, vipindi vya tamthilia za redio vilikuwa na mchanganyiko tofauti wa matukio ya sauti kama vile muziki wakati wa utangulizi au sehemu za mpito. Sauti za nyuma pia ni nyingi na wakati mwingine mazungumzo kati ya wahusika yanachanganyika. Uangalifu ulichukuliwa ili kujumuisha tu sehemu zilizo wazi za mazungumzo bila kuingiliana katika seti za data za majaribio ya uigizaji. Data zote za majaribio ziliandikwa kwa mkono na kampuni ya unukuzi. Jumla, seti tisa za data za majaribio ziliundwa ili kuruhusu kazi ya uchambuzi wa msingi (Hatua ya 2 ya mchakato wa kukusanya). Jedwali 1 linaonyesha muda (katika masaa) pamoja na usambazaji wa wasemaji kwa kila seti ya majaribio.

Seti ya majaribio ya Eng Speeches inajumuisha vipande vya sauti vya dakika tano, kila moja ikiwa imetoka kwenye hotuba iliyotolewa na Rais wa Afrika Kusini (Bw. Cyril Ramaphosa). Hotuba zilizochaguliwa zote zilitolewa mwaka huo huo (2019-2020), lakini zinawakilisha makundi tofauti ya matukio. Hotuba sita kati ya kumi na mbili zilirekodiwa ndani ya nyumba bila hadhira. Hotuba hizo za ndani ya nyumba zilifanana na taarifa za habari za redio kwa habari ya mtindo wa kusema na hali za kurekodi. Mazungumzo mengine sita yana kelele za nyuma kutokana na uwepo wa watazamaji na sauti za kupumua kutoka kwa msemaji. Makundi ya matukio ya Eng Speeches ni kama ifuatavyo: Hotuba ya Hali ya Taifa (SONA), Lekgotla, Chakula cha Mchana, Kumbukumbu, Siku ya Taifa pamoja na Ufunguzi Rasmi. Siku ya Taifa ilikuwa tukio la nje na Ufunguzi Rasmi ulirekodiwa na mpangilio mbaya wa mikrofoni. Kazi ya kubuni utaratibu wa mbinu ya urekebishaji wa Awamu 3 ilijaribiwa kwanza kwenye data hii ili kuthibitisha mchakato wa urekebishaji kabla ya kuendelea na urekebishaji wa mfano wa akustiki katika lugha nyingine.

Jedwali 1: Muda na usambazaji wa wasemaji wa data ya majaribio

p04-01.png

Seti ya majaribio ya Afr News iliyo kubwa kidogo ingeweza kuchaguliwa kutoka kwenye korasi ya Afr iliyopo (De Wet et al. 2011). Aidha, data ya Afr Messages, iliyoanzishwa katika Badenhorst & de Wet (2021), ilijumuishwa kama mfano wa hotuba za studio za Afr.

## 3.1.2 Data ya urekebishaji

Vikundi vinne vya data ya ubadilishaji vilitumika kupunguza kutofautiana kati ya data kutoka maeneo ya lengo na mifano ya sauti ya mifumo ya uandishi. Uchunguzi wa awali ulitumia sehemu ya korasi ya hotuba za bunge ya NCHLT II Eng (De Wet et al. 2016). Muda wa seti ya data ya NCHLT II wa masaa 50 ni sawa na ule wa korasi ya NCHLT I Eng.

Ugawaji na mpangilio uliotumika kuchagua data ya urekebishaji umejadiliwa katika Sehemu 4.3. Mpangilio wa programu badilifu inayotegemea foni (PDP) wa sehemu za NCHLT II ikilinganishwa na mifano ya NCHLT I ulifanywa kabla ya urekebishaji. Matamshi yaliyokuwa na ulinganifu mzuri wa sauti na maandishi yalipewa kipaumbele wakati wa kubadilishwa.

Mbali na seti ya majaribio ya Afr Messages, masaa mengine 85 ya data ya Afr Messages iliyoandikwa moja kwa moja ilikuwa inapatikana. Ilikuwa inachukuliwa kuwa seti ya data nzuri kwa urekebishaji wa mfano wa akustiki kwa sababu podcast za ubora wa studio zilikuwa na sauti ya mzungumzaji mmoja tu kwa kila kipindi na hakuna matukio mengine ya akustiki kama vile sauti za kuanza na kumaliza, utangulizi au vipande vyovyote vya muziki.

Seti mbili nyingine za data za urekebishaji zilikusanywa kutoka kwenye data za habari za Ven na data za tamthilia za Zul, mtawalia. Data ya habari ilichaguliwa kama mfano wa data ambayo inalingana kwa kiwango cha kutosha na sifa za akustiki za NCHLT ambazo mifano ya msingi ilifundishwa. Takriban masaa 90 ya matangazo ya habari ya Ven yalikuwa yanapatikana kabla ya kugawanyika na kuorodheshwa kwa PDP. Hatimaye, ugawaji wa utambuzi wa shughuli ya sauti (VAD) ulitumika kwenye takriban masaa 25 ya vipindi vya tamthilia za Zul vikitoa masaa nane ya sehemu za mazungumzo. Kila sehemu ilichunguzwa kwa mikono na kampuni ya uandishi, baada ya hapo takriban masaa sita ya data yaliandikwa kwa mikono kulingana na alama za maelezo. Wakati wa kuandika hakuna data ya marekebisho iliyokuwa inapatikana kwa Nso.

## 3.2 Data ya maandishi

Uchimbaji wa data unahitaji data ya maandishi inayofunika kwa kutosha msamiati wa hotuba katika uwanja lengwa. Kutengeneza mfano wa msamiati kutoka kwenye maandishi yaliyopo huwezesha si tu unukuzi wa maneno, bali pia mifumo ya unukuzi wa sauti za maneno. Katika lugha zilizo na rasilimali za kutosha, matini zenye mamilioni na kwa baadhi ya lugha hata mabilioni ya maneno hujumuishwa katika mifano ya lugha. Uchunguzi wa sasa ulitumia maandishi yote yaliyopatikana katika lugha nne zilizolengwa. Korasi hizo ziliundwa wakati wa miradi ya Lwazi (Calteaux et al. 2013), NCHLT Speech[2], NCHLT Text (Eiselen & Puttkammer 2014) na Autshumato (McKellar & Puttkammer 2020, Groenewald & du Plooy 2010). Kutokana na miradi ya Lwazi, matini za TTS zilichaguliwa kwa sababu zinajumuisha sentensi zenye usawa wa fonetiki ambazo zina alama chache sana za nje ya lugha.

Jedwali 2 linalinganisha ukubwa wa korasi za maandishi katika lugha nne lengwa. Jina la kila korasi linatokea katika safu ya kwanza ya jedwali. Idadi ya maneno yasiyofanana (N=1) inatoa ishara ya ukubwa wa msamiati wakati hesabu za 2-gram za neno (N=2) zinalingana na mfuatano wa maneno. Idadi jumla ya maneno kwa kila korasi (T) inamaanisha ukubwa wa korasi. Kama ilivyoonyeshwa katika jedwali, korasi za NCHLT Text ni kubwa zaidi kuliko seti za data za Lwazi TTS na NCHLT Speech. Kwa maandishi ya Autshumato, ni korasi za Maandishi Sambamba pekee zinazoweza kulinganishwa kwa ukubwa na korasi za Maandishi za NCHLT. Mbali na haya, maandishi ya tathmini ya tafsiri ya mashine ya Autshumato (MT) (Eval katika Jedwali 2) na orodha ya maneno na misemo ya lugha nyingi yalitumika kuongeza maneno zaidi kwenye msamiati wa mfumo wa uandishi.

Thamani katika Jedwali 2 zinaonyesha kuwa korasi ya maandishi ya TTS ya Afr Lwazi ina maneno mengi zaidi (12 447) kuliko ufafanuzi wa data ya Hotuba ya NCHLT. Jedwali pia linaonyesha kuwa ukubwa wa msamiati wa korasi ya maandishi ya Afr NCHLT ni takriban mara nne ya ile ya korasi ya maandishi ya TTS ya Lwazi. Ingawa sehemu ya Afr ya korasi ya maandishi sambamba ya Autshumato ina idadi sawa ya maneno kama korasi ya maandishi ya NCHLT, ukubwa wa msamiati wake ni mdogo sana (maneno 30 440).

Kinyume chake, korasi ya maandishi ya TTS ya Ven Lwazi ina maneno 3 488 tu, maneno machache kuliko ufafanuzi wa data ya hotuba ya Ven NCHLT. Ingawa korasi ya maandishi ya NCHLT ina msamiati zaidi ya mara saba ya korasi ya maandishi ya TTS ya Lwazi, ikilinganishwa na sehemu ya Afr, ukubwa wa msamiati ni takriban nusu ya idadi ya maneno ya Afr. Korasi ya maandishi ya TTS ya Nso Lwazi ina maneno 5 125, zaidi ya Ven, lakini chini ya nusu ya idadi ya maneno ya Afr. Hata hivyo, korasi ya maandishi ya NCHLT ya Nso ni kubwa na inalingana vizuri na ukubwa wa korasi ya maandishi ya NCHLT ya Afr. Ingawa karibu maandishi yote ya Zul yana msamiati mkubwa zaidi kwa aina fulani ya maandishi, mwelekeo huu haulingani na viwango vya juu vya T. Tofauti hii inaweza kuhusishwa na ukweli kwamba Zul ni lugha ya kuunganisha.

Jedwali 2: Ulinganisho wa ukubwa wa msamiati kwa vyanzo tofauti vya data ya maandishi

p06-01.png

## 4 Mpangilio wa mfumo wa kukusanya

Muundo wa mfumo wa unukuzi kwa Awamu ya 2 (Maendeleo ya Mfumo) na Awamu ya 3 (Kuboresha) ya mchakato wa kukusanya data umetajwa katika sehemu zinazofuata. Maelezo hayo yanajumuisha chaguo zilizochaguliwa kuhusu usanifishaji wa maandishi, urekebishaji uliofuata wa modeli za lugha pamoja na mikakati ya ugawaji na urekebishaji ambayo inaweza kutumika bila msaada wa awali wa modeli ya lugha.

## 4.1 Usanifishaji wa maandishi

Mchakato wa kawaida wa wastanishaji wa maandishi ulifuatiwa kubadilisha kila moja ya rasilimali za maandishi kuwa uwakilishi unaohitajika kwa usindikaji zaidi. Usindikaji wa awali ulitumika kuondoa mistari tupu, mistari yenye vichwa vya hati, orodha zenye alama za kipekee n.k. Kwa mfano, baadhi ya maandiko yalitumia herufi kubwa ili kuonyesha maneno yaliyotamkwa herufi kwa herufi na majina. Vipashio msingi hivi vilihakikiwa kwa mikono kadiri ilivyowezekana. Uamuzi ulifanywa wa kugawanya ishara zote zilizogunduliwa kuwa herufi moja. Utaratibu huu ulihakikisha kwamba maandishi yangezalisha makosa machache ya utamkaji kwa sababu ilirahisisha mchakato wa upanuzi wa kamusi ya utamkaji kwa kiasi kikubwa. Herufi zote zilibadilishwa kuwa herufi ndogo.

Ili kusafisha maandishi zaidi, itifaki ya usanifishaji wa maandishi ya programu ya Speect TTS iliyotengenezwa ndani ilitumika (Louw et al. 2010). Programu hii inatumia algoriti ya kanuni za kuandika nambari (Gillam 1998) ambayo, kwa mfano, huandika nambari, kiasi cha pesa na wakati kwa kila lugha. Injini ya usanifishaji ya Speect (Louw et al. 2016), pia iliondoa mara zote mistari mingi isiyo ya lazima (ikiwa na URL na grafimu nyingine kama mnyororo wa dashi n.k.). Baadaye, vipimo vya herufi vilifanywa dhidi ya orodha ya grafimu zinazoruhusiwa katika seti ya kanuni za grafimu hadi fonimu (G2P) kwa kila lugha (Barnard et al. 2014). Grafimu zozote zisizolingana zilizobaki katika maandishi zilibadilishwa au kufutwa kwa nusu-otomatiki.

## 4.2 Uundaji wa modeli za lugha

Sehemu 3.2 ilieleza na kulinganisha rasilimali za maandishi katika lugha nne za Afrika Kusini zilizojumuishwa katika utafiti huu. Rasilimali hizi zilizopungua ni takriban maneno milioni 1 hadi 3 kwa ukubwa, ambayo ni kikwazo kwa maendeleo ya mfumo wa unukuzi wa maneno. Sehemu zinazofuata zinaeleza jinsi rasilimali hizi zilitumika pamoja na uundaji wa kawaida wa modeli ya lugha ya n-gramu (Goodman 2001) ili kutekeleza ukusanyaji wa data ya sauti. Sehemu 4.2.1 na 4.2.2 zinaelezea maendeleo ya mifano ya n-gramu kwa ajili ya uwakilishi wa maandishi kwa kiwango cha chini ya neno na kiwango cha neno, wakati Sehemu 4.2.3 ikielezea mpangilio wa Kaldi RNNLM unaotumia mifano ya lugha ya TDNN-LSTM kwa ajili ya kutambua maneno.

## 4.2.1 Mifano ya n-gramu za foni

Ili kuzalisha unukuzi sahihi wa foni, mpangilio wa kukusanya ulitumia mifumo ya unukuzi yenye mifano ya lugha ya foni iliyojengwa kutoka kwa mchanganyiko wa matini katika Jedwali 2. Ili kubaini kama kuchanganya maandishi yaliyopatikana kungesababisha ufunikaji bora zaidi wa mazingira ya foni, tulihesabu idadi ya lebo za foni za n-gramu kwa rasilimali za maandishi. Jedwali 3 hutoa hesabu ya vitambulisho vya kipekee vya ziada vya bifoni ambavyo seti ya pili ya maandishi huchangia ikiwa maandishi ya Lwazi TTS katika kila lugha hutumiwa kama msingi. Hesabu za n-gramu kwa maandishi ya TTS ya Lwazi zinatolewa katika safu ya pili ya Jedwali 3. Maandishi ya TTS yanajumuisha sentensi zilizosawazishwa fonetiki, hivyo yanapaswa kutoa kufunika kwa sauti za foni kwa lugha zote nne. Majaribio ya awali yalithibitisha matokeo mazuri ya unukuzi wa foni kwa kutumia maandishi haya pekee. Safu zinazofuata katika Jedwali 3 zinajulisha lebo zisizo na mwingiliano zinazopatikana kutoka kwa maandishi mengine. Kwa maandishi ya NCHLT, safu moja pia inajulisha maandishi matatu yaliyochanganywa pamoja, ikionyesha mchango ambao Maandishi Yanayolingana ya NCHLT yanatoa pamoja na Korasi ya Maandishi ya NCHLT tayari ikiwa imejumuishwa.

Viwango katika Jedwali 3 vinaonyesha kwamba kuchanganya matini za Lwazi TTS na korasi za NCHLT Text husababisha mchango mkubwa zaidi wa mazingira ya ziada ya foni. Hii inaonekana kuwa kweli hasa kwa lugha za Ven, Nso na Zul, ambapo idadi ya mazingira ya kipekee ya biphonic kwa ufanisi huongezeka mara mbili kwa kuunganisha rasilimali. Kwa kushangaza, matokeo yanayofanana yanaonekana kwa Nso na Zul ikiwa maandishi ya Autshumato Parallel yanatumika badala yake. Kuunganisha maandishi makubwa ya Afr TTS na maandishi ya Autshumato Parallel hutoa mchango mdogo sana (lebo 174 tu za ziada za biphone). Thamani katika Jedwali 3 zinaonyesha kuwa, ikiwa korasi za NCHLT Text tayari zimejumuishwa (TTS + Text + Parallel), michango zaidi kutoka kwa maandishi ya Autshumato Parallel kwa hesabu ni mdogo. Vilevile, michango kutoka maandiko mengine ya Autshumato ikilinganishwa na maandiko ya TTS ni midogo, lakini inajumuisha baadhi ya mazingira ya ziada.

## 4.2.2 Mifano ya n-gramu ya maneno

Ishara nyingine kuhusu kutosha kwa rasilimali za maandishi kwa ajili ya maendeleo ya ukusanyaji data ni viwango vya nje ya msamiati (OOV) vilivyotolewa kwa data za majaribio zinazowakilisha kutoka kwenye eneo la ukusanyaji. Tulichambua OOV kwa lugha zote za ukusanyaji. Picha 2 inaonyesha viwango vya OOV kwa Afr, Ven na Nso kama asilimia ya maneno katika seti za data za majaribio ambayo hayapo kwenye msamiati wa maandishi mbalimbali minne: maandishi ya TTS ya Lwazi (TTS), korasi za maandishi za NCHLT (Maandishi), mchanganyiko kati ya TTS ya Lwazi na korasi za maandishi za NCHLT (TTS+Maandishi) na hatimaye uteuzi wa pupa (Greedy) ukizingatia rasilimali zote za maandishi zinazopatikana. Seti ya data ya Greedy ilikusanywa kwa kutumia algoriti inayochagua mistari ya maandishi kulingana na kama mstari unajumuisha maneno mapya ya msamiati au la. Ikiwa mstari unajumuisha maneno yaliyochaguliwa tayari pekee, unatupwa. Maandishi yalichaguliwa kwa njia hii ili kupunguza upotovu wa usambazaji wa muktadha wa maneno ambao ungewezekana kusababishwa na kuunganisha maandishi yote kwa urahisi. Kuanzia na matini za TTS zilizo na usawa wa fonetiki, matini zilizosalia zilishughulikiwa kwa mpangilio ufuatao: rasilimali za matini za Autshumato, matini za NCHLT, matini za NCHLT Speech na matini za Autshumato Parallel.

Mchoro 2 unaonyesha wazi kwamba kutumia tu maandishi ya Lwazi TTS husababisha viwango vya juu vya OOV kwa seti tofauti za data za majaribio (kati ya 10% na 20% OOV). Kujumuisha msamiati kutoka maandiko ya NCHLT ni ufanisi kwa sababu viwango vya OOV vimepungua sana.

Jedwali 3: Mchango wa bi-gram ya foni wa lebo za foni za kipekee ambazo hazijaonekana kwa mchanganyiko tofauti ya maandishi

p08-01.png

p08-02.png

Kielelezo 2: Viwango vya nje ya msamiati (kama asilimia) ya mifano ya lugha ya ARPA iliyojengwa kutoka maandishi tofauti na data ya mtihani wa lugha tatu.

Kuunganisha maandishi ya TTS ya Lwazi na maandishi ya korasi za NCHLT Text wakati mwingine husababisha viwango vya OOV kuwa chini kidogo. Kama ilivyotarajiwa, katika kesi zote, uteuzi wa pupa hutoa OOV ya chini zaidi, kwa kawaida takriban asilimia nusu chini kuliko thamani ya pili ya chini.

Kwa kutabiri unukuzi wa data ya majaribio kwa kutumia mifano ya lugha ya ARPA ya trigram, Picha 3 inatoa makadirio yanayolingana ya perplexity kwa mifano iliyotengenezwa kwa kila seti ya data ya maandishi. Picha inaonyesha viwango vya juu vya perplexity kwa mifano mingi iliyojengwa kwa maandishi ya Lwazi TTS pekee. Pia inaweza kuonekana kwamba mifano ya n-gramu inayotegemea korasi za NCHLT Text inafikia thamani nzuri sana za perplexity. Mifano inayotegemea mchanganyiko wa korasi za Lwazi TTS na NCHLT Text (TTS+Text) pamoja na mikakati ya uteuzi wa pupa (Greedy) haipunguzi thamani za perplexity zaidi sana, lakini hutoa perplexity inayofanana. Unukuzi wa seti za mtihani za Afr Messages na Afr Drama haufuati kanuni hii. Hapa mifano iliyotokana na maandishi ya Lwazi TTS makubwa (ikiangaliwa na lugha nyingine, angalia Jedwali 2) hutoa makadirio bora ya perplexity kuliko mifano inayotegemea korasi za Afr NCHLT Text. Hatimaye, kuzingatia data kubwa ya NCHLT Text, unukuzi wa majaribio ya Drama huonekana kuzalisha perplexity kubwa kuliko data ya Habari kwa lugha zote, ikionyesha istilahi tofauti katika unukuzi wa seti hizi za data za majaribio za mazungumzo.

p09-01.png

Picha 3: Makadirio ya perplexity ya mifano ya lugha ya 3-gram iliyotengenezwa kutoka kwa maandishi tofauti na kuzingatiwa data ya majaribio ya lugha tatu.

Jedwali 4: Viwango vya maneno ya OOV na makadirio ya perplexity kwa mifano ya lugha ya tri-gram iliyotokana na maandishi ya Zul

p09-02.png

Kwa maandishi ya ukubwa sawa, msamiati mkubwa wa Zul husababisha viwango vikubwa vya maneno ya OOV. Kwa kweli, viwango vya maneno ya OOV kwa Zul kwa aina sawa za rasilimali za maandishi ni zaidi ya mara mbili kuliko lugha nyingine. Makadirio ya perplexity kwa Zul pia ni makubwa zaidi kuliko lugha nyingine. Kutokana na tofauti hizi, makadirio ya Zul OOV na perplexity yameripotiwa tofauti katika Jedwali 4. Mwelekeo sawa unaonekana na Maandishi ya NCHLT yanayoboresha thamani kwa kiasi kikubwa. Tena, kwa unukuzi wa majaribio ya Drama, thamani kubwa za perplexity ikilinganishwa na unukuzi wa majaribio ya Habari zinaonekana kwa mifumo inayojumuisha maandishi zaidi.

## 4.2.3 Kaldi RNNLM

Kaldi-RNNLM ni upanuzi wa Kaldi ambao unaunga mkono mifano ya lugha ya mtandao wa neva (Xu, Li, Wang, Wang, Kang, Chen, Povey & Khudanpur 2018). Mapishi yanajumuisha uigaji wa chini ya neno kwa kutumia vipengele vya msingi wa n-gramu ya herufi, na kuboresha uigaji wa mazingira ya maneno yanayoonekana mara chache. Mifumo ya baadaye ya ASR (Chen et al. 2018) pia hutumia mifano ya lugha inayotegemea LSTM (Xu, Li, Wang, Wang, Kang, Chen, Povey & Khudanpur 2018, Jozefowicz et al. 2016). Modeli hizi ni bora zaidi katika kuiga mazingira pana kuliko RNN za kawaida. Kaldi hutumia mbinu ya decoding ya marudio mbili kutumia modeli, kwani RNNLM husimba urefu wa historia isiyo na kikomo kinadharia (Xu, Chen, Gao, Wang, Li, Goel, Carmiel, Povey & Khudanpur 2018). Mapishi katika Xu, Li, Wang, Wang, Kang, Chen, Povey & Khudanpur (2018) hutumia mbinu ya lattice rescoring ya makadirio ya n-gramu. Kwanza, mfano wa n-gramu unaowakilisha hutumika kukusanya na decoding, na kusababisha decoding graph. Hii inazalisha seti ya nadharia zinazowezekana, baada ya ambayo lattice-rescoring inaweza kutumika.

Toleo moja la mfumo wa kuvuna linajumuisha mapishi ya RNNLM ambayo yanatokana na mfano wa Kaldi Switchboard. Mbinu hiyo ya mapishi inaonyesha TDNN-LSTM ya kwenda mbele (Povey 2018b) na ya kurudi nyuma (Povey 2018a). Mafunzo ya mtindo wa nyuma yanahitaji maandishi yaliyogeuzwa katika ngazi ya sentensi (Arora et al. 2020). Ili kutekeleza mfano wa nyuma, mfano wa mbele kwanza hupima upya lattice za decoding za trigram asilia ambazo zinalingana na mfano wa ARPA uliobuniwa kulingana na maandishi ya NCHLT (angalia Sehemu 4.2.2). Baadaye, upimaji upya mwingine wa mfano wa nyuma juu ya lattice za mfano wa mbele ambazo tayari zimepimwa upya hufanywa. Kuboresha uzito wa mchanganyiko huboresha matokeo ya utambuzi kwa hatua za upimaji upya.

Kama ilivyotajwa na Yang et al. (2018), njia iliyochaguliwa hufunza LM za TDNN-LSTM za tabaka 5 kwa ajili ya rescoring, ikibadilishana tabaka za TDNN na LSTM. Kila tabaka la TDNN huunganisha hatua za sasa na za wakati uliopita. Tabaka za LSTM zina vipimo vya tabaka la projection la ndani la 265 na vipimo vya upachikaji vya TDNN vinabaki kuwekwa kwenye thamani ya 1 024. Katika lugha zote mbili za Nso na Zul, mistari ya korasi ya maandishi ya NCHLT Text Corpus huchaguliwa kama sentensi kwa kutumia mstari mmoja kati ya mistari 50 (takriban 2%) kama data ya maendeleo. Kwa kubakiza kigezo cha kiwango cha juu kabisa cha n-gramu kwenye mipangilio ya kawaida, utekelezaji wa makadirio ya 4-gramu unaruhusu historia za maneno matatu kubaki kamili.

## 4.3 Ugawaji

Ugawaji wa data za sauti asilia zilizopatikana na uchaguzi uliofuata wa sehemu za data zinazofaa kwa ukusanyaji wa kiotomatiki ni lazima ili kusaidia urekebishaji wa mfano. Mbinu tofauti za kugawanya zilitumika kulingana na seti ya data. Katika Badenhorst & de Wet (2021), ugawaji na uchaguzi wa rasilimali za hotuba zilizosomwa kama ripoti za habari za redio ulifanywa katika mchakato wa hatua mbili. Hatua ya kwanza ilitumia utenganishaji wa wasemaji kwa njia isiyo na usimamizi pamoja na uchaguzi wa heuristiki wa sehemu za kuanza. Hii iliruhusu utambuzi wa 90% ya nyakati za kuanza kwa habari.

Matangazo ya habari yalijumuisha vipande vya habari, hasa kwa Kiingereza au lugha nyingine na kwa kawaida habari zilimalizika kwa sauti za habari na muziki. Ili kuchagua mazungumzo ya ndani ya lugha kutoka kwa data hii, njia ya pili ya kutambua utulivu inayotegemea usawa wa Kaldi ilitekelezwa. Kama ilivyotajwa katika Sehemu 2, ilikuwa inawezekana kupata usawa wa lebo kwa vipande vya sauti vya urefu wa kiasi kwa kutumia mfano wa akustiki uliokadiriwa vizuri. Upangiliaji wa Kaldi pia uliingiza foni za ukimya kwenye mnyororo wa foni za upangiliaji uliolazimishwa kiotomatiki wakati inapohitajika. Baadaye, ugawaji uliwezekana kwa lebo za utulivu za sekunde 0.1 au zaidi kwa muda. Kugawanya kwenye lebo za utulizo zilizochaguliwa, vipande vifupi vya sauti kati ya sekunde 5 na 15 kwa muda vilizalishwa. Makadirio bora ya mfano yanaweza kufikiwa kwa kufunza kwanza kwenye vipande vyenye usawazano mzuri wa akustiki. Kama ilivyo kwa uteuzi wa sauti katika Badenhorst & de Wet (2019), alama za PDP zinaweza kutumika kupanga vipande. Vipande vya habari vya lugha nyingine na vipande vya muziki vilipangwa chini kuliko vipande vya mazungumzo wazi ya ndani ya lugha.

Ugawaji wa data ya tamthilia pia ulihitajika. Vipande vya tamthilia zinazotolewa kwa umma kwa ujumla vina vipande marefu vya muziki vinavyobadilishana kati ya mandhari na athari mbalimbali za mandhari. Mbinu ya VAD ili kuamua ambapo hotuba wazi ilitokea ilionekana kama mbinu sahihi zaidi ya kugawanya data hii. Muundo wa mtandao wa neural convolutional hybrid mtandao wa kumbukumbu ya muda mrefu mfupi wa pande zote mbili (CNN-BiLSTM) uliopendekezwa na Wilkinson & Niesler (2021) ulitumika kwa madhumuni haya. Baada ya kuweka kizingiti cha hotuba dhidi ya sio-hotuba cha 0.7, sehemu za kutosha za hotuba zenye urefu wa sekunde 5 hadi 15 zingeweza kuchaguliwa kwa majaribio ya kurekebisha mfano. Sehemu fupi za sauti zilizo karibu ziliunganishwa ikiwa muda wa sio-hotuba kati yao ulikuwa sekunde 2 au mfupi zaidi na sehemu iliyounganishwa ilikuwa na muda wa chini ya sekunde 15.

## 4.4 Urekebishaji

Kaldi inaruhusu maendeleo tofauti ya modeli za akustiki na modeli za lugha. Hii inamaanisha kuwa mchakato wa kuvuna data unaweza kuzalisha unukuzi wa sehemu za neno ili kuwezesha urekebishaji wa mfano wa sauti kwa vipande vifupi vya data za usemi kwa kutumia mfano wa lugha dhaifu kwa kiasi fulani. Kwa hivyo, maingizo mafupi ya maandishi kama vile yale yanayolingana na unukuzi wa mkono wa data ya mazungumzo ya ndani au maandishi ya TTS, yanaweza kutumika kurekebisha mifumo ya unukuzi.

Urekebishaji wa mfano wa sauti ndani ya mfumo wa Kaldi nnet3 unaweza kufikiwa kwa njia kadhaa. Ufanisi wa mkakati wowote wa marekebisho unategemea mali za sauti za data ya marekebisho ikilinganishwa na ile ya data ya mafunzo ya awali. Katika utafiti huu, michanganyiko tofauti ya mafunzo upya na marekebisho ya i-vector ilitathminiwa. Si chaguzi zote za mafunzo ya urekebishaji ziliweza kutumika kwa mafanikio kutokana na mchanganyiko maalum wa modeli toaji na data ya mavuno. Mchoro katika Kielelezo 4 unaonyesha chaguzi za usanidi wa mafunzo yanayobadilika. Matokeo bora yalipatikana wakati mifano ya NCHLT ya awali ilipofanywa mazoezi ya upya lakini i-vectors za NCHLT zilikaa kamili.

Mapishi ya Kaldi nnet3 ya uigaji wa sauti yanategemea uwezo wa kubaini usawazishaji wa muda wa lebo za unukuzi ukizingatiwa sauti kabla ya mafunzo. Usawazishaji unaohitajika wa ingizo kwa kawaida unapatikana kutoka kwa mifumo ya Hidden Markov Model (HMM) ya triphone. Katika utafiti huu, mifumo ya Kaldi HMM ilitokana na mfumo huo huo wa mafunzo ya NCHLT uliotumika katika Badenhorst & de Wet (2019). Sehemu ya usawazishaji wa triphone katika Picha 4 inarejelea usawazishaji wa triphone uliotengenezwa na mifumo hii.

p11-01.png

Picha 4: Chaguo za usanidi wa mafunzo ya urekebishaji ya TDNN-F. Vichimbaji tofauti vya i-vector vinaweza kutumika kusanifisha kiakustiki data ya mafunzo ya urekebishaji kabla ya kufanya epoka ya ziada ili kurekebisha mifano ya akustiki ya NCHLT.

Mpango wa kurekebisha mfano wa TDNN-F ulikuwa na hatua mbili. Hatua ya kwanza ya mpango ilirudia usanidi wa mafunzo wa mfano wa awali, lakini badala ya kumaliza mchakato, usanidi wa mafunzo ulibaki katika hali ambayo hatua ya pili ya mafunzo ingeweza kutumika (duara la bluu kwenye picha). Hatua ya pili ni hatua ya kurekebisha, kufunza tena mfano wa kawaida (wa epoch nne) kwa epoch ya ziada kwa kutumia data ya kurekebisha.

Ili kuwezesha utoaji wa sifa za kawaida na mafunzo ya mfano, usawa wa triphone na usumbufu wa data ulitumika kwa NCHLT na data ya marekebisho. Mifano ya kwanza ya NCHLT ilitumika kufanya usawa wa trifoni. Matokeo bora ya urekebishaji yalipatikana kwa kutumia kichimbaji cha i-vector cha NCHLT katika hatua zote mbili, kuzalisha i-vectors kwa ajili ya data ya urekebishaji kwa kutumia kichimbaji hiki. Pia ilikuwa na faida kwa sababu hakuna taarifa ya msemaji kwa ajili ya tamthilia ya redio au data ya marekebisho ya NCHLT II (ambayo wasemaji wa sehemu hawakujulikana) iliyopatikana wakati wa marekebisho.

Kujifunza upya kulihitaji udhibiti wa kiwango cha mafunzo ya urekebishaji. Hii inaweza kufikiwa kwa kubadilisha kiwango cha kujifunza kwa mizunguko ya mafunzo ya epoch ya mwisho, idadi ya mizunguko au mafunzo kwa epoch nyingi zaidi. Ili kupata matokeo yaliyoripotiwa katika utafiti huu, viwango sawa na viwango vya chini vya mafunzo (0.000020 na 0.000015 kulingana) viliwekwa wakati wa kipindi cha mwisho. Hii ililazimisha algoriti kutumia kiwango cha kujifunza karibu na mpangilio wa chini kwa mizunguko iliyobaki ya mafunzo.

## 5 Matokeo

Ili kutathmini utendaji wa mifumo mbalimbali ya mifumo ya mavuno, unukuzi wa seti za data za majaribio zilizoelezwa katika Sehemu 3.1.1 ulifanywa. Awali, mifumo ya kuvuna ya chini ya neno ilijengwa (Sehemu ya 5.1) kwa kutumia mifano ya lugha ya foni iliyotokana na mchanganyiko wa maandishi yaliyoelezwa katika Sehemu ya 3.2. Hilo lilifuatwa na kujenga mifumo ya uvunaji wa neno iliyofafanuliwa katika Sehemu ya 5.2. Wengi wa mifumo ndogo ya kuvuna neno baadaye inaweza kuboreshwa zaidi kutokana na mifumo ya kuvuna neno (Sehemu ya 5.3). Sehemu ya 5.4 inaelezea idadi ya majaribio ya kurekebisha sauti.

## 5.1 Mifumo ya msingi ya kukusanya sehemu za maneno

Thamani za kiwango cha makosa ya foni (PER) katika Jedwali 5 zinalinganisha mifumo mitatu ya mavuno inayotumia: 1) mifano ya lugha bapa ya ARPA inayotegemea foni, 2) mifano ya lugha ya 3-gram ya ARPA inayotegemea foni na 3) mifano ya lugha ya 6-gram ya ARPA inayotegemea foni. Kama ilivyoelezwa katika Sehemu ya 4.2.1, mifano ya gramu 3 na gramu 6 ilitokana na mchanganyiko wa maandiko ambayo yalitoa matokeo bora. Mifumo yote miwili ya ARPA ya foni ya 3-gram na 6-gram ilijengwa kwa maandishi ya TTS kwa Afr, TTS na maandishi ya NCHLT kwa Ven na maandishi ya NCHLT tu kwa Nso na Zul. Modeli za akustika za NCHLT zilitumika katika mifumo yote ya msingi ya kuvuna.

Jedwali 5: Matokeo ya mfumo wa msingi wa kukusanya sehemu za neno: Viwango vya makosa ya foni kwa mifano ya lugha ya foni ya bapa, 3-gram na 6-gram.

p12-01.png

Maadili katika Jedwali 5 yanaonyesha kwamba, kwa ujumla, mifumo ya mavuno ilikuwa bora zaidi katika kuandika data ya habari kuliko data ya tamthiliya. Matokeo pia yanaonyesha kwamba mifumo ya gramu 3 inazidi mifumo ya mfano wa gorofa katika kesi zote na mwelekeo huu uliendelea kwa mifumo yote ya gramu 6. Uchaguzi wa kutumia ukubwa wa muktadha wa gramu 6 ulifanyika katika Badenhorst & de Wet (2021) kwa sababu viwango vya chini vya PER vinaweza kupatikana kwa TTS na seti kubwa za data ya maandishi. Matokeo yanaashiria kuwa unukuzi wa data ya Afr Messages ulisababisha makosa zaidi ya kutambua kuliko Afr News, lakini bado ilikuwa bora zaidi kuliko unukuzi wa Afr Drama. Unukuzi wa kiotomatiki wa data ya urekebishaji ya Zul (Zul Drama Adapt) kwa kutumia modeli bapa ya foni ulitoa matokeo yanayolingana na data ya majaribio ya Zul Drama, ukithibitisha usahihi wa unukuzi wa mkono wa seti hiyo.

## 5.2 Mifumo ya kuvuna maneno

Kwa kuzingatia chaguzi mbalimbali za n-gramu za kiwango cha neno zilizotangazwa katika Sehemu 4.2.2 kwa data ya maandishi iliyotangazwa katika Sehemu 3.2, viwango vya makosa ya maneno (WERs) vilivyotangazwa katika Jedwali 6 vilipatikana kwa kutumia mifano ya lugha ya ARPA ya 3-gramu. Thamani katika jedwali zinaonyesha kuwa kujumuisha data ya maandishi ya NCHLT wakati wa kufanya unukuzi wa data ya habari ilifanya tofauti kubwa. Utofauti huu ulikuwa mdogo kwa ujumbe wa mazungumzo na data ya majaribio ya uigizaji. Pia ilikuwa wazi kwamba kutia ndani msamiati zaidi na uteuzi wenye pupa unaotokeza maandishi madogo - madogo ya mazoezi hayakuharibu matokeo. Vile viwango vibaya zaidi vya unakili wa maneno vilipatikana kwa Zul.

Jedwali 6: Matokeo ya mfumo wa msingi wa kukusanya maneno: Viwango vya makosa ya maneno na mifano ya lugha ya 3-gram iliyotokana na maandishi tofauti.

p13-01.png

Seti iliyosasishwa ya matokeo ilipatikana kwa kukokotoa upya alama za lattices za decoding ya trigram ya maneno ya Nso na Zul kwa kutumia mifano ya lugha ya TDNN-LSTM. Jedwali 7 linalinganisha WER za ARPA na Kaldi RNNLM zinazotokana na mifano ya lugha ya TDNN-LSTM iliyotengenezwa kwa kutumia seti za data za maandishi za NCHLT pekee. Kwa kurekebisha uzito wa mchanganyiko, uboreshaji mdogo lakini thabiti ulikuwa unapatikana kwa seti zote mbili za data za majaribio za habari na tamthilia.

Jedwali 7: Matokeo ya mfumo wa kukusanya maneno: Kulinganisha WER za ARPA ya 3-gram na Kaldi RNNLM na Korasi za NCHLT za maandishi katika lugha mbili.

p13-02.png

Jedwali 8: Matokeo ya mfumo ulioboreshwa wa mavuno ya sehemu ya neno: Kulinganisha PER za mifumo ya ARPA ya foni ya 6-gram, ARPA ya neno ya 3-gram na mifumo ya RNNLM ya neno ya Kaldi.

p13-03.png

## 5.3 Mifumo iliyobobea ya kuvuna maneno madogo

Kwa kuongeza, hata PERs chini zaidi zingeweza kupatikana kwa seti nyingi za majaribio kwa kwanza kufanya unukuzi wa neno. Ili kubadilisha unukuzi wa maneno kuwa lebo za foni, kamusi ya matamshi ilitumika. Isipokuwa kwa Ven na Zul Drama, thamani za PER zilizorekebishwa zilizotangazwa kwenye Jedwali 8 zinaonyesha viwango vya makosa vilivyopungua kwa kiasi kikubwa. Zaidi ya hayo, Nso na Zul News pamoja na matokeo ya Nso Drama yalinufaika zaidi na uandishi wa Kaldi RNNLM.

## 5.4 Uboreshaji wa sauti

Mpangilio wa mafunzo ya kiotomatiki uliobainishwa katika Sehemu 4.4 ulipimwa kwanza kwenye seti ya majaribio ya Eng Speeches. Uchaguzi wa sehemu ndogo za data ya urekebishaji ulifanywa kulingana na alama za PDP kwa kila kipande. Jedwali 9 linatuonyesha kuwa PER zilizopimwa kwa mifano ya akustiki iliyorekebishwa ni chini sana kuliko zile zilizopatikana na mfumo wa msingi (data ya Urekebishaji 0%). Data za urekebishaji za saa 5 tu (data za Urekebishaji 10%) zilipunguza PER zaidi ya 7%. Matokeo bora ya kubadilika, PER ya 27.82%, ilipatikana wakati 60% ya data ya NCHLT II ilitumika kubadili mifano ya acoustic iliyofundishwa kwenye data ya NCHLT I. Kiwango hiki kinalinganishwa vizuri na viwango vya msingi vya News PERs vilivyoripotiwa kwa lugha zingine nne katika Jedwali 5.

Jedwali 9: Viwango vya makosa ya foni ya mifano ya msingi ya NCHLT I ya Kiingereza (0%) na mifano ya akustiki iliyorekebishwa ya NCHLT I kwa kutumia asilimia mbalimbali za data ya NCHLT II ya masaa 50.19, zilizopimwa kwenye seti ya majaribio ya Eng Speeches.

p14-01.png

Jedwali 10: Matokeo ya marekebisho kwa aina sita tofauti za hotuba zilizotolewa na Rais.

p14-02.png

Ili kuthibitisha kama mabadiliko ya sauti yalikuwa na ufanisi zaidi kwa baadhi ya hotuba kuliko zingine, PERs zilihesabiwa kwa aina sita tofauti za data katika seti ya majaribio ya hotuba za Kiingereza. Matokeo yameonyeshwa katika Jedwali 10. Upungufu mkubwa zaidi katika PER ulipatikana kwa takwimu za bunge (SONA) na hotuba za ndani (Lunch na Commemoration). Uchunguzi huu unatarajiwa, ikizingatiwa kuwa data ya NCHLT II inafanana na data katika makundi haya. Hata hivyo, kutofautiana kwa akustiki bado kulikwamisha athari ya mabadiliko kama inavyoonekana kutoka kwa matokeo ya Siku ya Taifa ya nje na Ufunguzi Rasmi.

Jedwali 11 linatoa muhtasari wa matokeo ya marekebisho kwa kutumia seti za data za marekebisho ya Afr, Ven na Zul zilizoelezwa katika Sehemu ya 3.1.2. Kwa kutumia PDP, sehemu za 10% na 20% bora zaidi za data za Afr Messages zilichaguliwa ambazo zinalingana na masaa 8.69 na 17.39 mtawalia. Vivyo hivyo, kuchagua asilimia 6 na 12 ya data ya urekebishaji ya Ven News zinazolingana zaidi kulifikia saa 7.83 na 15.66. Unukuzi wa foni uliokuwa ukihitajika kwa ajili ya kurekebisha mifano ya Afr na Ven ulipatikana kwa kutumia mifumo ya msingi ya unukuzi wa foni ya 6-gram iliyoelezwa katika Sehemu 5.1. Data ya urekebishaji ya Zul Drama ya masaa 6.12 iliyonukuliwa kwa mkono ilitumiwa pia kufunza modeli mpya ya akustiki ya Zul. Matokeo yote ya modeli bapa ya lugha ya foni na modeli ya lugha ya foni ya 6-gram kwa mifumo iliyorekebishwa yalilinganishwa na matokeo ya msingi yaliyotajwa katika Jedwali 5.

Jedwali 11: PERs kwenye seti za data za majaribio ya matangazo kwa Afr, Ven na Zul baada ya marekebisho ya sauti.

p14-03.png

Kubadilisha kwa asilimia 10 tu ya data iliyopo iliboresha kwa kiasi kikubwa matokeo ya mtihani wa Afr Messages kwa mifumo ya Flat na 6-gram. Hata hivyo, kuongezeka mara mbili kwa data ya marekebisho hakukusababisha uboreshaji mkubwa zaidi. Uchunguzi unaofanana ulifanywa kwa urekebishaji wa Ven News kwa data ya majaribio kutoka kwenye eneo lile lile. Katika majaribio haya, urekebishaji uliotegemea data iliyonukuliwa kiotomatiki ulitoa uboreshaji mdogo tu kwa seti moja ya data ya majaribio kutoka kwa maeneo mengine, kama vile tamthiliya ya redio.

Matokeo ya Zul katika Jedwali la 11 yanaonyesha wazi kwamba kutumia data ya marekebisho iliyoandikwa kwa mikono ilikuwa na athari kubwa zaidi kwenye kiwango cha makosa ya uandishi. Uboreshaji wa zaidi ya 14% PER ulipatikana kwa kuandika data ya mtihani wa Zul Drama. Hii inalingana na thamani sawa ya WER ya 65.45% (kupungua kwa kamili cha 18% ikilinganishwa na thamani inayolingana katika Jedwali 6) kwa kutumia mfano wa lugha wa ARPA wa data ya NCHLT Text. Zaidi ya hayo, PERs chini sana kwa data ya Habari pia zilipimwa na WER inayolingana ya 65.48% ilipatikana kwa kutumia mfano huo huo wa lugha.

## 6 Hitimisho

Katika Badenhorst & de Wet (2021) ilionekana kwamba mechi ya sauti na data ya mavuno ni sababu muhimu kwa usahihi wa uandishi. Mifumo minne ya msingi iliyochunguzwa katika uchunguzi huu ilithibitisha maoni hayo. Data zoezi za ASR za NCHLT zinajumuisha tu ingizo fupi za kusema. Kwa kulinganisha, data ya majaribio ya habari ilikuwa na matamshi marefu zaidi na mazungumzo yaliyopatikana katika tamthiliya za redio yalijumuisha mazingira yenye kelele. Kama ilivyotarajiwa, kunakili data ya Drama kwa kutumia mifano ya sauti ya NCHLT ilizalisha makosa makubwa ya kunakili kuliko data ya Habari. Matokeo ya uandishi wa maneno yalifuata mwelekeo huohuo.

Matokeo yaliyoripotiwa katika makala hii yanaonyesha thamani ya rasilimali za maandishi zilizopunguzwa kujenga mifumo ya unukuzi wa nusu-neno ambayo inaweza kuunda unukuzi wa kwanza wa data ya kutangaza isiyo na alama. Uboreshaji wa baadaye wa sauti ukichukua unukuzi huu ulifanikiwa kupunguza viwango vya makosa ya unukuzi wa kiotomatiki. Kwa data ya maandishi inayopatikana, kujumuisha msamiati kutoka kwa maandishi makubwa ya NCHLT kulitoa faida kubwa kwa kupunguza viwango vya OOV kwa kiasi kikubwa. Hata hivyo, viwango vya juu vya perplexity na OOV pamoja na viwango vya juu vya WER vilithibitisha kutotosha kwa maandishi ya Zul kuwakilisha msamiati mkubwa zaidi ambishi wa lugha. Inahitajika kutafuta suluhisho mpya ili kupunguza makosa ya unukuzi kwa lugha ambishi.

Uboreshaji zaidi wa usahihi wa uandishi ulipatikana kwa kutumia mifano ya lugha ya TDNN-LSTM kwa kutumia data ya maandishi ya NCHLT ili kujenga RNNLM. Hitilafu ya unukuzi wa sehemu ya neno pia ingepunguzwa zaidi kwa kubadilisha unukuzi wa neno kurudi kwa foni kwa kutumia utafutaji wa kamusi. Kutathmini upya unukuzi uliobadilishwa wa sehemu ya neno pia kwa kutumia mfano wa akustiki uliorekebishwa huenda kungesababisha upunguzaji mkubwa zaidi wa makosa.

Mkakati wa kurekebisha TDNN-F ulithibitisha kuwa na ufanisi. Njia mbili za kunukuu data ya urekebishaji zilijaribiwa na thamani ya zote mbili ilithibitishwa kwa nyanja tofauti za data za usemi. Kwanza, urekebishaji wa sauti kwa data za Ven News na Afr Messages uliwezekana kwa kutumia unukuzi wa chini ya neno wa kiotomatiki pekee, ukithibitisha kwamba maendeleo ya sauti yanaweza kuanza kwa data ghafi isiyo na maelezo ambayo ni chini ya saa mia moja. Zaidi ya hayo, uchambuzi huo ulionyesha jinsi mchakato huu unavyoweza kuharakishwa kwa kunukuu kwa mkono seti iliyopunguzwa ya masaa tano au zaidi ya data ya urekebishaji. Ingawa sauti ya drama iliyonukuliwa ilikuwa na kelele za nyuma na hotuba ya mazungumzo ya haraka, kurekebisha kwa sauti kunaweza kufanywa kwa ufanisi. Zaidi ya hayo, kuandika kwa mikono hotuba ya hiari zaidi kama data ya kubadilika inaonekana kuwezesha kubadilika kwa uwanja, kwa sababu mifano iliyobadilishwa pia iliboresha usahihi wa kuandika kwa data ya majaribio ya habari. Kazi ya siku zijazo inapaswa kuzingatia kurekebisha mikakati ya kurekebisha kwa maeneo mbalimbali na kuchunguza mwingiliano kati ya mitindo tofauti ya kuzungumza na idadi ndogo ya data ya mafunzo na kurekebisha.

## Maelezo

[1] https://www.sadilar.org/index.php/en/

[2] NCHLT Maandishi ya hotuba yanajumuisha ingizo za mafunzo ya ASR.

## Shukrani

Kazi ya kukusanya data iliwezeshwa na ufadhili uliopokelewa kutoka Idara ya Sayansi na Ubunifu kupitia Kituo cha Afrika Kusini cha Rasilimali za Lugha za Kidijitali (SADiLaR), https://www.sadilar.org/.We pia tunashukuru Kituo cha Kompyuta za Uwezo wa Juu (CHPC) huko Cape Town kwa kutoa rasilimali za kompyuta.

## Marejeo

Arora, A., Raj, D., Subramanian, A. S., Li, K., BenYair, B., Maciejewski, M., Zelasko, P., Garcia, P., Watanabe, S. & Khudanpur, S. (2020), The JHU Multi-Microphone Multi-Speaker ASR System for the CHiME-6 Challenge, in 'Proc. 6th International Workshop on Speech Processing in Everyday Environments (CHiME 2020)', pp. 48–54. URL: http://www.isca-speech.org/archive/chime 2020/arora20 chime.html

Badenhorst, J. & de Wet, F. (2019), 'The usefulness of imperfect speech data for ASR development in low-resource languages', Information 10(9). URL: https://www.mdpi.com/2078-2489/10/9/268

Badenhorst, J. & de Wet, F. (2021), 'Investigating the feasibility of harvesting broadcast speech data to develop resources for South African languages', Journal of the Digital Humanities Association of Southern Africa 3(03). URL: https://upjournals.up.ac.za/index.php/dhasa/article/view/3820

Badenhorst, J. & de Wet, F. (2022), 'NCHLT Auxiliary speech data for ASR technology development in South Africa', Data in Brief p. 107860. URL: http://www.sciencedirect.com/science/article/pii/S2352340922000725

Barnard, E., Davel, M. H., van Heerden, C., de Wet, F. & Badenhorst, J. (2014), The NCHLT speech corpus of the South African languages, in 'Proceedings of the 4th Workshop on Spoken Language Technologies for Under-resourced Languages', St Petersburg, Russia, pp. 194–200. URL: http://repository.nwu.ac.za/handle/10394/26493

Calteaux, K., De Wet, F., Moors, C., Van Niekerk, D., McAlister, B., Grover, A., Reid, T., Davel,

M., Barnard, E. & Van Heerden, C. (2013), Lwazi ii final report: Increasing the impact of speech technologies in south africa., Technical report, CSIR, Pretoria. URL: https://researchspace.csir.co.za/dspace/handle/10204/7138

Chen, S.-J., Subramanian, A. S., Xu, H. & Watanabe, S. (2018), Building State-of-the-art Distant Speech Recognition Using the CHiME-4 Challenge with a Setup of Speech Enhancement Baseline, in 'Procedings of Interspeech 2018', pp. 1571–1575. URL: http://www.isca-speech.org/archive/interspeech 2018/chen18d interspeech.html

De Wet, F., Badenhorst, J. & Modipa, T. (2016), 'Developing speech resources from parliamentary data for south african english', Procedia Computer Science 81, 45–52. URL: https://www.sciencedirect.com/science/article/pii/S1877050916300424

De Wet, F., De Waal, A. & Van Huyssteen, G. B. (2011), 'Developing a broadband automatic speech recognition system for afrikaans'.

Eiselen, R. & Puttkammer, M. (2014), Developing text resources for ten South African languages, in 'Proceedings of the Ninth International Conference on Language Resources and Evaluation (LREC'14)', European Language Resources Association (ELRA), Reykjavik, Iceland, pp. 3698–3703. URL: http://www.lrec-conf.org/proceedings/lrec2014/pdf/1151 Paper.pdf

Gillam, R. (1998), 'A rule-based approach to number spell-out', Unicode Consortium [Uni98a], page. URL: https://www.xencraft.com/resources/NumberGeneration.pdf

Goodman, J. T. (2001), 'A bit of progress in language modeling', Computer Speech & Language 15(4), 403–434. URL: https://www.sciencedirect.com/science/article/abs/pii/S0885230801901743

Groenewald, H. J. & du Plooy, L. (2010), 'Processing parallel text corpora for three South African language pairs in the Autshumato project', AfLaT 2010 p. 27. URL: https://biblio.ugent.be/publication/1851705/file/6736544page=39

Jozefowicz, R., Vinyals, O., Schuster, M., Shazeer, N. & Wu, Y. (2016), 'Exploring the limits of language modeling', arXiv preprint arXiv:1602.02410 . URL: https://arxiv.org/pdf/1602.02410.pdf

Louw, J. A., Moodley, A. & Govender, A. (2016), The Speect text-to-speech entry for the Blizzard Challenge 2016, in 'Blizzard Challenge Workshop 2016', Cupertino, United States of America. URL: http://festvox.org/blizzard/bc2016/MERAKA Blizzard2016.pdf Louw, J. A., Van Niekerk, D. R. & Schlünz, G. I. (2010), Introducing the speect speech synthesis platform, in 'Blizzard Challenge Workshop'. URL: http://www.festvox.org/blizzard/bc2010/

MERAKABlizzard2010.pdf

McKellar, C. A. & Puttkammer, M. J. (2020), 'Dataset for comparable evaluation of machine translation between 11 south african languages', Data in brief 29, 105146. URL: https://www.sciencedirect.com/science/article/pii/S2352340920300408

Povey, D. (2018a), 'Kaldi switchboard rnnlm tdnn-lstm backward example recipe'. Availible online: https://github.com/kaldi-asr/kaldi/blob/master/egs/swbd/s5c/local/rnnlm/tuning/run_tdnn_lstm_back_1e.sh, (accessed on 14 May 2022).

Povey, D. (2018b), 'Kaldi switchboard rnnlm tdnn-lstm example recipe'. Availible online: https://github.com/kaldi-asr/kaldi/blob/master/egs/swbd/s5c/local/rnnlm/tuning/run_tdnn_lstm_1e.sh, (accessed on 14 May 2022).

Povey, D., Ghoshal, A., Boulianne, G., Burget, L., Glembek, O., Goel, N., Hannemann, M., Motlicek, P., Qian, Y., Schwarz, P. et al. (2011), The Kaldi speech recognition toolkit, in 'IEEE 2011 workshop on Automatic Speech Recognition and Understanding (ASRU)', number EPFL-CONF-192584, Hilton Waikoloa Village, Big Island, Hawaii. URL: http://ieeexplore.ieee.org/document/8683713

Szaszáak, G. & Pierucci, P. (2019), A comparative analysis of domain adaptation techniques for recognition of accented speech, in '2019 10th IEEE International Conference on Cognitive Infocommunications (CogInfoCom)', IEEE, pp. 259–264. URL: http://ieeexplore.ieee.org/document/9089928

Wilkinson, N. & Niesler, T. (2021), A hybrid cnn-bilstm voice activity detector, in 'ICASSP 2021-2021 IEEE International Conference on Acoustics, Speech and Signal Processing (ICASSP)', IEEE, pp. 6803–6807. URL: http://ieeexplore.ieee.org/document/9415081

Xu, H., Chen, T., Gao, D., Wang, Y., Li, K., Goel, N., Carmiel, Y., Povey, D. & Khudanpur, S. (2018), A pruned rnnlm lattice-rescoring algorithm for automatic speech recognition, in '2018 IEEE international conference on acoustics, speech and signal processing (ICASSP)', IEEE, pp. 5929–5933. URL: https://ieeexplore.ieee.org/document/8461974

Xu, H., Li, K., Wang, Y., Wang, J., Kang, S., Chen, X., Povey, D. & Khudanpur, S. (2018), Neural network language modeling with letter-based features and importance sampling, in '2018 IEEE international conference on acoustics, speech and signal processing (ICASSP)', IEEE, pp. 6109–6113. URL: https://ieeexplore.ieee.org/document/8461704

Yang, X., Li, J. & Zhou, X. (2018), 'A novel pyramidal-fsmn architecture with lattice-free mmi for speech recognition', arXiv preprint arXiv:1810.11352. URL: http://arxiv.org/pdf/1810.11352.pdf
