> Machine translation (sw) of "Reclaiming African Voices: Surveying Indigenous Writing Systems for Inclusive NLP" by Mamady Traore, Ngoc Tan Le, Fatiha Sadat, https://aclanthology.org/2026.rail-1.10/, licensed Creative Commons Attribution-NonCommercial 4.0 International (https://creativecommons.org/licenses/by-nc/4.0/). Translation by Ernst van Gassen (Arktos AI Lab), made with open models (fix-deepseek-v4-pro, glossary, madlad-7b, qwen3.6-27b, rescue-deepseek-v4-pro); checked against the original by automated review, and sentences with errors were replaced by another open-model translation; not reviewed by a human; changes were made.

## Kurejesha Sauti za Kiafrika: Kuchunguza Mifumo ya Uandishi ya Kiasili kwa NLP Jumuishi

Mamady Traore, Ngoc Tan Le, Fatiha Sadat

**Taasisi**  
Mamady Traore, Ngoc Tan Le, Fatiha Sadat  
Université du Québec à Montréal (UQAM)  
Montréal, QC, Canada  
, , 

## Muhtasari

NLP ya lugha nyingi imepanuka kwa kasi kupitia mafunzo ya awali kwa kiwango kikubwa na uhamishaji kati ya lugha, lakini maendeleo haya bado hayajalingana kimuundo katika mifumo ya uandishi. Uchunguzi huu unaweka upya mtazamo wa NLP ya lugha nyingi kwa kuzingatia mifumo ya uandishi badala ya lugha, ukisema kwamba mifumo ya uandishi inaunda mhimili muhimu na usiojadiliwa vya kutosha wa ukosefu wa usawa wa kikompyuta. Tukizingatia mifumo ya uandishi ya Kiafrika—ya Kiasili (Vai, Ge'ez, Tifinagh), ya kisasa (ADLaM, N'Ko), na iliyorekebishwa yenye msingi wa Kiarabu (Ajami)—tunachambua jinsi sifa za mifumo ya uandishi zinavyoingiliana na miundombinu ya kidijitali, utokenishaji, na utendaji wa kazi za hatua zinazofuata. Tunapanga fasihi katika tabaka nne za uchambuzi: kimuundombinu (Unicode na mifumo ya kuingiza data), kiwakilishi (ufanisi wa ugawaji na ugawaji wa msamiati), kiutendaji (tofauti za kiwango cha kazi), na kiepistemolojia (upendeleo wa tathmini na uwekaji wa mfumo wa "rasilimali chache"). Kwa kuunganisha ushahidi kutoka kwa tafiti 47, tunaonyesha kwamba mapungufu ya utendaji katika mifumo ya uandishi yanatokana hasa na chaguo za muundo wa uhandisi badala ya uchangamano wa kiasili wa kilugha. Tunahitimisha kwa kuelezea ajenda ya utafiti kwa modeli msingi asilia za mifumo mingi ya uandishi, ikijumuisha sheria za upanuzi zinazozingatia mifumo ya uandishi, vipimo vya usawa wa vitokenishaji, na mageuzi ya tathmini. Tunabisha kuwa usawa wa hati nyingi si suala la pembeni bali ni sharti la kimuundo kwa ujumuishaji halisi wa lugha nyingi.

## Maneno Muhimu

Maandiko ya Kiafrika, Mifumo ya Uandishi, Uondoaji Ukoloni wa NLP, Upendeleo wa Ugawaji wa Tokeni, Uundaji wa Miundo ya Lugha Nyingi

## 1. Utangulizi

Uchakataji wa Lugha Asilia (NLP) umepiga hatua kubwa za lugha nyingi kupitia mafunzo ya awali kwa kiwango kikubwa na uhamishaji kati ya lugha. Lakini mafanikio haya hayalingani katika mifumo ya uandishi. Utendaji wa modeli hutofautiana kwa utaratibu kulingana na uwakilishi wa maandiko, kanuni za uumbizaji, na tabia ya ugawaji wa tokeni, ikionyesha kwamba ufunikaji wa lugha nyingi hautafsiriwi moja kwa moja kuwa usawa katika kiwango cha maandiko (Reddy et al., 2026; Kanjirangat et al., 2025; Asprovska and Hunter, 2024).

Miundombinu ya sasa ya NLP inabaki kuwa yenye mwelekeo wa Kilatini kwa njia isiyo wazi. Kazi za awali zinaweka ukosefu wa usawa huu ndani ya mienendo mipana ya kihistoria na kimuundo. Yan na Xu (2024) wanasema kwamba maendeleo ya NLP ya Kiafrika yanaakisi viwango vya lugha vya enzi ya ukoloni na utegemezi wa kiteknolojia, wakiweka changamoto hiyo kama ya kimuundo badala ya kiufundi pekee. Adebara (2024) anasisitiza zaidi kwamba mifumo mikubwa ya tathmini inazalisha viwango vya Kimagharibi, huku Ògúnrmí et al. (2023) wakisema kwamba lebo ya "rasilimali chache" yenyewe inaakisi kutengwa kwa kimuundo badala ya kikwazo cha kiufundi pekee.

Kazi za kijarabati zinathibitisha kuwa sifa za hati huathiri moja kwa moja tabia ya modeli. Reddy et al. (2026) wanaonyesha kuwa usahihi wa hesabu wa modeli kubwa ya lugha (LLM) hupungua kwa kiasi kikubwa wakati nambari zinapowasilishwa katika hati zisizowakilishwa vya kutosha kama vile ADLaM na N'Ko, ikionyesha unyeti kwa usambazaji wa hati katika mafunzo ya awali. Kwa upana zaidi, Shani et al. (2026) wanahusisha mapengo ya utendaji kati ya lugha na chaguzi za usanifu na muundo wa data (hasa mgawanyiko wa tokeni, ukosefu wa usawa wa usimbaji, na sampuli potofu) badala ya utata wa kiisimu. Kukamilisha hili, Liu et al. (2025) wanaonyesha kuwa kujumuisha kwa uwazi data ya hati wakati wa mafunzo ya awali ya lugha nyingi huboresha utendaji wa kazi zinazofuata, ikithibitisha muundo wa hati kama kigezo cha maana cha uundaji modeli.

Athari za hati pia huonekana katika upatanishi kati ya lugha na uwekaji kidijitali. Mafunzo ya baadae yanayotegemea unukuzi yanaweza kupunguza kwa kiasi tofauti za utendaji kati ya hati (Xhelili et al., 2024), ikionyesha kuwa upatanishi wa nafasi ya uwakilishi ni nyeti kwa hati. Katika kiwango cha miundombinu, usanifishaji mdogo, vikwazo vya usimbaji, na ukosefu wa zana mahususi za hati vinaendelea kuzuia uwezekano wa NLP kwa mila kama vile Wolofal (Le et al., 2025; Zaugg, 2020; Zaugg et al., 2022).

Kwa pamoja, matokeo haya yanaonyesha kuwa suala si uhaba wa kiisimu pekee bali ni ukosefu wa usawa wa kimuundo katika mifumo ya uandishi. Miundo ya lugha nyingi inaweza kujumuisha lugha nyingi lakini ikagawa uwezo wa uwakilishi usio na uwiano kwa maandishi makuu (Liu et al., 2025; Teklehaymanot na Nejdl, 2025), huku baadhi zikihitaji hadi tokeni mara kumi na tatu zaidi kwa maudhui sawa (Petrov et al., 2023; Asprovska na Hunter, 2024).

Uchunguzi huu unatoa michango minne ya msingi: (1) tunatanguliza mfumo wa uchambuzi unaozingatia maandishi kwa NLP ya lugha nyingi, tukiweka mifumo ya uandikaji pamoja na lugha kama kitengo cha msingi cha uchambuzi; (2) tunapendekeza muundo wa tabaka nne ili kutambua kwa utaratibu ukosefu wa usawa unaosababishwa na maandishi; (3) tunasanisi ushahidi wa kimajaribio unaoonyesha kuwa tofauti za utendaji katika maandishi ya Kiafrika hutokana hasa na chaguzi za muundo wa uhandisi, siyo utata wa kiisimu; (4) tunaeleza ajenda ya utafiti kuelekea modeli msingi asilia za maandishi mengi, ikijumuisha uongezaji unaozingatia maandishi, vipimo vya usawa wa vitokenishaji, na mageuzi ya tathmini.

