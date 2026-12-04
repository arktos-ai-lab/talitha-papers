> Machine translation (sw) of "Current State, Challenges and Opportunities for Natural Language Processing Research and Development in Africa: A Systematic Review" by Chesire Emmanuel, Kipkebut Andrew, https://openreview.net/forum?id=9CsL0PvDDV, licensed Creative Commons Attribution 4.0 International (https://creativecommons.org/licenses/by/4.0/). Translation by Ernst van Gassen (Arktos AI Lab), made with open models (fix-deepseek-v4-pro, glossary, madlad-7b, opus-mt, qwen3.6-27b); checked against the original by automated review, and sentences with errors were replaced by another open-model translation; not reviewed by a human; changes were made.

## HALI YA SASA, CHANGAMOTO NA FURSA ZA UTAFITI NA MAENDELEO YA UCHAKATAJI WA LUGHA ASILIA BARANI AFRIKA: MAPITIO YA KIMFUMO

Chesire Emmanuel, Kipkebut Andrew

**Taasisi**  
Chesire Emmanuel  
Department of Computer Science,  
Kabarak University  
Kipkebut Andrew  
Department of Computer Science,  
Kabarak University

## MUHTASARI

Usindikaji wa lugha asilia (NLP) hivi karibuni umepata umakini mkubwa kwa kuwakilisha na kuchambua hesabu za lugha ya binadamu kama ilivyothibitishwa na kutolewa kwa modeli za kisasa za modeli kubwa ya lugha (LLMs) kama vile GPT 4, Llama, Claude na Gemini miongoni mwa wengine. Ingawa NLP imekuwa ikiendelea kimataifa, maendeleo yake barani Afrika yamerekodi hadithi tofauti. Uchambuzi huu wa kimfumo unachambua hali ya sasa, changamoto na fursa za utafiti na maendeleo ya NLP barani Afrika. Tulichunguza makala 20 zilizochapishwa hivi karibuni zinazojikita kwenye NLP ya Afrika. Tulichunguza zana na rasilimali zinazopatikana sasa kwa usindikaji wa NLP katika Lugha za Afrika. Tathmini hii pia inapendekeza baadhi ya fursa kwa mazingira ya NLP ya Afrika pamoja na muundo wa ujumuishaji.

## 1 UTANGULIZI

NLP imekuwa moja ya maeneo bunifu ya utafiti katika akili bandia (AI) kupitia upatikanaji wa kiasi kikubwa cha maudhui yaliyotengenezwa na mtumiaji (Oueslati et al., 2020). Watafiti wengi wameelezea NLP kama eneo la utafiti linalochunguza jinsi kompyuta zinavyoweza kutumika kuelewa, kufahamu na kuendesha lugha katika maandishi na hotuba (Kaur1 et al. , (2014)). Liddy et al (2017) inaelezea NLP kama wigo wa nadharia uliohamasishwa wa mbinu ngumu za kuchambua na kuwakilisha maandishi yanayotokea kwa kawaida. Maombi ya NLP yanajumuisha idadi ya uwanja wa masomo kama vile tafsiri ya mashine, muundo wa kulinganisha, uchambuzi wa hisia na utambuzi wa hotuba ambayo imeleta mabadiliko mengi katika maisha ya watu (Chowdhury, 2023)(Jusoh et al., 2007 ).

Katika miaka ya hivi karibuni, hali ya NLP imekuwa ikipitia mapinduzi yenye mafanikio makubwa mengi kwa kutokea kwa akili bandia (Lu, 2016). Hii ni kwa sababu ya kuongezeka kwa data zilizobadilishwa kuwa digital ambayo ni mojawapo ya mahitaji makubwa ya kufunza mifano ya NLP ya kiwango cha hali ya sasa (Azunre et al., 2021). Kwa hiyo, zimekuwa na matumizi mapya kadhaa ya NLP katika maeneo mbalimbali kama vile utambuzi wa matibabu, mifumo ya tafsiri, vifaa vya kuzalisha maandishi na chatbots. NLP pia imefanya maendeleo katika kuruhusu watafiti kutumia tena data zilizopatikana kutoka maabara tofauti na kuziandaa kwa matatizo yao maalum ambayo kwa urahisi huitwa kujifunza kwa uhamisho (Rosenstein et al. 2005).

licha ya faida hizi zote, hali ya NLP Afrika, ambayo inaitwa Africa NLP, ambayo ni nyumba ya lugha asilia zaidi ya 2000 (Eberhard et al, 2015) haijasomiwa vizuri ikilinganishwa na hali ya lugha nyingine zenye rasilimali kubwa kama vile Kiingereza na Kifaransa ambazo zimepata matokeo bora katika matumizi ya NLP. Baadhi ya lugha ambazo zimefanyiwa utafiti ni Kiswahili, Zulu, Hausa, Yoruba na Idris. Africa NLP inakabiliwa na changamoto zisizowahi kushuhudiwa licha ya kuwa na asilimia 20% ya idadi ya watu duniani wakati utafiti mdogo hadi hakuna umefanywa juu ya NLP (Zakari et al., 2021).

