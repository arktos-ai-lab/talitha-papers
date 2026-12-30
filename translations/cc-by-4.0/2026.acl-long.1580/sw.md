> Machine translation (sw) of "KinyaProp: Fine-Grained Propaganda Annotation in Kinyarwanda" by Manzi Fabrice Niyigaba, Ivory Yang, Soroush Vosoughi, https://aclanthology.org/2026.acl-long.1580/, licensed Creative Commons Attribution 4.0 International (https://creativecommons.org/licenses/by/4.0/). Translation by Ernst van Gassen (Arktos AI Lab), made with open models (fix-deepseek-v4-pro, fix-qwen3.5-397b, glossary, madlad-7b, qwen3.6-27b, rescue-deepseek-v4-pro); checked against the original by automated review, and sentences with errors were replaced by another open-model translation; not reviewed by a human; changes were made.

## KinyaProp: Ufafanuzi wa Kina wa Propaganda katika Kinyarwanda

Manzi Fabrice Niyigaba, Ivory Yang, Soroush Vosoughi

**Taasisi**  
Manzi Fabrice Niyigaba  
Ivory Yang  
Soroush Vosoughi  
Department of Computer Science, Dartmouth College  


## Muhtasari

Propaganda ni mbinu inayotumika sana kuelekeza maoni ya umma na kusambaza taarifa potofu katika vyombo vya habari. Ingawa hivi karibuni imepata usikivu mkubwa ndani ya jumuiya ya NLP, utafiti kuhusu ugunduzi wa kina wa propaganda bado umejikita zaidi katika lugha zenye rasilimali nyingi. Ili kuziba pengo hili, tunatanguliza KinyaProp, seti ya data ya kwanza ya kina ya propaganda ya aina yake kwa Kinyarwanda na, kwa ufahamu wetu, rasilimali ya kwanza ya aina hiyo kuundwa kwa lugha ya Kibantu. Kwa kutumia seti hii ya data, tunatathmini kama LLM za kisasa zinaweza kufanya kazi kama wafafanuzi waaminifu katika mazingira yenye rasilimali chache na yaliyojikita katika utamaduni. Matokeo yetu yanaonyesha kuwa LLM za sasa za lugha nyingi hazikaribii kwa uaminifu tabia ya ufafanuzi wa binadamu. Badala yake, zinafanya kama wafafanuzi wahafidhina ambao utendaji wao kwa kiasi kikubwa unakomea kwenye viashiria vya kileksika vilivyo wazi, zikipunguza kwa kiasi kikubwa utambuzi wa propaganda na kuonyesha utendaji wa chini sana na usio thabiti kwenye mbinu za kiwango cha diskosi. Matokeo yetu yanaangazia kizuizi muhimu cha mafanikio ya hivi karibuni katika ufafanuzi unaotegemea LLM ulioripotiwa kwa lugha zenye rasilimali nyingi, yakionyesha kuwa matokeo hayo hayahamishiki kwa urahisi kwenye mazingira ya rasilimali chache, ambapo ufafanuzi unaoweza kupanuka ungekuwa wa thamani zaidi. Tunatoa KinyaProp ili kusaidia utafiti wa baadaye kuhusu utambuzi wa propaganda za kina na kuwezesha tathmini thabiti zaidi ya modeli za lugha nyingi katika lugha zisizowakilishwa vya kutosha.

## 1 Utangulizi

Propaganda inazidi kuunda vyombo vya habari vya mtandaoni, ikitumia maudhui yenye hisia kali au yaliyowekwa kwa uteuzi ili kuathiri maoni ya umma katika nyanja za kijamii na kisiasa (Stanley, 2015; Alam et al., 2022a; Sharma et al., 2022; Da San Martino et al., 2020). Badala ya kutegemea lugha ya udanganyifu wa wazi, propaganda mara nyingi hufanya kazi kupitia mbinu za balagha na udanganyifu wa kisaikolojia zinazoonekana kuwa za busara, zikiwaelekeza wasomaji kwa njia isiyo ya moja kwa moja kuelekea tafsiri zisizo kamili, zisizo sahihi, au zilizopotoshwa bila wao kujitambua. Kutambua na kuchambua ushawishi huo kwa hiyo ni muhimu. Hata hivyo, uchunguzi wa propaganda za kina bado kwa kiasi kikubwa unafungwa kwa idadi ndogo ya lugha zenye rasilimali nyingi, hasa Kiingereza, Kiarabu, na Kichina (Da San Martino et al., 2019; Alam et al., 2022b; Shih et al., 2020).

p01-01.png

Kielelezo 1: Mfano wa dondoo la habari la Kinyarwanda lenye propaganda za lugha iliyobeba hisia ambazo GPT-4o inashindwa kutambua.

Tathmini finyu kama hizo zina hatari ya kudhania kimyakimya kuwa propaganda ni sawa katika lugha na jamii zote. Hata hivyo, propaganda si jambo lisilotegemea lugha. Mikakati ya ushawishi inaundwa na kanuni za kitamaduni, mazoea ya balagha, na utambuzi wa maana unaotegemea lugha mahususi. Tafiti za tamaduni mbalimbali zinaonyesha kwamba uwazi, uwasilishaji, na viashiria vya kimtindo vya ushawishi vinatofautiana kwa kiasi kikubwa katika tamaduni mbalimbali na havihamishiki kwa uaminifu katika lugha tofauti (Shen, 2023). Sifa hizi zinapendekeza kwamba kutathmini LLM kama wafafanuzi wa propaganda za kina kunahitaji kuzijaribu katika mazingira ambapo tofauti za kiisimu na kitamaduni kutoka kwa data zoezi zao ni kubwa zaidi. Kielelezo cha 1 kinaonyesha kisa cha propaganda za lugha iliyobeba hisia, ambacho wafafanuzi wote binadamu walikitambua kwa usahihi, lakini GPT-4o inashindwa kukitambua kabisa. Lugha zenye rasilimali chache kwa hivyo si tu malengo muhimu ya matumizi, bali pia ni majaribio ya mkazo kwa madai ya sasa kuhusu ufafanuzi unaotegemea LLM.

Tunaonyesha thamani ya mtazamo huu kupitia utafiti wa propaganda za kina katika Kinyarwanda, lugha rasmi ya Rwanda inayozungumzwa na zaidi ya watu milioni 18 katika Afrika ya Kati na Mashariki. Kazi za awali za kikompyuta kuhusu Kinyarwanda zimejikita hasa katika mofolojia, uundaji wa modeli za kiisimu, tafsiri ya mashine, na modeli ndogo zilizofunzwa awali (Nzeyimana, 2020; Nzeyimana and Niyongabo Rubungo, 2022; Nzeyimana, 2024), huku upotoshaji na propaganda zikipokea karibu hakuna umakini katika lugha hii. Kwa ufahamu wetu, huu ni utafiti wa kwanza kuchunguza utambuzi wa propaganda unaotegemea LLM katika Kinyarwanda, na seti ya data ya kwanza ya propaganda za kina kwa lugha yoyote ya Kibantu, familia inayojumuisha zaidi ya lugha 500 zinazozungumzwa katika sehemu kubwa ya Afrika Kusini mwa Jangwa la Sahara.

KinyaProp ina makala ya habari 608 zilizofafanuliwa katika kiwango cha kipande kwa mbinu 18 za propaganda zenye maelezo ya kina zilizopendekezwa katika (Da San Martino et al., 2019) na kufafanuliwa na wazungumzaji asilia waliofunzwa. Tunatathmini ubora wa ufafanuzi na kuunda kikundi bora cha dhahabu chenye ubora wa juu kupitia kura ya wengi. Kwa kutumia seti hii ya data, tunafanya uchambuzi wa uchunguzi wa kama modeli kubwa za lugha za kisasa za lugha nyingi zinaweza kufafanua kwa uaminifu propaganda zenye maelezo ya kina katika lugha hii. Tofauti na idadi kubwa ya tathmini za awali zilizofanywa katika lugha zenye rasilimali nyingi, utafiti wetu unachunguza sio tu utendaji wa jumla bali pia jinsi tabia ya modeli inavyotofautiana katika aina tofauti za mbinu za propaganda. Michango yetu kuu ni kama ifuatavyo:

Tunatanguliza KINYAPROP, seti ya kwanza ya data ya propaganda yenye maelezo ya kina kwa Kinyarwanda, na kwa ufahamu wetu rasilimali ya kwanza ya aina hiyo kwa lugha yoyote ya Kibantu.

Tunatoa uchambuzi wa kimfumo wa upatanishi wa ufafanuzi kati ya LLM na binadamu kwa utambuzi wa propaganda zenye maelezo ya kina na kuonyesha kuwa LLM za sasa za lugha nyingi hazikaribii kwa uaminifu tabia ya mfafanuzi binadamu.

