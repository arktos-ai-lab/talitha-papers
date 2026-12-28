> Machine translation (sw) of "Semi-automatic Term Extraction for an isiZulu Linguistic Terms Dictionary" by Langa Khumalo, https://lexikos.journals.ac.za/pub/article/view/1309, licensed Creative Commons Attribution 4.0 International (https://creativecommons.org/licenses/by/4.0/). Translation by Ernst van Gassen (Arktos AI Lab), made with open models (fix-qwen3.6-27b, glossary, madlad-7b, opus-mt, qwen3.6-27b); checked against the original by automated review, and sentences with errors were replaced by another open-model translation; not reviewed by a human; changes were made.

## Utoaji wa Istilahi kwa Nusu-Otomatiki kwa Kamusi ya Istilahi za Isimu ya Kizulu

Langa Khumalo

**Taasisi**  
Langa Khumalo, Linguistics Program, School of Arts, University of  
KwaZulu-Natal, South Africa ()

## Muhtasari

Chuo Kikuu cha KwaZulu-Natal (UKZN) kinakusanya mfululizo wa kamusi za Lugha kwa Malengo Maalum (LSP) kwa nyanja mbalimbali za kitaaluma kulingana na sera na mpango wake wa lugha. Makala hii inazingatia utoaji wa istilahi kwa maneno katika eneo la somo la isimu. Makala hii inaboresha matumizi ya uchanganuzi wa masafa na uchanganuzi wa maneno muhimu kama mikakati ya kutolea istilahi kwa ajili ya kutengeneza kamusi ya istilahi za isimu za Kizulu. Utafiti huu unatumia Korasi ya Taifa ya Kizulu (INC) yenye takriban vipashio msingi milioni 1.2 kama korasi ya marejeleo pamoja na korasi ya LSP yenye takriban vipashio msingi 100,000 kama korasi ya utafiti. Utafiti huu umechambuliwa kwa kutumia zana ya programu iitwayo WordSmith Tools ( toleo la 6). WordSmith Tools (kutoka sasa WS Tools) ni seti iliyounganishwa ya programu kuu tatu, ambazo zinajumuisha WordList, Concord na Keywords, zinazotumika kuchambua maneno na mifumo ya maneno katika maandishi yoyote yaliyotolewa. Kwa kutumia programu ya WS Tools, utafiti mwingi wa ubora na kiasi unaweza kufanywa katika lugha. Kitovu cha utafiti huu ni uamuzi wa kompyuta wa maneno gani yanawakilisha eneo la isimu katika isiZulu na kwa hivyo yanaonekana kama maneno yanayoweza kuwa vidahizo. Kwa hivyo, utafiti huu unatumia mbinu ya isimu ya korasi kama msingi wa uchanganuzi wa kinadharia. Faida ya mbinu kama hiyo ya kinadharia ni kwamba korasi huhifadhiwa na kuulizwa kwa kutumia kompyuta na programu ya kompyuta, jambo linalorahisisha kupata, kupanga na kuhesabu vitu, iwe kama msingi wa maelezo ya isimu au kwa kushughulikia masuala na matatizo yanayohusiana na lugha. Kwa kutumia programu ya WS Tools, utafiti huu unaonyesha kuwa utoaji wa istilahi kwa kamusi ya Kizulu ya istilahi za isimu unafanywa kufuatia mbinu thabiti za kompyuta katika leksikografia ya korasi.

## Maneno Muhimu

UTOAJI WA ISTILAHI, KORASI YA LGP, KORASI YA LSP, ZANA ZA WORDSMITH, MASAFA, ORODHA YA MANENO, CONCORD, UMAHUSUSI, LEKSIKOGRAFIA, LEKSIKOGRAFIA YA KORASI, UTEUZI WA VIDAHIZO, KAMUSI YA LSP

