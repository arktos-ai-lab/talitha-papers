> Machine translation (sw) of "Using Subword-Embeddings for Bilingual Lexicon Induction in Bantu Languages" by Adrian Breiding, Alan Akbik, https://aclanthology.org/2026.africanlp-main.29/, licensed Creative Commons Attribution 4.0 International (https://creativecommons.org/licenses/by/4.0/). Translation by Ernst van Gassen (Arktos AI Lab), made with open models (fix-deepseek-v4-pro, glossary, madlad-7b, opus-mt, qwen3.6-27b, rescue-qwen3.5-397b); checked against the original by automated review, and sentences with errors were replaced by another open-model translation; not reviewed by a human; changes were made.

## Kutumia Upachikaji wa Kisehemu cha Neno kwa Uanzishaji wa Msamiati wa Lugha Mbili katika Lugha za Kibantu

Adrian Breiding, Alan Akbik

**Taasisi**  
Adrian Breiding  
Alan Akbik  
  


## Muhtasari

Uanzishaji wa Msamiati wa Lugha Mbili (BLI) ni zana muhimu katika tafsiri ya mashine na kujifunza kwa kuhamisha mafunzo kati ya lugha, lakini bado ni changamoto kwa lugha zinazojumlisha na zenye rasilimali chache. Katika kazi hii, tunachunguza matumizi ya upachikaji wa nusu-neno uliopimwa katika BLI kwa lugha zinazojumlisha. Pia tunatathmini mbinu ya kulinganisha grafu na mbinu ya BLI inayotumia Procrustes katika lugha mbili za Kibantu, na kutathmini ufanisi wake katika familia ya lugha ambayo hapo awali haikuchunguzwa vya kutosha. Matokeo yetu kwa Kiswahili yenye alama wastani ya P@1 ya 51.84% kwa kamusi ya maneno 3000 yanaonyesha mafanikio ya mbinu hiyo kwa lugha za Kibantu. Upachikaji wa nusu-neno uliopimwa hufanya kazi kwa ushindani katika Kiswahili na kushinda upachikaji wa neno katika majaribio yetu na Kizulu.

## 1 Utangulizi

Uanzishaji wa Msamiati wa Lugha Mbili (BLI) ni kazi ya kuzalisha kiotomatiki jozi za tafsiri kutoka kwa korasi za lugha moja, kwa kawaida kwa kutumia kamusi ndogo ya mbegu ili kusawazisha nafasi mbili tofauti za semantiki. Kwa mfano wa matokeo yanayotokana, angalia Kielelezo 1. Misamiati hii hutumika kama daraja muhimu kwa kazi nyingi za NLP, kama vile kutoa tafsiri kwa maneno yaliyo nje ya msamiati katika Tafsiri ya Mashine (MT) (Irvine na Callison-Burch, 2017) na kurahisisha kuhamisha mafunzo kati ya lugha kwa lugha zisizowakilishwa vya kutosha (Wang et al., 2022).

Licha ya uwezo wake, utafiti wa sasa wa BLI unazuiwa na upendeleo mkubwa wa "rasilimali na uhusiano". Kazi nyingi inazingatia jozi za lugha zenye rasilimali nyingi na zinazohusiana kwa karibu ambapo korasi za msingi hutoka kwenye vikoa vinavyofanana. Zaidi ya hayo, tathmini zinazodaai kushughulikia mazingira ya rasilimali ndogo mara nyingi hufanya hivyo kwa kupunguza sampuli za seti kubwa za data (Marchisio et al., 2022), badala ya kukabiliana na kelele na upungufu wa mazingira halisi ya rasilimali ndogo. Ingawa juhudi za hivi karibuni zimeanza kuziba pengo hili (Nakashole, 2019; Bhowmik na Ralescu, 2023), lugha za Kiafrika, hasa familia ya lugha za Kibantu, bado hazipatikani katika fasihi.

p01-01.png

Picha 1: Sehemu kutoka kamusi ya lugha mbili ya Kiswahili-Kiingereza iliyotengenezwa.

p01-02.png

Picha 2: Uonyeshaji wa kimfumo wa uanzishaji wa msamiati wa lugha mbili kwa kutumia upachikaji

Upungufu wa msingi zaidi, hata hivyo, uko katika dhana za usanifu wa miundo ya BLI iliyopo. Takriban mbinu zote za sasa zimejengwa juu ya upachikaji wa kiwango cha neno, ambao hushughulikia maneno kama vitengo visivyoweza kugawanywa, vya atomiki. Paradimu hii inadhani ulinganifu wa moja kwa moja kati ya maneno katika lugha tofauti. Zaidi ya hayo, mbinu mara nyingi hudhania kuwepo kwa ramani ya mstari kati ya nafasi za upachikaji za lugha hizo mbili, dhana inayojulikana kama nadharia ya isomorphism (Søgaard et al., 2018). Angalia Picha 2 kwa mfano. Ingawa hii inaweza kuwa kweli kwa lugha zenye mofolojia rahisi au zinazohusiana (k.m., Kiingereza na Kihispania), inashindwa kutumika kwa mofolojia ya kuunganisha (agglutinative) ya lugha za Kibantu.

p02-01.png

Kielelezo 3: Tofauti za Viambishi Awali na Viambishi Tamati katika Kiswahili (Encyclopaedia Britannica Editors, 2025)

Changamoto za Mofolojia Unganishi. Katika lugha za Kibantu, mzizi mmoja wa kitenzi unaweza kuzalisha maumbo kadhaa ya kipekee ya usoni kwa kuongeza viambishi awali vya ngeli, viashiria vya njeo, na viambishi tamati vya unyambuaji (angalia Kielelezo 3). BLI inapofanywa katika kiwango cha neno, hii husababisha kushindwa mbili muhimu:

Ugawanyiko wa Msamiati: Maana ya semantiki ya mzizi mmoja imetawanyika katika makumi ya "atomu" za kipekee (k.m., ninauza, utauza, walituuza), kila moja ikijitokeza kwa mara chache. Hii inazuia mfumo kujifunza uwakilisho unaoungana kwa dhana kuu ("kuuza"). Angalia Picha 1 kwa mfano.

Upangaji Mbaya wa Kimuundo: Neno moja changamano katika Kiswahili mara nyingi hubeba kile kinacholingana kimaana na kirai kizima cha Kiingereza. Hii inasababisha kutofautiana kwa kijiometri kati ya nafasi za upachikaji, na kufanya mbinu za ramani ya mstari kama njia ya orthogonal Procrustes kuwa hazitoshi kimahesabu.

Katika makala hii, tunakabiliana na changamoto hizi kwa kuchunguza BLI kwa lugha mbili za Kibantu zinazowakilisha familia hiyo: Kiswahili na Kizulu. Tunatumia maktaba ya Fundus (Dallabetta et al., 2024) kujenga korasi maalum zinazotegemea magazeti na kuzalisha kamusi za mbegu kupitia Google Translate. Ili kuvuka mipaka ya mifano ya kiwango cha neno, tunapendekeza na kutathmini matumizi ya upachikaji wa kiwango cha chini ya neno.

Tunajaribu zaidi mbinu mseto inayochanganya ulinganishaji wa grafu na ramani inayotegemea Procrustes (Marchisio et al., 2022), ikitoa, kwa ufahamu wetu, tathmini ya kwanza makini ya mfumo huu kwenye jozi za Kibantu-Kiingereza. Hatimaye, tunachambua kiwango cha isomorfia kati ya nafasi hizi ili kuhesabu ugumu wa kazi ya BLI ya Kibantu-Kiingereza.

Mchango. Michango yetu kuu ni:

Kutambua na kuonyesha hali za kushindwa za BLI ya kiwango cha neno zinapotumika kwa muundo wa lugha za familia ya Bantu.

Kuthibitisha kwamba upachikaji wa visehemu vya maneno hupunguza kushindwa huku kwa kunasa tofauti fiche za kimofolojia na kuboresha upatanishi na Kiingereza.

Kutoa kiwango cha kulinganisha kwa BLI kwenye lugha mbili za Afrika zenye rasilimali ndogo kwa kutumia seti za data halisi, zisizo na uigaji.

## 2 Kazi Zinazohusiana

Harris (1954) anadharia kwamba maneno katika muktadha uo huo mara nyingi yana maana iyo hiyo. Kufuatia hisia hii, Mikolov et al. (2013b) waliwasilisha mbinu ambapo mtandao wa neva wa mbele wa tabaka moja hutumika kutabiri neno kulingana na muktadha wake, na upachikaji unaweza kutolewa kutoka kwa uzito wa tabaka lililofichwa. Katika majaribio yao, waligundua kwamba upachikaji huu unachukua baadhi ya habari za semantiki kwa kuhesabu "Madrid" - "Spain" + "France" na kutoa jirani wa karibu, ambayo hutoa "Paris".

Majaribio na Kikorea na Kiswahili, lugha zote mbili (zaidi) za kuambatanisha, yanaonyesha utendaji wa juu zaidi wakati wa kutumia upachikaji unaojua silabi (Shikali et al., 2019; Choi et al., 2017). Katika mazingira yote mawili, watafiti walitengeneza vekta za silabi zilizofundishwa pamoja na mtandao wa neva wa convolutional. Kwa kuwa mbinu hizi zinahitaji rasilimali zaidi, tulilenga njia mbadala: upachikaji wa Byte-Pair, ambao una faida ya kuhitaji kiasi kidogo cha rasilimali ikilinganishwa na mbinu nyingine za upachikaji wa vipashio vya sehemu ndogo za maneno (Sennrich et al., 2016; Heinzerling na Strube, 2018). Ni msingi wa usimbaji wa Byte-Pair (Gage, 1994), ambapo alama mpya mara kwa mara huchukua nafasi ya jozi ya alama inayotokea mara nyingi zaidi. Baada ya usimbaji, alama zinapaswa kuwakilisha mnyororo wa herufi zinazotumika sana. Kufundisha upachikaji kwenye alama hizi kutasababisha ziakisi vijineno vinavyotokea mara nyingi kwa matumaini ya kulingana na mofimu zenye maana. Kwa kubadilisha idadi ya operesheni za kuunganisha, upachikaji unaotokea unaweza kubadilishwa ili kuwakilisha mfuatano mfupi wa herufi au maneno mengi yanayotokea mara nyingi hasa.

## 2.1 Njia ya Procrustes

Mikolov et al. (2013a) waliwasilisha wazo la awali ambalo baadaye lilisababisha mbinu ya Procrustes baada ya ugunduzi kwamba upachikaji unaweza kukamata utaratibu wa lugha. Kwa hiyo, kupendekeza ramani kutoka nafasi ya upachikaji wa chanzo hadi nafasi ya upachikaji wa lengo ilionekana kuwa ya maana. Kwa kusema kwa hakika, ukipewa seti ya jozi za maneno na upachikaji wake unaolingana {x<sub>i</sub>, z<sub>i</sub>}<sub>i=0</sub><sup>n-1</sup> ambapo x<sub>i</sub>, z<sub>i</sub> ∈ ℝ<sup>d</sup>, lengo ni kupata matriksi W ∈ ℝ<sup>d×d</sup>, ili Wx<sub>i</sub> iwe makadirio mazuri ya z<sub>i</sub>. Hii inaweza kuwakilishwa kama tatizo la uboreshaji lifuatalo:

p03-01.png

Kielelezo 4: Utazamaji wa mbinu ya Procrustes. Imebadilishwa kutoka Marchisio et al. (2021)

p03-02.png

Kuwekea kikomo W ∈ O(d) ili iwe ya pembemraba na kubadilisha kanuni ya Euklidi kwa kanuni ya Frobenius hutoa tatizo la Procrustes la pembemraba, ambalo linaweza kutatuliwa kikamilifu (Conneau et al., 2018). Baada ya kupata ramani kati ya nafasi za upachikaji, sasa tunaweza kuitumia kutabiri tafsiri. Katika makala asilia, hili lilifanywa kwa kutoa majirani wa karibu zaidi kwa kutumia kipimo cha ufanano wa cosine. Katika nafasi zenye vipimo vya juu, inaweza kuonekana kwamba kinachojulikana kama vituo vya miunganisho mingi (hubs) na vituo vya miunganisho michache (anti-hubs) vinaundwa. Hizi hubs ni majirani karibu kwa pointi nyingi nyingine kwa uwezekano wa juu, wakati anti-hubs si majirani karibu kwa pointi yoyote nyingine (Radovanović et al., 2010). Kwa kawaida, hili husababisha matatizo wakati wa kutoa tafsiri pendekezwa kwa kutumia kipimo cha kawaida cha jirani wa karibu. Ili kutoa ulinganifu wenye kutegemeka zaidi, Conneau et al. (2018) walianzisha Kipimo cha Ulinganifu wa Kikoa Mtambuka kwa Mizani ya Ndani (CSLS), ambacho kwa kutumia akili ya kawaida kinakabiliana na hubness kwa kuadhibu pointi zenye maeneo jirani yenye msongamano huku kikiongeza thamani za ufanani kwa anti-hubs.

Dhana ya msingi ni kwamba nafasi za upachikaji zina "umofu-sawa" (isomorphic), jambo ambalo linaeleweka kuwa "zinafanana kijiometri" katika muktadha huu. Ingawa ni busara kwa lugha zinazohusiana, majaribio yameonyesha kuwa ni busara kidogo katika kesi ambapo kufanana kwa lugha hupungua au katika kesi za maeneo tofauti ya seti za data za mafunzo ya lugha moja (Søgaard et al., 2018; Patra et al., 2019).

p03-03.png

Picha 5: Uonyeshaji wa njia inayotegemea grafu. Imerekebishwa kutoka kwa Marchisio et al. (2021)

## 2.2 Mbinu Inayotegemea Grafu

Ili kujaribu BLI kwa kutumia ulinganishaji wa grafu (Marchisio et al., 2022), mtu anaweza kuchukulia maneno kama nodi katika grafu za lugha moja, zenye uzani, zisizoelekezwa G<sub>X</sub> = (V<sub>X</sub>, E<sub>X</sub>, w<sub>X</sub> ), G<sub>Z</sub> = (V<sub>Z</sub>, E<sub>Z</sub>, w<sub>Z</sub>). Mizigo ya kingo inahesabiwa kwa kutumia kipimo cha ufanano wa kosini. Wazo la msingi ni kwamba uhusiano kati ya maneno huakisiwa katika ufanani wa upachikaji unaolingana, na ufanani huo hubaki thabiti kwa kiasi katika lugha tofauti. Kwa dhana hii, inawezekana kujaribu kupata mpangilio bora π unaolinganisha π(V<sub>Z</sub>) na V<sub>X</sub>, ukipunguza tofauti ya kingo.

Ili kukadiria kutokubaliana kwa kingo za grafu hizo mbili, ni rahisi kuchagua metriki inayofanana na hii:

p03-04.png

pia inajulikana kama kanuni ya Frobenius. Tatizo ni NP-ngumu, lakini ukadiriaji tendaji unapatikana. Kwa makadirio moja kama hayo, uboreshaji (optimization) wa mlinganyo 2 unaweza kujaribiwa kwa kutumia mfano wa Tatizo la Uhamishaji Bora (Optimal Transport - OT).

p03-05.png

kukiwa na U(r, c) politopu ya usafirishaji na matriki ya gharama M ∈ ℝ<sup>n×n</sup>. Kanuni inayofanya kazi vizuri ya kutatua tatizo la OT katika ulinganishaji wa grafu, pia katika hali kubwa na zisizo na kipimo sawa, ni kanuni ya Graph Matching via OptimAl Transport (GOAT) (Saad-Eldin et al., 2021).

Utendaji wa mbinu hii na mbinu ya tafsiri ya matriksi huongezeka na idadi ya jozi za tafsiri, zinazojulikana kama mbegu, ambazo hupitishwa katika kanuni. Majaribio yenye lugha mbalimbali na idadi tofauti ya mbegu yanaonyesha kuwa ufanisi wa kulinganisha grafu unazidi njia ya jirani karibu katika hali nyingi. Utendaji unakuwa thabiti zaidi kwenye lugha zisizo na mfanano na usimamizi mdogo (Marchisio et al., 2022).

## 2.3 Kazi ya awali juu ya lugha za Kibantu

