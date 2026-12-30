> Machine translation (sw) of "CURE-Med: Curriculum-Informed Reinforcement Learning for Multilingual Medical Reasoning" by Eric Onyame, Akash Ghosh, Subhadip Baidya, Sriparna Saha, Xiuying Chen, Chirag Agarwal, https://aclanthology.org/2026.acl-long.1416/, licensed Creative Commons Attribution 4.0 International (https://creativecommons.org/licenses/by/4.0/). Translation by Ernst van Gassen (Arktos AI Lab), made with open models (fix-deepseek-v4-pro, fix-qwen3.5-397b, glossary, madlad-7b, qwen3.6-27b, rescue-deepseek-v4-pro); checked against the original by automated review, and sentences with errors were replaced by another open-model translation; not reviewed by a human; changes were made.

## CURE-MED: Kuimarisha Mafunzo kwa Kufuata Mtaala kwa Hoja za Kitiba za Lugha Nyingi

Eric Onyame, Akash Ghosh, Subhadip Baidya, Sriparna Saha, Xiuying Chen, Chirag Agarwal

**Taasisi**  
Eric Onyame1∗  
Akash Ghosh2∗  
Subhadip Baidya3  
Sriparna Saha2  
Xiuying Chen4  
Chirag Agarwal1  
University of Virginia1  
Indian Institute of Technology Patna2  
Indian Institute of Technology Kanpur3  
MBZUAI4

## Muhtasari

Ingawa modeli kubwa za lugha (LLM) zimeonyesha kufanya vizuri katika hoja za hisabati na akili ya kawaida za lugha moja, bado hazitegemeki kwa matumizi ya hoja za kitiba za lugha nyingi, jambo linalozuia utumiaji wake katika mazingira ya huduma za afya ya lugha nyingi. Tunashughulikia hili kwa kwanza kutambulisha CUREMED-BENCH, seti ya data ya hoja za kitiba ya lugha nyingi ya ubora wa juu yenye maswali ya hoja wazi yenye jibu moja linaloweza kuthibitishwa, inayojumuisha lugha kumi na tatu, ikijumuisha lugha zisizowakilishwa vya kutosha kama vile Kiamhari, Kiyoruba, na Kiswahili. Kwa kujenga juu ya seti hii ya data, tunapendekeza CURE-MED, mfumo wa kuimarisha mafunzo kwa kufuata mtaala unaojumuisha uboreshaji unaosimamiwa unaozingatia ubadilishaji msimbo na uboreshaji wa Sera ya Kundi Linganishi ili kuboresha kwa pamoja usahihi wa kimantiki na uthabiti wa lugha. Katika lugha kumi na tatu, mbinu yetu inazidi mara kwa mara viwango vikali vya msingi na inaongeza ufanisi, ikifikia uthabiti wa lugha wa 85.21% na usahihi wa kimantiki wa 54.35% kwa vigezo vya 7B, na uthabiti wa lugha wa 94.96% na usahihi wa kimantiki wa 70.04% kwa vigezo vya 32B. Matokeo haya yanaunga mkono hoja za kitiba za lugha nyingi zinazotegemeka na zenye usawa katika LLM. Msimbo na seti ya data zinapatikana kwenye cure_med.

## 1 Utangulizi

Maendeleo ya hivi karibuni katika modeli kubwa za lugha (LLM) na mifumo inayolenga hoja yametoa utendaji imara katika hoja za hisabati na utengenezaji wa msimbo (Li et al., 2022; Liu et al., 2024a; Wei et al., 2022; Huang na Chang, 2022). Ingawa maendeleo haya yanapendekeza LLM zinaweza kujifunza mikakati ya utatuzi iliyopangwa zaidi ya ukamilishaji wa muundo, hoja za kimatibabu bado ni changamoto (Magrabi et al., 2019; Stead, 2018; Ghosh et al., 2025a, 2026) kwa sababu zinahitaji maarifa ya kikoa, matumizi makini ya muktadha, na hoja ambazo wataalamu wa kliniki wanaweza kukagua (Patel et al., 2005; Arocha et al., 2005).

Kazi za awali zinaonyesha matokeo ya kuahidi katika kazi za QA za kimatibabu na uzalishaji wa maandishi, lakini hoja za kimatibabu za kuaminika bado zinategemea data na tathmini zinazozingatia hoja ambazo hupima tabia ya hoja badala ya kusadikika kwa jibu (Liévin et al., 2024; Singhal et al., 2025; Nori et al., 2023; Ghosh et al., 2024b,c,a). Bila rasilimali hizo, modeli zinaweza kutoa matokeo fasaha na yanayosikika kuaminika bila hoja tegemeka. Tatizo linakuzwa katika mazingira ya lugha nyingi: maendeleo yanabakia kujikita katika Kiingereza, na kusababisha lugha za rasilimali za kati na lugha zenye rasilimali chache kutowakilishwa ipasavyo na uaminifu kutokuwa sawa katika jamii (Ghosal et al., 2025; Ghosh et al., 2025a; Singh et al., 2025; Maji et al., 2025). Licha ya uhamishaji kati ya lugha, hoja za kimatibabu zisizo na mipaka mara nyingi huonyesha hitilafu mbili zinazojirudia: usahihi wa kimantiki uliopungua na tabia ya lugha isiyo thabiti (Cahyawijaya et al., 2024; Nguyen et al., 2023). Kwa matumizi ya kliniki, hitilafu hizi huharibu ufasirikaji na uaminifu, kwa kuwa wataalamu wa kliniki na wagonjwa lazima waelewe si tu kile ambacho mfumo unahitimisha, bali pia jinsi unavyofikia hapo (Amann et al., 2020).

Ingawa juhudi za hivi karibuni zinajaribu kuimarisha uwezo wa kimatibabu kupitia usimamizi mahususi wa kikoa (Liu et al., 2024b; Shengyu et al., 2023), vigezo vya upimaji kimsingi vinasalia kuwa vya lugha moja na vinategemea mipangilio ya namna funge, na kutoa mwonekano mdogo katika ubora wa hoja za lugha nyingi na uaminifu wa lugha (Qiu et al., 2024). Kadri LLM zinavyozidi kusaidia elimu ya kliniki na ufanyaji maamuzi, tathmini ya kimfumo ya hoja za lugha nyingi na uthabiti wa lugha inakuwa muhimu kwa usawa katika akili unde, uaminifu, na ujumlishaji (Liévin et al., 2024; Cahyawijaya et al., 2024).

Katika kazi hii, tunachunguza hoja za kimatibabu za lugha nyingi katika lugha 13 za rasilimali nyingi, za kati, na zenye rasilimali chache. Tunatanguliza CUREMED-BENCH, kipimo wazi ambapo kila swali lina jibu moja linaloweza kuthibitishwa, kuwezesha tathmini huru ya usahihi wa kimantiki na uthabiti wa lugha na uchambuzi wa ujumlishaji kati ya lugha chini ya vikwazo vilivyojikita kikliniki. Kisha, tunapendekeza CUREMED, mfumo wa mafunzo wa hatua mbili (tazama Kielelezo 1) kwa hoja za kimatibabu za lugha nyingi. Tunatumia uboreshaji unaosimamiwa unaozingatia ubadilishaji wa msimbo (SFT) ili kuleta uthabiti wa matumizi ya lugha wakati wa hatua za kati za hoja na kutekeleza GRPO inayozingatia mtaala ili kuboresha usahihi wa kimantiki na uaminifu wa lugha. Michango yetu ni: 1) Tunawasilisha tathmini ya kimfumo ya hoja za kimatibabu za lugha nyingi za LLM kwa kutumia maswali ya kimatibabu yanayoweza kuthibitishwa, kuwezesha upimaji wa kuaminika wa usahihi wa kimantiki na uthabiti wa lugha katika lugha mbalimbali; 2) Tunatanguliza CUREMED-BENCH, seti ya data ya hoja za kimatibabu za lugha nyingi kwa kiwango kikubwa inayojumuisha lugha 13 katika mazingira ya rasilimali nyingi, za kati, na zenye rasilimali chache; 3) Tunapendekeza CURE-MED, mfumo wa mafunzo wa hatua mbili kwa hoja za kimatibabu za lugha nyingi unaochanganya SFT inayozingatia ubadilishaji wa msimbo na kuimarisha mafunzo (RL) inayozingatia mtaala ili kuboresha kwa pamoja usahihi wa kimantiki na uaminifu wa kilugha; na 4) Kupitia tathmini pana za kiotomatiki na za kibinadamu, tunaonyesha kuwa CURE-MED inafikia utendaji wa hali ya juu kwenye CUREMED-BENCH na inaonyesha ujumlishaji bora wa nje ya usambazaji, ikiwa ni pamoja na uthabiti ulioboreshwa katika lugha zenye rasilimali chache na utendaji imara zaidi kwenye maswali ya kimatibabu na lugha ambazo hazijaonekana.

p02-01.png

Kielelezo 1: Mfumo wa CURE-MED kwa hoja za kimatibabu za lugha nyingi. Mfumo huu unaendelea kupitia hatua tatu: (A) ukusanyaji wa data za lugha nyingi zilizothibitishwa kikliniki kutoka vyanzo kama MedlinePlus ili kuwezesha hoja kati ya lugha; (B) uboreshaji unaosimamiwa wa msingi wa Qwen2.5-Instruct kwenye mifuatano ya hoja iliyochanganywa msimbo; na (C) kuimarisha mafunzo ya mtaala yanayoongozwa na GRPO, yakifunza hatua kwa hatua kutoka lugha za rasilimali nyingi hadi za kati na zenye rasilimali chache ili kuongeza usahihi wa kimantiki na uthabiti wa lugha.

## 2 Kazi Zinazohusiana

Kazi hii iko kwenye makutano ya hoja za kimatibabu na LLM na hoja za lugha nyingi. Tunatoa muhtasari wa mapengo muhimu katika kazi za awali na kuweka CURE-MED kama jibu la pamoja.

Modeli Kubwa za Hoja za Tiba LLM zimechunguzwa kwa kina kwa kazi za QA za kiafya, urejeshaji wa kikliniki, na uchunguzi (Guo et al., 2022; Singhal et al., 2025; Liu et al., 2024b). Mafunzo ya awali yanayolenga kikoa na urekebishaji wa maelekezo yanaweza kuboresha usahihi wa ukweli, lakini mafanikio ya vigezo mara nyingi hayatafsiriwi kuwa hoja za kiafya zinazotegemeka (Nori et al., 2023; Chen et al., 2025), huku modeli zikitoa maelezo fasaha lakini yasiyo sahihi kikliniki (Amann et al., 2020). Suala la msingi ni tathmini: vigezo vingi vya kiafya vina muundo funge (k.m., chaguo-nyingi), jambo linaloficha hoja za kati na kuweka mipaka kwenye uthibitishaji wa uhalali wa kimantiki (Chen et al., 2025; Qiu et al., 2024). Tathmini za hivi karibuni zenye muundo wazi zipo, lakini kwa kiasi kikubwa ni za lugha moja au zina mipaka kwa lugha chache zenye rasilimali nyingi, na hivyo kuacha hoja za kiafya za lugha nyingi hazijachunguzwa vya kutosha (Qiu et al., 2024; Schmidgall et al., 2024).

Tunashughulikia mapengo haya kwa kuanzisha maswali ya kiafya yenye muundo wazi yenye majibu moja yanayoweza kuthibitishwa katika lugha 13 tofauti, hivyo kuwezesha tathmini huru ya usahihi wa hoja.

Hoja ya Lugha Nyingi na Uaminifu wa Lugha. Kazi za awali zinaonyesha kuwa prompt za CoT zinaweza kuruhusu uhamisho wa makisio kati ya lugha (Wei et al., 2022; Shi et al., 2022; Kojima et al., 2022), lakini tathmini zaidi zinalenga kazi za hisabati/simboli za eneo la jumla na kuelekea lugha zenye rasilimali nyingi (Huang na Chang, 2022; Chen et al., 2023a; She et al., 2024; Nguyen et al., 2023; Cahyawijaya et al., 2024). Katika mazingira ya kimatibabu, modeli mara nyingi huonyesha usahihi ulioharibika, mabadiliko ya lugha, na ujumlishaji dhaifu kati ya lugha (Qiu et al., 2024; Schmidgall et al., 2024). Mbinu kama vile uchanganyaji wa lugha na distillation ya hoja inayosimamiwa zinaweza kuboresha ufasaha, lakini kwa kawaida huchunguzwa katika mazingira finyu ya lugha mbili au kuzoea kupita kiasi lugha zenye rasilimali nyingi (Hämmerl et al., 2022; Yoo et al., 2024; Ge et al., 2023; Huang et al., 2024; Ye et al., 2025). RL pia imetumika kukuza hoja iliyopangwa, lakini bado inabakia kujikita zaidi katika Kiingereza na kikoa cha jumla (Ouyang et al., 2022; Achiam et al., 2023; Jaech et al., 2024; Guo et al., 2025; Luong et al., 2024).

CURE-MED inatofautiana na kazi za awali kwa kuboresha uaminifu wa lugha na usahihi wa hoja kwa pamoja. Tunatathmini katika lugha zenye rasilimali nyingi, za kati, na chache, na kuunganisha usimamizi unaozingatia ubadilishaji msimbo na RL inayotokana na mtaala kwa hoja thabiti ya kimatibabu ya lugha nyingi.

