> Machine translation (sw) of "A human-in-the-loop pipeline for cleaning the South African MultilingualLearner Corpus of Academic Texts (SAMuLCAT) with XML tagging" by Bronwyn J. Bowles-King, https://upjournals.up.ac.za/index.php/dhasa/article/view/7677, licensed Creative Commons Attribution-ShareAlike 4.0 International (https://creativecommons.org/licenses/by-sa/4.0/). Translation by Ernst van Gassen (Arktos AI Lab), made with open models (fix-qwen3.6-27b, glossary, madlad-7b, qwen3.6-27b); checked against the original by automated review, and sentences with errors were replaced by another open-model translation; not reviewed by a human; changes were made.

## Mfumo unaohusisha binadamu wa kusafisha Korasi ya Wanafunzi wa Lugha Nyingi ya Afrika Kusini ya Maandishi ya Kiakademia (SAMuLCAT) kwa kutumia lebo za XML

Bronwyn J. Bowles-King

**Taasisi**  
Bronwyn J. Bowles-King  
South African Centre for Digital Language Resources (SADiLaR)  
North-West University (NWU)  
South Africa  


## Muhtasari

Uchambuzi wa kijarabati wa kazi za wanafunzi unahitaji data safi na yenye muundo ili ishughulikiwe na binadamu na mashine, lakini mawasilisho ghafi ya kidijitali yanaweza kuwa na hitilafu za usimbaji wa herufi zisizotarajiwa, kutolingana kwa uumbizaji, na maandishi ya kiolezo yanayojirudia. Makala hii inafafanua mbinu na matokeo ya mazoezi ya usafishaji wa data kwa korasi ya maandishi ya wanafunzi wa Afrika Kusini. Semi za kawaida (regular expressions) za Python, heuristiki za msingi wa sheria, na logi za ukaguzi zilitumika kutofautisha maandishi ya wanafunzi na kurekebisha uharibifu wa herufi. Hatua ya kiotomatiki ilifikia usahihi wa zaidi ya 80% katika uwekaji lebo za XML, ambapo uhariri wa baadaye ulitatua visa vya pembeni. Urekebishaji wa usimbaji unahesabika kuwa 1.03% ya herufi katika korasi, na data za ziada zilizoondolewa zinafika hadi 13% ya maandishi ya asili.

## 1 Utangulizi

SAMuLCAT (South African Multilingual Learner Corpus of Academic Texts) ilianzishwa na Carstens na Eiselen (2019) kama msingi wa ushahidi kwa ajili ya kupanga na kuendeleza lugha katika elimu ya juu. Korasi hiyo ilibuniwa kwa ajili ya utafiti wa utendaji wa kusoma na kuandika kiakademia miongoni mwa wanafunzi kutoka asili/mandhari mbalimbali za kilugha. SAMuLCAT ni hazina ya viwango vikubwa ya kazi za chuo kikuu, ikiwa ni pamoja na insha na kazi za uandishi za kujenga ujuzi, kama ushahidi wa maendeleo ya uandishi wa kitaaluma na mifumo ya makosa. Seti ya data ya SAMuLCAT ya sasa inajumuisha kazi 395 za Afrikaans (maneno 158 257 kwa jumla) na kazi 852 za Kiingereza (maneno 457 410 kwa jumla) zilizoundwa na wanafunzi katika 2018 na 2019.

Hata hivyo, faili za asili za kidijitali zilizotolewa na wanafunzi zinahitaji kusafishwa kabla uchimbaji wa korasi wenye maana kufanyika. Makala hii inafafanua kwa ufupi mkabala wa usafishaji wa data, mbinu, zana na matokeo hadi sasa katika kuandaa maandishi kwa uchambuzi wa hali ya juu.

## 2 Mbinu

Mbinu ya usafishaji wa data inajumuisha kurekebisha matatizo ya usimbaji wa herufi, kujenga upya rekodi zilizogawanyika za wanafunzi, na kutenganisha maandishi ya asili ya wanafunzi kutoka kwa data ya taasisi (k.m., maswali ya kazi na maelekezo/vichocheo vya kazi, tarehe za kuwasilisha, nambari za kozi, na matamko ya kutoiga (wizi wa maandishi)), orodha za yaliyomo, hesabu za maneno, na orodha za marejeo.

