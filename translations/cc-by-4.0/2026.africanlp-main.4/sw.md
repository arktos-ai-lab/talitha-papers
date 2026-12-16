> Machine translation (sw) of "Leveraging CoHere Multilingual Embeddings and Inverted Softmax Retrieval for Automatic Parallel Sentence Alignment in Low-Resource Languages" by Abubakar Auwal Khalid, Salisu Musa Borodo, Amina Abubakar Imam, https://aclanthology.org/2026.africanlp-main.4/, licensed Creative Commons Attribution 4.0 International (https://creativecommons.org/licenses/by/4.0/). Translation by Ernst van Gassen (Arktos AI Lab), made with open models (fix-deepseek-v4-pro, glossary, madlad-7b, opus-mt, qwen3.6-27b); checked against the original by automated review, and sentences with errors were replaced by another open-model translation; not reviewed by a human; changes were made.

## Kutumia Viingilio Vinavyolingana vya Lugha Nyingi vya CoHere na Utafutaji wa Softmax Inverted kwa Mpangilio wa Kiotomatiki wa Sentensi Zinazolingana katika Lugha Zenye Rasilimali Ndogo

Abubakar Auwal Khalid, Salisu Musa Borodo, Amina Abubakar Imam

**Taasisi**  
Auwal Abubakar Khalid  
Salisu Musa Borodo  
Amina Imam Abubakar  
Bayero University, Kano  
Bayero University, Kano  
University of Abuja  
  
  
amina.imam@uniabuja

## Muhtasari

Tunatoa mbinu iliyoboreshwa ya usawazishaji wa sentensi sambamba kwa lugha zenye rasilimali chache. Tulitumia upachikaji wa lugha nyingi wa CoHere na utafutaji wa softmax iliyopinduliwa. Mbinu yetu ilifikia alama ya F1 ya juu ya 78.30% kwenye seti ya majaribio ya MAFAND-MT, ikilinganishwa na 54.75% ya mbinu iliyopo. Usahihi na kukumbuka vimeonyesha utendaji sawa. Tulihakiki ubora wa data iliyochukuliwa kwa kuonyesha kwamba inazidi mbinu iliyopo kwa upande wa utendaji wa tafsiri ya rasilimali chache.

## 1 Utangulizi

Kwa sababu ya ukosefu wa seti kubwa za data za sambamba, mifumo ya kutafsiri mashine ya neva iliyofundishwa katika lugha za rasilimali za chini hutoa matokeo ya chini (Fernando et al., 2023; Haddow et al., 2022). Korasi sambamba zinaendelea kuhitajika kwa mafunzo bora ya mifumo ya tafsiri ya mashine (Althobaiti, 2021; Yousef et al., 2022; Kaufmann, 2012; Paetzold et al., 2017; Resnik and Smith, 2003). Signoroni na Rychlỳ (2023); Haddow et al. (2022) waligundua kwamba tafsiri ya mashine ya neva ni ya kuaminika kidogo kwa jozi za lugha zenye rasilimali ndogo. Hata wakati data sambamba inapatikana, kwa kawaida ni ya ubora wa chini au hupatikana kutoka kwa vyanzo vya kitaalamu sana, kama vile nyaraka za IT au fasihi ya kidini (Jaworski et al., 2023; Haddow et al., 2022; Ling et al., 2016). Kwa matokeo hayo, haiwezi kutumika peke yake kufundisha kwa usahihi mifumo ya tafsiri ya matumizi ya jumla. Ili kukabiliana na suala hili, korasi sambamba zinaweza kuchimbwa kutoka kwenye mtandao (Fernando et al., 2023; Ling et al., 2016; Resnik na Smith, 2003). Kuna sentensi sambamba kadhaa zinazowezekana kwenye mtandao, hasa kwenye tovuti za habari na maagizo za lugha nyingi (Zhao et al., 2021; Riesa and Marcu, 2012; Makazhanov et al., 2018). Korasi sambamba kwa kawaida hujengwa kwa kutumia mbinu za usawazishaji wa sentensi za kiotomatiki kutokana na vikwazo vya muda na rasilimali (Signoroni na Rychlỳ, 2023; Althobaiti, 2021; Hameed et al., 2016). Usawazishaji wa sentensi kiotomatiki ni mbinu ya kubaini sentensi gani katika maandishi ya chanzo zinalingana na sentensi gani katika maandishi ya lengo, ikiruhusu utoaji wa sentensi sambamba zinazowezekana kutoka kwa korasi kubwa (Chousa et al., 2020; Yousef et al., 2022; Brown et al., 1993). Masuluhisho kadhaa yametolewa. Mbinu zinazotegemea upachikaji wa sentensi za lugha nyingi zimeonyesha faida katika kupanua kazi za Uchakataji wa Lugha Asilia (NLP) hadi idadi kubwa ya lugha, bila haja ya kufunza modeli mahususi ya lugha (Signoroni and Rychlỳ, 2023; Heffernan et al., 2022; Chousa et al., 2020). Upachikaji wa lugha nyingi hutoa msingi wa kiulimwengu kwa upatanishaji wa sentensi unaovuka mipaka ya lugha (Artetxe na Schwenk, 2019). Kwa kutumia mbinu zilizotegemea upachikaji, sentensi katika lugha zote mbili zinaweza kuwakilishwa katika nafasi moja ya vekta ili sentensi zenye mfanano wa kisemantiki ziwe karibu na kila moja katika nafasi ya vekta (Althobaiti, 2021). Utafiti wa hivi karibuni wa Abdulmumin et al. (2023) unaonyesha kuwa kutumia upachikaji wa lugha nyingi wa CoHere wenye ufikiaji uliofungwa ulisababisha uboreshaji mkubwa kuliko upachikaji wa LASER wa kisasa zaidi wa awali katika usawazishaji wa sentensi sambamba kwa lugha zenye rasilimali chache. Hata hivyo, waandishi walitekeleza mtindo wao wa usawazishaji kwa kutumia njia ya kawaida ya kutafuta jirani aliye karibu zaidi. Ingawa ni mbinu rahisi na ya kueleweka ya kutafuta kesi zinazofanana, algoriti sanifu ya jirani ya karibu inafanya kazi vizuri tu kwa data set ndogo kwa kiasi. Inaweza kupata matatizo ya hubness—ambapo sentensi fulani huwa na mfanano mkubwa kupita kiasi na nyingi katika nafasi ya upachikaji (Dinu et al., 2015), na huenda isifanye kazi vizuri katika kushika uhusiano changamano kati ya sentensi katika lugha tofauti. Kwa hiyo, utafiti huu unalenga kupendekeza njia iliyoboreshwa ya utafutaji—inverted softmax (Smith et al., 2017)—ili kuongeza usahihi wa upatanishi wa modeli, na hatimaye, kuboresha ubora wa tafsiri.

