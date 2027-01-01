> Machine translation (sw) of "LATE-GIL-NLP at SemEval-2025 Task 11: Multi-Language Emotion Detection and Intensity Classification Using Transformer Models with Optimized Loss Functions for Imbalanced Data" by Jesús Vázquez-Osorio, Helena Gómez-Adorno, Gerardo Sierra, Vladimir Sierra-Casiano, Diana Canchola-Hernández, José Tovar-Cortés, Roberto Solís-Vilchis, Gabriel Salazar, https://aclanthology.org/2025.semeval-1.93/, licensed Creative Commons Attribution 4.0 International (https://creativecommons.org/licenses/by/4.0/). Translation by Ernst van Gassen (Arktos AI Lab), made with open models (fix-deepseek-v4-pro, fix-mistral-small3.2-24b, fix-qwen3.6-27b, glossary, madlad-7b, qwen3.6-27b, rescue-deepseek-v4-pro-bank); checked against the original by automated review, and sentences with errors were replaced by another open-model translation; not reviewed by a human; changes were made.

## LATE-GIL-NLP katika SemEval-2025 Kazi 11: Utambuzi wa Hisia za Lugha Nyingi na Uainishaji wa Ukali Kwa Kutumia Modeli za Transformer zenye Dhima za Kubaini Kasoro Zilizoboreshwa kwa Data Isiyo na Usawa

Jesús Vázquez-Osorio, Helena Gómez-Adorno, Gerardo Sierra, Vladimir Sierra-Casiano, Diana Canchola-Hernández, José Tovar-Cortés, Roberto Solís-Vilchis, Gabriel Salazar

**Taasisi**  
Jesus Vázquez-Osorio1,2, Helena Gómez-Adorno1,3, Gerardo Sierra1,4,  
Vladimir Sierra-Casiano1,5, Diana Canchola-Hernández1,5, José Tovar-Cortés 1,5,  
Roberto Solís-Vilchis1,6, Gabriel Salazar1,5,  
1Universidad Nacional Autónoma de México, 2Posgrado en Ciencia e Ingeniería de la Computación,  
3Instituto de Investigaciones en Matemáticas Aplicadas y en Sistemas, 4Instituto de Ingeniería,  
5Facultad de Ciencias, 6Facultad de Estudios Superiores Acatlán  
Correspondence: 

## Muhtasari

Makala haya yanashughulikia mbinu yetu kwa Kazi 11: Kufunga Pengo katika Utambuzi wa Hisia kwa Kutumia Maandishi katika SemEval-2025, ambayo inalenga changamoto ya utambuzi wa hisia za lugha nyingi katika maandishi, hasa kutambua hisia zinazotambulika. Kazi imegawanywa katika mikondo, tulishiriki katika mikondo miwili: Mkondo A, unaohusisha utambuzi wa hisia za lebo nyingi, na Mkondo B, unaopanua hili hadi kutabiri kiwango cha hisia kwa kipimo cha mpangilio. Kushughulikia changamoto za data isiyo na usawa na utofauti wa lugha, tunapendekeza mbinu thabiti kwa kutumia modeli za lugha zilizofunzwa awali, zilizorekebishwa kwa mbinu kama vile uboreshaji wa kina na wa ndani wa vigezo vya juu pamoja na michanganyiko ya dhima za kubaini kasoro ili kuboresha utendaji kwenye seti za data zisizo na usawa na lugha zisizowakilishwa vya kutosha. Matokeo yetu yanaonyesha utendaji mzuri katika Track A, hasa katika lugha zenye rasilimali chache kama vile Tigrinya (iliyoshika nafasi ya 2), Igbo (iliyoshika nafasi ya 3), na Oromo (iliyoshika nafasi ya 4). Kazi hii inatoa mfumo unaoweza kupanuka wa utambuzi wa hisia wenye matumizi katika mawasiliano ya tamaduni mbalimbali na mwingiliano wa binadamu na kompyuta.

## 1 Utangulizi

Hisia ni muhimu katika mawasiliano ya binadamu, lakini kwa asili ni changamano na mara nyingi ni vigumu kuzieleza au kuzitafsiri kwa usahihi kupitia maandishi, (Mohammad et al., 2018). Ingawa tunawasilisha hisia zetu mara kwa mara, jinsi watu wanavyotambua hisia katika maandishi inaweza kuwa ya kibinafsi sana, ikiathiriwa na uzoefu wa mtu binafsi, asili za kitamaduni, na muktadha, (Mohammad and Kiritchenko, 2018).

Kazi ya 11: Kuziba Pengo katika Utambuzi wa Hisia kwa Kutumia Maandishi, (Muhammad et al., 2025b), inalenga changamoto hii, ikiigawanya katika mikondo miwili: Mkondo A, unaojumuisha utambuzi wa hisia kwa lebo nyingi, na Mkondo B, unaopanua hili hadi kutabiri ukali wa hisia kwenye kipimo cha kiwango (ngazi 0 hadi 3). Kazi hii ni changamoto hasa kutokana na data isiyo na uwiano na utofauti wa lugha (28 kwa Mkondo A na 11 kwa Mkondo B), kila moja ikiwa na tofauti ndogo ndogo za kipekee za kiisimu na kiutamaduni, (Muhammad et al., 2025a; Belay et al., 2025a).

