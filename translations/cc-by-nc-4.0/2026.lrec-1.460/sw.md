> Machine translation (sw) of "SALAN: A Massive ASR Dataset for the Languages of Niger" by Mamadou K. Keita, Christopher M. Homan, Emily Prud’hommeaux, Abdoulaye Sako, Seydou Diallo, https://aclanthology.org/2026.lrec-1.460/, licensed Creative Commons Attribution-NonCommercial 4.0 International (https://creativecommons.org/licenses/by-nc/4.0/). Translation by Ernst van Gassen (Arktos AI Lab), made with open models (fix-deepseek-v4-pro, glossary, madlad-7b, opus-mt, rescue-deepseek-v4-pro, rescue-deepseek-v4-pro-bank); checked against the original by automated review, and sentences with errors were replaced by another open-model translation; not reviewed by a human; changes were made.

## SALAN: Seti Kubwa ya Data ya ASR kwa Lugha za Niger

Mamadou K. Keita, Christopher M. Homan, Emily Prud’hommeaux, Abdoulaye Sako, Seydou Diallo

**Taasisi**  
Mamadou K. Keita1, Christopher M. Homan1, Emily Prud’hommeaux2, Abdoulaye  
Sako3, Seydou Diallo4  
1Rochester Institute of Technology, 2Boston College, 3ESEO, 4DAUST

## Muhtasari

Tunawasilisha SALAN, seti kubwa ya data ya usemi inayoshughulikia lugha nane kuu za kiasili za Niger: Zarma, Hausa, Buduma, Gourmantchema, Tubu, Tamasheq, Fulfulde, na Kanuri. Seti ya mwisho ya data inazidi saa 2,000 za sauti, kwa kiasi kikubwa ikitokana na matangazo ya redio na rekodi za jamii. Tulinukuu sehemu za sauti kwa kutumia modeli ya MMS na kufanya uthibitishaji wa mikono kwa saa 110 katika Zarma na Hausa. Kisha tulitumia ujifunzaji amilifu kupanua ufafanuzi hadi saa 5 za ziada za sehemu za Zarma zenye kutokuwa na uhakika wa juu. Ili kutathmini manufaa ya SALAN kwa ASR, tulirekebisha vizuri Wav2vec2 XLS-R na Whisper kwenye vikundi vidogo vya Zarma na kufanya mafunzo ya awali ya ziada kwa data ya lugha nyingi isiyo na lebo. Modeli yetu bora ilifikia kiwango cha makosa ya maneno cha 25.3% na kiwango cha makosa ya herufi cha 6.2%. SALAN na modeli zilizofunzwa zitapatikana kwa umma kwa matumizi ya watafiti na wazungumzaji, zikiwa na uwezo wa kuathiri zaidi ya watu milioni 20 nchini Niger na nchi jirani.

## 1. Utangulizi

Licha ya maendeleo ya hivi karibuni katika utambuzi wa usemi kiotomatiki (ASR), lugha nyingi za Afrika bado hazihudumiwi vya kutosha kwa sehemu kutokana na upatikanaji mdogo wa seti za data za usemi zilizonukuliwa (Olatunji et al., 2023). Lugha za Niger si tofauti na tatizo hili. Zaidi ya watu milioni 20 huzungumza lugha kama vile Zarma, Hausa, au Fulfulde kila siku, lakini uhaba wa data zilizo na lebo unapunguza kasi ya maendeleo ya mifumo sahihi ya ASR kwa lugha hizi na nyingine za Niger. Matokeo yake, teknolojia za usemi zinazosaidia kile ambacho wazungumzaji wengi wa Kiingereza wanaweza kukichukulia kama kazi za msingi za simu janja ya kawaida, kama vile uwezo wa kuamuru ujumbe wa maandishi, hazipatikani kwa wazungumzaji wa lugha hizi.

Katika makala hii, tunawasilisha SALAN (linalotokana na neno la Kizarma la kusema), seti mpya ya data ya usemi ya lugha nyingi inayoshughulikia lugha nane zinazozungumzwa sana nchini Niger. SALAN ina zaidi ya saa 2,000 za sauti zilizoratibiwa, zilizokusanywa kutoka kwenye kumbukumbu za redio, rekodi za jamii, na vyanzo vingine vinavyopatikana kwa uhuru. Tunafanya uondoaji wa kelele, ugawaji, na unukuzi kwenye seti hii ya data ili kuhakikisha rasilimali ya vitendo kwa jamii. Tulithibitisha kwa mikono saa 110 za manukuu kwa Zarma na Hausa, tukitoa data za ubora wa juu zilizo na lebo kwa kazi za ASR.

Michango yetu mikuu ni:

1. Seti ya data kubwa ya kwanza kwa lugha za Niger: SALAN ina zaidi ya saa 2,000 za sauti kwa lugha nane tofauti za Niger, ikiwa na saa 110 za unukuzi zilizothibitishwa kwa mikono kwa Zarma na Hausa.

2. Mfumo wa unukuzi wa nusu-otomatiki + ujifunzaji amilifu: Tunatumia modeli ya MMS (Pratap et al., 2023) kwa utambuzi wa awali na kutumia uthibitisho wa binadamu kuboresha masaa 110 ya unukuzi wa Zarma na Hausa. Kisha tunatumia mkakati wa ujifunzaji amilifu kutambua na kufafanua saa 5 za ziada za sehemu zenye kutokuwa na uhakika wa juu.