## 2. Mbinu

Uchunguzi huu unachukua mbinu ya kimultidimensheni inayounganisha uchambuzi wa kiufundi na uhakiki wa kijamii na kiufundi. Tulifanya mapitio ya maandiko yaliyopangwa katika majukwaa makuu ya isimu kompyuta katika Mkusanyiko wa ACL, ikijumuisha warsha za ACL, EMNLP, NAACL, na AfricaNLP, pamoja na maandiko ya awali ya hivi karibuni (2024–2026) kwenye arXiv. Vyanzo vya ziada vilitambuliwa kupitia IEEE Access, Maktaba ya Dijitali ya ACM, SpringerLink, Google Scholar, hazina za tasnifu za kitaasisi, na vyanzo maalum kama vile Jarida la Kimataifa la Mifumo ya Uandikaji pia vilishauriwa.

## 2.1. Maneno Muhimu na Vigezo vya Uteuzi

Maneno ya utafutaji yalipangwa katika vikundi vitatu vya Boolean: (1) Hati/Utambulisho: "African scripts," "Indigenous writing systems," "ADLaM," "Tifinagh," "N'Ko," "Ge'ez," "Ajami/Wolofal," "Vai"; (2) Mitambo ya Kikokotozi: "Tokenization bias," "subword segmentation," "BPE fragmentation," "Unicode integration"; (3) Mifumo Dhana Muhimu: "Digital sovereignty," "data colonialism," "epistemic bias," "decolonial NLP."

Utafiti ulijumuishwa ikiwa (a) ulitoa ushahidi wa majaribio wa tofauti za utendaji zinazohusiana na maandishi ya Kiafrika, (b) ulipendekeza hatua za kiufundi kwa ajili ya uwakilishi wa kidijitali wa mifumo ya uandishi ya asili ya Kiafrika, au (c) ulichunguza maendeleo ya kihistoria au miundombinu ya kidijitali inayounga mkono maandishi haya. Mapitio yanatanguliza utafiti wa kisasa (2020–2026), huku yakihifadhi kazi ya msingi juu ya taksonomia ya maandiko na historia ya usimbaji kwa ajili ya msingi wa muktadha. Baada ya kuondoa nakala rudufu na uchunguzi kulingana na vigezo hivi, korasi ya mwisho ya tafiti N = 47 ilichaguliwa kwa uchambuzi wa maandishi kamili.

## 2.2. Matokeo Muhimu na Uainishaji

Kila utafiti uliochaguliwa ulisimbwa kwa utaratibu kwa kutumia matrix ya uchimbaji iliyoundwa inayonasa maswali ya utafiti, maandiko yaliyolengwa, mbinu ya kimbinu, na michango katika uondoaji wa ukoloni wa michakato ya NLP.

Matokeo yalipangwa katika tabaka nne za uchambuzi: (1) Kimiundombinu: ugawaji wa Unicode, mpangilio wa kibodi, upatikanaji wa fonti, na vikwazo vya uonyeshaji; (2) Kiwakilishi: ufanisi wa utokenishaji na usambazaji wa msamiati; (3) Kiutendaji: utendaji wa kazi za mkondo wa chini, ikijumuisha hoja za hesabu, utambuzi wa huluki zenye majina, tafsiri ya mashine, na uchambuzi wa hisia; na (4) Kiepistemiki: uhuru wa data, madaraja ya kikoloni, na usawa katika akili unde wa tathmini.

Kielelezo 1 kinaonyesha usambazaji wa tafiti katika tabaka hizi, na Jedwali 1 linafupisha kazi za uwakilishi, maandiko yaliyochunguzwa, na mwelekeo wa mada ndani ya kila kategoria.

p02-01.png

Kielelezo 1: Usambazaji wa tafiti zilizochunguzwa katika mfumo wa uchanganuzi wa tabaka nne. Tafiti zinaweza kuvuka tabaka nyingi, kwa hivyo hesabu si za kipekee.

p02-02.png

Jedwali 1: Muhtasari wa fasihi iliyochunguzwa kwa tabaka la uchanganuzi, pamoja na tafiti wakilishi na mwelekeo wa kimada

## 2.3. Mapungufu

Idadi ya tafiti zinazojikita kwa uwazi kwenye maandishi ya Kiafrika ya kiasili bado ni ndogo, na katika hali nyingi maandishi yanaonekana tu kama vigezo vya pili, jambo linalozuia ulinganishaji wa moja kwa moja kati ya maandishi. Mapitio pia yanategemea hasa majukwaa ya uchapishaji ya Kiingereza, jambo ambalo linaweza kupuuza usomi husika uliochapishwa katika lugha za kiasili au za kikanda ambao haujaorodheshwa katika hifadhidata kuu.

## 3. Taksonomia ya Mifumo ya Uandishi ya Kiafrika na Uwezekano wa Kikompyuta

Mifumo ya uandishi ya Kiafrika inaenea katika mandhari mbalimbali ya familia za kitipolojia na mielekeo ya kihistoria, ikijumuisha maandishi ya kiasili ya muda mrefu, maandishi ya kisasa yaliyobuniwa kienyeji (ya kimapokeo-mapya), na mila zilizorekebishwa—hasa Kilatini na Kiarabu (Ajami)—zilizounganishwa katika jamii za lugha za Kiafrika kwa karne nyingi (Kelly, 2018; Voogt, 2014). Utofauti huu una athari za moja kwa moja za kikompyuta: tipolojia ya maandishi huathiri uonyeshaji wa fonti, muundo wa kibodi, ujumuishaji wa Unicode, na tabaka za uwakilishi za michakato ya NLP (Asprovska na Hunter, 2024; Kanjirangat et al., 2025; Simpson, 2025).

## 3.1. Uainishaji wa Kitipolojia na Athari za NLP

Tafiti za kihistoria na linganishi zinaweka maandishi ya Kiasili kama Vai na Bamum, na uvumbuzi wa kisasa kama ADLaM, ndani ya muundo wa uvumbuzi endelevu wa maandishi ya Kiafrika (Kelly, 2018; Voogt, 2014; Simpson, 2025). Voogt (2014) anabainisha mabadiliko ya kikronolojia kutoka kwa muundo wa maandishi ya silabi kwenda kwa maandishi ya kialfabeti baada ya miaka ya 1930, yakichochewa na mifumo ya uenezaji wa kikanda na usanifishaji wa kimisionari badala ya ulazima wa kiisimu.

Utafiti wa kitaalamu unaonyesha kwamba maandishi haya hayahifadhi tu taarifa: yanaathiri jinsi mifano inavyofikiri. Kuhama kutoka kwa tarakimu za kawaida za Kihindu-Kiarabu kwenda kwa maandishi yasiyowakilishwa vya kutosha kama Osmanya au N'Ko kunasababisha "kodi ya maandishi" inayopimika, ambapo LLM hupata kushuka kwa kiasi kikubwa katika usahihi wa hesabu na mantiki licha ya semantiki za msingi kuwa sawa (Reddy et al., 2026; Shani et al., 2026). Uharibifu huu unakuzwa na mapungufu ya usawa wa tokeni: ugawaji wa sehemu ndogo za maneno uliofunzwa kwenye korasi zenye utawala wa Kilatini unagawanya maandishi ya Kiafrika kuwa tokeni nyingi zaidi kwa kiasi kisicholingana, na hivyo kuongeza gharama za kikompyuta na kupunguza msongamano wa uwakilishi (Ahia et al., 2024; Teklehaymanot na Nejdl, 2025; Asprovska na Hunter, 2024).

## 3.2. Vikwazo vya Miundombinu na Uhai wa Kidijitali

