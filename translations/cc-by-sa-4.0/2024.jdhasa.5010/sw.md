> Machine translation (sw) of "Harnessing Google Translations to Develop a Readability Corpus for Sesotho: An Exploratory Study" by Johannes Sibeko, https://upjournals.up.ac.za/index.php/dhasa/article/view/5010, licensed Creative Commons Attribution-ShareAlike 4.0 International (https://creativecommons.org/licenses/by-sa/4.0/). Translation by Ernst van Gassen (Arktos AI Lab), made with open models (fix-qwen3.6-27b, glossary, madlad-7b, opus-mt, qwen3.6-27b); checked against the original by automated review, and sentences with errors were replaced by another open-model translation; not reviewed by a human; changes were made.

## Kutumia Tafsiri za Google Kuunda Korasi ya Usomekaji kwa Sesotho: Utafiti wa Kuchunguza

Johannes Sibeko

**Taasisi**  
Sibeko, Johannes Nelson Mandela University   
Keywords Sesotho; Examination Texts; Machine Translation; Text Readability; Google Translate

## Muhtasari

Makala hii inashughulikia upungufu wa korasi za kiwango cha dhahabu (rejea) zilizoongezewa maelezo kwa tathmini ya usomekaji kwa Sesotho, lugha yenye rasilimali chache. Kama suluhisho, tunapendekeza kutumia maandishi yaliyotafsiriwa ili kujenga korasi iliyowekewa lebo za kusomwa. Hasa, tunachunguza uwezekano wa kutumia Google Translate kutafsiri maandishi kutoka Sesotho hadi Kiingereza na kisha kurekebisha maandishi kwa mikono. Kisha tunathmini ufanisi wa tafsiri za Google kwa kuzilinganisha na toleo lililorekebishwa na binadamu. Tulitumia demo la urahisi wa kusoma la Chuo Kikuu cha Ghent kuchuja viwango vya urahisi wa kusoma vya tafsiri za Google na tafsiri zilizorekebishwa na binadamu. Tafsiri hizo kisha hupimwa kwa kutumia vigezo vitatu vya upimaji, yaani, alama za BLEU, NIST, na RIBES. Matokeo ya tathmini ya tafsiri yanaonyesha kufanana kwa kiasi kikubwa kati ya tafsiri za mashine na maandishi yaliyobadilishwa baadaye na binadamu. Zaidi ya hayo, matokeo ya tathmini ya urahisi wa kusoma na ulinganisho wa sifa za maandishi yanaonyesha kiwango cha juu cha usawa kati ya tafsiri za mashine na maandishi yaliyorekebishwa na binadamu. Matokeo haya yanaonyesha kuwa Tafsiri za Google zinaonyesha matumaini katika kushughulikia changamoto za kukuza seti za data sambamba zilizowekewa lebo za usomekaji katika lugha zenye rasilimali chache kama Sesotho, na kuonyesha uwezo wa kutumia mbinu za tafsiri ya mashine ili kukuza korasi zilizotafsiriwa kwa lugha kama hizo. Tathmini ya Tafsiri za Google katika muktadha wa maandiko ya elimu kwa lugha ya Sesotho na uthibitisho wa uwezekano na uwezo wa kutumia tafsiri za mashine kwa ajili ya kuboresha usomekaji kwa lugha ya Sesotho itasaidia katika juhudi za kuendeleza vipimo vya usomekaji wa maandishi ya Sesotho.

## 1 Utangulizi

Uchunguzi wa viwango vya usomekaji wa maandishi umekuwa mada ya uchunguzi wa kitaalamu kwa zaidi ya karne moja (De Clercq & Hoste 2016, Zamanian & Heydari 2012). Hata hivyo, bado kuna upungufu mkubwa wa utafiti unaohusisha usomekaji wa maandishi katika lugha za asili za Afrika (Sibeko & De Clercq 2023, Sibeko & Van Zaanen 2021). Kusema kwa ufupi, usomekaji unahusu urahisi ambao maandishi fulani yanaweza kusomwa (Dahl 2004).

Vipimo vya usomekaji wa maandishi hutumika kama zana muhimu za kukadiria kiwango cha urahisi unaohusishwa na kusoma maandishi fulani. Makadirio haya yana umuhimu mkubwa, hasa katika kujifunza lugha, ambapo wanafunzi wa lugha wanategemea maandishi yaliyopangwa kwa viwango vyao ili kuongeza uwezo wao wa kusoma (Sibeko 2023). Hivyo, uchunguzi wa vipimo vya usomekaji unachukua umuhimu mkubwa (Collins-Thompson 2014), hasa katika muktadha wa lugha za asili za Afrika. Hii ni muhimu hasa katika mazingira ya kijamii ambapo maandiko ni machache na kuhitaji matumizi upya kwa madhumuni mbalimbali.

Ingawa utafiti uliopo umelenga hasa lugha zenye rasilimali nyingi kama vile Kiingereza, kumekuwa na utafiti wa usomekaji wa maandishi ya Sesotho (Krige & Reid 2017, Reid et al. 2019, Sibanda 2019, 2014). Hata hivyo, tafiti hizi zilitegemea vipimo vya usomekaji wa maandishi ya Kiingereza kwa sababu hakuna vipimo vinavyojulikana vya kupima usomekaji wa maandishi ya Sesotho (Sibeko & Van Zaanen 2021). Ili kukabiliana na ukosefu wa vipimo vya usomekaji, suluhisho moja linalowezekana ni kurekebisha vipimo vya jadi vya usomekaji vilivyopo kwa lugha za asili za Afrika Kusini kama vile Sesotho (Leopeng 2019).

Korasi ya kiwango cha dhahabu yenye viwango wazi vya ugumu wa maandishi inahitajika ili kukuza modeli otomatiki ya usomekaji (Van Oosten et al. 2010, François & Fairon 2012). Kwa kweli, utafiti uliopita umesisitiza umuhimu wa korasi za kiwango cha dhahabu wakati wa kurekebisha vipimo vya usomekaji wa maandishi kutoka kwa lugha zenye rasilimali nyingi kama vile Kiingereza hadi lugha zenye rasilimali chache kama vile Sesotho (Van Oosten & Hoste 2011, François & Fairon 2012, Curto et al. 2014, 2015).

