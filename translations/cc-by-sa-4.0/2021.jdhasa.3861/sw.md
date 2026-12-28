> Machine translation (sw) of "Using ordinal logistic regression to analyse self-reported usage of, and attitudes towards swearwords" by Roald Eiselen, Gerhard B Van Huyssteen, https://upjournals.up.ac.za/index.php/dhasa/article/view/3861, licensed Creative Commons Attribution-ShareAlike 4.0 International (https://creativecommons.org/licenses/by-sa/4.0/). Translation by Ernst van Gassen (Arktos AI Lab), made with open models (fix-mistral-small3.2-24b, fix-qwen3.6-27b, glossary, madlad-7b, opus-mt, qwen3.6-27b); checked against the original by automated review, and sentences with errors were replaced by another open-model translation; not reviewed by a human; changes were made.

## Kutumia regresheni ya ordinali kuchambua matumizi yaliyoripotiwa na watumiaji wenyewe ya, na mitazamo kuhusu maneno ya matusi

Roald Eiselen, Gerhard B Van Huyssteen

**Taasisi**  
Eiselen, Roald, and Van Huyssteen, Gerhard B  
Centre for Text Technology (CTexT), North-West  
University, Potchefstroom, South Africa  


## Muhtasari

Data ya aina ya Likert hutumika kwa kawaida katika nyanja nyingi za utafiti katika sayansi za binadamu: kutoka kupima urahisi wa matumizi ya muundo tofauti wa kiolesura cha mtumiaji, hadi kubaini uwezekano wa watumiaji wa kupiga kura kwa chama fulani cha siasa, hadi tathmini ya nyenzo za kozi – kutaja mfano mdogo tu. licha ya kuenea kwake, bado kuna tofauti ya maoni ndani ya jamii ya takwimu kuhusu ikiwa viwango vya aina ya Likert ni vigezo halisi vya mpangilio, na kwa hiyo ikiwa majaribio ya parametric ni sahihi kutumika katika hali kama hizo (Endresen & Janda 2017).

Katika makala hii, tunachunguza jaribio moja la takwimu la kiparametriki, yaani, regresheni ya lojistiki ya daraja la odds ya jumla (OLR), kama njia ya uchambuzi wa data iliyoripotiwa na washiriki wenyewe katika sayansi za binadamu. Kwa madhumuni ya kuonyesha, lengo letu hasa ni data ya watumiaji wenyewe wanaoripoti matumizi ya, na mtazamo wa maneno ya matusi, kwa lengo la kutambua sifa za idadi ya watu ambazo zinatabiri matumizi yao na/au mtazamo.

Baada ya maelezo mafupi ya data tunayotumia, ikiwa ni pamoja na jinsi data inavyokusanywa, tunatoa muhtasari wa OLR kwa watu wa kawaida. Kwa kuwa moja ya malengo yetu ni kuonyesha utumiaji wa OLR, tunatumia majadiliano yetu kwa vitendo katika mchakato wa hatua kwa hatua (kulingana na Laerd Statistics 2015) ambao unaweza kufuatwa kwa urahisi. Tunaonyesha umuhimu wa matokeo katika kutoa taarifa juu ya matumizi ya, na mtazamo kwa maneno mawili ya matusi ya Kiafrikana yanayofanana. Tunawasilisha, miongoni mwa mambo mengine, kwamba uwiano wa nafasi zinazozalishwa kama sehemu ya mchakato wa uundaji wa mfano zinaweza kutumika kufanya hitimisho moja kwa moja kuhusu makundi maalum ya demografia.

## Maneno Muhimu

Kipimo cha Likert, isimu, kiwango cha kuudhi, regresheni ya lojistiki ya ordinali, uigaji wa takwimu

## 1 Utangulizi

Katika miongo michache iliyopita, matumizi ya mbinu za takwimu katika uchunguzi wa lugha yamezidi kuwa ya kawaida, hata kanuni katika matawi mengi ya isimu (Gries 2015). Kutafuta mbinu gani ya takwimu kutumia inaweza kuwa kazi ya kutisha kidogo, kwa sababu asili ya jaribio, pamoja na dhana zinazohusiana na jaribio la takwimu, zinaweza kuzuia aina za majaribio yanayopatikana kwa mtafiti. Vigezo hivi, kwa hakika, pia vina athari moja kwa moja kwenye aina za uchambuzi na tafsiri ya matokeo ambayo yanaweza kufanywa.

Aina kadhaa za uchambuzi hutumika kwa kawaida katika uchambuzi wa isimu, ikiwa ni pamoja na matumizi ya takwimu za maelezo, majaribio ya ukaribu wa kufaa, muundo wa kigawo kimoja, na uigaji wa mstari (angalia, kati ya wengine, Baayen 2019; Eddington 2015; Gries 2013). Hata hivyo, matumizi ya uigaji wa lojistiki uliojumlishwa (yaani, wa athari iliyochanganywa), ambao huzingatia vigezo vingi vya utabiri (yaani, vya kujitegemea) ili kutabiri thamani ya kigezo cha matokeo (yaani, kinachotegemea), hayajaenea sana. Kwa kuzingatia ukweli kwamba vipengele vya uzalishaji wa lugha (kuzungumza/kuandika) na utambuzi (kusikia/kusoma), pamoja na mitazamo kama vile kiwango cha kuudhi kwa neno, umuhimu unaotambuliwa wa neno, n.k., vinaweza kuwa matokeo ya mchanganyiko wa mambo, inatarajiwa kwamba matumizi ya mifano ya jumla inaweza kuwa zana muhimu ya takwimu kwa uchambuzi na tafsiri ya matukio ya lugha (Baayen & Linke 2020; Gries 2021). Hata hivyo, hii haiwezi kutumika kwa isimu tu, lakini pia kwa upana zaidi katika nyanja zingine za sayansi za kibinadamu za kidigitali. Kwa kuzingatia hili, tunachunguza matumizi ya aina moja maalum ya mfano wa jumla wa lojistiki, yaani, regresheni ya lojistiki ya ordinali ya odds limbikizi (OLR).

OLR ni jaribio la takwimu la kiparametriki ambalo linaelezea uhusiano kati ya kigezo cha matokeo cha mpangilio (yaani, data ya kategoria iliyopangwa), na kigezo kimoja au zaidi cha utabiri cha mpangilio, cha kategoria au cha kuendelea. OLR inakuruhusu kuamua ni ipi kati ya vigezo vyako vya utabiri vina athari yenye umuhimu wa kitakwimu kwa kigezo cha matokeo, pamoja na kuamua ni kwa kiwango gani modeli ya OLR inatabiri kwa usahihi kigezo cha matokeo, ukizingatia seti fulani ya vigezo vya utabiri. Mbali na kuamua mwingiliano wa vigezo na utabiri, OLR inaweza kutafsiriwa kwa urahisi kama uwiano wa odds, ambayo hutoa uwezekano wa tafsiri ya ziada kwa kutumia matokeo ya mifano ya OLR katika mazingira ya ulimwengu halisi (Friendly et al. 2015; Harrel 2015).

