> Machine translation (sw) of "Amharic DBpedia Chapter: A Knowledge Graph for a Low-Resource Language" by HIzkiel Mitiku Alemayehu, Tilahun Abedissa Taffa, Meti Adane Bayissa, Andargachew Asfaw Zewge, Hamada Zahera, Ricardo Usbeck, Axel-Cyrille Ngonga Ngomo, https://aclanthology.org/2026.lrec-1.627/, licensed Creative Commons Attribution-NonCommercial 4.0 International (https://creativecommons.org/licenses/by-nc/4.0/). Translation by Ernst van Gassen (Arktos AI Lab), made with open models (fix-deepseek-v4-pro, fix-qwen3.5-397b, glossary, madlad-7b, opus-mt, qwen3.6-27b, rescue-deepseek-v4-pro, rescue-deepseek-v4-pro-bank); checked against the original by automated review, and sentences with errors were replaced by another open-model translation; not reviewed by a human; changes were made.

## Sura ya DBpedia ya Kiamhari: Grafu ya Maarifa kwa Lugha yenye Rasilimali Chache

HIzkiel Mitiku Alemayehu, Tilahun Abedissa Taffa, Meti Adane Bayissa, Andargachew Asfaw Zewge, Hamada Zahera, Ricardo Usbeck, Axel-Cyrille Ngonga Ngomo

**Taasisi**  
Hizkiel Mitiku Alemayehu1, Tilahun Abedissa Taffa2,3, Meti Bayisa4,  
Andargachew Asfaw4, Hamada M. Zahera1, Ricardo Usbeck2,  
and Axel-Cyrille Ngonga Ngomo1  
1Data Science Group, Heinz Nixdorf Institute, Paderborn University, Paderborn, Germany  
2Artificial Intelligence and Explainability, Leuphana University of Lüneburg, Germany  
3Department of Informatics, University of Hamburg, Germany  
4Addis Ababa University, Addis Ababa, Ethiopia  
  
, , 

## Muhtasari

DBpedia ni mradi unaoendeshwa na jamii ambao hutoa maarifa yaliyopangwa kutoka Wikipedia kupitia sura mahususi za lugha. Tunawasilisha hatua za kwanza kuelekea sura ya DBpedia ya Kiamhari kwa kupanua Mfumo wa Uchimbaji wa DBpedia (DEF) kusaidia Wikipedia ya Kiamhari, ikijumuisha vipengele maalum vya lugha kama vile vichanganuzi vya tarehe za Ethiopia, kibadilishaji cha kalenda ya Ethiopia–Gregorian, kibadilishaji cha nambari za Kiarabu–Ge'ez, na uoanishaji wa violezo vya Kiamhari, pamoja na mifumo ya uchimbaji ya kiotomatiki na uchapishaji wa grafu ya maarifa inayotokana kupitia tovuti hai, mkusanyiko wa DBpedia Databus, na ncha za hoja. Kwa uoanishaji, tunatathmini modeli ya tafsiri ya NLLB-200 ya zero-shot kwenye majina ya sifa za kisanduku cha maelezo cha Kiamhari, na kufikia alama ya BLEU ya 45.31. Kwa uoanishaji wa ontolojia, tunaunganisha sifa zilizochorwa kwenye ramani na sifa za ontolojia ya DBpedia katika madarasa 58 ya DBpedia na kupima visimbaji vya lugha nyingi vyenye usaidizi wa Kiamhari, vikiwemo Afro-XLM-R Base, XLM-R Base, na mBERT iliyorekebishwa kwa Kiamhari. Modeli ya Afro-XLM-R iliyorekebishwa inafikia usahihi wa 92.1% wa 10 Bora na utendaji imara wa upangaji, kama inavyopimwa kwa Wastani wa Kinyume cha Cheo (MRR). Tunatoa rasilimali zote zilizotengenezwa kwa ajili ya sura ya DBpedia ya Kiamhari, ikijumuisha kichanganuzi cha tarehe za Kiethiopia, kibadilishaji cha kalenda ya Kiethiopia–Gregori, kibadilishaji cha nambari za Kiarabu–Ge'ez, uoanishaji wa violezo vya Kiamhari, mitiririko ya kazi ya uchimbaji ya kiotomatiki, na grafu ya maarifa ya DBpedia ya Kiamhari inayotokana yenye ufikiaji wa umma kupitia mkusanyiko wa DBpedia Databus, kituo cha mwisho cha hoja cha Tentris, na tovuti hai katika am.dbpedia.org.

## Maneno Muhimu

DBpedia, Grafu ya Maarifa, Wavuti ya Semantiki

## 1. Utangulizi

Kiamhari ni mojawapo ya lugha za kitaifa za kazi za Ethiopia na pia hutumika kama lugha ya kazi katika majimbo kadhaa ya kikanda (Tesfagerish et al., 2022). Inahusishwa na familia ya lugha ya Kiafro-Asia, hasa tawi la Kiethio-Semiti, na ina uhusiano wa karibu na Kitigrinya na Kitigre (Hudson, 2013). Kama lugha nyingine za Kisemiti, Kiamhari huonyesha sifa bainifu za kiisimu, kama vile mofolojia ya mzizi-na-muundo, ambapo maneno huundwa kwa kuingiza irabu kwenye mizizi ya konsonanti ili kuwasilisha maana tofauti za kisarufi (Hudson, 2013). Lugha hiyo huandikwa kwa hati ya Kige'ez (herufi zinazojulikana kama Fidäl), ambayo hufuata mfumo wa uandishi wa Kiabugida (አቡጊዳ) (Daniels and Bright, 1996).

Hati hiyo ina herufi 33 za msingi za konsonanti, kila moja ikionekana katika maumbo saba ya vokali (taratibu), na hivyo kusababisha zaidi ya alama 230 tofauti za silabi (Daniels and Bright, 1996). Mfumo wa uandishi husomwa kutoka kushoto kwenda kulia na pia hutumika kwa lugha nyingine za Kiethiopia za Kisemiti kama vile Kitigrinya (Daniels and Bright, 1996). Kutokana na matumizi yake marefu ya kihistoria katika utawala, fasihi, na maisha ya kitamaduni, Kiamhari kinachukua nafasi kuu katika mazingira ya kiisimu na kitamaduni ya Ethiopia (Encyclopaedia Britannica, 2024).

Mradi unaoendeshwa na jamii, DBpedia huchota maarifa yaliyopangwa kutoka Wikipedia na kuyachapisha kama Grafu ya Maarifa (KG) iliyo wazi (Auer et al., 2007). Lengo la DBpedia ni kubadilisha taarifa zilizo na muundo nusu katika Wikipedia kuwa data inayosomeka na mashine, yenye muundo, inayoweza kuulizwa na kuunganishwa na seti nyingine za data kwenye Wavuti ya Semantiki. DBpedia imekuwa mojawapo ya vitovu vya kati vya wingu la Data Huria Zilizounganishwa, ikiunganisha seti nyingi za data na kuwezesha matumizi ya KG kama vile utafutaji wa semantiki, kujibu maswali, na ujumuishaji wa data (Auer et al., 2007).

KG ya DBpedia inazalishwa kwa kutumia Mfumo wa Uchimbaji wa DBpedia (DEF), mfumo wa programu unaochakata nakala kamili za maudhui ya Wikipedia na kuzibadilisha kuwa utatu wa RDF wenye muundo. Kama inavyoonyeshwa katika Kielelezo 1, mfumo wa uchimbaji unafuata mfuatano wa hatua nyingi. Kwanza, hatua ya pembejeo inapata data ya Wikipedia ama kutoka kwa faili za nakala kamili za mara kwa mara za Wikipedia au kupitia API ya MediaWiki. Nakala kamili hizi zina maudhui kamili ya kimaandishi na kimuundo ya makala za Wikipedia, ikijumuisha visanduku vya maelezo, kategoria, violezo, na viungo.

