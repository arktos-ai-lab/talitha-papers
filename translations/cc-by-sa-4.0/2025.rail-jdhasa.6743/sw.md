> Machine translation (sw) of "An exploration of the computational identification of English loan words in Sesotho" by Mmasibidi Setaka, Menno Van Zaanen, https://upjournals.up.ac.za/index.php/dhasa/article/view/6743, licensed Creative Commons Attribution-ShareAlike 4.0 International (https://creativecommons.org/licenses/by-sa/4.0/). Translation by Ernst van Gassen (Arktos AI Lab), made with open models (fix-deepseek-v4-pro, fix-qwen3.5-397b, glossary, madlad-7b, opus-mt, qwen3.6-27b, rescue-deepseek-v4-pro); checked against the original by automated review, and sentences with errors were replaced by another open-model translation; not reviewed by a human; changes were made.

## Uchunguzi wa utambuzi wa kikompyuta wa maneno ya mkopo ya Kiingereza katika Kisotho

Mmasibidi Setaka, Menno Van Zaanen

**Taasisi**  
Mmasibidi Setaka  
South African Centre  
for Digital Language Resources  
North-West University  
Potchefstroom  
South Africa  
Menno van Zaanen  
South African Centre  
for Digital Language Resources  
North-West University  
Potchefstroom  
South Africa  
  


## Muhtasari

Afrika Kusini, ikiwa na lugha rasmi kumi na mbili, ni nchi yenye lugha nyingi kiasili. Kwa hivyo, wazungumzaji wa lugha nyingi wamekuwa katika mawasiliano ya moja kwa moja. Hii imesababisha mchanganyiko wa maneno na vishazi kati ya lugha. Katika makala haya, tunatoa mbinu ya kutambua maneno ambayo (yanayowezekana) yamekopwa kutoka lugha nyingine. Tunajaribu mbinu yetu kwa kujaribu kutambua maneno ambayo yalihama kutoka Kiingereza kwenda Kisotho (au yanayowezekana kwa njia nyingine). Ili kufanya hivyo, tunaanza na kamusi ya lugha mbili ya Kisotho-Kiingereza (Bukantswe). Kisha tunatengeneza mbinu ya ulinganishaji wa kileksikografia ambayo inachukua jozi ya vipashio vya kileksika (Kiingereza na Kisotho) na kukokotoa anuwai ya vipimo vya umbali. Vipimo hivi vya umbali hutumika kwa maneno ghafi (yaani, kulinganisha tahajia), lakini kwa kutumia algoriti ya Soundex, ulinganisho wa kikaribu wa kifonolojia unaweza pia kufanywa. Kwa bahati mbaya, Bukantswe haina ufafanuzi kamili wa maneno ya mkopo, kwa hiyo tathmini ya kiasi haiwezekani kwa sasa. Tunatoa uchambuzi wa kikwalitaji wa matokeo, unaoonyesha kwamba maneno mengi ya mkopo yanaweza kupatikana, lakini katika baadhi ya matukio vipashio vya kileksika vyenye ufanano mkubwa si maneno ya mkopo. Tunajadili hali tofauti zinazohusiana na athari za tahajia, fonolojia, muundo wa silabi, na mofolojia. Mbinu yenyewe haitegemei lugha, kwa hiyo inaweza pia kutumika kwa jozi nyingine za lugha, kwa mfano, Afrikaans na Sesotho, au lugha zinazohusiana zaidi, kama vile isiXhosa na isiZulu.

## 1 Utangulizi

Katika mazingira ya lugha nyingi, wazungumzaji wa lugha tofauti huwa mara kwa mara katika mgusano wa moja kwa moja wao kwa wao, jambo ambalo mara nyingi huathiri lugha zao. Katika nchi ya lugha nyingi kama vile Afrika Kusini, ambako kuna lugha rasmi kumi na mbili (Afrikaans, Kiingereza, Sepedi, Sesotho, Setswana, Siswati, Tshivenḓa, Xitsonga, isiNdebele, isiXhosa, isiZulu, na, iliyoongezwa hivi karibuni, Lugha ya Ishara ya Afrika Kusini) na lugha nyingine kadhaa zisizo rasmi, mabadiliko ya lugha kupitia mchakato wa ukopaji hayaepukiki (Campbell, 2013).

Mgusano wa lugha unaweza kuwa na athari mbalimbali pana kwa lugha. Kwa mfano, kukopa vipengele mbalimbali kama vile vipashio vya kileksika, kimofolojia, au kifonolojia (Hock, 1991), lakini pia ubadilishaji msimbo au uchanganyaji msimbo ni uwezekano. Miongoni mwa vipengele hivyo, kukopa vipashio vya kileksika kwa kawaida hutokea kwa urahisi zaidi (Bergerson, 2011). Kiwango ambacho vipashio vya kileksika vya lugha moja vinaweza kubadilishwa huathiriwa na mambo mbalimbali, kama vile hadhi ya kijamii ya lugha na utumikaji katika maisha ya kila siku (miongoni mwa mengine).

Kwa kuzingatia kwamba ukopaji wa vipashio vya kileksika hutokea mara nyingi zaidi, itakuwa muhimu kuwa na njia ya kiotomatiki, isiyo na upendeleo ya kutambua vipashio ambavyo huenda vimekopwa. Ingawa inaweza kuwa vigumu kuamua kwa njia ya kiotomatiki ikiwa vipashio vya kileksika vimekopwa au la, au kutoka lugha gani vipashio hivyo vimekopwa, kuwa na njia ya kiotomatiki ya kutambua vipashio vya kileksika vinavyoweza kuwa vimekopwa kutasaidia sana katika utambuzi wa vipashio hivyo.

Kwa kuwa vipashio vya kileksika vilivyokopwa huonyesha ufanano katika kiwango cha kiothografia au kifonemiki, inaweza kuwa rahisi kuvitambua kwa kutumia kipimo cha ufanano wa kikompyuta. Tunachukua mkabala sawa na ule wa kukokotoa ufanano wa maandishi. Ingawa vipimo vya ufanano wa maandishi hukokotoa ufanano kati ya maandishi (tazama, kwa mfano, Majumdar (2025)) kwa kuzingatia mwingiliano wa kileksika kati ya maandishi mawili, sisi tunavutiwa na mwingiliano kati ya vipashio vya kileksika. Kwa maneno mengine, tutatumia vipimo vya ufanano kukokotoa mwingiliano wa herufi kati ya vipashio viwili vya kileksika.