Makala hii ni sehemu ya mradi mkubwa wa utafiti unaolenga kukuza vipimo vya usomekaji kwa lugha ya Sesotho. Ili kufikia lengo hili, tunahitaji korasi sambamba ya kiwango cha dhahabu ya Kiingereza-Sesotho ambayo imeongezewa maelezo kwa viwango vya usomekaji wa maandishi ambayo inaweza kutumika kufundisha modeli za ujifunzaji wa mashine.

Katika utafiti wetu wa makala hii, tuligundua ukosefu wa korasi zilizooanishwa kwa Kiingereza-Kisotho na zilizo na lebo za usomekaji wa maandishi, hivyo kuzuia uundaji wa korasi za kiwango cha dhahabu (Sibeko 2023, uk. 120). Kwa hiyo, kipengele muhimu cha mradi wetu mkubwa wa utafiti kinahusisha maendeleo ya korasi ya usomekaji wa maandishi ya Kiingereza-Kisotho sambamba.

Kwa bahati mbaya, ingawa maandishi yaliyotafsiriwa na kuhaririwa na binadamu yangekuwa bora kwa kuunda korasi sambamba, yanaweza kuwa ghali (Serhani et al. 2011). Kulingana na kikwazo hiki, tunapendekeza mbinu mbadala: matumizi ya matini zilizotafsiriwa ili kupima usomekaji wa matini kwa lugha ya Sesotho.

Kimsingi, pendekezo letu ni kutumia maandishi yaliyotafsiriwa na mashine ili kuanzisha korasi ya kiwango cha dhahabu. Hata hivyo, tunatambua kwamba ufanisi wa kutumia matini zilizotafsiriwa kwa mashine ili kufundisha modeli za kubadilisha vipimo vya kawaida vya usomekaji wa Kiingereza kwa lugha ya Sesotho bado haujulikani. Vilevile, inastahili kuwa alama za kusoma za Kiingereza zihusishwe na alama za kusoma kwenye hati zinazojulikana za Kisotho, hata hivyo, hatuna ufikiaji wa data ya aina hiyo.

Kwa ujumla, makala hii inachunguza uwezekano wa kutumia maandishi ya asili ya Sesotho yaliyotafsiriwa na Google na maandishi ya Kiingereza katika mafunzo ya modeli kwa ajili ya maendeleo ya vipimo vya jadi vya usomekaji katika Sesotho. Ili kufikia hili, makala itafanya yafuatayo:

kuchunguza kufanana kati ya maandishi ya Kiingereza yasiyohaririwa, ambayo yametafsiriwa kwa mashine kutoka lugha ya Sesotho, na maandishi yao ya Kiingereza yaliyohaririwa baadaye na binadamu, na

kuchunguza kama maandishi yaliyochaguliwa ya tafsiri ya mashine yanaonyesha viwango thabiti vya usomekaji wakati yanapolinganishwa na toleo lililohaririwa na binadamu baadaye.

## 1.1 Utafsiri wa Mashine

Tafsiri ya mashine (MT) inahusisha ubadilishaji wa kiotomatiki wa maandishi kutoka lugha moja hadi nyingine. Mifumo ya MT inategemea korasi kubwa zenye jozi za tafsiri kati ya lugha chanzo na lugha lengwa (Tsai 2019). Katika makala hii, tumechagua Google Translate (angalia translate.google.com), moja ya watoa huduma wa tafsiri ya mashine wanaotumika zaidi (Latief et al. 2020).

Ingawa Google Translate inafaidika na korasi kubwa ya maandishi, bado inaweza kufanya makosa ambayo hayatafanywa na watafsiri wa binadamu (Tsai 2019). Kwa hiyo, tafsiri za binadamu zinabaki kuwa sahihi zaidi (Way & Hearne 2011). Kwa hivyo, wakati Google Translate inaendelea kuboresha usahihi wake wa sarufi, usahihi wa tafsiri yake, hasa kwa lugha za Afrika, bado ni wasiwasi (Patil & Davies 2014, Tsai 2019).

Hata hivyo, tafiti kadhaa zimeonyesha umuhimu wa Google Translate kwa kutafsiri maandishi katika maeneo mbalimbali ya utafiti, kama vile afya (Patil & Davies 2014), kujifunza lugha ya kigeni ya Kiingereza (Tsai 2019), kuboresha lugha ya kitaaluma (Groves & Mundt 2015), na kufundisha Kiingereza (Medvedev 2016). Katika makala hii, tunatumia Google Translate kutafsiri maandishi ya uelewa wa kusoma na muhtasari (angalia (Sibeko & Van Zaanen 2022)) ambayo yalichukuliwa kutoka kwenye karatasi za mtihani za zamani; angalia Sibeko & Van Zaanen (2023) kwa muhtasari wa maandishi hayo.

## 1.2 Tathmini ya tafsiri

Makala hii inangazia algoriti tatu za kulinganisha tafsiri za mashine na matoleo yaliyohaririwa baadaye, yaani, alama ya Bilingual Evaluation Understudy (BLEU) (Palotti et al. 2016), alama ya National Institute of Standards and Technology (NIST) (Doddington 2002), na alama ya Rankbased Intuitive Bilingual Evaluation Score (RIBES) Isozaki et al. (2010).

Ni muhimu kuzingatia hapa kwamba algoriti hizi ) ∗ 0.1579] + 3.6365 hazikuundwa kwa ajili ya kulinganisha tafsiri za mashine na tafsiri zilizohaririwa na binadamu, bali badala yake kulinganisha tafsiri za mashine na tafsiri za binadamu. Kwa njia hii, zinafaa zaidi kwa tathmini ya kulinganisha ushabaha wa mifumo tofauti ya tafsiri ya mashine au kulinganisha tafsiri za mashine na tafsiri zilizotengenezwa na watafsiri wa kitaalamu wa binadamu. Kwa mfano, kanuni ya msingi ya alama ya BLEU ni kwamba tafsiri za mashine zinatarajiwa kuwa na n-gramu nyingi zinazofanana na tafsiri za binadamu (Lin & Och 2004, Song et al. 2013). Kwa hiyo, mambo hayo yanayofanana yanaonekana kwa urahisi zaidi katika maandishi marefu zaidi, kama vile hati kamili (Specia et al. 2010). Yaani, ulinganisho wa kiwango cha sentensi huenda ukatokeza matokeo yenye kupotosha. Kwa kuzingatia lengo la makala hii la ulinganisho wa kiwango cha hati, vipimo vinatarajiwa kutoa matokeo bora.

