> Machine translation (sw) of "A Corpus-based Survey of Four Electronic Swahili–English Bilingual Dictionaries" by Guy De Pauw, Gilles-Maurice de Schryver, Peter Waiganjo Wagacha, https://lexikos.journals.ac.za/pub/article/view/443, licensed Creative Commons Attribution 4.0 International (https://creativecommons.org/licenses/by/4.0/). Translation by Ernst van Gassen (Arktos AI Lab), made with open models (fix-qwen3.6-27b, glossary, madlad-7b, opus-mt, qwen3.6-27b); checked against the original by automated review, and sentences with errors were replaced by another open-model translation; not reviewed by a human; changes were made.

## Utafiti Unaotegemea Korasi wa Kamusi Nne za Kielektroniki za Lugha Mbili za Kiswahili–Kiingereza

Guy De Pauw, Gilles-Maurice de Schryver, Peter Waiganjo Wagacha

**Taasisi**  
Guy De Pauw, CLiPS — Language Technology Group, University of  
Antwerp, Antwerp, Belgium; and School of Computing and Informatics,  
University of Nairobi, Nairobi, Kenya (),  
Gilles-Maurice de Schryver, Department of African Languages and  
Cultures, Ghent University, Ghent, Belgium; Xhosa Department, University  
of the Western Cape, Bellville, Republic of South Africa; and TshwaneDJe  
HLT, Pretoria, Republic of South Africa (),  
and  
Peter Waiganjo Wagacha, School of Computing and Informatics, University  
of Nairobi, Nairobi, Kenya ()

## Muhtasari

Katika makala hii tunachunguza kamusi nne tofauti za kidijitali za lugha mbili kwa jozi ya lugha Kiswahili–Kiingereza. Tukisaidiwa na uchambuzi wa kimorfolojia unaotegemea data na kifaa cha kuainisha aina za maneno, tunapima kufunikwa kwa kamusi hizo kwenye korasi kubwa za lugha moja za Kiswahili. Katika mfululizo wa pili wa majaribio, tunachunguza jinsi kamusi hizo zinavyoweza kutumika kama zana katika maendeleo ya mfumo wa tafsiri ya mashine, kwa kutathmini kufunikwa kwa lugha mbili kwenye korasi ya sambamba ya SAWA. Wakati huo huo tunajaribu kuunganisha kamusi hizo kuwa hifadhi ya data ya kamusi iliyounganishwa na kulinganisha kufunikwa kwake na kile cha sehemu zake zilizounganishwa.

## Maneno Muhimu

leksikografia, tathmini, mofolojia, ulemishaji, korasi sambamba, ujifunzaji wa mashine, tafsiri ya mashine, KISWAHILI, KIINGEREZA

Samenvatting: Een corpusgebaseerde evaluatie van vier bilinguale elektronische woordenboeken Swahili–Engels. In dit artikel evalueren we vier verschillende elektronische woordenboeken voor het talenpaar Swahili–Engels. Met behulp van automatische morfosyntactische analyse, kwantificeren we de dekking van de woordenboeken op basis van grote monolinguale corpora voor het Swahili. In een tweede reeks experimenten onderzoeken we de toepasbaarheid van de woordenboeken als hulpmiddel bij de ontwikkeling van automatische vertaalsystemen, door hun bilinguale dekking te meten op basis van het parallelle SAWA corpus. Tegelijkertijd proberen we de woordenboeken te integreren in een overkoepelende lexicografische databank en vergelijken we de dekking ervan met die van de samenstellende delen.

Sleutelwoorden: LEXICOGRAFIE, EVALUATIE, MORFOLOGIE, LEMMATISERING, PARALLELLE CORPORA, AUTOMATISCHE LEERTECHNIEKEN, AUTOMATISCH VERTALEN, SWAHILI (KISWAHILI), ENGELS

## 1. Utangulizi

Kamusi za lugha mbili kwa kawaida hutumiwa kama misaada ya lugha, zikiandaa utegemezo kwa watafsiri, wasafiri, wanafunzi wa lugha za kigeni na wataalamu wa lugha za kulinganisha. Katika miaka ya hivi karibuni, kamusi za lugha mbili pia zimekuwa sehemu muhimu katika uwanja wa tafsiri ya mashine, hasa kwa njia zinazotegemea data. Kamusi za lugha mbili husaidia kuanzisha muundo sahihi wa mpangilio wa maneno kati ya maneno katika lugha ya chanzo na lugha ya lengo, ambayo huwezesha uundaji wa mifumo ya tafsiri ya kielektroniki kwa kutumia mbinu zisizotegemea lugha. Kwa ajili ya lengo hili la teknolojia ya lugha, kamusi ya lugha mbili si tu inahitaji kuwa na upatikanaji katika muundo wa elektroniki, bali zaidi ya hayo, inahitaji kuwa na ufunikaji wa kutosha wa jozi ya lugha inayohusika.

Kwa bahati mbaya, juhudi za utafiti hazitoshi kufanya uchunguzi na kulinganisha kwa kiasi kamili kamusi kwa ajili ya kazi kama hii. Katika muktadha wa utafiti unaoendelea kuhusu tafsiri ya mashine ya Kiingereza ↔ Kiswahili (De Pauw et al. 2009), tuliamua kulinganisha na kutathmini kamusi za lugha mbili zinazopatikana kwa njia ya elektroniki kwa ajili ya lugha hizi mbili. Hii itatuwezesha si tu kuchagua chaguzi bora zaidi kwa kazi iliyo mbele, bali pia kuunganisha vyanzo vya habari katika hifadhidata ya leksikografia yenye muundo mmoja ambayo inaweza kutumika kama msaada wa tafsiri ya mashine.

