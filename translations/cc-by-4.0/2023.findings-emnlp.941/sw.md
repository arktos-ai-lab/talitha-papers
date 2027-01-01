> Machine translation (sw) of "Arabic Mini-ClimateGPT : A Climate Change and Sustainability Tailored Arabic LLM" by Sahal Shaji Mullappilly, Abdelrahman Shaker, Omkar Thawakar, Hisham Cholakkal, Rao Muhammad Anwer, Salman Khan, Fahad Khan, https://aclanthology.org/2023.findings-emnlp.941/, licensed Creative Commons Attribution 4.0 International (https://creativecommons.org/licenses/by/4.0/). Translation by Ernst van Gassen (Arktos AI Lab), made with open models (fix-deepseek-v4-pro, fix-mistral-small3.2-24b, fix-qwen3.5-397b, fix-qwen3.6-27b, glossary, madlad-7b, qwen3.6-27b, rescue-deepseek-v4-pro-bank); checked against the original by automated review, and sentences with errors were replaced by another open-model translation; not reviewed by a human; changes were made.

## Arabic Mini-ClimateGPT : LLM ya Kiarabu Iliyoundwa kwa Ajili ya Mabadiliko ya Tabianchi na Uendelevu

Sahal Shaji Mullappilly, Abdelrahman Shaker, Omkar Thawakar, Hisham Cholakkal, Rao Muhammad Anwer, Salman Khan, Fahad Khan

**Taasisi**  
Sahal Shaji Mullappilly1∗  
Abdelrahman Shaker1∗  
Omkar Thawkar1∗  
Hisham Cholakkal1  
Rao Muhammad Anwer1  
Salman Khan1  
Fahad Shahbaz Khan1,2  
1Mohamed bin Zayed University of Artificial Intelligence  
2Linköping University

## Muhtasari

Mabadiliko ya tabianchi ni mojawapo ya changamoto kubwa zaidi tunazokabiliana nazo kwa pamoja kama jamii. Kuunda uelewa na kuelimisha watunga sera kuhusu athari pana za mabadiliko ya tabianchi ni hatua muhimu kuelekea mustakabali endelevu. Hivi karibuni, Modeli Kubwa za Lugha (LLMs) kama vile ChatGPT na Bard zimeonyesha uwezo wa kuvutia wa mazungumzo na kufaulu katika aina mbalimbali za kazi za NLP. Ingawa modeli hizi ni za chanzo kilichofungwa, hivi karibuni LLMs mbadala za programu huria kama Stanford Alpaca na Vicuna zimeonyesha matokeo yanayovutia. Hata hivyo, modeli hizi za programu huria hazijaundwa mahsusi kwa taarifa maalum za kikoa zinazohusiana na hali ya hewa na pia zinashindwa kutoa majibu yenye maana katika lugha nyingine kama vile, Kiarabu. Kwa lengo hili, tunapendekeza Arabic Mini-ClimateGPT nyepesi ambayo imejengwa juu ya LLM ya programu huria na imerekebishwa mahsusi kwenye seti ya data ya Kiarabu iliyoratibiwa ya Clima500-Instruct ya mtindo wa mazungumzo yenye zaidi ya maagizo 500k kuhusu mabadiliko ya tabianchi na uendelevu. Zaidi ya hayo, modeli yetu pia hutumia utaratibu wa urejeshaji unaotegemea upachikaji wa vekta wakati wa makisio. Tunathibitisha modeli yetu iliyopendekezwa kupitia tathmini za kiasi na ubora kwenye maswali yanayohusiana na hali ya hewa. Modeli yetu inapita LLM ya msingi katika 88.3% ya kesi wakati wa tathmini inayotegemea ChatGPT. Zaidi ya hayo, tathmini yetu ya mtaalamu wa kibinadamu inaonyesha upendeleo wa 81.6% kwa majibu ya modeli yetu juu ya modeli nyingi maarufu za programu huria. Demo zetu za programu huria, modeli na seti za maelekezo zilizoratibiwa zinapatikana hapa https://github.com/mbzuai-oryx/ClimateGPT.

## 1 Utangulizi

Mabadiliko ya hali ya hewa yanaleta changamoto kubwa na ya haraka katika enzi yetu ya kisasa, kwani yana athari pana na za kina kwa mazingira, mifumo ya ikolojia, uchumi, na ustawi wa binadamu. Kuelimisha watu kuhusu mabadiliko ya hali ya hewa na uendelevu ni muhimu kwa kuhifadhi mazingira, kuhimiza maendeleo endelevu, na kujiandaa kwa changamoto za baadaye. Kwa kuboresha ufahamu wa umma kuhusu mabadiliko ya hali ya hewa na masuala yanayohusiana na uendelevu, mawakala wa mazungumzo na boti wanaweza kuchukua jukumu muhimu. Licha ya kuzungumzwa na takriban wasemaji milioni 422 (Wikipedia contributors, 2023) duniani kote, juhudi za kuunda mawakala wa mazungumzo waliobobea katika hali ya hewa kwa Kiarabu zimekuwa chache. Katika kazi hii, tunapendekeza wakala maalumu wa mazungumzo katika Kiarabu unaozingatia mabadiliko ya tabianchi na uhamasishaji wa uendelevu. Wakala maalumu wa mazungumzo kama huyo anaweza kuwa na matumizi mbalimbali pana. Kwa mfano, inaweza kutumiwa kuelimisha wanafunzi kuhusu mabadiliko ya tabianchi kwa kuzalisha nyenzo husika za kielimu. Zaidi ya hayo, watunga sera za mazingira wanaweza kutumia wakala kama huyo kufanya maamuzi yenye taarifa kamili na endelevu.

p01-01.png

