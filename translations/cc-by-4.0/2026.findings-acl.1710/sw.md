> Machine translation (sw) of "Cross-lingual Matryoshka Representation Learning across Speech and Text" by Yaya SY, Dioula Doucouré, Christophe Cerisara, Irina Illina, https://aclanthology.org/2026.findings-acl.1710/, licensed Creative Commons Attribution 4.0 International (https://creativecommons.org/licenses/by/4.0/). Translation by Ernst van Gassen (Arktos AI Lab), made with open models (fix-deepseek-v4-pro, glossary, madlad-7b, opus-mt, qwen3.6-27b, rescue-deepseek-v4-pro); checked against the original by automated review, and sentences with errors were replaced by another open-model translation; not reviewed by a human; changes were made.

## Ujifunzaji wa Uwakilishi wa Matryoshka Kati ya Lugha katika Usemi na Maandishi

Yaya SY, Dioula Doucouré, Christophe Cerisara, Irina Illina

**Taasisi**  
Yaya Sy1, Dioula Doucouré2, Christophe Cerisara1, Irina Illina1,  
1LORIA, CNRS, 2Soynade Research,  
Correspondence: 

## Muhtasari

Wazungumzaji wa lugha zisizowakilishwa vya kutosha wanakabiliwa na kizuizi cha lugha, kwani maarifa mengi mtandaoni yako katika lugha chache zinazotawala, na kizuizi cha modi, kwa kuwa taarifa kwa kiasi kikubwa zinategemea maandishi huku lugha nyingi zikiwa za mdomo kimsingi. Tunashughulikia hili kwa Kifaransa-Kiwolof kwa kufunza modeli ya kwanza ya upachikaji wa Matryoshka ya sauti na maandishi ya lugha mbili, inayowezesha utafutaji wa ufanisi wa maandishi ya Kifaransa kutoka kwa maswali ya sauti ya Kiwolof bila kutegemea mifumo ghali ya ASR-na-tafsiri. Tunatanguliza mifumo ya usimamizi wa data kwa kiwango kikubwa na benchmark mpya, tunalinganisha mikakati ya uundaji wa modeli, na tunaonyesha kuwa muunganisho wa modi ndani ya modeli ya Matryoshka ya maandishi iliyogandishwa hufanya kazi vizuri zaidi. Ingawa imefunzwa kwa ajili ya urejeshaji tu, modeli inajumlisha vizuri kwa kazi nyingine, kama vile utambuzi wa dhamira ya usemi, ikionyesha ujifunzaji wa uwakilishi wa jumla wa semantiki. Hatimaye, tunachambua usawa wa gharama-usahihi katika vipimo na daraja za Matryoshka, tukionyesha kuwa taarifa imejikita katika vipengele vichache tu, ikipendekeza uwezekano wa maboresho ya ufanisi. Msimbo, modeli, na seti za data zitatolewa: https://github.com/soynade-research/oolel-embed

## 1 Utangulizi

## 1.1 Msukumo

Ufikiaji wa taarifa unazuiliwa na vizuizi viwili vikuu. Kwanza, kikwazo cha lugha: maudhui mengi yameandikwa katika lugha chache zenye rasilimali nyingi. Pili, kikwazo cha namna ya kuwasilisha: mifumo ya urejeshaji taarifa huchukulia maswali yanayotegemea maandishi, ilhali lugha nyingi zenye uwakilishi mdogo kimsingi ni za mazungumzo. Mifumo ya jadi ya mfululizo ya ASR-tafsiri ni ghali na huathiriwa na usambazaji wa makosa. Tunashughulikia hili kwa kufunza modeli za uwakilishi wa Matryoshka za usemi-maandishi kati ya lugha, kuwezesha urejeshaji wa moja kwa moja wa nyaraka za maandishi kutoka kwa maswali ya usemi kwa kubadilishana kwa usahihi na gharama kunakonyumbulika.

Tunazingatia Wolof-Kifaransa kama uchunguzi kifani unaowakilisha na unaojikita kijamii. Wolof inazungumzwa hasa nchini Senegal na ni hasa ya mdomo. Kutokana na historia ya kikoloni, maudhui ya kiutawala, kielimu, na ya taarifa yanayowahusu wazungumzaji wa Wolof yanapatikana kwa Kifaransa, lakini wazungumzaji wengi wa Wolof wana ujuzi mdogo wa kusoma na kuandika Kifaransa. Hii inaleta kutolingana muhimu: taarifa kwa wazungumzaji wa Wolof ipo katika maandishi ya Kifaransa, ilhali namna yao ya asili ya kuuliza ni usemi wa Wolof, na kufanya urejeshaji unaotegemea usemi kati ya lugha kuwa suluhisho la kivitendo.

## 1.2 Kazi Zinazohusiana

Modeli za Lugha ya Usemi hupanua LLM kwa uelewa wa usemi kwa kuunganisha kisimbuzi cha usemi (Wu et al., 2023; Pareras et al., 2025; Lam et al., 2025). Vivyo hivyo, tunaongeza uwezo wa usemi kwa LLM za upachikaji, jambo ambalo bado halijachunguzwa sana ikilinganishwa na LLM zalishaji.

Mafunzo ya Uwakilishi wa Matryoshka (MRL) (Kusupati et al., 2022) hupunguza gharama za upelekaji kwa kujifunza uwakilishi katika vipimo vingi kwa wakati mmoja, hivyo kuwezesha uchaguzi rahisi wa kipimo wakati wa makisio. Hili limejumlishwa kwa LLM za lugha-taswira na sauti-taswira (Hu et al., 2024; Cai et al., 2024; Cappellazzo et al., 2025) kwa mgandamizo wa mfuatano katika undani tofauti. Ubunifu mkuu wa kazi yetu ni kwamba tunapanua hili kwa urejeshaji wa usemi-maandishi kati ya lugha. Tunachanganua usawa wa utendaji na gharama wa matryoshka na daraja zake, tukitoa matokeo muhimu kuhusu jinsi taarifa inavyowakilishwa na vipimo tofauti.

Modeli za Uwakilishi za Lugha Nyingi (Conneau et al., 2019; Devlin et al., 2018; Tang et al., 2020) zinaonyesha uhamishaji imara kati ya lugha kwa lugha zenye rasilimali chache lakini kwa ujumla hazijaundwa kwa ajili ya urejeshaji. Kazi ya hivi karibuni (Schmidt et al., 2024) inaunganisha kisimbuzi cha tafsiri ya mashine cha lugha nyingi sana kama vile NLLB ndani ya LLM ili kutoa uwakilishi kati ya lugha kwa zaidi ya lugha 200. Tunaonyesha kuwa modeli ndogo mara 10, iliyoimarishwa kwa uwezo wa usemi na kufunzwa zaidi kwenye data sintetiki ya lugha mbili iliyosimamiwa, sio tu inasaidia urejeshaji bali pia hujifunza uwakilishi imara unaohamishika kwa kazi zisizo za urejeshaji.

p02-01.png

Kielelezo 1: Mfumo wa data ya usemi. Data ghafi huchujwa kupitia Utenganishaji wa Chanzo, Diarization, VAD, na Uchujaji wa Ubora. Usemi unaotokana hunakiliwa, unukuzi mbovu (kwa rangi nyekundu) huchujwa, kisha hutumika kuzalisha hadithi za Kifaransa, mazungumzo na nyaraka za blogu.

Usanifu wa mtindo wa CLIP (Radford et al., 2021) hutumia visimbuzi mahususi kwa modi vyenye malengo ya utofautishaji. CLAP (Elizalde et al., 2022) hupanua hili kwa maandishi-sauti. Tunaonyesha kuwa modeli hizi za Dual-encoder hufanya kazi kwa kazi rahisi kama vile urejeshaji wa unukuzi lakini zinatatizika na urejeshaji wa usemi-hadi-hati kati ya lugha unaohitaji uelewa wa maana.

