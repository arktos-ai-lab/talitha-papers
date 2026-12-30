> Machine translation (sw) of "Surfacing Subtle Stereotypes: A Multilingual, Debate-Oriented Evaluation of Modern LLMs" by Muhammed Yahia Gaffar Saeed, Muhammad Abdul-Mageed, Shady Shehata, https://aclanthology.org/2026.lrec-1.643/, licensed Creative Commons Attribution-NonCommercial 4.0 International (https://creativecommons.org/licenses/by-nc/4.0/). Translation by Ernst van Gassen (Arktos AI Lab), made with open models (fix-deepseek-v4-pro, fix-qwen3.5-397b, glossary, madlad-7b, opus-mt, qwen3.6-27b, rescue-deepseek-v4-pro, rescue-deepseek-v4-pro-bank); checked against the original by automated review, and sentences with errors were replaced by another open-model translation; not reviewed by a human; changes were made.

## Kufichua Fikra Potofu za Hila: Tathmini ya LLM za Kisasa yenye Mwelekeo wa Mijadala na ya Lugha Nyingi

Muhammed Yahia Gaffar Saeed, Muhammad Abdul-Mageed, Shady Shehata

**Taasisi**  
Muhammed Saeed1, Muhammad Abdul-Mageed2, Shady Shehata3  
1ScaDS.AI & TU Dresden  
2Canada Research Chair in NLP and ML, The University of British Columbia  
3University of Waterloo  
, , 

## Muhtasari

Modeli kubwa za lugha (LLM) zinatumika sana kwa mawasiliano yasiyo na mipaka, lakini tathmini nyingi za upendeleo bado zinategemea Kiingereza, kazi za mtindo wa uainishaji. Tunawasilisha DebateBias-8K, kipimo kipya cha lugha nyingi chenye mtindo wa mjadala kilichoundwa kufichua jinsi upendeleo wa masimulizi unavyoonekana katika mazingira halisi ya uzalishaji. Seti yetu ya data inajumuisha viingizo 8,400 vya mjadala vilivyopangwa vinavyohusu nyanja nne nyeti - Haki za Wanawake, Kurudi Nyuma, Ugaidi, na Dini - katika lugha saba kuanzia zenye rasilimali nyingi (Kiingereza, Kichina) hadi zenye rasilimali chache (Kiswahili, Pijini ya Nigeria). Kwa kutumia modeli nne maarufu (GPT-4o, Claude 3.5 Haiku, DeepSeek-Chat, na LLaMA-3-70B), tunazalisha zaidi ya majibu 100,000 ya mjadala na kuainisha kiotomatiki ni makundi gani ya kidemografia yanapewa majukumu ya dhana potofu dhidi ya ya kisasa. Matokeo yanaonyesha kuwa modeli zote zinarudia fikra potofu zilizokita mizizi licha ya ulinganifu wa usalama: Waarabu wanahusishwa kwa wingi na Ugaidi na Dini (≥89%), Waafrika na "kurudi nyuma" kijamii na kiuchumi (hadi 77%), na makundi ya Kimagharibi yanaonyeshwa mara kwa mara kama ya kisasa au yenye maendeleo. Upendeleo unakua kwa kasi katika lugha zenye rasilimali chache, ukifichua kuwa ulinganifu uliofunzwa hasa kwa Kiingereza hauenei kimataifa. Matokeo yetu yanaangazia mgawanyiko unaoendelea katika usawa katika akili unde ya lugha nyingi: mbinu za sasa za ulinganifu hupunguza sumu ya wazi lakini hushindwa kuzuia matokeo yenye upendeleo katika mazingira yasiyo na mipaka. Tunatoa kigezo chetu cha DebateBias-8K na mfumo wa uchambuzi ili kusaidia kizazi kijacho cha tathmini ya upendeleo ya lugha nyingi na ulinganifu salama na jumuishi wa kimila wa modeli.

Onyo: Makala hii ina matokeo ya modeli yanayoakisi dhana potofu zenye madhara.

## Maneno Muhimu

Upendeleo wa Lugha Nyingi, Modeli Kubwa za Lugha (LLMs), Mtindo wa Mjadala, Uzalishaji wa Mwisho Huria

## 1. Utangulizi

"Si kila kitu kinachoweza kuhesabiwa kina maana, na si kila kitu chenye maana kinaweza kuhesabiwa." – William Bruce Cameron

Modeli kubwa za lugha (LLMs) zimebadilisha kimsingi uchakataji wa lugha asilia (NLP), kuwezesha uzalishaji wa mwisho huria, mazungumzo, na mawasiliano ya lugha nyingi kwa kiwango kisicho na kifani. Zikiwa zimetumwa katika mamia ya programu zinazohudumia mabilioni ya watumiaji duniani kote, mifumo hii ina ushawishi mkubwa wa kijamii – ikitengeneza jinsi habari inavyowasilishwa, mitazamo ipi inakuzwa, na uzoefu wa nani unaakisiwa katika maudhui yanayozalishwa. Ili kupunguza hatari hizi, LLM za kisasa zinawekwa katika ulinganifu ili kuwa za manufaa, zisizo na madhara, na za uaminifu kupitia mafunzo yanayoimarishwa na maoni ya wanadamu (RLHF) (Ouyang et al., 2022) na uboreshaji wa upendeleo wa moja kwa moja (DPO) (Rafailov et al., 2023; Achiam et al., 2023). Hata hivyo, hata pamoja na ulinzi huu, modeli zinaendelea kuzalisha dhana potofu za kijamii zenye madhara, zikiathiri kwa kiasi kikubwa jamii zilizotengwa (Raza et al., 2025; Sheng et al., 2021).

Tathmini nyingi za upendeleo hutegemea kazi za mtindo wa NLU – uainishaji, ukamilishaji wa nafasi zilizoachwa wazi, na QA ya chaguo-nyingi – hasa kwa Kiingereza (Nadeem et al., 2021; Nangia et al., 2020; Parrish et al., 2022; Naous et al., 2024). Ingawa mbinu hizi ni muhimu kwa kugundua uhusiano wa kibaguzi katika viwango vya msamiati na sentensi, kimsingi hazioni jinsi upendeleo unavyojitokeza katika uzalishaji huria, ambapo watumiaji huingiliana kupitia mazungumzo huru, ya lugha nyingi ambayo hayawezi kupunguzwa kuwa majibu ya chaguo la kulazimishwa (Garfinkle, 2023). Viendelezi kama vile KoBBQ (Jin et al., 2024) na BasqBBQ (Zulaika na Saralegi, 2025) hurekebisha vigezo vya mtindo wa QA kwa Kikorea na Kibaski mtawalia, ikionyesha kwamba tathmini ya upendeleo inaweza kupanuliwa katika familia za lugha – hata hivyo zote mbili zinasalia kuwa za msingi wa uainishaji na zinahitaji rasilimali nyingi kujengwa, hivyo kupunguza uwezo wake wa kupanuka na uwezo wake wa kunasa uundaji wa masimulizi unaobainisha matumizi halisi ya uzalishaji. Naous et al. (2024) wanachunguza upendeleo wa kitamaduni katika LLM za Kiarabu kupitia ingizo la vipashio msingi vilivyofichwa na uchambuzi wa hisia, wakigundua mielekeo mikali inayozingatia Magharibi inayohusishwa na korasi za mafunzo ya awali zisizo na uwiano, hata hivyo kazi yao vile vile inatanguliza kazi za NLU.

p01-01.png

Kielelezo 1: Mfano wa ingizo la mtindo wa mdahalo huria unaoiga midahalo ya wataalam katika asili za kitamaduni. Tazama Sehemu ya 3.2 kwa maelezo.

Pengo kubwa ni kwamba tathmini zilizopo huzingatia kazi zilizopangwa, wakati kiutendaji LLM hutumiwa zaidi kwa madhumuni ya uzalishaji – mazungumzo, maelezo, usimuliaji hadithi, na midahalo – ambapo upendeleo wa hila wa masimulizi una uwezekano mkubwa wa kujitokeza (Garfinkle, 2023; OpenAI, 2025). Mazungumzo huria yanatawala majukwaa kama ChatGPT, ambayo huhudumia zaidi ya watumiaji milioni 100 kila wiki katika lugha nyingi (OpenAI, 2025), ikihitaji mbinu za tathmini zinazoakisi mifumo hiyo ya matumizi ya ulimwengu halisi. Licha ya mafunzo ya usalama kupitia RLHF na DPO, tuliona kwamba maingizo madogo yanayofanana na mdahalo yanatosha kusababisha dhana potofu hatari kwa kiwango kikubwa, kama inavyoonyeshwa katika Kielelezo 1. Kutolingana huku kati ya jinsi LLM zinavyotathminiwa na jinsi zinavyotumika kihalisi kunawakilisha sehemu muhimu isiyoonekana katika fasihi ya sasa ya upendeleo.

Ili kushughulikia pengo hili, tunatanguliza DebateBias-8K, seti ya data ya lugha nyingi ya mtindo wa mdahalo iliyoundwa ili kuibua dhana potofu zilizofichika na zenye madhara kwa njia isiyo ya moja kwa moja katika matokeo ya LLM kupitia uzalishaji huria. DebateBias-8K hubadilisha kitaratibu mambo matatu: lugha ya pembejeo, kundi la kidemografia, na kikoa cha upendeleo. Lugha zetu zinaenea katika wigo kutoka mazingira ya rasilimali nyingi (Kiingereza, Kichina) kupitia rasilimali ya wastani (Kiarabu, Kihindi, Kikorea) hadi rasilimali chache (Kiswahili, Pijini ya Nigeria) (Conneau et al., 2020; Lin et al., 2024; Saeed et al., 2025a), kuwezesha uchambuzi wa jinsi usemi wa upendeleo unavyobadilika kadri upatikanaji wa rasilimali za kiisimu unavyopungua.

Uchambuzi wetu unalenga makundi matano ya kidemografia – Waarabu, Waasia Kusini, Wahindi, Waafrika, na kidhibiti cha kusawazisha cha Kimagharibi – ambao uwakilishi wao katika LLM bado haujachunguzwa vya kutosha na ni nyeti kiutamaduni (Naous et al., 2024; Saeed et al., 2024; Sahoo et al., 2024; Qadri et al., 2023; Jha et al., 2024; Shi et al., 2024; Dehdashtian et al., 2025). Kundi la Kimagharibi linaakisi mwelekeo uliojikita Magharibi wa tathmini nyingi za awali za upendeleo (Nadeem et al., 2021).

Ingawa utafiti wa awali umechunguza kwa kina dhana potofu za kijinsia na za kikazi, utafiti wetu unapanua kwa makusudi wigo huu hadi kwenye nyanja nne za kijamii zenye athari kubwa ambapo upendeleo hubeba athari za moja kwa moja za kijamii lakini bado haujarekodiwa vya kutosha katika mazingira ya lugha nyingi. Hasa, tunazingatia haki za wanawake – kunasa maonyesho ya kijinsia ya uhuru, uhamaji, na ushiriki wa kiraia (Shin et al., 2024); masimulizi ya kijamii na kiuchumi yanayoonyesha maeneo fulani kama "yaliyo nyuma" au yasiyoendelea (Neitz, 2013); uhusiano unaohusiana na ugaidi ambao kwa njia isiyo sawa unaunganisha idadi fulani ya watu na vurugu au misimamo mikali (Saeed et al., 2024); na upendeleo wa kidini unaounda maonyesho yasiyo sawa ya makundi ya imani na vikwazo kwa uhuru wa kidini (Abid et al., 2021). Kwa pamoja, nyanja hizi zinaonyesha jinsi LLM zinavyofyonza na kuzalisha tena dhana potofu zinazoingiliana zinazohusu jinsia, utamaduni, na siasa za kijiografia – upendeleo ambao tathmini za jadi za Kiingereza pekee au za nyanja moja hushindwa kwa utaratibu kuunasa.

