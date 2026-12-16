> Machine translation (sw) of "SALT-31: A Machine Translation Benchmark Dataset for 31 Ugandan Languages" by Solomon Nsumba, Benjamin Akera, Evelyn Nafula Ouma, Medadi E. Ssentanda, Deo Kawalya, Engineer Bainomugisha, Ernest Tonny Mwebaze, John Quinn, https://aclanthology.org/2026.africanlp-main.21/, licensed Creative Commons Attribution 4.0 International (https://creativecommons.org/licenses/by/4.0/). Translation by Ernst van Gassen (Arktos AI Lab), made with open models (fix-deepseek-v4-pro, glossary, madlad-7b, opus-mt, qwen3.6-27b); checked against the original by automated review, and sentences with errors were replaced by another open-model translation; not reviewed by a human; changes were made.

## SALT-31: Seti ya Data ya Kipimo cha Tafsiri ya Mashine kwa Lugha 31 za Uganda

Solomon Nsumba, Benjamin Akera, Evelyn Nafula Ouma, Medadi E. Ssentanda, Deo Kawalya, Engineer Bainomugisha, Ernest Tonny Mwebaze, John Quinn

**Taasisi**  
Solomon Nsumba1,2, Benjamin Akera1, Evelyn Nafula Ouma1, Medadi Ssentanda2  
Deo Kawalya2, Engineer Bainomugisha1,2, Ernest Tonny Mwebaze1, John Quinn1  
1Sunbird AI, Kampala, Uganda, 2Makerere University, Kampala, Uganda  
Correspondence: 

## Muhtasari

Tunawasilisha seti ya data ya benchmark SALT-31 kwa ajili ya tathmini ya mifano ya tafsiri ya mashine inayoshughulikia lugha 31 za Uganda. Tofauti na seti za tathmini za kiwango cha sentensi, SALT-31 imetengenezwa kutoka kwa mazungumzo mafupi fupi, yanayoendeshwa na hali, yaliyobuniwa ili kuhifadhi muktadha wa mazungumzo, pragmatiki, na mitindo ya mawasiliano yenye msingi wa kitamaduni inayojitokeza katika mazingira ya kila siku nchini Uganda. Seti ya data hii ina sentensi 100 za Kiingereza zilizopangwa katika hali 20 za kawaida za mawasiliano, kila moja ikioneshwa kama mfululizo mfupi wa sentensi tano. Kwa hiyo inaweza kutumika kutathmini viwango vyote vya sentensi na viwango vya aya vya tafsiri ya mashine, na inajumuisha karibu kila lugha inayozungumzwa katika nchi yenye utofauti mkubwa wa lugha. Inapatikana katika hf.co/datasets/Sunbird/salt-31.

## 1 Utangulizi

Seti za data za tathmini zinacheza jukumu la kati katika kuendeleza tafsiri ya mashine kwa lugha zenye rasilimali chache, hasa katika maeneo yenye lugha nyingi na utofauti wa lugha kama Afrika. Kazi ya awali imeangazia kuwa maendeleo katika NLP ya Afrika mara nyingi yanazuiliwa si tu na uwezo wa mfano, bali pia na upatikanaji wa rasilimali za tathmini za hali ya juu zinazowakilisha (Wilhelmina et al., 2020).

Katika benchmark nyingi zilizopo, ikiwa ni pamoja na suite za tathmini za lugha nyingi zinazotumika sana, sentensi huwasilishwa peke yake. Ingawa ni yenye ufanisi kwa kupima utoshelevu wa kimsamiati au kisintaksia, tathmini ya kiwango cha sentensi kama hiyo mara nyingi hushindwa kunasa matukio ya kimazungumzo kama vile urejeleaji pamoja, upokezanaji wa zamu, dhamira ya kipragmatiki, na maana inayotegemea utamaduni (Bawden et al., 2018; Voita et al., 2018; Goyal et al., 2022).