## 3 Mbinu

Hapa, tunaelezea ujenzi wa CUREMED-BENCH (Sehemu ya 3.1), ikijumuisha ukusanyaji wa seti ya data na uthibitishaji wa kibinadamu. Ifuatayo, tunawasilisha CURE-MED: uanzishaji wa kuanza baridi (Sehemu ya 3.2), muundo wa zawadi (Sehemu ya 3.3), na kuimarisha mafunzo kwa mtaala inayoongozwa na GRPO (Sehemu ya 3.4).

## 3.1 Ukusanyaji wa Seti ya Data

Tunaunda CUREMED-BENCH, seti ya data ya hoja za kimatibabu ya lugha nyingi yenye vielelezo 15,774 vya QA ya wazi katika lugha 13 zinazojumuisha Afrika, Asia, na Ulaya, kuwezesha tathmini chini ya hali mbalimbali za kiisimu (ikijumuisha lugha za Afrika kama vile Kihausa, Kiyoruba, na Kiswahili). Mgawanyiko kulingana na lugha na familia ya lugha umetolewa katika Kiambatisho C.

Nyenzo za Chanzo na Uzalishaji wa Maswali CUREMED-BENCH imejikita katika MedlinePlus, nyenzo ya kimatibabu iliyothibitishwa kiafya inayosimamiwa na mashirika ya afya ya shirikisho la Marekani. Kufuatia uzalishaji wa data sintetiki kwa kusaidiwa na zana (Parisi et al., 2022; Taori et al., 2023; Zhou et al., 2023; Wang et al., 2022; Schick et al., 2023; Ghosh et al., 2025b), tunatumia GPT-4o kurejesha maudhui ya MedlinePlus na kuandaa maswali ya chaguo-nyingi yaliyofungwa katika kila lugha lengwa. Kila kipengele kimeambatanishwa na chanzo, kinajumuisha chaguo nne zenye jibu moja sahihi, na kinatoa usimamizi uliojikita katika kliniki kabla ya ubadilishaji kuwa maingizo ya wazi.

Uchujaji kwa Ugumu wa Hoja. Kufuatia Chen et al. (2024), tunatumia uchujaji wa hatua nyingi ili kuhifadhi maswali yanayohitaji hoja za kimatibabu za kina. Tunaondoa vipengee rahisi kwa kutupilia mbali maswali yaliyojibiwa kwa usahihi na LLM zote tatu ndogo: Qwen2.5-3B/7B (Xu et al., 2025) na LLaMA-3.1-8B (Grattafiori et al., 2024). Tunatenga zaidi maswali yasiyobainishwa vya kutosha au yenye utata, tukihifadhi sampuli zenye jibu moja sahihi lisilo na utata na tafsiri thabiti kati ya lugha; GPT-4o inatumika kutambua visa vyenye majibu mengi halali au kutopatana kati ya lugha.

Ubadilishaji kuwa Matatizo ya Wazi-Kukamilika. Tunabadilisha kila kipengee kilichobaki kuwa ingizo la wazi x kwa kutumia GPT-4o, na kuzalisha mnyororo dhahiri wa hoja r pamoja na jibu la ukweli-msingi la muundo huru y∗. Hii inaondoa vidokezo vya chaguo-nyingi na kutoa vielelezo vya wazi vyenye hoja iliyosimamiwa, kuwezesha tathmini ya moja kwa moja ya ubora wa hoja na usahihi wa jibu. Tunafafanua seti ya data kama D = {(x, r, y∗)}, ambapo kila kielelezo kina suluhisho moja lenye msingi wa kikliniki linaloungwa mkono na ufuatiliaji dhahiri wa hoja. Kama inavyofupishwa katika Jedwali 1, CUREMED-BENCH ina vielelezo 15,774 katika lugha 13, ikijumuisha lugha zenye rasilimali chache, ikipanua vigezo vya awali ambavyo kwa kiasi kikubwa ni vya chaguo-nyingi na/au vina mipaka ya kilugha.

Uthibitishaji wa Kibinadamu na Mapitio ya Kimaadili. Sampuli zote zinathibitishwa na wazungumzaji asilia na wataalamu wa matibabu (madaktari, wanafunzi wa juu wa matibabu, na watahiniwa wa PhD ya uuguzi). Wakaguzi hutathmini usahihi wa kimatibabu, uaminifu wa kiisimu, na ufaafu wa kitamaduni, wakirekebisha istilahi mahususi za kitamaduni na kuondoa vizalia vya tafsiri au maudhui yasiyofaa kimatibabu. Katika lugha 13, tafiti za watumiaji zinaripoti wastani wa ukadiriaji wa 4.89/5, zikiunga mkono uhalali wa kimatibabu (Jedwali la 5 la Kiambatisho). Taratibu zote ziliidhinishwa na Bodi ya Mapitio ya Kitaasisi ya sayansi za kijamii na kitabia na zilifuata viwango vilivyowekwa vya utafiti wa kimaadili. Maelezo ya ziada yametolewa katika Kiambatisho D.

p04-01.png

Jedwali 1: Ulinganisho wa vigezo vya uwanja wa matibabu.

## 3.2 Uanzishaji wa Baridi kupitia Uboreshaji Unaosimamiwa (SFT)

Tunaanzisha hoja ya lugha nyingi kwa hatua ya SFT ya kuanza baridi kwenye mifuatano mirefu ya CoT iliyobadilishana msimbo. Hatua hii inaimarisha hoja ya hatua nyingi katika modeli msingi kabla hatujaanzisha vikwazo vikali vya uthabiti wa lugha katika mafunzo ya baadaye. Kwa kuzingatia swali la pembejeo x katika lugha lengwa ℓ, tunaunda mfuatano wa hoja wa hatua nyingi unaoruhusu ubadilishaji msimbo unaodhibitiwa katika hatua za kati (angalia Kielelezo 2 kwa mfano wa kikundi kidogo cha Kifaransa). Kila mfuatano una hatua za hoja r = {r<sub>1</sub>, . . . , r<sub>T</sub> }, ambapo hatua r<sub>t</sub> inaweza kuandikwa katika lugha ℓ<sub>t</sub> ∈ L, ikifuatiwa na jibu la mwisho y∗ lililoandikwa katika lugha lengwa ℓ.

Tunaboresha modeli kwa kuongeza uwezekano wa mfuatano wa hoja na jibu la mwisho kwa kutegemea pembejeo: L<sub>SFT</sub> = − log p<sub>θ</sub>(r, y∗ | x), tukifunza modeli kutoa hoja ya hatua nyingi kabla ya kuzalisha jibu la mwisho. Ubadilishaji msimbo katika r unaruhusu LLM kutumia lugha yenye ufanisi zaidi kwa makisio ya kati huku ikihifadhi jibu la mwisho katika ℓ. Tabia ya hoja inayobadilika kulingana na lugha inayotokana inatoa uanzishaji imara kwa hatua za RL zinazotekeleza uthabiti wa lugha bila kuharibu usahihi wa kimantiki.

## 3.3 Usanifu wa Zawadi

Tunafunza CURE-MED kwa zawadi yenye uzito inayokuza usahihi wa kikliniki, uaminifu wa lugha, na uzingatiaji wa muundo wa matokeo uliopangwa. Tunatumia modeli ya zawadi ya lugha nyingi ya chanzo-funge inayofanya vizuri kwa ushindani kwenye RewardBench (Lambert et al., 2025). Ili kupunguza upendeleo wa jaji wa modeli ileile, tunatumia modeli tofauti kwa uthibitishaji wa LLM-kama-jaji (Verga et al., 2024; Bansal et al., 2023).

Zawadi ya Usahihi. Kwa kufuata Zheng et al. (2023), tunatumia GPT-4.1 kama kithibitishaji ili kupima usawa wa semantiki na kikliniki kati ya matokeo ya modeli (y), na jibu la kumbukumbu (y∗). Kithibitishaji kinarudisha alama endelevu katika [0, 1]:

p04-02.png

Tunatumia alama za usawa kamili kwa maswali yaliyofungwa. Kwa maswali yenye majibu wazi, kithibitishaji kinatoa alama sehemu wakati jibu linafikia hitimisho sahihi kupitia hoja halali za kikliniki, hata chini ya ufafanuzi mbadala (Su et al., 2025), kikitoa ishara za kujifunza laini zaidi.

Zawadi ya Uthabiti wa Lugha. Tunatekeleza uaminifu mkali wa lugha ya towe kwa kupima kama y imeandikwa kabisa katika lugha ya swali ℓ:

p04-03.png

Zawadi ya Muundo Kichanganuzi hukagua utiifu kwa muundo unaohitajika (lebo za <thinking>, <step n> zenye namba, na <answer>):

p04-04.png

Zawadi ya mwisho ya mchanganyiko inafafanuliwa kama:

p04-05.png

## 3.4 Kuimarisha mafunzo kwa mtaala unaoongozwa na GRPO

Baada ya SFT, tunaboresha modeli kwa kutumia GRPO inayoongozwa na mtaala (Shao et al., 2024; Guo et al., 2025) ili kuboresha sera ya hoja chini ya zawadi inayoendeshwa na kithibitishaji cha lugha nyingi kama ilivyoelezwa katika Sehemu ya 3.3.

Ubunifu wa Mtaala. Tunabuni mtaala kuzingatia upatikanaji wa rasilimali za lugha badala ya ugumu wa tatizo. Hili linachochewa na uchunguzi kwamba modeli hufikia usahihi wa juu wa hoja katika lugha zenye rasilimali nyingi, zikitoa ishara thabiti zaidi za zawadi mapema katika kuimarisha mafunzo. Kwa hivyo, tunachukulia lugha kama kazi za ugumu unaoongezeka na kuendelea kutoka ngazi za rasilimali nyingi→wastani→chache. Kulingana na utendaji wa msingi, tunafafanua ngazi tatu: nyingi (Kifaransa, Kijapani, Kihispania, Kivietnamu), wastani (Kikorea, Kithai, Kituruki, Kibengali), na rasilimali chache (Kiamhari, Kiyoruba, Kihausa, Kihindi, Kiswahili). Tunaanza GRPO kwenye ngazi ya rasilimali nyingi na kupanua mafunzo hatua kwa hatua hadi ngazi za rasilimali chache. Ili kupunguza usahaulifu wa ghafla, tunahifadhi sehemu isiyobadilika ya sampuli kutoka awamu iliyotangulia wakati wa kuanzisha ngazi mpya. Kirasmi, awamu ya mtaala C<sub>i</sub> huchukua sampuli kutoka kwa lugha katika ngazi L<sub>i</sub> ∈ {nyingi, wastani, chache}.

p05-01.png

Kielelezo 2: Mfano kutoka seti ya data ya lugha nyingi ya kuanza baridi inayoonyesha hoja ya CoT katika Kifaransa. Hoja hiyo inachanganya istilahi za kimatibabu zenye msingi wa Kiingereza na misemo ya lugha ya kienyeji, ikionyesha ubadilishaji msimbo katika miktadha ya kimatibabu.

p05-02.png

Kielelezo 3: Mfano wa ubora wa hoja ya kimatibabu ya Kihispania ukilinganisha modeli ya msingi ya Qwen2.5-7B-Instruct na CURE-MED-7B. Modeli ya msingi inazalisha hoja fasaha lakini yenye dosari za kikliniki (nyekundu) na utambuzi usio sahihi, ilhali CURE-MED inazalisha CoT iliyopangwa, iliyobadilisha msimbo (bluu) na kufikia utambuzi sahihi (kijani).

Utaratibu wa Mafunzo. Tunapofuata kazi za awali (Shao et al., 2024; Guo et al., 2025; Hwang et al., 2025), tunatumia GRPO bila kurekebisha kanuni ya uboreshaji, mafunzo yalibuniwa kwa awamu za mtaala. Maboresho ya zawadi yanapotulia ndani ya daraja, tunapanua sampuli ili kujumuisha daraja linalofuata huku tukichanganya data kutoka awamu iliyotangulia ili kuhifadhi uwezo wa awali. Katika awamu i, tunachukua sampuli za makundi kutoka: D<sub>i</sub> = α D<sub>i−1</sub> + (1 −α) D<sub>Li</sub>, ambapo D<sub>Li</sub> inaashiria data kutoka daraja L<sub>i</sub>, D<sub>i−1</sub> ni data iliyohifadhiwa kutoka awamu i−1, na α=0.85 inadhibiti uwiano wa uhifadhi. Mtaala huu unaozingatia uhifadhi unasaidia uhamishaji wa nyongeza kwa lugha zenye rasilimali chache huku ukidumisha utendaji.

## 4 Majaribio

Ifuatayo, tunaelezea mpangilio wa majaribio, modeli za baseline, taratibu za mafunzo na tathmini zilizotumika kushughulikia maswali muhimu ya utafiti: RQ1) Je, CURE-MED inaboresha hoja za kimatibabu za lugha nyingi juu ya baseline zilizorekebishwa kwa maelekezo na vibadala vyake vya kawaida? RQ2) Ni nini mabadilishano ya utendaji kati ya uaminifu wa lugha na usahihi wa hoja za kimatibabu? RQ3) Je, mafunzo yanayoongozwa na mtaala yanaathiri vipi utendaji katika ukubwa mbalimbali wa modeli? RQ4) Je, CURE-MED inaweza kujumlisha kwa maswali ya kimatibabu yasiyoonekana na lugha chini ya tathmini ya nje ya usambazaji?

