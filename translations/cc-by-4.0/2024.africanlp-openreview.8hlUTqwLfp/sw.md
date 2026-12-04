> Machine translation (sw) of "Geo-Semantic Analysis of Medical Research Trends in Nigeria" by Ahmad Ibrahim Ismail, Anthony Soronnadi, Olubayo Adekanbi, Bashirudeen Ibrahim, David Akanji, https://openreview.net/forum?id=8hlUTqwLfp, licensed Creative Commons Attribution 4.0 International (https://creativecommons.org/licenses/by/4.0/). Translation by Ernst van Gassen (Arktos AI Lab), made with open models (fix-deepseek-v4-pro, fix-qwen3.5-397b, glossary, madlad-7b, opus-mt, qwen3.6-27b); checked against the original by automated review, and sentences with errors were replaced by another open-model translation; not reviewed by a human; changes were made.

## UCHAMBUZI WA KIJIOGRAFIA-SEMANTIKI WA MWENENDO WA UTAFITI WA MATIBABU NCHINI NIGERIA

Ahmad Ibrahim Ismail, Anthony Soronnadi, Olubayo Adekanbi, Bashirudeen Ibrahim, David Akanji

**Taasisi**  
Ahmad Ibrahim Ismail, Anthony Soronnadi, Olubayo Adekanbi, Bashirudeen Ibrahim  
& David Akanji  
Data Science Nigeria (DSN),  
Lagos, Nigeria.  


## MUHTASARI

Katika muktadha wa mazingira ya afya ya kimataifa yanayobadilika kwa kasi, utafiti huu unalenga kuangazia maeneo makuu na utata wa kikanda wa utafiti wa matibabu nchini Nigeria. Inashughulikia hitaji muhimu la kuoanisha utafiti wa kimatibabu na sera za afya, ikijibu mahitaji yanayobadilika ya kiafya ya wakazi mbalimbali wa Nigeria. Kwa kutumia mbinu ya Kisemantiki-kijiografia, utafiti huu unaunganisha Uchambuzi wa Kijiografia na uwezo wa hali ya juu wa Uchakataji wa Lugha Asilia. Njia hii ilitumika kuchambua na kuelewa kwa picha mienendo ya mandhari na jiografia ya utafiti wa matibabu wa Nigeria kulingana na makala kutoka kwenye hifadhidata ya PubMed. Utafiti huo uligundua malengo tofauti ya kikanda na mitandao ya ushirikiano katika utafiti wa matibabu, na kusisitiza umuhimu wa kuunganisha juhudi za utafiti na changamoto za afya zinazoenea. Utafiti huo ulibaini kuwa changamoto zinazoibuka kama vile COVID-19 na tafiti za kiepidemiolojia zinapata umakini wa kutosha, huku changamoto za afya zinazoenea kama vile bima ya afya na magonjwa ya kitropiki yaliyoachwa nyuma zikiwa katika mwisho wa kupungua kwa maslahi ya utafiti. Matokeo haya hutoa mpango wa kuboresha ufanisi wa utafiti wa matibabu na sera ya afya nchini Nigeria, kutoa ufahamu muhimu kwa ajili ya mipango ya kimkakati na ugawaji wa rasilimali katika sekta ya afya. Zaidi ya hayo, mbinu hii ya ubunifu inaonyesha uwezekano na thamani ya kuunganisha NLP na uchambuzi wa kijiografia katika utafiti wa matibabu. Inafungua njia mpya kwa nchi zenye mapato ya chini na ya kati ili kupata ufahamu na kuboresha mikakati yao ya kupanga huduma za afya kwa kutumia data kutoka kwa vyanzo visivyo na muundo.

## 1 UTANGULIZI

Kuongezeka kwa haja ya suluhisho za afya, pamoja na maendeleo ya kiteknolojia, kumesababisha upanuzi wa utafiti wa matibabu katika nyakati za kisasa, na kusababisha kuundwa kwa hifadhi kubwa ya maarifa ya kisayansi (Harrison & Sidey-Gibbons, 2021). Hii imetoa fursa kwa watafiti na wabunifu kutumia vyanzo hivi kwa matumizi mbalimbali, na pia baadhi ya changamoto kwa watafiti wanaotafuta kuelewa mazingira haya yanayobadilika haraka, kwa mfano, ukosefu wa uwakilishi kwa baadhi ya kazi zilizochapishwa ndani ya nchi. Utafiti huu unaanza uchunguzi wa kibunifu wa lengo la utafiti katika mazingira ya matibabu ya Nigeria, ambapo changamoto za kipekee za kijamii, kiuchumi na kiafya mara nyingi huunda mienendo ya utafiti wa matibabu.