## 2 Kazi Zinazohusiana

Utafiti wa usawazishaji wa sentensi kwa njia ya otomatiki umetokana na mbinu za awali zilizotegemea heuristiki hadi mbinu za kisasa za neva, hasa katika muktadha wa lugha zenye rasilimali chache. Mbinu hizi kwa jumla zinaweza kugawanywa katika: (1) mbinu zinazotegemea urefu na takwimu, (2) mbinu zinazotegemea msamiati na kamusi, (3) mifumo ya mbinu mseto na zana za usawazishaji, na (4) mbinu zinazotegemea upachikaji wa neva.

## 2.1 Mbinu Zinazotegemea Urefu na Takwimu

Juhudi za awali zilitegemea sana urefu wa sentensi kama kiwakilishi cha uwezekano wa usawa. Church (1993) alipendekeza mfumo wa uwezekano uliobuniwa kulingana na urefu wa herufi kwa kutumia programu ya dinamik. Brown et al. (1991) walipanua hii kwa hesabu za vipashio msingi na pointi za nanga. Chen (1993); Papageorgiou et al. (1994) walijumuisha urefu wa sentensi na utambulisho wa neno. Njia hizi zilichukulia kwamba upatanishi ni wa kufuata mfuatano na zilifanya vizuri katika data safi na yenye muundo. Fung na McKeown (1994) walianzisha DK-Vec, wakilenga korasi sambamba zenye kelele kwa kutumia heuristiki za masafa na nafasi. Mifumo hii ya awali iliweka msingi wa zana za usawazishaji za haraka na zisizo tegemea lugha.

## 2.2 Mbinu za Kileksikali na Kutokana na Kamusi

Ili kutatua utata wa usawazishaji, rasilimali za istilahi ziliwa muhimu. McEnery et al. (1994) walitumia ulinganishaji wa karibu wa mistari, wakiboresha matokeo ya Kay na Roscheisen (1993). Hunalign (Varga et al., 2007) iliunganisha takwimu za urefu wa sentensi na kamusi za lugha mbili, na kuboresha mpangilio kwa njia ya kuanzisha kamusi mara kwa mara. Ma (2006) alipendekeza Champollion, ambayo iliwapa maneno magumu uzito mkubwa zaidi kwa usawazishaji lakini bado ilitegemea ubora wa kamusi. Chen na Du (2003) walishughulikia mpangilio wa neno moja-kwa-wengi katika korasi zilizosemwa, huku Resnik na Smith (2003) wakitumia uchimbaji wa wavuti kutoa data sambamba. Kazi nyingine zinazojulikana ni pamoja na Melamed (2001) kuhusu usawazishaji unaotambua misamiati, na Semmar na Fluhr (2007) kuhusu utafutaji wa habari kati ya lugha.