Kazi hii inashughulikia changamoto hizi kwa kutumia modeli za lugha zilizofunzwa awali kutoka HuggingFace, zilizorekebishwa kwa uangalifu kupitia utafutaji wa kina wa vigezo vya juu bora na dhima maalum za kubaini kasoro zilizoundwa kwa ajili ya utambuzi wa hisia. Mbinu yetu inachanganya modeli na mbinu za hali ya juu kama vile Cross Entropy Loss, Focal Loss, na Label Smoothing, ikiboresha alama ya F1 na vipimo vya uwiano wa Pearson, hasa kwa lugha zisizowakilishwa vya kutosha na seti za data zisizo na uwiano. Michango muhimu inajumuisha:

1. Uteuzi wa modeli kwa utaratibu, urekebishaji wa vigezo vya juu, na mchanganyiko wa dhima ya kubaini kasoro katika lugha 28 na 11 kwa Mikondo A na B, mtawalia.

2. Dhima maalum za kubaini kasoro kushughulikia ukosefu wa uwiano wa kategoria na kuboresha utendaji.

3. Matokeo mazuri katika lugha zenye rasilimali chache, kama vile Tigrinya (imeshika nafasi ya 2/35), Igbo (imeshika nafasi ya 3/35), na Oromo (imeshika nafasi ya 4/37) kwa Track A.

Mbinu yetu inatoa mfumo imara wa utambuzi wa hisia katika lugha nyingi. Ina matumizi yanayowezekana katika mawasiliano baina ya tamaduni na mwingiliano kati ya binadamu na kompyuta. Misimbo mikuu iliyotumika kushughulikia kazi hii inapatikana katika hazina ya GitHub ya kikundi chetu cha utafiti.

## 2 Kazi Zinazohusiana

Utambuzi na uainishaji wa hisia umesomwa kwa mapana katika Uchakataji wa Lugha Asilia (NLP), kukiwa na maendeleo makubwa yanayoendeshwa na usanifu wa kujifunza kwa kina, kuhamisha mafunzo, na mbinu za namna nyingi (Mohammad na Bravo-Marquez, 2017). Mbinu za awali zilitegemea mbinu za leksika na modeli za jadi za ujifunzaji wa mashine, lakini maendeleo ya hivi karibuni yanatumia modeli kubwa zilizofunzwa awali na usanifu mseto wa neva ili kunasa ruwaza tata za kiisimu kwa ufanisi zaidi.

Uga wa utambuzi wa hisia umebadilika kutoka mbinu za leksika hadi modeli za kisasa za kujifunza kwa kina zenye uwezo wa kunasa tofauti ndogo ndogo za kimuktadha. Kupitishwa kwa kujifunza kwa kina kuliboresha kwa kiasi kikubwa utendaji kwa kuruhusu modeli kujifunza uwakilishi moja kwa moja kutoka kwa data. Usanifu wa awali wa mtandao wa neva, hasa modeli zinazojirudia kama vile mitandao ya Long Short-Term Memory (LSTM), uliimarisha uwezo wa kunasa utegemezi wa kimfuatano katika maandishi. Hata hivyo, modeli hizi zilihitaji data kubwa yenye lebo na rasilimali za kompyuta. Utangulizi wa modeli zenye msingi wa Transformer, kama vile BERT, RoBERTa, na XLM-R, uliendeleza zaidi utambuzi wa hisia kwa kutumia mbinu za kujitazama ili kuiga miundo tata ya lugha, (Devlin et al., 2018). Zikiwa zimefunzwa awali kwenye korasi za kiwango kikubwa, modeli hizi ziliweka viwango vipya katika utambuzi wa hisia, zikizishinda usanifu wa awali. Hivi karibuni zaidi, modeli zilizorekebishwa kwa maelekezo, kama vile GPT-4 na T5, zimeonyesha matumaini katika kuainisha hisia katika maandishi yenye utata au yaliyo tata kimuktadha, (Longpre et al., 2023). Ingawa mbinu za namna nyingi zinazojumuisha data ya maandishi, ya kusikia, na ya kuona zimepata umaarufu, modeli zenye msingi wa maandishi zinaendelea kutumika sana kutokana na ufanisi na ufikiaji wake.

Ingawa utambuzi wa hisia unazingatia kutambua kama hisia ipo katika maandishi fulani, changamoto muhimu sawa ni kuamua ukali wake. Uainishaji wa ukali wa hisia umepata uangalizi unaoongezeka katika NLP, pamoja na maendeleo makubwa katika usanifu wa kujifunza kwa kina na kuhamisha mafunzo. Ujio wa Transformer zilizofunzwa awali za kiwango kikubwa umeendeleza zaidi uainishaji wa ukali wa hisia. Modeli kama vile BERT na vibadala vyake zimerekebishwa kwa seti za data zilizo na lebo za hisia, na kufikia matokeo ya hali ya juu, (Qin et al., 2023). Hivi karibuni zaidi, mifumo kama vile DeepEmotex imeonyesha ufanisi wa modeli zilizorekebishwa zenye msingi wa Transformer kwa uainishaji wa hisia za aina nyingi, ikizishinda kwa kiasi kikubwa modeli za kawaida za kujifunza kwa kina, (Hasan et al., 2022).

