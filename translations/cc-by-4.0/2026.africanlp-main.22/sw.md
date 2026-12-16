> Machine translation (sw) of "Sample-Size Scaling of the African Languages NLI Evaluation" by Anuj Tiwari, Oluwapelumi Ogunremu, Terry Oko-odion, Jesujuwon Egbewale, Hannah Sopuruchi Nwokocha, https://aclanthology.org/2026.africanlp-main.22/, licensed Creative Commons Attribution 4.0 International (https://creativecommons.org/licenses/by/4.0/). Translation by Ernst van Gassen (Arktos AI Lab), made with open models (fix-deepseek-v4-pro, fix-qwen3.5-397b, glossary, madlad-7b, qwen3.6-27b); checked against the original by automated review, and sentences with errors were replaced by another open-model translation; not reviewed by a human; changes were made.

## Kupanuka kwa Ukubwa wa Sampuli ya Tathmini ya NLI ya Lugha za Afrika

Anuj Tiwari, Oluwapelumi Ogunremu, Terry Oko-odion, Jesujuwon Egbewale, Hannah Sopuruchi Nwokocha

**Taasisi**  
Anuj Tiwari1, Oluwapelumi Ogunremu2, Terry Oko-odion3, Jesujuwon Egbewale4,  
Hannah Nwokocha5  
Noida Institute of Engineering and Technology1, ML Collective1,2,3,4,5  
, , ,  
, 

## Muhtasari

Lugha za Afrika zina data iliyolebishwa kidogo sana, na haijabainika kama kuongeza idadi ya data ya ufafanuzi kunaboresha ufanisi wa hatua zinazofuata kwa uaminifu. Utafiti huu ni utafiti wa kimfumo wa kuongeza ukubwa wa sampuli wa makisio ya lugha asilia (NLI) kwenye lugha 16 za Afrika kulingana na benchmark ya AfriXNLI. Katika mazingira yaliyodhibitiwa, miundo miwili ya Transformer ya lugha nyingi yenye takriban vigezo bilioni 0.6, XLM-R Large iliyorekebishwa kwa XNLI na AfroXLM-R Large, hujaribiwa kwa saizi za sampuli za kati ya mifano 50 na 500 iliyo na lebo na matokeo yao hukokotolewa wastani katika mikimbio ya sampuli ndogo nasibu. Kinyume na imani ya kawaida ya ongezeko la kimonotoni pamoja na ongezeko la data, tunapata tabia ya ukuaji inayozingatia lugha kwa kiasi kikubwa na mara nyingi isiyo ya kimonotoni. Baadhi ya lugha zinaonyesha kufikia kiwango cha juu mapema au kupungua kwa utendaji kadri ukubwa wa sampuli unavyoongezeka, pamoja na tofauti kubwa katika mazingira ya rasilimali chache. Matokeo haya yanaonyesha kuwa kiasi cha data si cha kutosha kuhakikisha faida thabiti kwa NLI ya Afrika, na hivyo kuhitajika kwa uundaji wa seti za data zinazozingatia lugha na mikakati imara zaidi ya uundaji wa mifano ya lugha nyingi.

## 1 Utangulizi

Maendeleo ya hivi karibuni katika NLP yamechochewa na mafunzo makubwa ya awali na upatikanaji wa kiasi kikubwa cha data zilizo na lebo. Hata hivyo, maendeleo hayo yamefaida zaidi lugha zenye rasilimali nyingi kwa usawa duni na lugha nyingi za Afrika bado hazijachunguzwa kwa kina katika viwango vya mafunzo na tathmini. Kwa hiyo, tatizo kuu la NLP ya lugha nyingi na yenye rasilimali chache ni kujifunza utendaji wa mifano kuhusiana na kiasi cha data iliyo na lebo kinachopatikana. Moja ya dhana zinazotumiwa sana katika ujifunzaji wa mashine ni kwamba kadiri data zaidi na zaidi zinavyowekewa lebo, ndivyo utendaji utakavyokuwa bora zaidi katika kazi za mwisho. Ingawa dhana hii kwa kawaida ni kweli katika mazingira yenye rasilimali nyingi, bado haijasomiwa kwa makini katika hali ya lugha zenye rasilimali chache hasa lugha za Afrika zenye sifa mbalimbali za kina na za kimorfolojia. Kwa vitendo, ufafanuzi ni ghali, na upanuzi wa seti ya data bila ishara wazi ya faida unaweza kuwa usio na ufanisi au hata kukwamisha maendeleo.

Makala hii inatoa uchambuzi wa tabia ya inferensia ya lugha asilia (NLI) kuhusiana na kiasi cha data iliyoandikwa katika mifano ya lugha za Kiafrika kwa kutumia benchmark ya AfriXNLI. Badala ya kupendekeza mifano mipya au seti za data, lengo letu ni kuelezea tabia ya ukubwa, utulivu wa utendaji, na tofauti kati ya lugha na mifano chini ya hali za majaribio zilizodhibitiwa. Hasa, tunajibu maswali yafuatayo ya utafiti:

RQ1: Je, data kubwa iliyo na lebo huathiri vyema utendaji wa NLI wakati wa kutumia lugha za Kiafrika katika AfriXNLI?

Swali la Utafiti 2: Jinsi gani tabia ya ukubwa inavyobadilika kati ya lugha na mifano?

RQ3: Ni kwa kadiri gani mielekeo inayoonekana ni thabiti chini ya sampuli ndogo nasibu?

