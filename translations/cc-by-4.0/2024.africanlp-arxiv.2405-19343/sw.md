> Machine translation (sw) of "Luganda Speech Intent Recognition for IoT Applications" by John Trevor Kasule, Elvis Mugume, Sudi Murindanyi, Andrew Katumba, https://arxiv.org/abs/2405.19343, licensed Creative Commons Attribution 4.0 International (https://creativecommons.org/licenses/by/4.0/). Translation by Ernst van Gassen (Arktos AI Lab), made with open models (fix-deepseek-v4-pro, glossary, madlad-7b, opus-mt, qwen3.6-27b); checked against the original by automated review, and sentences with errors were replaced by another open-model translation; not reviewed by a human; changes were made.

## UTAMBUZI WA NIA YA HOTUBA YA KILUGANDA KWA MATUMIZI YA IOT

John Trevor Kasule, Elvis Mugume, Sudi Murindanyi, Andrew Katumba

**Taasisi**  
John Trevor Kasule & Elvis Mugume  
Department of Electrical and Computer Engineering  
Makerere University  
Kampala, Uganda  
  
Sudi Murindanyi  
Department of Computer Science,  
Makerere University  
Kampala, Uganda  
  
Andrew Katumba∗  
Department of Electrical and Computer Engineering  
Makerere University  
Kampala, Uganda  


## MUHTASARI

Ujio wa teknolojia ya Internet of Things (IoT) umezua shauku kubwa kuhusu nyumba za kisasa zinazodhibitiwa kwa sauti. Wakati mifumo mingi ya nyumbani inayodhibitiwa na sauti imeundwa kuelewa na kusaidia lugha zinazozungumzwa sana kama vile Kiingereza, wasemaji wa lugha zenye rasilimali chache kama vile Luganda wanaweza kuhitaji msaada zaidi. Mradi huu wa utafiti ulilenga kuendeleza mfumo wa uainishaji wa dhamira ya usemi wa Luganda kwa ajili ya matumizi ya IoT ili kuunganisha lugha za mitaa katika mazingira ya nyumbani. Mradi huu hutumia vipengele vya vifaa kama vile Raspberry Pi, Wio Terminal, na nodi za ESP32 kama mikrodhibiti. Raspberry Pi huchakata amri za sauti za Luganda, Wio Terminal ni kifaa cha kuonyesha, na nodi za ESP32 hudhibiti vifaa vya IoT. Lengo kuu la kazi hii lilikuwa kuwezesha udhibiti wa sauti kwa kutumia Luganda, jambo ambalo lilifanikishwa kupitia modeli ya uchakataji wa lugha asilia (NLP) iliyotumwa kwenye Raspberry Pi. Mfano wa NLP ulitumia Mel Frequency Cepstral Coefficients (MFCCs) kama vipengele vya sauti na usanifu wa Convolutional Neural Network (Conv2D) kwa ajili ya uainishaji wa nia ya usemi. Seti ya data ya amri za sauti za Kiganda ilikusanywa kwa madhumuni haya na hii imefanywa kuwa programu huria. Kazi hii inashughulikia changamoto za ujanibishaji na utofauti wa lugha katika programu za IoT kwa kujumuisha amri za sauti za Luganda, kuruhusu watumiaji kuwasiliana na vifaa vya nyumbani vya kisasa bila ujuzi wa Kiingereza, hasa katika mikoa ambapo lugha za mitaa zinatawala.

## 1 UTANGULIZI