p03-01.png

Jedwali 1: Vipimo na milinganyo ya kupima urahisi wa kusoma maandishi

Kulingana na Long et al. (2017), RIBES na BLEU ni maarufu katika tathmini ya tafsiri ya mashine. Kwa kweli, alama ya BLEU imekuwa kipimo cha kawaida cha tathmini tangu kuanzishwa kwake mwaka wa 2002 (Song et al. 2013, Specia et al. 2010), na inaendelea kutumika sana katika lugha mbalimbali isipokuwa Kiingereza (Chauhan et al. 2021).

## 1.3 Usomekaji wa maandishi

Makala hii inachunguza matumizi ya vipimo saba vya jadi vya usomekaji wa maandishi: Flesch Reading Ease, Flesch-Kincaid Grade Level, Gunning Fog index, Simple Measure of Gobbledygook, Automatic Readability index, Lasbarhetsindex, Coleman-Liau index, na Dale-Chall index (Barry & Stevenson 1975, Coleman & Liau 1975, Dale & Chall 1948, Flesch 1948, Gunning 1969, 2003, Kincaid et al. 1975, Mc Laughlin 1969, Smith & Senter 1967). Vipimo saba vya urahisi wa kusoma maandishi na milinganyo yake husika vimeorodheshwa kwenye Jedwali 1. Kumbuka kuwa maneno yenye silabi nyingi katika kiashiria cha SMOG na maneno magumu katika kiashiria cha Gunning Fog index yanarejelea maneno yenye silabi zaidi ya mbili (Londoner 1967, Mc Laughlin 1969, Hedman 2008, Christanti et al. 2017).

Katika faharasa ya Dale-Chall, maneno magumu yafafanuliwa kama maneno ambayo hayajapatikana katika orodha ya maneno 3000 ya kawaida yaliyotengenezwa kwa kipimo hicho (MacDiarmid et al. 1998, Nyman et al. 1961, Stocker 1971). Maandishi yaliyotumika katika makala hii ni mafupi na kwa hiyo yalifuta hitaji la kuchagua sampuli na kufanya uwezekano wa uchambuzi wa maandishi kamili katika vipimo kama vile Coleman-Liau ambavyo vinahitaji kuchagua sampuli.

p04-01.png

Jedwali 2: Muhtasari wa maandishi ya chanzo ya Kisesotho

p04-02.png

Jedwali 3: Muhtasari wa maandishi yaliyotafsiriwa

## 1.4 Msingi wa nadharia

Makala hii inategemea nadharia ya Skopos, ambayo inaona tafsiri kama vitendo vyenye lengo vinavyoongozwa na nia maalum (Vermeer 1989, Vermeer & Chesterman 2021, Nord 2018, 2016). Kwa mujibu wa nadharia hii, tafsiri zinakubalika tu pale zinapoendana na madhumuni yaliyokusudiwa (Vermeer 1989, Reiss & Vermeer 2014, Tanrikulu 2017, Vermeer & Chesterman 2021). Katika njia hii, watafsiri wanafungwa na lengo la tafsiri, na kuzuia uhuru wao wa kufuata msukumo usiohitajika (Vermeer 1989, Du 2012, Vermeer & Chesterman 2021).

Ingawa nadharia ya Skopos inaweza kutofautiana na sheria za jadi za tafsiri (Koller 1995), inaruhusu tafsiri zinazotimiza malengo yao yaliyokusudiwa kama lengo la tafsiri linachukuliwa kuwa kigezo muhimu zaidi kwa watafsiri (Reiss & Vermeer 2014), na matumizi yake. Kwa matokeo hayo, kutathmini manufaa ya tafsiri kulingana na kutimiza lengo lake huwezesha tafsiri za mitambo ambazo zinafuata kwa karibu fomu na sifa za kimuundo za lugha chanzo, wakati mwingine kwa gharama ya maana (Lu & Fang 2012, Tanrikulu 2017, Suzani & Khoub 2019). Kinyume chake, maana inayohamishwa katika maandishi ya chanzo inaweza kuwa na umuhimu mdogo kuliko sifa zake za kimuundo (Tanrikulu 2017, Odinye 2019). Hata hivyo, tafsiri za mashine zimekuwa zikiunganishwa na mawazo hasi, kama vile kutengeneza maandishi yasiyo na maana (Läubli & Orrego-Carmona 2017, Latief et al. 2020).

Katika makala hii, tafsiri za mashine zinalinganishwa na toleo lililohaririwa baadaye ili kuchunguza ikiwa tafsiri za mashine zinaweza kutumika kuunda korasi ya usomekaji kwa Sesotho. Kwa hivyo, ingawa tafsiri za mashine zimehusishwa na maoni hasi, kama vile kuzalisha maandishi yasiyo na maana (Läubli & Orrego-Carmona 2017, Latief et al. 2020), tafsiri za mashine zinachukuliwa kuwa sahihi ikiwa zinazalisha viwango sawa vya usomekaji kama tafsiri zinazotumia uingiliaji wa binadamu kama vile seti yetu ya data iliyohaririwa baadaye.

Sehemu iliyosalia ya makala hii inawasilisha mbinu katika Sehemu 2, matokeo katika Sehemu 3, na majadiliano na hitimisho katika Sehemu 4.

## 2 Njia na Matokeo

## 2.1 Maandishi

