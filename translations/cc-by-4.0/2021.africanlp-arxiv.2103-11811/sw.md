> Machine translation (sw) of "MasakhaNER: Named Entity Recognition for African Languages" by David Ifeoluwa Adelani, Jade Abbott, Graham Neubig, Daniel D'souza, Julia Kreutzer, Constantine Lignos, Chester Palen-Michel, Happy Buzaaba, Shruti Rijhwani, Sebastian Ruder, Stephen Mayhew, Israel Abebe Azime, Shamsuddeen H. Muhammad, Chris Chinenye Emezue, Joyce Nakatumba-Nabende, Perez Ogayo, Anuoluwapo Aremu, Catherine Gitau, Derguene Mbaye, Jesujoba Alabi, Seid Muhie Yimam, Tajuddeen Rabiu Gwadabe, Ignatius Ezeani, Rubungo Andre Niyongabo, Jonathan Mukiibi, Verrah Otiende, Iroro Orife, Davis David, Samba Ngom, Tosin Adewumi, Paul Rayson, Mofetoluwa Adeyemi, Gerald Muriuki, Emmanuel Anebi, Chiamaka Chukwuneke, Nkiruka Odu, Eric Peter Wairagala, Samuel Oyerinde, Clemencia Siro, Tobius Saul Bateesa, Temilola Oloyede, Yvonne Wambui, Victor Akinode, Deborah Nabagereka, Maurice Katusiime, Ayodele Awokoya, Mouhamadane MBOUP, Dibora Gebreyohannes, Henok Tilaye, Kelechi Nwaike, Degaga Wolde, Abdoulaye Faye, Blessing Sibanda, Orevaoghene Ahia, Bonaventure F. P. Dossou, Kelechi Ogueji, Thierno Ibrahima DIOP, Abdoulaye Diallo, Adewale Akinfaderin, Tendai Marengereke, Salomey Osei, https://arxiv.org/abs/2103.11811, licensed Creative Commons Attribution 4.0 International (https://creativecommons.org/licenses/by/4.0/). Translation by Ernst van Gassen (Arktos AI Lab), made with open models (fix-deepseek-v4-pro, glossary, madlad-7b, opus-mt, qwen3.6-27b); checked against the original by automated review, and sentences with errors were replaced by another open-model translation; not reviewed by a human; changes were made.

## MasakhaNER: Utambuzi wa Huluki Zenye Majina kwa Lugha za Afrika

David Ifeoluwa Adelani, Jade Abbott, Graham Neubig, Daniel D'souza, Julia Kreutzer, Constantine Lignos, Chester Palen-Michel, Happy Buzaaba, Shruti Rijhwani, Sebastian Ruder, Stephen Mayhew, Israel Abebe Azime, Shamsuddeen H. Muhammad, Chris Chinenye Emezue, Joyce Nakatumba-Nabende, Perez Ogayo, Anuoluwapo Aremu, Catherine Gitau, Derguene Mbaye, Jesujoba Alabi, Seid Muhie Yimam, Tajuddeen Rabiu Gwadabe, Ignatius Ezeani, Rubungo Andre Niyongabo, Jonathan Mukiibi, Verrah Otiende, Iroro Orife, Davis David, Samba Ngom, Tosin Adewumi, Paul Rayson, Mofetoluwa Adeyemi, Gerald Muriuki, Emmanuel Anebi, Chiamaka Chukwuneke, Nkiruka Odu, Eric Peter Wairagala, Samuel Oyerinde, Clemencia Siro, Tobius Saul Bateesa, Temilola Oloyede, Yvonne Wambui, Victor Akinode, Deborah Nabagereka, Maurice Katusiime, Ayodele Awokoya, Mouhamadane MBOUP, Dibora Gebreyohannes, Henok Tilaye, Kelechi Nwaike, Degaga Wolde, Abdoulaye Faye, Blessing Sibanda, Orevaoghene Ahia, Bonaventure F. P. Dossou, Kelechi Ogueji, Thierno Ibrahima DIOP, Abdoulaye Diallo, Adewale Akinfaderin, Tendai Marengereke, Salomey Osei

**Taasisi**  
David Ifeoluwa Adelani1∗, Jade Abbott2∗, Graham Neubig3, Daniel D’souza4∗,  
Julia Kreutzer5∗, Constantine Lignos6∗, Chester Palen­Michel6∗, Happy Buzaaba7∗,  
Shruti Rijhwani3, Sebastian Ruder8, Stephen Mayhew9, Israel Abebe Azime10∗,  
Shamsuddeen H. Muhammad11,12∗, Chris Chinenye Emezue13∗, Joyce Nakatumba­Nabende14∗,  
Perez Ogayo15∗, Anuoluwapo Aremu16∗, Catherine Gitau∗, Derguene Mbaye∗,  
Jesujoba Alabi17∗, Seid Muhie Yimam18, Tajuddeen Rabiu Gwadabe19∗, Ignatius Ezeani20∗,  
Rubungo Andre Niyongabo21∗, Jonathan Mukiibi14, Verrah Otiende22∗,  
Iroro Orife23∗, Davis David∗, Samba Ngom∗, Tosin Adewumi24∗,  
Paul Rayson20, Mofetoluwa Adeyemi∗, Gerald Muriuki14, Emmanuel Anebi∗,  
Chiamaka Chukwuneke20, Nkiruka Odu25, Eric Peter Wairagala14,  
Samuel Oyerinde∗, Clemencia Siro∗, Tobius Saul Bateesa14, Temilola Oloyede∗,  
Yvonne Wambui∗, Victor Akinode∗, Deborah Nabagereka14, Maurice Katusiime14,  
Ayodele Awokoya26∗, Mouhamadane MBOUP∗, Dibora Gebreyohannes∗, Henok Tilaye∗,  
Kelechi Nwaike∗, Degaga Wolde∗, Abdoulaye Faye∗, Blessing Sibanda27∗,  
Orevaoghene Ahia28∗, Bonaventure F. P. Dossou29∗, Kelechi Ogueji30∗,  
Thierno Ibrahima DIOP∗, Abdoulaye Diallo∗, Adewale Akinfaderin∗,  
Tendai Marengereke∗, and Salomey Osei10∗  
∗Masakhane NLP, 1Spoken Language Systems Group (LSV), Saarland University, Germany  
2Retro Rabbit, 3Language Technologies Institute, Carnegie Mellon University  
4ProQuest, 5Google Research, 6Brandeis University, 8DeepMind, 9Duolingo  
7Graduate School of Systems and Information Engineering, University of Tsukuba, Japan.  
10African Institute for Mathematical Sciences (AIMS­AMMI), 11University of Porto  
12Bayero University, Kano, 13Technical University of Munich, Germany  
14Makerere University, Kampala, Uganda,15 African Leadership University, Rwanda  
16University of Lagos, Nigeria, 17Max Planck Institute for Informatics, Germany.  
18LT Group, Universität Hamburg, 19University of Chinese Academy of Science, China  
20Lancaster University, 21University of Electronic Science and Technology of China, China.  
22United States International University ­ Africa (USIU­A), Kenya. 23Niger­Volta LTI  
24Luleå University of Technology, 25African University of Science and Technology, Abuja  
26University of Ibadan, Nigeria, 27Namibia University of Science and Technology  
28Instadeep, 29Jacobs University Bremen, Germany, 30University of Waterloo

## Muhtasari

Tunachukua hatua kuelekea kushughulikia uwakilishi mdogo wa bara la Afrika katika utafiti wa NLP kwa kuwaleta pamoja wadau mbalimbali ili kuunda seti ya kwanza ya data kubwa, inayopatikana kwa umma, yenye ubora wa juu kwa ajili ya utambuzi wa huluki zenye majina (NER) katika lugha kumi za Afrika. Tunaelezea kwa kina sifa za lugha hizi ili kuwasaidia watafiti na watendaji kuelewa vyema changamoto zinazoletwa na lugha hizi kwa kazi za NER. Tunachambua seti zetu za data na kufanya tathmini pana ya kijarabati ya mbinu za kisasa katika mazingira yote mawili ya usimamizi na ujifunzaji hamishi. Hatimaye, tunatoa data, msimbo, na mifano ili kuhamasisha utafiti wa baadaye kuhusu NLP ya Kiafrika.

## 1 Utangulizi

Afrika ina zaidi ya lugha 2,000 zinazozungumzwa (Eberhard et al., 2020); hata hivyo, lugha hizi zinawakilishwa kwa uchache katika seti za data, utafiti, na zana zilizopo za uchakataji wa lugha asilia (NLP) (Martinus na Abbott, 2019). ∀ et al. (2020) wanachunguza sababu za tofauti hizi kwa kuchunguza jinsi NLP kwa lugha zenye rasilimali chache inavyozuiwa na mambo kadhaa ya kijamii. Moja ya mambo haya ni utofauti wa kijiografia na wa lugha wa watafiti wa NLP. Kwa mfano, kati ya taasisi 2695 za waandishi ambao kazi zao zilichapishwa katika mikutano mikubwa mitano ya NLP mwaka 2019, tano tu zilikuwa kutoka taasisi za Kiafrika (Caines, 2019). Kinyume chake, kazi nyingi za NLP kama vile tafsiri ya mashine, uainishaji wa maandishi, uwekaji lebo wa aina za maneno, na utambuzi wa huluki zenye majina zingefaidika kutokana na ujuzi wa wazungumzaji asilia wanaohusika katika uundaji wa seti za data na mifano.

