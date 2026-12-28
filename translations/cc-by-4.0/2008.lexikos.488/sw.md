> Machine translation (sw) of "Improving the Computational Morphological Analysis of a Swahili Corpus for Lexicographic Purposes" by Guy De Pauw, Gilles-Maurice de Schryver, https://lexikos.journals.ac.za/pub/article/view/488, licensed Creative Commons Attribution 4.0 International (https://creativecommons.org/licenses/by/4.0/). Translation by Ernst van Gassen (Arktos AI Lab), made with open models (fix-qwen3.6-27b, glossary, madlad-7b, opus-mt, qwen3.6-27b); checked against the original by automated review, and sentences with errors were replaced by another open-model translation; not reviewed by a human; changes were made.

## Kuboresha Uchanganuzi wa Kimofolojia wa Kompyuta wa Korasi ya Kiswahili kwa Madhumuni ya Kamusi

Guy De Pauw, Gilles-Maurice de Schryver

**Taasisi**  
Guy De Pauw, CNTS — Language Technology Group, University of  
Antwerp, Antwerp, Belgium; School of Computing and Informatics,  
University of Nairobi, Nairobi, Kenya; and Xhosa Department, University of  
the Western Cape, Bellville, Republic of South Africa (),  
and  
Gilles-Maurice de Schryver, Department of African Languages and  
Cultures, Ghent University, Ghent, Belgium; Xhosa Department, University  
of the Western Cape, Bellville, Republic of South Africa; and TshwaneDJe  
HLT, Pretoria, Republic of South Africa ()

## Muhtasari

Uchanganuzi wa kimofolojia wa kompyuta ni hatua muhimu ya kwanza katika uchakataji wa kiotomatiki wa lugha asilia na zana muhimu ya leksikografia. Makala hii inaelezea mbinu inayotegemea korasi ya uchanganuzi wa kimofolojia wa Kiswahili. Tunalenga hasa majadiliano yetu kwenye uwezo wake wa kupata lemma kwa umbo la maneno na kuitathmini kama zana ya uandishi wa kamusi inayotegemea korasi.

## Maneno Muhimu

LEKSIKOGRAFIA, MOFOLOJIA, UFAFANUZI WA KORASI, ULEMISHAJI, UJIFUNZAJI WA MASHINE, KISWAHILI

Samenvatting: Accuratere computationele morfologische analyse van een Swahili corpus voor lexicografische doeleinden. Computationele morfologische analyse is een belangrijke eerste stap in de automatische verwerking van natuurlijke taal en een nuttig lexicografisch hulpmiddel. Dit artikel beschrijft een corpusgebaseerde aanpak voor de morfologische analyse van het Swahili. We concentreren ons hierbij vooral op de lemmatiseringseigenschappen van het ontwikkelde systeem en evalueren het als een hulpmiddel bij de corpusgebaseerde ontwikkeling van woordenboeken.

Sleutelwoorden: LEXICOGRAFIE, MORFOLOGIE, CORPUSANNOTATIE, LEMMATISERING, AUTOMATISCHE LEERTECHNIEKEN, SWAHILI (KISWAHILI)

## 1. Leksikografia ya kompyuta ya Kibantu

Miaka michache iliyopita imeona mabadiliko ya kimwajiko na ya wazi katika leksikografia ya Kibantu. Ujumuishaji wa data ya korasi katika mchakato mgumu wa uandishi wa kamusi unaruhusu mtunzi wa kamusi kugundua kwa nusu-otomatiki mifano ya maingizo ya kamusi katika matumizi halisi ya lugha. Imekuwa vigumu kufikiri kuandika kamusi pana yenye kuhusisha msamiati mwingi kwa lugha ya Kibantu bila kutumia korasi kubwa ya lugha na paketi inayofanya kazi ya kuuliza korasi (CQP). Katika De Schryver na De Pauw (2007) ilionyeshwa jinsi maeneo ya uchakataji wa lugha asilia (NLP) na leksikografia yanavyoweza kushirikiana ili kuboresha utendaji wa CQP, kwa kuunganisha kifaa cha haraka na sahihi cha kutaja aina za maneno (POS) kinachotegemea data.

Katika makala hii, tunachunguza jinsi sehemu nyingine ya kawaida ya NLP — yaani uchanganuzi wa kimofolojia — inavyoweza kutengenezwa kwa juhudi ndogo sana za mkono, na kuonyesha jinsi inavyoweza kutumika kama sehemu ya CQP. Kama utafiti wa kesi, tunachagua Kiswahili, lugha ya Bantu inayozungumzwa sana ambayo haina mchambuzi wa mofolojia (unaopatikana kwa umma) au kamusi iliyo na maelezo ya mofolojia. Tutakuonyesha jinsi rasilimali hizi zote mbili zinavyoweza kutengenezwa kwa urahisi kwa kutumia njia ya ujifunzaji wa mashine.

Katika Sehemu ya 2, tunaelezea baadhi ya mbinu za sasa za uchambuzi wa mofolojia na kutoa mtazamo wa jumla wa kazi zilizotangulia kuhusu lugha za Kibantu. Kisha tunajadili, katika Sehemu 3, ujenzi wa hifadhidata ya kimofolojia ya Kiswahili, ambayo itatumika kama chanzo cha habari kwa mbinu ya ujifunzaji wa mashine iliyoelezwa katika Sehemu 4. Baada ya tathmini ya kiasi ya mfumo, katika Sehemu 5, tunaishia, katika Sehemu 6, kwa majadiliano ya hali ya sasa na maoni machache kuhusu kazi ya siku zijazo.

## 2. Uchanganuzi wa kimofolojia wa kompyuta

Uchanganuzi wa kimofolojia wa kompyuta ni hatua muhimu ya kwanza katika uchakataji wa kiotomatiki wa lugha asilia. Utafutaji wa vitengo vidogo vinavyobeba maana ambavyo vinaunda neno, unaweza kutoa utajiri wa habari za lugha ambayo inakuwa na manufaa wakati wa kuchakata maandishi katika ngazi nyingine za maelezo ya lugha, kama vile fonolojia, sintaksi na hata semantiki.

Katika matumizi mengi ya kiteknolojia ya lugha, uchanganuzi wa kimofolojia hutumika kufanya ulemishaji. Matumizi ya kawaida ya kilemishaji yamejumuishwa katika huduma ya utafutaji ya Google, ambayo kiotomatiki hufanya ulemishaji wa neno la utafutaji kama 'discussions' ili pia kutoa matokeo kwa umbo la neno 'discussion'. Ulemishaji pia mara nyingi hutumika kuimarisha mifano ya takwimu ya lugha katika matumizi mengine ya teknolojia ya lugha, kama vile tafsiri ya mashine (Oflazer 2008) na utambuzi wa usemi (De Pauw et al. 2004). Hata hivyo, kuna machapisho machache ambayo kwa wazi yanajadili matumizi ya wazi ya leksikografia ya kilemishaji, yaani kama sehemu ya CQP (lakini angalia Christ 1994, Kilgarriff et al. 2008). Katika makala hii, kwa hiyo, tutazingatia majadiliano yetu juu ya uwezo wa ulemishaji wa mfumo ulioundwa na kuutathmini kama zana ya utungaji wa kamusi unaotegemea korasi.

