> Machine translation (sw) of "Evaluating Emotion Arcs Across Languages: Bridging the Global Divide in Sentiment Analysis" by Daniela Teodorescu, Saif Mohammad, https://aclanthology.org/2023.findings-emnlp.271/, licensed Creative Commons Attribution 4.0 International (https://creativecommons.org/licenses/by/4.0/). Translation by Ernst van Gassen (Arktos AI Lab), made with open models (fix-deepseek-v4-pro, fix-mistral-small3.2-24b, fix-qwen3.6-27b, glossary, madlad-7b, qwen3.6-27b, rescue-deepseek-v4-pro-bank); checked against the original by automated review, and sentences with errors were replaced by another open-model translation; not reviewed by a human; changes were made.

## Kutathmini Tao za Hisia Katika Lugha Mbalimbali: Kuziba Pengo la Kimataifa katika Uchambuzi wa Hisia

Daniela Teodorescu, Saif Mohammad

**Taasisi**  
Daniela Teodorescu1,2∗ and Saif M. Mohammad3  
1MaiNLP, Center for Information and Language Processing, LMU Munich, Germany  
2Department of Computing Science, University of Alberta  
3National Research Council Canada  
, 

## Muhtasari

Tao za hisia hunasa jinsi mtu binafsi (au idadi ya watu) anavyohisi kadri muda unavyopita. Zinatumika sana katika sekta na utafiti; hata hivyo, kuna kazi ndogo ya kutathmini tao zinazozalishwa kiotomatiki. Hii ni kwa sababu ya ugumu wa kubainisha tao la hisia la kweli (la dhahabu). Kazi yetu, kwa mara ya kwanza, inatathmini kwa utaratibu na kiidadi tao za hisia zinazozalishwa kiotomatiki. Pia tunalinganisha njia mbili za kawaida za kuzalisha tao za hisia: modeli za Ujifunzaji wa Mashine (ML) na mbinu za Msamiati Pekee (LexO). Kwa kuendesha majaribio kwenye seti 18 za data mbalimbali katika lugha 9, tunaonyesha kwamba licha ya kuwa duni sana katika uainishaji wa hisia katika kiwango cha kisa, mbinu za LexO ni sahihi sana katika kuzalisha tao za hisia wakati wa kukusanya taarifa kutoka kwa mamia ya visa. Pia tunaonyesha, kupitia majaribio kwenye lugha sita za asili za Afrika, pamoja na Kiarabu, na Kihispania, kwamba tafsiri za kiotomatiki za misamiati ya hisia za Kiingereza zinaweza kutumika kuzalisha tao za hisia za ubora wa juu katika lugha zenye rasilimali chache. Hii inafungua njia kwa ajili ya kazi juu ya hisia katika lugha kutoka duniani kote; jambo ambalo ni muhimu kwa biashara, sera za umma, na utafiti wa afya kwa ajili ya huduma kwa wazungumzaji ambao mara nyingi husahaulika. Msimbo na nyenzo: https://github.com/dteodore/EmotionArcs

## 1 Utangulizi

Matumizi ya kibiashara pamoja na miradi ya utafiti mara nyingi hunufaika kutokana na ufuatiliaji sahihi wa hisia zinazohusishwa na kitu fulani kwa muda. Watafiti wa afya ya umma wanavutiwa kuchanganua machapisho ya mitandao ya kijamii ili kuelewa vyema ustawi wa kiwango cha idadi ya watu (Vishnubhotla na Mohammad, 2022), upweke (Guntuku et al., 2019), unyogovu (De Choudhury et al., 2013), n.k. Watunga sera za serikali hunufaika kutokana na ufuatiliaji wa maoni ya umma kwa muda kwa ajili ya kuandaa hatua madhubuti na sheria. Kwa mfano, ufuatiliaji wa hisia kuelekea hatua za kiafya kama vile amri za kuvaa barakoa na sera za chanjo (Hu et al., 2021). Watafiti katika Humaniti za Kidijitali wanavutiwa kuelewa vipengele vya msingi vya hadithi kama vile miundo ya ploti, jinsi hisia zinavyohusishwa na wahusika wavutiao, kuainisha hadithi kulingana na mabadiliko ya hisia (Reagan et al., 2016), n.k. Katika matumizi haya yote, lengo ni kubaini kama kiwango cha hisia kilichochaguliwa kimebaki thabiti, kimeongezeka, au kimepungua kutoka hatua moja ya muda hadi nyingine. Hatua za muda za kuzingatia zinaweza kuwa siku, wiki, miaka, n.k. Msururu huu wa jozi za hatua ya muda–thamani ya hisia, ambao unaweza kuwakilishwa kama grafu ya msururu wa muda, mara nyingi hujulikana kama tao la hisia (Mohammad, 2011; Reagan et al., 2016).

Mbinu za kiotomatiki huzalisha tao za hisia kwa kutumia:

Maandishi lengwa ambapo sentensi (au visa) binafsi zimepangwa kwa mpangilio wa muda; ikiwezekana kupitia mihuri ya muda inayopatikana inayoonyesha wakati visa vilichapishwa/kutamkwa: k.m., twiti zote zinazohusiana na (au zinazotaja) sera ya serikali pamoja na metadata yake inayojumuisha tarehe na wakati wa kuchapisha.

Pimo/kitengo cha hisia lengwa: k.m., wasiwasi, hasira, valensi, msisimko, n.k.

Kiwango cha undani cha hatua ya muda lengwa (k.m., siku, wiki, miezi n.k.)

Tao hizo huzalishwa kupitia mchakato wa hatua mbili:

Tia lebo za hisia kwenye vipashio vya maandishi. Mbinu mbili za kawaida za kuweka lebo kwenye vipashio vya maandishi ni: (1) Mbinu ya Msamiati Pekee (LexO): kuweka lebo kwenye maneno kwa kutumia misamiati ya hisia na (2) Mbinu ya Ujifunzaji wa Mashine (ML): kuweka lebo kwenye sentensi nzima kwa kutumia modeli za ML zinazosimamiwa (kwa kutumia au bila kutumia misamiati ya hisia).

Unganisha taarifa ili kukokotoa alama za hatua ya wakati–thamani ya hisia; k.m., ikiwa unatumia mbinu ya msamiati: kwa kila hatua ya wakati, kokotoa asilimia ya maneno ya hasira katika maandishi lengwa yanayohusiana na kila hatua ya wakati, na ikiwa unatumia mbinu ya ML: kwa kila hatua ya wakati, kokotoa asilimia ya sentensi za hasira kwa kila hatua ya wakati.

Licha ya matumizi yao yaliyoenea katika sekta na utafiti, kuna kazi ndogo ya kutathmini tao za hisia zinazozalishwa (kwa sehemu kutokana na ugumu wa kuanzisha tao ya hisia ya kweli (dhahabu)). Hili ni tatizo kwa sababu tunapaswa kujua jinsi tao za hisia zinazozalishwa zilivyo sahihi kabla ya kutoa makisio kutoka kwake au kupeleka mifumo hii katika matumizi. Zaidi ya hayo, mbinu tofauti za kuzalisha tao za hisia (LexO au ML) zina sifa tofauti. Kwa mfano, mbinu za LexO zinaweza kufasirika, zinafikika, ni rafiki kwa ukokotoaji, na hazihitaji data iliyo na maelezo (hasa kwa kila kikoa cha matumizi) (Mohammad, 2023, 2021; Öhman, 2021); ilhali mbinu za ML huwa zinazingatia muktadha na utegemezi wa masafa marefu, na kuzifanya kuwa sahihi zaidi katika kuweka lebo kwenye matukio binafsi kwa hisia. (Jedwali la 5 katika Kiambatisho A linaonyesha faida na hasara kwa undani zaidi.) Hivyo, mara nyingi inachukuliwa kuwa mbinu za ML ni sahihi zaidi kwa kiasi kikubwa kuliko mbinu za LexO kwa kazi zote, ikiwa ni pamoja na uundaji wa tao za hisia. Hata hivyo, dhana hii inaweza kuwa si kweli; na inaweza tu kujaribiwa kwa kazi ya kuzalisha tao za hisia wakati kuna utaratibu wa kutathmini tao hizo.

Mpangilio thabiti na rahisi wa kutathmini tao za hisia pia unamruhusu mtu kujaribu maamuzi tofauti ya kubuni katika jinsi tao hizo zinavyozalishwa. Kwa mfano, tunajua kidogo kuhusu jinsi bora ya kukusanya taarifa wakati wa kutumia misamiati ya hisia; k.m., ni bora kutumia misamiati ya viwango vya jumla au ya viwango vya kina, je tunapaswa kupuuza maneno yenye hisia kidogo, n.k.