Ili kuchunguza uwezekano wa kutumia OLR katika utafiti wa lugha, tunatumia data iliyokusanywa kutoka kwenye mradi wa What The Swearword?! (WTS) mradi [1]. Moja ya malengo ya mradi huu ni kuamua viwango vya kuudhi kwa maneno ya matusi ya Kiafrikana (yaani, neno lolote au usemi ambao unaweza kuwa wa kuudhi kwa baadhi ya watumiaji katika muktadha fulani), ambayo inaweza kuwa muhimu kwa watengenezaji wa maudhui, kama vile waandishi, wachapishaji, watengenezaji wa filamu, nk.

Lengo la makala hii ni kuonyesha faida za OLR kwa aina hii ya uchunguzi. Kwa ajili ya utafiti huu wa kiuchunguzi na kwa madhumuni ya maelezo, tunapima kwa maneno mawili tu ya matusi yenye maana karibu, yaani feeks na helleveeg ('mwanamke mgomvi/mkorofi'), uhusiano kati ya taarifa za demografia, na matumizi yaliyoripotiwa na viwango vya maoni. Tunataka hasa kujibu maswali yafuatayo:

Je, OLR inaweza kutumiwa kutabiri matumizi, na mitazamo kuelekea maneno ya matusi?

Vigezo gani vya utabiri vina athari ya takwimu muhimu kwa matumizi ya, na mitazamo kuelekea maneno hayo mawili ya matusi?

Je, vigezo vya utabiri vyenye athari ya takwimu muhimu kwenye kigezo fulani cha matokeo ni sawa kwa maneno yanayofanana kwa maana?

Je, tafsiri ya uwiano wa odds inaweza kutumika kutoa ushauri wa vitendo kwa watengenezaji wa maudhui kuhusu maneno ya matusi?

Ili kujibu maswali haya, tunaanza kwa muhtasari mfupi wa data tunayotumia kwa madhumuni ya makala hii, ikiwa ni pamoja na majadiliano juu ya mbinu zetu za kuchagua sampuli na kukusanya data. Sehemu ya 3 inatoa muhtasari wa dhana nne za OLR, pamoja na mchakato wa kufuata kwa ajili ya ujenzi wa mfano wa OLR. Mchakato huu kisha unaonyeshwa kwa kina katika 4.1, kabla ya kutoa pia njia za kifupi za kuwasilisha matokeo katika 4.2. Tunaishia kwa majadiliano mafupi ya hitimisho zetu, pamoja na mawazo ya kazi ya siku zijazo.

## 2 Data ya maneno ya matusi

Tovuti ya mradi wa WTS (vloek.co.za) iliundwa na kuendelezwa kwa lengo kuu la kukusanya data kutoka kwa watumiaji, wakati wa kufanya majaribio na aina mbalimbali za tafiti, kura, maswali, na zana nyingine za ukusanyaji wa data. Wahojiwa wa kujitolea, waliopatikana kupitia sampuli ya fursa na sampuli ya mpira wa theluji (yaani, kupitia mitandao ya kijamii), wanapaswa kujiandikisha kama watumiaji ili kushiriki kama wahojiwa (waliojichagua wenyewe). Kufikia tarehe 21 Agosti 2021, kuna watumiaji 2,088 waliosajiliwa kwenye tovuti, ambao wote wana sifa ya kushiriki katika tafiti.

## 2.1 Demografia

Katika mchakato wa usajili, washiriki hutoa taarifa za demografia, pamoja na taarifa zilizoripotiwa na wenyewe kuhusu maono yao ya kidini, kisiasa na ya ulimwengu. Uchaguzi wa maswali haya na makundi yao unategemea tafiti sawa za kisaikolojia na kijamii (mfano Beers Fägersten 2007; Dewaele 2016; Janschewitz 2008; Jay 2000, 2020; Van Sterkenburg 2001; Vingerhoets et al. 2013) ambapo mahusiano ya takwimu kati ya moja au zaidi ya mambo haya yamehusishwa na matumizi ya na mtazamo wa maneno ya matusi. Taarifa zifuatazo, miongoni mwa nyingine, zinapatikana kwa washiriki wote katika utafiti huu (ikiwa na chaguzi za "nyingine" au "sijapenda kujibu" katika baadhi ya hali):

Kundi la umri (makundi matatu; ya mpangilio)

Jinsia (makundi manne; ya kinomino)

Jinsia (makundi matatu; ya kinomino) [2]

Mbari (makundi matano; ya kinomino)

Kundi la urefu (makundi manane; ya mpangilio)

Kiwango cha juu cha elimu (makundi 12, ya jina)

Kundi la mapato (makundi manane; ya mpangilio)

Mtazamo wa kidini (kipimo cha alama tano, kutoka si wa kidini kabisa, hadi wa kidini sana)

Mtazamo wa kisiasa (kiwango cha pointi tano, kutoka kiliberali sana, hadi kihafidhina sana)

Mtazamo wa dunia (unaohusiana na masuala ya maadili na kijamii; kiwango cha pointi tano, kutoka huru sana, hadi wahafidhina sana)

Kwa sababu ya njia yetu ya kuchagua sampuli na mtindo wake (mitandao ya kijamii, na tovuti), tulichukulia awali kuwa idadi yetu ya sampuli haitakuwa inawakilisha idadi ya jumla ya wasemaji wa Afrikaans, kwani kuna dhana fulani zilizopo kuhusu idadi hii. Haya ni pamoja na kwamba wao:

wana upatikanaji wa mara kwa mara wa kompyuta/kifaa cha mkononi, na muunganisho wa intaneti;

wana uwezo wa kiufundi (k.m., wanatumia mitandao ya kijamii);

wana nia ya lugha, na hasa maneno ya matusi au miiko mingine;

kwa sababu hiyo huenda wasikasirike kwa urahisi kwa maneno kama hayo na marufuku (ingawa huenda wasitumie na/au kukubali maneno kama hayo); na

hivyo wanajiona wenyewe kama wenye mwanga/wenye mawazo huru zaidi.

