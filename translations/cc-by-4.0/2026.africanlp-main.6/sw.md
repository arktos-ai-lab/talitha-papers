> Machine translation (sw) of "Developing an English–Efik Corpus and Machine Translation System for Digitization Inclusion" by Offiong Bassey Edet, Mbuotidem Sunday Awak, Emmanuel Oyo-Ita, Benjamin Okon Nyong, Ita Etim Bassey, https://aclanthology.org/2026.africanlp-main.6/, licensed Creative Commons Attribution 4.0 International (https://creativecommons.org/licenses/by/4.0/). Translation by Ernst van Gassen (Arktos AI Lab), made with open models (fix-deepseek-v4-pro, glossary, madlad-7b, opus-mt, qwen3.6-27b); checked against the original by automated review, and sentences with errors were replaced by another open-model translation; not reviewed by a human; changes were made.

## Kuendeleza Lugha ya Kiingereza-Efik na Mfumo wa Tafsiri ya Kielektroniki kwa ajili ya Ujumuishaji wa Kidigitali

Offiong Bassey Edet, Mbuotidem Sunday Awak, Emmanuel Oyo-Ita, Benjamin Okon Nyong, Ita Etim Bassey

**Taasisi**  
Offiong Bassey Edet1,2, Mbuotidem Sunday Awak2, Emmanuel Oyo-Ita1,  
Benjamin Okon Nyong3, Ita Etim Bassey4,  
1University of Cross River River State, 2ML Collective, 3Arthur Jarvis University,  
4University of Calabar,  
, , ,  
, 

## Muhtasari

Lugha zenye rasilimali chache hutumika kama vyanzo vya thamani ya historia ya binadamu, kuhifadhi utamaduni na utofauti wa akili. Licha ya umuhimu wao, bado hawapatikani sana katika mifumo ya kisasa ya usindikaji wa lugha asilia. Wakati maendeleo yamefanyika kwa lugha za Afrika zinazozungumzwa sana kama vile Kiswahili, Yoruba, na Amharic, lugha ndogo za asili kama vile Efik zinaendelea kuwakilishwa vibaya katika utafiti wa tafsiri ya mashine. Utafiti huu unatathmini ufanisi wa mifano ya kisasa ya tafsiri ya mashine ya neva ya lugha nyingi kwa tafsiri ya Kiingereza-Efik, kwa kutumia korasi sambamba ndogo iliyoratibiwa na jamii yenye jozi za sentensi 13,865. Tuliuboresha modeli ya mT5 ya lugha nyingi na modeli ya NLLB-200 kwenye seti hii ya data. NLLB-200 ilishinda mT5, ikipata alama za BLEU za 26.64 kwa Kiingereza-Efik na 31.21 kwa Efik-Kiingereza, na alama zinazolingana za chrF za 51.04 na 47.92, ikionyesha kuboreshwa kwa ufasaha na uaminifu wa semantiki. Utafiti wetu unaonyesha uwezekano wa kutengeneza zana za tafsiri ya mashine za vitendo kwa lugha za rasilimali ndogo na kugusia umuhimu wa mazoea ya data yenye ujumuishaji na tathmini iliyomo katika tamaduni katika kuendeleza NLP yenye haki.

## 1 Utangulizi

Maendeleo ya haraka katika akili bandia (AI), hasa katika uwanja wa Usindikaji wa Lugha ya Asili (NLP), imeongeza sana uwezo wa kutafsiri lugha kwa usahihi (Vaswani et al., 2017; Fan et al., 2021). Hata hivyo, si lugha zote zimepata manufaa sawa kutokana na maendeleo haya ya kiteknolojia. Lugha nyingi za asili, hasa zile zinazoainishwa kuwa "za rasilimali chache," hazina seti za data za kutosha za kilugha na zana za kidijitali zinazohitajika kwa ajili ya kusitawisha mifumo ya utafsiri yenye ufanisi (Joshi et al., 2020; Nekoto et al., 2020). Moja ya lugha hizo ni Efik, inayozungumzwa hasa katika sehemu ya kusini ya Jimbo la Cross River, Nigeria; hasa Calabar South, Calabar Municipality, Odukpani, Akpabuyo, Bakassi na sehemu za Akamkpa. Kiefik pia huzungumzwa katika baadhi ya maeneo ya jimbo la Akwa Ibom nchini Nigeria na kaskazini magharibi mwa Kamerun (Mensah na Dzokoto, 2023; Offiong na Ansa, 2013; Mensah na Mensah, 2014).

Teknolojia ya kutafsiri yenye ufanisi ambayo inaunganisha Kiingereza na Efik inaweza kuwa na faida kubwa za kijamii, kiuchumi na kitamaduni, kuboresha mawasiliano, kukuza ujumuishaji na kuhifadhi utambulisho wa kitamaduni.

Ukosefu wa data unabaki kuwa tatizo la msingi katika kukuza mifumo ya tafsiri ya mashine ya neva kwa lugha za Afrika zenye rasilimali chache. Data nyingi zinazopatikana kwenye wavuti ni ndogo na za ubora mdogo (Adelani et al., 2022). Mifumo iliyopo mara nyingi hushindwa kutafsiri semi nahau, maana fiche za kitamaduni, na miundo tata ya lugha kwa usahihi, jambo linaloathiri ubora wa tafsiri kwa jumla. Changamoto kuu ni ukosefu mkubwa wa korasi sambamba (seti za sentensi zilizooanishwa kwa Kiingereza na Kiefik), ambazo ni muhimu kwa mafunzo ya mifano ya tafsiri ya AI (Agić na Vulić, 2019). Kazi zilizoshirikishwa hivi karibuni kama vile changamoto ya AmericasNLP 2025 zimeonyesha kwamba MT kwa lugha za asili zenye rasilimali chache bado ni ngumu sana kutokana na uhaba mkubwa wa data na utata wa lugha (Gibert et al., 2025).

