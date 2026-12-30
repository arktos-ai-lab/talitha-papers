> Machine translation (sw) of "Dynamic Layer Selection for Efficient Tone Recognition in Self-Supervised Speech Models" by Saint Germes B. BENGONO OBIANG, Norbert TSOPZE, Paulin MELATAGIA YONTA, https://aclanthology.org/2026.lrec-1.792/, licensed Creative Commons Attribution-NonCommercial 4.0 International (https://creativecommons.org/licenses/by-nc/4.0/). Translation by Ernst van Gassen (Arktos AI Lab), made with open models (fix-deepseek-v4-pro, glossary, madlad-7b, qwen3.6-27b, rescue-deepseek-v4-pro, rescue-deepseek-v4-pro-bank); checked against the original by automated review, and sentences with errors were replaced by another open-model translation; not reviewed by a human; changes were made.

## Uchaguzi wa Tabaka kwa Njia Inayobadilika kwa Utambuzi wa Toni wenye Ufanisi katika Modeli za Usemi za Kujisimamia

Saint Germes B. BENGONO OBIANG, Norbert TSOPZE, Paulin MELATAGIA YONTA

**Taasisi**  
Saint Germes Bienvenu Bengono Obiang, Norbert Tsopze, Paulin Melatagia Yonta  
Department of Computer Science, University of Yaoundé I, Cameroon  
Sorbonne Université - IRD - UMMISCO - F-93143, Bondy, France  


## Muhtasari

Lugha za toni zenye rasilimali chache zinaleta changamoto kubwa kwa teknolojia ya usindikaji wa sauti, kutokana na data zoezi ndogo na jukumu muhimu la tofauti za kiwango cha sauti katika kueleza maana. Makala haya yanatumia mbinu zilizothibitishwa za mchanganyiko wa tabaka kwa uzani kwa utambuzi wa toni katika lugha hizo, kwa kulenga hasa Kiyoruba na Kiyemba. Kwa kujenga juu ya kazi yetu ya awali na uwakilishi wa Wav2vec 2.0 na mbinu ya jumla ya uzani kutoka Yang et al. (2024), tunachunguza utaalamu wa tabaka katika modeli ya usemi ya kujisimamia ya SSA-HuBERT kwa kazi za toni. Uchambuzi wetu wa kimfumo unaonyesha tofauti kubwa za utendaji kati ya tabaka tofauti, huku tabaka za kati kwa ujumla zikifanya vizuri zaidi ya tabaka za chini na za juu kwa kazi za utambuzi wa toni. Ingawa mbinu za kawaida hutumia tu matokeo ya tabaka la mwisho, majaribio yetu yanaonyesha kwamba mchanganyiko wa tabaka zenye uzani hufanya vyema zaidi kuliko tabaka la mwisho kwa uboreshaji wa kiasi linganishi wa 20.4% na 15.8% katika kiwango cha makosa ya toni (TER) kwa Kiyoruba na Kiyemba, kwa mtiririko huo. Mbali na maboresho ya utendaji, mbinu yetu inatoa faida kubwa za ufanisi wa kikokotozi, ikipunguza rasilimali zinazohitajika kwa zaidi ya 90% ikilinganishwa na kutathmini kila tabaka kivyake. Uchambuzi wa uzani wa tabaka uliojifunza unaonyesha mifumo mahususi ya lugha, huku Kiyoruba kikipendelea tabaka za kati na Kiyemba kikitoa uzani zaidi kwa tabaka za awali. Matokeo haya yanatoa maarifa muhimu kuhusu jinsi taarifa za toni zinavyosimbwa katika modeli za usemi za kujisimamia, na yanaonyesha matumizi ya vitendo ya mbinu zilizothibitishwa za kuchanganya tabaka katika miktadha ya lugha yenye rasilimali chache.

## Maneno Muhimu

uchakataji wa usemi, utambuzi wa toni, lugha zenye rasilimali chache, kujifunza kwa kujisimamia, uteuzi wa tabaka unaobadilika

## 1. Utangulizi

Lugha za toni huwasilisha maana ya msamiati au ya kisarufi kupitia mabadiliko ya kiwango cha sauti, ambapo mfuatano wa sehemu unaofanana unaweza kutofautiana kimaana kutegemea toni. Kwa Kiyoruba, kwa mfano, Kí "kusalimu", Ki "mnene", na Kì "kubana kidogo" hutofautiana kwa toni pekee. Kupuuza tofauti kama hizo kunazuia sana utendaji wa mifumo ya utambuzi wa usemi wa kiotomatiki (van Niekerk na Barnard, 2012; Odejobi, 2008).

Lugha nyingi za Afrika zilizo kusini mwa Sahara ni za toni na zinaendelea kuwa na rasilimali chache kutokana na uhaba wa data iliyo na lebo. Maendeleo ya hivi karibuni katika kujifunza kwa kujisimamia (SSL) kwa usemi yametoa uwakilishi bora uliojifunza kutoka korasi kubwa zisizo na lebo (Baevski et al., 2020; Hsu et al., 2021; Chen et al., 2022). Modeli hizi, kama vile Wav2vec 2.0 na HuBERT, zimepata utendaji wenye ushindani katika kazi kadhaa za mkondo wa chini, ikiwa ni pamoja na utambuzi wa usemi katika mazingira ya rasilimali chache.

Bengono OBIANG et al. (2024) walionyesha kwamba uwakilishi wa Wav2vec 2.0 unazidi sifa za spektra za jadi kwa utambuzi wa toni katika Kiyoruba, ukipunguza Kiwango cha Makosa ya Toni (TER) kutoka 19.45% hadi 17.72%. Hii ilithibitisha kuwa vipengele vya SSL vilivyofunzwa kwenye lugha zenye rasilimali nyingi vinaweza kuhamishwa kwa ufanisi kwa kazi za toni. Hata hivyo, utafiti huo ulitegemea tu tabaka la mwisho la modeli iliyofunzwa awali, na hivyo uwezekano wa kupuuza taarifa za ziada kutoka kwa tabaka za kati.

