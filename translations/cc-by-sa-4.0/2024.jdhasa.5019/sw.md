> Machine translation (sw) of "Uncovering Media Bias in Eviction Reporting: A Comprehensive Analysis Utilising Sentiment Analysis Framework and Social Media Data" by Ronny Mabokela Koena, Mpho Primus, Linda Mahlobo, https://upjournals.up.ac.za/index.php/dhasa/article/view/5019, licensed Creative Commons Attribution-ShareAlike 4.0 International (https://creativecommons.org/licenses/by-sa/4.0/). Translation by Ernst van Gassen (Arktos AI Lab), made with open models (fix-qwen3.6-27b, glossary, madlad-7b, opus-mt, qwen3.6-27b); checked against the original by automated review, and sentences with errors were replaced by another open-model translation; not reviewed by a human; changes were made.

## Kugundua Upendeleo wa Vyombo vya Habari katika Ripoti za Uondoshaji: Uchambuzi Kamili Unaoitumia Mfumo wa Uchambuzi wa Hisia na Data ya Mitandao ya Kijamii

Ronny Mabokela Koena, Mpho Primus, Linda Mahlobo

**Taasisi**  
Mabokela Koena Ronny  
Applied Information Systems, University of  
Johannesburg  
  
Primus Mpho  
Institute for Intelligent Systems, University of  
Johannesburg  
  
Mahlobo Linda  
Applied Information Systems, University of  
Johannesburg

## Muhtasari

Uchunguzi huu unafuatilia kuenea kwa watu wanaofukuzwa nchini Afrika Kusini na kufuatilia uwezekano wa tofauti kati ya taarifa za vyombo vya habari vya kawaida na majadiliano ya mitandao ya kijamii. Kwa kutumia mfumo wa uchambuzi wa hisia, tunapanua matumizi yake kulinganisha ripoti za vitendo vya kuondolewa nyumbani kwenye makala za habari (yaani, vyombo vya habari vya jadi) na data ya Twitter (yaani, mitandao ya kijamii). Mbinu za takwimu za kujifunza mashine hutumiwa kutabiri alama za hisia kwa aina zote mbili za maudhui, na mtihani wa chi-square hutumiwa kutathmini upendeleo kati ya makala za habari na tweets. Matokeo ya mtihani yanaonyesha upendeleo mkubwa katika usambazaji wa hisia, ikipendekeza kwamba tofauti zilizoonekana kati ya makala na tweets si tu kwa bahati mbaya.

## Maneno Muhimu

uondoshaji wa wakazi, uchambuzi wa hisia, mitandao ya kijamii, ujifunzaji wa mashine, upendeleo, tofauti

## 1 Utangulizi

Matukio ya uondoshaji wa wakazi nchini Afrika Kusini yamekuwa suala la wasiwasi, kwani uondoshaji wa wakazi unaofuata sheria na ule usiofuata sheria unaendelea licha ya mahitaji ya katiba ya agizo la mahakama. Ingawa Afrika Kusini inatambuliwa kimataifa kwa sheria zake za makazi na uondoshaji wa wakazi, matukio ya uhamishaji usiofuata sheria ni ya kawaida (Muller 2013; Muller et al., 2019, du Plessis, 2005). Ripoti zinaonyesha kuwa uondoshaji mwingi haufanywi kwa agizo la mahakama, jambo linalosababisha makundi ya watu walio hatarini, kama vile wafanyakazi wa mashamba, kuachwa bila makazi na kukwama.

Katika uchunguzi uliofanywa na Bosch & Mutsvairo (2017), njia ambayo vyombo vya habari vya kidesturi vinashughulikia masuala ya kijamii kama vile kufukuzwa kinyume cha sheria imetiliwa shaka kwa uwezekano wa upendeleo. Waligundua kwamba wakati wa harakati ya "fees must fall", vyombo vya habari vya jadi mara nyingi vilionyesha wanafunzi kama wenye vurugu, wakati picha za wanafunzi wenyewe na data za Twitter zilionyesha picha chanya zaidi (Bosch & Mutsvairo, 2017; Beukes, 2017). Utafiti huu mpya unalenga kuchunguza jinsi vyombo vya habari vya jadi na vyombo vya habari vya kijamii vinavyoripoti juu ya kufukuzwa, kuonyesha tofauti zinazowezekana na upendeleo katika kushughulikia tatizo hili muhimu la kijamii. Aidha, Huchzermeyer (2003) alibainisha ushawishi unaoongezeka wa tovuti za micro-blogging kama Twitter katika kuongeza ufahamu na kushirikisha umma katika masuala ya kijamii. Utafiti wa Bosch & Mutsvairo kuhusu Kampeni ya Fees Must Fall pia ulionyesha tofauti katika kuripoti kati ya mitandao ya kijamii na vyombo vya habari vya jadi kupitia picha za Twitter (Bosch & Mutsvairo, 2017). Katika utafiti huu, lengo letu ni kuchunguza na kulinganisha taarifa za kufukuzwa katika vyombo vya habari vya jadi na mitandao ya kijamii, kutupa mwanga juu ya uwezekano wa kutofautiana na upendeleo katika kuripoti masuala haya muhimu ya kijamii.

Mifano mingi imeundwa katika muongo uliopita ili kuchambua vyombo vya habari (Grefenstette et al., 2004). Hata hivyo, wanahitaji kushughulikia kuendeleza mfano ambao unachambua tofauti kati ya vyombo vya habari vya kijamii na vyombo vya habari vya jadi (Grefenstette et al., 2004). Kutokana na hayo hapo juu, swali linaibuka: Je, mfumo wa uchambuzi wa hisia uliopo kwa ajili ya mitandao ya kijamii unawezaje kutumika kwa usahihi kuchambua tofauti za hisia katika kuripoti masuala ya kijamii kati ya maudhui ya mitandao ya kijamii na data za habari za kawaida? Ili kujibu swali hili, tunachunguza muundo wa sasa wa uchambuzi wa hisia kwa vyombo vya habari vya kijamii uliopendekezwa na Afia et al. (2018).

Utafiti huu unalenga kushughulikia swali la utafiti kwa kutumia muundo wa uchambuzi wa hisia uliopendekezwa na Afia et al. (2018) kwa uchambuzi wa vyombo vya habari vya kijamii. Kama mchango mkubwa, mfumo huo unapanuliwa na kutumika kulinganisha seti za data kutoka Twitter na makala za habari za mtandaoni, ikiangalia hasa hisia zinazohusiana na uondoshaji wa makazi nchini Afrika Kusini. Kwa kutumia mbinu hii, utafiti unatafuta kufikia malengo mawili makuu: kwanza, kutambua mfano wa ufanisi zaidi wa kujifunza kwa mashine kwa utabiri wa hisia zinazohusiana na kufukuzwa, na pili, kugundua tofauti yoyote inayowezekana ambayo inaweza kuwepo kati ya usambazaji wa hisia katika seti mbili za data. Kwa kufikia malengo haya, utafiti huu unachangia uelewa wa kina wa mienendo ya hisia zinazozunguka uondoshaji wa makazi nchini Afrika Kusini na kutoa mwanga juu ya tofauti katika uwakilishi wa hisia kati ya ripoti za vyombo vya habari vya jadi na mitandao ya kijamii.

