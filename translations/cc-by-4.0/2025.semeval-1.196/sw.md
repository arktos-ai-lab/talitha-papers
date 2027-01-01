> Machine translation (sw) of "Tewodros at SemEval-2025 Task 11: Multilingual Emotion Intensity Detection using Small Language Models" by Mikiyas Eyasu, Wendmnew Sitot Abebaw, Nida Hafeez, Fatima Uroosa, Tewodros Achamaleh Bizuneh, Grigori Sidorov, Alexander Gelbukh, https://aclanthology.org/2025.semeval-1.196/, licensed Creative Commons Attribution 4.0 International (https://creativecommons.org/licenses/by/4.0/). Translation by Ernst van Gassen (Arktos AI Lab), made with open models (fix-deepseek-v4-pro, glossary, qwen3.6-27b, rescue-deepseek-v4-pro-bank); checked against the original by automated review, and sentences with errors were replaced by another open-model translation; not reviewed by a human; changes were made.

## Tewodros katika SemEval-2025 Task 11: Utambuzi wa Ukali wa Hisia za Lugha Nyingi kwa kutumia Modeli Ndogo za Lugha

Mikiyas Eyasu, Wendmnew Sitot Abebaw, Nida Hafeez, Fatima Uroosa, Tewodros Achamaleh Bizuneh, Grigori Sidorov, Alexander Gelbukh

**Taasisi**  
Mikiyas Mebiratu2,*, Wendmnew Sitot Abebaw2,*, Nida Hafeez1, Fatima Uroosa1  
Tewodros Achamaleh1, Grigori Sidorov1, Alexander Gelbukh1,  
1Instituto Politécnico Nacional, Centro de Investigación en Computación, Mexico City, Mexico  
2Wolkite University, Department of Information Technology, Wolkite, Ethiopia  
2Woldia University, Woldia, Ethiopia  
*Equal contribution. Corr. email: 

## Muhtasari

Hisia zina jukumu la msingi katika mchakato wa kufanya maamuzi, zikitengeneza vitendo vya binadamu katika taaluma mbalimbali. Matumizi makubwa ya mbinu za utambuzi wa ukali wa hisia yamezalisha maslahi makubwa ya utafiti katika miaka michache iliyopita. Utambuzi bora wa ukali wa hisia zenye lebo nyingi bado hauridhishi hata kwa lugha zenye rasilimali nyingi, kukiwa na pengo kubwa la utendaji kati ya lugha zenye rasilimali nyingi na zile zenye rasilimali chache. Timu ya Tewodros ilishiriki katika SemEval-2025 Task 11, Track B, ikilenga kutambua ukali wa hisia unaotegemea maandishi. Kazi yetu ilihusisha utambuzi wa ukali wa hisia zenye lebo nyingi katika lugha tatu: Kiamhariki, Kiingereza, na Kihispania, kwa kutumia modeli za (afro-xlmr-large-76L), (DeBERTa-v3-base), na (BERT-base-Spanish-wwm-uncased). Modeli zilifikia wastani wa alama ya F1 ya 0.6503 kwa Kiamhariki, 0.5943 kwa Kiingereza, na alama ya usahihi ya 0.6228 kwa Kihispania. Matokeo haya yanaonyesha ufanisi wa modeli zetu katika kunasa ukali wa hisia katika lugha nyingi.

## 1 Utangulizi

Enzi ya kisasa ya kidijitali inawaruhusu watumiaji kueleza kwa uhuru hisia zao, mitazamo yao, na maoni yao kupitia tovuti, blogu ndogo, na majukwaa ya mitandao ya kijamii (Wiebe et al., 2005; Mohammad and Kiritchenko, 2018; Mohammad et al., 2018a; Acheampong et al., 2020; Andalibi and Buss, 2020; Rodríguez-Ibánez et al., 2023). Hili limeongeza hamu ya kuchimba hisia na mihemko ya watumiaji kuhusu matukio kwa madhumuni mbalimbali, ikiwa ni pamoja na ufuatiliaji wa mitandao ya kijamii, uchambuzi wa bidhaa, matangazo ya kisiasa, uchambuzi wa maoni ya wateja, na utafiti wa masoko (Nandwani and Verma, 2021; Naidoo et al., 2022; Shehu, 2023; Kusal et al., 2023a; Achamaleh et al., 2025). Lugha si chombo tu cha mawasiliano bali pia ni njia ya kueleza mihemko, hisia, na ukubwa wake (Richards, 2022).

Kazi ya uainishaji wa mihemko ndani ya NLP inasimama kama changamoto tata inayohusisha kuweka lebo za kihisia kwenye maandishi ili kufichua hali sahihi ya kiakili ya waandishi/watumiaji (Alswaidan and Menai, 2020; Tao and Fang, 2020; Mohammad, 2022; Saffar et al., 2023). Changamoto ya utambuzi wa mihemko inazidi uchambuzi wa hisia (Birjali et al., 2021) kwa sababu mihemko inaenea katika wigo mpana na maandishi moja yanaweza kuwa na hisia nyingi, huku tofauti za kitamaduni na kiisimu zikiathiri tafsiri na uhamishikaji (Yu, 2022; Kusal et al., 2023b; Wang et al., 2024b).

Uainishaji wa Mihemko wa Lebo Nyingi (MLEC) (Ameer et al., 2020; Deng and Ren, 2020; Liu et al., 2023) unahusisha kuchambua vielezi kamili vya kihisia ndani ya maudhui yaliyoandikwa, na hivyo kuonyesha thamani yake kama kazi tata lakini ya msingi ya Uchakataji wa Lugha Asilia (NLP) kwa sababu maandishi moja yanaweza kuwasilisha mihemko mbalimbali kwa wakati mmoja. Uainishaji wa lebo nyingi unatofautiana na wa lebo moja kwa kuwezesha vielelezo kuwa na viwango tofauti vya mchanganyiko wa mihemko kutoka kwa seti kamili ya mihemko (Belay et al., 2024). Algorithms tofauti za ujifunzaji wa mashine (ML) (Azari et al., 2020; Alslaity and Orji, 2024) kama vile Naive Bayes (NB), k-nearest neighbors, na Support Vector Machines (SVM) zimetumika kutatua matatizo ya uainishaji wa mihemko, mara nyingi zikijumuisha vipengele vya kiisimu na kimuktadha kwa utendaji bora.

Mbinu ya utambuzi wa hisia katika mifumo yenye chembechembe chache hutambua hisia pekee na hupuuza kiwango chake cha ukali. Mbinu za jadi za uainishaji wa hisia zinaweza kubainisha kama sentensi inaeleza furaha au huzuni lakini hazipimi jinsi hisia hiyo ilivyo kali (Setiawan and Chowanda, 2023). Utambuzi wa ukali wa hisia wenye chembechembe nyingi unalenga kunasa tofauti hizi, jambo ambalo ni muhimu kwa kutofautisha sentensi zenye hisia sawa lakini ukali tofauti. Kutambua ukali wa hisia kunahitaji kutambua maneno ya ukali na vipengele vingine vya kiisimu vinavyoathiri kiwango cha hisia kinachoelezwa katika maandishi (Mashal and Asnani, 2017; Chutia and Baruah, 2024).

