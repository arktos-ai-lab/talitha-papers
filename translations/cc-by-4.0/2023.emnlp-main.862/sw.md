> Machine translation (sw) of "AfriSenti: A Twitter Sentiment Analysis Benchmark for African Languages" by Shamsuddeen Hassan Muhammad, Idris Abdulmumin, Abinew Ali Ayele, Nedjma Ousidhoum, David Ifeoluwa Adelani, Seid Muhie Yimam, Ibrahim Sa'id Ahmad, Meriem Beloucif, Saif M. Mohammad, Sebastian Ruder, Oumaima Hourrane, Pavel Brazdil, Alipio Jorge, Felermino Dário Mário António Ali, Davis David, Salomey Osei, Bello Shehu Bello, Falalu Ibrahim, Tajuddeen Gwadabe, Samuel Rutunda, Tadesse Belay, Wendimu Baye Messelle, Hailu Beshada Balcha, Sisay Adugna Chala, Hagos Tesfahun Gebremichael, Bernard Opoku, Stephen Arthur, https://aclanthology.org/2023.emnlp-main.862/, licensed Creative Commons Attribution 4.0 International (https://creativecommons.org/licenses/by/4.0/). Translation by Ernst van Gassen (Arktos AI Lab), made with open models (fix-deepseek-v4-pro, fix-mistral-small3.2-24b, fix-qwen3.5-397b, fix-qwen3.6-27b, glossary, opus-mt, qwen3.6-27b, rescue-deepseek-v4-pro-bank); checked against the original by automated review, and sentences with errors were replaced by another open-model translation; not reviewed by a human; changes were made.

## AfriSenti: Kipimo cha Uchambuzi wa Hisia cha Twitter kwa Lugha za Afrika

Shamsuddeen Hassan Muhammad, Idris Abdulmumin, Abinew Ali Ayele, Nedjma Ousidhoum, David Ifeoluwa Adelani, Seid Muhie Yimam, Ibrahim Sa'id Ahmad, Meriem Beloucif, Saif M. Mohammad, Sebastian Ruder, Oumaima Hourrane, Pavel Brazdil, Alipio Jorge, Felermino Dário Mário António Ali, Davis David, Salomey Osei, Bello Shehu Bello, Falalu Ibrahim, Tajuddeen Gwadabe, Samuel Rutunda, Tadesse Belay, Wendimu Baye Messelle, Hailu Beshada Balcha, Sisay Adugna Chala, Hagos Tesfahun Gebremichael, Bernard Opoku, Stephen Arthur

**Taasisi**  
Shamsuddeen Hassan Muhammad1,2∗+, Idris Abdulmumin3+, Abinew Ali Ayele4,  
Nedjma Ousidhoum5,6, David Ifeoluwa Adelani7∗, Seid Muhie Yimam8,  
Ibrahim Sa’id Ahmad2+, Meriem Beloucif 9, Saif M. Mohammad10,  
Sebastian Ruder11, Oumaima Hourrane12, Pavel Brazdil13, Alípio Jorge 1,13,  
Felermino Dário Mário António Ali1, Davis David14, Salomey Osei15, Bello Shehu Bello2,  
Falalu Ibrahim16, Tajuddeen Gwadabe∗+, Samuel Rutunda17, Tadesse Belay18,  
Wendimu Baye Messelle4, Hailu Beshada Balcha19, Sisay Adugna Chala20,  
Hagos Tesfahun Gebremichael4, Bernard Opoku21, Steven Arthur21  
1University of Porto, Portugal 2Bayero University Kano, 3Ahmadu Bello University, Zaria, 4Bahir Dar University,  
5University of Cambridge, 6Cardiff University, 7University College London, 8Universität Hamburg, 9Uppsala University,  
10National Research Council Canada, 11Google Research, 12Hassan II University of Casablanca, 13LIAAD - INESC TEC,  
14dLab, 15University of Deusto, 16Kaduna State University, 17Digital Umuganda, 18Wollo University, 19Jimma University,  
20Fraunhofer FIT, 21Accra Institute of Technology, ∗Masakhane NLP, +HausaNLP  


## Muhtasari

Afrika ni nyumbani kwa lugha zaidi ya 2,000 kutoka familia zaidi ya sita za lugha na ina utofauti mkubwa wa lugha kati ya mabara yote. Hizi zinajumuisha lugha 75 zenye wasemaji angalau milioni moja kila moja. Hata hivyo, kuna utafiti mdogo wa NLP unaofanywa kwenye lugha za Afrika. Muhimu kwa kuwezesha utafiti kama huo ni upatikanaji wa seti za data zenye ubora wa juu zilizofafanuliwa. Katika makala hii, tunawasilisha AfriSenti, kipimo cha uchambuzi wa hisia ambacho kina jumla ya zaidi ya tweets 110,000 katika lugha 14 za Afrika (Amharic, Kiarabu cha Algeria, Hausa, Igbo, Kinyarwanda, Kiarabu cha Moroko, Kireno cha Msumbiji, Pidgin ya Nigeria, Oromo, Swahili, Tigrinya, Twi, Xitsonga, na Yorùbá) kutoka familia nne za lugha. Tweet hizo zilifafanuliwa na wazungumzaji asilia na kutumika katika kazi shirikishi ya AfriSenti-SemEval.

Tunaelezea mbinu ya ukusanyaji wa data, mchakato wa ufafanuzi, na changamoto tulizokabiliana nazo wakati wa kuratibu kila seti ya data. Tunaripoti pia majaribio ya msingi yaliyofanywa kwenye seti tofauti za data na kujadili manufaa yake.

## 1 Utangulizi

Afrika ina historia ndefu na tajiri ya lugha, ikipitia mawasiliano ya lugha, upanuzi wa lugha, maendeleo ya lugha za biashara, mabadiliko ya lugha, na kifo cha lugha mara kadhaa. Bara hili lina utofauti mkubwa wa lugha na ni nyumba ya zaidi ya lugha 2,000. Hizi zinajumuisha lugha 75 zenye wasemaji angalau milioni moja kila moja. Afrika ina utamaduni mwingi wa kusimulia hadithi, mashairi, nyimbo, na fasihi (Banks-Wallace, 2002; Carter-Black, 2007) na katika miaka ya karibuni, imeona ongezeko kubwa la mawasiliano katika mitandao ya kidigitali na kijamii. Kubadilisha lugha katika mazungumzo ni jambo la kawaida katika aina hizi mpya za mawasiliano ambapo wasemaji hubadilishana kati ya lugha mbili au zaidi katika muktadha wa mazungumzo moja (Angel et al., 2020; Thara na Poornachandran, 2018; Santy et al., 2021). Hata hivyo, licha ya utajiri huu wa lugha, lugha za Afrika zimewakilishwa kwa kiasi kidogo katika utafiti wa uchakataji wa lugha asilia (NLP).

p01-01.png

Kielelezo 1: Nchi na lugha zinazowakilishwa katika AfriSenti: Kiamhara, Kiarabu cha Algeria, Kihausa, Kiigbo, Kinyarwanda, Kiarabu cha Moroko, Kireno cha Msumbiji, Pijini ya Kinigeria, Kioromo, Kiswahili, Kitigrinya, Kitwi, Kitsonga, na Kiyorùbá.

Sehemu ndogo yenye ushawishi ya NLP inahusu hisia, valensi, hisia za moyoni, na athari za kihisia katika lugha (Liu, 2020). Uchambuzi wa kompyuta wa hali za hisia katika lugha na uundaji wa mifumo inayotabiri hali hizi kutoka kwa matamshi yana matumizi katika uchambuzi wa fasihi na culturomics (Hamilton et al., 2016; Reagan et al., 2016), e-biashara (mfano, kufuatilia hisia kwa bidhaa), na utafiti katika saikolojia na sayansi ya kijamii (Dodds et al., 2015; Hamilton et al., 2016). Licha ya kiasi kikubwa cha kazi katika eneo hili muhimu katika miongo miwili iliyopita, kuna kazi ndogo juu ya lugha za Afrika, kwa sehemu kutokana na ukosefu wa data zilizofafanuliwa zenye ubora wa juu.

p02-01.png

Jedwali 1: Mifano ya twiti na hisia zake katika lugha tofauti za AfriSenti. Kumbuka kuwa twiti zilizokusanywa katika Kiarabu cha Moroko/Darija (ary) zimeandikwa kwa hati za Kiarabu na Kilatini. Tafsiri zinaweza kupatikana katika Kiambatisho (Jedwali 10).