Makala hii imepangwa kama ifuatavyo: Sehemu 2: inatoa uchunguzi wa fasihi na kazi zinazohusiana. Katika sehemu 3, tunaelezea mikakati yetu ya ukusanyaji wa data na mbinu za ujifunzaji wa mashine. Mpangilio wa majaribio umetolewa katika Sehemu 4. Sehemu 5 inaelezea uchambuzi wa matokeo na kisha inajadili matokeo hayo. Hatimaye, tunatoa maoni ya hitimisho na kazi inayowezekana ya siku zijazo.

## 2 Mapitio ya Maandiko

## 2.1 Upendeleo

Kwa mujibu wa Hamborg et al. (2019), upendeleo unamaanisha kuunga mkono maoni moja katika makala kwa makusudi na mara kwa mara. Ubaguzi unaweza kutokea katika hatua mbalimbali za kutoa habari: unapokusanya habari, kuandika, na kuhariri. Upendeleo wakati wa kukusanya taarifa unaweza kujumuisha kuchagua matukio gani yanayofunikwa, kuchagua vyanzo, kuacha au kuongeza maelezo. Wakati wa kuandika, upendeleo unaweza kuonyeshwa kupitia lebo na matumizi ya maneno. Katika hatua ya uhariri, upendeleo unaweza kuonekana katika mahali ambapo vitu vinawekwa, nafasi gani wanayopata, picha zilizochaguliwa, na jinsi picha hizo zilivyoelezwa (Hamborg et al., 2019).

Grefenstette et al. (2004) walionyesha kwamba waandishi wa habari hupenda kuchagua na kubuni habari wanazochapisha, na kusababisha upendeleo katika makala zao. Wao hutumia lugha hususa na kuchagua vyanzo hususa vyenye kuaminika ili kuathiri jinsi wasomaji wanavyofahamu habari. Upendeleo huu unaweza kutoka kwa ushawishi kama faida zinazowezekana, umiliki wa vyombo vya habari, au imani binafsi (Chuo Kikuu cha Michigan, 2014). Majaribio yamefanywa kutambua upendeleo wa vyombo vya habari, na njia za sayansi ya jamii kama uchambuzi wa maudhui, mifano ya maelezo, na uchambuzi wa fremu (Hamborg et al., 2019). Hata hivyo, njia hizi ni za mkono, ngumu kufuata na kuzuia utafiti wa upendeleo wa vyombo vya habari katika sayansi za jamii. Mbinu za mikono zinaweza kuanzisha mtazamo binafsi, kama ilivyoonyeshwa na Enevoldsen na Hansen (2017) ambao waligundua kuwa mtazamo binafsi wa watafiti kwa kutumia maswali au tafiti uliathiri upendeleo.

Katika uwanja wa sayansi za komputa, uchunguzi wa upendeleo wa vyombo vya habari ni mpya kidogo ikilinganishwa na sayansi za jamii, ambazo zimekuwa zikichunguza hili tangu miaka ya 1960 (Hamborg et al., 2019). Park et al. (2009) waliunda "NewsCube" ili kupunguza athari za ubaguzi, kwa kutoa mitazamo mingi juu ya mada kwa mtazamo ulio sawa zaidi. Hata hivyo, mbinu hii inachukulia kuwa upendeleo upo katika maandishi na haiugundui. Choy et al. (2011) waliboresha "NewsCube" na toleo 2.0, wakiruhusu watumiaji kukadiria upendeleo katika makala za habari. Hata hivyo, tatizo ni kwamba watumiaji hao huenda wasiwe wataalamu wa kutambua upendeleo.

Saez-Trumper et al. (2013) walichunguza mifano mbalimbali ambayo hutumia NLP, kujifunza kwa mashine, na kujifunza kwa kina ili kugundua upendeleo katika kauli kwa njia isiyosimamiwa. Njia hizi zinaonyesha matumaini ya kuwa haraka zaidi, zinazoweza kupanuliwa, na za kiotomatiki zaidi ikilinganishwa na njia za jadi za sayansi ya jamii. Katika kazi ya Hamborg (2020), utambuzi wa upendeleo katika lugha ulibadilika kutoka kwa watu kwenda kwa isimu ya kompyuta kama NLP yenye mifano ya kujifunza kwa kina, ikiboresha mfano wa NewsCube kwa kutambua upendeleo katika makala kwa kiotomatiki. Licha ya mafanikio yake, kutoweza kwa mfano huu kutumika kwa upana ni kutokana na kutokuwa na usawa wa data. Nadeem & Raza (2022) walitumia njia mbalimbali za NLP kutambua upendeleo katika vyanzo vya habari za kisiasa. Mtandao wa neva wa kina ulio na mfuko wa maneno ili kuwakilisha sentensi za kuingia ulitumika. Kisha tumia Term Frequency - Inverse Document Frequency (TF-IDF) kama kigezo cha kupima kwa data ya kuingia ya DNN. Aidha, algoriti ya upangaji makundi wa K-Means isiyosimamiwa ilitumika kuchunguza mifumo iliyogunduliwa. Lengo kuu lilikuwa kutambua kama makala ya habari ina upendeleo au haina upendeleo.

Utafiti kadhaa ulifanyika ili kuelewa upendeleo wa vyombo vya habari katika vyanzo vya jadi na vya kijamii. Wang & Mark (2013) walichunguza raia wa China ili kubaini uaminifu wao katika vyanzo tofauti vya habari lakini hawakupata upendeleo. Diehl et al., (2013) walipendekeza upendeleo kati ya mitandao ya kijamii na data ya mtandao na kuchunguza jinsi mwingiliano kati ya waandishi wa habari na watu kwenye Twitter unavyoathiri mawazo ya upendeleo. Younus et al. (2012) walichunguza jinsi mitandao ya kijamii inavyoweza kutambua upendeleo katika vyombo vya habari vya jadi, wakionyesha dhana ya uandishi wa habari wa raia na kuunda mfumo kwa kutumia latent Dirichlet allocation na Jaccard similarity kupima upendeleo.