3. Modeli ya kisasa kabisa ya ASR kwa Zarma: Tuliboresha Wav2vec2 XLS-R (Conneau et al., 2020) na Whisper (Radford et al., 2022) kwenye sehemu ndogo ya Zarma ya SALAN. Modeli yetu bora inafikia alama za Kiwango cha Makosa ya Maneno (WER) na Kiwango cha Makosa ya Herufi (CER) za 25.3% na 6.2%.

4. Majaribio ya kutumia data isiyo na lebo: Tunatumia data isiyo na lebo kuboresha utendaji wa ASR wa modeli ya wav2vec2 XLS-R.

5. Utoaji wa umma: Tunatoa ufikiaji wazi kwa seti yetu ya data na upangaji wake pamoja na miongozo maalum kwa matumizi ya kimaadili.

## 2. Kazi Zinazohusiana

Kuna mipango kadhaa inayoshughulikia ukosefu wa seti za data za usemi kwa lugha za Afrika. Jitihada moja ya mapema, Mradi wa ALFFA (African Languages in the Field: speech Fundamentals and Automation), ulikusanya makumi kadhaa ya masaa ya sauti zilizonukuliwa kwa uangalifu kwa ajili ya kufunza modeli za ASR kwa Kiswahili, Kiamhariki, na Wolof (Abate et al., 2005; Gelas et al., 2012; Gauthier et al., 2016). (Zanon Boito et al., 2022) walianzisha korasi mbili, ikiwemo moja inayolenga Tamasheq na nyingine inayozidi masaa 600 ya sauti zisizo na lebo katika Fulfulde, Hausa, Tamasheq, na Zarma. Kazi yao ilizingatia hasa Tamasheq lakini haikuhusisha lugha nyingine za Niger. Vivyo hivyo, (Diarra et al., 2022) waliwasilisha seti ya data ya Griot, ambayo ina zaidi ya masaa 31 ya usemi wa Kibambara. Mradi huu ni mojawapo ya rasilimali chache za ASR zinazopatikana kwa lugha za Manding. Sehemu ndogo ya seti hii ya data imetumika kufunza mifumo thabiti ya ASR kwa kutumia aina zote mbili za usanifu tunaochunguza hapa (Tapo et al., 2024). Mradi wa Common Voice wa Mozilla unakusanya kikamilifu data za usemi kwa lugha nyingi zisizowakilishwa vya kutosha kwa kutumia umati wa kompyuta (Ardila et al., 2020).

Adelani et al. (2021) walichunguza uundaji wa modeli ya lugha nyingi na ujifunzaji wa kujisimamia ili kuunda ASR kwa lugha 15 za Afrika, wakipata maboresho makubwa kuliko mbinu za jadi. Katika kazi ya Dossou na Emezue (2021), mifumo ya ASR ya mwisho-hadi-mwisho kwa Fon na Igbo ilitengenezwa, ikitoa maarifa kuhusu kushughulikia utata wa kilugha wa lugha za Afrika kama vile toni na viakritiki. Mohamud et al. (2021) walionyesha jinsi ujifunzaji wa kujisimamia unavyoweza kutumika kuunda ASR kwa lugha za Afrika zenye rasilimali chache kama Wolof, Ga, na Somali, hata wakati wa kutumia data ndogo kama saa moja ya data iliyonukuliwa. Seti za data za ASR kwa lugha za Jamhuri ya Kidemokrasia ya Kongo, zinazofanana na seti yetu ya data lakini kwa kiwango kidogo na lugha chache, zimetengenezwa na kutolewa (Kimanuka et al., 2024). Ingawa haishughulikii moja kwa moja lugha za Afrika, (Olatunji et al., 2023) walitengeneza AfriSpeech-200, seti ya data ya matamshi yenye lafudhi za Kiafrika inayolenga kazi za ASR za kikliniki na za kikoa cha jumla. Ufunikaji wake wa lafudhi na lahaja mbalimbali kote Afrika unaifanya iwe muhimu hasa kwa utafiti kati ya lugha.

## 3. Lugha za Niger

Seti yetu ya data inajumuisha data kutoka kwa lugha nane zifuatazo zinazozungumzwa nchini Niger, ambazo ni wanachama wa familia tatu tofauti za lugha. Ingawa kuna lugha nyingine kadhaa zinazozungumzwa nchini Niger – haswa Kifaransa na Kiarabu – tunazingatia hizi nane kama zinazowakilisha hasa lugha na tamaduni asilia za Niger.

Zarma (dje) inazungumzwa katika sehemu za Afrika Magharibi, hasa karibu na Mto Niger. Ina zaidi ya wazungumzaji milioni 6, na ni mojawapo ya lugha za msingi za Niamey—mji mkuu wa Niger (Eberhard et al., 2023). Zarma ni ya familia ya lugha za Kinilo-Sahara.

Tubu (dzg) (au Dazaga) hutumiwa hasa katika maeneo ya jangwa, ikijumuisha maeneo ya Chad na kaskazini mwa Niger. Ina takriban wazungumzaji milioni 1, mkusanyiko mkubwa zaidi ukiwa Chad na Niger (tou, 2022). Tubu iko chini ya tawi la Sahara la familia ya lugha za Kinilo-Sahara na ina vibadala kadhaa vya kikanda.

Kanuri (krt) imeenea karibu na Bonde la Ziwa Chad, ikijumuisha sehemu za Niger, Nigeria, Chad, na Cameroon. Ina zaidi ya wazungumzaji milioni 5, wakiwemo takriban 450,000 nchini Niger. Kama Tubu, Kanuri pia ni ya familia ya lugha ya Kinilo-Sahara.