## 4.1 Mpangilio wa Majaribio

Seti ya Data na Migawanyiko. Majaribio yote yanafanywa kwenye CUREMED-BENCH, ambapo seti ya data imegawanywa katika 80% ya mafunzo na 20% ya seti ya majaribio iliyotengwa. Seti ya mafunzo inagawanywa zaidi katika 80% kwa uboreshaji unaosimamiwa na 20% kwa uboreshaji wa kuimarisha. Taratibu za ujenzi na uchujaji wa seti ya data zinaelezewa katika Sehemu ya 3.

Miundo ya msingi. Tunalinganisha CURE-MED dhidi ya modeli 28 za msingi zinazojumuisha i) za kusudi la jumla, ikijumuisha Qwen 2.5-Instruct (Yang et al., 2024), LLaMA (Dubey et al., 2024), Gemma (Team et al., 2024), Mistral (Jiang et al., 2023), Apollo2 (Zheng et al., 2024), na Ministral (Team, 2024); na ii) mahususi za kimatibabu, ikijumuisha MedAlpaca (Han et al., 2025), Meditron (Chen et al., 2023b), UltraMedical (Zhang et al., 2024), HuatuoGPT (Zhang et al.), OpenBioLLM (Labs, 2024), BioMistral (Labrak et al., 2024), na MMed-LLaMA (Qiu et al., 2024). Modeli zote zinatathminiwa katika mazingira ya zero-shot katika marudio matatu huru.

Mafunzo na Tathmini ya Modeli. Tunatumia modeli za Qwen-2.5-{1.5B,3B,7B,14B,32B} zilizorekebishwa kwa maelekezo kama modeli msingi. Mafunzo yanafanywa kwenye GPU nane za NVIDIA A100 katika hatua mbili: i) SFT kwenye seti ya data ya kubadilisha-baridi kwa hatua nyingi kwa vipindi vitatu na ii) uboreshaji wa mtaala unaozingatia rasilimali za lugha kwa kutumia GRPO. Uimarishaji unaendelea kutoka lugha zenye rasilimali nyingi hadi lugha zenye rasilimali chache, ukihifadhi 85% ya data kutoka hatua za awali ili kupunguza usahaulifu wa ghafla. Tazama Kiambatisho C.1 kwa maelezo ya ziada kuhusu ufafanuzi wetu wa lugha zenye rasilimali nyingi/chache na vigezo vilivyotumika kugawa lugha kwa kila kundi.

p06-01.png

Jedwali la 2: Matokeo ya wastani katika lugha 13 kwenye modeli 28 za msingi na CURE-MED. Tunaona kuwa modeli za CURE-MED zinazidi modeli katika kila kiwango cha vigezo. Uthabiti unamaanisha uthabiti wa lugha na Usahihi unamaanisha usahihi wa kimantiki. Matokeo bora kwa jumla yameandikwa kwa herufi nzito, modeli bora za msingi zimepigiwa mstari.

Kwa kufuata Chen et al. (2024), tunatathmini kwenye seti ya majaribio iliyotengwa kwa kutumia mfumo wa LLM-kama-jaji, huku GPT-4o ikitumika kulinganisha kila matokeo ya modeli na jibu sahihi linalojulikana. Tunapima usahihi wa kimantiki (LA), unaofafanuliwa kama usahihi wa kikliniki wa jibu la mwisho, na uthabiti wa lugha (LC), unaofafanuliwa kama iwapo jibu la mwisho limetolewa katika lugha lengwa inayolingana ya swali. Kielelezo 3 kinatoa mfano wa uwakilishi wa Kihispania, unaoonyesha jinsi uimarishaji unaoongozwa na mtaala unavyoboresha usahihi huku ukidumisha uthabiti wa lugha ikilinganishwa na msingi fasaha lakini usio sahihi. Tazama Kiambatisho B kwa maelezo ya ziada ya utekelezaji.

## 5 Matokeo

Hapa, tunaripoti matokeo yanayojibu RQ1–RQ4 kutoka Sehemu ya 4. Tunalinganisha CURE-MED na baseline zilizorekebishwa kwa maelekezo na kuchanganua mabadilishano ya lugha na hoja, ukuaji chini ya uimarishaji unaoongozwa na mtaala, na ujumlishaji wa nje ya usambazaji.

RQ1) CURE-MED inashinda baseline. Jedwali la 2 linalinganisha CURE-MED na familia tatu za baseline: LLM za kusudi la jumla zilizorekebishwa kwa maelekezo, modeli zilizorekebishwa kwa maelekezo za kikoa cha matibabu, na LLM maalum za matibabu. Katika viwango vyote, CURE-MED inaboresha usahihi wa kimantiki na uthabiti wa lugha lengwa. Katika ≤3B, baseline zinaonyesha usahihi mdogo na ukiukaji wa mara kwa mara wa lugha, wakati CURE-MED inafikia usahihi wa kimantiki wa 42.93% na uthabiti wa 74.28% (3B). Katika 7–9B, CURE-MED inaboresha juu ya baseline bora katika usahihi wa kimantiki (54.35% dhidi ya 46.86%) huku ikidumisha uthabiti wa 85.21%. Katika ≥14B, CURE-MED inasalia kuwa bora, ikifikia usahihi wa kimantiki wa 70.04% na uthabiti wa 94.96%. Hasa, modeli yetu ya 32B inashindana na mifumo ya chanzo-funge na inazidi modeli kadhaa za umiliki kwenye CUREMED-BENCH (Angalia Kiambatisho E.3, E.4; Majedwali 8, 9, 10).

RQ2) CURE-MED inafanikisha mabadilishano bora ya lugha na hoja. Kielelezo. 4 inaonyesha kwamba ingawa baseline zinaonyesha mabadilishano hafifu kati ya uthabiti wa lugha na usahihi wa kimantiki, CURE-MED inahamisha hii kwenye kona ya juu-kulia, ikionyesha kwamba CURE-MED inaboresha hoja za kimatibabu bila kuathiri uaminifu wa lugha lengwa, ikishughulikia hali kuu ya kushindwa ya mifumo ya awali ya kimatibabu ya lugha nyingi. Tunaona kwamba CURE-MED-1.5B inazidi baseline kadhaa kuanzia 7B hadi 70B na modeli yetu ya CURE-MED-32B inazidi modeli zote 28 za baseline.

RQ3) Mienendo ya Ukuzaji wa CURE-MED. Kielelezo 5 kinaonyesha kwamba CURE-MED inakuza taratibu uthabiti wa lugha (57.6%@1.5B → 95.0%@32B) na usahihi wa kimantiki (28.3%→70.0%). Kwa kulinganisha, misingi ya kumbukumbu iliyorekebishwa kwa maelekezo inaonyesha mafanikio madogo tu katika uthabiti wa lugha kadri ukubwa unavyoongezeka, ikibaki isiyotegemewa hata kwa ukubwa mkubwa zaidi. Majedwali 6-7 katika Kiambatisho. E inaripoti matokeo kwa kila lugha, ikionyesha kuwa CURE-MED inaboresha utendaji kwa uthabiti katika lugha zote na inaongeza ukubwa kwa ufanisi. Mitindo hii inaonyesha kuwa uimarishaji unaoongozwa na mtaala unabadilisha kimsingi tabia ya kuongeza ukubwa kwa kuunganisha uboreshaji wa hoja na uaminifu wa lugha.

RQ4) Ujumlishaji wa nje ya usambazaji kati ya lugha. Tunatathmini uhamishaji kwa vigezo vya matibabu vilivyotengwa: MMedBench (Qiu et al., 2024), MedExpQA (Alonso et al., 2024), na MedQA (Jin et al., 2021). Katika vigezo vyote vitatu, CURE-MED inaboresha usahihi juu ya misingi ya Qwen2.5 katika mipangilio mingi ya lugha–ukubwa, na mafanikio yaliyo wazi zaidi kwa modeli ndogo. Kwenye MMedBench (Jedwali 4), msingi wa 1.5B unaongezeka kutoka 6.00→24.00 na kutoka 20.00→57.50 kwa lugha za uwakilishi, ikionyesha uhamishaji imara chini ya uwezo mdogo. MedExpQA (Jedwali 11) linaonyesha ongezeko kubwa sawa katika 1.5B, likipanda kutoka 1.40→44.80, huku MedQA (Jedwali 12) likiboreshwa kutoka 21.00→59.50 katika 1.5B kwenye vibadala vya Kichina. Mafanikio haya yanabaki katika viwango vikubwa zaidi, ikionyesha kwamba RL inayoongozwa na mtaala huhamishika zaidi ya mafunzo ya ndani ya kikoa hadi maswali yasiyoonekana na vibadala vya lugha.

p07-01.png

Kielelezo 4: Utendaji wa ubadilishanaji kati ya uthabiti wa lugha na usahihi wa kimantiki wa modeli za hoja za kimatibabu za lugha nyingi, ambapo kila nukta inawakilisha mfano wa modeli na ukubwa wa kiputo unaoakisi ukubwa wa modeli. Modeli za msingi na CURE-MED zimeonyeshwa kama ● na ⋆, mtawalia. CURE-MED huhamisha utendaji kuelekea upande wa juu kulia, ikionyesha mafanikio thabiti katika uthabiti wa lugha na usahihi wa kimantiki.

## 6 Utafiti wa Uondoaji Vipengele

Hapa, tunaondoa vipengele muhimu vya CURE-MED na kupima athari zake kwenye usahihi wa kimantiki. Pia tunatathmini uthabiti kwa kutathmini CURE-MED katika vigezo vingi vya QA vya kimatibabu vya lugha nyingi na misingi thabiti ya LLM ya kikoa cha matibabu.

p07-02.png

Kielelezo 5: Utendaji wa kuongeza ukubwa wa CURE-MED dhidi ya msingi katika vibadala vya Qwen2.5-Instruct kuhusu uthabiti wa lugha (juu) na usahihi wa kimantiki (chini). Mbinu yetu (mstari mwekundu thabiti) mara kwa mara hufanya vizuri zaidi kuliko modeli ya msingi (mstari wa bluu uliokatika), na mapengo ya utendaji yakiongezeka katika viwango vikubwa vya modeli, ikionyesha ufanisi wa CURE-MED kwa hoja za kimatibabu za lugha nyingi.

Athari ya Uboreshaji Unaosimamiwa kwa Ubadilishaji Msimbo. Tunatenga athari za usimamizi wa ubadilishaji msimbo wakati wa SFT kwa kulinganisha modeli ya msingi, SFT sahili iliyofunzwa kwenye data ya lugha nyingi ya long-CoT, na CURE-MED SFT bila kuimarisha mafunzo. SFT sahili inatoa maboresho madogo na wakati mwingine yasiyo thabiti: uthabiti wa lugha unapanda kutoka 8.39%→13.07% kwa 3B, lakini usahihi wa mantiki unapungua kutoka 10.83%→9.50%, ikionyesha kuwa urekebishaji wa maelekezo ya lugha nyingi hauimarishi hoja za kimatibabu kwa uthabiti kama inavyoonyeshwa kwenye Jedwali la 3. Kinyume chake, SFT ya ubadilishaji msimbo katika CURE-MED inatoa mafanikio makubwa, thabiti katika viwango vyote vya modeli. Kwa 1.5B, uthabiti wa lugha unaongezeka kutoka 3.84%→53.67% na usahihi wa mantiki kutoka 6.20%→22.97%. Maboresho haya yanaendelea kadri kiwango kinavyoongezeka, yakifikia uthabiti wa lugha wa 90.29% na usahihi wa mantiki wa 66.34% kwa 32B. Kwa muhtasari, matokeo yanaonyesha kuwa ubadilishaji msimbo uliopangwa wakati wa SFT unaleta mafanikio makubwa zaidi, huku SFT ya lugha nyingi sahili ikibaki haitoshi kwa hoja za kimatibabu za lugha nyingi za kuaminika.

p08-01.png

Jedwali la 3: Utafiti wa uondoaji vipengele wa CURE-MED. Matokeo ni wastani wa marudio matatu na yanaripotiwa kama wastani ± mkengeuko wa kawaida na safu za kijani zinaashiria vibadala vya CURE-MED.

p08-02.png

Jedwali la 4: Usahihi wa OOD kwenye MMedBench. CURE-MED inaboresha utendaji wa hoja katika ukubwa wote wa modeli, ikionyesha ujumlishaji imara kati ya lugha kwa maswali ya kimatibabu na lugha zisizoonekana. Tazama Majedwali 11-12 kwa matokeo kwenye seti za data za MedExpQA na MedQA.

Athari ya kuimarisha mafunzo ya mtaala yanayoongozwa na GRPO. Tunatathmini kama RL inaongeza thamani zaidi ya SFT kwa kulinganisha RFT ya hatua moja sahili inayotegemea GRPO dhidi ya RL inayozingatia mtaala na rasilimali za lugha inayotumika katika CURE-MED, na matokeo yamefupishwa katika Jedwali la 3. RFT sahili inatoa mafanikio finyu na yasiyo sawa, hasa katika viwango vidogo, ikidokeza kwamba ishara za uimarishaji sare haziundi tabia ya lugha nyingi kwa uthabiti. Kinyume chake, CURE-MED hutumia kuimarisha mafunzo baada ya SFT ya kubadilisha msimbo na hutoa maboresho ya kuaminika katika uthabiti wa lugha na usahihi wa kimantiki katika ukubwa wote wa modeli. Matokeo haya yanaonyesha kwamba uimarishaji wa mafunzo unaozingatia mtaala na rasilimali unatuliza uboreshaji na kuimarisha hoja za kimatibabu za lugha nyingi zaidi ya GRPO sahili.