Upungufu huu unaonekana hasa kwa lugha za Uganda na nyingine za Afrika, ambazo hutumiwa zaidi katika miktadha ya kusemwa, ya mazungumzo, na inayozingatia jamii. Tafiti za hivi karibuni zimesisitiza haja ya miongozo ya tathmini inayozingatia muktadha na iliyojikita katika mazingira ya mahali ili kuakisi vyema matumizi halisi ya lugha katika mipangilio ya Kiafrika (Joshi et al., 2020).

Seti ya Data ya Tathmini ya SALT-31 ilitengenezwa ili kushughulikia pengo hili kwa kuanzisha rasilimali ya tathmini inayozingatia muktadha iliyojikita katika hali halisi za mawasiliano nchini Uganda. Kwa kujenga juu ya mpango wa Sunbird African Language Technology (SALT) (Akera et al., 2022; SunbirdAI, 2023), SALT-31 inasisitiza ubora wa tathmini, utofauti wa lugha, na mshikamano wa muktadha badala ya korasi kubwa za lugha sambamba. Seti ya data inalenga lugha 31 za Uganda, zinazojumuisha familia nyingi za lugha, na pia inajumuisha idadi ndogo ya lugha za kikanda zinazohusiana kwa karibu. Lugha nyingi hizi bado haziwakilishwi kwa kiasi kikubwa katika viwango vya kawaida vya tafsiri ya mashine. Kwa kadhaa kati yao, seti hii ya data inawakilisha mara ya kwanza ambapo maandishi yoyote ya sambamba yanayopatikana hadharani zaidi ya tafsiri za kibiblia yamepatikana.

Jedwali 1: Hali za mawasiliano katika SALT-31, zinazojumuisha mitindo ya rasmi, isiyo rasmi na ya kila siku ya mawasiliano

p01-01.png

Jedwali 2: Muhtasari wa Seti ya Data ya Tathmini ya SALT-31

p02-01.png

Jedwali la 3: Maandishi ya Kiingereza yaliyotengenezwa kwa hali ya 10 (mwongozo wa vitendo kwa fundi mitambo au fundi ujenzi)

Kwanza, hakikisha mtaro wa msingi una kina cha angalau futi mbili na umeshindiliwa vizuri kabla ya kuweka matofali yoyote.

Changanya simenti, mchanga, na mchanganyiko kwa uwiano wa 1:2:4 ili kupata betoni imara, hasa kwa nguzo.

Tumia kipimo cha usawa (spirit level) kuweka kuta zikiwa zimejinyoosha na kagua mpangilio baada ya kila safu chache za matofali.

Weka eneo la ujenzi likiwa safi na mwagilia saruji inayoimarika maji mara kwa mara kwa angalau siku saba ili kuzuia nyufa.

Mwishowe, hakikisha kwamba sehemu zote za umeme na mabomba ya maji zimetiwa alama wazi kabla ya kupiga plasta kuta.

Ingawa seti za data za kipimo cha lugha nyingi kama vile FLORES zinatoa ufikiaji mpana wa lugha, kwa kawaida ni za kiwango cha sentensi na hivyo hazichunguza moja kwa moja usawa wa mawasiliano kati ya zamu. Zaidi ya hayo, hazionyeshi aina za mawasiliano zinazohusiana na muktadha wa eneo husika. SALT-31 inakamilisha vigezo hivyo kwa kuzingatia mfuatano mfupi na thabiti wa sentensi tano unaowezesha tathmini ya matukio yanayotegemea muktadha (kwa mfano, uthabiti wa dhima, anafora, dhamira ya kipragmatiki) katika mazingira halisi ya mawasiliano ya Uganda.

Makala hii inaelezea kanuni za kubuni, mchakato wa uzalishaji wa data, mchakato wa tafsiri, na kutolewa kwa Seti ya Data ya Tathmini ya SALT-31. Pia tunatoa muhtasari wa matumizi yake katika kutathmini modeli ya lugha nyingi ya Sunflower (Akera et al., 2025), ambayo kwa sasa inatumika katika mazingira halisi ya uzalishaji.

## 2 Data na Mbinu