Changamoto kubwa katika uainishaji wa hisia ni ukosefu wa uwiano wa aina, ambapo hisia fulani hazijawakilishwa vya kutosha katika seti za data. Ili kushughulikia ukosefu wa uwiano, kazi za hivi karibuni zimechunguza uainishaji wa ngazi mbalimbali na dhima za kubaini kasoro zenye uzani ili kuboresha utendaji wa modeli katika mazingira ya lugha nyingi. Katika kazi shirikishi ya WASSA 2024, Vázquez-Osorio et al. (Vázquez-Osorio et al., 2024) walipendekeza mbinu ya uainishaji wa ngazi mbili za daraja. Hatua ya kwanza iliainisha twiti katika makundi manne mapana, wakati hatua ya pili ilitofautisha zaidi kati ya hisia zisizowakilishwa vya kutosha. Zaidi ya hayo, walitumia FocalLoss na CrossEntropyLoss yenye uzani ili kusisitiza aina za wachache wakati wa mafunzo. Mbinu yao, iliyotekelezwa kwa modeli iliyorekebishwa ya DeBERTa-v3-large, ilisababisha utendaji ulioboreshwa, ikiorodheshwa miongoni mwa mawasilisho 15 bora. Matokeo haya yanaangazia ufanisi wa uainishaji wa ngazi na dhima za kubaini kasoro zinazobadilika katika kushughulikia seti za data za hisia zisizo na uwiano.

Kazi ya hivi karibuni kuhusu utambuzi wa hisia za lugha nyingi (Belay et al., 2025a,b) inaangazia changamoto kama vile ukosefu wa uwiano wa kategoria na lugha zenye rasilimali chache. Kwa hivyo, mbinu yetu inaleta dhima maalum za kubaini kasoro kwa data isiyo na uwiano, jambo ambalo ni muhimu kwa baadhi ya lugha zenye data isiyowakilishwa vya kutosha.

## 3 Muhtasari wa Mfumo

Mfumo wetu unategemea uboreshaji wa modeli za Transformer zilizofunzwa awali kwa ajili ya utambuzi wa hisia za lugha nyingi na utabiri wa ukali. Tulibuni mchakato wa hatua mbili uliolengwa kulingana na mahitaji ya mkondo A na mkondo B. Katika mkondo A, tulizingatia kugundua uwepo wa hisia katika maandishi kupitia uainishaji wa lebo nyingi. Katika Mkondo B, tulipanua mpangilio huu kwa kujumuisha hatua ya ziada ya kutabiri ukali wa kila hisia iliyogunduliwa. Modeli zote zilikuwa mahususi kwa lugha na zilichaguliwa kulingana na utendaji wa kivitendo.

Kwa Mkondo A, tulifanya urekebishaji wa kina wa modeli ya uainishaji jozi yenye lebo nyingi kwa kila lugha ili kubaini kama kila hisia ilikuwepo katika maandishi.

Mkondo B ulipanua mchakato wa Mkondo A, ukijumuisha mbinu ya hatua mbili kutabiri ukali wa hisia. Hatua ya awali, sawa na katika Mkondo A, ilitumia modeli ya uainishaji wa lebo nyingi kutambua hisia. Katika awamu iliyofuata, ikiwa hisia iligunduliwa (lebo 1), modeli tofauti ilikadiria ukali wake kwa kiwango kutoka 1 hadi 3.

Modeli zetu zote ziliegemezwa kwenye modeli za Transformer zilizofunzwa awali, ambazo zilichaguliwa kuwa zinafaa zaidi kwa kila lugha.

## 3.1 Mchakato wa uboreshaji

Uboreshaji ni mchakato wa kurekebisha uzani wa mtandao wa neva ili kuboresha utendaji kwa kazi moja mahususi.

Mbinu yetu ilihusisha hatua mbili mfululizo za uboreshaji:

1. Ugunduzi wa hisia za jozi: Kwanza tulifanya uboreshaji wa modeli ya uainishaji wa lebo nyingi ili kubaini kama kila hisia ilikuwepo katika maandishi fulani. Lahaja ya modeli iliyofanya vizuri zaidi kwa kila lugha ilichaguliwa kulingana na hatua hii.

2. Uainishaji wa ukali wa hisia: Mara tu modeli bora ya uainishaji jozi ilipotambuliwa, tulifanyia marekebisho modeli tofauti, moja kwa kila utabiri wa ukali wa hisia. Modeli hizi ziliainisha viwango vya ukali katika kategoria tatu (1, 2, na 3).

Tulifanya uboreshaji wa vigezo vya juu kwenye modeli zote zilizofanyiwa marekebisho. Kwa Track A, hatua ya kwanza pekee ilikuwa inahitajika. Kwa Mkondo B, hatua zote mbili zilihitajika. Kielelezo 1 kinaonyesha mtiririko wa kazi wa uzalishaji wa utabiri wa modeli kwa mikondo yote miwili.