Makala hii inatumia maandishi ya uelewa wa kusoma na uandishi wa muhtasari wa Kisotho kutoka kwenye korasi ya maandishi ya mitihani ya darasa la kumi na mbili (Sibeko & Van Zaanen 2023). Maandishi haya yamechukuliwa kutoka karatasi ya kwanza ya mtihani ambayo inalenga katika uelewa wa kusoma, elimu ya kuona, na kanuni za lugha (Idara ya Elimu ya Msingi 2011a,b, Van der Walt 2018). Maandiko haya yametumika hapo awali katika masomo ya usomekaji wa maandiko (Sibeko & Van Zaanen 2021), pamoja na uchangamano wa isimu (Sibeko 2021).

## 2.2 Usindikaji wa data

Data iliyokusanywa ilichakatwa awali kupitia utokenishaji na ugawaji wa sentensi kwa kutumia Ucto (toleo 0.14). Maelezo ya jumla ya maandiko ya Sesotho yaliyotumika katika makala haya yameonyeshwa katika Jedwali 2. Kumbuka kwamba tofauti katika idadi ya maneno kati ya maandishi ya mtihani katika miaka tofauti inatokana na upatikanaji wa karatasi za mtihani. Yaani, miaka fulani ilitoa fursa nyingi za mtihani, na kufanya maandishi yote yapatikane kwa uchambuzi. Hata hivyo, katika baadhi ya miaka, karatasi moja tu ya mtihani inaweza kupatikana, na kusababisha idadi ndogo ya maandiko kwa uchunguzi huu.

Katika kuzalisha seti ya data ya tafsiri ya mashine, alama za sentensi, zilizoonyeshwa kama <utt>, ziliondolewa kutoka kwa maandishi. Baadaye, kila faili ilipitia tafsiri kuwa Kiingereza kwa kutumia Google Translate 1, ambayo inarahisisha tafsiri za faili nzima. Muhtasari wa kina wa matokeo ya tafsiri ya mashine imetolewa katika Jedwali 3. Tafsiri hizi zinaunda seti ya data ya kwanza inayojadiliwa katika makala hii.

Kwa seti ya data iliyohaririwa baadaye, tafsiri za mashine zilipitia mchakato wa kuhariri baadaye ili kuzingatia tofauti ndogo ndogo za kitamaduni na kuboresha ubora wa tafsiri. Maelekezo ya tafsiri yalielekeza wazi mchakato wa kuhariri baadaye, ukiuwekea mipaka kwa hali ambazo maana ilipotea. Kwa hiyo, uchaguzi wa maneno na muundo wa sarufi ambao haukuathiri maana ulihifadhiwa kwa makusudi, hata kama chaguzi mbadala zilikuwepo.

Kwa kufuata mwongozo wa kuhariri na kuepuka marekebisho yasiyohitajika, usahihi wa tafsiri ulibaki kamili kwa kuwa njia hii ilitoa kipaumbele kuboresha usomekaji kuliko kuweka mapendeleo binafsi ya watafsiri. Muhtasari wa seti ya data baada ya kuhaririwa umeonyeshwa katika Jedwali 3. Matoleo haya yaliyohaririwa baadaye ya tafsiri ya mashine yanaunda seti ya data ya pili inayochunguzwa katika makala hii.

Kumbuka kwamba tofauti katika idadi ya vipashio msingi kati ya tafsiri za mashine na maandishi yaliyobadilishwa na binadamu, kama ilivyoonyeshwa katika Jedwali 3, inaweza kusababishwa na sababu mbalimbali, ikiwa ni pamoja na lugha ya kitafsiri (Baroni & Bernardini 2006, Toral 2019), kutafsiri kupita kiasi, na ukosefu wa uelewa wa muktadha katika tafsiri za Google za misemo ya nahau (Sibeko & Lemeko 2023). Kama inavyoweza kuonekana kutoka Jedwali 3, kutatua matatizo haya ya tafsiri moja kwa moja huathiri uwiano wa aina-kipashio msingi wa mwisho na kusababisha uwiano wa aina-kipashio msingi wa juu zaidi kwa maandishi yaliyohaririwa baadaye. Hii ni hasa kwa sababu ya ukweli kwamba uhariri wa baadaye ulileta lugha ya nahau (Sibeko & Lemeko 2023) ambayo haipo katika maandishi yasiyohaririwa.

## 2.3 Uchambuzi wa data

Hatua mbili kuu zilifuatwa katika uchambuzi wa data. Alama za tathmini za kulinganisha seti za data zilikokotolewa kwa kutumia Rstudio (toleo 2023.06.0+421). Alama za BLEU, NIST, na RIBES zinalinganishwa zenyewe kwa zenyewe ili kupata wazo la mifanano kati ya seti za data.

Alama za usomekaji wa maandishi zilihesabiwa kwa kutumia zana ya usomekaji inayotegemea mtandao iliyotengenezwa na Timu ya Teknolojia ya Lugha na Tafsiri katika Chuo Kikuu cha Ghent 2. Matokeo yaliyopatikana kupitia onyesho la usomekaji la LT3 yalichukuliwa na kuandaliwa katika lahajedwali kwa ajili ya uchambuzi zaidi kwa kutumia RStudio.

## 3 Matokeo

Matokeo ya uchunguzi huu yametolewa katika hatua mbili. Tathmini ya tafsiri inawasilishwa, ikifuatiwa na matokeo yaliyopatikana kutoka kwa tathmini ya usomekaji.

## 3.1 Tathmini ya tafsiri

Ulinganisho wa seti za data ulionyesha kiwango cha kusifiwa cha kufanana. Hasa, kama ilivyoonyeshwa katika Kielelezo 1, alama za BLEU kwa ujumla zilikuwa juu, kuanzia 0.32 hadi 0.98. Ni muhimu kuzingatia kuwa alama ya BLEU hupima kufanana kwenye kiwango kutoka sifuri hadi moja, ambapo alama zilizo karibu na sifuri zinaashiria kufanana kidogo, wakati alama zilizo karibu na moja zinaashiria mfanano mkubwa kati ya seti za data zinazolinganishwa.