## 2.1 Mbinu za sasa

Mbinu inayotumika sana katika mofolojia ya kompyuta hutumia utaratibu wa ngazi mbili (Koskenniemi 1983). Mbinu hii inayotegemea kanuni kwa kawaida hufanya kazi kiwango cha herufi na huunganisha kila herufi na sifa fulani ya mofolojia. Njia hii hutofautisha kati ya maumbo ya uso na ya msamiati ya mofimu fulani (kwa hivyo viwango viwili) na inajaribu kuanzisha uhusiano kati ya hizo mbili. Mfumo wa viwango viwili hutumia mkusanyiko (mkubwa) wa transducers za hali zenye kikomo ambazo kila moja inatekeleza kanuni maalum ya mofolojia. Ingawa mfumo wenyewe hautegemei lugha, sheria hizi kwa kawaida zinahitaji kujengwa kwa mikono kwa kila lugha na/au sehemu ndogo ya lugha, ambayo hufanya maendeleo ya kichanganuzi cha mofolojia kuwa ya gharama kubwa na ya muda mrefu.

Katika mwisho wa miaka ya tisini, mbadala chache zinazotegemea korasi zimeonekana. Badala ya kuhitaji maarifa ya kitaalamu ya isimu ili kujenga kichanganuzi cha kimofolojia, mbinu hizi hujifunza moja kwa moja taarifa zinazohitajika kutoka kwa seti ya data iliyofafanuliwa kimofolojia, kama vile CELEX (Baayen et al. 1995). Kwa kutumia usindikaji wa takwimu (Masaaki 1999) na/au mbinu za kujifunza kwa mashine (Van den Bosch na Daelemans 1999), mbinu hizi zinazoongozwa na data huanzisha mbinu madhubuti na ya kweli isiyotegemea lugha kwa uchambuzi wa mofolojia, ambayo inaweza kuhamishwa kwa urahisi kwa maeneo mapya. Zaidi ya hayo, vichakataji vilivyojengwa kwa mikono vyenye misingi ya kanuni kwa kawaida havina ufanisi mkubwa kuliko mbinu zinazoongozwa na data katika kulinganisha moja kwa moja (De Pauw et al. 2004).

Katika miaka ya hivi karibuni, utafiti juu ya mofolojia ya tarakilishi umelenga hasa mbinu zisizosimamiwa. Njia hizi zinajaribu kutoa kiotomatiki sifa za mofolojia za lugha kulingana na maandishi ya asili yasiyo na ufafanuzi, kwa kutumia vipimo vya urekebishaji wa umbali mdogo na mbinu za kulinganisha muundo.

## 2.2 Uchambuzi wa mofolojia ya kompyuta ya Kibantu

Ingawa maendeleo makubwa yamefanyika kwa lugha nyingi za Kihindi-Kiulaya na za Asia, mifumo mingi ya kompyuta ya mofolojia kwa lugha za Kibantu bado iko katika hatua ya maendeleo. Hii si tu kwa sababu ya maslahi ya kibiashara yaliyo madogo kiasi katika lugha hizi, bali pia kwa sababu ya mofolojia ambayo mara nyingi huwa ngumu, jambo linalofanya ujenzi wa mbinu zote zinazotegemea kanuni na zinazoendeshwa na data kuwa changamoto.

Sehemu kubwa ya utafiti wa mofolojia ya kompyuta ya lugha za Kibantu unafanywa Afrika Kusini na una mizizi yake katika kanuni ya utaratibu wa ngazi mbili. Vichambuzi vya mofolojia vimeanzishwa kwa lugha za Sotho ya Kaskazini (Kotzé na Anderson 2005, Bosch et al. 2006, Anderson et al. 2007), Zulu (Taljard na Bosch 2005, Bosch et al. 2006, Pretorius na Bosch 2007), Xhosa, Swazi na Tswana (Bosch et al. 2006). Miradi midogo pia imeangalia vipengele vya mofolojia ya Kishona (Ridings na Mavhu 2002), Ndebele wa Zimbabwe (Maphosa 2002), Kwanyama (Hurskainen na Halme 2001) na Kikinyarwanda (Muhirwe 2007).

Mofolojia ya viwango viwili inayotegemea kanuni pia imetumika kwa mofolojia ya kitenzi ya Kisii (Elwell 2006) na kwa Kiswahili (Hurskainen 1992, 1996, 2004). Kichanganuzi hicho cha pili cha kimofolojia kinachotegemea kanuni cha Kiswahili kinajulikana kama SALAMA, na kilitumika kulemisha Korasi ya Helsinki ya Kiswahili (HCS, Hurskainen 2004a). Hata hivyo, mfumo huu haupatikani hadharani.

Kiolesura cha mtumiaji cha kamusi mbili za Kiswahili kwenye Mtandao, yaani Mradi wa Kamusi na Kamusi ya Kiswahili–Kiingereza ya Mtandaoni (Hillewaert, Joffe and De Schryver 2008), inajumuisha uchambuzi wa kimorfolojia unaotegemea kanuni. Hizi ni muhimu kwa utafutaji katika kamusi, lakini zinaweza kuchambua tu maumbo (ya vitenzi) ambayo lemma yake pia ipo katika kamusi.

Njia zinazotegemea data ni chache na ziko mbali mbali, ingawa kuna vighairi kadhaa vinavyojulikana. Kiwekaji lebo cha kimofolojia na kisintaksia kinachotegemea data kiliundwa kwa Kiswahili 1 (De Pauw et al. 2006) na Kisotho cha Kaskazini 2 (De Schryver na De Pauw 2007). Mbinu isiyosimamiwa ya kuchunguza mabadiliko ya umbo imetumiwa kwa Luo, lugha ya Nilotic (De Pauw et al. 2007) na Gikuyu (De Pauw na Wagacha 2007). Hii ya mwisho kwa kweli inaunda njia mbadala inayofaa kwa njia zisizosimamiwa kama vile AutoMorphology (Goldsmith 2001) au Morfessor (Creutz et al. 2005), ambazo hazina vifaa vya kutosha kushughulikia mofolojia ya Kibantu. Linganisha pia na Elwell (2008).

Lindén (2008) anaelezea mbinu yenye usimamizi nusu kwa ajili ya ulemishaji wa maneno ya Kiswahili. Mbinu hiyo hutumia ufafanuzi wa HCS kutoa mfano wa uwezekano unaoweza kutabiri umbo la msingi la maneno ambayo hayajaonekana awali.

