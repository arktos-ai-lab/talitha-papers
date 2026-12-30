> Machine translation (sw) of "LGSE: Lexically Grounded Subword Embedding Initialization for Low-Resource Language Adaptation" by Hailay Kidu Teklehaymanot, Dren Fazlija, Wolfgang Nejdl, https://aclanthology.org/2026.lrec-1.812/, licensed Creative Commons Attribution-NonCommercial 4.0 International (https://creativecommons.org/licenses/by-nc/4.0/). Translation by Ernst van Gassen (Arktos AI Lab), made with open models (fix-deepseek-v4-pro, fix-qwen3.5-397b, glossary, madlad-7b, qwen3.6-27b, rescue-deepseek-v4-pro, rescue-deepseek-v4-pro-bank); checked against the original by automated review, and sentences with errors were replaced by another open-model translation; not reviewed by a human; changes were made.

## LGSE: Uanzishaji wa Upachikaji wa Sehemu Ndogo za Neno Zilizowekwa kwa Msamiati kwa Marekebisho ya Lugha yenye Rasilimali Chache

Hailay Kidu Teklehaymanot, Dren Fazlija, Wolfgang Nejdl

**Taasisi**  
Hailay Kidu Teklehaymanot, Dren Fazlija, Wolfgang Nejdl  
L3S Research Center  
Hannover, Germany  


## Muhtasari

Kurekebisha modeli za lugha zilizofunzwa awali kwa lugha zenye rasilimali chache, zenye mofolojia tajiri bado ni changamoto kubwa. Mbinu zilizopo za upanuzi wa msamiati kwa kawaida hutegemea vipashio vya sehemu ndogo za neno vilivyogawanywa kiholela, hivyo kusababisha uwakilishi wa msamiati uliogawanyika na upotevu wa taarifa muhimu za kimofolojia. Ili kushughulikia kikomo hiki, tunapendekeza mfumo wa Uanzishaji wa Upachikaji wa Sehemu Ndogo za Neno Zilizowekwa kwa Msamiati (LGSE), ambao huanzisha ugawaji unaozingatia mofolojia kwa ajili ya kuanzisha upachikaji wa vipashio msingi vipya. Badala ya kutumia vekta za nasibu au sehemu ndogo za neno za kiholela, LGSE hugawanya maneno katika mofimu zake za msingi na kuunda upachikaji wenye mshikamano wa kisemantiki kwa kukokotoa wastani wa uwakilishi wa mofimu zilizofunzwa awali za sehemu ndogo za neno au zilizotegemea FastText. Wakati kipashio msingi hakiwezi kugawanywa katika mofimu zenye maana, upachikaji wake huundwa kwa kutumia uwakilishi wa n-gramu za herufi ili kunasa taarifa za kimuundo. Wakati wa Mafunzo ya Awali ya Kurekebisha Lugha, tunatumia kipengele cha udhibiti ambacho kinaadhibu mkengeuko mkubwa wa upachikaji ulioanzishwa hivi karibuni kutoka kwa thamani zake za awali, kuhifadhi upatanishi na nafasi ya awali ya upachikaji iliyofunzwa awali huku kuwezesha marekebisho kwa lugha lengwa. Ili kutenga athari ya uanzishaji, tunahifadhi msamiati wa awali wa modeli iliyofunzwa awali na kipasua vipashio na kusasisha tu upachikaji mpya wakati wa marekebisho. Tunatathmini LGSE kwenye kazi tatu za NLP: Kujibu Maswali, Utambuzi wa Huluki zenye Majina, na Uainishaji wa Maandishi, katika lugha mbili zenye umbo tajiri na zenye rasilimali chache: Kiamhariki na Kitigrinya, ambapo rasilimali za ugawaji wa kimofolojia zinapatikana. Matokeo ya majaribio yanaonyesha kuwa LGSE inazishinda mbinu za msingi kwa uthabiti katika kazi zote, ikionyesha ufanisi wa uanzishaji wa upachikaji wenye msingi wa kimofolojia kwa kuboresha ubora wa uwakilishi katika lugha zisizowakilishwa vya kutosha. Rasilimali za mradi zinapatikana.

## Maneno Muhimu

Lugha zenye Rasilimali Chache, Ugawaji Vipashio Msingi kwa Kuzingatia Mofolojia, NLP ya Lugha Nyingi

## 1. Utangulizi

Modeli za lugha nyingi zilizofunzwa awali (PLMs) zimekuwa msingi katika uchakataji wa lugha asilia (NLP) wa kisasa, zikitumia mfuatano wa vipashio msingi unaozalishwa kutoka vitengo vya kiwango cha neno au ndogo ya neno (Liu et al., 2024). Mfano mwakilishi ni XLM-R (Conneau et al., 2020), modeli yenye msingi wa transfoma iliyofunzwa kwenye lugha zaidi ya 100 kwa kutumia algoriti ya SentencePiece kwa ugawaji wa vipashio vidogo vya neno. Ingawa XLM-R inatumia msamiati wa pamoja wa vitengo 250K vya vipashio vidogo vya neno, wastani wa ufunikaji halisi wa vipashio msingi kwa kila lugha ni mdogo kiasi, takriban vipashio vidogo vya neno 2.5K ikilinganishwa na modeli za lugha moja kama vile GPT, ambazo kwa kawaida hutumia misamiati katika kiwango cha vipashio msingi 40K (Wang et al., 2019).

Licha ya ufunikaji wao mpana wa lugha, PLMs huelekea kupendelea lugha zenye rasilimali nyingi, hasa zile ambazo kimaumbo au kimaandishi ziko karibu na Kiingereza (k.m., Kifaransa, Kihispania). Kinyume chake, lugha zenye mofolojia tajiri kama vile Kijerumani hukumbwa na changamoto kubwa za nje-ya-msamiati (OOV) kutokana na mifumo yao changamano ya unyambulishaji na uundaji wa maneno (Ataman and Federico, 2018; Lample et al., 2018; Wang et al., 2019). Changamoto hizi huwa kubwa zaidi kwa lugha zenye rasilimali chache, hasa zile zinazoandikwa kwa hati zisizo za Kilatini. Lugha zinazotegemea hati ya Kige'ez, kama vile Kiamhari na Kitigrinya, zinakabiliwa na ufunikaji duni wa msamiati na uwakilishi usiotegemewa wa vipashio msingi kutokana na mchanganyiko wa utata wa tahajia maalum kwa hati na data ndogo zoezi. Ili kupunguza changamoto za nje-ya-msamiati (OOV), mbinu za ugawaji vipashio vya sehemu ndogo za neno kama vile Usimbaji wa Jozi za Baiti (BPE), ulioanzishwa na Sennrich et al. (2016), zimekuwa msingi katika tafsiri ya mashine ya neva (NMT) na mifumo mipana ya NLP (Hiraoka et al., 2019; Bostrom and Durrett, 2020). Hata hivyo, BPE hufanya kazi kwa kuzingatia tu marudio ya utokeaji pamoja wa herufi na hupuuza muundo wa kiisimu, mara nyingi huvunja maneno yenye mofolojia tajiri kuwa sehemu ndogo za neno zisizo na mpangilio maalum. Ugawaji huu hudhoofisha upatanisho wa semantiki, hasa katika lugha ambatizi au zenye violezo. Changamoto hii inadhihirika hasa katika lugha zisizowakilishwa vya kutosha zinazotumia hati ya Ge'ez, kama vile Kiamhari na Kitigrinya, ambapo BPE mara nyingi huvunja vipashio kamili vya msamiati, ikiwa ni pamoja na nomino kamili, kuwa vipande visivyo na maana ya semantiki.

p01-patch01.png

Kielelezo 1: Ulinganisho wa mikakati ya uanzishaji wa upachikaji: migawanyo ya kawaida ya sehemu ndogo za neno ya BPE dhidi ya mofimu zenye msingi wa kiisimu.

Kama inavyoonyeshwa katika Kielelezo 1, neno la Kiamhari እንቁላል ('Iənqulāl', lenye maana ya "yai") linagawanywa katika mfululizo wa sehemu ndogo za neno ambazo zinashindwa kuhifadhi uadilifu wake wa kimofimu. Ugawanyaji huu unaathiri vibaya uanzishaji wa upachikaji wa sehemu za maneno kwa kuhusisha vipande hivi vyenye kelele na uwakilishi wa vekta usio na msingi imara au uliopunguzwa nguvu, na kutoa upachikaji ambao haunasi vizuri maana ya neno. Kwa hiyo, utokenishaji wenye uelewa wa kimofolojia ni muhimu si tu kwa ugawaji bora bali kama sharti la awali kwa uanzishaji thabiti na unaotegemea lugha wa upachikaji katika lugha zenye rasilimali chache na ngumu kimofolojia.