Gourmantche (gux) (au Gourmanché) inazungumzwa mashariki mwa Burkina Faso na maeneo jirani ya Niger, Togo, na Benin. Ni lugha ya Kiniger-Kongo na ina zaidi ya wazungumzaji milioni 1.2 (Rédaction, 2019).

Buduma (bdm), wakati mwingine huitwa Yedina, inazungumzwa hasa kuzunguka Ziwa Chad. Ijapokuwa ina chini ya wazungumzaji 200,000, tunaijumuisha ili kupanua ufunikaji wa seti ya data kwa lugha zisizowakilishwa vya kutosha. Ni lugha ya familia ya Kiafro-Asiatiki.

Hausa (hau) ni mojawapo ya lugha zinazozungumzwa zaidi Afrika Magharibi na Kati, ikiwa na wastani wa wazungumzaji asilia milioni 50 na wazungumzaji wa lugha ya pili milioni 20 zaidi. Zaidi ya nusu ya wakazi wa Niger huzungumza Kihausa, na kuifanya kuwa lugha kuu ya maisha ya kila siku. Kwa kuwa ni sehemu ya familia ya lugha ya Kiafro-Asiatiki na kuenea kwake katika eneo hilo, imenufaika na umakini zaidi wa kiisimu ikilinganishwa na lugha nyingine zinazojadiliwa hapa.

Tamasheq (taq), wakati mwingine huandikwa Tamashek, ni lugha ya Kiberberi ya familia ya Kiafro-Asiatiki. Inatumiwa na watu wa Kituareg na ina takriban wazungumzaji milioni 1.2. Tamasheq inajulikana kwa hati yake ya Tifinagh, mfumo wa kale ambao umefufuliwa katika miaka ya hivi karibuni.

Fulfulde (fuh)—pia inajulikana kama Fula au Fulani—inazungumzwa katika mataifa kadhaa ya Afrika Magharibi na ina wastani wa wazungumzaji milioni 25. Lugha ya Niger-Congo, inaonesha namna mbalimbali za lahaja, ikionyesha kuenea kwa kijiografia kwa jamii zake.

## 4. Ukusanyaji wa Data

## 4.1. Vyanzo vya Data

Niger ina utamaduni tajiri wa simulizi, ambapo taarifa nyingi hupitishwa kwa maneno badala ya maandishi. Vituo vya redio vina jukumu kubwa katika kusambaza habari, na hivyo kuvifanya kuwa chanzo kikuu cha sauti nchini humo. Ili kujenga seti yetu ya data, tuliomba ruhusa ya kupata data za sauti kutoka kwa mashirika kadhaa makubwa ya redio na televisheni: RTN, Kalangou Studio, Tambara RTVT, na RTL-Niger. Walitupatia ufikiaji wa maudhui yao, ambayo hasa yanajumuisha podikasti za lugha za kienyeji na vipindi vya habari.

Tulifuata mbinu ya awamu nyingi kukusanya na kufikia rasilimali za sauti kihalali. Hapo awali, tuliwasiliana na mashirika kadhaa ya utangazaji kwa barua pepe na simu, tukielezea malengo, wigo, na mazingatio ya kimaadili ya mradi. Wakati wa mawasiliano haya, tulisisitiza kwamba data hizo zitatolewa kama rasilimali ya programu huria. Kila shirika lilitoa ruhusa, likiweka masharti kama vile mahitaji ya kutaja shukrani.

Baada ya kupata idhini, tulikusanya sauti zilizopo hadharani kutoka kwenye hazina zao husika. Pia tulipata seti ndogo za data kutoka kwa mashirika ya kijamii – yaliyokuwa na rekodi ambazo hazijahifadhiwa kwenye kumbukumbu katika lugha za kienyeji—hasa rekodi za kidini. Zaidi ya hayo, tuliwaahidi wachangiaji wote wa data ufikiaji wa zana na modeli zitakazofunzwa kwenye seti ya data ya SALAN.

Pamoja na matangazo ya redio, tulijumuisha sauti kutoka kwa vyanzo vingine vya umma. Baadhi ya lugha, kwa mfano, zilijumuisha usomaji kutoka kwa maandiko ya kidini yaliyo katika uwanja wa umma.

## 4.2. Usindikaji na Usafishaji wa Data

Faili nyingi za sauti zilikuwa na vipengele visivyotakikana—kama vile utangulizi wa muziki, kelele za chinichini, na mwitikio wa masafa usio thabiti. Baadhi ya matatizo haya yalitokana na kumbukumbu za zamani au kutoka kwa vifaa vyenye uwezo mdogo wa kurekodi. Ili kushughulikia matatizo haya, kwanza tulitambua utangulizi wa kawaida kwa kila matangazo—kwa kawaida sekunde 7 hadi 16 za kwanza—na kuziondoa. Kisha tulitumia taratibu za kuondoa kelele na uboreshaji kwa kutumia modeli ya Resemble Enhance. Hii ilisaidia kuondoa kelele za muda mfupi huku ikihifadhi uwazi wa sauti ya mzungumzaji.