Tunaonyesha kuwa LLM za lugha nyingi hufanya kama wafafanuzi wa kihifadhi na wenye msukumo wa kileksika, wakishindwa kutambua propaganda kwa kiasi kikubwa na kushindwa katika mbinu za kiwango cha mazungumzo hata chini ya ICL, SFT, na CoT prompting.

## 2 Kazi Zinazohusiana

## 2.1 Utambuzi wa propaganda kwa kina

Katika NLP, utambuzi wa propaganda kwa kawaida umekuwa ukichunguzwa katika kiwango cha makala (Rashkin et al., 2017; Barrón-Cedeño et al., 2019). Kazi za hivi karibuni zaidi zimehamia kwenye kazi yenye changamoto zaidi ya utambuzi wa kina, ambao hutambua mbinu mahususi za propaganda ndani ya maandishi na kutoa usimamizi unaohitajika ili kufunza modeli thabiti kwa ajili ya utambuzi wa propaganda katika ulimwengu halisi. (Da San Martino et al., 2019; Alam et al., 2022b). Seti hizi za data za propaganda za kina zimesaidia aina mbalimbali za mikabala ya uundaji mifano, ikiwa ni pamoja na uwekaji lebo kwa mfuatano wa neva, mbinu zilizoingizwa maarifa, na usanifu unaozingatia diskosi, na hivyo kuunda msingi wa kazi nyingi za awali za utambuzi wa propaganda za kina (Wang et al., 2020; Vijayaraghavan and Vosoughi, 2022; Lei and Huang, 2023).

## 2.2 LLMs kama wafafanuzi

Tafiti za hivi karibuni zimechunguza kama LLM zinaweza kufanya kazi kama wafafanuzi kwa kazi changamano za NLP, zikichochewa na kasi yao, ufanisi wa gharama, na katika baadhi ya matukio upatanifu wenye ushindani na wafafanuzi binadamu (Hasanain et al., 2024a,b; Calderon et al., 2025; Shah et al., 2024; Mohta et al., 2023). LLM zimetumika kuchukua nafasi ya wafafanuzi binafsi na pia kuunganisha lebo za binadamu zenye kelele, na mifumo mseto ya ufafanuzi imependekezwa ili kuongeza zaidi uaminifu (Sahitaj et al., 2025; Hasanain et al., 2024b). Ingawa matumizi ya LLM kama wafafanuzi ni eneo amilifu la utafiti ndani ya jumuiya ya NLP, tathmini na vigezo vya sasa vinafanywa kwa kiasi kikubwa katika lugha zenye rasilimali nyingi. Hii inaacha mazingira yenye rasilimali chache kwa kweli hayajachunguzwa, licha ya kuwa ndiyo mazingira ambapo ufafanuzi wa kiotomatiki ungekuwa wa thamani zaidi, kutokana na vikwazo vikali vya gharama, upatikanaji wa wafafanuzi stadi, na utaalamu wa lugha. Kazi yetu inaziba pengo hili moja kwa moja kwa kutathmini ufafanuzi unaotegemea LLM kwa utambuzi wa kina wa propaganda katika Kinyarwanda.

## 3 Seti ya Data

KinyaProp ina makala ya habari 608 zilizochukuliwa kutoka korasi ya (Niyongabo et al., 2020), ambayo inakusanya maudhui halisi ya habari kutoka vyombo vingi vya habari vya Rwanda. Makala hizo zinahusu nyanja mbalimbali za mada ikiwemo siasa, afya, dini, utamaduni, burudani, na uchumi, zikionyesha diskosi ya kiuandishi wa habari inayotokea kiasili na aina mbalimbali za mikakati ya ushawishi katika matumizi ya ulimwengu halisi.

Ufafanuzi unafuata muundo wa mbinu 18 za propaganda wa (Da San Martino et al., 2019). Visa vya propaganda vimetiwa alama kama vipande vya maandishi vinavyofuatana kwa kina, hivyo kuruhusu visa vingi na vinavyopishana ndani ya makala moja.

p03-01.png

Jedwali la 1: Usambazaji wa vipande vya mbinu za propaganda katika kikundi kidogo cha dhahabu cha kura ya wengi.

Kila makala ilifafanuliwa kwa kujitegemea na wanafunzi watatu wa chuo kikuu ambao ni wazungumzaji asilia wa Kinyarwanda na wanajua Kiingereza kwa ufasaha. Kabla ya ufafanuzi kamili, tulifanya awamu ya mafunzo na usawazishaji ya hatua nyingi. Wafafanuzi walikamilisha kwanza mafunzo yaliyoongozwa yanayoshughulikia schema nzima, yakifuatiwa na raundi nyingi za mazoezi kwenye makala zilizotengwa. Raundi za awali za mazoezi zilionyesha kutopatana kati ya mbinu kadhaa zinazohusiana kwa karibu (k.m., straw man na bandwagon). Tulishughulikia hili kwa kutoa mifano ya ziada na kurefusha kipindi cha mafunzo, na tukahitaji wafafanuzi waonyeshe matumizi thabiti na yanayopatana ya mipaka ya span na lebo za mbinu kabla ya kuendelea na ufafanuzi kamili. Ufafanuzi kamili ulianza tu baada ya wafafanuzi wote kuonyesha umahiri wa kutosha wa schema, ikihakikisha kwamba kutokubaliana katika seti ya data ya mwisho kunaakisi ubinafsi wa asili wa kazi badala ya ukosefu wa ujuzi na miongozo. Mchakato mzima wa ufafanuzi ulifanyika kwa kipindi cha takriban miezi mitatu.

Tunapima uaminifu wa ufafanuzi kwa kutumia kipimo cha upatanifu γ (Mathet et al., 2015), ambacho kimeundwa kwa ajili ya kazi za msingi wa span zinazohusisha ufafanuzi unaopishana. Tunapata γ<sub>s</sub> = 0.544 tunapozingatia mipaka ya span pekee na γ<sub>sl</sub> = 0.548 tunapozingatia kwa pamoja span na lebo za mbinu. Uwiano wa karibu kati ya thamani hizi unaonyesha kuwa kutokubaliana kunatokana hasa na uteuzi wa mpaka wa span badala ya mkanganyiko wa lebo; mara tu wafafanuzi wanapotambua span, kwa ujumla wanakubaliana kuhusu mbinu msingi ya propaganda. Thamani zetu za upatanifu zinalinganishwa na kazi za awali za ufafanuzi wa propaganda kwa undani. Kwa mfano, (Da San Martino et al., 2019) wanaripoti upatanifu wa kabla ya ujumuishaji wa γ<sub>s</sub> = 0.34 na γ<sub>sl</sub> = 0.31, huku tafiti za hivi karibuni zaidi zikiripoti thamani za γ<sub>s</sub> katika masafa ya 0.55–0.60 (Hasanain et al., 2024a; Da San Martino et al., 2020).

Ili kuunda kikundi kidogo cha dhahabu chenye usahihi wa juu kwa ajili ya ulinganishaji na uboreshaji, tunakusanya ufafanuzi kupitia kura ya wengi. Vipande kutoka kwa wafafanuzi tofauti hupangiliwa kwa kupanga makundi yale yanayopishana kwa kiasi kikubwa, kwa kutumia kizingiti cha kipimo kimoja cha Makutano-juu-ya-Umoja (IoU) cha 0.5, ambacho kinahitaji kwamba angalau nusu ya urefu wa kipande uliounganishwa ushirikishwe. Ndani ya kila kundi, tunahifadhi isiyozidi kipande kimoja kwa kila mfafanuzi na kukabidhi lebo ya dhahabu tu wakati angalau wafafanuzi wawili wanapokubaliana. Kipande cha mwisho cha dhahabu kinafafanuliwa kama kipande kidogo kabisa kinachofunika ufafanuzi unaokubaliana.

Kutumia utaratibu huu kunatoa vipande 1,774 vya dhahabu vya propaganda. Kwa jumla, makala 582 kati ya 608 yanawakilishwa katika kikundi kidogo cha dhahabu chenye usahihi wa juu: makala 526 (86.51%) yana angalau kipande kimoja cha dhahabu cha propaganda, huku makala 56 hayana vipande vya dhahabu na yamewekewa lebo wazi kuwa si propaganda katika kiwango cha makala. Makala 26 zilizobaki zina vipande vya watahiniwa vilivyofafanuliwa ambavyo havikufikia upatanifu wa wengi na kwa hivyo vimetengwa kutoka kwenye kikundi kidogo cha dhahabu. Jedwali la 1 linaripoti usambazaji wa vipande vya mbinu za propaganda katika kikundi kidogo cha dhahabu, ambacho kinaonyesha muundo wa mkia mrefu wenye sifa ya matukio ya ushawishi ya kina. Kikundi hiki kidogo cha dhahabu kinaunda msingi wa majaribio ya ICL na SFT yaliyoelezwa katika sehemu iliyobaki ya makala.