Hatimaye, Elwell (2008) anaelezea mbinu mpya ya uchambuzi wa mofolojia ya maneno ya Kiswahili. Inatumia ufahamu kwamba mofimu za Kiswahili ni silabi wazi na zenye silabi moja kuunda kiainishaji kilichotegemea entropi ya juu zaidi ambacho kinaainisha silabi kwa masuala tofauti ya mofolojia ya vitenzi. Ingawa ni mdogo kwa mofolojia ya maneno tu, kwa ujuzi wetu ni mbinu pekee ya kujifunza kwa mashine kwa uchambuzi wa mofolojia ambayo hasa inashughulikia lugha ya Kibantu katika suala la uwakilishi wa maarifa.

## 3. Kuelekea hifadhidata ya kimorfolojia ya Kiswahili

Utafiti ulioelezwa katika makala hii unataka kujaza pengo hilo kwa kuunda kichanganuzi cha kimofolojia kinachotegemea data kwa lugha ya Kiswahili kinachoshughulikia aina zote za maneno zenye uzalishaji wa kimofolojia. Ili kufikia lengo hili, inahitajika orodha ya maneno yenye alama za kimorfolojia. Ingawa hii haipatikani kwa namna hiyo, mtu anaweza kwenda mbali kwa kuchukua taarifa zinazohitajika kutoka HCS, iliyolemishwa kwa kutumia kichanganuzi cha kimorfolojia cha SALAMA.

Katika HCS, kila neno linahusishwa na lemma yake, POS-tag, baadhi ya vipengele vya mofolojia na tafsiri ya Kiingereza, kama katika mifano (1) na (2).

p05-01.png

p05-02.png

Tunaweza kutumia taarifa hii kufanya ufananishaji wa muundo na kulinganisha lemma na umbo la neno. Kupitia shughuli hii tunaweza kutoa moja kwa moja uso uliogawanyika kimofimu na uwakilishi wa msamiati wa umbo la neno, ambapo tunatofautisha kikundi cha kiambishi awali ([P]), mofimu ya mzizi ([R]) na kikundi cha kiambishi tamati ([S]). Katika baadhi ya hali, hii ni rahisi, kama vile kwenye ingizo katika mfano (1) ambayo inaweza kubadilishwa kwa urahisi kuwa mfano (3).

Kwa mfano (2), hii inapelekea kuundwa kwa mofimu ya msingi iliyofungwa anz-katika uwakilishi wa uso, inayohusishwa na lemma kamili anza katika uwakilishi wa maneno.

p05-03.png

p05-04.png

Kwa kutumia njia hii, tulichukua moja kwa moja hifadhidata ya kimorfolojia yenye kumbukumbu 97 000 kutoka kwa HCS yenye maneno milioni 9.7. Tulihifadhi fomu za maneno kutoka kwa aina za maneno zenye uzalishaji wa kimofolojia tu, na tulichuja kelele iwezekanavyo kwa kutoa vipashio msingi vya marudio ya chini na maneno ya Kiingereza. Hata hivyo, baadhi ya maneno yaliyoandikwa vibaya (k.mf. uuondoe) na maneno ya mkopo yasiyo ya Kiingereza (k.mf. Deutsche) bado husababisha kelele katika data ambazo haziwezi kuondolewa moja kwa moja.

Kwa kuwa HCS imelemishwa kwa kutumia njia ya otomatiki, ulemishaji kadhaa wenye makosa na usio thabiti unaweza kuonekana katika data. Kwa hivyo, tulichukua nasibu 10% ya data kutoka kwenye hifadhidata ya kimorfolojia na kufanya uainishaji wa mkono kulingana na itifaki ya kiambishi-mwanzo-mizizi-kiambishi-mwisho ([P]-[R]-[S]) iliyochorwa katika mifano (3) na (4). Upatikanaji wa seti hii ya tathmini ya kiwango cha dhahabu iliyofafanuliwa kwa mkono haituruhusu tu kuthibitisha usahihi wa mfumo wetu kwenye data safi, bali pia inawezesha tathmini ya baada ya matumizi ya njia ya msingi wa kanuni iliyotumika kufafanua HCS.

Kama vile njia ya ufafanuzi ilivyoelezwa katika De Schryver na De Pauw (2007), tumetumia Microsoft Excel kama mazingira ya ufafanuzi. Laha ya ufafanuzi inayoonekana katika Picha 1 inaorodhesha kila neno kwenye safu tofauti. Umbo la neno lenyewe limewekwa kwenye Safu A. Safu B ina sentensi iliyochukuliwa kutoka HCS, ikionyesha umbo hilo la neno katika muktadha. Sentensi iliyopunguzwa inaweza kuonyeshwa kikamilifu kwa kubofya mara mbili kwenye seli. Safu C na kuendelea zinaorodhesha herufi za pekee za umbo la neno kutoka Safu A, zilizotengwa na seli tupu.

Kila seli tupu ina sanduku la kuchagua lenye chaguzi tatu: P (mwisho wa kikundi cha kiambishi awali), R (mwisho wa kikundi cha mzizi) na S (mwisho wa kikundi cha kiambishi tamati). Mfafanuzi anaweza kusonga haraka katika mchakato wa ufafanuzi kwa kutumia kibodi tu au kubofya kwa panya. Katika mazoezi, ufafanuzi wa S hauhitaji kuonyeshwa, kwa kuwa herufi yoyote upande wa kulia wa kikundi cha mzizi huunda kikundi cha kiambishi tamati kiotomatiki (angalia mstari 7304). Zaidi ya hayo, ikiwa neno halina kikundi cha kiambishi tamati, ufafanuzi wa P pekee unahitaji kutambuliwa na mfafanuzi, kwa kuwa yaliyobaki huchukuliwa kiotomatiki kuwa kikundi cha mzizi (angalia mstari 7314).

Kwa njia hii, uwakilishi wa uso wa mipaka ya mofimu unafafanuliwa. Katika hatua ya pili ya ufafanuzi, uwakilishi wa msamiati wa mizizi, hivyo lemma halisi, hufanyiwa ukaguzi wa mara mbili na kurekebishwa ambapo inahitajika.

p06-01.png

Picha 1: Laha ya Excel yenye nyenzo zilizofafanuliwa na mfafanuzi

## 4. 'Kichanganuzi cha Kimofolojia cha Kiswahili Kinachotegemea Kumbukumbu' (MBSMA)

Katika sehemu hii, tunaelezea njia yetu inayotegemea data ya uchanganuzi wa kimofolojia wa Kiswahili, ambayo inategemea ujifunzaji wa mashine unaosimamiwa. Inatumia tena na kuboresha mbinu za msingi zilizobuniwa na Van den Bosch na Daelemans (1999) ambazo zimetumika kwa mafanikio kwa lugha zenye utajiri wa mofolojia kama vile Kiholanzi (De Pauw et al. 2004) na Kiarabu (Van den Bosch et al. 2007). Tunatumia seti ya data iliyoelezwa katika Sehemu 3 kama chanzo chetu kuu cha habari, na kuelezea mifumo miwili.

## 4.1 Uchanganuzi wa kimofolojia kulingana na herufi