Ili kuwezesha utafiti wa uchambuzi wa hisia katika lugha za Afrika, tunawasilisha AfriSenti, kipimo kikubwa zaidi cha uchambuzi wa hisia kwa lugha za Afrika zisizowakilishwa ipasavyo—kinachojumuisha tweets zaidi ya 110,000 zilizofafanuliwa kuwa chanya, hasi au zisizo na upande wowote, katika lugha 14 (Amharic, Kiarabu cha Algeria, Hausa, Igbo, Kinyarwanda, Kiarabu cha Morocco, Kireno cha Msumbiji, Pidgin ya Nigeria, Oromo, Kiswahili, Tigrinya, Twi, Xitsonga, na Yorùbá) kutoka familia nne za lugha (Kiafrika-Kiasia, Krioli ya Kiingereza, Kiindo-Ulaya na Kiniger-Kongo). Tunaonyesha nchi na lugha zilizowakilishwa katika Kielelezo 1 na kutoa mifano ya tweeti zilizofafanuliwa katika Jedwali 1. Seti za data zilitumika katika kazi shirikishi ya kwanza ya SemEval inayolenga Afrika SemEval 2023 Task 12: Uchambuzi wa hisia kwa lugha za Afrika (AfriSenti-SemEval) (Muhammad et al., 2023). Tunatoa data kwa umma, ambayo hutoa fursa zaidi za kuchunguza ugumu wa uchambuzi wa hisia kwa lugha za Afrika kwa mfano, kujenga mifumo ya uchambuzi wa hisia kwa lugha mbalimbali za Afrika, na kusoma hisia na matumizi ya lugha ya kisasa katika lugha hizi.

Michango yetu ni: (1) uundaji wa seti ya data ya Twitter kubwa zaidi kwa uchambuzi wa hisia katika lugha za Afrika kwa kufafanua seti kumi mpya za data na kuratibu nne zilizopo (Muhammad et al., 2022), (2) majadiliano ya mchakato wa ukusanyaji wa data na ufafanuzi katika lugha 14 za Afrika zenye rasilimali ndogo, (3) kutolewa kwa misamiati ya hisia kwa lugha hizi, (4) kuwasilisha matokeo ya msingi ya uainishaji kwa kutumia seti zetu za data.

## 2 Kazi Zinazohusiana

Utafiti katika uchambuzi wa hisia umeendelea tangu siku za mwanzo za mbinu za uchambuzi wa hisia zinazotegemea msamiati (Mohammad et al., 2013; Taboada et al., 2011; Turney, 2002) hadi mbinu za ML za hali ya juu zaidi (Agarwal na Mittal, 2016; Le na Nguyen, 2020), mbinu za kujifunza kwa kina (Yadav na Vishwakarma, 2020; Zhang et al., 2018), na mbinu za mseto (Gupta na Joshi, 2020; Kaur et al., 2022). Siku hizi, Modeli za Lugha Zilizofunzwa Awali (PLMs), k.m., XLM-R (Conneau et al., 2020), mDeBERTaV3 (He et al., 2021), AfriBERTa (Ogueji et al., 2021b), AfroXLMR (Alabi et al., 2022) na XLM-T (Barbieri et al., 2022b), hutusaidia kufikia utendaji wa hali ya juu kwa kazi hii.

p03-01.png

Jedwali 2: Lugha za Afrika zilizojumuishwa katika utafiti wetu (Lewis, 2009). Kwa kila lugha, tunaripoti msimbo wake wa ISO, kanda ndogo za Afrika ambako hasa huzungumzwa, na mifumo ya uandishi iliyojumuishwa katika ukusanyaji wake wa seti ya data.

Kazi ya hivi karibuni katika uchambuzi wa hisia ililenga kazi ndogondogo zinazoshughulikia changamoto mpya, zikiwemo uchambuzi wa hisia unaozingatia vipengele (Chen et al., 2022), wa aina nyingi (multimodal) (Liang et al., 2022), unaoelezeka (neuro-symbolic) (Cambria et al., 2022), na wa lugha nyingi (Muhammad et al., 2022). Kwa upande mwingine, kazi ndogo za kawaida za uchambuzi wa hisia kama vile uainishaji wa mwelekeo wa hisia (chanya, hasi, zisizoegemea) huchukuliwa kwa upana kuwa zimefikia kikomo na kutatuliwa (Poria et al., 2020), kwa usahihi wa 97.5% katika vikoa fulani (Jiang et al., 2020; Raffel et al., 2020). Hata hivyo, ingawa hii inaweza kuwa kweli kwa lugha zenye rasilimali nyingi katika nyanja za maandishi marefu na safi kiasi kama vile maoni ya filamu, data yenye kelele inayotengenezwa na watumiaji katika lugha zinazowakilishwa kwa kiasi kidogo bado inawakilisha changamoto (Yimam et al., 2020). Zaidi ya hayo, lugha za Afrika huleta ugumu mwingine kwa uchambuzi wa hisia kama vile kushughulikia toni, kubadilisha lugha katika mazungumzo, na digraphia (Adebara na Abdul-Mageed, 2022). Kazi zilizopo katika uchambuzi wa hisia kwa lugha za Afrika kwa hivyo zimelenga hasa katika uainishaji wa mwelekeo wa hisia (El Abdouli et al., 2017; Martin et al., 2021; Mataoui et al., 2016; Moudjari et al., 2020; Muhammad et al., 2022; Yimam et al., 2020). Kipimo chetu AfriSenti ni seti kubwa zaidi ya data ya lugha nyingi kwa ajili ya uchambuzi wa hisia katika lugha za Afrika.

p03-02.png

Kielelezo 2: Familia ya lugha (kwenye rangi ya kijani) ya kila lugha (kwenye rangi ya njano) iliyojumuishwa katika AfriSenti.

## 3 Muhtasari wa Seti za Data za AfriSenti

AfriSenti inajumuisha lugha 14 za Afrika (angalia Jedwali 2), kila moja ikiwa na sifa za kipekee za kiisimu na mifumo ya kuandika. Kama inavyoonyeshwa katika Kielelezo 2, kipimo hicho kinatia ndani lugha sita za familia ya Kiafrika-Kiasia, lugha sita za familia ya Kiniger-Kongo, moja kutoka familia ya Krioli ya Kiingereza, na moja kutoka familia ya Kiindo-Ulaya.

## Mifumo ya Uandishi

Mfumo wa uandishi hautumiki tu kama njia ya kuandika lugha inayosemwa, bali pia kama ishara za kitamaduni zenye nguvu zinazodhihirisha utambulisho wa watu (Sterponi na Lai, 2014). Kwa mfano, herufi za Bamun zinaunganishwa kwa kina na utambulisho wa wasemaji wa Bamun nchini Kamerun, wakati herufi za Geez/Ethiopic (kwa Amharic na Tigrinya) zinawakumbusha nguvu na umuhimu wa utamaduni wa Ethiopia (Sterponi na Lai, 2014). Vivyo hivyo, mwandiko wa Ajami, ambao ni mtindo wa herufi za Kiarabu zinazotumiwa katika lugha mbalimbali za Kiafrika kama vile Hausa, ni ukumbusho wa utamaduni wa Kiafrika wa jamii ya Hausa (Gee, 2005).

Lugha za Afrika, isipokuwa chache, hutumia herufi za Kilatini, zilizoandikwa kutoka kushoto kwenda kulia, au herufi za Kiarabu, zilizoandikwa kutoka kulia kwenda kushoto (Gee, 2005; Meshesha na Jawahar, 2008), huku herufi za Kilatini zikiwa ndizo zinazotumiwa zaidi barani Afrika (Eberhard et al., 2020). Lugha kumi kati ya kumi na nne katika AfriSenti zimeandikwa kwa herufi za Kilatini, mbili kwa herufi za Kiarabu, na mbili kwa herufi za Kiethiopia (au Geez). Katika mitandao ya kijamii, watu wanaweza kuandika Kiarabu cha Moroko (Moroccan Darija) na Kiarabu cha Algeria (Algerian Darja) kwa herufi za Kilatini na Kiarabu kwa sababu mbalimbali ikiwa ni pamoja na upatikanaji wa teknolojia, yaani, ukweli kwamba vibodi vya Kiarabu havikupatikana kwa urahisi kwenye vifaa vinavyotumika kwa kawaida kwa miaka mingi, kubadilisha lugha katika mazungumzo, na matukio mengine. Hii inafanya Kiarabu cha Algeria na Kiarabu cha Morocco kuwa na mifumo miwili ya uandishi, yaani, maandishi yao yanaweza kuandikwa kwa mifumo mingi ya uandishi kwenye mitandao ya kijamii. Vile vile, Kiamhari hutumia mifumo miwili ya uandishi na huandikwa kwa herufi za Kilatini na Geez (Belay et al., 2021).

