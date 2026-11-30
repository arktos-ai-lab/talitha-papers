> Machine translation (sw) of "Analyzing political formation through historical isiXhosa text analysis: Using frequency analysis to examine emerging African Nationalism in South Africa" by Jonathan Schoots, https://aclanthology.org/2023.rail-1.8/, licensed Creative Commons Attribution 4.0 International (https://creativecommons.org/licenses/by/4.0/). Translation by Ernst van Gassen (Arktos AI Lab), made with open models (fix-deepseek-v4-pro, glossary, madlad-7b, opus-mt, qwen3.6-27b, rescue-deepseek-v4-pro); checked against the original by automated review, and sentences with errors were replaced by another open-model translation; not reviewed by a human; changes were made.

## Uchambuzi wa muundo wa kisiasa kupitia uchambuzi wa maandishi ya kihistoria ya isiXhosa: Kutumia uchambuzi wa mara kwa mara ili kuchunguza utaifa wa Afrika unaoibuka nchini Afrika Kusini

Jonathan Schoots

**Taasisi**  
Jonathan Schoots  
LEAP  
Stellenbosch University  


## Muhtasari

Makala hii inaonyesha njia mpya za utafiti zilizowezekana kwa kutumia mbinu za kompyuta kwa maandishi ya kihistoria ya isiXhosa. Ninaelezea kwa muhtasari mbinu ya uchanganuzi wa kikompyuta wa maandishi ya isiXhosa ambayo inarekebisha uchanganuzi wa marudio ya neno ili kutumika kwa maandishi ya isiXhosa ikilenga maneno ya mizizi. Makala hii inaonyesha thamani ya mbinu katika utafiti wa utambulisho wa kisiasa unaoibuka katika mwanzo wa utaifa wa Kiafrika, kwa kuchunguza seti ya data mpya ya magazeti ya isiXhosa kutoka 1874 hadi 1890. Uchanganuzi unaonyesha jinsi utambulisho wa pamoja wa 'Weusi' (Abantsundu na Abamnyama) ulivyoibuka kwa nguvu, na unafuatilia athari za wasomi viongozi pamoja na uhamasishaji wa wapiga kura wa Kiafrika katika kuunda mazungumzo ya kisiasa ya kijamii.

## 1 Utangulizi

Ongezeko la uchimbuzi wa vyanzo vya maandishi ya Kiafrika na kubuniwa kwa hifadhi mpya za lugha za kidigitali za Afrika hutokeza uwezekano mpya wenye kusisimua kwa watafiti. Vifaa ambavyo hapo awali vilikuwa vigumu kupata, vilivyopatikana tu kwa nakala ngumu katika hifadhi, tayari vinapatikana kwa urahisi zaidi kuliko wakati wowote uliopita, mara nyingi katika muundo wa maandishi ya kidijitali. Kadiri kasi na upeo wa kidijitali unavyoongezeka, upatikanaji huo utakuwa na kuongezeka tu. Upatikanaji wa nyenzo hizi unakuja sambamba na mahitaji ya kitaaluma na ya umma kwa maarifa zaidi kuhusu historia za kifikra za Afrika na mila za maarifa. Maswali na vyanzo vinaendana kikamilifu katika fursa hii mpya ya kusisimua ya utafiti. Ni namna gani watafiti wanaopenda maswali ya kimsingi na 'ya kibinadamu' (historia, utamaduni, fasihi, n.k.), hasa katika muktadha wa lugha za Afrika, wanaweza kutumia fursa zilizoundwa na vyanzo hivi?

Makala haya yanatumia kumbukumbu mpya ya kidijitali ya maandishi ya kihistoria ya isiXhosa na yanaonyesha baadhi ya uwezekano ambao kumbukumbu za kidijitali na uchanganuzi wa maandishi kwa kikokotozi unaweza kuwapa wasomi wa kibinadamu na sayansi za jamii wanaofanya kazi katika lugha za Afrika. Utafiti huu unachunguza uundaji wa utambulisho wa kisiasa katika kipindi cha kuibuka kwa utaifa wa Kiafrika nchini Afrika Kusini kwa kuangalia magazeti ya isiXhosa kuanzia 1874-1890. Ninatumia mbinu za uchambuzi wa maandishi wa kompyuta kuchunguza maendeleo ya pamoja ya lugha ya pamoja ya utambulisho wa kisiasa katika harakati zinazoibuka za 'proto-nationalist' katika eneo ambalo leo ni Eastern Cape ya Afrika Kusini.

Makala yana malengo mawili. Kwanza, kuelezea mbinu iliyotumika. Ninategemea uchanganuzi wa marudio kwa muda, mbinu inayoweza kushinda vikwazo vya sasa katika zana za Uchakataji wa Lugha Asilia (NLP) kwa isiXhosa, na inabaki kufikiwa na wasomi wa ubora na wa kibinadamu kwa sababu inatekeleza mbinu ya utafiti ambayo ni rahisi kifikra kwa wasio wataalamu wa Uchakataji wa Lugha Asilia (NLP). IsiXhosa, kama lugha nyingine nyingi zenye rasilimali chache, inakabiliwa na ukosefu wa zana za NLP ambazo zinapatikana kwa Kiingereza na lugha nyingine zenye rasilimali nyingi. IsiXhosa ni lugha ambatizi, na muundo wa mofolojia na sarufi ya isiXhosa unamaanisha kwamba zana nyingi za NLP haziwezi kuingizwa kutoka lugha nyingine. Hasa, zana za uchanganuzi sahihi wa vijisehemu vya maneno ambatani—ikijumuisha unyambuaji au ulemishaji, uwekaji tagi wa aina za maneno, na uondoaji wa maneno ya kusitisha—haziwezi kuingizwa. Hatua hizi za 'uchakataji wa awali' mara nyingi huunda msingi muhimu kwa mbinu nyingine za juu zaidi za NLP (rej. upachikaji wa maneno au mifano ya mada), ambazo zenyewe hazijaundwa kushughulikia anuwai ya tofauti zinazoundwa na muundo wa kiambishi awali, kiambishi kati na kiambishi tamati wa lugha ambatizi. Zana kama hizo zinatengenezwa na wanaisimu wa kikompyuta wa isiXhosa (Mzamo et al., 2015; Puttkammer na Toit, 2021), lakini bado hazijaendelezwa vya kutosha kutumika kwa uchunguzi wa sayansi ya jamii au ubinadamu.

Makala haya yanashughulikia tatizo hili kwa kutumia mbinu iliyoimarika ya uchanganuzi wa marudio (Baron et al., 2009) na kuangazia umuhimu wake kwa uchanganuzi wa isiXhosa na lugha nyingine ambatizi.

Kazi chache sana zimetumia uchanganuzi wa maandishi wa kikompyuta kwenye maandishi ya isiXhosa kwa utafiti wa sayansi ya jamii au ubinadamu. Makala hii inaonyesha kwamba kwa kurekebisha uchanganuzi wa marudio kwa muundo wa sarufi ya isiXhosa, inawezekana kusonga mbele kwa njia mpya. Ninaonyesha kwamba mbinu hii inaweza kubadilishwa ili kutatua tatizo la sarufi ambatizi kwa kuzingatia maneno ya mizizi. Hii inaweza kwa ufanisi kuepuka haja ya zana za NLP kabla ya usindikaji, na hivyo inaweza kutumika kwa maandishi ya isiXhosa kwa kutumia zana zinazopatikana sasa. Mbinu ya uchanganuzi wa marudio ina faida za ziada kwa wasomi wa sayansi za jamii na ubinadamu. Ni wazi kwa uchambuzi (kwa kuhesabu tu idadi ya matukio ya maneno) ambapo mbinu za hali ya juu zingeweza kubaki kuwa 'sanduku jeusi' lisilo wazi kwa wasio wataalamu. Pia ni rahisi kiufundi na hivyo ina kizuizi cha chini zaidi cha kiufundi cha kuingia humo. Hata hivyo, inatengeneza fursa mpya za kuchambua maandishi ya isiXhosa ambayo hayakuwa yanawezekana kwa kutumia njia ya uchambuzi wa karibu wa maandishi inayotawala. Vipengele hivi vinaipendekeza kwa wasomi wanaopendezwa na majibu mapya ya kijamii na kibinadamu.

