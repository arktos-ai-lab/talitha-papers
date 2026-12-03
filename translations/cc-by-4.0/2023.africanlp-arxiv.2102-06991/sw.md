> Machine translation (sw) of "The first large scale collection of diverse Hausa language datasets" by Isa Inuwa-Dutse, https://arxiv.org/abs/2102.06991, licensed Creative Commons Attribution 4.0 International (https://creativecommons.org/licenses/by/4.0/). Translation by Ernst van Gassen (Arktos AI Lab), made with open models (fix-deepseek-v4-pro, glossary, madlad-7b, opus-mt, qwen3.6-27b); checked against the original by automated review, and sentences with errors were replaced by another open-model translation; not reviewed by a human; changes were made.

## Mkusanyiko wa kwanza mkubwa wa data za lugha mbalimbali za Hausa

Isa Inuwa-Dutse

**Taasisi**  
Isa Inuwa-Dutse  
School of Computer Science  
University of St Andrews, UK  


## Muhtasari

Lugha ya Hausa ni ya familia ya Afroasiatic, na ina wasemaji wa lugha ya kwanza zaidi kuliko lugha yoyote nyingine ya Afrika kusini mwa Sahara. Huku wengi wa wazungumzaji wake wakiishi katika maeneo ya Kaskazini na Kusini mwa Nigeria na Jamhuri ya Niger, mtawalia, inakadiriwa kuwa zaidi ya watu milioni 100 wanazungumza lugha hiyo. Kwa hivyo, ikifanya iwe moja ya lugha za Chadic zinazozungumzwa sana. Ingawa Kihausa kinachukuliwa kuwa lugha iliyochunguzwa na kurekodiwa vizuri miongoni mwa lugha za Afrika za kusini mwa Sahara, inachukuliwa kuwa lugha yenye rasilimali chache kutoka kwa mtazamo wa uchakataji wa lugha asilia (NLP) kutokana na rasilimali chache zinazopatikana kutumika katika shughuli zinazohusiana na NLP. Hii ni hali ya kawaida kwa lugha nyingi barani Afrika; hivyo, ni muhimu kuziongezea lugha hizo rasilimali zitakazosaidia na kuharakisha kasi ya kutekeleza kazi mbalimbali za mkondo wa chini ili kukidhi mahitaji ya jamii ya kisasa. Ingawa kuna seti za data muhimu, hasa kutoka kwa tovuti za habari na maandiko ya kidini, utofauti zaidi unahitajika katika korasi.

Tunatoa mkusanyiko mkubwa wa data iliyochaguliwa kwa makini inayojumuisha umbo rasmi na lisilo rasmi la lugha kutoka kwa tovuti zinazoweza kukanushwa na mitandao ya kijamii ya mtandaoni, mtawalia. Mkusanyiko huu ni mkubwa na wa aina nyingi zaidi kuliko mikusanyiko iliyopo kwa kutoa seti ya kwanza na kubwa zaidi ya machapisho ya data ya mitandao ya kijamii ya Hausa ili kukamata mambo ya kipekee katika lugha. Mkusanyiko huo pia unajumuisha seti ya data sambamba, ambayo inaweza kutumika kwa kazi kama vile tafsiri ya mashine na matumizi katika maeneo kama vile ugunduzi wa maudhui ya mtandaoni ya uongo au ya uchochezi. Tunaelezea mchakato wa utunzaji – kutoka ukusanyaji, usindikaji wa awali na jinsi ya kupata data – na kupendekeza baadhi ya matatizo ya utafiti ambayo yanaweza kushughulikiwa kwa kutumia data hiyo.

## Maneno Muhimu

Lugha ya Hausa, Lugha ya Afrika, Seti ya Data ya Hausa, Lugha Yenye Rasilimali Chache, Uchakataji wa Lugha Asilia

## 1. Utangulizi

Lugha ya Hausa ni moja ya lugha za Chadic zinazozungumzwa sana, ambayo ni sehemu ya phylum ya Afroasiatic. Wengi wa wazungumzaji wake wanaishi katika maeneo ya Kaskazini na Kusini mwa Nigeria na Jamhuri ya Niger, mtawalia, inakadiriwa kwamba zaidi ya watu milioni 100 huzungumza lugha hiyo. Nchi nyingi za Afrika Magharibi na nchi za kusini mwa Sahara huitumia Kihausa kama lugha ya mawasiliano mapana, hivyo kuifanya kuwa mojawapo ya lugha za Kichadi zinazozungumzwa kote barani [1]. Mikoa mikuu ya Hausa nchini Nigeria ni Kano, Sokoto, Jigawa, Zaria, na Katsina. Kielelezo 1 kinaonyesha taswira ya mageuzi ya kifilojenetiki ya lugha ya Hausa. Kielelezo hicho kinaonyesha familia ya lugha na asili ya tahajia ya lugha. Lugha ya Kihausa hutegemea alfabeti za Kiarabu na Kilatini (konsonanti na irabu zote mbili). Ajami ni toleo la Kiarabu la Hausa iliyoandikwa ambayo imekuwepo kwa wingi katika ardhi ya Hausa kabla ya ukoloni, na hati ya Boko inategemea alfabeti ya Kilatini, ambayo imeenezwa tangu mwanzo wa ukoloni katika ardhi ya Hausa.

