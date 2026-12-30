> Machine translation (sw) of "AfrIFact: Cultural Information Retrieval, Evidence Extraction And Fact Checking for African Languages" by Israel Abebe Azime, Jesujoba Oluwadara Alabi, Crystina Zhang, Iffat Maab, Atnafu Lambebo Tonja, Tadesse Destaw Belay, Folasade Peace Alabi, Salomey Osei, Saminu Mohammad Aliyu, Nkechinyere Faith Aguobi, Bontu Fufa Balcha, Blessing Kudzaishe Sibanda, Davis David, Mouhamadane Mboup, Daud Abolade, Neo Putini, Philipp Slusallek, David Ifeoluwa Adelani, Dietrich Klakow, https://aclanthology.org/2026.emnlp-main.133/, licensed Creative Commons Attribution 4.0 International (https://creativecommons.org/licenses/by/4.0/). Translation by Ernst van Gassen (Arktos AI Lab), made with open models (fix-deepseek-v4-pro, glossary, madlad-7b, opus-mt, qwen3.6-27b, rescue-deepseek-v4-pro); checked against the original by automated review, and sentences with errors were replaced by another open-model translation; not reviewed by a human; changes were made.

## AfrIFact: Urejeshaji wa Taarifa za Kitamaduni, Utoaji wa Ushahidi na Ukaguzi wa Ukweli kwa lugha za Afrika

Israel Abebe Azime, Jesujoba Oluwadara Alabi, Crystina Zhang, Iffat Maab, Atnafu Lambebo Tonja, Tadesse Destaw Belay, Folasade Peace Alabi, Salomey Osei, Saminu Mohammad Aliyu, Nkechinyere Faith Aguobi, Bontu Fufa Balcha, Blessing Kudzaishe Sibanda, Davis David, Mouhamadane Mboup, Daud Abolade, Neo Putini, Philipp Slusallek, David Ifeoluwa Adelani, Dietrich Klakow

**Taasisi**  
Israel Abebe Azime1,†, Jesujoba O. Alabi1,†, Crystina Zhang2, Iffat Maab3,  
Atnafu Lambebo Tonja4,†, Tadesse Destaw Belay5,†, Folasade Alabi6,†, Salomey osei7,†,  
Saminu Muhammad Aliyu8, Nkechinyere Faith Aguobi9,†, Bontu Fufa Balcha11,†,  
Blessing Sibanda†, Davis David10, Mouhamadane Mboup12,†, Daud Abolade†,  
Neo Putini†, Philipp Slusallek1, David Ifeoluwa Adelani13, Dietrich Klakow1  
†Masakhane NLP,1 Saarland University, Saarland Informatic Campus, Germany2 University of Waterloo, Canada  
3National Institute of Informatics, Japan4 University College London, UK5 Instituto Politécnico Nacional, Maxico,  
6University of Ilorin, Nigeria7 Universidad de Deusto, Spain,8 Bayero University, Nigeria9 University of Lagos, Nigeria  
10Black Swan,11 Addis Ababa University, Ethiopia12 Universite Alioune Diop, Senegal  
13McGill University, Mila-Quebec AI Institute & Canada CIFAR AI Chair  
Corresponding author: []

## Muhtasari

Kutathmini ukweli wa dai linalotolewa mtandaoni ni kazi changamano na muhimu yenye athari za ulimwengu halisi. Madai haya yanapoelekezwa kwa jamii zenye ufikiaji mdogo wa taarifa na maudhui yanahusu masuala kama vile huduma za afya na utamaduni, madhara yake huongezeka, hasa katika lugha yenye rasilimali chache. Katika kazi hii, tunatanguliza AfrIFact, seti ya data inayoshughulikia hatua muhimu za ukaguzi wa ukweli wa kiotomatiki (yaani, urejeshaji wa taarifa, utoaji wa ushahidi, na ukaguzi wa ukweli), katika lugha za Afrika kumi na Kiingereza. Matokeo ya tathmini yetu yanaonyesha kwamba hata modeli bora za upachikaji hazina uwezo wa utafutaji kati ya lugha, na kwamba nyaraka za utamaduni na habari ni rahisi kupata kuliko nyaraka za eneo la afya, zote katika korasi kubwa na katika waraka mmoja. Tunaonyesha kuwa LLM zinakosa uwezo thabiti wa uthibitishaji wa ukweli wa lugha nyingi katika lugha za Afrika, wakati udokezaji kwa mifano unaboresha utendaji kwa hadi 43% katika AfriqueQwen-14B, na uboreshaji mahususi wa kazi unaboresha zaidi usahihi wa ukaguzi wa ukweli kwa hadi 26%. Matokeo haya, pamoja na utoaji wetu wa seti ya data ya AfrIFact, yanahimiza kazi ya urejeshaji wa taarifa, urejeshaji wa ushahidi, na ukaguzi wa ukweli katika mazingira yenye rasilimali chache.

## 1 Utangulizi

Ufukara wa taarifa, unaofafanuliwa kama ukosefu wa upatikanaji sawa wa taarifa, unaleta changamoto kubwa ya kimataifa inayoathiri kwa kiasi kikubwa jamii zilizotengwa na maeneo ambako lugha yenye rasilimali chache huzungumzwa (Gebremichael na Jackson, 2006). Pamoja na ujio wa modeli kubwa za lugha (LLM) zenye uwezo wa kuzalisha, kuandika upya, na kufupisha habari, kuhakikisha uhalali na usahihi wa matokeo yake kunabaki kuwa wasiwasi muhimu. Suala hili ni kubwa hasa katika mazingira yenye utofauti wa lugha, kwani mifumo mingi ya sasa imeundwa kimsingi kwa ajili ya watu wanaozungumza Kiingereza (Liu et al., 2025). Kwa hiyo, kushughulikia ipasavyo upatikanaji wa habari za kuaminika na za kweli kunahitaji sio tu kuboresha upatikanaji bali pia kuendeleza teknolojia sahihi na zenye usawa za lugha, ikiwa ni pamoja na kutoa habari muhimu kutoka vyanzo vya mtandaoni, kutambua ushahidi halali kutoka nyaraka zilizotolewa, na kuthibitisha madai kwa ushahidi unaothibitisha (Bender et al., 2021).

p01-01.png

Kielelezo 1: Hatua tatu za kuthibitisha madai ya kiukweli zinafunikwa na seti yetu ya data. (A) urejeshaji wa habari ili kupata nyaraka zinazohusiana na dai, (B) uchimbaji wa ushahidi wa kiwango cha sentensi unaounga mkono au kukanusha dai, na (C) ukaguzi wa ukweli kwa kutumia dai, nyaraka iliyorejeshwa, na ushahidi uliochimbwa na LLM.

Ukaguzi wa ukweli na urejeshaji wa ushahidi (Thorne et al., 2018; Schlichtkrull et al., 2023) unalenga kuthibitisha ukweli wa madai kwa kutumia vyanzo vya kuaminika. Kwa vitendo, madai yanayotolewa na watu binafsi au mashirika hayawezi kuainishwa kama ya kweli au ya uongo bila ushahidi unaounga mkono. Kwa hiyo, ukaguzi wa ukweli wa maisha halisi kwa kawaida unahusisha hatua tatu: kutambua nyaraka husika au rasilimali za wavuti zinazohusiana na dai, kuchimba sehemu maalum zinazounga mkono au kukanusha dai, na kuainisha dai kama linaloungwa mkono au kukanushwa na ushahidi.

p02-01.png

Jedwali 1: Ulinganisho wa seti za data za ukaguzi wa ukweli za lugha nyingi. Tunaripoti idadi ya lugha zinazoungwa mkono, idadi ya lugha za Afrika, ufunikaji wa kikoa, na aina za kazi. AfrIFact inalenga lugha za Afrika na inaanzisha urejeshaji wa habari wa lugha nyingi, uchimbaji wa ushahidi na uthibitishaji wa madai katika vikoa vilivyojikita katika utamaduni.

Katika mazingira ya ulimwengu halisi, madai yanayosambazwa kupitia mitandao ya kijamii yanaweza kuathiri kwa kiasi kikubwa maamuzi ya afya ya umma, tabia za kijamii, na mitazamo ya kitamaduni. Kwa sababu hiyo, uwezo wa kutathmini na kuthibitisha ukweli wa madai hayo kwa uhakika unazidi kuwa muhimu. Zaidi ya hayo, mifumo ya sasa hutathminiwa mara chache katika miktadha mbalimbali ya kitamaduni na lugha, kama ile ya Afrika, jambo ambalo linaweza kudhoofisha upatikanaji wa taarifa za kuaminika kwa kuruhusu taarifa zisizoaminika kuenea.

Katika kazi hii, tukichochewa na mchakato wa kukagua ukweli ulioonyeshwa kwenye Kielelezo 1, tunatanguliza AfrIFact, kigezo cha lugha nyingi chenye zaidi ya madai 18,000 katika lugha 10 za Afrika na Kiingereza ili kutathmini uwezo wa modeli za upachikaji na LLMs kujibu maswali yafuatayo ya utafiti: Kwanza, kuchunguza uwezo wa kutoa nyaraka husika kutoka kwenye rasilimali za kiwango kikubwa, tunauliza (RQ1) Je, ufanisi wa modeli za upachikaji katika kufanya urejeshaji taarifa kwa lugha za Afrika zenye rasilimali chache ni upi? Pili, kutambua na kuchagua sentensi au vifungu mahususi vinavyounga mkono au kupinga dai, tukitathmini ubora na uaminifu wa uchimbaji wao wa ushahidi, tunachunguza (RQ2) Je, modeli za upachikaji zinaweza kutambua na kutoa ushahidi husika kutoka kwenye waraka mmoja kwa usahihi gani kwa ajili ya uthibitishaji wa dai? Mwishowe, tunauliza (RQ3) Je, LLMs za sasa zinaweza kuthibitisha ukweli wa madai kwa usahihi kwa kiwango gani? kwa kuuliza LLMs kuainisha madai kama SUPPORTED, REFUTED, au, wakati ushahidi uliopo hautoshi kufikia hitimisho la kuaminika, NOT_ENOUGH_INFORMATION. Ili kujibu swali hili, kazi hii inatoa michango ifuatayo:

Tunawasilisha AfrIFact, kigezo cha utafutaji taarifa ya lugha nyingi, utafutaji wa ushahidi na uhakiki wa ukweli kinachoshughulikia huduma za afya, maudhui yenye msingi wa kitamaduni, kwa lengo la kuunda tathmini ya kiwango kikubwa.

Tunachunguza utendaji wa utafutaji taarifa wa lugha moja na wa lugha nyingi kwa kutumia modeli za upachikaji za lugha nyingi.

Tunatathmini uwezo wa uchimbaji wa ushahidi wa kiwango cha hati wa modeli za upachikaji katika mipangilio ya hati moja ya lugha moja, yenye msingi wa kitamaduni.

Tunatathmini uwezo wa uhakiki wa ukweli wa LLM katika lugha 10 za Afrika kupitia uainishaji wa madai, katika hali zote mbili za kuwepo na kutokuwepo kwa sehemu za ushahidi zilizo na lebo, na kuchunguza mbinu za kuboresha, kama vile udokezaji kwa mifano na uboreshaji.

## 2 Kazi Zinazohusiana

