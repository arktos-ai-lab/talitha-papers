> Machine translation (sw) of "The Hundzula Retreat-Based Infrastructure Model for African Natural Language Processing" by Johannes Sibeko, Seani Rananga, Neo N. Putini, Dan Masethe, https://aclanthology.org/2026.rail-1.12/, licensed Creative Commons Attribution-NonCommercial 4.0 International (https://creativecommons.org/licenses/by-nc/4.0/). Translation by Ernst van Gassen (Arktos AI Lab), made with open models (fix-deepseek-v4-pro, glossary, madlad-7b, rescue-deepseek-v4-pro); checked against the original by automated review, and sentences with errors were replaced by another open-model translation; not reviewed by a human; changes were made.

## Mfumo wa Miundombinu ya Mafungo ya Hundzula kwa Uchakataji wa Lugha Asilia wa Kiafrika

Johannes Sibeko, Seani Rananga, Neo N. Putini, Dan Masethe

**Taasisi**  
Johannes Sibeko1,*, Seani Rananga2, Neo Putini3, Hlaudi Daniel Masethe4  
1Nelson Mandela University,2 University of Pretoria,3  
University of Kwa-Zulu Natal,4 Tshwane University of Technology  
Port Elizabeth, Pretoria, Durban, South Africa  
, ,  
, 

## Muhtasari

Uendelezaji wa rasilimali za Uchakataji wa Lugha Asilia (NLP) kwa lugha za kiasili za Kiafrika bado unakwamishwa na upatikanaji mdogo wa data, utaalamu uliogawanyika, na ukosefu wa miundombinu endelevu, iliyojikita kienyeji kwa ajili ya kuwezesha utafiti wa lugha. Ingawa kazi nyingi zilizopo zinalenga kuzalisha rasilimali tofauti kama vile korasi au leksika, umakini mdogo umetolewa kwa hali za kijamii, za kitaasisi, na za kimbinu ambazo huwezesha rasilimali kama hizo kuundwa, kuhifadhiwa, na kudumu. Makala hii inawasilisha Mafungo ya Hundzula kwa NLP na Isimu kama modeli ya miundombinu ya rasilimali inayotegemea mafungo ambayo inashughulikia vikwazo hivi. Tunaielewa Hundzula si kama tukio la mara moja, bali kama miundombinu ya utafiti iliyopangwa, ya awali inayowezesha ukuaji wa uwezo wa binadamu, ushirikiano wa kitaaluma mbalimbali kati ya isimu na NLP, mazoea ya kimaadili ya data, na uanzishaji wa hatua za awali wa rasilimali za lugha kwa lugha za kiasili za Kiafrika. Kwa kutumia ushahidi kutoka kwa marudio mengi ya mafungo, tunaelezea kanuni za muundo, mtiririko wa kazi, na taratibu za utawala zinazosaidia uendelezaji wa rasilimali, ikiwa ni pamoja na misururu ya mafunzo, mbinu za binadamu-katika-mzunguko, na uundaji wa miradi shirikishi. Badala ya kuzingatia matokeo yaliyokwisha rasimishwa, makala hii inaangazia hali ya miundombinu ambayo hufanya matokeo hayo yawezekane katika mazingira yenye rasilimali chache. Kwa kufanya hivyo, makala inahamisha umakini kutoka kwa matokeo hadi kwa mifumo ikolojia wezeshi inayohitajika kwa uzalishaji wake. Tunahoji kwamba miundombinu inayotegemea mafungo inaunda kategoria muhimu lakini isiyotambulika vya kutosha ya rasilimali za lugha na tunaonyesha jinsi modeli ya Hundzula inavyoweza kubadilishwa na kuigwa katika miktadha mingine ya lugha zenye rasilimali chache. Makala hii inachangia mfumo unaoweza kuhamishwa wa ukuzaji endelevu wa rasilimali za NLP unaojikita katika uhalisia wa lugha za Kiafrika.

## Maneno Muhimu

NLP ya Kiafrika, Miundombinu ya lugha, Mbinu za binadamu-katika-mzunguko, Utafiti unaojikita katika jamii

## 1. Utangulizi

Utafiti wa Uchakataji wa Lugha Asilia (NLP) umepiga hatua kubwa Khurana et al., 2023; Deekshith, 2024; hata hivyo, hatua hizi hazijasambazwa kwa usawa katika lugha za dunia (Adebara, 2024). Kwa hakika, lugha asilia za Kiafrika zinaendelea kuwa na upungufu mkubwa wa rasilimali, kwa upande wa data za lugha na uwezo wa kibinadamu unaohitajika kuunda, kusimamia, na kudumisha rasilimali hizo (Daniel, 2020; Adebara, 2024). Kwa bahati mbaya, ingawa mipango ya hivi karibuni imetengeneza korasi, kamusi, na seti za data za kipimo kwa lugha teule zisizo na rasilimali za kutosha (Setaka and Trollip, 2022), mfumo wa mazingira mkubwa unaohitajika kwa maendeleo endelevu ya rasilimali kwa lugha hizi unabaki kuwa dhaifu (Ògúnrẹ́mí et al., 2023). Hii inajumuisha ufikiaji mdogo wa watafiti waliofunzwa, ushirikiano dhaifu wa taaluma mbalimbali kati ya isimu na sayansi ya kompyuta, na umakini usiotosha kwa mazingatio ya kimaadili na kimuktadha katika uundaji wa data za lugha kwa kutumia mbinu za jadi na zinazojikita katika Akili Bandia, ikiwemo ujifunzaji wa mashine.