Nakashole (2019) anajaribu BLI kwa lugha za Kibantu kwa kutumia kufanana kwa sarufi. Kwa lugha moja ya Kibantu L<sub>1</sub> yenye kamusi ndogo ya lugha mbili, wanabadilisha korasi ya lugha ya pili ya Kibantu L<sub>2</sub> na kuunganisha korasi ya L<sub>1</sub> na korasi iliyobadilishwa ya L<sub>2</sub>. Kisha wanajaribu kutafuta matriki ya makadirio inayopachika upachikaji wa Kiingereza kwenye upachikaji wa neno wa Kibantu uliounganishwa kama ilivyoanzishwa na Mikolov et al. (2013a), huku wakihitaji tu kamusi ya mbegu ya L<sub>1</sub>. Mbinu hii inapata alama 0.30, 0.56 na 0.58 katika ushabaha wa juu-k (P@k) kwa k ∈ {1, 5, 10} mtawalia kwa L<sub>1</sub> na 0.10, 0.18 na 0.20 kwa L<sub>2</sub>.

## 2.4 Uaminifu wa Google Translate

Kuna kazi kidogo inapatikana juu ya uaminifu wa sasa wa Google Translate kwa tafsiri ya Kiingereza-Swahili na Kiingereza-Zulu. Kuhusu Kiswahili, Okafor (2025) ameripoti uwezo mkubwa wa uboreshaji wa Google Translate kwa tafsiri ya maandishi katika uwanja wa matibabu. Kwa usahihi, AfromT (Iyamu, 2024), mfumo wa tafsiri maalumu kwa lugha za Afrika, unaboresha utendaji wa maandishi ya kisayansi na ya matibabu kwa takriban asilimia 19 ikilinganishwa na Google Translate. Hata hivyo, AfromT bado iko chini ya takriban 25% ya utendaji wa mifano inayolinganishwa iliyopimwa kwa lugha zenye rasilimali nyingi. Utafiti wa kiubora uliofanywa na Sangili (2024), kulingana na sampuli iliyochaguliwa kwa nasibu, unaripoti utendaji "bora" kwenye leksimu binafsi lakini unabainisha kushuka kwa kiasi kikubwa cha ubora wa tafsiri kwa vishazi vya maneno mengi na matumizi ya kitamathali; mwandishi haripoti ukubwa rasmi wa sampuli kwa dai hilo.

Kwa Kizulu, Khoboko et al. (2025) wamekadiria Google Translate kwa kutumia vipimo vya BLEU (Papineni et al., 2002), G-Eval (Liu et al., 2023) na ChFr++ (Yu et al., 2021). Wanaripoti alama za 5.93, 55.12 na 95.6 % mtawalia. Alama ya chini ya BLEU, kipimo cha mwingiliano wa n-gram, inaonyesha makubaliano ya chini ya kiwango cha uso na tafsiri za marejeleo. G-Eval na ChFr++ zinajaribu kufafanua uhifadhi wa maana kwa viwango tofauti, ikionyesha kuwa Google Translate mara nyingi huhifadhi semantiki.

Kwa pamoja, uchunguzi huu unaashiria kuwa Google Translate inatosha kwa kuzalisha seti iliyopunguzwa ya mbegu za maneno ya kawaida zinazohitajika katika majaribio yetu.

p04-01.png

Kielelezo 6: Muhtasari wa hatua nne za msingi katika kuunda kamusi kwa kutumia BLI.

## 3 Mbinu

Mchakato umegawanywa katika hatua nne: upatikanaji wa data, mafunzo ya upachikaji, BLI, na tathmini. Kielelezo 6 kinatoa muhtasari.

## 3.1 Upatikanaji wa Data

Mojawapo ya vigezo kuu kwa chanzo cha data kinachowezekana katika mchakato wa uteuzi ulikuwa upatikanaji wake kwa lugha mbili, kwani kutumia korasi mbili kutoka kwa nyanja tofauti kunaweza kupunguza utendaji kwa kiasi kikubwa (Søgaard et al., 2018). Gazeti kutoka kwa mchapishaji wa lugha mbili linaweza kukidhi kikwazo hiki. Kwa kutumia maktaba ya Fundus (Dallabetta et al., 2024) tulitambaa Daily News na Habari Leo kwa Kiswahili - Kiingereza na Eyethu News (makala za Kizulu tu), Ilanga News na The Citizen kwa Kizulu - Kiingereza. Maandishi ya kawaida ya makala yameunganishwa katika faili moja, yamebadilishwa kuwa herufi ndogo, yameondolewa herufi zisizo za herufi, na namba zote zimebadilishwa na sifuri.

Mchakato huu huzalisha korasi ya Kiswahili - Kiingereza yenye sentensi 194 605 na 589 460 mtawalia na korasi ya Kizulu - Kiingereza yenye 146 967 kila moja. Pia tunatafsiri korasi ya Kizulu kwa Google Translate, na hivyo kupata korasi "iliyotafsiriwa".

Algoriti ya Procrustes na algoriti ya kulinganisha grafu zote zinahitaji tafsiri za mbegu kama ingizo. Maneno 10,000 yanayotumika mara nyingi zaidi katika kila korasi yameandaliwa kama orodha, kutafsiriwa kwa kutumia Google Translate na kuunganishwa kuwa kamusi ya mwelekeo mmoja kwa kila jozi ya lugha. Kamusi hii inaweza kutumika kama mbegu za ingizo na kwa tathmini ya kiotomatiki.

Kwa kanuni, kutegemea Google Translate haizuii uwezekano wa kutumia mbinu hii kwa lugha za ziada zenye rasilimali chache, kwa sababu inahitaji idadi ndogo tu ya mbegu kwa matokeo ya ushindani. Kiasi hiki chaweza kupatikana kwa urahisi kutoka kwa mzungumzaji mmoja asilia au kamusi ndogo iliyopo.

## 3.2 Upachikaji

