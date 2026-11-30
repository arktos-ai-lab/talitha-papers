> Machine translation (sw) of "Improving Amharic Information Retrieval with Translative and Multi-Agent Debate Retrieval Augmented Generation" by Abel Alemu Jotie, Prasenjit Mitra, https://aclanthology.org/2026.rail-1.6/, licensed Creative Commons Attribution-NonCommercial 4.0 International (https://creativecommons.org/licenses/by-nc/4.0/). Translation by Ernst van Gassen (Arktos AI Lab), made with open models (fix-deepseek-v4-pro, glossary, madlad-7b, qwen3.6-27b, rescue-deepseek-v4-pro); checked against the original by automated review, and sentences with errors were replaced by another open-model translation; not reviewed by a human; changes were made.

## Kuboresha Upekuzi wa Taarifa za Kiamhariki kwa Kutumia Uzalishaji Jalizi kwa Upekuzi wa Kitafsiri na wa Mjadala wa Mawakala Wengi

Abel Alemu Jotie, Prasenjit Mitra

**Taasisi**  
Abel Jotie, Prasenjit Mitra  
Carnegie Mellon University Africa  
Kigali, Rwanda  


## Muhtasari

Uzalishaji jalizi kwa upekuzi (RAG) umetumika kuboresha usahihi na uwazi wa matokeo yanayozalishwa na miundo mikubwa ya lugha (LLMs) kwa kuunganisha maarifa ya nje; hata hivyo, kutumia RAG kwa lugha zenye rasilimali chache kunaleta changamoto za kipekee, zikiwemo uwakilishi duni wa upachikaji, ubora wa chini wa upekuzi, na mapengo ya semantiki yanayosababishwa na uhaba wa nyaraka za kidijitali. Katika utafiti huu, tunashughulikia changamoto hizi kwa lugha iliyochaguliwa yenye rasilimali chache, Kiamhariki, kwa kutumia mbinu za RAG za kitafsiri na zenye msingi wa mjadala ili kuboresha upekuzi na hoja. Makala hii inaelezea matatizo makuu na pengo la utafiti katika kutumia RAG kwa lugha zenye rasilimali chache na kuanzisha njia ya kuboresha utendaji wa RAG kwa lugha ya Kiamhari. Zaidi ya hayo, tunatanguliza Kigezo cha kwanza cha kina cha Uzalishaji Jalizi kwa Upekuzi wa Kiamhariki (ARGB), kilichoundwa ili kunasa vikwazo vya kisarufi, kitamaduni, na mahususi kwa mfumo wa uandishi wa lugha ya Kiamhariki. ARGB inatathmini si tu ubora wa upekuzi na uzalishaji, bali pia uthabiti wa kelele, uthabiti wa kinyume cha ukweli, ukataaji hasi, na ujumuishaji wa taarifa kutoka vyanzo vingi, ikitoa tathmini kamili ya uwezo wa RAG. Seti ya data, inayojumuisha kategoria mbalimbali, inatathminiwa kwa kutumia vipimo vingi vya tathmini. Zaidi ya hayo, tunaonyesha kwamba, kwa kutumia seti yetu ya data, mbinu zenye msingi wa tafsiri na zenye msingi wa mjadala zinaboresha kwa kiasi kikubwa vipengele mbalimbali vya tathmini ya mchakato wa RAG katika lugha ya Kiamhariki. Kazi hii inalenga kuboresha uaminifu, ufikiaji, na ujumuishaji wa mifumo ya AI kwa wazungumzaji wa Kiamhara huku ikitoa mfumo unaoweza kupanuka kwa lugha nyingine zenye rasilimali chache. Maendeleo ya sasa kuhusu msimbo na kigezo yanaweza kupatikana kwenye kiungo hiki cha GitHub: link.

## Maneno Muhimu

LLM, Uzalishaji jalizi kwa upekuzi (RAG), Mjadala wa Mawakala Wengi, Jamii ya Mawakala, Rasilimali chache, Kiamhara

## 1. Utangulizi

LLM zimebadilisha uchakataji wa lugha asilia kwa kuwezesha utendaji imara katika kazi kama vile kujibu maswali ya kikoa huria, ufupisho, hoja, na uzalishaji wa mazungumzo (Brown et al., 2020; Radford et al., 2019). Hata hivyo, licha ya uelewa na uzalishaji wa lugha ulioimarishwa, LLM bado zina kikomo kutokana na maarifa tuli yaliyosimbwa katika vigezo vyake. Zina mwelekeo wa kukabiliwa na uzushi, makosa ya kihalisia, na maarifa ya ndani yaliyopitwa na wakati (Farquhar et al., 2024; Lewis et al., 2020).

RAG imeibuka kama mbinu ya kupunguza masuala haya kwa kuweka matokeo ya modeli katika nyaraka zilizopatikana kutoka nje (Lewis et al., 2020). Kwa kuchanganya kipataji na modeli ya uzalishaji, mifumo ya RAG inaboresha uthabiti wa kihalisia na kutoa ushahidi unaofuatiliwa kwa majibu yaliyozalishwa (Shuster et al., 2021; Gao et al., 2023). Licha ya mafanikio yake yaliyothibitishwa katika mazingira yenye rasilimali nyingi, urekebishaji wa RAG kwa lugha zenye rasilimali chache bado haujafanyiwa utafiti wa kutosha.

Lugha zenye rasilimali chache zinakabiliwa na vizuizi vya kimuundo na kiufundi vinavyopunguza ufanisi wa mifumo iliyoimarishwa kwa urejeshaji. Kwanza, uwakilishi wa upachikaji kwa lugha zenye rasilimali chache mara nyingi ni dhaifu kutokana na data ndogo ya mafunzo ya awali, na kusababisha upatanishi duni wa semantiki kati ya maswali na nyaraka (Miao et al., 2024). Pili, uhaba na ubora usio sawa wa korasi za kidijitali hupunguza kumbuko tambuzi na ufunikaji wa utafutaji (Kazi et al., 2025). Tatu, sifa za kiisimu kama vile mofolojia tajiri, tofauti za mfumo wa uandishi, na zana sanifu chache zinazidi kudhoofisha utendaji wa urejeshaji (Wiemerslage et al., 2022). Kwa pamoja, changamoto hizi husababisha ubora duni wa urejeshaji, ambao huathiri moja kwa moja uaminifu wa uzalishaji wa hatua inayofuata.

