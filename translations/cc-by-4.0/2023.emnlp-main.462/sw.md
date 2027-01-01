> Machine translation (sw) of "Somali Information Retrieval Corpus: Bridging the Gap between Query Translation and Dedicated Language Resources" by Abdisalam Badel, Ting Zhong, Wenxin Tai, Fan Zhou, https://aclanthology.org/2023.emnlp-main.462/, licensed Creative Commons Attribution 4.0 International (https://creativecommons.org/licenses/by/4.0/). Translation by Ernst van Gassen (Arktos AI Lab), made with open models (fix-deepseek-v4-pro, fix-qwen3.6-27b, glossary, opus-mt, qwen3.6-27b, rescue-deepseek-v4-pro-bank); checked against the original by automated review, and sentences with errors were replaced by another open-model translation; not reviewed by a human; changes were made.

## Korasi ya Utafutaji wa Habari za Kisomali: Kupunguza Pengo kati ya Tafsiri ya Swali na Rasilimali Maalum za Lugha

Abdisalam Badel, Ting Zhong, Wenxin Tai, Fan Zhou

**Taasisi**  
Abdisalam Mahamed Badel<sup>1</sup>, Ting Zhong<sup>1</sup>, Wenxin Tai<sup>1,2</sup> ∗, Fan Zhou<sup>1,2</sup>  
<sup>1</sup>University of Electronic Science and Technology of China, Chengdu, Sichuan, China  
<sup>2</sup>Kashi Institute of Electronics and Information Industry, Kashi, Xinjiang, China  
, , ,  


## Muhtasari

Ingawa kuna matumizi yanayoongezeka ya lugha ya Kisomali katika nyanja mbalimbali za mtandaoni, utafiti kuhusu utafutaji wa habari za lugha ya Kisomali bado ni mdogo na unategemea hasa tafsiri ya swali kutokana na ukosefu wa korasi maalum. Ili kutatua tatizo hili, tulishirikiana na wataalamu wa lugha na watafiti wa uchakataji wa lugha asilia (NLP) kuunda korasi yenye maelezo kwa ajili ya utafutaji wa habari za Kisomali. Korasi hii inajumuisha hati 2335 zilizokusanywa kutoka tovuti mbalimbali maarufu za mtandaoni, kama vile hiiraan online, dhacdo net, na vitabu vya mashairi ya Kisomali. Tunaeleza jinsi korasi ilivyoundwa, na tunaunda mfumo wa utafutaji wa habari za lugha ya Kisomali kwa kutumia mbinu ya upanuzi wa swali kwa maoni ya uhusika bandia (PRF) kwenye korasi. Kumbuka kwamba kukusanya seti ya data kama hiyo kwa lugha ya Kisomali yenye rasilimali chache kunaweza kusaidia kushinda vizuizi vya NLP, kama vile ukosefu wa seti za data zinazopatikana kwa njia ya kielektroniki. Ambayo, ikiwa inapatikana, inaweza kuwezesha uundaji wa zana na programu mbalimbali za NLP kama vile kujibu maswali na uainishaji wa maandishi. Pia inawapa watafiti rasilimali muhimu kwa ajili ya kuchunguza na kuunda mbinu na mikabala mipya kwa Kisomali.

## 1 UTANGULIZI

Tafiti za utafutaji wa habari (IR) husaidia kubuni mbinu muhimu za kutoa taarifa kutoka mkusanyiko mkubwa wa data (Bhavadharani et al., 2019). Kuna matumizi kadhaa ya IR ambapo injini ya utafutaji ndiyo matumizi yanayojulikana zaidi. Hata hivyo, juhudi zilizofanywa kuunda programu kama hizo za utafutaji wa habari kwa lugha ya Kisomali ni chache na hutegemea hasa tafsiri ya swali (Karakos et al., 2020; Boschee et al., 2019; Ogundepo et al., 2022).