Maendeleo ya haraka ya teknolojia yamepelekea kuenea kwa vifaa vya akili na Mtandao wa Vitu (IoT) katika nyanja mbalimbali. Nyumba zenye akili, hasa, zimepata umaarufu mkubwa, kwa kutoa urahisi, ufanisi, na kuboresha udhibiti wa vifaa na mifumo ya nyumbani (Dinushika et al., 2019). Mifumo ya nyumbani yenye akili inayodhibitiwa na sauti imeibuka kama njia rahisi na rahisi ya kuwasiliana na vifaa hivi kwa kutumia amri za sauti (McTear et al., 2016). Mifumo hii huitikia amri za sauti na lazima itoe dhamira ya mtumiaji kutoka kwa amri ili iwe na ufanisi, mchakato unaojulikana kama utambuzi wa dhamira. Nia ni jambo ambalo mtumiaji anataka kufanya, ambalo huenda likawa kama kuwasha taa, kupunguza sauti, au kuongeza mwendo wa feni. Kutambua nia, kazi ndogo ya kuelewa lugha iliyosemwa, inalenga kutoa lengo la mtumiaji katika amri ya sauti (Desot et al., 2019). Hata hivyo, mifumo mingi iliyopo ya nyumba mahiri inayodhibitiwa kwa sauti imeundwa hasa kusaidia lugha mashuhuri kama vile Kiingereza, na hivyo kuwaacha watumiaji wa lugha zenye rasilimali chache wakiwa katika hali duni. Katika nchi kama Uganda, ambako Kiingereza hakizungumzwi sana, mifumo iliyopo hushindwa kutosheleza mahitaji na mapendezi ya wakazi wa eneo hilo (Babirye et al., 2022), (Murindanyi et al., 2023). Kazi hii inashughulikia kizuizi hiki cha lugha kwa kuendeleza mfumo wa uainishaji wa nia ya usemi kwa Luganda, lugha maarufu ya Bantu na lugha ya mama ya kundi kubwa la kikabila la Uganda, Baganda (Kobusingye et al., 2023). Aidha, inatumia nguvu ya akili bandia na mbinu za kujifunza kwa mashine ili kuwawezesha watumiaji wa Uganda kuwasiliana na vifaa vya nyumbani kwa kutumia lugha ya ndani, kuboresha uzoefu wa mtumiaji na upatikanaji. Tunatambua umuhimu wa ukusanyaji wa data, usindikaji wa awali, na maendeleo ya modeli ili kufikia uainishaji sahihi na wa kuaminika wa nia ya sauti. Kwa kukusanya kiasi kikubwa cha data kutoka kwa washiriki mbalimbali na kutumia mbinu kama vile matumizi ya mitandao ya neva ya kusokota (CNNs), kazi hii inalenga kuunda modeli imara na bora yenye uwezo wa kuainisha kwa usahihi amri za kusemwa zinazohusiana na vifaa na kazi mbalimbali za nyumba mahiri. Kazi hiyo inachunguza mbinu za upunguzaji ukubwa wa modeli kwa njia ya quantization baada ya mafunzo ili kuchagua ukubwa unaofaa wa modeli kwa ajili ya usambazaji kwenye vifaa vya ukingoni. Zaidi ya hayo, kazi hiyo inapanua wigo wake kujumuisha uunganishaji wa vifaa vya IoT, na kuruhusu nia za usemi zilizoainishwa zitafsiriwe kuwa amri tekelezi zinazodhibiti vifaa mahiri vinavyohusika. Ujumuishaji huu unahusisha kutumia itifaki ya MQTT (Message Queuing Telemetry Transport), ambayo inaruhusu mawasiliano yasiyo na shida kati ya Raspberry Pi na vifaa vingine vya IoT, kama vile terminal ya Wio na bodi za ESP32. Kwa kuwawezesha watumiaji kuingiliana na vifaa vyao mahiri katika lugha yao ya asili, kazi hii inalenga kuboresha ufikiaji, urahisi wa matumizi, na kuridhika kwa jumla kwa mtumiaji katika uendeshaji otomatiki wa nyumba mahiri.

Sehemu zilizobaki zimepangwa kama ifuatavyo: Sehemu ya Pili inajadili kazi zinazohusiana zilizowasilishwa katika nyenzo za kibinafsi, Sehemu ya Tatu inajadili michango ya makala, na Sehemu ya Nne inaelezea mbinu na mikabala iliyotumika. Sehemu ya tano inaonyesha matokeo na majadiliano, na sehemu ya sita inahitimisha makala na kupendekeza kazi ya baadaye.

## 2 KAZI ZINAZOHUSIANA

Sehemu hii inachunguza kutambua nia ya hotuba katika maombi ya IoT, kwa kuzingatia mbinu mbili muhimu: moja kwa moja hotuba-kwa-kusudi na hotuba-kwa-maandishi-kwa-kusudi. Njia ya moja kwa moja, iliyoangaziwa na kazi ya Buddhika et al. (Buddhika et al., 2018), hutumia Mel-Frequency Cepstral Coefficients (MFCCs) na Mel spectrograms ili kuainisha kwa usahihi nia ya hotuba katika Kisinhala kwa kutumia mtandao wa neva, ikionyesha umuhimu wa uhandisi wa sifa za sauti. Utafiti wa ziada wa Yang et al. (Yang et al., 2020) unaonyesha kwamba CNN hufanya vizuri katika uainishaji wa amri za usemi, zikishinda modeli za jadi za mtandao wa neva kwa kuchakata amri mbalimbali za usemi kwa ufanisi. Vinginevyo, mbinu ya usemi-kwa-maandishi-kwa-nia, kama ilivyoboreshwa na modeli nyingi zilizofunzwa awali za Utambuzi wa Kiotomatiki wa Usemi (ASR) zilizowasilishwa katika makala tofauti, kwa mfano, kazi iliyofanywa na Mohamed & Thayasivam (Mohamed & Thayasivam, 2022), hunakili usemi-kwa-maandishi kabla ya utoaji wa nia, ikishughulikia changamoto ya usambazaji wa makosa kutoka ASR hadi Uelewa wa Lugha Asilia (NLU). Mbinu hii inaongeza utambuzi katika mazingira yenye rasilimali chache, ikionyesha maendeleo katika teknolojia ya utambuzi wa nia ya hotuba yanayokidhi matumizi mbalimbali ya IoT. Mbinu ya mwanzo-hadi-mwisho, iliyopendekezwa na Lugosch et al. (Lugosch et al., 2019), inalenga ramani ya moja kwa moja ya hotuba-kwa-nia, ikihitaji data nyingi maalum za eneo lakini ikitoa suluhisho lililounganishwa linaloepuka makosa ya ASR. Chaguo kati ya mbinu hizi linategemea matumizi maalum na rasilimali zinazopatikana.