Modeli za lugha nyingi kama mBERT na XLM-R, ambazo hutegemea misamiati ya pamoja na nafasi za upachikaji katika lugha zote, mara nyingi hushindwa kusimba tofauti fiche za kimofosintaksia za lugha hizo (Ahia et al., 2023; Wang et al., 2019). Ingawa mafunzo ya awali yanayobadilika kulingana na lugha (LAPT) (Chau et al., 2020) na mbinu sawa za kuhamisha mafunzo zinalenga kuziba pengo hili la uwakilishi, bado zinakwama zinapotumika kwa maandishi yaliyo tofauti kitipolojia. Hasa, kupanua msamiati au kufunza upya matriki ya upachikaji kwa vipashio msingi vipya vilivyoanzishwa kunavuruga upatanishi na usambazaji uliofunzwa awali, na hivyo kutatiza ujumuishaji wa vitokenishaji vinavyotokana na isimu (Dobler and de Melo, 2023; de Vries and Nissim, 2021).

Ingawa mbinu kama upanuzi wa msamiati na uanzishaji wa upachikaji wa nasibu au wastani hutoa ahueni kwa kiasi, zinashindwa kurejesha msingi wa kimuundo ambao vitengo vya kiwango cha mofimu vinatoa. Hii ni muhimu hasa kwa lugha zenye utajiri wa kimofolojia, ambapo maamuzi ya utokenishaji na upachikaji yanahusishwa kwa karibu. Kama ilivyoangaziwa na Mofijul Islam et al. (2022) na Limisiewicz et al. (2023), modeli zinazotegemea sehemu ndogo za neno mara nyingi hutoa uwakilishi uliogawanyika kimaana na usio thabiti katika lugha mbalimbali, hasa katika mazingira ya rasilimali chache.

Ili kushughulikia vikwazo hivi, tunapendekeza mikakati ya upachikaji inayopatana na ugawaji wa maneno unaozingatia mofolojia. Kwa kuheshimu muundo wa lugha wakati wa utokenishaji na uanzishaji wa upachikaji, mbinu hizi zinaahidi si tu ubora ulioboreshwa wa uwakilishi bali pia ujumuishaji wa haki na wenye ufanisi zaidi wa lugha zisizowakilishwa vizuri katika mifumo ya NLP (Hangya et al., 2023; Teklehaymanot et al., 2025b). Michango yetu ni:

(1) Tunadhihirisha kwamba upachikaji wenye msingi wa vipande vya neno unaotumika katika modeli za sasa za lugha nyingi zilizofunzwa awali unashindwa kunasa muundo wa kimofolojia wa lugha zenye rasilimali chache na mofolojia tajiri, na kusababisha viwakilishi vilivyogawanyika na dhaifu kimaana;

(2) Tunapendekeza Uanzishaji wa Upachikaji wa Vipande vya Neno wenye Msingi wa Kileksika (LGSE), mkakati mpya unaoheshimu mipaka ya kiisimu kwa kutumia ugawaji unaozingatia mofimu kwa ajili ya uanzishaji wa upachikaji. Tofauti na mbinu za kawaida ambazo hutegemea vipande vya kiholela vya sehemu ndogo za neno, LGSE huunda uwakilishi unaoeleweka kisemantiki, na kuwezesha ujifunzaji wa uwakilishi sahihi zaidi na wenye nguvu kwa lugha ambazo hazijawakilishwa ipasavyo, lugha zenye utajiri wa mofolojia kama vile Kiamhari na Kitigrinya.

(3) Tunatangaza seti ya data ya kwanza ya kigezo iliyochambuliwa na binadamu kwa ajili ya kutathmini kazi za NLP za mkondo wa chini na kupima utendaji wa modeli katika kutambua maudhui bora ya elimu kwa lugha mbili zenye umbo la neno lenye utajiri na ambazo hazijawakilishwa vizuri, Kiamhari na Kitigrinya. Rasilimali hii inayopatikana kwa umma inaziba pengo muhimu kwa lugha zenye rasilimali chache na inatoa msingi wa utafiti wa siku zijazo kuhusu uhamishaji wa kati ya lugha, uundaji wa kimofolojia, na AI ya kielimu.

(4) Tunatathmini kwa kina LGSE kwenye kazi tatu za mkondo wa chini za NLP: Kujibu Maswali, Utambuzi wa Huluki Zenye Majina, na Uainishaji wa Maandishi, kwa kutumia lugha mbili zenye rasilimali chache na zenye mofolojia changamano za Kiamhari na Kitigrinya. Ikilinganishwa na misingi imara ya lugha nyingi, LGSE inafikia maboresho makubwa na thabiti juu ya mbinu za kawaida za upachikaji zinazotegemea vipashio vidogo, ikionyesha ufanisi wa uanzishaji ulio na msingi wa kiisimu katika mazingira ya lugha yenye changamoto.

## 2. Kazi Zinazohusiana

## 2.1. Ugawaji wa Vipashio Msingi Unaotegemea Vipashio Vidogo katika Lugha Zenye Rasilimali Chache

Mbinu za ugawaji wa vipashio msingi zinazotegemea vipashio vidogo kama vile Usimbaji wa Jozi za Baiti (BPE) na SentencePiece zinatumika sana katika modeli za lugha zilizofunzwa awali za lugha nyingi. Hata hivyo, mbinu hizi mara nyingi husababisha ugawanyikaji kupita kiasi zinapotumika kwa lugha zenye mofolojia tajiri na zenye rasilimali chache (Rust et al., 2021; Muller et al., 2021; Teklehaymanot and Nejdl, 2025). Ugawaji huu mwingi husababisha mfuatano mrefu wa vipashio msingi, ambavyo huongeza muda wa makisio (Hofmann et al., 2022; Sun et al., 2023), kuongeza gharama za API (Ahia et al., 2023; Petrov et al., 2023), na kupunguza utendaji wa kazi za mkondo wa chini (Bostrom and Durrett, 2020; Fujii et al., 2023). Vigawaji vya vipashio msingi vilivyofunzwa kwenye lugha zenye rasilimali nyingi mara nyingi huzalisha kutolingana kwa ugawaji katika lugha zenye rasilimali chache kutokana na ukosefu wao wa ufahamu wa kimofolojia (Sun et al., 2023).

## 2.2. Ugawaji Vipashio Msingi kwa Ufahamu wa Mofolojia

Ugawaji vipashio msingi kwa ufahamu wa mofolojia hushughulikia vikwazo vya mbinu za kawaida za vipande vya maneno, ambazo mara nyingi hupuuza mipaka ya mofimu, hivyo kuongeza idadi ya vipashio msingi na kuharibu utendaji kwenye lugha zenye unyambulishaji mkubwa. Mbinu kama vile MorphBPE (Asgari et al., 2025) na MorphPiece (Jabbar, 2023) huunganisha muundo wa kiisimu na BPE, zikihifadhi mofimu na kuboresha usahihi wa kazi za mkondo wa chini katika lugha nyingi. Vigawaji vipashio msingi vinavyofahamu mofimu vya Kikorea huboresha utendaji wa kisintaksia (Park et al., 2020), huku MORSED (Goot et al., 2025) na vigawaji vipashio msingi mseto vya Kituruki (Bayram et al., 2025) vikifanya vizuri zaidi ya BPE bila kudhoofisha mgandamizo au uaminifu wa semantiki. MoVoC (Teklehaymanot et al., 2025a) inaonyesha mafanikio kwa lugha zenye rasilimali chache za hati ya Ge'ez. Uchanganuzi wa uzalishaji wa vipashio msingi unaonyesha "kodi ya kipashio msingi" ya kimfumo kwenye lugha zenye mofolojia changamano, ikisisitiza faida za ufanisi na usawa za ugawaji vipashio msingi kwa ufahamu wa mofolojia.

## 2.3. Upanuzi wa Msamiati na Uanzishaji wa Upachikaji

Upanuzi wa msamiati ni mkakati wa kawaida wa kurekebisha modeli zilizofunzwa awali kwa lugha zisizowakilishwa vya kutosha, hasa wakati msamiati msingi unapokosa ufunikaji kwa hati zisizo za Kilatini au miundo mahususi ya lugha (Conneau et al., 2020; Downey et al., 2024; Pfeiffer et al., 2020). Modeli zilizofunzwa awali kwa kawaida hutumia msamiati thabiti wa takriban vipashio msingi 50K (Ushio et al., 2023), ambao mara nyingi hushindwa kuwakilisha ipasavyo lugha zenye mofolojia tajiri au zenye rasilimali chache.

