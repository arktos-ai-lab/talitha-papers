> Machine translation (sw) of "Agentic Reward Modeling for Medical Reasoning" by Hang Zhang, Ruheng Wang, Yuelyu Ji, Min Gu Kwak, Xizhi Wu, Chenyu Li, Li Zhang, Wenqi Shi, Yifan Peng, Yanshan Wang, https://aclanthology.org/2026.findings-emnlp.766/, licensed Creative Commons Attribution 4.0 International (https://creativecommons.org/licenses/by/4.0/). Translation by Ernst van Gassen (Arktos AI Lab), made with open models (fix-deepseek-v4-pro, fix-qwen3.5-397b, glossary, madlad-7b, qwen3.6-27b, rescue-deepseek-v4-pro); checked against the original by automated review, and sentences with errors were replaced by another open-model translation; not reviewed by a human; changes were made.

## Uundaji wa Thawabu za Kiwakala kwa Hoja za Kitiba

Hang Zhang, Ruheng Wang, Yuelyu Ji, Min Gu Kwak, Xizhi Wu, Chenyu Li, Li Zhang, Wenqi Shi, Yifan Peng, Yanshan Wang

**Taasisi**  
Hang Zhang1, Ruheng Wang2, Yuelyu Ji1, Mingu Kwak1, Xizhi Wu1,  
Chenyu Li1, Li Zhang1, Wenqi Shi3, Yifan Peng4, Yanshan Wang1  
1University of Pittsburgh 2UT Southwestern Medical Center  
3Washington University in Saint Louis 4Weill Cornell Medicine  
Corresponding authors: , 

## Muhtasari

Modeli kubwa za lugha zimepata utendaji imara kwenye vigezo vya hoja za kitiba, lakini utumiaji wake katika mazingira ya kliniki unadai uthibitishaji mkali ili kuhakikisha usahihi wa ukweli. Ingawa modeli za thawabu hutoa mbinu inayoweza kupanuka kwa uthibitishaji wa ufuatiliaji wa hoja, mbinu zilizopo zinakabiliwa na vikwazo viwili: zinazalisha tu thamani za thawabu za kiskala bila uhalalishaji wazi, na zinategemea urejeshaji wa kupita mara moja ambao unazuia ufikiaji wa maarifa unaobadilika wakati uthibitishaji unavyoendelea. Tunatanguliza Med-TIV, mfumo wa kiwakala ambao unashughulikia vikwazo hivi kwa kufunza modeli za thawabu za kitiba kuuliza kwa kurudia ushahidi wa nje wa kitiba wakati wa tathmini. Mbinu yetu inachanganya uthibitishaji ulioimarishwa kwa zana na dhana ya kuimarisha mafunzo ya kurudia ambayo inahitaji tu usimamizi wa kiwango cha ufuatiliaji, pamoja na utaratibu wa mtaala unaobadilika ambao unarekebisha kwa nguvu usambazaji wa data za mafunzo. Katika vigezo vinne vya hoja za kitiba, Med-TIV inapata mafanikio makubwa juu ya mbinu zilizopo, ikiboresha usahihi wa MedQA kwa 23.5% na MedXpertQA kwa 32.0% ikilinganishwa na jenereta ya msingi. Muhimu zaidi, Med-TIV inaonyesha upunguzaji wa mara 8 wa bajeti ya sampuli ikilinganishwa na misingi ya awali ya modeli za tuzo. Matokeo haya yanathibitisha kwamba uundaji wa thawabu za kiwakala za kitiba unatoa njia yenye kanuni kuelekea mifumo ya hoja za kitiba inayotegemeka zaidi.

## 1 Utangulizi

Modeli Kubwa za Lugha (LLMs) zimeonyesha uwezo wa ajabu katika hoja za kimatibabu, zikifikia utendaji wa ushindani kwenye vigezo vya maarifa ya kimatibabu (Ji et al., 2025; Xiao et al., 2026; Song et al., 2026). Zaidi ya kujibu maswali tuli, kazi za hivi karibuni zimezidi kuchunguza mawakala wa kimatibabu yanayotegemea LLM ambayo huingiliana na mazingira ya kliniki kupitia matumizi ya zana, mazungumzo ya zamu nyingi, na ufanyaji maamuzi wa mfuatano (Schmidgall et al., 2024). Kadiri mifumo hii inavyoendelea kuelekea utekelezaji wa kliniki wa kujitegemea, kuhakikisha kuwa kila hatua ya kati ya hoja ni sahihi kiukweli na kimantiki inakuwa kizuizi muhimu (Zhang et al., 2026; Wang et al., 2025, 2026b). Waamuzi wanaotegemea thawabu wanatoa mbinu inayoweza kupanuka kwa changamoto hii, wakisaidia uimarishaji mafunzo wa kiwakala na upanuzi wa wakati wa makisio kupitia utafutaji (Snell et al., 2024). Waamuzi hawa wanatofautiana kutoka kwa Modeli za Thawabu za Matokeo (ORMs) zinazotoa usimamizi wa kiwango cha ufuatiliaji hadi Modeli za Thawabu za Mchakato (PRMs) zinazotoa maoni ya hatua kwa hatua, na hivi karibuni zaidi kwa waamuzi wa kizalishaji wanaotoa uhakiki wa lugha asilia (Liu et al., 2025c; Xiong et al., 2025).

p01-01.png

Kielelezo 1: Ulinganisho wa dhana za uthibitishaji wa hoja za kimatibabu. Waamuzi wanaotegemea maandishi hutegemea maarifa ya kiparameta na wanaweza kuthibitisha hoja potofu, wakati waamuzi waliounganishwa na zana hurejesha ushahidi kwa kubadilika ili kuweka msingi wa maamuzi yao.

Licha ya ufanisi wao, waamuzi wanaotegemea thawabu wanaonyesha vikwazo vya kimsingi vinapotumika kwa kazi za hoja za kliniki (Yun et al., 2025). Wasiwasi wa msingi ni kuenea kwa halusinesheni katika ufuatiliaji wa uhakiki, ambapo modeli za waamuzi huzalisha tathmini zinazoaminika lakini zisizo sahihi kwa ukweli (Kielelezo 1). Suala hili linaonekana hasa katika kikoa cha matibabu, ambapo uthibitishaji wa kuaminika unadai msingi katika ushahidi wa kiafya wenye mamlaka na maarifa yaliyothibitishwa ya kitabibu. Hukumu zisizothibitishwa zinaweza kusababisha uenezaji wa mapendekezo yasiyo sahihi ya uchunguzi au matibabu. Vithibitishaji vya hoja za kitabibu vilivyopo kwa kawaida hutoa tu ishara za thawabu za kiskala, vikitoa uhalalishaji mdogo au kutokutoa kabisa kwa hukumu zao na hivyo kupunguza ufasirikaji (Jiang et al., 2025b). Zaidi ya hayo, mbinu hizi mara nyingi hutegemea mkondo tuli wa Uzalishaji Jalizi kwa Upekuzi (RAG), ambapo seti isiyobadilika ya nyaraka zilizopekuliwa huwekwa mbele kwenye muktadha na kubaki bila kubadilika wakati wote wa tathmini (Yun et al., 2025). Muundo tuli kama huo huzuia ukusanyaji wa ushahidi unaobadilika, wa zamu nyingi na kulazimisha kithibitishaji kwenye bajeti isiyobadilika ya upekuzi, hivyo kupunguza uwezo wa kupanuka (Wang et al., 2026a).

Ili kushughulikia masuala haya, tunapendekeza Med-TIV (Kithibitishaji cha Hoja Kilichounganishwa na Zana za Kitabibu), mfumo wa kuimarisha mafunzo wa kiwakala unaofunza vithibitishaji vinavyotegemea LLM kupata kikamilifu ushahidi wa nje wa kitabibu wakati wa kuhukumu ufuatiliaji wa hoja. Med-TIV inachanganya vipengele vitatu muhimu: dhana ya uthibitishaji iliyoimarishwa kwa zana kwa ajili ya upekuzi wa ushahidi unaobadilika, wa zamu nyingi; utaratibu wa mafunzo wa RL unaorudiwa unaoboresha uwezo wa uthibitishaji kwa kutumia usimamizi wa kiwango cha ufuatiliaji tu; na mkakati wa mtaala unaobadilika unaolinganisha ugumu wa mafunzo na umahiri unaoendelea wa kithibitishaji. Tofauti na mifereji tuli ya RAG inayoweka masharti kwenye modeli kwa seti isiyobadilika ya nyaraka zilizopekuliwa, Med-TIV inaruhusu ukusanyaji wa ushahidi kuendelea kwa namna inayobadilika wakati wa uthibitishaji, ikiweka msingi wa hukumu katika maarifa ya nje ya kitabibu na kuboresha uaminifu wa kifakti na ufasirikaji (Ji et al., 2026; Xia et al., 2025). Kwa mapana zaidi, Med-TIV hutoa modeli ya thawabu iliyojikita kwenye zana kwa ajili ya mawakala wa hoja za kimatibabu. Kadri mifumo ya AI ya kimatibabu inavyohama kutoka kujibu maswali tuli kuelekea mitiririko ya kazi inayojiendesha ya kiwakala, ishara za thawabu zinazotegemeka na kufasirika kama hizi huwa sehemu muhimu ya mazingira ya mafunzo (Jiang et al., 2026b). Kwa maana hii, Med-TIV inatoa mfano wa awali wa dhana ya wakala-kwa-wakala, ambapo kithibitishaji chenye uwezo wa kiwakala hutumika kama msingi wa thawabu kwa ajili ya kufunza na kuongoza mawakala wa kimatibabu wa kazi zinazofuata.

Ili kuthibitisha ufanisi wa Med-TIV, tunafanya majaribio ya kina kwenye vigezo vya kawaida vya hoja za kimatibabu. Matokeo yetu yanaonyesha kuwa Med-TIV hufunza vithibitishaji imara vya kimatibabu: wakati wa kuongoza utafutaji wa wakati wa makisio kwa modeli ya jenereta ya 7B, kithibitishaji chetu kilichofunzwa kinafikia maboresho linganifu ya 23.5% kwenye MedQA na 32.0% kwenye MedXpertQA ikilinganishwa na modeli ya jenereta pekee. Aidha, Med-TIV mara kwa mara inazishinda mistari ya msingi ya modeli za thawabu za kimatibabu zilizopo na inapita utendaji wa modeli ambazo ni kubwa hadi mara 4× kwa kiwango. Kwa kukumbukwa, Med-TIV pia inaonyesha faida ya 8× katika ufanisi wa sampuli ikilinganishwa na mbinu za awali zenye msingi wa thawabu, ikifikia usahihi sawa kwa kutumia ufuatiliaji mchache sana wa hoja uliochukuliwa sampuli wakati wa utafutaji wa wakati wa jaribio.

Michango yetu mikuu ni kama ifuatavyo:

Tunapendekeza Med-TIV, mfumo unaobadilisha modeli za thawabu za kimatibabu kutoka kwa wakadiriaji tu hadi kuwa wathibitishaji wanaotafuta ushahidi ambao hurejesha maarifa ya kimatibabu kikamilifu, hukosoa ufuatiliaji wa hoja za wagombea, na kutoa hukumu za usahihi zenye msingi wa ushahidi.

Tunaanzisha dhana ya RL inayorudiwa yenye urekebishaji wa ugumu unaotegemea mtaala ambao unaboresha hatua kwa hatua uwezo wa uthibitishaji kupitia kujianzisha, ikihitaji tu usimamizi wa kiwango cha ufuatiliaji badala ya ufafanuzi mnene wa kitaalam wa hatua kwa hatua.

Tunabainisha kimajaribio jinsi wathibitishaji wa kimatibabu wa kiwakala wanavyoboresha hoja wakati wa makisio, tukionyesha kwamba Med-TIV huhamia katika modeli za jenereta, hunufaisha mara kwa mara uthabiti wa kibinafsi unaoongozwa na mthibitishaji, na kubadilisha usawa wa ufanisi wa sampuli kwa kulinganisha utendaji wa awali wa modeli ya thawabu kwa kutumia ufuatiliaji mdogo sana wa sampuli.

## 2 Maelezo ya awali

## 2.1 Mpangilio wa Tatizo

Tunafafanua uthibitishaji wa hoja za kimatibabu kama kazi ya kutathmini usahihi wa ufuatiliaji wa hoja wa hatua nyingi unaozalishwa kujibu swali la kimatibabu. Kirasmi, kwa kupewa swali la kimatibabu q ∈ Q na ufuatiliaji wa hoja wa hatua nyingi τ = (s<sub>1</sub>, s<sub>2</sub>, . . . , s<sub>m</sub>) kutoka kwa modeli ya jenereta, ambapo s<sub>i</sub> inaashiria hatua ya i-th ya hoja, modeli ya mthibitishaji huamua ikiwa τ ina makosa yoyote. Tunapanga tatizo hili kama uainishaji jozi, ambapo mthibitishaji Vθ(q, τ) hutoa hukumu ℓ ∈ {0, 1}, ambapo ℓ = 1 inaonyesha athari ya hoja isiyo na makosa, na ℓ = 0 inaonyesha uwepo wa kosa moja au zaidi. Tofauti na modeli za thawabu za kiskala zinazotoa alama endelevu, tunachukua dhana ya mwamuzi wa kizalishaji ambapo mthibitishaji hutoa hukumu ya kipekee inayoambatana na ufuatiliaji wa kina wa ukosoaji ambao hutoa uhalalishaji uliopangwa wa uamuzi huo.

## 2.2 Kithibitishaji cha Hoja Kilichoimarishwa kwa Zana

Kwa kufuata kazi za awali (Jin et al., 2025), tunapanua kithibitishaji kwa kukipa ufikiaji wa injini ya utafutaji ya nje E inayopata nyaraka za juu-k kutoka korasi ya kimatibabu iliyoratibiwa (Tazama §A.2 kwa maelezo). Nyaraka zilizopatikana zinaambatishwa neno kwa neno kwenye muktadha wa kithibitishaji. Kwa kuzingatia tukio la uthibitishaji (q, τ), kithibitishaji huunda mwelekeo wa uthibitishaji wa kurudia. Katika hatua k, mwelekeo unawakilishwa kama:

p03-01.png

ambapo r<sub>i</sub> inaashiria hatua ya hoja ya lugha asilia inayochanganua maudhui ya kimatibabu, a<sub>i</sub> ni ulizo la utafutaji lililoundwa ili kupata maarifa husika ya kimatibabu, na o<sub>i</sub> = E(a<sub>i</sub>) inawakilisha nyaraka zilizopatikana. Mchakato wa uthibitishaji wa kurudia unafafanuliwa kama:

p03-02.png

ambapo ⊕ inaashiria muunganisho wa mfuatano. Mchakato huu unaendelea hadi kithibitishaji kitoe uamuzi wa mwisho ℓ ∼ Vθ(q, τ, t<sub>T</sub> ) katika hatua ya mwisho T. Kwa kuruhusu utekelezaji wa zana nyingi, kithibitishaji hurejesha maarifa ya kimatibabu kwa kubadilika inavyohitajika ili kuthibitisha madai mahususi katika ufuatiliaji wa hoja. Jedwali la 4 katika §A.4 linaonyesha maagizo ya wazi yaliyotumika katika majaribio yetu.

## 2.3 Utafutaji wa Wakati wa Jaribio

Mikakati ya utafutaji wa wakati wa jaribio huboresha utendaji wa hoja kwa kutumia modeli za thawabu kutathmini na kuchagua kati ya suluhisho nyingi za wagombea (Shi et al., 2024). Kwa kupewa modeli jenereta iliyogandishwa π<sub>gen</sub> na swali q, kwanza tunachukua sampuli N za ufuatiliaji wa hoja huru:

p03-03.png

Kithibitishaji kilichofunzwa Vθ kisha hupatia alama kila ufuatiliaji wa mgombea, na matokeo ya mwisho huchaguliwa kulingana na alama hizi. Mikakati ya kawaida ya uteuzi ni pamoja na sampuli ya Best-of-N, ambayo huchagua ufuatiliaji wenye alama ya juu zaidi:

p03-04.png

na upigaji kura wa wengi unaotegemea uthibitishaji, ambapo ufuatiliaji wa wagombea huchujwa kwanza na kithibitishaji na jibu la mwisho huamuliwa kwa makubaliano kati ya ufuatiliaji uliothibitishwa. Med-TIV hufunza kithibitishaji kinachochomekwa kama hicho ambacho hutoa tathmini zenye msingi wa zana zinazoweza kutumika kuboresha uamuzi kwa modeli yoyote jenereta iliyogandishwa wakati wa makisio.

## 3 Kithibitishaji cha Hoja za Kitiba Kilichounganishwa na Zana

Med-TIV ni mfumo wa uthibitishaji wa kiwakala ambao hufunza modeli kutumia hifadhidata za maarifa za nje ili kuthibitisha kama ufuatiliaji fulani wa hoja za kitiba una makosa. Tunachukua mkabala wa mafunzo wa kurudia unaotegemea ujifunzaji wa mtaala unaobadilika, ambao hauhitaji usimamizi wa kitaalamu wa hatua kwa hatua wenye kina na hufunza kwa njia ya raundi nyingi za kuimarisha mafunzo pekee (Kielelezo 2). Ifuatayo, tunaelezea utaratibu wa mafunzo wa Med-TIV kwa kina.

## 3.1 RL Iliyounganishwa na Zana yenye Thawabu Zinazoweza Kuthibitishwa

Uundaji wa Data. Data zote za mafunzo katika marudio hutolewa kutoka kwa seti ya data ya programu huria ya Med-PRM. Kila kisa cha awali kinajumuisha seti (q, τ, ℓ<sub>step</sub>, ℓtrace), ambapo q ni swali la kimatibabu, τ ni mfuatano wa hoja wa hatua nyingi, ℓ<sub>step</sub> inaashiria lebo za kiwango cha hatua, na ℓ<sub>trace</sub> ni lebo ya usahihi wa kiwango cha mfuatano.

Katika kila marudio ya mafunzo, tunatumia tu utatu (q, τ, ℓ<sub>trace</sub>) wenye lebo za kiwango cha mfuatano zilizofafanuliwa na binadamu. Lebo za kiwango cha hatua ℓ<sub>step</sub> zimeondolewa kimakusudi, kwani Med-TIV imeundwa kuboresha utendaji wa uthibitishaji bila kutegemea usimamizi wa kina. Kwa kila marudio ya mafunzo, tunaweka bajeti ya data zoezi kuwa visa 20K na tunatekeleza usambazaji wa lebo uliosawazishwa kati ya mifuatano ya hoja sahihi (ℓ<sub>trace</sub> = 1) na isiyo sahihi (ℓ<sub>trace</sub> = 0).

Algoriti. Tunatumia Dr. GRPO (Liu et al., 2025b) kama algoriti ya RL kwa ajili ya kufunza kithibitishaji. Kwa kuzingatia kisa cha uthibitishaji (q<sub>i</sub>, τ<sub>i</sub>), tunachukua sampuli ya kundi la mielekeo ya uthibitishaji G {o<sub>i</sub>}<sup>G</sup><sub>i=1</sub> kutoka kwa sera ya sasa πθ. Kila mwelekeo o<sub>i</sub> = (o<sub>i</sub><sup>1</sup>, . . . , o<sub>i</sub><sup>|o<sub>i</sub>|</sup>) unajumuisha vipashio msingi vya hoja, maulizo ya utafutaji, nyaraka zilizorejeshwa, na uamuzi wa mwisho. Lengo ni:

p03-05.png

p04-01.png

Kielelezo 2: Muhtasari wa Med-TIV. Kushoto: Uthibitishaji uliojumuishwa na zana unachanganua kwa kurudia ufuatiliaji wa hoja, hutengeneza maulizo ya utafutaji, na kurejesha ushahidi wa kimatibabu kabla ya kutoa maamuzi ya usahihi. Katikati: Uundaji wa mtaala huchuja matukio rahisi na yasiyowezekana, ukihifadhi visa vya mipakani kwa mafunzo ya RL. Kulia: Wakati wa makisio, kithibitishaji hutathmini ufuatiliaji wa hoja za kimatibabu zinazozalishwa na modeli iliyogandishwa na majibu ya mwisho huchaguliwa kupitia uthabiti wa kibinafsi uliopimwa.

ambapo r<sup>t</sup><sub>i</sub> = π<sub>θ</sub>(o<sup>t</sup><sub>i</sub>|q,o<sup><t</sup><sub>i</sub>) / π<sub>θold</sub>(o<sup>t</sup><sub>i</sub>|q,o<sup><t</sup><sub>i</sub>), q = (q, τ) inaashiria ingizo lenye swali na athari ya hoja, o<sup><t</sup><sub>i</sub> inawakilisha vipashio msingi vilivyozalishwa hapo awali, na ϵ<sub>l</sub> na ϵ<sub>h</sub> ni vigezo vya kukata. Kipengele cha faida Â<sup>t</sup><sub>i</sub> kinafasiliwa kama:

p04-02.png

Usanifu wa Thawabu. Ili kuwezesha RL ya zamu nyingi yenye utekelezaji wa zana, tunabuni thawabu iliyo na muundo R = R<sub>c</sub> × Rf inayochanganya thawabu ya usahihi R<sub>c</sub>, inayopima ulinganifu kati ya uamuzi wa kithibitishaji na lebo ya ukweli-msingi, na thawabu ya muundo R<sub>f</sub>, inayotekeleza uzingatiaji wa muundo wa matokeo. Ufafanuzi wa kina wa thawabu umetolewa katika §A.5.