Rasilimali muhimu kadhaa zimeibuka katika mazingira ya seti za data za kuelewa lugha ya kusema (SLU), kila moja ikichangia katika maendeleo na tathmini ya mifumo ya SLU. Miongoni mwa haya ni Mfumo wa Habari wa Usafiri wa Ndege (ATIS) Hemphill et al. (1990), seti ya data ya sauti ikiwa na nia 17 zinazohusiana na mipango ya usafiri wa ndege. Seti ya Data ya Snips SLU ni raslimali nyingine inayopatikana hadharani inayojumuisha lugha za Kiingereza na Kifaransa ikiwa na takriban nia 7 pekee. Katika miaka ya hivi karibuni, juhudi zimefanywa ili kuratibu seti za data pana zaidi kwa ajili ya kazi za mwisho hadi mwisho za SLU, kama vile seti za data za Fluent Speech Commands (FSC) Lugosch et al. (2019) zenye nia 31, A Spoken Language Understanding Resource Package (SLURP) Bastianelli et al. (2020) zenye takriban vikoa 18, na Spoken Task Oriented Semantic Parsing (STOP) Tomasello et al. (2022). Makundi haya ya data yamechangia kwa kiasi kikubwa katika maendeleo ya teknolojia ya SLU, hasa katika uwanja wa msaidizi binafsi.

Kazi pia imefanywa katika uwanja wa kutambua Nia ya Hotuba kwa nyumba za akili. Katika M.K.M et al. (2018), M.K.M et al. kuanzisha smart nyumbani automatisering prototype kwamba hutumia lugha ya asili usindikaji na mashine kujifunza, kuruhusu sauti-kudhibitiwa kifaa uendeshaji, ikiwa ni pamoja na taa, milango, na mashabiki, kupitia kuingiliana humanoid kuu usindikaji kitengo. Kumar et al. Kumar et al. (2019) wanawasilisha mfumo wa Smart Home Automation unaotumia Natural Language Processing (NLP) na suluhisho la wingu la IoT kwa udhibiti wa mbali na salama wa nyumbani. Miundombinu hii hutumia itifaki za mawasiliano ili kuunganisha sauti ya mtumiaji au amri za sauti zinazotumwa kwa vifaa mbalimbali. Makala hii inatoa mfano wa kuigwa unaoonyesha vifaa na sensorer zinazodhibitiwa na sauti, ikitoa njia ya ufanisi na salama ya kudhibiti nyumba mahiri kupitia NLP na suluhisho za wingu za IoT. Katika Reshamwala et al. (2021), Reshamwala et al. inapendekeza mfumo wa Uendeshaji Kiotomatiki wa Nyumbani unaotegemea IoT unaotumia vifaa 2 vya maunzi, vitambuzi, na programu kama Google Firebase kwa udhibiti kamili wa nyumba mahiri. Mfumo huu unaruhusu udhibiti wa mbali wa vifaa kupitia programu ya simu kutoka popote duniani na inajumuisha amri za sauti kupitia mfumo wa Google Voice Assistant.

## 3 CHANGIYO ZA KAZI HII

Kazi yetu inashughulikia pengo katika uainishaji wa nia ya Luganda kwa kudhibiti kifaa cha IoT, ikiwa ni pamoja na ukosefu wa dataset ya amri ya sauti ya Luganda na mfano wa uainishaji wa awali. Tunaunda programu ya IoT inayotambua kwa usahihi amri za sauti za Luganda ikizingatia maeneo ambapo Luganda inazungumzwa sana. Tofauti na makala zilizopo ambazo mara nyingi huzingatia suluhisho za IoT zilizotegemea wingu, mbinu yetu imejanibishwa, ikisambaza modeli za NLP kwenye nodi za Raspberry Pi na Wio Terminal kwa ajili ya uendeshaji bora wa nyumba mahiri, hata katika maeneo yenye muunganisho mdogo wa intaneti. Zaidi ya hayo, kazi yetu inatoa utekelezaji kamili wa IoT, ikifunika muundo wa mfano, usambazaji, na muunganisho na vifaa vya IoT, ikishughulikia mapengo katika fasihi ya awali. Tumeandaa seti ya data ya amri za sauti za Luganda yenye nia 20 tofauti, na seti hii ya data imefichuliwa chanzo wazi na inaweza kupatikana kwenye DOI hii. Muunganisho wetu wa teknolojia za NLP na IoT kwenye nodi za Raspberry Pi na ESP32 unatoa njia ya kueleweka ya kudhibiti vifaa kwa kutumia amri za lugha ya ndani. Wakati wa kutoa utendaji wa hali ya juu katika kazi za uelewa wa lugha inayozungumzwa, mbinu ya usemi-hadi-maandishi-hadi-nia hutumia modeli za Utambuzi wa Usemi wa Kiotomatiki (ASR) ambazo huhitaji rasilimali kubwa za kikompyuta licha ya kuwa zinapatikana kwa urahisi. Mahitaji haya yanaweza kuleta changamoto kubwa wakati wa kutumia modeli kama hizo kwenye vifaa vya rasilimali zilizozuiliwa kama Raspberry Pi na Wio Terminal. Kikwazo hiki kinangazia hitaji la njia maalum inayozingatia vikwazo vya kompyuta vya vifaa na mahitaji maalum ya eneo la lugha ya Luganda. Zaidi ya hayo, utendaji wa modeli hizi za ASR huenda usiwe bora kwa matumizi ndani ya kikoa cha nia ya usemi cha Luganda, hasa katika muktadha wa uendeshaji otomatiki wa nyumba mahiri. Kwa hivyo, tukichochewa na kazi za awali, tulijikita katika mbinu ya usemi-kwa-nia, kwa kutumia MFCCs kama vipengele vya sauti na CNNs ili kuboresha utendaji wa modeli katika mazingira ya wakati halisi ya IoT. Mbinu za uongezaji huboresha uthabiti wa modeli, na mbinu za quantization ya modeli huboresha matumizi ya kumbukumbu kwa ajili ya usambazaji wenye mafanikio kwenye vifaa vya pembeni, sanjari na malengo ya kazi yetu.