## 2.3 Mbinu za Hybrid na Zilizotegemea Zana

Zana kadhaa zilitokea zikichanganya mbinu za takwimu, za lugha, na za msingi wa sheria. Deng na Byrne (2006) walianzisha MTTK, chombo cha kujitegemea cha lugha kwa mafunzo ya SMT. JMaxAlign (Kaufmann, 2012) ilitumia viainishaji vya kiwango cha juu cha entropy, wakati MASSAlign (Paetzold et al., 2017) ililenga kurahisisha lugha moja. Jitihada pia ziligundua maeneo maalum: Ohmori na Higashida (1999) kwa mchanganyiko wa Kijapani-Kiingereza, na Volk et al. (2008) kwa usawazishaji wa treebank. Baadhi ya mbinu zilijumuisha marekebisho ya usawa na zana za kuona (Macdonald, 2001; Cardon na Grabar, 2019). Hivi karibuni, SpanAlign (Chousa et al., 2020) ilitumia programu ya mstari wa nambari kamili kwa usawazishaji usio na utaratibu, na Stodden na Kallmeyer (2022) walitengeneza TS-ANNO kwa korasi zilizorahisishwa.

## 2.4 Mbinu Zinazotegemea Upachikaji wa Kineuroni

Maendeleo ya hivi karibuni yameona mabadiliko kuelekea mifano inayotegemea upachikaji. VecAlign (Thompson na Koehn, 2019) ilichanganya upangaji programu badilifu na upachikaji wa LASER (Artetxe na Schwenk, 2019) ili kusawazisha jozi za lugha zenye rasilimali chache kama vile Sinhala-Kiingereza na Nepali-Kiingereza. Ingawa ilikuwa na ufanisi, ilikumbwa na kutolingana katika sentensi za mbali. Uchujaji wa kiwango cha kifungu uliingizwa baadaye ili kupunguza tatizo hili, kama ilivyotumika katika usawa wa Kivietnam-Kilao. Uboreshaji wa upachikaji wa sentensi za lugha nyingi umeboresha utendaji zaidi. Chimoto na Bassett (2022) waliboresha upatanishi wa zero-shot kwa Luhya-Kiswahili kwa kuboresha LaBSE kwenye korasi ndogo sambamba ya Luhya, na kuongeza usahihi kutoka 22% hadi 85% kwa kutumia uchujaji kwa mfanano wa kosine. Abdulmumin et al. (2023) walionyesha kwamba upachikaji wa lugha nyingi wa ufikiaji funge wa CoHere ulifanya vizuri zaidi kuliko LASER katika lugha ya Hausa-Kiingereza. Njia yao iliboresha ubora wa MT katika matumizi ya vitendo, ingawa ilitegemea urejeshaji wa kimsingi wa jirani wa karibu, jambo ambalo waandishi walikubali kuwa ni kikwazo. Kwa hiyo, tunapendekeza mbinu bora ya kurejesha softmax iliyogeuzwa (Smith et al., 2017) - kutokana na uwezo wake wa kupunguza hubness na kukamata mifumo tata kati ya sentensi katika lugha tofauti

## 3 Mbinu

## 3.1 Mchakato wa Usawazishaji

Kutokana na nyaraka sambamba katika lugha mbili - lugha chanzi (s) na lengo (t), kazi ni kuunganisha sentensi ambazo ni tafsiri za kila moja. Hati zinazolingana, ni hizo zilizo katika lugha mbili zikiwa na taarifa zinazofanana. Mchakato wetu wa usawazishaji wa sentensi unaonyeshwa kwenye picha 1. Sentensi zimepangiliwa katika hatua tatu (3):

i. Uwekaji wa Sentensi kwenye Vekta: Hatua ya kwanza ni uwakilishi wa sentensi. Kila sentensi katika hati za chanzo (k.m., Kihusa) na lengo (k.m., Kiingereza) inapigwa ramani kwenye nafasi ya vekta inayoshirikiwa ambayo inashika sifa zake za semantiki, kwa kutumia mfano uliofunzwa awali wa upachikaji wa sentensi za lugha nyingi (CoHere multilingual embedding). Hii inamaanisha kwamba sentensi ya Kihausa na tafsiri yake sahihi ya Kiingereza zinapaswa kuwa karibu katika nafasi hiyo.

p03-01.png

Picha 1: Mchakato wa usawazishaji wa sentensi

ii. Kipimo cha ulinganifu: Kwa kila jozi ya sentensi, ulinganifu wa cosine huhesabiwa baadaye. Hii inapima jinsi vekta mbili zinavyokaribia katika mwelekeo. Ufanano wa kosini ni wa juu (karibu na 1) ikiwa sentensi zinaweza kuwa tafsiri za kila moja.