Utafiti huu unaunganisha mchanganyiko wa kipekee wa uvunaji wa jadi wa data kwenye mtandao, semantiki za kijiografia, na uwanja unaoendelea kukua wa Uchakataji wa Lugha Asilia (NLP) ili kuchunguza kwa kina hifadhidata kubwa ya PubMed Central kwa madhumuni ya kutoa, kuchambua na kuelewa usambazaji wa kijiografia na mkusanyiko wa kimaudhui wa utafiti wa matibabu nchini Nigeria. Semantiki ya kijiografia (Geo-semantics) ni uwanja unaolenga katika uwakilishi wa huluki za kijiografia katika matumizi ya utambuzi na ya kidijitali. Inalenga kuboresha kubuni na ushirikiano wa mifumo ya habari za kijiografia (GIS) na kusaidia mwingiliano wa mtumiaji katika kushughulikia data kubwa ya kijiografia na maandishi yasiyo na muundo kupitia mbinu za hali ya juu kama vile usindikaji wa lugha ya asili (Hu, 2018). Kubadilisha data isiyo na muundo (k.m., makala za utafiti) kuwa taarifa iliyo na muundo wa kijiografia inahusisha utambuzi wa toponimi kwa kutumia Utambuzi wa Huluki Zenye Majina (NER) na ufumbuzi wa toponimi kwa kutumia zana za usimbaji kijiografia. Mchakato huu hutoa utambulisho wa kijiografia (longitudo na latitudo) wa maeneo yaliyotolewa, ambao utafiti huu uliutumia kuchunguza lengo la utafiti wa matibabu nchini Nigeria.

## 2 KAZI ZINAZOHUSIANA

Kazi nyingi za utafiti zimetumia mbinu tofauti za NLP na uchambuzi wa kijiografia ili kutathmini na kutoa ufahamu kutoka kwa data isiyo na muundo inayopatikana wazi. Uchambuzi wa machapisho wa NLP katika utafiti wa matibabu uliripoti kiwango cha ukuaji wa kila mwaka cha asilimia 18.3 kwa matumizi ya mbinu za NLP katika utafiti wa matibabu kati ya 2007 na 2016 (Chen et al., 2018). Hii inasisitiza fursa kubwa ambazo mbinu na matumizi ya NLP yanatoa kwa usindikaji wa habari za matibabu. Utafiti ulitumia mbinu za NLP kufanya uchambuzi wa hisia kulingana na kamusi wa dawa zilizochaguliwa kwa kutumia data iliyokusanywa kutoka kwa tovuti za ukaguzi wa dawa (Harrison & Sidey-Gibbons, 2021). Wakati utafiti hautumii habari za kijiografia, ilionyesha uchambuzi kamili wa data ya matibabu isiyo na muundo kwa kutumia NLP. Watafiti walitumia Bidirectional Encoder Representations from Transformers (BERT), modeli mashuhuri ya NLP, na uchambuzi wa maudhui ya kimaelezo pamoja na uigaji wa mfululizo wa muda wa kijiografia nchini Marekani (US) ili kuchambua hisia za umma kwenye mitandao ya kijamii kuhusu chanjo ya COVID-19 na muundo wao wa kijiografia (Ye et al., 2023). Utafiti huo uliripoti jinsi maoni kuhusu chanjo ya COVID-19 yalivyobadilika kwa muda katika maeneo tofauti na kuonyesha uwezekano wa mtiririko wa uchambuzi unaojumuisha modeli zilizowezeshwa na NLP, mfululizo wa wakati, na uchambuzi wa kijiografia ili kuwezesha uchambuzi wa wakati halisi, wa kiwango kikubwa, na wa kuaminika ambao unaweza kushughulikia wasiwasi wa afya ya umma na kutoa misingi ya sera za afya zinazoongozwa na data na mikakati ya mawasiliano.

