> Machine translation (sw) of "Dealing with the Hard Facts of Low-Resource African NLP" by Yacouba Diarra, Nouhoum Souleymane Coulibaly, Panga Azazia Kamaté, Madani Amadou Tall, Emmanuel Élisé Koné, Aymane Dembélé, Michael Leventhal, https://aclanthology.org/2026.africanlp-main.1/, licensed Creative Commons Attribution 4.0 International (https://creativecommons.org/licenses/by/4.0/). Translation by Ernst van Gassen (Arktos AI Lab), made with open models (fix-deepseek-v4-pro, fix-qwen3.5-397b, glossary, madlad-7b, opus-mt, qwen3.6-27b); checked against the original by automated review, and sentences with errors were replaced by another open-model translation; not reviewed by a human; changes were made.

## Kukabiliana na ukweli mgumu wa NLP ya Afrika yenye rasilimali chache

Yacouba Diarra, Nouhoum Souleymane Coulibaly, Panga Azazia Kamaté, Madani Amadou Tall, Emmanuel Élisé Koné, Aymane Dembélé, Michael Leventhal

**Taasisi**  
Yacouba Diarra, Nouhoum Souleymane Coulibaly, Panga Azazia Kamaté,  
Madani Amadou Tall, Emmanuel Élisé Koné, Aymane Dembélé, Michael Leventhal  
RobotsMali AI4D Lab, Bamako, Mali; Correspondence: 

## Muhtasari

Uundaji wa seti za data za mazungumzo, mifano, na mifumo ya tathmini kwa lugha zenye rasilimali chache unabaki kuwa changamoto kutokana na ukosefu wa msingi mpana wa uzoefu unaohusika. Makala hii inaripoti kuhusu ukusanyaji wa uwandani wa masaa 612 ya hotuba ya kujitokea katika lugha ya Bambara, lugha ya Afrika ya Magharibi yenye rasilimali chache; ufafanuzi wa nusu ya kiotomatiki wa seti hiyo ya data kwa unukuzi; uundaji wa mifano kadhaa ya lugha moja iliyobanwa sana na midogo kwa kutumia seti ya data; na tathmini ya kiotomatiki na ya kibinadamu ya matokeo yao. Tunatoa mapendekezo ya vitendo kwa itifaki za ukusanyaji wa data, ufafanuzi, na usanifu wa modeli, na pia ushahidi wa umuhimu wa kufanya tathmini ya kibinadamu. Mbali na seti kuu ya data, seti nyingi za data za tathmini, mifano, na msimbo zinapatikana kwa umma.

## 1 Utangulizi

Mifumo ya ASR kutoka mwanzo hadi mwisho (E2E-ASR) kwa lugha zenye kiasi kikubwa cha data ya maandishi, hasa Kiingereza, zimepata utendaji wa kiwango cha binadamu katika vipimo kadhaa (Xiong et al., 2016). Kinyume chake, mafunzo ya E2E-ASR kwa lugha zenye rasilimali chache bado ni changamoto kutokana na kiasi kikubwa cha data iliyo na lebo na rasilimali za kikokotozi zinazohitajika na usanifu wa kisasa wa kujifunza kwa kina (Kaplan et al., 2020).

Hadi karibuni, data iliyolinganishwa kwa lugha za Afrika kwa ajili ya ASR ilikuwepo tu kama sehemu ndogo sana ya data seti kubwa za lugha nyingi, mara nyingi hasa kwa madhumuni ya kupima viwango (Ardila et al., 2020; Goyal et al., 2022), badala ya kwa ajili ya kufunza mifano inayolengwa kutumika katika mifumo inayotambua hotuba halisi ya ulimwengu. Hakuna mfano wazi wa ASR unaowepo kwa wingi mkubwa wa lugha zaidi ya 2000 kwenye bara hilo.

Katika kutafuta kile wanachokiita "omnilingualism", Meta ilitoa vifurushi vya modeli vya Massively Multilingual Speech (Pratap et al., 2023) na Omnilingual ASR (Omnilingual ASR Team et al., 2025) mwaka 2023 na 2025. Njia yao ilitumia ujifunzaji wa kujisimamia kwa kiwango kikubwa (Baevski et al., 2020) na urekebishaji kwenye seti ndogo za data zilizo na lebo, zinazojumuisha, hasa, rekodi za kusoma maandiko ya kidini zilizopatikana kwa umma katika toleo la 2023, na data iliyopatikana kutoka kwa data iliyokusanywa na jamii katika toleo la 2025. Mradi huu ulitoa kiwango fulani cha uwezo wa ASR kwa lugha nyingi za Afrika na za nje ya Afrika kwa mara ya kwanza. Ingawa ni maendeleo chanya, kuna data chini ya masaa 50 kwa lugha nyingi kati ya hizo, baadhi zikiwa na chini ya masaa 10, sehemu ndogo sana ya masaa 120,710 ambazo modeli za kurekebisha kwa usimamizi (SFT) zilielimishwa. Kisimbuzi msingi kinachojisimamia chenyewe (mfano wa wav2vec 2.0 wenye vigezo 7B) kilifunzwa kwa takriban saa milioni 4.3 za sauti zisizo na lebo (Omnilingual ASR Team et al., 2025).

Kuhusu Bambara, lugha ya Manding inayozungumzwa katika nchi kadhaa za Afrika Magharibi (hasa katika Mali), yenye wasemaji zaidi ya milioni 15 wa L1 na L2 na uwezo wa kuelewana kwa pamoja na Malinke, Dioula, na Mandinka, ambazo zinazungumzwa na watu milioni 25 wengine, maendeleo ya teknolojia ya utambuzi wa usemi ingeweza kuathiri idadi ya watu takriban milioni 40 (Eberhard et al., 2023). Hata hivyo, kama lugha yenye viwango vya chini vya kusoma na kuandika na inayotumika zaidi kwa mazungumzo, unukuzi wa Kibambara ni tatizo gumu: wazungumzaji wachache wanaweza kuiandika, na hata wale wanaoweza hawana uwezo wa kufanya hivyo kwa haraka na kwa urahisi (Diarra et al., 2025b).

Seti ya Data ya Usemi ya Lugha Nyingi ya CMU Wilderness, seti ya data ya sentensi na rekodi za sauti zilizolinganishwa kwa takriban lugha 700 kulingana na usomaji wa Agano Jipya, ni, kwa kadiri ya ufahamu wetu, mtajo wa kwanza wa Kibambara katika korasi za usemi zilizoandaliwa hasa kufunza vielelezo vya usanisi wa usemi (Black, 2019). Seti ya data hiyo haikutolewa kamwe kama rasilimali iliyo wazi. Jeli-ASR, korasi ya masaa 30 ya hadithi za griot pamoja na unukuzi wake na tafsiri za Kifaransa, hadi sasa imekuwa seti pekee ya data ya ASR wazi kwa Bambara (Diarra et al., 2022). Tangu kutolewa kwake mwaka 2022, Jeli-ASR imesababisha kuundwa kwa seti za data zinazotokana nayo na imesaidia uundaji wa mifano ya kwanza ya ASR iliyotolewa wazi kwa Bambara kwenye Hugging Face.