Uchambuzi wa awali wa modeli za SSL umeonyesha utaalamu mahususi wa tabaka: tabaka za chini husimba sifa za mzungumzaji na akustika, tabaka za kati hunasa vidokezo vya kifonetiki na prosodi, na tabaka za juu huwakilisha taarifa za kiisimu na semantiki (Chen et al., 2022). Kwa utambuzi wa toni, vidokezo vya toni vina uwezekano wa kujilimbikizia katika tabaka fulani za kati, lakini uhusiano huu bado haujachunguzwa kwa kiasi kikubwa, hasa katika lugha za toni zenye rasilimali chache.

Ili kushughulikia pengo hili, tunatumia mbinu za mchanganyiko wa matabaka yenye uzani (Yang et al., 2024) kuchunguza utaalamu wa tabaka katika modeli ya SSA-HuBERT kwa utambuzi wa toni katika Kiyoruba na Kiyemba. Tunatathmini kwa utaratibu jinsi taarifa za toni zinavyosambazwa katika matabaka yote na jinsi kuyachanganya kunavyoathiri utendaji na ufanisi. Mbinu hiyo inafuata mbinu ya jumla yenye uzani iliyoanzishwa katika SUPERB, iliyorekebishwa hapa kwa kazi za toni.

michango kuu ya kazi hii ni:

1. Uchambuzi wa kimfumo wa utaalamu wa tabaka katika SSA-HuBERT kwa utambuzi wa toni katika Kiyoruba na Kiyemba, ukionyesha kuwa tabaka za kati hufanya vizuri zaidi kuliko tabaka za chini na za juu.

2. Utumiaji wa mchanganyiko wa tabaka zenye uzani kwa uundaji wa toni, ukifikia upunguzaji linganishi wa TER wa 20.4% kwa Kiyoruba na 15.8% kwa Kiyemba ikilinganishwa na tabaka la mwisho.

3. Udhihirisho wa upunguzaji wa zaidi ya 90% katika muda wa mafunzo na matumizi ya kumbukumbu ikilinganishwa na kufunza modeli tofauti kwa kila tabaka.

4. Ushahidi wa mifumo ya uzani inayotegemea lugha: Kiyoruba hutilia mkazo tabaka za kati, wakati Kiyemba husambaza uzani katika tabaka za awali na za kati.

Matokeo haya yanadhihirisha jinsi habari za toni zinavyosimbwa katika modeli za usemi za kujisimamia na kutoa njia ya vitendo ya kuitumia kwa utambuzi wa toni katika mazingira yenye rasilimali chache. Mbinu iliyopendekezwa ya tabaka zenye uzani inaboresha usahihi huku ikipunguza kwa kiasi kikubwa gharama za kikokotoo, kuwezesha majaribio yenye ufanisi kwa watafiti wenye rasilimali chache.

## 2. Kazi Zinazohusiana

Utambuzi wa toni umechunguzwa kwa kina, hasa kwa Kichina cha Mandarin. Mifumo ya awali ilitegemea vipengele dhahiri vya kiwango cha sauti, kama vile mikondo ya F0. Li et al. (2006) walitumia mitandao ya neva yenye vipengele vya F0 na kufikia usahihi wa 90% kwenye mfuatano wa silabi moja. Kazi ya baadaye ilichunguza uwakilishi wa spektra ili kushinda vikwazo vya F0. Ryant et al. (2014); Chen et al. (2016) walionyesha kuwa vipengele vinavyotegemea MFCC vilifikia Kiwango cha Makosa ya Fremu cha chini (16.36%) kuliko mbinu zinazotegemea F0 (24.22%) kwenye korasi ya Mandarin Broadcast News. Kuunganisha viashiria vingi, ikiwemo muda na nishati, kuliboresha zaidi usahihi hadi karibu 78% (Chen et al., 2014). Lugosch na Tomar (2018) baadaye walianzisha sepitrogramu kwa ajili ya uigaji wa toni za usemi endelevu, wakiripoti Kiwango cha Makosa ya Toni (TER) cha 11.7% kwenye AISHELL-1, kikizidi mbinu za jadi zinazotegemea vipengele.

Mbinu nyingi hizi hutegemea upatanishi sahihi wa sauti wa silabi, ambao ni mgumu kupatikana kwa lugha za toni zenye rasilimali chache. Adams et al. (2017) walipendekeza mbinu isiyotegemea upatanishi ikitumia benki za vichujio na vipengele vya F0 ndani ya mfumo wa LSTM–CTC. Bengono OBIANG et al. (2024) walipanua mkondo huu wa kazi hadi Kiyoruba, wakionyesha kuwa uwakilishaji wa Wav2vec 2.0 unazidi sifa zilizotengenezwa kwa mikono, ukipunguza TER kutoka 19.45% hadi 17.72%. Hata hivyo, ni tabaka la mwisho tu la modeli lililotumika, jambo linaloweza kupuuza habari zilizosimbwa katika tabaka za kati.

Maendeleo ya hivi karibuni katika kujifunza kwa kujisimamia (SSL) yamebadilisha usindikaji wa usemi. Modeli hizi hujifunza uwakilishaji wa akustika wa jumla kutoka kwa data isiyo na lebo kwa kutumia malengo kama vile usimbaji otomatiki (Vincent et al., 2010; Le et al., 2018), kujifunza kwa kulinganisha (Baevski et al., 2020; Schneider et al., 2019), na utabiri uliofichwa (Hsu et al., 2021). HuBERT ilianzisha mkakati wa utabiri uliofichwa ukiongozwa na upangaji makundi nje ya mtandao, wakati WavLM (Chen et al., 2022) iliongeza malengo ya kuondoa kelele na kufikia matokeo ya hali ya juu kwenye kigezo cha SUPERB.