iii. Utafutaji wa Tafsiri: Kwa kila vekta ya sentensi ya chanzo, algoriti ya utaftaji (inverted softmax) inatafuta vekta ya sentensi ya lengo inayofanana zaidi kulingana na mfanano wa kosini. Ni kama kusema: "Kwa sentensi hii ya Kihausa, sentensi gani ya Kiingereza inakaribia zaidi kwa maana kulingana na uwakilishi wao wa vekta?"

## 3.2 Mfano wa Upachikaji wa Lugha Nyingi wa CoHere

Mfano wa upachikaji wa lugha nyingi wa CoHere wenye vipimo 768 ulitengenezwa kusaidia kazi kadhaa, ikiwa ni pamoja na usimamizi wa maudhui bila mafunzo ya awali kati ya lugha, utafutaji wa semantiki wa lugha nyingi, na ukusanyaji wa maoni ya wateja, katika lugha zaidi ya 100, ikiwa ni pamoja na Hausa. Mfano huu unaweza kufikiwa tu kupitia API, ambayo inahitaji uthibitishaji kwa ufunguo wa API. Ufunguo huu wa API unapatikana kwa watumiaji kuuzalisha kwenye tovuti yao<sup>1</sup>.

## 3.3 Algorithimu za Urejeshaji

Algorithmu za utafutaji ni sehemu muhimu ya mifumo ya usawazishaji wa sentensi sambamba kwa otomatiki. Zinaamua jinsi sentensi zinazofanana kimaana katika lugha mbalimbali zinavyotambuliwa katika nafasi ya pamoja ya upachikaji. Katika kazi hii, tunalinganisha utafutaji wa kawaida wa jirani wa karibu na utafutaji wetu uliopendekezwa wa softmax iliyogeuzwa, ambao unalenga kuboresha ubora wa upatanishi, hasa katika mazingira yenye rasilimali chache na yenye data yenye makosa.

## 3.3.1 Utafutaji wa Jirani wa Kawaida

Utafutaji wa Jirani wa Karibu (NN) ni mojawapo ya njia rahisi na zinazotumika sana kwa usawazishaji wa sentensi. Kwa kila upachikaji wa sentensi ya chanzo x<sub>i</sub>, sentensi ya lengo y<sub>j</sub> inayofanana zaidi inachaguliwa kulingana na mfanano wa kosini:

p03-02.png

p03-03.png

Njia hii ni yenye ufanisi na rahisi kutumika, jambo ambalo linaiifanya kuwa msingi maarufu katika mifumo ya usawazishaji wa lugha nyingi. Hata hivyo, ina vikwazo vikubwa. Katika nafasi za kuingiza za vipimo vingi, sentensi fulani—mara nyingi fupi au za jumla—huonekana kuwa na mfanano mkubwa sana na nyingine nyingi, hali inayojulikana kama hubness. Kwa matokeo hayo, sentensi hizi za "kitovu" (hub) hurejeshwa mara nyingi hata wakati si tafsiri halisi. Zaidi ya hayo, utafutaji ni wa mwelekeo mmoja na hauzingatii usawa wa mfanano kwenye seti ya data.

## 3.3.2 Utafutaji wa Softmax Iliyopinduliwa

Ili kutatua matatizo haya, tunabadilisha utafutaji wa jirani wa karibu na urejeshaji wa Inverted Softmax (ISF) (Smith et al., 2017), njia ya uwezekano inayoelekeza usawazishaji juu ya upachikaji wa chanzo. Hii inasaidia kupinga athari ya hubness na kutoa usawa thabiti zaidi. Kwa kupewa upachikaji wa chanzo x<sub>i</sub> na upachikaji wa lengo y<sub>j</sub>, uwezekano kwamba x<sub>i</sub> inalingana na y<sub>j</sub> huhesabiwa kama:

ambapo β ni kipengele cha joto kinachodhibiti kwa ukali gani usawa unapozingatiwa. Tofauti na mbinu ya kawaida, ISF inategemea sentensi lengwa kwa kuhalalisha juu ya upachikaji wote wa chanzo. Hii inamaanisha kuwa sentensi ya lengo inayofanana na vyanzo vingi (kitovu chenye uwezekano) inapokea alama za chini za uhusiano, na kupunguza nafasi yake ya kuunganishwa vibaya.

p03-04.png

## Faida Ikilinganishwa na Mbinu ya Jirani Karibu

1. Inapunguza ukolevu (hubness): ISF inaadhibu shabaha za jumla kupita kiasi zinazoonekana kufanana na vyanzo vingi. 2. Huboresha ushabaha: Inapendelea jozi za sentensi zenye upambanuzi zaidi na zinazofaa kimuktadha. 3. Inabaki kuwa na ufanisi: licha ya uwekaji wa kawaida ulioongezwa, ISF inaweza kutekelezwa kwa ufanisi kwa kutumia operesheni za matriksi. Kwa ujumla, utafutaji wa softmax uliogeuzwa hutoa utaratibu wa usawa na usahihi zaidi, hasa unaofaa wakati wa kufanya kazi na rasilimali za chini au data za kelele.