Utafutaji wa habari wa lugha mtambuka una vikwazo fulani, kama vile kupata tafsiri sahihi ya swali la lugha chanzo (Bhattacharya et al., 2016). Kwa hiyo, kujenga korasi ya utafutaji wa habari ya Kisomali kutachangia kwa kiasi kikubwa katika machapisho ya utafiti yaliyopo. Korasi hii itasaidia watafiti kufanya utafiti zaidi juu yake au kuitumia katika maeneo mengine ya NLP. Hasa, inaweza kutumika kwa kazi zinazohusiana na uainishaji wa maandishi na madhumuni ya utafiti wa kujibu maswali. Hadi sasa, utafiti uliopo juu ya lugha ya Kisomali haujatoa korasi ya lugha moja kwa lugha hii. Ukosefu wa rasilimali muhimu za kidijitali ndio kikwazo kikuu cha kuendeleza teknolojia za lugha katika lugha mbalimbali zenye rasilimali chache (Babirye et al., 2022). Hivyo, kujenga seti za data za kielektroniki kama vile korasi ya tathmini ya mfumo wa IR kunatoa msaada mkubwa kwa jamii ya kisayansi. Korasi kama seti ya data ya kielektroniki inachangia kwa kiasi kikubwa katika uchunguzi wa lugha kwa njia nyingi, kama vile sintaksi, semantiki, na diskosi (Rayson et al., 2006). Korasi yenye ufafanuzi ni zana yenye nguvu kwa ajili ya tathmini na uboreshaji wa mifumo ya IR (Kazai et al., 2012).

Katika makala hii, tuliunda korasi ya IR kwa lugha ya Kisomali. Korasi hiyo ina ufafanuzi ulioandaliwa kwa mikono kwa kuandaa kundi la maswali na maamuzi husika yaliyotumika kutathmini korasi kulingana na mahitaji ya Text Retrieval Conference (TREC). Baada ya korasi kujengwa, tuliitathmini kwa kutumia mbinu ya upanuzi wa swali ya maoni ya uhusika bandia (PRF). Aina hii ya mbinu ya upanuzi wa swali hufanya kazi kwa dhana kwamba kwanza hurejesha seti ya awali ya hati zilizoorodheshwa juu. Kisha, maneno yanayotokea mara nyingi zaidi kutoka kwenye hati zilizoorodheshwa juu huongezwa kwenye istilahi za awali za swali ili kurekebisha swali, katika hali yetu, istilahi 5 za juu. Istilahi mpya za swali zilizoundwa kisha huwasilishwa kwenye mfumo ili kupata hati muhimu. Mbinu iliyopendekezwa ya utafutaji wa habari za Kisomali imeonyesha utendaji mzuri.

Michango: Michango mikuu ya makala hii ni ya aina tatu:

Tumeunda korasi kwa ajili ya tathmini ya mfumo wa IR wa Kisomali.

Tulipendekeza mbinu yenye msingi wa PRF kutathmini korasi.

Tulitambua orodha ya maneno ya kusimamisha ya Kisomali na kuyatumia kama sehemu ya utafiti.

## 2 KAZI ZINAZOHUSIANA

Zana muhimu kwa IR ni korasi au mkusanyiko wa majaribio, kama ilivyoanzishwa katika (Scholer et al., 2016). Kwa kuunda korasi, algoriti mbalimbali zinaweza kupima ufanisi wa mfumo. Wazo lililotolewa na (Kato et al., 2021), pia linaonyesha kwa nguvu mwelekeo kuelekea data huria kwa uwazi wa kisayansi, (Kato et al., 2021) walipendekeza mkusanyiko mpya wa majaribio kwa utafutaji wa papo kwa papo, wakishughulikia masuala kama vile mbinu zilizotumika na mada zenye changamoto. Zaidi ya hayo, ili kuunda korasi inayoakisi kwa usahihi tabia halisi ya mtumiaji, (Kazai et al., 2012) waligundua makosa ya kimfumo ya uamuzi kwa kulinganisha lebo zilizotolewa na watu tofauti. (Kazai et al., 2012) walichunguza kama wafafanuzi walifuata miongozo, wakifunua visa vinavyowezekana vya upendeleo. Zaidi ya hayo, (Mahamed Badel, 2020) alionyesha matumizi ya thesauri kwa upanuzi wa swali, ambapo maneno yenye maana sawa hutumika kupanua istilahi za swali. Mbinu hii inafanana na kamusi lakini haina mifano. Tafsiri ya swali la lugha nyingi, kama ilivyojaribiwa (Karakos et al., 2020; Boschee et al., 2019; Ogundepo et al., 2022) kwa utafutaji wa taarifa katika lugha zenye rasilimali chache kama Kisomali, inatoa njia yenye matumaini. Zaidi ya hayo, (Vijayalakshmi na Dixit, 2019) walieleza jinsi ontolojia inavyoweza kuboresha upanuzi wa swali, bora kuliko mifumo inayotegemea maneno muhimu. Moduli za mfuatano katika mfumo wa urejeshaji unaotegemea ontolojia hujengana, kwani matokeo ya kila moduli hufahamisha inayofuata.

