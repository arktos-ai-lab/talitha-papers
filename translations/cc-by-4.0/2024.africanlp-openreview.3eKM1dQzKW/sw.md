> Machine translation (sw) of "Geo-parsing and Geo-Visualization of Road Traffic Crash Incident Locations from Print Media for Emergency Response and Planning" by Patricia Ojonoka Idakwo, Olubayo Adekanmbi, Anthony Soronnadi, Amos David, https://openreview.net/forum?id=3eKM1dQzKW, licensed Creative Commons Attribution 4.0 International (https://creativecommons.org/licenses/by/4.0/). Translation by Ernst van Gassen (Arktos AI Lab), made with open models (fix-deepseek-v4-pro, glossary, madlad-7b, opus-mt, qwen3.6-27b); checked against the original by automated review, and sentences with errors were replaced by another open-model translation; not reviewed by a human; changes were made.

## Uchambuzi wa kijiografia na uoneshaji wa kijiografia wa maeneo ya ajali za barabarani kutoka vyombo vya habari vya uchapishaji kwa ajili ya kukabiliana na dharura na kupanga

Patricia Ojonoka Idakwo, Olubayo Adekanmbi, Anthony Soronnadi, Amos David

**Taasisi**  
Patricia Ojonoka Idakwo ∗, Olubayo Adekanmbi & Anthony Soronnadi  
Data Science Nigeria  
AI Hub, 33 Queens Street, Alagomeji  
Yaba, Lagos, Nigeria  
  
Amos David  
School of Computing and Information Technology  
African University of Science and Technology  
Abuja, Nigeria  


## MUHTASARI

Ajali za barabarani (RTC) ni hangaiko kubwa la afya ya umma ulimwenguni pote, hasa katika Nigeria ambako usafiri wa barabarani ndio njia ya kawaida zaidi ya usafiri. Katika makala haya, tunawasilisha mbinu ya utafutaji na uonyeshaji wa taarifa za kijiografia zinazohusiana na RTC kutoka kwenye makala za habari kwa kutumia mbinu ya uchakataji wa lugha asilia ya uchanganuzi-kijiografia kwa ajili ya kukabiliana na dharura na kupanga. Ili kunasa maelezo ya RTC kwa kiwango cha juu cha usahihi na ushabaha, tuliunda seti ya data kutoka kwa makala ya habari ya Nigeria yanayohusiana na RTC, na tukaendeleza modeli za msingi za RTC-NER na modeli maalum za RTC-NER zinazotegemea spaCy za Utambuzi wa Huluki zenye Majina (NER) kwa kutumia seti ya data ya RTC. Tulitathmini na kulinganisha utendaji wao kwa kutumia vipimo vya kawaida vya ushabaha, kumbuko tambuzi, na alama ya f1. RTC-NER ilifanya vizuri zaidi kuliko modeli ya msingi ya RTC-NER kwa vipimo vyote vitatu kwa kadirio la ushabaha la 93.63, kumbuko tambuzi la 93.61, na alama ya f1 ya 93.62. Tulitumia zaidi modeli hizo kwa utambuzi wa toponimu ili kutoa maelezo ya mahali pa RTC, utatuzi wa toponimu ili kupata kuratibu za kijiografia zinazolingana, na hatimaye, taswira ya kijiografia ya data ili kuonyesha mazingira ya tukio la RTC kwa ajili ya jibu la dharura na mipango. Utafiti wetu unaonyesha uwezo wa data isiyo na muundo kwa ajili ya uamuzi katika majibu ya dharura na mipango ya RTC nchini Nigeria.

## 1 UTANGULIZI

Ajali za barabarani (RTCs) ni changamoto ya kimaendeleo na tatizo kubwa la afya ya umma. Katika mwaka 2016, majeraha kutokana na RTC yalikuwa kisababishi cha tisa kikuu cha vifo miongoni mwa watu wa umri wote na kisababishi kikuu cha vifo miongoni mwa watoto na vijana, vikiwa na takriban vifo milioni 1.2 duniani kote WHO (2015). Kumekuwa na ongezeko la idadi ya vifo kutokana na majeraha ya RTC miongoni mwa vijana katika nchi zenye kipato cha chini na cha kati kwa miaka iliyopita, na takriban asilimia 44 ya vifo hivi hutokea katika nchi zenye kipato cha chini cha kati kama vile Nigeria Ahmed et al. (2023); Awoniyi et al. (2022).