## 2 Seti za Data

Ili kukabiliana na uhaba wa data ya urejeshaji wa usemi wa Kiwolof na maandishi ya Kifaransa, tunategemea hasa nyaraka sintetiki. Kwanza tunaelezea mifumo ya ukusanyaji wa data za mafunzo kwa data ya maandishi pekee na data ya usemi-maandishi, kisha tunatanguliza seti za data za tathmini. Katika kazi hii, swala ni usemi au maandishi yoyote yanayotumika kama swala la urejeshaji, iwe ni swali au la.

## 2.1 Seti za Data za Mafunzo

Seti ya Data ya Mafunzo ya Maandishi Pekee. Tunakusanya data kutoka vyanzo vitatu: (1) mMARCO ya Kifaransa (Bonifacio et al., 2021) ikiwa na maswali yaliyotafsiriwa kwa Wolof, (2) kurasa za wavuti za Kifaransa cha Senegal, ambapo tunazalisha kwa sintetiki maswali ya Kifaransa kisha kuyatafsiri kwa Wolof. Tunaongeza seti ya data ya mafunzo kwa (3) seti za data za Kifaransa za kujibu maswali, ambapo maswali yanatafsiriwa kwa Wolof. Tunaongeza jozi za tafsiri za Wolof-Kifaransa kwa ajili ya uhamishaji kati ya lugha. Jumla ya seti ya data ya mafunzo ya maandishi pekee inatoa jozi 1,176,908 za swali (Wolof) na hati (Kifaransa), zinazolingana na vipashio msingi 593,284,495 vya hati.

Kukusanya Maswali ya Usemi wa Wolof Tunakusanya data ya usemi kwa kutafuta mwenyewe usemi asilia na usiopangwa (podikasti, vipindi vya redio, n.k.) kwa kuvinjari wavuti na kusikiliza sauti. Tunatenga maudhui yaliyosomwa kama vile vitabu vya sauti. Data iliyokwanguliwa kutoka vyanzo hivi inatoa 1.4TB ya sauti, lakini inahitaji uchakataji wa awali kwa ajili ya mafunzo. Tunatathmini njia mbalimbali za kuchuja na kuchagua ile inayoondoa kwa ufanisi ukimya mrefu, viitikio vya kupita kiasi, na mwingiliano usioeleweka. Njia ya kuchuja inawasilishwa katika Kielelezo 1. Tunapitia sauti ghafi ya 1.4TB na kutumia, kwa mpangilio: Utenganishaji wa Chanzo ili kutenga usemi kutoka kwa sauti nyingine, Diarization kutoka pyannote (Plaquet na Bredin, 2023; Bredin, 2023) ili kugawanya sauti kwa mzungumzaji, na Ugunduzi wa Shughuli za Sauti kutoka Silero-VAD (Team, 2024) ili kuhifadhi sehemu zenye usemi. Hatimaye, tunahifadhi tu matamshi ya kati ya sekunde 3-30 yenye alama ya ubora ya DNSMOS (Reddy et al., 2021) juu ya 3.2, na kusababisha masaa 860 ya maswali ya sauti ya Wolof ya ubora wa juu.

Hati Sintetiki za Kifaransa. Kuanzia maswali ya usemi wa Wolof, tunaunda hati za Kifaransa. Kwanza tunanukuu sauti ya Wolof kwa kutumia Modeli ya Lugha ya Sauti ya Wolof (Sy et al., 2025), kisha tunachuja manukuu kulingana na perplexity na utofauti wa msamiati (uwiano wa neno la kipekee kwa jumla ya maneno), tukihifadhi takriban robo moja ya masaa 860 ya awali ya jozi za sauti-maandishi ya Wolof. Unukuzi wa Wolof uliochujwa hutafsiriwa kwa Kifaransa, na tafsiri hizi hutumika kuzalisha aina tatu za nyaraka sintetiki kwa kutumia Gemini-2.5-Flash: hadithi, mazungumzo, na machapisho ya blogu za wavuti.

Seti ya Data ya Kufuata Maelekezo. Katika hali za ulimwengu halisi, hifadhidata ni tofauti: ingizo lilelile linaweza kuendana na nyaraka lengwa nyingi. Kwa mfano, kwa swala lilelile la usemi wa Wolof, inawezekana kurejesha katika hifadhidata ama unukuzi wa Wolof unaoendana au nyaraka ya Kifaransa. Modeli za upachikaji zinazofuata maelekezo (Peng et al., 2024) hushughulikia hili kwa kuambatisha maelezo ya kazi kwenye swala. Kwa hivyo, tunafunza modeli ya upachikaji wa kazi nyingi ambayo inaweza kuelekezwa wakati wa makisio, badala ya kuboresha kwa ajili ya urejeshaji wa nyaraka za Kifaransa pekee. Mbali na urejeshaji wa nyaraka, tunajumuisha urejeshaji wa tafsiri ya usemi (kurejesha tafsiri za Kifaransa kutoka kwa usemi wa Wolof) na urejeshaji wa unukuzi (kurejesha unukuzi wa Wolof kutoka kwa usemi), ambao ni muhimu kwa matumizi kama vile utambuzi wa maneno muhimu. Kiambatisho A.1 kinaeleza kwa kina seti ya data kwa kazi hizi za ziada.

## 2.2 Seti za Data za Majaribio

Ili kutathmini modeli, tunatanguliza benchmark mbili za urejeshaji wa hati kutoka Wolof hadi Kifaransa. Ya kwanza inatokana na SIB-Fleurs, benchmark inayotegemea mgawanyo wa majaribio wa Fleurs. Benchmark ya pili inategemea mgawanyo wa majaribio wa Kallaama (Gauthier et al., 2024). Tunafafanua baadaye benchmark zote mbili.

Kisanifu 1: Seti za Data za Tathmini za urejeshaji wa hati za Kifaransa kutoka kwa maswali ya Wolof.

Tunatanguliza Kallaama-Retrieval-Eval na Fleurs-Retrieval-Eval, seti mbili za data za kutathmini urejeshaji wa hati za Kifaransa kutoka kwa maswali ya maandishi/usemi ya Wolof.

Fleurs-Retrieval-Eval Kwa sababu data zetu nyingi za mafunzo ni sintetiki, tunatathmini kwenye benchmark asilia kabisa. Tunaanza kutoka SIB-Fleurs (Schmidt et al., 2025), seti ya data ya uainishaji wa mada ya usemi ya lugha nyingi inayotegemea mgawanyo wa majaribio wa Fleurs (Conneau et al., 2022). Kwa kutumia tafsiri za Kifaransa za usemi wa Wolof, tunatafuta nyaraka za Kifaransa zinazofaa zaidi kutoka kwenye wavuti, na kuchuja kwa mikono kesi ambapo kikwanguaji kinashindwa au kinarudisha matokeo yasiyofaa. Nyaraka zilizotafutwa zinatumika kama zilivyo, bila kusafishwa au kufupishwa, ili kuakisi matumizi ya ulimwengu halisi. Seti ya data inayotokana ya Fleurs-Retrieval-Eval ina jozi 166 za usemi wa Wolof na nyaraka za maandishi za Kifaransa zinazolingana.

