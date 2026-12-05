> Machine translation (sw) of "Supervised Machine Learning based Amharic Text Complexity Classification Using Automatic Annotator Tool" by Gebregziabihier Nigusie, https://aclanthology.org/2025.africanlp-1.2/, licensed Creative Commons Attribution 4.0 International (https://creativecommons.org/licenses/by/4.0/). Translation by Ernst van Gassen (Arktos AI Lab), made with open models (fix-deepseek-v4-pro, glossary, madlad-7b, opus-mt, qwen3.6-27b); checked against the original by automated review, and sentences with errors were replaced by another open-model translation; not reviewed by a human; changes were made.

## Uainishaji wa Uvutano wa Maandishi ya Kiamhari Kwa Kutumia Mfumo wa Kiotomatiki wa Kuainisha Kulingana na Masomo ya Mashine Yaliyosimamiwa

Gebregziabihier Nigusie

**Taasisi**  
Gebregziabihier Nigusie  
Mizan-Tepi University  
Ethiopia  


## Muhtasari

Kuelewa yaliyomo yaliyoandikwa kunaweza kutofautiana kwa kiasi kikubwa kulingana na utata wa lugha ya maandishi. Katika muktadha wa lugha ya Kiamhari, lugha yenye utajiri wa mofolojia na rasilimali chache, matumizi ya maneno magumu na misemo isiyo ya mara kwa mara mara nyingi huzuia uelewa, hasa miongoni mwa wasomaji wenye ujuzi mdogo wa kusoma na kuandika. Utata huo unaleta changamoto kwa ufahamu wa binadamu na maombi ya NLP. Kushughulikia utata huu katika lugha ya Kiamharic ni muhimu kwa ajili ya upatikanaji na usomaji wa maandishi. Katika utafiti huu, tulitengeneza chombo cha kuorodhesha utata wa maandishi kwa kutumia orodha iliyoandaliwa ya maneno 1,113 magumu ya Kiamhari. Kwa kutumia zana hii, tulikusanya na kutoa alama kwa seti ya data inayojumuisha sentensi 20,084. Kwa kuzingatia korasi iliyopewa alama, tulitengeneza mfano wa uainishaji wa ugumu wa maandishi kwa kutumia mbinu za jadi na za ujifunzajikina. Kwa mifano ya mifumo ya kielimu ya mashine ya jadi, seti ya data ilibadilishwa kuwa vekta kwa kutumia uwakilishi wa Bag-of-Words. Kwa mifano ya ujifunzajikina na iliyofunzwa awali, tulitekeleza tabaka za upachikaji zilizotegemea Word2Vec na BERT, zilizofunzwa kwa msamiati unaojumuisha tokeni 24,148. Jaribio linafanywa kwa kutumia Support Vector Machine na Random Forest kwa ujifunzaji wa mashine wa kawaida, na Long Short-Term Memory, Bidirectional LSTM, na BERT kwa ujifunzajikina na mifano iliyofunzwa awali. Usahihi wa uainishaji uliopatikana ulikuwa 83.5% kwa SVM, 80.3% kwa RF, 84.1% kwa LSTM, 85.0% kwa BiLSTM, na 89.4% kwa mfano uliotegemea BERT. Kati ya hizi, mbinu zinazotegemea BERT zinaonyesha utendaji bora kwa uainishaji wa utata wa maandishi ambao una uwezo wa kukamata utegemezi wa muda mrefu na mahusiano ya muktadha ndani ya maandishi.

## 1 Utangulizi

Usindikaji wa lugha asilia ni eneo linaloibuka hivi karibuni katika jamii ya utafiti wa kujifunza kwa mashine (Santucci et al., 2020). Inatumika katika maeneo mengi kama vile uainishaji wa maandishi kwa uelewa wa kiotomatiki(Dalal na Zaveri, 2011), utoaji wa habari(Bosco et al., 2018), na uchambuzi wa hisia(Seelam et al., 2023). Ili kuwapatia wanafunzi wa lugha na wasomaji wenye uwezo mdogo wa kusoma maandishi yanayofaa kiwao, ugumu wa kimorfolojia, kiistilahi, kisintaksia, na kidiskusi wa maandishi unapaswa kuzingatiwa (Nigusie na Tegegne, 2022). NLP ikawa na shauku ya moja kwa moja kugawanya utata wa maandishi, kwa kawaida kwa kutumia vipengele vya lexical kama suluhisho muhimu kwa kuwasilisha nyaraka zinazofaa kwa mashirika yanayohusika (Zakaria, 2019).

Wakati wa kupanga nyaraka, kutumia msamiati mpana wa aina mbalimbali, baadhi ya maneno hayo huonekana kuwa mageni kwa wasomaji wenye uwezo mdogo wa kusoma, jambo ambalo linaweza kusababisha matatizo ya kutoeleweka na kuongeza ugumu wa nyaraka (Nigusie na Tesfa, 2022). Ugumu huu ni kiwango cha ugumu wa kusoma na kuelewa maandishi, ambacho kinaweza kubainishwa kulingana na sifa mbalimbali kama vile ujuzi wa maneno, mahitaji ya maarifa, na mtaala wa elimu wa wasomaji. Ubora wa maandishi kwa kundi fulani la wanafunzi unahitaji kuwa sambamba na kiwango cha ujuzi wa wanafunzi (Dina na Banerjee, 2016). Ugumu wa msamiati ndani ya maandishi, unaosababishwa na maneno yasiyojulikana au ya nadra, ina jukumu muhimu katika maudhui yanayoeleweka. Changamoto hii ina athari kubwa kwa wanafunzi wa lugha ya pili, ambao mara nyingi hupata ugumu katika utambuzi na ufasiri wa maneno (Gala na Ziegler, 2016).