Seti yetu ya data ya KinyaProp, ikijumuisha ufafanuzi ghafi na kikundi kidogo cha dhahabu cha kura ya wengi, inapatikana katika: https://github.com/Manzi-Fabrice/KinyaProp

## 4 Mpangilio wa Majaribio

Tunachunguza utendaji wa modeli kubwa za lugha nyingi katika utambuzi wa vipande vya propaganda vya kina katika lugha yenye rasilimali chache kama Kinyarwanda. Lengo letu ni kutathmini kama modeli hizo zinaweza kukaribia wafafanuzi binadamu waliofunzwa chini ya hali halisi za ufafanuzi. Kwanza tunaanzisha baseline za usimamizi kwa kutumia visimbaji vya lugha nyingi vilivyofunzwa awali na kurekebishwa kwenye seti yetu ya data ya dhahabu (Sehemu ya 3), na kisha tunatathmini modeli kubwa za lugha nyingi za kisasa kwa kutumia mipangilio ya ufafanuzi inayoakisi binadamu na seti ya mikakati ya udokezaji iliyolengwa inayotumika sana katika tafiti za awali zilizolenga ufafanuzi ili kuchambua tabia ya modeli na kupima kama usimamizi wa ziada unapunguza pengo la ufafanuzi wa kibinadamu.

## 4.1 Modeli

LLM: Katika majaribio yetu yote, tunatumia GPT-4o, GPT-4.1, na Claude Sonnet 4.5 chini ya mipangilio ya bila mfano, ujifunzaji katika muktadha, na uboreshaji wa kusimamiwa (uboreshaji wa kusimamiwa unatumika tu kwa GPT-4o). Tunachagua modeli hizi kama modeli kubwa za lugha nyingi za kisasa ambazo zimetumika sana katika kazi za hivi karibuni za ufafanuzi na uchimbaji wa taarifa unaotegemea LLM.

PLMs: Ili kuanzisha baseline za usimamizi kwa kutumia usanifu wa kawaida unaotegemea visimbaji, tunaboresha XLM-R-large (Conneau et al., 2020) na AfroXLM-R-large (Alabi et al., 2022). XLM-R ni kisimbaji sanifu cha lugha nyingi kilichofunzwa kupitia ujifunzaji wa uwakilishi kati ya lugha bila usimamizi, huku AfroXLM-R ikiongezea XLM-R mafunzo ya awali ya ziada kwenye data ya lugha za Afrika. Kujumuisha modeli zote mbili kunaturuhusu kulinganisha uwakilishi wa jumla wa lugha nyingi na kibadala kinacholenga Afrika ambacho hapo awali kimeonyesha utendaji bora kwenye lugha za Afrika, ikiwemo Kinyarwanda.

## 4.2 Uboreshaji unaosimamiwa

Modeli zote za kusimamiwa zinafunzwa kwenye kikundi kidogo cha dhahabu cha kura ya wengi kutoka Jedwali 1 kwa kutumia mgawanyo wa 70%/15%/15% wa mafunzo/uthibitishaji/majaribio. Mbinu adimu sana huzuiwa kwenye mgawanyo wa mafunzo ili kuepuka tathmini isiyo thabiti.

Kwa GPT-4o, tunafanya uboreshaji unaosimamiwa kwa kutumia muundo wa kufuata maagizo. Kila mfano wa mafunzo unajumuisha jozi ya (makala, mbinu), huku lengo likifafanuliwa kama orodha ya vipande vya dhahabu vinavyoeleza mbinu hiyo; wakati mbinu haipo, lengo ni orodha tupu. Hii inatoa mifano 2,035 ya mafunzo, mifano 428 ya uthibitishaji, na mifano 434 ya majaribio. Uboreshaji unafanywa kwa kipindi kimoja kwa ukubwa wa kundi wa 16 na kizidishi cha kiwango cha ujifunzaji cha 0.5. Utabiri unafuata muundo uleule uliotumika katika majaribio ya zero-shot.

Kwa baseline zinazotegemea kisimbuzi, tunaboresha XLM-R-large na AfroXLM-R-large kama modeli za kuweka lebo za mfuatano katika kiwango cha tokeni kwa kutumia vitambulisho vya BIO vinavyotokana na vipindi vya dhahabu. Modeli zinafunzwa kwa vipindi vinne kwa kiwango cha ujifunzaji cha 1 × 10<sup>−5</sup> na ukubwa wa kundi kwa kila kifaa wa 8. Modeli zote zinatathminiwa kwenye seti ya majaribio iliyotengwa kwa kutumia vipimo sawa vya kiwango cha kipande vilivyoelezwa katika Sehemu ya 5.

## 4.3 Maelekezo

Muundo wetu wa ingizo unafuata kwa karibu kazi za awali za ufafanuzi unaotegemea LLM katika muundo na muundo wa matokeo (Hasanain et al., 2024a). Kama baseline yetu kuu, tunatumia ufafanuzi wa kipande wenye lebo nyingi bila mafunzo ya awali, ambao unaakisi kwa karibu zaidi kazi ya ufafanuzi wa binadamu kwa kuhitaji modeli kutambua mbinu zote za propaganda zilizopo katika makala kutoka kwa schema kamili. Tunaona kwamba modeli mara kwa mara zinatabiri maandishi sahihi ya kipande lakini zinapeana vianzio vya herufi visivyo sahihi kidogo; kwa kufuata kazi za awali (Hasanain et al., 2024a), tunatumia hatua nyepesi ya baada ya usindikaji inayolinganisha vipande vilivyotabiriwa na mlingano wao wa kwanza kamili wa mfuatano katika makala ili kupunguza kelele za vianzio bila kubadilisha maudhui ya kipande au lebo.

Kwa ujifunzaji katika muktadha, tunachukua muundo wa lebo moja ambapo modeli inawekewa masharti ya mbinu moja ya propaganda kwa wakati mmoja. Ingawa si ya kawaida katika kazi za awali, muundo huu unawezesha uchambuzi unaodhibitiwa wa tabia mahususi ya mbinu na kupunguza ushindani wa lebo katika mazingira yenye ukosefu wa usawa mkubwa na rasilimali chache ambapo mbinu adimu mara nyingi hukosekana katika maingizo yenye lebo nyingi.

## 4.4 Mpangilio wa Ingizo

Tunatathmini modeli chini ya mipangilio mitatu ya kutoa maingizo inayoakisi mazoea ya kawaida ya ufafanuzi katika kazi za awali. Katika mipangilio yote, modeli zinaelekezwa kutambua mbinu za propaganda na vipande vyake vinavyolingana vya kiwango cha herufi katika makala ya habari ya Kinyarwanda.

## Ufafanuzi wa Lebo Nyingi Bila Mifano

Modeli zinaelekezwa kutambua mbinu zote za propaganda zilizopo katika makala kutoka seti kamili ya mbinu 18 na kurejesha vipande vya maandishi vinavyolingana. Mpangilio huu unaakisi kwa karibu zaidi kazi ya ufafanuzi ya binadamu na hutumika kama baseline yetu kuu ya kuchambua upatanishi kati ya LLM na ufafanuzi wa binadamu.

## Ufafanuzi wa Lebo Nyingi Bila Mifano kwa Kutumia CoT

Tunatathmini pia kibadala cha bila mafunzo ya awali ambapo modeli zinahimizwa kutoa hoja hatua kwa hatua kuhusu uwepo wa kila mbinu kabla ya kutoa utabiri wa kiwango cha kipande. Hoja iliyozalishwa inatupiliwa mbali, na ni vipande na vianzio vilivyotabiriwa pekee ndivyo vinavyotathminiwa.

## Ujifunzaji katika Muktadha Ufafanuzi wa Lebo Moja

Kwa ujifunzaji katika muktadha, modeli zinaingizwa ingizo ili kufafanua mbinu moja ya propaganda kwa wakati mmoja, huku mifano iliyo na lebo kutoka sufuri hadi mitatu ikitolewa katika ingizo. Mifano inachukuliwa sampuli kwa kutumia mbegu thabiti ya nasibu, huku mfano na matukio ya tathmini yakichukuliwa kutoka vikundi vidogo visivyo na makutano. Kwa mbinu adimu sana ambapo mgawanyiko kama huo hauwezekani, matokeo yanachukuliwa kama yasiyo thabiti. Uundaji huu wa lebo moja unawezesha uchambuzi unaodhibitiwa wa tabia mahususi ya mbinu na kupunguza ushindani wa lebo chini ya usambazaji wa lebo usio na usawa sana ambao ni sifa ya mazingira yenye rasilimali chache. Jedwali la 2 linafupisha usanidi wa ingizo uliotumika katika majaribio.

