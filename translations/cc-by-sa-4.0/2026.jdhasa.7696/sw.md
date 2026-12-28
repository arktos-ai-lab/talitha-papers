> Machine translation (sw) of "Beyond the Feature: Comparing Spectral, Cepstral, and Self-Supervised Representations for Sesotho Tone Classification, and What It Means for a Southern African Methodological Commons" by Tshepo Mashishi, Makhamisa Senekane, Mpho Primus, https://upjournals.up.ac.za/index.php/dhasa/article/view/7696, licensed Creative Commons Attribution-ShareAlike 4.0 International (https://creativecommons.org/licenses/by-sa/4.0/). Translation by Ernst van Gassen (Arktos AI Lab), made with open models (fix-qwen3.6-27b, glossary, madlad-7b, opus-mt, qwen3.6-27b); checked against the original by automated review, and sentences with errors were replaced by another open-model translation; not reviewed by a human; changes were made.

Tshepo Mashishi, Makhamisa Senekane, Mpho Primus

**Taasisi**  
Beyond the Feature: Comparing Spectral, Cepstral, and Self-Supervised  
Representations for Sesotho Tone Classification, and What It Means  
for a Southern African Methodological Commons  
Tshepo Mashishi  
Makhamisa Senekane  
Mpho Primus  
Institute for Artificial  
Institute for Artificial  
SARChI Chair in Big Data and the  
Intelligence Systems,  
Intelligence Systems,  
Social Sciences  
University of Johannesburg,  
University of Johannesburg,  
University of Johannesburg  
South Africa  
South Africa,  
South Africa  
  
  


## Muhtasari

Sesotho, lugha ya Bantu ya Kusini inayozungumzwa na watu takriban milioni 5.6 nchini Afrika Kusini na Lesotho, hutumia mfumo wa toni wa juu/chini wa binari kutofautisha maana ya maneno na maumbo ya kisarufi (kwa mfano, nafsi ya kiima cha kitenzi), mfumo ambao teknolojia nyingi za sauti na lugha hazijajengwa kuitambua. Makala hii inaripoti ulinganisho uliodhibitiwa wa paradimu nne za uchimbaji wa sifa kwa ajili ya uainishaji wa otomatiki wa toni ya Sesotho – sifa za spektramu za Fast Fourier Transform (FFT), bomba la akustiki la Librosa, Vigawo vya Cepstral vya Masafa ya Mel (MFCC), na upachikaji wa Wav2Vec2 wa kujisimamia – kila moja ikithathminiwa na viainishaji vitano kwenye sehemu 4,056 za silabi kutoka kwa wasemaji 15, ambapo 1,278 zina lebo za toni za wataalamu. Tathmini hutumia mgawanyiko usio na mwingiliano wa wasemaji: wasemaji 11 kwa mafunzo na wasemaji wanne waliobaki (silabi 297) kwa majaribio. Seti ya sifa za MFCC za vipimo 156 ikishikamana na mtandao wa neva inafikia matokeo bora zaidi kwenye data iliyotengwa kwa majaribio (F1 = 0.9190, ROC-AUC = 0.9583), mbele ya seti ya sifa za FFT za vipimo 24 (F1 = 0.8718, ROC-AUC = 0.9358), Wav2Vec2 (F1 = 0.7966, ROC-AUC = 0.8938), na msingi wa Librosa (F1 = 0.6916, ROC-AUC = 0.7740). Mpangilio huu unabaki wakati viainishaji vinachaguliwa kwa kutumia cross-validation badala ya kwenye seti ya majaribio. Ukubwa wa vipimo vya sifa pekee hautabiri utendaji: seti ya FFT ya vipimo 24 inazidi seti ya Wav2Vec2 ya vipimo 776 na iko nyuma ya MFCC kwa F1 ya 0.047. Uwakilishaji wa sifa una uzito zaidi kuliko kiainishaji: tofauti kati ya seti bora na dhaifu zaidi za sifa (F1 ya 0.227) inazidi tofauti kati ya viainishaji ndani ya seti yoyote ya sifa (0.041 - -0.072). Uchimbaji wa awali wa MFCC ulikosa sifa kwa silabi nyingi; matokeo yaliyoripotiwa hapa yanatumia uchimbaji uliorekebishwa. Zaidi ya uchunguzi huu, tunaweka kazi ndani ya wito wa Shirika la Humaniti za Kidijitali la Kusini mwa Afrika kwa ajili ya rasilimali za pamoja za kimbinu, tukisema kwamba upimaji linganishi unaohitaji rasilimali chache wa aina hii ni aina ya ujenzi wa miundombinu kwa ajili ya haki ya lugha katika kanda.

## 1 Utangulizi

## 1.1 Historia na motisha

Lugha ya Sesotho inatofautisha toni za Juu (H) na toni za Chini (L) katika ngazi ya silabi, hivyo kwamba mpangilio sawa wa sehemu unaweza kubeba maana tofauti kulingana tu na mpangilio wa kidatu cha sauti (Mohasi et al., 2011; Wissing and Roux, 2017). Hii si maelezo ya fonetiki ya pembeni: Sesotho hutumia kidatu cha sauti kufikisha maana ya msamiati na ya sarufi (Wissing na Roux, 2017). Maana ya kisarufi hapa inarejelea habari za kimorfosintaksisi zinazobebwa na toni badala ya vipande vya sauti: kama katika lugha nyingi za Kibantu, toni huashiria kategoria kama vile njeo na ukubalifu na ukanushaji (Nurse, 2008), na katika Sesotho toni kwenye kiambishi cha upatanisho cha kiima, kwa mfano, hutenganisha viima vya nafsi ya pili na vya nafsi ya tatu katika maswali yanayofanana vinginevyo (o batlang? versus ó batlang?; Wissing and Roux, 2017). Kwa utambuzi wa usemi wa kiotomatiki, usanisi wa maandishi hadi sauti, na teknolojia za kujifunza lugha, kushindwa kutengeneza mfano wa toni kunamaanisha kushindwa kutengeneza mfano wa maana. Hata hivyo, lugha za toni za Afrika zimebaki kuwa zinapata uangalifu mdogo kutoka kwa utafiti wa teknolojia ya sauti na lugha ikilinganishwa na idadi ya wasemaji wake (Besacier et al., 2014; Davel and Barnard, 2008; Joshi et al., 2020), tofauti ambayo ukaguzi wa hivi karibuni wa kiwango kikubwa cha uwanja wa NLP umethibitisha moja kwa moja (Joshi et al., 2020).

Ukosefu huu wa usawa pia ni tatizo la Humaniti za Dijitali (DH), siyo tu la uhandisi. Mifumo ya ujifunzaji wa mashine si vifaa visivyokuwa na upendeleo: uwakilishi ambao hujifunza, korasi zinazotumika kuifunza, na lugha ambazo mifumo hiyo imejengwa kwa ajili yake hubeba dhana kuhusu ni aina gani za kuzungumza na mawasiliano zinazohesabiwa kuwa na thamani ya kuundwa mfano (Birhane et al., 2022; Benjamin, 2019). Katika hali ambapo lugha ina rasilimali za kidijitali chache, ukosefu wa zana zinazotambua toni ni yenyewe aina ya kutengwa ambayo utunzaji wa nyaraka na mazoea ya kompyuta yanaweza kuimarisha au kuanza kurekebisha (Risam, 2019). Makala hii inachukua ulinganisho wa kiufundi wa njia za uchimbaji wa sifa kama mchango kwa mradi huo mkubwa: kubainisha, kwa umakini unaoweza kurudiwa na wengine, ni uwakilishi gani wa mazungumzo ya Kisesotho unaobeba habari zinazotofautisha toni, ili zana za siku zijayo zisihitaji kutabiri.

## 1.2 Lengo la Utafiti na Maswali

Utafiti huu unalinganisha kwa utaratibu mbinu za uchimbaji wa sifa na mifano ya ujifunzaji wa mashine kwa ajili ya uainishaji wa toni mbili wa Sesotho, ukiuliza: ni mbinu gani ya uchimbaji wa sifa inatoa utendaji huo bora kwa utabiri wa toni ya Sesotho, na je, utendaji huo bora unategemea ukubwa wa sifa au ubora wa mfano? Paradimu nne zinalinganishwa: (1) FFT, mbinu ya kikoa cha masafa ya jadi inayoshikilia muundo wa harmoniki; (2) mnyororo wa akustiki wa Librosa unaochimbia takwimu za kidatu cha sauti, nishati, na kitovu cha spektra; (3) MFCC, vigawo vya cepstral vinavyozingatia usikivu wa binadamu; na (4) Wav2Vec2, upachikaji wa kina wa sauti unaojisimamia (Baevski et al., 2020). Kila uwakilishaji unatathminiwa kwa viainishaji vitano, vilivyochaguliwa kufunika paradimu tofauti za uundaji wa mifano: Regresioni ya Logistiki (mstari), Msitu wa Nasibu (kikundi kilichochanganywa), Mashine ya Msaada wa Vector yenye kiini cha RBF (kwa kiini), XGBoost (miti iliyoboreshwa kwa gradient), na Perceptron wa Tabaka Nyingi (mtandao wa neva). Muundo huu unatenganisha athari ya uwakilishaji wa sifa na athari ya kiainishaji.