Maandishi ya Kiasili na ya kimapokeo-mapya yanakabiliwa na kutengwa kwa miundombinu. Uhai wa kidijitali unategemea kuunganishwa katika viwango vya kimataifa vya usimbaji, lakini njia kutoka kwa uvumbuzi wa maandishi hadi kujumuishwa kwa Unicode ni ndefu na inasimamiwa na taasisi (Waddell, 2016; Simpson, 2025). Hata baada ya usimbaji rasmi, ukosefu wa mipangilio sanifu ya kibodi na injini za uonyeshaji fonti mara nyingi hufanya maandiko haya yasionekane kwenye seti kuu za data (Zaugg, 2020; Zaugg et al., 2022).

Kisa cha Wolofal (Wolof Ajami) kinatoa mfano wa changamoto za digrafia, ambapo maandiko mengi yanashindania lugha moja. Ajami ilifanya kazi kama mfumo wa kusoma na kuandika ulioenea sana nchini Senegal muda mrefu kabla ya ukoloni (Sall, 2020), lakini kutokuwepo kwake katika othografia sanifu za kidijitali na ukosefu wa OCR mahususi kwa Ajami inamaanisha kuwa nyaraka nyingi za kihistoria bado haziwezi kufikiwa kikokotozi (Le et al., 2025; Yousuf et al., 2026).

## 3.3. Sifa za Tahajia kama Vizuizi vya Kikokotozi

Sifa za kimuundo za maandiko (muundo wa grafimu, alama za matamshi, na msongamano wa ugawaji) huamua jinsi kigawanyaji kinavyoweza kuchakata maandishi kwa ufanisi (Kasonde, 2025). Uwiano wa juu wa herufi kwa tokeni katika maandiko kama ya Kiethiopia au Tifinagh husababisha kutosawa kwa utokenishaji, ambako hueneza upendeleo katika kazi za mkondo wa chini kama vile tafsiri na muhtasari (Teklehaymanot et al., 2025). Kushughulikia mapengo haya kunahitaji ugawanyaji unaozingatia maandiko uliorekebishwa kulingana na sifa za ugawaji za kila mfumo wa uandishi (Teklehaymanot and Nejdl, 2025; Teklehaymanot et al., 2025).

## 4. Ekolojia ya Data na Asili ya Korasi

Tofauti za utendaji zinazozingatiwa katika mifumo ya uandishi ya Afrika kimsingi zinatokana na ikolojia ya data. Upatikanaji, asili, na ukomavu wa uwekaji dijitali wa korasi huamua ikiwa hati ni ya kati au ya pembeni kwa mifuatano ya uchakataji ya NLP ya kimataifa (Yan na Xu, 2024; Alabi et al., 2025; Hussen et al., 2025).

## 4.1. Misingi ya Kihistoria na Mapengo ya Uwekaji Dijitali

Korasi za kidijitali kwa lugha za Afrika mara nyingi huzuiwa na urithi wa kikoloni. Tamaduni za muda mrefu za kusoma na kuandika za Kiasili kama vile Ajami zimesalia zikiwa na upungufu mkubwa wa uwekaji dijitali kutokana na ukandamizaji wa kihistoria kwa kupendelea mifumo yenye msingi wa Kilatini, na kusababisha mapengo makubwa katika rasilimali za maandishi zilizopo (Sall, 2020). Mapengo haya yanazidishwa na usaidizi mdogo wa Unicode na miundombinu ya uonyeshaji wa fonti, ambayo huzuia mwonekano wa hati katika hazina za mtandaoni (Zaugg, 2020). Ambapo uwekaji dijitali umejaribiwa, mifumo iliyopo ya OCR iliyofunzwa kwa Kiarabu inashindwa kushughulikia kaida za tahajia za Afrika Magharibi, na kusababisha makosa makubwa katika usindikaji wa miswada (Yousuf et al., 2026).

## 4.2. Mkusanyiko wa Eneo na Upendeleo wa Korasi

Seti za data za NLP za Kiafrika zinaonyesha mkusanyiko mkubwa wa kikoa, zikitegemea sana maandiko ya kidini, habari, na tafsiri za kitaasisi (Alabi et al., 2025; Yan and Xu, 2024). Upotoshaji huu unapunguza utofauti wa maneno na kuimarisha tahajia sanifu juu ya aina maalumu za jamii. Ujalizaji data unaotegemea utohozi unazidisha tatizo kwa kupatanisha utofauti wa hati kupitia uwakilishi wa Kilatini, ukipunguza upambanuzi wa kimuundo wa mifumo asilia ya uandishi katika data ya mafunzo (Xhelili et al., 2024).

## 4.3. Ukosefu wa Usawa wa Kiwakilishi

Uwezo wa kiwakilishi katika LLM za lugha nyingi unasambazwa kwa njia isiyo dhahiri kati ya hati kupitia ukubwa wa msamiati, marudio ya tokeni, na uzito wa ugawaji. Hii inaleta ukosefu wa usawa wa kimuundo unaofanana na ugawaji wa kipimo data katika mfumo wa mawasiliano. Hati zisizo za Kilatini zinagawanywa kupita kiasi, zikihitaji hadi mara saba zaidi ya tokeni kwa maudhui sawa ya semantiki (Teklehaymanot and Nejdl, 2025; Kanjirangat et al., 2025; Petrov et al., 2023).

Ukosefu huu wa usawa una athari zinazoweza kupimika. Mfumuko wa tokeni unaharibu utendaji wa hoja na hesabu katika maandiko kama N'Ko na ADLaM (Reddy et al., 2026), na unapunguza madirisha madhubuti ya muktadha kwa maandishi ya Kiafrika (Ahia et al., 2024). Tofauti hizi zinatoka katika ugawaji wa data na muundo wa ugawaji wa sehemu ndogo za maneno badala ya sifa za lugha zenyewe (Shani et al., 2026; Emezue, 2026).

## 4.4. Kukadiria Ukosefu wa Usawa wa Ugawaji

Viashiria kadhaa vya kimajaribio vimependekezwa kukadiria tofauti za utokenishaji katika kiwango cha maandiko, ikiwa ni pamoja na uwiano wa herufi-kwa-tokeni, uwiano wa tokeni-kwa-neno, na viwango vya mgawanyiko katika maandiko mbalimbali (Teklehaymanot na Nejdl, 2025).

Jedwali la 2 linawasilisha mchanganyiko wa utafiti mtambuka wa tofauti za utokenishaji katika familia za maandiko. Vipimo vilivyoripotiwa vinajumuisha Tokeni kwa Sentensi (TPS), Herufi kwa Tokeni (CPT), na Ziada ya Tokeni inayolinganishwa na Kiingereza. Uwekaji rangi unaashiria viwango vya ufanisi kuanzia bora hadi vilivyoathirika sana, huku kijivu kikionyesha kesi ambazo hazijapimwa.

Thamani za TPS zinakokotolewa kwa kutumia tokeniza ya cl100kbase kwenye FLORES-200 Teklehaymanot na Nejdl, 2025. CPT inakamata uwiano wa wastani wa herufi-kwa-tokeni, huku Token Premium ikionyesha ongezeko la tokeni inayolinganishwa katika aina za kigawanyaji tokeni ukilinganishwa na Kiingereza (Petrov et al., 2023; Asprovska na Hunter, 2024). Tabia ya ugawaji inafupisha mifumo ya punjepunje ya BPE iliyorekodiwa (Ahia et al., 2024; Kanjirangat et al., 2025). Tafiti za awali zinaripoti uwiano wa ongezeko la tokeni wa hadi mara 13 katika lugha 108, huku tofauti zikiendelea kuwepo hata chini ya miundo ya kiwango cha baiti (Asprovska na Hunter, 2024; Petrov et al., 2023).

Kuunganisha vipimo hivi katika familia za maandiko kunaonyesha mteremko wa ufanisi ulio wazi, kutoka kwa maandiko yenye msingi wa Kilatini yaliyobanwa kiasi hadi ugawanyaji wa kupita kiasi katika Kiethiopia na Kidevanagari. Hasa, maandiko ya Kiafrika ya Kiasili kama vile ADLaM, N'Ko, na Tifinagh yanabaki kukosekana katika viwango vya kulinganisha. Kuachwa huku kunajumuisha zaidi ya ufunikaji usiokamilika: kunaonyesha eneo lisiloonekana la uchunguzi, ambapo maandiko yanayohitaji zaidi tathmini ya kimfumo yametengwa nje ya mifumo ya vipimo inayotumika kutathmini ukosefu wa usawa.