Lengo la pili ni kuonyesha uwezo wa uchanganuzi wa mkabala huu kupitia mfano mahususi: uchanganuzi wa uundaji wa dhana za kisiasa za pamoja katika kipindi cha awali cha Utaifa wa Kiafrika nchini Afrika Kusini. Hapa nachunguza mawazo yanayobadilika ya utambulisho wa pamoja katika machapisho ya magazeti ya isiXhosa ambayo yaliunda mijadala ya harakati ya 'proto-nationalist'. Ninafuatilia kipindi cha miaka 16 wakati vuguvugu hili linaloibuka lilipoendelea kutoka mfululizo wa mijadala ya kijamii na kisiasa miongoni mwa wasomi wa Kiafrika hadi kuwa seti inayozidi kuingiliana ya mashirika ya kisiasa yanayohamasisha Waafrika kulinda maslahi ya kisiasa ya Kiafrika. Ili kufanya hivyo, ninatumia seti ya data mpya ya magazeti ya isiXhosa yaliyohifadhiwa kidijitali, nikifuatilia Isigidimi sama-Xosa na Imvo Zabantsundu, ambayo yalitoa sauti kwa mawazo na mashirika ya kwanza ya utaifa wa mapema wa Kiafrika.

Uchanganuzi huu unaonyesha mandhari mbalimbali ya kiitikadi inayoibuka yenye kiasi cha kushangaza cha mabadiliko katika lugha ya dhana ya jumuiya ya kisiasa ya Kiafrika. Nimeonyesha jinsi dhana tofauti za Ukabila, Taifa, na Rangi zilivyopungua na kuongezeka kama mawazo makuu ya nafsi ya kisiasa. Kisha nazingatia lugha yenyewe ya wazungumzaji wa isiXhosa ya 'Uweusi'--Ntsundu na - Mnyama—nikionyesha jinsi uchanganuzi wa marudio unavyofichua vipengele vipya vya kushangaza vya maendeleo ya kisiasa ndani ya jamii hii muhimu ya itikadi ya awali ya utaifa.

## 2 Kujenga digital maandishi dataset

Makala haya yanatumia seti ya data mpya ya magazeti na vitabu vya isiXhosa vilivyobadilishwa kuwa vya kidijitali vilivyoundwa na mimi na timu ya watafiti katika Chuo Kikuu cha Cape Town. Ili kuunda seti hii ya data, tulichunguza nakala za karatasi za magazeti haya zilizohifadhiwa katika maktaba ya kitaifa ya Afrika Kusini, na katika maktaba ya Corry ya Chuo Kikuu cha Rhodes. Kisha tulifanya Utambuzi wa Herufi za Optiki (Optical Character Recognition) ili kutoa toleo la digitali la gazeti. Kila ukurasa wa maandishi ya digitali ulichunguzwa na timu ya watafiti wasemaji wa lugha ya kwanza isiXhosa ili kurekebisha makosa yoyote. Hii ilizalisha nakala ya digitali ya ubora wa juu ya gazeti asilia. Maelezo zaidi kuhusu mradi huu, pamoja na maandishi yanayoweza kupakuliwa, yanapatikana kwenye https://ibali.uct.ac.za/s/isixit/.

Uchambuzi huu unalenga kwenye toleo zote zinazopatikana za Isigidimi sama-Xosa na Imvo Zabantsundu kutoka 1874-1890. Maelezo ya makala hizi yameripotiwa kwenye Jedwali 1. Nakala ngumu zingine zinakosekana kwenye rekodi ya hazina ya nyaraka. Kinachojulikana zaidi, mwaka mzima wa Isigidimi 1886 haupatikani tena kwa nakala halisi. Idadi ndogo ya matoleo mengine ya kibinafsi yamepotea kwa sababu ya ukosefu wa uwezo wa kupata nakala ngumu za skanning. Matoleo haya yaliyokosekana yanaonekana kuwa ya nadra na ya nasibu na hayatarajiwi kuleta upendeleo wowote wa kimfumo katika uchanganuzi.

Uchambuzi huu unalenga kwenye maandishi ya isiXhosa pekee. Kwa kuwa baadhi ya makala zilizoandikwa katika Imvo Zabantsundu ziko kwa Kiingereza, nilitambua na kuondoa maandishi yote ya Kiingereza ili kutoa korasi ya isiXhosa pekee. Isigidimi na Imvo zinajumuisha maneno ya isiXhosa kwa asilimia 98.8 na 72.8 mtawalia.

## 3 Njia za uchambuzi wa maandishi wa kompyuta

## 3.1 Fursa za usomaji 'wa mbali'

Makala haya yanachota mbinu za uchanganuzi wa maandishi kwa kikokotoo kuchunguza mienendo ya fikra changa za kisiasa za Kiafrika kwa njia ambazo hazikuwezekana hapo awali, yakionyesha mabadiliko ya msisitizo wa jamii kwa muda walipokuwa wakiunda misingi ya mfumo mpya wa kisiasa.

p03-01.png

Jedwali 1: Maelezo ya seti ya data ya gazeti lililobadilishwa kuwa digitali lililotumika katika uchambuzi huu

Utafiti wa hivi karibuni umesisitiza umuhimu wa kuwageukia wasomi na mifumo ya maarifa ya Kiafrika, eneo ambalo kihistoria limetengwa. Wanazuoni wa Afrika Kusini wamekuwa wakisisitiza umuhimu wa wasomi wa Afrika ambao walitangulia kuundwa kwa chama maarufu cha African National Congress (ANC) na ambao waliweka msingi wa majibu mapya na ya ubunifu ya Afrika kwa ukoloni na ubaguzi wa rangi (Attwell, 2005; Mkhize, 2008, 2018; Mangcu, 2014; Masilela, 2013, 2014; Ndletyana, 2008; Nyamende, 2000; Odendaal, 2013; Schoots, 2020, 2021). Utafiti kama huo umejikita zaidi kwa wasomi binafsi au nasaba za kielimu, ukitegemea hasa uchanganuzi wa karibu wa maandishi na wasifu ili kuangazia mikondo mipana ya fikra changa za kielimu za Kiafrika. Utafiti huu una thamani kubwa katika kuchunguza kwa kina uzoefu, mawazo, na ubunifu wa wasomi mashuhuri wa Kiafrika walivyoitikia ukoloni, hata hivyo mbinu hii ya kibinafsi inafanya iwe vigumu kuona mienendo ya jumuiya pana ya kielimu.

Makala hii inatafuta kuchangia mtazamo mpya juu ya utamaduni huu muhimu wa utafiti kwa kutumia uchanganuzi wa kompyuta wa maandishi. Kwa kutumia zana hizi natafuta kuchunguza vipengele viwili vya mabadiliko ya kiakili ambavyo ni vigumu zaidi kuona kupitia dhana kuu ya kimbinu ya usomaji wa karibu na wasifu wa mtu binafsi.

Kwanza, utafiti huu unasisitiza matumizi ya lugha ya jumuiya ya pamoja ya waandishi wa Kiafrika, na hivyo kunasa hadhira pana zaidi kuliko mbinu za usomaji wa karibu zinavyofanya. Magazeti ya habari za lugha za Kiafrika bado yanazuia maoni yetu kwa waandishi wa habari Waafrika na michango ya waandishi wa barua wa Kiafrika wanaojua kusoma na kuandika. Hata hivyo hapa tuna uwezo wa kuona mwelekeo wa mabadiliko ya dhana ya jamii pana zaidi kuliko mtazamo wa jadi juu ya wasomi wachache muhimu. Jumuiya hii pana ilikuwa muhimu kwa pamoja katika siasa za awali za kizalendo, na kwa kuangalia mazungumzo haya ya pamoja tunaepuka uwezekano wa kujumlisha misisitizo yoyote ya kipekee ya viongozi binafsi.

Pili, uchanganuzi huu unaweka mbele mabadiliko yanayobadilika kwa wakati kwa kusisitiza marudio na mpangilio wa matukio. Mbinu za usomaji wa karibu lazima zifanye wakati kuwa bapa kwa kiasi fulani, kwani zinaunganisha maandishi tofauti ya mtu ili kuunda picha kamili zaidi ya mawazo yao. Uchanganuzi uliowasilishwa hapa unapoteza kina hiki cha usanisi, lakini unaangazia kwa uwazi mielekeo mikubwa katika mabadiliko ya umakini na ushawishi wa matukio muhimu na nyakati za mageuzi ya ghafla katika kuelekeza upya umakini na mazungumzo. Kwa sababu hizi, makala hii inatoa seti ya mbinu zinazoenda sambamba na mikabala ya usomaji wa karibu. Matokeo yaliyotolewa hapa yana maana tu wakati yanapowekwa katika muktadha na msukumo wa kina uliofunuliwa katika masomo ya karibu, lakini uchambuzi huu una uwezo wa kuonyesha msukumo ambao ni wa kushangaza na usiotarajiwa na uchambuzi wa karibu kama huo.