Uchaguzi wa asilia kwa aina ya upachikaji ni upachikaji wa sehemu ndogo za maneno, kwani kwa hisia ya kawaida, una uwezo wa kuonyesha vizuri uhusiano kati ya maneno kama andika (kuandika) na andikia (kuandika kwa) (Mpiranya, 2023). Kwa kazi hii, tunatumia upachikaji wa Byte Pair (Sennrich et al., 2016), ambao unafunzwa kwa kutumia skripti za mafunzo zilizotolewa katika hazina ya GitHub inayolingana na chapisho (Heinzerling na Strube, 2018). Katika hatua ya kwanza, korasi inatokenizwa na kuandikwa kwa kutumia SentencePiece (Kudo na Richardson, 2018). Upachikaji kisha unafunzwa kwenye korasi zilizosimbwa kwa kutumia GloVe (Pennington et al., 2014). Katika hatua ya mwisho, upachikaji lazima upangwe upya kwa mpangilio uleule ulio kwenye faili ya msamiati ya BPE iliyotengenezwa katika awamu ya utokenishaji.

Njia zote mbili zinahitaji upachikaji wa maneno. Neno fulani linasimbwa kwa kutumia mfano wa BPE uliojifunza. Upachikaji unaoendana na huo unakokotolewa kwa kuhesabu wastani wa hesabu (ulio na uzito) wa upachikaji wa maneno madogo. Kwa kuzingatia neno w<sup>X</sup> lenye ugawaji wa tokeni (t<sub>1</sub>, · · · , t<sub>n</sub>). Acha τ<sub>i</sub> iwe upachikaji unaoendana na kipashio msingi t<sub>i</sub>, kisha wastani wa upachikaji wa maneno huhesabiwa kwa:

p05-01.png

Wastani wa upachikaji wenye uzito hukokotolewa kwa kutumia urefu wa kipashio msingi |t<sub>i</sub>| kama uzito.

p05-02.png

## 3.3 Uanzishaji wa Kamusi ya Lugha Mbili

Kwa ujumla, Marchisio et al. (2022) wameonyesha kuwa matokeo bora yanapatikana kwa kutumia mchanganyiko wa Procrustes na ulinganisho wa grafu. Kuchagua algoriti sahihi kuanzia (kwa kiasi kikubwa) inategemea idadi ya mbegu zinazotumika. Kutokana na kiasi cha wastani cha mbegu zinazopatikana, kuanza kwa kulinganisha grafu imethibitishwa kuwa chaguo bora, ndiyo sababu utangulizi ufuatao utafuata utaratibu huu.

p05-03.png

Picha 7: Muhtasari wa mpangilio wa majaribio ya mchanganyiko wa mfumo. Imebadilishwa kutoka kwa Marchisio et al. (2022)

Kwanza, ulinganisho wa grafu unafanywa katika mwelekeo wa mbele na ule wa nyuma. Kwa kila mwelekeo, ramani iliyodhaniwa h<sub>i</sub>: {1, n} → {1, n}, i ∈ {f, b} inarejeshwa. Viashiria f, b vinawakilisha mbele na nyuma, mtawalia. Seti za dhana kwa kila mwelekeo zinaweza kufafanuliwa kama H<sub>f</sub> = {(a, b)|h<sub>f</sub>(a) = b} na H<sub>b</sub> = {(a, b)|h<sub>b</sub>(b) = a}.

Makutano H = H<sub>f</sub> ∩ H<sub>b</sub> hutumika kama ingizo kwa Procrustes.

Vilevile, tatizo la Procrustes linatatuliwa katika pande zote mbili kwa kutumia mbegu za rejeleo (gold) na dhahania kutoka kwa mbinu ya kulinganisha grafu. Dhana zinachukuliwa kwa kutumia majirani wa karibu 1. Badala ya metriki ya kawaida ya cosine, tutatumia Cross-Domain Similarity Local Scaling (Conneau et al., 2018) kwa sababu ni sugu zaidi dhidi ya hubness. Mizunguko mingi ya Procrustes inaendeshwa kwa jumla, huku makutano ya dhana za mbele na nyuma kutoka raundi iliyopita yakitumika kama mbegu za ziada. Baada ya mizunguko mitano, makutano ya dhana hupelekwa kwenye algoriti ya kulinganisha grafu.

Baada ya marudio 20, H<sub>f</sub> hurudishwa kama dhahania ya mwisho na inaweza kutumika kuzalisha kamusi.

## 4 Matokeo

Lengo la jaribio lilikuwa ni kuunda kamusi kwa maneno 3000 yanayotumika mara nyingi zaidi katika korasi za Kiingereza na Kibantu, ukichukulia kuwa matukio ya neno na tafsiri yake ni ya ukubwa sawa. Vigezo vingi vinavyohusiana na michakato ya kulinganisha grafu au Procrustes vilitumika kama katika makala asili. Ili kuboresha kamusi ya mwisho, tulifanya utafutaji wa vigezo juu ya vigezo kadhaa: (1) Operesheni za kuunganisha katika mafunzo ya Upachikaji wa Jozi za Baiti (10 000, 20 000, 50 000), (2) Ukokotoaji wa upachikaji wa neno kwa kutumia wastani wa kawaida au wastani wenye uzani, (3) Idadi ya mbegu (50, 75,100), na (4) Kumalizia kwa Procrustes au ulinganishaji wa grafu.

p06-01.png

Jedwali 1: Idadi ya mbegu zinazopatikana kwa kila jaribio. Zulu (t) inaonyesha Zulu yenye korasi iliyotafsiriwa.