## 3.2 Mikakati ya Mafunzo

Uundaji wa Mtaala Unaobadilika. Changamoto kuu katika RL kwa uthibitishaji ni kuhakikisha kuwa data ya mafunzo inabaki imesawazishwa ipasavyo na uwezo unaobadilika wa modeli. Matukio ambayo ni rahisi kupita kiasi au magumu yasiyowezekana hutoa ishara ndogo ya kujifunza, kwani gradienti za sera zinazotokana zinakaribia sifuri. Ili kushughulikia suala hili, tunatumia utaratibu wa uundaji wa mtaala unaozingatia modeli ambao hubadilisha usambazaji wa kazi kwa kubadilika katika kila marudio ya mafunzo.

Kimahususi, kabla ya kila marudio t, tunafanya uchujaji mtandaoni kwenye kundi lililochukuliwa B<sub>t</sub> ili kuunda seti ya mafunzo yenye ufanisi D<sub>t</sub>:

Hapa, kwa kila tukio la mgombea (q, τ, ℓ) ∈ B<sub>t</sub>, tunachukua sampuli ya G ya mwelekeo wa uthibitishaji {o<sup>(g)</sup>}<sup>G</sup><sub>g=1</sub> kutoka kwa sera ya sasa π<sub>θt</sub>. Kisha tunahesabu thawabu zinazolingana {r<sup>(g)</sup>}<sup>G</sup><sub>g=1</sub>. Hatimaye, tunahifadhi matukio tu ikiwa thawabu zozote mbili ni tofauti, yaani, tofauti ya thawabu si sifuri (Khatri et al., 2026).

p04-03.png

Kigezo hiki huondoa maingizo ambapo modeli hufaulu mara kwa mara au hushindwa mara kwa mara katika mielekeo yote iliyochukuliwa sampuli. Kwa kuchuja matukio haya ya gradient sifuri, uboreshaji unalenga kesi za mipaka ya uamuzi ambapo mtathmini anaonyesha kutokuwa na uhakika.

Ili kudumisha bajeti isiyobadilika ya mafunzo kwa kila mzunguko, tunachukua tena sampuli za visa vya ziada kutoka kwenye dimbwi lenye lebo B na kutumia kigezo kilekile cha kuchuja hadi |D<sub>t</sub>| = 20K. Mtaala huu badilifu hubadilika kiasili katika mizunguko kadri kithibitishaji kinavyoboreshwa, na hivyo kuondoa hitaji la ratiba za ugumu zilizoundwa kwa mikono.

Mafunzo ya Kimzunguko kupitia Kujianzisha kwa Njia ya Kujitegemea. Tunachukua mbinu ya mafunzo ya kimzunguko ambayo inaboresha hatua kwa hatua uwezo wa uthibitishaji kupitia raundi nyingi za RL. Tofauti na kazi za awali zinazopishana kati ya sampuli za kukataliwa, uboreshaji wa kusimamiwa (SFT), na RL (Xu et al., 2026), mbinu yetu inafanya kazi kikamilifu kupitia RL ya kimzunguko, ikifuata dhana ya RL-Zero ambapo modeli inaimarisha uwezo wake wa uthibitishaji bila kuhitaji maonyesho mengi ya ngazi ya zamu ya kitaalam kwa ajili ya kuanza baridi.

Algoriti 1 Mafunzo ya Kurudia ya Kithibitishaji cha Hoja za Tiba Kilichounganishwa na Zana

p05-01.png

Kuanzia modeli msingi π<sub>θ0</sub>, tunafanya mizunguko T<sub>max</sub>. Kila marudio yana hatua tatu:

p05-02.png

Kila marudio huchota kundi jipya B<sub>t</sub> kutoka kwenye dimbwi lenye maelezo D lenye lebo za kiwango cha ufuatiliaji, kuhakikisha mgawanyo uliosawazishwa wa hoja sahihi na zisizo sahihi. Uchujaji wa mtaala kisha huunda seti ya mafunzo D<sub>t</sub> kama ilivyoelezwa hapo juu, na uboreshaji wa RL husasisha sera kulingana na thawabu iliyopangwa. Tunatoa muhtasari wa utaratibu mzima wa mafunzo katika Algoriti 1.

## 4 Majaribio

## 4.1 Mpangilio wa Majaribio

Vigezo vya tathmini. Tulitathmini Med-TIV kwenye vigezo vinne vya programu huria vya kujibu maswali ya kimatibabu: MedQA (Jin et al., 2021), MedMCQA (Pal et al., 2022), MMLU-Med (Hendrycks et al., 2020), na MedXpertQA (Zuo et al., 2025), kwa kutumia usahihi kama kipimo cha tathmini. Vigezo hivi kwa pamoja hutathmini uwezo wa mthibitishaji wa kutofautisha hoja sahihi na zenye makosa katika viwango tofauti vya ugumu na vikoa vidogo vya kimatibabu. Maelezo ya kina ya vigezo yanapatikana katika §C.1.

Maelezo ya utekelezaji. Tulifunza vithibitishaji kwa kutumia modeli mbili nyepesi za msingi: Llama3.1-8B na Qwen2.5-7B, huku Llama3.1-8B ikiwa chaguo-msingi kwa kuripoti matokeo. Mafunzo yote yalifanywa kwa kutumia mfumo wa VeRL-Tool (Jiang et al., 2025a). Vigezo vya juu vya kina vimeonyeshwa katika Kiambatisho A.1. Majaribio yote yalifanywa kwenye GPU 4 za NVIDIA H100 zenye kumbukumbu ya 80GB. Kutokana na vikwazo vya kikokotozi, tunapunguza idadi ya juu ya marudio ya RL hadi T<sub>max</sub> = 2 na tunaweka ukubwa wa kikundi kwa ajili ya uundaji wa mtaala (Sehemu ya 3.2) kuwa G = 8.

Kwa makisio, tulitumia vigezo vya juu vya sampuli vya chaguo-msingi kwa modeli zote. Katika majaribio ya utafutaji yanayoongozwa na thawabu, isipokuwa ielezwe vinginevyo, tulitumia Qwen2.5-7B kama jenereta iliyogandishwa na tukachukua sampuli hadi ufuatiliaji 32 wa hoja za mtahiniwa kwa kila swali. Tulitumia Uthabiti-Binafsi wenye Uzito Mgumu kama mkakati chaguomsingi wa utafutaji wakati wa jaribio. Isipokuwa imebainishwa vinginevyo, matokeo yote yaliyoripotiwa ni wastani wa uendeshaji tatu huru za makisio.

Msingi. Tulilinganisha Med-TIV dhidi ya vikundi viwili vya misingi. 1): LLM za kawaida: GPT-4o-mini (Hurst et al., 2024), Gemini-2.0-Flash, mfululizo wa DeepSeek-R1 (Guo et al., 2025), mfululizo wa Qwen2.5 (Qwen, 2025), Llama3.1 (Grattafiori et al., 2024), AlphaMed (Liu et al., 2025a), UltraMedical (Zhang et al., 2024), na HuatuoGPT-o1 (Chen et al., 2024). 2): Modeli za Thawabu maalum za kikoa cha matibabu: MedS3 (Jiang et al., 2025b) na Med-PRM (Yun et al., 2025). Maelezo ya kina ya kila msingi wa modeli ya thawabu yanaonyeshwa katika §A.3.

Mikakati ya Utafutaji Wakati wa Jaribio. Tulitathmini mikakati mitatu ya utafutaji wakati wa jaribio inayotumia Med-TIV ili kuboresha utendaji wa hoja wa jenereta zilizogandishwa. Kwa kuzingatia mfuatano wa hoja τ = (s<sub>1</sub>, s<sub>2</sub>, . . . , s<sub>K</sub>) wenye hatua K, kithibitishaji chetu huweka alama ya uhakika r<sub>τ</sub> ∈ [0, 1] kwa mfuatano mzima, inayofafanuliwa kama uwezekano wa softmax wa kipashio msingi cha 1 juu ya logiti za vipashio msingi vya 1 na 0.

Bora-kati-N. Kwa kuzingatia swali q, tulichukua sampuli ya mifuatano watahiniwa N {τ<sup>(j)</sup>}<sup>N</sup><sub>j=1</sub> kutoka kwa jenereta na kuchagua mfuatano wenye alama ya juu zaidi ya uhakika ya kithibitishaji:

p06-02.png

Uthabiti-Binafsi wenye Uzito Mgumu Kwanza tulichuja mifuatano kwa uamuzi wa kibinari wa kithibitishaji, tukibakiza tu zile zilizowekwa alama kuwa sahihi (Vθ(q, τ) = 1). Miongoni mwa mifuatano iliyochujwa, tulitumia upigaji kura wa wengi kuamua jibu la mwisho:

p06-03.png

Uthabiti-Binafsi wenye Uzani Laini. Badala ya uchujaji wa kibinari, tuliweka uzani kwenye kura ya kila mfuatano kwa alama ya uhakika ya kithibitishaji:

p06-04.png

Jedwali la 1: Matokeo makuu ya tathmini kwenye vigezo vya hoja za kimatibabu. Tunaripoti usahihi (%) kwenye MedQA, MedMCQA, MMLU-Med, na MedXpertQA. Nambari zilizokolezwa zinaonyesha matokeo bora miongoni mwa kundi la modeli ya thawabu. ✓: Kithibitishaji kinaauni zana za nje za kuhukumu; ✗: Kithibitishaji hakiauni zana za nje za kuhukumu.

p06-01.png

## 4.2 Matokeo Makuu

Jedwali la 1 linawasilisha matokeo makuu kwenye vigezo vinne vya tathmini ya hoja za kimatibabu. Modeli zilizofunzwa kwa Med-TIV zinazishinda kwa uthabiti misingi iliyopo katika vigezo vyote. Hasa, chini ya utafutaji wa mwongozo kwa kutumia kithibitishaji kilichofunzwa na Med-TIV, Qwen2.5-7B inapata usahihi wa 75.26% kwenye MedQA, 64.70% kwenye MedMCQA, 85.58% kwenye MMLU-Med, na 16.04% kwenye MedXpertQA, ikitoa wastani wa usahihi wa 60.40%. Kwa kushangaza, Med-TIV inawezesha jenereta hii ya 7B kushindana na modeli kubwa zaidi, hata ikizidi utendaji msingi wa Qwen2.5-32B licha ya kutumia jenereta ambayo ni takriban mara 4 ndogo. Ikilinganishwa na modeli za hoja za kimatibabu zilizobobea kwenye kikoa zenye ukubwa sawa, Med-TIV inazishinda HuatuoGPT-o1-8B na UltraMedical-8B kwa 3.07% na 2.60% kwenye MedQA, mtawalia, ikionyesha ufanisi wa uthibitishaji wetu uliojumuishwa na zana. Uchambuzi wa kifani katika §D unaonyesha zaidi jinsi Med-TIV inavyotambua makosa madogo ya hoja.