Mradi wa African Next Voices (ANV), ulioanzishwa na mtandao wa vyuo vikuu na mashirika ya Afrika, hivi karibuni ulitoa kile kinachodhaniwa kuwa ni seti kubwa zaidi ya data ya lugha za Afrika kwa ajili ya AI hadi sasa (Marivate et al., 2025), na zaidi bado kuchapishwa. Mradi huo una lengo la kurekodi na kunakili zaidi ya saa 9,000 za hotuba katika lugha 18 kote Afrika Kusini, Kenya, Nigeria, na Mali (baada ya Bambara kukamilisha orodha hiyo kama nyongeza baadaye).

Katika makala hii, tunawasilisha sehemu ya Bambara ya mpango huu ambapo tumekusanya na kuandika masaa 612 ya mazungumzo ya Bambara yaliyokusanywa katika sehemu ya kusini ya Mali. Tunashiriki takwimu na metadata kuhusu seti ya data, mchakato wa ukusanyaji na matokeo ya majaribio yetu ya ASR na mifano iliyorekebishwa kwa undani na kujaribiwa kwenye sehemu ndogo ya masaa 101.

## 2 Ukusanyaji wa Data na Ufafanuzi

Katika hatua ya kurekodi sauti, tulifuata mbinu sawa na Emezue et al., kwa kutumia wawezeshaji: watu binafsi wenye ujuzi wa lugha - L1 au L2 - ambao tuliwafundisha miongozo ya ukusanyaji wa data na matumizi ya programu yetu ya ukusanyaji wa data. Mwongozo ulijumuisha mahitaji ya mazingira ya kurekodi, ukaguzi wa ubora kwa kelele za nyuma, na usimamizi wa michango ya washiriki kuhusu ubora wa sauti, kubaki kwenye mada, na kupunguza uchanganyaji wa lugha hadi Kifaransa. Matamshi, ambayo mara nyingi huwa tatizo wakati rekodi zinategemea hotuba iliyosomwa, hayakuwa tatizo hapa, kwani tulirekodi hotuba ya moja kwa moja kuhusu mada zinazojulikana kutoka kwa wachangiaji wa L1/L2. Kwa jumla, tulikusanya masaa 626.32 ya sauti na kusindika masaa 612 ili kuunda seti ya data.

Rekodi za asili zikagawanywa kisha kwa kutumia mfano wazi wa kutambua shughuli ya sauti wa Silero VAD (Silero Team, 2024), zikibaki wastani wa asilimia 70 ya muda wa awali na kutoa masaa 423 ya vipande vya hotuba vinavyotoka kuanzia milisekunde 240 hadi sekunde 30. Hatua hii pia iliondoa kimya kirefu na usemi usiosikika kutoka kwenye rekodi, ikiongeza kiwango cha usemi unaoweza kutumika kwa ajili ya mkondo wa unukuzi na kuondoa ulazima wa ugawaji wa kiwimbi kwa mkono (Li et al., 2019). Karibu vipande vyote ni vya mzungumzaji mmoja, ingawa idadi ndogo ya rekodi inajumuisha hotuba fupi ya mwezeshaji; mwingiliano wa sauti ni nadra. Sehemu hizo ziliandikwa kwanza kwa kutumia RobotsMali/soloni-114m-tdt-ctc-v0, na waandishi wa binadamu walipewa kazi ya kupitia na kurekebisha nakala hizi zilizotengenezwa kwa mfano badala ya kuandika kutoka mwanzo. Kisha tuliifanyia marekebisho mazuri modeli ya RobotsMali/soloni-114m-tdt-ctc-v2 kwa kutumia saa 98 za maandishi yaliyosahihishwa na binadamu na kuandika upya vipande kwa modeli hii. Vipimo vya WER na CER vilitumika kulinganisha seti mbili za unukuzi, na mapitio ya binadamu na marekebisho yaliendelea kwenye matokeo ya mfano mpya kwa kipindi cha muda ili kutathmini athari zake kwenye mchakato wa ufafanuzi (Sehemu ya 5.2). Maelezo zaidi kuhusu mwongozo wa uandishi na kiolesura cha lebo yanatolewa katika Viambatisho A na B.

## 3 Seti ya Data ya ANV Bambara

Seti ya Data ya African Next Voices ni korasi kubwa zaidi ya wazi ya ASR ya Kibambara iliyokusanywa hadi sasa. Yakiundwa na usemi wa asili, wa kujitokeza, mara nyingi kutoka kwa watu wenye ujuzi mkubwa katika nyanja kama vile afya, kilimo, sekta ya chakula, sanaa, na zaidi, tumenasa taswira ya kina na halisi ya jamii na utamaduni wa Mali katika Kibambara kiasi cha usafi, huku ubadilishaji msimbo wa kawaida kwenda Kifaransa ukipunguzwa kadiri iwezekanavyo. Ukusanyaji wa seti ya data ulipangwa pia ili kupunguza tofauti za matamshi na mitindo ya kuzungumza, ukizingatia maeneo ya kusini mwa Mali, karibu na mji mkuu. Ingawa seti ya data inayowakilisha kwa ukweli ingejumuisha kubadilishana msimbo na tofauti za lafudhi za kikanda, lengo lililowekwa kwa ANV lilikuwa ni kukusanya data homojeni ambayo ingerahisisha mafunzo na kutoa msingi kwa kundi la lugha zenye rasilimali chache zenye msaada mdogo wa NLP.

## 3.1 Wasifu wa Seti ya Data

Seti ya data ina wasemaji 512 tofauti kutoka Bamako, mji mkuu, na maeneo manne yaliyo kati ya kilomita 25 na 300 kutoka Bamako: Ségou, Sikasso, Bagineda, na Bougouni. Kielelezo 1 kinatoa muhtasari wa usambazaji wa jinsia, umri, eneo, na mada katika seti ya data. Kategoria ya "Mengineyo" inajumuisha mada zinazoanzia elimu hadi kanuni za kijamii na imani, historia, viwanda, sanaa, na mavazi. Usambazaji wa wasemaji haulingani kijinsia, unaoonyesha vikwazo vya utamaduni na usalama wakati wa ukusanyaji.