Ikiwa tunataka kutambua kiwango cha ukopaji wa kileksika kati ya lugha mbili, tunahitaji kulinganisha leksika za lugha hizo. Kwa hakika, tungependa kujua ni vipashio vipi vya kileksika katika lugha hizo mbili vinavyohusiana (kwa uwezekano mkubwa kimaana kwani maneno ya mkopo kwa kawaida huwa na maana inayofanana sana). Kwa hili, kamusi ya lugha mbili ni muhimu, kwa sababu vipashio vya kileksika katika lugha hizo mbili vimeunganishwa kwa kuzingatia maana yake. Katika utafiti huu, tunatumia kamusi ya mtandaoni ya Bukantswe ya Kisotho-Kiingereza (Olivier, 2016), ambayo ina zaidi ya viingizo 10,000. Ufanano wa kileksika kati ya jozi za vipashio vya kileksika vya Kisotho-Kiingereza unaweza kisha kukokotolewa kwa kutumia aina mbalimbali za vipimo vya ufanano.

Lengo la makala haya ni kuchunguza uwezekano wa kutambua maneno ya mkopo kutoka Kiingereza kwenda Kisotho kwa kutumia mbinu za kikompyuta. Ingawa hatutarajii mbinu ya kikompyuta kutoa maamuzi ya mwisho kuhusu kama vipashio vya kileksika ni maneno ya mkopo (kwani hilo kwa uwezekano mkubwa linahitaji uchunguzi zaidi wa kiisimu), mbinu hiyo inapaswa kusaidia kutambua maneno ya mkopo yanayowezekana, jambo ambalo litaruhusu mbinu bora zaidi kwa uchunguzi kamili zaidi wa maneno ya mkopo kutoka Kiingereza kwenda Kisotho.

Utafiti huu unafanyika katika muktadha wa lugha za Afrika Kusini, ambazo, kutokana na mwingiliano mkubwa kati ya wazungumzaji wa lugha tofauti, zinaunda mazingira bora kwa uchunguzi wa mgusano wa lugha na mabadiliko ya lugha. Kuwa na njia za kiotomatiki za kusaidia kutambua mabadiliko ya lugha, kama vile ukopaji wa kileksika au maneno ya mkopo, kutawezesha utafiti uliolenga zaidi na wenye ufanisi wa muda kuhusu masuala haya. Kwa mfano, Zulu (2013) anataja kwamba kazi ndogo imefanywa kuhusu vipimo vya umbali na hili ni la dharura zaidi kwa lugha za Afrika Kusini. Ingawa lengo hapa ni mwingiliano wa Kisotho-Kiingereza, kazi hii inaweza pia kutumika kwa jozi nyingine za lugha (za Afrika Kusini).

Makala imeundwa kama ifuatavyo. Tunaanza na usuli mfupi kuhusu mgusano wa lugha na ufanano wa kileksika. Kisha, tunatoa mbinu ambapo tunajadili ukusanyaji wa data uliotumika pamoja na vipimo vilivyopendekezwa vya kukokotoa ufanano wa kileksika. Kisha tunatumia vipimo hivi kwenye ukusanyaji wa data na kutoa muhtasari wa matokeo. Hii inafuatwa na mjadala wa matokeo na hatimaye tunatoa hitimisho.

## 2 Usuli

Katika makala hii, tutaangalia utambuzi wa maneno ya mkopo katika Kisotho kutoka Kiingereza. Kisotho ni mojawapo ya lugha rasmi za Afrika Kusini, Lesotho, Zimbabwe, Zambia, na Botswana na kinahusiana kwa karibu na Sepedi (Kisotho cha Kaskazini) na Setswana. Kinyume chake, Kiingereza, sehemu ya kundi la lugha za Kijerumaniki (Gmc), ni lugha rasmi katika nchi nyingi, zikiwemo Afrika Kusini, Lesotho, na nyingine nyingi. Kiingereza kinachukuliwa kuwa lugha ya kimataifa (Eventhough, 2012; El Garras, 2025; Mnguni, 2021; Kamwangamalu and Moyo, 2003; Kula and Marten, 2008).

Kisotho na Kiingereza vimekuwa katika mgusano wa karibu nchini Afrika Kusini kwa muda. Nchini Afrika Kusini, Kiingereza kilianzishwa wakati wa karne ya 19, na kufikia mwisho wa karne hiyo, kilikuwa kinatumika katika jamii nyingi za watu weusi pia (Silva, 1997). Kinyume na usuli huu, mgusano wa lugha kati ya Kiingereza na Kisotho haukuepukika. Kutokana na mienendo ya nguvu kati ya lugha hizo mbili, Wasotho (jamii zinazozungumza Kisotho) walilazimika kujifunza Kiingereza, jambo ambalo lilipelekea Kisotho kukopa maneno kutoka Kiingereza. Zaidi ya hayo, marekebisho (kifonolojia, kimofolojia, kisarufi) ya maneno ya mkopo ya Kiingereza yalifanyika ili kuyafaa vizuri maneno ya mkopo ya Kiingereza katika Kisotho (Kunene, 1963). Kutokana na asili ya uhusiano kati ya Kiingereza na Kisotho, ilikuwa hasa Kisotho kikikopa kutoka Kiingereza (na si kinyume chake). Kumbuka kwamba michakato kama hiyo ilifanyika kwa Kiafrikana (Majola na Lemeko, 2024).

Katika Southern Sotho Words of English and Afrikaans Origin, Kunene (1963) anachunguza, analinganisha, na anajadili mbinu za kurekebisha maneno ya asili ya Kiingereza na Kiafrikana kwa miundo ya kisarufi na kifonemiki ya Kisotho cha Kusini (Kisotho). Idadi ya mifano imetolewa inayoonyesha ushawishi wa Kiingereza (na Kiafrikana) kwenye leksimu ya Kisotho. Hii inaonyesha ukopaji mkubwa wa kileksimu kati ya lugha hizo ingawa lugha hizo ni tofauti sana.

Mifano katika Kunene (1963) huchaguliwa kwa mkono ili kuonyesha aina tofauti za urekebishaji wa maneno ya mkopo katika Sesotho. Mbinu kama hiyo inafaa kwa kuelezea aina mbalimbali za maneno ya mkopo na marekebisho yake, lakini hairuhusu uchanganuzi wa kiasi zaidi wa maneno ya mkopo. Kwa hili, njia ya kiotomatiki zaidi ya kutambua maneno ya mkopo yanayowezekana inahitajika.

## 2.1 Mawasiliano ya Lugha