## 4.3 Uchambuzi

Tulifanya mfululizo wa uchambuzi ili kuchunguza maswali muhimu ya utafiti kuhusu mfumo wetu uliopendekezwa. Zaidi ya hayo, tunatoa tathmini za ziada katika §B, zinazoshughulikia uainishaji wa uthibitishaji wa moja kwa moja (§B.1), utambuzi wa kimatibabu usio na kikomo (§B.2), na uondoaji vipengele kuhusu RL na ujumuishaji wa zana (§B.3).

p07-01.png

Kielelezo 3: Uchambuzi wa uongezaji wa wakati wa jaribio katika vigezo vitatu vya hoja za kimatibabu. Kila kielelezo kinaonyesha usahihi dhidi ya bajeti ya sampuli N ∈ {1, 2, 4, 8, 16, 32} kwa misingi minne. Med-TIV mara kwa mara inazidi misingi katika bajeti zote za sampuli na vigezo vyote.

Q1: Je, Med-TIV inaweza kujumlisha katika modeli tofauti za jenereta? Ili kutathmini uwezo wa kujumlisha wa kithibitishaji kilichofunzwa, tulitumia Med-TIV kuongoza utafutaji wa wakati wa jaribio katika modeli za jenereta za ukubwa na uwezo tofauti. Kama inavyoonyeshwa katika Jedwali 2, wakati wa kutumia Qwen2.5-7B kama jenereta, Uthabiti-Binafsi wenye Uzito Mgumu unatoa uboreshaji linganifu wa 23.5% juu ya usahihi wa sampuli moja wa modeli msingi, ukizidi kwa kiasi kikubwa faida ya 12.2% iliyopatikana kwa Uthabiti-Binafsi wa kawaida. Kwa kustaajabisha, modeli ya AlphaMed-7B iliyobobea kwenye kikoa pia inafaidika na mwongozo wa kithibitishaji kwa uboreshaji linganifu wa 6.5%, ikionyesha kwamba kithibitishaji chetu kinatoa uwezo wa ziada wa uthibitishaji zaidi ya uboreshaji maalum wa kikoa. Maboresho yanaenea hadi kwenye modeli kubwa pia: Qwen2.5-32B inapata faida linganifu ya 3.8% wakati wa utafutaji wa wakati wa jaribio, ikionyesha kwamba kithibitishaji chepesi cha 8B kinaweza kuongoza kwa ufanisi modeli ambazo ni kubwa zaidi kuliko chenyewe. Ujumlishaji huu wa kiwango mtambuka unapendekeza kwamba Med-TIV inajifunza mifumo ya uthibitishaji inayoweza kuhamishwa badala ya kufanya ufaafu kupita kiasi kwa sifa maalum za jenereta.

Q2: Mikakati tofauti ya utafutaji wakati wa jaribio inalinganishwaje chini ya Med-TIV? Kisha tunalinganisha kwa utaratibu mikakati tofauti ya utafutaji wakati wa jaribio chini ya mwongozo wa kithibitishaji ili kutambua mbinu bora zaidi ya kutumia ishara za uthibitishaji. Kama inavyoonyeshwa katika Jedwali 2, Uthabiti wa Kujitegemea wenye Uzito Mgumu hufikia usahihi wa juu zaidi kwa uthabiti katika jenereta zote, ukifuatiwa na Uthabiti wa Kujitegemea wenye Uzito Laini na uteuzi wa Bora-kati-ya-N. Kwenye Qwen2.5-7B, Uthabiti-Binafsi wenye Uzito Mgumu unashinda Bora-kati-ya-N kwa usahihi kamili wa 3%, ikipendekeza kwamba upigaji kura wa wengi miongoni mwa ufuatiliaji uliothibitishwa hutoa uteuzi thabiti zaidi wa jibu kuliko kuchagua tu ufuatiliaji binafsi wenye imani ya juu zaidi.

Jedwali 2: Maboresho ya utendaji kutokana na kutumia Med-TIV kama kithibitishaji kwenye MedQA. Kwa kila modeli ya jenereta, safu ya kwanza inaonyesha usahihi juu ya nyayo moja iliyochukuliwa sampuli kwa kila swali.

p07-02.png

Q3: Je, Med-TIV inaweza kupunguza bajeti ya sampuli inayohitajika kufikia utendaji wa hali ya juu ikilinganishwa na misingi iliyopo? Ifuatayo, tulichunguza jinsi utendaji wa uthibitishaji unavyokua kulingana na bajeti ya sampuli, jambo muhimu la kuzingatia kwa upelekaji chini ya vikwazo tofauti vya kikompyuta. Kama inavyoonyeshwa katika Kielelezo 3, Med-TIV inafikia faida kubwa ya ufanisi juu ya modeli zilizopo za zawadi za kimatibabu katika vigezo vyote vitatu. Hasa, Med-TIV inalingana na utendaji wa misingi kwa kutumia sampuli 4 pekee, ilhali misingi inahitaji sampuli 32, ikiwakilisha punguzo la 8× katika bajeti ya sampuli. Kwenye MedQA, Med-TIV inafikia usahihi wa 72.1% kwa N = 4, ilhali Med-PRM inahitaji bajeti kamili ya N = 32 kufikia usahihi wa 70.0%. Kwa kuwa idadi ya ufuatiliaji wa jenereta uliopigwa sampuli inakua takriban kwa mstari na gharama ya makisio upande wa jenereta, hii inalingana na punguzo la 8× katika bajeti ya sampuli ya jenereta. Tunasisitiza kwamba hii ni faida ya ufanisi wa sampuli upande wa jenereta badala ya punguzo kamili la hesabu kutoka mwanzo hadi mwisho, kwa kuwa uzalishaji wa kithibitishaji, miito ya urejeshaji, na usindikaji wa muktadha uliorejeshwa pia huchangia katika kusubiri kwa jumla kwa mfumo. Tunachambua zaidi urefu wa uzalishaji upande wa kithibitishaji katika Kiambatisho B.5.

p08-01.png

Kielelezo 4: Uondoaji vipengele kuhusu uteuzi wa modeli msingi na marudio ya mafunzo.

Q4: Je, Med-TIV inajumlisha katika modeli msingi tofauti? Ili kutathmini ujumla wa mfumo wetu uliopendekezwa, tulilinganisha utendaji wa uthibitishaji kwa kutumia miundo miwili tofauti ya msingi ya kithibitishaji: Llama3.1-8B na Qwen2.5-7B. Kama inavyoonyeshwa kwenye Kielelezo 4, miundo misingi yote miwili inafikia utendaji imara baada ya marudio mawili ya mafunzo. Llama3.1-8B mara kwa mara inaizidi Qwen2.5-7B kwa takriban usahihi kamili wa 3.5% kwenye MedQA, ikifikia 75.86% dhidi ya 72.35% baada ya marudio 2 ya mafunzo. Mafanikio sambamba ya utendaji yanayozingatiwa katika miundo yote miwili yanaonyesha kuwa Med-TIV haitegemei usanifu wa miundo misingi.

Q5: Ni nini athari ya mafunzo ya kurudia? Kielelezo 4 kinawasilisha matokeo ya uondoaji vipengele yanayochunguza athari ya mafunzo ya kurudia kwa uundaji wa mtaala unaobadilika. Llama3.1-8B inaboresha kutoka 60.96% hadi 75.26% baada ya rudio la 1, ikiwa na mafanikio kidogo hadi 75.86% katika rudio la 2. Qwen2.5-7B inafuata muundo sawa, ikifikia 72.35% baada ya marudio mawili. Muunganiko wa haraka unapendekeza kuwa sehemu kubwa ya uwezo wa uthibitishaji hupatikana katika duru ya kwanza, huku marudio yanayofuata yakiboresha kesi za mipakani.

## 5 Kazi Zinazohusiana

Modeli za Hoja za Tiba. Utumiaji wa modeli kubwa za lugha katika hoja za kiafya umevutia umakini mkubwa. Juhudi za awali zililenga mafunzo ya awali yanayobadilika kwa kikoa na urekebishaji wa maelekezo kwenye korasi za kiafya (Wu et al., 2024; Singhal et al., 2025; Chen et al., 2023). Kazi za hivi karibuni zaidi zimechunguza modeli za kimatibabu zilizoimarishwa kwa hoja. HuatuoGPT-o1 (Chen et al., 2024) inajumuisha hoja ya mnyororo wa mawazo pamoja na mifumo ya uthibitishaji, na UltraMedical (Zhang et al., 2024) inachanganya data ya maelekezo ya ubora wa juu na uboreshaji wa upendeleo. AlphaMed (Liu et al., 2025a) inatumia RL ili kuboresha uwezo wa hoja za kiafya. Licha ya maendeleo haya, mbinu nyingi zilizopo zinalenga kuboresha modeli ya jenereta yenyewe, ilhali kazi yetu inashughulikia tatizo la ziada la kufunza kithibitishaji cha kuchomeka-na-kucheza ambacho kinaweza kuboresha jenereta yoyote iliyogandishwa kupitia utafutaji wa wakati wa jaribio.

Modeli za Thawabu na Waamuzi Zinazosaidiwa na Zana. Waamuzi wa kawaida wanaotegemea LLM kwa kawaida hufanya kazi kama wapaji alama tuli wanaozuiwa na maarifa ya kiparametrikia. Kazi za hivi karibuni hushughulikia hili kupitia uundaji wa kiwakala wa thawabu, zikiwapa wathibitishaji zana tekelezeka. Themis (Li et al., 2024) ilianzisha mfumo wa msingi kwa kuwezesha ufikiaji wa vikokotoo, injini za utafutaji, na hifadhidata za maarifa kupitia mifuatano iliyopangwa ya wito wa zana. TIR-Judge (Xu et al., 2026) iliendeleza dhana hii katika kikoa cha jumla kwa kuunganisha utekelezaji wa msimbo ili kuhukumu majibu yaliyooanishwa. TIM-PRM (Kuang et al., 2025) ilianzisha maswali huru ya zana kwa uthibitishaji wa namna nyingi ili kuondoa upendeleo wa uthibitisho. Dhana hiyo imepanuka zaidi hadi kwenye dhana ya Wakala-kama-Jaji (You et al., 2026), ambayo hutumia upangaji wenye mabadiliko, uimarishaji wa zana na uratibu wa mawakala wengi ili kugawanya kazi changamano za tathmini. Kazi yetu inadhihirisha dhana hii ya kiwakala ndani ya kikoa cha matibabu, ikisonga mbele zaidi ya urejeshaji tuli hadi uthibitishaji wa kikliniki unaojikita kwenye ushahidi na unaorudiwa.

## 6 Hitimisho

