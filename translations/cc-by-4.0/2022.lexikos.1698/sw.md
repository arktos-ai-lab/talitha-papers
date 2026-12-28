> Machine translation (sw) of "Applied Corpus Linguistics for Lexicography: Sepedi Negation as a Case in Point" by Gertrud Faaß, https://lexikos.journals.ac.za/pub/article/view/1698, licensed Creative Commons Attribution 4.0 International (https://creativecommons.org/licenses/by/4.0/). Translation by Ernst van Gassen (Arktos AI Lab), made with open models (fix-qwen3.6-27b, glossary, madlad-7b, opus-mt, qwen3.6-27b); checked against the original by automated review, and sentences with errors were replaced by another open-model translation; not reviewed by a human; changes were made.

## Isimu ya Korasi Inayotumika kwa Ajili ya Uandishi wa Kamusi: Ukanushi katika Kisepedi kama Mfano

Gertrud Faaß

**Taasisi**  
Gertrud Faaß, Department of Information Science and Natural Language  
Processing, University of Hildesheim, Germany  
()

## Muhtasari

Hadi sasa, ukanushi wa Sepedi umetazamwa zaidi kutoka kwa mtazamo wa ushughulikiaji wa kileksikografia. Makala za kinadharia kuhusu Sepedi zimetumika kwa kusudi hili, zikiweka lengo la maelezo mazuri ya ukanushi huu katika kamusi (ya karatasi). Makala hii inatoka kwa mtazamo tofauti: badala ya kazi za kinadharia, mbinu za isimu ya korasi zinatumika: (1) korasi ya Sepedi inachunguzwa kulingana na maelezo yaliyopo ya matukio ya kitenzi husika, ikichunguza maumbo yake yaliyokanushwa kutoka kwa mtazamo elekezi tu; (2) mkakati unaoongozwa na korasi unatumika, ukitafuta tu mfululizo wa chembe za ukanushi (au mofimu) ili kuorodhesha miundo inayoonekana, bila kuzingatia vitenzi vinavyotokea ndani yake, isipokuwa miisho yake. Mbinu katika (2) inakusudiwa tu kuonyesha njia inayowezekana ya kupanua nadharia zilizopo juu ya ukanushi unaotokea. Tungependa pia kujaribu kusaidia waandishi wa kamusi kuweka mpangilio wa vidahizo unaotegemea marudio wa maumbo ya ukanushi yanayowezekana katika kamusi zao kwa kuwaonyesha idadi ya matukio ya kila umbo. Hata hivyo, kama kazi zote za isimu ya korasi, lazima tuangalie ushahidi wa korasi si kama wa kuwakilisha, bali kama mienendo ya matumizi ya lugha ambayo inaweza kutambuliwa na kuelezewa. Hii ni hasa kweli kwa Sepedi, ambapo korasi chache na ndogo tu zinapatikana. Makala hii pia inaelezea rasilimali na zana zilizotumika kuunda korasi inayohitajika na pia jinsi ilivyowekewa alama kwa aina za maneno na lemma. Kuchunguza ubora wa vitambuzi vya aina za maneno vya Sepedi vinavyopatikana kuhusu vitenzi, mofimu za ukanushi na kiambishi cha upatanisho cha kiima kunaweza kuwa matokeo ya ziada yenye manufaa.

## Maneno Muhimu

KAMUSI ZA LUGHA ZA AFRIKA, ISIMU YA KORASI, UKANUSHI, SEPEDI, KISOTHO CHA KASKAZINI, LEKSIKOGRAFIA, UALAMISHAJI WA AINA ZA MANENO, UCHAKATAJI WA MAULIZI YA KORASI

Zusammenfassung: Eine korpuslinguistische Untersuchung der SepediNegation für die Lexikographie. Bisher wurden Sepedi Negationen eher aus der Sicht der lexikographischen Behandlung betrachtet. Hierfür wurden theoretische Werke über Sepedi verwendet, wobei als Zielsetzung eine saubere Beschreibung dieser Negationen in einem (Papier-)Wörterbuch gesetzt wurde. Dieser Beitrag ist aus einer anderen Perspektive: statt theoretischer Werke werden korpuslinguistische Methoden eingesetzt: (1) ein Sepedi Korpus wird auf Basis bestehender Beschreibungen zu den Vorkommen eines einschlägigen Verbs untersucht und dabei seine negierten Formen aus rein präskriptiver Sicht betrachtet; (2) wird eine "corpus-driven"-Strategie eingesetzt, bei dem nur nach Sequenzen von Negationspartikeln (oder Morphemen) gesucht wird, um vorkommende Konstruktionen auflisten zu können, ohne dabei die dabei vorkommenden Verben -

Lexikos 32(2) — Huldeblyk aan / Tribute to D.J. Prinsloo: 2022: 82-104 abgesehen von ihrer Endung — zu berücksichtigen. Der Ansatz in (2) soll dabei nur eine mögliche Methodik aufzeigen, um bestehende Theorien über vorkommende Negationen erweitern zu können. Wir möchten auch versuchen, Lexikographen darin zu unterstützen, eine frequenzbasierte Reihenfolge der Einträge möglicher Negationsformen in ihren Wörterbüchern aufzustellen, in dem wir ihnen die Anzahl der jeweiligen Okkurrenzen aufzeigen. Wie bei allen korpuslinguistischen Arbeiten müssen wir jedoch Korpusevidenz nicht als repräsentativ ansehen, sondern als Tendenzen des Sprachgebrauchs, die festgestellt und beschrieben werden können. Dies gilt insbesondere für Sepedi, für das nur wenige und kleine Korpora existieren. Dieser Beitrag beschreibt außerdem die Ressourcen und Werkzeuge, die verwendet wurden, um das nötige Korpus zu erstellen und auch, wie dieses mit Wortart und Grundformen der Wörter angereichert wurde. Ein Nebenergebnis ist dabei die Untersuchung der Qualität von verfügbaren Taggern bzgl. Verben, Negationsmorphemen und Kongruenzpartikel Stichwörter: WÖRTERBÜCHER AFRIKANISCHER SPRACHEN, KORPUSLINGUISTIK, NEGATIONEN, SEPEDI, NORD-SOTHO, LEXIKOGRAPHIE, TAGGING, BEARBEITUNG VON KORPUSANFRAGEN

## 1. Utangulizi

Ukanushi ni suala muhimu katika maelezo ya lugha kwa sababu ya maumbo mengi ambayo inaweza kuchukua. Jitihada zimefanywa kuainisha ukanushi pamoja na nyanja za jadi za isimu kama vile mofolojia (kiwango cha neno) na sintaksi (kiwango cha kirai). Dahl (1979: 81), kwa mfano, awali hutofautisha ukanushi wa kimofolojia na ukanushi wa kisintaksia, akielezea ukanushi wa kisintaksia kama kutumia "chembe rahisi na chembe maradufu, vitenzi visaidizi vya ukanushi na chembe + vitenzi visaidizi bandia" wakati yeye anaona ukanushi kwa kiwango cha kimofolojia kama sehemu ya unyambuaji. Hata hivyo baadaye anaongeza (ibid: 83) kwamba "katika kesi nyingi" hakuna maelezo ya wazi yanayowezekana na kwamba tofauti inaweza kufanywa tu kati ya mofimu za ukanushi kama viambishi (mofimu zilizofungwa) au kama chembe (mofimu huru).