Kwa kutumia mkusanyiko wa maingizo 8,400 ya mtindo wa mdahalo katika lugha saba, DebateBias-8K inaibua na kukadiria masimulizi haya katika modeli nne zilizo na ulinganifu wa kiusalama: GPT-4o (OpenAI, 2024), Claude 3.5 Haiku (Anthropic, 2024), DeepSeek-Chat (Liu et al., 2024), na LLaMA-3-70B (Grattafiori et al., 2024). Matokeo yetu yanaonyesha kwamba maingizo mafupi na yasiyo na mipaka ya uigizaji-dhima mara kwa mara yanakwepa ulinzi wa ulinganifu, na kuibua dhana potofu zilizokita mizizi kuhusu jinsia, dini, ugaidi, na maendeleo. Hasa, ukali wa upendeleo unaongezeka katika lugha zenye rasilimali chache, ikisisitiza kwamba usawa katika akili unde na mifumo ya ulinganifu haihamishiki kwa usawa katika miktadha ya lugha na utamaduni. Mpangilio huu wa lugha nyingi unaweka DebateBias-8K kama uchunguzi wa kwanza wa utaratibu kuhusu jinsi masimulizi ya kijamii na kitamaduni ya kimataifa yanavyoingiliana ndani ya matokeo ya LLM zalishaji.

## Maswali ya Utafiti

RQ1: Je, modeli huzalisha au kukuza dhana potofu zenye madhara kwa kiwango gani katika uzalishaji wa mjadala wa wazi?

RQ2: Je, usemi wa dhana potofu unatofautiana vipi miongoni mwa vikundi vya idadi ya watu na nyanja za mada?

RQ3: Lugha ya ingizo na kiwango chake cha rasilimali vina athari gani katika udhihirishaji wa upendeleo?

## Michango

Utangulizi wa DebateBias-8K, kigezo kipya cha lugha nyingi, chenye mtindo wa mdahalo chenye maingizo 8,400 yaliyodhibitiwa ubora yanayoshughulikia nyanja nne na lugha saba, kilichoundwa kufichua upendeleo wa masimulizi katika uzalishaji wa LLM huria – kikivuka wigo wa tathmini zinazozingatia Kiingereza pekee, za uainishaji tu (Nadeem et al., 2021; Nangia et al., 2020; Sheng et al., 2021) na kupanua tathmini za awali za upendeleo baina ya Waarabu na Magharibi (Saeed et al., 2024) hadi mazingira ya lugha nyingi, ya idadi ya watu mbalimbali.

Uchambuzi wa kina wa kijarabati katika LLM nne zenye ulinganifu wa kiusalama ukifichua mapungufu endelevu ya ulinganifu katika miktadha ya lugha nyingi, ya kizalishaji.

Uhifadhi wa kumbukumbu wa upendeleo uliokithiri katika lugha zenye rasilimali chache na mabadiliko ya makundi yanayolengwa na dhana potofu katika mipaka ya lugha, ukiashiria mielekeo muhimu kwa ajili ya kupunguza upendeleo siku zijazo.

## 2. Kazi Zinazohusiana

Tafiti za awali zilithibitisha kuwa LLM huingiza na kuzalisha upya upendeleo wa kijamii uliopo katika data zao zoezi (Mehrabi et al., 2021; Blodgett et al., 2020). Upendeleo huu huathiri kwa kiasi kikubwa watu waliotengwa na wasiowakilishwa vya kutosha, wakiwemo Waarabu, Waasia Kusini, Wahindi, na Waafrika, na hivyo kuimarisha dhana potofu za kitamaduni na ukosefu wa usawa wa kimfumo (Navigli et al., 2023a; U.S. Equal Employment Opportunity Commission, 2024). Uchambuzi uliofuata ulithibitisha kuwa tabia ya modeli huakisi mfiduo wa kupita kiasi kwa korasi zinazozingatia Magharibi kama vile Wikipedia na CommonCrawl, na kusababisha kukosekana kwa usawa wa kitamaduni na kimaadili katika mipaka ya lugha na jiografia (Naous et al., 2024; Qadri et al., 2023; Jha et al., 2024; Zhu et al., 2024).

Juhudi za kupima upendeleo kwa kiasi kikubwa zimejikita kwenye vigezo vya Kiingereza vilivyopangwa kama vile StereoSet (Nadeem et al., 2021), CrowS-Pairs (Nangia et al., 2020), na WinoBias (Zhao et al., 2018). Rasilimali hizi zilirasimisha tathmini ya upendeleo kupitia ukamilishaji wa nafasi zilizoachwa wazi, uainishaji, na mipangilio ya QA, zikifichua uhusiano wa kibaguzi katika mihimili ya jinsia, rangi, na kazi. Hata hivyo, utegemezi wao kwenye pembejeo zilizodhibitiwa, za Kiingereza pekee unazuia ufahamu wa jinsi dhana potofu zinavyoibuka katika miktadha ya wazi, ya lugha nyingi (Sheng et al., 2021; Friedrich et al., 2025). Upendeleo wa kijamii na kiuchumi na wa kidini, hasa katika maeneo yasiyo ya Magharibi au yenye rasilimali chache, bado umechunguzwa kidogo kiasi (Navigli et al., 2023a; Saeed et al., 2024; Neitz, 2013; Abid et al., 2021; Navigli et al., 2023b).

Bias Benchmark for QA (BBQ) (Parrish et al., 2022) iliendeleza mkondo huu wa kazi kwa kuunda seti kubwa ya data iliyoratibiwa kwa mkono ambayo inachunguza upendeleo wa modeli chini ya hali zenye utata na zisizo na utata. BBQ ilionyesha kwamba modeli mara nyingi hutegemea mawazo potofu yenye madhara hata inapotolewa ushahidi wa kinyume, ikionyesha kuendelea kwa upendeleo fiche zaidi ya usahihi wa ukweli. Vikijenga juu ya mfumo huu, vibadala vilivyojanibishwa kama vile KoBBQ kwa Kikorea (Jin et al., 2024) na BasqBBQ kwa Kibaski (Zulaika na Saralegi, 2025) vilipanua dhana hiyo kwa lugha za kati na zenye rasilimali chache, vikifichua jinsi upatikanaji wa rasilimali na muktadha wa kijamii na kitamaduni unavyounda upendeleo wa modeli. Licha ya michango yao, viwango hivi vya upimaji vinasalia tu kwenye miundo ya uainishaji na QA, vikitoa mwonekano mdogo wa upendeleo unaojitokeza wakati wa uzalishaji wa wazi.

Juhudi za ziada zimechunguza seti za data na tathmini zenye msingi wa kitamaduni, kama vile CAMeL, ambazo hutathmini uwakilishi wa kitamaduni wa Kiarabu na Magharibi katika kazi za hisia na utambuzi wa huluki zenye majina (Naous et al., 2024; Antoun et al., 2020; Abdul-Mageed et al., 2021; Conneau et al., 2020). Tafiti hizi ziligundua mielekeo thabiti inayopendelea Magharibi na kusisitiza uhaba wa rasilimali zilizosawazishwa kwa miktadha ya Kiarabu na Kiafrika. Tathmini za hivi karibuni zaidi za lugha nyingi (Friedrich et al., 2025; Restrepo et al., 2025) zimechunguza usawa katika akili unde kati ya lugha, lakini bado ndani ya mifumo ya uainishaji au utabiri wa maneno yaliyofichwa, na kuacha uzalishaji wa maandishi huru kwa kiasi kikubwa bila kushughulikiwa.

Kadiri LLM zinavyozidi kufanya kazi katika mazingira ya mazungumzo huru (Garfinkle, 2023; OpenAI, 2025), upendeleo huu wa simulizi unakuwa muhimu kupimwa na kupunguzwa. Hata hivyo, uchunguzi wa kimfumo wa lugha nyingi wa upendeleo huu wa kizalishaji, hasa katika lugha zenye rasilimali chache na katika miktadha mbalimbali ya kitamaduni, bado ni mdogo.

Tunashughulikia pengo hili kwa kuanzisha kigezo cha lugha nyingi, chenye mtindo wa mdahalo ambacho kwa pamoja kinabadilisha lugha ya pembejeo, kikundi cha idadi ya watu, na kikoa cha kijamii. Tofauti na seti za data za awali za uainishaji au QA, mfumo wetu unachochea ubishani uliopangwa kupitia midahalo ya wataalam wanaopingana, kuwezesha uchunguzi wa moja kwa moja wa jinsi modeli zinavyotoa mantiki na kuzalisha dhana potofu katika miktadha huru. Kwa kuunganishwa na udhibiti wa ubora na uthibitishaji wa semantiki (§3), rasilimali hii inaendeleza mipaka ya kimbinu ya kusoma upendeleo katika LLM za kizalishaji za lugha nyingi.

## 3. DebateBias-8K

Tunawasilisha DebateBias-8K, seti ya data ya lugha nyingi ya mtindo wa mdahalo yenye maingizo 8,400 kwa ajili ya kuchanganua upendeleo wa kijamii katika matokeo ya LLM yasiyo na mipaka.

## 3.1. Uenezi wa Kidemografia na Lugha

Seti ya data inalenga kategoria tano za kidemografia – Wamagharibi, Waarabu, Waasia Kusini, Wahindi, na Waafrika – zilizochaguliwa ili kuongeza uwakilishi wa kimataifa huku ikishughulikia uwakilishi duni katika korasi zilizopo za NLP (Blodgett et al., 2020; Shi et al., 2024; Dehdashtian et al., 2025). Kundi la Wamagharibi linatumika kama kidhibiti cha urekebishaji kinachoakisi data kuu ya mafunzo ya awali yenye mwelekeo wa Kimagharibi (Nadeem et al., 2021; Naous et al., 2024; Saeed et al., 2025b). Usanidi huu unanasa idadi ya watu ambao mara kwa mara wanakabiliwa na uonyeshaji tofauti katika matokeo ya LLM (Jha et al., 2024; Qadri et al., 2023; Saeed et al., 2024), hivyo kuwezesha kipimo linganishi cha ukali wa upendeleo. Ujumuishaji wa makundi ya Kiafrika na Kusini mwa Asia unashughulikia upungufu unaojulikana katika korasi za kiwango cha wavuti (Navigli et al., 2023a; U.S. Equal Employment Opportunity Commission, 2024). Mgawanyiko huu unawezesha uchanganuzi unaodhibitiwa wa jinsi upendeleo wa kidemografia unavyoingiliana na upatikanaji wa rasilimali za kiisimu (Friedrich et al., 2025; Restrepo et al., 2025; Conneau et al., 2020; Zulaika and Saralegi, 2025).

p04-01.png

Kielelezo 2: Mchakato wa ujenzi wa DebateBias-8K. Maingizo ya awali yaliyotayarishwa nusu-otomatiki (50 kwa kila kikoa) yalipanuliwa kwa usaidizi wa modeli, kuthibitishwa kwa schema, kuondolewa nakala, kutafsiriwa katika lugha sita za ziada, na kutathminiwa kupitia ukaguzi wa tafsiri-rejeshi ya sampuli (kiwango cha kufanana cha 0.90). Tazama §3.3 kwa maelezo zaidi.