Uchambuzi wa modeli za SSL umefichua kuwa tabaka zao za ndani hubobea katika vipengele tofauti vya usemi (Chmiel et al., 2023). Tabaka za chini hunasa habari za mzungumzaji na akustika, tabaka za kati husimba vipengele vya kifonetiki na kiprodi, na tabaka za juu huwakilisha maudhui ya kiwango cha juu ya kiisimu au semantiki (Chen et al., 2022). Uboreshaji wa kijadi mara nyingi hutegemea tabaka la mwisho, lakini mbinu za hivi karibuni hutumia michanganyiko yenye uzani ya tabaka zote ili kutumia habari za ziada. Katika kigezo cha SUPERB (Hsu et al., 2021), mbinu hii ya jumla yenye uzani ilipata mafanikio thabiti katika kazi na modeli mbalimbali.

Yang et al. (2024) walitoa uchanganuzi wa kiwango kikubwa wa modeli 36 za SSL na kazi 15, wakionyesha kuwa uzani wa tabaka unaoweza kufunzwa unazidi mara kwa mara uchimbaji wa tabaka moja. Matokeo yao yalithibitisha kuwa kazi tofauti hutegemea tabaka mahususi, ingawa uzani uliojifunza hauambatani kila wakati na ubora wa ndani wa tabaka kutokana na upendeleo wa uboreshaji.

Kwa kujenga juu ya maarifa haya, tunatumia mfumo wa mchanganyiko wa tabaka zenye uzani kwa utambuzi wa toni katika lugha za Afrika zenye rasilimali chache. Ingawa uundaji wa kihisabati unafuata itifaki ya SUPERB, utafiti wetu unazingatia jinsi taarifa za toni zinavyosambazwa katika tabaka za SSL-HuBERT. Kazi hii inajumuisha uchanganuzi wa kwanza wa kimfumo wa utaalamu wa tabaka kwa matukio ya toni katika mazingira ya rasilimali chache.

## 3. Njia iliyopendekezwa

Tunapendekeza mfumo wenye ufanisi wa utambuzi wa toni kwa lugha za toni zenye rasilimali chache kulingana na uzani wa tabaka unaobadilika katika modeli za usemi za kujifunza kwa kujisimamia.

## 3.1. Ufafanuzi wa Tatizo

Ukipewa mfuatano wa usemi wa ingizo x = (x<sub>1</sub>, . . . , x<sub>T</sub> ), utambuzi wa toni unalenga kutabiri mfuatano wa toni y = (y<sub>1</sub>, . . . , y<sub>L</sub>), ambapo T na L zinaashiria urefu wa mifuatano ya usemi na toni. Kila toni inatokana na orodha yenye mipaka (k.m., juu, katikati, chini kwa Kiyoruba).

Acha f<sub>θ</sub>(x) iashirie modeli iliyofunzwa awali ya kujisimamia inayozalisha daraja la uwakilishi uliofichwa H = {h<sup>0</sup>, h<sup>1</sup>, . . . , h<sup>N</sup> }, huku h<sup>i</sup> ∈ R<sup>T′×d</sup>. Mbinu za kawaida kwa kawaida hutumia tabaka la mwisho h<sup>N</sup> kwa kazi za mkondo wa chini. Badala yake tunajifunza kitendakazi g<sub>ϕ</sub>(H) kinachokokotoa mchanganyiko wenye uzani wa matabaka yote ili kupata h<sub>combined</sub> ∈ R<sup>T′×d</sup> (Yang et al., 2024), kilichoboreshwa kwa ajili ya utambuzi wa toni. Lengo la mafunzo linapunguza Kiwango cha Makosa ya Toni (TER):

p02-01.png

ambapo ŷ ni mfuatano wa toni uliotabiriwa unaotokana na h<sub>combined</sub>.

## 3.2. SSA-Hubert

Majaribio yanafanywa kwa kutumia SSA-HuBERT (Caubrière na Gauthier, 2024), toleo la HuBERT (Hsu et al., 2021) lililofunzwa awali kwa takriban saa 60 000 za usemi usio na lebo kutoka lugha na lahaja 21 za Afrika. Modeli hiyo inafuata usanidi wa msingi wa HuBERT wenye tabaka 12 za Transformer na vigezo milioni 90. Mafunzo yanahusisha marudio mawili ya utabiri uliofichwa kwa kutumia lebo-bandia zenye msingi wa makundi, kuwezesha mtandao kujifunza kanuni za kiakustiki na kifonetiki. Mafunzo yake ya awali yanayozingatia Afrika hutoa ufunikaji imara wa mifumo ya kiprodi na kifonolojia inayohusiana na lugha za toni, na kuifanya ifae vizuri kwa kazi yetu.

## 3.3. Usanifu wa Modeli

Usanifu uliopendekezwa (Kielelezo 1) unajumuisha vipengele vitatu: kisimbaji cha SSA-HuBERT kilichofunzwa awali, moduli ya upimaji uzito wa tabaka inayobadilika, na kifumbuzi cha RNN chenye mwelekeo-mbili kilichofunzwa kwa hasara ya CTC.

## 3.3.1. Mchanganyiko wa Tabaka wenye Uzito

Kufuatia mbinu ya SUPERB (Yang et al., 2024), kila uwakilishi wa tabaka h<sup>i</sup> hupokea uzito unaoweza kujifunza w<sub>i</sub>, ukitoa jumla yenye uzito:

p03-01.png

Uzani hurekebishwa kwa kutumia kitendakazi cha softmax:

p03-02.png

ambapo λ<sub>i</sub> ni vigezo vinavyoweza kufundishwa na T ni jotoridi inayodhibiti ukali. Viwango vya chini vya T vinasisitiza tabaka chache zinazotawala, wakati viwango vya juu vya T vinahimiza mchanganyiko mpana zaidi. Utaratibu huu huwezesha modeli kutambua kiotomatiki tabaka zenye taarifa zaidi kwa viashiria vya toni, ikitoa ufasirikaji na ufanisi.