Kutokana na changamoto hizi, utafiti huu unapima ufanisi wa mifano ya kisasa ya mashine ya kutafsiri lugha nyingi, hasa mT5 na NLLB-200, iliyoboreshwa kwa ajili ya kutafsiri kutoka Kiingereza hadi Efik.

## 2 Muhtasari wa Efik

Efik ni lugha ya asili ya watu wa Efik, ambao makazi yao makuu yako sehemu ya kusini ya Jimbo la Cross River katika Nigeria ya Kusini-Mashariki (Mensah na Dzokoto, 2023). Efik ni mojawapo ya lugha za kwanza nchini Nigeria kuandikwa na kuchunguzwa kwa utaratibu. Heshima yake ya awali ilisababisha wamisionari kuendeleza uandishi, sarufi, kamusi, na mwili mkubwa wa fasihi (Offiong na Ansa, 2013).

Lugha hiyo inafanya kazi kama lingua franca katika sehemu ya kusini ya Jimbo la Cross River na inatumika sana katika programu za redio na televisheni, masoko, kanisa, na shughuli za kisiasa kama vile kampeni na mikutano. Pia inafundishwa katika shule nyingi za umma za msingi na sekondari katika eneo hilo, pamoja na katika idara za Isimu za Chuo Kikuu cha Calabar na Chuo Kikuu cha Teknolojia cha Cross River. Madhehebu kadhaa ya kanisa, ikiwa ni pamoja na Kanisa la Apostolic Nigeria, Kanisa la Mount Zion, na Kanisa la Presbyterian, hutumia Efik wakati wa huduma, mara nyingi pamoja na tafsiri ya wakati halisi kwa Kiingereza.

Efik ilikuwa lugha ya Nigeria ya kwanza kuandikwa (Noah, 2004) na ya pili kupata tafsiri kamili ya Biblia baada ya Yoruba (Offiong na Ansa, 2013).

## 2.1 Kupungua na juhudi za kufufua

## 2.1.1 Kupungua

Efik iliwahi kuonekana sana katika matangazo ya kitaifa na kikanda, ikiwa ni pamoja na vipindi vya habari vya Radio Nigeria katika miaka ya 1960 hadi mwanzoni mwa miaka ya 1980. Hata hivyo, siku hizi haitumiwi tena katika vyombo vya habari vya kitaifa vya utangazaji. Lugha hii pia iliachwa wakati mmoja na Baraza la Mitihani la Afrika Magharibi (WAEC), licha ya historia yake ndefu kama lugha iliyoandikwa. Vipengele kadhaa vinachangia kupungua kwa matumizi yake: msaada mdogo wa kiteknolojia, upungufu wa kuhamasisha taasisi, na kupungua kwa usambazaji wa kizazi hadi kizazi. Nyenzo mpya chache zimeundwa katika miaka michache iliyopita ikilinganishwa na vipindi vya zamani. Zaidi ya hayo, familia nyingi sasa zinaipa kipaumbele Kiingereza kuliko Efik. Katika nyumba nyingi na vitongoji, Kiingereza hutumika katika mawasiliano ya kila siku, mara nyingi kutokana na dhana potofu kwamba ufasaha katika Kiingereza ni kiashiria cha akili. Kwa sababu hiyo, wazazi wengi huwakatisha tamaa watoto wao kujifunza au kuzungumza Efik, jambo ambalo linatishia uhai wa lugha katika vizazi vijavyo (Offiong na Ansa, 2013).

## 2.1.2 Juhudi za Ufufuaji

Kihistoria, majaribio mbalimbali yamefanywa ili kupanua tahajia ya Efik na msamiati, ingawa mengi hayakupata kukubaliwa na wengi. Kutegemea kwa muda mrefu maneno ya mkopo ya Kiingereza kwaendelea kutokeza changamoto katika kusitawisha mfumo imara wa kuandika uliokubaliwa kikamili (Offiong na Ansa, 2013).

Zana za jamii kama vile Kamusi ya Mtandaoni ya Tete zimeibuka ili kusaidia kusoma na kuandika kwa lugha ya Efik na upatikanaji wa istilahi kwa wanafunzi (Odey et al., 2025).

## 3 Kazi Zinazohusiana