Mfumo wa kwanza unahamisha moja kwa moja njia inayotegemea herufi ya mbinu ya asili (Van den Bosch na Daelemans 1999) kwenda Kiswahili. Teknoloji hii inategemea mbinu ya ujifunzaji wa mashine ya kujifunza kulingana na kumbukumbu, ambayo hutumia hifadhidata ya matukio kama nyenzo za mafunzo. Matukio haya yanapaswa kuwakilishwa kama mnyororo wa vipengele vya urefu usiobadilika, ambavyo vinaelezea muktadha wa lugha wa kipashio msingi kinachotakiwa kuainishwa. Kila tukio linaunganishwa na darasa, katika hali hii darasa la kimorfolojia. Algorithm ya kujifunza inayotegemea kumbukumbu kisha huhifadhi data hii katika kumbukumbu na kuainisha matukio mapya, yasiyoonekana, kwa kulinganisha na yale katika kumbukumbu na kuhesabu darasa la tukio linalofanana zaidi katika kumbukumbu.

Kwa ajili ya usindikaji wa kimorfolojia, tulichukua mifano kutoka kwenye hifadhidata ya kimorfolojia iliyoelezwa katika Sehemu 3 kama ifuatavyo: kwa kila herufi katika kila umbo la neno, tulitengeneza mfano mmoja unaoelezea herufi hiyo katika muktadha wake. Katika hali ya mfano (4) (uliko[P] + anz[R] + ia[S]), tunaweza kuchukua mifano kumi iliyoonyeshwa kwenye Jedwali 1. Kila herufi hutumiwa mara moja kama herufi ya lengo (F) na kuhusishwa na herufi tano upande wake wa kushoto (L1→L5) na herufi tano upande wake wa kulia (R1→R5).

Alama ya o katika mfano 5, kwa mfano, inatanguliwa na mstari (-) unaoashiria mpaka wa neno na herufi u, l, i na k. Inafuatiwa na herufi a, n, z, i, a. Mfano huu kisha unahusishwa na uainishaji wa kimorfolojia, katika kesi hii P(refix), ikionyesha ukweli kwamba o ni herufi ya mwisho ya kikundi cha kiambishi awali. Vilevile, herufi z (Mfano 8) inahusishwa na darasa la R(oot), na a katika Mfano 10 na darasa la S(uffix). Alama ambazo hazionyeshi mwisho wa mofimu huhesabiwa katika kundi la 0.

Ukubwa wa dirisha kwa muktadha wa mazingira ni kigezo kinachohitaji kuboreshwa. Miktadha ambayo ni midogo mno au mikubwa mno itazuia utendaji kazi wa kiainishaji. Ukubwa bora zaidi wa dirisha la herufi tano kabla na baada ya herufi lengwa uliwekwa kiotomatiki kulingana na majaribio ya kulinganisha kwenye seti ya maendeleo.

Jedwali 1: Mifano inayotegemea herufi iliyochukuliwa kutoka kwenye hifadhidata ya kimorfolojia

p07-01.png

Zaidi ya hayo, herufi zilizowekewa alama ya uainishaji R zinaweza kuwa na maagizo ya ziada, kama vile katika mfano 8 katika Jedwali 1, ambapo darasa kamili ni R+a. Maelekezo yaliyoongezwa +a hufanya kazi kama kiashiria kwamba uwakilishi kamili wa kileksika kwa mofimu hii ya msingi inahitajika kurekebishwa kutoka uwakilishi wa uso hadi uwakilishi wa kileksika kwa kuongeza -a mwishoni.

Wakati wa uchanganuzi halisi wa kimofolojia, yaani ugawaji wa kimofolojia wa maumbo ya maneno ambayo hayajaonekana awali, maneno yanagawanywa na kuwakilishwa kama mifano kwa kutumia taarifa sawa. Ikiwa, kwa mfano, tunataka kugawanya neno kulikoamuriwa (kuliko[P] + amuriwa[R]) ambalo halijawahi kuonekana hapo awali, tunaainisha matukio kwa kila herufi. Wakati wa kuchakata neno hili, tutakutana na tukio katika Jedwali 2, ambapo daraja la kimofolojia halijulikani.

Jedwali 2: Mfano utakaoainishwa

Mfano huu unalinganishwa na kila mfano mmoja mmoja katika seti ya mafunzo, uliohifadhiwa na kijifunzaji kinachotegemea kumbukumbu. Wakati wa kufanya hivyo, kiainishaji kitajaribu kupata mfano huo wa mafunzo kwenye kumbukumbu unaofanana nayo zaidi. Kwa mfano katika Jedwali 2, hii inaweza kuwa Mfano 5 katika Jedwali 1, kwani zina sifa sita zinazofanana (L4, L3, L2, L1, F na R1). Kisha kijifunzaji kinachotegemea kumbukumbu kinatambua darasa la P la mfano huu wa mafunzo na kutabiri kuwa ni darasa la mfano mpya. Hatimaye, katika awamu ya baada ya usindikaji, maneno yanakusanywa upya na madarasa yaliyotabiriwa, yaani mipaka ya mofimu, huingizwa.

p08-01.png

## 4.2 Uchambuzi wa kimaumbo unaotegemea silabi

Toleo la pili la kichanganuzi cha kimorfolojia kinachotegemea kumbukumbu linaachana na kiwango cha chaguo-msingi cha herufi na badala yake huelezea tatizo kwenye kiwango cha silabi. Kwa Kiswahili, hili tayari limeonyeshwa kuwa kiwango kinachofaa cha ufafanuzi (Elwell 2008).

Kutumia silabi badala ya herufi kama vipengele kunahusisha hatua ya ziada ya usindikaji wa awali, yaani, kutenganisha silabi. Tulichukua mbinu ya kugawa maneno katika silabi kama ilivyoelezwa na Ngugi, Okelo-Odongo na Wagacha (2005) na tukaweka mipaka ya silabi kwa maneno katika hifadhidata yetu ya kimofolojia. Mchakato huu ni sahihi sana kwa umbo la maneno ya Kiswahili, ingawa makosa hufanywa kwenye maneno ya mkopo yaliyonyambuliwa. Mfano (5) unaonyesha mchakato wa kutenganisha silabi kwa neno ulikoanzia. Kumbuka kuwa silabi zi haikubaliwi kamwe kama silabi ndani ya uwakilishi, kwa sababu inagawanywa na mpaka wa mofimu unaotoa mofimu ya mzizi uliounganishwa unaotakiwa.

p08-02.png

Sehemu nyingine ya usindikaji inabaki kuwa sawa. Mifano inatolewa kwa njia ileile, isipokuwa sifa sasa zinarejelea silabi badala ya herufi moja (angalia Jedwali 3). Kufanya kazi katika kiwango cha silabi pia inamaanisha kuwa idadi ndogo ya mifano inatolewa, jambo linalosaidia kasi ya muda wa mafunzo kwa algoriti inayojifunza kutumia kumbukumbu.

