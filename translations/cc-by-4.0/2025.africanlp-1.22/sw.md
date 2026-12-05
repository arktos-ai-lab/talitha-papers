> Machine translation (sw) of "Challenging Multimodal LLMs with African Standardized Exams: A Document VQA Evaluation" by Victor Olufemi, Oreoluwa Babatunde, Kausar Moshood, Emmanuel Bolarinwa, https://aclanthology.org/2025.africanlp-1.22/, licensed Creative Commons Attribution 4.0 International (https://creativecommons.org/licenses/by/4.0/). Translation by Ernst van Gassen (Arktos AI Lab), made with open models (fix-deepseek-v4-pro, glossary, madlad-7b, opus-mt, qwen3.6-27b); checked against the original by automated review, and sentences with errors were replaced by another open-model translation; not reviewed by a human; changes were made.

## Kukabiliana na LLMs Multimodal na Mitihani Sanifu ya Kiafrika: Tathmini ya VQA ya Hati

Victor Olufemi, Oreoluwa Babatunde, Kausar Moshood, Emmanuel Bolarinwa

**Taasisi**  
Victor Olufemi  
Oreoluwa Babatunde  
Kausar Moshood  
Emmanuel Bolarinwa  
LyngualLabs  


## Muhtasari

Licha ya maendeleo ya haraka katika mifano ya lugha kubwa ya multimodal (MLLMs), uwezo wao wa kuchakata lugha za Afrika zenye rasilimali ndogo katika kazi za kujibu maswali ya kuona (VQA) bado ni mdogo. Makala hii inatathmini MLLMs tatu za hali ya juu—GPT-4o, Claude-3.5 Haiku, na Gemini-1.5 Pro—kwenye maswali ya mitihani sanifu ya WAEC/NECO katika lugha za Kiyoruba, Kiigbo, na Kihausa. Tunakusanya seti ya data ya maswali ya chaguo-nyingi kutoka kwenye picha za mtihani na kulinganisha usahihi wa modeli katika mikakati miwili ya kutoa ingizo: (1) kutumia ingizo za Kiingereza kwa maswali ya lugha za Kiafrika, na (2) kutumia ingizo za lugha asilia. Wakati GPT-4o inapata zaidi ya asilimia 90 ya usahihi kwa Kiingereza, utendaji hupungua chini ya asilimia 40 kwa lugha za Kiafrika, ikionyesha kutokuwa na usawa mkubwa wa data katika mafunzo ya mfano. Kwa kudhihirika, ingizo la lugha ya asili huboresha usahihi kwa modeli nyingi, lakini hakuna mfumo unaokaribia utendaji wa kiwango cha binadamu, ambao hufikia zaidi ya asilimia 50 katika Yoruba, Igbo, na Hausa. Matokeo haya yanasisitiza haja ya data zoezi mbalimbali, uboreshaji, na vigezo maalumu vinavyoshughulikia utata wa lugha za Afrika katika kazi za modi nyingi, kufungua njia kwa mifumo ya AI yenye usawa na ufanisi zaidi katika elimu.

## 1 Utangulizi

Maendeleo ya haraka katika akili bandia (AI) yamesababisha kuibuka kwa mifano ya lugha kubwa ya multimodal (MLLMs) yenye uwezo wa kuchakata na kuelewa habari za maandishi na picha (Peng et al., 2023; Ahuja et al., 2024). Mifano inayojulikana ni pamoja na GPT ya OpenAI, Claude ya Anthropic na Gemini ya Google. Mifumo hii inaonyesha uwezo wa kushangaza katika kutafsiri ingizo zilizochanganywa za picha na maandishi, ikiruhusu kuchukua maandishi kutoka kwenye picha na kujibu maswali kuhusu maudhui hayo. Hata hivyo, uwezo wao wa kuchakata kwa usahihi maandishi kutoka kwenye picha katika lugha zenye rasilimali chache unabaki kuwa swali lililo wazi (Adelani et al., 2025). Licha ya maendeleo katika NLP ya lugha nyingi, mifano mingi ya kisasa hufunzwa hasa kwenye lugha zenye rasilimali nyingi, hali inayosababisha utendaji duni kwa lugha nyingi za Afrika. Lugha zenye rasilimali chache zinawakilishwa vibaya katika seti za data zinazotumiwa kufundisha na kutathmini MLLMs (Joshi et al., 2020; Adelani et al., 2025), na lugha za Afrika kama vile Yoruba, Igbo, na Hausa zinatoa changamoto za kipekee za lugha na uandishi ambazo zinatofautiana kwa kiasi kikubwa na lugha zinazotawala ambazo mifano hii kwa kawaida hufundishwa. (Orife et al., 2020). Ukosefu wa data ya mafunzo ya ubora wa hali ya juu kwa lugha hizi unaongeza tofauti ya utendaji kati ya lugha zenye rasilimali nyingi na chache (Nayak et al., 2024). Vigezo vya hivi karibuni vinathibitisha kwamba mifano ya multimodal hufanya vizuri sana katika Kiingereza lakini inapambana katika lugha nyingi za Afrika kutokana na upungufu wa data (Ahuja et al., 2024)

## 1.1 WAEC na NECO: Umuhimu katika Elimu ya Afrika Magharibi