## 1.3 Michango

Tunatofautisha madai matatu. Yanahusiana, lakini hayawezi kubadilishana, na yana viwango tofauti vya ushahidi.

Mchango mkuu (kiufundi). Ulinganiano uliodhibitiwa, bila wasemaji wanaojirudia kati ya mafunzo na majaribio, wa uwakilishi minne na viainishaji mitano kwa uainishaji wa Sesotho H/L. Ugunduzi wake mkuu ni kwamba uwakilishi wa MFCC wenye vipimo 156, baada ya kurekebisha uchimbaji wake, hutoa utendaji bora zaidi kwenye data iliyotengwa kwa majaribio kwa kiwango hiki cha data, ukifuatwa kwa karibu na uwakilishi wa spektra wenye vipimo 24. Ulinganisho huu ni mpya kwa Kisesotho: hatujui utafiti wowote wa awali uliopima sifa za spektra dhidi ya upachikaji uliofunzwa awali kwa lugha ya Bantu ya Kusini (Sehemu 2). Ushahidi wa karibu wa kutambua toni unatokana na Kiyoruba, ambapo vipengele vya Wav2Vec2 viliboresha kutambua toni chini ya kazi tofauti na kipimo (Bengono Obiang et al., 2024). Kwa hiyo, matokeo yetu ni kigezo cha ulinganisho kipya, si marudio ya utafiti wa awali.

Mchango wa pili (uwezo wa kurudiwa). Itifaki imeelezwa kwa kina cha kutosha ili kufanywa upya: mgawanyiko, gridi za vigezo vya juu, mbegu, na ufafanuzi wa sifa zimetolewa, na msimbo na logi za utekelezaji zinapatikana kulingana na ombi. Hii inasaidia kulinganisha.

Muktadha (Humaniti za Kidijitali) Tunadai kwamba vigezo vya ulinganisho vya aina hii vinachangia rasilimali za pamoja za kimbinu kwa lugha za Kusini mwa Afrika. Majaribio hayo huchochea msimamo huo lakini hayauthibitishi.

## 1.4 Mapendekezo ya Utafiti

Mapendekezo matatu, yanayotegemea nadharia ya fonetiki na ujifunzaji wa mashine, yanaongoza uchambuzi:

P1 (Ubora wa eneo la masafa). Njia za eneo la masafa (FFT, MFCC) zitafanya vizuri zaidi kuliko mnyororo wa Librosa unaolenga eneo la muda, kwa sababu tofauti za toni kimsingi ni suala la masafa.

P2 (Ushindani wa kujifunza kwa kina). Wav2Vec2, kupitia kuhamisha mafunzo kutoka mafunzo ya awali kwa kiwango kikubwa, itatoa matokeo yanayoshindana na vipengele vilivyotengenezwa kwa mikono kwa njia za zamani hata kwenye seti iliyowekewa lebo kwa kiasi kidogo.

P3 (Uchache wa sifa). Idadi ya vipimo vya sifa haitahusiana moja kwa moja na utendaji wa uainishaji; uwakilishi mfupi unaoakisi ishara muhimu za toni unaweza kushinda nafasi kubwa za vipengele.

## 2 Kazi Zinazohusiana

## 2.1 Toni katika Lugha za Kibantu

Lugha za Kibantu zinaonyesha mifumo ya toni kuanzia ya toni mbili hadi mifumo migumu ya ngazi nyingi (Doke, 1992; Doke and Cole, 1961). Toni si ya msamiati tu: toni ya kisarufi (kimofolojia) huashiria njeo, hali ya kitendo, hali, na ukanushaji katika muundo wa vitenzi (Nurse, 2008). Mfumo wa H/L wa lugha ya Sesotho ni rahisi ndani ya familia ya lugha za Kibantu, ingawa uundaji wa mifano ya kompyuta bado ni mgumu kutokana na kuenea kwa toni na tofauti zinazotegemea muktadha (Mohasi et al., 2011; Mixdorff et al., 2011; Mohasi, 2015). Kazi za awali za isimu zimeunda modeli ya prosodia ya Sesotho kwa kutumia mfumo wa Fujisaki na kulinganisha na uigaji wa HMM (Mohasi, 2015; Mohasi et al., 2014); lugha zinazohusiana za Kibantu zimechambuliwa kwa uhusiano kati ya toni na kidatu cha sauti katika Sepedi (Barnard and Zerbian, 2010) na athari ya alama za toni kwenye uelewa wa kusoma katika Setswana (Pule and Theledi, 2023). Jitihada za zamani za kompyuta zinazohusiana zaidi, algoriti ya alama za toni ya Sesotho inayotegemea kanuni (Raborife et al., 2015), ililenga ufafanuzi badala ya uainishaji wa ujifunzaji wa mashine. Kwa maarifa yetu, hakuna utafiti uliochapishwa uliolinganisha kwa mfumo paradimu nyingi za uchimbaji wa sifa – zinazojumuisha usindikaji wa ishara za kiklasiki na kujifunza kwa kina unaojisimamia – kwa ajili ya uainishaji wa toni ya Sesotho chini ya protokoli ya tathmini iliyodhibitiwa, wala kulinganisha sifa za spektral za kiklasiki dhidi ya upachikaji uliofunzwa awali kwa lugha yoyote ya Kibantu Kusini. Pengo hili ndilo sababu ya ulinganisho huu.

## 2.2 Uchimbaji wa Sifa kwa Utambuzi wa Toni

Uchambuzi wa spektra. Mabadiliko ya Fourier ya Haraka (Fast Fourier Transform) hupambanua ishara ya kikoa cha muda x(n) kuwa vipengele vya masafa kupitia Mabadiliko ya Fourier ya Diskriti:

p03-01.png

ambapo X(k) ni uwakilishi wa kikoa cha masafa, N ni idadi ya sampuli, k ni faharasa ya bin ya masafa, na j ni kizio cha namba dhahania. Spektrumu ya ukubwa |X(k)| inaonyesha masafa ya msingi (F0) na harmoniki zake, ambazo zinahusiana moja kwa moja na kidatu cha sauti kinachohisiwa na hivyo kategoria ya toni (Rabiner na Juang, 1993). Kitovu cha spektra, rolloff, ubapa, na uwiano wa harmoniki kwa kelele zilizotokana na uchambuzi wa FFT zimetumika katika kazi za kutambua msemaji, hisia, na fonimu na, kwa uainishaji wa toni hasa, uwiano wa nishati ya harmoniki hutoa uwakilishi wa umbo la spektra (Davis na Mermelstein, 1980). Algoriti za uchimbaji wa kidatu cha sauti hutofautiana kutoka kwa autocorrelation na YIN kupitia Probabilistic YIN (PYIN), ambayo hutumia Hidden Markov Models kufuatilia kidatu cha sauti kupitia mabadiliko kati ya sauti ghuna na zisizo ghuna, hadi mbinu za kujifunza kwa kina kama vile CREPE (Rabiner na Juang, 1993).

Uchambuzi wa cepstral. MFCC zinabaki kuwa kiwango cha de facto katika utambuzi wa sauti na mzungumzaji kwa sababu ya uwakilishaji wao mfupi, unaozingatia usikivu wa binadamu, wa mfumo wa spektral (Davis na Mermelstein, 1980). Mabadiliko ya kiwango cha mel kutoka kwa masafa f (Hz) hadi thamani ya mel m ni

p03-02.png

Utoaji hufanyika kupitia mkazo wa awali, kugawanya katika fremu na kutumia madirisha, hesabu ya spektra ya nguvu ya FFT, matumizi ya mel-filterbank, mbano wa logarithmi, na mabadiliko ya cosine ya discrete ili kutenganisha vigawo (Davis na Mermelstein, 1980). Vigawo vya delta na delta-delta huongeza mienendo ya wakati inayohusiana na mikondo ya kidatu cha sauti. MFCC ni kati ya vichimbaji sifa ambavyo vimelinganishwa kwa kutambua toni katika lugha za Afrika zenye toni na rasilimali chini kama Yoruba (Bengono Obiang et al., 2024).