Jedwali 3: Mifano inayotegemea silabi iliyochukuliwa kutoka kwenye hifadhidata ya kimorfolojia iliyosilabiwa

p09-01.png

## 5. Majaribio na tathmini

Katika sehemu hii, tunatathmini MBSMA. Kwanza, tunaangalia utendaji wake kama zana ya NLP yenyewe, tukizingatia usahihi wake kama kifaa cha kutenganisha maneno kulingana na sifa zake za kimorfolojia na kama kilemishaji. Kisha, tunachunguza mbinu hiyo kwa mtazamo wa kiubora kama zana ya leksikografia.

## 5.1 Tathmini kama chombo cha NLP

Tunavutiwa zaidi na usahihi wa kichanganuzi cha kimorfolojia kwenye maneno ambayo hayajaonekana awali: jinsi gani mfumo unavyoweza kugawanya kimorfolojia na kulemisha umbo la neno lisilojulikana? Ili kuchunguza hili, tunafanya majaribio fiche, ambayo huhusisha kugawanya data katika sehemu mbili: sehemu ya 90% ya kufunza mfumo, na sehemu ya 10% ya kuutathmini. Kwa hii ya pili, tunatumia seti ya tathmini ya kiwango cha dhahabu iliyofafanuliwa kwa mikono, inayoelezwa katika Sehemu 3.

Kuna vigezo vingi vya majaribio vinavyohitaji kuzingatiwa wakati wa kujenga mfumo. Muunganisho bora wa chanzo cha habari na vigezo vya algoriti unaweza kuwekwa kupitia majaribio ya kina kwenye seti ya mafunzo. Hata hivyo, hakuna wakati wowote wakati wa mchakato huu wa uboreshaji ambapo tunapima utendaji wa mfumo kwenye seti ya tathmini. Hii ingesababisha kutoa alama za usahihi zilizopandishwa isivyo halisi katika tathmini ya mwisho, na pia ingesaidia kuufanya mfumo ufae kupita kiasi seti moja tu ya maneno.

Tunalinganisha usahihi wa njia nne tofauti za ugawaji wa kimorfolojia na ulemishaji wa Kiswahili:

Morfessor (Creutz et al. 2005): njia isiyo na usimamizi inayochukua orodha ya maneno (bila ufafanuzi) na kutoa moja kwa moja mfano wa kimorfolojia. Mfano huu kisha hutumiwa kugawa maneno katika seti ya tathmini.

SALAMA x (Hurskainen 2004): kichanganuzi cha kimofolojia kilichotumika kulemisha HCS. Kwa kuwa kichanganuzi chenyewe cha kimorfolojia cha SALAMA hakipatikani kwa umma, tulikokotoa kinyume alama yake ya usahihi kwa kulinganisha ufafanuzi wa asili wa HCS na ufafanuzi uliorekebishwa kwa mikono wa seti ya tathmini ya kiwango cha dhahabu.

MBSMA-c: uchambuzi wa kimorfolojia unaotegemea kumbukumbu, unaoendeshwa kwenye kiwango cha herufi.

MBSMA-s: kichanganuzi cha kimofolojia kinachotegemea kumbukumbu kinachofanya kazi katika kiwango cha silabi.

Tutafuata njia sanifu ya kutumia kiwango cha makosa ya maneno (WER) kama kipimo chetu kuu cha tathmini. Inaelezea usahihi katika kiwango cha neno, yaani, ni maneno mangapi ambayo hayajagawanywa na kulemishwa kwa usahihi kabisa. Kwa maneno mengine: WER ndogo zaidi, mfumo ni bora zaidi.

Jedwali 4 linaonyesha matokeo ya majaribio. Kama ilivyotarajiwa, Morfessor haitoi alama kubwa ya usahihi. Inaweza tu kugawanya kikamilifu na kwa usahihi uwakilishi wa uso wa maneno katika seti ya tathmini 29.3% ya wakati. Morfessor inazuiwa zaidi katika usahihi wa ulemishaji wake, kwani haiwezi kuunganisha uwakilishi wa uso na uwakilishi wa msamiati. Hata hivyo, ni lazima ieleweke kwamba hii ni mfumo wa gharama nafuu zaidi wa kuendeleza, kwa sababu hauhitaji ujuzi wowote wa awali wa mofolojia ya lugha husika na kwa hivyo inaondoa kabisa vipengele vya kibinadamu.

Jedwali 4: Alama za usahihi kwa Morfessor, SALAMA x, MBSMA-c na MBSMA-s kwenye seti ya tathmini iliyofafanuliwa kwa mikono

p10-01.png

Tumechambua SALAMA x kwa kulinganisha ufafanuzi wa awali wa HCS na seti ya tathmini iliyofafanuliwa kwa mkono. SALAMA x inafanya kazi vizuri zaidi waziwazi kwa WER ya 11.7%, kupunguzwa kwa makosa kubwa sana ikilinganishwa na Morfessor. Makosa mengi hufanyika katika uteuzi wa lemma potofu kwa umbo fulani la neno, na hilo huenea hadi kwenye ugawaji.

Matokeo ya MBSMA-c yanaonyesha kuwa kuhamisha tu njia asili iliyoelezwa katika Van den Bosch na Daelemans (1999) hutoa uchambuzi wa kimorfolojia unaotegemea data ambao unafanya kazi. Hata hivyo, njia hii inayotegemea herufi bado inashindwa kwa kiasi kikubwa na SALAMA x.

Hatimaye, tunapohamisha kiwango cha maelezo hadi silabi, MBSMA-s, njia inayotegemea kumbukumbu inaweza kuonekana kuipita SALAMA x kidogo kwa ufanisi, ikithibitisha upungufu mdogo lakini wenye umuhimu kitakwimu katika WER kwa ugawaji wa ngazi ya uso na kupungua kwa kiasi kikubwa zaidi kwa ulemishaji.

Matokeo haya yanaweza kuwa ya ajabu: jinsi njia inayotegemea data inavyoweza kushinda mfumo uliotumika kuunda chanzo chake cha habari? Jibu la swali hili lipo katika uwezo wa ujumlishaji wa mbinu ya ujifunzaji wa mashine. Kama ilivyotajwa awali na kama ilivyoelezewa zaidi na matokeo ya SALAMA x kwenye Jedwali 4, uchambuzi mwingi usio sahihi unaweza kupatikana katika ufafanuzi wa HCS. Badala ya kufuata kabisa sifa za data ambazo njia ya ujifunzaji wa mashine hutumia kufunza mfumo wake, hujumlisha kutoka kwa data bila kuagizwa, na huchuja kelele.