Jaribio lilifanywa mara 10 kwa mchanganyiko kila moja wa vigezo kwenye ingizo la mbegu lililochaguliwa kwa nasibu. Kizalishaji cha nambari za nasibu za uongo kilijazwa na thamani ileile kwa kila mzunguko katika majaribio yote. Tathmini ilifanyika kwa kutumia mbegu zisizotumika. Muhtasari wa jumla ya mbegu zinazopatikana kwa ajili ya kupima na usimamizi unapatikana katika Jedwali 1. Utekelezaji wa Marchisio et al. (2022) ulitumika kama msingi wa majaribio yetu. Msimbo unapatikana kwenye GitHub.

## 4.1 BLI kwa Lugha za Bantu

Majedwali 2 na 3 yana mchanganyiko wa vigezo vinavyotoa alama ya wastani ya juu zaidi kwa kila aina ya upachikaji na jaribio lenye korasi ndogo. Inaonekana kuwa katika mfumo wetu wa idadi ya mbegu, matokeo bora yanapatikana kwa idadi ya juu zaidi ya mbegu na wakati wa kumaliza na Procrustes. Ugunduzi unaolingana na matokeo ya Marchisio et al. (2022).

Ukubwa bora wa msamiati unaonekana kutegemea lugha, na 50 000 kwa Kiswahili na 20 000 kwa Kizulu. Vivyo hivyo, aina bora za upachikaji hutegemea lugha. Ingawa upachikaji wa Byte Pair wenye uzani unafanya vizuri zaidi kuliko upachikaji wa Byte Pair wa wastani, upachikaji wa maneno ya msingi bado unatoa matokeo bora kwa Kiswahili. Hatimaye, utendaji kwa Kizulu unaboreshwa kwa kiasi kikubwa kwa kubadilisha korasi iliyokusanywa mtandaoni na korasi iliyotafsiriwa.

## 4.2 Ulinganifu wa Nafasi za Upachikaji

Jambo lingine linalosaidia kuelewa tofauti katika utendaji ni kiwango cha ulinganifu wa kimuundo (isomorphism) wa nafasi mbili za upachikaji (Marchisio et al., 2022). Kwa kutumia utekelezaji wa Vulić et al. (2020), tunahesabu Umbali wa Gromov-Hausdorff (GH) na Ufanano wa Eigenvekta za Laplacian (EVS) kwa nafasi za upachikaji zilizochaguliwa. Kama ilivyo kwa mchakato wa BLI, vipimo vya ulinganifu vinahesabiwa kwa kutumia maneno 3000 yanayotumiwa mara nyingi zaidi kutoka kila lugha, kwa kutumia mchanganyiko bora wa vigezo kwa kila jaribio (angalia Jedwali 2 na 3).

p06-02.png

Jedwali 4: Ulinganifu wa eigenvector na umbali wa Gromov-Hausdorff (GH) kwa jozi za lugha zilizochaguliwa

## 5 Mjadala

Kwa wastani wa 51.84% kwa mchanganyiko bora wa vigezo, mbinu hii imefanikiwa sana kwa Kiswahili, ikitoa matokeo bora kuliko baadhi ya matokeo kwa jozi za lugha zilizo mbali katika karatasi ya awali ya Marchisio et al. (2022). Hata hivyo, alama zetu hazilingani moja kwa moja na zao kwa sababu ya korasi kubwa ya mafunzo na ukubwa mkubwa wa kamusi iliyotengenezwa katika majaribio ya asili. Hata hivyo, zinatoa kiwango cha kirejeleo kinachotosha na kuonyesha matumizi yanayofanikiwa ya njia hii kwa lugha ya Kiafrika.

Utendaji ni mbaya zaidi kwa Kizulu, ukipata wastani wa 2.37% kwa mchanganyiko bora wa vigezo pamoja na korasi iliyokusanywa mtandaoni. Ushabaha unaweza kuboreshwa kwa kubadilisha korasi ya Kiingereza iliyokusanywa mtandaoni na korasi ya Kiingereza iliyotafsiriwa, kwa wastani wa 23.35%, ikionyesha kwamba BLI pia inaweza kutumika kwa mafanikio kwa lugha ya Kizulu. Ingawa bado haijabainika kwa nini utendaji unatofautiana sana. Kiashiria ni umbali mdogo wa GH na EVS kwa Kiswahili, ambao unalingana na utendaji imara zaidi katika BLI (Marchisio et al., 2022). Kwa hiyo, ingetarajiwa kwamba korasi iliyokusanywa mtandaoni kwa Kizulu itafanya kazi vizuri zaidi kuliko korasi iliyotafsiriwa, jambo linalopingana na uchunguzi wetu. Tofauti hii inapendekeza kwamba umbali wa GH na EVS peke yake hautoshi kuelezea tofauti za utendaji zinazoonekana, na kwamba sababu za ziada, kama vile ubora wa korasi au kutolingana kwa kikoa, pia zinaweza kuwa muhimu.

Kwa majaribio mawili ya Kizulu, sababu nyingine inaweza kuwa uathirikaji kwa vikoa mbalimbali. Makala za Kiswahili zilikusanywa kutoka kwa mchapishaji wa lugha mbili, hasa kuchapisha makala sawa kwa Kiswahili kwenye Habari Leo na kwa Kiingereza kwenye Daily News. Kwa kukosekana kwa mchapishaji wa aina hiyo kwa lugha ya Kizulu, tulilazimika kutafuta kutoka kwa wachapishaji wanaohusiana, ambao huenda hawaonyeshi mwingiliano kama huo. Kisha tafsiri iliyofuata ilizalisha kwa ufanisi korasi sambamba, ikiboresha utendaji. Haieleweki, kwa nini pia korasi iliyotafsiriwa ya Kizulu hufanya kazi vibaya zaidi kuliko Kiswahili.