Licha ya utafiti unaokua katika kikoa hiki, tafiti nyingi hulenga lugha zenye data nyingi kutokana na kutopatikana kwa seti za data kwa lugha zenye data chache (Magueresse et al., 2020; Abiola et al., 2025b,a). Pengo hili limesababisha maendeleo finyu katika utambuzi wa ukali wa hisia kwa lugha zinazozungumzwa katika maeneo yenye utofauti wa kiisimu kama vile Afrika na Asia, ambazo kwa pamoja zinachangia zaidi ya lugha 4,000 (Irwin, 2020; Welmers, 2024).

Waandaaji wa warsha walizindua SemEval-2025 Task 11: Bridging the Gap in Text-Based Emotion Detection (Track B) kama jibu la kushughulikia pengo la sasa la utafiti. Kazi hiyo hutumika kama jukwaa la utafiti linalowaruhusu wanasayansi na watafiti kujenga na kutathmini mbinu za utambuzi wa ukali wa hisia zenye lebo nyingi huku wakilenga pengo kati ya lugha zenye rasilimali tofauti za kiisimu.

## 2 Mapitio ya Maandiko

Mchakato wa uainishaji wa hisia (EC) unachambua viashiria vya maneno na visivyo vya maneno, vikiwemo maandishi na sura za uso, pamoja na lugha ya mwili na usemi, ili kubaini hali ya kihisia ya mhusika (Dadebayev et al., 2022; A.V. et al., 2024). Lengo kuu la EC linahusisha kugundua hisia kupitia uainishaji katika vielezi vya maandishi, vikiwemo hasira, karaha, na hofu, pamoja na hisia za furaha, huzuni, na mshangao. Wanasaikolojia wanabishana kuhusu hisia muhimu, lakini mifumo tofauti ya kisaikolojia inapendekeza kati ya hisia sita na ishirini kama msingi (Plutchik, 1980; Frijda, 1988; Parrot, 2001; Russell, 2003).

Modeli kadhaa za vipimo za hisia zimetengenezwa, lakini ni idadi ndogo tu inayoendelea kama mifumo mikuu. Modeli ya Circumplex (Russell, 2005) inaangazia vikundi nane vya hisia vilivyoanzishwa kupitia maneno 28 ya hisia, na modeli ya Uamilishaji Chanya na Hasi (PANA) inaonyesha hisia inayoanzia uamilishaji wa juu chanya hadi chanya chini (Watson and Tellegen, 1985). Watafiti wengi katika utafiti unaozingatia hisia wanaendelea kutumia modeli ya Ekman (Ekman, 1992) kugawanya hisia katika kategoria sita za msingi zinazojumuisha shangwe, mshangao, furaha, hasira, huzuni, karaha, na pia hofu (Hoemann et al., 2020).

Jumuiya ya utafiti imeunda suluhu za uchimbaji wa maandishi kuchambua hisia kwenye mitandao ya kijamii (Goldenberg and Willer, 2023), hasa Twitter, kupitia mikakati ya ujifunzaji wa mashine ya Naïve Bayes (Wikarsa and Thahir, 2015; Mohammad and Bravo-Marquez, 2017). Uwekaji tagi wa hisia katika habari za mtandaoni kupitia mifumo ya vyanzo vingi unashughulikiwa na watafiti wanaoanzisha modeli ya urejeleaji wa logistiki wa tabaka mbili katika mbinu yao (Yu et al., 2015; Bostan and Klinger, 2019). Utafiti katika uainishaji wa mihemko ulipitia maendeleo kadhaa kwa kuunganisha n-gramu za neno na herufi (Mohammad, 2012) na misamiati ya hisia na mihemko (Mohammad et al., 2015) pamoja na modeli za mtandao wa neva (Felbo et al., 2017; Köper et al., 2017).

Kumekuwa na msisitizo ulioongezeka katika utafiti wa NLP (Graterol et al., 2021) unaojumuisha Modeli Kubwa za Lugha (LLMs) kwa utambuzi wa hisia, hasa ndani ya lugha zenye data nyingi na zenye uhaba wa data (Belay et al., 2024; Muhammad et al., 2025c; Tonja et al., 2024). EmoBench inawakilisha mbinu mpya ya tathmini inayojaribu LLMs kwa kugundua asili za hisia katika lugha za Kiingereza na Kichina, kama ilivyoelezwa na (Sabour et al., 2024). (Liu et al., 2024) walipendekeza EmoLLMs, wakiboresha LLMs za programu huria kwa uchambuzi wa hisia na utabiri wa hisia. Watafiti (Cageggi et al., 2023) walitumia uboreshaji wa modeli ya MT5 kabla ya kufanya tathmini za FLAN na ChatGPT kupitia udokezaji kwa mifano kwa uainishaji wa hisia za lebo nyingi.

Seti za data za uainishaji wa hisia zinazotumiwa zaidi zipo, zikiwemo: (Wang et al., 2024a) SemEval-2024 Task 3, (Muhammad et al., 2025c) SemEval Task 11, (Muhammad et al., 2025b,a) BRIGHTER, (Bianchi et al., 2022) Multilingual Emotion Prediction (XLM-EMO), (Ameer et al., 2023) WASSA 2023 Shared Task 2, (Ciobotaru et al., 2022) Romanian Emotion Dataset (REDv2), (Demszky et al., 2020) GoEmotions, na Balanced Multi-Label Emotional Tweets (BMET) (Huang et al., 2021).

Ugunduzi wa ukali wa hisia katika maandishi (Zad et al., 2021) umekuwa uwezo wa msingi wa mchakato wa uainishaji wa hisia za lebo nyingi (MLEC) ili kutambua viwango vya hisia (Ameer et al., 2020). SemEval-2018 Task 1 (Mohammad et al., 2018b) pamoja na Multimodal Multi-label Emotion, Intensity, and Sentiment Dialogue Dataset (MEISD) (Firdaus et al., 2020) na EmoInHindi (Singh et al., 2022) zinaonyesha mifano ya uainishaji wa hisia.

Ukuzaji wa uchanganuzi wa hisia kupitia mbinu za kujifunza kwa kina unaashiria upendeleo unaoongezeka kwa mbinu za kisasa za utambuzi wa hisia. Kutofautisha sentensi kutoka kundi moja la hisia kunahitaji kuchunguza nguvu zao za kihisia kwa sababu ukali una jukumu muhimu katika visa hivi (Htait et al., 2016; Refaee and Rieser, 2016; Lenc et al., 2016). Ukali wa maneno binafsi unasimama kama mbinu ya kupima ukali wa kiwango cha sentensi kwa kuwa maneno yanayoshiriki maana zinazohusiana yanasukuma nguvu ya kihisia ama juu ama chini (Alejo et al., 2020).