## 4 MBINU

## 4.1 UKUSANYAJI WA DATA

Mchakato wa kukusanya data kwa ajili ya mradi huu wa utafiti ulihusisha hatua kuu mbili. Kwanza, orodha ya maneno kwa kila nia ilikusanywa. Kisha, seti ya data ilikusanywa kwa njia ya crowd-sourcing, ambayo ilihusisha kuajiri watu wengi ili kurekodi matamshi. Nia zilitambuliwa kwenye nafasi 2: kitendo, kifaa. Vifaa vya nyumbani vya kisasa na nia zao zinazohusiana zilizozingatiwa wakati wa ukusanyaji wa seti ya data zimo katika Jedwali 1.

Kila moja ya nia 20 zinaweza kuwa na unukuzi nyingi ili kuzingatia tofauti katika usemi wa lugha asilia. Kwa mfano, dhamira ya "lights on" katika Luganda inaweza kujumuisha unukuzi kama vile "saako ettaala," "ntelaako ettaala," "ettaala gyitekeeko," na zaidi. Takwimu zilikusanywa kwa kutumia simu za mkononi, kukamata rekodi za sauti katika miundo mbalimbali kama vile.wav,.aac, na.m4a. Mafaili yote ya sauti yaligeuzwa kuwa mfumo wa 16 KKHz .wav kwa ajili ya upatano kwa kutumia ffmpeg, chombo cha kutayarisha sauti. Jumla ya faili za sauti 10,200 zilikusanywa kutoka kwa washiriki 81 (wanaume 43 na wanawake 38, wenye umri wa miaka 20 hadi 25), zilizogawanywa katika seti tatu: 8,127 kwa mafunzo, 1,068 kwa kupima, na 1,005 kwa uthibitisho. Kipaumbele maalum kilitolewa kwa seti ya mtihani, kuhakikisha kwamba faili za sauti zilizotumiwa kwa seti hii zilirekodiwa kutoka kwa wasemaji 7 (4 wa kiume na 3 wa kike), na hakuna aliyeonekana katika seti ya mafunzo. Hii ilifanyika ili kuiga matukio halisi ya ulimwengu ambapo modeli inaweza kukabiliana na wasemaji wasioonekana wakati wa usambazaji, na hivyo kutathmini uthabiti wa modeli. Seti hii ya data imewekwa hadharani kwenye Havard Dataverse kwenye DOI hii kama Luganda Voice Commands Dataset.

Jedwali 1: Nia na Vitendo kwa Vifaa vya Uendeshaji Kiotomatiki wa Nyumbani

p04-01.png

## 4.2 UCHAKATAJI WA DATA

Usindikaji wa awali wa data ulihusisha uchakataji wa mawimbi ya sauti, ujalizaji data, na uchimbaji wa sifa, huku majaribio tofauti yakifanywa kwa Wio Terminal na Raspberry Pi. Mchakato wa kuongeza data uliendeshwa ili kupanua seti ya data ya mafunzo, ikitoa mabadiliko mapya na hali halisi ambazo mfano unaweza kujifunza kutoka. Kazi hii ilichukua ishara asili kama ingizo na kurudisha ishara asili pamoja na matoleo mawili yaliyoongezwa: moja yenye kelele nyeupe iliyoongezwa na nyingine yenye urekebishaji wa kasi ya sauti uliotumika. Vipengele vya MFCC baadaye vilichukuliwa kutoka kwa sauti ya awali. Majaribio yalihusisha uchimbaji wa sifa kutoka kwa data za sauti zilizoongezwa na zisizoongezwa. Kwa Wio Terminal, vipengele 10 vilitolewa ili kutathmini athari ya ukubwa wa kipengele, wakati kwa Raspberry Pi, seti mbili za vipengele zilitumika: 10 MFCCs na 13 MFCCs.

## 4.3 UKUZAJI WA MODELI

Utafiti huu ulitumia CNN kutengeneza modeli ya uainishaji wa dhamira ya hotuba ya Luganda kwa kutumia vipengele vya MFCC vilivyotolewa. Usanifu wa modeli, vigezo vya juu, na mchakato wa mafunzo uliboreshwa ili kuongeza usahihi wa uthibitisho kwa kutumia kirejeshi cha EarlyCallback chenye uvumilivu wa 20. Usanifu wa modeli ulikuwa kama ulivyoonyeshwa katika kielelezo cha 1.

