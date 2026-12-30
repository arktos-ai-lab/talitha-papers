> Machine translation (sw) of "SEC: Selective Embedding Correction for Cross-Lingual Transfer in Low-Resource Languages" by Mengting Hu, Wenjie Xue, Peiyu Xu, Xuan Li, Junpeng Huang, Zhiyuan Guang, Xiaoru Zhang, Hang Gao, Sicheng Wei, Bingyang Fan, Tiegang Gao, https://aclanthology.org/2026.findings-emnlp.1033/, licensed Creative Commons Attribution 4.0 International (https://creativecommons.org/licenses/by/4.0/). Translation by Ernst van Gassen (Arktos AI Lab), made with open models (fix-deepseek-v4-pro, glossary, qwen3.6-27b, rescue-deepseek-v4-pro); checked against the original by automated review, and sentences with errors were replaced by another open-model translation; not reviewed by a human; changes were made.

## SEC: Marekebisho Teuzi ya Upachikaji kwa Uhawilishaji Kati ya Lugha katika Lugha zenye Rasilimali Chache

Mengting Hu, Wenjie Xue, Peiyu Xu, Xuan Li, Junpeng Huang, Zhiyuan Guang, Xiaoru Zhang, Hang Gao, Sicheng Wei, Bingyang Fan, Tiegang Gao

**Taasisi**  
Mengting Hu1, Wenjie Xue1, Peiyu Xu1, Xuan Li1  
Junpeng Huang1, Zhiyuan Guang1, Xiaoru Zhang1, Hang Gao2*  
Sicheng Wei1, Bingyang Fan1, Tiegang Gao1  
1College of Software, Nankai University  
2College of Artificial Intelligence, Tianjin University of Science and Technology  
Emails: , 

## Muhtasari

Kuimarisha NLP kwa lugha zenye rasilimali chache (LRLs) ni muhimu kwa kusaidia utofauti wa lugha, lakini changamoto ya msingi iko katika pengo la semantiki kati ya lugha. Ili kukabiliana na hili, mbinu ya kawaida ni kuanzisha upachikaji wa neno wa LRL na zile kutoka lugha zenye rasilimali nyingi, hivyo kuboresha nafasi yao ya semantiki. Hata hivyo, urekebishaji unaofuata wa upachikaji kwa kawaida hufanywa kupitia masasisho sare katika msamiati wote, jambo ambalo linashindwa kutenga marekebisho makubwa kwa vipashio msingi vigumu kimsemantiki au visivyo vya kawaida (k.m., istilahi mahususi za kitamaduni katika Kiamhariki au Kisomali) ambavyo vinahitaji zaidi. Ili kukabiliana na hili, tunapendekeza Marekebisho Teuzi ya Upachikaji (SEC), mfumo wenye ufanisi wa vigezo kwa ajili ya marekebisho ya semantiki yanayobadilika. SEC inaiga marekebisho ya upachikaji kama mabaki machache ya cheo cha chini yaliyodhibitiwa na lengo la group-lasso. Hii inawezesha uteuzi unaoendeshwa na data ambao unaboresha vipashio msingi vilivyopangiliwa vibaya huku ukihifadhi uwakilishi uliopangiliwa vizuri. Majaribio kuhusu utambuzi wa huluki zenye majina, uwekaji tagi za aina za maneno, na makisio ya lugha asilia katika lugha nyingi zenye rasilimali chache yanaonyesha kuwa SEC inapata maboresho makubwa juu ya misingi ya ulinganisho kwa takriban 1% tu ya vigezo vya ziada vinavyoweza kufunzwa.

## 1 Utangulizi

Kuendeleza uchakataji wa lugha asilia kwa lugha zenye rasilimali chache (LRL) ni muhimu kwa kusaidia utofauti wa lugha. Changamoto ya msingi ni uhaba wa data za mafunzo katika LRL, ambao unazuia ujifunzaji wa uwakilishi wa maneno wenye ubora wa juu na utajiri wa semantiki (Joshi et al., 2020; van Esch et al., 2022). Ili kufidia uhaba huu, mbinu ya kawaida ni kutumia uwakilishi kutoka lugha zenye rasilimali nyingi, lakini hii inasababisha pengo la semantiki, kwani uwakilishi huo mara nyingi hushindwa kunasa semantiki nyeti na mifumo ya kimuundo mahususi kwa LRL. Zaidi ya hayo, masuala kama vile ufunikaji mdogo wa msamiati na uwakilishi uliogawanyika wa sehemu ndogo za maneno pia hudhoofisha msingi wa semantiki wa safu ya upachikaji (Rust et al., 2021; Petrov et al., 2023).

p01-01.png

Kielelezo 1: Mchoro wa dhana wa marekebisho ya upachikaji wa kuchagua. Miduara ya bluu yenye vitone inaashiria uwakilishi bora wa semantiki, pointi za kijivu zinawakilisha upachikaji wa vipashio msingi baada ya mafunzo ya kawaida. Vipashio msingi viwili adimu kutoka lugha zenye rasilimali chache vinaonyeshwa: "Doro Wat" (Kiamhariki, mlo wa kuku wa kitamaduni wenye viungo) na "Soor" (Kisomali, uji wa kitamaduni wa mahindi). Vyote viwili vinaonekana mara chache tu katika korasi ya urekebishaji. Mishale nyekundu inaashiria marekebisho yaliyojifunza (∆e) ambayo kwa kuchagua huhamisha vipashio msingi hivyo vya mkia mrefu kuelekea uwakilishi bora wa semantiki.

Ili kuboresha uhamishaji kati ya lugha kwa LRL, mbinu za hivi karibuni zimezidi kulenga katika kurutubisha upachikaji wa lugha lengwa kwa kutumia taarifa za semantiki zilizohamishwa kutoka lugha zenye rasilimali nyingi. Mbinu zilizopo hufanikisha hili kupitia aina tofauti za upatanishi wa upachikaji kati ya lugha, ikiwa ni pamoja na uanzishaji unaotegemea ufanano wa lugha nyingi (Minixhofer et al., 2022; Dobler and de Melo, 2023; Pham et al., 2024), ramani ya upachikaji iliyojifunza (Liu et al., 2024; Özeren et al., 2025), na makadirio ya msamiati ya lugha mbili (Remy et al., 2024; Sakajo et al., 2025). Licha ya tofauti zao za kimbinu, mbinu hizi kwa ujumla hurekebisha upachikaji kupitia mifumo ya pamoja ya kusasisha inayotumika kwa usawa katika msamiati wote wakati wa uhamishaji wa lugha.

Hata hivyo, si vipashio msingi vyote vinavyohitaji kiwango sawa cha marekebisho ya semantiki wakati wa urekebishaji kati ya lugha. Kazi za awali zimebaini kuwa utendaji wa uhamishaji kati ya lugha hutofautiana kwa kiasi kikubwa katika lugha na kazi mbalimbali (Lauscher et al., 2020; Ebrahimi et al., 2022). Tafiti za hivi karibuni zinaonyesha zaidi kuwa vipashio msingi adimu au vilivyofunzwa kidogo vinaweza kubaki vikiwakilishwa vibaya hata baada ya taratibu za kawaida za mafunzo, na kusababisha tabia isiyo thabiti au iliyoharibika ya kazi za mtiririko wa chini (Land and Bartolo, 2024; Chizhov et al., 2024). Kama inavyoonyeshwa kwenye Kielelezo 1, kipashio msingi cha Kiamhariki "Doro Wat" na kipashio msingi cha Kisomali "Soor" vinaweza kuonekana mara chache tu wakati wa mafunzo, na kufanya iwe vigumu kuvipatanisha kupitia masasisho sare pekee. Ingawa ni adimu kiasi, vipashio msingi hivyo vilivyopangwa vibaya bado vinaweza kuathiri kwa kiwango kikubwa kazi za mtiririko wa chini kama vile utambuzi wa huluki zenye majina na makisio ya lugha asilia. Uchunguzi huu unaonyesha kuwa urekebishaji wa upachikaji unapaswa kulenga kwa kuchagua vipashio msingi vigumu kupatanishwa badala ya kutibu vipashio msingi vyote kwa usawa.

Ili kushughulikia kikwazo hiki, tunapendekeza Marekebisho ya Upachikaji kwa Kuchagua (SEC), ambayo yanaunda urekebishaji wa upachikaji kama mchakato wa kusahihisha kwa kuchagua badala ya masasisho sare. Hasa, tunagawanya marekebisho kuwa kipengele cha mabaki cha cheo cha chini kinachoongezwa kwenye upachikaji msingi na kutekeleza uchache wa kiwango cha vipashio kupitia kidhibiti cha group-lasso. Kama inavyoonyeshwa kwenye Kielelezo 1, hii huwezesha modeli kujifunza vekta za kusahihisha ∆e ambazo huelekea kuhamisha vipashio msingi vilivyopotoka kuelekea uwakilishi bora wa semantiki huku kwa kiasi kikubwa vikiacha vipashio msingi vilivyolingana vizuri bila kubadilika. Uteuzi huu unatokana na usawa unaosababishwa na lengo la uchache: ni vipashio msingi pekee ambavyo miinuko yao ya kazi ina nguvu za kutosha kushinda adhabu ya uchache ndivyo vina uwezekano mkubwa wa kupokea masahihisho yasiyo ya sifuri.

Michango yetu imefupishwa kama ifuatavyo:

Tunapendekeza SEC, mfumo unaounda urekebishaji wa upachikaji kama tatizo la urekebishaji teuzi katika kiwango cha kipashio msingi, ukishughulikia uchunguzi kwamba ugumu wa upatanishi unatofautiana baina ya vipashio msingi.

Tunaanzisha uparametishaji wa cheo cha chini uliodhibitiwa na group-lasso unaofanikisha uteuzi wa vipashio msingi unaoendeshwa na uchache kwa takriban 1% ya vigezo vya ziada.