Kiamhara, lugha yenye rasilimali chache inayozungumzwa sana nchini Ethiopia, Afrika, ni mfano wa changamoto hizi. Rasilimali zilizopo za mafunzo ya awali na urekebishaji modeli za lugha ya Kiamhara bado ni chache, huku mifumo inayotegemea RAG ikiwa haijachunguzwa kwa kiasi kikubwa. Pili, kuna sifa za kipekee za lugha ya Kiamhara zinazohitaji utafiti maalumu. Kwa mfano, lugha hiyo inaonesha miundo ya kimofolojia ya kipekee kwa ajili ya kusimba upatanisho wa kiima-kitenzi, kuashiria jinsia na idadi, na kusaidia uundaji wa maneno ya kinyambulishi (Amberber, 2023). Zaidi ya hayo, methali za kipekee, maana zilizopachikwa kitamaduni, na mfumo mahususi wa uandishi wa Ge'ez unachangia zaidi tofauti hii (Mengistu, 2018; Eid, 2021). Kwa upande wa rasilimali za RAG, kwa sasa hakuna kipimo kinachokubalika kwa upana kilichoundwa mahsusi kutathmini uzalishaji jalizi kwa upekuzi katika Kiamhara. Pengo hili la miundombinu linakwamisha uundaji na usambazaji wa mifumo ya kivitendo kama vile programu za boti sogozi za afya katika maeneo yenye uhaba wa rasilimali kama Ethiopia, licha ya uwezo wake mkubwa wa kupunguza shinikizo kwa huduma zilizolemewa na kupunguza gharama za uendeshaji (Manyazewal et al., 2021; Bank, 2023).

p02-patch01.png

Kielelezo 1: Changamoto za kiisimu na za kimfumo katika QA ya Kiamhara. Kipimo hicho kinashughulikia vikwazo vya kipekee katika mifumo ya uandishi na kalenda.

Utafiti huu unalenga kushughulikia vikwazo hivi kwa kuchunguza jinsi uzalishaji jalizi kwa upekuzi unavyoweza kubadilishwa ili kufanya kazi kwa ufanisi zaidi katika mazingira yenye rasilimali chache. Hasa, tunatumia mbinu mbili kulingana na Usanifu wa TraSe (Ipa et al., 2025) na RAG Iliyoimarishwa kwa Mjadala (Hu et al., 2025). Usanifu wa TraSe hutumia tafsiri kati ya lugha ili kuboresha uzalishaji wa matokeo yanayotegemea maandishi kwa usanisi ulioboreshwa (unatumika katika hatua ya uzalishaji). Zaidi ya hayo, tunatumia mbinu ya urejeshaji na uzalishaji inayoendeshwa na mdahalo, ambapo mawakala wanapendekeza, kukosoa, na kutathmini majibu/muktadha mtarajiwa ili kuboresha kwa kurudia majibu/urejeshaji. Lengo ni kuboresha hoja na usahihi wa urejeshaji na kupunguza uzushi, jambo ambalo ni muhimu hasa kwa lugha yenye rasilimali chache zenye data ya urejeshaji iliyopungua au yenye upendeleo (Chari et al., 2025).

Zaidi ya maboresho ya kimbinu, utafiti huu pia unashughulikia hitaji muhimu la miundombinu ya tathmini. Tunawasilisha kigezo cha RAG cha Kiamhariki cha maswali ya kihalisia, cha kikoa huria, na cha kina chenye majibu ya uchotaji. Kwa sasa, kuna kigezo kimoja tu cha kujibu maswali kinachopatikana kwa umma kwa Kiamhariki, Amh-QuAD (Taffa et al., 2024), ambacho kilitengenezwa kwa kutumia seti ya data ya dampu ya Wikipedia ya Kiamhariki na ufafanuzi wa mikono. Hata hivyo, miktadha iliyofafanuliwa kwa ajili ya utoaji si mikubwa vya kutosha (ni sentensi chache tu) kuwakilisha nafasi ya maarifa yenye ufunikaji wa juu na vipimo sahihi vya ubora wa urejeshaji. Ili kuboresha hili, tunafafanua vigezo kwa miktadha mikubwa au makala nzima kwa ajili ya utoaji. Zaidi ya hayo, mbali na vipimo vya usahihi wa upekuzi, kigezo chetu cha tathmini kinapima sifa nne muhimu katika mfumo wa RAG: uthabiti wa kelele, ukataaji hasi, ujumuishaji wa taarifa, na uthabiti wa kinyume cha ukweli, kuhakikisha tathmini kamili (Chen et al., 2024).

Kwa muhtasari, utafiti huu unalenga (1) kuchambua changamoto kuu za kutumia RAG kwa lugha zenye rasilimali chache, (2) kupendekeza mfumo wa RAG unaotegemea tafsiri na ulioimarishwa kwa mjadala ulioundwa mahsusi kwa Kiamhariki ambao unashughulikia vikwazo vya rasilimali chache na sifa maalum za lugha, ukionyesha maboresho makubwa juu ya mbinu za msingi, na (3) uundaji wa seti ya data ya kwanza ya RAG ya Kiamhariki ili kusaidia tathmini ya kimfumo kupitia vipimo tofauti. Kupitia michango hii, mradi unalenga kuimarisha usaidizi wa AI kwa wazungumzaji wa Kiamhariki na kuonyesha mbinu zinazoweza kunufaisha lugha nyingine zenye rasilimali chache.

## 2. Kazi Zinazohusiana

## 2.1. Uzalishaji Jalizi kwa Upekuzi wa Hali ya Juu na Uwekaji Vigezo vya Tathmini

Uzalishaji Jalizi kwa Upekuzi (RAG) wa kawaida hupunguza kwa kiasi kikubwa uzushi wa LLM kwa kuweka msingi wa uzalishaji katika nyaraka za nje. Maendeleo ya hivi karibuni yamelenga katika kuboresha mwingiliano kati ya kipekuzi na kizalishaji. Kwa mfano, (Jiang et al., 2023) walianzisha Forward-Looking Active REtrieval (FLARE), mbinu ambapo modeli ya lugha huamua kikamilifu wakati na nini cha kupekua wakati wa mchakato wa uzalishaji kulingana na ujasiri wake wa ndani kuhusu tokeni zinazokuja. Ingawa mbinu hizo za upekuzi tendaji zinafaa sana katika lugha zenye rasilimali nyingi, zinategemea sana maarifa thabiti ya ndani ya LLM ya msingi, uwezo ambao mara nyingi haupo katika modeli za lugha zenye rasilimali chache.

Kadiri usanifu wa RAG ulivyokomaa, kutathmini ufanisi wake halisi kumehitaji mifumo ya kisasa zaidi kuliko usahihi rahisi wa kulinganisha neno kwa neno. (Chen et al., 2024) walianzisha dhana msingi ya tathmini kwa kuanzisha kigezo kikamilifu kilichoundwa kutathmini uwezo minne muhimu wa LLM katika mifumo ya RAG: uthabiti wa kelele (kuchuja nyaraka zilizorejeshwa zisizo na umuhimu), kukataa hasi (kukataa kujibu wakati nyaraka zilizorejeshwa hazina taarifa), ujumuishaji wa taarifa (kuunganisha majibu kutoka nyaraka nyingi), na uthabiti wa kinyume cha ukweli (kutambua na kukataa taarifa za uongo katika muktadha). Kigezo chetu kilichopendekezwa cha Kiamhariki kinachukua moja kwa moja vipimo hivi vinne muhimu ili kutoa tathmini ya kwanza madhubuti ya mifumo ya RAG katika Kiamhariki.