Kwa miaka mingi kumekuwa na vichapo na utafiti uliofanywa juu ya lugha za Kiafrika ili kuanza kutambua mahali tatizo lipo na kuanza kuziba mapengo hayo. Hata hivyo, licha ya idadi inayoongezeka ya utafiti kuhusu NLP ya Afrika, ukaguzi kamili wa fasihi kuhusu hali ya sasa ya NLP ya Afrika haujafanywa. Kwa hiyo tumeamua kwamba fasihi ya kimfumo imekuwa ikisubiriwa kwa muda mrefu na tunaona ni muhimu kwamba tathmini ya hali ya NLP ya Afrika ni ya umuhimu. Tunakusudia pia kutoa makala ya kwanza ya utafiti ambayo huchambua matokeo ya vikundi tofauti vya utafiti vinavyoelezea hali ya NLP barani Afrika.

Kutokana na hilo, kupitia tathmini hii tunalenga kuchangia katika maeneo matatu. Kwanza, tunalenga kutoa muhtasari wa kimbinu wa hali ya NLP ya Afrika na kutoa mwongozo kwa mtafiti anayelenga kuzama katika uwanja wa NLP hasa NLP ya Afrika. Pili, tunajaribu kukagua na kuelezea hali ya sasa ya maombi tofauti ya NLP barani Afrika. Hatimaye, tunawasilisha na kufafanua changamoto zinazowakabili watafiti wa AfricanNLP na kutoa ufahamu juu ya jinsi ukuaji wa pamoja unavyoweza kupatikana. Tumaini letu ni kwamba gazeti hili laelewesha hali ya sasa ya NLP kuonyesha wazi kwa wapenzi wote wa NLP wa lugha za Kiafrika.

## 2 Mbinu za Mapitio ya Machapisho

Kwa ajili ya gazeti hili tulitumia kichapo Systematic Literature Review (SLR) kwa ajili ya ugunduzi na kadirio la NLP katika Afrika. Miongozo ya Kuripoti Vipengele kwa Mapitio ya Utaratibu na Uchambuzi wa Meta (PRISMA) (Moher et al., 2015) ilitumika kutambua na kukusanya matokeo kutoka kwa tafiti za awali. Makala na majarida yaliyopitiwa ya uchunguzi huu hupatikana kutoka vyanzo viwili vikuu. Chanzo cha kwanza kilikuwa kutoka kwa hifadhidata mbili za elimu zinazojumuisha makala za jarida na kongamano Web of Science, Science Direct na Google Scholar. Tulichunguza hifadhidata kwa kutumia maneno ya utafutaji yafuatayo ("NLP" + "Africa"). Pia tulipata makala zote zilizotaja NLP na Lugha za Rasilimali Ndogo ili kubaini kama zilikuwa muhimu kwa utafiti huu. Chanzo cha pili ni makala za kongamano kutoka Afrika NLP 2023 ambayo ilifanyika Rwanda na kuleta wafuasi wote wa NLP kote Afrika. Kulikuwa na makala 31 zilizochapishwa kutoka kongamano ambazo tuligundua 16 kuwa muhimu kwa ukaguzi huu. Hata hivyo, baadhi ya majarida na makala za kongamano ambazo hatujajumuisha hazijachapishwa au kurejeshwa kwenye tovuti yoyote ya majarida yenye heshima.

Zaidi ya hayo, vigezo vifuatavyo vya kujumuisha na kutojumuisha vilitumika kuamua makala za utafiti zitakazojumuishwa katika utafiti wa mwisho: (a) Makala zilizochaguliwa kwa ajili ya tathmini hii zinaanzia mwaka 2010 hadi 2023. Sababu ya kuchagua kipindi hiki cha wakati ni kwamba NLP ya Afrika ni eneo jipya kidogo na hakikuwa limechunguzwa mwaka uliopita kabla ya hapo kuna baadhi ya makala zinazogusa NLP ya Afrika kabla ya wakati huu, umuhimu wao kwa ukaguzi huu na mustakabali wa NLP ya Afrika ni mdogo; (b) makala zilizochapishwa katika jarida na mikutano, aina nyingine za uchambuzi (makala za kazi zisizochapishwa, nyakati za shahada ya kwanza na ya daktari, gazeti na vitabu, n.k.) hazikujiandikisha; (d) makala zinazohusisha lugha za Afrika. Makala ambazo hazikukidhi vigezo vya kujumuishwa zilitengwa. Hatimaye, baada ya ukaguzi wa mwisho wa makala zote zilizochaguliwa, ni makala 20 pekee katika majarida na makala za mikutano zilizopatikana kuwa muhimu kwa ukaguzi huu. Tulifanya uchanganuzi wa wingu la maneno ya muhtasari wote wa nyaraka zilizotumika kwa utafiti huu ili kutambua baadhi ya maneno yanayojitokeza katika nyaraka zote. Kielelezo 1 Inaonyesha utaratibu wa kuchagua makala.