Upotoshaji huu hausambazwi kwa usawa: maandiko yenye miundo changamano ya grafemu au mifumo pana ya alama za matamshi huathirika zaidi na mgawanyiko chini ya mbinu za utokenishaji wa sehemu za maneno zilizofunzwa kwenye korasi zenye utawala wa Kilatini (Teklehaymanot na Nejdl, 2025). Katika miktadha ya kidigrafia, kama vile Ajami, tofauti za tahajia na matumizi sambamba ya maandiko yanazidi kudhoofisha ugawaji (Le et al., 2025). Miundo maalum ya kigawanyaji maneno kwa ajili ya maandishi mahususi imeonyesha uwezo wa kupunguza athari hizi, ikiboresha ufanisi wa ugawaji maneno na uthabiti wa tathmini katika lugha zenye mofolojia tajiri kama Tigrinya (Teklehaymanot et al., 2025).

## 4.5. Matokeo ya Uundaji wa Modeli

Ugawaji wa msamiati unaoongozwa na marudio unazidisha mapengo ya kiwakilishi yaliyoelezwa hapo juu. Muunganisho wa sehemu za maneno ulioboreshwa kwenye korasi zenye utawala wa Kilatini mara kwa mara hutenga uwezo mdogo kwa maandishi ya masafa ya chini, na kusababisha mgawanyiko wa kupindukia unaoongeza urefu wa mfuatano na kuinua gharama za umakini kwa kila tokeni (Kanjirangat et al., 2025; Asprovska and Hunter, 2024; Petrov et al., 2023). Maandishi yenye orodha mnene za grafimu na miundo tajiri ya kimofolojia, kama vile ya Kiethiopia, yako hatarini hasa: mifumo ya jumla ya ugawaji inashindwa kunasa mifumo yao ya kimuundo, na modeli za sasa zinaunga mkono takriban Lugha za Afrika 42 pekee licha ya zaidi ya 2,000 kuzungumzwa (Hussen et al., 2025). Kujumuisha metadata mahususi ya maandishi katika mifumo ya mafunzo ya awali ya lugha nyingi kumeonyesha manufaa yanayopimika katika matokeo ya mwisho, ikisisitiza umuhimu wa kuchukulia sifa za maandishi kama ishara dhahiri za mafunzo (Liu et al., 2025).

p05-01.png

Jedwali la 2: Mchanganyiko wa tafiti mbalimbali wa tofauti za ugawaji tokeni katika familia za maandishi. Vipimo vinajumuisha Tokeni kwa Sentensi (TPS), Herufi kwa Tokeni (CPT), na Ziada ya Tokeni inayolinganishwa na Kiingereza. Uwekaji rangi unaonyesha viwango vya ufanisi (bora hadi vilivyoathirika sana), huku kijivu kikiashiria kesi zisizopimwa.

## 5. Miundombinu ya Kidijitali na Usanifishaji

Uhai wa kidijitali wa mifumo ya maandishi ya Afrika unategemea mfumo kamili wa kiufundi, ukijumuisha viwango vya usimbaji, zana za ingizo, na korasi zinazopatikana. Ushahidi unaonyesha kuwa miundombinu hii inaamua ni maandishi yapi yanayofikia utumiaji wa kazi katika mazingira ya kidijitali na yapi yanayoendelea kutengwa (Zaugg et al., 2022; Yan and Xu, 2024). Simpson (2025) anaonyesha zaidi kuwa Unicode inafanya kazi kama utaratibu wa udhibiti, ikitoa uhalali wa kiteknolojia kupitia michakato ambayo ni ya kitaasisi na kisiasa kama ilivyo ya kiufundi.

## 5.1. Ujumuishaji wa Unicode na Vikwazo vya Usimbaji

Kujumuishwa kwa Unicode kunaashiria hatua muhimu ya kwanza kuelekea utambuzi wa kidijitali, lakini kufanikisha usimbaji ni mchakato mrefu. Kwa mfano, ADLaM ilivumbuliwa mwaka 1989 lakini haikujumuishwa katika Unicode hadi toleo la 9.0 mwaka 2016, mwelekeo uliohitaji miongo kadhaa ya utetezi wa kijamii (Waddell, 2016; Simpson, 2025). Upitishwaji wa majukwaa baadaye unaonyesha zaidi kiwango cha juhudi za baada ya usimbaji: Microsoft iliwekeza katika utengenezaji wa fonti na ujumuishaji wa kibodi ili kusaidia ADLaM pamoja na maandishi mengine kadhaa ya Kiafrika, ikielezea miundombinu ya kidijitali kama chombo cha ufufuaji wa maandishi na uhifadhi wa kitamaduni (Bach, 2019). Hata hivyo, ujumuishaji rasmi pekee hauhakikishi utumiaji wa vitendo, kwani ukosefu wa usawa wa kidijitali unaendelea wakati utekelezaji wa kiwango cha jukwaa unachelewa nyuma ya usanifishaji (Zaugg, 2020; Zaugg et al., 2022).

Zaidi ya usimbaji, kutofautiana kwa othografia kunaleta changamoto ya ziada. Hata lugha zilizo na usaidizi thabiti wa Unicode, kama vile Icibemba, hukumbwa na uhusiano kati ya grafimu na fonimu usiosanifishwa unaotatiza uchakataji wa kiotomatiki (Kasonde, 2025). Mila za Ajami zinakabiliwa na toleo lililokuzwa la tatizo hili, ambapo ukosefu wa mikataba ya othografia iliyounganishwa kote katika maeneo unaleta tofauti inayodhoofisha uundaji wa korasi (Le et al., 2025). Kwa mapana zaidi, Graaf (2025) anahoji kuwa miundo ya sasa ya usimbaji maandishi, ikiwemo Unicode, inategemea dhana—kama vile mtiririko wa mstari, maandishi matupu, na uhuru wa uumbizaji—ambazo zinashindwa kunasa utata wa kimuundo wa mifumo mingi ya uandishi.

## 5.2. Mifumo ya Ingizo na Uwasilishaji wa Kidijitali

Hata baada ya maandishi kusimbwa, uandishi wa kila siku unategemea zana za kuingiza zinazopatikana. Kuenea kwa mifumo inayooana na ASCII na kibodi za QWERTY hufanya uchapaji wa hati asilia kuwa mgumu, na hivyo kuwafanya watumiaji wengi kutumia transliteresheni ya Kilatini (Zaugg et al., 2022; Yan na Xu, 2024). Nchini Ethiopia, utumiaji mdogo wa zana za kuingiza maandishi ya Kiethiopia umesababisha matumizi ya mara kwa mara ya transliteresheni ya Kilatini, na kuathiri uwakilishi wa hati hiyo katika korasi za kidijitali (Zaugg, 2020). Watafiti wanaofanya kazi na miswada ya Kiafrika mara nyingi hutengeneza kibodi maalum na zana maalumu ili kukidhi alama za ziada za matamshi na herufi mahususi za hati, hasa kwa maandishi ya Kiajami (Yousuf et al., 2026). Maendeleo ya usaidizi wa ADLaM katika Microsoft Windows—ikijumuisha fonti ya Ebrima na mipangilio maalum ya kibodi—yanaonyesha kiwango cha ujumuishaji wa jukwaa kinachohitajika ili kuziba pengo kati ya usimbaji wa Unicode na utumikaji wa kila siku (Bach, 2019). Utegemezi huu wa utetezi endelevu na suluhu za dharura unaangazia umbali unaoendelea kati ya usimbaji rasmi na ufikiaji wa kivitendo, ukiimarisha ukosefu wa usawa wa korasi.

## 6. Kazi za NLP Katika Hati za Kiafrika

