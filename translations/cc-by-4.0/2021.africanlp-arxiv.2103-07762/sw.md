> Machine translation (sw) of "OkwuGbé: End-to-End Speech Recognition for Fon and Igbo" by Bonaventure F. P. Dossou, Chris C. Emezue, https://arxiv.org/abs/2103.07762, licensed Creative Commons Attribution 4.0 International (https://creativecommons.org/licenses/by/4.0/). Translation by Ernst van Gassen (Arktos AI Lab), made with open models (fix-deepseek-v4-pro, fix-qwen3.5-397b, glossary, madlad-7b, opus-mt, qwen3.6-27b); checked against the original by automated review, and sentences with errors were replaced by another open-model translation; not reviewed by a human; changes were made.

## OkwuGbé: Utambuzi wa Usemi wa Mwanzo-hadi-Mwisho kwa Fon na Igbo

Bonaventure F. P. Dossou, Chris C. Emezue

**Taasisi**  
Bonaventure F. P. Dossou∗  
Jacobs University Bremen  
  
Chris C. Emezue∗  
Technical University of Munich  


## Muhtasari

Lugha ni ya asili na lazima kwa mawasiliano ya binadamu. Iwe imeonyeshwa katika njia iliyoandikwa au kusemwa, hiyo huhakikisha uelewevu kati ya watu wa maeneo yaleyale na yaliyo tofauti. Pamoja na kuongezeka kwa ufahamu na juhudi za kujumuisha lugha zenye rasilimali chache zaidi katika utafiti wa NLP, lugha za Kiafrika hivi karibuni zimekuwa mada kuu ya utafiti katika tafsiri ya mashine, na maeneo mengine ya NLP yanayotegemea maandishi. Hata hivyo, bado kuna utafiti mdogo sana unaolinganishwa katika utambuzi wa usemi kwa lugha za Afrika. Kwa kuvutia, baadhi ya sifa za kipekee za lugha za Afrika zinazoathiri NLP, kama vile ugumu wao wa alama za kidiakritiki na toni, zina chimbuko lao kuu katika usemi wao, ikipendekeza kwamba tafsiri makini ya usemi inaweza kutoa ufahamu zaidi juu ya jinsi ya kukabiliana na changamano za kiisimu za lugha za Afrika kwa NLP inayotegemea maandishi. OkwuGbé ni hatua ya kujenga mifumo ya utambuzi wa usemi kwa ajili ya lugha za Afrika zenye rasilimali chache. Kwa kutumia Fon na Igbo kama mfano wetu, tunafanya uchambuzi kamili wa lugha wa kila lugha na kuelezea uundaji wa mifumo ya utambuzi wa sauti kutoka mwanzo hadi mwisho, inayotegemea mtandao wa neva wa kina kwa lugha zote mbili. Tunawasilisha mfano wa ASR wa kisasa zaidi kwa lugha ya Fon, pamoja na matokeo ya mfano wa ASR wa kipimo cha kulinganisha kwa lugha ya Igbo. Uchambuzi wetu wa lugha (kwa Fon na Igbo) hutoa ufahamu wa thamani na mwongozo katika uundaji wa mifano ya utambuzi wa usemi kwa lugha zingine za Afrika zenye rasilimali chache, pamoja na kuongoza utafiti wa baadaye wa NLP kwa Fon na Igbo. Msimbo chanzo wa mifano ya Fon na Igbo umefanywa upatikanaji wazi kwa umma.

## 1 Utangulizi

p01-patch01.png

OkwuGbé, muungano wa maneno mawili kutoka Igbo (Okwu) na Fon (Gbé) humaanisha usemi wa lugha, na humaanisha kusoma, na kuunganisha utambuzi wa usemi wa kiotomatiki kwa Lugha kadhaa za Afrika katika jitihada ya kuziunganisha. Lugha za Afrika katika muongo uliopita zimepokea utafiti mdogo sana au hakuna kabisa katika usindikaji wa lugha asilia (NLP) (Joshi et al., 2020a; Andrew Caines, 2019), na hivyo kuchochea juhudi za hivi karibuni za kuboresha hali ya lugha za Afrika katika NLP (∀ et al., 2020b; Abbott na Martinus, 2018; Siminyu et al., 2020; ∀ et al., 2020a). Hata hivyo, kuna kazi chache zinazofanywa juu ya matamshi ya lugha hizi za Kiafrika, kwa sababu msisitizo zaidi unawekwa kwenye maandishi yao. Kwa sababu ya asili ya kimsingi ya akustiki ya lugha za Afrika (hasa za toni, kidiakritiki, n.k.), uchambuzi makini wa usemi wa lugha za Afrika unaweza kutoa ufahamu bora kwa NLP inayotegemea maandishi inayohusisha lugha za Afrika, pamoja na kuongeza data ya maandishi inayohitajika kwa tafsiri ya mashine au uundaji wa modeli za lugha. Hii ndiyo iliyomchochea OkwuGbé na kuweka mkazo katika utambuzi wa usemi wa kiotomatiki.

Utambuzi wa kiotomatiki wa usemi (ASR, au usemi-kwa-maandishi) ni teknolojia ya lugha ambapo maneno yaliyosemwa hutambuliwa, kufasiriwa na kubadilishwa kuwa maandishi. ASR inabadili namna habari inavyopatikana, kuchakatwa, na kutumiwa. Katika miaka ya hivi karibuni, ASR imepata utendaji wa hali ya juu kwa lugha nyingi za Magharibi na Asia kama vile Kiingereza, Kifaransa, Kichina, Kijapani, n.k, kutokana na upatikanaji wa wingi mkubwa wa rasilimali za hotuba za ubora. Lugha za Afrika, kinyume chake, bado zinakosa matumizi ya ASR. Hii ni hasa kutokana na ukosefu au kutokuwepo kwa rasilimali za hotuba kwa lugha nyingi za Afrika (ALs). Katika makala hii, tunawasilisha mifumo ya ASR kwa lugha mbili zenye rasilimali chache: Fon na Igbo. Tunaonyesha kuwa kutumia mitandao ya neva ya kina kutoka mwanzo hadi mwisho (E2E DNN) pamoja na Uainishaji wa Muda wa Uunganishaji (CTC) (Graves et al., 2006a), kunatuwezesha kupata matokeo yenye matumaini bila kutumia mifano ya lugha (LMs), ambayo kwa kawaida huhitaji kiasi kikubwa cha data kwa mafunzo. Sisi pia twaonyesha kwamba kutumia utaratibu wa uangalifu (Bahdanau et al., 2016) huboresha utendaji wa vielelezo vya akustika.

Katika sehemu ya 2, tunatoa muhtasari wa lugha za Kifon na Kiigbo. Kisha tunajadili baadhi ya kazi zinazohusiana katika sehemu ya 3 na kuchunguza data na mbinu za kuchakata data tulizotumia katika utafiti huu katika sehemu ya 4. Katika sehemu ya 5, tunachunguza usanifu wa modeli zilizotumika kwa majaribio yetu na kuonyesha tathmini yetu katika sehemu ya 6.

## 2 Muhtasari wa Kifon na Kiigbo

Katika sehemu hii, tunatoa muhtasari mpana wa lugha zote mbili. Jedwali la 1 linalenga kufupisha uchambuzi wetu kwa msomaji.

## 2.1 Fon

Fon (pia inajulikana kama Fongbe) ni lugha asilia ya Jamhuri ya Benin, inayozungumzwa kwa wastani na zaidi ya watu milioni 2.2 nchini Benin, Nigeria, na Togo (Eberhard et al., 2020). Kifon ni cha familia ya lugha za Niger-Congo-Gbe, na ni lugha ya toni, yenye kutenga na iliyoachwa nyuma kulingana na (Joshi et al., 2020b), ikiwa na mpangilio msingi wa neno wa Kiima-Kitenzi-Yambwa (SVO). Kwa sasa kuna takriban lahaja 53 tofauti za lugha ya Fon zinazozungumzwa kote Benin (Lefebvre and Brousseau, 2002; Capo, 1991; Eberhard et al., 2020).