p03-01.png

Kielelezo 1: Chati za muhtasari wa takwimu za seti ya data ya African Next Voices Bambara: Usambazaji wa Umri, Jinsia, Mkoa na mada. Chati tatu za kwanza zimehesabiwa kwa kuzingatia idadi ya wasemaji huku usambazaji wa mada ukionyeshwa kwa muda. Maeneo yanayowakilishwa kama 'others' yanarejelea maeneo ya vijijini/vijiji karibu na mikoa mingine 5 kuu.

Muda wa wastani wa sehemu ni ≈ sekunde 2. Vipande vifupi kuliko sekunde moja havikupakiwa katika mkondo wa ufafanuzi kwa sababu mara nyingi hujumuisha semi sanifu, viashiria vya mazungumzo na majibu ya kawaida ya maneno 1 hadi 3 kama vile nse, nba (jibu la mwanamke au mwanamume kwa salamu), ayiwa (neno linalotumika kueleza makubaliano au kufunga) au nka (lakini). Sehemu hizi fupi huandikwa kwa usahihi na mifano kwa viwango vya makosa ya chini zaidi kuliko matamko marefu, mapya (Tall, 2025). Zinachangia asilimia kubwa ya seti nzima ya data kiasi kwamba kuzijumuisha kungepotosha vipimo vya WER/CER bila kuchangia utendaji wa ASR. Seti ya data ya Hugging Face imegawanywa katika seti ndogo 3 zinazojumlisha vipindi vya usemi 874,762 vinavyojumlisha takriban masaa 423. Kila seti ndogo ina sehemu za sauti na seti mbili za unukuzi zinazoambatana zilizowekewa lebo ama v1, zilizoundwa na soloni-v0, zilizofunzwa hasa kwa kutumia Jeli-asr, na v2 zilizoundwa na soloni-v2, zilizorekebishwa kwa kina kutoka soloni-v0 kwa kutumia masaa 98 ya sehemu na unukuzi zilizosahihishwa na binadamu zilizokusanywa katika kipindi cha mradi.

Sehemu ndogo 'iliyosahihishwa na binadamu': Sehemu ndogo ya saa 159 (matamshi 260,008) yenye unukuzi uliopitiwa, kusahihishwa na kuhalalishwa na binadamu. Sehemu hii ndiyo pekee yenye sifa ya 'text' iliyo na unukuzi uliopitia ukaguzi na usahihishaji wa binadamu.

Sehemu ndogo ya 'model-annotated': Sehemu ndogo ya saa 212 (matamshi 355,571) ambayo ina unukuzi zilizotengenezwa na mfano ambazo hazijachunguzwa na binadamu. Sehemu hii ina lebo za v1 na v2 tu zinazolingana na mfano uliotumika kutengeneza unukuzi.

Sehemu ndogo ya 'fupi': Sehemu ndogo ya saa 52 (matamshi 259,183) yenye muda wa chini ya sekunde moja ambayo tumeichuja kutoka kwenye mkusanyiko wa visehemu vitakavyofanyiwa ufafanuzi. Matamshi hayo mafupi yamefafanuliwa na modeli na yana lebo za v1 na v2.

Tumeshaachilia pia seti ya data asilia ya masaa 612 inayojumuisha rekodi ghafi 1777 zenye urefu kati ya sekunde 8 hadi saa 1.48, pamoja na mihuri yote ya wakati ya vipande husika, metadata iliyofutilia mbali maelezo binafsi, matokeo ya ukaguzi wa ubora wa SNR na msimbo wote wa utayarishaji wa awali.

## 3.2 Uwiano wa Ishara-Kelele kama Kiashiria cha Ubora wa Sauti

Tunatumia mbinu inayotegemea Ugunduzi wa Shughuli ya Sauti (VAD) kukadiria SNR. Matokeo ya VAD hutumika kutenganisha ishara kuwa maeneo mawili tofauti: shughuli ya hotuba (vad[n] = 1) na hali ya kutokuwa na sauti (vad[n] = 0). Tunatumia VAD kukadiria nguvu ya hotuba na kelele badala ya njia inayotegemea histogram kama vile njia ya kawaida ya SNR ya NIST. Katika mpangilio wetu, SNR inafafanuliwa, kwa kutumia VAD, kama uwiano kati ya nguvu ya hotuba iliyokadiriwa (kutoka maeneo ya shughuli ya hotuba) na nguvu ya kelele iliyokadiriwa (kawaida nguvu wastani katika maeneo ya utulivu) kutoka kurekodi moja (Vondrasek na Pollák, 2005; Silero Team, 2024.) Kielelezo 2 kinaonyesha usambazaji wa thamani za SNR kutoka kurekodi zisizogawanyika katika seti ya data.

p04-01.png

Kielelezo 2: Usambazaji wa msongamano wa viwango vya Uwiano wa Ishara-kwa-Kelele katika seti ya data ya African Next Voices Bambara. Kumbuka kuwa viwango vya SNR havina mipaka.

Ufafanuzi wa kawaida wa SNR hutoa usambazaji tofauti wa thamani kuliko makadirio yanayotegemea VAD, kwa hivyo tunafuata Xu et al., ambao wanaripoti SNR zinazotegemea VAD kwa aina na viwango kadhaa vya kelele katika 5, 10, na 20 dB na kuchukulia 30 dB kama hotuba safi; Jedwali 1 linaweka rekodi zetu katika makundi matano kwa kutumia vizingiti vilivyotokana na pointi zao za data. Tunapendelea SNR iliyotegemea VAD hapa kwa sababu utendaji wa ASR unategemea ubora wa fremu za hotuba badala ya wimbi lote, ikiwa ni pamoja na utulivu. Kukadiria nguvu ya ishara juu ya maeneo ya hotuba yaliyotambuliwa na VAD na nguvu ya kelele juu ya maeneo yasiyo ya hotuba hutoa kipimo cha SNR kinachoakisi vizuri zaidi ugumu wa utambuzi katika korasi yetu ndogo na huturuhusu kuhifadhi na kuweka kipaumbele sehemu za hotuba zenye ubora wa juu kutoka kwenye faili zenye kelele.

p04-02.png

Jedwali 1: Usambazaji wa Rekodi za Sauti kwa Kategoria ya Uwiano wa Ishara kwa Kelele (SNR).

71.75% ya rekodi za sauti zinaingia katika makundi ya 'SNR ya Juu' hadi 'SNR ya Juu Sana'; hii inaonyesha kuwa seti ya data inajumuisha rekodi za sauti safi kwa kiasi.

## 4 Majaribio ya ASR