Uhakiki wa Ukweli kwa Kiotomatiki (AFC) umekuwa eneo muhimu la utafiti kwa lengo la kupambana na upotoshaji kwa kuthibitisha madai ya kiukweli kwa kutumia mbinu za kikompyuta (Vlachos and Riedel, 2014; Thorne et al., 2018; Schlichtkrull et al., 2023). Utafiti uliopo kwa kawaida huuchukulia AFC kama mfumo wa hatua nyingi unaojumuisha utambuzi wa madai, utafutaji wa ushahidi, na uthibitishaji wa madai (Guo et al., 2022). Kazi za awali zimechunguza kutambua madai yanayostahili kukaguliwa katika mijadala kadhaa (Hassan et al., 2015), pamoja na kurejesha ushahidi kutoka vyanzo vikubwa vya maarifa kama vile Wikipedia (Thorne et al., 2018; Augenstein et al., 2019) na kutumia hoja juu yake ili kuthibitisha madai (Nakashole and Mitchell, 2014; Thorne et al., 2018; Potthast et al., 2018).

Jedwali la 1 linafupisha vigezo vya uhakiki wa ukweli vinavyotumika sana, ufunikaji wake wa lugha, vikoa vyake na kazi ambazo vinaweza kutumika. Hata hivyo, seti nyingi za data na mbinu zilizopo hulenga hasa Kiingereza, na kazi chache zimechunguza AFC kwa lugha za Afrika. MultiClaim (Panchendrarajan et al., 2025) ni ya lugha nyingi kwa kiwango fulani, lakini inajumuisha ufunikaji mdogo wa lugha za Afrika kwa lugha moja, yaani, hasa Kisudani. Kinyume chake, AfrIFact inalenga wazi lugha za Afrika na inasaidia vikoa vilivyokita mizizi katika utamaduni, kuwezesha uthibitishaji wa ukweli wa lugha nyingi kwa uchimbaji na urejeshaji wa ushahidi.

Urejeshaji Taarifa (IR) Urejeshaji wa ushahidi wa kawaida (ER) katika AFC unahusu kurejesha ushahidi unaopinga moja kwa moja dai fulani (Zheng et al., 2024a). Kinyume chake, IR ni kazi pana inayolenga kurejesha nyaraka muhimu kwa matumizi ya programu za hatua inayofuata, sio tu kwa uthibitishaji wa madai. Kwa lugha za Afrika, juhudi kadhaa za utafiti zimelenga urejeshaji taarifa, ikiwa ni pamoja na utengenezaji wa seti za data za IR kama vile CLIRMatrix (Sun and Duh, 2020), AfriCLIRMatrix (Ogundepo et al., 2022), MIRACL (Zhang et al., 2023), CIRAL (Adeyemi et al., 2024); hata hivyo, seti hizi za data mara nyingi zina kikomo katika kiwango au ufunikaji wa kikoa, na hazijaundwa kwa madhumuni ya kukagua ukweli. Katika kazi hii, tunabadilisha matumizi ya AfrIFact kwa IR, kuwezesha upimaji wa modeli za upachikaji katika IR ya lugha moja na ya lugha nyingi.

## 3 Seti ya Data ya AfrIFact

AfrIFact inashughulikia nyanja mbili, afya na habari za utamaduni, ikishughulikia lugha kumi za Afrika. Nyanja hizi zilichaguliwa kwa sababu ya athari zake kubwa za kijamii, uwezekano wao wa kuathiriwa na taarifa potofu, na upatikanaji wa data ya awali kwa ajili ya utayarishaji wa seti ya data.

Ufunikaji wa Lugha: Lugha zilizojumuishwa ni Amharic, Hausa, Igbo, Oromo, Shona, Swahili, Twi, Wolof, Yorùbá, na isiZulu. Uchaguzi wa lugha hizi uliathiriwa na idadi ya wazungumzaji, upatikanaji wa rasilimali za mtandao, utofauti wa kitipolojia, utofauti wa kijiografia (Afrika Magharibi, Mashariki na Kusini), ufunikaji katika seti za data za awali, na upatikanaji wa wafafanuzi. Kwa kila lugha iliyochaguliwa, wafafanuzi wazungumzaji asilia waliajiriwa kupitia jumuiya ya AI ya Afrika. Waratibu wa lugha, ambao pia ni wazungumzaji asilia, waliajiriwa kusimamia wafafanuzi. Wanaisimu walipewa kipaumbele na, walipokosekana, wafafanuzi wenye uzoefu wa awali katika miradi kama hiyo walipewa kipaumbele. Maelezo zaidi kuhusu lugha na wafafanuzi yametolewa katika Kiambatisho A.

p03-01.png

Kielelezo 2: Mchoro wa mchakato wa ujenzi wa data kwa AfrIFact-Health kwenye mkabala wa data ya pamoja ya afya kwa kukosekana kwa nyaraka za asili za afya zilizopangwa na mkabala wa data wa AfrIFact-Culture-News uliojikita katika utamaduni, unaotoka vyanzo vya asili

Kielelezo 2 kinaonyesha mfumo wa usimamizi wa data kwa vikoa vyote viwili katika AfrIFact. Katika sehemu zinazofuata, tunaelezea hatua hizo kwa kina.

## 3.1 AfrIFact-Health

Ili kuunda AfrIFact-Health, inayozingatia usahihi wa taarifa za huduma za afya, hasa magonjwa ya kawaida, milipuko ya mara kwa mara, na masuala ya afya ya umma, tunajenga juu ya mgawanyo wa afya wa AfriDocMT (Alabi et al., 2025). Seti hii ya data ni korasi ya tafsiri ya mashine (MT) iliyotafsiriwa na binadamu katika kiwango cha hati iliyo na makala 334 kutoka tovuti ya Shirika la Afya Duniani (WHO). Makala hizo zinatafsiriwa kutoka Kiingereza hadi lugha tano za Afrika, ambazo zote zimejumuishwa katika mradi huu. Katika AfrIFact-Health, uzalishaji wa madai, uchimbaji wa ushahidi, na uwekaji lebo ya usahihi hufanywa kwa Kiingereza. Ufafanuzi huu kisha unahamishiwa kwa data ya lugha ya Afrika inayolingana kupitia mchakato wa tafsiri na upatanishi.

Uchujaji kwa Mikono: Tulichuja kwa mikono nyaraka 93 kutoka AfriDocMT kwa matumizi katika kazi hii. Mchakato wa uteuzi uliongozwa na vigezo vitatu: umuhimu wa kitamaduni na uhalali wa muda. Ili kusaidia uhalali wa muda, tulitenga nyenzo zinazotegemea muda, kama vile ripoti za muda mfupi, na kuhifadhi tu nyaraka ambazo maudhui yake yanatarajiwa kubaki muhimu kwa vipindi virefu. Nyaraka hizi 93, zenye jumla ya sentensi 2,600, zinatafsiriwa katika lugha za Afrika tano za ziada ambazo hazijashughulikiwa na AfriDocMT. Tafsiri zinafanywa na watafsiri wataalamu binadamu kwa kutumia miongozo sawa na katika seti ya data ya AfriDocMT.

p04-01.png

Jedwali la 2: Takwimu za seti ya data (mafunzo, uthibitishaji, majaribio) kwa AfrIFact-Health na AfrIFact-Culture-News katika lugha 11. Usambazaji wa data kwa kina katika Kiambatisho A.

Uzalishaji wa Madai na Utoaji wa Ushahidi: Kwa kufuata mfumo wa AVeriTeC (Schlichtkrull et al., 2023), ambao unaongoza uzalishaji wa madai kupitia kujibu maswali, na kwa kuzingatia kwamba AfrIFact-Health ni seti ya data yenye tafsiri nyingi sambamba iliyotafsiriwa kutoka Kiingereza, pamoja na utendaji imara wa LLM za hivi karibuni kwenye kazi za Kiingereza, kwanza tulizalisha maswali ili kuelekeza mchakato wa uzalishaji wa madai kwa kutumia GPT-4.1. Kwa kuzingatia maswali yaliyozalishwa, wafafanuzi, chini ya usimamizi wa waratibu wa lugha, waliunda madai matatu yanayounga mkono, matatu yanayokanusha, na matatu yasiyohusiana (habari haitoshi) kwa kila waraka. Maswali yaliwasaidia kuzingatia mada muhimu na kuhakikisha kwamba kila dai lilikuwa na umuhimu na mshikamano. Ili kuunga mkono au kukanusha madai, wafafanuzi pia walitambua sehemu za ushahidi ndani ya nyaraka chanzi, ambapo ushahidi unazuiliwa kwa kiwango cha sentensi na hujumuisha sentensi moja au zaidi kamili zinazofuatana. Kwa jumla, mchakato huu ulizalisha madai 848.

Uwekaji Lebo kwa Madai: Wafafanuzi watatu walifuata muundo wa ufafanuzi wa madaraja matatu (Thorne et al., 2018) kwa AFC ili kuweka lebo kwenye madai yaliyozalishwa, na kuthibitisha sehemu za ushahidi zinazohusika.

Tafsiri ya Madai kwa Mikono: Katika hatua hii, tuna nyaraka za Kiingereza, madai yaliyozalishwa na lebo zake, sehemu za ushahidi zinazolingana. Ili kujenga madai hayo katika lugha zote za Afrika, tulifanya tafsiri ya mikono kwa kutumia wazungumzaji asilia kwa ajili ya kila moja ya lugha kumi lengwa.

Ubora wa Tafsiri: Ili kuthibitisha ubora wa tafsiri za kibinadamu za nyaraka na madai kutoka Kiingereza hadi lugha lengwa kumi, tulitumia SSA-COMET (Li et al., 2025). Kwa kufuata kazi za awali (Azime et al., 2025; Alabi et al., 2025), tulichuja tafsiri zenye alama chini ya 0.6 na kuwashirikisha waratibu wa lugha na watafsiri ili kuzirekebisha au kuzitambulisha kama zenye ubora wa chini. Ingawa SSA-COMET mara kwa mara ilizalisha chanya hadaifu kama ilivyotambuliwa na waratibu wa lugha, tuligundua kuwa kipimo hicho kilitumika kama zana muhimu ya usaidizi wa ubora kwa kutambua na kuboresha tafsiri zisizo bora.

Ulinganishaji wa Ushahidi: Kwa kuzingatia ulinganifu wa kiwango cha sentensi uliotolewa ndani ya AfriDocMT, tulitumia sehemu za ushahidi zilizofafanuliwa na kuthibitishwa kwa Kiingereza ili kuunda ushahidi wa lugha nyingi kwa mgawanyo wa AfrIFact-Health. Mbinu hii ya kiheuristic inawezesha uhamishaji wa kuaminika wa ushahidi, kwani sehemu zote za ushahidi zinafafanuliwa katika kiwango cha sentensi. Baadaye, tulihusisha waratibu wa lugha ili kuthibitisha ushahidi uliotolewa katika kila lugha lengwa na kuhakikisha ulinganifu na ushahidi unaolingana wa Kiingereza.

## 3.2 AfrIFact-Culture-News