Ili kushughulikia masuala ya nje-ya-msamiati (OOV), mbinu za uanzishaji wa upachikaji zinalenga kutumia uwakilishi uliofunzwa awali. Liu et al. (2021) wanapendekeza kuunganisha upachikaji wa OOV kwa kutumia taarifa za sehemu-ndogo-za-neno na neno-kuu. UniBridge inalinganisha vipashio msingi visivyopishana katika lugha mbalimbali kupitia upachikaji wa kisintaksia na semantiki ili kuimarisha uhamishaji kati ya lugha (Pham et al., 2024). EVALM inapunguza ufaafu kupita kiasi kwa kuanzisha vipashio msingi vipya na tafsiri za lugha yenye rasilimali nyingi (InitHRL) na kutumia udhibiti wakati wa uboreshaji (Nag et al., 2023).

Kazi za hivi karibuni pia zimechunguza upanuzi wa msamiati katika modeli za kidekoda-pekee kama vile LLaMA 2 na 3 ili kuboresha utendakazi wa kizalishaji katika mazingira yenye rasilimali chache (Balachandran, 2023; Larcher et al., 2023; Lin et al., 2024; Cui et al., 2023; Fujii et al., 2024; Choi et al., 2024b; Nag et al., 2025). Mbinu hizi kwa kawaida huongeza sehemu-ndogo-za-neno kulingana na marudio na kuendelea na mafunzo ya awali au kuboresha kwa data ya maelekezo. Ingawa zinafaa katika kupunguza mzigo wa vipashio msingi na kuboresha ufasaha, mara nyingi hutegemea mbinu za kawaida za kuongeza sehemu-ndogo-za-neno na uanzishaji ambazo hazizingatii muundo wa kiisimu. Kwa mfano, Balachandran (2023) na Cui et al. (2023) wanaleta vipashio msingi vya ziada kwa Kitamil na Kichina kwa kutumia uanzishaji rahisi, huku Fujii et al. (2024) wakibadilisha LLaMA 2 kwa Kijapani kupitia mafunzo ya awali kati ya lugha. Vivyo hivyo, Choi et al. (2024a) na Nguyen et al. (2024) wanapanua ufunikaji kwa Kikorea na lugha za Asia ya Kusini-Mashariki. Hata hivyo, mbinu hizi hazishughulikii kwa uwazi ugawanyikaji wala kujumuisha upatanishi wa kimofolojia katika mikakati yao ya uwekaji vipashio msingi.

## 2.4. Upatanishi wa Upachikaji Uliojengwa kwa Lugha

Uchunguzi kadhaa umechunguza uanzishaji upya wa upachikaji na mikakati ya upatanishi inayojumuisha semantiki kati ya lugha. WECHSEL (Minixhofer et al., 2022) inalinganisha upachikaji mpya wa sehemu ndogo za maneno na maneno yanayofanana kisemantiki kwa kutumia upatanishi wa vekta ya lugha nyingi. Ingawa inaboresha uhamishaji wa zero-shot, inachukulia sehemu ndogo za maneno kama vipashio atomiki na inapuuza muundo wa kimofolojia. OFA (Liu et al., 2024) inaleta utenganishaji wa matriki katika vipengele ili kubana nafasi ya upachikaji kwa ajili ya urekebishaji unaoweza kupanuka, lakini pia inapuuza mifumo ya ndani ya lugha. Uongezaji wa msamiati mahususi kwa lugha umeonyeshwa kuboresha kazi za kisintaksia katika lugha zenye rasilimali chache (Chau et al., 2020), na Mundra et al. (2024) wanatoa uchanganuzi linganishi wa mbinu za uanzishaji wa upachikaji. Hata hivyo, mbinu zilizopo kwa kiasi kikubwa hupuuza ugawaji unaotegemea mofimu na hazitumii muundo wa kimofolojia kwa uanzishaji wa upachikaji.

## 3. Tamko la Tatizo

Modeli za lugha nyingi zilizofunzwa awali kama vile mBERT na XLM-R hutumia msamiati shirikishi wa sehemu ndogo za neno V katika lugha nyingi L = {L<sub>1</sub>, L<sub>2</sub>, . . . , L<sub>m</sub>}. Kwa neno w ∈ L<sub>i</sub>, kigawanyaji vipashio T huligawanya katika sehemu ndogo za neno T (w) = [s<sub>1</sub>, s<sub>2</sub>, . . . , s<sub>n</sub>], ambapo kila sehemu ndogo ya neno s<sub>i</sub> ∈ V inahusishwa na upachikaji uliofunzwa awali e<sub>i</sub> ∈ R<sup>d</sup>. Hata hivyo, ugawaji huu wa sehemu ndogo za neno mara nyingi hushindwa kuendana na muundo halisi wa kimofimu wa neno M(w) = [m<sub>1</sub>, m<sub>2</sub>, . . . , m<sub>k</sub>], ambapo kila m<sub>j</sub> inawakilisha mofimu yenye maana ya kiisimu.

Kutopatana huku ni tatizo hasa kwa lugha zenye mofolojia tajiri na zenye rasilimali chache, na kusababisha uwakilishi wa semantiki usio bora na ujumlishaji duni kwa vipashio msingi visivyoonekana au visivyo vya kawaida.

## 4. Upanuzi na Uanzishaji wa Msamiati

Sehemu hii inatanguliza mbinu mbili muhimu za kuimarisha uanzishaji wa upachikaji kwa lugha zenye umbo tajiri na zenye rasilimali chache. Sehemu ya 4.1 inawasilisha Mfumo wa Uanzishaji wa Upachikaji wa Sehemu Ndogo ya Neno kwa Msingi wa Kileksika (LGSE) ambao unatumia uwakilishi wa semantiki wa kiwango cha sehemu ndogo ya neno kutoka FastText (Bojanowski et al., 2017) kuanzisha upachikaji kwa vipashio msingi vilivyolinganishwa na mofimu. Mbinu hii inahakikisha kwamba vekta zilizoanzishwa zinanasa mifumo ya kimofolojia na kisemantiki yenye maana, ikijipanga kulingana na muundo wa ndani wa lugha. Katika Sehemu ya 4.2, tunaelezea uanzishaji wa upachikaji kwa vipashio msingi vipya vilivyowekwa msingi wa kimofolojia, ambayo inashughulikia hali za nje ya msamiati (OOV) kwa kuzalisha upachikaji kwa vitengo vipya vinavyotegemea mofimu kwa kutumia mikakati ya utungaji inayoongozwa na muundo wa kimofolojia na semantiki ya kisambazaji. Kwa pamoja, mikakati hii inalenga kuboresha ufunikaji wa msamiati, uwiano wa kisemantiki, na ubora wa uwakilishi katika lugha zenye rasilimali chache, zenye kimofolojia changamano.

## 4.1. Uanzishaji wa Upachikaji wa Sehemu Ndogo ya Neno kwa Msingi wa Kileksika (LGSE)

Kwa kuzingatia upatikanaji wa kipasua vipashio kinachozingatia mofolojia na upachikaji uliofunzwa awali wa FastText, tunawakilisha kipashio msingi kipya t kilichogawanywa katika mofimu M(t) = [m<sub>1</sub>, m<sub>2</sub>, . . . , m<sub>k</sub>]. Kila mofimu m<sub>j</sub> inawakilishwa zaidi na seti ya n-gramu za herufi

p04-01.png

Kila n-gramu g ina upachikaji wa FastText unaohusishwa f<sub>g</sub> ∈ R<sup>d</sup>. Upachikaji wa mofimu m<sub>j</sub> unakokotolewa kama wastani wa upachikaji wake wa n-gramu shirikishi

p04-02.png

ilhali upachikaji wa awali wa kipashio msingi e<sub>t</sub> unapatikana kwa kukokotoa wastani wa upachikaji wote wa mofimu, yaani,

p04-03.png

Ili kusawazisha nafasi ya upachikaji ya FastText na nafasi ya upachikaji ya modeli iliyofunzwa awali, makadirio ya mstari yaliyojifunza W ∈ R<sup>d×d</sup> yanatumika, yaani,

p04-04.png

## 4.2. Uanzishaji wa Upachikaji kwa Vipashio Msingi Vipya vya Nusu-Neno Vilivyojikita Kileksika

Tunaanzisha upachikaji wa kipashio msingi kipya kama wastani wa upachikaji wake wa mofimu uliokokotolewa kupitia mkusanyiko unaotegemea FastText:

p04-05.png

ambapo m<sub>j</sub><sup>aligned</sup> ni upachikaji wa mofimu baada ya makadirio. Kwa vipashio msingi visivyo na ugawaji wa mofimu au upachikaji unaojulikana, tunazianzisha kwa kuchukua sampuli kutoka kwa usambazaji wa kawaida wa aina nyingi uliokadiriwa kutoka kwa upachikaji uliopo uliofunzwa awali:

p04-06.png