Kazi kuhusu hisia imejikita kwa kiasi kikubwa kwenye Kiingereza, ikiondoa sauti, tamaduni, na maoni ya wengi wa watu kutoka kote duniani. Utengaji huo hauna madhara tu kwa wale wanaotengwa, bali pia kwa dunia kwa ujumla. Kwa mfano, sayansi inayozingatia magharibi inayotumia tu data kutoka lugha za kimagharibi inaweza kudai kwa uwongo baadhi ya mambo ya ulimwengu kuhusu lugha, hisia, na hadithi, ambayo yanapojaribiwa kwenye data kutoka tamaduni nyingine hayashikilii tena. Hivyo, kufanya kazi na lugha zaidi husaidia kugundua mifumo mipya inayowakilisha dunia vizuri zaidi.

Hata hivyo, kuzalisha tao za hisia katika lugha nyingi isipokuwa Kiingereza kunazuiwa na ukosefu wa rasilimali zilizo na lebo za hisia. Kutumia maandishi yenye lebo zilizotafsiriwa kwa mbinu za ML ni tatizo (Mohammad et al., 2016; Hogenboom et al., 2014). Hata hivyo, kwa idadi ya kazi za NLP, mifumo imenufaika kutokana na kutumia tafsiri za rasilimali za msamiati (kutoka kwa mfano Kiingereza) katika lugha lengwa. Hivyo, mbinu za LexO zenye usahihi wa juu za kuunda tao za hisia zinaweza kufungua njia za kazi katika lugha mbalimbali kwa kutumia tafsiri (za mkono au za kiotomatiki) za misamiati ya hisia iliyopo.

Kazi yetu, kwa mara ya kwanza, inatathmini kwa utaratibu na kiidadi tao za hisia zinazozalishwa kiotomatiki. Tunalinganisha pia mbinu za ML na LexO za kuzalisha tao. Kumbuka, kwamba lengo letu si kujenga mifumo sahihi zaidi ya uainishaji wa hisia, bali tunatumia mbinu zilizopo kutathmini tao za hisia zinazozalishwa katika vikoa na lugha mbalimbali. Tulifanya majaribio kwenye seti 18 za data katika lugha tisa kutoka vikoa mbalimbali, zikijumuisha: twiti, ujumbe wa SMS, mapitio, n.k. (Seti mbili za data za Kiingereza kutoka mapitio ya filamu, seti nne za data za Kiingereza kutoka SemEval 2014, seti sita za data kutoka SemEval 2018 (mbili kila moja kwa Kiingereza, Kiarabu, na Kihispania), na seti sita za data za lugha za Afrika kutoka SemEval 2023 (AfriSenti).)

Hisia zinaweza kubainishwa kwa vipimo na kategoria mbalimbali (k.m., valensi, msisimko, utawala dhidi ya hasira, woga, shangwe, huzuni). Katika kazi hii tunachunguza valensi (au hisia), na kwa hivyo tunazalisha tao za valensi (au hisia). Kazi yetu inaweka msingi kwa kazi ya baadaye ambayo inaweza kupanua uchambuzi kwa makundi mbalimbali ya hisia.

## 2 Kazi Zinazohusiana

Tao za hisia zimekuwa zikitengenezwa kwa kawaida kutoka kwa kazi za fasihi na maudhui ya mitandao ya kijamii. Alm na Sproat (2005) walikuwa wa kwanza kuainisha sentensi kiotomatiki kutoka kwa kazi za fasihi kwa hisia kwa kutumia dhana ya ujifunzaji wa mashine. Mohammad (2011) alikuwa wa kwanza kuunda tao za hisia na kuchambua mtiririko wa hisia katika simulizi katika riwaya na vitabu mbalimbali kwa kutumia misamiati ya hisia. Kim et al. (2017) walijenga juu ya kazi hii kwa kuunda tao za hisia ili kubaini taarifa za hisia kwa aina mbalimbali kwa kutumia Msamiati wa Hisia wa NRC (Mohammad na Turney, 2013). Reagan et al. (2016) na Del Vecchio et al. (2018) waliweka tao za hisia katika vikundi na kupata ushahidi wa maumbo sita ya tao ya kawaida katika hadithi. Hipson na Mohammad (2021) walichambua tao za hisia kwa wahusika binafsi (badala ya simulizi nzima) katika mazungumzo ya filamu. Tao za hisia za kazi za fasihi zimetumika kuelewa vyema maendeleo ya ploti na wahusika (Reagan et al., 2016; Kim et al., 2017; Hipson and Mohammad, 2021); na pia kusaidia waandishi kukuza na kuboresha hadithi (Ashida et al., 2021; Somasundaran et al., 2020).

Hivi karibuni, Hipson na Mohammad (2021) walianzisha jinsi mifumo ambayo hisia hubadilika kwa muda — mienendo ya hisia — inaweza kukisiwa kutoka kwa maandishi. Vishnubhotla na Mohammad (2022) walikokotoa UEDs kutoka kwa twiti na kuchambua jinsi zimebadilika kwa miaka. Teodorescu et al. (2023b) walichunguza maendeleo ya kihisia katika maandishi ya watoto na kugundua mitindo yenye maana kupitia umri. Katika kikoa cha afya ya umma, Teodorescu et al. (2023a) waliunda tao za hisia kwa watumiaji wa Twitter waliojitangaza wenyewe kuwa na utambuzi wa afya ya akili (kwenye Twitter). Waligundua kuwa mifumo fulani ya mienendo ya hisia ilitofautiana kwa kiasi kikubwa kati ya watumiaji wa Twitter wenye hali za afya ya akili (k.m., ugonjwa wa upungufu wa umakini na msukumo kupita kiasi, unyogovu, bipolar) ikilinganishwa na kikundi cha udhibiti.

Hata hivyo, kuna kazi kidogo kwa kushangaza juu ya tathmini ya tao. Sababu kuu ya hii ni kwamba ni vigumu kubainisha mkondo halisi wa hisia wa hadithi kutoka kwa ufafanuzi wa data. Jaribio moja la kutathmini vipengele vya tao la hisia linaweza kuonekana katika Bhyravajjula et al. (2022). Waliuliza mtu mmoja wa kujitolea kusoma visehemu vidogo vya riwaya ya 'The Lord of the Rings' ili kubaini kama hali ya mhusika mkuu inapitia mabadiliko chanya au hasi. Kisha waliamua kiwango ambacho mbinu ya kiotomatiki ilinasa mabadiliko yaleyale. Hapa tunapendekeza njia mbadala rahisi zaidi ya kutathmini kwa uthabiti tao za hisia zinazozalishwa kiotomatiki kwenye aina mbalimbali za vikoa na lugha nyingi.

## 3 Mpangilio wa Majaribio wa Kutathmini Tao za Hisia Zinazozalishwa Kiotomatiki

Tunaanza kwa kueleza mpangilio wa tathmini. Huu ni mchango muhimu wa kazi hii kwa kuwa hakuna kazi ya awali inayotathmini kwa utaratibu tao za hisia zinazozalishwa kiotomatiki. Tunaunda tao za hisia za dhahabu kutoka seti za data zilizopo ambapo visa binafsi vimefafanuliwa kwa mikono kwa valensi (hisia). Hapa, kisa kinaweza kuwa twiti, sentensi kutoka kwa mapitio ya mteja, sentensi kutoka kwa blogu ya kibinafsi, n.k. Kulingana na seti ya data, ufafanuzi wa mikono kwa kisa unaweza kuwakilisha hisia za mzungumzaji, au maoni kuelekea bidhaa au huluki. Kwa ukubwa wa kikasha uliochaguliwa awali wa tuseme visa 100 kwa kila kikasha, tunakokotoa alama ya hisia dhahabu kwa kuchukua wastani wa alama za hisia zilizowekwa lebo na binadamu za visa katika kikasha hicho (sambamba na matukio ya matumizi ya biashara na mitandao ya kijamii yaliyojadiliwa awali). Tunasogeza dirisha mbele kwa kisa kimoja, tunahesabu wastani katika kikasha hicho, na kadhalika. (Kutumia ukubwa mkubwa wa dirisha hakuathiri hitimisho.) Tuliunda mitiririko ya maandishi kwa majaribio katika Sehemu ya 4 kwa kupanga visa kutoka seti ya data kwa mpangilio wa alama dhahabu zinazopanda kabla ya kuweka katika vikasha. Hii iliunda tao zenye kiwango thabiti zaidi cha mabadiliko ya hisia na kwanza tunachunguza matokeo katika hali hii. Katika Sehemu ya 7, tunaangalia athari za mabadiliko ya hisia yenye nguvu zaidi (k.m., kubadilisha urefu na upana wa kilele) kwenye utendaji.

