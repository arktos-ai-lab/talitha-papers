> Machine translation (sw) of "ε KÚ <MASK>: Integrating Yorùbá cultural greetings into machine translation" by Idris Akinade, Jesujoba Alabi, David Adelani, Clement Odoje, Dietrich Klakow, https://arxiv.org/abs/2303.17972, licensed Creative Commons Attribution 4.0 International (https://creativecommons.org/licenses/by/4.0/). Translation by Ernst van Gassen (Arktos AI Lab), made with open models (fix-deepseek-v4-pro, fix-qwen3.6-27b, glossary, madlad-7b, opus-mt, qwen3.6-27b); checked against the original by automated review, and sentences with errors were replaced by another open-model translation; not reviewed by a human; changes were made.

## ε kú <mask>: Kuunganisha salamu za kitamaduni za Yorùbá katika tafsiri ya mashine

Idris Akinade, Jesujoba Alabi, David Adelani, Clement Odoje, Dietrich Klakow

**Taasisi**  
Idris Akinade1 ∗, Jesujoba O. Alabi2 ∗, David Ifeoluwa Adelani3,  
Clement Odoje1, and Dietrich Klakow2  
1Department of Linguistics and African Languages, University of Ibadan, Nigeria  
2Spoken Language Systems, Saarland University, Saarland Informatics Campus, Germany  
3University College London, United Kingdom  
  
, 

## Muhtasari

Makala hii inachunguza utendaji wa mifumo ya tafsiri ya mashine ya neva ya lugha nyingi (NMT) katika kutafsiri salamu za Kiyorùbá (ε kú <mask>), ambazo ni sehemu kubwa ya lugha na utamaduni wa Kiyorùbá, kwa Kiingereza. Ili kutathmini mifano hii, tunawasilisha IkiniYorùbá, seti ya data ya tafsiri ya Yorùbá-Kiingereza yenye baadhi ya salamu za Yorùbá, na mifano ya matumizi. Tulichambua utendaji wa mifumo tofauti ya NMT ya lugha nyingi ikiwemo Google Translate na NLLB na kuonyesha kuwa mifumo hii inatatizika kutafsiri kwa usahihi salamu za Yorùbá kwenda Kiingereza. Aidha, tuliufunza mfano wa Kiyorùbá-Kiingereza kwa kuuboresha mfano uliopo wa NMT kwenye mgawanyo wa mafunzo wa IkiniYorùbá na hii ilipata utendaji bora ikilinganishwa na mifano ya NMT ya lugha nyingi iliyofunzwa awali, ingawa ilifunzwa kwa kiasi kikubwa cha data.

## 1 Utangulizi

Katika miaka ya hivi karibuni, mifano ya tafsiri ya mashine ya neva ya lugha nyingi (NMT) imeonyesha uboreshaji mkubwa katika kutafsiri lugha zenye rasilimali nyingi na chache na imekuwa ikitumika kwa upana katika matumizi mbalimbali (Kudugunta et al., 2019; Aharoni et al., 2019; NLLB Team et al., 2022; Bapna et al., 2022). Licha ya maendeleo haya, mifano ya NMT bado inatatizika kutafsiri kwa usahihi misemo ya nahau (Fadaee et al., 2018; Baziotis et al., 2022), dhana za kitamaduni kama vile methali (Al-khresheh and AlMaaytah, 2018; Adelani et al., 2021), na salamu za kawaida, hasa katika lugha za Afrika kama Yorùbá– lugha ya Afrika Magharibi, ambayo ina urithi tajiri wa kitamaduni.

p01-01.png

Jedwali 1: Matokeo ya tafsiri ya mifano 3 tofauti ya NMT.

Jedwali 1 linaonyesha sentensi ya Kiyorùbá yenye maneno ya salamu yanayotumiwa mara kwa mara na watu wa Yorùbá, na tafsiri zinazolingana zilizotengenezwa kutoka mifumo mitatu ya lugha nyingi ya NMT, ambayo ni: NLLB ya Meta (NLLB Team et al., 2022), Google Translate, na mfano wetu wenyewe.

Uchunguzi wa matokeo ya mifano ya NLLB na Google Translate unaonyesha kwamba wote hushindwa kuzalisha tafsiri sahihi kwa sentensi ya ingizo. Sababu moja inayowezekana kwa hili ni ukosefu wa data ya mafunzo ya kutosha inayojumuisha aina hizi za salamu, hata ingawa zilifunzwa kwa kiasi kikubwa cha data ya lugha nyingi. Zaidi ya hayo, Kú, neno la kawaida katika aina hizi za salamu, lina fasiri mbili kuu ambazo zingeweza kumaanisha ama kifo ama pongezi, ikitegemea muktadha. Vilevile, mfumo wa kisintaksia wa tukio pia huamua maana ya kitenzi (aina ya kijalizo na kiambatisho), na hii ni kutokana na utata wa vitenzi vya Yorùbá. Kwa hivyo, inawezekana kwamba mifano hii ilifundishwa kwenye data na kú kuwa na maana ya kifo.