Katika muktadha huu, tunapendekeza kwamba dhana ya "rasilimali" katika NLP ya Kiafrika inahitaji kuzingatiwa kwa makini.

Kwa kawaida, uelewa wa rasilimali katika utafiti wa lugha huelekea kupendelea vitu halisi kama vile korasi za mazungumzo na maandishi zilizofafanuliwa au zana za kikompyuta kama vile vitambulishi vya aina za maneno (Setaka na Trollip, 2022; Chesire na Kipkebut, 2024; Muhammad et al., 2025). Ingawa rasilimali hizi za lugha zinazoonekana pia ni muhimu, mara nyingi hutengenezwa kwa kutengwa, bila uwekezaji wa kutosha katika miundombinu inayowezesha ukuaji wake endelevu, utumiaji tena, na umuhimu wa kimuktadha. Hivyo, tunasisitiza kwamba kwa lugha nyingi za Afrika, kikwazo kikuu si ukosefu wa mbinu za kiufundi, bali ni ukosefu wa mifumo endelevu, iliyojikita kienyeji inayounganisha utaalamu wa kiisimu, ujuzi wa kikompyuta, na maarifa ya jamii.

Makala hii inasisitiza kwamba miundombinu ya utafiti iliyo na muundo na inayotegemea jamii inapaswa kutambuliwa kama aina muhimu ya rasilimali za lugha kwa haki yao wenyewe (Mayernik et al., 2017). Kuonyesha umuhimu wa miundombinu hii, tunawasilisha Hundzula Retreat kwa ajili ya Natural Language Processing na Linguistics kama utafiti wa kesi. Kwa njia hii. makala yetu inachangia RAIL kwa kuweka mbele hali za awali za miundombinu zinazowezesha uundaji wa rasilimali za lugha na mifumo inayowasilishwa katika mikutano kama warsha hii. Zaidi ya kuongeza ufahamu kuhusu mpango huu, mfano huo unatoa mwongozo kuhusu maamuzi yanayohusu ugawaji wa rasilimali, miundo ya ushauri, na mpangilio wa shughuli za kujifunza na utafiti, hivyo kuunganisha uelewa wa kidhana na utendaji unaotekelezeka.

Hundzula ni mafungo ya utafiti yanayojirudia na yenye kina, yaliyoundwa kusaidia ushirikiano kati ya wanaisimu, watafiti wa NLP, watendaji wa lugha katika tasnia, na wanafunzi wanaofanya kazi kwenye lugha za asili za Kusini mwa Afrika. Yaani, badala ya kulenga tu uzalishaji wa seti za data zilizokamilika, mafungo haya yanasisitiza ujenzi wa uwezo, maendeleo ya pamoja ya kimbinu, na uanzishaji wa misururu ya rasilimali inayoendelea zaidi ya mafungo yenyewe.

Mfano wa miundombinu ya rasilimali unaozingatia mafungo ya Hundzula unachochewa na changamoto tatu zinazohusiana katika NLP ya Kiafrika. Kwanza, kuna pengo la ujuzi linaloendelea, hasa katika makutano ya isimu na NLP, ambalo linaathiri kiwango na ubora wa maendeleo ya rasilimali. Pili, rasilimali zilizopo mara nyingi hutengenezwa kupitia taasisi tofauti na kwa kutengwa (Siminyu et al., 2023; Nahar et al., 2021), na kusababisha urudufu wa juhudi na uendelevu mdogo. Tatu, mazingatio ya kimaadili na kitamaduni mahususi kwa miktadha ya lugha za Kiafrika mara nyingi huchukuliwa kama masuala ya pili, licha ya umuhimu wao mkuu kwa mazoea ya data yanayowajibika (Okorie na Omino, 2025; Okorie, 2023).

Katika makala haya, tunachukua mbinu ya uchunguzi kifani ya sayansi ya usanifu inayotumika kwa kuchagua, ambayo kwayo mpango wa Hundzula unatekeleza mbinu ya binadamu-katika-mzunguko kwa maendeleo ya rasilimali. Hii inachanganya vipindi rasmi vya mafunzo, uanzishaji wa miradi shirikishi, na shughuli za utafiti zinazosimamiwa. Washiriki hufanya kazi kwenye miradi mahususi ya lugha inayojumuisha uundaji wa korasi, uundaji wa miongozo ya ufafanuzi, tathmini ya zana, na majaribio ya uchunguzi ya NLP. Kama ilivyoonyeshwa na Okorie (2025), shughuli hizi zimepachikwa ndani ya mfumo wa kiutawala unaosisitiza utoaji wa sifa kwa wahusika, umiliki shirikishi, na uzingatiaji wa miktadha ya kiisimu na kiutamaduni.