## 2.2. Mjadala wa Mawakala Wengi katika LLM na RAG

Ili kuboresha zaidi uwezo wa kufikiri na uthabiti wa ukweli, utafiti wa hivi karibuni umechunguza mifumo ya mjadala wa mawakala wengi. (Du et al., 2024) walionyesha kwamba badala ya kutegemea mzunguko mmoja wa uzalishaji, kuanzisha mawakala wengi wa LLM ili kupendekeza, kukosoa, na kuboresha majibu yao kwa kurudia kunapelekea makubaliano ambayo ni sahihi zaidi kwa ukweli na yenye mantiki.

Dhana hii ya mjadala imepanuliwa hivi karibuni kwa usanifu wa RAG. (Hu et al., 2025) walianzisha mfumo wa RAG ulioimarishwa kwa mjadala ambapo mawakala tofauti hutathmini miktadha iliyorejeshwa na majibu ya wagombea. Kwa kujadiliana kwa kurudia umuhimu wa nyaraka zilizorejeshwa na uaminifu wa maandishi yaliyozalishwa, mfumo huo huchuja kwa ufanisi nyaraka zinazopotosha au za ubora wa chini. Mbinu hii ni muhimu sana kwa kazi yetu, kwani uboreshaji unaoendeshwa na mjadala ni utaratibu wenye nguvu wa kupunguza athari za data chache, zenye upendeleo, au zenye kelele za urejeshaji zinazokumbwa nazo mara nyingi katika mazingira yenye rasilimali chache.

## 2.3. RAG katika Lugha zenye Rasilimali Chache

Kupanua RAG kwa lugha zenye rasilimali chache kunaleta changamoto za kipekee, hasa kutokana na uwakilishi dhaifu wa upachikaji na ukosefu wa korasi zilizobadilishwa kuwa dijiti (Li na Ke, 2025). Mchango mashuhuri unaoshughulikia pengo hili ni kazi ya (Ipa et al., 2025), ambao walichunguza vikwazo vya utendaji wa RAG katika Kibangla. Kwa sababu miundo ya kawaida kama Llama-2 inakabiliwa na ugumu wa kufikiri kwa lugha asilia katika lugha zisizowakilishwa vya kutosha, walianzisha usanifu wa TraSe. TraSe hukwepa upungufu wa lugha asilia kupitia "udokezaji wa kutafsiri": kutafsiri swali na muktadha uliorejeshwa kwenda Kiingereza kwa ajili ya uchakataji wa uzalishaji, na kutafsiri jibu la mwisho kurudi kwa Kibangla. Zaidi ya hayo, TraSe inatumia mkakati wa uzalishaji wa vihimizo vingi pamoja na kiteuzi chenye msingi wa LLM ili kubaini jibu sahihi zaidi la mtahiniwa. Mbinu yetu inarekebisha mkakati huu wa tafsiri kati ya lugha ili kutumia uwezo wa juu wa rasilimali wa hoja za LLM kwa Kiamhariki.

## 2.4. Kujibu Maswali na Seti za Data kwa Kiamhariki

Licha ya ukuaji wa haraka wa seti za data za tathmini za NLP, Kiamhariki bado hakijawakilishwa vya kutosha. Juhudi za msingi katika kikoa hiki ni Amh-QuAD, iliyoanzishwa na (Taffa et al., 2024), ambayo inaunda kigezo cha kwanza cha kujibu maswali cha Kiamhariki kinachopatikana kwa umma. Iliyotengenezwa kwa kutumia ufafanuzi wa mikono kutoka kwa dampu ya Wikipedia ya Kiamhariki, Amh-QuAD ilikuwa hatua muhimu ya kwanza. Hata hivyo, muktadha uliotolewa kwa uchimbaji katika seti hii ya data umepunguzwa kwa sentensi chache tu. Dirisha hili fupi la muktadha halitoshi kutathmini uwezo changamano wa urejeshaji na usanisi unaohitajika katika mifumo ya kisasa ya RAG. Kazi yetu inaziba pengo hili la miundombinu kwa kuanzisha kigezo kamili chenye muktadha wa urefu wa makala, kilichoundwa kwa uwazi kutathmini uthabiti wa kelele, kukataa hasi, na ujumuishaji wa taarifa katika Kiamhariki.

## 3. Mbinu

Ili kutumia kwa ufanisi Uzalishaji Jalizi kwa Upekuzi (RAG) katika muktadha wa lugha ya Kiamhariki inayokabiliwa na upungufu mkubwa wa rasilimali, tunapendekeza mbinu mbalimbali zilizoundwa ili kukabiliana na upungufu wa kuzalisha na kutotulia kwa upekuzi. Hasa, tunarekebisha na kuunganisha dhana mbili za hali ya juu: RAG ya Kitafsiri yenye msingi wa TraSe na Uzalishaji Ulioimarishwa kwa Mjadala. Zaidi ya hayo, ili kutathmini kwa umakini hatua hizi, tunaunda Seti ya Data ya Kigezo cha RAG ya Kiamhariki yenye vipimo vingi na mpya.

## 3.1. Upekuzi wenye msingi wa TraSe

Mbinu hii inajengwa juu ya matokeo ya hivi karibuni ya kitaalamu yanayoonyesha kwamba kutafsiri maswali na miktadha iliyopekuliwa katika lugha yenye rasilimali nyingi kunaweza kuongeza kwa kiasi kikubwa ubora wa uzalishaji katika michakato ya RAG (Ranaldi et al., 2025). Ingawa miundo msingi kama LLaMA inaonyesha uwezo wa hali ya juu wa kufikiri bila mifano ya mafunzo (zero-shot), utendaji wake kwenye lugha zenye rasilimali chache kama Kiamhariki unakwamishwa sana na data ndogo ya mafunzo ya awali. Upungufu huu kwa kawaida husababisha ugawaji wa tokeni usio bora, mgawanyiko wa kimofolojia, na usanisi dhaifu wa semantiki katika lugha lengwa.

Ili kukwepa vikwazo hivi vya kilugha, tunarekebisha usanifu wa TraSe (Ipa et al., 2025) ili kutenganisha lugha ya upekuzi na lugha ya kufikiri. Kama inavyoonyeshwa katika Mchoro 2, mbinu hii inaunda daraja kati ya lugha: swali la awali la Kiamhariki na miktadha iliyorejeshwa ya Kiamhariki kwanza hutafsiriwa kwa Kiingereza. Kwa kuingiza tafsiri hizi za Kiingereza kwenye modeli ya uzalishaji, mfumo hutekeleza hoja tata, usanisi, na ujumuishaji wa taarifa ndani ya nafasi ya lugha yenye rasilimali nyingi ambapo LLM ina ujuzi zaidi. Hatimaye, matokeo ya Kiingereza yaliyosanisishwa hutafsiriwa tena kwa Kiamhariki. Njia hii inatoa jibu linaloeleweka, sahihi, na linalotegemea muktadha kwa mtumiaji bila kuhitaji marekebisho ya kina na ya gharama kubwa katika lugha ya asili.