Kugundua na kuainisha nyaraka zenye maneno magumu kama hayo ni hatua muhimu kuelekea kurahisisha maandishi (Shardlow et al., 2020). Kwa kugawanya maandishi kulingana na ugumu wake, inawezekana kurekebisha vifaa ili kukidhi mahitaji ya wasomaji mbalimbali, na kuongeza ufikivu kwa wale wenye uwezo mdogo wa kusoma, ikiwa ni pamoja na wanafunzi wachanga na wasio wazungumzaji asilia wa lugha (Stefan et al., 2012). Pia, mchakato huu wa uainishaji husaidia kuboresha maombi ya NLP (Sulem et al., 2018).

## 1.1 Muhtasari wa Lugha ya Amhariki

Amharic ni lugha yenye utajiri wa kimorfolojia inayotoka kwenye familia ya lugha za Kisemiti na inazungumzwa sana nchini Ethiopia. Lugha hii hutumika sana katika utafiti wa usindikaji wa lugha asilia (Woldeyohannis na Meshesha, 2022). Maandishi ya Amharic yanaweza kuwa na anuwai kubwa ya istilahi, na baadhi ya vitu vya leksi vinaweza kuwa visivyojulikana kwa wasomwa fulani, hasa wanafunzi wa lugha ya pili na watu wenye ujuzi mdogo wa kusoma na kuandika, jambo linalofanya uelewa kuwa changamoto (Belete et al., 2015). Utafiti wa Ethiopia Early Grade Reading Assessment uliolenga wanafunzi wa darasa la 2 na 3 kwa ufahamu wa sauti za herufi/alphabet, ufahamu wa majina ya maneno yasiyojulikana, na uelewa wa kusoma ulionyesha kuwa alama za Fidel za ufahamu wa majina katika darasa la 3 ni za juu sana kuliko zile za darasa la 2 hata hivyo watoto katika lugha zote wana ujuzi mdogo wa kusoma na kuelewa maneno yasiyojulikana. Ili kukabiliana na masuala haya ya utata wa maandishi, utafiti mwingi unafanywa kwa lugha tofauti kama vile Uainishaji wa Utata wa Maandishi Kutokana na Taarifa za Lugha kwa maandishi ya Kiitaliano (Santucci et al., 2020), Upimaji wa ufanisi wa Usomaji ili Kuboresha Upatikanaji wa Nyaraka kwa Lugha ya Kiarabu (Sulem et al., 2018).

Ugumu wa maandishi unategemea hati ya lugha, muundo, na mofolojia, jambo ambalo husababisha lugha tofauti kuhitaji kuchunguzwa peke yake kwa matatizo ya ugumu wa maandishi kama hayo. Kwa hivyo, kuchunguza modeli ya uainishaji wa utata kwa lugha ya Kiamhariki husaidia kutatua utata wa maandishi kwa watu wanaolengwa. Pia inaweza kusaidia kuboresha utendaji wa maombi ya NLP, kama vile parsing, uchimbaji wa habari, na tafsiri ya mashine. Zaidi ya hayo, uainishaji wa ugumu wa maandishi ya Kiamhariki ni msingi wa utafiti wa baadaye kuhusu urahisishaji wa maandishi. Kwa sababu hii, baadhi ya kazi zimefanywa kwa ajili ya uainishaji wa ugumu wa maandishi kama hayo kwa maandishi ya Kiamhariki kwa kutumia mfano wa kawaida wa ujifunzaji wa mashine (Nigusie na Tegegne, 2022). Katika kazi za awali, mchakato wa ukusanyaji wa data na ufafanuzi kwa majaribio ya uainishaji wa utata wa maandishi ya Kiamhariki ulikuwa changamoto kubwa na kazi inahitaji kupanuliwa kwa mifano ya kujifunza kwa kina ili kufunika ukubwa wa seti kubwa za data. Kwa hiyo katika utafiti huu, tunajaribu kutatua tatizo kwa kukuza zana mpya ya ufafanuzi wa utata na kuunganisha juu ya mifano ya uainishaji, kwa sababu ufafanuzi wa maandishi ni hatua muhimu kuelekea kutatua matatizo ya NLP yanayosimamiwa. Tumeunda zana hii mpya ya ufafanuzi ili kudumisha ubora na uthabiti wa ufafanuzi (Rodolfo et al., 2018). Zana hili linafanya kazi kwa kugawanya maandishi makubwa ya Kiamhari yasiyo na lebo hadi kiwango cha sentensi na kuyapa lebo kiotomatiki kama changamano au visivyo changamano. Katika makala hii, tumelinganisha ufafanuzi wa binadamu na zana ya ufafanuzi ili kutathmini utendaji wake, na algoriti tofauti za ujifunzaji wa mashine na ujifunzajikina zinazosimamiwa zimetumika kwa ajili ya kuainisha utata wa maandishi ya Kiamhari kwa kutumia Bag-of-Word (BOW), word2vec na safu ya upachikaji ya BERT kama mbinu za uchimbaji wa sifa.

## 2 Kazi Zinazohusiana

Kutathmini ufanisi wa maandishi kwa wasomaji maalum ni muhimu hasa katika mazingira ya elimu, ambapo husaidia kuchagua maudhui yanayolingana na viwango vya uelewa wa wanafunzi. Pia inasaidia walimu katika kuendeleza vitabu vya masomo na mipango ya masomo ambayo inafaa kwa uwezo wa wanafunzi (de-la Peña na Luque-Roja, 2021). Aidha, uainishaji wa utata wa maandishi una jukumu muhimu katika maombi mbalimbali ya NLP kama vile uchambuzi wa hisia, kurahisisha maandishi, na tafsiri ya mashine. Kwa wasomaji wasio wa asili, kuhakikisha kuwa ugumu wa maandishi unalingana na uwezo wao wa lugha ni muhimu kwa mawasiliano na uelewa wenye ufanisi (Dina na Banerjee, 2016).