Tulifanya majaribio kwa kutumia sehemu ya vipande vyetu vilivyonakiliwa na kurekebishwa na binadamu ili kuchunguza uwezo wa seti ya data ya ANV Bambara kwa ajili ya uundaji wa mfano wa ASR ya lugha moja. Tulifanya uboreshaji wa mifumo kutoka kwenye majaribio yetu ya awali na Jeli-asr -yenyewe iliyoboreshwa kutoka kwa mifumo tofauti ya familia ya Parakeet ya NVIDIA ya mifumo ya ASR iliyofundishwa kwa Kiingereza na kwenye QuartzNet- na kutathmini mifumo yote kwenye seti ya majaribio ya jaribio letu (Afvoices Test) na benchimaki ndogo zaidi, yenye utofauti zaidi (Nyana Eval) ambayo pia tunatangaza katika karatasi hii. Pia tunaoripoti juu ya tathmini ya binadamu na wasemaji asilia, ukilinganisha matokeo yaliyopatikana kutoka kwenye mifano iliyoboreshwa ya hivi karibuni na mifano yao ya zamani kwenye benchimaki ya Nyana Eval (sehemu 5.2).

Mpangilio wa majaribio: Kwa majaribio yetu, tulifanyia mafunzo ya ziada mifano ya programu huria iliyotegemea familia ya Parakeet ya NVIDIA na QuartzNet.

Tuliboresha mifumo ya Parakeet yenye vigezo 114M na miwili yenye vigezo 600M, lakini kwa kuwa hatukufanya tathmini ya kibinadamu kwenye mfumo mkubwa, tunaoripoti tu kuhusu mfumo wa 114M, soloni-114m-tdt-ctc-v0, katika utafiti huu. soloni-114m-tdt-ctc-v0 hutumia kisimbuzi cha Fast-Conformer (Rekesh et al., 2023) na mpangilio mseto wa usimbuaji wenye vifumbuzi viwili vinavyojitegemea lakini vilivyofunzwa kwa pamoja: kifumbuzi cha Token-and-Duration Transducer (TDT) — upanuzi wa RNN-Transducer unaotabiri kipashio msingi na muda wake (Xu et al., 2023) — na kifumbuzi cha kisokotozi kilichofunzwa kwa hasara ya Connectionist Temporal Classification (CTC) (Graves et al., 2006). Muundo huu wa vifumbuzi viwili hufanya mfano huo kuwa wa kuvutia hasa kwa kuchanganua jinsi mbinu hizo mbili za ufumbuzi zinavyotenda chini ya hali zilezile za mafunzo. soloni-114m-tdt-ctc-v0 pia hutoa ufahamu kuhusu jinsi muundo utakavyotenda wakati wa kuongeza ukubwa hadi kwenye mifano mikubwa zaidi katika familia.

stt-bm-quartznet15x5-v0 ni finetune ya vigezo vya 18M vya NVIDIA, mfano wa QuartzNet wa ultra-compact, usanifu wa mwisho-kwa-mwisho wa convolutional na convolutions za 1D zinazotenganishwa na njia ya wakati (Kriman et al., 2019). Mfumo huu unashughulikia matumizi muhimu sana katika Mali ambapo sehemu kubwa ya idadi ya watu haina ufikiaji wa mtandao wa intaneti. Tayari tulikuwa tumeshatumia modeli hii katika programu ya kufundisha kusoma inayotegemea ASR ya lugha ya Bambara inayofanya kazi ndani ya simu za mkono za bei ya chini.

QuartzNet ni mfano wa dekodi unaotegemea herufi. Msamiati wa seti ya data unajumuisha herufi 38 tofauti, ikiwa ni pamoja na herufi 30 za alfabeti ya Kibambara, irabu 5 za Kifaransa zenye alama za mkazo, nafasi nyeupe, kistariungio (kinachotumika katika baadhi ya maneno ambatani) na apostrofi (inayotumika kwa wingi katika uandishi wa vifupisho). Kwa soloni tunafunza tokenizer ya SentencePiece yenye ukubwa wa msamiati wa 512. Tulikuwa na GPU 4 za NVIDIA A100 zenye jumla ya VRAM 320GB kwa majaribio.

Data Zoezi: Tulifanyia marekebisho ya kina mifano miwili kwenye data ya sauti ya masaa 98 yenye maandishi yaliyosahihishwa na binadamu, ikijumuisha vipindi vya matamshi 167,816, na tukazifanyia majaribio kwenye masaa 3 (sampuli 5175). Tulitekeleza na kutumia hatua nyingi za uwekaji sawa zilizoelezwa na Zupon et al. kabla ya mafunzo, lakini hatukuondoa alama yoyote ya matukio ya akustiki (zilizotajwa katika Kiambatisho A) kwa sababu tulitaka kufanya modeli ya matukio hayo pia.

Mipangilio ya mafunzo: Kwanza tulifunza soloni kwa hatua 110k kwenye GPU 2, kwa ukubwa wa kundi 32, tukitumia optimizer ya AdamW na mpangiliaji wa Noam wenye kizidisho cha kasi ya kujifunza cha 0.003 na uwiano wa 10% wa kupasha joto (Vaswani et al., 2017). Kisha tulifunza mfumo uliotokana na hapo kwa hatua 100k zaidi kwenye GPU zote 4, wakati huu kwa kizidisho cha LR cha 1.5 na uwiano wa 2% wa kupasha joto, zote bila mkusanyiko wa gradient na usahihi wa bf16.

Tulifunza QuartzNet kwa hatua 65k kwenye GPU 4, na ukubwa wa kundi 64, tukitumia optimizer ya Novograd (Ginsburg et al., 2020) na mpangilio wa Cosine LR wenye mipaka ya juu na ya chini ya 1 × 10³ na 1 × 10⁶ na hatua 6,000 za warmup.

## 5 Tathmini ya Miundo

Tulitathmini soloni-114m-tdt-ctc-v0 kwa kutumia vifumbuzi vya CTC na TDT, na mfano wa QuartzNet kwenye seti ya majaribio ya Afvoices na kipimo kidogo, ɲɛna (kilichotoholewa kwa herufi za Nyana kwa ajili ya kibodi za Kiingereza na nyana-eval kwa ajili ya utambuzi kwenye Hugging Face), ambacho tulikusanya kwa njia ya sampuli zilizopangwa za faili 15 za sauti kutoka kwa kila moja ya:

seti ya majaribio ya Kunkado (Diarra et al., 2025a);

sehemu ndogo ya Jeli-asr (mahojiano ya barabarani) ambayo kwa ujumla haijatumika na ambayo tumeisafisha kabla (Diarra et al., 2022);

rekodi zilizopatikana kutoka kwa umma za kusoma sehemu za vitabu kutoka kwenye mradi wa GAIFE (Tapo et al., 2025).