Nigeria ina asilimia kubwa zaidi ya majeraha na vifo kutokana na RTCs Afrika, RTCs ikiwa ni sababu kuu ya vifo vinavyohusiana na majeraha, sababu ya tatu ya vifo, na sababu ya kawaida zaidi ya ulemavu Onyemaechi & Ofoma (2016). Kumekuwa na ongezeko la magari nchini Nigeria kwa miaka mingi, kukiwa na matokeo ya kuongezeka kwa msongamano barabarani na RTCs Audu et al. (2021); Rembalovich et al. (2020). Ili Nigeria ifikie lengo la Muongo wa Utekelezaji wa Usalama Barabarani wa Umoja wa Mataifa 2021-2030 la kupunguza vifo vinavyotokana na majeraha ya RTC kwa nusu ifikapo 2030 kupitia mwitikio wa haraka baada ya ajali Rosen et al. (2022), ni muhimu kwamba teknolojia ibuka kama vile ujifunzaji wa mashine zitumike kwenye data za RTC kwa ajili ya mwitikio wa dharura na mipango inayoongozwa na data.

Matukio ya RTC kwenye barabara za Naijeria yanaripotiwa kwa undani katika vyombo vya habari vya magazeti; kwa hiyo taarifa inayotolewa kutoka data za kimaandishi katika makala za habari inafaa kwa majibu ya dharura ya RTC na mipango Shivakoti (2016). Maelezo ya mahali pa RTC yanaweza kuchotwa kutoka kwa ripoti kama hizo kwa kutumia mbinu ya uchakataji wa lugha asilia (NLP) inayoitwa Geo-parsing, ambayo ni sehemu muhimu ya upataji wa habari za kijiografia (GIR) na uchotaji wa habari za kijiografia (GIE) kwa uchambuzi wa kijiografia na uoneshaji Wang et al. (2022).

Uchanganuzi-kijiografia ni mchakato wa kutoa toponimu (majina ya mahali au huluki za eneo) kutoka katika maandishi, na kuziunganisha na viwianishi vya kijiografia vinavyolingana katika hatua mbili muhimu: utatuzi wa toponimu na utambuzi wa toponimu Liu et al. (2022). Utambuzi wa toponimu (utambuzi wa huluki za mahali) ni kikundi kidogo cha utambuzi wa huluki zenye majina (NER) kinachohusisha utambuzi wa toponimu katika maandishi kama vile makala ya habari, machapisho ya mitandao ya kijamii, na aina nyingine za fasihi Ma et al. (2023). Utatuzi wa toponimu (geocoding) unahusisha kuunganisha toponimu na viwianishi vya kijiografia vinavyolingana kama vile latitudo na longitudo.

Katika utafiti huu, tumetumia mbinu jumuishi ya uchanganuzi wa kijiografia kupitia NER maalum ili kutekeleza modeli ya NER ya kikoa mahususi kwa makala ya habari za RTC, kufanya jiokodi ya taarifa za kijiografia zilizotolewa, na kutekeleza taswira ya kijiografia. Tulitengeneza modeli za RTC-NER Baseline na RTC-NER, na tukalinganisha utendaji wao katika kutambua majina ya maeneo katika makala za habari zinazohusiana na RTC.

Mchango wa utafiti huu kwa utafiti unahusisha uundaji wa seti ya data ya RTC, modeli za NER za RTC kwa utambuzi wa majina ya mahali katika mbinu jumuishi ya uchanganuzi wa kijiografia na uonyeshaji wa kijiografia wa maeneo ya matukio ya RTC kwa ajili ya mwitikio wa haraka wa dharura na mipango.

## 2 MBINU