Mchango wa makala hii una pande mbili. Kwanza, inaandika kumbukumbu za Mafungo ya Hundzula kama mfano wa rasilimali ya miundombinu inayowezesha maendeleo ya NLP kwa lugha za asili za Kiafrika. Pili, inachukua dhana kutoka kwa kisa hiki ili kupendekeza modeli inayoweza kuhamishwa kwa miundombinu ya rasilimali inayotegemea mafungo, ikieleza kanuni za muundo, matokeo, na vigezo vya tathmini vinavyohusiana na jamii pana ya NLP. Kwa kubadilisha mtazamo wa miundombinu na mifumo ya kujenga uwezo kama rasilimali, makala hii inalenga kupanua jinsi maendeleo ya rasilimali yanavyofikiriwa na kutathminiwa katika utafiti wa NLP wa Kiafrika.

## 2. Utata wa kiisimu na muundo wa rasilimali

Mazungumzo katika makala haya yanalenga toleo la tano la Hundzula Retreat kwa NLP na Isimu. Programu ya siku nne inaonyesha jinsi hatua mbalimbali za mzunguko wa maisha wa rasilimali—udhanifishaji, uundaji, ufafanuzi, uigaji, na utumiaji—zinavyoweza kuunganishwa ndani ya uingiliaji mmoja wa kimiundombinu.

Toleo la tano la mafungo lilianza kwa makusudi kwa kuweka mbele utata wa kiisimu, hasa matukio yanayoleta changamoto kwa uigaji wa kikompyuta katika lugha za Afrika. Hotuba kuu ya ufunguzi kuhusu utata wa maana katika lugha za mipakani inaweka uundaji wa rasilimali za NLP ndani ya hali halisi za kijamiiisimu za mgusano wa lugha, uhamaji, na utofauti. Kwa lugha nyingi za Afrika, maana ya kileksika inachochewa na matumizi ya kieneo, repertoria za lugha nyingi, na ukopaji, hali inayotatiza dhana za uhusiano thabiti wa neno na maana. Kwa kuweka mjadala huu mapema katika programu, uliunda msimamo wa Hundzula juu ya uchanganuzi wa kiisimu kama msingi wa usanifu wa rasilimali, badala ya kuwa safu ya kifasiri ya baada ya ukweli. Msisitizo huu pia ulionekana katika mazungumzo kadhaa mafupi yaliyoshughulikia aina za lugha na jamii za wazungumzaji zenye nyaraka chache. Kwa mfano, michango inayolenga Sepitori na Khelobedu ya kila siku inayozungumzwa iliangazia umuhimu wa kutambua aina zisizo sanifishwa na za mgusano kama shabaha halali za uundaji wa rasilimali. Miradi hii inaonyesha jinsi mafungo yanavyosaidia hatua za awali za ujenzi wa korasi, ikiwa ni pamoja na maamuzi kuhusu uteuzi wa data, uwakilishi, na kanuni za tahajia. Kwa kufanya hivyo, Hundzula inawawezesha watafiti kupita zaidi ya mifano ya lugha iliyoboreshwa au sanifu na kushughulikia aina za lugha zinazotumiwa na wazungumzaji halisi na watumiaji wa lugha hizo. Kwa hivyo, mafungo haya ni rasilimali kubwa kwa NLP na isimu, hasa katika muktadha wa Afrika (ya Kusini).

## 3. Ujenzi wa korasi na rasilimali za kileksika kama michakato ya ushirikiano

Mada iliyojirudia katika Siku ya 1 ya Mafungo yetu ya tano ya Hundzula ilikuwa uundaji wa korasi na rasilimali za kileksika kupitia michakato shirikishi na inayorudiwa. Mawasilisho kuhusu korasi za lugha ya mazungumzo, kamusi hai, na mikusanyo ya kileksika iliyojikita kikanda yalionyesha jinsi mafungo yanavyofanya kazi kama nafasi ya kuboresha chaguzi za kimbinu na kuzipatanisha na nadharia ya kiisimu na mahitaji ya kikompyuta. Dhana ya "kamusi hai", kwa mfano, inabadilisha rasilimali za kileksikografia kuwa seti za data zinazobadilika ambazo zinaweza kupanuliwa hatua kwa hatua na kutumiwa kikompyuta, badala ya kuwa kazi za kumbukumbu zisizobadilika.

Kwa mjadala huu, ni muhimu kutambua kwamba miradi mingi iliyojadiliwa katika mafungo haijawasilishwa kama rasilimali zilizokamilika, bali kama mipango inayoendelea. Kwa hakika, michakato yetu ya uteuzi inapea kipaumbele miradi inayoendelea. Hii inaakisi mantiki pana ya kimsingi ya miundombinu. Yaani, mafungo ya Hundzula yanachangia katika uanzishaji na uharakishaji wa misururu ya rasilimali badala ya utayarishaji wa mabaki yaliyokamilika ndani ya mafungo yenyewe. Kwa njia hii, maoni ya wanaisimu na watafiti wa NLP wakati wa majadiliano ya kazi inayoendelea yanachangia moja kwa moja katika uundaji wa mikakati ya ufafanuzi, muundo wa metadata, na matumizi ya baadaye. Mafungo hayo kwa hivyo yanafanya kazi kama sehemu muhimu ya kuingilia kati ambapo mwelekeo wa rasilimali unaweza kufafanuliwa na kupangiliwa.