p02-01.png

Kielelezo 1: Mchoro wa mtiririko wa PRISMA wa ukaguzi wa kimfumo

Jedwali 1: Vigezo vya Ujumuishaji na Utoaji

p03-01.png

## 3 HALI YA NLP YA AFRIKA

Mtazamo wa NLP Afrika unahusiana kwa karibu na juhudi za kimataifa katika uwanja huo, ikiwa na wasiwasi unaokua kutoka kwa watafiti na mashirika ya fasihi kushughulikia changamoto na fursa katika uwanja huo. Katika sehemu hii tunaangalia michango muhimu kutoka kazi zilizofanywa hapo awali katika Afrika NLP. Sehemu hii pia huchanganua makala hizi na hati za utafiti ili kutoa nuru juu ya maendeleo ya sasa ya NLP katika bara hilo.

## 3.1 SETI ZA DATA ZA LUGHA KATIKA NLP AFRIKA

Kwa miaka mingi, kumekuwa na ongezeko la upatikanaji wa data kwa ajili ya kazi na maombi mbalimbali ya NLP. MASAKHANEWS, iliyotangazwa na Adelani e al.(2023), ni seti ya data yenye lugha nyingi kwa ajili ya kutambua makala za habari katika lugha za Afrika 16 tofauti, zenye utofauti wa kiasili na muundo, ikiwa ni pamoja na Kiingereza na Kifaransa. Mohammad et al. (2023) anawasilisha AfriSenti, uchambuzi wa hisia kwa lugha 14 za Kiafrika ikiwa ni pamoja na Kireno cha Msumbiji. Adelani et al. (2021) zaidi hutambulisha MASAKHANER, mfano wa kutambua majina kwa lugha 21 za Afrika. Oquendo et al.(2023) waliunda AfriQA, seti ya data kwa ajili ya kujibu maswali ambayo inajumuisha zaidi ya mifano 12,0000 katika lugha 10 za Afrika. Mwisho, seti ya data ya MAFAND-MT (Adelani et al., 2022) iliyoundwa kwa ajili ya tafsiri ya mashine, ikiwa na lugha 16 za Afrika zenye tafsiri za kitaalamu, ikilenga kikoa cha habari.

## 3.2 TAFSIRI YA MASHINE

Adelani et al. (2022) walifanya kazi ya kuboresha tafsiri ya mashine kwa lugha 15 za Afrika. Walitumia mifano iliyofunzwa awali, T5, mBART na mT5 kuunda AfriByT5, AfriMT5 na AfriMBART. Mifano mpya ilisaidia kuchunguza tafsiri ya mashine katika mazingira ya zero-shot na nje-ya-eneo. Walihitimisha kuwa mafunzo ya awali ya mifano hii yalikuwa na ufanisi katika kuongeza lugha mpya kwenye mifano iliyopewa mafunzo ya awali. Ogundepo et al. (2022) walifundisha AfriTeVa, mfano wa lugha ya encoder-decoder kutoka mwanzo. Walilenga Lugha 10 za Afrika na Kiingereza. Katika juhudi zinazohusiana, Adelani et al. (2022) walichunguza jinsi ya kutumia mifano iliyopewa mafunzo ya awali kwa kutafsiri maandishi katika Lugha 16 za Afrika. Dossou et al. (2022) hutambulisha MMTAfrica, mfumo wa tafsiri wa lugha nyingi kwa lugha 6 za Afrika, Duh et al. (2020) huweka vigezo vya kutafsiri Kisomali na Kiswahili kwa kutumia mfumo wa tafsiri wa hali ya juu katika lugha mbili za Afrika. Vilevile, Abott et al.(2019) walifanya kazi kwenye mfano wa tafsiri ya mashine kwa lugha za Afrika, wakitumia mbinu za sasa za tafsiri ya mashine ya neva kuboresha utendaji wao. Utafsiri wa Mashine.

## 3.3 MIFANO ILIYOFUNZWA AWALI YA LUGHA NYINGI