Mbinu iliyopendekezwa na (Yan and Gao, 2018) pia inahusisha kubadilisha mchakato wa urejeshaji wa PRF, ili kupata hati muhimu zaidi na kupunguza kupuuzwa kwa umakini wa mtumiaji. Hata hivyo, PRF inaweza kuwa nyeti na inapuuza umakini wa mtumiaji, ikiwezekana kusababisha baadhi ya masuala (Alhamed, 2019) alianzisha marekebisho ya swali kwa kutumia PRF, akichanganya mbinu za upanuzi wa istilahi ili kuchagua maneno muhimu kwa maswali ya mtumiaji. Utafiti huu ulisema kwamba idadi ya istilahi za swali haijalishi, lakini wakati mwingine inaweza kupotosha matarajio ya mtumiaji. Kwa muhtasari, hata hivyo, kuna tafiti mbalimbali kuhusu ujenzi wa korasi na mbinu za IR. Utafiti huu unaashiria wa kwanza wa aina yake kwa tathmini ya IR ya lugha ya Kisomali.

Jedwali la 1: Takwimu za korasi ya tathmini ya IR ya Kisomali.

p02-01.png

## 3 KORASI

Katika sehemu hii ya makala, tulifafanua kwa ufupi mchakato wa ujenzi wa korasi na jinsi tulivyoifafanua. Pia tulijadili vyanzo vya data iliyokusanywa. Sehemu hii pia inatanguliza mchakato wa uzalishaji wa maswali na mbinu iliyotumika kupima ubora wa korasi.

## 3.1 Lugha ya Kisomali

Lugha ya Kisomali ni sehemu ya lugha za Kikushi zinazounda tawi la familia ya Kiafro-Asiatiki. Lugha hiyo inazungumzwa Afrika, hasa Pembe ya Afrika (Mohamed, 2013). Lugha ya Kisomali, kama mwanachama wa familia ya Kikushi, ni lugha ya pili inayozungumzwa zaidi katika lugha za Kikushi. Mfumo wake wa uandishi una konsonanti 22, ikijumuisha kipasuo cha glota. Alfabeti ya Kisomali hutumia herufi zote za Kiingereza isipokuwa tatu (Z, V, na P). Alama katika Kisomali ni (b, t, j, x, kh, d, r, s, sh, dh, c, g, f, q, k, l, m, n, w, h, y). Zaidi ya hayo (Mohamed, 2013), lugha ya Kisomali ni lugha ambatizi kwa upande wa miundo ya kimofolojia.

## 3.2 Uzalishaji wa Maswali

Wakati wa utayarishaji wa korasi, kazi ya kwanza tuliyoifanya ilikuwa ni kuzalisha maswali. Kama kazi katika (Esmaili et al., 2014), tumefuata miongozo ya kawaida ya mkusanyiko wa majaribio ya TREC. Kwa hiyo, hapa tunazingatia sehemu tatu: hati, seti ya maswali, na uamuzi wa umuhimu (Majibu sahihi).

Hivyo, ili kuzalisha maswali au mada tuliwahoji moja kwa moja kikundi cha wazungumzaji asilia ili kuwasilisha mahitaji yao ya taarifa kulingana na mada.

