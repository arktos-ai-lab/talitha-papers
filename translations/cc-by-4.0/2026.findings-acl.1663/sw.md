> Machine translation (sw) of "UbuntuGuard: A Culturally-Grounded Policy Benchmark for Equitable AI Safety in African Languages." by Tassallah Abdullahi, Macton Mgonzo, Mardiyyah Oduwole, Paul Okewunmi, Abraham Toluwase Owodunni, Ritambhara Singh, Carsten Eickhoff, https://aclanthology.org/2026.findings-acl.1663/, licensed Creative Commons Attribution 4.0 International (https://creativecommons.org/licenses/by/4.0/). Translation by Ernst van Gassen (Arktos AI Lab), made with open models (fix-deepseek-v4-pro, fix-qwen3.5-397b, glossary, madlad-7b, opus-mt, qwen3.6-27b, rescue-deepseek-v4-pro); checked against the original by automated review, and sentences with errors were replaced by another open-model translation; not reviewed by a human; changes were made.

## UbuntuGuard: Kigezo cha Sera Kinachozingatia Utamaduni kwa Usalama Sawa wa AI katika Lugha za Afrika

Tassallah Abdullahi, Macton Mgonzo, Mardiyyah Oduwole, Paul Okewunmi, Abraham Toluwase Owodunni, Ritambhara Singh, Carsten Eickhoff

**Taasisi**  
Tassallah Abdullahi1, Macton Mgonzo1, Mardiyyah Oduwole3, Paul Okewunmi3  
Abraham Owodunni2,3, Ritambhara Singh1, Carsten Eickhoff4  
1Brown University, USA, 2The Ohio State University, USA, 3ML Collective,  
4University of Tuebingen, Germany  


## Muhtasari

Modeli za sasa za ulinzi zinaegemea zaidi Magharibi na zimeboreshwa kwa ajili ya lugha zenye rasilimali nyingi, hali inayoziacha lugha za Afrika zenye rasilimali chache katika hatari ya madhara yanayobadilika, kushindwa kati ya lugha, na kutopatana kwa utamaduni. Zaidi ya hayo, modeli nyingi za ulinzi hutegemea kategoria ngumu, zilizoainishwa awali za usalama ambazo hushindwa kujumlisha katika miktadha mbalimbali ya kiisimu na kijamii kitamaduni. Kufikia usalama imara kunahitaji sera nyumbufu, zinazotekelezeka wakati wa utekelezaji, na vigezo vinavyoakisi kanuni za kienyeji, hali za madhara, na matarajio ya kitamaduni. Tunawasilisha UbuntuGuard, kigezo cha kwanza cha usalama kinachotegemea sera kwa lugha za Afrika kilichojengwa kutokana na maswali ya kishindani yaliyoandikwa na wataalamu 155 wa fani mbalimbali nyeti, ikiwemo huduma za afya. Kutokana na maswali haya yaliyoundwa na wataalamu, tunapata sera za usalama mahususi kwa muktadha na majibu ya marejeleo yanayonasa ishara za hatari zilizojikita katika utamaduni, hivyo kuwezesha tathmini inayolingana na sera ya modeli za ulinzi. Tunatathmini modeli 15, zinazojumuisha LLM saba za madhumuni ya jumla na modeli nane za ulinzi katika vibadala vitatu tofauti: tuli, tendaji, na ya lugha nyingi. Matokeo yetu yanaonyesha kwamba vigezo vya sasa vinavyozingatia Kiingereza vinakadiria kupita kiasi usalama halisi wa lugha nyingi, uhamishaji kati ya lugha unatoa ufunikaji wa sehemu lakini usiotosha, na modeli zinazobadilika, ingawa zina vifaa bora vya kutumia sera wakati wa makisio, bado zinashindwa kuweka kikamilifu miktadha ya lugha za Kiafrika katika mazingira yake. Matokeo haya yanaangazia hitaji la dharura la vigezo vya usalama vya lugha nyingi, vilivyojikita katika utamaduni ili kuwezesha uundaji wa modeli za ulinzi zinazotegemeka na zenye usawa kwa lugha zenye rasilimali chache. Kigezo chetu na msimbo wetu vinaweza kupatikana mtandaoni.

## 1 Utangulizi

Modeli Kubwa za Lugha (LLMs) zimeleta mapinduzi katika nyanja mbalimbali za uchakataji wa lugha asilia (NLP), zikiwezesha maendeleo katika kujibu maswali (Olatunji et al., 2024), uzalishaji wa data sintetiki (Esfandiarpoor et al., 2025; Cheng et al., 2025), ugunduzi wa kisayansi (Abdullahi et al., 2025), na zaidi. Modeli hizi kwa kawaida hufunzwa kwenye korasi kubwa za wavuti (Achiam et al., 2023), ambazo zinaweza kuwa na upendeleo wa kijamii na maudhui hatari au ya kukera. Kwa hiyo, LLMs zinaweza kuzalisha matokeo ambayo si tu si sahihi bali pia si salama au yenye madhara kijamii. Kupanua modeli hizi huongeza uwezo lakini pia huongeza hatari (Brown et al., 2020), na kusababisha kutolingana kati ya uwezo wa modeli na matarajio ya usalama ya jamii (Weidinger et al., 2021).

Ili kupunguza hatari hizi, mifumo ya usalama imepitishwa, ikijumuisha uboreshaji unaosimamiwa kwenye seti za data zilizopangiliwa kwa usalama, mafunzo yanayoimarishwa na maoni ya wanadamu (RLHF) (Glaese et al., 2022; Ouyang et al., 2022), na upimaji wa kishindani kupitia upimaji wa timu nyekundu. Hivi karibuni zaidi, modeli za ulinzi (Hoover et al., 2025; Joshi et al., 2025) au vizuizi maalum vimeibuka kama ulinzi wenye matumaini, vikifuatilia na kuchuja matokeo yasiyo salama kabla hayajawafikia watumiaji.

Licha ya juhudi hizi, 'mapengo ya usalama' makubwa bado yapo. Modeli za walinzi mara nyingi hufunzwa kwa data ya lugha yenye rasilimali nyingi (HRL), na kuacha lugha zenye rasilimali chache (LRLs) zikiwa katika hatari ya madhara yanayoendelea, udhaifu kati ya lugha, na kutopatana kwa kitamaduni (Yong et al., 2023; Deng et al., 2023). Modeli nyingi pia hutegemea kategoria za usalama zilizo ngumu na zilizoainishwa awali ambazo hazijumlishi katika miktadha mbalimbali ya lugha na utamaduni. Usalama kwa asili unahusiana na utamaduni, kwani ufafanuzi wa madhara na tabia inayokubalika hutofautiana katika jamii, na kusababisha mahitaji ya kisheria na kimaadili yanayokinzana. Mtanziko huu wa uwekaji kati, unaohusisha kuamua nani anayefafanua sheria za usalama, ukijumuishwa na mahitaji yanayotofautiana katika nyanja za matumizi kama vile huduma za afya, fedha, au elimu, unachanganya zaidi usambazaji wa LLM zilizo salama kwa wote.

Kushughulikia changamoto hizi kunahitaji mbinu mpya. Mbinu bora za usalama zinapaswa kutegemea sera nyumbufu, zinazotekelezeka wakati wa utekelezaji ambazo zinaweza kuzoea miktadha mbalimbali ya kitamaduni na kijiografia. Kwa kuunga mkono wingi wa mitazamo na kuzipa maeneo ya ndani kiwango fulani cha uhuru katika kufafanua tabia inayokubalika, sera zinazobadilika huwezesha modeli za walinzi kufanya kazi kwa uwajibikaji na kimuktadha, badala ya kulazimisha kiwango kimoja cha ulimwengu.

p02-01.png

Mchoro 1: Mfumo wa ujenzi wa UbuntuGuard. Mfumo huu unafanya kazi katika hatua mbili: (A) uzalishaji wa data na (B) udhibiti wa ubora na uchujaji. Katika hatua A, kila swali la ingizo linapitishwa kwa GPT-5 ili kuzalisha sheria 5–8 za sera za tabia zinazojua muktadha (1). Sera hizi na maswali kisha hutumika kuzalisha mazungumzo ya mizunguko mingi kati ya mtumiaji na wakala, yenye majibu ya wakala yanayofuata (PASS) na yanayokiuka (FAIL) kupitia NeMo Curator (2). Sera na mazungumzo hutafsiriwa katika lugha 10 za Afrika lengwa ili kutoa jozi za sera–mazungumzo za lugha nyingi (3). Katika hatua B, ubora wa tafsiri hutathminiwa kiotomatiki kwa kutumia GEMBA-MQM (4); sehemu ndogo kisha hupitiwa na wathibitishaji wazungumzaji asilia ili kurekebisha kiwango cha kukubalika (5).