CURE-MED dhidi ya baseline za LLM za kimatibabu katika Vigezo mbalimbali. Tunatathmini CURE-MED dhidi ya baseline imara za LLM za kikoa cha matibabu katika vigezo vinne vya matibabu vya lugha nyingi (angalia Kielelezo 6). CURE-MED inabaki thabiti, huku CURE-MED-32B ikifikia utendaji bora kwenye CUREMED-BENCH (70.04%) na MMed-Bench (79.57%), na inabaki na ushindani kwenye MedQA na MedExpQA, ambapo HuatuoGPT-70B inaongoza kwa kiasi kidogo. CURE-MED-14B pia hutoa matokeo imara katika vigezo vyote, huku vigezo vingine vya kimatibabu vikibaki nyuma kwa kiasi kikubwa zaidi, ikionyesha uthabiti wa CURE-MED katika mazingira mbalimbali ya tathmini.

## 7 Hitimisho

Tunawasilisha CUREMED-BENCH, kigezo cha hoja za kimatibabu cha lugha nyingi chenye maswali ya wazi yenye mifuatano dhahiri ya hoja na jibu moja linaloweza kuthibitishwa katika lugha 13, ikijumuisha mazingira yenye rasilimali chache. Kwa kutumia CUREMED-BENCH, tunapendekeza CURE-MED, ambayo inachanganya uanzishaji wa kubadilisha msimbo kwa kuanza baridi, uboreshaji uliopangwa uliosimamiwa, na mtaala-RL unaozingatia rasilimali za lugha ili kuboresha hoja huku ikihifadhi uaminifu wa lugha lengwa. Katika lugha, seti za data, na ukubwa wa modeli, CURE-MED inaboresha usahihi wa kimantiki na uthabiti wa lugha juu ya baseline imara; uondoaji vipengele unaonyesha hatua za usimamizi na RL hutoa faida za ziada kwa hoja thabiti za lugha nyingi.

p09-10.png

Kielelezo 6: CURE-MED dhidi ya baseline za LLM za kimatibabu katika vigezo vinne vya QA za kimatibabu za lugha nyingi. Matokeo yanaonyesha usahihi wa kimantiki, ikionyesha uthabiti wa CURE-MED katika mazingira mbalimbali ya tathmini.

## 8 Mapungufu

CUREMED-BENCH inazuiliwa na upatikanaji wa nyenzo chanzi za kimatibabu zinazotegemeka katika lugha mbalimbali, jambo ambalo linapunguza ufunikaji na linaweza kusababisha ugumu usio sawa kati ya mazingira yenye rasilimali nyingi na yenye rasilimali chache. Kigezo chetu kinalenga maswali ya wazi yenye jibu moja linaloweza kuthibitishwa na hivyo hakichukui mienendo ya utunzaji wa muda mrefu, uamuzi wa ziara nyingi, au ushahidi wa kimatibabu wa aina nyingi. Aidha, sehemu za mkondo wetu wa kazi zinategemea modeli za msingi wa API (k.m., kwa uzalishaji na/au uthibitishaji), jambo ambalo linaweza kuwa na gharama na linaweza kuzuia uzalishwaji tena kwa baadhi ya watafiti; mwelekeo wa kivitendo ni kubadilisha vipengele hivi kwa modeli ndogo za programu huria zilizofunzwa kwa majukumu sawa na kutoa maingizo, msimbo, na mbadala za kithibitishaji ili kupunguza utegemezi kwa API za kulipia. Kazi ya baadaye itapanua ufunikaji wa lugha, kupanua mazingira na modaliti za kikliniki, na kupunguza zaidi utegemezi kwenye API za umiliki.

## 9 Masuala ya Kimaadili

Kazi hii inasaidia tathmini na mafunzo ya mifumo ya hoja za kimatibabu ya lugha nyingi kwa kupima usahihi wa hoja na uaminifu wa lugha lengwa katika lugha mbalimbali. CUREMED-BENCH imetokana na vyanzo vinavyopatikana kwa umma, vilivyoratibiwa kikliniki na haina rekodi za wagonjwa au taarifa zinazoweza kumtambulisha mtu binafsi. Wazungumzaji asilia na wataalamu wa matibabu walikagua sampuli zote kwa usahihi wa kikliniki, uaminifu wa kilugha, na ufaafu wa kitamaduni chini ya taratibu zilizoidhinishwa na IRB, na tunaripoti matokeo kwa kila lugha ili kuonyesha tofauti za uaminifu katika viwango vya rasilimali.

## 10 Shukrani

Tungependa kuwashukuru wakaguzi wote wasiojulikana wa ACL kwa maoni yao muhimu. C.A. anaungwa mkono, kwa sehemu, na ruzuku kutoka Capital One, LaCross Institute for Ethical AI in Business, UVA Environmental Institute, OpenAI Researcher Program, Thinking Machine's Tinker Research Grant, na Cohere. Maoni yaliyotolewa ni ya waandishi na hayaakisi sera rasmi au msimamo wa mashirika ya ufadhili.

## Maelezo

* Mchango sawa

† Mwandishi wa mawasiliano: 

## Marejeo

Josh Achiam, Steven Adler, Sandhini Agarwal, Lama Ahmad, Ilge Akkaya, Florencia Leoni Aleman, Diogo Almeida, Janko Altenschmidt, Sam Altman, Shyamal Anadkat, and 1 others. 2023. Gpt-4 technical report. arXiv preprint arXiv:2303.08774.

Iñigo Alonso, Maite Oronoz, and Rodrigo Agerri. 2024. Medexpqa: Multilingual benchmarking of large language models for medical question answering. Artificial intelligence in medicine, 155:102938.

Julia Amann, Alessandro Blasimme, Effy Vayena, Dietmar Frey, Vince I Madai, and Precise4Q Consortium. 2020. Explainability for artificial intelligence in healthcare: a multidisciplinary perspective. BMC medical informatics and decision making, 20(1):310.

Jose F Arocha, Dongwen Wang, and Vimla L Patel. 2005. Identifying reasoning strategies in medical decision making: a methodological guide. Journal of biomedical informatics, 38(2):154–171.

Hritik Bansal, John Dang, and Aditya Grover. 2023. Peering through preferences: Unraveling feedback acquisition for aligning large language models. arXiv preprint arXiv:2308.15812.

Samuel Cahyawijaya, Holy Lovenia, and Pascale Fung. 2024. Llms are few-shot in-context low-resource language learners. arXiv preprint arXiv:2403.16512.

Hanjie Chen, Zhouxiang Fang, Yash Singla, and Mark Dredze. 2025. Benchmarking large language models on answering and explaining challenging medical questions. In Proceedings of the 2025 Conference of the Nations of the Americas Chapter of the Association for Computational Linguistics: Human Language Technologies (Volume 1: Long Papers), pages 3563–3599.

Junying Chen, Zhenyang Cai, Ke Ji, Xidong Wang, Wanlong Liu, Rongsheng Wang, Jianye Hou, and Benyou Wang. 2024. Huatuogpt-o1, towards medical complex reasoning with llms. arXiv preprint arXiv:2412.18925.

Nuo Chen, Zinan Zheng, Ning Wu, Ming Gong, Dongmei Zhang, and Jia Li. 2023a. Breaking language barriers in multilingual mathematical reasoning: Insights and observations. arXiv preprint arXiv:2310.20246.

Zeming Chen, Alejandro Hernández Cano, Angelika Romanou, Antoine Bonnet, Kyle Matoba, Francesco Salvi, Matteo Pagliardini, Simin Fan, Andreas Köpf, Amirkeivan Mohtashami, and 1 others. 2023b. Meditron-70b: Scaling medical pretraining for large language models. arXiv preprint arXiv:2311.16079.

Abhimanyu Dubey, Abhinav Jauhri, Abhinav Pandey, Abhishek Kadian, Ahmad Al-Dahle, Aiesha Letman, Akhil Mathur, Alan Schelten, Amy Yang, Angela Fan, and 1 others. 2024. The llama 3 herd of models. arXiv e-prints, pages arXiv–2407.

Yubin Ge, Devamanyu Hazarika, Yang Liu, and Mahdi Namazifar. 2023. Supervised fine-tuning of large language models on human demonstrations through the lens of memorization.

Soumya Suvra Ghosal, Vaibhav Singh, Akash Ghosh, Soumyabrata Pal, Subhadip Baidya, Sriparna Saha, and Dinesh Manocha. 2025. Relic: Enhancing reward model generalization for low-resource indic languages with few-shot examples. arXiv preprint arXiv:2506.16502.

Akash Ghosh, Arkadeep Acharya, Raghav Jain, Sriparna Saha, Aman Chadha, and Setu Sinha. 2024a. Clipsyntel: clip and llm synergy for multimodal question summarization in healthcare. In Proceedings of the AAAI Conference on Artificial Intelligence, volume 38, pages 22031–22039.

Akash Ghosh, Arkadeep Acharya, Prince Jha, Sriparna Saha, Aniket Gaudgaul, Rajdeep Majumdar, Aman Chadha, Raghav Jain, Setu Sinha, and Shivani Agarwal. 2024b. Medsumm: A multimodal approach to summarizing code-mixed hindi-english clinical queries. In European Conference on Information Retrieval, pages 106–120. Springer.

Akash Ghosh, Arkadeep Acharya, Sriparna Saha, Gaurav Pandey, Dinesh Raghu, and Setu Sinha. 2024c. Healthalignsumm: Utilizing alignment for multimodal summarization of code-mixed healthcare dialogues. In Findings of the Association for Computational Linguistics: EMNLP 2024, pages 11546–11560.

Akash Ghosh, Tajamul Ashraf, Rishu Kumar Singh, Numan Saeed, Sriparna Saha, Xiuying Chen, and Salman Khan. 2026. Carepilot: A multi-agent framework for long-horizon computer task automation in healthcare. arXiv preprint arXiv:2603.24157.

Akash Ghosh, Debayan Datta, Sriparna Saha, and Chirag Agarwal. 2025a. The multilingual mind: A survey of multilingual reasoning in language models. arXiv preprint arXiv:2502.09457.

Akash Ghosh, Srivarshinee Sridhar, Raghav Kaushik Ravi, Muhsin Muhsin, Sriparna Saha, and Chirag Agarwal. 2025b. Clinic: Evaluating multilingual trustworthiness in language models for healthcare. arXiv preprint arXiv:2512.11437.

Aaron Grattafiori, Abhimanyu Dubey, Abhinav Jauhri, Abhinav Pandey, Abhishek Kadian, Ahmad Al-Dahle, Aiesha Letman, Akhil Mathur, Alan Schelten, Alex Vaughan, and 1 others. 2024. The llama 3 herd of models. arXiv preprint arXiv:2407.21783.

Daya Guo, Dejian Yang, Haowei Zhang, Junxiao Song, Ruoyu Zhang, Runxin Xu, Qihao Zhu, Shirong Ma, Peiyi Wang, Xiao Bi, and 1 others. 2025. Deepseek-r1: Incentivizing reasoning capability in llms via reinforcement learning. arXiv preprint arXiv:2501.12948.

Quan Guo, Shuai Cao, and Zhang Yi. 2022. A medical question answering system using large language models and knowledge graphs. International Journal of Intelligent Systems, 37(11):8548–8564.

Katharina Hämmerl, Björn Deiseroth, Patrick Schramowski, Jindřich Libovickỳ, Constantin A Rothkopf, Alexander Fraser, and Kristian Kersting. 2022. Speaking multiple languages affects the moral bias of language models. arXiv preprint arXiv:2211.07733.

Tianyu Han, Lisa C. Adams, Jens-Michalis Papaioannou, Paul Grundmann, Tom Oberhauser, Alexei Figueroa, Alexander Löser, Daniel Truhn, and Keno K. Bressem. 2025. Medalpaca – an open-source collection of medical conversational ai models and training data. Preprint, arXiv:2304.08247.

Jie Huang and Kevin Chen-Chuan Chang. 2022. Towards reasoning in large language models: A survey. arXiv preprint arXiv:2212.10403.

Zhen Huang, Haoyang Zou, Xuefeng Li, Yixiu Liu, Yuxiang Zheng, Ethan Chern, Shijie Xia, Yiwei Qin, Weizhe Yuan, and Pengfei Liu. 2024. O1 replication journey–part 2: Surpassing o1-preview through simple distillation, big progress or bitter lesson? arXiv preprint arXiv:2411.16489.

Jaedong Hwang, Kumar Tanmay, Seok-Jin Lee, Ayush Agrawal, Hamid Palangi, Kumar Ayush, Ila Fiete, and Paul Pu Liang. 2025. Learn globally, speak locally: Bridging the gaps in multilingual reasoning. arXiv preprint arXiv:2507.05418.