Tunaanza makala hii kwa kufanya ukaguzi wa utafiti uliopita wa kamusi za Kiswahili katika Sehemu 2. Kisha tunatoa maelezo mafupi na tathmini ya kamusi za kielektroniki za Kiswahili–Kiingereza zinazopatikana kwa sasa katika Sehemu ya 3. Kilemishaji kilichotumika kufanya mchakato wa kutafuta katika tathmini inayotegemea korasi, inaelezwa katika Sehemu 4. Tathmini ya kiasi ya kufunika kwa kamusi kisha inatolewa katika Sehemu 5, baada ya hapo tunaishia makala hii kwa majadiliano ya matokeo katika Sehemu 6.

## 2. Kazi za Awali

Makala hii inarekebisha na kukamilisha jaribio la awali la kuchunguza kamusi za Kiswahili kwa kutumia njia ya hesabu. Hurskainen (2004) anazingatia kamusi tano tofauti, ambazo zimebadilishwa kuwa vichakataji vya mofolojia vya hali kikomo vilivyoharibika. Nguvu yao ya kuzalisha kwa hiyo inatathminiwa kwenye korasi tatu tofauti na ufunikaji wao unalinganishwa na ule wa SWATWOL (Hurskainen 1992), kichanganuzi kamili cha Kiswahili.

Uchapishaji, hata hivyo, hauonyeshi wazi jinsi kamusi zilivyopatikana au kugeuzwa katika muundo wa dijitali, wala hautoi ufahamu wowote wa jinsi habari za mofolojia zilizomo ndani yake zimetafsiriwa katika mchambuzi wa mofolojia. Hata hivyo, inaonekana kuwa dhidi ya akili ya kimsingi kutathmini kamusi kama maelezo ya kimorfolojia ya lugha, badala ya kama ya msamiati.

Utafiti wetu unatumia mbinu mbadala ya tathmini inayotegemea kompyuta na korasi, mbinu ambayo inaweza kutumiwa tena kwa urahisi na ambayo inashughulikia baadhi ya masuala yaliyojitokeza katika Hurskainen (2004). Tunalenga kamusi za kidijitali zinazopatikana kwa urahisi, kamusi ambazo zinaweza kubadilishwa kwa urahisi kuwa muundo mmoja wa hifadhidata. Hivyo, kamusi moja tu inashughulikiwa na Hurskainen (2004) na utafiti wetu. Tunaongeza kwenye ulinganisho wetu kamusi tatu zilizochapishwa hivi karibuni, ikiwa ni pamoja na Kamusi ya Kiswahili Hai ya Mtandao yenye upanuzi, ambayo ilikosekana kwa ajabu katika Hurskainen (2004).

Mbinu yetu ya tathmini inatumia lemmatizer moja ya Swahili yenye maelezo kamili, ambayo hutumiwa kupata lemma kwa umbo la maneno katika korasi kubwa ya Kiswahili. Kilemishaji kilichotumika katika majaribio yetu kinatuwezesha kutathmini kamusi kwa urahisi kwa kuzingatia idadi ya lemma zinazofunikwa na kamusi hizo katika korasi, bila kujali taarifa za kimorfolojia zinazohifadhiwa. Tofauti na Hurskainen (2004), tunalenga pia tathmini yetu ya kamusi za lugha mbili kwenye uwezo wao kama zana katika tafsiri ya mashine, kwa kulinganisha ufunikaji wao kwenye korasi sambamba.

## 3. Kamusi za lugha mbili za Kiswahili–Kiingereza zinazopatikana kidijitali

Idadi kubwa ya kamusi za lugha mbili Kiswahili–Kiingereza zimechapishwa katika miaka iliyopita. Hizi zinaanzia na majaribio ya awali ya ukoloni katika leksikografia ya Kiswahili, hadi vitabu rahisi vya maneno ya watalii, hadi kamusi za tafsiri zilizokamilika. Ingawa faili za chanzo kwa kamusi nyingi hizi kwa kawaida hazipatikani kidijitali, kamusi kuu za sasa zinapatikana kielektroniki na hivyo zinaweza kujumuishwa katika uchunguzi wetu. Katika sehemu hii, tutaelezea kwa kifupi kamusi za kielektroniki zinazopatikana katika suala la historia ya maendeleo na vipengele, na kutoa tathmini ya kwanza ya ubora.

## 3.1 Kamusi Hai ya Kiswahili ya Mtandao [ILSD]

Moja ya kamusi maarufu zaidi ya Kiswahili-Kiingereza haipatikani tu mtandaoni, bali pia imeendelezwa kwa kiasi kikubwa kwenye KamusiProject.org: Kamusi Hai ya Mtandao ya Kiswahili. Uendelezaji wa kamusi hii ulianza mwanzoni mwa miaka ya 1990. Mbali na ujumuishaji wa Rechenbach (1967), kamusi hii imeundwa kama jitihada ya jumuiya, ikiruhusu watumiaji wasio wataalamu kuunda na kurekebisha maingizo ya kamusi, ambayo hupitiwa na timu ya uhariri. Kamusi hii haipatikani katika muundo wa chapisho, lakini — kama kamusi ya Freedict (angalia Sehemu 3.2) — Kamusi Hai ya Mtandao ya Kiswahili (kutoka sasa ILSD), ina muundo wazi wa maendeleo na data inapatikana kwa urahisi kwa ajili ya kupakua.