Tuliwasilisha Med-TIV, mfumo wa RL wa kiwakala kwa ajili ya uundaji wa thawabu za kimatibabu. Mbinu yetu inashughulikia vikwazo muhimu vya modeli zilizopo za thawabu za kimatibabu kwa kutoa ufuatiliaji wa uhakiki wazi na kuwezesha urejeshaji wa maarifa unaobadilika wakati wa uthibitishaji. Tathmini za kimajaribio katika vigezo vinne vya hoja za kimatibabu zinaonyesha kuwa Med-TIV inazishinda kwa kiasi kikubwa mbinu za awali. Kwa mapana zaidi, Med-TIV inaleta dhana mfano ya jumla ya kujenga mifumo ya thawabu ya kiwakala inayoweza kupanuliwa kwa nyanja nyingine zenye hatari kubwa zinazohitaji tathmini yenye msingi wa ushahidi.

## Mapungufu

Ingawa Med-TIV inaonyesha maboresho makubwa juu ya mbinu zilizopo za uthibitishaji wa hoja za kimatibabu, vikwazo kadhaa vinahitaji mjadala na kupendekeza mwelekeo wa utafiti wa baadaye.

Usimamizi wa Mchakato. Dhana yetu ya sasa ya mafunzo inategemea tu thawabu za matokeo ya kiwango cha ufuatiliaji, bila kutoa usimamizi wowote kwa tabia za uthibitishaji wa kati kama vile wakati wa kutafuta, maulizo gani ya kuunda, au jinsi ya kuunganisha ushahidi uliorejeshwa. Ingawa muundo huu unaondoa hitaji la ufafanuzi wa gharama kubwa wa kiwango cha hatua, unaweza kusababisha mifumo ya utafutaji isiyo bora au shughuli za urejeshaji zisizo za lazima. Kazi ya baadaye inaweza kuchunguza usimamizi kwa kazi ya uthibitishaji yenyewe, au kutumia mbinu kama vile uigaji wa tabia ya utafutaji kutoka kwa modeli imara zaidi ili kutoa ishara mnene za uboreshaji.

Korasi ya Urejeshaji na Ufunikaji wa Zana. Usahihi wa uthibitishaji wa Med-TIV kimsingi umewekewa mipaka na ufunikaji na ubora wa korasi ya kimatibabu inayotegemezwa. Mfumo wetu wa urejeshaji unaorodhesha nyaraka kutoka muhtasari wa PubMed na vitabu vya kiada vya matibabu, ambao hutoa ufunikaji mpana wa maarifa yaliyothibitishwa ya kimatibabu lakini unaweza kukosa matokeo ya hivi karibuni, taarifa za magonjwa adimu, au miongozo ya kikliniki inayotegemea eneo. Uthibitishaji wa ufuatiliaji wa hoja unaohusisha matibabu ya kisasa au taaluma ndogo zilizobobea sana unaweza kuwekewa mipaka na mapengo ya korasi. Aidha, utekelezaji wa sasa unatumia urejeshaji wa maandishi kama zana pekee ya nje na bado haujumuishi zana zilizopangwa za usaidizi wa uamuzi wa kikliniki kama vile vikagua mwingiliano wa dawa, vikokotoo vya kipimo, moduli za marejeleo ya maabara, au injini za miongozo. Zana hizi zinaweza kuunganishwa chini ya kiolesura kilekile cha kitendo–uchunguzi kinachotumiwa na Med-TIV, lakini kutathmini upanuzi kama huo kunahitaji uthibitishaji maalum wa kikliniki na kunaachwa kwa kazi ya baadaye.

Masafa ya Lugha na Eneo. Mafunzo na tathmini zote zinafanywa kwenye vigezo vya hoja za kimatibabu za lugha ya Kiingereza. Ujumlishaji wa Med-TIV kwa maudhui ya kitabibu ya lugha nyingi au mila za kitabibu zisizo za Kimagharibi bado haujachunguzwa. Zaidi ya hayo, ingawa viwango vyetu vya upimaji vinahusu vikoa vidogo vingi vya kitabibu, maeneo fulani maalumu kama vile jenomiki, tafsiri ya radiolojia, na upangaji wa upasuaji yanaweza kuhitaji korasi za utafutaji zilizobadilishwa kwa kikoa kwa utendaji bora wa uthibitishaji.

## Taarifa ya Maadili

Med-TIV ni zana ya utafiti ya kuthibitisha mfuatano wa hoja za kitabibu na haikusudiwi kwa ajili ya kufanya maamuzi ya moja kwa moja ya kikliniki. Data zote za mafunzo na tathmini zimetokana na viwango vya upimaji vinavyopatikana kwa umma, vilivyoondolewa utambulisho na visivyo na taarifa za afya zinazolindwa. Matumizi ya vizalia vya sasa yanapatana na madhumuni yake yaliyokusudiwa. Ingawa Med-TIV inaboresha msingi wa ukweli kupitia utafutaji wa ushahidi, bado inaweza kuathiriwa na makosa kutokana na mapengo ya korasi au hitilafu za utafutaji. Matumizi yoyote ya baadaye katika mazingira ya huduma ya afya inahitaji uthibitishaji mkali, idhini ya kisheria, na usimamizi mzuri wa binadamu.

## Matumizi ya Wasaidizi wa AI.

Tulitumia wasaidizi wa uandishi wa AI kwa ajili ya ung'arishaji wa lugha na ukaguzi wa sarufi pekee. Madai yote ya kisayansi, majaribio, uchambuzi, na maamuzi ya mwisho ya uandishi yalifanywa na kuthibitishwa na waandishi.

## Shukrani

Utafiti huu uliungwa mkono na National Institutes of Health chini ya nambari za ruzuku UG3TR005954, R01LM014573, na R01LM014306.

## Maelezo

1 Msimbo unapatikana katika https://github.com/PittNAIL/med-tiv

2 Seti ya data inapatikana katika https://huggingface.co/datasets/dmis-lab/llama-3.1-medprm-reward-training-set

## Marejeo

Junying Chen, Zhenyang Cai, Ke Ji, Xidong Wang, Wanlong Liu, Rongsheng Wang, Jianye Hou, and Benyou Wang. 2024. Huatuogpt-o1, towards medical complex reasoning with llms. arXiv preprint arXiv:2412.18925.

Zeming Chen, Alejandro Hernández Cano, Angelika Romanou, Antoine Bonnet, Kyle Matoba, Francesco Salvi, Matteo Pagliardini, Simin Fan, Andreas Köpf, Amirkeivan Mohtashami, and 1 others. 2023. Meditron-70b: Scaling medical pretraining for large language models. arXiv preprint arXiv:2311.16079.

Aaron Grattafiori, Abhimanyu Dubey, Abhinav Jauhri, Abhinav Pandey, Abhishek Kadian, Ahmad Al-Dahle, Aiesha Letman, Akhil Mathur, Alan Schelten, Alex Vaughan, and 1 others. 2024. The llama 3 herd of models. arXiv preprint arXiv:2407.21783.

Daya Guo, Dejian Yang, Haowei Zhang, Junxiao Song, Peiyi Wang, Qihao Zhu, Runxin Xu, Ruoyu Zhang, Shirong Ma, Xiao Bi, and 1 others. 2025. Deepseek-r1 incentivizes reasoning in llms through reinforcement learning. Nature, 645(8081):633–638.

Dan Hendrycks, Collin Burns, Steven Basart, Andy Zou, Mantas Mazeika, Dawn Song, and Jacob Steinhardt. 2020. Measuring massive multitask language understanding. arXiv preprint arXiv:2009.03300.

Aaron Hurst, Adam Lerer, Adam P Goucher, Adam Perelman, Aditya Ramesh, Aidan Clark, AJ Ostrow, Akila Welihinda, Alan Hayes, Alec Radford, and 1 others. 2024. Gpt-4o system card. arXiv preprint arXiv:2410.21276.

Y. Ji, W. Ma, S. Sivarajkumar, and 1 others. 2025. Mitigating the risk of health inequity exacerbated by large language models. npj Digital Medicine, 8:246.

Yuelyu Ji, Hang Zhang, and Yanshan Wang. 2026. Bias evaluation and mitigation in retrieval-augmented medical question-answering systems. In AMIA Annual Symposium Proceedings, volume 2025, page 526.

Dongfu Jiang, Yi Lu, Zhuofeng Li, Zhiheng Lyu, Ping Nie, Haozhe Wang, Alex Su, Hui Chen, Kai Zou, Chao Du, and 1 others. 2025a. Verltool: Towards holistic agentic reinforcement learning with tool use. arXiv preprint arXiv:2509.01055.

Pengcheng Jiang, Xueqiang Xu, Jiacheng Lin, Jinfeng Xiao, Zifeng Wang, Jimeng Sun, and Jiawei Han. 2025b. s3: You don't need that much data to train a search agent via rl. In Proceedings of the 2025 Conference on Empirical Methods in Natural Language Processing, pages 21610–21628.

Shuyang Jiang, Yusheng Liao, Zhe Chen, Ya Zhang, Yanfeng Wang, and Yu Wang. 2026a. Meds3 : Towards medical slow thinking with self-evolved soft dual-sided process supervision. In Proceedings of the AAAI Conference on Artificial Intelligence, volume 40, pages 31319–31327.

Tanqiu Jiang, Yuhui Wang, Jiacheng Liang, and Ting Wang. 2026b. Agentlab: Benchmarking llm agents against long-horizon attacks. arXiv preprint arXiv:2602.16901.

Bowen Jin, Hansi Zeng, Zhenrui Yue, Jinsung Yoon, Sercan Arik, Dong Wang, Hamed Zamani, and Jiawei Han. 2025. Search-r1: Training llms to reason and leverage search engines with reinforcement learning. arXiv preprint arXiv:2503.09516.

Di Jin, Eileen Pan, Nassim Oufattole, Wei-Hung Weng, Hanyi Fang, and Peter Szolovits. 2021. What disease does this patient have? a large-scale open domain question answering dataset from medical exams. Applied Sciences, 11(14):6421.

Qiao Jin, Won Kim, Qingyu Chen, Donald C Comeau, Lana Yeganova, W John Wilbur, and Zhiyong Lu. 2023. Medcpt: Contrastive pre-trained transformers with large-scale pubmed search logs for zero-shot biomedical information retrieval. Bioinformatics, 39(11):btad651.

Devvrit Khatri, Lovish Madaan, Rishabh Tiwari, Rachit Bansal, Venkata Sai Surya Subramanyam Duvvuri, Manzil Zaheer, Inderjit Dhillon, David Brandfonbrener, and Rishabh Agarwal. 2026. The art of scaling reinforcement learning compute for llms. In International Conference on Learning Representations, volume 2026, pages 72438–72467.

Peng Kuang, Xiangxiang Wang, Wentao Liu, Jian Dong, and Kaidi Xu. 2025. Tim-prm: Verifying multimodal reasoning with tool-integrated prm. arXiv preprint arXiv:2511.22998.