Kama ilivyo kwa alama ya BLEU, alama ya RIBES hutofautiana kutoka sifuri hadi moja. Kama inavyoweza kuonekana kutoka Kielelezo 1, alama za RIBES zimekusanyika hasa karibu na sifuri na 0.3, na alama ya juu ya 0.94. Alama ya wastani ya 0.23 inaonyesha kiwango cha chini kwa ujumla cha mfanano kati ya tafsiri za mashine na toleo lililohaririwa baadaye.

Kinyume chake, alama za NIST, zinawakilisha utendaji wa mifumo ya tafsiri ya mashine kwenye kiwango kutoka sifuri hadi kumi. Picha 1 inaonyesha kwa picha kwamba alama za NIST zimekusanyika hasa karibu na sita na saba, na kiwango cha chini cha 4.45 na kiwango cha juu cha 7.27. Alama ya wastani ya 6.2 inaashiria kiwango cha jumla cha ubora wa kusifiwa, ikimaanisha kuwa tafsiri za mashine zinaonyesha mfanano mzuri na toleo lililohaririwa baadaye.

p06-01.png

Kielelezo 1: Usambazaji wa matokeo ya tathmini ya tafsiri ya mashine.

Zaidi ya hayo, uhusiano wa Pearson kati ya vipimo vitatu vilichunguzwa, na matokeo yameelezewa kwenye Jedwali 4. Kama inavyoweza kuonekana kwenye Jedwali 4, mgawo wa uhusiano kati ya BLEU na RIBES ni 0.69 (p < .0001), ikionyesha uhusiano chanya wa wastani. Hii inapendekeza kuwa kuna kiwango fulani cha kufanana kati ya vipimo hivi viwili, ingawa havifanani kabisa. Kwa hiyo, ongezeko la alama ya BLEU huenda likaambatana na ongezeko la alama ya RIBES.

Jedwali 4: Uhusiano wa Pearson kati ya alama tofauti za BLEU, RIBES, na NIST.

p06-02.png

Aidha, uwiano wa uhusiano kati ya BLEU na NIST ni 0.88 (p <.0001), ikionyesha uhusiano thabiti chanya. Kwa maneno mengine, ugunduzi huu unamaanisha kiwango cha juu cha ushirikiano kati ya alama za vigezo hivi viwili. Ni muhimu kutambua kwamba mgawo wa uhusiano wa 0.88 unaonyesha uhusiano wenye nguvu zaidi ikilinganishwa na uhusiano kati ya BLEU na RIBES. Hatimaye, uwiano wa uhusiano kati ya NIST na RIBES ni 0.60 (p <.0001), ikionyesha uhusiano chanya wa wastani.

Kwa jumla, alama za BLEU (M = 0.78, SD = 0.16) na NIST (M = 6.3, SD = 0.72) zinaonyesha kiwango cha juu cha kufanana kati ya seti mbili za data. Kwa upande mwingine, alama za RIBES (M = 0.25, SD = 0.28) zinaonyesha kiwango fulani cha kufanana kati ya RIBES na alama za NIST.

## 3.2 Uchambuzi wa usomekaji wa maandishi

Ili kupata mawazo kuhusu usambazaji wa data kwa kila seti ya data, michoro ya msongamano ilitumika. Ufanano unaonekana katika usambazaji wa data, kama ilivyoonekana katika Picha 2. Vilevile, ni wazi kwamba data inasambaa sawa na kwa utaratibu inafikia kilele katika maeneo sawa. Zaidi ya hayo, vipimo vya DCI na ARI vinaonyesha upendeleo wa mwelekeo unaolingana.

Majaribio ya t ya jozi yalitumika kulinganisha thamani za usomekaji wa seti mbili za data na kupata ufahamu wa kina zaidi katika tabia yake. Matokeo ya maelezo ya majaribio ya t yameelezewa kwenye Jedwali 5, ikiwa ni pamoja na wastani na mkengeuko wa kawaida kwenye mabano. Zaidi ya hayo, ASL, ambayo hupima wastani wa idadi ya maneno kwenye kila sentensi na AWL ambayo hupima wastani wa idadi ya herufi kwenye kila sentensi zimejumuishwa.

Jedwali 5: Matokeo ya majaribio ya t kwa maandishi yaliyotafsiriwa na mashine na yaliyohaririwa baadaye, yakionyesha wastani, mkengeuko wa kawaida na thamani za p.

p07-01.png

Seti za data zilizohaririwa baadaye zinaonyesha wastani wa juu kidogo ambazo zinahusiana na maandishi magumu kusoma, ingawa kuna kiwango fulani cha tofauti kinachozingatiwa ndani ya seti zote mbili za data. Hata hivyo, matokeo yanaonyesha kuwa hakuna kipimo chochote kinachoonyesha tofauti za takwimu muhimu kati ya seti mbili za data (p > .05). Kwa njia hii, uchunguzi unapendekeza kuwa hakuna tofauti halisi katika urahisi wa kusoma maandishi kati ya seti mbili za data.

Zaidi ya hayo, kuna ukaribu katika thamani za wastani za urefu wa wastani wa sentensi (ASL) (M tafsiri ya mashine = 15.59, M iliyohaririwa baadaye = 15.76, p = .78) na urefu wa wastani wa maneno (AWL) (M tafsiri ya mashine = 4.39, M iliyohaririwa baadaye = 4.45, p = .32). Kwa kweli, tofauti za wastani kati ya seti mbili za data hazina umuhimu.

## 4 Majadiliano na Hitimisho

Makala hii ililenga kuchunguza uwezekano wa kutumia maandishi yaliyotafsiriwa kutoka Sesotho hadi Kiingereza kwa kutumia jukwaa la Google Translate katika uundaji wa korasi ya usomekaji wa maandishi ya Sesotho ambayo imewekewa viwango vya usomekaji wa maandishi. Kwa ajili ya hili, seti mbili za data ziliandaliwa, yaani, seti ya data ya tafsiri ya mashine na toleo lililohaririwa na binadamu la seti ya data ya tafsiri ya mashine.