Utafiti juu ya ujuzi wa kusoma kwa ajili ya mpango wa Ufuatiliaji na Tathmini ya Mafanikio ya Maendeleo ya Ethiopia (Read, 2019) unachunguza kazi ndogondogo muhimu kama vile kusoma neno linalojulikana, kusoma neno jipya, na kuelewa kusoma miongoni mwa wanafunzi wa darasa la kwanza. Utafiti ulihusisha data iliyokusanywa kutoka shule 459, na tathmini zilizofanywa kwa wanafunzi 17,879. Matokeo husaidia kutathmini uwezo wa wanafunzi wa kuelewa maandishi, kujibu maswali ya ukweli, na kutoa hitimisho kutokana na kusoma kwao. Mojawapo ya hitimisho muhimu ni kwamba kutumia msamiati unaofaa katika ngazi ya darasa huongeza utambuzi na ufahamu wa kusoma kwa wanafunzi. Katika utafiti mwingine, mbinu za kujifunza mashine zilizosimamiwa zilitumika kutathmini utata wa maandishi ya Kiarabu (Bessou na Chenni, 2021). Watafiti walitumia mbinu za kutolea vipengele vya Bag-of-Words na TF-IDF, pamoja na vigawanyiko kama vile Naïve Bayes, Logistic Regression, Support Vector Machines, na Random Forest. Utendaji bora (87.14%) ulifikia kwa kutumia SVM na TF-IDF pamoja na unigrams na bigrams zilizotegemea maneno. Utafiti unapendekeza kwamba kazi ya baadaye inapaswa kujumuisha vipengele vya kisarufi na semantiki kwa ajili ya uainishaji ulioboreshwa.

Utafiti wa Liu (2017) ulilenga kadiria utata wa sentensi kwa wanafunzi wa Kichina wanaosoma Kijapani, ikilenga kuwawezesha kuelewa maneno ya utendaji ya Kijapani (Liu, 2017). Ili kushughulikia utata wa maandishi ya Kijapani kwa wasemaji wenyeji Wachina, watafiti walikusanya data ya sentensi 5,000 na kuzipanga katika jozi 2,500 za sentensi. Hayo yalikadiriwa na wasemaji wenyeji 15 waliojifunza Kijapani. Utafiti ulitumia mfano wa Mashine ya Vector ya Msaada (SVM) kwa ajili ya kupanga ugumu wa sentensi, ukutumia uthibitishaji wa mseto wa mara tano, ambapo kila mseto ulifunzwa kwa sentensi 4,000 na kujaribiwa kwa 1,000. Mfano huu ulipata usahihi wa 84.4% katika kuorodhesha ugumu wa sentensi. Hata hivyo, vipengele fulani kama vile idadi ya vitenzi, ambavyo vinaweza kuathiri utata wa sentensi na mzigo wa utambuzi wa mwanafunzi, havikuzingatiwa na vilipendekezwa kwa uchunguzi wa baadaye. Kutokana na maendeleo ya kujifunza kwa kina, msisitizo katika uainishaji wa utata wa maandishi umebadilika kuelekea mifano ya neva (Bosco et al., 2018), utafiti ulipendekeza usanifu wa Mtandao wa neva unaotegemea vitengo vya kumbukumbu ya muda mrefu, ambayo ina uwezo wa kujifunza moja kwa moja mifumo ya utata wa maneno kutoka kwa data. Mtindo huu unaonyesha uwezo wa kutathmini utata wa sentensi kwa kutofautisha kati ya miundo migumu na rahisi bila kutegemea vipengele vilivyotengenezwa kwa mikono.

## 3 Mbinu

Kwa kufanya kazi hii ya uainishaji wa utata wa maandishi ya Kiamhari, tumefuata mpango wa utafiti wa majaribio kwa kudhibiti athari za vigezo tofauti kama vile ukubwa wa seti ya data, usindikaji wa maandishi, na mbinu ya kuwakilisha sifa juu ya matokeo ya usahihi wa kazi ya uainishaji wa utata wa maandishi ya Kiamhari. Hatua zifuatazo ni vipengele vikuu vya kazi yetu: ukusanyaji wa seti ya data, ufafanuzi wa seti ya data kwa kutumia zana ya ufafanuzi na wafafanuzi binadamu, usindikaji wa awali, uwakilishaji wa maneno, mafunzo ya mifano ya kawaida ya ujifunzaji wa mashine na kujifunza kwa kina, na tathmini ya utendaji wa mifano hiyo.

## 3.1 Text Dataset

Seti ya data iliyotumika kwa uainishaji wa utataji wa maandishi ya Kiamhari imeundwa kutoka kwa vyanzo mbalimbali, ikiwa ni pamoja na vitabu vya elimu (darasa la 6 hadi 12) (Alemu et al., 2015) na habari za gazeti. Vyanzo hivi vilichaguliwa kwa sababu ya kujumuisha maandishi changamano yaliyotambuliwa na wanasayansi wa lugha na waandishi wa vitabu. Mchakato wa kukusanya seti ya data ni sehemu muhimu ya utafiti wetu, na unahitaji uchambuzi wa makini na wa kina. Mbali na kukusanya sentensi zenye maneno magumu yaliyotambuliwa na wataalamu wa lugha, tulifanya utafiti wa sampuli uliotathminiwa na wataalamu watatu wa lugha ya Kiamhari. Uchunguzi huo ulikuwa na kurasa sita za maandishi ya Amharic yaliyochaguliwa kwa nasibu kutoka kwa vitabu vya wanafunzi, makala za habari, na hadithi. Wafafanuzi waliulizwa kutambua sentensi zenye maneno yasiyojulikana. Kutokana na tathmini hii, sentensi 123 zilitambuliwa kuwa ngumu na wachambuzi wote watatu.