Pia tumewauliza watoe maelezo ya kile ambacho mada wanazotafuta zinahusu. Kulingana na seti ya miongozo ambayo tuliwapa wafuate. Kisha, watafiti wa NLP na wanaisimu walitunga maswali hayo kwa kuzingatia taarifa zilizohitajika na maelezo yaliyotolewa na watafuta taarifa. Miongozo hiyo iliweka urefu wa maswali kuwa zaidi ya neno moja. Aidha, maswali hayo pia yaligawiwa kutoka katika kategoria tofauti za vyanzo ili tuweze kuwa na korasi tajiri. Isitoshe, umuhimu wa maswali hayo ulithibitishwa kwa kuzingatia hati zilizo katika korasi kama ilivyojadiliwa katika sehemu ya 3.4. Baada ya hitaji la taarifa la watumiaji kupatikana na wataalamu kutunga maswali, tumeonyesha sampuli za maswali husika katika Jedwali la 2.

Jedwali la 2: Sampuli za maswali.

p03-01.png

## 3.3 Kukusanya Hati

Tumekusanya korasi kwa kufuata mbinu inayotumiwa na tafiti nyingi za mkusanyiko wa majaribio kama vile (Haddow and Kirefu, 2020). Kulingana na maswali yaliyotengenezwa katika sehemu ya 3.2, tulikusanya kwa mikono makala ya habari kutoka tovuti kadhaa za mtandaoni za kuchapisha lugha ya Kisomali, kama vile makala ya habari ya hiiraan online na dhacdo net. Licha ya ukusanyaji wa kwa mikono wa hati kutoka hiiraan online na dhacdo net, pia tumekusanya kwa mikono maandishi kutoka vitabu vya utamaduni na historia vinavyopatikana kwa umma. Moja ya vitabu hivyo inapatikana katika<sup>3</sup>. Kwa sababu kunaweza kuwa na haki fulani, tumeomba ruhusa ya kufikia tovuti hizi, kama inavyoonyeshwa kiambatisho B na C. Sababu ya sisi kuchagua vyanzo lengwa kuwa vyanzo hivi ni kwamba katika tovuti na vitabu hivi, maneno ya Kisomali sanifu na yasiyo na makosa yanapatikana. Ufafanuzi na usafishaji wa korasi unafanywa na watafiti wanne na wanaisimu wawili. Hati hurekebishwa kwa kuondoa vitambulisho vya HTML, matajo ya watumiaji, na lugha nyingine isipokuwa Kisomali. Jumla ya hati 2335 zimesalia baada ya sisi kusafisha hati. Kielelezo cha 1 kinaonyesha ukubwa wa data iliyokusanywa miongoni mwa vyanzo mbalimbali.

Zaidi ya hayo, Jedwali la 1 linaonyesha takwimu za korasi kama vile idadi ya sentensi, idadi ya maneno, n.k.

Hati zilizokusanywa: Hati zilizofafanuliwa, zinakusanywa kutoka kategoria mbalimbali na zinajumuisha vikoa kama vile michezo, siasa, utamaduni, elimu, n.k.

## 3.4 Uamuzi wa umuhimu

Uamuzi kwamba swali ni muhimu kwa hati katika utafiti huu unafanywa na wafafanuzi, ambao ni wataalamu wa lugha na watafiti wa NLP. Kwa mujibu wa miongozo ya mkusanyiko wa majaribio wa TREC, swali linaweza kuchukuliwa kuwa muhimu kwa hati ikiwa swali linapatikana katika sehemu yoyote ya hati. Zaidi ya hayo, hati inachukuliwa kuwa muhimu ikiwa ina istilahi za swali au ina umuhimu wa sehemu kwa swali. Kwa kuzingatia miongozo, hati inaweza pia kuchukuliwa kuwa muhimu hata kama haina maneno halisi ya swali, mradi tu inajumuisha visawe vya istilahi za swali.

Asili ya maswali yaliyotumika: Tumetumia seti kadhaa za maswali kutathmini ufanisi wa korasi. Maswali yetu yanaanzia kwenye maswali yanayotegemea maneno muhimu hadi yale marefu au yenye maelezo zaidi. Pia tumezingatia utata wa maswali kwa kutumia maswali rahisi na pia yale yenye utata zaidi. Maswali yanahusu mada mbalimbali ndani ya wigo wa korasi yanayojumuisha mahitaji tofauti ya watumiaji.