Thomsen (2018) alitumia uchambuzi wa maoni katika kuchunguza upendeleo wa vyombo vya habari katika twiti za magazeti na kugundua kwamba ingawa baadhi ya makampuni ya vyombo vya habari yalionyesha upendeleo, mengi hayakufanya hivyo. Uchunguzi huo ulihitaji uelewevu wa kina ili kutia ndani uchanganuzi wa hisia. Choy et al. (2011) walieleza sababu za kuchagua upendeleo wa kuongeza taarifa na upendeleo wa kuacha taarifa ili kuchunguza tofauti katika kuripoti masuala ya kijamii kati ya mitandao ya kijamii na data za habari za vyombo vikuu kwa sababu husaidia kuelewa jinsi habari inavyobadilishwa na athari yake kwa hisia za umma. Upendeleo wa kuongeza na wa kuacha taarifa unahusisha kuongeza au kuondoa habari kwa makusudi ambayo inaweza kuathiri jinsi wasomaji wanavyoona tukio. Hamborg et al. (2019) wanaeleza kuwa upendeleo huu unaweza kuunda kwa kiasi kikubwa hadithi inayowasilishwa kwa wasikilizaji, na kuathiri uelewa wao na hisia zao kuhusu mada fulani. Kuchanganua upendeleo huu ni muhimu ili kuelewa jinsi majukwaa ya vyombo vya habari na kijamii yanavyochagua habari itakayoathiri maoni ya umma. Hakuna utafiti uliochunguza jinsi mitandao ya kijamii na ya jadi inavyoona uondoshaji wa makazi kupitia uchambuzi wa hisia na kulinganisha vyanzo hivi ili kupata upendeleo.

## 2.2 Uchambuzi wa Hisia

Uchambuzi wa hisia, pia unaojulikana kama uchimbaji wa maoni, unahusisha kuchimbua hisia kutoka kwenye maandishi, ambazo zinaweza kuwa chanya, hasi, au zisizoegemea upande wowote (Devika, 2016). Inajumuisha ngazi tatu za uchambuzi: hati, sentensi, na kipengele. Uchambuzi wa hisia wa hati unalenga kuamua maoni ya jumla ya maandishi yote (Mabokela et al, 2023). Uchambuzi wa kiwango cha sentensi hutoa hisia kutoka sentensi moja moja. Hatimaye, uchambuzi wa kiwango cha kipengele unagundua kiwango cha chini kabisa, ukichunguza maoni yenyewe (Devika, 2016). Mbinu za uchambuzi wa hisia zinaweza kugawanywa katika aina kuu nne: kujifunza kwa mashine, msingi wa sheria, msingi wa maneno, na mbinu za mseto (Mulvenna, 2015; Al-Shabi, 2020).

Uelewaji wa maandishi na mashine unahitaji mbinu za uchimbaji wa sifa ili kubadilisha maandishi katika muundo unaoweza kusomwa na mashine. Mbinu mbalimbali zimeanzishwa katika NLP. N-gramu na TF-IDF ni mbinu muhimu zinazotumika katika mwenendo wa sasa (Barnaghi et al., 2016; Shikomba et al., 2021). N-gramu zinahusisha kutoa idadi maalum ya maneno ya mfululizo kwa wakati mmoja, kama vile unigramu (neno 1) na bigramu (neno 2). Kwa upande mwingine, TF-IDF inalenga kuchagua vipengele vya juu kwa kutumia mbinu za takwimu ili kupunguza idadi ya vipengele (Barnaghi et al., 2016). Utafiti huu unalenga kulinganisha ufanisi na ubora wa mbinu hizi katika kugundua hisia.

Katika uwanja wa uchambuzi wa hisia, utafiti wa awali umeonyesha mchakato wa kawaida unaohusisha ukusanyaji wa data, maandalizi, mafunzo ya mfano, na tathmini. Muundo huu umewaongoza watafiti kubuni fremu zilizoundwa kwa muundo maalumu zinazopatana na masuala hususa (Devika, 2016; Hadjidj et al., 2017). Utafiti huu unathmini miundo mbalimbali ya uchambuzi wa hisia ili kuchagua ile inayofaa zaidi kwa malengo ya mtafiti. Marques-Lucena et al. (2014) walitangaza mfumo wa kuchambua maoni ya hoteli ili kuboresha utoaji huduma kulingana na maoni ya wateja. Olugbara & Zvarevashe (2018) walipanua mfumo huu kwa kuunda mfumo wa kiotomatiki wa kuweka lebo kwa seti za data za mafunzo, kupunguza juhudi na makosa ya kuweka lebo. Hata hivyo, miundo hii haifai kwa utafiti wa sasa kwani inahudumia data kutoka vyanzo vya pekee tu, kama vile tovuti.

Katika kazi yao, Karpurapu & Jololian (2017) waliwasilisha muundo wa data ya utiririshaji kwa uchambuzi wa hisia kwa kutumia data ya Twitter. Hata hivyo, kikwazo cha mfumo hiki kinapatikana katika uwezo wake wa kushindwa kuunganisha seti tofauti za data bila marekebisho makubwa. Zaidi ya hayo, utegemezi wa pekee wa Naïve Bayes (NB) kwa ajili ya uchambuzi wa hisia unaweza kusababisha ufanisi mdogo. Utafiti wa kulinganisha, kama vile Diaz-Martins (2015), umedhihirisha mara kwa mara kuwa NB inashindwa na mifano kama vile mashine za vekta za msaada (SVM) na Random Forest (RF), ambayo imeonyeshwa kuwa chaguo bora kwa uchambuzi wa hisia.

Hadjidj et al. (2017) wanapendekeza mfumo unaochukua kila hatua ya uchakataji kama sehemu ya huduma za mtandao. Mfumo huo unajumuisha vipengele vinne vya mfuatano: ukusanyaji wa data, kuondoa kelele, mahali pa kijiografia, na uchambuzi wa hisia. Vipengele havitegemeani sana, hivyo kuruhusu mabadiliko katika kipengele kimoja na athari ndogo kwa sifa za jumla za mfumo. Inafaa hasa kwa hali zinazohusisha seti za data za mitandao ya kijamii na taarifa za mahali pa kijiografia ambazo hazifai kwa utafiti wetu.

Uwanja wa uchambuzi wa hisia umeshuhudia utafiti mpana, lakini mifumo ya uchambuzi wa hisia imepata umakini mdogo (Afia et al., 2018). Afia et al. (2018) wanashughulikia pengo hili kwa kuwasilisha muundo kamili ambao unashughulikia vipengele mbalimbali muhimu, ikiwa ni pamoja na upatikanaji wa data, usindikaji, uchambuzi, na uonyeshaji wa data kwa michoro (angalia Kielelezo 1). Mfumo huo unajumuisha kuchimbua, kuhifadhi, na kusambaza data katika upatikanaji wa data, usindikaji wa awali, usimamizi wa plugin katika usindikaji wa data, na kuchimbua hisia na mwelekeo wa hisia (chanya au hasi) katika uchambuzi wa data. Uonyeshaji wa data unatoa jukwaa la uonyeshaji wa data haraka.

p04-01.png

Mchoro 1: Mfumo wa Uchambuzi wa Hisia (Afia et al. 2018)