Mgusano wa lugha ni jambo linalotokea wakati wazungumzaji wa lugha tofauti wanapoingiliana na lugha zao zinaathiriana (Matras, 2020). Unaweza kusababisha mabadiliko ya lugha, kwa mfano, kupitia ukopaji wa maneno, lakini unaweza hata kusababisha lugha mpya. Kwa ujumla, mwingiliano huo una uwezo wa kuathiri lugha kama tunavyozijua, na kusababisha nyongeza, upunguzaji, mabadiliko, na mfanano unaoonekana katika leksika zao. Kwa hivyo, taarifa kuhusu jinsi mwingiliano kati ya lugha hizo ulivyofanyika zinaweza pia kutufundisha kuhusu historia ya lugha hizi.

Kihistoria, barani Afrika, Asia ya Kusini-Mashariki, na Oceania, lugha za Kijerumaniki ziligusana na lugha nyingine, hasa kutokana na shughuli za ukoloni na biashara. Riehl (2025) ameona lugha nyingi zikibadilisha na kupitisha sehemu fulani za lugha moja na kisha kuziingiza katika lugha zao wenyewe. Katika muktadha wa ushawishi wa lugha za Kijerumaniki kwenye lugha za Afrika Kusini, ni muhimu kuwa na zana zinazoweza kusaidia kutambua ushawishi huu (nusu-)otomatiki.

## 2.2 Ufanano wa lugha

Kuna njia kadhaa za kupima athari za mgusano wa lugha kwenye lugha mbalimbali. Pamoja na mgusano wa lugha huja aina tofauti za ufanano na vipimo, ambavyo vinaweza kutumika kwenye lugha, kama vile ufanano wa kileksika, dialektometria, leksikostatistika, na vingine vingi. Kwa ajili ya makala hii, tutashiriki kwa ufupi vichache kati yake.

Ufanano wa kileksika ni dhana ya uchakataji wa lugha asilia inayozingatia ufanano uliopo kati ya maneno na maandishi ya lugha tofauti. Kulingana na Ethnologue, ni asilimia ya ufanano wa kileksika kati ya aina mbili za kilugha, ambayo huamuliwa kwa kulinganisha seti ya orodha za maneno sanifu na kuhesabu zile fomu zinazoonyesha ufanano katika umbo na maana. Hili linavutia hasa kwa lugha nyingi zenye rasilimali chache (kama vile Sesotho) ambazo zinashiriki ufanano fulani wa kileksika na baadhi ya lugha zenye rasilimali nyingi (kama vile Kiingereza) (Maurya et al., 2023).

Mifumo mingi imependekezwa ili kujenga rasilimali kiotomatiki kwa kuzingatia ufanano wa kileksika (Jadi et al., 2016). Ili kutoa mifano michache ya utafiti wa awali katika eneo la ufanano wa kileksika, tunataja kazi inayolinganisha Kijerumani na Kiafrikana (Bergerson, 2011), lugha za Khelobedu, Tshivenḓa, na Sepedi (Tebogo na Mandende, 2023), Kiingereza, Sesotho, na Kiafrikana (Kunene, 1963), Kiingereza na Kireno (Günther et al., 2019), na Kiingereza na Kijerumani (García na de Souza, 2014).

Kazi zinazohusiana pia zinaweza kupatikana katika uwanja wa lahajametria (ambayo inalenga kupima umbali kati ya lahaja za lugha). Lahaja za lugha mara nyingi zinaelewekana kwa pande zote, ikimaanisha kuwa wazungumzaji wa lahaja moja wanaweza kuwaelewa wazungumzaji wa lahaja nyingine (Gooskens na Van Heuven, 2022). Hii inamaanisha kuwa utafiti katika uwanja huu unaweza kulenga tofauti za kiisimu kati ya lahaja. Tofauti ya kileksika mara nyingi iko wazi kati ya lahaja na inaweza kupimwa. Kwa hivyo, kumekuwa na anuwai pana ya kazi katika uwanja huu, tazama kwa mfano, Heeringa na Nerbonne (2001); Nerbonne na Kretzschmar (2003); Nerbonne na Kretzschmar Jr (2013); Wieling na Nerbonne (2015) kwa muhtasari wa uwanja huo. Tukiangalia utafiti kama huo kuhusu lugha rasmi za Afrika Kusini, tunapata kwamba kazi fulani imefanywa ikilinganisha isiZulu na isiXhosa (Zulu, 2013).

Ufanano wa vishazi hukagua kiwango ambacho vishazi katika lugha tofauti vinafanana. Miundo mbalimbali ya data imetengenezwa kama vile Document Index Graph, ambayo huorodhesha nyaraka za wavuti kulingana na vishazi, badala ya istilahi moja pekee (Hammouda na Kamel, 2002). Kwa hivyo, kipimo hiki hukokotoa ufanano kulingana na uwiano wa kiasi gani vinaingiliana na hutuza vishazi vyenye marudio ya juu, kiwango cha umuhimu na urefu (Momin et al., 2006).

Ufanano wa semantiki ni uhusiano kati ya dhana katika kiwango cha maana (Kolb, 2009). Katika ufanano wa semantiki, uwezekano wa kutokea kwa dhana huamuliwa na marudio yake katika korasi (Li et al., 2003). Ingawa imekuwa sehemu ya mijadala ya uchakataji wa lugha asilia na urejeshaji wa taarifa kwa miaka mingi, imekuwa tatizo kwa matumizi mengi ya isimu komputa na akili bandia (Li et al., 2003).

Katika kiwango cha jumla zaidi, uwanja wa leksikostatistiki hupima ufanano au tofauti kati ya lugha ambao unaonyesha kiwango cha uhusiano na hii hutoa thamani inayoelezea umbali kati ya lugha hizo. Kulingana na umbali huu, michoro ya familia za lugha inaweza kujengwa, ambayo inaonyesha uhusiano kati ya lugha na inaweza hata kutumika kuunda lugha-awali, ambazo zinaonyesha mahusiano ya kihistoria (Dyen, 1964).

Katika utafiti wote uliopita ulioelezwa katika sehemu hii, mbinu kadhaa za kikompyuta zinatumika mara kwa mara. Hasa, vipimo vinavyoelezea ufanano au umbali kati ya vipashio vya kileksika, kama vile umbali wa uhariri au umbali wa Levenshtein (Wagner na Fischer, 1974) au umbali wa Damerau (Damerau, 1964), vinatumika. Hapa pia tunatumia umbali wa Levenshtein, lakini pia tunazingatia idadi ya vipimo vya ziada vinavyotoka katika uwanja wa urejeshaji wa taarifa, ambapo vipimo hivyo hutumika kutathmini seti ya nyaraka zilizopatikana na mfumo wa urejeshaji wa taarifa.

## 3 Mbinu