Ingawa kukusanya data kwa njia hii kunachukua muda na kuwa ghali, changamoto hii ilithibitishwa katika utafiti uliopita (Nigusie na Tegegne, 2022; Nigusie na Tesfa, 2022). Tulishughulikia matatizo haya kwa kukuza zana ya kufafanua utata wa maandishi ya Kiamhari. Kwa ajili ya majaribio ya uainishaji, tulikusanya seti ya data ya sentensi 20,084 za Kiamhari. Zana ya ufafanuzi ilicheza jukumu muhimu katika kukusanya seti hii ya data kwa ufanisi, ikihakikisha usambazaji bora wa sentensi ngumu na zisizo ngumu.

## 3.2 Zana la Ufafanuzi wa Utata wa Maandishi ya Kiamhari

Ufafanuzi wa korasi ya lugha ni hatua muhimu kuelekea kutatua kazi za NLP kwa sababu mbinu hizi zinategemea sana kujenga mifano ya ujifunzaji wa mashine. Mfano wa uainishaji ambao tumejenga unategemea mbinu za ujifunzaji wa mashine chini ya usimamizi na mtandao wa neva, ambazo hutumia uchambuzi wa korasi. Data iliyo na vidokezo ni muhimu kwa ajili ya kujenga mfano unaofanya kazi za uainishaji wa utata. Kutumia metadata iliyofafanuliwa kwa mikono ni sehemu inayochukua muda na gharama kubwa katika kazi nyingi za utafiti wa NLP, jambo linalotuhamasisha kutengeneza zana mpya ya kufafanua utata wa maandishi ya Kiamhari inayofanya ufafanuzi wa sentensi kutoka kwa maandishi makubwa ya Kiamhari yasiyofafanuliwa. Hati inagawanywa hadi kiwango cha sentensi kisha, mchakato wa kutenganisha maneno na kutolea mizizi hutumika kutambua kwa usahihi sentensi inayotumia maneno magumu.

Kufuatia uchambuzi, maandishi huendelea kwa awamu ya ufafanuzi. Sentensi zinazotambuliwa kuwa na istilahi tata za kileksika zinazoongeza ugumu wa semantiki huwekwa alama kama tata, huku sentensi zisizo na vipengele tata zikiwekwa alama kama zisizo tata kwa usaidizi wa zana ya kiotomatiki ya ufafanuzi wa ugumu wa maandishi ya Kiamhariki.

p04-01.png

Picha 1: Matokeo ya mfano wa zana ya kutoa alama za utata wa maandishi

Ili kuthibitisha kiwango cha utata cha seti ya data iliyotambuliwa na zana ya ufafanuzi, tumechukua sentensi 1000 kwa nasibu na kuzitathmini kwa mfafanuzi binadamu. Kutoka kwa jumla ya sentensi hizi, mchambuzi binadamu na zana walikubaliana juu ya sentensi 680.

## 3.3 Uchakataji wa Awali wa Data

Hatua hii ni kazi ya kawaida sana katika maombi NLP kuwa na vipengele mwakilishi kutoka dataset hata njia ya preprocessing inategemea aina ya dataset na lugha kwa sababu ya kuendeleza mfano optimized, data sahihi zinahitajika, na preprocessing ni sehemu muhimu ya kupata data hiyo. Tumetumia hatua tofauti za uchakataji awali kwa seti yetu ya data kwa sababu tumekusanya seti ya data kutoka vyanzo mbalimbali ambavyo vina kelele kama vile herufi maalum na maneno ya kawaida.

## 3.3.1 Ugawaji wa Sentensi za Kiamhariki

Tumetumia mgawanyiko wa sentensi kwa korasi kubwa isiyo na lebo ili kutambua mpaka wa sentensi na kugawanya hati hadi kiwango cha sentensi (Gillick, 2009). Kwa kuwa lugha ya Amhariki ina alama za uakifishaji kama vile ?, ! ambazo hutokea mwishoni mwa sentensi. Mgawanyiko huu ni hatua ya awali kwa uainishaji wa kiotomatiki na usindikaji zaidi.

## 3.3.2 Uchanganuzi wa Vipashio na Uondoaji wa Maneno ya Kusitisha

Katika hatua hii, seti ya data inagawanywa kuwa vipashio msingi vya kibinafsi. Wakati wa mchakato huu, herufi maalum kama vile apostrofi, alama ya kushangaa na nyingine zinaondolewa, kwa sababu hazichangishi sana ufanisi wa mfano na zinaweza kuleta kelele zisizo za lazima wakati wa mafunzo. Kisha, maneno ya kusimamisha ambayo ni maneno ya kawaida yanayopatikana mara nyingi katika lebo zote mbili yanaondolewa kutoka kwenye seti ya data. Mifano ni pamoja na le (alisema), wede (kwa), na ih (hii). Kuondoa maneno haya hupunguza ukubwa na utata wa seti ya data, na kuruhusu mfano kuzingatia sifa zinazohusika zaidi. Hatua hii huboresha ufanisi na usahihi wa mfano wa uainishaji kwa kupunguza habari zisizo muhimu (Kaur, 2018; Li et al., 2022).

## 3.3.3 Usanifishaji

Baadhi ya maneno ya Kiamhariki yanaweza kuandikwa katika muundo tofauti kwa ajili ya uwakilishi na kazi sawa (homofoni). Ili kupunguza utofauti huo wa maneno, tumebadilisha maneno hayo kuwa uwakilishi mmoja (usawazishaji wa homofoni). Kwa mfano, fonimu /h/ inaweza kuwakilishwa na h, na mfululizo wa grafemu ha> (Stefano et al., 2022), ili kupunguza tofauti hiyo ya Fidel katika maneno ya Kiamhari tumetumia usawazishaji huu.

## 3.3.4 Uchambuzi wa umbo la maneno