Dhana hizi zinathibitishwa tunapoangalia takwimu za maelezo ya makundi yaliyojibu hojaji kwa maneno mawili yanayoangaliwa (kwa feeks n = 133; kwa helleveeg n = 90). Asilimia ndogo tu ya waliojibu wana umri wa miaka 60 au zaidi (21.1% kwa feeks na 18.9% kwa helleveeg); kwa maswali yote mawili idadi ya watu wote ni weupe, na kuna wanaume wengi kuliko wanawake (tofauti na idadi ya watu wa Kiafrikana kwa ujumla [3]); na idadi ya watu ina elimu ya juu (64.7% ya waliojibu kwa feeks na 73.3% kwa helleveeg wana shahada ya chuo kikuu). Ingawa idadi yote ya watu kwa maswali yote mawili ni ya kidini kwa kiwango fulani, asilimia 7.5 tu (feeks) na 8.8% (helleveeg) ya waliohojiwa ndio wanaojitambulisha kama wahafidhina au wahafidhina sana.

Hivyo, wakati wa kutafsiri matokeo yoyote ya mradi huu, mtu anapaswa kuzingatia ukweli kwamba idadi ya watu waliochaguliwa haionyeshi jamii ya Afrikaans. Kwa hivyo, matokeo kama hayo yanapaswa kuonekana kama vipande binafsi vya ushahidi wa kimajaribio ambavyo vinapaswa kuthibitishwa na ushahidi mwingine, ili kupata picha kamili ya fumbo kubwa.

## 2.2 Ukusanyaji wa data zilizoripotiwa na wenyewe

Mojawapo ya aina kuu za utafiti mfupi wa mradi huu, ni utafiti wa neno moja (SWS), ambapo neno moja tu la matusi kwa kila utafiti hutolewa kwa washiriki waliosajiliwa. Lengo la SWSs ni kuweka kila moja fupi iwezekanavyo, ili kuzuia uchovu wa washiriki - "tukio lililoandikwa vizuri ambalo hutokea wakati washiriki wa utafiti wanapochoka na kazi ya utafiti na ubora wa data wanayotoa huanza kuzorota" (Lavrakas 2008). Dhana ni kwamba maneno mengi zaidi yangeshughulikiwa katika kipindi cha muda, kuliko kama idadi ile ile ya maneno ingewasilishwa kwa washiriki katika kikao kimoja.

Kwa hiyo, washiriki hawahitajiki kujaza maswali kuhusu maneno yote, bali wale tu ambao wanataka kushiriki, na/au ambao wana muda wa kufanya hivyo. Maana ya njia hii ya sampuli ni kwamba hatuwezi kudhani kwamba (a) data kwa kila neno ni huru (kwa sababu baadhi ya wahojiwa huenda wakajibu maswali yote ya SWS); au (b) majibu ni kutoka kundi moja la sampuli (kwa sababu baadhi ya wahojiwa huenda hawakujibu maswali yote ya SWS). Hata hivyo, kutathmini faida na hasara za njia hii ya kuchagua si lengo la makala hii, bali itachambuliwa katika utafiti wa baadaye.

Ili kuifanya iwe rahisi iwezekanavyo kwa washiriki, wanapaswa kuripoti wenyewe matumizi yao ya, na mitazamo yao kuhusu neno fulani kwenye viwango vya aina ya Likert, ambavyo kwa kawaida hutumika kukusanya data za ubora kwa njia inayotoa thamani za kiasi, hivyo kufanya uchambuzi wa takwimu wa data uwezekane (Dubois 2013). Kwa utafiti huu, kiwango cha pointi 9 kilitumika, ambapo alama tu za mwisho mbili za ncha zimeainishwa kwa maelezo; hii inathibitisha dhana kwamba kuna umbali sawa kati ya kila nukta kwenye kiwango hicho (Endresen & Janda 2017). Wahojiwa wanatakiwa kuripoti hukumu zao juu ya kila moja ya maswali yafuatayo nane:

1. Unasema au kuandika neno mara ngapi? (Kamwe … Mara nyingi sana)

2. Unasikia au kusoma neno mara nyingi kadiri gani? (Kamwe … Mara nyingi sana)

3. Wewe binafsi unaona neno hilo kuwa lenye kuudhi kadiri gani? (Hata kidogo … Sana)

4. Neno kwa watu kwa ujumla ni mwiko au halikubaliki kwa kadiri gani? (Hakuna kabisa … Sana)

5. Kwa kiwango gani neno lina mzigo wa kihisia kwako? (Hasi sana … Chanya sana)

6. Jinsi neno lilivyo maarufu? (Hata kidogo … Sana)

7. Unajua vizuri kiasi gani maana ya neno? (Hakuna kabisa ... Vizuri sana)

8. Je, neno lililotumika linawahusu wanaume tu, wanaume na wanawake, au wanawake tu? (Wanaume pekee … Wanawake pekee)

Majibu ya kila moja ya maswali haya yanachukuliwa kama vigezo vya matokeo, wakati data za demografia zinachukuliwa kama vigezo vya utabiri. Dhana tete ni kwamba sababu moja au zaidi za idadi ya watu (kama vile umri, au maoni ya kisiasa) zitakuwa na athari ya kitakwimu juu ya matumizi ya, au mitazamo kuelekea maneno ya matusi (ona Beers Fägersten 2007; Dewaele 2016; Janschewitz 2008; Jay 2000, 2020; Van Sterkenburg 2001; Vingerhoets et al. 2013).

## 3 Uchambuzi wa OLR

Uchambuzi wa OLR ni jaribio la takwimu la parametric linalotumika kubaini kama kigezo cha utabiri kimoja au zaidi kina athari ya takwimu muhimu kwenye kigezo cha matokeo, na jinsi modeli inavyoweza kutabiri thamani ya kigezo cha matokeo kwa usahihi, ukizingatia seti ya vigezo vya utabiri (Friendly et al. 2015; Harrel 2015; Laerd Statistics 2015). OLR ina dhana nne zinazohitaji kuzingatiwa ili kubaini kama ni njia sahihi ya takwimu kwa utafiti fulani.

Dhana mbili za kwanza zinahusiana na muundo wa utafiti na vipimo vilivyochukuliwa. Dhana ya kwanza inahitaji kuwa na kigezo kimoja cha matokeo cha mpangilio. Dhana ya pili inasema kwamba unapaswa kuwa na vigezo vya utabiri moja au zaidi ambavyo ni endelevu, vya kikundi, au vya mpangilio. Inabainishwa kwamba vigezo vya utabiri vya mpangilio vinachukuliwa kuwa vya kikundi (yaani, vinapoteza tofauti zozote za mpangilio wa ndani kama sehemu ya mchakato wa uundaji wa mfano).