Lei Li, Yekun Chai, Shuohuan Wang, Yu Sun, Hao Tian, Ningyu Zhang, and 1 others. 2024. Tool-augmented reward modeling. In International Conference on Learning Representations, volume 2024, pages 18129–18156.

Che Liu, Haozhe Wang, Jiazhen Pan, Zhongwei Wan, Yong Dai, Fangzhen Lin, Wenjia Bai, Daniel Rueckert, and Rossella Arcucci. 2025a. Beyond distillation: Pushing the limits of medical llm reasoning with minimalist rule-based rl. arXiv preprint arXiv:2505.17952.

Zichen Liu, Changyu Chen, Wenjun Li, Penghui Qi, Tianyu Pang, Chao Du, Wee Sun Lee, and Min Lin. 2025b. Understanding r1-zero-like training: A critical perspective. arXiv preprint arXiv:2503.20783.

Zijun Liu, Peiyi Wang, Runxin Xu, Shirong Ma, Chong Ruan, Peng Li, Yang Liu, and Yu Wu. 2025c. Inference-time scaling for generalist reward modeling. arXiv preprint arXiv:2504.02495.

Ankit Pal, Logesh Kumar Umapathi, and Malaikannan Sankarasubbu. 2022. Medmcqa: A large-scale multi-subject multi-choice dataset for medical domain question answering. In Conference on health, inference, and learning, pages 248–260. PMLR.

Qwen. 2025. Qwen2.5 technical report. Preprint, arXiv:2412.15115.

Samuel Schmidgall, Rojin Ziaei, Carl Harris, Eduardo Reis, Jeffrey Jopling, and Michael Moor. 2024. Agentclinic: a multimodal agent benchmark to evaluate ai in simulated clinical environments. arXiv preprint arXiv:2405.07960.

Wenqi Shi, Ran Xu, Yuchen Zhuang, Yue Yu, Haotian Sun, Hang Wu, Carl Yang, and May Dongmei Wang. 2024. Medadapter: Efficient test-time adaptation of large language models towards medical reasoning. In Proceedings of the 2024 Conference on Empirical Methods in Natural Language Processing, pages 22294–22314.

K. Singhal, T. Tu, J. Gottweis, and 1 others. 2025. Toward expert-level medical question answering with large language models. Nature Medicine, 31:943–950.

Charlie Snell, Jaehoon Lee, Kelvin Xu, and Aviral Kumar. 2024. Scaling llm test-time compute optimally can be more effective than scaling model parameters. arXiv preprint arXiv:2408.03314.

Yun Song, Wenjia Zheng, Tiedan Chen, Ziyu Wang, Jiazhao Shi, and Yisong Chen. 2026. Deep neural network architectures for electrocardiogram classification: A comprehensive evaluation. arXiv preprint arXiv:2602.17701.

Kanlun Wang, Zhe Fu, Wangjiaxuan Xin, Lina Zhou, and Shashi Kiran Chandrappa. 2025. Digital voices of survival: From social media disclosures to support provisions for domestic violence victims. arXiv preprint arXiv:2509.12288.

Yuhui Wang, Changjiang Li, Guangke Chen, Jiacheng Liang, and Ting Wang. 2026a. Reasoning or retrieval? a study of answer attribution on large reasoning models. In International Conference on Learning Representations, volume 2026, pages 102235–102258.

Yuhui Wang, Rongyi Zhu, and Ting Wang. 2026b. Selfdestructive language models. In International Conference on Learning Representations, volume 2026, pages 15873–15899.

Chaoyi Wu, Weixiong Lin, Xiaoman Zhang, Ya Zhang, Weidi Xie, and Yanfeng Wang. 2024. Pmc-llama: toward building open-source language models for medicine. Journal of the American Medical Informatics Association, 31(9):1833–1843.

Chengxuan Xia, Qianye Wu, Sixuan Tian, and Yilun Hao. 2025. Parallelism meets adaptiveness: Scalable documents understanding in multi-agent llm systems. arXiv preprint arXiv:2507.17061.

Wanting Xiao, Junbo Jacob Lian, Kaichen Ouyang, Shaowei Gu, Zong Ke, Dedai Wei, Xinye Sha, Jiawei Wang, Shengwei Fu, Minyu Qiu, and Chaoyang Xu. 2026. Newton downhill optimizer with application to engineering optimization and breast cancer feature selection. Biomedical Signal Processing and Control, 117:109184.

Wei Xiong, Wenting Zhao, Weizhe Yuan, Olga Golovneva, Tong Zhang, Jason Weston, and Sainbayar Sukhbaatar. 2025. Stepwiser: Stepwise generative judges for wiser reasoning. arXiv preprint arXiv:2508.19229.

Ran Xu, Jingjing Chen, Jiayu Ye, Yu Wu, Jun Yan, Carl Yang, and Hongkun Yu. 2026. Incentivizing agentic reasoning in llm judges via tool-integrated reinforcement learning. In International Conference on Learning Representations, volume 2026, pages 156446–156468.

Runyang You, Hongru Cai, Caiqi Zhang, Qiancheng Xu, Meng Liu, Tiezheng Yu, Yongqi Li, and Wenjie Li. 2026. Agent-as-a-judge. arXiv preprint arXiv:2601.05111.

Jaehoon Yun, Jiwoong Sohn, Jungwoo Park, Hyunjae Kim, Xiangru Tang, Daniel Shao, Yong Hoe Koo, Ko Minhyeok, Qingyu Chen, Mark Gerstein, and 1 others. 2025. Med-prm: Medical reasoning models with stepwise, guideline-verified process rewards. In Proceedings of the 2025 Conference on Empirical Methods in Natural Language Processing, pages 16565–16582.

Hang Zhang, Qian Lou, and Yanshan Wang. 2026. Towards safe ai clinicians: A comprehensive study on large language model jailbreaking in healthcare. In AMIA Annual Symposium Proceedings, volume 2025, page 1519.

Kaiyan Zhang, Sihang Zeng, Ermo Hua, Ning Ding, Zhang-Ren Chen, Zhiyuan Ma, Haoxin Li, Ganqu Cui, Biqing Qi, Xuekai Zhu, and 1 others. 2024. Ultramedical: Building specialized generalists in biomedicine. Advances in Neural Information Processing Systems, 37:26045–26081.

Xuejiao Zhao, Siyan Liu, Su-Yin Yang, and Chunyan Miao. 2025. Medrag: Enhancing retrieval-augmented generation with knowledge graph-elicited reasoning for healthcare copilot. In Proceedings of the ACM on Web Conference 2025, pages 4442–4457.

Yuxin Zuo, Shang Qu, Yifei Li, Zhangren Chen, Xuekai Zhu, Ermo Hua, Kaiyan Zhang, Ning Ding, and Bowen Zhou. 2025. Medxpertqa: Benchmarking expert-level medical reasoning and understanding. arXiv preprint arXiv:2501.18362.

## A Maelezo ya Ziada ya Utekelezaji

## A.1 Mipangilio ya Vigezo vya Juu

Jedwali la 3 linatoa mipangilio kamili ya vigezo vya juu kwa mafunzo ya Med-TIV katika mizunguko yote miwili. Tunadumisha mipangilio inayolingana kwa kiasi kikubwa kati ya marudio ili kutenga athari za mafunzo ya kurudia kutoka kwa urekebishaji wa vigezo vya juu.

## A.2 Mpangilio wa Urejeshaji

Tunaunda miundombinu yetu ya urejeshaji kwa kutumia usanifu mnene wa urejeshaji ulioboreshwa kwa maswali ya kikoa cha matibabu. Korasi hiyo imetokana na mkusanyiko wa MedRAG (Zhao et al., 2025), hasa ikichanganya korasi ndogo za PubMed na Textbooks kuwa faharasa iliyounganishwa. Kikundi kidogo cha PubMed kina takriban muhtasari wa kibayolojia milioni 23.9 unaoshughulikia machapisho ya utafiti, huku kikundi kidogo cha Textbooks kikijumuisha maudhui kutoka vitabu vya kawaida vya matibabu vinavyohusisha tiba kikliniki, famakolojia, patholojia, na taaluma zinazohusiana. Baada ya kuondoa nakala rudufu na uchujaji wa ubora, korasi iliyounganishwa ina takriban vijisehemu milioni 24.

Jedwali la 3: Mipangilio ya vigezo vya juu kwa mafunzo ya Med-TIV katika marudio yote.

p12-01.png

Tunatumia MedCPT (Jin et al., 2023) kama kisimbaji chetu mnene cha urejeshaji, hasa kibadala cha kisimbaji cha maulizo kwa kusimba maulizo ya utafutaji na kisimbaji cha makala kwa kusimba vijisehemu vya korasi. Upachikaji wa hati hukokotolewa mapema na kuhifadhiwa katika faharasa ya FAISS kwa kutumia usanidi wa Flat kwa ajili ya usahihi wa juu zaidi wa upekuzi, ikisambazwa kwenye GPU nyingi kwa kutumia uwezo wa FAISS wa kugawanya GPU ili kuwezesha utafutaji sambamba wa ufanano. Kwa kila ulizo la utafutaji, tunarejesha hati 3 bora zilizo muhimu zaidi kwa mafunzo na makisio.

## A.3 Usanidi wa Msingi

Tunaelezea usanidi wa misingi ya modeli za thawabu zilizotumika katika majaribio yetu. Kwa Med-PRM, inayotumia uzalishaji jalizi kwa upekuzi tuli, tunaipa korasi sawa ya upekuzi, kisimbaji, na mpangilio wa top-k kama mfumo wetu ili kuhakikisha ulinganishaji unaodhibitiwa. MedS3 haiungi mkono uombaji wa zana za nje na kwa hivyo inatathminiwa bila jalizi la upekuzi. Kwa uchimbaji wa alama za uhakika na mipangilio ya vigezo vya juu vya makisio, tunafuata usanidi uliobainishwa katika uchapishaji asili wa kila msingi.

## A.4 Kiolezo cha Ingizo

Tunabuni kiolezo cha ingizo kilichoundwa kinachomwongoza mthibitishaji kupitia hoja za kimfumo kwa sintaksi dhahiri ya uanzishaji wa zana. Ingizo kamili linaonyeshwa katika Jedwali la 4.

## A.5 Maelezo ya Muundo wa Thawabu

Tunaeleza vipengele viwili vya thawabu vinavyotumika kwa mafunzo ya RL ya zamu nyingi ya mthibitishaji.

Jedwali la 4: Kiolezo cha ingizo.

p12-02.png

Thawabu ya Usahihi (R<sub>c</sub>). Kipengele hiki hupima kama uamuzi wa mthibitishaji unalingana na lebo ya ukweli-msingi. Acha q = (q, τ) iashirie ingizo la uthibitishaji na ℓ ∈ {0, 1} iwe lebo ya ukweli-msingi. Tunafafanua:

ambapo 1(·) ni kitendakazi kiashiria na extract(o) huchanganua uamuzi wa mwisho kutoka kwenye vitambulisho vya <answer> katika mwelekeo uliozalishwa o. Kimsingi, R<sub>c</sub> = 1 ikiwa uamuzi wa mthibitishaji ni sahihi, na R<sub>c</sub> = 0 vinginevyo.

p12-03.png

Thawabu ya Muundo (R<sub>f</sub>). Ili kuhakikisha matumizi ya zana ya kuaminika na matokeo yaliyopangwa, kithibitishaji kinatakiwa kufuata muundo ulioainishwa awali. Hasa, hatua za hoja lazima ziwekwe ndani ya vitambulisho vya  , hoja za utafutaji ndani ya vitambulisho vya <search>, na uamuzi wa mwisho ndani ya vitambulisho vya <answer>. Ili kukatisha tamaa matokeo duni, tunaadhibu zaidi matumizi ya tagi kupita kiasi. Hasa, R<sub>f</sub> = 1 ikiwa matokeo yanakidhi vizuizi vyote vya uumbizaji na yana si zaidi ya jozi 10 za tagi za <answer>; R<sub>f</sub> = 0.25 ikiwa matokeo ni sahihi lakini yanaonyesha ziada ya tagi; na R<sub>f</sub> = 0 vinginevyo.

Thawabu ya mwisho R inafafanuliwa kama zao la vipengele viwili:

p13-01.png

## B Majaribio ya Ziada

Tunawasilisha majaribio ya ziada yanayotathmini Med-TIV zaidi ya mpangilio wa maswali ya chaguo-nyingi yenye mwisho funge uliochunguzwa katika makala kuu. Majaribio haya yanatathmini uwezo wa kujumlisha wa mbinu yetu katika vipimo vinne vya tathmini vinavyosaidiana: uainishaji wa uthibitishaji wa moja kwa moja katika §B.1, utambuzi wa kimatibabu usio na mwisho funge katika §B.2 na utafiti wa uondoaji vipengele unaotenganisha michango ya RL na ujumuishaji wa zana katika §B.3.

## B.1 Uthibitishaji kama Uainishaji

Ingawa majaribio makuu yanatathmini vithibitishaji kwa njia isiyo ya moja kwa moja kupitia athari zao kwenye usahihi wa utafutaji wakati wa jaribio, tunatathmini moja kwa moja uwezo wa kila kithibitishaji kuainisha mifuatano ya hoja kama sahihi au isiyo sahihi. Kwa kila kigezo, tunatumia mifuatano sawa ya jenereta ya Qwen2.5-7B yenye sampuli 32 kwa kila swali na kuchukulia uthibitishaji kama kazi ya uainishaji jozi. Tunaripoti vipimo vinne vya uainishaji vikiwemo usahihi, F1 ya darasa la makosa (Err-F1), F1 ya darasa sahihi (Cor-F1) na F1 jumla (Mac-F1). Tunajumuisha uthibitishaji-binafsi wa Qwen2.5-7B (ambapo jenereta huhukumu ufuatiliaji wake yenyewe bila zana za nje) kama msingi wa ziada.

Jedwali la 5: Uthibitishaji kama utendaji wa uainishaji uliokokotwa wastani katika vigezo vinne: MedQA, MedMCQA, MMLU-Med, na MedXpertQA. Herufi nzito huonyesha matokeo bora kwa kila safu.

p13-02.png

Kama inavyoonyeshwa katika Jedwali la 5, Med-TIV inafikia utendaji wa juu zaidi katika vipimo vyote, ikiwa na usahihi wa wastani wa 71.94% na macro F1 ya 66.49%. Tofauti muhimu inajitokeza katika usawa kati ya utambuzi wa makosa na utambuzi wa ufuatiliaji sahihi. Med-PRM inafikia Err-F1 ya ushindani ya 66.40 lakini Cor-F1 ya chini sana ya 35.59, ikionyesha upendeleo mkubwa kuelekea kuainisha ufuatiliaji wote kama wenye makosa; hasa kwenye MedQA, ushabaha, kumbuko tambuzi, na F1 ya darasa sahihi vyote vinaanguka hadi 0%. Vivyo hivyo, MedS3 inaonyesha Cor-F1 ya 26.33 pekee, ikionyesha hali ileile ya kushindwa kwa kukataa kwa chaguo-msingi. Kinyume chake, Med-TIV inadumisha utendaji uliosawazishwa katika madarasa yote mawili, ikiwa na Err-F1 ya 66.31 na Cor-F1 ya 66.68, ikionyesha kwamba uthibitishaji uliojumuishwa na zana huwezesha tathmini ya kweli ya upambanuzi badala ya mkakati wa kukataa kwa chaguo-msingi. Msingi wa Qwen-Self, licha ya kutokuwa na ufikiaji wa zana za nje, unazishinda MedS3 na Med-PRM katika macro F1, ikipendekeza kwamba modeli hizi maalum za thawabu zinaweza kufaa kupita kiasi katika utambuzi wa makosa kwa gharama ya kutambua hoja halali.

## B.2 Utambuzi wa Kliniki wa Mwisho-Wazi

Ili kutathmini Med-TIV nje ya mipangilio ya chaguo-nyingi, tunafanya majaribio kwenye AgentClinic-MedQA (Schmidgall et al., 2024), kigezo cha vipimo 214 vya utambuzi wa kliniki wa mwisho-wazi vilivyotokana na hali za OSCE (Objective Structured Clinical Examination). Kila kisa kinawasilisha taarifa za kina za mgonjwa zikiwemo demografia, historia, matokeo ya uchunguzi wa kimwili, na matokeo ya vipimo, kikihitaji modeli itoe utambuzi wa namna huru badala ya kuchagua kutoka kwa chaguo zilizobainishwa awali.

Mpangilio. Tunachukua sampuli za mifuatano 32 ya hoja kwa kila kisa kutoka Qwen2.5-7B kwa kutumia ingizo lililopangwa linalochochea utabiri wa utambuzi. Tunatumia bora-kati-N kama mkakati wa utafutaji wakati wa jaribio kwa misingi yote ya modeli ya thawabu. Uthabiti-Binafsi hutumika kama msingi usio na RM. Utambuzi uliochaguliwa hutathminiwa na GPT-4o, ambao hufanya ulinganishaji wa semantiki wa kupitisha mara moja dhidi ya utambuzi wa kiwango cha dhahabu ili kubaini usahihi. Ili kuthibitisha tathmini hii ya kiotomatiki, mtaalamu mmoja wa kikoa aliweka lebo kwenye jozi 100 zilizochukuliwa kwa nasibu za utambuzi-uliobashiriwa/utambuzi-dhahabu kutoka AgentClinic-MedQA. Hukumu za GPT-4o zililingana na lebo za mtaalamu katika visa vyote 100. Upatanifu huu unalingana na hali finyu ya kazi ya kuhukumu, inayohitaji ulinganifu wa usawa wa kisemantiki kati ya utambuzi uliotabiriwa na ule bora badala ya tathmini huru ya ubora wa kikliniki.

Kama inavyoonyeshwa kwenye Kielelezo 5, Med-TIV inafikia usahihi wa juu zaidi wa 64.95% ikiwa na visa 139 vilivyotambuliwa kwa usahihi, ikizidi Self-Consistency kwa 63.55%, MedS3 kwa 63.55%, na Med-PRM kwa 61.21%. Kinachojulikana, Med-PRM inafanya vibaya hata ikilinganishwa na msingi wa Self-Consistency usio na kithibitishaji, ikidokeza kwamba upendeleo wa utambuzi wa makosa ulioonekana katika §B.1 unadhuru utendaji katika mazingira huru ambapo utambuzi sahihi lazima utambuliwe kikamilifu badala ya kukataliwa. Kinyume chake, uwezo wa uthibitishaji uliosawazishwa wa Med-TIV unahamishwa kwa ufanisi kwa kazi za utambuzi za muundo huru, ukionyesha kwamba manufaa ya uthibitishaji uliojumuishwa na zana yanaenea zaidi ya mazingira ya chaguo-nyingi yaliyofungwa yaliyochunguzwa katika makala kuu.

p14-01.png

Kielelezo 5: Usahihi wa utambuzi huru (%) kwenye AgentClinic-MedQA.

## B.3 Athari za RL na Ujumuishaji wa Zana

Ili kutenganisha michango ya kibinafsi ya kuimarisha mafunzo na ujumuishaji wa zana kwa utendaji wa jumla wa Med-TIV, tulifanya utafiti wa uondoaji vipengele ukilinganisha vibadala vitatu katika jenereta mbili tofauti: (i) modeli ya msingi bila mwongozo wa kithibitishaji, (ii) Med-TIV iliyofunzwa kwa RL lakini bila ufikiaji wa zana (RL-pekee), na (iii) mfumo kamili wa Med-TIV unaochanganya mafunzo ya RL na ujumuishaji wa zana (RL + Zana). Kwa lahaja ya RL-pekee, kithibitishaji hufunzwa kwa utaratibu uleule wa kurudia wa Dr.GRPO lakini injini ya utafutaji imezimwa wakati wa mafunzo na makisio, na hivyo kulazimisha kithibitishaji kutegemea tu maarifa ya kiparametrikia.

Jedwali la 6: Uondoaji vipengele kuhusu RL na ujumuishaji wa zana.

p14-02.png

p14-03.png

Jedwali la 7: Tathmini ya kiwango cha ushahidi kwenye mielekeo ya uthibitishaji ya MedQA.

Jedwali la 6 linaangazia manufaa mawili ya mfumo wetu katika jenereta mbili. Mafunzo ya RL huleta faida kuu, yakiongeza usahihi wa MedQA wa Qwen2.5-7B kwa 8.64%, yakithibitisha kwamba kithibitishaji hujumuisha kwa ufanisi mifumo ya hoja. Ujumuishaji wa zana hutoa ongezeko muhimu la pili, ukiinua zaidi usahihi hadi 70.54%. Mwelekeo sawa wa mkusanyiko unaonekana kwa AlphaMed-7B. Hii inaonyesha kwamba ingawa RL hutia nanga uthibitishaji wa kimantiki, urejeshaji unaobadilika ni muhimu kwa kutatua visa vya mipakani vinavyohitaji maarifa mengi zaidi ya kumbukumbu ya kiparameta ya modeli.

## B.4 Tathmini ya Kiwango cha Ushahidi