p04-01.png

Kielelezo 1: Mtiririko wa kazi wa mfumo kwa ajili ya utabiri

## 3.2 Uboreshaji wa Dhima ya Kubaini Kasoro

Tulifanya majaribio na dhima nyingi za kubaini kasoro, zikiwemo Cross Entropy Loss ya kawaida, BCE With Logits Loss, Focal Loss, Label Smoothing Loss, MSE Loss, na dhima maalum ya kubaini kasoro iliyokadiria wastani wa Focal Loss kwa kupunguza jumla, Weighted Cross Entropy Loss na Weighted Smooth Cross Entropy Loss. Mbinu hii imekuwa na ufanisi katika kushughulikia seti za data zisizo na uwiano, kama ilivyopendekezwa katika (Shi et al., 2024)

Ili kuboresha utendaji katika Mkondo A, tulifanya majaribio na dhima mbalimbali za kubaini kasoro na kujaribu utekelezaji wa msimbo uliochanganya hasara tofauti zilizotajwa hapo awali. Matokeo katika Jedwali 4 yalionyesha kuwa BCE With Logits Loss na Cross Entropy Loss zilichaguliwa mara nyingi zaidi katika michanganyiko iliyojaribiwa, na kusababisha utendaji bora kwenye seti za data zisizo na uwiano.

Kwa Mkondo B, kwa kila mchanganyiko wa lugha na hisia, tulifunza modeli kwa kutumia Cross Entropy Loss na dhima maalum ya kubaini kasoro na kuchagua ile iliyotoa utendaji bora zaidi. Kwa sababu hiyo, baadhi ya modeli zilitumia msalaba-entropi, huku nyingine zikinufaika na dhima maalum ya kubaini kasoro. Katika visa fulani ambapo seti ya data ya mafunzo ilikosa usawaziko sana, dhima maalum ya kubaini kasoro kwa ujumla ilileta matokeo bora.

## 4 Mpangilio wa Majaribio

## 4.1 Data

Seti ya data iliyotolewa kwa lugha zote za kazi iliwasilishwa katika korasi tofauti na kugawanywa katika migawanyo mitatu ya kawaida: mafunzo, maendeleo, na majaribio. Seti za mafunzo na maendeleo zilikuwa na lebo za dhahabu, wakati seti ya majaribio haikuwa na lebo. Data ziligawanywa kama ifuatavyo:

Awamu ya maendeleo: 80% ya seti ya mafunzo ilitumika kufundisha modeli, na 20% iliyobaki iliwekwa akiba kwa ajili ya uthibitishaji wakati wa awamu ya maendeleo. Hili lilifanywa kwa hatua zote za suluhisho letu, yaani, uteuzi wa modeli, urekebishaji wa vigezo vya juu, na mchanganyiko wa dhima za kubaini kasoro maalum. Mgawanyo wa data ulifanywa kwa njia ya kitabaka kwa kategoria za hisia. Seti ya maendeleo ilitumika pekee kwa kupima modeli zilizofundishwa na kutathmini utendaji wake, kwa kuzingatia hasa F1-score jumla, ambayo ilikuwa kipimo cha tathmini cha msingi kwa Wimbo A.

Awamu ya majaribio: Baada ya kukamilisha modeli na vigezo vya juu vilivyofanya vizuri zaidi, modeli ilifunzwa upya kwa kutumia seti nzima ya mafunzo na dev (zikiwa zimeunganishwa) ili kufanya utabiri katika seti ya majaribio isiyo na lebo bila hatua dhahiri ya uthibitishaji katika mafunzo.

Kwa Wimbo B, mkakati ule ule wa kugawanya data ulitumika, lakini kazi ilipanuliwa ili kutabiri ukali wa hisia kwa kila kundi la hisia katika lugha zilizotolewa. Katika wimbo huu, kila seti ya data ina maandishi yaliyofafanuliwa kwa moja ya hisia sita (tano kwa Kiingereza), na viwango vya ukali vinavyoanzia 0 (chini/hakuna hisia iliyogunduliwa) hadi 3 (kiwango cha juu cha ukali). Hata hivyo, ukosefu mkubwa wa usawa wa kategoria ulionekana katika seti zote za data. Mifano mingi ilipewa lebo ya ukali wa 0, ikionyesha kutokuwepo kwa hisia. Sehemu ndogo ya visa ilikuwa na ukali wa 1, wakati kiwango cha ukali cha 2 kilikuwa cha nadra zaidi. Visa vilivyowekwa lebo ya ukali wa juu zaidi, 3, vilikuwa nadra sana na karibu havikuwepo katika baadhi ya seti za data. Ukosefu huu wa usawa ulikuwa muundo thabiti katika lugha zote, ukileta changamoto kwa mafunzo na tathmini ya modeli.

## 4.2 Mbinu

## 4.2.1 Uchakataji wa Awali na Urekebishaji wa Vigezo

Mchakato wa uchakataji wa awali na urekebishaji wa vigezo ulihusisha hatua zifuatazo:

1. Uchaguzi wa modeli: Hati ya Python ilitengenezwa ili kutathmini modeli nyingi zilizofunzwa awali zinazopatikana kwenye HuggingFace ambazo ziliunga mkono lugha lengwa. Modeli zilichujwa kwa kuzingatia upatanifu wa lugha, na modeli 5 bora zilizopakuliwa zaidi kwa kila lugha zilichaguliwa kwa ajili ya majaribio ya awali. Kila modeli ilirekebishwa vizuri kwa epoki 1 kwenye seti ya mafunzo ili kutambua modeli yenye utendaji bora kwa kila lugha.

2. Urekebishaji wa vigezo vya juu: Utafutaji wa gridi ulifanyika ili kuboresha vigezo vya juu kwa kutumia modeli yenye utendaji bora iliyotambuliwa katika hatua ya awali, modeli zote zilifunzwa kwa kiboreshaji cha AdamW. Vigezo vya juu na masafa yake husika ya utafutaji yalikuwa kama ilivyoonyeshwa katika Jedwali 1:

p04-02.png

Jedwali 1: Vigezo vya juu vilivyopendekezwa kwa utafutaji wa gridi

3. Mchanganyiko wa Dhima za Kubaini Kasoro Maalum: Ili kuboresha utendaji zaidi, mchakato maalum wa uteuzi wa dhima ya kubaini kasoro ulitumika. Dhima zifuatazo za kubaini kasoro zilitathminiwa katika michanganyiko yote inayowezekana: BCEWithLogitsLoss, MSELoss, CrossEntropyLoss, FocalLoss yenye alpha=0.25, gamma=2.0, LabelSmoothingLoss yenye smoothing=0.1.

4. Mafunzo ya Modeli ya Mwisho: Baada ya kutambua modeli bora, vigezo vya juu, na mchanganyiko wa dhima ya kubaini kasoro, modeli ya mwisho ilifunzwa kwenye seti zilizounganishwa za mafunzo na maendeleo kwa ajili ya kuwasilisha kwenye seti ya majaribio.

## 4.3 Zana na maktaba za nje

Zana na maktaba zifuatazo zilitumika kwa usindikaji wa awali, mafunzo, na tathmini:

HuggingFace transformers: Kwa kufikia na kuboresha modeli za lugha zilizofunzwa awali.

PyTorch: Kutekeleza dhima za kubaini kasoro maalum na mifumo ya mafunzo.

Scikit-learn: Kwa kutathmini utendaji wa modeli kwa kutumia vipimo kama vile alama ya F1 jumla.

Pandas na NumPy: Kwa ushughulikiaji wa data na utayarishaji wa awali.

## 4.4 Mawasilisho ya Awamu ya Majaribio

Kwa awamu ya majaribio katika Mkondo A, majaribio matatu ya kuwasilisha yalifanywa:

1. Uwasilishaji wa kwanza: Utabiri ulizalishwa kwa kutumia modeli zilizofunzwa kwa vigezo vya juu bora na dhima za kubaini kasoro maalum.

2. Uwasilishaji wa pili: Utabiri ulizalishwa kwa kutumia modeli zilizofunzwa kwa vigezo vya juu bora pekee (bila dhima za kubaini kasoro maalum).

3. Uwasilishaji wa tatu: Utabiri wenye utendaji bora kutoka kwa mawasilisho mawili ya kwanza ulichaguliwa kulingana na alama zao za F1 jumla na kuwasilishwa kama matokeo ya mwisho.

## 4.5 Upanuzi wa Wimbo B

Kwa Track B, mbinu ilipanuliwa ili kutabiri ukali kwa kila kategoria ya hisia. Modeli tofauti zilifunzwa kwa kila hisia na lugha, zikifuata mchakato uleule kama wa Mkondo A lakini zimebadilishwa kwa ajili ya kazi ya uainishaji wa ukali wa mpangilio. Hata hivyo, ni muhimu kutaja kwamba, kutokana na ukosefu wa rasilimali na muda, tuliwasilisha mara moja tu katika awamu hii ya mwisho/majaribio kwa wimbo huu.

## 5 Matokeo

Alama ya Macro F1 ilikuwa kipimo rasmi kwa Wimbo A, na Jedwali la 2 linaonyesha tu matokeo ya uwasilishaji wa tatu pamoja na nafasi yake isiyo rasmi. Alama yetu bora ilikuwa 0.8731 katika Kihindi, tukishika nafasi ya 14, wakati kwa Kitigrinya, tulishika nafasi ya 2 kwa utendaji wa 0.5874.

p05-01.png

Jedwali la 2: Matokeo kwa kila lugha katika Wimbo A

Jedwali la 3 linaonyesha matokeo kwa kila lugha katika Wimbo B. Uwiano wa Pearson ulitumika kama kipimo cha tathmini rasmi kwa Wimbo B. Unatathmini kiwango cha uhusiano wa mstari kati ya lebo zilizotabiriwa na zile za dhahabu. Alama yetu ya juu zaidi ilikuwa katika Kirusi ikiwa na thamani ya 0.7793.

