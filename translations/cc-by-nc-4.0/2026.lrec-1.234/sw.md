> Machine translation (sw) of "Mining Naturally Romanized Seed Corpora without Romanizations" by Adrian Benton, Alexander Gutkin, Christo Kirov, Brian Roark, https://aclanthology.org/2026.lrec-1.234/, licensed Creative Commons Attribution-NonCommercial 4.0 International (https://creativecommons.org/licenses/by-nc/4.0/). Translation by Ernst van Gassen (Arktos AI Lab), made with open models (fix-deepseek-v4-pro, glossary, madlad-7b, opus-mt, qwen3.6-27b, rescue-deepseek-v4-pro, rescue-deepseek-v4-pro-bank); checked against the original by automated review, and sentences with errors were replaced by another open-model translation; not reviewed by a human; changes were made.

## Uchimbaji wa Korasi za Mbegu Zilizoromanishwa Kiasili bila Uromanizishaji

Adrian Benton, Alexander Gutkin, Christo Kirov, Brian Roark

**Taasisi**  
Adrian Benton† Alexander Gutkin∘ Christo Kirov† Brian Roark‡  
Google Research, †New York; ∘London, UK; ‡Portland, OR  


## Muhtasari

Ingawa hati ya Kilatini inatumika kwa njia isiyo rasmi na wazungumzaji wa lugha nyingi zenye hati asili tofauti, korasi za hati ya Kilatini zenye ubora wa juu kwa lugha hizo zinazoakisi uromanizishaji halisi wa kiasili ni chache na mara nyingi ni vigumu kuzikusanya. Katika kazi hii, tunapendekeza mbinu ya kuchimba korasi za lugha zilizoromanishwa katika lugha ambazo hatuna sampuli zozote za awali za maandishi yaliyoromanishwa kiasili, tukilenga Kitigrinya kama kisa cha majaribio. Kwanza tunachunguza ufanisi wa kujifunza uromanizishaji kwa lugha fulani kwa kuzingatia uromanizishaji ulioonekana katika lugha nyingine zinazotumia hati asili sawa. Kisha tunatathmini kwa njia ya nje mbinu hizo kwa kutumia modeli ya uromanizishaji iliyofunzwa kwenye data ya Kiamhari ili kuanzisha ufunikaji wa Kitigrinya kilichoromanishwa katika mfumo wa utambuzi wa lugha. Tathmini ya mikono iliyofanywa na wasemaji wawili wa L1 na mmoja wa L2 wa lugha ya Kitigrinya inaonyesha kwamba mbinu yetu inadondoa maandishi ya Kitigrinya yaliyoandikwa kwa herufi za Kiroma kwa ushabaha mkubwa unaokubalika.

## Maneno Muhimu

utambuzi wa lugha, uromanizishaji usio rasmi, rasilimali chache, hati ya Ge'ez, Kitigrinya

## 1. Utangulizi

Modeli za lugha asilia hufunzwa kwenye maandishi katika lugha zinazoundwa modeli. Maandishi ya asilia ni rasilimali ambayo inapatikana kwa wingi zaidi katika baadhi ya lugha kuliko nyingine, kama ilivyorekodiwa, kwa mfano, na Simons et al. (2022). Hata katika lugha ambazo maandishi ya mafunzo yanapatikana, si kila njia ya kawaida ya matumizi ya lugha inaweza kufunikwa na maandishi yanayopatikana, na kusababisha kuendelea kukosekana kwa ufunikaji (tazama, k.m., Joshi et al., 2019). Kwa mfano, baadhi ya lugha huandikwa kiasili kwa hati zaidi ya moja. Kipunjabi huandikwa (kwa kiasi kikubwa nchini Pakistan) kwa Shahmukhi, hati ya Kiajemi-Kiarabu, na (kwa kiasi kikubwa nchini India) kwa Gurmukhi, hati ya Kibrahmi (Murphy, 2018). Hili linaweza na husababisha kutokuwa na ulinganifu katika aina za mifumo ya lugha asilia inayopatikana kwa wazungumzaji wa Kipunjabi, kutegemea hati wanayotumia kuiandika. Hali nyingine ya kawaida sana (na ambayo kwa kawaida haisaidiwi vya kutosha) katika lugha nyingi ni uromanizishaji usio rasmi, ambapo wazungumzaji wa lugha hutumia hati ya Kilatini kuandika lugha badala ya hati asilia, ingawa hakuna tahajia ya lugha hiyo katika hati ya Kilatini (Brandt, 2020).

Kutafuta sampuli za maandishi kwa ajili ya kufunza modeli za lugha asilia kwa kawaida huhusisha matumizi ya mifumo ya utambuzi wa lugha ya kiotomatiki (LID), ambayo yenyewe hutegemea mkusanyiko wa sampuli za maandishi katika lugha zenye maslahi kwa mafunzo. Kwa lugha nyingi hata zile zenye uhaba wa rasilimali kiasi, nyenzo huria kama vile Wikipedia zinaweza kutoa hatua ya kuanzia kwa mafunzo ya mifumo ya LID. Kwa maandishi yaliyoromanishwa kwa njia isiyo rasmi, hata hivyo, seti za data kama hizo kwa kawaida hazipatikani. Ili kushughulikia hali hizi za maandishi yaliyoromanishwa katika mifumo ya LID bila kuwepo kwa korasi za awali za maandishi, data ya mafunzo kwa kawaida hutengenezwa (Madhani et al. 2023a; Benton et al. 2025) kwa kufanya transliteresheni ya kiotomatiki ya maandishi kutoka katika hati asilia ya lugha hadi hati ya Kilatini (uromanizishaji wa kiotomatiki).

Kutokana na idadi kubwa ya lugha za kieneo na utofauti wa hati, lugha za Asia ya Kusini zimekuwa lengo kuu la kazi za hivi karibuni kuhusu maandishi yaliyoromanishwa kwa njia isiyo rasmi. Lugha nyingi za Asia ya Kusini zina misamiati ya uromanizishaji inayopatikana hadharani (Roark et al., 2020; Madhani et al., 2023b), ambayo inaweza kutumika kufunza modeli za transliteresheni kwa ajili ya kutengeneza maandishi yaliyoromanishwa kutoka katika maandishi ya hati asilia (Madhani et al. 2023a; Kirov et al. 2024; Benton et al. 2025). Njia kama hizo, hivyo, zinachukulia kuwepo kwa rasilimali za awali za uromanizishaji zinazotosha kuruhusu uundaji wa data.

Vipi kuhusu lugha ambazo rasilimali hizo za uromanizishaji hazipatikani? Kujenga rasilimali mpya kunahitaji wazungumzaji asilia wa lugha hiyo kufanya transliteresheni ya korasi ya maneno au sentensi zilizoandikwa katika hati moja hadi zile zinazolingana katika hati nyingine. Korasi hiyo inaweza awali kuwa katika herufi asilia ya lugha, ambapo wazungumzaji asilia wanapaswa kufanya uromanizishaji wa maandishi ili kutoa rasilimali sambamba; au korasi hiyo inaweza awali kuwa katika herufi za Latin, ambapo wazungumzaji asilia wanapaswa kufanya transliteresheni ya maandishi hayo kuwa herufi asilia.

Ubora wa rasilimali itakayopatikana utategemea ubora wa transliteresheni za wazungumzaji asilia, na pia ubora wa korasi ya pembejeo. Kuna faida na hasara za kutumia maandishi yaliyo asili katika hati asilia au yaliyo asili katika hati ya Kilatini. Kama ilivyoelezwa awali, korasi za hati asilia kwa ujumla zinapatikana zaidi. Hata hivyo, uromanizishaji uliochochewa wa maandishi ya hati asilia unaweza kukosa uasilia wa maandishi yaliyoromanishwa kwa hiari, ambayo mara nyingi hutolewa chini ya mazingira yasiyo rasmi katika lugha nyingi. Ingawa maandishi yaliyo asili katika hati ya Kilatini yanaweza kutoa ufunikaji wa rejesta zisizo rasmi za kawaida, transliteresheni ya haya kwenda kwenye hati asilia inaweza kuwa kazi yenye changamoto zaidi kuliko uromanizishaji, hasa ikiwa maneno au sentensi zinawasilishwa kwa kutengwa, nje ya muktadha mpana zaidi ambao zilitokea. Rasilimali zinazojumuisha transliteresheni zinazotokana na maandishi ya hati asilia na ya Kilatini zina uwezekano wa kutoa ufunikaji bora wa ulinganifu kati ya hati hizo.

Katika makala hii tunachunguza matumizi ya data/modeli zilizopo za uromanizishaji zinazohusu lugha nyingine zinazotumia hati asilia sawa kama njia ya kuchimba korasi za awali za mbegu zilizoromanishwa katika lugha fulani. Korasi hizi za mbegu zinaweza kutumika kuchochea misamiati ya uromanizishaji au kama pembejeo zaidi ya kuboresha mifumo ya LID.

Kabla ya kushughulikia kesi zinazokosa data yoyote sambamba ya uromanizishaji, kwanza tunafanya majaribio ya awali yaliyodhibitiwa tukiangalia lugha nyingi za Asia ya Kusini zinazotumia hati za Devanagari na Bengali, ambazo tuna misamiati sambamba ya uromanizishaji. Misamiati hii inaturuhusu kutathmini kwa ndani ubora wa uromanizishaji unaotokana na modeli zilizofunzwa kwa lugha zinazohusiana dhidi ya ule unaotokana na modeli zilizofunzwa kwa lugha ileile. Wakati wa majaribio haya ya awali, tunawasilisha mbinu mbadala ya uromanizishaji ambayo inaenea vizuri zaidi utendaji wa uromanizishaji katika lugha mbalimbali.

Kisha tunatoa tathmini ya nje ya mbinu yetu kupitia utambuzi wa lugha wa Kitigrinya kilichoromanishwa, ambacho, kama lugha kadhaa za jirani zinazozungumzwa katika Pembe ya Afrika, kwa asili kimeandikwa kwa hati ya Ge'ez na kwa kawaida kinaromanishwa kwa njia isiyo rasmi (Yaqob, 1997; Bernal, 2005; Conrad, 2010; Afeworki, 2018). Kitigrinya kina Wikipedia ndogo lakini kinakosa msamiati wa uromanizishaji unaopatikana ili kufunza modeli ya transliteresheni kwa ajili ya kuunda maandishi kwa mafunzo ya LID, hivyo tunategemea uromanizishaji sambamba wa Kiamhari uliojumuishwa katika kigezo cha XTREME-UP (Ruder et al., 2023) kwa uromanizishaji wa kiotomatiki kutoka kwa hati ya Ge'ez. Seti ya data iliyoundwa inayotokana inaongezwa kwenye modeli ya utambuzi wa lugha ambayo inatumika kuweka lebo kwenye maandishi ya Common Crawl yaliyotolewa kutoka kwa seti ya data ya MADLAD-400 (Kudugunta et al., 2023). Sampuli za maandishi yaliyowekewa lebo kama Kitigrinya kilichoromanishwa kisha hutathminiwa ili kubaini kama kwa hakika ni Kitigrinya kilichoromanishwa. Matokeo chini ya hali mbalimbali yanaonyesha ushabaha wa 90% au zaidi, huku uchujaji wa jumla usiojali lugha ukitoa ushabaha wa juu sana kwa gharama ya kumbuko tambuzi fulani.

## 2. Usuli

## Uromanizishaji

Matumizi ya kiholela, yasiyo rasmi ya hati ya Kilatini yanaweza kutokea katika lugha zinazotumia hati nyingine kwa sababu nyingi, kama vile ukosefu wa (au kutozifahamu) kibodi za hati asilia zinazopatikana. Ingawa mifumo rasmi ya uromanizishaji hutumiwa sana kwa uingizaji wa maandishi katika baadhi ya lugha, kwa lugha na tamaduni nyingi, upokeaji wa mifumo rasmi ni mdogo, hivyo basi uromanizishaji unaweza kuchukua aina nyingi. Ukosefu wa tahajia katika hati ya Kilatini na utofauti wa tahajia unaolingana unaweza kufanya usindikaji – au hata utambuzi – wa maandishi ya hati ya Kilatini kuwa changamoto. Misamiati ya uromanizishaji inaweza kusaidia kuiga uromanizishaji huu usio rasmi.