Uchanganuzi wa kimofolojia wa lugha zenye unyambulishaji mkubwa ni kazi isiyo rahisi na Kiamhariki ni mojawapo ya lugha zenye uchangamano mkubwa zaidi wa kimofolojia (Adam na Maciej, 2014). Katika hatua hii, tumepunguza vibadala vya kimofolojia vya vipashio msingi vya Kiamharic hadi kwenye mofimu yao kiwakilishi kwa kuondoa viambishi. Ili kufanya mchakato huu wa kutolea morfemu, tumetumia mbinu ya mchanganyiko ya algoriti yetu ya uchambuzi wa mzizi pamoja na HornMorpho (Michael, 2011). Sababu ya mchanganyiko wa mbinu hizo ni kushughulikia maneno ambayo hayajachambuliwa na HornMorpho na kuwezesha mchambuzi kufanya kazi kwenye uchambuzi wa ngazi ya hati.

## 3.3.5 Ufafanuzi wa Sentensi

Lengo la sentensi yetu annotator chombo ni automatisering labeling ya nyaraka segmented kulingana na sentensi utata. Wakati wa kufafanua, kila sentensi iliyogawanywa na kutengenezwa awali inathibitishwa kwa uwepo wa maneno magumu. Sentensi zenye maneno tata hutambuliwa kama tata, wakati zile zisizo na maneno tata hutambuliwa kama zisizo tata na kujumuishwa katika seti ya data.

Kutumia zana ya kiotomatiki badala ya mtaalamu wa binadamu kuna faida kubwa kwa upande wa usawa wa seti ya data, uhifadhi wa muda, na usahihi. Zana hii inatusaidia kusawazisha usambazaji wa istilahi changamano katika sentensi; zaidi ya hayo, inachukua wastani wa dakika 3 kukagua sentensi yenye istilahi changamano kutoka kurasa 10 za hati na kuifanyia ufafanuzi kiotomatiki, hata hivyo, tunapotumia mfafanuzi binadamu, inachukua wastani wa dakika 45 hadi 55 kukamilisha ufafanuzi. Pamoja na muda, wataalamu wa binadamu hufanya makosa mengi zaidi kuliko zana ya kiotomatiki (Rodolfo et al., 2018). Kwa mfano, sentensi beseferi yemewedajeti baz inidetetenawetachewi libi nilimi (Hatuoni kwamba wana shauku ya kuwa marafiki katika mtaa) imeainishwa kama isiyo changamano na binadamu lakini tunapotumia zana ya uainishaji inaitambua kama sentensi changamano kutokana na kuwepo kwa neno changamano lenye mnyambuliko wa kimofolojia. Kwa kutumia zana hii ya ufafanuzi wa uchangamano wa maandishi ya Kiamhara, tumekusanya jumla ya sentensi 20,084 huku sentensi 10,084 zikiwa zimebainishwa kuwa changamano na sentensi 10,000 zikiwa zimebainishwa kuwa si changamano, zenye urefu wa juu wa sentensi wa vipashio msingi 14 na urefu wa chini wa sentensi wa vipashio msingi 5 baada ya sentensi kuchakatwa awali kwa ajili ya mifano ya uainishaji.

## 3.3.6 Utoaji wa sifa

Ili kujenga mfano wa kujifunza kwa mashine kwa ajili ya uainishaji wa utata wa maandishi ya Kiamhari, ni lazima kutumia operesheni za kutolea vipengele kwenye data ya maandishi, ili kubadilisha hii kuwa muundo unaoweza kueleweka na kompyuta. Tumebadilisha maandishi yaliyochakuliwa awali kuwa muundo wa nambari kwa kutumia BOW pamoja na uigaji wa lugha wa bi-gram ili kushughulikia muktadha na mpangilio wa vipashio msingi kwa ajili ya mafunzo ya mifano ya kawaida ya ujifunzaji wa mashine. Mbinu nyingine za upachikaji wa maneno kama vile Word2vec hutumika kama uchimbaji wa sifa kwa miundo ya LSTM na BiLSTM ambayo ni mtandao wa neva usiosimamiwa unaochakata maandishi ili kuunda vekta za uwakilishi wa sifa za neno. Tulichagua word2vec kwa sababu hutumia taarifa kuhusu utokeaji-pamoja wa maneno katika korasi ya maandishi (Vahe et al., 2019). Kwa modeli ya awali iliyofunzwa awali (BERT) tumetumia safu yake ya upachikaji kwa kukabidhi misamiati ya kipekee ya seti yetu ya data kwenye safu hiyo; upachikaji huu wa BERT husaidia kutoa vipengele vya sentensi zenye hadi vipashio msingi 512 ili kushughulikia semantiki za sentensi ndefu.

## 4 Mifano ya Mafunzo Yanayosimamiwa

Baada ya seti ya data kuchakatwa awali na kuwakilishwa katika umbo la vekta ya namba kwa kukokotoa vipengele vya kiisimu vya maandishi, kazi iliyofuata ilikuwa ni kufunza mifano ya ujifunzaji wa mashine kwa ajili ya kuainisha hati kama changamano au isiyo changamano, sasa inawezekana kufunza mfano wa ujifunzaji wa mashine. Mabadiliko ya kutumia kujifunza kwa mashine, badala ya kutegemea tu zana ya kutoa alama, ni kutokana na kikwazo chake ambacho kinaweza kutambua sentensi zinazojumuisha maneno kutoka orodha iliyobainishwa awali ya maneno magumu ambayo inazuia uwezo wake wa kuenea zaidi ya maneno ambayo ilibuniwa hasa kutambua. Kwa kazi hii ya uainishaji kutoka kwa ujifunzaji wa mashine wa kiasili, tumefanya majaribio kwenye SVM ambayo ni algoriti inayotumika sana kwa matatizo ya uainishaji jozi, na RF ambayo inajumuisha mchanganyiko wa vitabiri vya miti (Ahmad A. Al et al., 2015).