## 3.5 Kuweka lebo kwenye hati na maswali

Katika mchakato mzima wa ufafanuzi wa korasi, tuliweka lebo kwa maswali na hati zote. Kwa jumla, tulichagua maswali au mada 16 ili kuhukumu dhidi ya korasi hii. Maswali haya yametajwa kama Q-1, Q-2, Q-3, na kadhalika hadi Q-16, huku Q ikiashiria istilahi za swali. Pia tulitoa lebo kwa hati kuanzia Som-0000 hadi Som-2335.

Zaidi ya hayo, mbali na kutoa lebo kwa maswali na hati, tuliunda seti ya hati za uamuzi, zinazolingana na kila swali. Idadi kamili ya hati tulizotathmini kwa kila swali ni kama ifuatavyo: Maswali Q-1 hadi Q-10 yalipewa hati 10 kila moja, wakati Q-11 ina 7, Q-12 ina 5, Q-13 ina 8, Q-14 ina 5, Q-15 ina 8, na Q-16 iliamuliwa dhidi ya hati 11. Hii inafanya hati 144 kwa jumla ya hati zinazohusika kwa jumla ya maswali.

## 3.6 Kutathmini Korasi

Ili kutathmini ubora wa korasi, tumetumia mbinu ya maoni ya uhusika-bandia.

Katika mbinu hii, hati k za juu hurejeshwa kwanza, na kutoka kwa hati k za juu (Docs), istilahi m za juu (istilahi 5 za juu katika kesi yetu) huchaguliwa kama istilahi za upanuzi. Swali jipya linaboreshwa (linarekebishwa upya), na swali lililoboreshwa linarudishwa kwenye mfumo ili kupata hati zaidi zinazolingana. Hati za mwisho zinaonyeshwa kwa mtumiaji kwa kutumia istilahi za swali lililoboreshwa. PRF inaboresha utendaji wa urejeshaji kwa kudhani kwamba hati k zenye viwango vya juu zaidi katika urejeshaji wa kwanza zinafaa, na huchagua istilahi za upanuzi wa swali kutoka kwazo na kuboresha swali (Elvina na Mandala, 2020). Mbinu ya PRF haihitaji uingiliaji wowote kutoka kwa mtumiaji kwa sababu istilahi za upanuzi zinaongezwa kwenye swali kiotomatiki. Maswali, pamoja na hati, huchakatwa awali mwanzoni. Kama tulivyojadili katika sehemu ya 3.7 ya makala, Kielelezo cha 2 kinaonyesha jinsi urejeshaji wa taarifa wa lugha ya Kisomali kwa kutumia PRF unavyofanya kazi. Kwa kushirikiana na isimu, tumetambua orodha ya maneno ya kusimamisha ya lugha ya Kisomali. Utambuzi huu wa maneno ya kusimamisha ulikuwa jaribio la kwanza, kadiri tujuavyo. Kisha tulitumia orodha hii ya maneno ya kusimamisha na kuondoa neno lolote lililolingana na maneno ya kusimamisha kutoka kwenye korasi wakati wa urejeshaji. Maneno haya ya kusimamisha yanaondolewa kutoka kwa maandishi kwa kusoma orodha ya maneno ya kusimamisha katika faili ya maandishi na kutafuta vinavyolingana nayo kutoka kwa korasi.

p04-01.png

Kielelezo 1: Vyanzo vya korasi.

Baada ya kusafisha hati, kuigawanya katika vipande, na kuondoa maneno ya kusimamisha, tumeunda faharasa iliyogeuzwa. Mwishowe, hati zinapatikana kwa kuzingatia swali jipya, ambalo linarekebishwa baada ya maneno 5 ya juu kuongezwa kwa istilahi za awali za swali. Katika sehemu ya 3.7, tulitekeleza fomula zifuatazo ili kupima utendaji.

p04-02.png

p04-03.png

p04-04.png

Ambapo P ni ushabaha, R ni kumbuko tambuzi, na F ni kipimo cha f. Iliyopatikana Inayohusika ni hati iliyopatikana na inayohusika na maswali.