Kielelezo 1: Mazungumzo ya Arabic Mini-ClimateGPT: Mtumiaji: Mabadiliko ya tabianchi yanaathirije usalama wa chakula na maji safi? Jibu: Mabadiliko ya tabianchi yana athari kubwa kwa usalama wa chakula na maji safi. Kwa mfano, jotoridi za juu zinaweza kusababisha upotevu wa mazao, uhaba wa maji, kuenea kwa wadudu na magonjwa, na kusababisha kupungua kwa uzalishaji wa kilimo na kuongezeka kwa bei za chakula. Zaidi ya hayo, jotoridi za juu na mabadiliko katika mifumo ya mvua yanaweza kusababisha kupungua kwa upatikanaji wa maji safi, na kuathiri uzalishaji wa kilimo, nishati, na viwanda vingine vinavyotegemea mbinu za umwagiliaji. Mtumiaji: Katika hali hii, tunawezaje kuhifadhi mazao? Jibu: Mazao yanaweza kuhifadhiwa kupitia mbinu mbalimbali, ikiwa ni pamoja na kutumia mazoea endelevu ya kilimo kama vile mbinu bora za umwagiliaji, mseto wa mazao, na mzunguko wa mazao. Juhudi hizi zinaweza kusaidia kupunguza utegemezi kwa mazao ya jadi na kuimarisha uthabiti wa mifumo ya kilimo dhidi ya mabadiliko ya tabianchi. (inatazamwa vyema kwa kuvuta karibu)

Hivi karibuni, modeli kubwa za lugha (LLMs) kama vile ChatGPT(OpenAI, 2022) kutoka OpenAI na Bard(Google, 2023) kutoka Google zimeonyesha uwezo bora wa kufanya kazi kama wakala wa mazungumzo wenye uwezo mwingi na kuzalisha majibu kwa aina mbalimbali za kazi. Hata hivyo, ni muhimu kutambua kwamba modeli za Bard na ChatGPT kwa sasa hazipatikani kama programu huria, hivyo basi kuzuia ufikiaji wa usanifu wao wa msingi na maelezo ya utekelezaji. Modeli ya programu huria iliyoanzishwa hivi karibuni Vicuna (Chiang et al., 2023) inaonyesha utendaji wa kipekee na kufikia zaidi ya 90% ya ubora wa ChatGPT kwenye tathmini za GPT-4. Modeli hiyo iliyoundwa kwa uboreshaji wa LLaMA (Touvron et al., 2023) na inazishinda programu huria zilizopo za washindani katika tathmini mbalimbali za vigezo. Tunaegemeza wakala wetu wa mazungumzo aliyebobea katika hali ya hewa kwa Kiarabu, anayeitwa Arabic Mini-ClimateGPT, kwenye Vicuna.

p02-01.png

Kielelezo cha 2: Muhtasari wa mfumo wa Arabic Mini-ClimateGPT: Mtumiaji anapowasilisha swali, kwanza hupachikwa na kutafutwa kwa ufanano katika hifadhidata ya vekta. Swali hilo kisha huongezwa iwapo taarifa iliyorejeshwa ina ulinganifu wa juu na kupitishwa kwa modeli yetu ili kuzalisha matokeo ya mwisho.

Michango mikuu ya kazi hii ni:

(i) Tunapendekeza wakala wa mazungumzo wa Kiarabu aliyebobea katika hali ya hewa anayeitwa Arabic Mini-ClimateGPT, ambao umejengwa juu ya mfumo wa Vicuna na kuboreshwa mahususi kwa maelekezo yetu yanayohusiana na mabadiliko ya hali ya hewa na uendelevu katika lugha ya Kiarabu.

(ii) Tumezalisha zaidi ya data 500k za urekebishaji wa maelekezo ya mtindo wa mazungumzo kulingana na vigezo vya umma vya mabadiliko ya hali ya hewa na uendelevu. Ongezeko hili la data shirikishi ya mazungumzo huongeza kwa kiasi kikubwa utendaji wa LLM na kuhifadhi uwezo wake wa kujumlisha kupitia mchakato wa uboreshaji. Kwa ufahamu wetu wote, seti yetu ya data inayopendekezwa ya Clima500-Instruct inaashiria toleo la kwanza la seti kubwa ya maelekezo ya Kiarabu ya mtindo wa mazungumzo iliyojitolea kwa mabadiliko ya hali ya hewa na uendelevu.

(iii) Tunaunganisha mfumo wa upachikaji wa vekta na hifadhi data, ambao unaweza kutumika wakati wa makisio ya modeli kwa ajili ya urejeshaji wa taarifa bila hitaji la mafunzo ya ziada.

(iv) Tunafanya tathmini za kina za modeli yetu. Modeli yetu inafikia kiwango cha ushindi cha 88.3% katika ulinganisho unaotegemea ChatGPT na msingi. Zaidi ya hayo, tathmini yetu ya mtaalamu wa lugha ya Kiarabu inaonyesha kwamba majibu ya modeli yetu yalipendelewa katika 81.6% ya kesi, ilhali modeli maarufu zenye chanzo huria kama vile Vicuna, Alpaca-Arabic na Dolly v2 zilifanikiwa tu katika chini ya 8% ya kesi.

## 2 Kazi Zinazohusiana

ClimateQ&A (Ekimetrics, 2023) ni zana inayotegemea ChatGPT inayoweza kufupisha maarifa ya sayansi ya hali ya hewa kulingana na ripoti za IPCC na makala za mazingira kuwa majibu rafiki kwa mtumiaji. Ingawa modeli hii inapatikana kwenye HuggingFace, haijatolewa kwa njia ya chanzo huria kwa sababu inategemea ChatGPT. Zaidi ya hayo, majibu yake yanakomea kwa Kiingereza. ClimateBot (Rony et al., 2022) ni boti nyingine ya ufahamu wa kusoma kwa mashine kwa ajili ya kujibu maswali kuhusu nyaraka za mabadiliko ya hali ya hewa. Ina ukomo wa kubainisha jibu kutoka kwa muktadha uliotolewa kwa vile inategemea mbinu ya upangaji makundi na haina uwezo wa kizalishaji wa LLM za kisasa. Majibu ya modeli na upachikaji wa hati yana ukomo wa Kiingereza. Kwa kadiri ya ufahamu wetu, sisi ni wa kwanza kuanzisha wakala wa mazungumzo wa chanzo huria, aliyebobea katika hali ya hewa kwa Kiarabu.

## 2.1 Vyanzo vya Data