Utafiti wa mapema uliofanywa na Arikpo na Dickson (2018) ulilenga maendeleo ya mfumo wa kutafsiri wa Kiingereza-Efik kwa kutumia mfikio unaotegemea sheria badala ya Tafsiri ya kisasa ya Mashine ya Neva (NMT). Mfumo huo ulitegemea kamusi ndogo ya lugha mbili yenye maneno 500 ya Kiingereza-Efik na kanuni za uhamisho zilizobainishwa kwa mikono ili kufanya tafsiri. Ingawa ilizalisha matokeo ya kuridhisha kwa sentensi sahili, utendaji wake ulishuka kwa kiasi kikubwa kwenye sentensi changamano au unganifu, ikidhihirisha vikwazo vya mbinu zinazotegemea kanuni katika kushughulikia miundo mbalimbali ya kisintaksia, unyambulishaji wa kimofolojia, na semi nahau. Utafiti unawakilisha jaribio la mapema la kutafsiri kiautomatiki kwa Efik lakini ulizuiwa na ukubwa mdogo wa kamusi, ukosefu wa vigezo madhubuti vya tathmini, na ukosefu wa uwezo wa kujumlisha zaidi ya sheria zilizoandikwa kwa mikono. Licha ya vikwazo hivi, bado ni juhudi ya kwanza mashuhuri katika tafsiri ya mashine ya Kiingereza-Efik na inasisitiza hitaji la korasi kubwa zaidi zinazotegemea data na mbinu za kisasa za NLP ili kuboresha ubora wa tafsiri kwa lugha zenye rasilimali chache.

Korasi sambamba ya JW300, iliyokusanywa kwa mara ya kwanza na Agić na Vulić (2019), ilitoa seti kubwa ya jozi za mistari ya Biblia ya Kiingereza-Efik na ikawa msingi wa utafiti wa awali wa tafsiri. Kutokana na hili, mpango wa jamii wa Masakhane (Nekoto et al., 2020) ulionyesha ufanisi wa data zilizokusanywa kutoka kwa umma: wafanyakazi wa kujitolea kote Afrika waliunganisha maandishi ya Efik, na mfano wao wa tafsiri ya mashine ya Transformer ulipata alama za BLEU za 33.48 kwa Kiingereza-Efik na 33.68 kwa Efik-Kiingereza, kuonyesha utendaji mzuri wa tafsiri na kuchangia itifaki za tathmini ya wazi.

Hivi karibuni, Kalejaiye et al. (2025) walitangaza seti ya data ya Ibom NLP, inayofunika lugha kadhaa za Akwa Ibom, ikiwemo Efik. Kazi yao inaonyesha ufanisi wa kuboresha mifano ya lugha nyingi, kama vile M2M-100 na NLLB-200 (NLLB Team et al., 2022), kwa lugha za Nigeria zenye rasilimali chache. Katika tafsiri ya Kiingereza-Efik, mifano ilipata alama za BLEU hadi 36, wakati kwa Efik-Kiingereza alama bora ya BLEU ilifikia 34.6, ikionyesha uwezekano wa uhamisho wa lugha hata kwa data ndogo.

Wakati kazi za awali kama vile Nekoto et al. (2020) zinaripoti alama za juu za BLEU kwenye data ya JW300 ya Kiingereza-Efik, matokeo haya kwa kiasi kikubwa ni maalum kwa eneo (dini-biblia). Kinyume chake, korasi yetu inaleta data asilia zaidi na mbalimbali katika nyanja nyingi, ikiwa ni pamoja na mazungumzo ya kila siku, familia na uhusiano, kilimo, mazingira, afya, na elimu, ikisisitiza ujumla badala ya kukariri nyanja.

## 4 Mbinu

## 4.1 Uundaji wa Seti ya Data

Sentensi zote za Kiingereza zilitafsiriwa na wasemaji sita wa asili wa Efik na wataalamu wawili wa lugha ya Efik, na kuthibitishwa kwa kujitegemea na wataalamu wawili wa ziada. Wafafanuzi wote wanazungumza kwa ufasaha Kiingereza na Kiefik. Awali tulitafsiri sentensi 14,000 za Kiingereza katika Efik. Baada ya kuondoa kumbukumbu zinazorudiwa, tafsiri zisizokamilika, na jozi za sentensi zenye kelele wakati wa usafishaji wa data, seti ya data ya mwisho ina jozi 13,865 za hali ya juu za Kiingereza-Efik zinazolingana. Seti ya data imehifadhiwa katika umbizo la JSONL lililosimbwa kwa UTF-8 kwa ajili ya uchakataji wa awali bora na uwezo wa kuzalisha matokeo tena.

Kila sentensi ilipangiwa mtafsiri mmoja wa msingi, ambaye alitoa tafsiri moja ya Kiefik. Tafsiri hiyo baadaye ilitazamwa kwa uhuru na angalau wachambuzi wawili tofauti ambao hawakuandika tafsiri ya awali. Mahali ambapo migongano ilikuwepo, mchunguzi wa lugha alifanya uhakiki na marekebisho ya mwisho.

## 4.1.1 Ukusanyaji wa Data

Sentensi za Kiingereza ziliundwa kwa njia ya mchanganyiko wa kudhibitiwa kwa mfano mkubwa wa lugha (LLM) katika maeneo mengi, sentensi zilizoandikwa kwa mikono na wataalamu wa lugha wa Efik-Kiingereza na wasemaji wa asili na sentensi za mfano zilizotolewa kutoka kamusi ya Efik-Kiingereza iliyochapishwa. Maingizo ya LLM yalibuniwa kuzalisha sentensi fupi, zenye vikoa mbalimbali, zinazoshughulikia maeneo kama vile mazungumzo ya kila siku, chakula, masimulizi, dini, na maarifa ya jumla. Mifano ya kamusi ilichaguliwa kwa mkono, kubadilishwa kuwa ya kidijitali, na kuthibitishwa ili kuhakikisha usahihi na matumizi ya kisasa.

