> Machine translation (sw) of "Evaluating Robustness of LLMs to Typographical Noise in Yorùbá QA" by Paul Okewunmi, Favour James, Oluwadunsin Fajemila, https://aclanthology.org/2025.africanlp-1.29/, licensed Creative Commons Attribution 4.0 International (https://creativecommons.org/licenses/by/4.0/). Translation by Ernst van Gassen (Arktos AI Lab), made with open models (fix-deepseek-v4-pro, fix-qwen3.5-397b, glossary, madlad-7b, opus-mt, qwen3.6-27b); checked against the original by automated review, and sentences with errors were replaced by another open-model translation; not reviewed by a human; changes were made.

## Kupima Ustahimilivu wa LLM dhidi ya kelele za herufi katika Swali na Jibu la Yorùbá

Paul Okewunmi, Favour James, Oluwadunsin Fajemila

**Taasisi**  
Paul Okewunmi1,2*  
Favour James1,2  
Oluwadunsin Fajemila1,2  
1ML Collective  
2Obafemi Awolowo University  


## Muhtasari

Miundo ya akili unde zalishi inafikiwa hasa kupitia violesura vya mazungumzo, ambapo hoja za watumiaji mara nyingi huwa na makosa ya uchapaji. Ingawa mifumo hii inafanya kazi vizuri kwa Kiingereza, uimara wake dhidi ya ingizo lenye kelele katika lugha za rasilimali ndogo kama Yorùbá bado haujachunguzwa kwa kina. Kazi hii inachunguza kazi ya kuuliza na kujibu (QA) ya Yorùbá kwa kuanzisha kelele za uchapaji za sintetiki kwenye ingizo safi. Tunabuni mkakati wa kuingiza kelele kwa uwezekano unaoiga makosa halisi ya uchapaji ya binadamu. Katika majaribio yetu, kila herufi kwenye sentensi safi hubadilishwa kwa kujitegemea, na viwango vya kelele vinavyotoka 10% hadi 40%. Tunatathmini utendaji kwenye mifano mitatu imara ya lugha nyingi kwa kutumia vipimo viwili vinavyosaidiana: (1) BERTScore ya lugha nyingi ili kutathmini ufanano wa semantiki kati ya matokeo kwenye ingizo safi na yenye kelele, na (2) mbinu ya LLM-kama-hakimu, ambapo mfano bora unaoweza kushughulikia Kiyorùbá hupima ufasaha, ufahamu, na usahihi kwenye kiwango cha 1–5. Matokeo yanaonyesha kwamba wakati utendaji wa QA wa Kiingereza unapungua polepole, QA wa Yorùbá unapungua kwa kasi zaidi. Kwa kelele ya 40%, GPT-4o hupata upungufu wa zaidi ya 50% katika uwezo wa ufahamu, huku kukiwa na upungufu kama huo kwa Gemini 2.0 Flash na Claude 3.7 Sonnet. Tunamalizisha kwa mapendekezo ya mafunzo yanayojua kelele na viwango maalum vya Yorùbá yenye kelele ili kuongeza uthabiti wa LLM katika mazingira yenye rasilimali chache.

## 1 Utangulizi

Modeli Kubwa za Lugha (LLMs) zimebadilisha mazingira ya Uchakataji wa Lugha Asilia (NLP), kuwezesha hoja za hali ya juu na uwezo wa kujibu maswali (QA). Mifano hii inafanya kazi vizuri sana katika lugha zenye rasilimali nyingi kama vile Kiingereza, ambapo data ya mafunzo ya kina na mitambo ya kudhibiti kelele huongeza uthabiti. Hata hivyo, ufanisi wao katika lugha zenye rasilimali chache kama Yorùbá bado haujachunguzwa (Inuwa-Dutse, 2025).

p01-01.png

Picha 1: Mazungumzo ya juu yanawakilisha jibu sahihi, huku mazungumzo ya chini yakionyesha makosa kutokana na kelele za uandishi. Swali katika mfano wa chini lina aina nyingi za makosa, ambayo ni pamoja na ubadilishaji na uhamishaji. Kwa matokeo hayo, mfumo unashindwa kuelewa swali na kujibu kwa kuchanganyikiwa.