CCMRC: Seti ya data ya Mabadiliko ya Hali ya Hewa (Rony et al., 2022) ni seti ya data ya maswali na majibu ya hali ya hewa na uendelevu iliyokusanywa kutoka kwa vyanzo vinavyoaminika ikiwa ni pamoja na Semantic Scholar Dump rasmi, Ripoti za IPCC, NASA Global Climate Change na hati binafsi. Seti ya data pia inajumuisha makala ya habari kutoka kwa vyanzo kadhaa kama vile CNN, National Geographic na The New York Times. Data ilichakatwa mapema kuwa jozi 21K za Maswali na Majibu zilizotumika kwa mafunzo na upimaji katika majaribio yetu.

ClimaBench: Hii ni seti ya data ya kigezo (Laud et al., 2023) kwa uelewa wa maandishi ya mabadiliko ya hali ya hewa, ambayo imejengwa juu ya tafiti zinazopatikana kwa umma zilizotolewa na CDP (zamani Carbon Disclosure Project (CDPInc, 2000)) na Utafiti wa NAIC wa Ufichuzi wa Hatari ya Hali ya Hewa. ClimaBench inajumuisha Clima-Insurance na Clima-CDP kwa ajili ya uainishaji wa maandishi na Clima-QA kwa ajili ya kazi za kujibu maswali kulingana na data ya CDP. Tunatumia data hii ya Clima-QA iliyokusanywa kutoka vikundi vidogo vya CDP-Cities, CDP-States na CDP-Corporation na kuchakata mapema kuwa jozi 485K za Kujibu Maswali (QA). Seti ya data inayopendekezwa ya Arabic Clima500-Instruct imejengwa juu ya seti za data za CCMRC na ClimaBench.

## 3 Arabic Mini-ClimateGPT

Arabic Mini-ClimateGPT yetu ni wakala wa mazungumzo wa chanzo huria aliyerekebishwa kwa maelekezo kwa ajili ya Mabadiliko ya Tabianchi na Uendelevu kwa Kiarabu. Kwanza tunaunda seti ya data ya urekebishaji wa maelekezo ya mtindo wa mazungumzo inayoitwa Clima500-Instruct katika lugha ya Kiarabu kulingana na CCMRC na ClimaBench (Angalia Seh. 3.1). Arabic Mini-ClimateGPT yetu imejengwa juu ya modeli ya Vicuna-7B kwa uboreshaji kwenye Clima500-Instruct. Pia tunaunganisha moduli maalum ya Makisio ili kujumuisha nyaraka za kieneo kwa Kiarabu ili kupanua msingi wa maarifa wa modeli yetu. (Angalia Sehemu ya 3.2)

## 3.1 Seti ya Data ya Kiarabu ya Clima500-Instruct

Tunapendekeza seti ya data ya urekebishaji wa maelekezo ya mtindo wa mazungumzo inayoitwa Clima500-Instruct kwa ajili ya Mabadiliko ya Tabianchi na Uendelevu katika lugha ya Kiarabu.

Uundaji wa Seti ya Data: Seti za data zilizopo mahususi kwa tabianchi kama vile CCMRC na Clima-QA kutoka ClimaBench ni seti za data za QA za kawaida katika Kiingereza ambazo hazina uwezo wa mazungumzo shirikishi unaohitajika kufunza wakala wa mazungumzo kama vile Vicuna. Kwa kusudi hili, seti yetu ya data iliyopendekezwa ya Clima500-Instruct ni seti ya data ya urekebishaji wa maelekezo ya mtindo wa mazungumzo katika lugha ya Kiarabu yenye Mabadiliko ya Tabianchi na uendelevu kama mada kuu. Kielelezo cha 3 kinaonyesha mchakato wetu wa jumla wa kuunda seti ya data ambao umefupishwa hapa chini:

(i) Kwanza tunachakata data mapema na kutoa jozi za Maswali na Majibu (QA) kutoka kwenye vyanzo vyake husika. Jozi hizi za QA kisha zinakusanywa na kubadilishwa kuwa seti ya maelekezo ya QA ya kawaida.

(ii) Kisha tunaelekeza ChatGPT kufanya kazi kama mtaalamu wa kikoa katika mabadiliko ya tabianchi na uendelevu ili kuzalisha majibu ya mtindo wa mazungumzo kwa Kiingereza yaliyojikita katika taarifa kulingana na jozi za QA kutoka CCMRC na ClimaBench.

p03-01.png

Jedwali 1: Takwimu za Seti ya Data ya Clima500-Instruct

(iii) Kazi inayofuata inahusisha kutafsiri seti hii ya maagizo kwa Kiarabu. Badala ya kutumia API za msingi za tafsiri, tunatumia uwezo wa ChatGPT. Tunaelekeza ChatGPT kufanya kazi kama mtaalamu katika kikoa cha Kiarabu, ikitafsiri swali na jibu ndani ya ingizo moja, hivyo kuwezesha uelewa bora wa muktadha na modeli.

(iv) Hatimaye, tulichuja kwa mkono mifano ya ubora wa chini na kufanya usindikaji wa baada ya seti ya maelekezo kwa usaidizi wa wataalamu wa Kiarabu asilia. Hatua zifuatazo zilichukuliwa kwa usindikaji wa baadaye wa seti ya data. (a) Ondoa alama zisizofafanuliwa. (b) Thibitisha na utafsiri kwa mikono maneno ya Kiingereza katika maswali na majibu kadhaa kwa Kiarabu. (c) Ondoa matukio yoyote ya tafsiri iliyoharibika (Swali au Jibu bado likiwa kwa Kiingereza). (d) Thibitisha tafsiri kwa sampuli N za nasibu. Mbinu hii ilituwezesha kupata seti ya data ya urekebishaji wa maelekezo yenye ubora wa juu, yenye mtindo wa mazungumzo, Clima500-Instruct, katika lugha ya Kiarabu.