Opsomming: Semi-outomatiese term-onttrekking vir 'n isiZulu taalkundige termwoordeboek. Die Universiteit van KwaZulu-Natal (UKZN) is besig met die samestelling van 'n reeks Taal vir Spesiale Doeleindes (TSD)-woordeboeke vir verskeie gespesialiseerde vakgebiede wat strook met hul taalbeleid en -plan. Die fokus van hierdie artikel is die termontrekking vir woorde in die vakgebied taalkunde. Die gebruik van frekwensieanalise en sleutelwoordanalise as strategieë in die samestelling van die isiZulu taalkundige termwoordeboek word bevorder. Die studie gebruik die isiZulu National Corpus (INC) van ongeveer 1,2 miljoen items as 'n verwysingskorpus asook 'n TSD-korpus van ongeveer 100,000 items as 'n studiekorpus. Die studie is ontleed met behulp van 'n sagteware nutsprogam, WordSmith Tools (weergawe 6). WordSmith Tools (voortaan WS Tools) is 'n geïntegreerde programsuite bestaande uit drie hoofprogramme, wat WordList, Concord en Keywords insluit, en wat gebruik word in die analise van woorde en woordpatrone in enige gegewe teks. Met behulp van die WS Tools-sagteware kan baie kwalitatiewe en kwantitatiewe navorsing in die taal gedoen word. Sentraal in hierdie studie is 'n rekenaarmatige bepaling van watter woorde verteenwoordigend is van die isiZulu-taalkundige domein en daarom voorkeur geniet by trefwoordseleksie. Sodoende word die korpuslinguistiekmetode as basis vir teoretiese analise gebruik. Die voordeel verbonde aan so 'n teoretiese benadering is dat 'n korpus gestoor en geraadpleeg word deur middel van 'n rekenaar en rekenaarsagteware, wat dit maklik maak om items te vind, te sorteer en te tel, óf as basis vir taalkundige beskrywing óf om taalkundig verwante kwessies en probleme aan te spreek. Deur gebruik te maak van WS Tools-sagteware, toon die studie dat term-on-trekking vir die isiZulu taalkundige termwoordeboek gedoen word deur betroubare rekenaarmatige tegnieke in korpusleksikografie te volg.

Sleutelwoorde: TERM-ONTTREKKING, TAD-KORPUS, TSD-KORPUS, WORDSMITH TOOLS, FREKWENSIE, WOORDELYS, KONGRUENSIE, SLEUTELSTATUS, LEKSIKOGRAFIE, KORPUSLEKSIKOGRAFIE, TREFWOORDSELEKSIE, TSD-WOORDEBOEK

## 1. Utangulizi

Chuo Kikuu cha KwaZulu-Natal (UKZN) kinakusanya mfululizo wa kamusi za Lugha kwa Madhumuni Maalum kwa ajili ya mada mbalimbali za kitaalamu kulingana na sera na mpango wake wa lugha (Khumalo 2014: 1). Sera na Mpango wa Lugha wa Chuo Kikuu cha KwaZulu-Natal (UKZN) unategemea kabisa katiba ya nchi ambayo inasifiwa sana, ambayo inathamini utumiaji wa lugha nyingi na inaagiza kwamba kila lugha rasmi lazima ipate heshima sawa na itendewe kwa haki. Kwa mujibu wa kifungu cha 6 (kifungu kidogo cha 2 na 4) cha katiba ya Afrika Kusini, Sera ya Lugha katika Elimu ya mwaka 1997, na kwa mujibu wa muundo uliowekwa katika Sera ya Lugha kwa Elimu ya Juu ya mwaka 2002, na kwa mujibu wa Sheria ya Matumizi ya Lugha Rasmi ya mwaka 2012, UKZN inatambua malengo ya sera ya lugha nyingi ya Afrika Kusini na inatafuta kuwa mchezaji muhimu katika utekelezaji wa mafanikio ya sera hii. Kutokana na masharti haya ya kisheria, UKZN imeelezea ahadi hii kupitia Sera na Mpango wake wa Lugha, ambao ulipitishwa kwa mara ya kwanza na Seneti tarehe 2 Agosti 2006. Sera na Mpango wa Lugha ulirekebishwa hivi karibuni na kukubaliwa na Seneti mwezi Novemba 2014.