ambapo µ na Σ ni wastani na matriki ya kovarianse ya upachikaji uliofunzwa awali. Ili kuzuia mkengeuko wa kupita kiasi wa upachikaji mpya kutoka kwenye uanzishaji wake wakati wa mafunzo ya awali endelevu au uboreshaji, tunatumia hasara ya udhibiti

p04-07.png

ambapo µ ni vekta ya awali ya upachikaji (kwa mfano, kutoka makadirio ya FastText), na λ hudhibiti nguvu ya udhibiti, ikisawazisha uthabiti na uwezo wa kubadilika.

## 5. Mafunzo ya Awali Yanayobadilika kwa Lugha (LAPT)

Ili kuimarisha utendaji wa modeli ya XLM-R kwenye lugha zenye mofolojia changamano na rasilimali chache kama vile Kitigrinya na Kiamhari, tunaachana na mbinu zinazotegemea vipande vidogo vya maneno zinazotumia msamiati wa BPE, kama vile FOCUS (Dobler and de Melo, 2023). Badala yake, tunanzisha safu ya upachikaji kwa uwakilishi wenye msingi wa kimsamiati unaotokana na kigawanyaji maneno kinachofahamu mofolojia kilichofunzwa kwenye korasi zilizo na maelezo ya kilugha. Kigawanyaji maneno hiki hugawanya maandishi kuwa mofimu, kikihifadhi miundo ya maana ya kimsamiati na kisarufi ya lugha, tofauti na vipande vidogo vya maneno vya kiholela.

Tunatumia Mafunzo ya Awali Yanayobadilika kwa Lugha (LAPT) kwa lengo la uundaji modeli ya lugha kwa ufichaji (MLM) katika kiwango cha mofimu, tukianzisha safu ya upachikaji kwa uwakilishi unaofahamu mofimu kutoka korasi zilizo na maelezo ili kudumisha uadilifu wa kilugha wa lugha lengwa. Kwa Kiamhari, tunatumia korasi ya CC100 (vipashio msingi milioni 133), iliyotumika hapo awali katika mafunzo ya awali ya XLM-R (Conneau et al., 2020), huku kwa Kitigrinya, tunategemea data kutoka (Gaim et al., 2021), inayojumlisha takriban GB 0.5. Vigezo vya juu kwa lugha zote mbili vinalingana, kama inavyoelezwa kwa kina katika Jedwali la 1.

Tunahifadhi vigezo vya kisimbaji cha XLM-R kilichofunzwa awali {L<sub>1</sub>, L<sub>2</sub>, . . . , L<sub>n</sub>} na kurekebisha tu safu ya upachikaji E, tukiianzisha kwa msamiati mahususi wa lugha V<sub>morph</sub> ulioundwa kwa kila lugha lengwa. Mafunzo ya awali yanafanywa kwenye korasi za Kitigrinya na Kiamhari za lugha moja, kwa kutumia uwezekano wa ufichaji unaobadilika wa 15% kwa mfuatano ambao umekatwa au kujazwa hadi urefu wa juu wa vipashio msingi 256.

## 6. Mpangilio wa Majaribio

Majaribio yetu yanafanywa kwa kutumia modeli ya msingi ya kisimbaji ya lugha nyingi XLM-R (Conneau et al., 2020) kama usanifu wa kimsingi. XLM-R imechaguliwa kwa utendaji wake uliothibitishwa wa uhamishaji kati ya lugha na matumizi yake makubwa katika utafiti wa NLP wa lugha nyingi. Kigawanyaji vipashio msingi chake kilichotenganishwa cha SentencePiece huwezesha ujumuishaji wa moja kwa moja wa vipashio msingi vya kiwango cha mofimu bila kurekebisha usanifu wa msingi wa modeli. Ili kuhakikisha ulinganifu wa haki na uwezo wa kuzalisha tena, majaribio yote yanatumia toleo la msingi la XLM-R na kudumisha vigezo vya juu vinavyolingana katika modeli za msingi na zile zilizoimarishwa kwa LGSE.

Modeli hiyo ina takriban vigezo milioni 125. Mafunzo yalifanyika kwenye GPU moja yenye viini 4 vya CPU na RAM ya GB 46, huku kila utekelezaji ukipewa hadi saa 24 za GPU kwenye GPU ya usanifu wa Ampere. Mazingira ya kikompyuta yalisimamiwa kwa kutumia Anaconda ili kuhakikisha uthabiti na uwezo wa kuzalisha tena.

## 6.1. Utokenishaji Mseto unaozingatia Isimu

Tunatumia mkakati wa ugawaji wa vipashio msingi ulioangaziwa kimofolojia uliopendekezwa katika MoVoC (Teklehaymanot et al., 2025a) kwa ajili ya kugawanya maneno kuwa mofimu zilizothibitishwa kileksika kwa kutumia uchanganuzi wa kimofolojia ulioongozwa uliowekwa kwenye korasi za lugha moja P<sub>am</sub> (Kiamhari) na P<sub>ti</sub> (Kitigrinya). Tofauti na vitokenishaji vya kawaida vinavyotegemea tu ugawaji wa sehemu ndogo za maneno kwa msingi wa marudio, mkakati huu unaheshimu mipaka ya kiisimu ili kuhifadhi uadilifu wa kimofolojia. Ili kuunda msamiati ambao una maana kiisimu na ufanisi kikompyuta, tunachanganya vipashio msingi vya mofimu za marudio ya juu na vitengo vya sehemu ndogo za maneno vilivyojifunza kupitia Usimbaji wa Jozi za Baiti (BPE). Kigezo cha juu r ∈ [0, 1] kinadhibiti uwiano wa vipashio msingi vya mofimu, na kutoa msamiati mseto:

p05-02.png

Jedwali 1: Mipangilio ya vigezo vya juu vilivyotumika kwa mafunzo ya awali zaidi kwa kutumia utokenishaji unaojua mofimu na uboreshaji.

p05-01.png

Utokenishaji huendelea katika hatua mbili: (i) maneno kwanza hugawanywa katika mofimu; (ii) BPE kisha hutumika ndani ya kila mofimu, ikizuia muunganiko kwenye mipaka ya mofimu.

Kirasmi, kwa neno w = m<sub>1</sub>m<sub>2</sub> · · · m<sub>k</sub>, matokeo ya kitokenishaji ni:

p05-03.png

BPE hii inayozingatia mofolojia ndiyo msingi wa mfumo wetu wa Lexically Grounded Subword Embedding Initialization (LGSE). Kwa kusawazisha upachikaji na mofimu na vipande vidogo vinavyoweza kufasiriwa kwa lugha, LGSE inapunguza mgawanyiko wa semantiki na kelele inayoletwa na migawanyiko holela ya vipande vidogo, hivyo kutoa uwakilishi unaonasa vyema utajiri wa kimofolojia wa lugha zisizowakilishwa vya kutosha. Kwa ufanisi wa kivitendo, tunatumia kitokenishaji kilichofunzwa awali cha MoVoC (Teklehaymanot et al., 2025a) kwenye korasi zetu sambamba na za lugha moja kutoka mradi wa No Language Left Behind (NLLB) (Fan et al., 2021) kwa Kiamhari na Kitigrinya, tukizalisha mifuatano iliyotokenishwa yenye vipashio vya vipande vidogo vinavyofahamishwa kimofolojia.

## 6.2. Misingi ya Ulinganisho

Ili kutathmini ufanisi wa mbinu yetu iliyopendekezwa ya LGSE, tunailinganisha dhidi ya misingi kadhaa imara. Katika hali zote, tabaka asili za kisimbaji cha XLM-R hubaki zimegandishwa wakati wa uanzishaji ili kutenga athari za mikakati ya upachikaji. Modeli zote baadaye hupitia Mafunzo ya Awali ya Kuzoea Lugha (LAPT) chini ya mipangilio inayofanana kwa usawa.

XLM-R Kama Ilivyo: Modeli ya XLM-R isiyobadilishwa inatumika katika mazingira ya zero-shot bila mafunzo yoyote ya ziada. Msingi huu unatoa kigezo cha kutathmini uwezo wa asili wa kuhamisha wa modeli iliyofunzwa awali katika lugha zetu lengwa.

XLM-R + LAPT: Msamiati na upachikaji asili wa XLM-R huhifadhiwa, na modeli hurekebishwa zaidi kwa kutumia Mafunzo ya Awali ya Kuzoea Lugha kwenye data ya lugha moja ya lugha lengwa. Hii inapima faida kutoka kwa LAPT pekee bila kurekebisha kipasua vipashio msingi au upachikaji.