XLM-R, mBERT, na mT5 (Goyal et al. 2021)(Xue et al., 2021), zimepanua matumizi ya uundaji wa lugha ili kujumuisha lugha nyingi kwa wakati mmoja. Kwa kufanya mafunzo ya awali ya mifano mikubwa ya Transformer katika lugha zaidi ya 100, ilionyesha jinsi mifano hii ya lugha nyingi inavyoweza kuwa na ufanisi katika shughuli kadhaa, hata kwa lugha zenye rasilimali chache. Mafanikio ya mifano hii yanaweza kuhusishwa na matumizi ya msamiati wa kawaida, uwezo wa kujifunza uwakilishi wa jumla na mifano,, na mifumo yao, kulingana na utafiti wa Artetxe na al (2018). Hata hivyo, mifano hii inashughulikia lugha chache za Afrika. Oqueji na wenzake (2022) walitumia mbinu tofauti kwa kufundisha awali mfano wa lugha nyingi kutoka mwanzo kwa kutumia kiasi kidogo tu cha data kwa lugha kadhaa za Afrika. Mbinu hii iliitwa mafunzo ya awali ya "smalldata", ambayo hutumia tu kiasi kidogo cha data na imethibitishwa kuwa na ufanisi kabisa. Walifanikiwa kuunda mifano midogo ambayo ni sawa, au wakati mwingine bora, kuliko mifano mikubwa iliyofunzwa kwa data nyingi zaidi. Kufuatia hili, Oladipo et al (2022). walichunguza jinsi ukubwa wa msamiati na sababu nyingine zinavyoathiri utendaji wa mifano inayotegemea AfriBERTa.

## 3.4 USEMI WA MAZUNGUMZO

Kumekuwa na hatua muhimu zilizochukuliwa kukusanya data za mazungumzo kwa lugha za Afrika zenye rasilimali chache. Kwa familia ya lugha za Bantu za Niger-Congo, seti 8 za data zimeandaliwa (Doumbouya et al, 2021). Addat et al. (2023) walikusanya korasi ya Mboshi, Oktem et al. (2021) ya Kiswahili cha Kongo ambayo ilitumika kwa msaada wa kibinadamu wakati wa janga la Covid-19, na korasi ya utambuzi wa usemi ya Maninka, Susu na Pular na Doumbouya et al. (2021). Aidha, seti za data kwa ajili ya Kiamhari, Kiswahili na Wolof, miongoni mwa wengine wachache, zimetolewa kwa umma (Gauthier et al. 2016). Jitihada za utafiti zililenga pia lugha za Afrika Mashariki na lugha za Afrika Kusini.

## 3.5 VIFAA VIKUBWA VYA LUGHA

Utafiti juu ya modeli kubwa za lugha (LLMs) katika lugha za Afrika bado ni uwanja unaoibuka. Ojo et al. (2023) walifanya utafiti juu ya LLM tatu maarufu: mT0 na LLaMa 2, na GPT-4. Walitathmini mifano hii katika kazi tano tofauti—uainishaji wa mada za habari, uchambuzi wa hisia, tafsiri ya mashine, kujibu maswali, na utambuzi wa huluki zenye majina—ikijumuisha lugha 30 za Afrika kutoka familia mbalimbali za lugha na mikoa. Kutokana na matokeo hayo walihitimisha kuwa mifano hii haifanyi kazi vizuri katika lugha za Kiafrika ikilinganishwa na lugha zenye rasilimali nyingi.

## 4 Changamoto za NLP Afrika

Baada ya kuchunguza kwa makini makala, changamoto zilizotambuliwa katika NLP ya Kiafrika, kama zilivyotambuliwa kutoka kwenye makala zilizochunguzwa, ni za aina nyingi na ngumu. Zinasambaa katika matatizo mengi lakini baadhi ya changamoto za kawaida ni;

## 4.0.1 Ukosefu wa rasilimali

Licha ya upatikanaji wa rasilimali za kidijitali, kumekuwa na umakini mdogo kiasi kwa Lugha za Afrika katika isimu ya korasi. Ukosefu wa seti za data zilizolebelwa kwa kiasi cha kutosha umekuzuia mafunzo ya zana za NLP zenye ufanisi kwa lugha kadhaa za asili za Afrika. Hata hivyo, baadhi ya lugha zenye uhaba wa rasilimali hazina ufikiaji wa korasi ya Wikipedia, ambayo watafiti wamekuwa wakichukua na kuitumia kwa miradi mbalimbali ya NLP. . Utafiti, kama vile ule wa VoxMg kwa lugha ya Kimalagasi (Ramanantsoa ,2023) na utambuzi wa kiotomatiki wa sauti (ASR) kwa Dagbani (Azunre et al., 2033), zinaangazia hitaji la dharura la maendeleo ya seti ya data ili kusaidia maendeleo katika NLP. Ufunguzi wa seti za data zilizobinafsishwa kwa ajili ya mifano ya mfuatano-kwa-mfuatano, kama AfriTeVa (Ogundepo et al., 2022), inaonyesha uwezo wa kutumia mbinu za mafunzo ya awali ya "data ndogo".

## 4.0.2 UKOSEFU WA WATAFITI WA NLP NA JAMII ZA NLP ZINAZOJUMUISHA