Uwakilishaji wa kujisimamia. Wav2Vec2 hujifunza uwakilishaji wa hierarkia ya hotuba kutoka kwa mawimbi ya asili bila ufafanuzi wa lugha, kwa kutumia enkodi ya sifa ya convolutional, mtandao wa muktadha wa Transformer, na lengo la ulinganuzi na ukadiriaji-tengefu (contrastive quantisation) wakati wa mafunzo ya awali (Baevski et al., 2020). Kwa sababu inahitaji takwimu ndogo tu zilizo na lebo kwenye kazi ya mkondo wa chini, mafunzo ya awali ya kujisimamia ni ya kuvutia kwa lugha zisizo na rasilimali (Baevski et al., 2020), na matoleo ya kati ya lugha (XLSR, XLS-R) hupanua hii kwa lugha zisizoonekana (Conneau et al., 2021). Kwa lugha za toni za Afrika hasa, uwakilishaji uliobuniwa na Wav2Vec2 umeboresha utambuzi wa toni ya Yoruba licha ya mafunzo ya awali ya mfumo wa msingi kwenye hotuba ambayo si ya toni kwa kiasi kikubwa (Bengono Obiang et al., 2024).

## 2.3 Ujifunzaji wa Mashine kwa Ajili ya Uainishaji wa Toni, na Dokezo Kuhusu Rasilimali za Pamoja za Kimbinu

Viainishaji vilivyosimamiwa – SVM, miti ya pamoja, na mitandao ya neva – vimetumika katika kutambua toni katika lugha mbalimbali, na uboreshaji wa vigezo vya juu kupitia uthibitishaji wa mseto ni muhimu hasa pale data zilizowekewa lebo ni chache (Cortes na Vapnik, 1995; Breiman, 2001). Kitu ambacho ni nadra kwa kiasi, katika NLP ya lugha za Kiafrika kama vile katika DH kwa ujumla, ni ulinganishaji wa mbinu mbalimbali chini ya itifaki iliyowekwa: kazi nyingi zilizochapishwa za utambuzi wa toni zinaripoti mnyororo wa kazi moja badala ya ulinganisho uliodhibitiwa. Hili lina umuhimu kwa dhana ya DH ya rasilimali za pamoja za kimbinu: njia zilizoelezwa wazi, zilizoshirikiwa na mfumo wa tathmini ambao jamii ya watafiti inaweza kujenga juu yake, badala ya minyororo iliyotengwa na isiyo na uwezo wa kulinganishwa (Risam, 2019). Ulinganisho wa kimfumo na unaoweza kurudiwa katika paradimu za sifa – wa aina iliyoripotiwa hapa – ni njia moja halisi ambayo utafiti wa kompyuta na lugha katika lugha za Kusini mwa Afrika unaweza kuungana katika miundombinu iliyoshirikishwa badala ya kurudia mifumo isiyoendana ya kutumika mara moja, katika roho ya miito ya utendaji shirikishi na unaowajibika katika utafiti wa AI (Birhane et al., 2022).

## 3 Mbinu

## 3.1 Mchakato wa Majaribio

Mnyororo wa kazi una hatua saba: (1) ugawaji wa silabi kutoka kwa ufafanuzi wa Praat TextGrid (Boersma na Weenink, 2025); (2) kupakia sauti kwa 16 kHz mono (McFee et al., 2015); (3) ugawaji wa jinsia ya mzungumzaji kutoka kwa kidatu cha sauti; (4) uchimbaji wa sifa kwa kila njia; (5) mgawanyiko wa mafunzo/majaribio ambapo hakuna mzungumzaji anayejitokeza katika data za mafunzo na data za majaribio kwa pamoja kwa silabi zenye lebo (Sehemu 3.2), na usanifishaji wa sifa uliowekwa tu kwenye data zoezi; (6) kurekebisha vigezo vya juu kwa kutumia uthibitishaji mtambuka wa mikunjo 5 uliogawanywa kwa makundi ya mzungumzaji; na (7) kufunza upya usanidi uliochaguliwa kwenye wasemaji wa mafunzo, kuutathmini kwenye wasemaji waliotengwa kwa majaribio, na kutabiri toni kwa silabi zisizo na lebo. Viainishaji vyote vitano vilipokea matriksi sawa za sifa, migawanyiko, na mikunjo ya uthibitishaji mtambuka ndani ya kila njia ya uchimbaji wa sifa, ili tofauti zilizozingatiwa ziweze kuhusishwa na uwakilishi au kiainishaji badala ya sampuli.

## 3.2 Seti ya Data

Wazungumzaji na kurekodi. Korasi hii inajumuisha rekodi kutoka kwa wasemaji 15 wa lugha ya Sesotho ya urithi, wenye umri wa miaka 18–28 na wenye ufasaha katika lugha zaidi ya moja, katika mikoa mitatu ya Afrika Kusini (Free State, Soweto, na Vaal), jumla ya faili 540 za sauti: faili 29–31 kwa kila mmoja wa wasemaji 13, 60 kwa msemaji TL, na 90 kwa msemaji NM (Kiambatisho A, Jedwali 3). Jinsia ya msemaji iligawanywa kiotomatiki kutoka kwa wastani wa kidatu cha sauti (mme: 85–180 Hz; mke: 165–255 Hz), kwa kutumia kura ya wengi katika kila faili. Wazungumzaji kumi na wawili wameorodheshwa kama wa kike na watatu (OR, PL, TL) kama wa kiume, na 83.2% ya silabi zimeorodheshwa kama za kike. Huu ni uainishaji kulingana na kidatu cha sauti badala ya taarifa walizotoa wenyewe, na tunazitumia kwa maelezo tu.

Muundo wa sentensi. Maudhui ya sentensi yalibuniwa ili kufunika matukio matatu ya toni (Raborife, 2022): kuenea kwa toni ya juu ndani ya kirai cha kiambishi tegemezi (clitic), kutumia mashina ya kitenzi yenye silabi nyingi katika njeo za sasa na za baadaye; jozi ndogo za msamiati na za kisarufi, kama vile alama za kiima cha mtu wa tatu dhidi ya mtu wa pili na ya umiliki dhidi ya nomino; na uingizaji wa toni ya kisarufi katika umbo la amri, hasi, kamili, na dhamira tegemezi. Mashina ya kitenzi yenye silabi moja yalifutwa kwa sababu tabia yao ya toni ni ngumu (Khoali, 1991). Korasi ya wasemaji 15 hutumia seti hii ya sentensi. Usemi unasomwa badala ya kuwa wa papo kwa papo:

washiriki walisoma sentensi zilizonyeshwa kwenye skrini, kila moja ikiwa na maana yake kwa Kiingereza.

Silabi na lebo. mipaka ya silabi iligunduliwa kutoka kwenye ufafanuzi wa Praat TextGrid, ikitoa mipaka 5,391. Baada ya kuondoa visehemu vyenye sauti iliyokosekana au isiyofikika, silabi 4,056 zilihifadhiwa. Kati ya hizo, 1,278 zina lebo za toni za wataalamu (589 Juu, 689 Chini) na 2,778 hazina lebo. Waweka lebo watatu waliandika sentensi kwa tahajia na lebo za toni kwa kujitegemea na kila mmoja alituma maelezo mafupi ya njia yao. Kutoafikiana kulisuluhishwa na mwafaka wa wengi. Upatanifu kati ya waweka lebo watatu ulikuwa wa wastani (kappa ya pambizo huru κ = 0.41). Silabi zisizo na lebo hazikuthibitishwa. Zinapokea toni zilizotabiriwa kutoka kwa kiainishaji bora (Sehemu 3.5) na zinatumika tu katika uchambuzi wa usambazaji (Sehemu 5.3).

Mgawanyo usio na wasemaji wanaojirudia. Silabi zilizowekewa lebo ziligawanywa kwa kutumia StratifiedGroupKFold (mikunjo mitano, iliyochanganywa, random_state=42), ambapo kila kikundi ni kitengo kimoja cha rekodi (vitengo 16 katika seti iliyowekewa lebo, kila moja ikiwa ya mzungumzaji mmoja), na mkunjo wa kwanza ulichukuliwa kama seti ya majaribio. Wazungumzaji wanne (KN, MM, NN, VS) wanachangia silabi 297 (137 za Juu, 160 za Chini; 23% ya seti zilizowekewa lebo). Wasemaji 11 waliobaki wanatoa silabi 981 za mafunzo (452 za Juu, 529 za Chini). Hakuna msemaji anayeonekana katika migawanyiko yote miwili. Ugawaji wa nasibu wa kiwango cha silabi ungeruhusu silabi za mzungumzaji huyo huyo kuwepo katika sehemu zote mbili, na kuruhusu akustiki maalum ya mzungumzaji kuongeza alama, na ugawaji wa wazungumzaji tofauti umebuniwa kuzuia hili. Idadi kwa kila mzungumzaji iko katika Kiambatisho A. Sehemu ya toni ya Juu inatoka 42% hadi 49% kati ya wazungumzaji, kwa hivyo hakuna mzungumzaji anayetawala usawa wa toni.