Kallaama-Retrieval-Eval Baada ya uthibitishaji wa mikono na kusikiliza sauti ya Fleurs, tuligundua kuwa usemi wa Wolof si wa asili, kwani wazungumzaji wanasitasita na wanazungumza kwa sauti ya chini. Tutathibitisha kwa majaribio na kueleza hili baadaye katika Sehemu ya 5 ya uchambuzi. Tunapendekeza seti nyingine ya data ya tathmini inayotegemea mgawanyo wa majaribio wa Kallaama (Gauthier et al., 2024), seti ya data ambapo wazungumzaji asilia wa Wolof wanazungumza kwa asili, na usemi unanakiliwa na wataalamu. Kutoka kwenye mgawanyo wa majaribio, tunachagua maswali 150 marefu zaidi ya usemi ambayo hayazidi sekunde 30, kuhakikisha maswali yenye taarifa nyingi huku tukiheshimu vikwazo vya urefu wa ingizo la mifano ya kisasa ya usemi. Tunatafsiri unukuzi katika Kifaransa na kutumia Gemini-2.5-Pro kuzalisha kwa njia ya sintetiki aina tatu za hati: mazungumzo, machapisho ya blogu, na hadithi. Seti ya tathmini inayotokana ina maswali 150 ya usemi na maandishi ya Wolof, kila moja ikiwa imeunganishwa na hati tatu za Kifaransa zinazolingana.

## 3 Uundaji wa Modeli

p03-02.png

Kielelezo 2: Usanifu wa Mchanganyiko wa Kuchelewa dhidi ya Uwili. Katika mbinu ya Mchanganyiko wa Kuchelewa, usemi husimbwa kwa HuBERT, kisha mfuatano hupunguzwa sampuli na CNN (x2), kukadiriwa kwa upachikaji wa LLM kwa matriki W, kuunganishwa na vipachikaji vya kipashio msingi vya ingizo, na kisha yote hupelekwa kwa LLM ya upachikaji wa Matryoshka. Katika usanifu Uwili, vipengele vya HuBERT huunganishwa katika kiwango cha mfuatano kwa kutumia kiunganishi chenye msingi wa umakini, kisha kukadiriwa kwa matriki W mahususi kwa vipimo ili kupata vipachikaji vya Matryoshka. Katika usanifu wote wawili, hati za maandishi hupachikwa kwa kutumia LLM ya upachikaji wa Matryoshka ya maandishi pekee.

Ili kuwezesha uchaguzi rahisi wa vipimo wakati wa makisio, Mafunzo ya Uwakilishi wa Matryoshka (Kusupati et al., 2022) huboresha hasara ya pamoja ya urejeshaji katika vipimo tofauti. Kwa kuzingatia hasara ya mafunzo L na vipimo vya Matryoshka M = {d<sub>1</sub>, d<sub>2</sub>, · · · , d<sub>m</sub>} ambapo d<sub>1</sub> < d<sub>2</sub> < · · · < d<sub>m</sub>, modeli huboresha hasara hii ya pamoja:

p03-03.png

ambapo Q ni matriki ya upachikaji wa maswali, D ni matriki ya upachikaji wa hati, na : m inarejelea opereta ya kukata ya PyTorch. Tunatumia InfoNCE (van den Oord et al., 2019) kama hasara ya urejeshaji, ikiwa na hasi za ndani ya kundi, ikimaanisha kwa kila jozi ya swali-hati, hasi ni hati nyingine zote katika kundi. Kisha, tunaeleza kwa undani modeli za maandishi tu na za modi nyingi: Late-Fusion na Dual encoders (angalia Picha 2).

## 3.1 Upachikaji wa Maandishi tu

Tunatumia Qwen3-0.6-Embedding, LLM ya Upachikaji ya MRL inayoweza kuwakilisha maandishi katika vipimo 32, 64, 128, 256, 512, na 1024. Kwa kuwa mafunzo ya Matryoshka ni ya gharama kubwa wakati kuna vipimo vingi mno, kutokana na ujumlisho wa hasara, tunatumia tu vipimo 128, 256, 512, na 1024. Kwanza tunaboresha Qwen3-0.6-Embedding kwenye data ya maandishi pekee iliyowasilishwa hapo awali, ili modeli ijifunze uwakilishi kati ya lugha kati ya Wolof na Kifaransa. Modeli hii inafunzwa kwa hasara ya InfoNCE ya ndani ya kundi. Ifuatayo, tunatanguliza na kuchunguza mbinu mbili za kuunganisha modi ya usemi ndani ya modeli hii ya maandishi pekee.

Bidhaa 2: Modeli za uwakilishi wa usemi na maandishi kati ya lugha kwa Wolof na Kifaransa

Tunatanguliza mfululizo wa modeli za urejeshaji za Matryoshka kati ya lugha kwa Wolof na Kifaransa. Hii inajumuisha modeli za uwakilishi wa maandishi pekee na za usemi-maandishi.

## 3.2 Muunganisho wa Kuchelewa wa Modi

Muunganisho wa Kuchelewa (Liu et al., 2023; Wu et al., 2023) ni mbinu rahisi na bora ya kuunganisha uwezo wa kuona au usemi katika LLM zilizofunzwa awali. Katika mbinu hii, vipengele vya usemi kutoka kwa kisimbuzi cha usemi na upachikaji wa vipashio msingi vya maandishi kutoka kwa safu ya upachikaji hutolewa kando na kisha kuunganishwa kabla ya kuingizwa kwenye modeli ya lugha iliyofunzwa awali. Muunganisho huo ni wa kuchelewa kwa sababu modi hizo mbili huingiliana tu ndani ya modeli ya lugha, tofauti na muunganisho wa mapema, ambapo modi hizo huunganishwa kabla. Kwa kisimbuzi cha usemi, tunatumia modeli ya Wolof HuBERT iliyoendelea kufunzwa awali (Sy et al., 2025). Kielelezo cha 2 kinaonyesha mbinu hii. Usemi wa swala la Wolof unasambazwa kupitia HuBERT; badala ya kutumia tu safu ya mwisho, vipengele kutoka safu zote 12 za HuBERT vinaunganishwa, kupitishwa kupitia CNN ili kupunguza urefu wa mfuatano, na kukadiriwa kwenye nafasi ya upachikaji ya LLM kwa kutumia W. Upachikaji wa usemi unaotokana unaunganishwa katika kiwango cha mfuatano na upachikaji wa kipashio msingi cha ingizo na kusambazwa kwa LLM. Hati hiyo inapachikwa kivyake na LLM. Modeli hiyo inafunzwa mwisho-hadi-mwisho kwenye seti ya data ya Instruction-Following Speech-Text kwa kutumia hasara ya pamoja ya InfoNCE katika vipimo tofauti vya Matryoshka. Ni CNN na W pekee ndizo zinazofunzwa, huku HuBERT na LLM zikisalia zikiwa zimegandishwa.

## 3.3 Modi Mbili

Njia mbadala ni usanifu wa kisimbaji-mbili, sawa na CLIP (Radford et al., 2021) au CLAP (Elizalde et al., 2022), kama inavyoonyeshwa upande wa kulia wa Kielelezo 2. Utaratibu huu ni sawa na ule wa Late-Fusion, isipokuwa kwamba vipengele vya usemi havipelekwi kwa LLM. Katika mbinu hii, kitendakazi cha ujumlishaji kinahitajika ili kuweka vekta za mfuatano wa usemi kwenye vekta moja. Hili si la lazima katika Uchanganyaji wa Kuchelewa, ambao kwa kawaida hutumia utaratibu wa kukusanya wa Qwen3-0.6B-Embedding, yaani uwakilishi wa mwisho wa kipashio msingi. Kwa usanifu wa Aina-Mbili, tunatumia ujumlishaji unaotegemea umakini kwa swali linaloweza kujifunza. Tunafafanua kigezo cha swali la ujumlishaji q ∈ R<sup>1×d</sup>, na kwa kuzingatia vipengele vya HuBERT X ∈ R<sup>s×d</sup>, ujumlishaji unafafanuliwa kama softmax(qX<sup>T</sup>/√d)X