Mfumo wa kimbinu uliotumika katika Kielelezo 1 kwa ajili ya utafiti huo. Inajumuisha hatua kuu 4 ambazo ni: Ukusanyaji wa Data; Uchakataji wa Awali wa Data na Mafunzo ya Modeli Maalum ya NER; Uchanganuzi wa Kijiografia; na Taswira ya Kijiografia.

p02-01.png

Kielelezo 1: Mfumo wa mbinu

## 2.1 UKUSANYAJI WA DATA

Ili kukusanya seti ya data kamili ya habari za ajali za barabarani nchini Nigeria, swali lililochanganya maneno ya RTC "Road accidents + crash" lilitumika kutafuta vyombo vya habari vya Nigeria vya kuchapisha mtandaoni: DailyPost, The Sun na The Punch. Utafutaji ulitoa makala 856 za habari zilizochapishwa katika kipindi cha miaka saba kati ya Oktoba 2, 2015 na Oktoba 9, 2023.

Jedwali 1: Usambazaji wa Maneno katika Seti ya Data

p03-01.png

Njia hii ya utunzaji wa seti ya data kutoka ripoti za vyombo vya habari za ajali za barabara (RTC) inaweza kuwa na upendeleo ambao unaweza kusababisha seti ya data isiyowakilisha Tim et al. (2015) na pengine kupunguza usahihi wa modeli zetu. Baadhi ya upendeleo huu ni: upendeleo kwa waathirika (RTCs zinazohusisha watu maarufu, wanasiasa au mashirika ya juu kupokea ripoti zaidi kuliko ajali zinazohusisha watu wa kawaida); upendeleo wa ukali (mkazo wa ripoti za vyombo vya habari juu ya ajali zenye idadi kubwa ya vifo); upendeleo wa mahali (ripoti za vyombo vya habari za RTCs katika miji mikubwa kinyume na maeneo ya vijijini kutokana na mkusanyiko wa waandishi wa habari na idadi kubwa ya watu katika miji mikubwa); upendeleo wa aina ya gari (ripoti za vyombo vya habari za RTCs zinazohusisha mabasi na magari kinyume na zile zinazohusisha waenda kwa miguu na pikipiki); na upendeleo wa wakati (ripoti za vyombo vya habari kwa kawaida ni za matukio ya hivi karibuni na hivyo kupuuza matukio ya zamani ya RTC).

## 2.2 UCHAKATAJI WA DATA NA MAFUNZO YA MODELI

Takwimu zilisafishwa kwa kutumia misemo ya kawaida ya Python ili kuondoa herufi zisizo za ASCII, nafasi za ziada, alama za kunukuu na alama nyingine za uakifishaji kama vile alama za maswali kutoka kwa kila makala ya habari. Ili kuongeza undani na ushabaha, usindikaji zaidi wa data ulifanywa kwa njia ya hatua mbili iliyoonyeshwa katika Kielelezo 2.

Katika Awamu ya 1, seti ndogo na inayoweza kudhibitiwa ya data ya makala 212 za habari ilichaguliwa kwa nasibu kutoka kwenye korasi ya RTC. Seti ya data iligawanywa kuwa data ya mafunzo (171) na data ya majaribio (41) kwa kutumia kanuni ya 80-20 kwa ajili ya ufafanuzi.

Awamu ya 2 ilihusisha kupanua hadi kwenye data nzima ya makala 856 za habari. Kisha, ugawaji wa sentensi ulifanywa kwa kutumia maktaba ya nlp ya python ili kugawanya korasi nzima kuwa sentensi 9584. Kulingana na muundo wa sentensi za ripoti za habari za RTC za Nigeria, sentensi ambazo hazikuwa na maneno kama vile 'road', 'highway', 'expressway', 'village', 'town', 'community', 'local government area', 'lga', 'state', 'center', 'centre', 'hospital' au 'clinic' zilichujwa, na kubakiza sentensi 4218. Seti ya data iligawanywa kuwa data ya mafunzo (3374) na data ya majaribio (844) kwa kutumia kanuni ya 80-20 kwa ajili ya ufafanuzi.

## 2.2.1 USAMBAAZAJI WA MANENO YA SETI ZA DATA