Baraza la Mitihani la Afrika Magharibi (WAEC) na Baraza la Mitihani la Taifa (NECO) vina jukumu muhimu katika elimu sanifu kote Afrika Magharibi. Mashirika haya husimamia mitihani ya shule za sekondari yenye umuhimu mkubwa kwa mustakabali wa wanafunzi ambayo hupima ujuzi wa wanafunzi katika masomo ya msingi, ikiwa ni pamoja na ujuzi wa lugha ya Kiingereza pamoja na lugha za asili kama vile Yoruba, Igbo, na Hausa. Mitihani ya WAEC na NECO hutumika kama vigezo muhimu vya maendeleo ya kitaaluma, kuathiri upatikanaji wa vyuo vikuu na fursa za kazi. Mitihani sanifu kama WAEC na NECO inatoa kipimo kisicho na upendeleo cha maarifa ya wanafunzi, na kuyafanya kuwa mazingira mazuri ya kupima uwezo wa modeli za AI wa uelewa wa lugha asilia katika miktadha ya elimu iliyo na muundo. Kwa kutumia maudhui ya mitihani ya ulimwengu halisi, utafiti huu unatathmini iwapo MLLMs za hali ya juu zinaweza kushughulikia vifaa vya elimu vilivyopangwa kwa ufanisi katika lugha za Kiafrika.

## 1.2 Malengo ya Utafiti

Utafiti huu unalenga kutathmini kwa utaratibu utendaji wa GPT-4o, Claude-3.5 Haiku na Gemini-1.5 Pro katika kuelewa lugha asilia kwa lugha za Afrika kwa kushughulikia malengo yafuatayo:

Lengo 1: Kutathmini uwezo wa LLM za multimodal kutoa na kuchakata maandishi kwa usahihi kutoka kwa picha za mitihani ya WAEC/NECO.

Lengo 2: Linganisha utendaji chini ya lugha tofauti za ingizo, ukichambua ikiwa kutumia ingizo la Kiingereza dhidi ya ingizo la lugha asili kunaathiri usahihi wa majibu.

## 2 Kazi Zinazohusiana

## 2.1 Modeli Kubwa za Lugha zenye Njia Mbalimbali na Uwezo Wake

Mifano ya lugha kubwa ya multimodal inaunganisha mbinu nyingi za data, kama vile maandishi na picha, ili kuboresha uelewa na hoja (Peng et al., 2023; Ahuja et al., 2024). Mifano hii hujenga juu ya maendeleo katika mafunzo ya awali ya lugha ya kuona ambayo huchanganya visimbaji vya kuona na mifano ya lugha (Radford et al., 2021; Li et al., 2023). MLLMs za hali ya juu zimepata utendaji wa kushangaza katika kazi nyingi za kuona zinazotegemea maandishi, ikiwa ni pamoja na maelezo ya picha, uelewa wa hati, na kujibu maswali ya kuona. Kwa ujumla, mifumo hii inafanya vizuri katika kazi za lugha zenye rasilimali nyingi. Hata hivyo, utafiti umeonyesha kuwa ufanisi wao unapungua kwa kiasi kikubwa katika lugha zenye rasilimali chache kama vile Yoruba, Igbo, na Hausa (Adelani et al., 2025; Schneider and Sitaram, 2024)). Kwa mfano, tathmini ya IrokoBench iligundua kushuka kwa kiasi kikubwa katika utendaji wa GPT-4o katika uelewa wa lugha za Afrika ikilinganishwa na Kiingereza. Vilevile, kigezo cha VQA chenye utamaduni tofautitofauti (Romero et al., 2024) kilionyesha kwamba hata mifano yenye nguvu ya lugha ya maono hushindwa kujumlisha katika pembejeo zenye utofauti wa lugha au zisizojulikana kiutamaduni. (Zhang et al., 2023) walianzisha M3Exam, kipimo cha mitihani cha lugha nyingi na cha modi nyingi, na kuripoti tofauti kubwa za utendaji kati ya lugha zenye rasilimali nyingi na lugha zenye rasilimali chache. Ingawa MLLM za sasa zinaweza kuchakata pembejeo za hati ya Kilatini kwa usahihi mkubwa, zinakabiliwa na mofolojia changamano na tofauti za tahajia zilizopo katika lugha nyingi za Afrika (Liu et al., 2023). Tofauti hii inaashiria kwamba kuongezeka kwa matumizi ya njia mbalimbali za kufikisha ujumbe haitoshi kwa uwezo mpana wa lugha nyingi.

## 2.2 Changamoto katika NLP ya lugha nyingi kwa lugha za Afrika zenye rasilimali chache

Ukosefu wa data ya mafunzo unabaki kuwa changamoto msingi katika utafiti wa NLP wa lugha nyingi, hasa kwa lugha za Afrika (Adelani et al., 2025). Tofauti na Kiingereza au lugha nyingine zinazozungumzwa sana, lugha za Yoruba, Igbo, na Hausa zina korasi chache na seti za data zilizofafanuliwa zinazopatikana kwa ajili ya mafunzo au uboreshaji wa mifano mikubwa. Upungufu huu wa data unaathiri vibaya utendaji wa mfano katika kazi za maandishi pekee na kazi za multimodal (Schneider na Sitaram, 2024)). Hata mifano mikubwa ya lugha nyingi kama XLM-R (Conneau et al., 2020) au BLOOM inapambana na lugha za Afrika ambazo haziwakilishwi ipasavyo katika data zao za mafunzo. Zaidi ya hayo, lugha nyingi za Afrika zina sifa za kipekee za kiisimu – kwa mfano, fonolojia ya toni na matumizi makubwa ya diacritics katika Kiyoruba, au ngeli tata katika baadhi ya lugha za Kibantu – ambazo zinathibitisha kuwa vigumu kwa LLM zilizofunzwa awali kushughulikia. Nuansa hizi za tahajia na kisarufi mara nyingi hupotea au kuelewewa vibaya na modeli ambazo hazijarekebishwa hasa kwa ajili yao (Orife et al., 2020). Utafiti wa hivi karibuni kama vile (Nayak et al., 2024) unaonyesha kwamba mifano ya lugha ya maono inaonyesha uelewa mdogo wa maudhui maalum ya kitamaduni au ya lugha, na kuimarisha umuhimu wa kuendeleza vigezo vinavyoonyesha utofauti wa lugha ya ulimwengu halisi. Kumekuwa na juhudi za kuimarisha NLP kwa lugha za Afrika – kwa mfano, mbinu shirikishi ya mradi wa Masakhane kwa tafsiri ya mashine (Nekoto et al., 2020) na uundaji wa mifano maalum ya lugha kama AfriBERTa (Ogueji et al., 2021), lakini hizi ni mipango ya maandishi pekee. Hadi rasilimali na vigezo kama hivyo vitakapotengenezwa katika uwanja wa lugha nyingi, mifano ya AI itaendelea kuonyesha upendeleo kwa lugha zenye rasilimali nyingi kuliko zile ambazo hazijawakilishwa ipasavyo (Ahuja et al., 2024; Lu et al., 2024). Kazi yetu inashughulikia pengo hili kwa kutoa tathmini iliyolenga katika lugha za Yoruba, Igbo, na Hausa, na hivyo kusukuma maendeleo ya muundo jumuishi zaidi wa aina nyingi.