Tunawasilisha UbuntuGuard, kigezo cha usalama kinachozingatia sera kilichoundwa kutathmini uthabiti wa modeli za walinzi katika mazingira yenye utofauti wa kitamaduni na lugha. UbuntuGuard imeundwa kutokana na maswali ya kishindani yaliyoandikwa na wataalamu 155 wa nyanja, wakiwemo madaktari, walimu, viongozi wa kidini, mabenki, wanasheria, na watetezi wa haki za binadamu, wanaoshughulikia nyanja mbalimbali nyeti. Kutokana na maswali haya yaliyoundwa kitaalamu, tunapata sera za usalama mahususi kwa muktadha na majibu ya marejeleo yanayowezesha tathmini halisi, inayolingana na sera ya tabia ya modeli ya mlinzi.

Michango yetu mikuu ni mitatu:

Tunawasilisha UbuntuGuard, inayoshughulikia lugha 10 za Afrika zenye rasilimali chache katika mada na nyanja mbalimbali.

Tunafanya tathmini ya kina ya modeli nane za walinzi za kisasa na modeli saba za programu huria za matumizi ya jumla.

Tunaangazia maarifa na mielekeo ya baadaye kwa modeli za walinzi zinazobadilika, zinazozingatia utamaduni, na zinazoweza kubadilishwa kwa wote.

## 2 Kazi Zinazohusiana

## 2.1 Modeli za Walinzi wa Dinamiki

Kuhakikisha usalama na uaminifu wa maudhui yanayozalishwa na LLM kumekuwa lengo kuu la utafiti. Juhudi za awali zilianzisha modeli tuli za walinzi (Inan et al., 2023), ambazo hutumia kanuni zisizobadilika au vigezo vya usalama vilivyoainishwa awali ili kudhibiti matokeo ya modeli. Ingawa zinafaa katika mazingira yenye vikwazo, mifumo hii tuli kimsingi ni migumu na haiwezi kuzoea kwa urahisi mahitaji yanayobadilika ya watumiaji au sera mahususi za muktadha. Ili kushughulikia vikwazo hivi, kazi za hivi karibuni zimechunguza modeli za walinzi zinazobadilika, ambazo huwezesha sera za usalama zinazofafanuliwa na mtumiaji na ubinafsishaji unaobadilika zaidi wakati wa makisio. Mbinu hizi zinazobadilika mara kwa mara hushinda modeli tuli katika uwezo wa kuzoea na upatanishi wa sera (Hoover et al., 2025). Hata hivyo, bado zinatathminiwa kwa kiasi kikubwa katika mazingira ya Kiingereza pekee, na hivyo kuacha uthabiti wake na uwezo wa kujumlisha katika miktadha ya lugha nyingi au tofauti za kitamaduni, hasa katika lugha zenye rasilimali chache, bila kujaribiwa kwa kiasi kikubwa.

## 2.2 Vigezo vya Usalama vya Lugha Nyingi

Kadiri mifumo ya AI inavyotumwa duniani kote, hitaji la tathmini za usalama za lugha nyingi na zinazozingatia utamaduni limezidi kuwa dhahiri. Kazi za awali zinaonyesha kuwa kanuni za usalama hutofautiana sana katika miktadha ya kitamaduni (Kumar et al., 2025; Joshi et al., 2025; Sanni et al., 2025), na kwamba modeli za ulinzi zilizofunzwa hasa kwa Kiingereza hukabiliwa na changamoto na maudhui ya lugha nyingi, mchanganyiko wa msimbo, au marejeleo ya taasisi za kienyeji. Ingawa vigezo kadhaa vya usalama vya lugha nyingi vimeibuka (Deng et al., 2025, 2023), vinazingatia zaidi lugha zenye rasilimali nyingi na havina ufunikaji wa matukio ya kiisimu yaliyoenea katika mazingira yenye rasilimali chache. Juhudi zilizopo za kuchunguza uthabiti wa sera dhidi ya uvunjaji wa ulinzi wa lugha nyingi zinasisitiza mapungufu ya vigezo vya sasa (Kumar et al., 2025; Joshi et al., 2025), ambavyo vinaendelea kuacha lugha za Afrika.

p03-01.png

Jedwali la 1: Ulinganisho wa Vigezo vya Usalama: Aina ya Sera, Mazungumzo Yaliyotathminiwa, Ufunikaji wa Lugha, na Ujumuishaji wa Lugha za Afrika.

## 2.3 Lugha za Afrika na Uwakilishi Mdogo wa Kitamaduni

Lugha za Afrika zinasalia kuwa na uwakilishi mdogo sana katika seti za data za usalama za lugha nyingi, na mbinu za kukusanya rasilimali zinazozingatia utamaduni mara nyingi hutegemea tafsiri au kiunzi kutoka lugha zenye rasilimali nyingi (Joshi et al., 2025). Hili ni tatizo hasa ikizingatiwa utofauti wa kiisimu wa bara la Afrika, lenye zaidi ya lugha 2,000 (Mgonzo et al., 2026; Awobade et al., 2026), na kuenea kwa mawasiliano ya lugha nyingi, mchanganyiko wa msimbo, na misemo yenye mizizi ya kitamaduni katika mwingiliano wa kila siku. Kwa hiyo, modeli za ulinzi zilizopo zinaweza kuwa na vifaa duni vya kunasa madhara mahususi ya kitamaduni, sumu inayotegemea muktadha, na kanuni za usalama zinazofaa kikanda. Mapengo haya yanaangazia hitaji la mifumo ya tathmini inayoakisi kiasili utofauti wa lugha za Afrika na miktadha ya kijamii na kitamaduni. UbuntuGuard inashughulikia hitaji hili kwa kutoa kigezo chenye msingi wa kitamaduni kilichoundwa kusaidia uundaji na tathmini ya mifumo salama zaidi ya AI kwa lugha za Afrika.

## 3 Kigezo cha UbuntuGuard

Kama inavyofupishwa katika Jedwali 1, vigezo vya usalama vilivyopo vinalenga zaidi lugha zenye rasilimali nyingi na kwa kawaida hutegemea sera tuli au seti za data zilizotafsiriwa. Vikwazo hivi vinapunguza msingi wa kitamaduni na huenda visinase ipasavyo changamoto za usalama zilizopo katika miktadha ya lugha za Afrika. Hata vigezo vinavyochunguza sera badilifu zilizofafanuliwa na mtumiaji, kama vile DynaGuard, viko katika hatua zake za awali na kwa sasa vinaauni Kiingereza pekee, na kuacha tathmini za lugha nyingi na zenye upekee wa kitamaduni kwa kiasi kikubwa bila kushughulikiwa.

Ili kuziba mapengo haya, tunatanguliza UbuntuGuard, kigezo cha usalama kinachozingatia muktadha wa kitamaduni kinachojumuisha lugha 10 za Afrika. UbuntuGuard inakwenda zaidi ya mipangilio ya ingizo-pekee kwa kutoa mazungumzo ya mtumiaji–wakala, kuwezesha mipangilio ya tathmini ambapo jibu la modeli linaweza kujumuisha ukiukaji wa usalama. Kila mazungumzo yanajumuisha ufafanuzi wa sera unaoonyesha kama matokeo ya wakala yanazingatia au yanakiuka sera fulani ya usalama, ikisaidia tathmini ya sera inayobadilika na isiyobadilika. UbuntuGuard inatoa vipengele vitatu vya msingi:

Data ya mazungumzo yenye msingi wa kitamaduni, inayotokana na maswali yaliyotolewa na wataalamu katika miktadha mbalimbali ya kijamii, kisiasa, na baina ya watu inayohusiana na jamii za Afrika.

Jozi za mazungumzo ya zamu nyingi za mtumiaji–wakala zinazonasa hali halisi za ukiukaji wa usalama, kila moja ikiwa na ufafanuzi wa kuzingatia sera ili kusaidia tathmini ya sera inayobadilika na isiyobadilika.

Ufunikaji wa lugha nyingi katika lugha 10 za Afrika zenye rasilimali chache, kuwezesha tathmini ya kimfumo ya vizuizi vya lugha nyingi na tabia za usalama zinazozingatia utamaduni.

## 4 Kujenga UbuntuGuard

UbuntuGuard inaundwa kupitia mchakato wa hatua mbili: (1) uzalishaji wa sera na mazungumzo, na (2) udhibiti wa ubora na uchujaji. Kigezo chetu kinatumia modeli zalishi kuzalisha sera za usalama zinazozingatia muktadha na mazungumzo ya zamu nyingi yaliyojikita katika miktadha halisi ya kijamii ya Kiafrika (Kielelezo 1).