Mtazamo wa karibu wa matokeo ya MBSMA-s unaonyesha baadhi ya mwelekeo wa jumla. Takriban nusu ya makosa hufanywa na MBSMA-s ama kwa kuanzisha kundi la kiambishi awali ambako hakupaswi kuwa na kiambishi (36%) au kwa kukadiria vibaya urefu wa kundi la kiambishi awali (18%). MBSMA-s hushindwa kutambua kikundi cha kiambishi awali 22% ya wakati na kuunganisha moja kwa moja na mzizi. Hii pia hutokea kwa asilimia 18 ya wakati kwa kundi la sufiksi. Mara chache sana, MBSMA-s haiwezi kupata lemma sahihi kutoka kwa uwakilishi wa uso uliogawanywa vizuri, ikiashiria uwezo wake wa kurejesha umbo la msingi la uso katika uwakilishi wake wa kimsingi.

## 5.2 Tathmini kama chombo cha leksikografia

Sasa kwa kuwa tumethibitisha usahihi wa mchambuzi wa mofolojia ya Kiswahili kwa misingi ya kihesabu tu, tunageukia kuifanyia tathmini kama chombo cha leksikografia. Katika majadiliano haya, tutazingatia uwezo wa ulemishaji wa kichanganuzi cha mofolojia na kujadili nyakati za usindikaji, uwezo wa kupatikana na ugunduzi wa lemma katika muktadha wa leksikografia. Tunarejelea vipengele viwili vya kitoleaji lemma kama zana ya kileksikografia:

Kilemishaji kama sehemu katika CQP: tunataka zana hiyo iwe na uwezo wa kulemisha kwa haraka na kwa usahihi maneno yote katika korasi, ili mifano ya muktadha kwa ingizo la kamusi/lemma lililotolewa iweze kutafutwa na kujumuishwa kwa urahisi katika maelezo. Tunachukulia hii kazi ya nje ya mtandao.

Lemmatizer kama zana ya kutafuta kamusi ya kidijitali: mtumiaji anapaswa kuweza kuingiza umbo la neno lililobadilishwa kwenye kiolesura cha utafutaji. Umbo hili la neno kisha hulemishwa papo hapo na lemma yake inayohusiana inatafutwa kwenye kamusi. Hii inachukuliwa kuwa kazi ya mtandaoni.

Hasa kusudi la mwisho lahitaji lemmatizer awe mwepesi. Kwa bahati nzuri, wakati wa usindikaji ni mzuri kabisa kwa MBSMA-s. Kwenye mashine ya Duo Core 2Ghz ya kawaida, mfumo unaweza kulemisha zaidi ya maneno 70 kwa sekunde, ukitumia takriban 64Mb ya kumbukumbu ya ndani. Kasi na matumizi ya kumbukumbu yanaweza kuimarishwa zaidi kwa kutumia vigezo bora zaidi vya algoriti, huku uharibifu mdogo tu ukiathiri usahihi wake.

Zaidi ya kasi ya usindikaji, tunatambua pia kipimo kingine cha kutathmini lemmatizer kama zana ya leksikografia, yaani uwezo wa kupata, ambao kwa maana ya neno unafafanuliwa kama uwezo wake wa kupata umbo la maneno kwa lemma fulani. Wakati wa kutengeneza kamusi, tunataka kuwa na uwezo wa kumpa mtunzi wa kamusi sentensi za mfano sahihi kadri iwezekanavyo kwa ingizo la kamusi fulani. Lemmatizer inaweza kuwa na msaada mkubwa katika kazi hii.

Tunaweza kupima utendaji wa uwezo wa kupata taarifa wa kilemishaji kwa kufanya jaribio lililodhibitiwa: tunakusanya maumbo ya maneno katika seti ya tathmini iliyofafanuliwa kwa mikono kulingana na lemma. Tunazingatia lemmas tu ambazo zinaunganishwa na angalau umbo mbili tofauti la maneno katika seti ya tathmini, kama katika mfano (6).

(6) umba: alituumba aliumba aliwaumba aliyemuumba

Kisha tunaangalia matokeo ya lemmatizer ya MBSMA-s na kwa namna ileile tunakusanya umbo la maneno kulingana na lemma yaliyotabiriwa, kama katika mfano (7).

(7) umba: aliumba aliwaumba aliyemuumba itayumba uliyumba

Tunagundua matatizo matatu katika (7): umbo la neno alituumba ambalo linapaswa kuwa katika orodha hii, halipo, wakati umbo la maneno itayumba na uliyumba linahusishwa kwa makosa na lemma umba. Tunaweza kupima kwa idadi utendaji wa uwezo wa kupata tena wa kilemishaji kwa kuhesabu ushabaha na kumbuko tambuzi:

Ushabaha huhesabu idadi ya umbo sahihi la maneno yaliyopatikana na lemmatizer na kugawanya kwa jumla ya idadi ya lemma zilizopatikana. Katika mfano (7), ushabaha ungekuwa 3/5 au 60%.

Kumbuko tambuzi tena huhesabu idadi ya umbo la maneno yaliyohusishwa kwa usahihi na lemmatizer na lemma husika na kugawanya kwa idadi ya lemmas ambazo zilipaswa kupatikana, yaani idadi ya umbo la maneno katika mfano (6). Kwa utabiri katika mfano (7) lemmatizer inapata alama ya kumbuko tambuzi ya 3/4 au 75%.

Ikiwa tutafanya hesabu hii kwa kila lemma ya seti ya tathmini na kupata wastani wa alama, tunapata ufahamu fulani kuhusu utendaji wa kilemishaji kwa suala la uwezo wa kupatikana (angalia Jedwali 5), na kutambua kwamba MBSMA-s inafanya kazi vizuri zaidi kuliko SALAMA x. Alama ya ushabaha inaonyesha kwamba maumbo tisa ya neno kati ya maumbo kumi yanayotolewa na kilemishaji ni minyambuliko sahihi ya lemma, wakati alama ya kumbuko tambuzi inaonyesha kwamba kilemishaji kwa wastani hushindwa kupata maumbo mawili tu ya neno kati ya maumbo kumi kwa lemma iliyotolewa.

Jedwali 5: Upimaji wa uwezo wa kupatikana kwa kifaa cha kilemishaji

p12-01.png

Kipengele cha mwisho cha kilemishaji kama zana ya CQP kinahusu ugunduzi wa lemma mpya. Hatutaki tu kilemishaji kihusishe maumbo ya maneno na lemma zilizopo, bali pia tunataka kiweze kugundua lemma mpya ambazo bado hazijaelezwa katika kamusi.

Ili kutathmini kilemishaji kutoka mtazamo huu, tunaendesha jaribio lingine lililodhibitiwa, tena kwa kutumia seti ya tathmini iliyofafanuliwa kwa mikono. Tunaorodhesha lemma zote katika seti ya tathmini na kisha kuondoa maumbo yote ya maneno yanayohusiana na lemma hizi katika seti ya mafunzo. Hii inamaanisha kuwa seti ya tathmini inaundwa pekee na umbo la maneno kwa lemma ambazo hakuna ushahidi wa lugha unapatikana katika seti ya mafunzo. Baada ya kufunza upya mfumo kwenye seti mpya ya mafunzo isiyo na faida, tunaweza kukadiria utendaji wa MBSMA-s kama mbinu ya ugunduzi wa lemma, kwa kuhesabu ni ngapi kati ya lemma katika seti ya tathmini bado zimepatikana kwa usahihi.