Ugunduzi wa ukali wa kihisia katika nyaraka za maandishi unabaki kuwa somo ambalo watafiti wamelisoma kwa kiasi kidogo kuliko ukali wa hisia (Alm et al., 2005; Aman and Szpakowicz, 2007; Bollen et al., 2009; Neviarouskaya et al., 2009; Brooks et al., 2013). Pengo hili katika utafiti limeshughulikiwa kupitia tafiti kadhaa mashuhuri. Mbinu ya nusu-simamiwa inafafanua kiwango cha ukali wa kivumishi kupitia uchanganuzi wa kimuktadha wa maneno yenye ukali wa juu (Sharma et al., 2015). Sayansi zimesoma mbinu za kiotomatiki za kuweka lebo za ukali wa kihisia katika sentensi kwa kutumia WordNet Affect pamoja na utatuzi wa utata wa maana ya neno (de Albornoz et al., 2010). Mbinu hizi za utafiti zinalenga kuanzisha mbinu za kiasi zinazotambua viwango vya ukali wa kihisia katika maudhui fulani ya maandishi.

Jaribio kuu la kwanza la kuanzisha ufafanuzi wa ukubwa wa hisia lilitokea wakati (Strapparava na Mihalcea, 2007) waliposhiriki katika mashindano ya kazi ya pamoja ya SemEval-2007. Utafiti ulitumia kipimo endelevu cha 0 hadi 100 ambacho kupitia hicho wafafanuzi walikadiria hisia zilizopo katika vichwa vya habari vya magazeti. Uendelezaji wa kukadiria ukubwa wa hisia katika kiwango cha punjepunje bado unakumbana na matatizo mahususi ya ukusanyaji. Mchakato huo unakabiliwa na matatizo makubwa kwa sababu wafafanuzi tofauti huwa na tabia ya kukadiria kipande kilekile cha maandishi kwa alama zinazotofautiana kwa kiasi kikubwa (mtu mmoja alikadiria 79 huku mwingine akitoa 62 tu).

Watafiti wamepiga hatua muhimu katika uainishaji wa hisia, lakini kazi zao hulenga zaidi lugha zenye rasilimali nyingi (Strapparava na Mihalcea, 2007; Seyeditabari et al., 2018; Chatterjee et al., 2019; Kumar et al., 2022), ilhali uchunguzi wa utambuzi wa hisia ndani ya lugha za Ethiopia pamoja na lugha nyingine zenye rasilimali chache bado ni haba (Muhammad et al., 2025b). Seti za data za kigezo hujitokeza hasa kwa Kiingereza pamoja na lugha maarufu, jambo ambalo linazuia ujumlishaji sahihi wa matokeo ya utafiti katika mazingira mbalimbali ya lugha (Yimam et al., 2020; Tela et al., 2020; Muhammad et al., 2023). Seti za data za hisia za sasa hutokana na korasi za maandishi za chanzo kimoja, jambo ambalo linaathiri uwakilishi wake, ilhali LLM za kisasa zaidi kwa uainishaji wa hisia wenye lebo nyingi na wa lugha nyingi zinasalia kuwa nyanja ambazo hazijachunguzwa vya kutosha (Yimam et al., 2021). Timu yetu inapanua utafiti huu kwenye Njia B ya SemEval 2025 Task 11 ili kushughulikia mapengo yaliyopo katika utambuzi wa ukubwa wa hisia. Kazi ya tathmini inahitaji ufafanuzi wa hisia pamoja na viwango vya ukali vinavyotambulika, ambavyo vinaanzia 0 kwa hakuna hisia hadi 3 kwa ukali wa juu kulingana na huzuni, hofu, na kadhalika. Ili kutambua ukali wa hisia katika lugha zenye rasilimali nyingi na chache, kazi hii inachunguza mbinu na seti za data na inaonyesha matokeo. Kujenga juu ya fasihi iliyopo, ni nia yetu kuchangia kwa njia zinazozingatia utamaduni ili kuboresha ufanisi wa kazi hii.

## 3 Mbinu

Mbinu ya utafiti ilijumuisha usindikaji wa awali wa data, uchimbaji wa sifa, na taratibu za uainishaji wa maandishi kwenye data ya maandishi iliyokusanywa kutoka vyanzo mbalimbali katika lugha za Kiingereza, Kihispania, na Kiamhara. Data iligawanywa katika seti tatu tofauti: mafunzo, maendeleo, na majaribio. Kila sampuli ilitambulishwa kwa mojawapo ya hali sita za kihisia: mshangao, hasira, furaha, hofu, karaha, furaha, na huzuni. Tulipakia data kupitia Pandas ili kuchunguza muundo wake huku tukithibitisha kwamba sifa muhimu zipo. Tuliamua masafa ya hisia kupitia vitendaji vya value_count.

Mchakato wa uhandisi wa sifa ulihusisha mbinu ya utokenishaji ya bigramu ya CountVectorizer pamoja na uteuzi wa bigramu 90 bora kwa kila lugha kwa ajili ya kuboresha uwakilishi wa ingizo. Ubunifu wa modeli ulijumuisha vifungu vilivyoiruhusu kugundua mifumo muhimu ya kiisimu bila kujali lugha ya maandishi.

Usanifu wa modeli ulijumuisha Afro-XLMR-Large-76L kwa Kiamhara, DeBERTa-v3-Base kwa Kiingereza, na BERT-Base-Spanish-WWM-Uncased kwa Kihispania. Mbinu tofauti za utokenishaji zilizotumika kwenye data ya kimaandishi kupitia vitokenishaji maalumu vya modeli zilizalisha seti za data za Hugging Face kwa madhumuni ya mafunzo. Kasi ya mafunzo iliongezwa kwa kutumia fp16=True wakati wa shughuli za usahihi mchanganyiko. Mchakato wa mafunzo ulitumia sampuli 16 kwa kila kundi na kuweka kiwango cha kujifunza kuwa 2e-5. Darasa la Trainer na moduli ya CrossEntropyLoss viliwezesha hesabu ya uzani wa ngeli kwa ajili ya kusawazisha usambazaji wa ngeli katika mchakato wa mafunzo. Mchakato wa mafunzo ulidumu kwa epoki 20 kupitia kusimamisha mapema ili kuepuka ufaafu kupita kiasi. Vipimo vingi vya utendaji, vikiwemo usahihi, alama ya F1 jumla, na alama ya F1 kwa kila lebo, vilitumika kutathmini utendaji wa modeli wakati wa tathmini.

p04-01.png

Kielelezo 1: Alama za Ulinganishi wa F1 za Lugha za Kiingereza, Kihispania na Kiamhari kutoka Seti ya Dev

## 4 Uchanganuzi wa Seti ya Data

