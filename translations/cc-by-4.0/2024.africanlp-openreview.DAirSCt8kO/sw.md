> Machine translation (sw) of "NGLUEni: Benchmarking and Adapting Pretrained Language Models for Nguni Languages" by Francois Meyer, Haiyue Song, Abhisek Chakrabarty, Jan Buys, Raj Dabre, Hideki Tanaka, https://openreview.net/forum?id=DAirSCt8kO, licensed Creative Commons Attribution 4.0 International (https://creativecommons.org/licenses/by/4.0/). Translation by Ernst van Gassen (Arktos AI Lab), made with open models (fix-deepseek-v4-pro, glossary, madlad-7b, opus-mt, qwen3.6-27b); checked against the original by automated review, and sentences with errors were replaced by another open-model translation; not reviewed by a human; changes were made.

## NGLUENI: KUPIMA NA KUREKEBISHA MIUNDO YA LUGHA ILIYOFUNZWA KABLA KWA LUGHA ZA NGUNI

Francois Meyer, Haiyue Song, Abhisek Chakrabarty, Jan Buys, Raj Dabre, Hideki Tanaka

**Taasisi**  
Francois Meyer2, Haiyue Song1, Abhisek Chakrabarty1,  
Jan Buys2, Raj Dabre1, Hideki Tanaka1  
1National Institute of Information and Communications Technology (NICT), Kyoto, Japan  
2Department of Computer Science, University of Cape Town, South Africa  
  


## MUHTASARI

Lugha za Kinguni zina wasemaji wa lugha zaidi ya milioni 20 nchini Afrika Kusini. Kumekuwa na ukuaji mkubwa katika seti za data za lugha za Nguni, lakini hakuna uchambuzi wa utendaji wa mifano ya NLP kwa lugha hizi ulioripotiwa katika lugha na kazi zote. Katika makala haya tunachunguza vielelezo vya lugha vilivyofunzwa awali kwa lugha 4 za Kinguni - isiXhosa, isiZulu, isiNdebele, na Siswati. Tunakusanya data zote zinazopatikana kwa umma kwa uelewa na uzalishaji wa lugha asilia, zinazofunika kazi 6 na data 11. Kigezo hiki, tunachokiita NGLUEni, ni kitengo cha kwanza cha kupima lugha za Nguni, ambacho kinatuwezesha kupima kwa utaratibu uwezo wa PLMs katika lugha ya Nguni. Mbali na kutathmini PLM zilizopo, tunaunda PLM mpya kwa lugha za Nguni kupitia uboreshaji modeli unaobadilika wa lugha nyingi. Mifano yetu, Nguni-XLMR na Nguni-ByT5, inazidi mifano yao ya msingi na mifano iliyobadilishwa kwa kiwango kikubwa, ikionyesha kuwa faida za utendaji zinapatikana kupitia ubadilishaji mdogo wa kundi la lugha. Pia tunafanya majaribio ya uhamishaji kati ya lugha na tafsiri ya mashine. Mifano yetu inafikia maboresho mashuhuri ya uhamishaji kati ya lugha katika lugha za Nguni zenye rasilimali chache (isiNdebele na Siswati). Ili kurahisisha matumizi ya baadaye ya NGLUEni kama seti ya tathmini iliyosanifishwa kwa lugha za Nguni, tunatengeneza tovuti ya kufikia mkusanyiko wa seti za data na kutangaza mifano yetu kwa umma.

## 1 UTANGULIZI

Miundo ya lugha iliyofunzwa mapema ya lugha nyingi (PLMs) imebadilisha NLP kwa lugha zenye rasilimali chache. Inawezesha uhamishaji kati ya lugha kutoka kwa lugha zenye rasilimali nyingi, kama ilivyothibitishwa na mifano kama mBERT (Devlin et al., 2019), XLM-R (Conneau et al., 2020), mT5 (Xue et al., 2021), na ByT5 (Xue et al., 2022). Sasa mifano inafunzwa mapema kwa zaidi ya lugha 100, ikionyesha mwelekeo kuelekea PLM zenye lugha nyingi zaidi. Ingawa hii imefaa lugha zenye rasilimali chache bila shaka, pia ina mapungufu fulani.

Kizuizi kikubwa ni ukosefu wa tathmini sahihi ya lugha nyingi. Kazi za hivi karibuni huenda zikazoeza PLM kwa zaidi ya lugha 100, lakini hazifanyi ukaguzi wa chini kwa ajili ya lugha hizi zote kwa sababu nyingi hazina data za kutosha. Kwa matokeo hayo, uwezo halisi wa lugha za rasilimali ndogo wa PLMs za lugha nyingi haujulikani.

p01-01.png

Picha 1: Tunarekebisha XLM-R kwa lugha za Nguni na kutumia grafu kuonyesha faida za utendaji kwa uwiano zilizopatikana juu ya Afro-XLMR na XLM-R, zikilinganishwa kwa wastani katika lugha za Nguni.

Kizuizi kingine cha kukuza PLMs hadi lugha nyingi zaidi ni kwamba inapoteza faida kubwa zaidi kwenye lugha binafsi kwa faida katika lugha nyingi zaidi. Ingawa mifano kama XLM-R na ByT5 inafikia matokeo makubwa katika lugha nyingi, PLMs zinazolenga kundi ndogo la lugha zinaweza kushinda mifano yenye lugha nyingi zaidi (Alabi et al., 2022; Dabre et al., 2022; Ebrahimi et al., 2022). Mkakati wa kuongeza uwingi wa lugha si bora ikiwa tunalenga kuboresha utendaji kwa lugha maalum zenye rasilimali chache.

Katika kazi hii tunashughulikia vikwazo hivi vya PLM za lugha nyingi kwa lugha za Nguni za Afrika Kusini - isiXhosa (xh), isiZulu (zu), isiNdebele (nr), na Siswati (ss). Ni kundi la lugha zinazohusiana lenye jumla ya wasemaji 23.4 milioni wa L1 (Eberhard et al., 2019) (angalia Jedwali 7 kwa takwimu za lugha), likiwakilisha zaidi ya 43% ya idadi ya watu wa Afrika Kusini. Zinatofautiana kisayansi kwa kuwa na umbo la neno lenye uunganishaji mkubwa, ambalo linaweza kudhoofisha uhamisho kati ya lugha kutoka kwa lugha nyingine (Wang et al., 2021; Ács, 2019). Ingawa isiXhosa na isiZulu zina seti za data zinazopatikana zaidi, isiNdebele na Siswati bado zina rasilimali ndogo sana. Makala hii ni utafiti wa kwanza wa kimfumo wa PLMs za lugha nyingi kwa lugha za Nguni. Michango yetu inajumuisha ukusanyaji wa viwango, uigaji na tathmini.

p02-01.png

Jedwali 1: Ufunikaji wa lugha wa seti ya tathmini ya NGLUEni na wastani wa ukubwa wa mafunzo kwa kila lugha.

Tunakusanya NGLUEni, kiwango cha kurejelea kwa lugha za Nguni. Inajumuisha uelewa wa lugha asilia (NLU) na uzalishaji (NLG). Kwa NLU tunakusanya seti za data zinazopatikana kwa umma, zikiwa na shughuli 4 katika seti 8 za data. Hali ni ngumu zaidi kwa NLG. Mbali na tafsiri ya mashine (MT), seti ya data pekee kwa Nguni NLG ni T2X (Meyer & Buys, 2024), seti ya data ya isiXhosa-kwa-maandishi. Ili kupanua NLG tunatumia tena seti za data za makala za habari (Lastrucci et al., 2023; Adelani et al., 2023) kwa ajili ya kazi ya kuzalisha vichwa vya habari, ambayo hutoa kiini cha mwanzo cha kutathmini mifano ya kuzalisha maandishi ya Nguni. Kiwango kamili cha NGLUEni kimefupishwa katika Jedwali 1.

Mbali na kurahisisha tathmini ya kiwango, lengo lingine la kazi hii ni kuendeleza PLMs zilizotengenezwa mahsusi kwa ajili ya lugha za Nguni. Kwa hili tunageukia uboreshaji unaobadilika wa lugha nyingi (Alabi et al., 2022), ambapo PLM zilizopo hufanyiwa mafunzo endelevu kwenye korasi ya Nguni pekee. Kwa NLU tunarekebisha XLM-R-large ili kuzalisha Nguni-XLMR-large, ambayo inaboresha utendaji wa wastani katika lugha 4 za Nguni kwa kazi zote za NLU (kama inavyoonyeshwa katika Mchoro 1). Inafikia faida ya hadi 5.2 F1% juu ya uainishaji wa maandishi. Kwa NLG tunarekebisha ByT5-large ili kuzalisha Nguni-ByT5-large, ambayo huboresha utendaji kwenye data-to-text na utengenezaji wa kichwa cha habari kwa isiXhosa. Inashinda viwango vyake vya msingi katika vipimo 7 vya otomatiki, ikiwa na ongezeko la 2.0 la BLEU katika mchakato wa kutafsiri data kuwa maandishi. Tunafanya majaribio ya ziada kuhusu uhamishaji kati ya lugha bila mifano (zero-shot) na MT. Miundo yetu iliyorekebishwa kwa Nguni hupata mafanikio makubwa hasa katika uhamishaji kati ya lugha kuelekea isiNdebele na Siswati.