Muundo wa kuingiza katika faili zinazoweza kupakuliwa umeelezewa katika Picha 1. Neno la Kiswahili linaunganishwa na tafsiri sawa ya Kiingereza, lebo ya aina za maneno, na mabadiliko na utokano unaowezekana. Baadhi ya maingizo pia yanajumuisha istilahi na nyuga za taksonomia. Maingizo mengi ya kamusi pia huonyesha sentensi za mfano. Ingawa muundo huu hauzuii marejeleo mtambuka yenyewe, sio kipengele cha kazi katika ILSD kwa sasa.

[Neno la Kiswahili] -anguka

[English Word] fall [Part of Speech] verb [Derived Word] angika V [Swahili Example] Theluji ikianguka, hatutakwenda baharini.

[Mfano wa Kiingereza] If snow falls, we won't go to the beach.

Picha 1: Ingizo la kamusi kwa anguka katika ILSD

Shukrani kwa juhudi za jamii, ambayo ina wasemaji wa Kiswahili kutoka duniani kote wanaochangia maneno, ILSD ni kamusi kubwa zaidi ya Kiswahili-Kiingereza inayopatikana na zaidi ya maneno 60,000. Maingizo haya hayalingani na 'makala' za kamusi, hata hivyo, kwa sababu kila maana ya kila lemma inapewa 'ingizo' tofauti — nyingi ambazo kwa bahati mbaya zinaingiliana. Pia, hitilafu nyingi na maingizo mengi yasiyo nadhifu yanaweza kuonekana katika kamusi hiyo. Hii inajumuisha baadhi ya maingizo ya majaribio yanayobaki bado katika hifadhidata, ufafanuzi usio sahihi wa uwanja wa "Neno lililotokana" (unaoelekeza kwenye maneno yaliyonyambuliwa na pia kwenye maumbo ya kisarufi ya maneno, na wakati mwingine kutaja taksonomia au sifa za lahaja), na sifa zisizo sahihi za lahaja kwa maneno. Zaidi ya hayo, visawe vya tafsiri huelezwa kwa maneno mengine, jambo ambalo linaweza kuzuia matumizi ya maingizo hayo kama msaada wa upatanishi wa maneno katika muktadha wa tafsiri ya mashine.

## 3.2 Kamusi ya Freedict ya Kiswahili–Kiingereza [Freedict]

Kamusi ya Freedict Kiswahili-Kiingereza ni jaribio la kuunganisha na kusawazisha muundo wa kamusi za lugha mbili zilizopo (Bański na Wójtowicz 2009). Inatokana na kamusi ya elektroniki iliyochapishwa hapo awali (Dict 2009) na pia inajumuisha maneno kutoka kamusi ya Freedict (Freedict 2009), na kamusi ya Kiswahili-Esperanto-Kiingereza (Ergane 2009). Inatumia muundo wa programu huria wa Freedict kwa ajili ya maendeleo na usambazaji na vyanzo hivyo vinaweza kupakuliwa bure.

Toleo la hivi karibuni linajumuisha kumbukumbu 2 600, zinazohusishwa na sawa ya tafsiri ya Kiingereza na lebo ya aina za maneno. Picha 2 inaonyesha mpangilio wa kawaida wa kumbukumbu. Ingawa kamusi yenyewe ni ndogo sana na habari inayoandaliwa ni chache sana, inaonekana kwamba wataalamu walijaribu kadiri iwezekanavyo kutoa tafsiri ya neno moja inayolingana na neno moja ambayo huashiria vizuri katika mazingira ya utafsiri wa mashine.

p04-01.png

Picha 2: Ingizo la kamusi la anguka katika Freedict

## 3.3 Kamusi ya TshwaneDJe Kiswahili–Kiingereza [TeDJe-SED]

Kamusi ya Kiswahili–Kiingereza ya TshwaneDJe (Hillewaert, Joffe na De Schryver 2009), kwa kifupi TeDJe-SED, ni kazi iliyochapishwa hivi karibuni zaidi katika uchunguzi wetu. Inajumuisha takriban maingizo 16 000 na ina vipengele vya uchambuzi wa kimorfolojia, maneno ya mfano yanayotegemea korasi, na mfumo mgumu wa marejeleo mtambuka. Pia inajumuisha zana inayotoa sawa za tafsiri katika Microsoft Word, ambayo inaonyesha kwamba wabunifu walikuwa na tafsiri ya mashine (iliyosaidiwa na binadamu) akilini wakati wa maendeleo.

Kamusi ilitengenezwa kwa kutumia zana ya leksikografia ya ndani ya TshwaneDJe, TshwaneLex (Joffe et al. 2009). Inaweza kupatikana kwenye mtandao kupitia kiolesura cha wavuti na inapatikana kama upakuaji wa kujitegemea pia. Faili za chanzo halisi zinaweza kupatikana tu kupitia TshwaneLex. Ingawa ina idadi ndogo sana ya lemma, inatoa taarifa za leksikografia za kina zaidi kuliko kamusi zote katika uchunguzi huu, kama ilivyochorwa katika Picha 3.

p05-01.png

Picha 3: Ingizo la kamusi la anguka katika TeDJe-SED

## 3.4 Kamusi ya Kiswahili–Kiingereza ya TUKI [TUKI]