## 3.3.2. Kifumbuzi cha RNN cha pande mbili

Uwakilishi uliounganishwa h<sub>combined</sub> hupitishwa kupitia RNN ya pande mbili yenye vipashio vya GRU ili kunasa tegemezi za kimuktadha katika mielekeo yote miwili ya kitemporali. Hali zilizofichwa za mbele na za nyuma huunganishwa na kulishwa kwa tabaka la makadirio ya mstari linalotoa matokeo ya logiti za aina za toni. Muundo huu unaiga kwa ufanisi asili ya toni inayovuka vipande vya sauti kwa kuunganisha taarifa za muktadha zinazozunguka.

## 3.3.3. Uainishaji wa Muda wa Kiunganishi

Dekoda hufunzwa kwa Uainishaji wa Muda wa Kiunganishi (CTC) (Graves et al., 2006), ambao hupatanisha mfuatano wa toni bila ugawaji dhahiri. CTC hushughulikia kiasili pembejeo za urefu tofauti, huruhusu alama tupu kwa fremu zisizo za toni, na huondoa hitaji la rasilimali za upatanishi wa mkono. Hasara ya mafunzo inafafanuliwa kama:

p03-03.png

ambapo p(y|h<sub>combined</sub>) inaashiria uwezekano wa pambizo wa mfuatano lengwa. Wakati wa makisio, mfuatano wa toni hupatikana kwa kutumia usimbuaji wa utafutaji boriti ili kutambua upatanishi unaowezekana zaidi.

Usanifu huu huboresha kwa pamoja usahihi wa utabiri wa toni na ufanisi wa kikokotoo. Uwekaji uzani wa tabaka badilifu hutumia tabaka zenye taarifa zaidi huku ukiepuka gharama ya kufunza modeli tofauti kwa kila tabaka.

## 4. Majaribio

Sehemu hii inaeleza kwa kina seti za data, usanidi wa mafunzo, na matokeo yaliyotumika kutathmini mbinu yetu ya upimaji uzani wa tabaka inayobadilika kwa ajili ya utambuzi wa toni katika lugha za toni zenye rasilimali chache.

## 4.1. Seti za Data

Majaribio yalifanywa kwenye Kiyoruba na Kiyemba, lugha mbili za Afrika za toni zinazotofautiana katika upatikanaji wa rasilimali. Kiyoruba hutoa takriban saa 4 za data zilizo na lebo, huku Kiyemba kikitoa dakika 47 pekee, jambo linaloruhusu tathmini chini ya hali zinazozidi kuwa na vikwazo.

## 4.1.1. Seti ya Data ya Kiyoruba

Tulitumia korasi ya Kiyoruba kutoka kwa Gutkin et al. (2020), iliyo na saa 4 za usemi uliorekodiwa kwa 48 kHz na wazungumzaji 36 wa kiume na wa kike. Hapo awali iliundwa kwa ajili ya TTS na ASR, ilibadilishwa kwa ajili ya utambuzi wa toni kupitia usilabishaji otomatiki (van Niekerk na Barnard, 2012) na uchimbaji wa toni kutoka kwa kila silabi. Lugha ya Yoruba ina toni tatu: ya juu ( ́ ), ya kati ( isiyo na alama), na ya chini ( ̀ ). Ukaguzi wa kibinadamu ulithibitisha usahihi wa toni. Baada ya kuchuja matamshi yaliyozidi sekunde 6 na kufanya sampuli upya kwa 16 kHz, seti ya data ilijumuisha matamshi 3 223 (≈saa 3.3).

## 4.1.2. Seti ya Data ya Yemba

Korasi ya YembaTones (Kenfack Jeuguim et al., 2024) ni seti ya data iliyo na maelezo ya toni za silabi iliyoundwa kwa ajili ya uchanganuzi wa toni. Inajumuisha rekodi 3 420 (dakika 47) kutoka kwa wazungumzaji asilia 11 (wanaume 4, wanawake 7) zinazoshughulikia maneno 344 yaliyopangwa katika seti ndogo 149 za toni. Rekodi zilifanywa kwa 44.1 kHz na kuelezwa kwa mikono kwa faili za Praat TextGrid, zikithibitishwa na wanaisimu. Baada ya kufanya sampuli upya kwa 16 kHz na kusafisha, tulihifadhi matamshi 2 012. Uchakataji wa awali ulitumia Zana ya programu huria ya YembaTones. Seti hii ya data inawakilisha mazingira yenye rasilimali chache mno, ikitumika kama kigezo cha kutathmini uthabiti wa mbinu chini ya usimamizi mdogo.

p04-01.png

Kielelezo 1: Modeli inayopendekezwa ya utambuzi wa toni. Uwakilishi wa tabaka kutoka SSA-HuBERT unapewa uzani kwa njia inayobadilika, unachanganywa, na kuchakatwa na RNN ya pande mbili kwa usimbuaji wa CTC.

## 4.2. Kipimo cha Tathmini

Utendaji wa modeli ulipimwa kwa kutumia Kiwango cha Makosa ya Toni (TER), kilichokokotolewa kama umbali uliosawazishwa wa Levenshtein kati ya mfuatano wa toni uliotabiriwa na wa marejeleo:

p04-02.png

ambapo I, D, na S zinawakilisha uingizaji, uondoaji, na ubadilishaji, na N inaashiria urefu wa marejeleo.

## 4.3. Maelezo ya Utekelezaji

Modeli zote zilitekelezwa kwa SpeechBrain (Ravanelli et al., 2021). Uwakilishi ulitolewa kutoka kwenye tabaka 13 za SSA-HuBERT (ikijumuisha upachikaji wa pembejeo). Isipokuwa kama ilivyoelezwa vinginevyo, jotoridi iliwekwa kuwa T = 1.0. Kifumbuzi kilitumia vizio vya GRU vyenye mwelekeo mbili. Mafunzo yalitumia kiboreshaji cha Adam chenye kiratibishaji kinachobadilika (kiwango cha awali cha kujifunza 1.0, kilichopunguzwa kwa 0.8 wakati hakuna uboreshaji ulionekana). Modeli zilifunzwa kwa epoka 50 kwa ukubwa wa kundi wa 2 kwenye GPU moja ya NVIDIA V100.