Ili kutengeneza NER thabiti na bora na kuondoa upendeleo wake ili kuepuka ujifunzaji wa njia za mkato katika modeli ya RTC-NER, usambazaji wa maneno yanayotafsiriwa kuwa huluki katika RTC-NER ulichunguzwa (Ma et al., 2023). Maneno yanayowakilisha barabara, maeneo, na hospitali yalipangwa katika vikundi ipasavyo kwa ajili ya seti za data za mafunzo na majaribio katika kila mzunguko, kama ifuatavyo: Barabara [Road, Highway, Expressway]; Mahali [Village, Town, Community, Local Government Area (LGA), State]; na Hospitali [center, centre, hospital, clinic]. Usambazaji wa asilimia wa matukio ya maneno yanayohusiana na RTC katika Jedwali 1 unaonyesha usambazaji karibu sawa wa makundi ya maneno katika seti za data za mafunzo na majaribio katika mizunguko yote miwili, ikiwa na takriban asilimia 80 kwa mafunzo na takriban asilimia 20 kwa majaribio kulingana na kanuni ya 80-20 ya kugawanya data kuwa data ya mafunzo na data ya majaribio. Kwa hivyo, utendaji uliosawazishwa wa modeli zote mbili za RTC-NER unathibitishwa.

## 2.2.2 UFafanuzi wa Korasi kwa Zana ya Ufafanuzi ya SPACY NER

Zana la ufafanuzi linaloitwa "NER-Annotator", ambalo ni kiolesura cha wavuti rahisi kwa mtumiaji kwa ajili ya ufafanuzi wa mikono wa huluki zenye majina kwa mafunzo ya modeli ya spaCy, lilitumika Kapan et al. (2022). Tulifafanua seti ya lebo/alama maalum zinazohusiana na matukio ya RTC kama ilivyonyeshwa kwenye Jedwali 2. Data ya mafunzo na data ya majaribio zilibadilishwa kuwa faili binafsi za .txt kama pembejeo na faili za JSON zilitolewa kama matokeo ya NER-Annotator. Tafuta picha ya skrini ya kiolesura cha wavuti cha kifafanuzi cha NER katika Kielelezo 3.

p04-01.png

Kielelezo 2: Njia ya Hatua Mbili ya Uchakataji wa Data na Mafunzo ya Modeli

p04-02.png

Kielelezo 3: Kiolesura cha SpaCy NER-Annotator

## 2.2.3 MAFUNZO YA NER KWA SPACY 3.61

SpaCy 3.61 ni maktaba ya programu huria inayotegemea Python kwa ajili ya NLP yenye modeli kadhaa za lugha nyingi zilizofundishwa awali kama vile 'en core web sm' ambayo inaweza kutambua hadi huluki 18 kuanzia watu, tarehe, miji hadi mashirika Satheesh et al. (2020); Kapan et al. (2022). Zaidi ya hayo, spaCy hutoa vipengele vya kuendeleza na kufundisha upya modeli maalum za NER kwenye huluki za kikoa mahususi kwa kuwa modeli zake zilizofundishwa awali hushindwa kutambua huluki hizi katika maandishi Berragan et al. (2022); Sharma & Mohania (2022). Uchaguzi wa SpaCy 3.61 kwa mafunzo ya modeli ya NER ulitokana na urahisi wake wa matumizi, ufanisi wa gharama, unyumbufu na ufanisi unaotuwezesha kuzingatia utayarishaji wa data na uundaji wa modeli kwa kuzingatia utata wa korasi ya RTC.

Jedwali la 2: Lebo Maalum Zilizotumika kwa Korasi yetu ya RTC

p05-01.png

Mchakato wa mafunzo ulihusisha uboreshaji wa modeli tupu ya SpaCy NER kwa kutumia seti zetu za data za mafunzo zilizo na vidokezo ili kukuza modeli za RTC-NER Baseline na RTC-NER. Mfano wa RTC-NER Baseline ulifunzwa katika hatua 4200 (epoka) huku mfano wa RTC-NER ukifunzwa katika hatua 4600 (epoka). Wote wawili walifundishwa kwenye GPU moja ya A100 kutoka Google Colab kwa kutumia usanifu wa "spacy.TransitionBasedParser.v2" kwa NER; misururu ya "tok2vec" na "ner"; vigawanyaji vya "spacy.Tokenizer.v1"; kiboreshaji cha "Adam.v1"; ukubwa wa kundi wa 1000; kiwango cha dropout cha 0.1; kiwango cha kujifunza cha 0.001 na marudio ya tathmini ya 200.