Kazi hii inalenga kujenga juu ya haya ili kutoa muhtasari mpana wa kijiografia wa utafiti wa matibabu nchini Nigeria kwa kutumia makala za utafiti wa upatikanaji wa wazi ili kutoa mtazamo mpya juu ya hali ya sasa na mwelekeo wa baadaye wa utafiti wa matibabu nchini Nigeria. Lengo lake ni kuwezesha mkakati madhubuti na wa ufanisi zaidi wa huduma za afya na utungaji wa sera katika taifa lenye utofauti kama Nigeria.

## 3 MBINU YA UTAFITI

Utafiti huu uliunganisha uchakataji wa lugha asilia (NLP) na uchambuzi wa kichunguzi wa data za kijiografia ili kuchunguza lengo la utafiti wa kimatibabu kutoka kwa makala asilia za utafiti zenye vitambulisho vya upatikanaji wa wazi kwenye PubMed Central.

## 3.1 UKUSANYAJI WA DATA

PubMed Central ni hifadhidata ya bure ya maandishi kamili ya majarida ya biolojia ya matibabu na sayansi ya maisha. Ni mojawapo ya hazina kubwa zaidi za utafiti wa kidijitali duniani, inayodumishwa na Kituo cha Kitaifa cha Taarifa za Bayoteknolojia (NCBI). Kipengele cha utafutaji wa kina cha tovuti kilitumika kutafuta makala zinazotaja "Nigeria" na kuchujwa kwa Januari 2022 hadi Novemba 2023. Muda huu ulichaguliwa kwa sababu ya rasilimali na muda mdogo, kwani idadi ya faili za kupakua inaongezeka kwa kasi na kila mwaka. Matokeo ya kichujio yalihifadhiwa katika umbizo la PubMed, ambalo lingeweza kuulizwa kwa taarifa zote kuhusu makala isipokuwa maandishi kamili. Moduli ya 'biopython' ilitumika kuuliza faili iliyopakuliwa ili kutoa PMIDs za makala, PMCID, jina na muhtasari ambazo zilihifadhiwa katika muundo wa data kwa kutumia moduli ya 'pandas'. PMCID ilitumika kisha kukusanya kila makala katika muundo wa PDF. Maktaba ya Python "PyPDF2" ilitumiwa kutoa maandishi kamili kutoka kwenye PDF zote za makala zilizopakuliwa na kuyaweka katika hati tofauti za maandishi zilizotambuliwa kwa PMCID zao.

## 3.2 MAANDALIZI YA DATA

Ili kutoa eneo la utafiti, mbinu ya utafiti iliulizwa kwa ajili ya kutajwa kwa maeneo katika sehemu ya mbinu ya kila makala. Njia hii kwa ufanisi ilichuja aina nyingine za makala za utafiti kama vile maoni, barua kwa Wahariri, Ripoti za Mkutano n.k. (ambazo kwa kawaida hazikuwa na sehemu ya "Methodolojia"), huku pia ikiondoa maeneo yaliyotajwa katika utangulizi na tathmini za fasihi.

Utambuzi wa Huluki Zenye Majina na Urejeshaji wa Habari: "WikiNEuRal", modeli mpya ya NER iliyotumia usanifu wa BERT ya lugha nyingi kutofautisha huluki zenye majina na dhana, kuhalalisha vidokezo, na kugundua vidokezo, ilitumika kutoa maeneo kutoka kwa mbinu za utafiti (Tedeschi et al., 2021).

Maeneo yaliyochimbuliwa yaliongezwa kwenye seti ya data iliyokuwa na habari juu ya makala hizo. Vitambulisho viliundwa kwa mikono na kukabidhiwa na timu ya utafiti ili kunasa maeneo ya matibabu au malengo ya kazi ya utafiti ili kupata malengo ya utafiti. Lebo hizi zinaelezewa kwenye Jedwali 1 hapa chini:

Jedwali 1: Ufafanuzi wa Aina za Utafiti.

p03-01.png

p04-01.png

Kielelezo 1: Mchoro wa Mtiririko wa Utafiti