Seti ya data ya SemEval 2025 Task 11, Track B (Utambuzi wa Kiwango cha Hisia), inatoka katika makala (Belay et al., 2024). Seti ya data inatoa alama za kiwango zilizowekewa lebo kwa shangwe, huzuni, woga, hasira, mshangao, na karaha. Uchanganuzi wetu unazingatia kuchunguza lugha tatu: Kiingereza, Kihispania, na Kiamhari, ambazo zinawakilisha mchanganyiko wa miktadha ya kiisimu yenye rasilimali nyingi na rasilimali chache. Seti ya data imekusanywa kutoka vyanzo mbalimbali, vikiwemo milango ya habari X (zamani Twitter), YouTube, na Facebook, ikinasa mchanganyiko wa vielezi rasmi na visivyo rasmi vya hisia. Data ya mitandao ya kijamii inaleta changamoto za kipekee, kama vile matumizi ya vifupisho, maneno yasiyo rasmi, na tofauti kubwa katika kiwango cha hisia, wakati makala ya habari kwa kawaida yanawasilisha toni za hisia zilizopangwa na zisizoegemea upande wowote. Jedwali 1 linaonyesha usambazaji wa hisia katika seti za data (Mafunzo na Maendeleo) kwa Kihispania, Kiingereza, na Kiamhariki, likionyesha ukubwa tofauti wa takwimu zote 6 za hisia. Kupitia uchambuzi huu, tunalenga kushughulikia pengo katika utambuzi wa ukubwa wa hisia kwa lugha zenye data nyingi na zenye data chache, kuhakikisha kuwa modeli zinachakata kwa ufanisi miundo mbalimbali ya kisarufi na nuances za kitamaduni katika usemi wa hisia.

## 5 Mpangilio wa Majaribio

Mpangilio wa Majaribio Jaribio letu lilitumia mgawanyo wa mafunzo-uthibitishaji kwenye seti ya data ili kuhakikisha usambazaji sawa wa lebo za ukubwa wa hisia kwa hisia sita zinazotambulika: furaha, huzuni, hofu, hasira, mshangao, na karaha. Mbinu za uchakataji wa awali mahususi kwa lugha zilitumika kushughulikia tofauti mahususi za jukwaa na modeli zilifunzwa katika mazingira ya kompyuta yenye utendaji wa juu kwa mafunzo bora. Kwa mafunzo ya modeli, tuliboresha Afro-XLMR-Large-76L, DeBERTa-v3-Base, na BERT-Base-Spanish-WWM-Uncased, tukitumia uwezo wao katika utambuzi wa hisia za lugha nyingi na mahususi kwa lugha. Kila modeli ilianzishwa kwa uzani uliofunzwa awali na kuboreshwa kwenye seti ya data ili kunasa mifumo tata ya hisia katika makundi sita ya hisia. Ili kutathmini utendaji wa modeli, tulitengeneza mfumo kamili wa tathmini, tukitumia usahihi, alama ya F1, na uhusiano wa Pearson kama vipimo muhimu vya kutathmini ufanisi wa ugunduzi wa ukali wa hisia. Ujumlishaji ulijaribiwa kwenye data ya majaribio isiyoonekana kutoka kwa majukwaa na miktadha tofauti. Zaidi ya hayo, tuliunganisha pia upachikaji usiotegemea lugha ili kuimarisha uthabiti katika lugha nyingi. Vigezo vya juu vya modeli viliboreshwa kupitia urekebishaji wa kimajaribio ili kusawazisha ushabaha na ufanisi wa kikokotozi katika kutambua furaha, huzuni, hofu, hasira, mshangao, na karaha katika miktadha mbalimbali ya kimaandishi.

p04-02.png

Kielelezo 2: Ulinganisho wa Alama za Ushabaha na Kumbuko Tambuzi za Lugha za Kiamhari, Kiingereza na Kihispania kutoka Seti ya Maendeleo

## 6 Matokeo

Tathmini yetu inalenga kupima ufanisi wa modeli katika kutambua ukali wa hisia katika lugha tatu: Kiingereza, Kihispania, na Kiamhari. Tulitumia uwiano wa Pearson (r) kama kipimo muhimu kutathmini ulinganifu kati ya alama za ukali wa hisia zilizotabiriwa na ufafanuzi wa kiwango cha dhahabu. Jedwali la 2 linafupisha utendaji wa modeli katika hisia sita: furaha, mshangao, hofu, hasira, karaha, na huzuni kwa kuzingatia seti ya majaribio ambayo waandaaji wa warsha walitoa. Kwa ujumla, modeli ilifikia utendaji wake wa juu zaidi katika Kiamhari, ikifuatiwa na Kihispania na Kiingereza, ikidokeza uwezo wake wa kunasa tofauti za ukali wa hisia hata katika lugha yenye rasilimali chache. Matokeo haya yanaangazia uwezo wa modeli wa kujumlisha katika lugha tofauti, licha ya tofauti katika rasilimali za kiisimu na upatikanaji wa data. Kielelezo cha 1 na 2 kinaangazia alama za F1, ushabaha, na kumbuko tambuzi kwa lugha zote tatu, huku Jedwali la 3 likiwasilisha alama ya F1 kwa kila lugha.

p05-01.png

Jedwali la 1: Usambazaji wa hisia katika seti za data (Mafunzo na Maendeleo) kwa Kihispania, Kiingereza, na Kiamhara.

p05-02.png

Jedwali la 2: Alama za Hisia katika Lugha mbalimbali

p05-03.png

Jedwali la 3: Matokeo yaliyopatikana kutoka kwenye seti ya majaribio kwa ukali wa hisia.

## 7 Mjadala

Alama za F1 za AfroXLMR-Base zilifikia viwango vya juu zaidi katika lugha zote, hasa Kiamhara na Kihispania, jambo linalothibitisha uwezo wake imara wa lugha nyingi. DeBERTa ilifaulu ndani ya seti za data za Kiingereza lakini ilikumbana na matatizo kufanya kazi na lugha zenye rasilimali chache zinazopatikana. Modeli ya Kihispania inayotegemea BERT ilifanya kazi kwa ufanisi kwa kazi za Kihispania lakini ilionyesha uwezo dhaifu wa tafsiri kati ya lugha. Utendaji wa modeli ulidorora hasa kwa sababu ya ukosefu wa usawa wa madarasa wakati wa kutambua hisia adimu, ikiwemo karaha na mshangao. Modeli za Transformer zilionyesha utendaji bora kuliko mbinu za jadi za kujifunza kwa kina, kwani AfroXLMR ilipata matokeo bora zaidi katika vipimo vya ushabaha na kumbuko tambuzi. Ajenda ya utafiti inapaswa kujumuisha mafunzo ya awali yanayotegemea hisia na mbinu za kushughulikia madarasa yasiyo na uwiano. Jedwali la 3 linafupisha matokeo ya modeli.

## 7.1 Uchambuzi wa Makosa