Ili kutambua ni maneno gani ya Kiingereza yanaweza kuwa yameathiri au yamejumuishwa katika Kisotho, tunahitaji ufikiaji wa vipashio vya kileksika katika lugha zote mbili. Kwa hakika, vipashio vya kileksika vinapaswa kuwa tafsiri za kila kimoja. Kamusi za lugha mbili hutoa hasa hili: vipashio vya kileksika katika kamusi vinaoanishwa kulingana na maana yake. Kwa kupewa jozi za vipashio vya kileksika, tunaweza kisha kuchunguza ikiwa vipashio vya kileksika katika lugha zote mbili vinafanana vya kutosha.

Kuanzia na jozi ya vipashio vya kileksika tunahitaji kuamua ikiwa maneno yanafanana vya kutosha hivi kwamba yanaweza kuwa na uhusiano. Ili kuamua ikiwa neno linaweza kuwa neno la mkopo, tunadhani kwamba, katika hali kama hiyo, maneno yanapaswa kufanana kiorthografia au kifonolojia (na wakati huo huo kwamba maneno ambayo si maneno ya mkopo hayafanani kiorthografia na kifonolojia). Tunatekeleza aina mbalimbali za vipimo vya umbali na ufanano ili kusaidia kutambua jozi za maneno ya mkopo.

Ingawa mbinu inayopendekezwa haitegemei lugha, katika makala hii, tutazingatia jozi za maneno za Kisotho-Kiingereza. Tayari tunajua kwamba Kisotho kimekopa kutoka Kiingereza kwani vipashio kadhaa vya kileksika vimewekwa alama hivyo katika ukusanyaji wa data tunaoutumia (tazama hapa chini). Kumbuka kwamba katika makala hii, tunadhani kwamba kuna maneno ambayo yaliingizwa katika Kisotho kutoka Kiingereza, lakini inaweza pia kuwa kwamba baadhi ya maneno ya Kisotho yamechukuliwa katika Kiingereza (cha Afrika Kusini). Mbinu hii haitambui mwelekeo.

## 3.1 Ukusanyaji wa Data

Ili kuchunguza ni maneno gani ni maneno ya mkopo (yanayowezekana), tunahitaji vipashio vya kileksika katika lugha hizo mbili. Vipashio hivi vya kileksika vinaweza kutolewa kutoka korasi (kubwa) za lugha hizo, ambazo zinaweza kutoa orodha za vipashio vya kileksika. Hata hivyo, katika hali kama hiyo haijulikani ni maneno yapi katika lugha hizo mbili yana maana sawa. (Tunadhani kwamba maneno ya mkopo yana maana sawa.) Kupangilia maneno yenye maana sawa katika lugha mbili ni changamoto. Hata hivyo, kamusi za lugha mbili hutoa vipengee vya kileksika katika lugha mbili ambapo vipengee hivyo vya kileksika vimeunganishwa moja kwa moja kwa msingi wa maana yake.

Hapa, tunatumia Kamusi ya Lugha Mbili ya Bukantswe ya Kisotho-Kiingereza, ambayo imetengenezwa na Olivier, Masilo, na Thejane na inapatikana kwa umma. Katika ukusanyaji huu wa data, kila mstari una jozi ya vipengee vya kileksika (vilivyotenganishwa kwa kichupo) huku kipengee cha kileksika cha Kisotho kikiwa katika safu ya kwanza na Kiingereza kinacholingana katika safu ya pili. Safu ya Kiingereza wakati mwingine pia ina taarifa fulani za ziada katika mabano, kama vile aina za maneno (k.m., kiv., kit., nom.) na kama kipengee cha kileksika cha Kisotho kimekopwa kutoka Kiingereza (<Eng) au Kiafrikana (<Afr). Kwa jumla, kamusi ina maingizo 10,084, lakini baadhi ya maingizo yana vipashio vingi vya kileksika (vilivyotenganishwa kwa koma). Baada ya kugawanya vipashio hivi na kuondoa maingizo yaliyorudiwa, ukusanyaji wa data una maingizo 12,958.

## 3.2 Vipimo

Ili kulinganisha jinsi vipashio viwili vya kileksika vinavyofanana, tunahesabu umbali wake. Kuna metriki nyingi zinazoweza kutumika kwa kusudi hili. Jedwali la 1 linatoa muhtasari wa metriki zilizotumika katika makala hii. Kumbuka kuwa metriki zilizotumika hapa zinalenga tahajia (na kupitia Soundex kwenye matamshi). Kwa mfano, metriki zinazozingatia miktadha ya matumizi ya kipashio cha kileksika, kama vile mifano ya vekta za neno (Turney na Pantel, 2010), hazitumiki hapa. Metriki kadhaa zilizotumika zinatoka katika uwanja wa urejeshaji wa taarifa (Manning na wenzake, 2008) ili kulinganisha matokeo ya utafutaji ya mifumo tofauti ya utafutaji. Katika Jedwali 1 tunatoa jina la metriki, utekelezaji, kama metriki ni metriki ya umbali au ya ufanano, kama metriki inazingatia mpangilio wa herufi katika neno, na masafa ya thamani za metriki.

Ili kukokotoa ufanano wa neno au umbali, tunalinganisha maneno kwa kuangalia herufi zao binafsi. Metriki rahisi kiasi ya kukokotoa mwingiliano wa herufi ni metriki ya Jaccard. Metriki hii haizingatii mpangilio wa herufi. Fomula inatumika baada ya vipashio vya kileksika kubadilishwa kuwa mfuko (unaoruhusu herufi kutokea mara nyingi), jambo ambalo ni tofauti kidogo na fasili ya kawaida ya metriki ya Jaccard, inayofanya kazi kwenye seti. Vivyo hivyo, metriki za Euclidean na Cosine zinakokotolewa kwa kuzingatia vekta zinazoelezea mfuko wa herufi wa vipashio vya kileksika. Hii kimsingi inalinganisha idadi ya mara ambazo herufi hutokea katika vipashio vya kileksika moja baada ya nyingine. Umbali wa Hamming, umbali wa Levenshtein, uwiano wa Levenshtein, na metriki ya Jaro vinazingatia mpangilio wa herufi za maneno. Umbali wa Hamming unahitaji vipashio vya kileksika vyenye urefu sawa, jambo ambalo hupatikana kwa kuongeza pedi kwenye kipashio kifupi cha kileksika. Kwa umbali na uwiano wa Levenshtein, tunatumia uzani wa kawaida kwa operesheni za uhariri (moja kwa uingizaji, ufutaji, na ubadilishaji).