Tabaka la uratibu lina injini ya semantiki inayotegemea kanuni inayohusika na kugawa rasilimali bora kwa kila kazi ya uchambuzi wa hisia (kwenye kiwango cha vipengele) (Afia et al., 2018). Tofauti na miundo mingine, ambayo ni ya jumla, muundo huu umetengenezwa hasa kuchakata maudhui ya mitandao ya kijamii. Hata hivyo, una uwezo wa kubadilika ili kuchakata vyanzo vingine vya data pia.

## 3 Mbinu

Utafiti huu unalenga kutumia muundo wa uchambuzi wa hisia uliopo kwa mitandao ya kijamii ili kuchambua tofauti za hisia kati ya maudhui ya mitandao ya kijamii na data ya habari kutoka vyombo vikuu vya habari inayohusu uondoshaji wa wakazi. Ili kutimiza hilo, uchunguzi huo huchagua muundo uliobuniwa na Afia et al (2018) ambao unarahisisha hatua zote zinazohitajika ili kuchunguza hisia kwa kutumia data za mitandao ya kijamii. Hata hivyo, hali ya sasa ya fremu haitoshi kushughulikia kikamili swali la utafiti. Kwa hiyo, tumepanua muundo ili kujumuisha huduma za uchimbaji wa data kwa ajili ya data za tovuti au makala za habari mtandaoni na usimamizi wa programu-jalizi kwa ajili ya kuchambua tofauti kati ya data za mitandao ya kijamii na makala za habari mtandaoni. Sehemu zilizoongezwa zimeonyeshwa kwa rangi ya manjano katika Kielelezo 2.

p04-02.png

Kielelezo 2: Mfumo Uliopanuliwa wa Uchambuzi wa Hisia

Zaidi ya hayo, tunaangalia malengo ya utafiti yafuatayo ili hatimaye kujibu swali la utafiti:

Fanya uchambuzi wa kulinganisha wa njia za uchimbaji wa sifa ili kubaini mbinu yenye ufanisi zaidi na kuchagua mfano bora wa ujifunzaji wa mashine kwa utabiri wa hisia.

Panua mfumo uliopo ili kukubali seti nyingi za data zaidi ya data ya mitandao ya kijamii na kutumia mfumo huo kutabiri hisia kuhusu mada za uondoshaji wa watu kwenye ardhi na makazi nchini Afrika Kusini.

Tumia mbinu za takwimu kwenye hisia zilizotabiriwa kutambua tofauti kati ya makala za habari na twiti kuhusu mada zinazofanana za uondoshaji.

## 3.1 Upatikanaji wa Data

Muundo huo uliopanuliwa ulipendekezwa kufanya kazi kwa njia ifuatayo: Kwanza, makala za habari hukusanywa kwa kutumia uchimbaji wa data wa tovuti (dynamic web scraping) kwenye tovuti za habari za mtandaoni. Kwa takwimu za Twitter, tulitumia Twitter API kukusanya tweets kwa kutumia kipengele cha ukusanyaji wa takwimu za eneo la kijiografia na maneno muhimu maalum na hashtags (Mabokela & Schlippe, 2022). Tarehe za makala za habari na tweets zilizokusanywa zilianzia mwaka 2014 hadi 2020. Pia tulitumia mchakato wa kutambua lugha kuhakikisha kuwa data iliyokusanywa ilikuwa kwa Kiingereza. Tweet na makala ziligawanywa katika mada zao husika (yaani, hashtags). Tulitumia hashtags na maneno muhimu tu kukusanya mada za uondoshaji kutoka nyumbani na ardhi nchini Afrika Kusini.

## 3.2 Uchakataji wa awali wa data

Usindikaji wa awali wa data ni hatua muhimu katika kuandaa data iliyochukuliwa kwa ajili ya mifano ya uainishaji (Afia et al., 2018). Kwa sehemu ya mfumo uliopanuliwa wa utafiti huu, kwa ajili ya usindikaji wa awali, tulishirikisha kazi kadhaa, ikiwa ni pamoja na kubadilisha maandishi kuwa herufi ndogo, kuondoa URLs na vitambulisho vya HTML, utokenishaji, kurekebisha maneno yaliyoandikwa vibaya kwa kutumia kikagua tahajia, kuondoa maneno ya kuacha na nambari, ulemishaji wa maneno, kuondoa alama za swali na herufi maalum (ikiwa ni pamoja na emojis), na kutupa tweets na makala zilizorudiwa, huku pia tukiweka lebo za aina za maneno. Pia tulitafsiri lugha za ndani kuwa Kiingereza pale ambapo ilihitajika. Usambazaji wa seti za data zilizokusanywa umetolewa kwenye Jedwali 1.

Jedwali 1: Usambazaji wa seti za data zilizokusanywa: Tweets dhidi ya Makala za Habari.

p05-01.png

Kwa ujumla, tulikusanya tweets 6295 na makala za habari 116. Kisha, data iliyokusanywa iliwekwa katika hifadhidata ya Microsoft SQL server ili kurahisisha upatikanaji na usimamizi.

## 3.3 Ufafanuzi wa Data wa Otomatiki

Ili kuweka lebo kwa seti ya data kiotomatiki, mchanganyiko wa misamiati mitatu (3) ya hisia ya Kiingereza iliyopo kama vile AFFIN, Vader, na Senti-Strength ilitumika (Ribeiro et al., 2016). Ili kuamua lebo ya mwisho ya hisia kwa kila tweet, tulitumia sheria zifuatazo zilizotazamwa kwa makini zilizotolewa katika Jedwali 2. Msamiati wa hisia kila mmoja hutumika kwa seti mbili za data ili kuamua lebo za hisia na kisha sheria hutumika kuamua lebo ya mwisho ya hisia kwa kila tweet. Katika hali ambapo lebo zote mbili hasi na chanya zipo (Hasi + Chanya + Isiyoegemea upande wowote), inaonyesha hisia zinazokinzana. Kwa sababu hii, kanuni hutoa lebo isiyo na upande wowote kwa sababu hakuna hisia ya wazi inayotawala (Ribeiro et al., 2016).

Jedwali 2: Kanuni za Kuamua Hisia ya Mwisho kwa Habari za Twitter na Makala za Habari

p05-02.png

Kwa jumla, utetezi nyuma ya sheria hizi unalenga kutoa lebo za hisia zinazolingana na sahihi kwa sentensi kulingana na ushahidi wa pamoja kutoka kwa kamusi nyingi. Pia kuhakikisha kuwa lebo ya hisia iliyowekwa inalingana na nguvu ya hisia iliyoelezwa.

## 3.4 Mifano ya Ujifunzaji wa Mashine

Kisha, tulitumia zana za scikit-learn kujenga mifano yetu ya uainishaji wa hisia. Algoriti zilizotumika zilijumuisha NB RF, urejeleaji wa logistiki (LR), na SVM. NB, mfano rahisi wa uainishaji ulioanzishwa kwenye nadharia ya Bayes, ulitimizwa kupitia fomula ifuatayo.