## 5.1 Tathmini ya WER

Jedwali 2 linaonyesha Viwango vya Hitilafu za Maneno na Viwango vya Hitilafu za Herufi za mifumo miwili kabla na baada ya majaribio yetu ya kurekebisha kwa undani. Tunawasilisha uboreshaji mkubwa kwa mifumo yote katika vipimo na viwango vyote, hadi uboreshaji wa 37% wa WER kwa soloni-114m-tdt, mfumo wenye utendaji bora zaidi kwa ujumla. Uboreshaji mdogo kiasi wa WER kwenye benchi ya Nyana Eval, ambayo ni changamoto zaidi na ina sauti zenye kelele nyingi zaidi—wakati mwingine za wasemaji wengi—kutoka kwa mahojiano ya mitaani na rekodi za redio kuliko data ya mafunzo na majaribio ya Afvoices, unaangazia mipaka inayowezekana ya mfano katika hali za utumiaji wa ulimwengu halisi.

Tunabainisha kuwa tawi la CTC la soloni lilipoteza ubora wake dhidi ya tawi la TDT kwenye seti ya majaribio ya Afvoices tulipoongeza kiasi cha data zoezi kutoka saa 30 za Jeli-asr hadi saa 98 katika jaribio hili, jambo linalothibitisha kwamba, kwa kazi nyingi za uigaji wa mfuatano, usanifu wa kujirudia nyuma hufanya vizuri zaidi kuliko ule usio wa kujirudia nyuma tunapopanua data zoezi (Graves, 2012; Li et al., 2020).

p05-01.png

Kielelezo 3: WER vs tathmini ya binadamu. Kielelezo kutoka (Tall, 2025)

## 5.2 Tathmini ya Binadamu

Tulifanya uchambuzi wa kina wa binadamu wa matokeo ya mifano kadhaa ya ASR ya RobotsMali, ikiwa ni pamoja na mifano kutoka kwenye jaribio hili, tukitumia Nyana Eval kama data ya majaribio (Tall, 2025). Katika mifumo yote, tulishuhudia shida za kimfumo zinazohusiana na usumbufu wa kuzungumza, majina halisi, kubadilishana lugha, na mazungumzo yanayogongana. Mfumo uliopewa alama kubwa zaidi katika tathmini hii ni soloni-v1, ambao ni soloni-v0 uliofanywa finetune kwa kutumia RobotsMali/kunkado (Diarra et al., 2025a), seti ya data iliyotengenezwa kutoka kwa mazungumzo ya kila siku. soloni-v2, iliyofanyiwa mafunzo ya ziada kwenye seti ya data ya Afvoices yenye kelele, mchanganyiko wa lugha, na mwingiliano wa sauti vilivyopunguzwa kwa kiwango cha chini kabisa, ilitathminiwa kuwa na uimara mdogo kidogo na wakaguzi binadamu kwenye rekodi asilia zaidi katika Nyana Eval, licha ya kufikia WER bora (36.07% dhidi ya 39.44%). Kielelezo 3 kinapanga WER kwenye Nyana Eval dhidi ya alama zinazolingana za tathmini ya kibinadamu.

p06-01.png

Jedwali 2: Vipimo vya majaribio ya ASR: Tunatumia hatua zinazofanana za kurekebisha kwa seti zetu za majaribio na wakati huu tunatoa lebo za matukio ya sauti kutoka kwenye marejeleo na utabiri kabla ya kuhesabu WER na CER. Thamani zilizo na herufi nzito zinaonyesha utendaji bora kwa kila kipimo

Pia tunaripoti faida za kasi baada ya kubadilisha unukuzi za v0 na v2 katika mchakato wa ukaguzi na marekebisho ya binadamu. Timu ya unukuzi ilikamilisha masaa 45 ya sauti katika takriban masaa 800 ya kazi, inayolingana na kizidisho cha wakati halisi cha 17× (masaa 17 ya ufafanuzi kwa saa moja ya mazungumzo). Kutumia soloni-v2 badala ya soloni-v0 ilileta uboreshaji wa 112% kwenye kiwango ambacho manukuu yaliyosahihishwa na binadamu yangeweza kutengenezwa, ikilinganishwa na utafiti wa awali ambapo uwiano wa 36× uligunduliwa (Diarra et al., 2025b).

## 6 Hitimisho

Tulitoa masaa 612 ya mazungumzo ya Bambara yasiyopangwa na korasi iliyogawanywa ya masaa 423, pamoja na metadata, makadirio ya SNR yanayotokana na VAD, miongozo ya unukuzi, programu ndogo ya kurekodi simu, seti nyingi za tathmini, na mifano ya ASR ya lugha moja (toleo la QuartzNet la ultra-compact na mfano wa Parakeet wenye vigezo 114M). Kwa lugha yenye viwango vya chini vya kusoma na kuandika na inayotumika hasa kwa mazungumzo, hii inaongeza kwa kiasi kikubwa hazina ya rasilimali zinazopatikana kwa umma.

Kutumia soloni-114m-tdt-ctc-v0 katika mzunguko wa binadamu na muundo uliwezesha ufafanuzi nusu-otomatiki, ukipunguza muda unaohitajika kwa unukuzi uliosahihishwa na kuboresha WER/CER kwenye vipimo vyote vya ndani na vingine vigumu zaidi. Tathmini ya binadamu kwenye Nyana Eval ilionyesha pengo la kimfumo kati ya vipimo vya moja kwa moja vyenye msingi wa mistari na hukumu za msemaji wa asili.

Kwa pamoja, vipengele hivi vinafafanua mtiririko wa kazi wa vitendo wa kukabiliana na ukweli mgumu wa NLP ya Kiafrika yenye rasilimali chache: ukusanyaji wa data uwandani wenye lengo maalum na wawezeshaji waliofunzwa, uchakataji wa awali unaotambua kelele, ufafanuzi wa nusu-otomatiki, na itifaki za tathmini zinazochanganya vipimo vya kiotomatiki na vya binadamu huku zikizingatia utekelezaji kwenye vifaa vya kompyuta visivyo na nguvu nyingi. Kazi ya siku zijazo itapanua njia hii kwa lugha nyingine za Manding na kwa seti za data zinazoelezea zaidi mazungumzo ya ulimwengu halisi.

## Mapungufu