p07-01.png

Jedwali 2: BLI kwa Kiswahili, ikionyesha matokeo bora ya wastani kwa kila majaribio na aina ya upachikaji. Majaribio yote yalipata matokeo bora kwa mbegu 100 na kumalizika kwa Procrustes.

Pia inaonekana kuwa na manufaa kutumia upachikaji wa visehemu vya maneno kwa lugha za Kibantu. Katika kesi ya Kizulu, hufanya vyema zaidi kuliko upachikaji wa kawaida wa maneno huku ikipata matokeo ya ushindani katika Kiswahili. Zaidi ya hayo, majaribio yanaonekana kuthibitisha hisia kwamba vipashio msingi virefu vinapaswa kupewa uzito zaidi, kwani upachikaji uliopewa uzito hupata alama za juu zaidi mara kwa mara kuliko upachikaji wa wastani.

## Mapungufu

Majaribio yalifanyika kwa wawakilishi wawili tu wa familia ya lugha za Bantu, ambazo zina rasilimali nyingi, kwa kuwa zina magazeti ya mtandaoni na pia zinasaidiwa na Google Translate. Kurudia majaribio hayo kwa lugha nyingi zaidi inaweza kutoa ufahamu kuhusu sababu za utendaji tofauti. Zaidi ya hayo, majaribio yalifanywa kwa kutumia upachikaji 3000, wakati Marchisio et al. (2022) wanafanya kazi na 200 000, na bado haijulikani jinsi njia hii inavyoweza kuenea kwa mifumo mikubwa katika mazingira ya Bantu.

Kazi ya awali inapendekeza (angalia sehemu 2.4) kuwa ubora wa tafsiri ni wa kutosha, hasa kwa maneno binafsi, lakini hakuna uchambuzi wa kiasi wa ubora wa mbegu zilizozalishwa uliofanywa, ambao ungeipa uaminifu mkubwa zaidi kwa matokeo.

Hatimaye, matokeo imara kwa Kizulu yalipatikana kwa kutumia korasi ya Kiingereza iliyozalishwa kwa kutafsiri korasi ya Kizulu, na hivyo kuunda korasi sambamba, jambo ambalo si la kweli kwa lugha yoyote yenye rasilimali chache.

p07-02.png

Jedwali 3: BLI kwa Zulu, ikionyesha alama bora ya wastani kwa kila jaribio na aina ya upachikaji. Majaribio yote yalipata matokeo bora kwa mbegu 100 na kumalizia kwa Procrustes.

## Maelezo

1 https://dailynews.co.tz

2 https://habarileo.co.tz

3 https://eyethunews.co.za

4 https://ilanganews.co.za

5 https://citizen.co.za

6 https://github.com/bheinzerling/bpemb

7 https://github.com/addie9800/bantu-bli

## Marejeo

Kowshik Bhowmik and Anca Ralescu. 2023. Bridging the resource gap in cross-lingual embedding space. In Modelling and Development of Intelligent Systems, pages 122-135, Cham. Springer Nature Switzerland.

Sanghyuk Choi, Taeuk Kim, Jinseok Seol, and Sanggoo Lee. 2017. A syllable-based technique for word embeddings of Korean words. In Proceedings of the First Workshop on Sub-word and Character Level Models in NLP, pages 36-40, Copenhagen, Denmark. Association for Computational Linguistics.

Alexis Conneau, Guillaume Lample, Marc'Aurelio Ranzato, Ludovic Denoyer, and Hervé Jégou. 2018. Word translation without parallel data. Preprint, arXiv:1710.04087.

Max Dallabetta, Conrad Dobberstein, Adrian Breiding, and Alan Akbik. 2024. Fundus: A simple-to-use news scraper optimized for high quality extractions. In Proceedings of the 62nd Annual Meeting of the Association for Computational Linguistics (Volume 3: System Demonstrations), pages 305-314, Bangkok, Thailand. Association for Computational Linguistics.

Encyclopaedia Britannica Editors. 2025. Swahili language. Accessed 19 December 2025.

Philip Gage. 1994. A new algorithm for data compression. C Users J., 12(2):23-38.

Zellig S. Harris. 1954. Distributional structure. WORD, 10(2-3):146-162.

Benjamin Heinzerling and Michael Strube. 2018. BPEmb: Tokenization-free pre-trained sub-word embeddings in 275 languages. In Proceedings of the Eleventh International Conference on Language Resources and Evaluation (LREC 2018), Miyazaki, Japan. European Language Resources Association (ELRA).

Ann Irvine and Chris Callison-Burch. 2017. A comprehensive analysis of bilingual lexicon induction. Computational Linguistics, 43(2):273-310.

Raphael Iyamu. 2024. Machine translation and nlp tools: Developing and refining language technologies for african languages. International Journal For Multidisciplinary Research.

Pitso Walter Khoboko, Vukosi Marivate, and Joseph Sefara. 2025. Optimizing translation for low-resource languages: Efficient fine-tuning with custom prompt engineering in large language models. Machine Learning with Applications, 20:100649.

Taku Kudo and John Richardson. 2018. SentencePiece: A simple and language independent sub-word tokenizer and detokenizer for neural text processing. In Proceedings of the 2018 Conference on Empirical Methods in Natural Language Processing: System Demonstrations, pages 66-71, Brussels, Belgium. Association for Computational Linguistics.

Yang Liu, Dan Iter, Yichong Xu, Shuohang Wang, Ruochen Xu, and Chenguang Zhu. 2023. G-eval: NLG evaluation using gpt-4 with better human alignment. In Proceedings of the 2023 Conference on Empirical Methods in Natural Language Processing, pages 2511-2522, Singapore. Association for Computational Linguistics.