p02-01.png

Kielelezo 1: Familia ya lugha na asili ya tahajia ya lugha ya Kihausa. Ajami ni aina ya maandishi ya Kihausa yanayotegemea herufi za Kiarabu, na herufi za boko zinatengenezwa kulingana na herufi za Kilatini.

Msukumo. Katika harakati za kufanya kompyuta ziwe rahisi kutumia lugha asilia kupitia zana muhimu za kikompyuta, seti za data husika zinakusanywa ili kusaidia kazi mbalimbali za mkondo wa chini. Kama ilivyotajwa awali, Kihausa kinachukuliwa kuwa lugha iliyochunguzwa na kurekodiwa vizuri miongoni mwa lugha za Afrika za kusini mwa Sahara [1], lakini ni lugha yenye rasilimali chache kutoka kwa mtazamo wa NLP kutokana na rasilimali chache za kufanya shughuli zinazohusiana na NLP. Kwa sababu hii ni hali ya kawaida kwa lugha nyingi barani Afrika [2], ni muhimu kuziongezea lugha hizo rasilimali zitakazosaidia na kuharakisha kasi ya kutekeleza kazi mbalimbali za mkondo wa chini ili kukidhi mahitaji ya jamii ya kisasa. Ijapokuwa Google LLC ina ufikiaji wa toni za data mbalimbali, ushahidi wa visa vya mtu mmoja mmoja unaonyesha kwamba mfumo wake wa unukuzi uliowekwa katika mawasiliano ya video (Meet) hufanya vibaya katika kutambua usemi wa Kihausa.

Kwa tathmini ya msingi ya ufanisi wa injini ya kutafsiri ya Google katika lugha ya Hausa, Vielelezo 2 na 3 vinaonyesha baadhi ya mifano ya maandishi ya Hausa yaliyotafsiriwa kwa kutumia mfumo wa kutafsiri. Tofauti katika vielelezo (2 na 3) inaweza kuhusishwa na ukosefu wa data za kutosha na zinazofaa kwa ajili ya mafunzo ya mifano ya lugha husika. Baadhi ya maneno yasiyo rasmi au ya siku kwa siku yanayotumiwa katika lugha hiyo yanaweza kupatikana tu kupitia mitandao ya kijamii, wala si tovuti za habari au maandishi ya kidini. Miongoni mwa athari za tafsiri isiyo sahihi ni ufasiri usio sahihi au ufasiri wa matukio nje ya muktadha. Mojawapo ya sababu za changamoto zilizotajwa hapo juu ni ukosefu wa seti mbalimbali za data kutoka vyanzo mbalimbali katika wingi mkubwa ambao utawezesha maendeleo ya rasilimali muhimu na zana zenye aina mbalimbali za maombi katika kufichua maana katika data. zifuatazo ni motisha kwa ajili ya kutekeleza utafiti huu:

rasilimali zilizopo za NLP kwa kazi za chini ya mkondo katika lugha ya Hausa hutegemea zaidi makusanyo rasmi ya maandishi hasa kutoka tovuti za habari, kama vile BBC Hausa Service na VOA Hausa Service. Wengine ni pamoja na seti za data sambamba kutoka kwa maandishi ya kidini kama vile [3] na Tanzil kwa ajili ya kazi kama vile utambuzi wa kiotomatiki wa usemi, utambuzi wa huluki zenye majina (NER) na uainishaji wa aina za maneno. Hivyo, korasi zilizopo za Kihausa zinakabiliwa na utofauti mdogo na upatikanaji wa data za ukweli wa msingi kwa ajili ya kazi za mkondo wa chini za kiwango kikubwa.

p03-01.png

Picha 2: Baadhi ya mifano ya maandishi yaliyotafsiriwa kwa lugha ya Hausa kwa kutumia injini ya kutafsiri ya Google. Maandishi katika paneli A, B, C na D yametafsiriwa vibaya. Matumizi ya alama ya mshangao (!), motsin rai kwa lugha ya Hausa, katika paneli D yamebadilisha ujumbe kwa kiasi kikubwa.

p03-02.png

Picha 3: Mifano mingine ya matini za Hausa ambazo zimetafsiriwa vibaya. Matini, hasa za methali, katika paneli A, B, C na D ni mifano ya mazingira ya kawaida ya mazungumzo.