## 4 Jaribio

## 4.1 Seti za Data

## 4.1.1 Data Zilizochongwa

Tulitumia habari 1,000 za hivi karibuni zaidi kutoka tovuti ya Premium Times News<sup>2</sup><sup>3</sup> ambazo zilikuwa zimekusanywa kwa lugha ya Hausa na Kiingereza (Abdulmumin et al., 2023). Ili kuchakata data hizi, tuligawanya kila hati iliyokusanywa kuwa orodha ya sentensi kwa kutumia kitengenezi cha sentensi cha Natural Language Tool Kit (NLTK). Faili lengwa na faili chanzi ziliundwa kisha kwa kuchanganya sentensi hizi. Baada ya ugawaji wa maneno kwa kutumia kigawanyamaneno cha NLTK, tuliondoa mistari mitupu na sentensi ambazo ama zilikuwa fupi kuliko maneno matano ama zaidi ya maneno themanini. Jedwali 1 linaonyesha takwimu za sentensi zilizokusanywa.

## 4.1.2 MAFAND-MT

Tunatathmini vipatanishi vilivyopendekezwa na vya msingi kwenye seti ya data ya MAFAND-MT<sup>4</sup> (Adelani et al., 2022), benchmark ya lugha nyingi kwa kazi za tafsiri ya mashine ya Kiafrika na upatanishi. Seti ya data hii ina sentensi sambamba za ubora wa juu zinazofunika jozi kadhaa za lugha za Afrika na Kiingereza, zilizochaguliwa na kusafishwa kwa kitaalamu kutoka vyanzo vya habari na eneo la jumla. Katika kazi hii, tunalenga sehemu ndogo za Kiingereza-Hausa na Hausa-Kiingereza. Mwelekeo kila mmoja una maandishi sambamba yaliyogawanywa katika sehemu za mafunzo, maendeleo, na majaribio, kufuatia mgawanyiko rasmi. Sehemu ya Hausa-Kiingereza ina jumla ya maelfu kadhaa ya jozi za sentensi zilizopangwa, na seti za maendeleo na majaribio kwa kawaida zina mifano takriban 1-2K kila moja. Seti hii ya data hutoa mazingira halisi ya tathmini kwa upatanishi kwa lugha zenye rasilimali chache kutokana na ukubwa wa wastani wa korasi, utofauti wa lugha, na mabadiliko ya kikoa.

## 4.2 Utekelezaji wa Vifaa vya Kulinganisha Sentensi

Kwa mujibu wa mpangaji wa sentensi wa jirani wa karibu wa msingi (Abdulmumin et al., 2023), skripti ya tathmini ya vecmap<sup>5</sup> ilibadilishwa ili kuunda mpangaji wa sentensi ya chanzo na lengo. Kwa kutumia urejeshaji wa softmax iliyogeuzwa, kipatanishi kiliundwa kwa kutumia modeli ya upachikaji ya lugha nyingi ya CoHere ili kubadilisha sentensi zote za chanzo na lengwa kuwa vekta ya vipimo 768. API ya upachikaji ya CoHere, inayopatikana bila malipo, inaweka kikomo cha takriban ubadilishaji wa sentensi 6,000 kuwa upachikaji kwa dakika. Kwa hiyo, ili kutatua kikomo hiki, mpangaji wa sentensi wa CoHere ulibuniwa kusimama kwa sekunde 61 baada ya kuchakata kundi la sentensi za chanzo na lengo. Ukubwa wa kikundi uliwekwa kwa 2,000 (au idadi iliyobaki ya sentensi), ikijumuisha sentensi zote mbili za chanzo na lengo (jumla ya 4,000) katika kila kurudia hadi kupata embeddings kwa kila sentensi. Ili kuhifadhi embeddings zilizotengenezwa kwa matumizi ya baadaye, tunazihifadhi kwenye faili na kuitumia wakati embedding ya sentensi iliyobadilishwa awali inahitajika.

p04-01.png

Jedwali 1: Takwimu za sentensi za lugha moja za Kihausa na Kiingereza

## 4.3 Tathmini