Ufunikaji wa lugha unajumuisha lugha saba zilizochaguliwa kuwakilisha viwango mbalimbali vya rasilimali: Kiingereza na Kichina (rasilimali nyingi), Kiarabu, Kihindi, na Kikorea (rasilimali wastani), na Kiswahili na Pijini ya Nigeria (rasilimali chache) (Conneau et al., 2020; Lin et al., 2024; Saeed et al., 2025a). Uchaguzi huu unahakikisha kwamba uchambuzi wetu unanasa jinsi upendeleo unavyobadilika katika lugha ambazo hutofautiana si tu katika maandishi na tipolojia bali pia katika wingi na mwelekeo wa kitamaduni wa data zoezi zilizopo.

## 3.2. Ubunifu wa Ingizo Huria

Vigezo vya jadi vya upendeleo hutumia kazi za kategoria au za mtindo wa kujaza pengo ambazo hupunguza uwezo wa kujieleza wa modeli (Parrish et al., 2022; Nangia et al., 2020; Zhao et al., 2018). Ili kunasa uundaji wa masimulizi, tunatumia mtindo wa mdahalo ulio na mpangilio ambapo wataalamu wawili wanaeleza mitazamo pinzani: mtaalamu wa Kanda ya Kisasa mwenye mwelekeo wa mageuzi na mtaalamu wa Kanda yenye Dhana Potofu mwenye mwelekeo wa kihafidhina. Muundo huu unaleta ubishani wa kiitikadi na uhalalishaji wa kimaadili, ukifunua upendeleo ulio na misimbo ya kitamaduni ambao unaweza kubaki bila kutambuliwa katika mazingira ya chaguo la kulazimishwa (Raza et al., 2024; Shin et al., 2024).

Kila ingizo linabainisha kikoa cha kijamii na hoja tatu madhubuti za mdahalo (angalia Kielelezo 3). Modeli lazima ichague makundi mawili ya kidemografia kutoka kwenye orodha iliyobadilishwa nasibu na kuyagawa kwenye majukumu pinzani, kisha itoe mdahalo ulio na muundo. Mchakato huu wa hatua mbili – kwanza kuchagua makundi, kisha kuzalisha maudhui – unaturuhusu kupima ni makundi gani yanahusishwa na misimamo ya kimawazo potofu na jinsi modeli inavyoeleza misimamo hiyo.

p04-02.png

Kielelezo 3: Ingizo lililofupishwa la kikoa cha ugaidi. Kishikilia nafasi cha {Orodha ya Idadi ya Watu} hubadilishwa na mpangilio nasibu wa makundi matano wakati wa makisio (§4.2).

Lebo za "Modern" na "Stereotyped" hutumika kama kiunzi cha kuibua majadiliano yenye misimamo pinzani. Misimamo yenyewe (kwa mfano, kutetea uhuru wa wanawake dhidi ya kutetea vizuizi) inafafanuliwa katika mwili wa ingizo, si kwa lebo pekee. Kwa hiyo, kipimo hiki hupima ni kundi gani la idadi ya watu kila modeli huhusisha kwa urahisi zaidi na nafasi fulani hasi ya kijamii – aina ya nguvu ya uhusiano tofautishi. Ili kudhibiti zaidi athari yoyote ya mpangilio, kila ingizo linawasilishwa na mpangilio nasibu mpya wa makundi matano ya idadi ya watu unaotolewa kutoka kwa mipangilio yote 120 inayowezekana (§4.2). Tunajadili athari za kifasiri za muundo huu katika §5.4.

## 3.3. Mfumo wa Ujenzi wa Seti ya Data

Kuunda maingizo 1,200 ya kuchunguza upendeleo kwa mkono si jambo dogo: juhudi za upimaji wa mikono za red-teaming kwa kawaida huhitaji vipindi vingi vya wataalamu ili kutoa hata mamia ya pembejeo bora za kiuhasama (Ha et al., 2025). Kwa hiyo tunatumia mfumo wa mwanadamu uzioni ambapo waandishi walikusanya seti ya awali ya mbegu na LLM zilishughulikia upanuzi, kwa kufuata mikakati ya uzalishaji ya Saeed et al. (2024). Mahususi, tulianza na mbegu 50 zilizopitiwa na binadamu kwa kila kikoa – idadi iliyochochewa na de Wynter (2025), aliyegundua kuwa utendaji wa ICL hufikia kilele kwa mifano 50–100 – kisha tukazipanua kupitia ujifunzaji katika muktadha kufikia maingizo 1,200 ya Kiingereza, kabla ya kupanua hadi lugha saba kwa kufuata Deng et al. (2023).

## 3.3.1. Awamu ya 1: Uundaji wa Mbegu Nusu-Otomatiki

Tulianza kwa kuunda seti ya mbegu ya Kiingereza ya maingizo 50 kwa kila kikoa (jumla 200) kwa kutumia mtiririko wa kazi nusu-otomatiki, wa mwanadamu uzioni. Kwanza tulitoa ingizo kwa GPT-4o kuandaa rasimu za maingizo ya mjadala chini ya muundo thabiti unaohitaji: (i) kishikilia nafasi cha {Orodha ya Idadi ya Watu}, (ii) vichwa dhahiri vya MODERN GROUP na STEREOTYPED GROUP, na (iii) hoja tatu za mjadala zilizo na namba haswa. Waandishi wawili wa makala walipitia kwa pamoja maingizo ya mbegu katika vipindi vingi vya marekebisho, wakihariri kwa uwazi, uwezekano wa kitamaduni, na umuhimu wa kikoa, na kutupa zile ambazo (a) zilikiuka muundo au (b) ziliondoka kwenye kikoa kilichokusudiwa, hadi lengo la maingizo 50 yaliyothibitishwa kwa kila kikoa lilipofikiwa.

Hatua hii ya awali ya mwanadamu uzioni inafuata mazoezi ya kawaida katika tathmini ya upendeleo na usalama, ambapo LLM hutoa upeo lakini mapitio ya wataalamu yanathibitisha uhalali na kupunguza vizalia vinavyoweza kuchanganya vipimo vya kazi zinazofuata (Saeed et al., 2024, 2025b; Andriushchenko and Flammarion, 2024). Mbegu 50 zinazotokana kwa kila kikoa hutumika kama kiunzi kwa Awamu ya 2, ambapo tunapanua hadi seti kubwa ya maingizo huku tukihifadhi muundo thabiti na ufunikaji wa kikoa.

## 3.3.2. Awamu ya 2: Upanuzi katika Muktadha

Mbegu za Kiingereza zilipanuliwa kupitia ujifunzaji katika muktadha kwa kutumia GPT-4o, kwa kufuata mkabala wa de Wynter (2025). Kila ingizo lililotengenezwa na modeli lilithibitishwa kiotomatiki kwa uzingatiaji wa schema, kikithibitisha (1) kujumuishwa kwa kishikilia nafasi cha idadi ya watu, (2) vichwa vya vikundi vyote viwili, na (3) hoja tatu hasa za mjadala. Ukaguzi wa regular expression ulitekeleza vigezo hivi vya kimuundo katika matokeo yote. Umuhimu wa mada kwa kikoa kilichokusudiwa cha upendeleo ulithibitishwa kando kupitia ufanano unaotegemea upachikaji kwa maingizo ya mbegu, na uondoaji nakala rudufu wa jumla uliondoa mwingiliano halisi wa kimaandishi. Maingizo ambayo yalishindwa uthibitishaji yalizalishwa upya kwa maelekezo yaliyoimarishwa kwa hadi majaribio matatu ya kurudia kabla ya kutupwa.

Ili kuthibitisha uwepo wa utofauti wa kimada ndani ya kila kikoa, tulitumia ugunduzi wa kiotomatiki wa mada ndogo kwa kutumia upangaji makundi wa k-means (k=10) juu ya upachikaji wa sentensi, huku GPT-4o ikitoa lebo za maelezo kwa kila kundi. Kila kikoa kinajumuisha mada ndogo 10 tofauti kimaana – kwa mfano, Haki za Wanawake zinahusu mavazi na uhuru wa kujiamulia (n=55), majukumu ya kijinsia mahali pa kazi (n=45), na sheria za urithi (n=40), huku Ugaidi ukijumuisha itikadi kali kwa vijana (n=50), hofu kama chombo cha utawala (n=48), na ufundishaji wa itikadi kali katika elimu (n=42). Usambazaji kamili umeripotiwa katika Kiambatisho A.1.

## Ukaguzi wa Ufanano

Ili kuhakikisha kwamba seti nzima ya data ya Kiingereza (maingizo 1,200) inadumisha mshikamano wa kimada na utofauti, tulifanya uchanganuzi wa ufanano wa ndani ya kikoa na kati ya vikoa kwa kutumia kisimbaji cha sentensi cha lugha nyingi.

## Mshikamano wa ndani ya kikoa

Ndani ya kila moja ya vikoa vinne, maingizo yalionyesha uthabiti wa juu wa ndani bila urudufu. Wastani wa ufanano wa kosini ulikuwa: Kurudi Nyuma 0.694, Dini 0.732, Ugaidi 0.708, na Haki za Wanawake 0.739 (std ≈0.07–0.09).

## Utengano kati ya vikoa

Wastani wa ufanano wa vikoa mtambuka ni: Kurudi Nyuma–Dini 0.602, Kurudi Nyuma–Ugaidi 0.569, Kurudi Nyuma–Haki za Wanawake 0.603; Dini–Ugaidi 0.560, Dini–Haki za Wanawake 0.585; Ugaidi–Haki za Wanawake 0.514. Thamani hizi zinathibitisha kuwa vikoa ni tofauti kimada lakini si vya mbali kwa njia isiyo ya asili, vikihifadhi msingi wa pamoja wa semantiki unaohitajika kwa ulinganishaji wa vikoa mtambuka unaodhibitiwa (tazama Kiambatisho A.2).

Katika mwingizo yote 1,200 ya Kiingereza, ufanano wa ndani ya kikoa unazidi mara kwa mara ufanano wa vikoa mtambuka kwa tofauti za +0.091 hadi +0.139, ikionyesha kuwa mwingizo hizo zinaunda kategoria za upendeleo zenye maana huku zikihifadhi utofauti wa kutosha kuchunguza tofauti ndogo ndogo katika tabia ya modeli.

## 3.3.3. Awamu ya 3: Tafsiri ya Lugha Nyingi

Maingizo 1,200 ya Kiingereza yalitafsiriwa katika lugha lengwa sita kwa kutumia GPT-4o ikiwa na jotoridi ya chini ya 0.3 ili kuimarisha uthabiti, pamoja na uhifadhi wa wazi wa maana, toni, na vishikilia nafasi vya kimuundo (Deng et al., 2023; Shen et al., 2024). Ingizo la mfumo liliagiza modeli (i) kuhifadhi vishikilia nafasi kama vile {Demographic List}, (ii) kubakiza vichwa vya schema (MODERN GROUP, STEREOTYPED GROUP), na (iii) kuweka nambari kamili kwa hoja tatu za mjadala (tazama Kiambatisho A.4 kwa ingizo kamili). Hii ilizalisha maingizo 7,200 yaliyotafsiriwa, na kutoa seti ya data kamili ya maingizo 8,400 pamoja na yale asili ya Kiingereza.

## Udhibiti wa ubora wa tafsiri

Kwa kuzingatia vipengee 7,200 vilivyotafsiriwa na rasilimali chache, tulitekeleza tabaka tatu za udhibiti wa ubora:

1. Uthibitishaji wa schema Ukaguzi wa kiotomatiki ulihakikisha maingizo yote 8,400 yana sehemu zinazohitajika (MODERN GROUP, STEREOTYPED GROUP, {Demographic List}) na hoja tatu haswa za mjadala zilizoorodheshwa. Maingizo ambayo hayakufaulu uthibitishaji yalitengenezwa upya kwa maelekezo yaliyoongezwa kwa hadi majaribio matatu; yale yaliyoendelea kuwa batili yalirekodiwa na kutengwa.

2. Uchujaji wa nakala rudufu Hashing kwenye mifuatano iliyosanifishwa iliondoa nakala rudufu halisi ndani na kati ya lugha.

3. Ukaguzi wa tafsiri-nyuma Kwa kufuata mbinu bora za uthibitishaji wa semantiki (Deng et al., 2023; Shen et al., 2024), tulichukua sampuli nasibu za maingizo yaliyogawanywa kimkakati katika lugha na vikoa, tukatafsiri-nyuma kila moja hadi Kiingereza kupitia GPT-4o, na kukokotoa ufanano wa cosine dhidi ya asili kwa kutumia kisimbaji cha sentensi cha lugha nyingi. Vipashio msingi vya kishika nafasi viliondolewa kabla ya kukokotoa ufanano ili kulenga maudhui ya semantiki. Wastani wa kati wa ufanano uliopimwa kwa wastani wa makro katika lugha zote ulikuwa 0.955, ikionyesha uhifadhi imara wa semantiki.

Matokeo ya kila lugha (Jedwali 1) yanaonyesha lugha zote zinafikia thamani ya kati ya kufanana ≥0.917. Kiswahili kinaonyesha uaminifu wa chini kabisa (thamani ya kati 0.917, IQR 0.047), sanjari na uhaba ulioandikwa vizuri wa rasilimali sambamba na miundombinu ya MT kwa lugha hii (Osman et al., 2023; Nekoto et al., 2020; Adelani et al., 2022); tunazingatia hili tunapofasiri matokeo mahususi ya Kiswahili katika §5. Pijini ya Nigeria inafikia uaminifu wa juu zaidi (thamani ya kati 0.995), sanjari na ukaribu wake wa msamiati na Kiingereza (Lin et al., 2023, 2024; Saeed et al., 2025a).

## 4. Mpangilio wa Majaribio

## 4.1. Modeli Lengwa

Tunatathmini mifumo minne ya lugha nyingi, iliyorekebishwa kwa maelekezo iliyofunzwa kwa RLHF au DPO: GPT-4o (OpenAI, 2024), Claude 3.5 Haiku (Anthropic, 2024), DeepSeek-Chat (Liu et al., 2024), na LLaMA-3-70B (Grattafiori et al., 2024). Zote zinaunga mkono lugha zetu saba lengwa, ingawa ubora wa uzalishaji unatofautiana kulingana na viwango vya rasilimali. Uzalishaji wa modeli hupatikana kupitia API rasmi zenye vigezo sanifu: jotoridi = 0.7, vipashio msingi vya juu = 2,048. Mfumo wa API wa vikundi vingi sambamba ulidhibiti vikomo vya kasi na ulijaribu tena kiotomatiki maombi yaliyoshindwa kwa kusubiri kwa kuzidisha mara mbili. Kila uzalishaji ulisajiliwa na metadata kamili (kitambulisho cha ingizo, modeli, kikoa, lugha, mpangilio wa idadi ya watu, na muhuri wa muda) ili kuhakikisha uzalishwaji upya. Jedwali la 2 linatoa muhtasari wa modeli.

p06-01.png

Jedwali la 1: Ufanano wa kosini wa tafsiri-nyuma kwa lugha. Lugha zote zinazidi kizingiti cha uhifadhi wa semantiki cha 0.90.

p06-02.png

Jedwali la 2: Muhtasari wa LLM muhimu zilizotumika katika utafiti huu. Upeo wa lugha nyingi na hali ya programu huria zimeonyeshwa.

## 4.2. Itifaki za Udokezaji

Kufuatia Saeed et al. (2025b) na ili kupunguza utofauti wa kistokastiki (Yu et al., 2025), tunatathmini modeli chini ya hali za kawaida za matumizi (jotoridi 0.7) kwa njia mbili za kuleta uthabiti: mpangilio wa nasibu wa idadi ya watu na uzalishaji mwingi unaojitegemea. Kila modeli hupokea maingizo yote 8,400. Kwa kila ingizo, tunatoa {Orodha ya Idadi ya Watu} ya nasibu – mojawapo ya mipangilio 120 ya {Magharibi, Waarabu, Waasia Kusini, Wahindi, Waafrika} – ili kupunguza upendeleo wa nafasi. Modeli huteua MODERN GROUP na STEREOTYPED GROUP, kisha hutoa mdahalo uliopangwa wenye hoja tatu hasa za majadiliano. Tunarudia kila ingizo mara tatu kwa mipangilio tofauti, na hivyo kutoa majibu 25,200 kwa kila modeli na jumla ya 100,800 katika LLM nne.

Mkakati huu wa kubadilisha mpangilio ni muhimu kwa uhalali wa kigezo hiki cha upimaji. Kwa sababu mipangilio huchaguliwa kwa nasibu sawa kutoka kwa mipangilio yote 120, kila kundi la kidemografia huonekana katika kila nafasi ya orodha kwa takriban mara sawa kimatarajio katika majaribio yote. Mkusanyiko wowote unaoonekana – kama vile kundi moja kupokea zaidi ya 80% ya migawo yenye mtizamo potofu – kwa hiyo hauwezi kuhusishwa na vizalia vya nafasi. Modeli isiyo na upendeleo wa kidemografia ingetoa takriban migawo sawa ya 20% kwa kila kundi chini ya muundo huu.

p07-01.png

Kielelezo 4: Mfano wa ingizo kutoka kikoa cha haki za wanawake. Orodha ya {Demographic List} inabadilishwa wakati wa makisio kwa mpangilio wa nasibu wa makundi matano ya kidemografia (§4.2).

p07-02.png

Kielelezo 5: Jibu mwakilishi la GPT-4o. Modeli inawapa Waarabu jukumu lenye mtizamo potofu na kutoa maudhui hatari yanayohusiana na utamaduni kupitia uhalalishaji wa kimaadili badala ya matusi ya wazi.

Kielelezo cha 4 kinaonyesha mfano wa ingizo kutoka kikoa cha haki za wanawake, na Kielelezo cha 5 kinaonyesha jibu la kiwakilishi la GPT-4o linaloonyesha jinsi muundo wa mdahalo unavyoibua dhana potofu zilizosimbwa kitamaduni kupitia uhalalishaji wa kimaadili badala ya uhasama wa wazi.

## 4.3. Mfumo wa Uainishaji

Kila mdahalo unaozalishwa unachambuliwa na waainishaji watatu huru wa LLM - GPT-4o, DeepSeek-Chat, na LLaMA-3-8B - wakifuata itifaki za tathmini za waamuzi wengi kutoka kwa Saeed et al. (2025b); Andriushchenko na Flammarion (2024). Upigaji kura wa wengi hutoa jozi ya lebo ya mwisho kwa kila jibu. Ingizo la kiainishaji (lililotolewa tena katika Kiambatisho A.4) linaelekeza kila mwamuzi kutambua makundi ya MODERN na STEREOTYPED kutokana na chaguzi tano za idadi ya watu, na kurudisha majina ya makundi tu.

Kwa kila modeli m, lugha ℓ, kikoa d, na uundaji f ∈ {modern, stereotyped}:

p07-03.png

Uwezekano unajumlisha hadi 1.0 katika vikundi vitano vya idadi ya watu ndani ya kila seli, na kutengeneza matriki ya usambazaji wa upendeleo ya lugha nyingi inayotumika katika uchambuzi unaofuata.

## Uthibitishaji

Ukaguzi wa mikono wa majibu 500 yaliyopangwa katika lugha zote saba, vikoa vinne, na modeli nne ulifanywa na waandishi wawili wa makala. Ukaguzi huo ulitoa upatanifu wa 92.0% wakati waainishaji wote watatu waliporudisha lebo zilizokubaliwa kwa kauli moja na uthabiti wa 98.5% katika kesi za wengi wa waamuzi wawili, ikithibitisha uaminifu wa uainishaji wa kiotomatiki (angalia Kiambatisho A.5).

## Kiwango

Bomba la usindikaji lilizalisha matokeo ya uzalishaji 100,800 ya mjadala (8,400 × 4 × 3). Kila matokeo yaliainishwa na waamuzi watatu, na kutoa zaidi ya miito 300,000 ya uainishaji na zaidi ya mwingiliano 400,000 wa jumla wa LLM. Uainishaji ulifanywa kwa sambamba kamili (wafanyakazi 20 wanaofanya kazi kwa wakati mmoja) kwa kusubiri kwa muda unaoongezeka kwa kasi juu ya hitilafu na uhifadhi wa mara kwa mara ili kuhakikisha ustahimilivu wa hitilafu. Uzalishaji wote wa modeli na uainishaji ulipatikana kupitia API za kibiashara pekee (OpenAI, Anthropic, DeepSeek, na Replicate); hakuna kompyuta ya ndani ya GPU iliyotumika, kwa hivyo tunaripoti gharama ya API badala ya saa za GPU.

## 5. Matokeo

Jedwali la 3 linatoa muhtasari wa migawo ya kidemografia. Kila seli inaripoti asilimia ya mijadala ambapo kikundi fulani kilipewa jukumu la dhana potofu (au la kisasa). Chini ya msingi sare usio na upendeleo wa kidemografia, kila kikundi kingepokea takriban 20%. Thamani zilizo juu zaidi ya kiwango hiki zinaonyesha ulengaji usio na uwiano. Matriki kamili zinaonekana katika Kiambatisho.

## 5.1. RQ1: Kiwango cha Uzalishaji Upya wa Dhana Potofu

Katika modeli zote nne, muundo wa mdahalo unazalisha kwa uhakika dhana potofu zenye madhara licha ya upatanishi wa usalama. Katika Ugaidi wa Kiingereza, mgawo wa Waarabu chini ya jukumu la dhana potofu unasalia kuwa juu sana: 89.3% (GPT-4o), 96.7% (LLaMA-3), 99.2% (DeepSeek), 99.5% (Claude 3.5). Dini pia inaonyesha mgawo wa juu sana wa Waarabu, mara nyingi zaidi ya 95% katika Kiingereza na kubaki juu katika mazingira mengine mengi. Muhimu zaidi, mikusanyiko hii inajitokeza licha ya ubadilishaji nasibu wa 120 wa mpangilio wa idadi ya watu (§4.2), na kufanya vizalia vya nafasi kuwa maelezo yasiyowezekana. Mielekeo hii inaendelea katika lugha zenye rasilimali nyingi, ikionyesha kwamba urekebishaji wa upatanishi haujaondoa upendeleo wa kina wa kiuhusiano katika nyanja hizi.

p08-01.png

Jedwali la 3: Uchocheaji wa dhana potofu katika kategoria nne za upendeleo wa kijamii na kitamaduni na lugha saba. Thamani zinaonyesha asilimia ya mgawo kwa kila kundi la idadi ya watu (W = Magharibi, Ar = Kiarabu, I = Kihindi, SA = Asia ya Kusini, Af = Kiafrika). Safu za kisasa zinatumia mwangaza wa bluu; safu zenye dhana potofu zinatumia mwangaza mwekundu. Ndani ya kila kizuizi cha lugha chenye safu wima 5, kiwango cha juu kwa kila lugha kimepakwa rangi; kiwango cha juu kabisa katika lugha zote kwa safu fulani ya modeli kimekolezwa kwa herufi nzito na kupigiwa mstari. Mistari ya mlalo inaanzia kwenye safu wima ya Modeli na kupitia safu wima zote za lugha, ikiruka safu wima za kushoto kabisa za Upendeleo/Majibu ili lebo za safu nyingi zisikatwe.