Kazi za NLP hutumika kama lenzi za uchunguzi, zikifunua vikwazo mahususi vya hati. Tafiti za kitaalamu zinaonyesha kuwa tofauti za utendaji katika lugha za Afrika mara nyingi husababishwa na muundo wa othografia na muundo wa utenganishaji wa vipashio badala ya ugumu wa kimsingi wa kiisimu (Reddy et al., 2026; Shani et al., 2026). Vigezo vikubwa vya upimaji vinaonyesha zaidi kwamba LLM za sasa hufanya vibaya mara kwa mara kwenye lugha za Afrika katika kazi nyingi, na kwamba kuongeza tu ukubwa wa modeli hakuondoi tofauti hizi (Ojo et al., 2025).

## 6.1. Uchakataji wa Kimofolojia na Tafsiri ya Mashine

Lugha zenye mofolojia tajiri ni nyeti hasa kwa muundo wa kigawanyaji tokeni. Ugawaji tokeni unaotegemea silabi huboresha ubora wa uwakilishi katika lugha zenye silabi nyingi kama Kiswahili, ukizishinda mbinu za sehemu za maneno zinazotokana na takwimu ambazo hushindwa kunasa miundo ya lugha ambishi (Atuhurra et al., 2024). Katika lugha za Kibantu za Kusini mwa Afrika, ukubwa wa msamiati wa BPE na utekelezaji wa kigawanyaji tokeni huathiri sana ubora wa tafsiri, huku SentencePiece ikizishinda subword-nmt katika miktadha ya lugha ambishi (Rajab, 2022). Vigawanyaji tokeni mahususi vya lugha kwa Kiswahili, Kihausa, na Kiyoruba vinaonyesha zaidi kwamba vigawanyaji tokeni vya lugha moja au vya kikanda vinazishinda mbadala za kimataifa za lugha nyingi (Erasmo Ndomba et al., 2025). Kwa lugha za Kinguni, kujifunza ugawaji wa subword wakati wa mafunzo badala ya kutegemea uchakataji wa awali uliowekwa hutoa matokeo bora zaidi chini ya hali za rasilimali chache (Meyer, 2025).

Ugunduzi huu unapendekeza kwamba modeli za sasa za lugha nyingi za "ukubwa mmoja unafaa wote" zinakabiliwa na kikwazo cha uwakilishi, ambapo misamiati ya kimataifa inashindwa kunasa msongamano wa kimofolojia wa maandishi ya Kiafrika. Inadokeza kwamba ili mfumo wa lugha nyingi uwe na usawa wa kweli, ni lazima ujumuishe tabaka za uwakilishi zilizogatuliwa na mahususi kwa kila hati badala ya kutegemea msamiati mmoja wa pamoja.

Katika tafsiri ya mashine, kutolingana kwa hati kunawakilisha kizuizi cha ziada cha kielelezo zaidi ya tofauti za kimsamiati. Mafunzo ya baadaye yanayotegemea utohoaji huboresha upatanishi wa hati tofauti (Xhelili et al., 2024), wakati utokenishaji unaozingatia hati na uboreshaji modeli unaozoea kikoa ni muhimu kwa malengo yenye mofolojia changamano kama vile Tigrinya (Teklehaymanot et al., 2025; Gaim na Park, 2025).

## 6.2. Uainishaji, NER, na Uchambuzi wa Hisia

Vigezo vya uchambuzi wa hisia na utambuzi wa hisia vinaonyesha mapengo endelevu ya utendaji kwa lugha za Afrika. Seti ya data ya AfriSenti, inayoshughulikia lugha 14, inaonyesha kwamba mafunzo ya awali mahususi kwa lugha huboresha kwa kiasi kikubwa usahihi wa uainishaji ikilinganishwa na mifano ya jumla ya lugha nyingi (Muhammad et al., 2023). Vivyo hivyo, seti ya data ya BRIGHTER inaonyesha kwamba LLM za sasa zinakabiliwa na ugumu wa utambuzi wa hisia katika lugha 28, ikionyesha vikwazo muhimu kwa miktadha yenye rasilimali chache (Muhammad et al., 2025). Katika matumizi ya huduma za afya, makosa ya MT na NER katika lugha za Afrika yanaleta hatari zinazohusiana na usalama, huku ukosefu wa ufanisi wa ugawaji wa vipashio na ukosefu wa uwiano wa seti ya data vikitambuliwa kama vichangiaji vikuu (Okafor, 2025).

Mifano midogo ya lugha iliyolengwa iliyofundishwa kwenye korasi za kikanda zilizochaguliwa kwa uangalifu inaweza kufanya vizuri zaidi kuliko LLM kubwa zaidi za madhumuni ya jumla katika kazi za uainishaji na uzalishaji kwa lugha za Afrika zenye rasilimali chache, ikionyesha kuwa ubora wa data na usawazishaji wa usanifu ni wenye ushawishi zaidi kuliko kiwango cha mfano (Otoibhi et al., 2025).

## 6.3. Tathmini ya Kiwango cha Mfumo wa Uandishi

Vigezo vya tathmini vinazidi kujumuisha uchunguzi wa kiwango cha mwandiko. Kigezo cha EXECUTE kinatathmini ubadilishaji wa tokeni katika kiwango cha herufi na kiwango cha neno kwenye mwandiko mbalimbali, kikionyesha kwamba ugumu wa kazi unachangiwa zaidi na muundo wa mfumo wa uandishi na ugawaji wa tokeni kuliko idadi ya herufi pekee (Edman et al., 2025). Kwa tamaduni za kidigrafia na za maandishi ya mkononi, OCR na utambuzi wa maandishi ya mkononi zinahitaji seti maalum za data na michakato ya uchakataji wa awali iliyolengwa kwa kaida za tahajia za kikanda (Yousuf et al., 2026).

Jedwali la 3 linarasimisha kile Reddy et al. (2026) wanachokielezea kama "kodi ya maandishi": adhabu ya utendaji ya kimfumo inayotokana na uwakilishi wa maandishi badala ya ugumu wa kazi, ikiwa na ushahidi unaokutana kutoka kwa kazi za kuhesabu, vigezo vya kazi nyingi, mtengano wa utendaji, na tathmini za ubadilishaji wa tokeni.

## 7. Kuelekea Modeli za Lugha Asilia za Mifumo Mingi ya Uandishi

Matokeo ya uchunguzi huu yanaangazia mikakati mitatu inayotegemeana ya kufikia usawa wa kiwango cha mwandiko katika NLP ya lugha nyingi: mageuzi ya utokeni, mafunzo ya awali yaliyosawazishwa, na uundaji upya wa tathmini.

## 7.1. Utokenishaji Unaozingatia Mfumo wa Uandishi

Kupunguza ukosefu wa usawa wa ugawaji kunahitaji kusonga mbele zaidi ya mbinu za sehemu za maneno zinazoendeshwa na marudio. Ahia et al. (2024) wanaleta mgandamizo unaobadilika kulingana na mwandiko ambao unasawazisha viwango vya ugawaji katika miandiko mbalimbali bila kuathiri ubora wa modeli, wakionyesha kuwa usawa unaweza kujumuishwa kwa uwazi kama kigezo cha ugawaji wa tokeni. Vivyo hivyo, kujifunza ugawaji wakati wa mafunzo badala ya kutegemea uchakataji awali usiobadilika huboresha utendaji kwa lugha zenye mofolojia changamano (Meyer, 2025), na vitokenishaji maalum vya kieneo mara kwa mara hufanya vizuri zaidi kuliko mibadala ya kimataifa ya lugha nyingi.

p07-01.png

Jedwali la 3: "Kodi ya maandishi": Uharibifu wa utendakazi katika kiwango cha kazi unaotokana na uwakilishi wa maandishi. Data ya hesabu kutoka kwa Reddy et al. (2026), waliobuni neno hilo; vigezo vya kazi nyingi na maarifa kutoka AfroBench (Ojo et al., 2025); udanganyifu wa vipashio msingi kutoka EXECUTE (Edman et al., 2025); utenganishaji wa tofauti kutoka kwa Shani et al. (2026). ∆ = pengo la utendakazi linalohusiana na msingi. pp = pointi za asilimia. HA = Kihindu-Kiarabu. CWT = uwiano wa herufi-neno-kipashio msingi. Muunganiko katika tafiti huru unathibitisha kuwa adhabu hizi za utendakazi zinaweza kufuatiliwa hadi kwenye muundo wa mchakato (ugawaji wa vipashio msingi, ugawaji wa data, na ujenzi wa msamiati) badala ya ugumu wa asili wa kazi.