Zaidi ya algoriti hizo za kiklasiki, tumetumia hivi karibuni mifano ya mitandao ya neva ya kina inayojitokeza kama vile LSTM, Bi-LSTM, na mfano unaotegemea transformer BERT. Mifano hii imepata zaidi ya umakini kwa sababu ya uwezo wake wa kutengeneza vipengele changamano bila hitaji la ushiriki wa wataalamu na uwakilishi sahihi wa vitengo vya maandishi kwa kuzingatia vipengele ambavyo vina maana ya semantiki na uwakilishi wa muktadha (Andrea et al., 2022). Mifano hii ya kiklasiki ya kujifunza mashine na kujifunza kwa kina iliyotumika awali kwa ajili ya uainishaji wa utata wa maandishi ya Kiamhari (Nigusie na Tegegne, 2022; Nigusie na Tesfa, 2022). Kutoka kwenye utafiti huo wa awali, changamoto kubwa ambayo tumegundua ni mchakato wa kukusanya na kufafanua seti ya data ili kufunza mifano hii kwa ukubwa mkubwa wa seti ya data. Kwa hivyo ili kukusanya seti kubwa ya data, njia ya kiotomatiki ya mchakato wa kukusanya data inahitajika ambayo inatuhamasisha kutengeneza zana mpya ya kufafanua utata wa maandishi ya Kiamhari na kuunganisha juu ya mifano ya uainishaji.

## 4.1 Matokeo ya Mifano ya Msingi ya Kujifunza kwa Mashine

Tumefunza SVM kwa kuweka vigezo vya juu, uboreshaji (C=0.9), daraja=1, na aina ya kernel ya mstari. Muundo wa pili uliotumika kutoka kwa algoriti za kiklasiki ni RF kwa kutumia makadirio 10 ya miti inayojenga kabla ya wastani wa utabiri, na hali ya nasibu ya 3. Mafunzo yanafanywa kwa kutumia mgawanyiko wa data wa 80/20 na utendaji wa modeli unathibitishwa kwa kutumia uthibitishaji mtambuka wa sehemu 10. Usahihi wa mafunzo wa mifano uliboreshwa kutoka 50% hadi 85% ya SVM na kutoka 50% hadi 81% ya RF kwa kutumia marudio 65 ya sampuli. Katika hatua ya awali, tumetumia data 2265, na ukubwa wa seti ya data uliongezeka kwa 53 katika kila mzunguko. Utendaji wa mafunzo ya mfumo ulibadilika hadi ukubwa wa seti ya data ulifikia 5000. Mbali na hayo, mifano yote miwili haionyeshi uboreshaji mkubwa. Kwa sababu hii, tumetumia sentensi 6039 ili kupunguza muda wa mafunzo na matumizi ya rasilimali kwa miundo hii ya kawaida ya ujifunzaji wa mashine. Matokeo ya jumla ya majaribio ya mifano hii miwili yamefupishwa katika Jedwali 1.

p05-01.png

Jedwali 1: Matokeo ya majaribio ya mifano ya kawaida ya ujifunzaji wa mashine.

## 4.2 Tathmini ya Utendaji wa Mifano ya Kujifunza Kina

Ingawa mifano ya kawaida ya ujifunzaji wa mashine haishughulikii vizuri ukubwa mkubwa wa seti ya data, tumefanya majaribio zaidi kwenye mifano inayochipuka ya kujifunza kwa kina na mifano ya transfoma iliyofunzwa awali ili kunasa semantiki na mfuatano wa sifa za data (Andrea et al., 2022). LSTM, BiLSTM, na BERT hutumiwa kwa majaribio yetu kutoka kwa mifano hii ya kujifunza kwa kina. Mfano wa BERT ulio na mafunzo ya awali umefikia matokeo ya hali ya juu katika kazi za uainishaji wa NLP na hufanya zaidi ya mbinu nyingi za uwakilishi zinazotegemea sifa (Shanshan et al., 2019). Ili kufunza mfano wa BERT uliofunzwa awali, tumefanya uboreshaji wa vigezo vyake vya msingi kwa kuongeza tabaka mbili zilizofichika zenye nyuroni 64 na 32 mtawalia, na tabaka moja la matokeo lenye nyuroni mbili (moja kwa darasa changamano na nyingine kwa darasa lisilo changamano) juu ya mfano wa msingi. Majaribio ya mifano hii mitatu ya kujifunza kina yalifanywa kwa kutumia sentensi 20,084 kwa kutumia kanuni ya mgawanyiko wa data 80/10/10 (sentensi 16,067 kwa mafunzo, sentensi 2,008 kwa upimaji, na sentensi 2,008 kwa uthibitisho). Mfano wa BERT, uliofunzwa awali kwenye korasi kubwa na kuboreshwa kwa kazi mahususi (Shanshan et al., 2019), una uwezo bora wa kuainisha uchangamano wa maandishi ya Kiamhara kwa uwezo wa kushughulikia muktadha. Mfano huo unapata usahihi wa uthibitisho wa 89.4% na usahihi wa upimaji wa 89.4%. Mfano huo pia unapendekezwa kwa nyaraka ndefu hadi vipashio msingi 512 katika sentensi moja (Ahmad A. Al et al., 2015), usahihi wa mafunzo na mstari wa upotevu wa mfano huu uliofunzwa awali umechorwa katika Picha 2.

p06-01.png

Kielelezo 2: Mkondo wa usahihi na hasara wa mafunzo wa mfano wa BERT.

