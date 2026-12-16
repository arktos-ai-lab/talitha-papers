> Machine translation (sw) of "Morphologically-informed Somali Lemmatization Corpus built with a Web-based Crowdsourcing Platform" by Abdifatah A. Gedi, Shafie A. Mohamed, Yusuf A. Yusuf, Muhidin A. Mohamed, Fuad M. Hassan, Houssein A. Assoweh, https://aclanthology.org/2026.africanlp-main.17/, licensed Creative Commons Attribution 4.0 International (https://creativecommons.org/licenses/by/4.0/). Translation by Ernst van Gassen (Arktos AI Lab), made with open models (fix-deepseek-v4-pro, fix-qwen3.5-397b, glossary, madlad-7b, qwen3.6-27b); checked against the original by automated review, and sentences with errors were replaced by another open-model translation; not reviewed by a human; changes were made.

## Korasi ya Ulemishaji wa Kisomali Iliyofahamishwa Kimofolojia Iliyojengwa kwa Kutumia Jukwaa la Umati wa Kompyuta Linalotegemea Mtandao

Abdifatah A. Gedi, Shafie A. Mohamed, Yusuf A. Yusuf, Muhidin A. Mohamed, Fuad M. Hassan, Houssein A. Assoweh

**Taasisi**  
Abdifatah A. Gedi1  
Shafie A. Mohamed1  
Yusuf A. Yusuf1  
Muhidin A. Mohamed1,2  
Fuad M. Hassan3  
Houssein A. Assoweh4  
1Jamhuriya University of Science & Technology, Mogadishu, Somalia; 2Aston University, UK  
3Somali National University, Mogadishu, Somalia; 4Université de Djibouti, Djibouti  
Correspondence: 

## Muhtasari

Ulemishaji, ambao hupunguza maneno hadi kwenye maumbo yao ya mzizi, unacheza jukumu muhimu katika kazi kama vile utafutaji wa habari, faharasa ya maandishi, na mifano ya lugha inayotegemea kujifunza kwa mashine. Hata hivyo, changamoto muhimu ya utafiti kwa lugha zenye rasilimali chache kama Kisomali ni ukosefu wa seti za data za ulemishaji zilizofanyiwa ufafanuzi na binadamu na ukweli msingi unaotegemeka ili kuwezesha uchanganuzi sahihi wa kimofolojia na mafunzo ya miundo husika ya NLP. Ili kutatua tatizo hili, tulitengeneza msamiati wa kwanza wa ulemishaji wa Kisomali wa kiwango kikubwa na uliotengenezwa kwa lengo maalum, pamoja na jukwaa la umati wa kompyuta kwa upanuzi endelevu. Mfumo huu unatumia mofolojia ya kuunganisha na kutolea ya Kisomali, ikiwa na maneno ya msingi zaidi ya 5,584 na umbo la kutolea 78,629, kila moja likiwa na lebo za aina za maneno. Kwa madhumuni ya uthibitishaji wa data, tumebuni kilemishaji cha majaribio kinachotegemea msamiati kilichounganishwa na mantiki inayotegemea kanuni ili kushughulikia istilahi zisizo katika msamiati. Tathmini kwenye korasi ya hati 294 inayofunika makala ya habari, machapisho ya mitandao ya kijamii, na ujumbe mfupi inaonyesha usahihi wa ulemishaji wa 51.27% kwa makala kamili, 44.14% kwa sehemu, na 59.51% kwa maandishi mafupi kama vile twiti. Matokeo haya yanaonyesha kuwa mchanganyiko wa rasilimali za istilahi, ulebo wa POS, na mikakati inayotegemea kanuni hutoa mfumo imara na unaoweza kupanuliwa wa kushughulikia utata wa mofolojia katika Kisomali na lugha nyingine zenye rasilimali chache.

## 1 Utangulizi

Ulemishaji ni hatua ya msingi katika uchakataji wa lugha asilia (NLP) ambao unasaidia kazi kama vile utafutaji wa habari, uainishaji wa maandishi, na tafsiri ya mashine kwa kupunguza maneno kwa maumbo yao ya kimsingi. Ni mchakato wa kimofolojia unaobadilisha maneno yaliyonyambulika kuwa maumbo yao ya msingi, yanayojulikana pia kama lemma. Kwa nomino, hii inalingana na umoja; kwa vitenzi, umbo la kitenzi kisichokonyugwa; na kwa vivumishi au vielezi, umbo chanya. Kimsingi, ulemishaji hurekebisha vibadala mbalimbali vya kimofolojia vya neno kwa kuvipangia kwenye lemma ileile ya msingi, hivyo kuruhusu vichanganuliwe kama neno au dhana moja. Kwa kupunguza idadi ya istilahi tofauti, ulemishaji hurahisisha maandishi na kunufaisha kazi za usindikaji zinazofuata. Kwa mfano, katika mifumo ya utafutaji wa habari, ulemishaji unaweza kuboresha kumbuko tambuzi, kwani maswali na nyaraka ambazo zimesawazishwa kimofolojia zina uwezekano mkubwa wa kulingana (Liu et al., 2012).

Kwa lugha nyingi za Afrika zenye rasilimali chache, ulemishaji ni changamoto hasa kutokana na data chache zilizofafanuliwa na mifumo tata ya kimofolojia (Adelani, 2025). Utafiti wa hivi karibuni umefanya maendeleo kupitia mbinu kama vile mafunzo ya awali ya lugha nyingi, mgawanyiko wa mofolojia, na seti ndogo za data zilizosimamiwa, lakini utendaji wa jumla unabakia kutofautiana. Makala hii inachunguza hali ya kazi ya ulemishaji na rasilimali kwa ajili ya lugha ya Kisomali.