p05-01.png

Jedwali la 2: Mipangilio ya ingizo iliyotathminiwa katika majaribio

p05-02.png

Jedwali la 3: Utendaji wa utambuzi wa propaganda wa ngazi ya span wenye lebo nyingi bila mafunzo ya awali.

## 5 Tathmini

Tunatathmini utendaji wa modeli kwa kutumia mbinu mbili zinazosaidiana: vipimo vya kawaida vya kiwango cha mfumo na uchambuzi wa upatanishi wa kiwango cha mfafanuzi.

## 5.1 Tathmini ya Kawaida ya Mfumo

Katika majaribio yote, tunakokotoa alama za usahihi, kumbuko tambuzi, na F1 za kiwango cha kipande kwa wastani wa makro na mikro. Tunatumia kipimo cha F1 cha kiwango cha span kilichorekebishwa ambacho huzingatia mwingiliano wa sehemu kati ya span zilizotabiriwa na ufafanuzi wa dhahabu, kikionyesha asili ya viwango ya ulinganishaji wa span katika ufafanuzi wa propaganda wa kina badala ya kuhitaji upatanifu kamili wa mipaka (Da San Martino et al., 2019). Kipimo hiki ni cha kawaida katika kazi za awali za utambuzi wa propaganda wa kina.

## 5.2 Tathmini ya Kiwango cha Mfafanuzi

Kwa majaribio ya lebo nyingi ya zero-shot, ambayo yanafanana zaidi na mpangilio wa ufafanuzi wa binadamu, tunatathmini zaidi upatanishi kati ya LLM na ufafanuzi wa binadamu kwa kutumia Uwezekano wa Faida (AP). AP hupima uwezekano kwamba LLM inalingana au kuzidi utendaji wa mfafanuzi binadamu, ikikadiriwa kwa kukokotoa wastani katika makala zote zilizofafanuliwa na mfafanuzi huyo (Calderon et al., 2025). Kipimo hiki kinaturuhusu kutathmini kama LLM zinaweza kufanya kazi kama vibadala vya kuaminika vya wafafanuzi binadamu chini ya hali halisi za ufafanuzi.

p05-03.png

Jedwali la 4: Utendaji wa uboreshaji unaosimamiwa kwenye seti ya majaribio ya dhahabu.

p05-04.png

Jedwali la 5: Alama bora ya F1 iliyofikiwa kwa kila mbinu ya propaganda katika modeli zote na mipangilio ya ujifunzaji katika muktadha.

## 6 Matokeo na Mjadala

## 6.1 Utendaji wa Ugunduzi wa Propaganda katika Kiwango cha Kipande kwa Njia ya Zero-shot

Kwanza tunatathmini utendaji wa modeli chini ya mpangilio wa ufafanuzi wa lebo nyingi wa zero-shot ulioelezwa katika Sehemu ya 4.4. Jedwali la 3 linaripoti ushabaha katika kiwango cha kipande, kumbuko tambuzi, na alama za F1 kwa wastani wa micro na macro.

Kama inavyoonyeshwa katika Jedwali la 3, modeli zote zilizotathminiwa zinaonyesha ufanisi mdogo sana chini ya ufafanuzi wa lebo nyingi wa zero-shot. Alama za F1 za micro zinabaki chini ya 0.07 katika modeli zote, wakati alama za F1 za macro zinakaribia sifuri, ikionyesha kushindwa karibu kabisa kutambua mbinu za propaganda zisizo za kawaida. Miongoni mwa modeli zilizotathminiwa, Claude Sonnet 4.5 inapata alama za juu zaidi, lakini utendaji unabaki chini kwa jumla (micro F1 = 0.06, macro F1 = 0.022). Kote kwenye modeli, kumbuko tambuzi ni ya chini mara kwa mara kuliko ushabaha, ikionyesha mwelekeo wa kimfumo wa utabiri wa kihafidhina: modeli hurejesha sehemu ndogo tu ya vipande vya dhahabu vya propaganda huku zikitabiri kupita kiasi mara chache. Asimetria hii inashikilia chini ya wastani wa mikro na makro na inaakisi utambuzi pungufu ulioenea badala ya kelele za mipaka au mkanganyiko wa lebo. Kumbuko tambuzi la makro linalokaribia sifuri linaonyesha zaidi kwamba mbinu adimu za propaganda zenye mkia mrefu hukosewa karibu kabisa katika mpangilio wa bila mifano.

## 6.2 Uchambuzi wa Utendaji chini ya Uboreshaji

Ifuatayo tunachunguza ikiwa uboreshaji unaosimamiwa unapunguza hali za kushindwa zilizozingatiwa chini ya ufafanuzi wa bila mifano. Jedwali la 4 linaripoti matokeo ya uboreshaji unaosimamiwa kwenye seti ya majaribio ya dhahabu. Usimamizi unaboresha utendaji wa jumla kwa modeli zote, lakini ukubwa na usambazaji wa mafanikio haya hutofautiana kwa kiasi kikubwa katika familia za modeli na mbinu za propaganda.

GPT-4o inafikia alama ya juu zaidi ya F1 ya makro, ikionyesha unyeti ulioboreshwa kwa mbinu zisizo za mara kwa mara chini ya usimamizi. Kinyume chake, AfroXLM R large na XLM R large hupata alama za juu zaidi za F1 za mikro, zikionyesha utendaji imara zaidi kwenye mbinu za mara kwa mara na utambuzi wa vipande katika korasi nzima. Mtindo huu unalingana na ukubwa mdogo wa data za mafunzo za dhahabu na usambazaji wa lebo wenye mkia mrefu. Katika modeli zote, mafanikio kutoka kwa usimamizi yanachangiwa hasa na ongezeko la kumbuko tambuzi. Hii inadokeza kwamba uboreshaji huwezesha modeli kurejesha sehemu kubwa zaidi ya vipande vya propaganda kwa jumla.

Hata hivyo, uchambuzi wa kila mbinu unaonyesha kuwa maboresho haya si sawa kabisa. Uboreshaji unatoa utendaji wa wastani hadi imara kwa kikundi kidogo cha mbinu zinazojitokeza mara kwa mara au zenye umuhimu wa kileksika, hasa kwa GPT-4o, ambayo inapata alama za F1 za 0.314 kwenye Rufaa kwa Mamlaka, 0.224 kwenye Rufaa kwa Hofu au Ubaguzi, na 0.731 kwenye Shaka. Kinyume chake, mbinu nyingi ikiwemo Kujiunga na Wengi, Uongo wa Nyeusi na Nyeupe, Haringi Nyekundu, Kauli Mbiu, na Ufichaji Ukungu Mkanganyiko zinabaki bila kutambuliwa kabisa licha ya usimamizi. Mbinu zinazotegemea muundo wa diskosi au ubishani usio wazi zinaendelea kuonyesha kumbuko tambuzi sifuri baada ya uboreshaji, ikionyesha kuwa usimamizi unaboresha ufunikaji tu kwa kikundi finyu cha mpango wa ufafanuzi badala ya kushughulikia changamoto za msingi za hoja za utambuzi wa propaganda wa kina.

Ifuatayo tunatathmini kama ujifunzaji katika muktadha unabadilisha mtindo huu wa kushindwa. Chini ya mpangilio wa ujifunzaji katika muktadha wa lebo moja, utendaji kwa jumla unaboreshwa kwa kiasi kikubwa ikilinganishwa na udokezaji bila mfano. Katika usanidi bora, modeli zinafikia makro F1 sawa na 0.298 na mikro F1 sawa na 0.272, zikizidi baseline za zero shot na zile zilizosimamiwa.

Chini ya mpangilio huu, modeli za GPT mara kwa mara hufanya vizuri zaidi kuliko Claude Sonnet 4.5, licha ya Claude kufikia matokeo bora zaidi katika mpangilio wa zero shot multi label.

Mafanikio chini ya ujifunzaji katika muktadha yanabaki kutegemea sana mbinu. Kama inavyoonyeshwa katika Jedwali 5, mbinu zenye viashiria dhahiri vya msamiati au kiwango cha uso, kama vile Kauli Mbiu na Kupunga Bendera, zinanufaika zaidi kutokana na kujumuishwa kwa mifano na kufikia alama za juu zaidi za F1 katika mipangilio yote. Kinyume chake, mbinu zinazotegemea muktadha wa kiwango cha diskosi au hoja fiche zinaonyesha uboreshaji mdogo hadi kutokuwepo hata zinapopewa hadi mifano mitatu iliyo na lebo katika muktadha. Mbinu kama vile Whataboutism na Udanganyifu wa Nyeusi na Nyeupe hazigunduliwi kamwe katika usanidi wowote wa mifano. Mbinu nyingine, ikiwemo Hila ya Kuvuruga, zinaonyesha mafanikio yaliyojitenga katika usanidi mmoja lakini huanguka hadi utendaji sifuri katika usanidi mwingine wote wa mifano michache, ikionyesha tabia isiyo thabiti na isiyoweza kujumlishwa.