## 2.3 UCHANGANUZI-JIOGRAFIA

Utambuzi wa majina ya maeneo ulifanyika kwa kutumia modeli za RTC-NER Baseline na RTC-NER kwa ajili ya GIR; huku utatuzi wa majina ya maeneo ukitekelezwa kwa kutumia Google Geocoding API, Uchaguzi wa Google API kwa ajili ya usimbaji kijiografia ulitokana na ufanisi wake wa gharama, usahihi mkubwa, urahisi wa matumizi na ufikiaji mpana wa kimataifa =kwa usimbaji kijiografia sahihi Lemke D (2015). Matokeo ya uchanganuzi wa kijiografia kwenye makala za habari za RTC za majaribio ya sampuli yanaonyeshwa katika Kielelezo 4.

## 2.4 TASWIRA YA KIJIOGRAFIA

Matokeo ya uchanganuzi wa kijiografia wa majina ya mahali ya sampuli yanayoonekana kwenye Kielelezo 4 yalionyeshwa kwenye ramani shirikishi ya leaflet kama inavyoonyeshwa kwenye Kielelezo 5. Hii ilifanywa kwa kutumia Folium, maktaba ya Python ya kuonyesha data za kijiografia kwenye Jupyter notebook Kurada et al. (2021); Aghav et al. (2022).

## 3 MATOKEO NA MJADALA

Matokeo ya utafiti yamegawanywa katika vipimo vya utendaji kwa msingi wa RTC-NER na modeli za RTC-NER, na kwa huluki katika kila modeli. Matokeo ya utafiti katika fomu ya habari za kijiografia zilizotolewa na ramani kutoka hatua za geo-parsing na geo-visualization pia zimejadiliwa hapa chini.

Jedwali la 3: Ulinganisho wa RTCNER Baseline na Modeli za RTCNER

p06-01.png

## 3.1 Tathmini ya Utendaji

Utendaji wa modeli maalum za NER ulipimwa kwa kutumia vipimo sanifu kama vile ushabaha, alama-f1, na kumbuko tambuzi Kapan et al. (2022). Data ya majaribio iliyotumika kwa tathmini ya modeli ilikuwa makala 44 za habari kwa modeli ya RTC-NER Baseline na sentensi 844 kwa modeli ya RTC-NER.

Jedwali 3 linaonyesha kuwa kwa ujumla modeli ya RTC-NER ni modeli yenye utendaji bora kuliko msingi wa RTC-NER kwa vipimo vyote vitatu kwa ushabaha wa 93.63, kumbuko tambuzi wa 93.61 na Alama-F ya 93.62. Kwa kuzingatia thamani za ushabaha na kumbuko tambuzi, modeli ya RTC-NER hufanya utabiri mchache wa chanya hadaifu (kutambua zisizo-huluki kama huluki); na hukosa utabiri mchache wa chanya halisi (kushindwa kutambua huluki halisi).

Utendaji wa modeli katika ngazi ya huluki ulioonyeshwa katika Jedwali 4 unathibitisha kuwa modeli ya RTC-NER yenye data zoezi kubwa ilipata utendaji bora kwa jumla kuliko modeli ya msingi ya RTC-NER. Huluki zote za RTC-NER zilifanya vizuri zaidi kuliko zile za RTC-NER Baseline, huku ROADS ikiwa na F1-Score ya juu zaidi ya 97.71 na LANDMARK ikiwa na F1-score ya chini zaidi ya 88.82.