## 4.4. Utaratibu wa Mafunzo

Katika majaribio yote, kisimbaji cha SSA-HuBERT kilirekebishwa kwa kina mwisho-hadi-mwisho kwa pamoja na uzani wa tabaka zinazobadilika na kifumbuzi cha BiRNN; hakuna tabaka zilizogandishwa. Sauti ilisawazishwa na kurekebishwa sampuli hadi 16 kHz. Ili kuboresha uthabiti, tulitumia ujalizaji data: (i) kelele ya nyongeza kutoka MUSAN (SNR 5–15 dB) (Ko et al., 2017), (ii) ufunikaji wa muda na upotoshaji (Park et al., 2019), na (iii) msukosuko wa kiwango cha sauti (±5%) ili kuhifadhi mifumo ya toni. TER ya uthibitishaji ilifuatiliwa katika kila epoch, na kusimamisha mapema (uvumilivu = 1) kulihifadhi toleo bora la modeli. Pia tulifuatilia mageuzi ya uzito wa tabaka ili kuchanganua jinsi umuhimu wa tabaka ulivyokua wakati wa mafunzo kwa kila lugha.

## 4.5. Utendaji wa Tabaka Moja

Ili kutambua ni tabaka zipi zinazosimba taarifa za toni kwa ufanisi zaidi, kwanza tulifunza modeli tofauti kwa kila tabaka ya SSA-HuBERT.

## 4.5.1. Kiyoruba

Kielelezo 2 kinaonyesha TER kwa kila tabaka. Tabaka za kati (6–9) zilipata matokeo bora zaidi kwa kiasi kikubwa kuliko tabaka za awali na za mwisho. Tabaka la 8 lilipata TER ya chini kabisa (12.84%), wakati tabaka la mwisho lilifikia 15.66%, sawa na tofauti linganishi ya 21.8%. Mwelekeo huu wa umbo la U unaonyesha kwamba viashiria vya toni hunaswa vyema zaidi katika uwakilishi wa kati, huku tabaka za juu zikipeana kipaumbele taarifa za lugha za ngazi ya juu.

p05-01.png

Kielelezo 2: Utendaji wa TER katika tabaka za SSA-HuBERT kwa Kiyoruba. Tabaka za kati (6–9) zinafanya vizuri zaidi kuliko tabaka za mwanzo na za mwisho.

## 4.5.2. Kiyemba

Kama ilivyoonyeshwa katika Kielelezo 3, seti ya data ya Yemba inaonyesha muundo sawa lakini usio na mpangilio zaidi. Tabaka la 7 lilipata TER bora zaidi (25.37%), wakati tabaka la mwisho lilifikia 30.04%, tofauti linganishi ya 18.5%. Tofauti hii kubwa zaidi huenda inaakisi seti ndogo ya data, lakini mwelekeo wa utendaji bora wa tabaka za kati unabaki thabiti.

## 4.6. Matokeo ya Uzani wa Tabaka kwa Njia Inayobadilika

Jedwali 1 linalinganisha uzani wa tabaka kwa njia inayobadilika dhidi ya msingi na tabaka bora zaidi moja. Kwa Kiyoruba, uteuzi unaobadilika ulipata TER ya 12.46%, ukiwa bora kuliko msingi (15.66%) kwa 20.4% linganishi na tabaka bora zaidi moja (12.84%) kwa 3.0%. Kwa Kiyemba, TER ilipungua kutoka 30.04% hadi 25.29%, ikitoa uboreshaji linganishi wa 15.8%. Matokeo haya yanathibitisha kwamba kuchanganya tabaka kwa njia inayobadilika mara kwa mara kunashinda uteuzi tuli.

p05-02.png

Kielelezo 3: TER katika tabaka za SSA-HuBERT kwa Kiyemba. Tabaka za kati zinashinda tabaka la mwisho licha ya ukubwa mdogo wa data.

Jedwali 1: TER (%) kwa usanidi wa tabaka moja uliochaguliwa na upimaji uzani wa tabaka unaobadilika. Matokeo kamili ya kila tabaka yanaonyeshwa katika Kielelezo 2 na 3.

p05-03.png

∗ Uboreshaji wa kawaida wa mwanzo hadi mwisho kwa kutumia matokeo ya tabaka ya mwisho ya Transformer (Tabaka 12), kama ilivyo kawaida katika mifumo inayotegemea HuBERT.

## 4.7. Usambazaji wa Uzito wa Tabaka

Kielelezo 4 kinaonyesha uzani wa tabaka uliojifunza. Kiyoruba inaonyesha mkazo mkubwa kwenye tabaka za kati (6–9), ikiwa na vilele katika tabaka 6 (0.1474) na 8 (0.1265). Tabaka 12 pia inachangia kwa wastani (0.1058). Kiyemba inaonyesha mgawanyo ulio na uwiano zaidi, ikitoa uzito kwa tabaka za mapema (0, 5) na za kati (6, 7). Mifumo hii tofauti inaakisi uwezo wa kuzoea miundo ya ishara mahususi kwa lugha na ukubwa wa seti ya data.

## 4.8. Ufanisi wa Kuhesabu

Faida kuu ya mbinu iliyopendekezwa ni ufanisi wa hesabu. Tulilinganisha uwekaji uzito unaobadilika na msingi tuli wa tabaka moja, ambapo modeli tofauti hufunzwa kwa kila moja ya tabaka 13.

## 4.8.1. Muda wa Mafunzo