## 4. Maadili, faragha, na mazoea ya data yenye msingi wa kitamaduni

Kwa uhalisia, hata NLP yenye nia njema zaidi inaweza kuibua wasiwasi kuhusu maadili (Field et al., 2021). Kwa matokeo yake, kama awamu za awali za mafungo, angalia Okorie (2025), hakimiliki, ulinzi wa jamii, na mazingatio ya kimaadili ni sehemu muhimu ya miundombinu ya rasilimali ya mafungo. Katika toleo la tano, umuhimu huu ulionyeshwa kwa kujumuishwa kwa kazi ya uchanganuzi wa marudio ya neno unaohifadhi faragha na mifumo ya NLP iliyojikita katika utamaduni. Katika miktadha mingi ya Kiafrika, data ya lugha inahusishwa kwa karibu na utambulisho wa jamii, maarifa ya kitamaduni, na kutengwa kihistoria (Zhong et al., 2024). Hivyo, mafungo hayo hutoa jukwaa ambapo chaguzi za muundo wa kimaadili—kama vile matumizi ya faragha tofauti au usimamizi wa data unaozingatia jamii—zinajadiliwa pamoja na utekelezaji wa kiufundi.

Mbinu hii inatofautiana na mifano ya ukuzaji wa rasilimali ambayo inatanguliza ukubwa juu ya usikivu wa kimuktadha. Kwa kupachika tafakari ya kimaadili ndani ya majadiliano ya kiufundi, Hundzula inakuza mazoea ya data ambayo ni ya kuwajibika na yanayofaa kienyeji. Mazingatio kama haya ni muhimu hasa kwa lugha za kiasili, ambapo matokeo ya matumizi mabaya ya data au upotoshaji yanaweza kuwa makali zaidi.

## 5. Kubadilika kutoka kwa rasilimali za msingi hadi mifumo ya NLP inayotumika

Mafungo ya Hundzula hayakomei kwenye uundaji wa rasilimali za hatua za awali, bali pia yanasaidia majaribio ya mbinu za hali ya juu za NLP zilizobadilishwa kwa mazingira yenye rasilimali chache. Kwa hivyo, siku ya pili ya programu iliangazia jukumu la mafungo katika kusaidia mpito kutoka rasilimali za msingi za kiisimu hadi mifumo ya NLP inayotumika. Maonyesho kuhusu ujalizaji wa data, utambuzi wa usemi wa lugha nyingi, usambazaji wa modeli kubwa za lugha, na boti sogozi maalum za kikoa yalionyesha jinsi ufahamu wa lugha na ukuzaji wa rasilimali hulisha moja kwa moja uigaji wa kikompyuta.

Mazungumzo kadhaa yalishughulikia kwa uwazi mikakati ya kukabiliana na uhaba wa data, ikiwa ni pamoja na ujalizaji unaoongozwa na kiisimu na uhamishaji wa lugha nyingi. Mbinu hizi zinategemea upatikanaji wa angalau data ndogo iliyo na maelezo na utaalamu wa kiisimu, vyote viwili vikikuzwa kupitia mkazo wa awali wa mafungo kwenye ukuzaji wa korasi na leksikoni. Kwa njia hii, programu inafichua utegemeano kati ya aina na hatua mbalimbali za rasilimali, ikisisitiza thamani ya modeli jumuishi ya miundombinu. Katika shughuli hizi zote, programu inarudi kwenye fursa za ushirikiano, hivyo kusisitiza uondoaji wa vizuizi katika utafiti wetu wa lugha.

## 6. Mafunzo na ushirikiano

## 6.1. Ujenzi wa uwezo kama rasilimali

Kama ilivyoonyeshwa awali, kipengele kinachobainisha Mafungo ya Hundzula ni uwekezaji wake wa wazi katika uwezo wa binadamu kama matokeo ya rasilimali. Kwa hiyo, warsha kama vile ufafanuzi wa data (iliyowasilishwa na Marissa Griesel kutoka Kituo cha Afrika Kusini cha Rasilimali za Lugha za Kidijitali), modeli kubwa za lugha katika sayansi za jamii (iliyowasilishwa na Profesa Sree Ganesh Thottempudi, ambaye utaalamu wake unajumuisha uundaji wa zana za NLP kwa lugha zenye rasilimali chache na matumizi ya mbinu za ubinadamu wa kidijitali kwa urithi na utamaduni wa kale), na uchimbaji wa toni kiotomatiki (uliowasilishwa na Senekane Makhamisa kutoka Chuo Kikuu cha Johannesburg) zilichaguliwa kwa makusudi ili kuwapa washiriki ujuzi wa vitendo unaoweza kuhamishwa moja kwa moja kwenye miktadha yao wenyewe ya utafiti. Kwa pamoja, vipindi hivi vinashughulikia lengo muhimu katika NLP ya Kiafrika: kuziba pengo la ujuzi kati ya wataalamu wa kikompyuta na wasomi wa isimu, wakiwemo wale ambao tayari wanajishughulisha na ubinadamu wa kidijitali na pia wale ambao wametambulishwa hivi karibuni kwa mbinu za kikompyuta.