## 3.2. RAG Iliyoimarishwa kwa Mjadala

Mbinu za mjadala wa mawakala wengi zimezidi kutumika ili kuimarisha uwezo wa usahihi wa ukweli na hoja wa modeli kubwa za lugha (LLMs) (Du et al., 2024). Manufaa ya mbinu hii—yaani, kupungua kwa uzushi na kuimarika kwa uthabiti wa kimantiki—yanaweza kuunganishwa kwa urahisi katika awamu zote mbili za urejeshaji na uzalishaji wa mkondo wa RAG. Kwa kupanga mjadala kati ya mawakala waliopewa majukumu tofauti, tunawezesha uchunguzi wa kina wa mitazamo mbalimbali, na hivyo kuboresha ushabaha wa urejeshaji na ubora wa uzalishaji.

## 3.2.1. Mjadala wa Urejeshaji

Wakati wa awamu ya urejeshaji, mjadala wa raundi nyingi huboresha mchakato wa utafutaji kwa kurudia. Mawakala hutathmini na kurekebisha kwa ushirikiano dimbwi la maswali na vifungu vilivyorejeshwa ili kusahihisha upendeleo wa asili, kuboresha uundaji wa maswali, na kupanua ufunikaji wa semantiki. Mchakato huu hutoa seti ya nyaraka iliyoboreshwa sana na yenye utajiri wa kimuktadha kwa ajili ya uzalishaji wa hatua inayofuata.

## 3.2.2. Mjadala wa Majibu

Kufuatia urejeshaji wa nyaraka za juu zinazofaa, mjadala wa pili wa mawakala wengi unafanywa wakati wa hatua ya uzalishaji wa majibu. Utaratibu huu unaruhusu LLM kuhojiana na kutambua makosa katika hoja na madai ya ukweli ya kila mmoja, na hivyo kukutana kwenye jibu la mwisho lenye usahihi wa juu. Muhimu zaidi, ugawaji wa majukumu tofauti hulazimisha mifano kutumia vikwazo maalum, na hivyo kuzalisha maarifa yenye utambuzi ambayo hayawezekani kutokea kutokana na hoja ya kawaida ya kupita mara moja.

Ili kuhakikisha mjadala madhubuti na uliopangwa katika hatua zote za urejeshaji na majibu, mawakala wanaanzishwa wakiwa na majukumu matatu tofauti yafuatayo:

Wakala Mtetezi: Anatetea uhalali wa swali la sasa au jibu la mgombea, akisema kwamba taarifa zilizorejeshwa au jibu la awali ni muhimu na linatosha. Wakati wa awamu ya uzalishaji, huunda jibu la msingi kulingana na muktadha uliorejeshwa na hulisafisha kwa kurudia kwa kushughulikia maoni kutoka kwa Mpingaji.

Wakala Mpingaji: Anachukua msimamo wa kupinga ili kukosoa swali la sasa, matokeo ya urejeshaji, au jibu lililozalishwa kwa kutambua kikamilifu mapengo ya kimantiki, makosa ya kimsingi, au mapungufu. Anapendekeza marekebisho ya swali wakati wa urejeshaji na kwa kurudia anapinga madai ya Mtetezi wakati wa uzalishaji.

Wakala Muamuzi: Anafanya kazi kama msuluhishi asiyeegemea upande wowote, akitathmini hoja na hoja pinzani zinazowasilishwa na Mtetezi na Mpingaji. Huamua ni maswali gani ya kutekeleza au ni majibu gani ya mgombea ya kukamilisha, akihakikisha kwamba matokeo ya mwisho ni sahihi, imara, na ya kina.

## 3.3. Ujenzi wa Korasi na Kipimo cha Kiamhari

ARGB inatengenezwa kwa kutumia seti ya data ya dampu ya Wikipedia ya Kiamhariki kwa kuchagua kurasa kuu zenye ukubwa wa chini wa KB 2. Maandishi husafishwa na kurekebishwa ili kuondoa alama za markup, kutofautiana, na mabaki yasiyo ya kimaandishi. Kurasa/makala kisha hugawanywa katika sehemu zisizopishana za sentensi tano, huku kitambulisho cha ukurasa kikihifadhiwa kwa kazi za urejeshaji. Kutoka kwenye vipande hivi, jozi za maswali na majibu zenye msingi wa ukweli za aina za nambari, maandishi, na tarehe huchaguliwa na kutayarishwa, zikienea katika vikoa 15 mbalimbali. Hadi sasa, jumla ya makala 40 zimetumika katika mchakato wa ujenzi. Usambazaji wa aina tofauti za maswali umewasilishwa katika jedwali hapa chini.

p04-01.png

Jedwali la 1: Muundo wa Seti ya Data ya RAG ya Kiamhariki

Ili kutathmini kwa uthabiti ufahamu wa lugha ya asili, ARGB inajumuisha maswali yanayoenea katika miktadha mbalimbali ya kitamaduni, tofauti za kimofolojia, mabadiliko ya semantiki, na mifumo tofauti ya uandishi (kama inavyoonyeshwa katika Kielelezo cha 1). Sifa muhimu ya kipimo hiki ni ujumuishaji wake wa mifumo miwili ya namba, inayoakisi mchanganyiko wa kawaida wa ulimwengu halisi wa namba za Kiarabu na za Ge'ez katika maandishi ya Kiamhara. Kwa hivyo, kipimo hiki hupima uwezo wa modeli wa kuunganisha kwa usahihi muktadha uliotolewa katika miundo hii tofauti ya othografia. Zaidi ya hayo, seti ya data kwa makusudi inaangazia maswali yanayotokana na muktadha wa kipekee wa kitamaduni, kihistoria, na kijiografia wa Ethiopia, ikihakikisha kwamba tathmini inapima maarifa halisi ya kienyeji badala ya tafsiri sisisi tu.

Ili kuhakikisha ushikaji wa mada kwa kina, maswali ya kipimo huchukuliwa kutoka kwa safu mbalimbali za kategoria, zikiwemo historia, michezo, sayansi, siasa, na nyanja nyingine kama vile wasifu na burudani. Hata hivyo, sehemu kubwa ya seti ya data ina maswali yanayohusiana na historia. Usambazaji huu unaakisi moja kwa moja muundo asilia wa korasi ya Wikipedia ya Kiamhara, ambayo imeelekezwa zaidi kwenye mada za kihistoria. Kielelezo cha 4 kinaonyesha mgawanyo wa uwiano wa kategoria hizi za mada ndani ya seti yetu kuu ya data.

p05-01.png