Kwa kujibu maswali haya, tunatumaini kutoa mapendekezo ya kiutendaji kwa mazoezi ya ujenzi na tathmini ya seti za data katika NLP ya Afrika, pamoja na mahitaji kuhusu matarajio ya ukubwa wa data katika matatizo ya mantiki ya maana yenye rasilimali ndogo.

## 2 Kazi Zinazohusiana

Viwango vya NLP Vinavyotumia Lugha Nyingi na Afrika Utafiti wa sasa umechangia katika maendeleo ya NLP ya lugha za Afrika kwa kueneza viwango vya sasa na kukuza zana mpya za tathmini. AfriXNLI ni toleo lililotafsiriwa na binadamu la benchmark ya XNLI ya lugha mbalimbali za Afrika, kinachoruhusu kutathmini inferensia ya lugha asilia ya binadamu katika hali ya rasilimali ndogo (Community, 2024) kwa njia iliyounganishwa.

MasakhaNER inatoa mfumo wa utambuzi wa huluki zenye majina kwa kiwango kikubwa katika lugha kumi za Afrika, na mradi huu unathibitisha kuwa ujenzi wa seti unaoongozwa na jamii una ufanisi katika NLP ya Afrika (Adelani et al., 2021). AfroLID inatoa zana za kutambua lugha za neva, ikijumuisha lugha 517 barani Afrika, na kuongeza kwa kiasi kikubwa upatikanaji wa lugha ikilinganishwa na mifumo ya awali ya lugha nyingi (Adebara et al., 2022). Mashirikiano haya yote yanaonyesha maendeleo ya muda mrefu kuelekea kubaini nyenzo za tathmini za lugha za Afrika katika muktadha wa NLP ya lugha nyingi.

Sheria za Ukuaji wa Data na Ufanisi Katika mazingira yenye rasilimali nyingi, mifano ya lugha inaonyesha tabia ya kukua inayoweza kutabirika. (Kaplan et al., 2020) inaonyesha kwamba hasara ya uundaji wa mifano ya lugha hupungua kulingana na utegemezi wa sheria ya nguvu kwa ukubwa wa mfano na ukubwa wa seti ya data. (Hoffmann et al., 2022) pia wanaonyesha kuwa mafunzo bora ya kukokotoa hutegemea data nyingi kwa uwiano, kwani mfano wa Chinchilla unaweza kushinda mifano mikubwa zaidi iliyofundishwa kwa data ndogo. (Muennighoff et al., 2023) hata hivyo wanaasisi kuwa uboreshaji wa utendaji hupungua haraka katika mazingira yenye vikwazo vya data, na kukokotoa zaidi au kurudia data hutoa ongezeko dogo tu katika utendaji. Matokeo haya yanaleta shaka juu ya ukweli kwamba sheria za kawaida za ukubwa zinaweza kutumika moja kwa moja kwa mazingira ya rasilimali ndogo na lugha nyingi.

Data Scaling in Low-Resource NLP (Eiselen na Gaustad, 2023) inachunguza athari za ukubwa wa data za mafunzo juu ya utendaji katika lugha za Kiafrika kwa kuzingatia hasa lugha mbalimbali za Afrika Kusini. Wanaonyesha kuwa ingawa seti ndogo za data zinaweza kutumika kupata miundo yenye manufaa, lugha zenye mofolojia changamano na unganishi zinahitaji data nyingi zaidi ili kutoa utendaji sawa. Umuhimu wa muundo wa lugha kuhusiana na ufanisi wa data unafunuliwa katika kazi hii. Hata hivyo, walijaribu tu mifano inayotegemea upachikaji na matatizo kama vile kuweka lebo za aina za maneno na wanauliza swali la wazi la tabia kuhusu upanuzi wa data katika matatizo ya hoja za semantiki na mifano ya lugha ya kisasa iliyofunzwa awali na kuboreshwa.

Lugha za Afrika: Ukosefu wa Data na Benchmarking Uwakilishi mdogo wa mfumo (Hussen et al., 2025) inaripoti kuwa leo hii sehemu ndogo tu ya lugha 2000+ za Afrika zimefundishwa katika modeli kubwa ya lugha za kisasa, na kwamba uwanja wa lugha za Afrika umewakilishwa vibaya 15 ikilinganishwa na uwakilishi wake duniani kote. (Adebara na Abdul-Mageed, 2022) wanahusisha upungufu huo na ukweli kwamba lugha za Kiafrika hazipati msaada kutokana na muundo wa sasa wa maendeleo ya lugha kubwa, na haziwakilishwi ipasavyo ikilinganishwa na usambazaji wao duniani. Miradi ya hivi karibuni ya benchmark kama AfroBench (Ojo et al., 2025) na IrokoBench (Adelani et al., 2025) inapanua tathmini hadi lugha za Afrika na makundi ya kazi, kama vile hoja na uelewa wa lugha asilia. Pamoja na utafiti huu ulioenea, ni dhahiri kwamba vigezo hivi daima huonyesha tofauti kubwa za utendaji kati ya lugha za Afrika na lugha zenye rasilimali nyingi, na kwamba bado kuna masuala yanayoendelea katika uundaji wa mifano na tathmini.