Kubadilisha PLMs kwa lugha za Nguni huboresha utendaji kwenye seti mbalimbali za kazi. Hili linafikiwa kwa mafunzo endelevu kwenye lugha 4 tu za Kinguni, jambo ambalo ni bora zaidi kuliko mafunzo ya awali kutoka mwanzo au uboreshaji modeli unaobadilika wa lugha nyingi kwenye seti kubwa zaidi ya lugha. Kwa muhtasari, michango yetu ni kama ifuatavyo:

Tunakusanya NGLUEni, seti ya tathmini inayojumuisha shughuli za NLU na NLG kwa kutathmini uwezo wa PLM katika lugha za Nguni. Mikusanyiko ya data ya NGLUEni inaweza kupatikana kupitia hazina kuu: https://github.com/francois-meyer/nglueni.

Tunarekebisha Nguni-XLMR na Nguni-ByT5, ambazo huboresha utendaji wa lugha za Nguni. Tunatoa umma mifano hii iliyorekebishwa kwenye Hugging Face.

Tunatathmini mifano yetu, PLM zao za msingi, na baseline zilizopo zinazotegemea urekebishaji kwenye NGLUEni, majaribio ya kati ya lugha, na tafsiri ya mashine.

## 2 KAZI ZINAZOHUSIANA

Baadhi ya seti za data za Nguni NLU zipo, lakini chache tu zimetumika kutathmini PLMs (na kwa isiXhosa na isiZulu tu). Masakhane imetengeneza seti za data za lugha za Kiafrika kwa ajili ya NER (Adelani et al., 2022c), POS tagging (Dione et al., 2023), na uainishaji wa habari (Adelani et al., 2023). Seti hizi za data zinajumuisha hadi lugha 20 za Afrika, ikiwa ni pamoja na isiXhosa na/au isiZulu. Makala husika pia hupima PLMs nyingi zilizopo za lugha nyingi kwenye seti za data. Vile vile, Alabi et al. (2022) wanapima PLMs kadhaa kwenye seti yao ya data ya ANTC, shughuli ya uainishaji wa mada za habari kwa lugha 5 za Afrika ikiwa ni pamoja na isiZulu. Katika ANTC na seti za data za Masakhane, Afro-XLMR (Alabi et al., 2022) kwa ujumla hujitokeza kama PLM yenye nguvu zaidi ya lugha nyingi kwa jumla.

PLM za Lugha Nyingi PLM chache za lugha nyingi sana (zaidi ya lugha 100) hujumuisha isiXhosa au isiZulu katika mafunzo yao ya awali. Kati ya PLMs za encoder pekee, XLM-R (Conneau et al., 2020) inajumuisha isiXhosa. Kati ya PLMs za encoder-decoder, mT5 (Xue et al., 2021) na ByT5 (Xue et al., 2022) zinajumuisha isiXhosa na isiZulu. Hakuna kazi hizi zinazotathmini katika lugha yoyote ya Nguni.

PLMs kwa lugha za Afrika AfroLM (Dossou et al., 2022) imefunzwa kuanzia mwanzo kwa ujifunzaji amilifu kwenye lugha 23 za Afrika, ikiwa ni pamoja na isiXhosa na isiZulu. Afro-XLMR (Alabi et al., 2022) inabadilisha XLM-R kwa lugha 17 za Afrika, ikiwa ni pamoja na isiXhosa na isiZulu. Wanafikia hili kupitia uboreshaji modeli unaobadilika wa lugha nyingi, ambao unamaanisha kuchukua vituo vya kuhifadhi (checkpoints) vya modeli na kuendeleza mafunzo yao ya awali kwenye korasi ya lugha zilizochaguliwa.

Adelani et al. (2022a) hutumia mbinu hiyohiyo kwa PLM za encoder-decoder, ambapo urekebishaji unajumuisha mafunzo ya kuendelea ya kuondoa kelele ya span. Wanarekebisha mT5 na ByT5 kwa lugha 17 za Afrika, zikiwemo isiXhosa na isiZulu, ili kuzalisha AfriMT5 na AfriByT5 mtawalia. Kazi yao inalenga katika MT (ikiwa ni pamoja na isiZulu ←→ Kiingereza), kwa hivyo hawafanyi tathmini ya mifano hii katika kazi nyingine yoyote ya NLG. Katika majaribio ya MT, wanagundua kuwa urekebishaji wa lugha nyingi huboresha utendaji na kuwa AfriByT5 inafanya vizuri zaidi kuliko AfriMT5.

## 3 DATA

Tunakusanya data zinazopatikana kwa umma kwa ajili ya kufunza na kutathmini PLMs za Nguni. Baadhi ya seti za data zinahitaji usafi na ugawaji katika seti za mafunzo/uthibitishaji/ujaribio. Pia tunachakata awali seti za data za makala ya habari ili kuzitumia kwa uzalishaji wa vichwa vya habari.

## 3.1 KUBADILISHA CORPUS

Ili kurekebisha PLM, tunaendeleza mafunzo yao ya modeli ya lugha kwenye korasi ya Nguni pekee, tukiboresha lengo lao la awali la mafunzo ya awali. Tunaunda korasi ya Nguni yenye tokeni 260,950,000 kwa kuchanganya korasi za monolingual zinazopatikana kwa umma kwa lugha zote 4. Ukubwa wa korasi husika za lugha moja unaonyeshwa katika safu ya mwisho ya Jedwali 7, ambayo pia inaangazia kuwa mifano yetu iliyorekebishwa ndiyo ya kwanza kufunzwa kwa isiNdebele na Siswati.

Kwa isiXhosa na isiZulu tunatumia data kutoka mC4 corpus (Xue et al., 2021). Korasi hizi zimekusanywa kupitia mtandao, hivyo ingawa ukubwa wake ni faida kwa mafunzo, hii inakuja na gharama ya data ya ubora wa chini (Kreutzer et al., 2022). Kwa isiNdebele na Siswati tunajumuisha NCHLT Text corpora yao (Eiselen & Puttkammer, 2014), ambayo inajumuisha nyaraka za serikali ya Afrika Kusini, makala zinazoshughulikia maeneo mbalimbali, na fasihi andishi.

Jedwali 7 linaonyesha usio na usawa katika upatikanaji wa data kati ya lugha za Nguni, ambapo isiXhosa na isiZulu zina korpa kubwa zaidi kuliko isiNdebele na Siswati. Ili kupunguza hili, tunapandisha sampuli za data kutoka kwa isiNdebele na Siswati kwa kutumia usambazaji huo huo wa sampuli za multinomial uliotumika kufunza XLM-R (Conneau et al., 2020) na α = 0.3.

## 3.2 UTHIBITISHO WA UFAHAMU WA LUGHA ASILI (NLU)

Kiwango chetu cha NLU kinajumuisha kazi 4 na data 8. Baadhi ya data zinagusa isiXhosa au isiZulu pekee, lakini kwa kila kazi tuna angalau data moja inayojumuisha lugha zote 4, na kuruhusu majaribio ya kati ya lugha. Data za SADiLaR na NCHLT zinapatikana kwa umma kama seti za data zenye maelezo ghafi (hazijatengwa katika seti za mafunzo na tathmini), kwa hivyo tumegawanya hizi katika seti za mafunzo/uthibitisho/majaribio (80%/10%/10%).

Utambuzi wa huluki zenye majina (NER) Masakha-NER (Adelani et al., 2022c) unahusu lugha 20 za Afrika ikiwa ni pamoja na isiXhosa na isiZulu. Maandishi yaliyowekewa lebo yanatolewa kutoka kwenye makala za gazeti. SADiLaR NER (Eiselen, 2016a) ina maandishi yenye lebo ya nyanja ya serikali kwa lugha 10 za Afrika Kusini, ikiwemo lugha zote 4 za Nguni.