Kama tunavyoona, kwa nyimbo zote mbili, alama ya macro F1 na uwiano wa Pearson hutofautiana kwa kiasi kikubwa katika lugha mbalimbali. Kwa kuzingatia kwamba kwa kila lugha, tuliboresha modeli mahususi ya lugha, tunaweza kuona kwamba matokeo yanategemea sana modeli msingi. Kwa Kihindi, Kiingereza, Kirusi, na Kihispania, alama ni za juu zaidi ikilinganishwa na lugha kama Kiamhari, Kiarabu cha Algeria, au Kiukraini.

p05-02.png

Jedwali 3: Matokeo kwa kila lugha katika Wimbo B. Kumbuka: Matokeo ya uwiano wa Pearson yaliyoonyeshwa kwa herufi nzito yalizidi msingi wa waandaaji.

Vipengele vingine vya kuzingatia ambavyo vinaweza kuathiri utendaji wa modeli za uainishaji ni pamoja na ukubwa wa seti ya data na ukosefu wa uwiano wa kategoria (angalia Kiambatisho B kwa maelezo kuhusu usambazaji wa kategoria kwa Mkondo A).

Tofauti na timu za juu zilizoripotiwa katika makala ya Kazi (Muhammad et al., 2025b), kama vile Pai na Chinchunmei, ambao hutegemea vikundi vikubwa vya LLM, ujifunzaji wa kulinganisha, na uhandisi vidokezo, mbinu yetu inazingatia uboreshaji thabiti wa modeli zilizofunzwa awali kwa kutumia uboreshaji wa vigezo vya juu na dhima za kubaini kasoro zilizoundwa mahsusi kwa data isiyo na usawa na yenye rasilimali chache. Bila uongezaji wa nje au urekebishaji wa maelekezo, mbinu yetu ilipata matokeo ya ushindani, ikiorodheshwa katika 10 bora katika lugha nyingi na kuzidi kwa kiasi kikubwa misingi katika lugha 17, ikionyesha nguvu ya mkakati wetu unaozingatia uboreshaji (angalia Jedwali 4). Aidha, mfumo wetu unatanguliza uzalishwaji tena, kwa usanifu uliorahisishwa na mipangilio ya mafunzo iliyoandikwa kikamilifu, na kuufanya uwe wa vitendo na rahisi kuzalishwa tena kwa matokeo ya kuahidi.

## 6 Masuala ya Kimaadili

Kutabiri hisia zinazotambulika na ukali wake ni jambo la kibinafsi na huathiriwa na tofauti za kitamaduni na za mtu binafsi. Upendeleo unaweza kutokea kutoka kwa seti ya data, mchakato wa ufafanuzi, au modeli yenyewe. Kama ilivyobainishwa katika (Muhammad et al., 2025a), seti ya data inalenga hisia zinazotambulika (kile wafafanuzi wengi wanaamini kuwa mzungumzaji anaweza kuwa amehisi na ukali wake) badala ya kubainisha hali halisi ya kihisia ya mzungumzaji. Kwa hivyo, modeli zetu za utabiri hazipaswi kutumiwa kwa maamuzi yenye hatari kubwa, wala matokeo yake yasifasiriwe kama tathmini za uhakika za hisia halisi au ukali wa mzungumzaji. Kwa mazingatio zaidi ya kimaadili na maelezo kuhusu mchakato wa ufafanuzi wa data, tazama (Muhammad et al., 2025a).

## 7 Hitimisho

Katika makala hii, tuliwasilisha mbinu yetu kwa kazi ya utambuzi wa hisia na uainishaji wa ukali katika SemEval-2025. Mbinu yetu ilitumia modeli zilizorekebishwa kwa undani kulingana na modeli za Transformer zilizofunzwa awali. Tulipata matokeo yetu bora kwa kujumuisha baadhi ya dhima za kubaini kasoro maalum kwa lugha na hisia fulani, tukionyesha ufanisi wake katika kushughulikia data isiyo na uwiano. Hata hivyo, utendaji ulitofautiana kwa kiasi kikubwa katika lugha mbalimbali, jambo linalosisitiza umuhimu wa kuchambua zaidi na kuchunguza mbinu na usanifu wa ziada.

## Shukrani

Kazi hii iliungwa mkono kwa sehemu na miradi ya UNAM PAPIIT IG400725, IN104424, IG400325 na Serikali ya Meksiko kupitia SECIHTI Proyect FC-2023-G-64.

## Maelezo

1 https://github.com/PLN-disca-iimas/Semeval2025-task11

2 https://pytorch.org/docs/stable/generated/torch.optim.AdamW.html

3 https://huggingface.co/

4 https://pypi.org/project/torch/

5 https://pypi.org/project/scikit-learn/

6 https://pypi.org/project/pandas/

7 https://pypi.org/project/numpy/

## Marejeo

Tadesse Destaw Belay, Israel Abebe Azime, Abinew Ali Ayele, Grigori Sidorov, Dietrich Klakow, Philip Slusallek, Olga Kolesnikova, and Seid Muhie Yimam. 2025a. Evaluating the capabilities of large language models for multi-label emotion understanding. In Proceedings of the 31st International Conference on Computational Linguistics, pages 3523–3540, Abu Dhabi, UAE. Association for Computational Linguistics.