Kazi za awali kuhusu ulemishaji wa Kisomali zimekuwa chache, zikibainishwa na data ndogo na kutokuwepo kwa muunganisho wa habari za aina za maneno (POS), licha ya umuhimu wake katika kushughulikia mofolojia changamano ya Kisomali (Mohamed na Mohamed, 2023). Katika makala hii, tunapanua seti ya data, tunatanguliza zana ya ufafanuzi ili kurahisisha uwekaji lebo, na tunapendekeza mbinu mseto inayochanganya mbinu zinazotegemea kanuni, utoaji wa mzizi, mikakati ya utafutaji, na uwekaji tagi za POS. Tathmini yetu inaonyesha uboreshaji mkubwa kuliko mbinu za zamani, kuweka msingi imara zaidi kwa utafiti wa baadaye wa NLP ya Kisomali katika hali za rasilimali ndogo.

Katika utafiti huu, tunashughulikia tatizo la ulemishaji kwa lugha ya Kisomali, tukilenga kuunda mbinu ya kusawazisha maneno yanayotokana na mzizi mmoja. Msingi wetu ni hasa kwenye "MAXAA TIRI," - lahaja kuu ya maandishi ya Kisomali - ambayo ilichunguzwa awali katika utafiti wetu wa awali (Mohamed na Mohamed, 2023). Kwa kujenga juu ya kazi hiyo, tumepanua kwa kiasi kikubwa seti za data katika suala la maneno ya mizizi, fomu zao za nyambulishi, na kuongeza chombo cha ufafanuzi madhubuti ili kurahisisha uundaji wa rasilimali za lugha za ubora wa juu zinazounga mkono umati wa kompyuta na utafiti wa baadaye unaohusiana na NLP. Kilemishaji cha majaribio kilichojengwa kwenye seti ya data iliyotengenezwa hutambua na kutoa aina za mizizi yenye maana kutoka kwa vibadala vilivyonyambulika, kwa kutumia mbinu mseto inayounganisha njia ya kutafuta na uchakataji unaotegemea kanuni na kutoa msingi thabiti kwa uchakataji zaidi wa kikompyuta wa usawazishaji wa neno la Kisomali.

michango kuu ya kazi hii ni kama ifuatavyo:

1. Kwanza, tuliunda msamiati uliopanuliwa wa ulemishaji wa Kisomali unaounganisha sheria za mofolojia ya Kisomali na kushughulikia aina mbalimbali za mizizi na unyambulishaji wake.

2. Pili, tulibuni na kutekeleza zana ya ufafanuzi ili kuwezesha ushirikiano mzuri katika timu ya ufafanuzi.

3. Tatu, tuliunda algoriti ya ulemishaji wa neno la Kisomali iliyojengwa juu ya msamiati uliopanuliwa uliojumuishwa na mbinu inayotegemea sheria

4. Nne, tuliipima kilemishaji kwenye korasi ya Kisomali yenye urefu mbalimbali na vikoa mbalimbali ili kutathmini utendaji wake.

## 2 Kazi Zinazohusiana

Ulemishaji wa maandishi ni kazi msingi ya NLP, ambayo inachukuliwa kuwa tatizo la utafiti lililotatuliwa kwa lugha zenye rasilimali nyingi kama vile Kiingereza, Kifaransa, na Kichina (Bergmanis and Goldwater, 2018; Manjavacas et al., 2019). Hata hivyo, bado ni changamoto kubwa ya utafiti kwa lugha zinazokosa rasilimali kama Kisomali (Miletić and Siewert, 2023; Mohamed and Mohamed, 2023). Ingawa maendeleo makubwa yamefikiwa kwa shughuli mbalimbali za NLP kwa kutokea kwa mitandao ya neva na mifano inayotegemea transformer, uundaji wa seti za data za ufafanuzi wa maneno zilizofafanuliwa kwa mikono, kama vile jozi za maneno yanayotokana na mzizi yaliyoboreshwa kwa vitambulisho vya aina za maneno, bado ni mbinu iliyothibitika na ya lazima kwa lugha zenye mofolojia changamano na rasilimali chache za kidijitali, kama vile Kisomali (Sahala et al., 2023; Stanković et al., 2016; Gordin et al., 2025).

Kwa kuhusiana na hayo hapo juu, tafiti kadhaa zinazohusiana zimechangia katika ukuzaji wa rasilimali za hatua za msingi za usawazishaji maandishi za NLP, ikiwemo ulemishaji wa maneno. Kwa mfano, kazi ya hivi karibuni ya Mathayo na Kondoro (2024) kuhusu Kiswahili, ambayo ni lugha yenye rasilimali chache, ilileta seti kubwa ya data ya mnyambuliko wa vitenzi ili kushughulikia mofolojia yake ya kuambatanisha. Ikijumuisha zaidi ya maumbo 319,000 ya vitenzi, seti hii ya data inawezesha hatua muhimu za msururu wa NLP ikiwemo ulemishaji na uchanganuzi wa kimofolojia, na hivyo kuifanya kuwa rasilimali muhimu kwa kuendeleza NLP katika lugha za Kibantu zenye rasilimali chache. Zaidi ya hayo, KinyaBERT (Nzeyimana na Rubungo, 2022) inaonyesha kwamba kuunganisha muundo dhahiri wa kimofolojia katika mifano ya Transformer huboresha utendaji kuliko mbinu za subword pekee kwa Kinyarwanda, huku tafiti za uchanganuzi wa neva za lugha nyingi kuhusu Kibambara, Kiwolofu, na Kiyoruba (Dione, 2021) zikionyesha kwamba mbinu za uhamishaji wa neva bado zinategemea ufafanuzi uliopangwa kama vile lemma na sifa za kimofolojia.