Kwanza, seti za data zilitathminiwa kwa kulinganisha kufuatana na dhana kwamba seti ya data iliyotafsiriwa na mashine ingekuwa inatumika tu ikiwa ingeonyesha kiwango fulani cha usahihi tulipotumia seti ya data iliyohaririwa baadaye kama kiwango cha lengo. Kwa lengo hili, tulitumia vipimo vitatu, yaani, alama za RIBES, BLEU, na NIST. Ulinganisho wa seti tatu za matokeo ya tathmini ya tafsiri unapendekeza kwamba tafsiri zilizotengenezwa na Google Translate za maandishi ya mtihani zinaweza kutumika katika kuunda korasi ya usomekaji kwa Sesotho. Ugunduzi huu unategemea matokeo ya alama za BLEU na NIST ambazo zinaonyesha usahihi wa juu. Kumbuka kwamba uhusiano wa karibu kati ya NIST na BLEU si wa ajabu kwa sababu NIST ilitegemea alama za BLEU.

Zaidi ya hayo, makala hii ililenga kuchunguza kama tafsiri zisizohaririwa zilizotengenezwa na Google Translate zingekuwa na sifa zinazofanana na toleo lililohaririwa na binadamu, hivyo kuthibitisha viwango vya usomekaji vinavyowekwa kwenye maandishi katika seti ya data iliyopendekezwa kutumika katika kuunda korasi ya usomekaji kwa Sesotho. Ili kufikia hili, usomekaji wa maandishi ulitathminiwa kwa kutumia vipimo saba vya usomekaji vya jadi pamoja na urefu wa sentensi na neno. Uchambuzi ulionyesha kutokuwepo kwa tofauti muhimu katika wastani wa vipimo mbalimbali na sifa za maandishi.

p08-01.png

Picha 2: Usambazaji wa alama za usomekaji kwa seti za data zilizotafsiriwa na mashine (mt) na zilizohaririwa baadaye.

Kulingana na matokeo ya makala hii, kwamba seti za data ni sawa sana na kwamba zinazalisha maandishi ya viwango sawa vya usomekaji, kuna sababu ya kutumia tafsiri zilizotengenezwa na Google Translate kutoka Sesotho hadi Kiingereza katika mafunzo ya modeli za jadi za usomekaji kwa Sesotho. Hitimisho hili linasaidiwa na nadharia ya Skopos, ambayo inasisitiza kuwa tafsiri zinapaswa kutumika kwa ufanisi kwa lengo lao la kimsingi. Matumizi ya tafsiri zilizozalishwa kupitia Google Translate yanalingana na kanuni ya nadharia ya Skopos. Ulinganisho uliofanywa kati ya tafsiri zilizotengenezwa na mashine na tafsiri zilizohaririwa na binadamu ulilenga kutathmini kufanana kati ya aina hizi mbili za tafsiri.

Matokeo yanapendekeza kuwa tafsiri za mashine zinaweza kuzingatiwa kuwa halali kwa lengo linalolengwa la kukuza korasi ya usomekaji.

Hata hivyo, ni muhimu kutambua kuwa majadiliano katika makala hii yana mipaka, kwani yanajumuisha tu kulinganisha kati ya maandishi yaliyotafsiriwa na kuhaririwa baadaye na tafsiri za mashine. Kwa hiyo, haizingatii au kujadili kwa kina masuala ya tafsiri ambayo yangetoa ufahamu wa thamani. Zaidi ya hayo, sehemu hiyo haikuchunguza kama tafsiri zilizotengenezwa na maandishi ya Lugha ya Ziada ya Kwanza (FAL) 3 na maandishi ya Lugha ya Nyumbani (HL) zilionyesha kiwango sawa cha usahihi au kama aina za maandishi zilizopo katika seti za data ziliathiri usahihi wa matokeo, kwani seti za data ziliangaliwa kwa ujumla.

Hatimaye, matokeo ya makala hii yanasisitiza haja ya utafiti wa baadaye. Kwa mfano, ingawa makala hii imeonyesha usawa wa viwango vya usomekaji kati ya tafsiri za mashine na tafsiri zilizohaririwa na binadamu, haijashughulikia maendeleo ya korasi iliyooanishwa ya Kiingereza-Kisotho iliyoongezewa maelezo ya viwango vya usomekaji. Hii inawakilisha njia kwa uchunguzi zaidi na utafiti.

## Maelezo

1 Google Translate ni jukwaa la kutafsiri mtandaoni linalopatikana kwenye https://translate.google. com.

2 Chombo hiki kinaweza kupatikana mtandaoni kwenye URL ifuatayo: https://lt3.ugent.be/readability-demo/.

3 Somo la Lugha ya Ziada ya Kwanza linakusudiwa kwa wanafunzi wenye uwezo mdogo wa lugha kuliko wale katika madarasa ya Lugha ya Nyumbani. Kumbuka kwamba utafiti wa awali kama vile Sibeko (2021) na Sibeko & Van Zaanen (2021) umeonyesha wazi tofauti kubwa katika uchangamano wa lugha na viwango vya usomekaji wa maandishi kati ya masomo haya ya lugha.

## Upatikanaji wa Takwimu

Data zote zilizotumika katika utafiti huu zilitolewa kutoka vyanzo vilivyopatikana kwa umma. Hakuna habari za siri au nyeti zilitumika. Utafiti ulipitishwa kwa maadili na Chuo Kikuu cha North-West kwa nambari ya ruhusa ya maadili: NWU-00729-21-A7. Takwimu za awali za mtihani zinapatikana kutoka Kituo cha Afrika Kusini cha Rasilimali za Lugha za Kidigitali kwenye https://repo.sadilar.org/handle/20.500.12185/56.

## Shukrani

Makala hii ni sehemu ya utafiti wa PhD katika Chuo Kikuu cha North-West chini ya usimamizi wa Profesa Menno van Zaanen kutoka Kituo cha Afrika Kusini cha Rasilimali za Lugha za Kidigitali. Kwa hivyo, napenda kumshukuru Profesa Menno kwa maoni mengi aliyotoa kabla ya kuwasilishwa kwa makala hii.

## Marejeo

Baroni, M. & Bernardini, S. (2006), 'A new approach to the study of translationese: Machinelearning the difference between original and translated text', Literary and Linguistic Computing 21(3), 259–274.