p02-01.png

Kielelezo 1: Muhtasari wa Mfumo wa Uchimbaji wa DBpedia. Chanzo cha picha (Morsey et al., 2012; Lehmann et al., 2015).

Katika hatua ya uchanganuzi, DEF inachakata alama za Wikipedia kwa kutumia kichanganuzi cha Wiki kinachotafsiri sintaksi ya MediaWiki na kutambua vipengele vya kimuundo kama vile violezo vya visanduku vya maelezo, kategoria, na viungo. Hatua hii inabadilisha lugha ya alama ghafi ya wiki kuwa uwakilishi wa kati unaofaa kwa uchimbaji wa data iliyopangwa. Katika hatua inayofuata ya uchimbaji, mfumo unatumia seti ya vichimbaji maalum ili kuzalisha taarifa iliyopangwa kutoka kwa maudhui yaliyochanganuliwa. DBpedia kimsingi hutumia mbinu mbili za uchimbaji: uchimbaji unaotegemea uoanishaji na uchimbaji ghafi. Uchimbaji unaotegemea uoanishaji hutumia uoanishaji wa ontolojia uliofafanuliwa na jamii ambao unalinganisha violezo vya visanduku vya maelezo vya Wikipedia na ontolojia ya DBpedia, kuwezesha uzalishaji wa utatu thabiti wa RDF katika makala zote (Lehmann et al., 2015). Kinyume chake, uchimbaji ghafi hupata moja kwa moja taarifa kama vile lebo, viungo vya kurasa, kategoria, viwianishi vya kijiografia, na metadata nyingine kutoka kwa maudhui ya Wikipedia bila kutegemea uoanishaji wa ontolojia uliofafanuliwa awali (Morsey et al., 2012). Hatimaye, katika hatua ya matokeo, utatu wa RDF uliozalishwa huandikwa kwenye vipokezi tofauti, ikiwa ni pamoja na faili za nakala kamili na vituo vya mwisho vya SPARQL. Seti hizi za data huhifadhiwa katika hifadhi za utatu kama vile Virtuoso, kuruhusu uhifadhi na uulizaji bora wa KG za kiwango kikubwa. Seti ya data ya DBpedia inayotokana basi huchapishwa kama Data Huria Zilizounganishwa. Inaweza kufikiwa kupitia vituo vya mwisho vya SPARQL, vivinjari vya RDF, na violesura vya wavuti, hivyo kuwezesha ubadilishaji wa maudhui ya Wikipedia yaliyoratibiwa kwa ushirikiano kuwa KG inayosaidia matumizi mbalimbali ya wavuti ya semantiki (Auer et al., 2007; Lehmann et al., 2015).

DBpedia imepangwa katika sura zinazozingatia lugha maalum ambazo hujanibisha maarifa yaliyopangwa kwa jamii tofauti za kilugha kwa kutoa taarifa kutoka matoleo ya Wikipedia ya lugha husika. Kila sura hurekebisha mkondo wa uchimbaji wa DBpedia kulingana na sifa za kilugha na kimuundo za lugha fulani, hivyo kuwezesha uchapishaji wa KG zinazoakisi maarifa ya ndani. Sura hizi hujengwa kwa kutumia DEF, ambayo inachanganya uchimbaji unaotegemea uoanishaji kutoka visanduku vya maelezo vya Wikipedia na uchimbaji ghafi kutoka maandishi yaliyo na muundo nusu (Morsey et al., 2012). Uchimbaji unaotegemea uoanishaji hutegemea uoanishaji wa ontolojia unaolinganisha violezo vya Wikipedia na sifa za ontolojia ya DBpedia. Kinyume chake, uchimbaji ghafi hupata taarifa za ziada kama vile lebo, kategoria, viungo, na viwianishi vya kijiografia moja kwa moja kutoka alama za Wikipedia. Kupitia mifumo hii, sura za lugha zina jukumu muhimu katika kupanua ufunikaji wa DBpedia wa lugha nyingi na kuhakikisha kwamba maarifa kutoka jamii tofauti za Wikipedia yanapatikana kama Data Huria Iliyounganishwa.

Ingawa DEF imekuwa na athari pana kwa lugha zenye rasilimali nyingi, ufunikaji wake wa lugha zenye rasilimali chache bado ni mdogo (Cojan et al., 2013; Cabrio et al., 2014; Al-Feel, 2013), hivyo kuzuia upatikanaji wa maarifa yaliyopangwa na kukwamisha matumizi ya kazi zinazofuata. Ili kushughulikia pengo hili, tunapanua DEF ili kuunga mkono Kiamhari. Kielelezo cha 2 kinawasilisha mfano wa utatu uliotolewa kutoka DBpedia ya Kiamhari, ukitoa ufahamu kuhusu aina za ukweli unaowakilishwa katika grafu ya maarifa. Tunaamini kazi hii inaweza kutumika kama mfano wa vitendo wa kupanua DBpedia kwa lugha nyingine zenye rasilimali chache.

## Michango

Makala hii inawasilisha hatua za kwanza kuelekea sura ya DBpedia ya Kiamhari. Kiamhari kinaleta changamoto za kipekee za kiisimu na kiufundi, ikiwa ni pamoja na hati ya Ge'ez (Ethiopic) na kalenda ya Ethiopia, pamoja na zana na rasilimali za jamii chache (Chali and Parapatics, 2023; Al-Feel, 2015; Adnew and Liang, 2024; Nigatu et al., 2024). Michango mikuu ya kazi hii ni:

1. Upanuzi wa Mfumo wa Uchimbaji wa DBpedia kwa lugha ya Kiamhari. Tunapanua Mfumo wa Uchimbaji wa DBpedia (DEF) kwa vipengele vya uchakataji mahususi vya Kiamhari, ikiwa ni pamoja na kichanganuzi cha tarehe za Ethiopia, kigeuzi cha kalenda ya Ethiopia–Gregorian, na kigeuzi cha nambari za Kiarabu–Ge'ez, kuwezesha uchimbaji uliopangwa kutoka Wikipedia ya Kiamhari.

2. Rasilimali za uoanishaji za Kiamhari. Tunaunda faili za uoanishaji mahususi kwa Kiamhari ndani ya mfumo wa uoanishaji wa DBpedia ili kuoanisha sifa za violezo vya Wikipedia ya Kiamhari na sifa za ontolojia ya DBpedia na kuwezesha uchimbaji unaotegemea uoanishaji.

3. Otomatiki kwa uoanishaji na upatanishi wa ontolojia. Tunachunguza otomatiki kwa uoanishaji kutoka kiolezo hadi ontolojia kwa kutathmini tafsiri ya NLLB-200 ya zero-shot kwa sifa za kisanduku cha maelezo cha Kiamhari na kupima benchmark visimbaji vya lugha nyingi kwa upatanishi wa ontolojia.

4. Rasilimali wazi na miundombinu kwa ajili ya DBpedia ya Kiamhari. Tunatoa grafu ya maarifa ya DBpedia ya Kiamhari iliyochimbwa na rasilimali saidizi kupitia miundombinu ya umma, ikijumuisha tovuti hai, mkusanyiko wa DBpedia Databus, kituo cha mwisho cha hoja cha Tentris, mitiririko ya kazi ya otomatiki, nyaraka, na toleo lililohifadhiwa kwenye Zenodo. Jedwali 1 linafupisha rasilimali na miundombinu ya Sura ya DBpedia ya Kiamhari,