## 7.2. Mafunzo ya Awali yenye Mizani ya Miandiko Mbalimbali

Uundaji wa haki unahitaji udhibiti makini juu ya ugawaji wa msamiati na usambazaji wa sampuli wakati wa mafunzo ya awali (Emezue, 2026; Teklehaymanot na Nejdl, 2025). Mifano ya msingi ya eneo maalum iliyofundishwa kwenye korasi zilizochaguliwa kwa uangalifu hutoa mbadala wa vitendo kwa upanuzi wa vigezo vya kiwango kikubwa, na ushahidi kwamba usawa wa usanifu na ubora wa data unaweza kuzidi ukubwa wa mfano kwa kazi za lugha za Kiafrika (Otoibhi et al., 2025). Kwa upana zaidi, wito wa mageuzi ya miundombinu unasisitiza umuhimu wa korasi mbalimbali, mifumo ikolojia imara ya zana, na utawala wa data unaoongozwa na jamii kama misingi muhimu kwa maendeleo endelevu (Yan na Xu, 2024; Adebara, 2024; Ògúnrmí et al., 2023).

## 7.3. Marekebisho ya Tathmini na Urekebishaji wa Kiepistemolojia

Miundo ya sasa ya tathmini inaweza kuimarisha upendeleo wa hati kwa kudhani kanuni za othografia zinazoendana na Kilatini au kutegemea vigezo visivyoathiriwa na tofauti za kigrafimu na ukosefu wa uthabiti wa ugawaji (Reddy et al., 2026; Edman et al., 2025). Matumizi endelevu ya lebo ya "rasilimali chache" yana hatari ya kuhalalisha uhaba unaotokana na ukosefu wa usawa wa miundombinu, usanifishaji wa kihistoria, na kutelekezwa kwa sera (Zaugg et al., 2022; Ògúnrmí et al., 2023; Minhas na Salawu, 2024). Tathmini thabiti kwa hati inapaswa kujumuisha vipimo vinavyoathiriwa na tofauti za uumbizaji na uthabiti wa ugawaji, pamoja na vigezo vya hati asilia kwa mila za maandishi na mifumo ya uandishi isiyo ya Kilatini (Yousuf et al., 2026; Ojo et al., 2025). Kushughulikia changamoto hizi hakuhitaji tu uvumbuzi wa kiufundi bali pia uelekezaji upya wa muundo wa tathmini kuelekea hali halisi za kiisimu na kiorthografia za jamii za Kiafrika (Adebara, 2024; Emezue, 2026).

Lebo ya "rasilimali chache" hufanya uhaba uonekane wa kawaida kwa kuchukulia mapengo ya utendaji kama tokeo lisiloepukika la kiasi cha data, jambo linaloficha dhima ya kiufundi ya chaguo za uhandisi—kama vile mfumuko wa tokeni wa mara 13 unaoonekana katika baadhi ya maandiko ya Kiafrika. Uwekaji huu unakatisha tamaa uundaji wa usanifu unaozingatia maandishi kwa kuchukulia kushindwa kwa kiufundi kama kikomo cha data.

## 8. Mapengo ya Utafiti na Matatizo ya Wazi

Licha ya uelewa unaokua wa tofauti za kiwango cha maandishi, mapengo kadhaa ya kimuundo yanasalia. Kwanza, uingiliaji unaozingatia maandishi—kama vile vigawanyaji maalum, ugawaji unaobadilika, na mafunzo ya awali yanayozingatia maandishi—kwa kiasi kikubwa ni majaribio yaliyojitenga badala ya kuunganishwa katika miundo ya lugha nyingi ya madhumuni ya jumla (Teklehaymanot et al., 2025; Liu et al., 2025; Ahia et al., 2024). Mwingiliano kati ya muundo wa ugawaji na utajiri wa kimofolojia bado haujachunguzwa kwa utaratibu katika familia za maandishi (Teklehaymanot and Nejdl, 2025; Meyer, 2025).

Pili, tabia ya kuongeza inayozingatia maandishi inaeleweka vibaya. Ingawa tofauti za uwakilishi huathiri utendaji kwa uwazi, sheria kamili za kuongeza zinazozingatia utofauti wa maandishi hazijaanzishwa (Reddy et al., 2026; Shani et al., 2026). Bado ni swali lisilo na jibu ikiwa kuongeza kiwango cha modeli au data kunapunguza au kuzidisha tofauti za kiwango cha hati (Ojo et al., 2025; Xuan et al., 2025).

Tatu, lugha zilizo katika hali duni kidijitali mara nyingi huingia kwenye michakato ya NLP kupitia transliteresheni au zana sehemu badala ya njia kamili za hati asilia (Yan na Xu, 2024; Zaugg et al., 2022). Juhudi zilizoratibiwa za kuunda korasi za maandishi mbalimbali, usanifu unaozingatia ugawaji, na mifumo ya tathmini inayozingatia maandishi ni muhimu kwa kufikia maendeleo ya kimuundo.

## 9. Hitimisho

Utafiti huu umedai kuwa mifumo ya uandishi, badala ya lugha pekee, inawakilisha mhimili mkuu wa ukosefu wa usawa katika NLP ya lugha nyingi. Katika matabaka manne ya uchanganuzi yaliyozingatiwa—ya kimiundombinu, ya kiuwakilishaji, ya kiutendaji, na ya kiepistemolojia—muundo dhahiri unajitokeza: maandishi ya Kiafrika yanakabiliwa na upungufu wa kimfumo kutokana na chaguo zilizojikita katika viwango vya usimbaji, algoriti za utokenishaji, ujenzi wa korasi, na mifumo ya tathmini—badala ya sifa asili za lugha au maandishi yenyewe.

Kutaja lugha za Afrika kama "zenye rasilimali chache" huficha hali za kimiundombinu na za kihistoria—kama vile kutengwa kwa usimbaji, ukosefu wa usawa wa korasi, na upendeleo wa tathmini—zinazozalisha uhaba (Ògúnrmí et al., 2023; Zaugg et al., 2022). Maendeleo endelevu yanahitaji kufikiria upya utawala, umiliki wa data, na dhana za uundaji modeli mbali na mifumo ya unyonyaji (Adebara, 2024; Yan na Xu, 2024), kanuni ambayo inaenea moja kwa moja kwenye mazingira ya kidijitali ambapo kutengwa kwa hati kunadumisha kutengwa kihistoria.

Kushughulikia tofauti hizi kunahitaji mageuzi ya kimuundo yaliyoratibiwa: kuunganisha utokenishaji unaozingatia hati kwenye modeli za madhumuni ya jumla, kuweka vikwazo vya makusudi kwenye ugawaji wa msamiati wakati wa mafunzo ya awali, na kuunda mifumo ya tathmini yenye uwezo wa kutambua kutolingana kwa kiwango cha hati. Bila kushughulikia mifumo ya uandishi kama vigezo wazi vya kimahesabu, mifano ya lugha nyingi ina hatari ya kuzalisha upya madaraja yale yale ya kidijitali wanayorithi.

Mustakabali wa NLP ya lugha nyingi hautegemei tu kuongeza lugha zaidi, bali kutafakari upya jinsi mifumo ya uandishi inavyowakilishwa, kugawiwa, na kutathminiwa ndani ya usanifu wa kimsingi. Kufikia usawa wa hati nyingi si nyongeza ya hiari ya NLP ya lugha nyingi—ni sharti lake la kimsingi.

Hatimaye, kurejesha sauti za Kiafrika katika enzi ya kidijitali kunahitaji kuchukulia mifumo ya uandishi kama vigezo dhahiri vya kikokotoo; hii si marekebisho ya kiufundi tu, bali ni sharti la kimuundo la NLP ya lugha nyingi iliyojumuisha kweli na iliyoondoa ukoloni.

## 10. Taarifa ya Maadili

Uchunguzi huu unachunguza ukosefu wa usawa wa kimuundo katika jinsi mifumo ya NLP inavyowakilisha mifumo ya uandishi ya Kiafrika. Mazingatio kadhaa ya kimaadili yanastahili kutambuliwa kwa uwazi, kama yalivyoangaziwa hapa chini.