Misamiati ya uromanizishaji, kwa mfano, seti za data za Dakshina (Roark et al., 2020) na Aksharantar (Madhani et al., 2023b), hutoa uromanizishaji mmoja au zaidi unaowezekana kwa kila neno la hati asilia lililopewa. Kwa mfano, msamiati wa uromanizishaji wa Aksharantar kwa Kihindi una viingizo vinne tofauti vya neno "सवेरा" (lenye maana ya mapambazuko): savera, saveraa, sawera, na saweraa. Tofauti muhimu hapa zinajumuisha kama irabu ndefu ya mwisho inawakilishwa kwa irabu moja au mbili za hati ya Kilatini, na kama silabi ya pili inaanza kwa konsonanti inayowakilishwa vyema zaidi na 'v' au 'w'. Kwa kutumia rasilimali sambamba ya aina hii, modeli ya mfuatano-hadi-mfuatano inaweza kufunzwa kubadilisha mifuatano katika hati asilia kuwa mifuatano katika hati ya Kilatini. Usanisi wa aina hii wa maandishi yaliyoromanishwa umetumika kuboresha kwa kiasi kikubwa utambuzi wa lugha wa maandishi yaliyoromanishwa kwa njia isiyo rasmi (Benton et al., 2025).

Bila rasilimali hizo mahususi za lugha, mtu anaweza kujaribu kutumia mfumo wa jumla wa uromanizishaji, ambao kwa kawaida hufafanuliwa kwa ajili ya hati, ili kutoa tahajia sanifu ya herufi za Kilatini kwa kila neno. Tahajia hii sanifu si lazima ilingane na kile ambacho wazungumzaji wa lugha wana uwezekano wa kuzalisha kwa hiari, na inakosa utofauti wa uromanizishaji unaotokea kiasili. Hata hivyo, mfumo wa uromanizishaji wa jumla unaweza kuwa na faida katika hali ya kutokuwepo kwa chaguzi nyingine. Mifumo yote miwili ya uroman (Hermjakob et al., 2018) na uconv hutoa uromanizishaji kama huo wa jumla.

Kuhusiana na hati ya Ge'ez, mifumo ya jumla ya uromanizishaji ya Kiethiopia imependekezwa, ikiwemo Firdyiwek na Yaqob (1997), ambayo inatumika ndani ya mfumo wa kimofolojia wa HornMorpho (Gasser, 2011) kwa lugha tatu za kieneo, ikiwemo Kitigrinya. Kivitendo, wazungumzaji wa Kitigrinya hawafuati mpango huu rasmi wa uromanizishaji wa ASCII. Matumizi ya uromanizishaji yanaweza kutofautiana sana, hata kati ya jamii za lugha. Kwa mfano, Fallon (2006, 2008) anajadili Blin, lugha ya Kikushi iliyo hatarini ya Eritrea ambayo ipo katika hali ya digrafia. Licha ya tahajia rasmi ya Kilatini iliyoanzishwa kwa lugha hiyo na serikali ya Eritrea, hati ya Ge'ez inapendelewa ndani ya diaspora kama njia ya kujumuika vizuri zaidi katika jamii zinazozungumza Kitigrinya nje ya nchi.

## Kuchimbua Maandishi Yaliyoromanishwa

Kazi za awali za uchimbaji wa korasi zilizoromanishwa kwa njia isiyo rasmi zimejikita zaidi katika lugha au lahaja tofauti zisizo na tahajia zilizoimarishwa. Haja ya korasi kama hizo ni kubwa (Blaschke et al., 2023; Ramponi, 2024). Millour na Fort (2020) wanatoa mifano mingi ya matumizi ya rejesta zisizo rasmi za tahajia katika "lugha zilizoanza kuandikwa karibuni" kutoka kote ulimwenguni. Zaidi ya uhifadhi wa lugha kwa mikono au mbinu za ukusanyaji wa korasi zinazotegemea umati, kama vile korasi ya Gronings, lahaja ya Kisaksoni cha Chini (Sekeres et al., 2024), kazi za awali zimechimbua maandishi ya Kilatini yenye rasilimali chache kwa kutumia mifumo ya kiotomatiki inayojumuisha mfululizo wa hatua za kuchuja. Mifano ni pamoja na mfumo wa uchimbaji wa Kijerumani cha Uswisi (Linder et al., 2020) na mfumo wa kukusanya mashairi ya Kihindi yaliyoromanishwa (Gupta et al., 2012). Kutegemea orodha za ushabaha wa juu za kuruhusu/kuzuia kumetumika kutambua Krioli mbalimbali za Kifaransa (Dent et al., 2025). Mbinu tunayopendekeza hapa inakamilishana na mikabala ya uchujaji wa orodha ya maneno.

Hatuna habari ya kazi iliyopo inayolenga kuchimba maandishi yaliyoromanishwa kwa njia isiyo rasmi kwa lugha asilia za hati ya Ge'ez, ikiwemo Kitigrinya. Kigezo cha XTREME-UP (Ruder et al., 2023) kinajumuisha maandishi ya Kiamhari yaliyoromanishwa kwa njia isiyo rasmi, ambayo yalitolewa kwa mikono kutoka kwa wazungumzaji asilia kwa kuomba uromanizishaji wa maandishi ya Wikipedia ya hati ya Ge'ez. Mfumo wa utambuzi wa lugha wa GeezSwitch (Gaim et al., 2022) unatumika tu kwa maandishi yaliyoandikwa kwa hati ya Ge'ez. Modeli kubwa za lugha (LLM) za hivi karibuni zinazolenga Ethiopia na vigezo kama vile EthioLLM (Tonja et al., 2024) pia hazionekani kujumuisha maandishi ya mafunzo yaliyoromanishwa kwa njia isiyo rasmi, wala seti za data za hivi karibuni zilizovunwa kwa kiwango kikubwa na zenye wigo mpana, kama vile GlotCC (Kargaran et al., 2024), FineWeb2 (Penedo et al., 2025) au DCAD-2000 (Shen et al., 2025).

Kabla ya kuendelea kuchunguza Kitigrinya kilichoromanishwa, kwanza tunawasilisha mbinu za uromanizishaji tunazotumia katika makala yote, pamoja na majaribio ya awali ili kutathmini kwa ndani umuhimu wa modeli za uromanizishaji zilizofunzwa kwa lugha zinazohusiana.

## 3. Mbinu za Uromanizishaji

Katika makala hii, majaribio yetu yanahitaji uromanizishaji kutoka kwa hati tatu za asili: Devanagari, Bengali na Ge'ez. Katika sehemu hii, tunawasilisha mbinu tunazotumia kwa lugha na hati mahususi zilizojumuishwa kwenye majaribio.

## 3.1. Viromanishi vya Jumla

Kama viromanishi vya msingi, na pia kwa uchakataji wa awali uliojadiliwa katika Sehemu ya 3.2.2 hapa chini, tunatumia mbinu mbili za uromanizishaji za kijumla zilizotajwa katika Sehemu ya 2: uroman na uconv. Mfumo wa uroman hutoa matokeo ya hati ya Kilatini isiyo na alama za matamshi kwa hati zote, huku tofauti fulani kama vile urefu wa irabu au urudiaji wa konsonanti zikionyeshwa kwa kurudia. Kinyume chake, mifumo mingi ya uromanizishaji inayotolewa na uconv hutumia diakritiki ili kutokeza tofauti hizo. Kwa mfano, neno letu la awali la mfano la Kihindi "सवेरा", ambalo lilikuwa na aina nne tofauti za uromanizishaji katika msamiati wa Aksharantar, limeromanishwa na uroman kama "saveraa" na kwa uconv kama "savērā". Kuondoa alama zote za matamshi kutoka kwa herufi za msingi (k.m., kubadilisha savērā kuwa savera) husababisha kitu kilicho karibu zaidi na uromanizishaji unaotokea kiasili, ingawa ubadilishaji huo huacha matukio kama vile ufutaji wa schwa bila kushughulikiwa. Tutarejelea uromanizishaji wa uconv ulioondolewa alama za matamshi kama uconv′. Kumbuka kwamba aina zote za uromanizishaji za uroman na uconv′ (saveraa na savera) ziko katika seti ya uromanizishaji za neno hili katika msamiati wa Aksharantar, pamoja na nyingine mbili.

## 3.2. Data za Uromanizishaji

Modeli za transliteresheni tunazotumia kwa uromanizishaji katika makala hii (tazama Sehemu ya 3.3) zimefunzwa kutoka kwa misamiati sambamba ya uromanizishaji. Misamiati hii ya uromanizishaji inatolewa kwa njia tofauti kwa hati za Kibrahmic (Kibengali na Kidevanagari) kutoka kwa Ge'ez.

## 3.2.1. Hati za Kibrahmic

Misamiati ya uromanizishaji ya hati za Kibrahmic kwa utafiti huu inatoka kwenye seti ya data ya Aksharantar (Madhani et al., 2023b), ambayo ina misamiati ya uromanizishaji kwa lugha 20 kati ya lugha 22 zilizoratibiwa za India, ikijumuisha lugha 7 zinazotumia kiasili hati ya Kidevanagari na 2 zinazotumia kiasili hati ya Kibengali. Msamiati wa kila lugha umegawanywa katika sehemu za mafunzo, uthibitishaji na upimaji, na hapa tunatathmini pekee kwenye sehemu za uthibitishaji baada ya kufunza modeli za uromanizishaji kwenye sehemu za mafunzo.

Lugha saba (misimbo ya ISO 639-3 imeonyeshwa kwenye mabano) zinazotumia hati ya Devanagari nyingi zinatoka katika familia ya lugha ya Kihindi-Kiarya: lugha za kisasa Kihindi (hin), Kikonkani (kok), Kimaithili (mai), Kimarathi (mar) na Kinepali (nep); na lugha ya kihistoria Kisanskriti (san). Lugha ya Tibeto-Burman Bodo (brx) pia hutumia Devanagari. Lugha mbili za Kihindi-Kiarya hutumia hati ya Kibengali katika mifumo yao ya asili ya uandishi: Kiassamese (asm) na Kibangla (ben). Ukubwa wa msamiati unatofautiana—Bodo ndio mdogo zaidi, ukiwa na chini ya 34k ya maneno ya kipekee ya hati asilia katika sehemu ya mafunzo.

## 3.2.2. Uromanizishaji wa Jumla wa Kati

Mbali na kutumia mbinu za uromanizishaji wa jumla kama misingi ya majaribio ya uromanizishaji wa hati ya Kibrahmi katika Sehemu ya 4, pia tunatathmini matumizi yake kama uwakilishi wa kati kwa uromanizishaji unaoendeshwa na data. Katika mkabala kama huo, mfuatano wa hati asili kwanza hupitishwa kupitia mfumo wa uromanizishaji wa jumla (katika majaribio yetu uconv), ambao kisha hufanyiwa transliteresheni kwa kutumia modeli zilizofunzwa kwenye misamiati ya uromanizishaji, huku uromanizishaji wa jumla ukizalishwa na uconv upande wa chanzo.