p03-01.png

Kielelezo cha 2: Picha hii inawasilisha sehemu ya utatu uliochimbwa kutoka DBpedia ya Kiamhari, ikitoa ufahamu kuhusu ukweli katika KG. Yaliyoangaziwa ni ukweli kuhusu Ethiopia, kama vile sarafu yake (Birr), aina ya serikali (jamhuri ya shirikisho), nafasi ya idadi ya watu duniani (ya 13), na mji mkuu (Addis Ababa, ulioanzishwa mwaka 1885). Pamoja na taarifa za kihistoria kuhusu Mfalme Menelik II (mmoja wa wafalme wa wafalme katika historia ya Ethiopia), ikijumuisha mke wake Etege Tayitu Bitul, binti wa Malkia Zewditu, na tarehe zake za kuzaliwa na kifo.

## 2. Kazi Zinazohusiana

Katika miongo miwili iliyopita, utandawazi wa DBpedia umepanuka kupitia uundaji wa sura mahususi za lugha, zikiwemo Kiarabu, Kikorea, na Kigiriki, ili kushughulikia changamoto za kipekee za kiisimu na kimuundo za kila lugha.

Al-Feel (Al-Feel, 2015) anaelezea uundaji wa toleo la data iliyounganishwa na iliyopangwa ya Wikipedia ya Kiarabu. Wanasisitiza umuhimu wa ushirikishwaji wa jamii, juhudi za ujanibishaji, na dira ya muda mrefu ili kusaidia lugha ya Kiarabu katika akili unde na matumizi yanayotegemea maarifa. Kim et al. (Kim et al., 2010) wanajadili juhudi zao za kuimarisha toleo la Kikorea la DBpedia na wanapendekeza mbinu za kurutubisha Wikipedia ya Kikorea kwa kutumia data kutoka DBpedia. Kazi yao inalenga hasa kuboresha mfumo wa uchimbaji ili kushughulikia vyema herufi zisizo za Kilatini, hasa Kikorea, kwa kuanzisha mfumo wa programu-jalizi ulioboreshwa kwa uchimbaji mahususi wa lugha. Uboreshaji huu ulisababisha ongezeko kubwa la kiasi cha data iliyopangwa iliyochimbwa kutoka Wikipedia ya Kikorea. Zaidi ya hayo, wanachunguza tafsiri ya kiotomatiki ya data ya sanduku la maelezo kutoka Wikipedia ya Kiingereza hadi Kikorea, wakilenga kushughulikia tofauti za taarifa na kurutubisha maudhui ya Wikipedia ya Kikorea.

p03-02.png

Jedwali la 1: Rasilimali za umma na miundombinu kwa sura ya DBpedia ya Kiamhari.

Makala hiyo pia inatanguliza OntoCloud, ontolojia iliyoundwa ili kupanga na kuoanisha kwa ufanisi violezo vya visanduku vya maelezo na sifa zake, kuwezesha usawazishaji bora na ujumuishaji wa taarifa katika matoleo mbalimbali ya lugha ya Wikipedia. Kwa Kigiriki, Kontokostas et al. (Kontokostas et al., 2012) walibadilisha mfumo wa DBpedia ili kuunga mkono lugha ya Kigiriki. Wanazingatia kuwezesha Vitambulisho vya Rasilimali vya Kimataifa (IRIs) vinavyoruhusu herufi za Kigiriki kutumika moja kwa moja katika URI za rasilimali. Walitengeneza vichimbuaji vipya vilivyolengwa kwa Wikipedia ya Kigiriki ili kushughulikia masuala ya uoanishaji wa violezo na usawazishaji wa maudhui.

## 3. Changamoto katika Kujenga Sura ya DBpedia ya Kiamhari

Mfumo wa uchimbaji hujenga sura za lugha kupitia njia mbili za kukamilishana: uchimbaji unaotegemea uoanishaji, ambao hubadilisha vigezo vya visanduku vya maelezo kuwa utatu wa RDF kwa kutumia uoanishaji ulioandikwa na jamii, na uchimbaji ghafi, ambao huchimba maudhui yaliyopangwa nusu kutoka kwa maandishi ya makala. Kivitendo, utatu mwingi wenye usahihi wa juu hutoka kwenye njia inayotegemea uoanishaji; kwa hiyo, mkengeuko wowote kati ya matumizi ya visanduku vya maelezo vya ukurasa na vipimo vya violezo/uoanishaji husababisha kushindwa. Vivyo hivyo, uumbizaji mahususi wa lugha (kwa mfano, kalenda, nambari) ambao vichanganuzi haviwezi kuusawazisha utaacha ukweli au kuanzisha thamani batili. Changamoto zifuatazo zinaeleza jinsi njia hizi za kushindwa zinavyojitokeza kwa Kiamhari.

## 3.1. Kutopatana katika Visanduku vya Maelezo vya Wikipedia

Changamoto kubwa ni kutopatana kati ya sifa za kiolezo cha kisanduku cha maelezo cha Wikipedia na matumizi yake kwenye kurasa za Wikipedia ya Kiamhari. Kutolingana huku kunaathiri moja kwa moja ubora na ufunikaji wa utatu tunaoweza kutoa kupitia uoanishaji. Kutopatana kati ya muundo wa kiolezo na matumizi ya ukurasa ni suala linalojulikana katika mifumo ya uchimbaji inayotegemea Wikipedia (Morsey et al., 2012).

Kesi ya 1 (sifa iliyopitwa na wakati kwenye ukurasa). Baada ya sasisho la kiolezo, kigezo na lebo ya HTML vinasasishwa, lakini mfano wa ukurasa bado unarejelea jina la sifa la awali; kwa hiyo kigezo hakionyeshwi kwenye kisanduku cha maelezo, na kichimbaji kinachotegemea uoanishaji hakirudishi utatu wowote.

Kesi ya 2 (kutolingana ndani ya lebo za kujumuisha). Jina la kigezo cha kiolezo na matumizi ya ukurasa yamesasishwa kwa usahihi, lakini lebo ya ndani inayohusiana ndani ya kiolezo bado inatumia lebo ya zamani. Ijapokuwa kiolezo na ukurasa vinaonekana kuwa sahihi, lebo ya kujumuisha iliyopitwa na wakati inazuia utoaji, hivyo kichimbuzi hakioni kamwe thamani, na hakuna utatu unaozalishwa. Kinyume chake, vigezo ambavyo tayari vimepatanishwa na ufafanuzi wa kiolezo huonyeshwa na huchimbwa, na kwa kawaida hufanya tatizo hili kuwa gumu kugundua kiotomatiki.

Katika uchambuzi wa awali katika kurasa nyingi za Wikipedia ya Kiamhari, matukio yanayojirudia ya kutopatana kama haya yalitambuliwa. Kwa sababu kila kutopatana kunakandamiza utatu wote kwa uga ulioathirika, hata idadi ndogo ya kesi hutoa upotevu usio na uwiano wa maarifa yaliyochimbuliwa. Aidha, kutafuta na kurekebisha kutopatana kama huku kunahitaji uhariri wa mikono wa kiwango cha ukurasa au kiwango cha kiolezo, kazi ya matengenezo yenye kuchosha na kuchukua muda kwa jamii za lugha yenye rasilimali chache (Nigatu et al., 2024).

Tulishughulikia kutopatana kwa (i) kusahihisha moja kwa moja kurasa zilizoathirika na (ii) kuongeza uelekezaji/lakabu katika ufafanuzi wa kiolezo ili kuhifadhi majina ya vigezo vya zamani. Ingawa ni yenye ufanisi, njia zote mbili zinatumia muda mwingi na haziwezi kupanuliwa.