Ifuatayo, tuligawanya sauti katika vipande vidogo. Tulipitisha mkakati wa pumziko la pumzi uliowasilishwa na (Shu et al., 2023) lakini tukafanya marekebisho madogo ili kukidhi miundo ya kifonetiki mahususi kwa lugha. Kwa mfano, katika lugha za toni kama Zarma na Hausa, urefu na nafasi ya mapumziko zinaweza kubeba taarifa inayoathiri tafsiri ya maana. Katika hali hizo, tulihifadhi mapumziko mepesi ili kulinda maudhui haya.

Tulihifadhi faili za sauti asilia, zisizobadilishwa na zisizogawanywa kama nyenzo ya ziada. Kumbuka kuwa hatukufanya utenganishaji wa wazungumzaji. Lengo letu lilikuwa kupunguza hatari ya makosa kutoka kwa uwekaji lebo otomatiki wa wazungumzaji, na tulitaka kuepuka kuingiza upendeleo unaowezekana katika seti ya data.

## 4.3. Unukuzi na Upangaji

Tulipitisha mnyororo wa unukuzi nusu-otomatiki unaochanganya modeli ya MMS — ambayo inatoa angalau ufunikaji fulani wa lugha za Afrika 363 na lahaja zake ikiwa na wastani wa CER wa takriban 2.6% kwa jumla (ingawa si kwa lugha za Afrika hasa) — pamoja na ufafanuzi wa binadamu na ukaguzi wa upangaji. Mtiririko wetu wa kazi wa upangaji na unukuzi ulitumia mchanganyiko wa marekebisho ya kiotomatiki na ya binadamu ili kutoa unukuzi wa mwisho. Kielelezo 1 kinaonyesha muhtasari wa mnyororo huu. na mchakato wa kuwaajiri na kuwafunza wafafanuzi umefafanuliwa katika Sehemu ya 5.1.

Kwa kutumia modeli ya MMS, tulizalisha unukuzi otomatiki katika kiwango cha kauli kwa sauti iliyopatikana katika kila lugha. Kwa lugha zilizo na zaidi ya saa 50 za sauti inayopatikana, tulinukuu saa 100. Kwa lugha zilizo na chini ya saa 50 za sauti, tulinukuu saa zote zilizopatikana. Baada ya kupita kiotomatiki, wafafanuzi wetu kisha walikagua na kusahihisha matokeo ya MMS katika lugha zote. Hata hivyo, kutokana na upatikanaji mdogo wa wafafanuzi kwa lugha nyingine isipokuwa Zarma na Hausa, hadi sasa tumekamilisha uthibitishaji wa kibinadamu kwa lugha hizi mbili pekee. Unukuzi wa lugha nyingine sita kwa sasa umesalia katika hatua ya matokeo ghafi ya MMS. Kwa unukuzi wote, tulitumia zana ya upatanishaji wa kulazimishwa ili kuunda upatanishi wa muda wa kiwango cha neno kati ya unukuzi na sehemu zake za sauti zinazolingana. Baada ya marekebisho ya kibinadamu, tunakadiria unukuzi wa Zarma na Hausa uliothibitishwa kwa mikono una takriban usahihi wa 83-94% katika kiwango cha neno. Hii inatokana na ukweli kwamba baadhi ya maneno hayana tahajia moja inayokubalika; kwa mfano katika Kizarma: "Kwara" na "Kwaara" zote zinakubalika. Kwa hivyo, tunaacha nafasi kwa maboresho.

Ingawa mbinu yetu inaharakisha mchakato wa unukuzi, pia inabeba hatari ya makosa ya unukuzi. Sehemu ya 9 inashughulikia athari za kutegemea unukuzi ghafi kwa baadhi ya lugha na inaelezea mipango yetu ya kujumuisha uthibitishaji zaidi wa kibinadamu katika matoleo ya baadaye ya seti ya data.

Baada ya kusafisha na kusindika, seti nzima ya data inaenea katika lugha nane na ina jumla ya masaa 110 ya sauti zilizosahihishwa kwa mikono—masaa 50 kwa Kihausa, na 60 kwa Kizarma. Jedwali la 1 linaeleza kwa kina usambazaji wa sauti zilizosafishwa kwa kila lugha.

## 5. Ufafanuzi wa Data

## 5.1. Wafafanuzi

Kwa jumla, tuliajiri wafafanuzi 17 kwa mradi huu. Kila mfafanuzi alikuwa na umri kati ya miaka 19 na 28 na alikuwa na usuli fulani wa kiufundi, mara nyingi katika sayansi ya kompyuta au nyanja zinazohusiana. Hapa chini, tunaeleza kwa kina mchakato wao wa kuajiri, wasifu, miongozo ya ufafanuzi, na mipango ya fidia.

Tuliwasiliana na taasisi ya elimu ya ndani huko Niger (CODELOCCOL) ili kutafuta wafafanuzi watarajiwa. Barua pepe yetu ya kuajiri ilieleza malengo ya mradi, muda unaotarajiwa kujitolea, na mahitaji ya msingi ya ujuzi wa lugha. Mara tu tulipopokea uthibitisho wao, tuliwaalika watahiniwa waliochaguliwa kwenye kikao cha mwelekeo. Wakati wa kikao hiki, walipitia miongozo yetu ya unukuzi, walifanya kazi fupi za mazoezi, na kujifunza jinsi ya kutumia Google Sheets yetu, kiolesura tulichotumia kutekeleza ufafanuzi.

p04-01.png