Matokeo haya yanaonyesha mtindo thabiti katika mifumo ya usimamizi na udokezaji. Modeli kubwa za lugha nyingi hutegemea hasa viashiria vya juujuu vya msamiati wakati wa kutambua propaganda. Ingawa uboreshaji unaosimamiwa na ujifunzaji katika muktadha huboresha utendaji kwa mbinu zenye viashiria dhahiri vya msamiati, hakuna kinachowezesha utambuzi wa kuaminika wa mbinu zinazohitaji tafsiri ya kiwango cha diskosi au hoja za kishawishi. Hata kwa mifano mingi katika muktadha, modeli hushindwa kujumlisha kwa mbinu za propaganda zinazotegemea hoja. Matokeo haya yanaonyesha kuwa modeli kubwa za sasa za lugha nyingi hufanya kazi kwa ufanisi kama wafafanuzi wa propaganda za msamiati, lakini hazikaribii tabia ya ufafanuzi wa binadamu kwa ushawishi wa kiwango cha diskosi katika mazingira ya rasilimali chache.

## 6.3 Upatanifu wa Ufafanuzi kati ya LLM na Binadamu

Uchambuzi uliotangulia unapima utendaji wa modeli kwa kutumia vipimo vya kawaida vya kiwango cha mfumo na kufichua mapungufu makubwa ya LLM za lugha nyingi, hasa kwa mbinu za propaganda za kiwango cha diskosi. Hata hivyo, utendaji duni kabisa pekee hausuluhishi kikamilifu swali muhimu zaidi kivitendo: iwapo LLM zinaweza hata hivyo kufanya kazi kama mbadala stahiki kwa wafafanuzi binadamu waliofunzwa chini ya hali halisi za ufafanuzi. Ufafanuzi wa propaganda kwa undani kimsingi ni wa kibinafsi, na wafafanuzi binafsi wa kibinadamu huonyesha tofauti kubwa. Modeli haihitaji kulingana kikamilifu na kiwango cha dhahabu ili iwe na manufaa; badala yake, lazima iwe ndani ya masafa ya kutokubaliana yanayoonekana miongoni mwa wafafanuzi wa kibinadamu.

p07-01.png

Kielelezo 2: Uwezekano wa Faida kwa wafafanuzi wa kibinadamu na LLM

Ili kutathmini kigezo hiki moja kwa moja, tunatathmini upatanishi kati ya LLM na wafafanuzi binafsi wa kibinadamu kwa kutumia Uwezekano wa Faida (AP), kwa kufuata mbinu iliyoelezwa katika Sehemu ya 5. AP inakadiria uwezekano kwamba modeli inalingana au inazidi utendaji wa mfafanuzi fulani wa kibinadamu katika kiwango cha makala, ikitoa kipimo kinachomlenga binadamu cha uwezo wa kubadilisha mfafanuzi badala ya usahihi wa kiwango cha mfumo pekee. Tunafanya uchambuzi huu chini ya mpangilio wa lebo nyingi bila mafunzo ya awali, ambao unaakisi kwa karibu zaidi hali za awali za ufafanuzi wa kibinadamu.

Kielelezo 2 kinaripoti alama za AP kwa kila mfafanuzi wa kibinadamu na kila LLM iliyotathminiwa. Wafafanuzi wa kibinadamu huonyesha tofauti kubwa, huku thamani za AP zikianzia 0.388 hadi 0.794, zikiakisi ubinafsi wa asili wa uteuzi wa vipande na utambuzi wa mbinu katika ufafanuzi wa propaganda kwa undani.

Kinyume chake, LLM zote zilizotathminiwa zinafikia alama za AP za chini sana, kuanzia 0.150 hadi 0.164, na tofauti ndogo katika usanifu. Katika kila hali, alama za AP za modeli huanguka chini ya zile za mfafanuzi binadamu aliye na upatanishi mdogo zaidi. Chini ya hali sawa za ufafanuzi, utabiri wa LLM hutofautiana zaidi na ufafanuzi wa mtu binafsi kuliko wafafanuzi binadamu wanavyotofautiana wao kwa wao. Pengo hili linaweka LLM za sasa za lugha nyingi nje ya mipaka ya utofauti wa wafafanuzi binadamu unaohitajika kwa ubadilishaji wa vitendo.

Tunatathmini zaidi ikiwa udokezaji wa mnyororo wa mawazo unaboresha upatanishi wa kiwango cha mfafanuzi. Kama inavyoonyeshwa kwenye Kielelezo 2, mnyororo wa mawazo unatoa ongezeko dogo tu la AP kwa GPT-4o na Claude Sonnet 4.5 na hakuna uboreshaji kwa GPT-4.1. Katika hali zote, mabadiliko haya hayatoshi kubadilisha mpangilio linganifu kati ya modeli na wafafanuzi binadamu. Hata wakati wanahimizwa kufikiri kwa uwazi, modeli hazifikii kiwango cha upatanifu kinachoonyeshwa na mfafanuzi yeyote binadamu aliyefunzwa.

Matokeo haya yanatoa ushahidi thabiti kwamba LLM za sasa za lugha nyingi hazifikii kiwango kinachohitajika kuchukua nafasi ya wafafanuzi binadamu kwa utambuzi wa kina wa propaganda katika Kinyarwanda chini ya masharti yaliyotathminiwa. Utabiri wao mara kwa mara huanguka nje ya mipaka ya kutokubaliana kwa binadamu, ikionyesha kwamba mafanikio ya hivi karibuni ya ufafanuzi unaotegemea LLM yaliyoripotiwa katika lugha zenye rasilimali nyingi hayahamishiki kwa urahisi kwenye mazingira yenye rasilimali chache na yaliyojikita katika utamaduni.

## 6.4 Uchambuzi wa Makosa wa Kiubora

Tunafanya uchambuzi wa makosa wa kiubora unaolenga Lugha Iliyobeba Hisia, mojawapo ya mbinu za propaganda zinazotumika mara kwa mara katika diskosi ya habari na KINYAPROP. Licha ya kuenea kwake, modeli zote zilizotathminiwa zinaonyesha utendaji duni mara kwa mara kwenye kategoria hii.

Katika modeli zote, tunaona kutolingana kwa utaratibu katika ukubwa wa uteuzi wa vipande. LLM hutabiri hasa vipande vya tokeni moja au vifupi sana, ilhali wafafanuzi binadamu kwa kawaida huchagua vipande vya kiwango cha kirai au kishazi vinavyoeleza nia ya kutathmini au kushawishi kwa njia ya utungaji, wakinasa muktadha mpana wa uundaji unaoamua kama lugha inafanya kazi kwa njia ya propaganda.

Uchunguzi wa utabiri wa chanya hadaifu unaonyesha kuwa modeli mara nyingi huashiria maneno yanayojitokeza kimsamiati lakini yasiyo na upande kipragmatiki. Jedwali la 6 linaripoti vikundi vya mizizi ya chanya hadaifu vinavyojitokeza mara kwa mara katika modeli zote tatu. Semi kama vile igitsinagore ("mwanamke"), agahinda ("huzuni"), na bababajwe ("waliohuzunishwa") ni za kawaida na hazina alama za kijamii katika matumizi ya kila siku ya Kinyarwanda, lakini modeli zote tatu huzitambulisha mara kwa mara. Kinachoshangaza zaidi, modeli zote tatu huzalisha chanya hadaifu zaidi ya 40 zinazohusisha maumbo yaliyonyambulika ya kwica ("kuua"), ambazo hakuna hata moja iliyofafanuliwa kama propaganda na mfafanuzi binadamu yeyote, zikichangia chanya hadaifu 64, 54, na 44 kwa GPT-4o, GPT-4.1, na Claude mtawalia. Katika vikundi sita tu vya mizizi vinavyojitokeza mara kwa mara pekee, modeli hukusanya jumla ya chanya hadaifu 139, 107, na 90. Wafafanuzi binadamu mara kwa mara huondoa vipindi hivyo, wakitegemea dhamira ya kipragmatiki badala ya ukali wa juu wa msamiati.

p08-01.png

Jedwali la 6: Vikundi vya mizizi ya chanya hadaifu vinavyojitokeza mara kwa mara kwa Lugha Iliyobeba Hisia.