Mifano mingine miwili ya RNN yaani LSTM na BiLSTM ina usahihi wa uainishaji wa 84.1% na 85% mtawalia. Wakati tunalinganisha matokeo ya mfano wa BERT na mifano hii ya RNN, BERT ina uboreshaji mkubwa wa usahihi. Hivyo tunaweza kuhitimisha kuwa mfano uliofunzwa mapema wa BERT una utendaji bora wa uainishaji wa utata wa maandishi ya Kiamhari. Tunapolinganisha matokeo ya modeli hii ya BERT na tafiti za awali kuhusu uainishaji wa uchangamano wa maandishi ya lugha ya Kiamhariki (Nigusie na Tesfa, 2022), modeli iliyofunzwa upya ina unyumbufu zaidi wa kushughulikia vipengele vikubwa vya seti ya data ambavyo vinakusanywa kwa msaada wa zana mpya iliyounganishwa ya ufafanuzi wa uchangamano wa maandishi ya Kiamhariki; zana hii mpya ya ufafanuzi husaidia kuanzisha usawa kwa modeli ya uainishaji iliyofunzwa awali. Matokeo ya tathmini ya majaribio ya mifano hii ya kujifunza kwa kina yamefupishwa katika Jedwali 2.

p06-02.png

Jedwali 2: Matokeo ya majaribio ya mifano ya kujifunza kwa kina.

## 4.3 Uchambuzi wa Makosa

Ujifunzaji wa mashine unakuwa mbinu muhimu ya kukagua kiasi kikubwa cha data na kugundua mienendo na muundo maalum. Katika baadhi ya hali, mifano hii inaweza kuwa na uwezekano wa upendeleo na viwango fulani vya makosa. Kama tulivyoshuhudia matokeo ya utabiri wa mifano kwa kutumia data ya majaribio, yana matokeo fulani ya makosa ya utabiri. Sababu ya makosa ya utabiri wa modeli ni kuwepo kwa vipashio msingi vikuu vya baadhi ya sentensi upande wa kinyume wa lebo yake halisi au lengo wakati wa mafunzo. Tunapoona sentensi betekalayi kekababna ketefetiro gari hibiri yefetere hotlina rzoriti newi maleti yichalali (Kwa ujumla, inaweza kusemwa kuwa ni hoteli na mapumziko ambayo imeunda muungano / utangamano na mazingira na asili). Kibandiko chake halisi kilikuwa tata. Hata hivyo, mifano yote mitatu ya kujifunza kina inaitabiri kuwa si ngumu kwa sababu ya uwepo wa maneno betekalayi (kwa ujumla), ketefetiro (asili), yefetere (imeunda), na yichalali (inawezekana), katika seti ya data ya mafunzo yasiyo ngumu mara nyingi kuliko seti ya data ngumu. Tunapohesabu matokeo ya MSE ya mfano wa BERT (ambayo ina usahihi bora wa uainishaji), inapata kiwango cha makosa cha 10.6%

## 5 Hitimisho

Katika kazi hii, tumebuni mfano wa uainishaji wa utata wa maandishi ya Kiamharic kwa kutumia zana ya ufafanuzi na ujifunzaji wa mashine uliosimamiwa. Sababu ya kufanya kazi hii ni kwa sababu lugha ya Amhariki ina utata wa istilahi ambao haujawahi kuwa maarufu kwa wasomaji wenye viwango vya chini vya kusoma na kuandika, na mchakato wa mkono wa ukusanyaji wa data na uainishaji kwa ajili ya kujenga mifano ya uainishaji wa utata huu. Zaidi ya hayo, kama tulivyojaribu mojawapo ya mifumo maarufu ya tafsiri ya mashine inayoitwa Google translator, sentensi zenye istilahi hizi ngumu zilizotambuliwa na wataalamu wa lugha hutafsiriwa vibaya. Ili kutatua tatizo hili, tumefanya kazi hii kwa lugha moja yenye umbo la neno lenye utajiri wa kimorfolojia, Amharic. Kwa ajili ya jaribio, tulikusanya sentensi 20,084 kwa kutumia zana ya ufafanuzi wa sentensi kwa ushirikiano na wafafanuzi binadamu. Zana ya ufafanuzi huchuja hati inayozungumzia istilahi ngumu kutoka kwenye hati kubwa zisizo na lebo za Kiamhariki kwa kutumia hatua tofauti za utayarishaji wa awali. Kisha kwa tatizo la uainishaji, tumefanya majaribio kwenye mifumo ya kiasili (SVM, RF) na mifumo ya kujifunza kina (LSTM, BiLSTM, na BERT). Kulingana na matokeo ya majaribio, tumepata usahihi wa 83.9% (SVM) na 80.3% (RF) kwa kutumia mifumo ya kiasili ya kujifunza mashine. Hata hivyo, mifano hii ya jadi ya kujifunza mashine ina upungufu wa kushughulikia muktadha wa sentensi. Kutokana na sababu hii, tumefanya majaribio zaidi juu ya mifano ya kujifunza kina (LSTM, Bi-LSTM na BERT). LSTM hupata usahihi wa 84.1%, BiLSTM hupata 85%, na BERT hupata 89.4% ambayo ina utendaji bora wa utabiri kuliko RNN na mifano ya jadi ya ML. Kuboresha mkusanyiko wa data na ubora wa maelezo, kuainisha utata wa maandishi ya Kiamhari, na kutambua utata wa maandishi kama kazi moja ya changamoto kwa programu za ML kama vile tafsiri za mashine ni michango kuu ya utafiti huu. Utata wa kisintaksia na kimofolojia wa maandishi ya Kiamhariki ni aina nyingine za utata ambazo zinahitaji kuchunguzwa katika siku zijazo.

## Marejeo

Przepiórkowski Adam and Ogrodniczuk Maciej. 2014. Advances in natural language processing. In Lecture Notes in Computer Science, pages 1–10.

Sallab Ahmad A. Al, M. Hajj Hazem, Badaro Gilbert, R. Baly, El-Hajj Wassim, and Bashir Shaban Khaled. 2015. Deep learning models for sentiment analysis in arabic. In ANLP@ACL, pages 1–24.