Jedwali la 2 linawasilisha ulinganisho wa muda wa mafunzo. Kwa Kiyoruba, kufunza modeli 13 huru za tabaka moja kulichukua jumla ya saa 37.05, ilhali modeli ya uwekaji uzito unaobadilika ilikamilisha mafunzo katika saa 3.33, ikipunguza muda kwa 91.0%. Kwa Kiyemba, muda wa mafunzo ulishuka kutoka saa 28.6 hadi saa 2.22, ukiwakilisha punguzo la 92.2%. Matokeo haya yanathibitisha kwamba uzani wa tabaka unaobadilika huboresha kwa kiasi kikubwa ufanisi wa mafunzo bila kuathiri usahihi.

p06-01.png

p06-02.png

Kielelezo 4: Usambazaji wa uzani wa tabaka uliorekebishwa kwa Kiyoruba na Kiyemba.

Jedwali 2: Ulinganisho wa muda wa mafunzo (saa) kati ya mbinu tuli na zinazobadilika.

p06-03.png

## 4.8.2. Kumbukumbu na Uhifadhi

Mbinu zote mbili zilitumia takriban 60% ya kumbukumbu ya GPU. Hata hivyo, mpangilio tuli ulihitaji modeli 13 tofauti (≈6.1 GB jumla), wakati modeli inayobadilika ilihitaji moja tu (468 MB), ikitoa punguzo la 92.3% katika uhifadhi. Akiba hizi huwezesha majaribio ya kiwango kikubwa hata kwenye maunzi ya kawaida, zikisaidia utafiti wa rasilimali chache.

## 4.9. Uchambuzi wa Makosa

Kielelezo cha 5 kinalinganisha vipimo vya makosa kati ya modeli tuli na modeli inayobadilika. Kwa Kiyoruba, upimaji uzani unaobadilika hupunguza makosa ya ufutaji kwa 20.3% na makosa ya ubadilishaji kwa 22.5%, ikiboresha TER kwa jumla kwa 20.4% kiasi linganishi. Kwa Kiyemba, makosa ya ufutaji hupungua kwa 54.5%, na kiwango cha makosa ya sentensi hushuka kwa 20.5%. Katika lugha zote mbili, usahihi mahususi wa toni uliboreshwa, hasa kwa toni za kati (Kiyoruba: 88.80%→91.92%; Kiyemba: 69.40%→77.60%). Matokeo haya yanathibitisha kuwa upimaji uzani wa tabaka unaobadilika huboresha uigaji wa mpito wa toni na kupunguza makosa ya kawaida ya utambuzi.

## 5. Mjadala

## 5.1. Uthibitishaji wa Rasilimali Chache na Nguvu za Kimethodolojia

Muundo wetu wa majaribio unalenga kimakusudi hali ngumu zaidi za utambuzi wa toni katika lugha za Afrika. Uchaguzi wa lugha mbili zenye rasilimali chache (Kiyoruba: saa 4; Kiyemba: dakika 47) unatoa hali ya uthibitishaji mkali na halisi kwa miktadha ya kawaida ya lugha za toni za Afrika. Badala ya kutegemea lugha zenye rasilimali nyingi, upunguzaji wa kimaendeleo wa data inayopatikana hutumika kama jaribio la mkazo linaloangazia uthabiti wa mbinu yetu chini ya hali za data zinazozidi kuwa chache.

Utendaji imara wa mbinu ya mchanganyiko wa tabaka zenye uzani kwa kutumia dakika 47 pekee za usemi wa Kiyemba unathibitisha kufaa kwake kwa lugha nyingi za Afrika, ambazo kwa ujumla hazina korasi pana. Uthibitishaji huu ni muhimu kwa kuwa unalingana na hali halisi ya utafiti wa lugha za toni barani Afrika, ambapo data zilizo na maelezo ni chache. Kujumuisha lugha zenye rasilimali nyingi kungepunguza uhalali wa kiikolojia wa tathmini yetu, na kuiepusha na changamoto halisi ya rasilimali chache tunayolenga kushughulikia.

Zaidi ya hayo, tofauti kati ya seti ya data ya Kiyemba ya maneno yaliyotengwa na seti ya data ya Kiyoruba ya usemi endelevu huimarisha uthabiti wa uthibitishaji wetu. Uwezo wa mbinu yetu kufanya vizuri katika hali hizi mbalimbali unaonyesha kwamba mbinu ya mchanganyiko wa tabaka zenye uzani inajumlisha kwa ufanisi kwa utambuzi wa toni katika kiwango cha neno na usemi endelevu, jambo ambalo ni muhimu kwa kupelekwa kwa upana katika lugha za Afrika.

p07-01.png

Kielelezo 5: Uchambuzi wa vipimo vya makosa: Uchaguzi wa tabaka unaobadilika dhidi ya tuli katika utambuzi wa toni za Kiyoruba na Kiyemba. Vipimo: TER (Kiwango cha Makosa ya Toni), SER (Kiwango cha Makosa ya Sentensi), INS (Uingizaji), DEL (Ufutaji), SUB (Ubadilishaji), na usahihi wa kila toni (HT, MT, LT).

## 5.2. Upatikanaji wa Kikompyuta kwa Utafiti wenye Rasilimali Chache

Mafanikio makubwa ya ufanisi wa kikompyuta, yenye upunguzaji wa zaidi ya 90% katika muda wa mafunzo na upunguzaji wa 92.3% katika mahitaji ya hifadhi, hufanya mbinu yetu iweze kufikiwa hasa na watafiti wanaofanya kazi kwa rasilimali chache. Ufanisi kama huo huwezesha ushiriki mpana katika ukuzaji wa teknolojia ya usemi kwa lugha zisizowakilishwa vya kutosha na hupunguza vikwazo vya kuingia kwa taasisi zenye uwezo mdogo wa kikompyuta. Ufikiaji huu ni hatua muhimu kuelekea ushiriki sawa wa utafiti na maendeleo endelevu ya teknolojia za usemi barani Afrika.

## 5.3. Mapungufu na Maelekezo ya Baadaye