Metriki nyingine kadhaa zinaweza pia kutekelezwa na kufanyiwa majaribio, kama vile umbali wa Damerau-Levenshtein (Damerau, 1964) au metriki ya Jaro-Winkler (Winkler, 1990), sawa na idadi ya vibadala vya metriki za sasa (k.m., metriki ya kawaida ya Jaccard inayotegemea seti, uzani tofauti kwa umbali wa Levenshtein). Hata hivyo, kutokana na vikwazo vya nafasi tutazingatia metriki zilizo katika Jedwali 1 pekee hapa.

Metriki zilizoelezwa hadi sasa zinatumika kwa uwakilishi wa kiothografia wa vipashio vya kileksika. Hata hivyo, baadhi ya maneno yanaweza kuwa na matamshi yanayofanana hata kama uwakilishi wao wa kiothografia ni tofauti. Algoriti ya Soundex (Knuth, 1998) hupanga herufi za kiothografia zinazofanana kifonetiki kwenye alama za pamoja. (Kumbuka, hata hivyo, kwamba Soundex imeundwa kwa ajili ya Kiingereza.) Vipimo vilivyoelezwa katika Jedwali 1 vinaweza kutumika pia kwa mfuatano uliogeuzwa wa Soundex.

Vipimo tofauti na ubadilishaji wa Soundex vinatekelezwa katika Python. Tulitumia kifurushi cha Levenshtein kwa ajili ya sehemu kubwa ya metriki tofauti, na kifurushi cha Soundex ili kuchora ramani ya tahajia kwa ajili ya mifuatano ya Soundex.

## 4 Matokeo

Kwa vipengee vyote vya kileksika tunavyopata katika kamusi ya lugha mbili ya Bukantswe, tunakokotoa vipimo vya umbali kama ilivyotajwa katika Jedwali 1. Kwanza tunaangalia uwiano kati ya vipimo tofauti ili kuelewa tabia ya jumla ya vipimo tofauti kuhusiana na kila kimoja.

Kufuatia hilo, tunaangalia sampuli ya vipengee vya kileksika katika kamusi. Tunaweza kujaribu kutambua maneno ya mkopo kwa kupanga vipengee kulingana na thamani za umbali zilizokokotwa. Dhana ni kwamba vipengee vya kileksika vyenye umbali mdogo vinafanana sana (katika tahajia au katika uwakilishi wa kifonetiki katika kisa cha Soundex). Maneno haya yanaweza kuwa vipashio vya kileksika vilivyopita kutoka lugha moja hadi nyingine. Tunatoa mifano ambapo maneno ya mkopo yanatambuliwa kwa hakika, lakini pia hali ambapo vipimo havitoi taarifa sahihi. Kwa bahati mbaya, taarifa katika Bukantswe kuhusu kama vipengee vya kileksika vinatoka Kiingereza si kamili, hivyo tathmini ya kiotomatiki kikamilifu kwa sasa haiwezekani.

## 4.1 Uhusiano

Ili kuchunguza jinsi vipimo tofauti vinavyofanya kazi, kwanza tunachunguza uwiano kati ya thamani zilizokokotolewa. Kwa jumla tulitekeleza vipimo saba (Jaccard, Euclidean, Cosine, Levenshtein, uwiano wa Levenshtein, Hamming, na Jaro), lakini hivi pia vinatumika kwa uwakilishi wa Soundex, hivyo kwa jumla tuna vibadala kumi na nne vya kulinganisha.

Kuunda matriki ya uwiano kunaonyesha kuwa uwiano wote ni muhimu (α = .05), isipokuwa kwa vipimo vya Levenshtein na Cosine (p = .058) na Hamming na Jaro (p = .072). Matriki ya uwiano (iliyoonyeshwa katika Jedwali 2) inaonyesha kuwa kuna tofauti fulani kati ya matokeo ya vipimo tofauti. Kulingana na vipimo, uwiano unaweza kuanzia dhaifu sana (k.m., Levenshtein dhidi ya Cosine na r = -.02) hadi imara sana (k.m., Levenshtein dhidi ya Hamming na r = .97 na r = .94 kwa Soundex, Jaccard dhidi ya Cosine na r = .92 na r = .93 kwa Soundex, au Jaccard dhidi ya uwiano wa Levenshtein na r = .92 na r = .95 kwa Soundex). Hii ina maana kwamba tunapaswa kuzingatia ufanisi wa vipimo tofauti kivyake.

## 4.2 Uchambuzi wa vipashio vya kileksika

Kama ilivyotajwa hapo awali, taarifa kuhusu maneno ya mkopo ya Kiingereza katika Kisotho kama yalivyowekwa alama katika Bukantswe si kamili. Kwa hivyo, hatuwezi kufanya tathmini ya kikompyuta ya ukusanyaji wa data mzima. Hapa tutaangalia sampuli ya vipashio vya kileksika vinavyoonyesha umbali mdogo (kwa kuzingatia vipimo vichache).

Maneno ambayo ni tofauti sana, kwa mfano, "bonolo" dhidi ya "ease" hupata thamani ya chini kabisa kwa vipimo vya ufanano (0), na thamani za juu (kwa mfano, 4.24 kwa Euclidean, 6 kwa Hamming na Levenshtein) kwa vipimo vya umbali. Thamani zinazofanana zinapatikana kwa matoleo ya Soundex ya vipimo (2.24 kwa Euclidean, 3 kwa Hamming na Levenshtein Soundex). Kinyume chake, maneno ambayo ni sawa kabisa, kwa mfano, "radar" yana thamani ya juu zaidi kwa vipimo vya ufanano (1) na thamani ya chini kabisa kwa vipimo vya umbali (0). Matoleo ya Soundex ni sawa kabisa kwa haya.

Jedwali la 1: Muhtasari wa vipimo vya kukokotoa umbali wa kileksika. Ambapo A na B ni mifuko ya herufi za vipashio vya kileksika, ilhali ⃗A na ⃗B vinaeleza mfuatano wa herufi. Tunatoa utekelezaji, aina (umbali au ufanano), iwapo mpangilio wa herufi unazingatiwa na masafa ya thamani.

p06-01.png

Kwa maneno kama "diesel" (Kiingereza) na "disele" (Kisotho), ambayo yana herufi zilezile, lakini kwa mpangilio tofauti, tunaona kwamba kwa vipimo visivyozingatia mpangilio, thamani ni bora, lakini, kama inavyotarajiwa, vipimo vinavyozingatia mpangilio vinaonyesha tofauti ndogo (4 kwa Hamming, 2 kwa Levenshtein, 0.83 kwa uwiano wa Levenshtein, na 0.89 kwa Jaro).