Dhana zilizobaki mbili zinahusiana na jinsi data inavyolingana na mfumo wa OLR ili kutoa matokeo ya majaribio sahihi. Dhana ya tatu inasema kwamba haipaswi kuwa na multicollinearity (uhusiano mkubwa) kati ya vigezo viwili au zaidi vya utabiri endelevu. Hii inamaanisha kwamba ikiwa vigezo viwili vya utabiri endelevu vina uhusiano mkubwa, matokeo hayawezi kutafsiriwa kwa usahihi, kwani haitakuwa na uwezekano wa kubaini kigezo gani kati ya vigezo hivyo viwili vya utabiri vinachangia katika maelezo ya kigezo cha matokeo. Dhana ya nne, ambayo ni dhana msingi ya OLR, inasema kwamba lazima uwe na odds sawia, ambayo inamaanisha kwamba kila kigezo cha utabiri kina athari sawa katika kila mgawanyo wa makundi limbikizi katika kigezo cha matokeo cha mpangilio.

Kwa kufuata mchakato uliopendekezwa na Laerd Statistics (2015), hatua ya kwanza ya mchakato wa ujenzi wa mfano wa OLR ni kuhakikisha kuwa data inafuata dhana za jaribio. Dhana ya kwanza inahitaji kigezo cha matokeo ambacho ni cha mpangilio. Ingawa majaribio ya kiparametriki, kama vile OLR, yametumika sana kwa data ya aina ya Likert katika masomo mengine mbalimbali (k.mf. Zhou et al. 2009), kuna baadhi ya kutokubaliana ndani ya jamii juu ya ikiwa vipimo vya aina ya Likert ni vigezo halisi vya mpangilio, na kwa maana ikiwa majaribio ya kiparametriki kama vile OLR ni halali kutumia katika kesi kama hizo (Endresen & Janda 2017). Hata hivyo, Endresen & Janda (2017) wanaonyesha kuwa kwa data ya aina ya Likert, matokeo ya majaribio ya parametric na nonparametric yana matokeo yanayolingana. Kwa kuzingatia hili, tunadhani kuwa data ya aina ya Likert ni kweli ya mpangilio, na kuwa aina hii ya uchambuzi wa parametric ni halali. Kufuata dhana ya pili na ya tatu ni rahisi zaidi kuthibitisha, kwani vigezo vyote vya utabiri (yaani, taarifa za demografia) ni vya mpangilio au vya kikundi.

Kuhakikisha kufuata dhana ya nne kunaweza kupimwa kwa urahisi katika pakiti ya takwimu kama SPSS kwa kutumia "Test for parallel lines". Uchunguzi huu (unaojulikana pia kama uchunguzi wa uwiano wa uwezekano kamili) unalinganisha ubora wa mfano wa odds za uwiano na mfano wa odds za mkusanyiko bila dhana ya odds za uwiano. Ikiwa dhana hii itafikiwa, thamani ya Chi-square ya mfano itakuwa ndogo na isiyo na umuhimu wa takwimu (p > 0.05). Vigezo vyovyote vinavyokiuka dhana hii vinapaswa kufutwa kutoka kwenye mfumo wa OLR.

Baada ya kuondoa vigezo vyote vya utabiri vinavyokiuka dhana yoyote, OLR inafanywa, kwa kutumia pakiti takwimu inayofaa (SPSS katika kesi yetu). Jaribio la OLR hutoa matokeo matatu muhimu ya jaribio ambayo yanapaswa kuchunguzwa kabla ya kuchunguza seti kamili ya makadirio ya vigezo vya mfano:

1. jaribio la ukaribu wa kufaa kwa kutumia tofauti (deviance), ambalo linaonyesha ikiwa mfumo unafaa vizuri kwa data, ambapo thamani kubwa zaidi ni ishara zaidi ya ukaribu mzuri;

2. jaribio la jumla (jaribio la uwiano wa uwezekano [4]), ambalo linaonyesha kama mfumo unatabiri kigezo cha matokeo kwa ufanisi zaidi wa takwimu kuliko mfumo wenye kikatizo tu (yaani, mfumo ambao hauzingatii vigezo vya utabiri); na

3. athari za vigezo tofauti vya utabiri, kwa kuangalia takwimu za mtihani wa Wald χ 2 na umuhimu wa takwimu zinazohusiana (ambapo p < 0.05).

Kisha, kulingana na umuhimu wa takwimu wa ulinganifu wa mfano, na athari ya vigezo vya utabiri tofauti katika mfano, vigezo vya utabiri ziada ambavyo wazi wazi havina athari kwenye kigezo cha matokeo, vinaweza kuondolewa – yote ili kurahisisha mfano, na kuboresha ulinganifu wa mfano. Kwa hivyo, ukizingatia matokeo, mtu anaweza kutoa ripoti ya mfano kama ilivyo, au kujaribu kuboresha mfano kwa kuchagua tu sehemu ya vigezo vya utabiri ili kuona kama kuna uboreshaji wowote katika ulinganifu wa jumla wa mfano. Hata hivyo, uangalifu unapaswa kuchukuliwa, kwani mara nyingi kuna athari za kati-vigezo, ambazo zinaweza kumaanisha kuwa mchanganyiko wa vigezo vya utabiri (k.m. jinsia pamoja na umri) unaweza kuunda ulinganifu bora wa mfano, hata kama moja ya vigezo hivi vya utabiri haina athari yenye umuhimu wa takwimu kwenye kigezo cha matokeo.

Hatua ya mwisho katika mchakato huo ni kutafsiri makadirio ya parameta za vigezo vya utabiri kwa kila kategoria ya vigezo vya utabiri, na umuhimu wao. Utafsiri huu unapaswa kutoa ufahamu wa athari maalum ya kila kategoria ya kigezo hicho cha utabiri kwenye kigezo cha matokeo.

## 4 Vielelezo

## 4.1 Mfano wa kina wa mchakato wa OLR

Kwa madhumuni ya kuonyesha mchakato ulioelezewa katika sehemu iliyotangulia, tunachagua moja ya maneno, feeks, na kigezo cha matokeo, Kiwango cha mwiko (“Je, neno hilo ni la mwiko au lisilokubalika kijamii kwa watu kwa ujumla?”), kama mfano wa matumizi wa mchakato mzima. Mifano mingine, yenye ufupi zaidi, ya matokeo inatajwa katika sehemu 4.2.

Jedwali 1: Jaribio la athari za mfano: Kiwango cha mwiko cha "feeks"

p05-01.png

## Hatua ya 1: Tambua kama data inafuata dhana za jaribio la OLR

Kwa kuwa kigezo cha matokeo ni cha mpangilio (yaani, data kwenye kiwango cha Likert cha pointi 9), na vigezo vyote vya utabiri ni vya kikundi, dhana tatu za kwanza za OLR zinafuatwa. Kwa dhana ya nne, vigezo vyote vya utabiri vinachunguzwa kwa ukiukwaji wa dhana ya uwiano wa odds sawia. Kwa neno feeks na kigezo cha matokeo cha kiwango cha mwiko, vigezo vinne vya utabiri vinakiuka dhana ya odds sawia, yaani Elimu, kipato, mtazamo wa dini, na mtazamo wa dunia. Vigezo tano havikiuki dhana hii, na hivyo vitabaki katika modeli ya awali ya OLR.