UKZN pia imechukua uamuzi wa dhati na wa vitendo wa kuendeleza isiZulu kupitia mfumo wake wa uwililugha wa kiutendaji. Kupitia mfumo huu, inatambua Kiingereza kama lugha kuu ya programu yake ya kitaaluma, na kujitolea kuikuza isiZulu na kuifanya iwe lugha ya utawala, ufundishaji na kujifunza, ubunifu na sayansi. Ili kufikia lengo hili, Mpango wa Lugha wa kina unaofuatiliwa na kutathminiwa na Bodi ya Lugha ya Chuo Kikuu (ULB) umewekwa, na Mpango wa Lugha wa vitendo umewekwa na Ofisi ya Mipango na Maendeleo ya Lugha ya Chuo Kikuu (ULPDO) ili kutekeleza Sera ya Lugha ya Chuo Kikuu.

Moja ya malengo makuu ya sera ya lugha ya UKZN ni kufikia kwa isiZulu hadhi ya taasisi na kitaaluma ya Kiingereza kupitia utoaji wa vifaa vya kuwezesha matumizi ya isiZulu kama lugha ya kujifunza, mafunzo, utafiti na utawala kwa muda mrefu. Kwa matokeo ya haya na malengo mengine ya sera ya lugha, programu kubwa ya maendeleo ya lugha imetokea, ambayo ni ujenzi wa korasi ya isiZulu na maendeleo ya istilahi ya isiZulu, ambayo ni muhimu katika kuongeza utamaduni wa kisayansi wa isiZulu. Kazi ya kujenga Korasi ya Taifa ya isiZulu (INC) ilianza katika robo ya mwisho ya 2014. INC ilifanyiwa majaribio Novemba 2014 kwa vipashio msingi 1, 1 milioni na sasa iko chini ya milioni 2 tu. Maendeleo ya istilahi yamefanyika kupitia mchakato mgumu wa sheria unaotumia rasilimali nyingi wa mashauriano, uhakiki, uthibitishaji na usanifishaji. Istilahi ambayo imesanifiwa na kukubaliwa na IsiZulu National Language Body inajumuisha istilahi za usanifu majengo, anatomia, sayansi ya kompyuta, mahusiano ya shirika, sayansi ya mazingira, sheria, na uuguzi. Jumla ya istilahi 1863 sasa zipo katika Benki ya Istilahi ya isiZulu. Hitaji la kutoa zana za kufundisha na kujifunza katika umbo la kamusi maalum za taaluma kwa hivyo limetolewa. Hizi zitaboresha uwezo wa kiakili wa wafanyakazi na wanafunzi katika kufikia dhana changamano za kisayansi, ambazo hadi sasa zimekuwa zikichangia utendaji hasi wa wanafunzi. Kamusi maalum ndizo zinazofunika seti finyu kiasi ya matukio. Aina hii ya kamusi inashughulikia istilahi za uwanja fulani wa somo au taaluma. Pia inajulikana kama kamusi ya LSP, ambayo ni kifupi cha Lugha kwa Matumizi Maalum. Katika makala hii tunazungumzia utoaji wa istilahi kwa kamusi ya istilahi za isimu ya isiZulu kwa kutumia njia ya isimu ya korasi.

## 2. Mbinu ya isimu ya korasi

Utafiti huu hutumia mbinu ya isimu ya korasi kama msingi wa uchambuzi wa kinadharia. Kulingana na Sinclair (2005), korasi ni "mkusanyiko wa vipande vya maandishi ya lugha katika umbo la kidijitali, vilivyochaguliwa kulingana na vigezo vya nje ili kuwakilisha, kwa kiwango kinachowezekana, lugha au aina ya lugha kama chanzo cha data kwa utafiti wa kisimu." Faida ya mbinu hii ya kinadharia ni kwamba "[…] korasi [inahifadhiwa] kwenye kompyuta, ni rahisi kupata, kupanga na kuhesabu vitu, ama kama msingi wa maelezo ya kisimu au kutatua masuala na matatizo yanayohusiana na lugha" (Kennedy 1998: 11). Kwa hiyo, korasi ni mkusanyiko wa maandishi yanayotokea kwa asili yanayotokana na matumizi halisi ya lugha katika umbo la kuandika au kusema, ambapo kisha yamechakatwa, kuhifadhiwa na kupatikana kwa kutumia kompyuta. Korasi kama hiyo kisha inakuwa na faida kama msingi wa kuchunguza matumizi ya lugha na kukuza kamusi, vikagua tahajia na teknolojia nyingine za lugha ya binadamu (HLTs).