Kazi za Python, semi za kawaida (regexes), na Extensible Markup Language (XML) zilitumika pamoja kuwekea lebo vipande vya maandishi kwa aya au maandishi ya mstari mmoja. Badala ya kutumia mantiki ya if-else au boolean, kwa mfano, mashine ya hali ilisimamia utambuzi na vitendakazi vya kuweka lebo, ikiwa na sharti la kutazama mbele ili kuangalia maandishi yatakayofuata kabla ya kuweka lebo (Hulden et al., 2024; Käppel et al., 2021). Mchakato ulikuwa na ufanisi zaidi wakati lebo ziliwekwa kiotomatiki kwa makundi ya kazi yaliyopangwa kwa lugha, muundo, na mada, ikifuatiwa na marekebisho ya mkono kama inavyohitajika.

Mfumo wa jumla wa XML uliotumika umetolewa hapa chini, ingawa si kila lebo ilihitajika kwa kila kundi la kazi:

Preamble (<div type='preamble'>) na postamble (<div type='postamble'>): Kwa ujumla mistari mmoja mmoja ya kazi au metadata ya kuwasilisha kabla au baada ya maandishi kuu, kama vile tarehe, nambari za kozi na majina ya wanafunzi, au viambatisho.

Vichwa vya orodha ya maudhui (<div type='toc'><head>) na ingizo moja moja (<div type='toc'><item>).

Vichwa vya maandishi (<div type='essay'><head>): Inalenga vichwa vya maandishi vilivyochaguliwa au vilivyohitajika na mwanafunzi (k.m., "Utangulizi", "Inleiding", "Hitimisho", "Slot").

Paragraphs (<div type='essay'><p>): Main assignment text.

Word count (<div type='essay'><word count>): Various ways students included word counts (e.g., "Words 255", "Aantal woorde: 971").

Kichwa cha orodha ya marejeo (<div type='bibliography'><head>) na chanzo kimoja kimoja (<div type='bibliography'><bibl>).

Declaration (<div type='declaration'><p>): Standardised institutional boilerplate invariably beginning with "Declaration".

Vingi kati ya vipande na sehemu hizi za maandishi vingeweza kutambuliwa kulingana na maneno ya kuanzisha yaliyoonekana wazi (k.m., "References", "Bronnelys", majina ya miezi inayoashiria tarehe, majina ya kozi). Mistari ya utangulizi ya neno moja hadi tatu ambayo haikuwa na maneno ya kuanzisha mara nyingi ilionyesha majina ya wanafunzi. Kwa ajili ya udhibiti wa ubora, vipande vya maandishi vilivyowekwa lebo katika kundi la kazi vilikusanywa katika lahajedwali. Hii iliruhusu mweka lebo wa binadamu kupanga, kutathmini na kurekebisha lebo kwa kasi ya kutosha wakati wa kuchunguza hitilafu za usimbaji wa maandishi na kutambua hali zisizo za kawaida.

Vighairi kwa ujumla vilikuwa vikihusiana na muundo usio wa kawaida, kama vile kichwa cha mada chenye urefu na alama ya uakifishaji ya mwisho, muundo wa tarehe usio wa kawaida, au maandishi yasiyokamilika. Mara tu lahajedwali ya ukaguzi iliporekebishwa, data ya jedwali ilijengwa upya kuwa hati za XML na maandishi matupu (plain text) kwa matumizi ya utafiti wa siku zijazo. Vichwa vya habari na vifungu vilivyoandikwa na wanafunzi vilichukuliwa kwa ajili ya kuorodhesha makosa na uchambuzi zaidi.

Herufi zilizosimbwa vibaya wakati mwingine huitwa mojibake. Mojibake iligunduliwa kwenye faili za korasi zilizopokelewa kwa ajili ya usindikaji na hatimaye ilifuatiliwa hadi kwenye faili asilia ya XML iliyounganishwa yenye korasi kamili. Haijulikani jinsi makosa hayo yalivyotokea, lakini yanaweza kutokana na uchotaji wa data usio kamili na uhamishaji wa faili kati ya programu na mifumo ya uendeshaji (Linux, Windows na Mac). Kufungua faili zilizopokelewa kwa mipangilio tofauti ya usimbaji hakukurekebisha tatizo. Makosa yalikuwa wazi zaidi kwa alama za kunukuu, mistari na diakritiki za Afrikaans. Alama za kunukuu zilizopindwa au za kitipografia na vistari zinaweza kuvunjika kuwa mojibake ya herufi nyingi zinaposimbuliwa, kama vile âCœ na âC kwa alama za kunukuu mbili za kufungua na kufunga. Apostrofi huonekana kama âC™, na vistari vifupi na virefu wakati mwingine huonekana kama âC" na âC".