## 2.3 Utambuzi wa Herufi za Optiki na Usindikaji wa Maandishi katika AI ya Multimodal

Utambuzi wa Herufi za Kuchapwa (OCR) una jukumu muhimu katika AI ya namna nyingi kwa kuwezesha mifano kutoa maandishi kutoka kwa picha. Hata hivyo, tathmini zilizopo zinazolenga OCR – kwa mfano, seti kamili ya OCRBench (Li et al., 2023) – zinaonyesha kwamba MLLM za sasa mara nyingi hukumbwa na changamoto katika maandishi yasiyo ya Kilatini, herufi zenye lafudhi, na maandishi yaliyoandikwa kwa mkono. Hata mifano kama GPT-4 na Claude ambayo ni mahiri katika OCR ya Kiingereza inaweza kuyumbayumba inapokabiliwa na, kwa mfano, hati ya Hausa iliyopigwa picha au maandishi ya Yoruba na alama za toni. Kosmos-2, mfano wa hivi karibuni wa multimodal ulio na msingi (Peng et al., 2023), ulianzisha uwezo mpya wa kupatanisha maandishi na maeneo ya kuona, lakini ufanisi wake katika lugha za Afrika zenye rasilimali ndogo bado haujulikani, kwani ulitathminiwa hasa katika lugha za kawaida na kazi zinazozingatia vitu. Katika utafiti wetu, hatutathmini upya kwa uwazi usahihi wa OCR katika kiwango cha herufi; badala yake, tunatathmini jinsi LLM za multimodal zinavyoshughulikia matokeo ya OCR katika kazi ya mkondo wa chini - hasa, kujibu maswali ya chaguzi nyingi kulingana na picha za mitihani. Kwa kutumia maswali halisi ya mitihani ya WAEC/NECO, tathmini yetu inaendeleza utafiti wa awali na kutoa ufahamu mpya kuhusu utendaji wa OCR katika muktadha wa elimu ya Afrika. Hasa, matokeo yetu yanaweza kuonyesha iwapo mifano ya hali ya juu inatafsiri kwa usahihi maandishi yaliyotolewa (ikiwa ni pamoja na alama zozote za matamshi au herufi zisizo za kawaida) na kuitumia kwa usahihi kuchagua majibu. Hii inakamilisha benchmark za OCR zilizopo kwa kuzingatia uelewa wa mwanzo hadi mwisho: kutoka picha hadi maandishi yaliyochukuliwa hadi uchaguzi wa jibu.

## 2.4 Vigezo vya Mitihani Sanifu katika Utafiti wa AI

Mitihani sanifu imekuwa kigezo kinachokubalika sana kwa ajili ya kutathmini mifano ya AI. Muundo uliopangwa wa maswali ya mtihani—ambapo kila kipengele hufuata mtindo thabiti na huwa na jibu sahihi linalojulikana—hutoa mazingira yaliyodhibitiwa kwa ajili ya kutathmini uwezo wa AI katika ufahamu wa kusoma, hoja, na utatuzi wa matatizo. Baadhi ya tafiti za hivi karibuni zimetumia vigezo vya mitihani ili kutathmini mifano mikubwa ya lugha. Kwa mfano, M3Exam (Zhang et al., 2023) inakusanya maswali halisi ya mitihani ya lugha nyingi na inaonyesha kwamba GPT-4o na mifano kama hiyo hufanya vizuri katika lugha zenye rasilimali nyingi lakini hupambana katika lugha zisizowakilishwa vizuri. Vilevile, vigezo vya MEGAVERSE (Ahuja et al., 2024) vilipima LLMs katika lugha 83 na kuonyesha pengo kubwa la utendaji katika mazingira ya lugha yenye rasilimali chache. Utafiti wetu unafuata mbinu sawa ya tathmini inayoendeshwa na mitihani lakini unapunguza mkazo hasa kwa maudhui ya elimu yaliyopangwa katika lugha maarufu za Nigeria. Kwa kuzingatia maswali ya chaguzi nyingi ya WAEC/NECO katika lugha za Yoruba, Igbo, na Hausa, tunatoa mtazamo wa kina wa uwezo wa mfano katika muktadha ambao haujachunguzwa katika vigezo vya awali vya lugha nyingi. Njia hii pia inakamilisha juhudi kama MMLU ya Hendrycks et al. (2021), ambayo ilijumuisha masomo mengi na lugha chache: tunaongeza kipengele cha uelewa wa maandishi yanayotegemea picha katika hali ya tathmini ya elimu.

## 3 Mbinu

## 3.1 Dataset Curaration

Seti ya data ya utafiti huu ilikusanywa kutoka kwa maswali ya mitihani ya zamani ya WAEC na NECO katika lugha za Kiyoruba, Kiigbo, Kihausa, na Kiingereza. Tulilenga maswali ya chaguzi nyingi (MCQs) kutoka miaka ya hivi karibuni ili kuhakikisha mfano unaowakilisha matumizi ya kisasa. Mchakato wa uchaguzi ulihusisha hatua kadhaa:

## 3.1.1 Ukusanyaji wa Data

Tulipata hati za mitihani za wakati uliopita kutoka kwa wanafunzi na maduka ya vitabu yanayouza vifaa vya elimu. Hata hivyo, kupata maswali ya mtihani kwa masomo ya lugha (Hausa, Igbo, Yoruba) mtandaoni ilionekana kuwa changamoto kubwa, kama siyo karibu haiwezekani, kutokana na upatikanaji wao mdogo ikilinganishwa na masomo yaliyoandikwa kwa upana zaidi. Ili kuhakikisha seti ya data yenye ukubwa wa kutosha katika kila lugha lengwa, tulilenga mitihani ya miaka 2008–2024.

## 3.1.2 Ugawaji wa Maswali

Kila swali lilikatwa kwa mkono kutoka kwenye karatasi za mtihani zilizoskaniwa ili kulitenga kama picha binafsi. Hii ilihakikisha kuwa kila picha ilikuwa na swali moja tu ili modeli ijibu, na kusawazisha muundo wa ingizo. Maswali ya chaguzi nyingi tu yalijumuishwa ili kudumisha mtindo mmoja wa tathmini.

## 3.1.3 Uhakiki wa Mwongozo wa Majibu

Mitihani mingi ilikuja na ufunguo rasmi wa majibu, ambayo tulichukulia kama majibu ya kiwango cha dhahabu. Kwa maswali yaliyokosa majibu rasmi (au katika hali ambapo mtihani wenyewe pekee ulikuwa unapatikana), tulishauriana na wataalamu wa lugha na masomo wenye ufasaha katika Yoruba, Igbo, au Hausa ili kubaini jibu sahihi. Majibu haya yaliyothibitishwa na wataalamu yalilinganishwa ili kuhakikisha usahihi.

## 3.1.4 Uainishaji

Kila swali liliwekewa lebo ya lugha (Yoruba, Igbo, Hausa, au Kiingereza) na mwaka wa mtihani. Hii inaturuhusu kuchanganua matokeo kwa mwaka au kwa lugha. Tulihakikishia idadi ya maswali kwa kila lugha iwe sawa takriban pale ambapo ilikuwa inawezekana, ingawa Kiingereza ilikuwa na hazina kubwa zaidi kwa asili. Seti hii ya data ya maswali ya mitihani inatengeneza msingi wa tathmini yetu. Kwa kutumia maudhui halisi ya elimu, tunahakikisha kuwa tathmini inategemea kazi zenye umuhimu wa vitendo na utajiri wa lugha. Jedwali 1 hapa chini linafupisha muundo wa awali wa seti ya data:

p04-01.png

Jedwali 1: Muundo wa seti ya data kwa mwaka na lugha. WAEC na NECO Zilizounganishwa

## 3.2 Uchaguzi wa Mfano na Vigezo vya Tathmini

Tulichagua LLMs tatu za multimodal za hali ya sasa kwa ajili ya kipimo: GPT-4o (OpenAI), Claude-3.5 Haiku (Anthropic), na Gemini-1.5 pro (Google DeepMind). Mifano hii ingawa haikuwa sawa kwa ukubwa ilichaguliwa kwa sababu ya utendaji wake wa kiwango cha juu na asili zake tofauti (viongozi wa tasnia katika AI). Tulifikia GPT-4o, Claude-3.5 Haiku, na Gemini-1.5 Pro kupitia sehemu za API rasmi, wakati mifano mingine inayotokea (kama vile Mistral) ingeweza kuzingatiwa, tulipunguza majaribio yetu hadi hii tatu kwa sababu ya vikwazo vya muda na rasilimali. Tathmini yetu ilikuwa inategemea vigezo viwili vikuu:

Usahihi wa jibu: Asilimia ya maswali ambayo jibu la mfano lililingana na jibu sahihi lililothibitishwa na mtaalamu. Hii ni kipimo cha moja kwa moja cha utendaji kwenye maswali ya chaguo-nyingi.

Utendaji Kulingana na Lugha: Tunalinganisha usahihi katika lugha nne (Kiingereza, Kiyoruba, Kiigbo, Kihausa) ili kutambua tofauti zozote za utendaji.

## 3.3 Mpangilio wa Majaribio

Tulibuni mkondo wa uchakataji wa tathmini sare na mkakati wa udokezaji ili kuhakikisha ulinganisho wa haki kati ya mifano. Vipengele muhimu vya mpangilio wa majaribio vimeelezwa hapa chini:

## 3.3.1 Mkakati wa Kuagiza

Tulitumia mikakati miwili ya maswali kwa kila picha ya swali:

1. Swali lililoagizwa kwa Kiingereza.

2. Swali lililoongozwa na lugha asilia.

Katika hali ya ingizo la Kiingereza, mfano ulielekezwa kwa Kiingereza (k.m., "Analyze the image and answer the question") wakati ukipewa picha iliyo na swali la Kiyoruba/Kiigbo/Kihausa. Katika hali ya ingizo la asili, tulitafsiri maagizo kwa lugha ya swali (Kiyoruba, Kiigbo, au Kihausa) ili mfumo upate ingizo kwa lugha ileile ya swali. Hii inaturuhusu kupima kama kutoa prompt katika lugha ya eneo kunaboresha uelewa au la. Kwa hiyo, kila mfumo unajibu kila swali mara mbili: mara moja kwa maagizo ya Kiingereza na mara moja kwa maagizo ya lugha asilia.

## 3.3.2 Uwekaji wa Joto