Jedwali la 1: Takwimu za Data katika lugha zote. Hapa chini tunaonyesha jumla ya idadi ya saa za rekodi za sauti zinazopatikana kwa kila lugha (Jumla ya Saa) ikifuatiwa na idadi ya saa zilizonukuliwa kwa MMS (Saa Zilizonukuliwa). Kwa lugha mbili ambazo tumekamilisha upatanishi na unukuzi uliothibitishwa kwa mikono hadi sasa, tunaonyesha pia idadi ya saa halisi za usemi ambazo zimekaguliwa (Saa Zilizorekebishwa).

Wafafanuzi wote walikuwa na ujuzi imara wa kompyuta. Walikuwa ama watengenezaji programu au wanafunzi wa sayansi ya kompyuta. Ingawa wengi walikuwa na uzoefu mdogo wa isimu, walizungumza angalau moja ya lugha lengwa — Hausa na Zarma — kama lugha ya asili, jambo lililowawezesha kuelewa semantiki za msingi na tofauti za kifonetiki.

Tulimpa kila mfafanuzi fidia ndogo, tukikiri kwamba ilikuwa chini ya kiwango cha soko. Vilevile, tuliwapa ufikiaji wa mapema wa seti ya data ya mwisho, pamoja na kipaumbele cha kutumia modeli zozote za lugha au programu zilizotokana nazo.

## 5.2. Miongozo ya Ufafanuzi

Kwa sababu lugha nyingi zilizoshughulikiwa — isipokuwa Hausa na Fulfulde — hazina mfumo sanifu wa uandishi, tulitengeneza miongozo fupi na mahususi kwa kila lugha. Miongozo hii ilishughulikia:

Mikataba ya Tahajia: Tulipitisha tahajia za maneno ya kawaida na sauti za usemi. Kwa ajili hiyo, tunarejelea kamusi ya seti ya data ya Feriji (Keita et al., 2024) kama mwongozo mkuu wa maneno ya kawaida katika Kizarma.

Ufafanuzi wa Mwingiliano wa Sauti: Katika kesi ya sauti kutoka kwa wasemaji wengi wakiongea kwa wakati mmoja, tuliwaomba wazingatie kurekebisha unukuzi uliopatikana kutoka kwa mchakato wa kiotomatiki bila kujali msemaji.

Sehemu zenye Utata: Wakati mmoja wao alipokutana na usemi au sehemu ya sauti ambayo ilikuwa ngumu kufasiri, sehemu hiyo ilishirikishwa na wafafanuzi wengine kwa ajili ya kuondoa utata. Tuliunga mkono miongozo hii kwa mifano ya kielelezo ili wafafanuzi wawe na rejeleo kwa kesi zenye utata.

p04-02.png

Kielelezo 1: Muhtasari wa mtiririko wa kazi wa upatanishi na unukuzi.

## 6. Majaribio

## 6.1. Msingi wa MMS

Kabla ya kufanya majaribio yetu, tulitathmini utendakazi wa moja kwa moja wa modeli ya MMS kwenye unukuzi wetu uliothibitishwa kwa mikono. Tuliijaribu kwenye saa 10 za data ya Zarma na saa 10 za data ya Hausa ambazo zote zilikuwa zimekaguliwa na kusahihishwa na binadamu. Kwa Zarma, MMS ilipata WER ya 43.8% na CER ya 29.6%. Kwa Kihausa, modeli ilifikia WER ya 35.3% na CER ya 22.7%.

Matokeo haya yanapendekeza kwamba ingawa MMS inatoa hatua nzuri ya kuanzia kwa unukuzi wa awali wa kiotomatiki, usahihi wake bado ni duni kwa matumizi sahihi katika lugha hizi. Viwango vya juu vya makosa vinahalalisha uamuzi wetu wa kuunda modeli za ASR zilizoboreshwa kwa lugha hizi za Niger.

Zaidi ya hayo, tulichagua kimakusudi kutoboresha MMS yenyewe katika majaribio yetu, kwani hii ingeleta uwezekano wa upendeleo.

## 6.2. Mafunzo

Ili kutathmini manufaa ya vitendo ya SALAN kwa ajili ya uundaji wa modeli za ASR, tulifanya majaribio kwa kutumia Kizarma, mojawapo ya lugha mbili ambazo tuna unukuzi zilizothibitishwa kwa mikono. Kutoka kwa saa 60 za data ya Kizarma iliyothibitishwa kwa mikono, tulichagua kikundi kidogo cha saa 10 kwa majaribio yetu ya mafunzo na tukaweka saa 2 kwa uthibitishaji. Kama inavyoonyeshwa katika Sehemu ya 5, modeli ya msingi ya MMS ilifikia 43.8% WER na 29.6% CER kwenye data yetu ya Kizarma iliyothibitishwa, ikithibitisha hitaji la modeli zilizoboreshwa. Tulifanya usanidi wa majaribio matatu: (1) Kwa kutumia wav2vec2 XLS-R na Whisper, tunafanya uboreshaji wa moja kwa moja kwenye saa 10 za data ya Kizarma iliyowekwa lebo kwa mikono, kama inavyofanyika kwa kawaida kwa ASR yenye rasilimali chache. (2) Ndani ya mfumo wa wav2vec2 XLS-R pekee, tunafanya mafunzo ya awali yanayoendelea kwa kutumia sauti zisizo na lebo kutoka lugha sita kati ya saba zilizokosa unukuzi uliothibitishwa kwa mikono: Tubu, Kanuri, Gourmantche, Buduma, Tamasheq, Fulfulde. Kisha tunaboresha modeli hiyo mpya iliyofunzwa awali kwa seti ndogo ya saa 10 ya data ya Zarma iliyothibitishwa kwa mikono. (3) Tunachunguza mkakati wa ujifunzaji amilifu ili kuongeza ufanisi wa ufafanuzi.