## Uwakilishi wa Kijiografia

AfriSenti inashughulikia sehemu kubwa ya kanda ndogo za Afrika. Lugha nyingi za Afrika zinazungumzwa katika nchi jirani ndani ya kanda ndogo zilezile. Kwa mfano, namna mbalimbali za Hausa zinazungumzwa nchini Nigeria, Ghana, na Kameruni, huku lahaja za Kiswahili zikizungumzwa sana katika nchi za Afrika Mashariki, ikiwa ni pamoja na Kenya, Tanzania, na Uganda. AfriSenti pia inajumuisha seti za data katika lugha tatu za juu zenye idadi kubwa ya wasemaji barani Afrika (Kiswahili, Amharic, na Hausa). Kielelezo 1 kinaonyesha usambazaji wa kijiografia wa lugha zilizowakilishwa katika AfriSenti.

## Seti za Data Mpya na Zilizopo

AfriSenti inajumuisha seti za data zilizopo na zilizoundwa mpya kama ilivyoonyeshwa kwenye Jedwali 3. Kwa seti za data zilizopo ambazo seti zao za majaribio ni za umma, tuliunda seti mpya za majaribio ili kutathmini zaidi utendaji wao katika kazi ya pamoja ya AfriSenti-SemEval.

p04-01.png

Jedwali 3: Seti za data za AfriSenti. Tunaonyesha seti za data mpya na zilizokuwepo hapo awali (pamoja na vyanzo vyake).

## 4 Ukusanyaji wa Data na Uchakataji

## Msaada Mchache wa Twitter kwa Lugha za Afrika

Kwa sababu watu wengi wanashiriki maoni yao kwenye Twitter, jukwaa hili hutumika kwa upana kuchunguza uchambuzi wa hisia (Muhammad et al., 2022). Hata hivyo, usaidizi wa API ya Twitter kwa lugha za Afrika ni mdogo, jambo ambalo linafanya iwe vigumu kwa watafiti kukusanya data. Hasa, API ya lugha ya Twitter inasaidia Amharic pekee kati ya lugha zaidi ya 2,000 za Afrika. Tofauti hii katika ufunikaji wa lugha inaonyesha hitaji la utafiti na maendeleo zaidi katika NLP kwa lugha zenye rasilimali chache.

## 4.1 Ukusanyaji wa Tweets

Tulitumia Twitter Academic API kukusanya tweets. Hata hivyo, kwa kuwa API haitoi utambuzi wa lugha kwa tweets katika lugha za Afrika, tulitumia mbinu za makadirio zinazotegemea eneo na msamiati ili kukusanya seti za data.

## 4.1.1 Ukusanyaji wa data kulingana na eneo

Kwa lugha zote isipokuwa Kiarabu cha Algeria na Afaan Oromo, tulitumia mbinu ya ukusanyaji kulingana na eneo ili kuchuja matokeo. Hivyo, tweets zilikusanywa kulingana na majina ya nchi ambapo wengi wa wasemaji wa lugha lengwa wako. Kwa Afaan Oromo, tweets zilikusanywa kimataifa kutokana na ukubwa mdogo wa data ya awali iliyokusanywa kutoka Ethiopia.

p05-01.png

Jedwali 4: Misamiati iliyokusanywa na kutafsiriwa kwa mikono katika AfriSenti.

## 4.1.2 Ukusanyaji wa data kulingana na msamiati

Kwa kuwa lugha tofauti huzungumzwa ndani ya eneo moja la Afrika (Amfo na Anderson, 2019), mbinu inayotegemea eneo haikusaidia katika kesi zote. Kwa mfano, utafutaji wa tweets kutoka "Lagos" (Nigeria) ulirudisha tweets katika lugha nyingi, kama vile Yorùbá, Igbo, Hausa, Pidgin, Kiingereza, nk.

Ili kukabiliana na hili, tuliunganisha mbinu inayotegemea eneo na mikakati ya ukusanyaji inayotegemea msamiati. Hizi zilijumuisha matumizi ya maneno ya kusitisha, misamiati ya hisia, na zana ya kutambua lugha. Kwa lugha ambazo zilitumia maandishi ya Kigeez, tulitumia Ethiopic Twitter Dataset for Amharic (ETD-AM), ambayo inajumuisha tweets zilizokusanywa tangu mwaka 2014 (Yimam et al., 2019).

## Ukusanyaji wa data kwa kutumia maneno ya kusitisha

Lugha nyingi za Afrika hazina orodha za maneno ya kusitisha zilizotengenezwa vizuri (Emezue et al., 2022). Kwa hivyo, tulitengeneza orodha za maneno ya kusitisha kwa baadhi ya lugha za AfriSenti na kuzitumia kukusanya data. Tulitumia korasi kutoka nyanja tofauti, yaani, data ya habari na maandiko ya kidini, ili kuorodhesha maneno kulingana na marudio yake (Adelani et al., 2021). Tulichuja maneno 100 ya juu zaidi kwa kufuta maneno maalum ya nyanja (k.m., neno God katika maandishi ya kidini) na kutengeneza orodha zilizotegemea maneno 50 ya juu zaidi yaliyotokea katika nyanja zote.

Tulitumia pia mbinu inayotegemea kutokea kwa pamoja kwa maneno ili kutoa maneno ya kusitisha (Liang et al., 2009) kwa kutumia vyanzo vya maandishi kutoka katika nyanja tofauti. Tuliandika kwa herufi ndogo na kuondoa alama za uakifishaji na nambari, tukaunda grafu ya pamoja ya kutokea, na kuchuja maneno yaliyotokea mara nyingi zaidi. Wazungumzaji asilia walihakiki orodha zilizozalishwa kabla ya matumizi. Njia hii ilifanya kazi vizuri zaidi kwa Xistonga.

p05-02.png

Kielelezo 3: Usambazaji wa lebo kwa seti tofauti za data za AfriSenti (yaani, idadi ya tweets chanya, hasi, na zisizo na upande wowote).

## Ukusanyaji wa data kwa kutumia misamiati ya hisia

Kwa kuwa ukusanyaji wa data unaotegemea maneno ya kusitisha wakati mwingine husababisha twiti zisizotosha kwa uchambuzi wa hisia (k.m., twiti nyingi zisizoegemea upande wowote), tumetumia msamiati wa hisia—kamusi ya maneno chanya na hasi—kwa ukusanyaji wa twiti. Hii inaruhusu ukusanyaji uliosawazishwa katika madarasa ya hisia (chanya/hasi/zisizoegemea upande). Kwa Kiarabu cha Moroko, tulitumia orodha ya maneno ya hisia iliyoandaliwa na Outchakoucht na Es-Samaali (2021).

Jedwali 4 linatoa maelezo kuhusu misamiati ya hisia katika AfriSenti na linaonyesha kama iliundwa kwa mikono au kutafsiriwa.

## Ukusanyaji wa data kwa kutumia orodha mchanganyiko za maneno

Pamoja na maneno ya kusitisha na misamiati ya hisia, wazungumzaji asilia walitoa orodha za istilahi mahususi za lugha zikiwemo maneno ya jumla. Kwa mfano, mkakati huu ulitusaidia kukusanya twiti za Kiarabu cha Algeria, na maneno ya jumla yalijumuisha visawe vya maneno kama vile “الغاشي” (umati) na majina ya miji ya Algeria.

Kielelezo 3 kinaonyesha usambazaji wa lebo tatu za hisia (yaani, chanya, hasi, na zisizoegemea upande) kwa kila lugha.

## 4.2 Utambuzi wa Lugha

Kwa kuwa tulitumia hasa mbinu za makadirio kwa ajili ya ukusanyaji wa data, tweet zilizokusanywa zilijumuisha baadhi katika lugha tofauti. Kwa mfano, wakati wa kukusanya twiti kwa kutumia orodha za maneno ya Kiamhari, baadhi ya twiti zilizorudishwa zilikuwa katika Kitigrinya, kutokana na mchanganyiko wa lugha ya Kiamhari–Kitigrinya. Vilevile, wakati wa kutafuta tweets za Kiarabu cha Algeria, tweets za Kiarabu cha Tunisia, Moroko, na Kiarabu Sanifu cha Kisasa zilipatikana kutokana na maneno yanayofanana. Kwa hiyo, tulitumia mbinu tofauti za kutambua lugha kama hatua ya usindikaji wa baada ya ukusanyaji.