Ikilinganishwa na mbinu ya Muunganisho wa Kuchelewa, usanifu huu wa Dual-encoder una vikwazo makubwa. Kwanza, kwa asili ina uwezo mdogo wa kujieleza, kwani maswali ya usemi yanawakilishwa bila kina cha muktadha kinachotolewa na tabaka za Transformer za modeli ya lugha iliyofunzwa awali. Pili, mbinu ya Aina-Mbili haiendani na maelekezo ya kazi, kwa kuwa swali la usemi linasimbwa tu na moduli za usemi, ambazo haziwezi kuchakata maingizo ya maandishi. Kwa hivyo, ili kutoa uwezo zaidi wa kujieleza wakati wa mafunzo, tunafungulia HuBERT, na badala ya ukataji rahisi, tunaanzisha makadirio tofauti ya mstari yanayoweza kufunzwa kwa kila kipimo cha Matryoshka. Tunachunguza malengo mawili tofauti ya mafunzo kwa usanifu wa Aina-Mbili.

Dual - Urejeshaji. Mbinu hii ya kwanza hufunza usanifu wa Dual kwa hasara ya urejeshaji ya InfoNCE ya ndani ya kundi. Wakati wa mafunzo, LLM ya maandishi hugandishwa, kinyume na moduli za usemi ambazo hazijagandishwa.

Dual - Upangaji wa Swali. Tuligundua kuwa mbinu za Dual zilizofunzwa kwenye urejeshaji wa hati zinashindwa kufikia muunganiko mzuri, pengine kwa sababu modeli ya HuBERT yenye vigezo milioni 90 ni ndogo sana. Tunachunguza mbadala rahisi zaidi: kupanga uwakilishi wa swali la usemi wa Wolof na unukuzi wake kupitia ukenekaji. Kwa kuwa urejeshaji wa hati za Kifaransa kutoka kwa maswali ya maandishi ya Wolof hufanya kazi vizuri, kupanga uwakilishi wa maswali ya usemi na unukuzi wake kunapaswa kuwezesha urejeshaji wa hati za Kifaransa kutoka kwa usemi wa Wolof bila mafunzo ya moja kwa moja ya urejeshaji wa usemi kwa hati. Tunatumia hasara ya ukenekaji inayojumuisha hasara ya pamoja ya hasara ya ufanano wa cosine (CosineSimilarity katika PyTorch) na hasara ya l<sub>1</sub> (L1Loss katika PyTorch).

## 4 Majaribio

Mpangilio. Kwa kutumia maktaba ya Sentence-Transformers, tunatekeleza modeli nne: maandishi pekee, Late-Fusion, Dual-retrieval, na Dual-query alignment. Modeli zote zinafunzwa kwa kipindi 1 kwa ukubwa wa kundi 16, urefu wa juu 2048, na kiwango cha ujifunzaji 3 · 10<sup>−4</sup>. Modeli za maandishi pekee na za Muunganisho wa Kuchelewa zinafunzwa kwenye seti zao husika za data za maelekezo. Modeli za Kisimbaji-mbili zinatumia data sawa na Mchanganyiko wa Kuchelewa lakini bila maingizo, kwa kuwa swala linachakatwa tu na kisimbuzi cha usemi ambacho hakiwezi kuchakata maandishi.

Ukokotoaji. Tulitumia DeepSpeed kwa mafunzo yaliyosambazwa kwenye GPU 8xA100 ili kuboresha modeli ya upachikaji maandishi ya Qwen3-0.6B, kwa muda wa mafunzo wa saa 2. Kwa kuchukulia gharama ya kukodisha ya $1.40 kwa saa kwa kila A100, hii inalingana na makadirio ya gharama ya $22.4 kwa hatua hii. Miundo ya mchanganyiko wa kuchelewa na Uwili ni nafuu kufunza, kwa kuwa modeli ya upachikaji maandishi, ambayo ni sehemu kubwa zaidi, imegandishwa na ni kisawazisha sauti kidogo tu (katika mbinu ya mchanganyiko wa kuchelewa) au kisimbuzi sauti (katika mbinu ya Uwili) kinasasishwa. Modeli hizi zilifunzwa kwa kutumia GPU moja ya H100 kwa takriban saa 8.

## 4.1 Jaribio la 1: Kazi za Urejeshaji

Tathmini. Tunatathmini modeli zilizofunzwa kwenye Kallaama-Retrieval-Eval na Fleurs-Retrieval-Eval kwa kutumia nDCG, kipimo sanifu cha kutathmini mpangilio wa mifumo ya kupendekeza. nDCG@k hupima ubora wa mpangilio wa nyaraka k bora zilizorejeshwa kwa kulinganisha umuhimu wao uliopangwa kwa daraja na mpangilio bora, huku alama za juu zikionyesha upatanishi bora na ukweli wa msingi. Tunatekeleza hati ya tathmini kwa kutumia darasa la InformationRetrievalEvaluator kutoka Sentence-Transformers.

Baseline. Tunalinganisha modeli zetu za urejeshaji wa usemi-na-maandishi na NLLB-LLM2Vec (Schmidt et al., 2024), kisimbuzi cha maandishi pekee cha lugha nyingi kwa kiwango kikubwa kilichojengwa juu ya modeli ya tafsiri ya mashine ya NLLB na LLaMA3-8B, kilichofunzwa kupitia ukenekaji binafsi na kinachoauni zaidi ya lugha 200, ikijumuisha Kiwolofu. NLLB-LLM2Vec ina vigezo zaidi ya bilioni 8—takriban mara 10 zaidi ya modeli zetu, na hutoa upachikaji thabiti wa vipimo 4096, ilhali mbinu yetu hutoa upachikaji wa Matryoshka kuanzia vipimo 128 hadi 1024. Tunajumuisha pia msingi wa kulinganisha wa mfululizo, ambapo usemi hunakiliwa kwanza na kisha unukuzi hutumika kama swala la maandishi na modeli yetu ya maandishi pekee.

Matokeo. Jedwali la 1 linawasilisha matokeo ya urejeshaji kwenye seti ya data ya Kallaama-Retrieval-Eval. Modeli ya Muunganisho-Kuchelewa inazidi msingi wa kulinganisha wa NLLB-LLM2Vec wa maandishi pekee licha ya kuwa ndogo kwa mara 10 na kutumia vipimo vya upachikaji vichache kwa mara 4. Pia inazidi mbinu ya mfululizo, ambayo huathiriwa na uenezaji wa makosa ya unukuzi. Matokeo haya yanaonyesha kuwa kutumia moja kwa moja sifa za usemi kupitia Late-Fusion hupunguza mkusanyiko wa makosa na kutoa urejeshaji wenye ufanisi zaidi. Usanifu wa Dual hufanya vibaya kwa ujumla, ingawa mafunzo kwa lengo la urejeshaji hutoa matokeo bora kuliko Ulinganishaji wa Swali. Jedwali la 2 pia linaripoti matokeo kwenye seti ya data ya Fleurs-Retrieval-Eval. Ingawa Late-Fusion bado inafanya kazi vizuri zaidi, pengo la utendaji kwenye vipimo vya Matryoshka ni kubwa zaidi. Kama tunavyoonyesha baadaye, hii inatokana na ubora wa chini wa usemi katika Fleurs, ikionyesha kuwa vipimo vya juu vya Matryoshka vinafaa zaidi katika mazingira ya usemi wa ubora wa chini.