Seti ya data ya African Next Voices (ANV) Bambara ilibuniwa kwa uangalifu mkubwa ili kutoa msingi safi wa ubora wa juu kwa ajili ya utafiti wa ASR. Ingawa ilifanikiwa kuanzisha korasi huru kubwa zaidi kwa lugha hiyo, urahisishaji huu wa kimakusudi kwa asili yake huleta vikwazo wakati wa kuzingatia utekelezaji wa mifano inayotokana nayo katika mazingira halisi na yasiyodhibitiwa ya Mali. Kizuizi kikuu kipo katika usawa unaohitajika kati ya ukusanyaji wa data uliodhibitiwa na asili changamano ya mazingira ya ulimwengu halisi. Tunaweza kutaja vikwazo muhimu zifuatazo:

Usafi wa Akustiki dhidi ya changamoto za ulimwengu halisi: Uzingatiaji wa rekodi safi ulisababisha seti ya data ambapo 71.75% ya rekodi ziliainishwa na 'SNR ya Juu' au 'SNR ya Juu Sana'. Hii inazuia uwezo wa mfano kupata hali ngumu za akustiki-kama vile kelele za barabara za miji na sauti za nyuma zinazoelezea mazingira ya kawaida ya Mali. Kwa hiyo, mifano iliyofundishwa kwenye korasi hii pekee inaweza kuonyesha kushuka kwa ufanisi kunakoonekana inapotumika katika ulimwengu halisi.

Ukandamizaji wa Ubadilishaji Msimbo na Uwingilugha: Agizo la itifaki ya unukuzi la kubadilisha istilahi zilizobadilishwa msimbo na maneno ya kigeni kwa tagi ya jumla ya [cs], au kulazimisha unukuzi wa fonolojia ya Kibambara, hurahisisha msamiati lengwa kwa mafunzo ya ASR. Hata hivyo, mtazamo huu unadhoofisha uhalisia wa lugha. Miundo inayotokana nayo kimsingi haijajiandaa kunakili mabadiliko ya kawaida na yanayobadilikabadilika kati ya Kibambara na Kifaransa, ambayo ni sehemu muhimu ya hotuba ya kujitokea.

Hatimaye, seti ya data ya ANV Bambara inawakilisha toleo lililorahisishwa la ukweli wa akustiki na lugha wa lugha hiyo. Ingawa urahisishaji huu unatoa msingi thabiti zaidi kwa utafiti wa msingi wa ASR, hii inakuja kwa gharama ya uimara wa ulimwengu halisi. Wataalamu wanaotaka kutumia mifano hii katika mazingira halisi ya Mali yanayotambulika kwa kelele asilia, kubadilishana msimbo kwa ufasaha, na lafudhi mbalimbali lazima watarajie hitaji la urekebishaji wa kikoa unaolengwa.

## Maelezo

1 Meta ilitoa sehemu ya korasi yao iliyolebelwa kwa uwazi, ikitoa rekodi za usemi wa moja kwa moja na unukuzi wake kwa lugha 348 ambazo hazipati huduma ya kutosha, pamoja na usanidi wa skripti ya mafunzo na nyaraka: https://github.com/facebookresearch/omnilingual-asr/

2 oza75 alitoa modeli ya Whisper iliyorekebishwa kwa kina mapema 2024 (baadaye iliondolewa), ikifuatiwa na matoleo kadhaa ya RobotsMali mapema 2025

3 Pia tunatoa programu hii kama programu huria, zana finyu iliyojengwa kwa Flutter na iliyosanifiwa kwa kiolesura rahisi cha mtumiaji ili kupunguza muda wa mafunzo ya mtumiaji: https://github.com/RobotsMali-AI/Africa-Voice-App

4 Tumefanya rekodi na metadata zipatikane kupitia Google Cloud Storage. Kiungo kitapatikana katika hazina ya GitHub inayoshikilia msimbo: https://github.com/RobotsMali-AI/afvoices

5 Tulifunza mfano wa Parkeet 600M kwa kutumia kifumbuzi cha kujirudia na mfano wa 600M kwa kutumia kifumbuzi cha kikonvolisheni. Ingawa miundo hii haijajadiliwa zaidi katika makala hii, miundo yetu yote pamoja na vipimo vyake vinavyohusiana vinaweza kupatikana katika hazina ya Hugging Face ya RobotsMali.

6 Programu yetu ya kufundisha kusoma inayotumia modeli ya QuartzNet, An BE Kalan, inapatikana kwa iOS na Android

7 ñEna inamaanisha "maoni"; hii inasisitiza mwelekeo wa tathmini ya kibinadamu wa seti ya data. Pia tunatoa kwenye Hugging Face: https://huggingface.co/datasets/RobotsMali/nyana-eval

8 Tumekuwa tukifanya kazi kwa karibu na Académie Malienne des Langues (AMALAN) na Direction Nationale de l'Education Non Formelle et des Langues Nationales (DNENF-LN) kabla ya mradi huu na tulikuwa na uwezo wa kutumia uzoefu wao kwa mambo yote yanayohusiana na viwango vya lugha ya taifa kwa ajili ya Bambara.

## Marejeo

Rosana Ardila, Megan Branson, Kelly Davis, Michael Kohler, Josh Meyer, Michael Henretty, Reuben Morais, Lindsay Saunders, Francis M. Tyers, and Gregor Weber. 2020. Common Voice: A massively-multilingual speech corpus. In Proceedings of The 12th Language Resources and Evaluation Conference (LREC 2020), pages 4211-4215, Marseille, France. European Language Resources Association (ELRA).

Alexei Baevski, Henry Zhou, Abdelrahman Mohamed, and Michael Auli. 2020. wav2vec 2.0: A framework for self-supervised learning of speech representations. Preprint, arXiv:2006.11477.

Alan W Black. 2019. Cmu wilderness multilingual speech dataset. In ICASSP 2019 - 2019 IEEE International Conference on Acoustics, Speech and Signal Processing (ICASSP), pages 5971-5975.

Sebastien Diarra, Michael Leventhal, and Allahsera Auguste Tapo. 2022. Robotsmali griots speech dataset, and asr. https://github.com/robotsmali-ai/jeli-asr/.

Yacouba Diarra, Nouhoum Coulibaly, Panga Azazia Kamaté, and Michael Leventhal. 2025a. kunnafonidilaw ka cadeau: an ASR dataset to power the development of models that understand present-day bambara. Hugging Face Datasets. Arxiv coming soon.

Yacouba Diarra, Nouhoum Souleymane Coulibaly, and Michael Leventhal. 2025b. Cost analysis of human-corrected transcription for predominately oral languages. Preprint, arXiv:2510.12781.

David M. Eberhard, Gary F. Simons, and Charles D. Fennig, editors. 2023. Ethnologue: Languages of the World, 26th edition. SIL International, Dallas, TX.