Alfabeti yake inategemea alfabeti ya Kilatini, ikiwa na nyongeza ya herufi: ɔ, ɗ, ɛ, na digrafu gb, hw, kp, ny, na xw. Kuna fonimu 10 za vokali katika Kifon: 6 zinasemekana kuwa funge [i, u, ĩ, ũ], na 4 zinasemekana kuwa wazi [ɛ, ɔ, a, ã]. Kuna konsonanti 22 (m, b, n, ɗ, p, t, d, c, j, k, g, kp, gb, f, v, s, z, x, h, xw, hw, w). Fon ina toni mbili za kifonemiki: juu na chini. Kiwango cha juu hutamkwa kama kupanda (chini–juu) baada ya konsonanti. Maneno msingi yenye silabi mbili yana uwezekano wote wanne: juu-juu, juu-chini, chini-juu, na chini-chini. Katika maneno marefu ya kifonolojia, kama vishazi vya vitenzi na nomino, toni ya juu huelekea kudumu hadi silabi ya mwisho. Ikiwa silabi hiyo ina toni ya chini ya kifonemiki, inakuwa toni shuka (juu–chini). Toni za chini hupotea kati ya toni za juu, lakini athari yake hubaki kama kushuka kwa toni. Toni zinazopanda (chini–juu) hurahisishwa kuwa juu baada ya juu (bila kusababisha kushuka kwa toni) na kuwa chini kabla ya juu (Lefebvre na Brousseau, 2002; Capo, 1991).

Fon hutumia kwa kina mfumo tajiri wa viashiria vya wakati au hali, hueleza vipengele vingi vya semantiki kwa vipashio vya kileksika, na miundo ya kifafanuzi inayotumiwa mara nyingi ina asili ya kiambatanishi zaidi (Capo, 1986). Majina ya Fon kwa ujumla hutanguliwa na kiambishi awali kinachojumuisha irabu (k.m. neno aɗú: 'jino'). Ubora wa sauti hii ni mdogo kwa vikundi vidogo vya sauti zisizo za pua (Capo, 1991; Duthie na Vlaardingerbroek, 1981).

Urudiaji ni mchakato wa kimofolojia ambapo mzizi au shina la neno, au sehemu yake, hurudiwa. Fon, kama lugha nyingine za Gbe, hutumia sana urudiaji katika uundaji wa maneno mapya, hasa katika kutoa nomino, vivumishi, na vielezi kutoka kwa vitenzi. Kwa mfano, kitenzi lã, ambacho kinamaanisha kukata (katika Kifon na Kiewe), kinabadilishwa kuwa nomino kwa kurudiarudia, na kutoa lãlã : tendo la kukata. Urudiaji mara tatu hutumika kuzidisha maana ya vivumishi na vielezi (Capo, 1991; Duthie na Vlaardingerbroek, 1981).

## 2.2 Kiigbo

Igbo ni lugha ya asili ya watu wa Igbo, kabila linalopatikana hasa katika sehemu ya kusini-mashariki mwa Nigeria, kama vile majimbo ya Abia, Anambra, Ebonyi, Enugu, na Imo, na pia kaskazini-mashariki mwa jimbo la Delta na kusini-mashariki mwa jimbo la Rivers. Nje ya Nigeria, inazungumzwa kidogo nchini Kamerun na Guinea ya Ikweta. Igbo ni ya kundi la Benue-Kongo la familia ya lugha za Kiniger-Kongo na inazungumzwa na zaidi ya watu milioni 27 (Eberhard et al., 2020). Kuna takriban lahaja 30 za Kiigbo, ambazo baadhi yake hazielewekani kati yao. Ili kuonyesha utata wa Kiigbo, tunanukuu (Nwaozuzu, 2008): "...karibu kila jamii inayoishi umbali mdogo kama kilometa tatu kutoka kwa nyingine ina sifa zake chache za kipekee za kiisimu. Ikiwa sifa hizi ndogo za kipekee zitatengwa na kuchukuliwa kuwa zinaweza kuashiria utegemezi wa kiisimu kwa kila moja ya jamii hizi, basi tutakuwa tukijigamba kuwa na si chini ya lugha elfu moja katika kile tunachokijua sasa kama lugha ya Kiigbo."

Idadi hii kubwa ya lahaja na tabia za pekee zilichochea maendeleo ya lugha ya Igbo iliyoandikwa na kuzungumzwa mwaka wa 1962, iliyoitwa Standard Igbo (Ohiri-Aniche, 2007) (ambayo tutarejelea wakati tunaposema "Igbo"). Hata hivyo, tafiti zimeonyesha kwamba kuna sauti nyingi (hasa konsonanti) zinazopatikana katika baadhi ya lahaja nyingine za Igbo ambazo hazipo katika tahajia ya Kiigbo Sanifu. Kwa mfano, Achebe et al. (2011) waligundua takriban sauti 50 za kipekee za kuzungumza katika Kigbo. Kimorfolojia, Kigbo ni lugha ya kuunganisha, yenye muundo wa maneno ya mchanganyiko: kwa mfano, ugbo (gari) + igwe (chuma) = ugboigwe (treni). Igbo pia hutumia urudiaji kama Fon. Igbo ina konsonanti 28 na vokali 8, jumla ya herufi 36 za alfabeti.

p03-01.png

Jedwali 1: Muhtasari wa uchambuzi wa Fon na Igbo

Mfumo wa sauti wa Kigbo unajumuisha fonimu nane za vokali na fonimu 28 za konsonanti (Ikekeonwu, 1999). Kuna aina nne tofauti za toni katika lugha ya Kigbo (Odinye na Udechukwu, 2016). Zinajumuisha: Toni ya juu (/), toni ya chini (\), hatua ya chini (-) (Rice, 1992), mteremko wa chini (-). Kuteleza chini kunaonekana tu katika sentensi za Kiigbo kwa sababu mtu anaweza kuinua au kupunguza sauti kabla sentensi haijakamilika. Tone ni sehemu muhimu ya neno katika lugha ya Kiigbo. Ni kiunganishi cha fonolojia na sarufi katika lugha ya Igbo kwa sababu hufanya kazi zote mbili za kileksika na kisarufi (Nkamigbo, 2012). Kiigbo kina aina tatu za silabi: konsonanti + vokali (aina ya silabi iliyo ya kawaida zaidi), vokali au nazali ya silabi.

Ubadilishaji wa msimbo wa lugha, tendo la "kubadilishana lugha mbili wakati wa usemi" (Poplack, 1979), ni jambo la kawaida sana miongoni mwa wasemaji wa lugha mbili za Kiigbo-Kiingereza, na kuifanya kuwa sifa ya kuvutia kwa utafiti wa utambuzi wa usemi. Kwa hivyo, tutagundua zaidi juu yake.

G.O na Mbagwu (2007); Obiamalu na Mbagwu (2010) walifanya utafiti mpana juu ya ubadilishaji wa msimbo wa lugha miongoni mwa wasemaji wa Kiigbo, ambapo waliuainisha katika aina tatu: kukopa, karibu kukopa na ubadilishaji halisi wa msimbo wa lugha (angalia Jedwali 2). Mkopo katika lugha ya Kiigbo hutokea wakati maneno kutoka Kiingereza huingizwa katika lugha ya Kiigbo wakati wa usemi na maneno hupitia mabadiliko ya fonolojia na mofolojia (mark -> maakigo, table -> tebulu). Hii ni kwa sababu kwa kawaida msemaji hawezi kupata haraka neno linalolingana la Kiigbo au neno kama hilo halipo. Hili linaonyeshwa na 1 na 2. Katika kukopa-nusu, visawe vya Kiigbo vya maneno ya Kiingereza vipo, lakini maneno ya Kiingereza hutumiwa mara nyingi zaidi na wanaozungumza lugha moja na wanaozungumza lugha mbili. Inaweza au inaweza isichanganywe na lugha ya Igbo, kama katika kukopa. Hili linaonyeshwa na 3 na 4. Hali ya tatu, inayoitwa ubadilishaji halisi wa msimbo wa lugha, hutokea wakati msemaji anachagua kwa makusudi kutumia neno la Kiingereza, hata ingawa kisawe cha Kiigbo kinajulikana na kutumika daima. Hii ni ya kawaida zaidi miongoni mwa wasemaji wa lugha mbili wa Kigbo-Kiingereza. 5 na 6 ni mifano nzuri.

p04-01.png

Jedwali 2: Aina na mifano ya ubadilishaji wa msimbo wa lugha. Imebadilishwa kutoka (G.O na Mbagwu, 2007)

## 3 Kazi Zinazohusiana

Katika sehemu hii, tutaangalia baadhi ya kazi zinazohusiana kulingana na rasilimali za data, miundo ya mfano na hali ya utafiti wa ASR kwa Fon na Igbo.

Kazi za awali kulingana na rasilimali za data: Xu et al. (2020) waligawanya kazi za awali kwenye ASR, kulingana na rasilimali za data, katika mazingira yenye rasilimali nyingi, yenye rasilimali chache na yasiyo na usimamizi, kama ilivyoonyeshwa kwenye Jedwali 3.