Jumla ya Iliyopatikana ni idadi kamili ya hati zilizopatikana kujibu maswali. Jumla ya Husika ni idadi ya hati ambazo zinahusika kwa seti ya maswali.

## 3.7 Mpangilio wa majaribio

Ili kufanya jaribio, hatujatumia mfumo wowote unaotekeleza mfumo wa urejeshaji. Badala yake tumetumia mfumo maalum wa kuorodhesha ambao ni zana inayotegemea Python. Programu yetu iliyotekelezwa inasoma hati za maandishi kutoka saraka maalum, inagawanya maudhui kuwa maneno, na kisha inaunda faharasa geu ya uni-gramu kutoka maudhui ya hati hizo. Faharasa geu kimsingi ni muundo wa data unaohusisha kila neno na hati ambamo linaonekana na marudio ya utokeaji wake ndani ya hati hizo. Mchakato wa kuorodhesha katika utafiti huu unajumuisha kuunda faharasa geu, kukokotoa marudio ya neno (TF) na marudio ya hati (DF), kupanga na kuandika taarifa za kipashio msingi, n.k.

Katika Kielelezo 2 tunaonyesha wazi jinsi tulivyofanya mchakato huu wa urejeshaji wa upanuzi wa swali wa PRF. Aidha, mazingira ya utayarishaji ambayo tumetumia ni kihariri cha Pycharm.

## 4 MATOKEO

Kwa ajili ya kupanga hati zilizorejeshwa kulingana na umuhimu wake kwa swali, tulitumia modeli ya upangaji ya best match 25 (BM25) (Zhao et al., 2018). Modeli ya ulinganishaji na upangaji ya BM25 huweka thamani za vigezo kama vile marudio ya istilahi, marudio ya hati, na urefu wa uga, n.k.

Sababu moja ya kutumia modeli ya BM25 ni kwamba ni nzuri katika usahihi na usawa katika akili unde ikilinganishwa na modeli nyingine za kuorodhesha. Hivyo, kwa kutumia modeli hii, tumefupisha matokeo katika Jedwali 3. Matokeo yanachunguzwa kwa P@10, R@10, F@10, na P@20, R@20, F@20. Ambacho kihalisi kinamaanisha utendakazi wa mfumo wakati hati 10 bora zinazohusika zaidi na swali zinaporejeshwa na wakati hati 20 bora zinazohusika zaidi na swali zinaporejeshwa. Mbinu iliyopendekezwa ya PRF inalinganishwa na TF-IDF ili kuona athari ya PRF kwenye urejeshaji wa hati ikilinganishwa na TF-IDF. Kwa hivyo, mbinu ya PRF ilifanya vizuri zaidi kuliko mbinu ya TF-IDF. Kwa kufikia kipimo cha f cha 72% kwa F@10 na 57% kwa F@20, TF-IDF ilipata kipimo cha f cha 54% kwa F@10 na 44% kwa F@20. Hatimaye, inaonyesha kwamba, katika hali zote, mbinu ya PRF ilitoa utendaji mzuri. Kielelezo 3 kinaonyesha ulinganisho kati ya modeli za upangaji za PRF na TF-IDF.

p05-01.png

Kielelezo 2: Mchakato wa urejeshaji.

p05-02.png

Kielelezo 3: Ulinganisho kati ya PRF na TF-IDF.

Jedwali 3: Matokeo.

p05-03.png

## 5 HITIMISHO NA KAZI ZA BAADAYE

Katika makala hii, tumeanzisha uundaji wa korasi ya kwanza ya tathmini ya IR inayopatikana kwa umma kwa lugha ya Kisomali. Korasi ina hati 2335 zilizokusanywa kutoka nyanja mbalimbali kama vile elimu, utamaduni, n.k. Pia tumetoa orodha mpya ya maneno ya kusimamisha ya Kisomali na kuondoa neno lolote la kusimamisha kutoka kwenye korasi kwa kutumia orodha iliyoundwa. Kisha tulitathmini korasi kwa kutumia mbinu ya upanuzi wa swali ya PRF, kwa kutumia vipimo vilivyothibitishwa kama P, R, na F. Mbinu ya PRF ilionyesha ufanisi wake kwenye korasi iliyoundwa, ikipata kumbuko tambuzi ya 92% kwa R@20. Kwa kulinganisha, modeli ya jadi ya upangaji ya TF-IDF ilipata alama ya chini ikilinganishwa na PRF na ikapata kumbuko tambuzi ya 69% kwa R@20. Hii inaonyesha kuwa mbinu ya PRF inaishinda TF-IDF katika korasi hii.