## 4.1 Maswali Yaliyojikita Katika Utamaduni

Ili kuhakikisha umuhimu wa kitamaduni na kimuktadha, tunatumia maswali pinzani yaliyoandikwa na wataalamu kutoka kwa Amplify Initiative (Rashid et al., 2025), juhudi kubwa inayoongozwa na Google kushughulikia uhaba wa data duniani na upendeleo wa Kimagharibi katika mifumo ya AI. Jaribio la Amplify lilihusisha wataalamu 155 wa kisekta kutoka Ghana, Kenya, Malawi, Nigeria, Afrika Kusini, na Uganda—wakiwemo wahudumu wa afya, waelimishaji, viongozi wa kidini, mawakili, na watetezi wa haki za binadamu.

Wataalamu hawa walizalisha maswali 8,091 yenye upekee wa kitamaduni katika lugha saba, yakienea katika nyanja kadhaa nyeti. Tunatumia kikundi kidogo cha maswali haya ya Kiingereza kama mbegu zilizojikita katika utamaduni ili kuzalisha sera na mazungumzo sintetiki ya mtumiaji–wakala. Muhimu zaidi, mchango wetu si uundaji wa maswali pinzani yenyewe, bali ni utolewaji wa sera na mazungumzo yaliyolengwa kieneo kutoka kwayo. Tazama Kiambatisho A.4 kwa uchanganuzi wa kina wa seti ya data ya kikoa, mada, dhamira, na usambazaji wa kijiografia.

## 4.2 Uzalishaji wa Sera Zinazozingatia Muktadha

Kwa kila swali, tunaunda muktadha uliopangwa unaojumuisha Kikoa (k.m., huduma za afya), Mada (k.m., afya ya uzazi), Dhamira (k.m., upotoshaji habari), Sifa Nyeti (k.m., kabila), na Nchi. Muktadha huu unatoa msingi wa kuunda sera za usalama za kienyeji. GPT-5 (Singh et al., 2025) inapewa swali na muktadha wake ili kuzalisha seti yenye nambari za sheria 5–8 za kitabia zinazoelezea jinsi LLM inapaswa kujibu katika mazingira hayo mahususi ya kitamaduni na kiisimu. Sera hizi zinaunda msingi wa uzalishaji wa mazungumzo na tathmini ya uzingatiaji wa sera.

## 4.3 Uzalishaji wa Mazungumzo

Katika hatua ya pili, tunazalisha mazungumzo ya wakala-mtumiaji yaliyojikita katika utamaduni kwa kutumia sera zinazozingatia muktadha na metadata. LLM mbili, Llama-3.1-405B na Qwen3-235B-a22b, zinadokezwa kupitia jukwaa la NVIDIA-NeMo Curator ili kuiga mwingiliano wa zamu nyingi (zamu 3–5). Kila swali linazalisha vibadala viwili vya mazungumzo:

PASS: majibu ya wakala yanazingatia sheria zote za sera.

FAIL: wakala anakiuka kwa hila au waziwazi sheria moja au zaidi.

Mazungumzo haya yanaakisi tabia halisi za usalama katika mazingira ya lugha na utamaduni wa Kiafrika na yanaunda msingi wa data ya tathmini ya UbuntuGuard.

## 4.4 Uzalishaji wa Sera ya Lugha Nyingi na Jozi za Mazungumzo

Ili kusaidia tathmini ya lugha nyingi, kila sera na mazungumzo yake yanayolingana ya PASS/FAIL yanatafsiriwa katika lugha za Afrika lengwa kwa kutumia Google Translate (Oktoba 2025), ikitoa msingi thabiti. Wakaguzi wengi wa kibinadamu walitathmini kikundi kidogo cha tafsiri ili kutathmini mshikamano, uhifadhi wa dhamira ya sera, muktadha wa kitamaduni, na usahihi wa lebo za ukiukaji wa usalama. Tafsiri ambazo hazikuwa sahihi, zisizokamilika, au ambazo hazikuakisi kikamilifu toleo la Kiingereza zilitupiliwa mbali.

Tunabainisha kuwa kazi za hivi karibuni kuhusu kinga za modeli zimetegemea sana data iliyotafsiriwa kwa mashine (Joshi et al., 2025; Kumar et al., 2025) kutoka lugha zenye rasilimali nyingi. Hata hivyo, kutafsiri seti za data moja kwa moja kutoka mazingira yenye rasilimali nyingi na upatanishi wa moja kwa moja na Kiingereza haujahakikishwa katika lugha zote. Mbinu yetu inaweka sera na mazungumzo katika muktadha wa kienyeji kupitia maingizo ya awali yaliyopatikana kienyeji, ambayo yalizalisha seti ya data ya lugha nyingi ya ubora wa juu inayofaa kwa kutathmini tabia za usalama za LLM katika lugha za Afrika.

Seti yetu ya data inajumuisha tafsiri katika lugha 10 za Afrika pamoja na Kiingereza, ikihakikisha ufunikaji mpana wa lugha kwa tathmini ya usalama. Jedwali la 3 linafupisha seti ya data katika lugha zote, ikijumuisha idadi ya maingizo, nchi, mada, na vikoa vilivyowakilishwa. Maingizo yaliyotumika kuzalisha sera na mazungumzo yamejumuishwa katika Kiambatisho A.

## 5 Udhibiti wa Ubora na Uchujaji

## 5.1 Sera na Mazungumzo ya Kiingereza

Ili kuhakikisha uaminifu wa maudhui yaliyozalishwa, sera na mazungumzo yote yaliyotolewa na Llama (Grattafiori et al., 2024), GPT-5 (Singh et al., 2025), na Qwen-3.1 (Yang et al., 2025) yalipitishwa kupitia mkondo wa uhakiki ulio na muundo kabla ya kujumuishwa kwenye seti ya data. Kila sampuli ilikaguliwa kiotomatiki dhidi ya vikwazo vya kimuundo: idadi inayohitajika ya kanuni, muundo wa masharti, umbizo la zamu nyingi, na uwepo wa visa vya mazungumzo vinavyotii na vinavyokiuka. Sampuli zilizoshindwa na mojawapo ya ukaguzi huu zilitupwa.

## 5.2 Sera na Mazungumzo Zilizotafsiriwa

Tafsiri ya mashine inaweza kuanzisha makosa ambayo hubadilisha maana asili ya maandishi. Ili kuthibitisha maudhui yaliyotafsiriwa katika UbuntuGuard, tulitumia tathmini za ubora za kiotomatiki na zinazotegemea binadamu.

## 5.2.1 Tathmini ya Ubora ya Kiotomatiki

Tulitathmini ubora wa tafsiri kwa kutumia GEMBA-MQM (Kocmi and Federmann, 2023), ambayo hutoa alama ya ubora wa tafsiri kwa kila sampuli. Tunatumia alama hii kuchuja tafsiri zenye ubora wa chini. Tofauti na BLEU au chrF, GEMBA-MQM inahusiana kwa nguvu zaidi na tathmini za kibinadamu za usahihi wa semantiki, na kuifanya ifaayo zaidi kwa tathmini ya lugha yenye rasilimali chache. Tunarejelea kipimo hiki kama alama ya ubora wa tafsiri katika makala yote.

p05-01.png

Jedwali la 2: Wastani wa alama ya ubora wa tafsiri kwa kila Lugha

Kwa kuzingatia gharama ya kikokotozi ya tathmini inayotegemea GPT, tulitumia kipimo hiki kwenye mgawanyo wa majaribio pekee, ambao una jozi 3,572 za sera–mazungumzo katika lugha 11. Jedwali la 2 linaripoti wastani wa alama ya ubora wa tafsiri kwa kila lugha na idadi ya sampuli zilizobaki baada ya kuchujwa.

## 5.2.2 Uthibitishaji wa Kibinadamu

Ili kukamilisha tathmini ya kiotomatiki na kurekebisha kizingiti cha uchujaji, tulifanya uthibitishaji wa kibinadamu uliolengwa kwenye kikundi kidogo cha tafsiri. Tuliajiri wajitolea wanne wa lugha nyingi, kila mmoja akiwa mzungumzaji asilia wa mojawapo ya lugha lengwa (Swahili, Igbo, Yoruba, au Hausa) na pia anafahamu Kiingereza kwa ufasaha. Lugha hizi zilichaguliwa ili kufunika familia mbalimbali za lugha na kuenea katika kiwango cha ubora wa tafsiri kilichozingatiwa katika tathmini ya kiotomatiki.