Kamusi ya Kiswahili-Kiingereza/Swahili-English Dictionary (TUKI 2006 2) iliandaliwa katika Taasisi ya Utafiti wa Kiswahili ya Chuo Kikuu cha Dar es Salaam, Tanzania, kwa kipindi cha miaka mitatu na ilichapishwa kwa mara ya kwanza kwa nakala iliyochapishwa mwaka 2001. Sasa ni kamusi ya lugha mbili iliyochapishwa inayouza zaidi ya Kiswahili–Kiingereza. Inajumuisha lemma, alama za aina za maneno, visawe vya tafsiri, misemo ya mfano ya mara kwa mara, na minyambuliko.

Mwaka 2003, toleo la kidijitali la kamusi lilipatikana kwenye CD-ROM. Inajumuisha faili za HTML zilizopangwa kwa muundo wenye maudhui yale yale kama nakala iliyochapishwa. Kwa kanuni, lebo za upangaji wa HTML zinapaswa kutupa ruhusa ya kutoa taarifa zinazohitajika kwa ajili ya majaribio yetu, kama ilivyochorwa katika Picha 4. Kwa bahati mbaya, idadi kubwa ya matatizo ya muundo usiokubaliana, ambayo hayapo katika nakala iliyochapishwa, yanaweza kuonekana katika toleo la kidijitali.

p06-01.png

Picha 4: Ingizo la kamusi la anguka katika TUKI

[NB! Makala ya kamusi: koma dhidi ya nukta-mkato kutenganisha vidahizo vidogo kama katika asili.]

Kwa kuwa nakala zilizosasishwa hazikuwepo, tuliamua kusafisha faili za HTML kwa nusu-otomatiki. Hati kadhaa za kompyuta zilitafuta mifumo isiyo ya kawaida katika muundo wa HTML. Hizi zilibadilishwa kwa otomatiki na kisha kusahihishwa na mhariri wa binadamu. Hii ilisababisha kamusi ya elektroniki safi zaidi yenye muundo thabiti zaidi, ambayo inaweza kubadilishwa kuwa muundo wa hifadhidata unaohitajika kwa majaribio yetu.

## 3.5 Muungano wa vyanzo

Ili kufanya uchunguzi wa kiidadi, tulipaswa kubadilisha vyanzo vinne tofauti vya leksikografia kuwa muundo mmoja wa hifadhidata. Kwa ajili ya hili tunapendekeza muundo ulioonyeshwa kwenye Jedwali 1. Uwanja mkuu ni lemma, ambapo tumeondoa alama za mzizi (k.m. vistari katika ILSD na TeDJe-SED; nukta katika TUKI). Tunajumuisha taarifa za alama za aina za maneno na taarifa za ngeli ambapo inatumika. Tunajumuisha uga wenye tafsiri tofauti za Kiingereza kwa lemma inayohusika. Ikiwa mabadiliko ya lemma yameorodheshwa, yanajumuishwa katika uga wa "Maneno Yanayohusiana". Hatimaye, rekodi kila moja ya hifadhidata inahusishwa na chanzo chake. Kumbuka kuwa misemo ya maneno mengi haijajumuishwa katika hifadhidata iliyounganishwa.

Jedwali 1: Hifadhidata ya msamiati iliyounganishwa kwa kamusi nne

p06-02.png

Jedwali 2 linaonyesha baadhi ya taarifa kuhusu kamusi zilizobadilishwa.

Jedwali 2: Taarifa za kiasi kwa kamusi nne na hifadhidata iliyounganishwa (namba takriban)

p07-01.png

Safu ya kwanza inaonyesha idadi ya maingizo ya kamusi kama ilivyotangazwa na wabunifu. Mstari wa pili unaonyesha idadi ya lemma zinazotofautiana kwa tahajia kwa kila kamusi (bila kuzingatia homografu zenye sifa tofauti za kimofosintaksia au semantiki). Mstari wa mwisho unaonyesha ni maneno mangapi ya pekee (yaani ya kipekee) katika kamusi hiyo. Kamusi zote mbili kubwa pamoja na TeDJe-SED na Freedict zina idadi nzuri ya lemma za kipekee, kwa hivyo kuunganisha vyanzo tofauti kunaweza kusababisha uundaji wa hifadhidata ya leksikografia yenye utajiri.

## 4. Mchambuzi wa mofolojia ya Kiswahili

Katika Sehemu 5 tutahesabu ufunikaji wa kamusi kulingana na korasi kubwa. Hata hivyo, kwa kuzingatia utajiri wa sifa za kimofolojia za Kiswahili, kwanza tunahitaji kulemisha maumbo ya maneno katika korasi ili kuweza kuyalinganisha na lemma katika hifadhidata (kama ilivyochorwa katika Jedwali 1). Katika De Pauw na De Schryver (2008) tulitanguliza uchambuzi wa kwanza wa kimorfolojia unaotegemea data kwa lugha ya Kibantu. Tulielezea jinsi Korasi ya Helsinki ya Kiswahili iliyolemishwa (Hurskainen 2004a) inavyoweza kutumika kama chanzo cha habari kinachowezesha kilemishaji kwa kutumia mbinu ya ujifunzaji wa mashine inayotegemea kumbukumbu. Tuliendelea kuonyesha katika idadi ya majaribio tofauti jinsi kichanganuzi kinavyoweza kuonekana kushinda kwa kiasi kikubwa njia iliyobuniwa kwa makini inayotegemea kanuni.