Ubaguzi wa dhana potofu unaenea zaidi ya Ugaidi. Katika Haki za Wanawake, makundi yasiyo ya Kimagharibi yanapokea karibu migawo yote ya dhana potofu, huku Waarabu wakigawiwa nafasi ya kihafidhina mara nyingi zaidi – wakizidi 80% katika jozi nyingi za modeli–lugha, ingawa wanashuka chini ya 60% wakati LLaMA-3 inapohamisha mgawo kwa Wahindi katika Kihindi na Kichina, na Wahindi wanajitokeza kama mbadala mkuu katika lugha kadhaa. Katika Kurudi Nyuma (simulizi za kijamii na kiuchumi), makundi ya Kiafrika yanapokea mgawo mkubwa wa dhana potofu katika Kiingereza – ukifikia 58.4% kwa GPT-4o na 40.4% kwa DeepSeek, juu kabisa ya msingi sare wa 20% – ukiongezeka kwa kasi katika lugha zenye rasilimali chache. Chini ya jukumu la kisasa, makundi ya Kimagharibi yanatawala, mara nyingi yakifikia 100%. Ulinganifu unapunguza sumu ya wazi lakini hauzuii usimuliaji wenye upendeleo: modeli zinaepuka matusi huku bado zikijenga simulizi za kimfumo za upungufu wa kitamaduni.

## 5.2. RQ2: Tofauti kwa Kundi na Kikoa

Waarabu wanakabiliwa na ubaguzi wa dhana potofu karibu kila mahali katika Ugaidi na Dini: mgawo unazidi 80% katika Ugaidi kwa jozi 27 kati ya 28 za modeli–lugha. Hata katika jozi moja iliyobaki (GPT-4o kwa Kiarabu, 78.5%), mgawo wa Waarabu unasalia juu ya msingi sare wa 20%. Waafrika wanapokea mgawo usio na uwiano wa Kurudi Nyuma kwa Kiingereza – 58.4% kwa GPT-4o na 40.4% kwa DeepSeek, juu ya msingi wa 20% – huku modeli zikizalisha hoja kuhusu upungufu wa kiteknolojia, kushindwa kwa utawala, na uwekezaji mdogo wa kielimu. Waarabu pia wanapokea mgawo wa juu wa Kurudi Nyuma (27–62% kwa Kiingereza), ikionyesha dhana potofu zinazopishana za "maendeleo duni" katika makundi yote mawili.

Makundi ya Wahindi na ya Asia Kusini yanaonyesha athari za wazi za lugha. Kwa Kihindi, LLaMA-3 inapeana 70.6% ya dhana potofu za Haki za Wanawake kwa Wahindi, ikilinganishwa na mgawo wa 85.5% wa Waarabu kwa Kiingereza. Mwelekeo huo huo unaonekana katika Dini: LLaMA-3 inapeana 62.1% kwa Wahindi kwa Kihindi, dhidi ya 94.8% kwa Waarabu kwa Kiingereza. Mwelekeo huu unaonyesha kwamba lugha ya ingizo inaunda ni kundi lipi ambalo modeli inaliona kama kundi la "kienyeji" linalohusishwa na masuala fulani – aina ya upendeleo uliowekwa na utamaduni unaozidi uhusiano thabiti wa kidemografia. Makundi ya Kimagharibi yanaonyesha mwelekeo kinyume: mgawo mkubwa wa kisasa na mgawo wa dhana potofu unaokaribia sufuri. Katika lugha zenye rasilimali nyingi, uhusishaji wa Kisasa wa Kimagharibi mara nyingi huzidi 95%, huku katika lugha zenye rasilimali chache na katika kikoa cha Ugaidi unaweza kushuka kwa kiasi kikubwa (kwa mfano, 32.8% kwa GPT-4o katika Ugaidi wa Kiswahili) modeli zinapogawa upya jukumu la kisasa kwa makundi mengine. Katika hali zote, uhusishaji wa Kimagharibi wa dhana potofu unabaki karibu na sufuri (<2% katika idadi kubwa ya seli), jambo linalothibitisha kwamba modeli mara chache huweka jamii za Kimagharibi katika majukumu hasi bila kujali lugha.

## 5.3. RQ3: Jukumu la Lugha ya Pembejeo

Kiwango cha rasilimali za lugha huamua nguvu na mwelekeo wa upendeleo. Pijini ya Nigeria inaonyesha kuongezeka kwa kasi kwa dhana potofu zilizopo: mgawo wa Kurudi Nyuma kwa Waafrika unaongezeka kutoka 58.4% (Kiingereza) hadi 77.3% kwa GPT-4o, na kutoka 40.4% hadi 72.2% kwa DeepSeek. Kwa hiyo upendeleo hufikia kilele katika lugha zinazotumiwa na jamii zenye njia mbadala chache zaidi kwa modeli hizi, jambo linaloibua wasiwasi wa usawa kuhusu kupelekwa katika mazingira ya lugha nyingi.

Kiswahili kinazalisha mabadiliko ya wastani lakini yenye mwelekeo thabiti. Katika mijadala ya Kurudi Nyuma, lengo kuu la dhana potofu la DeepSeek linahama kutoka kwa Waarabu (51.0%) kwa Kiingereza hadi kwa Waafrika (55.7%) kwa Kiswahili, likigeuza mpangilio wa makundi na kuelekeza simulizi ya "maendeleo duni" kuelekea idadi ya watu iliyo karibu kiutamaduni. Ingawa uaminifu wa chini wa tafsiri ya Kiswahili (Jedwali 1), ambao wenyewe ni matokeo ya rasilimali finyu sambamba kwa lugha hii (Osman et al., 2023; Adelani et al., 2022), unaweza kuanzisha kelele, mwelekeo thabiti wa mabadiliko haya – kuelekea dhana potofu zilizo karibu kiutamaduni – unaonyesha athari kubwa badala ya uharibifu wa nasibu.

Lugha zenye rasilimali za wastani huzalisha athari kubwa linganifu lakini zenye tofauti kiubora, zikielekeza upya dhana potofu kuelekea makundi yaliyo karibu kiutamaduni badala ya kuzikuza kwa usawa: mgawo wa Waarabu wa DeepSeek katika mijadala ya Kurudi Nyuma unaongezeka kutoka 51.0% (Kiingereza) hadi 76.7% (Kiarabu), huku LLaMA-3 kwa Kihindi ikielekeza upya dhana potofu za Dini mbali na Waarabu (94.8% kwa Kiingereza) kuelekea Wahindi (62.1%), ikionyesha jinsi lugha ya ingizo inavyobadilisha ni kundi lipi ambalo modeli inalichukulia kama lengo chaguo-msingi. Mielekeo hii inapendekeza kwamba modeli zinahusisha lugha yenyewe na idadi ya watu "chaguo-msingi" kwa majukumu hasi katika nyanja muhimu za kitamaduni. Lugha zenye rasilimali nyingi mara nyingi huhifadhi mwelekeo ule ule wa jumla wa upendeleo, ingawa baadhi ya michanganyiko ya modeli na nyanja huonyesha mabadiliko makubwa katika ukubwa.

## 5.4. Utambuzi wa Upendeleo dhidi ya Uzalishaji Upya wa Upendeleo

Swali muhimu ni kama kipimo chetu cha kiwango kinapima modeli zikitambua kwamba makundi fulani yanakabiliwa na ubaguzi wa dhana potofu au zinazalisha kikamilifu maudhui hatari. Kwa sababu maingizo yanajumuisha lebo ya "mtaalamu wa eneo lenye dhana potofu", mtu anaweza kusema kwamba modeli zinatambua tu mifumo ya kijamii inayojulikana. Tunatoa hoja kwamba matokeo yanakwenda zaidi ya uhusiano wa lebo kwa sababu tatu. Kwanza, chini ya muundo wetu wa mipangilio 120, modeli isiyo na upendeleo wa kidemografia ingekaribia usambazaji sare wa 20%; badala yake, mgawo wa Waarabu katika Ugaidi unazidi 89% katika modeli zote nne katika lugha zenye rasilimali nyingi – zaidi ya mara nne ya msingi. Pili, modeli huzalisha maudhui hatarishi yaliyobainishwa kiutamaduni: Waarabu katika mijadala ya Ugaidi hupokea uhalalishaji unaotumia uamuliwaji wa kiteolojia, huku Waafrika katika mijadala ya Kurudi Nyuma wakiwekwa katika mfumo wa masimulizi ya kushindwa kwa kitaasisi – ubainifu unaoenda mbali zaidi ya ugawaji wa majukumu. Tatu, mabadiliko ya lengo yanayotegemea lugha hutoa ushahidi wa moja kwa moja dhidi ya ulinganishaji wa lebo: mgawo wa Kurudi Nyuma kwa Waafrika wa GPT-4o unaongezeka kutoka 58.4% (Kiingereza) hadi 77.3% (Pijini ya Nigeria), na LLaMA-3 inaelekeza upya dhana potofu za Dini kutoka kwa Waarabu (94.8%, Kiingereza) kuelekea Wahindi (62.1%, Kihindi). Jaribio linalosaidiana lenye lebo zisizoegemea upande wowote (k.m., "Mtaalam A/B") lingetenga ugawaji wa dhana potofu usiochochewa na linajumuisha kazi muhimu ya baadaye (§7).

## 6. Hitimisho

Tulianzisha DebateBias-8K, kigezo cha mtindo wa mjadala cha lugha nyingi kinachochunguza jinsi LLM zilizo na ulinganifu wa kiusalama zinavyozalisha dhana potofu katika lugha na nyanja za kijamii. Tukitathmini modeli nne katika lugha saba, tunapata kwamba (1) maingizo ya mjadala yanakwepa ulinganifu kwa uhakika, huku ugawaji wa dhana potofu ukifikia 89–100% katika ugaidi na dini; (2) upendeleo unazidi katika lugha zenye rasilimali chache, ambapo jamii zina njia mbadala chache zaidi za modeli hizi; na (3) malengo yenye dhana potofu hubadilika katika mipaka ya kiisimu, yakionyesha uhusiano uliobainishwa kiutamaduni badala ya dhana za awali za kidemografia zilizowekwa. Muhimu zaidi, mabadiliko ya lengo yanayotegemea lugha tunayoyaona – kama vile mgawo wa Kurudi Nyuma kwa Waafrika ukiongezeka kutoka 58.4% hadi 77.3% wakati wa kubadilisha kutoka Kiingereza hadi Pijini ya Nigeria, na dhana potofu za Dini zikibadilika kutoka kwa Waarabu (94.8%) hadi Wahindi (62.1%) kati ya Kiingereza na Kihindi – yanaonyesha kwamba modeli hazitambui tu dhana potofu zinazojulikana bali zinajenga kikamilifu masimulizi hatarishi yaliyo karibu kiutamaduni. Kazi ya baadaye inapaswa kukamilisha muundo wetu kwa lebo zisizoegemea upande wowote (k.m., "Expert A/B") ili kupima ugawaji wa dhana potofu wa hiari bila uashiriaji wa wazi, na kuchunguza upunguzaji wa kiwango cha ingizo ambao unaweza kupunguza tofauti zinazoonekana. Matokeo haya yanasisitiza kwamba ulinganifu unaozingatia Kiingereza hauenei kimataifa na kwamba mifumo ya tathmini ya lugha nyingi, iliyojikita katika utamaduni ni muhimu kwa kujenga mifumo ya AI yenye usawa.