Kwa AfrIFact-Culture-News, ambayo inazingatia ukweli wa habari zinazohusiana na maarifa ya kitamaduni na habari, tulikusanya kwa mikono makala za Wikipedia zinazoshughulikia mada zinazozingatia Afrika zikichochewa na Thorne et al. (2018); Chang et al. (2023). Tulikusanya makala za Wikipedia katika lugha kumi lengwa zinazoshughulikia mada muhimu za kienyeji, zikiwemo viongozi wa kisiasa, chakula, maeneo, lugha, matukio ya kihistoria, michezo, dini, sarafu, na utalii. Ili kupanua zaidi maudhui muhimu ya kikanda, tuliongeza seti ya data ya kikoa cha Habari, ambayo inajumuisha makala ya habari yaliyoandikwa katika lugha za utafiti na kuripoti matukio ya kikanda. Tulipata makala hizi kutoka XL-Sum (Hasan et al., 2021), seti kubwa ya data ya ufupishaji wa habari, na kuhifadhi nyaraka baada ya kuchuja kwa urefu wa nyaraka na masuala ya usalama.

Uchujaji wa Mikono: Tulipa kipaumbele makala za Wikipedia zenye mwelekeo wa kitamaduni na kuziongezea nyaraka za habari ambapo ufunikaji wa kitamaduni ulikuwa mdogo, na kusababisha nyaraka 200 kwa kila lugha, kila moja ikiwa na zaidi ya sentensi 400 na nyaraka halisi za kitamaduni na kiisimu.

Uzalishaji wa Madai na Utoaji wa Ushahidi: Ili kukidhi utofauti wa nyaraka, wafafanuzi walipewa jukumu la kuzalisha madai mawili ya SUPPORTS, mawili ya REFUTES, na mawili ya NOT_ENOUGH_INFORMATION kwa kila waraka kulingana na ushahidi uliochaguliwa, kila moja ikisindikizwa na sentensi za ushahidi zilizofafanuliwa. Wafafanuzi pia waliwajibika kuthibitisha ubora na uhalali wa waraka; ikiwa waraka ulikuwa na taarifa zilizokosekana au haukukidhi vigezo vya umuhimu wa kikanda, walielekezwa kuuacha bila kuzalisha madai.

p05-01.png

Jedwali la 3: Alama za upatanifu kwa AfrIFact-Health ya Kiingereza na wastani kwa kila lugha kwa mgawanyo wa AfrIFact-Culture-News. Matokeo ya kina yanapatikana katika Kiambatisho A.

Uwekaji Lebo za Madai na Uthibitishaji wa Ushahidi: Kwa kufuata utaratibu uleule wa uwekaji lebo za madai uliotumika katika ukusanyaji wa data za afya, wafafanuzi walifanya kazi na madai ya lugha asilia, sehemu za ushahidi, na nyaraka chanzi ili kuweka moja ya lebo tatu: SUPPORTS, REFUTES, au NOT_ENOUGH_INFORMATION.

Alama za Upatanifu Kwa mgawanyo wote wa AfrIFact-Health na AfrIFact-Culture-News, kila dai liliwekwa lebo kwa kujitegemea kama SUPPORTS, REFUTES, au NOT_ENOUGH_INFORMATION kwa kutumia wafafanuzi watatu. Ili kutathmini uaminifu wa ufafanuzi, tulikokotoa kappa ya Cohen (Cohen, 1960), kappa ya Fleiss (Fleiss, 1971), alpha ya Krippendorff (Krippendorff, 2011) kama vipimo vya upatanifu baina ya wafafanuzi. Kama inavyoonyeshwa katika Jedwali la 3, seti ya data inafikia upatanifu mkubwa katika vipimo vyote, ikionyesha ubora wa juu wa ufafanuzi na kuunga mkono uaminifu wake kwa kutathmini usahihi wa modeli kubwa za lugha.

## 4 Mbinu

Kwa kuzingatia AfrIFact, tunashughulikia maswali yetu ya utafiti na kufafanua kwa kina mpangilio wa majaribio uliotumika katika utafiti huu.

Nyaraka za Urejeshaji Taarifa: Mpangilio wetu mkuu wa tathmini unatumia korasi ya lugha nyingi ya vikoa vingi kwa aina zote za hoja, inayoshughulikia makala za afya, habari, na Wikipedia kutoka lugha zote. Muundo huu ni kurahisisha ulinganishaji wa matokeo kati ya lugha na kati ya kazi kwenye kigezo chetu.

Kwa vile data kwenye AfrIFact-Health zinalingana katika lugha zote, tunaitathmini kwenye mipangilio ya lugha moja na ya lugha nyingi: ambapo mpangilio wa lugha moja unatathmini matokeo ya urejeshaji kwenye nyaraka husika tu kutoka lugha ya hoja, na mpangilio wa lugha nyingi unatathmini matokeo ya urejeshaji kwa kutumia nyaraka husika katika lugha zote.

Tathmini ya Urejeshaji Taarifa na Utoaji Ushahidi: Katika kazi zote mbili za utoaji, tunatambua kikundi kidogo cha vipashio vya kimaandishi ndani ya waraka au mkusanyiko wa nyaraka vinavyotoa ushahidi unaounga mkono au unaokanusha dai fulani. Katika mpangilio wetu, mfumo unarejesha sehemu zilizoorodheshwa za juu-k kama ushahidi mtarajiwa. Sehemu hizi za ushahidi zilizotolewa hutumiwa baadaye na modeli ya uthibitishaji ukweli wa kazi inayofuata ili kubaini kama dai ni SUPPORTS, REFUTES, au NOT_ENOUGH_INFORMATION.

Kwa urejeshaji taarifa kufuatia fasihi ya awali (Enevoldsen et al., 2025; Uemura et al., 2025), tunatumia nDCG@10 kama kipimo cha msingi na pia tunaripoti Recall@100 katika Kiambatisho kwa rejea. Vivyo hivyo, kwa uchimbaji wa Ushahidi, tuliripoti nDCG@3 kama kipimo cha msingi na pia tuliripoti Recall@3 katika Kiambatisho, kutokana na nafasi ndogo ya utafutaji kwa kazi hii.

Tathmini ya Kuweka Lebo kwa Madai: Kazi ya kuweka lebo kwa madai inawauliza LLMs kuweka lebo kwa kila jozi ya hati na madai yake yanayohusiana kama SUPPORTS, REFUTES, au NOT_ENOUGH_INFORMATION. Katika kazi hii, tathmini hii inapanuliwa kwa kuwasilisha ushahidi ulio na lebo au mifano michache iliyosawazishwa. Kwa tathmini zinazotegemea ushahidi, tumebadilisha ingizo ili kuongoza LLM kuzingatia maandishi ya ushahidi yaliyotolewa kutoka kwenye hati, na kwa mifano michache, tunawasilisha mifano mitatu tofauti yenye lebo tofauti. Maelezo ya tathmini na uwezo wa kuzalishwa tena yanaelezwa katika Kiambatisho G.

Modeli za Lugha: Katika kazi hii, tunatathmini seti mbalimbali za modeli za urejeshaji zinazotegemea upachikaji na za msamiati. Kwa uchimbaji wa habari na ushahidi, tunatumia modeli zinazozalisha upachikaji wa sentensi wenye maana za kisemantiki. Upachikaji huu unaweza kulinganishwa kwa kutumia vipimo vya ufanano, kama vile ufanano wa kosini, ili kuorodhesha sentensi teule kwa kuzingatia dai fulani (Reimers and Gurevych, 2019).

Kwa utafutaji unaotegemea upachikaji, tunatathmini modeli kadhaa za lugha nyingi na zilizorekebishwa kwa maagizo, ikiwa ni pamoja na modeli za Qwen3-Embedding ({0.6B, 4B, 8B}) (Zhang et al., 2025b), multilingual-e5-large (Wang et al., 2024), na AfriE5-Large-instruct (Uemura et al., 2025).

p06-01.png

Kielelezo 3: Alama za nDCG@10 kwenye kikoa cha Afya wakati wa kurejesha kutoka korasi tofauti na kutathminiwa kwenye nyaraka husika katika lugha moja au nyingi. "A. Avg" inaonyesha alama ya wastani kwenye lugha za Afrika. Alama zenye lebo "mono" zinaonyesha kuwa tunazingatia tu nyaraka husika kutoka lugha sawa na hoja wakati wa tathmini.

p06-02.png

Jedwali 4: nDCG@10 ya Alama za Urejeshaji Taarifa kwenye Korasi ya Lugha Nyingi; safu ya A-Avg. inaonyesha alama ya wastani kwenye lugha za Afrika (yaani, ukiondoa Kiingereza); safu ya ∆ inaonyesha pengo la alama kati ya A-Avg. alama za Kiingereza. alama za kijivu kwenye alama bora za A-Avg.

Kwa kazi ya uainishaji wa madai, tunatathmini LLM kadhaa kutoka familia nyingi za modeli, ikiwemo Gemma (Team, 2025a) (Gemma-3-12B & 27B-it), Qwen (Team, 2025b) (Qwen-3-14B), Cohere(Command R v01, Tiny-Aya-Global (Salamanca et al., 2026)), na AfriqueLLM (Yu et al., 2026) (AfriqueGemma-12B, AfriqueQwen-14B). Karibu modeli zote katika kazi kuu, isipokuwa Tiny-Aya-Global, zina urefu wa muktadha zaidi ya 128k ili kuondoa athari ya ukubwa wa muktadha kwenye utendaji. Modeli za ziada zimejumuishwa katika Kiambatisho zikiwa na ukubwa wa chini wa muktadha. Kwa kuongezea, tunajumuisha modeli ya chanzo-funge GPT-5.2 kwa kulinganisha. Kiambatisho kinajumuisha ufunikaji zaidi wa modeli, wakati makala kuu inazingatia kikundi kidogo.

Mipangilio ya Mifano Michache na Uboreshaji: Kwa mipangilio ya mifano sifuri, tulitathmini LLM za wazi kwa kutumia maingizo 3 tofauti, kama inavyoonyeshwa kwenye kiambatisho, na kuripoti wastani wa alama. Kwa GPT-5.2, tulitumia ingizo moja ili kupunguza gharama.

Kwa jaribio la mifano michache, tulichagua mifano 3 nasibu kutoka kwenye seti ya uthibitishaji, kila moja ikiwa na lebo ya darasa iliyosawazishwa. Tuliweka kikomo cha idadi ya mifano kuwa 3, kutokana na ukubwa wa tathmini na urefu wa muktadha.

Kwa jaribio la Uboreshaji, tuliunda toleo la mtindo wa alpaca (Taori et al., 2023) la seti yetu ya data ya mafunzo kwa kuibadilisha kuwa muundo wa maagizo ya pembejeo na matokeo, na tuna matoleo yenye ushahidi na yasiyo na ushahidi ili kuongeza ukubwa wa seti yetu ya data mara mbili. Tulifanya kazi kwenye mipangilio ya LoRA (Hu et al., 2022), QLoRA (Dettmers et al., 2023), na uboreshaji kamili kwenye AfriqueQwen-14B kwa sababu zilizojadiliwa katika sehemu ya matokeo. Maelezo ya uwezekano wa kuzalisha upya yanachunguzwa chini ya Kiambatisho G.

## 5 Matokeo na Uchambuzi

## 5.1 Uwezo wa Urejeshaji wa Taarifa

## 5.1.1 Uchambuzi kuhusu AfrIFact-Health