Matokeo 1: Late-Fusion inazidi usanifu wa Dual kwa ajili ya urekebishaji wa haraka wa modi mtambuka

Ikilinganishwa na usanifu wa Dual, Late-Fusion inaonyesha ujumlisho bora wa modi tofauti huku ikiwa na vigezo vichache vinavyoweza kufundishwa. Tunahitimisha kuwa Late-Fusion inaonyesha ujumlishaji bora wa kati ya modi.

## 4.2 Jaribio la 2: Utambuzi wa Neno Muhimu la Sauti

Tathmini. Tunatathmini modeli kwenye utambuzi wa neno muhimu la sauti kwa kutumia mgawanyo wa majaribio wa Urban Bus (DIOP, 2021), seti ya data ya maeneo ya kawaida katika jiji la Dakar. Kazi ni kutambua kituo au eneo la kawaida linalotamkwa na mtumiaji. Hii ni hasa urejeshaji wa unukuzi, na modeli zetu zimejifunza kazi kama hizo wakati wa mafunzo.

Matokeo. Jedwali la 3 linaripoti Utambuzi wa Neno Muhimu Recall na Alama za F1 katika vipimo vya Matryoshka. Kuhusu kazi za urejeshaji, mbinu ya Muunganisho wa Kuchelewa inashinda usanifu wa Uwili katika vipimo vyote. Ikilinganishwa na matokeo ya urejeshaji katika Majedwali 1 na 2, utendaji wa usanifu wa Uwili ni wa juu kwa ujumla, ikipendekeza kuwa kwa kazi zisizo na mahitaji makubwa ya kisemantiki kama vile urejeshaji wa unukuzi, usanifu wa Uwili unaweza kuwa suluhisho linalowezekana. Kufunza usanifu wa Dual kwa lengo la Upangaji wa Swali kunatoa utendaji bora kuliko lengo la urejeshaji.

p06-01.png

Jedwali 1: Matokeo ya urejeshaji wa hati nDCG@5 na nDCG@10 kwenye Kallaama-Retrieval-Eval kwa mbinu tofauti katika vipimo. NLLB-LLM2Vec si Matryoshka na inatumia kipimo kamili cha modeli (4096), huku mbinu nyingine zikitumia vipimo vya Matryoshka. Mbinu yenye utendaji bora zaidi inayotegemea usemi imepakwa rangi na alama bora zimeandikwa kwa herufi nzito.

p06-02.png

Jedwali 2: Matokeo ya urejeshaji wa hati nDCG@5 na nDCG@10 kwenye Fleurs-Retrieval-Eval kwa mbinu tofauti katika vipimo. NLLB-LLM2Vec inatumia kipimo kamili cha upachikaji (4096), huku mbinu nyingine zikitumia vipimo vya Matryoshka. Mbinu yenye utendaji bora zaidi inayotegemea usemi imepakwa rangi na alama bora zimeandikwa kwa herufi nzito.

Matokeo 2: Modeli za Dual zinafanya vizuri kwenye kazi zisizohitaji sana semantiki.

Usanifu wa Dual unafanya vibaya kwenye urejeshaji wa usemi-kwa-hati, lakini unaonyesha matokeo mazuri kwenye kazi za urejeshaji wa unukuzi, ambazo hazihitaji uelewa wa kina wa semantiki.

## 4.3 Jaribio 3: Kazi Isiyoonekana

Hadi sasa, tumetathmini utendaji kwenye kazi zilizoonekana wakati wa mafunzo. Sasa tunatathmini uwezo wa modeli wa kujumlisha kwenye kazi isiyoonekana kwa kutumia kazi ya utambuzi wa dhamira ya usemi katika mazingira ya mifano michache.

## 4.3.1 Data

Tunatumia WolBanking77 (Kandji et al., 2025), seti ya data ya utambuzi wa dhamira yenye maswali ya usemi na maandishi, ambapo maswali ya maandishi ni unukuzi wa usemi. Kazi ni kuainisha kila ombi la usemi katika mojawapo ya dhamira 10.

## 4.3.2 Mbinu

Tunatathmini uwezo wa kujumlisha wa modeli ya Late-Fusion katika mipangilio ya zero-shot na few-shot. Katika mpangilio wa zero-shot, modeli husimba lebo za dhamira na ombi la usemi la mtumiaji kivyake, na kuainisha dhamira ya usemi kama lebo yenye alama ya juu zaidi ya ufanano.

Katika mpangilio wa n-shot, modeli huboreshwa kwenye mifano n kwa kila darasa katika seti ya mafunzo. Kwa kufuata SetFit (Tunstall et al., 2022), ujifunzaji wa few-shot unafanywa katika hatua mbili.

Hatua ya 1. Katika hatua hii, modeli hujifunza uwakilishi bora wa matukio ya kila lebo. Modeli huboreshwa kwenye jozi za mifano chanya na hasi iliyochukuliwa kutoka seti ya data ya mafunzo ya few-shot. Hili linafikiwa kwa kuoanisha kila mfano wa darasa (chanya) na mifano mingine yote ya madarasa tofauti katika seti ya data (hasi). Kisha tunafanya mafunzo ya ulinganishi ya modeli ya Late-Fusion kwenye jozi za chanya-hasi, tukibadilisha mpangilio wa n-shot katika {1, 2, 4, 8, 16}.

Hatua ya 2. Hatua hii ya pili inaboresha kichwa cha kiainishaji juu ya modeli iliyogandishwa kutoka Hatua ya 2, kwa kutumia urejeleaji wa kawaida wa logistiki wa madarasa mengi.

## 4.4 Matokeo

Utendaji wa Utambuzi wa Dhamira ya Usemi katika kipimo cha 1024. Jedwali la 4 linaonyesha matokeo kwa Kipimo cha Matryoshka cha 1024. Alama ya F1 ya 0-shot tayari ni bora kuliko nasibu, ambayo ni takriban 10%. Kuongeza mifano michache zaidi kunaboresha kwa kiasi kikubwa utendaji wa jumla, na kufikia Alama ya F1 ya 96.11 kwa mifano ya mafunzo ya 16-shot.

Utendaji wa Utambuzi wa Dhamira ya Usemi katika vipimo mbalimbali. Kielelezo cha 5 kinaonyesha mabadiliko ya utendaji wa Utambuzi wa Dhamira ya Usemi kwa vipimo tofauti vya Matryoshka kadri idadi ya mifano inavyoongezeka. Ingawa vipimo vya juu hufanya vizuri zaidi kwa mifano michache, vipimo vya chini hufikia kiwango sawa wakati idadi ya mifano inapoongezwa. Kwa kuwa, kama tutakavyoonyesha, vipimo vya chini ni vya bei nafuu katika makisio, matokeo haya yanapendekeza kuwa inafaa kulipa gharama za juu za mafunzo ili kupunguza gharama za makisio.

p07-01.png

Jedwali la 3: Ulinganisho wa Utendaji wa Utambuzi wa Neno Muhimu (Urban Bus) katika vipimo tofauti vya upachikaji.

Matokeo ya 3: Vipimo vikubwa hubadilika haraka kwa kazi mpya, vidogo vinahitaji data zaidi.

Wakati mifano michache tu inapatikana, vipimo vikubwa hufanya vizuri zaidi. Hata hivyo, kwa mifano zaidi ya mafunzo, vipimo vidogo hufikia kiwango sawa.

## 5 Uchambuzi