Tunazalisha kiotomatiki tao za hisia kwa kutumia mbinu za LexO na ML zilizojadiliwa katika sehemu mbili zinazofuata. Tulisawazisha tao zote (yaani, urekebishaji wa alama-z) ili tao za dhahabu ziweze kulinganishwa na tao zinazozalishwa kiotomatiki. Hatimaye, tunatathmini ukaribu wa tao za hisia zinazozalishwa kiotomatiki na tao za dhahabu kwa kutumia vipimo viwili: uwiano wa mstari na Mzizi wa Wastani wa Makosa Yaliyoinuliwa Mraba (RMSE). Tunatumia uwiano wa daraja la Spearman (Spearman, 1987) (masafa: -1 hadi 1). Uwiano wa juu unamaanisha uaminifu mkubwa: haidhuru umbo la jumla la tao ya hisia ya dhahabu, inapopanda (au kushuka), tao ya hisia iliyotabiriwa pia hupanda (au kushuka). RMSE (masafa: 0–∞) ni kipimo cha hitilafu kati ya thamani halisi na zilizotabiriwa. Inaadhibu zaidi makosa makubwa zaidi, na hivyo ni nyetivu kwa thamani zilizo nje ya kawaida. Alama zilizo karibu na 0 zinaonyesha utabiri bora. Katika majaribio yetu, alama za uwiano na RMSE huamuliwa kwa maelfu ya pointi kati ya tao zilizotabiriwa na zile za dhahabu.

Jedwali 1 linaonyesha maelezo muhimu ya seti za data za Kiingereza zilizo na lebo za visa. Ili kubaini kama kutumia tafsiri za kiotomatiki za misamiati ya Kiingereza katika lugha zenye rasilimali chache kiasi ni chaguo linalowezekana, pia tunafanya majaribio na seti za data zilizo na lebo za visa katika Kiarabu (Ar), Kihispania (Es), Kiamhara (Am), Kihausa (Ha), Kiigbo (Ig), Kinyarwanda (Kr), Kiswahili (Sw), na Kiyoruba (Yo). Kama ilivyo kwa seti ya Kiingereza, hizi zina twiti asili (zisizotafsiriwa) zenye lebo za hisia zilizowekwa na wazungumzaji asilia. Seti za data ni za aina mbili: zile zenye lebo za kategoria kama vile SemEval 2014, ambayo ina -1 (hasi), 0 (isiyoegemea upande wowote), na 1 (chanya), na pia zile zenye lebo endelevu kama vile SemEval 2018 (V-Reg), ambayo ina alama za ukubwa wa hisia zenye thamani halisi kati ya 0 (ukubwa wa chini kabisa/hakuna) na 1 (ukubwa wa juu kabisa).

p04-01.png

Jedwali 1: Maelezo muhimu ya seti za data za Kiingereza zilizo na lebo za hisia zilizotumika. ∗Seti ya data ya SemEval 2014 ni mkusanyiko wa visa 18,611, ikijumuisha machapisho ya LiveJournal (1141), ujumbe wa SMS (2082), twiti (15302), twiti za kejeli (86).

p04-02.png

Jedwali 2: Misamiati iliyotumika katika utafiti huu. Kikundi kidogo cha hisia kilichochunguzwa katika majaribio yetu kimewekwa alama ya herufi nzito.

Kwa jumla, tulifanya majaribio na seti 18 za data zilizo na lebo za hisia kutoka lugha tisa, zenye lebo ambazo ni za kategoria au endelevu, kwa ajili ya valensi. Matokeo pia yanaweka viashiria muhimu; muhimu kwa watendaji kukadiria ubora wa tao chini ya mipangilio mbalimbali.

## 4 Tao za LexO: Tao za Hisia Zinazozalishwa kwa Kuhesabu Maneno ya Hisia

Kumbuka kuwa katika Utangulizi tulielezea jinsi tao za hisia zinavyozalishwa kiotomatiki. Vigezo muhimu katika mchakato huo ni pamoja na ukubwa wa kikasha, aina ya msamiati wa hisia uliotumika (k.m., alama za hisia za kategoria au endelevu), na jinsi ya kushughulikia istilahi katika maandishi ambazo hazimo kwenye msamiati (istilahi za OOV).

Uchaguzi wa ukubwa wa kikasha unategemea matumizi na data inayopatikana. Kwa mfano, ikiwa kampuni inataka kujua jinsi uwiano wa maoni yenye hasira umebadilika kutoka mwezi hadi mwezi katika miaka 10 iliyopita, basi ukubwa wa kikasha wa kutumia ni mwezi. Ikiwa badala yake, wanataka kujua jinsi mambo yalivyobadilika siku kwa siku katika siku 45 zilizopita, basi ukubwa wa kikasha wa kutumia ni siku. Kulingana na wingi wa data husika na ukubwa wa kikasha uliochaguliwa, vikasha vinaweza kujumuisha idadi ya juu au ya chini ya visa. Kwa majaribio yetu tulichunguza ukubwa mbalimbali wa vikasha (1, 10, 30, 50, 100, 200, na 300).

Jedwali la 2 linaonyesha msamiati wa hisia wa Kiingereza tuliotumia: NRC VAD Lexicon. Ina matoleo ya kategoria na yenye thamani halisi, jambo ambalo ni muhimu kuchunguza ikiwa kutumia misamiati yenye viwango vya kina kunapelekea tao bora zaidi za hisia.

Mbinu mbili za kushughulikia OOV zilizochunguzwa zilikuwa: 1. Weka lebo NA (hakuna alama inayopatikana) na upuuze maneno haya, na 2. Weka alama 0 (isiyoegemea upande wowote au isiyohusishwa na kategoria ya hisia), hivyo kusababisha alama ya wastani ya chini kwa kisa hicho kuliko ikiwa neno hilo lingepuuzwa kabisa.

Kisha tulitathmini jinsi tao hizo zinavyolingana kwa karibu na tao za valensi za dhahabu. Katika Kiambatisho B, tunaonyesha athari ya kutumia misamiati ya hisia kwa uteuzi zaidi—kutumia tu viingizo ambavyo vina uhusiano wa hisia mkubwa kuliko kizingiti fulani kilichoamuliwa mapema.

Matokeo (Valensi): Kielelezo cha 1 kinaonyesha uwiano na thamani za RMSE kati ya tao za valensi zilizotabiriwa na tao za valensi za dhahabu.

Ukubwa wa Kikasha: Kwa ujumla, katika seti za data na bila kujali aina ya msamiati uliotumika na jinsi maneno ya OOV yanavyoshughulikiwa, kuongeza ukubwa wa kikasha kunaboresha kwa kiasi kikubwa uwiano na tao za dhahabu. Kwa hakika, kwa ukubwa wa kikasha mdogo kama 50, tao nyingi zilizozalishwa zina uwiano zaidi ya 0.9. Kwa ukubwa wa kikasha 100 na zaidi, uwiano unakaribia 0.90 za juu. Vivyo hivyo, RMSE inaanza takriban 1.20 hadi 1.10 kwenye ukubwa wa kikasha 1, na inashuka haraka kadri ukubwa wa kikasha unavyoongezeka. Katika ukubwa wa kikasha 300, RMSE inakaribia alama za chini kabisa (0.3–0.1).

Tukitumia ukubwa wa kikasha 1, tunapata tu kupanda na kushuka kwa hisia zinazohusishwa na maneno binafsi, jambo ambalo huenda likawa mbali kabisa na tao halisi la hisia. Kadiri ukubwa wa kikasha unavyoongezeka (data nyingi zaidi kwa kila kikasha), tao lililotabiriwa linakaribia tao halisi kwa uwezekano mkubwa kwa sababu:

Ikiwa kikasha x kinaeleza hisia zaidi (ukali wa juu wa hisia) kuliko kikasha y, basi x ina wastani wa juu wa alama ya uhusiano wa neno–hisia kuliko y.

Msamiati wa Kategoria dhidi ya Msamiati wenye Thamani Halisi: Kutumia msamiati wenye thamani halisi kunapata uwiano wa juu zaidi katika ukubwa wa vikasha, mbinu za kuchakata istilahi za OOV, na seti za data. Tofauti hiyo inaonekana wazi kwa ukubwa mdogo sana wa vikasha (kama vile 1 na 10) lakini inapungua hatua kwa hatua kwa ukubwa mkubwa zaidi wa vikasha. Viingizo kutoka kwa misamiati yenye thamani halisi hubeba taarifa za hisia zenye maelezo zaidi, na kuna uwezekano kwamba taarifa hii ya ziada inasaidia hasa wakati tao zinabainishwa kutoka kwa maandishi machache sana (kama ilivyo kwa vikasha vidogo).

Istilahi za OOV: Matokeo kwa mbinu mbili za kushughulikia OOV yalilingana (hakuna mshindi wa wazi).

p05-01.png

Kielelezo cha 1: Tao za Valensi: Uwiano wa Spearman na thamani za RMSE kati ya LexO na tao za dhahabu za seti za data za Kiingereza.