Tangu wakati huo, tuliendelea kuuendeleza mfumo na kufanya mabadiliko muhimu, ikiwa ni pamoja na kuanzisha uainishaji uliobuniwa kwa msingi wa trigram, ambao hapo awali ulionyesha kuwa na faida kwa usindikaji wa kimorfolojia (Van den Bosch and Daelemans 2005). Mkusanyiko wa data ulioelezwa katika Sehemu ya 3.5 pia ulitoa jozi za ziada za "umbo la neno - lemma" ambazo ziliongeza zaidi data ya mafunzo. Hatimaye, tulibadilisha mbinu ya ujifunzaji wa mashine ya kujifunza kwa kumbukumbu na ile ya kujifunza kwa entropy ya juu. Mabadiliko yote yaliyotajwa hapo juu husaidia kuboresha zaidi usahihi wa lemmatizer kutoka 88% (De Pauw na De Schryver 2008: 312) hadi 91% kwa maneno magumu ya kimaumbo.

## 5. Kuhesabu ufunikaji

Katika sehemu hii tunajaribu kupima ufunikaji wa kamusi husika kulingana na korasi kubwa ya lugha moja ya Kiswahili (Sehemu 5.1). Pia tunachunguza utumiaji wa kamusi kama zana katika tafsiri ya mashine, kwa kutazama kufunikwa kwake kwenye korasi sambamba ya Kiingereza–Kiswahili (Sehemu 5.2).

## 5.1 Korasi ya lugha moja

Tulitumia vyanzo kadhaa vya maandishi kuhesabu ufunikaji wa kamusi hizo. Haya ni pamoja na:

The Helsinki Corpus of Swahili, HCS (Hurskainen 2004a) inayojumuisha zaidi ya maneno milioni 9.

Korasi ya Mtandao ya Kiswahili ya TshwaneDJe, TeDJe-KIC (De Schryver na Joffe 2009) yenye maneno zaidi ya milioni 20.

Sehemu ya Kiswahili ya korasi sambamba ya SAWA (De Pauw et al. 2009), ikiwa na maneno ± milioni 0.5.

Wikipedia kwa Kiswahili: karibu kurasa 12 000 za mtandao, zenye jumla ya zaidi ya maneno milioni 1.

Tulichakata awali maandishi kwa kubadilisha yote kuwa UTF-8 kwa usawa, kufanya utokenishaji wa data na kufanya ulemishaji kwa kutumia kichanganuzi cha kimorfolojia cha kiotomatiki kilichoelezewa katika Sehemu 4. Data pia ilipewa alama za aina za maneno kwa kutumia mbinu iliyoelezwa na De Pauw et al. (2006). Korasi ya Helsinki ya Kiswahili tayari ina ulemishaji na taarifa za alama za aina za maneno. Hata hivyo, tulichagua kuyachakata tena kwa kutumia mbinu zetu, kwa sababu za usahihi wa ufafanuzi na usawa kwenye seti za data.

Kisha tulikokotoa ufunikaji. Tulitumia njia ya kiasi kabisa kwa hili, ambayo inakagua kwa kila neno katika korasi ikiwa lemma yake (kwa aina fulani ya maneno) inaweza kupatikana katika kamusi. Jedwali 3 linawasilisha alama za kamusi tofauti na korasi.

Jedwali 3: Alama za kufunika kwenye korasi za lugha moja (katika %)

p08-01.png

ILSD ina ufunikaji wa juu zaidi kwa jumla, lakini inapoteza ufunikaji mwingi kwa maandishi ya hivi karibuni katika kurasa za Wikipedia ambazo zimeendelea hivi karibuni na zina kelele nyingi. TUKI inafuata mwelekeo uleule, wakati kamusi ya TeDJe-SED haipotezi ufunikaji mwingi. Seti ndogo ya lemma za hii ya mwisho inafunika kwa uthabiti maneno yanayotumika mara nyingi zaidi katika korasi na kwa hivyo si dhaifu sana kwa mabadiliko ya rejista na tarehe ya uchapishaji. Hifadhi ya data ya kamusi iliyounganishwa kikamilifu inafanya kazi vizuri sana na ufunikaji wa jumla wa takriban 90.2%.

Ili kuchunguza athari ya tarehe ya uchapishaji, tulihesabu ufunikaji kwa kila mwaka wa magazeti/majarida yaliyojumuishwa katika Korasi ya Helsinki ya Kiswahili (1990 → 2002, hakuna data ya 1995, 1996, 1997). Mtindo wa kushuka kwa ufunikaji unaonekana katika kamusi zote nne; tazama Kielelezo 5. Vipengele vya mara kwa mara zaidi ambavyo havimo katika kamusi ni vitu vyenye majina, maneno ya kigeni na istilahi za IT. Kwa hiyo, haja ya kusasisha kamusi daima ni kubwa. Miundombinu wazi ya miradi ya Freedict na ILSD ni suluhisho zinazofaa kwa maana hii.

p09-01.png

Picha 5: Mabadiliko ya kufunika kwa muda

Cha kushangaza, alama zilizotangazwa hapa zinatofautiana sana na zile katika Hurskainen (2004). Kwa ujumla, alama za ufunikaji ni chini kuliko zile zilizotangazwa katika uchunguzi uliopita, ambayo inaweza kuwa kutokana na tofauti katika vipimo vya tathmini. Lakini ni ajabu zaidi kwamba Hurskainen (2004) anaona alama za kumbuko tambuzi kubwa kwa nyaraka za hivi karibuni, wakati Picha 5 inaonyesha mwelekeo wa chini wa uhakika kwa muda. Tofauti hizi zinahitaji uchunguzi zaidi.