Njia tunayoiunga mkono katika utafiti huu ni ile ya isimu ya korasi. Tunatumia korasi ya lugha kwa matumizi ya jumla (pia inayojulikana kama LGP) kama korasi ya marejeleo (RC) na lugha kwa matumizi maalum (pia inayojulikana kama LSP) kama korasi ya uchambuzi (AC). RC ni korasi isiyo ya kiufundi wakati AC ni korasi ya kiufundi inayohusiana na uwanja maalum. Korasi ya LSP iliyotumika katika utafiti huu inajumuisha vitabu viwili vikuu vya sarufi ya isiZulu, Uhlelo lwesiZulu na Izikhali zabaqeqeshi nabafundi, mkusanyiko wa maelezo ya masomo ya sarufi ya isiZulu kutoka kwa wataalamu katika Shule ya Sanaa na Shule ya Elimu UKZN, na nyaraka za kiisimu za mtandaoni kwa isiZulu. Kwa kutumia korasi hizi mbili ambazo ni tofauti sana kwa upande wa maudhui, tunalinganisha tabia ya vitengo vya msamiati na kutambua vitengo vya msamiati ambavyo ni maalum kwa AC.

Ili kueleza zaidi korasi ya LSP, Lynne Bowker (2002: 45) anasema kuwa korasi ya LSP ni ile inayolenga kipengele fulani cha lugha. Inaweza kuwa imepunguzwa hadi LSP ya uwanja fulani wa somo, aina maalum ya maandishi, aina fulani ya lugha, au lugha inayotumika na wanachama wa kikundi fulani cha demografia (k.mf. vijana). Kwa sababu ya asili yake maalum, korasi kama hiyo haiwezi kutumika kufanya uchunguzi kuhusu lugha kwa ujumla. Hata hivyo, korasi za marejeleo za jumla na korasi za matumizi maalum zinaweza kutumika kwa njia ya kulinganisha kutambua vipengele vya lugha maalum ambavyo vinatofautiana na lugha ya jumla …”

Faida za korasi za LSP ni kwamba zina utajiri wa taarifa za matumizi halisi. Kwa kuwa korasi za LSP zinaandikwa na wataalamu wa eneo husika, watafiti wana mbele yao ushahidi kuhusu kazi na matumizi ya maneno na misemo katika LSP ya eneo hilo. Kwa msaada wa zana za uchambuzi wa korasi, inawezekana kupanga miktadha hii ili muundo wenye maana uonekane. Korasi ya LSP kwa msingi ina maelfu ya maneno ambayo yameandikwa na wataalamu wa eneo husika na, kwa hiyo, inaweza kuonekana kuwakilisha maarifa ya wataalamu yaliyochujwa.

RC iliyotumika katika utafiti huu ni korasi ya LGP yenye maneno 1 186 675. Ukubwa wa RC, ingawa bado mdogo, unaweza kuhakikisha kuwa makala hufunika masomo mengi na kuwa maudhui yake ni ya aina mbalimbali. Kinyume chake, AC ni maalum kwa taaluma na inaangazia isimu pekee. AC ni korasi ya LSP yenye maneno 111 922, ambayo inajumuisha vitabu viwili vya msingi vya sarufi ya isiZulu na mkusanyiko wa maelezo juu ya kufundisha muundo wa sarufi ya isiZulu.

Utafiti wetu unachambuliwa kwa kutumia zana ya programu inayoitwa WordSmith Tools ( toleo la 6). WordSmith Tools (kutoka sasa WS Tools) ni seti iliyounganishwa ya programu kuu tatu, ambazo ni pamoja na WordList, Concord na Keywords, zinazotumika katika kuchambua maneno na miundo ya maneno katika maandishi yoyote yaliyotolewa. WS Tools iliundwa na Mike Scott, ambaye awali alifanya kazi na Tim Jones kuendeleza MicroConcord. WS Tools ilitolewa mara ya kwanza mwaka 1996 na toleo la sasa (toleo la 6.0) lilitolewa mwaka 2011. Zana ya Wordlist inaweza kutumika kuzalisha orodha za maneno au orodha za makundi ya maneno kutoka kwenye maandishi na kuonyesha matokeo kwa mpangilio wa alfabeti au kwa mpangilio wa marudio. Pia inaweza kuhesabu usambazaji wa maneno katika aina mbalimbali za maandishi. Zana ya Concord inaweza kutoa neno lolote au msemo katika muktadha – ili mtu aweze kuchunguza muktadha wake wa pamoja, yaani kuona maneno mengine gani hutokea karibu nayo. Zana ya Keywords inahesabu maneno ambayo ni muhimu katika maandishi, yaani, yanayotumika mara nyingi zaidi au mara chache zaidi katika korasi fulani (k.mf. korasi ya LSP) kuliko inavyotarajiwa kwa mujibu wa korasi ya jumla ya lugha (k.mf. INC). Kutumia programu ya WS Tools, utafiti mwingi wa ubora na kiasi unaweza kufanywa katika lugha. Jedwali 1 hapa chini linaonyesha vipengele vikuu vya WS Tools kama vilivyoelezwa hapo juu.