Mbali na ukosefu wa seti za data za NLP za Kiafrika, Afrika pia inakabiliwa na upungufu wa watafiti wa NLP. Kwa mfano, mwaka 2018, taasisi za Afrika ziliwakilisha 5 tu kati ya mashirika 2695 katika mikutano mikubwa ya NLP (Caines, 2019) Hii imesababisha hali ambapo watafiti wametenganishwa na kusambaa kote barani na kuzuia ushirikiano na ushiriki katika shughuli za utafiti na matukio. Pia, kutafuta rasilimali zilizopo za data ni changamoto, kwa sababu mara nyingi zinachapishwa katika majarida yenye upatikanaji mdogo au hazipatikani katika fomu ya kidijitali.Ukosefu wa jamii za pamoja za Usindikaji wa Lugha ya Asili (NLP) katika maeneo ya mitazamo tofauti, asili na sauti unawakilisha changamoto kubwa katika uwanja huu.

## 5 FURSA ZA NLP YA AFRIKA

Kutokana na tathmini, Afrika NLP imesimama katika njia panda, ikikabiliwa na changamoto kadhaa za kipekee kutokana na asili yake tofauti kama ilivyojadiliwa katika sehemu ya matokeo. Hata hivyo ndani ya changamoto hizi ziko fursa muhimu kwa ajili ya ukuaji na ubunifu. Katika sehemu hii, tunajadili ni fursa zipi zilizo mbele kwa ajili ya Afrika NLP kwa kutegemea makala zilizopitiwa.

## 5.1 Uundaji sera ya kuwezesha upatikanaji wa data

Data ina jukumu muhimu katika mafunzo ya mifano ya kujifunza kwa mashine na maendeleo ya AI barani Afrika. Ili kukabiliana na baadhi ya changamoto zilizojadiliwa katika sehemu ya matokeo, watafiti wanahitaji upatikanaji wa data kubwa na ya ubora wa juu kwa ajili ya mafunzo ya mifano yao. Ili kuhakikisha mazingira bora zaidi kwa ajili ya maendeleo ya mifano zaidi ya Afrocentric, bara la Afrika linahitaji kuanzisha mfumo wa Sera ya Takwimu za Bara ambao utahakikisha upatikanaji wa haki wa takwimu. Kwa sasa, nchi nyingi za Afrika zina sera za takwimu zinazozuia ushirikiano kutoka kwa watafiti kama inavyoshuhudiwa katika Mradi wa Lugha za Afrika wa AI4D (Siminyu et al., 20211)

## 5.2 Utafiti wa Ushirikiano

Utafiti wa ushirikiano katika kiwango cha kikanda ni muhimu kwa kukuza mfano wa NLP unaojumuisha zaidi kwa bara. Ushirikiano huu unaweza kufikia sera za kodi, sera za upatikanaji wa data na sera za utawala wa data. Ushirikiano wa kikanda ni muhimu kwa ajili ya kuanzisha makubaliano ya kushiriki data kati ya nchi, kuruhusu upatikanaji wa wigo mpana wa data ya umma.

## 5.3 MAENDELEO YA AI YENYE MAADILI

Kuanzishwa kwa miongozo ya kimaadili kwa AI, ikijumuisha matumizi ya NLP, kunahakikisha maendeleo ya kuwajibika na usambazaji wa teknolojia. Mwongozo wa maadili unacheza nafasi muhimu sana katika maendeleo ya modeli za NLP zenye kuwajibika. Hivi karibuni, hali ya kimataifa ya NLP imekuwa ikikua kwa kasi kwa kuanzishwa hivi karibuni kwa Mifano Mikubwa ya Lugha yenye utata na uwezo zaidi ambayo kwa upande wake inaathiri vipengele tofauti vya Jamii ya Afrika. Sasa zaidi kuliko wakati mwingine wowote, tunahitaji mazingatio thabiti ya kimaadili ili kuongoza na kudhibiti mifano hii ili kuhakikisha kwamba utamaduni na jamii ya Kiafrika vinahifadhiwa. Miongozo hii itashughulikia upendeleo na utendaji mdogo wa mifumo inayopatikana sasa na ile itakayotengenezwa katika siku zijazo kama ilivyojadiliwa katika.

## 5.4 MAENDELEO JUMUISHI

Sera ambazo zinatetea maendeleo ya pamoja na ushiriki wa maendeleo ya mfano wa NLP na jamii za mitaa. Kwa kuzingatia athari zinazowezekana za NLP, ni muhimu kushirikisha jamii za ndani katika mchakato wa maendeleo, ikionyesha umuhimu wa kuelewa mahitaji ya watumiaji na hisia za kitamaduni. Zaidi ya hayo, mfumo na njia zinazokipa kipaumbele ushiriki wa jamii za ndani zinapaswa kutumika na watafiti wa NLP. Mfumo wa pamoja zaidi kama ilivyoelezwa na Malvika et al. (2023) ambapo watumiaji walioathirika na teknolojia wanapewa kipaumbele kikubwa. Kielelezo kilicho hapa chini kinaonyesha mfumo uliopendekezwa wa kujumuisha jamii. Njia iliyopendekezwa ya kujumuisha jamii (Malvika, 2023)