Kielelezo cha 2: Mchakato wa Tafsiri wa RAG Wenye Msingi wa TraSe. Usanifu huu unakwepa vikwazo vya kimofolojia kwa kuelekeza maswali na miktadha ya Kiamhara kwenye Kiingereza kwa ajili ya hoja ya LLM yenye rasilimali nyingi, kabla ya kutafsiri jibu lililounganishwa kurudi kwenye Kiamhara.

p05-02.png

p05-03.png

Kielelezo cha 3: Sampuli za Kipimo cha ARGB. Maswali ya lugha mbili (Kiamhari/Kiingereza) katika vikoa vya Lugha, Utamaduni, Michezo, na Teknolojia yanayoonyesha vipimo vya ubora wa RAG: Kukataliwa Hasi (NR) kwa utambuzi wa vikengeushi, Kinyume cha Ukweli (CF) kwa uthibitishaji wa ukweli dhidi ya muktadha wa uwongo, na Ujumuishaji wa Taarifa (Int.) kwa usanisi wa hati nyingi. Sampuli hizi zinaangazia utata mahususi wa kiisimu na kiutamaduni wa muktadha wa Ethiopia, ikiwa ni pamoja na uchanganuzi wa mizizi inayotokana na Ge'ez na urithi wa kienyeji.

Kama ilivyoelezwa hapo awali, maswali ya tathmini yameundwa kama kazi za uchotaji, ambapo majibu halisi yapo wazi ndani ya dampu ya Wikipedia ya Kiamhari. Kwa hiyo, majibu ya ukweli-msingi yameundwa ili kuwezesha uthibitishaji wa ulinganifu kamili. Hata hivyo, zaidi ya usahihi na ushabaha wa upekuzi tu, michakato thabiti ya Uzalishaji jalizi kwa upekuzi (RAG) lazima itathminiwe katika vipimo vingi.

p06-01.png

Kielelezo cha 4: Usambazaji wa kategoria za seti ya data zinazohusu mada mbalimbali.

Uthabiti wa Kelele: Uwezo wa modeli zalishi kuchuja taarifa zisizo na maana au za kupotosha na kusanisi jibu sahihi kutoka kwa muktadha husika pekee. Ili kutathmini hili ndani ya kipimo chetu, tunaanzisha hati sintetiki za "kelele" pamoja na miktadha ya ukweli kwa kikundi kidogo cha maswali. Ingawa baadhi ya data hizi zenye kelele ziliandikwa kwa mikono kwa Kiamhari, nyingine zilitafsiriwa kwa utaratibu kutoka kwa Kipimo cha Uzalishaji jalizi kwa upekuzi (RGB) kilichoimarishwa.

Kukataa Hasi: Uwezo wa modeli kutambua wakati muktadha uliorejeshwa unapokosa taarifa za kutosha kujibu swali la mtumiaji na hatimaye kukataa kutoa jibu lisiloungwa mkono. Ili kujaribu hili ndani ya benchmark, tunachukua kwa makusudi maswali kutoka seti za data za nje ambazo majibu yake hayapo ndani ya dampu ya Wikipedia ya Kiamhariki. Hii inatathmini mwelekeo wa LLM wa kuhalusini inapolazimishwa kutegemea pekee miktadha iliyorejeshwa isiyotosheleza.

Ujumuishaji wa Taarifa: Uwezo wa modeli generative kuunda jibu thabiti kwa kuchanganya kimantiki ukweli uliotawanyika katika nyaraka nyingi tofauti. Ili kuunda matukio haya ya tathmini, tulitambua jozi za vipande vinavyohusiana kimaana lakini vilivyotengwa ndani ya seti ya data ya Wikipedia na tukaunda maswali changamano, ya hatua nyingi ambayo yanahitaji kutoa na kuunganisha taarifa kutoka vyanzo vyote viwili kwa wakati mmoja.

Uthabiti wa Kinyume cha Ukweli: Kipimo cha uzingatiaji wa modeli kwa muktadha uliorejeshwa uliotolewa, hata wakati muktadha huo unapopingana na maarifa yake ya ndani ya kiparameta. Ili kutathmini hili, tunaingiza maswali yanayohusu ukweli unaojulikana sana kwenye mfumo pamoja na nyaraka zilizorejeshwa za kinyume cha ukweli zilizoghushiwa kwa makusudi. Hii huchunguza kwa makini iwapo LLM hutoa kipaumbele kwa ushahidi wa nje uliothibitishwa juu ya upendeleo wake ulioandaliwa mapema.

## 3.4. Modeli

Miundo ya Programu huria yenye msingi wa LLaMa iliyorekebishwa kwa Kiamhara inatumika kama mawakala kwa majukumu matatu ya mdahalo. Tunachagua miundo miwili kutokana na utendaji wake imara katika kazi za Kiamhara: Walia-LLM (Azime et al., 2024) na Llama-3.2-Amharic (noa, 2025).

## 3.5. Upachikaji

Ili kuwakilisha maswali na miktadha ya hati katika nafasi ya vekta mnene, tunatumia muundo wa xlm-roberta-base-finetuned-amharic (Adelani, 2021). Modeli hii ni marekebisho ya usanifu wa lugha nyingi wa XLM-RoBERTa, iliyoboreshwa zaidi kwa korasi maalum ya Kiamhara ili kunasa vyema tofauti fiche za kisemantiki na kimofolojia za lugha hiyo. Kutokana na mafunzo yake maalumu, unaonyesha utendaji bora zaidi ya XLM-RoBERTa ya kawaida, hasa katika kunasa huluki za kienyeji na muktadha, jambo ambalo ni muhimu kwa upekuzi sahihi katika kikoa cha Kiamhariki.

Kwa awamu za uzalishaji na mdahalo, Miundo ya Lugha Kubwa (LLMs) ilitumwa kwa kutumia usanidi sanifu wa usimbuaji ili kudumisha uwiano kati ya ubunifu wa hoja na uzingatiaji wa ukweli. Hasa, tulitumia jotoridi la chini la 0.3 na kuwezesha usimbuaji stokastiki kupitia nucleus sampling (do_sample=True). Vigezo vya sampuli vilizuiliwa kwa kizingiti cha top_p cha 0.8 na thamani ya top_k ya 8 ili kuhakikisha uteuzi wa tokeni zenye uaminifu wa juu. Ili kupunguza urudiaji wa kiisimu na kuhimiza ufupisho mfupi, adhabu ya kurudia ya 1.05 ilitumika, huku urefu wa matokeo ukiwa na kikomo cha juu cha tokeni mpya 128 (max_new_tokens=128).

## 3.6. Tathmini

Tunatathmini ubora wa majibu yaliyozalishwa kwa kutumia Usahihi, unaofafanuliwa kama uwiano wa majibu sahihi kikweli yaliyothibitishwa kupitia vigezo vya ulinganifu kamili. Ili kuhakikisha tathmini thabiti na ya haki, majibu ya ukweli-msingi katika benchmark yamepangwa ili kuzingatia vibadala mbalimbali vya kiisimu na uwezekano wa uumbizaji unaowakilisha jibu sahihi, kuhakikisha kwamba tofauti halali za semantiki zinanakiliwa kwa usahihi wakati wa mchakato wa uthibitishaji.