Ili kushughulikia suala hili, makala hii inawasilisha seti mpya ya data inayoitwa IkiniYorùbá, seti ya data ya tafsiri ya Yorùbá-Kiingereza ya salamu maarufu za Yorùbá. Tunatathmini utendaji wa mifumo ya NMT ya lugha nyingi iliyopo kwenye seti hii ya data, na matokeo yanaonyesha kwamba ingawa mifumo ya NMT ya lugha nyingi ya sasa ni nzuri katika kutafsiri sentensi za Yorùbá kwa Kiingereza, zinatatizika kutafsiri kwa usahihi salamu za Yorùbá, na kuonyesha haja ya utafiti zaidi katika kutafsiri dhana kama hizo za utamaduni katika lugha za Afrika zenye rasilimali chache.

## 2 Salamu za utamaduni wa Yorùbá

Yorùbá ni lugha inayozungumzwa na watu wa Yorùbá. Ni lugha asilia ya Nigeria, Benin na Togo yenye wasemaji zaidi ya milioni 40 (Eberhard et al., 2020). Yorùbá hutumia herufi 25 za Kilatini bila kujumuisha herufi za Kilatini (c, q, v, x na z), pamoja na herufi za ziada (ẹ, gb, ṣ, ọ). Yorùbá ni lugha ya toni yenye toni tatu: chini, kati na juu. Toni hizi zinawakilishwa na alama ya gravu (k.m. "à"), makroni ya hiari (k.m. "ā") na alama ya akuti (k.m. "á") mtawalia.

Salamu haziwezi kutenganishwa na watu wa Yorùbá kwa sababu ni muhimu kwa hisia za kwanza na hata zinachukuliwa kuwa sehemu ya utambulisho wa Yorùbá. Baada ya kufutwa kwa biashara ya watumwa mwanzoni mwa karne ya 19, wakazi wa Yorùbá waliokolewa na meli ya vita ya Uingereza walikaa Freetown, eneo la leo nchini Sierra Leone. Watu walianza kuziita salamu hizo kwa jina 'a kú', ambalo ni kipande kinachoambatanishwa na aina zote za salamu katika Kiyorùbá (Webster, 1966). Hii ni kwa sababu wakati msemaji wa Kiingereza atasema asubuhi njema, heri ya kuzaliwa, heri ya Krismasi, na kadhalika, watu wa Yorùbá watasema ẹ káàrọ̀, ẹ kú ọjọ́ ìbí, na ẹ kú ọdún kérésìmesì. Kurudiwa kwa ẹ kú katika mazungumzo yao ya kila siku ilisababisha jina la a kú.

Ẹ kú ina umuhimu wa semantiki sawa na 'good-', 'merry-' na 'happy-' katika salamu za Kiingereza. Bila kipande ẹ kú katika mfumo wa mawasiliano wa salamu, maarifa ya kitamaduni yanayoshirikishwa na wazungumzaji yatapotea.

Kimuundo, ẹ kú inaweza kuelezwa kisintaksia kuwa na uhusiano wa kiima na kiarifu, badala ya kuwa leksimu moja au kiambishi awali kama ilivyodaiwa na wataalamu wengi. Kwa kutumia lenzi ya uhusiano wa kiparadigma (de Saussure, 1983; Asher na Simpson, 1994), ẹ inaweza kubadilishwa na kiwakilishi chochote au kipengee cha nomino (kama ilivyoelezwa na wahusika) chenye sifa ya +binadamu na bado kinafaa kikamilifu. Sifa ya +binadamu ni muhimu kwa sababu pongezi zinalenga hasa binadamu na kú inahitaji kizuizi cha uteuzi ili kuchuja vipengele visivyo vya binadamu. Jedwali 2 linaonyesha baadhi ya miundo hii. Ni muhimu vilevile kutambua hapa kwamba ẹ kú inaweza pia kutumika kwa viumbe vya kiroho au viumbe vya kimetafizikia ambavyo katika umbo hili vinasikika kama uhuishaji.

p02-01.png

Jedwali 2: Baadhi ya ujenzi wa Ẹ kú