Ingawa kuna shauku inayoongezeka katika NLP kwa lugha zenye rasilimali chache, Kisomali bado kinawakilishwa kwa kiwango kidogo sana katika fasihi. Utafiti mdogo umeshughulika na kazi za msingi za NLP au maendeleo ya rasilimali za lugha kwa lugha hiyo. Kwa mfano, Mohammed (2020) alichunguza sehemu ya usemi (POS) kwa kutumia mbinu za takwimu na kujifunza kwa mashine, na kufikia usahihi wa asilimia 87.51 kupitia uthibitishaji wa mara kumi. Aidha, (Badel et al., 2023) wanaunda korasi yenye maelezo - seti ya data inayojumuisha nyaraka 2,335 zilizopatikana kutoka majukwaa maarufu ya mtandaoni, ikiwa ni pamoja na Hiiraan Online, Dhacdo.net, na makusanyo ya mashairi ya Kisomali - kwa ajili ya utafutaji wa habari za lugha ya Kisomali. Pia, Nimaan et al. (2006) walichunguza unukuzi wa kiotomatiki wa sauti kwa lugha ya Kisomali, wakijenga korasi ya sauti ya masaa 10 na kuripoti kiwango cha makosa ya maneno (WER) cha takriban 21%. Hivi karibuni, Mohamed et al. (2025) walitengeneza seti mbili za data za Kisomali kwa ajili ya utambuzi wa habari potofu na uainishaji wa sumu zilizotolewa kutoka mitandao ya kijamii na kufafanuliwa na wafafanuzi wa kibinadamu. Kazi yao pia imeanzisha mfano wa kwanza wa lugha ya Kisomali inayotokana na BERT, iliyoitwa SomBERTa, ambayo ilishinda mifano ya lugha nyingi kama AfriBERTa na AfroXLMR katika habari za uongo na uainishaji wa sumu, na kufikia usahihi wa wastani wa 87.99% na kuonyesha mwelekeo wa kuahidi kwa utafiti wa NLP wa Kisomali. Utafiti mwingine juu ya lugha zenye rasilimali chache umetumia LLMs za lugha nyingi zinazoshughulikia kazi za NLP za Kisomali kama vile tafsiri ya mashine (Wang et al., 2024; Adelani et al., 2022) na uainishaji wa maandishi (Adelani et al., 2023; Alabi et al., 2022).

Utafiti wa sasa unafuata kazi yetu ya awali (Mohamed na Mohamed, 2023) ambayo ilianzisha uundaji wa rasilimali ya ulemishaji wa Kisomali na imeshughulikia hasa ulemishaji kwa lugha ya Kisomali. Ingawa utafiti huu unajenga kwenye utafiti huo wa awali (ambao ulitolewa tu kama nakala ya awali isiyo na hifadhi), unafanya upanuzi muhimu kadhaa, ikiwa ni pamoja na upanuzi wa seti ya data kutoka maneno 1247 ya mizizi hadi maneno 5584, ongezeko la habari za kimofolojia kama vile lebo za aina za maneno (POS), na zaidi ya yote, maendeleo ya zana maalum ya kiotomatiki ya ufafanuzi wa data iliyo kwenye mtandao ili kurahisisha ushirikiano wa umati wa kompyuta na maendeleo zaidi ya korasi.

## 3 Mbinu

Sehemu hii inaelezea mbinu zilizotumika katika kuendeleza jukwaa la usimamizi wa data, na hifadhidata kamili ya msamiati ya Kisomali kwa ajili ya ulemishaji wa neno pamoja na vitambulisho vya aina za maneno vinavyohusiana. Mchakato wa utekelezaji wa utafiti unajumuisha hatua kuu sita: uundaji wa mfumo, ukusanyaji wa data, ufafanuzi, ujenzi wa hifadhidata ya msamiati, uthibitishaji kwa umati wa kompyuta, na upimaji wa majaribio wa data iliyojengwa katika mfumo wa tathmini ya ulemishaji.

## 3.1 Jukwaa la ulemishaji na hifadhidata

Jukwaa maalum la ufafanuzi linalotegemea wavuti liliundwa ili kurahisisha ukusanyaji wa data, ufafanuzi, na upanuzi wa seti ya data zaidi ya utafiti huu kupitia umati wa kompyuta wa jamii. Kwa kuzungumza kiufundi, na kwa kuchukua msukumo kutoka kwa majukwaa na rasilimali za kimsamiati zinazofanana (Habash na Dorr, 2003), tulitekeleza usanifu wa hifadhidata ya uhusiano ambapo kila neno mzizi hutumika kama nanga ya kimsamiati inayounganishwa na maumbo yake yaliyotokana nayo na vitambulisho vyake vya PoS. Takwimu zote zilihifadhiwa kwa kutumia schema ya SQL iliyo na muundo, kuruhusu upatikanaji wa ufanisi, upanuzi, na uhusiano kati ya aina tofauti za mofolojia. Mfumo huu pia huhakikisha ubora wa data kwa kusimamia uthabiti wa kimuundo, kuzuia maingizo yaliyorudiwa, na kusanifisha kategoria za POS huku ukiwaruhusu wafafanuzi kurekodi kwa utaratibu vibadala vya kiisimu pamoja na lebo zao za PoS, hivyo kuzalisha rasilimali ya msamiati yenye kutegemewa na ubora wa hali ya juu (Picha 1).

Mfumo huu shirikishi wa ulemishaji unarasimisha mgawanyo wa kazi miongoni mwa wachangiaji, ukichanganya utaalamu wa lugha na mazoea ya ufafanuzi yanayoweza kupanuliwa. Kwa kupachika uthibitishaji na uhakiki katika sehemu mbalimbali za mchakato, rasilimali inayotokana hufikia uwiano kati ya ushabaha wa kimofolojia na utumikaji kwa kazi za NLP zinazofuata kama vile ulemishaji, uwekaji tagi za POS, na tafsiri ya mashine.

p03-01.png

Picha 1: Mchakato wa uainishaji wa data na uthibitisho wa wataalamu

Takwimu zote zilizokusanywa na kupatiwa ufafanuzi, ikiwa ni pamoja na mkusanyiko wa maneno ya mizizi, maumbo yaliyotokana, na lebo zao za POS zilithibitishwa kwa kurudia rudia, na wataalamu wa lugha ya Kisomali kutoka Chuo cha Kiserikali cha Lugha ya Kisomali ambao walifanya ukaguzi wa kina wa ubora wa data, mantiki ya utokanaji, ugawaji wa POS, na utangamano wa data kwa ujumla. Tofauti zilitambuliwa wakati mwingine wakati wa ukaguzi huu na zilisuluhishwa, ambayo iliongeza uaminifu na uhalali wa lugha ya seti ya data.