## Kutambua lugha kwa kutumia zana zilizopo

Lugha chache za Afrika zina zana za kutambua lugha zilizopo tayari (Keet, 2021). Tulitumia Google CLD3 na maktaba ya Pycld2 kwa ajili ya lugha za AfriSenti zinazoungwa mkono (Amharic, Oromo na Tigrinya).

## Utambuzi wa lugha kwa mikono

Kwa lugha ambazo hazina zana iliyopo tayari, utambuzi ulifanywa na wazungumzaji asilia. Kwa mfano, wafafanuzi ambao ni wazungumzaji asilia wa Twi na Xitsonga waliweka lebo kwa mikono kwenye tweets 2,000 katika lugha hizi. Kwa kuongezea, wazungumzaji asilia walipokusanya tweets za Kiarabu za Algeria, walifuta tweets zote zinazowezekana zilizotolewa katika lugha nyingine au tofauti nyingine ya Kiarabu.

## Utambuzi wa lugha kwa kutumia modeli za lugha zilizofunzwa awali

Ili kupunguza juhudi zinazotumika katika utambuzi wa lugha, tulitumia pia modeli ya lugha iliyofunzwa awali iliyorekebishwa vizuri kwenye tweets 2,000 zilizowekewa lebo kwa mikono (Caswell et al., 2020) ili kutambua Twi na Xitsonga. Licha ya juhudi zetu za kutambua lugha, tunabainisha kwamba kwa kuwa wingilugha ni jambo la kawaida katika jamii za Afrika, seti ya mwisho ya data ina baadhi ya tweets zilizochanganya lugha.

## 4.3 Kuficha utambulisho wa Tweets, na uchakataji wa awali

Tulifanya tweets zisijulikane kwa kubadilisha @mentions zote kuwa @user na kufuta URL zote. Kwa seti za majaribio za lugha za Nigeria, tuliandika tweets kwa herufi ndogo (Muhammad et al., 2022).

## 5 Changamoto za Ufafanuzi wa Data

Sampuli za tweet zilichaguliwa kwa nasibu kulingana na mikakati tofauti ya ukusanyaji. Kisha, isipokuwa lugha za Ethiopia, kila tweet ilifafanuliwa na wazungumzaji asilia watatu.

Tulitumia mwongozo wa ufafanuzi wa Maswali Rahisi ya Hisia na Mohammad (2016) na tukatumia upigaji kura wa wengi (Davani et al., 2021) ili kuamua lebo ya mwisho ya hisia kwa kila tweet (Muhammad et al., 2022). Tulifuta kesi ambazo wafafanuzi wote hawakubaliani. Seti za data za lugha tatu za Ethiopia (Amharic, Tigriniya, na Oromo) zilifafanuliwa kwa kutumia wafafanuzi wawili huru, na kisha kuhakikiwa na mtu wa tatu mwenye uzoefu zaidi ambaye aliamua juu ya lebo za rejeo za mwisho.

Prabhakaran et al. (2021) walionyesha kwamba kura ya wengi huficha kutokubaliana kwa utofauti wa kimfumo kati ya wafafanuzi kutokana na asili zao za kijamii na kitamaduni na uzoefu wao. Kwa hivyo, tunatoa lebo zote za kila mfafanuzi kwa jamii ya utafiti. Tunaripoti alama za kappa za wakadiriaji wengi za mpaka huru (Randolph, 2005) kwenye Jedwali 5 kwani alama zilizorekebishwa kwa bahati kama Fleiss-κ zinaweza kuwa chini licha ya upatanifu mkubwa kutokana na usambazaji usio na usawa wa lebo (Falotico na Quatto, 2015; Matheson, 2019; Randolph, 2005). Tulipata viwango vya upatanifu vya kati hadi vizuri (0.40 − 0.75) katika lugha zote, isipokuwa Afaan Oromo ambapo tulipata alama ya upatanifu ya chini kiasi kutokana na changamoto za ufafanuzi ambazo tunazijadili katika Sehemu 5.

Jedwali 6 linaonyesha idadi ya twiti katika kila moja ya seti 14 za data. Mkusanyo wa twiti za Hausa ndio mkubwa zaidi kati ya seti zote za data na seti ya data ya Xitsonga ni ndogo zaidi. Kielelezo 3 kinaonyesha usambazaji wa madarasa yaliyo na lebo katika seti za data. Tunaona kuwa usambazaji kwa baadhi ya lugha kama vile ha ni wa usawa huku kwa nyingine kama vile pcm, idadi ya twiti katika kila darasa inatofautiana sana. Ufafanuzi wa hisia kwa lugha za Afrika unaleta changamoto kadhaa (Muhammad et al., 2022) ambazo tutazitaja hapa chini.

## Hausa, Igbo, na Yorùbá

Hausa, Igbo, na Yorùbá ni lugha za toni, ambazo zinachangia katika ugumu wa kazi hii kwa sababu toni ni nadra kutolewa kikamilifu katika maandishi. Kwa mfano, katika lugha ya Hausa, Bàaba inamaanisha baba na Baabà inamaanisha mama (kwa kawaida huandikwa Baba kwenye mitandao ya kijamii), na katika lugha ya Yorùbá, èdè inamaanisha lugha, na edé inamaanisha kamba (kwa kawaida huandikwa ede kwenye mitandao ya kijamii).

Zaidi ya hayo, kiimbo, ambacho ni muhimu kwa uelewaji wa twiti hiyo, huenda kisiwasilishwe kwenye maandishi. Kwa mfano, ò nwèkwàrà mgbe i naenwe sense ? (je, utaweza kamwe kuzungumza kwa busara? – Wewe ni mpumbavu.) na ò nwèkwàrà mgbe i naenwe sense (wakati mwingine unatenda kwa ukomavu mkubwa. – Nimevutiwa.) ni karibu kufanana lakini hubeba hisia tofauti (yaani, hasi na chanya, mtawalia). Katika hali hii, tofauti katika kiimbo inaweza kuwa si wazi kwa sababu ya (kuto)tumia alama ya uakifishaji au ukosefu wa muktadha.

## Twi

Sehemu kubwa ya tweets katika Twi zilikuwa na utata, na kufanya iwe vigumu kuainisha hisia kwa usahihi. Baadhi ya tweets zilikuwa na alama ambazo hazipo katika alfabeti ya Twi, jambo ambalo hutokea mara kwa mara kutokana na ukosefu wa msaada kwa baadhi ya herufi za Twi kwenye vibodi (Scannell, 2011). Kwa mfano, "ɔ" inabadilishwa na herufi ya Kiingereza "c", na "ɛ" inabadilishwa na "3".

p07-01.png

Jedwali 5: Alama za upatanifu kati ya wafafanuzi kwa kutumia kappa ya wakadiriaji wengi ya mpaka huru (Randolph, 2005) kwa lugha tofauti.

p07-02.png

Jedwali 6: Vigawanyo na ukubwa wa seti za data za AfriSenti. Hatutoi vigawanyo vya mafunzo kwa Afaan Oromo (orm) na Tigrinya (tir) kutokana na ukubwa mdogo wa data na tunatathmini juu yake katika mazingira ya uhamisho bila mifano katika §6.

Zaidi ya hayo, twiti mara nyingi zilibainishwa kuwa hasi (cf. Kielelezo 3) kwa sababu ya baadhi ya semi za kawaida ambazo zingeweza kuonekana kuwa za kuudhi ikitegemea muktadha. Kwa mfano, "Tweaa" hapo awali ilichukuliwa kama dharau lakini imebadilika na kuwa neno la kuchekesha kupitia trolling, na "gyae gyimii" hutumiwa na vijana kusema "acha" wakati maana yake halisi ni "acha ujinga".

## Kireno cha Msumbiji na Xitsonga

Mojawapo ya changamoto kubwa kwa wafafanuzi wa data za Kireno cha Msumbiji na Xitsonga ilikuwa uwepo wa twiti zenye mchanganyiko wa lugha na kejeli. Mchanganyiko wa lugha katika twiti ulifanya iwe changamoto kwa wafafanuzi kubaini maana iliyokusudiwa ya twiti kwani ulihusisha lugha nyingi zinazozungumzwa Msumbiji ambazo baadhi ya wafafanuzi hawakuzifahamu. Vivyo hivyo, uwepo wa lahaja mbili za Xitsonga zinazozungumzwa Msumbiji (Changana na Ronga) uliongeza ugumu wa kazi ya ufafanuzi. Kwa kuongezea. Tuliondoa twiti nyingi kwenye seti ya mwisho ya data kwa kuwa kejeli iliyopo kwenye twiti ilikuwa chanzo kingine cha kutokukubaliana miongoni mwa wafafanuzi hao.