Makosa haya yanathibitisha kwamba LLM za lugha nyingi huchukulia Lugha Iliyobeba Hisia kimsingi kama jambo la juu la msamiati. Tabia hii ina uwezekano wa kuchochewa zaidi na utajiri wa kimofolojia na matumizi ya nahau ya Kinyarwanda (Sehemu D), ambayo yanahitaji msingi wa kipragmatiki na kiutamaduni ili kufasiriwa kwa usahihi, ikionyesha kikomo cha msingi cha mbinu za utambuzi wa propaganda zinazoendeshwa na ulinganifu wa msamiati badala ya ufasiri wa kiwango cha diskosi.

## 7 Hitimisho na Kazi za Baadaye

Makala haya yanatanguliza KinyaProp, seti ya data ya kwanza ya utambuzi wa propaganda kwa undani kwa Kinyarwanda, na kuitumia kutathmini kama modeli kubwa za lugha nyingi za kisasa zinaweza kuchukua nafasi ya wafafanuzi binadamu waliofunzwa katika mazingira halisi yenye uhaba wa rasilimali. Katika hali za zero-shot, katika muktadha, na zinazosimamiwa, tunapata ushahidi thabiti kwamba LLM za sasa za lugha nyingi hufanya kazi kama wafafanuzi wahafidhina, wanaoongozwa na msamiati. Ingawa modeli zinaweza kutambua kikundi kidogo cha mbinu za propaganda zilizo wazi za kimsamiati, zinashindwa kimfumo kutambua mbinu za kiwango cha diskosi na zinazotegemea hoja ambazo zinahitaji tafsiri ya kimuktadha na ya kihoja. Vikwazo hivi vinaendelea hata kwa uboreshaji unaosimamiwa na uundaji makini wa ingizo, ikionyesha kikwazo cha kimuundo badala ya ukosefu wa mfichuo au muundo wa ingizo.

Matokeo haya yanaweka mpaka muhimu kwa madai ya hivi karibuni kwamba LLM zinaweza kuchukua nafasi ya wafafanuzi binadamu kwa uhakika kwa kazi za kimtazamo za NLP. Ushahidi unaotokana hasa na lugha zenye rasilimali nyingi hauhama kwa urahisi kwenda kwenye miktadha yenye uhaba wa rasilimali na iliyokita kitamaduni, ambayo badala yake hutumika kama vipimo vya mkazo vya utambuzi vinavyofichua vikwazo vilivyofichwa katika tathmini zinazozingatia Kiingereza. Wakati huo huo, matokeo yetu yanapendekeza jukumu la kimsingi kwa LLM ndani ya mifumo ya ufafanuzi mchanganyiko, ambapo modeli husaidia na mbinu za kileksika zinazojitokeza wakati wafafanuzi wa kibinadamu wanashughulikia maamuzi yanayotegemea diskosi. Kwa kutoa KinyaProp kama rasilimali ya umma, tunalenga kusaidia tathmini ya kweli zaidi ya modeli za lugha nyingi na kufafanua uwezo na vikwazo vya mbinu za sasa za ufafanuzi zinazotegemea LLM katika mazingira yenye uhaba wa rasilimali.

## 8 Mapungufu

Tunatambua kuwa KinyaProp ina vikwazo kadhaa, ambavyo tunaviainisha hapa chini.

Ufunikaji wa lugha. KinyaProp inakomea kwa lugha moja tu, Kinyarwanda, na ingawa, kwa ufahamu wetu, ni seti ya data ya kwanza ya propaganda yenye uainishaji wa kina kwa lugha yoyote ya Kibantu, hainasi utofauti kamili wa mikakati ya ushawishi inayotumika katika lugha za Kibantu au lugha nyingine zenye rasilimali chache.

Ukubwa wa seti ya data na ukosefu wa uwiano wa lebo. Ingawa KinyaProp ilihitaji juhudi kubwa ya ufafanuzi, ukubwa wake kwa ujumla unasalia kuwa mdogo ikilinganishwa na seti za data katika lugha zenye rasilimali nyingi. Usambazaji wa mbinu za propaganda una ukosefu mkubwa wa uwiano, huku lebo kadhaa zikionekana mara chache sana.

Utegemezi wa mtazamo wa ufafanuzi wa data. Ufafanuzi wa propaganda wenye uainishaji wa kina unahusisha uamuzi wa kifasiri na kwa asili yake ni wa kimtazamo. Ingawa tulipunguza hili kupitia mafunzo ya wafafanuzi wa hatua nyingi, usawazishaji, na uchambuzi wa upatanifu, kiwango fulani cha kelele ya ufafanuzi hakiepukiki. Hali ya lugha yenye rasilimali chache na upatikanaji mdogo wa wafafanuzi wataalamu vilizuia zaidi mchakato wa ufafanuzi, na baadhi ya ufafanuzi unaweza kubaki si kamilifu.

## 9 Maadili na Athari Pana

Seti ya data ya KinyaProp ina maudhui ya habari za ulimwengu halisi ambayo hayajadhibitiwa, ikijumuisha nyenzo zinazoweza kuwa nyeti kama vile matamshi ya chuki, vurugu, na maudhui ya ngono. Ingawa seti ya data inakusudiwa kusaidia utafiti kuhusu utambuzi wa propaganda za kina, tunatambua uwezekano wa matumizi mabaya, kama vile kutengeneza mbinu pinzani zinazokwepa utambuzi au kufunza modeli zinazozalisha maudhui ya kipropaganda. Tunahimiza matumizi ya kuwajibika na kuzingatia kwa makini madhara yanayoweza kutokea katika matumizi ya baadaye.

## Shukrani

Tunalishukuru jukwaa la Label Studio kwa kutoa ufikiaji bila malipo kwa zana zao za ufafanuzi kupitia Mpango wa Kiakademia. Pia tunawashukuru wafafanuzi kwa muda na juhudi zao katika kuunda seti hii ya data. Kazi hii iliungwa mkono kwa sehemu na Ushirika wa Utafiti wa Wanafunzi kutoka Leslie Center for the Humanities, Scholarship ya Urais ya James O. Freedman, na Ruzuku ya Kitivo ya CompX kutoka Neukom Institute for Computational Science katika Chuo cha Dartmouth.

## Marejeo

Jesujoba O. Alabi, David Ifeoluwa Adelani, Marius Mosbach, and Dietrich Klakow. 2022. Adapting pretrained language models to African languages via multilingual adaptive fine-tuning. In Proceedings of the 29th International Conference on Computational Linguistics, pages 4336–4349, Gyeongju, Republic of Korea. International Committee on Computational Linguistics.

Firoj Alam, Stefano Cresci, Tanmoy Chakraborty, Fabrizio Silvestri, Dimiter Dimitrov, Giovanni Da San Martino, Shaden Shaar, Hamed Firooz, and Preslav Nakov. 2022a. A survey on multimodal disinformation detection. In Proceedings of the 29th International Conference on Computational Linguistics, pages 6625–6643, Gyeongju, Republic of Korea. International Committee on Computational Linguistics.

Firoj Alam, Hamdy Mubarak, Wajdi Zaghouani, Giovanni Da San Martino, and Preslav Nakov. 2022b. Overview of the WANLP 2022 shared task on propaganda detection in Arabic. In Proceedings of the Seventh Arabic Natural Language Processing Workshop (WANLP), pages 108–118, Abu Dhabi, United Arab Emirates (Hybrid). Association for Computational Linguistics.

Alberto Barrón-Cedeño, Israa Jaradat, Giovanni Martino, and Preslav Nakov. 2019. Proppy: Organizing the news based on their propagandistic content. Information Processing Management, 56.

Nitay Calderon, Roi Reichart, and Rotem Dror. 2025. The alternative annotator test for LLM-as-a-judge: How to statistically justify replacing human annotators with LLMs. In Proceedings of the 63rd Annual Meeting of the Association for Computational Linguistics (Volume 1: Long Papers), pages 16051–16081, Vienna, Austria. Association for Computational Linguistics.

Alexis Conneau, Kartikay Khandelwal, Naman Goyal, Vishrav Chaudhary, Guillaume Wenzek, Francisco Guzmán, Edouard Grave, Myle Ott, Luke Zettlemoyer, and Veselin Stoyanov. 2020. Unsupervised cross-lingual representation learning at scale. In Proceedings of the 2020 Conference on Empirical Methods in Natural Language Processing (EMNLP), pages 8440–8451, Online. Association for Computational Linguistics.

Giovanni Da San Martino, Alberto Barrón-Cedeño, Henning Wachsmuth, Rostislav Petrov, and Preslav Nakov. 2020. SemEval-2020 task 11: Detection of propaganda techniques in news articles. In Proceedings of the Fourteenth Workshop on Semantic Evaluation, pages 1377–1414, Barcelona (online). International Committee for Computational Linguistics.