p05-01.png

Jedwali la 2: Mipangilio na matokeo ya majaribio yote. Majaribio ya "Msingi" ni yale yanayotumia uboreshaji wa moja kwa moja pekee, kwa kutumia saa 10 za data ya Zarma yenye lebo. Majaribio ya "+ Bila Lebo" yanaongeza saa 60 za data isiyo na lebo kutoka Tubu, Kanuri, Gourmantche, Buduma, Tamasheq, na Fulfulde wakati wa awamu ya awali ya mafunzo ya awali yanayoendelea, ikifuatiwa na uboreshaji kwa saa 10 za data ya Zarma yenye lebo. Jaribio la "+Ujifunzaji Amilifu" linatumia saa 450 za sauti ya Zarma isiyo na lebo ambapo tulichagua sehemu zenye kutokuwa na uhakika wa juu kwa ufafanuzi uliolengwa, tukipanua seti ya mafunzo hadi saa 15.

Majaribio ya uboreshaji wa moja kwa moja yalifanywa kwenye GPU ya A100 yenye kumbukumbu ya 80GB, na majaribio ya mafunzo ya awali yalifanywa kwa mpangilio sawa. Tulichagua modeli za Whisper-medium na Wav2vec2-XLS-R-53 kwa majaribio yetu. Tulitumia uboreshaji wa moja kwa moja kwenye Whisper kwa sababu ilikuwa imefunzwa awali kwenye lugha kadhaa za Afrika na tayari inaonyesha usahihi mzuri, hasa kwa Kihausa. Tulitumia mbinu zote mbili—uboreshaji wa moja kwa moja na mafunzo ya awali yakifuatiwa na uboreshaji—kwa usanifu wa Wav2vec-XLS-R.

Katika usanidi wa tatu tulichunguza mkakati wa ujifunzaji amilifu ili kuongeza thamani ya bajeti yetu ndogo ya ufafanuzi. Kwanza tuliboresha Wav2vec-XLS-R kwenye kikundi kidogo cha awali cha saa 10 cha Zarma. Kisha tukapima saa 450 zilizobaki za sauti ya Zarma isiyo na lebo kwa modeli hii na kuchagua sehemu 1,000 zenye upotevu wa juu zaidi wa CTC katika kiwango cha fremu (≈ saa 5) kwa ufafanuzi upya wa binadamu. Baada ya marekebisho, seti iliyopanuliwa ya saa 15 ilitumika kwa awamu ya pili ya uboreshaji. Jedwali 2 linaonyesha hali hii ya "+ Ujifunzaji Amilifu".

## 7. Matokeo na Mjadala

Jedwali 2 linawasilisha matokeo ya usanidi tatu wa mafunzo. Kama ilivyotajwa katika Sehemu ya 5, modeli ya msingi ya MMS ilifikia WER ya 43.8% na CER ya 29.6% kwenye data yetu ya Zarma iliyothibitishwa kwa mikono. Matokeo ya Msingi katika jedwali yanaonyesha majaribio mawili ya uboreshaji wa moja kwa moja, ambapo ni saa 10 tu za data ya Zarma iliyothibitishwa kwa mikono zinatumika. Usanifu wote wawili unashinda msingi wa MMS, huku Whisper ikifikia WER ya 27.4% na CER ya 7.2%, na Wav2vec2 ikitoa WER ya 32.6% na CER ya 11.3%. Matokeo haya yanawakilisha maboresho ya WER ya ≈ 37% na 26% juu ya MMS kwa Whisper na Wav2vec2 mtawalia.

Ingizo la "+Bila Lebo" linajumuisha saa 60 za data bila lebo kutoka lugha nyingine wakati wa hatua ya awali ya mafunzo ya awali yanayoendelea. Tunaona kwamba mafunzo ya awali yanayoendelea kwa kutumia data zisizo na lebo kutoka lugha nyingine yaliboresha zaidi utendaji, yakipunguza WER kutoka 32.6% hadi 30.7% na CER kutoka 11.3% hadi 8.4%. Ingawa si makubwa sana, hii inaonyesha kwamba seti yetu kubwa isiyo na lebo inaweza kuimarisha utendaji wa uboreshaji hata kwa seti ndogo ya data yenye lebo kwa lugha maalum.

Licha ya majaribio haya kutumia seti ndogo ya data yenye lebo na epoki chache za mafunzo, matokeo yaliyopatikana yanawakilisha kigezo cha Zarma. Utendaji unaweza kuimarishwa zaidi kwa kuongeza ukubwa wa data zoezi, kurekebisha idadi ya epoki za mafunzo, na kutekeleza mikakati ya mafunzo iliyoboreshwa zaidi.

Jaribio letu la ujifunzaji amilifu lilipata matokeo bora zaidi, likipunguza WER kutoka 30.7% hadi 25.3% na CER kutoka 8.4% hadi 6.2% ikilinganishwa na msingi wa mafunzo ya awali yanayoendelea. Hii inawakilisha punguzo la 42% la WER kutoka kiwango cha awali cha MMS (43.8% hadi 25.3%) na punguzo la 79% la CER (29.6% hadi 6.2%). Matokeo haya yanaonyesha kuwa ufafanuzi uliolengwa wa sampuli zenye kutokuwa na uhakika wa juu unatoa faida kubwa kuliko upanuzi sawa wa seti iliyo na lebo.