## 3.2. Changamoto maalum za lugha

Zaidi ya masuala ya kimuundo, Kiamhari huleta matatizo ya usawazishaji mahususi ya lugha kwa tarehe na nambari.

Changamoto kuu katika kutoa data iliyopangwa kutoka Wikipedia ya Kiamhari inatokana na tofauti kati ya kalenda ya Ethiopia na Gregorian. Kalenda ya Ethiopia ina miezi 13 (miezi 12 ya siku 30 na mwezi mfupi wa 13 wa siku 5 au 6), ilhali kalenda ya Gregorian inafuata muundo wa miezi 12 wenye urefu wa miezi unaobadilika. Kwa sababu hiyo, tarehe zinazoonekana katika visanduku vya maelezo huenda zisilingane na matarajio ya Gregorian; kwa mfano, thamani kama 1.13.2017 ni sahihi kisintaksia katika kalenda ya Ethiopia lakini si sahihi chini ya makubaliano ya Gregorian. Kwa hiyo, vichanganuzi vilivyoundwa kwa ajili ya miundo ya tarehe ya Gregorian hushindwa vinapokumbana na mwezi wa 13. Zaidi ya hayo, Mwaka Mpya wa Ethiopia (Meskerem 1) hutokea Septemba 11 (au Septemba 12 katika miaka mirefu ya Gregorian), na hivyo kubadilisha upatanishi wa muda wa matukio katika mifumo hiyo miwili (Tamrat, 2008). Tofauti hizi za kimuundo huchanganya uchanganuzi na usawazishaji wa kiotomatiki wa thamani za tarehe ndani ya Mfumo wa Uchimbaji wa DBpedia, ambao huchukulia miundo ya tarehe ya Gregorian.

Changamoto nyingine inahusu uwakilishi wa namba kwa kutumia nambari za Ge'ez. Tofauti na mfumo wa desimali wa kimahali unaotumika katika nambari za Kiarabu, mfumo wa nambari za Ge'ez unachanganya alama za kujumlisha na za kuzidisha, ambapo viashirio kama vile ፻ (100) na ፼ (10,000) hufanya kazi kama vizidishi vya ngazi mbalimbali ndani ya usemi wa namba. Kwa hiyo, namba kama vile ፯፻፷፭፼፵፫፻፳፩ haiwezi kufasiriwa kupitia uoanishaji rahisi wa vipashio msingi au uchanganuzi wa kimahali. Badala yake, muundo wa namba hiyo husimba mahusiano ya kuzidisha yaliyopachikwa ndani ambayo ni lazima yatatuliwe ili kupata thamani ya namba inayolingana.

Uwakilishi huu usio wa kimahali unaleta ugumu kwa mifumo ya uchimbaji wa taarifa iliyoundwa kwa ajili ya lugha zinazotumia nambari za Kiarabu, ikihitaji mikakati maalumu ya uchanganuzi ili kufasiri misemo ya namba katika Wikipedia ya Kiamhari kwa usahihi. Tofauti zote za kalenda na nambari zinaonyesha jinsi mazoea mahususi ya lugha yanavyoleta utata wa ziada wakati wa kurekebisha Mfumo wa Uchimbaji wa DBpedia kwa Kiamhari.

## 4. Sura ya DBpedia ya Kiamhari

Ili kuunda sura ya DBpedia ya Kiamhari, kwanza tulianzisha vichimbaji maalumu na zana za lugha. Tulibadili kichimbaji kinachotegemea uoanishaji ili kuchakata hati ya Kiethiopia ya Ge'ez na kushughulikia miundo ya kalenda ya Ethiopia (mfano, 2016 ዓ.ም).

Baadaye, tulisasisha seva ya uoanishaji ili kujumuisha viungo vya vihusishi vya Kiamhari–Kiingereza kwa ontolojia za msingi kama vile dbo:Person, dbo:Place, na dbo:Event. Kwa mfano, tunaoanisha sifa ya sanduku la maelezo la Kiamhari የተወለዱበት ቀን (tarehe ya kuzaliwa) na dbo:birthDate. Hii inahakikisha kwamba thamani za sanduku la maelezo zenye usahihi wa juu zinabadilishwa kwa uthabiti kuwa utatu wa RDF.

## 4.1. Kuunda uoanishaji mpya

Katika Wikipedia, masanduku ya maelezo yanawasilisha ukweli muhimu katika muhtasari wa jedwali unaofafanuliwa na violezo (Auer et al., 2007). Kielelezo ?? inaonyesha sanduku la maelezo la Kiamhari kwa Afrika. Tabaka letu la uoanishaji linalinganisha sifa hizo za sanduku la maelezo na sifa za ontolojia ya DBpedia, kuwezesha uchimbaji wa kuaminika, unaozingatia schema.

Ili kutoa data kutoka kwenye kisanduku cha maelezo cha Wikipedia, tuliunda na kuongeza faili mpya za uoanishaji za Kiamhari kwenye wiki ya uoanishaji ya DBpedia kwa mikono. Takwimu za sasa za uoanishaji kwa Kiamhari zimefupishwa katika Jedwali 2.

p05-01.png

Jedwali la 2: Takwimu za uoanishaji kwa Kiamhari (am): asilimia na idadi ya (1) violezo vilivyooanishwa — violezo tofauti vya visanduku vya maelezo vilivyounganishwa na uoanishaji wa DBpedia, (2) sifa zilizooanishwa — vigezo vya kipekee vya kiolezo vilivyopewa sifa za ontolojia, (3) matukio ya kiolezo yaliyooanishwa — jumla ya matumizi ya violezo vilivyooanishwa kwenye kurasa za Wikipedia, na (4) matukio ya sifa yaliyooanishwa — jumla ya matukio ya sifa zilizooanishwa kwenye Wikipedia ya Kiamhari.

Tuliendelea kwa kupanua mfumo kwa ajili ya Kiamhari kwa kusanidi vichimbaji na kuongeza vipengele vya uchanganuzi vinavyozingatia lugha ili kutoa maarifa yaliyopangwa kutoka Wikipedia ya Kiamhari.

## 4.2. Kupanua Mfumo wa Uchimbaji wa DBpedia

Tulipanua Mfumo wa Uchimbaji wa DBpedia (DEF) kwa vichanganuzi vinavyozingatia Kiamhari na tukaongeza vichimbaji vya ziada kwa kurekebisha vipengele kutoka kwenye usanidi wa Kiingereza. Vichimbaji na vichanganuzi hivi vimejumuishwa katika usanidi chaguomsingi wa DEF wa Kiamhari.

Kichanganuzi cha GeoCoordinate — hutoa viwianishi vya kijiografia (Auer et al., 2007).

Kichanganuzi cha Tarehe na Saa — husawazisha tarehe/saa kwa ajili ya kuingizwa kwenye KG (Auer et al., 2007).

Uoanishaji wa Vipindi vya Tarehe — hunasa masafa ya muda kwa matukio (Auer et al., 2007).

Kichimbuzi cha Utatuzi wa Maana — huchakata kurasa za utatuzi wa maana (Auer et al., 2007).

Kichimbuzi cha Jinsia — huongeza taarifa za jinsia pale zinapopatikana (Auer et al., 2007).

Kichimbuzi cha Ukurasa wa Nyumbani — huunganisha huluki na tovuti rasmi (Auer et al., 2007).

Kichimbuzi cha Picha — hurejesha picha mwakilishi (Auer et al., 2007).