## 3.2 Uchambuzi wa uundaji wa dhana za pamoja kwa kutumia uchambuzi wa marudio

Ili kufanya uchambuzi huu wa kijamii na wa kimuda wa mawazo, makala haya yanarekebisha mbinu ya uchambuzi wa marudio ya maandishi ya kihistoria (Jucker et al., 1999; Baron et al., 2009), yakionyesha jinsi inavyofaa kwa isiXhosa. Uchambuzi wa mara kwa mara unajumuisha tu kuhesabu idadi ya maneno ya maandishi. Kwa kutumia ulinganisho wa muundo wa utafutaji (hapa ninatumia masharti ya kawaida), inawezekana kufafanua muundo wa 'neno la msingi' ili kutafuta na kuhesabu. Njia hii ni rahisi na yenye nguvu inapotumika kwa lugha zinazojumlisha kama isiXhosa na inaweza kupiga kando hitaji la zana za NLP ambazo bado hazijaendelezwa kwa kiasi cha kutosha kwa isiXhosa.

Kutokana na tofauti za viambishi awali, viambishi kati na viambishi tamati vya sarufi ambatizi ya isiXhosa, haiwezekani kutumia maneno kama tokeni kwa sababu tofauti katika tahajia ya neno huficha matumizi ya istilahi au dhana za kawaida. Unyambulishaji au ulemishaji na uwekaji tagi wa aina za maneno (PoS) ni mbinu za NLP zinazotumiwa kutatua changamoto hii katika lugha zenye rasilimali za kutosha. Hata hivyo, zana hizi bado zinaendelezwa kwa isiXhosa (ingawa maendeleo yanafanywa (Mzamo et al., 2015; Puttkammer na Toit, 2021)) na lugha nyingine zenye rasilimali chache. Makala hii inatumia mbinu moja inayoweza kukwepa hitaji la zana hizi za NLP. Hii ni muhimu kwa isiXhosa na inaweza pia kutumika kwa lugha nyingine ambatizi zenye rasilimali chache. Ingawa kuna ukosefu wa zana za NLP za hali ya juu zaidi, ninaonyesha kuwa njia hii inaweza kutoa mtazamo mpya muhimu, ikionyesha muundo ambao umefichwa katika uchambuzi wa karibu wa maandishi.

Kuchunguza marudio kwa muda kunahusisha kupanga maandiko katika vipindi vya wakati, kuhesabu marudio ya maneno ya mizizi yaliyochaguliwa katika kila kipindi, na kuchora haya kwa muda. Katika uchambuzi ulioonyeshwa hapa chini, uchambuzi wa marudio unatoa njia rahisi kimawazo na rahisi kiufundi ya kukadiria ni kiasi gani cha 'umakini' kinaelekezwa kwa dhana tofauti kwa muda.

Kiufundi, ninatumia lugha ya usimbaji ya python kupanga maandiko na kuhesabu idadi ya matukio ya maneno ya mizizi kwa kutumia semi za kawaida (zimefafanuliwa hapa chini). Ninatumia pakiti ya pandas kupanga data na pakiti ya plotly kuchora matokeo. Ninasawazisha hesabu za marudio kwa kuripoti marudio kama asilimia ya maneno yote yaliyotumika. Hii inazingatia tofauti katika jumla ya kiasi cha maandishi. Kwa uchambuzi huu ninaweka kila gazeti katika miezi. Kwa Isigidimi, ambayo ilichapishwa kila mwezi kwa sehemu kubwa ya maisha yake, kila mwezi kwa kawaida inawakilisha toleo moja. Kwa Imvo, ambayo ilichapishwa kila wiki, kila mwezi unakusanya toleo 4 kwa kawaida.

## 3.3 Kuzingatia maneno makuu ya msingi

Thamani kuu ya kutumia uchambuzi wa marudio kwa isiXhosa ni uwezo wa kufafanua na kuchunguza maneno ya mizizi kwa muda. Katika mazoezi neno la msingi lazima lifafanuliwe kwa makini na kwa uwazi na kisha kuhesabiwa kwa kila kipindi cha kundi. Hii inakuja na baadhi ya vikwazo: kwanza, seti ya maneno yaliyochambuliwa hufafanuliwa na mtafiti, ambaye lazima atambulishe dhana ambazo zinaweza kuwa muhimu au zenye maana. Kwa hiyo inahitaji ujuzi wa kutosha wa ubora, wa kihemenetiki, na wa kihistoria wa matini na miktadha yake, pamoja na umahiri wa kutosha wa lugha. Kwa hiyo, njia hii inaweza kutumika vizuri zaidi na wataalamu wa sayansi ya humaniti au sayansi ya jamii ambao kwa uwezekano tayari wanahitaji uwezo huo. Kikwazo cha pili ni kwamba mbinu hii haifanyi kazi vizuri inapopanuliwa, na inafaa zaidi kuchunguza kwa mpangilio wa 10s hadi labda 100s ya maneno. Kwa hiyo mbinu hiyo lazima iongozwe na ujuzi na matarajio ya kimuktadha yaliyopo ya mtafiti na hivyo hunufaika kutokana na msaada wa uchambuzi wa ubora na wa kihistoria ambao unaweza kuongoza angavu ya mtafiti.

Uchambuzi wa maneno ya mizizi katika uchambuzi huu ulichukua hatua zifuatazo: 1. fafanua dhana na istilahi za msingi zinazohusika, ukitambua neno au maneno ya mzizi ambayo yanakamata matumizi ya istilahi hii. Hii inajumuisha kufafanua viingizo na viondoaji katika muundo wa utafutaji ili kuchagua kwa usahihi maneno muhimu pekee. Nilitumia ulinganisho wa usemi wa kawaida unaotoa zana zenye nguvu za kutambua muundo. 2. Angalia maneno na marudio yaliyotambuliwa na muundo huu ili kuhakikisha kwamba muundo uliofafanuliwa unakusanya seti ya maneno inayotakikana pekee. Ili kufanikisha hili, nilitoa orodha ya hesabu za marudio za maneno yote ya kipekee yaliyotambuliwa na muundo katika korasi nzima. Hilo hufanya iwe rahisi kuchunguza ikiwa maneno ambayo hayapatani na wazo hilo yanatiwa ndani. Mchakato wa kurudia wa kufafanua na kuangalia muundo wa utafutaji huhakikisha usahihi na imani kwamba uchanganuzi unadhihirisha tu marudio ya maneno yanayotakikana. Mfano rahisi: Ikiwa uhlanga ('taifa/rangi') ndiyo dhana/neno linalotakikana, 'hlang' ndio mzizi mkuu. Inafaa kutaja aina nyingi za neno hili (mfano yohlanga, bebehlanga, nk) lakini maneno mengine kama vile umhlanga ('mti') au -hlangana ('kukusanyika') yanapaswa kuondolewa. Usemi wa kawaida “(?<!m)hlanga\b” unafafanua kwa uwazi zaidi seti ya maneno inayotakikana kuliko “.*hlang.*”. Mara baada ya kufafanuliwa mizizi hizi inaweza kutumika katika mbinu iliyoelezwa katika sehemu ya juu.

Mbinu hii imeandaliwa kwa ajili ya uchanganuzi mahususi wa maandishi ya isiXhosa. Hata hivyo, inaweza pia kuwa na manufaa kwa lugha nyingine ambatizi zenye rasilimali chache ambazo pia hutumia maneno ya mizizi yenye marekebisho. Kikwazo cha makala hii ni kwamba uchanganuzi huu haujajaribu mbinu hiyo kwenye lugha nyingine yoyote isipokuwa isiXhosa. Ufanano wa kisarufi kati ya isiXhosa na Lugha nyingine za Kusini mwa Afrika na za Kibantu, na muundo wa lugha ambatizi kwa ujumla, kinadharia unapendekeza uwezekano wa upanuzi. Hata hivyo, mwandishi hajajaribu kiwango na vikwazo vya matumizi kwa lugha nyingine.

## 4 Uchunguzi wa kesi: Lugha inayobadilika ya jamii ya kisiasa inayojitokeza