## Hatua ya 2: Fanya OLR na kagua matokeo

Kwa kigezo cha matokeo cha Kiwango cha mwiko na vigezo vitano vya utabiri, jaribio la ulinganifu la deviance lilionyesha ulinganifu mzuri wa data iliyozingatiwa χ 2 (748)=408.662, p=.546, na jaribio la uwiano wa uwezekano linatabiri kwa umuhimu wa kitakwimu kigezo cha matokeo zaidi ya mfano wenye konstanti tu, χ 2 (20)=39.284, p=.006. Athari za mfano zilizotolewa na OLR, zilizoonyeshwa katika Jedwali 1, zinaonyesha kuwa tatu kati ya vigezo vina athari kubwa ya takwimu kwenye matokeo ya vigezo, Jinsia (p=.001), Urefu (p=.042) na mtazamo wa kisiasa (p=.025). Umri (p =.188) na Nchi (p =.060) hazionyeshi athari muhimu za takwimu kwenye matokeo ya mabadiliko, ingawa Nchi inahusika na takwimu nyingi.

Hatua ya 3 (hiari): Ondoa vigezo vya utabiri visivyohusiana ili kurahisisha mfano na kuboresha ulinganifu wake; katika kesi ya kiwango cha mwiko cha feeks, tuliondoa vigezo visivyonyesha athari yenye umuhimu wa takwimu (Umri na Nchi), lakini hii ilipunguza ulinganifu wa mfano (p=.010). Kwa hivyo, kuweka vigezo vyote vitano kulizalisha ulinganifu wenye umuhimu wa takwimu zaidi kwa data iliyozingatiwa. Hii inawezekana zaidi kutokana na ukweli kwamba kuna mwingiliano kati ya makundi ya vigezo vya utabiri, kwa mfano kujumuisha Umri na Jinsia, ambayo inachangia ulinganifu wa jumla wa mfano.

Jedwali 2: Jedwali la makadirio ya vigezo (lililofupishwa): Kiwango cha mwiko cha "feeks"

p06-01.png

Hatua ya 4: Tafsiri matokeo kwa kulinganisha makadirio ya vigezo, na kubainisha uwiano wa nafasi kwa thamani za vigezo maalum vya utabiri

Jedwali 2 linatoa muonekano mfupi wa habari muhimu zaidi kutoka kwenye jedwali la makadirio ya vigezo kwa makundi mawili ya vigezo, yaani. Jinsia na mtazamo wa kisiasa. Jedwali linajumuisha thamani za beta, Wald χ, umuhimu, na uwiano wa nafasi (Exp(B)).

Kwa kuwa tumethibitisha kuwa mfano wa OLR wa kiwango cha mwiko cha feeks unalingana na data iliyozingatiwa, sasa tunaweza kufafanua taarifa katika jedwali la makadirio ya vigezo kwa athari kati ya makundi maalum ya wahojiwa na kigezo cha matokeo.

Kumbuka kuwa OLR inaelezea makadirio ya vigezo kwa kutumia kikundi kimoja cha marejeleo (yaani, mojawapo ya makundi chini ya kigezo). Kwa kila kigezo cha utabiri, kikundi kimoja kinachaguliwa kama kikundi cha marejeleo, na hakuna thamani za beta au umuhimu zinazohesabiwa kwa kikundi kilichochaguliwa hicho; katika Jedwali 2 hizi ni Jinsia: Mwanamke, na Siasa: Liberal. Thamani ya Exp(B) inawakilisha uwiano wa nafasi, yaani, nafasi kwamba kikundi hicho kitatoa alama kubwa zaidi (thamani kubwa kuliko 1), au alama ndogo zaidi (thamani ndogo kuliko 1). Kama mfano: Kwa neno feeks, nafasi kwamba mwanamume atatoa alama ndogo ya Likert kuliko mwanamke, ni mara 3.34 (1/.299), ambayo ni athari yenye umuhimu wa takwimu, χ (1)=11.191, p=.001. Kwa maneno mengine, tunaweza kutarajia kwamba wanawake watalipa neno feeks alama ya juu zaidi ya mwiko kuliko wanaume.

Mfano mwingine: Uwezekano wa watu ambao ni Liberali sana kutoa alama ya chini ya Likert kuliko watu ambao ni Liberali, ni mara 3.85, pia athari yenye umuhimu wa takwimu, χ (1)=8.769, p=.003. Kinyume chake, wahojiwa wenye mawazo ya kihafidhina kisiasa wana uwezekano mara 1.56 zaidi wa kutoa alama ya juu kuliko wahojiwa wenye mtazamo wa kiliberali, lakini hii si athari yenye umuhimu wa takwimu (p=.523).

Katika sehemu inayofuata tunatumia mchakato huo huo kwa vigezo viwili vya matokeo kwa feeks na helleveeg, kuonyesha jinsi matokeo yanavyoweza kuripotiwa kwa ufupi zaidi. Pia tunaonyesha tafsiri zaidi za matokeo hayo.

## 4.2 Mifano fupi ya matokeo

Kutokana na maneno mawili, feeks na helleveeg, na vigezo nane vya matokeo, jumla ya mifano 16 ya OLR inawezekana. Kwa kuwa lengo la makala hii ni kuonyesha uwezekano wa kutumia mifumo ya OLR kwa aina hii ya utafiti, na kwa ufupi, tunaripoti juu ya majaribio na mchakato wa OLR kwa vigezo viwili vya matokeo tu, yaani:

Ni mara ngapi unasikia au kusoma neno? (Kusikia/Kusoma)

Neno hilo linajitokeza kwa kiasi gani? (Kujitokeza)

Kama ilivyojadiliwa katika sehemu iliyotangulia, dhana tatu za kwanza za OLR hazikiukwi, kwani vigezo vya matokeo vyote ni data za aina ya Likert, na vigezo vyote vya utabiri ni vya kategoria. Kuhusu dhana ya nne, vigezo vyote vinachunguzwa kwa ukiukwaji wa dhana ya odds sawia. Kwa vigezo vyote viwili vya matokeo, katika maneno yote mawili, vigezo vingi vilikiuka dhana ya odds sawia, na hivyo havikuweza kujumuishwa katika sehemu iliyobaki ya mchakato. Muhtasari wa vigezo vilivyobaki vya utabiri kwa kila kigezo cha matokeo kwa maneno yote mawili umetolewa katika Jedwali 3.

Jedwali 3: Vigezo vya utabiri vilivyobaki baada ya kupima dhana ya odds sawia

p07-01.png