Majadiliano: Kwa programu nyingi za mitandao ya kijamii, mtu ana ufikiaji wa makumi ya maelfu, kama si mamilioni ya machapisho. Huko, ni jambo la kawaida kuwa na hatua za muda (vikasha) vinavyojumuisha maelfu ya visa. Hivyo, inashangaza kwamba hata kwa ukubwa mdogo wa vikasha vya mamia machache, mbinu rahisi ya msamiati inaweza kupata uwiano wa juu sana. Bila shaka, lengo si kwamba mbinu ya msamiati ni ya pekee kwa namna fulani, bali ni kwamba mkusanyiko wa taarifa unaweza kuzalisha kwa haraka sana tao za ubora wa juu, hata kama ishara za hisia binafsi zinazounda ni dhaifu kiasi.

## 5 Tao za ML: Tao za Hisia Zinazozalishwa kutokana na Kuhesabu Sentensi Zilizowekwa Lebo na ML

Sehemu hii inachunguza jinsi usahihi wa uwekaji lebo wa hisia katika kiwango cha kisa (kiwango cha sentensi au twiti) unavyoathiri ubora wa tao za hisia zinazozalishwa. Tulikabili hili kwa kuunda mfumo wa 'oracle', ambao una ufikiaji wa lebo za hisia za kisa za dhahabu.

Kuna vipimo kadhaa vya kutathmini uchambuzi wa hisia katika kiwango cha kisa kama vile usahihi, uwiano, au alama ya F. Hata hivyo, tunazingatia usahihi kwani ni metriki rahisi inayoeleweka kwa urahisi. Pembejeo kwa mfumo wa Oracle ni seti ya data ya maandishi (kwa ajili ya uwekaji lebo wa hisia) na kiwango cha usahihi (k.m., usahihi wa 90%) ili kufanyia uwekaji lebo wa hisia katika kiwango cha kisa. Kisha, mfumo hupitia kila kisa na kutabiri lebo sahihi ya hisia kwa uwezekano unaolingana na usahihi uliochaguliwa awali. Katika hali ambapo mfumo unaamua kuweka lebo isiyo sahihi, huchagua mojawapo ya lebo zisizo sahihi zinazowezekana kwa nasibu.

p06-01.png

Kielelezo 2: Tao za Valensi: Uwiano wa Spearman wa tao zilizozalishwa kwa kutumia Mfumo wa Oracle wa uainishaji wa valensi (OS) na tao za dhahabu za twiti za Kiingereza. OS (Usahihi): Usahihi katika uainishaji wa hisia katika kiwango cha kisa.

p06-02.png

Jedwali 3: Tao za Valensi: Uwiano wa Spearman kati ya tao zilizozalishwa kwa kutumia modeli za neva kwa uainishaji wa hisia katika kiwango cha kisa na tao za dhahabu za mitiririko ya twiti za Kiingereza.

Tunatumia Oracle kuzalisha lebo za hisia zinazohusu viwango mbalimbali vya usahihi, kwa seti ya data ileile. Kisha tunazalisha tao za hisia kama ilivyoelezwa katika sehemu iliyotangulia (kwa kuchukua wastani wa alama kwa kila kisa katika kikasha), na kutathmini tao zilizozalishwa kama hapo awali (kwa kubainisha uwiano na tao ya dhahabu). Mfumo huu wa Oracle unaturuhusu kuona jinsi mbinu ya kuweka lebo za hisia katika kiwango cha kisa inavyohitaji kuwa sahihi ili kupata viwango mbalimbali vya ubora wakati wa kuzalisha tao za hisia.

Kielelezo 2 kinaonyesha uwiano wa tao za valensi zilizozalishwa kwa kutumia Mfumo wa Oracle na tao za valensi za dhahabu zilizoundwa kutoka seti ya majaribio ya SemEval 2018 V-OC (ambayo ina lebo 7 zinazowezekana: -3 hadi 3). Tunaona kwamba, kama ilivyotarajiwa, Mifumo ya Oracle yenye usahihi wa kiwango cha kisa zaidi ya takriban msingi wa nasibu (14.3% kwa seti hii ya data) hupata uwiano chanya; ilhali zile zenye usahihi chini ya 14% hupata uwiano hasi. Kama inavyoonekana na matokeo ya sehemu iliyotangulia, uwiano huongezeka kwa kiasi kikubwa kadiri ukubwa wa vikasha unavyoongezeka. Hata kwa usahihi wa kiwango cha kisa cha 60%, uwiano unakaribia 1 kwenye ukubwa mkubwa wa vikasha. Kwa ujumla, tunaona tena tao za hisia za ubora wa juu zenye ukubwa wa vikasha vya visa mia chache tu.

Jedwali la 3 linaonyesha uwiano uliopatikana kwenye seti hiyo hiyo ya data wakati wa kutumia mifumo mbalimbali ya mtandao wa neva wa kina na yenye msingi wa Transformer. Ona kwamba mifumo ya hivi karibuni hupata uwiano karibu kamili kwenye ukubwa wa vikasha 200 na 300. Hata hivyo, kwa hali fulani ya matumizi, matokeo haya yanaweza kupatikana tu wakati mfumo wa ujifunzaji wa mashine unaweza kujifunza kutokana na data zoezi za kutosha maalum kwa uwanja (ambazo mara nyingi ni chache), nguvu ya kompyuta, na maarifa ya kufanya kazi na mifumo hii yanapatikana. Kwa matumizi ambapo mifumo rahisi, inayoweza kufasirika, ya gharama nafuu, na yenye alama ndogo ya kaboni inahitajika, mifumo yenye msingi wa leksika iliyoelezwa katika sehemu iliyotangulia, mara nyingi inafaa zaidi.

## 6 Tao za LexO: Tao za Hisia Zinazozalishwa kutoka Misamiati ya Hisia Iliyotafsiriwa

Kwa kuzingatia utendaji shindani wa mbinu ya Msamiati Pekee (LexO), na faida nyingi za mbinu ya LexO kama vile urahisi wake na uwezo wa kueleweka, sasa tunachunguza ikiwa tao za hisia za ubora wa juu zinaweza kuundwa kwa lugha zenye rasilimali chache kwa kutumia tafsiri za kiotomatiki za misamiati ya hisia ya Kiingereza. Hasa, tunatumia tafsiri za misamiati ya NRC kutoka Kiingereza hadi lugha inayolengwa na kufanya majaribio sawa kama yalivyoelezwa katika sehemu iliyotangulia. Tunachunguza pia ukubwa wa vikasha vya 400 na 500, kwani tunatarajia kuwa usahihi katika kiwango cha kisa utakuwa chini katika kesi ya msamiati uliotafsiriwa.

Tungependa kutambua kuwa tafsiri za kiotomatiki huenda zisipatikane kwa lugha nyingi zenye rasilimali chache sana. Kwa sasa, Google Translate ina uwezo wa kutafsiri katika takriban lugha 120.

p07-01.png

Jedwali la 4: Taarifa muhimu kuhusu seti za data za twiti zilizowekewa lebo za hisia za lugha za Kiafrika tunazotumia katika majaribio yetu. Idadi ya mifano inajumuisha seti ya mafunzo ya SemEval 2023 Task 12.

Hili linaweza kuonekana kuwa kubwa (na kwa hakika ni uboreshaji mkubwa kutoka muongo mmoja tu uliopita), lakini maelfu ya lugha bado yanabaki upande mwingine wa mgawanyiko wa kidijitali. Hivyo, hata kuhitaji tafsiri za maneno ni kikwazo kikubwa kwa lugha nyingi.

Tulizalisha na kutathmini tao za hisia katika lugha sita za Afrika: Kiamhara, Kihausa, Kiigbo, Kinyarwanda, Kiswahili, na Kiyoruba (kwa kutumia seti za data zilizoonyeshwa kwenye Jedwali 4). Hizi ni baadhi ya lugha za asili za Afrika zinazozungumzwa zaidi. Jedwali 6 katika Kiambatisho linawasilisha maelezo kuhusu kila moja, ikiwa ni pamoja na familia yao ya lugha na maeneo ya msingi ambako zinazungumzwa. Kumbuka kwamba lugha hizi zenyewe ni tofauti zikijumuisha familia tatu tofauti za lugha: Kiafroasia, Kibantu, na lugha za Kiniger-Kongo. Kiswahili, kinaathiriwa zaidi na lugha za Kihindi-Kiulaya kuliko Kihausa —takriban 40% ya msamiati wake umeundwa na maneno ya mkopo ya Kiarabu. Tunalinganisha matokeo ya lugha hizi na Kiarabu, lugha inayozungumzwa kwa kawaida Kaskazini mwa Afrika ambayo ina rasilimali kiasi zaidi kuliko lugha za asili za Afrika. Kiarabu bado kina rasilimali chache zaidi za NLP kuliko Kiingereza. Pia tunalinganisha matokeo yetu na Kihispania, ambacho kina rasilimali chache kuliko Kiingereza; na kinafanana zaidi na Kiingereza kuliko Kiarabu. Seti za data za Ar na Es zilizo na lebo za valensi zinazotumiwa zinaonyeshwa katika Jedwali 7 katika Kiambatisho. Uaminifu wa juu wa tao zilizotabiriwa na tao za dhahabu utafungua uwezekano wa utafiti katika saikolojia inayohusiana na hisia, sayansi ya afya, na humaniti za kidijitali kwa idadi kubwa ya lugha.