Katika kazi hii, tunazingatia utambuzi wa huluki zenye majina (NER)—mojawapo ya kazi zenye athari kubwa zaidi katika NLP (Sang na De Meulder, 2003; Lample et al., 2016). NER ni kazi muhimu ya uchimbaji wa taarifa na sehemu muhimu ya bidhaa nyingi ikiwa ni pamoja na vikagua tahajia, ujanibishaji wa mifumo ya sauti na mazungumzo, na mawakala wa mazungumzo. Pia inawezesha kutambua majina, maeneo na mashirika ya Kiafrika kwa ajili ya utafutaji wa habari. Lugha za Afrika hazijawakilishwa vya kutosha katika kazi hii muhimu kutokana na ukosefu wa seti za data, matokeo yanayoweza kurudiwa, na watafiti wanaoelewa changamoto ambazo lugha hizo zinaleta kwa NER.

Katika makala hii, tunachukua hatua ya awali kuelekea kuboresha uwakilishi wa lugha za Afrika kwa kazi ya NER, tukitoa michango ifuatayo:

(i) Tunaleta pamoja wasemaji wa lugha, wasimamizi wa seti za data, wataalamu wa NLP, na wataalamu wa tathmini ili kutatua changamoto zinazokabili NER kwa lugha za Afrika. Kwa kuzingatia upatikanaji wa korasi za habari za mtandaoni na wafafanuzi wa lugha, tunaunda seti za data za NER, mifano, na tathmini inayohusu lugha kumi za Afrika zinazozungumzwa sana.

(ii) Tunakusanya data za NER kutoka vyanzo vya ndani ili kuhakikisha umuhimu wa utafiti wa baadaye kwa wazungumzaji asili wa lugha husika.

(iii) Tunafundisha na kutathmini mifano mingi ya NER kwa lugha zote kumi. Majaribio yetu yanatoa ufahamu kuhusu uhamishaji kati ya lugha, na kuangazia changamoto zilizo wazi.

(iv) Tunatoa seti za data, msimbo, na mifano ili kuwezesha utafiti wa baadaye kuhusu changamoto mahususi zinazoletwa na NER kwa lugha za Afrika.

## 2 Kazi Zinazohusiana

Seti za data za NER za Afrika NER ni kazi ya kuweka lebo kwenye mfuatano iliyofanyiwa utafiti wa kina (Yadav and Bethard, 2018) na imekuwa mada ya mashindano mengi ya pamoja katika lugha tofauti (Tjong Kim Sang, 2002; Tjong Kim Sang and De Meulder, 2003; Sangal et al., 2008; Shaalan, 2014; Benikova et al., 2014). Hata hivyo, seti nyingi za data zilizopo ni katika lugha zenye rasilimali nyingi. Ingawa kumekuwa na juhudi za kuunda seti za data za NER kwa lugha zenye rasilimali chache, kama vile korasi ya WikiAnn (Pan et al., 2017) inayoshughulikia lugha 282, seti hizo za data zinajumuisha lebo za "silver-standard" zilizoundwa kwa kuhamisha ufafanuzi kutoka Kiingereza hadi lugha nyingine kupitia viungo vya kati ya lugha katika hifadhi za maarifa. Kwa sababu data ya korasi ya WikiAnn inatokana na Wikipedia, inajumuisha baadhi ya lugha za Afrika; ingawa nyingi zina tokeni chini ya 10k.

Seti nyingine za data za NER kwa lugha za Afrika zinajumuisha SADiLaR (Eiselen, 2016) kwa lugha kumi za Afrika Kusini zilizotegemea data za serikali, na korasi ndogo zenye sentensi chini ya 2K kwa Yorùbá (Alabi et al., 2020) na Hausa (Hedderich et al., 2020). Aidha, pakiti za lugha za LORELEI (Strassel na Tracey, 2016) zinajumuisha baadhi ya lugha za Afrika (Kiyoruba, Kihausa, Kiamhari, Kisomali, Kitwi, Kiswahili, Kiwolofu, Kinyarwanda, na Kizulu), lakini hazipatikani kwa umma.

Mifano ya NER Mifano maarufu ya kuweka lebo za mfuatano kwa NER ni pamoja na CRF (Lafferty et al., 2001), CNN-BiLSTM (Chiu na Nichols, 2016), BiLSTM-CRF (Huang et al., 2015), na CNN-BiLSTM-CRF (Ma na Hovy, 2016). CRF ya jadi hutumia vipengele vilivyobuniwa kwa mkono kama vile aina za maneno, maneno ya muktadha na matumizi ya herufi kubwa ya neno. Kwa upande mwingine, mifano ya NER ya neva huanzishwa kwa upachikaji wa maneno kama vile Word2Vec (Mikolov et al., 2013), GloVe (Pennington et al., 2014) na FastText (Bojanowski et al., 2017). Hivi karibuni zaidi, mifano ya lugha iliyofunzwa awali kama vile BERT (Devlin et al., 2019), RoBERTa (Liu et al., 2019), na LUKE (Yamada et al., 2020) imetumika kuzalisha matokeo ya kisasa kwa kazi ya NER. Aina za lugha nyingi za mifano hii kama vile mBERT na XLM-RoBERTa (Conneau et al., 2020) hufanya iwezekane kufundisha mifano ya NER kwa lugha kadhaa kwa kutumia ujifunzaji hamishi. Vigezo mahususi vya lugha na urekebishaji kwa data isiyo na lebo ya lugha lengwa vimeleta faida zaidi (Pfeiffer et al., 2020a,b).

## 3 Lugha Zilizolengwa

Jedwali 1 linatoa muhtasari wa lugha zilizozingatiwa katika kazi hii, familia zao za lugha, idadi ya wasemaji na mikoa barani Afrika ambako zinazungumzwa. Tumechagua kuangazia lugha hizi kutokana na upatikanaji wa korasi za habari za mtandaoni, wafafanuzi, na muhimu zaidi kwa sababu ni lugha za asili za Afrika zinazozungumzwa na watu wengi. Eneo na familia ya lugha zote mbili zinaweza kuashiria dhana ya ukaribu kwa NER, ama kwa sababu ya vipengele vya lugha vinavyoshirikishwa ndani ya familia hiyo, au kwa sababu vyanzo vya data vinashughulikia seti ya kawaida ya huluki zinazohusiana na eneo husika. Tunaangazia mambo mahususi ya lugha kwa kila lugha ili kuonyesha utofauti wa uteuzi huu wa lugha katika Sehemu ya 3.1, na kisha kuonesha tofauti katika entiti zilizotajwa kote katika lugha hizi katika Sehemu ya 3.2.

p03-01.png

Jedwali 1: Lugha, familia, idadi ya wasemaji (Eberhard et al., 2020), na maeneo barani Afrika.

## 3.1 Sifa za Lugha

Amhariki (amh) hutumia herufi za Fidel zinazojumuisha herufi 33 za msingi (ሀ (hä) ለ (lä) መ (mä) ሠ (šä) ...), kila moja ikiwa na angalau mfuatano 7 wa virefu (kama vile ሀ (hä) ሁ (hu) ሂ (hī) ሃ (ha) ሄ (hē) ህ (hi) ሆ (ho)). Hii inasababisha zaidi ya vibambo 231 au Fidel. Nambari na alama za uakifishaji pia zinawakilishwa kwa upekee kwa kutumia Fidels maalum (፩ (1), ፪ (2), ... na ። (.), !(!), ፤ (;),).

Kihausa (hau) kina konsonanti 23-25, kutegemea lahaja, na vokali tano fupi na tano ndefu. Hausa ina konsonanti za kifonimu zilizoviringwa midomo, kama vile /gw/ kwa mfano 'agwagwa.' Kama inavyopatikana katika baadhi ya lugha za Afrika, konsonanti za kivutano pia zipo katika Kihausa, kwa mfano 'b, 'd, n.k. kama katika 'barna'. Vile vile, konsonanti ya kukaribia ya Kihausa 'r' hutamkwa kwa namna mbili tofauti: kuviringa na kutetemeka, kama katika 'rai' na 'ra'ayi', mtawalia.

Kiigbo (ibo) ni lugha ambishi bainishi, yenye viambishi tamati na viambishi awali vingi vya mara kwa mara (Emenanjo, 1978). Shina moja linaweza kutoa maumbo mengi ya maneno kwa kuongezwa kwa viambishi vinavyopanua maana yake asilia (Onyenwe and Hepple, 2016). Kigbo pia ni ya toni, ikiwa na toni mbili bainifu (juu na chini) na toni ya juu iliyoshushwa daraja katika baadhi ya matukio. Alfabeti ina konsonanti 28 na vokali 8 (A, E, I, Ị, O, Ọ, U, Ụ). Pamoja na herufi za Kilatini (isipokuwa c), Igbo ina herufi mbili-mbili (digrafu) zifuatazo: (ch, gb, gh, gw, kp, kw, nw, ny, sh).

Kinyarwanda (kin) hutumia herufi 24 za Kilatini zenye vokali 5 zinazofanana na Kiingereza na konsonanti 19 isipokuwa q na x. Zaidi ya hayo, Kinyarwanda ina konsonanti nyingine 74 changamano (kama vile mb, mpw, na njyw). (Serikali, 2014) Ni lugha ya toni na ina toni tatu: ya chini (hakuna alama ya toni), ya juu (inaonyeshwa na "/") na ya kushuka (inaonyeshwa na "^"). Mpangilio wa kawaida wa maneno ni Kiima–Kitenzi–Yambwa.

Luganda (lug) ni lugha ya toni yenye mpangilio wa maneno wa kiima-kitenzi-kitu. Alfabeti ya Luganda imeundwa na herufi 24 zinazojumuisha konsonanti 17 (p, v, f, m, d, t, l, r, n, z, s, j, c, g), sauti 5 za vokali zinazowakilishwa katika alama tano za kialfabeti (a, e, i, o, u) na nusu-vokali 2 (w, y). Pia ina konsonanti maalum ng′.