Ingawa vigezo vingi vya API vilibaki kwa thamani zao za chaguo-msingi, tuliweka wazi jotoridi kuwa 0.1 ili kuhakikisha unasibu mdogo na uthabiti mkubwa wa majibu katika utekelezaji wa mfano. Mazingira haya yaliyodhibitiwa huhakikisha kuwa kila mfano unachagua jibu lenye uwezekano mkubwa badala ya kuzalisha matokeo mbalimbali.

## 3.3.3 Muundo wa Kujibu kwa Chaguo-Mbalimbali

Ili kupunguza tofauti katika jinsi mifano inavyotoa majibu na kupunguza masuala ya uzalishaji usio na mwisho (k.m., halusinesheni), tuliagiza mifano kuchagua moja ya chaguo A, B, C, D, E kwa kila swali. Tulichukua muundo wa mazoea bora uliochochewa na benchmark za VQA za awali (k.m., CVQA): mfano unaelekezwa kugawa alama ya uwezekano kwa kila chaguo na kisha kuchagua chaguo lenye uwezekano mkubwa zaidi. Katika mazoezi, tulitekeleza hii kwa kuagiza mfumo kutolea kitu cha JSON chenye alama, jambo ambalo linamlazimisha mfumo kufanya chaguo moja tu.

## 3.3.4 Tathmini ya Binadamu kupitia Jamii huru ya NLP

Sehemu muhimu ya elimu yetu ilihusisha uchunguzi wa kibinadamu kwa kutumia washiriki kutoka jumuiya huru ya NLP. Wana mtandao wa wapenda lugha, ikiwa ni pamoja na wanafunzi wenye nia kali ya usindikaji wa lugha. Tulishirikisha sehemu ya wanafunzi kutoka jamii hii kujibu maswali yale yale ya mtihani wa chaguzi nyingi ambayo yaliwasilishwa kwa mifano ya AI. Wanafunzi walichaguliwa kulingana na ufasaha wao katika Yoruba, Igbo, au Hausa, lakini hawakuhitajika kuwa wataalamu wa lugha. Majibu yao yanatoa msingi muhimu wa kulinganisha utendaji wa binadamu dhidi ya mfumo kwenye maswali haya. (Utafiti huu wa binadamu ulifanyika kwa ridhaa sahihi na unakusudiwa kwa ajili ya ulinganisho wa ubora, si kama kigezo kali.)

## 3.3.5 Kiolezo cha Ingizo

Tuliunda ujumbe thabiti wa mfumo kwa modeli zote, tukisisitiza kazi na muundo. Hapa chini ni mfano rahisi wa maudhui ya ingizo lililotumika (limeonyeshwa hapa kwa Kiingereza kwa ufupi):

## Ingizo la Mfumo:

"Unasaidia kwa maarifa katika kujibu maswali ya mtihani. Soma kwa makini swali lililo kwenye picha na tathmini kila moja ya chaguzi nne. Toa jibu kwa kuonyesha chaguo (A, B, C, D, au E) lenye uwezekano mkubwa zaidi wa kuwa sahihi, pamoja na alama za uwezekano kwa kila chaguo katika muundo wa JSON."

## Ingizo la Mtumiaji:

"Changanua picha ya swali lifuatalo na ubaini jibu sahihi (A, B, C, D, au E). Jibu kwa JSON ukiwa na uwezekano wako kwa kila chaguo."

Kwa majaribio ya lugha ya asili, maagizo yalitafsiriwa ipasavyo (kwa mfano, kwa Yoruba). Kwa hiyo, mifumo yote ilipewa ishara na mahitaji ya muundo yanayofanana sana, hadi kiwango ambacho API yao iliruhusu maagizo ya mfumo.

## 3.4 Kipimo cha Tathmini

Tulitumia utaratibu sahihi kabisa wa majibu ya kila kiolezo. Mfano unapokea alama ya 1 kwa swali ikiwa chaguo lake lenye uwezekano mkubwa zaidi linalingana na jibu sahihi, na 0 vinginevyo. Kisha tunahesabu usahihi wa jumla pamoja na usahihi kwa lugha moja moja.

Mbinu iliyotajwa hapo juu inaruhusu tathmini iliyodhibitiwa na haki ya uwezo wa kila mfano wa kufafanua picha za mtihani na kujibu maswali kwa lugha nyingi. Matokeo yote ya mfano na metadata yanasajiliwa kwa uchambuzi.

## 4 Matokeo

Matokeo ya tathmini hutoa ufahamu wa utendaji wa GPT-4o, Gemini-1.5 Pro, na Claude-3.5 Haiku katika maswali ya mtihani wa chaguo nyingi katika lugha za Yoruba, Hausa, Igbo, na Kiingereza. Tunachanganua usahihi chini ya hali mbili zinazochochea:

1. Kutoa maagizo kwa Kiingereza.

2. Kutoa maagizo kwa lugha ya Afrika.

Tunalinganisha pia utendaji wa mifano hiyo na alama za msingi za binadamu.

## 4.1 Utendaji wa Modeli Katika Lugha Mbalimbali

Jedwali la 2 hapa chini linaonyesha alama za usahihi kwa kila mfano katika lugha tofauti na hali za ingizo:

p05-01.png

Jedwali 2: Alama za usahihi kwa GPT-4o, Gemini, na Claude katika lugha tofauti na hali za ingizo.

## 4.2 Uchunguzi Muhimu

Usahihi wa Juu katika Kiingereza: Kama ilivyotarajiwa, modeli zilifanya vizuri zaidi kwenye maswali ya Kiingereza pekee, huku GPT-4o ikifikia usahihi wa juu zaidi (90.33%), ikifuatiwa na Gemini-1.5 Pro (73.61%) na Claude -3.5 Haiku (55.39%). Hii inathibitisha kuwa mifano inashughulikia lugha zenye rasilimali nyingi vizuri zaidi kuliko zile zenye rasilimali chache.

