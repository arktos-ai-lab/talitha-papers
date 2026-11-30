> Machine translation (sw) of "Multilingual Data from the Agricultural Domain: Presenting the NWU-Pula/Imvula Corpora" by Tanja Gaustad, Cindy McKellar, Martin J. Puttkammer, https://upjournals.up.ac.za/index.php/dhasa/article/view/6739, licensed Creative Commons Attribution-ShareAlike 4.0 International (https://creativecommons.org/licenses/by-sa/4.0/). Translation by Ernst van Gassen (Arktos AI Lab), made with open models (fix-deepseek-v4-pro, glossary, madlad-7b, qwen3.6-27b, rescue-deepseek-v4-pro); checked against the original by automated review, and sentences with errors were replaced by another open-model translation; not reviewed by a human; changes were made.

## Data za Lugha Nyingi kutoka Kikoa cha Kilimo: Kuwasilisha Korasi za NWU-Pula/Imvula

Tanja Gaustad, Cindy McKellar, Martin J. Puttkammer

**Taasisi**  
Tanja Gaustad and Cindy McKellar and Martin J. Puttkammer  
Centre for Text Technology (CTexT)  
North-West University  
Potchefstroom, South Africa  


## Muhtasari

Makala hii inawasilisha korasi mpya za lugha nyingi kutoka kikoa cha kilimo kwa Lugha saba za Afrika Kusini, yaani Kiafrikaans, Kiingereza, isiXhosa, isiZulu, Sesotho, Sesotho sa Leboa, na Setswana, kulingana na jarida la Pula/Imvula. Baada ya uchakataji wa awali, data imegawanywa katika sentensi, kugawanywa katika tokeni, kulematizwa na kuwekewa maelezo ya aina za maneno kiotomatiki kwa kutumia huduma zinazopatikana katika https://v-ctx-lnx7.nwu.ac.za/. Rasilimali za mwisho zinazojumuisha kati ya tokeni 774k na 1,38M kwa lugha zimejumuishwa kwenye jukwaa la korasi la Corpus Cooperative katika Chuo Kikuu cha North-West (COCO@NWU) kwenye https://coco.nwu.ac.za/ kama korasi zinazotafutika. Kwa kuongezea, data inaweza kupatikana kama faili za maandishi kwa madhumuni ya utafiti kwa ombi. Ili kuangazia thamani ya ukusanyaji huu wa data mahususi wa kikoa cha kilimo kuhusiana na data ya jumla zaidi, tunajumuisha pia baadhi ya takwimu zinazotegemea korasi na ulinganisho na utafiti wa awali.

## 1 Utangulizi

Kama ilivyokwisha elezwa na Hanks (2000), matumizi ya lugha hutegemea kikoa. Kwa mfano, leksikografia (Drouin, 2004), kujifunza lugha (Barrière, 2009) na tafsiri ya mashine (van Noord et al., 2022) yanafaidika sana na korasi maalum za uwanja. Seti za data za kikoa mahususi ni mkusanyiko wa data uliobinafsishwa kwa ajili ya uwanja au matumizi fulani. Seti hizi za data zinazingatia aina tofauti za maudhui, habari, muundo, au matumizi yanayohusiana na uwanja fulani, kama vile afya, fedha, au—katika kesi yetu—kilimo. Kwa mfano, seti ya data ya kifedha inaweza kuwa na rekodi za miamala zilizowekwa alama kwa ajili ya ulaghai, au seti ya data ya maswali na majibu inaweza kuwa na data iliyorekebishwa kwa ajili ya rekodi za matibabu na utambuzi uliounganishwa. Tofauti na seti za data za madhumuni ya jumla, seti za data za kikoa mahususi hushughulikia matatizo maalumu: Thamani yake iko katika kunasa mifumo ya ulimwengu halisi ambayo inahusiana na uwanja fulani na ambayo haitapatikana katika data ya jumla, hivyo kuwezesha modeli kutekeleza kazi mahususi kwa uwanja huo kwa usahihi wa juu zaidi.