Kú kwa upande mwingine ni kiarifu elekezi kinachohitaji pongezi. Pongezi hiyo inaweza kuwa nomino inayoashiria wakati kama àárọ̀ (asubuhi), nomino inayodokeza msimu kama ọ̀ririn/òtútù (baridi), nomino inayoelekeza kwenye sherehe kama kérésìmesì (Krismasi), kitenzi kilichofanywa nomino kinachoelezea tukio au tendo kama ìjókòó (kukaa), na mengine mengi. Kuondoa pongezi katika ujenzi wa salamu kutabadilisha ufasiri wa usemi ambao pia unaweza kubadili maana ya kú hadi kifo.

## 3 Kazi Zinazohusiana

Maendeleo ya mifumo ya tafsiri ya mashine kwa lugha zenye rasilimali chache kama Yorùbá yameona kiasi kikubwa cha juhudi za utafiti katika miaka ya hivi karibuni. Mojawapo ya maeneo makuu ya mkazo imekuwa kuratibu seti za data za tafsiri kwa lugha hizi, ambazo zinakusanywa kwa kutumia mbinu za kiotomatiki au za mkono. Mifano ya seti za data zilizokusanywa kiotomatiki zinazojumuisha Yorùbá ni JW300 (Agić na Vulić, 2019), CCMatrix (Schwenk et al., 2021), na CCAligned (El-Kishky et al., 2020). Kwa upande mwingine, mifano ya seti za data zilizotafsiriwa kwa mikono kwa Yoruba ni pamoja na MENYO-20k (Adelani et al., 2021), MAFAND-MT (Adelani et al., 2022), FLORES-101 (Goyal et al., 2022), na NTREX (Federmann et al., 2022). Seti hizi za data zimekuwa muhimu katika utafiti, maendeleo, na uboreshaji wa mifumo ya tafsiri ya mashine kwa Yorùbá.

Kwa mfano, Adelani et al. (2021) walichunguza jinsi ubora wa data ya uwanja na matumizi ya diacritics, kipengele muhimu cha uandishi wa Yorùbá, huathiri tafsiri za Yorùbá-Kiingereza. Adebara et al. (2022) walichunguza ufanisi wa tafsiri ya mashine ya Yorùbá-Kiingereza katika kutafsiri nomino zisizo na alama (BN), kwa kulinganisha matokeo yaliyopatikana kutoka kwa kutumia mbinu za tafsiri ya mashine za takwimu na njia za neva. Adelani et al. (2022) walichunguza jinsi ya kutumia kwa ufanisi mifano iliyofunzwa awali kwa tafsiri ya lugha za Afrika ikiwemo Yorùbá. Licha ya majaribio ya kuunda seti za data na kutengeneza mifumo ya tafsiri kwa Kiyorùbá, kwa ufahamu wetu bora, ni Adelani et al. (2021) pekee waliyechunguza kipengele cha kitamaduni cha Kiyorùbá kwa kutathmini mifano yao kwenye methali za Kiyorùbá, ambazo ni sehemu muhimu ya utamaduni wa Kiyorùbá. Hata hivyo, utafiti huu haukuangalia jinsi mifano hii inavyofanya kazi katika kipengele kingine cha utamaduni ambacho ni salamu za Yorùbá. Zaidi ya hayo, inaonekana hakuna kazi za awali ambazo zimetathmini utendaji wa tafsiri ya mashine hasa kwa kipengele hiki cha lugha na kwa lugha nyingine. Kwa hiyo, katika kazi hii, tunachunguza utendaji wa mifano ya tafsiri ya Yorùbá-Kiingereza juu ya salamu za Yorùbá.

## 4 Korasi ya IkiniYorùbá

Seti ya data ya salamu: Tunawasilisha IkiniYorùbá, seti ya data ya tafsiri ya Yorùbá-Kiingereza kwa salamu za Yorùbá na matumizi yake katika muktadha mbalimbali, ikiwa na mifano sambamba 960. Mchakato wa kuratibu data ulihusisha hatua tatu muhimu. Kwanza, tulikusanya salamu za Yorùbá zinazotumika kwa kawaida zinazofunika hali mbalimbali kama vile wakati, msimu, sherehe, na zaidi, kama ilivyoelezwa katika Sehemu 2, na kutoa jumla ya salamu 160 za Yorùbá. Pili, tulitengeneza sentensi 5 tofauti za mfano kwa kila salamu, ambapo salamu hutumika katika muktadha, na wasemaji asilia wa lugha, na kutoa matumizi 800 kwa jumla. Hatimaye, tulimwomba mtafsiri mtaalamu kutafsiri data ya mbegu na matumizi hayo kwa Kiingereza. Tuligawanya data iliyotengenezwa katika mgawanyo wa mafunzo/uthibitishaji/majaribio wenye mifano 100/20/40 ya salamu za msingi. Kwa kila mfano katika mgawanyo, sentensi 5 za mfano zilizotengenezwa zimegawiwa kwa mgawanyo uleule.