Katika mazingira yenye rasilimali nyingi, kiasi kikubwa cha data iliyopangwa ya hotuba na maandishi inapatikana kwa ajili ya mafunzo. Hii inafikia masaa mamia kwa wasemaji wengi. Zaidi ya hayo, kamusi ya matamshi pia inatumika wakati wa mafunzo ili kupata matokeo bora. Hizi ndizo lugha ambazo mifano ya ASR tayari imetumika katika tasnia. Kiingereza ni mfano mkuu wa mazingira haya. Katika mazingira ya chini ya rasilimali, kuna takriban dakika kumi na mbili tu za data ya ubora wa juu iliyounganishwa na msemaji mmoja, na masaa machache ya data ya ubora wa chini iliyounganishwa na wazungumzaji wengi. Ikilinganishwa na mazingira yenye rasilimali nyingi, rasilimali hizi za data zilikuwa na data chache zilizooanishwa.

Katika mazingira ya chini kabisa ya rasilimali, ambapo ndipo kazi yetu ipo, kuna kidogo au hakuna nyenzo za data za usemi zilizooanishwa, uwepo mdogo sana mtandaoni, na wakati mwingine hakuna kanuni ya leksimu ya matamshi iliyositawishwa au modeli ya lugha ya kuboresha modeli za ASR. Baadhi ya lugha hizi pia zina data chache zisizo na jozi za wasemaji wengi. Hii ndiyo hali ya lugha nyingi za Afrika.

Kazi zilizopita kulingana na muundo wa mfano: Wakati mbinu za jadi zinazotegemea fonetiki (Mifano ya Markov iliyofichwa) zimetoa matokeo ya kutosha katika siku za nyuma, tunalenga kutambua hotuba ya mwisho hadi mwisho na kujifunza kwa kina (Chorowski et al., 2014a,b; Hannun et al., 2014; Amodei et al., 2015; Chan et al., 2016; Chiu et al., 2018) kwa sababu zimeonyeshwa kuzalisha matokeo bora, na utegemezi mdogo wa vipengele vya mikono na kamusi za fonemi.

Chorowski et al. (2014b) walianzisha ASR endelevu ya mwanzo hadi mwisho kwa kutumia kisimbuzi cha mtandao wa neva wa kujirudia wa pande mbili (RNN) chenye kisimbuaji cha RNN ambacho hupatanisha mfuatano wa ingizo na mfuatano wa tokeo kwa kutumia utaratibu wa uangalifu. Mfano huo ulitimiza kiwango cha maneno chenye makosa (WER) cha asilimia 18.57 kwenye data ya TIMIT. Hannun et al. (2014); Amodei et al. (2015) waliwasilisha mfumo wa ASR wa hali ya sasa kwa kutumia DNNs za E2E. Walitangaza mfumo usiotumia sehemu yoyote ya lugha iliyobuniwa kwa mikono, wala hata dhana ya "fonimu". Matokeo yao yalifikiwa, kama waandishi walivyoeleza katika makala yao ya awali, kupitia mfumo wa mafunzo wa RNN ulioboreshwa vizuri unaotumia GPU nyingi, pamoja na seti ya mbinu mpya za usanisi wa data na mifano ya lugha.

Kufuatia vipengele vyenye matumaini ambavyo E2E DNNs hutoa, Mamyrbayev et al. (2020) walionyesha katika tafiti zao za hivi karibuni kwamba, kuzitumia pamoja na CTC hufanya kazi bila haja ya kujumuisha moja kwa moja mifano ya lugha.

Hali ya rasilimali za ASR kwa lugha za Afrika: Data huria kwa ASR ni moja ya nguvu zinazoendeleza utafiti katika uwanja wowote wa ujifunzaji wa kina, ikiwa ni pamoja na ASR, kwa sababu inasaidia majaribio, mafunzo na maendeleo ya mifano bora. Jukwaa la Open Speech and Language Resources (OpenSLR) ni jukwaa lenye rasilimali za usemi na lugha za chanzo huria, kama vile korasi za mafunzo kwa ajili ya utambuzi wa usemi kwa matumizi ya umma. Sasa ina lugha nyingi (zote zenye rasilimali nyingi na chache). Hata hivyo, tuligundua kuwa kati ya lugha 2000 za Afrika, ni Kiyoruba pekee (Gutkin et al., 2020), Nigerian Pidjin na lugha nne za Afrika Kusini (Kiafrikana, Kisotho, Setswana, isiXhosa) (van Niekerk et al., 2017) zilizopo, kufikia kipindi cha uandishi wa makala haya. Zaidi ya hayo, zina sampuli chache sana (makumi, mamia machache ya saa za sauti), ikilinganishwa na wenzao wenye rasilimali nyingi (maelfu, mamilioni ya saa za sauti). Upungufu huu wa rasilimali za wazi kwa ajili ya maendeleo ya ASR kwa lugha za Afrika zenye rasilimali chache ni moja ya sababu kuu zinazoathiri hali ya chini ya utafiti wa ASR katika lugha za Afrika. Ingawa huenda kukawa na nyenzo zisizopatikana wazi kwa baadhi ya lugha hizi za Kiafrika, hizo huja zikiwa na ada kubwa za leseni, miongoni mwa mambo mengine yanayozuia.

p05-01.png

Jedwali 3: Vyanzo vya data vya kujenga miundo ya ASR na kazi husika zinazolingana katika mipangilio tofauti. Imerekebishwa kutoka (Xu et al., 2020)

Hali ya utafiti wa ASR kwa Fon na Igbo: Fon, tofauti na Igbo, ina uwepo mdogo au hakuna uwepo wa kidigitali. Kukiwa na wasemaji wachache sana, na karibu kusiwe na kuwapo kwenye Intaneti, kwa kueleweka kumekuwa na uchanganuzi wa toni au utafiti wa ASR mchache sana kwa ajili ya lugha hii. Wale wachache waliozoeleka ni hasa na watafiti ambao ni wasemaji asilia wa lugha hiyo.

Kwa kadiri tujuavyo, kumekuwa na jitihada zenye kutokeza tu kutoka kwa Laleye (2016); Laleye et al. (2016) kujenga ASR kwa Fon, ikiwa na kiwango cha makosa ya maneno (WER) cha asilimia 14.83. Matokeo haya yalifikiwa, kwa kujenga LM mbili na pia tu baada ya kusawazisha na kuondoa alama za kidiakritiki; ambapo umuhimu wake muhimu kwa ASR yenye ufanisi na tafsiri ya mashine ya neva (NMT) umethibitishwa na Orife (2018); Dossou na Emezue (2020). Hili litajadiliwa baadaye katika sehemu ya 4.3.2. Modeli bora yenye alama za kidiakritiki ilipata (WER) ya 44.04%.

Igbo, kwa upande mwingine, imekuwa na utafiti mwingi wa uchambuzi wa toni na mazungumzo katika muongo uliopita, lakini hakuna utafiti wa umma juu ya ASR ya DNN ya E2E, kwa maarifa yetu bora. Tunaamini kuwa hii ni kwa kiasi kikubwa kwa sababu 1) kazi nyingi za zamani kuhusu Kiigbo zililenga uchambuzi wa toni pekee (Odinye na Udechukwu, 2016; Nkamigbo, 2012), na 2) kuna ukosefu wa data ya sauti ya programu huria ili kuhamasisha utafiti zaidi wa kuchunguza ASR kwa mbinu za ujifunzaji wa kina, ambazo zinajulikana kuwa zinahitaji data nyingi.

## 4 Korasi za Usemi-kwa-Maandishi na Uchakataji wa Awali wa Data

## 4.1 Korasi ya Usemi-hadi-Maandishi ya Fon

Tulipata seti yetu ya data ya hotuba ya Fon kutoka kwenye korasi iliyopo ya hotuba ya Fon ambayo iliundwa kutokana na kazi ngumu ya kurekodi maandishi yaliyotamkwa na wazungumzaji asilia (ikiwemo wanawake 8 na wanaume 20) wa Fongbe katika mazingira yasiyo na kelele. Rekodi hizo zimechukuliwa sampuli kwa masafa ya 16Khz. Wazungumzaji asilia 28 wameongea takriban vishazi 1500 (kikoa cha mazungumzo ya kila siku). Kumbukumbu hizi zilifanyika kwa LigAikuma Android maombi. Kiwango cha chini cha urefu wa sampuli ya hotuba ni sekunde 2 na kiwango cha juu ni sekunde 5, kutupatia wastani wa sekunde 4 urefu wa maudhui. Kwa jumla, kuna takriban masaa 10 ya data ya mazungumzo ambayo yamekusanywa.