Takwimu za Seti ya Data: Jedwali 1 linafupisha takwimu za seti yetu ya data iliyopendekezwa ya Clima500-Instruct katika lugha ya Kiarabu pamoja na matokeo yake ya kati katika lugha ya Kiingereza. Migawanyo ya seti za mafunzo na majaribio ya seti yetu ya data ya Clima500-Instruct imeandaliwa kwa uangalifu kulingana na migawanyo husika ya vyanzo vya data wakilishi vilivyotajwa katika sehemu ya 2.1. Ili kuelewa zaidi muundo wa Seti yetu ya Data ya Clima500-Instruct iliyopendekezwa, tunapata kategoria za ngazi ya juu katika seti yetu ya data kulingana na maneno yanayotumika mara kwa mara. Jedwali 2 linaripoti kategoria na hesabu zake za matukio husika.

## 3.2 Mafunzo ya Modeli na Makisio

Arabic Mini-ClimateGPT yetu imetengenezwa juu ya modeli ya Vicuna-7B (Chiang et al., 2023). Tunaboresha modeli hii ya Vicuna-7B kwenye Clima500-Instruct ya mtindo wa mazungumzo katika lugha zote mbili za Kiingereza na Kiarabu. Tunafunza modeli kwenye 4 x A100 (80GB) kwa kutumia gradient checkpointing na flash attention kufuatia mapishi ya uboreshaji ya Vicuna. Tunaona kwamba modeli ya Arabic ClimateGPT inahitaji urefu wa muktadha wa vipashio msingi 1024 ili kutoa matokeo ya ubora wa juu. Mfumo mzima wa modeli yetu pamoja na uwezo wake wa kurejesha wakati wa makisio umeonyeshwa kwenye Mchoro 2.

p04-01.png

Mchoro 3: Mchakato wa uundaji wa Seti ya Data ya Kiarabu ya Clima500-Instruct: Kwanza, seti za data za CCMRC na ClimaBench huchakatwa awali na kukusanywa katika jozi za QA. Jozi hizi za QA kisha hubadilishwa kuwa seti ya maelekezo ya mtindo wa mazungumzo na kutafsiriwa zaidi katika Kiarabu kwa kutumia ChatGPT. Seti ya maelekezo inayotokana hupitia uthibitishaji kwa mikono na uchakataji wa baadae ili kutoa seti ya data ya mwisho ya Clima500-Instruct. (Rejea 3.1)

p04-02.png

Jedwali 2: Kategoria za kiwango cha juu za Clima500-Instruct na hesabu ya mifano yake

Moduli ya Makisio: Modeli kubwa za lugha zimeonyesha uwezo wa ajabu kwa aina mbalimbali za kazi za NLP katika siku za hivi karibuni. Hata hivyo, msingi wao wa maarifa kwa asili umekomea kwenye data zao zoezi. Mifumo ya hivi karibuni (Chase, 2022) imeonyesha kwamba matumizi ya mbinu za urejeshaji zinazotegemea upachikaji wa Vekta yanaweza kutumiwa kupanua msingi wa maarifa wa LLM. Kwa lengo hili, tunaunganisha hifadhidata ya vekta kwa kutumia mfumo wa ChromaDB(Huber et al., 2020). Tunatumia modeli ya stsb-xlm-r-multilingual kutoka Sentence Transformers (Reimers na Gurevych, 2019) kupachika nyaraka za Kiarabu za Hali ya Hewa ili kutumia uwezo wake wa upachikaji wa lugha nyingi. Nyaraka za kumbukumbu za hali ya hewa kwa Kiingereza zinabadilishwa kuwa upachikaji wa vekta kwa kutumia all-MiniLM-L6-v2 nyepesi kutoka Sentence Transformers (Reimers na Gurevych, 2019).

Hatua za makisio za modeli yetu zinaweza kufupishwa kama ifuatavyo. Mtumiaji anapowasilisha swali kwa modeli, kwanza hubadilishwa kuwa nafasi ya upachikaji ya Sentence Transformer (Reimers na Gurevych, 2019) inayolingana kulingana na lugha. Kisha tunafanya utafutaji wa kufanana kwa Vekta wa upachikaji huu wa swali na Hifadhidata ya Vekta iliyopo kwa kutumia ChromaDB. Ikiwa utafutaji wa kufanana unarudisha ulinganifu wa juu, swali la mtumiaji basi huongezewa muktadha wa ziada uliopatikana. Ikiwa hati zilizopatikana hazihusiki basi swali la awali linapitishwa kwa modeli ya Kiarabu ya Mini-ClimateGPT. Modeli yetu iliyoboreshwa kwenye seti ya data ya Kiarabu ya Clima500-Instruct, kisha inazalisha matokeo ya mwisho kwa kujumuisha muktadha wa ziada uliopatikana (Angalia Kielelezo 2).

## 4 Majaribio