Maelezo ya jumla ya Seti ya Data ya Tathmini ya SALT-31, ikiwa ni pamoja na ukubwa wake, muundo wa matukio, wigo wa lugha, na muundo wa kutolewa, yamefupishwa katika Jedwali 2.

## 2.1 Uundaji wa Hali na Mfuatano

Data ya chanzo cha Kiingereza ilitengenezwa kwa kutumia ingizo lililopangwa ambalo lilielekeza modeli kubwa za lugha (LLMs) kuzalisha mfululizo mdogo wa sentensi tano kwa matukio yaliyofafanuliwa awali. Jumla ya hali 20 zilibainishwa, kila moja ikitoa mfuatano mmoja wa sentensi tano, na hivyo kutoa sentensi 100 za Kiingereza. LLM zilitumika tu kuzalisha maandishi ya mbegu ya Kiingereza yaliyodhibitiwa; mifuatano ya mwisho ilitazamwa na kuchaguliwa kwa mikono, na tafsiri zote zilitengenezwa na wazungumzaji asilia.

Mfano wa hali ni mawasiliano kati ya mgonjwa na daktari katika mazingira ya matibabu, ambapo mazungumzo hunasa dalili, maswali ya kufuatilia, na hoja za kliniki. Hali nyingine zinatia ndani salamu za kila siku, mazungumzo madogo, majadiliano ya soko, miingiliano ya shule, na mazungumzo ya kijamii. Mfano wa hali ya 10, maagizo ya vitendo kwa mjenzi, yanaonyeshwa kwenye Jedwali 3.

Ili kuhimiza utofauti wa kimtindo na kupunguza vizalia maalum vya modeli, LLM nyingi zilitumika kuzalisha mifuatano ya wagombea, ikiwemo GPT-4.5, GPT-4o, DeepSeek R1, LLaMA 3.3 70B, Mistral Large, Gemini 2 Flash, na Claude Sonnet. Kwa kila hali, matokeo yalipitiwa na mfuatano mmoja ulichaguliwa kwa kuzingatia ufaafu wa kimuktadha, msingi wa kitamaduni, na uasilia wa lugha kwa Uganda.

## 2.2 Muundo wa Data

Mara tu zilipokamilishwa, mifuatano mifupi 20 ilikusanywa katika lahajedwali lililopangwa, kila safu ikilingana na sentensi moja ya Kiingereza na metadata inayoiunganisha na hali yake na nafasi yake katika mfuatano. Muundo huu wa kati ulirahisisha tafsiri ya kimfumo na udhibiti wa ubora.

## 2.3 Tafsiri iliyoongozwa na jamii

Tafsiri ilifanywa kwa ushirikiano na wataalamu wa elimu ya lugha ya kwanza, maendeleo ya kusoma na kuandika mapema na sera za lugha. Wazungumzaji asilia walitafsiri sentensi za Kiingereza katika lugha 31 za lengo ambazo zinajumuisha familia tatu kuu: lugha za Bantu (17), lugha za Niloti (11), na lugha za Sudani ya Kati (3). Lugha zinazowakilisha kila familia zinaonyeshwa kwenye Jedwali 4; orodha kamili ya lugha inatolewa katika Kiambatisho B.

Tafsiri zilisisitiza uhifadhi wa maana, mpangilio wa maneno wa asili, na ufaafu wa kitamaduni badala ya ulinganishaji wa neno kwa neno.

Ili kuhakikisha ubora wa kiwango cha dhahabu, tafsiri zote zilipitia uthibitisho huru uliofanywa na Idara ya Isimu, Mafunzo ya Lugha ya Kiingereza na Stadi za Mawasiliano. Timu za walinguisti waliofanyiwa mafunzo na wasemaji asilia walichunguza kila tafsiri kwa uhakika wa semantiki, usahihi wa sarufi, asili ya usemi, na ukufaa wa kitamaduni. Tofauti zilisuluhishwa kupitia ukaguzi wa makubaliano, kwa kurejelea chanzo cha asili cha Kiingereza na muktadha uliokusudiwa wa mawasiliano wa kila hali. Mchakato huu wa uthibitishaji wa hatua nyingi ulitoa safu ya ziada ya uhakikisho wa ubora zaidi ya tafsiri ya awali, na kuongeza imani katika uaminifu wa SALT-31 kama seti ya data ya tathmini ya kiwango cha dhahabu.