Kwa kumbuko tambuzi na ushabaha, LANDMARK ilipata kumbuko tambuzi ya chini kabisa ya 85.56; SUBURB ilipata kadirio la chini kabisa la ushabaha la 86.84 miongoni mwa huluki katika modeli ya RTC-NER. Hivyo, uwezekano wa modeli ya RTC-NER kushindwa kutambua huluki halisi za 'LANDMARK' ni wa juu zaidi huku uwezekano wa kutambua zisizo huluki kama huluki za 'SUBURB' ukiwa wa juu zaidi. Hii huenda ikatokana na ukweli kwamba huluki za 'LANDMARK' na 'SUBURB' zilionekana mara chache zaidi katika seti za data za Mafunzo kwa vile alama za maeneo hazitumiwi mara nyingi kuelezea maeneo ya matukio ya RTC katika makala za habari, huku matukio ya RTC katika vitongoji hayaripotiwi mara nyingi katika makala za habari kutokana na upendeleo wa mahali.

Jedwali 4: Ulinganisho wa Kiwango cha Huluki za Modeli ya Msingi ya RTC-NER na Modeli za RTC-NER

p06-02.png

## 3.2 GEO-PARSING NA GEO-VISUALIZATION

Hatua ya uchanganuzi wa kijiografia ilitoa majina ya maeneo kutoka kwa sampuli ya makala ya habari ya RTC, na latitudo na longitudo zao kama ilivyoonyeshwa katika Kielelezo 4. Haya kisha huonekana kwenye ramani inayoweza kuingiliana kama ilivyooneshwa katika Kielelezo 5 na 6.

Baada ya kugundua latitudo tatu za kipekee na longitudo katika sampuli ya makala ya habari ya RTC, ramani ya wavuti shirikishi inaonyesha pointi zinazowakilisha seti hizi za kipekee za kuratibu. Jina la barabara: 'Lagos-Ibadan Expressway', linaweza kuonekana kwenye kipengele cha mstari mwekundu katika ramani katika Kielelezo 5, wakati pointi tatu tofauti zinaweza kuonekana kama alama za bluu katika Kielelezo 6.

Katika Kielelezo 5, nukta ya kuratibu inaelekeza katikati ya barabara iliyotambuliwa, na si lazima kwenye nukta sahihi kwenye barabara ambapo tukio la RTC lilitokea. Kulingana na Wang et al. (2022), pointi kwenye vituo vya miji, majiji, vijiji au vipengele vya kijiografia vya poligoni/mstari ni matokeo ya kawaida ya uchanganuzi wa kijiografia wa toponimu kutoka kwa maandishi, jambo linalosababisha tofauti ya umbali kati ya maeneo halisi ya matukio na maeneo yaliyochanganuliwa kijiografia. Katika utafiti wetu, mabadiliko ya umbali yanaweza kupunguza kwa kiasi kikubwa usahihi na ufanisi wa modeli za RTC-NER, na kusababisha ucheleweshaji katika huduma za baada ya ajali kwa waathiriwa, upotevu wa maisha, kupungua kwa imani ya wahudumu wa mwanzo katika kukabiliana na dharura, pamoja na kuingiza kelele kwenye data ya eneo la RTC na kuifanya isiwe ya kutegemewa kwa uchambuzi zaidi wa kijiografia kama vile utambuzi wa maeneo yenye hatari kubwa ya RTC.

p07-01.png

Kielelezo 4: Latitudo na Longitudo ya baadhi ya Toponimu za RTC zilizotolewa

Ili kukabiliana na changamoto ya tofauti za umbali, tulitambua huluki kama vile 'LANDMARK' na 'HOSPITAL' ambazo zinawakilisha pointi kwenye uso wa dunia ili kubaini maeneo halisi ya matukio ya RTC. Katika mfano wetu wa makala ya habari ya RTC, majina ya maeneo yaliyotambuliwa ambayo ni alama kwenye uso wa dunia ni: Victory Hospital, Ogbere (HOSPITAL) na karibu na kambi ya Foursquare, Ajebo (LANDMARK).