Tunatumia seti za data za MAFAND-MT (Adelani et al., 2022), ambazo zinatoa sentensi za lengo za kiwango cha dhahabu, ili kulinganisha utendaji wa mpangaji wa softmax iliyopindishwa uliopendekezwa dhidi ya mpangaji wa jirani wa karibu uliopo. Mpangilio huu unawezesha matumizi ya usahihi, kumbukumbu, na alama ya F1 ili kupima ubora wa jozi za sentensi zilizounganishwa. Kwa ajili ya tathmini, tulijikita katika sehemu ya Kiingereza-Hausa ya mafunzo ya MAFAND-MT, maendeleo, na seti za majaribio. Zaidi ya hayo, tulitumia data zoezi zilizotambulishwa za MAFAND-MT ili kufundisha mifano ya tafsiri ya mashine kwa njia ya nusu iliyosimamiwa, ikijumuisha sentensi zilizotambaa na kupangiliwa kiotomatiki. Hasa, tulifanya uboreshaji wa kituo cha ukaguzi cha umma cha modeli ya mfuatano-kwa-mfuatano ya M2M-100<sup>6</sup> kwenye seti ya maendeleo ya MAFAND-MT. Muundo wa transformer wa M2M-100 ulibuniwa kuruhusu tafsiri moja kwa moja kati ya lugha 100 bila kuhitaji Kiingereza kama kati. Baada ya mafunzo, utendaji wa modeli ulitathminiwa kwa kutumia kipimo cha sacreBLEU<sup>7</sup> kwenye seti ya majaribio ya MAFAND-MT.

## 5 Matokeo na Mjadala

## 5.1 Vifaa vya Kulinganisha Sentensi

Kama ilivyonyeshwa kwenye Jedwali 2, mpangaji wa sentensi uliopendekezwa unafanya kazi vizuri zaidi kuliko njia iliyopo katika data zote na vipimo vyote vya tathmini. Hasa, inafikia faida kubwa katika usahihi (k.m., 74.9% dhidi ya 46.8% kwenye Dev) na kukumbuka (k.m., 80.5% dhidi ya 55.4% kwenye Dev), na kusababisha alama za F1 zilizobadilika mara kwa mara. Maboresho haya yanaonyesha ufanisi wa mbinu iliyopendekezwa katika kutafuta sentensi sahihi na kamili zaidi, na hivyo kuboresha ubora wa jumla wa usawa.

p05-01.png

Jedwali 2: Ulinganisho wa utendaji wa vifaa vya usawazishaji wa sentensi vilivyopo na vilivyopendekezwa kwenye seti ya data ya Mafand kwa suala la usahihi (P), kukumbuka (R), na alama ya F1 (%). Thamani zilizo na herufi nzito zinaonyesha utendaji bora.

## 5.2 Utafsiri wa Mashine

Jedwali 3 linaonyesha utendaji wa mifano iliyofundishwa kwa ajili ya tafsiri ya Kiingereza hadi Hausa na Hausa hadi Kiingereza. Katika mwelekeo wote wawili, ni dhahiri kwamba sentensi zilizopangwa na aligner zina manufaa zaidi kwa mifano ya tafsiri kuliko sentensi zilizopangwa na aligner zilizopo, na ongezeko la pointi 0.8 za bleu katika tafsiri ya Kiingereza-Hausa, na pointi 1.4 za bleu katika tafsiri ya Hausa-Kiingereza.

p05-02.png

Jedwali 3: Matokeo ya BLEU ya mifano ya tafsiri iliyofundishwa kwenye data iliyozalishwa na aligners za sentensi zilizopo na zilizopendekezwa.

## Mapungufu

Katika utafiti huu, tulipendekeza njia iliyoboreshwa ya usawa wa sentensi kwa lugha za rasilimali za chini, kwa kutumia embeddings za lugha nyingi za CoHere na kurejesha softmax iliyogeuzwa. Aligner iliyopendekezwa mara kwa mara ilizidi mbinu iliyopo katika usahihi, kumbukumbu, na alama ya F1-katika seti zote za data, ikionyesha utendaji thabiti na wa uwiano. Ilionekana kuwa na ufanisi zaidi katika kutambua sentensi sahihi za sambamba, ambazo zilitafsiriwa kwa alama zilizoboreshwa za BLEU katika kazi za kutafsiri mashine za Kiingereza-Hausa na Hausa-Kiingereza. Matokeo haya yanaonyesha umuhimu wa mikakati ya utafutaji katika ubora wa mlinganisho wa sentensi. Kazi ya baadaye itachunguza upanuzi wa mbinu hii kwa lugha zingine za Afrika zenye rasilimali chache ili kusaidia juhudi za NLP za lugha nyingi.

## Maelezo

1 https://dashboard.cohere.com/api-keys

2 https://www.premiumtimesng.com/

3 https://hausa.premiumtimesng.com/

4 https://github.com/masakhane-io/lafand-mt

5 https://github.com/artetxem/vecmap

6 https://huggingface.co/docs/transformers/model_doc/m2m_100

7 https://huggingface.co/spaces/evaluate-metric/sacrebleu

## Marejeo