Chris Emezue, NaijaVoices Community, Busayo Awobade, Abraham Owodunni, Handel Emezue, Gloria Monica Tobechukwu Emezue, Nefertiti Nneoma Emezue, Sewade Ogun, Bunmi Akinremi, David Ifeoluwa Adelani, and Chris Pal. 2025. The naijavoices dataset: Cultivating large-scale, high-quality, culturally-rich speech data for african languages. Preprint, arXiv:2505.20564.

Boris Ginsburg, Patrice Castonguay, Oleksii Hrinchuk, Oleksii Kuchaiev, Vitaly Lavrukhin, Ryan Leary, Jason Li, Huyen Nguyen, Yang Zhang, and Jonathan M. Cohen. 2020. Stochastic gradient methods with layer-wise adaptive moments for training of deep networks. Preprint, arXiv:1905.11286.

Naman Goyal, Cynthia Gao, Vishrav Chaudhary, PengJen Chen, Guillaume Wenzek, Da Ju, Sanjana Krishnan, Marc'Aurelio Ranzato, Francisco Guzmán, and Angela Fan. 2022. The Flores-101 evaluation benchmark for low-resource and multilingual machine translation. Transactions of the Association for Computational Linguistics, 10:522-538.

Alex Graves. 2012. Sequence transduction with recurrent neural networks. Preprint, arXiv:1211.3711.

Alex Graves, Santiago Fernández, Faustino Gomez, and Jürgen Schmidhuber. 2006. Connectionist temporal classification: Labelling unsegmented sequence data with recurrent neural 'networks. In ICML 2006, volume 2006, pages 369-376.

Jared Kaplan, Sam McCandlish, Tom Henighan, Tom B. Brown, Benjamin Chess, Rewon Child, Scott Gray, Alec Radford, Jeffrey Wu, and Dario Amodei. 2020. Scaling laws for neural language models. Preprint, arXiv:2001.08361.

Mamadou Konta and Valentin Vydrin. 2014. Propositions pour l'orthographe du bamanankan. Mandenkan, (52):3-38.

Samuel Kriman, Stanislav Beliaev, Boris Ginsburg, Jocelyn Huang, Oleksii Kuchaiev, Vitaly Lavrukhin, Ryan Leary, Jason Li, and Yang Zhang. 2019. Quartznet: Deep automatic speech recognition with 1d time-channel separable convolutions. Preprint, arXiv:1910.10261.

Jinyu Li, Yu Wu, Yashesh Gaur, Chengyi Wang, Rui Zhao, and Shujie Liu. 2020. On the comparison of popular end-to-end models for large scale speech recognition. Preprint, arXiv:2005.14327.

Xinjian Li, Zhong Zhou, Siddharth Dalmia, Alan W. Black, and Florian Metze. 2019. Santlr: Speech annotation toolkit for low resource languages. Preprint, arXiv:1908.01067.

Vukosi Marivate, Ife Adebara, and Lilian Wanzare. 2025. African languages for ai: the project that's gathering a huge new dataset. The Conversation. Accessed: 2025-11-13.

Omnilingual ASR Team, Gil Keren, Artyom Kozhevnikov, Yen Meng, Christophe Ropers, Matthew Setzler, Skyler Wang, Ife Adebara, Michael Auli, Kevin Chan, Chierh Cheng, Joe Chuang, Caley Droof, Mark Duppenthaler, Paul-Ambroise Duquenne, Alexander Erben, Cynthia Gao, Gabriel Mejia Gonzalez, Kehan Lyu, and 13 others. 2025. Omnilingual ASR: Open-source multilingual speech recognition for 1600+ languages.

Vineel Pratap, Andros Tjandra, Bowen Shi, Paden Tomasello, Arun Babu, Sayani Kundu, Ali Elkahky, Zhaoheng Ni, Apoorv Vyas, Maryam Fazel-Zarandi, Alexei Baevski, Yossi Adi, Xiaohui Zhang, Wei-Ning Hsu, Alexis Conneau, and Michael Auli. 2023. Scaling speech technology to 1,000+ languages. Preprint, arXiv:2305.13516.

Dima Rekesh, Nithin Rao Koluguri, Samuel Kriman, Somshubra Majumdar, Vahid Noroozi, He Huang, Oleksii Hrinchuk, Krishna Puvvada, Ankur Kumar, Jagadeesh Balam, and Boris Ginsburg. 2023. Fast conformer with linearly scalable attention for efficient speech recognition. Preprint, arXiv:2305.05084.

Silero Team. 2024. Silero vad: pre-trained enterprisegrade voice activity detector (vad), number detector and language classifier. https://github.com/snakers4/silero-vad.

Madani Amadou Tall. 2025. Analyse comparative humaine des modèles asr bambara de robotsmali.

Allahsera Auguste Tapo, Nouhoum Coulibaly, Seydou Diallo, Sebastien Diarra, Christopher M Homan, Mamadou K. Keita, and Michael Leventhal. 2025. GAIfE: Using GenAI to improve literacy in lowresourced settings. In Findings of the Association for Computational Linguistics: NAACL 2025, pages 7914-7929, Albuquerque, New Mexico. Association for Computational Linguistics.

Maxim Tkachenko, Mikhail Malyuk, Andrey Holmanyuk, and Nikolai Liubimov. 2020-2022. Label Studio: Data labeling software. Open source software available from https://github.com/heartexlabs/label-studio.

Ashish Vaswani, Noam Shazeer, Niki Parmar, Jakob Uszkoreit, Llion Jones, Aidan N. Gomez, Lukasz Kaiser, and Illia Polosukhin. 2017. Attention is all you need. Preprint, arXiv:1706.03762.

Martin Vondrasek and Petr Pollák. 2005. Methods for speech snr estimation: Evaluation tool and analysis of vad dependency. Radioengineering, 14.

Valentin Feodosievich Vydrin. 2022. Vers un dictionnaire orthographique bambara. Mandenkan : Bulletin Semestriel d'Études Linguistiques Mandé, (68):59-82.

Wayne Xiong, Jasha Droppo, Xuedong Huang, Frank Seide, Michael Seltzer, Andreas Stolcke, Dong Yu, and Geoffrey Zweig. 2016. Achieving human parity in conversational speech recognition. IEEE/ACM Transactions on Audio, Speech, and Language Processing, PP.

Hainan Xu, Fei Jia, Somshubra Majumdar, He Huang, Shinji Watanabe, and Boris Ginsburg. 2023. Efficient sequence transduction by jointly predicting tokens and durations. Preprint, arXiv:2304.06795.

Haitian Xu, Zheng-Hua Tan, Paul Dalsgaard, and Børge Lindberg. 2005. Robust speech recognition based on noise and snr classification - a multiple-model framework. In Interspeech 2005, pages 977-980.