Tunatoa uchambuzi, tafsiri, na uhalalishaji wa matokeo. Kwanza, tunachanganua ubora wa usemi wa Fleurs na Kallaama, tukionyesha kwamba ubora wa chini wa Fleurs unaeleza utendakazi hafifu kwenye Fleurs-Retrieval-Eval. Pili, tunachanganua jinsi vipimo vya Matryoshka vinavyowakilisha taarifa kwa kuchunguza daraja lake. Tatu, tunalinganisha gharama za upelekaji katika vipimo tofauti vya Matryoshka. Na hatimaye, tunachanganua uwezo wa kufuata maagizo wa modeli. Uchanganuzi wote unafanywa kwenye modeli ya Late-Fusion.

## 5.1 Kuhusu ubora wa usemi wa Fleurs

Matokeo 4: Usemi wa Wolof katika Fleurs si wa kawaida.

Wolof kimsingi ni lugha ya mazungumzo. Wazungumzaji hawajazoea kuisoma, hali inayosababisha kusitasita zaidi na sauti ya chini katika usemi uliosomwa wa Fleurs.

Tunachanganua ubora wa usemi wa seti zote mbili za data na kuonyesha kuwa Fleurs inaonyesha ubora wa chini kutokana na muundo wake wa ukusanyaji wa data. Wazungumzaji wa Wolof waliombwa kusoma maandishi yaliyotafsiriwa kuhusu mada mbalimbali kama vile historia, jiografia, na astronomia. Hata hivyo, Wolof kimsingi ni lugha ya mazungumzo, na maandishi yake sanifu hayafundishwi katika mifumo ya elimu, hivyo wazungumzaji wengi hawajazoea kuyasoma. Hili linaonekana katika seti ya data ya Fleurs, ambapo usemi una kusitasita mara kwa mara na wazungumzaji wanaonekana kutokuwa na ujasiri. Tunathibitisha hili kwa kulinganisha Fleurs na Kallaama, ambayo inajumuisha usemi usiopangwa ulionakiliwa badala ya maandishi yaliyosomwa.

p07-04.png

Jedwali la 4: Utendaji wa n-shot kwa Utambuzi wa Dhamira ya Usemi katika kipimo 1024.

Fleurs ina kusitasita zaidi. Tunapima Herufi kwa sekunde kama kiwakilishi cha kusitasita. Tuligundua kuwa usemi wa Fleurs una herufi 7.51 kwa sekunde, zaidi ya mara 2 chini ya Kallaama ambapo wazungumzaji hutoa herufi 16.88 kwa sekunde.

Fleurs ina sauti ya chini zaidi. Pia tuliona kuwa wazungumzaji katika Fleurs hawana ujasiri. Hii inaonekana katika usemi kuwa si wa sauti kubwa ikilinganishwa na Kallaama. Wastani wa sauti katika dB ni −49.01 kwa Fleurs, wakati ni −23.81 Kallaama

Uchunguzi huu unaelezea utendaji wa urejeshaji wa sauti hadi hati kwenye Fleurs (angalia Jedwali 2). Matokeo pia yanapendekeza kuwa, kwa ubora wa chini wa usemi, vipimo vya juu vya Matryoshka vinapendekezwa.

## 5.2 Kutoa ingizo au kutotoa ingizo

Late-Fusion dhidi ya Dual bila maingizo. Tunauliza ikiwa utendaji bora wa Late-Fusion ikilinganishwa na mbinu ya Dual hautokani na faida ya maingizo ya ile ya kwanza. Tunajaribu hili kwa kufunza modeli ya Late-Fusion bila maingizo ya kazi. Tunawasilisha katika Jedwali 5 matokeo kwenye Kallaama-Retrieval-Eval kwa mbinu za Late-Fusion na Dual, zilizofunzwa bila maingizo kwa kutumia hasara ya urejeshaji. Kama tunavyoweza kuona, Late-Fusion inazishinda kwa kiasi kikubwa modeli za Dual hata bila maingizo. Tunahitimisha kuwa ubora wa Late-Fusion hautokani tu na uwezo wa maingizo.

p08-01.png

Kielelezo 3: Asilimia ya vipimo vinavyohitajika kuwakilisha uwiano fulani wa nishati.

p08-02.png

Jedwali 5: Muunganisho wa Kuchelewa dhidi ya Uwili unapofunzwa bila kutumia kidokezi. Tathmini ilifanywa kwenye Kallaama-Retrieval-Eval ikiwa na dim = 1024.

p08-03.png

Kielelezo 4: Asilimia ya vipimo vinavyohitajika kuwakilisha nishati kamili

p08-04.png

Kielelezo 5: Jinsi Recall inavyoboreshwa katika kipimo cha Matryoshka kulingana na mifano ya few-shot.

p08-05.png

Jedwali 6: Utendaji wa Ufuataji-Maagizo wa Muunganisho wa Kuchelewa (d=1024) kwenye urejeshaji wa hati na utambuzi wa maneno muhimu kwa kutumia maingizo tofauti.

Uwezo wa Kufuata Maagizo. Modeli ya Muunganisho wa Kuchelewa ni ya lugha nyingi, ya aina nyingi za data, na ya kazi nyingi, kwani lengo la urejeshaji linaweza kubainishwa kupitia ingizo wakati wa makisio. Tunachambua uwezo wa Kufuata Maagizo wa modeli kwa kuijaribu kwenye utendaji wa urejeshaji na utambuzi wa maneno muhimu chini ya maingizo tofauti. Jedwali 6 linaonyesha kuwa utendaji ni wa juu zaidi wakati maelezo ya kazi na lengo la kazi yanapolingana.

## 5.3 Daraja la vipimo vya Matryoshka

Tumeona katika Sehemu ya 4.3 kwamba vipimo vidogo vinahitaji muda zaidi wa mafunzo ili kufikia vipimo vya juu. Hata hivyo, kwa urejeshaji, vipimo vyote vinafunzwa kwa kiasi sawa cha data, na matokeo katika Jedwali la 1 na 2 yanaonyesha kuwa vipimo vidogo vinafanya vibaya zaidi. Hii inapendekeza kuwa vipimo vidogo vinashindwa kuwakilisha taarifa kamili. Tunachunguza baadaye daraja la vipimo vya Matryoshka ili kutoa msingi zaidi wa kutafsiri matokeo haya.

Kupima daraja Kuna njia nyingi za kuchunguza daraja. Tunachambua uwiano wa nishati limbikizi R(k), ambao ni sehemu ya tofauti jumla inayoelezewa na thamani eigen za juu-k za matriki ya kovarianse: R(k) = ∑<sup>k</sup><sub>i=1</sub> λ<sub>i</sub> / ∑<sup>d</sup><sub>j=1</sub> λ<sub>j</sub> kwa k ∈ {1, 2, . . . , d}. Ambapo λ<sub>i</sub> ni thamani eigen za matriki ya kovarianse, zilizopangwa kwa utaratibu wa kushuka: λ<sub>1</sub> ≥ λ<sub>2</sub> ≥ . . . ≥ λ<sub>d</sub>. Kwa kila kipimo cha Matryoshka, tunakokotoa matriki ya kovarianse kwenye seti nzima ya data ya majaribio ya Kallaama. Uwiano huu unatuambia jinsi taarifa inavyoenezwa ndani ya vekta ya Matryoshka. Ikiwa vekta ina daraja la chini, basi R inafikia 1.0 (100%) kwa haraka zaidi, jambo linalomaanisha inahitaji vipimo vichache tu kuwakilisha taarifa kamili.