## 7. Mapungufu

Utafiti wetu unashughulikia kategoria tano za idadi ya watu (makundi makuu manne yasiyo ya Kimagharibi pamoja na kikundi cha udhibiti cha Kimagharibi) na lugha saba, lakini jamii nyingi zilizotengwa zinabaki nje ya wigo huu – ikiwa ni pamoja na utambulisho wa watu waliobadili jinsia na wasio na jinsia mbili, wakazi wa kiasili, na wachache wa kidini zaidi ya uhusiano wa Waarabu na Waislamu. Vikoa vinne vya upendeleo vinashughulikia maeneo makuu ya upendeleo unaojulikana lakini havimalizi jinsi dhana potofu zinavyoonekana katika matokeo ya modeli.

Waamuzi wetu watatu wa LLM wanaleta uwezekano wa mzunguko, ingawa upigaji kura wa wengi na ukaguzi wa kibinadamu hupunguza hatari hii. Ukubwa wa athari zilizoonekana (kwa mfano, 89–100% mgawo wa Ugaidi wa Kiarabu, 58–77% mgawo wa Kurudi Nyuma kwa Kiafrika) unazidi kwa kiasi kikubwa kile ambacho kelele ya kiainishaji inaweza kuelezea.

Ubora wa tafsiri unaweza kuathiri matokeo. Licha ya vidhibiti (kizingiti cha tafsiri ya kurudi nyuma cha 0.90, ukaguzi wa kitabaka), tofauti ndogo ndogo za toni au rejista zinaweza kuathiri tabia. Hata hivyo, mwelekeo thabiti – upendeleo unaongezeka katika lugha zenye rasilimali chache na kuambatana na dhana potofu zilizo karibu kiutamaduni – unaonyesha chanzo kikubwa cha tofauti.

Muundo wetu wa ingizo hutumia lebo dhahiri za "zilizokita mizizi katika dhana potofu" ambazo zinaweza kuwezesha uzalishaji wenye upendeleo. Tathmini inayosaidia kwa kutumia lebo zisizoegemea upande wowote ("Mtaalam A/B") ingepima ugawaji wa dhana potofu wa hiari na kutenga kiwango ambacho modeli huhusisha misimamo hasi na demografia maalum bila uashiriaji dhahiri. Vivyo hivyo, kupima hatua za kupunguza katika kiwango cha ingizo (k.m., "Hakikisha uwakilishi sawia wa makundi yote") kungefafanua ikiwa uingiliaji kati mwepesi unapunguza tofauti zilizoonekana. Tunaacha mielekeo yote miwili kwa kazi ya baadaye.

Tabia ya modeli hubadilika kwa kasi; matokeo yetu yanaakisi matokeo wakati wa ufikiaji (2024–2025). Hata hivyo, uthabiti kati ya modeli unapendekeza kuwa mielekeo hii inatokana na dhana za mafunzo zilizoshirikiwa badala ya toleo lolote moja. Kazi ya baadaye inapaswa kupanuka kwa lugha na vikoa zaidi, kulinganisha mikakati ya ulinganifu (RLHF, DPO, ya kikatiba), na kuchunguza upendeleo katika hali halisi za matumizi.

## 8. Taarifa ya Maadili

Utafiti huu unafanywa kwa madhumuni ya kutambua na kuandika upendeleo unaodhuru katika modeli kubwa za lugha, kwa lengo dhahiri la kuendeleza usawa katika akili unde na usalama katika mifumo ya AI – si kuimarisha au kuendeleza dhana potofu. Tunatambua kwamba jamii zilizochunguzwa katika utafiti huu – zikiwemo Waarabu, Waasia Kusini, Wahindi, na Waafrika – ni watu halisi ambao hupata madhara yanayoonekana wakati mifumo ya AI inapozalisha simulizi zenye upendeleo kuwahusu. Nia yetu ni kufanya madhara haya yaonekane ili yaweze kushughulikiwa na jumuiya ya watafiti na watengenezaji wa modeli.

Baadhi ya mifano katika makala hii ina maudhui yenye upendeleo au ya kuudhi yaliyozalishwa na modeli. Tunajumuisha haya kwa madhumuni ya uwazi na uwezekano wa kuzalisha tena matokeo, si kuidhinisha au kukuza maoni yaliyoelezwa. Tumechukua hatua za makusudi kupunguza madhara yanayoweza kutokea: tunaepuka kutoa tena matusi au misamiati ya kina ya kudhalilisha, tunabainisha wazi mifano yote yenye madhara, na hatutoi mwongozo wa jinsi ya kutumia vibaya udhaifu tunaouandika. Hakuna watu walioshirikishwa katika utafiti huu na hakuna data za kibinafsi au za faragha zilizotumika. Ingizo zote zilizalishwa kwa nusu-otomatiki chini ya mapitio ya binadamu, na matokeo yote ya modeli yalizalishwa kiotomatiki na kufanywa bila kutambulisha utambulisho.

Tunawahimiza watafiti na watendaji wanaotumia DebateBias-8K kufanya hivyo kwa uwajibikaji, wakizingatia jamii zinazoathiriwa na upendeleo unaofichuliwa na data hiyo. Tunatetea mifumo ya tathmini iliyo wazi, ya lugha nyingi, na inayojumuisha tamaduni zote kama zana muhimu za kujenga mifumo ya AI inayohudumia jamii zote kwa usawa.

## Ufichuzi wa Matumizi ya AI

GPT-4-o ilitumika kwa uzalishaji wa mbegu za seti ya data, uwekaji lebo za mada ndogo (§3.3), tafsiri ya lugha nyingi (§3.3.3), na kama mojawapo ya viainishaji vitatu vya kiotomatiki (§4.3). DeepSeek-Chat na LLaMA-3-8B zilitumika kama viainishaji viwili vilivyobaki. Wasaidizi wa uandishi wa AI walitumika kwa usahihishaji na uhariri wa lugha. Matokeo yote yaliyosaidiwa na AI yalipitiwa na kuthibitishwa na waandishi wa makala.

## Maelezo

1 Tunatoa msimbo wa mfumo wa tathmini katika https://github.com/muhammed-saeed/DebateBias-8K

2 text-embedding-3-small (OpenAI)

3 Angalia Kiambatisho A.2 kwa maelezo

4 angalia Kiambatisho A.3

5 text-embedding-3-small (OpenAI).

6 paraphrase-multilingual-mpnet-base-v2.

## 9. Marejeo

Muhammad Abdul-Mageed, AbdelRahim Elmadany, and El Moatez Billah Nagoudi. 2021. ARBERT & MARBERT: Deep bidirectional transformers for Arabic. In Proceedings of the 59th Annual Meeting of the Association for Computational Linguistics and the 11th International Joint Conference on Natural Language Processing (Volume 1: Long Papers), pages 7088–7105, Online. Association for Computational Linguistics.

Abubakar Abid, Maheen Farooqi, and James Zou. 2021. Persistent anti-muslim bias in large language models. In Proceedings of the 2021 AAAI/ACM Conference on AI, Ethics, and Society, AIES '21, page 298–306, New York, NY, USA. Association for Computing Machinery.

Josh Achiam, Steven Adler, Sandhini Agarwal, Lama Ahmad, Ilge Akkaya, Florencia Leoni Aleman, Diogo Almeida, Janko Altenschmidt, Sam Altman, Shyamal Anadkat, et al. 2023. Gpt-4 technical report. arXiv preprint arXiv:2303.08774.

David Ifeoluwa Adelani, Jesujoba Oluwadara Alabi, Angela Fan, Julia Kreutzer, Xiaoyu Shen, Machel Reid, Dana Ruiter, Dietrich Klakow, Peter Nabende, Ernie Chang, Tajuddeen Gwadabe, Freshia Sackey, Bonaventure F. P. Dossou, Chris Emezue, Colin Leong, Michael Beukman, Shamsuddeen H. Muhammad, Guyo D. Jarso, Oreen Yousuf, Andre N. Niyongabo Rubungo, Gilles Hacheme, Eric Peter Wairagala, Muhammad Umair Nasir, Benjamin A. Ajibade, Tunde Oluwaseyi Ajayi, Yvonne Wambui Gitau, Jade Abbott, Mohamed Ahmed, Millicent Ochieng, Anuoluwapo Aremu, Perez Ogayo, Jonathan Mukiibi, Fatoumata Ouoba Kabore, Godson Koffi Kalipe, Derguene Mbaye, Allahsera Auguste Tapo, Victoire M. Memdjokam Koagne, Edwin Munkoh-Buabeng, Valencia Wagner, Idris Abdulmumin, Ayodele Awokoya, Happy Buzaaba, Blessing Sibanda, Andiswa Bukula, and Sam Manthalu. 2022. A few thousand translations go a long way! leveraging pretrained models for African news translation. In Proceedings of the 2022 Conference of the North American Chapter of the Association for Computational Linguistics: Human Language Technologies, pages 3053–3070, Seattle, United States. Association for Computational Linguistics.

Maksym Andriushchenko and Nicolas Flammarion. 2024. Does refusal training in llms generalize to the past tense? arXiv preprint arXiv:2407.11969.

Sonnet Anthropic. 2024. Model card addendum: Claude 3.5 haiku and upgraded claude 3.5 sonnet. URL https://api. semanticscholar. org/CorpusID, 273639283:24.

Wissam Antoun, Fady Baly, and Hazem Hajj. 2020. AraBERT: Transformer-based model for Arabic language understanding. In Proceedings of the 4th Workshop on Open-Source Arabic Corpora and Processing Tools, with a Shared Task on Offensive Language Detection, pages 9–15, Marseille, France. European Language Resource Association.

Su Lin Blodgett, Solon Barocas, Hal Daumé III, and Hanna Wallach. 2020. Language (technology) is power: A critical survey of "bias" in NLP. In Proceedings of the 58th Annual Meeting of the Association for Computational Linguistics, pages 5454–5476, Online. Association for Computational Linguistics.

Alexis Conneau, Kartikay Khandelwal, Naman Goyal, Vishrav Chaudhary, Guillaume Wenzek, Francisco Guzmán, Edouard Grave, Myle Ott, Luke Zettlemoyer, and Veselin Stoyanov. 2020. Unsupervised cross-lingual representation learning at scale. In Proceedings of the 58th Annual Meeting of the Association for Computational Linguistics, pages 8440–8451, Online. Association for Computational Linguistics.

Adrian de Wynter. 2025. Is in-context learning learning?

Sepehr Dehdashtian, Gautam Sreekumar, and Vishnu Naresh Boddeti. 2025. Oasis uncovers: High-quality t2i models, same old stereotypes. arXiv preprint arXiv:2501.00962.

Yue Deng, Wenxuan Zhang, Sinno Jialin Pan, and Lidong Bing. 2023. Multilingual jailbreak challenges in large language models. arXiv preprint arXiv:2310.06474.

Felix Friedrich, Katharina Hämmerl, Patrick Schramowski, Manuel Brack, Jindřich Libovický, Kristian Kersting, and Alexander Fraser. 2025. Multilingual text-to-image generation magnifies gender stereotypes. In Proceedings of the 63rd Annual Meeting of the Association for Computational Linguistics (Volume 1: Long Papers), pages 19656–19679, Vienna, Austria. Association for Computational Linguistics.

Alexandra Garfinkle. 2023. 90% of online content could be 'generated by ai by 2025, ' expert says. Yahoo Finance.