Makosa mengi ya uainishaji yalitokea katika Kiamhariki, ikionyesha ugumu wa lugha zenye rasilimali chache na masuala ya ukosefu wa uwiano wa madarasa. Alama bora ya F1 ya AfroXLMR haikuweza kuizuia kukosea hisia zenye viwango vya ukali vinavyofanana, hasa kati ya huzuni na woga. DeBERTa ilifanya makosa ya mara kwa mara katika Kiingereza kwa kuweka lebo za hisia kali kama za wastani kwa kuwa ziliandikwa kwa viashiria vidogo. Utabiri wa Kihispania ulionyesha tafsiri potofu kati ya kategoria za furaha na mshangao kutokana na mifumo iliyokuwa sawa katika lugha hiyo. Usahihi wa utambuzi unahitaji uboreshaji bora wa modeli pamoja na vipengele vya ziada vya hisia na seti za data za mafunzo zilizosawazishwa ili kufikia matokeo bora katika utambuzi wa maandishi ya hisia ya lugha nyingi.

## 8 Hitimisho

Kazi hii ya utafiti ilitumia modeli za Transformer ambazo zilifanyiwa marekebisho mahususi kwa Kiamhariki, Kiingereza, na Kihispania ili kuelewa ukubwa wa hisia katika lugha hizo tatu. Mchakato wa utafiti ulijumuisha uchakataji wa awali wa maandishi pamoja na uhandisi wa sifa kabla ya kufunza modeli za Afro-XLMR-Large-76L, DeBERTa-v3-Base, na BERT-Base-Spanish-WWM-Uncased. Modeli zilizojaribiwa zilionyesha utendaji bora wa kutambua tofauti za ukubwa wa hisia katika Kiamhariki kwa alama ya F1 ya 0.6503, ikifuatiwa na Kihispania kwa alama ya F1 ya 0.6228, na Kiingereza kwa alama ya F1 ya 0.5943. Ingawa modeli zetu zinafanya vizuri katika lugha nyingi, utambuzi wa hisia zisizowakilishwa vya kutosha na lugha zenye rasilimali chache bado ni changamoto. Kazi ya baadaye inapaswa kulenga kuchunguza mbinu za ujalizaji data na kuunda mifumo ya urekebishaji ili kufikia matokeo bora kwa mbinu za muunganisho wa lugha nyingi. Maendeleo haya yataimarisha zaidi utambuzi wa ukubwa wa hisia, na kuhakikisha utabiri thabiti na sahihi zaidi katika miktadha mbalimbali ya lugha na utamaduni.

## Shukrani

Kazi hiyo ilifanywa kwa usaidizi wa sehemu kutoka kwa Serikali ya Meksiko kupitia ruzuku A1-S-47854 ya CONACYT, Meksiko, ruzuku 20241816, 20241819, na 20240951 za Secretaría de Investigación y Posgrado ya Instituto Politécnico Nacional, Meksiko. Waandishi wanamshukuru CONACYT kwa rasilimali za kompyuta zilizoletwa kwao kupitia Plataforma de Aprendizaje Profundo para Tecnologías del Lenguaje ya Laboratorio de Supercómputo ya INAOE, Meksiko na wanatambua usaidizi wa Microsoft kupitia Tuzo ya Uzamivu ya Microsoft Amerika ya Kilatini.

## Marejeo

Tolulope Olalekan Abiola, Tewodros Achamaleh Bizuneh, Oluwatobi Joseph Abiola, Temitope Olasunkanmi Oladepo, Olumide Ebenezer Ojo, Grigori Sidorov, and Olga Kolesnikova. 2025a. CIC-NLP at GenAI detection task 1: Leveraging DistilBERT for detecting machine-generated text in English. In Proceedings of the 1stWorkshop on GenAI Content Detection (GenAIDetect), pages 271–277, Abu Dhabi, UAE. International Conference on Computational Linguistics.

Tolulope Olalekan Abiola, Tewodros Achamaleh Bizuneh, Fatima Uroosa, Nida Hafeez, Grigori Sidorov, Olga Kolesnikova, and Olumide Ebenezer Ojo. 2025b. CIC-NLP at GenAI detection task 1: Advancing multilingual machine-generated text detection. In Proceedings of the 1stWorkshop on GenAI Content Detection (GenAIDetect), pages 262–270, Abu Dhabi, UAE. International Conference on Computational Linguistics.

Tewodros Achamaleh, Nida Hafeez, Mikiyas Mebraihtu, Fatima Uroosa, and Grigori Sidorov. 2025. CIC-NLP@DravidianLangTech-2025: Fake News Detection in Dravidian Languages. In Proceedings of the Fifth Workshop on Speech, Vision, and Language Technologies for Dravidian Languages (DravidianLangTech-2025) at NAACL 2025. Association for Computational Linguistics. To appear.

Francisca Adoma Acheampong, Chen Wenyu, and Henry Nunoo-Mensah. 2020. Text-based emotion detection: Advances, challenges, and opportunities. Engineering Reports, 2(7):e12189.

Irean Navas Alejo, Toni Badia, and Jeremy Barnes. 2020. Cross-lingual emotion intensity prediction. arXiv preprint arXiv:2004.04103.

Cecilia Ovesdotter Alm, Dan Roth, and Richard Sproat. 2005. Emotions from text: Machine learning for text-based emotion prediction. In Proceedings of the Joint Conference on HLT–EMNLP, Vancouver, Canada.

Alaa Alslaity and Rita Orji. 2024. Machine learning techniques for emotion detection and sentiment analysis: Current state, challenges, and future directions. Behaviour Information Technology, 43(1):139–164.

Nourah Alswaidan and Mohamed El Bachir Menai. 2020. A survey of state-of-the-art approaches for emotion recognition in text. Knowledge and Information Systems, 62(8):2937–2987.

Saima Aman and Stan Szpakowicz. 2007. Identifying expressions of emotion in text. In Text, Speech and Dialogue, volume 4629 of Lecture Notes in Computer Science, pages 196–205. Springer.

Iqra Ameer, Noman Ashraf, Grigori Sidorov, and Helena Gómez Adorno. 2020. Multi-label emotion classification using content-based features in twitter. Computación y Sistemas, 24(3):1159–1164.

Iqra Ameer, Necva Bölücü, Hua Xu, and Ali Al Bataineh. 2023. Findings of wassa 2023 shared task: Multi-label and multi-class emotion classification on code-mixed text messages. In Proceedings of the 13th Workshop on Computational Approaches to Subjectivity, Sentiment & Social Media Analysis, pages 587–595, Toronto, Canada.

Nazanin Andalibi and Justin Buss. 2020. The human in emotion recognition on social media: Attitudes, outcomes, risks. In Proceedings of the 2020 CHI Conference on Human Factors in Computing Systems, pages 1–16. ACM.

Geetha A.V., Mala T., Priyanka D., and Uma E. 2024. Multimodal emotion recognition with deep learning: Advancements, challenges, and future directions. Information Fusion, 105:102218.