Algorithmu ya Soundex ni yenye ufanisi katika maneno kama "afrika" (Sesotho) ikilinganishwa na "africa" (Kiingereza). Tahajia inafanana sana (k.m., Jaccard 0.71, Euclidean 1.41, Cosine 0.88, Levenshtein 1, uwiano wa Levenshtein 0.83, Hamming 1), tuna alama bora kwa matoleo ya Soundex ya vipimo kwa kuwa "k" na "c" zimechorwa kwa alama ileile. Katika hali kama hizi, kanuni ya Soundex ina athari kubwa katika utambuzi wa maneno yanayofanana. Hali zinazofanana hutokea kwa maneno kama "leaforikanere" dhidi ya "afrikaner", "disetatemente" dhidi ya "statement", "faele" dhidi ya "file", na "yunifomo" dhidi ya "uniform" (yote ni maneno ya Kisotho dhidi ya Kiingereza).

Kwa kuzingatia matokeo haya, inaonekana kwamba vipimo hufanya kazi vizuri, huku Soundex ikiwa na faida pale ambapo tahajia inatofautiana kidogo. Hata hivyo, kuna pia hali ambapo mbinu hiyo inaweza isifanye kazi. Kwa mfano, kulingana na kamusi ya Bukantswe, "sekete" au "dikete" (Sesotho) linatokana na "circuit" (Kiingereza). Ikiwa tutazingatia vipimo, tunapata alama za chini kwa ufanano (0.08 Jaccard, 0.09 Cosine, uwiano wa 0.15 Levenshtein, na 0.44 Jaro) na thamani kubwa kwa umbali (4.58 Euclidean, 7 Hamming na Levenshtein) pamoja na alama bora kidogo kwa vibadala vya Soundex (0.4 Jaccard, 0.58 Cosine, uwiano wa 0.57 Levenshtein, na 0.72 Jaro, 1.73 Euclidean, 4 Hamming na 2 Levenshtein) na thamani kubwa kidogo kwa "dikete".

Tukiangalia maneno ambayo yana ufanano wa juu (au umbali mdogo), hasa kwa kutumia vipimo vya Soundex, tunaweza kubaini sababu kadhaa za tofauti katika maneno. Kwanza, kuna tofauti rahisi za kimaandishi. Kwa mfano, "histori" (Sesotho) dhidi ya "history" (Kiingereza), au "mengo" (Sesotho) dhidi ya "mango" (Kiingereza). Pili, kuna maneno yenye mabadiliko ya kiothografia kulingana na fonolojia au muundo wa silabi za Sesotho katika maneno kama vile "boroto" (Sesotho) dhidi ya "board" (Kiingereza), "keresemese" (Sesotho) dhidi ya "christmas" (Kiingereza), au "potefoliyo" (Sesotho) dhidi ya "portfolio" (Kiingereza). Tatu, kuna athari za kimofolojia katika visa kama vile "dibanana" (Sesotho) dhidi ya "banana" (Kiingereza), au "ditonki" (Sesotho) dhidi ya "donkey" (Kiingereza). (Kumbuka kwamba baadhi ya maneno yanaweza kuonyesha mchanganyiko wa haya, kama vile "okesejene" (Sesotho) kutoka "oxygene" (Kiingereza) kwa sababu Sesotho haitumii "x" katika tahajia yake na "kese" imeongezwa kutokana na muundo wa silabi.)

Ingawa maneno mengi "ya kisasa" (kama "visa", "radio", "bikini", "sms") yamekopwa kutoka Kiingereza pamoja na majina ya nchi (k.m., "Zambia", "Zimbabwe"), pia tunaona majina ambayo huenda yalikopwa na Kiingereza (k.m., "Kgalahadi" (Sesotho) na "Kalahari" (Kiingereza)).

Kwa bahati mbaya, pia kuna idadi ya maneno ambayo yana ufanano wa juu (au umbali mdogo) ingawa maneno ya Sesotho hayatokani na maneno ya Kiingereza. Kwa mfano, "ba batle" (Sesotho) dhidi ya "beautiful" zikiwa na (vipimo vyote vya Soundex) thamani za Jaccard na Cosine za 1, na thamani ya Levenshtein ya 2, uwiano wa Levenshtein wa 0.75 na Jaro wa 0.92. Vivyo hivyo, hakuna uwezekano kwamba "nko" (Sesotho) inatoka kwenye neno la Kiingereza "nose" (Kiingereza), vivyo hivyo kwa "amohetse" (Sesotho) dhidi ya "accommodated" (Kiingereza).

p07-01.png

Jedwali la 2: Matriki ya uwiano (r) ya vipimo vyote.

Pia tunaona idadi ya maneno ambayo yana ufanano wa juu na umbali mdogo ambayo kwa uwezekano mkubwa yanatoka Kiafrikana, ingawa neno la Kiingereza linafanana pia. Mifano ya haya ni "tanki" (Sesotho) dhidi ya "thanks" (Kiingereza) na "dankie" (Kiafrikana), au "sekere" (Sesotho), "shears" (Kiingereza) na "skêr" (Kiafrikana).

## 5 Majadiliano

Makala haya yanatoa njia ya kiotomatiki ya kutambua maneno yanayofanana katika orodha za maneno za lugha mbili. Dhana ya msingi ni kwamba maneno kama hayo yana uwezekano wa kuwakilisha maneno ambayo yamekopwa kutoka lugha moja hadi nyingine. Vipimo tofauti vimependekezwa ambavyo vinategemea ufanano wa kiothografia au (kupitia Soundex) wa kifonolojia. Vipimo hivi vimetumika na kuchunguzwa kwenye Bukantswe, kamusi ya Kisotho-Kiingereza.

Mbinu hii ilionyesha kwamba maneno mengi ya mkopo yanaweza kutambuliwa kiotomatiki. Ukusanyaji wa data una idadi ya jozi za maneno ambapo maneno yanafanana kabisa, lakini pia maneno mengi ambayo yanafanana kwa maana kwamba tofauti za kiothografia, kifonolojia au kimofolojia zinaweza kuchujwa.

Utafiti huu unapanua kazi ya Kunene (1963) kwa maana kwamba mbinu iliyopendekezwa inaweza (nusu-)kiotomatiki kutambua maneno ambayo yamekopwa kutoka lugha nyingine. Ingawa Kunene (1963) alijikita katika maneno ya Kisotho kutoka Kiingereza au Kiafrikana, sisi tumejikita katika Kiingereza pekee, ingawa (kama inavyoonyeshwa katika Sehemu ya 4.2) baadhi ya maneno ya mkopo yenye asili ya Kiafrikana pia yalitambuliwa. Kwa kuwa baadhi ya maneno ya Kiafrikana na Kiingereza yanafanana kiasi (kutokana na Kiafrikana na Kiingereza kuwa wanachama wa kundi la lugha za Kijerumani), si wazi kila mara lugha asilia ni ipi.