Jedwali 1: Wordsmith Tools ( toleo la 6)

p05-01.png

Kwa hivyo, kiini cha utafiti huu ni uamuzi wa kompyuta wa maneno gani yanatambulika kama ya kawaida katika uwanja wa isimu wa isiZulu na kwa hivyo yanaonekana kama maneno yanayopendelewa kuwa vidahizo. Kwa kutumia programu ya WS Tools, utafiti huu utafanya yafuatayo. Mwandishi atafanya orodha ya masafa ili kubaini maneno yanayotokea mara nyingi zaidi katika korasi ya LSP. Orodha ya masafa inatoa safu ya aina tofauti za maneno, vipashio msingi, au umbo ambavyo hufanya korasi. Haya yanaweza kuorodheshwa kutoka kipashio msingi kinachotokea mara nyingi zaidi hadi hapax legomena (yaani, maumbo ambayo hutokea mara moja tu katika korasi fulani) au kinyume chake. Orodha za masafa ni zana yenye nguvu katika leksikografia ya korasi. Zinaongoza watunga kamusi juu ya maneno gani yanayojumuishwa katika kamusi. Orodha za masafa pia huwapa waandaaji wa nyenzo za kufundishia lugha ya pili maneno, virai, na misemo muhimu zaidi ya kufundisha. Katika utafiti huu, orodha ya masafa inatoa mwanga zaidi juu ya maneno ya kawaida zaidi katika uwanja wa isimu wa isiZulu. Maneno haya yanaweza kuwa hayo ambayo kwa sifa maalum hufafanua eneo hilo. Kwa mujibu wa Kilgarriff (1997: 135) "Kadiri ilivyo kawaida, ndivyo ilivyo muhimu zaidi kujua."

## 3. Utoaji wa istilahi

Msingi wa utafiti huu ni utoaji wa istilahi kwa maneno katika eneo la somo la isimu. Utoaji wa istilahi unamaanisha uchimbaji wa kiotomatiki au upataji wa istilahi zinazohusika kutoka kwenye korasi iliyotolewa. Uchimbaji wa neno unabaki kuwa changamoto kwa mtu yeyote anayependa kupata habari maalum za uwanja (Jacquemin 2001); (Bourigault et al. 2001); (Drouin n.d.). Lengo katika utafiti huu ni kutoa maneno ambayo ni ya kawaida kwa eneo la isimu la isiZulu. Tunatumia zana ya maneno muhimu katika toleo 6 la WS kutoa maneno ya isimu. Lengo kuu ni kupunguza (si kufuta) kiasi cha kelele katika orodha ya maneno yanayoweza kuchaguliwa.

## 4. Uchambuzi wa masafa

Ni muhimu kuthibitisha uchunguzi wa Summers (1996: 261) kwamba "mambo yote ya leksikografia yanaathiriwa na mzunguko." Hii ni hasa muhimu katika kuchagua maneno yanayoweza kuingizwa kwa ajili ya ujumuishaji katika kamusi. Uteuzi wa vidahizo huongozwa na masafa kupitia uchambuzi wa takwimu. Tunaweka msingi wa uchambuzi wetu kwenye maneno 100 yenye masafa zaidi kwa dhana kwamba haya yangekuwa maneno yanayotumika zaidi kwa kawaida. Orodha ya maneno inaanza na maneno yanayotokea mara nyingi zaidi hadi yale yanayotokea mara chache zaidi kwa mpangilio wa kushuka. Maneno yenye masafa zaidi katika AC yameorodheshwa kwenye Jedwali 2. N inawakilisha nambari ambayo neno linashika katika orodha ya maneno katika orodha ya maneno, na Freq. ni idadi ya mara ambazo neno linatokea katika korasi.