Mifano ya Uwakilishi wa Lugha Nyingi Visimbuzi vya lugha nyingi kama vile mBERT (Devlin et al., 2019) na XLM-R (Conneau et al., 2020), ambavyo vina mafunzo yanayotegemea mafunzo ya awali kwenye lugha nyingi, hutumika kwa kawaida kama viwango vya msingi vya NLP ya lugha nyingi. (Conneau et al., 2020) wanaonyesha kwamba mafunzo ya awali ya lugha nyingi huboresha kwa kiasi kikubwa jaribio la kati ya lugha la XLM-R, hasa katika lugha zenye rasilimali chache. Ingawa mifano hii inaweza kuonyeshwa kuwa na ufanisi katika uhamisho wa zero-shot, jinsi inavyojibu kwa viwango vinavyoongezeka vya data ya lugha moja ya Kiafrika haijachunguzwa kikamilifu. Utafiti wetu unakamilisha fasihi hii kwa kutoa uchunguzi wa kimajaribio wa jinsi utendaji unavyobadilika kulingana na ukubwa wa sampuli katika NLI ya lugha za Afrika.

## 3 Mpangilio wa Majaribio

## 3.1 Seti ya Data

Tunatumia kiwango cha AfriXNLI, ambacho kinajumuisha jozi za sentensi za NLI zilizotafsiriwa kwa lugha mbalimbali za Afrika. Tunatumia lugha 16 katika majaribio yetu ambazo zinachukua aina mbalimbali za familia za lugha, maandishi, na sifa za kitipolojia zinazowakilishwa katika AfriXNLI. Majaribio yote yanafanywa kwenye sehemu za jaribio. Tukiiga mifumo mbalimbali ya data zilizo na lebo, tunarekebisha idadi ya mifano ya majaribio itakayotathminiwa kwa kuchukua sampuli ndogo kwa nasibu, lakini haturekebishi vigezo vya modeli.

## 3.2 Modeli

Ili tuweze kulinganisha mikakati ya mafunzo ya awali, tunatathmini miundo miwili ya Transformer ya lugha nyingi kutoka kwenye usanifu unaofanana yenye takriban vigezo bilioni 0.6. Mfano wa kwanza, XLM-R Large fine-tuned on XNLI (Davison, 2020) ni msingi wenye nguvu wa lugha nyingi uliojengwa kwenye mfano wa XLM-R (Conneau et al., 2020). Mfano wa pili, AfroXLM-R Large (Alabi et al., 2022) ni aina ya Afrika ya XLM-R iliyofundishwa kwa kuzingatia zaidi data ya lugha ya Kiafrika.

Kwa kuchagua mfano wenye ukubwa na usanifu sawa, tunaondoa athari ya muundo wa data ya mafunzo ya awali na chanjo ya lugha na kupunguza athari ya ukubwa wa mfano.

## 3.3 Tathmini

Kwa kila jozi ya lugha na modeli, tunatathmini utendaji kwa ukubwa wa sampuli kuanzia mifano 50 hadi 500. Ili kudhibiti tofauti inayotokana na uteuzi wa data, tunafanya marudio kadhaa ya kuchagua sampuli kwa nasibu ili kuhesabu wastani na mkengeuko wa kawaida kati ya marudio hayo kwa ukubwa fulani wa sampuli.

Kipimo cha kawaida zaidi ambacho tunaoripoti ni usahihi, hata hivyo, pia tunaoripoti ushabaha na alama ya F1. Mpango wa tathmini kama huo unatuwezesha kutofautisha kati ya athari za kiwango za kimfumo na zile zinazosababishwa na sampuli.

## 4 Matokeo

## 4.1 Tofauti za Tathmini kati ya Ukubwa wa Sampuli

Kwanza, tunachunguza muundo wa tofauti ya tathmini pamoja na mabadiliko ya ukubwa wa sampuli. Mkengeuko wa kawaida wa usahihi umeripotiwa katika Kielelezo 1 katika fomu ya jumla juu ya lugha zote na mifano. Tofauti ya juu zaidi ipo katika sampuli za rasilimali ndogo (mfano 50-100) na inapungua kwa kasi kadiri ukubwa wa sampuli unavyoongezeka hadi kufikia kiwango cha wastani wa sampuli 300, baada ya hapo tofauti inabaki thabiti.

Mwelekeo huu unaonyesha kuwa seti ndogo za tathmini hutoa makadirio ya utendaji yasiyo thabiti sana ambayo inategemea sana seti maalum za sampuli ambazo mtu anachambua. Kadiri ukubwa wa sampuli unavyoongezeka, tofauti hupungua ikimaanisha kwamba kadiri seti za tathmini zinavyokuwa kubwa, ndivyo uwezekano wa utendaji halisi wa modeli ulivyokadiriwa.

Picha 2 pia inabadilisha zaidi athari hii kwa mfano. XLM-R Large na AfroXLM-R Large zote zina mwelekeo wa kithamani ufuatao: tofauti kubwa mwanzoni mwa ukubwa wa sampuli, na hii hufuatiwa na kuongezeka kwa kasi katika thamani ya ukubwa wa sampuli. Ijapokuwa viwango kamili vya tofauti mbalimbali ni tofauti kidogo, mwelekeo wa jumla unadumishwa katika modeli zote, jambo linalodokeza kwamba kutokuwa thabiti kwa tathmini si mahususi kwa mkakati fulani wa mafunzo ya awali.

p03-01.png

Kielelezo 1: Tofauti ya tathmini (mkengeuko sanifu wa usahihi) kama kazi ya ukubwa wa sampuli, iliyojumlishwa katika lugha zote na mifano yote. Tofauti hii inapungua kwa kasi sana kadiri ukubwa wa sampuli unavyoongezeka, ikimaanisha kuwa mifumo ya tathmini yenye rasilimali chache haina uthabiti.