Makala hii inageukia kutoa mfano wa manufaa ya mbinu hii kwa kuangalia mawazo yanayoibuka ya utaifa wa Kiafrika katika maandishi ya magazeti ya isiXhosa. Simulizi za kwanza zilizorekodiwa za utaifa wa Kiafrika na Pan-Afrikanism nchini Afrika Kusini zilianza katika jamii za wasomi wa isiXhosa. Yakitokea kwa mara ya kwanza kuchapishwa kuanzia miaka ya 1860 (Soga, 1983), mawazo haya yalikuzwa katika miaka ya 1870 katika mazingira kama gazeti la Isigidimi pamoja na mikutano mingine ya kijamii ambapo jamii za wasomi wa Kiafrika walioelimishwa na wamisionari zilikuza uchambuzi unaozidi kuwa mkosoaji wa ukoloni na sheria za serikali kuhusu Waafrika. Katika miaka ya 1880 mawazo haya yalibadilishwa kuwa vitendo vya kisiasa: aina ya mashirika mapya ya kisiasa ya Kiafrika yaliibuka na kustawi, yakifanya majaribio na aina mbalimbali za kisiasa na miradi ambayo iliweka msingi wa utaifa wa Kiafrika kote Afrika Kusini (Odendaal, 2013, tazama zaidi).

Magazeti mawili yaliyochunguzwa hapa: Isigidimi sama-Xosa na Imvo Zabantsundu yalikuwa muhimu kwa harakati hii iliyokuwa ikiibuka. Haya yalikuwa magazeti ya kwanza ya lugha za Kiafrika yenye mhariri mkuu Mwafrika, na yote mawili yalitoa fursa ya kujieleza kwa mashirika ya awali ya kisiasa na kijamii ya Kiafrika (Switzer na Switzer, 1979, 40–41, 45–46).

Mbinu ya uchambuzi wa marudio iliyoelezwa hapa inatoa mtazamo wa 'usomaji wa mbali' (tazama Moretti, 2013; Jänicke et al., 2015; Bode, 2017) wa vyombo vya habari vya awali vya lugha ya Kiafrika, na inafanya ionekane jinsi jamii ya waandishi wa Kiafrika walivyohusika katika mchakato wa pamoja wa kuunda misingi ya utaifa wa Kiafrika unaoibuka. Maandishi haya yanaonyesha ubadilikaji usiotarajiwa wa dhana nyingi za utambulisho ambazo tangu wakati huo zimekuwa thabiti na kuchukuliwa kuwa za kawaida, na yanaonyesha jinsi utambulisho wa kisiasa ulivyokuwa ukiumbwa kwa nguvu na kwa pamoja katika kipindi hicho.

Mchoro 1 unaonyesha mtiririko huu wa dhana kwa kuangalia gazeti la Isigidimi, likichunguza mabadiliko ya mara kwa mara ya dhana tatu kuu za utambulisho wa kisiasa wa kitaifa: Taifa, Ukabila na Rangi.

Kielelezo 1 kinapanga marudio ya maneno mbalimbali ya mizizi ambayo yanaashiria dhana tofauti za utambulisho wa kikundi (kumbuka kuwa 1886 haina data).

p05-01.png

Kielelezo 1: Marudio ya maneno ya utambulisho katika Isigidimi

Jambo la kwanza kuzingatia ni kwamba istilahi nyingi za isiXhosa zinashughulikia kile kinachochukuliwa kwa Kiingereza kuwa dhana zilizounganishwa. Maneno mawili ya mizizi kwa ajili ya rangi yanaonyeshwa: -Ntsundu, ikimaanisha 'Kahawia Nyeusi' (hivyo basi 'Kahawia') na -Mnyama, ikimaanisha Nyeusi. Maneno yote mawili yanaashiria jamii kulingana na rangi ya ngozi. Hata hivyo, mabadiliko ya marudio yao yanaonyesha kiwango kikubwa cha mabadiliko ya dhana katika kipindi hicho. Utambulisho wa Ntsundu unaanza kama ulio na marudio mengi zaidi kati ya utambulisho wote uliochorwa katika Kielelezo 2, lakini unapotea karibu kabisa kufikia 1883, ukibadilishwa na ongezeko kubwa la matumizi ya Mnyama. Lakini kuanzia 1883 na kuendelea, Ntsundu anarudi, akitumiwa pamoja na Mnyama kwa muda, na kisha akiruka tena hadi kwenye umaarufu mwaka 1887.

Mabadiliko haya katika lugha ya 'rangi' si ya kipekee. Ukabila na utaifa, dhana mbili za ziada zilizokuwa muhimu katika kuibuka kwa utaifa wa Kiafrika, zote mbili zinaonyesha mabadiliko makubwa katika msisitizo katika kipindi hiki. Xhosa na Mfengu, ambao ni utambulisho mkuu wa kisiasa wa jamii hii, pia wabadilika. Utambulisho wa kikabila unafikia kilele cha msisitizo karibu na mwaka 1877, na ingawa yote mawili yanapungua, utambulisho wa Xhosa unabaki kuwa wa mara nyingi kuliko utambulisho wa Mfengu. Kielelezo pia kinaonyesha dhana pinzani za Utaifa zikibadilika katika kipindi hicho. Lugha ya Isizwe/Izizwe (sing./pl.) ('Nchi/Kabile/Ufalme') na Uhlanga ('Nchi/Watu/Uzao/Ukabila') zinashindana kwa nafasi ya katikati kama mawazo makuu ya umoja wa kitaifa katika kipindi hicho. Maneno yote mawili yanadokeza jamii kama taifa au watu wa pamoja, lakini Isizwe ina maana dokezi za serikali—eneo au ufalme, ambapo Uhlanga ina maana dokezi za watu—ukoo. Uhlanga inachukua nafasi ya Isizwe kama dhana kuu mwaka 1880, lakini Isizwe inarudi kwa nguvu ingawa kwa muda mfupi mwaka 1887.

Matumizi yanayobadilika ya lugha yanatoa mtazamo kuhusu utambulisho wa mapema wa kisiasa ambao unaweza kuwashangaza hata wataalamu wa kipindi hiki cha wakati. Mabadiliko makubwa katika marudio yanaonyesha jamii zinazozungumza isiXhosa zikifanya kazi kwa pamoja na kubadilisha aina mbalimbali za dhana za utambulisho wa kijamii katika lugha zao wenyewe walipokuwa wakijenga ufahamu unaokua wa utambulisho wao wa pamoja. Uchunguzi huu unapingana moja kwa moja na baadhi ya nadharia kuu za utaifa unaochipuka. Kwa mfano, hapa tunaona kwamba mawazo ya Uafrika, Weusi, au Utaifa hayakuwa tu uagizaji kutoka kwa utaifa wa Ulaya, si tu 'mazungumzo yanayotokana na chanzo kingine' (Chatterjee, 1986) au 'ukoloni wa fahamu' (Comaroff na Comaroff, 1991, 1997). Badala yake, maandiko haya ya isiXhosa yanaonyesha pambano la kweli, hata mgogoro wa ndani, kuhusu jinsi utambulisho wa Kiafrika/Weusi/Kitaifa unapaswa kufafanuliwa ndani ya harakati za awali za kitaifa - mjadala unaofanyika kwa masharti ya isiXhosa, si ya Ulaya.

## 5 Mabadiliko ya dhana ya Rangi katika mwanzo wa utaifa wa Kiafrika

Ili kuchunguza kwa kina zaidi dhana zinazobadilika za utambulisho huu, sasa ninangalia kwa makini maneno ya msingi -Ntsundu na -Mnyama, ambayo yalitoa dhana mbili tofauti na zinazoshindana za kile ambacho leo kinaweza kuitwa 'Mweusi' au 'Mwafrika'.

Mchoro 2 unaonyesha jinsi matumizi ya maneno yaliyo na mizizi ya -Ntsundu na -Mnyama yalivyobadilika katika miaka 16 ya harakati za ukombozi wa kitaifa. Kila nukta hapa inaonyesha asilimia ya marudio ya matumizi katika mwezi mmoja wa Isigidimi (rangi ya chungwa) au Imvo (rangi ya buluu) huku mstari ukiwakilisha wastani wa uzani unaosonga. Mwanzoni mwa kipindi hicho, utambulisho wa Ntsundu ulikuwa mkubwa, na matumizi yake yalifikia kilele cha eneo karibu na 1877 wakati ulipoanza kupungua. Matumizi ya Mnyama yaliendelea kuwa nadra hadi mwaka wa 1881 wakati ilipoanza kuongezeka kwa kasi na kufikia kilele chake kati ya 1883 na 1884, kilele chake kilianza wakati Ntsundu ilifikia matumizi yake ya chini mwishoni mwa mwaka wa 1882. Hata hivyo kuanzia 1884 Mnyama ilianza kupungua kwa kasi na matumizi ya Ntsundu yalitawala kipindi cha mwisho, ikitumika mara nyingi zaidi katika gazeti jipya la Imvo Zabantsundu kuliko katika Isigidimi.