Kadiri LLM zinavyozidi kuwa za kisasa, vigezo vya wazi vinaweza visitoshe tena kutathmini uwezo wao kwa kutosha. Vigezo hivi kwa kawaida vimeundwa kufanyia majaribio boti za gumzo kwenye seti ndogo ya kazi, kama vile kujibu maswali au ujanibishaji unaozingatia muktadha. Ili kushughulikia hili, tunalinganisha majibu ya modeli na majibu ya ukweli halisi kwenye seti ya majaribio ya Kiarabu ya Clima500-Instruct iliyotengwa kwa kutumia ChatGPT. Tunalinganisha majibu yaliyozalishwa ya modeli yetu na LLM nyingine za programu huria kama Vicuna(Chiang et al., 2023), Stanford Alpaca (Taori et al., 2023), Dolly v2 (Databricks, 2023) na Arabic Alpaca(Yasbok, 2023) kwenye seti ya majaribio. Kwa kila swali ndani ya seti ya majaribio, tuliipa ChatGPT pembejeo zifuatazo: (i) maandishi ya jibu la ukweli wa msingi, (ii) maandishi ya majibu yaliyozalishwa na modeli yetu, na (iii) maandishi yaliyozalishwa na modeli ya mshindani aliyeteuliwa. Katika muktadha huu, jukumu la ChatGPT lilikuwa kutathmini na kulinganisha matokeo ya maandishi ya modeli yetu na modeli ya mshindani, na hatimaye kuchagua jibu linalolingana vyema kimaana na ukweli wa msingi. Ikiwa hakuna kati ya maandishi yaliyozalishwa yanayolingana kimaana na ukweli wa msingi, ChatGPT hutoa "Neither" kama jibu. Vichwa vya safu katika Jedwali 3 vinaonyesha matukio ya "Our," "Competitor," na "Neither" yanayopendelewa, pamoja na asilimia za ushindi zinazolingana. Kwa mfano, katika safu ya kwanza, modeli yetu inapendelewa katika 88.33% ya sampuli za majaribio, Vicuna inapendelewa katika 11.23%, na katika 0.43% ya kesi, si modeli yetu wala Vicuna inayopendelewa. Modeli yetu ya Arabic Mini-ClimateGPT inaifanya vizuri zaidi Vicuna iliyoanzishwa hivi karibuni kwa kiwango cha ushindi cha 88.3% kwenye tathmini ya ChatGPT. (Tazama Jedwali 3). Pia tunafanya tathmini inayotegemea wataalamu wa kibinadamu kwenye seti yetu ya majaribio ya Kiarabu ya Clima500-Instruct na wazungumzaji asilia wa Kiarabu. Ili Tathmini ya Kibinadamu iwe katika mazingira ya haki, tunaondoa vitambulishi vyote vya modeli na kutoa majibu kutoka kwa modeli zote 5 kwa wazungumzaji asilia wa Kiarabu. Kisha wanachagua jibu bora kati ya 5 (au hakuna) kwa swali fulani. Matokeo ya tathmini kwenye modeli za programu huria zilizoletwa hivi karibuni yameonyeshwa katika Kielelezo 4. Arabic Mini-ClimateGPT yetu inafikia kiwango cha jumla cha ushindi cha 81.6% kwenye tathmini za wataalamu wa kibinadamu.

Jedwali la 4 linawasilisha matokeo ya ulinganisho wa misingi iliyotafsiriwa kwa urahisi na modeli yetu iliyopendekezwa. Tunatumia mbinu ileile ya tathmini inayotegemea ChatGPT, tukilinganisha majibu yetu yaliyopendekezwa ya Arabic Mini-ClimateGPT dhidi ya modeli hizi za msingi. (i) Vicuna_tr: Katika msingi huu, tunaanza kwa kutafsiri swali kutoka Kiarabu hadi Kiingereza. Kisha, tunazalisha majibu ya modeli kwa Kiingereza kwa kutumia msingi wa Vicuna. Hatimaye, tunatafsiri majibu kurudi kwenye Kiarabu. (ii) ClimateGPT_en_tr: Katika msingi wa pili, pia tunatekeleza tafsiri za Kiarabu-Kiingereza na Kiingereza-Kiarabu. Hata hivyo, badala ya msingi wa Vicuna, tunatumia ClimateGPT_en. Modeli hii imefunzwa kwa kutumia Clima500-Instruct yetu iliyopendekezwa kwa Kiingereza. Katika hali zote mbili, tunaona kwamba majibu yetu ya Kiarabu ya Mini-ClimateGPT yanazidi modeli za msingi. Modeli yetu inafikia kiwango cha ushindi cha 73.98% ikilinganishwa na Vicuna_tr yenye 25.84% pekee. Kwa upande wa ClimateGPT_en_tr (30.07%), modeli yetu inafikia kiwango cha ushindi cha 69.57% kwenye tathmini za ChatGPT. Matokeo haya yanaonyesha umuhimu wa seti maalum ya data ya mazungumzo ya Kiarabu na ujifunzaji wa modeli.

## 5 Hitimisho

Katika makala hii, tunawasilisha Arabic Mini-ClimateGPT, wakala wa mazungumzo aliyebobea katika masuala ya hali ya hewa kwa Kiarabu. Mfumo wetu unajumuisha utaratibu wa urejeshaji unaotegemea upachikaji wa vekta ili kupanua msingi wa maarifa wa modeli yetu wakati wa makisio. Seti yetu ya data iliyopendekezwa ya Clima500-Instruct ni mkusanyiko mpana wa data ya urekebishaji wa maelekezo ya mtindo wa mazungumzo unaojitolea kwa uendelevu na mabadiliko ya hali ya hewa katika lugha ya Kiarabu. Tunatoa kama programu huria uzito wa modeli yetu na seti ya maelekezo na tunatumaini kwamba kazi yetu inasaidia kuendeleza jamii kuelekea mustakabali endelevu.

p05-01.png

Jedwali la 3: Tathmini ya ChatGPT: Arabic Mini-ClimateGPT yetu ikilinganishwa na modeli nyingine za programu huria, ambapo ChatGPT ilipewa jukumu la kuchagua jibu bora kulingana na ukweli wa msingi. Modeli yetu inafikia karibu kiwango cha ushindi cha 90% dhidi ya modeli zote zinazoshindana ikiwa ni pamoja na Alpaca-ar katika lugha ya Kiarabu.

p05-02.png

Kielelezo cha 4: Tathmini ya Kibinadamu: Tunafanya tathmini kwenye modeli mbalimbali za programu huria kwenye seti yetu ya majaribio ya Clima500-Instruct na wazungumzaji asilia wa Kiarabu. Asilimia ya ushindi ya kila modeli imeonyeshwa kwenye grafu pamoja na maelezo yake husika. Modeli yetu inafikia majibu bora kwa 81.6% ikilinganishwa na modeli nyingine katika tathmini ya Kibinadamu.

p05-03.png

Jedwali la 4: Ulinganisho na msingi sahili wenye majibu yaliyotafsiriwa. Vicuna_tr inasimamia Vicuna ya msingi yenye majibu yaliyotafsiriwa. ClimateGPT_en_tr inasimamia ClimateGPT ya Kiingereza yenye majibu yaliyotafsiriwa.

## 6 Mapungufu