## Geoparsing: Hii inahusisha hatua mbili:

1. Utambuaji wa majina ya maeneo: Baada ya kutoa maeneo kwa kutumia modeli ya NER, seti ya data iliyo na majimbo, miji mikuu, na miji mikubwa nchini pia ilitumika kuyachuja. Hatua hii ilikuwa muhimu ili kuhakikisha kwamba msisitizo juu ya 'Nigeria' uliendelea, na maeneo yote yasiyohusiana yaliondolewa.

2. Ufumbuzi wa Majina ya Mahali: Moduli ya 'geocoder' ya Python ilitumika kufanya usimbaji wa kijiografia kwa maeneo yaliyotambuliwa. Hilo liliweza kutatua karibu miji yote na maeneo yote ya jiji katika data hiyo. Mengine yalifanywa kwa mkono kwa kutumia muktadha zaidi wa mahali kupitia tovuti ya ramani za Google.

## 3.3 UCHAMBUZI WA DATA ZA KICHUNGUZI

Seti ya data ya mwisho iliyotumika kwa uchambuzi ilikuwa na eneo lililotajwa katika mbinu za utafiti, data zao za kijiografia (longitudo na latitudo), na lengo la utafiti (lebo). Maktaba maarufu za Python, geopandas na matplotlib, zilitumika kufanya uchanganuzi wa data ya awali (EDA), na folium ilitumika kwa taswira za kijiografia.

## 4 MATOKEO NA MJADALA

Uchambuzi wa data ya utafiti (EDA) wa makala za utafiti wa kiafya zilizochujwa kutoka PubMed Central, zikizingatia hasa makala za utafiti asilia wa Nigeria, ulionyesha mifumo katika mwelekeo wa utafiti na usambazaji wa kijiografia wa utafiti. Seti ya data ilikuwa na rekodi 1502 kutoka makala 1000 za utafiti zinazoeleza kwa kina lengo la utafiti, eneo, na viwianishi vya kijiografia vinavyolingana.

## 4.1 USAMBAAZAJI WA MAENENDO YA UTAFITI

Uchambuzi wa mwelekeo wa utafiti ulionyesha kuwa mada mbalimbali za utafiti wa matibabu zilikuwa zikichunguzwa nchini Nigeria. Vitambulisho 17 vya kipekee vilivyotumika kutambua maeneo ya utafiti yalikuwa na viwango tofauti vya shughuli za utafiti. Usambazaji wa maeneo haya ya mwelekeo unatoa ishara wazi ya maslahi yanayotawala ya utafiti wa matibabu nchini, ikionyesha maeneo yenye mkusanyiko wa juu na wa chini. Utafiti wa kiepidemiolojia ndio wa kawaida zaidi, ukifuatiwa kwa karibu na utafiti wa RMNCHN; tafiti hizi ni za kawaida katika nchi zenye mapato ya chini na ya kati; hii inaonyeshwa katika kielelezo 2 hapa chini:

p05-01.png

Kielelezo 2: Usambazaji wa Malengo ya Utafiti

p05-02.png

Kielelezo cha 3: Ramani ya Ugawanyaji wa Utafiti

## 4.2 USAMBAZAJI WA KIJIOGRAFIA WA UTAFITI

Uchambuzi ulifunua mgawanyo wa kijiografia wa utafiti asilia nchini Nigeria kati ya Januari 2022 na Novemba 2023. Jimbo la Lagos na jimbo la Oyo zinajulikana kama maeneo makuu ya utafiti nchini. Hizi zinafuatiwa na Jimbo la Mji Mkuu wa Shirikisho, Enugu, Anambra, Kano, na Jimbo la Kaduna. Hili huenda lisishangaze kwa vile ni miongoni mwa majimbo yenye watu wengi zaidi nchini na ni makao ya baadhi ya taasisi maarufu zaidi za utafiti wa kitiba nchini kama vile Chuo Kikuu cha Jimbo la Lagos na Chuo Kikuu cha Ibadan (na hospitali za kufundishia). Usambazaji usio na ulinganifu pia unapendekeza upatanishi wa shughuli za utafiti na changamoto mahususi za kiafya za kikanda na uwepo wa taasisi za utafiti zilizoanzishwa. Kielelezo 3 hapa chini kinaonyesha usambazaji wa makala za utafiti katika tafiti kwa jimbo.