p05-01.png

Kielelezo 2: Njia iliyopendekezwa ya kujumuisha inayotegemea jamii (Malvika, 2023)

## 6 MAJADILIANO NA UTAFITI WA BAADAYE

Makala hii ya tathmini inachunguza hali ya sasa ya NLP kwa lugha za Afrika, ikichunguza changamoto zilizopo na fursa zinazojitokeza. Matokeo yanawapa watafiti wa NLP mtazamo wa hali ya sasa ya AfricaNLP.

Kwanza, pitio hilo lilitambua makala za kitaaluma za kujumuishwa katika uchunguzi huo kupitia mbinu ya Mapitio ya Kitaratibu ya Fasihi, kufuatia mfumo wa PRISMA. Ingawa tafiti nyingi zimefanywa juu ya NLP ya Kiafrika, idadi ndogo tu imejumuishwa katika tathmini hii. Hii ilitokana na urudufu na marudio yasiyo ya lazima katika mbinu za utafiti na matokeo licha ya utafiti huo kulenga lugha tofauti. Tofauti hizi zinaleta maswali kuhusu ujumuishaji na uwakilishi wa jaribio la kisasa la NLP. Hii inaonyesha haja ya utafiti kwa kuzingatia zaidi lugha nyingine zenye rasilimali chache.

Pili, mapitio yanajadili zaidi changamoto zinazokabili NLP ya Afrika, changamoto moja ilijitokeza, ukosefu wa korasi za kidijitali kwa ajili ya kuchakata na kufunza mifano na zana za NLP. Teknolojia kadhaa bunifu zimetumika na watafiti kukabiliana na tatizo hili la uhaba wa data, kama vile kutumia mafunzo ya awali ya "data ndogo" kama ilivyofanywa na AfriTeVA (Ogundepo, 2022), ikionyesha njia mpya ya kuunda miundo ya NLP kwa rasilimali chache za data. Mbinu hizi sio tu zinakabiliana na changamoto ya ukosefu wa data lakini pia zinatoa fursa kwa matumizi sahihi na yenye ufanisi zaidi ya NLP katika lugha mbalimbali za Afrika. Hii inaashiria kuwa mikakati hii inapaswa kuboreshwa na utafiti wa siku zijazo ili kutambua uwezo wake wa kupanuka na ufaao wake kwa kazi na lugha nyingine za NLP.

Uchunguzi huo unachunguza zaidi fursa zinazoibuka za NLP ya Afrika. Fursa kadhaa zilijadiliwa, mapitio yanasisitiza umuhimu wa ushirikishwaji wa jamii katika uundaji wa seti ya data na uundaji wa modeli. Moja ya kesi kama hiyo ni AI4D African Language Program (Siminyu et al., 2021), ambayo inaonyesha wazi jinsi ushiriki wa jamii unavyoweza kuwa sehemu ya uundaji wa seti ya data na maendeleo ya modeli. Maingiliano haya yana uwezekano wa kuongeza athari za utafiti wa NLP, na kusababisha mfumo wa utafiti wa ujumuishaji zaidi. Zaidi ya hayo, mbinu shirikishi, zilizochukuliwa na miradi ya tafsiri ya mashine inayolenga lugha za Afrika (Siminyu et al., 2021), zina uwezo wa kuwa na athari kwa mustakabali wa NLP ya Afrika.

Hatimaye, tunaamini kuwa ukaguzi huu utaboresha uelewa wetu wa hali ya sasa ya NLP barani Afrika, ikionyesha changamoto na fursa zinazoelekea kwenye mbinu ya NLP yenye msingi wa Afrika. Pia tunatarajia kuwa tathmini hii itatoa ufahamu kwa NLP ya Afrika na ya kimataifa juu ya jinsi ujumuishaji unavyoweza kupatikana katika mfumo wa NLP. Zaidi ya hayo, jumuiya ya kimataifa ya NLP inaweza kuwa na ujumuishaji zaidi kwa kuhakikisha kuwa teknolojia ya NLP hutumika kama daraja badala ya vikwazo kwa upatikanaji wa habari na ushiriki wa kidigitali wa makundi yote ya lugha na utamaduni katika maendeleo ya mifano na zana zao.