Kwa kuweka mafunzo ndani ya nafasi ileile kama majadiliano hai ya utafiti, mafungo hayo yanaondoa tofauti kati ya kujifunza na uzalishaji. Sawa na michakato katika warsha za Resources for African Indigenous Language (RAIL), washiriki katika mafungo ya Hundzula hawaonyeshwi tu zana na mbinu, bali wanahimizwa kuzitumia kwenye miradi yao wenyewe mahususi ya lugha. Kwa hiyo, tunatumaini kwamba mbinu hii ya binadamu-katika-mzunguko inaimarisha uendelevu wa uundaji wa rasilimali kwa kuhakikisha kwamba utaalamu unasambazwa kupitia mafunzo badala ya kujilimbikiza kwenye maeneo mahususi ya utaalamu.

## 6.2. Ushirikiano na uendelevu

Ili kuimarisha ushirikiano na kuhakikisha mwendelezo baada ya mafungo, tulipanga kwa makusudi vipindi vya majadiliano ya jumla vilivyopangwa mwishoni mwa Siku ya 1 na ya 2 na tukawaalika washiriki kwenye mradi wa kazi ya pamoja ambao umepangwa kuendelea katika kipindi chote cha mwaka. Majadiliano ya mwisho wa kikao na mwisho wa siku siyo ya ziada bali ni msingi wa jukumu la kimiundombinu la mafungo ya Hundzula. Hasa, yanatoa fursa za kutambua changamoto za pamoja, kuoanisha ajenda za utafiti, na kuchunguza fursa za ufadhili wa pamoja au uchapishaji. Kwa kufanya hivyo, mafungo hayo yanachangia uundaji wa mitandao ya utafiti inayosaidia udumishaji wa muda mrefu na upanuzi wa rasilimali za lugha.

Moja ya changamoto kuu katika NLP ya Kiafrika ni mgawanyiko (Mbaye et al., 2025, p.7). Msisitizo wa ushirikiano katika mafungo hayo unashughulikia kikwazo hiki cha kawaida cha mgawanyiko. Kwa kuwaleta pamoja wanaisimu, watafiti wa NLP, watendaji wa sekta, na wanafunzi wanaofanya kazi katika lugha tofauti na mila za kimbinu, Mafungo ya Hundzula yanapunguza urudufu wa juhudi na kuhimiza utumiaji tena wa zana, miongozo, na mitiririko ya kazi katika miradi—suala ambalo limezingatiwa sana, ikiwa ni pamoja na ndani ya warsha za RAIL (Mabuya et al., 2023, p.133).

## 7. Mfano wa Miundombinu ya Hundzula

Tunarasimisha vipengele vya kimiundombinu vya uzoefu wa Hundzula katika tabaka tano zinazoingiliana ili kuufanya kuwa muundo unaoweza kuhamishwa. Tabaka hizi tano huingiliana kwa kujirudia badala ya kufuatana kama inavyoonyeshwa kwenye Kielelezo 1.

Mfano wa Hundzula unajumuisha tabaka tano za miundombinu zinazohusiana ambazo kwa pamoja huwezesha maendeleo endelevu ya NLP kwa lugha za asili za Kiafrika. Kwanza, Tabaka la Uwezo wa Kibinadamu ndio msingi wa mfumo, likisisitiza semina za uhamishaji ujuzi, misururu ya ufafanuzi iliyosimamiwa, na uoanishaji wa kimakusudi wa taaluma mbalimbali kati ya wanaisimu na watafiti wa NLP ili kushughulikia mapengo ya utaalamu.

Pili, Tabaka la Mtandao Shirikishi linakuza ujumlishaji wa utafiti baina ya taasisi, linaanzisha mipango ya kazi za pamoja, na kufuatilia ushirikiano wa muda mrefu ili kuhakikisha uthabiti nje ya mazingira ya mafungo. Tatu, uwezo wa kibinadamu na wa mtandao unatekelezwa na Tabaka la Msururu wa Rasilimali kupitia shughuli madhubuti kama vile uanzishaji wa korasi, utayarishaji-shirikishi wa miongozo ya ufafanuzi, uigaji wa mfano, na taratibu za mapitio zilizopangwa kwa ajili ya ulinganifu wa kimaadili.

Nne, Tabaka la Utawala na Maadili, ambalo linajumuisha sera za uhusishaji, ufahamu wa hakimiliki, mazoea ya data yanayozingatia jamii, na mijadala ya leseni huria katika miundombinu, linasimamia shughuli hizi ili kuhakikisha maendeleo ya rasilimali yanayowajibika na yenye msingi wa kitamaduni. Mwisho, Tabaka la Uendelevu linahakikisha kwamba mipango inaenea zaidi ya mafungo kwa kuwezesha kazi za pamoja za ufuatiliaji, misururu ya uchapishaji baada ya mafungo, na uundaji wa ruzuku shirikishi. Hili linabadilisha shughuli za muda mfupi kuwa mifumo ikolojia ya utafiti ya kudumu.