Kichimbuzi cha Kisanduku cha Maelezo — hubadilisha sehemu za kisanduku cha maelezo kuwa utatu (Auer et al., 2007).

Kichimbuzi cha Dhana za Mada — hutambua dhana muhimu (Auer et al., 2007).

Jedwali la 3 linaonyesha idadi ya utatu wa kipekee wa RDF, kichimbuaji kilichotumika, na aina ya data iliyochimbuliwa.

Jedwali la 4 linatoa muhtasari wa jumla wa data iliyochimbuliwa. Data ilichimbuliwa kutoka kwenye nakala kamili ya Wikipedia ya Agosti 8, 2025.

## 4.3. Kushughulikia Tofauti Fiche Mahususi za Kiamhari

Ubadilishaji wa kalenda. Algoriti 1 inaonyesha utaratibu wa ubadilishaji wa tarehe. Inabadilisha tarehe kutoka kalenda ya Kiethiopia (ya Ethiopia) hadi kalenda ya Gregori kwa kutumia utaratibu wa hatua mbili. Kwanza, tarehe ya Kiethiopia inabadilishwa kuwa Nambari ya Siku ya Juliani (JDN), ambayo inawakilisha hesabu endelevu ya siku kutoka sehemu maalum ya marejeleo. Pili, JDN inabadilishwa kuwa tarehe ya Gregori inayolingana.

Ingizo linajumuisha mwaka wa Kiethiopia Y<sub>e</sub>, mwezi M<sub>e</sub>, na siku D<sub>e</sub>, ambapo 1 ≤ M<sub>e</sub> ≤ 13. Katika kalenda ya Kiethiopia, miezi kumi na miwili ya kwanza kila moja ina siku 30, wakati mwezi wa kumi na tatu (Pagume) una siku tano katika miaka ya kawaida na siku sita katika miaka mirefu.

p06-01.png

Jedwali la 3: Muhtasari wa vichimbaji na idadi ya utatu wa kipekee.

p06-02.png

Jedwali la 4: Muhtasari wa grafu (picha ya DBpedia ya Kiamhari; uchimbaji unaotegemea nakala kamili). "Wastani wa digrii ya nje (IRI pekee)" haujumuishi vitu halisi.

Algoriti huanza kwa kufafanua enzi ya Kiethiopia E<sub>0</sub>, ambayo inalingana na Nambari ya Siku ya Juliani ya siku ya kwanza ya kalenda ya Kiethiopia (1 Meskerem 1). Pia inafafanua kazi ya mwaka mrefu IsLeap(Y<sub>e</sub>), ambapo mwaka unachukuliwa kuwa mwaka mrefu ikiwa (Y<sub>e</sub> + 1) mod 4 = 0. Hii huamua ikiwa Pagume ina siku tano au sita.

Kabla ya kufanya ubadilishaji, algoriti inathibitisha kuwa tarehe ya kuingiza ni halali. Ikiwa mwezi ni Pagume (M<sub>e</sub> = 13) na siku inazidi idadi ya juu zaidi ya siku zinazoruhusiwa katika mwezi huo (tano au sita kutegemea mwaka mrefu), algoriti inarudisha matokeo batili.

Tarehe ya Kiethiopia kisha inabadilishwa kuwa Nambari ya Siku ya Juliani kwa kukokotoa jumla ya idadi ya siku ambazo zimepita tangu enzi ya Kiethiopia. Hesabu hii inajumuisha siku zilizochangiwa na miaka iliyopita, siku za ziada za miaka mirefu, miezi iliyokamilika katika mwaka wa sasa, na siku ya sasa ndani ya mwezi.

Mara tu Nambari ya Siku ya Juliani inapopatikana, algoriti inaibadilisha kuwa tarehe ya Kigregori kwa kutumia mbinu ya Fliegel–Van Flandern (Fliegel na Van Flandern, 1968). Utaratibu huu wa kihesabu unatoa mwaka, mwezi, na siku ya Kigregori kupitia mfuatano wa shughuli za nambari kamili kulingana na JDN.

Hatimaye, algoriti inarudisha tarehe ya Kigregori inayolingana (Y<sub>g</sub>, M<sub>g</sub>, D<sub>g</sub>).

p06-03.png

Ubadilishaji wa nambari. Algoriti 2 hubadilisha mfuatano wa vipashio msingi vya nambari za Ge'ez kuwa thamani ya nambari ya Kiarabu kwa kufasiri muundo wa kuzidisha wa mfumo wa nambari za Ge'ez. Ingizo ni safu ya vipashio msingi A, ambapo kila kipashio msingi tayari kimeoanishwa na thamani yake kamili inayolingana. Algoriti pia inafafanua seti ya viashiria vya kuzidisha M = {100, 10000}, ambavyo vinawakilisha nambari maalum za Ge'ez zinazotumika kuashiria mamia na makumi elfu.

Ubadilishaji unafanywa na kazi ya kujirudia Calc(start, end), ambayo inatathmini thamani ya nambari inayowakilishwa na mfuatano mdogo wa vipashio msingi kati ya fahirisi start na end. Ikiwa mfuatano mdogo ni tupu, kazi inarudisha None. Ikiwa mfuatano mdogo una kipashio msingi kimoja tu, thamani ya kipashio msingi hicho inarudishwa moja kwa moja.

Kwa mifuatano mirefu, algoriti kwanza inachunguza safu ya vipashio msingi kutoka kulia kwenda kushoto ili kutambua fahirisi zinazolingana na alama za kuzidisha (yaani, vipashio msingi ambavyo thamani yake iko katika M). Vizidishi hivi hufanya kama vitenganishi vya kimuundo katika mfumo wa nambari za Ge'ez.

Kwa kila nafasi ya kizidishi i, mfuatano hugawanywa katika sehemu ya kushoto na sehemu ya kulia. Sehemu ya kushoto inawakilisha mgawo unaozidisha thamani ya kizidishi, huku sehemu ya kulia inawakilisha salio la namba. Algoriti hutathmini sehemu zote mbili kwa kurudia kwa kutumia Calc. Ikiwa sehemu ya kushoto haipo, chaguo-msingi ni 1, ikionyesha kizidishi kisicho wazi katika vielezi kama vile "×100". Ikiwa sehemu ya kulia haipo, chaguo-msingi ni 0.

Ili kuhakikisha muundo sahihi wa namba, algoriti huthibitisha kwamba mgawo unaotangulia kizidishi hauzidi kizidishi chenyewe. Hasa, ikiwa kizidishi ni 100, thamani ya kushoto lazima iwe chini ya 100, na ikiwa kizidishi ni 10000, thamani ya kushoto lazima iwe chini ya 10000. Ikiwa hali hii inakiukwa, algoriti inarudisha None, ikionyesha umbo batili la nambari.

Ikiwa muundo wa kizidishi ni halali, thamani ya nambari inakokotolewa kama thamani ya kizidishi ikizidishwa kwa mgawo wa kushoto, ikijumlishwa na thamani ya mfuatano mdogo wa kulia. Ikiwa hakuna vipashio msingi vya kizidishi vinavyopatikana katika masafa, mfuatano unafasiriwa kama nambari ya kijumlishi pekee, na matokeo yanapatikana kwa kujumlisha thamani zote za vipashio msingi.

Utaratibu huu wa kujirudia unaruhusu algoriti kutathmini kwa usahihi aina zote mbili za kijumlishi rahisi na za kizidishi changamani katika mfumo wa nambari wa Ge'ez.

Algoriti 2 Ubadilishaji wa Nambari za Ge'ez kuwa za Kiarabu

p07-03.png

## 5. Uotomatiki