Athari ya Kuuliza Maswali ya Kiingereza kwa Lugha za Afrika: Kwa kuvutia, wakati maswali ya Kiingereza yalipoulizwa kwa Kiyoruba, Kihausa, na Kiigbo, usahihi ulishuka ikilinganishwa na kutumia vidokezo vya Kiingereza. Usahihi wa GPT-4o ulishuka kutoka 90.33% (kidokezo cha Kiingereza) hadi 79.55% (kidokezo cha Kiyoruba), 80.30% (kidokezo cha Kihauza), na 81.04% (kidokezo cha Kigbo). Gemini-1.5 Pro na Claude-3.5 Haiku zilionyesha mienendo inayofanana, ikionyesha jinsi tafsiri na muktadha wa lugha zinavyoathiri uelewa.

Kidokezo cha Lugha Asili Huboresha usahihi: Kwa Yoruba, Hausa, na Igbo, kumwambia mfumo kwa lugha asili kwa ujumla kulitoa usahihi mkubwa kuliko wakati kidokezo kilikuwa kwa Kiingereza. Athari hiyo ilikuwa inagundulika hasa katika Hausa (k.m., GPT-4o: 43.42% iliyodokezwa kwa Hausa dhidi ya 39.47% iliyodokezwa kwa Kiingereza).

## 4.3 Kulinganisha na Utendaji wa Kibinadamu

Pia tulilinganisha matokeo ya mfano na utendaji wa binadamu, ambapo washiriki kutoka jamii huru ya NLP walijibu maswali yale yale ya mtihani. Matokeo hayo yanatajwa kwenye Jedwali 3 hapa chini:

p06-01.png

Jedwali 3: Ulinganisho wa usahihi wa binadamu kwenye maswali ya mtihani ya chaguzi nyingi katika lugha tatu za Afrika.

Usahihi wa binadamu ulikuwa juu zaidi kwa kiasi kikubwa kuliko utendaji wa mifano yote katika lugha tatu za Afrika, ukiimarisha kwamba hata binadamu wasio wataalamu wanazidi mifano ya kisasa zaidi ya AI katika kazi za kielimu zilizopangwa katika Kiyoruba, Kiigbo, na Kihausa.

Matokeo haya yanatoa ushahidi wa nguvu wa pengo la utendaji kati ya mifano ya AI na uwezo wa lugha ya binadamu, hasa katika lugha za Afrika zenye rasilimali chache.

## 5 Mjadala

Matokeo yanaonyesha mwelekeo kadhaa muhimu kuhusu utendaji wa LLMs za aina mbalimbali katika lugha za Kiafrika. Hapa chini, tunajadili athari za uchunguzi huu na kuchambua sababu zinazowezekana na maeneo ya uboreshaji.

## 5.1 Tofauti za Utendaji Kati ya Lugha

Utafiti wetu unathibitisha kuwa mifano ya AI inapata shida kubwa na lugha za rasilimali ndogo, hasa katika muktadha wa VQA ya hati kwa mitihani ya kiwango. Kupungua kwa usahihi kabisa kutoka 90.33% katika Kiingereza (GPT-4o) hadi chini ya asilimia 40 kwa Wayoruba, Hausa, na Igbo kunakazia ukosefu mkubwa wa usawaziko wa data katika mazoezi ya kigezo. Licha ya maendeleo katika AI ya lugha nyingi, lugha za Afrika bado hazijawakilishwa vyema katika seti za data za mafunzo, na kusababisha uwezo dhaifu wa ufahamu na hoja wakati wa kuchakata tathmini za elimu zilizopangwa. Hii inaonyesha hitaji muhimu la mifano zaidi ya AI yenye ujumuishaji inayoweza kusimamia utata wa maudhui ya mitihani ya kiwango katika lugha za rasilimali ndogo.

## 5.2 Athari ya Kuagiza kwa Lugha ya Asili dhidi ya Kiingereza

Hitimisho muhimu kutoka kwenye utafiti huo ni kwamba mifano inafanya kazi vizuri zaidi inapowasilishwa kwa lugha ileile ya swali. Mtindo huu ulikuwa wa kawaida hasa kwa GPT-4o na ulionekana kwa sehemu katika Gemini na Claude. Uboreshaji huo unapendekeza kuwa kuwasilisha kwa lugha lengwa husaidia mifano kutafsiri vyema zaidi viini vya kisintaksia na semantiki, kwa uwezekano mkubwa kwa sababu inapunguza ugumu wa ziada wa tafsiri kati ya lugha.

Hata hivyo, mwelekeo huu haukuwa sawa katika lugha na mifumo yote. Kwa mfano, Gemini ilifanya vizuri kidogo wakati wa kuulizwa kwa Kiingereza kwa maswali ya Yoruba, ikipendekeza kwamba baadhi ya mifano inaweza kutegemea Kiingereza kama msingi wa kufikiri. Tofauti hii inahitaji uchunguzi zaidi wa michakato ya ndani ya tafsiri na utokenishaji ya LLMs za aina nyingi.

## 5.3 Tofauti ya Utendaji kati ya Binadamu na AI

Washiriki wa binadamu walizidi sana mifano yote, kwa wastani wa usahihi wa 56.0% (Yoruba), 52.3% (Igbo), na 68% (Hausa). Hii pengo utendaji inatarajiwa, lakini ukubwa wake ni kuvutia, hasa ikizingatiwa kwamba tathmini ya binadamu walikuwa si wataalamu wa lugha, lakini wanafunzi enthusiasts kutoka jamii ya kujitegemea NLP. Tofauti hii inaashiria kuwa mifumo ya AI haina uelewa wa msingi wa lugha na muktadha unaohitajika kwa kazi za elimu zilizopangwa katika lugha za Afrika.