Kazi ya baadaye Katika siku zijazo, tunapendekeza uundaji wa kinyambuo chenye utendakazi kamili kwa lugha ya Kisomali, kwa kutambua matumizi yake muhimu katika matumizi mbalimbali ya NLP, ikiwa ni pamoja na IR na ujifunzaji wa mashine. Pia tungependa kupanua korasi hii ili kuunda korasi sanifu ya tathmini ya IR kwa lugha ya Kisomali.

## Mapungufu

Tulikumbana na mapungufu machache ikiwa ni pamoja na neno katika lugha ya Kisomali linaweza kuandikwa kwa maumbo tofauti, kwa mfano, neno la Kisomali ra′iisulwasaare (Prime minister kwa Kiingereza), linaweza pia kuandikwa kama raysulwasaare (Prime minister kwa Kiingereza). Upungufu mwingine ni kwamba hakuna kinyambuo chenye utendakazi kamili kwa lugha ya Kisomali, na hili likawa upungufu wa utafiti wetu.

## Taarifa ya Maadili

Makala hii ni kazi asili ya waandishi, haijachapishwa mahali pengine. Pia kwa sasa haifikiriwi kuchapishwa mahali pengine. Matokeo yaliyoripotiwa ni ya kweli na hayajaghushiwa. Vyanzo vyote vimetajwa ipasavyo na watafiti wote na waandishi wenza walichangia kikamilifu utafiti huu.

## Shukrani

Kazi hii iliungwa mkono kwa sehemu na Wakfu wa Kitaifa wa Sayansi Asilia wa China chini ya Ruzuku 62072077 na Ruzuku 62176043; kwa sehemu na Wakfu wa Sayansi Asilia wa Mkoa wa Sichuan, China, chini ya Ruzuku 2022NSFSC0505; na kwa sehemu na Ofisi ya Sayansi na Teknolojia ya Kashgar chini ya Ruzuku KS2023025. Hiiraan online, dhacdo net, na ofisi ya elimu ya Somalia ndio watoa vyanzo wakuu. Tunatoa shukrani zetu za dhati kwa wenzetu wataalamu wa lugha wanaoheshimika na watafiti wenzetu wa NLP kwa michango yao muhimu katika kazi hii. Zaidi ya hayo, tunawashukuru wakaguzi watatu wasiojulikana kwa maoni yao yenye kujenga.

## Maelezo

1 https://trec.nist.gov/data/test_coll.html

∗ Corresponding author: 

2 https://nalrc.indiana.edu/doc/brochures/somali.pdf

3 https://maktabadda.com/diiwaanka-gabayadii-sayidmaxamed-cabdulle-xasan/diiwaanka-gabayadii-sayidmaxamed-cabdulle-xasan/

## Marejeo

Wafaa Alhamed. 2019. Query Modification Based on Relevance Feedback. 2019 2nd International Conference on Engineering Technology and its Applications, IICETA 2019, pages 185–190.

C Babirye, J Nakatumba-Nabende, and ... 2022. Building Text and Speech Datasets for Low Resourced Languages: A Case of Languages in East Africa. pages 1–11.

Paheli Bhattacharya, Pawan Goyal, and Sudeshna Sarkar. 2016. Query Translation for Cross-Language Information Retrieval using Multilingual Word Clusters. Proceedings of the 6th Workshop on South and Southeast Asian Natural Language Processing (WSSANLP2016), pages 152–162.

M. Bhavadharani, M. P. Ramkumar, and G. S.R. Emil Selvan. 2019. Information Retrieval in Search Engines Using Pseudo Relevance Feedback Mechanism. Proceedings - International Conference on Vision Towards Emerging Trends in Communication and Networking, ViTECoN 2019, pages 1–5.