Lengo la sehemu hii ni kuchunguza ikiwa modeli za lugha za hali ya juu zinaweza kusaidia katika kuunda sura mpya za DBpedia kwa lugha zenye rasilimali chache. Badala ya kufanya mchakato kuwa wa kiotomatiki kikamilifu, lengo letu ni kutathmini jinsi modeli hizi zinavyoweza kusaidia kwa uaminifu kazi muhimu katika mtiririko wa kazi wa uoanishaji wa DBpedia, hasa tafsiri ya sifa za kiolezo na upatanishaji wa sifa za ontolojia. Tunachunguza uoanishaji unaotegemea tafsiri kwa kutumia modeli ya tafsiri ya mashine ya lugha nyingi na Uoanishaji wa Sifa za Ontolojia kwa kutumia visimbaji. Kupitia uchunguzi huu, tunalenga kuelewa uwezo na vikwazo vya modeli za lugha za sasa.

## 5.1. Tafsiri ya Sifa za Kiolezo

Kuunda sura mpya ya DBpedia kunahitaji kujenga uoanishaji wa kiolezo unaounganisha sifa za kisanduku cha maelezo na sifa za ontolojia ya DBpedia. Hata hivyo, kuandika uoanishaji huu kwa mikono kunachukua muda na kukabiliwa na makosa, hasa kwa lugha zenye rasilimali chache kama vile Kiamhari, ambapo ushiriki wa jamii ni mdogo na wachangiaji wataalamu ni haba. Ili kupunguza juhudi za mikono, tulichunguza uendeshaji otomatiki unaotegemea tafsiri kwa ajili ya kuzalisha watahiniwa wa sifa za kiolezo cha Kiamhari.

Kazi hii ilitumia NLLB-200 (Hakuna Lugha Inayoachwa Nyuma), modeli ya tafsiri ya mashine ya neva ya lugha nyingi (Team et al., 2022). NLLB-200 ilichaguliwa kwa sababu ya usaidizi wake wa moja kwa moja kwa Kiamhari na upatikanaji wake wazi, kuwezesha mfumo wa utendaji wa DBpedia unaofaa na unaoweza kurudiwa. Ikilinganishwa na baseline nyingine za MT za Kiamhari zinazopatikana kwa umma, imeonyesha utendaji imara zaidi katika tathmini za awali (Alemayehu et al., 2024; Nigatu et al., 2025; Belay et al., 2022).

Mpangilio wa Majaribio. Tulikusanya seti ya majaribio ya sifa za kiolezo cha kisanduku cha maelezo kwa kuchagua violezo 10 vya Wikipedia vinavyotumika sana (k.m., Person, Continents, Kings), kila kimoja kikiwa na vigezo 25–96. Kila sifa ilitafsiriwa kwa Kiamhari kwa kujitegemea na wafafanuzi watatu. Upatanifu baina ya wafafanuzi, uliopimwa kwa kutumia kappa ya Fleiss (Fleiss, 1971), ulikuwa κ = 0.73. Kwa tafsiri rejea ya mwisho, tulitumia upigaji kura wa wengi: ikiwa wafafanuzi wawili au watatu walitoa tafsiri sawa, toleo hilo lilichaguliwa; ikiwa wote watatu walitofautiana, mfafanuzi wa nne aliamua. Majina ya sifa za Kiingereza pia yalitafsiriwa kwa Kiamhari kwa kutumia NLLB-200 katika mazingira ya zero-shot.

Matokeo. Tunapima ubora wa tafsiri kwa kutumia vipimo sanifu BLEU (Papineni et al., 2002), METEOR (Banerjee and Lavie, 2005), ChrF++ (Popović, 2015), TER (Snover et al., 2009). Modeli ya NLLB-200 ya zero-shot ilipata alama zifuatazo: BLEU 45.31, chrF++ 73.13, TER 45.58, na METEOR 39.55. Matokeo haya yanaonyesha kuwa modeli inanasa uaminifu mkubwa wa msamiati na semantiki kwa Kiamhari katika hali ya rasilimali chache.

Uchambuzi wa makosa. Licha ya alama za kutia moyo, uhariri wa baada ya tafsiri unahitajika kabla ya kuunganisha tafsiri kwenye faili za uoanishaji. Masuala ya kawaida yanajumuisha:

Upotevu wa muktadha: istilahi za uhusiano zilitafsiriwa kihalisi mno.

Kutopatana kwa istilahi: misemo tofauti ya dhana ileile katika violezo.

Istilahi za kiufundi: istilahi za kikoa zinazopaswa kubaki bila kubadilika.

Mabadiliko ya uumbizaji: tofauti za kimuundo zinazovunja sintaksi ya uoanishaji.

## 5.2. Upatanishi wa Kiotomatiki wa Sifa za Ontolojia kwa Kiamhari