p06-01.png

Kielelezo 2: Idadi ya matukio ya Ntsundu na Mnyama

Matokeo haya yanashangaza kwa kuzingatia uchambuzi wa kihistoria hadi sasa na matumizi ya lugha ya siku hizi. Matarajio kutokana na maandiko au kutokana na matumizi ya siku hizi ni kwamba maneno haya ya 'kuwa mweusi' yanaweza kuwa sawa na yanaweza kubadilishwa, au kwamba matumizi ya Mnyama yanaweza kuwa ya kutawala na ya mara kwa mara zaidi ya utambulisho wa kikabila.

Maelezo mafupi ya istilahi hizi yanatoa muktadha muhimu. Wanasayansi wengine, kama vile Ncedile Saule (2017), wamejadili kuwa Abantsundu ilikuwa lugha na dhana ya watu wa Xhosa wenyewe kuhusu rangi ya ngozi au kabila ('njano-kijivu') kabla ya dhana za kikoloni za Weusi na Weupe (angalia Mzileni, 2019, 86 footnote 5). Neno hilo pia lilitafsiriwa na wamisionari na waandishi wa Kiafrika kuwa neno la kikoloni 'native', ikionyesha kwamba pamoja na mwangwi wa kabla ya ukoloni, neno hilo lilihusishwa pia na dhana za kikoloni za tofauti—lakini zisizowekwa alama ya rangi. Mnyama anataja kwa uwazi zaidi muunganiko wa binary kwa njia ambayo Ntsundu hafanyi: wa mweupe-mweusi (mhlophe-mnyama) na mwanga-giza (ubukhanya-ubumnyama). Kwa njia hii, Mynama inaweza kuleta kwa uwazi zaidi migawanyiko ya rangi ya uzoefu wa kikoloni. Istilahi hiyo inaweza kuweka mbele kwa njia isiyo ya moja kwa moja upinzani wa jozi na (abamhlophe ('watu weupe') kwa namna ambayo haiko wazi katika Abantsundu. Lugha ya Mnyama kwa hiyo inaweza kuwa ilishughulikia kwa njia ya moja kwa moja zaidi tofauti za rangi ambazo wakoloni walifanya kati ya 'Weusi' na 'Weupe'.

Mjadala huu unaanza tu kugusa mfululizo wa maswali mapya ambayo uchambuzi ulioonyeshwa katika Kielelezo 2 unaleta: maana tofauti za maneno haya zilikuwa ni zipi? Kwa nini vilitumika kwa utofauti ulio wazi huku leo vinaweza kuchukuliwa kuwa visawe? Makala hii itachunguza tu nyakati muhimu za mabadiliko ya lugha. Ninaacha kwa uchambuzi wa baadaye uchunguzi wa maana tajiri za kihistoria na za kilugha za istilahi hizi mbili.

## 6 Wahariri, matajiri, na lugha ya utambulisho

Ufahamu mmoja wa maana katika muundo wa nafasi hii yenye kasoro huonekana tunapobadili mtazamo kutoka magazeti hadi wahariri wa magazeti. Kielelezo 3 sasa kinawasilisha wahariri wanne tofauti walioongoza magazeti haya katika kipindi hicho. Kwa rangi ya zambarau ni James Stewart, mhariri mmisionari aliyesimamia Isigidimi hadi 1876. Katika kijani ni Elijah Makiwane, mhariri wa kwanza wa gazeti wa Kiafrika aliyekuongoza Isigidimi hadi 1881. Katika rangi ya machungwa tunamwona John Tengu Jabavu, katika nafasi yake yote kama mhariri wa Isigidimi kuanzia 1881 hadi 1884 na katika mpito wake kwenda kwenye gazeti lake mwenyewe Imvo Zabantsundu, ambalo alilianzisha alipoondoka Isigidimi mwishoni mwa 1884. Hatimaye, William Wellington Gqoba, aliyeonyeshwa katika bluu, alikuwa mhariri wa Isigidimi kutoka mwishoni mwa 1884 hadi kifo chake mwaka 1888, na Isigidimi ilifungwa hivi karibuni baada ya kifo chake.

Tunapotazama uhariri, twaona kwamba Ntsundu ilitumiwa mara nyingi chini ya uongozi wa mishonari wa Stewart. Pia ilikuwa na mvuto kwa mhariri wa isiXhosa, ikiongezeka kwa kasi wakati Makiwane, mhariri wa kwanza Mwafrika, alipochukua nafasi. Hata hivyo matumizi hayo yalipungua polepole chini ya uhariri wa Makiwane. Mchoro 3 pia unaonyesha kwamba utambulisho wa Mnyama haukutumika mara kwa mara chini ya uhariri wa Stewart au Makiwane, na kwamba lugha ya Mnyama haikuibuka kuchukua nafasi ya lugha ya Ntsundu wakati wa kupungua kwake polepole. Badala yake, tunaona athari inayoonekana wazi ambayo J.T. Jabavu alikuwa nayo katika kukuza utambulisho wa Mnyama. Kuanzia mwanzo wa kipindi chake cha kumi akiwa mhariri wa Isigidimi, twaona ongezeko kubwa katika matumizi ya Mnyama. Hii inaonyesha wazi kwamba Jabavu alicheza jukumu kubwa katika kukuza utambulisho wa pamoja wa Abamnyama kwa harakati zinazoibuka za kitaifa.

Muktadha wa kihistoria wa Jabavu unasaidia kuweka katika muktadha ukuzaji huu wa utambulisho wa Mnyama. Jabavu alikuwa kiongozi muhimu katika kutokea kwa shughuli za kisiasa za Kiafrika zilizopangwa, lakini pia alikuwa na uzoefu wa kina hasa katika jamii ya kikoloni. Kama mhariri wa Isigidimi na baadaye Imvo Zabantsundu, Jabavu alihamasisha mkakati wa kisiasa wa 'maendeleo' ulioangalia mustakabali wa Kiafrika badala ya historia ya Kiafrika. Viongozi wengine wa kifikra wa Xhosa wa kipindi hicho walikuza utambulisho wa Afrika na Xhosa ambao uliimarisha na kurejesha uhusiano na utamaduni wa Xhosa, historia na utambulisho (Soga, 1983; Wauchope, 2008; Gqoba, 2015; Mqhayi, 2009). Jabavu badala yake alitafuta maendeleo ya Kiafrika kupitia uhamasishaji wa Waafrika kushiriki kwa njia ya moja kwa moja zaidi katika taasisi za kikoloni, hasa Bunge la Cape. Aliamini kuwa ili kupata faida kwa watu wa Kiafrika, ilikuwa ni lazima kudai na kulinda haki za Waafrika moja kwa moja ndani ya mfumo wa kisiasa na kisheria wa kikoloni.

p07-01.png

Kielelezo 3: Wahariri na Ntsundu na Mnyama

Historia hii inasaidia kuelezea mabadiliko ya nguvu ya lugha ya kikabila iliyoonekana kuibuka chini ya uhariri wa Jabavu. Lugha ya Kinyama katika muktadha huu yaonekana ikiegemea dhana za kikoloni za utambulisho wa Kiafrika kwa msingi wa Black vs White. Utambulisho kama huo ni muhimu unapokuwa katika mazungumzo ya moja kwa moja na taasisi na mamlaka za kikoloni, ukionyesha na kupinga ubaguzi wa rangi wa kikoloni. Kwa hiyo, mkazo wa mapema wa Jabavu kwa utambulisho wa Mnyama waonekana kuwa "Ufahamu mbaya wa Weusi" (Mbembe, 2017, 30), uliobuniwa na mtu ambaye alikuwa amejihusisha na mahusiano na wazungu waliomwona kama Black, na waliojaribu kupata habari za ubaguzi wa rangi ili kupambana na tofauti za kijamii alizokuwa akikabili, na kujenga harakati mpya za kisiasa zenye kufuatia utamaduni wa kisasa.

Ushawishi huu wa uhariri unaonyesha jukumu la nguvu ambalo wasomi na viongozi wa kisiasa wa Afrika, kama vile Jabavu, walikuwa nalo katika kuunda mjadala na mazungumzo ya siasa za kitaifa zinazoibuka. Hata hivyo, haielezei hadithi yote. Ingawa ni wazi kwamba Jabavu alilenga kuunda hisia ya pamoja ya utambulisho wa Abamnyama alipochukua Isigidimi, mkazo huu kwenye lugha ya Mnyama haukuendelea. Ili kuelewa kwa nini lugha ya Mnyama ilirudi nyuma, ni lazima tena tubadilishe mtazamo ili kufanya ionekane nguvu nyingine inayoongoza ya kipindi hicho: uhamasishaji wa wapiga kura wa Kiafrika na ushiriki wa uchaguzi katika Bunge la Cape.

## 7 Athari ya umiliki wa Afrika juu ya utambulisho wa pamoja

Kielelezo 4 kinaweka juu matukio muhimu katika historia ya uhamasishaji wa wapiga kura wa Kiafrika juu ya mabadiliko ya marudio ya neno. Kama nitakavyoonyesha, kuhamasisha jamii ya Kiafrika kupiga kura na kupinga kuondolewa kwa haki ya kupiga kura kwa Waafrika kulikuwa na athari kubwa katika lugha ya mwanzo wa utaifa.

Kuanzishwa kwa "Serikali ya Kuwajibika" katika Cape mwaka 1872 kulihamisha mamlaka kutoka kwa Gavana aliyeteuliwa kikoloni hadi kwa Bunge lililochaguliwa. Wakati huu Koloni la Cape lilifuata mtindo wa Uingereza wa vikwazo vya wapiga kura kulingana na tabaka: hakukuwa na kikwazo cha rangi, lakini wapiga kura walipaswa kustahiki kwa kumiliki mali (ardhi) au kupata mapato juu ya kiwango cha mwaka. Ingawa Waafrika wachache waliopata elimu ya kimisionari walistahili kupiga kura, mashirika ya kitaifa yaliona fursa ya kuwahamasisha zaidi watu wa vijijini wa Xhosa ambao walistahili kutokana na umiliki wao wa ardhi ya kijamii. Kufuatia kampeni za uhamasishaji wa wapiga kura, kufikia 1886 wapiga kura wa Kiafrika walikuwa asilimia 47 ya wapiga kura wote katika wilaya 5 muhimu za Eastern Cape, kitovu cha harakati za proto-utaifa. Katika wilaya hizi, wapiga kura wa Kiafrika wangeweza kubadilisha kwa uthabiti kura ili kumpeleka mgombea wao aliyemchagua kwenye Bunge la Cape (Walshe, 1969; Odendaal, 2013, 96 kwa mgawanyo wa wapiga kura). Mnamo 1887 sheria mpya (Sheria ya Usajili wa Wapiga Kura Bungeni) zilipendekezwa ambazo zilitishia moja kwa moja ushiriki wa Waafrika katika uchaguzi. Sheria hizi, miongoni mwa mabadiliko mengine, zingeondoa umiliki wa ardhi wa kikabila kama msingi wa kukidhi sifa ya kumiliki mali ili kupiga kura (tazama Odendaal 2013, 144, Walshe 1969, 587). Jumuiya inayounga mkono mataifa hayo ilijibu mara moja na shughuli za kisiasa zikafikia kilele kipya upande wa mashariki wa Cape kukiwa na mahusiano mapya kati ya jumuiya za kisiasa za mashambani na mijini za Afrika (Odendaal, 2013). Ingawa muswada huo ulipitishwa mnamo Septemba 1887, kushindwa kwa kisiasa kuliongeza tu jitihada za uratibu wa harakati za kuunga mkono taifa hilo ambazo zilishiriki kwa dhati katika uchaguzi wa 1889.

Historia hii fupi inatoa mazingira ya kuelewa mabadiliko muhimu kuonekana katika sura ya 4. Mistari ya buluu iliyo wima yaonyesha uchaguzi mpya kwenye Bunge la Cape mwaka 1879, 1884 na 1889. Hatuoni athari hususa kwenye lugha ya Ntsundu na Kinyama mwaka 1879, wakati ambapo viongozi wa Afrika hawakujaribu kuwahamasisha Waafrika kupiga kura. Hata hivyo, tunaona athari kubwa kwenye matumizi ya lugha kwa uchaguzi wa 1884. Katika kipindi cha kuelekea uchaguzi huu, jumuiya ya wasomi wa Kixhosa, hasa Jabavu, walijihusisha kwa kina katika kujadili uchaguzi, ingawa idadi za usajili zilikuwa bado hazijafikia kiwango cha kutosha kwa Waafrika kubadili kura.

p08-01.png

Kielelezo 4: Uchaguzi na Ntsundu na Mnyama

Mabadiliko mawili muhimu yanaonekana: kwanza, chini ya uhariri wa Jabavu, mjadala wa utambulisho wa Mnyama unafikia kilele katika kipindi cha kuelekea uchaguzi wa 1884. Pia ni katika wakati huu ambapo lugha ya Ntsundu inafikia kigeu chake cha mwelekeo: ikihama kutoka kiwango chake cha chini kabisa mwishoni mwa 1882, na kuanza kupanda kutoka 1883, hasa katika kipindi cha kuelekea uchaguzi. Ntsundu inakaribia kuifikia lugha ya Mnyama muda mfupi kabla ya uchaguzi. Lugha ya Mnyama inafikia kilele kwa takriban 0.275% ya maneno yote na lugha ya Ntsundu inafikia takriban 0.225%. Pili, tunaona ushawishi unaotofautiana wa wasomi na jumuiya pana. Jabavu, ambaye alikuwa na shughuli nyingi katika uchaguzi wa 1884, anaonekana kusukuma mtazamo wake juu ya utambulisho wa Mnyama hadi viwango vipya ili kuwahamasisha Waafrika wakati wa kipindi cha uchaguzi. Hata hivyo kurudi kwa lugha ya Ntsundu kunaweza kuashiria msukumo mkubwa wa kijamii wa neno ambalo lilitumiwa katika uchaguzi.

Mwangwi huu mpana wa kijamii wa utambulisho wa Ntsundu unadhihirishwa wazi mwaka 1887 na 1888. Tunashuhudia mwinuko mkubwa zaidi wa masafa ya lugha ya Ntsundu mwaka 1887 wakati wa majadiliano ya Bunge kuhusu sheria zinazopendekezwa za kuondoa haki ya kupiga kura (eneo lililochorwa kwa nyekundu). Katika Imvo kilele hicho kinatokea sambamba na kipindi cha mjadala wa bunge na katika Isigidimi kilele hicho kinatokea moja kwa moja baada ya sheria kupitishwa. Tunaona pia athari ya uchaguzi wa 1889, huku kipindi cha miezi 6 kabla ya uchaguzi kikiwa na kivuli cha bluu. Katika kipindi hiki cha kampeni ya uchaguzi tunaona mpepo katika matumizi ya utambulisho wa Ntsundu katika makala yote mawili.

Msisitizo huu wa utambulisho wa Ntsundu unalingana na muundo mkubwa zaidi. Baada ya uchaguzi wa 1884, Ntsundu iliendelea kuongezeka na matumizi ya Mnyama yalipungua haraka. Katika hali ya kunyimwa haki ya wapiga kura, matumizi ya Ntsundu yaliongezeka hadi karibu 1% ya maneno yote katika mwezi mmoja, ambapo Mnyama ilikuwa na ongezeko dogo lililofikia 0.2% tu. Msukumo wa uchaguzi wa 1889 (eneo lililochorwa bluu) linaweza hata kuashiria kukandamizwa kwa lugha ya Mnyama, likifikia kiwango chake cha chini katika Imvo na kubaki chini kwa mwaka mzima wa 1889.

Mabadiliko haya katika lugha yanaonyesha uhusiano wa wazi na uhamasishaji wa wapiga kura wa Kiafrika na chaguzi. Hii inaonyesha kwamba lugha ya "Uafrika" ulioshirikishwa haikuamuliwa na tabaka la wasomi pekee. Badala yake utambulisho wa Ntsundu unaonekana kuwa na mwangwi mkubwa ndani ya jamii pana ambao Mnyama haukuwa nao. Kumbukeni kwamba ni wapiga kura wengi wa Kiafrika wenye ardhi za vijijini au za makabila ambao wangeweza kujiandikisha kupiga kura, na ni wapiga kura hawa ambao walitishiwa kupoteza haki zao za kupiga kura. Hilo ladokeza kwamba huenda lugha ya Mnyama na Ntsundu ilikuwa na maana kwa sababu tofauti - tofauti kwa jamii mbalimbali. Lugha ya utambulisho ya Mnyama inaonekana kuweka mbele kwa uwazi zaidi ubaguzi wa rangi kati ya Weusi na Weupe, na hivyo inaweza kuwa iligusa zaidi watu kama Jabavu na wengine wa Kixhosa wenye elimu ya kimisionari au wa mijini ambao walikuwa katika mawasiliano ya kila siku na wakoloni weupe na kukabili ubaguzi wa rangi kupitia lugha ya Weusi na Weupe. Hata hivyo, huenda ikawa kwamba lugha ya Ntsundu kwa hakika ilikuwa dhana iliyobeba mwangwi wa kina zaidi kwa jamii pana ya vijijini ya harakati za awali za utaifa, iliyotokana na mfumo wa kale wa maarifa ya isiXhosa uliokuwepo kabla ya ukoloni. Ushahidi kutoka magazetini pia unaonyesha kwamba mashirika ya Kiafrika yaliyoanza miaka ya 1880 tayari yalikuwa yakitumia lugha ya Ntsundu kwa kiasi kikubwa zaidi kuliko lugha ya Mnyama, na pia yalikuza utambulisho huu katika vipindi vya uchaguzi.

Uchambuzi huu pia unapendekeza kwamba Jabavu alikuwa makini na mwenye kuitikia mwangwi huu mpana wa jamii. Jambo la kukumbukwa ni kwamba, ingawa alikuwa amekuza utambulisho wa Mnyama wakati wake huko Isigidimi, uchaguzi wa 1884 huenda ulimwonyesha Jabavu kwamba utambulisho huu haukuwa ule wenye mwangwi mkubwa zaidi. Alipochagua jina la gazeti lake jipya Jabavu mwenyewe aligeukia utambulisho wa Ntsundu: Imvo Zabunsundu. Kwa ujumla, uchambuzi huu unaonyesha athari ambazo viongozi kama Jabavu wanaweza kuwa nazo katika mjadala wa kisiasa na utambulisho. Lakini pia unaonyesha kwamba jamii kubwa zaidi ilikuwa na athari kubwa na, kwa kipindi hiki, yenye kufafanua kwenye lugha ya mjadala wa kisiasa. Matokeo haya yanaonyesha kwamba wazungumzaji wa isiXhosa walikuwa wakishiriki katika mijadala kuhusu utambulisho kwa misingi ya epistemolojia ya isiXhosa, na yanadhihirisha jinsi watu binafsi, matukio, na ushiriki wa pamoja wa kisiasa vyote vilivyounda na kuunda upya mawazo ya msingi ya kujitambua kisiasa katika utaifa wa mapema wa Kiafrika.

## 8 Hitimisho

Makala haya yanaeleza matumizi ya uchanganuzi wa marudio ya maandishi kwa muda ambao unazingatia maneno ya mizizi na inatoa mbinu inayoweza kufikiwa kwa urahisi ya kuchunguza maandishi ya isiXhosa. Mbinu hii ina faida maalum kwa sababu inaepusha hitaji la zana nyingine changamano za uchakataji wa lugha asilia ambazo ni chache kwa isiXhosa. Kwa sababu hii, mbinu hiyo inaweza pia kuwa na faida kwa lugha nyingine za agglutinative zinazokosa rasilimali. Mkabala huo pia una manufaa kwa wasomi wa sayansi za jamii na ubinadamu kwa kuwa ni rahisi kiufundi, lakini unahitaji maarifa ya kutosha ya kimuktadha ya maandishi yanayochunguzwa.

Ninaonyesha umuhimu wa mbinu hii kupitia uchambuzi wa uundaji wa utambulisho wa kisiasa ulioshirikishwa katika mwanzo wa utaifa wa Kiafrika. Kwa kutumia mbinu zilizoelezwa, ninaonyesha mabadiliko katika matumizi ya maneno muhimu ya utambulisho. Nimejikita kwenye dhana zinazoshindana za isiXhosa za 'Uweusi' unaoshirikiwa, -Ntsundu na -Mnyama. Makala imechunguza jinsi viongozi binafsi (kama J.T. Jabavu), matukio ya kihistoria (kama uhamasishaji wa wapiga kura wa Kiafrika na kunyimwa haki ya kupiga kura), na jamii pana (kama wapiga kura wa vijijini wa Kixhosa) wote walivyochukua nafasi yenye ushawishi katika kuunda mijadala ya utambulisho wa pamoja. Kisa hiki kinaonyesha fursa zilizoundwa kwa kutumia mbinu za uchanganuzi wa maandishi kikompyuta kwa isiXhosa, kwani utafiti unaweza kufichua mabadiliko ya kijamii katika lugha ya utambulisho ya utaifa wa mapema wa Kiafrika ambayo yamebaki yasiyoonekana kwa uchanganuzi wa karibu wa maandishi au mikabala ya kihistoria kwa nyenzo hizi. Mbinu hizi kwa hivyo zinaunga mkono na kuongeza mbinu zilizopo za utafiti wa ubora. Hii inatoa fursa mpya ya kujifunza isiXhosa na nyenzo nyingine za lugha za Kiafrika, na mtazamo mpya juu ya maswali muhimu ya binadamu na sayansi ya kijamii.

## Mapungufu

Makala inawasilisha mbinu ambayo imeundwa kwenye maandishi ya isiXhosa, ambayo makala inapendekeza inaweza kuwa muhimu kwa lugha ambatizi zenye rasilimali chache, ikiwa ni pamoja na lugha za Kiafrika na lugha nyingine za kimataifa. Kama ilivyobainishwa katika maandishi makuu, kikwazo kikuu ni matumizi yake kwa uchambuzi wa maandishi ya isiXhosa pekee. Inawezekana kwamba vipengele vya kisarufi vya lugha nyingine haviendani na mbinu hiyo. Upungufu huu unaweza kupunguzwa kwa njia kadhaa: isiXhosa ina sifa nyingi za sarufi za kundi kubwa la lugha za Bantu ikiwa ni pamoja na mfumo wa kawaida wa darasa na kwa hivyo njia iliyoelezwa hapa ina uwezekano wa kupanuka. Lugha ambatizi kwa ujumla zinashiriki muundo wa maneno ya mizizi yanayobadilishwa na viambishi awali na viambishi tamati ambao mbinu hii imeundwa kuutumia. Hata hivyo, mwandishi hajajaribu kiwango na vikwazo vya matumizi kwa lugha nyingine.

Uchambuzi uliowasilishwa hapa pia una mipaka: uchunguzi kifani ni sehemu tu na hauwezi kufanya ionekane kikamilifu kina na mipaka ya uchambuzi wa kihistoria na wa ubora uliotumika pamoja na uchambuzi wa kiasi kutokana na vikwazo vya nafasi. Kikwazo hiki kunamaanisha kuwa kesi iliyochunguzwa inapaswa kuchukuliwa kama mfano wa utafiti unaowezekana badala ya kauli ya kihistoria iliyothibitishwa kikamilifu. Mwandishi wa makala haya si mzungumzaji wa lugha ya kwanza ya Kixhosa. Utafiti wa ubora unaounga mkono hoja umehusisha kusoma sehemu za maandishi ya gazeti la isiXhosa ambayo hutumia maneno muhimu yaliyozungumziwa, na umekamilishwa na kusoma kwa upana fasihi ya msingi katika tafsiri na fasihi ya sekondari iliyoandikwa kwa Kiingereza.

## Taarifa ya Maadili

Utafiti huu umetumia maandishi ya kihistoria ya Kixhosa ambayo yako katika uwanja wa umma na yamebadilishwa kuwa ya kidijitali na kuwekwa wazi kwa umma.

Wachambuzi wa kibinadamu na wahariri wa lugha waliofanya kazi kwenye maandishi yaliyobadilishwa kuwa ya kidijitali yaliyochambuliwa hapa wote wameajiriwa kama wanachama wa mradi mkubwa wa utafiti wa kumbukumbu. Wachambuzi wote na wahariri ni wazungumzaji wa lugha ya kwanza ya isiXhosa ambao ni wanafunzi au watafiti.

Mbinu iliyoelezwa katika makala hii inaweza kuwa na manufaa hasa kwa lugha zenye rasilimali chache. Njia hii haitumii zana za kisasa, bali inaeleza jinsi mbinu za kimbinara zinazopatikana zinavyoweza kutumika kuzipitisha hatua ngumu zaidi za NLP ambazo huenda hazipatikani kwa lugha zinazokosa rasilimali. Kwa sababu hii, mwandishi anaamini kwamba utafiti huu una uwezo mdogo wa kusababisha madhara. Badala yake, inaweza kuwa na uwezo wa kuimarisha utafiti wa kompyuta katika lugha zinazokosa rasilimali, kuendeleza ufikiaji sawa zaidi wa mbinu za utafiti wa maandishi ya kompyuta.

## Shukrani

Makala hii imeandikwa kwa msaada wa sehemu kutoka Taasisi ya Utafiti wa Taifa ya Afrika Kusini, msaada namba 138493.

## Maelezo

1 Data pia inapatikana kwa daima kwa ajili ya upatikanaji na kupakua kutoka kwenye hazina, Isigidimi: https://doi.org/10.25375/uct.22332271 na Imvo: https://doi.org/10.25375/uct.22332268

2 Imejumuishwa uwiano wa aina-kwa-tokeni (TTR), uwiano wa idadi ya maneno ya kipekee kwa idadi ya maneno yote. Hii inaelezea utofauti wa maneno katika maandishi. Inapozingatiwa kwa matoleo binafsi ya magazeti yote mawili, uwiano huu unasalia kuwa thabiti sana katika kipindi chote (Imvo : 0.608 ± 0.036, Isig : 0.554 ± 0.052).

3 Hili linafanywa kwa kutambua na kutenga aya zote zenye >50% maneno ya Kiingereza kwa kutumia orodha ya maneno ya Kiingereza kutoka kifurushi cha NLTK nltk.corpus.words.

4 Pia ninakagua uwiano kati ya asilimia hii ya marudio na jumla ya maneno pamoja na uwiano wa aina-kwa-ishara katika kiwango cha toleo la gazeti. Kwa maneno mawili lengwa yaliyochambuliwa hapa chini (-Ntsundu na -Mnyama) hakuna uwiano muhimu wa kitakwimu kati ya asilimia ya marudio na jumla ya maneno. Hakuna uhusiano unaostahimili kiakisi kati ya TTR na asilimia ya mzunguko, isipokuwa kwa ukubwa mdogo sana wa uhusiano kati ya TTR na Mnyama katika Imvo (r(311)=0.11, p=.0476) na kwa TTR na Ntsundu katika Isigidimi (r(163)=.24, p=.002). Uwiano huu usio muhimu au wa ukubwa wa chini unapendekeza kuwa mabadiliko katika jumla ya kiasi cha maandishi na utofauti wa kileksika (unavyoonyeshwa na TTR) hausababishi mabadiliko yanayoonekana katika uchambuzi.

5 Ninatumia kamusi ya Python, na kuongeza idadi ya kila neno lenye sifa maalum ambalo linalingana na muundo.

6 Uchambuzi huu unalenga maneno haya kama yanavyotumika kuhusu watu (wakati wa mmoja na wengi) kwa kujumuisha viambishi -ba, -o, au -u katika utafutaji.

7 Zingatia kwamba 'native' lilikuwa neno la kikoloni la kimataifa ambalo halikuhusishwa tu na 'weusi' (linganisha Marekani au New Zealand).

## Marejeo

David Attwell. 2005. Rewriting Modernity: Studies in Black South African Literary History. KwaZulu-Natal University Press, Pietermaritzburg.

Alistair Baron, Paul Rayson, and Dawn Archer. 2009. Word frequency and key word statistics in corpus linguistics. Anglistik, 20(1):41–67.

Katherine Bode. 2017. The Equivalence of "Close" and "Distant" Reading; or, Toward a New Object for Data-Rich Literary History. Modern Language Quarterly, 78(1):77–106.

Partha Chatterjee. 1986. Nationalist Thought and the Colonial World: A Derivative Discourse? Zed Books.

Jean Comaroff and John L. Comaroff. 1991. Of revelation and revolution, volume 1: Christianity, colonialism, and consciousness in South Africa, volume 1. University of Chicago Press.

John L. Comaroff and Jean Comaroff. 1997. Of revelation and revolution, volume 2: The dialectics of modernity on a South African frontier, volume 2. University of Chicago Press.

William Wellington Gqoba. 2015. Isizwe esinembali: Xhosa histories and poetry (1873-1888). University of KwaZulu-Natal Press, KwaZulu-Natal.

Andreas H Jucker, Franz Lebsanft, and Gerd Fritz. 1999. Historical dialogue analysis. Historical Dialogue Analysis, pages 1–486.

S Jänicke, G Franzini, M F Cheema, and G Scheuermann. 2015. On Close and Distant Reading in Digital Humanities: A Survey and Future Challenges. Eurographics Conference on Visualization (EuroVis), page 21.

Xolela Mangcu. 2014. Biko : a life. I.B. Tauris, London.

Ntongela Masilela. 2013. An Outline of the New African Movement in South Africa. Africa World Press, New Jersey.

Ntongela Masilela. 2014. The Historical Figures of the New African Movement. Africa World Press, New Jersey.

Achille Mbembe. 2017. Critique of Black Reason. Duke University Press.

Khwezi Mkhize. 2008. Carrying the Cross: Isaac William(s) Wauchope's Ingcamango Ebunzimeni. Master's thesis, University of the Witwatersrand.

Khwezi Mkhize. 2018. 'To See Us As We See Ourselves': John Tengo Jabavu and the Politics of the Black Periodical. Journal of Southern African Studies, 44(3):413–430.

Franco Moretti. 2013. Distant Reading. Verso Books.

Samuel E. K. Mqhayi. 2009. Abantu Besizwe: Historical and biographical writings 1902-1944 SEK Mqhayi. Wits University Press, Johannesburg.

Lulamile Mzamo, Albert Helberg, and Sonja Bosch. 2015. Introducing xgl-a lexicalised probabilistic graphical lemmatiser for isixhosa. In 2015 Pattern Recognition Association of South Africa and Robotics and Mechatronics International Conference (PRASA-RobMech), pages 142–147. IEEE.

Pedro Mzileni. 2019. (Re)imagining Mandela's Leadership esiXhoseni. International Journal of Critical Diversity Studies. Publisher: Pluto Journals.

M. Ndletyana, editor. 2008. African intellectuals in 19th and early 20th century South Africa. HSRC Press, Cape Town.

Abner Nyamende. 2000. The Life and Works of Isaac William(s) Wauchope. PhD Thesis, University of Cape Town, Cape Town.

André Odendaal. 2013. The founders: The origins of the ANC and the struggle for democracy in South Africa. The University Press of Kentucky, Kentucky.

Martin Puttkammer and Jakobus S. Du Toit. 2021. Canonical Segmentation and Syntactic Morpheme Tagging of Four Resource-scarce Nguni Languages. Journal of the Digital Humanities Association of Southern Africa, 3(03).

Ncedile Saule. 2017. King Hintsa memorial lecture. Public lecture.

Jonathan Schoots. 2020. S.E.K. Mqhayi and African social analysis: African sociological thought in colonial South Africa. Social Dynamics, 46(3):493–514.

Leo Jonathan Schoots. 2021. Novelty, Networks, and the Rise of African Nationalism: African Intermediary Intelligentsia and the Making of Political Innovation in Colonial South Africa (1860-1890). Ph.D., The University of Chicago, United States – Illinois.

Tiyo Soga. 1983. The journal and selected writings of the Reverend Tiyo Soga. The Graham's Town series 7. A.A. Balkema, Cape Town.

Les Switzer and Donna Switzer. 1979. The Black press in South Africa and Lesotho: a descriptive bibliographic guide to African, Coloured, and Indian newspapers, newsletters, and magazines, 1836-1976. Boston: Hall.

A. P. Walshe. 1969. The Origins of African Political Consciousness in South Africa. The Journal of Modern African Studies, 7(4):583–610.

Isaac Williams Wauchope. 2008. Isaac Williams Wauchope: selected writings 1874-1916. Van Riebeeck Society, Cape Town.