Hakuna mkusanyiko uliopo unaojulikana wa seti za data za Kihausa zilizoratibiwa kutoka majukwaa ya mitandao ya kijamii, kwa hivyo, kuna haja ya seti za data mbalimbali kusaidia kazi mbalimbali zinazohusiana na NLP.

Lugha nyinginezo zimepokea michango mikubwa zikilinganishwa na lugha ya Kichadi iliyoenea zaidi (Kihausa). Kwa mfano, HLT kwa Lugha za Afrika [4] inajikita hasa kwenye Yoruba na Igbo.

Makala hii inalenga kushughulikia pengo lililotajwa hapo juu kwa kufanya seti za data zinazohusika zipatikane ambazo zitawezesha kazi za mkondo wa chini.

Michango. Lengo kuu la utafiti huu ni kuchangia seti mbalimbali za data ili kusaidia utafiti wa NLP unaotegemea lugha ya Hausa. Kuzingatia matatizo hayo hapo juu, utafiti huu unatoa michango ifuatayo:

ili kuiongezea lugha rasilimali za manufaa zitakazowezesha kazi za baadaye, tunatoa mkusanyiko mpana wa seti za data zilizokusanywa zinazojumuisha aina rasmi na zisizo rasmi za lugha kutoka kwenye tovuti zinazoweza kukanushwa na mitandao ya kijamii ya mtandaoni, kwa mtiririko huo. Kulingana na vyanzo vya ukusanyaji, korasi hii ina kategoria mbili pana: Kategoria ya Social Stream (Sehemu ya 3.1) na Kategoria ya Website and Blog (Sehemu ya 3.2). Kundi la Social Stream linajumuisha data ya Twitter kutoka kwa watumiaji wanaoshirikiana kwa lugha ya Kihausa, na kundi la Website and Blog linapatikana kupitia ukusanyaji kwa web scraping wa tovuti na blogi zinazohusika. Mkusanyiko huo pia unajumuisha data sambamba, ambayo inaweza kutumika kwa kazi za usindikaji wa lugha asilia na tafsiri ya mashine yenye eneo la matumizi pana.

kwa sababu data hiyo inatoka katika vyanzo mbalimbali – tovuti za habari na serikali, machapisho ya blogu na majukwaa ya mitandao ya kijamii – mkusanyiko huo unahusu vipengele vingi vya maisha ya kijamii. Zaidi ya hayo, kuingizwa kwa data za mitandao ya kijamii kutasaidia katika kuteka sifa za kipekee za lugha hiyo na jinsi semi za mazungumzo ya kawaida zinavyojitokeza katika lugha hiyo.

tunatoa seti ya data sambamba ya ziada ili kusaidia kazi za mkondo wa chini kama vile tafsiri ya mashine na mifumo ya utambuzi wa usemi kiotomatiki.

tunawasilisha mchakato wa kurahisisha mchakato wa kupata data mbalimbali zaidi kwa lugha ya Hausa kutoka majukwaa ya mitandao ya kijamii. Tunaelezea jinsi ya kupata toleo la hydrated la data na kupendekeza baadhi ya matatizo ya utafiti ambayo yanaweza kutatuliwa kwa kutumia data hiyo.

Sehemu iliyobaki ya makala hii imeundwa kama ifuatavyo. Sehemu ya 2 inatoa muhtasari wa utafiti unaohusika na Sehemu ya 3 inatoa maelezo ya kina ya ukusanyaji na usindikaji wa data. Sehemu ya 4 inahitimisha utafiti na kujadili baadhi ya kazi za baadaye.

## 2. Kazi Zinazohusiana

Kama lugha kuu inayozungumzwa miongoni mwa lugha za Afrika Kusini mwa Jangwa la Sahara, lugha ya Kihausa inakadiriwa kuwa na wasemaji zaidi ya milioni 100. Kijiografia, lahaja kuu za lugha hiyo zinajumuisha Hausa ya Mashariki (k.mf. Kano), Hausa ya Magharibi (k.mf. Sokoto) na lahaja za Aderanci kutoka Niger. Hausa inachukuliwa kuwa lugha iliyochunguzwa na kurekodiwa vizuri miongoni mwa lugha za Afrika Kusini mwa Jangwa la Sahara [1], hata hivyo, kutoka mtazamo wa NLP, inatazamwa kama lugha yenye rasilimali chache kutokana na uhaba wa nyenzo za isimu kompyuta. Hii ni kawaida kwa lugha nyingi katika Afrika. Kuna idadi inayokua ya utafiti unaochunguza vipengele mbalimbali vya lugha. Yanayovutia katika utafiti huu ni juhudi zinazoendelea za kuboresha lugha kwa vipimo vifuatavyo.