Seti nzima ya data imegawanywa kuwa seti za data za mafunzo, uthibitisho na majaribio. Seti ya mafunzo ina masaa 8 ya usemi (sampuli za usemi 8235), seti ya data ya uthibitishaji ina sampuli za usemi 1500 na hatimaye seti ya data ya majaribio ina sampuli za usemi 669. Korasi ya maandishi iliyoundwa na sentensi 1500 zilizotumika kujenga seti ya data ya usemi ilichukuliwa kutoka BéninLangues.

## 4.2 Korasi ya Usemi-hadi-Maandishi ya Igbo

Ilikuwa vigumu sana kupata seti ya data ya sampuli za sauti za Kiigbo na nakala zao. Tuligundua kuwa kuna pengo kubwa: ingawa uchunguzi mwingi umefanywa juu ya fonolojia ya Kigbo, hakukuwa na juhudi (zilizopo kwa umma) zozote za kukusanya seti ya data ya kutafsiri sauti kuwa maandishi yake.

Takwimu zilizokusanywa kwa ajili ya majaribio yetu ya lugha ya Igbo zilipatikana kupitia leseni kutoka kwa Linguistic Data Consortium (LDC2019S16: IARPA Babel Igbo Language Pack) (Nikki et al., 2019). Ina takriban masaa 207 ya usemi wa simu ya Igbo ya mazungumzo ya kawaida na yaliyoandikwa awali yaliyokusanywa mwaka 2014 na 2015 pamoja na nakala zinazolingana. Seti ya data (itakayoitwa IgboDataset) imeundwa na mazungumzo ya simu yanayowakilisha lahaja za Owerri, Onitsha, na Ngwa zinazozungumzwa nchini Nigeria, zilizopimwa kwa 8kHz, na chache zilizopimwa kwa 48kHz. Usambazaji wa jinsia kati ya wasemaji ni takriban sawa; umri wa wasemaji unaanzia miaka 16 hadi 67. Simu zilizopigwa zilifanywa kwa kutumia simu tofauti (k.m., ya mkononi, ya mezani) kutoka mazingira mbalimbali ikiwemo barabarani, nyumbani au ofisini, mahali pa umma, na ndani ya gari. Alama za kidiakritiki ziliondolewa awali kutoka kwenye nakala za mazungumzo.