Waliochambua walipewa maagizo ya kuhifadhi maana ya kimantiki huku wakihakikisha matumizi ya asili ya lugha ya Efik badala ya tafsiri ya neno kwa neno. Kamusi ya Wanafunzi ya Lugha ya Efik (Aye, 1991) ilitumika kama rasilimali ya marejeleo ili kutatua utata wa istilahi, kuthibitisha maana ya maneno, na kuthibitisha mikataba ya uandishi, hasa kwa maneno yasiyotumika mara nyingi au ya zamani. Kila sentensi iliyotafsiriwa ilipitiwa na angalau wafafanuzi wawili huru ili kuhakikisha usahihi wa kisarufi, uaminifu wa kisemantiki, na uasilia.

## 4.1.2 Ufunikaji wa Vikoa

Jedwali 1 linaonyesha usambazaji wa eneo la sentensi za Kiingereza zilizokusanywa kabla ya usafi wa mwisho.

Seti ya data inafunika anuwai ya maeneo, sehemu kubwa zaidi ikiotoka kwenye mazungumzo ya kila siku (sentensi 7,245), ikifuatiwa na familia na uhusiano (1,885) na chakula na kilimo (1,237). Makundi madogo ni pamoja na asili na mazingira, dini, wakati na namba, afya, elimu, na salamu. Sentensi ambazo hazikuwa zikifaa wazi katika moja ya makundi hayo zilijumuishwa chini ya "wengine" (872), kuhakikisha kuwa nyenzo zote za chanzo zilitajwa huku zikidumisha uainishaji wa maeneo yenye maana.

p03-01.png

Jedwali 1: Usambazaji wa kikoa wa sentensi.

## 4.1.3 Utoaji wa Data

Kila jozi ya sambamba ilihifadhiwa kama kitu cha JSON kwa kutumia muundo ufuatao:

{ "eng": "my sister is brushing her hair before going to school.",

"efi": "eyeneka mi ke asari idet esie mbemiso enye aka ufọkñwed." }

Kila mstari katika faili ya JSONL inawakilisha jozi moja ya sentensi ya Kiingereza-Efik, na kuifanya dataset iwe rahisi kusindika na kuunganishwa na vifaa vya kawaida vya NLP kama vile HuggingFace Transformers, OpenNMT, na Fairseq.

## 4.2 Uchakataji wa Awali wa Data

## 4.2.1 Usafishaji wa Data

Seti ya data ilipitia hatua za usafi zikiwemo kuondoa nakala zinazorudiwa, kufuta nafasi za ziada na kusanidi upya msimbo wa maandishi kuwa UTF-8. Sentensi zenye tafsiri zisizokamilika au zisizo na usawa ziliachwa.

## 4.2.2 Ugawaji wa Seti ya Data

Baada ya kusafisha na kurekebisha, korasi sambamba ya Kiingereza-Efik yenye jumla ya jozi za sentensi 13,865 iligawanywa katika sentensi 10,398 kwa ajili ya mafunzo, sentensi 1,387 kwa ajili ya kuthibitisha na sentensi 2,080 kwa ajili ya kupima, kama ilivyofupishwa katika Jedwali 2.

p04-01.png

Jedwali 2: Ugawaji wa Seti ya Data.

## 4.3 Takwimu na Uchambuzi wa Seti ya Data

## 4.3.1 Muhtasari wa Kina

Seti ya data inajumuisha kumbukumbu 13,865 zinazolingana kwa Kiingereza na Kiefik, zinazofunika anuwai pana ya mawasiliano ya kila siku.

Inajumuisha tafsiri za kiwango cha sentensi na kumbukumbu za kiwango cha neno au msemo, hasa kwa istilahi maalum za kitamaduni zinazohitaji maelezo ya muktadha. Kileksika, korasi hiyo ina aina 11,080 za maneno ya Kiingereza tofauti yenye vipashio msingi 103,734, na aina 11,218 za maneno ya Kiefik tofauti yenye vipashio msingi 100,458.

Lugha zote mbili, Kiingereza na Efik, zinashiriki sentensi ileile ndefu zaidi katika seti ya data, inayojumuisha maneno 57, huku viingilio vifupi zaidi vikiwa tafsiri za neno moja. Usambazaji huu unaonyesha mchanganyiko wa mabadilishano ya mazungumzo, misemo ya jumla ya uwanja, na mistari ya hadithi au mafundisho ya muda mrefu.

## 4.3.2 Usambazaji wa Urefu wa Sentensi

Sentensi za Kiingereza zina urefu wa wastani wa takriban maneno 6, huku sentensi nyingi zikiwa kati ya maneno 2 na 12. Sentensi za Kiefik zina urefu wa wastani wa takriban maneno 5, huku nyingi zikiwa na urefu wa kati ya maneno 2 na 10.

Kwa muhtasari, korasi hiyo inaonyesha aina mbalimbali za urefu wa sentensi, jambo ambalo ni muhimu katika kuzoeza modeli ya tafsiri ambayo ni lazima ishughulikie maneno mafupi ya mazungumzo na sentensi ndefu zaidi, zilizo tata kwa muundo. Sentensi fupi kwa kawaida hujumuisha salamu, majibu, vihisishi, na mzunguko wa mazungumzo rahisi, wakati sentensi ndefu kwa kawaida hutokana na maudhui ya elimu, maelezo, au dini.

p04-02.png

p04-03.png