## 8. Hitimisho

Kwa ujumla, ripoti yetu inasema kwamba mpango wa Hundzula unaunga mkono mtazamo mpana wa kile kinachounda rasilimali katika utafiti wa lugha za asili za Afrika. Ingawa vitu halisi kama vile korasi, leksikoni, na modeli vinasalia kuwa muhimu, makala yetu inapendekeza kwamba miundombinu inayowezesha uundaji wake ni muhimu kwa usawa. Modeli zinazotegemea mafungo kama Hundzula hutoa mazingira yaliyopangwa ambapo maarifa ya lugha, mbinu za kikompyuta, mazoea ya kimaadili, na uwezo wa binadamu huletwa katika mwingiliano endelevu.

Kutambua miundombinu kama hiyo kama rasilimali kuna athari kwa jinsi uundaji wa rasilimali unavyotathminiwa na kufadhiliwa. Yaani, inapendekeza hitaji la vigezo vya tathmini vinavyozingatia sio tu ukubwa wa seti ya data au utendaji wa modeli, bali pia ujenzi wa uwezo, ushirikiano, na umuhimu wa kimuktadha.

Katika mazingira yenye rasilimali chache, mambo haya yanaweza hatimaye kuamua ikiwa teknolojia za lugha ni endelevu na zenye maana kijamii.

p05-01.png

Kielelezo 1: Kielelezo cha kuona cha Muundo wa Miundombinu ya Hundzula.

Kama ilivyoonyeshwa katika utangulizi, mchango wa makala hii ni wa pande mbili. Kwanza, tunaandika kumbukumbu za Mafungo ya Hundzula kama rasilimali ya miundombinu kwa wasomi wanaofanya kazi katika Uchakataji wa Lugha Asilia wa Kiafrika na katika nyanja mbalimbali za isimu ya Kiafrika na, kwa kiasi fulani, ubinadamu wa kidijitali. Pili, tunatumia kisa kilichowasilishwa katika makala hii kupendekeza modeli inayoweza kuhamishwa kwa ajili ya miundombinu ya rasilimali inayotegemea mafungo kwa utafiti wa lugha. Kwa kufanya hivyo, tunaangazia uwezo muhimu wa programu, tukitumia hasa toleo la tano la mafungo hayo kuonyesha maamuzi ya kimakusudi ya kubuni yanayolenga kuhakikisha kwamba malengo ya msingi ya Mafungo ya Hundzula, hasa, mabadiliko ya utafiti wa NLP na isimu ya Kiafrika, yanatimizwa kwa ufanisi.

## 9. Mapungufu

Athari za makala hii zimefungwa na upeo na madhumuni ya Mafungo ya Hundzula yenyewe, ambayo yameundwa kimsingi kama rasilimali kwa wasomi na wanafunzi wanaofanya kazi katika NLP, isimu, na ubinadamu wa kidijitali. Kwa hivyo, mafungo hayo yanatanguliza ushirikiano, ukuzaji wa ujuzi, na uatamiaji wa miradi badala ya uzalishaji wa haraka wa matokeo ya utafiti yaliyokamilika. Kwa hiyo, miradi mingi iliyowasilishwa wakati wa toleo la tano na la hivi karibuni zaidi la mafungo hayo bado inaendelea na kwa hiyo bado haiko tayari kutolewa kwa umma kama rasilimali za lugha zinazojitegemea.

Hata hivyo, kizuizi hiki kinapaswa kueleweka kama sifa bainifu ya modeli ya Hundzula badala ya upungufu. Mafungo hayo kwa uwazi si mkutano, na hayahitaji washiriki kuwasilisha kazi iliyokamilika au mpya. Badala yake, inatoa nafasi iliyolindwa na yenye kuzalisha ambapo mawazo ya hatua za awali, changamoto za kimbinu, na rasilimali zilizotengenezwa kwa kiasi zinaweza kushirikiwa kwa uwazi, kuboreshwa kwa ushirikiano, na kuimarishwa kupitia ushirikishwaji wa taaluma mbalimbali. Muundo huu unahimiza majaribio, tafakari ya uaminifu, na uundaji wa pamoja wa zana, mikondo ya kazi, na mielekeo ya utafiti ambayo huenda bado haijakomaa vya kutosha kwa usambazaji rasmi lakini ni muhimu kwa maendeleo endelevu ya rasilimali.

Kwa mtazamo huu, matokeo ya mafungo haya kwa makusudi ni ya muda mrefu. Ingawa matokeo ya haraka yanaweza yasiendane na matarajio ya kawaida ya majukwaa kama vile Warsha ya RAIL, ambayo tunadhani kwa kawaida huweka mbele maelezo ya rasilimali zilizopo, Mafungo ya Hundzula yanachangia katika mazingira ambayo rasilimali hizo zinaweza kujitokeza. Kwa kukuza ushirikiano, kujenga uwezo wa kibinadamu, na kusaidia hatua za awali za michakato ya rasilimali, mafungo haya yanafanya kazi kabla ya aina za matokeo zinazoripotiwa kwa kawaida katika RAIL.