Kazi ya Kunene (1963) pia inaonyesha kwamba uchanganuzi wa kibinadamu, wa mikono wa matokeo bado unahitajika. Ingawa mbinu zilizopendekezwa zinatambua maneno yanayofanana, hazionyeshi kwa uwazi ukopaji. Zaidi ya hayo, hata katika kesi ya ukopaji, haionyeshi mwelekeo wa ukopaji. Wakati kwa kesi ya Sesotho-Kiingereza (hasa kwa maneno "ya kisasa") hii mara nyingi ni wazi, wakati wa kutumia mbinu hizi kwa jozi nyingine za lugha (k.m., isiZulu-isiXhosa), picha inaweza kuwa ngumu zaidi.

Matokeo pia yalionyesha kuwa kuna tofauti fulani za kimuundo kwani Sesotho ina miundo changamano zaidi ya kimorfolojia ikilinganishwa na maneno ya Kiingereza. Kwa mfano, taarifa ya ngeli ya Kisotho imesimbwa kama viambishi awali kwenye nomino (Moloi na Thetso, 2014), jambo ambalo halina kifani dhahiri katika Kiingereza. Tofauti hizi za kimuundo zinaweza kushughulikiwa kwa njia thabiti. Vipimo vya sasa havizingatii hili kwa uwazi. Hata hivyo, njia kama hiyo ingefanya mbinu hiyo kutegemea lugha.

## 6 Hitimisho

Katika makala haya, tumeelezea mbinu ya kutambua mbinu ya kikompyuta ya kutambua vipashio vya kileksika ambavyo vinafanana katika lugha mbili. Tumetumia hii kwa vipashio vya kileksika kutoka kamusi ya lugha mbili ya Kisotho-Kiingereza kwa dhana kwamba maneno kama hayo yanayofanana kuna uwezekano mkubwa kuwa ni maneno ambayo yameingizwa katika Kisotho kutoka Kiingereza.

Tumetekeleza vipimo saba vya umbali vyenye sifa tofauti (kama vile kuzingatia mpangilio wa herufi katika neno au la) na tumetumia vipimo hivyohivyo kwa uwakilishi wa Soundex wa vipashio vya kileksika. Uwakilishi wa Soundex ni uwakilishi wa kifonolojia wa kukadiria, ukilinganishwa na maingizo ya kamusi ya kiothografia. Vipimo vilionyesha uwiano tofauti, jambo linaloonyesha kwamba vinaelezea umbali mbadala.

Kwa bahati mbaya, hatukuweza kupata ukusanyaji wa data unaotoa taarifa kuhusu ni maneno gani hasa yameingizwa kutoka Kiingereza kwenda Kisotho, kwa hivyo uchambuzi wa kimuundo, wa kikompyuta wa vipimo tofauti haukuwezekana. Hata hivyo, vipimo vilisaidia kutambua maneno ambayo yanafanana kwa kiasi kikubwa, jambo ambalo linaweza kuokoa muda mwingi wakati wa kujaribu kutafuta maneno yaliyokopwa. Utafiti zaidi (wa kiisimu, wa kihistoria) unahitajika kufanyika ili kutambua ipasavyo maneno hayo ambayo yanajumuishwa katika Kisotho kutoka Kiingereza.

Mbinu ya kikompyuta iliyoelezwa katika makala hii inaonyesha matokeo yenye matumaini, lakini tathmini iliyodhibitiwa zaidi inahitajika. Hili, hata hivyo, linahitaji data iliyofafanuliwa (kwa mfano, iliyo na jozi za maneno pamoja na lebo inayoonyesha kama vipashio hivyo vya kileksika vinahusiana).

Vipimo vinavyochunguzwa kwa sasa havizingatii taarifa yoyote ya kimofolojia. Vipashio vya kileksika vya Sesotho vinaonyesha muundo tofauti wa kimaumbo, kwa mfano, vikijumuisha mofimu zinazoelezea ngeli. Muundo wa kimofolojia wa Kiingereza na Kisotho ni tofauti, ukisababisha tofauti (karibu) za kawaida ambazo zinaweza kutekelezwa kama sehemu ya vipimo vya umbali.

## Mapungufu

Utafiti katika makala hii una idadi ya vikwazo. Kwanza, ukusanyaji wa data uliotumika (kamusi ya Bukantswe ya lugha mbili ya Kisotho-Kiingereza) hauna maneno tu, bali pia baadhi ya semi zenye maneno mengi. Ingawa haya yanavutia kuchunguzwa, kuyalinganisha kama vipashio vya kileksika ni changamoto kwa sababu baadhi ya maneno yanaweza kuwa maneno ya mkopo, lakini usemi mzima si lazima uwe hivyo.

Pili, Bukantswe haina uwekaji tagi kamili wa maneno ya mkopo ya Kiingereza. Ingawa baadhi ya vipashio vya kileksika vina tagi inayoonyesha hili, kuna vipashio vingi vya kileksika ambavyo ni maneno ya mkopo kutoka Kiingereza bila tagi. Taarifa kamili inaruhusu tathmini thabiti zaidi ya mbinu iliyotumika.

Tatu, tunadhani kwamba ikiwa vipashio vya kileksika vinafanana vya kutosha (kulingana na kipimo fulani), kuna uhusiano kati ya maneno. Kwa kuwa vipashio vya kileksika vinafanana kimaandishi (au vinaweza kufanana katika kiwango cha kifonolojia wakati wa kutumia Soundex), hii haimaanishi lazima kwamba maneno haya ni maneno ya mkopo. Hata kama ni hivyo, mwelekeo wa uhusiano huo haujatambuliwa. Ingawa katika kisa hiki kuna uwezekano mkubwa zaidi kwamba maneno yanachukuliwa kutoka Kiingereza na kuingizwa katika Kisotho, kunaweza kuwa na maneno yaliyochukuliwa kutoka Kisotho na kuingizwa katika Kiingereza cha Afrika Kusini.

## Maelezo

1 Tazama https://www.ethnologue.com/methodology/.

2 Nyenzo hii inaweza kupakuliwa kutoka hazina ya SADiLaR: https://hdl.handle.net/20.500.12185/419.

3 Vipimo vya ufanano vina thamani za juu wakati maneno yanafanana na thamani za chini wakati maneno hayafanani, ilhali vipimo vya umbali vina thamani za chini wakati maneno yanafanana na kinyume chake.

4 Tazama https://pypi.org/project/python-Levenshtein/.