p05-03.png

ambapo 𝑓(𝑥) = [Hasi, Chanya, au isiyoegemea upande] ikipewa seti ya sifa za makala/tweet (x<sub>i</sub>).

SVM inaweka mpaka wa uamuzi wa mstari kwa makundi tofauti (yaani, hasi, chanya, na isiyoegemea upande) ya hisia (Kirchner & Signorino, 2018). Mipaka ya uamuzi wa mstari hii imeundwa ili kuongeza upeo wa aina na hyperplane (Kirchner, A., na Signorino, 2018). Upeo huu unahakikisha kwamba kitu/elementi iliyowekwa mpya inagawanywa kwa usahihi. Wakati data haiwezi kutenganishwa kwa mstari, inabadilishwa kuwa na vipimo kubwa zaidi kwa kutumia kernel trick.

RF ni mfano wa uainishaji na urejeleaji unaosimamiwa ambao hutumia miti ya uamuzi zaidi ya moja kufanya utabiri (Song na Lu, 2015). Kila mti wa uamuzi unapewa sampuli ya seti ya mafunzo ya nasibu (Mulvenna, 2013). Miti ya uamuzi ya mfano ina viainishi vidogo vinavyosimamiwa ambavyo huchangia uamuzi wa mwisho, kwa kutumia mbinu ya kura ya wingi kwa lebo za kategoria (angalia Kielelezo 3). Kura ya wingi ina maana kwamba wakati kuna miti kumi ya uamuzi na nane ya miti 10 inaorodhesha tweet kama chanya, uainishaji huu huchukuliwa kama uainishaji wa mwisho.

p06-01.png

Picha 3: Mfumo wa Msitu wa Nasibu

Kwa miti ya uamuzi, tunatumia Kiashiria cha Gini (GI) kupima uwezekano kwamba kipengele (kikichaguliwa kwa nasibu) kimeainishwa vibaya (Zakariah, 2014). Kikundi (seti ya data) kinachukuliwa kuwa safi ikiwa vipengele vyote vya kikundi ni cha darasa moja. Kwa kuwa huo ni kipimo cha uwezekano, viwango huwa kati ya 0 hadi 1. Seti ya data yenye kiashiria cha gini cha sifuri inamaanisha kuwa vipengele vyote ndani ya seti ya data ni vya darasa moja (safi), na sehemu zote ziko katika makundi mbalimbali (isiyo safi). LR inajaribu kubadilisha vigeu tegemezi endelevu (vipengele) vya kazi (function) ya mstari kuwa thamani sawa za kategoria (lebo za hisia) kulingana na vigeu visivyotegemezi (tweets na makala ya habari).

## 3.5 Uchambuzi wa Data

Katika utafiti huu, tumetumia jaribio la chi-square lililojulikana vizuri, njia ya takwimu yenye msingi thabiti wa kinadharia, ili kubaini tofauti ndani ya seti yetu ya data. Jaribio la chi-square limepata matumizi mengi katika uwanja mbalimbali, ikiwemo sayansi za jamii, utafiti wa soko, na epidemiolojia. Kukubalika kwake kwa upana hufanya iwe inafaa kwa kugundua upendeleo kati ya seti mbili za data, na kuifanya kuwa na thamani kwa kupima nadharia na kujenga vipindi vya kuaminika kwa data ya kategoria. Takwimu za chi-square zinahusisha kulinganisha masafa yaliyoonekana na masafa yanayotarajiwa chini ya nadharia sifuri, na kutoa ufahamu muhimu kuhusu tofauti na uhusiano ndani ya data. (Franke et al., 2012). Takwimu za chi-square zinatumika katika utafiti huu kwa sababu zifuatazo:

Uchunguzi wa nadharia: Jaribio la chi-square linatuwezesha kuchunguza nadharia ya sifuri, ambayo inadhani hakuna upendeleo wala uhusiano kati ya seti za data.

Kwa kulinganisha hesabu ya chi-square na thamani za mpaka au kuhesabu thamani ya p inayohusiana, tunaweza kufanya uamuzi wenye msingi kuhusu kukataa au kukubali nadharia sifuri, na hivyo kuamua kuwepo au kutokuwepo kwa upendeleo.

Unyumbufu katika makundi: Jaribio la chi-square linatumika katika hali ambapo makundi yanayolinganishwa yanaweza kuwa na madaraja mengi (Franke et al., 2012). Inaruhusu kufikia uwiano au masafa kwa wakati mmoja kwenye aina mbalimbali, ikiruhusu uchambuzi kamili wa upendeleo.

Katika kesi yetu, tuna seti mbili za data zenye lebo za darasa nyingi.

## 4 Mpangilio wa Majaribio

Baada ya kufunza algoriti, tulithibitisha usahihi kwa kutumia seti ya data ya majaribio. Mbinu za usindikaji wa awali zilitumika kuhakikisha ubora wa data, na uchimbaji wa sifa ulitumia mbinu za N-gramu na TF-IDF kukamata muundo na habari muhimu kutoka kwenye maandishi. Baadaye, data ziligawanywa katika mafunzo (70% - tweets 4406 na makala za habari 81) na seti za data za kupima (30% - tweets 1889 na makala za habari 35) ili kujiandaa kwa matumizi ya mbinu zilizosimamiwa. Mifano iliyochaguliwa ilitathminiwa kwa kutumia vipimo vya kawaida na uthibitishaji mtambuka wa K-Fold wenye matabaka, wenye mikunjo 10 ili kutathmini utendaji wake.

Ili kuthibitisha utendaji wa algoriti (SVM, LR, RF na NB), vigezo vya tathmini vifuatavyo pamoja na matriksi ya kuchanganyikiwa:

TP = True Positive (Correct Classification)

FP = False Positive (Incorrect Classification)

TN = True Negative (Correct Classification)

FN = False Negative (Incorrect Classification)

Kwa kutumia vipimo vilivyofafanuliwa hapo juu, pia tunapima usahihi wa mifumo ya uainishaji kama ifuatavyo:

p07-01.png

## 5 Matokeo na Mjadala

## 5.1 Matokeo

Jumla ya mchanganyiko wa majaribio 16 yalifanyika. Majaribio hayo yalifanywa kuhusu utekelezaji wa malengo yafuatayo: Kulinganisha na kuamua njia bora ya uchimbaji wa sifa na uainishaji wa hisia. Tulitumia n-gramu (usahihi wa wastani wa 95%) kufanya vizuri zaidi kuliko TF-IDF (usahihi wa wastani wa 73%) kwa makala za habari na twiti. Thamani zilizokithiri ziliondolewa kwa kutumia Kanuni ya Masafa ya Robo ya Kati 1.5 (IQR). Matokeo ya jumla yako kwenye Jedwali 3 katika Kiambatisho A.