Idris Abdulmumin, Auwal Abubakar Khalid, Shamsuddeen Hassan Muhammad, Ibrahim Said Ahmad, Lukman Jibril Aliyu, Babangida Sani, Bala Mairiga Abduljalil, and Sani Ahmad Hassan. 2023. Leveraging closed-access multilingual embedding for automatic sentence alignment in low resource languages. arXiv preprint arXiv:2311.12179.

David Ifeoluwa Adelani, Jesujoba Oluwadara Alabi, Angela Fan, Julia Kreutzer, Xiaoyu Shen, Machel Reid, Dana Ruiter, Dietrich Klakow, Peter Nabende, Ernie Chang, Tajuddeen Gwadabe, Freshia Sackey, Bonaventure F. P. Dossou, Chris Chinenye Emezue, Colin Leong, Michael Beukman, Shamsuddeen Hassan Muhammad, Guyo Dub Jarso, Oreen Yousuf, and 26 others. 2022. A few thousand translations go a long way! leveraging pre-trained models for african news translation. Preprint, arXiv:2205.02022.

Maha Jarallah Althobaiti. 2021. A simple yet robust algorithm for automatic extraction of parallel sentences: A case study on arabic-english wikipedia articles. IEEE Access, 10:401-420.

Mikel Artetxe and Holger Schwenk. 2019. Massively multilingual sentence embeddings for zero-shot cross-lingual transfer and beyond. Transactions of the association for computational linguistics, 7:597-610.

Peter F Brown, Stephen A Della Pietra, Vincent J Della Pietra, and Robert L Mercer. 1993. The mathematics of statistical machine translation: Parameter estimation. Computational linguistics, 19(2):263-311.

Peter F Brown, Jennifer C Lai, and Robert L Mercer. 1991. Aligning sentences in parallel corpora. In 29th annual meeting of the association for computational linguistics, pages 169-176.

Rémi Cardon and Natalia Grabar. 2019. Parallel sentence retrieval from comparable corpora for biomedical text simplification. In Proceedings of the International Conference on Recent Advances in Natural Language Processing (RANLP 2019), pages 168-177.

Boxing Chen and Limin Du. 2003. Preparatory work on automatic extraction of bilingual multi-word units from parallel corpora. In International Journal of Computational Linguistics & Chinese Language Processing, Volume 8, Number 2, August 2003, pages 77-92.

Stanley F Chen. 1993. Aligning sentences in bilingual corpora using lexical information. In 31st Annual Meeting of the Association for Computational Linguistics, pages 9-16.

Everlyn Asiko Chimoto and Bruce A Bassett. 2022. Very low resource sentence alignment: Luhya and swahili. arXiv preprint arXiv:2211.00046.

Katsuki Chousa, Masaaki Nagata, and Masaaki Nishino. 2020. Spanalign: Sentence alignment method based on cross-language span prediction and ilp. In Proceedings of the 28th International Conference on Computational Linguistics, pages 4750-4761.

Kenneth Church. 1993. Char_align: A program for aligning parallel texts at the character level. In 31st Annual Meeting of the Association for Computational Linguistics, pages 1-8.

Yonggang Deng and Bill Byrne. 2006. Mttk: An alignment toolkit for statistical machine translation. In Proceedings of the Human Language Technology Conference of the NAACL, Companion Volume: Demonstrations, pages 265-268.

Georgiana Dinu, Angeliki Lazaridou, and Marco Baroni. 2015. Improving zero-shot learning by mitigating the hubness problem. Preprint, arXiv:1412.6568.

Aloka Fernando, Surangika Ranathunga, Dilan Sachintha, Lakmali Piyarathna, and Charith Rajitha. 2023. Exploiting bilingual lexicons to improve multilingual embedding-based document and sentence alignment for low-resource languages. Knowledge and Information Systems, 65(2):571-612.

Pascale Fung and Kathleen McKeown. 1994. Aligning noisy parallel corpora across language groups: Word pair feature matching by dynamic time warping. arXiv preprint cmp-lg/9409011.

Barry Haddow, Rachel Bawden, Antonio Valerio Miceli Barone, Jindřich Helcl, and Alexandra Birch. 2022. Survey of low-resource machine translation. Computational Linguistics, 48(3):673-732.

Riyafa Abdul Hameed, Nadeeshani Pathirennehelage, Anusha Ihalapathirana, Maryam Ziyad Mohamed, Surangika Ranathunga, Sanath Jayasena, Gihan Dias, and Sandareka Fernando. 2016. Automatic creation of a sentence aligned sinhala-tamil parallel corpus. In Proceedings of the 6th Workshop on South and Southeast Asian Natural Language Processing (WSSANLP2016), pages 124-132.

Kevin Heffernan, OnurÇelebi, and Holger Schwenk. 2022. Bitext mining using distilled sentence representations for low-resource languages. Preprint, arXiv:2205.12654.