Ingawa utafiti wetu kuhusu Kiyoruba na Kiyemba unatoa ushahidi wa kusadikisha wa ufanisi wa mchanganyiko wa tabaka zenye uzani katika miktadha ya toni yenye rasilimali chache, bado una mapungufu katika ufunikaji wa kiisimu. Kazi ya baadaye inapaswa kulenga kupanua uchambuzi huu kwa anuwai pana ya lugha za Afrika kadri seti za data za jamii zinavyopatikana.

Zaidi ya hayo, matumizi yetu ya kigezo kisichobadilika cha jotoridi (T = 1.0) hurahisisha modeli na inaweza kuboreshwa kwa mafanikio zaidi. Kuchunguza mpangilio wa kisimbaji kilichogandishwa, ambapo ni uzani wa tabaka na kifumbuzi cha BiRNN pekee ndivyo hujifunzwa huku vigezo vya SSA-HuBERT vikibaki bila kubadilika, kungesaidia kutenganisha mchango wa uzani wa tabaka kutoka kwa urekebishaji wa kisimbaji. Mikakati mbadala kama vile wastani wa sare, umakini wa kitabaka, uteuzi mdogo wa juu-K, na muunganisho pamoja na upunguzaji wa vipimo inahitaji uchunguzi.

Tulipendelea uzani wa kiskala uliojifunza kwa sababu ya mzigo wake mdogo wa kigezo na ufasirikaji katika mazingira yenye rasilimali chache. Kulinganisha mbinu hizi ni mwelekeo muhimu kwa kazi ya baadaye.

## 6. Hitimisho

Utafiti huu ulichunguza utaalamu wa kitabaka katika modeli za usemi za kujisimamia zenyewe kwa utambuzi wa toni katika lugha za toni zenye rasilimali chache. Kwa kutumia mbinu ya mchanganyiko wa tabaka yenye uzani ya Yang et al. (2024), tulifanya uchambuzi wa kwanza wa kimfumo wa jinsi tabaka tofauti katika SSA-HuBERT zinavyosimba taarifa za toni kwa lugha za Afrika, tukilenga Kiyoruba na Kiyemba.

Matokeo yetu yanaonyesha kwamba tabaka za kati za SSA-HuBERT hunasa taarifa za toni kwa ufanisi zaidi kuliko tabaka za chini au za juu. Mbinu ya mchanganyiko wenye uzito ilifikia maboresho linganishi ya Kiwango cha Makosa ya Toni (TER) ya 20.4% na 15.8% juu ya misingi ya tabaka la mwisho kwa Kiyoruba na Kiyemba, mtawalia, huku ikipunguza mahitaji ya kikompyuta kwa zaidi ya 90% ikilinganishwa na kufunza modeli tofauti kwa kila tabaka.

Uchambuzi wa uzani uliojifunza ulifichua mielekeo mahususi ya lugha: Kiyoruba ilipendelea tabaka za kati, wakati Kiyemba ilionyesha usambazaji sawa zaidi kati ya tabaka za awali na za kati. Matokeo haya yanasisitiza uwezo wa kubadilika wa mbinu za mchanganyiko wa tabaka zenye uzito na asili tegemezi ya lugha ya uwakilishi wa toni katika modeli za kujisimamia.

Kinachojulikana zaidi, matokeo ya Kiyemba, yaliyofikiwa kwa dakika 47 tu za data ya mafunzo, yanaonyesha kuwa mbinu yetu inawezekana kwa mazingira yenye ukomo mkubwa wa rasilimali yanayobainisha utafiti wa lugha za Kiafrika. Ufanisi mkubwa wa kimahesabu wa mbinu hiyo unaifanya ipatikane kwa vikundi vya utafiti vyenye miundombinu finyu, ikifungua njia kwa utambuzi wa toni unaoweza kupanuka katika mamia ya lugha za toni za Kiafrika zisizowakilishwa vya kutosha.

Kwa ujumla, kazi hii inaweka msingi wa kivitendo wa utambuzi wa toni unaoelezeka na wenye ufanisi katika miktadha yenye rasilimali chache. Uwezo wake wa kubadilika katika aina za usemi (zilizotengwa dhidi ya mfululizo) na mifumo ya toni unaiweka kama suluhisho lenye matumaini kwa mipango ya baadaye ya teknolojia ya lugha ya Kiafrika.

Utafiti wa siku za usoni unapaswa kufuatilia upanuzi unaoongozwa na jamii wa seti za data, uboreshaji wa jotoridi, na uchunguzi wa mikakati ya hali ya juu ya mchanganyiko wa tabaka ili kuongeza utendaji zaidi katika mazingira yenye vikwazo vya rasilimali.

## Maelezo

1 https://github.com/germes96/YembaTones-Toolkit

## 7. Marejeo

Oliver Adams, Trevor Cohn, Graham Neubig, and Alexis Michaud. 2017. Phonemic transcription of low-resource tonal languages. In Proceedings of the Australasian Language Technology Association Workshop 2017, pages 53–60, Brisbane, Australia.

Alexei Baevski, Yuhao Zhou, Abdelrahman Mohamed, and Michael Auli. 2020. wav2vec 2.0: A framework for self-supervised learning of speech representations. In Advances in Neural Information Processing Systems, volume 33, pages 12449–12460. Curran Associates, Inc.

S.G.B. Bengono OBIANG, Paulin Melatagia Yonta, Norbert Tsopze, Jean-Francois Bonastre, and Tania Jimenez. 2024. Improving tone recognition performance using wav2vec 2.0-based learned representation in yoruba, a low-resourced language. ACM Trans. Asian Low-Resour. Lang. Inf. Process., 1(1).

Antoine Caubrière and Elodie Gauthier. 2024. Africa-centric self-supervised pre-training for multilingual speech representation in a sub-saharan context.

Charles Chen, Razvan C. Bunescu, Li Xu, and Chang Liu. 2016. Tone classification in mandarin chinese using convolutional neural networks. In Interspeech.

Mingming Chen, Zhanlei Yang, and Wen-Ju Liu. 2014. Deep neural networks for mandarin tone recognition. pages 1154–1158.