Korasi iliyopo. Kwa mtazamo wa isimu tarakilishi, Kihausa kinaainishwa kama lugha yenye rasilimali chache kutokana na rasilimali chache za kuchanganua lugha hiyo kwa njia ya kitarakilishi na kusaidia kazi zinazofuata. Lugha nyinginezo zimepokea mchango mkubwa zinapolinganishwa na lugha ya Kichadi iliyoenea zaidi (Kihausa) inayozungumzwa sana barani Afrika. Kwa ujumla, kuna nyenzo chache za kilugha za kutegemeza kazi za NLP zinazohusu lugha za Kiafrika. Seti za data sambamba zinazotumika kwa kawaida kwa kazi za NLP, kama vile Tafsiri ya Mashine, zinajumuisha (1) seti ya data ya Tanzil, ambayo ni tafsiri ya Qurani Mtakatifu katika lugha mbalimbali ikiwemo Hausa. (2) JW300 dataset [3] yenye sentensi sambamba na lugha mbalimbali, na inatumiwa katika Mradi wa Masakhane 2 kuwa takwimu zisizokosea za utekelezaji huru. Hadi sasa, Mradi wa Masakhane ni moja ya juhudi kubwa za ushirikiano wa kuunga mkono maendeleo ya lugha za Kiafrika kupitia maendeleo na msaada wa rasilimali za lugha za wazi na zana kwa lugha za Kiafrika [2]. Kazi ya [5] ilibainisha ukosefu wa seti ya data sambamba na mbalimbali ya kutosha kwa ajili ya tafsiri ya lugha. Jambo hilo lilifanya waandishi waanze mradi uliokusudiwa kuboresha uwezo wa tafsiri ya mashine kwa lugha yenye rasilimali chache. Data hii inajumuisha korasi sambamba ya Kihausa–Kiingereza, ambayo ni muhimu kwa tafsiri na kama kigezo cha tathmini kwa Tafsiri ya Mashine ya Neva (NMT) ya Kiingereza–Kihausa.

Mifano ya Lugha. Kazi ya [6] inachangia mfano wa upachikaji wa maneno unaotegemea Kihausa ambao umefunzwa kwenye maandishi yaliyorasimishwa kutoka tovuti za habari na maandiko ya kidini ili kusaidia kazi zinazofuata. Kwa kutambua upungufu wa mifano iliyofundishwa kwa kutumia lugha zenye rasilimali nyingi (kama vile Kiingereza) kuhamishwa kwa ajili ya mafunzo ya lugha zenye rasilimali chache (kama vile Hausa), kazi ya [7] inategemea mifano ya Transformer ya lugha nyingi ili kuboresha usahihi na ufanisi wa mifano ya lugha zenye rasilimali chache. Matumizi ya data set mbalimbali kutoka vyanzo mbalimbali kama vile mitandao ya kijamii zitaimba katika kushika sifa maalum za lugha, hivyo kuboresha mifano ya lugha.

Kazi za mkondo wa chini katika lugha zenye rasilimali chache. Kuna seti za data sambamba zinazohusika zilizopo ili kusaidia kazi za mkondo wa chini kama vile tafsiri ya mashine na mifumo ya utambuzi wa usemi wa moja kwa moja (ASR). Kutokana na uhaba wa rasilimali zinazopatikana ili kurahisisha Teknolojia ya Lugha za Binadamu (HLT), kazi ya [4] imelenga katika teknolojia ya usemi kwa baadhi ya lugha za asili zinazotawala nchini Nigeria [4]. Vile vile, kazi ya [8] inawasilisha hifadhidata ya maandishi na usemi, rasilimali za usemi zilizonakiliwa, katika lugha ya Kihausa. Mkusanyiko wa usemi unatokana na mradi wa GlobalPhone ([9]), na sehemu ya maandishi imekusanywa kutoka kwenye tovuti zinazotumia lugha ya Hausa, hasa tovuti za habari. Wakitumia seti za data zilizokusanywa, waandishi wanabuni mfumo wa ASR wa kuboresha matamshi na uundaji wa mifano ya akustika katika lugha ya Kihausa.

Kwa kuzingatia rasilimali zilizotajwa hapo juu, utofauti wa seti za data zinazotumika unaweza kuboreshwa kwa kujumuisha vyanzo mbalimbali vinavyoshika dialekti nyingi na maandishi ya data ya mitandao ya kijamii. Kwa hiyo, seti za data katika utafiti huu zinaweza kutumika kwa kuendeleza na kuboresha rasilimali husika kwa ajili ya kazi za mkondo wa chini.

## 3. Seti za Data

Katika jitihada za kufanya kompyuta zikubalike zaidi na lugha asilia kupitia zana muhimu za kikompyuta, mikusanyo mingi ya seti za data mbalimbali inakusanywa. Kulingana na vyanzo vya ukusanyaji, korasi imegawanywa katika makundi yafuatayo: Social Stream na Website and Blog. Hivyo, mkusanyiko huu unajumuisha vikundi viwili vya data za Twitter, kutoka kwa watumiaji wanaowasiliana kwa lugha ya Hausa, na vikundi viwili vya data za mtandao kutoka kwa tovuti mbalimbali za lugha ya Hausa na faili za kihistoria za mtandaoni. Mkusanyiko huo pia unajumuisha data sambamba, ambayo inaweza kutumika kwa kazi za mkondo wa chini kama vile tafsiri ya mashine. Kielelezo cha 4 kinaonyesha muhtasari wa mkondo wa uchakataji wa ukusanyaji wa data.