## 3.1.1 Vipengele vya msingi vya jukwaa

Jukwaa lililobuniwa lina vipengele vyote vinavyohitajika kutoka kupakia umbo la msingi la neno na kuweka alama kwa umbo lilotokana nalo na lebo za PoS, hadi udhibiti wa ubora wa data na ufuatiliaji wa takwimu kupitia dashibodi iliyobainishwa. Kipengele cha kupakia neno la msingi (Picha 7 kiambatisho A) hutumika kama sehemu kuu ya mfumo na hifadhidata, ikiruhusu uingizaji, urekebishaji, na uondoshaji wa maneno ya msingi. Mbinu jumuishi za uthibitishaji huzuia urudufishaji na kutekeleza ulinganifu na kanuni za kimofolojia za Kisomali. Mara baada ya kuidhinishwa, maneno ya mizizi huunda msingi wa uzalishaji wa viambajengo na ufafanuzi wa POS, kuhakikisha usahihi na uwezo wa kupanuka katika rasilimali ya msamiati.

Wafafanuzi kisha huanza kuboresha mizizi iliyoidhinishwa kwa fomu za vitoholewa na kuweka lebo inayolingana ya aina za maneno (POS). Kama ilivyooneshwa katika (Picha 8, Kiambatisho B), kiolesura huonyesha mizizi iliyothibitishwa tu, na kuhakikisha udhibiti wa ubora. Watumiaji hubainisha aina ya neno, kategoria ya POS, neno mzizi, na viambajengo vyote vinavyohusiana. Mtiririko huu wa kazi ulio na muundo unadumisha uthabiti wa ufafanuzi, unazuia nakala rudufu, na unaunganisha kila kitoholewa na mzizi wake uliothibitishwa, ukiunda viingilio vya msamiati vilivyo imara kisarufi ambavyo vinasaidia kazi za NLP zinazofuata kama vile ulemishaji na uchanganuzi wa kimofolojia.

Jukwaa hilo pia linajumuisha kiolesura cha utafutaji kinachopatikana kwa umma na linasaidia kuuliza umbo la mzizi na lile lililotokana, kuchuja kwa kutumia vibango vya POS, na kusafirisha data kwa uchambuzi wa nje. Kwa mfano, huwawezesha watumiaji kuchunguza data ya msamiati kwa kuingiza maneno kamili au sehemu za maneno. Mfumo huu hurejesha fomu za mizizi, vitambulisho vya POS, na fomu zilizotokana, ikiwa ni pamoja na miundo yao ya mofolojia. Kwa mfano, hoja ya utafutaji kama vile "abuu" inarudisha maneno yote yanayotumia sehemu hiyo ya neno, iwe kama msingi au neno lililotokana nalo (Picha 9). Kiolesura hiki cha wazi na kinachoeleweka kirahisi kinarahisisha upatikanaji wazi wa hifadhidata ya msamiati, na kuwawezesha wanaisimu, watafiti wa NLP, na wanafunzi wa lugha kuchambua na kuchunguza mofolojia ya Kisomali kwa ufanisi. Muundo wa mfumo ulibuniwa kwa uwezo wa kupanuka, na kuruhusu muunganisho na zana za ziada za NLP katika siku zijazo.

Hatimaye, mfumo umebuniwa ili kuunga mkono umati wa kompyuta wa jamii kwa upanuzi wa baadaye wa rasilimali ya ulemishaji iliyotengenezwa, kuongeza uwezo wa kupanuka na kudumisha ubora wa data (Picha 2). Hii itahitaji watumiaji wapya na wafafanuzi wa data kujiandikisha na kupata idhini kabla ya kuchangia katika upanuzi wa data. Na kama ilivyo kwa data za sasa, mawasilisho yote ya baadaye yanahitaji kupitiwa na wasimamizi wataalamu kupitia mchakato wa uthibitishaji mtambuka ili kuhakikisha uthabiti katika uwekaji tagi za POS na mantiki ya unyambulishaji.

p04-01.png

Picha 2: Kipengele/mchakato wa umati wa kompyuta kwenye jukwaa

## 3.2 Muhtasari wa Seti ya Data

Kwa ujumla, tumekusanya korasi yenye mizizi 5,584 ya maneno ambapo jumla ya maumbo 78,629 yaliyotokana na kuwekewa tagi za PoS yalizalishwa. Kama ilivyofupishwa katika Jedwali 1, nomino zinajumuisha 56.73% (maneno 44,603) ya korasi, wakati vitenzi vinajumuisha 43.27% (maneno 34,026). Zaidi ya hayo, Jedwali 2 linaonyesha usambazaji wa kina wa mgawanyo kwa vikundi vidogo vya nomino na vitenzi.

Jedwali 1: Usambazaji wa seti ya data kwa aina kuu za maneno

p04-02.png

## 4 Tathmini ya Majaribio

Katika utafiti huu, tunapanua mbinu iliyopendekezwa na Mohamed na Mohamed (2023), ambayo ilianzisha mfumo wa hatua mbili wa ulemishaji wa lugha ya Kisomali (Picha 3). Kwa kifupi, mfumo huo ulianza na ujenzi wa msamiati kwa kukusanya na kuoanisha maneno ya mizizi na yaliyotokana kwa mikono kulingana na vigezo vilivyoelezwa vya lugha. Katika hatua ya pili, kanuni za kimofolojia zilizoandikwa zilitumika kulemisha maneno ambayo hayakupatikana katika msamiati. Mchanganyiko huu wa mbinu zinazotegemea msamiati na zile zinazotegemea kanuni ulitumika kufanya majaribio ya awali na kuthibitisha uwezekano wa matumizi ya korasi ya ulemishaji iliyoundwa katika kazi ya sasa.

p04-03.png

Picha 3: Mbinu ya ulemishaji inayotegemea msamiati na kanuni