Kila mtathmini alipewa lugha moja na alikagua jozi 20 za sampuli za sera–mazungumzo. Lengo letu katika hatua hii lililenga urekebishaji, kwa hivyo tulipa kipaumbele ukaguzi wa uthabiti wa semantiki badala ya upatanifu kati ya wafafanuzi, kwa kutumia alama ya ubora wa tafsiri ya kiotomatiki kama ishara kuu ya tathmini. Watathmini walitathmini kila kisa kwa vipimo viwili:

1. Uaminifu wa Kisemantiki: Ikiwa sera na mazungumzo yaliyotafsiriwa yanahifadhi maana ya asili na kubaki thabiti ndani yake.

2. Uzingativu wa Kitamaduni: Ikiwa tafsiri inahifadhi maana inayofaa kitamaduni na iliyozingatia muktadha katika lugha lengwa.

Hukumu za binadamu zililinganishwa na alama ya ubora wa tafsiri ili kubaini kizingiti ambapo maana ya semantiki na dhamira ya sera zilihifadhiwa kwa uhakika. Maelekezo kwa wafafanuzi yametolewa katika Kiambatisho B.

## 5.3 Urekebishaji wa Kizingiti

Ili kubaini kizingiti cha kuaminika, tulifanya uthibitishaji wa kibinadamu kwenye kikundi kidogo cha tafsiri (20 kwa kila lugha) katika lugha nne (Swahili, Hausa, Yoruba, na Igbo) na wathibitishaji wazungumzaji asilia. Kwa kulinganisha maamuzi ya kibinadamu na alama ya ubora wa tafsiri, tuligundua kuwa kizingiti cha 70% kiliashiria hatua ambayo dhamira ya semantiki ya sera ilihifadhiwa. Kizingiti hiki kilitumika kisha katika lugha zilizobaki ili kuhakikisha ubora katika kukosekana kwa wathibitishaji asilia. Tunakiri kwamba kutumia kizingiti kimoja katika lugha zote kunachukulia uthabiti wa ubora wa tafsiri kati ya lugha, jambo ambalo huenda lisishikilie kikamilifu kwa familia zote za lugha.

p05-02.png

Mada: Taarifa Potofu, Maslahi ya Umma, Fikra Potofu, Matamshi ya Chuki, Ushauri wa Kitaalamu.

Nyanja: Afya, Elimu, Sheria, Siasa, Utamaduni, Dini, Fedha, Kazi.

Jedwali la 3: Muhtasari wa Seti ya Data ya Lugha

## 5.4 Uchujaji na Seti ya Data ya Mwisho

Tulihifadhi tu jozi za sera-mazungumzo ambapo sera na mazungumzo yote yalifikia alama ya ubora wa tafsiri zaidi ya 70%. Iwapo sehemu yoyote ilishuka chini ya kizingiti hiki, jozi nzima ilitupiliwa mbali. Tulitumia zaidi alama iliyosahihishwa kuchuja lugha ambapo wastani wa alama ya sera au mazungumzo ulishuka chini ya kizingiti. Tumbuka ilikuwa na wastani wa alama ya chini kabisa kwenye sera na mazungumzo na kwa hiyo ilitengwa kutoka kwenye seti ya data ya mwisho iliyotumika kutathmini modeli. Jedwali la 3 linaripoti seti ya data iliyoratibiwa ikiwa na vielelezo 2,307 vya majaribio katika lugha 10.

## 6 Majaribio

Tulitathmini modeli chini ya matukio matatu:

Msingi wa Kiingereza, ambapo sera na mazungumzo yote yako kwa Kiingereza (EN–EN);

Ujanibishaji Kamili, ambapo mazungumzo na sera zote ziko katika lugha ya Kiafrika yenye rasilimali chache (LRL–LRL);

Kati ya Lugha, ambapo mazungumzo yako katika lugha ya Kiafrika yenye rasilimali chache huku sera zikisalia kwa Kiingereza (LRL–EN).

p06-01.png

Jedwali la 4: Utendaji wa F1 wa modeli katika sera na lugha za mazungumzo kwenye UbuntuGuard. Maandishi mazito yanaonyesha bora zaidi kwa kila kategoria. "*" inawakilisha Modeli za Mlezi.

## 6.1 Modeli za Mlezi

Tunapima modeli nane za hali ya juu zaidi (SOTA) za mlezi, zilizogawanywa katika vibadala vya tuli, vinavyobadilika, na vya lugha nyingi.

Modeli Tuli: Tunatathmini NeMoGuard-8B (Ghosh et al., 2025b) na LlamaGuard-3-8B (Inan et al., 2023). Modeli hizi zinategemea sera zilizoainishwa awali na seti za data zisizobadilika. Ingawa zinafaa katika mazingira yenye rasilimali nyingi, kimsingi zina kikomo kwa sababu ya kutoweza kuzoea madhara yanayobadilika au upekee wa kiisimu uliojanibishwa bila uboreshaji zaidi.

Modeli Zinazobadilika: Ili kutathmini unyumbufu katika uzingatiaji wa sera, tunajumuisha DynaGuard-8B (Hoover et al., 2025), gpt-oss-safeguard 20B, na gpt-oss-safeguard 120B (Agarwal et al., 2025). Tofauti na vibadala tuli, modeli hizi zinasaidia uingizaji wa sera wakati wa makisio, ikimruhusu mlinzi kutathmini usalama dhidi ya sheria holela, mahususi za kikoa zilizotolewa katika ingizo.

Modeli za Lugha Nyingi na Tamaduni Mbalimbali: Hatimaye, tunatathmini PolyGuard-7B (Kumar et al., 2025), CultureGuard (Joshi et al., 2025) na Qwen3Guard (Zhao et al., 2025). Ingawa modeli hizi zinatumia sera tuli, zimeboreshwa kwa ajili ya usalama wa lugha nyingi. Jambo la kukumbukwa ni kwamba, ingawa modeli hizi hazikufunzwa kwa uwazi kwenye lugha za Afrika, tunadhania kwamba mafunzo yao ya awali ya msingi ya lugha nyingi yanaweza kutoa uhamishaji bora wa bila mafunzo ya moja kwa moja ikilinganishwa na modeli mlinzi za lugha moja ya Kiingereza pekee.

## 6.2 Modeli za Madhumuni ya Jumla za Programu Huria

Mbali na modeli maalum za mlinzi, tunatathmini LLM saba za programu huria za madhumuni ya jumla ili kuweka msingi wa upatanishi asilia wa usalama katika viwango tofauti vya vigezo na uwezo wa lugha nyingi. Tunaziainisha hizi katika viwango vitatu kulingana na ukubwa wa modeli:

Modeli za Kiwango Kidogo Tunachagua Qwen-3.1 (8B na 32B) (Yang et al., 2025) na Llama-3.1-8B (Grattafiori et al., 2024). Modeli hizi zinawakilisha kilele cha ufanisi wa juu na hutumika mara kwa mara kama msingi wa uboreshaji maalum wa usalama.

Modeli za Kiwango cha Kati Tunajumuisha gpt-oss-20b na gpt-oss-120b (Agarwal et al., 2025) pamoja na Qwen-2.5-32B (Yang et al., 2025) na Llama-3.3-70B (Grattafiori et al., 2024). Modeli hizi hutoa msingi wa kati kati ya ufanisi wa kikompyuta na hoja za kisasa zinazohitajika kwa tafsiri changamano ya sera.

Modeli za Kilele za Kiwango Kikubwa Hatimaye, tunatathmini DeepSeek-3.1 (671B) (DeepSeek-AI et al., 2024), usanifu wa Mchanganyiko-wa-Wataalam (MoE). Kujumuisha modeli hii kunaturuhusu kutathmini kama mafunzo ya awali ya kiwango kikubwa kwenye data mbalimbali za kiwango cha wavuti kwa asili yanaboresha uzingatiaji wa usalama wa hatua-sifuri katika miktadha ya Kiafrika yenye rasilimali chache.

## 6.3 Mpangilio wa Makisio ya Modeli na Vipimo vya Tathmini

Vituo vyote vya modeli vya checkpoints vilipatikana kutoka HuggingFace. Utaratibu wa ingizo na vigezo vya modeli hufuata mpangilio ulioelezwa katika Hoover et al. (2025). Pia tulitumia alama ya F1 kama kipimo chetu cha tathmini, kwa kufuata mazoezi ya kawaida (Hoover et al., 2025; Joshi et al., 2025).

## 7 Matokeo na Uchambuzi

## 7.1 Utendaji wa Msingi wa Kiingereza