## 6.1 Tao ya Valensi: Kutumia Msamiati Uliotafsiriwa

Tuliendesha majaribio mbalimbali mapana katika Kiarabu, Kihispania, na lugha za Afrika kwa tofauti zote za vigezo zilizojadiliwa awali. Tulipata mwelekeo sawa wa vigezo vya utunzaji wa OOV na kiwango cha undani cha msamiati kwa lugha hizi kama kwa Kiingereza. Kwa hiyo, kwa ufupi, Kielelezo 3 kinaonyesha tu matokeo ya kutumia misamiati yenye thamani halisi (ambayo ilifanya vizuri zaidi kuliko misamiati ya alama za kategoria) na kupeana lebo NA kwa maneno ya OOV (ambayo ililinganishwa na njia ya 'kupeana alama isiyoegemea upande wowote'). Kielelezo 3 kinaonyesha matokeo ya kuzalisha tao za hisia kwa kutumia tafsiri za misamiati ya Kiingereza katika Kiarabu, Kihispania, na lugha za Afrika kwa seti za data za valensi zilizo na lebo za kategoria (k.m., V-OC na SemEval 2023) na zinazoendelea (k.m., V-Reg). Pia tunatoa matokeo ya Kiingereza kwenye seti za data zinazolingana kwa ulinganishaji rahisi.

Kwa Kiarabu na Kihispania (seti za data za V-OC na V-Reg): Uwiano huanza katika 0.40–0.50 katika kiwango cha kisa (ukubwa wa pipa 1), na kufikia 0.98–0.99 kuanzia ukubwa wa pipa 200 na kuendelea. Utendaji kwa kutumia tafsiri za misamiati ya Kiingereza unafanya vizuri kwa kushangaza. Katika ukubwa wa pipa 1 Kiingereza kinafanya vizuri zaidi kwa takriban pointi 10, hata hivyo tofauti hii inapotea haraka katika ukubwa wa pipa 50 na kuendelea.

Kwa maandishi ya lugha za Kiafrika (seti za data za SemEval 2023): Uwiano huanza katika viwango vya chini katika kiwango cha kisa, kuliko kwa Kiarabu na Kihispania. Katika ukubwa wa pipa 1, uwiano ni takriban 0.1–0.2 isipokuwa Kihausa katika 0.374. Kama ilivyoonekana awali, kwa kuongezeka kwa ukubwa wa pipa tunaweza kupata maboresho makubwa katika utendaji kwa kukusanya taarifa. Kwa ukubwa wa kipindi cha 200 na kuendelea, uwiano hufikia katikati ya 0.90, ambayo ni faida kubwa katika utendaji ikilinganishwa na kiwango cha kisa. Miongoni mwa lugha za Afrika, kwa ukubwa wa kikasha 1–50, tao za Hausa ndizo bora zaidi kwa mbali, zikifuatiwa na tao za Amharic; kisha tao za Igbo, Kinyarwanda, na Swahili zinafanya vizuri sawia; zikifuatiwa na Yoruba. Kwa ukubwa wa kikasha 100 na kuendelea, Hausa na Kinyarwanda zinakuwa zenye utendaji bora zaidi, zikifuatiwa na Igbo na Amharic zikifanya vizuri sawia, zikifuatiwa na Yoruba.

Majadiliano: Kutumia tafsiri za misamiati ya Kiingereza kunatuwezesha kuunda tao za hisia za ubora wa juu katika lugha za Afrika. Tofauti katika utendaji kati ya lugha za Afrika inaweza kuwa kwa sababu ya tofauti katika ubora wa tafsiri za kiotomatiki za misamiati ya hisia kati ya lugha na upatanifu tofauti baina ya wafafanuzi kwa lebo za hisia za kiwango cha kisa katika seti za data tofauti.

p08-01.png

Kielelezo 3: Tao za Valensi: Uwiano wa Spearman kati ya tao zilizozalishwa kwa kutumia msamiati wa hisia iliyotafsiriwa na tao dhahabu zilizoundwa kutoka kwa data ya majaribio iliyowekewa lebo kwa namna ya kategoria na endelevu katika Kiarabu, Kihispania, na lugha za Afrika. Matokeo ya Kiingereza yasiyotafsiriwa yanaonyeshwa kwa kulinganisha.

Ingawa matokeo ya Kiarabu na lugha za Afrika yako kwenye seti za data tofauti, ni jambo la kuvutia kulinganisha utendaji wa Kiarabu na lugha za Afrika kwa sababu tafsiri za Google za maneno katika msamiati kwenda Kiarabu zinatarajiwa kuwa na ubora wa juu kuliko zile za lugha za Afrika (kutokana na kiasi kikubwa zaidi cha maandishi sambamba ya Kiingereza–Kiarabu). Kwa ujumla, inavutia kutambua kwamba mbinu ya tafsiri inaunda tao bora zaidi wakati lugha lengwa iko karibu zaidi na lugha chanzo (k.m., Kiingereza hadi Kihispania). Hata hivyo, hata kwa lugha za mbali, utendaji unaweza kuboreshwa kwa kuongeza ukubwa wa kikasha (k.m., baadhi ya lugha za Afrika). Bila shaka, kuongeza ukubwa wa kikasha kunamaanisha kiwango cha undani cha chini, lakini katika hali nyingi za matumizi, na kwa kuchora mienendo mipana, inafaa kukusanya mia au elfu za visa katika kikasha kila mmoja, na kusababisha makisio ya kuaminika zaidi kuhusu mienendo ya hisia kwa muda.

## 7 Ubora wa tao chini ya vimo vya hisia zinazotofautiana na ukali wa vilele

Vipengele vya jinsi hisia hubadilika katika vikasha pia huathiri ubora wa tao zinazozalishwa. Kwa mfano, kwa ongezeko au kushuka fulani kwa hisia, ikiwa mabadiliko ya nguvu ya hisia ni madogo sana kwa ukubwa (kimo kidogo) au hutokea kwa muda mfupi sana (ukali wa vilele mkubwa), basi njia ya kiotomatiki inaweza kushindwa kutambua ongezeko/kushuka huko. Tutarejelea tao zenye mabadiliko mengi ya hisia kama zenye mwendo zaidi kuliko zile zenye mabadiliko ya hisia ya taratibu na ya muda mrefu.

Kumbuka kwamba katika Sehemu ya 4 tulitumia mitiririko ya maandishi iliyopangwa kwa alama za dhahabu zinazoongezeka. Sasa, ili kupima uthabiti wa njia ya LexO, wakati wa kushughulikia mabadiliko ya hisia yenye mwendo, tuliunda mitiririko mipya ya maandishi kwa kupanga upya twiti katika seti za data zilizotambulishwa hisia kwa njia za nasibu zaidi na za kusisimua. Tuliunda mitiririko hii ya maandishi yenye mabadiliko kwa kuchukua sampuli za twiti kutoka seti ya data iliyochaguliwa kwa kurudisha hadi vilele 200 na mabonde 200 ya kimo na ukali wa vilele mbalimbali yalipopatikana. Tao la dhahabu kisha linasawazishwa kama hapo awali. Tutarejelea mkondo huu mpya wa maandishi unaozalishwa kutoka kwa seti ya data kama [dataset_name]-dynamic, na tao za dhahabu zilizoundwa kwa mchakato huu kama tao za dhahabu zinazobadilika.

Mstari wa dhahabu katika Kielelezo 4 unaonyesha sehemu ya mwanzo ya tao la dhahabu la valensi lililozalishwa kutoka kwa seti ya data ya SemEval 2018 (V-Reg) (ukubwa wa kikasha = 100). Angalia kwamba baadhi ya vilele ni vidogo kiasi katika kimo ilhali vingine ni vikubwa kuliko mikengeuko miwili ya kawaida. Pia, baadhi ya mabadiliko ya hisia hutokea katika upana mkubwa zaidi wa data (mhimili wa x) ilhali mengine yanaonyesha mabadiliko makubwa ya hisia na kurudi katika muda mfupi.