Elizabeth Boschee, Joel Barry, Jayadev Billa, Marjorie Freedman, Thamme Gowda, Constantine Lignos, Chester Palen-Michel, Michael Pust, Banriskhem K. Khonglah, Srikanth Madikeri, Jonathan May, and Scott Miller. 2019. Saral: A Low-resource cross-lingual domain-focused information retrieval system for effective rapid document triage. ACL 2019 - 57th Annual Meeting of the Association for Computational Linguistics, Proceedings of System Demonstrations, pages 19–24.

Elvina and Rila Mandala. 2020. Improving effectiveness information retrieval system using pseudo irrelevance feedback. In 2020 IEEE International Conference on Sustainable Engineering and Creative Computing (ICSECC), pages 463–468.

Kyumars Sheykh Esmaili, Shahin Salavati, and Anwitaman Datta. 2014. Towards Kurdish information retrieval. ACM Transactions on Asian Language Information Processing, 13(2).

Barry Haddow and Faheem Kirefu. 2020. PMIndia – A Collection of Parallel Corpora of Languages of India.

Damianos Karakos, Rabih Zbib, William Hartmann, Richard Schwartz, and John Makhoul. 2020. Reformulating Information Retrieval from Speech and Text as a Detection Problem. Proceedings of the workshop on Cross-Language Search and Summarization of Text and Speech (CLSSTS2020), (May):38–43.

Makoto P. Kato, Hiroaki Ohshima, Ying Hsang Liu, and Hsin Liang Chen. 2021. A Test Collection for Ad-hoc Dataset Retrieval. SIGIR 2021 - Proceedings of the 44th International ACM SIGIR Conference on Research and Development in Information Retrieval, pages 2450–2456.

Gabriella Kazai, Nick Craswell, Emine Yilmaz, and S. M.M. Tahaghoghi. 2012. An analysis of systematic judging errors in information retrieval. ACM International Conference Proceeding Series, pages 105–114.

Abdisalam Mahamed Badel. 2020. Somali Language Information Retrieval Using Query Expansion.

Ahmed Mohamed. 2013. An overview of the interface between aspects of Somali phonology and morphology: a resource guide for esl teachers.

Odunayo Ogundepo, Xinyu Zhang, Shuo Sun, Kevin Duh, and Jimmy Lin. 2022. AfriCLIRMatrix: Enabling Cross-Lingual Information Retrieval for African Languages. Proceedings of the 2022 Conference on Empirical Methods in Natural Language Processing, EMNLP 2022, pages 8721–8728.

Paul Rayson, James Walkerdine, William H. Fletcher, and Adam Kilgarriff. 2006. Annotated web as corpus. pages 27–33.

Falk Scholer, Diane Kelly, and Ben Carterette. 2016. Information retrieval evaluation using test collections. Information Retrieval Journal, 19(3):225–229.

H. C. Vijayalakshmi and Bhavana S. Dixit. 2019. Information Retrieval in Kannada using Ontology. CSITSS 2019 - 2019 4th International Conference on Computational Systems and Information Technology for Sustainable Solution, Proceedings.

Rong Yan and Guanglai Gao. 2018. Pseudo-based relevance analysis for information retrieval. Proceedings - International Conference on Tools with Artificial Intelligence, ICTAI, 2017-Novem:1259–1266.

Futao Zhao, Zhong Yao, Biao Xu, and Pengfei Tang. 2018. Exploring fairness and accuracy of retrieval models. In 2018 14th International Conference on Natural Computation, Fuzzy Systems and Knowledge Discovery (ICNC-FSKD), pages 986–992.

## A Sampuli ya Maneno ya Kusimamisha ya Kisomali

Jedwali 4: Maneno ya kusimamisha.

p07-01.png

## B Ruhusa ya maandishi ya Dhacdo net

p07-02.png

Kielelezo 4: Barua pepe iliyotafsiriwa ya Dhacdo net.

## C Ruhusa ya maandishi ya Hiiraan online

p07-03.png

Kielelezo 5: Barua pepe iliyotafsiriwa ya Hiiraan online.