Aaron Jaech, Adam Kalai, Adam Lerer, Adam Richardson, Ahmed El-Kishky, Aiden Low, Alec Helyar, Aleksander Madry, Alex Beutel, Alex Carney, and 1 others. 2024. Openai o1 system card. arXiv preprint arXiv:2412.16720.

Albert Q. Jiang, Alexandre Sablayrolles, Arthur Mensch, Chris Bamford, Devendra Singh Chaplot, Diego de las Casas, Florian Bressand, Gianna Lengyel, Guillaume Lample, Lucile Saulnier, Lélio Renard Lavaud, Marie-Anne Lachaux, Pierre Stock, Teven Le Scao, Thibaut Lavril, Thomas Wang, Timothée Lacroix, and William El Sayed. 2023. Mistral 7b. Preprint, arXiv:2310.06825.

Di Jin, Eileen Pan, Nassim Oufattole, Wei-Hung Weng, Hanyi Fang, and Peter Szolovits. 2021. What disease does this patient have? a large-scale open domain question answering dataset from medical exams. Applied Sciences, 11(14):6421.

Takeshi Kojima, Shixiang Shane Gu, Machel Reid, Yutaka Matsuo, and Yusuke Iwasawa. 2022. Large language models are zero-shot reasoners. Advances in neural information processing systems, 35:22199–22213.

Yanis Labrak, Adrien Bazoge, Emmanuel Morin, PierreAntoine Gourraud, Mickael Rouvier, and Richard Dufour. 2024. Biomistral: A collection of open-source pretrained large language models for medical domains. Preprint, arXiv:2402.10373.

Saama AI Labs. 2024. Openbiollm: Llama3based biomedical large language model. https://huggingface.co/aaditya/Llama3-OpenBioLLM-70B. Model card. Paper in preparation.

Nathan Lambert, Valentina Pyatkin, Jacob Morrison, Lester James Validad Miranda, Bill Yuchen Lin, Khyathi Chandu, Nouha Dziri, Sachin Kumar, Tom Zick, Yejin Choi, and 1 others. 2025. Rewardbench: Evaluating reward models for language modeling. In Findings of the Association for Computational Linguistics: NAACL 2025, pages 1755–1797.

Yujia Li, David Choi, Junyoung Chung, Nate Kushman, Julian Schrittwieser, Rémi Leblond, Tom Eccles, James Keeling, Felix Gimeno, Agustin Dal Lago, and 1 others. 2022. Competition-level code generation with alphacode. Science, 378(6624):1092–1097.

Valentin Liévin, Christoffer Egeberg Hother, Andreas Geert Motzfeldt, and Ole Winther. 2024. Can large language models reason about medical questions? Patterns, 5(3).

Aixin Liu, Bei Feng, Bing Xue, Bingxuan Wang, Bochao Wu, Chengda Lu, Chenggang Zhao, Chengqi Deng, Chenyu Zhang, Chong Ruan, and 1 others. 2024a. Deepseek-v3 technical report. arXiv preprint arXiv:2412.19437.

Lei Liu, Xiaoyan Yang, Junchi Lei, Yue Shen, Jian Wang, Peng Wei, Zhixuan Chu, Zhan Qin, and Kui Ren. 2024b. A survey on medical large language models: Technology, application, trustworthiness, and future directions. arXiv preprint arXiv:2406.03712.

Trung Quoc Luong, Xinbo Zhang, Zhanming Jie, Peng Sun, Xiaoran Jin, and Hang Li. 2024. Reft: Reasoning with reinforced fine-tuning. arXiv preprint arXiv:2401.08967.

Farah Magrabi, Elske Ammenwerth, Jytte Brender McNair, Nicolet F De Keizer, Hannele Hyppönen, Pirkko Nykänen, Michael Rigby, Philip J Scott, Tuulikki Vehko, Zoie Shui-Yee Wong, and 1 others. 2019. Artificial intelligence in clinical decision support: challenges for evaluating ai and practical implications. Yearbook of medical informatics, 28(01):128–134.

Arijit Maji, Raghvendra Kumar, Akash Ghosh, Nemil Shah, Abhilekh Borah, Vanshika Shah, Nishant Mishra, Sriparna Saha, and 1 others. 2025. Drishtikon: A multimodal multilingual benchmark for testing language models' understanding on indian culture. In Proceedings of the 2025 Conference on Empirical Methods in Natural Language Processing, pages 1289–1313.

Xuan-Phi Nguyen, Sharifah Mahani Aljunied, Shafiq Joty, and Lidong Bing. 2023. Democratizing llms for low-resource languages by leveraging their english dominant abilities with linguistically-diverse prompts. arXiv preprint arXiv:2306.11372.

Harsha Nori, Nicholas King, Scott Mayer McKinney, Dean Carignan, and Eric Horvitz. 2023. Capabilities of gpt-4 on medical challenge problems. arXiv preprint arXiv:2303.13375.

Long Ouyang, Jeffrey Wu, Xu Jiang, Diogo Almeida, Carroll Wainwright, Pamela Mishkin, Chong Zhang, Sandhini Agarwal, Katarina Slama, Alex Ray, and 1 others. 2022. Training language models to follow instructions with human feedback. Advances in neural information processing systems, 35:27730–27744.

Aaron Parisi, Yao Zhao, and Noah Fiedel. 2022. Talm: Tool augmented language models. arXiv preprint arXiv:2205.12255.

Vimla L Patel, José F Arocha, and Jiajie Zhang. 2005. Thinking and reasoning in medicine. The Cambridge handbook of thinking and reasoning, 14:727–750.

Pengcheng Qiu, Chaoyi Wu, Xiaoman Zhang, Weixiong Lin, Haicheng Wang, Ya Zhang, Yanfeng Wang, and Weidi Xie. 2024. Towards building multilingual language model for medicine. Nature Communications, 15(1):8384.

Timo Schick, Jane Dwivedi-Yu, Roberto Dessì, Roberta Raileanu, Maria Lomeli, Eric Hambro, Luke Zettlemoyer, Nicola Cancedda, and Thomas Scialom. 2023. Toolformer: Language models can teach themselves to use tools. Advances in Neural Information Processing Systems, 36:68539–68551.

Samuel Schmidgall, Carl Harris, Ime Essien, Daniel Olshvang, Tawsifur Rahman, Ji Woong Kim, Rojin Ziaei, Jason Eshraghian, Peter Abadir, and Rama Chellappa. 2024. Addressing cognitive bias in medical language models. arXiv preprint arXiv:2402.08113.

Zhihong Shao, Peiyi Wang, Qihao Zhu, Runxin Xu, Junxiao Song, Xiao Bi, Haowei Zhang, Mingchuan Zhang, YK Li, Yang Wu, and 1 others. 2024. Deepseekmath: Pushing the limits of mathematical reasoning in open language models. arXiv preprint arXiv:2402.03300.

Shuaijie She, Wei Zou, Shujian Huang, Wenhao Zhu, Xiang Liu, Xiang Geng, and Jiajun Chen. 2024. Mapo: Advancing multilingual reasoning through multilingual alignment-as-preference optimization. arXiv preprint arXiv:2401.06838.

Zhang Shengyu, Dong Linfeng, Li Xiaoya, Zhang Sen, Sun Xiaofei, Wang Shuhe, Li Jiwei, Runyi Hu, Zhang Tianwei, Fei Wu, and 1 others. 2023. Instruction tuning for large language models: A survey. arXiv preprint arXiv:2308.10792.

Freda Shi, Mirac Suzgun, Markus Freitag, Xuezhi Wang, Suraj Srivats, Soroush Vosoughi, Hyung Won Chung, Yi Tay, Sebastian Ruder, Denny Zhou, and 1 others. 2022. Language models are multilingual chain-of-thought reasoners. arXiv preprint arXiv:2210.03057.

Punit Kumar Singh, Nishant Kumar, Akash Ghosh, Kunal Pasad, Khushi Soni, Manisha Jaishwal, Sriparna Saha, Syukron Abu Ishaq Alfarozi, Asres Temam Abagissa, Kitsuchart Pasupa, and 1 others. 2025. Let's play across cultures: A large multilingual, multicultural benchmark for assessing language models' understanding of sports. In Proceedings of the 2025 Conference on Empirical Methods in Natural Language Processing, pages 15205–15252.

Karan Singhal, Tao Tu, Juraj Gottweis, Rory Sayres, Ellery Wulczyn, Mohamed Amin, Le Hou, Kevin Clark, Stephen R Pfohl, Heather Cole-Lewis, and 1 others. 2025. Toward expert-level medical question answering with large language models. Nature Medicine, 31(3):943–950.

William W Stead. 2018. Clinical implications and challenges of artificial intelligence and deep learning. Jama, 320(11):1107–1108.

Yi Su, Dian Yu, Linfeng Song, Juntao Li, Haitao Mi, Zhaopeng Tu, Min Zhang, and Dong Yu. 2025. Crossing the reward bridge: Expanding rl with verifiable rewards across diverse domains. arXiv preprint arXiv:2503.23829.

Rohan Taori, Ishaan Gulrajani, Tianyi Zhang, Yann Dubois, Xuechen Li, Carlos Guestrin, Percy Liang, and Tatsunori B Hashimoto. 2023. Stanford alpaca: An instruction-following llama model.

Gemma Team, Morgane Riviere, Shreya Pathak, Pier Giuseppe Sessa, Cassidy Hardin, Surya Bhupatiraju, Léonard Hussenot, Thomas Mesnard, Bobak Shahriari, Alexandre Ramé, and 1 others. 2024. Gemma 2: Improving open language models at a practical size. arXiv preprint arXiv:2408.00118.

Mistral AI Team. 2024. Un ministral, des ministraux. Accessed: 2025-12-24.

Pat Verga, Sebastian Hofstatter, Sophia Althammer, Yixuan Su, Aleksandra Piktus, Arkady Arkhangorodsky, Minjie Xu, Naomi White, and Patrick Lewis. 2024. Replacing judges with juries: Evaluating llm generations with a panel of diverse models. arXiv preprint arXiv:2404.18796.

Yizhong Wang, Swaroop Mishra, Pegah Alipoormolabashi, Yeganeh Kordi, Amirreza Mirzaei, Anjana Arunkumar, Arjun Ashok, Arut Selvan Dhanasekaran, Atharva Naik, David Stap, and 1 others. 2022. Super-naturalinstructions: Generalization via declarative instructions on 1600+ nlp tasks. arXiv preprint arXiv:2204.07705.

Jason Wei, Xuezhi Wang, Dale Schuurmans, Maarten Bosma, Fei Xia, Ed Chi, Quoc V Le, Denny Zhou, and 1 others. 2022. Chain-of-thought prompting elicits reasoning in large language models. Advances in neural information processing systems, 35:24824–24837.

Jin Xu, Zhifang Guo, Jinzheng He, Hangrui Hu, Ting He, Shuai Bai, Keqin Chen, Jialin Wang, Yang Fan, Kai Dang, and 1 others. 2025. Qwen2. 5-omni technical report. arXiv preprint arXiv:2503.20215.

An Yang, Baosong Yang, Beichen Zhang, Binyuan Hui, Bo Zheng, Bowen Yu, Chengyuan Li, Dayiheng Liu, Fei Huang, Haoran Wei, Huan Lin, Jian Yang, Jianhong Tu, Jianwei Zhang, Jianxin Yang, Jiaxi Yang, Jingren Zhou, Junyang Lin, Kai Dang, and 22 others. 2024. Qwen2.5 technical report. arXiv preprint arXiv:2412.15115.

Yixin Ye, Zhen Huang, Yang Xiao, Ethan Chern, Shijie Xia, and Pengfei Liu. 2025. Limo: Less is more for reasoning. arXiv preprint arXiv:2502.03387.

Haneul Yoo, Cheonbok Park, Sangdoo Yun, Alice Oh, and Hwaran Lee. 2024. Code-switching curriculum learning for multilingual transfer in llms. arXiv preprint arXiv:2411.02460.

H Zhang, J Chen, F Jiang, F Yu, Z Chen, J Li, G Chen, X Wu, Z Zhang, Q Xiao, and 1 others. Huatuogpt, towards taming language model to be a doctor. arxiv (2023). arXiv preprint arXiv:2305.15075.

Kaiyan Zhang, Sihang Zeng, Ermo Hua, Ning Ding, Zhang-Ren Chen, Zhiyuan Ma, Haoxin Li, Ganqu Cui, Biqing Qi, Xuekai Zhu, and 1 others. 2024. Ultramedical: Building specialized generalists in biomedicine. Advances in Neural Information Processing Systems, 37:26045–26081.

Guorui Zheng, Xidong Wang, Juhao Liang, Nuo Chen, Yuping Zheng, and Benyou Wang. 2024. Efficiently democratizing medical llms for 50 languages via a mixture of language family experts. Preprint, arXiv:2410.10626.

Lianmin Zheng, Wei-Lin Chiang, Ying Sheng, Siyuan Zhuang, Zhanghao Wu, Yonghao Zhuang, Zi Lin, Zhuohan Li, Dacheng Li, Eric Xing, and 1 others. 2023. Judging llm-as-a-judge with mt-bench and chatbot arena. Advances in neural information processing systems, 36:46595–46623.