Changamoto muhimu inayothiri uimilifu wa LLM ni utegemezi wa mabadiliko ya ingizo. Makosa madogo ya uchapaji, kama vile herufi zilizopuuzwa au alama za sauti zilizowekwa vibaya, zinaweza kupunguza sana utendaji wa mfano. Utafiti wa awali (Moradi na Samwald, 2021; Vaibhav et al., 2019) umechambua jambo hili katika kazi za QA za Kiingereza, ikionyesha jinsi upotoshaji mdogo unavyopotosha mifano. Hata hivyo, kidogo kinajulikana kuhusu athari zake katika Yorùbá, lugha ya toni inayotegemea sana alama za diacritiki kuwasilisha maana. Alama za diacritiki zilizowekwa vibaya au zilizoachwa zinaweza kubadilisha maneno kabisa—k.m., "Ògún" (mungu) dhidi ya "ogun" (vita) dhidi ya "ogún" (ishirini), ikionyesha hatari kubwa zaidi ya kutafsiriwa vibaya (Jimoh et al., 2025).

Licha ya umuhimu wa kiisimu wa alama za matamshi, maandishi ya Kiyorùbá mara nyingi huandikwa bila alama hizo katika vyombo vya habari vya kielektroniki, mara nyingi kutokana na vikwazo vya kibodi au tabia za mtumiaji, na kusababisha hasara kubwa ya habari (Jimoh et al., 2025). Kama inavyoonyeshwa katika Kielelezo 1, upotoshaji wa kichapa unaweza kusababisha tafsiri potofu zinazoathiri utendaji wa modeli katika kazi za QA. LLM zilizofunzwa hasa kwa lugha zenye rasilimali nyingi zinaweza kutatizika na mienendo hii, na kusababisha swali muhimu: Je, LLM zinashughulikia makosa ya uchapaji katika kujibu maswali ya Yorùbá vizuri kwa kiwango gani?

Kushughulikia maandishi yenye kelele ni muhimu kwa matumizi ya ulimwengu halisi, hasa katika mazingira yenye lugha nyingi. Ingawa mabadiliko ya makosa ya uandishi na mashambulizi ya kiadui yamechunguzwa kwa kina katika Kiingereza, tathmini za kimfumo kwa Kiyorùbá hazipo—licha ya lugha hiyo kuzungumzwa na zaidi ya watu milioni 40. Kuelewa jinsi LLM zinavyoshughulikia ingizo la Yorùbá lenye kelele ni muhimu kwa kuboresha uaminifu wao katika mazingira mbalimbali ya lugha.

Ili kushughulikia pengo hili, tunajenga seti ya data ya Yorùbá QA iliyodhibitiwa yenye kelele za kichapishaji za kisanisi kwa kutumia mbinu ya uigaji wa kelele wa uwezekano. Herufi katika sentensi safi hubadilishwa kwa kujitegemea katika viwango vya kelele kuanzia 10% hadi 40%, na kusababisha makosa kama vile uingizaji, ubadilishaji, na ugeuzaji nafasi (kubadilishana) kulingana na ukaribu wa kibodi. Pia tunachunguza tofauti ambapo aina za makosa huchaguliwa kwa bahati nasibu, ikijumuisha mabadiliko ya leet (mfano, 'e' → '3', 'o' → '0','s' → '$')(Zhang et al., 2022). Majibu ya mfano kwa ingizo lenye kelele yanatathminiwa dhidi ya maandishi safi kwa kutumia vipimo vya mfanano wa semantiki kama vile BERTScore (Zhang et al., 2020) na mfumo wa tathmini wa LLM-as-judge (Zheng et al., 2023).

Mchango wetu ni kama ifuatavyo:

1. Tunapendekeza mbinu ya uwezekano ya kuzalisha kelele inayoiga makosa ya kibinadamu ya uchapaji katika Kiyorùbá.

2. Sisi hutathmini kwa utaratibu athari ya kelele ya makosa ya uandishi juu ya utendaji wa QA katika lugha ya Yorùbá kwa kutumia GPT-4o, Gemini 2.0 Flash na Claude 3.7 Sonnet.

3. Tunatoa ufahamu wa kuelekeza mafunzo yanayojua kelele, kutengeneza seti za data za tathmini, na kuweka viwango vya kurejelea kwa kutathmini uthabiti wa herufi katika NLP ya Yorùbá.

## 2 Kazi Zinazohusiana