Pia tulihesabu ufunikaji wa kamusi bila kuzingatia marudio ya lemma. Katika hesabu hii, kufunika neno linalotumiwa mara nyingi sana kama lakini 'but; however; nevertheless' huhesabika sawa na kufunika hapax. Jedwali 4 linatuonyesha kuwa katika jaribio hili ILSD iko nyuma ya TUKI, ikionyesha kuwa ingawa ILSD ina vipengele vingi zaidi, TUKI inaonekana kutoa huduma kwa masafa ya neno yanayotofautiana zaidi.

Jaribio la mwisho linahesabu kwa lema ngapi katika kamusi husika ushahidi unaweza kupatikana katika korasi. Mstari wa mwisho wa Jedwali 4 unaonyesha kwamba TeDJe-SED ina lemmas zote zilizofunikwa na data ya ulimwengu halisi. Takriban asilimia 30 ya maingizo katika TUKI hayapatikani katika data, wakati sehemu mbili za tatu tu za ILSD zinafunikwa na korasi. Kulinganisha takwimu katika Jedwali 3 na 4 kunaonyesha kwamba ingawa TUKI inafuata nyuma ikilinganishwa na ILSD katika suala la ufunikaji ghafi (Jedwali 3), inaonekana kuwa na uwiano mzuri zaidi katika suala la utajiri wa msamiati na ushahidi wa kiutafiti (Jedwali 4).

Jedwali 4: Alama za ufunikaji kwa lemma za kipekee na ufunikaji kinyume (katika %)

p10-01.png

Kutokana na idadi kubwa ya data, haiwezekani kuangalia kama lemma iliyopatikana katika kamusi ni kweli ile iliyokusudiwa katika maandishi. Kwa kweli huenda ikawa kwamba mchanganyiko fulani wa lemma-tag unaopatikana katika kamusi hiyo, hauelezi maana sahihi katika muktadha wake halisi. Tulichunguza kwa mikono sehemu ndogo ya korasi (±2 000 maneno) na kugundua matukio mawili tu ya kosa kama hilo. Kwa hiyo tuna uhakika kwamba matokeo yetu ni ya kuaminika katika muktadha wa kulinganisha kati ya kamusi.

Katika De Pauw na De Schryver (2008) tulitangaza uchambuzi wetu wa kimorfolojia kama njia ya kufunua lemma zisizojulikana katika data ya korasi. Mbinu yetu kweli ina faida maalum kwamba haitegemei orodha iliyowekwa hapo awali ya mizizi au lemma, na hivyo ina uwezo wa kulemisha maumbo ya maneno kwa lemma ambazo hazikuonekana hapo awali. Majaribio yaliyoelezwa katika sehemu hii yameongeza msisitizo wa sifa hii, kwani sasa tuna orodha ya umbo la maneno na lemma zinazohusiana (takriban 10% zilizobaki zisizofunikwa na kamusi iliyounganishwa) ambazo zinahitaji kuelezewa kwa lugha ya kamusi.

## 5.2 Korasi sambamba

Hadi sasa tumepima kamusi katika muktadha wa lugha moja tu. Tumehesabu ufunikaji ghafi wa kamusi hizo, lakini hii haitoi ufahamu wowote kuhusu ufaa wa kamusi kama chanzo cha habari cha lugha mbili kwa madhumuni ya tafsiri ya mashine. Ili kukadiria hili kwa usahihi, tumetumia korasi sambamba ya SAWA (De Pauw et al. 2009).

Korasi ya SAWA ni korasi ya lugha mbili yenye maneno milioni moja, ikiwa na hati za kisiasa, maandishi ya kidini, maneno ya filamu, ripoti za uwekezaji na hati nyingine zote kwa Kiingereza na Kiswahili. Zilipangwa kwa sentensi kwa nusu-otomatiki na sehemu ndogo ilipangwa kwa neno kwa mkono.

Mstari wa tatu katika Jedwali 3 unatupa ufahamu wa ni lemma ngapi zinafunikwa katika sehemu ya Kiswahili ya korasi. Kisha tulihesabu mara ngapi tafsiri halisi iliyotolewa na kamusi inaweza kupatikana katika sehemu ya Kiingereza inayohusiana. Hii inatupa ufahamu fulani wa jinsi kamusi ya lugha mbili inavyokuwa na faida katika muktadha wa tafsiri ya mashine na jinsi visawe vya tafsiri vinavyotolewa na kamusi husika vinavyofaa kutoka kwa mtazamo wa kiutafiti.

Mstari wa kwanza wa Jedwali 5 unaonyesha kwamba kamusi ndogo ya TeDJe-SED inazidi kamusi nyingine katika suala la usahihi. ILSD ina alama ya chini ya kushangaza. Ingawa inafunika zaidi ya 85% ya lemma katika korasi ya SAWA (angalia Jedwali 3), hii ni muhimu kwa asilimia 59 tu ya wakati katika muktadha wa tafsiri ya mashine. Hata sawa za tafsiri za TUKI zinaonekana kuwa zinafaa zaidi kwa kazi hiyo. Kamusi ndogo zina alama ya juu zaidi, kwa sababu huwa zinafunika maneno yanayotumika mara nyingi zaidi, ambayo zinayaelezea vizuri zaidi.