Bahar Azari, Christiana Westlin, Ajay B. Satpute, J. Benjamin Hutchinson, Philip A. Kragel, Katie Hoemann, Zulqarnain Khan, et al. 2020. Comparing supervised and unsupervised approaches to emotion categorization in the human brain, body, and subjective experience. Scientific Reports, 10(1):20284.

Tadesse Destaw Belay, Israel Abebe Azime, Abinew Ali Ayele, Grigori Sidorov, Dietrich Klakow, Philipp Slusallek, Olga Kolesnikova, and Seid Muhie Yimam. 2024. Evaluating the capabilities of large language models for multi-label emotion understanding. arXiv preprint.

Federico Bianchi, Debora Nozza, and Dirk Hovy. 2022. Xlm-emo: Multilingual emotion prediction in social media text. In Proceedings of the 12th Workshop on Computational Approaches to Subjectivity, Sentiment & Social Media Analysis, pages 195–203, Dublin, Ireland.

Marouane Birjali, Mohammed Kasri, and Abderrahim Beni-Hssane. 2021. A comprehensive survey on sentiment analysis: Approaches, challenges and trends. Knowledge-Based Systems, 226:107134.

Johan Bollen, Huina Mao, and Alberto Pepe. 2009. Modeling public mood and emotion: Twitter sentiment and socio-economic phenomena. In Proceedings of the Fifth International Conference on Weblogs and Social Media, pages 450–453.

Laura Ana Maria Bostan and Roman Klinger. 2019. Exploring fine-tuned embeddings that model intensifiers for emotion analysis. In Proceedings of the Tenth Workshop on Computational Approaches to Subjectivity, Sentiment and Social Media Analysis, pages 25–34, Minneapolis, USA. Association for Computational Linguistics.

Michael Brooks, Katie Kuksenok, Megan K. Torkildson, Daniel Perry, John J. Robinson, Taylor J. Scott, Ona Anicello, Ariana Zukowski, and Harris. 2013. Statistical affect detection in collaborative chat. In Proceedings of the 2013 Conference on Computer Supported Cooperative Work, pages 317–328, San Antonio, Texas, USA.

Gioele Cageggi, Emanuele Di Rosa, and Asia Uboldi. 2023. App2check at emit: Large language models for multilabel emotion classification. In Proceedings of the Eighth Evaluation Campaign of Natural Language Processing and Speech Tools for Italian. Final Workshop, Parma, Italy.

Ankush Chatterjee, Kedhar Nath Narahari, Meghana Joshi, and Puneet Agrawal. 2019. Semeval-2019 task 3: Emocontext contextual emotion detection in text. In Proceedings of the 13th International Workshop on Semantic Evaluation, pages 39–48, Minneapolis, Minnesota, USA. Association for Computational Linguistics.

Tulika Chutia and Nomi Baruah. 2024. Text-based emotion detection: A review. International Journal of Digital Technologies, 3(I).

Alexandra Ciobotaru, Mihai Vlad Constantinescu, Liviu P. Dinu, and Stefan Dumitrescu. 2022. Red v2: Enhancing red dataset for multi-label emotion detection. In Proceedings of the Thirteenth Language Resources and Evaluation Conference, pages 1392–1399, Marseille, France.

Didar Dadebayev, Wei Wei Goh, and Ee Xion Tan. 2022. Eeg-based emotion recognition: Review of commercial eeg devices and machine learning techniques. Journal of King Saud University - Computer and Information Sciences, 34(7):4385–4401.

Jorge Carrillo de Albornoz, Laura Plaza, and Pablo Gervás. 2010. Improving emotional intensity classification using word sense disambiguation. Research in Computing Science, 46:131–142. Special Issue: Natural Language Processing and its Applications.

Dorottya Demszky, Dana Movshovitz-Attias, Jeongwoo Ko, Alan Cowen, Gaurav Nemade, and Sujith Ravi. 2020. Goemotions: A dataset of fine-grained emotions. In Proceedings of the 58th Annual Meeting of the Association for Computational Linguistics, pages 4040–4054, Online.

Jiawen Deng and Fuji Ren. 2020. Multi-label emotion detection via emotion-specified feature extraction and emotion correlation learning. IEEE Transactions on Affective Computing, 14(1):475–486.

Paul Ekman. 1992. An argument for basic emotions. Cognition and Emotion, 6(3):169–200.

Bjarke Felbo, Alan Mislove, Anders Søgaard, Iyad Rahwan, and Sune Lehmann. 2017. Using millions of emoji occurrences to learn any-domain representations for detecting sentiment, emotion and sarcasm. In Proceedings of the 2017 Conference on Empirical Methods in Natural Language Processing, pages 1615–1625, Copenhagen, Denmark. Association for Computational Linguistics.

Mauajama Firdaus, Hardik Chauhan, Asif Ekbal, and Pushpak Bhattacharyya. 2020. Meisd: A multimodal multi-label emotion, intensity and sentiment dialogue dataset for emotion recognition and sentiment analysis in conversations. In Proceedings of the 28th International Conference on Computational Linguistics, pages 4441–4453, Barcelona, Spain.

Nico H. Frijda. 1988. The laws of emotion. American Psychologist, 43(5):349.

Amit Goldenberg and Robb Willer. 2023. Amplification of emotion on social media. Nature Human Behaviour, 7(6):845–846.

Wilfredo Graterol, Jose Diaz-Amado, Yudith Cardinale, Irvin Dongo, Edmundo Lopes-Silva, and Cleia Santos-Libarino. 2021. Emotion detection for social robots based on nlp transformers and an emotion ontology. Sensors, 21(4):1322.

Katie Hoemann, Rachel Wu, Vanessa LoBue, Lisa M. Oakes, Fei Xu, and Lisa Feldman Barrett. 2020. Developing an understanding of emotion categories: Lessons from objects. Trends in Cognitive Sciences, 24(1):39–51.

Amal Htait, Sebastien Fournier, and Patrice Bellot. 2016. Lsis at semeval-2016 task 7: Using web search engines for english and arabic unsupervised sentiment intensity prediction. In Proceedings of SemEval-2016, pages 469–473, San Diego, California.

Chenyang Huang, Amine Trabelsi, Xuebin Qin, Nawshad Farruque, Lili Mou, and Osmar Zaïane. 2021.

Seq2emo: A sequence to multi-label emotion classification model. In Proceedings of the 2021 Conference of the North American Chapter of the Association for Computational Linguistics: Human Language Technologies, pages 4717–4724, Online.

Harry Irwin. 2020. Communicating with Asia: Understanding People and Customs. Routledge.

Shivani Kumar, Anubhav Shrimal, Md Shad Akhtar, and Tanmoy Chakraborty. 2022. Discovering emotion and reasoning its flip in multi-party conversations using masked memory network and transformer. Knowledge-Based Systems, 240:108112.

Sheetal Kusal, Shruti Patil, Jyoti Choudrie, Ketan Kotecha, Deepali Vora, and Ilias Pappas. 2023a. A systematic review of applications of natural language processing and future challenges with special emphasis in text-based emotion detection. Artificial Intelligence Review, 56(12):15129–15215.