Wakati huohuo, makala hii haitoi tathmini ya kimfumo ya matokeo ya baadaye kama vile seti za data zilizochapishwa, kazi za pamoja, au mifumo ya NLP iliyotumika, kwa kuwa haya bado yanaibuka na hayajarekodiwa kwa uthabiti. Vivyo hivyo, ingawa makala hiyo inatumia marudio mbalimbali ya mafungo, haitoi ulinganisho rasmi wa muda mrefu katika matoleo yote, badala yake inachukulia toleo la tano kama mfano uliokomaa ambao kupitia kwake kielelezo hicho kinaelezwa.

Aidha, utafiti unachukua mtazamo unaozingatia muundo na unaotegemea mazoezi lakini hautekelezi mbinu kamili iliyorasimishwa ya sayansi ya muundo yenye tathmini ya wazi ya vizalia au itifaki ya kina ya uchunguzi kifani. Msisitizo uko katika kuandika na kuunda dhana ya miundombinu ya utafiti inayoibuka katika muktadha wake, badala ya urasimishaji wa kimbinu.

Hatimaye, ingawa makala inapendekeza mfano wa Hundzula kama unaoweza kuhamishwa kwa miktadha mingine ya lugha zenye rasilimali chache, uhamishaji huu unajadiliwa kwa njia ya dhana badala ya kuthibitishwa kwa majaribio. Kazi ya baadaye inaweza kupanua hili kwa kutathmini mfano katika mazingira tofauti na kwa kufuatilia maendeleo ya miradi iliyoanzishwa na mafungo kuwa rasilimali rasmi za NLP.

## 10. Shukrani

Tangu kuanzishwa kwake, Mafungo ya Hundzula yameungwa mkono kupitia ufadhili na michango ya kitaasisi kutoka kwa mashirika mengi. Msaada wa kitaasisi ulitolewa na kitengo cha Data Science for Social Impact (DSFSI) na Taasisi ya Afrika ya Sayansi ya Data na Akili Bandia (AfriDSAI), zote katika Chuo Kikuu cha Pretoria na Chuo Kikuu cha Witwatersrand kupitia Digital Humanities SARChI Chair; Chuo Kikuu cha North-West kupitia Kurugenzi ya Lugha; na Chuo Kikuu cha Nelson Mandela kupitia Digital Humanities Hub. Pia tunatambua ufadhili kutoka kwa Idara ya Sayansi na Teknolojia kupitia Kituo cha Afrika Kusini cha Rasilimali za Lugha za Kidijitali (SADiLaR). Zaidi ya hayo, msaada wa kimataifa ulitolewa na Ofisi ya Mambo ya Nje, Jumuiya ya Madola na Maendeleo ya Serikali ya Uingereza, Kituo cha Utafiti wa Maendeleo ya Kimataifa cha Kanada, na Google TensorFlow. Pia tunawashukuru wenyeji wa Mafungo ya awali ya Hundzula, wakiwemo Chuo Kikuu cha Pretoria (2022 na 2023), Chuo Kikuu cha Nelson Mandela (2024), Chuo Kikuu cha Johannesburg (2025), na Chuo Kikuu cha North-West (2026). Hatimaye, tunatambua michango ya Maprofesa Marivate Vukosi na Mpho Primus, ambao bila wao kazi hii isingewezekana.

## Maelezo

1 Neno Hundzula linatokana na Xitsonga na linatumika katika muktadha huu kumaanisha mabadiliko. Mafungo hayo, ambayo yamekuwa yakifanyika kila mwaka mwezi Februari tangu 2022, kwa hiyo yameandaliwa kwa uwazi kuhusu mageuzi ya utafiti na matumizi katika NLP na isimu.

2 Matoleo ya kwanza na ya pili ya mafungo hayo, yaliyofanyika mtawalia mwaka 2022 na 2023 yaliandaliwa na Chuo Kikuu cha Pretoria chini ya uongozi wa Profesa Vukosi Marivate, aliyeanzisha mafungo hayo. Mbinu ya maandalizi baina ya taasisi ilipitishwa mwaka 2024 wakati Dkt. Johannes Sibeko na Bi. Andiswa Bukula walipoandaa mafungo hayo katika Chuo Kikuu cha Nelson Mandela. Profesa Mpho Primus kisha akaandaa tukio hilo katika Chuo Kikuu cha Johannesburg mwaka 2025. Toleo la hivi karibuni liliandaliwa na Bi. Seani Rananga na Dkt. Keaobaka Seshoka katika Chuo Kikuu cha North-West mwaka 2026.

3 Tazama https://sites.google.com/view/hundzula-retreat/home kwa ratiba kamili