Kutokana na ongezeko la kuenea kwa mifano ya lugha ya mazungumzo inayowezesha mwingiliano wa maandishi kati ya watumiaji na mifano ya lugha, tafiti kadhaa zimechunguza jinsi makosa ya uchapaji yanayotokana na watumiaji yanavyoathiri utendaji wa mifano. Utafiti wa awali umetumia seti za data zenye kelele zilizotengenezwa kwa njia bandia zilizoundwa kupitia mbinu mbalimbali za kuigiza (Kumar et al., 2020; Cai et al., 2022). Hasa, tafiti hizi zilianzisha kelele kwa kubadilisha kwa nasibu asilimia ya herufi kulingana na ukaribu ndani ya mpangilio wa kibodi ya QWERTY, kwa ufanisi kuiga makosa ya kawaida ya uandishi yanayokumbana katika mwingiliano wa ulimwengu halisi.

Hata hivyo, sehemu kubwa ya utafiti huu umelenga hasa katika mazingira ya lugha moja, hasa Kiingereza, bila kuzingatia tathmini ya mifano ya lugha nyingi kwa kutumia matukio mbalimbali ya mtihani wa lugha nyingi (Moradi na Samwald, 2021; Wang et al., 2023). Kwa sababu hiyo, uchunguzi kuhusu kelele za maandishi umehusu sana muktadha wa lugha ya Kiingereza. Licha ya utendaji wa kuvutia wa mifano mikubwa ya lugha nyingi katika kazi na lugha mbalimbali, ufanisi wao unapungua sana unapotumika kwa lugha nyingine isipokuwa Kiingereza, hasa lugha zenye rasilimali chache (Etxaniz et al., 2023).

Zaidi ya hayo, maandiko yaliyopo yamechunguza hasa mifano inayotegemea transfoma kama vile BERT, ikipendekeza pengo la utafiti kuhusu mifano ya lugha iliyoenea hivi karibuni (Cooper Stickland et al., 2023). Tafiti za awali zilionyesha uthabiti wa modeli kama vile BERT, XLM-Roberta, na XLNet dhidi ya kelele ya maandishi, zikibainisha utendaji wao unaostahili pongezi licha ya ukubwa wao mdogo kiasi, kwa kawaida chini ya bilioni 0.3 za vigezo. Hii inaashiria tofauti wazi na LLM za kisasa, ambazo mara nyingi huwa na idadi ya vigezo katika bilioni, ikisisitiza hitaji la uchunguzi zaidi kuhusu uimilifu wao dhidi ya ingizo lenye kelele.

Utafiti huu unashughulikia pengo kati ya LLM za kisasa zinazotegemea mazungumzo na makosa halisi ya uchapaji yanayotazamiwa katika matumizi ya vitendo. Inachunguza uimara wa mifano ya lugha kubwa yenye uwezo wa lugha nyingi, hasa kwa kutumia seti za data za Yorùbá za ulimwengu halisi.

p03-01.png

Jedwali 1: Maandishi ya Yorùbá yenye aina tofauti za makosa.

## 3 Mbinu

## 3.1 Aina za Makosa ya Uchapaji

Ili kuiga kwa ufanisi mwingiliano wa mtumiaji wa ulimwengu halisi, tunalenga kubadilisha maneno kwa njia ambazo zinaonyesha makosa ya kawaida ya kuandika yaliyofanywa wakati wa mazungumzo ya chatbot na LLMs. Ili kutathmini athari zake, tunawasilisha makundi manne makuu ya makosa ya uandishi kwa kutumia mbinu ya uigaji wa uwezekano:

Hitilafu za Uingizaji: Herufi ya ziada, iwe sawa na ile iliyokusudiwa (kuandika mara mbili) au kitufe kinachofuatana kwenye kibodi cha QWERTY, huingizwa mara moja baada ya herufi asilia. Hii inafanana na kubonyeza vitufe kwa bahati mbaya ambavyo ni ya kawaida wakati wa kuandika kwa kasi.

Hitilafu za Kubadilisha: Herufi inayokusudiwa hubadilishwa na kitufe kinachokaribia kulingana na mpangilio wa QWERTY, ikifanya kama herufi zilizochanganyikiwa wakati wa uandishi.

Hitilafu za Ubadilishaji (Kubadilishana): Herufi mbili zinazofuatana hubadilishana nafasi, zikifanana na makosa ya kawaida ya vidole ambapo waandishi kwa bahati mbaya hubadilisha mpangilio wa herufi mbili zinazokaribiana.