Uchambuzi ulibainisha aina mbalimbali za mada za utafiti wa matibabu zenye viwango tofauti vya msukumo, kuonyesha vipaumbele vya sasa vya afya ya nchi na maslahi ya utafiti. Maeneo ya utafiti yenye msukumo mdogo, kama vile upigaji picha za matibabu, mafunzo ya matibabu, magonjwa sugu, na NTDs, hutoa fursa za utafiti. Magonjwa sugu yaligunduliwa kuwa yalichunguzwa kwa wingi kama magonjwa sanjari, jambo lililosababisha kuwekwa katika makundi chini ya lebo nyingine, kwa mfano, "Sifa za kimatibabu na mifumo ya matibabu ya wanawake wajawazito wenye shinikizo la juu la damu katika huduma ya msingi katika Eneo la Mji Mkuu wa Shirikisho la Nigeria: matokeo ya kisehemu mtambuka kutoka katika Programu ya matibabu ya shinikizo la juu la damu nchini Nigeria" kiliwekwa katika kundi la RMNCHN, kwa kuwa idadi ya watu waliofanyiwa utafiti walikuwa wanawake wajawazito; na "Vipengele vinavyoathiri ujumuishaji wa mikakati ya kuimarisha kazi kwa msingi wa ushahidi kwa ajili ya kudhibiti shinikizo la juu la damu ndani ya kliniki za VVU nchini Nigeria" kilikuwa chini ya lebo ya VVU/UKIMWI. Jambo lingine muhimu ambalo linaweza kuchangia msukumo mdogo katika baadhi ya maeneo ya utafiti, kama vile upigaji picha za matibabu, afya ya kazi, na utafiti wa mafunzo ya matibabu, ni kwamba baadhi yao huchapishwa katika majarida ya ndani ambayo hayajachaguliwa kama jarida la MEDLINE au kuwekwa kwenye PMC (Huh, 2016). Ukosefu huu wa kujumuishwa katika kumbukumbu za kimataifa zinazojulikana unaweza kusababisha uwakilishi mdogo katika tathmini na uchambuzi wa fasihi ya kimataifa. Jambo hili si la kipekee kwa Nigeria; ni changamoto inayokabiliwa na nchi nyingi ambapo majarida ya ndani, ingawa yana uwezo wa kuwa na ubora wa juu na umuhimu, hayakidhi vigezo (kama vile kigezo cha athari, kiwango cha ukaguzi wa wenza, utaratibu wa uchapishaji, nk.) kwa ajili ya kujumuishwa katika orodha kubwa za kimataifa. Matokeo yake, utafiti wa thamani uliofanywa katika maeneo maalum na mikoa bado unaonekana kidogo katika jukwaa la kimataifa (Ofori-Adjei et al., 2006).

p06-01.png

Kielelezo 4: Ramani za Utafiti wa COVID-19 na VVU/UKIMWI

Uamuzi wa kutozingatia tarehe ya kuchapishwa kwa makala za utafiti katika kipindi cha miezi 23 (Januari 2022 hadi Novemba 2023) cha utafiti huu unazingatia utata unaohusika katika mchakato wa uchapishaji wa kisayansi. Mchakato huu mara nyingi ni mrefu na mgumu, unaohusisha hatua mbalimbali kutoka mwanzo wa dhana ya nadharia ya utafiti hadi maandalizi yake ya mwisho kwa ajili ya uchapishaji. Changamoto kama vile kukataliwa na jarida na marekebisho zinaweza kuongeza sana muda wa utafiti kuonekana katika majarida ya kisayansi. Kwa hiyo, kusisitiza tarehe ya uchapishaji inaweza kuwakilisha vibaya wakati halisi na juhudi zilizowekezwa katika maendeleo ya utafiti. Kuzingatia hili ni muhimu kwa kuelewa na kutafsiri kwa usahihi mienendo na vipaumbele katika kundi lililochaguliwa la utafiti.

Baadhi ya mada muhimu za utafiti zinajadiliwa hapa chini:

## 4.3 COVID-19 NA VVU/UKIMWI

Kwa sababu ya asili ya magonjwa haya, kila moja lilipewa kategoria yake mwenyewe. Utafiti wote unaolenga epidemiolojia ya magonjwa haya na athari zake, ikiwa ni pamoja na masomo yanayolenga magonjwa haya kama magonjwa yanayoambatana, yaligawanywa chini ya lebo zao. Hii ilisababisha magonjwa hayo kuibuka kama lengo la tatu na la tano la utafiti linalojitokeza mara nyingi katika utafiti huu. Janga la kimataifa la COVID-19 limeathiri sana afya ya umma, utafiti na sera duniani kote, na Nigeria haikuwa tofauti. Utafiti umelenga hasa katika epidemiolojia, tathmini ya athari, na mikakati ya usimamizi. Usambazaji wa kijiografia wa utafiti wa COVID-19 ulikuwa mpana, ukionyesha athari ya janga hilo kote nchini. Kuna mkusanyiko mkubwa wa utafiti wa COVID-19 katika miji mikubwa kama Lagos na Abuja, labda kutokana na msongamano mkubwa wa watu, ambao ulisababisha idadi kubwa zaidi ya kesi na, kwa hivyo, haja kubwa ya utafiti katika maeneo haya. Tafiti kadhaa zililenga ustahimilivu na uitikiaji wa mfumo wa afya wa Nigeria pamoja na athari za kijamii na kiuchumi za janga hilo.

VVU / UKIMWI ni changamoto ya muda mrefu ya afya ya umma na utafiti mpana. Usambazaji wa utafiti kuhusu VVU/UKIMWI ulitofautiana katika maeneo mbalimbali, huku tafiti zikilenga uzuiaji na matibabu pamoja na magonjwa shirikishi na magonjwa sambamba. Utafiti kuhusu VVU/UKIMWI nchini Nigeria ulionyesha tofauti za kimaeneo, huku mkazo ulioimarishwa ukiwekwa kwenye maeneo kama Akwa Ibom na FCT, yanayojulikana kwa viwango vyao vya juu vya maambukizi ya VVU. Mkusanyiko huu wa kijiografia wa tafiti unalingana na mikakati ya kinga, taratibu za matibabu ya antiretroviral, na mipango ya elimu ya afya ya jamii (Awofala & Ogundele, 2018). Uchunguzi wa VVU kama kipengele cha magonjwa shirikishi, hasa katika muktadha wa magonjwa yanayoenea kama vile kifua kikuu na baadhi ya magonjwa sugu, ulisisitiza changamoto mbalimbali za kiafya zinazowakabili wale wanaoishi na VVU/UKIMWI, ukionyesha haja ya mbinu kamili katika matibabu na kinga.

## 4.4 BIMA YA AFYA

Bima ya afya ni muhimu ili kufikia huduma za afya kwa wote. Nchini Nigeria, Mpango wa Taifa wa Bima ya Afya (NHIS) ulipewa jukumu hili wakati wa kuanzishwa kwake mwaka 1999. Licha ya juhudi hizi na nyingine nyingi za hivi karibuni, bima ya afya na, kwa upanuzi, upatikanaji wa huduma za afya kwa wote nchini Nigeria bado ni ndoto kwa Wanigeria, ambapo wengi kati ya asilimia 95 ya idadi ya watu wasio na bima ya NHIS hutegemea malipo kutoka mfukoni kwa ajili ya mahitaji yao ya afya (Oxford Business Group, 2023). Changamoto kadhaa zimezuia maendeleo yaliyokusudiwa, ikiwa ni pamoja na mitazamo ya kitamaduni, utoaji duni wa huduma za afya, kutokuwa na imani na huduma za umma, kutojumuishwa kwa vituo vya afya vya msingi katika bima ya NHIS, na kutengwa kwa makusudi kwa watu wa vijijini na wa maeneo ya mbali. Haya yamesababisha matumizi duni ya bima ya afya, hasa miongoni mwa wakazi wa vijijini na wafanyakazi katika sekta isiyo rasmi (Mariam, 2022). Sekta ya bima ya afya ya kibinafsi, ambayo inahudumia sehemu ndogo ya idadi ya watu, imeendelea kukua. Hii haimaanishi kwamba sekta binafsi pia haikabiliwi na changamoto zake, ikiwa ni pamoja na gharama kubwa za bima, mfumuko wa bei za matibabu, na sera ngumu za afya (Mariam, 2022). Kwa kuzingatia pengo kubwa katika kuelewa na kushughulikia utata wa bima ya afya nchini Nigeria, hali ya utafiti mdogo wa bima ya afya nchini Nigeria iliyobainishwa na utafiti huu inasisitiza haja ya tafiti zenye malengo mahususi zaidi ili kusaidia utungaji na utekelezaji wa sera na kufikia huduma ya afya kwa wote nchini Nigeria.