Mkusanyiko wa data za mazungumzo: Kwa majaribio yetu, tulitumia sehemu ya mkusanyiko wa data za mazungumzo ya filamu za MENYO-20k (Adelani et al., 2020), ambayo ni mkusanyiko wa data za mazungumzo ya filamu za Kiingereza-Yorùbá zilizotafsiriwa na binadamu. Tulichagua seti hii ya data kwa sababu inajumuisha data ya mazungumzo.

Jedwali 3 linaonyesha mifano ya sentensi katika seti za data za IkiniYorùbá na Movie Transcript, wakati Jedwali 4 linaonyesha takwimu za seti hizi za data.

## 5 Majaribio

## 5.1 Mpangilio wa Majaribio

Salamu inacheza jukumu muhimu katika utamaduni wa Yorùbá na hutumika sana katika mazungumzo ya kila siku na watu wa Yorùbá. Kwa kila tendo, kuna njia ya kawaida ya kuwasalimia au kuwapongeza wale wanaohusika kwa kutumia neno Ẹ kú. Katika kazi hii, tunalinganisha mifumo kadhaa ya tafsiri iliyopo na kutathmini utendaji wao kwenye salamu za Yorùbá. Tunathibitisha ufanisi wa mifumo hii ya tafsiri kwa kuipima kwenye nakala za mazungumzo ya filamu, ambazo ni za asili ya mazungumzo. Hapa chini, tunaelezea majaribio yetu.

p03-01.png

Jedwali 3: Mifano ya jozi za sentensi kutoka kwenye data za IkiniYorùbá na za Movie Transcripts.

p03-02.png

Jedwali 4: mgawanyiko wa data

Modeli za Tafsiri: Katika utafiti huu, tunatathmini utendaji wa mifumo mitatu ya NMT ya lugha nyingi. Mifumo hii ilikuwa imefunzwa awali katika lugha mbalimbali, na ni NMT ya lugha nyingi ya Google, toleo lililoboreshwa la NLLB la Meta (NLLB Team et al., 2022) lenye vigezo 600M, na M2M-100 inayopatikana kwa umma (Fan et al., 2020) yenye vigezo 418M vilivyoboreshwa kwenye seti ya data ya MENYO-20k. Tulizalisha tafsiri kwa seti za majaribio kwa kutumia programu ya wavuti ya Google Translate, wakati kwa mifano ya M2M-100 na NLLB ya Meta, tulitumia maktaba ya HuggingFace transformers.

Usindikaji wa awali wa data na tathmini: Ili kusawazisha umbizo la seti mbili za data sambamba, tulibadilisha maandishi ya Kiyorùbá katika seti ya data kuwa Unicode Normalization Form Composition (NFC). Na ili kutathmini utendaji wa mifano kwa njia ya otomatiki, tulitumia alama ya BLEU (Papineni et al., 2002) iliyotekelezwa katika SacreBLEU (Post, 2018).

## 5.2 Matokeo ya majaribio

Jedwali 5 linaonyesha matokeo ya kutathmini mifano mitatu tofauti kwenye data mbili: sehemu ya majaribio ya IkiniYorùbá na Movie Transcripts. Mifano hiyo ilipata utendaji wa kushangaza kwenye data ya Movie Transcript kwa alama za juu za BLEU lakini vibaya kwenye data ya IkiniYorùbá kwa alama za chini sana. Hii inaonyesha ukosefu wao wa uwezo wa kutafsiri maudhui ya utamaduni wa Yorùbá kama vile salamu. Mfano uliofanya vizuri zaidi, M2M-100, ulikuwa na alama ya BLEU ya 34.70 kwenye data ya Movie Transcript kwani ulifunzwa kwenye data hii hii na waandishi wake. Hata hivyo, ilikuwa na alama ya 4.3 katika data ya salamu. Mfano bora wa pili, Google Translate, ulikuwa na pointi 3.65 chini ya mfano bora wa Movie Transcript. Ulifanya kazi vizuri zaidi kwenye data ya salamu kwa alama ya 9.47, ingawa bado ni chini ikilinganishwa na utendaji wake kwenye data ya Movie Transcript.