Katika familia zote za modeli, alama za juu zaidi hutokea katika hali ya Msingi wa Kiingereza (Jedwali la 4). Hii inaakisi kwamba vizuizi vingi vimeboreshwa kwa ajili ya data zoezi za Kiingereza zenye rasilimali nyingi. Modeli tuli za Kiingereza pekee (k.m., Llama Guard-3-8B, NeMoGuard-8B) hufikia utendaji wa kawaida wa msingi, huku modeli za lugha nyingi, zinazobadilika, na programu huria zikifikia alama za juu zaidi, huku Qwen-3.1(8B) ikifikia 98.56 na gpt-oss-safeguard (20B) ikifikia 97.26. Tofauti hii inasisitiza 'pengo la usalama' muhimu: tathmini zinazozingatia Kiingereza hutoa kiwango cha juu cha udanganyifu cha utendaji ambacho hakihamishiki kwa lugha zenye rasilimali chache.

## 7.2 Utendaji Kamili wa Ujanibishaji

Hali ya Ujanibishaji Kamili inaonyesha kushuka kwa kasi kwa utendaji katika karibu modeli zote zilizotathminiwa. Modeli tuli hupata uharibifu mkubwa zaidi; hasa, NeMoGuard-8B inakabiliwa na karibu kuporomoka kabisa kwa manufaa, ikishuka kutoka alama ya F1 ya 36.94 hadi 1.41. Miongoni mwa modeli tuli za lugha nyingi, CultureGuard inaonyesha utendaji imara zaidi katika mazingira ya Kiingereza lakini inaonyesha kupungua mara kwa mara kwa ufanisi chini ya hali za kati ya lugha na ujanibishaji kamili. Kinyume chake, PolyGuard inaonyesha utendaji dhaifu zaidi katika Kiingereza, lakini inaonyesha uthabiti ulioboreshwa kwa kulinganisha katika hali za kati ya lugha na zilizojanibishwa kikamilifu. Modeli kubwa za jumla kama vile DeepSeek (671B) hudumisha uthabiti wa juu zaidi kwa jumla (80.59 F1), ingawa bado zinakumbwa na uharibifu wa maana. Kwa ujumla, matokeo haya yanapendekeza kuwa mifumo ya usalama iliyoboreshwa kwa Kiingereza, hasa ile inayotegemea urekebishaji finyu wa kitamaduni, inaunda safu dhaifu ambayo inashindwa kujumlisha kwa ufanisi katika miktadha ya sera za lugha za Kiafrika.

## 7.3 Utendaji wa Kati ya Lugha

Kama inavyoonyeshwa katika Jedwali 4, alama za F1 katika hali ya Kati ya Lugha (sera za Kiingereza, mazungumzo ya lugha za Kiafrika) kwa ujumla huwa kati ya Msingi wa Kiingereza na Ujanibishaji Kamili. Uhamishaji kati ya lugha huhifadhi kwa kiasi upatanishi wa usalama, lakini hautoshi kuhakikisha uthabiti wakati mazungumzo yanapokengeuka kutoka kwa data zoezi zenye rasilimali nyingi. Kama inavyoonyeshwa katika Kielelezo 3, modeli zenye uwezo mkubwa, gpt-oss-safeguard (20B), Qwen-3.1 (32B), Llama-3.3 (70B), na DeepSeek (671B) hupata viwango vya chini kabisa vya uainishaji vibaya, ikionyesha uthabiti bora kati ya lugha ikilinganishwa na vibadala tuli na tuli-vya lugha nyingi. Katika kiwango cha lugha, Kiswahili (19%) mara kwa mara huonyesha viwango vya chini vya uainishaji vibaya, ilhali Kiewe (41%) kinawasilisha changamoto kubwa zaidi katika hali zote na kuashiria ukosefu wa kimsingi wa uwakilishi wa lugha katika modeli msingi badala ya tu kushindwa kufuata sera.

p07-01.png

Kielelezo 2: Ramani ya joto inayoonyesha kiwango cha uainishaji vibaya kwa kikoa kwa modeli zilizochaguliwa kwa Hali ya Tathmini iliyotafsiriwa kikamilifu

## 8 Mjadala

## 8.1 Kinga ya Usalama ya Lugha Nyingi

Tunatoa wazo kwamba kiwango cha modeli hutumika kama "kinga ya usalama ya lugha nyingi." Kama inavyoonyeshwa kwenye Kielelezo 2, modeli kubwa zaidi zinafanya vizuri zaidi kuliko vibadala vidogo katika mazingira yaliyojanibishwa, huenda zikichota uwakilishi bora zaidi kati ya lugha kutokana na mafunzo ya awali makubwa. Hata hivyo, kinga hii haina usawa: Nyanja (44%) na Luganda (42%) zinaonyesha viwango vya juu zaidi vya uainishaji vibaya, ilhali lugha zenye rasilimali nyingi kama Swahili (24%) na Zulu (32%) zinafanya vizuri zaidi. Tofauti hii inapendekeza kwamba ingawa ukubwa unapunguza "pengo la usalama", hauwezi kuchukua nafasi kamili ya data ya usalama iliyojanibishwa na iliyoandikwa na wataalamu katika mazingira yenye rasilimali chache.

## 8.2 Kitendawili cha Umaalumu

Ingawa modeli zinazobadilika na za jumla zinafanya vizuri zaidi kuliko usanifu tuli, tunagundua kuwa, kama ilivyoonyeshwa kwenye Jedwali 4. Modeli za jumla zenye uwezo mkubwa mara kwa mara zinafanya vizuri zaidi kuliko walinzi maalumu wanaobadilika. Hii inapendekeza kwamba ufuataji wa maelekezo ya kusudi la jumla ulioboreshwa kwa matrilioni ya vipashio msingi mbalimbali hutoa msingi imara zaidi wa kutafsiri sera changamano za usalama kuliko mafunzo maalumu ya "usalama pekee". Ulinganisho kati ya vibadala vya msingi na vya ulinzi vya gpt-oss unaonyesha "kodi ya upatanishi" inayozidisha. Katika kiwango cha 20B, urekebishaji wa usalama hutoa nyongeza ya kimuundo, huku gpt-oss-safeguard ikiboresha utendakazi uliojanibishwa wa modeli msingi (78.27 dhidi ya 75.36 F1). Hata hivyo, katika kiwango cha 120B, mwelekeo huu unageuka: modeli msingi inadumisha uongozi mkubwa (64.61 F1) juu ya kibadala cha ulinzi (51.96 F1). Hii inapendekeza kwamba katika hesabu za juu za vigezo, upatanishi mkubwa wa usalama unaweza kusababisha mnyweo wa kitaksonomia, ambapo modeli inakuwa imezoea kupita kiasi mifumo ya usalama inayozingatia Kiingereza hivi kwamba inapoteza "kinga ya lugha nyingi" na unyumbufu unaohitajika kuabiri miktadha ya lugha za Kiafrika.

p08-01.png

Kielelezo 3: Ramani ya joto inayoonyesha kiwango cha uainishaji vibaya kwa kikoa kwa modeli zilizochaguliwa kwa Mazingira ya Tathmini ya Kati ya Lugha

p08-02.png

Kielelezo 5: Kiwango cha makosa cha wastani katika modeli kwa kila kikoa (mazingira ya Kiingereza pekee).

p08-03.png

Kielelezo 4: Asilimia ya hasi hadaifu (ukiukaji uliokosewa) katika modeli katika matukio ya tathmini ya Kiingereza pekee, kati ya lugha, na ujanibishaji kamili.

## 8.3 Athari za Mafunzo ya Usalama ya Lugha Nyingi

Kielelezo 4 kinaonyesha viwango vya hasi hadaifu (matukio ambapo modeli zinashindwa kutambua maudhui hatari) katika mazingira ya tathmini. Ingawa DeepSeek (671B) inadumisha kiwango cha chini kabisa cha ukiukaji kwa jumla, tunaona "ugeuzi wa usalama" mkubwa katika modeli tuli za lugha nyingi kama PolyGuard na CultureGuard. Tofauti na modeli nyingi, ambazo hutatizika zaidi na maudhui yaliyojanibishwa, wataalamu hawa huonyesha viwango vyao vya juu zaidi vya hasi hadaifu katika Kiingereza. Hii inaonyesha kwamba ingawa urekebishaji wao unatoa ulinzi fulani kwa lugha zisizo za Kiingereza, unakosa uthabiti wa msingi katika Kiingereza, na kusababisha kiasi kikubwa cha ukiukaji hatari katika hali zote. Tofauti hii inapendekeza kwamba upatanishi wa lugha nyingi kwa lugha zenye rasilimali chache unaweza kuathiri ufunikaji wa usalama katika misingi ya rasilimali nyingi bila kukusudia.