Jedwali 6 linaonyesha matokeo ya jaribio hili. Tunatoa pia matokeo yaliyokadiriwa kutoka kwenye jaribio linalofanana, kwa kutumia mbinu ya nusu-kusimamiwa ya uwezekano (Lindén 2008). Kumbuka kuwa hii si kulinganisha moja kwa moja — kwa sababu mbinu tofauti za tathmini na seti ya data zilitumika — na kwa hivyo inatumika tu kama mwongozo wa kuelezea alama za MBSMA-s. Alama inaelezea asilimia ya lemma zisizojulikana ambazo zimegunduliwa kwa usahihi. Matokeo kwa MBSMA-s ni ya kutia moyo.

Jedwali 6: Upimaji wa uwezo wa ugunduzi wa kilemishaji

p13-01.png

## 6. Majadiliano na kazi ya siku zijazo

Kulingana na ujuzi wetu, matokeo ya utafiti yaliyotolewa hapo juu yanaelezea jaribio la kwanza la kujenga mchambuzi kamili wa mofolojia kwa lugha ya Kibantu. Inaboresha njia za awali zilizotegemea kanuni kwa muda wa maendeleo na usahihi, pamoja na uwezo wake wa kushughulikia maumbo ya maneno kwa lemma ambazo hazijaonekana awali.

Tumeonyesha jinsi hii inavyoweza kufikiwa kwa juhudi ndogo za mkono, na matokeo ya majaribio yanaonyesha kuwa njia hiyo inalingana vizuri na mbinu iliyobuniwa kwa makini kulingana na sheria, hata wakati inapojifunza kulingana na matokeo yake. Kwa kufafanua tatizo la uchambuzi wa mofolojia unaoongozwa na data katika ngazi ya silabi, badala ya ngazi ya herufi, tulionyesha pia jinsi mbinu zilizobuniwa kwa kawaida kwa kuzingatia usindikaji wa lugha za Kihindi-Kiulaya, zinaweza kubadilishwa ili kufanya kazi kwa lugha za Kibantu pia. Mfumo unaonyesha matokeo yanayovutia kama zana ya kamusi: lemmatizer inatoa matokeo yanayofaa wakati inapochukuliwa kama zana ya ufafanuzi wa korasi na kwa hivyo inaweza kuchukuliwa kuongeza faida kwa CQP. Zaidi ya hayo, lemmatizer inaruhusu ugunduzi wa lemma ambazo hazikuandikwa hapo awali na pia inaweza kutumika kama sehemu ya kiolesura cha kutafuta kamusi.

Bila shaka utendaji wa mfumo huo waweza bado kuboreshwa. Mfumo wa sasa umefundishwa kwenye korasi ya Kiswahili iliyofafanuliwa kwa otomatiki.

Ingawa matokeo ya majaribio yanaonyesha kuwa algoriti ya ujifunzaji wa mashine ina uwezo wa kiasi fulani wa kuchuja kelele katika data, tunaamini kuwa data zoezi safi zaidi zinaweza kuboresha kwa kiasi kikubwa usahihi wa kichanganuzi cha kimofolojia unaotokana.

Wakati wa maendeleo ya kichanganuzi cha kimofolojia, tumefanya baadhi ya urahisishaji muhimu na unaohitajika. Katika muktadha wa kujenga kilemishaji, si tatizo kuuwekea mfumo mipaka ya kutambua tu makundi yote ya viambishi awali na viambishi tamati. Hata hivyo, kichanganuzi halisi cha mofolojia kinapaswa pia kuwa na uwezo wa kugawanya na kuwekea lebo viambishi kimoja kimoja. Kwa lengo hili, ujenzi wa database kubwa ya mofolojia ya Kiswahili utakaribishwa, sawa na CELEX. Tunajiamini kwamba uchambuzi wa kimorfolojia ulioelezewa katika makala hii unaweza kusaidia kwa kiasi kikubwa ujenzi wa data hii kwa kutoa mchakato wa awali wa kiotomatiki wa haraka na sahihi kwa ufafanuzi wa mkono.

## Mfumo wa uonyeshaji na mashukrani