Ingawa tathmini ya sasa inalenga mbinu za msingi wa kanuni, rasilimali iliyotengenezwa imeundwa kusaidia mifumo ya baadaye ya Kisomali ya NLP inayotegemea neva na LLM. Modeli kubwa ya lugha kwa kawaida hutegemea utenganishaji wa subword na mara nyingi hukumbana na changamoto na lugha zenye utajiri wa kimorfolojia wakati uongozi wa kimorfolojia wa wazi haupo. Jozi za mzizi na kitoleo zilizoratibiwa na ufafanuzi wa POS katika seti hii ya data zinaweza kutumika kuzalisha data zoezi iliyosimamiwa, kuunda vigezo vya tathmini, kuongoza usindikaji wa baada ya umbo, na kusaidia misururu mchanganyiko inayounganisha uigaji wa neva na vikwazo vya lugha. Hivyo, kazi hii hutoa msingi wa miundombinu ya lugha ambayo huongeza na kuwezesha mbinu za baadaye zinazoongozwa na data.

Jedwali 2: Usambazaji wa Miundo ya Kisarufi katika Seti ya Data ya Msamiati wa Kisomali

p05-01.png

Hasa, ili kutathmini uthabiti wa msamiati uliotengenezwa, hati 294 za maandishi ya Kisomali za urefu tofauti zilikusanywa, ambayo ilikuwa seti ya data mbalimbali inayofunika vikoa vingi vya mazungumzo ya umma ya mara kwa mara ya maandishi ya Kisomali yaliyotokana na majukwaa mbalimbali ya kidijitali, ikiwa ni pamoja na machapisho ya mitandao ya kijamii, BBC-Somali, na vyombo vingine vya habari vya mtandaoni vinavyothaminiwa. Korasi iligawanywa kwa makini katika vikoa 8 vya mada vinavyoakisi maeneo mashuhuri zaidi ya mazungumzo ya umma katika jamii ya Kisomali (Jedwali 3).

Jedwali 3: Usambazaji wa seti ya data ya majaribio kwa kila eneo

p05-02.png

Mbali na utofauti wa mada, seti ya data iligawanywa zaidi kulingana na ukubwa wa maandishi ili kukamata mabadiliko ya muundo na muktadha katika mazingira tofauti ya mawasiliano. Hasa, maandishi yaligawanywa katika makundi matatu: maandishi madogo, maandishi ya kati, na maandishi marefu (makala za habari zenye urefu kamili). Uainishaji huu ni muhimu kwa kutathmini algorithimu ya ulemishaji, kwani maandishi mafupi mara nyingi huonyesha utofauti mkubwa wa msamiati na muktadha finyu, huku maandishi marefu yakitoa miundo thabiti zaidi ya mazungumzo na maumbo tajiri zaidi ya kimofolojia.

Uchambuzi wa kiasi wa seti ya data ulionyesha kuwa maandishi madogo yalikuwa na wastani wa tokeni 86.56, maandishi ya kati yalikuwa na wastani wa tokeni 257.17, na maandishi marefu yalikuwa na wastani wa tokeni 563.79. Tofauti hii wazi katika urefu wa token inathibitisha ufanisi wa uainishaji kulingana na ukubwa na inatoa msingi imara wa kutathmini utendaji wa mfumo katika aina mbalimbali za maandishi ya Kisomali. Kwa kuingiza uainishaji huu kulingana na ukubwa, seti ya data inatoa msingi imara wa kutathmini utendaji wa mfumo katika aina mbalimbali za maandishi ya Kisomali (Picha 4).

p05-03.png

Picha 4: Usambazaji wa urefu wa vipashio msingi vya hati

Baada ya uchakataji wa awali, korasi ilisawazishwa kwa kuondoa alama za uakifishaji, vipashio msingi vya nambari, na maneno ya kawaida ya kusitisha, na kuacha tu maudhui ya maandishi yaliyosafishwa kwa uchambuzi. Hatua hii ilikuwa muhimu ili kuhakikisha kuwa usindikaji wa kimofolojia ulifanya kazi tu kwenye vitengo vyenye maana ya kiisimu. Seti ya data iliyosafishwa ilijaribiwa baadaye kwa kutumia mfumo wetu wa ulemishaji unaotegemea kanuni, ambao unachanganya rasilimali za msamiati na kanuni za kimofolojia maalum za Kisomali.

Ili kuweka katika muktadha utendaji wa mfumo uliopendekezwa wa ulemishaji unaotumia msamiati na kanuni, tunaulinganisha na misingi miwili rahisi. Msingi wa kwanza ni utafutaji wa msamiati pekee, ambapo vipashio msingi hulinganishwa moja kwa moja dhidi ya hifadhidata ya msamiati bila kutumia sheria za mofolojia; vipashio msingi visivyolingana havijatatuliwa. Baseline ya pili ni ramani ya utambulisho, ambapo kila kipashio msingi kinarudishwa bila kubadilishwa kama lemma yake yenyewe. Misingi hii inatoa marejeleo ya kikomo cha chini ambayo husaidia kubainisha kiasi cha mchango wa kanuni za kimofolojia zaidi ya ufikiaji wa msamiati.

Tathmini ilionyesha kuwa mfumo ulifanikiwa kulemisha na kufafanua zaidi ya asilimia 51 ya vipashio msingi, ukivipunguza kuwa mizizi yake ya kimsingi na wakati huo huo ukiviwekea vitambulisho sahihi vya aina za maneno (POS). Matokeo haya mawili ni muhimu kwa kazi za NLP zinazofuata, kwani si tu yanasanifisha tofauti za msamiati bali pia yanatoa taarifa za kisintaksia na kisarufi ambazo zinaweza kuboresha matumizi kama vile uainishaji wa maandishi, tafsiri ya mashine, na utafutaji wa habari.

p06-01.png

Picha 5: Uwiano wa vipashio msingi vilivyolemishwa kwa mafanikio dhidi ya vipashio msingi visivyotatuliwa