p06-01.png

Kielelezo 4: Muhtasari wa mnyororo wa ukusanyaji wa data.

## 3.1. Kategoria ya Mtiririko wa Kijamii

Kuenea kwa habari mbalimbali za mtandaoni kwenye mitandao ya kijamii kama vile Twitter na Facebook kunawezesha kukusanya machapisho yanayohusika. Kutokana na maendeleo ya mawasiliano ambapo idadi kubwa ya watu hupata habari muhimu kutoka kwenye mitandao na majukwaa ya mitandao ya kijamii, ni muhimu kukusanya data nyingi iwezekanavyo zinazohusiana na lugha zenye rasilimali chache. Kwa kuzingatia hili, mkusanyiko wa Social Stream unajumuisha vitu vya tweet vilivyopatikana kutoka kwa Twitter kwa kutumia kiolesura cha programu (API) cha jukwaa hilo. Shughuli ya kukusanya huanza tarehe 11/12/20 hadi sasa (13/02/21) na inajumuisha vitengo vifuatavyo.

Ukusanyaji unaotegemea akaunti: huu unategemea majina maalum ya watumiaji, hasa ya vituo vya habari, ili kukusanya data zilizochapishwa katika lugha ya Hausa. Kwa sababu ya uwepo wa vituo vya habari, kategoria mara nyingi hujumuisha machapisho rasmi kuhusu mambo ya habari yanayovutia watumiaji wengine kushiriki kupitia maoni, jibu, retweet au kumpenda. Hii inaruhusu upataji wa data zaidi kuhusu ushirikiano wa watumiaji kwa kutumia lugha ya mtaani, memes na mitindo mingine ya kuchapisha ya kawaida au isiyo rasmi katika lugha ya ndani.

mkusanyiko wa vitu mbalimbali: seti ya vitu mbalimbali kwa kiasi kikubwa inajumuisha watumiaji wanaoshiriki au kuingiliana na maudhui yaliyochapishwa na watumiaji katika mkusanyiko uliobuniwa kulingana na akaunti. Ili kupata seti ya data yenye anuwai zaidi, seti ya vitu mbalimbali pia inajumuisha chapisho zilizokusanywa kwa kutumia hashtags na maneno muhimu (angalia Jedwali 1). Matumizi ya hashtags na maneno muhimu hutoa mkusanyiko wa jumla wa tweets za kila siku zinazohusu mada mbalimbali zilizochapishwa katika lugha ya Hausa.

Tunafafanua twiti kuu, kama chapisho au twiti inayovutisha mwingiliano kutoka kwa watumiaji wengine kupitia majibu. Kwa madhumuni ya ufafanuzi na kugawana, kila tweet kuu (inayotanguliwa na MT) inafuatiwa na jibu lake linalolingana, linalotanguliwa na MTR. Chini ya mpangilio huu, tweet kuu si ya kipekee lakini jibu ni.

Kupata twiti zilizo hydrated. Toleo kamili la kategoria ya Social Stream haliwezi kupatikana kutokana na sera ya Twitter kuhusu usambazaji upya wa maudhui. Badala yake, tunatoa vitambulisho husika vya kitu cha tweet ili vitumike katika kupata data kamili, ikiwa ni pamoja na maelezo ya meta kuhusu kila tweet. Zaidi ya hayo, tunajumuisha daftari fupi la Jupyter lenye maelezo ya jinsi ya kupata data, hasa data iliyo hydrated, na kuifanya iweze kutumika. Vinginevyo, watumiaji wanaopendezwa wanaweza kutumia pakiti ya hydrator [11].

Jedwali 1: Muhtasari wa vyanzo vya ukusanyaji wa data na maelezo yanayolingana

p07-01.png

## 3.2. Kategoria ya Tovuti na Blogu

Kategoria hii inajumuisha data kutoka vyanzo vya habari vinavyotegemea Kihausa, machapisho ya blogu na kutoka kwenye faili za kihistoria kutoka vyanzo mbalimbali. Kwa kutumia kichambuzi maalum cha uvunaji wa wavuti, tunavuna data muhimu kutoka kwenye tovuti husika; angalia Jedwali 1 kwa baadhi ya tovuti zilizotembelewa na Kiambatisho 4 kwa maelezo zaidi. Kwa sababu maudhui katika kategoria hii kwa kiasi kikubwa yanajumuisha maandishi yaliyoandikwa vizuri, inawezekana kuchunguza na kulinganisha umbo rasmi la maandishi ya lugha na ule usio rasmi kutoka kwenye majukwaa ya mitandao ya kijamii.