Uanzishaji Nasibu kwa Vipashio Msingi Vilivyoongezwa Hivi Karibuni + LAPT: Wakati wa kupanua msamiati kwa vipashio msingi vilivyojikita kwenye mofolojia, upachikaji wa vipashio msingi hivi vipya pekee ndio unaoanzishwa kwa nasibu, huku upachikaji uliofunzwa awali na vigezo vya kisimbaji vikibaki bila kubadilika. Kila vekta mpya ya upachikaji inachukuliwa sampuli kutoka kwa usambazaji wa Gaussian uliokadiriwa kutoka kwa matriki asili ya upachikaji:

p06-01.png

ambapo µ na Σ ni wastani wa kijarabati na kovarianzi ya upachikaji asili. Msingi huu unatenga mchango wa uanzishaji unaofahamika kwa lugha kwa kulinganisha dhidi ya mkakati wa uanzishaji wa nasibu kabisa, unaoshikamana kitakwimu.

Uanzishaji Kulingana na Sehemu Ndogo za Neno (FOCUS) + LAPT: Tunatumia FOCUS (Dobler na de Melo, 2023), mbinu ya kuboresha upachikaji katika kiwango cha sehemu ndogo za neno inayokokotoa michanganyiko yenye uzito ya vipashio msingi vya sehemu ndogo za neno zilizofunzwa awali zinazopishana kwa kutumia Sparsemax. Hii inaboresha uwakilishi wa vipashio msingi adimu au visivyoonekana bila kubadilisha kitokenishaji asili au msamiati.

Uanzishaji wa Upachikaji wa Sehemu Ndogo ya Neno kwa Msingi wa Kileksika (LGSE) + LAPT: Mbinu yetu inayopendekezwa inachanganya ugawaji vipashio unaozingatia mofolojia na uanzishaji wa upachikaji kulingana na upachikaji wa mofimu unaotokana na FastText, uliopangiliwa kupitia safu ya makadirio iliyojifunza. Mkakati huu unaofahamika kwa lugha unapunguza ugawanyikaji kupita kiasi na kuongeza ufunikaji wa maneno yenye mofolojia tajiri, ukiboresha ubora wa uwakilishi kwa lugha zenye rasilimali chache.

## 7. Tathmini

Tunatathmini ugawaji vipashio msingi unaozingatia mofolojia kwa kulinganisha ufanisi wa ugawaji vipashio msingi, uzalishaji wa vipashio msingi, na muda wa kusubiri wa makisio dhidi ya BPE ya kawaida kwa Kiamhariki na Kitigrinya. Zaidi ya hayo, tunatathmini modeli zetu zinazopendekezwa kwenye anuwai ya kazi za NLP za mkondo wa chini katika lugha hizi mbili zenye mofolojia tajiri, zenye rasilimali chache zinazotumia hati ya Ge'ez: Kiamhariki na Kitigrinya. Lugha hizi zilichaguliwa kutokana na upatikanaji wa data iliyosimamiwa, iliyo na vidokezo vya kimofolojia pamoja na seti za data za tathmini zilizohifadhiwa. Tunafanya majaribio kwenye kazi tatu muhimu: uainishaji wa maandishi, kujibu maswali, na utambuzi wa huluki zenye majina. Vigezo vya juu vilivyotumika kwa kazi zote za tathmini vimetolewa katika Jedwali 1.

Uainishaji wa Maandishi: Tunashughulikia kazi ya kupeana lebo zilizoainishwa awali kwa maandishi ya pembejeo, kwa lengo mahususi la kutathmini ubora wa maudhui ya kielimu.

Seti ya Data ya Uainishaji wa Ubora wa Kielimu: Ili kusaidia kazi hii, tunatanguliza seti mpya ya data ya kigezo inayojumuisha sampuli 2,500 zilizofafanuliwa na binadamu katika Kiamhariki na Kitigrinya. Seti ya data ilitengenezwa kwa ushirikiano wa karibu na jamii za lugha za kienyeji ili kuhakikisha umuhimu wa kitamaduni na wa kilugha. Ukusanyaji wa data uliendelea kwa hatua mbili: awali, seti mbalimbali za maandishi zilipatikana kutoka kwa nyenzo za kielimu zilizopo hadharani, ikiwemo miongozo na machapisho ya blogu; baadaye, kila andishi lilifafanuliwa kwa kipimo cha 1-6 kinachoakisi ubora wa kielimu uliotambuliwa. Takwimu za kina za seti ya data na mifano ya kielelezo zitatolewa katika Viambatisho katika toleo la mwisho la kuchapishwa. Kwa mafunzo na tathmini ya modeli, seti ya data iliratibiwa kwa uangalifu na kugawanywa katika 80% kwa mafunzo, 10% kwa maendeleo, na 10% kwa majaribio.

Utambuzi wa Huluki zenye Majina (NER): Tunafanya majaribio ya NER kwa kutumia migawanyo iliyosawazishwa ya train-dev-test ya seti ya data ya MasakhaNER (Adelani et al., 2021) kwa Kiamhari na kwa seti ya data ya NER ya Kitigrinya (Yohannes and Amagasa, 2022), ambapo hakuna mgawanyo rasmi wa data uliotolewa, tunaunda kizigeu thabiti kwa kugawanya data kwa nasibu katika 80% kwa mafunzo, 10% kwa maendeleo, na 10% kwa majaribio. Uchaguzi wa modeli unategemea utendaji kwenye seti ya maendeleo, na matokeo ya mwisho yanaripotiwa kwenye seti ya majaribio.

Kujibu Maswali (QA): Utendaji wa QA unatathminiwa kwenye seti ya data iliyosawazishwa ya migawanyo ya train-dev-test ya TIGQA (Teklehaymanot et al., 2024), ambayo ina jozi za maswali na majibu zilizoandikwa na wataalamu katika Kitigrinya. Kwa Kiamhari, tunatumia seti ya data ya AmQA, ya migawanyo ya train-dev-test (Taffa et al., 2024), iliyotengenezwa kwa ajili ya ulinganishaji wa QA wa rasilimali chache. Matokeo ya mwisho yanaripotiwa kwenye seti ya majaribio kwa seti zote mbili za data za QA za Kiamhari na Kitigrinya. Tunaripoti alama za F1 kwa NER, QA, na uainishaji wa maandishi. Kila jaribio linarudiwa mara tano kwa mbegu tofauti za nasibu. Tunaripoti wastani na mkengeuko wa kawaida wa matokeo. Mipangilio kamili ya mafunzo na mipangilio ya vigezo vya juu yanawasilishwa katika Jedwali 1.

Jedwali 2: Utendaji wa XLM-R katika kazi tatu za NLP katika Kitigrinya na Kiamhari. Alama ya F1 inatumika kwa QA na NER; Usahihi unatumika kwa TC. Matokeo yote yanaripotiwa kama wastani ± mkengeuko wa kawaida katika marudio matano. Utendaji bora kwa kila kazi umeangaziwa kwa herufi nzito.

p07-01.png

Tunalinganisha mbinu yetu dhidi ya misingi iliyotajwa katika Sehemu ya 6.2.

Tofauti na misingi hii, mbinu yetu (LGSE) inajumuisha kwa uwazi muundo wa kiwango cha mofimu, ambao tunadai ni muhimu kwa kunasa semantiki za kina za lugha zenye mofolojia changamano kama vile Kiamhari na Kitigrinya.

## 8. Matokeo na Mjadala

Matokeo katika Jedwali 2 yanaonyesha uboreshaji wa utendaji ulio wazi na thabiti wakati wa kutumia mbinu zetu zilizopendekezwa katika kazi zote tatu kwa modeli ya XLM-R.

## 8.1. Utendaji wa Msingi

Modeli ya XLM-R iliyopo tayari inatoa utendaji wa chini kabisa katika kazi zote. Hili linatarajiwa, kwa kuwa modeli haijarekebishwa kwa lugha mahususi au vikoa vinavyohusika. Kwa mfano, inafikia wastani wa alama ya QA F1 ya 66.35 na alama ya NER F1 ya 68.30, ikionyesha uwezo mdogo wa kujumlisha kwa Kitigrinya na Kiamhariki bila marekebisho zaidi.

## 8.2. Athari za Mafunzo ya Awali ya Kuzoea Lugha (LAPT)

Kutumia Mafunzo ya Awali ya Kuzoea Lugha (LAPT) kunaboresha kwa kiasi kikubwa utendaji katika kazi zote. Alama za QA na NER huongezeka kwa takriban pointi za asilimia 6-7 kwa wastani, ikithibitisha manufaa ya mafunzo ya awali yanayoendelea kwenye data mahususi ya lugha kwa hali za rasilimali chache.

## 8.3. Athari za Mbinu za Uanzishaji wa Upachikaji