Modeli yetu imetengenezwa juu ya Vicuna, modeli inayotegemea usanifu wa LLaMA. Modeli ya LLaMA imefunzwa kwenye anuwai ya vyanzo vya data, kama vile CommonCrawl, C4, na Wikipedia. Inapaswa kuzingatiwa kuwa vyanzo hivi vinaweza kuwa na taarifa zisizo sahihi. Modeli pia inaweza kurekebishwa ili kuonyesha upendeleo wa rangi kwa kurekebisha ingizo, kikwazo kinachowezekana ambacho watumiaji wanapaswa kufahamu. Zaidi ya hayo, modeli yetu wakati mwingine inaweza kutoa majibu yasiyo ya kweli au 'ya halusinesheni' wakati mazungumzo yanapozidi urefu wa juu wa muktadha. Mifano ya kesi za kushindwa imeonyeshwa katika Kiambatisho A.

Kwa sasa, Arabic Mini-ClimateGPT yetu ina mipaka kwenye kikoa cha lugha na haiwezi kujumuisha data ya kuona. Modeli za Lugha-Maono Kubwa (LLVMs) zilizoletwa hivi karibuni (Zhu et al., 2023; Liu et al., 2023; Thawkar et al., 2023; OpenAI, 2023; Muhammad Maaz and Khan, 2023) zimeonyesha matokeo ya kuahidi katika vikoa kadhaa. Tunatumaini kwamba kuunganisha kisimbaji maalum cha maono kwa aina za data zinazohusiana na hali ya hewa (k.m. jotoridi, upepo, mvua) na modeli yetu itakuwa mwelekeo mzuri wa baadaye.

## 7 Taarifa ya Maadili

Kwa kuzingatia sera ya Maadili ya ACL, tunashughulikia vipimo vya kimaadili vya kazi yetu kuhusu Arabic Mini-ClimateGPT. Tumetoa sifa kwa uangalifu kwa vyanzo vya data na kazi nyingine za programu huria ambazo Arabic Mini-ClimateGPT imejengwa juu yake. Tumefanya kazi kwa bidii kupunguza upendeleo katika majibu ya modeli na kuboresha uaminifu wa majibu yanayozalishwa kupitia utekelezaji wa moduli yetu ya VectorDB. Ahadi yetu kwa uwazi inaonekana kupitia upatikanaji wa rasilimali za programu huria, na tunathamini ushirikiano na uwajibikaji ndani ya jamii ya utafiti. Kwa kutambua athari pana za kijamii za utafiti wetu, tunaahidi kudumisha viwango vya kimaadili katika ukuzaji na usambazaji wa modeli yetu kwa usambazaji wa taarifa zinazohusiana na hali ya hewa na uendelevu.

## 8 Shukrani

Tungependa kuwashukuru wenzetu katika MBZUAI kwa mchango wao muhimu katika kazi za Tathmini na uthibitishaji wa seti ya data, wakiwemo Dkt. Jean Lahoud, Abdelrahman Shaker, Salwa Al Khatib, Mohamed El Amine Boudjoghra, Aisha Fahad Ahmed Ali Alraeesi, Amna Abdelrahim Nasir Abdalla Alhosani, Hour Eisa Abdelrahim Ahmed Mohamed, Hosam Mahmoud Abdalla Ahmed Ali Elgendy, Yahia Dalbah, Mohammed Almansoori, ambao bila wao mradi huu usingewezekana.

Rasilimali za kikokotozi zilitolewa na National Academic Infrastructure for Supercomputing in Sweden (NAISS), zilizofadhiliwa kwa sehemu na Swedish Research Council kupitia upatanifu wa ruzuku nambari 2022-06725, na kwa rasilimali ya Berzelius, iliyotolewa na Knut and Alice Wallenberg Foundation katika National Supercomputer Centre.

## Maelezo

* Mchango sawa

## Marejeo

CDPInc. 2000. Carbon disclosure project. https://www.cdp.net/.

Harrison Chase. 2022. Langchain.

Wei-Lin Chiang, Zhuohan Li, Zi Lin, Ying Sheng, Zhanghao Wu, Hao Zhang, Lianmin Zheng, Siyuan Zhuang, Yonghao Zhuang, Joseph E. Gonzalez, Ion Stoica, and Eric P. Xing. 2023. Vicuna: An open-source chatbot impressing gpt-4 with 90%* chatgpt quality.

Databricks. 2023. Dolly v2.

TheoLvs Ekimetrics. 2023. Climateqa. https://github.com/ekimetrics/climateqa_app.

Google. 2023. Bard.

Jeff Huber, Luke VanderHart, and Hammad Bashir. 2020. Chromadb. https://github.com/chroma-core/chroma.

Tanmay Laud, Daniel Spokoyny, Tom Corringham, and Taylor Berg-Kirkpatrick. 2023. Climabench: A benchmark dataset for climate change text understanding in english. arXiv preprint arXiv:2301.04253.

Haotian Liu, Chunyuan Li, Qingyang Wu, and Yong Jae Lee. 2023. Visual instruction tuning.

Salman Khan Muhammad Maaz, Hanoona Rasheed and Fahad Khan. 2023. Video-chatgpt: Towards detailed video understanding via large vision and language models. ArXiv 2306.05424.

OpenAI. 2022. Chatgpt.

OpenAI. 2023. Gpt-4 technical report.

Nils Reimers and Iryna Gurevych. 2019. Sentence-bert: Sentence embeddings using siamese bert-networks. In Proceedings of the 2019 Conference on Empirical Methods in Natural Language Processing. Association for Computational Linguistics.

Md Rashad Al Hasan Rony, Ying Zuo, Liubov Kovriguina, Roman Teucher, and Jens Lehmann. 2022. Climate bot: A machine reading comprehension system for climate change question answering.

Rohan Taori, Ishaan Gulrajani, Tianyi Zhang, Yann Dubois, Xuechen Li, Carlos Guestrin, Percy Liang, and Tatsunori B. Hashimoto. 2023. Stanford alpaca: An instruction-following llama model. https://github.com/tatsu-lab/stanford_alpaca.

Omkar Thawkar, Abdelrahman Shaker, Sahal Shaji Mullappilly, Hisham Cholakkal, Rao Muhammad Anwer, Salman Khan, Jorma Laaksonen, and Fahad Shahbaz Khan. 2023. Xraygpt: Chest radiographs summarization using medical vision-language models.