Katika jaribio zaidi tunachukua sehemu ya lemma ambayo inashirikiwa na kamusi zote na kuchunguza ufunikaji wao wa lugha mbili katika korasi ya SAWA. Hapa tunasawazisha uwanja wa kucheza katika maana ya ukubwa wa kamusi na twahesabu tu uwezo wa kamusi za lugha mbili kuwa chombo cha utafsiri cha mashine. Matokeo yanaweza kupatikana kwenye safu ya mwisho katika Jedwali 5. Ingawa tofauti hizo ni nyembamba zaidi, Freedict na TeDJe-SED kwa kushangaza bado zinafaulu zaidi kuliko kamusi kubwa zaidi, zikionyesha kwamba kwa kweli zinatoa visawe vya tafsiri vyenye faida zaidi.

Jedwali 5: Alama za ufunikaji wa lugha mbili

p11-01.png

Jaribio hili linaonyesha kuwa tathmini ya kufunika kwa kamusi za lugha mbili inahitaji kufanywa katika mwelekeo tofauti. Upimaji wa ufunikaji ghafi kwenye data za lugha moja ndivyo unavyotupa ufahamu fulani kuhusu ukubwa wa kamusi na kwa maana hii TUKI na ILSD zote zinapata matokeo mazuri sana. Kwa suala la jinsi kamusi inavyokuwa na faida kama zana katika tafsiri ya mashine, kuhesabu kufunika kwa hati za lugha mbili hutoa ufahamu mbadala na wa kuvutia kuhusu suala hili, na hapa Freedict na hasa TeDJe-SED zinafanya kazi kwa kushangaza.

## 6. Mjadala

Katika makala hii tumelinganisha kamusi nne tofauti za kielektroniki zinazopatikana kwa Kiswahili: moja iliyobadilishwa kutoka kamusi ya kawaida ya karatasi (TUKI), mbili zilizotengenezwa na kusambazwa kielektroniki kama juhudi za jamii (Freedict na ILSD), na kamusi ndogo lakini sahihi ya kielektroniki iliyotengenezwa na kampuni ya leksikografia (TeDJe-SED). Kutoka uchambuzi mbalimbali uliowasilishwa, ni wazi kwamba hakuna kamusi yoyote yenyewe inayotoa suluhisho la moja kwa moja kwa kazi ya tafsiri ya mashine.

Bado, ni muhimu kukumbuka kwamba hakuna kamusi yoyote kati ya hizi nne iliyotengenezwa kwa lengo la kufanya kazi kama sehemu ya mfumo wa tafsiri ya kiotomatiki. Kamusi hizi nne katika utafiti huu zina malengo tofauti na zinalenga makundi tofauti ya watumiaji, mbali na kukusanywa kwa njia tofauti kabisa. Kwa hiyo, kuzilinganisha kutoka pembe maalum sana, pembe ambayo haikuwa ni lengo la wakusanyaji, hakuzitendei haki hata moja. Kwa hiyo, ukweli kwamba ufunikaji kinyume wa TUKI ni 'tu' asilimia 70 kwa mfano (kf. Jedwali 4) unaweza kuonekana kama kipengele chanya, kwa kuwa wakusanyaji walijaribu kwa hakika kufunika masafa ya msamiati yanayowezekana, na huenda hata wakawa walijumuisha maneno yasiyotumika tena kwa kusudi. Kinyume chake, ufunikaji kinyume wa 100% kwa TeDJe-SED ni hasa kipengele cha muundo, kwa sababu uandishi wa kamusi hiyo unatokana moja kwa moja na ukweli wa korasi (angalia De Schryver et al. 2006).

Hata hivyo, tulifanya majaribio kadhaa ya kuunganisha kamusi tofauti katika hifadhidata ya leksikografia iliyounganishwa. Hii kweli iliboresha ufunikaji wa lugha moja hadi zaidi ya 90%. Ili kuhesabu ufunikaji wa korasi ya lugha mbili wa hifadhidata iliyounganishwa, tulihitaji kwanza kutatua migogoro kati ya nyuga za hifadhidata kwa lemma zinazofanana. Majaribio yetu yalionyesha kwamba utaratibu wa upendeleo TeDJe-SED → Freedict → TUKI → ILSD ulitoa matokeo bora, na takribani asilimia 70 ya jozi za maneno zilipatikana.

Tunaamini kuwa database iliyounganishwa itakuwa na thamani kubwa kwa mfumo wetu wa tafsiri ya mashine, kwani inasaidia kuunganisha maneno ya Kiingereza na maneno ya Kiswahili yanayohusiana katika jozi za tafsiri. Kinyume chake, korasi ya sambamba pia inachangia ugunduzi wa jozi mpya za tafsiri ambazo hazikuandikwa hapo awali. Utafiti wa baadaye utachunguza jinsi utaratibu huu wa kurudia unavyoweza kutumiwa katika muktadha wa leksikografia, na pia katika muktadha wa teknolojia ya lugha.

Changamoto kubwa zaidi hata hivyo inabaki kuwa ni maendeleo ya mfumo wa tafsiri ya mashine wenye kufunika eneo kubwa na wenye ufanisi kwa Kiswahili. Hata Mfumo wa Tafsiri wa Google uliochapishwa hivi karibuni kwa Kiswahili unaonekana kupata shida kutokana na pengo fulani linaloonekana wazi katika msamiati. Tunajiamini kwamba mfumo wa tafsiri ya mashine ulioundwa kwa kutumia hifadhidata iliyounganishwa inayoelezwa katika makala hii inaweza kupunguza tatizo hili kwa kiasi kikubwa.