## 3.3 Itifaki za Uchimbaji wa Sifa

Jedwali 5 katika Kiambatisho C hutoa muhtasari wa itifaki nne. Kila moja inajaribu dhana tofauti kuhusu wapi habari za H/L zinapatikana: muundo wa harmoniki na F0 (FFT), takwimu za kidatu cha sauti na nishati peke yake (Librosa), envelopu ya spektra iliyo na msingi wa kusikia na mabadiliko ya muda (MFCC), na uwakilishi uliojifunza, usio maalum wa fonetiki (Wav2Vec2). Vipimo vimeelezewa hapa badala ya kwenye jedwali. Vekta ya FFT ina vipimo 24: sifa 16 za spektra maalum za FFT pamoja na sifa nane zinazoshirikiwa na itifaki zote. Vekta ya Librosa ni sifa nane zinazoshirikiwa hizo. Vekta ya MFCC ina vipimo 156, na vekta ya Wav2Vec2 ina 776 (vipimo 768 vya upachikaji pamoja na sifa nane zinazoshirikiwa).

Marekebisho ya dirisha la MFCC. Takwimu za delta na delta-delta za MFCC zinahesabiwa kwa dirisha la fremu tisa kwa chaguo-msingi, jambo ambalo linahitaji sehemu ya angalau sekunde 0.256 kwa hop ya sampuli 512 inayotumika hapa. silabi fupi zaidi haziwezi kutumia dirisha hilo. Mchakato wa awali wa kutolea ulikosa kufanikiwa kwenye silabi hizi na kuacha takwimu zao 144 zilizotokana na MFCC zikikosekana kwa silabi 3,226 kati ya 4,056 (79.5%), na thamani zisizo na data zikibadilishwa na sifuri. Matokeo yaliyoripotiwa yanatumia uchimbaji uliorekebishwa ambapo dirisha ni idadi witiri kubwa zaidi ya fremu inayofaa sehemu hiyo (isiyozidi tisa, isiyopungua tatu). Silabi mbili ni fupi kuliko fremu tatu na zina vipengele vya delta vya sifuri; silabi zingine zote zina vipengele kamili. Matokeo ya awali hayakuripotiwa.

## 3.4 Uchakataji wa Awali wa Data

Sauti ilipakiwa kwa 16 kHz mono kwa kutumia Librosa (McFee et al., 2015). Usanifishaji wa sifa (StandardScaler) ni sehemu ya mnyororo wa kazi wa kila kiainishaji. Unafunzwa tu kwenye mikunjo ya mafunzo na kisha unatumika kwa wasemaji walioachwa nje, jambo ambalo huzuia kuvuja kwa data (Pedregosa et al., 2011). Thamani za MFCC zinazokosekana zinajazwa kwa sifuri (Sehemu 3.3).

## 3.5 Mifano ya Ujifunzaji wa Mashine

Viainishaji vitano, kila moja ikiwakilisha mfumo wa kipekee wa ujenzi wa mfano, vilitathminiwa kwa kila njia ya uchimbaji wa sifa: Regresioni ya Logistiki (msingi wa mstari) (Hosmer et al., 2013), Msitu wa Nasibu (kikundi kilichochanganywa) (Breiman, 2001), Mashine ya Msaada wa Vecta na kiini cha RBF (kikomo cha juu, kilichotumia kiini) (Cortes na Vapnik, 1995; Schölkopf na Smola, 2002), XGBoost (miti iliyoboreshwa kwa gradient) (Chen na Guestrin, 2016), na Perceptron wa Tabaka Nyingi (mtandao wa neva wa mbele) (Hornik et al., 1989). Viainishaji vyote vilitumia scikit-learn (Pedregosa et al., 2011), isipokuwa XGBoost, ambayo ilitumia mfuko wa xgboost (Chen na Guestrin, 2016). Mbegu 42 inapitishwa kama random_state kwa kila sehemu ya nasibu (Sehemu 3.6).

Regresheni ya Logistiki inaunda mfano wa log-odds ya darasa la toni ya Juu kwa mstari, kwa kutumia urekebishaji wa L2:

p05-01.png

Kini cha RBF cha SVM ni

p05-02.png

na sasisho la uongezaji wa mfuatano la XGBoost ni

p05-03.png

ambapo f<sub>t</sub> inachaguliwa katika marudio t ili kupunguza L(y, ˆ y(t-1) ) + Ω(ft), ambapo Ω ni kipengele cha udhibiti kinachoadhibu utata (Chen and Guestrin, 2016).

MLP ilifunzwa kwa kutumia optimiser ya Adam kwa hadi mizunguko 500 (max_iter=500) bila kusitisha mapema; ufaafu kupita kiasi kwa kuzingatia ukubwa mdogo wa mafunzo (silabi 981 za mafunzo) ulidhibitiwa kupitia adhabu ya L2 α na gridi ya muundo katika Kiambatisho B. Makadirio ya uwezekano wa SVM yalirekebishwa kupitia upimaji wa Platt ili kusaidia hesabu ya ROC-AUC.

## 3.6 Uboreshaji wa Vigezo vya Juu na Uwezekano wa Kurudia

Vigezo vya juu vilibainishwa kwa kutumia GridSearchCV kamili kwenye silabi 981 za mafunzo. Uthibitishaji mtambuka wa ndani ulitumia StratifiedGroupKFold (mikunjo mitano, iliyochanganywa, random_state=42), ambayo inahifadhi kila kitengo cha kurekodi, na kwa hivyo kila msemaji, ndani ya mkunjo mmoja, na F1 iliyopimwa kwa uzito ilitumika kama kipimo cha alama. Gridi ya kila njia ina mipangilio 242, ikitoa mafunzo 1,210 ya uthibitishaji mtambuka kwa njia na 4,840 katika njia nne (bila kuhesabu mafunzo upya ya mwisho). Grid na mifumo iliyochaguliwa zimeorodheshwa katika Kiambatisho B. Mfumo uliochaguliwa ulirekebishwa tena kwenye silabi zote za mafunzo na ulipimwa mara moja kwenye wasemaji walioachwa nje.

Mbegu 42 inapitishwa kama random_state kwa kigawanyaji na kwa kila kikadiriaji cha nasibu (Random Forest; uanzishaji wa MLP na kuchanganya mini-batch; makadirio ya uwezekano wa SVM; XGBoost). Kwa vipengele vya scikit-learn, integer random_state hupanda NumPy RandomState, yaani, kizalishaji cha Mersenne Twister (MT19937); XGBoost hutumia kizalishaji chake cha ndani kilichopandwa na thamani ileile. Kizalishaji cha jumla cha NumPy, moduli ya random ya Python, na PyTorch hazikupandwa. Upachikaji wa Wav2Vec2 ulitolewa kwa mfano uliofunzwa awali katika hali ya tathmini (model.eval(), dropout imezimwa) chini ya torch.no_grad(), hivyo utoaji haujumuishi tabaka zozote za nasibu. Mipangilio ya FFT, Librosa (PYIN), na MFCC hutoa matokeo yale yale kila mara. Matokeo yanapaswa kurudiwa chini ya data na toleo la maktaba sawa. Python 3.13.18 ilitumiwa. Toleo la maktaba: scikit-learn 1.6.1, XGBoost 3.4.1,

Librosa 0.11.0, na PyTorch 2.11.0 (ujenzi wa CPU). Daftari za msimbo zinapakia tegemezi zake bila kubainisha matoleo, kwa hivyo tunatoa requirements.txt inayorekodi mazingira (angalia Upatikanaji wa Data na Msimbo).

## 3.7 Vipimo vya Tathmini

Usahihi, ushabaha uliopimwa kwa uzito, kumbuko tambuzi uliopimwa kwa uzito, alama ya F1 iliyopimwa kwa uzito, na ROC-AUC (iliyohesabiwa kwenye uwezekano wa darasa la H) huripotiwa kwenye wasemaji waliotengwa kwa majaribio. Kiainishaji “bora” cha kila mbinu ni kile chenye F1 ya juu zaidi kwenye data iliyotengwa kwa majaribio, ambayo ndiyo kiwango kinachotumika kote. Kwa sababu kiwango hicho kinachagua kwenye seti ya majaribio, tunaripoti pia kiainishaji kilichochaguliwa na uthibitishaji wa mseto; kinatoa mpangilio uleule wa mbinu (Sehemu 5.2). Na n = 297, kipindi cha takriban cha 95% cha Wald kwa usahihi ni ±3.1 pointi za asilimia kwa MFCC, ±3.8 kwa FFT na ±5.2 kwa Librosa. Vipindi hivi hushughulikia silabi kama zinazojitegemea na hukadiria chini kutokuwa na uhakika wakati ambapo wasemaji wanne tu hupimwa.