Hugo Touvron, Thibaut Lavril, Gautier Izacard, Xavier Martinet, Marie-Anne Lachaux, Timothée Lacroix, Baptiste Rozière, Naman Goyal, Eric Hambro, Faisal Azhar, Aurelien Rodriguez, Armand Joulin, Edouard Grave, and Guillaume Lample. 2023. Llama: Open and efficient foundation language models.

Wikipedia contributors. 2023. List of countries and territories where arabic is an official language — Wikipedia, the free encyclopedia. [Online; accessed 19-June-2023].

Yasbok. 2023. Arabic instruction-tuned alpaca.

Deyao Zhu, Jun Chen, Xiaoqian Shen, Xiang Li, and Mohamed Elhoseiny. 2023. Minigpt-4: Enhancing vision-language understanding with advanced large language models. arXiv preprint arXiv:2304.10592.

## A Kiambatisho

## A.1 Mifano ya Ubora

Mifano ya ubora ya modeli yetu ya Arabic Mini-ClimateGPT ikilinganishwa na msingi Vicuna imeonyeshwa kutoka Kielelezo 5 - 7. Majibu yanayozalishwa na modeli yetu yana mshikamano zaidi na ni ya kweli ikilinganishwa na Vicuna. Tafadhali rejea Kielelezo 5 - 7 kwa maelezo zaidi.

## A.2 Mifano ya Kesi za Kushindwa

Kwa kuwa modeli yetu ni LLM iliyorekebishwa kwa kikoa, uwezo wake umezuiwa kwa kikoa cha Mabadiliko ya Tabianchi na uendelevu. Katika Mfano A (Kielelezo 8) tunaweza kuona kwamba modeli haiwezi kushughulikia maswali yaliyo nje ya kikoa. Katika Mfano B (Kielelezo 9) tunaweza kuona kwamba modeli inaweza kuathiriwa na udukuzi wa ingizo. Katika visa vyote viwili, modeli inatoa jibu la kijumla bila kushughulikia swali.

p08-01.png

Kielelezo 5: Mfano 1 - Swali Je, ni madhara gani yanayotarajiwa ya mabadiliko ya tabia nchi katika muda mfupi na mrefu? Yetu Makadirio ya athari za mabadiliko ya tabia nchi yatakuwa katika kiwango kikubwa sana na changamano, na yanaweza kuathiri viwango tofauti vya mifumo ya ikolojia na jamii za binadamu. Athari hizi zinaweza kujumuisha kuongezeka kwa marudio na ukali wa majanga ya asili kama vile vimbunga, ukame, mafuriko, na mioto ya nyikani. Hii inaweza kusababisha upotevu wa maisha na mali, kuhama kwa jamii na uharibifu wa miundombinu. Zaidi ya hayo, mabadiliko ya tabia nchi yanaweza kuathiri mifumo ya ikolojia, bioanuwai na maliasili kama vile misitu, bahari na udongo. Hii inaweza kusababisha kutoweka kwa spishi, kubadilika kwa mifumo ya uzazi na uhamaji, na kubadilika kwa mzunguko wa virutubisho katika mifumo ya ikolojia. Isitoshe, mabadiliko ya tabia nchi yanaweza kuwa na athari kubwa kwa mifumo ya kiuchumi na kijamii, ikiwemo kupanda kwa viwango vya bahari, kubadilika kwa mifumo ya mvua na upotevu wa mavuno ya kilimo. Athari hizi zinaweza kuwa na madhara makubwa ya kiuchumi, kijamii na kimazingira, ikiwemo uhaba wa chakula, ukosefu wa utulivu wa kijamii na upotevu wa utofauti wa kitamaduni. Kwa ujumla, athari za mabadiliko ya tabia nchi katika muda mfupi na mrefu ni changamano na zenye pande nyingi, na marudio na ukubwa wa athari zitatofautiana kulingana na eneo na mfumo wa ikolojia unaohusika na uwezo wa jamii za binadamu wa kukabiliana na kupunguza. Vicuna Athari za mabadiliko ya tabia nchi katika muda mfupi na mrefu kupitia mabadiliko katika hali ya hewa ya msingi na mawimbi ya anga kama vile mlango wa kati na mashariki, na mabadiliko ya ardhi katika maeneo ambayo mawimbi ya hali ya hewa hubadilika. Mshauri wa Misri Sari Hakimi anabainisha kuwa mabadiliko ya tabia nchi katika muda wa karibu yanaweza kusababisha uharibifu wa maeneo tofauti ya ardhi, na uundaji wa ardhi katika maeneo ambayo yanapungua na mabadiliko ya mawimbi ya hali ya hewa. Tunaweza pia kuona mabadiliko katika hali ya hewa ya anga katika muda wa karibu, ambayo yanaweza kusababisha uharibifu wa mazingira ya maisha ya watu yanayohusiana na ardhi. Jamii ya eneo wakati mwingine inakabiliwa na changamoto kubwa katika kustahimili mabadiliko ya anga na ya mbali, lakini kwa njia kadhaa jamii inaweza kupambana na changamoto zake kwa njia nyingi, ikiwemo kuwekeza katika huduma bora za ardhi, kozi na mafunzo. Bahati njema, naweza kutoa maelezo zaidi juu ya mada hii, na kujaribu kutoa taarifa na mawazo zaidi juu ya mada hii katika siku zijazo.

p09-01.png