Barry, J. G. & Stevenson, T. E. (1975), 'Using a computer to calculate the Dale-Chall Formula', Journal of Reading 19,218–222.

Chauhan, S., Daniel, P., Mishra, A. & Kumar, A. (2021), 'Adableu: A modified bleu score for morphologically rich languages', IETE Journal of Research pp. 1–12.

Christanti, V., Naga, D. S. & Benedicta, C. (2017), 'Measuring reading difficulty using lexile framework and gunning fog index', Jurnal Teknik dan Ilmu Komputer.

Coleman, M. & Liau, T. L. (1975), 'A computer readability formula designed for machine scoring', Journal of Applied Psychology 60(2), 283.

Collins-Thompson, K. (2014), 'Computational assessment of text readability: A survey of current and future research', ITL-International Journal of Applied Linguistics 165(2), 97–135.

Curto, P., Mamede, N. & Baptista, J. (2014), 'Automatic readability classifier for european portuguese', System 5(1), 309–324.

Curto, P., Mamede, N. & Baptista, J. (2015), Automatic text difficulty classifier: Assisting the selection of adequate reading materials for european portuguese teaching, in M.

Helfert, M. T. Restivo, S. Zvacek & J. Uhomoibhi, eds, 'Proceedings of the 7th International Conference on Computer Supported Education (CSEDU-2015)', Vol. 1, Science and Technology Publications, pp. 36–44.

Dahl, O. (2004), The growth and maintenance of linguistic complexity (Studies in Language Companion Series), Vol. 71, John Benjamins Publishing, Amsterdam.

Dale, E. & Chall, J. S. (1948), 'A formula for predicting readability: Instructions', Educational research bulletin pp. 37–54.

De Clercq, O. & Hoste, V. (2016), 'All mixed up? finding the optimal feature set for general readability prediction and its application to English and dutch', Computational Linguistics 42(3), 457–490.

Department of Basic Education (2011a), English First Additional Language, Further Education and Training Phase Grades 10–12: Curriculum and Assessment Policy Statement (CAPS), Government printing works, Pretoria. Policy Document.

Department of Basic Education (2011b), English Home Language, Further Education and Training Phase Grades 10–12: Curriculum and Assessment Policy Statement (CAPS), Government printing works, Pretoria. Policy Document.

Doddington, G. (2002), Automatic evaluation of machine translation quality using n-gram co-occurrence statistics, in 'Proceedings of the second international conference on Human Language Technology Research', pp. 138–145.

Du, X. (2012), 'A brief introduction of Skopos theory', Theory and Practice in Language Studies 2(10), 2189–2193.

Flesch, R. (1948), 'A new readability yardstick', Journal of applied psychology 32(3), 221 – 233.

François, T. & Fairon, C. (2012), An "AI readability" formula for French as a foreign language, in 'Proceedings of the 2012 Joint Conference on Empirical Methods in Natural Language Processing and Computational Natural Language Learning', Association for Computational Linguistics, pp. 466–477.

Groves, M. & Mundt, K. (2015), 'Friend or foe? Google Translate in language for academic purposes', English for Specific Purposes 37,112–121.

Gunning, R. (1969), 'The fog index after twenty years', Journal of Business Communication 6(2), 3–13.

Gunning, T. (2003), 'The role of readability in today's classrooms', Topics in Language Disorders 23(3), 175–189.

Hedman, A. S. (2008), 'Using the SMOG formula to revise a health-related document', American Journal of Health Education 39(1), 61–64.

Isozaki, H., Hirao, T., Duh, K., Sudoh, K. & Tsukada, H. (2010), Automatic evaluation of translation quality for distant language pairs, in 'Proceedings of the 2010 conference on empirical methods in natural language processing', pp. 944–952.

Kincaid, J. P., Fishburne Jr, R. P., Rogers, R. L. & Chissom, B. S. (1975), Derivation of new readability formulas (automated readability index, fog count and Flesch Reading Ease formula) for navy enlisted personnel, Report, Defense Technical Information Center.

Koller, W. (1995), 'The concept of equivalence and the object of translation studies', Target. International Journal of Translation Studies 7(2), 191–222.

Krige, D. & Reid, M. (2017), 'A pilot investigation into the readability of Sesotho health information pamphlets', Communitas 22,113–123.

Latief, M. R. A., Saleh, N. J. & Pammu, A. (2020), 'The effectiveness of machine translation to improve the system of translating language on cultural context', IOP Conference Series: Earth and Environmental Science 575(1), 1–9.

Läubli, S. & Orrego-Carmona, D. (2017), When Google Translate is better than some human colleagues, those people are no longer colleagues, in 'Translating and the Computer', AsLing, London, Zurich Open Repository and Archive, pp. 59–69.

Leopeng, M. T. (2019), Translations of informed consent documents for clinical trials in South Africa: Are they readable?, Thesis, University of Cape Town.

Lin, C.-Y. & Och, F. J. (2004), Automatic evaluation of machine translation quality using longest common subsequence and skip-bigram statistics, in 'Proceedings of the 42nd Annual Meeting of the Association for Computational Linguistics (ACL-04)', pp. 605–612.

Londoner, C. A. (1967), A readability analysis of randomly selected Basic Education and Vocational Education curriculum materials used at the Atterbury Job Corps Center as measured by the Gunning Fog Index, ERIC, United States.

Long, Z., Utsuro, T., Mitsuhashi, T. & Yamamoto, M. (2017), 'Translation of patent sentences with a large vocabulary of technical terms using neural machine translation', arXiv preprint arXiv:1704.04521.

Lu, W. & Fang, H. (2012), 'Reconsidering Peter Newmark's Theory on literal translation', Theory & Practice in Language Studies 2(4).

MacDiarmid, S. A., Goodson, T. C., Holmes, T. M., Martin, P. R. & Doyle, R. B. (1998), 'An assessment of the comprehension of the American Urological Association Symptom Index', The Journal of Urology 159(3), 873–874.

Mc Laughlin, G. H. (1969), 'SMOG grading-a new readability formula', Journal of reading 12(8), 639–646.

Medvedev, G. (2016), 'Google translate in teaching English', Journal of teaching English for specific and academic purposes 4(1), 181–193.