Sababu ya kutumia uwakilishi wa kati wa hati ya Kilatini ni kwamba lugha tofauti zinaweza na hutumia vikundi vidogo tofauti vya herufi za hati wanazoshiriki, jambo linaloathiri ufunikaji. Hati za Kibrahmi na Kige'ez ni abugida, ambapo herufi kwa ujumla huwakilisha mfuatano wa konsonanti-irabu—mara nyingi hujulikana kama silabi za tahajia au aksara katika kisa cha hati za Kibrahmi—na ubadilishaji kwanza hadi uwakilishi wa kialfabeti, ambapo irabu na konsonanti ni herufi tofauti, unaweza kuruhusu ujumlishaji rahisi zaidi. Hili ni tatizo kubwa hasa kwa Kige'ez, ambapo kila grafimu inawakilishwa na nukta msimbo mmoja wa Unicode. Kinyume chake, hati za Kibrahmi hutumia anuwai ya diakritiki za irabu, ili hata kama mchanganyiko fulani wa konsonanti/irabu hauonekani katika mafunzo, ujumlishaji fulani unaweza kutolewa kwa kuzingatia uchunguzi wa diakritiki hiyo katika miktadha mingine. Katika Kige'ez, kila grafimu ni atomiki, hivyo ujumlishaji kama huo wa grafimu mtambuka ni changamoto. Kwa mfano, silabi ya tahajia ya /mu/ inawakilishwa kama ሙ (U+1219) katika Kige'ez, ilhali inawakilishwa kama मु (nukta msimbo mbili: U+092E na U+0941) katika Devanagari. Baada ya uromanizishaji wa kijumla, hata hivyo, konsonanti na irabu zinawakilishwa kivyake, na hivyo kutoa fursa bora za ujumlishaji.

Ili kutekeleza mkabala kama huo, mtu huchukua msamiati uliopo wa uromanizishaji na kubadilisha neno la hati asilia kwa neno lililoromanishwa kwa uconv. Msamiati huu uliorekebishwa unaweza kisha kutumiwa kufunza modeli ya transliteresheni kwa kutumia mbinu yoyote inayotumiwa na seti ya data asilia. Kisha, wakati wa makisio, mfuatano wa ingizo unafanyiwa uromanizishaji kwa kutumia mfumo wa uromanizishaji wa jumla kabla ya kufanyiwa transliteresheni kwa kutumia modeli.

## 3.2.3. Hati ya Ge'ez

Kwa hali pekee ya hati ya Kige'ez ya Kitigrinya, hatuna msamiati wa uromanizishaji uliokuwepo awali tunaoweza kuutumia. Badala yake, tunaunda msamiati wa uromanizishaji kwa Kiamhari kutoka kwa data kamili ya sentensi ya Kiamhari iliyoromanishwa kwa mikono iliyotolewa katika benchmark ya XTREME-UP (Ruder et al., 2023). Hii inajumuisha sentensi sambamba 2,120 kwa jumla.

Tuliunda msamiati wa uromanizishaji kutoka kwa hii kwa kufanya ulinganishaji wa maneno (uliotenganishwa kwa nafasi nyeupe) kati ya maneno katika mifuatano ya asili ya hati ya asili na yanayolingana nayo yaliyoromanishwa. Ulinganishaji huu wa maneno ulihusisha hatua kadhaa za uchakataji wa awali. Kwanza, urekebishaji wa nafasi nyeupe ulifanywa, kwa kuwa herufi ya Ethiopic Wordspace (U+1361, ፡) ilitumika bila uthabiti katika data, hata upande wa hati ya Kilatini wa sentensi sambamba. Nafasi nyeupe zote, ikiwemo Nafasi ya Neno ya Kiethiopia, zilibadilishwa na herufi moja ya nafasi ya ASCII. Uwakilishi wa namba za Kiethiopia unatofautiana na nukuu ya kawaida ya tarakimu za desimali (Chrisomalis, 2010; Meyer na Wakjira, 2023) na uromanizishaji wa moja kwa moja wa uconv unashindwa kuziromanisha hizi kwa usahihi. Kwa mfano, mfuatano "፫፻፹፯" uliromanishwa kama "3100807" (kwa kuromanisha kila herufi kivyake) badala ya thamani sahihi ya namba "387". Zaidi ya hayo, uwakilishi wa namba za Kiethiopia na tarakimu za desimali zote zilitumika bila uthabiti upande wa hati ya Ge'ez wa data sambamba, hivyo ubadilishaji maalum kwa thamani za desimali ulitumika kwa mifuatano yote ya namba za Kiethiopia.

Kupitisha upande wa Ge'ez wa sentensi zinazolingana kupitia uconv kulitoa toleo la ziada la kati la kila mfano lililofanyiwa uromanizishaji kwa jumla. Kwa urahisi wa upangaji wa maneno, tulitupa sentensi ambapo idadi ya maneno yaliyotengwa na nafasi tupu katika mfuatano wa uromanizishaji wa uconv ilitofautiana na idadi ya maneno katika uromanizishaji uliotengenezwa na binadamu. Hii ilisababisha sentensi 440 kutupwa, yaani, kutoa sentensi 1,680 zenye ulinganifu wa neno kwa neno kama ulivyotolewa katika msamiati wa uromanizishaji. Kutoka rasilimali hii, modeli zinaweza kujengwa ili kufanya uromanizishaji ama moja kwa moja kutoka kwenye hati ya Ge'ez au kwa kutumia uwakilishi wa kati wa uconv, kama ilivyojadiliwa katika Sehemu 3.2.2.

## 3.3. Uundaji wa Modeli za Transliteresheni

Katika kazi hii, tunafuata Benton et al. (2025) katika kutumia modeli za jozi za 𝑛-gram (Bisani na Ney, 2008) katika mifumo ya uromanizishaji kwa ajili ya kuunda data zoezi kwa ajili ya utambuzi wa lugha (LID) ya maandishi yaliyoromanishwa. Kama ilivyo katika kazi hiyo, tunatumia mbinu zilizoelezwa katika Kirov et al. (2024) kwa mafunzo ya modeli za jozi za 𝑛-gram kutoka misamiati ya maneno ya jozi ya chanzo/lengwa. Kirov et al. (2024) walionyesha kuwa modeli kama hizo zina ushindani hata na modeli za neva zilizofunzwa awali zenye uwezo mkubwa zaidi wa kujieleza kwa ajili ya uromanizishaji, na Benton et al. (2025) walionyesha kuwa sampuli kutoka kwa modeli hizo huleta maboresho ya LID, yanayowezekana kutokana na utofauti wa tahajia unaotokana na ukosefu wa tahajia sanifu.

Tunakisia upatanishi wa herufi kati ya maneno ya chanzo na lengwa katika msamiati kupitia ukuzaji wa juu kabisa wa matarajio (Dempster et al., 1977). Maneno yanalazimishwa kupatana kwa mfuatano mmoja, na herufi upande wowote zinaruhusiwa kwa hiari kupatana na mfuatano tupu 𝜖 (k.m., katika hali ambapo neno moja lina alama za Unicode zaidi kuliko jingine). Kwa mfano, katika seti ya mafunzo ya transliteresheni ya XTREME-UP, neno la Kiamhari "ማዕዘን" linaandikwa kama "maizen" katika maandishi ya Kilatini. Upatanishi unaowezekana kati ya mifuatano hii miwili ungekuwa, kwa mfano:

p05-01.png

Kwa kuwa nukta za msimbo za herufi za Ge'ez kwa ujumla zinawakilisha silabi za tahajia, zinaweza kuhusishwa kwa njia isiyo ya moja kwa moja na zaidi ya herufi moja ya hati ya Kilatini (konsonanti ikifuatiwa na irabu). Hii itahitaji matumizi ya 𝜖 katika upatanishi, kama ilivyo kwa ማ katika mfano huu. Vighairi katika mfano ulio hapo juu ni "ዕ", inayolingana na IPA /ʕ/, ambayo inaweza isiwakilishwe kwa uwazi katika uromanizishaji asilia (wakati mwingine huonyeshwa kwa kiapostrofi), na "ን" ambayo iko katika umbo linalofuta irabu asili. Ikiwa unatumia matokeo ya uconv (māʿǝzan) kama uwakilishi wa kati, upatanishi unaowezekana ungekuwa:

p05-02.png

Modeli zinaweza kufunzwa kutoka kwa aina yoyote ya upatanishi, kuruhusu uchunguzi wa moja kwa moja wa manufaa ya uwakilishi huo wa kati.

Baada ya upatanishi, kila jozi ya herufi ya chanzo/lengwa inachukuliwa kama kipashio msingi kimoja, kila mfuatano wa vipashio msingi vya jozi unachukuliwa kama mfuatano tofauti, na modeli ya lugha ya 𝑛-gram inawekwa juu ya korasi hii ya mifuatano ya vipashio msingi vya jozi. Tunawakilisha modeli ya jozi ya 𝑛-gram inayotokana kama kibadilishaji cha hali yenye kikomo chenye uzani (WFST), kwa kuchukulia herufi ya upande wa chanzo wa kila jozi (ikiwa ni pamoja na 𝜖) kama ingizo, na herufi ya upande wa lengwa (ikiwa ni pamoja na 𝜖) kama matokeo. Kibadilishaji hiki ni modeli yetu ya transliteresheni iliyojifunza, inayobadilisha kutoka kwa maneno ya chanzo hadi ya lengwa. Wakati wa makisio, tunaweza kusimbua transliteresheni kulingana na uwezekano wa kutoa matokeo kwa masharti ya ingizo, chini ya uzani wa modeli ya lugha ya jozi ya 𝑛-gram. Algoriti za njia fupi zaidi—ikiwa ni pamoja na za uchimbaji wa njia bora 𝑘—zina ufanisi, na kwa makisio tunatumia maktaba ya OpenFst (Allauzen et al., 2007). Tazama Kirov et al. (2024) kwa maelezo zaidi na viungo vya msimbo wa mafunzo na makisio.

## 4. Majaribio ya Uromanizishaji

Kwa seti za uthibitishaji za Aksharantar za lugha zinazotumia hati za Kibengali na Kidevanagari, tunatathmini utendakazi wa ndani wa mifumo mbalimbali ya uromanizishaji, ikiwa ni pamoja na mifumo msingi ya uromanizishaji wa jumla na ile inayotegemea uromanizishaji unaoendeshwa na data, iliyofunzwa kwa lugha tofauti. Miongoni mwa mambo mengine, tunapata kwamba (1) mifumo iliyofunzwa inayoendeshwa na data inashinda mifumo msingi ya uromanizishaji wa jumla; na (2) mbinu ya hatua mbili, ambayo kwanza hufanya uromanizishaji wa jumla ikifuatiwa na transliteresheni inayoendeshwa na data, inafikia uhamishaji bora kati ya lugha. Uthibitishaji wa nje uko katika Sehemu ya 6.

## 4.1. Tathmini

Tulibainisha hapo juu kwamba wingi wa data za mafunzo zinazopatikana katika Aksharantar hutofautiana kati ya lugha, huku lugha zote zikiwa na angalau maneno 33k ya kipekee ya hati asilia katika misamiati yao. Ili kuboresha ulinganifu katika hali zote, kwa kila lugha, tunafunza kwa kujitegemea modeli 10 za uromanizishaji kama ifuatavyo: maneno 30k huchaguliwa kwa nasibu kutoka msamiati wa data ya mafunzo wa Aksharantar wa lugha hiyo, na uromanizishaji wote wa maneno yaliyochaguliwa unajumuishwa katika data ya mafunzo inayotumika kufunza modeli ya jozi ya uromanizishaji ya 𝑛-gram kama ilivyoelezwa katika Sehemu ya 3.3. Kisha, kwa kila hali tunafanya majaribio 10 kwa kutumia modeli hizi zilizofunzwa kwa kujitegemea na kuripoti wastani wa utendaji katika majaribio yote.

Kwa kutumia mifumo hii ya uromanizishaji, maneno katika kigawanyo cha uthibitishaji kwa kila lugha inayoshiriki hati ileile ya asili yanafanyiwa uromanizishaji kwa kutafuta uromanizishaji wenye uwezekano mkubwa zaidi (njia fupi zaidi). Tunafuata Kirov et al. (2024) katika kutathmini uromanizishaji kwa kutumia asilimia ya kiwango cha makosa ya herufi cha chini kabisa katika seti ya uromanizishaji wa marejeleo uliojumuishwa katika kigawanyo cha uthibitishaji kwa neno hilo. Kwa kila uromanizishaji wa marejeleo, asilimia ya kiwango cha makosa ya herufi (CER%) inakokotolewa kwa uromanizishaji wa mfumo, yaani, umbali wa Levenshtein kwa kila herufi 100 za marejeleo. CER% ndogo zaidi katika seti ya marejeleo ni CER% ya chini kabisa (mCER%).