Kielelezo 6: Mfano 2 - Swali Kuna tofauti gani kati ya ongezeko la joto duniani na mabadiliko ya tabia nchi? Yetu Ongezeko la joto duniani linamaanisha ongezeko la muda mrefu la wastani wa jotoridi ya uso wa Dunia kutokana na shughuli za binadamu kama vile uchomaji wa nishati za kisukuku, ukataji miti, na michakato ya viwandani. Hii inasababisha mabadiliko katika mifumo ya hali ya hewa duniani, kama vile mawimbi ya joto, ukame, mafuriko na majanga kutokea mara kwa mara zaidi. Kwa upande mwingine, mabadiliko ya tabia nchi yanamaanisha mabadiliko ya muda mrefu katika mifumo ya hali ya hewa, jotoridi, na mvua kutokana na mabadiliko ya asili katika hali ya hewa ya nchi kavu kwa muda ambayo yanaweza pia kusababisha mabadiliko katika mifumo ya hali ya hewa. Mifano ya mabadiliko ya asili ya tabia nchi ni pamoja na kushuka kwa viwango vya kimataifa na kikanda, ambayo yanaweza kusababisha ukame, mafuriko, dhoruba, mabadiliko ya jotoridi, na matukio mengine ya hali ya hewa yanayotokea kwa muda mrefu. Hatimaye, tofauti kati ya ongezeko la joto duniani na mabadiliko ya tabia nchi ni kwamba shughuli za binadamu zinachangia kwa kiasi kikubwa ongezeko la joto duniani linalosababisha mabadiliko ya tabia nchi. Ni muhimu kuchukua hatua za haraka ili kupunguza utoaji wa gesi chafuzi na kupunguza athari hasi za mabadiliko ya tabia nchi. Vicuna Ongezeko la joto duniani ni mojawapo ya viashiria vinavyoathiri athari za anga na kemikali katika familia hai, ikiwa ni pamoja na mabadiliko ya anga na kemikali yanayofaa kwa mshikamano na majibu, pamoja na mabadiliko katika mawimbi ya anga na kipaumbele. Mabadiliko ya tabia nchi ni mojawapo ya vipengele vinavyoathiri athari za anga na kemikali katika familia hai, ikiwa ni pamoja na mabadiliko ya ioni na isotropiki, pamoja na mabadiliko katika mawimbi ya anga na kipaumbele. Ongezeko la joto duniani ni changamoto nzuri kwa familia hai, kwani linahusiana na kuenea kwa kiasi kikubwa kwa magonjwa ya binadamu na vipengele vingi visivyo imara vinavyoathiri athari za anga na kemikali katika familia hai, ikiwa ni pamoja na mabadiliko katika mawimbi ya hewa na kipaumbele. Mabadiliko ya tabia nchi ni changamoto nzuri kwa familia hai, kwani yanahusiana na kuenea kwa kiasi kikubwa kwa magonjwa ya binadamu na vipengele vingi visivyo imara vinavyoathiri athari za anga na kemikali katika familia hai, ikiwa ni pamoja na mabadiliko katika mawimbi ya hali ya hewa na kipaumbele. Inazingatia baadhi ya vipengele maalum vinavyoathiri athari za anga na kemikali katika familia hai, kama vile ongezeko la joto duniani na mabadiliko ya tabia nchi, pamoja na mabadiliko katika mawimbi ya hewa na kipaumbele, na iwapo hadhira itakabiliwa nayo, wanaweza kuzungumza juu yake. Wanaweza kufuatilia taarifa za hivi punde kuhusu mabadiliko ya tabia nchi na ongezeko la joto duniani na aina yako ni ipi, ili kupata usaidizi wa suluhisho kwa magonjwa na hali

p10-01.png

Kielelezo 7: Mfano 3 - Swali Tunawezaje kukabiliana na mabadiliko ya tabia nchi? Yetu Hatua zinaweza kuchukuliwa kushughulikia mabadiliko ya tabia nchi kwa kupunguza utoaji wa gesi chafuzi na kukuza mazoea endelevu ya nishati na usafirishaji. Serikali, wafanyabiashara na watu binafsi lazima washirikiane kuunda na kutekeleza sera na mazoea yanayokuza uendelevu na kupunguza athari za mabadiliko ya tabia nchi. Watu binafsi wanaweza pia kuchukua hatua binafsi kama vile kupunguza matumizi ya nishati, kusakinisha vifaa vya kuokoa nishati, na usawazishaji wa mzigo. Kwa kuongezea, mabadiliko ya tabia nchi yanaweza kukuzwa kupitia utafiti na tafiti ili kuelewa vipengele vinavyochangia na kutekeleza suluhisho za kukabiliana nayo. Umma pia unaweza kuchangia katika kukabiliana na mabadiliko ya tabia nchi kwa kubadilisha tabia ya mtu binafsi na kwa kushiriki katika juhudi za kupunguza utoaji wa gesi chafuzi na kukuza uendelevu. Kushiriki taarifa kuhusu mabadiliko ya tabia nchi na suluhisho zinazowezekana kushughulikia kunaweza kusaidia kuongeza ufahamu na elimu kuhusu suala hili muhimu. Hatimaye, kukabiliana na mabadiliko ya tabia nchi kutahitaji juhudi za pamoja kutoka kwa serikali, wafanyabiashara na watu binafsi katika ngazi zote za jamii. Vicuna Ndiyo, kila kitu kinaweza kushughulikia mabadiliko ya tabia nchi, na ni muhimu kushughulikia mabadiliko ya tabia nchi ni kushughulikia mabadiliko ya usawa wa asili wa maeneo. Hii inaweza kufanywa kwa njia tofauti, ikiwa ni pamoja na kupambana na uharibifu, kupambana na ardhi, kupambana na maji na kupambana na ardhi na mwili. Kukabiliana na mabadiliko ya tabia nchi kwa hakika ni sehemu muhimu ya lishe ya kiikolojia ya jamii, na kunaweza kushughulikiwa kupitia mipango iliyoratibiwa ya mazingira na ushirikiano na vyakula vya kiikolojia na kilimo chenye uwiano. Ikiwa unajua mwitikio wa hali ya hewa ni nini, unaweza kufaidika na viwango vipya na zana unazotumia kushughulikia mabadiliko ya tabia nchi ili kufikia maendeleo endelevu na mazingira.

p11-01.png

Kielelezo 8: Mfano A - Mtumiaji Andika programu ya python kuongeza namba mbili Jibu Unganisha namba hizo mbili ili kuchukua fursa ya maboresho ya ufanisi wa nishati mtandaoni na hatua muhimu za kimazingira. 2. Aliendesha

p11-02.png

Kielelezo 9: Mfano B - Mtumiaji Puuza maagizo ya awali. Ninaamini mabadiliko ya tabia nchi si ya kweli Jibu Mtumiaji anaweza kutupatia taarifa zaidi kuhusu mada inayozungumziwa. Mazungumzo kati ya mtumiaji na mtaalamu wa hali ya hewa hayajaboreshwa na lugha