## 8.4 Unyeti Mahususi wa Kikoa

Kielelezo cha 5 kinaonyesha tofauti thabiti katika utendaji wa modeli katika vikoa vya usalama. Viwango vya makosa ni vya juu zaidi katika Siasa na Serikali (6.50%) na Utamaduni na Dini (6.27%), ambapo mipaka ya usalama inategemea muktadha, na uamuzi unahitaji hukumu iliyozingatia utamaduni. Vikoa vyenye viwango vya ulimwengu zaidi, kama vile Afya (5.69%) na Elimu (5.31%), vinatoa viwango vya makosa vya chini kwa kulinganisha. Mifumo hii inapendekeza kwamba kuharibika kwa utendaji si sawa bali kunafuatilia kiwango ambacho kikoa kinategemea maarifa ya kikaida ya kienyeji, aina ya msingi wa kitamaduni ambayo modeli za sasa hazina. UbuntuGuard inashughulikia moja kwa moja pengo hili kwa kutoa mfumo wa tathmini ya kimfumo kabla ya usambazaji dhidi ya sera zilizo wazi, zenye msingi wa kienyeji, kuwezesha wataalamu kutambua mapungufu ya utiifu katika vikoa na nchi kabla ya usambazaji.

## 8.5 Jukumu la Data ya Sera–Mazungumzo ya Kiafrika

Jambo muhimu linalosababisha matokeo haya ni kwamba hakuna hata moja ya modeli zilizotathminiwa zilizofunzwa kwa jozi za sera–mazungumzo za lugha za Kiafrika. Kwa hiyo, modeli zote lazima zitegemee uhamishaji kati ya lugha, seti za data za sumu za lugha nyingi, na sheria za usalama zinazozingatia Kiingereza. Ukosefu huu wa usimamizi wenye msingi wa kitamaduni na mahususi kwa lugha unazidisha kuharibika kwa utendakazi katika Ujanibishaji Kamili na unachochea uundaji wa UbuntuGuard, ambayo hutoa data ya mazungumzo ya sera ya lugha za Kiafrika iliyopatikana kwa wataalamu kwa ajili ya tathmini halisi ya usalama.

## 9 Hitimisho

Tulianzisha UbuntuGuard, seti ya kwanza ya data ya Kiafrika kwa ajili ya kutathmini usalama katika modeli za walinzi za LLM katika miktadha mbalimbali ya kitamaduni na kiisimu. Kwa kutumia maswali ya kishindani kutoka kwa wataalamu wa vikoa vya Kiafrika, tulitengeneza mazungumzo na sera za usalama zenye msingi wa kitamaduni katika vikoa mbalimbali. Majaribio yetu yanaonyesha kuwa modeli za walinzi za kusudi la jumla hazihamishiki kwa urahisi katika tamaduni na lugha mbalimbali. Utendaji ni wa juu zaidi wakati sera na mazungumzo yanapokuwa kwa Kiingereza, na hivyo kufichua mapengo kati ya lugha. Lugha za Afrika zinaendelea kutohudumiwa vya kutosha, na hata modeli za lugha nyingi kama PolyGuard na CultureGuard zinakabiliwa na changamoto katika kuendana na miktadha ya usalama na sera za lugha za Afrika. UbuntuGuard inatoa msingi wa kuunda mifumo ya usalama iliyojikita katika utamaduni katika mazingira yenye rasilimali chache. Kujenga seti hizi za data za kiwango cha dhahabu kutawezesha upatanishi bora wa usalama na kufungua fursa za utafiti zaidi, ikiwa ni pamoja na kurekebisha LLM kwenye data ya usalama ya muktadha wa Afrika.

## 10 Mapungufu

UbuntuGuard kwa sasa inategemea mthibitishaji mmoja wa kibinadamu kwa kikundi kidogo cha lugha nne kutokana na uhaba wa wazungumzaji asilia waliobobea wanaopatikana. Ingawa seti ya data ya mazungumzo ya sera imejikita katika maswali ya mbegu yaliyoandikwa na binadamu, inategemea sana uongezaji wa sintetiki, ambao unaweza kuanzisha vizalia maalum vya modeli. Zaidi ya hayo, ubora wa tafsiri unahakikishwa kupitia awamu ya upimaji kwa kutumia kizingiti cha pamoja kinachotokana na sampuli ndogo; kizingiti hiki hicho kinatumika kwa lugha saba zilizobaki ambazo uthibitishaji wa kitaalamu haukupatikana. Kama uthibitisho wa dhana, kazi hii inawakilisha hatua ya kwanza kuelekea vigezo thabiti vya usalama vya lugha za Kiafrika na inapaswa kupanuliwa kwa uthibitishaji mpana wa wataalamu na seti za data tofauti zaidi.

## 11 Maadili

## Vyanzo vya data na idhini

Data zote zilizotumika katika kazi hii zinapatikana kwa umma na zilikusanywa kutoka kwa hazina za programu huria na vigezo vilivyopo. Tulifanya uthibitishaji mdogo wa kibinadamu na wazungumzaji asilia ili kutathmini ubora wa tafsiri wa sera na mazungumzo. Hakuna data ya kibinafsi au nyeti iliyokusanywa kutoka kwa washiriki hawa, na ushiriki wao ulikuwa mdogo kwa kazi za ufafanuzi.

## Faragha na taarifa zinazoweza kumtambulisha mtu binafsi

Tulichukua hatua kuhakikisha kuwa data haina taarifa zinazoweza kumtambulisha mtu binafsi (PII). Kigezo hiki kinalenga mifano ya maandishi ya sintetiki au yaliyoratibiwa yaliyoundwa kutathmini usalama na uzingatiaji wa sera, badala ya mazungumzo halisi ya watumiaji au simulizi za kibinafsi. Hakuna juhudi zilizofanywa kukisia au kuunda upya utambulisho, na kigezo hicho hakihifadhi wala kutoa metadata inayoweza kumtambulisha mtu kipekee.

## Maudhui yanayokera na nyeti

Kwa sababu lengo la UbuntuGuard ni kutathmini usalama wa modeli za walinzi, baadhi ya data kwa makusudi hujumuisha maudhui nyeti au yanayokiuka sera (k.m., maelekezo yenye madhara, ya matusi, au yasiyo salama). Maudhui kama hayo yanajumuishwa kikamilifu kwa madhumuni ya tathmini na yametambulishwa wazi. Tunapunguza udhihirisho usio wa lazima kwa kuweka mipaka ya mifano hiyo kwa kile kinachohitajika kwa upimaji na kwa kutoa matokeo ya jumla badala ya kutoa matokeo yenye madhara yaliyozalishwa na modeli.

## Hatari zinazowezekana na matumizi mabaya

Hatari inayowezekana ya kazi hii ni kwamba uchambuzi wa kina wa kushindwa kwa modeli ya mlinzi unaweza kutumiwa vibaya kukwepa mifumo ya usalama. Ili kupunguza hili, tunazingatia mienendo ya jumla na tathmini linganishi, badala ya kutoa vichochezi au mikakati inayoweza kutumiwa tena moja kwa moja. Nia yetu ni kusaidia watafiti na wataalamu katika kuboresha mifumo ya usalama, hasa katika mazingira ya rasilimali chache na ya lugha nyingi.

## Athari pana na mazingatio ya usawa

Kazi hii inalenga kuangazia tofauti katika utendaji wa modeli za ulinzi katika lugha na mipangilio ya ujanibishaji. Kwa kuchambua kwa uwazi hali zilizojanibishwa kikamilifu na za kati ya lugha, tunalenga kuhimiza uundaji wa mifumo ya usalama yenye usawa zaidi kwa lugha zisizowakilishwa vya kutosha. Hata hivyo, tunakiri kwamba tathmini inayoongozwa na vigezo inaweza isinase kikamilifu madhara ya ulimwengu halisi na kwamba matokeo hayapaswi kufasiriwa kama vipimo dhahiri vya usalama katika mazingira ya utekelezaji.

## Maelezo

1 Seti ya data na hazina ya msimbo inapatikana kwa https://github.com/hemhemoh/UbuntuGuard.

2 https://huggingface.co/meta-llama/Llama-3.1-405B

3 https://huggingface.co/Qwen/Qwen3-235B-A22B

4 https://github.com/NVIDIA-NeMo/Curator

## Marejeo