Usahihi wa QA wa kazi inayofuata pekee hauthibitishi moja kwa moja kama ushahidi uliorejeshwa unafaa au unatumika kwa uaminifu. Kwa hiyo, tunafanya tathmini ya kiwango cha ushahidi kwenye mielekeo 100 ya uthibitishaji yenye ushahidi iliyochaguliwa kwa nasibu kutoka MedQA. Kila mwelekeo uliochaguliwa una angalau ombi moja la utafutaji lenye ushahidi uliorejeshwa usio tupu. Kwa kila mwelekeo, mtaalamu mmoja wa kikoa hufafanua kwa mikono vigezo vinne vya jozi: upatanishi wa ulizo–dai, ufaafu wa ushahidi, utoshelevu wa ushahidi, na uungaji mkono wa uhakiki. Vigezo hivi hutathmini kama ulizo la utafutaji linalenga dai la kitabibu linalobishaniwa, kama ushahidi uliorejeshwa una taarifa inayofaa kwa dai hilo, kama ushahidi unatosha kuunga mkono au kukanusha dai hilo, na kama uhakiki wa kithibitishaji unaungwa mkono na ushahidi uliorejeshwa.

Kama inavyoonyeshwa katika Jedwali 7, maswali ya utafutaji ya Med-TIV yanaelekezwa mara kwa mara kwenye madai ya kitabibu yanayobishaniwa, na ushahidi uliorejeshwa kwa kawaida unafaa. Utoshelevu wa ushahidi na usaidizi wa uhakiki ni wa chini, ikionyesha kuwa matumizi ya ushahidi bado si kamilifu na kubainisha mielekeo thabiti ya kuboresha urejeshaji na uthibitishaji unaozingatia ushahidi.

Ili kutenga zaidi mchango wa maudhui yaliyorejeshwa, tunafanya uondoaji vipengele wa kuficha ushahidi kwa jozi. Kwa kila mwelekeo, tunaendesha uthibitishaji chini ya hali mbili: huku uchunguzi uliorejeshwa ukihifadhiwa na huku uchunguzi uliorejeshwa ukifichwa. Mfuatilio wa mgombea, hoja ya utafutaji, na pembejeo nyingine zote zinawekwa bila kubadilishwa. Kama inavyoonyeshwa katika Jedwali la 8, kuficha ushahidi uliorejeshwa kunapunguza usahihi wa uthibitishaji kutoka 72.2% hadi 47.1%, ikionyesha kuwa maudhui yaliyorejeshwa yanachangia moja kwa moja kwenye maamuzi ya kithibitishaji badala ya kutokea tu pamoja na uthibitishaji wenye mafanikio.

p15-01.png

Jedwali la 8: Uondoaji vipengele wa kuficha ushahidi kwa jozi. Mfuatilio wa mgombea, hoja ya utafutaji, na pembejeo nyingine zote zinawekwa bila kubadilishwa.

p15-02.png

Jedwali la 9: Ufanisi wa hoja upande wa kithibitishaji uliopimwa kwa kitokenishaji kinachofanana. Thamani za chini zinaonyesha hoja fupi iliyozalishwa ya kithibitishaji.

## B.5 Ufanisi wa Tokeni za Kithibitishaji

Ili kukamilisha uchanganuzi wa sampuli upande wa jenereta katika Kielelezo 3, tunapima urefu wa hoja inayozalishwa upande wa kithibitishaji kwenye seti ileile ya ufuatiliaji 3,200 wa uthibitishaji. Tunatumia kitokenishaji cha tiktoken cha OpenAI chenye cl100k_base kwa Med-PRM na Med-TIV. Kwa Med-PRM, tunahesabu matokeo kamili ya tathmini yaliyozalishwa. Kwa Med-TIV, tunahesabu tu vipashio msingi vya hoja vya kithibitishaji na tunaondoa vipashio msingi vilivyo ndani ya vipindi vya <search> na <information>.

Kama inavyoonyeshwa katika Jedwali 9, Med-TIV hutumia wastani wa asilimia 60.2 chini ya vipashio msingi vya hoja vilivyozalishwa na kithibitishaji kuliko Med-PRM. Uchanganuzi huu unapima urefu wa hoja iliyozalishwa badala ya jumla ya hesabu ya mwanzo hadi mwisho na haujumuishi muda wa kusubiri wa urejeshaji au mzigo wa mfumo wa urejeshaji. Hata hivyo, inaonyesha kwamba Med-TIV huzalisha vizazi vya hoja upande wa kithibitishaji vilivyo vifupi kwa kiasi kikubwa kuliko msingi wa modeli ya thawabu chini ya kitokenishaji na seti ya tathmini iliyoshirikiwa.

## C Vigezo na Misingi

## C.1 Vigezo vya Upimaji

Tunatathmini Med-TIV kwenye vigezo vinne vya upimaji vya hoja za kimatibabu vilivyoanzishwa na vyenye mwisho funge ambavyo kwa pamoja hutathmini uwezo wa uthibitishaji katika viwango tofauti vya ugumu na vikoa vidogo vya kimatibabu.

MedQA (Jin et al., 2021): Seti ya data ya maswali ya chaguo-nyingi yanayotokana na Mtihani wa Leseni ya Udaktari wa Marekani (USMLE), iliyoundwa kutathmini hoja za kimatibabu na ujumuishaji wa maarifa ya kimatibabu katika taaluma mbalimbali.

MedMCQA (Pal et al., 2022): Kigezo cha upimaji cha kiwango kikubwa chenye masomo mengi kinachotokana na mitihani ya kuingia vyuoni vya udaktari ya India (AIIMS na NEET-PG), kinachoshughulikia masomo 21 ya kimatibabu kwa msisitizo wa maarifa ya kimsingi na matumizi ya kimatibabu.

MMLU-Med (Hendrycks et al., 2020): Mkusanyiko wa vikundi vidogo vinavyohusiana na matibabu kutoka kigezo cha upimaji cha Massive Multitask Language Understanding, unaojumuisha anatomia, maarifa ya kimatibabu, biolojia ya chuo, udaktari wa chuo, jenetiki za kimatibabu, na udaktari wa kitaalamu.

MedXpertQA (Zuo et al., 2025): Kigezo cha upimaji cha kiwango cha mtaalamu kinachojumuisha maswali yenye changamoto yanayohitaji hoja za kimatibabu za hatua nyingi, utambuzi tofauti, na upangaji wa matibabu katika kiwango kinachotarajiwa kwa madaktari wanaofanya kazi.

## C.2 Misingi ya Ulinganisho

Tunalinganisha Med-TIV dhidi ya misingi ya kina inayojumuisha mifumo ya umiliki, modeli za madhumuni ya jumla, na mbinu maalum za kikoa.

## Modeli za Umiliki.

GPT-4o-mini (Hurst et al., 2024): Toleo fupi la GPT-4o la OpenAI lililoboreshwa kwa ufanisi huku likidumisha uwezo thabiti wa hoja katika kazi mbalimbali.

Gemini-2.0-Flash: Modeli ya multimodal ya Google yenye ufanisi, iliyobuniwa kwa ajili ya makisio ya haraka yenye utendaji shindani katika vipimo vinavyohitaji maarifa mengi.

## Modeli za Hoja za Jumla.

DeepSeek-R1 (Guo et al., 2025): Modeli ya hoja yenye vigezo 671B iliyofunzwa kwa RL, inayowakilisha mstari wa mbele wa sasa wa uwezo wa hoja wenye uzani wazi.

R1-Distill-Qwen / R1-Distill-Llama: Matoleo yaliyoyeyushwa ya DeepSeek-R1 katika mizani ya 7B na 8B mtawalia, yaliyoundwa kuhamisha uwezo wa hoja kwenye usanifu mdogo.

## Modeli za Msingi za Jumla.

Qwen2.5 (Qwen, 2025): Familia ya modeli za lugha zenye uzani wazi zenye uwezo thabiti wa lugha nyingi na hoja, iliyotathminiwa katika mizani ya vigezo 7B na 32B.

Llama3.1 (Grattafiori et al., 2024): Modeli msingi wa programu huria wa Meta inayoonyesha utendaji shindani katika vigezo mbalimbali, iliyotathminiwa katika mizani ya 8B.

## Modeli za Kikoa cha Tiba.

AlphaMed (Liu et al., 2025a): Modeli ya hoja za kimatibabu inayotumia RL pamoja na thawabu zinazotegemea kanuni ili kuimarisha hoja za kimatibabu bila kutegemea uyeyushaji kutoka kwa modeli kubwa zaidi.

UltraMedical (Zhang et al., 2024): Modeli maalumu ya kimatibabu inayochanganya urekebishaji wa maelekezo wa ubora wa juu kwenye korasi za kibayolojia zilizoratibiwa na uboreshaji wa upendeleo kwa ajili ya usahihi bora wa kimatibabu.

HuatuoGPT-o1 (Chen et al., 2024): Modeli ya hoja za kimatibabu inayojumuisha hoja za mnyororo wa mawazo pamoja na mifumo ya uthibitishaji wa ndani ili kuboresha usahihi wa utambuzi.

## Modeli za Thawabu za Kiafya.

MedS3 (Jiang et al., 2026a): Mfumo laini wa usimamizi wa mchakato wenye pande mbili uliojibadilisha kwa ajili ya hoja za kimatibabu ambao huzalisha ishara za mafunzo kupitia uboreshaji binafsi wa kurudia bila ufafanuzi wa nje.

Med-PRM (Yun et al., 2025): Modeli ya thawabu ya mchakato kwa ajili ya uthibitishaji wa hoja za kimatibabu ambayo hutoa usimamizi wa ngazi ya hatua kwa kutumia uzalishaji jalizi kwa upekuzi tuli pamoja na uthibitishaji unaotegemea mwongozo.

## D Uchambuzi wa kesi

Jedwali la 10 linawasilisha mfano kamili wa uthibitishaji unaoonyesha jinsi kithibitishaji kilichofunzwa kwa Med-TIV kinavyotambua makosa ya hoja kupitia urejeshaji wa ushahidi unaobadilika. Kesi hiyo inahusu mgonjwa mwenye saratani ya kibofu cha mkojo anayepata sumu ya masikio kufuatia tiba ya kemikali. Ufuatiliaji wa hoja wa jenereta unahusisha dalili kimakosa na taxanes kwa kuzingatia uhusiano wao unaojulikana na sumu ya masikio, na kuhitimisha kwa jibu (B). Hata hivyo, modeli inarejesha ushahidi unaothibitisha kuwa cisplatin—tiba ya kawaida ya neoadjuvant kwa saratani ya seli za mpito—ndicho kisababishi, na utaratibu wake unahusisha uunganishaji mtambuka wa DNA badala ya uthabiti kupita kiasi wa mikrotubuli. Kupitia utafutaji na hoja unaorudiwa, kithibitishaji kinatambua kosa kwa usahihi, kikionyesha thamani ya uimarishaji wa zana kwa kugundua makosa madogo ya hoja za kimatibabu.

Jedwali la 10: Onyesho kamili la uthibitishaji. Kwa kupewa tatizo la kimatibabu na ufuatiliaji wa hoja, kithibitishaji kinarejesha ushahidi husika na kutambua kwa usahihi kosa la hoja ndani ya ufuatiliaji huo.

p17-patch01.png