Maboresho haya yanathibitisha umuhimu wa seti yetu kubwa isiyo na lebo katika kuboresha utendaji wa uboreshaji kwa kutumia seti ndogo ya data iliyo na lebo kwa lugha maalum.

## 8. Hitimisho na Kazi ya Baadaye

Katika makala hii, tuliwasilisha SALAN, seti kubwa ya data ya usemi inayozingatia lugha nane kuu za asili za Niger. Tuliunganisha mfumo wa unukuzi nusu-otomatiki na uthibitishaji wa sehemu wa binadamu, kuwezesha ukusanyaji bora wa data chini ya vikwazo vya rasilimali. Majaribio yetu yanaangazia jinsi data isiyo na lebo inavyoweza kuboresha zaidi utendaji wa ASR katika mazingira yenye rasilimali chache, hata kwa seti ndogo yenye lebo.

Niger ni nchi ya lugha nyingi ambapo lugha za kienyeji zina jukumu muhimu katika mawasiliano ya kila siku (WorldAtlas, 2017). Kiwango chake cha kusoma na kuandika kinasalia miongoni mwa vya chini zaidi duniani, huku takriban 68.9% ya vijana wakishindwa kusoma au kuandika. Kwa kuzingatia hali hizi, SALAN ina uwezo wa kunufaisha zaidi ya watu milioni 20 kote Niger kwa kufanya teknolojia zinazoendeshwa na usemi zipatikane katika lugha zao za asili. Kwa mfano, seti ya data inaweza kutumika kutengeneza mifumo sahihi zaidi ya ASR, ambayo nayo inaweza kusaidia kufanya unukuzi kuwa wa kiotomatiki kwa watangazaji wa vyombo vya habari, kuongeza upatikanaji wa habari kwa juhudi ndogo, au kuwezesha violesura vya mtumiaji vinavyotumia sauti kwa jamii zenye uwezo mdogo wa kusoma na kuandika. Aidha, teknolojia za usemi zinaweza kutumika kusaidia elimu ya kusoma na kuandika na kuimarisha afua za kusoma na kuandika kwa watoto na watu wazima.

Njia moja dhahiri ya baadaye ya utafiti ni kupanua uthibitishaji na urekebishaji wa mikono kwa sehemu zisizo na lebo za seti ya data ya SALAN. Lengo letu la kwanza litakuwa kuthibitisha kwa mikono unukuzi kwa saa 10 za kila moja ya lugha 8. Kazi yetu hapa inaonyesha uwezo wa mkondo wetu wa utendakazi, hasa kupitia ushiriki wa wanafunzi ambao wana hamu ya kuchangia katika ukuzaji wa teknolojia mpya za AI. Kadiri usahihi wa modeli zetu za ASR unavyoboreka, ufanisi wa mkondo wetu wa utendakazi wa kuzalisha unukuzi uliothibitishwa kwa mikono utaongezeka. Twaona kwamba idadi ya lugha katika seti yetu ya data zina tofauti kubwa za lahaja. Katika kazi yetu ya baadaye, tutachunguza pia tofauti za lafudhi na lahaja, jambo ambalo linaweza kupunguza makosa kwa matumizi ya kienyeji. Tunatumaini pia kutekeleza utenganishaji wa wazungumzaji unaosimamiwa kwa kiasi. Hatimaye, tunakusudia kuchunguza mikakati ya urekebishaji wa kikoa, seti kubwa zaidi za mafunzo, na mafunzo yaliyorefushwa ili kuunda modeli za ASR za hali ya juu kwa lugha za Niger.

## 9. Mapungufu

Ingawa mradi huu una wigo mpana wa athari, tunakiri vikwazo kadhaa.

Sehemu ndogo tu ya data kwa lugha mbili pekee – Hausa na Zarma – ilinukuliwa na kusahihishwa kwa mikono. Tulitegemea matokeo ghafi ya MMS kwa lugha nyingine, ambayo kwa hakika yana makosa, hasa katika kiwango cha neno. Uwezo wetu mdogo wa ufafanuzi hufanya uthibitishaji kamili wa kibinadamu usiwezekane kwa wakati huu.

Tulikusanya sauti kutoka vyanzo na vipindi vya wakati tofauti, jambo lililosababisha tofauti katika mipangilio ya maikrofoni, mazingira ya akustika, na uwiano wa ishara kwa kelele. Ingawa tulifanya usafishaji na uimarishaji, baadhi ya kelele zinaweza kubaki.

Tuliamua kutotekeleza utambuzi wowote wa kiotomatiki wa mzungumzaji ili kuepuka makosa na upendeleo unaowezekana. Chaguo hili linapunguza matumizi ya seti ya data kwa kazi kama uchanganuzi mahususi wa mzungumzaji au utafiti wa usawa wa kijinsia.

## 10. Shukrani

Tunashukuru Idara ya Kompyuta ya Utafiti ya RIT (RIT, 2025) kwa kutoa rasilimali za kompyuta kwa mradi huu.

## Maelezo

1 https://www.ortn.ne/

2 https://www.studiokalangou.org/

3 https://www.youtube.com/@tambarartvt106

4 https://www.youtube.com/@GroupeLabariTv

5 https://www.resemble.ai/introducing-resemble-enhance/

6 https://huggingface.co/MahmoudAshraf/mms-300m-1130-forced-aligner

7 https://www.anp.ne/

## Marejeo

2022. Toubou people. Accessed: 2024-12-23.