Jambo la kwanza kukumbuka kutoka jedwali hili, ni kwamba hakuna seti ya jumla ya vigezo vya utabiri ambavyo vinafuata dhana ya odds sawia kwa maneno yote mawili katika vigezo viwili vya matokeo. Kwa hivyo, mifano tofauti na uteuzi wa vigezo ni lazima kwa kila neno la matusi, na kwa kila kigezo cha matokeo.

Pia kumbuka kuwa vigezo vyote vya utabiri kwa helleveeg vinakiuka dhana ya odds sawia kwa kigezo cha matokeo cha Kusikia/Kusoma. Hii inatokana na ukweli kwamba usambazaji wa alama zilizowekwa unapinda sana, na 74.4% walitoa alama ya 1 au 2 kwenye kiwango, ikionyesha kwamba hawakusoma au kusikia neno hilo kamwe au mara chache sana. [5] Kwa feeks, kinyume chake, kuna usambazaji sawa zaidi kwenye alama mbalimbali za kiwango, na kati ya 9% na 15.3% ya majibu yakiwa kwenye 7 ya alama 9 za kiwango. Ingawa hakuna dhana ya asili kuhusu usambazaji wa data kwa OLR, katika hali ambapo usambazaji unapinda sana kwenye kigezo cha matokeo, ni uwezekano kwamba vigezo vyote vya utabiri vitakiuka dhana ya odds sawia, au kwamba mfumo uliotokana hautakuwa bora zaidi kwa kiwango cha takwimu kuliko mfumo wenye konstanti tu.

Kutokana na vigezo hivi vilivyobaki vya utabiri, kwanza tunaunda mifano ya OLR ambayo inajumuisha vigezo vyote vya utabiri ambavyo ni halali kwa mtihani wa OLR. Kisha tunakagua majaribio matatu ya kwanza ya takwimu ili kubaini (a) ulinganifu; (b) kama mfano unafanya kazi vizuri zaidi kwa maana ya takwimu kuliko mfano wenye konstanti tu; na (c) athari za vigezo tofauti vya utabiri kwenye vigezo vya matokeo ni zipi.

Sehemu ndogo zifuatazo hutoa matokeo kwa maneno feeks na helleveeg kwa vigezo viwili vya matokeo, ambapo tu mfano bora kwa kila kigezo cha matokeo unaelezewa na kufasiriwa. Lengo ni kuonyesha kwamba mchakato wote wa takwimu unaweza kuandikwa kwa ufupi zaidi kwa kila seti ya vigezo vya matokeo na vigezo vya utabiri.

## Feeks

Uchambuzi wa OLR ulifanywa ili kubaini athari ya Urefu, Elimu, Maoni ya Kidini, na Maoni ya Kisiasa juu ya mara ngapi washiriki walisikia au kulisoma neno feeks. Kulikuwa na nafasi sawia kulingana na jaribio kamili la uwiano wa uwezekano linalolinganisha mfano wenye vigezo vya mahali vinavyobadilika, χ 2 (154)=175.326, p=.115. Ingawa jaribio la ulinganifu la deviance lilionyesha kuwa mfano ulikuwa na ulinganifu mzuri wa data iliyozingatiwa, χ 2 (866)=478.641, p=1.00, mfano wa mwisho haukuwa na uwezo wa kutabiri kigezo cha matokeo kwa kiwango cha takwimu kinachozidi mfano wenye konstanti tu, yamkini kwa sababu ya kiwango cha juu cha seli tupu kwa mchanganyiko wa vigezo vya utabiri (> 50%) [6]. Mifano mbalimbali yenye vigezo vichache, ambayo hupunguza kiwango cha seli tupu, pia haikuboresha ukaribu wa mfano wa jumla kwa kiasi kikubwa.

Kuhusu kujitokeza kwa feeks, OLR ilifanywa ili kubaini athari za mtazamo wa kidini [7]. Uchunguzi kamili wa uwiano wa uwezekano ulionyesha kuwa kulikuwa na uwezekano wa uwiano, χ 2 (28) = 17.670, p =.934, wakati utafiti wa ubora wa ulinganifu pia ulionyesha kuwa mfano ulikuwa na ulinganifu mzuri wa data iliyochunguzwa, χ 2 (28) = 18.601, p =.664. Mfano wa jumla ulitabiri kwa umuhimu wa kitakwimu kigezo cha matokeo zaidi ya mfano wenye konstanti tu, χ 2 (4)=18.049, p=.001. Uwezekano wa wahojiwa kupata alama ya umaarufu chini ya wahojiwa wa dini ni muhimu kwa takwimu kwa makundi mawili: wastani wa kidini, mara 2.81, (p =.030), na si kidini kabisa, mara 4.30 (p =.001). Uwezekano kwamba washiriki wa kidini sana wangepima feeks juu zaidi kwenye kiwango cha Likert, ni mara 1.41, lakini si muhimu kwa takwimu (p=.425). Matokeo kutoka kwa mfano huu yanaonyesha kwamba watu wenye imani kubwa zaidi wana uwezekano mkubwa wa kupata neno feeks linalojitokeza wakilinganishwa na watu wenye imani kidogo.

## Helleveeg

Kwa kuwa hakuna kigezo kilichokidhi dhana ya odds sawia kwa kigezo cha Kusikia/Kusoma, OLR ilifanywa tu kwa Kujitokeza ili kubaini athari za vigezo vilivyoorodheshwa katika Jedwali la 3. Mfano wa kwanza, ambao ulijumuisha vigezo sita vyote, haukuutabiri kigezo cha matokeo kwa umuhimu wa kitakwimu zaidi ya mfano wenye konstanti tu, χ 2 (26)=38.909 na p=.05. Kwa kuondoa kigezo cha utabiri chenye athari ndogo zaidi, Jinsia, mfano uliboreshwa, χ 2 (25)=38.895, p=.038, na ulitabiri kigezo cha matokeo kwa umuhimu wa kitakwimu zaidi ya mfano wenye konstanti tu. Kati ya vigezo vya utabiri, Umri ulichukua sehemu kubwa zaidi ya data: washiriki waliokuwa kati ya umri wa miaka 40 na 59 walikuwa na uwezekano mara 4.54 wa kugundua helleveeg kuwa na uonekano mkubwa, kuliko watu waliozidi umri wa miaka 60, athari yenye umuhimu wa takwimu (p=.019). Ingawa uwezekano wa watu walio chini ya umri wa miaka 40 ni mara 1.47 zaidi kuona neno hilo likijitokeza zaidi, athari hii si ya maana kwa takwimu (p=.539).

## 5 Hitimisho