Matokeo 1: Madaraja ya vipimo vya Matryoshka. Kielelezo cha 3 kinaonyesha usambazaji wa nishati kwa vipimo tofauti vya Matryoshka. Vipimo vya juu vinafikia 1.0 kwa haraka zaidi, ikionyesha vina daraja la chini na vinahitaji sehemu ndogo tu ya kipimo kamili kuwakilisha taarifa. Hata hivyo, kama inavyoonyeshwa katika Jedwali 1 na 2, vipimo vya chini vinashindwa kufikia utendaji wao. Ikiwa vipimo vya juu vina daraja la chini, kwa nini vipimo vya chini haviwezi kufikia matokeo sawa? Hii inapendekeza kwamba ujifunzaji wa uwakilishi wa Matryoshka unashindwa kuhifadhi taarifa muhimu wakati wa mgandamizo. Imependekezwa (Zhang et al., 2025; Wen et al., 2025) kwamba mafunzo ya pamoja ya MRL na kanuni ngumu ya mgandamizo, ambayo ni ukataji tu, huongeza tofauti ya mwinuko wakati wa mafunzo na kutupa taarifa muhimu.

Matokeo 2: Daraja la maswali na hati. Tunalinganisha pia daraja la maswali ya usemi na nyaraka. Kielelezo 4 kinaonyesha sehemu ya vipimo vinavyohitajika kuwakilisha nishati kamili. Nyaraka zina madaraja ya juu kuliko maswali kwa kuwa zina taarifa zaidi. Katika vipimo 128 na 256, vekta zina daraja kamili, jambo ambalo linaweza kueleza utendaji wao wa chini, kwa kuwa taarifa zote za nyaraka huenda zisiwakilishwe kikamilifu.

Ugunduzi 5: Taarifa inasambazwa isivyo kwa usawa katika vipimo vya Matryoshka.

Uchambuzi wa daraja wa vipimo vya Matryoshka unaonyesha kuwa taarifa nyingi zimejikita katika vipimo vichache, ikidokeza kwamba MRL haifikii mgandamizo bora na inaacha nafasi kwa mgandamizo zaidi.

## 5.4 Gharama

p09-02.png

Kielelezo 6: Gharama katika vipimo vya Matryoshka.

Mbinu. Tunachambua gharama za vipimo vya Matryoshka kwa kutumia chromadb, ambayo ni programu huria ya utafutaji na urejeshaji. Tunapachika kwa usahihi wa float16 nyaraka katika vipimo tofauti vya Matryoshka. Tunapima muda kwa sekunde kwa kuorodhesha nyaraka (docs/s) na matumizi ya mwisho ya diski katika MB. Kisha tunapima muda wa kuuliza hifadhi ya nyaraka kwa tokeo moja.

Matokeo. Kielelezo 6 kinawasilisha uhusiano kati ya utendaji na gharama. Kwa matumizi ya diski, tunaona mapato yanayopungua: kuongeza kipimo cha Matryoshka kunaleta mafanikio madogo ya usahihi huku kukileta gharama za juu za kumbukumbu. Vipimo vidogo vya upachikaji huwezesha urejeshaji wa haraka, hasa katika vipimo vya chini kutokana na FLOPs zilizopunguzwa. Hata hivyo, kasi ya kuorodhesha inaboreshwa polepole zaidi. Mabadilishano hutegemea ukokotoaji wa mtumiaji na kazi inayofuata. Kama inavyoonyeshwa katika Sehemu ya 4.3, vipimo vidogo vinaweza kufikia utendaji wa vipimo vikubwa kwa data zaidi ya mafunzo.

## 6 Hitimisho na Kazi za Baadaye

Tuliwasilisha modeli za kwanza za upachikaji za Matryoshka kati ya lugha ya usemi-maandishi kwa Wolof na Kifaransa, kuwezesha urejeshaji wa moja kwa moja wa nyaraka za Kifaransa kutoka kwa usemi wa Wolof. Tunakusanya data zoezi za usemi-maandishi za kiwango kikubwa na kulinganisha mbinu za uundaji modeli, kuonyesha kwamba muunganisho wa modi za kuchelewa ndani ya modeli ya maandishi ya Matryoshka iliyogandishwa kwa uthabiti unazidi mbinu za uwili. Uchambuzi wetu wa daraja unaonyesha kwamba taarifa hujikita katika vipimo vichache, ikipendekeza mgandamizo usio bora katika mbinu za sasa za mafunzo ya Matryoshka.

## 7 Mapungufu

Seti ya Data Sintetiki. Sehemu kubwa ya data ya mafunzo inategemea nyaraka sintetiki zilizozalishwa kutoka kwa usemi ulionakiliwa na kutafsiriwa. Ingawa hii inawezesha upanuzi katika mazingira yenye rasilimali chache, data sintetiki inaweza isiweze kunasa kikamilifu utofauti na kelele za nyaraka za ulimwengu halisi, jambo linaloweza kupunguza uthabiti wakati wa kupelekwa. Zaidi ya hayo, mbinu hii inadhania kuwa na mifumo ya ASR na tafsiri inayofanya kazi, ambayo haipatikani kila wakati kwa lugha nyingi.

Zaidi ya Matryoshkas. Uchambuzi wetu wa Ujifunzaji wa Uwakilishi wa Matryoshka unaonyesha kuwa vipimo vichache tu ndivyo vinavyowakilisha taarifa, ikipendekeza mgandamizo usio bora. Kuna kazi nyingi mpya zinazochunguza njia mbadala za Ujifunzaji wa Uwakilishi wa Matryoshka (Wen et al., 2025). Tunapanga kuchunguza uchache ulio na muundo unaobadilika, mbinu ya mgandamizo yenye punje zaidi na nyumbufu.

## 8 Masuala ya Kimaadili

Tulikusanya seti ya data ya usemi kutoka vyanzo vingi, vingine vikiwa na leseni zenye vikwazo. Hata hivyo, bado zinaweza kutumika kwa utafiti chini ya masharti ya matumizi ya haki, kwa hivyo tunapanga kutoa data na modeli zilizofunzwa chini ya leseni isiyo ya kibiashara, ya utafiti pekee.

## 9 Shukrani

Mradi huu ulipewa rasilimali za kompyuta za HPC na hifadhi na GENCI katika IDRIS shukrani kwa ruzuku 2025-AD011011668R5 na AD011014953 kwenye kigawanyo cha A100 cha kompyuta kuu ya Jean Zay

## Maelezo

1 tulitumia https://huggingface.co/seanghay/uvr_models/blob/main/UVR-MDX-NET-Inst_HQ_3.onnx

2 https://huggingface.co/fdschmidt93/NLLB-LLM2Vec-Meta-Llama-31-8B-Instruct-mntp-unsup-simcse

## Marejeo

Luiz Henrique Bonifacio, Israel Campiotti, Roberto Lotufo, and Rodrigo Nogueira. 2021. mMARCO: A multilingual version of MS MARCO passage ranking dataset. arXiv:2108.13897.

Hervé Bredin. 2023. pyannote.audio 2.1 speaker diarization pipeline: principle, benchmark, and recipe. In Proc. INTERSPEECH 2023.

Mu Cai, Jianwei Yang, Jianfeng Gao, and Yong Jae Lee. 2024. Matryoshka multimodal models. Preprint, arXiv:2405.17430.

Umberto Cappellazzo, Minsu Kim, and Stavros Petridis. 2025. Adaptive audio-visual speech recognition via matryoshka-based multimodal llms. Preprint, arXiv:2503.06362.

Alexis Conneau, Kartikay Khandelwal, Naman Goyal, Vishrav Chaudhary, Guillaume Wenzek, Francisco Guzmán, Edouard Grave, Myle Ott, Luke Zettlemoyer, and Veselin Stoyanov. 2019. Unsupervised cross-lingual representation learning at scale. CoRR, abs/1911.02116.

Alexis Conneau, Min Ma, Simran Khanuja, Yu Zhang, Vera Axelrod, Siddharth Dalmia, Jason Riesa, Clara Rivera, and Ankur Bapna. 2022. Fleurs: Few-shot learning evaluation of universal representations of speech. arXiv preprint arXiv:2205.12446.