## 3.3. Data Sambamba

Kama hatua ya kwanza katika kuunda korasi sambamba (kwa Kiingereza) kwa ajili ya korasi (kwa Kihausa), tunatumia API ya tafsiri ya Google, Googletrans, kwa ufanisi kuunda korasi sambamba ya Kiingereza kwa ajili ya korasi iliyokusanywa ya Kihausa (kwa kutumia kategoria ya Social Stream). Tunachagua sampuli kutoka kategoria ya Social Stream kwa ajili ya tafsiri, na sehemu ya vipande vya tafsiri au sentensi hubainishwa kwa mikono ili kuthibitisha usahihi. Sawa na kategoria ya Social Stream, mkusanyiko sambamba unajumuisha twiti kuu ya Kihausa (HMT), jibu la twiti kuu ya Kihausa (HMTR), twiti kuu ya Kiingereza (EMT) kwa HMT iliyotafsiriwa, na jibu la twiti kuu ya Kiingereza (EMTR) kwa HMTR iliyotafsiriwa.

## 3.4. Usindikaji wa awali na uchambuzi wa meta

Kwa sababu ya asili yenye nyuso nyingi ya seti za data, tulitumia mabadiliko yafuatayo ili makusanyiko yote yafuate muundo uliofanana kwa ajili ya usambazaji upya. Hii ni ili kuboresha utumiaji na ufanano kwa ajili ya kugawana na uchambuzi zaidi.

Jedwali 2: Muhtasari wa takwimu za msingi katika seti za data zilizokusanywa. #DS na #TS zinaashiria ukubwa wa seti ya data na ukubwa wa tokeni katika mkusanyiko, mtawalia; µ<sub>sent.</sub> inarejelea wastani wa ukubwa wa sentensi katika kila aina ya data

p08-01.png

p08-02.png

p08-03.png

Kielelezo 5: Baadhi ya maneno ya kawaida katika mkusanyiko wa tweets.

Usindikaji wa awali. Kuzingatia jinsi kitengo cha Social Stream kilivyoweza kuwa chenye mchafuko na vigumu kutumia moja kwa moja bila usafi [12], tulitumia mchakato wa msingi wa usafi ufuatao unaohusisha kutenganisha alama, kuondoa maneno ya kusimamisha na uboreshaji wa maandishi. Kwa usawazishaji, tunaondoa URL, kutajwa kwa watumiaji, emoji na machapisho yasiyo ya Kihausa kutoka kwenye mkusanyiko. Toleo ghafi na lililosafishwa la seti za data husika zimepatikana kwa sababu baadhi ya twiti au majibu ghafi yana tu jina la mtumiaji au emoji, ambavyo tunaviteua kama maneno ya kusitisha katika toleo lililosafishwa la data. Baada ya kuondolewa kwa nafasi na alama maalum katika kategoria ya Tovuti na Blogu, kila aya au kipande cha maandishi hugawanywa katika vitengo vidogo vinavyotengwa na nukta.

Uchanganuzi-meta. Kwa sababu seti za data katika korasi zimekusanywa kwa muda, tulifanya uchambuzi wa kufuatilia na wa kuchunguza kwa uelewa bora. Jedwali 2 linaonyesha takwimu za msingi kuhusu data iliyokusanywa, ikiwa ni pamoja na idadi ya twiti kuu tofauti, majibu, ukubwa wa wastani wa vipashio msingi, na urefu wa wastani wa sentensi katika kila kategoria. Kwa kategoria ya Social Stream, tunabainisha istilahi zinazojitokeza zaidi kupitia taswira ya kiwango cha juu ya sampuli kutoka mkusanyiko wa twiti. Kwa hiyo, tunatoa muhtasari wa mada zinazohusika katika Picha 5 kwa kutumia wingu la maneno.

## 3.5. Umuhimu wa seti za data

Kwa sababu hii ni mkusanyiko wa kwanza mkubwa wa aina mbalimbali wa seti za data katika lugha ya Hausa, tafiti nyingi zinazohusiana zinaweza kufanywa kwa kutumia korasi ili kuongezea rasilimali zilizopo. Hivyo, tunabainisha maeneo husika na matatizo ya utafiti ambayo yanaweza kutumia seti za data zilizoratibiwa.

Ugunduzi wa maudhui ya uongo mtandaoni: kuongezeka kwa idadi ya machapisho yasiyodhibitiwa kunaleta changamoto nyingi kwa ujamaa mtandaoni, hasa tatizo la kutambua taarifa za kweli katika mfumo wa ikolojia uliosongamana na habari za uongo. Pamoja na hatua za kuzuia zilizochukuliwa na majukwaa ya mitandao ya kijamii, vyanzo vingi vya taarifa zenye kupotosha na tetesi bado vipo, hasa katika lugha zenye rasilimali chache kama vile Hausa. Korasi iliyokusanywa, hasa kategoria ya Social Stream, inaweza kutumika kutengeneza mfumo wa utabiri ili kuthibitisha ukweli wa maudhui.