Aidha, tuliuboresha mfano wa M2M-100 kwenye IkiniYorùbá, Movie Transcripts, na mchanganyiko wa vyanzo vyote viwili vya data na tukatathmini mifano kwenye mgawanyo wa majaribio wa IkiniYorùbá. Matokeo yetu yanaonyesha kwamba kuboresha M2M-100 kwenye Movie Transcripts huboresha utendaji wa mfano kwenye IkiniYorùbá kwa pointi 1.92 BLEU ikilinganishwa na M2M-100 ya awali. Hata hivyo, utendaji bora ulipatikana wakati M2M-100 ilipoboreshwa kwenye mgawanyo wa mafunzo wa IkiniYorùbá, na alama ya BLEU ya 29.67. Uboreshaji wa M2M-100 kwenye mchanganyiko wa seti zote mbili za data haukupelekea uboreshaji wowote. Hatutathmini mfano wa M2M-100 ulioboreshwa kwenye data ya MovieTranscript kwa kutumia data ya MovieTranscript, kwa kuwa hilo lingesababisha kutathmini kwenye data ileile iliyotumika kwa mafunzo.

Ili kuelewa utendaji wa modeli binafsi kwenye seti ya majaribio ya IkiniYorùbá, tulifanya tathmini za kibinadamu za matokeo yaliyotafsiriwa kutoka Google Translate, NLLB, M2M-100, na M2M-100 iliyoboreshwa kwenye seti ya data ya IkiniYorùbá. Tuliwaomba wasemaji watatu wa asili wa Yorùbá wenye ufasaha wa Kiingereza kukadiria sentensi 240 za kila mfumo kulingana na vigezo viwili: utoshelevu (kwenye kiwango cha Likert cha 1 hadi 5) na uhifadhi wa maudhui ya utamaduni - CCP (kiwango cha binari cha 0 au 1). Hapa, utoshelevu unaelezea ni kiasi gani cha maana ya tafsiri rejea kilihifadhiwa katika matokeo ya MT, na CCP inaonyesha ikiwa salamu/pongezi ndani ya tafsiri zimehifadhiwa au la. Matokeo yanaonyesha kwamba mifumo ya NMT inapambana na kutafsiri salamu za Yorùbá kwa usahihi, na inathibitisha matokeo ya tathmini ya moja kwa moja, ikionyesha kwamba M2M-100 iliyoboreshwa kwa IkiniYorùbá inazidi mifano mingine yote. Kwa ujumla, tuligundua kuwa tathmini ya binadamu inaonyesha makubaliano ya wastani na tathmini ya kiotomatiki.

## 5.3 Uchambuzi wa ubora wa matokeo ya tafsiri

Katika Jedwali 6, tunawasilisha baadhi ya matokeo ya tafsiri kutoka kwa mifano tofauti kwa sentensi 5 za Kiyorùbá zilizochukuliwa kutoka kwa mgawanyo wa majaribio wa IkiniYorùbá.

Google Translate na NLLB hufanya vizuri katika baadhi ya hali kwa kuzalisha tafsiri zinazofanana na zinazofaa kimuktadha, kwa mfano, katika mifano ya pili na ya tatu. Google Translate ilitoa pato lililofanana zaidi na sentensi lengwa katika mfano wa kwanza. Mfano wetu katika kisa hiki ulitafsiri 'ọdún' (linalomaanisha 'mwaka' ukiwa peke yake au 'sherehe' linapotokea peke yake pamoja na ẹ kú) kwa uhuru kabisa 'àjínde' (linalomaanisha 'ufufuo' ukiwa peke yake). Kwa hivyo, 'sherehe ya ufufuo' inaonekana katika matokeo. NLLB inashindwa katika mfano huu, lakini katika mfano wa pili, inatoa tafsiri ya karibu zaidi ya muktadha wakati mfano wetu unapata kila kitu sawa isipokuwa 'àpèjẹ' ambayo imetafsiriwa kama 'mapokezi' badala ya 'karamu'.

Mfano wetu unazidi Google Translate na NLLB katika mfano wa tatu na wa nne. Ilizalisha matokeo karibu sawa na sentensi iliyokusudiwa, na hivyo kuonyesha uhifadhi wa maudhui ya kitamaduni na uwezo wa tafsiri ya semantiki iliyojifunza kutoka kwa data ya mafunzo. Kinyume chake, Google Translate na NLLB zote mbili hazikufanikiwa kutoa tafsiri sahihi. Mfano wa tatu ni uchunguzi kuhusu hali ya ustawi, na hivyo ni sahihi kutumia neno 'nzuri', na si 'amani'. Katika mfano wa nne, mfano wetu pia unaonyesha kuwa na uelewa wa matumizi ya muktadha wa kú kama pongezi ambayo Google Translate na NLLB walishindwa kufanya. Aidha, sawa na matokeo ya tathmini ya kiotomatiki, mfano wetu ulizalisha matokeo bora ikilinganishwa na M2M-100 ambayo ilikuwa mfano wa msingi ambao ulifundishwa, ikithibitisha uwezo wa mfano wa kujifunza kutoka kwa mifano michache ya mafunzo hata kwa lugha zenye rasilimali chache kama Yorùbá (Adelani et al., 2022).