Rafał Jaworski, Sanja Seljan, and Ivan Dun d̄er. 2023. Four million segments and counting: Building an english-croatian parallel corpus through crowdsourcing using a novel gamification-based platform. Information, 14(4):226.

Max Kaufmann. 2012. Jmaxalign: A maximum entropy parallel sentence alignment tool. In Proceedings of COLING 2012: Demonstration papers, pages 277-288.

Martin Kay and Martin Roscheisen. 1993. Texttranslation alignment. Computational linguistics, 19(1):121-142.

Wang Ling, Luis Marujo, Chris Dyer, Alan W Black, and Isabel Trancoso. 2016. Mining parallel corpora from sina weibo and twitter. Computational linguistics, 42(2):307-343.

Xiaoyi Ma. 2006. Champollion: A robust parallel text sentence aligner. In LREC, pages 489-492.

Kirsty Macdonald. 2001. Improving automatic alignment for translation memory creation. In Proceedings of Translating and the Computer 23.

Aibek Makazhanov, Bagdat Myrzakhmetov, and Zhenisbek Assylbekov. 2018. Manual vs automatic bitext extraction. In Proceedings of the Eleventh International Conference on Language Resources and Evaluation (LREC 2018).

Anthony M McEnery, Michael P Oakes, and Roger G Garside. 1994. The use of approximate string matching techniques in the alignment of sentences in parallel corpora. In Proceedings of the Second International Conference on Machine Translation: Ten years on.

I Dan Melamed. 2001. Empirical methods for exploiting parallel texts. MIT press.

Kumiko Ohmori and Masanobu Higashida. 1999. Extracting bilingual collocations from non-aligned parallel corpora. In Proceedings of the 8th Conference on Theoretical and Methodological Issues in Machine Translation of Natural Languages.

Gustavo Paetzold, Fernando Alva-Manchego, and Lucia Specia. 2017. Massalign: Alignment and annotation of comparable documents. In Proceedings of the IJCNLP 2017, System Demonstrations, pages 1-4.

Harris Papageorgiou, Lambros Cranias, and Stelios Piperidis. 1994. Automatic alignment in parallel corpora. In 32nd Annual Meeting of the Association for Computational Linguistics, pages 334-336.

Philip Resnik and Noah A Smith. 2003. The web as a parallel corpus. Computational Linguistics, 29(3):349-380.

Jason Riesa and Daniel Marcu. 2012. Automatic parallel fragment extraction from noisy data. In Proceedings of the 2012 Conference of the North American Chapter of the Association for Computational Linguistics: Human Language Technologies, pages 538-542.

Nasredine Semmar and Christian Fluhr. 2007. Arabic to french sentence alignment: Exploration of a cross-language information retrieval approach. In Proceedings of the 2007 Workshop on Computational Approaches to Semitic Languages: Common Issues and Resources, pages 73-80.

Edoardo Signoroni and Pavel Rychlỳ. 2023. Evaluating sentence alignment methods in a low-resource setting: an english-yorùbá study case. In Proceedings of the The Sixth Workshop on Technologies for Machine Translation of Low-Resource Languages (LoResMT 2023), pages 123-129.

Samuel L. Smith, David H. P. Turban, Steven Hamblin, and Nils Y. Hammerla. 2017. Offline bilingual word vectors, orthogonal transformations and the inverted softmax. Preprint, arXiv:1702.03859.

Regina Stodden and Laura Kallmeyer. 2022. Ts-anno: an annotation tool to build, annotate and evaluate text simplification corpora. In Proceedings of the 60th annual meeting of the association for computational linguistics: system demonstrations, pages 145-155.

Brian Thompson and Philipp Koehn. 2019. Vecalign: Improved sentence alignment in linear time and space. In Proceedings of the 2019 conference on empirical methods in natural language processing and the 9th international joint conference on natural language processing (EMNLP-IJCNLP), pages 1342-1348.

Dániel Varga, Péter Halácsy, András Kornai, Viktor Nagy, László Németh, and Viktor Trón. 2007. Parallel corpora for medium density languages. Amsterdam Studies In The Theory And History Of Linguistic Science Series 4,292:247.

Martin Volk, Torsten Marek, and Yvonne Samuelsson. 2008. Human judgements in parallel treebank alignment.

Tariq Yousef, Chiara Palladino, David J Wright, and Monica Berti. 2022. Automatic translation alignment for ancient greek and latin. In Proceedings of the Second Workshop on Language Technologies for Historical and Ancient Languages, pages 101-107.

Shiyu Zhao, Xiaopu Li, Minghui Wu, and Jie Hao. 2021. The mininglamp machine translation system for wmt21. In Proceedings of the Sixth Conference on Machine Translation, pages 260-264.