Katika makala hii, tumethibitisha kuwa OLR inaweza kuunda mifano ambayo, katika baadhi ya matukio, inatabiri kigezo cha matokeo kwa ufanisi wa takwimu zaidi ya mfano wenye konstanti tu. Kwa kutumia data kutoka maswali matatu kwa maneno mawili, OLR ilikuwa na uwezo wa kutambua vigezo vya demografia ambavyo vina athari muhimu kitakwimu kwenye kiwango cha Likert kwa maswali hayo matatu. Hata hivyo, vigezo vya idadi ya watu ambavyo vina athari kubwa ya takwimu hutofautiana kwa maswali tofauti, na maneno tofauti. Hii ni sehemu kutokana na ukweli kwamba vigezo tofauti vya utabiri vinakiuka dhana kuu ya nafasi sawa na hivyo havikuweza kujumuishwa katika mfano wa OLR. Tulihitimisha kuwa ni muhimu kufanya upimaji wa kina wa kufuata dhana nne za OLR kwa vigezo vyote vya utabiri, ili kuhakikisha kuwa mfano wa OLR ni halali.

Zaidi ya tofauti katika vigezo vya utabiri kwa maswali na maneno tofauti, tuligundua pia kwamba idadi tofauti ya vigezo inahitajika ili kupata muundo bora zaidi wa data. Katika baadhi ya hali, kama vile kujitokeza kwa feeks, kigezo kimoja cha utabiri kilitengeneza mfumo bora zaidi, wakati vigezo vitano vilihitajika kwa mfumo wa kiwango cha mwiko wa feeks.

Kwa kuzingatia ukweli kwamba vigezo vinavyofanana havina athari muhimu kwa maneno tofauti, tulihitimisha kwamba aina yetu ya data na mbinu za sampuli haziruhusu kulinganisha moja kwa moja matokeo ya OLR au mifano ya maneno tofauti – angalau katika hatua hii ya utafiti wetu. Hii inaweza pengine kuwa kutokana na masuala mawili:

1. Data ya maneno hayo mawili ilikusanywa kutoka kwa makundi mawili tofauti ya sampuli, lakini yanayoweza kuingiliana. Tunatarajia kwa hisia ya kawaida kwamba kutakuwa na miingiliano mikubwa zaidi ya vigezo vya utabiri (k.m., tunaweza kutarajia kwamba watu wa kidini sana watayapima maneno mengi ya matusi kuwa ya kuudhi zaidi kuliko watu ambao labda si wa kidini sana).

2. Nyanja za kisemantiki za maneno ya matusi tofauti pia zinaweza kucheza jukumu. Maneno ya matusi yanayofanana karibu hutoka kwenye uwanja mmoja wa semantiki (k.mf. DINI) na tunaweza kutarajia kuwa viwango vyao vya mwiko vitategemea vigezo vinavyofanana vya utabiri.

Kwa kuwa hatujashuhudia matarajio haya katika matokeo yaliyotangulia, tutahitaji kuchunguza jinsi ya kushughulikia matatizo haya katika utafiti wa siku zijazo. Majaribio mengine ya takwimu au ya ziada yatahitajika kwa uwezekano mkubwa ili kuruhusu kulinganisha moja kwa moja vigezo vya matokeo kwa maneno tofauti (angalia Van Huyssteen & Eiselen, 2021).

Kutokana na mifano ya OLR ambayo imeundwa kwa maswali na maneno husika, tumeonyesha kwamba uwiano wa odds ambao umezalishwa kama sehemu ya utaratibu wa utengenezaji wa mifano, unaweza kutumiwa kutoa hitimisho la moja kwa moja kuhusu makundi maalum ya idadi ya watu. Kwa mfano, ni uwezekano gani kwamba wanawake watahesabu feeks kama mwiko zaidi kuliko wanaume, au kwamba watu walio chini ya umri wa miaka 60 wataona helleveeg linajitokeza zaidi kuliko washiriki wakubwa.

Ingawa haya ni matokeo yenye kutia moyo kwa kutumia OLR kuchunguza matumizi ya, na mitazamo kuelekea maneno ya matusi, masuala kadhaa ambayo bado hayajatatuliwa yanahitaji kushughulikiwa ili kuamua ni kwa kadiri gani aina hii ya uigaji inafanya kazi kwa ufanisi kwa aina hii ya data. Pamoja na mambo tayari yaliyotajwa hapo juu, haya ni pamoja na:

utumikaji wa uigaji wa OLR kwa maneno mengine ya matusi yanayotumika mara nyingi zaidi na yanayojulikana zaidi;

jinsi ukubwa wa sampuli na usambazaji wa demografia kunavyoathiri ubora wa maelezo ya mfano;

jinsi usambazaji wa data unavyoathiri uwezo wa mifano kutambua athari za vigezo;

michoro ya modeli inayofanya data na matokeo yawe rahisi kupatikana kwa wachapishaji na waandishi; na

ikiwa mifano itakuwa viashiria vinavyotumika zaidi au kidogo vya athari ya vigeu kwenye viwango vidogo vya Likert, kama vile kiwango cha pointi 3 au 5.

## Maelezo

[1] Muhtasari kamili wa mradi huu umetolewa katika makala nyingine (iliyotumwa kuwasilishwa) katika mkutano huu. Angalia Van Huyssteen, 2021.

[2] Swali ni: "Je, unajitambulisha na kikundi fulani au zaidi cha jinsia?", na chaguzi Ndiyo, Hapana, Hauna nia ya kujibu. Ikiwa mshiriki anachagua Ndiyo, anaweza kueleza kikundi gani.

[3] uwiano wa kiume:kike kwa maneno yote mawili ulikuwa 57:43. Kwa idadi ya watu wa Afrika Kusini kwa ujumla, uwiano katika sensa ya 2011 ulikuwa 49:51. Kulingana na data katika Kituo cha Uchambuzi wa Hatari (2020), tunaweza kuhesabu kuwa kati ya jumla ya idadi ya watu weupe katika Afrika Kusini, 29.8% ya wanaume na 31.5% ya wanawake wanaamini Afrikaans kuwa lugha yao ya kwanza.

[4] Majaribio mawili tofauti ya uwezekano yanafanywa kama sehemu ya mchakato wa OLR, na hayapaswi kuchanganyikiwa na kila mmoja. Ya kwanza, inayojulikana kama mtihani kamili wa uwiano wa uwezekano, ni mtihani wa dhana kwa odds sawia; ya pili huamua ulinganifu wa mfano kamili.

[5] Hii inathibitishwa na data kutoka kwa korasi zote kwenye VivA-KPO (2021): usambazaji feeks:helleveeg ni 93:7 kwa kila mia ya mifano.