Tathmini za kina katika kazi za NER, POS, na NLI zinaonyesha kuwa SEC inazishinda misingi imara ya ulinganisho katika lugha nyingi zenye rasilimali chache.

## 2 Kazi Zinazohusiana

Ili kuwezesha uhamishaji wa msamiati baina ya lugha, mbinu zilizopo kwa kawaida kwanza huanzisha upachikaji wa vipashio vidogo na kisha kuziboresha kupitia mafunzo ya awali yanayobadilika kwenye lugha lengwa.

## 2.1 Upanuzi na Uanzishaji wa Msamiati

Uanzishaji wa upachikaji ni muhimu kwa uhamishaji kati ya lugha (Yamaguchi et al., 2024). Mstari mmoja wa kazi hutumia upatanishi tuli, ukipanga upachikaji wa subword lengwa katika nafasi ya pamoja ya semantiki kupitia vekta za maneno tuli za lugha nyingi. Mbinu kama vile WECHSEL (Minixhofer et al., 2022), FOCUS (Dobler and de Melo, 2023), UniBridge (Pham et al., 2024), na LGSE (Teklehaymanot et al., 2026) hutumia ishara za kimofolojia na za kiwango cha vipashio bila usimamizi wa lugha mbili. Hata hivyo, mbinu hizi hubaki kuwa tuli kiasili na haziwezi kusahihisha kwa nguvu vipashio msingi vinavyobaki bila kupatanishwa baada ya uanzishaji.

Darasa jingine la mbinu hutabiri upachikaji kwa nguvu kwa kutumia mitandao ya hypernetwork iliyofunzwa kupanga uwakilishi wa maneno wa nje katika nafasi ya upachikaji ya modeli, kama vile OFA na HYPEROFA (Liu et al., 2024; Özeren et al., 2025), pamoja na ZeTT (Minixhofer et al., 2024) katika mipangilio ya zero-shot. Ingawa zinafaa, mbinu hizi kwa kawaida huhitaji data za mafunzo za kutosha ili kujifunza kazi za kupanga za kuaminika, jambo ambalo linapunguza utumikaji wake chini ya hali za rasilimali chache mno.

Kategoria ya tatu hutumia kamusi za lugha mbili au rasilimali sambamba kwa upatanishi wa semantiki, kama ilivyo katika Trans-Tokenizer (Remy et al., 2024) na Dictionaries to the Rescue (Sakajo et al., 2025). Ingawa mbinu kama hizo mara nyingi hufikia utendaji imara wa upatanishi, utegemezi wake kwa rasilimali za msamiati za ubora wa juu huzuia matumizi yake katika lugha nyingi zenye rasilimali chache.

Katika kazi hii, tunatumia UniBridge (Pham et al., 2024) kama uti wa mgongo wa uanzishaji kutokana na uwiano wake imara kati ya upatanishi wa kisemantiki na kisintaksia bila kutegemea rasilimali za nje, ukitoa msingi thabiti wa marekebisho ya kiwango cha upachikaji yanayofuata.

## 2.2 Uhamishaji wa Kati ya Lugha wenye Ufanisi wa Vigezo

Kufuatia uanzishaji, changamoto ni kurekebisha modeli za lugha nyingi zilizofunzwa awali bila ufaafu kupita kiasi kwa data ndogo sana ya LRL. Uboreshaji wenye Ufanisi wa Vigezo (PEFT) huepuka masasisho kamili ya modeli kwa kujifunza idadi ndogo tu ya vigezo mahususi vya kazi au lugha (Houlsby et al., 2019). Mbinu za awali kama MAD-X (Pfeiffer et al., 2020) ziliingiza moduli za adapta ili kunasa maarifa mahususi ya lugha, huku LoRA (Hu et al., 2022) ikianzisha utengano wa matriki ya cheo cha chini kwa uhamishaji wenye ufanisi.