Kwa sasa, katika enzi ya Large Language Models (LLMs), kuna utegemezi wa kiasi kikubwa cha data ya jumla isiyo sawa kwa kudhani kimyakimya kwamba vikoa tofauti vitafunikwa kutokana na wingi mkubwa tu. Hata hivyo, kwa lugha zenye data ndogo, ufikivu wa maeneo tofauti utakuwa kwa ujumla (sana) chini. Kwa kuwa lugha nyingi za Afrika Kusini zinaonekana kuwa na rasilimali chache, korasi maalum za kikoa zinaweza kwa matumaini kuongeza thamani katika kukuza suluhisho za ujifunzaji wa mashine na AI, kwa mfano kwa uboreshaji modeli wa LLMs, katika maeneo muhimu kwa maisha ya kila siku.

Eneo moja kama hilo ni kilimo: Maisha ya mabilioni ya watu duniani kote yanategemea kilimo na suluhu zinazowezeshwa na AI zinaonyesha ahadi ya kuchangia suluhu zinazolenga kufikia malengo ya maendeleo endelevu (tazama https://sdgs.un.org/goals). Hata hivyo, mara nyingi mafunzo au taarifa muhimu hazipatikani katika lugha ya asili ya wakulima na kwa hiyo haziwafikii wafanyakazi. Tukiwa na korasi ya lugha nyingi iliyotolewa katika makala haya, tunatumaini kuchanga rasilimali mpya yenye thamani kwa ajili ya maendeleo ya vifaa vinavyokusudiwa kilimo.

Sehemu iliyobaki ya makala imeundwa kama ifuatavyo: Baada ya maelezo ya usuli kuhusu utafiti wa kikoa maalum kwa mazingira yenye rasilimali chache katika sehemu ya 2, tunajadili data chanzi iliyotumika (sehemu ya 3) pamoja na uchakataji wa awali na ufafanuzi wa kiotomatiki uliotumika (sehemu ya 4). Kisha tunaeleza mahali ambapo korasi zinaweza kupatikana (sehemu ya 5), ikifuatiwa na takwimu za kimsingi za korasi na ulinganisho wa leksika ili kumpa msomaji wazo bora la thamani ya data hii ya kikoa cha kilimo ikilinganishwa na data ya jumla zaidi (sehemu ya 6). Tunamalizia kwa hitimisho (sehemu ya 7) na vikwazo.

## 2 Usuli

Moja ya malengo ya mpango wa UNESCO wa "Language Technologies for All" (LT4All) ni kuendeleza teknolojia za lugha ili (kusaidia) kuhifadhi urithi wa lugha na kukuza wingilugha. Kijenzi cha lazima cha kufikia lengo hili ni korasi za lugha kwani ni muhimu kwa utafiti wa lugha, ujifunzaji wa lugha, na utengenezaji wa teknolojia za lugha.

Likirejea baadhi ya malengo ya LT4All, makala nyeupe ya hivi karibuni ya Pava et al. (2025) inatilia maanani changamoto na mbinu za kusitawisha LLM kwa lugha zenye rasilimali chache. Lugha hizi zinakabiliwa na vikwazo kutokana na uhaba wa data na pia data ambayo haiwakilishi muktadha wa kijamii na kitamaduni. Mojawapo ya mapendekezo ya makala hiyo ni kuwekeza katika utafiti unaoongeza upatikanaji na ubora wa data za lugha zenye rasilimali chache. Tunaamini kwamba hii inajumuisha data maalum ya kikoa.

Hivi karibuni, uchunguzi kuhusu matumizi ya data maalum ya kikoa umekuwa maarufu. Kwa mfano, Edwards et al. (2020) wanaonyesha kwamba kutumia data maalum ya kikoa isiyo na lebo katika uainishaji wa maandishi unaosimamiwa kunatoa matokeo imara zaidi kuliko mifano iliyofunzwa kwa data nyingi lakini ya jumla tu, kama vile BERT (Devlin et al., 2019), hata wakati BERT imefunzwa awali kwa data inayohusiana na kikoa.

Majaribio yaliyofanywa na Singh et al. (2022) pia yanaonyesha kwamba mifano iliyofunzwa kwa hoja fiche maalum za kikoa inazidi kwa kiasi kikubwa mifano ya jumla ya kikoa katika tathmini za kiotomatiki na za kibinadamu.

Tang na Yang (2024) wanachunguza ikiwa uundaji wa mifano ya upachikaji maalum ya kikoa ni muhimu na hata yenye manufaa, hasa kwa kikoa cha kifedha. Wanafikia hitimisho kwamba mifano ya madhumuni ya jumla inashindwa kunasa mifumo maalum ya kikoa ya kiisimu na ya semantiki ilhali kutumia data maalum ya kikoa kunatoa utendaji bora.

Faida kuu za AI mahususi kwa kikoa kulingana na data mahususi kwa kikoa ni kwamba inafaa zaidi kwa kazi, inategemeka zaidi, na inaweza kupanuliwa kwa urahisi zaidi. Upungufu mkubwa ni uwezo mdogo wa kubadilika wa mfumo mahususi kwa kikoa.

## 3 Data Chanzi na Lugha Zilizojumuishwa

Data iliyojumuishwa katika korasi zilizowasilishwa hapa inatokana na Pula/Imvula, jarida la Afrika Kusini linalolenga wakulima wanaoendelea na linalochapishwa na Grain SA. Lengo kuu la jarida ni kusaidia wakulima wanaoendelea kuwa wakulima wa kibiashara endelevu. Jarida linasambazwa kila mwezi na kwa sasa linapatikana kwa Kiingereza pekee. Hata hivyo, hadi Septemba 2024 lilichapishwa katika lugha tano (Kiingereza, isiXhosa, isiZulu, Sesotho, na Setswana), na hapo awali pia lilijumuisha Kiafrikana na Sesotho sa Leboa (ilikomeshwa kutokana na ukosefu wa ufadhili). Kituo cha Teknolojia ya Matini (CTexT) kina uhusiano wa kikazi wa muda mrefu na wahariri wa jarida na kimekuwa kikipokea na kuhifadhi nyaraka asili za MS Word tangu 2007.

Kwa korasi saba, tumeunganisha faili kutoka matoleo yaliyopatikana kati ya 2007 na 2024 kwa Kiingereza, isiXhosa, isiZulu, Sesotho, na Setswana, na kati ya 2007 na 2019 kwa Kiafrikana na Sesotho sa Leboa (angalia Jedwali 1).

## 4 Uchakataji wa Awali wa Data na Ufafanuzi wa Kiotomatiki

Ili kuandaa data iliyopokelewa awali kutoka kwa wahariri kwa ajili ya kutumika kama korasi, hatua za usindikaji wa awali pamoja na utenganishaji wa sentensi kiotomatiki, utenganishaji wa vipashio, ulemmatishaji na ufafanuzi kwa vitambulisho vya aina za maneno (POS) vilihitajika. Hatua hizi sasa zitaelezwa kwa undani zaidi.

## 4.1 kabla ya usindikaji

Katika hatua ya kwanza, data yote ilitolewa kutoka hati asili za MS Word hadi mafaili ya maandishi yaliyosimbwa kwa UTF-8. Ili kuhakikisha usahihi na ubora wa korasi zetu, maandishi yote yalipitishwa kisha kupitia kitambulisho cha lugha (Hocking, 2014; Puttkammer et al., 2018) ili kuhakikisha kuwa lugha sahihi ipo katika korasi husika kwa sababu hati za Afrika Kusini wakati mwingine zina lugha mchanganyiko. Data pia ilikaguliwa kwa matatizo ya usimbaji yaliyosababishwa na matumizi yasiyo sahihi ya alama za matamshi kwani hili mara nyingi ni tatizo linalopatikana katika maandishi ya Afrika Kusini. Mwishowe, baadhi ya vichwa vya Kiingereza vyenye maelekezo kwa wahariri na watafsiri wa jarida viliondolewa.

Kila faili katika korasi ina metadata inayoelezea chanzo cha data, lugha inayotumika pamoja na tarehe ya uchapishaji. Tazama Jedwali 1 kwa jumla ya idadi ya tokeni zilizomo katika data ya mwisho kwa kila lugha pamoja na Sehemu ya 6 kwa maelezo zaidi kuhusu data.

p03-01.png

Jedwali 1: Muhtasari wa data ya mwisho iliyojumuishwa katika NWU-Pula/Imvula Corpora, ikijumuisha idadi ya tokeni, idadi ya aina na uwiano wa aina-tokeni (TTR).

## 4.2 Ufafanuzi wa Kiotomatiki

Data zote zisizo za Kiingereza zimegawanywa kwa sentensi, kugawanywa kwa tokeni, kulematizwa na kufafanuliwa kwa taarifa za aina za maneno (POS) kiotomatiki kwa kutumia Huduma za Wavuti za CTexT NCHLT zinazopatikana katika https://v-ctx-lnx7.nwu.ac.za/. Maelezo ya kina ya teknolojia kuu zilizotumika pamoja na matokeo ya tathmini kwa isiXhosa na isiZulu yanaweza kupatikana katika (du Toit and Puttkammer, 2021).

Data ya Kiingereza imechakatwa kwa kutumia mchakato wa Stanza (Qi et al., 2020), pia ikitoa maandishi yaliyogawanywa kwa sentensi, kugawanywa kwa tokeni, kulematizwa na kuwekewa tagi za POS.

## 5 Upatikanaji wa Korasi

Ushirika wa Korasi katika Chuo Kikuu cha North-West (COCO@NWU) ni mpango wa Kitivo cha Sayansi za Binadamu cha Chuo Kikuu cha North-West (NWU). Lengo kubwa la mradi huo ni kuendeleza utafiti unaotegemea korasi, hasa katika taaluma za binadamu za kidijitali. Zaidi ya hayo, pia lina lengo la kufanya korasi zilizotengenezwa katika NWU ziwe wazi kwa watafiti na wanafunzi wote wa NWU, washirika wao, au watafiti nje ya NWU.

Korasi zinazopatikana kwenye jukwaa la COCO@NWU zimetengenezwa kwa kushirikiana na wasambazaji mbalimbali wa korasi, kama vile nyumba za uchapishaji, tovuti za habari, tovuti za blogu (za fasihi), maktaba, n.k. Kwa hivyo, korasi hizi zinaweza kutumika kwa madhumuni ya utafiti wa kitaaluma tu.

Mbali na korasi za Kiafrikaans ambazo tayari zinapatikana kwenye jukwaa hilo, data ya Pula/Imvula yenye lugha nyingi imeongezwa kama korasi inayoweza kutafutwa kwa kila lugha katika https://coco.nwu.ac.za/ ambapo watafiti wanaweza kufanya uchambuzi wa kiisimu-korasi na takwimu wa data hiyo. Jukwaa hili linajumuisha uwezekano wa kutafuta kwa kutumia maneno rahisi pamoja na maswali ya hali ya juu zaidi yanayotumia taarifa kuhusu maneno, POS, lemma, n.k., na inaruhusu uhamishaji wa matokeo ya maswali hayo. Kielelezo cha 1 kina picha ya skrini kama mfano wa jinsi jukwaa linavyoweza kutumika kwa maswali. Korasi pia zinaweza kupatikana kama faili za maandishi zilizosimbwa kwa UTF-8 kwa madhumuni ya utafiti kwa ombi.

## 6 Takwimu za Kijikorasi na za Leksikoni

Jedwali 1 lina muhtasari wa takwimu muhimu za korasi zilizowasilishwa zinazoelezea miaka ya data iliyojumuishwa, idadi ya tokeni, idadi ya aina na uwiano wa aina-tokeni unaohusishwa kwa kila lugha. Kama ilivyotarajiwa, uwiano wa aina-tokeni kwa isiXhosa na isiZulu, lugha mbili za Kinguni, ni wa juu zaidi kutokana na asili yao ya kiambishi-aglutinativi na mtindo wa uandishi wa kuunganisha maneno. Lugha tatu za Kisotho, Sesotho, Sesotho sa Leboa na Setswana, zote zina uwiano wa chini wa aina-tokeni kutokana na kuandikwa kwa mtindo wa kutenganisha maneno. Thamani ya juu ya Afrikaans ikilinganishwa na Kiingereza inatokana na matumizi yake mengi ya kuunganisha maneno.

Mnamo 2002, Prinsloo na de Schryver (2002) waliwasilisha chombo cha kupima kiwango cha uunganishaji/utenganishaji wa maneno wa lugha za Afrika Kusini. Wakijenga juu ya kazi hii, baadaye walipendekeza rula za kileksikografia zenye vipimo vingi kwa Lugha zote za Afrika Kusini, ambazo zilikuwa "zana za utabiri zilizolenga kuwasaidia waleksikografia wa Afrika Kusini katika uundaji wa kamusi zao za kitaifa" (Prinsloo na de Schryver, 2005). Rula hizi zilitumia korasi za kielektroniki zilizokuwepo wakati huo pamoja na data za kamusi, na lengo lake ni kusaidia kutabiri ni upi usambazaji wa viingilio vya kamusi kwa kila herufi unapaswa kuwa kwa lugha fulani. Kuangalia viingizo vya kamusi kwa Kiingereza, kwa mfano, ni dhahiri mara moja kwamba kuna viingizo vichache sana vinavyoanza na X, Y na Z kuliko viingizo vinavyoanza na S. Mgawanyo huo, bila shaka, ni tofauti kwa lugha tofauti. Waandishi waliweza kubaini kuwa sehemu zinazoitwa 'stretches', yaani sehemu zenye lemma zote zinazoanza na herufi A, kisha B, n.k. zinaweza kuigwa kutoka kwa korasi zinazopatikana kwa lugha inayohusika.

p04-01.png

Picha 1: Picha ya skrini ya jukwaa la COCO@NWU lenye matokeo ya utafutaji katika korasi ya isiZulu Pula/Imvula.

Ili kumpa msomaji wazo bora la maudhui muhimu ya data hii maalum ya kikoa cha kilimo kuhusiana na data za jumla zaidi (ingawa kutoka 2005 na kabla), tunalinganisha korasi za Pula/Imvula na vipimo hivi. Hii itasaidia kutambua tofauti yoyote kutoka kwa usambazaji unaotarajiwa, uwezekano wa kuonyesha maneno mapya, maneno ya mkopo au tofauti za herufi ambazo hazipo katika korasi za jumla zaidi zinazotumiwa na (Prinsloo na de Schryver, 2005).

Vielelezo 2 na 3 vinaonyesha mgawanyo wa stretches za Kiafrikana na Kiingereza ikilinganishwa na (Prinsloo na de Schryver, 2005). Kwa Kiafrikana, tunaona ongezeko la 7.55% katika 'D' pamoja na ongezeko la 3.43% katika 'I', zote zikielezewa na uwepo wa istilahi zinazohusiana na kilimo kama vile dier ('mnyama'), droog ('kavu'), droogte ('ukame'), insek ('mdudu'), inset ('mchango') katika data ya Pula/Imvula, wakati kwa mfano 'S' iko chini kwa 5.31% ikilinganishwa na data iliyotumiwa na (Prinsloo na de Schryver, 2005). Kwa Kiingereza, ni 'T' pekee inayoonyesha tofauti kubwa na ongezeko la 10.5%. Tukiangalia tokeni zinazoanza na 'T', tunapata istilahi kadhaa za kilimo kama vile ton, trekta au tillage zinazoeleza ongezeko hilo.

Kwa Mchoro 4, tulihesabu na kuonyesha tofauti kati ya vigezo vya (Prinsloo na de Schryver, 2005) na vya Pula/Imvula kwa lugha za Sesotho (ST), Sesotho sa Leboa (NSO) na Setswana (TN). Inavutia kutambua kwamba tofauti hizo zinafanana sana kwa lugha zote tatu, isipokuwa kwa 'G' ambapo tofauti ipo tu kwa Sesotho sa Leboa na Setswana (8.88% na 10.29% mtawalia) na kwa 'H' ambapo tofauti ipo tu kwa Sesotho (10.44%). Utokeaji wa juu zaidi wa 'G' katika data ya Sesotho sa Leboa na Setswana unaweza kuhusishwa na matumizi ya juu kuliko ilivyotarajiwa ya chembechembe, kwa mfano go ('kwenda/hiyo') ambayo pia ni neno lenye matumizi mengi zaidi katika korasi ya Setswana yenye matukio 95,725, ga ('mimi/hiyo/yeye') na gore ('ili'). Data ya Sesotho inaonyesha uchunguzi unaofanana na ho ('kwenda/hiyo') kama tokeni yenye matumizi mengi zaidi ikiwa inatokea mara 71,868, ikifuatiwa na ha ('mimi/hiyo/yeye') na hore ('ili'). Kwa kuunga mkono matokeo ya 'G' na 'H', ongezeko la 'T' linatokana hasa na marudio ya juu ya tse/tše (hii) na tla (itakuwa/kitafanya). Matumizi ya juu ya chembechembe yanaweza kuhusishwa na asili ya kielimu ya korasi.

Tofauti kubwa katika 'K', 'L' na 'Y' zinaweza kuelezewa na matumizi ya msamiati maalumu kama vile khemikale ('kemikali'), kgwedi ('mwezi'), kgwebo ('biashara'), laola ('simamia'), laodi (umbo la lemma la molaodi/balaodi 'meneja/meneja') au maneno ya mkopo mahususi ya kilimo kama vile yunite ('kitengo') au yield ('mavuno'). Kushuka kunakoonekana kwa lemma zinazoanza na 'M' kuna uwezekano mkubwa kusababishwa na ufutaji wa viambishi awali vya ngeli mo-, ma-, na me- (vinavyotumika katika ngeli 5 tofauti) wakati wa ulemmatishaji.

Wakati wa kuchunguza grafu za data ya isiXhosa (XH) na isiZulu (ZU) ya Pula/Imvula katika Kielelezo 5, tofauti ikilinganishwa na rula zinafanana kwa kiasi kikubwa kwa lugha hizo mbili. Tofauti kubwa zaidi ziko kwenye 'F', 'K', 'L' na 'U'. Tukiangalia mifano kutoka herufi hizi nne, tunapata kwamba mkengeuko mkubwa unatokana na sababu mbili. Kwa upande mmoja, maneno yanayohusiana na kilimo, ujifunzaji au washirika wa kibiashara yameenea, k.m. fama ('shamba'), fundo/a ('soma/jifunza'), khemikali ('kemikali'), khiqiza/o ('zalisha/bidhaa'), kg ('kilogramu'), USA, au Ukraine. Kwa upande mwingine, kama ilivyo kwa lugha za Kisotho zilizojadiliwa hapo juu, data ina chembe nyingi zinazotumika katika maelekezo: lokho/u ('hizi/huu'), le/o ('hii/hii'), ukuthi ('kwamba'), au ukuze ('ili'). Chembe hizi pamoja na maumbo ya lemma ya 'mkulima' na 'mazao' (limi na limo) pia zinaelezea tofauti kubwa zaidi kwa isiZulu kwa 'L'.

p05-01.png

Kielelezo 2: Grafu inayoonyesha usambazaji wa vipindi kwa Kiafrikana katika Pula/Imvula ikilinganishwa na rula katika (Prinsloo na de Schryver, 2005).

p05-02.png

Picha 4: Ramani inayoonyesha tofauti (zilizokadiriwa) katika usambazaji wa Sesotho, Sesotho sa Leboa na Setswana katika korasi za Pula/Imvula.

p05-03.png

Kielelezo 3: Grafu inayoonyesha usambazaji wa vipindi kwa Kiingereza katika Pula/Imvula ikilinganishwa na rula katika (Prinsloo na de Schryver, 2005).

Mbali na rula za kileksikografia, tunatumia AntConc (Anthony, 2025) kutambua maneno yanayoweza kutumika katika uwanja maalumu kutoka kwa korasi za Pula/Imvula kulingana na umuhimu uliokadiriwa kwa kutumia uwezekano wa logarithmi (log-likelihood) (Pojanapunya na Todd, 2018). Istilahi 10 za juu kwa kila lugha zinawasilishwa katika Jedwali 2.

Kama inavyotarajiwa, istilahi (zinazotokana na maumbo kamili ya maneno, si kwa lemma) nyingi zina asili ya kilimo kama inavyoonekana kutoka tafsiri zake. Yaani maneno farmer na farmers yanaonekana katika uteuzi wa kumi bora kwa kila lugha (Kiafrikana: boer/boere; Kixhosa: umlimi/abalimi; Kizulu: abalimi; Kisotho/Kisotho cha Leboa: molemi/balemi; Setswana: balemirui). Pia kuna matukio mengi ya istilahi nyingine za kikoa mahususi katika lugha mbalimbali katika mifano hii kumi bora tu, kama vile udongo (Kiafrikana: grond; Kisotho: mobu; Kisotho cha Leboa: mmu) au mahindi (Kiafrikana: mielies; Kizulu: ummbila; Kisotho: poone; Kisotho cha Leboa: lehea).

p05-04.png

Kielelezo 5: Grafu inayoonyesha tofauti (zilizokokotolewa) za usambazaji kwa isiXhosa na isiZulu katika korasi za Pula/Imvula.

Hii inaonyesha zaidi kwamba korasi kwa hakika ni chanzo kinachoweza kutumiwa kutambua istilahi mpya mahususi kwa kikoa cha kilimo na zinaweza kuwa chanzo muhimu kwa utafiti zaidi wa kiisimu. Inawezekana pia, kwa msaada kidogo kutoka kwa mzungumzaji asilia, kutambua istilahi pamoja na tafsiri zake katika lugha nyingine na hivyo kuunda orodha za tafsiri za istilahi hizi mahususi kwa kikoa.

p06-01.png

p06-02.png

Jedwali 2: Maneno 10 ya juu kwa kila lugha kulingana na umuhimu kwa Korasi za NWU-Pula/Imvula (AF=Kiafrikana, EN=Kiingereza, NSO=Sesotho sa Leboa, ST=Sesotho, TN=Setswana, XH=isiXhosa, ZU=isiZulu). Tafsiri zilizojumuishwa zimeongezwa kwa ajili ya uelewa na hazikusudiwi kuwa kamili.

## 7 Hitimisho

Makala hii iliwasilisha mkusanyiko wa korasi saba za lugha nyingi katika uwanja wa kilimo zenye data kwa lugha za Kiafrikana, Kiingereza, isiXhosa, isiZulu, Sesotho, Sesotho sa Leboa, na Setswana. Mbali na maelezo ya chanzo cha data, uchakataji uliotumika na upatikanaji wa korasi za mwisho, tulijumuisha takwimu zinazotegemea korasi, yaani hesabu za aina na tokeni na uwiano wa aina-tokeni. Zaidi ya hayo, tulitoa istilahi 10 za juu mahususi kwa kikoa katika Pula/Imvula kulingana na umuhimu pamoja na ulinganisho wa usambazaji wa kileksika kati ya data za Pula/Imvula na data za jumla zaidi zilizokusanywa na (Prinsloo and de Schryver, 2005). Takwimu hizi zinalenga kuonyesha thamani iliyoongezwa ya korasi hizi mahususi kwa kikoa cha kilimo.

Tunatumai kuwa nyenzo hizi mpya ni nyongeza muhimu kwa korasi zilizopo tayari kwa lugha za Afrika Kusini zenye uhaba wa rasilimali. Kupatikana kwa watafiti kupitia jukwaa la mtandaoni la korasi linaloweza kutafutwa bila shaka pia kutaongeza matumizi ya korasi zilizowasilishwa katika jumuiya ya ubinadamu dijitali na isimu (ya korasi).

## Mapungufu

Kama tulivyoeleza katika makala hii, korasi za NWU-Pula/Imvula si seti za data kamili juu ya pande zote za kilimo, bali zina makala za maelezo zinazolenga kuboresha kilimo na kilimo kwa ujumla nchini Afrika Kusini. Maandiko hayo yanazingatia mazao yanayolimwa Afrika Kusini (hasa mahindi, na soya), upandaji/upanzi, udhibiti wa wadudu, usimamizi wa fedha, n.k. na mada zinazoshughulikiwa hutegemea maudhui asili ya machapisho ya Pula/Imvula.

Zaidi ya hayo, hatuwezi kuelezea upendeleo katika data unaotokana na mwelekeo wa uhariri wa jarida, matumizi (yanayowezekana) ya glosari za umiliki wa kampuni, mapendeleo ya tahajia au ruhusa ya kujumuisha maneno ya mkopo.

## Shukrani

Tunatambua msaada mkarimu wa kifedha wa Kitivo cha Ubinadamu cha Chuo Kikuu cha North-West (NWU) kwa kutoa ruzuku kwa Corpus Cooperative katika NWU (COCO@NWU). Kupitia malengo yake ya kuendeleza utafiti unaotegemea korasi katika ubinadamu dijitali, ilisaidia moja kwa moja na kunufaisha utafiti huu. Hata hivyo, utafutaji wote, hesabu, na tafsiri kuhusu data iliyomo kwenye jukwaa la COCO@NWU ni za mtafiti pekee, na haziwezi kuhusishwa na NWU.

## Maelezo

1 https://www.grainsa.co.za/farmer-development

2 Vipaketi vya msingi vya Python vinapatikana kwenye https://pypi.org/project/ctextcore/.

3 Hii ni kutokana na mabadiliko ya sauti kati ya 'g' na 'h' kwa lugha hizi.

## Marejeo

Laurence Anthony. 2025. Antconc (version 4.3.1) [computer software]. Tokyo, Japan: Waseda University.

Caroline Barrière. 2009. Finding domain specific collocations and concordances on the web. In Proceedings of the Workshop on Natural Language Processing Methods and Corpora in Translation, Lexicography, and Language Learning, pages 1-8, Borovets, Bulgaria. Association for Computational Linguistics.

Jacob Devlin, Ming-Wei Chang, Kenton Lee, and Kristina Toutanova. 2019. BERT: Pre-training of deep bidirectional transformers for language understanding. In Proceedings of the 2019 Conference of the North American Chapter of the Association for Computational Linguistics: Human Language Technologies, Volume 1 (Long and Short Papers), pages 4171-4186, Minneapolis, Minnesota. Association for Computational Linguistics.

Patrick Drouin. 2004. Detection of domain specific terminology using corpora comparison. In Proceedings of the Fourth International Conference on Language Resources and Evaluation (LREC'04), Lisbon, Portugal. European Language Resources Association (ELRA).

Jakobus S. du Toit and Martin J. Puttkammer. 2021. Developing core technologies for resource-scarce Nguni languages. Information, 12(520):1-12.

Aleksandra Edwards, Jose Camacho-Collados, Hélène De Ribaupierre, and Alun Preece. 2020. Go simple and pre-train on domain-specific corpora: On the role of training data for text classification. In Proceedings of the 28th International Conference on Computational Linguistics, pages 5522-5529, Barcelona, Spain (Online). International Committee on Computational Linguistics.

Patrick Hanks. 2000. Contributions of lexicography and corpus linguistics to a theory of language performance. In Proceedings of the 9th EURALEX International Congress, pages 3-13, Stuttgart, Germany. Institut für Maschinelle Sprachverarbeitung.

Justin Hocking. 2014. Language identification for South African languages. In Proceedings of the Annual Pattern Recognition Association of South Africa and Robotics and Mechatronics International Conference (PRASA-RobMech). PRASA.

Juan N. Pava, Caroline Meinhardt, Haifa Badi Uz Zaman, Toni Friedman, Sang T. Truong, Daniel Zhang, Elena Cryst, Vukosi Marivate, and Sanmi Koyejo. 2025. Mind the (language) gap: Mapping the challenges of LLM development in low-resource language contexts. Technical report, Stanford University.

Punjaporn Pojanapunya and Richard Watson Todd. 2018. Log-likelihood and odds ratio: Keyness statistics for different purposes of keyword analysis. Corpus Linguistics and Linguistic Theory, 14(1):133-167.

Danie J. Prinsloo and Gilles-Maurice de Schryver. 2002. Towards an 11x11 array for the degree of conjunctivism / disjunctivism of the South African languages. Nordic Journal of African Studies, 11(2):249-265.

Danie J. Prinsloo and Gilles-Maurice de Schryver. 2005. Managing eleven parallel corpora and the extraction of data in all official South African languages. In Cobus Snyman Walter Daelemans, Theo du Plessis and Lut Teck, editors, Multilingualism and Electronic Language Management, pages 100-122. Van Schaik, Pretoria.

Martin Puttkammer, Roald Eiselen, Justin Hocking, and Frederik Koen. 2018. NLP web services for resource-scarce languages. In Proceedings of ACL 2018, System Demonstrations, pages 43-49, Melbourne, Australia. Association for Computational Linguistics.

Peng Qi, Yuhao Zhang, Yuhui Zhang, Jason Bolton, and Christopher D. Manning. 2020. Stanza: A Python natural language processing toolkit for many human languages. In Proceedings of the 58th Annual Meeting of the Association for Computational Linguistics: System Demonstrations. Association for Computational Linguistics.

Keshav Singh, Naoya Inoue, Farjana Sultana Mim, Shoichi Naito, and Kentaro Inui. 2022. IRAC: A domain-specific annotated corpus of implicit reasoning in arguments. In Proceedings of the Thirteenth Language Resources and Evaluation Conference, pages 4674-4683, Marseille, France. European Language Resources Association (ELRA).

Yixuan Tang and Yi Yang. 2024. Do we need domain-specific embedding models? An empirical investigation. arXiv:2409.18511v3.

Rik van Noord, Cristian García-Romero, Miquel Esplà-Gomis, Leopoldo Pla Sempere, and Antonio Toral. 2022. Building domain-specific corpora from the web: the case of European digital service infrastructures. In Proceedings of the BUCC Workshop within LREC 2022, pages 23-32, Marseille, France. European Language Resources Association (ELRA).