Tadesse Destaw Belay, Dawit Ketema Gete, Abinew Ali Ayele, Olga Kolesnikova, Grigori Sidorov, and Seid Muhie Yimam. 2025b. Enhancing multi-label emotion analysis and corresponding intensities for ethiopian languages.

Jacob Devlin, Ming-Wei Chang, Kenton Lee, and Kristina Toutanova. 2018. Bert: Pre-training of deep bidirectional transformers for language understanding. arXiv preprint arXiv:1810.04805.

Maryam Hasan, Elke Rundensteiner, and Emmanuel Agu. 2022. Deepemotex: Classifying emotion in text messages using deep transfer learning. Preprint, arXiv:2206.06775.

Shayne Longpre, Le Hou, Albert Webson, et al. 2023. Scaling instruction-finetuned language models. Preprint, arXiv:2303.08774.

Saif Mohammad, Felipe Bravo-Marquez, Mohammad Salameh, and Svetlana Kiritchenko. 2018. SemEval-2018 task 1: Affect in tweets. In Proceedings of the 12th International Workshop on Semantic Evaluation, pages 1–17, New Orleans, Louisiana. Association for Computational Linguistics.

Saif Mohammad and Svetlana Kiritchenko. 2018. Understanding emotions: A dataset of tweets to study interactions between affect categories. In Proceedings of the Eleventh International Conference on Language Resources and Evaluation (LREC 2018), Miyazaki, Japan. European Language Resources Association (ELRA).

Saif M. Mohammad and Felipe Bravo-Marquez. 2017. Wassa-2017 shared task on emotion intensity. Preprint, arXiv:1708.03700.

Shamsuddeen Hassan Muhammad, Nedjma Ousidhoum, Idris Abdulmumin, Jan Philip Wahle, Terry Ruas, Meriem Beloucif, Christine de Kock, Nirmal Surange, Daniela Teodorescu, Ibrahim Said Ahmad, David Ifeoluwa Adelani, Alham Fikri Aji, Felermino D. M. A. Ali, Ilseyar Alimova, Vladimir Araujo, Nikolay Babakov, Naomi Baes, Ana-Maria Bucur, Andiswa Bukula, Guanqun Cao, Rodrigo Tufino Cardenas, Rendi Chevi, Chiamaka Ijeoma Chukwuneke, Alexandra Ciobotaru, Daryna Dementieva, Murja Sani Gadanya, Robert Geislinger, Bela Gipp, Oumaima Hourrane, Oana Ignat, Falalu Ibrahim Lawan, Rooweither Mabuya, Rahmad Mahendra, Vukosi Marivate, Andrew Piper, Alexander Panchenko, Charles Henrique Porto Ferreira, Vitaly Protasov, Samuel Rutunda, Manish Shrivastava, Aura Cristina Udrea, Lilian Diana Awuor Wanzare, Sophie Wu, Florian Valentin Wunderlich, Hanif Muhammad Zhafran, Tianhui Zhang, Yi Zhou, and Saif M. Mohammad. 2025a. Brighter: Bridging the gap in human-annotated textual emotion recognition datasets for 28 languages. arXiv preprint arXiv:2502.11926.

Shamsuddeen Hassan Muhammad, Nedjma Ousidhoum, Idris Abdulmumin, Seid Muhie Yimam, Jan Philip Wahle, Terry Ruas, Meriem Beloucif, Christine De Kock, Tadesse Destaw Belay, Ibrahim Said Ahmad, Nirmal Surange, Daniela Teodorescu, David Ifeoluwa Adelani, Alham Fikri Aji, Felermino Ali, Vladimir Araujo, Abinew Ali Ayele, Oana Ignat, Alexander Panchenko, Yi Zhou, and Saif M. Mohammad. 2025b. SemEval-2025 task 11: Bridging the gap in text-based emotion detection. In Proceedings of the 19th International Workshop on Semantic Evaluation (SemEval-2025), Vienna, Austria. Association for Computational Linguistics.

Xiangyu Qin, Zhiyu Wu, Jinshi Cui, Tingting Zhang, Yanran Li, Jian Luan, Bin Wang, and Li Wang. 2023. Bert-erc: Fine-tuning bert is enough for emotion recognition in conversation. Preprint, arXiv:2301.06745.

Ning Shi, Senyu Li, Guoqing Luo, Amirreza Mirzaei, Ali Rafiei, Jai Riley, Hadi Sheikhi, Mahvash Siavashpour, Mohammad Tavakoli, Bradley Hauer, and Grzegorz Kondrak. 2024. UAlberta at SemEval-2024 task 1: A potpourri of methods for quantifying multilingual semantic textual relatedness and similarity. In Proceedings of the 18th International Workshop on Semantic Evaluation (SemEval-2024), pages 1798–1805, Mexico City, Mexico. Association for Computational Linguistics.

Jesús Vázquez-Osorio, Gerardo Sierra, Helena Gómez-Adorno, and Gemma Bel-Enguix. 2024. PCICUNAM at WASSA 2024: Cross-lingual emotion detection task with hierarchical classification and weighted loss functions. In Proceedings of the 14th Workshop on Computational Approaches to Subjectivity, Sentiment, & Social Media Analysis, pages 490–494, Bangkok, Thailand. Association for Computational Linguistics.