Pili, tulihitaji kuamua mfano bora wa ujifunzaji wa mashine kwa ajili ya uainishaji wa hisia. Jaribio la chini hapa linaonyesha matokeo ya mifano minne ya ujifunzaji wa mashine iliyolinganishwa. SVM ndiyo kiainishi bora zaidi kwa usahihi wa wastani uliogawanywa kwa makundi (96%) ingawa RF pia ilifanya kazi vizuri kidogo katika majaribio yote (Tazama Kielelezo 4 na Jedwali 6).

p07-02.png

Kielelezo 4: Ulinganisho wa Mifano ya Mashine

Hatimaye, tunatumia mbinu za takwimu juu ya hisia zilizotabiriwa ili kubaini kama kuna tofauti kati ya makala za habari na tweets juu ya mada hiyo hiyo ya kufukuzwa. Ili kupima kwa kiasi upendeleo kati ya seti mbili (makala za habari na tweets) za hisia (hasi, chanya, na isiyoegemea upande wowote), mtihani wa mbinu ya takwimu, mtihani wa chi-square, hutumika kuamua ikiwa kuna tofauti kubwa katika viwango vya hisia kati ya seti mbili za data. Seti ya data ifuatayo (Jedwali 1) inatumika.

Ili kufanya jaribio la chi-square la kutotegemeana, tunahitaji kuweka nadharia za sifuri na mbadala:

Nadharia Sifuri (H0): Hakuna upendeleo kuhusu usambazaji wa hisia kati ya makala na twiti.

Nadharia mbadala (H<sub>1</sub>): Kuna upendeleo kati ya makala ya habari na tweets kuhusu usambazaji wa hisia.

Ili kuhesabu jaribio la chi-square, tunafuata hatua hizi: Hatua ya 1: Kuweka jedwali la mwingiliano.

Jedwali 3: Thamani za jedwali la mwingiliano

p07-03.png

Hatua ya 2: Tunahesabu masafa yanayotarajiwa kwa kila seli. Ili kuhesabu masafa yanayotarajiwa, fomula ifuatayo hutumika: Masafa Yanayotarajiwa = (jumla_ya_safu * jumla_ya_nguzo) / jumla_kuu.

Jedwali 4: Masafa yanayotarajiwa

p07-04.png

Hatua ya 3: Hesabu takwimu za majaribio ya chi-square. Takwimu ya mtihani wa chi-square inaweza kuhesabiwa kwa kutumia fomula: Chi-square = Σ ((Kiwango kilichotazamwa - Kiwango kilichotarajiwa) 2 / Kiwango kilichotarajiwa)

Jedwali 5: Thamani za fomula ya Chi-square

p07-05.png

p08-01.png

Kisha, tunajumlisha thamani zilizokadiriwa kwa kila kundi tunalopata thamani ya Chi-square iliyo sawa na 19,74.

Hatua 4: Sasa, tunaamua kiwango cha uhuru (df).

p08-02.png

Hatua ya 5: Kuamua thamani ya p.

Ili kukokotoa thamani ya p kwa jaribio la chi-square, tunapima uwezekano wa kupata takwimu za jaribio la chi-square zilizokithiri sawa na au zaidi ya thamani iliyokokotolewa chini ya nadharia sifuri. Katika kesi hii, hesabu ya takwimu ya mtihani wa chi-square ni 19.74, na digrii za uhuru ni df = 2.

Ili kupata thamani ya p, tunaangalia jedwali la usambazaji wa chi-square kwa kutumia digrii zilizotolewa za uhuru. Uwezekano wa jumla unaohusiana na takwimu za jaribio la chi-square zilizohesabiwa (19.74) na df = 2 umepatikana kuwa 0.99. Kwa hivyo, thamani ya p ni 1 - 0.99 = 0.01.

Kwa kuwa p-value (0.01) ni ndogo kuliko kiwango cha umuhimu kilichochaguliwa (0.05), tunakataa nadharia sifuri. Hii inaonyesha kuwa data iliyotazamwa ina uhusiano wenye umuhimu wa kitakwimu, na tunaweza kuhitimisha kuwa vigezo vinavyopimwa havijitegemei (vinategemeana) katika idadi ya jumla (populesheni).

## 5.2 Mjadala

Katika sehemu hii, matokeo yanaelezewa, kuchambuliwa, na kutafsiriwa. Mfumo wa hisia uliotangazwa na Afia et al. (2018) ulipendekezwa awali ili kushughulikia seti za data za mitandao ya kijamii. Ilipanuliwa kwa mafanikio ili kushughulikia chanzo kingine cha habari: makala za habari za mtandaoni. Zaidi ya hayo, sehemu ya uchambuzi wa data ilifanya mifumo 16 ya ujifunzaji wa mashine kutabiri hisia kwenye mada za uondoshaji kama ilivyonyeshwa kwenye Jedwali 6.

Wakati wa kulinganisha mbinu za uchimbaji wa sifa katika vipimo tofauti (seti za data na mbinu za ujifunzaji wa mashine), hakuna mfano mmoja unaofanya vizuri kwa uthabiti. Matokeo, hata hivyo, yanaonyesha wazi kwamba mbinu ya uchimbaji wa sifa ya N-gramu inafanya kazi vizuri zaidi kuliko mbinu ya TF-IDF. Matokeo yanaashiria kwamba uchimbaji wa sifa wa N-gramu ulifanya kazi vizuri kwa uthabiti katika seti zote mbili za data (makala na twiti), na kufikia usahihi wa juu kwa mifano mingi ya ujifunzaji wa mashine.

Jedwali 6: Matokeo ya uainishaji wa hisia kwa kutumia N-gramu na TF-IDF kwa makala za habari na tweets.

p08-03.png

Kwa uwakilishi wa n-gramu, SVM inafanya kazi vizuri kwa uthabiti katika Makala na Twiti zote, ikifikia usahihi wa juu zaidi, na thamani za 96-97%. RF na LR zinafuata karibu nyuma, na usahihi unaotoka kati ya 92-96%. Hata hivyo, NB inafanya kazi chini sana, ikifikia usahihi wa 39-95%. Kwa upande mwingine, kwa uwakilishi wa TF-IDF, matokeo hutofautiana. Tena, SVM na RF zinafanya kazi vizuri katika aina zote mbili za data, zikifikia usahihi wa juu (96-96% kwa SVM na 96-96% kwa RF), huku LR ikiendelea na usahihi wa wastani (92-92%). Kwa upande ule mwingine, NB hufanya kazi kwa kiwango cha chini sana, karibu asilimia 39 kwa usahihi, bila kujali aina ya data. SVM inaonekana kuwa inafanya vizuri kwa uthabiti katika uwakilishi wote wa sifa na aina za data, wakati LR na RF pia ni wagombea wenye nguvu. Hata hivyo, NB inajitahidi kufikia usahihi wa juu katika matukio mengi. Matokeo haya yanapendekeza kwamba uchaguzi wa uwakilishi wa sifa (N-gramu au TF-IDF) na uteuzi wa mfano wa kujifunza kwa mashine una athari kubwa kwa usahihi wa uainishaji.