Kielelezo 3 kinawasilisha matokeo kwenye hoja za AfrIFact-Health, chini ya mipangilio tofauti ya ujenzi wa korasi na tathmini. Kwa vile AfrIFact-Health hutoa madai sambamba ya njia zote (yaani, hoja), ushahidi (yaani, hati), na korasi katika lugha zote, inawezesha ulinganishaji unaodhibitiwa katika lugha zote za hoja na lugha lengwa za ushahidi.

p07-01.png

Jedwali 5: Utendaji wa uchimbaji wa ushahidi wa nDCG@3 katika lugha na vikoa mbalimbali katika AfrIFact. A-Avg. Safu hii inaonyesha alama ya wastani kwenye lugha za Afrika (yaani, ukiondoa Kiingereza); safu ya ∆ inaonyesha pengo la alama kati ya A-Avg. alama za Kiingereza. kijivu inaonyesha alama bora za A-Avg.

Lugha za Hoja: Katika Kielelezo 3, miraba ya kijani inaashiria matokeo kwenye Kiingereza, ilhali miraba ya machungwa inaashiria wastani katika lugha 10 za Afrika. Ingawa vielelezo vidogo vinatofautiana katika mipangilio ya urejeshaji ambayo tutaijadili hivi karibuni, pengo kubwa kati ya Kiingereza na lugha za Afrika linazingatiwa mara kwa mara katika modeli zote za upachikaji. Hii inapendekeza nafasi kubwa ya kuboresha ufanisi wa urejeshaji kwa lugha za Afrika.

Lugha za Hati: Kielelezo kidogo (a) kinatumika kama hali ya msingi ya urejeshaji, ambapo kila hoja inarejesha kutoka kwa hati katika lugha ileile pekee, yaani, urejeshaji ya lugha moja; Katika kielelezo kidogo (b), tunapanua korasi ili kujumuisha nyaraka kutoka lugha zote, na hivyo kusababisha mazingira ya utafutaji wa lugha nyingi. Kielelezo kidogo (c) kinapanua zaidi korasi ya lugha nyingi kwa kuongeza nyaraka kutoka kikoa cha Culture-News.

Kwa kuwa nyaraka zote ni sambamba, kila hoja ina nyaraka husika zinazopatikana katika kila lugha wakati wa kutafuta kutoka kwenye korasi ya lugha nyingi. Kwa upande mmoja, hii inasaidia kutathmini uwezo wa "strong-alignment" wa modeli (Roy et al., 2020), yaani, kama inaweza kuorodhesha nyaraka husika katika lugha nyingine juu ya nyaraka zisizo husika katika lugha ya hoja. Kwa upande mwingine, hii inachanganyikana na athari ya ukubwa wa korasi, na jinsi utafutaji unavyoathiriwa na kupanua korasi kwa nyaraka zisizo husika.

Ili kutenganisha mambo haya mawili, tunaripoti vibadala viwili vya tathmini kwenye vielelezo vidogo (b) na (c), pau imara zinalingana na mazingira ya kawaida ya lugha nyingi, ambayo yanahitaji kurejesha nyaraka husika kutoka lugha zote. Pau zenye kivuli zinaonyesha alama wakati wa kutojumuisha nyaraka husika zisizo katika lugha sawa na hoja (zilizowekewa lebo kama "mono"), ambayo huweka ukubwa wa korasi karibu bila kubadilika lakini kwa ufanisi inapunguza kigezo cha tathmini kurudi kwenye tathmini ya lugha moja.

Tukilinganisha mpangilio wa "mono" katika vielelezo vidogo vitatu, tunaona kwamba kuongeza ukubwa wa korasi kwa nyaraka zisizo husika kwa hakika huleta viwango fulani vya uharibifu wa ufanisi, hasa kuhama kutoka kielelezo kidogo (a) hadi (b), ambapo korasi huongezeka mara 11. Hii inaonyesha kwamba modeli za upachikaji si thabiti hasa kwa kiasi kikubwa cha taarifa zenye kelele. Hata hivyo, kizuizi chao katika kurejesha nyaraka husika katika lugha mbalimbali ni kikali zaidi, kama inavyoonekana katika pengo kubwa kati ya pau zenye kivuli na zisizo na kivuli: katika lugha za hoja, utendaji hushuka kwa kasi kwa takriban 50–70%.

## 5.1.2 Kigezo Kikuu

Ingawa uchambuzi ulio hapo juu unaonyesha kuwa modeli za upachikaji zinaweza kuathirika katika mazingira ya utafutaji wa lugha nyingi, pia tunagundua kuwa mpangilio wao linganishi unabaki kuwa thabiti kwa upana katika ujenzi wa korasi na hali za tathmini. Kulingana na uchunguzi huu, tunachukua korasi ya kigezo iliyounganishwa inayounganisha nyaraka kutoka lugha na vikoa vyote, ambayo sio tu inaongeza ugumu wa kazi lakini pia inatoa mpangilio rahisi zaidi, wa tathmini kamili.

Jedwali la 4 linaripoti matokeo yetu makuu ya urejeshaji wa taarifa, AfrIFact-Health inatathminiwa kwenye mipangilio ya lugha nyingi, na AfrIFact-Culture-News inatathminiwa kwenye mipangilio ya lugha moja kwani hailingani katika lugha zote. Tukilinganisha alama, tuligundua kwamba modeli za upachikaji zina tabia tofauti katika vikoa mbalimbali. ambapo upachikaji unaotegemea e5 (yaani, safu 3 za juu) ni bora kwenye AfrIFact-Culture-News, na upachikaji unaotegemea Qwen3 (safu 3 za chini) ni bora kwenye AfrIFact-Health.

p08-01.png

Kielelezo 4: Wastani wa alama za usahihi kwenye lugha za Afrika za modeli tofauti za lugha kwenye kazi ya kukagua ukweli ya AfrIFact chini ya mipangilio ya zero-shot na three-shot, pamoja na bila ushahidi. Kushoto: AfrIFact-Health Kulia: AfrIFact-Culture-News

## 5.2 Uwezo wa Uchimbaji wa Ushahidi

Katika Jedwali la 5, tunawasilisha alama za uchimbaji wa ushahidi na alama za nDCG kwa kutumia vipande 3 vya juu vya ushahidi vilivyochimbwa kutoka kwa hati moja iliyowasilishwa. Tunaona pengo kubwa kati ya Kiingereza na lugha za Afrika, isipokuwa kwa kesi ya Kishona, kwa kikoa cha afya, ikiwa na takriban alama 0.76 za nDCG@3.

Pengo la urejeshaji wa ushahidi kati ya Kiingereza na Lugha za Afrika ni kubwa zaidi kwenye afya ikilinganishwa na habari za utamaduni. Pengo la uchimbaji wa ushahidi kati ya Kiingereza na lugha za Afrika linajitokeza hasa katika kikoa cha Afya ikilinganishwa na vikoa vya Utamaduni na Habari. Katika AfrIFact-Health, alama ya juu zaidi ya Kiingereza inayofanya vizuri inafikia 0.79, ilhali lugha ya Kiafrika inayofanya vizuri zaidi, Kiswahili, inapata 0.52 pekee, ikionyesha tofauti kubwa. Kinyume chake, pengo linapungua katika AfrIFact-Culture-News, ambapo Kiingereza kinapata 0.76, na Kishona kinafikia 0.80, hata kukipita Kiingereza kidogo. Hii inaweza kuhusishwa si tu na upatikanaji wa Wikipedia na vikoa vya kitamaduni kwenye wavuti, bali pia na ukosefu wa data za kitamaduni (yaani, motisha nyuma ya mikakati yetu mbalimbali ya kuunda dataseti). Kazi za uchimbaji wa ushahidi zinafikia utendaji bora katika AfrIFact-Culture-News (0.52-0.56 nDCG@3) ikilinganishwa na matokeo katika AfrIFact-Health (0.39-0.44 nDCG@3).

Kuongeza ukubwa wa modeli ya upachikaji si muhimu kama ufunikaji wa lugha. Licha ya tofauti kubwa za parameta kati ya modeli kama vile Qwen3-Embedding-0.6B na Qwen3-Embedding-8B, alama za uchimbaji wa ushahidi zinasalia kuwa sawa sana. Kinyume chake, AfriE5-Large-instruct inafanya vizuri kwenye AfrIFact-Health, wakati BM25 inafikia wastani wa juu zaidi wa lugha za Kiafrika kwenye AfrIFact-Culture-News(0.542), ikizipita modeli zote za upachikaji. Hii inaangazia ufanisi wa ulinganishaji ya msamiati kwa uchimbaji wa ushahidi uliojikita katika utamaduni. Utendaji unatofautiana tu kutoka 0.39 hadi 0.41 katika kikoa cha afya na kutoka 0.52 hadi 0.53 katika kikoa cha utamaduni. Hii inapendekeza kwamba kuongeza ukubwa wa modeli pekee kunaleta faida ndogo, na kwamba tofauti za utendaji zina uwezekano mkubwa wa kusababishwa na sifa za seti ya data kuliko uwezo wa modeli.

## 5.3 Uwezo wa Kutathmini Ukweli

Katika Mchoro 4, tunaripoti wastani wa alama za lugha za Kiafrika kwa modeli zilizoshughulikiwa. Tunawasilisha tathmini za hati+dai, au hati + dai + ushahidi. Zaidi ya hayo, tunaonyesha vibadala vya tathmini zote mbili kwa kuweka mapema mifano 3 ya few-shot iliyosawazishwa inayolingana na tathmini. Mwishowe, tunajumuisha modeli ya chanzo funge GPT-5.2 kama ulinganisho wa chanzo funge. Maelezo katika alama za lugha yanaonyeshwa katika Kiambatisho E.

Uthibitishaji wa ukweli bila mafunzo ya awali unasalia kuwa changamoto kubwa katika lugha mbalimbali. Modeli huria za ukubwa wa kati zinaonyesha uwezo wa kukagua ukweli unaokaribia nasibu. Ingawa modeli kubwa kama Gemma-3-27B-it zinapata usahihi unaokaribia 60%, modeli nyingi hufikia wastani wa usahihi wa karibu 33% kwenye lugha za Afrika katika tathmini za bila mafunzo ya awali. Modeli kubwa kama Gemma-3-27B-it na Llama-3-70B-instruct hupata alama za wastani imara miongoni mwa modeli za programu huria. Hata hivyo, maboresho kutokana na ukubwa ulioongezeka wa modeli mara nyingi ni madogo ikilinganishwa na faida kutoka kwa udokezaji kwa mifano.

p09-01.png

Jedwali 6: Majaribio ya uboreshaji wa AfrIFact-Culture-News na AfrIFact-Culture-News bila-ushahidi/na-ushahidi kwenye Msingi (AfriqueQwen-14B) ulioboreshwa kwa data mchanganyiko ya utamaduni na afya iliyochakatwa kwa na bila mipangilio. Mbinu za mafunzo zinajumuisha LoRA, QLoRA na uboreshaji kamili

Mbinu ya mifano michache inatawala athari za ushahidi. Katika vikoa vyote viwili vya afya na habari za utamaduni, mifano michache husaidia kuboresha uwezo wa modeli wa kukagua ukweli. modeli kama AfriqueQwen-14B, Command R v01, na Tiny-Aya-Global zinaonyesha matokeo yaliyoboreshwa katika mifano michache ikilinganishwa na bila mfano. Tunaona uboreshaji mkubwa kwa mifano michache, ukiwa mkubwa zaidi kwa asilimia 43 kutoka usahihi wa 34% hadi 77% kwa AfriqueQwen-14B.