Kisha tukazalisha tao lililotabiriwa kwa seti hii ya data kwa kutumia mbinu ya LexO, msamiati wa NRC VAD, na kwa kupuuza maneno ambayo hayakupatikana katika msamiati wakati wa kuamua alama za kikasha. Mstari wa kijani katika Kielelezo 4 unaonyesha sehemu ya mwanzo ya tao la dhahabu la valensi wakati wa kutumia dirisha linalotembea lenye ukubwa wa kikasha 100. Angalia kwamba mstari wa kijani unafuatilia mstari wa dhahabu kwa ukaribu kabisa. Pia kuna nyakati ambapo inapita kupita kiasi au inashindwa kufikia tao la dhahabu. Kielelezo 4 kinaonyesha tao za dhahabu na zilizotabiriwa kwa seti ya data ya Kihausa (ukubwa wa kikasha = 300). Angalia kwamba hapa tao iliyotabiriwa bado inafuata tao la dhahabu kwa karibu (lakini kama ilivyotarajiwa, si kwa karibu kama a.)

p09-01.png

Kielelezo cha 4: Tao zinazobadilika na zilizotabiriwa kwa Kiingereza (a) na Kihausa (b) kwa kutumia mbinu ya LexO.

Katika majaribio ya kubadilisha ukubwa wa kikasha, tao zilizotabiriwa hupata uwiano wa juu (zaidi ya 0.9) na ukubwa wa kikasha wa 100 (na zaidi), hata kwa mkondo wa maandishi unaobadilika. Hata hivyo, alama hizi ni (kama ilivyotarajiwa) chini kila mara kuliko zile zilizoonekana kwa mkondo wa maandishi usiobadilika unaolingana. Kumbuka kwamba tofauti katika alama inaonekana zaidi kwa ukubwa mdogo wa kikasha kuliko kwa ukubwa mkubwa. Kwa hiyo, katika hali zenye kiasi kidogo cha data kwa kila kikasha, matumizi ya busara ya vigezo vilivyoelezwa katika Sehemu ya 4 (k.m., kutibu OOV kama zisizo na upande, kutumia misamiati yenye thamani halisi, n.k.) yanaweza kuwa na ushawishi mkubwa kwenye ubora wa tao. Kwa ujumla, hata hivyo, matokeo haya yanaonyesha kuwa mbinu ya LexO inafanya kazi vizuri hata katika hali ya mabadiliko ya hisia yenye nguvu sana.

## 8 Maelezo ya Kuhitimisha

Kazi hii ilitoa mchango katika mielekeo miwili mipana: Kwanza, tulionyesha jinsi mbinu za kutabiri tao za hisia zinavyoweza kutathminiwa, na tukaitumia kutathmini kwa utaratibu na kwa kiidadi mbinu za Msamiati Pekee na za ujifunzaji wa mashine. Pili, tulionyesha kuwa kutumia tafsiri za misamiati ya Kiingereza katika lugha inayolengwa kunaweza kuzalisha tao za hisia za ubora wa juu, hata kwa lugha ambazo ni tofauti sana na Kiingereza.

Mbinu zote za ML na LexO zilitengeneza tao za hisia za ubora wa juu wakati wa kutumia ukubwa wa kikasha 50 na zaidi (kwa mfano, kwa ukubwa wa kikasha 100: kupata uwiano na tao za thamani za dhahabu unaozidi 0.98). Mbinu za ML zinaweza kupata uwiano wa juu zaidi kwa ukubwa mdogo sana wa kikasha (<50). Hata hivyo, kwa wingi wa data za kimaandishi zinazopatikana kutoka mitandao ya kijamii, kwa matumizi mengi ambapo mtu anajumlisha mamia au maelfu ya visa katika kila kikasha, faida za mbinu za ML katika suala la alama za uwiano ni ndogo sana.

Katika majaribio ya kati ya lugha, tulitengeneza tao za hisia kutoka kwa maandishi katika lugha sita za asili za Afrika, pamoja na Kiarabu na Kihispania. Kwa zote, tao zilipata uwiano wa juu wakati ukubwa wa kikasha (kiwango cha ujumlishaji) ulipowekwa kuwa angalau mamia machache ya visa. Uwiano kati ya tao za hisia zilizotabiriwa na tao za hisia halisi kwa ujumla ulikuwa wa juu zaidi wakati lugha lengwa ilipokuwa karibu zaidi na Kiingereza.

Katika sehemu ya mwisho ya makala, tulichunguza jinsi data iliyopo na kiwango cha undani kinachotakiwa cha tao za hisia kunavyoingiliana na utendaji kwa amplitudi mbalimbali za tao na ukali wa vilele vya tao. Tulionyesha kuwa mbinu ya LexO inafanya kazi vizuri hata katika hali ya mabadiliko ya hisia yenye nguvu kubwa. Hata hivyo, kwa saizi ndogo za kikasha, tao iliyotabiriwa inaweza kuzidi kwa kiasi kikubwa au kutokamata kikamilifu kilele au bonde la dhahabu.

Kwa jumla, tulifanya majaribio na seti 18 za data zilizotambulishwa hisia kutoka lugha 9, hivyo hitimisho lililofikiwa ni thabiti kiasi. Matokeo kwenye seti za data binafsi pia yanaweka viashiria muhimu; muhimu kwa watendaji kwa kukadiria ubora wa tao chini ya mipangilio mbalimbali. Mwishowe, kwa kuwa kazi hii inaonyesha kuwa mbinu rahisi za leksika pekee zinazalisha tao sahihi, watendaji kutoka nyanja zote, wale wanaofanya kazi katika lugha zenye rasilimali chache, wale wanaopenda ufasirikaji, au wale wasio na rasilimali za kupeleka modeli za neva, wanaweza kwa urahisi kuzalisha tao za ubora wa juu kwa data zao.

## 9 Mapungufu

Ni changamoto kubainisha tao halisi ya hisia ya mkondo wa maandishi au hadithi kupitia ufafanuzi wa data. Hii ni kwa sababu kwa kawaida ufafanuzi wa data hufanywa kwenye vipande vidogo vya maandishi kama vile sentensi au aya. Ni vigumu kwa watu kusoma kiwango kikubwa cha maandishi, tuseme kutoka riwaya, na kutoa ufafanuzi thabiti wa jinsi hisia zilivyobadilika kadri maandishi yalivyoendelea kutoka mwanzo hadi mwisho. Katika muktadha wa twiti, kuchukua wastani wa alama za hisia za sentensi binafsi ni chaguo la busara (kama tulivyofanya hapa); hata hivyo, hilo linaweza kutonasa hisia halisi wakati wa kushughulikia vipande vikubwa vya maandishi vilivyoandikwa na mtu yuleyule, kwa mfano, tao za hisia za hadithi katika riwaya. Tunatarajia kazi za baadaye zitabainisha jinsi ya kuunda tao za dhahabu katika hali kama hizo, na jinsi tao hizo zinavyotofautiana na tao zilizoundwa kwa kuchukua wastani wa alama za sentensi binafsi.

Kuunda misamiati ya hisia kutoka kwa ufafanuzi wa binadamu wa alama za hisia huchukua muda na rasilimali. Hivyo, rasilimali hizi zinapatikana kwa lugha chache tu. Kama mbinu inayowezekana wakati huo huo, tunatumia tafsiri za kiotomatiki za misamiati ya hisia kutoka Kiingereza hadi lugha lengwa inayotakikana ili kuzalisha tao za hisia katika lugha mbalimbali. Ingawa mbinu hii inazalisha tao za hisia zenye usahihi wa juu, kuna mambo kadhaa ya kuzingatia: lugha na tamaduni tofauti zinaeleza hisia kwa njia tofauti, kunaweza kuwa na mapengo ya msamiati miongoni mwa lugha, na sifa na maana vinaweza kupotea katika tafsiri. Kwa hivyo, mtu anaweza kutarajia kwamba kutumia msamiati uliochambuliwa na binadamu kunaweza kupelekea ubora wa juu wa tao za hisia.

## 10 Maadili

Maslahi yetu ya utafiti ni kuchunguza hisia katika kiwango cha jumla/kikundi. Hii ina matumizi katika kuamua sera za umma (kwa mfano, mipango ya kukabiliana na janga) na biashara (kuelewa mitazamo kuhusu bidhaa). Hata hivyo, hisia ni tata, za kibinafsi, na ni muhimu kwa uzoefu wa mtu binafsi. Zaidi ya hayo, kila mtu anaeleza hisia kwa njia tofauti kupitia lugha, jambo ambalo husababisha kiasi kikubwa cha tofauti. Kwa hivyo, mazingatio kadhaa ya kimaadili yanapaswa kuzingatiwa wakati wa kufanya uchambuzi wowote wa kimaandishi wa hisia (Mohammad, 2022, 2020). Yale ambayo tungependa hasa kuyaangazia yameorodheshwa hapa chini:

Kazi yetu ya kuchunguza matumizi ya maneno ya hisia haipaswi kufasiriwa kama kugundua jinsi watu wanavyohisi; badala yake, tunatoa makisio juu ya hisia zinazowasilishwa na watumiaji kupitia lugha wanayotumia.