Kibainishi kisicho dhahiri cha Afrikaans ('n) kinaweza kuwakilishwa kama ishara moja, lakini hii mara kwa mara husimbuliwa kuwa hitilafu ya alama mchanganyiko (Å‰) katika mazingira ya Windows-1252. Kiwango cha usimbaji cha Apple, MacRoman, pia kinaweza kuzalisha hitilafu za mchanganyiko (Õn) kwa herufi hii na kwa vistari vifupi (Ì·n) katika faili za maandishi ya kawaida.

Ili kuashiria matamshi na mofolojia, Afrikaans inategemea circumflex (^), kama vile katika "tersiêr", na trema (¨), kama vile katika "strategieë". Uharibifu wa byte unaweza kubadilisha herufi kama ê na ë kuwa Ãª na Ã¯, mtawalia. Hata hivyo, mojibake inaweza kusawazishwa kwa urahisi kwa kutumia regexes, kamusi ya ulinganisho kwa mfuatano wa herufi nyingi, au vifurushi kama vile ftfy (Speer, 2019).

## 3 Matokeo

Lengo lililowekwa kwa uwekaji lebo wa XML wa korasi kwa kifungu au maandishi ya mstari mmoja lilikuwa na usahihi wa angalau 80% kwa ujumla, pamoja na marekebisho ya mkono hadi 20%. Usahihi hapa unarejelea asilimia ya lebo zilizotumika kwa otomatiki ambazo hazihitaji kurekebishwa ikilinganishwa na zile ambazo zilihitaji marekebisho ya mkono.

Kwa ajili ya kazi za Afrikaans, lebo 5 950 ziliwekwa kwa vipande vya maandishi na 1 169 zilipaswa kurekebishwa kwa mikono, ikitoa usahihi wa 80.35%. Kwa ajili ya kazi za Kiingereza, lebo 13 748 ziliwekwa na 1 706 zilisahihishwa, na usahihi wa asilimia 87.59. Kwa hiyo, kwa korasi iliyounganishwa, usahihi ulikuwa 85.4%. Usahihi ulikuwa chini ya lengo wakati mwingine kwa makundi makubwa ya kazi yenye maudhui marefu na yanayobadilika zaidi. Hata hivyo, usahihi mara nyingi ulikuwa juu kwa kazi fupi, vikundi vidogo chini ya kazi 20, na wale wenye muundo thabiti zaidi. Mabadiliko zaidi kwenye vitendakazi ili kuongeza usahihi juu ya hili wakati mwingine yalisababisha faida inayopungua na hatimaye utendaji duni (Banko na Brill, 2001; Gorman na Bedrick, 2019).

Takriban asilimia 13 ya jumla ya idadi ya maneno iliondolewa baada ya kuashiriwa na kuthibitishwa kuwa ni utangulizi, maagizo ya kazi, orodha za yaliyomo, idadi ya maneno, matamko ya kutoiga, marejeleo, na kadhalika, na kuacha sehemu kubwa kama vichwa vya habari na vipande vilivyoandikwa na wanafunzi. Matatizo ya usimbaji (wa herufi) yalichukua asilimia 1.03 ya korasi kwa hesabu ya herufi.

## 4 Hitimisho

Kwa muhtasari, heuristiki za kusafisha maandishi kulingana na kanuni, usawazishaji wa usimbaji wa herufi, kumbukumbu za ukaguzi katika majedwali, na viwango vya XML vilitumika kuandaa data za SAMuLCAT kwa ajili ya utafiti wa baadaye kama dirisha la kijarabati katika maendeleo ya uwezo wa kusoma na kuandika kitaaluma katika vyuo vikuu vya Afrika Kusini. Mfumo ulifikia usahihi wa jumla wa ufafanuzi wa kiotomatiki wa 85.4% kwa korasi nzima, kufikia lengo la chini la 80%, ingawa utendaji kwa kazi za Afrikaans ulikuwa chini kidogo kuliko kwa Kiingereza. Kama ilivyo kwa miradi mingine ya sayansi za kidijitali za ubinadamu inayoshughulikia data ya ulimwengu halisi, mazoezi ya usafishaji wa data ya SAMuLCAT yanaonyesha kuwa uingiliaji wa moja kwa moja wa binadamu ni lazima. Ukaguzi wa mikono hauelekei kuondoka kabisa kwa sababu korasi lazima iwe inafaa kwa mwingiliano zaidi wa binadamu (Fort, 2016; Monarch, 2021).

Ili kuongeza usahihi, kufunza modeli ya ujifunzaji wa mashine au kuunganisha modeli kubwa ya lugha (LLM) katika mchakato kunaweza kuwa na ufanisi, lakini hii bado haijafanywa kwa sababu ya vikwazo vya kompyuta. Baada ya usafishaji wa data, maandishi yataendelea na alama za aina za maneno na makosa, na zana mbalimbali za uchakataji wa lugha asilia (NLP) zinaweza kutumika ili kupata uelewa wa korasi. Fursa za kushirikiana na korasi na kuchunguza matokeo moja kwa moja zitabaki kuwa na thamani katika mchakato huu wote, pamoja na kutafuta njia mpya za kusafisha maandishi ya wanafunzi kwa ufanisi zaidi.

## Maelezo

1 Angalia Desmet et al. (2005), Ebeling na Heuboeck (2008), na Fitch et al. (2008) juu ya matumizi ya XML kwa ajili ya maandiko ya kitaaluma.

2 Angalia pia Erickson (2021) na Wartena (2025) kwa zaidi juu ya kushughulikia makosa ya usimbaji.

## Marejeo

Banko, Michele, and Eric Brill. 2001. Scaling to Very Very Large Corpora for Natural Language Disambiguation. In Proceedings of the 39th Annual Meeting of the Association for Computational Linguistics, pages 26–33.

Carstens, Adelia, and Roald Eiselen. 2019. Designing a South African Multilingual Learner Corpus of Academic Texts (SAMuLCAT). Language Matters, 50(1):64–83.

Desmet, Christy, Ron Balthazor, Robert Cummings, Nelson Hilton, Angela Mitchell, and Alexis Hart. 2005. <emma>: Re-forming Composition with XML. Literary and Linguistic Computing, 20(S):25–46.

Ebeling, Signe Oksefjell, and Alois Heuboeck. 2008. Encoding document information in a corpus of student writing: the British Academic Written English corpus. Corpora, 2(2):241–256.

Erickson, Seth. 2021. Plain text & character encoding: A primer for data curators. Journal of eScience Librarianship, 10(3):e1211.

Fitch, Dale, Tashira Gibbs, Melissa Peet, Beth Glover Reed, and Richard Tolman. 2008. XML and ePortfolios. Journal of Educational Technology Systems, 36(3):319–333.

Fort, Karën. 2016. Collaborative Annotation for Reliable Natural Language Processing: Technical and Sociological Aspects. Wiley-ISTE, London.

Gorman, Kyle, and Steven Bedrick. 2019. We Need to Talk about Standard Splits. In Proceedings of the 57th Annual Meeting of the Association for Computational Linguistics, pages 2776–2786.

Hulden, Mans, Michael Ginn, Miikka Silfverberg, and Michael Hammond. 2024. PyFoma: A Python finite-state compiler module. In Proceedings of the 62nd Annual Meeting of the Association for Computational Linguistics (Volume 3: System Demonstrations), pages 258–265.

Käppel, Martin, Lars Ackermann, Stefan Schönig, and Stefan Jablonski. 2021. Language-independent lookahead for checking multi-perspective declarative process models. Software and Systems Modeling, 20(1):1379–1401.

Monarch, Robert. 2021. Human-in-the-Loop Machine Learning: Active learning and annotation with human and machine collaboration. Manning Publications, Shelter Island, NY.

Speer, Robyn. 2019. ftfy: fixes text for you. Journal of Open Source Software, 4(39):1402.

Wartena, Christian. 2025. Character encoding and its importance for text resources. In Harmonizing Language Data, pages 17–34. De Gruyter, Berlin.