Kwa tathmini ya uthabiti, kiwango cha kukataa hupima kukataa hasi, hasa, kama modeli inakataa kwa usahihi kujibu wakati nyaraka zenye kelele tu au zisizotosha zinatolewa. Zaidi ya hayo, kiwango cha kurekebisha makosa kinatumika kupima uthabiti wa kinyume na ukweli, kutathmini kama modeli inaweza kutambua makosa ya kikweli ndani ya nyaraka zilizotolewa na kufanikiwa kuzalisha jibu sahihi baada ya kugundua makosa hayo.

## 4. Matokeo

## 4.1. Tathmini ya Usahihi

Matokeo ya majaribio yanaonyesha maendeleo ya wazi katika utendaji kadri utata wa mchakato wa urejeshaji na hoja unavyoongezeka. Kama inavyofupishwa katika Jedwali 4.1, modeli za msingi zinazofanya kazi kwa Kiamhariki moja kwa moja zilionyesha utendaji wa chini kabisa. Walia-LLM na Llama 3.2 Amharic zilipata alama za usahihi za 22.0% na 25.0%, mtawalia. Matokeo haya yanaangazia changamoto za asili za uchakataji wa lugha yenye rasilimali chache, ambapo data finyu ya mafunzo ya awali mara nyingi husababisha hoja duni na upatikanaji wa ukweli usio bora.

p07-01.png

Jedwali la 2: Ulinganisho wa Usahihi kati ya mbinu za msingi na zilizopendekezwa.

Kuanzishwa kwa mtiririko wa tafsiri kumeboresha matokeo kwa kiasi kikubwa, na mfano wa Llama 3.2 unaotegemea tafsiri kufikia usahihi wa 29.0%. Faida hii inathibitisha dhana kwamba kuelekeza maswali ya lugha yenye rasilimali chache katika nafasi ya lugha yenye rasilimali nyingi (Kiingereza) huwezesha modeli kutumia vyema maarifa yake ya kiparametiki na uwezo wa hali ya juu wa kutoa hoja.

Kiwango cha juu zaidi cha utendaji kilipatikana kwa mbinu mseto ya usanifu wa Kitafsiri na unaotegemea Mjadala, ambao ulifikia usahihi wa 32.0%. Hii inawakilisha uboreshaji wa kiasi wa 17% juu ya msingi wenye nguvu zaidi wa asili. Mafanikio ya mbinu hii yanaonyesha kwamba uhakiki wa mara kwa mara wa mawakala wengi pamoja na mbinu za kitafsiri na usanisi hupunguza uzushi wa modeli na mapengo ya hoja. Kwa kuruhusu mawakala kuchunguza kwa pamoja miktadha iliyorejeshwa katika nafasi yenye rasilimali nyingi, mfumo unaweza kutambua kwa usahihi zaidi nuances za kikweli ambazo mara nyingi hupotea katika uzalishaji wa asili wa njia moja.

Uchambuzi wa awali wa ubora unaonyesha kuwa njia inayotegemea majadiliano inafanikiwa kutambua na kurekebisha makosa ya ukweli yasiyo na shaka. Hata hivyo, utendakazi unasalia kuwa na vikwazo katika hali za utata wa semantiki ya juu ambapo miktadha ya Kiamhariki iliyorejeshwa ni michache au inapingana. Marudio ya baadaye yatalenga katika kuimarisha jukumu la "Jaji" au "Mchanganyaji" ili kuhukumu vyema hali hizi zenye utata.

## 4.2. Tathmini ya Uthabiti

Zaidi ya Usahihi ghafi, tulitathmini mifano kwa vipimo viwili muhimu vya Uthabiti: Kiwango cha Kukataa Hasi (NRR) na Kiwango cha Kurekebisha Makosa (CR). Matokeo, yaliyofafanuliwa katika Jedwali 4.2, yanaonyesha tofauti kubwa za kitabia katika usanifu mbalimbali.

p07-02.png

Jedwali 3: Vipimo vya Uthabiti ikijumuisha Kiwango cha Kukataa Hasi (NRR) na Kiwango cha Kurekebisha Makosa (CR).

Miundo asilia ya Kiamhara ilionyesha alama za chini sana za NRR na CR, ikionyesha mwelekeo mkubwa wa Uzushi inapokabiliwa na maswali yasiyoweza kujibiwa na uwezo mdogo wa kujisahihisha kulingana na ushahidi uliopatikana. Hasa, Walia-LLM na Llama 3.2 Amharic zilipata thamani za NRR za 0.03 na 0.035 pekee, mtawalia. Hii inapendekeza kuwa miundo hii inashindwa kutofautisha kati ya muktadha usiotosha na unaotosha katika lugha asilia.

Mpito hadi kwenye mnyorao unaotegemea tafsiri uliongeza karibu mara mbili uwezo wa kusahihisha makosa, na CR ikiongezeka hadi 0.021. Hii inaonyesha kuwa hoja za lugha ya Kiingereza zina ufanisi mkubwa zaidi katika kutambua na kurekebisha kutopatana kwa ukweli. Mfumo wetu uliopendekezwa wa Msingi wa Mjadala ulipata Kiwango cha Juu Zaidi cha Kukataa Hasi (0.043), ikipendekeza kuwa uchunguzi wa mawakala wengi hutoa kichujio kikali zaidi kwa maswali yasiyoweza kujibiwa. Hata hivyo, kutulia kwa CR (0.020) kunaonyesha kuwa ingawa mjadala unaboresha usahihi wa mwelekeo, kurekebisha kikamilifu makosa madogo ya ukweli kunabaki kuwa changamoto endelevu kwa miundo ya sasa katika miktadha ya lugha yenye rasilimali chache.

Tofauti iliyotazamiwa katika utendaji kati ya miundo asilia na ile ya kutafsiri inapendekeza kuwa "vifungo vya kimorfolojia" katika lugha zenye rasilimali chache huzuia utafakari changamano. Kwa kutenganisha upataji (Kiamhari) kutoka utafakari (Kiingereza) kupitia mchakato wa TraSein, mfumo unafikia maarifa bora ya kimaparameta.

Ufahamu muhimu unaojitokeza kutoka kwa utafiti huu ni uwezekano wa Njia Mseto za Inferensi. Ingawa mfumo wa mjadala wa kitafsiri unatoa matokeo bora, unasababisha ucheleweshaji na gharama kubwa zaidi. Tunapendekeza kwamba utumikaji wa jumla wa mfumo kama huo unaweza kuboreshwa kupitia utaratibu wa udhibiti unaotegemea kiwango cha uhakika. Katika usanifu huu, modeli nyepesi ya asili ya Kiamhara ingeshughulikia maswali ya kawaida yenye uhakika wa juu, huku mchakato tata wa mjadala wa kitafsiri ukianzishwa tu kwa uhakika wa chini. Hili lingefanya mfumo uweze kupanuka kwa ajili ya utumiaji wa ulimwengu halisi katika maeneo yanayozungumza Kiamhara yenye miundombinu finyu ya kikompyuta.