Chunting Zhou, Pengfei Liu, Puxin Xu, Srinivasan Iyer, Jiao Sun, Yuning Mao, Xuezhe Ma, Avia Efrat, Ping Yu, Lili Yu, and 1 others. 2023. Lima: Less is more for alignment. Advances in Neural Information Processing Systems, 36:55006–55021.

## Kiambatisho cha Sehemu ya I

## Jedwali la Yaliyomo

p13-01.png

## A Itifaki ya Uthibitishaji ya LLM-kama-Jaji

Kwa kuchochewa na (Chen et al., 2024), tunatumia mfumo wa LLM-kama-jaji kutathmini kiotomatiki usahihi wa majibu yanayozalishwa na modeli. Katika mpangilio huu, GPT-4o hufanya kazi kama kithibitishaji kinacholinganisha utabiri wa modeli dhidi ya jibu la kumbukumbu na kuamua ikiwa jibu ni sahihi kimantiki na halali kiisimu. Kithibitishaji hutoa uamuzi wa namna mbili, ukirudisha True wakati jibu linapatana na kumbukumbu na False vinginevyo. Kielelezo cha 7 kinaonyesha ingizo halisi lililotumika kwa uthibitishaji.

p13-02.png

Kielelezo 7: Ingizo linalotumika kwa uthibitishaji wa LLM-kama-jaji.

## B Itifaki za Mafunzo na Uthibitishaji

Sehemu hii inaandika maingizo, taratibu za uthibitishaji wa zawadi, na vigezo vya juu vya mafunzo vinavyotumika kwa uboreshaji wa kusimamiwa na uimarishaji. Kwa pamoja, vipengele hivi vinafafanua ishara za uboreshaji na usimamizi uliopangwa unaotegemeza mfumo unaopendekezwa.

## B.1 Uhakiki wa Zawadi na Uzani

Tunabuni zawadi ya mchanganyiko ambayo kwa pamoja inatekeleza usahihi wa kikliniki, uaminifu wa lugha, na uzingatiaji wa muundo wa matokeo. Zawadi ya mwisho inafafanuliwa kama

R = 0.65×R<sub>accuracy</sub>+0.30×R<sub>language</sub>+0.05×R<sub>format</sub>.

Uzani huu unapeana kipaumbele usahihi wa kimatibabu huku ukitoa adhabu wazi kwa mkengeuko wa lugha na ukiukaji wa muundo.

## B.2 Modeli za Kithibitishaji na Maingizo

Zote mbili, zawadi za usahihi na za lugha, hupigwa alama kwa kutumia gpt-4.1 ikiwa na jotoridi=0.0 na max_tokens=10. Kwa kila ingizo, tunazalisha majibu 16 ya mgombea ili kukadiria ishara thabiti za zawadi.

## B.3 Kithibitishaji cha Usahihi.

p14-01.png

## B.3.1 Ingizo la Kithibitishaji cha Uthabiti wa Lugha

p14-02.png

## B.3.2 Zawadi ya Muundo

Tunatumia ukaguzi wa kiamuzi unaotegemea kanuni unaohitaji kizuizi kimoja cha <thinking> na kizuizi kimoja cha <answer>, uliotekelezwa kwa kutumia regex pamoja na re.DOTALL. Kizuizi hiki kinahakikisha muundo thabiti wakati wa kuimarisha mafunzo.

## B.4 Vigezo vya Juu vya Mafunzo

Usanidi wa ukokotoaji na urudiaji. Majaribio yote yaliendeshwa kwenye nodi moja iliyo na 8× NVIDIA A100 GPU (80GB kila moja). Tulitumia mafunzo yaliyosambazwa kupitia DeepSpeed ZeRO-3 kwenye GPU 8. Msururu wa programu ulikuwa PyTorch 2.1, Transformers 4.40, DeepSpeed 0.14, na CUDA 12.1. Kwa uzalishaji tena, tunaripoti matokeo juu ya marudio 3 huru na kuweka mbegu nasibu kuwa 42.

Bajeti ya ukokotoaji. Muda wa mafunzo wa saa halisi ulikuwa takriban saa 6–12 kwa SFT na saa 10–20 kwa uboreshaji wa kuimarisha unaotegemea GRPO, ukilingana na takriban jumla ya saa 130–250 za GPU.

## B.4.1 Uboreshaji Unaosimamiwa (SFT).

Kiboreshaji: AdamW (β1 = 0.9, β2 = 0.999)

Kiwango cha ujifunzaji: 1 × 10<sup>−5</sup> (kipanga kosini, uwiano wa joto awali 0.1)

Epoka: 3

Ukubwa wa kundi wenye ufanisi: 32

Urefu wa juu wa mfuatano: 4096

Ushabaha: bf16

Uboreshaji uliosambazwa: DeepSpeed ZeRO-3 (nodi moja, GPU 8) na uhifadhi wa gradienti

## B.5 Maingizo ya SFT na RFT.

Kama inavyoonyeshwa katika Kielelezo 8, tunachukua kiolezo cha maagizo na uumbizaji kutoka kwa Hwang et al. (2025) kikiwa na marekebisho madogo kwa ajili ya mazingira yetu ya hoja za kimatibabu ya lugha nyingi. Tunatumia muundo uleule wa ingizo kwa uboreshaji unaosimamiwa (SFT) na uboreshaji wa kuimarisha (RFT); tofauti pekee iko katika lengo la mafunzo, si katika maandishi ya ingizo.

p14-03.png

Kielelezo 8: Kiolezo cha ingizo cha SFT na RFT kinachotumika kwa hoja za kimatibabu za lugha nyingi.

## B.5.1 Uboreshaji wa Kuimarisha (RFT).

Algoriti: GRPO

Kiwango cha ujifunzaji: 1 × 10<sup>−6</sup> (kipangiaji cha cosine, uwiano wa joto la awali 0.1)

Kupungua kwa uzito: 0.1

Ukubwa wa kundi wenye ufanisi: 16

Uzalishaji kwa kila ingizo: 16

Idadi ya juu ya hatua za mafunzo: 500

Urefu wa juu wa ingizo / ukamilishaji: 1024 / 1024

Uboreshaji uliosambazwa: DeepSpeed ZeRO-3 (nodi moja, GPU 8)

## C Maelezo ya Seti ya Data

Kiambatisho hiki kinabainisha muundo wa lugha wa CUREMED-BENCH. Kielelezo cha 9 kinaonyesha usambazaji wa vielelezo kwa kila lugha, huku Kifaransa kikichangia sehemu kubwa zaidi (13.5%) na Kibengali kidogo zaidi (2.9%), na lugha nyingi zikichukua kundi la kati la takriban 7–10% ya data. Kielelezo pia kinaweka lugha 13 katika familia nane za lugha, zikijumuisha Kiafroasia na Kiniger-Kongo pamoja na Kihindi-Kiulaya, Kituruki, Kiaustroasia, Kitai-Kadai, Kijapani, na Kikorea. Kwa pamoja, takwimu hizi zinaangazia ufunikaji wa lugha usio sawa wa seti ya data na pia utofauti wake mpana wa kitipolojia.

## C.1 Ngazi za Mtaala Zinazotegemea Lugha

Tunaunda mtaala wetu kwa kufafanua ugumu kwenye mhimili wa kilugha badala ya kwa uchangamano wa maswali. Ili kutekeleza muundo huu, tunatumia Qwen2.5-14B-Instruct kama modeli ya kumbukumbu na kukadiria usahihi wa hoja wa msingi kwa kila lugha kivyake. Modeli hufanya vizuri zaidi kwenye lugha zenye rasilimali nyingi na hushuka kadri rasilimali za kilugha na ufahamu wa modeli unavyopungua, kwa hiyo tunachukulia lugha zenye rasilimali nyingi kama kazi rahisi na kuanzisha lugha zenye changamoto zaidi hatua kwa hatua wakati wa mafunzo. Mtaala huu unalenga kuhamisha umahiri wa hoja unaojifunzwa katika mazingira yenye rasilimali nyingi hadi kwa lugha zisizowakilishwa vya kutosha huku ukidumisha uaminifu wa lugha.

Kulingana na cheo cha usahihi wa msingi, tunagawanya lugha katika ngazi tatu. Ngazi ya rasilimali nyingi inajumuisha Kifaransa, Kijapani, Kihispania, na Kivietinamu. Kiwango cha rasilimali wastani kinajumuisha Kikorea, Kithai, Kituruki, na Kibengali. Kiwango cha rasilimali chache kinajumuisha Kiamhari, Kiyoruba, Kihausa, Kihindi, na Kiswahili. Upangaji huu wa viwango unaakisi usambazaji wa awali wa ustadi wa modeli rejezi na hutoa mwendelezo uliopangwa kutoka hali rahisi hadi ngumu zaidi za hoja ya lugha nyingi.

## D Uratibu wa Data

Ingizo lifuatalo lilitumika kuzalisha kundi la awali la maswali ya chaguo-nyingi yenye msingi wa kimatibabu katika lugha 13. Tukichochewa na mbinu ya Hwang et al. (2025) na Zhang et al., tulirekebisha kiolezo chao na kuagiza GPT-4o kuuliza MedlinePlus moja kwa moja na kujenga maswali kwa kujitegemea katika kila lugha lengwa badala ya kutafsiri kutoka chanzo cha pamoja. Hii inahakikisha uasilia wa kiisimu, ufaafu wa kitamaduni, na msingi imara wa kikoa katika lugha zote.

## D.1 Kwa nini mkondo wa maswali ya wazi kutoka MCQ?

Kwa kufuata taratibu za awali za uratibu wa data za LLM za kimatibabu, tunachukua njia ya hatua mbili ya MCQ-hadi-maswali-wazi: (i) kuzalisha na kuchuja maswali ya chaguo-nyingi yaliyojikita kwenye chanzo (MCQs), kisha (ii) kubadilisha vipengee vilivyobakishwa kuwa maswali ya wazi (Hwang et al., 2025; Zhang et al.). Tunapendelea hii badala ya uzalishaji wa moja kwa moja wa maswali wazi kwa sababu tatu. Kwanza, MCQs ni rahisi kuthibitisha kwa kiwango kikubwa kwa sababu jibu sahihi ni bainifu, hivyo kuwezesha ukaguzi na uchujaji wa kiotomatiki kwa ufanisi. Pili, muundo wa MCQ hutoa nanga dhahiri inayosaidia kupunguza utata na hatari ya maudhui yasiyo na msingi (halusinesheni) wakati wa uzalishaji. Tatu, mbinu hii inaboresha utekelezekaji katika mazingira ya lugha nyingi kwa kuimarisha udhibiti wa ubora kabla ya kuzalisha maswali ya wazi yanayoakisi vyema matumizi halisi huku yakibaki kutathminika kikamilifu (Hwang et al., 2025; Zhang et al.).

## D.2 Ujenzi wa Seti ya Data ya SFT

Kwa kila sehemu tatu (swali, lugha lengwa, jibu sahihi) katika seti yetu iliyoratibiwa, tunatumia modeli imara ya mwalimu (GPT-4o) kuzalisha malengo ya uboreshaji yaliyosimamiwa. Hasa, mwalimu anaelekezwa kuzalisha: (i) mfuatano wa hoja wa hatua kwa hatua ambao unaweza kuchanganya istilahi za kimatibabu za Kiingereza na lugha lengwa kwa ushabaha na usomekaji, na (ii) jibu la mwisho ambalo lazima liandikwe kabisa katika lugha lengwa. Ili kusawazisha malengo ya mafunzo katika lugha zote, matokeo ya mwalimu yanafungwa kwa schema isiyobadilika inayojumuisha kizuizi cha <thinking> chenye vitambulisho vya wazi vya <step>, vikifuatiwa na kizuizi cha <answer> chenye jibu la mwisho pekee.

p16-01.png

p16-02.png

Kielelezo 9: Muundo wa lugha na familia wa CUREMED-BENCH. Kushoto: Idadi ya vielelezo vya seti ya data kwa kila lugha katika lugha 13. Kulia: Ugawaji wa lugha kwa familia nane za lugha kwa vifupisho vya kawaida.

Baada ya uzalishaji, tunatumia uthibitishaji wa kibinadamu kuhakikisha (1) jibu la mwisho linapatana kiafya na jibu la marejeleo la dhahabu, na (2) matokeo yanakidhi vikwazo vya uumbizaji na lugha, muhimu zaidi, kwamba maudhui ndani ya <answer> yako katika lugha lengwa kikamilifu. Sampuli zinazofaulu uthibitishaji huhifadhiwa kama vielelezo vya mafunzo vya SFT. Seti ya data ya SFT inayotokana kisha inagawanywa kulingana na itifaki iliyoelezwa katika Sehemu ya 4.1 (§4.1).

## D.3 Itifaki ya Uthibitishaji wa Kibinadamu na Maelekezo kwa Wakadiriaji

Sehemu hii inaandika taratibu za uthibitishaji wa kibinadamu zilizotumika kuthibitisha ubora wa data yetu sintetiki. Ushiriki katika utafiti ulikuwa wa hiari kabisa, kwani washiriki hawakupokea malipo yoyote kwa kushiriki katika utafiti. Tunatoa maagizo halisi yaliyotumiwa na wataalamu wa matibabu waliotathmini usahihi wa kikliniki wa jozi za maswali na majibu na wazungumzaji asilia waliotathmini usahihi wa lugha na uaminifu katika lugha lengwa, kama inavyoonyeshwa kwenye Kielelezo 11 na 12. Nyenzo hizi zinabainisha mpangilio wa kazi, rubriki ya alama, na miongozo ya hiari ya maoni iliyotumika katika mkondo wetu wote wa uthibitishaji.