## 4.2. Matokeo

Jedwali 1 linaonyesha mCER% kwa aina mbalimbali za hali. Jedwali la 1(a) la juu linawasilisha mbinu zinazochukua neno la hati asili moja kwa moja kwenye mfumo wa uromanizishaji. Kwa kila safu, inayowakilisha lugha lengwa ya uromanizishaji, tunaonyesha matokeo ya mifumo ya uromanizishaji iliyofunzwa kwa lugha zinazotumia hati asilia sawa, pamoja na misingi miwili ya uromanizishaji ya kijumla. Haishangazi, viwango vya makosa kando ya ulalo (vilivyofunzwa kwa lugha lengwa) ni bora zaidi kwa kila lugha (hivyo vimekolezwa wino). Kwa lugha za kisasa za Kihindi-Kiarya—yaani, ukiondoa Bodo (brx) na Kisanskriti (san)—kufunza kwa lugha nyingine ya kisasa ya Kihindi-Kiarya daima hutoa viwango vya makosa vya chini sana kuliko mojawapo ya misingi ya kijumla. Kutokana na hili tunaweza kuhitimisha kuwa kujifunza modeli ya transliteresheni kwenye data, hata kukiwa na tofauti ya lugha kati ya wakati wa mafunzo na makisio, kunatoa manufaa kwa kuzalisha uromanizishaji asilia. Hii ni kweli katika lugha zilizoandikwa kwa Devanagari na Bengali.

p06-01.png

p06-02.png

Jedwali 1: Asilimia ya kiwango cha chini cha makosa ya herufi (mCER%) kwa uromanizishaji wa lugha zilizoandikwa kwa Devanagari au Bengali kwa kutumia mifumo iliyofunzwa kwa misamiati ya uromanizishaji katika lugha tofauti. Jedwali (a) lina matokeo wakati wa kuromanisha moja kwa moja kutoka kwa pembejeo ya hati asilia, na linajumuisha misingi miwili ya mfumo wa uromanizishaji wa jumla: uconv′ ni matokeo ya zana ya ICU uconv, yaliyoondolewa diakritiki zozote; na mfumo wa uromanizishaji wa kijumla wa uroman (Hermjakob et al., 2018). Jedwali (b) linawasilisha matokeo ya uromanizishaji wakati pembejeo ya hati asilia inapofanyiwa uromanizishaji kwanza kupitia uconv, kisha kufanyiwa transliteresheni zaidi kupitia modeli zilizofunzwa kwa misamiati ya uromanizishaji ya lugha mbalimbali.

Kiwango cha makosa cha Bodo kinaongezeka sana wakati wa mafunzo kwa lugha nyingine. Baadhi ya hili huenda linatokana na tofauti kubwa za kiisimu, kwani Bodo ni ya familia tofauti ya lugha. Hata hivyo, tunaona pia kwamba baadhi ya uromanizishaji wa kawaida wa irabu katika Kibodo ni tofauti sana na lugha nyingine. Kwa mfano, kwa neno lenye asili ya Kisanskriti "आरोग्य" (lenye maana ya afya), lugha zote sita za kisasa zinazotumia Devanagari zina neno hili katika msamiati wao wa uromanizishaji, na katika Bodo linaromanishwa kama "arwgyo" tofauti na lugha nyingine, ambazo zote zina "arogya" katika seti yao ya uromanizishaji. Bodo awali iliandikwa kwa kutumia hati ya Kilatini (Sarmah, 2014), na kwa kawaida 'w' hutumiwa kuashiria irabu funge, ya nyuma, isiyoviringwa. Matumizi ya kawaida ya 'w' kwa uromanizishaji wa irabu hayaonekani katika lugha nyingine, kwa hiyo hayawezi kujifunzwa kutoka kwa data katika lugha hizo nyingine.

Kisanskriti, kwa kuvutia, inahudumiwa vyema zaidi na mfumo wa uromanizishaji wa jumla wa uroman, jambo linaloonyesha kwamba uromanizishaji wa Kisanskriti ni rasmi zaidi katika uwakilishi wa, kwa mfano, urefu wa irabu na ugeminishaji. Kwa kuwa kimsingi ni lugha ya kiliturujia, urasmi huu ulioongezeka haushangazi.

Jedwali la chini la 1(b) linawasilisha viwango vya makosa wakati wa kutumia matokeo ya uconv kama uwakilishi wa kati. Hili halibadilishi utendaji sana wakati wa kufunza kwenye lugha lengwa yenyewe, lakini linatoa maboresho ya wastani kwa hali nyingine nyingi. Kwa maandishi ya Kibengali, Kiassamese huonyesha upungufu mkubwa wa kiwango cha makosa kwa njia hii. Hii inatokana kwa kiasi kikubwa na tofauti kati ya Kibengali na Kiassamese katika matumizi yao ya herufi mbalimbali za 'Ra' katika hati ya Kibengali. Ukosefu kamili wa ufunikaji katika msamiati wa uromanizishaji wa Kibengali wa vibadala viwili vya 'Ra' vinavyotumika sana katika Kiassamese (na pia kuromanishwa na uconv kama 'ra') ulirekebishwa na uromanizishaji wa kati wa jumla. Zaidi ya uboreshaji katika kukabiliana na kutolingana huko kukubwa, hata hivyo, mbinu hii mara nyingi husaidia na, angalau kwa lugha za kisasa zinazohusiana, kamwe haidhuru uhamishaji.

Matokeo haya yanaonyesha kuwa kuwa ndani ya familia ya lugha moja kunaboresha uhamishaji dhidi ya kuvuka familia za lugha, lakini hiyo si hakikisho la utendaji mzuri. Kiassamese, kwa mfano, hata kwa uwakilishi wa kati wa uconv, ina mCER% karibu 25. Bado, inaonekana wazi kuwa kutumia uwakilishi wa kati kama huo kunasaidia kuboresha uhamishaji.

## 5. Mbinu za Uchimbaji wa Maandishi Yaliyoromanishwa

Sasa tunaeleza mbinu zetu za kutoa maandishi yaliyoromanishwa kwa lugha zenye rasilimali chache kutoka korasi ya jumla ya maandishi (Kielelezo 1). Tunaanza kwa kueleza kila moja ya viungo muhimu vya kutekeleza mapishi, modeli na seti za data. Tunaendelea kwa kueleza kivitendo kila moja ya viungo hivi kwa kila lugha katika kazi hii.

## Viungo Vinavyohitajiwa

Acha TL iwe lugha lengwa kwa ajili ya kukusanya maandishi yaliyoromanishwa kiasili, na acha HRL iwe lugha yenye rasilimali nyingi zaidi (inayohusiana kiisimu) iliyoandikwa kwa hati ileile ya asili. Tunachukulia kuwa tunaweza kufikia rasilimali zifuatazo:

Msamiati wa uromanizishaji wa HRL: orodha ya maneno yaliyoandikwa kwa hati ya asili, yakiwa yameoanishwa na neno lilelile lililoandikwa kwa hati ya Kilatini, kama ilivyoelezwa katika Sehemu ya 3.2. Uromanizishaji unapaswa kuwa kiwakilishi cha uromanizishaji wa kiasilia unaozalishwa na wazungumzaji asilia.

Mfumo wa uromanizishaji wa jumla wa hati ya TL, kama ilivyoelezwa katika Sehemu ya 3.1. Hii ni kuruhusu uwakilishi wa kati ulio karibu zaidi na uromanizishaji asilia unaotakikana kuliko hati asilia, jambo ambalo lilionyeshwa kuwa na manufaa katika Sehemu ya 4.

Mifano ya sentensi za herufi asilia za TL. Katika majaribio yetu, hizi ni takriban maelfu ya sentensi za Wikipedia. Wakati wa kuandika, Wikipedia inashughulikia lugha 342 (ambapo Kitigrinya kimeorodheshwa nambari 337 kulingana na idadi ya makala).

Seti ya mafunzo ya LID yenye ufunikaji mpana ambayo haijumuishi tayari TL katika hati ya Kilatini. Seti kadhaa za data zinazopatikana kwa umma zinaweza kutumika kwa lengo hili, zikiwemo OpenLID (Burchell et al., 2023), GlotCC (Kargaran et al., 2024), na DCAD-2000 (Shen et al., 2025), ingawa mbili za mwisho ni matokeo ya kutumia modeli ya LID iliyopo kwenye nyaraka za wavuti.

Hatimaye, tunachukulia upatikanaji wa korasi ya jumla ya maandishi ya wavuti. Korasi mbalimbali zinapatikana hadharani, na kwa kawaida hutokana na hazina ya Common Crawl, kwa mfano, MADLAD-400 (Kudugunta et al., 2023) au C4 ya lugha nyingi (Xue et al., 2021). Hii inaunda seti ya kuchimbwa, na nyaraka hazihitaji kuchujwa na modeli iliyopo ya LID.

Mbinu yetu imechorwa katika Kielelezo 1.

## Maelezo ya Usindikaji wa Awali

Uchakataji wa awali wa misamiati ya uromanizishaji na mifano ya hati asilia ya Wikipedia ya Kitigrinya ulifanywa kama ilivyoelezwa katika Sehemu ya 3.2.3.

Maandishi ya wavuti ambayo juu yake tutajaribu kutoa sampuli za Kitigrinya zilizoromanishwa yametolewa kutoka sehemu yenye kelele ya MADLAD-400, ambayo haijachujwa kwa utambuzi wa lugha. Seti hii ya data inajumuisha muungano ulioondolewa nakala rudufu wa matoleo yote ya Common Crawl yaliyopatikana mnamo Agosti 2022. Tunafanya ugawaji wa mistari mipya, kwa hivyo uchimbaji wetu uko katika kiwango cha aya badala ya kiwango cha waraka. Tulibuni mfumo, tunaouita Common Scrawl, unaojumuisha mfululizo wa vichujio vinavyoturuhusu kuzingatia hati inayotuvutia (katika hali hii ni Latin) na kuepuka vyanzo vya kawaida vya kelele katika maandishi ya wavuti, kama vile maandishi yasiyo ya kiisimu au maandishi ya kiolezo na aina nyingine za maandishi ambazo si kiwakilishi cha lugha asilia ya kawaida. Aya zote zilizofikiwa kwa majaribio haya zilichujwa kwa kiwango cha chini ili ziwe hasa na maandishi ya hati ya Latin.

Kwa majaribio ya sasa, inatosha kuzingatia vikundi viwili vidogo vya aya visivyopishana: maandishi yanayopita hatua zote za uchujaji (safi), na maandishi yanayotupwa na hatua fulani ya uchujaji (yaliyotupwa). Hili linaturuhusu kulinganisha ushabaha wa maandishi yaliyotolewa kabla na baada ya uchujaji. Maelezo kamili ya hatua za uchujaji yanaelezwa katika Sehemu ya Nyongeza A.

## Kitigrinya

Katika kisa cha TL Kitigrinya, tunachukulia HRL kuwa Kiamhari. Tunatumia uconv kwa uromanizishaji wa kati wa jumla.

Tulikusanya sampuli ya sentensi 5,005 za Kitigrinya, zenye jumla ya vipashio msingi 77,493 kutoka Wikipedia kwa matumizi kama sampuli ya hati asilia. Hii kisha tuliiromanisha kwa: (1) kutoa uromanizishaji bora zaidi wa 𝑘 kwa kila kipashio msingi; (2) kusawazisha alama kutoka kwa modeli ya transliteresheni kwa kutumia softmax kwenye orodha ya 𝑘 bora; na (3) kuchukua sampuli kutoka kwenye orodha hii kulingana na usambazaji uliopatikana. Tulipitia mara kumi juu ya korasi ya maandishi asilia, na hivyo kupata korasi kumi zilizochukuliwa sampuli kwa njia tofauti. Hizi ziliunganishwa ili kuunda seti ya mafunzo ya Kitigrinya kilichoromanishwa kwa njia sintetiki kwa ajili ya kichujio chetu cha LID.