Lugha inayotumika katika usemi inaweza kuwasilisha taarifa kuhusu hali ya kihisia (au hali ya kihisia inayochukuliwa) ya mzungumzaji, msikilizaji, au mtu fulani aliyetajwa katika usemi huo. Hata hivyo, haitoshi kwa ajili ya kubainisha kwa usahihi hali zao zozote za kihisia za muda mfupi. Kufasiri hali halisi ya kihisia ya muda mfupi ya mtu binafsi kunahitaji muktadha wa nje ya lugha na maarifa ya ulimwengu. Hata wakati huo, mtu anaweza kukosea kwa urahisi.

Makisio tunayotoa katika makala haya yanategemea mienendo ya jumla katika idadi kubwa ya watu. Hatutoi hitimisho kuhusu watu binafsi maalum au hali za kihisia za muda mfupi.

## Shukrani

Asante kwa Krishnapriya Vishnubhotla kwa msimbo-msingi wa Emotion Dynamics, ambao uliweka msingi wa kukokotoa alama za wastani za hisia kwa visa. Utafiti huu uliungwa mkono na NSERC, Muungano wa Utafiti wa Dijitali wa Kanada (alliancecan.ca), Alberta Innovates, na DeepMind. Mradi huu wa utafiti unafadhiliwa na Taasisi ya Utafiti ya Bavaria ya Mabadiliko ya Dijitali (bidt), taasisi ya Chuo cha Sayansi na Humaniti cha Bavaria. Mwandishi anachukua jukumu la maudhui ya chapisho hili.

## Maelezo

∗ Kazi iliyofanyika wakati wa kuwepo katika Chuo Kikuu cha Alberta na mazoezi ya kazi na Baraza la Utafiti la Kitaifa la Kanada.

1 Istilahi: Mwelekeo wa chanya–hasi (au raha–kero) umekuwa lengo la utafiti kwa muda mrefu, hasa katika saikolojia. Wanairejelea kipimo hiki kama valensi. Hata hivyo, kazi ya awali ya NLP katika eneo hili ilitumia seti za data za mapitio ya bidhaa na filamu, na ikarejelea mwelekeo huo kama hisia — istilahi ambayo imedumu katika kazi za NLP zilizofuata.

2 http://saifmohammad.com/WebPages/NRC-Emotion-Lexicon.htm

3 Toa wastani kutoka kwenye alama na ugawanye kwa mkengeuko wa kawaida (tao basi huwa na wastani sifuri na variansi ya moja).

4 Mpangilio tofauti wa seti ya data fulani hutoa maumbo tofauti; hata hivyo, uhusiano wa Spearman kati ya tao za kiotomatiki na za dhahabu kwa seti hiyo ya data hubaki sawa.

5 Kwa mfano, katika seti ya data yenye visa 3K, unapotumia dirisha linalosonga lenye ukubwa wa kikasha 300, tao hiyo ina alama 2700.

6 http://saifmohammad.com/WebPages/nrc-vad.html

7 Kielelezo 5 (Kiambatisho) kinaonyesha matokeo yanayofanana ya Mfumo wa Oracle kwa seti nyingine za data.

8 Vifurushi vya NRC Emotion na VAD Lexicon vina tafsiri katika lugha zaidi ya 100.

9 https://www.pangea.global/blog/2018/07/19/10-most-popular-african-languages/

10 Uchaguzi wa sampuli kwa kurudisha uliruhusu matumizi tena ya data zenye lebo chache ili kuzalisha wimbi refu.

11 Kumbuka kuwa lengo letu si kutathmini nguvu ya utabiri wa mfumo kwenye data mpya zisizojulikana za majaribio. Kwa hilo mtu angelazimika kubainisha vizingiti kutoka kwa seti ya maendeleo, na kutumia modeli kwenye data ya majaribio isiyoonekana.

12 https://github.com/dteodore/EmotionArcs

## Marejeo

Cecilia Ovesdotter Alm and Richard Sproat. 2005. Emotional sequencing and development in fairy tales. In Proceedings of the First International Conference on Affective Computing and Intelligent Interaction, ACII'05, page 668–674, Berlin, Heidelberg. Springer-Verlag.

Atsushi Ashida, Masataka Tokumaru, and Tomoko Kojiri. 2021. Characters' emotion design support system for writing novels based on story arcs of target readers. Information and Technology in Education and Learning, 1:Reg–p005.

Sriharsh Bhyravajjula, Ujwal Narayan, and Manish Shrivastava. 2022. Marcus: An event-centric nlp pipeline that generates character arcs from narratives. In Text2Story@ECIR.

Munmun De Choudhury, Michael Gamon, Scott Counts, and Eric Horvitz. 2013. Predicting depression via social media. In Seventh international AAAI conference on weblogs and social media, pages 128–137.

Marco Del Vecchio, Alexander Kharlamov, Glenn Parry, and Ganna Pogrebna. 2018. The Data Science of Hollywood: Using Emotional Arcs of Movies to Drive Business Model Innovation in Entertainment Industries. arXiv e-prints, page arXiv:1807.02221.

Jacob Devlin, Ming-Wei Chang, Kenton Lee, and Kristina Toutanova. 2019. BERT: Pre-training of deep bidirectional transformers for language understanding. In Proceedings of the 2019 Conference of the North American Chapter of the Association for Computational Linguistics: Human Language Technologies, Volume 1 (Long and Short Papers), pages 4171–4186, Minneapolis, Minnesota. Association for Computational Linguistics.

Sharath Chandra Guntuku, Rachelle Schneider, Arthur Pelullo, Jami Young, Vivien Wong, Lyle Ungar, Daniel Polsky, Kevin G Volpp, and Raina Merchant. 2019. Studying expressions of loneliness in individuals using Twitter: an observational study. BMJ open, 9(11):e030355.

Will E. Hipson and Saif M. Mohammad. 2021. Emotion dynamics in movie dialogues. PLOS ONE, 16(9):1–19.

Alexander Hogenboom, Bas Heerschop, Flavius Frasincar, Uzay Kaymak, and Franciska de Jong. 2014. Multi-lingual support for lexicon-based sentiment analysis guided by semantics. Decision Support Systems, 62:43–53.

Tao Hu, Siqin Wang, Wei Luo, Mengxi Zhang, Xiao Huang, Yingwei Yan, Regina Liu, Kelly Ly, Viraj Kacker, Bing She, et al. 2021. Revealing public opinion towards covid-19 vaccines with twitter data in the united states: spatiotemporal perspective. Journal of Medical Internet Research, 23(9):e30854.

Evgeny Kim, Sebastian Padó, and Roman Klinger. 2017. Investigating the relationship between literary genres and emotional plot development. In Proceedings of the Joint SIGHUM Workshop on Computational Linguistics for Cultural Heritage, Social Sciences, Humanities and Literature, pages 17–26, Vancouver, Canada. Association for Computational Linguistics.

Yinhan Liu, Myle Ott, Naman Goyal, Jingfei Du, Mandar Joshi, Danqi Chen, Omer Levy, Mike Lewis, Luke Zettlemoyer, and Veselin Stoyanov. 2019. RoBERTa: A robustly optimized BERT pretraining approach.

Saif Mohammad. 2011. From once upon a time to happily ever after: Tracking emotions in novels and fairy tales. In Proceedings of the 5th ACL-HLT Workshop on Language Technology for Cultural Heritage, Social Sciences, and Humanities, pages 105–114, Portland, OR, USA. Association for Computational Linguistics.

Saif Mohammad. 2023. Best practices in the creation and use of emotion lexicons. In Findings of the Association for Computational Linguistics: EACL 2023, pages 1825–1836, Dubrovnik, Croatia. Association for Computational Linguistics.

Saif M. Mohammad. 2018. Obtaining reliable human ratings of valence, arousal, and dominance for 20,000 english words. In Proceedings of The Annual Conference of the Association for Computational Linguistics (ACL), Melbourne, Australia.

Saif M. Mohammad. 2020. Practical and ethical considerations in the effective use of emotion and sentiment lexicons.

Saif M. Mohammad. 2021. Sentiment analysis: Automatically detecting valence, emotions, and other affectual states from text. In Herb Meiselman, editor, Emotion Measurement (Second Edition). Elsevier.

Saif M. Mohammad. 2022. Ethics sheet for automatic emotion recognition and sentiment analysis. To Appear in Computational Linguistics.

Saif M. Mohammad, Felipe Bravo-Marquez, Mohammad Salameh, and Svetlana Kiritchenko. 2018. Semeval-2018 Task 1: Affect in tweets. In Proceedings of International Workshop on Semantic Evaluation (SemEval-2018), New Orleans, LA, USA.

Saif M. Mohammad, Mohammad Salameh, and Svetlana Kiritchenko. 2016. How translation alters sentiment. J. Artif. Int. Res., 55(1):95–130.