D. Alemu, S. Aklilu, and Y. Mengstie. 2015. Amharic teacher guide grade-9. FDRE minister of education, Addis Ababa, Ethiopia.

G. Andrea, M. Matteo, Z. Alessandro, and A. Andrea. 2022. A survey on text classification algorithms: From text to predictions. Information, 13(83):1–39.

Z. Belete, Z. Mlkt, E. Bezabh, and T. Chekol. 2015. Amharic teacher guide grade-7. FDRE minister of education and ABKME Education Bureau, Addis Ababa, Ethiopia.

S. Bessou and G. Chenni. 2021. Efficient measuring of readability to improve documents accessibility for arabic language learners. ArXiv, 2109(08648):75–82.

G. Lo Bosco, G. Pilato, and D. Schicchi. 2018. A neural network model for the evaluation of text complexity in italian language: A representation point of view. Procedia Computer Science, 145:464–470.

Mita K. Dalal and Mukesh A. Zaveri. 2011. Automatic text classification: A technical review. International Journal of Computer Applications, 28:37–40.

C. de-la Peña and María J. Luque-Roja. 2021. Levels of reading comprehension in higher education: Systematic review and meta-analysis. National Library of Medicine, 12:1–11.

T. Dina and Banerjee. 2016. Handbook of Second Language Assessment. De Gruyter Mouton, Berlin, Boston.

N'uria Gala and Johannes Ziegler. 2016. Reducing lexical complexity as a tool to increase text accessibility for children with dyslexia. In Proceedings of the Workshop on Computational Linguistics for Linguistic Complexity (CL4LC), pages 59–66.

Dan Gillick. 2009. Sentence boundary detection and the problem with the u.s. In Proceedings of Human Language Technologies: The 2009 Annual Conference of the North American Chapter of the Association for Computational Linguistics, Companion Volume: Short Papers, pages 241–244.

J. Kaur. 2018. Stopwords removal and its algorithms based on different methods. International Journal of Advanced Research in Computer Science, 9(5):81-88.

Xiaofei Li, Daniel Wiechmann, Yu Qiao, and Elma Kerz. 2022. Mantis at tsar-2022 shared task: Improved unsupervised lexical simplification with pre-trained encoders. In Proceedings of the Workshop on Text Simplification, Accessibility, and Readability (TSAR-2022), pages 243–250.

J. Liu. 2017. Sentence complexity estimation for chinese-speaking learners of japanese. In Proceedings of the 31st Pacific Asia Conference on Language, Information and Computation, pages 296–302, The National University, Philippines.

Gasser Michael. 2011. Hornmorpho: a system for morphological processing of amharic, oromo, and tigrinya. In COMPUTEL, pages 2–5.

Gebregziabihier Nigusie and Tesfa Tegegne. 2022. Amharic text complexity classification using supervised machine learning. In Artificial Intelligence and Digitalization for Sustainable Development (ICAST 2022), pages 12–23.

Gebregziabihier Nigusie and Tegegne Tesfa. 2022. Lexical complexity detection and simplification in amharic text using machine learning approach. In 2022 International Conference on Information and Communication Technology for Development for Africa (ICT4DA), pages 1–6.

M. Read. 2019. Reading for Ethiopia S Achievement Developed Monitoring Usaid Reading for Ethiopia S Achievement Developed Monitoring. Usaid.

Mercado-Gonzales Rodolfo, Pereira-Noriega Jos, S. Cabezudo Marco, and Oncevay Arturo. 2018. Chanot: An intelligent annotation tool for indigenous and highly agglutinative languages in peru. In International Conference on Language Resources and Evaluation.

Santucci, V. Santarelli, F. Forti, and L. Spina. 2020. Automatic classification of text complexity. Applied Sciences, 10(20):1–19.

Namitha Seelam, Sanjan Pallerla, Reddy Nerella Chaithra, Srikar Yechuri, Shanmugasundaram Hariharan, and Andraju Bhanu Prasad. 2023. Sentiment analysis: Current state and future research perspectives. In 2023 7th International Conference on Intelligent Computing and Control Systems (ICICCS), pages 1115–1119.

Y. Shanshan, S. Jindian, and L. Da. 2019. Improving bert-based text classification with auxiliary sentence and domain knowledge. IEEE Access, 7:176600–176612.

Matthew Shardlow, Michael Cooper, and Marcos Zampieri. 2020. Complex: A new corpus for lexical complexity prediction from likert scale data. In Proceedings of the 1st Workshop on Tools and Resources to Empower People with REAding DIfficulties (READI), pages 57–62.

Bott Stefan, Rello Luz, Drndarevic Biljana, and Saggion Horacio. 2012. Can spanish be simpler? lexsis: Lexical simplification for spanish. In International Conference on Computational Linguistics.

Lusito Stefano, Ferrante Edoardo, and Maillard Jean. 2022. Text normalization for low-resource languages: the case of ligurian. In COMPUTEL, pages 1–10.

Elior Sulem, Omri Abend, and Ari Rappoport. 2018. Semantic structural evaluation for text simplification. In Proceedings of the 2018 Conference of the North American Chapter of the Association for Computational Linguistics: Human Language Technologies, Volume 1 (Long Papers), pages 685–696.

T. Vahe, D. John, W. Leigh, D. Alexander, R. Ziqin, K. Olga, P. Kristin A., C. Gerbrand, and J. Anubhav. 2019. Unsupervised word embeddings capture latent knowledge from materials science literature. Nature, 571(7763):9598.

Michael M. Woldeyohannis and Million Meshesha. 2022. Usable amharic text corpus for natural language processing applications. Applied Corpus Linguistics, 2(3):100033.

M. Zakaria. 2019. Text complexity classification based on linguistic information: Application to intelligent tutoring of esl. Journal of Data Mining and Digital Humanities, pages 1–40.