Kwa seti ya mafunzo ya LID, tulijumuisha pia sentensi 100,000 za Kiingereza na sentensi 10,000 kutoka kwa kila moja ya lugha 303 zisizo za Kiingereza zenye maandishi ya Kirumi kutoka kwenye seti ya data ya MADLAD-400. Tulijumuisha pia sentensi 10,000 za data ya mafunzo yaliyoromanishwa kwa njia sintetiki kwa ajili ya lugha ishirini za Asia ya Kusini zilizoromanishwa zilizotolewa katika kazi ya Bhasha-Abhijnaanam ya LID ya Asia ya Kusini (Madhani et al., 2023a), kwa kuwa lugha hizi mara nyingi huandikwa kwa maandishi ya Kirumi kwenye wavuti lakini zina ufunikaji duni na masuala ya ubora katika MADLAD. Tunafunza kichujio cha fastText LID (Joulin et al., 2016) kwenye seti hii, na kukitumia kwenye kikundi kidogo kilichosafishwa cha sehemu yenye kelele ya MADLAD ili kutambua sentensi za Kitigrinya zenye uhakika wa angalau 50%, na hatimaye kupitisha sentensi zenye uhakika mkubwa zaidi kwa wafafanuzi kuzipima.

p08-01.png

Kielelezo 1: Chati ya mtiririko ya mbinu iliyopendekezwa ya uchimbaji. Silinda zinaonyesha misamiati ya transliteresheni, alama za mkanda zinaonyesha nyaraka za maandishi, na modeli zinaonyeshwa kwa mistatili. Kijivu kinaonyesha rasilimali iliyokuwepo awali, bluu inaonyesha iliyotokana, na kijani kinaonyesha bidhaa inayotokana: maandishi yaliyoromanishwa kwa njia asilia kutoka kwa lugha lengwa.

## Modeli ya Utambuzi wa Lugha

Katika kazi hii, tunafunza modeli ya LID ili kuchuja Kitigrinya kilichoromanishwa kiasili. Ingawa modeli kubwa za lugha zinaweza pia kufanya vizuri kama modeli za LID, ni ghali kuziendesha kivitendo, na modeli zenye uwezo wa chini zimeonyeshwa kufanya vizuri kama vichujio vya kiwango cha wavuti (Kargaran et al., 2023; Benton et al., 2025). Tunaondoa alama ya uakifishaji kutoka kwa maandishi yoyote kabla ya mafunzo/makisio na tunaweka vigezo vya juu vya fastText LID kwa vile vilivyotumika katika Benton et al. (2025).

## Maelezo ya Baada ya Kuchuja

Baada ya uchujaji wa LID, tulifanya usafishaji mwepesi ili kuwaepusha wafafanuzi dhidi ya kukadiria maandishi yenye kelele, au maandishi ambayo kwa wazi hayakuwa lugha asilia. Sentensi zilizochukuliwa sampuli zilipaswa kuwa na angalau maneno matatu yaliyoonekana katika seti ya mafunzo ya Kitigrinya sanisi, kuwa na angalau asilimia 70 ya herufi za ASCII, na si zaidi ya asilimia 10 ya vipashio msingi vilivyotenganishwa kwa nafasi vinaweza kuwa reli alama au majina ya watumiaji. Zaidi ya hayo, tuliondoa sentensi yoyote yenye entropy ya chini ya trigramu za herufi ikilinganishwa na seti ya sentensi zilizotambuliwa kama Kitigrinya cha hati ya Kilatini (katika desili ya pili au chini). Hii ilikuwa ni kuepuka maandishi yanayojirudia kwa njia isiyo ya kawaida ambayo yanaweza kuwa yamepita kichujio cha LID. Pia tulichuja mfuatano wowote uliokuwa na neno linaloashiria barua taka, k.m., mp3, download.

p08-02.png

Jedwali 2: Idadi ya sentensi zilizokubaliwa kuwa Kitigrinya zilizoromanishwa na wafafanuzi binadamu, ama kwa kura nyingi au kwa kauli moja. Kumbuka kwamba korasi zilizotupwa na zilizosafishwa ni vikundi vidogo halisi vya zote.

## Tathmini ya Mikono ya Kitigrinya

Tulifanya kazi na wafafanuzi watatu waliokuwa wakifahamu Kitigrinya. Wawili walikuwa wazungumzaji asilia, na wa tatu alikuwa mzungumzaji asilia wa lugha inayohusiana na mwenye ufasaha wa kutosha kuweza kutambua kama kipande cha maandishi kilikuwa kweli Kitigrinya kilichoromanishwa.

Tulichimba aya 100 za Kitigrinya zenye uhakika mkubwa zaidi kutoka (a) korasi nzima ya Maandishi ya Wavuti iliyochakatwa awali (yote); (b) korasi iliyochujwa (safi); na (c) kile kilichotupwa kwa kuchujwa (kilichotupwa), ambacho ni kikamilisho cha kikundi kidogo safi. Tulichukua muungano wa aya hizi zilizotengwa kwa mstari mpya, na kusababisha jumla ya aya 204, na tukawapa wafafanuzi, ambao waliweka alama kama kila sentensi ilikuwa kweli Kitigrinya kilichoromanishwa. Tulizingatia kila moja ya seti hizi kama korasi msingi ya maandishi ya wavuti ili kuthibitisha kwa ziada kwa njia ya nje kwa mfumo wetu wa kuchuja maandishi ya wavuti, tukitoa makadirio ya takriban ya kumbuko tambuzi iliyopotea kutokana na uchujaji.

Maagizo ya wafafanuzi na uteuzi wa sentensi zilizofafanuliwa na maoni yanawasilishwa katika Sehemu B.

## 6. Tathmini ya Uchimbaji wa Kitigrinya

Jedwali 2 linagawanya uwiano wa mifano ya sentensi halisi za Kitigrinya zilizoromanishwa kulingana na korasi ya chanzo na mbinu ya usuluhishi wa wafafanuzi. Kati ya sentensi 204 za Kitigrinya zenye uhakika mkubwa zilizochimbwa, wafafanuzi walikubaliana kwa kauli moja kwamba 183 (89.7%) zilikuwa za Kitigrinya, huku kukiwa na upatanifu wa wengi kwenye sentensi 186 (91.2%); 17 (8.3%) zilikubaliwa kwa kauli moja kuwa si za Kitigrinya. Sentensi nne zilizobaki zenye kutokukubaliana kwa wafafanuzi kwa kawaida zilikuwa sentensi zinazochanganya maneno kutoka lugha tofauti. Kwa mfano, matumizi ya "habibi", neno lililoazimwa kutoka Kiarabu, katika "Korchach nay benay eka habibi", au "Yew tse' ana eyu kabzi'atom" ambayo mfafanuzi mmoja aliona kuwa ina kiasi kikubwa cha Kiamhara ingawa walikubaliana kwamba "kabzi'atom" ilikuwa Kitigrinya.

Ingawa uchujaji wetu wa awali unatupa maandishi yenye sentensi halali za Kitigrinya zilizoromanishwa (kama inavyothibitishwa na upatanifu wa kauli moja wa 84% kwenye seti iliyotupwa), ushabaha huu unaweza usikubalike kwa matumizi ya baadaye. Faida ya uchujaji inathibitishwa na ushabaha kwenye seti safi. Huko, sentensi 99 kati ya 100 zilionekana kuwa za Kitigrinya kwa kura ya wengi, huku kutokubaliana kwa kura ya pamoja kukisababishwa na maneno yaliyoazimwa yanayowezekana na mchanganyiko wa msimbo. Chanya hadaifu nyingi kwenye korasi iliyotupwa si za asili kwa njia ya kuchukiza, zikiwemo mifuatano ya URL ("webnet.gov.bz webnet.net.bz webnet.org.bz webnet.bj webnet.gouv.bj webnet.mil.bj") na mzunguko usio na maana kupitia n-gramu za herufi ("zta-ztz : zte ztg ztl ztm ztn ztp ztq zts ztt ztu ztx zty"). Ingawa kumbuko tambuzi katika mchakato wetu wa uchujaji unaweza kuboreshwa, utaratibu wa uchimbaji tunaoueleza hapa haujategemea umbo la korasi ya wavuti. Kulingana na ushabaha unaohitajika, mtu anaweza kutumia vikwazo vya uchujaji wa ubora vikali zaidi au pungufu.

## 7. Majadiliano na Hitimisho

Katika makala hii, tumeonyesha manufaa ya uromanizishaji sintetiki uliochukuliwa kutoka kwa modeli zilizofunzwa kwa lugha zinazohusiana kwa ajili ya kufunza mifumo ya utambuzi wa lugha kwa maandishi yaliyoromanishwa. Tuliwasilisha ushahidi unaounga mkono matumizi ya uromanizishaji wa kati wa jumla ili kuboresha uhamishaji huo kati ya lugha. Masharti sahihi ya uhamishaji wenye mafanikio wa modeli ya uromanizishaji bado hayajabainika: hata lugha za kieneo zinazohusiana za Kiassamese na Kibangla zilitoa uhamishaji duni kiasi kati ya lugha.

## 8. Shukrani

Waandishi wanamshukuru Daniel Adonai, Milen Haile, na Helen Mehreteab kwa msaada wao katika majaribio ya makala hii, na Cibu Johny kwa mapendekezo muhimu kwa rasimu ya awali ya makala hii.

## 9. Taarifa ya Maadili

Lengo la kazi hii ni kuboresha uwezo wa taaluma kujumuisha seti za mafunzo zilizosawazishwa na jumuishi kwa modeli za lugha asilia. Kujumuisha maandishi wakilishi kutoka lugha na matukio ya matumizi ambayo kwa ujumla hayawakilishwi vya kutosha huboresha ufikiaji wa mifumo ya lugha asilia, hasa kwa njia muhimu, zinazotumika sana na ambazo hazijawakilishwa vya kutosha kwa muda mrefu kama vile uromanizishaji usio rasmi.

## 10. Mapungufu

Kwa kuzingatia hali isiyo rasmi ya kawaida ya uromanizishaji katika lugha nyingi, baadhi ya mitindo ya uromanizishaji inaweza kutonaswa vizuri na mbinu zetu, na kusababisha upendeleo katika modeli zinazotokana. Kwa hakika, hata pale mifumo dhahiri ya uromanizishaji inapopendekezwa rasmi, kunaweza kuwa na mifumo shindani ambayo inanaswa kwa viwango tofauti na mbinu zetu, hivyo upendeleo wa modeli unaweza kutokea iwe uromanizishaji ni usio rasmi au la. Chaguo la lugha yenye rasilimali nyingi ambayo itatumika kama msingi wa kuhamisha mafunzo ya uromanizishaji linaweza kutokuwa wazi kama ilivyokuwa na Kiamhari kwa ajili ya Kitigrinya, na chaguo hili si kitu tunachochunguza katika makala hii.

## Maelezo

1 Kama vile pinyin katika Kichina.

2 uconv ni sehemu ya maktaba za ICU zinazotolewa na Unicode Consortium: https://icu.unicode.org.

3 Lugha tatu za maandishi ya Kilatini zilizojumuishwa kama data za mafunzo ya awali katika EthioLLM ni Kiingereza, Kioromo, na Kisomali, ambazo zote zimeandikwa rasmi katika maandishi ya Kilatini.

4 Kwa hati mbili tunazochunguza katika makala hii, Devanagari na Bengali, uconv inatoa mfumo mmoja wa uromanizishaji. Kwa herufi za Ge'ez, hata hivyo, kuna mifumo mingi ya uromanizishaji inayoungwa mkono inayopatikana katika uconv, na kwa kazi hii tunatumia transliteresheni ya Ethiopic-Latin/BGN.

5 https://huggingface.co/datasets/ai4bharat/Aksharantar

6 Inapatikana kwa kufuata maagizo ya kupakua kwenye https://github.com/google-research/xtreme-up. Mgawanyo wa mafunzo, uthibitishaji na majaribio unatoka kwenye faili za Ethi2Latn.am.jsonl chini ya saraka ndogo ya transliteresheni.

7 Tofauti zimeripotiwa katika Sehemu C ya Kiambatisho.

9 https://ti.wikipedia.org/