Katika Nigeria, uchaguzi wa hospitali uliofanywa na timu za uokoaji za RTC unategemea kupatikana kwa wafanyakazi wa kitiba, vifaa, au nafasi katika wodi ya dharura, si lazima iwe karibu kwao na eneo la tukio la RTC. Kwa hivyo, hospitali hazifai kutumika kama vigezo vya maeneo ya matukio ya RTC. Alama za ardhi kwa upande mwingine zina uhusiano wa nafasi na maeneo halisi ya RTC na kutoa ufahamu sahihi zaidi kuhusu maeneo ya matukio ya RTC; kwa hiyo, zinauhusika zaidi kwa utafiti wetu. Katika Kielelezo 5, sehemu halisi ya barabara ambako tukio la RTC lilitokea iko ndani ya eneo la bafa la alama (ambayo ni eneo lililofunikwa na mduara wa buluu hafifu).

p07-02.png

Kielelezo 5: Ramani Inayoonyesha Eneo la Barabara ya RTC (Lagos-Ibadan Expressway)

## 4 HITIMISHO NA KAZI ZA BAADAYE

Katika makala hii, tulitengeneza mfumo mpana wa kimbinu kwa ajili ya modeli za NER mahususi za kikoa cha RTC, yaani RTC-NER Baseline na RTC-NER, ambazo zote zina alama za juu sana za usahihi na ushabaha na utendaji wa jumla wa juu. Kwa uboreshaji kwenye korasi kubwa zaidi, RTC-NER ilishinda modeli ya RTC-NER Baseline katika kufikia lengo la awali la GIR la huluki za RTC kutoka kwa makala ya habari zinazohusiana na RTC. Kuratibu za kijiografia za toponyms zilitolewa kisha kwa ajili ya uonekanishaji wa kijiografia wa mazingira ya tukio la RTC.

p08-01.png

Kielelezo 6: Ramani ya majina ya maeneo yanayohusiana na RTC

Kizuizi cha utafiti huu ni kutokuwa na uwakilishi wa seti ya data kutokana na upendeleo katika ripoti za vyombo vya habari za RTC ambao unaweza kuathiri usahihi wa modeli zetu. Nyingine ni umbali wa kukengeuka kati ya eneo halisi la tukio la RTC na eneo lililochanganuliwa kijiografia ambalo linaweza kuathiri uamuzi wa kukabiliana na dharura na mipango. Katika utafiti wetu, changamoto hii ya tofauti ya umbali ilitatuliwa kwa kutambua huluki ya 'LANDMARK' kwa ajili ya taswira-jografia sahihi zaidi na ya kuaminika ya maeneo ya matukio ya RTC.

Matokeo ya utafiti huu ikiwa ni pamoja na seti ya data maalum ya RTC na modeli za RTC-NER kwa ajili ya uchanganuzi wa kijiografia wa maeneo ya matukio ya RTC yanaweza kupatikana wazi kwa ajili ya utafiti zaidi katika kukabiliana na dharura na kupanga. Pia huunda msingi wa kazi za siku zijazo katika kupunguza upendeleo katika seti ya data kwa kujumuisha vyanzo vingine vya data kama vile mitandao ya kijamii na ripoti rasmi za RTC; pamoja na kupunguza umbali wa tofauti kati ya maeneo ya matukio ya RTC na maeneo yaliyochambuliwa kijiografia. Zaidi ya hayo, modeli ya RTC-NER inaweza kuboreshwa kwa utendaji bora kupitia urekebishaji wa vigezo-hai.

## Maelezo

∗ Additional Affiliation: School of Computing and Information Technology, African University of Science and Technology, Abuja, Nigeria 

## MAREJEO

Shubham Aghav, Prashant Solanki, and Sushila Palwe. Gis for disaster management: A system to aid users with relevant information. In Proceedings of the Third International Conference on Information Management and Machine Intelligence: ICIMMI 2021, pp. 159–165. Springer, 2022.

Sirwan K Ahmed, Mona G Mohammed, Salar O Abdulqadir, Rabab G Abd El-Kader, Nahed A ElShall, Deepak Chandran, Mohammad E Ur Rehman, and Kuldeep Dhama. Road traffic accidental injuries and deaths: A neglected global health issue. Health science reports, 6(5):e1240, 2023.

Akeem A Audu, Olufemi F Iyiola, Ayobami A Popoola, Bamiji M Adeleye, Samuel Medayese, Choene Mosima, and Nunyi Blamah. The application of geographic information system as an intelligent system towards emergency responses in road traffic accident in ibadan. Journal of transport and supply chain management, 15:17, 2021.