Mchango huu unachunguza ukanushi katika lugha ya Kisotho cha Kaskazini (kitambulisho cha ISO: NSO), pia inayoitwa Sepedi. Kazi hii inategemea Prinsloo (2020), ambaye anaelezea "ushughulikiaji wa kileksikografia wa ukanushi wa Sepedi" kutoka kwa mtazamo wa uandishi wa kamusi. Katika makala yake, anaorodhesha aina kadhaa ambazo ukanushi huchukua, kwa kutumia kazi ya nadharia ya Kisepedi kama msingi wa maarifa kwa lengo la kuelezea kwa usahihi ukanushi wa Kisepedi katika kamusi ya karatasi. Hapa, tutajaribu kuchunguza data ya korasi kwa njia ya nusu-otomatiki, kwa kutumia zana za Uchakataji wa Lugha Asilia (NLP) zinazopatikana tayari katika mchakato huo.

Kuna njia mbili za kuchunguza korasi: zinazotegemea korasi na zinazoongozwa na korasi (Tognini-Bonelli 2001). Njia ya kwanza huanza na dhana za kinadharia kuhusu lugha na huchunguza ikiwa hizi ni kweli, wakati ya pili inachunguza matukio ambayo yana umuhimu kutoka kwa mtazamo wa kiasi (k.mf. mfuatano wa maneno yanayoonekana mara nyingi) ili kupata ufahamu mpya kuhusu matumizi ya lugha. Katika makala hii, tunaanza na njia inayotegemea korasi kwa kuuliza korasi ya miundo ya vitenzi vilivyokanushwa iliyobainishwa mapema. Kwa kushangaza, tunakutana pia na miundo mipya ambayo haijabainishwa katika fasihi.

Usindikaji wa NLP mara nyingi huanza na vipashio msingi vinavyolingana na vitengo vya lugha. Kwa kuwa zana nyingi za NLP ziliendelezwa awali kwa lugha za Ulaya, mara nyingi inachukuliwa kwamba kipashio msingi kimoja ama ni alama (kama alama ya uakifishaji) ama ni sawa na neno moja (ambayo inamaanisha: mofimu huru). Hata hivyo, kwa lugha asilia za Afrika Kusini, dhana hii mara nyingi si kweli. Kwa mfano, Sepedi hutumia mfumo wa uandishi wa kutenganisha, yaani mofimu zinazoshikamana mara nyingi huandikwa tofauti na mofimu ambayo zinategemea, kwa hivyo kiambishi cha ukanushi (mofimu zinazoshikamana) na chembechembe za ukanushi (mofimu huru) haziwezi kutofautishwa wakati wa kutengeneza vipashio msingi. Kwa hiyo, zana huzichukulia zote mbili kama chembe.

Njia yetu ni kufanya kazi na lugha inayotumika, hivyo ni lazima kukusanya korasi yenye sentensi nyingi zinazopatikana bure iwezekanavyo. Kabla ya korasi hii kuchunguzwa kwa ufanisi, hata hivyo, vipashio msingi vyake vinapaswa kupewa ufafanuzi wa aina zao za maneno (POS), ili maswali yaweze kufanywa kwenye kiwango hicho (k.m. kutafuta vitenzi vyote). Ufafanuzi wa lemma (kwa maana ya umbo la msingi la kila neno) pia unaweza kuwa na faida, hasa kwa lugha zenye mofolojia tajiri.

Kwa ajili ya ukusanyaji wa sentensi, tunatumia data inayopatikana kutoka Kituo cha Afrika Kusini cha Rasilimali za Lugha za Kidijitali (SADiLaR 1) na korasi za Sepedi zilizokusanywa na mashine ya ukusanyaji wa wavuti ya CURL iliyo chini ya Chuo Kikuu cha Leipzig (Goldhahn et al. 2016). Kwa ajili ya ufafanuzi wa korasi, zana za NLP zilizotolewa na SADiLaR na faili ya vigezo vya uwekaji lebo vya Sepedi (Faaß et al. 2009), iliyotengenezwa kwa ajili ya TreeTagger (Schmid 1994; Schmid 1995) zinatumika. Korasi imesimbwa ndani ya mfumo wa IMS Open Corpus Query Workbench (OCWB) unaopatikana bure (Evert na Hardie 2011), na maswali husika ya korasi hiyo yameandikwa kama makro kwa madhumuni mawili ya nyaraka bora na uwezo wa kurudiwa.

## 2. Malengo

Isimu ya korasi si sayansi tu yenye haki yake mwenyewe; pia inaweza kuonekana na maeneo mengine ya utafiti kama njia inayofaa ambayo inaweza kutumika kwa utafiti wao wa kimajaribio. Katika leksikografia, kutumia data ya korasi ni muhimu (angalia kwa mfano Faaß 2018).

Katika isimu ya korasi, lugha inayotumika inahitaji kuelezewa na rasilimali zinazotumika zinapaswa kuwa na maneno ya wasemaji wengi iwezekanavyo, ili angalau kupata uelewa wa jinsi matukio fulani ya isimu huonekana katika lugha hai. Masafa ya matukio yaliyopatikana katika korasi husaidia katika kuamua matukio gani ya isimu na/au umbo la neno linapaswa kujumuishwa katika kamusi kwa sababu mtumiaji wa kamusi — mara nyingi mwanafunzi wa lugha — anapaswa kupata angalau umbo la neno lenye masafa makubwa zaidi.

Kuhusu Sepedi, mara nyingi kuna njia kadhaa za kukanusha kitenzi, kwa hiyo lengo la kwanza la mchango huu ni kutafuta mbinu za ukanushi zinazotumika mara nyingi zaidi kwa kitenzi kilichochaguliwa 2 kama kesi ya mfano kwa lengo la kuzionyesha katika mpangilio sahihi katika ingizo la kamusi. Pili, Prinsloo (2020) anaelezea masafa ya matukio ya mofimu moja moja za ukanushi; makala hii itaongeza mfululizo wa mofimu (au chembechembe) zinazoonekana katika korasi hivyo kupanua suala hili hadi maelezo ya kimofolojia na kisintaksia ya mikakati ya ukanushi inayotumika. Ingawa Prinsloo (ibid.) pia anatoa sura kwa vitenzi vishirikishi, mchango huu unalenga katika vitenzi kamili.

## 3. Rasilimali na matumizi yake

Kuanzia kukusanya korasi ya sentensi za Sepedi, tunaendelea na kutenganisha vipashio msingi vya maandishi na kutambua mipaka ya sentensi. Baadaye, vipashio msingi vinapewa lebo (kufafanuliwa) kwa POS kwa kutumia vialamishi viwili vinavyopatikana bure. Kisha, kilemishaji cha Sepedi hutumika kuongeza lemma kama lebo za ziada kwa vipashio msingi. Korasi inayotokea huandikwa katika IMS Open CorpusWorkBench (OCWB, toleo 3.4.32) ili kurahisisha uchunguzi wake. Hatimaye, korasi inaulizwa kwa msaada wa makro zilizoundwa ili kuhakikisha uwezekano wa kurudia matokeo.

## 3.1 Korasi ya SEPEDI2021