p05-01.png

Jedwali 5: Utendaji wa mifano kwenye IkiniYorùbá na Movie Transcript. Mifano ya M2M-100 na NLLB ina vigezo vya 418M na 600M mtawalia. CCP ni Uhifadhi wa Maudhui ya Utamaduni na inaonyesha iwapo salamu/pongezi ndani ya sentensi za chanzo zimehifadhiwa au hazijahifadhiwa katika matokeo ya tafsiri.

p05-02.png

Jedwali 6: Mifano ya matokeo ya MT kwa mifano tofauti ya NMT. Mifano iliyochaguliwa kutoka kwa seti ya mtihani.

Hata hivyo, mifano yote ilishindwa katika mfano wa mwisho. Mifano ilijumuisha dhana ya sherehe au siku ya kuzaliwa katika matokeo yao, lakini hakuna hata mmoja uliweza kuzalisha matokeo ambayo yalikuwa sawa kabisa au sawa kisemantiki na sentensi lengwa.

Kosa lenye ufanano katika pato la mifumo yote isipokuwa M2M-100, ni kwamba walijaribu kutafsiri 'Olúwadámiláre' ambayo ni jina la mtu na haipaswi kutafsiriwa. Kwa hiyo, kuna uhitaji wa jitihada zaidi katika kusuluhisha kazi hii ya kutafsiri salamu, ama kwa kufanyiza data zaidi ama kusitawisha mfikio bora zaidi wa kutafsiri salamu hizo katika Kiingereza.

## 6 Hitimisho

Katika utafiti huu, tulichambua utendaji wa mifumo ya tafsiri ya mashine katika kutafsiri salamu za Yorùbá kuwa Kiingereza. Ili kufikia lengo hili, tulianzisha seti ya data mpya inayoitwa IkiniYorùbá, ambayo ina mkusanyiko wa salamu za Yorùbá na kesi zao za matumizi ya sentensi. Tulitathmini mifano mitatu ya tafsiri ya mashine inayopatikana kwa umma kwenye seti hii ya data na kugundua kuwa, licha ya uwezo wao wa kutafsiri maandishi mengine ya Yorùbá, walishindwa kutafsiri kwa usahihi salamu za Yorùbá, ambazo ni kipengele muhimu cha utamaduni wa Yorùbá. Katika utafiti wa baadaye, lengo letu ni kupanua seti ya data ya IkiniYorùbá kwa kuongeza salamu zaidi zinazotokana na taaluma na kuchunguza njia za kuboresha utendaji wa mifano ya tafsiri ya mashine na data hizi.

## Mapungufu

Moja ya vikwazo vikuu vya utafiti wetu ni ukosefu wa data sambamba kwa ajili ya salamu Yorùbá. Kwa hiyo, tulilazimika kuunda IkiniYorùbá, ambayo ina sentensi 960 sambamba na inaweza kuwa si mwakilishi wa salamu zote katika lugha ya Yorùbá ikiwa ni pamoja na salamu za kitaaluma. Pia, utafiti wetu haukuchunguza matumizi ya mbinu za kuondoa utata wa vitenzi au msingi wa maarifa ya nje, ili kuboresha utendaji wa mifano yetu. Tunaacha hizi kwa utafiti wa siku zijazo.

## Shukrani

Tunamshukuru Dr. Ezekiel Soremekun kwa majadiliano ya awali yaliyopelekea kazi hii. Tunashukuru kwa maoni kutoka kwa Dk. Rachel Bawden, Vagrant Gautam na maoni ya wakaguzi wasiojulikana kutoka AfricaNLP na C3NLP. Aidha, tungependa kuwashukuru Timileyin Adewusi, Ganiyat Afolabi, na Oluwatosin Koya ambao walishiriki katika mchakato wa tathmini ya binadamu. Jesujoba Alabi alifadhiliwa kwa sehemu na mradi wa BMBF SLIK chini ya ruzuku 01IS22015C ya Wizara ya Shirikisho ya Elimu na Utafiti. David Adelani anatambua msaada wa mpango wa DeepMind Academic Fellowship.

## Maelezo

∗ Mchango sawa.

1 Kwa urahisi wa nukuu katika kichwa, tunatumia ε – uwakilishi wa herufi ya Kiyorùbá ya Benin ya Ẹ (inayotumika Nigeria), na <mask> hutoa muktadha wa salamu.

2 https://translate.google.com/ ilitathminiwa tarehe 23 Januari 2023