Aina mbili za usanifu wa modeli za CNN zilitumika. Usanifu wa kwanza ulijumuisha tabaka nyingi za Conv2D zikifuatiwa na tabaka za BatchNormalization na Max-Pooling. Ilijumuisha Global Max Pooling, dropout, na tabaka mnene. Kazi ya kuamilisha ya softmax ilitumika katika safu ya uainishaji, ikibadilisha matokeo ya safu mnene iliyotangulia kuwa usambazaji wa uwezekano juu ya madarasa tofauti. Katika usanifu uliobadilishwa, safu ya Flattening ilichukua nafasi ya safu ya Global Max Pooling, kurekebisha matokeo katika vector ya 1-dimensional kabla ya kulishwa katika safu za baadaye. Miundo yote miwili ilifunzwa na kutathminiwa kwa kutumia seti husika za sifa za sauti. Uchaguzi wa modeli kwa Wio Terminal na Raspberry Pi ulitegemea majaribio yaliyoelezwa kwa kina katika sehemu ndogo inayofuata (4.4).

p04-02.png

Kielelezo 1: Usanifu wa Modeli

## 4.4 MAJARIBIO

Tulifanya majaribio ili kutambua usanifu bora wa modeli na mbinu za ujalizaji data kwa ajili ya uwekaji kwenye Wio Terminal na Raspberry Pi. Majaribio manne (A-D) yalifanyika kwa ajili ya Wio Terminal na nane (1-8) kwa ajili ya Raspberry Pi. Majaribio A na B kwa Wio Terminal na 1 na 2 kwa Raspberry Pi yalitathmini modeli zilizofundishwa kwa kutumia na bila kutumia ujalizaji data, zikitumia MFCC 10 na tabaka la Global Max Pooling. Majaribio C na D kwa Wio Terminal na 3 na 4 kwa Raspberry Pi yalirudia haya lakini yalitumia tabaka la Flattening badala ya Global Max Pooling. Majaribio ya 5 na 6 kwa Raspberry Pi yalichunguza matumizi ya MFCC 13, pamoja na bila ujalizaji data. Hatimaye, Majaribio ya 7 na 8 yalichunguzwa kwa kutumia tabaka la Flattening lenye MFCC 13, tena pamoja na na bila ujalizaji data. Modeli bora ilichaguliwa kwa ajili ya quantization kwa kila modi ya upelekaji.

## 4.5 USAFIRISHAJI WA MODELI

Modeli bora kutoka kwa mchakato wa quantization kwa ajili ya kupelekwa kwenye Wio Terminal na Raspberry Pi zilipelekwa kwenye vifaa husika.

## 4.5.1 UTEKELEZAJI KATIKA WIO TERMINAL

Modeli ilibadilishwa kuwa umbo la TensorFlow Lite kwa kutumia quantization ya int8 na kubadilishwa kuwa faili la .h kwa sketches za Arduino. Mikrofoni ya Wio Terminal ilirekodi sauti, na hesabu ya MFCC ilitumika kupata vipengele muhimu. Utabiri ulifanywa kwenye sifa hizo na matokeo yalionekana kwenye skrini. Hata hivyo, kwa sababu ya vikwazo vya usindikaji wa ubao, haukuweza kusaidia modeli na uwezo wa WiFi kwa pamoja, kwa hivyo tuligeukia Raspberry Pi ili kuendelea na malengo ya ujumuishaji wa IoT.

## 4.5.2 UTEKELEZAJI KWA RASPBERRY PI

Tulitekeleza modeli ya uainishaji wa dhamira kwenye Raspberry Pi kwa ajili ya makisio ya wakati halisi na ujumuishaji katika mfumo wa nyumba mahiri. Vipande vya sauti vilichukuliwa katika 16000KHz kwa kutumia reSpeaker 2-Mics Pi HAT, ikifuatiwa na uchimbaji wa vipengele kwa ajili ya uainishaji wa nia ya usemi. Baada ya uainishaji, amri zilisambazwa kwa vifaa vya IoT, na kuruhusu uendeshaji wa vifaa vilivyodhibitiwa kwa sauti kwa lugha ya Luganda.

## 4.6 UUNGANISHAJI WA IOT

Mfumo wa uainishaji wa nia ya usemi wa Luganda uliunganishwa na vifaa vya IoT katika mazingira ya nyumbani yenye teknolojia. Mchakato ulihusisha kuunganisha vifaa vingi kupitia muunganisho wa Wi-Fi uliotolewa na smartphone. Raspberry Pi ilikuwa kituo kuu cha kuchakata na kusambaza amri zilizotabiriwa kwa vifaa vinavyohusika vya IoT. Protokali ya MQTT ilitumika kwa usambazaji wa ujumbe wa ufanisi na wa kuaminika. Baada ya kukisia dhamira ya hotuba, Raspberry Pi ilituma amri inayolingana kwa vifaa vya IoT kwa kutumia itifaki ya MQTT. Ilichapisha amri kwenye mada inayoitwa rpi/broadcast, ambayo bodi za ESP32 na Wio Terminal ziliandikishwa. Raspberry Pi pia ilikadiria kiwango cha imani ambacho utabiri ulifanywa nacho. Ikiwa kiwango cha imani ni chini ya 75%, hutumia kitambulisho cha kipekee cha mteja kujitambulisha kwenye mtandao na hutumia mbinu za kurudia wito (callbacks) kupokea ujumbe wa MQTT. Baada ya kupokea amri, bodi husika hutafsiri ujumbe na kutekeleza amri kwenye skrini yake, kutoa maoni ya wakati halisi kwa mtumiaji. Kila bodi ya ESP32 hutumia kitambulisho cha kipekee cha mteja kujitambulisha kwenye mtandao na hutumia callbacks kupokea ujumbe wa MQTT. Baada ya kupokea amri, bodi husika hutafsiri ujumbe na hutekeleza hatua inayolingana kwenye kifaa cha IoT. Wakati wa onyesho la nyumba mahiri, tulitumia vifaa sahili ili kuonyesha vitu vyote ndani ya nyumba. Vifaa hivi ni pamoja na kengele: buzzer, mlango: servo motor, shabiki: dc motor, taa: solar bulbs, kamera: bluu LED, televisheni: njano LED na friji: nyekundu LED.