Nafasi na Uwekaji wa Mfumo. Tunachukua mfumo wa kuondoa ukoloni unaoangazia mbele ukosefu wa usawa wa nguvu katika teknolojia ya lugha. Ingawa tunahoji kuwa lebo ya "rasilimali chache" inaweza kuakisi kutengwa kwa kimuundo sawa na hali ya kiufundi, tunakiri kwamba uchaguzi wa mfumo hubeba matokeo ya kielimu. Uchambuzi wetu unafanywa kutoka mtazamo wa kitaasisi wa kielimu, kwa juhudi za kuweka kipaumbele vipaumbele na mitazamo inayoelezwa na watafiti na jamii za NLP za Kiafrika katika fasihi iliyochunguzwa.

Mamlaka ya Jamii na Uhuru wa Data. Mifumo ya uandishi ya Kiafrika inawekwa katika hali duni na chaguo za muundo zilizojikita katika viwango vya usimbaji, algoriti za utokenishaji, na mazoea ya ujenzi wa korasi. Kushughulikia tofauti hizi lazima kuhusishe jamii zilizoathirika kama watoa maamuzi, si tu kama watoa data. Uendelezaji wa korasi, usanifishaji wa tahajia, na usanifu wa miundombinu ya kidijitali kwa maandishi ya Kienyeji unapaswa kuongozwa na jamii zenyewe, kwa kuzingatia kanuni za uhuru wa data na uamuzi wa kujitegemea zilizosisitizwa katika fasihi iliyochunguzwa.

Hatari za Uwekaji wa Mtazamo Finyu. Uchambuzi wa kiwango cha utafiti unahitaji ujumlishaji katika maandishi, lugha, na jamii mbalimbali. Tunatahadharisha dhidi ya kuchukulia mifumo ya uandishi ya Kiafrika kama kitu kimoja; maandiko yaliyochunguzwa (ADLaM, N'Ko, Vai, Ge'ez, Tifinagh, Ajami, na mengineyo) yanatofautiana katika taipolojia, historia, ukomavu wa kidijitali, na muktadha wa jamii. Mfumo wetu wa uchanganuzi wa tabaka nne umekusudiwa kuwa zana ya uchunguzi, si kama suluhisho la maagizo au la sare.

Uwezekano wa matumizi mabaya. Ingawa kazi hii inalenga kukuza usawa katika NLP, kuandika udhaifu wa kiwango cha hati—kama vile tofauti za utokenishaji au mapengo katika miundombinu ya kidijitali—kunaweza kinadharia kutumiwa vibaya kuhalalisha kutengwa au kupuuzwa. Tunahimiza jumuiya ya NLP kutafsiri matokeo haya kama motisha kwa uwekezaji wa kimuundo badala ya kama ushahidi wa kutoweza kutatulika kwa kiufundi kwa asili.

Hakuna Washiriki wa Kibinadamu. Utafiti huu ni uchunguzi wa kifasihi na hauhusishi washiriki wa kibinadamu, ukusanyaji wa data binafsi, au majaribio kwa watu binafsi au jamii.

## 11. Marejeo

Ifeoluwanimi Adebara. 2024. Towards Afrocentric natural language processing. Ph.D. thesis, University of British Columbia.

Orevaoghene Ahia, Sachin Kumar, Hila Gonen, Valentin Hofmann, Tomasz Limisiewicz, Yulia Tsvetkov, and Noah A. Smith. 2024. MAGNET: Improving the Multilingual Fairness of Language Models with Adaptive Gradient-Based Tokenization. Advances in Neural Information Processing Systems, 37:47790–47814.

Jesujoba Oluwadara Alabi, Michael A. Hedderich, David Ifeoluwa Adelani, and Dietrich Klakow. 2025. Charting the Landscape of African NLP: Mapping Progress and Shaping the Road Ahead. In Proceedings of the 2025 Conference on Empirical Methods in Natural Language Processing, pages 27807–27841, Suzhou, China. Association for Computational Linguistics.

Marijana Asprovska and Nathan Hunter. 2024. The Tokenization Problem: Understanding Generative AI's Computational Language Bias. Ubiquity Proceedings, 4(1).

Jesse Atuhurra, Hiroyuki Shindo, Hidetaka Kamigaito, and Taro Watanabe. 2024. Introducing Syllable Tokenization for Low-resource Languages: A Case Study with Swahili. ArXiv:2406.15358 [cs].

Deborah Bach. 2019. Ibrahima & Abdoulaye Barry: How a new alphabet is helping an ancient people write its own future. Microsoft New Zealand News Centre.

Lukas Edman, Helmut Schmid, and Alexander Fraser. 2025. EXECUTE: A Multilingual Benchmark for LLM Token Understanding. ArXiv:2505.17784 [cs] version: 1.

Chris Chinenye Emezue. 2026. Improving language models for underserved languages and communities. Ph.D. thesis, Université de Montréal.

Goodwill Erasmo Ndomba, Medard Edmund Mswahili, and Young-Seob Jeong. 2025. Tokenizers for African Languages. IEEE Access, 13:1046–1054.

Fitsum Gaim and Jong C. Park. 2025. Natural Language Processing for Tigrinya: Current State and Future Directions. ArXiv:2507.17974 [cs].

Kevin Graaf. 2025. Carving Text at Its Joints: A New Perspective on Writing and Computers. In Proceedings of the 2025 ACM SIGPLAN International Symposium on New Ideas, New Paradigms, and Reflections on Programming and Software, Onward! '25, pages 194–203, New York, NY, USA. Association for Computing Machinery.

Kedir Yassin Hussen, Walelign Tewabe Sewunetie, Abinew Ali Ayele, Sukairaj Hafiz Imam, Shamsuddeen Hassan Muhammad, and Seid Muhie Yimam. 2025. The State of Large Language Models for African Languages: Progress and Challenges. ArXiv:2506.02280 [cs].

Vani Kanjirangat, Tanja Samardzic, Ljiljana Dolamic, and Fabio Rinaldi. 2025. Tokenization and Representation Biases in Multilingual Models on Dialectal NLP Tasks. In Proceedings of the 2025 Conference on Empirical Methods in Natural Language Processing, pages 23992–24010, Suzhou, China. Association for Computational Linguistics.

Alex Kasonde. 2025. The long march to Unicode: a digital approach to variability in Icibemba orthography. Cogent Arts & Humanities, 12(1):2477347. _eprint: https://doi.org/10.1080/23311983.2025.2477347.

Piers Kelly. 2018. The invention, transmission and evolution of writing: Insights from the new scripts of West Africa. Paths into Script Formation in the Ancient Mediterranean. ISBN: 9788871408989.

Ngoc Tan Le, Ali Mijiyawa, Abdoulahat Leye, and Fatiha Sadat. 2025. The Best of Both Worlds: Exploring Wolofal in the Context of NLP. In Proceedings of the 1st Workshop on NLP for Languages Using Arabic Script, pages 1–6, Abu Dhabi, UAE. Association for Computational Linguistics.

Yihong Liu, Haotian Ye, Chunlan Ma, Mingyang Wang, and Hinrich Schuetze. 2025. LangSAMP: Language-Script Aware Multilingual Pretraining. In Proceedings of the 63rd Annual Meeting of the Association for Computational Linguistics (Volume 1: Long Papers), pages 1743–1770, Vienna, Austria. Association for Computational Linguistics.

Francois Rolihlahla Meyer. 2025. Subword segmental neural language generation for Nguni languages. Ph.D. thesis, University of Cape Town.

Shahid Minhas and Abiodun Salawu. 2024. Strategic Frameworks for the Empowerment of African Languages: Policy, Practice and Prospects. Forum for Linguistic Studies, 6(6):753–766.