10 Kwa mfano, Kudugunta et al. (2023) wanaangazia masuala kadhaa ya ubora kwa lugha hizi katika Kiambatisho 4, "Maelezo ya Data ya Lugha Moja".

## 11. Marejeo

Niat Gebremichael Afeworki. 2018. Eritrean nationalism and the digital diaspora: Expanding diasporic networks via Twitter. Master's thesis, African Studies, University of California (UCLA), Los Angeles, CA.

Cyril Allauzen, Michael Riley, Johan Schalkwyk, Wojciech Skut, and Mehryar Mohri. 2007. OpenFst: A general and efficient weighted finite-state transducer library. In Proceedings of 12th International Conference on Implementation and Application of Automata (CIAA), pages 11–23, Prague, Czech Republic. Springer.

Adrian Benton, Alexander Gutkin, Christo Kirov, and Brian Roark. 2025. Improving informally romanized language identification. In Proceedings of EMNLP, forthcoming.

Victoria Bernal. 2005. Eritrea on-line: Diaspora, cyberspace, and the public sphere. American Ethnologist, 32(4):660–675.

Maximilian Bisani and Hermann Ney. 2008. Joint-sequence models for grapheme-to-phoneme conversion. Speech Communication, 50(5):434–451.

Verena Blaschke, Hinrich Schuetze, and Barbara Plank. 2023. A survey of corpora for Germanic low-resource languages and dialects. In Proceedings of the 24th Nordic Conference on Computational Linguistics (NoDaLiDa), pages 392–414, Tórshavn, Faroe Islands. University of Tartu Library.

Carmen Brandt. 2020. From a symbol of colonial conquest to the scripta franca: The Roman script for South Asian languages. In Carmen Brandt and Hans Harder, editors, Wege durchs Labyrinth: Festschrift zu Ehren von Rahul Peter Das, pages 1–36. CrossAsia-eBooks, Heidelberg, Germany.

Ralf Brown. 2014. Non-linear mapping for improved identification of 1300+ languages. In Proceedings of the 2014 Conference on Empirical Methods in Natural Language Processing (EMNLP), pages 627–632, Doha, Qatar. Association for Computational Linguistics.

Laurie Burchell, Alexandra Birch, Nikolay Bogoychev, and Kenneth Heafield. 2023. An open dataset and model for language identification. In Proceedings of the 61st Annual Meeting of the Association for Computational Linguistics (Volume 2: Short Papers), pages 865–879, Toronto, Canada. Association for Computational Linguistics.

Isaac Caswell, Theresa Breiner, Daan van Esch, and Ankur Bapna. 2020. Language ID in the wild: Unexpected challenges on the path to a thousand-language web text corpus. In Proceedings of the 28th International Conference on Computational Linguistics, pages 6588–6608, Barcelona, Spain (Online). International Committee on Computational Linguistics.

Stephen Chrisomalis. 2010. Numerical notation: A comparative history, chapter Alphabetic Systems. Cambridge University Press, Cambridge, UK.

Jacob Cohen. 1960. A coefficient of agreement for nominal scales. Educational and psychological measurement, 20(1):37–46.

Bettina Conrad. 2010. "We are the Prisoners of our Dreams": Long-distance Nationalism and the Eritrean Diaspora in Germany. Ph.D. thesis, Department of Social Sciences, University of Hamburg, Hamburg, Germany.

Arthur P. Dempster, Nan M. Laird, and Donald B. Rubin. 1977. Maximum likelihood from incomplete data via the EM algorithm. Journal of the Royal Statistical Society: series B (methodological), 39(1):1–22.

Rasul Dent, Pedro Ortiz Suarez, Thibault Clérice, and Benoît Sagot. 2025. Krèyolid from language identification towards language mining. arXiv preprint arXiv:2503.06547.

Paul D. Fallon. 2006. Blin orthography: a history and an assessment. In Selected proceedings of the 36th Annual Conference on African Linguistics (ACAL), pages 93–98, Statesboro, GA.

Paul D. Fallon. 2008. Language development in Eritrea: The case of Blin. In Barbara Soukup, Lyn Fogle, Jia Jackie Lou, Kendall A. King, and Natalie Schilling-Estes, editors, Endangered and Minority Languages and Language Varieties: Sustaining Linguistic Diversity, chapter 10, pages 145–158. Georgetown University Press, Washington DC.

Yitna Firdyiwek and Daniel Yaqob. 1997. The system for Ethiopic representation in ASCII. https://www.researchgate.net/publication/2682324_The_System_for_Ethiopic_Representation_in_ASCII.

Fitsum Gaim, Wonsuk Yang, and Jong C. Park. 2022. GeezSwitch: Language identification in typologically related low-resourced East African languages. In Proceedings of the Thirteenth Language Resources and Evaluation Conference, pages 6578–6584, Marseille, France. European Language Resources Association.

Michael Gasser. 2011. HornMorpho: a system for morphological processing of Amharic, Oromo, and Tigrinya. In Proceedings of Conference on Human Language Technology for Development, pages 94–99, Alexandria, Egypt. https://github.com/hltdi/HornMorpho.