3 https://translate.google.com/ ilitathminiwa tarehe 23 Januari 2023

4 https://github.com/huggingface/transformers

5 case:mixed|eff:no|tok:13a|smooth:exp|version:2.3.1

6 inatafsiriwa kuwa: ‘Bwana amenihesabia haki’, lakini mifano bado ilishindwa katika kesi hii.

## Marejeo

Ife Adebara, Muhammad Abdul-Mageed, and Miikka Silfverberg. 2022. Linguistically-motivated Yorùbá-English machine translation. In Proceedings of the 29th International Conference on Computational Linguistics, pages 5066–5075, Gyeongju, Republic of Korea. International Committee on Computational Linguistics.

David Adelani, Jesujoba Alabi, Angela Fan, Julia Kreutzer, Xiaoyu Shen, Machel Reid, Dana Ruiter, Dietrich Klakow, Peter Nabende, Ernie Chang, Tajuddeen Gwadabe, Freshia Sackey, Bonaventure F. P. Dossou, Chris Emezue, Colin Leong, Michael Beukman, Shamsuddeen Muhammad, Guyo Jarso, Oreen Yousuf, Andre Niyongabo Rubungo, Gilles Hacheme, Eric Peter Wairagala, Muhammad Umair Nasir, Benjamin Ajibade, Tunde Ajayi, Yvonne Gitau, Jade Abbott, Mohamed Ahmed, Millicent Ochieng, Anuoluwapo Aremu, Perez Ogayo, Jonathan Mukiibi, Fatoumata Ouoba Kabore, Godson Kalipe, Derguene Mbaye, Allahsera Auguste Tapo, Victoire Memdjokam Koagne, Edwin Munkoh-Buabeng, Valencia Wagner, Idris Abdulmumin, Ayodele Awokoya, Happy Buzaaba, Blessing Sibanda, Andiswa Bukula, and Sam Manthalu. 2022. A few thousand translations go a long way! leveraging pre-trained models for African news translation. In Proceedings of the 2022 Conference of the North American Chapter of the Association for Computational Linguistics: Human Language Technologies, pages 3053–3070, Seattle, United States. Association for Computational Linguistics.

David Adelani, Dana Ruiter, Jesujoba Alabi, Damilola Adebonojo, Adesina Ayeni, Mofe Adeyemi, Ayodele Esther Awokoya, and Cristina España-Bonet. 2021. The effect of domain and diacritics in Yoruba–English neural machine translation. In Proceedings of Machine Translation Summit XVIII: Research Track, pages 61–75, Virtual. Association for Machine Translation in the Americas.

David Ifeoluwa Adelani, Dana Ruiter, Jesujoba Oluwadara Alabi, Damilola Adebonojo, Adesina Ayeni, Mofetoluwa Adeyemi, Ayodele Awokoya, and Cristina España-Bonet. 2020. Menyo-20k: A multi-domain english-yorùbá corpus for machine translation and domain adaptation. ArXiv, abs/2103.08647.

Željko Agić and Ivan Vulić. 2019. JW300: A wide-coverage parallel corpus for low-resource languages. In Proceedings of the 57th Annual Meeting of the Association for Computational Linguistics, pages 3204–3210, Florence, Italy. Association for Computational Linguistics.

Roee Aharoni, Melvin Johnson, and Orhan Firat. 2019. Massively multilingual neural machine translation. In Proceedings of the 2019 Conference of the North American Chapter of the Association for Computational Linguistics: Human Language Technologies, Volume 1 (Long and Short Papers), pages 3874–3884, Minneapolis, Minnesota. Association for Computational Linguistics.

Mohammad H. Al-khresheh and Shahab A. AlMaaytah. 2018. English proverbs into arabic through machine translation. International Journal of Applied Linguistics and English Literature.

R.E. Asher and J.M.Y. Simpson. 1994. The Encyclopedia of Language and Linguistics. Number Bd. 9 in The Encyclopedia of Language and Linguistics. Pergamon Press.

Ankur Bapna, Isaac Caswell, Julia Kreutzer, Orhan Firat, Daan van Esch, Aditya Siddhant, Mengmeng Niu, Pallavi Nikhil Baljekar, Xavier Garcia, Wolfgang Macherey, Theresa Breiner, Vera Saldinger Axelrod, Jason Riesa, Yuan Cao, Mia Chen, Klaus Macherey, Maxim Krikun, Pidong Wang, Alexander Gutkin, Apu Shah, Yanping Huang, Zhifeng Chen, Yonghui Wu, and Macduff Richard Hughes. 2022. Building machine translation systems for the next thousand languages. Technical report, Google Research.