Tathmini hii ilikuwa na baadhi ya vikwazo ambavyo vinahitaji utafiti zaidi. Kwanza, idadi ya makala zilizochambuliwa ilikuwa ndogo kidogo, na makala 20 tu zikichunguzwa. Vigezo vya ujumuishaji na uondoshaji vilikizuia masafa ya makala zilizochunguzwa. Kwa hiyo, inashauriwa kwamba utafiti wa siku zijazo uchambue mkusanyiko mpana wa makala ili kuonyesha hali wazi ya NLP ya Afrika. Pili, uchunguzi huu huenda usiwe uchunguzi kamili wa fasihi kwa sababu wingi wa makala zilizochaguliwa zilikuwa makala za mkutano, hasa kutoka AfricaNLP 2023. Utafiti wa siku zijazo unaweza kujumuisha aina mbalimbali za vyanzo, ikiwa na lengo la kufunika mitazamo tofauti. Hatimaye, wakati wa tathmini hii, kulikuwa na upungufu mkubwa wa utafiti uliochapishwa juu ya modeli kubwa za lugha (LLMs) na athari zake kwa NLP ya Kiafrika. Hivyo, tunakusudia kuweka msingi wa utafiti wa baadaye katika LLMs na ushawishi wao katika bara la Afrika.

## 7 HITIMISHO

Katika ukaguzi huu, tumetazama kwa karibu hali ya sasa ya Uchakataji wa Lugha Asilia kwa lugha za Afrika. Tumeitambua changamoto muhimu pamoja na fursa zinazowezekana za mbele. Kwa kupitia makala 20 za kitaaluma, tulibainisha haja ya haraka ya rasilimali za data zenye utofauti zaidi na zinazopatikana kwa umma, thamani ya mbinu ya kijamii kwa maendeleo ya NLP na uwezo wa mbinu jumuishi na shirikishi katika utafiti wa NLP. Licha ya kukabiliwa na changamoto, mikakati ya ubunifu na juhudi za ushirikiano zinafungua njia kwa maendeleo katika NLP ya Afrika. Hata hivyo, ukaguzi huo pia unaangazia hitaji la utafiti wa siku zijazo kueneza upeo wake, kujumuisha anuwai kubwa zaidi ya vyanzo, na kuchunguza athari za Mifano Mikubwa ya Lugha kwenye mandhari ya NLP ya bara hilo. Tunatumaini kuwa ukaguzi huu utaongeza uelewa wa NLP ya Afrika na pia kuchochea jamii ya kimataifa ya NLP yenye kujumuisha zaidi, iliyojitolea kuhakikisha kuwa teknolojia inatumika kama daraja la upatikanaji wa habari na ushiriki wa kidijitali kwa makundi yote ya lugha na tamaduni.

## MAREJEO

A. Caines, "The Geographic Diversity of NLP Conferences," Marek Rei, Oct. 04, 2019.

Adebara, A. A. Elmadany, and M. Abdul-Mageed, "Improving African Language Identification with Multi-task Learning," openreview.net, Apr. 15, 2023.

A. Öktem, E. DeLuca, R. Bashizi, E. Paquin, and G. Tang, "Congolese Swahili Machine Translation for Humanitarian Response," arXiv.org, Mar. 19, 2021

C. C. Emezue and B. F. P. Dossou, "MMTAfrica: Multilingual Machine Translation for African Languages," ACLWeb, Nov. 01, 2021. https://aclanthology.org/2021.wmt-1.48.

C. Babirye et al., "Building Text and Speech Datasets for Low Resourced Languages: A Case of Languages in East Africa," repository.maseno.ac.ke, 2022

D. Ifeoluwa Adelani et al., "MasakhaNEWS: News Topic Classification for African languages," arXiv e-prints, p. arXiv–2304, 2023,

D. I. Adelani et al., "MasakhaNER: Named entity recognition for African languages," Transactions of the Association for Computational Linguistics, vol. 9, pp. 1116–1131, 2021

D. Ifeoluwa Adelani et al., "A Few Thousand Translations Go a Long Way! Leveraging Pre-trained Models for African News Translation," arXiv e-prints, p. arXiv–2205, 2022,

E. Gauthier, L. Besacier, and S. Voisin, "Automatic Speech Recognition for African Languages with Vowel Length Contrast," Procedia Computer Science, vol. 81, pp. 136–143, 2016, doi: https://doi.org/10.1016/j.procs.2016.04.041.

F. Ramanantsoa, "VoxMg: An Automatic Speech Recognition Dataset for Malagasy," openreview.net, Apr. 15, 2023

G.Chowdhury, "Natural language processing", Annual Review of Information Science and Technology, 2003, 37. pp. 51-89, ISSN 0066-4200

I. Adebara, A. Elmadany, and M. Abdul-Mageed, "Cheetah: Natural Language Generation for 517 African Languages," arXiv.org, Jan. 10, 2024

I. Adebara, A. A. Elmadany, and M. Abdul-Mageed, "Improving African Language Identification with Multi-task Learning," openreview.net, Apr. 15, 2023.

J. O. Alabi, D. I. Adelani, M. Mosbach, and D. Klakow, "Adapting Pre-trained Language Models to African Languages via Multilingual Adaptive Fine-Tuning," arXiv.org, Oct. 18, 2022. https://arxiv.org/abs/2204.06487