Nord, C. (2016), 'Function+ loyalty: Theology meets skopos', Open Theology 2(1).

Nord, C. (2018), Translating as a purposeful activity: Functionalist approaches explained, Routledge.

Nyman, P., Kearl, B. E. & Powers, R. D. (1961), 'An attempt to shorten the word list with the Dale-Chall readability formula', Educational Research Bulletin 40,150–152.

Odinye, S. I. (2019), 'Translation: The problem of meaning and equivalence', Journal of African Studies and Sustainable Development 2(2).

Palotti, J., Goeuriot, L., Zuccon, G. & Hanbury, A. (2016), Ranking health web pages with relevance and understandability, in 'Proceedings of the 39th International ACM SIGIR conference on Research and Development in Information Retrieval', pp. 965–968.

Patil, S. & Davies, P. (2014), 'Use of Google Translate in medical communication: evaluation of accuracy', Bmj 349.

Reid, M., Nel, M. & Janse Van Rensburg-Bonthuyzen, E. (2019), 'Development of a Sesotho health literacy test in a South African context', African journal of primary health care & family medicine 11(1), 1–13.

Reiss, K. & Vermeer, H. J. (2014), Towards a general theory of translational action: Skopos theory explained, Routledge.

Serhani, M. A., Jaffar, A., Campbell, P. & Atif, Y. (2011), 'Enterprise web services-enabled translation framework', Information Systems and e-Business Management 9,497–517.

Sibanda, L. (2014), 'The readability of two grade 4 natural sciences textbooks for South African schools', South African Journal of Childhood Education 4,154–175.

Sibanda, L. (2019), A case study of the readability of two Grade 4 Natural Sciences textbooks currently used in South African schools, MA thesis, Rhodes University.

Sibeko, J. (2021), 'A comparative analysis of the linguistic complexity of grade 12 English Home Language and English First Additional Language examination papers', Per Linguam, A Journal for Language Teaching 37(2), 50–64.

Sibeko, J. (2023), Using classical readability formulas to measure text readability in sesotho, in T. Erjavec & M. Eskevich, eds, 'Selected papers from the CLARIN Annual Conference 2022', Electronic Conference Proceedings, pp. 120--132.

Sibeko, J. & De Clercq, O. (2023), A corpus-based list of frequently used words in Sesotho, in 'Proceedings of the Fourth workshop on Resources for African Indigenous Language (RAIL 2023)', Association for Computational Linguistics, Dubrovnik, Croatia, pp. 32–41.

Sibeko, J. & Lemeko, P. A. (2023), Developing a text readability corpus using Google Translate for low-resourced South African indigenous languages. Presented at the Sol Plaatje University International Language Conference. 6 - 8 September 2023. Kimberley, Northern Cape, South Africa. [Upublished].

Sibeko, J. & Van Zaanen, M. (2021), 'An analysis of readability metrics on English exam texts', Journal of the Digital Humanities Association of Southern Africa 3(1), 1–11.

Sibeko, J. & Van Zaanen, M. (2022), Final year high school examination texts of South African home and First Additional Language subjects, Southern African Centre for Digital Language Resources. Available at: https://repo.sadilar.org/handle/20.500.12185/568 [Accessed: 29 Mar. 2023].

Sibeko, J. & Van Zaanen, M. (2023), 'A data set of final year high school examination texts of South African home and first additional language subjects', Journal of Open Humanities Data 9(9), 1–6.

Smith, E. A. & Senter, R. (1967), Automated readability index, University of Cincinnati.

Song, X., Cohn, T. & Specia, L. (2013), 'BLEU deconstructed: Designing a better MT evaluation metric.', International Journal of Computational Linguistics and Applications 4(2), 29–44.

Specia, L., Raj, D. & Turchi, M. (2010), 'Machine translation evaluation versus quality estimation', Machine translation 24, 39–50.

Stocker, L. P. (1971), 'Increasing the precision of the Dale-Chall readability formula', Reading Improvement 8(3), 87. URL: https://eric.ed.gov/?id=EJ052421

Suzani, S. M. & Khoub, V. M. A. (2019), 'A study of Nida's (1964) types of equivalence in three English translations of letters 40 to 60 of Nahj-albalagheh', Specialty Journal of Language Studies and Literature 3(4), 161–179.

Tanrikulu, L. (2017), 'Translation theories', Nevşehir Hacı Bektaş Veli Üniversitesi SBE Dergisi 7(1), 97–108.

Toral, A. (2019), Post-editese: An exacerbated translationese, in 'Proceedings of Machine Translation Summit XVII: Research Track', pp. 273–281.

Tsai, S.-C. (2019), 'Using Google Translate in EFL drafts: a preliminary investigation', Computer Assisted Language Learning 32(5-6), 510–526.

Van der Walt, C. (2018), 'The category language structures and conventions in the CAPS for English First Additional Language: A critical analysis', Journal for Language Teaching 52(1), 170–200.

Van Oosten, P. & Hoste, V. (2011), Readability annotation: Replacing the expert by the crowd, in 'Proceedings of the Sixth Workshop on Innovative Use of NLP for Building Educational Applications', pp. 120–129.

Van Oosten, P., Tanghe, D. & Hoste, V. (2010), Towards an improved methodology for automated readability prediction, in 'Proceedings of the 7th Conference on International Language Resources and Evaluation (LREC 2010)', European Language Resources Association (ELRA)., pp. 775–782.

Vermeer, H. J. (1989), Skopos and commission in translational action, in L. Venuti, ed., 'The translation studies reader', Routledge, London and New York, pp. 221–232.

Vermeer, H. J. & Chesterman, A. (2021), Skopos and commission in translational action, in 'The translation studies reader', 4th edn, Routledge, London and New York, pp. 219–230.

Way, A. & Hearne, M. (2011), 'On the role of translations in state-of-the-art statistical machine translation', Language and Linguistics Compass 5(5), 227–248.

Zamanian, M. & Heydari, P. (2012), 'Readability of texts: State of the art', Theory and Practice in Language Studies 2(1), 43–53.