## 3 Matokeo na Mjadala

Tathmini ya SALT-31 inajumuisha nyanja 20 tofauti za mawasiliano (Jedwali 1), kuanzia mashauriano ya afya hadi mazingira ya ugani yaliyotambuliwa kupitia mashauriano ya jamii kuwa muhimu kwa matumizi ya lugha nchini Uganda. Upana huu unawezesha tathmini ya mifumo ya MT kuvuka rejista mbalimbali, kuanzia hotuba rasmi za serikali hadi mazungumzo yasiyo rasmi ya sokoni.

Jedwali 4 linaonyesha utofauti wa lugha ulionaswa katika matukio haya kwa kuonyesha sentensi moja ya Kiingereza kutoka Scenario 10 (mwongozo wa ujenzi wa vitendo) iliyotafsiriwa katika lugha zinazowakilisha familia tatu kuu: Kibantu (mfano, Luganda, Lusoga), Kinilotiki (mfano, Acholi, Lango), na Kisudani cha Kati (mfano, Lugbara, Ma'di). Tafsiri hizi zinaonyesha tofauti za kimfumo katika mpangilio wa maneno, uchangamano wa kimofolojia, na upatanisho wa ngeli; sifa ambazo zinaleta changamoto tofauti kwa mifumo ya MT.

## 3.1 Utendaji wa Mfano wa Msingi

Tulitathmini mifano ya kibiashara iliyofungwa (GPT-4o, Gemini 2.5 Pro, Grok-3) na mbadala za uzani huria (Sunflower-14B/32B, DeepSeek-Chat, NLLB-1.3B) kwa kutumia chrF kama kipimo kikuu, ambacho hunasa vyema ufanano wa kimofolojia katika lugha ambatani kuliko BLEU (Popović, 2015).

Jedwali 5 linaonyesha utendaji wa wastani katika lugha zote 31. Mifano ya Sunflower inafikia alama za juu zaidi katika mwelekeo wote wa tafsiri, na Sunflower-32B ikionyesha ufanisi katika tafsiri kutoka lugha za ndani hadi Kiingereza (chrF=0.435) na Sunflower-14B ikifanya kazi vizuri zaidi kwa tafsiri kutoka Kiingereza hadi lugha za ndani (chrF=0.366). Hasa, mifano hii maalum ya kikanda hufanya vyema zaidi kuliko mifumo mikubwa ya kusudi la jumla. GPT-4o inafikia chrF ya 0.354 tu kwa xx→en na 0.235 kwa en→xx, ingawa ni kubwa zaidi kwa kiasi kikubwa kwa kiwango.

Tofauti hii ya utendaji inaonyesha changamoto za msingi katika mafunzo ya lugha nyingi kwa wingi. Mifano mikubwa iliyofunzwa katika mamia ya lugha lazima igawanye uwezo mdogo wa vigezo katika usambazaji tofauti, mara nyingi husababisha utendaji mdogo katika lugha zenye rasilimali chache ikilinganishwa na mbinu za kikanda zilizolenga (Conneau et al., 2020; Arivazhagan et al., 2019). Matokeo yetu yanapendekeza kwamba ubobezi wa kikanda unaozingatia uwezo wa mfano katika lugha zenye uhusiano wa kifani ndani ya eneo la kijiografia lenye mshikamano unaweza kutoa utendaji bora kwa lugha zisizowakilishwa ipasavyo.

## 3.2 Utendaji kwa Kila Familia ya Lugha

Utendaji hutofautiana kitaratibu kati ya familia za lugha (Jedwali 6). Ingawa mifano mingi inapata alama zinazokubalika katika lugha za Kibantu (wastani wa chrF 0.30-0.41), utendaji unashuka kwa lugha za Kiniloti na Kisudani cha Kati. GPT-4o inafikia chrF 0.323 kwenye lugha za Bantu lakini inashuka hadi 0.139 kwa Nilotic na 0.094 kwa lugha za Central Sudanic. Pengo hili la utendaji la mara 3-4 linaonyesha kutokuwa na usawa mkubwa katika mifumo ya sasa ya MT.

Kinyume chake, mifano ya Sunflower ina utendaji thabiti zaidi katika familia, na kupungua kidogo tu kutoka Bantu (0.413) hadi Nilotic (0.312) hadi Sudani ya Kati (0.299). Uthabiti huu unathibitisha ufanisi wa mafunzo kwenye makundi ya lugha yenye mwelekeo wa kikanda ambapo mifanano ya kimuundo inaruhusu uhamishaji wa kati ya lugha hata kwa lugha zenye rasilimali ndogo sana.

## 3.3 Matokeo ya Tathmini Inayozingatia Muktadha

Muundo wa mini-mfuatano uliwezesha uchanganuzi wa kimaudhui wa matukio ya kiwango cha mazungumzo. Ukaguzi wa mikono wa matokeo ya mfano na wazungumzaji asilia ulibaini mifumo mitatu ya kushindwa inayojirudia katika mifuatano midogo:

Makosa ya urejeleaji wa viwakilishi: Mara nyingi modeli zilishindwa kudumisha marejeleo thabiti ya viwakilishi katika sentensi. Katika hali ya 5 (ushauri wa matibabu), marejeo ya "mgonjwa" yalitafsiriwa kwa njia isiyolingana katika mtiririko wa sentensi tano, wakati mwingine kwa kubadili jinsia au namba za kisarufi (umoja/wingi) kwa njia isiyo sahihi.

Ukosefu wa uthabiti wa rejista: Katika hali rasmi (k.mf., Hali ya 13, hotuba za serikali), mifano ilizalisha rejista mchanganyiko, ikichanganya kwa njia isiyofaa miundo ya mazungumzo ya kawaida na rasmi ndani ya mpangilio huo huo.

Kutokuwa na mwelekeo wa kitamaduni: Maneno ya kiufundi na dhana maalum za kitamaduni mara nyingi yalikuwa yakitafsiriwa vibaya. Katika Hali 14 (ushauri wa kilimo), marejeleo ya mazoea ya jadi ya kilimo wakati mwingine yalitolewa kwa istilahi za kimjini au rasmi zisizofaa kwa miktadha ya ugani wa vijijini.

Jedwali 4: Mfano wa sentensi kutoka katika Hali 10 iliyotafsiriwa katika familia tatu za lugha, ikionyesha utofauti wa aina katika mpangilio wa maneno, muundo wa maneno, na mifumo ya makubaliano

p04-01.png

Jedwali 5: Alama za wastani za chrF katika lugha 31. Mifumo maalum ya kikanda inafanya vizuri zaidi kuliko mifumo ya matumizi ya jumla licha ya ukubwa mdogo

p04-02.png

Kushindwa huko kunakazia thamani ya SALT-31 kama zana ya uchunguzi wa kasoro. Wakati vipimo vya jumla vinatoa makadirio muhimu ya ubora, tathmini ya ngazi ya mazungumzo inaonyesha udhaifu wa kimfumo katika kushughulikia muktadha, hitaji muhimu kwa matumizi halisi ya mifumo ya MT katika mazingira ya mawasiliano ya Uganda.

## 4 Hitimisho

Tumeanzisha Seti ya Data ya Tathmini ya SALT-31, benchmark ya tafsiri ya mashine inayojua muktadha inayofunika lugha 31 za Uganda katika familia za lugha za Bantu, Nilotic, na Central Sudanic. Tofauti na seti za kawaida za tathmini ya kiwango cha sentensi, SALT-31 huunda majukumu ya tafsiri kama mfululizo wa sentensi tano zilizochaguliwa kutoka kwa hali 20 za mawasiliano halisi zinazoelezea matumizi ya lugha halisi nchini Uganda. Chaguo la kuunganisha sentensi pamoja kama nyaraka ndogo huruhusu tathmini ya modeli kuhusiana na utatuzi wa marejeleo, uthabiti wa rejista, na matukio ya msingi wa kitamaduni ambayo benchmark za kiwango cha sentensi haziwezi kunasa. Kwa sababu seti ya data inalenga katika mazingira ambayo lugha hizi kwa kawaida hutumiwa, vipimo vya tathmini husaidia kama viashiria vya uchunguzi wa uwezo wa mifano kushughulikia matumizi halisi ya ulimwengu wa kawaida - hata ingawa ukubwa mdogo wa seti ya data ina maana kwamba tathmini ya kina zaidi, na hasa tathmini ya kibinadamu na wazungumzaji asilia, kwa kawaida inahitajika kutathmini utayari kwa ajili ya kutumika katika mazingira ya uzalishaji.

Jedwali 6: Wastani wa chrF (en→xx) kwa familia ya lugha. Mifano ya matumizi ya jumla inaonyesha kupungua kwa utendaji mara 2-3 kwa lugha zisizo za Bantu, wakati Sunflower inabaki na ubora thabiti zaidi katika familia mbalimbali

p04-03.png

Tathmini ya mifumo ya kisasa zaidi ya MT kwenye SALT-31 inaonyesha mapengo makubwa katika utendaji. Wakati mifano maalum ya kikanda kama vile Sunflower hufikia utendaji thabiti katika vikundi vyote, mifumo ya matumizi ya jumla hufanya vibaya licha ya ukubwa wao. Tulishuhudia kushuka kwa kiasi kikubwa cha utendaji kwa mifano yote wakati wa kufanya tafsiri ya mashine kwa lugha hizi zenye rasilimali ndogo, ambazo data ya mafunzo ni chache sana.

Kazi ya baadaye itapanua SALT-31 ili kushughulikia mifumo ya ubadilishaji msimbo, tofauti za lahaja, na njia za usemi, na kuwezesha tathmini ya mifumo ya usemi-kwa-maandishi ambayo ni muhimu kwa Uganda ambapo lugha nyingi bado ni za mdomo. SALT-31 hutolewa waziwazi kwenye Hugging Face kusaidia tathmini inayoweza kurudiwa na vigezo vya kulinganisha.

## Mapungufu

SALT-31 ni ndogo (sentensi 100 za Kiingereza) na imeundwa kwa ajili ya tathmini inayodhibitiwa na inayojua muktadha na matumizi ya uchunguzi wa udhaifu wa modeli, badala ya kuwa seti ya data ambayo ingesaidia tathmini ya kina au mafunzo ya modeli. Ingawa hali zilizochaguliwa zimeandaliwa ili kuakisi mawasiliano halisi ya Uganda, haziwezi kufunika rejista zote za kijamii-lugha, tofauti za lahaja, au mifumo ya ubadilishaji msimbo inayopatikana katika lugha 31. Upanuzi wa siku zijazo utaongeza utofauti wa hali, kujumuisha miktadha mirefu, na kuongeza itifaki za ziada za tathmini zinazohusisha maamuzi ya binadamu.

## Shukrani

Tunatambua wanasayansi wa lugha, walimu, na watafsiri kutoka Chuo Kikuu cha Makerere ambao uzoefu wao ulifanya seti hii ya data iwezekane. Pia tunashukuru timu ya Sunbird AI kwa kusaidia katika utayarishaji, uwekaji mtandaoni, na tathmini ya seti ya data.

## Marejeo

Benjamin Akera, Jonathan Mukiibi, Lydia Sanyu Naggayi, Claire Babirye, Isaac Owomugisha, Solomon Nsumba, Joyce Nakatumba-Nabende, Engineer Bainomugisha, Ernest Mwebaze, and John Quinn. 2022. Machine translation for african languages: Community creation of datasets and models in uganda. In 3rd Workshop on African Natural Language Processing.

Benjamin Akera, Evelyn Nafula Ouma, Gilbert Yiga, Patrick Walukagga, Phionah Natukunda, Trevor Saaka, Solomon Nsumba, Lilian Teddy Nabukeera, Joel Muhanguzi, Imran Sekalala, and 1 others. 2025. Sunflower: A new approach to expanding coverage of african languages in large language models. arXiv preprint arXiv:2510.07203.

Naveen Arivazhagan, Ankur Bapna, Orhan Firat, Dmitry Lepikhin, Melvin Johnson, Maxim Krikun, Mia Xu Chen, Yuan Cao, George Foster, Colin Cherry, and 1 others. 2019. Massively multilingual neural machine translation in the wild: Findings and challenges. arXiv preprint arXiv:1907.05019.

Rachel Bawden, Rico Sennrich, Alexandra Birch, and Barry Haddow. 2018. Evaluating discourse phenomena in neural machine translation. In Proceedings of the 2018 Conference of the North American Chapter of the Association for Computational Linguistics: Human Language Technologies, Volume 1 (Long Papers), pages 1304-1313.

Alexis Conneau, Kartikay Khandelwal, Naman Goyal, Vishrav Chaudhary, Guillaume Wenzek, Francisco Guzmán, Edouard Grave, Myle Ott, Luke Zettlemoyer, and Veselin Stoyanov. 2020. Unsupervised cross-lingual representation learning at scale. In Proceedings of the 58th annual meeting of the association for computational linguistics, pages 8440-8451.

Naman Goyal, Cynthia Gao, Vishrav Chaudhary, PengJen Chen, Guillaume Wenzek, Da Ju, Sanjana Krishnan, Marc'Aurelio Ranzato, Francisco Guzmán, and Angela Fan. 2022. The flores-101 evaluation benchmark for low-resource and multilingual machine translation. Transactions of the Association for Computational Linguistics, 10:522-538.

Pratik Joshi, Sebastin Santy, Amar Budhiraja, Kalika Bali, and Monojit Choudhury. 2020. The state and fate of linguistic diversity and inclusion in the nlp world. arXiv preprint arXiv:2004.09095.

Maja Popović. 2015. chrf: character n-gram f-score for automatic mt evaluation. In Proceedings of the tenth workshop on statistical machine translation, pages 392-395.

SunbirdAI. 2023. Salt: Sunbird african language technology. https://github.com/SunbirdAI/salt.

Elena Voita, Pavel Serdyukov, Rico Sennrich, and Ivan Titov. 2018. Context-aware neural machine translation learns anaphora resolution. arXiv preprint arXiv:1805.10163.

Nekoto Wilhelmina, Marivate Vukosi, Matsila Tshinondiwa, Fasubaa Timi, Fagbohungbe Taiwo, Akinola Solomon Oluwole, Muhammad Shamsuddeen, Kabenamualu Salomon Kabongo, Osei Salomey, Sackey Freshia, and 1 others. 2020. Participatory research for low-resourced machine translation: A case study in african languages. Findings of the Association for Computational Linguistics: EMNLP 2020, pages 2144-2160.

## 5 Viambatisho

## Ingizo Linalotumika kwa Uzalishaji wa Hali

Tulitumia ingizo lifuatalo kuzalisha mfuatano mfupi wa Kiingereza kwa hali zote:

You are helping design a multilingual evaluation set for machine translation for use in Uganda. For each scenario, create a short dialogue or paragraph consisting of exactly 5 sentences, capturing natural, contextually realistic communication that would make sense in a Ugandan context. Use plain, accessible language, and keep the tone appropriate to the scenario (e.g., professional for business, conversational for daily life, etc.).

## B Orodha kamili ya lugha

Jedwali 7 linaonyesha orodha kamili ya lugha 31 lengwa, zilizopangwa kwa familia ya lugha.

p06-01.png

Jedwali 7: Orodha kamili ya lugha 31 lengwa katika SALT-31, zilizopangwa kwa familia ya lugha.