Usambazaji wa habari za uongo: Kutokana na kuenea kwa habari za uongo mtandaoni, ni muhimu kuelewa jinsi habari za uongo na madai yasiyo na msingi yanavyosambazwa katika lugha zenye rasilimali chache, hasa kwa kuwa mbinu zilizopo zinategemea lugha zenye rasilimali nyingi. Seti za data zilizochangishwa zitakuwa na faida katika kuchunguza tatizo hilo.

mfano wa lugha yenye rasilimali chache: asili tofauti ya korasi itaboresha mafunzo ya mifano bora ya lugha ya kisasa yenye faida, kama vile BERT [13]. Ingawa aina mbalimbali za mifano kama hiyo zimetumika kwa mazingira ya lugha nyingi, ukusanyaji wa data unaotumika kwa mafunzo ni mdogo na hauna utofauti. Miongoni mwa matumizi mengine, korasi inaweza kutumika kwa kazi za mbele kama vile tafsiri ya mashine, mfumo wa utambuzi wa usemi kiotomatiki, na uchambuzi wa hisia katika lugha yenye rasilimali chache.

Kwa ujumla, mchango wa utafiti huu utasaidia kwa kiasi kikubwa kupunguza kiasi cha muda au juhudi katika kujenga seti za zana kwa ajili ya kazi za mkondo wa chini katika lugha yenye rasilimali chache.

## 4. Hitimisho

Lugha ya Hausa ni moja ya lugha za Chadic zinazotawala ambazo zinazungumzwa sana barani Afrika. Kutokana na mtazamo wa isimu tarakilishi, Kihausa, miongoni mwa lugha nyingine za Afrika, imeainishwa kama lugha yenye rasilimali chache kutokana na rasilimali chache za kushughulikia kazi mbalimbali zinazohusiana na NLP. Kikwazo hiki kinapunguza kasi ya maendeleo ya lugha hiyo kwa suala la isimu tarakilishi na kwa ajili ya kazi za mkondo wa chini. Kwa mujibu wa tafiti zilizopo, utafiti huu unachangia korasi mbalimbali ya Hausa ambayo kwa kiasi kikubwa itasaidia kupunguza muda wa kutengeneza seti za zana kwa ajili ya kazi mbalimbali za NLP katika lugha hiyo. Tumechangia mkusanyiko wa kwanza wa kina wa data iliyochaguliwa ili kusaidia shughuli mbalimbali zinazohusiana na NLP katika lugha ya Hausa. Kimsingi, korasi hiyo ina sehemu mbili kulingana na vyanzo vya ukusanyaji: mtandao wa kijamii wa mtandaoni na tovuti na blogu. Kwa sababu ya vyanzo vya ukusanyaji, mada katika seti za data zinahusu vipengele vingi vya maisha ya kijamii. Zaidi ya hayo, kujumuishwa kwa data za mitandao ya kijamii kutasaidia katika kunasa sifa za kipekee za lugha hiyo na jinsi semi za mazungumzo ya kawaida zinavyojitokeza katika lugha hiyo. Tunatoa uchanganuzi wa kimsingi lakini wenye manufaa wa seti za data na kupendekeza baadhi ya matatizo muhimu ambayo yangeweza kutumia korasi. Pia tuliwasilisha mchakato wa kurahisisha shughuli za kupata seti za data mbalimbali zaidi kwa lugha ya Hausa kutoka majukwaa ya mitandao ya kijamii, na jinsi ya kupata toleo la hydrated la data.

Kazi ya siku zijazo. Ni muhimu kuwa na mkusanyiko kamili na kurahisisha mchakato ili kuitumia katika kutajirisha lugha kwa rasilimali husika. Kwa ajili ya utafiti wa siku zijazo, tunatumaini hii itavutia shauku ya utafiti ili kuchunguza lugha kwa kina zaidi kwa kusaidia kazi zinazofuata. Mkazo wa siku zijazo utakuwa juu ya uundaji wa mfano wa lugha kwa kutumia seti za data zilizochangishwa na nyinginezo zilizopo. Asili mbalimbali ya korasi itaboresha mafunzo ya mifano ya lugha ya kisasa zaidi yenye faida, kama vile BERT [13]. Kama ilivyotajwa awali katika Sehemu 3.5, korasi inaweza kutumika kwa kazi zinazofuata kama vile tafsiri ya mashine, mfumo wa utambuzi wa usemi kiotomatiki, na uchambuzi wa hisia katika lugha yenye rasilimali chache. Hivyo, itakuwa muhimu kukuza mfumo wa tafsiri wa namna mbalimbali ambao una uwezo wa kuunga mkono maudhui yasiyo rasmi ya Hausa ambayo kwa kawaida yanapatikana kwenye majukwaa ya mitandao ya kijamii kama vile Facebook na Twita.