p05-01.png

Kielelezo 2: Wio Terminal maonyesho ya makisio

Tathmini ilifanywa ili kutathmini utendaji wa mfumo wa uainishaji wa dhamira ya hotuba ya Luganda. Mfumo ulifanya kazi vizuri katika mazingira yenye kelele ndogo, pamoja na utabiri sahihi wa modeli na viwango vya imani vilivyokuwa juu. Ilionyesha haki katika usahihi kati ya jinsia tofauti za wasemaji. Hata hivyo, ilikumbana na changamoto na wasemaji wasio na ufasaha kutokana na tofauti katika matamshi na lahaja.

## 5 MATOKEO

## 5.1 WIO TERMINAL

Mbinu hiyo ilihusisha kufunza modeli ili kuitumia kwenye Wio Terminal, ambayo ilihusisha majaribio 4 kama yalivyowasilishwa katika sehemu ya 4.4. Matokeo ya awamu hii ya mafunzo yameonyeshwa katika Jedwali la 2, ambalo linaonyesha matokeo ya Majaribio A hadi D. Jedwali la 3 linaonyesha matokeo yaliyopatikana baada ya quantization ya modeli kwa ajili ya usambazaji kwenye Wio Terminal.

Jedwali 2: Matokeo ya Majaribio ya Utoaji wa Data na Maendeleo ya Modeli kwa Wio Terminal

p06-01.png

Jedwali 3: Matokeo ya quantization ya modeli: Wio Terminal

p06-02.png

Jaribio B, ambalo lilitumia uongezaji wenye MFCC 10 na muundo wa Global Max Pooling, lilifanikiwa kupata usahihi wa juu wa 87.08% na thamani ya hasara ya chini ya 0.5252. Matokeo haya yalionyesha kuwa usanidi huu ulishika na kueneza muundo wa data kwa ufanisi, na hivyo kufanya iwe inafaa kwa hali za ulimwengu halisi. Kwa hiyo, tulichagua modeli kutoka Jaribio B kwa ajili ya quantization, tukitarajia itadumisha usahihi wa juu huku ikipunguza ukubwa wa modeli na mahitaji ya kikokotoo. Majaribio ya quantization kwenye Wio Terminal yalionyesha uwiano mzuri kati ya ukubwa wa modeli na usahihi. Njia ya quantization ya int8 ilikuwa na ufanisi hasa, ikapunguza ukubwa wa modeli kwa 90.954% huku ikidumisha usahihi wa kutosha wa 84.55%. Njia hii iliruhusu usimamizi wa rasilimali kwa ufanisi, na hivyo kufanya iwe chaguo bora kwa uwekaji kwenye Wio Terminal.

## 5.2 RASPBERRY PI

Matokeo ya mafunzo ya modeli ya Raspberry Pi, yanayojumuisha Majaribio 1 hadi 8, yamefupishwa kwenye Jedwali 4. Zaidi ya hayo, Jedwali 5 linaonyesha athari za mbinu mbalimbali za quantization kwenye ukubwa wa modeli na usahihi.

Matokeo yanaonyesha kwamba modeli zilizo na Global Max Pooling zimekuwa zikifanya vizuri zaidi kuliko zile zilizo na safu za Flattening, huku Jaribio 2 likifikia usahihi wa 87.08% ikilinganishwa na 80.43% ya Jaribio 4 kwa idadi sawa ya vipengele. Ujalizaji data pia uliboresha usahihi kwa uthabiti. Kwa mfano, Jaribio 2 lenye ongezeko la data lilifikia usahihi wa 87.08%, huku Jaribio 1 lisilo na ongezeko likifikia 84.64% kwenye seti ile ile ya sifa. Pia imebainika kuwa modeli zenye MFCC 13 kwa ujumla zilifanya vizuri zaidi kuliko zile zenye 10. Jaribio 6, lenye MFCC 13 na kuongeza data, lilipata alama za 87.36%, huku Jaribio 2, lenye MFCC 10 na kuongeza data, likifikia 87.08%. Kwa hiyo, inaweza kuhitimishwa kuwa modeli zenye Global Max Pooling, ujalizaji data, na MFCC 13 hutoa usanidi bora kwa utendaji mzuri.