Giovanni Da San Martino, Seunghak Yu, Alberto Barrón-Cedeño, Rostislav Petrov, and Preslav Nakov. 2019. Fine-grained analysis of propaganda in news articles. In Proceedings of the 2019 Conference on Empirical Methods in Natural Language Processing and the 9th International Joint Conference on Natural Language Processing (EMNLP-IJCNLP), pages 5636–5646, Hong Kong, China. Association for Computational Linguistics.

Maram Hasanain, Fatema Ahmad, and Firoj Alam. 2024a. Can GPT-4 identify propaganda? annotation and detection of propaganda spans in news articles. In Proceedings of the 2024 Joint International Conference on Computational Linguistics, Language Resources and Evaluation (LREC-COLING 2024), pages 2724–2744, Torino, Italia. ELRA and ICCL.

Maram Hasanain, Fatema Ahmad, and Firoj Alam. 2024b. Large language models for propaganda span annotation. In Findings of the Association for Computational Linguistics: EMNLP 2024, pages 14522–14532, Miami, Florida, USA. Association for Computational Linguistics.

Yuanyuan Lei and Ruihong Huang. 2023. Discourse structures guided fine-grained propaganda identification. In Proceedings of the 2023 Conference on Empirical Methods in Natural Language Processing, pages 331–342, Singapore. Association for Computational Linguistics.

Yann Mathet, Antoine Widlöcher, and Jean-Philippe Métivier. 2015. The unified and holistic method gamma (γ) for inter-annotator agreement measure and alignment. Computational Linguistics, 41(3):437–479.

Jay Mohta, Kenan Ak, Yan Xu, and Mingwei Shen. 2023. Are large language models good annotators? In Proceedings on "I Can't Believe It's Not Better: Failure Modes in the Age of Foundation Models" at NeurIPS 2023 Workshops, volume 239 of Proceedings of Machine Learning Research, pages 38–48. PMLR.

Rubungo Andre Niyongabo, Qu Hong, Julia Kreutzer, and Li Huang. 2020. KINNEWS and KIRNEWS: Benchmarking cross-lingual text classification for Kinyarwanda and Kirundi. In Proceedings of the 28th International Conference on Computational Linguistics, pages 5507–5521, Barcelona, Spain (Online). International Committee on Computational Linguistics.

Antoine Nzeyimana. 2020. Morphological disambiguation from stemming data. In Proceedings of the 28th International Conference on Computational Linguistics, pages 4649–4660, Barcelona, Spain (Online). International Committee on Computational Linguistics.

Antoine Nzeyimana. 2024. Low-resource neural machine translation with morphological modeling. In Findings of the Association for Computational Linguistics: NAACL 2024, pages 182–195, Mexico City, Mexico. Association for Computational Linguistics.

Antoine Nzeyimana and Andre Niyongabo Rubungo. 2022. KinyaBERT: a morphology-aware Kinyarwanda language model. In Proceedings of the 60th Annual Meeting of the Association for Computational Linguistics (Volume 1: Long Papers), pages 5347–5363, Dublin, Ireland. Association for Computational Linguistics.

Hannah Rashkin, Eunsol Choi, Jin Yea Jang, Svitlana Volkova, and Yejin Choi. 2017. Truth of varying shades: Analyzing language in fake news and political fact-checking. In Proceedings of the 2017 Conference on Empirical Methods in Natural Language Processing, pages 2931–2937, Copenhagen, Denmark. Association for Computational Linguistics.

Ariana Sahitaj, Premtim Sahitaj, Veronika Solopova, Jiaao Li, Sebastian Möller, and Vera Schmitt. 2025. Hybrid annotation for propaganda detection: Integrating LLM pre-annotations with human intelligence. In Proceedings of the Fourth Workshop on NLP for Positive Impact (NLP4PI), pages 215–228, Vienna, Austria. Association for Computational Linguistics.

Uzair Shah, Md. Rafiul Biswas, Marco Agus, Mowafa Househ, and Wajdi Zaghouani. 2024. MemeMind at ArAIEval shared task: Generative augmentation and feature fusion for multimodal propaganda detection in Arabic memes through advanced language and vision models. In Proceedings of the Second Arabic Natural Language Processing Conference, pages 467–472, Bangkok, Thailand. Association for Computational Linguistics.

Shivam Sharma, Firoj Alam, Md. Shad Akhtar, Dimitar Dimitrov, Giovanni Da San Martino, Hamed Firooz, Alon Halevy, Fabrizio Silvestri, Preslav Nakov, and Tanmoy Chakraborty. 2022. Detecting and understanding harmful memes: A survey. In Proceedings of the Thirty-First International Joint Conference on Artificial Intelligence, pages 5597–5606, Vienna, Austria. International Joint Conferences on Artificial Intelligence Organization.

Lin Shen. 2023. Culture and explicitness of persuasion: Linguistic evidence from a 51-year corpus-based cross-cultural comparison of the united nations general debate speeches across 55 countries (1970-2020). Cross-Cultural Research, 57(2-3):166–192.

Meng-Hsien Shih, Ren-feng Duann, and Siaw-Fong Chung. 2020. The analysis and annotation of propaganda techniques in Chinese news texts. In Proceedings of the 32nd Conference on Computational Linguistics and Speech Processing (ROCLING 2020), pages 331–345, Taipei, Taiwan. The Association for Computational Linguistics and Chinese Language Processing (ACLCLP).

Jason Stanley. 2015. How Propaganda Works. Princeton University Press.

Prashanth Vijayaraghavan and Soroush Vosoughi. 2022. TWEETSPIN: Fine-grained propaganda detection in social media using multi-view representations. In Proceedings of the 2022 Conference of the North American Chapter of the Association for Computational Linguistics: Human Language Technologies, pages 3433–3448, Seattle, United States. Association for Computational Linguistics.

Ruize Wang, Duyu Tang, Nan Duan, Wanjun Zhong, Zhongyu Wei, Xuanjing Huang, Daxin Jiang, and Ming Zhou. 2020. Leveraging declarative knowledge in text and first-order logic for fine-grained propaganda detection. In Proceedings of the 2020 Conference on Empirical Methods in Natural Language Processing (EMNLP), pages 3895–3903, Online. Association for Computational Linguistics.

p11-01.png

Jedwali la 7: Maingizo tofauti yaliyotumika kuelekeza modeli kuweka ufafanuzi kwenye makala kwa mbinu za propaganda na vipande.

## A Violezo vya Maingizo

Tunajenga maingizo yetu kwa kuzingatia mikakati ambayo imekuwa na ufanisi katika kazi za awali za utambuzi wa propaganda unaotegemea LLM kwa marekebisho machache. Kwa sababu ufafanuzi wa propaganda kwa kina ni kazi yenye changamoto, tunajaribu vibadala vingi vya maingizo na kuchagua vile vinavyofanya kazi vizuri zaidi katika majaribio yetu. Jedwali la 9 linaorodhesha violezo vya maingizo vilivyotumika kwa kila kazi. tunatumia maingizo yanayofanana katika modeli zote.

## B Vipimo vya Tathmini

## B.1 Macro-F1 na Micro-F1 (Mwingiliano Laini Unaotegemea Kipande)

Alama ya F1 inafafanuliwa kama wastani wa muwiano wa ushabaha na kumbuko tambuzi. Kwa uainishaji wa kiwango cha span, mwingiliano wa sehemu kati ya span zilizotabiriwa na span za dhahabu huthawabishwa.

Acha S iwe seti ya span zilizotabiriwa na T iwe seti ya span za dhahabu katika korasi. Kila span x ∈ S ∪ T inahusishwa na lebo l(x).

Kwa kipande kilichotabiriwa s na kipande cha dhahabu t, alama ya mwingiliano inafafanuliwa kama:

p11-02.png

Kwa kutumia ufafanuzi huu, ushabaha na kumbuko tambuzi hukokotolewa kama:

p11-03.png

p11-04.png

Alama ya Micro-F1 inafafanuliwa kama:

p11-05.png

Kwa kila darasa c, ushabaha wa darasa maalum P<sub>c</sub> na kumbuko tambuzi R<sub>c</sub> hukokotolewa kwa kutumia milinganyo ileile. Alama ya Macro-F1 basi hutolewa na:

p12-01.png

ambapo N ni idadi ya madarasa yenye angalau kipande kimoja cha dhahabu.

## B.2 Uwezekano wa Faida (AP)

Uwezekano wa Faida (AP) hupima uwezekano kwamba modeli hufanya vizuri angalau kama mfafanuzi binadamu aliyepewa katika kiwango cha makala.