Uwekaji lebo wa aina za maneno (POS) MasakhaPOS (Dione et al., 2023) unahusu lugha 20 za Afrika zikiwemo isiXhosa na isiZulu, ambazo zina makala ya habari zilizowekewa lebo. NLAPOST ni sehemu ya mkusanyiko wa maelezo ya maandishi ya serikali katika lugha zote 4 za Nguni (Gaustad & Puttkammer, 2022) na ilitumika kwa kazi ya pamoja juu ya Nguni POS tagging (Pannach et al., 2022).

MasakhaNEWS (Adelani et al., 2023) na ANTC (Alabi et al., 2022) ni seti za data za uainishaji wa mada za habari kwa lugha 16 na 5 za Afrika. MasakhaNEWS inajumuisha isiXhosa na ANTC inajumuisha isiZulu, kila kesi ikiwa na lebo za makala za habari katika moja ya makundi 5 yanayowezekana (k.mf. michezo, siasa). NCHLT Genre (Snyman et al., 2011) ni mkusanyiko wa makala za serikali katika lugha 10 za Afrika Kusini. Kwa lugha zote 4 za Nguni kila makala imewekwa alama kama moja ya makundi 3 (siyo ya kubuni neutral, si ya kubuni subjective, au si ya kubuni objective).

Ugawaji wa virai Ugawaji wa virai (Abney, 1992) huagiza maneno kwenye vipande visivyo na mzunguko vya maneno mengi ya makundi makuu ya kisintaksia (k.m. kirai nomino, kirai kitenzi). Ni hatua ya kati kati ya POS na miti ya sintaksia. NCHLT Phrase Chunking (Eiselen, 2016b) ni seti ya data ya maandishi ya serikali yenye lebo za virai kwa lugha 10 za Afrika Kusini, ikiwa ni pamoja na lugha zote 4 za Nguni.

## 3.3 TATHMINI YA UZALISHAJI WA LUGHA ASILIA (NLG)

Chaguzi za kutathmini Nguni NLG ni mdogo kwa data-kwa-maandishi. Ili kuboresha hali hii tunarekebisha data 2 kwa ajili ya kazi ya kutengeneza kichwa cha habari. Zaidi ya hayo, tunafanya uboreshaji wa mifano kwa ajili ya MT.

Data-to-text T2X (Meyer & Buys, 2024) ni seti ya data ya data-to-text ya isiXhosa. Ina tatu-tatu za (mhusika, uhusiano, kitu) zinazolinganishwa na maandishi ya maelezo kwa lugha ya isiXhosa, kwa mfano (France, currency, Euro) → "Imali yaseFransi yi-Euro" ("The currency of France is the Euro"). Iliundwa kwa kutafsiri sehemu ya seti ya data ya WebNLG ya Kiingereza (Gardent et al., 2017). Ni seti ya data pekee ya kazi ya uzalishaji wa maandishi inayopo kwa lugha ya Nguni.

Kuzalisha vichwa vya habari kulingana na makala inaweza kuwekwa kama kazi ya muhtasari wa mpangilio hadi mpangilio (Rush et al., 2015). Seti nyingi za data zinazopo kwa lugha za Nguni zina makala za habari, kwa hivyo tunatumia hili kuunda seti za data za uzalishaji wa kichwa cha habari. Data ya MasakhaNEWS (Adelani et al., 2023) ina nguzo tofauti kwa maandishi ya makala na kichwa cha habari, ambayo tunatoa ili kuunda jozi za maandishi-kichwa cha habari kwa kazi ya uzalishaji wa kichwa cha habari cha isiXhosa.

Vuk'uzenzele (Lastrucci et al., 2023) ina makala za habari za serikali katika lugha zote 4 za Nguni. Tunatoa jozi za kichwa cha habari na habari kwa utaratibu wa kiotomatiki na kufuta kwa mkono mifano iliyochakatwa vibaya. Seti za data ni ndogo mno kwa ajili ya uboreshaji (takriban mifano 150 kwa kila lugha), kwa hivyo tunazitumia tu kutathmini modeli zilizoboreshwa kwenye utengenezaji wa vichwa vya habari vya MasakhaNEWS. MasakhaNEWS na Vuk'uzenzele zinajumuisha maeneo na lugha tofauti, kwa hivyo hii inajaribu utendaji wa kati ya maeneo na kati ya lugha bila mafunzo yoyote.

Tafsiri ya mashine (MT) Katika ukosefu wa data nyingi za NLG, MT inatoa fursa za ziada za kutathmini uwezo wa uzalishaji wa maandishi ya lugha za Nguni. Tunatumia seti 2 za data za MT za lugha nyingi: tafsiri kutoka Kiingereza hadi lugha za Nguni kwa seti ya data ya Autshumato (McKellar & Puttkammer, 2020) na tafsiri kati ya lugha za Nguni kwa WMT22 (Adelani et al., 2022b).

## 4 MODELI

Tunafuata uboreshaji modeli unaobadilika wa lugha nyingi wa Alabi et al. (2022), ambao wanaboresha PLM kwa lugha 17 za Afrika. Mtazamo wetu ni mdogo zaidi katika uwanja wa lugha, ukilenga lugha za Nguni. Kwa kuwa zinauhusishwa, tunatarajia kiwango cha juu cha uhamishaji wa kati ya lugha wakati wa urekebishaji. Hii inaweza hasa kufaa kwa lugha zenye rasilimali ndogo za isiNdebele na Siswati.

Sisi hufanya majaribio kwa ajili ya Nguni-PLMs zetu, PLMs zao za awali ambazo hazijabadilishwa, kama vile aina ambazo zimebadilishwa kwa ajili ya seti kubwa ya lugha za Afrika. Hilo linatuwezesha kulinganisha PLM katika hatua mbalimbali: (1) hakuna mabadiliko yoyote, (2) kubadilishwa kwa lugha mbalimbali za Kiafrika, na (3) kuzoea lugha za Kinguni.

## 4.1 NLU

## 4.1.1 MISINGI YA ULINGANISHO

XLM-R (Conneau et al., 2020) huongeza kiwango cha uundaji wa modeli ya lugha iliyofichwa (MLM) kati ya lugha hadi lugha 100 ikiwa ni pamoja na isiXhosa. Tunarekebisha XLM-R-large na kutumia modeli asilia kama baseline. Pia tunatumia Afro-XLMR-large (Alabi et al., 2022) kama msingi, ambayo inabadilisha XLM-R-large kwa lugha 17 za Afrika ikiwa ni pamoja na isiXhosa na isiZulu.

## 4.1.2 NGUNI-XLMR-LARGE

Tunarekebisha XLM-R-large kwa lugha za Nguni kupitia mafunzo ya MLM yaliyofuatilia. Nguni-XLMR-large inapanua ujuzi wa lugha nyingi wa XLM-R-large ili kukidhi lugha zote za Nguni. Katika mafunzo ya awali ya XLM-R, isiXhosa ilifanya sehemu ndogo sana ya korasi ya lugha nyingi. Korasi yetu ya urekebishaji wa Nguni ina sehemu kubwa zaidi ya isiXhosa na inaufunua mfano kwa isiZulu, isiNdebele, na Siswati kwa mara ya kwanza.

## 4.2 NLG

## 4.2.1 MISINGI YA ULINGANISHO

ByT5 (Xue et al., 2022) ni PLM ya maandishi-kwa-maandishi kwa lugha 101, ikiwa ni pamoja na isiXhosa na isiZulu. Imefunzwa kwa lengo la kuondoa kelele ya span la mT5 (Xue et al., 2021), lakini maandishi huchakatwa kama mfuatano wa baiti za UTF-8 badala ya maneno madogo. Tulichagua kurekebisha ByT5 kwa sababu imethibitishwa kuwa inazidi kwa urahisi mifano ya NLG inayotegemea subwords katika lugha zenye rasilimali chache (Edman et al., 2023; Adelani et al., 2022a). Pia tunatathmini Afri-ByT5-base (Adelani et al., 2022a) kama msingi, ambayo hurekebisha ByT5-base kwa lugha 17 za Afrika ikiwa ni pamoja na isiXhosa na isiZulu.

## 4.2.2 NGUNI-BYT5-LARGE

Tunarekebisha ByT5-large kwa lugha za Nguni kupitia mafunzo ya kuendelea ya kuondoa kelele ya span. ByT5 inajumuisha isiXhosa na isiZulu katika data yake ya mafunzo, lakini hufanya sehemu ndogo sana ya korasi yake ya lugha nyingi. Nguni-ByT5-large inajenga juu ya ujuzi wa isiXhosa na isiZulu wa ByT5-large na ni PLM ya kwanza ya maandishi-kwa-maandishi ya lugha nyingi iliyofundishwa kwenye data ya isiNdebele na Siswati.