p03-02.png

Picha 2: Ulinganisho wa tofauti ya tathmini na ukubwa wa sampuli, kivyake kwa XLM-R Large na AfroXLM-R Large. Mifumo yote miwili inaonyesha tofauti kubwa katika mazingira ya rasilimali chache na kutulia kwa seti kubwa za tathmini.

## 4.2 Mienendo ya Upanuzi wa Kimataifa katika Lugha na Miundo

Kadiri ukubwa wa sampuli unavyoongezeka, tofauti hupungua, hata hivyo, usahihi huenda usiongezeke kwa namna ya kimonotoni. Picha 3 inatoa ramani ya joto ya miteremko ya ukuaji wa kila jozi ya mfano wa lugha, ikionyesha kama utendaji huboreshwa, unabaki thabiti au hupungua kadiri ukubwa wa sampuli unavyoongezeka.

Ramani ya joto inaonyesha kuwa kuna tofauti kubwa katika lugha. Kuna miteremko kadhaa karibu na sifuri au chanya kidogo, yaani maboresho hafifu au ujazi wa mapema, na pia miteremko hasi, yaani uharibifu wa kimfumo katika utendaji kadiri seti za tathmini zinavyoongezeka ukubwa na kuwa na uwakilishi zaidi. Miundo kama hiyo ipo katika modeli zote mbili, ikionyesha kwamba tabia ya kuongeza ukubwa inategemea sana lugha, badala ya kuwa inaendeshwa na modeli.

p04-01.png

Kielelezo 3: Ramani ya joto ya mteremko wa kuongezeka kwa ukubwa kwenye usahihi kati ya jozi za modeli za lugha. Miteremko chanya inamaanisha kuwa utendaji unaboresha kadiri ukubwa wa sampuli unavyoongezeka, na mteremko hasi inamaanisha kuwa utendaji unazorota.

## 4.3 Tabia ya Ukuaji Inayotegemea Lugha: Kiyoruba dhidi ya Kikinyarwanda

Ili kuonyesha mienendo hii kwa ufasaha, tunachambua tabia ya ukubwa kwa Kiyoruba na Kinyarwanda chini ya kila mfano. Picha 4 inaonyesha matokeo ya XLM-R Large. Yoruba inaonyesha upendeleo dhahiri wa sampuli ndogo, ikiwa na usahihi wa juu kiasi kwenye mifano 50 ikifuatiwa na kushuka thabiti kadiri ukubwa wa sampuli unavyoongezeka. Uharibifu huu wa kimonotoni unapendekeza kuwa vikundi vidogo vya tathmini vinakadiria utendaji kwa juu kupita kiasi, na hivyo kuficha makosa ya kimfumo yanayojitokeza pamoja na ufunikaji mpana zaidi.

p04-02.png

Kielelezo cha 4: Tabia ya ukuzaji wa tathmini ya Kiyoruba na Kinyarwanda kwa kutumia XLM-R Large. Kiyoruba kinakumbwa na uharibifu wa kimonotoni kadri ukubwa wa sampuli unavyoongezeka na Kinyarwanda kinakumbwa na uboreshaji wa awali na baadaye ujazi.

p04-03.png

Picha 5: Tabia ya ukuzaji tathmini ya Kiyoruba na Kinyarwanda kwa AfroXLM-R Kubwa. Mielekeo isiyo ya kimonotoni ambayo ni mahususi kwa lugha hutawala ndani ya mifano.

Kinyume chake, kuna ongezeko kidogo katika utendaji wa Kinyarwanda hadi takriban mifano 150, ambapo baada ya hapo huanza kupungua na kustabilika. Katika ukubwa mkubwa wa sampuli, tofauti za sampuli ndogo hupungua, ikimaanisha kwamba haiwezi tena kupimwa kwa kiwango chake halisi cha utendaji na vikundi vidogo.

Ulinganisho huo huo umefanyika katika Kielelezo 5 kwenye AfroXLM-R Large. Mielekeo ya kiwango cha ubora ni sawa: Kiyoruba kinaonyesha tena kupungua kwa usahihi kadri ukubwa wa sampuli unavyoongezeka, wakati huo huo Kinyarwanda kinaonyesha faida za awali na kisha utulivu. Ukweli kwamba mienendo kama hiyo inadumishwa katika mifano unasaidia hitimisho kwamba tabia ya vipimo ni mahususi zaidi kwa lugha kuliko mahususi kwa mfano.

## 5 Mjadala

Matokeo yetu yanapinga imani iliyoenea kwamba data iliyoongezwa kwa usawa zaidi sikuzote ni bora kutumia wakati wa kutumia makisio ya lugha asilia ya Kiafrika. Katika lugha, tabia ya kuongeza ukubwa isiyo na mwelekeo mmoja katika usahihi wa tathmini inazingatiwa, ambapo taarifa nyingine badala ya wingi wa data huathiri, kwa mfano, usambazaji wa lebo, utata katika tafsiri na uwakilishi wa seti ndogo za tathmini huchangia kwa kiasi kikubwa.

Hasa, tunatoa hitimisho kuhusu AfriXNLI pekee na haya hayahitaji kuenea kama yanatumika katika lugha zote za Afrika. Hata hivyo, ufanano katika mienendo iliyotazamwa katika utekelezaji wa sampuli ndogo nasibu na kati ya miundo miwili tofauti ya lugha nyingi unaonyesha kuwa ni wa kimfumo, na si wa kubahatisha.