[6] Seli tupu katika muktadha huu inahusu mchanganyiko wa vigezo vya utabiri bila wahojiwa, kwa mfano mtu ambaye ni mrefu kuliko 199cm (Urefu), ana elimu ya udaktari (Elimu), ni mwenye imani kali sana (Kidini), na ni mwenye mawazo ya kisiasa ya kushoto sana (Maoni ya kisiasa). Viwango vya juu vya seli hizi tupu, ambazo hakuna taarifa za takwimu zinazopatikana kuzihusu, vinaweza kuwa na athari mbaya kwa ubora wa mfano na kwa kawaida hutokea ikiwa kikundi cha sampuli ni kidogo kiasi, na idadi kubwa ya vigezo, yenye idadi kubwa ya makundi, imejumuishwa katika mfano.

[7] Aina za mtazamo wa kidini ni: Si kidini kabisa; Si kidini hasa; Kidini cha wastani; Kidini; Kidini sana. Wahojiwa pia walikuwa na chaguo la kutaja kitu kingine, au kuchagua kutojibu swali.

## Shukrani

Utafiti huu unafadhiliwa kwa sehemu na SuidAfrikaans Akademie vir Wetenskap en Kuns, na kwa sehemu unawezekana kupitia makubaliano ya kubadilishana na BlueTek Computers, Afrikaans.com, na WatKykJy.co.za.

Idhini ya maadili ya mradi wa utafiti ilipatikana kupitia Kamati ya Maadili ya Language Matters ya Chuo Kikuu cha North-West (nambari ya maadili: NWU-00632-19-A7).

Mwandishi wa pili ni mkurugenzi wa kampuni isiyo ya faida Viridevert NPC (nambari ya usajili wa CIPC: 2016/411799/08), ambaye anamiliki na kusimamia tovuti vloek.co.za. Tovuti hii ilibuniwa hasa kwa ajili ya mradi huu, na mgongano wa maslahi huu umethibitishwa na Chuo Kikuu cha North-West.

Tungependa kumshukuru Jaco du Toit (NWU) kwa msaada wake kwa kutayarisha data. Pia tunashukuru Adam Lund (Laerd Statistics) kwa kutoa mapendekezo ya OLR kwa aina yetu ya data.

Hakuna matokeo na/au maoni yaliyomo katika makala haya yanayoweza kuhusishwa na watu au mashirika yaliyotajwa hapo juu.

## Marejeo

Baayen, RH 2008, Analyzing linguistic data: A practical introduction to statistics using R, Cambridge University Press, Cambridge

Baayen, RH & Linke, M 2020, 'Generalized Additive Mixed Models', in Paquot, M & Gries, ST (eds.) A Practical Handbook of Corpus Linguistics, Springer Nature, Cham, pp. 563-591.

Beers Fägersten, K 2007, A sociolinguistic analysis of swearword offensiveness, Universität des Saarlands, Saarbrücken, view 16 August 2021, <https://www.researchgate.net/publication/265009714_A_sociolinguistic_analysis_of_swearwor d_offensiveness>.

Centre for Risk Analysis 2020, Socio-Economic Survey of South Africa, Melville, view 16 August 2021, <https://cra-sa.com/products/socio-economic-survey/2020>.

Dewaele, J-M 2016, 'Self-reported frequency of swearing in English: do situational, psychological and sociobiographical variables have similar effects on first and foreign language users?', Journal of Multilingual and Multicultural Development, vol. 38, no. 4, pp. 330-345.

Dubois, D 2013, 'Statistical reasoning with setvalued information: Ontic vs. epistemic views', in Borgelt, C, Gil, MA, Sousa, JMC, & Verleysen, M (eds.) Towards Advanced Data Analysis by Combining Soft Computing and Statistics, Springer, Berlin, pp. 119–136.

Eddington, D 2015, Statistics for linguists: a step-by-step guide for novices, Cambridge Scholars Publishing, Newcastle upon Tyne.

Endresen, A & Janda, LA 2017, 'Five statistical models for Likert-type experimental data on acceptability judgments', Journal of Research Design and Statistics in Linguistics and Communication Science, vol. 3, no. 2, pp. 217–250. https://doi.org/10.1558/jrds.30822.

Friendly, M, Meyer, D & Zeileis, A 2015, Discrete Data Analysis with R: Visualization and Modeling Techniques for Categorical and Count Data, 1st edn, Chapman and Hall, Boca Raton.

Gries, ST 2013, Statistics for Linguistics with R: A Practical Introduction, 2nd edn, De Gruyter, Berlin.

Gries, ST 2015, 'Quantitative linguistics', in Wright, J. (ed.), International Encyclopedia of the Social and Behavioral Sciences, 2nd edn, Vol. 19, Elsevier, Oxford, pp. 725–732.

Gries, ST 2021, '(Generalized Linear) Mixed-Effects Modeling: A Learner Corpus Example', Language Learning, vol. 71, no. 3, pp. 757-798.

Harrel, FE 2015, Regression modeling strategies: with applications to linear models, logistic and ordinal regression and survival analysis, 2nd edn, Springer, Heidelberg.

Janschewitz, K 2008, 'Taboo, emotionally valenced, and emotionally neutral word norms', Behavior Research Methods, vol. 40, no. 4, pp. 1065-74.

Jay, T 2000, Why we curse: A neuro-psycho-social theory of speech, John Benjamins, Amsterdam.

Jay, T 2020, 'Ten issues facing taboo word scholars', in Nassenstein, N and Storch, A (eds.) Swearing and Cursing, De Gruyter Mouton, Berlin, pp. 37-52.

Laerd Statistics 2015, 'Ordinal logistic regression using SPSS Statistics', Statistical tutorials and software guides, view 16 August 2021, <https://statistics.laerd.com/>.

Lavrakas, PJ 2008, Encyclopedia of survey research methods (Vols. 1-0), Sage Publications, Thousand Oaks, doi: 10.4135/9781412963947.

Van Sterkenburg, PGJ 2001, Vloeken. Een cultuurbepaalde reactie op woede, irritatie en frustratie, 2nd edn, Sdu Uitgevers, The Hague.

Vingerhoets, AJJM, Bylsma, LM & De Vlam, C 2013, 'Swearing: A Biopsychosocial Perspective', Psychological Topics, vol. 22, no. 2, pp. 287-304.

VivA-KPO 2021, Virtual Institute for Afrikaans: Corpus Portal Comprehensive, view 19 August 2021, <http://viva-afrikaans.org>.

Van Huyssteen, GB 2021, 'Swearing in South Africa: Multidisciplinary research and scientific communication on language taboos', , 29 November to 3 December, DHASA, South Africa.

Van Huyssteen, GB, Eiselen, ER 2021, (In print), 'Oor feekse en helleveë [On shrews and harridans]', Tydskrif vir Geesteswetenskappe.

Zhou, F, Wu, D, Yang, X & Jiao, J 2008, 'Ordinal logistic regression for affective product design', IEEE International Conference on Industrial Engineering and Engineering Management, IEEE, pp. 1986-1990.