Ufahamu huu uliongoza mbinu yetu ya kujaza sloti, ambapo safu ya Global Max Pooling na MFCC 13 pamoja na ujalizaji data zilitumika kuainisha utendaji wa modeli kulingana na sloti za vitendo na vitu. Modeli ilipata usahihi wa 94.29% kwa sloti ya Action na 91.85% kwa sloti ya Object, ikionyesha usahihi mkubwa katika kuainisha vitendo na vitu.

Jedwali 4: Matokeo ya Majaribio ya Utoaji wa Data na Uendelezaji wa Modeli: Raspberry Pi

p07-01.png

p07-02.png

Kielelezo 3: Matrix ya Mkanganyiko kwa Jaribio 6

Kwa hiyo, modeli kutoka Jaribio la 6 na modeli ya kujaza nafasi zilichaguliwa kwa uchambuzi zaidi. Kwa wakati halisi, ujazaji wa nafasi unaweza kuunda michanganyiko mipya ya dhamira, kama vile "lights decrease" kutoka kwa kitu na matokeo ya nafasi, "lights" na "decrease," mtawalia, ambayo huenda hayapo katika seti ya data asilia au hayajashughulikiwa katika ujumuishaji wa vifaa. Jaribio la 6, kwa upande mwingine, lilitumia mbinu ya matokeo moja, likifikia usahihi wa 87.36% na thamani ndogo ya hasara ya 0.6486. Iliruhusu ufuatiliaji mzuri wa viwango vya imani, ikihakikisha uthabiti na utegemevu katika matumizi ya wakati halisi, na ilizuia uundaji wa nia mpya wakati wa utekelezaji. Kwa kuzingatia utendaji wake imara na faida zake, Jaribio 6 lilichaguliwa kwa uchambuzi zaidi katika muktadha wa quantization ya modeli, na matokeo yanaonyeshwa kwenye Jedwali 5. Mbinu ya msingi ya quantization ilipunguza ukubwa wa modeli hadi 183.859 KB, ikidumisha usahihi wa 87.36%. Mbinu ya Float16 ilipunguza zaidi ukubwa hadi 99.211 KB bila kupoteza usahihi. Mbinu ya uboreshaji wa ukubwa ilisababisha ukubwa mdogo zaidi wa modeli wa 58.805 KB, kupungua kwa 90.91%, na kuboresha kidogo usahihi hadi 87.73%. Kwa kuzingatia vikwazo vya rasilimali na kumbukumbu vya Raspberry Pi, modeli iliyoboreshwa ukubwa ilichaguliwa kwa usambazaji kutokana na uwiano wake wa kupunguza ukubwa na uboreshaji wa usahihi. Modeli hii iliwekwa kwa utabiri wa wakati halisi kwenye Raspberry Pi, kuhakikisha utabiri wa ufanisi na wa kuaminika kwa usahihi wa kutosha.

Jedwali 5: Matokeo ya Uboreshaji wa Modeli

p08-01.png

## HITIMISHO

Utafiti huu kwa kiasi kikubwa unaendeleza utambuzi wa nia ya usemi wa Luganda kwa matumizi ya IoT. Inaanzisha seti muhimu ya data ya amri za sauti za Luganda na hutumia MFCCs kwa uondoaji wa ufanisi wa vipengele. Miundo mbalimbali ya CNN na mbinu za ujalizaji data huongeza usahihi wa modeli. Zaidi ya hayo, modeli iliboreshwa kwa ajili ya kupelekwa kwenye vifaa vyenye rasilimali chache kupitia quantization, ikihakikisha usahihi wa juu na uaminifu kwa ujumuishaji usio na mshono na vifaa vya IoT. Hata hivyo, juhudi zetu zinazoendelea zimeelekezwa kwenye kutengeneza mfumo wa kutambua neno la kuamsha kifaa kwa wakati halisi. Ongezeko hili litaboresha mwingiliano wa watumiaji kwa kuwezesha amri za sauti bila kutumia mikono, na kufanya vifaa vya IoT viwe na ufikivu na urahisi wa matumizi zaidi. Kazi hii inachangia uzoefu wa IoT kwa watumiaji wa lugha ya Luganda, kuboresha uzoefu wa watumiaji na upatikanaji katika nyumba za kisasa. Inavunja vizuizi vya lugha, na kuwezesha IoT iliyounganishwa katika miktadha mbalimbali. Tumeifanya seti yetu ya data ya amri za sauti za Luganda kuwa chanzo wazi, jambo ambalo linaweza kusaidia kwa kiasi kikubwa katika kutengeneza teknolojia zinazofanana na kuhakikisha matokeo yanaweza kuzalishwa tena. Kazi ya baadaye inaweza kuchunguza msaada wa lugha nyingi na mbinu za juu za kujifunza mashine kwa uboreshaji zaidi. Tunapanga pia kuunganisha kazi yetu na mifumo iliyoimarika ya Uelewaji wa Lugha Inayozungumzwa yenye rasilimali chache, kama vile mfumo wa ESPNet, ili kuhakikisha kwamba utafiti wetu kuhusu Luganda haubaki kuwa juhudi ya pekee bali unakuwa sehemu ya mpango mpana, unaoendeshwa na jamii.

## SHUKRANI

Twatoa shukrani zetu za ndani kabisa kwa Maabara ya Marconi Research and Innovations katika Chuo Kikuu cha Makerere kwa ajili ya fedha zao nyingi na uandalizi wa nyenzo kwa ajili ya mradi wetu.