Picha 1: Usambazaji wa urefu wa sentensi kwa Kiingereza na Kiefik.

## 4.3.3 Masafa ya Msamiati

p04-04.png

Jedwali 3: Maneno 10 yanayotumiwa mara nyingi zaidi katika Kiingereza na Efik pamoja na idadi yake.

Kutoka kwenye Jedwali 3, inaweza kuonekana kuwa maneno fulani ya utendaji ya Efik yanaonekana kwa marudio makubwa sana ikilinganishwa na Kiingereza, ikionyesha muundo wa kimofolojia na kisintaksia wa lugha hiyo. Kwa ujumla, usambazaji huu unaashiria changamoto za kawaida katika lugha zenye rasilimali chache na nyingi za kimofolojia, ikiwa ni pamoja na utofauti mdogo wa msamiati, marudio makubwa ya alama za kisarufi, na viwango vikubwa vya vipashio msingi visivyo katika msamiati, jambo linalosababisha matumizi ya utenganishaji wa vipashio msingi vya sehemu na korasi kubwa na tofauti zaidi ili kuboresha ubora wa tafsiri.

## 4.4 Mafunzo ya Mfano

## 4.4.1 Mpangilio wa Mafunzo

Tulichukua njia ya kuhamisha mafunzo kwa kuboresha modeli mbili zenye lugha nyingi sana: mT5-small (Xue et al., 2021), Transformer ya maandishi-kwa-maandishi iliyofunzwa awali kwa lugha 101, na NLLB-200 (NLLB Team et al., 2022), modeli ya mfuatano-kwa-mfuatano inayofunika zaidi ya lugha 200. Kujifunza kwa kuhamisha kumeonyeshwa kuwa na ufanisi zaidi kwa lugha zenye rasilimali chache kuliko mifano ya mafunzo kutoka mwanzo (Downey et al., 2024).

Mifumo yote miwili ilichaguliwa kwa sababu ya ufanisi wake, uwezo wa kutumika kwa hali mbalimbali, na ukweli kwamba inafaa kwa mabadiliko ya lugha nyingi. Mafunzo yaliendeshwa kwa kutumia maktaba ya Hugging Face Transformers yenye uboreshaji wa muundo na mipangilio ya hyperparameter iliyoundwa kwa ajili ya tafsiri ya Kiingereza-Efik yenye rasilimali ndogo.

p05-01.png

Jedwali 4: Vigezo vya mwisho vilivyotumika kwa mifano ya mT5 na NLLB.

## 4.5 Mbinu za Tathmini

Ubora wa tafsiri ulitathminiwa kwa kutumia vipimo vya moja kwa moja na uchambuzi wa makosa ya ubora.

## 4.5.1 Tathmini Otomatiki

Tulihesabu BLEU (Papineni et al., 2002) na chrF (Popović, 2015) tukitumia maktaba ya Hugging Face Evaluate. BLEU inapima mwingiliano wa n-gramu, wakati chrF, kipimo kinachotegemea n-gramu za herufi, inashika muundo wa kimorfolojia na kiorthografu, ambayo ni muhimu hasa kwa lugha zenye toni na utata wa kiinfleksheni.

Jedwali 5 linafupisha alama za BLEU na chrF za mifumo ya mT5 na NLLB katika hali ya zero-shot na baada ya kufine-tune, kwa tafsiri kati ya Kiingereza na Kiefik katika mwelekeo wote mbili. Seluli zenye kivuli cha kijivu zinaonyesha matokeo bora zaidi kwa kila kipimo na mwelekeo. Mifumo yote miwili inafanya kazi vibaya katika hali ya sifuri-shot, ambapo mT5 haiwezi kuzalisha tafsiri zenye maana kwa kiasi kikubwa na NLLB inazalisha matokeo yenye nguvu dhaifu ya maana. Fine-tuning huboresha utendaji kwa kiasi kikubwa: mT5-FT inafikia faida za wastani, wakati NLLBFT inapata alama za juu zaidi katika mwelekeo na vipimo vyote, ikionyesha usindikaji bora wa maana ya semantiki na utiririshaji.

p05-02.png

Jedwali 5: Alama za BLEU na chrF kwa mifumo ya mT5 na NLLB ya sifuri-shot na iliyofanywa fine-tuning katika tafsiri kutoka Kiingereza hadi Kiefik.

## 4.5.2 Uchambuzi wa Kina wa Hitilafu

Tulifanya uchambuzi wa kina wa makosa kwa sampuli ya sentensi za majaribio kwa mifano yote miwili ya mT5-FT na NLLBFT. Kila tafsiri ilichunguzwa kwa makini kwa makosa ya kubadilisha neno, kuacha maudhui, na maneno yaliyo sahihi kwa sehemu. Makosa yanaonyeshwa kwa rangi nyekundu na maudhui yasiyotajwa yanaonyeshwa kwa kutumia mabano ya rangi nyekundu yenye herufi za italiki. Uchambuzi huu unatoa ufahamu wa ziada kuhusu nguvu na udhaifu wa kila modeli, ukiongeza vipimo vya tathmini ya kiotomatiki (Jedwali 5).