## Kiambatisho

Maelezo kuhusu tovuti zilizotembelewa zilizotumika katika kategoria ya Tovuti na Blogu (Sehemu ya 3.2) yanaweza kupatikana katika maktaba ya Github ya mradi inayopatikana kwenye https://github.com/ijdutse/hausa-corpus/tree/master/data/web-sites. Rasilimali nyingine muhimu ni pamoja na zifuatazo:

HugginFace: https://huggingface.co/datasets/hausa_voa_ner#curation-rationale

Korasi za Kihausa Zilizochapishwa: https://github.com/besacier/ALFFA_PUBLIC/tree/master/ASR/HAUSA

Maktaba ya Bunge: https://www.loc.gov/rr/pdf/requestingmaterials.pdf

## Maelezo

1 https://www.google.com/

2 https://meet.google.com/

3 Angalia https://translate.google.co.uk/

4 https://www.bbc.com/hausa/

5 https://www.voahausa.com/

6 http://tanzil.net/docs/tanzil_project

7 Tazama https://github.com/ijdutse/hausa-corpus kwa maelezo zaidi.

8 http://tanzil.net/docs/tanzil_project

9 https://www.masakhane.io/

10 kielelezo hicho kilitumika kwa mara ya kwanza katika [10]

11 kitu cha tweet ni kitu cha data changamano kilichoundwa na sehemu nyingi za maelezo, ambayo inaruhusu utoaji wa vipengele mbalimbali vinavyohusiana na chapisho

12 angalia https://developer.twitter.com/en/developer-terms/agreement-and-policy

13 Data zilizowasilishwa katika makala hii zinapatikana kwenye https://github.com/ijdutse/hausa-corpus

14 kwa kutumia kifurushi cha BeautifulSoup, kinachopatikana kwenye www.crummy.com/software/BeautifulSoup

15 https://translate.google.co.uk/

16 taswira ya wingu la maneno inategemea utekelezaji uliopo hapa: https://github.com/amueller/word_cloud

## Marejeo

[1] Philip J Jaggar. Hausa, volume 7. John Benjamins Publishing, 2001.

[2] Iroro Orife, Julia Kreutzer, Blessing Sibanda, Daniel Whitenack, Kathleen Siminyu, Laura Martinus, Jamiil Toure Ali, Jade Abbott, Vukosi Marivate, Salomon Kabongo, et al. Masakhane–machine translation for africa. arXiv preprint arXiv:2003.11529, 2020.

[3] Željko Agic and Ivan Vulic. Jw300: A wide-coverage parallel corpus for low-resource languages. 2020.

[4] Tunde Adegbola. Building capacities in human language technology for african languages. In Proceedings of the First Workshop on Language Technologies for African Languages, pages 53–58, 2009.

[5] Adewale Akinfaderin. Hausamt v1. 0: Towards english-hausa neural machine translation. arXiv preprint arXiv:2006.05014, 2020.

[6] Idris Abdulmumin and Bashir Shehu Galadanci. hauwe: Hausa words embedding for natural language processing. In 2019 2nd International Conference of the IEEE Nigeria Computer Chapter (NigeriaComputConf), pages 1–6. IEEE, 2019.

[7] Michael A Hedderich, David Adelani, Dawei Zhu, Jesujoba Alabi, Udia Markus, and Dietrich Klakow. Transfer learning and distant supervision for multilingual transformer models: A study on african languages. arXiv preprint arXiv:2010.03179, 2020.

[8] Tim Schlippe, Edy Guevara Komgang Djomgang, Ngoc Thang Vu, Sebastian Ochs, and Tanja Schultz. Hausa large vocabulary continuous speech recognition. In Spoken Language Technologies for Under-Resourced Languages, 2012.

[9] Tanja Schultz. Globalphone: a multilingual speech and text database developed at karlsruhe university. In Seventh International Conference on Spoken Language Processing, 2002.

[10] Isa Inuwa-Dutse. Towards combating pandemic-related misinformation in social media. arXiv preprint arXiv:2011.14146, 2020.

[11] Hydrator [Computer Software]. Documenting the now. https://github.com/docnow/hydrator, 2020.

[12] Isa Inuwa-Dutse, Mark Liptrott, and Ioannis Korkontzelos. Detection of spam-posting accounts on twitter. Neurocomputing, 315:496–511, 2018.

[13] Jacob Devlin, Ming-Wei Chang, Kenton Lee, and Kristina Toutanova. Bert: Pre-training of deep bidirectional transformers for language understanding. arXiv preprint arXiv:1810.04805, 2018.