## 4.5 MAGONJWA YA KITROPIKI YALIYOACHWA

NTDs husababisha hatari kubwa ya afya kwa idadi ya watu maskini nchini Nigeria. Ijapokuwa nchi hiyo imerekodi maendeleo ya kihistoria kutokana na utafiti na ushirikiano wa Taasisi ya Utafiti wa Tiba ya Nigeria (NIMR), mashirika ya kimataifa yanaendelea kutoa wito wa umakini zaidi wa wadau kwa changamoto zinazozuia nchi hiyo kutimiza mapendekezo ya Shirika la Afya Duniani (WHO) kwa baadhi ya maradhi kama vile kichocho, trakoma, na minyoo inayosambazwa kwa udongo (The Conversation — Gavi VaccinesWork, 2023). Matokeo haya pia yalionyesha haja ya utafiti uliolenga zaidi ambao unaweza kusaidia kwa kiasi kikubwa katika kuelewa na kushinda changamoto zinazokabiliwa katika kufikia mapendekezo ya WHO kuhusu NTDs. Hii pia inaweza kutoa ufahamu katika mikakati bora zaidi ya kudhibiti na kuondoa, kushughulikia vikwazo, na kuongeza ufahamu kuhusu magonjwa haya.

## 5 HITIMISHO

Utafiti huu ulifanya uchambuzi wa utafiti wa matibabu nchini Nigeria kati ya Januari 2022 na Novemba 2023. Uchunguzi huo ulifunua mandhari yenye utajiri wa anuwai lakini iliyotiwa alama na tofauti. Maeneo muhimu COVID-19, VVU / UKIMWI, na RMNCHN yalipata umakini mkubwa, ikionyesha vipaumbele vya kimataifa na vya kitaifa. Utafiti wa kiepidemiolojia ulikuwa maarufu zaidi, ambayo ni ya kawaida kabisa kwa Nigeria kama nchi inayoendelea katika kanda ya tropiki ya dunia. Sehemu zisizowakilishwa vizuri, ikiwa ni pamoja na bima ya afya na NTDs, ziko mwishoni mwa wigo. Hizi ni muhimu hasa kuzingatia utata wa mazingira ya bima ya afya Nigeria na mapambano yanayoendelea dhidi ya NTDs. Changamoto katika maeneo haya, kama vile upatikanaji mdogo, imani mbaya za kitamaduni, matumizi ya chini ya serikali katika sekta ya afya, n.k., zinasisitiza haja ya utafiti uliolenga zaidi. Utafiti huu kwa hivyo unasisitiza umuhimu wa kuoanisha utafiti wa kimatibabu na changamoto za kiafya za sasa na zinazojitokeza, huku watafiti wakihitaji kusawazisha mwitikio wa majanga ya kiafya ya haraka kama COVID-19 na uzingatiaji muhimu wa masuala ya kimfumo kama bima ya afya na NTDs. Utafiti huu pia unatambua haja ya kazi zaidi zilizochapishwa katika majarida ya ndani ambayo hayajaonyeshwa katika PubMed ili kuongezwa kwenye maghala ya kimataifa. Maeneo yanayoonekana kuwa hayajachunguzwa vya kutosha, kama vile mafunzo ya matibabu na utafiti wa picha za matibabu, yanaweza kuwa waathirika wa changamoto hii, hivyo kuathiri nafasi yake katika kazi hii na kazi zinazofanana nayo, zinazotaka kutumia hazina hizi za kimataifa, ambazo zinapatikana kwa uhuru.