Jedwali 6 linaonyesha mifano iliyochaguliwa ya tafsiri kutoka Kiingereza hadi Efik. Katika mfano wa kwanza, modeli ya mT5 huacha kirai kinachorudiwa eti eti, ilhali NLLB hukihifadhi kwa usahihi. Katika mfano wa pili, NLLB hutoa tafsiri yenye mtiririko na usahihi wa maana zaidi kuliko mT5, ambayo hushindwa tangu mwanzo kwa kuingiza maudhui yasiyo ya kweli na uchaguzi usio sahihi wa maneno. Katika mifano ya Kiingereza-Efik, wakati NLLB inahifadhi maana nyingi, inakosa baadhi ya nuances za muktadha mwishoni mwa sentensi (k.m., kutafsiri "fancy").

Jedwali 7 linaonyesha tafsiri zilizochaguliwa kutoka Efik hadi Kiingereza. NLLB inasimamia maana ya jumla ya sentensi za chanzo, hata wakati tafsiri si kabisa neno-kwa-neno, ambayo ni ya kawaida na inayohitajika katika tafsiri ya asili. Kinyume chake, mT5 mara nyingi hutoa uchaguzi usio sahihi wa msamiati, hubadilisha maana ya istilahi maalum kwa kikoa, na hushindwa kutafsiri kwa usahihi huluki zenye majina, kama vile "Otu".

p06-01.png

Jedwali 6: Ulinganisho wa ubora wa tafsiri za mT5 na NLLB kutoka Kiingereza kwenda Efik.

p06-02.png

Jedwali 7: Ulinganisho wa kitaamuli wa tafsiri kutoka Efik hadi Kiingereza zilizotengenezwa na mT5 na NLLB.

Kwa ujumla, NLLB huonyesha uaminifu wa hali ya juu, ufasaha na ushughulikiaji imara wa maudhui hususa ya kitamaduni ikilinganishwa na mT5 katika tafsiri ya Efik-to-Kiingereza.

## 5 Matokeo na Mjadala

Tafsiri kati ya Kiingereza na Kiefik inabaki kuwa changamoto licha ya matumizi ya mifano ya ujifunzaji hamishi wa lugha nyingi. mT5 na NLLB zote hufanya vizuri kwenye maneno ya masafa ya juu na sentensi sahili, lakini mara nyingi hukwama kwenye misemo ya nahau, unyambulishaji wa kimofolojia, na miundo mirefu au changamano zaidi.

Uchambuzi wa ubora unaonyesha kuwa mT5 mara nyingi hutoa uchaguzi usio sahihi wa msamiati, hubadilisha maana maalum kwa kikoa na wakati mwingine hushindwa kutafsiri huluki zenye majina kwa usahihi. NLLB, kinyume chake, kwa ujumla huhifadhi maana ya jumla ya semantiki, hata wakati tafsiri hazifuati neno kwa neno, kuonyesha uaminifu wa juu, ufasaha, na usimamizi bora wa maudhui maalum ya kitamaduni.

Mapungufu haya ni kwa sehemu kutokana na ukosefu wa data sambamba, kutokuwepo kwa usawa wa moja kwa moja wa Efik kwa maneno fulani ya Kiingereza na istilahi zinazotumika kidogo. Kwa ujumla, matokeo yanaangazia uwezo wa mbinu za sasa za uboreshaji modeli wa lugha nyingi kwa lugha zenye rasilimali chache huku zikisisitiza hitaji la data ya ziada na kufunika sekta pana zaidi ili kuboresha ubora wa tafsiri na kufunika.

## 6 Hitimisho

Utafiti huu unawasilisha mifumo ya tafsiri ya lugha nyingi iliyorekebishwa kwa Kiingereza-Efik, kwa kutumia mifano ya mT5-small na NLLB-200 kwenye korasi sambamba iliyoratibiwa kwa mikono ya jozi za sentensi 13,865. Matokeo yanaonyesha kwamba, hata kwa data chache, NLLB hutoa tafsiri zinazohifadhi vyema maana ya semantiki, zinashughulikia maudhui mahususi ya kitamaduni, na kudumisha ufasaha ikilinganishwa na mT5, ambayo inakabiliwa na changamoto za usahihi wa msamiati na huluki zenye majina. Hata hivyo, mifano yote miwili inakabiliwa na changamoto za misemo ya lugha, miundo tata ya sentensi, na maneno yasiyo ya kawaida au ya zamani, yanayoonyesha matatizo ya ndani ya tafsiri ya lugha ya rasilimali ndogo.

Kazi yetu inachangia seti ya data ya Kiingereza-Efik iliyoandaliwa na jamii na njia inayoweza kurudiwa kwa ajili ya kuboresha mifano ya lugha nyingi, ikitoa msingi kwa ajili ya utafiti wa baadaye wa NLP juu ya lugha za Afrika ambazo hazijawakilishwa ipasavyo. Matokeo hayo yanaangazia umuhimu wa kuongeza kiasi na utofauti wa data sambamba ili kuboresha uaminifu na upana wa lugha wa tafsiri. Mbinu kama vile tafsiri-nyuma, ujalizaji data, na ufafanuzi wa umati zinaweza kusaidia kuziba mapengo ya sasa katika uwakilishi wa lugha.