Zaidi ya hayo, pamoja na tofauti za kiwango cha kikoa, tulichunguza jinsi ukubwa wa maandishi ulivyoathiri matokeo ya ulemishaji. Matokeo yanaonyesha uhusiano wazi kati ya urefu wa maandishi na utendaji wa mfumo. Maandishi mafupi yalifikia kiwango cha juu zaidi cha utatuzi, huku takriban asilimia 60 ya vipashio msingi vikipewa lemma na lebo ya POS inayohusiana iliyotokana na msamiati. Kinyume chake, maandishi ya urefu wa kati yalifikia asilimia 47 ya kutatua, wakati maandishi marefu yalirekodi utendaji wa chini zaidi.

Mwelekeo huu unaweza kuelezewa na sifa za kimuundo za ukubwa tofauti wa maandishi. Maandishi mafupi, kama vile machapisho ya mitandao ya kijamii na maoni ya watumiaji, huwa na vipashio msingi vichache na miundo rahisi ya kimofolojia, hivyo kuyafanya yafae zaidi kwa ulemishaji unaotegemea kanuni. Maandiko ya urefu wa wastani, ingawa yanatoa muktadha tajiri, mara nyingi yanajumuisha utofauti mkubwa wa msamiati na miundo tata zaidi ya unyambulishaji, ambayo hutoa changamoto kwa mifumo yenye msingi wa kanuni. Maandishi marefu, kama vile makala ya habari yenye urefu kamili na ripoti za uchambuzi, ni vigumu hasa kutokana na marudio yao ya juu ya mchanganyiko, utokanaji, na msamiati adimu, ambayo huongeza idadi ya vipashio msingi visivyotatuliwa.

p06-02.png

Picha 6: Usahihi wa ulemishaji (asilimia ya vipashio msingi vilivyopunguzwa kwa mafanikio hadi maumbo ya mizizi) katika makundi ya urefu wa maandishi

Ili kutathmini zaidi uthabiti wa kilemishaji kinachotegemea kanuni, tulitathmini utendaji wake katika vikoa tofauti vya mada ndani ya korasi. Matokeo yanaonyesha tofauti kubwa katika viwango vya utatuzi kulingana na kikoa. Hasa, wastani wa idadi ya vipashio msingi vilivyofaulu kufanyiwa ulemishaji na kupewa lebo za POS ulikuwa wa juu zaidi katika Biashara (asilimia 72.38), ukifuatiwa na Elimu (asilimia 49.38) na Siasa (asilimia 46.14), huku makundi mengine ya maandishi yakitatua asilimia 45.

Usambazaji huu unapendekeza kwamba vikoa kama vile biashara vilinufaika kutokana na ukawaida wa juu wa msamiati na mwingiliano imara na msamiati uliosanifiwa, na kusababisha kiwango kikubwa zaidi cha utatuzi. Kinyume chake, makundi kama teknolojia, afya, na michezo yalionyesha utatuzi wa chini.

Jedwali 4: Asilimia ya maneno yaliyolemishwa kwa kila kikoa cha maandishi

p06-03.png

## 5 Mjadala

Utafiti huu unaonyesha matumizi ya mbinu inayotegemea maarifa ya kiisimu na msingi thabiti wa kijarabati ili kujenga rasilimali kubwa ya ulemishaji kwa lugha ya Kisomali kwa kuzingatia lahaja ya maandishi ya MAXAA TIRI. Mfumo wetu wa ukusanyaji wa data na uchambuzi ulibuniwa ili kushika asili ya lugha, utofauti wa kimorfolojia, na kufunika kwa eneo, ambayo yote ni mahitaji muhimu ya kutathmini mifumo ya NLP katika mazingira yenye rasilimali chache.

Tulikusanya jumla ya maneno 5,584 ya mizizi yaliyothibitishwa kwa lugha yaliyotolewa kwenye majukwaa yenye sifa ya msingi wa korasi na kuhalalishwa kikamilifu na wanaisimu wa Kisomali ili kupunguza kelele na kuhakikisha usahihi. Maneno haya ya mizizi yalipanuliwa kuwa viambajengo 78,629 vilivyowekewa lebo za POS, na hivyo kuunda rasilimali kamili. Hifadhidata ya msamiati iliyopatikana inanasa sifa za kiambatanishi na za unyambuaji wa lugha ya Kisomali, jambo ambalo linatoa msingi imara kwa matumizi ya kazi zinazofuata, ikiwemo ulemishaji, uwekaji lebo wa POS, utafutaji wa taarifa, na uainishaji.

Ili kuhifadhi usawa wa kimuundo na uadilifu wa data, utafiti huu unatambulisha jukwaa la mtandaoni la ufafanuzi na usimamizi linalotumia usanifu wa hifadhidata ya uhusiano na uthibitishaji wa wakati halisi ili kuzuia urudufishaji. Crowdsourcing iliyodhibitiwa, ikiwa chini ya uthibitisho wa wataalamu, ilihakikishia usahihi wa lugha. Mikakati kama hiyo ya ufafanuzi mseto inazidi kuakisi mazoea bora katika NLP ya rasilimali chache, ambapo ufafanuzi wa kimanual kabisa hauwezekani na mbinu za kiotomatiki kabisa zina hatari ya kueneza kelele. Tathmini za kimajaribio kwenye hati 294 zinazofunikia nyanja nyingi za maandishi na makundi ya urefu zilionyesha muonekano wazi wa utendaji. Maandishi mafupi, hasa yale ya mitandao ya kijamii, yalifikia usahihi wa juu zaidi wa ulemishaji (takriban 60%), jambo linalotokana na miundo rahisi ya kisintaksia na kupungua kwa utata wa kimofolojia. Kwa upande mwingine, makala za habari ndefu zilionyesha usahihi mdogo kutokana na ongezeko la utofauti wa maneno na mifumo migumu ya utokanaji.