Vile vile, wakati wa kulinganisha mifano ya ujifunzaji wa mashine katika vipimo tofauti (seti za data na njia ya uchimbaji wa sifa), hakuna mfano mmoja unaofanya vizuri kwa uthabiti; hata hivyo, kutoka kwa mtazamo wa jumla, SVM ni bora zaidi kuliko mifano mingine. Utendaji bora wa SVM vilevile uliripotiwa na Malhar & Guddeti (2014) katika uthibitishaji wa matokeo ya uchaguzi na Al-Sarraj & Lubbad (2018) katika kugundua upendeleo katika vyombo vya habari vya Magharibi.

Ingawa takwimu za kutosha zilikusanywa kwa ajili ya dataset ya Twitter, dataset iliyokusanywa kwa ajili ya makala za habari za mtandaoni haikutosha. Pamoja na upungufu huu, data ya kutosha iliandaliwa kwa ajili ya dataset ya Twitter, lakini hisia hazikusambazwa sawa. Matokeo bado yanakubalika, hata hivyo, kwa sababu mifumo haikukosa kufaa kwa kiasi kikubwa, yaani, mfumo ulifanya kazi vizuri kwa usawa katika vipande 10 vya K-folds vilivyotengwa kwa usawa. Zaidi ya hayo, mfumo wa hisia uliochaguliwa na Afia et al. (2018) unaweza pia kushughulikia seti za data zisizo na uwiano.

Hatimaye, mtihani wa Chi-Squared ulitumika kama mbinu ya takwimu ili kugundua tofauti kati ya makala za habari na tweets juu ya mada moja ya kufukuzwa. Nadharia ya sifuri (H<sub>0</sub>) ilikataliwa kwa sababu thamani ya p iliyokokotolewa (0,01) ilikuwa chini ya kiwango cha umuhimu cha 0,05. Hii p-value inaonyesha upendeleo kati ya makala ya habari na tweets kuhusu usambazaji wa hisia, na upendeleo huu si kutokana na bahati. Swali la utafiti linashughulikia jinsi mfumo wa uchambuzi wa hisia uliopo wa Afia et al. (2018) unavyoweza kutumika kwa ufanisi kuchambua tofauti za hisia katika kuripoti masuala ya kijamii (maudhui ya kufukuzwa) kati ya data za mitandao ya kijamii na data za habari za kawaida. Malengo yetu yanahusisha kutathmini njia mbalimbali za uchimbaji wa sifa na mifano ya ujifunzaji wa mashine katika utabiri wa hisia. Matokeo yanajibu swali la utafiti kwa njia ifuatayo: (1) uthabiti wa njia ya uchimbaji wa sifa ya N-grams katika kuishinda TF-IDF, na kuonyesha usahihi wa juu katika seti za data. Hasa, (2) SVM inatoka kama mfano wenye ufanisi wa kudumu, na kuthibitisha matokeo kutoka kwa utafiti mwingine. Pamoja na upungufu wa seti ya data, mifano hufanya vizuri, na muundo wa hisia uliochaguliwa unaweza kuhimili seti isiyo na usawa ya data. Zaidi ya hayo, (3) jaribio la Chi-squared linafunua tofauti kubwa za usambazaji wa hisia kati ya makala za habari na twiti juu ya mada zinazofanana za uondoshaji, na kuangazia umuhimu wa kuzingatia jinsi vyanzo tofauti vinavyoweza kuathiri ripoti za masuala ya kijamii.

Hatimaye, tumeshughulikia kwa ufanisi swali la utafiti na malengo, kutupa mwanga juu ya kutofautiana kwa hisia katika kuripoti masuala ya kijamii na kuthibitisha matumizi ya muundo wa hisia kwa seti mbalimbali za data. Utafiti pia kwa ufanisi unaunganisha uchambuzi wa kompyuta na utaalamu wa sayansi ya kijamii, kuzalisha uelewa kamili wa kutofautiana kwa hisia katika kuripoti masuala ya kijamii katika majukwaa mbalimbali.

## 6 Hitimisho

Utafiti huu ulijenga seti mbili tofauti za takwimu za uchambuzi wa hisia kwa kutumia tweets za Twitter na makala za habari za mtandaoni, na kupanua muundo wa uchambuzi wa hisia za mitandao ya kijamii uliopendekezwa na Afia et al. (2018). Mfumo wa SVM ulifanya vizuri zaidi kuliko njia nyingine, na N-grams zikiwa ni mbinu bora zaidi ya uchimbaji wa sifa. Uchambuzi ulionyesha tofauti kubwa katika usambazaji wa hisia kati ya twiti na makala za habari kuhusu mada za uondoshaji, ikionyesha uwepo wa upendeleo. Mfumo huu unashughulikia vipengele mbalimbali vya upatikanaji wa data, usindikaji wa awali, usindikaji, na uchambuzi, na kutoa jukwaa imara kwa kazi za uchambuzi wa hisia. Katika siku zijazo, tunaweza kuchunguza mifumo isiyoegemea lugha ili kutatua changamoto ya maudhui ya lugha nyingi katika uchambuzi wa hisia. Kwa kuwa mifano ya lugha iliyofunzwa mapema inahitaji data nyingi na rasilimali za kompyuta, kuchunguza njia za kutumia uwezo wao wakati wa kuboresha matumizi ya rasilimali kunaweza kuboresha usahihi wa uchambuzi wa hisia na ufanisi kwa mifano iliyotafitiwa vizuri.

## Shukrani

Tunatoa shukrani zetu za dhati kwa wale wote waliochangia kukamilika kwa mafanikio ya utafiti huu. Kwanza na zaidi, tunaonyesha tashakrani zetu za dhati kwa wahakiki na washauri kwa mwongozo wao, msaada wao, na maoni yao yenye thamani sana wakati wote wa mradi wa utafiti. Mwisho, tunatambua msaada wa NRF BAAP kwa kufadhili mradi huu wa utafiti.

## Marejeo

Afia, A. E., Chiheb, R., Faizi, R., & Haddaoui, B. E. (2018), "Toward a Sentiment Analysis Framework for Social Media", Association for Computing Machinery, pp.1–5.

Al-Shabi, M. A. (2020), "Evaluating the Performance of the most important lexicons used to sentiment analysis and opinions", International Journal of Computer Science and Network Security, pp. 51-57.

Barnaghi, P., Breslin, J. G., & Ghaffari, P. (2016), Opinion mining and sentiment polarity on Twitter and correlation between events and sentiment. IEEE Second International Conference on Big Data Computing Service and Applications (Big data service), pp.1-6.

