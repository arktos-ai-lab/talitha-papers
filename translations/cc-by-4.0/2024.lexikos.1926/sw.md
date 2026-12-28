> Machine translation (sw) of "Using Semi-automated Term Extraction for IsiNdebele Health Terminology" by Nomsebenzi Malele, Sonja Bosch, https://lexikos.journals.ac.za/pub/article/view/1926, licensed Creative Commons Attribution 4.0 International (https://creativecommons.org/licenses/by/4.0/). Translation by Ernst van Gassen (Arktos AI Lab), made with open models (fix-qwen3.6-27b, glossary, madlad-7b, opus-mt, qwen3.6-27b); checked against the original by automated review, and sentences with errors were replaced by another open-model translation; not reviewed by a human; changes were made.

## Kutumia Utoaji wa Istilahi Nusu-otomatiki kwa Istilahi za Afya za IsiNdebele

Nomsebenzi Malele, Sonja Bosch

**Taasisi**  
Nomsebenzi Malele, Department of African Languages,  
University of South Africa, Pretoria, South Africa  
() (https://orcid.org/0000-0001-8384-7853)  
and  
Sonja Bosch, Department of African Languages,  
University of South Africa, Pretoria, South Africa  
() (https://orcid.org/0000-0002-9800-5971)

## Muhtasari

IsiNdebele, pia inajulikana kama isiNdebele ya Kusini, ina upatikanaji mdogo wa rasilimali za lugha na istilahi maalum, hasa ikilinganishwa na wanachama wengine wa familia ya lugha ya Nguni. Kwa hivyo, utafiti huu unachunguza njia za kushughulikia upungufu wa istilahi maalum katika isiNdebele kwa kutumia mbinu za nusu-otomatiki za kutolea istilahi. Msingi ni istilahi za afya, zilizokusudiwa kwa mawasiliano na watu wa kawaida badala ya kati ya wataalamu katika uwanja wa afya. Mbinu za nusu-otomatiki za kutolea istilahi zinatumika, zikiunganisha utambuzi na utoaji wa data kutoka kwa korasi zinazopatikana kwa mikono na matumizi ya zana ya programu inayoitwa WordSmith Tools (WST). Utafiti huu unaonyesha umuhimu wa kutumia kazi zote za WST, kwani zinakamilishana. Maneno yanayopuuzwa na kazi moja huenda yakashikwa na nyingine. Kwa mfano, wakati kazi ya KeyWords iligundua idadi ndogo tu ya istilahi katika utafiti huu, utambuzi wa mikono ulionyesha matokeo bora zaidi. Kwa ajabu, kazi ya Concord ilibainika kuwa na ufanisi mkubwa katika kutambua idadi kubwa zaidi ya istilahi. Matumizi ya WST katika utafiti huu yanaonyesha uwezekano wa utafiti unaotegemea korasi, hata kwa lugha zenye rasilimali chache kama isiNdebele. Kwa hiyo, kwa kuzingatia rasilimali chache zinazopatikana kwa isiNdebele, hasa ukosefu wa kamusi maalumu, mkusanyiko huu wa maneno ya afya ni mfano mzuri wa kujumuishwa katika kamusi ya jumla.

## Maneno Muhimu

ISINDEBELE, UCHIMBAJI WA ISTILAHI KUTOKANA NA KORASI, KORASI ZA AFYA, LUGHA KWA MADHUMUNI MAALUM (LSP), LUGHA KWA MADHUMUNI YA JUMLA (LGP), ZANA ZA WORDSMITH, ORODHA YA MANENO, MANENO YA MSINGI, KONKODANSI, UCHIMBAJI WA NUSU-OTOMATIKI

Irhunyezorhubhululo: Ukusebenzisa Indlela Yemitjhini Nezandla Ukutsomula Itheminoloji yesiNdebele Yezamaphilo. IsiNdebele, esibuye saziwe ngokobana siNdebele seSewula, sitlhayelelwa khulu mithombo yelimi kanye netheminoloji ekhethekileko khulukhulu, lokha umuntu nakasimadanisa namanye amalimi wabeNguni, isiNdebele esiyingcenye yawo. Ngalokho irhubhululweli lihlola iindlela zokuhlangabezana nalokhu kutlhayela kwetheminoloji ekhethekileko esiNdebeleni. Lokhu kwenziwa ngokusebenzisa iindlela zokutsomula amathemu kusetjeniswa imitjhini nezandla. Umnqopho werhubhululweli usetheminolojini yezamaphilo. Kuhloswe bona imikhulumiswano ibe lula hlangana nabantu abangasi lilitho kunokobana kube nemi-

khulumiswano elula hlangana nabocwephetjhe bomkhakha wezamaphilo. Njengombana sekuveziwe ngehla ukobana kusetjenziswa indlela yokutsomula amathemu ngomtjhini nangezandla, kilelirhubhululo, umtjhini osetjenzisweko ubizwa bona yiWordSmith Tools. Lelirhubhululo litjengisa ukuqakatheka kokusetjenziswa kwawo woke amathulusi weWordSmith Tools (WST) ngombana, womathathu aphelelisana kuhle khulu. Lokho kutjho bona amathemu angakhange alemukwe ngelinye ithulusi, ayalemukwa ngelinye. Isibonelo, njengombana iKeyWords ikghone ukulemuka amathemu ambalwa kangaka, ithulusi iConcord lona likwazile ukulemuka amathemu amanengi ngendlela erarako. Ukusetjenziswa kwe-WST kilelirhubhululo kuveza ngokusobala ukusebenza kuhle kwerhubhululo elisunduzwa yikhophasi nemalimini atlhayelelwa ziinstjenziswa njengesiNdebele. Ngalokho lokha nawutjhejisisa ukutlhayelelwa kwelimeli zizinto ezifana neenhlathululimezwi ezikhethekileko, lokhu kubuthelelwa kwamathemu wezamaphilo kuveza lawo mathemu angahle afakwe kusihlathululimezwi esivamileko.

Amagama aqakathekileko: ISINDEBELE, UKUTSOMULWA KWAMATHEMU OKUSUNDUZWA YIKHOPHASI, IKHOPHORA YEZAMAPHILO, ILIMI LOMNQOPHO OKHETHEKILEKO (LSP), ILIMI LOMNQOPHO OVAMILEKO (LGP), IWORDSMITH TOOLS, IWORD LIST, IKEYWORDS, ICONCORDANCE, UKUTSOMULA NGOMTJHINI NANGEZANDLA

## 1. Utangulizi na historia

IsiNdebele, pia inajulikana kama Ndebele ya Kusini (ISO 639-3: ndl) 1, ni moja ya lugha rasmi kumi na mbili za Afrika Kusini na huzungumzwa hasa katika mkoa wa zamani wa kwaNdebele wa Mpumalanga. Inatoka kwenye kundi la lugha za Nguni ambalo linajumuisha isiZulu (zul), isiXhosa (xho), Ndebele ya Zimbabwe (nde) na Siswati (ssw). IsiNdebele inaonyesha utata wa kimorfolojia unaotegemea mfumo imara wa ngeli ambao husababisha matumizi makubwa ya kiambishi awali na kiambishi tamati. Vipengele hivi vya mofolojia vina jukumu muhimu katika kutengeneza maana ya maneno na sentensi. Katika lugha za Nguni, tahajia ya muunganisho hutumika ambayo inatambulika kwa uwakilisho usio na vikwazo na unaounganishwa wa vipengele vya lugha (Taljard na Bosch 2006: 432-433), wakati kundi la lugha za Sotho, ikiwa ni pamoja na Sesotho sa Leboa (pia inajulikana kama Sotho ya Kaskazini au Sepedi) hutumia tahajia ya kutenganisha ambayo inaweka mipaka tofauti kati ya vitengo vya lugha.

Licha ya kuwa lugha inayozungumzwa kwa muda mrefu, isiNdebele ilipewa hadhi kamili ya kuandikwa mwaka 1985, wakati ilianzishwa kwa mara ya kwanza katika vyumba vya madarasa. Kabla ya mwaka 1985, isiZulu badala ya isiNdebele ilikuwa lugha ya kufundishia kwa watoto wa watu wa Ndebele. Mwaka wa 1996, lugha hii ilifanyiwa mtihani kwa mara ya kwanza kama somo la kujiunga na chuo kikuu (Jiyane 1994: 1). Kulinganishwa na lugha rasmi nyingine, hasa zile za familia ya lugha ya Nguni, isiNdebele inafanya kazi vibaya kwa suala la rasilimali za lugha. Hakuna kamusi ya lugha kwa madhumuni maalum (LSP) inayopatikana kwa ajili ya isiNdebele. Kamusi za madhumuni ya jumla (LGP) pekee zinazopo, zinaonyesha upungufu wa istilahi maalum katika isiNdebele.

Terminolojia ina jukumu muhimu katika leksikografia kwa sababu inaunda usahihi na uwazi ambao kamusi na vyanzo vingine vya leksikografia hutoa maana.

Kutokana na uhaba wa lugha na rasilimali za leksikografia, kamusi za jumla zinaweza, kwa mujibu wa Gouws na Prinsloo (2005: 61), kujumuisha uteuzi mpana wa maneno kutoka nyanja maalum zilizoelezwa wazi. Uchambuzi wa istilahi kama hizo unapaswa kurekebishwa kwa ajili ya mtu wa kawaida anayekutana nazo katika mawasiliano ya kila siku, badala ya wataalamu katika eneo maalum. Aidha, mageuzi ya istilahi yanaonyesha mabadiliko katika lugha na jamii, yanayoathiri jinsi maneno mapya yanavyojumuishwa na kufafanuliwa. Kwa hivyo, kuzingatia kwa makini istilahi ni muhimu kwa kudumisha umuhimu na manufaa ya kazi za leksikografia.

Zaidi ya hayo, ukosefu wa istilahi sanifu una athari mbaya kwa ukuaji wa lugha kwani hii inamaanisha kuwa hakuna istilahi mpya zinazoundwa. Finlayson na Madiba (2002: 53) wanasema kwamba ili istilahi za lugha ziweze kuendelezwa, lazima kuwepo na usomishaji wa lugha. Wanasema kuwa kupitia mbinu hii, lugha za Afrika zisizoendelezwa vya kutosha zitakuwa na ukuaji wa haraka zaidi, na istilahi zao zitabeba uzito kamili wa umakini wa kisayansi na uwazi. Zaidi ya hayo, wao (ibid.) wanasisitiza kwamba intellectualisation huhakikisha kwamba lugha hubadilika kwa njia ambayo huipa uwezo wa kubeba na kuwasilisha aina zote za maarifa katika nyanja zote za maisha. Ujumuishaji wa istilahi kutoka kwa maeneo maalum yaliyofafanuliwa vizuri katika kamusi za jumla huhakikisha kuwa kamusi zinawakilisha matumizi ya lugha ya sasa na sahihi ndani ya eneo fulani. Njia hii ni muhimu ili kamusi ziendelee kuwa za kisasa na zenye manufaa, hasa katika taaluma zinazobadilika kwa kasi.

Ni kutokana na hali hii kwamba utafiti wa sasa unachunguza jukumu la uchimbaji wa istilahi unaoongozwa na korasi katika kujaza pengo la leksikografia lililosababishwa na ukosefu wa istilahi, kwa kuzingatia hasa istilahi za afya za isiNdebele. Utafiti huu pia unathibitisha mafanikio ya WordSmith Tools (WST) katika kutambua maneno katika lugha yenye mwandiko wa kiunganishi na kiwango ambacho WST hupunguza kazi ya mikono.

Katika sehemu inayofuata, muhtasari wa utafiti unaofanana uliofanywa katika lugha nyingine za Afrika utachambuliwa. Lengo kuu litakuwa ni aina na ukubwa wa korasi zilizotumika, ikiwa korasi hizo zilikuwa za maandishi au za kusema, na ikiwa utoaji na uchambuzi wa istilahi ulifanywa kwa mikono au kwa msaada wa zana za programu. Hii itafuatiwa na maelezo ya rasilimali ambazo zilitumika katika utafiti huu. Ufafanuzi wa njia iliyotumika kwa utoaji wa istilahi za afya za isiNdebele, maelezo ya matokeo, na mapendekezo yatatolewa. Hatimaye, hitimisho na mapendekezo kwa ajili ya utafiti wa baadaye zitatolewa.

## 2. Kazi Zinazohusiana

Mkazo katika sehemu hii ni juu ya uchimbaji wa istilahi nusu-otomatiki uliofanywa kwa lugha nyingine za Afrika. Vitu vinavyovutia kwa utafiti huu ni aina za zana zilizotumika, uwezekano, utendaji, na mafanikio ya njia mbalimbali, ikizingatia hitaji la njia zote za kompyuta na za mkono katika shughuli za istilahi.

Taljard na De Schryver (2002) walifanya utafiti wa mwanzo kuhusu uchimbaji wa istilahi kwa njia ya nusu-otomatiki kwa kutumia programu ya msingi ya utafutaji wa korasi kwa lugha za Afrika, hasa Sesotho sa Leboa. Walitumia kazi tatu za WordSmith Tools (WST): WordList, KeyWords, na Concord. Matokeo yao yalionyesha kuwa zana ya kutafuta korasi iligundua kwa mafanikio 40% ya istilahi za lugha za maneno mengi ambazo zilikuwa zimerukwa katika kazi ya mikono. Hii ilipelekea hitimisho kwamba uchimbaji wa istilahi kwa njia ya nusu-otomatiki hupunguza makosa ya binadamu kwa kiasi kikubwa, na kuonyesha kuwa inawezekana na inafaa kwa lugha za Afrika. Matokeo yao yalisisitiza pia ukweli kwamba watu watakuwa wakati wote wahakimu wa mwisho katika shughuli yoyote ya istilahi, iwe jitihada hizo ni za mikono au za kompyuta.

Akiendeleza matokeo ya Taljard na De Schryver, Prinsloo (2015) alichunguza korasi katika Sesotho sa Leboa, Kiingereza, na Kiafrikaans ili kutathmini ufanisi wa korasi zenye mawanda finyu kwa ajili ya juhudi za leksikografia. Kwa kutumia programu ya Sketch Engine, Prinsloo alilenga masafa na maneno yanayotokea pamoja, akigundua kwamba hata lugha zenye rasilimali chache zenye korasi ndogo na zisizolingana zingeweza kutoa matokeo yanayolingana na yale ya lugha zenye rasilimali nyingi. Uchunguzi huu ulipinga dhana ya "Big corpus", ukidai kwamba matokeo katika lugha zenye nyenzo chache kama vile lugha za Kiafrika, yanaweza kuwa sawa na yale ya lugha zenye rasilimali nyingi.

Nkomo na Madiba (2011) walitumia uchanganuzi wa nusu-otomatiki wa istilahi ili kuandaa istilahi za uchumi kwa isiXhosa na Tshivenḓa. Uchunguzi huo ulilenga kuunga mkono uelewa wa dhana kwa wanafunzi ambao si wazungumzaji asilia wa Kiingereza. Walitumia programu za WST na Multiconcord, wakianza na utendaji wa WordList kuunda orodha ya maneno ya msingi. Baada ya kuthibitishwa na wahadhiri wa uchumi, orodha ya mwisho ya maneno ilifanyizwa, na konkodansi zilitokezwa ili kutambulisha maana za neno katika muktadha mbalimbali. Mbinu hii ilivuta umakini kwa thamani ya zana za nusu-automatiki katika mazingira ya elimu.

Khumalo (2015) alijikita katika uchimbaji nusu-otomatiki wa istilahi za isimu za isiZulu kwa lengo la kukusanya kamusi. Kwa kutumia njia za mkono na chaguo la KeyWords la WST, Khumalo alifanikiwa kutoa istilahi za kawaida kwa eneo la kisayansi la lugha ya isiZulu. Maneno yaliyotambuliwa na chombo baadaye yalithibitishwa kwa mikono. Khumalo (2015) alielezea mchakato wa utoaji wa istilahi kutoka kwa korasi ghafi, bila kuzungumza juu ya juhudi zozote zinazoelekea kwenye ulemishaji au uchanganuzi wa kimofolojia ili kusaidia katika utoaji wa istilahi. Hasa, makala yake ilichapishwa wakati ambapo vichanganuzi vya kimofolojia na vilemishaji vya isiZulu tayari vilikuwa vinapatikana.

Ndhlovu (2014) alichunguza mbinu za kutafsiri istilahi za afya kutoka Kiingereza hadi isiNdebele ya Zimbabwe kwa kutumia zana ya konkordansi sambamba, ParaConc. Korasi Sambamba ya Kiingereza-Ndebele (ENPC) ilichambuliwa ili kutambua istilahi za chanzo na tafsiri zao sawa katika Ndebele ya Zimbabwe. ParaConc ilitengeneza data mbalimbali, ikiwemo masafa na tafsiri zinazowezekana, ikionyesha mafanikio ya zana hiyo. Hata hivyo, mtafiti huyo hakusema waziwazi ikiwa alihakikisha kwa mkono matokeo ya mashini hiyo.

Katika mradi wa Chuo Kikuu cha KwaZulu Natal (UKZN), jumla ya istilahi 1,863 ilikusanywa na kisha kuhifadhiwa katika benki ya istilahi ya isiZulu (Khumalo 2015: 495-499). WST (toleo 6), ikitegemea hasa utendaji wa KeyWords, ilitumika kufanya utafutaji wa maneno kamili. Korasi ya Taifa ya isiZulu ilikua kwa kiasi kikubwa, na baadaye Sketch Engine ilitumika kuunda, kudhibiti na kuchambua korasi hiyo (Khumalo 2018).

Mawonga et al. (2014: 66-68) wameripoti juu ya jukumu la mradi wa Maendeleo ya Elimu ya Juu ya Afrika Kusini na Norwei (SANTED) katika maendeleo ya lugha za Afrika katika taasisi mbalimbali za elimu ya juu. Mradi huu ulilenga kukuza lugha nyingi na kuendeleza lugha za asili za Afrika Kusini na kuhusisha ushirikiano kati ya taasisi kama vile Chuo Kikuu cha Rhodes (RU), Chuo Kikuu cha KwaZulu-Natal (UKZN), na Chuo Kikuu cha Teknolojia cha Durban (DUT). UKZN na DUT walitengeneza orodha ya istilahi ya Kiingereza-isiZulu na faharasa kwa nyanja kama vile elimu, uuguzi, na saikolojia. RU iliunda rasilimali za lugha nyingi katika taaluma mbalimbali. Mradi huo ulichimbua na kukuza istilahi 1,400 kwa mikono, ambazo zilitolewa kwa wauguzi na wakunga, na hivyo kuboresha matumizi ya lugha katika nyanja za kitaaluma (Engelbrecht et al. 2010: 249-267).

Mradi wa Korasi Maalum za Lugha kwa lugha za Afrika (SPeLCAL) ulilenga kukuza rasilimali za lugha kwa lugha tisa rasmi za Afrika za Afrika Kusini, ukizingatia kamusi za kiufundi, orodha za istilahi, na utafiti katika maeneo kama vile istilahi na tafsiri. Mradi huo ulikusanya maandishi kutoka kwenye nyanja kama vile siasa, afya, elimu, sheria, na tekinolojia. SPeLCAL pia ilisaidia kufundisha lugha ya pili (SLT). Mradi wa jaribio wa Korasi Sambamba ya Kiingereza–Venda ulitumia programu ya Multiconcord kwa ajili ya utoaji na uchambuzi wa korasi. Ingawa haikutajwa wazi kwamba istilahi zilizotambuliwa na programu zilithibitishwa kwa mikono, Madiba (2004) anasisitiza kuwa katika mradi huu wa jaribio wa korasi sambamba ya Kiingereza–Venda, iligunduliwa kuwa korasi ndogo zinaruhusu mchango wa awali wa binadamu (Madiba 2004: 141,146).

Kwa ufupi, mapitio yaliyotangulia ya kazi zinazohusiana yanaonyesha njia tofauti za uchimbaji wa istilahi, baadhi zikitegemea kabisa mbinu za mkono huku nyingine zikichanganya mbinu za mkono na za msaada wa zana. Hakuna utafiti au mradi wowote uliotaja matumizi ya maneno yaliyopunguzwa hadi umbo lao la msingi (lemma) au yaliyogawanyika kisarufi, ikimaanisha kuwa maneno kamili tu ndiyo yaliyochambuliwa. Tathmini hii inaangazia uwezo na changamoto za uchimbaji wa istilahi kwa njia ya nusu-otomatiki katika lugha za Afrika, ikisisitiza umuhimu wa uamuzi wa binadamu pamoja na zana za kompyuta.

## 3. Rasilimali

Katika sehemu hii, rasilimali zilizotumika katika utafiti huu, yaani korasi za maandishi na WST kama seti iliyounganishwa ya programu zinazotumika kwa uchambuzi wa korasi, zinajadiliwa.

## 3.1 Korasi

Aina mbili za korasi zilikusanywa kwa ajili ya utafiti huu yaani, korasi za maandishi za lugha moja kwa matumizi ya jumla na korasi za maandishi za lugha moja kwa lugha kwa matumizi maalum (afya). Korasi zote mbili zilikusanywa kutoka kwa gazeti la Vuk'uzenzele 2 na hazina ya Kituo cha Afrika Kusini cha Rasilimali za Lugha za Kidijitali (SADiLaR). Magazeti ya Vuk'uzenzele yanaweza kupatikana kwenye tovuti ya Government Communications Information Systems (GCIS). Gazeti hili linachapishwa kila mwezi, linapatikana bure, na linatumika kuwaambia wananchi wa Afrika Kusini kuhusu mipango na huduma za serikali. Inashughulikia mada mbalimbali ikiwa na makini maalum kwenye afya, elimu, usalama na ulinzi na maendeleo ya vijijini. Mada hizo zimeandikwa kwa Kiingereza na lugha zote nyingine za Afrika ikiwemo, isiNdebele. SADiLaR kwa upande mwingine, inalenga utafiti na maendeleo katika maeneo ya masomo yanayohusiana na lugha na teknolojia ya lugha katika sayansi za kibinadamu na kijamii, kwa lugha zote rasmi za Afrika Kusini. Upatikanaji wa hifadhidata hii ni wazi kwa yeyote mwenye nia ya teknolojia ya lugha. Rasilimali katika hazina zimeainishwa katika makundi mawili: rasilimali zinazoweza kupakuliwa na rasilimali zisizoweza kupakuliwa. Rasilimali zinazoweza kupakuliwa zinajumuisha muundo mbalimbali, kama vile rekodi za sauti katika MP3, hati za muundo wa hati inayoweza kubebwa (PDF), faili za maandishi rahisi (.txt), na hati za Microsoft (MS) Word. Muundo huu unatokea kama ulivyopokelewa na SADiLaR. Watu wenye data ya utafiti katika nyanja za sayansi za binadamu, sayansi za jamii, na lugha wanaweza kutuma data yao kwa hazina ya SADiLaR. Kwa hiyo, korasi za matibabu zilizokusanywa na Malele (2021), zikizingatia matumizi ya korasi katika kuandaa kamusi ya Kiingereza–isiNdebele ya maneno ya matibabu, pamoja na kamusi iliyotengenezwa wakati wa mradi huu, sasa zinapatikana kwenye hazina ya SADiLaR 3.

Korasi ya marejeleo (RC) iliyotumika katika utafiti huu ni korasi ya lugha kwa matumizi ya jumla yenye jumla ya maneno 147 417. Ukubwa wa RC huhakikisha kwamba aina nyingi za mada zimejumuishwa, na kwamba maudhui yake ni ya aina mbalimbali. Korasi ya uchambuzi, kinyume chake, ni korasi ya uwanja mahususi yenye jumla ya maneno 99 052. Korasi hii inajumuisha mada mbalimbali za afya, ikiwa ni pamoja na TB, HIV, Huduma za Afya za Msingi, kutaja chache tu.

p06-01.png

Kielelezo 1: WordSmith Tools

## 3.2 Vifaa vya WordSmith

Katika utafiti huu, chombo cha WST ( toleo la 6.0) kilitumika. Wakati wa kufanya uchunguzi wa fasihi ambapo zana ileile ilitumika, lengo lilikuwa ni kuthibitisha, miongoni mwa mambo mengine, idadi ya kazi za WST ambazo wataalamu mbalimbali walitumia. Kwa mfano, Nkomo na Madiba (2011) walitumia tu kazi ya WordList na konkodansi za WST, wakati Khumalo (2015) alitumia tu kazi ya KeyWords. Taljard na De Schryver (2002) walifanya matumizi ya vitendo vyote vya WST ili kutoa na kuchambua korasi za Sesotho sa Leboa. Vilevile, utafiti wa sasa ulitumia vitendo vyote vya WST ili kutoa na kuchambua data kutoka korasi za afya za isiNdebele.

## 4. Mbinu

Utafiti wa sasa unatokana na mafanikio ya mbinu zilizojaribiwa na kupimwa zilizotumika katika miradi ya zamani na unalenga kuboresha na kupanua mbinu hizi zilizothibitishwa kwa utafiti zaidi wa leksikografia katika lugha za Afrika. Uchimbaji wa istilahi ulifanywa kwa kutumia mbinu nusu-otomatiki, ikichanganya mbinu za mkono na zana ya WST. Mchakato ulihusisha kutumia chombo hicho kutambua maneno, ambayo baadaye yalithibitishwa kwa mikono kwa usahihi. Hatua zifuatazo zilifuatwa:

Hatua ya 1: Ukusanyaji wa maandishi ya afya na ya jumla: Kama ilivyotajwa hapo awali, maandishi ya afya ya isiNdebele (ya lugha moja, yaliyoandikwa na maalum) na maandishi ya jumla yalikusanywa kutoka vyanzo viwili yaani, magazeti ya Vuk'uzenzele yaliyopatikana kwenye tovuti ya GCIS na pia kutoka kwenye maktaba ya SADiLaR. Maandishi yote (ya afya na ya jumla) kutoka magazeti ya Vuk'uzenzele yalikuwa PDFs. Kutoka kwenye jukwaa la SADiLaR, maandishi ya afya pekee yalikusanywa. Maandishi ya afya kutoka SADiLaR yalikuwa katika muundo wa aina mbili yaani, PDF na muundo wa maandishi ya kawaida (.txt).

Hatua ya 2: Ubadilishaji wa maandishi: Maandishi yote yalikusanywa kwa njia ya kidijitali na baadaye, ubadilishaji wa maandishi kwa maandishi yaliyo katika PDF ulifanyika. Mchakato wa ubadilishaji wa maandishi ulifanyika kwa njia mbili. Maandishi yalibadilishwa kwanza kuwa MS Word. Lengo hili lilikuwa ni kuondoa michoro, jedwali, na picha kabla ya mchakato wa kupakia data kwenye WST kuanza. Baada ya maandishi kubadilishwa kuwa MS Word, hatua ya pili ilikuwa ni kubadilisha zaidi maandishi kuwa katika muundo wa .txt.

Hatua ya 3: Usafishaji wa muundo wa maandishi ya kawaida: Maandishi ya kawaida yalihitaji usafishaji wa mkono, kazi iliyorahisishwa na muundo wa .txt. Usafishaji ni muhimu kwa sababu huondoa kwa ufanisi 'kelele' za lugha zinazoweza kutokea kutokana na tofauti katika sarufi, muundo, mtindo, na tahajia isiyo sahihi waziwazi katika matumizi ya lugha ya msingi.

Hatua ya 4: Pakia faili za korasi kwenye WST: Baada ya maandishi yaliyobadilishwa kusafishwa, faili za korasi ziliwekwa kwenye WST kwa ajili ya kutolea istilahi moja kwa moja. Kama ilivyochorwa katika Picha 1, WST ina kazi zifuatazo: Concord, KeyWords, na WordList, ambazo zote zilitumika kutambua na kuchambua istilahi za afya kutoka kwa korasi zilizotolewa.

## 5. Mjadala

Kwa ajili ya utafiti huu, zana za NCHLT Lemmatiser (2018) pamoja na NCHLT Morphological Decomposer (2018) kwa isiNdebele kama ilivyoelezwa na Eiselen na Puttkammer (2014) zilitumika kwa korasi zinazohusika. Lengo lilikuwa ni kutekeleza uchimbaji wa istilahi kulingana na lemma na siyo tu kwenye maneno kamili. Hata hivyo, iligunduliwa kuwa zana zote mbili za NCHLT kwa isiNdebele hazifai kwa lengo hili kutokana na ubora usioaminika wa matokeo, na kwa matokeo hayo korasi ghafi, ambazo hazijalemishwa, zilihitaji kutumika. Jedwali 1 na Jedwali 2 zinawakilisha sehemu ya majaribio yaliyofanywa kwa kutumia zana za NCHLT.

p08-01.png

Jedwali 1: Matokeo ya ulemishaji na NCHLT Lemmatiser

Sehemu ya matokeo ya NCHLT Lemmatiser (2018) katika Jedwali 2 inaonyesha kutokuwa na uthabiti kwa maana kwamba ni neno la msingi la umoja udorhodere 'daktari' pekee ndilo linalolemishwa kwa usahihi, wakati umbo la wingi abodorhodere 'madaktari' na maumbo mengine yenye kiambishi awali cha umiliki na kiambishi awali cha kielezi hayalemishwi kabisa. Vilevile, usahihi wa matokeo ya NCHLT Morphological Decomposer (2018) yanaonekana kuwa na kasoro, kama ilivyoonyeshwa na mifano katika Jedwali 3. Wakati neno la msingi la pekee udorhodere 'daktari' limegawanyika kwa usahihi, umbo la wingi abodorhodere 'daktari' limegawanyika vibaya, na fomu zote nyingine zenye viambishi vya umiliki na viambishi vinabaki bila kugawanyika.

p09-01.png

Jedwali 2: Matokeo ya uchambuzi wa kimorfolojia kwa kutumia NCHLT Morphological Decomposer

Ulemma sahihi au uchanganuzi wa kimorfolojia kwa isiNdebele wenye tahajia yake ya muunganisho, ingeweza kuathiri mzunguko wa hesabu za maneno na kupunguza kazi nyingi za mkono zinazohitajika kwa utambuzi wa istilahi. Kwa mfano, neno muhimu dorhodere 'daktari' linatokea kwa mzunguko wa 75 katika Orodha ya Maneno ya Mzunguko (angalia Jedwali 3). Ikiwa lemma dorhodere ingetambuliwa kwa usahihi katika maneno mengine yaliyoorodheshwa katika Jedwali 1 na 2 kwa kutumia kifaa cha ulemma au kifaa cha uchanganuzi wa kimorfolojia, lemma hii ingeweza kubadilisha umbo lisilo na lemma katika Orodha ya Maneno ya Mzunguko, hivyo kuongeza kwa kiasi kikubwa mzunguko wa dorhodere hadi zaidi ya 250.

## a. Orodha ya Maneno / Orodha Iliyopangwa kwa Masafa

Kwanza, ilikuwa lazima kuunda orodha za maneno ya istilahi za afya. Ikoni ya maandishi/faili ilichaguliwa, ikifuatiwa na ikoni ya 'Tengeneza orodha ya maneno sasa'. Matokeo yalikuja katika miundo mitatu tofauti, yaani orodha ya maneno ya mara kwa mara, uchambuzi wa takwimu na orodha ya maneno iliyopangwa kwa alfabeti.

Kazi ya WordList ya masafa ilikuwa kazi ya kwanza kutumika. Inafaa kuzingatia kuwa zana ilipewa maandishi ambayo hayajapitishwa mchakato wa kutafuta neno la msingi. Kazi zote za WST zilitumika kwa makala hii, kwa sababu zinakamilishana. Maneno ambayo huenda yangepuuzwa na kazi moja yangeweza kuchukuliwa na nyingine. Orodha ya maneno ya masafa ilitumika kuchuja visawe na istilahi zenye umbo tofauti. Hapa kuna maneno yaliyotambuliwa yenye umbo tofauti:

ingogwana vs ingogwani 'virusi' udorhodere vs udorhodera 'daktari' umulwani vs umulwana 'kimelea' Jedwali 3 linaonyesha kuwa maneno ya afya ni machache ikilinganishwa na maneno yasiyo ya afya, kwa mfano neno namba 90 ni ubulwele 'ugonjwa', lenye matukio 86. Nambari 105 ni neno lezamaphilo 'afya' likiwa na matukio 79. Nambari 106 ni neno tb 'tb' lenye matukio 79. Namba 113 ni neno dorhodere 'daktari' lenye matukio 75, na namba 114 ni neno esibhedlela 'hospitalini' pia lenye matukio 75. Maneno yanayotokea mara nyingi zaidi katika korasi ya uchambuzi ni maneno ya utendaji au ya kisarufi kama vile njengombana 'kama ilivyo', nofana 'au', kanti 'wakati', ukuze 'ili', nje 'sasa' au 'hivi', njalo 'daima'. Maneno ya utendaji katika isiNdebele yanajumuisha makundi ya maneno kama vile vielezi, viunganishi na viwakilishi ambavyo hutumika kwa lengo la kisarufi katika sentensi, lakini kwa kawaida hubeba maana ndogo ya msamiati. Tofauti na maneno ya utendaji, maneno ya maudhui yana umuhimu wa msamiati na kwa kawaida huwakilisha vitu vinavyoweza kuonekana au visivyoonekana, vitendo, sifa, au dhana. Katika isiNdebele, maneno ya maudhui yanajumuisha nomino, vitenzi na kivumishi. Jedwali 3 linajumuisha hasa nomino (kama vile imithetho 'sheria/kanuni', ihlelo 'mpango', abasebenzi 'wafanyakazi', iindleko 'gharama', n.k.), lakini pia vitenzi (vya msaada) (k.m., angeze 'huenda asije / hawezi kuja'). Hii inatumika kama ushahidi kwamba maneno ya utendaji au maneno ya kisarufi yanatawala orodha za marudio. Ili kuhifadhi maneno ya maudhui, maneno ya utendaji yanaweza kuachwa nje ya orodha ya maneno.

Jedwali 3 linawakilisha sehemu kutoka kwenye Orodha ya Maneno ya Mara kwa Mara inayojumuisha istilahi za afya ambazo hazijalemishwa.

p10-01.png

p11-01.png

Jedwali 3: Orodha ya Maneno ya Masafa

## b. Kitendakazi cha KeyWords

Ili kutengeneza orodha ya maneno muhimu, faili zote za korasi ya marejeleo (korasi ya jumla) na korasi ya uchambuzi (afya) zilipakiwa kwenye utendaji wa KeyWords wa WordSmith Tools. Kwa hiyo, WST isiyo maalum kwa lugha ilitumika, na utendaji wa KeyWords ulichaguliwa ukifuatiwa na 'Tengeneza orodha ya maneno muhimu sasa'. Orodha ya maneno muhimu kisha ilitengenezwa. Lengo la kutumia utendaji wa KeyWords lilikuwa ni kutoa istilahi zinazopendekezwa zote kutoka kwenye korasi ya afya. Ilitumika kuhesabu maneno ambayo ni muhimu katika maandishi, yaani, maneno yanayotumika mara nyingi zaidi au mara chache zaidi katika kila korasi. Kupitia utendaji huu, istilahi zilizotumika katika korasi ya uchambuzi (afya) ziligunduliwa. Hapa, marudio ya kila neno katika orodha ya maneno ya korasi ya afya yalilinganishwa na marudio ya neno hilo huko orodha ya maneno ya marejeleo. Matokeo yalikuwa ni orodha ya maneno muhimu, au maneno ambayo marudio yake ni ya juu katika korasi ya uchambuzi kuliko katika RC. Neno lolote ambalo limepatikana kuwa bora zaidi katika wingi wake katika maandishi basi linachukuliwa kuwa "muhimu". Maneno ya msingi yanatolewa kwa mfuatano wao wa neno lenye kutokeza zaidi. Kazi ya KeyWords iliandaa orodha ya istilahi zinazopendekezwa kama inavyoonyeshwa katika Jedwali 4.

p12-01.png

p13-01.png

Jedwali 4: Maneno ya kwanza 30 ya matokeo ya orodha ya maneno muhimu

Lengo ni kwenye istilahi za afya zinazotokea katika orodha hii ya kwanza ya 30. Nambari ya 2 ni neno dorh 'doc' ambalo ni kifupi cha udorhodere 'daktari'. Marudio yake ni 192 katika korasi ya afya, na ni sifuri (0.00) katika RC. Maneno ambayo ni muhimu ni 350.27. Nambari ya 6 ni neno HIV lenye masafa ya 154 katika korasi ya afya, na masafa ya 13.00 katika RC. Umuhimu wake ni 202.92. Neno lezamaphilo 'ya afya' lililo katika nafasi ya 19 lina mara 79 katika korasi ya afya, na mara 1 katika RC. Umuhimu wake ni 134.34. Neno ubulwelwe 'ugonjwa' lililo katika nafasi ya 24 lina mara 86 katika korasi ya afya na mara 5 katika RC. Ni 123.24 katika umuhimu. Neno weengazi 'ya damu' lililo katika nafasi ya 25, lina mara 83 katika korasi ya afya na mara 4 katika RC. Ni 123.02 katika umuhimu.

Wakati wa kuzingatia maneno muhimu katika Jedwali 4, inaonekana kuwa maneno mengi ya afya, kutoka korasi ya utafiti huu, yana masafa sifuri katika RC. Hii ni dhahiri katika kesi ya dorh 'dr', sista 'dada', TB 'TB', dorhodere 'daktari', iingazi 'damu', wesibhedlela 'wa hospitali'. Ni muhimu kutambua kuwa kazi ya maneno muhimu ilifanikiwa kutambua maneno 138 tu ya afya. Changamoto kuu hapa ni istilahi zenye maneno mawili au zaidi, yaani mnyororo wa maneno (maneno mawili au zaidi) ambayo yanachukuliwa kuwa kitengo kimoja cha msamiati. Kitendakazi cha KeyWords hakitambui wala hakitoi istilahi za maneno mengi. Neno lenye maneno mengi kama ikankere yomlomo wesibeletho 'cervical cancer' huonekana kama maneno matatu tofauti, yenye viwango na masafa tofauti. Kwa hiyo, ni neno tu ikankere linalotokana na neno la Kiafrikaans 'kanker' litakaloonekana kama neno la afya. Neno umlomo litatafsiriwa tu kama'mdomo' na wesibeletho litatafsiriwa kama 'wa tumbo la uzazi'. Hii inamaanisha kuwa maneno mawili hayo (umlomo na wesibeletho) yataonyeshwa kama maneno yasiyo ya afya. Kufuatia utambuzi wa utendaji wa KeyWords wa maneno 138 tu, tulichunguza kwa mkono orodha ya maneno ya maneno ya afya na kukusanya jumla ya maneno 582 ya afya. Hii inaonyesha kuwa utendaji wa KeyWords ulipuuza maneno mengi. Picha 2 inaonyesha wazi changamoto zinazohusiana na kutambua maneno yenye maneno mengi.

p14-01.png

Picha 2: Matokeo ya kazi ya KeyWords kwenye istilahi za maneno mengi

Picha 2 inaonyesha toleo la kwanza la istilahi zinazopendekezwa ambazo zilitafutwa kwa nusu-otomatiki. Kulingana na picha hii, istilahi za maneno mengi hazitambuliwi na kutolewa na utendaji wa KeyWords. Kwa sababu utendaji wa KeyWords hauwezi kupanga aina/maumbo mbalimbali ya orodha ya istilahi zinazopendekezwa, wala hauwezi kutambua istilahi za maneno mengi, maneno yaliyotokana na utendaji wa KeyWords yalipaswa kuthibitishwa kwa mikono. Kwa hiyo, watafiti hao walipaswa kupanga kwa mkono istilahi fulani na pia kutambua kwa mkono istilahi za maneno mengi. Kwa mfano, neno namba 37, sikhandeli linatafsiriwa takriban kama "mzuiaji". Neno kamili linaweza kuwa sikhandeli-magciwana ambalo linatafsiriwa takriban kama 'mzuiaji wa vimelea', na 'antibiotic' kama neno sahihi la afya, au isikhandeli kuvuvuka ambalo linatafsiriwa takriban kama 'mzuiaji wa uvimbe', na 'anti-inflammatory' kama neno sahihi la afya. Istilahi nambari 44 pia ni istilahi ya maneno mengi ambayo istilahi kamili ya maneno mengi ni sibulala magciwana inayotafsiriwa takriban kama 'mwenye kuua vijidudu'. Neno sahihi la afya ni 'antibiotiki'. Picha 2 inathibitisha kwamba utendaji wa KeyWords kweli unapata shida kutambua istilahi za maneno mengi. Kufuatia hili, tunajadili utendaji wa Concord.

## c. Kazi ya Concord

Ili kutengeneza konkodansi, tulianza kwa kuchagua faili ya maandishi. Baada ya faili la maandishi kuchaguliwa, maneno ya kutafuta yaliingizwa. Picha 3 inaonyesha konkodansi kwa neno la utafutaji ubulwele 'ugonjwa'.

p15-01.png

Picha 3: Concord kwenye neno la utafutaji ubulwele "ugonjwa"

Picha 3 inaonyesha wazi kazi ya Concord, na jukumu ililotekeleza katika kupata istilahi zaidi. Ona mistari ifuatayo:

p15-02.png

Kupitia kazi ya Concord, utambuzi wa maneno unarahisishwa, na kusababisha ugunduzi wa moja kwa moja wa maneno zaidi. Kwa mfano, utafutaji wa neno ubulwele 'ugonjwa' ulitoa aina mbalimbali za magonjwa. Katika mstari wa 1 ubulwele betjhukela'sugar diabetes', mstari wa 6, ubulwele be-monkey pox'monkey-pox', mstari wa 7 ubulwele bentumbantonga 'AIDS', mstari wa 16, ubulwele bomfutho ophezulu 'high blood pressure'. Aina hizi zote za ugonjwa zilitambuliwa kwa kutumia utafutaji wa Concord.

Kutumia utendaji wa Concord umechangia uelewa wa kina wa matumizi ya maneno katika muktadha. Iliwasaidia watafiti kuchunguza maneno ndani ya muktadha wao wa maandishi, kuwezesha utambuzi wa mifumo ya kufanana au tofauti katika maneno yanayozunguka neno la utafutaji. Kwa mfano, neno la utafutaji ubulwele 'ugonjwa' mara nyingi hufuatiwa na aina ya ugonjwa, kama ilivyoonekana. Zaidi ya hayo, inaonekana kuna mfumo thabiti wa maneno yanayotangulia neno la utafutaji. Katika hali hii, ubulwele 'ugonjwa' unatanguliwa na bahlolelwe 'walichunguzwa kwa' katika mstari 2 ebanga 'ambayo husababisha' katika mstari 7. Hii inapendekeza uhusiano kati ya neno 'ugonjwa' na maneno kama vile 'vipimo', 'sababu', na kadhalika.

Kutokana na mifano iliyotolewa, neno la utafutaji na maandishi yake yamepangwa ili mazingira ya maandishi yaweze kutathminiwa na mifumo inayozunguka neno la utafutaji inaweza kutambuliwa kwa macho. Zaidi ya hayo, kuchunguza konkodansi kunawawezesha watumiaji kuona matukio ya korasi, kuelewa jinsi maana inavyojengwa katika maandishi, kuona matukio ya pamoja ya maneno, na kutambua jinsi yanavyounda muundo wenye maana, bila kuweka dhana zilizobainishwa mapema kwenye vitengo hivi. Kama ionyeshwavyo katika Picha ya 3 juu, uchanganuzi wa konkodansi hutokeza uvumbuzi wa maneno ya ziada, ukirahisisha utaratibu wa utambulishaji wa mikono. Pia inasaidia na maneno yanayoandamana, yaani, maneno ambayo huambatana na neno muhimu. Bowker na Pearson (2002: 124) wanasema kuwa maneno yanayotumika pamoja ni maneno ambayo kwa kawaida hutokea karibu na muundo wako wa utafutaji. Maneno yanayotumika pamoja yana jukumu muhimu katika isimu ya korasi; yanarahisisha kwa mtafiti au mwanafunzi kuelewa matumizi ya maneno. Maneno yanayotumika pamoja pia husaidia katika kuelewa jinsi maneno mawili yanavyokutana kwa maana. Baadhi ya konkodansi hutoa huduma ya ziada ambayo mara nyingi hupanga maneno kwa daraja yanayoonekana karibu na muundo wa utafutaji.

Kipengele kingine muhimu cha kazi ya Concord ni uwezo wake wa kutambua semi zenye maneno mengi, sifa ambayo haipo katika kazi za Frequency WordList na KeyWords. Kwa hiyo, kazi ya Concord ilitokeza matokeo mazuri zaidi kwa habari ya kutambulisha semi za neno moja na semi za maneno mengi. Hii ni dhahiri katika mistari ifuatayo:

Line 1: ubulwele betjhukela/ubulwele beswigiri 'diabetes' (loosely translated as 'disease of sugar')

Line 6: ubulwele be-monkey pox 'monkey pox' (loosely translated as 'disease of monkey pox')

Line 23: ubulwele besifuba 'TB' (loosely translated as 'disease of the chest')

Orodha ya Masafa ya WordList na utendaji wa KeyWords zingetambua tu ubulwele 'ugonjwa', monkey-pox 'ndui ya nyani', betjhukela 'ya sukari' na besifuba 'ya kifua'.

Katika sehemu hii, utambuzi, utoaji, na uchambuzi wa maneno zinajadiliwa kwa kutumia WST pamoja na mbinu za mkono. Kazi zote za WST zinatumika kikamilifu kwa uthibitisho wa mkono wa matokeo. Kati ya kazi hizi, kazi ya Concord inajitokeza zaidi kwa kutoa istilahi zaidi, ikiwa ni pamoja na semi zenye maneno mengi ambazo hazikukamatwa na kazi za WordList na KeyWords.

## Hitimisho

Utoaji wa istilahi kwa nusu-otomatiki katika lugha za Afrika hutoa matokeo muhimu, hasa katika kushughulikia upungufu wa istilahi maalum katika isiNdebele. Istilahi zilizotolewa kutoka kwa korasi maalum au korasi za lugha kwa ajili ya lengo maalum (LSP) hutumika kama msingi muhimu wa uandishi wa kamusi za uwanja wa somo kwa kutoa istilahi sahihi na zinazohusiana na muktadha. Utafiti huu umethibitisha faida ya utoaji wa nusu-otomatiki wa istilahi katika kuchangia msingi huu. Wakati wa kutumia programu kama WST katika usindikaji wa korasi asilia ili kutoa na kutambua istilahi za neno moja na istilahi za maneno mengi, wingi wa istilahi ulihitaji utambuzi wa mkono. Hata hivyo, utambuzi wa mkono haupotezi asili ya korasi-inayoendesha ya njia hiyo. Uchimbaji wa istilahi unaoongozwa na korasi unathibitisha kuwa muhimu katika kupunguza upungufu wa istilahi, hata katika lugha zenye rasilimali chache kama isiNdebele.

Matumizi ya WST katika kutolea na kuchambua data kutoka kwa korasi zinazopatikana yanaonyesha uwezo wake wa kutumika katika maeneo mbalimbali ya utafiti kama vile sheria, uchumi, na dini. Inaonekana kutoka kwa utafiti huu kwamba kutumia kazi zote za WST ni muhimu kwa sababu kazi hizi zinajikamilishana. Maneno yanayopuuzwa na kazi moja huenda yakashikwa na nyingine. Kazi ya Concord, hasa yenye uwezo wa kutambua istilahi za maneno mengi, inaonyesha matokeo bora zaidi ikilinganishwa na kazi za Frequency WordList na KeyWords.

Maneno ya afya yanayotambulishwa katika uchunguzi huu yamekusudiwa yawasiliane na watu wa kawaida badala ya kati ya wataalamu katika nyanja za afya. Kwa hiyo, ikizingatiwa ukosefu wa rasilimali katika uwanja wa kamusi za isiNdebele, hasa ukosefu wa kamusi za madhumuni maalum, mkusanyiko huu wa istilahi za afya unawakilisha mkusanyiko wa kawaida wa istilahi za afya kwa ujumuishaji katika kamusi ya jumla. Istilahi ni muhimu katika leksikografia, kuhakikisha tafsiri thabiti kupitia maingizo ya kamusi. Aidha, kama lugha na jamii zinabadilika, istilahi huonyesha mabadiliko haya, na kuathiri uwezekano wa kujumuisha maneno mapya. Kwa hiyo, kuzingatia kwa makini istilahi ni muhimu kwa kudumisha kazi za leksikografia zinazohusika na muhimu.

Matokeo ya utafiti huu yana umuhimu kwa watafsiri wa lugha ya isiNdebele, wanafunzi wa leksikografia, walimu, na wataalamu wa lugha, kwa kutoa ufahamu kuhusu jukumu la teknolojia katika maendeleo ya rasilimali za istilahi. Zaidi ya hayo, inachangia usanifishaji wa istilahi za afya zinazotumika kwa njia isiyo thabiti kwa mawasiliano katika taasisi za afya.

Sasa hivi, kutokana na ukosefu wa korasi za isiNdebele zinazojumuisha istilahi za afya, ilihitajika kukusanya wigo mpana wa istilahi za afya kwa ujumla. Utafiti wa siku zijazo utahitaji kuzingatia kutumia korasi kubwa zaidi ili kukusanya istilahi katika nyanja nyingine za afya maalum.

## Shukrani

Ufahamu ulioshirikishwa na Gertrud Faass wakati wa usimamizi wa pamoja wa utafiti wa awali wa udaktari, msaada uliotolewa na Marissa Griesel na zana za NCHLT Lemmatiser na Morphological Decomposer, na maoni ya kujenga kutoka kwa wachambuzi wawili wasiojulikana wanatambuliwa kwa shukrani.

## Maelezo ya mwisho

2. https://www.vukuzenzele.gov.za

3. https://repo.sadilar.org/handle/20.500.12185/272

4. Ingawa neno la kwanza lenye masafa ya juu zaidi katika Jedwali 4 ni neno lisilo la afya, yaani umrhatjhi 'DJ wa redio', litapuuzwa kwa madhumuni ya utafiti huu kwa sababu korasi zinazohusika zilitokana na mahojiano ya redio yaliyowasilishwa kwa maandishi ambayo yote yalijumuisha neno hili mara kwa mara. Neno hili lina masafa ya 281.00 katika korasi ya afya, na hakuna masafa katika RC.

## Maelezo

1 Ndebele ya Kusini inapaswa kutofautishwa na Ndebele ya Kaskazini (ISO 639-3: nde), inayozungumzwa Zimbabwe (angalia https://iso639-3.sil.org/)

## Marejeo

Bowker, L. and J. Pearson. 2002. Working with Specialized Language: A Practical Guide to Using Corpora. London: Routledge.

Eiselen, R. and M. Puttkammer. 2014. Developing Text Resources for Ten South African Languages.

Calzolari, N. et al. (Eds.). 2014. Proceedings of the 9th International Conference on Language Resources and Evaluation (LREC '14), Reykjavik, Iceland, May 26–31, 2014: 3698-3703. Reykjavik, Iceland: European Language Resources Association (ELRA).

Engelbrecht, C., N.C. Shangase, S.J. Majeke, S.Z. Mthembu and Z.M. Zondi. 2010. IsiZulu Terminology Development in Nursing and Midwifery. Alternation 17(1): 249-272.

Finlayson, R. and M. Madiba. 2002. The Intellectualisation of the Indigenous Languages of South Africa: Challenges and Prospects. Current Issues in Language Planning 3(1): 40-61.

Gouws, R.H. and D.J. Prinsloo. 2005. Principles and Practice of South African Lexicography. Stellenbosch: SUN PReSS.

Jiyane, D.M. 1994. Aspects of isiNdebele Grammar. Unpublished M.A. Dissertation. Pretoria: University of Pretoria.

Khumalo, L. 2015. Semi-automatic Term Extraction for an isiZulu Linguistic Terms Dictionary. Lexikos 25: 495-506.

Khumalo, L. 2018. Towards an isiZulu National Corpus.

Du Plessis, A.H. and S.E. Bosch (Eds.). 2018. African Association for Lexicography, 23rd International Conference, June 27–29, 2018, University of the Western Cape, Cape Town, South Africa: Abstracts and Programme: 26-29. Cape Town: AFRILEX.

Madiba, M. 2004. Parallel Corpora as Tools for Developing the Indigenous Languages of South Africa with Special Reference to Venda. Language Matters 35(1): 133-147.

Malele, N.J. 2021. The Use of Corpora in the Compilation of a Specialised English–isiNdebele Glossary of Medical Terms. Unpublished D.Litt. et Phil. Thesis. Pretoria: University of South Africa.

Mawonga, S., P. Maseko and D. Nkomo. 2014. The Centrality of Translation in the Development of African Languages for Use in South African Higher Education Institutions: A Case Study of a Political Science English–isiXhosa Glossary in a South African University. Alternation Special Edition 13: 55-79.

NCHLT isiNdebele Lemmatiser. 2018. https://repo.sadilar.org/handle/20.500.12185/303 [15 April 2024].

NCHLT isiNdebele Morphological Decomposer. 2018. https://repo.sadilar.org/handle/20.500.12185/304 [15 April 2024].

Ndhlovu, K. 2014. Term-creation Strategies Used by Ndebele Translators in Zimbabwe in the Health Sector: A Corpus-based Approach. Stellenbosch Papers in Linguistics Plus 43: 327-344.

Nkomo, D. and M. Madiba. 2011. The Compilation of Multilingual Concept Literacy Glossaries at the University of Cape Town: A Lexicographical Function Theoretical Approach. Lexikos 21: 144-168.

Prinsloo, D.J. 2015. Corpus-based Lexicography for Lesser-resourced Languages — Maximizing the Limited Corpus. Lexikos 25: 285-300.

SADiLaR. 2024. South African Centre for Digital Language Resources. https://repo.sadilar.org/handle/20.500.12185/272/ [25 March 2024].

Scott, M. 2010. WordSmith Tools (Version 5.0). [Computer software]. Liverpool: Lexical Analysis Software.

Taljard, E. and S.E. Bosch. 2006. A Comparison of Approaches to Word Class Tagging: Disjunctively vs. Conjunctively Written Bantu Languages. Nordic Journal of African Studies 15(4): 428-442.

Taljard, E. and G.-M. de Schryver. 2002. Semi-automatic Term Extraction for the African Languages, with Special Reference to Northern Sotho. Lexikos 12: 44-74.

Vuk'uzenzele newspaper English–isiNdebele. Government Communication & Information System (GCIS). https://www.vukuzenzele.gov.za [25 March 2024].