Uchambuzi maalum wa kikoa ulithibitisha zaidi kwamba mifumo inayotegemea sheria inategemea sana kiwango cha muundo katika maandishi. Baadhi ya nyaraka za kibiashara zilizoandikwa zilifikia usahihi wa asilimia 72.38, zikifaidika kutokana na istilahi sanifu na zinazojirudia kama vile 'heshiis' (mkataba), 'maalgashi' (uwekezaji), 'deyn' (mkopo), 'dakhliga' (mapato) na 'shirkad' (kampuni), ambazo zinalingana kikamilifu na msamiati uliojengwa. Kinyume chake, nyanja kama teknolojia na afya zilionyesha utendaji dhaifu labda kwa sababu zinajumuisha:

Neno la mkopo, k.m., 'kombiyuutar' (kompyuta), 'antibaayootik' (antibiotiki), n.k.

Code-switching, e.g., 'waxaan updategareeyay system-ka' (I updated the system), etc.

Kutokuwa na usawa wa herufi, kwa mfano, 'cafimaad/ caafimaad' (afya), n.k.

Matokeo haya yanaonyesha kwamba utofauti wa seti ya data, si tu katika muundo wa lugha, bali pia katika kikoa na urefu wa maandishi, ni muhimu kwa tathmini imara ya mfumo. Vipengele hivi vinatoa changamoto kwa mbinu za kideterministi kwa kuongeza viwango vya nje ya msamiati na utata wa kimofolojia. Zaidi ya hayo, mabadiliko ya utendaji ulioonekana yanaonyesha zaidi vikwazo vya mifumo ya kanuni katika kushughulikia tofauti za lahaja, kubadilishana lugha, na kutokuwa na usawa wa herufi.

Kwa ujumla, utafiti huu unawasilisha msamiati wa kwanza wa ulemishaji na zana ya ufafanuzi inayotegemea mtandao ambayo ilisababisha rasilimali ya NLP ya Kisomali iliyothibitishwa kwa lugha pamoja na tathmini yake ya awali ya kijarabati kwenye seti mbalimbali za data za majaribio zinazoonyesha utendaji wenye matumaini. Matokeo ya utafiti pia yanahamasisha ujumuishaji wa rasilimali za maneno zilizohifadhiwa na takwimu na mbinu za uundaji wa mifano ya neva ili kufikia ujumlisho mkubwa zaidi katika lugha ngumu za mofolojia, zenye rasilimali ndogo.

## 6 Hitimisho

Utafiti huu ulitengeneza miundombinu inayoweza kupanuka na yenye msingi wa kilugha kwa ajili ya nyenzo za Kisomali za NLP, ukisonga mbele zaidi ya uthibitisho wa dhana ili kuunda msamiati wa ulemishaji unaoweza kutumika tena. Kazi hiyo ilitoa hifadhidata kubwa iliyothibitishwa na mtaalamu inayounganisha mizizi 5,584 na zaidi ya vinyambuo 78,629 vyenye tagi za POS, ikiungwa mkono na jukwaa la ufafanuzi mtandaoni na la umati wa kompyuta linalowezesha upanuzi endelevu wa data siku zijazo. Majaribio ya kitaalamu katika hati 294 zinazoshughulikia nyanja mbalimbali na urefu tofauti wa maandishi yalionyesha kuwa mkabala wa kamusi na unaotegemea kanuni uliojengwa kwenye seti ya data iliyotengenezwa unaweza kulemisha zaidi ya asilimia 51 ya vipashio msingi kwa jumla. Kwa usahihi zaidi, utendaji ulitofautiana kati ya maeneo, na usahihi wa juu ulionekana katika maandishi ya biashara (72%). Mfumo huo pia ulifanya vizuri zaidi kwenye maudhui mafupi na yasiyo na utata, kama vile maoni ya mitandao ya kijamii.

Utafiti wa siku zijazo unaohusiana na kazi hii utalenga mwelekeo ufuatao:

Kupanua hifadhidata ya msamiati kupitia umati wa kompyuta uliodhibitiwa na ufafanuzi unaosukumwa na jamii ili kuongeza ufunikaji wa kikoa na uwezo wa kupanuka.

Kushughulikia tofauti za lahaja, mofolojia isiyo ya kawaida, kutokuwa na uthabiti wa tahajia, na istilahi zilizokopwa kupitia mbinu mseto za kiisimu-neuroni.

Kuunganisha mbinu za ujifunzaji wa mashine na kujifunza kwa kina ili kukamilisha mfumo unaotegemea sheria ili kuwezesha ulemishaji unaozingatia muktadha.

Kutumia uhamishaji wa mafunzo kati ya lugha kwa lugha nyingine zenye mofolojia changamano kama vile Amhariki na Kiarabu.

Kwa ujumla, makala hii inathibitisha korasi ya msamiati mpya kwa Kisomali na mbinu inayoweza kurudiwa kwa lugha nyingine zisizo na rasilimali za kutosha, ikionyesha jinsi utaalamu wa lugha, ushiriki wa jamii, na mbinu za kikompyuta zinavyoweza kukutana ili kujenga mifumo endelevu ya NLP kwa lugha zisizowakilishwa vizuri.

## Upatikanaji wa Data

Seti za data zimefanywa kuwa zimepatikana kwa umma kwa jamii ya utafiti kwenye ukurasa huu wa GitHub.

## Maelezo

1 http://annot.just.edu.so/

2 https://github.com/ShafieAbdi/

## Marejeo

David Adelani, Jesujoba Alabi, Angela Fan, Julia Kreutzer, Xiaoyu Shen, Machel Reid, Dana Ruiter, Dietrich Klakow, Peter Nabende, Ernie Chang, Tajuddeen Gwadabe, Freshia Sackey, Bonaventure F. P. Dossou, Chris Emezue, Colin Leong, Michael Beukman, Shamsuddeen Muhammad, Guyo Jarso, Oreen Yousuf, and 26 others. 2022. A few thousand translations go a long way! leveraging pre-trained models for African news translation. In Proceedings of the 2022 Conference of the North American Chapter of the Association for Computational Linguistics: Human Language Technologies, pages 3053-3070, Seattle, United States. Association for Computational Linguistics.

David Ifeoluwa Adelani. 2025. Natural language processing for african languages. arXiv preprint arXiv:2507.00297.