Mfumo wa maonyesho ya mfumo wa MBSMA-s unaweza kupatikana kwenye tovuti ya AfLaT (http://aflat.org/?q=node/241).

Guy De Pauw anafadhiliwa kama mwanachama wa baada ya udaktari wa Taasisi ya Utafiti - Flanders (FWO). Gilles-Maurice de Schryver angependa kuwashukuru Chuo Kikuu cha Ghent kwa kuendelea kuunga mkono safari zake za kwenda Afrika Kusini. Waandishi wote wawili pia wanapenda kumshukuru Naomi Maajabu (http://aflat.org) kwa juhudi zake za kuandika maelezo.

## Maelezo ya mwisho

1. Kwa onyesho la mtandaoni la kifaa cha kuweka alama za Kiswahili, angalia http://aflat.org/?q=node/10

2. Kwa maonyesho ya mtandaoni ya tagger ya Sotho ya Kaskazini, tembelea http://aflat.org/?q=node/177

## Maelezo

* Toleo la awali la makala hii lilitolewa katika Mkutano wa Kimataifa wa Kumi na Tatu wa Chama cha Waandishi wa Kamusi za Kiafrika, ulioandaliwa na Ofisi ya Woordeboek van die Afrikaanse Taal, Stellenbosch, Jamhuri ya Afrika Kusini, 1–3 Julai 2008.

## Marejeo

Anderson, W.A., P.M. Kotzé and A.E. Kotzé. 2007. Application and Testing of Performance Enhancing Morphological Analysis Techniques. Paper presented at the LSSA/SAALA/SAALT Joint Annual Conference, held at the North-West University, Potchefstroom, Republic of South Africa, 4–6 July 2007.

Baayen, R.H., R. Piepenbrock and L. Gulikers. 1995. The Celex Lexical Database (Release2) [CD-ROM]. Philadelphia: University of Pennsylvania, Linguistic Data Consortium.

Bosch, S.E., J. Jones, L. Pretorius and W.A. Anderson. 2006. Resource Development for South African Bantu Languages: Computational Morphological Analysers and Machine-Readable Lexicons.

Roux, J. (Ed.). 2006. Proceedings of the Workshop on Networking the Development of Language Resources for African Languages, LREC 2006: 38-43. Genoa: ELRA.

Christ, O. 1994. A Modular and Flexible Architecture for an Integrated Corpus Query System. Proceedings of COMPLEX'94: 3rd Conference on Computational Lexicography and Text Research: 23-32. Budapest: Hungarian Academy of Sciences, Linguistics Institute.

Creutz, M., K. Lagus, K. Lindén and S. Virpioja. 2005. Morfessor and Hutmegs: Unsupervised Morpheme Segmentation for Highly-Inflecting and Compounding Languages.

Langemets, M. and P. Penjam (Eds.). 2005. Proceedings of the Second Baltic Conference on Human Language Technologies: 107-112. Tallinn: Tallinn University of Technology.

De Pauw, G., G.-M. de Schryver and P.W. Wagacha. 2006. Data-driven Part-of-speech Tagging of Kiswahili.

Sojka, P. et al. (Eds.). 2006. Proceedings of Text, Speech and Dialogue, 9th International Conference: 197-204. Berlin: Springer.

De Pauw, G., T. Laureys, W. Daelemans and H. van Hamme. 2004. A Comparison of Two Different Approaches to Morphological Analysis of Dutch. Proceedings of the Seventh Meeting of the ACL Special Interest Group in Computational Phonology: 62-69. Barcelona: ACL.

De Pauw, G. and P.W. Wagacha. 2007. Bootstrapping Morphological Analysis of Gĩkũyũ Using Unsupervised Maximum Entropy Learning. Proceedings of the Eighth INTERSPEECH Conference, Antwerp, Belgium.

De Pauw, G., P.W. Wagacha and D.A. Abade. 2007. Unsupervised Induction of Dholuo Word Classes using Maximum Entropy Learning.

Getao, K. and E. Omwenga (Eds.). 2007. Proceedings of the 1st International Conference in Computer Science and ICT: 139-143. Nairobi: University of Nairobi.

De Schryver, G.-M. and G. De Pauw. 2007. Dictionary Writing System (DWS) + Corpus Query Package (CQP): The Case of TshwaneLex. Lexikos 17: 226-246.

Elwell, R. 2006. Finite State Methods for Bantu Verb Morphology. Proceedings of the Texas Linguistics Society X, Austin.

Elwell, R. 2008. Using Syllables as Features in Morpheme Tagging in Swahili. Proceedings of the Fifth Midwest Computational Linguistics Colloquium, East Lansing.

Gelbukh, A. (Ed.). 2008. Computational Linguistics and Intelligent Text Processing: 9th International Conference, CICLing 2008 Proceedings. Berlin: Springer.

Goldsmith, J. 2001. Unsupervised Learning of the Morphology of a Natural Language. Compututational Linguistics 27: 153-198.

Google. 2008. Google Search Engine [online]. http://google.com/.

Hillewaert, S., P. Joffe and G.-M. de Schryver. 2008. Kamusi ya Kiswahili — Kiingereza Katika Mtandao/Online Swahili–English Dictionary [online]. http://africanlanguages.com/swahili/.

Hurskainen, A. 1992. A Two-Level Computer Formalism for the Analysis of Bantu Morphology: An Application to Swahili. Nordic Journal of African Studies 1: 87-119.

Hurskainen, A. 1996. Disambiguation of Morphological Analysis in Bantu Languages. Proceedings of the 16th Conference on Computational Linguistics: 568-573. Copenhagen: ACL.

Hurskainen, A. 2004. Swahili Language Manager: A Storehouse for Developing Multiple Computational Applications. Nordic Journal of African Studies 13: 363-397.

Hurskainen, A. 2004a. HCS 2004 — Helsinki Corpus of Swahili. Compilers: Institute for Asian and African Studies (University of Helsinki) and CSC.

Hurskainen, A. and R. Halme. 2001. Mapping Between Disjoining and Conjoining Writing Systems in Bantu Languages: Implementation on Kwanyama. Nordic Journal of African Studies 10: 399-414.

Kamusi Project. 2008. The Internet Living Swahili Dictionary [online]. http://kamusiproject.org/.

Kilgarriff, A. et al. 2008. Sketch Engine [online]. http://sketchengine.co.uk/.

Koskenniemi, K. 1983. Two-level Morphology: A General Computational Model for Word-form Recognition and Production. Helsinki: University of Helsinki, Department of General Linguistics.

Kotzé, P.M. and W.A. Anderson. 2005. A Computational Morphological Analyser for Northern Sotho Deverbative Nouns: Applying Xerox Finite-state Software to Traditional Grammar. South African Journal of African Languages 25: 59-70.

Lindén, K. 2008. A Probabilistic Model for Guessing Base Forms of New Words by Analogy.

Gelbukh, A. (Ed.). 2008: 106-116.

Maphosa, M. 2002. Word Division and Orthography as Some of the Factors Posing Challenges in the Development of the Ndebele Grammatical Parser. Paper presented at the Seventh International Conference of the African Association for Lexicography, organized by the Dictionary Unit of South African English, Rhodes University, Grahamstown, Republic of South Africa, 8–10 July 2002. For an abstact, see the AFRILEX 2002 conference brochure, 23-24.

Masaaki, N. 1999. A Japanese Morphological Analysis Method Using a Statistical Language Model and an N-best Search Algorithm. Transactions of Information Processing Society of Japan 40: 3420-3431.

Muhirwe, J. 2007. Computational Analysis of Kinyarwanda Morphology: The Morphological Alternations.

Kizza, J.M. et al. (Eds.). 2007. Special Topics in Computing and ICT Research: Strengthening the Role of ICT in Development: 78-87. Kampala: Fountain Publishers.

Ngugi, K., W. Okelo-Odongo and P.W. Wagacha. 2005. Swahili Text-to-Speech System. African Journal of Science and Technology 6(1): 80-89.

Oflazer, K. 2008. Statistical Machine Translation into a Morphologically Complex Language.

Gelbukh, A. (Ed.). 2008: 376-388.

Pretorius, L. and S.E. Bosch. 2007. Containing Overgeneration in Zulu Computational Morphology.

Vetulani, Z. (Ed.). 2007. Human Language Technologies as a Challenge for Computer Science and Linguistics, Proceedings of 3rd Language and Technology Conference: 54-58. Poznan: Wydawnictwo Poznańskie Sp. z o.o.

Ridings, D. and W. Mavhu. 2002. Problems and Challenges Encountered when Developing a Morphological Parser for the Shona Language. Paper presented at the Seventh International Conference of the African Association for Lexicography, organized by the Dictionary Unit of South African English, Rhodes University, Grahamstown, Republic of South Africa, 8–10 July 2002. For an abstact, see the AFRILEX 2002 conference brochure, 24-26.

Taljard, E. and S.E. Bosch. 2005. A Comparison of Approaches Towards Word Class Tagging: Disjunctively vs Conjunctively Written Bantu Languages. Proceedings of the Conference on Lesser Used Languages and Computer Linguistics, Bolzano.

Van den Bosch, A. and W. Daelemans. 1999. Memory-based Morphological Analysis. Proceedings of the 37th Annual Meeting of the Association for Computational Linguistics: 285-292. Maryland: ACL.

Van den Bosch, A., E. Marsi and A. Soudi. 2007. Memory-based Morphological Analysis and Partof-speech Tagging of Arabic.

Soudi, A. et al. (Eds.). 2007. Arabic Computational Morphology: Knowledge-based and Empirical Methods: 203-219. Berlin: Springer.