Upendeleo wa tathmini na matumaini ya sampuli ndogo Miongoni mwa hitimisho kuu ambazo utafiti huu ulifanya ni kwamba tathmini ya sampuli ndogo ina upendeleo wa kimfumo katika kukadiria juu ya utendaji wa mifano. Picha ifuatayo (Picha 1 na 2) ilionyesha kwamba katika ukubwa wa sampuli ndogo kuliko 200, tofauti ya tathmini ni kubwa na kusababisha makadirio ya usahihi yenye upendeleo usio thabiti na wa matumaini. Kadiri ukubwa wa sampuli unavyoongezeka, tofauti na usahihi zote hupungua na hii si kwa sababu ya kupungua kwa ubora wa mfano bali kwa sababu ya matukio magumu zaidi, kesi zisizoegemea upande wowote, na utata wa tafsiri unaoonyeshwa na seti kubwa za tathmini ambazo haziwakilishwi vya kutosha katika sampuli ndogo. Jambo hili ni muhimu: tunachunguza uaminifu wa tathmini na si mikondo ya kujifunza, na kushuka dhahiri kwa utendaji kunaashiria upendeleo mdogo wa makadirio na si mabadiliko ya tabia ya mfano.

Kielelezo cha 3, ramani ya joto ya mteremko wa uskalishaji usio wa kimonotoni mahususi kwa lugha, kinaonyesha kuwa kuna tofauti kubwa kati ya lugha. Ingawa katika lugha fulani, miteremko ni chanya kidogo au karibu na sifuri, katika nyingine, miteremko ni hasi, ambayo inamaanisha kuwa utendaji wa lugha unapungua kadiri seti za tathmini zinavyoongezeka. Miundo hii ipo katika modeli zote mbili na inadhihirika kuwa tabia ya kuongezeka kwa ukubwa inategemea zaidi lugha kuliko modeli. Tofauti kati ya tafiti kifani za Kiyoruba na Kinyarwanda, Kielelezo 4 na 5, zinaonyesha tofauti hii vizuri kabisa: Kiyoruba kina matumaini makubwa ya sampuli ndogo na hupungua kwa namna ya kimonotoniki, ilhali Kinyarwanda kina faida ndogo mwanzoni na kinadumaa. Tofauti hizi zinaonyesha kuwa ukubwa mmoja maalumu wa seti ya tathmini unaweza kutoa matokeo yasiyo sahihi unapotumika kwa lugha mbalimbali kwa uthabiti.

Mikakati ya mafunzo ya awali Athari za modeli Ingawa AfroXLM-R Large inaweza kufikia usahihi bora zaidi na tofauti iliyopunguzwa katika saizi ndogo sana za sampuli kuliko XLM-R Large iliyorekebishwa kwenye XNLI, modeli zote mbili zina tabia za kiwango cha ubora zinazofanana katika lugha zote. Mafunzo ya awali yanayozingatia Afrika huboresha uthabiti wa awali lakini hayaondoi ukuaji usio wa kimonotoni au upendeleo wa tathmini ya lugha maalum. Hii inadokeza kuwa muundo wa data katika mafunzo ya awali hautoshi kuzingatia utofauti wa tathmini ya NLI ya lugha za Kiafrika na kwamba uchaguzi wa modeli hauwezi kuathiri tu uthabiti katika tathmini bali pia utendaji kamili.

Athari za ulinganishaji na tathmini Matokeo haya yana athari za moja kwa moja kwenye mbinu. Alama moja za usahihi kwenye seti ndogo za majaribio zinaweza kutilia chumvi kwa kiasi kikubwa uwezo wa mifano kufanya kazi chini ya hali za rasilimali chache. Seti kubwa za tathmini hupunguza tofauti na upendeleo lakini zinaweza kuonyesha utendaji wa chini wa kweli na hivyo kufanya kulinganisha utafiti kuwa vigumu zaidi. Pia tunapendekeza kwamba benchmark za lugha za Afrika ziripoti tofauti kati ya sampuli ndogo, zisitegemee sana seti ndogo za majaribio zilizotengwa, na zizingatie ukubwa wa tathmini ya lugha maalum badala ya seti za majaribio za ukubwa uliowekwa.

Kwa ujumla, tunapata kwamba wingi wa data hautoshi kuhakikisha tathmini yenye kuaminika kwa upande wa NLI ya Kiafrika. Badala yake, upimaji wenye maana katika mazingira ya lugha nyingi yenye rasilimali chache unahitaji sampuli wakilishi, ujenzi wa seti ya data kwa uangalifu, na uchanganuzi wa uthabiti ili kuchangia katika hilo.

Uthabiti na ujazi wa tathmini Ili kupima uthabiti katika tathmini, tunakadiria thamani ya ujazi kwa kila mchanganyiko wa lugha na modeli, ambayo ni ukubwa mdogo zaidi wa tathmini ambapo usahihi wa wastani hubadilika kwa si zaidi ya ±0.5%. Ukubwa mdogo zaidi wa sampuli ambapo nyongeza zaidi katika data ya tathmini hazileti mabadiliko makubwa ya utendaji huitwa n∗.

p05-01.png

Iwapo hakuna n ≤ 500, tunatangaza kiwango cha kushiba kuwa > 500. Hatufanyi mafunzo, bali tunafanya majaribio tu. Hapa ujazi unarejelea kiasi cha data ya tathmini ambacho mtu anahitaji tu ili kufikia uthabiti wa utendaji uliokadiriwa.