Tofauti na seti ya data ya Fon, ambayo ilikuwa ya kisasa na ilikuwa na sauti safi sana, IgboDataset ilikuwa na mifumo ya zamani ya mazungumzo, na ilikuwa na sampuli nyingi za sauti zenye kelele. Kwa hivyo, tulipaswa kutumia mbinu kadhaa za usafi (kama vile kuchuja kulingana na urefu wa maneno, kuongeza sampuli, kuchunguza vitengo tofauti vya mel-spectrograms na idadi ya bin za Fast Fourier Transform (FFT). FFT ni algoriti inayokokotoa ubadilishaji wa Fourier tenganishi (DFT, ulioelezwa katika sehemu ya 4.3.1) wa mfuatano. Mikakati yetu ya kusafisha ilitupa seti ya data iliyopunguzwa ya saa 2.5, ambayo tuliigawanya katika ukubwa wa seti za mafunzo, uthibitishaji na majaribio wa sampuli za sauti 4000, 100 na 100 mtawalia. Ili kujaribu umuhimu wa usafishaji wetu wa awali, tulifunza mfano kwenye seti kubwa ya data isiyo safi na toleo letu lililosafishwa (matokeo yanajadiliwa katika sehemu 6).

## 4.3 Usindikaji wa Awali wa Data

## 4.3.1 Usindikaji wa Awali wa Sauti

Ishara za usemi huundwa na amplitudi na masafa. Amplitudi zinatuambia tu kuhusu ukali wa rekodi ya sauti, hakuna habari muhimu. Ili kupata habari zaidi kutokana na sampuli zetu za usemi, tuliamua kuzibadilisha hadi kikoa cha masafa. Mbinu mbili zinazojulikana, zinazowezesha ubadilishaji wa data ya hotuba kutoka kikoa chake cha wakati hadi kikoa chake cha masafa, ni Ubadilishaji wa Fourier (FT) na Ubadilishaji wa Fourier wa Kidijitali (DFT) (Boashash, 2003; Bracewell, 2000).

FT ni dhana ya kihisabati inayobadilisha ishara endelevu kutoka kikoa cha wakati hadi kikoa cha masafa. FT hutenganisha ishara mfululizo katika vipengele vyake vya masafa, ikitoa masafa yaliyopo katika ishara, na ukubwa wao husika. DFT, sawa na FT, hubadilisha mlolongo, unaochukuliwa kama ishara ya kidijitali tofauti, katika vipengele vyake vya masafa.

Hata hivyo, kutumia tu FFT kunatoa tu thamani za masafa bila taarifa ya wakati. Ili kuhakikisha kwamba tunahifadhi taarifa za masafa, wakati na amplitudi kuhusu sampuli za usemi, katika masafa yanayofaa na ya kutosha, tuliamua kutumia mel-spectrogram.

Kipimo cha mel ni kipimo cha mtazamo cha viwango vya sauti kinachohukumiwa na wasikilizaji kuwa sawa katika umbali kutoka kwa kila mmoja (Stevens et al., 1937). Imeundwa hivi kwamba sauti zenye umbali sawa kutoka kwa mmoja na mwenzake kwenye kipimo cha mel, pia zinasikika kwa wanadamu kama zilivyo sawa kwa umbali kutoka kwa mmoja na mwenzake. Fomula maarufu kubadilisha f hertz (vipimo vya masafa) kuwa m mels ni fomula ya O'Shaughnessy iliyoelezwa katika kitabu cha O'Shaughnessy (O'Shaughnessy, 1987), ikifafanuliwa kama

p06-01.png

Spektrogramu ni picha, uwakilishi wa vipimo vitatu (3D) unaonyesha jinsi vipengele vya masafa ya nishati ya hotuba inavyobadilika kwa muda. Mhimili wa abscissa unawakilisha muda, mhimili wa ordinati unawakilisha masafa, na amplitudi zinaonyeshwa kwa giza la masafa maalum wakati fulani: amplitudi ndogo zinawakilishwa kwa rangi ya bluu hafifu, na amplitudi kubwa sana zinawakilishwa na nyekundu iliyokolea.

Kuna aina mbili za spektrogramu: spektrogramu za bendi pana na spektrogramu za bendi nyembamba.

Spectrogram za bendi pana zina azimio la juu la wakati, likiruhusu ugunduzi wa mabadiliko ya masafa katika vipindi vidogo vya muda. Hata hivyo, kwa kawaida hazisaidii kufanya tofauti nzuri za masafa, kwani kipindi cha wakati cha kila spektrumu ni kidogo.

Spektrogramu za bendi nyembamba zina azimio la juu la masafa, na muda mrefu zaidi kwa kila spektra kuliko spektrogramu za bendi pana: hii inaruhusu utambuzi wa tofauti ndogo sana katika masafa. Zaidi ya hayo, zinaonyesha muundo wa harmoniki binafsi, ambazo ni vipande vya masafa ya mtetemo ya hotuba, kama mistari ya mlalo.

Kwa hiyo, mel-spectrogram ni spectrogram yenye kiwango cha mel. Katika utafiti wetu, tuliamua kutumia mel-spectrogram za bendi nyembamba, kama sifa za ingizo kwa ajili ya mfano.

Tulitumia 512 kama urefu wa dirisha la FFT, 512 kama urefu wa hatua (idadi ya sampuli kati ya fremu zinazofuatana) na ukubwa wa dirisha la Hanning umewekwa kuwa sawa na urefu wa dirisha la FFT.

Katika usindikaji wa data ya sauti, tumetumia zana ya torchaudio kutoka PyTorch (Paszke et al., 2019). Tulitumia Spectrogram Augmentation (SpecAugment) (Park et al., 2019) kama aina ya ujalizaji data: tulikata vipande nasibu vya vipimo vya wakati na masafa vinavyofuatana. Mel-spectrogram zilizalishwa kutoka kila sampuli ya usemi kwa vigezo-hiper vilivyorekebishwa vizuri:

sample_rate: kiwango cha sampuli ya ishara ya sauti, kuweka 16000 hertz (16 kHz) kwa Fon na 8000 hertz (8 kHz) kwa Igbo.

n_mels: idadi ya banki za chujio za mel, iliyowekwa kuwa 128 kwa Fon na 64 kwa Igbo.

## 4.3.2 Uchakataji wa Awali wa Maandishi

Wanasayansi kama Orife (2018) na Dossou na Emezue (2020) wameonyesha katika utafiti wao kuwa kudumisha alama za sauti hupunguza utata wa istilahi na kutoa maelezo zaidi ya kimorfolojia kwa mifumo ya tafsiri ya mashine ya neva. Zaidi ya hayo, alama za sauti huhamisha toni ya matamshi na sauti inayozalishwa, ikisababisha uelewa bora wa sentensi na muktadha wao.

p07-01.png

Jedwali 4: Sentensi za Kifon kabla na baada ya usindikaji wa awali pamoja na tafsiri zake za Kiingereza

p07-02.png

Jedwali 5: Mifano ya mabadiliko ya sauti kwa Fon na Igbo

Diakritiki ni alama inayojumuishwa kwenye herufi au alama ya msingi. Zinaonekana juu au chini ya herufi, au katika nafasi nyingine kama vile ndani ya herufi au kati ya herufi mbili. Baadhi ya alama za diacritic, kama vile acute (´) na grave ('), mara nyingi huitwa alama za msisitizo. Katika Fon na Igbo, mfano mzuri wa umuhimu unaonekana kwenye Jedwali 5 (a) ambapo tunaonyesha kuwa kuondoa diakritiki kutoka kwenye neno kunaweza kusababisha utata na kusababisha mchanganyiko wa neno. Kwa hiyo, tulichakata data ya maandishi bila kuondoa diakritiki. Matokeo ya usindikaji wa awali wa data ya maandishi katika seti ya data ya Fon, yameonyeshwa katika Jedwali 4. Kwa Igbo, kwa bahati mbaya, IgboDataset ilikuwa imeondolewa diakritiki zake awali. Kwa hiyo, hatukuweza kusimba taarifa yoyote ya alama za kidiakritiki.

## 5 Miundo ya Mifano na Majaribio

## 5.1 Msingi wa Awali

Tunachukua muda kufafanua kwa ufupi kazi ya ASR kihisabati. Tuna seti ya mafunzo yenye sampuli n: χ = {(x(1), y(1) ), (x(2), y(2) ), ..., (x(n), y(n) )}. Kila tamko, x(i), lililochukuliwa kutoka seti ya mafunzo, ni mfululizo wa muda wa urefu T (i) ambapo kila kipande cha muda ni vekta ya vipengele vya sauti, (x(i) t, t = 0, ..., T (i) −1. Lengo la ASR ni kuzalisha nakala ŷ(i) kwa kila tamko x(i). Ili kufanikisha hili, tunatumia usanifu unaojumuisha mtandao mmoja au zaidi wa neva wa kujirudia (RNN), kwa kuwa ndio wenye vifaa bora zaidi kwa data za mfululizo wa muda.

p08-01.png

Picha 1: Muundo wa mfano bora kwa Fon na Igbo, pamoja na upanuzi wa kila sehemu ya bloki ya rCNN na bloki ya BiGRU.

Ili kuzalisha ŷ(i) kwa usemi fulani x(i), RNN inakadiria uwezekano wa kuchagua herufi kutoka kwenye seti ya herufi. Kuiweka kihisabati, katika kila hatua ya wakati ya pato t, RNN inafanya utabiri juu ya herufi, p(c<sub>t</sub>|x(i)), ambapo c<sub>t</sub> ni ama herufi ya alfabeti (ikijumuisha kidiakritiki zake) au alama tupu. Kwa Kifon kwa mfano, kutokana na ujumuishaji wetu wa alama za matamshi, tuna c<sub>t</sub> = {a, b, c, ..., z, à, á, ā, ă, è, é, ē, ĕ, ì, í, î, ï, ĭ, ó, ŏ, ò, ū, ŭ, ù, ú, ɔ, ɔ́, ɔ̀, ɔ̆, ɗ, ɛ, ɛ̀, ɛ́, ɛ̆, ɛ̃, nukta, apostrofi, koma, nafasi, tupu}. Apostrofi, nafasi-nyeupe, koma, na alama za kituo kamili zimeongezwa ili kuashiria mipaka ya maneno. Kwa lugha ya Igbo, c<sub>t</sub> = {a, b, ..., z, nukta, apostrofi, koma, tupu} ambayo ni sawa na seti ya herufi za lugha ya Kiingereza. Kikwazo hiki kilikuwa kwa sababu seti ya data ya hotuba kwa lugha ya Igbo tayari ilikuwa imeondolewa na alama za diacritics, kama ilivyoelezwa katika sehemu 4.2.

## 5.2 Usanifu wa Modeli

Kazi zinazohusiana zimeonyesha kwamba twaweza kuongeza uwezo wa modeli, ili kujifunza kwa njia yenye matokeo kutokana na seti kubwa za data za usemi, kwa kuongeza tabaka zilizofichwa zaidi badala ya kufanya kila tabaka liwe kubwa zaidi. Graves et al. (2013) walichunguza kuongeza idadi ya tabaka za kujirudia za pande mbili zinazofuatana, na Amodei et al. (2015) walipendekeza Deep Speech2, ambayo miongoni mwa mbinu kadhaa za uboreshaji, ilitumia kwa kiasi kikubwa usawazishaji wa kundi (Ioffe na Szegedy, 2015) kwa RNN za kina.

Aidha, Chorowski et al. (2014a) ilionyesha kwamba matumizi ya utaratibu wa umakini wa Badhanau (wa kijumlishi) (Bahdanau et al., 2016) yanaweza kupunguza kiwango cha makosa ya fonimu au maneno (WER) ya mfano wa ASR. Hii inawezekana kwa sababu utaratibu wa makini unalazimisha kisimbuaji kutengeneza upangaji wa monotoni na hivyo kuboresha utabiri.

Muundo wa mfumo wetu, ulioonyeshwa kwenye Mchoro 1, unapata msukumo kutoka kwa matokeo haya ya utafiti. Wakati mfano wetu katika msingi wake ni sawa na Deep Speech 2, uboreshaji wetu muhimu ni:

utafiti wa mchanganyiko wa Bidirectional Long Short Term Memory (BiLSTMs) na Bidirectional Gated Recurrent Units (BiGRUs) kwa ASR ya chini ya rasilimali.

ujumuishaji wa utaratibu wa makini wa Badhanau, ambao athari yake imeonyeshwa kwenye Fon.

Mfano wetu una moduli mbili kuu za mtandao wa neva: N-blocks za Mitandao ya Neva ya Kukunjana ya Mabaki (rCNNs) (He et al., 2015, 2016) na M-blocks kila moja ikiwa na BiLSTM na BiGRU. Kila kundi la rCNN linatengenezwa na tabaka mbili za CNN, tabaka mbili za kupunguza (dropout) na tabaka mbili za urekebishaji (Ba et al., 2016) kwa ingizo za CNN. Tulitumia nguvu ya mitandao ya neva ya kukunjana (CNNs) kutoa vipengele dhahania kwa kubadilisha hotuba kuwa spectrograms. RNN huchakata sifa dhahania zinazozalishwa na rCNN, hatua kwa hatua, zikifanya utabiri kwa kila fremu huku zikitumia muktadha kutoka kwa fremu za awali. Tunatumia BiRNN's (Schuster na Paliwal, 1997) kwa sababu tunataka muktadha wa siyo tu fremu kabla ya kila hatua ya wakati, bali pia ile inayofuata. Hii inamsaidia mfumo kufanya utabiri bora zaidi.

Katika mazingira yetu, BiLSTM na BiGRU hutenda mtawalia kama bloku za kisimbaji na kisimbuaji. Kila bloku hutoa matokeo na hali zilizofichwa kwa mfululizo ambazo hupitishwa kwa bloku inayofuata. Hali ya mwisho iliyofichwa ya bloku ya mwisho ya BiGRU hutumika kuhesabu uzito wa makini na vekta ya muktadha, ambayo itachanganywa na pato la BiGRU, ili kutumika kama pato la mwisho. Kati na kuelekea kila pato la bloku, tabaka za dropout zimepangwa ili kuzuia ujifunzaji banifu (Srivastava et al., 2014).

Matokeo kutoka kwa mifano ni matriki ya uwezekano wa herufi ambazo zitatumwa kwenye kisimbuaji cha tamaa. Tulitekeleza kisimbuaji cha tamaa kilichopendekezwa na Graves et al. (2006b) ili kutoa herufi zenye uwezekano mkubwa zaidi ambazo mfumo unadhani zilisemwa. Kisimbuaji hiki rahisi, ingawa hakina habari za lugha, kimeonyeshwa kuzalisha nakala muhimu (Zenkel et al., 2017).

Mfano wetu umefunzwa kutabiri usambazaji wa uwezekano wa kila herufi ya alfabeti katika kila hatua ya muda kutoka kwa spektrogramu-mel ya bendi nyembamba tunayoulisha. Mifano ya jadi ya ASR inahitaji upatanishaji wa maandishi yaliyonakiliwa na hotuba kabla ya mafunzo, na mfano huo hufundishwa kutabiri lebo maalum kwa hatua maalum za muda. Hata hivyo, kwa kazi ya hasara ya CTC (Graves et al., 2006a), hatua iliyotajwa hapo awali inarukwa na modeli hujifunza moja kwa moja kupatanisha nakala yenyewe wakati wa mafunzo.

## 5.2.1 Kutumia utaratibu wa makini

Hebu tukumbuke hapa kwamba tuna vitengo 5 vya rCNN, vitengo 3 kila kimoja vya BiLSTM na BiGRU. Umakini wa Bahdanu umebadilishwa kidogo na kutekelezwa kama ilivyoelezwa katika Kielelezo 1, katika hatua zifuatazo:

pembejeo x kutoka kwenye vizuizi vilivyopangwa vya rCNN hulishwa kwa BiLSTM (kisimbuzi), na kimsingi husawazishwa kwa tabaka. Pato kisha hupitishwa kupitia utendaji wa uamilishaji wa GeLU, ambapo pato lake hupitishwa kwa tabaka za BiLSTM za bloki ya sasa. Ndani ya kisimbuzi cha sasa, kila moja ya tabaka za BiLSTM hutoa matokeo, hali iliyofichwa na hali ya seli. Pato la kisimbaji mwisho hupitishwa kwa tabaka ya dropout, na hutumika kama ingizo kwa bloki inayofuata ya kisimbaji. Pato la kisimbaji cha mwisho hutumika kama ingizo kwa bloki ya kwanza ya BiGRU (kisimbuaji).

Ingizo la kisimbuaji hupitia kwa mfululizo tabaka la urekebishaji na utendakazi wa kuamilisha wa GeLU. Matokeo kisha hupitishwa kwenye tabaka za BiGRU za kisimbuaji cha sasa, ambacho hutoa matokeo ya kisimbuaji na hali iliyofichwa. Katika NLP ya kawaida au hasa zaidi katika tafsiri ya mashine ya neva (NMT), hali iliyofichwa ni tensor ya 2-dimensional. Hata hivyo, hali hii si hivyo hapa, kwani sifa zetu za awali za pembejeo kutoka kwenye rundo la tabaka za rCNNs ni tensa zenye vipimo 4 za umbo `(batch, channel, feature, time)`, na pato kutoka kwenye rundo la encoders ni tensa yenye vipimo 3 ya umbo `(batch_size, number of features, hidden size)`.

Kwa kutumia hali iliyofichwa h, na maumbo ya pato la dekoda x, tabaka tatu mnene huundwa ipasavyo kwa kutumia msimbo-bandia ufuatao wa toleo la PyTorch:

p09-01.png

Katika mchakato wetu wa kurekebisha, katika jaribio la kurekebisha dhana ya NMT ili iendane na yetu, tulikutana na kesi chache ambapo umbo la pato la decoder na hali iliyofichika haikulingana. Ili kutatua hilo, tuliongeza tensor ya hali iliyofichika, kando ya mhimili wa pili (mhimili = 1) kwa idadi inayotaka ya sifuri. Hilo lilifanywa kwa sababu mbili:

1. muunganisho hautaathiri tensor asili ya hali fiche

2. tanh(x|x = 0) = 0: 0 kwa hiyo inafanya kazi kama kipengele kisicho na athari.

Tukipata umbo linalofaa kwa pato la decoder na tensor ya hali iliyofichika, tulitumia kuhesabu alama za makini, s:

p10-01.png

Uzito wa makini unakokotolewa kisha kwa kupitisha s kupitia shughuli ya softmax. Vekta ya muktadha, c<sub>v</sub>, ambayo inapatikana kwa kuzidisha uzito wa makini na x, inaunganishwa na pato la kisimbuaji x ili kupata vipengele vya makini:

p10-02.png

Pato la bloku ya kisimbuaji ya sasa ni pato la umakini linalopitishwa kwenye tabaka la dropout, na kuchukuliwa kama ingizo la kisimbuaji kinachofuata.

## 5.3 Majaribio

Katika majaribio yetu yote, tulichunguza usanifu tofauti wa modeli zenye idadi mbalimbali za tabaka za kusokota na tabaka za kujirudia za pande mbili. Mfumo bora wa ASR, ulioonyeshwa kwenye Picha 1, una sehemu 5 za rCNNs, sehemu 3 za BiLSTMs na BiGRUs, na makini yamejumuishwa katika kila sehemu ya bloki ya BiGRU. Pia, tulitumia aina ya usawazishaji wa kikundi katika mfumo mzima.

Tulipata matokeo bora zaidi ya tathmini kwa vigezo-hiper vifuatavyo:

max learning_rate: 5e-4 (for Fon), 3e-4 (for Igbo)

batch_size: 20 (for Fon), 20 (for Igbo).

(N, M): (5, 3) kwa Fon na Igbo.

embedding_size: 512

epochs: 500 (kwa Fon) na 1000 (kwa Igbo), na kusimamishwa mapema baada ya epoki 100.

activation_function: GeLU (Hendrycks na Gimpel, 2016)

optimizer: AdamW (Loshchilov and Hutter, 2019) (Fon), Nesterov accelerated descent (Nesterov, 1983) (Igbo)

Tulitumia vipimo viwili kutathmini mifano: Kiwango cha Makosa ya Herufi (CER) na WER. WER hutumia umbali wa Levenshtein (Levenshtein, 1966) kulinganisha maandishi ya marejeleo na maandishi ya dhana kwa kiwango cha maneno. Hata kukiwa na CER mdogo, WER yaweza kuwa juu: kwa hiyo hali ya chini ya WER, ndiyo mfano bora zaidi. Kwa michakato ya mafunzo, tulitumia WER ya seti ya data ya uthibitishaji kuchagua uzani na vigezo bora.

## 6 Matokeo

p10-03.png

Jedwali 6: CER (%), na WER (%) ya mifano tofauti kwenye seti za data za majaribio ya Fon na Igbo (za awali na zilizosafishwa).

Tunawasilisha matokeo yetu kwa kutumia vipande 5 vya rCNNs pamoja na:

vipande 3 vya BiGRU pekee

Vipande 3 pekee vya BiLSTM

3 vitengo kila kimoja vya BiLSTM na BiGRU

Vitengo 3 kila kimoja vya BiLSTM na BiGRU + utaratibu wa umakini.

Jedwali 6 linaonyesha matokeo ya miundo tofauti ya mifano kwenye seti ya data ya majaribio kwa Fon na Igbo.

## 6.1 Matokeo kwa Fon

Twaonyesha kwamba kutekeleza utaratibu wa umakini kulipunguza WER kwa asilimia 5. Mfano wetu wa Fon ASR ulifanya vizuri zaidi kuliko mfano wa sasa wa Fon ASR pamoja na alama za kidiakritiki za Laleye et al. (2016).

Jedwali 7 linaonyesha baadhi ya utabiri na malengo kutoka kwa mfano wa Fon ASR, ambayo ni sawa sana. Makosa ya kawaida (yaliyopakwa rangi), hutokea mara nyingi katika kiwango cha herufi ambapo herufi inaweza kupunguzwa, kuongezwa au kubadilishwa na nyingine. Wazungumzaji asilia waliojumuishwa katika utafiti huu wamethibitisha ukweli kwamba maneno au herufi hizo zisizolingana mara nyingi kwa vitendo haziwezi kutofautishwa katika usemaji. Msimbo chanzo wa mfano umewekwa wazi katika: https://github.com/bonaventuredossou/fonasr

p11-01.png

Jedwali 7: Utabiri na Malengo Yaliyosimbuliwa ya Mfano Bora wa ASR wa Fon

## 6.2 Matokeo ya Kigbo

Uchunguzi muhimu tunaoonyesha katika Jedwali 6 ni athari ya hali ya sampuli za sauti juu ya uwezo wa mfano wa kujifunza: kwa IgboData yetu kubwa yenye kelele ya usuli, urefu wa sauti usio sawa, kiwango cha chini cha sampuli, n.k., mfano uligundua kuwa ni vigumu sana kujifunza uwakilishi wa hotuba. Kutumia muda kuchuja data (katika Sehemu 4.2) kulipunguza tatizo hili kwa kumsaidia mfano kujifunza vipengele vya kidhahania vizuri zaidi, ingawa kwenye seti ndogo ya mafunzo. Wakati mfano huu bado unafunzwa kwa epoki zaidi (kwa matumaini ya kuboresha), matokeo yetu ya awali hutumika kama kigezo cha ASR kwa lugha ya Igbo. Msimbo chanzo wa mfano unapatikana kwenye https://github.com/chrisemezue/IgboASR.

Katika Jedwali 6, inaweza kuonekana tofauti kubwa kati ya CER na WER kwenye lugha ya Fon, tofauti na Igbo. Tunaamini sana kwamba hii ni kutokana na ukweli kwamba seti ya herufi za Fon ina alama zote zinazowezekana kwa kila herufi ya alfabeti ya Fon, na kuifanya iwe kubwa sana (ikilinganishwa na seti ya herufi za Igbo ambazo hazikuwa na taarifa za alama). Ili kuunga mkono zaidi madai yetu, uchunguzi wa karibu wa malengo na utabiri katika Jedwali 7 unaonyesha kwamba makosa ni hasa kutokana na kukosekana au kutofautiana kwa alama za herufi ('e' iliyotabiriwa badala ya 'é' katika safu ya 4 au nafasi iliyoongezwa kati ya 'go' na'sin' katika safu ya 3 ).

## 7 Kazi za Baadaye

Kazi yetu inaonyesha matokeo yenye matumaini ikizingatiwa ukubwa mdogo wa mafunzo, na tumewasilisha mfano wa hali ya juu wa ASR kwa Fon. Kama njia ya baadaye ya kuboresha mifano iliyopendekezwa, tunachunguza mbinu kama vile kutumia mifano ya lugha, miundo ya mifano ya kina zaidi, Transformer na ukusanyaji kupitia umma/uundaji wa seti ya data ya usemi-hadi-maandishi kwa Igbo na Fon.

Kwa lugha ya Kiigbo, hatua inayofuata inahusisha kujumuisha habari za alama katika mfano wa ASR. Tumeanza kwa kukusanya seti mpya ya data ya hotuba ambayo inajumuisha kidiakritiki.

## 8 Shukrani

Tunashukuru Profesa Graham Neubig wa Chuo Kikuu cha Carnegie Mellon kwa kutusaidia kwa kutupa mfano wa Amazon EC2 wa kufunza mfumo wetu wakati tulikuwa na rasilimali za kompyuta chache sana. Pia tunashukuru Dr Frejus Layele kwa kutupatia ufikiaji wa seti ya data ya Fon, na Dr Iroro Orife, kwa ushauri wake juu ya kubuni mfano wa ASR na kusafisha IgboData.

## Maelezo

∗ . Waandishi hawa walichangia kwa usawa katika kazi hii.

1 http://openslr.org/index.html

2 https://paperswithcode.com/dataset/fongbe-speech-recognition

3 https://lig-aikuma.imag.fr/

4 https://beninlangues.com/fongbe

5 http://www.glottopedia.org/index.php/Spectrogram

6 http://www.cas.usf.edu/~frisch/SPA3011_L07.html

7 WER ya mfano bora na diacritics kutoka (Laleye et al., 2016)

## Marejeo

Jade Z. Abbott and Laura Martinus. 2018. Towards neural machine translation for african languages. CoRR, abs/1811.05467.

Ike Achebe, Clara Ikekeonwu, Cecilia Eme, Nolue Emenanjo, and Nganga Wanjiku. 2011. A composite synchronic alphabet of igbo dialects (csaid). IADP, New York.

Dario Amodei, Rishita Anubhai, Eric Battenberg, Carl Case, Jared Casper, Bryan Catanzaro, Jingdong Chen, Mike Chrzanowski, Adam Coates, Greg Diamos, Erich Elsen, Jesse Engel, Linxi Fan, Christopher Fougner, Tony Han, Awni Hannun, Billy Jun, Patrick LeGresley, Libby Lin, Sharan Narang, Andrew Ng, Sherjil Ozair, Ryan Prenger, Jonathan Raiman, Sanjeev Satheesh, David Seetapun, Shubho Sengupta, Yi Wang, Zhiqian Wang, Chong Wang, Bo Xiao, Dani Yogatama, Jun Zhan, and Zhenyao Zhu. 2015. Deep speech 2: End-to-end speech recognition in english and mandarin.

Andrew Caines. 2019. The Geographic Diversity of NLP Conferences.

Jimmy Ba, J. Kiros, and Geoffrey E. Hinton. 2016. Layer normalization. ArXiv, abs/1607.06450.

Alexei Baevski, Michael Auli, and Abdelrahman Mohamed. 2020. Effectiveness of self-supervised pre–training for speech recognition.

Dzmitry Bahdanau, Kyunghyun Cho, and Yoshua Bengio. 2016. Neural machine translation by jointly learning to align and translate.

B. Boashash. 2003. Time-Frequency Signal Analysis and Processing: A Comprehensive Reference. Oxford: Elsevier Science.

R. N Bracewell. 2000. The Fourier Transform and Its Applications. Boston: McGraw-Hill.

Hounkpati B. C. Capo. 1986. Renaissance du gbe, une langue de l'Afrique occidentale: étude critique sur les langues ajatado, l'ewe, le fon, le gen, laja, le gun, etc. Université du Bénin, Institut national des sciences de l'éducation.

Hounkpati B. C. Capo. 1991. A comparative phonology of Gbe. Foris Publications.

William Chan, Navdeep Jaitly, Quoc V. Le, and Oriol Vinyals. 2016. Listen, attend and spell: A neural network for large vocabulary conversational speech recognition. In ICASSP.

Chung-Cheng Chiu, Tara N. Sainath, Yonghui Wu, Rohit Prabhavalkar, Patrick Nguyen, Zhifeng Chen, Anjuli Kannan, Ron J. Weiss, Kanishka Rao, Ekaterina Gonina, Navdeep Jaitly, Bo Li, Jan Chorowski, and Michiel Bacchiani. 2018. State-of-the-art speech recognition with sequence-to-sequence models.

Jan Chorowski, Dzmitry Bahdanau, Kyunghyun Cho, and Yoshua Bengio. 2014a. End-to-end continuous speech recognition using attention-based recurrent nn: First results.

Jan Chorowski, Dzmitry Bahdanau, Kyunghyun Cho, and Yoshua Bengio. 2014b. End-to-end continuous speech recognition using attention-based recurrent nn: First results.

Bonaventure F. P. Dossou and Chris C. Emezue. 2020. Ffr v1.1: Fon-french neural machine translation.

Alan S. Duthie and R. K. Vlaardingerbroek. 1981. Bibliography of GBE: (Ewe, Gen, Aja, Xwala, Fon, Gun, etc.): publications "on" and "in" the language. Basler Afrika Bibliographien.

David M. Eberhard, Gary F. Simons, and Charles D. Fennig (eds.). 2020. Ethnologue: Languages of the world. twenty-third edition. ∀, Wilhelmina Nekoto, Vukosi Marivate, Tshinondiwa Matsila, Timi Fasubaa, Tajudeen Kolawole, Taiwo Fagbohungbe, Solomon Oluwole Akinola, Shamsuddee Hassan Muhammad, Salomon Kabongo, Salomey Osei, et al. 2020a. Participatory research for low-resourced machine translation: A case study in african languages. Findings of EMNLP. ∀, Iroro Orife, Julia Kreutzer, Blessing Sibanda, Daniel Whitenack, Kathleen Siminyu, Laura Martinus, Jamiil Toure Ali, Jade Abbott, Vukosi Marivate, Salomon Kabongo, Musie Meressa, Espoir Murhabazi, Orevaoghene Ahia, Elan van Biljon, Arshath Ramkilowan, Adewale Akinfaderin, Alp Öktem, Wole Akin, Ghollah Kioko, Kevin Degila, Herman Kamper, Bonaventure Dossou, Chris Emezue, Kelechi Ogueji, and Abdallah Bashir. 2020b. Masakhane – machine translation for africa.

Obiamalu G.O and D.U. Mbagwu. 2007. Code-switching: Insights from code-switched english/igbo expressions. pages 51–53. Awka Journal of Linguistics and Languages Vol 3.

A. Graves, Abdel rahman Mohamed, and Geoffrey E. Hinton. 2013. Speech recognition with deep recurrent neural networks. 2013 IEEE International Conference on Acoustics, Speech and Signal Processing, pages 6645–6649.

Alex Graves, Santiago Fernández, Faustino Gomez, and Jürgen Schmidhuber. 2006a. Connectionist temporal classification: Labelling unsegmented sequence data with recurrent neural networks. In Proceedings of the 23rd International Conference on Machine Learning, ICML '06, page 369–376, New York, NY, USA. Association for Computing Machinery.

Alex Graves, Santiago Fernández, Faustino Gomez, and Jürgen Schmidhuber. 2006b. Connectionist temporal classification: Labelling unsegmented sequence data with recurrent neural networks. In Proceedings of the 23rd International Conference on Machine Learning, ICML '06, page 369–376, New York, NY, USA. Association for Computing Machinery.

Alexander Gutkin, Işın Demirşahin, Oddur Kjartansson, Clara Rivera, and Kọ́lá Túbọ̀sún. 2020. Developing an Open-Source Corpus of Yoruba Speech. In Proceedings of Interspeech 2020, pages 404–408, Shanghai, China. International Speech and Communication Association (ISCA).

Awni Hannun, Carl Case, Jared Casper, Bryan Catanzaro, Greg Diamos, Erich Elsen, Ryan Prenger, Sanjeev Satheesh, Shubho Sengupta, Adam Coates, and Andrew Y. Ng. 2014. Deep speech: Scaling up end–to-end speech recognition.

Kaiming He, Xiangyu Zhang, Shaoqing Ren, and Jian Sun. 2015. Deep residual learning for image recognition.

Kaiming He, Xiangyu Zhang, Shaoqing Ren, and Jian Sun. 2016. Identity mappings in deep residual networks.

Dan Hendrycks and Kevin Gimpel. 2016. Gaussian error linear units (gelus).

T. Hori, R. Astudillo, T. Hayashi, Y. Zhang, S. Watanabe, and J. Le Roux. 2019. Cycle-consistency training for end-to-end speech recognition. In ICASSP 2019 - 2019 IEEE International Conference on Acoustics, Speech and Signal Processing (ICASSP), pages 6271–6275.

Clara Ikekeonwu. 1999. Igbo", handbook of the international phonetic association.

Sergey Ioffe and Christian Szegedy. 2015. Batch normalization: Accelerating deep network training by reducing internal covariate shift.

Pratik Joshi, Sebastin Santy, Amar Budhiraja, Kalika Bali, and Monojit Choudhury. 2020a. The state and fate of linguistic diversity and inclusion in the NLP world. In Proceedings of the 58th Annual Meeting of the Association for Computational Linguistics, pages 6282–6293, Online. Association for Computational Linguistics.

Pratik Joshi, Sebastin Santy, Amar Budhiraja, Kalika Bali, and Monojit Choudhury. 2020b. The state and fate of linguistic diversity and inclusion in the nlp world.

F. A. A. Laleye, L. Besacier, E. C. Ezin, and C. Motamed. 2016. First automatic fongbe continuous speech recognition system: Development of acoustic models and language models. In 2016 Federated Conference on Computer Science and Information Systems (FedCSIS), pages 477–482.

Frejus Adissa Akintola Laleye. 2016. Contributions à the á study and à automatic speech recognition in Fongbe. Theses, Universit é du Littoral C ô te d'Opale.

Claire Lefebvre and Anne-Marie Brousseau. 2002. A grammar of Fongbe. Mouton de Gruyter.

V. I. Levenshtein. 1966. Binary Codes Capable of Correcting Deletions, Insertions and Reversals. Soviet Physics Doklady, 10:707.

Naihan Li, Shujie Liu, Yanqing Liu, Sheng Zhao, and Ming Liu. 2019. Neural speech synthesis with transformer network. Proceedings of the AAAI Conference on Artificial Intelligence, 33(01):6706–6713.

Alexander H. Liu, Tao Tu, Hung yi Lee, and Lin shan Lee. 2020. Towards unsupervised speech recognition and synthesis with quantized speech representation learning.

Ilya Loshchilov and Frank Hutter. 2019. Decoupled weight decay regularization.

Orken Mamyrbayev, Keylan Alimhan, Bagashar Zhumazhanov, Tolganay Turdalykyzy, and Farida Gusmanova. 2020. End-to-end speech recognition in agglutinative languages. In Intelligent Information and Database Systems, pages 391–401, Cham. Springer International Publishing.

Y. Nesterov. 1983. A method for unconstrained convex minimization problem with the rate of convergence o(1/k2).

Daniel van Niekerk, Charl van Heerden, Marelie Davel, Neil Kleynhans, Oddur Kjartansson, Martin Jansche, and Linne Ha. 2017. Rapid development of TTS corpora for four South African languages. In Proc. Interspeech 2017, pages 2178–2182, Stockholm, Sweden.

Adams Nikki, Bills Aric, Conners Thomas, David Anne, Dubinski Eyal, Fiscus Jonathan G., Gann Ketty, Harper Mary, Kaiser-Schatzlein Alice, Kazi Michael, Malyska Nicolas, Melot Jennifer, Onaka Akiko, Paget Shelley, Ray Jessica, Richardson Fred, Rytting Anton, and Sinney Shen. 2019. Iarpa babel igbo language pack iarpa-babel306b-v2.0c ldc2019s16. web download.

Linda Chinelo Nkamigbo. 2012. A phonetic analysis of igbo tone. ISCA Archive, The Third International Symposium on Tonal Aspects of Languages.

G.I. Nwaozuzu. 2008. Dialects of the Igbo Language. University of Nigeria Press.

G. Obiamalu and Davidson U. Mbagwu. 2010. Motivations for code-switching among igboenglish bilinguals: A linguistic and sociopsychological survey. OGIRISI: a New Journal of African Studies, 5:27–39.

Sunny Odinye and Gladys Udechukwu. 2016. Igbo and chinese tonal systems: a comparative analysis. Ogirisi: A new Journal of African Studies, Volume 1:48.

Chinyere Ohiri-Aniche. 2007. Stemming the tide of centrifugal forces in igbo orthography. Dialectical Anthropology, 31(4):423–436.

Iroro Orife. 2018. Attentive sequence-to-sequence learning for diacritic restoration of yorùbá language text.

Douglas O'Shaughnessy. 1987. Speech communication: human and machine. Journal of the Acoustical Society of America.

Daniel S. Park, William Chan, Yu Zhang, Chung-Cheng Chiu, Barret Zoph, Ekin D. Cubuk, and Quoc V. Le. 2019. Specaugment: A simple data augmentation method for automatic speech recognition. Interspeech 2019.

Adam Paszke, Sam Gross, Francisco Massa, Adam Lerer, James Bradbury, Gregory Chanan, Trevor Killeen, Zeming Lin, Natalia Gimelshein, Luca Antiga, Alban Desmaison, Andreas Köpf, Edward Yang, Zach DeVito, Martin Raison, Alykhan Tejani, Sasank Chilamkurthy, Benoit Steiner, Lu Fang, Junjie Bai, and Soumith Chintala. 2019. Pytorch: An imperative style, high-performance deep learning library.

S. Poplack. 1979. "sometimes i'll start a sentence in spanish y termino en español": Toward a typology of code-switching.

Yi Ren, Xu Tan, Tao Qin, Sheng Zhao, Zhou Zhao, and Tie-Yan Liu. 2019. Almost unsupervised text to speech and automatic speech recognition. In Proceedings of the 36th International Conference on Machine Learning, volume 97 of Proceedings of Machine Learning Research, pages 5410–5419. PMLR.

Keren Rice. 1992. Language, 68(1):149–156.

Andrew Rosenberg, Yu Zhang, Bhuvana Ramabhadran, Ye Jia, Pedro Moreno, Yonghui Wu, and Zelin Wu. 2019. Speech recognition with augmented synthesized speech.

Steffen Schneider, Alexei Baevski, Ronan Collobert, and Michael Auli. 2019. wav2vec: Unsupervised Pre-Training for Speech Recognition. In Proc. Interspeech 2019, pages 3465–3469.

Mike Schuster and Kuldip Paliwal. 1997. Bidirectional recurrent neural networks. Signal Processing, IEEE Transactions on, 45:2673 – 2681.

Kathleen Siminyu, Sackey Freshia, Jade Abbott, and Vukosi Marivate. 2020. Ai4d – african language dataset challenge.

Nitish Srivastava, Geoffrey Hinton, Alex Krizhevsky, Ilya Sutskever, and Ruslan Salakhutdinov. 2014. Dropout: A simple way to prevent neural networks from overfitting. J. Mach. Learn. Res., 15(1):1929–1958.

Stanley Smith Stevens, John Volkmann, and Edwin B Newman. 1937. A scale for the measurement of the psychological magnitude pitch. Journal of the Acoustical Society of America.

Andros Tjandra, Sakriani Sakti, and Satoshi Nakamura. 2017. Listening while speaking: Speech chain by deep learning.

Jin Xu, Xu Tan, Yi Ren, Tao Qin, Jian Li, Sheng Zhao, and Tie-Yan Liu. 2020. Lrspeech: Extremely low-resource speech synthesis and recognition.

Thomas Zenkel, Ramon Sanabria, Florian Metze, Jan Niehues, Matthias Sperber, Sebastian Stüker, and Alex Waibel. 2017. Comparison of decoding strategies for ctc acoustic models.