Andrew Zupon, Evan Crew, and Sandy Ritchie. 2021. Text normalization for low-resource languages of africa. Preprint, arXiv:2103.15845.

## Kiambatisho A: Miongozo ya Unukuzi

Mchakato wa unukuzi wa seti hii ya data ya Kibambara ulitekelezwa kama kazi ya Mapitio ya Kwanza, ambapo wafafanuzi walirekebisha na kuthibitisha vipande vya sauti vilivyotangulia kunukuliwa. Wafafanuzi walielekezwa kuheshimu kanuni zifuatazo ili kurahisisha na kusawazisha unukuzi na kuhakikisha data ya ubora wa juu kwa mafunzo na tathmini ya ASR.

## Lugha na Uandishi

Tumia tahajia sanifu ya Kibambara (Konta na Vydrin, 2014). Rekebisha makosa yoyote ya tahajia au herufi zisizo za kawaida (k.m., herufi zenye alama za sauti haziruhusiwi, kulingana na amri ya AMALAN).

p09-01.png

Kielelezo 4: Kiolesura cha Kuweka Lebo kwa Mradi wa Unukuzi wa Kibambara wa African Next Voices. Kiolesura hiki kinaonyesha umbo la wimbi la sauti asilia, unukuzi wa awali uliotengenezwa kiotomatiki, na uwanja wa marekebisho/uthibitishaji wa binadamu.

Usirekebishe makosa ya kisarufi ya msemaji au makosa ya kutamka matamshi.

Ufupishaji na Matamshi Mabaya: Andika kihalisi kile kinachotamkwa. Kwa mfano, andika "Ne b'a fɛ" badala ya "Ne be a fɛ" ikiwa "b'a" ilisemwa.

Majina ya Kipekee: Lazima yaandikwe kwa herufi kubwa.

Kurudia, kutokuwa na ufasaha, na kigugumizi: Andika maneno/fonimu zinazorudiwa bila kutumia nukta tatu (mfano, "n'i ko ko ko ne kalabanci e dun?").

Chunguza kamusi ya Bamadaba kwa ajili ya marejeleo ya lugha (Vydrin, 2022).

## Idadi, Kifupisho, na Maneno ya Kigeni

Namba: Lazima ziandikwe kwa herufi kamili kama zinavyotamkwa (k.m., 35 → *bi saba ni duuru / bi saba ni Loru*).

Miundo ya namba za mpangilio (k.m., *folo*, *filanan*, *sabanan*) lazima pia iandikwe kwa herufi kamili.

Ikiwa nambari inasemwa kwa lugha ya kigeni (k.m., Kifaransa), tumia lebo ya kubadilisha lugha [cs].

Vifupisho na Akronimi: Ziandike kama zinavyotamkwa na kwa herufi kubwa (k.m., FIFA, BIM, ORTM). Usitumie nukta katika majina ya kifupi.

Maneno Yaliyotamkwa Herufi kwa Herufi: Tumia vistari kutenganisha herufi (k.m., K-E-L-E-N).

Mabadiliko ya Lugha/Neno la Kigeni:

Kama neno linapatikana katika Bamadaba na lilitamkwa kwa fonolojia ya Bambara, andika kama ilivyoandikwa katika kamusi (mfano, Parce que → *paseke*, passerelle → *pasereli*). Kanuni hii ipo kwa sababu Bambara, kama lugha nyingi za Afrika, imekopa, imebadilisha na kuweka viwango vya maneno mengi kutoka lugha ya zamani ya kikoloni.

Ikiwa neno lilitamkwa kwa matamshi yake ya asili ya kigeni na/au halitambuliki katika Bamadaba, badilisha na tagi [cs] (mfano, ne ka véhicule → ne ka [cs]).

## Lebo za Matukio ya Sauti (kwa Uundaji wa Miundo ya ASR)

Matukio ya sauti na sauti za mandhari yalihifadhiwa na kuigwa katika unukuzi wa mwisho kwa kutumia lebo maalum zifuatazo:

Mazungumzo yasiyosikika/yasiyokamilika au mchanganyiko: Tumia alama [?] kwa mazungumzo yasiyoeleweka, yasiyosikika, au mazungumzo yanayochanganyika.

Sauti/Disfluensi (Sauti za Mdomo): Tumia alama [um] kwa sauti kama vile *ɛɛ*, *hum*, *onh*, *ah*, *unhun*, n.k.

Kimya Marefu: Tumia lebo [pause] kwa kimya kinachozidi sekunde 5 (au kinachozidi sekunde 3 mwanzoni au mwishoni mwa sehemu). Lebo hii ilitumika mara chache baada ya ugawaji wa VAD.

Sauti za Mandhari: Tumia lebo [noise] kwa kila tukio la sauti kali za mandhari, ikiwa ni pamoja na makofi, kukohoa, vicheko, simu zinazoingia, watoto, n.k.

## Alama ya uakifishaji

Alama za uakifishaji (kama vile koma, nukta, alama ya swali, n.k.) zinapaswa kutumika.

## B Kiolesura cha Kuweka Lebo

Ufafanuzi wa data kwa mradi wa ANV Bambara ulifanywa kwa kutumia jukwaa maalum lililojengwa juu ya Label Studio (Tkachenko et al., 2020-2022). Kiolesura hiki kilirahisisha kazi kwa kuwasilisha vipande vya sauti vilivyonakiliwa awali kwa ajili ya marekebisho na uthibitisho wa binadamu. Faili za sauti na lebo zao za awali zilipakiwa mfululizo kutoka Google Cloud Storage hadi kwenye kiolesura cha kuweka lebo.

Kama inavyoonyeshwa katika Kielelezo 4, kiolesura rahisi kilitoa vipengele muhimu vifuatavyo:

Sehemu ya Sauti: Kiolesura kinaonyesha mawimbi ya sauti na vidhibiti vya uchezaji, na kumruhusu mfafanuzi kusikiliza sehemu hiyo.

Kabla ya Unukuzi: Unukuzi wa awali ulizalishwa kiotomatiki na mifano yetu ya ASR.

Uga wa Marekebisho: Mfafanuzi anathibitisha na kurekebisha unukuzi otomatiki katika sehemu maalum.

Lebo za Matukio ya Sauti: Safu ya vitufe inatoa ufikiaji wa haraka wa lebo za matukio ya sauti na herufi chache za Kibambara ambazo kwa kawaida hazipatikani kwenye kibodi sanifu.

Mchakato huu wa utayarishaji kabla ya unukuzi ukifuatiwa na marekebisho ya binadamu ulipunguza kazi ya binadamu kwa ugawaji huku ukiboresha data ya usemi inayoweza kutumiwa kwa ajili ya mfumo wa unukuzi.