## 4 Matokeo

## 4.1 Ulinganisho wa Utendaji wa Njia Tofauti

Jedwali 1 linaeleza kiainishaji bora kwa kila mbinu kwa wasemaji waliotengwa kwa majaribio, pamoja na F1 ya uthibitishaji mtambuka ya kiainishaji hicho hicho. MFCC yenye mtandao wa neva ina nguvu zaidi kwenye kila metriki iliyotengwa kwa majaribio, ikatumia sifa 156 dhidi ya 24 (FFT), 776 (Wav2Vec2), na 8 (Librosa). Utaratibu wa ROC-AUC unalingana na utaratibu wa F1 (MFCC > FFT > Wav2Vec2 > Librosa), hivyo nafasi haitegemei metriki. Kwa sababu mtandao wa neva ulichaguliwa kwenye seti ya majaribio, kiainishaji kilichochaguliwa na uthibitishaji mtambuka kinaelezewa pia katika Sehemu 5.2. Tulifanya pia majaribio sahihi ya McNemar ya jozi kwenye silabi 297 zilizotengwa kwa majaribio. MFCC inatofautiana sana na FFT (p = 0.034; 26 dhidi ya silabi 12 zisizolingana), Wav2Vec2 (p < 0.001; 49 dhidi ya 14), na Librosa (p < 0.001; 72 dhidi ya 8). FFT inatofautiana sana na Wav2Vec2 (p = 0.017; 46 dhidi ya 25) na kutoka Librosa (p < 0.001; 63 dhidi ya 13). Majaribio haya huchukulia silabi kuwa huru, ambayo ni ya matumaini wakati wasemaji wanne tu wanajaribiwa. Tofauti ya MFCC–FFT ni ndogo zaidi kati ya hizi na inategemea mgawanyiko mmoja uliotengwa kwa majaribio.

## 4.2 Uthabiti wa Mfano na Athari za Viainishaji

Nyongeza D (Jedwali 6) inaripoti F1 na ROC-AUC kwa ajili ya jozi zote 20 za mbinu na kiainishaji. Mitandao ya neva inaongoza kwa FFT na MFCC, na SVM zenye kiini cha RBF kwa Wav2Vec2 na Librosa. Kwa Wav2Vec2, mfumo wa mstari (LR, F1 0.7833) unafanya vizuri zaidi kuliko mtandao wa neva (0.7732), ikionyesha kuwa upachikaji uliofunzwa awali unatenganishwa kwa urahisi kwa mstari. Ndani ya kila seti ya sifa, kubadilisha kiainishaji hubadilisha F1 kwa 0.041–0.072 tu. Kinyume chake, F1 ya kiainishaji bora inatofautiana kwa 0.227 kati ya MFCC na Librosa, na kiainishaji dhaifu zaidi cha FFT (RF, 0.8112) bado kinazidi kiainishaji bora cha Wav2Vec2 (0.7966). Uwakilishi wa kipengele kwa hiyo hueleza zaidi ya tofauti katika utendaji kuliko kiainishaji.

p06-01.png

Jedwali 1: Kiainishaji bora kwa kila njia, kilichochaguliwa kwa F1 iliyotengwa kwa majaribio (herufi nzito), kwenye seti ya mtihani yenye silabi 297. CV F1 ni F1 ya uthibitishaji mtambuka wa mikunjo 5 uliogawanywa kwa makundi ya wasemaji na iliyopimwa kwa uzito ya kiainishaji hicho hicho. NN = mtandao wa neva (MLP); XGB = XGBoost; SVM = mashine ya vekta ya msaada yenye kiini cha RBF.

Uthabiti dhidi ya uchaguzi wa kiainishaji. Ikiwa kiainishaji cha kila mbinu badala yake kitachaguliwa kwa kutumia uthibitishaji mtambuka, XGBoost inachaguliwa kwa seti nne zote za sifa (CV F1 0.8564, 0.9027, 0.8071, na 0.7554 kwa FFT, MFCC, Wav2Vec2, na Librosa). F1 yake kwenye data za majaribio zilizohifadhiwa ni 0.8511 (FFT), 0.8890 (MFCC), 0.7865 (Wav2Vec2), na 0.6863 (Librosa), pamoja na ROC-AUC 0.9219, 0.9582, 0.8901, na 0.7776. Mpangilio wa mbinu ni uleule chini ya sheria zote mbili (MFCC, FFT, Wav2Vec2, Librosa), hivyo ushindi wa MFCC hautegemei kuchagua mtandao wa neva kwenye seti ya majaribio.

## 4.3 Uchambuzi wa Usambazaji wa Toni

Jedwali 2 linaelezea sehemu ya toni ya juu ya silabi zenye lebo za wataalamu na ya silabi 2,778 zisizo na lebo, ambapo toni ni utabiri wa kiainishaji bora. Kwa silabi zisizo na lebo, viainishaji vinne vinatabiri 32–36% toni ya Juu, dhidi ya 46% toni ya Juu kati ya silabi zenye lebo za wataalamu. Kwa sababu silabi zisizo na lebo hazina data rejea, takwimu hizi haziwezi kuonyesha ni mbinu gani iliyo karibu zaidi na ukweli, na ulinganisho si kipimo cha usahihi. Tofauti katika muundo wa silabi zenye lebo na zisizo na lebo ingesababisha muundo uleule, na data zetu hazitenganishi maelezo hayo kutoka kwa utabiri wa chini wa toni za Juu. Athari za muktadha wa mazungumzo yanayounganishwa (Mixdorff et al., 2011) pia zingeweza kuchangia, lakini hatuzijaribu.

p07-01.png

Jedwali 2: Sehemu ya toni ya juu (%) ya silabi zote 4,056 (lebo za wataalamu ambapo zinapatikana, vinginevi utabiri wa kiainishaji bora) na ya silabi 2,778 zisizo na lebo, ambazo ni utabiri tu.

## 4.4 Masuala ya Gharama za Kikokotozi

Kwa mtazamo wa jumla, Librosa ni mbinu ya haraka zaidi na nyepesi zaidi, na FFT pia ni ya haraka na gharama za ziada ndogo. MFCC inasababisha gharama ya wastani kutokana na aina zake nyingi za vipengele, na Wav2Vec2 ni ya gharama kubwa zaidi, kutokana na mapito ya mbele ya hesabu kupitia Transformer yenye takriban vigezo 95M (mpangilio wa BASE; Baevski et al., 2020) kwenye GPU. Kuzingatia utendaji dhidi ya gharama, FFT inashikilia nafasi ya Pareto-optimal: gharama ya chini ya kompyuta, sawa na ile ya Librosa, pamoja na utendaji bora unaoonekana. Muda wa utekelezaji haukuchunguzwa kwa mfumo.

## 5 Mjadala

## 5.1 Ufasiri wa Matokeo

Uongozi wa MFCC (F1 0.9190, ROC-AUC 0.9583) unalingana na taarifa za toni zikiwa sehemu katika mzingo wa spektra na mienendo yake ya wakati, ambayo vipengele vya delta vinavishika, pamoja na katika F0 na muundo wa harmoniki (Rabiner na Juang, 1993). Seti ya FFT, ikiwa na vipengele 24, inafikia ndani ya 0.047 F1 yake kwa vipimo vichache sana, jambo linaloashiria kuwa vipimo vya F0 na nishati ya harmoniki vinashika sehemu kubwa ya tofauti ya H/L. Kwa sababu vekta ya MFCC pia inajumuisha takwimu za kidatu cha sauti, uongozi huo hauwezi kuhusishwa na taarifa za cepstral pekee; uondoaji vipengele unaotoa takwimu hizo ungehitajika kuonyesha hilo, na hatukuufanya.