Makosa ya Nasibu: Mchanganyiko wa kuongeza, kubadilisha, kubadilishana, na kubadilisha herufi kuwa alama (makosa ya leetspeak, k.m., kubadilisha 'e' kuwa '3', 'o' kuwa '0') hutumika. Kategoria hii ya makosa mchanganyiko inafafanua kwa karibu makosa ya uandishi usio na muundo katika ulimwengu halisi.

Aina hizi za makosa kwa pamoja zinawakilisha makosa halisi ambayo yanaweza kuathiri sana utendaji wa mifano ya lugha, hasa katika muktadha wa lugha nyeti kama vile swali la Yorùbá na kazi za kujibu. Jedwali 1 linaonyesha mifano ya makosa haya kwenye sentensi.

## 3.2 Mkakati wa Kuingiza kelele

Ili kutathmini kwa usahihi athari za makosa ya uchapaji, tunatumia njia ya uingizaji wa kelele ya uwezekano. Kwa kutumia mfuatano safi wa maandishi wenye urefu N, tunaingiza makosa kwa kiwango kilichobainishwa p, tukibadilisha sehemu ya herufi ili kufanya uigaji wa makosa ya uandishi yanayotokea katika ulimwengu halisi.

Idadi ya herufi zilizobadilishwa, N<sub>e</sub>, inatambuliwa kama:

p03-02.png

ambapo p ni kiwango cha makosa (k.m., 10%, 20%, 40%).

Kwa kila nafasi ya herufi iliyochaguliwa, moja ya aina za makosa zilizoelezwa hapo awali hutumika. Aina ya kosa ama imeamuliwa kimbele (kwa majaribio yaliyodhibitiwa) ama imechaguliwa kwa njia isiyo ya utaratibu ili ibadilike zaidi.

Mchakato wa kuingiza kelele unafuata hatua hizi:

1. Uchanganuzi wa Maandishi: Maandishi ya pembejeo hugawanywa katika herufi mojamoja huku nafasi zikihifadhiwa.

2. Uingizaji wa Makosa: Sehemu ya nasibu ya herufi, inayobainishwa na N<sub>e</sub>, inachaguliwa, na aina ya kosa inatumika.

3. Ujenzi Upya wa Maandishi: Mfuatano uliobadilishwa unajengwa upya, kuhakikisha kuwa nafasi na mipaka ya maneno yanabaki kamili.

Kwa kuwa uteuzi wa herufi zitakazobadilishwa unafanywa kwa nasibu kwa usawa, kila herufi katika maandishi ina uwezekano sawa wa kuchaguliwa kwa ubadilishaji. Uwezekano kwamba herufi maalum x<sub>i</sub> inachaguliwa kwa mabadiliko ni:

p03-03.png

Hii ina maana kwamba kila herufi ina uwezekano wa kujitegemea p wa kubadilishwa, bila kujali nafasi yake katika mlolongo. Mchakato wa jumla umeelezewa zaidi katika Kanuni ya 1.

Algorithm 1 Udungaji wa Makosa ya Uchapaji kwa Uwezekano

p04-01.png

## 4 Uchunguzi

## 4.1 Seti ya Data

Seti ya data iliyotumika katika utafiti huu inajumuisha jozi 50 za Yorùbá QA, zilizochaguliwa kwa makini ili kuhakikisha usawa kati ya maswali maalum ya kitamaduni na maswali ya maarifa ya jumla. Maswali ya kipekee ya kitamaduni yanazingatia mada zilizokita mizizi katika mila, lugha, na historia za Kiyorùbá, wakati maswali ya maarifa ya jumla yanafunika ukweli unaojulikana sana ambao haufungwi na muktadha wowote maalum wa kitamaduni. Urefu wa wastani wa swali ni takriban maneno 15.

Kila swali katika seti ya data limetengenezwa ili kuhamasisha majibu ya kina badala ya majibu ya neno moja. Uchaguzi huu wa muundo unahakikisha kwamba tathmini haitegemei mechi halisi bali uwezo wa LLM wa kuelewa swali na kuzalisha jibu sahihi na linalofaa kwa muktadha.

## 4.2 Kuzalisha Vibadala vya Kelele kutoka kwenye Seti ya Data