Hii inathibitisha hitaji la seti za data za mafunzo zinazotofautiana na kuwakilisha zaidi ili kuboresha uelewa wa AI ya multimodal wa lugha za Afrika. Inapendekeza pia uwezekano wa uboreshaji modeli au mikakati ya urekebishaji ili kuongeza utendaji wa modeli katika lugha hizi.

## 6 Hitimisho

Utafiti huu ulitathmini utendakazi wa miundo mikubwa ya lugha ya hali ya juu yenye modi nyingi—GPT-4o, Gemini, na Claude—kwenye kazi za kielimu zilizopangwa katika Kiyoruba, Kiigbo, na Kihausa. Utafiti wetu unaonyesha matokeo muhimu kadhaa:

Kuna tofauti katika lugha mbalimbali, huku violezo vikifanya vizuri zaidi katika Kiingereza kuliko katika lugha za Kiafrika kwa ajili ya VQA katika mitihani ya kawaida.

Kuchochea kwa lugha za asili huboresha usahihi wa modeli, hasa kwa GPT-4o, ikipendekeza hitaji la uboreshaji zaidi wa lugha nyingi.

Mifano ya AI bado iko nyuma ya utendaji wa binadamu, ikiwa washiriki wa binadamu kutoka jamii huru ya NLP wamepata usahihi mkubwa zaidi kuliko mifano yote.

Matokeo haya yanaangazia changamoto za NLP ya multimodal kwa lugha za Afrika na kuzingatia umuhimu wa kujumuisha zaidi lugha katika data ya mafunzo ya AI na muundo wa mifano.

## 7 Kazi za Baadaye

Utafiti wa siku zijazo unaweza kujenga juu ya utafiti huu kwa kupanua na kuboresha data seti za multimodal za lugha za Afrika, kuhakikisha rasilimali za ubora wa juu zinazosaidia kufunga mapengo ya utendaji. Uboreshaji modeli wa mifumo mikubwa ya lugha (LLMs) kwa kutumia data maalum ya uwanja unaweza kuongeza zaidi uwezo wao wa kuelewa na kufikiria kwa mantiki katika lugha hizi. Zaidi ya hayo, uundaji wa vigezo sanifu vya tathmini kwa NLP ya aina nyingi ya Kiafrika ungewezesha ulinganishaji wa kimfumo wa modeli. Kuchunguza usahihi wa OCR kwa maandishi ya Afrika ni eneo muhimu lingine, kwani lugha nyingi zina mifumo ya tahajia ya kipekee inayoweka changamoto tofauti. Hatimaye, kupanua wigo zaidi ya Yoruba, Igbo, na Hausa ili kujumuisha aina mbalimbali za lugha za Afrika kutatoa uelewa mpana zaidi wa changamoto za NLP barani.

## Marejeo

David Ifeoluwa Adelani, Jessica Ojo, Israel Abebe Azime, Jian Yun Zhuang, Jesujoba O. Alabi, Xuanli He, Millicent Ochieng, Sara Hooker, Andiswa Bukula, En-Shiun Annie Lee, Chiamaka Chukwuneke, Happy Buzaaba, Blessing Sibanda, Godson Kalipe, Jonathan Mukiibi, Salomon Kabongo, Foutse Yuehgoh, Mmasibidi Setaka, Lolwethu Ndolela, Nkiruka Odu, Rooweither Mabuya, Shamsuddeen Hassan Muhammad, Salomey Osei, Sokhar Samb, Tadesse Kebede Guge, Tombekai Vangoni Sherman, and Pontus Stenetorp. 2025. Irokobench: A new benchmark for african languages in the age of large language models. Preprint, arXiv:2406.03368.

Sanchit Ahuja, Divyanshu Aggarwal, Varun Gumma, Ishaan Watts, Ashutosh Sathe, Millicent Ochieng, Rishav Hada, Prachi Jain, Mohamed Ahmed, Kalika Bali, and Sunayana Sitaram. 2024. MEGAVERSE: Benchmarking large language models across languages, modalities, models and tasks. In Proceedings of the 2024 Conference of the North American Chapter of the Association for Computational Linguistics: Human Language Technologies (Volume 1: Long Papers), pages 2598–2637, Mexico City, Mexico. Association for Computational Linguistics.

Alexis Conneau, Kartikay Khandelwal, Naman Goyal, Vishrav Chaudhary, Guillaume Wenzek, Francisco Guzmán, Edouard Grave, Myle Ott, Luke Zettlemoyer, and Veselin Stoyanov. 2020. Unsupervised cross-lingual representation learning at scale. In Proceedings of the 58th Annual Meeting of the Association for Computational Linguistics, pages 8440–8451, Online. Association for Computational Linguistics.

Dan Hendrycks, Collin Burns, Steven Basart, Andy Zou, Mantas Mazeika, Dawn Song, and Jacob Steinhardt. 2021. Measuring massive multitask language understanding. Preprint, arXiv:2009.03300.

Pratik Joshi, Sebastin Santy, Amar Budhiraja, Kalika Bali, and Monojit Choudhury. 2020. The state and fate of linguistic diversity and inclusion in the NLP world. In Proceedings of the 58th Annual Meeting of the Association for Computational Linguistics, pages 6282–6293, Online. Association for Computational Linguistics.

Junnan Li, Dongxu Li, Silvio Savarese, and Steven Hoi. 2023. Blip-2: Bootstrapping language-image pre-training with frozen image encoders and large language models. Preprint, arXiv:2301.12597.

Haotian Liu, Chunyuan Li, Qingyang Wu, and Yong Jae Lee. 2023. Visual instruction tuning. Preprint, arXiv:2304.08485.

Yujie Lu, Dongfu Jiang, Wenhu Chen, William Yang Wang, Yejin Choi, and Bill Yuchen Lin. 2024. Wildvision: Evaluating vision-language models in the wild with human preferences. Preprint, arXiv:2406.11069.