## 5 MPANGILIO WA MAJARIBIO

Tunatumia Huggingface Transformers (Wolf et al., 2020) ili kurekebisha XLM-R-large na ByT5-large. Nguni-XLMR-large inarekebishwa kwa hatua 600k za mafunzo kwa kiwango cha kujifunza cha 5e-5, hakuna hatua za kupasha joto (warmup), na ukubwa wa kundi wa 80. Nguni-ByT5-large inarekebishwa kwa hatua 10k za mafunzo kwa kiwango cha kujifunza cha 1e-4, hatua 5k za kupasha joto (warmup), na ukubwa wa kundi wa 1024. Utendaji wa uthibitisho ulifikia kiwango cha juu baada ya idadi ya hatua za mafunzo zilizotangazwa. Mafunzo yeto yanagawanywa kwenye GPU 8 za Tesla V100.

## 5.1 NLU

Tunafanyia modeli uboreshaji kwenye seti za data za NLU zilizoorodheshwa katika Sehemu 3.2, kwa kutumia hati za uboreshaji kutoka kazi za awali ambapo zinapatikana (Adelani et al., 2022c; Dione et al., 2023; Adelani et al., 2023; Alabi et al., 2022) na kuzirekebisha hati hizo kwa seti za data ambazo hazijatumika hapo awali kwa uboreshaji (SADiLaR NER, NLAPOST, NHCLT Genre & PC). Tunaripoti matokeo ya seti ya majaribio yaliyokokotolewa wastani katika miendesho 5 ya kurekebisha mfano. Parameta juu za urekebishaji wetu wa NLU zimebainishwa katika Kiambatisho B.1.

p06-01.png

Jedwali 2: Utendaji wa majaribio ya NLU uliokokotolewa wastani katika mikimbio 5. Tunajumuisha mkengeuko wa kawaida kwa mikimbio ya uboreshaji tuliyoifanya wenyewe lakini tunaacha kwa matokeo yaliyochukuliwa kutoka kwa makala zilizopo (kwa kuwa haikuripotiwa). Kwa NER, uainishaji, na ugawaji wa vishazi tunaripoti F1 yenye uzani, huku kwa POS tukiripoti usahihi.

Ili kutathmini zero-shot cross-lingual transfer tunatumia seti 4 za data ambazo zinajumuisha lugha zote 4 za Nguni (SADiLaR NER, NLAPOST, NCHLT Genre, NCHLT PC). Kwa kila shughuli, tunafanya uboreshaji wa mifano kwenye seti za mafunzo za isiXhosa na kuzitathmini kwenye seti za majaribio za lugha nyingine. Sisi tulichagua kutathmini kuhamisha kutoka isiXhosa kwa lugha nyingine, kwa sababu hii ni hali halisi zaidi ya matumizi ya dunia halisi. IsiXhosa inaonekana katika seti za data mara nyingi zaidi kuliko lugha zingine za Nguni, hivyo kuwa na uwezo wa kutumia mifano iliyofundishwa kwenye isiXhosa kwa lugha zingine itakuwa na thamani.

## 5.2 NLG

Parameta juu za urekebishaji wa modeli za NLG zimetajwa katika Kiambatisho B.2. Sisi ni wa kwanza kutumia MasakhaNEWS (Adelani et al., 2023) kwa ajili ya uzalishaji wa kichwa cha habari. Ni ngumu zaidi kuliko T2X kwa sababu ya asili isiyo na muundo wa kazi na seti ndogo ya mafunzo, kwa hivyo tunafanya utafutaji wa gridi kupitia mchanganyiko kadhaa wa parameta juu ili kupata mipangilio bora ya urekebishaji.

Majaribio kati ya lugha Seti za data za Vuk'uzenzele (Lastrucci et al., 2023) ni ndogo sana kugawanywa kuwa seti za mafunzo/mtihani kwa hivyo badala ya kuzitumia kwa urekebishaji na tathmini, tunatumia seti za data kamili kama seti za tathmini. Tunathmini mfumo wetu wa mwisho wa kuzalisha mada za habari wa MasakhaNEWS. MasakhaNEWS inajumuisha isiXhosa pekee, wakati Vuk'uzenzele inajumuisha lugha zote 4 za Nguni. Kwa hiyo tunawasilisha matokeo ya Vuk'uzenzele kama majaribio ya kuvuka-eneo na kuvuka-lugha. Inapima uwezo wa mifano yetu kujumlisha uwezo wao wa kuzalisha vichwa vya habari kwa uwanja usioonekana hapo awali wa Vuk'uzenzele (makala za habari za serikali). Pamoja na sehemu za isiZulu, isiNdebele, na Siswati za Vuk'uzenzele, pia inajaribu uhamisho kati ya lugha kutoka isiXhosa.

p07-01.png

Jedwali 3: Utendaji wa majaribio ya NLU ya zero-shot baina ya lugha baada ya kurekebisha modeli kwenye isiXhosa na kutathmini kwenye isiZulu, isiNdebele, na Siswati. Matokeo yamewastaniwa katika miendo 5 (± mkengeuko wa kawaida). Kwa NER, uainishaji, na ugawaji wa vishazi tunaripoti F1 yenye uzito, wakati kwa POS tunaripoti usahihi.

p07-02.png

Picha 2: Ubora katika uhamisho wa sifuri-shoti kati ya lugha (xh → zu, nr, ss) baada ya uanzishaji. Picha (a) inalinganisha ubora wa Afro-XLMR-large na Nguni-XLMR-large ikilinganishwa na XLM-R-large, wastani wa kazi 4 katika Jedwali 3. Picha (b) inaonyesha jinsi chrF++ inavyobadilika kwa uundaji wa kichwa cha habari cha Vuk'uzenzele baada ya kuanzisha ByT5-base kuwa Afri-ByT5-base na ByT5-large kuwa Nguni-ByT5-large.

Majaribio ya MT Kama shughuli ya ziada ya uzalishaji wa maandishi, tunaboresha mifano yetu ya NLG kwenye MT. Tunaboresha kila mfano mara mbili – kwa tafsiri ya lugha nyingi kutoka Kiingereza hadi (isiZulu, isiNdebele, Siswati) na katika mielekeo yote kati ya (isiXhosa, isiZulu, Siswati).

## 6 MATOKEO

Tunaripoti matokeo ya majaribio yetu ya kurekebisha modeli katika Majedwali 2-6 na kupanga uboreshaji uliopatikana kupitia urekebishaji katika Picha 1 na 2.

## 6.1 NLU

Jedwali 2 inaripoti matokeo yote ya NLU. Katika matukio mengi, Nguni-XLMR inafanya vizuri zaidi kuliko Afro-XLMR, ambayo kwa upande wake inafanya vizuri zaidi kuliko XLM-R. Hii inalingana na matokeo ya wastani ya kazi katika lugha zote za Nguni, kama ilivyoonyeshwa katika Kielelezo 1. Nguni-XLMR inafanya vizuri katika NER, ikifanya vizuri zaidi kuliko msingi wote katika matukio yote isipokuwa moja. Uchanganuzi wa POS unaona faida ndogo, na XLM-R tayari inafikia usahihi unaofanya vizuri zaidi kuliko mifumo bora ya NLAPOST2021 (Pannach et al., 2022). Matokeo ya uainishaji hutofautiana kati ya seti za data. Nguni-XLMR inapata faida kubwa kwenye MasakhaneNEWS na ANTC (inazidi Afro-XLMR kwa asilimia 5.2 kwenye ANTC). Data za uainishaji wa Aina za NCHLT ni rahisi zaidi, kwa hivyo XLM-R inashindana. Uchanganuzi wa msemo unaona faida kubwa zaidi ya wastani ya utendaji wa kazi yoyote, ikionyesha tena kuwa kazi ngumu (uchanganuzi wa msemo upo kati ya uchanganuzi wa POS na uchanganuzi wa sintaksia) zinaweza kufaidika zaidi na uanukiaji.

Afro-XLMR inafanya kazi vizuri zaidi kuliko XLM-R katika lugha zote 4 za Kinguni, hata ingawa imebadilishwa tu kwa ajili ya isiXhosa na isiZulu. Hata hivyo, ukweli kwamba Nguni-XLMR inafanya vizuri zaidi kuliko Afro-XLMR unaonyesha kuwa kuna mkanganyiko hasi mkubwa (Wang et al., 2020) kutoka kwa lugha nyingine katika korasi ya urekebishaji (adaptation) ya Afro-XLMR. Nguni-XLMR inafikia uhamishaji wa kati ya lugha kati ya lugha za Nguni bila mwingiliano kutoka kwa lugha za ziada.

p08-01.png