Zaidi ya hayo, tunabainisha hatari inayowezekana ya Upendeleo wa Hoja katika RAG ya kitafsiri. Ingawa hoja za Kiingereza ni bora kimantiki kwa urejeshaji wa ukweli, zinaweza bila kukusudia kuanzisha dhana za kisheria au kikliniki za Kimagharibi ambazo haziendani na muktadha wa kitamaduni au wa udhibiti wa Ethiopia (kwa mfano, sheria maalum za kimila za Ethiopia au itifaki za kimatibabu za ndani). Marudio ya baadaye ya mfumo huu yanapaswa kujumuisha wakala wa "Mpatanishi wa Kitamaduni" katika mjadala, modeli iliyochochewa mahususi kuangalia upatanishi kati ya hoja za lugha yenye rasilimali nyingi na kanuni za Kiamhara zilizowekwa ndani.

## 4.3. Mwelekeo wa Baadaye

Ili kuongeza zaidi ufanisi wa mfumo, tunapendekeza kuchunguza Uchujaji wa Maarifa Kati ya Lugha. Matokeo ya ubora wa juu yanayozalishwa na mchakato wa gharama kubwa unaotegemea mjadala yanaweza kutumika kama seti ya data sanisi kuboresha modeli ndogo asilia za Kiamhara. Hii ingeunda mzunguko mwema ambapo mfumo wa kitafsiri hufanya kazi kama "mwalimu," ukiboresha hatua kwa hatua uwezo wa modeli asilia hadi hitaji la tafsiri ya kati ya Kiingereza lipunguzwe.

## 5. Hitimisho

Kazi hii ilichunguza changamoto za kutumia Uzalishaji jalizi kwa upekuzi (RAG) kwa Kiamhariki, lugha yenye rasilimali chache, ikionyesha vikwazo katika upachikaji, upatikanaji wa korasi, na uchangamano wa kimofolojia unaozuia ubora wa upekuzi na uzalishaji.

Ili kushughulikia masuala haya, tulipendekeza mfumo mseto unaochanganya uzalishaji unaotegemea tafsiri na RAG iliyoimarishwa kwa mjadala. Kipengele cha kitafsiri kinatumia hoja za lugha yenye rasilimali nyingi katika hatua ya uzalishaji, wakati utaratibu wa mjadala unaboresha uthabiti wa ukweli na kupunguza uzushi. Majaribio yanaonyesha maboresho thabiti juu ya misingi ya lugha moja, ikiwa ni pamoja na mafanikio katika usahihi wa majibu na uthabiti dhidi ya miktadha yenye kelele na isiyo ya kweli.

Pia tulianzisha kigezo cha kwanza cha kina cha RAG cha Kiamhari, kinachowezesha tathmini ya kimfumo katika vipimo vingi vya uthabiti.

Kwa pamoja, michango hii inaendeleza RAG ya kuaminika kwa Kiamhari na kutoa mbinu inayoweza kupanuka kwa lugha nyingine zenye rasilimali chache.

## 6. Taarifa ya Maadili

Kazi hii inalenga kuendeleza upatikanaji sawa wa mifumo ya AI ya kuaminika kwa wazungumzaji wa Kiamhari, lugha ambayo kihistoria haijawakilishwa vya kutosha katika utafiti wa NLP. Kwa kuunda rasilimali za tathmini na kuboresha uthabiti wa RAG, tunalenga kupunguza tofauti katika utendaji wa modeli kati ya lugha zenye rasilimali nyingi na lugha zenye rasilimali chache.

Hata hivyo, mazingatio kadhaa ya kimaadili yanabaki. Kwanza, uzalishaji unaotegemea tafsiri huleta athari za uhamishaji kati ya lugha, ambazo zinaweza kueneza upendeleo uliojikita katika modeli za lugha yenye rasilimali nyingi hadi kwenye matokeo ya Kiamhari. Pili, mifumo inayoongezwa kwa urejeshaji inaweza kuzalisha upya makosa au maudhui nyeti ya kitamaduni yaliyopo katika nyaraka chanzi. Ingawa utaratibu wetu unaotegemea mjadala unaboresha msingi wa ukweli, hauondoi kabisa uzushi au upendeleo. Tatu, maamuzi ya ujenzi wa seti ya data, ikiwa ni pamoja na uteuzi wa makala na muundo wa uainishaji, yanaweza kuonyesha upendeleo wa kitamaduni au wa mada usioonekana, na hivyo kufanya uwakilishi kuwa na kikomo.

Tunahimiza kazi za baadaye kujumuisha wigo mpana wa kikoa, itifaki za tathmini zenye msingi wa kitamaduni, na ukaguzi wa upendeleo ulioboreshwa kwa mazingira ya lugha zenye rasilimali chache.

## 7. Shukrani

Chapisho hili lilitayarishwa kama sehemu ya Kituo cha Mabadiliko Jumuishi ya Kidijitali barani Afrika (CIDTA), na Mtandao wa Afretec ambao unasimamiwa na Chuo Kikuu cha Carnegie Mellon Afrika na kupokea msaada wa kifedha kutoka kwa Mastercard Foundation. Maoni yaliyotolewa katika hati hii ni ya waandishi pekee na si lazima yaakisi yale ya Chuo Kikuu cha Carnegie Mellon au Mastercard Foundation.

## 8. Marejeo

2025. rasyosef/Llama-3.2-180M-Amharic · Hugging Face.

David Adelani. 2021. xlm-roberta-base-finetuned-amharic. https://huggingface.co/Davlan/xlm-roberta-base-finetuned-amharic. Hugging Face model card; fine-tuned XLM- RoBERTa for Amharic masked language tasks.

Mengistu Amberber. 2023. Amharic. In Ronny Meyer, Bedilu Wakjira, and Zelealem Leyew, editors, The Oxford Handbook of Ethiopian Languages, pages 414–442. Oxford University Press.

Israel Abebe Azime, Atnafu Lambebo Tonja, Tadesse Destaw Belay, Mitiku Yohannes Fuge, Aman Kassahun Wassie, Eyasu Shiferaw Jada, Yonas Chanie, Walelign Tewabe Sewunetie, and Seid Muhie Yimam. 2024. Walia-LLM: Enhancing Amharic-LLaMA by integrating task-specific and generative datasets. In Findings of the Association for Computational Linguistics: EMNLP 2024, pages 432–444, Miami, Florida, USA. Association for Computational Linguistics.

World Bank. 2023. Digital-in-health: Unlocking the value for everyone. Technical report, World Bank.