David Ifeoluwa Adelani, Marek Masiak, Israel Abebe Azime, Jesujoba Alabi, Atnafu Lambebo Tonja, Christine Mwase, Odunayo Ogundepo, Bonaventure FP Dossou, Akintunde Oladipo, Doreen Nixdorf, and 1 others. 2023. Masakhanews: News topic classification for african languages. In Proceedings of the 13th International Joint Conference on Natural Language Processing and the 3rd Conference of the Asia-Pacific Chapter of the Association for Computational Linguistics (Volume 1: Long Papers), pages 144-159.

Jesujoba O Alabi, David Ifeoluwa Adelani, Marius Mosbach, and Dietrich Klakow. 2022. Adapting pre-trained language models to african languages via multilingual adaptive fine-tuning. arXiv preprint arXiv:2204.06487.

Abdisalam Badel, Ting Zhong, Wenxin Tai, and Fan Zhou. 2023. Somali information retrieval corpus: Bridging the gap between query translation and dedicated language resources. In Proceedings of the 2023 conference on empirical methods in natural language processing, pages 7463-7469.

Toms Bergmanis and Sharon Goldwater. 2018. Context sensitive neural lemmatization with lematus. In 16th annual conference of the North American chapter of the association for computational linguistics: human language technologies, pages 1391-1400. Association for Computational Linguistics (ACL).

Cheikh Bamba Dione. 2021. Multilingual dependency parsing for low-resource african languages: Case studies on bambara, wolof, and yoruba. Proceedings of the International Conference on Parsing Technologies (IWPT).

Shai Gordin, Aleksi Sahala, Shahar Spencer, and Stav Klein. 2025. Evacun 2025 shared task: Lemmatization and token prediction in akkadian and sumerian using llms. In Proceedings of the Second Workshop on Ancient Language Processing, pages 242-250.

Nizar Habash and Bonnie Dorr. 2003. A categorial variation database for english. Technical report.

Haibin Liu, Tom Christiansen, William A Baumgartner Jr, and Karin Verspoor. 2012. Biolemmatizer: a lemmatization tool for morphological processing of biomedical text. Journal of biomedical semantics, 3(1):3.

Enrique Manjavacas, Ákos Kádár, and Mike Kestemont. 2019. Improving lemmatization of non-standard languages with joint learning. arXiv preprint arXiv:1903.06939.

Irene Masiringi Mathayo and Alfred Malengo Kondoro. 2024. Unveiling swahili verb conjugations: A comprehensive dataset for low-resource nlp. In Proceedings of the 2024 8th International Conference on Natural Language Processing and Information Retrieval, pages 149-156.

Aleksandra Miletić and Janine Siewert. 2023. Lemmatization experiments on two low-resourced languages: Low saxon and occitan. In Tenth Workshop on NLP for Similar Languages, Varieties and Dialects (VarDial 2023), pages 163-173.

Muhidin A Mohamed, Shuab D Ahmed, Yahye A Isse, Hanad M Mohamed, Fuad M Hassan, and Houssein A Assowe. 2025. Detection of somali-written fake news and toxic messages on the social media using transformer-based language models. arXiv preprint arXiv:2503.18117.

Shafie Abdi Mohamed and Muhidin Abdullahi Mohamed. 2023. Lexicon and rule-based word lemmatization approach for the somali language. arXiv preprint arXiv:2308.01785.

Siraj Mohammed. 2020. Using machine learning to build pos tagger for under-resourced language: the case of somali. International Journal of Information Technology, 12(3):717-729.

Abdillahi Nimaan, Pascal Nocéra, and Jean-François Bonastre. 2006. Towards automatic transcription of somali language. In Proceedings of the Fifth International Conference on Language Resources and Evaluation (LREC'06).

Antoine Nzeyimana and Andre Niyongabo Rubungo. 2022. Kinyabert: a morphology-aware kinyarwanda language model. Proceedings of the Association for Computational Linguistics (ACL).

Aleksi Sahala, Tero Alstola, Jonathan Valk, and Krister Lindén. 2023. Lemmatizing and pos-tagging akkadian with babylemmatizer and dictionary-based postcorrection. In CLARIN Annual Conference, pages 111-119. CLARIN ERIC.

Ranka Stanković, Cvetana Krstev, Ivan Obradović, Biljana Lazić, and Aleksandra Trtovac. 2016. Rule-based automatic multi-word term extraction and lemmatization. In LREC, pages 507-514.

Jiayi Wang, David Adelani, Sweta Agrawal, Marek Masiak, Ricardo Rei, Eleftheria Briakou, Marine Carpuat, Xuanli He, Sofia Bourhim, Andiswa Bukula, Muhidin Mohamed, Temitayo Olatoye, Tosin Adewumi, Hamam Mokayed, Christine Mwase, Wangui Kimotho, Foutse Yuehgoh, Anuoluwapo Aremu, Jessica Ojo, and 39 others. 2024. AfriMTE and AfriCOMET: Enhancing COMET to embrace under-resourced African languages. In Proceedings of the 2024 Conference of the North American Chapter of the Association for Computational Linguistics: Human Language Technologies (Volume 1: Long Papers), pages 5997-6023, Mexico City, Mexico. Association for Computational Linguistics.

## A Kiambatisho

Kiambatisho A: Kupakia maneno ya mzizi yanayokubaliwa

## B Kiambatisho

Kiambatisho B: Ufafanuzi wa maneno ya mizizi

## C Kiambatisho

Kiambatisho C: Kutafuta maneno

## D Kiambatisho

Kiambatisho D: Kiolesura cha Ukurasa wa Mwanzo

p10-01.png

Picha 7: Kupakia maneno ya mzizi yanayokubaliwa jukwaani

p10-02.png

Picha 8: Ufafanuzi wa Data

p11-01.png

Picha 9: Zana ya ufafanuzi: kiolesura cha kutafuta neno

p11-02.png

Picha 10: Zana ya Ufafanuzi: Kiolesura cha Ukurasa wa Nyumbani