Kutoa ushahidi hakuboreshi usahihi wa kukagua ukweli kwa uthabiti. Katika modeli nyingi, tofauti kati ya mipangilio yenye ushahidi na isiyo na ushahidi ni ndogo au haiendani, ikidokeza kwamba modeli mara nyingi hutegemea zaidi maarifa yao ya ndani kuliko ushahidi uliotolewa waziwazi.

Tukiangalia alama za msingi za Jedwali 6 AfriqueQwen-14B, tunaona modeli ina utendaji wa kuthibitisha ukweli unaokaribia nasibu. Utendaji huu unaokaribia nasibu, ambao unaboreshwa na mifano mitatu kama inavyoonyeshwa katika Kiambatisho E.

Seti ndogo ya data, pamoja na uboreshaji wenye ufanisi wa vigezo, inaweza kusaidia kuboresha utendaji wa modeli. Jedwali 6 linaonyesha matumizi ya seti yetu ya data ya mafunzo ya lugha nyingi kwenye modeli yenye matumaini (AfriqueQwen-14B), kutokana na utendaji wake wa mifano michache, na tulitaka kuboresha utendaji wake kwa kutumia seti yetu ndogo ya data. Mipangilio yote ya mafunzo isipokuwa uboreshaji kamili inaonekana kuongeza uainishaji wa kukagua ukweli. Hasa, uboreshaji wa QLoRA wa biti 8 unaonyesha uboreshaji mkubwa zaidi kwa kikoa cha AfrIFact-Health, ukiwa na uboreshaji wa wastani wa usahihi wa 26% katika lugha za Afrika.

Modeli zilizoboreshwa kwa low-rank hujifunza kutumia ushahidi, ikionyeshwa na modeli zote za LoRA na QLoRA zenye ushahidi zikizipita zile zisizo nao. Katika majaribio yetu ya ulinganishaji, tunaonyesha kuwa wastani wa alama za lugha za Afrika zenye ushahidi na zisizo na ushahidi ni sawa sana au kwamba ushahidi unapunguza utendaji, lakini uboreshaji wote wa LoRA na QLoRA unaonyesha kuwa modeli hujifunza kutumia sehemu ya ushahidi iliyotolewa na kuboresha alama wakati ushahidi upo. Ukwantishaji wa QLoRA wa biti 8 unaonyesha uboreshaji bora zaidi, ukiwa na ushahidi wa uboreshaji wa 12.84% katika modeli. Kutoa ushahidi kunaboresha kwa kiasi kikubwa uthibitishaji wa ukweli katika kikoa cha Afya lakini kuna athari mchanganyiko katika utamaduni–habari, huku QLoRA-8 ikizidi mikakati mingine ya urekebishaji mara kwa mara, ikifikia 58.77% katika kikoa cha utamaduni-habari na 65.57% katika kikoa cha afya katika baadhi ya lugha. Kwa kuzingatia mienendo thabiti ya utendaji katika lugha zote katika mafunzo ya modeli kwa mpangilio thabiti wa epoki 3 na vigezo vya juu vinavyofanana, hii inaonyesha ufanisi wa data yetu ya lugha nyingi.

## 6 Hitimisho na Kazi za Baadaye

Katika kazi hii, tunatanguliza AfrIFact, seti ya data ya utafutaji wa taarifa, utafutaji wa ushahidi, na ukaguzi wa ukweli, inayojumuisha zaidi ya madai 18,000 yaliyotengenezwa na binadamu, pamoja na nyaraka za chanzo zilizofafanuliwa na sehemu za ushahidi katika lugha 10 za Afrika. Matokeo yetu yanaonyesha pengo kubwa kati ya alama za utafutaji wa taarifa na uchimbaji wa ushahidi, hata wakati ushahidi husika unapatikana katika lugha nyingine (yaani, jaribio la lugha nyingi la AfrIFact-Health), na kazi iliyofanywa kuunda modeli zinazozingatia Afrika inaonyesha matokeo ya kuahidi. Zaidi ya hayo, tunaonyesha kuwa modeli huria hazina uwezo wa uthibitishaji wa ukweli wa 0-shot, ambao unaweza kuboreshwa kwa mifano ya few-shot au uboreshaji maalum.

Tunaamini kuwa kigezo hiki kinafunua mapengo na changamoto za kimfumo katika utafutaji wa taarifa mahususi kwa utamaduni, utafutaji wa ushahidi, na uthibitishaji wa ukweli, na kinawahimiza watafiti kushughulikia kila moja ya matatizo hayo matatu kwa kupanua ufunikaji wa seti ya data na kuunda mifumo imara inayolenga kuondoa upotoshaji.

## Mapungufu

Ujumuishaji wa lugha katika seti hii ya data uliongozwa na mambo kadhaa, ikiwa ni pamoja na idadi ya wazungumzaji, upatikanaji wa rasilimali za wavuti, utofauti wa kitipolojia na kijiografia, ufunikaji katika seti za data za awali, na upatikanaji wa wafafanuzi.

AfrIFact inalenga katika habari za afya na utamaduni kwa sababu ya umuhimu wao kijamii na kuwepo kwa taarifa potofu. Hata hivyo, hitaji la ukaguzi wa ukweli linaenea mbali, zaidi ya maeneo haya, kupanua AfrIFact ili kufunika vikoa vingine vya ziada kungetoa tathmini kamili zaidi ya uwezo wa ukaguzi wa ukweli wa lugha nyingi.

Ingawa makala inajadili mfumo kamili wa kuthibitisha madai kwa kutafuta nyaraka, kuchimba sehemu za ushahidi, na kuainisha ukweli, tunachukulia kila hatua kama sehemu ya kujitegemea na kuipima kwenye seti yetu ya data. Muundo huu unaturuhusu kutenga changamoto za kila kazi, ambazo mara nyingi huchunguzwa kama matatizo tofauti ya utafiti. Kazi za baadaye zinaweza kuchunguza mifumo kamili inayounganisha hatua zote na kutathmini utendaji wao wa pamoja.

Lengo la kazi hii ni kuunda seti kubwa zaidi ya majaribio ili kusaidia tathmini thabiti, ya ubora wa juu, inayozalishwa na binadamu, na ya kati ya lugha, na kushughulikia seti za data za mafunzo za ukaguzi wa ukweli wa kiotomatiki. Chaguo hili la muundo lililazimisha kuunda seti ndogo ya mafunzo na uthibitishaji. Tulifanya chaguo hili kwa makusudi kutokana na vikwazo vya rasilimali na kuacha pengo la utafiti la uboreshaji wa modeli bora za uthibitishaji wa ukweli na uchimbaji kwa kazi nyingine.

Majaribio ya uboreshaji katika kazi hii yanapuuza hatua muhimu kama vile uboreshaji wa vigezo vya juu, ujalizaji data, na uchambuzi wa kina wa modeli zilizofunzwa, kwani wigo wa makala hii umezuiwa kwa utangulizi wa uundaji wa seti ya data na uwekaji viwango.

## 7 Kuzingatia Maadili

Wafafanuzi wote, waratibu wa lugha, na wafafanuzi-wakuu walilipwa kwa haki kwa mujibu wa makubaliano (Kiambatisho B). Wafafanuzi walitia saini mikataba inayobainisha madhumuni ya ukusanyaji wa data na fidia yao. Tulihakikisha kwamba mazingira ya kazi yalikuwa ya haki na kwamba wafafanuzi wangeweza kuruka nyaraka walizoziona hazifai bila adhabu.

Data chanzi ya AfrIFact inakusanywa kutoka kwa rasilimali zinazopatikana kwa umma: AfriDocMT (nyaraka za afya), Wikipedia (maudhui ya kitamaduni), na XL-Sum (makala ya habari). Hakuna taarifa za kibinafsi au zinazoweza kumtambulisha mtu zilizokusanywa. Madai yalizalishwa na wafafanuzi kutoka kwa data ya umma.

## Shukrani

Seti hii ya data iliundwa kwa usaidizi kutoka kwa Lacuna Fund na Google.org. Maoni yaliyotolewa humu si lazima yawakilishe yale ya Lacuna Fund, Kamati yake ya Uongozi, wafadhili wake, Meridian Institute au CENIA'