Jedwali 4: Utendaji wa majaribio katika kazi za uzalishaji wa lugha asilia (NLG) kwa isiXhosa (T2X kutoka data hadi maandishi na uundaji wa kichwa cha habari cha MasakhaNEWS), ukipimwa kupitia vipimo tofauti vya kiotomatiki.

p08-02.png

Jedwali 5: Utendaji wa jaribio la uzalishaji wa vichwa vya habari bila mafunzo ya moja kwa moja baada ya kufanyiwa marekebisho kwenye isiXhosa MasakhaneNEWS na kutathminiwa kwenye Vuk'uzenzele katika lugha zote 4 za Nguni.

Uhamishaji kati ya lugha bila mifano Jedwali 3 linaonyesha matokeo ya majaribio yetu ya NLU ya uhamishaji kati ya lugha bila mifano. Nguni-XLMR inapata alama bora katika matukio yote isipokuwa moja, ikionyesha uwezo wa ufanisi wa kuhamisha lugha katika kazi zote za NLU. Ili kulinganisha uwezo wa uhamishaji kati ya lugha 3 za lengo, tunaonyesha uboreshaji wa jamaa wa Afro-XLMR na Nguni-XLMR juu ya XLM-R uliopunguzwa kwenye kazi zote katika Picha 2(a).

Mifano iliyobadilishwa huboresha sana uhamisho kwa isiNdebele na Siswati, na Nguni-XLMR kuboresha matokeo ya mtihani wa zero-shot katika lugha zote mbili kwa zaidi ya 20%. Nguni-XLMR inaona faida kubwa kuliko Afro-XLMR, ambayo inaweza kuhusishwa na ujumuishaji wa isiNdebele na Siswati katika korasi yake ya urekebishaji. Ujumuishaji wa (ingawa kidogo) kiasi cha maandishi kutoka lugha hizi unathibitisha kuwa bora katika kuchochea uhamisho wa lugha kuliko marekebisho ya lugha nyingi ya Afro-XLMR, ambayo inajumuisha lugha zaidi lakini haijumuishi isiNdebele na Siswati.

## 6.2 NLG

Jedwali 4 linaeleza matokeo ya NLG ya isiXhosa. Katika kazi zote mbili Nguni-ByT5-large unapita misingi yote ya kulinganisha katika vipimo vyote 7. Katika T2X faida ni kubwa, na faida ya pointi 2.0 BLEU juu ya msingi wa pili bora. Uzalishaji wa kichwa cha habari cha MasakhaneNEWS ni kazi ngumu zaidi kuliko T2X, hivyo vipimo ni vya chini sana. Katika hali hii, chrF na chrF++ zinazotegemea herufi ni za taarifa zaidi kuliko BLEU, kwa sababu zinapima mwingiliano wa kiwango cha nusu-neno ambao ni muhimu zaidi kwa lugha ambatizi za Nguni. Nguni-ByT5-large inafanya vizuri zaidi kuliko msingi wote katika vipimo hivi na inafikia alama za chrF++ zinazolingana na alama za MT ya hali ya sasa kwa lugha fulani za Afrika zenye rasilimali ndogo (Team et al., 2022).

Tofauti ya msingi ya ByT5 inafanya kazi vizuri zaidi kuliko toleo kubwa katika kazi zote mbili. Tulifanya kurekebisha vigezo vya juu kwa kila mfano peke yake, kwa hivyo hatuamini hii kutokana na vigezo visivyokamilika. Inawezekana kuwa mifano mikubwa inazidi kufaa kwa seti ndogo za mafunzo. Kwa kulinganisha Afri-ByT5-base na Nguni-ByT5-large na PLMs zao za msingi, tumebaini kuwa marekebisho ya Nguni pekee husababisha ongezeko kubwa katika utendaji (kwa uwiano na kwa ukamilifu). Nguni-ByT5-large inaweza kuwa na ufanisi mdogo kuliko Afri-ByT5-base katika suala la ukubwa wa mfano, lakini inahitaji korasi ndogo ya urekebishaji ili kufikia utendaji bora.

p09-01.png

Jedwali 6: Utendaji wa seti ya majaribio ya MT wa PLMs baada ya uboreshaji kwa ajili ya MT ya lugha nyingi. Mstari wa chini unaonyesha alama bora, wakati herufi nzito inaonyesha alama ambazo tofauti zake kutoka kwa bora hazina umuhimu wa takwimu (kulingana na ujaribu wa bootstrap wa sampuli upya wa jozi na thamani ya p 0.05).

Bila mifano, kati ya nyanja/kati ya lugha Jedwali 5 linatathmini modeli zetu za uundaji wa vichwa vya habari vya MasakhaneNEWS isiXhosa kwenye Vuk'uzenzele. Kwa upande wa MasakhaneNEWS, vipimo ni vya chini sana. Hata hivyo, kutokana na ukosefu wa seti za data za NLG zilizopo kwa lugha za Nguni, matokeo haya yanapaswa kutazamwa kama hatua ya kwanza kuelekea kutathmini uzalishaji wa maandishi ya lugha ya Nguni.

Uboreshaji haujasaidia kwa isiXhosa na isiZulu, kwani ByT5-large ndio mfano bora kwa lugha hizi. Hata hivyo, kwa lugha ambazo hazijafunikwa na mifano ya msingi (isiNdebele na Siswati), marekebisho huboresha uhamisho. Nguni-ByT5-large inafanya vizuri zaidi kuliko mifano yote ya msingi kwa lugha hizi. Picha 2(b) inaonyesha faida za uwiano zilizopatikana na mifano iliyobadilishwa ikilinganishwa na mifano yao ya msingi. Matokeo ni sawa na matokeo ya NLU katika Kielelezo 2(a), isipokuwa kwamba uhamisho wa NLG kwenda kwa isiZulu kwa kweli hupungua baada ya kubadilishwa, labda kwa sababu baadhi ya uwezo wa uhamisho unaojitokeza kutokana na lugha nyingi zaidi hupotea. Nguni-ByT5-large inaboresha uhamishaji wa kati ya lugha kwenda isiNdebele na Siswati (hasa hii ya pili), zaidi kuliko Afri-ByT5-base. Hii inathibitisha matokeo ya majaribio yetu ya NLU ya lugha mbalimbali, ambayo yalionyesha kwamba ubadilishaji wa lugha ya Nguni pekee husababisha uhamisho bora wa lugha mbalimbali kwa lugha za Nguni zenye rasilimali chache kuliko ubadilishaji wa kiwango kikubwa.

Jedwali 6 la Tafsiri ya Lugha Nyingi (MT) lina matokeo ya MT kwa viwango 2 vilivyobadilishwa kwa kila mfano wa NLG. Moja imebadilishwa ili kutafsiri katika mwelekeo 3 wote uliowekwa kwa Autshumato, wakati nyingine imebadilishwa katika zile zilizowekwa kwa WMT22/FLORES. Tunafanya sampuli upya ya bootstrapi iliyooanishwa (Koehn, 2004) ili kupima umuhimu wa kitakwimu. Nguni-ByT5-kubwa hupata matokeo bora ya tathmini kwa maelekezo mengi ya tafsiri, ingawa katika yote isipokuwa matukio 2 maboresho yake hayana umuhimu wa takwimu juu ya ByT5-kubwa. Hata hivyo, faida zilizopatikana na Nguni-ByT5-large katika lugha zote zinaonyesha usawa mkubwa katika uwezo wake wa tafsiri. Afri-ByT5-base kwa kiasi kikubwa inaboresha juu ya ByT5-base, lakini toleo kubwa zaidi zinafaulu vizuri zaidi kuliko yote mbili.

## 7 HITIMISHO

Makala hii ni utafiti wa kwanza wa kina wa PLMs kwa lugha za Nguni. Inatoa muhtasari wa kina wa mazingira yanayotawala katika seti za data na uundaji wa mifano. Kwa jumla hali ya mambo kuhusu PLMs kwa lugha za Nguni imeboreka sana katika miaka ya hivi karibuni. Hata hivyo, bado kuna pengo kubwa kati ya uwezo wa PLMs katika lugha za Nguni, ikilinganishwa na lugha zenye rasilimali nyingi. Nguni-XLMR na Nguni-ByT5 zinaonyesha kuwa hili linaweza kushughulikiwa kwa kiasi kupitia mbinu rahisi kama vile uboreshaji modeli unaobadilika wa lugha nyingi. Zaidi ya hayo, tunaamini kuwa benchimaki yetu ya NGLUEni itatumika na watafiti wa siku zijazo kuweka viwango vya tathmini kwa PLMs za Nguni. Hii inaweza kuwezesha tathmini sahihi zaidi ya uwezo halisi wa PLMs katika lugha za Nguni, mada inayoweka changamoto kubwa katika maandishi yaliyopo.