Jacob Devlin, Ming-Wei Chang, Kenton Lee, and Kristina Toutanova. 2018. BERT: pre-training of deep bidirectional transformers for language understanding. CoRR, abs/1810.04805.

Thierno Ibrahima DIOP. 2021. Wolof asr data on urban transport.

Benjamin Elizalde, Soham Deshmukh, Mahmoud Al Ismail, and Huaming Wang. 2022. Clap: Learning audio concepts from natural language supervision. Preprint, arXiv:2206.04769.

Elodie Gauthier, Laurent Besacier, Sylvie Voisin, Michael Melese, and Uriel Pascal Elingui. 2016. Collecting resources in sub-saharan african languages for automatic speech recognition: a case study of wolof. LREC.

Elodie Gauthier, Aminata Ndiaye, and Abdoulaye Guissé. 2024. Kallaama: A transcribed speech dataset about agriculture in the three most widely spoken languages in Senegal. In Proceedings of the Fifth Workshop on Resources for African Indigenous Languages @ LREC-COLING 2024, pages 10–19, Torino, Italia. ELRA and ICCL.

Wenbo Hu, Zi-Yi Dou, Liunian Harold Li, Amita Kamath, Nanyun Peng, and Kai-Wei Chang. 2024. Matryoshka query transformer for large vision-language models. Preprint, arXiv:2405.19315.

Abdou Karim Kandji, Frédéric Precioso, Cheikh Ba, Samba Ndiaye, and Augustin Ndione. 2025. Wolbanking77: Wolof banking speech intent classification dataset. Preprint, arXiv:2509.19271.

Aditya Kusupati, Gantavya Bhatt, Aniket Rege, Matthew Wallingford, Aditya Sinha, Vivek Ramanujan, William Howard-Snyder, Kaifeng Chen, Sham Kakade, Prateek Jain, and Ali Farhadi. 2022. Matryoshka representation learning. In Advances in Neural Information Processing Systems, volume 35, pages 30233–30249. Curran Associates, Inc.

Tsz Kin Lam, Marco Gaido, Sara Papi, Luisa Bentivogli, and Barry Haddow. 2025. Prepending or cross-attention for speech-to-text? an empirical comparison. In Proceedings of the 2025 Conference of the Nations of the Americas Chapter of the Association for Computational Linguistics: Human Language Technologies (Volume 1: Long Papers), pages 2994–3006, Albuquerque, New Mexico. Association for Computational Linguistics.

Haotian Liu, Chunyuan Li, Qingyang Wu, and Yong Jae Lee. 2023. Visual instruction tuning. In Advances in Neural Information Processing Systems, volume 36, pages 34892–34916. Curran Associates, Inc.

Oriol Pareras, Gerard I. Gállego, Federico Costa, Cristina España-Bonet, and Javier Hernando. 2025. Revisiting direct speech-to-text translation with speech llms: Better scaling than cot prompting? Preprint, arXiv:2510.03093.

Letian Peng, Yuwei Zhang, Zilong Wang, Jayanth Srinivasa, Gaowen Liu, Zihan Wang, and Jingbo Shang. 2024. Answer is all you need: Instruction-following text embedding via answering the question. In Proceedings of the 62nd Annual Meeting of the Association for Computational Linguistics (Volume 1: Long Papers), pages 459–477, Bangkok, Thailand. Association for Computational Linguistics.

Alexis Plaquet and Hervé Bredin. 2023. Powerset multiclass cross entropy loss for neural speaker diarization. In Proc. INTERSPEECH 2023.

Alec Radford, Jong Wook Kim, Chris Hallacy, Aditya Ramesh, Gabriel Goh, Sandhini Agarwal, Girish Sastry, Amanda Askell, Pamela Mishkin, Jack Clark, Gretchen Krueger, and Ilya Sutskever. 2021. Learning transferable visual models from natural language supervision. Preprint, arXiv:2103.00020.

Chandan K A Reddy, Vishak Gopal, and Ross Cutler. 2021. Dnsmos: A non-intrusive perceptual objective speech quality metric to evaluate noise suppressors. Preprint, arXiv:2010.15258.

Fabian David Schmidt, Philipp Borchert, Ivan Vulić, and Goran Glavaš. 2024. Self-distillation for model stacking unlocks cross-lingual NLU in 200+ languages. In Findings of the Association for Computational Linguistics: EMNLP 2024, pages 6724–6743, Miami, Florida, USA. Association for Computational Linguistics.

Fabian David Schmidt, Ivan Vulić, Goran Glavaš, and David Ifeoluwa Adelani. 2025. Fleurs-slu: A massively multilingual benchmark for spoken language understanding. Preprint, arXiv:2501.06117.

Yaya Sy, Dioula Doucouré, Christophe Cerisara, and Irina Illina. 2025. Speech language models for under-represented languages: Insights from wolof. Preprint, arXiv:2509.15362.

Yuqing Tang, Chau Tran, Xian Li, Peng-Jen Chen, Naman Goyal, Vishrav Chaudhary, Jiatao Gu, and Angela Fan. 2020. Multilingual translation with extensible multilingual pretraining and finetuning.

Silero Team. 2024. Silero vad: pre-trained enterprise-grade voice activity detector (vad), number detector and language classifier. https://github.com/snakers4/silero-vad.

Lewis Tunstall, Nils Reimers, Unso Eun Seo Jo, Luke Bates, Daniel Korat, Moshe Wasserblat, and Oren Pereg. 2022. Efficient few-shot learning without prompts. arXiv preprint.

Aaron van den Oord, Yazhe Li, and Oriol Vinyals. 2019. Representation learning with contrastive predictive coding. Preprint, arXiv:1807.03748.

Tiansheng Wen, Yifei Wang, Zequn Zeng, Zhong Peng, Yudi Su, Xinyang Liu, Bo Chen, Hongwei Liu, Stefanie Jegelka, and Chenyu You. 2025. Beyond matryoshka: Revisiting sparse coding for adaptive representation. Preprint, arXiv:2503.01776.

Jian Wu, Yashesh Gaur, Zhuo Chen, Long Zhou, Yimeng Zhu, Tianrui Wang, Jinyu Li, Shujie Liu, Bo Ren, Linquan Liu, and Yu Wu. 2023. On decoder-only architecture for speech-to-text and large language model integration. Preprint, arXiv:2307.03917.

Biao Zhang, Lixin Chen, Tong Liu, and Bo Zheng. 2025. SMEC:rethinking matryoshka representation learning for retrieval embedding compression. In Proceedings of the 2025 Conference on Empirical Methods in Natural Language Processing, pages 26220–26233, Suzhou, China. Association for Computational Linguistics.

## Uwezo wa Kazi Nyingi A

## A.1 Zaidi ya urejeshaji wa sauti hadi hati

Tunapanua seti ya data ya sintetiki ya usemi-kwa-hati kwa data asilia ya ASR kutoka vyanzo vingi: FLEURS, ALFA (Gauthier et al., 2016), Common Voice (CV), Kallaama (Gauthier et al., 2024), na Urban-Bus (UB) (DIOP, 2021). Tunahifadhi migawanyo rasmi ya mafunzo/mtihani kwa FLEURS na kuunda migawanyo nasibu kwa seti nyingine za data. Wakati wa mafunzo, usemi hutumika kama swala na unukuzi au tafsiri zake kama shabaha za urejeshaji. Jedwali la 7 linafupisha usambazaji wa seti ya data.

p11-01.png

Jedwali la 7: Seti ya data ya ASR isiyo ya sintetiki.