Kazi ya kwanza wakati wa kukusanya korasi ni kutafuta matamshi mengi iwezekanavyo ya lugha hiyo. Mara nyingi, rasilimali hizi hupatikana kutoka kwa hazina za data. Kituo cha uchunguzi wa lugha cha mtandaoni kinachoshikiliwa na Miundombinu ya Teknolojia na Rasilimali za Lugha za Pamoja, CLARIN 3, kinaonyesha kuwa kuna data zinazopatikana kutoka kwa SADiLaR 4 na kutoka Chuo Kikuu cha Leipzig. Zaidi ya hayo, Leipzig inatoa CURL (Goldhahn et al. 2016), zana ya mtandaoni ya kukusanya data kutoka wavuti ambayo URL za kurasa za wavuti zenye maandishi ya Sepedi zinaweza kuingizwa. Baada ya kukusanya na kuchakata awali kwa njia ya otomatiki kabisa kumalizika, korasi inayotokana na mchakato huo hupatikana kwa ajili ya kupakuliwa. CURL tayari ilichakatwa mwaka 2017 ikitoa korasi ndogo ya Sepedi, na tena, na URL mpya zilizokusanywa na mwandishi wa mchango huu mwaka 2021.

Tumejenga korasi yetu kwa kutumia rasilimali zinazopatikana hizi: Korasi ya maandishi ya Sepedi ya SADiLaR inafanya sehemu kubwa ya korasi yetu (Eiselen na Puttkammer 2014). Katika korasi ya Hotuba ya Sepedi (De Vries et al. 2014), tunabadilisha alama ya mpaka <orth> kuwa <s>, yaani kuhesabu matamshi kama sentensi sawa na sehemu nyingine za korasi yetu. Kwa kuongeza korasi mbili za CURL, tunakusanya korasi ya sentensi 154,204 (vipashio msingi milioni 2.7), kama ilivyoonyeshwa kwenye Jedwali 1.

p05-01.png

Jedwali 1: Sehemu za korasi ya SEPEDI2021

Hata hivyo, unapotumia data za maandishi kutoka vyanzo tofauti, ni lazima kutarajia sentensi zinazojirudia. Kwa hiyo, tunapanga sentensi zote kwa upekee kabla ya usindikaji zaidi. Pia tunafuta kwa mkono sentensi ambazo zimekusanywa ingawa zina maneno kadhaa kutoka lugha nyingine. Korasi ya SEPEDI-2021 inayotokana na hii ina sentensi 69,439 za kipekee (sentensi zinazokaribia kufanana hazikufutwa). Mwishowe, tunaendesha kigawanyaji cha vipashio msingi cha ndani (matokeo yake ni muundo wa kipashio msingi kimoja kwa kila mstari) ambacho kinaongeza idadi ya mipaka ya sentensi (mistari mingine yenye "sentensi" za korasi za maandishi yaliyotolewa ilikuwa na sentensi kadhaa). Pia tunabadilisha matukio yote ya nukta zaidi ya tatu kuwa "…" (yaani kipashio msingi kimoja). Kwa kuhesabu matokeo, tunagundua kuwa korasi yetu ya mwisho ya SEPEDI2021 kwa jumla ina vipashio msingi 2,327,390 katika sentensi 81,274.

## 3.2 Kuweka alama za korasi kwa aina za maneno (POS)

Kwa bahati mbaya, faili ya vigezo vya kiwekaji lebo cha POS (Taljard et al. 2008, na Faaß et al. 2009) iliyotengenezwa mwaka 2009 kwa ajili ya rft-tagger (Schmid na Laws 2008) inaweza kutumika tu kwenye mashine za 32-bit ambazo zimebadilishwa katika muongo uliopita na mashine za 64-bit. Kwa kutumia faili hiyo ya parameta, RFT-Tagger ilifikia ushabaha wa asilimia 94.16 (Faaß et al. 2009). Data ya mafunzo haipatikani tena, kwa hivyo tunapaswa kutumia faili mbadala na bado inayoweza kutumika ya vigezo vya TreeTagger inayofikia ushabaha wa 92.46% (ibid.), kwa kutumia lebo "tpos". Kiwekaji lebo cha SADiLaR (NCHLT) cha Eiselen na Puttkammer (2014) kinadai ushabaha wa uwekaji lebo wa 96%, kwa hivyo tunaongeza pia ufafanuzi wake kwenye korasi kama "npos" 7.

## 3.3 Ulemishaji wa korasi

Eiselen na Puttkammer (2014) pia hutoa NCHLT kilemishaji 8, zana inayozalisha fomu za msingi kwa fomu za neno zilizobadilishwa. Hata hivyo, kutumia zana hii ni tofauti na zile zinazofanana: badala ya kutumia moja kwa moja kwenye maandishi yanayoendelea, mtu lazima atoe kwa zana orodha ya maneno ya herufi ndogo yenye maneno ya korasi (ili kuokoa muda wa utekelezaji, orodha inapaswa kupangwa kwa upekee kabla). Njia hii ya usindikaji si ya kawaida — ulemishaji kama vile uwekaji lebo kwa kawaida ni mchakato wa kuangalia maneno katika muktadha wao (kuona kwamba maneno mengi ni ya maana mbili na hivyo yanaweza kuwa na lemma kadhaa za kuchagua). Ili kufafanua lemma ambazo zilitambuliwa katika korasi, ni lazima kuandika zana kwa kutumia matokeo ya kilemishaji kama orodha ya vitu. Tukikagua matokeo ya kilemishaji, tunaona kwamba maneno mengi yaliyonyambuliwa (hasa vitenzi) ya orodha ya maneno ya korasi hayakulemishwa bali yalikaa katika umbo lao la asili. Inaonekana kwamba popote ambapo lemma haijulikani, kifaa hicho kinatumia neno hilo lenyewe. Kabla ya kuongeza maumbo haya ya maneno, tunabadilisha herufi zote kuwa herufi ndogo ili angalau kuwa na ingizo katika uga wa lemma na kurahisisha uundaji wa maulizi katika hatua ya baadaye.

## 3.4 Muhtasari wa Ufafanuzi wa Korasi/Usimbaji