Zaidi ya LAPT, tunachunguza athari za mbinu tofauti za uanzishaji wa upachikaji wa sehemu ndogo za maneno: Nasibu, FOCUS, na Uanzishaji wa Upachikaji wa Sehemu Ndogo za Maneno wenye Msingi wa Kileksika (LGSE) tuliopendekeza. Usanidi wa FOCUS + LAPT unafanya vizuri zaidi kuliko msingi wa Nasibu + LAPT, ukifikia alama ya QA F1 ya 76.65 na NER F1 ya 77.80. Hii inaonyesha kwamba uwakilishi bora wa sehemu ndogo za maneno unaweza kusababisha muunganiko bora na utendakazi ulioboreshwa.

## 8.4. Ufanisi wa LGSE na Athari Kati ya Lugha

Mbinu iliyopendekezwa, LGSE + LAPT, inayounganisha Mafunzo ya Awali yanayobadilika kwa Lugha na Uanzishaji wa Upachikaji wa Sehemu Ndogo za Maneno wenye Msingi wa Kileksika (LGSE), inafikia utendakazi bora zaidi kwa jumla, ikipata QA F1 ya 78.25, usahihi wa TC wa 76.50, na NER F1 ya 79.20. LGSE hutumia kigawanyaji kinachotambua mofimu ambacho hunasa vipashio vyenye maana ya kiuisimu, kikitoa uwakilishi ulioboreshwa kwa lugha zenye mofolojia tajiri na zenye rasilimali chache kama vile Kiamhara na Kitigrinya. Tofauti na mbinu za kawaida zinazotegemea sehemu ndogo za maneno, mbinu hii inalingana na muundo msingi wa kimofolojia wa lugha hizi, hivyo kuimarisha uaminifu wa semantiki na kupunguza makosa ya ugawaji.

Uchambuzi wetu unaonyesha zaidi kwamba mwingiliano wa msamiati una jukumu lisilo dogo katika uhamishaji wa upachikaji kati ya lugha. Licha ya kutokuwepo kwa Kitigrinya katika korasi za mafunzo ya awali, tunaona takriban mofimu 1,280 zilizoshirikiwa na Kiamhari, zikichochewa zaidi na mchanganyiko wa msimbo badala ya ufanano madhubuti wa kiuisimu. Ingawa mwingiliano huu unawezesha uhamishaji kwa kiasi, pia unaleta uwezekano wa mkengeuko wa semantiki. Ili kushughulikia mofimu adimu na zisizo za msamiati, LGSE hutumia upachikaji wa n-gramu za herufi unaotegemea FastText, kuwezesha uwakilishi kiunzi na uanzishaji imara, ambao ni muhimu kwa kuboresha ujumlishaji katika mazingira yenye rasilimali chache.

Athari kati ya Lugha. Ijapokuwa Kiamhari kinanufaika kutokana na rasilimali kubwa kiasi, LGSE inapunguza kwa kiasi kikubwa pengo la utendaji na Kitigrinya. Uboreshaji huu unasisitiza ufanisi wa mikakati ya ugawaji vipashio na upachikaji inayotokana na maarifa ya kiisimu katika kusaidia ujumlishaji kati ya lugha chini ya vikwazo vikali vya rasilimali, hasa kwa lugha zenye mofolojia changamano.

## 8.5. Vipimo vya Ugawaji Vipashio na Ufanisi