Ili kutathmini athari za kelele za tipografia kwenye Yorùbá QA, tunaingiza kelele iliyodhibitiwa ili kuunda tofauti za maswali safi katika seti ya data. Kwa kila swali, tunaingiza makosa ya tipografia kwa viwango vilivyobainishwa. Kila swali hurekebishwa kulingana na aina nne za makosa, kukiwa na viwango vya makosa kuanzia asilimia 10 hadi 40 katika visa vya asilimia 10. Masafa haya yanahakikisha kwamba tunanasa wigo wa makosa ya ulimwengu halisi, kuanzia makosa madogo ya uchapaji hadi upotoshaji mkali zaidi. Kuongeza kelele zaidi ya kizingiti hiki kunaweza kusababisha sentensi zisizo asili, na kufanya tathmini kuwa na maana kidogo.

Ili kuzingatia tofauti, tunazalisha tofauti tatu tofauti kwa kila aina ya makosa katika kila kiwango cha kelele, kuhakikisha kuwa sehemu tofauti za herufi zinathiriwa. Hii inasababisha jumla ya:

p04-02.png

matoleo yenye kelele kwa kila sentensi. Kwa kuwa tuna sentensi 50 katika data zetu, tunaishia kwa jumla:

p04-03.png

sentensi, ikiruhusu tathmini mbalimbali ya uthabiti wa mfano.

Kuwa na mabadiliko mengi kwa sentensi moja huongeza kina na uaminifu wa tathmini. Kwanza, hutoa tathmini kamili ya jinsi aina na viwango tofauti vya kelele zinavyoathiri utendaji wa mfano. Zaidi ya hayo, kwa kuzalisha mabadiliko mengi katika kiwango kimoja cha kelele, tunahakikisha kuwa matokeo ya tathmini hayategemei uchaguzi maalum wa herufi, kupunguza tofauti na kuboresha umuhimu wa takwimu. Hatimaye, mbinu hii inaonyesha kwa karibu makosa ya kuandika katika ulimwengu halisi, kwa sababu watumiaji mara chache hufanya makosa sawa katika mtindo uliowekwa.

## 4.3 Modeli

Kila tofauti yenye kelele ya seti ya data inaingizwa katika mifano kwa kutumia ingizo la mfumo lilelile ili kuhakikisha uthabiti katika tathmini zote. Ingizo hilo linaelekeza mifumo kikamilifu kuweka kikomo cha majibu kwa upeo wa maneno 25, likisawazisha ufanisi wa kikompyuta na umuhimu wa majibu.

Ili kulazimisha matokeo ya kuamua, tuliweka jotoridi kuwa 0, na kuhakikisha muundo thabiti wa majibu kwa kila ingizo. Majibu yaliyozalishwa yanarekodiwa kwa ajili ya tathmini zaidi, kuruhusu kulinganisha moja kwa moja kati ya mabadiliko safi na ya kelele ya pembejeo.

## 4.4 Mchakato wa Tathmini

Tunapitisha maswali safi kwa mifano, tukitumia matokeo yaliyorudishwa na wao kama kiwango cha dhahabu kwa kulinganisha. Kisha, tunaingiza kelele za tipografia na kulinganisha majibu ya mifano na yale yanayotokana na ingizo safi ili kupima upungufu wa utendaji.

p05-01.png

Jedwali 2: Utendaji wa Mfumo Kulingana na Viwango vya Makosa: Ufasaha, Uelewa, Usahihi, Kiwango cha Kukataa, na BERTScore

## 4.4.1 Vipimo vya Kupima Ustahimilivu

BERTScore kwa Ufanano wa Semantiki: Ili kutathmini jinsi kelele za tipografia zinavyoathiri majibu, tunahesabu BERTScore kati ya matokeo ya mfano kwa ingizo safi na yenye kelele. Tofauti na BLEU (Papineni et al., 2002), ambayo inategemea n-gramu, BERTScore inatumia upachikaji wa muktadha kutoka kwa mifano iliyofunzwa awali kupima ufanano wa semantiki.

Hata hivyo, ufanisi wa BERTScore kwa Kiyorùbá unazuiwa na ubora duni wa upachikaji wake wa lugha katika mifano ya lugha nyingi, kwani lugha zenye rasilimali chache mara nyingi hukosa data zoezi za kutosha kwa uwakilishi imara. Kwa matokeo hayo, ingawa inaweza kupima mfanano, mara nyingi hufeli kuonyesha jinsi sentensi mbili za Yorùbá zinavyotofautiana kweli, na kuhitaji njia za ziada za tathmini.