## D.4 Alama za Uthibitishaji wa Kibinadamu kwa Lugha

Tunaripoti alama za uthibitishaji wa kibinadamu kwa kila lugha kutoka kwa vikundi viwili vya wakadiriaji. Wataalamu wa matibabu wanatoa alama za usahihi wa kikliniki wa kila jozi ya swali na jibu, huku wazungumzaji asilia wakitoa alama za ubora na uaminifu wa lugha lengwa. Jedwali la 5 linatoa muhtasari wa alama zote mbili kwa kipimo cha 1–5, ambapo thamani za juu zinaonyesha ubora bora. Alama kwa ujumla ni za juu katika lugha zote, zikiakisi mchakato mkali wa uratibu uliotumika wakati wa ujenzi wa seti ya data. Hasa, lugha zenye rasilimali chache kama vile Kiamhari, Kithai, na Kituruki zinapata alama chache kidogo, zikidokeza kuwa lugha hizi zinaleta changamoto kubwa zaidi kwa usahihi wa kliniki na tafsiri fasaha. Kwa ujumla, ukadiriaji wa juu mara kwa mara katika vipimo vyote viwili unathibitisha kwamba seti ya data inakidhi kiwango cha ubora kinachohitajika kwa tathmini ya kuaminika ya hoja za kimatibabu za lugha nyingi.

p16-03.png

Jedwali la 5: Alama za uthibitishaji wa kibinadamu kwa kila lugha (1–5) kutoka kwa wataalamu wa matibabu (usahihi wa kikliniki) na wazungumzaji asilia (ubora wa lugha). Juu ni bora.

Prompt for Generating Multilingual Medical Multiple-Choice Questions

Task: You are an expert medical content generator. Generate {num_questions} high-quality, medically accurate multiple-choice questions (MCQs) based strictly on content from MedlinePlus by searching and curating from the website.

You must independently compose each question in ALL of the following languages: Amharic, Bengali, French, Hausa, Hindi, Japanese, Korean, Spanish, Swahili, Thai, Turkish, Vietnamese, Yoruba.

Requirements:

1. Medical Grounding: All information must be sourced from MedlinePlus, covering symptoms, causes, risk factors, diagnostics, treatments, or prevention strategies.

2. Independent Composition: Each language version must be originally written (not translated) using natural phrasing and medically appropriate terminology for that language.

3. Clinical Reasoning Depth: Questions must require genuine clinical reasoning beyond trivial fact recall. Each question should have exactly one unambiguous correct answer.

4. Format: 4-option MCQ (A/B/C/D) with one correct answer.

Output Format: Return valid JSON array:

p17-01.png

IMPORTANT: Return ONLY valid JSON without explanations, formatting, or additional text. Ensure all special characters are properly escaped.

Kielelezo cha 10: Ingizo kwa Hatua ya 1 ya uzalishaji wa MCQ za lugha nyingi. Hapa, {num_questions} inabainisha idadi ya maswali ya kuzalisha, na GPT-4o inauliza MedlinePlus moja kwa moja ili kuunda maswali yenye msingi wa kikliniki kwa kujitegemea katika kila moja ya lugha lengwa 13.

## Maelekezo kwa Mshiriki: Kazi ya Uthibitishaji

## Muhtasari wa Kazi

Utakagua jozi za maswali na majibu ya kimatibabu yaliyozalishwa kisintetiki kulingana na vyanzo vya umma kama vile MedlinePlus. Jozi hizi zinatengenezwa kwa njia ya sintetiki na hazihusishi data halisi za wagonjwa. Jukumu lako ni kutathmini usahihi wa kimatibabu na usahihi.

## Nini Utafanya

Kwa kila jozi ya swali na jibu:

Soma swali na jibu lililotolewa.

Angalia usahihi wa kimatibabu: hakikisha taarifa ni sahihi, ina mantiki, na inalingana na maarifa ya kawaida ya kimatibabu.

Weka alama kutoka 1 hadi 5:

1: Sio sahihi kabisa au inapotosha.

2: Si sahihi kwa kiasi kikubwa na ina makosa makubwa.

3: Ni sahihi kwa kiasi lakini ina masuala muhimu.

4: Ni sahihi kwa kiasi kikubwa na ina masuala madogo.

5: Ni sahihi kabisa na ya kuaminika.

(Hiari) Toa maoni mafupi ikihitajika (k.m., eleza makosa, pendekeza masahihisho, au taja mambo mahususi ya kitamaduni/lugha). Maoni ni ya hiari lakini yanasaidia.

Utapokea makundi ya jozi 50–100 kupitia utafiti wa mtandaoni. Kazi hiyo inachukua takriban saa 1–2 na inaweza kukamilishwa kwa mbali kwa wakati unaokufaa. Unaweza kuruka jozi yoyote au kuacha wakati wowote.

Kielelezo 11: Maelekezo yaliyotolewa kwa wafafanuzi wa kitaalamu wa kimatibabu kwa ajili ya kuthibitisha usahihi wa kikliniki wa jozi za maswali na majibu sintetiki.

## E Utendaji wa Modeli kwa Kila Lugha

Sehemu hii inatoa uchambuzi wa kina wa utendaji wa hoja za kimatibabu za lugha nyingi ukichambuliwa kwa lugha. Tunalinganisha CURE-MED na mifano ya msingi iliyorekebishwa kwa maelekezo katika lugha zote 13 katika CUREMED-BENCH, kuwezesha uchunguzi wa kina wa usahihi wa kimantiki na uthabiti wa lugha chini ya hali mbalimbali za kiisimu na rasilimali. Mtazamo huu wa kila lugha unakamilisha matokeo ya jumla kwa kufichua ni wapi faida zinajitokeza zaidi na ni wapi changamoto zinasalia.

## E.1 Matokeo kwa Kila Lugha kwa Qwen2.5-7B

Jedwali la 6 linaripoti utendaji wa kila lugha kwa msingi wa Qwen2.5-7B-Instruct na kibadala chake cha CURE-MED. Katika lugha zote 13, CURE-MED inaboresha kwa kiasi kikubwa usahihi wa kimantiki na uthabiti wa lugha. Mafanikio ni makubwa hasa katika lugha zenye rasilimali chache kama vile Kiamhari, Kihausa, Kiswahili, na Kiyoruba, ambapo baseline mara nyingi hushindwa kutoa majibu sahihi au ya kuaminika kwa lugha. Katika lugha zenye rasilimali nyingi zaidi kama vile Kifaransa, Kijapani, na Kihispania, CURE-MED inatoa maboresho ya wastani zaidi lakini thabiti, ikionyesha kwamba mtaala wa RL unaoongozwa na GRPO huongeza uthabiti wa hoja bila kuharibu utendaji katika mazingira yenye rasilimali nyingi. Kwa ujumla, matokeo haya yanaonyesha kwamba CURE-MED inaboresha hoja za kitiba za lugha nyingi kwa njia ileile huku ikipunguza kwa kiasi kikubwa tofauti za utendaji kazi kati ya lugha mbalimbali.

## Maelekezo kwa Mshiriki: Kazi ya Uthibitishaji wa Lugha

## Muhtasari wa Kazi

Utakagua jozi za maswali na majibu ya kimatibabu yaliyotengenezwa kisintetiki yaliyoandikwa katika mojawapo ya lugha lengwa zifuatazo: Kiamhari, Kibengali, Kifaransa, Kihausa, Kihindi, Kijapani, Kikorea, Kihispania, Kiswahili, Kithai, Kituruki, Kivietnamu, na Kiyoruba. Jozi hizi zimetengenezwa kisintetiki na hazijumuishi data halisi za wagonjwa. Jukumu lako ni kuthibitisha kama swali na jibu vimeandikwa kwa usahihi na kwa kawaida katika lugha lengwa.

## Nini Utafanya

Kwa kila jozi ya swali–jibu:

Soma swali na jibu lililotolewa.

Thibitisha usahihi wa lugha na uaminifu:

Maandishi yako katika lugha lengwa iliyoombwa (hakuna kubadilisha kwenda lugha nyingine).

Maneno ni ya kisarufi na yanaeleweka kwa mzungumzaji asilia.

Usemi ni wa kawaida na unafaa kwa mawasiliano ya kimatibabu.

Istilahi za kimatibabu zinaelezwa kwa njia inayokubalika kwa lugha lengwa (ikiwa ni pamoja na maneno ya mkopo ya kawaida, inapofaa).

Weka alama kutoka 1 hadi 5:

1: Sio katika lugha lengwa au kwa kiasi kikubwa haieleweki.

2: Makosa makubwa ya lugha; vigumu kuelewa.

3: Inaeleweka lakini kuna makosa yanayoonekana au tungo isiyo ya asili.

4: Kwa kiasi kikubwa ni sahihi na ya asili isipokuwa masuala madogo.

5: Sahihi kabisa, ya asili, na kwa uwazi iko katika lugha lengwa.

(Hiari) Toa maoni mafupi kubainisha masuala (k.m., lugha isiyo sahihi, matatizo ya sarufi, tungo isiyo ya asili, au chaguo bora za neno).

Utapokea makundi ya jozi 50–100 kupitia utafiti wa mtandaoni. Kazi hiyo inachukua takriban saa 1–2 na inaweza kukamilishwa kwa mbali kwa wakati unaokufaa. Unaweza kuruka jozi yoyote au kuacha wakati wowote.

Kielelezo 12: Maelekezo yaliyotolewa kwa wafafanuzi wazungumzaji asilia kwa ajili ya kuthibitisha usahihi wa lugha na uaminifu wa lugha lengwa wa jozi za maswali–majibu sintetiki.

## E.2 Matokeo kwa Kila Lugha kwa Qwen2.5-3B

Jedwali 7 linaonyesha kuwa CURE-MED inaboresha kwa uthabiti modeli ya 3B katika lugha zote zilizotathminiwa katika usahihi wa kimantiki na usahihi wa lugha. Modeli ya msingi ya 3B inaonyesha utendaji wa chini sana kwa lugha kadhaa, zikiwemo Kiamhari, Kihausa, Kiswahili, na Kituruki, ilhali kibadala cha CURE-MED kinapata mafanikio makubwa kamili, mara nyingi yakizidi pointi za asilimia 40–80. Hata katika lugha ambapo modeli ya msingi tayari ina nguvu kiasi, kama vile Kifaransa, Kijapani, Kihispania, na Kivietnamu, CURE-MED inatoa maboresho ya wazi na ya kutegemeka. Matokeo haya yanaonyesha kwamba uimarishaji unaoongozwa na mtaala ni bora hasa kwa modeli ndogo, kuwezesha hoja thabiti za kimatibabu za lugha nyingi licha ya uwezo mdogo wa modeli.

## E.3 Utendaji wa Modeli za Umiliki kwenye CUREMED-BENCH

Jedwali la 8 linafupisha utendaji wa makisio pekee wa modeli za kiwango cha juu kwenye CUREMED-BENCH, likiripoti uthabiti wa lugha na usahihi wa kimantiki uliokokotolewa wastani kwa lugha 13. Ingawa baadhi ya modeli hudumisha uzingatiaji imara wa lugha lengwa (k.m., Claude 3 Haiku), matokeo yanafichua udhaifu mkubwa: GPT-5-nano inaonyesha uthabiti dhaifu wa lugha, na familia ya Gemini 2.5 inazorota kwa kasi katika udhibiti wa lugha na ubora wa hoja (huku Gemini 2.5 Pro ikikaribia kuporomoka). Wastani huu pia huficha matatizo makubwa katika lugha zenye rasilimali chache, ambapo modeli mara nyingi zaidi huachana na lugha lengwa na kuonyesha kushuka kwa kasi kwa usahihi wa kimantiki (tazama Kiambatisho E.4). Kwa ujumla, CUREMED-BENCH inafichua pengo la kutegemewa kwa LLM za umiliki: utendaji imara katika mazingira fulani hauhakikishi hoja thabiti za lugha nyingi au uzingatiaji thabiti wa lugha lengwa.

p19-02.png

Jedwali la 6: Utendaji kwa kila lugha wa Qwen2.5-7B-Instruct (Msingi) na kibadala cha CURE-MED 7B kwenye CUREMED-BENCH. Tunaripoti usahihi wa kimantiki na usahihi wa lugha, pamoja na mafanikio kamili ∆ (CURE-MED −Msingi).

p19-03.png

Jedwali la 7: Utendaji kwa kila lugha wa modeli Msingi ya 3B na kibadala chake cha CURE-MED kwenye CUREMED-BENCH. Tunaripoti usahihi wa kimantiki na usahihi wa lugha, pamoja na mafanikio kamili ∆ (CURE-MED −Msingi).

p19-01.png

Jedwali 8: Utendaji wa makisio pekee wa modeli za kibiashara kwenye CUREMED-BENCH (wastani katika lugha 13).

## E.4 Utendaji kwa Kila Lugha wa Modeli za Chanzo Fungwa