Jedwali 1: Viwango vya kutosheleza vinakadiriwa katika ukubwa wa sampuli wa ">500" ambapo wastani wa makosa unatulia ndani ya ±0.5% kati ya lugha na mifano.

p06-01.png

Jedwali 1 linatoa muhtasari wa viwango hivi vya ujazi katika lugha na mifano yote. Tunagundua tofauti kubwa sana kutoka lugha hadi lugha. Katika baadhi ya lugha (mfano, Shona, Yoruba, Xhosa) sampuli chache kama 200 au 250 za tathmini zinaweza kutoa makadirio ya utendaji thabiti yanayohitajika, ilhali katika nyingine (mfano, Kiswahili, Kinyarwanda, Oromo) inaweza kuchukua sampuli 400 au 450. Inafaa kutambua kwamba Wolof inakadiria chini utendaji hata katika sampuli 500 za XLM-R Large, na hii inadokeza kwamba Wolof bado haina uthabiti katika ukadiriaji wa utendaji.

Tofauti hizi ni sawa kabisa kati ya modeli, zikionyesha kwamba vipengele mahususi vya lugha na seti ya data ndivyo visababishi vya msingi vya tabia ya kufikia kikomo, tofauti na usanifu wa modeli wenyewe. Kwa ujumla, matokeo haya yanaonyesha kwamba utendaji wa mfano unaweza kukadiriwa vibaya sana kwa kutumia benchmark za tathmini ya ukubwa wa kudumu katika kesi ya lugha za Afrika, na kwamba kiasi kinachohitajika cha data ya tathmini ili kufanya makadirio ya kuaminika kinaweza kutofautiana sana kati ya lugha.

## 6 Mapungufu

vikwazo vya utafiti wetu ni kama ifuatavyo:

Upeo wa seti ya data Majaribio yote yanafanywa kwenye AfriXNLI; hivyo, mienendo inayozingatiwa inaweza kuakisi sifa maalum za seti ya data kama vile vizalia vya tafsiri au upendeleo wa usambazaji wa lebo.

Tathmini dhidi ya kujifunza Tunapata tabia ya tathmini kinyume na mienendo ya kujifunza. Miundo haiboreshi kwenye seti za mafunzo zinazokua kwa mfululizo, hivyo matokeo yanaakisi uthabiti na upendeleo wa makadirio ya utendaji, si uboreshaji wa utendaji kwa data zoezi zaidi.

Kiwango cha modeli Kiwango cha majaribio kimezuiliwa kwa modeli 2 za lugha nyingi zenye ukubwa wa 0.6b. Mahusiano kati ya ukuzaji data na ukubwa wa mifano hayajachunguzwa.

Licha ya vikwazo hivi, ukweli kwamba mienendo ilikuwa sawa kati ya lugha, miundo, na mikimbio ya sampuli ndogo nasibu unamaanisha kuwa tumeweza kunasa vipengele vya kimfumo vya uaminifu wa tathmini kwa NLI ya Kiafrika.

## 7 Kazi za Baadaye

Uchambuzi huu unaweza kuendelezwa kwa njia kadhaa katika kazi ya baadaye:

Kazi na seti za data pana zaidi Uwezo wa kujumlisha wa tabia ya vipimo vya kuongeza ukubwa vilivyotathminiwa vya utafiti huu unapaswa kujaribiwa kwa kupanua utafiti hadi kwenye kazi nyingine za benchmark za NLP za Afrika, kama vile uchambuzi wa hisia au utambuzi wa huluki zenye majina.

Athari za lugha na seti ya data Kuongeza metadata ya lugha, usambazaji wa lebo na takwimu za utenganishaji wa vitengo kunaweza kuwa na manufaa katika kuelezea sifa mahususi za kitabia za lugha za ujazi na usambazaji usio wa kimonotoni.

Mienendo ya kujifunza Tabia ya kuongeza ukubwa wa kujifunza: Uboreshaji, lakini sio tathmini, ungesaidia kuangazia athari ya kuongezwa kwa data iliyo na lebo kwenye ujifunzaji halisi wa modeli kwa lugha za Afrika.

## 8 Hitimisho

Hapa tunatoa utafiti wa kina wa tabia ya vipimo kuhusiana na ukubwa wa sampuli kwenye benchi ya AfriXNLI kwa kutumia lugha za Afrika. Matokeo yetu yanayotokana na tathmini iliyodhibitiwa katika lugha 16 na miundo miwili ya lugha nyingi na mfululizo wa marudio ya sampuli ndogo nasibu yanaonyesha kuwa ukuaji wa data ya tathmini hauleti manufaa yanayofanana au ya kimonotoniki. Badala yake, tabia ya kuongeza ukubwa ni mahususi kwa lugha, kwa kawaida si ya kimonotoni, na inaathiriwa pakubwa na tofauti za tathmini chini ya vikwazo vya rasilimali ndogo.

Tunathibitisha kuwa makadirio ya utendaji wa sehemu ndogo za tathmini mara nyingi huwa na upendeleo wa matumaini, wakati makadirio ya sehemu kubwa zaidi huashiria ugumu uliofichika na makadirio yake ni thabiti zaidi. Hii inaonyesha tofauti kati ya uaminifu wa tathmini na ujifunzaji wa modeli kama moja ya masuala muhimu katika NLP ya Afrika.