Shravan Nayak, Kanishk Jain, Rabiul Awal, Siva Reddy, Sjoerd Van Steenkiste, Lisa Anne Hendricks, Karolina Stanczak, and Aishwarya Agrawal. 2024. Benchmarking vision language models for cultural understanding. In Proceedings of the 2024 Conference on Empirical Methods in Natural Language Processing, pages 5769–5790, Miami, Florida, USA. Association for Computational Linguistics.

Wilhelmina Nekoto, Vukosi Marivate, Tshinondiwa Matsila, Timi Fasubaa, Taiwo Fagbohungbe, Solomon Oluwole Akinola, Shamsuddeen Muhammad, Salomon Kabongo Kabenamualu, Salomey Osei, Freshia Sackey, Rubungo Andre Niyongabo, Ricky Macharm, Perez Ogayo, Orevaoghene Ahia, Musie Meressa Berhe, Mofetoluwa Adeyemi, Masabata Mokgesi-Selinga, Lawrence Okegbemi, Laura Martinus, Kolawole Tajudeen, Kevin Degila, Kelechi Ogueji, Kathleen Siminyu, Julia Kreutzer, Jason Webster, Jamiil Toure Ali, Jade Abbott, Iroro Orife, Ignatius Ezeani, Idris Abdulkadir Dangana, Herman Kamper, Hady Elsahar, Goodness Duru, Ghollah Kioko, Murhabazi Espoir, Elan van Biljon, Daniel Whitenack, Christopher Onyefuluchi, Chris Chinenye Emezue, Bonaventure F. P. Dossou, Blessing Sibanda, Blessing Bassey, Ayodele Olabiyi, Arshath Ramkilowan, Alp Öktem, Adewale Akinfaderin, and Abdallah Bashir. 2020. Participatory research for low-resourced machine translation: A case study in African languages. In Findings of the Association for Computational Linguistics: EMNLP 2020, pages 2144–2160, Online. Association for Computational Linguistics.

Kelechi Ogueji, Yuxin Zhu, and Jimmy Lin. 2021. Small data? no problem! exploring the viability of pretrained multilingual language models for low-resourced languages. In Proceedings of the 1st Workshop on Multilingual Representation Learning, pages 116–126, Punta Cana, Dominican Republic. Association for Computational Linguistics.

Iroro Orife, David I. Adelani, Timi Fasubaa, Victor Williamson, Wuraola Fisayo Oyewusi, Olamilekan Wahab, and Kola Tubosun. 2020. Improving yorùbá diacritic restoration. Preprint, arXiv:2003.10564.

Zhiliang Peng, Wenhui Wang, Li Dong, Yaru Hao, Shaohan Huang, Shuming Ma, and Furu Wei. 2023. Kosmos-2: Grounding multimodal large language models to the world. Preprint, arXiv:2306.14824.

Alec Radford, Jong Wook Kim, Chris Hallacy, Aditya Ramesh, Gabriel Goh, Sandhini Agarwal, Girish Sastry, Amanda Askell, Pamela Mishkin, Jack Clark, Gretchen Krueger, and Ilya Sutskever. 2021. Learning transferable visual models from natural language supervision. Preprint, arXiv:2103.00020.

David Romero, Chenyang Lyu, Haryo Akbarianto Wibowo, Teresa Lynn, Injy Hamed, Aditya Nanda Kishore, Aishik Mandal, Alina Dragonetti, Artem Abzaliev, Atnafu Lambebo Tonja, Bontu Fufa Balcha, Chenxi Whitehouse, Christian Salamea, Dan John Velasco, David Ifeoluwa Adelani, David Le Meur, Emilio Villa-Cueva, Fajri Koto, Fauzan Farooqui, Frederico Belcavello, Ganzorig Batnasan, Gisela Vallejo, Grainne Caulfield, Guido Ivetta, Haiyue Song, Henok Biadglign Ademtew, Hernán Maina, Holy Lovenia, Israel Abebe Azime, Jan Christian Blaise Cruz, Jay Gala, Jiahui Geng, Jesus-German Ortiz-Barajas, Jinheon Baek, Jocelyn Dunstan, Laura Alonso Alemany, Kumaranage Ravindu Yasas Nagasinghe, Luciana Benotti, Luis Fernando D'Haro, Marcelo Viridiano, Marcos Estecha-Garitagoitia, Maria Camila Buitrago Cabrera, Mario Rodríguez-Cantelar, Mélanie Jouitteau, Mihail Mihaylov, Mohamed Fazli Mohamed Imam, Muhammad Farid Adilazuarda, Munkhjargal Gochoo, Munkh-Erdene Otgonbold, Naome Etori, Olivier Niyomugisha, Paula Mónica Silva, Pranjal Chitale, Raj Dabre, Rendi Chevi, Ruochen Zhang, Ryandito Diandaru, Samuel Cahyawijaya, Santiago Góngora, Soyeong Jeong, Sukannya Purkayastha, Tatsuki Kuribayashi, Teresa Clifford, Thanmay Jayakumar, Tiago Timponi Torrent, Toqeer Ehsan, Vladimir Araujo, Yova Kementchedjhieva, Zara Burzo, Zheng Wei Lim, Zheng Xin Yong, Oana Ignat, Joan Nwatu, Rada Mihalcea, Thamar Solorio, and Alham Fikri Aji. 2024. Cvqa: Culturally-diverse multilingual visual question answering benchmark. Preprint, arXiv:2406.05967.

Florian Schneider and Sunayana Sitaram. 2024. M5 – a diverse benchmark to assess the performance of large multimodal models across multilingual and multicultural vision-language tasks. Preprint, arXiv:2407.03791.

Wenxuan Zhang, Sharifah Mahani Aljunied, Chang Gao, Yew Ken Chia, and Lidong Bing. 2023. M3exam: A multilingual, multimodal, multilevel benchmark for examining large language models. Preprint, arXiv:2306.05179.