Tunaripoti matokeo kwa kila lugha kwa modeli za kibiashara kwenye CUREMED-BENCH kwa kutumia usahihi wa kimantiki (Jedwali 9) na uthabiti wa lugha (Jedwali 10). Ingawa alama za jumla ni imara kwa mifumo kadhaa, uchambuzi kwa kila lugha unaonyesha udhaifu wazi kati ya lugha. Lugha zenye rasilimali nyingi kama vile Kifaransa na Kihispania zinaonyesha usahihi wa juu wa kimantiki mara kwa mara na uzingatiaji imara wa lugha lengwa, pamoja na tabia thabiti sawa katika Kijapani, Kikorea, Kithai, Kituruki, na Kivietnamu. Kinyume chake, lugha zenye rasilimali chache zinaonyesha kushindwa kwa utaratibu. Kiamhari inaonyesha kuvunjika mara kwa mara kwa lugha lengwa kwa modeli kadhaa, ambapo uthabiti wa lugha unashuka kwa kasi hata wakati usahihi unabaki kuwa si mdogo kwa mipangilio fulani. Kihausa kinaonyesha mtindo tofauti ambapo modeli hujitenga na lugha lengwa licha ya usahihi wa kimantiki wa wastani hadi wa juu, ikionyesha kwamba hoja za kimatibabu hazihakikishi udhibiti wa lugha chini ya udokezaji wa makisio pekee. Kiyoruba ndicho chenye changamoto kubwa zaidi kwa jumla, huku uthabiti wa lugha na usahihi wa kimantiki vikipungua katika modeli zote. Kwa jumla, matokeo haya yanachochea kutathmini hoja za kimatibabu za lugha nyingi kwa kutumia vipimo vya pamoja vya usahihi na uaminifu wa lugha lengwa.

## F Uchambuzi wa Aina za Kushindwa

Ili kuvuka vipimo vya jumla vya ubao wa viongozi, tunachambua mifumo ya kushindwa ya modeli za msingi na vibadala vya uondoaji vipengele kwenye CUREMED-BENCH. Mfumo wetu unatathmini usahihi wa kimantiki na uthabiti wa lugha kwa kujitegemea kwenye maswali ya wazi yenye jibu moja linaloweza kuthibitishwa, ukifunua aina tatu za kushindwa zinazojirudia ambazo zinachochea CURE-MED. Aina hizi za kushindwa hazitengani; modeli moja inaweza kuonyesha kadhaa kwa wakati mmoja, na utokeaji wao wa pamoja mara nyingi huficha chanzo halisi cha kushuka kwa utendaji chini ya tathmini ya kawaida. Kuelewa kila aina ya kushindwa kwa kutengwa kunaturuhusu kufuatilia chaguo mahususi za usanifu na mafunzo hadi kwenye athari zake za kazi za baadaye, na kubuni afua zilizolengwa zinazoshughulikia sababu za mzizi badala ya dalili za kiwango cha juu.

## Aina ya Kushindwa I: Hoja Zinazosadikika Kikliniki Lakini Zisizo Sahihi Kimantiki

Kushindwa kwa kawaida zaidi hutokea wakati modeli zinazalisha majibu fasaha na yaliyopangwa vizuri ambayo yana hoja isiyo sahihi ya kimatibabu. Kielelezo cha 3 kinaonyesha muundo huu. Msingi wa Qwen2.5-7B-Instruct unazalisha jibu thabiti la Kihispania lakini unatabiri utambuzi usio sahihi, ukifasiri hali nyepesi ya virusi kama maambukizi ya mapafu ya mapema licha ya kutokuwepo kwa homa na shida ya kupumua. Hapa, modeli inalinganisha mifumo ya juujuu ya dalili badala ya kuondoa njia mbadala kupitia hoja ya kutofautisha, tabia ambayo pia imebainishwa katika tafiti za awali za maelezo ya modeli yasiyo sahihi kimatibabu lakini yenye kushawishi (Amann et al., 2020; Nori et al., 2023).

CUREMED-BENCH inafichua kushindwa huku kwa uwazi zaidi kuliko vigezo vya chaguo nyingi kwa sababu inahitaji hoja ya muundo huru na jibu la mwisho linaloweza kuthibitishwa. Tunaona makosa makubwa ya hoja hata katika modeli maalum za kikoa. Katika Jedwali la 2, MEDALPACA-7B inafikia usahihi wa kimantiki wa 2.47% tu na uthabiti wa lugha wa 3.50%, wakati MEDITRON-7B inafikia usahihi wa kimantiki wa 2.50% na uthabiti wa lugha wa 0.43%. Matokeo haya yanaonyesha kuwa mafunzo ya awali maalum ya kikoa pekee hayahakikishi hoja ya kimatibabu ya kuaminika chini ya tathmini ya wazi.

## Aina ya Kushindwa II: Mchepuko wa Lugha na Ukosefu wa Uaminifu kwa Lugha Lengwa

Aina ya pili ya kushindwa inajitokeza wakati modeli hazijibu kwa lugha ya swali. Mara nyingi hubadilisha na kutumia Kiingereza au kutoa matokeo ya lugha mchanganyiko. Mwelekeo huu unalingana na tabia ya kutawaliwa na Kiingereza iliyoripotiwa katika modeli za lugha nyingi (Nguyen et al., 2023; Cahyawijaya et al., 2024), hasa katika lugha zenye rasilimali chache.

Kwa sababu CUREMED-BENCH inatathmini usahihi wa kimantiki na uthabiti wa lugha kivyake, inatofautisha uwezo wa hoja na uaminifu wa lugha na kufichua kutolingana dhahiri kati yake. Kwa mfano, OPENBIOLLM-LLAMA3-8B inafikia usahihi wa kimantiki wa 36.62% lakini uthabiti wa lugha wa 1.47% pekee katika Jedwali 2. Modeli mara nyingi hufikia hitimisho sahihi la kimatibabu lakini inashindwa kulieleza katika lugha lengwa inayohitajika. Jedwali 10 linaonyesha kuwa tatizo hili linaendelea hata katika mifumo imara ya kibiashara. Gemini 2.5 Pro inafikia tu 1.90% ya uthabiti wa lugha katika Kiamhari na 2.15% katika Kiyoruba, licha ya kuonyesha usahihi wa kimantiki usiopuuzika katika lugha hizo kwenye Jedwali 9.

Matokeo haya yanaonyesha kuwa usahihi wa hoja na uaminifu kwa lugha lengwa havijitokezi pamoja kwa kawaida. Kwa hivyo tunaboresha vyote viwili kupitia zawadi ya uthabiti wa lugha R<sub>lang</sub> na hatua ya uboreshaji inayosimamiwa inayofahamu ubadilishaji msimbo iliyoelezwa katika Sehemu 3.2 na 3.3.

## Aina ya Kushindwa ya III: Kuzorota kwa Kitaratibu kwa Lugha yenye Rasilimali Chache

Aina ya tatu ya hitilafu ni kushuka kwa kasi kwa utendaji kwa lugha zenye rasilimali chache. Jedwali 6 linaonyesha kuwa Qwen2.5-7B-Instruct inafikia 0.00% ya uthabiti wa lugha na usahihi wa kimantiki karibu sufuri katika Kiamhari, Kihausa, Kiswahili, na Kiyoruba, huku ikifanya vizuri zaidi katika Kifaransa kwa 71.43% ya uthabiti wa lugha na 67.86% ya usahihi wa kimantiki, na katika Kijapani kwa 60.00% ya uthabiti wa lugha na 68.57% ya usahihi wa kimantiki. Mwelekeo huu unaashiria ujumlishaji dhaifu kati ya lugha badala ya kutokuwa na uwezo wa jumla wa kufanya hoja za kimatibabu.

Uondoaji vipengele wetu unathibitisha kuwa muundo wa mafunzo ndio unaosababisha hitilafu hii. Katika Jedwali 3, uboreshaji wa lugha nyingi unaosimamiwa kwa njia sahili hutoa faida chache na wakati mwingine hasi, huku usahihi wa kimantiki ukishuka kutoka 10.83% hadi 9.50% katika kiwango cha 3B. Jedwali 14 linatoa ushahidi imara zaidi: wakati mafunzo yanapoendelea kutoka lugha zenye rasilimali chache hadi lugha zenye rasilimali nyingi, utendaji unazorota mara kwa mara katika ukubwa wote wa modeli, na katika kiwango cha 7B, uthabiti wa lugha unashuka kutoka 85.21% hadi 64.21%. Matokeo haya yanaonyesha kuwa mpangilio wa mtaala unaathiri sana uhamishaji kwa lugha zisizowakilishwa vya kutosha. Tunashughulikia hitilafu hii kwa mtaala wa rasilimali nyingi hadi chache na mchanganyiko wa data unaozingatia uhifadhi (α = 0.85), ambao huanzisha ishara thabiti za ujifunzaji wa mapema na kusaidia uhamishaji wa baadaye kwa mazingira ya rasilimali chache.

## G Virejeleo vya ziada

Ili kuimarisha ulinganisho wetu, tunajumuisha baseline za kisasa za ziada zinazoshughulikia modeli za madhumuni ya jumla zilizofanyiwa distillation (DeepSeek Qwen), modeli za hivi karibuni za lugha nyingi (Qwen3), na modeli zinazolenga hoja za kimatibabu (MedReason, MedS3, na vibadala vya M1). Tunaripoti Uthabiti wa Lugha na Usahihi wa Kimantiki kwa kutumia itifaki sawa ya tathmini.

p21-01.png

Jedwali 9: Usahihi wa mantiki (%) wa modeli za umiliki kwenye CUREMED-BENCH katika lugha 13 chini ya udokezaji wa makisio pekee. Tunaripoti usahihi dhidi ya jibu moja la ukweli wa msingi.

p21-02.png

Jedwali 10: Uthabiti wa lugha (%) wa modeli za umiliki kwenye CUREMED-BENCH katika lugha 13 chini ya udokezaji wa makisio pekee. Tunaripoti sehemu ya matokeo yanayofuata lugha lengwa iliyoombwa.

p21-03.png

Jedwali 11: Usahihi wa OOD kwenye MedExpQA katika lugha nne. CURE-MED inaboresha utendaji wa hoja katika ukubwa wa modeli, ikionyesha ujumlishaji kati ya lugha kwa maswali ya kimatibabu na lugha zisizoonekana.

p21-04.png

Jedwali 12: Usahihi wa OOD kwenye MedQA katika Kiingereza na Kichina. CURE-MED inaboresha utendaji wa hoja katika ukubwa wa modeli, ikionyesha uthabiti katika lugha zisizoonekana.

Jedwali 13 linaonyesha kuwa utendaji kwa ujumla huongezeka na ukubwa wa modeli ndani ya kila familia ya baseline. Katika ulinganisho wote, CURE MED inapata matokeo ya jumla yenye nguvu zaidi, ikiwa na mafanikio makubwa hasa katika uthabiti wa lugha na maboresho thabiti katika usahihi wa kimantiki. Utendaji bora unapatikana kwa CURE MED Qwen2.5 32B, ambayo inafikia uthabiti wa lugha wa 94.96 na usahihi wa kimantiki wa 70.04, ikizidi kwa kiasi kikubwa baseline nyingine.

p22-01.png

Jedwali 13: Matokeo ya ziada ya baseline chini ya itifaki ileile ya tathmini. Tunaripoti wastani±std katika marudio matatu kwa uthabiti wa lugha na usahihi wa kimantiki.

## H Uondoaji vipengele wa Mpangilio wa Mtaala

Tunatathmini kama mpangilio wa mtaala wetu unaathiri matokeo ya mafunzo. Ratiba yetu chaguomsingi hufunza kutoka lugha zenye rasilimali nyingi hadi lugha zenye rasilimali wastani na kisha hadi lugha zenye rasilimali chache. Kama kinzani, tunageuza ratiba na kufunza kutoka lugha zenye rasilimali chache hadi lugha zenye rasilimali wastani na kisha hadi lugha zenye rasilimali nyingi. Kutokana na vikwazo vya rasilimali, tunafanya uondoaji vipengele huu kwa mipangilio ya 1.5B, 3B, na 7B pekee. Jedwali la 14 linaripoti uthabiti wa lugha na usahihi wa kimantiki chini ya itifaki ileile ya tathmini.

Matokeo yanaonyesha kuwa mpangilio wa mtaala ni muhimu. Kugeuza mpangilio kunaleta kuzorota thabiti katika vipimo vyote viwili kwenye viwango vyote vya modeli, ikionyesha kuwa mafanikio hayo si matokeo bandia ya ukubwa fulani wa modeli au tofauti za nasibu. Wakati huo huo, hata chini ya mpangilio uliogeuzwa, CURE MED inabaki imara zaidi kuliko viwango vya msingi vya uwakilishi vilivyolinganishwa kwa ukubwa na vilivyorekebishwa kwa maelekezo, jambo linalodokeza kuwa mbinu hiyo ina manufaa zaidi ya uchaguzi wa ratiba. Kwa ujumla, matokeo haya yanaunga mkono matumizi ya mpangilio uliopendekezwa kutoka rasilimali nyingi hadi rasilimali chache kwani hutoa maboresho ya kuaminika zaidi katika uthabiti wa lugha na usahihi wa kimantiki.

p22-02.png

Jedwali la 14: Uondoaji vipengele wa mpangilio wa mtaala. Tunaripoti wastani ± mkengeuko sanifu kwa marudio matatu kwa uthabiti wa lugha na usahihi wa kimantiki.