Kama ilivyotajwa katika Sehemu ya 6.1, ili kutathmini manufaa ya kiutendaji ya mbinu yetu ya ugawaji vipashio, tunatumia kigawaji vipashio kilichofunzwa awali cha MoVoC (Teklehaymanot et al., 2025a) kwa korasi za Kiamhari na Kitigrinya kutoka mradi wa No Language Left Behind (NLLB) (Fan et al., 2021). Ili kuangazia faida za mbinu yetu, tunatoa mifano elekezi ya ugawaji vipashio ikilinganisha mbinu yetu inayozingatia mofolojia na BPE ya kawaida. Kwa mfano, sentensi ya Kitigrinya: "ሰላም ንኩሉ ፍጡር" (selam nəkulufət'ur) inagawanywa katika vipashio msingi 21 kwa kutumia BPE ya kawaida, ilhali mbinu yetu inayozingatia mofolojia inatoa vipashio msingi 6 pekee, ikihifadhi mofimu na kupunguza ugawaji kupita kiasi. Tunafafanua Uzalishaji wa Kipashio Msingi (TF) kama

p08-01.png

TF ya chini inaashiria vipashio msingi visivyohitajika (redundant) vichache kwa kila neno.

Zaidi ya hayo, tunapima muda wa kusubiri wa makisio (IL) katika bajeti tofauti za kikompyuta ili kutathmini ubadilishanaji wa ufanisi. Uchambuzi wetu unaonyesha mara kwa mara kwamba ugawaji vipashio msingi unaozingatia mofolojia unapunguza urefu wa mfuatano, unashusha TF, na unapunguza IL, ukionyesha ufanisi wa kikompyuta na manufaa ya kivitendo katika lugha zenye rasilimali chache na mofolojia tajiri.

## 9. Hitimisho

Tunapendekeza mfumo wa Uanzishaji wa Upachikaji wa Vipashio Vidogo vya Msingi wa Kisamiati (LGSE) kwa lugha zenye rasilimali chache na mofolojia tajiri, tukilenga Kiamhariki na Kitigrinya. Kwa kuchanganya ugawaji vipashio msingi unaozingatia mofimu na upachikaji wa kiunzi unaotegemea FastText na Mafunzo ya Awali yanayobadilika kwa Lugha (LAPT), LGSE inaboresha utendaji mara kwa mara katika kazi nyingi za matumizi. Matokeo haya yanasisitiza manufaa ya kujumuisha muundo wa kimsamiati na kimofolojia katika modeli za NLP za lugha nyingi.

## 10. Mazingatio ya Kimaadili na Mapungufu

Vikwazo na Kazi ya Baadaye. Ingawa mfumo unaopendekezwa unaonyesha maboresho ya kuahidi, unakabiliwa na vikwazo kadhaa. Kwanza, unategemea rasilimali zilizofafanuliwa kimofolojia, ambazo bado ni chache kwa lugha nyingi zenye rasilimali chache, hivyo kuzuia utumikaji wake katika mazingira halisi ya lugha nyingi. Pili, muundo wa sasa unalenga usanifu unaotegemea kisimbaji kama vile XLM-R, hivyo kuzuia ujumuishaji wa moja kwa moja na modeli zinazotegemea kisimbuaji au za mfuatano-kwa-mfuatano zinazotumika sana katika tafsiri ya mashine na kazi nyingine za kizalishaji. Tatu, ujumuishaji wa Uanzishaji wa Upachikaji wa Sehemu Ndogo ya Neno Uliokita Kileksika huleta mzigo wa ziada wa kikokotozi ikilinganishwa na mbinu za ugawaji wa sehemu ndogo za neno zinazoendeshwa na marudio, jambo ambalo linaweza kuathiri uwezo wa kukua kwa misamiati mikubwa sana au mazingira ya utumiaji yenye rasilimali chache.

Kama kazi ya siku zijazo, tunapanga kupanua mfumo huu hadi usanifu wa kisimbuaji na kisimbaji–kisimbuaji, na kuruhusu matumizi yake katika tafsiri ya mashine na uundaji wa kizalishaji. Zaidi ya hayo, tunalenga kuchunguza mikakati ya uingizwaji wa msamiati dhidi ya upanuzi chini ya mipangilio hii ili kuelewa vyema usawa wao katika suala la ufanisi na utendaji katika familia mbalimbali za lugha.

Kuzingatia maadili. Kazi hii inatumia seti za data zinazopatikana kwa umma pekee, huku vyanzo vyote vikitajwa ipasavyo ili kuhakikisha uwazi. ChatGPT ilitumika tu kwa kuandika upya na uwazi wa lugha, hakuna maudhui ya kisayansi yaliyozalishwa. Seti za data zilizofafanuliwa za Kiamhari na Kitigrinya, modeli, na msimbo zitatolewa chini ya leseni ya ufikiaji wazi ili kusaidia usawa wa utafiti na ushirikishwaji. Hakuna taarifa binafsi zinazotambulika (PII) au maudhui nyeti yanayohusika. Shughuli zote za utafiti zinafuata miongozo ya kimaadili iliyowekwa kwa NLP, kwa kuzingatia usikivu wa lugha na utamaduni katika jamii za lugha zisizowakilishwa vya kutosha. Lengo letu ni kukuza maendeleo ya NLP kati ya lugha yenye uwajibikaji na ushirikishwaji.

## 11. Shukrani

Utafiti huu uliungwa mkono na Huduma ya Ubadilishanaji wa Kiakademia ya Ujerumani (DAAD) kupitia Mpango wa Hilde Domin (nambari ya ufadhili 57615863).

## Maelezo

1 https://hailaykidu.github.io/LGSE-Project-/

## 12. Marejeo

David Ifeoluwa Adelani, Jade Abbott, Graham Neubig, Daniel D'souza, Julia Kreutzer, Constantine Lignos, Chester Palen-Michel, Happy Buzaaba, Shruti Rijhwani, Sebastian Ruder, et al. 2021. Masakhaner: Named entity recognition for african languages. Transactions of the Association for Computational Linguistics, 9:1116–1131.

Orevaoghene Ahia, Sachin Kumar, Hila Gonen, Jungo Kasai, David Mortensen, Noah Smith, and Yulia Tsvetkov. 2023. Do all languages cost the same? tokenization in the era of commercial language models. In Proceedings of the 2023 Conference on Empirical Methods in Natural Language Processing, pages 9904–9923, Singapore. Association for Computational Linguistics.

Ehsaneddin Asgari, Yassine El Kheir, and Mohammad Ali Sadraei Javaheri. 2025. Morphbpe: A morpho-aware tokenizer bridging linguistic complexity for efficient llm training across morphologies. arXiv preprint arXiv:2502.00894.

Duygu Ataman and Marcello Federico. 2018. Compositional representation of morphologically-rich input for neural machine translation. In Proceedings of the 56th Annual Meeting of the Association for Computational Linguistics (Volume 2: Short Papers), pages 305–311, Melbourne, Australia. Association for Computational Linguistics.

Abhinand Balachandran. 2023. Tamil-llama: A new tamil language model based on llama 2. arXiv preprint arXiv:2311.05845.

M Ali Bayram, Ali Arda Fincan, Ahmet Semih Gümüş, Sercan Karakaş, Banu Diri, Savaş Yıldırım, and Demircan Çelik. 2025. Tokens with meaning: A hybrid tokenization approach for nlp. arXiv preprint arXiv:2508.14292.

Piotr Bojanowski, Edouard Grave, Armand Joulin, and Tomas Mikolov. 2017. Enriching word vectors with subword information. Transactions of the association for computational linguistics, 5:135–146.

Kaj Bostrom and Greg Durrett. 2020. Byte pair encoding is suboptimal for language model pretraining. In Findings of the Association for Computational Linguistics: EMNLP 2020, pages 4617–4624, Online. Association for Computational Linguistics.

Ethan C. Chau, Lucy H. Lin, and Noah A. Smith. 2020. Parsing with multilingual BERT, a small corpus, and a small treebank. In Findings of the Association for Computational Linguistics: EMNLP 2020, pages 1324–1334, Online. Association for Computational Linguistics.

ChangSu Choi, Yongbin Jeong, Seoyoon Park, Inho Won, HyeonSeok Lim, SangMin Kim, Yejee Kang, Chanhyuk Yoon, Jaewan Park, Yiseul Lee, HyeJin Lee, Younggyun Hahm, Hansaem Kim, and KyungTae Lim. 2024a. Optimizing language augmentation for multilingual large language models: A case study on Korean. In Proceedings of the 2024 Joint International Conference on Computational Linguistics, Language Resources and Evaluation (LREC-COLING 2024), pages 12514–12526, Torino, Italia. ELRA and ICCL.

ChangSu Choi, Yongbin Jeong, Seoyoon Park, Inho Won, HyeonSeok Lim, SangMin Kim, Yejee Kang, Chanhyuk Yoon, Jaewan Park, Yiseul Lee, et al. 2024b. Optimizing language augmentation for multilingual large language models: A case study on korean. arXiv preprint arXiv:2403.10882.

Kartikay Conneau, Alexis Workshop Khandelwal, Naman Goyal, Vishrav Chaudhary, Guillaume Wenzek, Francisco Guzmán, Edouard Grave, Myle Ott, Luke Zettlemoyer, and Veselin Stoyanov. 2020. Unsupervised cross-lingual representation learning at scale. In Proceedings of the 58th Annual Meeting of the Association for Computational Linguistics, pages 8440–8451, Online. Association for Computational Linguistics.

Yiming Cui, Ziqing Yang, and Xin Yao. 2023. Efficient and effective text encoding for chinese llama and alpaca. arXiv preprint arXiv:2304.08177.

Wietse de Vries and Malvina Nissim. 2021. As good as new. how to successfully recycle English GPT-2 to make models for other languages. In Findings of the Association for Computational Linguistics: ACL-IJCNLP 2021, pages 836–846, Online. Association for Computational Linguistics.

Konstantin Dobler and Gerard de Melo. 2023. FOCUS: Effective embedding initialization for monolingual specialization of multilingual models. In Proceedings of the 2023 Conference on Empirical Methods in Natural Language Processing, pages 13440–13454, Singapore. Association for Computational Linguistics.

C. M. Downey, Terra Blevins, Dhwani Serai, Dwija Parikh, and Shane Steinert-Threlkeld. 2024. Targeted multilingual adaptation for low-resource language families. In Findings of the Association for Computational Linguistics: EMNLP 2024, pages 15647–15663, Miami, Florida, USA. Association for Computational Linguistics.

Angela Fan, Shruti Bhosale, Holger Schwenk, Zhiyi Ma, Ahmed El-Kishky, Siddharth Goyal, Mandeep Baines, Onur Celebi, Guillaume Wenzek, Vishrav Chaudhary, et al. 2021. Beyond english-centric multilingual machine translation. Journal of Machine Learning Research, 22(107):1–48.

Kazuki Fujii, Taishi Nakamura, Mengsay Loem, Hiroki Iida, Masanari Ohi, Kakeru Hattori, Hirai Shota, Sakae Mizuki, Rio Yokota, and Naoaki Okazaki. 2024. Continual pre-training for cross-lingual llm adaptation: Enhancing japanese language capabilities. arXiv preprint arXiv:2404.17790.

Takuro Fujii, Koki Shibata, Atsuki Yamaguchi, Terufumi Morishita, and Yasuhiro Sogawa. 2023. How do different tokenizers perform on downstream tasks in scriptio continua languages?: A case study in Japanese. In Proceedings of the 61st Annual Meeting of the Association for Computational Linguistics (Volume 4: Student Research Workshop), pages 39–49, Toronto, Canada. Association for Computational Linguistics.

Fitsum Gaim, Wonsuk Yang, and Jong C. Park. 2021. Tlmd: Tigrinya language modeling dataset. [Dataset].

Rob van der Goot, Anette Jensen, Emil Allerslev Schledermann, Mikkel Wildner Kildeberg, Nicolaj Larsen, Mike Zhang, and Elisa Bassignana. 2025. MorSeD: Morphological segmentation of Danish and its effect on language modeling. In Proceedings of the Joint 25th Nordic Conference on Computational Linguistics and 11th Baltic Conference on Human Language Technologies (NoDaLiDa/Baltic-HLT 2025), pages 223–229, Tallinn, Estonia. University of Tartu Library.

Viktor Hangya, Silvia Severini, Radoslav Ralev, Alexander Fraser, and Hinrich Schütze. 2023. Multilingual word embeddings for low-resource languages using anchors and a chain of related languages. In Proceedings of the 3rd Workshop on Multi-lingual Representation Learning (MRL), pages 95–105, Singapore. Association for Computational Linguistics.

Tatsuya Hiraoka, Hiroyuki Shindo, and Yuji Matsumoto. 2019. Stochastic tokenization with a language model for neural text classification. In Proceedings of the 57th Annual Meeting of the Association for Computational Linguistics, pages 1620–1629.

Valentin Hofmann, Hinrich Schuetze, and Janet Pierrehumbert. 2022. An embarrassingly simple method to mitigate undesirable properties of pretrained language model tokenizers. In Proceedings of the 60th Annual Meeting of the Association for Computational Linguistics (Volume 2: Short Papers), pages 385–393, Dublin, Ireland. Association for Computational Linguistics.

Haris Jabbar. 2023. Morphpiece: A linguistic tokenizer for large language models. arXiv preprint arXiv:2307.07262.

Guillaume Lample, Myle Ott, Alexis Conneau, Ludovic Denoyer, and Marc'Aurelio Ranzato. 2018. Phrase-based & neural unsupervised machine translation. In Proceedings of the 2018 Conference on Empirical Methods in Natural Language Processing, pages 5039–5049, Brussels, Belgium. Association for Computational Linguistics.

Celio Larcher, Marcos Piau, Paulo Finardi, Pedro Gengo, Piero Esposito, and Vinicius Caridá. 2023. Cabrita: closing the gap for foreign languages. arXiv preprint arXiv:2308.11878.

Tomasz Limisiewicz, Jiří Balhar, and David Mareček. 2023. Tokenization impacts multilingual language modeling: Assessing vocabulary allocation and overlap across languages. In Findings of the Association for Computational Linguistics: ACL 2023, pages 5661–5681, Toronto, Canada. Association for Computational Linguistics.

Peiqin Lin, Shaoxiong Ji, Jörg Tiedemann, André FT Martins, and Hinrich Schütze. 2024. Mala-500: Massive language adaptation of large language models. arXiv preprint arXiv:2401.13303.

Xin Liu, Baosong Yang, Dayiheng Liu, Haibo Zhang, Weihua Luo, Min Zhang, Haiying Zhang, and Jinsong Su. 2021. Bridging subword gaps in pretrain-finetune paradigm for natural language generation. In Proceedings of the 59th Annual Meeting of the Association for Computational Linguistics and the 11th International Joint Conference on Natural Language Processing (Volume 1: Long Papers), pages 6001–6011, Online. Association for Computational Linguistics.

Yihong Liu, Peiqin Lin, Mingyang Wang, and Hinrich Schuetze. 2024. OFA: A framework of initializing unseen subword embeddings for efficient large-scale multilingual continued pretraining. In Findings of the Association for Computational Linguistics: NAACL 2024, pages 1067–1097, Mexico City, Mexico. Association for Computational Linguistics.

Benjamin Minixhofer, Fabian Paischer, and Navid Rekabsaz. 2022. WECHSEL: Effective initialization of subword embeddings for cross-lingual transfer of monolingual language models. In Proceedings of the 2022 Conference of the North American Chapter of the Association for Computational Linguistics: Human Language Technologies, pages 3992–4006, Seattle, United States. Association for Computational Linguistics.

Md Mofijul Islam, Gustavo Aguilar, Pragaash Ponnusamy, Clint Solomon Mathialagan, Chengyuan Ma, and Chenlei Guo. 2022. A vocabulary-free multilingual neural tokenizer for end-to-end task learning. In Proceedings of the 7th Workshop on Representation Learning for NLP, pages 91–99, Dublin, Ireland. Association for Computational Linguistics.

Benjamin Muller, Antonios Anastasopoulos, Benoît Sagot, and Djamé Seddah. 2021. When being unseen from mBERT is just the beginning: Handling new languages with multilingual language models. In Proceedings of the 2021 Conference of the North American Chapter of the Association for Computational Linguistics: Human Language Technologies, pages 448–462, Online. Association for Computational Linguistics.

Nandini Mundra, Aditya Nanda Kishore Khandavally, Raj Dabre, Ratish Puduppully, Anoop Kunchukuttan, and Mitesh M Khapra. 2024. An empirical comparison of vocabulary expansion and initialization approaches for language models. In Proceedings of the 28th Conference on Computational Natural Language Learning, pages 84–104, Miami, FL, USA. Association for Computational Linguistics.

Arijit Nag, Soumen Chakrabarti, Animesh Mukherjee, and Niloy Ganguly. 2025. Efficient continual pre-training of LLMs for low-resource languages. In Proceedings of the 2025 Conference of the Nations of the Americas Chapter of the Association for Computational Linguistics: Human Language Technologies (Volume 3: Industry Track), pages 304–317, Albuquerque, New Mexico. Association for Computational Linguistics.

Arijit Nag, Bidisha Samanta, Animesh Mukherjee, Niloy Ganguly, and Soumen Chakrabarti. 2023. Entropy-guided vocabulary augmentation of multilingual language models for low-resource tasks. In Findings of the Association for Computational Linguistics: ACL 2023, pages 8619–8629, Toronto, Canada. Association for Computational Linguistics.

Xuan-Phi Nguyen, Wenxuan Zhang, Xin Li, Mahani Aljunied, Zhiqiang Hu, Chenhui Shen, Yew Ken Chia, Xingxuan Li, Jianyu Wang, Qingyu Tan, Liying Cheng, Guanzheng Chen, Yue Deng, Sen Yang, Chaoqun Liu, Hang Zhang, and Lidong Bing. 2024. SeaLLMs - large language models for Southeast Asia. In Proceedings of the 62nd Annual Meeting of the Association for Computational Linguistics (Volume 3: System Demonstrations), pages 294–304, Bangkok, Thailand. Association for Computational Linguistics.

Kyubyong Park, Joohong Lee, Seongbo Jang, and Dawoon Jung. 2020. An empirical study of tokenization strategies for various Korean NLP tasks. In Proceedings of the 1st Conference of the Asia-Pacific Chapter of the Association for Computational Linguistics and the 10th International Joint Conference on Natural Language Processing, pages 133–142, Suzhou, China. Association for Computational Linguistics.

Aleksandar Petrov, Emanuele La Malfa, Philip Torr, and Adel Bibi. 2023. Language model tokenizers introduce unfairness between languages. Advances in neural information processing systems, 36:36963–36990.

Jonas Pfeiffer, Ivan Vulić, Iryna Gurevych, and Sebastian Ruder. 2020. Mad-x: An adapter-based framework for multi-task cross-lingual transfer. In Proceedings of the 2020 Conference on Empirical Methods in Natural Language Processing (EMNLP), pages 7654–7673.

Trinh Pham, Khoi Le, and Anh Tuan Luu. 2024. UniBridge: A unified approach to cross-lingual transfer learning for low-resource languages. In Proceedings of the 62nd Annual Meeting of the Association for Computational Linguistics (Volume 1: Long Papers), pages 3168–3184, Bangkok, Thailand. Association for Computational Linguistics.

Phillip Rust, Jonas Pfeiffer, Ivan Vulić, Sebastian Ruder, and Iryna Gurevych. 2021. How good is your tokenizer? on the monolingual performance of multilingual language models. In Proceedings of the 59th Annual Meeting of the Association for Computational Linguistics and the 11th International Joint Conference on Natural Language Processing (Volume 1: Long Papers), pages 3118–3135, Online. Association for Computational Linguistics.

Rico Sennrich, Barry Haddow, and Alexandra Birch. 2016. Neural machine translation of rare words with subword units. In Proceedings of the 54th Annual Meeting of the Association for Computational Linguistics (Volume 1: Long Papers), pages 1715–1725, Berlin, Germany. Association for Computational Linguistics.

Jimin Sun, Patrick Fernandes, Xinyi Wang, and Graham Neubig. 2023. A multi-dimensional evaluation of tokenizer-free multilingual pretrained models. In Findings of the Association for Computational Linguistics: EACL 2023, pages 1725–1735, Dubrovnik, Croatia. Association for Computational Linguistics.

Tilahun Abedissa Taffa, Ricardo Usbeck, and Yaregal Assabie. 2024. Low resource question answering: An Amharic benchmarking dataset. In Proceedings of the Fifth Workshop on Resources for African Indigenous Languages @ LREC-COLING 2024, pages 124–132, Torino, Italia. ELRA and ICCL.

Hailay Kidu Teklehaymanot, Dren Fazlija, Niloy Ganguly, Gourab Kumar Patro, and Wolfgang Nejdl. 2024. TIGQA: An expert-annotated question-answering dataset in Tigrinya. In Proceedings of the 2024 Joint International Conference on Computational Linguistics, Language Resources and Evaluation (LREC-COLING 2024), pages 16142–16161, Torino, Italia. ELRA and ICCL.

Hailay Kidu Teklehaymanot, Dren Fazlija, and Wolfgang Nejdl. 2025a. Movoc: Morphology-aware subword construction for ge'ez script languages. arXiv preprint arXiv:2509.08812.

Hailay Kidu Teklehaymanot, Gebrearegawi Gebremariam Gidey, and Wolfgang Nejdl. 2025b. Low-resource english–tigrinya mt: Leveraging multilingual models, custom tokenizers, and clean evaluation benchmarks. In 2025 3rd International Conference on Foundation and Large Language Models (FLLM), pages 121–128.

Hailay Kidu Teklehaymanot and Wolfgang Nejdl. 2025. Tokenization disparities as infrastructure bias: How subword systems create inequities in llm access and efficiency. In 2025 3rd International Conference on Foundation and Large Language Models (FLLM), pages 822–828.

Asahi Ushio, Yi Zhou, and Jose Camacho-Collados. 2023. Efficient multilingual language model compression through vocabulary trimming. In Findings of the Association for Computational Linguistics: EMNLP 2023, pages 14725–14739, Singapore. Association for Computational Linguistics.

Hai Wang, Dian Yu, Kai Sun, Jianshu Chen, and Dong Yu. 2019. Hai wang, dian yu, kai sun, janshu chen, and 791 dong yu. 2019. improving pretrained multilingual 792 models with vocabulary expansion. arxiv preprint 793 arxiv:1909.12440. In Proceedings of the 23rd Conference on Computational Natural Language Learning (CoNLL), pages 316–327, Hong Kong, China. Association for Computational Linguistics.

Hailemariam Mehari Yohannes and Toshiyuki Amagasa. 2022. A method of named entity recognition for tigrinya. ACM SIGAPP Applied Computing Review, 22(3):56–68.