Acha x<sub>i</sub> iashirie makala na acha S(a, x<sub>i</sub>, j) iwe alama ya upatanishi kati ya mfafanuzi a na ufafanuzi wa rejea kwa x<sub>i</sub>, ambapo rejea hujengwa kwa kumtenga mfafanuzi binadamu h<sub>j</sub>. Kwa kila makala, tunafafanua kiashirio:

p12-02.png

ambapo f inaashiria modeli inayotathminiwa na 1(·) ni kitendakazi kiashirio. Uwezekano wa faida wa modeli f juu ya mfafanuzi h<sub>j</sub> unakadiriwa kama:

p12-03.png

ambapo I<sub>j</sub> ni seti ya makala zilizofafanuliwa na h<sub>j</sub>.

## C Matokeo ya kina ya majaribio

## C.1 Ujifunzaji katika Muktadha

Tunatathmini utendaji kwa kutumia udokezaji kwa mifano michache chini ya uundaji wa lebo moja, tukifuata kiolezo cha ingizo kilichoonyeshwa katika Jedwali 9. Utabiri wa modeli hutathminiwa kwa kutumia kipimo cha F1 kilichorekebishwa kilichoelezwa katika Sehemu B.1. Majedwali 8, 9, na 10 yanaonyesha utendaji wa modeli za Claude-Sonnet-4.5, GPT-4o, na GPT-4.1.

p12-04.png

Jedwali 8: F1 kwa kila mbinu katika mipangilio ya mifano kwa Claude-Sonnet-4.5.

p12-05.png

Jedwali 9: F1 kwa kila mbinu katika mipangilio ya mifano kwa GPT-4o.

p13-01.png

Jedwali 10: F1 kwa kila mbinu katika mipangilio ya mifano kwa GPT-4.1.

## C.2 Uboreshaji Unaosimamiwa

Tunaboresha GPT-4o kwa kutumia mpangilio wa mafunzo yanayosimamiwa, huku data ikigawanywa katika 70% ya mafunzo, 15% ya uthibitishaji, na 15% ya majaribio. Jedwali 11 linaripoti utendaji wa modeli iliyoboreshwa kwenye seti ya majaribio iliyotengwa.

p13-02.png

Jedwali 11: Ushabaha, kumbuko tambuzi, na F1 kwa kila mbinu kwa uboreshaji unaosimamiwa wa GPT-4o.

## C.3 Ulinganifu wa Ufafanuzi kati ya LLM na Binadamu

Kwa uchambuzi wa upatanishi wa ufafanuzi kati ya LLM na binadamu, tunatumia mpangilio wa maingizo ya lebo nyingi kulingana na violezo vilivyopo kwenye Jedwali 9. Jedwali 12 linaripoti alama za F1 kwa kila mbinu kwa modeli zilizotathminiwa. Pia tunachunguza prompt ya mnyororo wa mawazo, na matokeo yakiwa yameonyeshwa katika Jedwali 13.

p13-03.png

Jedwali 12: Alama za F1 kwa kila mbinu chini ya mpangilio wa lebo nyingi, ukilinganisha GPT-4o, GPT-4.1, na Claude-Sonnet-4.5.

p13-04.png

Jedwali 13: Alama za F1 kwa kila mbinu chini ya mpangilio wa CoT wa lebo nyingi, ukilinganisha GPT-4o, GPT-4.1, na Claude-Sonnet-4.5.

## D Usuli wa Kiisimu na Kiutamaduni

p14-01.png

Kielelezo 3: Usambazaji wa lugha za Kibantu ndani ya familia ya Kiniger-Kongo. Chanzo cha kielelezo: https://commons.wikimedia.org/wiki/File:Map_of_the_Bantu_languages.svg.

Kinyarwanda ni lugha kuu ya Kibantu inayozungumzwa hasa nchini Rwanda na sehemu za Afrika ya Kati na Mashariki. Iko katika familia ya lugha ya Kiniger-Kongo na hutumika katika nyanja rasmi na zisizo rasmi, ikiwemo vyombo vya habari. Kinyarwanda ina uambatizi wa hali ya juu, ikiwa na mofolojia tajiri ya vitenzi na mfumo mpana wa ngeli. Taarifa za kisarufi, semantiki, na kipragmatiki mara nyingi husimbwa ndani ya neno moja, hivyo kusababisha muundo wa sentensi uliozito na wenye utungaji. Kwa mfano, yarayimumpereye ("alimpa yeye kwa niaba yangu") inaeleza mahusiano ya njeo, kipengele, kiima, yambwa, na kinufaika ndani ya umbo moja la kitenzi.

Zaidi ya muundo wa kisarufi, Kinyarwanda ya kila siku hutumia mara kwa mara misemo ya nahau na ya kimapokeo ya kitamaduni ambayo maana zake halisi zinaweza kuonekana kuwa kali isivyo kawaida au za kutathmini kwa wasio wazungumzaji asilia wasio na msingi wa kitamaduni. Kwa mfano, gukura ubwatsi (kihalisi, "kuondoa nyasi") kwa kawaida hutumika kueleza shukrani, hasa kuhusiana na kupokea mifugo. Mila sawa na hizo huenea hadi kwenye desturi za kuwapa watu majina, kama vile Bumanzi bwa se ("usafi wa baba yake") au Imenagitero ("anayeongoza na kushinda vita").

## E Nakala ya Mahojiano

Ifuatayo ni nakala ya mahojiano na mfafanuzi wa KinyaProp. Mhojiwa alifichwa utambulisho na alikubali kutolewa kwa nakala hii kamili.

## Asili yako katika Kinyarwanda ni ipi na uhusiano wako nayo ni upi?

Kinyarwanda ni lugha yangu ya asili na lugha ambayo nimekuwa nikizungumza tangu nilipozaliwa. Kila mtu katika familia yangu na katika mtaa wangu alizungumza Kinyarwanda. Vipengele vyote vya utoto wangu, ikiwa ni pamoja na hadithi, nyimbo, vitendawili, na mapokeo simulizi, vilikuwa katika Kinyarwanda. Katika shule ya upili, nilisoma Kinyarwanda rasmi, ikiwa ni pamoja na sarufi ya juu na mofolojia, kwa kuwa ni somo la lazima nchini Rwanda.

## Unadhani AI inaweza kufanya nini kwa ufufuaji wa Kinyarwanda, na athari yake inaweza kuwa ipi?

Nadhani AI inaweza kusaidia kwa kiasi kikubwa kufufua Kinyarwanda. Kinyarwanda ni lugha tajiri sana yenye mofolojia changamano na miundo elezezi ambayo hata sisi wazungumzaji asilia mara nyingi tunaichukulia kawaida. Kwa mfano, ina ngeli nyingi na miundo tata ya njeo. Hivi ni vipengele ambavyo mifumo ya AI inaweza kushughulikia vizuri kwa data zoezi za kutosha. Pia nakumbuka kujifunza shuleni kwamba baadhi ya vipengele vya lugha ya Kinyarwanda, kama nahau na nomino, vimepotea kadiri ya muda. Leo, lugha inazidi kuathiriwa na maneno ya mkopo na mchanganyiko wa lugha, na nadhani AI inaweza kusaidia kuhifadhi na kuweka kumbukumbu za Kinyarwanda kama lugha na kama utamaduni.

## Je, una maoni gani kuhusu upotoshaji wa habari katika vyombo vya habari vya Kinyarwanda?

Kabla ya kufanya kazi kwenye mradi huu, sikujua kwamba upotoshaji wa habari katika vyombo vya habari ulikuwa suala zito, na nadhani watu wengi nchini Rwanda pia hawajui kuhusu hilo. Nilishangaa kuona jinsi makala nyingi ambazo watu husoma kila siku zinavyokuwa na vipengele vya propaganda, jambo ambalo naamini linaweza kuathiri maoni ya watu kuhusu mada nyingi.

## Je, unafikiria nini kuhusu seti ya data iliyoundwa katika kazi hii?

Nadhani seti hii ya data itakuwa na manufaa makubwa, hasa kwa kufunza modeli ili kuelewa vyema propaganda katika Kinyarwanda na kusaidia kupambana na taarifa potofu kwa upana zaidi. Leo, tunategemea sana zana za AI, na nyingi kati yake tayari zinazalisha Kinyarwanda ingawa si nzuri sana lakini bado zinakabiliwa na changamoto katika uchanganuzi wa kimofolojia wa maneno rahisi. Ikiwa mifumo hii haielewi propaganda, inaweza pia kuzizalisha. Nadhani seti hii ya data inaweza kusaidia kuboresha uaminifu na uaminikaji wa mifumo hiyo ya AI.

Kielelezo 4: Dondoo kutoka kwa mahojiano na mzungumzaji asilia wa Kinyarwanda.