Hatimaye, utafiti huu unaangazia uwezo wa mifumo mikubwa na maalum ya tafsiri ya mashine yenye lugha nyingi, kama ilivyothibitishwa na mT5 na NLLB-200, kwa ajili ya tafsiri ya mashine ya Kiingereza na Kiefiki katika mwelekeo mbili. Kwa kuchanganya data sambamba ya ubora wa hali ya juu na kurekebisha kwa ufanisi vigezo vyote, kazi ya siku zijazo inaweza kuboresha zaidi vipimo vya tathmini ya kiotomatiki na ubora wa tafsiri unaohisiwa na binadamu. Kwa ujumla, utafiti huu unawakilisha hatua kuelekea NLP inayojumuisha zaidi, kuunga mkono maendeleo ya mifumo ya tafsiri yenye nguvu na lugha kwa Efik na lugha zingine za Afrika zenye rasilimali chache.

## 7 Mapungufu

Licha ya matokeo yenye matumaini, utafiti wetu una vikwazo kadhaa. Ukubwa wa seti ya data (jozi za sentensi 13.8K) unazuia kukabiliwa na misemo ya nahau na lugha maalum ya kikoa. Tofauti za kiandishi, hasa katika alama za sauti na tofauti za lahaja ndani ya Efik, zinaweza kupunguza usawa wa tafsiri. Ingawa BLEU na chrF (Papineni et al., 2002; Popović, 2015) hutoa maarifa muhimu ya kiasi, havina uwezo kamili wa kunasa tathmini za kibinadamu za ufasaha au ufaafu wa kitamaduni (Kreutzer et al., 2022). Kwa kuongezea, uchunguzi wetu wa kibinadamu ulikuwa mdogo kwa sababu ya vizuizi vya rasilimali. Kazi ya siku zijazo inapaswa kupanua seti ya data, kutumia usawazishaji wa kifonolojia, na kuhusisha ufafanuzi unaoongozwa na jamii ili kunasa vizuri zaidi utofauti wa lugha na maana fiche za kitamaduni (Joshi et al., 2020).

## 8 Shukrani

Tungependa kuwashukuru Prof. Eyo Mensah, Dk. David Adelani, Dk. Orok Duke, Dk. Enoima Umoh, Gideon George, Abraham Owodunni, Steven Kolawole, Luel Hagos na Saheed Azeez kwa maoni na msaada wao usio na thamani wakati wote wa kazi hii. Pia tunawapa ushukrani wetu wa dhati kwa Archibong Archibong, Andrew Nkpanam, Pst. Praize Aye, Mr. Archibong Effiong, Mrs. Edung, Elder Edem Mensah, Mrs. Ansa Edem, Mr. Felix Effiom, Sylvia Edem Mensah, na wasemaji wengine wa asili wa Efik, wataalamu wa lugha, na washiriki wa jamii kwa tafsiri zao na juhudi za kuthibitisha. Utaalamu wao wa lugha na utamaduni ulifanya mradi huu uwezekane.

Twaendelea kukiri Chifu E. U. Aye kwa mchango wake wa msingi kwa hati za lugha ya Ki-Efik kupitia kamusi ya A Learner's Dictionary of the Efik Language, iliyotumika kuwa rejezo la maana wakati wa maendeleo ya data.

Tunashukuru pia jamii ya programu huria ya NLP ya Afrika, hasa Masakhane, kwa kuunda mazingira ya utafiti wa ushirikiano ambayo yaliruhusu utafiti unaoweza kurudishwa. Hatimaye, tunashukuru Machine Learning Collective, jamii ya watafiti wa kujifunza kwa mashine, kwa msaada na mwongozo wao.

## Marejeo

David Ifeoluwa Adelani, Jesujoba Oluwadara Alabi, Angela Fan, Julia Kreutzer, Xiaoyu Shen, Machel Reid, Dana Ruiter, Dietrich Klakow, Peter Nabende, Ernie Chang, Tajuddeen R. Gwadabe, Freshia Sackey, Bonaventure F. P. Dossou, Chris Chinenye Emezue, Colin Leong, Michael Beukman, Shamsuddeen H. Muhammad, Guyo D. Jarso, Oreen Yousuf, and 26 others. 2022. A few thousand translations go a long way! leveraging pre-trained models for african news translation. arXiv preprint. ArXiv:2205.02022.

Željko Agić and Ivan Vulić. 2019. Jw300: A widecoverage parallel corpus for low-resource languages. In Proceedings of the 57th Annual Meeting of the ACL, Florence, Italy.

Iwara Arikpo and Iniobong Dickson. 2018. Development of an automated english-to-local-language translator using natural language processing. International Journal of Scientific and Engineering Research, 9.

E. U. Aye. 1991. A Learner's Dictionary of the Efik Language, volume 1. Evans Brothers (Nigeria Publishers) Limited.

C.M. Downey, Terra Blevins, Dhwani Serai, Dwija Parikh, and Shane Steinert-Threlkeld. 2024. Targeted multilingual adaptation for low-resource language families. In Findings of the Association for Computational Linguistics: EMNLP 2024, page 15647-15663.

Angela Fan, Shruti Bhosale, Holger Schwen, Zhiyi Ma, Ahmed El-Kishky, Siddharth Goyal, Mandeep Baines, Onur Celebi, Guillaume Wenzek, Vishrav Chaudhary, Naman Goya, Tom Birch Vitaliy Liptchinsky, Sergey Edunov, Edouard Grave, Michael Auli, and Armand Joulin. 2021. Beyond english-centric multilingual machine translation. JMLR, pages 1-48.