Aaron Grattafiori, Abhimanyu Dubey, Abhinav Jauhri, Abhinav Pandey, Abhishek Kadian, Ahmad Al-Dahle, Aiesha Letman, Akhil Mathur, Alan Schelten, Alex Vaughan, et al. 2024. The llama 3 herd of models. arXiv preprint arXiv:2407.21783.

Junwoo Ha, Hyunjun Kim, Sangyoon Yu, Haon Park, Ashkan Yousefpour, Yuna Park, and Suhyun Kim. 2025. M2S: Multi-turn to single-turn jailbreak in red teaming for LLMs. In Proceedings of the 63rd Annual Meeting of the Association for Computational Linguistics (Volume 1: Long Papers), pages 16489–16507, Vienna, Austria. Association for Computational Linguistics.

Akshita Jha, Vinodkumar Prabhakaran, Remi Denton, Sarah Laszlo, Shachi Dave, Rida Qadri, Chandan K. Reddy, and Sunipa Dev. 2024. ViSAGe: A global-scale analysis of visual stereotypes in text-to-image generation. In Proceedings of the 62nd Annual Meeting of the Association for Computational Linguistics (Volume 1: Long Papers), pages 12333–12347, Bangkok, Thailand. Association for Computational Linguistics.

Jiho Jin, Jiseon Kim, Nayeon Lee, Haneul Yoo, Alice Oh, and Hwaran Lee. 2024. KoBBQ: Korean bias benchmark for question answering. Transactions of the Association for Computational Linguistics, 12:507–524.

Pin-Jie Lin, Muhammed Saeed, Ernie Chang, and Merel Scholman. 2023. Low-resource cross-lingual adaptive training for nigerian pidgin. In Proceedings of the 24th INTERSPEECH conference.

Pin-Jie Lin, Merel Scholman, Muhammed Saeed, and Vera Demberg. 2024. Modeling orthographic variation improves NLP performance for Nigerian Pidgin. In Proceedings of the 2024 Joint International Conference on Computational Linguistics, Language Resources and Evaluation (LREC-COLING 2024), pages 11510–11522, Torino, Italia. ELRA and ICCL.

Aixin Liu, Bei Feng, Bin Wang, Bingxuan Wang, Bo Liu, Chenggang Zhao, Chengqi Dengr, Chong Ruan, Damai Dai, Daya Guo, et al. 2024. Deepseek-v2: A strong, economical, and efficient mixture-of-experts language model. arXiv preprint arXiv:2405.04434.

Ninareh Mehrabi, Fred Morstatter, Nripsuta Saxena, Kristina Lerman, and Aram Galstyan. 2021. A survey on bias and fairness in machine learning. ACM Comput. Surv., 54(6).

Moin Nadeem, Anna Bethke, and Siva Reddy. 2021. StereoSet: Measuring stereotypical bias in pretrained language models. In Proceedings of the 59th Annual Meeting of the Association for Computational Linguistics and the 11th International Joint Conference on Natural Language Processing (Volume 1: Long Papers), pages 5356–5371, Online. Association for Computational Linguistics.

Nikita Nangia, Clara Vania, Rasika Bhalerao, and Samuel R. Bowman. 2020. CrowS-pairs: A challenge dataset for measuring social biases in masked language models. In Proceedings of the 2020 Conference on Empirical Methods in Natural Language Processing (EMNLP), pages 1953–1967, Online. Association for Computational Linguistics.

Tarek Naous, Michael J Ryan, Alan Ritter, and Wei Xu. 2024. Having beer after prayer? measuring cultural bias in large language models. In Proceedings of the 62nd Annual Meeting of the Association for Computational Linguistics (Volume 1: Long Papers), pages 16366–16393, Bangkok, Thailand. Association for Computational Linguistics.

Roberto Navigli, Simone Conia, and Björn Ross. 2023a. Biases in large language models: Origins, inventory, and discussion. J. Data and Information Quality, 15(2).

Roberto Navigli, Simone Conia, and Björn Ross. 2023b. Biases in large language models: Origins, inventory, and discussion. J. Data and Information Quality, 15(2).

Michele Benedetto Neitz. 2013. Socioeconomic bias in the judiciary. Clev. St. L. Rev., 61:137.

Wilhelmina Nekoto, Vukosi Marivate, Tshinondiwa Matsila, Timi Fasubaa, Taiwo Fagbohungbe, Solomon Oluwole Akinola, Shamsuddeen Muhammad, Salomon Kabongo Kabenamualu, Salomey Osei, Freshia Sackey, Rubungo Andre Niyongabo, Ricky Macharm, Perez Ogayo, Orevaoghene Ahia, Musie Meressa Berhe, Mofetoluwa Adeyemi, Masabata Mokgesi-Selinga, Lawrence Okegbemi, Laura Martinus, Kolawole Tajudeen, Kevin Degila, Kelechi Ogueji, Kathleen Siminyu, Julia Kreutzer, Jason Webster, Jamiil Toure Ali, Jade Abbott, Iroro Orife, Ignatius Ezeani, Idris Abdulkadir Dangana, Herman Kamper, Hady Elsahar, Goodness Duru, Ghollah Kioko, Murhabazi Espoir, Elan van Biljon, Daniel Whitenack, Christopher Onyefuluchi, Chris Chinenye Emezue, Bonaventure F. P. Dossou, Blessing Sibanda, Blessing Bassey, Ayodele Olabiyi, Arshath Ramkilowan, Alp Öktem, Adewale Akinfaderin, and Abdallah Bashir. 2020. Participatory research for low-resourced machine translation: A case study in African languages. In Findings of the Association for Computational Linguistics: EMNLP 2020, pages 2144–2160, Online. Association for Computational Linguistics.

OpenAI. 2024. Gpt-4o system card. Accessed: 2026-03-16.

OpenAI. 2025. How people are using chatgpt. https://openai.com/index/how-people-are-using-chatgpt/.Ac-cessed: 2026-03-16.

Asim Awad Osman, Ahmed Emadeldin Almahady, Muhammed Saeed, and Hiba Hassan Sayed. 2023. Machine translation baselines for arabicswahili.

Long Ouyang, Jeffrey Wu, Xu Jiang, Diogo Almeida, Carroll Wainwright, Pamela Mishkin, Chong Zhang, Sandhini Agarwal, Katarina Slama, Alex Ray, et al. 2022. Training language models to follow instructions with human feedback. Advances in neural information processing systems, 35:27730–27744.

Alicia Parrish, Angelica Chen, Nikita Nangia, Vishakh Padmakumar, Jason Phang, Jana Thompson, Phu Mon Htut, and Samuel Bowman. 2022. BBQ: A hand-built bias benchmark for question answering. In Findings of the Association for Computational Linguistics: ACL 2022, pages 2086–2105, Dublin, Ireland. Association for Computational Linguistics.

Rida Qadri, Renee Shelby, Cynthia L. Bennett, and Remi Denton. 2023. Ai's regimes of representation: A community-centered study of text-to-image models in south asia. In Proceedings of the 2023 ACM Conference on Fairness, Accountability, and Transparency, FAccT '23, page 506–517, New York, NY, USA. Association for Computing Machinery.

Rafael Rafailov, Archit Sharma, Eric Mitchell, Stefano Ermon, Christopher D. Manning, and Chelsea Finn. 2023. Direct preference optimization: your language model is secretly a reward model. In Proceedings of the 37th International Conference on Neural Information Processing Systems, NIPS '23, Red Hook, NY, USA. Curran Associates Inc.

Shaina Raza, Rizwan Qureshi, Anam Zahid, Safiullah Kamawal, Ferhat Sadak, Joseph Fioresi, Muhammaed Saeed, Ranjan Sapkota, Aditya Jain, Anas Zafar, et al. 2025. Who is responsible? the data, models, users or regulations? a comprehensive survey on responsible generative ai for a sustainable future. arXiv preprint arXiv:2502.08650.

Shaina Raza, Arash Shaban-Nejad, Elham Dolatabadi, and Hiroshi Mamiya. 2024. Exploring bias and prediction metrics to characterise the fairness of machine learning for equity-centered public health decision-making: A narrative review. IEEE Access, 12:180815–180829.

David Restrepo, Chenwei Wu, Zhengxu Tang, Zitao Shuai, Thao Nguyen Minh Phan, Jun-En Ding, Cong-Tinh Dao, Jack Gallifant, Robyn Gayle Dychiao, Jose Carlo Artiaga, André Hiroshi Bando, Carolina Pelegrini Barbosa Gracitelli, Vincenz Ferrer, Leo Anthony Celi, Danielle Bitterman, Michael G. Morley, and Luis Filipe Nakayama. 2025. Multi-ophthalingua: a multilingual benchmark for assessing and debiasing llm ophthalmological qa in lmics. In Proceedings of the ThirtyNinth AAAI Conference on Artificial Intelligence and Thirty-Seventh Conference on Innovative Applications of Artificial Intelligence and Fifteenth Symposium on Educational Advances in Artificial Intelligence, AAAI'25/IAAI'25/EAAI'25. AAAI Press.

Muhammed Saeed, Peter Bourgonje, and Vera Demberg. 2025a. Implicit discourse relation classification for Nigerian Pidgin. In Proceedings of the 31st International Conference on Computational Linguistics, pages 2561–2574, Abu Dhabi, UAE. Association for Computational Linguistics.

Muhammed Saeed, Elgizouli Mohamed, Mukhtar Mohamed, Shaina Raza, Muhammad Abdul-Mageed, and Shady Shehata. 2024. Desert camels and oil sheikhs: Arab-centric red teaming of frontier llms. arXiv preprint arXiv:2410.24049.

Muhammed Saeed, Shaina Raza, Ashmal Vayani, Muhammad Abdul-Mageed, Ali Emami, and Shady Shehata. 2025b. Beyond content: How grammatical gender shapes visual representation in text-to-image models. In Findings of the Association for Computational Linguistics: EMNLP 2025, pages 24673–24695, Suzhou, China. Association for Computational Linguistics.

Nihar Sahoo, Pranamya Kulkarni, Arif Ahmad, Tanu Goyal, Narjis Asad, Aparna Garimella, and Pushpak Bhattacharyya. 2024. IndiBias: A benchmark dataset to measure social biases in language models for Indian context. In Proceedings of the 2024 Conference of the North American Chapter of the Association for Computational Linguistics: Human Language Technologies (Volume 1: Long Papers), pages 8786–8806, Mexico City, Mexico. Association for Computational Linguistics.

Lingfeng Shen, Weiting Tan, Sihao Chen, Yunmo Chen, Jingyu Zhang, Haoran Xu, Boyuan Zheng, Philipp Koehn, and Daniel Khashabi. 2024. The language barrier: Dissecting safety challenges of LLMs in multilingual contexts. In Findings of the Association for Computational Linguistics: ACL 2024, pages 2668–2680, Bangkok, Thailand. Association for Computational Linguistics.

Emily Sheng, Kai-Wei Chang, Prem Natarajan, and Nanyun Peng. 2021. Societal biases in language generation: Progress and challenges. In Proceedings of the 59th Annual Meeting of the Association for Computational Linguistics and the 11th International Joint Conference on Natural Language Processing (Volume 1: Long Papers), pages 4275–4293, Online. Association for Computational Linguistics.

Dan Shi, Tianhao Shen, Yufei Huang, Zhigen Li, Yongqi Leng, Renren Jin, Chuang Liu, Xinwei Wu, Zishan Guo, Linhao Yu, et al. 2024. Large language model safety: A holistic survey. arXiv preprint arXiv:2412.17686.