## SHUKRANI

Kazi hii ilifanyika wakati wa utafiti wa Francois Meyer katika Taasisi ya Taifa ya Teknolojia ya Habari na Mawasiliano (NICT) huko Kyoto, Japan. Francois Meyer pia aliungwa mkono na Taasisi ya Hasso Plattner ya Uhandisi wa Digital, kupitia Shule ya Utafiti wa HPI kwenye Chuo Kikuu cha Cape Town. Kazi hii pia iliungwa mkono kwa sehemu na Taasisi ya Utafiti wa Taifa ya Afrika Kusini (Grant Number: 129850).

## Maelezo

1 https://huggingface.co/nict-astrec-att/nguni-xlmr-large

2 https://huggingface.co/nict-astrec-att/nguni-byt5-large

3 https://www.masakhane.io/

## MAREJEO

Steven P. Abney. Parsing By Chunks, pp. 257–278. Springer Netherlands, Dordrecht, 1992.

David Adelani, Jesujoba Alabi, Angela Fan, Julia Kreutzer, Xiaoyu Shen, Machel Reid, Dana Ruiter, Dietrich Klakow, Peter Nabende, Ernie Chang, Tajuddeen Gwadabe, Freshia Sackey, Bonaventure F. P. Dossou, Chris Emezue, Colin Leong, Michael Beukman, Shamsuddeen Muhammad, Guyo Jarso, Oreen Yousuf, Andre Niyongabo Rubungo, Gilles Hacheme, Eric Peter Wairagala, Muhammad Umair Nasir, Benjamin Ajibade, Tunde Ajayi, Yvonne Gitau, Jade Abbott, Mohamed Ahmed, Millicent Ochieng, Anuoluwapo Aremu, Perez Ogayo, Jonathan Mukiibi, Fatoumata Ouoba Kabore, Godson Kalipe, Derguene Mbaye, Allahsera Auguste Tapo, Victoire Memdjokam Koagne, Edwin Munkoh-Buabeng, Valencia Wagner, Idris Abdulmumin, Ayodele Awokoya, Happy Buzaaba, Blessing Sibanda, Andiswa Bukula, and Sam Manthalu. A few thousand translations go a long way! leveraging pre-trained models for African news translation. In Proceedings of the 2022 Conference of the North American Chapter of the Association for Computational Linguistics: Human Language Technologies, pp. 3053–3070, Seattle, United States, July 2022a. Association for Computational Linguistics. doi: 10.18653/v1/2022.naacl-main.223. URL https://aclanthology.org/2022.naacl-main.223.

David Adelani, Md Mahfuz Ibn Alam, Antonios Anastasopoulos, Akshita Bhagia, Marta R. Costa-jussà, Jesse Dodge, Fahim Faisal, Christian Federmann, Natalia Fedorova, Francisco Guzmán, Sergey Koshelev, Jean Maillard, Vukosi Marivate, Jonathan Mbuya, Alexandre Mourachko, Safiyyah Saleem, Holger Schwenk, and Guillaume Wenzek. Findings of the WMT'22 shared task on large-scale machine translation evaluation for African languages. In Proceedings of the Seventh Conference on Machine Translation (WMT), pp. 773–800, Abu Dhabi, United Arab Emirates (Hybrid), December 2022b. Association for Computational Linguistics. URL https://aclanthology.org/2022.wmt-1.72.

David Adelani, Graham Neubig, Sebastian Ruder, Shruti Rijhwani, Michael Beukman, Chester Palen-Michel, Constantine Lignos, Jesujoba Alabi, Shamsuddeen Muhammad, Peter Nabende, Cheikh M. Bamba Dione, Andiswa Bukula, Rooweither Mabuya, Bonaventure F. P. Dossou, Blessing Sibanda, Happy Buzaaba, Jonathan Mukiibi, Godson Kalipe, Derguene Mbaye, Amelia Taylor, Fatoumata Kabore, Chris Chinenye Emezue, Anuoluwapo Aremu, Perez Ogayo, Catherine Gitau, Edwin Munkoh-Buabeng, Victoire Memdjokam Koagne, Allahsera Auguste Tapo, Tebogo Macucwa, Vukosi Marivate, Mboning Tchiaze Elvis, Tajuddeen Gwadabe, Tosin Adewumi, Orevaoghene Ahia, Joyce Nakatumba-Nabende, Neo Lerato Mokono, Ignatius Ezeani, Chiamaka Chukwuneke, Mofetoluwa Oluwaseun Adeyemi, Gilles Quentin Hacheme, Idris Abdulmumin, Odunayo Ogundepo, Oreen Yousuf, Tatiana Moteu, and Dietrich Klakow. MasakhaNER 2.0: Africa-centric transfer learning for named entity recognition. In Proceedings of the 2022 Conference on Empirical Methods in Natural Language Processing, pp. 4488–4508, Abu Dhabi, United Arab Emirates, December 2022c. Association for Computational Linguistics. doi: 10.18653/v1/2022.emnlp-main.298. URL https://aclanthology.org/2022.emnlp-main.298.

David Ifeoluwa Adelani, Marek Masiak, Israel Abebe Azime, Jesujoba Oluwadara Alabi, Atnafu Lambebo Tonja, Christine Mwase, Odunayo Ogundepo, Bonaventure F. P. Dossou, Akintunde Oladipo, Doreen Nixdorf, Chris Chinenye Emezue, Sana Al-Azzawi, Blessing K. Sibanda, Davis David, Lolwethu Ndolela, Jonathan Mukiibi, Tunde Oluwaseyi Ajayi, Tatiana Moteu Ngoli, Brian Odhiambo, Abraham Toluwase Owodunni, Nnaemeka C. Obiefuna, Shamsuddeen Hassan Muhammad, Saheed Salahudeen Abdullahi, Mesay Gemeda Yigezu, Tajuddeen Rabiu Gwadabe, Idris Abdulmumin, Mahlet Taye Bame, Oluwabusayo Olufunke Awoyomi, Iyanuoluwa Shode, Tolulope Anu Adelani, Habiba Abdulganiy Kailani, Abdul-Hakeem Omotayo, Adetola Adeeko, Afolabi Abeeb, Anuoluwapo Aremu, Olanrewaju Samuel, Clemencia Siro, Wangari Kimotho, Onyekachi Raphael Ogbu, Chinedu E. Mbonu, Chiamaka I. Chukwuneke, Samuel Fanijo, Jessica Ojo, Oyinkansola F. Awosan, Tadesse Kebede Guge, Sakayo Toadoum Sari, Pamela Nyatsine, Freedmore Sidume, Oreen Yousuf, Mardiyyah Oduwole, Ussen Abre Kimanuka, Kanda Patrick Tshinu, Thina Diko, Siyanda Nxakama, Abdulmejid Tuni Johar, Sinodos Gebre, Muhidin Mohamed, S. A. Mohamed, Fuad Mire Hassan, Moges Ahmed Mehamed, Evrard Ngabire, and Pontus Stenetorp. Masakhanews: News topic classification for african languages. 2023.

Jesujoba O. Alabi, David Ifeoluwa Adelani, Marius Mosbach, and Dietrich Klakow. Adapting pre-trained language models to African languages via multilingual adaptive fine-tuning. In Proceedings of the 29th International Conference on Computational Linguistics, pp. 4336–4349, Gyeongju, Republic of Korea, October 2022. International Committee on Computational Linguistics. URL https://aclanthology.org/2022.coling-1.382.

Alexis Conneau, Kartikay Khandelwal, Naman Goyal, Vishrav Chaudhary, Guillaume Wenzek, Francisco Guzmán, Edouard Grave, Myle Ott, Luke Zettlemoyer, and Veselin Stoyanov. Unsupervised cross-lingual representation learning at scale. In Proceedings of the 58th Annual Meeting of the Association for Computational Linguistics, pp. 8440–8451, Online, July 2020. Association for Computational Linguistics. doi: 10.18653/v1/2020.acl-main.747. URL https://aclanthology.org/2020.acl-main.747.

Raj Dabre, Himani Shrotriya, Anoop Kunchukuttan, Ratish Puduppully, Mitesh Khapra, and Pratyush Kumar. IndicBART: A pre-trained model for indic natural language generation. In Findings of the Association for Computational Linguistics: ACL 2022, pp. 1849–1863, Dublin, Ireland, May 2022. Association for Computational Linguistics. doi: 10.18653/v1/2022.findings-acl. 145. URL https://aclanthology.org/2022.findings-acl.145.