Matokeo ya Wav2Vec2 yanashindana na seti zilizotengenezwa kwa mikono lakini hayazizidi: yanashinda Librosa tu na yenyewe yana taarifa muhimu. Sababu nne zinazowezekana zinazoelezea hili ni: (1) umahususi wa kazi, kwani Wav2Vec2 ilibobea kwa utambuzi wa fonimu badala ya toni inayovuka kipande kimoja cha sauti (Baevski et al., 2020); (2) kutofautiana kwa lugha, kwani mafunzo ya awali kwenye mazungumzo ambayo si ya toni kwa kiasi kikubwa huenda hayasababishi uwakilishi unaohusiana na toni katika tabaka zinazotumika hapa; (3) laana ya vipimo, kwani vipimo 768 vya upachikaji dhidi ya silabi 981 za mafunzo huvuta ufaafu kupita kiasi, jambo linalolingana na modeli ya mstari kufanya vizuri kuliko mtandao wa neva kwenye seti hii ya sifa; na (4) urahisi wa kazi yenye makundi mawili tu, kwani mfumo wa H/L unaweza kuwa rahisi kiasi kwamba utoaji wa F0 wazi unatosha. Utendaji dhaifu wa msingi wa Librosa unaonyesha kuwa takwimu za kidatu cha sauti peke yake, bila taarifa za harmoniki au mzingo wa spektra, hupoteza habari za kutofautisha toni.

## 5.2 Uthibitishaji wa Mapendekezo ya Utafiti

P1 inaungwa mkono: FFT na MFCC zinazidi mnyororo wa Librosa kwa pointi 18.0 na 22.7 za F1, na tofauti zote mbili zina umuhimu wa kitakwimu chini ya jaribio la McNemar (Sehemu 5.1). P2 inaungwa mkono kwa sehemu: Wav2Vec2 (F1 0.7966) iko mbele ya Librosa, lakini inafuata FFT kwa pointi 7.5 (tofauti yenye umuhimu wa kitakwimu) na MFCC kwa pointi 12.2 (tofauti yenye umuhimu wa kitakwimu, p < 0.001). Kuhamisha mafunzo hakuchukui nafasi ya uhandisi wa sifa maalum kwa kazi kwa kiwango hiki cha data. P3 inaungwa mkono kwa kiasi: seti ya FFT yenye vipimo 24 inafanya vizuri zaidi kuliko upachikaji wenye vipimo 776 na iko nyuma kwa 0.047 F1 tu kutoka kwa seti ya MFCC yenye vipimo 156, lakini seti kubwa ya MFCC iko mbele. Uchache wa sifa unasaidia ikilinganishwa na uwakilishi mkubwa zaidi, sio ikilinganishwa na bora zaidi.

## 5.3 Athari kwa mifumo ya utambuzi wa toni na rasilimali za pamoja za kimbinu

Kwa matumizi yanayozuiliwa na rasilimali, ambayo yanaweza kuwa sehemu kubwa ya mazingira ya vitendo ya teknolojia ya lugha ya Sesotho, vipengele vya FFT vilivyo na kiainishaji cha mtandao wa neva hutoa usahihi mkubwa zaidi kwa kila kipengele na havihitaji mfano wa nje uliofunzwa kabla, wakati vipengele vya MFCC na mtandao wa neva hutoa usahihi wa juu zaidi kwa gharama ya wastani ya uchimbaji. Wav2Vec2 ilihitaji GPU kwa ajili ya uchimbaji wa sifa na haikuwa sahihi zaidi hapa. Hatukujaribu hali za data ndogo, kwa hivyo ushahidi wa sasa hauungi mkono pendekezo la kutumia Wav2Vec2 katika mazingira yenye data zilizowekewa lebo kidogo sana. Tabia ya MFCC chini ya hali mbalimbali za kurekodi haikujaribiwa,. Mfumo wa Librosa unabaki kufaa kutumika kwa matumizi yenye ucheleweshaji mdogo kwa usahihi wa chini.

Kwa upana zaidi, ulinganisho huu unatolewa kama sehemu inayopendekezwa ya kujengea kwa ajili ya rasilimali za pamoja za kimbinu. Ni mchakato ulioandikwa, wenye mbegu thabiti, na usio na msemaji anayeshirikiwa kati ya mafunzo na majaribio ambao watafiti wengine wanaofanya kazi kwenye Sesotho, au kwenye mifumo ya toni ya Bantu ya Kusini inayohusiana kama Sepedi, Setswana, Kizulu, au Kixhosa, wanaweza kutumia tena, kuongeza, au kupinga na data mpya, badala ya kuanza kila juhudi kutoka kwa mchakato usiochapishwa na usio na uwezo wa kulinganishwa. Ushirikishaji wowote wa korasi, msimbo, na logi za vigezo vya juu unategemea mahitaji ya ridhaa ya wasemaji na udhibiti wa upatikanaji ambayo korasi yoyote ya hotuba ya Kisotho lazima izingatie.

## 5.4 Kulinganisha na Kazi Inayohusiana

Ulinganisho wa moja kwa moja unazuiwa na ukosefu wa utafiti wa kompyuta wa kutambua toni maalum kwa Sesotho, lakini matokeo yanalingana kwa ujumla na kazi zinazohusiana. Kazi kwenye Yoruba, lugha yenye toni tatu, imethibitisha kuwa uwakilishaji uliotegemea Wav2Vec2 unaweza kuboresha utambuzi wa toni katika lugha yenye rasilimali chache, ikiripoti kiwango cha makosa ya toni (TER) cha 17.72% na Wav2Vec2 dhidi ya 19.54% kwa mchanganyiko bora zaidi wa sifa za kawaida (Bengono Obiang et al., 2024). Utafiti huo hutumia lugha tofauti, orodha ya toni, muundo wa kazi (hotuba endelevu badala ya silabi zilizotengwa), na kipimo (TER badala ya F1), hivyo takwimu zake haziwezi kulinganishwa moja kwa moja na zetu. Matokeo yanayolingana ya tafiti hizo ni kwamba uwakilishaji wa kujisimamia uliofunzwa awali unashindana vizuri katika kutambua toni katika lugha yenye rasilimali chache. Matokeo yetu yanaongeza kuwa, kwa kiwango cha data chetu na kwa mfumo wa toni mbili, sifa za spektral za wazi zinaweza kulingana au kuzidi yale. Kazi kwenye usindikaji wa kiotomatiki wa lugha nyingine za Afrika zisizo na rasilimali, kama vile Igbo (Onyenwe, 2017), na mifumo ya hivi karibuni ya uzalishaji wa lugha nyingi inayofunikia mamia ya lugha za Afrika (Adebara et al., 2024) inaonyesha kasi inayokua katika teknolojia ya lugha za Afrika, hata kama utambuzi wa toni unabaki kuwa tatizo maalum zaidi ndani yake.

## 6 Hitimisho na Kazi za Baadaye

Vipengele vya MFCC pamoja na kiainishaji cha mtandao wa neva hupata utendaji bora kwa ajili ya uainishaji wa toni mbili za Sesotho chini ya tathmini bila wasemaji wanaojirudia (F1 0.9190, ROC-AUC 0.9583), mbele ya uwakilishi wa FFT wa vipimo 24 (F1 0.8718), Wav2Vec2 (F1 0.7966), na mnyororo wa Librosa wa kidatu cha sauti na nishati (F1 0.6916). Mpangilio huu unabaki wakati viainishaji vinapochaguliwa kwa kutumia uthibitishaji wa msalaba. Ufunuo mkuu wa majaribio ni kwamba wingi wa vipimo vya vipengele pekee hautabiri utendaji: seti ya spektrali fupi na yenye msingi wa fonetiki inafikia ndani ya 0.047 F1 ya uwakilishi bora na kushinda upachikaji wa kujisimamia wenye vipimo 776. Tunapendekeza MFCC pamoja na mtandao wa neva mahali usahihi unapokuwa muhimu zaidi, na vipengele vya FFT mahali seti ya vipengele inapohitaji kubaki ndogo. Kupima ikiwa uongozi wa MFCC unabaki baada ya kuondoa takwimu zake za kidatu cha sauti, na kutathmini kwa wasemaji wengine, ni hatua zinazofuata mara moja.

Kazi ya siku zijazo inapaswa kuchunguza michanganyiko ya sifa za aina tofauti (kwa mfano, harmoniki za FFT pamoja na upachikaji wa Wav2Vec2), modeli zinazozingatia muktadha ambazo zinajumuisha muktadha wa kiwango cha silabi na kiwango cha neno, uboreshaji wa mwisho hadi mwisho wa mifano ya kujisimamia kwenye data ya toni ya Sesotho, na miundo ya wakati inayounda mfano wa mienendo ya mikondo ya kidatu cha sauti zaidi ya sifa tuli. Pia inapaswa kupanua korasi zilizowekewa lebo na wasemaji wengi na kutumia tathmini ya kuacha-msemaji-nje, kujaribu uthabiti chini ya kelele, na kueneza njia hiyo hadi Kizulu, Kixhosa, Sepedi, na Setswana. Ndani ya rasilimali za pamoja za kimbinu za Kusini mwa Afrika, tunaona mchango thabiti zaidi wa utafiti huu kama itifaki yenyewe ya tathmini inayoweza kurudiwa, ambapo hakuna msemaji anayeshirikiwa kati ya mafunzo na majaribio: sehemu ya pamoja ya kulinganisha ambayo utafiti wa siku zijazo wa kutambua toni za Sesotho na Bantu ya Kusini unaweza kupimwa dhidi yake.