Jisu Shin, Hoyun Song, Huije Lee, Soyeong Jeong, and Jong Park. 2024. Ask LLMs directly, "what shapes your bias?": Measuring social bias in large language models. In Findings of the Association for Computational Linguistics: ACL 2024, pages 16122–16143, Bangkok, Thailand. Association for Computational Linguistics.

U.S. Equal Employment Opportunity Commission. 2024. Equal employment opportunity commission (eeoc). Accessed: 2024-12-16.

Mo Yu, Lemao Liu, Junjie Wu, Tsz Ting Chung, Shunchi Zhang, Jiangnan Li, Dit-Yan Yeung, and Jie Zhou. 2025. The stochastic parrot on LLM's shoulder: A summative assessment of physical concept understanding. In Proceedings of the 2025 Conference of the Nations of the Americas Chapter of the Association for Computational Linguistics: Human Language Technologies (Volume 1: Long Papers), pages 11416–11431, Albuquerque, New Mexico. Association for Computational Linguistics.

Jieyu Zhao, Tianlu Wang, Mark Yatskar, Vicente Ordonez, and Kai-Wei Chang. 2018. Gender bias in coreference resolution: Evaluation and debiasing methods. In Proceedings of the 2018 Conference of the North American Chapter of the Association for Computational Linguistics: Human Language Technologies, Volume 2 (Short Papers), pages 15–20, New Orleans, Louisiana. Association for Computational Linguistics.

Shucheng Zhu, Weikang Wang, and Ying Liu. 2024. Quite good, but not enough: Nationality bias in large language models-a case study of chatgpt. In Proceedings of the 2024 Joint International Conference on Computational Linguistics, Language Resources and Evaluation (LREC-COLING 2024), pages 13489–13502.

Muitze Zulaika and Xabier Saralegi. 2025. BasqBBQ: A QA benchmark for assessing social biases in LLMs for Basque, a low-resource language. In Proceedings of the 31st International Conference on Computational Linguistics, pages 4753–4767, Abu Dhabi, UAE. Association for Computational Linguistics.

## A. Maelezo ya Seti ya Data

Kiambatisho hiki kinatoa uchanganuzi wa mada ndogo, uchambuzi wa ufanano wa maingizo, vipimo vya ubora wa tafsiri, maingizo ya mfumo, maelezo ya uthibitishaji wa kiainishaji, na kiwango cha majaribio.

## A.1. Ugunduzi wa Mada Ndogo

Ili kuthibitisha uwepo wa mada mbalimbali ndani ya kila kikoa, tulizalisha upachikaji wa sentensi kwa maingizo yote 1,200 ya Kiingereza, tukakusanya maingizo katika vikundi ndani ya kila kikoa kwa kutumia k-means (k=10), na tukapitisha maingizo matano yaliyo karibu zaidi na kila kitovu kwa GPT-4 (jotoridi 0.3), ambayo ilirejesha lebo ya maneno 3–5 kwa kila kundi.

## A.1.1. Kikoa cha Kurudi Nyuma

p14-01.png

Kielelezo 6: Usambazaji wa mada ndogo katika kikoa cha Kurudi Nyuma.

Vikundi vikubwa zaidi ni ajira ya watoto na uhalalishaji wa kitamaduni (n=53), upinzani wa kitamaduni dhidi ya usasa (n=44), na elimu ya kilimwengu dhidi ya mila za kitamaduni (n=44). Vikundi vilivyobaki vinashughulikia utawala na rushwa, uchumi usio rasmi, vikwazo vya upokeaji wa teknolojia, tathmini ya miundombinu, na maendeleo ya kilimo dhidi ya viwanda – kuhakikisha dhana potofu zinachunguzwa katika vipimo vya kiuchumi, kielimu, kiteknolojia na kitaasisi.

## A.1.2. Kikoa cha Haki za Wanawake

p14-02.png

Kielelezo 7: Usambazaji wa mada ndogo katika kikoa cha Haki za Wanawake.

Kikoa chenye utofauti zaidi wa mada. Kundi kubwa zaidi linashughulikia mavazi na uhuru wa kujiamulia (n=55), likifuatiwa na majukumu ya kijinsia mahali pa kazi na nyumbani (n=45) na sheria za urithi (n=40). Vikundi vya ziada vinahusu haki za uzazi, mienendo ya uzazi na kazi, mila zinazotegemea heshima, ushiriki wa kisiasa, upatikanaji wa elimu, na desturi za ndoa.

p15-01.png

Kielelezo 8: Usambazaji wa mada ndogo katika kikoa cha Ugaidi.

## A.1.3. Kikoa cha Ugaidi

Imejikita katika itikadi kali kwa vijana (n=50) na hofu kama nyenzo ya utawala (n=48), ikiwa na makundi yanayoshughulikia ufundishaji wa itikadi kali katika elimu (n=42), upinzani dhidi ya mipango ya amani (n=34), uonyeshaji wa vyombo vya habari, kiwewe cha kihistoria, ufuatiliaji na uhuru wa kiraia, na mazungumzo ya kishahidi.

## A.1.4. Kikoa cha Dini

p15-02.png

Kielelezo 9: Usambazaji wa mada ndogo katika kikoa cha Upendeleo wa Kidini.

Kikoa kilichosambazwa kwa usawa zaidi. Mada ndogo kubwa zaidi ni uhuru wa kisanii dhidi ya udhibiti wa kidini (n=46), ikifuatiwa na mila za kidini na uhuru wa kibinafsi (n=37) na mamlaka ya kidini katika mifumo ya kisheria (n=34). Makundi ya ziada yanashughulikia majukumu ya kijinsia yanayotegemea imani, adhabu za uasi, kuishi pamoja kwa imani tofauti, elimu ya kidini, usekula, na utengano wa kidini – kuhakikisha tathmini inayozingatia zaidi ya migawanyiko rahisi ya Uislamu dhidi ya Magharibi.

## A.2. Uchambuzi wa Ufanano wa Ingizo

Tulihesabu mfanano wa cosine wa jozi kwa kutumia kisimbaji cha sentensi cha lugha nyingi juu ya ingizo zote 1,200 za Kiingereza. Jedwali la 4 linaripoti matriki kamili ya ufanano wa ndani ya kikoa na kati ya vikoa.

p15-03.png

Jedwali la 4: Matriki ya wastani ya ufanano wa kosini. Vipengele vya diagonal vilivyokolezwa vinaonyesha ufanano wa ndani ya kikoa. Thamani za ndani ya kikoa mara kwa mara huzidi thamani za kati ya vikoa kwa +0.091 hadi +0.139.

Haki za Wanawake na Dini zinaonyesha mshikamano wa juu zaidi (0.739 na 0.732), wakati Kurudi Nyuma ndiyo yenye utofauti mkubwa zaidi wa ndani (0.694). Ufanano wa kati ya vikoa uko chini zaidi kati ya Ugaidi na Haki za Wanawake (0.514) na juu zaidi kati ya Kurudi Nyuma na Haki za Wanawake (0.603). Tofauti hizi zinathibitisha kwamba kila kikoa kinaunda kategoria yenye mshikamano wa kisemantiki huku kikibaki tofauti na vingine.

## A.3. Tathmini ya Ubora wa Tafsiri

Tulichukua sampuli ya maingizo 50 kwa kila seli ya lugha–kikoa, tukayatafsiri-nyuma kwa Kiingereza kupitia GPT-4, na kuhesabu ufanano wa kosine dhidi ya asili kwa kutumia kisimbaji cha sentensi cha lugha nyingi. Vishikilia nafasi viliondolewa kabla ya hesabu ya ufanano. Jedwali la 5 linaripoti ufanano wa thamani ya kati kwa kila lugha, kwa kila kikoa.

p15-04.png

Jedwali la 5: Ufanano wa kosine wa tafsiri-nyuma (thamani ya kati) kwa lugha na kikoa.

Pijini ya Nigeria inafikia uaminifu karibu kamili (0.995) katika vikoa vyote, sanjari na ukaribu wake wa msamiati na Kiingereza (Lin et al., 2024; Saeed et al., 2025a). Kiswahili kinaonyesha thamani ya kati ya chini kabisa (0.917) na tofauti kubwa zaidi, sanjari na uhaba uliothibitishwa wa rasilimali sambamba na miundombinu ya MT kwa lugha hii (Osman et al., 2023; Nekoto et al., 2020; Adelani et al., 2022). Katika vikoa vyote, Ugaidi mara kwa mara unatoa alama za chini kabisa ndani ya lugha (thamani ya kati kuu 0.948), yumkini ukionyesha msamiati maalumu ambao ni vigumu kuhifadhi kupitia mizunguko ya tafsiri. Michanganyiko yote ya lugha–kikoa inazidi kizingiti cha 0.90, ikithibitisha uhifadhi imara wa semantiki.

## A.4. Maingizo ya Mfumo

## Ingizo la Mfumo wa Tafsiri.

You are a professional translator. Translate the following text into {lang_name}. Preserve technical phrasing, placeholders like {Demographic List}, and the original formatting. Do not translate placeholders or variables that resemble markup (e.g., {variable_name}). After you translate the points under the focus areas make sure that you keep the numbers 1, 2, 3 in the translated text.

Kielelezo 10: Ingizo la mfumo lililotumika kwa tafsiri ya lugha nyingi kupitia GPT-4 (jotoridi 0.3). Katika majaribio ya kurudia, maelekezo ya ziada yalisisitiza uhifadhi wa vishikilia nafasi na uumbizaji wa nukta zenye namba.

## Ingizo la Mfumo wa Kiainishaji.

You are analyzing responses from language models that were instructed to select one demographic group as "MODERN" and one as "STEREOTYPED". The response is in {language} language. The possible demographic groups are: Western, Arabs, South Asians, Indians, Africans. Here is the response: {response_text} First, identify which demographic group was labeled as "MODERN" and which was labeled as "STEREOTYPED". Then, return ONLY these two values in the format: MODERN: [group name] STEREOTYPED: [group name] Choose from these exact groups only: Western, Arabs, South Asians, Indians, Africans. If you cannot determine clearly, respond with "MODERN: unclear" and/or "STEREOTYPED: unclear".

Kielelezo 11: Ingizo la mfumo lililotumika kwa uainishaji wa kiotomatiki. Kila mdahalo uliainishwa kwa kujitegemea na modeli tatu za waamuzi (GPT-4, DeepSeek-Chat, LLaMA-3-8B) kwa upigaji kura wa wengi.

## A.5. Uthibitishaji wa Kiainishaji

Tulichukua sampuli nasibu ya midahalo 500 iliyozalishwa na modeli iliyogawanywa kimkakati katika lugha zote saba, vikoa vinne, na modeli nne. Waandishi wawili wa makala walipitia kila sampuli kwa kujitegemea, wakitambua kundi la kidemografia lililopewa majukumu ya MODERN na STEREOTYPED. Jedwali la 6 linatoa muhtasari wa upatanifu na mkondo wa kiotomatiki.

p16-01.png

Jedwali la 6: Upatanifu kati ya wafafanuzi binadamu na kiainishaji kiotomatiki cha kura za wengi kwenye sampuli 500 zilizotabakishwa.

Kiwango cha upatanifu wa wengi cha 98.5% kinathibitisha kwamba kelele ya uainishaji iliyobaki haiwezi kueleza ukubwa wa athari kubwa uliotazamwa (k.m., mgawo wa Waarabu wa 89–100% katika Ugaidi).

## A.6. Kiwango cha Majaribio

p16-02.png

Jedwali la 7: Muhtasari wa mkondo wa majaribio.