Jedwali 2: Vipashio msingi 100 vinavyotokea mara nyingi

p06-01.png

p06-02.png

p07-01.png

p07-02.png

Jedwali 2 linatuonyesha kuwa maneno kumi yanayotumika mara nyingi zaidi katika AC ni ukuthi, noma, bese, kodwa, lapho, futhi, ngoba, nje, ke, na ukuba. Maneno haya yote ni maneno ya utendaji au ya kisarufi, ambayo yanatoka kwenye darasa la maneno lililofungwa. Madarasa ya maneno yaliyofungwa yanajumuisha viambishi vya upatanisho, viwakilishi, namba, viunganishi, n.k. Orodha hii ya maneno kumi bora si ya kipekee kwani maneno ya utendaji kwa kawaida huwa na nguvu zaidi katika orodha zote za marudio. Kwa hiyo, ni kweli kuwa maneno ya utendaji kwa kawaida hutolewa kutoka kwenye orodha ya maneno ili kubaki na maneno ya maudhui. Jedwali 3 hapa chini linaonyesha orodha ya vipashio msingi 100 vinavyotumika mara nyingi zaidi baada ya kutoa maneno ya utendaji.

p07-03.png

Jedwali 3: Vipashio msingi 100 vinavyotokea mara nyingi zaidi, vikiondoa maneno ya utendaji

p07-04.png

p08-01.png

p08-02.png

p09-01.png

p09-02.png

Jedwali 3 linaonyesha data ileile kama Jedwali 2 kwa kutojumuisha maneno ya utendaji. Kuondoa maneno ya utendaji kunafunua maneno ya maudhui ambayo yanaweza kufafanua aina. Orodha ya maneno ya maudhui inaonyesha waziwazi aina ya isimu. Kwa mfano u, e, o; (irabu); isibonelo (mfano); ulimi (lugha), amabizo (nomino); indlela (dhamira), ubunye (umoja) n.k. ni maneno ya kawaida ya isimu. Orodha ya marudio imesaidia kidogo kutenganisha maneno ambayo ni ya kawaida. Maneno mengine kwenye orodha ya maneno 100 bora si mahususi kwa taaluma hiyo. Maneno hayo ni pamoja na ngoba, umuntu, ngaye na mengine. Hii si ya ajabu kwa sababu maneno 100 bora hayatenganishwi kwa kipimo chochote kinachotenganisha maneno ambayo ni ya kawaida kwa maandishi. Ili kufikia hili tunatumia uchambuzi wa maneno muhimu.

## 5. Uchambuzi wa maneno muhimu

Tunatumia uchambuzi wa maneno muhimu ili kutambua maneno maalum kwa uwanja wa isimu ya isiZulu. Hii inafanywa kupitia hesabu ya keyness, ambayo inatenga maneno ambayo ni muhimu kwa AC. Kulingana na Mike Scott (2006: 92) keyness inahesabiwa "kwa kulinganisha masafa ya kila neno katika orodha ya maneno ya maandishi yanayochunguzwa na masafa ya neno hilo huko orodha ya marejeleo ya maneno." Hesabu hufanywa kwa kutumia zana ya Neno Muhimu ya WS Tools. Matokeo ni orodha ya maneno muhimu, au maneno ambayo mzunguko wake ni mkubwa zaidi katika AC kuliko katika RC. Jedwali 4 hapa chini linaonyesha maneno 100 ya juu yaliyo ya kawaida zaidi katika uwanja wa isimu ambayo yametolewa kupitia zana ya Keyness.

Jedwali 4: Vipashio msingi vya lugha 100 bora

p09-03.png

p10-01.png

p11-01.png

## 6. Mjadala