Ona de Gibert, Robert Pugh, Ali Marashian, Raúl Vázquez, Abteen Ebrahimi, Pavel Denisov, Enora Rice, Edward Gow-Smith, Juan C. Prieto, Melissa Robles, Rubén Manrique, Oscar Moreno Veliz, Ángel Lino Campos, Rolando Coto-Solano, Aldo Alvarez, Marvin Agüero-Torales, John E. Ortega, Luis Chiruzzo, Arturo Oncevay, and 3 others. 2025. Findings of the americasnlp 2025 shared tasks on machine translation, creation of educational material, and translation metrics for indigenous languages of the americas. In Proceedings of the Fifth Workshop on NLP for Indigenous Languages of the Americas (AmericasNLP), page 134-152.

Pratik Joshi, Sebastin Santy, Amar Budhiraja, Kalika Bali, and Monojit Choudhury. 2020. The state and fate of linguistic diversity and inclusion in the nlp world. In Proceedings of the 58th Annual Meeting of the Association for Computational Linguistics, pages 6282-6293.

Oluwadara Kalejaiye, Luel Hagos Beyene, David Ifeoluwa Adelani, Mmekut-Mfon Gabriel Edet, Aniefon Daniel Akpan, Eno-Abasi Urua, and Anietie Andy. 2025. Ibom nlp: A step toward inclusive natural language processing for nigeria's minority languages. arXiv preprint arXiv:2511.06531.

Julia Kreutzer, Isaac Caswell, Lisa Wang3, Ahsan Wahab, Daan van Esch, Nasanbayar Ulzii-Orshikh, Allahsera Tapo, Nishant Subramani, Artem Sokolov, Claytone Sikasote, Monang Setyawan, Supheakmungkol Sarin, Sokhar Samb1, Benoît Sagot1, Clara Rivera, Annette Rios, Isabel Papadimitriou, Salomey Osei, Pedro Ortiz Suarez, and 33 others. 2022. Quality at a glance: An audit of web-crawled multilingual datasets. Transactions of the Association for Computational Linguistics, Volume 10, page 50-72.

Eyo Mensah and Eyamba Mensah. 2014. The adaptation of english consonants by efik learners of english. English Language Teaching, 7(3).

Eyo O. Mensah and Vivian Afi Dzokoto. 2023. Melting intestines, red hearts, and scattering eyes: exploring embodiment in the efik feeling lexica.

Wilhelmina Nekoto, Vukosi Marivate, Tshinondiwa Matsila, Timi Fasubaa, Tajudeen Kolawole, Taiwo Fagbohungbe, Solomon Oluwole Akinola, Shamsuddee Hassan Muhammad, Salomon Kabongo, Salomey Osei, Sackey Freshia, Rubungo Andre Niyongabo, Ricky Macharm, Perez Ogayo1, Orevaoghene Ahia, Musie Meressa, Mofe Adeyemi, Masabata Mokgesi-Selinga, Lawrence Okegbemi, and 29 others. 2020. Participatory research for low-resourced machine translation: A case study in african languages. In Findings of the Association for Computational Linguistics: EMNLP 2020.

NLLB Team, Marta R. Costa-jussà, James Cross, OnurÇelebi, Maha Elbayad, Kenneth Heafield, Kevin Heffernan, Elahe Kalbassi, Janice Lam, Daniel Licht, Jean Maillard, Anna Sun, Skyler Wang, Guillaume Wenzek, Al Youngblood, Bapi Akula, Loic Barrault, Gabriel Mejia Gonzalez, Prangthip Hansanti, and 20 others. 2022. No language left behind: Scaling human-centered machine translation. arXiv preprint arXiv:2207.04672.

P. Noah. 2004. Toward a more phonemic efik orthography. In O. Ndimele, editor, Language and Culture in Nigeria. A Festschrift for Okon Essien, pages 587-594. Emhai Press, Port Harcourt.

Elizabeth Akpanke Odey, Emmanuel E. Etta, Louis Ajom Edet, Ikike I. Ufford, Columba Apeh Apeh, James Ajang Aboh, Essien Udoka Edem, Alex Abang Ebu, Eni Eja Alobo, Miebaka Nabiebu, and Gabriel Etim-Ben Inyang. 2025. Efik cultural context in language acquisition: A comparative study of immersion versus traditional methods. Forum for Linguistic Studies, 7.

Offiong Ani Offiong and Stella Ansa. 2013. The efik language: A historical profile. Research in Humanities and Social Sciences, 3(6).

Kishore Papineni, Salim Roukos, Todd Ward, and WeiJing Zhu. 2002. Bleu: a method for automatic evaluation of machine translation. In Proceedings of the 40th Annual Meeting of the Association for Computational Linguistics, page 311-318.

Maja Popović. 2015. chrf: character n-gram f-score for automatic mt evaluation. In Proceedings of the Tenth Workshop on Statistical Machine Translation, page 392-395.

Ashish Vaswani, Noam Shazeer, Niki Parmar, Jakob Uszkoreit, Llion Jones, Aidan N. Gomez, Łukasz Kaiser, and Illia Polosukhin. 2017. Attention is all you need. arXiv preprint arXiv:1706.03762.

Linting Xue, Noah Constant, Adam Roberts, Mihir Kale, Rami Al-Rfou, Aditya Siddhant, Aditya Barua, and Colin Raffel. 2021. mt5: A massively multilingual pre-trained text-to-text transformer. In Proceedings of the 2021 Conference of the North American Chapter of the Association for Computational Linguistics: Human Language Technologies, page 483-498. Association for Computational Linguistics.