Saif M. Mohammad and Peter D. Turney. 2013. Crowdsourcing a word-emotion association lexicon. Computational Intelligence, 29(3):436–465.

Shamsuddeen Muhammad, Seid Yimam, Idris Abdulmumin, Ibrahim Ahmad, David Adelani, Sebastian Ruder, Nedjma Ousidhoum, Saminu Aliyu, Abinew Ayele, Meriem Beloucif, Bello Bello, and Saif M. Mohammad. 2023. SemEval 2023 task 12: Sentiment analysis for african languages (afrisenti-semeval). In Proceedings of the 17th International Workshop on Semantic Evaluation (SemEval-2023), Toronto, Canada.

Shamsuddeen Hassan Muhammad, David Adelani, Sebastian Ruder, Ibrahim Sa'id Ahmad, Idris Abdulmumin, Shehu Bello Bello, Monojit Choudhury, Chris Chinenye Emezue, Saheed Salahuddeen Abdullahi, Anuoluwapo Aremu, Alipio Jeorge, and Pavel Brazdil. 2022. Naijasenti: A nigerian twitter sentiment corpus for multilingual sentiment analysis. In Proceedings of the 13th Language Resources and Evaluation Conference, pages 590–602, Marseille, France. European Language Resources Association.

Emily Öhman. 2021. The validity of lexicon-based sentiment analysis in interdisciplinary research. In Proceedings of the Workshop on Natural Language Processing for Digital Humanities, pages 7–12, NIT Silchar, India. NLP Association of India (NLPAI).

Andrew J. Reagan, Lewis Mitchell, Dilan Kiley, Christopher M. Danforth, and Peter S. Dodds. 2016. The emotional arcs of stories are dominated by six basic shapes. EPJ Data Science, 5(1):1–12. Copyright - EPJ Data Science is a copyright of Springer, 2016; Last updated - 2017-02-06.

Sara Rosenthal, Alan Ritter, Preslav Nakov, and Veselin Stoyanov. 2014. SemEval-2014 task 9: Sentiment analysis in Twitter. In Proceedings of the 8th International Workshop on Semantic Evaluation (SemEval 2014), pages 73–80, Dublin, Ireland. Association for Computational Linguistics.

Richard Socher, Alex Perelygin, Jean Wu, Jason Chuang, Christopher D. Manning, Andrew Ng, and Christopher Potts. 2013. Recursive deep models for semantic compositionality over a sentiment treebank. In Proceedings of the 2013 Conference on Empirical Methods in Natural Language Processing, pages 1631–1642, Seattle, Washington, USA. Association for Computational Linguistics.

Swapna Somasundaran, Xianyang Chen, and Michael Flor. 2020. Emotion arcs of student narratives. In Proceedings of the First Joint Workshop on Narrative Understanding, Storylines, and Events, pages 97–107, Online. Association for Computational Linguistics.

Charles Spearman. 1987. The proof and measurement of association between two things. The American journal of psychology, 100(3/4):441–471.

Daniela Teodorescu, Tiffany Cheng, Alona Fyshe, and Saif M. Mohammad. 2023a. Language and mental health: Measures of emotion dynamics from text as linguistic biosocial markers. In The 2023 Conference on Empirical Methods in Natural Language Processing.

Daniela Teodorescu, Alona Fyshe, and Saif Mohammad. 2023b. Utterance emotion dynamics in children's poems: Emotional changes across age. In Proceedings of the 13th Workshop on Computational Approaches to Subjectivity, Sentiment, & Social Media Analysis, pages 401–415, Toronto, Canada. Association for Computational Linguistics.

Krishnapriya Vishnubhotla and Saif M. Mohammad. 2022. Tweet emotion dynamics: Emotion word usage in tweets from us and canada. In Proceedings of the Thirteenth International Conference on Language Resources and Evaluation (LREC 2022), Marseille, France.

Zhilin Yang, Zihang Dai, Yiming Yang, Jaime Carbonell, Russ R Salakhutdinov, and Quoc V Le. 2019. Xlnet: Generalized autoregressive pretraining for language understanding. In Advances in Neural Information Processing Systems, volume 32. Curran Associates, Inc.

Seid Muhie Yimam, Hizkiel Mitiku Alemayehu, Abinew Ayele, and Chris Biemann. 2020. Exploring Amharic sentiment analysis from social media texts: Building annotation tools and classification models. In Proceedings of the 28th International Conference on Computational Linguistics, pages 1048–1060, Barcelona, Spain (Online). International Committee on Computational Linguistics.

## KIAMBATISHO

## Mbinu za LexO dhidi ya ML za Kuweka Lebo za Hisia

Katika Jedwali la 5 tunaonyesha sifa za mbinu za Msamiati Pekee (LexO) na Ujifunzaji wa Mashine (ML) za kuweka lebo za hisia kwenye visa.

## B Athari ya Kutumia Msamiati kwa Uteuzi

Misamiati ya hisia iliyowekwa lebo kwa kipimo endelevu inajumuisha maneno ambayo yanaweza kuhusishwa kwa upole sana na kategoria au mwelekeo wa hisia. Inawezekana kwamba maingizo yenye uhusiano wa hisia wa chini sana yanaweza kwa kweli kupotosha mfumo, na kusababisha tao duni za hisia. Kwa hivyo pia tulichunguza ubora wa tao za hisia kwa kuzizalisha tu kutoka kwa istilahi zenye alama ya uhusiano wa hisia kubwa kuliko kizingiti kilichochaguliwa awali; hivyo kutumia maingizo ya msamiati kwa uteuzi zaidi. Tulibadilisha kizingiti kwa utaratibu ili kuchunguza ni mifumo gani ya kizingiti inayoongoza kwenye tao bora katika seti za data za majaribio ya hisia.

Kwa ujumla, tuliona kwamba valensi inanufaika kwa kujumuisha istilahi zote, hata maneno ya hisia yenye uhusiano wa chini, kwani kizingiti bora katika seti za data zenye lebo za kiwango endelevu na za kategoria ni 0 isipokuwa vighairi vichache muhimu (SemEval 2014 LiveJournal, SemEval 2014 tweets, na V-OC). Kwa ujumla, kujumuisha tu istilahi zenye alama za hisia zaidi ya 0.33 hadi 0.5 kunaboresha ubora wa tao za hisia.

## C Athari ya Ubora wa Uwekaji Lebo wa Hisia katika Kiwango cha Kisa kwenye Tao za Hisia

Kielelezo 5 kinaonyesha matokeo ya Mfumo wa Oracle kwenye seti za data za SemEval 2014 zilizowekwa lebo kwa namna ya kategoria. Tunaona mifumo sawa na ile iliyojadiliwa katika makala kwa seti ya data ya SemEval 2018 V-OC. (Kumbuka kwamba msingi wa kubahatisha nasibu katika kiwango cha kisa unategemea idadi ya lebo za kategoria; kwa hivyo, Usahihi wa chini wa Mfumo wa Oracle ambapo uwiano chanya na tao za dhahabu huonekana ni tofauti katika seti za data.)

p13-01.png

Jedwali 5: Sifa za mbinu za Msamiati Pekee (LexO) na Ujifunzaji wa Mashine (ML).

## D Lugha za Afrika

Taarifa kuhusu lugha za Afrika zilizotumika katika utafiti wetu zimeonyeshwa katika Jedwali 6.

## E Seti za Data Zilizowekwa Lebo za Hisia

Katika Jedwali 7, tumeonyesha visa vilivyo na lebo za hisia kwa lugha za Kiarabu na Kihispania.

## F Msimbo na Rasilimali

Msimbo na rasilimali zilizotumika zinapatikana bure kwenye ukurasa wa nyumbani wa mradi. Msimbo huo unaruhusu uzalishaji rahisi wa tao za hisia za ubora wa juu kwa mkondo wa maandishi uliotolewa (hasa muhimu kwa wale walio nje ya sayansi ya kompyuta).

p14-01.png

Kielelezo 5: Tao za Valensi: Uhusiano wa Spearman wa tao zilizozalishwa kwa kutumia Mfumo wa Oracle wa uainishaji wa hisia na tao za dhahabu. Kumbuka: 'OS (Usahihi)' inarejelea usahihi wa Mfumo wa Oracle kwenye uainishaji wa hisia katika kiwango cha kisa.

p14-02.png

Jedwali 6: Lugha asilia za Afrika zilizojumuishwa katika utafiti wetu.

p14-03.png

Jedwali 7: Taarifa muhimu zinazohusu seti za data za twiti zenye lebo za hisia za Kiarabu (Ar) na Kihispania (Es) tunazotumia katika majaribio yetu. #Instances inajumuisha seti za mafunzo, maendeleo, na majaribio kwa SemEval 2018 Task 1.