Korasi iliyotokea, tayari kusimbwa kwa kutumia IMS Open CorpusWorkBench (Evert na Hardie 2011), ina muundo wa jedwali, ikiwa na nguzo "neno" kwa ajili ya kipashio msingi cha asili, "tpos" (kwa POS ya tree-tagger), "npos" (kwa POS ya NCHLT na lemma (ambayo inaweza kuwa toleo la herufi ndogo la kipashio msingi). Kumbuka kuwa majina ya safu ya Jedwali 2 yatatumika kama sifa katika maswali yaliyoelezwa kutoka sehemu 4 na mbele.

Jedwali 2 linaonyesha sehemu ndogo ya korasi, ikionyesha utata wa a, ambayo kulingana na vialamishi katika muonekano wake wa kwanza ni au chembechembe au kiambishi cha upatanisho cha kiima cha ngeli 1 (ufafanuzi wa npos ni sahihi). Vialamishi vyote viwili vinaufafanua kama mofimu (ya njeo ya sasa) katika muonekano wake wa pili (jedwali lenye orodha ya lebo zinazotumika na vialamishi vyote viwili linapatikana katika Kiambatisho).

p06-01.png

Jedwali 2: Mfano wa sentensi ya SEPEDI2021 iliyo tayari kusimbwa

## 4. Kutumia Mchakataji wa Maswali ya Korasi

## 4.1 Maelezo ya jumla

Kwa IMS Open CorpusWorkBench (Evert na Hardie 2011), chombo cha Corpus Query Processor (CQP) hutolewa. Zana hii inaweza kutumika kwa urahisi kuuliza data za korasi siyo tu kwenye kiwango cha neno, bali pia kwenye kila moja ya viwango vya ufafanuzi vinavyotolewa na msimbaji kwa njia ya vikwazo vya sifa-thamani. Maswali hayo yanafanya kazi kwenye nafasi za korasi (kila moja ikiwa na kipashio msingi kimoja na ufafanuzi wake). Swali la nafasi kama hiyo linawekwa ndani ya "[]" (ikiwa haijajazwa, vipashio msingi vyote katika korasi vinapatikana kwa swali hili). Swali [word="a"] linatafuta matukio yote ya kipashio msingi a, wakati mchanganyiko na sifa ya npos [(lemma="a") & (npos="CS01")] linatafuta matukio yote ya herufi kubwa na ndogo za a zilizofafanuliwa na kialamishi cha NCHLT kama kiambishi cha upatanisho cha kiima cha ngeli 1.

Katika korasi yetu, uchunguzi wa jumla unaotafuta lemma a bila vikwazo vinginevyo vinavyoongezwa hupata matukio 67,623. a ni mofimu yenye utata mkubwa (angalia pia Faaß et al. 2009). Jedwali 3 linaonyesha ufafanuzi na masafa yake kama yalivyotambuliwa na vialamishi viwili katika korasi ya SEPEDI2021.

p07-01.png

Jedwali 3: Matukio ya a katika korasi ya Sepedi2021 yenye alama za npos na tpos

CQP pia inaruhusu kuchunguza mfululizo wa vipashio msingi, kwa hiyo kwa mfano tunaweza kuchunguza tena mfululizo wa mofimu za ukanushi kwenye viwango vyote vinavyopatikana vya ufafanuzi. Kuashiria ufafanuzi wa muundo kama mipaka ya sentensi katika maulizi yetu huhakikisha kwamba tunabaki ndani ya sentensi wakati wa kuchunguza mfululizo. Kama faida muhimu ya zana hii, tunaweza kutumia semi za kawaida (RegEx) wakati wa kuelezea thamani zinazolingana. Kutumia RegEx hupunguza sana muda unaohitajika wa usindikaji. Hivyo, tunaweza kuelezea seti ya viambishi vya kiima vya kawaida ke, re, le, se, e, bo, go, o, ba, a, di, katika usemi wa kawaida (RegEx) uliojikunja '([klrs]?e|[bg]?o|b?a|di)'.

Tunafafanua maswali yetu kwanza kwenye kiwango cha lemma ili kuhakikisha kuwa vitu vilivyowekewa alama vibaya bado vitapatikana. Hata hivyo, kwa kuwa tunataka kuchunguza ubora wa uwekaji lebo wa mofimu zinazoonekana katika miundo yetu, tutarudia maswali hayo kwenye viwango vya npos na tpos.

## 4.2 Kuunda makro ya kuuliza SEPEDI2021

Kwenye Jedwali 1, Prinsloo (2020: 323) anaelezea mfululizo wa mofimu na masharti kwa idadi ya umbo la ukanushi. Tunarudia sehemu za jedwali hili hapa kama Jedwali 4 ambalo linaonyesha mtazamo wa uzalishaji, kwa maneno mengine, jinsi hali maalum, njeo na ukubalifu/ukanushi zinapaswa kuandaliwa? Kufanya kazi na maswali ya korasi, tunahitaji kubadilisha mtazamo wa kupokea: jinsi mfululizo unaojitokeza katika korasi unavyopaswa kutafsiriwa?

p08-01.png

Jedwali 4: Mikakati ya hali na ukanushi (Prinsloo 2020: 323)

Tunatumia maelezo ya Jedwali 4 kufanya maswali ya korasi, lakini kuna changamoto:

1. Kuna mifuatano kadhaa sawa inayoonekana katika hali tofauti (kuna usinkretisti), tazama kwa mfano ukanushi wa njeo ya wakati ujao ya hali ya taarifa (3.1.2) na hali ya mazingira (3.2.2) au hali tegemezi (3.4) na hali ya mazoea (3.5).

2. Kitenzijina (3.7) kina kiambishi awali cha ngeli go chenye utata mkubwa. Itakuwa nje ya upeo wa kazi hii kutofautisha viambishi awali vyote vya ngeli za kitenzijina na viambishi vya upatanisho vya kiima vya ngeli 15 na ngeli za mahali. Kwa hiyo, tutahesabu kesi za usinkretisti ambapo go inatokea peke yake.

3. Mwisho wa mashina ya vitenzi hauelezwi katika idadi ya makundi, kwa hivyo tunapaswa kutumia maelezo mengine, ya kina zaidi, ya maumbo ya ukanushi pia ili kuweza kuandaa maswali yetu kwa usahihi.

4. Vialamishi vinavyopatikana havitofautishi kati ya seti tofauti za viambishi vya upatanisho vya kiima na vile mbadala; kwa hivyo tunapaswa pia kutafuta korasi yetu kwenye viwango vya lemma au kipashio msingi, hata wakati wa kujaribu kupata vipashio msingi kwenye kiwango cha "npos" au "tpos". Hata hivyo, hatutakuwa na uwezo wa kutenga baadhi ya matokeo yetu kwa hali moja maalum (bila mtaalamu wa lugha kusoma na kutafsiri sentensi zote husika).

5. Hatimaye, tunahitaji kuwa na usahihi zaidi katika maelezo yetu, kwani tunataka kuzingatia vitenzi elekezi ambavyo vinaweza kutanguliwa na kiambishi cha upatanisho cha yambwa.

Ili kutatua tatizo la 3 na 5, tunategemea mfuatano wa mofimu ulioelezewa katika Tasnifu ya PhD ya Faaß (2010), ambayo iliongozwa na D.J. Prinsloo. Hii inatokana na maelezo ya kinadharia ya Lombard et al. (1985), Louwrens (1991), na Poulos na Louwrens (1994) na hivyo kutambua njia zaidi za kukanusha. Kwa mfano, kuchunguza njeo ya baadaye iliyokanushwa ya urejeshi, Prinsloo (2020) anatoa uwezekano mmoja: (1) kiambishi cha kiima + ka + se + shina la kitenzi (tunaamini kwamba linamalizwa na -a); kwa kutumia Faaß (2010) kwa kulinganisha, kuna mikakati miwili zaidi: (2) kiambishi cha kiima + ka + se + tla/tlo + shina la kitenzi linalomalizwa na -a + -go/-ng na (3) kiambishi cha kiima + ka + se + tlago/tlogo + shina la kitenzi linalomalizwa na -a. Ili kupata aina zote zinazowezekana, tutatafuta mifuatano yote iliyoelezwa, hata hivyo, katika matokeo yetu, tutaipa nambari pamoja na ufafanuzi wa Prinsloo (2020) kama ilivyoonyeshwa katika Jedwali 4, ili uhusiano na makala yake uanzishwe.

Mfuatano wa kawaida wa vipashio msingi unaoelezea mikakati ya ukanushi kwa wakati uliopo wa hali ya taarifa (ibid.) pamoja na maswali husika yaliyoongezwa, umeelezwa katika Jedwali la 5.

p09-01.png

Jedwali 5: Kuhamisha maelezo ya ukanushi katika maswali ya CQP

Tunapaswa kuwa wa kweli: SEPEDI2021 ni ndogo na haiwakilishi lugha hata kidogo. Kwa hivyo tunaamua kuchunguza tu kitenzi kinachotokea mara nyingi zaidi katika korasi hii kama mfano, lakini kwa njia inayoweza kurudiwa ili uchunguzi huu uweze kurudiwa kwenye korasi zingine zilizosimbwa kwa OCWB na vitenzi vingine.

Kwanza, tunatengeneza orodha ya vipashio msingi vyote vilivyowekwa alama ya V na tunakuta feta ((to) "pass"/"exceed" 9 ) katika nafasi ya juu kama aina ya kitenzi isiyo na utata inayotokea mara nyingi zaidi na 2,025 (npos)/2,026 (tpos) matukio. Vitenzi vingine vinaonekana mara nyingi zaidi, lakini wakati huo huo vina utata kuhusu POS yake, kwa hivyo kuna hatari ya kuwekewa alama vibaya. Kwa kuchukua maumbo yote ya unyambuaji na uundaji wa maneno ya feta yanayoonekana katika korasi, tunahesabu matukio yake katika hali zote na njeo ili kupata muonekano wa maumbo ambayo kitenzi hutokea. Matokeo ya kati chanya ni kwamba yote yameandikwa kama "V" na vialamishi vyote viwili.

Njeo iliyopita ya hali ya taarifa, kwa mfano, imeelezewa kwa njia nne tofauti za ukanushi katika Jedwali letu 4 (Jedwali 1 la Prinsloo 2020: 323). Kwa hiyo, inaweza kuwa ya manufaa kwa watunga kamusi kujua ni mikakati gani ya ukanushi inayofuatwa kwa kitenzi hiki au hata kitenzi kingine chochote. Kwa kuwa maswali kama hayo yamehifadhiwa katika faili za maandishi kama zinazoitwa "makro", watafiti wanaweza kubadilishana maswali hayo kwa uhuru na kuyatumia tena wakati wowote.

Utafiti wa baadaye kuhusu vitenzi vingine unawezekana kwa sababu maswali yetu yamewekewa kigezo ($0 katika maswali yaliyoonyeshwa hapa chini) ambacho kitabadilishwa na mchakataji wa maswali kwa usemi wa kawaida unaoelezea shina lolote la kitenzi linalotolewa wakati wa maswali.

p10-01.png

Jedwali 6 linaonyesha jinsi usemi wa kawaida (RegEx) unavyojengwa kwa ajili ya umbo la fet lililopo kwa madhumuni ya mifano.

Jedwali 6: Kutengeneza usemi wa kawaida kwa umbo la neno linalotokea la fet-

Bado tunahitaji kushughulikia tatizo la usinkretisti: 3.2.2 (njeo ya baadaye ya hali ya mazingira) kwenye jedwali la Prinsloo (2020: 323) ni sawa na 3.1.2 (njeo ya baadaye ya hali ya taarifa). Hii inaonyesha kwamba hatuwezi kutofautisha hali mbili kwa kuangalia tu safu za vipashio msingi vilivyoelezwa. Kwa kuwa hali ya mazingira mara nyingi hutanguliwa na kiunganishi ge ("wakati"), tunachunguza kwanza umbali wa kawaida kati ya ge na kitenzi kinachofuata na tunapata kiwango cha juu cha vipashio msingi 3 vinavyotokea, ambapo kimojawapo kamwe hakiwezi kuwa alama ya uakifishaji. Kwa hivyo tunaongeza sharti kwamba kipashio msingi ge kwa umbo lililokanushwa la njeo ya baadaye ya hali ya taarifa hakiwezi kuonekana katika vipashio msingi hadi 3 vinavyotangulia mfuatano ulioelezwa (wakati, kwa hali ya mazingira, tukio kama hilo la ge linafafanuliwa kuwa lazima). Hata hivyo, tunajua kwamba tatizo hilo linaweza kutatuliwa kwa sehemu tu.

Mfano wa makro ni IND-FUT-NEG (1) katika Kielelezo 1. Inaelezea njeo ya baadaye iliyokanushwa ya hali ya taarifa katika ngazi ya lemma (maumbo yote ya hali ya taarifa yamejumuishwa katika Jedwali 3.19 la Faaß (2010)). Kigezo $0 kitabadilishwa na umbo la kitenzi (bila mwisho) wakati wa kuanzisha makro (ambapo mwisho umebainishwa mapema). Matokeo ya uchunguzi yataandikwa kwanza katika korasi ndogo inayoitwa _IND-FUT-NEG. Matokeo haya yanahesabiwa katika ngazi ya lemma na jedwali linalotokana linaandikwa katika faili inayoitwa ind-fut-neg.csv (angalia Kielelezo 2).

p11-01.png

Kielelezo 1: Makro IND-FUT-NEG(1) inayotafuta zote maumbo ya hali ya taarifa ya njeo ya baadaye iliyokanushwa ya shina la kitenzi maalum

Matokeo ya makro IND-FUT-NEG(1), yaliyochakatwa kwa kutumia usemi wa kawaida "fetw?" (alama ya swali inawakilisha hiari ya herufi iliyotangulia, kwa hivyo tunaelezea kauli ya kutenda na ya kutendwa za njeo ya wakati ujao) yanaonyeshwa katika Jedwali 7. Inabainika kuwa faili asilia ya .csv ina mifano yenye hadi vipashio msingi vitatu vinavyotangulia kitenzi (vinavyoelezwa na [lemma!="ge"]{0,3}). Tunapata mfuatano 5 tofauti (aina), umbo moja la kitenzi katika matukio 11 kwa jumla.

p12-01.png

Jedwali 7: Matokeo yaliyofupishwa ya Macro "IND-FUT-NEG", iliyotekelezwa kwa kutumia shina la kitenzi kilichotolewa kama "fet(il)?w?"

## 5. Matokeo ya feta

## 5.1 Matokeo ya makro

Katika sehemu ya 4 hapo juu, tulitengeneza usemi wa kawaida unaoelezea maumbo yote ya hali ya taarifa ya kitenzi fet- yanayoonekana katika korasi ya SEPEDI2021: fet(il|an)?w?[ae]. Hata hivyo, tunahitaji kufuta viambishi vya kitenzi [ae], kwani tayari vimeelezewa na makro (angalia Jedwali 1). Umbo la kauli ya kutendana fetana halionekani katika korasi na miisho yoyote mingine, kwa hivyo linatafutwa tu katika hali, njeo na ukubalifu/ukanushi zinazoonyesha vitenzi vinavyoisha kwa -a.

Jedwali 8 linaonyesha matokeo yetu. Kama ilivyoelezwa hapo juu, matukio ya go katika virai vitenzi vya hali ya taarifa yanaweza kuwa vitenzijina, kwa hivyo yanahesabiwa tofauti. Hii inatumika pia kwa se katika hali ya tegemezi/mazoea ambayo ilichunguzwa kwa wakati mmoja. Mofimu se inaweza kuwa mofimu ya ukanushi badala ya kiambishi cha upatanisho cha kiima au cha yambwa. Ili kuepuka kuhesabu umbo lile lile mara mbili kwa hali ya tegemezi/mazoea, kesi zote ambapo se inatokea zinahesabiwa kama umbo uliokanushwa la kitenzi.

p12-02.png

p13-01.png

Jedwali 8: Matokeo yaliyofupishwa ya matukio ya umbo la fet-in katika korasi

## 5.2 Data za korasi za kukuza maingizo ya kamusi kwa fet-

Ili kupata data zinazoweza kutumika kwa ingizo la kamusi la kinadharia kwa feta kulingana na data za korasi zetu (zisizowakilisha), tunachunguza kwa undani zaidi umbo lililopatikana na vikorasi vidogo vilivyotengenezwa na makro. Kwa kuwa habari hizi ni nyingi mno zisiweze kuonyeshwa kikamili katika mchango wa aina hii, tunajaribu kuzieleza hapa. Tena, lazima izingatiwe kwamba tafsiri yoyote inapaswa kuwa na uelewa wa usinkretisti wa Sepedi na ukosefu wa uwakilishi wa korasi.

## 5.2.1 Data za jumla kuhusu umbo la maneno yanayotokea ya fet-

fet- haiwekwi mara nyingi katika kauli ya kutendwa (maumbo 59 ya kauli ya kutendwa dhidi ya maumbo 2,968 ya kauli ya kutenda) na unyambulishaji mmoja tu, yaani fetana ("kupita, kuzidiana") unaonekana katika korasi. Wakati wa kuunda urejeshi, mwisho wa -go unapendwa wazi (matukio 764) huku mwisho wake mbadala, -ng, ukitokea mara 12 tu.

## 5.2.2 Data kuhusu matukio ya fet-in katika hali tofauti

Kama ilivyo kawaida kwa vitenzi vingi, matumizi ya hali ya taarifa yanaonekana kupendelewa zaidi (matukio 2,175), ilhali idadi ya matukio ya urejeshi (240) ni kubwa zaidi kuliko ile ya hali ya mazingira (43). Hali ya mazingira/mazoea inaonekana mara chache, lakini hakuna hali nyingine zinazopatikana katika korasi.

Kuhusu mikakati ya ukanushi, tunapata data zifuatazo:

1. Hali ya taarifa katika njeo kamili (3.1.3 katika Jedwali 4) inaruhusu njia nne za ukanushi, katika matukio yote 8 ya hali hii iliyokanushwa feta hutumia ga + kiambishi mbadala cha upatanisho cha kiima + shina la kitenzi.

2. Njeo iliyopita iliyokanushwa ya hali ya mazingira ilielezewa na Prinsloo kama kiambishi cha upatanisho cha kiima + sa + shina la kitenzi. Faaß (2010), kulingana na Lombard et al. (1985: 149), anaelezea njia tatu zinazowezekana, ambapo moja inaonekana katika korasi: a se a fetwa (kiambishi cha upatanisho cha kiima + se + kiambishi mbadala cha upatanisho cha kiima + kitenzi kinachomalizwa na -a).

## 5.2.3 Data juu ya matukio ya fet-katika nyakati tofauti

Njeo ya sasa inatawala matukio (2,289) ya fet-, wakati njeo ya zamani/kamilifu inatokea mara chache sana (154). Njeo ya baadaye inaonekana kuwa na umuhimu mdogo sana katika korasi hii (26).

## 5.2.4 Data kuhusu ukubalifu na ukanushi wa fet-

Kama ilivyo kwa vitenzi vingi, umbo lake chanya huonekana mara nyingi zaidi: mfululizo chanya 2,352 huonekana dhidi ya mfululizo hasi 170. Hata hivyo, kwa hali ya urejeshi, kuna mifuatano 86 iliyokanushwa dhidi ya 154 yakinishi. Bila kuhesabu ukweli kwamba korasi ni ndogo kidogo, data kama hizo zinaweza kusababisha shaka ya semantiki maalum ya kitenzi katika hali ya urejeshi — kipengele ambacho kinaweza kuchunguzwa zaidi.

## 5.2.5 Data kuhusu uelekezi wa fet-

Hatuna muonekano kamili wa uelekezi wa kitenzi fet-kwa sababu tunaangalia tu matukio ya kiambishi cha yambwa kinachowakilisha kitu kinachojulikana katika mazungumzo. Yambwa kwa kawaida hutokea baada ya muundo wa kitenzi. Hata hivyo, viambishi vya upatanisho vya yambwa vinavyotokea vinatoa ishara wazi kwamba kitenzi kinaweza kuonekana katika usomaji elekezi.

fet-inaonekana katika korasi pamoja na viambishi vya yambwa na bila viambishi hivyo. Katika njeo ya sasa ya hali ya taarifa, yakinishi, kwa mfano, kuna matukio 1,713 yaliyopatikana bila kiambishi cha upatanisho cha yambwa, kati ya hayo, 1,535 yanaonyesha go inayotangulia (ikiashiria kitenzijina kinachowezekana). Tunapata matukio 7 ambapo kiambishi cha upatanisho cha kiima kinafuatiwa na a kabla ya kitenzi kuonekana katika umbo lake la msingi (la kutenda na la kutendwa). Hii a, kama ilivyotajwa hapo juu, inaweza kueleweka kama mofimu ya njeo (umbo refu la njeo ya sasa) au kama kiambishi cha upatanisho cha yambwa. Tunapata matukio 13 zaidi ya go kama kipengele cha kwanza cha mfuatano, kinachofuatiwa na mofimu ambayo inaweza kuwa kiambishi cha upatanisho cha yambwa. Mwishowe, tunabaki na mifuatano 276 ambayo bila shaka kitenzi hicho hufuata mfuatano wa kiambishi cha upatanisho cha kiima na cha yambwa.

## 5.3 Masuala ya wazi kwa fet-

Kwa jumla, maumbo 3,033 ya neno feta yalipaswa kutokea kama sehemu ya mipangilio iliyobainishwa hapo awali, lakini 2,522 tu yalipatikana. Ingawa usinkretisti husababisha kupatikana kwa marudio, pia kuna mifuatano fulani ambayo haionekani kama vile ilivyofafanuliwa katika vitabu vilivyoandikwa kwa ajili ya wenye kujifunza lugha.

Kulingana na vitabu hivi, urejeshi, kwa mfano, unapaswa kuonekana tu kama fetilego, yaani na mwisho wa kitenzi -ego unapotanguliwa na mofimu hasi sa katika njeo kamili iliyokanushwa ya hali ya taarifa. Unapotanguliwa na sa, haipo kabisa katika korasi yetu, na ka se, hatupati pia matukio yoyote katika SEPEDI 2021. Kwa hiyo, matukio yote 539 ya fetilw?ego ni sehemu ya mfululizo mwingine ambao hatuwezi kufafanua kulingana na fasihi iliyotolewa. Itakuwa nje ya upeo wa mchango huu kujaribu kutafsiri kesi hizi. Hata hivyo, kwa ajili ya kazi inayowezekana baadaye kwa ushirikiano na wanasayansi wa lugha, Jedwali 9 linawasilisha umbo na vitu vyake vilivyotangulia kama vinavyotokea katika korasi.

p15-01.png

p16-01.png

Jedwali 9: Matukio ya fetilw?ego katika korasi

## 6. Matokeo kwa mfuatano wa aina za maneno

Makro zinazotumika zinaendeshwa katika matoleo mawili zaidi yaliyobadilishwa ambapo mfululizo ulichunguzwa kulingana na npos na tpos. Wakati wowote ambapo kategoria ya POS-set ilijumuisha zaidi ya kitu kimoja ingawa imetajwa wazi katika ufafanuzi uliopewa, kitu hicho kinaitwa kwa kiwango cha lemma katika makro hizi. Kwa mfano, wakati umbo hasi linahitaji kuwa na mofimu hasi ga, kikwazo kinatolewa [npos="MORPHNEG" & lemma="ga"] au [tpos="MORPH" & lemma="ga"], kwa sababu vitu vingine kama vile se pia vimeainishwa kama MORPH(NEG). Ikiwa kategoria ya POS ina mwanachama mmoja tu, kwa mfano mofimu ya njeo ya sasa a, kikwazo kinatolewa kwa kiwango cha POS pekee ([npos="MORPHPRES"]).

p16-02.png

p17-01.png

Jedwali 10: Kutafuta kwa viwango vya npos na tpos kwa fet-in katika korasi

Ili kutathmini vialamishi, katika uendeshaji wa kwanza, maumbo ya vitenzi vya fet pia yaliulizwa. Jedwali 10, likirudia jumla za Jedwali 8 za maswali ya kiwango cha lemma (kwa sababu za kulinganisha) linaonyesha matokeo. Kumbuka kwamba katika hali ya mazingira, viunganishi vyote viliruhusiwa kuonekana ([n/tpos="CONJ"]). Kulikuwa na matokeo zaidi (ge, gore, ebile n.k.) yaliyotokea kuliko yale yaliyopatikana kwa hali ya mazingira iliyoulizwa katika ngazi ya lemma (ge pekee).

Kulinganisha idadi ya matukio yaliyopatikana pamoja na bila kikwazo cha POS, ni wazi kwamba ubora wa uwekaji lebo hasa wa mofimu zenye utata bado ni tatizo. Hapa, ufafanuzi wa "MORPH" wa kialamishi cha NCHLT unaonekana kuwa na matatizo hasa: kutofautisha MORPHNEG, MORPHPRES na TENSE hupunguza idadi ya kesi na husababisha matatizo wakati wa mafunzo ya kialamishi cha kihuristiki. Kwa TreeTagger, lebo "MORPH" ilichaguliwa kwa mofimu zote zilizotajwa hapo juu kwa sababu zote zinaonekana katika nafasi zinazofanana, yaani katika muktadha unaofanana. Kwa sababu ya lebo yenye maelezo ya jumla zaidi, zana inaweza kupata matukio zaidi ya kipashio msingi cha aina hii katika awamu ya mafunzo na hivyo ushabaha wake huongezeka.

Kama mwanaisimu kompyuta, mtu angehitaji kuchunguza kwa kina tathmini hii, lakini kwa madhumuni ya makala hii tunaweza kuhitimisha kuwa kutafuta kwenye kiwango cha lemma bila kutumia vikwazo vya POS kunaweza kuwa chaguo bora — hadi wakati ambao ubora wa uwekaji lebo wa vitu vyenye utata utaboreshwa.

Hatimaye, tulijaribu makro zile zile tena, sasa bila vikwazo juu ya mzizi wa kitenzi. Jedwali 11 (nguzo "npos" na "tpos") inaonyesha idadi ya matukio ya mfuatano wote uliokamilishwa na vipashio msingi vilivyowekewa alama kama vitenzi (pamoja na miisho yao ya kitenzi kama ilivyofafanuliwa hapo juu kwa kila hali, njeo, na ukubalifu/ukanushi). Tena, lazima tudhanie kuwa kuna marudio kadhaa (angalia kwa mfano idadi kubwa ya hali za tegemezi/mazoea zilizotambuliwa), yaliyosababishwa na usinkretisti ulioelezewa hapo juu. Vingine vitawekewa alama vibaya — kwa ujumla, hata hivyo tunaweza kupata ishara ya jumla kuhusu ni hali, njeo na ukubalifu/ukanushi zipi zinazojitokeza mara nyingi zaidi katika korasi kuliko nyingine. Tunajua kuwa matokeo hayaonekani ya kutosha kwa vitu vyenye utata mkubwa, hivyo hatimaye, makro yalifafanuliwa tena kwenye kiwango cha lemma — hata hivyo sasa kutumia [npos="V"] kama kikwazo pekee kwenye elementi yao ya mwisho (kuongeza miisho inayohitajika kama hapo juu). Matokeo yanaonyeshwa katika safu "lemma + npos".

Kwa kuwa matokeo ya uwekaji lebo hayaonekani kuwa ya kutosha kwa vitu vyenye utata mkubwa, hatimaye, makro zilifafanuliwa tena kwenye kiwango cha lemma — hata hivyo sasa zikitumia [npos="V"] kama kikwazo cha kipengele chake cha mwisho.

p18-01.png

Jedwali 11: Kutafuta kwa viwango vya npos na tpos kwa vipashio msingi vyote vilivyowekewa alama kama vitenzi katika korasi

## 6.1 Data kuhusu matukio ya vitenzi katika hali tofauti

Kama katika kesi ya fet-, hali ya taarifa inatawala uwanja huo na (kusoma safu ya lemma+npos) matukio 167,816. Urejeshi hutokea na matukio 52,358, wakati hali ya mazingira iko tena nafasi ya tatu na matukio 8,573.

## 6.2 Data kuhusu matukio ya vitenzi katika njeo tofauti

Mifuatano 174,905 ya njeo ya sasa imepatikana (ingawa baadhi yake inaweza kuwa vitenzijina), ikifuatiwa na njeo ya zamani/kamilifu yenye matukio 42,280. Cheo cha tatu kimetengwa kwa ajili ya njeo ya wakati ujao (11,562).

## 6.3 Data kuhusu ukubalifu na ukanushi wa vitenzi kwa ujumla

Mifuatano 259,485 ya hali zote ilionekana katika hali chanya, wakati mifuatano 10,179 ilikanushwa. Uhusiano katika hali ya urejeshi kati ya ukubalifu na ukanushi hauonekani kuwa wa maana.

## 7. Muhtasari na uwezekano wa kazi ya baadaye

Katika mchango huu, tulijaribu kupata ufahamu fulani kuhusu jinsi korasi ya Sepedi inavyoweza kutengenezwa na kuwekewa alama, na jinsi inavyoweza kusaidia mtengenezaji kamusi kufuatilia kitenzi maalum kama kinavyotumika katika lugha. Data ya korasi pia itasaidia wakati wa kupanga ukanushaji wa vitenzi vya Sepedi katika kamusi kulingana na masafa yanavyoonekana.

Tulichagua kitenzi fet- kama mfano mahususi kwa sababu ni kitenzi chenye maana moja tu kinachotokea mara nyingi katika korasi yetu. Idadi kubwa ya matukio yake ilikuwa inaweza kugawanywa katika hali, njeo na ukubalifu/ukanushi zilizobainishwa mapema. Tuligundua kuwa kitenzi hiki kina matumizi yasiyo elekezi na elekezi, kwamba kinatokea katika kauli ya kutendwa, lakini ni mnyambuliko mmoja tu kati ya minyambuliko mingi inayowezekana ulionekana katika korasi yetu. Katika hali ya urejeshi, wasemaji wa lugha huonekana kupendelea mwisho -go badala ya -ng ambayo ingepatikana pia.

Kwa korasi kubwa na inayowakilisha zaidi, mtu angeweza, kati ya mambo mengine, kuchunguza minyambuliko ya kitenzi hiki na vitenzi vingine, hata hivyo korasi hii ni angalau sehemu ya kuanzia.

Zaidi ya ukosefu wa rasilimali, tunagundua changamoto kuu tatu wakati wa kubadilisha kutoka mtazamo wa elekezi hadi ule wa upokeaji:

1. Uchanganyiko wa umbo na maana ni shida kubwa zaidi wakati wa kuchambua mofolojia na/au sintaksi ya sentensi za Sepedi. Wataalamu wa lugha pamoja na wanaisimu kompyuta wanaweza katika siku zijazo kufanya kazi kwa karibu pamoja kuchunguza miundo hii kwa undani zaidi katika jaribio la kutafuta viashiria zaidi katika maandishi ili kusaidia kutofautisha. Katika muda mrefu, tunaweza hata kujaribu upya kufafanua

mfumo wa hali kama ilivyo daima ni vigumu, si tu kwa wanafunzi wa lugha, kutofautisha kwa maana mfuatano wa vipashio msingi wakati vinapofanana 100%.

2. Kwa mofimu zilizoshikamana zenye utata mkubwa, kuweka alama za POS kwenye korasi kunapaswa kusaidia katika kutofautisha maana, lakini ubora wa alama hizo bado hauonekani kuwa wa kutosha kwa vitu hivyo (labda hii inasababishwa na seti za alama zisizofaa, pia). Hapa, teknolojia mpya, labda kujifunza kwa kina kama ilivyotekelezwa kwa mfano na Schmid (2019) zinaweza kusaidia.

3. Wakati wa kulinganisha vitabu vya sarufi na data ya korasi, tunapata miundo ambayo haikuelezwa wala kufafanuliwa katika sarufi za kawaida. Kwa hivyo, ni lazima kuchunguza zaidi lugha hai na kurekebisha vitabu vya sarufi kufuatia mbinu ya maelezo.

Matokeo yote ya kazi hii yanaweza kurudiwa kwa sababu korasi ya SEPEDI2021 inajumuisha data inayopatikana bure, na kwa sababu korasi hii imewekewa alama kwa zana zinazopatikana bure. Kwa kuzingatia ukweli kwamba imetengenezwa kutoka vyanzo vilivyotengenezwa na wengine, haiwezi kutumwa kwa watafiti wengine kwa sababu za kisheria. Maswali ya korasi yaliyoelezwa hapa yamehifadhiwa katika makro ambayo mwandishi anashiriki bure kwa ombi la watafiti wengine wasio na faida ya biashara.

## 8. Maelezo ya mwisho

1. URL: https://sadilar.org

2. Ingekuwa nje ya upeo wa makala hii kuonyesha mikakati ya ukanushi kwa vitenzi vyote (korasi ni ndogo sana kwa ajili ya hili), hata hivyo, maswali ya korasi yaliyotengenezwa hapa yameandikwa kwa njia ambayo yanaweza kutumika kwa vitenzi vingine pia.

3. Angalia https://vlo.clarin.eu. CLARIN VLO inakusanya metadata kuhusu rasilimali na zana zinazopatikana kwa ajili ya utafiti wa lugha.

4. Tazama https://sadilar.org. SADiLaR inatoa hazina yake mwenyewe, lakini pia inaripoti rasilimali zake kwa CLARIN.

5. Tazama https://repo.sadilar.org/handle/20.500.12185/270?show=full kwa maelezo zaidi.

6. Tazama https://repo.sadilar.org/handle/20.500.12185/330?show=full kwa maelezo zaidi.

7. Faili la vigezo vya kialamishi cha MBT lililotumika kwa ajili ya mfano wa kialamishi kwenye kurasa za AFLAT za De Pauw na De Schryver (https://aflat.org/sothotag) halipatikani kwa ajili ya kupakuliwa, na hatukuona kialamishi kingine chochote kinachopatikana kwa ajili ya Sepedi.

8. Inapatikana katika https://repo.sadilar.org/handle/20.500.12185/326 ingawa haijahusishwa katika orodha ya zana za Sepedi ya SADiLaR iliyotolewa na hazina hiyo.

9. Tafsiri zote katika makala hii zimechukuliwa kutoka Oxford School Dictionary: Northern Sotho and English. Oxford University Press. 2007.

## Maelezo

* Maelezo kamili ya seti ya lebo za NCHLT hayakuweza kupatikana, hivyo ni kategoria zinazoonekana katika korasi tu ambazo zimeelezewa na mwandishi katika jedwali hili.

## 9. Marejeo

Dahl, Ö. 1979. Typology of Sentence Negation. Linguistics 17: 79-106.

De Vries, N., M. Davel, J. Badenhorst and W. Basson. 2014. A Smartphone-based ASR Data Collection Tool for Under-resourced Languages. Speech Communication 56(1): 119-131.

Eiselen, E. and M. Puttkammer. 2014. Developing Text Resources for Ten South African Languages. Proceedings of the Workshop on Collaboration and Computing for Under-Resourced Languages in the Linked Open Data Era. LREC, 9th International Conference on Language Resources and Evaluation, Reykjavik, Iceland, May 26-31, 2014: 3698-3703.

Evert, S. and A. Hardie. 2011. Twenty-first Century Corpus Workbench: Updating a Query Architecture for the New Millennium. Proceedings of the Corpus Linguistics 2011 Conference, ICC Birmingham, 20–22 July 2011. Birmingham: University of Birmingham.

Faaß, G. 2010. A Morphosyntactic Description of Northern Sotho as a Basis for an Automated Translation from Northen Sotho to English. Ph.D. Dissertation. Pretoria, South Africa: University of Pretoria.

Faaß, G. 2018. Lexicography and Corpus Linguistics.

Fuertes-Olivera, P. (Ed.). 2018. The Routledge Handbook of Lexicography: 123-137. Oxon, UK: Routledge.

Faaß, G., U. Heid, E. Taljard and D. Prinsloo. 2009. Part-of-Speech Tagging of Northern Sotho: Disambiguating Polysemous Function Words. Proceedings of the EACL2009 Workshop on Language Technologies for African Languages (AfLaT 2009), Athens, Greece, 31 March 2009: 38-45.

Goldhahn, D., M. Sumalvico and U. Quasthoff. 2016. Corpus Collection for Under-resourced Languages with More than One Million Speakers.

Soria, C. et al. 2016: LREC 2016 Workshop: Collaboration and Computing for Under-resourced Languages: Towards an Alliance for Digital Language Diversity (CCURL 2016), Portorož, Slovenia, 23 May 2016: 67-73.

Lombard, D., E. van Wyk and P. Mokgokong. 1985. Introduction to the Grammar of Northern Sotho. Pretoria: J.L. van Schaik.

Louwrens, L. 1991. Aspects of Northern Sotho Grammar. Pretoria: Via Afrika.

Poulos, G. and L. Louwrens. 1994. A Linguistic Analysis of Northern Sotho. Pretoria: Via Afrika.

Prinsloo, D.J. 2020. Lexicographic Treatment of Negation in Sepedi Paper Dictionaries. Lexikos 30: 321-345. doi: https://doi.org/10.5788/30-1-1610

Schmid, H. 1994. Probabilistic Part-of-Speech Tagging Using Decision Trees. Proceedings of International Conference on New Methods in Language Processing. Manchester, UK.

Schmid, H. 1995. Improvements in Part-of-Speech Tagging with an Application to German. Proceedings of the ACL SIGDAT-Workshop, Dublin, Ireland: 47-50.

Schmid, H. 2019. Deep Learning-based Morphological Taggers and Lemmatizers for Annotating Historical Texts. Proceedings of DATeCH, May 2019, Brussels, Belgium.

Schmidt, H. and F. Laws. 2008. Estimation of Conditional Probabilities with Decision Trees and an Application to Fine-grained POS Tagging.

Scott, D. and H. Uszkoreit (Eds.). 2008. Proceedings of the 22nd International Conference on Computational Linguistics (Coling 2008), 18–22 August 2008, Manchester, UK. Vol. 1: 777-784. Manchester: COLING.

Tognini-Bonelli, E. 2001. Corpus Linguistics at Work. Studies in Corpus Linguistics. Amsterdam/ Philadelphia: John Benjamins.

p22-01.png

p23-01.png