## Maelezo

1 https://huggingface.co/Babelscape/wikineural-multilingual-ner

## MAREJEO

Awoyemi Abayomi Awofala and Olusegun Emmanuel Ogundele. HIV epidemiology in Nigeria. Saudi Journal of Biological Sciences, 25(4):697–703, may 2018. ISSN 1319562X. doi: 10.1016/j.sjbs.2016.03.006. URL https://linkinghub.elsevier.com/retrieve/pii/S1319562X16300110.

Xieling Chen, Haoran Xie, Fu Lee Wang, Ziqing Liu, Juan Xu, and Tianyong Hao. A bibliometric analysis of natural language processing in medical research. BMC Medical Informatics and Decision Making, 18(S1):14, mar 2018. ISSN 1472-6947. doi: 10.1186/s12911-018-0594-x. URL https://bmcmedinformdecismak.biomedcentral.com/articles/10.1186/s12911-018-0594-x.

Conrad J. Harrison and Chris J. Sidey-Gibbons. Machine learning in medicine: a practical introduction to natural language processing. BMC Medical Research Methodology, 21(1):158, dec 2021. ISSN 1471-2288. doi: 10.1186/s12874-021-01347-1. URL https://bmcmedresmethodol.biomedcentral.com/articles/10.1186/s12874-021-01347-1.

Yingjie Hu. Geospatial Semantics. Comprehensive Geographic Information Systems, (2017):80–94, 2018. doi: 10.1016/b978-0-12-409548-9.09597-x.

Sun Huh. How to Add a Journal to the International Databases, Science Citation Index Expanded and MEDLINE. Archives of Plastic Surgery, 43(06):487–490, nov 2016. ISSN 2234-6163. doi: 10.5999/aps.2016.43.6.487. URL http://www.thieme-connect.de/DOI/DOI?10.5999/aps.2016.43.6.487.

Adetona Mariam. Two decades later, Nigeria's health insurance is still flailing, may 2022. URL https://www.aljazeera.com/features/2022/5/11/two-decades-after-nigerias-health-insurance-is-still-flailing.

David Ofori-Adjei, Gerd Antes, Prathap Tharyan, Elizabeth Slade, and Pritpal S Tamber. Have Online International Medical Journals Made Local Journals Obsolete? PLoS Medicine, 3(8): e359, aug 2006. ISSN 1549-1676. doi: 10.1371/journal.pmed.0030359. URL https://dx.plos.org/10.1371/journal.pmed.0030359.

Oxford Business Group. Mandatory health insurance to ease access to care in Nigeria. Technical report, 2023. URL https://oxfordbusinessgroup.com/reports/nigeria/2022-report/economy/eye-on-the-prize-legislation-making-health-insurance-mandatory-is-the-latest-step-

Simone Tedeschi, Valentino Maiorca, Niccolò Campolungo, Francesco Cecconi, and Roberto Navigli. WikiNEuRal: Combined Neural and Knowledge-based Silver Data Creation for Multilingual NER. In Marie-Francine Moens, Xuanjing Huang, Lucia Specia, and Scott Wen-tau Yih (eds.), Findings of the Association for Computational Linguistics: EMNLP 2021, pp. 2521–2533, Punta Cana, Dominican Republic, nov 2021. Association for Computational Linguistics. doi: 10.18653/v1/2021.findings-emnlp.215. URL https://aclanthology.org/2021.findings-emnlp.215.

The Conversation — Gavi VaccinesWork. 100 million Nigerians are at risk of neglected tropical diseases: what the country is doing about it. Technical report, 2023. URL https://www.gavi.org/vaccineswork/100-million-nigerians-are-risk-neglected-tropical-diseases-what-country-doing-abo

Jiancheng Ye, Jiarui Hai, Zidan Wang, Chumei Wei, and Jiacheng Song. Leveraging natural language processing and geospatial time series model to analyze COVID-19 vaccination sentiment dynamics on Tweets. JAMIA Open, 6(2), apr 2023. ISSN 2574-2531. doi: 10.1093/jamiaopen/ooad023. URL https://academic.oup.com/jamiaopen/article/doi/10.1093/jamiaopen/ooad023/7116330.