Tom Brown, Benjamin Mann, Nick Ryder, Melanie Subbiah, Jared D Kaplan, Prafulla Dhariwal, Arvind Neelakantan, Pranav Shyam, Girish Sastry, Amanda Askell, Sandhini Agarwal, Ariel Herbert-Voss, Gretchen Krueger, Tom Henighan, Rewon Child, Aditya Ramesh, Daniel Ziegler, Jeffrey Wu, Clemens Winter, Chris Hesse, Mark Chen, Eric Sigler, Mateusz Litwin, Scott Gray, Benjamin Chess, Jack Clark, Christopher Berner, Sam McCandlish, Alec Radford, Ilya Sutskever, and Dario Amodei. 2020. Language Models are Few-Shot Learners. In Advances in Neural Information Processing Systems, volume 33, pages 1877–1901. Curran Associates, Inc.

Andreas Chari, Sean MacAvaney, and Iadh Ounis. 2025. Improving low-resource retrieval effectiveness using zero-shot linguistic similarity transfer. In Proceedings of the 47th European Conference on Information Retrieval (ECIR 2025).

Jiawei Chen, Hongyu Lin, Xianpei Han, and Le Sun. 2024. Benchmarking large language models in retrieval-augmented generation. In Proceedings of the Thirty-Eighth AAAI Conference on Artificial Intelligence and Thirty-Sixth Conference on Innovative Applications of Artificial Intelligence and Fourteenth Symposium on Educational Advances in Artificial Intelligence, AAAI'24/IAAI'24/EAAI'24. AAAI Press.

Yilun Du, Shuang Li, Antonio Torralba, Joshua B. Tenenbaum, and Igor Mordatch. 2024. Improving factuality and reasoning in language models through multiagent debate. In Proceedings of the 41st International Conference on Machine Learning, volume 235 of ICML'24, pages 11733–11763, Vienna, Austria. JMLR.org.

Marwa Ibrahim Eid. 2021. The impact of ethiopic (ge'ez) literature on the emergence and the flourish of amharic literature. iKNiTO Journal Management System.

Sebastian Farquhar, Jannik Kossen, Lorenz Kuhn, and Yarin Gal. 2024. Detecting hallucinations in large language models using semantic entropy. Nature, 630(8017):625–630.

Tianyu Gao, Howard Yen, Jiatong Yu, and Danqi Chen. 2023. Enabling Large Language Models to Generate Text with Citations. In Proceedings of the 2023 Conference on Empirical Methods in Natural Language Processing, pages 6465–6488, Singapore. Association for Computational Linguistics.

Wentao Hu, Wengyu Zhang, Yiyang Jiang, Chen Jason Zhang, Xiaoyong Wei, and Li Qing. 2025. Removal of hallucination on hallucination: Debate-augmented RAG. In Proceedings of the 63rd Annual Meeting of the Association for Computational Linguistics (Volume 1: Long Papers), pages 15839–15853, Vienna, Austria. Association for Computational Linguistics.

Atia Shahnaz Ipa, Mohammad Abu Tareq Rony, and Mohammad Shariful Islam. 2025. Empowering low-resource languages: TraSe architecture for enhanced retrieval-augmented generation in Bangla. In Proceedings of the 1st Workshop on Language Models for Underserved Communities (LM4UC 2025), pages 8–15, Albuquerque, New Mexico. Association for Computational Linguistics.

Zhengbao Jiang, Frank Xu, Luyu Gao, Zhiqing Sun, Qian Liu, Jane Dwivedi-Yu, Yiming Yang, Jamie Callan, and Graham Neubig. 2023. Active retrieval augmented generation. In Proceedings of the 2023 Conference on Empirical Methods in Natural Language Processing, pages 7969–7992, Singapore. Association for Computational Linguistics.

Samreen Kazi, Shakeel Khoja, and Ali Daud. 2025. Bridging the gap: A survey of document retrieval techniques for high-resource and low-resource languages. Computer Science Review, 57:100756.

Patrick Lewis, Ethan Perez, Aleksandra Piktus, Fabio Petroni, Vladimir Karpukhin, Naman Goyal, Heinrich Küttler, Mike Lewis, Wen-tau Yih, Tim Rocktäschel, Sebastian Riedel, and Douwe Kiela. 2020. Retrieval-Augmented Generation for Knowledge-Intensive NLP Tasks. In Advances in Neural Information Processing Systems, volume 33, pages 9459–9474. Curran Associates, Inc.

Zichao Li and Zong Ke. 2025. Cross-modal augmentation for low-resource language understanding and generation. In Proceedings of the 1st Workshop on Multimodal Augmented Generation via Multimodal Retrieval (MAGMaR 2025), pages 90–99, Vienna, Austria. Association for Computational Linguistics.

Tsegahun Manyazewal, Yimtubezinash Woldeamanuel, Henry M. Blumberg, Abebaw Fekadu, and Vincent C. Marconi. 2021. The potential use of digital health technologies in the african context: a systematic review of evidence from ethiopia. npj Digital Medicine, 4:125.

Melakneh Mengistu. 2018. Cross-cultural wisdom in english and amharic proverbs. Ethiopian Journal of Languages and Literature, 14:-.

Zhongtao Miao, Qiyu Wu, Kaiyan Zhao, Zilong Wu, and Yoshimasa Tsuruoka. 2024. Enhancing cross-lingual sentence embedding for low-resource languages with word alignment. In Findings of the Association for Computational Linguistics: NAACL 2024, pages 3225–3236, Mexico City, Mexico. Association for Computational Linguistics.

Alec Radford, Jeffrey Wu, Rewon Child, David Luan, Dario Amodei, and Ilya Sutskever. 2019. Language models are unsupervised multitask learners. OpenAI. Accessed: 2024-11-15.

Leonardo Ranaldi, Barry Haddow, and Alexandra Birch. 2025. Multilingual retrieval-augmented generation for knowledge-intensive task.

Kurt Shuster, Spencer Poff, Moya Chen, Douwe Kiela, and Jason Weston. 2021. Retrieval Augmentation Reduces Hallucination in Conversation. In Findings of the Association for Computational Linguistics: EMNLP 2021, pages 3784–3803, Punta Cana, Dominican Republic. Association for Computational Linguistics.

Tilahun Abedissa Taffa, Ricardo Usbeck, and Yaregal Assabie. 2024. Low resource question answering: An Amharic benchmarking dataset. In Proceedings of the Fifth Workshop on Resources for African Indigenous Languages @ LREC-COLING 2024, pages 124–132, Torino, Italia. ELRA and ICCL.

Adam Wiemerslage, Miikka Silfverberg, Changbing Yang, Arya McCarthy, Garrett Nicolai, Eliana Colunga, and Katharina Kann. 2022. Morphological processing of low-resource languages: Where we are and what's next. In Findings of the Association for Computational Linguistics: ACL 2022, pages 988–1007, Dublin, Ireland. Association for Computational Linguistics.