Christos Baziotis, Prashant Mathur, and Eva Hasler. 2022. Automatic evaluation and analysis of idioms in neural machine translation.

Ferdinand de Saussure. 1983. Course in general linguistics. (trans. Roy Harris).

David M. Eberhard, Gary F. Simons, and Charles D. Fennig (eds.). 2020. Ethnologue: Languages of the world. twenty-third edition.

Ahmed El-Kishky, Vishrav Chaudhary, Francisco Guzmán, and Philipp Koehn. 2020. CCAligned: A massive collection of cross-lingual web-document pairs. In Proceedings of the 2020 Conference on Empirical Methods in Natural Language Processing (EMNLP), pages 5960–5969, Online. Association for Computational Linguistics.

Marzieh Fadaee, Arianna Bisazza, and Christof Monz. 2018. Examining the tip of the iceberg: A data set for idiom translation. In Proceedings of the Eleventh International Conference on Language Resources and Evaluation (LREC 2018), Miyazaki, Japan. European Language Resources Association (ELRA).

Angela Fan, Shruti Bhosale, Holger Schwenk, Zhiyi Ma, Ahmed El-Kishky, Siddharth Goyal, Mandeep Baines, Onur Celebi, Guillaume Wenzek, Vishrav Chaudhary, Naman Goyal, Tom Birch, Vitaliy Liptchinsky, Sergey Edunov, Edouard Grave, Michael Auli, and Armand Joulin. 2020. Beyond english-centric multilingual machine translation. arXiv preprint.

Christian Federmann, Tom Kocmi, and Ying Xin. 2022. NTREX-128 – news test references for MT evaluation of 128 languages. In Proceedings of the First Workshop on Scaling Up Multilingual Evaluation, pages 21–24, Online. Association for Computational Linguistics.

Naman Goyal, Cynthia Gao, Vishrav Chaudhary, Peng-Jen Chen, Guillaume Wenzek, Da Ju, Sanjana Krishnan, Marc'Aurelio Ranzato, Francisco Guzmán, and Angela Fan. 2022. The Flores-101 evaluation benchmark for low-resource and multilingual machine translation. Transactions of the Association for Computational Linguistics, 10:522–538.

Sneha Kudugunta, Ankur Bapna, Isaac Caswell, and Orhan Firat. 2019. Investigating multilingual NMT representations at scale. In Proceedings of the 2019 Conference on Empirical Methods in Natural Language Processing and the 9th International Joint Conference on Natural Language Processing (EMNLP-IJCNLP), pages 1565–1575, Hong Kong, China. Association for Computational Linguistics.

NLLB Team, Marta R. Costa-jussà, James Cross, Onur Çelebi, Maha Elbayad, Kenneth Heafield, Kevin Heffernan, Elahe Kalbassi, Janice Lam, Daniel Licht, Jean Maillard, Anna Sun, Skyler Wang, Guillaume Wenzek, Al Youngblood, Bapi Akula, Loic Barrault, Gabriel Mejia-Gonzalez, Prangthip Hansanti, John Hoffman, Semarley Jarrett, Kaushik Ram Sadagopan, Dirk Rowe, Shannon Spruit, Chau Tran, Pierre Andrews, Necip Fazil Ayan, Shruti Bhosale, Sergey Edunov, Angela Fan, Cynthia Gao, Vedanuj Goswami, Francisco Guzmán, Philipp Koehn, Alexandre Mourachko, Christophe Ropers, Safiyyah Saleem, Holger Schwenk, and Jeff Wang. 2022. No language left behind: Scaling human-centered machine translation.

Kishore Papineni, Salim Roukos, Todd Ward, and Wei-Jing Zhu. 2002. Bleu: a method for automatic evaluation of machine translation. In Proceedings of the 40th Annual Meeting of the Association for Computational Linguistics, pages 311–318, Philadelphia, Pennsylvania, USA. Association for Computational Linguistics.

Matt Post. 2018. A call for clarity in reporting BLEU scores. In Proceedings of the Third Conference on Machine Translation: Research Papers, pages 186–191, Brussels, Belgium. Association for Computational Linguistics.

Holger Schwenk, Guillaume Wenzek, Sergey Edunov, Edouard Grave, Armand Joulin, and Angela Fan. 2021. CCMatrix: Mining billions of high-quality parallel sentences on the web. In Proceedings of the 59th Annual Meeting of the Association for Computational Linguistics and the 11th International Joint Conference on Natural Language Processing (Volume 1: Long Papers), pages 6490–6500, Online. Association for Computational Linguistics.

J. B. Webster. 1966. A preface to modern nigeria: The 'sierra leonians' in yoruba, 1830–1890. by jean herskovits kopytoff. Africa, 36(4):452–453.