## Lugha za Ethiopia

Kwa Afaan Oromo na Tigrinya, changamoto zilijumuisha kupata wafafanuzi na ukosefu wa muunganisho wa kuaminika wa intaneti na upatikanaji wa kompyuta binafsi. Ingawa tuliwafunza wafafanuzi wa Oromo, tuliona matatizo makubwa katika ubora wa data iliyofafanuliwa, jambo lililoongoza kwenye alama ya chini ya upatanifu.

## Kiarabu cha Algeria

Kwa Kiarabu cha Algeria, changamoto kuu ilikuwa matumizi ya kejeli. Wakati hii ilisababisha kutokubaliana miongoni mwa wafafanuzi, tweet hiyo iliwekwa lebo tena na wafafanuzi wengine wawili. Ikiwa wafafanuzi hawakukubaliana juu ya lebo moja ya mwisho, tweet iliondolewa. Kwa kuwa Twitter pia hutumiwa kwa kawaida kujadili mada zinazozua mjadala katika eneo hilo, tulikuta idadi kubwa ya tweets za matusi zilizosambazwa miongoni mwa watumiaji. Tuliondoa tweets za matusi ili kuwalinda wafafanuzi na kuepuka kujumuisha mifano kama hiyo katika seti ya data ya uchambuzi wa hisia.

## 6 Majaribio

## 6.1 Mpangilio

Kwa majaribio yetu ya msingi, tulizingatia mipangilio mitatu: (1) modeli za msingi za lugha moja kulingana na modeli za lugha nyingi zilizofundishwa awali kwa lugha 12 za AfriSenti zenye data zoezi, (2) mafunzo ya lugha nyingi ya lugha zote 12 na tathmini yao kwenye mtihani wa pamoja wa lugha zote 12, (3) uhamisho bila mifano kwa Oromo (orm) na Tigrinya (tir) kutoka lugha yoyote kati ya 12 zenye data zoezi inayopatikana. Tulitumia usanidi wa kawaida wa uboreshaji wa uainishaji wa maandishi kwenye HuggingFace kwa kiwango cha kujifunza cha 2e−5 kwa PLM ndogo na 1e−5 kwa PLM kubwa, ukubwa wa kundi wa 128, na epoka 10.

## Modeli za msingi za lugha moja

Tunaboresha PLM za lugha nyingi sana zilizofunzwa kwa lugha 100 kutoka kote duniani pamoja na PLM zinazojikita Afrika zilizofunzwa pekee kwa lugha zinazozungumzwa Afrika. Kwa PLM zenye lugha nyingi sana, tulichagua PLM mbili zinazowakilisha: XLM-R-{base & large} (Conneau et al., 2020) na mDeBERTaV3 (He et al., 2021). Kwa modeli zenye mwelekeo wa Afrika, tulitumia AfriBERTa-large (Ogueji et al., 2021a) na AfroXLMR-{base & large} (Alabi et al., 2022) — modeli ya XLM-R iliyorekebishwa kwa lugha za Afrika. AfriBERTa iliandaliwa kuanzia mwanzo kwa lugha 11 za Afrika ikiwa ni pamoja na tisa kati ya lugha za AfriSenti wakati AfroXLMR inasaidia lugha 10 za AfriSenti. Aidha, tunaboresha XLM-T (Barbieri et al., 2022a), modeli ya XLM-R iliyorekebishwa kwa kikoa cha Twitter cha lugha nyingi, inayosaidia lugha zaidi ya 30 lakini lugha chache za Afrika kutokana na ukosefu wa ufunikaji wa API ya lugha ya Twitter (cf. §4).

p08-01.png

Jedwali 7: Alama za usahihi za misingi ya lugha moja kwa AfriSenti kwenye lugha 12 zenye migawanyo ya mafunzo. Matokeo ni wastani wa marudio 5.

## 6.2 Matokeo ya Majaribio

Jedwali 7 linaonyesha matokeo ya modeli za msingi za lugha moja kwenye AfriSenti. AfriBERTa ilipata utendaji mbaya zaidi kwa wastani (61.7), hasa kwa lugha ambazo hazikuwepo katika mafunzo yake ya awali (k.m., < 50 kwa lahaja za Kiarabu) ikilinganishwa na lugha ambazo zilikuwa zimefunzwa awali, kama vile hau, ibo, swa, yor. XLM-R-base ilisababisha utendaji unaolingana na AfriBERTa kwa wastani, ikifanya vibaya kwa lugha nyingi za Afrika isipokuwa lahaja za Kiarabu na pt-MZ. Kwa upande mwingine, AfroXLMR-base na mDeBERTaV3 hupata matokeo sawa, ingawa AfroXLMR-base hufanya vizuri kidogo kwa kin na pcm ikilinganishwa na modeli nyingine.

Kwa ujumla, ukizingatia modeli zenye vigezo hadi 270M, XLM-T inafikia utendaji bora zaidi ambayo inaangazia umuhimu wa mafunzo ya awali maalum kwa sekta. XLM-T inafanya kazi vizuri hasa kwenye lahaja za Kiarabu na Kireno, yaani, arq, ary na pt-MZ, ambapo inazidi AfriBERTa kwa pointi 21.8, 14.2, na 13.0 za F1 na AfroXLMR-base kwa pointi 4.0, 5.9, na 4.7 za F1 mtawalia. AfroXLMR-large hupata utendaji bora kwa ujumla na huboresha zaidi ya XLM-T kwa pointi 2.5 F1, ambayo inaonyesha faida ya kuongeza ukubwa kwa PLM kubwa. Hata hivyo, kuongeza ukubwa ni kwa matumizi machache kwa XLM-R-large kwa sababu haijafunzwa awali katika lugha nyingi za Afrika.

p08-02.png

Jedwali 8: Mafunzo na tathmini ya lugha nyingi kwenye seti za majaribio zilizounganishwa za lugha zote. Tunaonyesha wastani wa alama katika majaribio 5.

Matokeo yetu yanaonyesha umuhimu wa mafunzo ya awali ya lugha na ya kikoa mahususi na yanaangazia faida za ukubwa kwa modeli zilizofunzwa awali ipasavyo.

Jedwali 8 linaonyesha utendaji wa modeli za lugha nyingi zilizorekebishwa vizuri kwenye data zoezi iliyounganishwa na kutathminiwa kwenye data ya majaribio iliyounganishwa ya lugha zote. Vilevile kama ilivyokuwa awali, AfroXLMR-large inafikia utendaji bora zaidi, ikiizidi AfroXLMR-base, XLM-R-large, na XLM-T-base kwa zaidi ya pointi 2.5 za F1.

Hatimaye, Jedwali 9 linaonyesha utendaji wa uhamishaji wa lugha mtambuka bila mifano kutoka kwa modeli zilizofunzwa kwenye lugha chanzo tofauti zenye data zoezi inayopatikana katika lugha za majaribio pekee orm na tir. Lugha chanzo bora ni Kihausa au Kiamhari kwa orm na Kihausa au Kiyorùbá kwa tir.

Kwa kuvutia, Kihausa hata inazidi utendaji wa modeli iliyofunzwa kwa lugha nyingi. Ufanisi wa kushangaza wa uhamishaji kati ya Hausa na Oromo unaweza kutokana na ukweli kwamba zote mbili ni kutoka familia moja ya lugha na zinashiriki herufi za Kilatini zinazofanana. Aidha, Kihausa ina seti kubwa zaidi ya data ya mafunzo katika AfriSenti. Imethibitishwa kwamba ufanano wa lugha na ukubwa wa data ya lugha chanzo zinahusiana na uhamisho wa kati ya lugha wenye mafanikio (Lin et al., 2019).

p09-01.png

Jedwali 9: Tathmini bila mifano kwenye orm na tir. Lugha zote chanzo zimefundishwa kwenye AfroXLMR-large.

Hata hivyo, haijulikani kwa nini Yorùbá hufanya vizuri hasa kwa tir licha ya tofauti katika maandishi. Nadharia moja ni kwamba Yorùbá inaweza kuwa lugha chanzo nzuri kwa ujumla, kama ilivyodaiwa katika Adelani et al. (2022) ambapo Yorùbá ilikuwa lugha chanzo bora ya pili kwa utambuzi wa huluki zenye majina katika lugha za Afrika.

## 7 Hitimisho na Kazi za Baadaye