## Maelezo

∗ Kulingana na Mwandishi

1 https://mqtt.org/

2 https://www.seeedstudio.com/Wio-Terminal-p-4509.html

3 https://ffmpeg.org/

4 https://dataverse.harvard.edu/

5 https://marconilab.org/

## MAREJEO

Claire Babirye, Joyce Nakatumba-Nabende, Andrew Katumba, Ronald Ogwang, Jeremy Tusubira Francis, Jonathan Mukiibi, Medadi Ssentanda, Lilian D Wanzare, and Davis David. Building text and speech datasets for low resourced languages: A case of languages in east africa. In 3rd Workshop on African Natural Language Processing, 2022. URL https://openreview.net/forum?id=SO-U99z4U-q.

Emanuele Bastianelli, Andrea Vanzo, Pawel Swietojanski, and Verena Rieser. Slurp: A spoken language understanding resource package, 2020.

D. Buddhika, R. Liyadipita, S. Nadeeshan, H. Witharana, S. Javasena, and U. Thayasivam. Domain specific intent classification of sinhala speech data. In 2018 International Conference on Asian Language Processing (IALP), pp. 197–202, Nov. 2018. doi: 10.1109/IALP.2018.8629103.

T. Desot, F. Portet, and M. Vacher. Towards end-to-end spoken intent recognition in smart home. In 2019 International Conference on Speech Technology and Human-Computer Dialogue (SpeD), pp. 1–8, 2019. doi: 10.1109/SPED.2019.8906584.

T. Dinushika, L. Kavmini, P. Abeyawardhana, U. Thayasivam, and S. Jayasena. Speech command classification system for sinhala language based on automatic speech recognition. In 2019 International Conference on Asian Language Processing (IALP), pp. 205–210, 2019. doi: 10.1109/IALP48816.2019.9037648.

Charles T. Hemphill, John J. Godfrey, and George R. Doddington. The ATIS spoken language systems pilot corpus. In Speech and Natural Language: Proceedings of a Workshop Held at Hidden Valley, Pennsylvania, June 24-27,1990, 1990. URL https://aclanthology.org/H90-1021.

Belinda Marion Kobusingye, Ankunda Dorothy, Joyce Nakatumba-Nabende, and Ggaliwango Marvin. Explainable machine translation for intelligent e-learning of social studies. In 2023 7th International Conference on Trends in Electronics and Informatics (ICOEI), pp. 1066–1072, 2023. doi: 10.1109/ICOEI56765.2023.10125599.

S. Kumar, S. Benedict, and S. Ajith. Application of natural language processing and iotcloud in smart homes. In 2019 2nd International Conference on Intelligent Communication and Computational Techniques (ICCT), pp. 20–25, 2019. doi: 10.1109/ICCT46177.2019.8969066.

Loren Lugosch, Mirco Ravanelli, Patrick Ignoto, Vikrant Singh Tomar, and Yoshua Bengio. Speech model pre-training for end-to-end spoken language understanding, 2019. URL https://arxiv.org/abs/1904.03670.

Michael McTear, Zoraida Callejas, and David Griol. The conversational interface: Talking to smart devices. Springer International Publishing, January 2016. ISBN 9783319329659. doi: 10.1007/978-3-319-32967-3.

M.K.M, K.B. Mukesh Kumar, L. Sharma, M.Z. Sayeed Pasha, and K.H.D. An interactive voice controlled humanoid smart home prototype using concepts of natural language processing and machine learning. In 2018 3rd IEEE International Conference on Recent Trends in Electronics, Information & Communication Technology (RTEICT), pp. 1537–1546, 2018. doi: 10.1109/RTEICT42901.2018.9012359.

Isham Mohamed and Uthayasanker Thayasivam. Low resource multi-asr speech command recognition. In 2022 Moratuwa Engineering Research Conference (MERCon), pp. 1–6, 2022. doi: 10.1109/MERCon55799.2022.9906230.

Sudi Murindanyi, Brian Afedra Yiiki, Andrew Katumba, and Joyce Nakatumba-Nabende. Explainable machine learning models for swahili news classification. In Proceedings of the 2023 7th International Conference on Natural Language Processing and Information Retrieval, pp. 12–18, 2023.

T. Reshamwala, C. Shah, and S. Naik. Computerization in home: Change in way of life. In 2021 Second International Conference on Smart Technologies in Computing, Electrical and Electronics (ICSTCEE), pp. 1–6, 2021. doi: 10.1109/ICSTCEE54422.2021.9708568.

Paden Tomasello, Akshat Shrivastava, Daniel Lazar, Po-Chun Hsu, Duc Le, Adithya Sagar, Ali Elkahky, Jade Copet, Wei-Ning Hsu, Yossi Adi, Robin Algayres, Tu Ahn Nguyen, Emmanuel Dupoux, Luke Zettlemoyer, and Abdelrahman Mohamed. Stop: A dataset for spoken task oriented semantic parsing, 2022.

Xuebin Yang, Hongzhi Yu, and Lei Jia. Speech recognition of command words based on convolutional neural network. In 2020 International Conference on Computer Information and Big Data Applications (CIBDA), pp. 465–469, 2020. doi: 10.1109/CIBDA50819.2020.00110.