Kelly Marchisio, Youngser Park, Ali Saad-Eldin, Anton Alyakin, Kevin Duh, Carey Priebe, and Philipp Koehn. 2021. An analysis of Euclidean vs. graph-based framing for bilingual lexicon induction from word embedding spaces. In Findings of the Association for Computational Linguistics: EMNLP 2021, pages 738-749, Punta Cana, Dominican Republic. Association for Computational Linguistics.

Kelly Marchisio, Ali Saad-Eldin, Kevin Duh, Carey Priebe, and Philipp Koehn. 2022. Bilingual lexicon induction for low-resource languages using graph matching via optimal transport. In Proceedings of the 2022 Conference on Empirical Methods in Natural Language Processing, pages 2545-2561, Abu Dhabi, United Arab Emirates. Association for Computational Linguistics.

Tomas Mikolov, Quoc V. Le, and Ilya Sutskever. 2013a. Exploiting similarities among languages for machine translation. Preprint, arXiv:1309.4168.

Tomas Mikolov, Ilya Sutskever, Kai Chen, Greg Corrado, and Jeffrey Dean. 2013b. Distributed representations of words and phrases and their compositionality. Preprint, arXiv:1310.4546.

Ferdinand Mpiranya. 2023. English-Swahili Swahili-English Immersive Dictionary, 1 edition. Routledge.

Ndapa Nakashole. 2019. Bilingual dictionary induction for bantu languages. Preprint, arXiv:1811.07080.

Ugochi Okafor. 2025. Multilingual NLP for African healthcare: Bias, translation, and explainability challenges. In Proceedings of the Sixth Workshop on African Natural Language Processing (AfricaNLP 2025), pages 221-229, Vienna, Austria. Association for Computational Linguistics.

Kishore Papineni, Salim Roukos, Todd Ward, and WeiJing Zhu. 2002. Bleu: a method for automatic evaluation of machine translation. In Proceedings of the 40th annual meeting of the Association for Computational Linguistics, pages 311-318.

Barun Patra, Joel Ruben Antony Moniz, Sarthak Garg, Matthew R Gormley, and Graham Neubig. 2019. BLISS in non-isometric embedding spaces.

Jeffrey Pennington, Richard Socher, and Christopher D. Manning. 2014. Glove: Global vectors for word representation. In Empirical Methods in Natural Language Processing (EMNLP), pages 1532-1543.

Miloš Radovanović, Alexandros Nanopoulos, and Mirjana Ivanović;. 2010. Hubs in space: Popular nearest neighbors in high-dimensional data. Journal of Machine Learning Research, 11(86):2487-2531.

Ali Saad-Eldin, Benjamin D. Pedigo, Carey E. Priebe, and Joshua T. Vogelstein. 2021. Graph matching via optimal transport. Preprint, arXiv:2111.05366.

Nabeta K. N. Sangili. 2024. Digitising kiswahili for translation economy. Journal of Kiswahili and Other African Languages, 2(2):44-51.

Rico Sennrich, Barry Haddow, and Alexandra Birch. 2016. Neural machine translation of rare words with sub-word units. In Proceedings of the 54th Annual Meeting of the Association for Computational Linguistics (Volume 1: Long Papers), pages 1715-1725, Berlin, Germany. Association for Computational Linguistics.

Casper S. Shikali, Zhou Sijie, Liu Qihe, and Refuoe Mokhosi. 2019. Better word representation vectors using syllabic alphabet: A case study of swahili. Applied Sciences, 9(18).

Anders Søgaard, Sebastian Ruder, and Ivan Vulić. 2018. On the limitations of unsupervised bilingual dictionary induction. In Proceedings of the 56th Annual Meeting of the Association for Computational Linguistics (Volume 1: Long Papers), pages 778-788, Melbourne, Australia. Association for Computational Linguistics.

Ivan Vulić, Sebastian Ruder, and Anders Søgaard. 2020. Are all good word vector spaces isomorphic? In Proceedings of the 2019 Conference on Empirical Methods in Natural Language Processing (EMNLP).

Xinyi Wang, Sebastian Ruder, and Graham Neubig. 2022. Expanding pre-trained models to thousands more languages via lexicon-based adaptation. In Proceedings of the 60th Annual Meeting of the Association for Computational Linguistics (Volume 1: Long Papers), pages 863-877, Dublin, Ireland. Association for Computational Linguistics.

Yue Yu, Simiao Zuo, Haoming Jiang, Wendi Ren, Tuo Zhao, and Chao Zhang. 2021. Fine-tuning pre-trained language model with weak supervision: A contrastive-regularized self-training approach. In Proceedings of the 2021 Conference of the North American Chapter of the Association for Computational Linguistics: Human Language Technologies, pages 1063-1077.

## Matokeo ya Utafutaji wa Vigezo

Majedwali 5, 6 na 7 yanaonyesha matokeo ya utafutaji wa vigezo vya juu katika vigezo vyote: aina ya upachikaji, ukubwa wa msamiati, idadi ya mbegu, kumaliza au kutomaliza na Procrustes (P-End) kwa Kiswahili, Kizulu na Kizulu na korasi iliyotafsiriwa.

p09-01.png

Jedwali 5: Matokeo ya utafutaji wa vigezo kwa kutumia Korasi ya Kiswahili

p10-01.png

Jedwali 6: Matokeo ya utafutaji wa vigezo kwa kutumia korasi ya Kizulu iliyokusanywa mtandaoni

p10-02.png

Jedwali 7: Matokeo ya utafutaji wa vigezo kwa kutumia korasi ya Kizulu iliyotafsiriwa