Solomon Teferra Abate, Wolfgang Menzel, and Bairu Tafila. 2005. An amharic speech corpus for large vocabulary continuous speech recognition. In INTERSPEECH-2005.

David Ifeoluwa Adelani, Sandy Ritchie, You-Chi Cheng, Mingqing Chen, Rajiv Mathews, Daan van Esch, Bo Li, and Khe Chai Sim. 2021. Large vocabulary speech recognition for languages of africa: multilingual modeling and self-supervised learning.

Alexis Conneau, Alexei Baevski, Ronan Collobert, Abdelrahman Mohamed, and Michael Auli. 2020. Unsupervised cross-lingual representation learning for speech recognition.

Bonaventure F. P. Dossou and Chris Chinenye Emezue. 2021. Okwugbé: End-to-end speech recognition for fon and igbo.

M. Paul Eberhard, Gary F. Simons, and Charles D. Fennig. 2023. Ethnologue: Languages of the World. SIL International.

Elodie Gauthier, Laurent Besacier, Sylvie Voisin, Michael Melese, and Uriel Pascal Elingui. 2016. Collecting resources in sub-saharan african languages for automatic speech recognition: a case study of wolof. In LREC.

Hadrien Gelas, Laurent Besacier, and Francois Pellegrino. 2012. Developments of Swahili resources for an automatic speech recognition system. In SLTU - Workshop on Spoken Language Technologies for Under-Resourced Languages, Cape-Town, Afrique Du Sud.

Mamadou Keita, Elysabhete Ibrahim, Habibatou Alfari, and Christopher Homan. 2024. Feriji: A French-Zarma parallel corpus, glossary & translator. In Proceedings of the 62nd Annual Meeting of the Association for Computational Linguistics (Volume 4: Student Research Workshop), pages 1–9, Bangkok, Thailand. Association for Computational Linguistics.

Jama Hussein Mohamud, Laurent Besacier, Francis Muthumbi, and Justin T. Chibueze. 2021. Fast development of asr in african languages using self supervised speech representation learning.

Tobi Olatunji, Tejumade Afonja, Aditya Yadavalli, Chris Chinenye Emezue, Sahib Singh, Bonaventure F. P. Dossou, Joanne Osuchukwu, Salomey Osei, Atnafu Lambebo Tonja, Naome Etori, and Clinton Mbataku. 2023. Afrispeech-200: Pan-african accented speech dataset for clinical and general domain asr. Transactions of the Association for Computational Linguistics, 11:1669–1685.

Vineel Pratap, Andros Tjandra, Bowen Shi, Paden Tomasello, Arun Babu, Sayani Kundu, Ali Elkahky, Zhaoheng Ni, Apoorv Vyas, Maryam Fazel-Zarandi, Alexei Baevski, Yossi Adi, Xiaohui Zhang, Wei-Ning Hsu, Alexis Conneau, and Michael Auli. 2023. Scaling speech technology to 1,000+ languages.

Alec Radford, Jong Wook Kim, Tao Xu, Greg Brockman, Christine McLeavey, and Ilya Sutskever. 2022. Robust speech recognition via large-scale weak supervision.

RIT. 2025. Research computing services.

La Rédaction. 2019. A la découverte du Gulmu - Gulmu Info — gulmu.info. https://www.gulmu.info/a-la-decouverte-du-gulmu/. [Accessed 23-12-2024].

Yuchun Shu, Haoneng Luo, Shiliang Zhang, Longbiao Wang, and Jianwu Dang. 2023. A cif-based speech segmentation method for streaming e2e asr. IEEE Signal Processing Letters, 30:344–348.

Allahsera Tapo, Éric Le Ferrand, Zoey Liu, Christopher Homan, and Emily Prud'hommeaux. 2024. Leveraging speech data diversity to document indigenous heritage and culture. In Proceedings of the Annual Conference of the International Speech Communication Association (Interspeech), pages 5088–5092.

WorldAtlas. 2017. What Languages Are Spoken In Niger? — worldatlas.com. https://www.worldatlas.com/articles/what-languages-are-spoken-in-niger.html. [Accessed 20-12-2024].

## Marejeo ya Rasilimali za Lugha

Ardila, Rosana and Branson, Megan and Davis, Kelly and Kohler, Michael and Meyer, Josh and Henretty, Michael and Morais, Reuben and Saunders, Lindsay and Tyers, Francis and Weber, Gregor. 2020. Common Voice: A Massively-Multilingual Speech Corpus. European Language Resources Association.

Sebastien Diarra and Michael Leventhal and Allahsera Auguste Tapo. 2022. RobotsMali Griots Speech Dataset, and ASR.

Ussen Kimanuka and Ciira wa Maina and Osman Büyük. 2024. Speech recognition datasets for low-resource Congolese languages.

Olatunji, Tobi and Afonja, Tejumade and Yadavalli, Aditya and Emezue, Chris Chinenye and Singh, Sahib and Dossou, Bonaventure F. P. and Osuchukwu, Joanne and Osei, Salomey and Tonja, Atnafu Lambebo and Etori, Naome and Mbataku, Clinton. 2023. AfriSpeech-200: Pan-African Accented Speech Dataset for Clinical and General Domain ASR.

Zanon Boito, Marcely and Bougares, Fethi and Barbier, Florentin and Gahbiche, Souhir and Barrault, Loïc and Rouvier, Mickael and Estève, Yannick. 2022. Speech Resources in the Tamasheq Language. European Language Resources Association.