## A Kiambatisho 1: Mpangilio wa Majaribio Mafunzo ya Mwisho

Jedwali la 4 linafupisha usanidi na matokeo ya mafunzo ya mwisho ya modeli katika Wimbo A, yakishughulikia lugha zote 28. Kwa kila lugha, tunaripoti usanidi bora wa usanifu wa modeli, kiwango cha kujifunza, uozo wa uzani, uwezekano wa kuacha, na mchanganyiko wa dhima za kubaini kasoro maalum, ambazo zilitumika wakati wa mafunzo ya modeli ya mwisho iliyotumika katika awamu ya mashindano. Ikiwa hakuna dhima ya kubaini kasoro inayopatikana katika safu ya lugha, hii inaonyesha kuwa usanidi bora uliopatikana unaacha matumizi ya dhima zozote za kubaini kasoro maalum. Dhima za kubaini kasoro maalum zimesimbwa kama ifuatavyo: BCEWithLogitsLoss (1), CrossEntropyLoss (2), FocalLoss (3), na LabelSmoothingLoss (4). Jedwali pia linajumuisha nafasi isiyo rasmi iliyofikiwa na uwasilishaji wetu wa mwisho, huku matokeo yanayozidi msingi wa waandaaji yakiangaziwa kwa herufi nzito. Uwasilishaji uliotiwa alama ya nyota (*) unawakilisha usanidi wenye utendaji bora zaidi unaochanganya vigezo vya juu na dhima za kubaini kasoro maalum, huku nyota mbili (**) zikionyesha uwasilishaji unaotumia vigezo vya juu bora pekee (bila dhima za kubaini kasoro maalum). Kwa baadhi ya lugha (zilizowekwa alama ya ***), modeli ilifunzwa kwa njia tofauti kutokana na muundo wa kipekee wa modeli iliyofunzwa awali iliyotumika. Jedwali hili linaangazia ufanisi wa mbinu yetu ya kimfumo, hasa katika lugha zenye rasilimali chache, ambapo mbinu yetu ilipata viwango vya ushindani, kama vile Tigrinya, Igbo, Nigerian Pidgin, na Yoruba.

p08-01.png

Jedwali 4: Mpangilio hadi mafunzo ya mwisho kwa Track A. Mchanganyiko bora wa dhima za kubaini kasoro maalum zilizotumika kwa awamu ya mashindano katika kila lugha umewekwa kama: BCEWithLogitsLoss=1, CrossEntropyLoss=2, FocalLoss=3, LabelSmoothingLoss=4.

*Uwasilishaji wa mwisho wenye vigezo vya juu bora na mchanganyiko wa dhima za kubaini kasoro maalum.

**Uwasilishaji wa mwisho wenye vigezo vya juu bora pekee (bila mchanganyiko wa dhima za kubaini kasoro maalum).

***Modeli ilifunzwa kwa njia tofauti kutokana na muundo wa modeli iliyofunzwa awali iliyotumika.

Kumbuka: Matokeo ya viwango yasiyo rasmi yaliyoonyeshwa kwa herufi nzito yalizidi msingi wa waandaaji.

## B Kiambatisho 2: Ramani ya joto ya usambazaji wa hisia kwa lugha

Kielelezo cha 2 kinaonyesha ramani ya joto ya usambazaji wa hisia katika lugha zote. Inaweza kuonekana kuwa Kiingereza (ENG) kina ukosefu wa usawa unaoonekana katika usambazaji wake wa kihisia, huku Hofu ikichukua sehemu kubwa kwa 58.2% na Huzuni ikifuata kwa 31.7%. Vivyo hivyo, Kichina (CHN) na Kireno cha Brazili (PTBR) vinajitokeza kwa viwango vyao vya juu isivyo kawaida vya Hasira, vikiwa asilimia 44.6 na 32.3, mtawalia. Kisa cha kuvutia zaidi ni Kisunda (SUN), ambapo Furaha inatawala, ikichukua asilimia 72.7% muhimu ya maandiko. Kwa upande mwingine, baadhi ya lugha zinaonyesha ukosefu wa wazi wa hisia fulani. Kwa mfano, Kiafrikana (AFR) na Kiukraini (UKR) zina viwango vya chini vya kushangaza vya Hasira, kwa asilimia 3.6 tu na 4.0, kwa kila moja. Wakati huohuo, Kioromo (ORM) na Kiyoruba (YOR) vinapungukiwa katika kuwakilisha Huzuni (asilimia 8.7) na Furaha (asilimia 9.1), mtawalia.

p09-01.png

Kielelezo cha 2: Ramani ya joto ya usambazaji wa hisia kwa lugha katika seti ya data ya mafunzo ya Wimbo A. Rangi zenye joto zaidi zinaonyesha kiwango cha juu cha kuenea.

Kumbuka: Kiingereza kinakosa hisia ya karaha, na Kiafrikana kinakosa hisia ya mshangao, hivyo seli zinazolingana za ramani ya joto zinaonyesha 0.0%.