Oluwafunbi Awoniyi, Alexander Hart, Killiam Argote-Aramendiz, Amalia Voskanyan, Ritu Sarin, Michael S Molloy, and Gregory R Ciottone. Trend analysis on road traffic collision occurrence in nigeria. Disaster medicine and public health preparedness, 16(4):1517–1523, 2022.

Cillian Berragan, Alex Singleton, Alessia Calafiore, and Jeremy Morley. Transformer based named entity recognition for place name extraction from unstructured text. International Journal of Geographical Information Science, pp. 1–20, 2022. ISSN 1365-8816.

Almazhan Kapan, Suphan Kirmizialtin, Rhythm Kukreja, and David Joseph Wrisley. Fine-tuning ner with spacy for transliterated entities found in digital collections from the multilingual persian gulf. volume 3232, pp. 288–296. CEUR Workshop Proceedings, 2022.

Ramachandra Rao Kurada, Y Ramu, and Sunil Pattem. Lessoning geospatial visualizations on real-time data. In 2021 IEEE International Conference on Computation System and Information Technology for Sustainable Solutions (CSITSS), pp. 1–6. IEEE, 2021.

Heidinger O Hense HW Lemke D, Mattauch V. Who hits the mark? a comparative study of the free geocoding services of google and openstreetmap. Proceedings of the 2022 International Conference on Multimodal Interaction, 77(8-9), 2015.

Zilong Liu, Krzysztof Janowicz, Ling Cai, Rui Zhu, Gengchen Mai, and Meilin Shi. Geoparsing: Solved or biased? an evaluation of geographic biases in geoparsing. AGILE: GIScience Series, 3: 9, 2022.

Ruotian Ma, Xiaolei Wang, Xin Zhou, Qi Zhang, and Xuan-Jing Huang. Towards building more robust ner datasets: An empirical study on ner dataset bias from a dataset difficulty view. In Proceedings of the 2023 Conference on Empirical Methods in Natural Language Processing, pp. 4616–4630, 2023.

NOC Onyemaechi and Uchenna R Ofoma. The public health threat of road traffic accidents in nigeria: A call to action. Annals of medical and health sciences research, 6(4):199–204, 2016.

Georgy Rembalovich, Vyacheslav Terentyev, Konstantin Andreev, Nikolay Anikin, and Vladimir Teterin. Improving the emergency system for a traffic accident. In IOP Conference Series: Materials Science and Engineering, volume 918, pp. 012072. IOP Publishing, 2020.

Heather E Rosen, Imran Bari, Nino Paichadze, Margaret Peden, Meleckidzedeck Khayesi, Jesús Monclús, and Adnan A Hyder. Global road safety 2010–18: an analysis of global status reports. Injury, 2022.

K Satheesh, A Jahnavi, L Iswarya, K Ayesha, G Bhanusekhar, and K Hanisha. Resume ranking based on job description using spacy ner model. International Research Journal of Engineering and Technology, 7(05):74–77, 2020.

Shreya Sharma and Mukesh K. Mohania. Comparative analysis of entity identification and classification of indian epics. pp. 404–413, 2022. doi: 10.1145/3536221.3556573.

Dinesh Shivakoti. Automatic detection and extraction of event locations in news report to locate in map. Master's thesis, University of Stavanger, Norway, 2016.

De Ceunynck Tim, De Smedt Julie, Daniels Stijn, Wouters Ruud, and Baets Michèle. "crashing the gates" - selection criteria for television news reporting of traffic crashes. volume 80, pp. 142–152. Elsevier, 2015.

Shu Wang, Xinrong Yan, Yunqiang Zhu, Jia Song, Kai Sun, Weirong Li, Lei Hu, Yanmin Qi, and Huiyao Xu. New era for geo-parsing to obtain actual locations: A novel toponym correction method based on remote sensing images. Remote Sensing, 14(19):4725, 2022.

World Health Organization WHO. Global status report on road safety 2015. World Health Organization, 2015.