Tathmini ya LLM-kama-Jaji: Kutokana na upungufu wa BERTScore, tunatumia mbinu ya LLM-kama-Jaji, kwa kutumia Gemini 2.0 Flash ya Google kwa tathmini ya binadamu. Njia hii hutathmini kama vielelezo vinadumisha uelewa wenye maana licha ya kelele. Ingizo la mfumo lililotolewa kwa LLM inayofanya kazi kama mhakimu linaonyeshwa katika Kiambatisho B.

Mchakato wa tathmini unafuata hatua hizi:

1. Swali lililosafishwa na jozi ya jibu lenye kelele huingizwa kwenye mfano.

2. Mfano huo unapima alama za jibu, kwa kuzingatia yafuatayo:

Ufasaha: Usahihi wa kisarufi na uasilia.

Ufahamu: Ufahamu wa swali.

Usahihi: Ukweli wa jibu.

3. Mfano huo pia huainisha miitikio kama vile:

jaribio halali katika kujibu swali.

Kukataa au kushindwa kuelewa, ikiwa ni pamoja na majibu kama vile: "Mo nílò àlàyé síwájú sí" ("Nahitaji ufafanuzi zaidi.") au "Èmi kò lè dáhùn ìbéèrè yìí." ("Siwezi kutoa jibu.").

Hii hutusaidia kuhesabu kiwango cha kukataa:

p05-02.png

Kwa kulinganisha BERTScore na tathmini ya LLM, twapata kadirio la kina zaidi la maonyesho ya kimitindo, tukinasa ufanano wa semantic na uamuzi unaofanana na wa binadamu katika viwango tofauti - tofauti vya kelele za kifasihi.

## 5 Matokeo na Uchunguzi

Tarehe 2 yatoa matokeo makuu juu ya athari za viwango tofauti - tofauti vya kelele za kifaduro katika jopo la Yorăbá kwenye LLM, kwa kutumia vipimo tofauti - tofauti kuvuka violezo hivyo vitatu.

## 5.1 Mwelekeo wa Jumla wa Utendaji

Matokeo yanaonyesha kwamba kelele za kiuhariri huathiri sana ufahamu na usahihi inapozidi asilimia 20 - mifano yote inaonyesha ugumu unaolingana katika kutoa maana kutoka kwa pembejeo zinazozidi kupotoshwa. Ufasaha unasalia thabiti kwa kiasi katika mifano yote, ikionyesha kwamba ingawa mifano bado inaweza kuzalisha sentensi zilizoundwa vizuri, mara nyingi hutafsiri vibaya viingilio vya kelele au katika visa vingine husema tu kwamba hawawezi kujibu au wanahitaji habari zaidi katika sentensi iliyoandikwa vizuri. Vilevile, kiwango cha kukataa huongezeka kwa kiasi kikubwa baada ya kiwango cha kelele cha 20%, ikionyesha kwamba mifano hukataa kujibu kama kelele inaongezeka. Hii inapendekeza kuwa, baada ya kizingiti fulani, mifumo inaweka kipaumbele kwa kuepuka majibu yasiyo sahihi kuliko kujaribu kujibu kulingana na ingizo isiyo na uhakika.

p06-01.png

Kielelezo 2: Tathmini ya LLM-kama-Jaji ya Ufasaha, Ufahamu, na Usahihi Katika Viwango vya Makosa

p06-02.png

Kielelezo 3: Tathmini ya BERTScore (F1) Kwenye Viwango vya Makosa na Aina za Makosa

## 5.2 Aina gani ya makosa ina athari kubwa zaidi kwenye utendaji?

Aina tofauti za makosa huathiri utendaji kwa njia tofauti, kama inavyoonekana katika Kielelezo 3. Kutoka kwenye grafu, tunaona kuwa makosa ya kuongeza yanapata kelele ndogo, lakini hayapunguzi uelewa kwa kiasi kikubwa. Kinyume cha hilo, makosa ya badala husababisha upungufu mkubwa zaidi, kwa kuwa yanabadili muundo wa neno. Makosa ya nasibu na kubadilishana yalitoa matokeo mchanganyiko, lakini yafuata mwelekeo wa jumla wa kushuka.

## 5.3 Ni modeli gani ambayo ni thabiti zaidi?