J. Ojo, K. Ogueji, P. Stenetorp, and D. I. Adelani, "How good are Large Language Models on African Languages?," arXiv.org, Nov. 14, 2023

K. Duh, P. McNamee, M. Post, and B. Thompson, "Benchmarking neural and statistical machine translation on low-resource African languages," 2020.

K. Siminyu et al., "AI4D - African Language Program," arXiv.org, Apr. 06, 2021. https://arxiv.org/abs/2104.02516

L.Liddy, E. Hovy, J.Lin, J.Prager, D. Radev, L.Vanderwende, R.Weischedel, "Natural Language Processing", This report is one of five reports that were based on the MINDS workshops

L. Martinus and J. Z. Abbott, "A Focus on Neural Machine Translation for African Languages," arXiv:1906.05685 [cs, stat], Jun. 2019

L. Xue et al., "mT5: A massively multilingual pre-trained text-to-text transformer," arXiv:2010.11934 [cs], Mar. 2021

N. Kaur1, V. Pushe and R Kaur,"Natural Language Processing Interface for Synonym",International Journal of Computer Science and Mobile Computing, Vol.3 Issue.7, July- 2014, pp. 638-642 ,ISSN 2320–088X.

Mastel et al., "NATURAL LANGUAGE UNDERSTANDING FOR AFRICAN LANGUAGES,"

M. Artetxe, G. Labaka, E. Agirre, and K. Cho, "Unsupervised Neural Machine Translation," arXiv:1710.11041 [cs], Feb. 2018

M. Doumbouya, L. Einstein, and C. Piech, "Using Radio Archives for Low-Resource Speech Recognition: Towards an Intelligent Virtual Assistant for Illiterate Users," arXiv.org, Apr. 27, 2021

M. Eberhard, G. F. Simons, and C. D. Fenning, "Ethnologue: Languages of the world," 2015

Moher, D.; Shamseer, L.; Clarke, M.; Ghersi, D.; Liberati, A.; Petticrew, M.; Shekelle, P.; Stewart, L.A. Preferred Reporting Items for Systematic Review and Meta-Analysis Protocols (PRISMA-P) 2015 Statement. Syst. Rev. 2015, 4, 1–9. [CrossRef] [PubMed]

M. T. Rosenstein, Z. Marx, L. P. Kaelbling, and T. G. Dietterich, "To transfer or not to transfer," 2005.

N. Goyal, J. Du, M. Ott, G. Anantharaman, and A. Conneau, "Larger-Scale Transformers for Multilingual Masked Language Modeling," arXiv (Cornell University), May 2021

O. Ogundepo et al., "AfriQA: Cross-lingual Open-Retrieval Question Answering for African Languages," arXiv.org, May 11, 2023

O. J. Ogundepo, A. Oladipo, M. Adeyemi, K. Ogueji, and J. Lin, "AfriTeVA: Extending? small data? pretraining approaches to sequence-to-sequence models," 2022.

O. Oueslati, E. Cambria, M. Ben, and H. Ounelli, "A review of sentiment analysis research in Arabic language," Futur. Gener. Comput.Syst., vol. 112, pp. 408–430, 2020, doi: 10.1016/j.future.2020.05.034

P. Azunre et al., "English-twi parallel corpus for machine translation," arXiv preprint arXiv:2103.15625, 2021

P. Azunre et al., "English-Twi Parallel Corpus for Machine Translation," arXiv.org, Apr. 01, 2021

R. Mbuvha et al., "MphayaNER: Named Entity Recognition for Tshivenda," arXiv.org, Apr. 08, 2023.

R. Y. Zakari, Z. K. Lawal, and I. Abdulmumin, "A systematic literature review of hausa natural language processing," International Journal of Computer and Information Technology (2279-0764), vol. 10, no. 4, 2021

S. Jusoh and H.M. Alfawareh, "Natural language interface for online sales", in Proceedings of the International Conference on Intelligent and Advanced System (ICIAS2007),Malaysia: IEEE,November 2007, pp. 224-228

S. H. Muhammad et al., "AfriSenti: A Twitter Sentiment Analysis Benchmark for African Languages," arXiv:2302.08956 [cs], Feb. 2023.

S. Ralethe, "Adaptation of Deep Bidirectional Transformers for Afrikaans Language," ACLWeb, May 01, 2020.

T. T. Schnoor, "Malagasy Speech Synthesis," ERA, Jan. 01, 2022.

U. Kimanuka, C. wa Maina, and O. Büyük, "Speech recognition datasets for low-resource Congolese languages," Data in Brief, vol. 52, p. 109796, Feb. 2024

Y. Lu, "Artificial intelligence: a survey on evolution, models, applications and future trends," Journal of Management Analytics, vol. 6, no. 1, pp. 1–29, 2019,