Luo (luo) ni lugha ya toni yenye toni nne (juu, chini, inashuka, inapanda) ingawa toni haziashiriwa katika tahajia. Ina konsonanti 26 za Kilatini bila herufi za Kilatini (c, q, v, x na z) na konsonanti za ziada (ch, dh, mb, nd, ng', ng, ny, nj, th, sh). Kuna irabu tisa (a, e, i, o, u, ɐ, ɛ, ɔ, ʊ) ambazo hutofautishwa hasa na upatanifu wa mzizi wa ulimi uliosogezwa mbele (ATR) (De Pauw et al., 2007).

Kipijini cha Nigeria (pcm) ni lugha ya taifa ya mdomo kwa kiasi kikubwa yenye fonolojia tofauti na Kiingereza, lugha inayotoa msamiati wake. Kireno, Kifaransa, na hasa lugha za kiasili huunda msingi wa ushawishi wa kileksika, kifonolojia, kisintaksia, na semantiki katika Pidgin ya Nigeria (NP). Vipashio vya kileksika vya Kiingereza vinavyofyonzwa na NP mara nyingi huwa karibu zaidi kifonolojia na lugha asilia za Nigeria, hasa katika utamkaji wa irabu. Kama lugha inayobadilika kwa kasi, tahajia ya NP inapitia mchakato wa urasimishaji na uasilishaji (Offiong Mensah, 2012; Onovbiona, 2012; Ojarikre, 2013).

Kiswahili (swa) ndiyo lugha inayozungumzwa na watu wengi zaidi katika bara la Afrika. Ina herufi 30 ikijumuisha herufi 24 za Kilatini bila vibambo (q na x) na konsonanti sita za ziada (ch, dh, gh, ng', sh, th) ambazo ni za kipekee kwa matamshi ya Kiswahili.

Wolof (wol) ina alfabeti inayofanana na ile ya Kifaransa. Inajumuisha herufi 29, ikiwa ni pamoja na herufi zote za alfabeti ya Kifaransa isipokuwa H, V na Z; pia inajumuisha herufi Ŋ ("ng", herufi ndogo: ŋ) na Ñ ("gn" kama katika Kihispania). Alama za lafudhi zipo, lakini ni chache kwa idadi (À, É, Ë, Ó). Hata hivyo, tofauti na lugha nyingine nyingi za Kiniger-Kongo, Wolof si lugha ya toni.

p04-01.png

Jedwali 2: Mfano wa huluki zenye majina katika lugha tofauti. PER, LOC, na DATE ziko kwa rangi za zambarau, machungwa, na kijani mtawalia.

Yorùbá (yor) ina herufi 25 za Kilatini bila vibambo vya Kilatini (c, q, v, x na z) na pamoja na herufi za ziada (ẹ, gb, ṣ, ọ). Yorùbá ni lugha ya toni yenye toni tatu: chini ("\"), kati ("-", hiari) na juu ("/"). Alama za toni na nukta za chini zinaitwa viakifishi (alama za lafudhi) na zinahitajika kwa matamshi sahihi ya neno. Yorùbá ni lugha yenye kutenganisha sana na muundo wa sentensi unafuata kanuni ya Kiima-Kitenzi-Yambwa.

## 3.2 Huluki Zenye Majina

Kazi nyingi kwenye NER inajikita katika Kiingereza, na haijabainika vizuri jinsi mifano iliyopo inavyoweza kujumlisha kwa lugha nyingine kwa mujibu wa muundo wa sentensi au maumbo ya uso. Katika tathmini ya Hu et al. (2020) juu ya ujumlishaji kati ya lugha kwa ajili ya NER, lugha mbili tu za Afrika zilizingatiwa na ilionekana kwamba mifano inayotegemea transfoma hasa ilipata shida kujumlisha huluki zenye majina katika Kiswahili. Ili kuangazia tofauti kati ya lugha zetu lengwa, Jedwali 2 linaonyesha sentensi ya mfano ya Kiingereza, ikiwa na entiti za PER, LOC, na DATE zilizowekewa msimbo wa rangi, na tafsiri zinazolingana. Sifa zifuatazo za lugha katika seti yetu ya data zinaweza kuwa changamoto kwa mifumo ya NER iliyotengenezwa kwa Kiingereza:

Kiamhari hakina mwingiliano wowote wa kileksika na sentensi chanzi ya Kiingereza.

Wakati "Zhang" inafanana katika lugha zote za hati ya Kilatini, "Kano" ina lafudhi katika Wolof na Yorùbá kutokana na ujanibishaji wake.

Hati ya Fidel haina matumizi ya herufi kubwa, jambo ambalo linaweza kuzuia uhamishaji kutoka kwa lugha nyingine.

Igbo, Wolof, na Yorùbá zote hutumia viakifishi, ambavyo havipo katika alfabeti ya Kiingereza.

Umbo la uso la huluki zenye majina (NE) ni sawa kwa Kiingereza na Kipidgin cha Nigeria, lakini kuna tofauti za kimsamiati (k.mf. kwa suala la jinsi wakati unavyodhihirishwa).

Kati ya lugha 10 za Kiafrika, "Nigeria" inaandikwa kwa njia 6 tofauti.

Nambari "18": Lugha za Igbo, Wolof na Yorùbá huandika nambari zao kwa maneno, jambo linalosababisha idadi tofauti ya vipashio msingi kwa urefu wa huluki.

## 4 Data na Mbinu ya Ufafanuzi

Data zetu zilipatikana kutoka vyanzo vya habari vya mahali hapo, ili kuhakikisha umuhimu wa seti ya data kwa wazungumzaji asilia kutoka maeneo hayo. Seti ya data ilifafanuliwa kwa kutumia zana ya ELISA (Lin et al., 2018) na wazungumzaji asilia ambao wanatoka katika mikoa hiyo hiyo kama vyanzo vya habari na walijitolea kupitia jamii ya Masakhane. Wafafanuzi hawakulipwa lakini wote ni sehemu ya waandishi wa makala hii. Wafafanuzi walifunzwa jinsi ya kufanya ufafanuzi wa NER kwa kutumia mwongozo wa ufafanuzi wa MUC-6. Tulifafanua aina nne za entiti: Jina la kibinafsi (PER), Mahali (LOC), Shirika (ORG), na tarehe na wakati (DATE). Entiti zilizofafanuliwa zilichochewa na Korasi ya Kiingereza ya CoNLL-2003 (Tjong Kim Sang, 2002). Tulibadilisha lebo ya MISC na lebo ya DATE kwa kufuata Alabi et al. (2020) kwa sababu lebo ya MISC inaweza kuwa haijafafanuliwa vizuri na kusababisha kutokubaliana miongoni mwa wafafanuzi wasio wataalamu. Tunaripoti idadi ya wafafanuzi pamoja na takwimu za jumla za seti za data katika Jedwali 3. Kwa kila lugha, tuligawa data iliyofafanuliwa katika sehemu za mafunzo, maendeleo, na majaribio zilizojumuisha 70% ya mafunzo, 10%, na 20% ya data mtawalia.

p05-01.png

Jedwali 3: Takwimu za seti zetu za data, ikijumuisha chanzo chake, idadi ya sentensi katika kila sehemu, idadi ya wafafanuzi, idadi ya huluki zenye majina za kila aina ya lebo, asilimia ya vipashio msingi ambavyo ni huluki zenye majina, na jumla ya idadi ya vipashio msingi.

p05-02.png

Jedwali 4: Makubaliano kati ya wafafanuzi kwa seti zetu za data yaliyokokotolewa kwa kutumia kappa ya Fleiss (κ) katika kiwango cha tokeni na cha huluki. Kutokubaliana kwa aina kunarejelea uwiano wa kutokubaliana kote katika kiwango cha huluki, ambayo yanatokana tu na kutolingana kwa aina.

Lengo kuu la utaratibu wetu wa ufafanuzi lilikuwa kuunda seti za data zenye ubora wa juu kwa kuhakikisha makubaliano ya juu ya wafafanuzi. Ili kufikia alama za juu za makubaliano, tuliendesha warsha za ushirikiano kwa kila lugha, ambazo ziliwaruhusu wafafanuzi kujadili tofauti zozote. ELISA hutoa alama ya F1 katika ngazi ya entiti na pia kiolesura kwa wafafanuzi kurekebisha makosa yao, na hivyo kurahisisha kufikia alama za makubaliano ya wafafanuzi kati ya 0.96 na 1.0 kwa lugha zote.

Tunaripoti alama za upatanifu kati ya wafafanuzi katika Jedwali 4 kwa kutumia Fleiss' Kappa (Fleiss, 1971) katika ngazi ya kipashio msingi na ya huluki. Ya mwisho inazingatia kila mfuatano wa tokeni ambao mfafanuzi alipendekeza kama huluki. Kutokana na warsha zetu, seti zetu zote za data zina makubaliano ya kipekee ya juu kati ya wafafanuzi. Kwa Kinyarwanda, Luo, Kiswahili, na Wolof, tunaripoti alama kamili za makubaliano kati ya wafafanuzi (κ = 1). Kwa kila moja ya lugha hizi, wafafanuzi wawili walifafanua kila tokeni na walipewa maagizo ya kujadili na kutatua migogoro kati yao. Kiambatisho kinatoa matriki ya mkanganyiko ya kiwango cha huluki kwa kina katika Jedwali 11.

## 5 Mpangilio wa Majaribio

## 5.1 Mifano ya msingi ya NER

Ili kutathmini utendaji wa msingi kwenye seti yetu ya data, tumefanya majaribio na mifano mitatu maarufu ya NER: CNN-BiLSTM-CRF, BERT ya lugha nyingi (mBERT), na XLM-RoBERTa (XLM-R). Modeli mbili za mwisho zimetekelezwa kwa kutumia zana ya HuggingFace transformers (Wolf et al., 2019). Kwa kila lugha, tunafunza mifano kwenye data ya mafunzo ya lugha husika na kutathmini kwenye data yake ya majaribio.

CNN-BiLSTM-CRF Usanifu huu ulipendekezwa kwa NER na Ma na Hovy (2016). Kwa kila mfuatano wa ingizo, kwanza tunahesabu uwakilishi wa vekta kwa kila neno kwa kuunganisha usimbaji wa kiwango cha herufi kutoka CNN na upachikaji wa vekta kwa kila neno. Kufuatana na Rijhwani et al. (2020), tunatumia upachikaji wa maneno ulioanzishwa kwa nasibu kwa sababu hatuna upachikaji uliofunzwa awali wa ubora wa juu kwa lugha zote katika seti yetu ya data. Mfano wetu umetekelezwa kwa kutumia zana ya DyNet (Neubig et al., 2017).

mBERT Tunafanyia marekebisho BERT ya lugha nyingi (Devlin et al., 2019) kwenye korasi yetu ya NER kwa kuongeza safu ya uainishaji wa mstari kwenye mfano wa awali wa Transformer, na kuifundisha kutoka mwisho hadi mwisho. mBERT ilifundishwa lugha 104 ikiwa ni pamoja na lugha mbili tu za Afrika: Kiswahili na Yorùbá. Tunatumia modeli ya mBERT-base yenye herufi kubwa na ndogo yenye bloku 12 za Transformer zinazojumuisha ukubwa fiche wa 768 na vigezo milioni 110.

XLM-R XLM-R (Conneau et al., 2020) ilifunzwa kwa lugha 100 zikiwemo Kiamhari, Kihausa, na Kiswahili. Tofauti kuu kati ya XLM-R na mBERT ni (1) XLM-R ilifunzwa kwa Common Crawl huku mBERT ikifunzwa kwa Wikipedia; (2) XLM-R inategemea RoBERTa, ambayo hufunzwa kwa lengo la modeli ya lugha iliyofichwa (MLM) huku mBERT ilifunzwa kwa kuongezea kwa lengo la utabiri wa sentensi inayofuata. Tunatumia mifano ya XLM-R ya msingi na mikubwa kwa mifano ya msingi. Modeli ya XLM-R-base inayojumuisha tabaka 12, ikiwa na ukubwa fiche wa 768 na vigezo 270M. Kwa upande mwingine, XLM-R-large ina matabaka 24, yenye saizi iliyofichwa ya 1024 na vigezo 550M.

MeanE-BiLSTM Huu ni mfano rahisi wa BiLSTM wenye kiainishaji cha ziada cha mstari. Kwa kila mfuatano wa ingizo, kwanza tunatoa upachikaji wa sentensi kutoka kwa mfano wa lugha wa mBERT au XLM-R (LM) kabla ya kuupitisha kwenye mfano wa BiLSTM. Kufuatia Reimers na Gurevych (2019), tunatumia wastani wa upachikaji wa pato wa tabaka 12 wa LM (yaani MeanE). Hii imeonyeshwa kutoa uwakilishi bora wa sentensi kuliko upachikaji wa tokeni ya [CLS] iliyotumika kwa uboreshaji modeli wa mBERT na XLM-R.

BERT ya Lugha Modeli za mBERT na XLM-R zinasaidia lugha mbili na tatu tu zinazochunguzwa, mtawalia. Njia moja yenye ufanisi ya kurekebisha modeli za Transformer zilizofunzwa awali ili ziendane na vikoa vipya ni "uboreshaji modeli unaozoea kikoa" (Howard na Ruder, 2018; Gururangan et al., 2020)—uboreshaji modeli kwenye data isiyo na lebo katika kikoa kipya, ambao pia hufanya kazi vizuri sana wakati wa kuzoea lugha mpya (Pfeiffer et al., 2020a; Alabi et al., 2020). Kwa kila moja ya lugha za Afrika, tulifanya uboreshaji modeli unaozoea lugha kwenye korasi zilizopo zisizo na lebo hasa kutoka JW300 (Agić na Vulić, 2019), vyanzo vya habari vya asili na korasi za XLM-R Common Crawl (Conneau et al., 2020). Kiambatisho kinatoa maelezo ya korasi zisizo na lebo katika Jedwali 10. Njia hii ni muhimu sana kwa lugha ambazo maandishi yake hayatumiki na mifano ya Transformer ya lugha nyingi kama Kiamhariki ambapo tunabadilisha msamiati wa mBERT kwa msamiati wa Kiamhariki kabla ya kufanya uboreshaji modeli unaozoea lugha, sawa na Alabi et al. (2020).

## 5.2 Kuboresha Mifano ya Msingi

Katika sehemu hii, tunazingatia mbinu za kuboresha mifano ya msingi kama vile kutumia orodha za majina ya maeneo, ujifunzaji hamishi kutoka vikoa na lugha nyingine, na kujumlisha seti za data za NER kwa kanda. Katika majaribio haya, tunazingatia makundi ya PER, ORG, na LOC, kwa sababu orodha za majina (gazetteer) kutoka Wikipedia hazina huluki za DATE na baadhi ya vikoa vya chanzo na lugha ambazo tunahamisha kutoka hazina ufafanuzi wa DATE. Tunatumia marekebisho haya kwa mfano wa XLM-R kwa sababu kwa ujumla hufanya vizuri zaidi kuliko mBERT katika majaribio yetu (angalia Sehemu ya 6).

## 5.2.1 Orodha za Majina (Gazetteer) kwa NER

Orodha za majina ya mahali (gazetteer) ni orodha za entiti zenye majina zilizokusanywa kutoka kwenye rasilimali zilizotengenezwa kwa mikono kama vile GeoNames au Wikipedia. Kabla ya kuenea kwa matumizi ya mitandao ya neva, mbinu za NER zilitumia vipengele vinavyotokana na orodha za majina (gazetteer) ili kuboresha utendaji (Ratinov na Roth, 2009). Vipengele hivi hutengenezwa kwa kila n-gramu katika seti ya data na kwa kawaida huwa na thamani ya namna mbili, ikionyesha iwapo n-gramu hiyo ipo katika orodha ya majina.

Hivi karibuni, Rijhwani et al. (2020) walionyesha kuwa kuongeza sifa za gazetteer kwenye modeli ya neva ya CNN-BiLSTM-CRF kunaweza kuboresha utendaji wa NER kwa lugha zenye rasilimali chache. Tunafanya majaribio yanayofanana kwenye lugha zilizo katika seti yetu ya data, tukitumia orodha za huluki kutoka Wikipedia kama gazetteer. Kwa Kiluo na Kipijini cha Nigeria, ambazo hazina Wikipedia yao wenyewe, tunatumia orodha za entiti kutoka Wikipedia ya Kiingereza.

## 5.2.2 Ujifunzaji Hamishi

Hapa, tunazingatia uhamishaji wa kikoa mtambuka kutoka Wikipedia hadi kikoa cha habari, na uhamishaji kati ya lugha kutoka kwenye seti za data za NER za Kiingereza na Kiswahili hadi kwenye lugha nyingine katika seti yetu ya data.

Marekebisho ya Kikoa kutoka WikiAnn Tunatumia korasi ya WikiAnn (Pan et al., 2017), ambayo inapatikana kwa lugha tano katika seti yetu ya data: Kiamhari, Kiigbo, Kinyarwanda, Kiswahili na Kiyoruba. Kwa kila lugha, korasi hiyo ina sentensi 100 katika kila moja ya sehemu za mafunzo, maendeleo na majaribio isipokuwa Kiswahili, ambacho kina sentensi 1K katika kila sehemu. Kwa kila lugha, tunafunza kwenye seti ya mafunzo ya WikiAnn inayolingana na ama kufanya uhamishaji wa zero-shot kwenye seti yetu ya majaribio husika au zaidi kufanya uboreshaji modeli kwenye data yetu ya mafunzo.

Kwa ajili ya mafunzo ya mifano ya uhamisho kati ya lugha, tunatumia seti ya data ya CoNLL-2003 5 NER kwa Kiingereza yenye sentensi za mafunzo zaidi ya 14K na korasi yetu yenye maelezo. Sababu ya kutumia CoNLL-2003 ni kwamba iko katika kikoa kile kile cha habari kama korasi yetu iliyofafanuliwa. Pia tunatumia lugha zinazoungwa mkono na muundo wa XLM‑R na zinazozungumzwa sana katika Afrika ya Mashariki na Magharibi kama vile Kiswahili na Hausa. Korasi ya Kiingereza imeonyeshwa kuhamishika vizuri sana kwenye lugha zenye rasilimali chache (Hedderich et al., 2020; Lauscher et al., 2020). Kwanza tunafundisha kwa kutumia ama data ya Kiingereza ya CoNLL-2003 au data yetu ya mafunzo kwa Kiswahili, Kihausa, au Pidgin ya Nigeria kabla ya kufanya majaribio kwenye lugha za Afrika zinazolengwa.

## 5.3 Kukusanya Lugha kwa Mikoa

Kama ilivyoonyeshwa awali katika Jedwali 2, huluki kadhaa zina umbo lile lile katika lugha tofauti huku baadhi ya huluki zikiwa za kawaida zaidi katika eneo ambalo lugha hiyo inazungumzwa. Ili kuchunguza utendaji wa mifano ya NER katika maeneo ya kijiografia, tunachanganya lugha kulingana na eneo la Afrika ambako zinazungumzwa (angalia Jedwali 1): (1) eneo la Mashariki likiwa na Kinyarwanda, Luganda, Luo, na Kiswahili; (2) Eneo la Magharibi likiwa na lugha za Kihausa, Kiigbo, Kipijini cha Nigeria, Kiwolofu, na Kiyoruba, (3) maeneo ya Mashariki na Magharibi—lugha zote isipokuwa Kiamhariki kwa sababu ya mfumo wake tofauti wa kuandika.

## 6 Matokeo

## 6.1 Mifano ya Msingi

Jedwali 5 linaonyesha alama ya F1 iliyopatikana kwa mifano ya CNN-BiLSTM-CRF, mBERT na XLM-R kwenye seti za majaribio za lugha kumi za Afrika wakati wa mafunzo kwa kutumia data yetu ya mafunzo ya lugha husika. Tunaonyesha pia iwapo lugha hiyo inaungwa mkono na mifano ya lugha iliyofunzwa awali (✓). Asilimia ya entiti ambazo ni za nje ya msamiati (OOV; entiti katika seti ya majaribio ambazo hazipo katika seti ya mafunzo) pia huripotiwa pamoja na matokeo ya mifano ya msingi. Kwa ujumla, seti za data zenye idadi kubwa ya entiti za OOV zina utendaji wa chini kwa mfano wa CNN-BiLSTM-CRF, huku zile zenye viwango vya chini vya OOV (Kihausa, Kiigbo, Kiswahili) zikiwa na utendaji wa juu. Tunagundua kuwa mfano wa CNN-BiLSTM-CRF unafanya kazi vibaya kuliko uboreshaji modeli wa mifano ya mBERT na XLM-R kutoka mwanzo hadi mwisho (FTune). Tunatarajia utendaji kuwa bora (kwa mfano, kwa Kiamhara na Pijini ya Nigeria kukiwa na tofauti ya zaidi ya pointi 18 za F1) wakati wa kutumia upachikaji wa maneno uliofunzwa awali kwa ajili ya uanzishaji wa modeli ya BiLSTM badala ya uanzishaji nasibu (tunaacha hili kwa kazi za baadaye kama ilivyojadiliwa katika Sehemu ya 7).

Kwa kushangaza, mifano ya lugha iliyofunzwa awali (PLMs) ina utendaji wa kuridhisha hata katika lugha ambazo hazikufunzwa nazo kama vile Igbo, Kinyarwanda, Luganda, Luo, na Wolof. Hata hivyo, lugha zinazoungwa mkono na PLM huwa na utendaji bora kwa ujumla. Tunaona kwamba mifano ya XLM-R-base iliyoboreshwa ina utendaji bora zaidi kwa kiasi kikubwa katika lugha tano; mbili kati ya lugha hizo (Kiamhariki na Kiswahili) zinaungwa mkono na XLM-R iliyofunzwa awali. Vilevile, uboreshaji modeli wa mBERT una utendaji bora kwa Kiyorùbá kwa kuwa lugha hiyo ni sehemu ya korasi ya mafunzo ya PLM. Ingawa mBERT imefunzwa kwa Kiswahili, XLM-R-base inaonyesha utendaji bora zaidi. Uchunguzi huu unaendana na ule wa Hu et al. (2020) na huenda ni kwa sababu XLM-R imefundishwa kwa kutumia maandishi mengi ya Kiswahili (Common Crawl yenye tokeni 275M) ilhali mBERT imefundishwa kwa kutumia korasi ndogo kutoka Wikipedia (tokeni 6M).

Uchunguzi mwingine ni kwamba mBERT huwa na utendaji bora kwa lugha za Kiniger-Kongo zisizo za Kibantu, yaani, Kiigbo, Kiwolofu, na Kiyoruba, huku XLM-R-base ikifanya vizuri zaidi kwa lugha za Kiafro-Asiatiki (yaani, Kiamhara na Kihausa), Kinilo-Sahara (yaani, Kijaluo) na lugha za Kibantu kama Kinyarwanda na Kiswahili. Pia tunabainisha kuwa mfumo wa uandishi ni mojawapo ya vipengele vya msingi vinavyoathiri uhamishaji wa maarifa katika PLM kuhusiana na lugha ambazo hazikufunzwa. Kwa mfano, mBERT inapata alama ya F1 ya 0.0 kwa Kiamhari kwa sababu haijakutana na hati hiyo wakati wa mafunzo ya awali. Kwa ujumla, tunapata XLM-R-large iliyoboreshwa (yenye vigezo 550M) kuwa bora kuliko XLM-R-base (yenye vigezo 270M) na mBERT (yenye vigezo 110) katika karibu lugha zote. Hata hivyo, mifano ya mBERT hufanya vizuri kidogo kwa Igbo, Luo, na Yorùbá licha ya kuwa na vigezo vichache.

p08-01.png

Jedwali 5: Ulinganisho wa modeli za NER, ukionyesha alama ya F1 kwenye seti za majaribio baada ya epoka 50 kwa wastani katika uendeshaji 5. Matokeo haya yanahusu lebo zote 4 katika seti ya data: PER, ORG, LOC, DATE. Herufi nzito zinaonyesha alama ya juu (zikiwa sawa ikiwa ziko ndani ya masafa ya SE). mBERT na XLM-R zimefundishwa kwa njia mbili (1) MeanE: wastani wa upachikaji wa matokeo kutoka kwenye tabaka 12 za LM hutumika kuanzisha BiLSTM + kiainishi cha mstari, na (2) FTune: LM iliyoboreshwa mwisho hadi mwisho pamoja na kiainishi cha mstari. Lang. BERT & Lang XLM-R (base) ni modeli zilizoboreshwa baada ya uboreshaji unaozoea lugha.

p08-02.png

Jedwali 6: Kuboresha mifano ya NER kwa kutumia Orodha za Majina. Matokeo ni kwa Lebo 3 tu: PER, ORG na LOC. Mifano iliyofundishwa kwa epoka 50. Matokeo ni wastani wa uendeshaji 5.

Tunaendelea kuchambua uwezo wa uhamishaji wa mBERT na XLM-R kwa kutoa upachikaji wa sentensi kutoka kwa LM ili kufunza modeli ya BiLSTM (MeanE-BiLSTM) badala ya kufanya uboreshaji modeli wao mwisho-hadi-mwisho. Jedwali la 5 linaonyesha kwamba lugha ambazo haziungwi mkono na mBERT au XLM-R kwa ujumla hufanya vibaya zaidi kuliko modeli ya CNN-BiLSTM-CRF (licha ya kuanzishwa kwa nasibu) isipokuwa kwa kin. Pia, upachikaji wa sentensi unaotolewa kutoka mBERT mara nyingi husababisha utendaji bora kuliko XLM-R kwa lugha ambazo zote mbili hazizitumii (kama vile ibo, kin, lug, luo, na wol).

Hatimaye, tunafundisha mifano ya NER kwa kutumia mifano ya BERT ya lugha ambayo imebadilishwa kwa kila moja ya lugha za Afrika kwa njia ya uboreshaji modeli maalum kwa lugha kwenye maandishi yasiyo na lebo. Katika visa vyote, uboreshaji modeli wa BERT ya lugha na XLM-R ya lugha hupata uboreshaji wa 1−7% katika alama ya F1 juu ya uboreshaji modeli wa mBERT-base na XLM-R-base mtawalia. Njia hii bado ina ufanisi kwa korasi ndogo za mafunzo ya awali kwa sharti la kuwa na ubora mzuri. Kwa mfano, korasi ya Wolof ya lugha moja, ambayo ina chini ya sentensi 50K (angalia Jedwali 10 katika Kiambatisho) bado inaboresha utendaji kwa zaidi ya 4% F1. Zaidi ya hayo, tunapata uboreshaji wa zaidi ya 60% katika utendaji wa BERT ya Kiamhara kwa sababu mBERT haitambui hati ya Kiamhara.

## 6.2 Tathmini ya Vipengele vya Kamusi ya Majina

Jedwali 6 linaonyesha utendaji wa modeli ya CNN-BiLSTM-CRF pamoja na nyongeza ya vipengele vya gazetteer kama ilivyoelezwa katika Sehemu ya 5.2.1.

p09-01.png

Jedwali 7: Matokeo ya Ujifunzaji Hamishi (yaani, alama ya F1). Lebo 3: PER, ORG na LOC. Seti za data za WikiAnn, eng-CoNLL, na zilizofafanuliwa zimefunzwa kwa epoka 50. Uboreshaji modeli unafanyika kwa epoka 10 tu. Matokeo yamewastishwa juu ya uendeshaji 5 na wastani wa jumla (avg) umehesabiwa juu ya lugha za ibo, kin, lug, luo, wol, na yor. Alama ya F1 ya juu kabisa kwa jumla iko kwa herufi nzito, na alama bora ya F1 katika mipangilio ya zero-shot imeonyeshwa kwa nyota (*).

p09-02.png

Jedwali 8: Wastani wa alama ya F1 kwa kila huluki yenye jina kwa ajili ya NER ya zero-shot kwa kutumia modeli ya XLM-R. Wastani huo unahesabiwa kwa lugha za ibo, kin, lug, luo, wol, na yor.

Kwa wastani, mfano unaotumia vipengele vya orodha za majina (gazetteer) hufanya vizuri kuliko msingi. Kwa ujumla, lugha zenye orodha za majina (gazetteer) kubwa zaidi, kama vile Kiswahili (entiti 16K katika orodha ya majina (gazetteer)) na Pijini ya Nigeria (ambayo tunatumia orodha ya majina (gazetteer) ya Kiingereza yenye entiti 2M), zina uboreshaji zaidi katika utendaji kuliko zile zenye viingizo vichache vya orodha ya majina (gazetteer), kama vile Kiamhara na Kiganda (entiti 2K na 500 za orodha ya majina (gazetteer) mtawalia). Hilo linaonyesha kwamba kuwa na orodha za majina (gazetteer) zenye ufunikaji wa juu ni muhimu ili modeli inufaike na vipengele vya orodha za majina (gazetteer).

## 6.3 Majaribio ya Ujifunzaji Hamishi

Jedwali 7 linaonyesha matokeo ya mbinu tofauti za ujifunzaji hamishi, ambazo tunazijadili moja moja katika sehemu zinazofuata. Tunatumia modeli ya XLM-R-base kwa majaribio yote katika sehemu ndogo hii kwa sababu tofauti ya utendaji ikiwa tutatumia XLM-R-large ni ndogo (<2%) kama inavyoonyeshwa kwenye Jedwali 5 na kwa sababu ni haraka zaidi kufunza.

## 6.3.1 Uhamishaji wa Vikoa Mtambuka

Tunatathmini uhamishaji wa kati ya nyanja kutoka Wikipedia hadi nyanja ya habari kwa lugha tano zinazopatikana katika seti ya data ya WikiAnn (Pan et al., 2017). Katika mpangilio wa zero-shot, alama ya F1 ya NER ni ya chini: chini ya alama 40 ya F1 kwa lugha zote, huku Kinyarwanda na Yorùbá zikiwa na chini ya alama 10 ya F1. Hii inaweza kutokana na idadi ya sentensi za mafunzo zilizopo katika WikiAnn: kuna sentensi 100 pekee katika seti za data za Kiamhariki, Kiigbo, Kinyarwanda na Kiyoruba. Ingawa korasi ya Kiswahili ina sentensi 1,000, alama ya F1 ya 35 inaonyesha kuwa uhamishaji hauna ufanisi mkubwa. Kwa ujumla, uhamishaji wa kikoa mtambuka ni tatizo lenye changamoto, na ni gumu zaidi wakati idadi ya mifano ya mafunzo kutoka kikoa chanzi ni ndogo. Uboreshaji modeli kwenye data ya NER ya habari ya kikoa kile kile hauboreshi juu ya msingi (XLM-R-base).

## 6.3.2 Uhamishaji kati ya Lugha

Katika mazingira ya zero-shot tulitathmini mifano ya NER iliyofundishwa kwenye seti ya data ya Kiingereza eng-CoNLL03, na kwenye korasi iliyofafanuliwa ya Kinigeria-Pidgin (pcm), Kiswahili (swa), na Hausa (hau). Tuliondoa entiti ya MISC katika korasi ya eng-CoNLL03 kwa sababu haipo katika seti zetu za data lengwa. Jedwali 7 linaonyesha matokeo ya utendaji wa uhamishaji (zero-shot). Tunaona kwamba karibu zaidi lugha za chanzo na lugha lengwa zinapokuwa karibu kijiografia, utendaji unakuwa bora zaidi. Mfano wa pcm (uliofundishwa kwa sentensi 2K pekee) unapata utendaji sawa wa uhamishaji kama mfano wa eng-CoNLL03 (uliofundishwa kwa sentensi 14K). swa inafanya vizuri zaidi kuliko pcm na eng-CoNLL03 kwa uboreshaji wa zaidi ya 14 F1 kwa wastani. Tumegundua kwamba, kwa wastani, kuhamisha kutoka Hausa kulitoa F1 bora, na kuboresha zaidi ya 16% na 1% ikilinganishwa na kutumia data za eng-CoNLL na swa mtawalia. Uchambuzi wa kila huluki katika Jedwali 8 unaonyesha kwamba maboresho makubwa zaidi yanapatikana kwa ORG. Data ya pcm ilikuwa na ufanisi zaidi katika uhamisho kwenda LOC na ORG, wakati swa na hau walifanya kazi vizuri zaidi wakati wa uhamisho kwenda PER. Kwa ujumla, uhamishaji wa zero-shot ni bora zaidi wakati wa kuhamisha kutoka Kihausa na Kiswahili.

p10-01.png

Jedwali 9: Alama ya F1 kwa aina mbili za entiti vigumu kutambulika: entiti zenye masafa sifuri ambazo hazionekani katika korasi ya mafunzo, na entiti ndefu za maneno manne au zaidi.

Uboreshaji modeli Tunatumia korasi ya lugha lengwa kuboresha modeli za NER zilizofundishwa awali kwenye eng-CoNLL, pcm, na swa. Kwa wastani, kuna uboreshaji mdogo tu ikilinganishwa na mfano msingi wa XLM-R. Hasa, tunaona uboreshaji mkubwa kwa Kihausa, Kiigbo, Kinyarwanda, Kipijini cha Nigeria, Kiwolofu, na Kiyoruba kwa kutumia ama swa au hau kama mfano wa chanzo wa NER.

## 6.4 Ushawishi wa Kikanda katika NER

Tunatathmini kama kuchanganya seti tofauti za data za mafunzo ya lugha kwa kila eneo huathiri utendaji kwa lugha binafsi. Jedwali la 7 linaonyesha kwamba lugha zote zinazozungumzwa Afrika Magharibi (ibo, wol, pcm, yor) isipokuwa hau zina utendaji bora kidogo (0.1–2.6 F1) tunapofunza kwa data zao za mafunzo zilizounganishwa. Hata hivyo, kwa lugha za Afrika Mashariki, alama ya F1 iliongezeka (0.8–2.3 F1) kwa lugha tatu pekee (kin, lug, luo). Mafunzo ya modeli ya NER kwa lugha zote tisa hupelekea utendaji bora kwa lugha zote isipokuwa Kiswahili. Kwa wastani katika lugha sita (ibo, kin, lug, luo, wol, yor), utendaji huongezeka kwa 1.6 F1.

## 6.5 Uchambuzi wa Makosa

Hatimaye, ili kuelewa vyema aina za huluki zilizotambuliwa kwa mafanikio na zile zilizokosekana, tulifanya uchanganuzi wa kina wa mbinu zetu za msingi mBERT na XLM-R kwa kutumia mbinu ya Fu et al. (2020), na matokeo yake yameonyeshwa katika Jedwali 9. Hasa, tuligundua kuwa katika lugha zote, entiti ambazo hazikuwepo katika data ya mafunzo (entiti zenye masafa sifuri), na entiti zinazoundwa na maneno zaidi ya matatu (entiti ndefu) zilikuwa ngumu hasa katika lugha zote; ikilinganishwa na alama ya F1 juu ya entiti zote, alama zilipungua kwa takriban pointi 5 wakati zikitathminiwa kwenye entiti zenye masafa sifuri, na kwa takriban pointi 20 wakati zikitathminiwa kwenye entiti ndefu. Kazi ya baadaye juu ya NER yenye rasilimali chache au ujifunzaji wa uwakilishi kati ya lugha inaweza kuboresha zaidi kesi hizi ngumu.

## 7 Hitimisho na Kazi za Baadaye

Tunashughulikia kazi ya NER kwa lugha za Afrika kwa kuwaleta pamoja wadau mbalimbali ili kuunda seti ya data ya NER yenye ubora wa juu kwa lugha kumi za Afrika. Tunatathmini mifano kadhaa ya kisasa ya NER na kuweka viwango vya msingi imara. Tumetoa mojawapo ya miundo yetu bora inayoweza kutambua huluki zenye majina katika lugha kumi za Afrika kwenye HuggingFace Model Hub. Pia tunachunguza uhamisho kati ya vikoa kwa kufanya majaribio katika lugha tano kwa kutumia seti ya data ya WikiAnn, pamoja na uhamisho kati ya lugha kwa ajili ya NER yenye rasilimali chache kwa kutumia seti ya data ya Kiingereza ya CoNLL-2003 na lugha nyingine zinazoungwa mkono na XLM-R. Katika siku zijazo, tunapanga kutumia upachikaji wa maneno uliofunzwa awali kama vile GloVe (Pennington et al., 2014) na fastText (Bojanowski et al., 2017) badala ya uanzishaji wa nasibu kwa CNN-BiLSTM-CRF, kuongeza idadi ya sentensi zilizofafanuliwa kwa kila lugha, na kupanua seti ya data hadi lugha zaidi za Afrika.

## Shukrani

Tungependa kuwashukuru Heng Ji na Ying Lin kwa kutoa zana ya ELISA NER iliyotumika kwa ufafanuzi. Pia tunamshukuru Mkuu wa Idara ya Mifumo ya Lugha Inayozungumzwa, Dietrich Klakow katika Chuo Kikuu cha Saarland kwa kutoa rasilimali za GPU za kufunza mifano. Tunamshukuru Adhi Kuncoro na wakaguzi wasiotajwa majina kwa maoni yao muhimu juu ya rasimu ya makala hii. David Adelani anakubali kuungwa mkono na mradi wa H2020 unaofadhiliwa na Umoja wa Ulaya, COMPRISE, chini ya makubaliano ya ruzuku Na. 3081705. Hatimaye, tunamshukuru Mohamed Ahmed kwa kusahihisha usomaji wa rasimu.

## Maelezo

1 https://git.io/masakhane-ner

2 Ingawa sentensi asili ni kutoka BBC Pidgin https://www.bbc.com/pidgin/tori-51702073

3 https://www.masakhane.io

4 https://cs.nyu.edu/~grishman/muc6.html

5 Tulijaribu pia OntoNotes 5.0 kwa kuunganisha FAC & ORG kama "ORG" na GPE & LOC kama "LOC" na nyingine kama "O" isipokuwa "PER", lakini ilitoa utendaji wa chini katika uhamishaji wa zero-shot (19.38 F1) huku CoNLL-2003 ikitoa 37.15 F1.

6 https://github.com/mayhewsw/multilingual-data-stats

7 https://huggingface.co/Davlan/xlm-roberta-large-masakhaner

8 https://opus.nlpl.eu/

9 http://data.statmt.org/cc-100/

10 https://huggingface.co/Davlan

## Marejeo

D. Adelani, Dana Ruiter, J. Alabi, Damilola Adebonojo, Adesina Ayeni, Mofetoluwa Adeyemi, Ayodele Awokoya, and C. España-Bonet. 2021. MENYO-20k: A Multi-domain English-Yorùbá Corpus for Machine Translation and Domain Adaptation. ArXiv, abs/2103.08647.

Željko Agić and Ivan Vulić. 2019. JW300: A wide-coverage parallel corpus for low-resource languages. In Proceedings of the 57th Annual Meeting of the Association for Computational Linguistics, pages 3204–3210, Florence, Italy. Association for Computational Linguistics.

Jesujoba Alabi, Kwabena Amponsah-Kaakyire, David Adelani, and Cristina España-Bonet. 2020. Massive vs. curated embeddings for low-resourced languages: the case of Yorùbá and Twi. In Proceedings of the 12th Language Resources and Evaluation Conference, pages 2754–2762, Marseille, France. European Language Resources Association.

Darina Benikova, Chris Biemann, and Marc Reznicek. 2014. NoSta-D named entity annotation for German: Guidelines and dataset. In Proceedings of the Ninth International Conference on Language Resources and Evaluation (LREC'14), pages 2524–2531, Reykjavik, Iceland. European Language Resources Association (ELRA).

Piotr Bojanowski, Edouard Grave, Armand Joulin, and Tomas Mikolov. 2017. Enriching word vectors with subword information. Transactions of the Association for Computational Linguistics, 5:135–146.

Andrew Caines. 2019. The geographic diversity of NLP conferences.

Jason P.C. Chiu and Eric Nichols. 2016. Named entity recognition with bidirectional LSTM-CNNs. Transactions of the Association for Computational Linguistics, 4:357–370.

Alexis Conneau, Kartikay Khandelwal, Naman Goyal, Vishrav Chaudhary, Guillaume Wenzek, Francisco Guzmán, Edouard Grave, Myle Ott, Luke Zettlemoyer, and Veselin Stoyanov. 2020. Unsupervised cross-lingual representation learning at scale. In Proceedings of the 58th Annual Meeting of the Association for Computational Linguistics, pages 8440–8451, Online. Association for Computational Linguistics.

Guy De Pauw, Peter W Wagacha, and Dorothy Atieno Abade. 2007. Unsupervised induction of Dholuo word classes using maximum entropy learning. Proceedings of the First International Computer Science and ICT Conference, page 8.

Jacob Devlin, Ming-Wei Chang, Kenton Lee, and Kristina Toutanova. 2019. BERT: Pre-training of deep bidirectional transformers for language understanding. In Proceedings of the 2019 Conference of the North American Chapter of the Association for Computational Linguistics: Human Language Technologies, Volume 1 (Long and Short Papers), Minneapolis, Minnesota. Association for Computational Linguistics.

David M. Eberhard, Gary F. Simons, and Charles D. Fennig (eds.). 2020. Ethnologue: Languages of the world. twenty-third edition.

Roald Eiselen. 2016. Government domain named entity recognition for South African languages. In Proceedings of the Tenth International Conference on Language Resources and Evaluation (LREC'16), pages 3344–3348, Portorož, Slovenia. European Language Resources Association (ELRA).

Ahmed El-Kishky, Vishrav Chaudhary, Francisco Guzmán, and Philipp Koehn. 2020. CCAligned: A massive collection of cross-lingual web-document pairs. In Proceedings of the 2020 Conference on Empirical Methods in Natural Language Processing (EMNLP 2020), pages 5960–5969, Online. Association for Computational Linguistics.

Nolue Emenanjo. 1978. Elements of Modern Igbo Grammar - a descriptive approach. Oxford University Press, Ibadan, Nigeria.

Ignatius Ezeani, Paul Rayson, I. Onyenwe, C. Uchechukwu, and M. Hepple. 2020. Igboenglish machine translation: An evaluation benchmark. ArXiv, abs/2004.00648.

Joseph L Fleiss. 1971. Measuring nominal scale agreement among many raters. Psychological bulletin, 76(5):378.

∀, Wilhelmina Nekoto, Vukosi Marivate, Tshinondiwa Matsila, Timi Fasubaa, Taiwo Fagbohungbe, Solomon Oluwole Akinola, Shamsuddeen Muhammad, Salomon Kabongo Kabenamualu, Salomey Osei, Freshia Sackey, Rubungo Andre Niyongabo, Ricky Macharm, Perez Ogayo, Orevaoghene Ahia, Musie Meressa Berhe, Mofetoluwa Adeyemi, Masabata Mokgesi-Selinga, Lawrence Okegbemi, Laura Martinus, Kolawole Tajudeen, Kevin Degila, Kelechi Ogueji, Kathleen Siminyu, Julia Kreutzer, Jason Webster, Jamiil Toure Ali, Jade Abbott, Iroro Orife, Ignatius Ezeani, Idris Abdulkadir Dangana, Herman Kamper, Hady Elsahar, Goodness Duru, Ghollah Kioko, Murhabazi Espoir, Elan van Biljon, Daniel Whitenack, Christopher Onyefuluchi, Chris Chinenye Emezue, Bonaventure F. P. Dossou, Blessing Sibanda, Blessing Bassey, Ayodele Olabiyi, Arshath Ramkilowan, Alp Öktem, Adewale Akinfaderin, and Abdallah Bashir. 2020. Participatory research for low-resourced machine translation: A case study in African languages. In Findings of the Association for Computational Linguistics: EMNLP 2020, Online.

Jinlan Fu, Pengfei Liu, and Graham Neubig. 2020. Interpretable multi-dataset evaluation for named entity recognition. In Proceedings of the 2020 Conference on Empirical Methods in Natural Language Processing (EMNLP), pages 6058–6069, Online. Association for Computational Linguistics.

Rwanda Government. 2014. Official gazette number 41 bis of 13/10/2014.

Suchin Gururangan, Ana Marasović, Swabha Swayamdipta, Kyle Lo, Iz Beltagy, Doug Downey, and Noah A. Smith. 2020. Don't stop pretraining: Adapt language models to domains and tasks. In Proceedings of the 58th Annual Meeting of the Association for Computational Linguistics, pages 8342–8360, Online. Association for Computational Linguistics.

Michael A. Hedderich, David Adelani, Dawei Zhu, Jesujoba Alabi, Udia Markus, and Dietrich Klakow. 2020. Transfer learning and distant supervision for multilingual transformer models: A study on African languages. In Proceedings of the 2020 Conference on Empirical Methods in Natural Language Processing (EMNLP), pages 2580–2591, Online. Association for Computational Linguistics.

Jeremy Howard and Sebastian Ruder. 2018. Universal Language Model Fine-tuning for Text Classification. In Proceedings of ACL 2018.

Junjie Hu, Sebastian Ruder, Aditya Siddhant, Graham Neubig, Orhan Firat, and Melvin Johnson. 2020. XTREME: A Massively Multilingual Multi-task Benchmark for Evaluating Cross-lingual Generalization. In Proceedings of ICML 2020.

Zhiheng Huang, W. Xu, and Kailiang Yu. 2015. Bidirectional LSTM-CRF Models for Sequence Tagging. ArXiv, abs/1508.01991.

John D. Lafferty, Andrew McCallum, and Fernando C. N. Pereira. 2001. Conditional random fields: Probabilistic models for segmenting and labeling sequence data. In Proceedings of the Eighteenth International Conference on Machine Learning, ICML '01, pages 282–289, San Francisco, CA, USA. Morgan Kaufmann Publishers Inc.

Guillaume Lample, Miguel Ballesteros, Sandeep Subramanian, Kazuya Kawakami, and Chris Dyer. 2016. Neural Architectures for Named Entity Recognition. In Proceedings of NAACL-HLT 2016.

Anne Lauscher, Vinit Ravishankar, Ivan Vulić, and Goran Glavaš. 2020. From zero to hero: On the limitations of zero-shot language transfer with multilingual Transformers. In Proceedings of the 2020 Conference on Empirical Methods in Natural Language Processing (EMNLP), pages 4483–4499, Online. Association for Computational Linguistics.

Ying Lin, Cash Costello, Boliang Zhang, Di Lu, Heng Ji, James Mayfield, and Paul McNamee. 2018. Platforms for non-speakers annotating names in any language. In Proceedings of ACL 2018, System Demonstrations, pages 1–6, Melbourne, Australia. Association for Computational Linguistics.

Yinhan Liu, Myle Ott, Naman Goyal, Jingfei Du, Mandar Joshi, Danqi Chen, Omer Levy, Mike Lewis, Luke Zettlemoyer, and Veselin Stoyanov. 2019. Roberta: A robustly optimized bert pretraining approach.

Xuezhe Ma and Eduard Hovy. 2016. End-to-end sequence labeling via bi-directional LSTM-CNNs-CRF. In Proceedings of the 54th Annual Meeting of the Association for Computational Linguistics (Volume 1: Long Papers), pages 1064–1074, Berlin, Germany. Association for Computational Linguistics.

Laura Martinus and Jade Z Abbott. 2019. A focus on neural machine translation for African languages. arXiv preprint arXiv:1906.05685.

MBS. 2020. Téereb Injiil: La Bible Wolof - Ancien Testament. http://biblewolof.com/.

Tomas Mikolov, Ilya Sutskever, Kai Chen, Greg S Corrado, and Jeff Dean. 2013. Distributed representations of words and phrases and their compositionality. In Advances in Neural Information Processing Systems, volume 26, pages 3111–3119. Curran Associates, Inc.

Graham Neubig, Chris Dyer, Y. Goldberg, A. Matthews, Waleed Ammar, Antonios Anastasopoulos, Miguel Ballesteros, David Chiang, Daniel Clothiaux, Trevor Cohn, Kevin Duh, Manaal Faruqui, Cynthia Gan, Dan Garrette, Yangfeng Ji, Lingpeng Kong, Adhiguna Kuncoro, Manish Kumar, Chaitanya Malaviya, Paul Michel, Y. Oda, M. Richardson, Naomi Saphra, Swabha Swayamdipta, and Pengcheng Yin. 2017. Dynet: The dynamic neural network toolkit. ArXiv, abs/1701.03980.

Rubungo Andre Niyongabo, Qu Hong, Julia Kreutzer, and Li Huang. 2020. KINNEWS and KIRNEWS: Benchmarking cross-lingual text classification for Kinyarwanda and Kirundi. In Proceedings of the 28th International Conference on Computational Linguistics, pages 5507–5521, Barcelona, Spain (Online). International Committee on Computational Linguistics.

Eyo Offiong Mensah. 2012. Grammaticalization in Nigerian Pidgin. Íkala, revista de lenguaje y cultura, 17(2):167–179.

Anthony Ojarikre. 2013. Perspectives and problems of codifying nigerian pidgin english orthography. Perspectives, 3(12).

Ijite Blessing Onovbiona. 2012. Serial verb construction in Nigerian Pidgin.

Ikechukwu E. Onyenwe and Mark Hepple. 2016. Predicting morphologically-complex unknown words in igbo. In Text, Speech, and Dialogue, pages 206–214, Cham. Springer International Publishing.

Xiaoman Pan, Boliang Zhang, Jonathan May, Joel Nothman, Kevin Knight, and Heng Ji. 2017. Cross-lingual name tagging and linking for 282 languages. In Proceedings of the 55th Annual Meeting of the Association for Computational Linguistics (Volume 1: Long Papers), pages 1946–1958, Vancouver, Canada. Association for Computational Linguistics.

Jeffrey Pennington, Richard Socher, and Christopher Manning. 2014. GloVe: Global vectors for word representation. In Proceedings of the 2014 Conference on Empirical Methods in Natural Language Processing (EMNLP), pages 1532–1543, Doha, Qatar. Association for Computational Linguistics.

Jonas Pfeiffer, Ivan Vuli, Iryna Gurevych, and Sebastian Ruder. 2020a. MAD-X: An Adapterbased Framework for Multi-task Cross-lingual Transfer. In Proceedings of EMNLP 2020.

Jonas Pfeiffer, Ivan Vulić, Iryna Gurevych, and Sebastian Ruder. 2020b. Unks everywhere: Adapting multilingual language models to new scripts. arXiv preprint arXiv:2012.15562.

Lev Ratinov and Dan Roth. 2009. Design challenges and misconceptions in named entity recognition. In Proceedings of the Thirteenth Conference on Computational Natural Language Learning (CoNLL-2009), pages 147–155, Boulder, Colorado. Association for Computational Linguistics.

Nils Reimers and Iryna Gurevych. 2019. Sentencebert: Sentence embeddings using siamese bert-networks. In Proceedings of the 2019 Conference on Empirical Methods in Natural Language Processing. Association for Computational Linguistics.

Shruti Rijhwani, Shuyan Zhou, Graham Neubig, and Jaime Carbonell. 2020. Soft gazetteers for low-resource named entity recognition. In Proceedings of the 58th Annual Meeting of the Association for Computational Linguistics, pages 8118–8123, Online. Association for Computational Linguistics.

Erik F Sang and Fien De Meulder. 2003. Introduction to the conll-2003 shared task: Language-independent named entity recognition. In Proceedings of CoNLL 2003.

Rajeev Sangal, Dipti Misra Sharma, and Anil Kumar Singh. 2008. Proceedings of the IJCNLP-08 workshop on named entity recognition for south and south east Asian languages.

K. Shaalan. 2014. A survey of arabic named entity recognition and classification. Computational Linguistics, 40:469–510.

Stephanie Strassel and Jennifer Tracey. 2016. LORELEI language packs: Data, tools, and resources for technology development in low resource languages. In Proceedings of the Tenth International Conference on Language Resources and Evaluation (LREC'16), pages 3273–3280, Portorož, Slovenia. European Language Resources Association (ELRA).

Jörg Tiedemann. 2012. Parallel data, tools and interfaces in OPUS. In Proceedings of the Eighth International Conference on Language Resources and Evaluation (LREC'12), pages 2214–2218, Istanbul, Turkey. European Language Resources Association (ELRA).

Erik F. Tjong Kim Sang. 2002. Introduction to the CoNLL-2002 shared task: Language-independent named entity recognition. In COLING-02: The 6th Conference on Natural Language Learning 2002 (CoNLL-2002).

Erik F. Tjong Kim Sang and Fien De Meulder. 2003. Introduction to the CoNLL-2003 shared task: Language-independent named entity recognition. In Proceedings of the Seventh Conference on Natural Language Learning at HLT-NAACL 2003, pages 142–147.

Thomas Wolf, Lysandre Debut, Victor Sanh, Julien Chaumond, Clement Delangue, Anthony Moi, Pierric Cistac, Tim Rault, R'emi Louf, Morgan Funtowicz, and Jamie Brew. 2019. Huggingface's transformers: State-of-the-art natural language processing. ArXiv, abs/1910.03771.

Vikas Yadav and Steven Bethard. 2018. A survey on recent advances in named entity recognition from deep learning models. In Proceedings of the 27th International Conference on Computational Linguistics, pages 2145–2158, Santa Fe, New Mexico, USA. Association for Computational Linguistics.

Ikuya Yamada, Akari Asai, Hiroyuki Shindo, Hideaki Takeda, and Yuji Matsumoto. 2020. LUKE: Deep contextualized entity representations with entity-aware self-attention. In Proceedings of the 2020 Conference on Empirical Methods in Natural Language Processing (EMNLP), pages 6442–6454, Online. Association for Computational Linguistics.

p15-01.png

Jedwali 10: Korasi za Lugha Moja, vyanzo vyake, ukubwa, na idadi ya sentensi

## A Kiambatisho

## A.1 Makubaliano ya Wafafanuzi

Ili kutoa mwanga zaidi kuhusu visa vichache ambapo wafafanuzi hawakukubaliana, tunatoa matriki za mkanganyiko wa kiwango cha huluki katika lugha zote kumi katika Jedwali 11. Kutokubaliana kwa kawaida zaidi ni kati ya mashirika na maeneo.

p15-02.png

Jedwali 11: Matriki ya mkanganyiko katika kiwango cha huluki kati ya wafafanuzi, iliyokokotolewa kwa lugha zote kumi.

## A.2 Parameta Juu za Mfano kwa Uzalishaji Upya

Kwa uboreshaji modeli wa mBERT na XLM-R, tulitumia modeli za msingi na kubwa zenye urefu wa juu wa mfuatano wa 164 kwa mBERT na 200 kwa XLM-R, ukubwa wa kundi wa 32, kiwango cha ujifunzaji cha 5e-5, na idadi ya epoka 50. Kwa modeli ya MeanE-BiLSTM, parameta juu ni sawa na za uboreshaji modeli wa LM isipokuwa kiwango cha ujifunzaji ambacho tuliweka kuwa 5e-4, parameta juu za BiLSTM ni: kipimo cha ingizo ni 768 (kwa kuwa saizi ya upachikaji kutoka mBERT na XLM-R ni 768) katika kila mwelekeo wa LSTM, safu moja iliyofichwa, saizi ya safu iliyofichwa ya 64, na uwezekano wa dropout wa 0.3 kabla ya safu ya mwisho ya mstari. Majaribio yote yalifanywa kwenye GPU moja (Nvidia V100).

## A.3 Korasi za Lugha Moja kwa Uboreshaji Modeli Unaobadilika kwa Lugha

Jedwali la 10 linaonyesha korasi ya lugha moja tuliyotumia kwa uboreshaji modeli unaozingatia lugha. Tunatoa maelezo ya chanzo cha data, na ukubwa wake. Kwa lugha nyingi, tunatumia JW300 na CC-100 9. Katika baadhi ya matukio CC-Aligned (El-Kishky et al., 2020) ilitumika, katika tukio kama hilo, tuliondoa sentensi zilizorudiwa kutoka CC-100. Kwa uboreshaji modeli wa lugha, tunatumia msimbo wa HuggingFace (Wolf et al., 2019) kwa kiwango cha kujifunza cha 5e-5. Hata hivyo, kwa BERT ya Kiamhara, tunatumia kiwango kidogo cha kujifunza cha 5e-6 kwa sababu msamiati wa BERT ya lugha nyingi ulibadilishwa na msamiati wa Kiamhara, ili tuweze kuzoeza polepole LM ya mBERT kuelewa maandishi ya Kiamhara. Miundo yote ya lugha ya BERT ilifunzwa awali kwa epoka 3 ("ibo", "kin","lug","luo", "pcm","swa","yor") au epoka 10 ("amh", "hau","wol") kutegemea muunganiko wao. Mifumo hii inapatikana kwenye HuggingFace Model Hub.