Tuliwasilisha AfriSenti, mkusanyiko wa seti za data za hisia za Twitter zilizofafanuliwa na wazungumzaji asilia katika lugha 14 za Afrika: Kiamhariki, Kiarabu cha Algeria, Kihausa, Kiigbo, Kinyarwanda, Kiarabu cha Moroko, Kireno cha Msumbiji, Pijini ya Nigeria, Kioromo, Kiswahili, Kitigrinya, Kitwi, Kixitsonga, na Kiyorùbá, zilizotumika katika kazi ya kwanza ya pamoja ya SemEval yenye mwelekeo wa Kiafrika—SemEval 2023 Task 12: Uchambuzi wa hisia kwa lugha za Afrika (AfriSenti-SemEval). Tuliripoti changamoto zilizojitokeza wakati wa ukusanyaji wa data na ufafanuzi, pamoja na matokeo ya majaribio katika mipangilio tofauti.

Tunatoa hadharani seti za data na rasilimali nyingine, kama vile mkusanyiko wa kamusi kwa jamii ya utafiti inayopenda uchambuzi wa hisia na lugha zisizowakilishwa. Katika siku zijazo, tuna mpango wa kupanua AfriSenti kwa lugha nyingine za Afrika na kazi zingine za uchambuzi wa hisia.

## 8 Taarifa ya Maadili

Uchambuzi wa hisia wa kiotomatiki unaweza kutumiwa vibaya na wale wenye mamlaka ya kukandamiza upinzani. Hivyo, tunakataza waziwazi matumizi ya seti za data kwa madhumuni ya kibiashara au na watendaji wa serikali, isipokuwa ikiwa imeidhinishwa waziwazi na waundaji wa seti za data. Mifumo ya hisia ya kiotomatiki pia si ya kuaminika katika kiwango cha mfano mmoja mmoja na huathiriwa na mabadiliko ya kikoa. Kwa hivyo, mifumo iliyofunzwa kwenye seti zetu za data haipaswi kutumiwa kufanya maamuzi yenye hatari kubwa kwa watu binafsi, kama vile katika programu za afya. Tazama Mohammad (2022, 2023) kwa majadiliano ya kina ya mazingatio ya kimaadili yanayohusiana na uchambuzi wa hisia na mihemko.

## 9 Mapungufu

Wakati wa kukusanya data, tulifuta twiti za matusi na kudhibiti zile zenye mgongano zaidi kwa kuongeza raundi ya ufafanuzi au kuondoa baadhi ya twiti kama ilivyoelezwa katika Sehemu ya 5. Tunatambua kuwa uchambuzi wa hisia ni kazi ya mawazo binafsi na, kwa hiyo, data yetu bado inaweza kukumbwa na upendeleo wa lebo ambao seti nyingi za data hukumbwa nao. Hata hivyo, tunashiriki lebo zote zilizotolewa na wafafanuzi ili kupunguza tatizo hili na kusaidia jamii ya utafiti inayopenda kuchunguza tofauti hizo.

Kwa kuzingatia upungufu wa data katika lugha za Afrika, tulipaswa kutegemea maneno muhimu na maeneo ya kijiografia kwa ajili ya ukusanyaji wa data. Kwa hiyo, seti zetu za data wakati mwingine hazina uwiano, kama inavyoonyeshwa katika Kielelezo 3.

Hatimaye, ingawa tulilenga lugha 14, tunakusudia kukusanya data kwa lugha zaidi. Tunaialika jamii kupanua seti zetu za data na kuziboresha.

## Shukrani

Twawashukuru wajitoleaji wote wa ufafanuzi wanaohusika katika mradi huu. Bila msaada wao na michango ya thamani, mradi huu haungewezekana. Utafiti huu ulifadhiliwa kwa sehemu na Lacuna Fund, mpango ulioanzishwa kwa pamoja na The Rockefeller Foundation, Google.org, na Kituo cha Utafiti wa Maendeleo ya Kimataifa cha Canada.

Maoni yaliyoonyeshwa hapa hayawakilishi lazima hayo ya Lacuna Fund, Kamati Yake ya Uongozi, wafadhili wake, au Meridian Institute. Tunamshukuru Adnan Ozturel kwa maoni mazuri kwenye rasimu ya makala hii. Tunamshukuru Tal Perry kwa kutoa zana ya ufafanuzi ya LightTag (Perry, 2021). Pia tunashukuru Kikundi cha Teknolojia ya Lugha, Chuo Kikuu cha Hamburg, kwa kuturuhusu kutumia zana ya ufafanuzi ya WebAnno (Yimam et al., 2013) kwa kazi zote za ufafanuzi za lugha za Ethiopia. David Adelani anatambua msaada wa Mpango wa DeepMind Academic Fellowship. Hatimaye, tunashukuru kwa msaada wa Masakhane.

## Maelezo

1 Kazi ya Pamoja ya AfriSenti ilikuwa na washiriki zaidi ya 200. Tazama tovuti: https://afrisenti-semeval.github.io

2 Kwa urahisi, tunatumia neno lugha kumaanisha aina mbalimbali za lugha ikiwa ni pamoja na lahaja.

3 Seti za data zinapatikana kwa umma kwenye https://github.com/afrisenti-semeval/afrisent-semeval-2023

4 Jedwali 1 linaonyesha mfano wa twiti za Kiarabu cha Moroko/Darija zilizoandikwa kwa hati za Kilatini na Kiarabu. Kwa Kiarabu cha Algeria/Darja na Kiamhari, AfriSenti inajumuisha data katika hati za Kiarabu na Kigeez pekee.

5 Mchakato wa ukusanyaji wa data ulifanywa kabla ya tarehe 20 Desemba, 2022. Yaani, kabla ya mabadiliko ya sera yaliyotokea mwaka 2023.

6 https://blog.twitter.com/engineering/en_us/a/2015/evaluating-language-identification-performance

7 https://github.com/google/cld3

8 https://pypi.org/project/pycld2/

## Marejeo

Ife Adebara and Muhammad Abdul-Mageed. 2022. Towards afrocentric NLP for African languages: Where we are and where we can go. In Proceedings of the 60th Annual Meeting of the Association for Computational Linguistics (Volume 1: Long Papers), pages 3814–3841, Dublin, Ireland. Association for Computational Linguistics.

David Ifeoluwa Adelani, Jade Abbott, Graham Neubig, Daniel D'souza, Julia Kreutzer, Constantine Lignos, Chester Palen-Michel, Happy Buzaaba, Shruti Rijhwani, Sebastian Ruder, Stephen Mayhew, Israel Abebe Azime, Shamsuddeen H. Muhammad, Chris Chinenye Emezue, Joyce Nakatumba-Nabende, Perez Ogayo, Aremu Anuoluwapo, Catherine Gitau, Derguene Mbaye, Jesujoba Alabi, Seid Muhie Yimam, Tajuddeen Rabiu Gwadabe, Ignatius Ezeani, Rubungo Andre Niyongabo, Jonathan Mukiibi, Verrah Otiende, Iroro Orife, Davis David, Samba Ngom, Tosin Adewumi, Paul Rayson, Mofetoluwa Adeyemi, Gerald Muriuki, Emmanuel Anebi, Chiamaka Chukwuneke, Nkiruka Odu, Eric Peter Wairagala, Samuel Oyerinde, Clemencia Siro, Tobius Saul Bateesa, Temilola Oloyede, Yvonne Wambui, Victor Akinode, Deborah Nabagereka, Maurice Katusiime, Ayodele Awokoya, Mouhamadane MBOUP, Dibora Gebreyohannes, Henok Tilaye, Kelechi Nwaike, Degaga Wolde, Abdoulaye Faye, Blessing Sibanda, Orevaoghene Ahia, Bonaventure F. P. Dossou, Kelechi Ogueji, Thierno Ibrahima DIOP, Abdoulaye Diallo, Adewale Akinfaderin, Tendai Marengereke, and Salomey Osei. 2021. MasakhaNER: Named entity recognition for African languages. Transactions of the Association for Computational Linguistics, 9:1116–1131.