Kazi za hivi karibuni zimezidi kuchunguza mikakati ya urekebishaji yenye ufanisi wa vigezo iliyopangwa na ya kuchagua. TIPA (Accou na Poelman, 2026) hujumlisha vigezo kulingana na taipolojia ya kiisimu kwa uhamishaji wa zero-shot, lakini inalenga kushiriki nafasi ya uzani badala ya kurekebisha upotoshaji wa kiwango cha upachikaji. SLoRA (Ding et al., 2023) na SLTrain (Han et al., 2024) hutumia masasisho machache ya cheo cha chini, na uimarishaji wa mitandao-tanzu michache (Gurgurov et al., 2025) hutambua mitandao-tanzu muhimu kwa lugha zisizowakilishwa vya kutosha. Ingawa mbinu hizi zinaboresha ufanisi wa uzani wa ndani, hazirekebishi kwa kuchagua vipashio msingi vigumu kusawazishwa katika nafasi ya upachikaji. Uboreshaji unaolengwa na sakiti unaosimamiwa (CT-SFT) (Nur'aini et al., 2026) unaonyesha uhamishaji imara kati ya lugha kwa kusasisha kwa kuchagua vichwa vya umakini vinavyohusiana na kazi. Hata hivyo, uteuzi wake uko katika kiwango cha sakiti, ilhali SEC yetu inalenga kiwango cha kipashio msingi cha upachikaji.

Kinyume chake, kazi yetu inalenga katika urekebishaji wa kuchagua wa upachikaji, ikilenga kurekebisha vipashio vigumu kimaana au mahususi kwa lugha huku ikihifadhi uwakilishi uliopatanishwa tayari.

## 3 Mbinu

## 3.1 Uundaji na Muhtasari

Lengo la SEC ni kurekebisha modeli iliyofunzwa awali ya lugha nyingi kwa lugha lengwa yenye rasilimali chache (LRL) huku ikihifadhi upatanishi wake kati ya lugha. Kwa kuzingatia msamiati lengwa V, tunalenga kujifunza matriki ya upachikaji E ∈ R|V |×d (d: kipimo cha upachikaji). Tunaunda upachikaji e(w) kwa kipashio msingi w ∈ V kama utengano wa kijumlishi:

p03-01.png

ambapo e<sub>base</sub>(w) inaashiria upachikaji msingi ulioanzishwa na mbinu ya upatanishi wa upachikaji (k.m., UniBridge (Pham et al., 2024)), na ∆e(w) ni marekebisho yanayoweza kujifunza.

Kanuni kuu ya muundo wa mbinu yetu ni kuhakikisha kwamba ∆e(w) inalenga kurekebisha upachikaji wa maneno ambao unabaki bila kupatana na nafasi zao bora za kisemantiki baada ya urekebishaji wa kawaida wa lugha nyingi. Kwa lengo hili, SEC inachanganya mbinu tatu za msingi: (i) uparametishaji wa cheo cha chini unaozuia masasisho ya upachikaji kwenye nafasi ndogo iliyoshikamana, (ii) uchache uliopangwa unaowasha marekebisho kwa kuchagua katika kiwango cha neno, na (iii) mkakati wa uboreshaji wa malengo mengi unaosawazisha utendaji wa kazi, uthabiti wa kisemantiki, na marekebisho ya kuchagua. Vipengele hivi vimeundwa ili kuboresha uwakilishi wa vipashio ikilinganishwa na upachikaji msingi ulioanzishwa. Muhtasari wa mfumo wa SEC unaonyeshwa katika Kielelezo 2, na vipengele vyake vinatambulishwa katika sehemu zinazofuata.

## 3.2 Uparametishaji wa Cheo cha Chini

Tunaparametisha matriki ya marekebisho ya kisemantiki ∆E ∈ R<sup>|V|×d</sup> kwa kutumia muundo wa cheo cha chini. Uchaguzi huu wa muundo unachochewa na ukweli kwamba kujifunza ∆E moja kwa moja kunazidisha vigezo vya safu ya upachikaji mara mbili, na hivyo kuhatarisha ufaafu kupita kiasi na mzigo wa kumbukumbu katika mazingira yenye rasilimali chache, hasa ikizingatiwa kwamba safu ya upachikaji pekee inaweza kujumuisha sehemu kubwa ya vigezo vya modeli (Tavares et al., 2025). LoRA inakisia kwamba urekebishaji kimsingi una cheo cha chini (Hu et al., 2022), sifa ambayo imethibitishwa hivi karibuni katika kazi mbalimbali (Zhang et al., 2023). Kwa kanuni hiyo hiyo, tunakisia kwamba mabadiliko ya semantiki wakati wa urekebishaji wa upachikaji kati ya lugha yanaweza pia kunaswa ndani ya nafasi ndogo yenye mwelekeo wa chini.

Tunagawanya matriki ya marekebisho kama:

p03-02.png

ambapo W<sub>A</sub> ∈ R<sup>|V|×r</sup> ina vigawo mahususi vya neno vinavyonasa marekebisho ya semantiki mahususi kwa lugha (r ≪ d, k.m., r = 8, d = 768), na W<sub>B</sub> ∈ R<sup>r×d</sup> ni matriki ya makadirio ya pamoja inayorudisha vigawo vya cheo cha chini kwenye mwelekeo asilia wa upachikaji. Mbinu hii inapunguza utata wa vigezo kutoka O(|V | · d) hadi O(|V | · r + r · d). Mahususi, uwiano wa mgandamizo ni:

p03-03.png

kwa thamani za kawaida (k.m., |V | ≈ 10<sup>5</sup>, d = 768, r = 8), uwiano huu ni takriban 0.0104 + 0.00008 ≈ 1.05%, kumaanisha kwamba SEC inaongeza tu takriban 1% ya vigezo vya ziada ikilinganishwa na matriki kamili ya upachikaji. Aidha, kikwazo cha cheo cha chini kinadhibiti kipengele cha masahihisho kwa njia isiyo ya moja kwa moja, kikipunguza ufaafu kupita kiasi kwenye data finyu ya LRL.

Kuhusu uanzishaji, tunatumia mkakati wa uanzishaji usio na ulinganifu: W<sub>A</sub> = 0, W<sub>B</sub> ∼ N (0, σ<sup>2</sup>). Hii inahakikisha kwamba ∆e(w) = 0 mwanzoni mwa mafunzo, ikihifadhi upatanishi kati ya lugha uliosimbwa katika upachikaji msingi e<sub>base</sub>, huku ikiruhusu marekebisho mahususi ya LRL kujitokeza taratibu wakati wa urekebishaji mahususi wa lugha.

p04-01.png

Kielelezo 2: Muhtasari wa mfumo wa SEC. Kwa kuzingatia upachikaji msingi e<sub>base</sub>, SEC hujifunza masahihisho ya mabaki ya cheo cha chini yaliyo nadra ∆e = WAWB ambayo hurekebisha kwa kuchagua vipashio msingi vilivyopotoshwa huku ikihifadhi uwakilishi thabiti kati ya lugha. Udhibiti wa Group-Lasso unahimiza uchache wa kiwango cha kipashio msingi katika W<sub>A</sub>, kuwezesha SEC kukazia uwezo wa masahihisho kwenye kikundi kidogo cha vipashio msingi vigumu kupatanisha wakati wa urekebishaji.

## 3.3 Udhibiti Uchache Unaobadilika

Hata hivyo, uparametishaji wa cheo cha chini pekee hautofautishi ni maneno yapi yanayohitaji masahihisho. Hivyo, tunahitaji kuamsha kwa kuchagua badala ya kurekebisha maneno yote. Ili kuamsha vipashio msingi muhimu zaidi mahususi vya lugha, tunaweka adhabu ya group-lasso (Yuan na Lin, 2006) kwenye safu za W<sub>A</sub>:

p04-02.png

ambapo W<sub>A</sub>(w) ∈ R<sup>r</sup> inaashiria safu mlalo inayolingana na kipashio msingi w. Kwa kuwa kila safu mlalo inadhibiti iwapo kipashio msingi husika kinashiriki katika nafasi ndogo ya kusahihisha, adhabu ya safu mlalo ya ℓ<sub>2</sub> inahimiza uchache ulio na muundo katika kiwango cha kipashio msingi. Kwa hiyo, vipashio msingi vingi hubakia karibu bila kubadilika, huku kikundi kidogo tu chenye uchache kikipokea masasisho makubwa.

Tabia ya kuchagua inaweza kueleweka kupitia sasisho la mwinuko wa karibu:

p04-03.png

ambapo prox<sub>ηλ∥·∥2</sub>(v) = max(0, 1 − ηλ/∥v∥<sub>2</sub>) v ni opereta wa kikundi wa kukata-laini. Opereta huyu anasukuma safu mlalo zenye nomu ndogo kuelekea sifuri, hivyo vipashio msingi vyenye miinuko dhaifu hupokea masasisho yasiyo na maana, huku vile vyenye miinuko imara vikipata masahihisho makubwa zaidi. Usawazishaji huu unakusanya uwezo wa kusahihisha kwenye vipashio msingi vilivyopotoshwa huku ukiacha vile vilivyolinganishwa vizuri vikiwa bila kubadilika kikubwa.

## 3.4 Lengo na Mbinu ya Uboreshaji

Tunaboresha SEC kwa hasara yenye malengo mengi inayosawazisha urekebishaji wa kazi, uthabiti wa semantiki, na uchache:

p04-04.png

ambapo L<sub>MLM</sub> ni hasara ya uundaji wa maneno yaliyofichwa (mafunzo ya awali ya kawaida yanayoendelea), L<sub>KL</sub> inaadhibu mkengeuko wa KL kutoka kwa usambazaji wa awali wa upachikaji ili kuzuia mhamo wa kiwakilishi, na λ<sub>KL</sub>, λ<sub>sparse</sub> hurekebishwa kwenye data ya uthibitishaji.

Zaidi ya hayo, tunatumia viwango vya kujifunza vya tofauti: upachikaji wa msingi e<sub>base</sub> husasishwa kwa kiwango cha kujifunza kilichopunguzwa kwa γ ∈ (0, 1) ikilinganishwa na kiwango chaguomsingi, huku kipengele cha marekebisho ∆e kikitumia kiwango kamili cha kujifunza. Hii inapunguza kasi ya mabadiliko kwenye msingi uliopangiliwa vizuri huku ikiruhusu urekebishaji unaonyumbulika kwa marekebisho.

Algoriti 1 inatoa muhtasari wa utaratibu wa mafunzo.

## 4 Mpangilio wa Majaribio

## 4.1 Modeli za Msingi, Seti za Data na Itifaki ya Tathmini

Tunatathmini SEC kwenye mBERT (Pires et al., 2019) na XLM-R (Conneau et al., 2020) chini ya mpangilio sawa wa majaribio kama UniBridge (Pham et al., 2024). Lugha chanzo ni Kiingereza, Kichina, Kirusi, Kiarabu, na Kijapani. Kwa lugha lengwa, tunatathmini lugha 14 zenye rasilimali chache kutoka WikiANN (Rahimi et al., 2019) kwa ajili ya utambuzi wa huluki zenye majina (NER), lugha 9 zenye rasilimali chache kutoka Universal Dependencies (UD) (Nivre et al., 2016) kwa ajili ya uwekaji tagi wa aina za maneno (POS), na lugha 10 kutoka AmericasNLI (Ebrahimi et al., 2022) kwa ajili ya makisio ya lugha asilia (NLI). Kwa kufuata kazi za awali, kila lugha lengwa ya WikiANN ina sampuli 100 tu za mafunzo zilizo na lebo.

Kwa ajili ya urekebishaji wa lugha, tunatumia korasi za lugha moja zilizokusanywa kutoka Wikipedia kwa lugha za WikiANN na UD. Kwa kufuata UniBridge, tunatumia hadi sampuli 10K za lugha moja kwa lugha lengwa kulingana na upatikanaji wa korasi, na sampuli 50K kwa kila lugha chanzo. Kwa lugha za AmericasNLI, badala yake tunatumia upande wa lugha moja wa data ya tafsiri kutoka (Mager et al., 2021). Tunafunza kigawanyaji cha SentencePiece kwa kila lugha lengwa kwa kutumia korasi yake ya lugha moja inayolingana.

Kwa kazi za mkondo wa chini, modeli za NER zinafunzwa kwenye migawanyo ya mafunzo ya WikiANN ya lugha chanzo zote na kutathminiwa kwenye seti za majaribio za lugha lengwa. Modeli za uwekaji tagi wa POS zinafunzwa kwenye migawanyo ya mafunzo ya lugha chanzo ya UD. Kwa NLI, modeli hufunzwa kwenye mgawanyo wa mafunzo wa XNLI (Conneau et al., 2018) wa Kiingereza, Kichina, Kirusi, na Kiarabu, na hutathminiwa kwenye seti za majaribio za lugha lengwa za AmericasNLI. Tunatumia uhamishaji wa vyanzo vingi kwa mafunzo ya pamoja ya lugha chanzo.

## 4.2 Vipimo vya Tathmini

Kwa NER kwenye WikiANN, tunaripoti alama ya F1 ili kupima mwingiliano kati ya sehemu za huluki zilizotabiriwa na za rejea. Kwa uwekaji tagi wa aina za maneno (POS) kwenye UD na makisio ya lugha asilia (NLI) kwenye AmericasNLI/XNLI, tunaripoti usahihi wa kiwango cha tokeni na wa kiwango cha mfano, mtawalia. Tunatumia mgawanyo na vipimo vya tathmini sawa na kazi za awali (Pham et al., 2024).

## 4.3 Misingi ya Ulinganisho

Tunalinganisha SEC na misingi kadhaa chini ya mfumo mkuu wa mBERT, ikijumuisha mBERT, MAD-X, FOCUS, na UniBridge.

mBERT (Pires et al., 2019) BERT ya lugha nyingi asili bila urekebishaji wa lugha nyingi, ikitumika kama msingi usiorekebishwa.

MAD-X (mBERT) (Pfeiffer et al., 2020) Mfumo wenye ufanisi wa vigezo unaotegemea adapta unaowezesha uhamishaji kati ya lugha juu ya mfumo mkuu uliogandishwa wa mBERT.

FOCUS (mBERT) (Dobler na de Melo, 2023) Mbinu ya uanzishaji wa upachikaji kwa ajili ya kubobeza modeli za lugha nyingi kwa lugha lengwa.

UniBridge (mBERT) (Pham et al., 2024) Mfumo tuli wa upatanishaji na urekebishaji wa upachikaji kati ya lugha uliojengwa juu ya mBERT.

## 4.4 Maelezo ya Utekelezaji

Kwa upana, tunafuata mpangilio wa mafunzo wa UniBridge ili kudumisha ulinganifu. Viwango vya ujifunzaji na mikakati ya kuratibia huanzishwa kutoka kwa masafa yaliyopendekezwa ya UniBridge, kwa urekebishaji mwepesi kwenye seti ya maendeleo ya kila kazi. Kwa SEC, tunachagua cheo r = 8 katika majaribio yote, huku uzani wa uchache λ<sub>sparse</sub> na kipengele cha upunguzaji cha DLR γ vikichaguliwa kwa kutumia utendaji wa maendeleo. Uainishaji kamili wa vigezo vya juu na masafa ya utafutaji yametolewa katika Kiambatisho A.

## 5 Matokeo na Uchambuzi

## 5.1 Matokeo ya Kazi Kuu

Tunafanya majaribio kwenye NER, uwekaji tagi wa POS, na NLI. Matokeo yameonyeshwa katika Jedwali 1, Jedwali 2, na Jedwali 3, mtawalia.

Kwa ujumla, SEC inaizidi UniBridge kwa wastani katika kazi zote tatu. Uboreshaji mkubwa zaidi uko kwenye NER (Jedwali 1), ambapo SEC inaboresha wastani wa F1 kwa +9.57% (kutoka 37.35% hadi 46.92%). Hii inaangazia manufaa ya urekebishaji teule wa kiwango cha tokeni kwa utambuzi wa huluki. Kwenye kazi ya NLI, SEC inafikia uboreshaji thabiti wa +1.88% kwa wastani, jambo ambalo linatarajiwa kwa kuwa kazi hii inategemea hasa semantiki ya kiwango cha sentensi badala ya marekebisho finyu ya msamiati. SEC inaboresha zaidi utendaji wa uwekaji tagi wa POS kwa +3.45% kwa wastani.

p06-01.png

Jedwali 1: Alama za F1 kwenye lugha 14 lengwa za WikiANN (msingi wa mBERT). Matokeo bora yanaonyeshwa kwa herufi nzito na matokeo ya pili bora yamepigwa mstari.

p06-02.png

Jedwali la 2: Usahihi kwenye lugha lengwa 10 za AmericasNLI (msingi wa mBERT). Matokeo bora yanaonyeshwa kwa herufi nzito na matokeo ya pili bora yamepigwa mstari.

p06-03.png

Jedwali la 3: Usahihi kwenye lugha lengwa 9 za UD (msingi wa mBERT). Matokeo bora yanaonyeshwa kwa herufi nzito na matokeo ya pili bora yamepigwa mstari.

Kwa NER, mafanikio makubwa zaidi yanaonekana katika Kiamhariki (amh) na Kifrisia cha Kaskazini (frr), ambapo huluki zina tabia za kipekee za kilugha. Kidhibiti cha uchache kinasahihisha kwa ufanisi maneno madogo yenye masafa ya chini au yaliyo na mofolojia changamano kikihifadhi yale yaliyopangiliwa vizuri.

Ingawa SEC inaboresha utendaji wa wastani katika kazi zote tatu, tunaona tofauti kubwa katika matokeo ya uwekaji tagi wa POS katika lugha binafsi. SEC inaleta mafanikio makubwa kwa lugha kadhaa, ikiwemo Kiamhari (amh), Kisindhi (sd), na Kisinhala (si), lakini inaonyesha upungufu wa wastani kwa Kisanskriti (sa), Kitagalogi (tl), na Kitatari (tt), k.m., sa inashuka kutoka 12.86% hadi 11.13%, tt kutoka 84.16% hadi 78.42%. Sababu moja ni kwamba Kisanskriti (kinachonyambulika sana) na Kitatari (kinachounganisha viambishi) huzalisha uwakilishi wa maneno madogo uliogawanyika chini ya vitokenishaji vya kawaida; kukiwa na sampuli elfu chache tu za POS zilizo na lebo, makadirio ya mwinuko yenye uchache yanaweza kukosa uthabiti, na kusababisha uharibifu wa mara kwa mara. Sababu nyingine ni kwamba mwingiliano kati ya mwinuko wa kazi na adhabu ya uchache ni nyeti kwa vigezo-kuu kama vile λ<sub>sparse</sub> na kiwango cha kujifunza tofauti. Ingawa thamani zilizochaguliwa hufanya kazi vizuri kwa wastani, lugha zenye uchangamano mkubwa wa kimofolojia zinaweza kufaidika kwa kurekebishwa kwa kila lugha au udhibiti wa kawaida unaobadilika. Kazi ya baadaye inaweza kuchunguza mifumo ya lango au vizingiti vinavyoweza kujifunza kwa kila tokeni ili kudhibiti vyema ukubwa wa marekebisho. Licha ya mabadiliko haya, matokeo ya NER na NLI yanasalia kuwa imara, na uboreshaji wa wastani wa POS unathibitisha ufanisi wa jumla wa SEC.

Pia tunatathmini kwenye XLM-R (matokeo kamili yapo katika Kiambatisho C.2). Kwenye XLM-R, SEC inaboresha NER kwa kiasi (+1.44%) na POS kidogo (+0.31%), lakini inaathiri NLI kidogo (-1.47%). Tunahusisha matokeo haya mchanganyiko na mafunzo ya awali ya lugha nyingi yenye nguvu zaidi ya XLM-R na ugawaji wa tokeni wenye undani zaidi, ambao tayari unapunguza upangaji usio sahihi wa upachikaji. Kwa hivyo, marekebisho ya kuchagua huleta faida ndogo na yanaweza kudhibiti kupita kiasi kwenye kazi za kiwango cha sentensi (NLI). Badala yake, matokeo haya yanafafanua zaidi hali ambapo SEC inafaa zaidi: SEC huleta faida dhahiri wakati upachikaji wa msingi ni dhaifu (kwa mfano, mBERT) huku ikiwa na athari ndogo kwenye miundo mikuu yenye nguvu zaidi.

Ili kutathmini zaidi uthabiti wa maboresho yaliyozingatiwa, tunafanya uchambuzi wa ziada wa kitakwimu. Majaribio ya mbegu tano kwenye POS yanatoa mkengeuko sanifu wa ±0.50 kwenye usahihi wa wastani, huku vipimo vya t vilivyooanishwa kati ya UniBridge na SEC vikionyesha maboresho muhimu kitakwimu kwenye NER (p = 0.0024) na NLI (p = 0.0019). Matokeo ya kina yametolewa katika Kiambatisho C.1.

p07-01.png

Jedwali la 4: Utendaji wa SEC kwenye kazi za NER, NLI na POS kwa majaribio tofauti ya uondoaji vipengele.

## 5.2 Matokeo ya Utafiti wa Uondoaji Vipengele

Jedwali la 4 linalinganisha SEC na vibadala vyake vilivyoondolewa vipengele (matokeo ya kina katika Kiambatisho C.3). Kizuizi cha muundo wa cheo cha chini ndicho kipengele muhimu zaidi: kukiondoa (- cheo cha chini) husababisha kushuka kwa utendaji kwa kiasi kikubwa, hasa kwenye NER na POS (zaidi ya 5% kwa wastani), ilhali NLI inabaki imara zaidi kutokana na asili yake ya kiwango cha sentensi. Kinyume chake, kuondoa uamilishaji teuzi (- L<sub>sparse</sub>) husababisha uharibifu wa wastani lakini thabiti, ikidokeza kwamba uchache unalenga zaidi uwezo wa kusahihisha badala ya kuendesha utendaji peke yake. Uwekaji nanga wa semantiki (- L<sub>KL</sub>) kimsingi hutoa uthabiti, kwani uondoaji wake husababisha uharibifu wa wastani kwenye NER na NLI (1–2%), lakini kushuka kwa kiwango kikubwa kwenye POS (-4.11%). Kwa ujumla, ufanisi wa SEC unatokana na uchache wake wa kuchagua na muundo wa cheo cha chini.

## 5.3 Tathmini ya Ndani ya Upachikaji

Ili kutathmini moja kwa moja ubora wa upachikaji uliojifunza, tunatathmini upatanishi wa semantiki kati ya lugha kwa kutumia jozi za sentensi sambamba. Katika mazingira yenye rasilimali chache, tathmini ya ndani ya ubora wa upachikaji ni changamoto kutokana na ukosefu wa vigezo vya kuaminika vya kiwango cha kileksika. Kwa hiyo, tunachukua ufanano wa kati ya lugha katika kiwango cha sentensi kama kibadala cha vitendo: ikiwa upachikaji umeoanishwa vizuri zaidi, sentensi zenye ulinganifu wa semantiki katika lugha tofauti zinapaswa kuwekwa kwenye uwakilishi wa karibu zaidi katika nafasi ya upachikaji ya pamoja.

Tunafanya uchambuzi huu kwa lugha zile zile 14 zenye rasilimali chache zilizotumika katika majaribio ya NER. Kwa kila lugha, tunaunda seti ya jozi za sentensi za Kiingereza–lugha lengwa (takriban jozi 10–20) kulingana na data ya tathmini.

Kwa kuzingatia sentensi s, tunapata uwakilishi wake h<sub>s</sub> ∈ R<sup>d</sup> kwa kukusanya kwa wastani hali zilizofichwa za safu ya mwisho za kisimbuzi cha Transformer:

p07-02.png

ambapo H ∈ R<sup>L×d</sup> inaashiria mfuatano wa uwakilishi wa vipashio msingi vilivyowekwa muktadha. Kwa kila jozi ya sentensi (s<sub>en</sub>, s<sub>target</sub>), tunakokotoa ufanano wa kosini kati ya h<sub>en</sub> na h<sub>target</sub>.

p07-03.png

Jedwali la 5: Ufanano wa kiwango cha sentensi kati ya lugha kama kiwakilishi cha ubora wa upachikaji.

Kama inavyoonyeshwa katika Jedwali la 5, SEC inaboresha ufanano kati ya lugha katika lugha nyingi, ikiwa na ongezeko la jumla la ufanano wa wastani. Hii inaonyesha kwamba SEC inaongoza kwenye upatanishi bora kati ya sentensi zinazolingana kimaana katika lugha mbalimbali, ikipendekeza ubora ulioboreshwa wa upachikaji. Hasa, mafanikio yanaonekana zaidi katika lugha kadhaa zenye utofauti wa kitipolojia (kwa mfano, ang, frr, km, si), huku kupungua kidogo tu kunakozingatiwa katika idadi ndogo ya matukio. Kwa ujumla, matokeo haya yanatoa ushahidi wa ziada kwamba SEC inaboresha ubora wa uwakilishi kati ya lugha.

## 5.4 Uchambuzi wa Kichunguzi kwa Kiwango cha Vipashio

Sehemu hii inachunguza kama SEC inatimiza lengo lake la kubuni la kugawa uwezo wa kusahihisha upachikaji kwa kuchagua, yaani, kukazia kipengele cha kusahihisha ∆e kwenye vipashio msingi ambavyo ni vigumu zaidi kupatanisha chini ya urekebishaji wa lugha sare, badala ya kusambaza masasisho kwa usawa katika msamiati wote.

Ili kutambua vipashio msingi ambavyo vina uwezekano mkubwa wa kuhitaji kusahihishwa kwa uwazi, tunaanzisha uchunguzi wa kiwango cha uwakilishi ambao unanasa tofauti kati ya upachikaji tuli wa kipashio msingi na matumizi yake ya kimuktadha. Hasa, kwa kila kipashio msingi w, acha e(w) iashirie upachikaji wake tuli uliopatikana kutoka kwenye safu ya upachikaji baada ya urekebishaji mahususi wa lugha. Kwa kuzingatia muktadha wa pembejeo, e(w) inaenezwa kupitia safu za Transformer ili kutoa uwakilishi uliowekwa katika muktadha h<sub>ctx</sub>(w) kwenye safu ya mwisho. Tunapima tofauti yao kama:

p08-02.png

p08-01.png

Kielelezo 3: Kiwango cha uamilishaji wa ∆e katika vipashio msingi vilivyopangwa kwa CtxGap (Chini/Kati/Juu) kwa lugha tano wakilishi (amh, crh, eml, km, so). Vipashio msingi vyenye ugumu wa juu wa upatanishi (Kati/Juu) hupokea masahihisho mara nyingi zaidi kuliko vile vilivyopangiliwa vizuri (Chini).

ingawa e(w) na h<sub>ctx</sub>(w) zinakaa katika hatua tofauti za uchakataji, tofauti yao inatoa kiwakilishi cha vitendo cha ugumu wa urekebishaji wa kimuktadha. Kimantiki, ikiwa kipashio msingi kinahitaji kurekebishwa kwa upana zaidi katika miktadha tofauti, inamaanisha kuwa kipashio msingi hicho ni kigumu zaidi kupatanisha katika hali za kawaida.

Kulingana na alama hii, tunagawanya vipashio msingi katika vikundi vitatu (Chini, Kati, na Juu) kulingana na ugumu wao wa upatanishaji, na kuchambua jinsi SEC inavyogawa uwezo wa kusahihisha katika vikundi hivi. Hasa, tunapima kiwango cha uamilishaji cha kipengele cha kusahihisha ∆e. Kama inavyoonyeshwa kwenye Kielelezo 3, vipashio msingi katika vikundi vya Kati na Juu vinaonyesha kwa uthabiti viwango vya juu vya uamilishaji na ukubwa mkubwa wa kusahihisha katika lugha zote, huku vipashio msingi katika kundi la Chini vikiamilishwa mara chache. Matokeo ya kina zaidi ya majaribio yanaweza kupatikana katika Kiambatisho C.4. Matokeo haya yanaonyesha kuwa SEC inakusanya masahihisho ya upachikaji kwenye vipashio msingi vyenye ugumu wa juu wa upatanishaji, badala ya kurekebisha nafasi ya upachikaji kwa usawa.

## 5.5 Mkusanyiko wa Masahihisho ya Upachikaji

Ili kuthibitisha kama SEC kweli inafanya masahihisho ya upachikaji ya kuchagua, tunachambua jinsi vekta za kurekebisha zilizojifunza ∆e zinavyosambazwa katika msamiati wote.

p08-03.png

Kielelezo 4: Usambazaji limbikizi wa nguvu ya urekebishaji wa upachikaji. Katika lugha mwakilishi, asilimia 20 ya juu ya vipashio msingi huchangia zaidi ya asilimia 70 ya jumla ya nguvu ya urekebishaji.

Kwa kila kipashio msingi w, tunakokotoa nomu ya ℓ<sub>2</sub> ya vekta yake ya urekebishaji ∆e(w), na kutumia nomu yake ya mraba ∥∆e(w)∥<sup>2</sup><sub>2</sub> kama kipimo cha nguvu ya urekebishaji. Kisha vipashio hupangwa kwa ukubwa wavyo wa kurekebisha. Kwa lugha kadhaa mwakilishi, tunaonyesha usambazaji limbikizi wa nguvu ya urekebishaji, ambapo mhimili wa x unalingana na asilimia k ya juu ya vipashio msingi na mhimili wa y unawakilisha uwiano wa jumla ya nguvu ya urekebishaji inayochangiwa na vipashio msingi hivi. Kama inavyoonyeshwa katika Kielelezo 4, muundo wazi wa mkusanyiko unajitokeza: asilimia 20 ya juu ya vipashio msingi huchangia zaidi ya asilimia 70 ya jumla ya nguvu ya urekebishaji katika lugha zote.

Matokeo haya yanaonyesha kuwa SEC inakusanya urekebishaji wake mwingi kwenye kikundi kidogo cha vipashio msingi muhimu, huku ikifanya marekebisho madogo tu kwa vipashio msingi vingi.

## 5.6 Ukubwa wa Masasisho Unaodhibitiwa

Kama inavyoonyeshwa katika Sehemu 5.4 na 5.5, SEC inapeana kwa upendeleo nguvu yake ya urekebishaji kwa vipashio msingi vilivyopangiliwa vibaya, na kusababisha masasisho yaliyokolea sana. Hata hivyo, uteuzi pekee hauhakikishi kwamba vipashio msingi vilivyopangiliwa vizuri haviathiriwi. Kwa hiyo, swali la ziada linajitokeza: je, SEC inaepuka masasisho yasiyo ya lazima kwa vipashio msingi ambavyo tayari vimepangiliwa vizuri? Ili kujibu swali hili, tunalinganisha ukubwa wa jumla wa masasisho ya upachikaji yanayosababishwa na urekebishaji wa kawaida wa lugha nyingi na SEC kwenye vipashio msingi vilivyopangiliwa vizuri. Kwa kila kipashio msingi w, tunapima mabadiliko yake ya upachikaji ikilinganishwa na nomu ya ℓ<sub>2</sub> ya uanzishaji ulioshirikiwa. Tunaripoti wastani na mkengeuko wa kawaida wa ukubwa wa masasisho kwa kila lugha.

p09-01.png

Kielelezo 5: Usambazaji wa masasisho ya upachikaji ∥∆e(w)∥<sub>2</sub> kwa vipashio msingi vilivyopangiliwa vizuri. Ikilinganishwa na urekebishaji wa kawaida, masasisho ya SEC ni madogo mara kwa mara na yamejikita zaidi.

p09-02.png

Jedwali 6: Wastani wa nomu ya ℓ<sub>2</sub> ya ukubwa wa masasisho ya upachikaji (∥∆E∥<sub>2</sub>) chini ya vipashio msingi vilivyopangiliwa vizuri, ukilinganisha urekebishaji wa kawaida mahususi kwa lugha (Std. Adapt.) na SEC katika lugha tano.

Katika lugha tano za uwakilishi zilizoonyeshwa kwenye Jedwali 6, SEC inatoa masasisho ya wastani ya upachikaji madogo kuliko uboreshaji wa kawaida, ikiwa na uwiano wa upunguzaji kuanzia 19.0% hadi 38.0%. Matokeo ya kina zaidi ya majaribio yanaweza kupatikana katika Kiambatisho C.6. Zaidi ya takwimu zilizojumlishwa, Kielelezo 5 kinaonyesha usambazaji wa ukubwa wa masasisho kwa vipashio msingi vilivyopangiliwa vizuri. Hasa, SEC inaonyesha ukubwa wa chini wa umediani na usambazaji ulioshikamana zaidi, ikionyesha kwamba masasisho makubwa yasiyo ya lazima yanakandamizwa kwa ufanisi. Upunguzaji huu unalingana na tabia ya urekebishaji wa kuchagua iliyozingatiwa katika Sehemu za 5.4 na 5.5. Kwa pamoja, uchambuzi huu unabainisha mkakati wa kusasisha wa SEC: wakati vipashio msingi vigumu vinapokea masahihisho yaliyolengwa, vipashio msingi vilivyopangiliwa vizuri vinahifadhiwa kwa kiasi kikubwa. Tofauti na urekebishaji wa kawaida wa lugha nyingi, ambao unasambaza masasisho kwa usawa katika msamiati, SEC inazuia kwa uwazi mabadiliko yasiyo ya lazima na yanayorudiwa, na kufanikisha urekebishaji wa upachikaji uliolengwa zaidi na wenye nidhamu.

## 6 Hitimisho

Katika kazi hii, tulianzisha SEC, mfumo wa urekebishaji wa upachikaji wa kuchagua kwa ajili ya uhamishaji kati ya lugha katika lugha zenye rasilimali chache. Kupitia urekebishaji wa kiwango cha chini usio na msongamano katika kiwango cha upachikaji, SEC inaboresha kwa kuchagua vipashio msingi vigumu kupangilia kimaana huku ikihifadhi uwakilishi ulio tayari kupangiliwa.

Matokeo ya majaribio katika vigezo vingi vya rasilimali chache yanaonyesha kuwa urekebishaji sare wa upachikaji mara nyingi si bora, kwani ugumu wa upatanishi hutofautiana kwa kiasi kikubwa baina ya vipashio msingi. Kwa kukaza uwezo wa urekebishaji kwenye vipashio msingi vilivyopangiliwa vibaya, SEC inafikia maboresho thabiti katika kazi na lugha mbalimbali kwa gharama ndogo ya vigezo.

Kwa mapana zaidi, matokeo yetu yanapendekeza kuwa uteuzi katika kiwango cha kipashio msingi ni kipengele muhimu lakini ambacho hakijachunguzwa vya kutosha katika urekebishaji wa upachikaji kati ya lugha. Tunatumai mtazamo huu unahimiza utafiti wa baadaye kuhusu mifumo ya uhamishaji inayobadilika zaidi na inayozingatia upatanishi kwa ajili ya uundaji wa lugha nyingi wenye rasilimali chache.

## Mapungufu

Ingawa SEC inaboresha mara kwa mara uhamishaji kati ya lugha katika mazingira ya rasilimali chache, vikwazo kadhaa vinasalia. Kwanza, ufanisi wa urekebishaji teule wa upachikaji unatofautiana katika miundo msingi iliyofunzwa awali. Hasa, tunaona mafanikio madogo kwenye modeli kama vile XLM-R, ambayo mafunzo yake ya awali ya lugha nyingi yenye nguvu zaidi na msamiati mkubwa wa sehemu ndogo za maneno huenda tayari yanapunguza sehemu ya tatizo la upangiliaji mbaya wa upachikaji. Hii inapendekeza kuwa faida ya urekebishaji katika kiwango cha kipashio msingi inategemea kwa kiasi fulani muundo msingi wa kigawanyaji vipashio na nafasi ya upachikaji.

Pili, SEC inaleta mwingiliano wa ziada kati ya lengo la kazi na kipengele cha udhibiti wa uchache. Kivitendo, usawa kati ya ishara hizi mbili unaweza kuathiriwa na vigezo vya juu kama vile λ<sub>sparse</sub> na kiwango cha kujifunza tofauti, hasa kwa lugha zenye mofolojia tajiri au zilizogawanyika sana. Ingawa usanidi wa pamoja hufanya kazi vizuri kwa jumla, lugha fulani zinaweza kufaidika kutokana na udhibiti wa uchache unaobadilika zaidi au mikakati ya kurekebisha inayozingatia lugha mahususi.

Kazi ya baadaye inaweza kuchunguza mifumo ya udhibiti inayobadilika au vizingiti vya kujifunza kwa kila tokeni ili kuboresha zaidi uthabiti na uwezo wa kupanuka wa urekebishaji wa upachikaji wa kuchagua.

## Shukrani

Kazi hii inaungwa mkono na Wakfu wa Kitaifa wa Sayansi Asilia wa China (Na. 62406151, Na. 62607054).

## Maelezo

∗ Mwandishi anayewasiliana.

1 Msimbo unapatikana kwenye https://github.com/NLPioneer/SEC-EMNLP26

2 https://huggingface.co/datasets/graelo/wikipedia

## Marejeo

Stef Accou and Wessel Poelman. 2026. TIPA: Typologically informed parameter aggregation. In Findings of the Association for Computational Linguistics: EACL 2026, pages 2253–2267, Rabat, Morocco. Association for Computational Linguistics.

Pavel Chizhov, Catherine Arnett, Elizaveta Korotkova, and Ivan P. Yamshchikov. 2024. BPE gets picky: Efficient vocabulary refinement during tokenizer training. In Proceedings of the 2024 Conference on Empirical Methods in Natural Language Processing, pages 16587–16604, Miami, Florida, USA. Association for Computational Linguistics.

Alexis Conneau, Kartikay Khandelwal, Naman Goyal, Vishrav Chaudhary, Guillaume Wenzek, Francisco Guzmán, Edouard Grave, Myle Ott, Luke Zettlemoyer, and Veselin Stoyanov. 2020. Unsupervised cross-lingual representation learning at scale. In Proceedings of the 58th Annual Meeting of the Association for Computational Linguistics, pages 8440–8451, Online. Association for Computational Linguistics.

Alexis Conneau, Ruty Rinott, Guillaume Lample, Adina Williams, Samuel Bowman, Holger Schwenk, and Veselin Stoyanov. 2018. XNLI: Evaluating cross-lingual sentence representations. In Proceedings of the 2018 Conference on Empirical Methods in Natural Language Processing, pages 2475–2485, Brussels, Belgium. Association for Computational Linguistics.

Ning Ding, Xingtai Lv, Qiaosen Wang, Yulin Chen, Bowen Zhou, Zhiyuan Liu, and Maosong Sun. 2023. Sparse low-rank adaptation of pre-trained language models. In Proceedings of the 2023 Conference on Empirical Methods in Natural Language Processing, pages 4133–4145, Singapore. Association for Computational Linguistics.

Konstantin Dobler and Gerard de Melo. 2023. FOCUS: Effective embedding initialization for monolingual specialization of multilingual models. In Proceedings of the 2023 Conference on Empirical Methods in Natural Language Processing, pages 13440–13454, Singapore. Association for Computational Linguistics.

Abteen Ebrahimi, Manuel Mager, Arturo Oncevay, Vishrav Chaudhary, Luis Chiruzzo, Angela Fan, John Ortega, Ricardo Ramos, Annette Rios, Ivan Vladimir Meza Ruiz, Gustavo Giménez-Lugo, Elisabeth Mager, Graham Neubig, Alexis Palmer, Rolando Coto-Solano, Thang Vu, and Katharina Kann. 2022. AmericasNLI: Evaluating zero-shot natural language understanding of pretrained multilingual models in truly low-resource languages. In Proceedings of the 60th Annual Meeting of the Association for Computational Linguistics (Volume 1: Long Papers), pages 6279–6299, Dublin, Ireland. Association for Computational Linguistics.

Daniil Gurgurov, Tanja Baeumel, Josef van Genabith, and Simon Ostermann. 2025. Sparse subnetwork enhancement for underrepresented languages in large language models. Preprint, arXiv:2510.13580.

Andi Han, Jiaxiang Li, Wei Huang, Mingyi Hong, Akiko Takeda, Pratik Kumar Jawanpuria, and Bamdev Mishra. 2024. Sltrain: a sparse plus low rank approach for parameter and memory efficient pretraining. Advances in Neural Information Processing Systems, 37:118267–118295.

Neil Houlsby, Andrei Giurgiu, Stanislaw Jastrzebski, Bruna Morrone, Quentin De Laroussilhe, Andrea Gesmundo, Mona Attariyan, and Sylvain Gelly. 2019. Parameter-efficient transfer learning for NLP. In Proceedings of the 36th International Conference on Machine Learning, volume 97 of Proceedings of Machine Learning Research, pages 2790–2799. PMLR.

Edward J Hu, yelong shen, Phillip Wallis, Zeyuan Allen-Zhu, Yuanzhi Li, Shean Wang, Lu Wang, and Weizhu Chen. 2022. LoRA: Low-rank adaptation of large language models. In International Conference on Learning Representations.

Pratik Joshi, Sebastin Santy, Amar Budhiraja, Kalika Bali, and Monojit Choudhury. 2020. The state and fate of linguistic diversity and inclusion in the NLP world. In Proceedings of the 58th Annual Meeting of the Association for Computational Linguistics, pages 6282–6293, Online. Association for Computational Linguistics.

Sander Land and Max Bartolo. 2024. Fishing for magikarp: Automatically detecting under-trained tokens in large language models. In Proceedings of the 2024 Conference on Empirical Methods in Natural Language Processing, pages 11631–11646, Miami, Florida, USA. Association for Computational Linguistics.

Anne Lauscher, Vinit Ravishankar, Ivan Vulić, and Goran Glavaš. 2020. From zero to hero: On the limitations of zero-shot language transfer with multilingual Transformers. In Proceedings of the 2020 Conference on Empirical Methods in Natural Language Processing (EMNLP), pages 4483–4499, Online. Association for Computational Linguistics.

Yihong Liu, Peiqin Lin, Mingyang Wang, and Hinrich Schuetze. 2024. OFA: A framework of initializing unseen subword embeddings for efficient large-scale multilingual continued pretraining. In Findings of the Association for Computational Linguistics: NAACL 2024, pages 1067–1097, Mexico City, Mexico. Association for Computational Linguistics.

Manuel Mager, Arturo Oncevay, Abteen Ebrahimi, John Ortega, Annette Rios, Angela Fan, Ximena Gutierrez-Vasques, Luis Chiruzzo, Gustavo Giménez-Lugo, Ricardo Ramos, Ivan Vladimir Meza Ruiz, Rolando Coto-Solano, Alexis Palmer, Elisabeth Mager-Hois, Vishrav Chaudhary, Graham Neubig, Ngoc Thang Vu, and Katharina Kann. 2021. Findings of the AmericasNLP 2021 shared task on open machine translation for indigenous languages of the Americas. In Proceedings of the First Workshop on Natural Language Processing for Indigenous Languages of the Americas, pages 202–217, Online. Association for Computational Linguistics.

Benjamin Minixhofer, Fabian Paischer, and Navid Rekabsaz. 2022. WECHSEL: Effective initialization of subword embeddings for cross-lingual transfer of monolingual language models. In Proceedings of the 2022 Conference of the North American Chapter of the Association for Computational Linguistics: Human Language Technologies, pages 3992–4006, Seattle, United States. Association for Computational Linguistics.

Benjamin Minixhofer, Edoardo Maria Ponti, and Ivan Vulić. 2024. Zero-shot tokenizer transfer. Advances in Neural Information Processing Systems, 37:46791–46818.

Joakim Nivre, Marie-Catherine de Marneffe, Filip Ginter, Yoav Goldberg, Jan Hajič, Christopher D. Manning, Ryan McDonald, Slav Petrov, Sampo Pyysalo, Natalia Silveira, Reut Tsarfaty, and Daniel Zeman. 2016. Universal Dependencies v1: A multilingual treebank collection. In Proceedings of the Tenth International Conference on Language Resources and Evaluation (LREC'16), pages 1659–1666, Portorož, Slovenia. European Language Resources Association (ELRA).

Khumaisa Nur'aini, Ayu Purwarianti, Alham Fikri Aji, and Derry Wijaya. 2026. Beyond transfer accuracy: Faithful circuits for controlled low-resource adaptation. Preprint, arXiv:2601.08146.

Enes Özeren, Yihong Liu, and Hinrich Schuetze. 2025. HYPEROFA: Expanding LLM vocabulary to new languages via hypernetwork-based embedding initialization. In Proceedings of the 63rd Annual Meeting of the Association for Computational Linguistics (Volume 4: Student Research Workshop), pages 79–96, Vienna, Austria. Association for Computational Linguistics.

Aleksandar Petrov, Emanuele La Malfa, Philip Torr, and Adel Bibi. 2023. Language model tokenizers introduce unfairness between languages. In Advances in Neural Information Processing Systems, volume 36, pages 36963–36990. Curran Associates, Inc.

Jonas Pfeiffer, Ivan Vulić, Iryna Gurevych, and Sebastian Ruder. 2020. MAD-X: An Adapter-Based Framework for Multi-Task Cross-Lingual Transfer. In Proceedings of the 2020 Conference on Empirical Methods in Natural Language Processing (EMNLP), pages 7654–7673, Online. Association for Computational Linguistics.

Trinh Pham, Khoi Le, and Anh Tuan Luu. 2024. UniBridge: A unified approach to cross-lingual transfer learning for low-resource languages. In Proceedings of the 62nd Annual Meeting of the Association for Computational Linguistics (Volume 1: Long Papers), pages 3168–3184, Bangkok, Thailand. Association for Computational Linguistics.

Telmo Pires, Eva Schlinger, and Dan Garrette. 2019. How multilingual is multilingual BERT? In Proceedings of the 57th Annual Meeting of the Association for Computational Linguistics, pages 4996–5001, Florence, Italy. Association for Computational Linguistics.

Afshin Rahimi, Yuan Li, and Trevor Cohn. 2019. Massively multilingual transfer for NER. In Proceedings of the 57th Annual Meeting of the Association for Computational Linguistics, pages 151–164, Florence, Italy. Association for Computational Linguistics.

François Remy, Pieter Delobelle, Hayastan Avetisyan, Alfiya Khabibullina, Miryam de Lhoneux, and Thomas Demeester. 2024. Trans-tokenization and cross-lingual vocabulary transfers: Language adaptation of LLMs for low-resource NLP. In First Conference on Language Modeling.

Phillip Rust, Jonas Pfeiffer, Ivan Vulić, Sebastian Ruder, and Iryna Gurevych. 2021. How good is your tokenizer? on the monolingual performance of multilingual language models. In Proceedings of the 59th Annual Meeting of the Association for Computational Linguistics and the 11th International Joint Conference on Natural Language Processing (Volume 1: Long Papers), pages 3118–3135, Online. Association for Computational Linguistics.

Haruki Sakajo, Yusuke Ide, Justin Vasselli, Yusuke Sakai, Yingtao Tian, Hidetaka Kamigaito, and Taro Watanabe. 2025. Dictionaries to the rescue: Cross-lingual vocabulary transfer for low-resource languages using bilingual dictionaries. In Findings of the Association for Computational Linguistics: ACL 2025, pages 25963–25976, Vienna, Austria. Association for Computational Linguistics.

Diogo Tavares, David Semedo, Alexander Rudnicky, and Joao Magalhaes. 2025. Language models can be efficiently steered via minimal embedding layer transformations. In Proceedings of the 2025 Conference on Empirical Methods in Natural Language Processing, pages 22949–22967, Suzhou, China. Association for Computational Linguistics.

Hailay Kidu Teklehaymanot, Dren Fazlija, and Wolfgang Nejdl. 2026. LGSE: Lexically grounded subword embedding initialization for low-resource language adaptation. In Proceedings of the Fifteenth Language Resources and Evaluation Conference, pages 10341–10352, Palma de Mallorca, Spain. ELRA Language Resource Association.

Daan van Esch, Tamar Lucassen, Sebastian Ruder, Isaac Caswell, and Clara Rivera. 2022. Writing system and speaker metadata for 2,800+ language varieties. In Proceedings of the Thirteenth Language Resources and Evaluation Conference, pages 5035–5046, Marseille, France. European Language Resources Association.

Atsuki Yamaguchi, Aline Villavicencio, and Nikolaos Aletras. 2024. An empirical study on cross-lingual vocabulary adaptation for efficient language model inference. In Findings of the Association for Computational Linguistics: EMNLP 2024, pages 6760–6785, Miami, Florida, USA. Association for Computational Linguistics.

Ming Yuan and Yi Lin. 2006. Model selection and estimation in regression with grouped variables. Journal of the Royal Statistical Society Series B: Statistical Methodology, 68(1):49–67.

Zhong Zhang, Bang Liu, and Junming Shao. 2023. Fine-tuning happens in tiny subspaces: Exploring intrinsic task-specific subspaces of pre-trained language models. In Proceedings of the 61st Annual Meeting of the Association for Computational Linguistics (Volume 1: Long Papers), pages 1701–1713, Toronto, Canada. Association for Computational Linguistics.

## A Vigezo vya Juu na Maelezo ya Mafunzo

Majaribio yote yanafanywa kwenye GPU za NVIDIA RTX A6000. Muda wa mafunzo hutofautiana kulingana na lugha na kazi; lugha moja kwa kawaida huchukua kati ya saa 0.5 hadi 2. Tunawasilisha vigezo-kuu vya mafunzo na makisio kwa SEC na usanidi wote wa misingi ya ulinganisho katika Jedwali 7–11.

p12-01.png

Jedwali 7: Kigezo cha juu cha mchakato wa kutafuta ukubwa wa msamiati.

p12-02.png

Jedwali la 8: Kigezo-kuu cha hatua ya uanzishaji wa upachikaji.

p12-03.png

Jedwali 9: Usanidi wa uboreshaji wa LM zilizofunzwa awali kwenye kazi ya chanzo ya mkondo wa chini na uhamishaji bila mifano hadi lugha lengwa.

p12-04.png

Jedwali 10: Vigezo vya juu vya urekebishaji wa lugha. Vipimo vya adapta hupunguzwa kwa kipengele cha upunguzaji, huku viwango vya ujifunzaji vikirekebishwa kibinafsi kwa kila lugha ili kuzingatia uwakilishi tofauti katika LM iliyofunzwa awali.

p12-05.png

Jedwali 11: Vigezo-kuu kwa urekebishaji wa kazi. Kwa kuwa lugha hazina uwakilishi sawa katika LM zilizojifunza mapema, tunatumia viwango vya kujifunza maalum kwa kila lugha ili kupata urekebishaji bora.

## B Mjadala wa Ziada

## B.1 Kwa nini kulenga lugha zenye rasilimali chache?

Ingawa SEC kitaalamu inaweza kutumika kwa lugha yoyote, tunaiweka hasa katika mazingira ya rasilimali chache kwa sababu changamoto inazoshughulikia zinajitokeza zaidi hapo.

Katika lugha zenye rasilimali nyingi, kiasi kikubwa cha data mahususi kwa kazi huruhusu uboreshaji wa kawaida kurekebisha hatua kwa hatua upachikaji wa vipashio msingi kupitia ishara za kutosha za mwinuko. Hata hivyo, katika lugha zenye rasilimali chache (LRLs), masuala mawili yanajitokeza:

Upachikaji uliofunzwa awali mara nyingi unaonyesha upotovu wa kimfumo wa semantiki kutokana na mfiduo mdogo wa mafunzo ya awali.

Data ya kazi inayopatikana ni ndogo sana kuweza kufanya kwa usalama masasisho ya upachikaji yasiyo na vikwazo bila ufaafu kupita kiasi au kupotosha uwakilishi ulioanzishwa vizuri.

SEC imeundwa hasa kwa mazingira haya. Kwa kutenganisha upachikaji kuwa kijenzi cha msingi kilichoanzishwa na mabaki ya kiwango cha chini yanayoweza kujifunza, na kusisitiza uchache wa kiwango cha kipashio msingi kupitia udhibiti wa group-lasso, SEC huwezesha masahihisho yanayodhibitiwa na ya kuchagua. Ni vipashio msingi tu vinavyoonyesha tofauti kubwa ya kimuktadha ndivyo hupokea masasisho, huku upachikaji thabiti ukibaki bila kuguswa.

Algoriti 1 Utaratibu wa mafunzo wa SEC

p13-01.png

Utaratibu huu wa kusahihisha una manufaa hasa wakati data za mafunzo ni chache, kwani huzuia mabadiliko ya jumla yasiyo ya lazima katika nafasi ya upachikaji.

## B.2 Uchaguzi wa kipimo cha cheo cha chini

Hatudhani kuwa r = 8 ni bora kwa wote katika lugha zenye sifa tofauti za kimofolojia au za kimaandishi. Kwa hakika, uchaguzi wa cheo ni wa kijarabati badala ya kufungamana kinadharia na sifa mahususi za kiisimu.

Katika majaribio ya awali, awali tulianzisha vekta ya mabaki ya kipimo kamili (yaani, kipimo sawa na upachikaji asilia wa kipashio msingi). Ingawa hii iliboresha utendaji, haikuwa wazi kama mafanikio yalitokana na urekebishaji wa kuchagua au tu kutokana na ongezeko la uwezo wa vigezo. Ili kudhibiti vyema uwezo wa modeli na kutenga athari za urekebishaji ulio na muundo, tulitumia uparametishaji wa cheo cha chini.

Tulifanya uchunguzi wa vigezo vya juu juu ya r ∈ {4, 6, 8, 10, 12, 14, 16}. Katika lugha na kazi mbalimbali, r = 8 ilitoa utendaji bora wa wastani, ikitoa uwiano mzuri kati ya uwezo wa kujieleza na udhibiti wa kawaida. Vyeo vidogo vilipunguza uwezo wa kurekebisha, wakati vyeo vikubwa vilileta ufaafu kupita kiasi kidogo katika mazingira yenye rasilimali chache. Kwa madhumuni ya kielelezo, Jedwali la 12 linaripoti matokeo kwenye kazi ya NER kwa kutumia mBERT kama msingi; uchunguzi sawia kwenye XLM-R na katika kazi nyingine (POS, NLI) ulipendelea r = 8 pia, ambayo kwa hiyo tunaikubali kwa usawa katika majaribio yote.

Hivyo, r = 8 inapaswa kueleweka kama thamani ya maelewano iliyochaguliwa kwa nguvu za kijarabati badala ya kuwa kipengele kisichobadilika kinachochochewa na isimu.

p13-02.png

Jedwali la 12: Matokeo ya alama ya F1 kwenye kazi ya NER na mBERT katika thamani tofauti za r. Utendaji bora unafikiwa kwa r = 8.

## B.3 Mipangilio ya rasilimali chache mno

Ili kutathmini uthabiti wa SEC kwa korasi ndogo za urekebishaji, tunachukua sampuli ndogo ya data ya lugha moja ya lugha lengwa hadi sentensi 1K na 3K kwa lugha zilizochaguliwa. Jedwali 13 linaripoti utendaji wa mkondo chini chini ya mipangilio hii ya data iliyopunguzwa. Matokeo yanaonyesha kwamba SEC inadumisha maboresho juu ya msingi hata kwa data ndogo sana, ingawa faida ni ndogo kwa kawaida ikilinganishwa na kutumia korasi kamili. Hii inaonyesha ufanisi wa mbinu hiyo katika hali za rasilimali chache.

## C Majaribio Zaidi na Utafiti wa Uondoaji Vipengele

## C.1 Uchambuzi wa Umuhimu wa Takwimu

Ili kutathmini zaidi uthabiti, tulirudia majaribio ya POS kwa mbegu tano za nasibu baada ya majaribio makuu chini ya usanidi uliowekwa; wastani na mkengeuko wa kawaida unaripotiwa katika Jedwali la 14 (thamani za kila lugha zinaweza kutofautiana na majedwali makuu). Kwa NER na NLI, tunafanya majaribio ya t yaliyooanishwa kati ya UniBridge na SEC katika lugha zote lengwa (tazama Jedwali 15).

## C.2 Utendaji wa SEC kwenye XLM-R

Ili kutathmini zaidi ufanisi wa mbinu yetu ya SEC iliyopendekezwa, tunafanya majaribio ya ziada kwa kuitumia kwenye msingi wa XLM-R. Tuligundua kuwa FOCUS inafanya vibaya kwenye XLM-R na kwa hivyo hatuijumuishii katika ulinganisho. Matokeo ya kina ya SEC kwenye XLM-R yanawasilishwa katika Jedwali 16, Jedwali 17 na Jedwali 18.

p14-01.png

Jedwali 13: Alama za F1 kwenye lugha 14 lengwa za WikiANN zenye viwango tofauti vya data ya kurekebisha ya lugha moja kwa kutumia mBERT kama msingi. Matokeo bora yanaonyeshwa kwa herufi nzito.

p14-02.png

Jedwali 14: Tathmini ya mbegu tano ya SEC kwenye kazi ya POS kwa kutumia mBERT. Wastani na mkengeuko wa kawaida vinaripotiwa kwa mbegu tano za nasibu.

p14-03.png

Jedwali 15: Matokeo ya jaribio la t yaliyooanishwa yakilinganisha UniBridge na SEC katika lugha lengwa.

## C.3 Utafiti wa Kina wa Uondoaji wa SEC kwenye mBERT

Tunafanya zaidi uchunguzi wa uondoaji vipengele ili kuchanganua michango binafsi ya vipengele vya SEC inapotumika kwa mBERT. Matokeo yanaonyeshwa katika Jedwali 19, Jedwali 20 na Jedwali 21.

## C.4 Takwimu za Ugumu wa Upatanishi katika Kiwango cha Vipashio

Ili kuchunguza kama SEC inarekebisha kwa kuchagua vipashio msingi vilivyosawazishwa vibaya, tulichanganua takwimu za uamilishaji wa ∆e katika vikundi vitatu vilivyopotoshwa. Matokeo ya kina kwa lugha zote 14 yanaonyeshwa katika Jedwali 22.

## C.5 Takwimu za Nguvu ya Marekebisho ya Vipashio Msingi vya Juu

Kiambatisho hiki kinaripoti mchango wa asilimia 20 ya juu ya vipashio msingi kwa jumla ya nguvu ya marekebisho ya upachikaji kwa lugha zote, sanjari na uchanganuzi katika §5.5. Matokeo yamefupishwa katika Jedwali 23.

## C.6 Takwimu za Ukubwa wa Sasisho Iliyodhibitiwa

Kiambatisho hiki kinawasilisha matokeo ya kiasi kwa uchanganuzi wa ukubwa wa usasishaji katika §5.6. Jedwali 24 linaripoti wastani wa ukubwa wa usasishaji ∥∆E∥<sub>2</sub> kwenye vipashio msingi vilivyopangiliwa vizuri katika lugha zote, huku Jedwali 25 likitoa mikengeuko ya kawaida inayolingana. Kwa pamoja, matokeo haya yanaonyesha kuwa SEC inakandamiza usasishaji usio wa lazima kwenye vipashio msingi vilivyopangiliwa vizuri huku ikihifadhi masahihisho yaliyolengwa kwa vipashio msingi vigumu.

## C.7 Tathmini ya LLM ya Kifumbuzi Pekee

SEC inafikia wastani wa utendaji wa juu kuliko UniBridge na FOCUS kwenye Qwen2.5-3B. Hasa, wastani wa alama za NER huongezeka kutoka 4.75 kwa UniBridge hadi 11.67 kwa SEC, huku wastani wa usahihi wa POS ukiongezeka kutoka 22.18 hadi 30.33 (angalia Jedwali 26 na Jedwali 27). Matokeo haya yanatoa ushahidi wa ziada kwamba urekebishaji wa upachikaji wa kuchagua unajumlisha zaidi ya PLM za lugha nyingi za kisimbaji pekee hadi kwenye usanifu wa kifumbuzi pekee.

p15-01.png

Jedwali la 16: Alama za F1 kwenye lugha 14 lengwa za WikiANN (msingi wa XLM-R). Matokeo bora yanaonyeshwa kwa herufi nzito na matokeo ya pili bora yamepigwa mstari.

p15-02.png

Jedwali la 17: Usahihi kwenye lugha 10 lengwa za AmericasNLI (msingi wa XLM-R). Matokeo bora yanaonyeshwa kwa herufi nzito na matokeo ya pili bora yamepigwa mstari.

p15-03.png

Jedwali la 18: Usahihi kwenye lugha 9 lengwa za UD (msingi wa XLM-R). Matokeo bora yanaonyeshwa kwa herufi nzito na matokeo ya pili bora yamepigwa mstari.

p15-04.png

Jedwali la 19: Matokeo ya alama ya F1 kwa SEC na vibadala vyake vilivyoondolewa sehemu kwa kutumia mBERT kama msingi yanaripotiwa kwenye WikiANN katika lugha 14 zenye rasilimali chache. Matokeo bora yanaonyeshwa kwa herufi nzito na matokeo ya pili bora yamepigwa mstari.

p15-05.png

Jedwali la 20: Matokeo ya usahihi kwa SEC na vibadala vyake vilivyoondolewa sehemu kwa kutumia mBERT kama msingi yanaripotiwa kwenye AmericasNLI katika lugha 10 zenye rasilimali chache. Matokeo bora yanaonyeshwa kwa herufi nzito na matokeo ya pili bora yamepigwa mstari.

p15-06.png

Jedwali la 21: Matokeo ya usahihi kwa SEC na vibadala vyake vilivyoondolewa sehemu kwa kutumia mBERT kama msingi yanaripotiwa kwenye seti ya data ya UD katika lugha 9 zenye rasilimali chache. Matokeo bora yanaonyeshwa kwa herufi nzito na matokeo ya pili bora yamepigwa mstari.

p16-01.png

Jedwali la 22: Viwango vya uamilishaji vya ∆e kwa lugha 14 zenye rasilimali chache, huku vipashio msingi vikiwa vimepangwa katika vikundi vya ugumu wa upatanishi wa chini, wa kati, na wa juu kama inavyopimwa kwa tofauti ya kimuktadha (CtxGap).

p16-02.png

Jedwali la 23: Mchango wa vipashio msingi vya juu vya 20% kwa jumla ya nguvu ya marekebisho ya upachikaji katika lugha zote.

p16-03.png

Jedwali la 24: Wastani wa nomu ya ℓ<sub>2</sub> ya ukubwa wa masasisho ya upachikaji (∥∆E∥<sub>2</sub>) kwenye vipashio msingi vilivyopangiliwa vizuri chini ya urekebishaji wa kawaida wa lugha mahususi na SEC. Upunguzaji unakokotolewa kwa kuzingatia thamani za wastani; thamani hasi zinaonyesha ongezeko la ukubwa wa sasisho chini ya SEC.

p16-04.png

Jedwali la 25: Mkengeuko wa kawaida wa ukubwa wa masasisho ya upachikaji (∥∆E∥<sub>2</sub>) kwenye vipashio msingi vilivyopangiliwa vizuri chini ya urekebishaji wa kawaida wa lugha mahususi na SEC katika lugha zote.

p16-05.png

Jedwali la 26: Matokeo ya NER kwenye Qwen2.5-3B katika lugha lengwa 9.

p16-06.png

Jedwali la 27: Matokeo ya POS kwenye Qwen2.5-3B katika lugha lengwa 8.