Sheetal Kusal, Shruti Patil, Jyoti Choudrie, Ketan Kotecha, Deepali Vora, and Ilias Pappas. 2023b. A systematic review of applications of natural language processing and future challenges with special emphasis in text-based emotion detection. Artificial Intelligence Review, 56(12):15129–15215.

Maximilian Köper, Evgeny Kim, and Roman Klinger. 2017. Ims at emoint-2017: Emotion intensity prediction with affective norms, automatically extended resources and deep learning. In Proceedings of the 8th Workshop on Computational Approaches to Subjectivity, Sentiment and Social Media Analysis, pages 50–57, Copenhagen, Denmark.

Ladislav Lenc, Pavel Král, and Václav Rajtmajer. 2016. Uwb at semeval-2016 task 7: Novel method for automatic sentiment intensity determination. In Proceedings of SemEval-2016, pages 481–485, San Diego, California.

Xuan Liu, Tianyi Shi, Guohui Zhou, Mingzhe Liu, Zhengtong Yin, Lirong Yin, and Wenfeng Zheng. 2023. Emotion classification for short texts: An improved multi-label method. Humanities and Social Sciences Communications, 10(1):1–9.

Zhiwei Liu, Kailai Yang, Tianlin Zhang, Qianqian Xie, and Sophia Ananiadou. 2024. Emollms: A series of emotional large language models and annotation tools for comprehensive affective analysis. arXiv preprint.

Alexandre Magueresse, Vincent Carles, and Evan Heetderks. 2020. Low-resource languages: A review of past work and future challenges. arXiv preprint arXiv:2006.07264.

Sonia Xylina Mashal and Kavita Asnani. 2017. Emotion intensity detection for social media data. In Proceedings of the IEEE 2017 International Conference on Computing Methodologies and Communication.

Saif Mohammad. 2012. emotional tweets. In *SEM 2012: The First Joint Conference on Lexical and Computational Semantics – Volume 1: Proceedings of the Main Conference and the Shared Task, and Volume 2: Proceedings of the Sixth International Workshop on Semantic Evaluation (SemEval 2012), pages 246–255, Montréal, Canada. Association for Computational Linguistics.

Saif Mohammad, Felipe Bravo-Marquez, Mohammad Salameh, and Svetlana Kiritchenko. 2018a. Semeval-2018 task 1: Affect in tweets. In Proceedings of the 12th International Workshop on Semantic Evaluation, pages 1–17, New Orleans, Louisiana. Association for Computational Linguistics.

Saif Mohammad, Felipe Bravo-Marquez, Mohammad Salameh, and Svetlana Kiritchenko. 2018b. Semeval-2018 task 1: Affect in tweets. In Proceedings of the 12th International Workshop on Semantic Evaluation, pages 1–17, New Orleans, LA, USA.

Saif Mohammad and Svetlana Kiritchenko. 2018. Understanding emotions: A dataset of tweets to study interactions between affect categories. In Proceedings of the Eleventh International Conference on Language Resources and Evaluation (LREC 2018), Miyazaki, Japan. European Language Resources Association (ELRA).

Saif M. Mohammad. 2022. Ethics sheet for automatic emotion recognition and sentiment analysis. Preprint, arXiv:2109.08256.

Saif M. Mohammad and Felipe Bravo-Marquez. 2017. Emotion intensities in tweets. arXiv preprint.

Saif M. Mohammad, Xiaodan Zhu, Svetlana Kiritchenko, and Joel Martin. 2015. Sentiment, emotion, purpose, and style in electoral tweets. Information Processing & Management, 51(4):480–499.

Shamsuddeen Muhammad, Idris Abdulmumin, Abinew Ayele, Nedjma Ousidhoum, David Adelani, Seid Yimam, Ibrahim Ahmad, Meriem Beloucif, Saif Mohammad, Sebastian Ruder, Oumaima Hourrane, Alipio Jorge, Pavel Brazdil, Felermino Ali, Davis David, Salomey Osei, Bello Shehu-Bello, Falalu Lawan, Tajuddeen Gwadabe, Samuel Rutunda, Tadesse Destaw Belay, Wendimu Messelle, Hailu Balcha, Sisay Chala, Hagos Gebremichael, Bernard Opoku, and Stephen Arthur. 2023. Afrisenti: A twitter sentiment analysis benchmark for african languages. In Proceedings of the 2023 Conference on Empirical Methods in Natural Language Processing, pages 13968–13981, Singapore.

Shamsuddeen Hassan Muhammad, Nedjma Ousidhoum, Idris Abdulmumin, Jan Philip Wahle, Terry Ruas, Meriem Beloucif, Christine de Kock, Nirmal Surange, Daniela Teodorescu, Ibrahim Said Ahmad, David Ifeoluwa Adelani, Alham Fikri Aji, Felermino D. M. A. Ali, Ilseyar Alimova, Vladimir Araujo, Nikolay Babakov, Naomi Baes, Ana-Maria Bucur, Andiswa Bukula, Guanqun Cao, Rodrigo Tufino Cardenas, Rendi Chevi, Chiamaka Ijeoma Chukwuneke, Alexandra Ciobotaru, Daryna Dementieva, Murja Sani Gadanya, Robert Geislinger, Bela Gipp, Oumaima Hourrane, Oana Ignat, Falalu Ibrahim Lawan, Rooweither Mabuya, Rahmad Mahendra, Vukosi Marivate, Andrew Piper, Alexander Panchenko, Charles Henrique Porto Ferreira, Vitaly Protasov, Samuel Rutunda, Manish Shrivastava, Aura Cristina Udrea, Lilian Diana Awuor Wanzare, Sophie Wu, Florian Valentin Wunderlich, Hanif Muhammad Zhafran, Tianhui Zhangand Yi Zhou, and Saif M. Mohammad. 2025a. Brighter: Bridging the gap in human-annotated textual emotion recognition datasets for 28 languages. Preprint, arXiv:2502.11926.

Shamsuddeen Hassan Muhammad, Nedjma Ousidhoum, Idris Abdulmumin, Jan Philip Wahle, Terry Ruas, Meriem Beloucif, Christine de Kock, et al. 2025b. Brighter: Bridging the gap in human-annotated textual emotion recognition datasets for 28 languages. arXiv preprint arXiv:2502.11926.

Shamsuddeen Hassan Muhammad, Nedjma Ousidhoum, Idris Abdulmumin, Seid Muhie Yimam, Jan Philip Wahle, Terry Ruas, Meriem Beloucif, Christine De Kock, Tadesse Destaw Belay, Ibrahim Said Ahmad, Nirmal Surange, Daniela Teodorescu, David Ifeoluwa Adelani, Alham Fikri Aji, Felermino Ali, Vladimir Araujo, Abinew Ali Ayele, Oana Ignat, Alexander Panchenko, Yi Zhou, and Saif M. Mohammad. 2025c. SemEval task 11: Bridging the gap in text-based emotion detection. In Proceedings of the 19th International Workshop on Semantic Evaluation (SemEval-2025), Vienna, Austria. Association for Computational Linguistics.