Beukes, S. (2017), "An Exploration of the Role of Twitter in the Discourse Around Race in South Africa: Using the #Feesmustfall Movement as a Pivot for Discussion". Mediarep.org, pp.195-210.

Bosch, T. (2016). "Twitter activism and youth in South Africa: the case of #rhodesmustfall". Information, Communication & Society, pp.1-12.

Bosch, T. (2016), "Twitter and Participatory Citizenship: #feesmustfall in South Africa", Digital Activism in the Social Media Era, pp. 159-173.

Bosch, T., & Mutsvairo, B. (2017), "Pictures, Protests and Politics: Mapping Twitter Images during South Africa's Fees Must Fall Campaign", African Journalism Studies, pp.71-89.

Devika, M. D., Sunitha, C., & Ganesh, A. (2016), "Sentiment analysis: a comparative study on different approaches," Procedia Computer Science, Vol. 87, pp. 44-49.

Choy, M., Cheong, M. L., Laik, M. N., & Shung, K. P. (2011). "A sentiment analysis of Singapore Presidential Election 2011 using Twitter data with census correction". Arxiv.org, pp.1-11.

Díaz-Martins, A., Menéndez, H., & Suplet, M. R. (2015). "Using Twitter to Engage with Customers: A Data Mining Approach". Internet Research, pp.416-434.

du Plessis, J. (2005). "The growing problem of forced evictions and the crucial importance of community-based, locally appropriate alternatives", Environment and Urbanisation, pp. 123-133.

Franke, T. and Ho, T. and Christie, C. (2012). "The Chi-Square Test Often Used and More Often Misinterpreted", American Journal of Evaluation, Vol. 33, pp.448-458.

Grefenstette, G., Qu, Y., Shanahan, J. G., & Evans, D. A. (2004), "Coupling niche browsers and affect analysis for an opinion mining application", Proceedings of Recherche d'Information Assistée par Ordinateur (RIAO), pp. 186–194.

Huchzermeyer, M. (2003). "Housing rights in South Africa: Invasions, evictions, the media, and the courts in the cases of Grootboom, Alexandra, and Bredell", In Urban Forum, Vol. 14, No. 1, pp. 80-107.

Hamborg, F., Donnay, K., & Gipp, B. (2019). Automated identification of media bias in news articles: an interdisciplinary literature review. International Journal on Digital Libraries, 20(4), pp. 391-415.

Hamborg, F. (2020). "Media Bias, the Social Sciences, and NLP: Automating Frame Analyses to Identify Bias by Word Choice and Labeling". Annual Meeting of the Association for Computational Linguistics., pp. 79-87

Karpurapu, B. S., & Jololian, L. (2017). "A Framework for Social Network Sentiment Analysis Using Big Data Analytics", Big Data and Visual Analytics, pp. 203-217.

Kirchner, A., and Signorino C. S., (2018), "Using Support Vector Machines for Survey Research." Survey Practice, Vol. 11, No. 1, pp. 1-10 Mabokela K. R., Celik T. and Raborife M, (2023), "Multilingual Sentiment Analysis for Under-Resourced Languages: A Systematic Review of the Landscape", In IEEE Access, vol. 11, pp. 15996-16020

Mabokela, K.R., Schlippe, T. (2022). "AI for Social Good: Sentiment Analysis to Detect Social Challenges in South Africa". In: Pillay, A., Jembere, E., Gerber, A. (eds), Artificial Intelligence Research. SACAIR 2022. Communications in Computer and Information Science, vol.1734. Springer. pp. 309-322.

Malhar, A., & Guddeti, R. M, (2014), "Influence Factor Based Opinion Mining of Twitter Data Using Supervised Learning, Sixth International Conference on Communication Systems and Networks (COMSNETS), pp.1-8.

Marques-Lucena, C., Fonseca, J., Grilo, A., JardimGonçalves, R., & Sarraipa, J. (2014). Framework for Customers' Sentiment Analysis. Intelligent Systems, pp. 849-860.

Muller, G. (2013). "The Legal-Historical Context of Urban. Fundamental, pp. 367-396.

Muller, G., & Alimohammadi, E. (2019). "The illegal eviction of undocumented foreigners from South Africa", African Human Rights Law Journal, pp. 793-818.

Mulvenna, M. D., Baumgarten, M., & Rooney, N. (2013). "Keyword-based classifier sentiment mining using Twitter, International Journal of Ambient Computing and Intelligence, pp.56-69.

Nadeem, M. U., & Raza S. (2021), "Detecting Biasin News Articles using NLP Models", Stanford CS224N Natural Language Processing with Deep Learning, pp. 1-7

Olugbara, O. O., & Zvarevashe, K. (2018). A "Framework for Sentiment Analysis with Opinion Mining of Hotel Reviews", Conference on Information Communications Technology and Society, pp. 1-4.

Park, S., Kang, S., Chung, S., & Song, J. (2009). "NewsCube: delivering multiple aspects of news to mitigate media bias", In Proceedings of the SIGCHI conference on human factors in computing systems, pp. 443-452.

Rawat, S., & Vadivu, G. (2022). "Media Bias Detection Using Sentimental Analysis and Clustering Algorithms", In Proceedings of International Conference on Deep Learning, Computing and Intelligence (ICDCI), pp. 485-494.

Ribeiro, F. N., Araújo, M., Gonçalves, P. et al. (2016). "SentiBench - a benchmark comparison of state-of-the-practice sentiment analysis methods", EPJ Data Science, Vol. 5, No. 23, pp.1-23

Saez-Trumper, D., Castillo, C., & Lalmas, M. (2013). "Social media news communities: gatekeeping, coverage, and statement bias". In Proceedings of the 22nd ACM International Conference on Information & Knowledge Management, (pp. 1679-1684).

Shikomba, M. T., Suresh, N., Hashiyana, V., Nelulu, J., & Sverdlik, W. (2021), "Correlation of Sentiment Analysis between Tweets and Newspaper Headlines Using NLP". In Proceedings of the International Conference on Data Science, Machine Learning and Artificial Intelligence, pp. 13-19.

Song Y. Y. and Lu Y. (2015). "Decision tree methods: applications for classification and prediction", Shanghai Arch Psychiatry", Vol. 27, No. 2, pp.130–135.

Thomsen, T. (2018). Do media companies drive bias? using sentiment analysis to measure media bias in newspaper tweets. Masters Dissertation, Johns Hopkins University.

Wang, Y., & Mark, G. (2013), "Trust in online news: Comparing social media and official media use by Chinese citizens", In Proceedings of the 2013 conference on Computer supported cooperative work, pp. 599-610.

Younus, A., Qureshi, M. A., Kingrani, S. K., Saeed, M., Touheed, N., O'Riordan, C., & Gabriella, P. (2012, April). "Investigating bias in traditional media through social media", In Proceedings of the 21st International Conference on World Wide Web, pp. 643-644.