Kwa matokeo yetu, tunapendekeza: (i) usitumie tathmini ya nukta moja kwenye seti ndogo sana za majaribio na uripoti wastani ± mkengeuko wa kawaida kwenye zaidi ya sampuli ndogo moja, (ii) ongezea vipimo vya jumla kwa vipimo vya kila darasa na (iii) tumia angalau sampuli 300 za tathmini isipokuwa kinyume chake, na uchukue matokeo chini ya kiwango hiki kama vipimo vya kelele kubwa. Kwa maana pana, makala yetu inatoa onyo juu ya imani sahili kuhusu uaminifu wa taarifa zilizoongezeka kama njia ya kuwa na tathmini tegemevu na haja ya kuwa na mazoea yanayozingatia tathmini katika upimaji wa lugha za Afrika.

## Marejeo

Ife Adebara and Muhammad Abdul-Mageed. 2022. Towards afrocentric NLP for African languages: Where we are and where we can go. In Proceedings of the 60th Annual Meeting of the Association for Computational Linguistics (Volume 1: Long Papers), pages 3814-3841. Association for Computational Linguistics.

Ife Adebara, AbdelRahim Elmadany, Muhammad Abdul-Mageed, and Alcides Inciarte. 2022. AfroLID: A neural language identification tool for African languages. In Proceedings of the 2022 Conference on Empirical Methods in Natural Language Processing, pages 1958-1981. Association for Computational Linguistics.

David Ifeoluwa Adelani, Jade Abbott, Graham Neubig, and 1 others. 2021. MasakhaNER: Named entity recognition for African languages. Transactions of the Association for Computational Linguistics, pages 1116-1131.

David Ifeoluwa Adelani, Jessica Ojo, Israel Abebe Azime, and 1 others. 2025. IrokoBench: A new benchmark for African languages in the age of large language models. In Proceedings of the 2025 Conference of the Nations of the Americas Chapter of the Association for Computational Linguistics: Human Language Technologies (Volume 1: Long Papers), pages 2732-2757. Association for Computational Linguistics.

Jesujoba O. Alabi, David Ifeoluwa Adelani, Marius Mosbach, and 1 others. 2022. Adapting pre-trained language models to African languages via multilingual adaptive fine-tuning". In Proceedings of the 29th International Conference on Computational Linguistics. International Committee on Computational Linguistics.

Masakhane NLP Community. 2024. Afrixnli: Dataset.

Alexis Conneau, Kartikay Khandelwal, Naman Goyal, and 1 others. 2020. Unsupervised cross-lingual representation learning at scale. In Proceedings of the 58th Annual Meeting of the Association for Computational Linguistics, pages 8440-8451.

Joe Davison. 2020. Xlm-roberta large fine-tuned on xnli. Hugging Face model.

Jacob Devlin, Ming-Wei Chang, Kenton Lee, and Kristina Toutanova. 2019. BERT: Pre-training of deep bidirectional transformers for language understanding. In Proceedings of the 2019 Conference of the North American Chapter of the Association for Computational Linguistics: Human Language Technologies, Volume 1 (Long and Short Papers), pages 4171-4186. Association for Computational Linguistics.

Roald Eiselen and Tanja Gaustad. 2023. Deep learning and low-resource languages: How much data is enough? a case study of three linguistically distinct south african languages. In Proceedings of the Fourth Workshop on Resources for African Indigenous Languages (RAIL 2023), pages 42-53. Association for Computational Linguistics.

Jordan Hoffmann, Sebastian Borgeaud, Arthur Mensch, and 1 others. 2022. Training compute-optimal large language models. In Proceedings of NeurIPS.

Kedir Yassin Hussen, Walelign Tewabe Sewunetie, Abinew Ali Ayele, Sukairaj Hafiz Imam, Shamsuddeen Hassan Muhammad, and Seid Muhie Yimam. 2025. The state of large language models for african languages: Progress and challenges. ArXiv, abs/2506.02280.

Jared Kaplan, Sam McCandlish, T. J. Henighan, and 1 others. 2020. Scaling laws for neural language models. ArXiv, abs/2001.08361.

Niklas Muennighoff, Sébastien Candido, Jonathan Vamalké, and 1 others. 2023. Scaling data-constrained language models. https://sl1nk.com/wyS64.

Jessica Ojo, Odunayo Ogundepo, Akintunde Oladipo, and 1 others. 2025. AfroBench: How good are large language models on African languages? In Findings of the Association for Computational Linguistics: ACL 2025, pages 19048-19095. Association for Computational Linguistics.

## Nyongeza A - Matokeo Kamili kwa Ajili ya Mifano

Jedwali 2: Tathmini ya Kiswahili kwa kutumia xlm-roberta-large-xnli. Vipimo vimetolewa vya wastani ± tofauti ya wastani.

p08-01.png

Jedwali 3: Tathmini ya lugha ya Lingala kwa kutumia xlm-roberta-large-xnli. Vipimo vilivyotolewa ni vya wastani ± tofauti ya wastani.

p08-02.png

Jedwali 4: Tathmini ya Kigbo kwa kutumia xlm-roberta-large-xnli. Vipimo vinatolewa vya wastani ± mkengeuko wa kawaida.

p08-03.png

Jedwali 5: Tathmini ya Kihusa kwa kutumia xlm-roberta-large-xnli. Vipimo vimepewa vya wastani ± mkengeuko wa kawaida.

p08-04.png