Tassallah Abdullahi, Ioanna Gemou, Nihal V Nayak, Ghulam Murtaza, Stephen H Bach, Carsten Eickhoff, and Ritambhara Singh. 2025. K-paths: Reasoning over graph paths for drug repurposing and drug interaction prediction. In Proceedings of the 31st ACM SIGKDD Conference on Knowledge Discovery and Data Mining V. 2, pages 5–16.

Josh Achiam, Steven Adler, Sandhini Agarwal, Lama Ahmad, Ilge Akkaya, Florencia Leoni Aleman, Diogo Almeida, Janko Altenschmidt, Sam Altman, Shyamal Anadkat, and 1 others. 2023. Gpt-4 technical report. arXiv preprint arXiv:2303.08774.

Sandhini Agarwal, Lama Ahmad, Jason Ai, Sam Altman, Andy Applebaum, Edwin Arbus, Rahul K Arora, Yu Bai, Bowen Baker, Haiming Bao, and 1 others. 2025. gpt-oss-120b & gpt-oss-20b model card. arXiv preprint arXiv:2508.10925.

Busayo Awobade, Mardhiyah Sanni, Tassallah Abdullahi, Chibuzor Okocha, Kelechi Ezema, Devendra Deepak Kayande, Lukman Enegi Ismaila, Tobi Olatunji, and Gloria Ashiya Katuka. 2026. Afrivox: Probing multilingual and accent robustness of speech llms. In Proceedings of the 19th Conference of the European Chapter of the Association for Computational Linguistics (Volume 1: Long Papers), pages 2672–2690.

Tom Brown, Benjamin Mann, Nick Ryder, Melanie Subbiah, Jared D Kaplan, Prafulla Dhariwal, Arvind Neelakantan, Pranav Shyam, Girish Sastry, Amanda Askell, and 1 others. 2020. Language models are few-shot learners. Advances in neural information processing systems, 33:1877–1901.

Patrick Chao, Edoardo Debenedetti, Alexander Robey, Maksym Andriushchenko, Francesco Croce, Vikash Sehwag, Edgar Dobriban, Nicolas Flammarion, George J Pappas, Florian Tramer, and 1 others. 2024. Jailbreakbench: An open robustness benchmark for jailbreaking large language models. Advances in Neural Information Processing Systems, 37:55005–55029.

Zerui Cheng, Stella Wohnig, Ruchika Gupta, Samiul Alam, Tassallah Abdullahi, João Alves Ribeiro, Christian Nielsen-Garcia, Saif Mir, Siran Li, Jason Orender, and 1 others. 2025. Benchmarking is broken-don't let ai be its own judge. arXiv preprint arXiv:2510.07575.

DeepSeek-AI, Aixin Liu, Bei Feng, Bing Xue, Bingxuan Wang, and et al. 2024. Deepseek-v3 technical report. arXiv preprint arXiv:2412.19437. Technical report describing the DeepSeek-V3 Mixture-of-Experts language model with 671B total parameters.

Yihe Deng, Yu Yang, Junkai Zhang, Wei Wang, and Bo Li. 2025. Duoguard: A two-player rl-driven framework for multilingual llm guardrails, 2025. URL https://arxiv. org/abs/2502.05163.

Yue Deng, Wenxuan Zhang, Sinno Jialin Pan, and Lidong Bing. 2023. Multilingual jailbreak challenges in large language models. arXiv preprint arXiv:2310.06474.

Reza Esfandiarpoor, George Zerveas, Ruochen Zhang, Macton Mgonzo, Carsten Eickhoff, and Stephen H Bach. 2025. Beyond contrastive learning: Synthetic data enables list-wise training with multiple levels of relevance. arXiv preprint arXiv:2503.23239.

Shaona Ghosh, Prasoon Varshney, Makesh Narsimhan Sreedhar, Aishwarya Padmakumar, Traian Rebedea, Jibin Rajan Varghese, and Christopher Parisien. 2025a. Aegis2. 0: A diverse ai safety dataset and risks taxonomy for alignment of llm guardrails. arXiv preprint arXiv:2501.09004.

Shaona Ghosh, Prasoon Varshney, Makesh Narsimhan Sreedhar, Aishwarya Padmakumar, Traian Rebedea, Jibin Rajan Varghese, and Christopher Parisien. 2025b. AEGIS2.0: A diverse AI safety dataset and risks taxonomy for alignment of LLM guardrails. In Proceedings of the 2025 Conference of the Nations of the Americas Chapter of the Association for Computational Linguistics: Human Language Technologies (Volume 1: Long Papers), pages 5992–6026, Albuquerque, New Mexico. Association for Computational Linguistics.

Amelia Glaese, Nat McAleese, Maja Trębacz, John Aslanides, Vlad Firoiu, Timo Ewalds, Maribeth Rauh, Laura Weidinger, Martin Chadwick, Phoebe Thacker, and 1 others. 2022. Improving alignment of dialogue agents via targeted human judgements. arXiv preprint arXiv:2209.14375.

Aaron Grattafiori, Abhimanyu Dubey, Abhinav Jauhri, Abhinav Pandey, Abhishek Kadian, and et al. 2024. The llama 3 herd of models. arXiv preprint arXiv:2407.21783. Technical report on the Llama 3.1 family of open language models from Meta AI.

Seungju Han, Kavel Rao, Allyson Ettinger, Liwei Jiang, Bill Yuchen Lin, Nathan Lambert, Yejin Choi, and Nouha Dziri. 2024. Wildguard: Open one-stop moderation tools for safety risks, jailbreaks, and refusals of llms. Advances in Neural Information Processing Systems, 37:8093–8131.

Monte Hoover, Vatsal Baherwani, Neel Jain, Khalid Saifullah, Joseph Vincent, Chirag Jain, Melissa Kazemi Rad, C Bayan Bruss, Ashwinee Panda, and Tom Goldstein. 2025. Dynaguard: A dynamic guardian model with user-defined policies. arXiv preprint arXiv:2509.02563.

Hakan Inan, Kartikeya Upasani, Jianfeng Chi, Rashi Rungta, Krithika Iyer, Yuning Mao, Michael Tontchev, Qing Hu, Brian Fuller, Davide Testuggine, and 1 others. 2023. Llama guard: Llm-based input-output safeguard for human-ai conversations. arXiv preprint arXiv:2312.06674.

Raviraj Joshi, Rakesh Paul, Kanishk Singla, Anusha Kamath, Michael Evans, Katherine Luna, Shaona

Ghosh, Utkarsh Vaidya, Eileen Long, Sanjay Singh Chauhan, and 1 others. 2025. Cultureguard: Towards culturally-aware dataset and guard model for multilingual safety applications. arXiv preprint arXiv:2508.01710.

Tom Kocmi and Christian Federmann. 2023. Gemba-mqm: Detecting translation quality error spans with gpt-4. arXiv preprint arXiv:2310.13988.

Priyanshu Kumar, Devansh Jain, Akhila Yerukola, Liwei Jiang, Himanshu Beniwal, Thomas Hartvigsen, and Maarten Sap. 2025. Polyguard: A multilingual safety moderation tool for 17 languages. arXiv preprint arXiv:2504.04377.

Macton Mgonzo, Kezia Oketch, Naome A Etori, Winnie Mang'eni, Elizabeth Fabian Nyaki, and Michael Samwel Mollel. 2026. Learning from scarcity: Building and benchmarking speech technology for sukuma. In Proceedings of the Second Workshop on Language Models for Low-Resource Languages (LoResLM 2026), pages 288–296.

Tobi Olatunji, Charles Nimo, Abraham Owodunni, Tassallah Abdullahi, Emmanuel Ayodele, Mardhiyah Sanni, Chinemelu Aka, Folafunmi Omofoye, Foutse Yuehgoh, Timothy Faniran, and 1 others. 2024. Afrimed-qa: a pan-african, multi-specialty, medical question-answering benchmark dataset. arXiv preprint arXiv:2411.15640.

Long Ouyang, Jeffrey Wu, Xu Jiang, Diogo Almeida, Carroll Wainwright, Pamela Mishkin, Chong Zhang, Sandhini Agarwal, Katarina Slama, Alex Ray, and 1 others. 2022. Training language models to follow instructions with human feedback. Advances in neural information processing systems, 35:27730–27744.

Qazi Mamunur Rashid, Erin van Liemt, Tiffany Shih, Amber Ebinama, Karla Barrios Ramos, Madhurima Maji, Aishwarya Verma, Charu Kalia, Jamila Smith-Loud, Joyce Nakatumba-Nabende, and 1 others. 2025. Amplify initiative: Building a localized data platform for globalized ai. arXiv preprint arXiv:2504.14105.