David Ifeoluwa Adelani, Graham Neubig, Sebastian Ruder, Shruti Rijhwani, Michael Beukman, Chester Palen-Michel, Constantine Lignos, Jesujoba O. Alabi, Shamsuddeen H. Muhammad, Peter Nabende, Cheikh M. Bamba Dione, Andiswa Bukula, Rooweither Mabuya, Bonaventure F. P. Dossou, Blessing Sibanda, Happy Buzaaba, Jonathan Mukiibi, Godson Kalipe, Derguene Mbaye, Amelia Taylor, Fatoumata Kabore, Chris Chinenye Emezue, Anuoluwapo Aremu, Perez Ogayo, Catherine Gitau, Edwin Munkoh-Buabeng, Victoire M. Koagne, Allahsera Auguste Tapo, Tebogo Macucwa, Vukosi Marivate, Elvis Mboning, Tajuddeen Gwadabe, Tosin Adewumi, Orevaoghene Ahia, Joyce Nakatumba-Nabende, Neo L. Mokono, Ignatius Ezeani, Chiamaka Chukwuneke, Mofetoluwa Adeyemi, Gilles Q. Hacheme, Idris Abdulmumin, Odunayo Ogundepo, Oreen Yousuf, Tatiana Moteu Ngoli, and Dietrich Klakow. 2022. MasakhaNER 2.0: Africa-centric Transfer Learning for Named Entity Recognition. In Proceedings of the 2022 Conference on Empirical Methods in Natural Language Processing, pages 4488–4508, Abu Dhabi, United Arab Emirates. Association for Computational Linguistics.

Basant Agarwal and Namita Mittal. 2016. Machine learning approach for sentiment analysis. In Prominent feature extraction for sentiment analysis, pages 21–45. Springer.

Jesujoba O. Alabi, David Ifeoluwa Adelani, Marius Mosbach, and Dietrich Klakow. 2022. Adapting pre-trained language models to African languages via multilingual adaptive fine-tuning. In Proceedings of the 29th International Conference on Computational Linguistics, pages 4336–4349, Gyeongju, Republic of Korea. International Committee on Computational Linguistics.

Nana Aba Appiah Amfo and Jemima Anderson. 2019. Multilingualism and language policies in the african context: lessons from ghana.

Jason Angel, Segun Taofeek Aroyehun, Antonio Tamayo, and Alexander Gelbukh. 2020. NLP-CIC at SemEval-2020 task 9: Analysing sentiment in code-switching language using a simple deep-learning classifier. In Proceedings of the Fourteenth Workshop on Semantic Evaluation, pages 957–962, Barcelona (online). International Committee for Computational Linguistics.

JoAnne Banks-Wallace. 2002. Talk that talk: Storytelling and analysis rooted in african american oral tradition. Qualitative Health Research, 12(3):410–426. PMID: 11918105.

Francesco Barbieri, Luis Espinosa Anke, and Jose Camacho-Collados. 2022a. Xlm-t: Multilingual language models in twitter for sentiment analysis and beyond. In Proceedings of the Thirteenth Language Resources and Evaluation Conference, pages 258–266.

Francesco Barbieri, Luis Espinosa Anke, and Jose Camacho-Collados. 2022b. XLM-T: Multilingual language models in Twitter for sentiment analysis and beyond. In Proceedings of the Thirteenth Language Resources and Evaluation Conference, pages 258–266, Marseille, France. European Language Resources Association.

Tadesse Destaw Belay, Abinew Ali Ayele, Getie Gelaye, Seid Muhie Yimam, and Chris Biemann. 2021. Impacts of homophone normalization on semantic models for amharic. In 2021 International Conference on Information and Communication Technology for Development for Africa (ICT4DA), pages 101–106.

Erik Cambria, Qian Liu, Sergio Decherchi, Frank Xing, and Kenneth Kwok. 2022. Senticnet 7: a commonsense-based neurosymbolic ai framework for explainable sentiment analysis. Proceedings of LREC 2022.

Jan Carter-Black. 2007. Teaching cultural competence: An innovative strategy grounded in the universality of storytelling as depicted in african and african american storytelling traditions. Journal of Social Work Education, 43(1):31–50.

Isaac Caswell, Theresa Breiner, Daan van Esch, and Ankur Bapna. 2020. Language ID in the wild: Unexpected challenges on the path to a thousand-language web text corpus. In Proceedings of the 28th International Conference on Computational Linguistics, pages 6588–6608, Barcelona, Spain (Online). International Committee on Computational Linguistics.

Chenhua Chen, Zhiyang Teng, Zhongqing Wang, and Yue Zhang. 2022. Discrete opinion tree induction for aspect-based sentiment analysis. In Proceedings of the 60th Annual Meeting of the Association for Computational Linguistics (Volume 1: Long Papers), pages 2051–2064.

Alexis Conneau, Kartikay Khandelwal, Naman Goyal, Vishrav Chaudhary, Guillaume Wenzek, Francisco Guzmán, Edouard Grave, Myle Ott, Luke Zettlemoyer, and Veselin Stoyanov. 2020. Unsupervised cross-lingual representation learning at scale. In Proceedings of the 58th Annual Meeting of the Association for Computational Linguistics, pages 8440–8451, Online. Association for Computational Linguistics.

Aida Mostafazadeh Davani, Mark D'iaz, and Vinodkumar Prabhakaran. 2021. Dealing with disagreements: Looking beyond the majority vote in subjective annotations. Transactions of the Association for Computational Linguistics, 10:92–110.

Peter Sheridan Dodds, Eric M Clark, Suma Desu, Morgan R Frank, Andrew J Reagan, Jake Ryland Williams, Lewis Mitchell, Kameron Decker Harris, Isabel M Kloumann, James P Bagrow, et al. 2015. Human language reveals a universal positivity bias. Proceedings of the national academy of sciences, 112(8):2389–2394.

David M. Eberhard, Gary F. Simons, and Charles D. Fennig. 2020. Ethnologue: Languages of the World. Twenty-third edition. Dallas, Texas: SIL International. Url: http://www.ethnologue.com.

Abdeljalil El Abdouli, Larbi Hassouni, and Houda Anoun. 2017. Sentiment analysis of moroccan tweets using naive bayes algorithm. International Journal of Computer Science and Information Security (IJCSIS), 15(12).

Chris Chinenye Emezue, Hellina Hailu Nigatu, Cynthia Thinwa, Helper Zhou, Shamsuddeen Hassan Muhammad, Lerato Louis, Idris Abdulmumin, Samuel Gbenga Oyerinde, Benjamin Ayoade Ajibade, Olanrewaju Samuel, et al. 2022. The african stopwords project: Curating stopwords for african languages. In 3rd Workshop on African Natural Language Processing.

Rosa Falotico and Piero Quatto. 2015. Fleiss' kappa statistic without paradoxes. Quality & Quantity, 49(2):463–470.

Quintin Gee. 2005. Review of script displays of african languages by current software. New Review of Hypermedia and Multimedia, 11:247 – 255.

Itisha Gupta and Nisheeth Joshi. 2020. Enhanced twitter sentiment analysis using hybrid approach and by accounting local contextual semantic. Journal of intelligent systems, 29(1):1611–1625.

William L Hamilton, Jure Leskovec, and Dan Jurafsky. 2016. Diachronic word embeddings reveal statistical laws of semantic change. arXiv preprint arXiv:1605.09096.

Pengcheng He, Jianfeng Gao, and Weizhu Chen. 2021. Debertav3: Improving deberta using electra-style pre-training with gradient-disentangled embedding sharing.

Haoming Jiang, Pengcheng He, Weizhu Chen, Xiaodong Liu, Jianfeng Gao, and Tuo Zhao. 2020. SMART: Robust and efficient fine-tuning for pre-trained natural language models through principled regularized optimization. In Proceedings of the 58th Annual Meeting of the Association for Computational Linguistics, pages 2177–2190, Online. Association for Computational Linguistics.

Dr Kaur et al. 2022. Incorporating sentimental analysis into development of a hybrid classification model: A comprehensive study. International Journal of Health Sciences, 6:1709–1720.

C Maria Keet. 2021. Natural language generation requirements for social robots in sub-saharan africa. In 2021 IST-Africa Conference (IST-Africa), pages 1–8. IEEE.

Hoai Bac Le and Huy Nguyen. 2020. Twitter sentiment analysis using machine learning techniques. In International Conference on Computer Science, Applied Mathematics and Applications.

Paul M. A. Lewis. 2009. Ethnologue : languages of the world.

Wei Liang, Yuming Shi, Chi K. Tse, Jing Liu, Yanli Wang, and Xunqiang Cui. 2009. Comparison of co-occurrence networks of the chinese and english languages. Physica A: Statistical Mechanics and its Applications, 388(23):4901–4909.

Yunlong Liang, Fandong Meng, Jinan Xu, Yufeng Chen, and Jie Zhou. 2022. Msctd: A multimodal sentiment chat translation dataset. arXiv preprint arXiv:2202.13645.