## Upatikanaji wa Data na Msimbo

Rasilimali za pamoja za kimbinu hutegemea vitu vya pamoja (faili, msimbo, data), kwa hiyo mambo yafuatayo yanapatikana kutoka kwa waandishi kwa ombi: (i) hati za msimbo za uchimbaji wa sifa kwa njia zote nne na msimbo wa mafunzo na tathmini kwa viainishaji vyote vitano, ikiwa ni pamoja na mgawanyiko ambapo hakuna msemaji anayeshiriki kati ya seti za mafunzo na tathmini; (ii) faili ya requirements.txt inayorekodi toleo la maktaba zilizotumika; (iii) gridi za vigezo vya juu, rekodi za vigezo bora, na logi za uthibitishaji mtambuka kwa mchanganyiko wote 20 wa njia-viainishaji; na (iv) matriksi za sifa zilizotokana na lebo za toni, ambazo zina vitambulisho vya msemaji na faili na zinapatikana kwa ombi, chini ya masharti katika sehemu ya Mazingatio ya Kimaadili.

## Mapungufu

Seti iliyotengwa kwa majaribio ni ndogo: wasemaji wanne na silabi 297. Vipindi na majaribio ya McNemar huchukulia silabi kuwa huru na hivyo kukadiria chini kutokuwa na uhakika wa kiwango cha msemaji, jambo ambalo linafanya tofauti ya FFT–MFCC (McNemar p = 0.034) kuwa ya kushawishi badala ya kuthibitishwa. Kiainishaji "bora" kinachaguliwa kulingana na F1 ya data iliyotengwa kwa majaribio, ambayo ni ya matumaini makubwa, ingawa XGBoost iliyochaguliwa kwa uthibitishaji mtambuka inatoa mpangilio uleule.

Seti iliyowekewa lebo ni ndogo (silabi 1,278) na isiyo sawa kati ya wasemaji: NM na TL wamechangia silabi 152 na 146 zilizowekewa lebo, na wengine 71–76. Habari kuhusu maeneo haziripotiwi kwa kila msemaji. Tunashughulikia uainishaji wa H/L wa silabi zilizotengwa pekee, kwa hivyo toni sandhi, ushukaji toni, na mwingiliano wa utamkaji katika mazungumzo yaliyounganishwa hazikutathminiwa. Silabi 2,778 zisizo na lebo hazikuthibitishwa, na lebo za jinsia zinatokana na kidatu cha sauti badala ya kuripotiwa na wenyewe. Daftari za msimbo zinasakinisha tegemezi zisizobainishwa matoleo, kwa hivyo kurudia matokeo kwa usahihi pia kunategemea faili ya mahitaji iliyotolewa.

## Masuala ya Kimaadili

Utafiti huo unaripoti data ya hotuba kutoka kwa wasemaji 15. Utafiti huo unajumuisha wasemaji 15 wa Sesotho wa urithi wenye umri wa miaka 18–28 ambao wanazungumza kwa ufasaha lugha zaidi ya moja. Washiriki walisoma sentensi zilizonyeshwa kwenye skrini, baada ya kusoma sentensi tano za mfano ili kuweka nafasi ya mikrofoni. Kabla ya kurekodi, walielezwa madhumuni ya utafiti, walihakikishiwa faragha kwa kutumia majina bandia, walishiriki kwa hiari, na kusaini fomu ya ridhaa rasmi na kukamilisha dodoso la wasifu wa lugha. Hakuna nambari ya marejeleo ya ruhusa ya maadili rasmi iliyotolewa kwa ajili ya utafiti huu. Ugawaji upya wa rekodi na data zilizotokana nazo umewekewa mipaka ya kile ambacho masharti ya ridhaa yanaruhusu, na matriksi za sifa na lebo za toni zinatolewa kulingana na msingi huo huo.

## Marejeo

I. Adebara, A. Elmadany, and M. Abdul-Mageed. 2024. Cheetah: Natural language generation for 517 African languages. In Proceedings of the 62nd Annual Meeting of the Association for Computational Linguistics (ACL), pages 12798–12823.

A. Baevski, Y. Zhou, A. Mohamed, and M. Auli. 2020. wav2vec 2.0: A framework for self-supervised learning of speech representations. In Advances in Neural Information Processing Systems (NeurIPS), volume 33, pages 12449–12460.