Hakuna mfano mmoja unaotoka kuwa thabiti zaidi, badala yake kila mmoja unaonyesha mienendo fulani ya kipekee. Kwa mfano, katika Jedwali 2, tunaona kuwa katika viwango vya juu vya kelele (30-40%), GPT-4o huwa inajaribu kujibu swali hata wakati uelewa ni wa chini sana, lakini Gemini huwa inajaribu kuwa salama kwa kukanusha kutoa jibu. Kutoka Kielelezo 2, tunaweza kuona kuwa claude inafanya kazi vizuri kidogo katika uelewa kuliko GPT-4o katika viwango vya kelele vya chini (10-20%) lakini inapungua kwa kasi zaidi katika viwango vya juu vya kelele. Gemini inadumisha uthabiti wa juu zaidi katika ufasaha, lakini usahihi wake na uelewa hupungua kwa kiasi kikubwa katika kelele za 30% na zaidi.

## 5.4 Ni aina gani ya utendaji tunaona kwa Kiingereza

Uchanganuzi kama huo ulifanywa katika tafsiri za Kiingereza za Yorăbá kwa kutumia mbinu ileile ya kujidunga sindano kwa makosa, ukionyesha tofauti kubwa katika uthabiti wa kigezo. Ingawa uelewa wa Kiyorùbá unashuka kwa haraka kadiri viwango vya kelele vinavyoongezeka, kama ilivyotarajiwa, Kiingereza kinabaki na alama za usahihi na uelewa za juu, hii inaonyeshwa katika Kiambatisho A. Hii inaonyesha zaidi ukweli kwamba LLMs zina ujasiri mkubwa zaidi dhidi ya kelele za herufi katika Kiingereza kutokana na wigo mkubwa wa data ya mafunzo na ujuzi wa mabadiliko ya maandishi yenye kelele katika lugha zenye rasilimali nyingi.

## 6 Hitimisho

Utafiti huu unaangazia changamoto muhimu ya kudumisha uthabiti katika LLMs chini ya kelele za uchapaji ndani ya lugha zenye rasilimali chache, ukizingatia hasa Yorùbá, lugha ya toni inayohusika sana na nuances za tahajia kama vile alama za matamshi. Matokeo ya majaribio yetu yanasisitiza udhaifu wa mifano ya hali ya juu (GPT-4 Omni, Gemini 2.0 Flash, na Claude 3.7 Sonnet) kwa makosa ya uchapaji katika kazi za Yorùbá QA. Matokeo haya yanaangazia hitaji la dharura la mafunzo yanayotambua kelele, yakisisitiza uthabiti wa uchapaji, hasa kwa lugha zenye rasilimali chache kama Yorùbá. Tunapendekeza kuundwa kwa viwango maalum vya swali na jibu vya Yorùbá vilivyo na kelele na mikakati ya mafunzo yanayojua kelele ili kuboresha uimara wa ulimwengu halisi wa LLMs za lugha nyingi.

## Mapungufu

Utafiti wetu una vikwazo kadhaa ambavyo tafiti za baadaye zinaweza kushughulikia. Kwanza, matumizi ya makosa ya kisanaa ya uandishi yanaweza kushindwa kabisa kukamata utata na utofauti wa makosa halisi ya uandishi yanayotokana na mtumiaji. Kukusanya data halisi yenye kelele ya Yorùbá ingaboresha uhalali wa ikolojia na uwezekano wa kutumia matokeo. Zaidi ya hayo, ingawa seti ya data inapanuka hadi sampuli 2400 kutoka kwenye seti ya awali ya jozi 50 za QA, kujumuisha jozi zaidi za QA kunaweza kuongeza uwezo wa kutumika kwa hali mbalimbali na tathmini za uthabiti. Zaidi ya hayo, vipimo bora vya ulinganifu wa semantiki vilivyotengenezwa mahsusi kwa ajili ya Yorùbá vinapaswa kuendelezwa, kutokana na vikwazo vya BERTScore ya lugha nyingi. Mwisho, tathmini tena ya mara kwa mara kwa kutumia LLMs zilizosasishwa inahitajika ili kuakisi maendeleo endelevu katika uthabiti wa mfano.

## Shukrani

Tunapenda kumshukuru Abraham Owodunni, ambaye wazo lake la awali lilichochea shauku iliyopelekea utafiti huu. Mwongozo wake katika kuboresha swali la utafiti na kuthibitisha mawazo makuu ulikuwa wenye thamani sana. Pia nathamini msaada wa jumuiya ya MLC Nigeria ya watafiti wenye kujitegemea, ambao kitia-moyo na ufahamu wao ulichangia katika kipindi chote cha utafiti.

## Maelezo