Kanika Gupta, Monojit Choudhury, and Kalika Bali. 2012. Mining Hindi-English transliteration pairs from online Hindi lyrics. In Proceedings of the Eighth International Conference on Language Resources and Evaluation (LREC'12), pages 2459–2465, Istanbul, Turkey. European Language Resources Association (ELRA).

Ulf Hermjakob, Jonathan May, and Kevin Knight. 2018. Out-of-the-box universal Romanization tool uroman. In Proceedings of ACL 2018, System Demonstrations, pages 13–18, Melbourne, Australia. Association for Computational Linguistics.

Bhakti Jadhav, Himanshu Dutta, Shruti Kanitkar, Malhar Kulkarni, and Pushpak Bhattacharyya. 2025. An introduction to computational identification and classification of Upamā alaṇkāra. In Computational Sanskrit and Digital Humanities - World Sanskrit Conference 2025, pages 1–14, Kathmandu, Nepal. Association for Computational Lingustics.

Pratik Joshi, Christain Barnes, Sebastin Santy, Simran Khanuja, Sanket Shah, Anirudh Srinivasan, Satwik Bhattamishra, Sunayana Sitaram, Monojit Choudhury, and Kalika Bali. 2019. Unsung challenges of building and deploying language technologies for low resource language communities. In Proceedings of the 16th International Conference on Natural Language Processing, pages 211–219, International Institute of Information Technology, Hyderabad, India. NLP Association of India.

Armand Joulin, Edouard Grave, Piotr Bojanowski, Matthijs Douze, Hérve Jégou, and Tomas Mikolov. 2016. FastText.zip: Compressing text classification models. arXiv preprint arXiv:1612.03651.

Amir Hossein Kargaran, Ayyoob Imani, François Yvon, and Hinrich Schuetze. 2023. GlotLID: Language identification for low-resource languages. In Findings of the Association for Computational Linguistics: EMNLP 2023, pages 6155–6218, Singapore. Association for Computational Linguistics.

Amir Hossein Kargaran, François Yvon, and Hinrich Schütze. 2024. GlotCC: An open broad-coverage CommonCrawl corpus and pipeline for minority languages. Advances in Neural Information Processing Systems, 37:16983–17005.

Christo Kirov, Cibu Johny, Anna Katanova, Alexander Gutkin, and Brian Roark. 2024. Context-aware transliteration of Romanized South Asian languages. Computational Linguistics, 50(2):475–534.

Sneha Kudugunta, Isaac Caswell, Biao Zhang, Xavier Garcia, Derrick Xin, Aditya Kusupati, Romi Stella, Ankur Bapna, and Orhan Firat. 2023. MADLAD-400: A multilingual and document-level large audited dataset. Advances in Neural Information Processing Systems (NeurIPS), 36:67284–67296.

Lucy Linder, Michael Jungo, Jean Hennebert, Claudiu Cristian Musat, and Andreas Fischer. 2020. Automatic creation of text corpora for low-resource languages from the Internet: The case of Swiss German. In Proceedings of the Twelfth Language Resources and Evaluation Conference, pages 2706–2711, Marseille, France. European Language Resources Association.

Marco Lui and Timothy Baldwin. 2012. langid.py: An off-the-shelf language identification tool. In Yash Madhani, Mitesh M. Khapra, and Anoop Kunchukuttan. 2023a. Bhasa-Abhijnaanam: Native-script and romanized language identification for 22 Indic languages. In Proceedings of the 61st Annual Meeting of the Association for Computational Linguistics (Volume 2: Short Papers), pages 816–826, Toronto, Canada. Association for Computational Linguistics.

Yash Madhani, Sushane Parthan, Priyanka Bedekar, Gokul Nc, Ruchi Khapra, Anoop Kunchukuttan, Pratyush Kumar, and Mitesh Khapra. 2023b. Aksharantar: Open Indiclanguage transliteration datasets and models for the next billion users. In Findings of the Association for Computational Linguistics: EMNLP 2023, pages 40–57, Singapore. Association for Computational Linguistics.

Ronny Meyer and Bedilu Wakjira. 2023. Scripts and writing in Ethiopia. In Ronny Meyer, Bedilu Wakjira, and Zelealem Leyew, editors, The Oxford Handbook of Ethiopian Languages, Oxford Handbooks, pages 86–100. Oxford University Press, Oxford, UK.

Alice Millour and Karën Fort. 2020. Text corpora and the challenge of newly written languages. In Proceedings of the 1st Joint Workshop on Spoken Language Technologies for Under-resourced languages (SLTU) and Collaboration and Computing for Under-Resourced Languages (CCURL), pages 111–120, Marseille, France. European Language Resources association.

Anne Murphy. 2018. Writing Punjabi across borders. South Asian history and culture, 9(1):68–91.

Guilherme Penedo, Hynek Kydlíček, Vinko Sabolčec, Bettina Messmer, Negar Foroutan, Amir Hossein Kargaran, Colin Raffel, Martin Jaggi, Leandro Von Werra, and Thomas Wolf. 2025. FineWeb2: One pipeline to scale them all — adapting pretraining data processing to every language. arXiv preprint arXiv:2506.20920. https://github.com/huggingface/fineweb-2.

Alan Ramponi. 2024. Language varieties of Italy: Technology challenges and opportunities. Transactions of the Association for Computational Linguistics, 12:19–38.

Brian Roark, Lawrence Wolf-Sonkin, Christo Kirov, Sabrina J. Mielke, Cibu Johny, Isin Demirsahin, and Keith Hall. 2020. Processing South Asian languages written in the Latin script: the Dakshina dataset. In Proceedings of the Twelfth Language Resources and Evaluation Conference, pages 2413–2423, Marseille, France. European Language Resources Association.

Sebastian Ruder, Jonathan H. Clark, Alexander Gutkin, Mihir Kale, Min Ma, Massimo Nicosia, Shruti Rijhwani, Parker Riley, Jean-Michel A Sarr, Xinyi Wang, John Wieting, Nitish Gupta, Anna Katanova, Christo Kirov, Dana L. Dickinson, Brian Roark, Bidisha Samanta, Connie Tao, David I. Adelani, Vera Axelrod, Isaac Caswell, Colin Cherry, Dan Garrette, Reeve Ingle, Melvin Johnson, Dmitry Panteleev, and Partha Talukdar. 2023. XTREME-UP: A user-centric scarce-data benchmark for under-represented languages. In Findings of the Association for Computational Linguistics: EMNLP 2023, pages 1856–1884, Singapore. Association for Computational Linguistics.

Satyendra Kumar Sarmah. 2014. Script movement among the Bodo of Assam. Proceedings of the Indian History Congress, 75:1335–1340.

Hedwig G. Sekeres, Wilbert Heeringa, Wietse de Vries, Oscar Yde Zwagers, Martijn Wieling, and Goffe Th. Jensma. 2024. Developing infrastructure for low-resource language corpus building. In Proceedings of the 3rd Annual Meeting of the Special Interest Group on Under-resourced Languages @ LREC-COLING 2024, pages 72–78, Torino, Italia. ELRA and ICCL.

Yingli Shen, Wen Lai, Shuo Wang, Xueren Zhang, Kangyang Luo, Alexander Fraser, and Maosong Sun. 2025. DCAD-2000: A multilingual dataset across 2000+ languages with data cleaning as anomaly detection. arXiv preprint arXiv:2502.11546. https://huggingface.co/datasets/openbmb/DCAD-2000.

Gary F. Simons, Abbey L. L. Thomas, and Chad K. K. White. 2022. Assessing digital language support on a global scale. In Proceedings of the 29th International Conference on Computational Linguistics, pages 4299–4305, Gyeongju, Republic of Korea. International Committee on Computational Linguistics.

Atnafu Lambebo Tonja, Israel Abebe Azime, Tadesse Destaw Belay, Mesay Gemeda Yigezu, Moges Ahmed Ah Mehamed, Abinew Ali Ayele, Ebrahim Chekol Jibril, Michael Melese Woldeyohannis, Olga Kolesnikova, Philipp Slusallek, Dietrich Klakow, and Seid Muhie Yimam. 2024. EthioLLM: Multilingual large language models for Ethiopian languages with task evaluation. In Proceedings of the 2024 Joint International Conference on Computational Linguistics, Language Resources and Evaluation (LREC-COLING 2024), pages 6341–6352, Torino, Italia. ELRA and ICCL.

Linting Xue, Noah Constant, Adam Roberts, Mihir Kale, Rami Al-Rfou, Aditya Siddhant, Aditya Barua, and Colin Raffel. 2021. mT5: A massively multilingual pre-trained text-to-text transformer. In Proceedings of the 2021 Conference of the North American Chapter of the Association for Computational Linguistics: Human Language Technologies, pages 483–498, Online. Association for Computational Linguistics.

Daniel Yaqob. 1997. Transliteration on the Internet: the case of Ethiopic. In Proceedings of the International Symposium on Multilingual Information Processing, Tsukuba, Japan.

## Uchujaji wa Maandishi ya Wavuti ya Common Scrawl

Hapa tunaelezea uchujaji tulioutumia kwenye mkusanyiko wa hati zenye kelele wa MADLAD kabla ya kuchimba Kitigrinya kilichoromanishwa. Hatuanzii kutoka kwenye mkusanyiko "safi" wa MADLAD kwani seti hii tayari imechujwa katika kiwango cha hati na modeli ya utambuzi wa lugha ambayo haijumuishi Kitigrinya kilichoromanishwa (Kudugunta et al., 2023). Kwa maneno mengine, sehemu kubwa ya maandishi ya wavuti tunayovutiwa nayo tayari imeondolewa kutoka MADLAD "safi".

Uteuzi wa maandishi hutokea katika hatua kadhaa. Kwanza, baadhi ya seti ndogo ya hati hutengwa kwa kuzingatia vikwazo vipana vya kiwango cha hati. Pili, aya zilizotengwa kwa alama ya mstari mpya huchujwa ili kuhakikisha kuwa ni hasa hati ya Kilatini na si kutoka kwa lugha ambazo tayari zina rasilimali nyingi. Mwishowe, mfululizo wa vichujio umeundwa ili kuondoa maandishi yasiyo ya kilugha na ya ubora wa chini (k.m., maandishi ya kiolezo). Kwa kutumia vichujio hivi, tunalenga kuzalisha korasi ya maandiko ya asili kutoka kwa lugha ambazo hazijawakilishwa vya kutosha, ambazo kwa kawaida hutolewa nje na mifumo inayotegemea sana uchujio wa utambuzi wa lugha.

Ifuatayo tunaelezea vichujio vya kiwango cha hati na aya, na kisha tunawasilisha uthibitishaji wa mikono wa vichujio vinavyolenga aya zisizo za kiisimu na zenye ubora wa chini.

## A.1. Vichujio vya Kiwango cha Hati

Hati nzima zilizo na ama (1) mstari wa hakimiliki, (2) idadi fulani ya vishazi vya viashiria vya ubora wa chini (k.m., vinavyoashiria kamari au ponografia), au (3) mifuatano inayofanana na Lorem Ipsum ziliondolewa kabla ya uchakataji unaofuata. Uwepo wa viashiria hivyo katika hati ulionwa kuwa wa kutosha kuondoa hati nzima kwenye kuzingatiwa.

## A.2. Maelezo ya Vichujio vya Aya

Tunagawanya hati zilizobaki kwa urahisi kwa kitenganishi cha mstari mpya, na tunachukulia kila moja ya vijisehemu hivi vya maandishi kuwa aya.

Vichujio vya aya vinawasilishwa kwa mpangilio ambao vilitumika. Vichujio vinne vya kwanza vinahakikisha kwamba aya (a) haijatambulishwa na mfumo wa utambuzi wa lugha kama mojawapo ya seti ya lugha zenye rasilimali nyingi; na (b) kwamba sampuli inajumuisha hasa maneno ya hati ya Kilatini ambayo yana uwezekano wa kusimba lugha. Vichujio vingine hujaribu kuondoa maandishi ya ubora wa chini ambayo hayana uwezekano wa kuendana na utoaji wa lugha asilia wa moja kwa moja, k.m., taka au maandishi ya kiolezo, maandishi yasiyo ya lugha, na kelele kwa ujumla.

## A.2.1. Uondoaji wa lugha yenye rasilimali nyingi

Lengo letu ni kuchimba maandishi yasiyowakilishwa vya kutosha, kwa hivyo aya zilizowekewa lebo kwa uhakika kuwa ni za lugha za kawaida za hati za Kilatini zilitupwa. Maandishi yaliyowekewa lebo na injini ya utambuzi wa lugha ya umiliki yenye misimbo ifuatayo ya ISO-639-2 yaliondolewa: af, az, ca, cs, da, de, en, es, et, eu, fi, fil, fr, gl, hr, hu, id, is, it, la, lt, lv, ms, nl, no, pl, pt, ro, sk, sl, sq, sv, tr, uz, au vi. Kwa makala hii, aya zilizowekewa lebo kuwa mojawapo ya lugha zilizo hapo juu kwa uhakika zaidi ya 0.7 zilitupwa.

## A.2.2. Idadi ya chini ya maneno

Aya zenye chini ya idadi ya chini (katika makala hii, 5) ya maneno yaliyotengwa kwa nafasi, kila moja likiwa na angalau herufi moja ya hati za Kilatini isiyo ya uakifishaji wala tarakimu, zilitupwa.

## A.2.3. Asilimia ya chini ya maneno

Aya zenye chini ya asilimia ya chini (katika makala hii, 90%) ya maneno yaliyotenganishwa kwa nafasi nyeupe yenye angalau herufi moja ya hati ya Kilatini isiyo ya uakifishaji wala tarakimu zilitupwa.

## A.2.4. Kiwango cha juu cha maandishi yasiyo ya Latin

Aya zenye zaidi ya asilimia ya juu (katika makala hii, 10%) ya herufi zilizo nje ya hati ya Kilatini (bila kuhesabu nafasi nyeupe na alama ya uakifishaji) zilitupwa.

## A.2.5. Idadi ya umbo sanifu la neno

Tunaweka lebo ya "umbo sanifu" kwa maneno yaliyotenganishwa kwa nafasi nyeupe ikiwa yanakidhi masharti yote yafuatayo: (1) hayaanzi na alama ya hashtag; (2) yana angalau 50% ya herufi zake katika hati ya Kilatini, bila kuhesabu alama ya uakifishaji au tarakimu; na (3) yana mifumo sanifu ya ukubwa wa herufi, yaani, ama herufi ndogo zote, herufi kubwa zote au herufi ya kwanza tu ndiyo iliyo kubwa.

Aya zenye chini ya idadi ya chini (katika makala hii, 3) ya maneno ya "umbo sanifu" yaliyotenganishwa kwa nafasi nyeupe zilitupwa.

## A.2.6. Asilimia ya umbo sanifu la neno

Kufuatia ufafanuzi wa maneno ya "umbo sanifu" hapo juu, aya zenye chini ya asilimia ya chini (katika makala hii, 30%) ya maneno ya "umbo sanifu" yaliyotenganishwa kwa nafasi nyeupe zilitupwa.

## A.2.7. Urefu wa juu wa neno

Aya zilizo na neno moja au zaidi lililotengwa kwa nafasi nyeupe na linalojumuisha zaidi ya hesabu ya juu ya vibambo (katika makala hii, 100) zilitupiliwa mbali.

## A.2.8. Urefu wa juu wa neno mchanganyiko

Fafanua neno "mchanganyiko" kama neno lililotengwa kwa nafasi nyeupe lenye herufi za hati ya Kilatini (siyo alama ya uakifishaji au tarakimu) zilizochanganyikana na alama ya uakifishaji moja au zaidi, tarakimu au vibambo vya hati isiyo ya Kilatini. Aya zilizo na neno moja au zaidi mchanganyiko linalojumuisha zaidi ya hesabu ya juu ya vibambo (katika makala hii, 30) zilitupiliwa mbali.

## A.2.9. Inaonekana kama orodha

Aya zilizoonekana kujumuisha orodha ya vipengee vifupi kiasi, vilivyotengwa, zilitupiliwa mbali.

## A.2.10. Inaonekana kama msimbo

Aya zilizoonekana kuwa msimbo au zilizo na alama nyingi zilitupiliwa mbali.

## A.2.11. Inaonekana kama Lorem Ipsum

Aya zilizolingana na mifuatano ya Lorem Ipsum zilitupiliwa mbali. Kumbuka kuwa pia kulikuwa na kikwazo cha kiwango cha hati kilichotumia uchujaji sawa ili kutupilia mbali hati nzima.

## A.2.12. Urefu wa juu wa aya

Aya zilizokuwa na zaidi ya idadi ya juu ya alama za msimbo za Unicode (kwa makala hii, 36,000) zilitupiliwa mbali.

## A.2.13. Urefu wa juu kati ya vitenganishi

Aya zilizokuwa na vipindi visivyo na vitenganishi vyovyote vya maandishi (km, alama ya uakifishaji kama vile koma au nukta) vilivyojumuisha zaidi ya idadi ya juu ya alama za msimbo za Unicode (kwa makala hii, 4,100) zilitupiliwa mbali.

## A.2.14. Violezo vya kawaida / ubora wa chini

Aya zilizolingana mara kwa mara kwenye maneno kutoka msamiati mdogo ulioratibiwa kwa mikono unaohusishwa na aina pana za maudhui ya wavuti yenye ubora wa chini (k.m., taka) zilitupwa. Kumbuka kuwa pia kulikuwa na kikwazo cha kiwango cha hati kilichotumia uchujaji sawa ili kutupa hati nzima.

## A.2.15. Asilimia ya ACTG

Aya zenye zaidi ya asilimia ya juu zaidi (katika makala hii, 90%) ya maneno yaliyotengwa kwa nafasi nyeupe yanayojumuisha herufi za ACTG pekee zilitupwa. Hizi kwa ujumla huwakilisha mfuatano wa kibaiolojia. ACUG pia inajaribiwa, ili kufunika mfuatano wa RNA.

## A.2.16. Idadi ya juu ya maneno ya alfanumeriki

Fafanua neno "alfanumeriki" kama neno lililotengwa kwa nafasi nyeupe lenye tarakimu na herufi lakini bila alama ya uakifishaji, k.m., C3PO. Aya zenye zaidi ya idadi ya juu zaidi ya maneno ya alfanumeriki (katika makala haya, 100) bila alama yoyote ya uakifishaji zilitupwa.

## A.2.17. Asilimia katika kikundi cha urefu wa juu

Acha 𝐿̂ iwe urefu wa juu katika pointi za msimbo za Unicode za neno lolote lililotengwa kwa nafasi nyeupe katika aya. Kwa aya zenye zaidi ya idadi fulani ya chini ya maneno (katika makala haya, 100), ikiwa asilimia ya maneno katika aya yenye urefu 𝐿̂ ni kubwa kuliko asilimia fulani ya juu (katika makala haya, 95%), aya hiyo ilitupwa.

## A.2.18. Kiwango cha chini cha uwiano wa aina kwa vipashio msingi

Kwa aya zenye zaidi ya idadi fulani ya chini ya maneno yaliyotengwa kwa nafasi nyeupe (katika makala haya, 100), ikiwa uwiano wa idadi ya aina za maneno katika aya kwa idadi ya vipashio msingi vya maneno katika aya unashuka chini ya kiwango fulani cha chini (katika makala haya, 0.02), aya hiyo ilitupwa.

## A.2.19. Mtindo wa aya unaojirudia

Kwa aya zenye idadi zaidi ya kiwango cha chini cha maneno yaliyotenganishwa kwa nafasi (katika makala hii, 10), ikiwa ama (1) kila neno la pili – shufwa au witiri – ni neno lilelile; au (2) kila neno linaundwa na herufi moja ileile, aya hiyo ilitupiliwa mbali.

## A.2.20. Asilimia ya maneno yenye herufi ya kwanza ileile

Kwa aya zenye idadi zaidi ya kiwango cha chini cha maneno yaliyotenganishwa kwa nafasi (katika makala hii, 10), ikiwa asilimia ya maneno katika aya yanayoanza na herufi ileile ya kwanza (bila kujali utambulisho wa herufi) inapanda juu ya kiwango cha juu fulani (katika makala hii, 95%), aya hiyo ilitupiliwa mbali.

## A.2.21. Asilimia ya maneno yenye ishara sawa ya kwanza

Kwa aya zenye idadi zaidi ya kiwango cha chini cha maneno yaliyotenganishwa kwa nafasi (katika makala hii, 10), ikiwa asilimia ya maneno katika aya yanayoanza na alama ya uakifishaji ileile ya kwanza au alama isiyo ya alphanumeriki (kwa mfano, @ au #) inapanda juu ya kiwango cha juu fulani (katika makala hii, 80%), aya hiyo ilitupiliwa mbali.

## A.2.22. Neno la hashtag na alama

Aya zinazojumuisha kifungu kidogo "hashtag" na pia kuwa na maneno yaliyotenganishwa kwa nafasi yanayoanza na hashtag (#) zilitupiliwa mbali.

## A.2.23. Uondoaji wa lugha ya umbo sanifu

Kwa kutumia ufafanuzi wa neno la "umbo sanifu" lililotengwa kwa nafasi nyeupe kama ilivyotolewa katika Sehemu A.2.5, tunaendesha upya mfumo wa utambuzi wa lugha kwenye aya huku maneno ya umbo sanifu pekee yakihifadhiwa. Kwa kutumia kizingiti kilekile cha uhakika na orodha ya lugha zilizoonyeshwa katika Sehemu A.2.1, aya zilizotambulishwa kama lugha iliyo katika orodha hiyo zilitupiliwa mbali.

## A.2.24. Asilimia ya kiambishi cha URL

Aya zenye zaidi ya asilimia ya juu zaidi (katika makala haya, 30%) ya maneno yaliyotengwa kwa nafasi nyeupe yaliyotangulizwa kwa "www." au kufuatiwa na "'.com"' zilitupiliwa mbali.

## A.2.25. Asilimia ya juu ya maneno ya herufi moja

Aya zenye zaidi ya asilimia ya juu zaidi (katika makala haya, 90%) ya maneno yaliyotengwa kwa nafasi nyeupe yanayojumuisha herufi moja zilitupiliwa mbali.

## A.2.26. Kiambishi awali au kiambishi tamati cha kiolezo

Aya zenye tungo ndogo ya kiambishi awali kutoka kwenye orodha iliyoratibiwa ya viambishi awali vinavyohusishwa na maandishi ya kiolezo, au tungo ndogo ya kiambishi tamati kutoka kwenye orodha iliyoratibiwa ya viambishi tamati vinavyohusishwa na kiolezo, zilitupiliwa mbali.

## A.2.27. Orodha ya nyakati

Aya zilizoonekana kuwa orodha ya thamani rahisi za wakati zilitupwa.

p15-01.png

Jedwali la 3: Ushabaha wa vikwazo vya kuchuja kulingana na ufafanuzi wa makubaliano ya waandishi. Agr: idadi iliyokubaliana na makubaliano, N: idadi ya mifano, na Prec: ushabaha. Ushabaha unatolewa tu kwa muungano wa raundi zote. Kumbuka kuwa mifano hii ilichukuliwa sampuli baada ya uchujaji wa kiwango cha hati (k.m., kwa notisi ya hakimiliki na utambuzi wa maandishi ya kiolezo ya kiwango cha hati). Kumbuka kuwa aya moja inaweza kukiuka vikwazo vingi, hivyo hesabu hazijumlishi hadi 413 (idadi ya aya zilizochukuliwa sampuli ambazo zilikiuka angalau kikwazo kimoja).

## A.2.28. Alama ya mgandamizo wa Gzip

Acha 𝑠 iwe ukubwa wa aya baada ya kutumia gzip, na acha 𝑏 iwe ukubwa baada ya gzip wa mfuatano msingi wenye urefu sawa na aya. Ikiwa 𝑘𝑠 < 𝑏 kwa baadhi ya 𝑘 (katika makala haya, 𝑘 = 3), basi aya ilitupwa. Kwa maneno mengine, aya zenye viwango vya juu sana vya mgandamizo kwa urefu wake zilitupwa.

## A.2.29. Urefu wa juu wa herufi zinazorudiwa

Baada ya kuondoa nafasi nyeupe na kubadilisha kuwa herufi ndogo, acha 𝑚 iwe urefu wa kifungu kirefu zaidi chenye herufi moja inayojirudia. Aya zenye 𝑚 ndefu kuliko urefu fulani wa juu zaidi (katika makala hii, 30) zilitupwa.

## A.2.30. Kifungu cha chini kabisa cha lugha

Kwa kutumia dirisha linaloteleza, utambuzi wa lugha hutumiwa kwa kila neno lililotenganishwa na nafasi nyeupe katika aya, ukitoa lebo kwa kila neno. Acha 𝑚 iwe mfuatano mrefu zaidi wa maneno katika aya ulio na lebo sawa ya lugha, ambapo lebo hiyo haipo katika orodha ya lugha za kutengwa kutoka Sehemu ya A.2.1. Ikiwa 𝑚 ni chini ya urefu wa chini kabisa (katika makala hii, 3), aya ilitupwa.

## A.2.31. Asilimia ya juu ya diakritiki

Aya zenye zaidi ya asilimia ya juu zaidi (katika makala hii, 95%) ya herufi zenye alama za matamshi zilitupwa.

## Maelekezo:

Kwa kila sampuli ya maandishi katika safu wima A katika lahajedwali hapa chini, tafadhali onyesha Ndiyo katika safu wima B ikiwa mfano ni wazi Kitigrinya, hata kama mtindo wa uandishi katika hati ya Kilatini si jinsi ungeandika wewe. Ikiwa sampuli ya maandishi ina baadhi ya maneno ya mkopo kutoka lugha nyingine lakini lugha kuu ni Kitigrinya, basi bado weka alama hiyo kama Ndiyo. Ikiwa sampuli ya maandishi si Kitigrinya, au huwezi kuwa na uhakika, onyesha Hapana katika menyu kunjuzi katika safu wima B. Ikiwa utaonyesha Hapana katika safu wima B na unaweza kutambua kwa urahisi lugha halisi ya sentensi, tafadhali weka taarifa hiyo katika safu wima C. Huhitaji kutumia muda mwingi kwenye sehemu hii, ikiwa tu ni dhahiri kwako. Jisikie huru kutoa maoni kuhusu kipengele chochote cha maandishi katika safu wima D. Kwa mfano, ikiwa sampuli ya maandishi si lugha hasa, au ina maudhui yenye kutiliwa shaka kwa namna fulani.

Hapa chini kuna mifano minne. Ya kwanza kwa hakika ni Kitigrinya kilichoromanishwa, mingine mitatu si Kitigrinya. Lugha inatambuliwa katika mfano wa pili lakini si katika wa tatu au wa nne. Maoni yenye maana kwamba sampuli si lugha yanaongezwa kwenye mfano wa nne.

p16-01.png

Jedwali la 4: Maelekezo ya ufafanuzi wa mikono kwa Kitigrinya, pamoja na mifano minne iliyotolewa kwa wafafanuzi.

## A.3. Uthibitishaji wa Kichujio

Uthibitishaji wa kichujio ulihusisha raundi tatu za ufafanuzi na waandishi wa makala: raundi ya kwanza ya aya 100 ilifafanuliwa na waandishi watatu, na raundi ya pili na ya tatu (aya 168 na 272, mtawalia) zilifafanuliwa na waandishi wawili. Waandishi walifafanua kama waliamini kila aya inapaswa kuwekwa au kutupwa na mfumo bora wa usindikaji. Aya ziliwekwa alama ya kutupwa ikiwa maandishi yalijumuisha lugha isiyo ya asili au ya kiolezo, hasa ilijumuisha maandishi ya lugha kuu, au ya kikaida (k.m., orodha ya vitu). Kwa jumla, aya 150 kati ya jumla ya aya 540 zilizochukuliwa sampuli (27.8%) zilikidhi vikwazo vyote vya mfumo wa usindikaji.

Kutoka kwa seti ya aya zilizochujwa na kila hatua katika mfumo wa usindikaji (na seti ya mwisho ya nyaraka zilizopitia hatua zote bila kuchujwa), mifano 100 ilitolewa kwa kutumia jenereta ya nambari nasibu iliyowekwa ipasavyo. Hizi zilichanganywa na sampuli ya mwisho ya nasibu ikachukuliwa iliyohakikisha ufunikaji fulani wa chini kwa kila hatua ya kichujio.

Baada ya kila duru ya ufafanuzi, waandishi walifikia ufafanuzi wa makubaliano baada ya majadiliano, na duru nyingi zilisaidia kurasimisha miongozo ya ufafanuzi. Wafafanuzi watatu walikubaliana kwa kauli moja kwenye 80% ya mifano ya duru ya kwanza. Katika duru ya pili na ya tatu, wafafanuzi wawili walikubaliana kwenye 94% na 94.5% ya mifano kabla ya kufikia makubaliano. Kwa wafafanuzi wawili waliofafanua katika duru zote tatu, hizi zililingana na upatanifu kulingana na Kappa ya Cohen (Cohen, 1960) ya 0.66, 0.82, na 0.86 kwa kila duru husika – 0.81 kwa jumla, ikionyesha upatanifu imara kati ya wafafanuzi. Hapa chini tunatoa matriki ya mkanganyiko kati ya ufafanuzi wa makubaliano (safu wima) na kama aya ilichujwa na mkondo wa usindikaji (safu mlalo) katika duru zote, iliyotupwa dhidi ya iliyohifadhiwa.

p16-02.png

Kwa jumla, makadirio ya ushabaha wa vikwazo vyetu ni 95.3%, na kumbuko tambuzi ya 80.7%. Kumbuka kwamba tulichukua sampuli nyingi zaidi za mifano iliyotimiza vizuizi vyote. Ushabaha wa kila kichujio cha kiwango cha aya umetolewa katika kila duru ya ufafanuzi kwenye Jedwali la 3. Ingawa hesabu ni ndogo sana kwa vichujio vingi, ushabaha ni karibu kila mara 100%, ukiwa na ushabaha wa chini kabisa wa 88%, k.m., kikwazo cha longest_mixed_word.

## B. Maagizo ya Ufafanuzi wa Kitigrinya

Jedwali la 4 lina maagizo yaliyotolewa kwa kila mfafanuzi wa Kitigrinya, pamoja na maandiko manne ya mfano.

## C. Tofauti za Majaribio ya Asia ya Kusini

Jedwali la 5 linawasilisha wastani na mikengeuko ya kawaida ya asilimia ya kiwango cha chini cha makosa ya herufi (mCER%) katika majaribio 10 kwa kila hali, kama ilivyoripotiwa katika Jedwali la 1.

p17-01.png

Jedwali la 5: Wastani na mikengeuko ya kawaida ya mCER% katika majaribio yaliyoripotiwa katika Jedwali la 1.