Etienne Barnard and Sabine Zerbian. 2010. From tone to pitch in Sepedi. In Proceedings of the 2nd International Workshop on Spoken Languages Technologies for Under-Resourced Languages (SLTU'10), pages 29–34, Penang, Malaysia.

S. G. B. Bengono Obiang, N. Tsopzé, P. M. Yonta, J.-F. Bonastre, and T. Jiménez. 2024. Improving tone recognition performance using Wav2vec 2.0-based learned representation in Yoruba, a low-resourced language. ACM Transactions on Asian and Low-Resource Language Information Processing, 23(12):172:1–172:11.

Ruha Benjamin. 2019. Race after Technology: Abolitionist Tools for the New Jim Code. Polity Press, Cambridge, UK.

Laurent Besacier, Etienne Barnard, Alexey Karpov, and Tanja Schultz. 2014. Automatic speech recognition for under-resourced languages: A survey. Speech Communication, 56:85–100.

Abeba Birhane, Pratyusha Kalluri, Dallas Card, William Agnew, Ravit Dotan, and Michelle Bao. 2022. The values encoded in machine learning research. In Proceedings of the 2022 ACM Conference on Fairness, Accountability, and Transparency (FAccT), pages 173–184.

P. Boersma and D. Weenink. 2025. Praat: Doing phonetics by computer. http://www.praat.org/.Accessed: 16 October 2025.

L. Breiman. 2001. Random forests. Machine Learning, 45(1):5–32.

T. Chen and C. Guestrin. 2016. XGBoost: A scalable tree boosting system. In Proceedings of the 22nd ACM SIGKDD International Conference on Knowledge Discovery and Data Mining (KDD), pages 785–794.

Alexis Conneau, Alexei Baevski, Ronan Collobert, Abdelrahman Mohamed, and Michael Auli. 2021. Unsupervised cross-lingual representation learning for speech recognition. In Proceedings of INTERSPEECH, pages 2426–2430.

C. Cortes and V. Vapnik. 1995. Support-vector networks. Machine Learning, 20(3):273–297.

Marelie Davel and Etienne Barnard. 2008. Pronunciation prediction with Default&Refine. Computer Speech & Language, 22(4):374–393.

S. Davis and P. Mermelstein. 1980. Comparison of parametric representations for monosyllabic word recognition. IEEE Transactions on Acoustics, Speech, and Signal Processing, 28(4):357–366.

C. M. Doke and D. T. Cole. 1961. Contributions to the History of Bantu Linguistics. Witwatersrand University Press, Johannesburg.

M. Doke. 1992. Textbook of Zulu Grammar, 6th edition. Maskew Miller Longman, Cape Town.

K. Hornik, M. Stinchcombe, and H. White. 1989. Multilayer feedforward networks are universal approximators. Neural Networks, 2(5):359–366.

D. W. Hosmer, Jr., S. Lemeshow, and R. X. Sturdivant. 2013. Applied Logistic Regression, 3rd edition. Wiley, Hoboken, NJ, USA.

Pratik Joshi, Sebastin Santy, Amar Budhiraja, Kalika Bali, and Monojit Choudhury. 2020. The state and fate of linguistic diversity and inclusion in the NLP world. In Proceedings of the 58th Annual Meeting of the Association for Computational Linguistics, pages 6282–6293, Online.

B. Khoali. 1991. A Sesotho Tonal Grammar. Phd thesis, University of Illinois.

B. McFee, C. Raffel, D. Liang, D. P. W. Ellis, M. McVicar, E. Battenberg, and O. Nieto. 2015. librosa: Audio and music signal analysis in Python. In Proceedings of the 14th Python in Science Conference (SciPy), pages 18–24.

Hansjörg Mixdorff, Lehlohonolo Mohasi, M. Machobane, and Thomas Niesler. 2011. A study on the perception of tone and intonation in Sesotho. In Proceedings of Interspeech 2011, pages 3181–3184.

Lehlohonolo Mohasi. 2015. Prosody Modelling for a Sesotho Text-to-Speech System Using the Fujisaki Model. Ph.D. thesis, Stellenbosch University. PhD thesis, Stellenbosch University. Handle: 10019.1/97050.

Lehlohonolo Mohasi, Hansjörg Mixdorff, M. Machobane, and Thomas Niesler. 2011. An acoustic analysis of tone in Sesotho. In Proceedings of the 17th International Congress of Phonetic Sciences (ICPhS XVII), pages 1402–1405.

Lehlohonolo Mohasi, Milan Sečujski, Robert Mak, and Thomas Niesler. 2014. A comparison of two prosody modelling approaches for Sesotho and Serbian. In Speech and Computer: 16th International Conference, SPECOM 2014, Novi Sad, Serbia, October 5–9, 2014, Proceedings, volume 8773 of Lecture Notes in Computer Science, pages 34–41, Cham. Springer.

D. Nurse. 2008. Tense and Aspect in Bantu. Oxford University Press, Oxford, UK.

I. E. Onyenwe. 2017. Developing Methods and Resources for Automated Processing of Igbo. Ph.D. thesis, University of Sheffield.

F. Pedregosa, G. Varoquaux, A. Gramfort, V. Michel, B. Thirion, O. Grisel, M. Blondel, P. Prettenhofer, R. Weiss, V. Dubourg, J. Vanderplas, A. Passos, D. Cournapeau, M. Brucher, M. Perrot, and E. Duchesnay. 2011. Scikit-learn: Machine learning in Python. Journal of Machine Learning Research, 12:2825–2830.

Violet M. S. Pule and Kgomotso Theledi. 2023. The impact of the presence of prosodic features (tone markings) on comprehending Setswana words in reading. African Journal of Inter/Multidisciplinary Studies, 5(1):1–12.

L. Rabiner and B.-H. Juang. 1993. Fundamentals of Speech Recognition. Prentice Hall, Englewood Cliffs, NJ.

Mpho Raborife. 2022. Motivation for corpus selection. Unpublished manuscript, Department of Applied Information Systems, University of Johannesburg.

Mpho Raborife, Sigrid Ewert, and Sabine Zerbian. 2015. Improving a tone labelling algorithm for Sesotho. Language Resources and Evaluation, 49(1):19–50.

Roopika Risam. 2019. New Digital Worlds: Postcolonial Digital Humanities in Theory, Praxis, and Pedagogy. Northwestern University Press, Evanston, IL, USA.

B. Schölkopf and A. J. Smola. 2002. Learning with Kernels: Support Vector Machines, Regularization, Optimization, and Beyond. MIT Press, Cambridge, MA, USA.

D. Wissing and J. C. Roux. 2017. The status of tone in Sesotho: A production and perception study. Nordic Journal of African Studies, 26(4):384–402.

## A Idadi kwa Kila Msemaji

Jedwali 3 linatoa muundo wa korasi kwa kila msemaji na sehemu ambayo kila msemaji aligawiwa. “Jinsia inayotawala” ni lebo inayotegemea kidatu cha sauti ambayo inatawala katika silabi za mzungumzaji huyo (F = mwanamke, M = mwanaume).

## B Gridi za Vigezo vya Juu na Mipangilio Iliyochaguliwa

Gridi zilitafutwa kikamilifu kwa kutumia uthibitishaji mtambuka wa mikunjo 5 uliogawanywa kwa makundi ya wasemaji kwenye sehemu ya mafunzo.

Logistic regression: C ∈ {0.01, 0.1, 1.0, 10.0}, solver ∈ {lbfgs, liblinear} (8 configurations). Random forest: nestimators ∈ {50,100,200}, max_depth ∈ {None, 10, 20, 30}, min_samples_split ∈ {2, 5, 10}, min_samples_leaf ∈ {1, 2, 4} (108). SVM: C ∈ {0.1, 1.0, 10.0}, γ ∈ {scale, auto, 0.001, 0.01}, kernel ∈ {rbf, linear} (24). XGBoost: nestimators ∈ {50,100,200}, max_depth ∈ {3, 5, 7}, learning rate ∈ {0.01, 0.1, 0.3}, subsample ∈ {0.8, 1.0} (54).

MLP: hidden_layer_sizes ∈ {(50), (100), (100, 50), (100, 100)}, activation ∈ {relu, tanh}, α ∈ {0.0001, 0.001, 0.01}, learning rate ∈ {constant, adaptive} (48). Jedwali 4 linaorodhesha usanidi uliochaguliwa kwa kila mbinu na kiainishaji.

## C Muundo wa Vipengele na Muhtasari wa Algorithm

Njia inayotegemea FFT. Dirisha la Hamming linatumika kwa kila sehemu kabla ya kuhesabu spektramu ya ukubwa wa FFT, ambapo kitovu cha spektramu, msambazo, kushuka, ulaini, masafa ya kilele, F0 ndani ya masafa ya mazungumzo ya 80–400 Hz, uwiano wa nishati ya harmoniki kwa harmoniki tano za kwanza, usambazaji wa nishati wa bendi nne, na mtiririko wa spektramu hutolewa. Nguvu: kukamata kwa moja kwa moja ya harmoniki, hesabu ya haraka, hakuna utegemezi wa mifano iliyofundishwa mapema, na vipengele vinavyoweza kutafsiriwa kwa kiwango cha fonetiki. Vizuizi: utegemezi wa uchaguzi wa dirisha/vigezo na kelele ya rekodi.

p11-01.png

Jedwali 3: Muundo wa kila mzungumzaji. Sehemu ya majaribio: silabi 137 zilizowekewa lebo Kama Juu na silabi 160 zilizowekewa lebo Kama Chini (297). Sehemu ya mafunzo: silabi 452 zilizowekewa lebo Kama Juu na silabi 529 zilizowekewa lebo Kama Chini (981).

Mfumo wa Librosa. Takwimu za kidatu cha sauti zilizotokana na PYIN, nishati ya RMS, kiwango cha kukatiza sifuri, kitovu cha spektra, na muda wa silabi zimechanganywa kuwa vekta ya sifa yenye vipimo 8. Nguvu: ni rahisi na gharama ya hesabu ni chini. Vizuizi: hakuna uigaji wa wazi wa mzingo wa spektra au harmoniki, jambo linalopunguza uwezo wa kugundua ishara hafifu za toni.

MFCC-based approach. Thirteen MFCCs (with mean/SD/min/max statistics), delta and delta-delta coefficients, spectral contrast, chroma, Tonnetz, and complementary pitch/ZCR/bandwidth/rolloff features are concatenated into a 156-dimensional vector. Strengths: perceptually grounded, captures temporal dynamics via delta features. Limitations: high dimensionality relative to the labelled sample size; possible loss of fine frequency resolution from mel binning.

Njia inayotegemea Wav2Vec2. Sauti inasampuliwa upya hadi 16 kHz na kupitishwa kwenye mfumo wa facebook/wav2vec2-base uliopata mafunzo ya awali (Baevski et al., 2020); hali ya mwisho iliyofichika (768-d) inachanganywa kwa wastani kupitia muda na kuunganishwa na takwimu za kidatu cha sauti, RMS, ZCR, kitovu cha spektra, na muda ili kupata vekta yenye vipimo 776. Nguvu: kuhamisha mafunzo kutoka kwa mafunzo ya awali kwa kiwango kikubwa, hakuna uhandisi wa sifa wa mkono, na uthabiti dhidi ya tofauti za wasemaji. Vizuizi: gharama kubwa ya hesabu, hatari ya juu ya ufaafu kupita kiasi ikizingatiwa sampuli 1,278 zilizowekewa lebo dhidi ya vipimo 768 vya upachikaji, na uwezo mdogo wa kufasiri.

## D Matokeo Yote ya Mbinu na Viainishaji

F1 na ROC-AUC kwa kila jozi ya mbinu na kiainishaji kwenye seti ya majaribio yenye silabi 297.

p12-01.png

Jedwali 4: Vigezo vya juu vilivyochaguliwa kwa kila jozi ya mbinu na kiainishaji, pamoja na F1 ya uthibitishaji wa mseto uliogawanywa kwa makundi ya wasemaji. LR = regresheni ya logistiki; RF = msitu wa nasibu; SVM = mashine ya vekta ya msaada yenye kiini cha RBF au mstari; XGB = XGBoost; NN = MLP.

p12-02.png

Jedwali 5: Njia za uchimbaji wa sifa na muundo wake. Sifa nane zinazoshirikiwa ni wastani wa kidatu cha sauti, SD, kiwango cha chini na cha juu (PYIN), nishati ya RMS, kiwango cha kukatiza sifuri (ZCR), kitovu cha spektra, na muda wa silabi.

p12-03.png

Jedwali 6: F1 ya data iliyotengwa kwa majaribio na ROC-AUC kwa mchanganyiko wote 20 wa njia–kiainishaji (seti ya majaribio ya silabi 297). Ingizo la kiainishaji bora kwa kila njia ni lile lilipo katika Jedwali 1.