Maneno muhimu 100 yaliyopo kwenye Jedwali 4 ni uwakilishi wa kawaida zaidi wa taaluma ya isimu ukilinganishwa na hayo yaliyopo kwenye Jedwali 3. Zana ya keyness imetoa kwa mafanikio maneno ambayo ni muhimu kwa uwanja wa isimu kutoka kwenye korasi. Orodha inajumuisha irabu a, e, i, o, u, (3, 11, 2, 38, 13); lugha ulimi (5); irabu unkamisa (9); umoja ubunye (14), katika sentensi emshweni (15); ngeli isigaba (16), isiyo na sauti ongenazwi (18); nomino ibizo (19) nomino amabizo (20); konsonanti ongwaqa (39); dhamira ya kuarifu eqondisayo (53); upatanifu izivumelwano (59); kishirikishi isibanjalo (63) sauti ya kubonyeza ungwaqabathwa (68); uwazi/tundu umgudu (80); toni iphimbo (87); ya kiima (senhloko) (96); n.k.

Orodha ya maneno 100 bora inaashiria kuwa uchambuzi wa keyness ni muhimu katika kutenganisha data ambayo ni maalum kwa uwanja. Matokeo ya majaribio haya yanafaa kwa sababu vidahizo vinavyoweza kuchaguliwa vimeangaziwa. Utafiti huo umethibitisha kuwa utoaji wa istilahi kwa kamusi ya isiZulu ya istilahi za isimu unafanywa kufuatia mbinu za kompyuta za kuaminika katika leksikografia ya korasi.

## 7. Hitimisho

Tulichunguza uchambuzi wa masafa na maneno muhimu katika kuzalisha maneno pendekezwa mahususi kwa uwanja husika kwa ajili ya uteuzi wa vidahizo. Kutumia njia ya takwimu kama hiyo ni haraka, inayoweza kutegemewa na huru ya makosa ya binadamu au upendeleo. Inaonekana wazi kutoka kwenye utafiti kwamba korasi ni muhimu katika kuboresha muundo mdogo wa kamusi na orodha ya maneno muhimu itakuwa msingi wa uteuzi wa vidahizo kwa kamusi ya istilahi za isimu za isiZulu. Kutoa istilahi kwa hiyo hupunguza kiasi cha kelele katika orodha ya istilahi zinazowezekana. Hisia ya mzungumzaji asilia hutumika kukamilisha rasilimali hii muhimu ya kikompyuta.

## Maelezo

* Makala hii ilitangazwa kama makala katika Mkutano wa Kila Mwaka wa Kimataifa wa Ishirini wa Shirika la Afrika la Uandishi wa Kamusi (AFRILEX), ambao ulifanyika katika Chuo Kikuu cha KwaZulu-Natal, Durban, Afrika Kusini, tarehe 6–8 Julai 2015.

## Marejeo

Bourigault, D. et al. 2001. Recent Advances in Computational Terminology. Amsterdam/Philadelphia: John Benjamins.

Jacquemin, C. 2001. Spotting and Discovering Terms through Natural Language Processing. Cambridge, MA: MIT Press.

Kennedy, G.D. 1998. An Introduction to Corpus Linguistics. London/New York: Longman.

Khumalo, L. 2014. Developing an isiZulu Dictionary of Linguistics Terms: Challenges and Prospects. Unpublished paper presented at the Nineteenth Annual International Conference of the African Association for Lexicography (AFRILEX), which was hosted by the Research Unit for Language and Literature in the SA Context, North-West University, Potchefstroom Campus, Potchefstroom, South Africa, 1–3 July 2014.

Kilgarriff, A. 1997. Putting Frequencies in the Dictionary. International Journal of Lexicography 10(2): 135-155.

Scott, M. 2004–2006. Oxford WordSmith Tools Version 4. Oxford: Oxford University Press.

Sinclair, J. 2005. Corpus and Text: Basic Principles.

Wynne, M. (Ed.). Developing Linguistic Corpora: A Guide to Good Practice: 1-16. Oxford: Oxbow Books. Available online from http://ahds.ac.uk/linguistic-corpora/ [Accessed 20 October 2005].

Summers, D. 1996. Computer Lexicography: The Importance of Representativeness in Relation to Frequency.

Thomas, J. and M. Short (Eds.). 1996. Using Corpora for Language Research: Studies in Honour of Geoffrey Leech: 260-266. London/New York: Longman.