Jacob Devlin, Ming-Wei Chang, Kenton Lee, and Kristina Toutanova. BERT: Pre-training of deep bidirectional transformers for language understanding. In Proceedings of the 2019 Conference of the North American Chapter of the Association for Computational Linguistics: Human Language Technologies, Volume 1 (Long and Short Papers), pp. 4171–4186, Minneapolis, Minnesota, June 2019. Association for Computational Linguistics. doi: 10.18653/v1/N19-1423. URL https://aclanthology.org/N19-1423.

Cheikh M. Bamba Dione, David Ifeoluwa Adelani, Peter Nabende, Jesujoba Alabi, Thapelo Sindane, Happy Buzaaba, Shamsuddeen Hassan Muhammad, Chris Chinenye Emezue, Perez Ogayo, Anuoluwapo Aremu, Catherine Gitau, Derguene Mbaye, Jonathan Mukiibi, Blessing Sibanda, Bonaventure F. P. Dossou, Andiswa Bukula, Rooweither Mabuya, Allahsera Auguste Tapo, Edwin Munkoh-Buabeng, Victoire Memdjokam Koagne, Fatoumata Ouoba Kabore, Amelia Taylor, Godson Kalipe, Tebogo Macucwa, Vukosi Marivate, Tajuddeen Gwadabe, Mboning Tchiaze Elvis, Ikechukwu Onyenwe, Gratien Atindogbe, Tolulope Adelani, Idris Akinade, Olanrewaju Samuel, Marien Nahimana, Théogène Musabeyezu, Emile Niyomutabazi, Ester Chimhenga, Kudzai Gotosa, Patrick Mizha, Apelete Agbolo, Seydou Traore, Chinedu Uchechukwu, Aliyu Yusuf, Muhammad Abdullahi, and Dietrich Klakow. MasakhaPOS: Part-of-speech tagging for typologically diverse African languages. In Proceedings of the 61st Annual Meeting of the Association for Computational Linguistics (Volume 1: Long Papers), pp. 10883–10900, Toronto, Canada, July 2023. Association for Computational Linguistics. doi: 10.18653/v1/2023.acl-long.609. URL https://aclanthology.org/2023.acl-long.609.

Bonaventure F. P. Dossou, Atnafu Lambebo Tonja, Oreen Yousuf, Salomey Osei, Abigail Oppong, Iyanuoluwa Shode, Oluwabusayo Olufunke Awoyomi, and Chris Emezue. AfroLM: A self-active learning-based multilingual pretrained language model for 23 African languages. In Proceedings of The Third Workshop on Simple and Efficient Natural Language Processing (SustaiNLP), pp. 52–64, Abu Dhabi, United Arab Emirates (Hybrid), December 2022. Association for Computational Linguistics. doi: 10.18653/v1/2022.sustainlp-1.11. URL https://aclanthology.org/2022.sustainlp-1.11.

David M. Eberhard, Gary F. Simons, and Charles D. Fenning. Ethnologue. 2019.

Abteen Ebrahimi, Manuel Mager, Arturo Oncevay, Vishrav Chaudhary, Luis Chiruzzo, Angela Fan, John Ortega, Ricardo Ramos, Annette Rios, Ivan Vladimir Meza Ruiz, Gustavo Giménez-Lugo, Elisabeth Mager, Graham Neubig, Alexis Palmer, Rolando Coto-Solano, Thang Vu, and Katharina Kann. AmericasNLI: Evaluating zero-shot natural language understanding of pretrained multilingual models in truly low-resource languages. In Proceedings of the 60th Annual Meeting of the Association for Computational Linguistics (Volume 1: Long Papers), pp. 6279–6299, Dublin, Ireland, May 2022. Association for Computational Linguistics. doi: 10.18653/v1/2022.acl-long. 435. URL https://aclanthology.org/2022.acl-long.435.

Lukas Edman, Gabriele Sarti, Antonio Toral, Gertjan van Noord, and Arianna Bisazza. Are character-level translations worth the wait? comparing character- and subword-level models for machine translation, 2023.