Shaldon Wade Naidoo, Nalindren Naicker, Sulaiman Saleem Patel, and Prinavin Govender. 2022. Computer vision: the effectiveness of deep learning for emotion detection in marketing campaigns. International Journal of Advanced Computer Science and Applications, 13(5).

Pansy Nandwani and Rupali Verma. 2021. A review on sentiment analysis and emotion detection from text. Social Network Analysis and Mining, 11(1):81.

Alena Neviarouskaya, Helmut Prendinger, and Mitsuru Ishizuka. 2009. Compositionality principle in recognition of fine-grained emotions from text. In Proceedings of the Third International Conference on Weblogs and Social Media (ICWSM-09), pages 278-281, San Jose, California.

W. Parrot. 2001. Emotions in Social Psychology. Psychology Press.

Robert Plutchik. 1980. A general psychoevolutionary theory of emotion. Emotion: Theory, Research, and Experience, 1(3):3–33.

Eshrag Refaee and Verena Rieser. 2016. ilab-edinburgh at semeval-2016 task 7: A hybrid approach for determining sentiment intensity of arabic twitter phrases.

In Proceedings of SemEval-2016, pages 474–480, San Diego, California.

Jack C. Richards. 2022. Exploring emotions in language teaching. RELC Journal, 53(1):225–239.

Margarita Rodríguez-Ibánez, Antonio Casánez-Ventura, Félix Castejón-Mateos, and Pedro-Manuel CuencaJiménez. 2023. A review on sentiment analysis from social media platforms. Expert Systems with Applications, 223:119862.

James A. Russell. 2003. Core affect and the psychological construction of emotion. Psychological Review, 110(1):1–145.

James A. Russell. 2005. Emotion in human consciousness is built on core affect. Journal of Consciousness Studies, 12(8-10):26–42.

Sahand Sabour, Siyang Liu, Zheyuan Zhang, June M. Liu, Jinfeng Zhou, Alvionna S. Sunaryo, Juanzi Li, Tatia M. C. Lee, Rada Mihalcea, and Minlie Huang. 2024. Emobench: Evaluating the emotional intelligence of large language models.

Alieh Hajizadeh Saffar, Tiffany Katharine Mann, and Bahadorreza Ofoghi. 2023. Textual emotion detection in health: Advances and applications. Journal of Biomedical Informatics, 137:104258.

Rindy Claudia Setiawan and Andry Chowanda. 2023. Emotion intensity value prediction with machine learning approach on twitter. CommIT (Communication and Information Technology) Journal, 17(2):235–243.

Armin Seyeditabari, Narges Tabari, and Wlodek Zadrozny. 2018. Emotion detection in text: A review. arXiv preprint.

Raksha Sharma, Mohit Gupta, Astha Agarwal, and Pushpak Bhattacharyya. 2015. Adjective intensity and sentiment analysis. In Proceedings of the 2015 Conference on Empirical Methods in Natural Language Processing, pages 2520–2526.

Harisu Abdullahi Shehu. 2023. Emotion Detection and its Effect on Decision-making. Phd dissertation, Te Herenga Waka-Victoria University of Wellington.

Gopendra Vikram Singh, Priyanshu Priya, Mauajama Firdaus, Asif Ekbal, and Pushpak Bhattacharyya. 2022. Emoinhindi: A multi-label emotion and intensity annotated dataset in hindi for emotion recognition in dialogues. In Proceedings of the Thirteenth Language Resources and Evaluation Conference, pages 5829–5837, Marseille, France.

Carlo Strapparava and Rada Mihalcea. 2007. Semeval-2007 task 14: Affective text. In Proceedings of SemEval-2007, pages 70–74, Prague, Czech Republic.

Jie Tao and Xing Fang. 2020. Toward multi-label sentiment analysis: A transfer learning based approach. Journal of Big Data, 7(1):1–26.

Abrhalei Tela, Abraham Woubie, and Ville Hautamaki. 2020. Transferring monolingual model to low-resource language: The case of tigrinya. arXiv preprint arXiv:2006.07698.

Atnafu Lambebo Tonja, Israel Abebe Azime, Tadesse Destaw Belay, Mesay Gemeda Yigezu, Moges Ahmed Mehamed, Abinew Ali Ayele, Ebrahim Chekol Jibril, Michael Melese Woldeyohannis, Olga Kolesnikova, Philipp Slusallek, et al. 2024. Ethiollm: Multilingual large language models for ethiopian languages with task evaluation. arXiv preprint arXiv:2403.13737.

Fanfan Wang, Heqing Ma, Rui Xia, Jianfei Yu, and Erik Cambria. 2024a. Semeval-2024 task 3: Multimodal emotion cause analysis in conversations. In Proceedings of the 18th International Workshop on Semantic Evaluation (SemEval-2024), pages 2039–2050, Mexico City, Mexico.

Kaipeng Wang, Zhi Jing, Yongye Su, and Yikun Han. 2024b. Large language models on fine-grained emotion detection dataset with data augmentation and transfer learning. Preprint, arXiv:2403.06108.

David Watson and Auke Tellegen. 1985. Towards a consensual structure of mood. Psychological Bulletin, 98(2):219–235.

Wm E. Welmers. 2024. African Language Structures. University of California Press.

Janyce Wiebe, Theresa Wilson, and Claire Cardie. 2005. Annotating expressions of opinions and emotions in language. Language Resources and Evaluation, 39:165–210.

Liza Wikarsa and Sherly Novianti Thahir. 2015. A text mining application of emotion classification of twitter users using naïve bayes method. In IEEE Conference.

Seid Muhie Yimam, Hizkiel Mitiku Alemayehu, Abinew Ayele, and Chris Biemann. 2020. Exploring amharic sentiment analysis from social media texts: Building annotation tools and classification models. In Proceedings of the 28th International Conference on Computational Linguistics, pages 1048–1060, Barcelona, Spain.

Seid Muhie Yimam, Abinew Ali Ayele, Gopalakrishnan Venkatesh, Ibrahim Gashaw, and Chris Biemann. 2021. Introducing various semantic models for amharic: Experimentation and evaluation with multiple tasks and datasets. Future Internet, 13(11).

Li Yu, Zhifan Yang, Peng Nie, Xue Zhao, and Ying Zhang. 2015. Multi-source emotion tagging for online news. In 12th Web Information System and Application Conference.

Qiangfu Yu. 2022. A review of foreign language learners' emotions. Frontiers in Psychology, 12:827104.

Samira Zad, Maryam Heidari, H. James Jr, and Ozlem Uzuner. 2021. Emotion detection of textual data: An interdisciplinary survey. In 2021 IEEE World AI IoT Congress (AIIoT), pages 0255–0261. IEEE.