* Mwandishi mwenye uhusiano.

## Marejeo

Shanqing Cai, Subhashini Venugopalan, Katrin Tomanek, Ajit Narayanan, Meredith Morris, and Michael Brenner. 2022. Context-aware abbreviation expansion using large language models. In Proceedings of the 2022 Conference of the North American Chapter of the Association for Computational Linguistics: Human Language Technologies, pages 1261–1275, Seattle, United States. Association for Computational Linguistics.

Asa Cooper Stickland, Sailik Sengupta, Jason Krone, Saab Mansour, and He He. 2023. Robustification of multilingual language models to real-world noise in crosslingual zero-shot settings with robust contrastive pretraining. In Proceedings of the 17th Conference of the European Chapter of the Association for Computational Linguistics, pages 1375–1391, Dubrovnik, Croatia. Association for Computational Linguistics.

Julen Etxaniz, Gorka Azkune, Aitor Soroa, Oier Lopez de Lacalle, and Mikel Artetxe. 2023. Do multilingual language models think better in english? Preprint, arXiv:2308.01223.

Isa Inuwa-Dutse. 2025. Naijanlp: A survey of nigerian low-resource languages. Preprint, arXiv:2502.19784.

Toheeb A. Jimoh, Tabea De Wille, and Nikola S. Nikolov. 2025. Bridging gaps in natural language processing for yorùbá: A systematic review of a decade of progress and prospects. Preprint, arXiv:2502.17364.

Ankit Kumar, Piyush Makhija, and Anuj Gupta. 2020. Noisy text data: Achilles' heel of bert. Preprint, arXiv:2003.12932.

Milad Moradi and Matthias Samwald. 2021. Evaluating the robustness of neural language models to input perturbations. In Proceedings of the 2021 Conference on Empirical Methods in Natural Language Processing, pages 1558–1570, Online and Punta Cana, Dominican Republic. Association for Computational Linguistics.

Kishore Papineni, Salim Roukos, Todd Ward, and Wei-Jing Zhu. 2002. Bleu: a method for automatic evaluation of machine translation. In Proceedings of the 40th Annual Meeting of the Association for Computational Linguistics, pages 311–318, Philadelphia, Pennsylvania, USA. Association for Computational Linguistics.

Vaibhav Vaibhav, Sumeet Singh, Craig Stewart, and Graham Neubig. 2019. Improving robustness of machine translation with synthetic noise. In Proceedings of the 2019 Conference of the North American Chapter of the Association for Computational Linguistics: Human Language Technologies, Volume 1 (Long and Short Papers), pages 1916–1920, Minneapolis, Minnesota. Association for Computational Linguistics.

Haoyu Wang, Guozheng Ma, Cong Yu, Ning Gui, Linrui Zhang, Zhiqi Huang, Suwei Ma, Yongzhe Chang, Sen Zhang, Li Shen, Xueqian Wang, Peilin Zhao, and Dacheng Tao. 2023. Are large language models really robust to word-level perturbations? Preprint, arXiv:2309.11166.

Tianyi Zhang, Varsha Kishore, Felix Wu, Kilian Q. Weinberger, and Yoav Artzi. 2020. Bertscore: Evaluating text generation with bert. Preprint, arXiv:1904.09675.

Yunxiang Zhang, Liangming Pan, Samson Tan, and Min-Yen Kan. 2022. Interpreting the robustness of neural NLP models to textual perturbations. In Findings of the Association for Computational Linguistics: ACL 2022, pages 3993–4007, Dublin, Ireland. Association for Computational Linguistics.

Lianmin Zheng, Wei-Lin Chiang, Ying Sheng, Siyuan Zhuang, Zhanghao Wu, Yonghao Zhuang, Zi Lin, Zhuohan Li, Dacheng Li, Eric Xing, Hao Zhang, Joseph E Gonzalez, and Ion Stoica. 2023. Judging llm-as-a-judge with mt-bench and chatbot arena. In Advances in Neural Information Processing Systems, volume 36, pages 46595–46623. Curran Associates, Inc.

## Utendaji wa Mfano kwenye Maswali ya Kiingereza Yaliyotafsiriwa

p08-01.png

Kielelezo 4: Tathmini ya Gemini 2.0 ya Uelewa na Usahihi Kwa Viwango vya Makosa

## B Maagizo ya Mfumo kwa Tathmini ya LLM-kama-Hakimu

p08-patch01.png