Katika sehemu iliyotangulia, tulichunguza uendeshaji otomatiki wa hatua ya uoanishaji wa violezo kwa kutumia modeli ya tafsiri ili kupatanisha sehemu za violezo vya Kiamhari na zile zinazolingana kwa Kiingereza. Kifungu hiki kinashughulikia hatua inayofuata: upatanishi wa ontolojia. Kwa mahususi, baada ya kuoanisha sehemu ya kiolezo cha Kiamhari kama vile "የትውልድ ቀን" (yetiwilidi k'eni, "tarehe ya kuzaliwa") na sehemu ya kiolezo cha Kiingereza dateOfBirth, hatua inayofuata ni kukabidhi sifa sahihi ya ontolojia ya DBpedia (k.m., dbo:birthDate). Kwa sababu Kiamhari ni lugha yenye rasilimali chache, kufanya upatanishi wa ontolojia kwa mikono kunachukua muda mwingi na kunakabiliwa na kutopatana. Kwa hiyo, tunachunguza ikiwa visimbaji vilivyofunzwa awali vya lugha nyingi vinaweza kupatanisha kiotomatiki sifa za violezo vya Kiamhari na sifa za ontolojia ya DBpedia.

Kirasmi, tukiwa tumepewa sifa ya kiolezo kama vile "የመንግስት ዓይነት" (yemenigisiti 'ayineti), ikimaanisha "aina ya serikali" ndani ya darasa la Nchi, kazi ni kutabiri sifa sahihi ya ontolojia ya DBpedia (k.m., dbo:governmentType) kutoka kwenye seti ya sifa za ontolojia zinazowezekana. Tunaunda tatizo hili kama kazi ya kuorodhesha juu ya seti ya sifa za ontolojia.

Ili kushughulikia hili, tunatengeneza modeli ya upatanishi wa ontolojia kama tatizo la urejeshaji. Kila sifa ya kiolezo cha Kiamhari inawakilishwa kama kauli ya msingi ya kimaandishi inayofahamu darasa, huku kila sifa ya ontolojia ya DBpedia inayotarajiwa ikiwakilishwa na maandishi yake ya sifa. Modeli za upachikaji sentensi zinafunzwa kwa kutumia lengo la utofautishaji (MultipleNegativesRankingLoss) ili jozi sahihi za kauli ya msingi–sifa ziwekwe karibu pamoja katika nafasi ya upachikaji, huku sifa nyingine katika kundi zikifanya kazi kama hasi. Wakati wa makisio, tunasimba kila kauli ya msingi na sifa zote za ontolojia zinazotarajiwa, kukokotoa alama za ufanano wa kosini, na kupanga sifa za ontolojia kwa kila mfano wa jaribio.

Tunaunda seti ya data ya uoanishaji wa sifa za Kiamhari inayotokana na rasilimali ya Uoanishaji wa Kiamhari na kuihifadhi katika umbizo la JSONL lenye jozi za kauli ya msingi na property_text. Jozi zilizorudiwa zinaondolewa kabla ya mafunzo na tathmini. Majaribio yanatumia migawanyo iliyofafanuliwa awali ya mafunzo, uthibitishaji, na majaribio; takwimu za muhtasari zinaripotiwa katika Jedwali 5.

p08-01.png

Jedwali 5: Takwimu za seti ya data.

Tulichagua visimbaji vitatu vilivyofunzwa awali vya lugha nyingi vyenye uthibitisho wa usaidizi wa Kiamhari. Yaani, Afro-XLM-R Base, (Alabi et al., 2022), XLM-R Base (Conneau et al., 2019) na mBERT(iliyoboreshwa kwa Kiamhari) Adelani (2021). Tofauti na benchmark za jumla za lugha nyingi, modeli hizi ama zinajumuisha mafunzo ya awali ya Kiamhari au urekebishaji wa Kiamhari

Mafunzo na tathmini vilifanywa kwenye GPU moja ya NVIDIA GeForce RTX 3090 (24GB) yenye usaidizi wa CUDA 12.6. Mfumo ulikuwa na RAM ya 64GB na uliendesha Ubuntu 22.04 LTS. Vigezo vya juu vimefupishwa katika Jedwali 6.

Tunaripoti utendaji wa cheo cha zero-shot na ulioboreshwa kwa kutumia usahihi wa Top-k, Wastani wa Kinyume cha Cheo (MRR), na Wastani wa Cheo; hapa, MRR ni wastani wa kinyume cha cheo cha sifa sahihi (juu ni bora), na Wastani wa Cheo ni wastani wa nafasi ya cheo cha sifa sahihi (chini ni bora). Matokeo yanaelezwa kwa ufupi katika 7.

Utendaji wa zero-shot ni wa chini sana, ukionyesha kwamba upatanishi wa sifa hauwezi kutatuliwa bila uboreshaji, hata kwa visimbaji vikubwa vya lugha nyingi.

p09-01.png

Jedwali la 6: Usanidi wa mafunzo.

p09-02.png

Jedwali la 7: Utendaji wa uoanishaji wa ontolojia: zero-shot dhidi ya iliyoboreshwa. Utendaji wa zero-shot ni wa chini sana, ikionyesha kuwa uboreshaji ni muhimu kwa matokeo bora. (Chini ni bora kwa Wastani wa Cheo.)

Uboreshaji unaboresha utendaji kwa kiasi kikubwa, huku Afro-XLM-R ikijifunza semantiki za sifa zilizo na masharti ya darasa kwa ufanisi na kufikia zaidi ya 89% ya usahihi wa Top-5, na kuifanya kuwa mgombea imara kwa uanzishaji wa DBpedia ya Kiamhari. Kwa ujumla, uboreshaji wa visimbaji vilivyofunzwa awali huwezesha upatanishi sahihi na unaoweza kupanuka wa ontolojia ya DBpedia kwa Kiamhari. Hii pia ni ushahidi wa ukweli kwamba kuunganisha LLM kunaweza kusaidia kuboresha seti za data za lugha yenye rasilimali chache. Lengo la sehemu hii ni kuchunguza ikiwa modeli za lugha za kisasa zinaweza kusaidia katika kuunda sura mpya za DBpedia kwa lugha zenye rasilimali chache. Badala ya kufanya mchakato kuwa wa kiotomatiki kikamilifu, lengo letu ni kutathmini jinsi modeli hizi zinavyoweza kusaidia kwa uaminifu kazi muhimu katika mtiririko wa kazi wa uoanishaji wa DBpedia, hasa tafsiri ya sifa za kiolezo na upatanishi wa sifa za ontolojia. Tunachunguza uoanishaji unaotegemea tafsiri kwa kutumia modeli ya tafsiri ya mashine ya lugha nyingi na Uoanishaji wa Sifa za Ontolojia kwa kutumia visimbaji. Kupitia uchunguzi huu, tunalenga kuelewa uwezo na vikwazo vya modeli za sasa za lugha.

## 6. Hitimisho na Mapendekezo

Kazi hii iliwasilisha sura ya kwanza ya DBpedia ya Kiamhari na kuanzisha zana na mbinu za uchimbaji wa maarifa ulio na muundo katika lugha yenye rasilimali chache. Tulipanua Mfumo wa Uchimbaji wa DBpedia kwa vipengele vinavyotambua Kiamhari, ikiwa ni pamoja na ubadilishaji wa kalenda ya Ethiopia na usawazishaji wa nambari za Ge'ez. Kwa kuongezea, tuliunda uoanishaji wa violezo vya Kiamhari–Kiingereza na kuchunguza uendeshaji otomatiki kwa tafsiri ya violezo na upatanishi wa ontolojia kwa kutumia modeli za tafsiri ya mashine na visimbaji vilivyofunzwa awali vya lugha nyingi. Matokeo yetu yanaonyesha kuwa ingawa modeli za lugha za zero-shot hazitoshi kwa uoanishaji sahihi wa ontolojia, uboreshaji huboresha kwa kiasi kikubwa ubora wa upatanishi, ikionyesha kuwa uendeshaji otomatiki wa kuchagua unaweza kusaidia kwa ufanisi ujenzi wa KG katika mazingira yenye rasilimali chache. Tulitoa utatu 528,370 wa kipekee kutoka Wikipedia ya Kiamhari, tukiandaa msingi wa DBpedia ya Kiamhari. Rasilimali zote zilizotengenezwa katika kazi hii, ikiwa ni pamoja na uoanishaji, vichanganuzi, vichimbaji, na usanidi wa modeli, zimetolewa chini ya leseni huria ili kuhimiza utumiaji tena na mchango wa jamii.

Ingawa kazi hii inaweka msingi wa kiufundi kwa sura ya Kiamhari, uendelevu wake wa muda mrefu unahitaji ushiriki hai wa jamii. Mtiririko wa kazi shirikishi ambapo wataalamu wa kikoa, wachangiaji wa lugha, na watafiti wanashiriki katika mapitio ya uoanishaji na uboreshaji wa ontolojia ni muhimu. Kazi ya baadaye inapaswa kulenga kuboresha zana za kiotomatiki ili kupunguza juhudi za mikono, hasa kwa uthibitishaji wa uoanishaji na uchimbaji wa nyongeza. Kwa kuwa Kiamhari kinashiriki muundo wa kiisimu na lugha nyingine za Kiethio-Semiti kama vile Kitigrinya na Kitigre, mbinu zilizoanzishwa hapa zinaweza kupanuliwa ili kusaidia sura za ziada za DBpedia katika eneo hilo. Hatimaye, kazi hii inawakilisha hatua muhimu kuelekea kuimarisha ufikiaji na uwakilishaji wa maarifa kwa lugha zenye rasilimali chache kwenye Wavuti ya Semantiki.

## 7. Shukrani

Kazi hii imeungwa mkono na Wizara ya Shirikisho ya Utafiti, Teknolojia na Anga ya Ujerumani (BMFTR) ndani ya mradi wa KI-Akademie OWL chini ya ruzuku namba 16IS24057B, na Wizara ya Utamaduni na Sayansi ya North Rhine-Westphalia (MKW NRW) ndani ya mradi wa SAIL chini ya ruzuku namba NW21-059D. Kazi hii pia inaungwa mkono na Shirika la Utafiti la Ujerumani (DFG) muungano wa NFDI4DataScience (NFDI4DS) chini ya Ruzuku Namba 460234259.

Tunawashukuru jamii ya DBpedia kwa msaada na mwongozo wao, na mpango wa Google Summer of Code (GSoC) kwa kuwezesha michango kwa mradi wa DBpedia wa Kiamhari.

## Maelezo

1 https://github.com/dbpedia/extraction-framework

## 8. Marejeo

Samuael Adnew and Paul Pu Liang. 2024. Semantically corrected amharic automatic speech recognition.

H. Al-Feel. 2015. The roadmap for the arabic chapter of dbpedia. In Proceedings. Available at: https://api.semanticscholar.org/Cor-pusID:207984981.

Haytham Al-Feel. 2013. A step towards the arabic dbpedia. International Journal of Computer Applications, 80(3).

Jesujoba O. Alabi, David Ifeoluwa Adelani, Marius Mosbach, and Dietrich Klakow. 2022. Adapting pre-trained language models to African languages via multilingual adaptive fine-tuning. In Proceedings of the 29th International Conference on Computational Linguistics, pages 4336–4349, Gyeongju, Republic of Korea. International Committee on Computational Linguistics.

Hizkiel Mitiku Alemayehu, Hamada M Zahera, and Axel-Cyrille Ngonga Ngomo. 2024. Error analysis of multilingual language models in machine translation: A case study of English-Amharic translation. In Proceedings of the 2024 Conference on Empirical Methods in Natural Language Processing, pages 19758–19768, Miami, Florida, USA. Association for Computational Linguistics.

S. Auer, C. Bizer, G. Kobilarov, J. Lehmann, R. Cyganiak, and Z. Ives. 2007. Dbpedia: A nucleus for a web of open data. In The Semantic Web, volume 4825 of Lecture Notes in Computer Science, pages 722–735, Berlin/Heidelberg. Springer.

Satanjeev Banerjee and Alon Lavie. 2005. METEOR: An automatic metric for MT evaluation with improved correlation with human judgments. In Proceedings of the ACL Workshop on Intrinsic and Extrinsic Evaluation Measures for Machine Translation and/or Summarization, pages 65–72, Ann Arbor, Michigan. Association for Computational Linguistics.

Tadesse Destaw Belay, Atnafu Lambebo Tonja, Olga Kolesnikova, Seid Muhie Yimam, Abinew Ali Ayele, Silesh Bogale Haile, Grigori Sidorov, and Alexander Gelbukh. 2022. The effect of normalization for bi-directional amharic-english neural machine translation.

Elena Cabrio, Serena Villata, and Fabien Gandon. 2014. Classifying inconsistencies in dbpedia language specific chapters. In LREC, pages 1443–1450. Citeseer.

Dawit Chali and Peter Parapatics. 2023. Language policy and practices in an ethiopian university towards multilingualism. Languages, 9(6):198.

Julien Cojan, Elena Cabrio, and Fabien Gandon. 2013. Filling the gaps among dbpedia multilingual chapters for question answering. In Proceedings of the 5th Annual ACM Web Science Conference, pages 33–42.

Alexis Conneau, Kartikay Khandelwal, Naman Goyal, Vishrav Chaudhary, Guillaume Wenzek, Francisco Guzmán, Edouard Grave, Myle Ott, Luke Zettlemoyer, and Veselin Stoyanov. 2019. Unsupervised cross-lingual representation learning at scale. CoRR, abs/1911.02116.

Peter T. Daniels and William Bright, editors. 1996. The World's Writing Systems. Oxford University Press, Oxford.

Encyclopaedia Britannica. 2024. Amharic language.

Joseph L Fleiss. 1971. Measuring nominal scale agreement among many raters. Psychological Bulletin, 76(5):378–382.

Henry F. Fliegel and Thomas C. Van Flandern. 1968. A machine algorithm for processing calendar dates. Communications of the ACM, 11(10):657.

Grover Hudson. 2013. Northeast African Semitic: Lexical Comparisons and Analysis, volume 26 of Porta Linguarum Orientalium. Harrassowitz Verlag, Wiesbaden.

E. K. Kim, M. Weidl, K. S. Choi, and S. Auer. 2010. Towards a korean dbpedia and an approach for complementing the korean wikipedia based on dbpedia. In Proceedings of the 5th Open Knowledge Conference (OKCon 2010), CEUR Workshop Proceedings, pages 12–21.

D. Kontokostas, C. Bratsas, S. Auer, S. Hellmann, I. Antoniou, and G. Metakides. 2012. Internationalization of linked data: The case of the greek dbpedia edition. Journal of Web Semantics, 15:51–61.

Jens Lehmann, Robert Isele, Max Jakob, Anja Jentzsch, Dimitris Kontokostas, Pablo N Mendes, Sebastian Hellmann, Mohamed Morsey, Patrick Van Kleef, Sören Auer, et al. 2015. Dbpedia–a large-scale, multilingual knowledge base extracted from wikipedia. Semantic web, 6(2):167–195.

Mohamed Morsey, Jens Lehmann, Sören Auer, Claus Stadler, and Sebastian Hellmann. 2012. Dbpedia and the live extraction of structured data from wikipedia. Program, 46(2):157–181.

Hellina Hailu Nigatu, John Canny, and Sarah Chasins. 2024. Low-resourced languages and online knowledge repositories: A need-finding study. pages 1–21.

Hellina Hailu Nigatu, Atnafu Lambebo Tonja, Henok Biadglign Ademtew, Hizkel Mitiku Alemayehu, Negasi Haile Abadi, Tadesse Destaw Belay, and Seid Muhie Yimam. 2025. A case against implicit standards: Homophone normalization in machine translation for languages that use the ge'ez script.

Kishore Papineni, Salim Roukos, Todd Ward, and Wei-Jing Zhu. 2002. Bleu: a method for automatic evaluation of machine translation. In Proceedings of the 40th annual meeting of the Association for Computational Linguistics, pages 311–318.

Maja Popović. 2015. chrF: character n-gram F-score for automatic MT evaluation. In Proceedings of the Tenth Workshop on Statistical Machine Translation, pages 392–395, Lisbon, Portugal. Association for Computational Linguistics.

Matthew G Snover, Nitin Madnani, Bonnie Dorr, and Richard Schwartz. 2009. Ter-plus: paraphrase, semantic, and alignment enhancements to translation edit rate. Machine Translation, 23(2):117–127.

T. Tamrat. 2008. Ethiopian calendar & millennia highlights. International Journal of Ethiopian Studies, 3(2):177–188. Available at: http://www.jstor.org/stable/27828897.

NLLB Team, Marta R. Costa-jussà, James Cross, Onur Çelebi, Maha Elbayad, Kenneth Heafield, Kevin Heffernan, Elahe Kalbassi, Janice Lam, Daniel Licht, Jean Maillard, Anna Sun, Skyler Wang, Guillaume Wenzek, Al Youngblood, Bapi Akula, Loic Barrault, Gabriel Mejia Gonzalez, Prangthip Hansanti, John Hoffman, Semarley Jarrett, Kaushik Ram Sadagopan, Dirk Rowe, Shannon Spruit, Chau Tran, Pierre Andrews, Necip Fazil Ayan, Shruti Bhosale, Sergey Edunov, Angela Fan, Cynthia Gao, Vedanuj Goswami, Francisco Guzmán, Philipp Koehn, Alexandre Mourachko, Christophe Ropers, Safiyyah Saleem, Holger Schwenk, and Jeff Wang. 2022. No language left behind: Scaling human-centered machine translation.

Gebremichael Tesfagerish et al. 2022. Amharic-english neural machine translation. Journal of Artificial Intelligence Research.

## 9. Marejeo ya Rasilimali za Lugha

David Ifeoluwa Adelani. 2021. Davlan/bert-base-multilingual-cased-finetuned-amharic. Accessed: 2025-10-24.