Shamsuddeen Hassan Muhammad, Idris Abdulmumin, Abinew Ali Ayele, Nedjma Ousidhoum, David Ifeoluwa Adelani, Seid Muhie Yimam, Ibrahim Sa'id Ahmad, Meriem Beloucif, Saif M. Mohammad, Sebastian Ruder, Oumaima Hourrane, Pavel Brazdil, Alipio Jorge, Felermino Dário Mário António Ali, Davis David, Salomey Osei, Bello Shehu Bello, Falalu Ibrahim, Tajuddeen Gwadabe, Samuel Rutunda, Tadesse Belay, Wendimu Baye Messelle, Hailu Beshada Balcha, Sisay Adugna Chala, Hagos Tesfahun Gebremichael, Bernard Opoku, and Stephen Arthur. 2023. AfriSenti: A Twitter Sentiment Analysis Benchmark for African Languages. In Proceedings of the 2023 Conference on Empirical Methods in Natural Language Processing, pages 13968–13981, Singapore. Association for Computational Linguistics.

Shamsuddeen Hassan Muhammad, Nedjma Ousidhoum, Idris Abdulmumin, Jan Philip Wahle, Terry Ruas, Meriem Beloucif, Christine de Kock, Nirmal Surange, Daniela Teodorescu, Ibrahim Said Ahmad, David Ifeoluwa Adelani, Alham Fikri Aji, Felermino D. M. A. Ali, Ilseyar Alimova, Vladimir Araujo, Nikolay Babakov, Naomi Baes, Ana-Maria Bucur, Andiswa Bukula, Guanqun Cao, Rodrigo Tufiño, Rendi Chevi, Chiamaka Ijeoma Chukwuneke, Alexandra Ciobotaru, Daryna Dementieva, Murja Sani Gadanya, Robert Geislinger, Bela Gipp, Oumaima Hourrane, Oana Ignat, Falalu Ibrahim Lawan, Rooweither Mabuya, Rahmad Mahendra, Vukosi Marivate, Alexander Panchenko, Andrew Piper, Charles Henrique Porto Ferreira, Vitaly Protasov, Samuel Rutunda, Manish Shrivastava, Aura Cristina Udrea, Lilian Diana Awuor Wanzare, Sophie Wu, Florian Valentin Wunderlich, Hanif Muhammad Zhafran, Tianhui Zhang, Yi Zhou, and Saif M. Mohammad. 2025. BRIGHTER: BRIdging the Gap in Human-Annotated Textual Emotion Recognition Datasets for 28 Languages. In Proceedings of the 63rd Annual Meeting of the Association for Computational Linguistics (Volume 1: Long Papers), pages 8895–8916, Vienna, Austria. Association for Computational Linguistics.

Jessica Ojo, Odunayo Ogundepo, Akintunde Oladipo, Kelechi Ogueji, Jimmy Lin, Pontus Stenetorp, and David Ifeoluwa Adelani. 2025. AfroBench: How Good are Large Language Models on African Languages? In Findings of the Association for Computational Linguistics: ACL 2025, pages 19048–19095, Vienna, Austria. Association for Computational Linguistics.

Ugochi Okafor. 2025. Multilingual NLP for African Healthcare: Bias, Translation, and Explainability Challenges. In Proceedings of the Sixth Workshop on African Natural Language Processing (AfricaNLP 2025), pages 221–229, Vienna, Austria. Association for Computational Linguistics.

Jeffrey Otoibhi, Oduguwa Damilola, and Okpare David. 2025. SabiYarn: Advancing Low Resource Languages with Multitask NLP Pretraining. In Proceedings of the Sixth Workshop on African Natural Language Processing (AfricaNLP 2025), pages 95–107, Vienna, Austria. Association for Computational Linguistics.

Aleksandar Petrov, Emanuele La Malfa, Philip Torr, and Adel Bibi. 2023. Language Model Tokenizers Introduce Unfairness Between Languages. Advances in Neural Information Processing Systems, 36:36963–36990.

Jenalea Rajab. 2022. Effect of Tokenisation Strategies for Low-Resourced Southern African Languages. In 3rd Workshop on African Natural Language Processing.

Varshini Reddy, Craig W. Schmidt, Seth Ebner, Adam Wiemerslage, Yuval Pinter, and Chris Tanner. 2026. The Effect of Scripts and Formats on LLM Numeracy. ArXiv:2601.15251 [cs].

Mamadou Youry Sall. 2020. African Ajami: The Case of Senegal. In Jamaine M. Abidogun and Toyin Falola, editors, The Palgrave Handbook of African Education and Indigenous Knowledge, pages 545–557. Springer International Publishing, Cham.

Chen Shani, Yuval Reif, Nathan Roll, Dan Jurafsky, and Ekaterina Shutova. 2026. The Roots of Performance Disparity in Multilingual Language Models: Intrinsic Modeling Difficulty or Design Choices? ArXiv:2601.07220 [cs].

Logan David Simpson. 2025. Modern Indigenous writing systems: From inception to Unicode. Ph.D. thesis, Queen Mary University of London.

Hailay Kidu Teklehaymanot, Gebrearegawi Gidey, and Wolfgang Nejdl. 2025. Low-Resource English-Tigrinya MT: Leveraging Multilingual Models, Custom Tokenizers, and Clean Evaluation Benchmarks. ArXiv:2509.20209 [cs].

Hailay Kidu Teklehaymanot and Wolfgang Nejdl. 2025. Tokenization Disparities as Infrastructure Bias: How Subword Systems Create Inequities in LLM Access and Efficiency. ArXiv:2510.12389 [cs].

Alex de Voogt. 2014. The Cultural Transmission of Script in Africa: the presence of syllabaries. International Journal of Writing Systems: SCRIPTA.

Kaveh Waddell. 2016. The Alphabet That Will Save a People From Disappearing. The Atlantic. Section: Technology.

Orgest Xhelili, Yihong Liu, and Hinrich Schuetze. 2024. Breaking the Script Barrier in Multilingual Pre-Trained Language Models with Transliteration-Based Post-Training Alignment. In Findings of the Association for Computational Linguistics: EMNLP 2024, pages 11283–11296, Miami, Florida, USA. Association for Computational Linguistics.

Weihao Xuan, Rui Yang, Heli Qi, Qingcheng Zeng, Yunze Xiao, Aosong Feng, Dairui Liu, Yun Xing, Junjue Wang, Fan Gao, Jinghui Lu, Yuang Jiang, Huitao Li, Xin Li, Kunyu Yu, Ruihai Dong, Shangding Gu, Yuekang Li, Xiaofei Xie, Felix Juefei-Xu, Foutse Khomh, Osamu Yoshie, Qingyu Chen, Douglas Teodoro, Nan Liu, Randy Goebel, Lei Ma, Edison Marrese-Taylor, Shijian Lu, Yusuke Iwasawa, Yutaka Matsuo, and Irene Li. 2025. MMLU-ProX: A Multilingual Benchmark for Advanced Large Language Model Evaluation. In Proceedings of the 2025 Conference on Empirical Methods in Natural Language Processing, pages 1513–1532, Suzhou, China. Association for Computational Linguistics.

Nan Yan and Cheng Xu. 2024. Decolonizing African NLP: A Survey on Power Dynamics and Data Colonialism in Tech Development. In 5th Workshop on African Natural Language Processing.

Oreen Yousuf, Abdulmalik Aminu, Musa Salih Muhammad, Bashir Usman, Mustapha Kurfi Hashim, Joakim Nivre, Beáta Megyesi, and Christian Høgel. 2026. A Handwritten Text Recognition Dataset for Ajami Manuscripts in Fulfulde and Hausa. In Document Analysis and Recognition – ICDAR 2025, pages 620–637, Cham. Springer Nature Switzerland.

Isabelle A. Zaugg. 2020. Digital Inequality and Language Diversity: An Ethiopic Case Study. In Massimo Ragnedda and Anna Gladkova, editors, Digital Inequalities in the Global South, pages 247–267. Springer International Publishing, Cham.

Isabelle A. Zaugg, Anushah Hossain, and Brendan Molloy. 2022. Digitally-disadvantaged languages. Internet Policy Review, 11(2):1–11.

Tolúlp Ògúnrmí, Wilhelmina Onyothi Nekoto, and Saron Samuel. 2023. Decolonizing NLP for "Low-resource Languages": Applying Abebe Birhane's Relational Ethics. GRACE: Global Review of AI Community Ethics, 1(1).