5 Tazama https://pypi.org/project/soundex/.

## Marejeo

Jeremy Bergerson. 2011. Apperception and linguistic contact between German and Afrikaans. Ph.D. thesis, University of California, Berkeley.

Lyle Campbell. 2013. Historical linguistics, 3rd edition. Edinburgh University Press.

Fred J Damerau. 1964. A technique for computer detection and correction of spelling errors. Communications of the ACM, 7(3):171-176.

Isidore Dyen. 1964. Lexicostatistics in comparative linguistics. Lingua, 13:230-239.

Hassan El Garras. 2025. English, the global language: Its strength, status, and future. International Journal of Linguistics, Literature and Translation, 8:122-130.

Ndlovu Eventhough. 2012. Mother tongue education in the official minority languages in zimbabwe. South African Journal of African Languages, 31:229-242.

Maria Isabel Maldonado García and Ana Maria Borges de Souza. 2014. Lexical similarity level between english and portuguese. Elia, 0(14):145.

Charlotte Gooskens and Vincent Van Heuven. 2022. Mutual intelligibility, pages 51-95. Cambridge University Press.

Fritz Günther, Eva Smolka, and Marco Marelli. 2019. 'understanding' differs between english and german: Capturing systematic language differences of complex words. Cortex, 116:168-175.

Richard W Hamming. 1950. Error detecting and error correcting codes. The Bell system technical journal, 29(2):147-160.

Khaled M Hammouda and Mohamed S Kamel. 2002. Phrase-based document similarity based on an index graph model. In 2002 IEEE International Conference on Data Mining, 2002. Proceedings, pages 203-210. IEEE.

Wilbert Heeringa and John Nerbonne. 2001. Dialect areas and dialect continua. Language variation and change, 13(3):375-400.

Hans Henrich Hock. 1991. Principles of historical linguistics, 2nd edition. Mouton de Gruyter.

Grégoire Jadi, Vincent Claveau, Béatrice Daille, and Laura Monceaux-Cachard. 2016. Evaluating lexical similarity to build sentiment similarity. In Language and Resource Conference, LREC.

Matthew A Jaro. 1989. Advances in record-linkage methodology as applied to matching the 1985 census of tampa, florida. Journal of the American Statistical association, 84(406):414-420.

Nkonko Kamwangamalu and Themba Moyo. 2003. Some characteristic features of englishes in lesotho, malawi and swaziland. Per Linguam: a Journal of Language Learning= Per Linguam: Tydskrif vir Taalaanleer, 19(1_2):39-54.

Donald E. Knuth. 1998. The Art of Computer Programming-Sorting and Searching, 2nd edition, volume 3. Addison-Wesley Publishing Company, Reading, MA, USA.

Peter Kolb. 2009. Experiments on the difference between semantic similarity and relatedness. In Proceedings of the 17th Nordic conference of computational linguistics (NODALIDA 2009), pages 81-88.

Nancy Kula and Lutz Marten. 2008. Central, East and Southern African Languages, chapter 4. University of California Press.

DP Kunene. 1963. Southern Sotho words of English and Afrikaans origin. Word, 19(3):347-375.

Yuhua Li, Zuhair A Bandar, and David McLean. 2003. An approach for measuring semantic similarity between words using multiple information sources. IEEE Transactions on knowledge and data engineering, 15(4):871-882.

Yanga L. P. Majola and Papi Lemeko. 2024. The influence of afrikaans on naming among the basotho of south africa. Southern African Linguistics and Applied Language Studies, 42(3):357-365.

Dattatreya Majumdar. 2025. Text analysis and distant reading using r. Https://ladal.edu.au/tutorials/lexsim/lexsim.html.

Christopher D. Manning, Prabhakar Raghavan, and Hinrich Schütze. 2008. Introduction to Infomation Retrieval. Cambridge University Press, New York.

Yaron Matras. 2020. Language contact. Cambridge University Press.

Kaushal Kumar Maurya, Rahul Kejriwal, Maunendra Sankar Desarkar, and Anoop Kunchukuttan. 2023. Charspan: Utilizing lexical similarity to enable zero-shot machine translation for extremely low-resource languages. arXiv preprint arXiv:2305.05214.

Aaron Mnguni. 2021. Dreams and realities for south africa: Use of official languages act, 2012. Studies in Media and Communication, 9:1.

Francina L Moloi and Madira L Thetso. 2014. The morphology of the sesotho form/bo-: An exploratory study. Journal of Linguistics and Language in Education, 8(1):65-79.

BF Momin, PJ Kulkarni, and Amol Chaudhari. 2006. Web document clustering using document index graph. In 2006 International Conference on Advanced Computing and Communications, pages 32-37. IEEE.

John Nerbonne and William Kretzschmar. 2003. Introducing computational techniques in dialectometry. Computers and the Humanities, 37(3):245-255.

John Nerbonne and William A Kretzschmar Jr. 2013. Dialectometry++. Literary and Linguistic Computing, 28(1):2-12.

J. A. K. Olivier. 2016. Bukantswe Sesotho-English bilingual dictionary. SADiLaR Language Resource Repository, License: Creative Commons Attribution 3.0 South Africa (CC BY 3.0 ZA): https://creativecommons.org/licenses/by/3.0/za/.

Claudia Maria Riehl. 2025. Germanic Languages in Contact in Africa, Asia, and Oceania. Oxford University Press.

Penny Silva. 1997. South African English: oppressor or liberator. The major varieties of English, 97:1-8.

Rakgogo J Tebogo and Itani P Mandende. 2023. Lexical similarities between Khelobedu dialect and Tshivenda and sepedi languages. Literator-Journal of Literary Criticism, Comparative Linguistics and Literary Studies, 44(1):1910.

Peter D. Turney and Patrick Pantel. 2010. From frequency to meaning: Vector space models of semantics. Journal of artificial intelligence research, 37:141-188.

Robert A. Wagner and Michael J. Fischer. 1974. The string-to-string correction problem. Journal of the Association for Computing Machinery, 21(1):168-173.

Martijn Wieling and John Nerbonne. 2015. Advances in dialectometry. Annu. Rev. Linguist., 1(1):243-264.

William E Winkler. 1990. String comparator metrics and enhanced decision rules in the fellegi-sunter model of record linkage. In Proceedings of the Section on Survey Research Methods. American Statistical Association, pages 354--359.

Peleira Nicholas Zulu. 2013. Classification of south african languages using text and acoustic based methods: A case of six selected languages. In Proceedings of the 2013 Conference of the North American Chapter of the Association for Computational Linguistics: Human Language Technologies, pages 280-287.