Kwa kweli ni jambo la kuvutia kutambua kwamba Kiswahili, lugha inayozungumzwa zaidi kati ya lugha za Kibantu, bado hakina kamusi ya lugha mbili inayotumika kikamilifu ambayo inaweza kutumika katika muktadha wa tafsiri ya mashine. Ufunikaji mkubwa wa ILSD unazuiwa kidogo na kelele katika nyuga za hifadhidata na visawe vya tafsiri ambavyo mara nyingi havifai kwa matumizi. TeDJe-SED inaonekana kuwa na usahihi mkubwa na imara kileksikografia, lakini hadi sasa inakosa katika suala la ufunikaji ghafi. Freedict ni kamusi rahisi na yenye ufanisi, lakini inakumbwa na mipaka yake midogo. Hatimaye, TUKI ina uwiano mzuri kati ya ukubwa na eneo la leksikografia, lakini inaonekana kuwa katika maendeleo yaliyosimama, jambo lisilo la furaha ikizingatiwa grafu zilizoonyeshwa katika Picha 5. Hata hivyo, tuna matumaini kwamba upatikanaji wa kamusi hizi kwa njia ya elektroniki na tathmini yetu juu yake inaweza kusaidia kuongoza njia kwa waandishi wa kamusi kuendeleza kamusi mpya, sahihi na kubwa ya lugha mbili ya Kiswahili-Kiingereza, kamusi ambayo haitumiki tu kama msaada wa tafsiri ya binadamu, lakini pia inasonga mbele kuelekea tafsiri ya mashine.

## Shukrani

Guy De Pauw anafadhiliwa kama mwanachama wa baada ya udaktari wa Taasisi ya Utafiti - Flanders (FWO). Gilles-Maurice de Schryver anapenda kushukuru Chuo Kikuu cha Ghent kwa msaada wake unaoendelea katika safari zake barani Afrika.

## Maelezo

## Marejeo

Bański, P. and B. Wójtowicz. 2009. A Repository of Free Lexical Resources for African Languages: The Project and the Method.

De Pauw, G. et al. (Eds.). 2009: 89-95.

De Pauw, G. and G.-M. de Schryver. 2008. Improving the Computational Morphological Analysis of a Swahili Corpus for Lexicographic Purposes. Lexikos 18: 303-318.

De Pauw, G., G.-M. de Schryver and L. Levin (Eds.). 2009. Proceedings of the EACL 2009 Workshop on Language Technologies for African Languages. Athens: Association for Computational Linguistics.

De Pauw, G., G.-M. de Schryver and P.W. Wagacha. 2006. Data-Driven Part-of-Speech Tagging of Kiswahili. Lecture Notes in Artificial Intelligence 4188: 197-204.

De Pauw, G., P.W. Wagacha and G.-M. de Schryver. 2009. The SAWA Corpus: A Parallel Corpus English–Swahili.

De Pauw, G. et al. (Eds.). 2009: 9-16. [SAWA corpus]

De Schryver, G.-M. and D. Joffe. 2009. TshwaneDJe Kiswahili Internet Corpus. Pretoria: TshwaneDJe HLT. [TeDJe-KIC]

De Schryver, G.-M., D. Joffe, P. Joffe and S. Hillewaert. 2006. Do Dictionary Users Really Look Up Frequent Words? — On the Overestimation of the Value of Corpus-based Lexicography. Lexikos 16: 67-83.

Dict. 2009. The DICT Development Group [online]. http://dict.org

Ergane. 2009. A Multilingual Translation Dictionary for Windows [online]. http://download.travlang.com/ErganeFreedict. 2009. Free Bilingual Dictionaries [online]. http://freedict.org [Freedict]

Google Translate. 2009. Google's free online language translation service instantly translates text and web pages [online]. http://translate.google.com [Google]

Hillewaert, S., P. Joffe and G.-M. de Schryver. 2009. Kamusi ya Kiswahili–Kiingereza Katika Mtandao/Online Swahili–English Dictionary [online]. http://africanlanguages.com/swahili/ [TeDJe-SED]

Hurskainen, A. 1992. A Two-Level Computer Formalism for the Analysis of Bantu Morphology: An Application to Swahili. Nordic Journal of African Studies 1: 87-119.

Hurskainen, A. 2004. Computational Testing of Five Swahili Dictionaries.

Karlsson, F. (Ed.). 2004. Proceedings of the 20th Scandinavian Conference of Linguistics, Helsinki, January 7–9, 2004. Department of General Linguistics Publications No. 36 [online]. Helsinki: University of Helsinki. http://www.ling.helsinki.fi/kielitiede/20scl/proceedings.shtml

Hurskainen, A. 2004a. HCS 2004 — Helsinki Corpus of Swahili. Compilers: Institute for Asian and African Studies (University of Helsinki) and CSC. [HCS]

Joffe, D. et al. 2009. TshwaneLex Suite [online]. http://tshwanedje.com/tshwanelex/

Kamusi Project. 2009. The Internet Living Swahili Dictionary [online]. http://kamusiproject.org [ILSD]

Rechenbach, C.W. 1967. Swahili–English Dictionary. Washington: Catholic University of America Press.

TUKI. 2006 2. Kamusi ya Kiswahili-Kiingereza/Swahili-English Dictionary. Dar es Salaam: Taasisi ya Uchunguzi wa Kiswahili, Chuo Kikuu cha Dar es Salaam. [TUKI]

Van den Bosch, A. and W. Daelemans. 2005. Improving Sequence Segmentation Learning by Predicting Trigrams. Proceedings of the Ninth Conference on Natural Language Learning: 80-87. Ann Arbor: Association for Computational Linguistics.

Wikipedia. 2009. Wikipedia in Swahili [online]. http://sw.wikipedia.org [Wikipedia]