Yu-Hsiang Lin, Chian-Yu Chen, Jean Lee, Zirui Li, Yuyan Zhang, Mengzhou Xia, Shruti Rijhwani, Junxian He, Zhisong Zhang, Xuezhe Ma, Antonios Anastasopoulos, Patrick Littell, and Graham Neubig. 2019. Choosing transfer languages for cross-lingual learning. In Proceedings of the 57th Annual Meeting of the Association for Computational Linguistics, pages 3125–3135, Florence, Italy. Association for Computational Linguistics.

Bing Liu. 2020. Sentiment analysis: Mining opinions, sentiments, and emotions. Cambridge university press.

Gati L Martin, Medard E Mswahili, and Young-Seob Jeong. 2021. Sentiment classification in swahili language using multilingual bert. arXiv preprint arXiv:2104.09006.

M'hamed Mataoui, Omar Zelmati, and Madiha Boumechache. 2016. A proposed lexicon-based sentiment analysis approach for the vernacular algerian arabic. Research in Computing Science, 110(1):55–70.

Granville J Matheson. 2019. We need to talk about reliability: making better use of test-retest studies for study design and interpretation. PeerJ, 7:e6918.

Million Meshesha and C. V. Jawahar. 2008. Indigenous scripts of african languages. Indilinga: African Journal of Indigenous Knowledge Systems, 6:132–142.

Saif Mohammad. 2016. A practical guide to sentiment annotation: Challenges and solutions. In Proceedings of the 7th Workshop on Computational Approaches to Subjectivity, Sentiment and Social Media Analysis, pages 174–179, San Diego, California. Association for Computational Linguistics.

Saif M. Mohammad. 2022. Ethics sheet for automatic emotion recognition and sentiment analysis. Computational Linguistics, 48(2):239–278.

Saif M. Mohammad. 2023. Best practices in the creation and use of emotion lexicons. In Proceedings of the 17th Conference of the European Chapter of the Association for Computational Linguistics, Dubrovnik, Croatia. Association for Computational Linguistics.

Saif M. Mohammad, Svetlana Kiritchenko, and XiaoDan Zhu. 2013. Nrc-canada: Building the state-of-the-art in sentiment analysis of tweets. In International Workshop on Semantic Evaluation.

Leila Moudjari, Karima Akli-Astouati, and Farah Benamara. 2020. An Algerian corpus and an annotation platform for opinion and emotion analysis. In Proceedings of the Twelfth Language Resources and Evaluation Conference, pages 1202–1210, Marseille, France. European Language Resources Association.

Shamsuddeen Hassan Muhammad, Idris Abdulmumin, Seid Muhie Yimam, David Ifeoluwa Adelani, Ibrahim Said Ahmad, Nedjma Ousidhoum, Abinew Ali Ayele, Saif Mohammad, Meriem Beloucif, and Sebastian Ruder. 2023. SemEval-2023 task 12: Sentiment analysis for African languages (AfriSenti-SemEval). In Proceedings of the 17th International Workshop on Semantic Evaluation (SemEval-2023), pages 2319–2337, Toronto, Canada. Association for Computational Linguistics.

Shamsuddeen Hassan Muhammad, David Ifeoluwa Adelani, Sebastian Ruder, Ibrahim Sa'id Ahmad, Idris Abdulmumin, Bello Shehu Bello, Monojit Choudhury, Chris Chinenye Emezue, Saheed Salahudeen Abdullahi, Anuoluwapo Aremu, Alípio Jorge, and Pavel Brazdil. 2022. NaijaSenti: A Nigerian Twitter sentiment corpus for multilingual sentiment analysis. In Proceedings of the Thirteenth Language Resources and Evaluation Conference, pages 590–602, Marseille, France. European Language Resources Association.

Kelechi Ogueji, Yuxin Zhu, and Jimmy Lin. 2021a. Small data? no problem! exploring the viability of pretrained multilingual language models for low-resourced languages. In Proceedings of the 1st Workshop on Multilingual Representation Learning, pages 116–126, Punta Cana, Dominican Republic. Association for Computational Linguistics.

Kelechi Ogueji, Yuxin Zhu, and Jimmy J. Lin. 2021b. Small data? no problem! exploring the viability of pretrained multilingual language models for low-resourced languages. Proceedings of the 1st Workshop on Multilingual Representation Learning.

Aissam Outchakoucht and Hamza Es-Samaali. 2021. Moroccan dialect -darijaopen dataset.

Tal Perry. 2021. LightTag: Text annotation platform. In Proceedings of the 2021 Conference on Empirical Methods in Natural Language Processing: System Demonstrations, pages 20–27, Online and Punta Cana, Dominican Republic. Association for Computational Linguistics.

Soujanya Poria, Devamanyu Hazarika, Navonil Majumder, and Rada Mihalcea. 2020. Beneath the tip of the iceberg: Current challenges and new directions in sentiment analysis research. IEEE Transactions on Affective Computing.

Vinodkumar Prabhakaran, Aida Mostafazadeh Davani, and Mark D'iaz. 2021. On releasing annotator-level labels and information in datasets. ArXiv, abs/2110.05699.

Colin Raffel, Noam Shazeer, Adam Roberts, Katherine Lee, Sharan Narang, Michael Matena, Yanqi Zhou, Wei Li, Peter J Liu, et al. 2020. Exploring the limits of transfer learning with a unified text-to-text transformer. J. Mach. Learn. Res., 21(140):1–67.

Justus J Randolph. 2005. Free-marginal multirater kappa (multirater k [free]): An alternative to fleiss' fixed-marginal multirater kappa. Online submission.

Andrew J. Reagan, Lewis Mitchell, Dilan Kiley, Christopher M. Danforth, and Peter S. Dodds. 2016. The emotional arcs of stories are dominated by six basic shapes. EPJ Data Science, 5(1):1–12. Copyright - EPJ Data Science is a copyright of Springer, 2016; Last updated - 2017-02-06.

Sebastin Santy, Anirudh Srinivasan, and Monojit Choudhury. 2021. BERTologiCoMix: How does code-mixing interact with multilingual BERT? In Proceedings of the Second Workshop on Domain Adaptation for NLP, pages 111–121, Kyiv, Ukraine. Association for Computational Linguistics.

Kevin P Scannell. 2011. Statistical unicodification of african languages. Language resources and evaluation, 45(3):375–386.

Laura Sterponi and Paul F. Lai. 2014. Culture and language development. In Farzad Sharifian, editor, The Routledge Handbook of Language and Culture, pages 339–356. Routledge, London, UK.

Maite Taboada, Julian Brooke, Milan Tofiloski, Kimberly D. Voll, and Manfred Stede. 2011. Lexicon-based methods for sentiment analysis. Computational Linguistics, 37:267–307.

S Thara and Prabaharan Poornachandran. 2018. Codemixing: A brief survey. In 2018 International Conference on Advances in Computing, Communications and Informatics (ICACCI), pages 2382–2388.

Peter D. Turney. 2002. Thumbs up or thumbs down? semantic orientation applied to unsupervised classification of reviews. In Annual Meeting of the Association for Computational Linguistics.

Ashima Yadav and Dinesh Kumar Vishwakarma. 2020. Sentiment analysis using deep learning architectures: a review. Artificial Intelligence Review, 53(6):4335–4385.

Seid Muhie Yimam, Hizkiel Mitiku Alemayehu, Abinew Ali Ayele, and Chris Biemann. 2020. Exploring amharic sentiment analysis from social media texts: Building annotation tools and classification models. In International Conference on Computational Linguistics.

Seid Muhie Yimam, Abinew Ali Ayele, and Chris Biemann. 2019. Analysis of the Ethiopic Twitter Dataset for Abusive Speech in Amharic. In In Proceedings of International Conference On Language Technologies For All: Enabling Linguistic Diversity And Multilingualism Worldwide (LT4ALL 2019), pages 1–5, Paris, France.

Seid Muhie Yimam, Iryna Gurevych, Richard Eckart de Castilho, and Chris Biemann. 2013. WebAnno: A flexible, web-based and visually supported system for distributed annotations. In Proceedings of the 51st Annual Meeting of the Association for Computational Linguistics: System Demonstrations, pages 1–6, Sofia, Bulgaria. Association for Computational Linguistics.

Lei Zhang, Shuai Wang, and Bing Liu. 2018. Deep learning for sentiment analysis: A survey. Wiley Interdisciplinary Reviews: Data Mining and Knowledge Discovery, 8(4):e1253.

## A Kiambatisho

p14-01.png

Jedwali 10: Twiti zilizofafanuliwa pamoja na tafsiri zake za Kiingereza.