Roald Eiselen. Government domain named entity recognition for South African languages. In Proceedings of the Tenth International Conference on Language Resources and Evaluation (LREC'16), pp. 3344–3348, Portorož, Slovenia, May 2016a. European Language Resources Association (ELRA). URL https://aclanthology.org/L16-1533.

Roald Eiselen. South African language resources: Phrase chunking. In Proceedings of the Tenth International Conference on Language Resources and Evaluation (LREC'16), pp. 689–693, Portorož, Slovenia, May 2016b. European Language Resources Association (ELRA). URL https://aclanthology.org/L16-1109.

Roald Eiselen and Martin Puttkammer. Developing text resources for ten South African languages. In Proceedings of the Ninth International Conference on Language Resources and Evaluation (LREC'14), pp. 3698–3703, Reykjavik, Iceland, May 2014. European Language Resources Association (ELRA). URL http://www.lrec-conf.org/proceedings/lrec2014/pdf/1151_Paper.pdf.

Claire Gardent, Anastasia Shimorina, Shashi Narayan, and Laura Perez-Beltrachini. Creating training corpora for NLG micro-planners. In Proceedings of the 55th Annual Meeting of the Association for Computational Linguistics (Volume 1: Long Papers), pp. 179–188, Vancouver, Canada, July 2017. Association for Computational Linguistics. doi: 10.18653/v1/P17-1017. URL https://aclanthology.org/P17-1017.

Tanja Gaustad and Martin J. Puttkammer. Linguistically annotated dataset for four official south african languages with a conjunctive orthography: Isindebele, isixhosa, isizulu, and siswati. Data in Brief, 41, 2022.

Philipp Koehn. Statistical significance tests for machine translation evaluation. In Proceedings of the 2004 Conference on Empirical Methods in Natural Language Processing, pp. 388–395, Barcelona, Spain, July 2004. Association for Computational Linguistics. URL https://aclanthology.org/W04-3250.

Julia Kreutzer, Isaac Caswell, Lisa Wang, Ahsan Wahab, Daan van Esch, Nasanbayar Ulzii-Orshikh, Allahsera Tapo, Nishant Subramani, Artem Sokolov, Claytone Sikasote, Monang Setyawan, Supheakmungkol Sarin, Sokhar Samb, Benoît Sagot, Clara Rivera, Annette Rios, Isabel Papadimitriou, Salomey Osei, Pedro Ortiz Suarez, Iroro Orife, Kelechi Ogueji, Andre Niyongabo Rubungo, Toan Q. Nguyen, Mathias Müller, André Müller, Shamsuddeen Hassan Muhammad, Nanda Muhammad, Ayanda Mnyakeni, Jamshidbek Mirzakhalov, Tapiwanashe Matangira, Colin Leong, Nze Lawson, Sneha Kudugunta, Yacine Jernite, Mathias Jenny, Orhan Firat, Bonaventure F. P. Dossou, Sakhile Dlamini, Nisansa de Silva, Sakine Çabuk Ballı, Stella Biderman, Alessia Battisti, Ahmed Baruwa, Ankur Bapna, Pallavi Baljekar, Israel Abebe Azime, Ayodele Awokoya, Duygu Ataman, Orevaoghene Ahia, Oghenefego Ahia, Sweta Agrawal, and Mofetoluwa Adeyemi. Quality at a glance: An audit of web-crawled multilingual datasets. Transactions of the Association for Computational Linguistics, 10:50–72, 2022. doi: 10.1162/tacl a 00447. URL https://aclanthology.org/2022.tacl-1.4.

Taku Kudo. Subword regularization: Improving neural network translation models with multiple subword candidates. In Proceedings of the 56th Annual Meeting of the Association for Computational Linguistics (Volume 1: Long Papers), pp. 66–75, Melbourne, Australia, July 2018. Association for Computational Linguistics. doi: 10.18653/v1/P18-1007. URL https://aclanthology.org/P18-1007.

Richard Lastrucci, Jenalea Rajab, Matimba Shingange, Daniel Njini, and Vukosi Marivate. Preparing the vuk'uzenzele and ZA-gov-multilingual South African multilingual corpora. In Proceedings of the Fourth workshop on Resources for African Indigenous Languages (RAIL 2023), pp. 18–25, Dubrovnik, Croatia, May 2023. Association for Computational Linguistics. URL https://aclanthology.org/2023.rail-1.3.

Ilya Loshchilov and Frank Hutter. Decoupled weight decay regularization. In ICLR, 2019. URL https://openreview.net/forum?id=Bkg6RiCqY7.

Cindy McKellar and Martin Puttkammer. Dataset for comparable evaluation of machine translation between 11 south african languages. Data in Brief, 29:105146, 04 2020. doi: 10.1016/j.dib.2020. 105146.

Francois Meyer and Jan Buys. Triples-to-isixhosa (t2x): Addressing the challenges of low-resource agglutinative data-to-text generation, 2024.

Franziska Pannach, Francois Meyer, Edgar Jembere, and Sibonelo Zamokuhle Dlamini. Nlapost2021 1st shared task on part-of-speech tagging for nguni languages. Journal of the Digital Humanities Association of Southern Africa, 3(01), Feb. 2022. doi: 10.55492/dhasa.v3i01.3865. URL https://upjournals.up.ac.za/index.php/dhasa/article/view/3865.

Alexander M. Rush, Sumit Chopra, and Jason Weston. A neural attention model for abstractive sentence summarization. In Proceedings of the 2015 Conference on Empirical Methods in Natural Language Processing, pp. 379–389, Lisbon, Portugal, September 2015. Association for Computational Linguistics. doi: 10.18653/v1/D15-1044. URL https://aclanthology.org/D15-1044.

Noam Shazeer and Mitchell Stern. Adafactor: Adaptive learning rates with sublinear memory cost. In Jennifer G. Dy and Andreas Krause (eds.), Proceedings of the 35th International Conference on Machine Learning, ICML 2018, Stockholmsmässan, Stockholm, Sweden, July 10-15, 2018, volume 80 of Proceedings of Machine Learning Research, pp. 4603–4611. PMLR, 2018. URL http://proceedings.mlr.press/v80/shazeer18a.html.

Dirk Snyman, Gerhard Van Huyssteen, and Walter Daelemas. Cross-lingual genre classification for closely related languages. In Proceedings of the 2011 Conference of the Pattern Recognition Association of South Africa, 2011.

NLLB Team, Marta R. Costa-jussà, James Cross, Onur Çelebi, Maha Elbayad, Kenneth Heafield, Kevin Heffernan, Elahe Kalbassi, Janice Lam, Daniel Licht, Jean Maillard, Anna Sun, Skyler Wang, Guillaume Wenzek, Al Youngblood, Bapi Akula, Loic Barrault, Gabriel Mejia Gonzalez, Prangthip Hansanti, John Hoffman, Semarley Jarrett, Kaushik Ram Sadagopan, Dirk Rowe, Shannon Spruit, Chau Tran, Pierre Andrews, Necip Fazil Ayan, Shruti Bhosale, Sergey Edunov, Angela Fan, Cynthia Gao, Vedanuj Goswami, Francisco Guzmán, Philipp Koehn, Alexandre Mourachko, Christophe Ropers, Safiyyah Saleem, Holger Schwenk, and Jeff Wang. No language left behind: Scaling human-centered machine translation, 2022.

Xinyi Wang, Sebastian Ruder, and Graham Neubig. Multi-view subword regularization. In Proceedings of the 2021 Conference of the North American Chapter of the Association for Computational Linguistics: Human Language Technologies, pp. 473–482, Online, June 2021. Association for Computational Linguistics. doi: 10.18653/v1/2021.naacl-main.40. URL https://aclanthology.org/2021.naacl-main.40.

Zirui Wang, Zachary C. Lipton, and Yulia Tsvetkov. On negative interference in multilingual models: Findings and a meta-learning treatment. In Proceedings of the 2020 Conference on Empirical Methods in Natural Language Processing (EMNLP), pp. 4438–4450, Online, November 2020. Association for Computational Linguistics. doi: 10.18653/v1/2020.emnlp-main.359. URL https://aclanthology.org/2020.emnlp-main.359.

Thomas Wolf, Lysandre Debut, Victor Sanh, Julien Chaumond, Clement Delangue, Anthony Moi, Pierric Cistac, Tim Rault, Remi Louf, Morgan Funtowicz, Joe Davison, Sam Shleifer, Patrick von Platen, Clara Ma, Yacine Jernite, Julien Plu, Canwen Xu, Teven Le Scao, Sylvain Gugger, Mariama Drame, Quentin Lhoest, and Alexander Rush. Transformers: State-of-the-art natural language processing. In Proceedings of the 2020 Conference on Empirical Methods in Natural Language Processing: System Demonstrations, pp. 38–45, Online, October 2020. Association for Computational Linguistics. doi: 10.18653/v1/2020.emnlp-demos.6. URL https://aclanthology.org/2020.emnlp-demos.6.

Linting Xue, Noah Constant, Adam Roberts, Mihir Kale, Rami Al-Rfou, Aditya Siddhant, Aditya Barua, and Colin Raffel. mT5: A massively multilingual pre-trained text-to-text transformer. In Proceedings of the 2021 Conference of the North American Chapter of the Association for Computational Linguistics: Human Language Technologies, pp. 483–498, Online, June 2021. Association for Computational Linguistics. doi: 10.18653/v1/2021.naacl-main.41. URL https://aclanthology.org/2021.naacl-main.41.

Linting Xue, Aditya Barua, Noah Constant, Rami Al-Rfou, Sharan Narang, Mihir Kale, Adam Roberts, and Colin Raffel. ByT5: Towards a token-free future with pre-trained byte-to-byte models. Transactions of the Association for Computational Linguistics, 10:291–306, 2022. doi: 10.1162/tacl a 00461. URL https://aclanthology.org/2022.tacl-1.17.

Judit Ács. Exploring bert's vocabulary., 2019. URL http://juditacs.github.io/2019/02/19/bert-tokenization-stats.html.

## A UKUBWA WA PLM

Nguni-XLMR-large inabadilisha moja kwa moja XLM-R-large, hivyo inashiriki ukubwa wake wa mfano (vigezo 355M - tabaka 24, ukubwa wa kufichwa 1024, ukubwa wa kufichwa wa mbele 4096, vichwa 16) na kamusi yake ya maneno 250k iliyotengenezwa kwa kutumia ULM Kudo (2018).

Nguni-ByT5-large ina ukubwa sawa wa vigezo kama ByT5-large (1.23B - tabaka 36 za encoder, tabaka 12 za decoder, ukubwa wa kufichwa 1536, ukubwa wa kufichwa wa mbele 3840, vichwa 16) na msamiati sawa wa thamani 256 zinazowezekana za baiti.

## B MAELEZO YA UBORESHAJI MODELI

## B.1 NLU

Tunaboresha mifano yetu yote kwa kutumia kiboreshaji cha AdamW (Loshchilov & Hutter, 2019) kwa epoki 20 kwa kiwango cha kujifunza cha 5e-5 (isipokuwa uainishaji, ambapo tulitumia kiwango cha kujifunza cha 2e-5), na hakuna hatua za kupasha joto (warmup). Awali tulitumia ukubwa wa kundi wa 32 katika kazi zote, lakini hii ilisababisha mafunzo yasiyostabilika katika data zisizolingana (mfumo ulikuwa ukiainisha mifano yote kama darasa la wengi). Katika hali ambapo hii ilishuhudiwa, tulitumia ukubwa mkubwa wa kundi (128) kwa mafunzo yanayostabilika zaidi.

## B.2 NLG

Tunaboresha modeli za NLG kwenye T2X hadi hasara ya uthibitishaji inapoongezeka, ambayo ni kabla ya epoka 5 kwa modeli zote. Tunatumia kiboreshaji cha Adafactor (Shazeer & Stern, 2018) kwa kiwango cha kujifunza cha 1e-4, bila kupasha joto (warmup), na ukubwa wa kundi wa 4.

Kwa ajili ya uundaji wa vichwa vya habari vya MasakhaNEWS (Adelani et al., 2023), tunaboresha mifumo kwa kutumia Adafactor na bila kupasha joto (warmup), kwa kutafuta kwenye gridi ya viwango vya kujifunza {1e-2, 1e-3, 1e-4} na ukubwa wa kundi {2, 4, 8}. Utendaji wa uthibitishaji unafikia kilele kwa kiwango cha kujifunza cha 1e-3 na saizi ya batch ya 2.

Kwa majaribio yetu ya MT tunafuata vigezo vya juu vya Adelani et al. (2022a), tukitumia kiwango cha kujifunza cha 1e-5, kushuka kwa mstari, hakuna hatua za kupasha joto (warmup), ukubwa wa kundi wa 16, na kufunza kwa vipindi 3 vya korasi ya mafunzo. Kila sentensi ya chanzo imeunganishwa na kiambishi awali kinachoelezea mwelekeo wa tafsiri k.m. "Translate English to Xhosa" wakati wa mafunzo na majaribio.

p14-01.png

Jedwali 7: Takwimu za wasemaji wa lugha na ukubwa wa korasi kwa kila lugha kwa PLM tofauti.