Sanyuan Chen, Chengyi Wang, Zhengyang Chen, Yu Wu, Shujie Liu, Zhuo Chen, Jinyu Li, Naoyuki Kanda, Takuya Yoshioka, Xiong Xiao, Jian Wu, Long Zhou, Shuo Ren, Yanmin Qian, Yao Qian, Jian Wu, Michael Zeng, Xiangzhan Yu, and Furu Wei. 2022. Wavlm: Large-scale self-supervised pre-training for full stack speech processing. IEEE/ACM Transactions on Audio, Speech, and Language Processing, 30:3451–3460.

Wojciech Chmiel, Joanna Kwiecień, and Kacper Motyka. 2023. Saliency map and deep learning in binary classification of brain tumours. Sensors, 23(9).

Alex Graves, Santiago Fernández, Faustino Gomez, and Jürgen Schmidhuber. 2006. Connectionist temporal classification: Labelling unsegmented sequence data with recurrent neural networks. In Proceedings of the 23rd International Conference on Machine Learning, ICML '06, page 369–376, New York, NY, USA. Association for Computing Machinery.

Alexander Gutkin, Işın Demirşahin, Oddur Kjartansson, Clara Rivera, and Kọ́lá Túbọ̀sún. 2020. Developing an Open-Source Corpus of Yoruba Speech. In Proceedings of Interspeech 2020, pages 404–408, Shanghai, China. International Speech and Communication Association (ISCA).

Wei-Ning Hsu, Benjamin Bolte, Yao-Hung Hubert Tsai, Kushal Lakhotia, Ruslan Salakhutdinov, and Abdel rahman Mohamed. 2021. Hubert: Self-supervised speech representation learning by masked prediction of hidden units. IEEE/ACM Transactions on Audio, Speech, and Language Processing, 29:3451–3460.

Marc Sturm Kenfack Jeuguim, Paulin Melatagia Yonta, and Etienne Sandembouo. 2024. Yembatones: A syllable-tone annotated dataset for speech recognition and prosodic analysis of the yemba language. Data in Brief, 52:109860.

Tom Ko, Vijayaditya Peddinti, Daniel Povey, Michael L. Seltzer, and Sanjeev Khudanpur. 2017. A study on data augmentation of reverberant speech for robust speech recognition. In 2017 IEEE International Conference on Acoustics, Speech and Signal Processing (ICASSP), pages 5220–5224.

Tuan Anh Le, Maximilian Igl, Tom Rainforth, Tom Jin, and Frank Wood. 2018. Auto-encoding sequential monte carlo. In 6th International Conference on Learning Representations, ICLR 2018, Vancouver, BC, Canada, April 30 - May 3, 2018, Conference Track Proceedings. OpenReview.net.

Xu Li, Zhang Wenle, Zhou Ning, Lee Chaoyang, Li Yongxin, Chen Xiuwu, and Zhao Xiaoyan. 2006. Mandarin chinese tone recognition with an artificial neural network. Journal of Otology, 1(1):30–34.

Loren Lugosch and Vikrant Singh Tomar. 2018. Tone recognition using lifters and ctc. In Interspeech.

Odetunji Ajadi Odejobi. 2008. Recognition of tones in yorùbá speech: Experiments with artificial neural networks. In Speech, Audio, Image and Biomedical Signal Processing using Neural Networks.

Daniel S. Park, William Chan, Yu Zhang, Chung-Cheng Chiu, Barret Zoph, Ekin D. Cubuk, and Quoc V. Le. 2019. Specaugment: A simple data augmentation method for automatic speech recognition. In Interspeech 2019. ISCA.

Mirco Ravanelli, Titouan Parcollet, Peter Plantinga, Aku Rouhe, Samuele Cornell, Loren Lugosch, Cem Subakan, Nauman Dawalatabad, Abdelwahab Heba, Jianyuan Zhong, Ju-Chieh Chou, Sung-Lin Yeh, Szu-Wei Fu, Chien-Feng Liao, Elena Rastorgueva, François Grondin, William Aris, Hwidong Na, Yan Gao, Renato De Mori, and Yoshua Bengio. 2021. SpeechBrain: A general-purpose speech toolkit. arXiv preprint arXiv:2106.04624.

Neville Ryant, Jiahong Yuan, and Mark Liberman. 2014. Mandarin tone classification without pitch tracking. In 2014 IEEE International Conference on Acoustics, Speech and Signal Processing (ICASSP), pages 4868–4872.

Steffen Schneider, Alexei Baevski, Ronan Collobert, and Michael Auli. 2019. wav2vec: Unsupervised pre-training for speech recognition. In Interspeech 2019, pages 3465–3469.

Daniel R. van Niekerk and Etienne Barnard. 2012. Tone realisation in a yorùbá speech recognition corpus. In Proc. 3rd Workshop on Spoken Language Technologies for Under-Resourced Languages (SLTU 2012), pages 54–59.

Pascal Vincent, Hugo Larochelle, Isabelle Lajoie, Yoshua Bengio, and Pierre-Antoine Manzagol. 2010. Stacked denoising autoencoders: Learning useful representations in a deep network with a local denoising criterion. J. Mach. Learn. Res., 11:3371–3408.

Shu-wen Yang, Heng-Jui Chang, Zili Huang, Andy T. Liu, Cheng-I Lai, Haibin Wu, Jiatong Shi, Xuankai Chang, Hsiang-Sheng Tsai, Wen-Chin Huang, Tzu-hsun Feng, Po-Han Chi, Yist Y. Lin, Yung-Sung Chuang, Tzu-Hsien Huang, WeiCheng Tseng, Kushal Lakhotia, Abdelrahman Mohamed, Shang-Wen Li, Shinji Watanabe, and Hung-yi Lee. 2024. A large-scale evaluation of speech foundation models. IEEE/ACM Transactions on Audio, Speech, and Language Processing, 32:2884–2899.