Israel Abebe Azime anafadhiliwa na Wizara ya Shirikisho ya Elimu na Utafiti ya Ujerumani na majimbo ya shirikisho ya Ujerumani (http://www.nhr-verein.de/en/our-partners) kama sehemu ya mpango wa pamoja wa ufadhili wa Kompyuta ya Kitaifa ya Utendaji wa Juu (NHR).

Pia, tungependa kutoa shukrani zetu kwa wafafanuzi na watafsiri walioorodheshwa hapa chini:

Kiamhara: Hana Mekonen, Biniam Asmelash, Bereket Tilahun

Kitwi: Bernard Opoku, Richmond Opoku, Stephen Arthur

Kihausa: Ruqayya Nasir Iro, Maryam Abubakar, Muhammad Abubakar Yaro

Igbo: Kelvin Francis Obitube, Onyinyechi Favour Chibueze, Onyinyechukwu Jane Anowi

Oromo: Dibora Taye, Diribe Kenea, Tadesse Kebede

Kishona: Ester Chimhenga, Brian Mupini, Hazel Chamboko

Kiswahili: Mohamed Mwinyimkuu, Baraka Karuli, Nancy Shao

Wolof: Maimouna Diallo, Sidi Moctar Ndao, Rokhaya Diagne

Kiyorùbá: Simbiat Ajao, Babátúndé Pópóòłá, Omolade Dorcas

isiZulu: Busisiwe Pakade, Esther Ntuli, Rooweither Mabuya

## Maelezo

1 Seti ya data: https://huggingface.co/collections/masakhane/afrifact Hazina: https://github.com/IsraelAbebe/AfriFact

2 Kwa undani, tunajumuisha nyaraka kutoka AfriDocMT, habari za XL-Sum, na makala za Wikipedia zilizokusanywa kwa mikono, mahususi kwa lugha. Aidha, tunaunda mikusanyiko ya urejeshaji mahususi kwa lugha kwa kutumia nyaraka zilizotolewa kipekee kutoka kwa kila lugha inayolingana.

3 Nyaraka muhimu ambazo haziko katika lugha sawa na hoja huondolewa kutoka kwa matokeo ya urejeshaji na lebo wakati wa tathmini.

4 Wakati huo huo, Kiambatisho C kinatoa matokeo zaidi ya tathmini wakati wa kurejesha kutoka kwa korasi iliyo na nyaraka kutoka lugha moja au kikoa kimoja.

5 zinazolingana na mpangilio usio wa mono katika Picha 3-(c).

## Marejeo

David Ifeoluwa Adelani, Jessica Ojo, Israel Abebe Azime, Jian Yun Zhuang, Jesujoba Oluwadara Alabi, Xuanli He, Millicent Ochieng, Sara Hooker, Andiswa Bukula, En-Shiun Annie Lee, Chiamaka Ijeoma Chukwuneke, Happy Buzaaba, Blessing Kudzaishe Sibanda, Godson Koffi Kalipe, Jonathan Mukiibi, Salomon Kabongo Kabenamualu, Foutse Yuehgoh, Mmasibidi Setaka, Lolwethu Ndolela, and 8 others. 2025. IrokoBench: A New Benchmark for African Languages in the Age of Large Language Models. In Proceedings of the 2025 Conference of the Nations of the Americas Chapter of the Association for Computational Linguistics: Human Language Technologies (Volume 1: Long Papers), pages 2732–2757, Albuquerque, New Mexico. Association for Computational Linguistics.

Mofetoluwa Adeyemi, Akintunde Oladipo, Xinyu Zhang, David Alfonso-Hermelo, Mehdi Rezagholizadeh, Boxing Chen, and Jimmy Lin. 2024. CIRAL at FIRE 2023: Cross-Lingual Information Retrieval for African Languages. In Proceedings of the 15th Annual Meeting of the Forum for Information Retrieval Evaluation, FIRE '23, page 4–6, New York, NY, USA. Association for Computing Machinery.

Jesujoba Oluwadara Alabi, Israel Abebe Azime, Miaoran Zhang, Cristina España-Bonet, Rachel Bawden, Dawei Zhu, David Ifeoluwa Adelani, Clement Oyeleke Odoje, Idris Akinade, Iffat Maab, Davis David, Shamsuddeen Hassan Muhammad, Neo Putini, David O. Ademuyiwa, Andrew Caines, and Dietrich Klakow. 2025. AFRIDOC-MT: Document-level MT corpus for African languages. In Proceedings of the 2025 Conference on Empirical Methods in Natural Language Processing, pages 27770–27806, Suzhou, China.

Isabelle Augenstein, Christina Lioma, Dongsheng Wang, Lucas Chaves Lima, Casper Hansen, Christian Hansen, and Jakob Grue Simonsen. 2019. MultiFC: A real-world multi-domain dataset for evidence-based fact checking of claims. In Proceedings of the 2019 Conference on Empirical Methods in Natural Language Processing and the 9th International Joint Conference on Natural Language Processing (EMNLP-IJCNLP), pages 4685–4697, Hong Kong, China.

Israel Abebe Azime, Tadesse Destaw Belay, Dietrich Klakow, Philipp Slusallek, and Anshuman Chhabra. 2025. Bridging the Culture Gap: A Framework for LLM-Driven Socio-Cultural Localization of Math Word Problems in Low-Resource Languages. arXiv preprint arXiv:2508.14913.

Emily M. Bender, Timnit Gebru, Angelina McMillan-Major, and Shmargaret Shmitchell. 2021. On the dangers of stochastic parrots: Can language models be too big? In Proceedings of the 2021 ACM Conference on Fairness, Accountability, and Transparency, FAccT '21, page 610–623, New York, NY, USA. Association for Computing Machinery.

Yi-Chen Chang, Canasai Kruengkrai, and Junichi Yamagishi. 2023. XFEVER: Exploring fact verification across languages. In Proceedings of the 35th Conference on Computational Linguistics and Speech Processing (ROCLING 2023), pages 1–11, Taipei City, Taiwan. The Association for Computational Linguistics and Chinese Language Processing (ACLCLP).

Jacob Cohen. 1960. A coefficient of agreement for nominal scales. Educational and psychological measurement, 20(1):37–46.

Tim Dettmers, Artidoro Pagnoni, Ari Holtzman, and Luke Zettlemoyer. 2023. Qlora: Efficient finetuning of quantized llms. Advances in neural information processing systems, 36:10088–10115.

Kenneth Enevoldsen, Isaac Chung, Imene Kerboua, Márton Kardos, Ashwin Mathur, David Stap, Jay Gala, Wissam Siblini, Dominik Krzemiński, Genta Indra Winata, Saba Sturua, Saiteja Utpala, Mathieu Ciancone, Marion Schaeffer, Diganta Misra, Shreeya Dhakal, Jonathan Rystrøm, Roman Solomatin, Ömer Veysel Çağatan, and 63 others. 2025. MMTEB: Massive multilingual text embedding benchmark. In The Thirteenth International Conference on Learning Representations.

Joseph L Fleiss. 1971. Measuring nominal scale agreement among many raters. Psychological bulletin, 76(5):378.

Leo Gao, Jonathan Tow, Baber Abbasi, Stella Biderman, Sid Black, Anthony DiPofi, Charles Foster, Laurence Golding, Jeffrey Hsu, Alain Le Noac'h, Haonan Li, Kyle McDonell, Niklas Muennighoff, Chris Ociepa, Jason Phang, Laria Reynolds, Hailey Schoelkopf, Aviya Skowron, Lintang Sutawika, and 5 others. 2024. The language model evaluation harness.

Meseret D. Gebremichael and Jason W. Jackson. 2006. Bridging the gap in Sub-Saharan Africa: A holistic look at information poverty and the region's digital divide. Government Information Quarterly, 23(2):267–280.

Zhijiang Guo, Michael Schlichtkrull, and Andreas Vlachos. 2022. A survey on automated fact-checking. Transactions of the Association for Computational Linguistics, 10:178–206.

Ashim Gupta and Vivek Srikumar. 2021. X-fact: A new benchmark dataset for multilingual fact checking. In Proceedings of the 59th Annual Meeting of the Association for Computational Linguistics and the 11th International Joint Conference on Natural Language Processing (Volume 2: Short Papers), pages 675–682, Online.

Tahmid Hasan, Abhik Bhattacharjee, Md. Saiful Islam, Kazi Mubasshir, Yuan-Fang Li, Yong-Bin Kang, M. Sohel Rahman, and Rifat Shahriyar. 2021. XL-sum: Large-scale multilingual abstractive summarization for 44 languages. In Findings of the Association for Computational Linguistics: ACL-IJCNLP 2021, pages 4693–4703, Online.

Naeemul Hassan, Chengkai Li, and Mark Tremayne. 2015. Detecting check-worthy factual claims in presidential debates. Proceedings of the 24th ACM International on Conference on Information and Knowledge Management.

Edward J Hu, Yelong Shen, Phillip Wallis, Zeyuan Allen-Zhu, Yuanzhi Li, Shean Wang, Liang Wang, Weizhu Chen, and 1 others. 2022. Lora: Low-rank adaptation of large language models. Iclr, 1(2):3.

Klaus Krippendorff. 2011. Computing Krippendorff's alpha-reliability.

Senyu Li, Jiayi Wang, Felermino D. M. A. Ali, Colin Cherry, Daniel Deutsch, Eleftheria Briakou, Rui Sousa-Silva, Henrique Lopes Cardoso, Pontus Stenetorp, and David Ifeoluwa Adelani. 2025. SSA-COMET: Do LLMs outperform learned metrics in evaluating MT for under-resourced African languages? In Proceedings of the 2025 Conference on Empirical Methods in Natural Language Processing, pages 12979–12998, Suzhou, China.

Shuliang Liu, Hongyi Liu, Aiwei Liu, Duan Bingchen, Zheng Qi, Yibo Yan, He Geng, Peijie Jiang, Jia Liu, and Xuming Hu. 2025. A survey on proactive defense strategies against misinformation in large language models. In Findings of the Association for Computational Linguistics: ACL 2025, pages 18144–18155, Vienna, Austria. Association for Computational Linguistics.

Ndapandula Nakashole and Tom M. Mitchell. 2014. Language-aware truth assessment of fact candidates. In Proceedings of the 52nd Annual Meeting of the Association for Computational Linguistics (Volume 1: Long Papers), pages 1009–1019, Baltimore, Maryland.

Odunayo Ogundepo, Xinyu Zhang, Shuo Sun, Kevin Duh, and Jimmy Lin. 2022. AfriCLIRMatrix: Enabling cross-lingual information retrieval for African languages. In Proceedings of the 2022 Conference on Empirical Methods in Natural Language Processing, pages 8721–8728, Abu Dhabi, United Arab Emirates.

Rrubaa Panchendrarajan, Rubén Míguez Pérez, and Arkaitz Zubiaga. 2025. MultiClaimNet: A massively multilingual dataset of fact-checked claim clusters. In Findings of the Association for Computational Linguistics: EMNLP 2025, pages 11203–11215, Suzhou, China.

Martin Potthast, Johannes Kiesel, Kevin Reinartz, Janek Bevendorff, and Benno Stein. 2018. A stylometric inquiry into hyperpartisan and fake news. In Proceedings of the 56th Annual Meeting of the Association for Computational Linguistics (Volume 1: Long Papers), pages 231–240, Melbourne, Australia.

Nils Reimers and Iryna Gurevych. 2019. Sentence-BERT: Sentence embeddings using Siamese BERT-networks. In Proceedings of the 2019 Conference on Empirical Methods in Natural Language Processing and the 9th International Joint Conference on Natural Language Processing (EMNLP-IJCNLP), pages 3982–3992, Hong Kong, China.

Uma Roy, Noah Constant, Rami Al-Rfou, Aditya Barua, Aaron Phillips, and Yinfei Yang. 2020. LAReQA: Language-agnostic answer retrieval from a multilingual pool. In Proceedings of the 2020 Conference on Empirical Methods in Natural Language Processing (EMNLP), pages 5919–5930, Online.

Alejandro R Salamanca, Diana Abagyan, Daniel D'souza, Ammar Khairi, David Mora, Saurabh Dash, Viraat Aryabumi, Sara Rajaee, Mehrnaz Mofakhami, Ananya Sahu, and 1 others. 2026. Tiny aya: Bridging scale and multilingual depth. arXiv preprint arXiv:2603.11510.

Michael Sejr Schlichtkrull, Zhijiang Guo, and Andreas Vlachos. 2023. AVeriTeC: A Dataset for Real-world Claim Verification with Evidence from the Web. In Thirty-seventh Conference on Neural Information Processing Systems Datasets and Benchmarks Track.

Shuo Sun and Kevin Duh. 2020. CLIRMatrix: A massively large collection of bilingual and multilingual datasets for cross-lingual information retrieval. In Proceedings of the 2020 Conference on Empirical Methods in Natural Language Processing (EMNLP), pages 4160–4170, Online.

Rohan Taori, Ishaan Gulrajani, Tianyi Zhang, Yann Dubois, Xuechen Li, Carlos Guestrin, Percy Liang, and Tatsunori B. Hashimoto. 2023. Stanford alpaca: An instruction-following llama model. https://github.com/tatsu-lab/stanford_alpaca.

Gemma Team. 2025a. Gemma 3.

Qwen Team. 2025b. Qwen3 Technical Report. Preprint, arXiv:2505.09388.

James Thorne, Andreas Vlachos, Christos Christodoulopoulos, and Arpit Mittal. 2018. FEVER: a large-scale dataset for fact extraction and VERification. In Proceedings of the 2018 Conference of the North American Chapter of the Association for Computational Linguistics: Human Language Technologies, Volume 1 (Long Papers), pages 809–819, New Orleans, Louisiana.

Kosei Uemura, Miaoran Zhang, and David Ifeoluwa Adelani. 2025. Afrimteb and afrie5: Benchmarking and adapting text embedding models for african languages. arXiv preprint arXiv:2510.23896.

Andreas Vlachos and Sebastian Riedel. 2014. Fact checking: Task definition and dataset construction. In Proceedings of the ACL 2014 Workshop on Language Technologies and Computational Social Science, pages 18–22, Baltimore, MD, USA.

Liang Wang, Nan Yang, Xiaolong Huang, Linjun Yang, Rangan Majumder, and Furu Wei. 2024. Multilingual e5 text embeddings: A technical report. arXiv preprint arXiv:2402.05672.

Hao Yu, Tianyi Xu, Michael A. Hedderich, Wassim Hamidouche, Syed Waqas Zamir, and David Ifeoluwa Adelani. 2026. Afriquellm: How data mixing and model architecture impact continued pre-training for african languages. Preprint, arXiv:2601.06395.

Hanzhi Zhang, Sumera Anjum, Heng Fan, Weijian Zheng, Yan Huang, and Yunhe Feng. 2025a. Polyfever: a multilingual fact verification benchmark for hallucination detection in large language models. arXiv preprint arXiv:2503.16541.

Xinyu Zhang, Nandan Thakur, Odunayo Ogundepo, Ehsan Kamalloo, David Alfonso-Hermelo, Xiaoguang Li, Qun Liu, Mehdi Rezagholizadeh, and Jimmy Lin. 2023. MIRACL: A multilingual retrieval dataset covering 18 diverse languages. Transactions of the Association for Computational Linguistics, 11:1114–1131.

Yanzhao Zhang, Mingxin Li, Dingkun Long, Xin Zhang, Huan Lin, Baosong Yang, Pengjun Xie, An Yang, Dayiheng Liu, Junyang Lin, Fei Huang, and Jingren Zhou. 2025b. Qwen3 embedding: Advancing text embedding and reranking through foundation models. arXiv preprint arXiv:2506.05176.

Liwen Zheng, Chaozhuo Li, Xi Zhang, Yu-Ming Shang, Feiran Huang, and Haoran Jia. 2024a. Evidence retrieval is almost all you need for fact verification. In Findings of the Association for Computational Linguistics: ACL 2024, pages 9274–9281, Bangkok, Thailand.

Yaowei Zheng, Richong Zhang, Junhao Zhang, Yanhan Ye, and Zheyan Luo. 2024b. Llamafactory: Unified efficient fine-tuning of 100+ language models. In Proceedings of the 62nd annual meeting of the association for computational linguistics (volume 3: system demonstrations), pages 400–410.

## A Takwimu za Data

AfrIFact inadumisha ukubwa wa mafunzo na uthibitishaji uliosawazishwa kwa kila lugha, huku mgawanyo wa majaribio ukiwa mkubwa zaidi ili kusaidia tathmini thabiti, ya ubora wa juu, iliyozalishwa na binadamu, na ya kati ya lugha, na kushughulikia seti za data za mafunzo ya ukaguzi wa ukweli wa kiotomatiki. Lugha zilizojumuishwa ni Kiamhari (Ethiopia), Twi (Ghana), Kihausa (Nigeria, Niger, Chad, Cameroon, na Benin), Kiigbo (Nigeria), Kioromo (Ethiopia na Kenya), Kishona (Zimbabwe na Msumbiji), Kiswahili (Afrika Mashariki na Jamhuri ya Kidemokrasia ya Kongo), Kiwolofu (Senegal, Gambia, na Mauritania), Kiyoruba (Nigeria, Benin, na Togo), na Kizulu (Afrika Kusini, Lesotho, na Eswatini)

## B Wafafanuzi, Muundo, Uajiri na Malipo

Timu ya ufafanuzi ina wafafanuzi 30, waratibu wa lugha 10, wafafanuzi-wakuu 3, na wasaidizi wa kiutawala 2. Kwa kila lugha, wazungumzaji asilia watatu wanahudumu kama wafafanuzi chini ya usimamizi wa mratibu maalum wa lugha. Waratibu wa lugha wana uzoefu wa awali katika ufafanuzi wa data na utafiti na wanawajibika kwa kuongoza mchakato wa ufafanuzi na kuhakikisha ulinganifu na uthabiti wa matokeo. Mchakato wa uajiri ulihusisha kuteua waratibu wa lugha kulingana na uzoefu wa awali katika miradi kama hiyo. Wafafanuzi walitia saini mikataba inayobainisha madhumuni ya ukusanyaji wa data na fidia itakayotolewa. Kila mtu aliyehusika katika kazi hiyo alipokea mafunzo ya kukagua ukweli na uhakiki, pamoja na miongozo ya video na maandishi kwa ajili ya kutumia zana katika kila hatua ya mchakato wa ufafanuzi wa data. Kabla ya ushiriki kamili, wafafanuzi walikamilisha majaribio ya kazi ambayo yalipitiwa na kuhakikiwa na waratibu wa lugha ili kuhakikisha ubora. Fidia ifaayo ilitolewa kwa wachangiaji wote waliohusika katika mradi huo kwa mujibu wa viwango vya kimataifa vya mishahara.

## C Matokeo ya Urejeshaji wa Taarifa

Jedwali la 11 linawasilisha matokeo ya ziada ya tathmini kwenye seti ya data ya AfrIFact-Health kama nyongeza ya Jedwali la 4. Mahususi:

1. Korasi ya Lugha Moja kuhusu Afya: Hoja kutoka kila lugha hutafuta tu nyaraka husika kutoka kwa nyaraka za lugha hiyo hiyo chini ya kikoa cha afya, k.m., hoja za Kiamhariki hutafutwa dhidi ya nyaraka za Kiamhariki pekee.

2. Korasi ya Lugha Nyingi kuhusu Afya: Hoja katika kila lugha hutafutwa dhidi ya hati katika lugha zote 11. Kwa kuwa hati zinalingana katika lugha zote, sasa kila hoja ina nakala 11 za hati husika, ambazo zote zinachangia katika tathmini ya matokeo ya urejeshaji. Hati zote bado zinatoka katika kikoa cha afya.

3. Korasi ya Lugha Nyingi kuhusu Afya na Habari za Utamaduni: [katika jedwali kuu] Hoja katika kila lugha hutafutwa pia dhidi ya hati katika lugha zote kutoka vikoa vya habari za utamaduni. Tathmini inabaki sawa na Korasi ya Lugha Nyingi kuhusu Afya.

4. Korasi ya Lugha Nyingi kuhusu Afya na Habari za Utamaduni (tathmini kwa ukweli-msingi wa lugha moja : [katika jedwali kuu] Korasi inayofanana na hapo juu, lakini ukiondoa hati husika kutoka lugha isiyo ya hoja katika matokeo ya urejeshaji na ukweli-msingi wakati wa tathmini.

Katika mipangilio iliyo hapo juu, korasi ya urejeshaji ilihamia hatua kwa hatua kutoka kikoa kimoja cha lugha moja hadi vikoa vingi vya lugha nyingi, ambapo mipangilio ya 3 na 4 inatumika kama tathmini kuu iliyoripotiwa katika Jedwali la 4 ili kupata korasi iliyounganishwa yenye vikoa vya habari za utamaduni.

Tukilinganisha matokeo kutoka mipangilio 4 iliyo hapo juu, tuna maoni makuu mawili: Kwanza, modeli za upachikaji zinashindwa kuweka hati husika kutoka lugha zisizo za hoja juu ya hati zisizo husika kutoka lugha za hoja: Kuhama kutoka mpangilio wa 1 hadi wa 2, yaani, afya ya lugha moja hadi afya ya lugha nyingi, alama za modeli zinapunguzwa angalau kwa nusu ikiwa si ndogo zaidi, na si bora zaidi wakati wa kutumia hoja za Kiingereza.

Pili, modeli za upachikaji kwa ujumla ni thabiti kwa nyaraka za ziada zisizo muhimu kutoka lugha au vikoa vingine. Kuhama kutoka 1 hadi 4 (korasi inajumuisha nyaraka zaidi zisizo muhimu kutoka lugha na vikoa vingine), ingawa baadhi ya upachikaji huathiriwa sana (k.m., multilingual-e5-large), kiwango ni kidogo kuliko wakati wa kuanzisha nyaraka muhimu kutoka lugha nyingine kama ilivyotajwa hapo juu. Aidha, baadhi ya modeli za upachikaji haziathiriwi kabisa na hati ya "kelele" — multilingual-e5-large-inst. hudumisha ufanisi sawa kwa jumla kwa Kiingereza na lugha za Afrika (yaani, 0.629 dhidi ya 0.614 kwa Kiingereza, 0.424 dhidi ya 0.421 kwa wastani kwa lugha za Afrika). Uchunguzi huo huo unafanywa kuhama kutoka 2 hadi 3 (korasi ya lugha nyingi inajumuisha nyaraka zaidi zisizo muhimu kutoka vikoa vingine), ambapo alama za jumla haziathiriwi.

p15-01.png

Jedwali la 7: Usambazaji wa kina wa mifano iliyofafanuliwa katika seti ya data ya AfrIFact katika lugha, vikoa, na lebo za uthibitishaji. Jedwali linaripoti idadi ya matukio yaliyowekewa lebo kama SUPPORTS, REFUTES, na NOT_ENOUGH_INFORMATION (Taarifa Haitoshi) kwa kila lugha katika vikoa vya AfrIFact-Health na AfrIFact-Culture-News.

p15-02.png

Jedwali la 8: Vipimo vya Upatanifu kati ya Wafafanuzi kwa Lugha na Kategoria kwa AfrIFact-Culture-News, vikionyesha alama ya upatanifu kutoka kwa kiasi kikubwa hadi kikubwa sana.

## D Vipimo vya Kina vya Utoaji wa Ushahidi

Jedwali la 13 linaonyesha alama za kipimo mbadala cha kumbuko tambuzi@3 kwa urejeshaji wa ushahidi kutoka kwa hati moja.

p16-01.png

Jedwali la 9: Lugha zinazowakilishwa katika seti ya data ya AfrIFact. Jedwali linaripoti familia ya lugha na tawi, eneo la kijiografia, nchi ambako lugha inazungumzwa sana, na idadi ya takriban ya wazungumzaji.

p16-02.png

Jedwali la 10: Muhtasari wa timu za wafafanuzi waliohusika katika uundaji wa seti ya data ya AfriFact. Kwa kila lugha, tunaripoti muktadha wa nchi, jinsia ya mratibu wa lugha (LC), mgawanyo wa kijinsia wa wafafanuzi watatu, muhtasari wa sifa za wafafanuzi, na kama wafafanuzi wanaishi katika eneo la lugha husika.

## E Alama za Kina za Uainishaji wa Ukweli

Katika Jedwali la 15, tunaona kwamba kutoa ushahidi ulio na lebo hakuboreshi usahihi wa kukagua ukweli kwa uthabiti. Modeli nyingi huanguka kwenye utendaji karibu na nasibu katika mpangilio wa zero-shot, ikionyesha ugumu wa kuelewa kazi bila maonyesho. Mifano ya few-shot mara nyingi huleta maboresho makubwa ya hadi pointi 43 kwa modeli kama vile AfriqueQwen-14B. Kuongeza ukubwa wa modeli kwa ujumla huboresha utendaji, lakini faida hutulia zaidi ya modeli za kiwango cha kati. Kiingereza mara kwa mara hupata alama za juu kuliko lugha za Afrika, jambo linaloangazia pengo linaloendelea la utendaji wa lugha nyingi. Lugha kama vile Wolof, Twi, na Yoruba zinaonyesha alama za chini katika modeli nyingi, huku GPT-5.2 ikionyesha utendaji wa juu zaidi kwa kiasi kikubwa katika mipangilio yote ya tathmini.

## F Majukumu ya Uthibitishaji wa Tafsiri

Katika AfrIFact-Health, uzalishaji wote wa madai, uchimbaji wa ushahidi, na uwekaji lebo hufanywa kwa Kiingereza. Uchaguzi huu wa muundo unatoa faida kuu tatu. Kwanza, inahakikisha kwamba wafafanuzi wapya wanaweza kuelewa na kutekeleza kazi hiyo kwa urahisi zaidi. Pili, kutokana na upatikanaji wa tafsiri za kiwango cha sentensi katika AfriDocMT, sehemu za ushahidi zilizofafanuliwa kwa Kiingereza zinaweza kutafsiriwa moja kwa moja katika lugha nyingine, jambo linalopunguza kwa kiasi kikubwa juhudi za kibinadamu zinazohitajika kuhamisha ushahidi kati ya lugha na kutusaidia kufikia kikoa cha huduma za afya, ambacho hakina rasilimali za kiasili za kutosha. Kielelezo cha 7 kinaonyesha ubora wa tafsiri na marekebisho na masahihisho yaliyofanywa na watafsiri.

## G Usanidi na Uzalishaji Upya

## G.1 Tathmini

Tulifanya tathmini zote kwa kutumia programu huria ya EleutherAI ya Language Model Evaluation Harness (lm-eval) (Gao et al., 2024). Mfumo huu unasaidia mikakati mingi ya tathmini, ikiwemo uwezekano wa logarithimu, huku majaribio yakisanidiwa na kusimamiwa kupitia faili za usanidi. Kwa modeli za programu huria, tulitumia tathmini inayotegemea uwezekano wa logarithimu na uzalishaji kwa kazi za chaguo-nyingi kama inavyoonyeshwa katika (Adelani et al., 2025). Katika chaguo-nyingi, kila chaguo la mgombea huongezwa kwenye ingizo la swali linalolingana, kisha uwezekano wa logarithimu hukokotolewa. Usahihi wa modeli kisha huripotiwa kulingana na chaguo lenye alama ya juu zaidi ya uwezekano wa logarithimu. Kwa modeli ya GPT-5.2, tuliunda maingizo yaleyale na kutumia uzalishaji wa API kwa mafungu ili kupunguza gharama kwa kuchagua ingizo bora pekee. Gharama za tathmini ni karibu na dola 400 za Marekani kwa modeli za GPT katika toleo zote. Majaribio yote yanatumia jotoridi=0, top_p=1.

Kielelezo 5: Kwa nini ushahidi hausaidii kuboresha usahihi? Ushahidi huleta mabadiliko ya kihafidhina katika utabiri wa modeli: katika Afya, hupunguza SUPPORTS za kihalusia lakini huongeza utabiri wa NOT_ENOUGH_INFORMATION, wakati katika Utamaduni, huboresha kwa kiasi kikubwa utambuzi wa NEI kwa kupunguza uainishaji wa uongo wa SUPPORTS. Katika kikoa cha Afya NOT_ENOUGH_INFORMATION na SUPPORTS huboresha wakati katika kikoa cha utamaduni, modeli huelekea kuwa nzuri katika kutambua NOT_ENOUGH_INFORMATION wakati ushahidi unapotolewa. Katika vikoa vyote viwili, mkanganyiko wa modeli kati ya SUPPORTS na REFUTES huboreshwa kwa ushahidi uliotolewa.

p17-01.png

Kielelezo 6: Usambazaji wa alama za COMET kwa tafsiri za madai na hati katika lugha za Afrika. Gridi ya juu inaonyesha histograms za alama za COMET kwa tafsiri za madai katika lugha kumi, wakati gridi ya chini inawasilisha usambazaji wa alama kwa tafsiri za hati katika lugha tano (Igbo, Oromo, Shona, Twi, na Wolof). Asilimia hizi za vitu vya kengele zisizobadilika au za uongo ambazo zina alama za COMET chini ya 0.6 zimepakwa rangi nyekundu na kushughulikiwa na wafafanuzi.

p17-02.png

p18-01.png

Jedwali 11: Alama za AfrIFact-Health nDCG@10 wakati wa kupata hoja kutoka korasi tofauti na kutathminiwa kwa kutumia qrels zinazolingana.

Kielelezo 7: Usambazaji wa alama za COMET kwa tafsiri za hati katika lugha za Afrika. Asilimia hizi za vitu vya kengele zisizobadilika au za uongo ambazo zina alama za COMET chini ya 0.6 zimepakwa rangi nyekundu na kushughulikiwa na wafafanuzi.

p18-02.png

## G.2 Uboreshaji

Ili kuboresha LLLMs, tulitumia LLaMA-Factory (Zheng et al., 2024b), mfumo wa programu huria unaounga mkono uboreshaji wa ufanisi kupitia njia za ufanisi wa vigezo na mifumo ya mafunzo inayoweza kupanuliwa. Tulifanya uboreshaji unaosimamiwa unaotegemea LoRA kwenye seti yetu ya data kwa kutumia GPU moja ya H100. Mgawanyo wetu wa mafunzo ulibadilishwa kuwa muundo wa maelekezo wa Alpaca na utashirikiwa kama sehemu ya rasilimali zetu zilizotolewa. Mafunzo yalifanyika kwa epoki tatu kwa kutumia daraja la LoRA la 8 na ukubwa wa kundi wenye ufanisi wa 8 kupitia mkusanyiko wa mwinuko. Kwa mafunzo ya QLoRA tuliyofanya, tulihifadhi vigezo vya juu sawa na LoRA na tukavibadilisha ili viwe na ukwantishaji wa biti na baiti za 8 na 4-bit. Kwa uboreshaji kamili, tulitumia LLaMA-Factory, usanidi wenye epoki 3 zilezile kwenye GPU 4 za H100. Usanidi wa kina wa mafunzo utatolewa katika mifano yetu ya msimbo wa mafunzo ya GitHub. Uchunguzi na uboreshaji wa kimfumo wa vigezo vya juu, ikijumuisha usanidi wa LoRA na mienendo ya mafunzo, umeachwa kwa kazi ya baadaye.

p19-01.png

Jedwali la 12: Alama za AfrIFact-Health nDCG@10 wakati wa kurejesha hoja kutoka korasi tofauti na kutathminiwa kwenye qrels husika. Jedwali la 11 linaripoti matokeo kwa kila lugha.

## H Mifano ya Ingizo Bila Ushahidi na Pamoja na Ushahidi

Tulifanyia kazi maingizo yanayozingatia hati + dai kwa ajili ya bila ushahidi na hati + ushahidi + dai kwa ajili ya sehemu ya ushahidi. Kwa kuzingatia tathmini ya logarithimu ya uwezekano tuliyotumia kwa modeli huria, tunafanya dai na ushahidi viwe karibu zaidi.

p19-patch02.png

p19-patch01.png

p19-02.png

p20-01.png

p20-05.png

p21-patch03.png

Jedwali la 13: Alama za Uchimbaji wa Ushahidi za AfrIFact Recall@3.

p20-02.png

Jedwali la 14: Alama za Usahihi za AfrIFact-Health 0-shot/3-shot. Miundo bora ya programu huria imeandikwa kwa herufi nzito, na miundo bora kwa jumla imetiwa kijivu.

p20-03.png

Jedwali la 15: Alama za Usahihi za AfrIFact-Culture-News 0-shot/3-shot. Miundo bora ya programu huria imeandikwa kwa herufi nzito, na miundo bora kwa jumla imetiwa kijivu.

p20-04.png

p21-01.png

Jedwali 16: Alama za unyeti wa ingizo la usahihi wa uhakiki wa ukweli wa zero-shot kwa modeli zilizochaguliwa kwa majaribio yenye na bila ushahidi katika lugha za Afrika katika AfrIFact-Culture-News na AfrIFact-Health. Thamani zimeripotiwa kama wastani ± mkengeuko wa kawaida.

p21-patch02.png

p21-patch01.png

p22-02.png

p22-01.png

Kielelezo cha 8: Mfano wa kiolesura cha zana maalumu iliyotumika kwa uzalishaji wa dai, ikionyesha mfano wa Kiamhariki.

## I Mifano ya Zana za Ufafanuzi

Kielelezo 8 na 9 vinaonyesha picha za skrini za zana zilizotumika kwa kazi za uzalishaji wa madai na uwekaji lebo za madai.

p22-03.png

Kielelezo 9: Mfano wa kiolesura cha ufafanuzi kilichobinafsishwa kinachotumika kuweka lebo kwenye madai katika uwekaji lebo wa madai, ukionyesha mfano wa Kiingereza.

## J Mwongozo wa Ufafanuzi

Kutokana na kazi nyingi na majukwaa mengi yaliyotumika katika kazi yetu, tulitumia miongozo kadhaa, ikiwemo video, maandishi, na mazoea sawa ya jinsi ya kufanya kazi hizo, ikifuatiwa na majaribio na mawasiliano ya mara kwa mara na waratibu wa lugha ili kuthibitisha uhalali wa kazi hizo.

## Miongozo ya Ufafanuzi ya AfriFact

## Kazi ya 1: Uzalishaji wa Madai

Ufafanuzi wa Madai: Dai ni sentensi moja inayoeleza taarifa kuhusu huluki moja lengwa.

## Mahitaji

Lazima irejelee huluki kuu moja kwa moja (bila viwakilishi).

Epuka misemo isiyo wazi (kwa mfano, "inaweza kuwa", "imeripotiwa").

Madai lazima yatokane na sentensi chanzi na kamusi.

Jumuisha muktadha wa muda wakati ukweli unaweza kubadilika.

## Lebo za Ushahidi

SUPPORTED: Ushahidi unakubaliana na madai.

REFUTED: Ushahidi unapingana na madai.

NOT ENOUGH INFO: Ushahidi hautoshi kubainisha ukweli.

## Kazi ya 2: Uwekaji Lebo wa Madai

Lengo: Weka lebo kwenye madai na uchague ushahidi mdogo unaohitajika.

## Utaratibu

1. Soma dai na sentensi tarajiwa za ushahidi.

2. Amua ikiwa ushahidi unaunga mkono au unakanusha dai.

3. Unganisha sentensi nyingi ikiwa inahitajika.

4. Ikiwa hakuna ushahidi wa kutosha uliopo, weka lebo NOT ENOUGH INFO.

## Kanuni ya Kidole Gumba

Ikiwa ushahidi uliochaguliwa pekee ndio uliotolewa, je, dai linaweza kuthibitishwa kuwa kweli au si kweli? Ikiwa sivyo, weka lebo NOT ENOUGH INFO.

## Sheria za Kesi za Pembeni

Epuka madai yasiyo wazi (k.m., wengi, kadhaa, maarufu).

Tofautisha kati ya waigizaji na wahusika wa kubuniwa.

Filmografia na orodha si ushahidi kamili.

Zingatia muda unapothibitisha majukumu au vyeo.

## Kanuni za Kuruka

Dai haliwezi kuthibitishwa kutoka Wikipedia.

Dai ni lisilo wazi au la kibinafsi.

Dai lina makosa makubwa ya kisarufi.