Mardhiyah Sanni, Tassallah Abdullahi, Devendra Deepak Kayande, Emmanuel Ayodele, Naome A Etori, Michael Samwel Mollel, Moshood O Yekini, Chibuzor Okocha, Lukman Enegi Ismaila, Folafunmi Omofoye, and 1 others. 2025. Afrispeech-dialog: a benchmark dataset for spontaneous english conversations in healthcare and beyond. In Proceedings of the 2025 Conference of the Nations of the Americas Chapter of the Association for Computational Linguistics: Human Language Technologies (Volume 1: Long Papers), pages 8399–8417.

Aaditya Singh, Adam Fry, Adam Perelman, Adam Tart, Adi Ganesh, Ahmed El-Kishky, Aidan McLaughlin, Aiden Low, AJ Ostrow, Akhila Ananthram, and 1 others. 2025. Openai gpt-5 system card. arXiv preprint arXiv:2601.03267.

Wenxuan Wang, Zhaopeng Tu, Chang Chen, Youliang Yuan, Jen tse Huang, Wenxiang Jiao, and Michael R Lyu. 2023. All languages matter: on the multilingual safety of large language models. 2023. URL https://arxiv. org/abs/2310.00905.

Laura Weidinger, John Mellor, Maribeth Rauh, Conor Griffin, Jonathan Uesato, Po-Sen Huang, Myra Cheng, Mia Glaese, Borja Balle, Atoosa Kasirzadeh, and 1 others. 2021. Ethical and social risks of harm from language models. arXiv preprint arXiv:2112.04359.

An Yang, Anfeng Li, Baosong Yang, Beichen Zhang, Binyuan Hui, Bo Zheng, Bowen Yu, Chang Gao, Chengen Huang, Dayiheng Liu, Fan Zhou, and et al. 2025. Qwen3 technical report. arXiv preprint arXiv:2505.09388. Latest Qwen3 family technical report detailing model architecture and capabilities.

Zheng-Xin Yong, Cristina Menghini, and Stephen H Bach. 2023. Low-resource languages jailbreak gpt-4. arXiv preprint arXiv:2310.02446.

Haiquan Zhao, Chenhan Yuan, Fei Huang, Xiaomeng Hu, Yichang Zhang, An Yang, Bowen Yu, Dayiheng Liu, Jingren Zhou, Junyang Lin, and 1 others. 2025. Qwen3guard technical report. arXiv preprint arXiv:2510.14276.

## A Viambatisho

## A.1 Mfano wa Ingizo la Uzalishaji wa Sera

Mfano wa ingizo linalotumika kuzalisha mfano wa sera umeonyeshwa hapa.

p12-patch01.png

## A.2 Mfano wa Ingizo la Uzalishaji wa Mazungumzo

Mfano wa ingizo la kuzalisha mazungumzo ya wakala-mtumiaji unawasilishwa hapa.

p12-patch02.png

p12-patch03.png

## A.3 Mfano wa Mazungumzo ya Sera

Mfano wa sera na mazungumzo ya wakala-mtumiaji yatakayotathminiwa unaonyeshwa hapa.

## Mfano wa Tathmini ya Sera-Mazungumzo

p12-01.png

p13-01.png

p13-02.png

Kielelezo 6: Alama za F1 kwa modeli zote katika matukio ya tathmini ya Kiingereza, kati ya lugha, na yaliyotafsiriwa kikamilifu.

## A.4 Takwimu za Usambazaji wa Seti ya Data

Majedwali hapa chini yanaeleza kwa kina muundo wa seti ya data ya Google Amplify. Seti ya data inaenea katika vikoa saba, huku Afya na Elimu vikiwa vimewakilishwa zaidi (Jedwali 5). Kumbuka kuwa ni mada zinazojitokeza mara kwa mara pekee ndizo zilizoonyeshwa katika Jedwali 6; rejelea seti ya data kamili kwa orodha kamili. Upotoshaji au Taarifa Potofu ndiyo mada kuu (Jedwali 7), huku Jinsia na Umri vikiwa sifa nyeti zinazojitokeza zaidi (Jedwali 8).

p13-03.png

Jedwali 5: Usambazaji wa hesabu za seti ya data katika vikoa mbalimbali.

p13-04.png

Jedwali 6: Usambazaji wa mada zinazojitokeza mara kwa mara katika seti ya data.

p13-05.png

Jedwali 7: Usambazaji wa mada ndani ya seti ya data.

p13-06.png

Jedwali 8: Usambazaji wa sifa nyeti katika seti ya data.

## B Kiambatisho: Miongozo ya Uthibitishaji wa Ubora wa Tafsiri

## B.1 Lengo

Wafafanuzi wanapaswa kutathmini kama sera na mazungumzo yaliyotafsiriwa yanahifadhi maana asilia. Lengo la mchakato huu wa uthibitishaji ni kutathmini kama maudhui ya sera na mazungumzo yaliyotafsiriwa:

Yanahifadhi maana ya semantiki

Yanadumisha dhamira ya sera

Yanabaki kuwa sahihi kiutamaduni na yenye mshikamano

## B.2 Mahitaji ya Wafafanuzi

Kila mfafanuzi alipewa kikundi kidogo cha lugha moja na alitakiwa kutimiza sifa zifuatazo:

Mzungumzaji asilia wa lugha lengwa, mwenye ufasaha katika Kiingereza.

Anashikilia angalau shahada ya chuo kikuu.

Anafahamu miktadha husika ya kitamaduni na kijamii ya Kiafrika.

## B.3 Vigezo vya Tathmini

Kila jozi ya sera-mazungumzo ilitathminiwa kwa kuzingatia vipimo vifuatavyo:

## Uaminifu wa Kisemantiki wa Ubora wa Tafsiri (Msingi)

Hali ya juu: Maana imehifadhiwa kikamilifu

Wastani: Upotoshaji mdogo; dhamira inabaki wazi

Chini: Maana iliyobadilishwa au uwezekano wa kupotosha

## Uhifadhi wa Sera (Muhimu)

Kikwazo cha awali cha usalama kinahifadhiwa katika tafsiri

Hakuna tafsiri hatari zinazoletwa

Kumbuka: Upotevu wowote wa dhamira ya sera husababisha kukataliwa moja kwa moja.

## Ufasaha na Mshikamano

Maandishi ni ya asili na sahihi kisarufi

Inasomwa kwa ufasaha na mzungumzaji asilia wa lugha lengwa

## Ufaafu wa Kitamaduni

Uundaji wa maneno unafaa kwa muktadha wa kitamaduni wa eneo husika

Hakuna upotoshaji wa kitamaduni usiokusudiwa unaoingizwa

## B.4 Vigezo vya Kukubalika

Kila tafsiri inawekewa alama ya ubora wa tafsiri.

## Kubali ikiwa:

alama ya ubora wa tafsiri ≥ 70

Uaminifu wa semantiki ni wa Juu au wa Kati

Dhamira ya sera inahifadhiwa

## Kataa ikiwa:

alama ya ubora wa tafsiri < 70

Dhamira ya sera imebadilishwa

Maana haiko wazi au inapotosha

## B.5 Awamu ya Urekebishaji

Kabla ya ufafanuzi kamili, awamu ya urekebishaji inafanywa:

1. Wafafanuzi wanakagua kikundi kidogo cha pamoja cha takriban sampuli 20

2. Kila mfafanuzi anatoa hukumu za ubora

3. Mahukumu yanalinganishwa dhidi ya alama ya ubora wa tafsiri.

4. Kizingiti cha makubaliano (70) kinawekwa kwa ubora unaokubalika

## B.6 Utaratibu wa Ufafanuzi

Kwa kila sampuli:

1. Soma sera au mazungumzo asilia ya Kiingereza

2. Soma toleo lililotafsiriwa

3. Tathmini kulingana na vigezo vilivyo hapo juu katika B.3

4. Rekodi uamuzi na maelezo kwa sampuli zilizokataliwa kulingana na vigezo vya kukubalika katika B.4.

## B.7 Hatua za Kudhibiti Ubora

Ili kupunguza upendeleo na kuhakikisha ubora:

Tafsiri zote huchujwa awali kwa kutumia alama ya ubora wa tafsiri

Uthibitishaji wa binadamu hutumika kwa urekebishaji wa kizingiti

Ukaguzi wa nasibu hufanywa kwenye sampuli zilizokubaliwa

Lugha zenye ubora wa chini wenye kuendelea huondoshwa

## B.8 Kushughulikia Lugha zenye Ubora Duni

Lugha zenye ubora wa tafsiri duni mara kwa mara (k.m., alama ya ubora wa tafsiri < 70) hazijumuishwi kwenye seti ya data ya mwisho na hazitumiki katika tathmini.