4 Tazama mawazo ya Profesa Chijioke Okorie juu ya mazoea ya data kama yanavyofanywa katika jamii ya Hundzula na athari zake kwa hakimiliki na masuala yanayohusiana na sheria kwa ujumla, baada ya mafungo. Tafakari zake zinaweza kufikiwa katika https://datasciencelawlab.africa/dr-chijioke-okories-reflections-on-the-3rd-edition-of-hundzula-retreat/

## 11. Marejeo

Ifeoluwanimi Adebara. 2024. Towards Afrocentric natural language processing. Ph.D. thesis, University of British Columbia, Vancouver, BC Canada.

Emmanuel Kigen Chesire and Andrew Kipkebut. 2024. Current state, challenges and opportunities for natural language processing research and development in africa: A systematic review. In 5th Workshop on African Natural Language Processing.

Jeanne Elizabeth Daniel. 2020. Applications of natural language processing for low-resource languages in the healthcare domain. Ph.D. thesis, Stellenbosch: Stellenbosch University, South Africa.

Alladi Deekshith. 2024. Advances in natural language processing: A survey of techniques. International Journal of Innovations in Engineering Research and Technology, 8:74–83.

Anjalie Field, Shrimai Prabhumoye, Maarten Sap, Zhijing Jin, Jieyu Zhao, and Chris Brockett. 2021. Proceedings of the 1st workshop on nlp for positive impact. In Proceedings of the 1st Workshop on NLP for Positive Impact, Online. Association for Computational Linguistics.

Diksha Khurana, Aditya Koli, Kiran Khatter, and Sukhdev Singh. 2023. Natural language processing: state of the art, current trends and challenges. Multimedia tools and applications, 82(3):3713–3744.

Rooweither Mabuya, Don Mthobela, Mmasibidi Setaka, and Menno van Zaanen. 2023. Proceedings of the fourth workshop on resources for african indigenous languages (rail 2023). In Proceedings of the Fourth workshop on Resources for African Indigenous Languages (RAIL 2023).

Matthew S Mayernik, David L Hart, Keith E Maull, and Nicholas M Weber. 2017. Assessing and tracing the outcomes and impact of research infrastructures. Journal of the Association for Information Science and Technology, 68(6):1341–1359.

Derguene Mbaye, Tatiana DP Mbengue, Madoune R Seye, Moussa Diallo, Mamadou L Ndiaye, Dimitri S Adjanohoun, Cheikh S Wade, Djiby Sow, Jean-Claude B Munyaka, and Jerome Chenal. 2025. Opportunities and challenges of natural language processing for low-resource senegalese languages in social science research. arXiv preprint arXiv:2601.09716.

Shamsuddeen Hassan Muhammad, Ibrahim Sa'id Ahmad, Idris Abdulmumin, Falalu Ibrahim Lawan, Sukairaj Hafiz Imam, Yusuf Aliyu, Sani Abdullahi Sani, Ali Usman Umar, Tajuddeen Gwadabe, Kenneth Church, et al. 2025. Hausanlp: Current status, challenges and future directions for hausa natural language processing. In Proceedings of the Sixth Workshop on African Natural Language Processing (AfricaNLP 2025), pages 176–191.

Nadia Nahar, Shurui Zhou, Grace A. Lewis, and Christian Kästner. 2021. More engineering, no silos: Rethinking processes and interfaces in collaboration between interdisciplinary teams for machine learning projects. ArXiv, abs/2110.10234.

Tolúlọpẹ́ Ògúnrẹ́mí, Wilhelmina Onyothi Nekoto, and Saron Samuel. 2023. Decolonizing nlp for "low-resource languages": Applying abebe birhane's relational ethics. GRACE: Global Review of AI Community Ethics, 1(1):1–13.

Chijioke Okorie. 2023. Copyright, data mining and developing models for south african natural language processing. Joint PIJIP/TLS Research Paper Series, 117:1–28.

Chijioke Okorie. 2025. It's the NOODL license–awesome and amazingly geeky! Available at SSRN https://ssrn.com/abstract=5339254.

Chijioke Okorie and Melissa Omino. 2025. Addressing inequitable openness in licences for sharing african data and datasets through the nwulite obodo open data licence. Law, Tech. & Hum., 7:94.

Mmasibidi Setaka and Benito Trollip. 2022. Resource repositories and linking resources: An exploratory study. Journal of the Digital Humanities Association of Southern Africa (DHASA), 4(02).

Kathleen Siminyu, Jade Abbott, Kola Tubø̣sun, Aremu Anuoluwapo, Blessing K Sibanda, Kofi Yeboah, David Adelani, Masabata Mokgesi-Selinga, Frederick R Apina, Angela Thandizwe Mthembu, et al. 2023. Consultative engagement of stakeholders toward a roadmap for african language technologies. Patterns, 4(8):100820.

Tianyang Zhong, Zhenyuan Yang, Zhengliang Liu, Ruidong Zhang, Weihang You, Yiheng Liu, Haiyang Sun, Yi Pan, Yiwei Li, Yifan Zhou, et al. 2024. Opportunities and challenges of large language models for low-resource languages in humanities research. arXiv preprint arXiv:2412.04497.