Jedwali 6: Tathmini ya lugha ya Yoruba kwa kutumia xlm-roberta-large-xnli. Vipimo vilivyotolewa ni vya wastani ± tofauti ya wastani.

p08-05.png

Jedwali 7: Uthibitishaji wa Kinyarwanda na xlm-roberta-large-xnli. Vipimo vinatolewa vya wastani ± mkengeuko wa kawaida.

p08-06.png

Jedwali 8: Tathmini ya Zulu na xlm-roberta-kubwa-xnli. Vipimo ni zinazotolewa ya maana ± deviation kiwango.

p08-07.png

Jedwali 9: Tathmini ya lugha ya Kiamharic kwa kutumia xlm-roberta-large-xnli. Vipimo vimetolewa kwa maana ya ± deviation ya kawaida.

p08-08.png

Jedwali 10: Tathmini ya Southern Sotho kwa kutumia xlm-roberta-large-xnli. Vipimo vimepewa vya wastani ± mkengeuko wa kawaida.

p09-01.png

Jedwali 11: Tathmini ya Oromo na xlm-roberta-kubwa-xnli. Vipimo ni zinazotolewa ya maana ± deviation kiwango.

p09-02.png

Jedwali 12: Tathmini ya Twi kwa kutumia xlm-roberta-large-xnli. Vipimo vimetolewa vya wastani ± tofauti ya wastani.

p09-03.png

Jedwali 13: Tathmini ya Kishona kwa kutumia xlm-roberta-large-xnli. Vipimo vimetolewa vya wastani ± mkengeuko wa kawaida.

p09-04.png

Jedwali 14: Tathmini ya Xhosa kwa kutumia xlm-roberta-large-xnli. Vipimo vimepewa vya wastani ± mkengeuko wa kawaida.

p09-05.png

Jedwali la 15: Tathmini ya Kiwolofu kwa kutumia xlm-roberta-large-xnli. Vipimo vinatolewa kama wastani ± mkengeuko sanifu.

p09-06.png

Jedwali 16: Tathmini ya Luganda kwa kutumia xlm-roberta-large-xnli. Vipimo vimepewa vya wastani ± mkengeuko wa kawaida.

p09-07.png

Jedwali 17: Uthibitishaji wa Ewe kwa kutumia xlm-roberta-large-xnli. Vipimo vya wastani ± mkengeuko wa kawaida vinatolewa.

p09-08.png

Jedwali 18: Tathmini ya Kiswahili kwa kutumia afro-xlmr-large. Vipimo vimepewa vya wastani ± mkengeuko wa kawaida.

p10-01.png

Jedwali 19: Tathmini ya lugha ya Lingala kwa kutumia afro-xlmr-large. Vipimo vimetolewa vya wastani ± tofauti ya wastani.

p10-02.png

Jedwali 20: Tathmini ya lugha ya Igbo kwa kutumia afro-xlmr-large. Vipimo vilivyotolewa ni vya wastani ± tofauti ya wastani.

p10-03.png

Jedwali 21: Tathmini ya lugha ya Hausa kwa kutumia afro-xlmr-large. Vipimo vilivyotolewa ni vya wastani ± tofauti ya wastani.

p10-04.png

Jedwali 22: Tathmini ya Zulu kwa kutumia afro-xlmr-large. Vipimo vimetolewa vya wastani ± tofauti ya wastani.

p10-05.png

Jedwali 23: Tathmini ya lugha ya Yoruba kwa kutumia afro-xlmr-large. Vipimo vilivyotolewa ni vya wastani ± tofauti ya wastani.

p10-06.png

Jedwali 24: Tathmini ya Kinyarwanda kwa kutumia afro-xlmr-large. Vipimo vinatolewa vya wastani ± mkengeuko wa kawaida.

p10-07.png

Jedwali 25: Tathmini ya lugha ya Kiamharic kwa kutumia afro-xlmr-large. Vipimo vilivyotolewa ni vya wastani ± tofauti ya wastani.

p10-08.png

Jedwali 26: Tathmini ya Southern Sotho kwa kutumia afro-xlmr-large. Vipimo vimepewa vya wastani ± mkengeuko wa kawaida.

p11-01.png

Jedwali 27: Tathmini ya Oromo kwa kutumia afro-xlmr-large. Vipimo vinatolewa vya wastani ± mkengeuko wa kawaida.

p11-02.png

Jedwali 28: Tathmini ya Twi kwa kutumia afro-xlmr-large. Vipimo vimepewa vya wastani ± mkengeuko wa kawaida.

p11-03.png

Jedwali 29: Tathmini ya Kishona kwa kutumia afro-xlmr-large. Vipimo vinatolewa vya wastani ± mkengeuko wa kawaida.

p11-04.png

Jedwali 30: Tathmini ya Xhosa kwa kutumia afro-xlmr-large. Vipimo vinatolewa vya wastani ± mkengeuko wa kawaida.

p11-05.png

Jedwali 31: Tathmini ya Wolof kwa kutumia afro-xlmr-large. Vipimo vinatolewa vya wastani ± mkengeuko wa kawaida.

p11-06.png

Jedwali 32: Tathmini ya Luganda kwa kutumia afro-xlmr-large. Vipimo vimepewa vya wastani ± mkengeuko wa kawaida.

p11-07.png

Jedwali 33: Tathmini ya Ewe kwa kutumia afro-xlmr-large. Vipimo vinatolewa vya wastani ± mkengeuko wa kawaida.

p11-08.png
