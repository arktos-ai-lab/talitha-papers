> Machine translation (sw) of "NaijaS2ST: A Multi-Accent Benchmark for Speech-to-Speech Translation in Low-Resource Nigerian Languages" by Marie Maltais, Yejin Jeon, Min Ma, Shamsuddeen Hassan Muhammad, Idris Abdulmumin, Maryam Ibrahim Mukhtar, Daud Abolade, Okepefi Joel Monday, Johnson Sewedo Okepefi, David Ifeoluwa Adelani, https://aclanthology.org/2026.emnlp-main.665/, licensed Creative Commons Attribution 4.0 International (https://creativecommons.org/licenses/by/4.0/). Translation by Ernst van Gassen (Arktos AI Lab), made with open models (fix-deepseek-v4-pro, fix-qwen3.5-397b, glossary, madlad-7b, qwen3.6-27b, rescue-deepseek-v4-pro); checked against the original by automated review, and sentences with errors were replaced by another open-model translation; not reviewed by a human; changes were made.

## NaijaS2ST: Kigezo cha Lafudhi Nyingi cha Tafsiri ya Usemi-kwa-Usemi katika Lugha za Nigeria zenye Rasilimali Chache

Marie Maltais, Yejin Jeon, Min Ma, Shamsuddeen Hassan Muhammad, Idris Abdulmumin, Maryam Ibrahim Mukhtar, Daud Abolade, Okepefi Joel Monday, Johnson Sewedo Okepefi, David Ifeoluwa Adelani

**Taasisi**  
Marie Maltais1,2, Yejin Jeon1,2, Min Ma3, Shamsuddeen Hassan Muhammad4,5,  
Idris Abdulmumin4,6, Maryam Ibrahim Mukhtar4, Daud Abolade7, Joel Okepefi8,  
Johnson Sewedo8, David Ifeoluwa Adelani1,2,9  
1Mila - Quebec AI Institute, 2McGill University, Canada 3Google DeepMind, 4Hausa NLP,  
5Imperial College, United Kingdom, 6University of Pretoria, South Africa, 7Masakhane NLP,  
8Naijá Wikipedia Community, and 9Canada CIFAR AI Chair  


## Muhtasari

Tafsiri ya usemi kwa lugha zenye rasilimali chache inazuiliwa na uhaba wa data sambamba ya usemi ya ubora wa juu, jambo ambalo linajitokeza hasa katika miktadha ya lugha za Kiafrika. Ili kukabiliana na hili, tunatanguliza NaijaS2ST, seti ya data sambamba ya tafsiri ya usemi inayojumuisha Igbo, Hausa, Yorùbá, na Nigerian Pidgin zikiwa zimeoanishwa na Kiingereza. Seti ya data ina zaidi ya saa 40 za usemi kwa kila lugha na inajumuisha tofauti kadhaa za wazungumzaji na lafudhi ili kuakisi mazingira halisi. Kwa kutumia NaijaS2ST, tunapima mbinu za mfuatano, za mwisho-hadi-mwisho (E2E), na zenye msingi wa AudioLLM katika mielekeo ya tafsiri ya pande mbili (XX↔English). Matokeo yetu yanaonyesha kwamba LLM za sauti za mifano michache zina ufanisi zaidi kuliko mbinu za mfuatano na E2E zilizorekebishwa kwa ajili ya tafsiri ya usemi-kwa-maandishi. Kwa tafsiri ya usemi-kwa-usemi, hata hivyo, dhana za mfuatano na LLM za sauti zina utendaji sawa, jambo linaloangazia hitaji la modeli imara zaidi mahususi kwa kazi. NaijaS2ST inatoa msingi imara kuelekea kuendeleza utafiti kuhusu tafsiri ya usemi ya lugha nyingi yenye rasilimali chache. Tunatoa seti ya data kama programu huria hapa: NaijaS2ST Huggingface Dataset; na msimbo hapa: NaijaS2ST Code.

## 1 Utangulizi

Teknolojia za utafsiri zina jukumu kuu katika kuwezesha upatikanaji sawa wa habari na kuwezesha mawasiliano bila kujali mipaka ya lugha (Naveen na Trojovský, 2024). Katika miaka ya hivi karibuni, maendeleo katika usanifu wa neva yamesababisha maboresho makubwa katika tafsiri ya usemi-kwa-maandishi (S2TT) na tafsiri ya usemi-kwa-usemi (S2ST). Muhimu zaidi, maboresho haya hayajachochewa na uimarishaji wa usanifu pekee, bali kihistoria yametegemea upatikanaji wa korasi pana sambamba.

Hata hivyo, maendeleo haya yamejikita kwa kiasi kikubwa kwenye kundi dogo la lugha zenye rasilimali nyingi. Matokeo yake, kilichoanza kama njia ya kupunguza vizuizi vya lugha na kuwezesha upatikanaji mpana wa habari na mawasiliano hakijatimiza malengo yake kikamilifu, kwani faida za mifumo ya kisasa ya utafsiri bado hazipatikani kwa sehemu kubwa ya idadi ya watu duniani. Tofauti hii inaonekana hasa kwa lugha za Afrika, ambazo zinachangia sehemu kubwa ya utofauti wa lugha duniani. Kwa hakika, kati ya takriban lugha 2,000 katika seti ya data inayotumika sana ya Flores-101 (Goyal et al., 2022), ni asilimia 0.85 tu ni za Afrika. FLORES-200 ya hivi karibuni zaidi iliongeza Hausa, Igbo na Yorùbá, miongoni mwa lugha za Afrika nyingine, ingawa haikujumuisha Pidgin ya Nigeria (Costa-jussà et al., 2024).

p01-01.png

Kielelezo 1: Ujenzi wa korasi ya NaijaS2ST. Sentensi 6K zilizolinganishwa na Kiingereza zimetolewa kutoka korasi nne za maandishi sambamba na kusomwa na washiriki 284, na kusababisha takriban saa 269 za usemi baada ya udhibiti wa ubora (QC).

Juhudi za hivi karibuni zimesababisha uundaji wa seti za data za usemi za kiwango kikubwa kwa lugha za Nigeria (Meyer et al., 2022; Ògúnrẹ́mí et al., 2024; Emezue et al., 2025; Adebara et al., 2026). Hata hivyo, rasilimali hizi kimsingi zinalenga kazi za Utambuzi wa Usemi Kiotomatiki (ASR) na Ugeuzaji Maandishi-Kuwa-Usemi (TTS). Ingawa kuna baadhi ya kazi za awali za tafsiri inayotegemea maandishi (Adelani et al., 2022b; Costa-jussà et al., 2024), hiyo haishughulikii modi ya usemi, na seti za data za kikoa cha jumla zinazonasa lafudhi za Kiafrika–Kiingereza bado ni chache hasa (Olatunji et al., 2023). Aidha, tafsiri inayotegemea usemi, hasa katika mipangilio ya pande mbili, bado haijachunguzwa kwa kiasi kikubwa, kwani tathmini nyingi zilizopo zimepunguzwa kwa mwelekeo wa "XX–Kiingereza" katika lafudhi moja (Wang et al., 2021b; Conneau et al., 2022a).

Ukosefu huu wa ufunikaji wa data unaakisi suala la kina zaidi: uwakilishi duni wa lugha za Afrika ni kikwazo cha msingi kwa maendeleo katika utafiti wa tafsiri ya usemi. Mifumo ya kisasa ya S2TT na S2ST, iwe inategemea mifumo ya kufuatana au usanifu wa mwisho-kwa-mwisho (E2E), inategemea data kubwa ya sauti sambamba. Kwa kukosekana kwa seti za data kama hizo, inakuwa vigumu (i) kufanya ulinganishaji sanifu na unaoweza kuzalishwa tena, (ii) kuunda modeli thabiti na zinazoweza kujumlishwa, na (iii) kufanya ulinganisho wenye maana katika mbinu tofauti za uundaji.

Tunashughulikia changamoto hizi kwa kuanzisha seti ya data ya usemi ya NaijaS2ST ya rekodi halisi za usemi katika lugha za Nigeria zenye wazungumzaji wengi zaidi za Hausa, Igbo, Nigerian Pidgin (Naijá), na Yorùbá. Seti hii ya data imeundwa kusaidia S2TT na S2ST, na inajumuisha usemi sambamba uliolinganishwa na Kiingereza. Data za usemi zilikusanywa kutoka kwa washiriki 284, ambao waliombwa kusoma sentensi 6,000 zilizotoka katika vyombo mbalimbali vya habari. Kielelezo cha 1 kinaonyesha mchakato mzima wa ukusanyaji wa data.

Mbali na ujenzi wa seti ya data, utafiti wa kimfumo wa ulinganishaji wa modeli mbalimbali za tafsiri ya usemi unafanywa. Hasa, tunatathmini mbinu za mfuatano na modeli za E2E katika mielekeo tofauti ya tafsiri (Kiingereza↔lugha za Afrika). Mfumo huu wa kina wa tathmini unawezesha ulinganishaji wa moja kwa moja wa dhana za uundaji wa modeli chini ya hali ya rasilimali chache na unatoa ufahamu kuhusu nguvu na vikwazo vyake linganifu. Tunatumaini kwamba kazi hii itatumika kama msingi wa utafiti wa siku zijazo katika tafsiri ya usemi kwa lugha za Afrika na kuchangia katika teknolojia jumuishi zaidi ya lugha nyingi.

## 2 Kazi Zinazohusiana

Mageuzi ya utafiti wa tafsiri ya usemi yamebadilika kutoka kwa usanifu wa mifuatano kuelekea dhana za umoja, za namna nyingi za E2E. Hata hivyo, maendeleo hayo ya kiusanifu yamefichua vikwazo vya kimuundo kuhusu usawa wa data, uthabiti wa lafudhi, na uwezo wa kujumlisha kati ya lugha katika mazingira ya rasilimali chache (Sarim et al., 2025).

Hasa, maendeleo ya haraka ya usanifu wa tafsiri ya usemi yamejikita kimsingi katika upatikanaji wa seti za data za kiwango kikubwa. Kwa hivyo, msingi wa mifumo ya kisasa unategemea sana mifumo ya kujifunza kwa kujisimamia (SSL), kama vile wav2vec 2.0 (Baevski et al., 2020) na HuBERT (Hsu et al., 2021), ambayo hutumia korasi kubwa zisizo na maelezo kama VoxPopuli (Wang et al., 2021a) na Common Voice (Ardila et al., 2020) kwa uwakilishi wa akustika kati ya lugha. Kwa kazi za tafsiri sambamba, vigezo muhimu kama vile CoVoST 2 (Wang et al., 2021b) na FLEURS (Conneau et al., 2022b) vilianzisha itifaki za kawaida za tathmini, wakati korasi ya CVSS (Jia et al., 2022) na SpeechMatrix iliyochimbwa (Duquenne et al., 2023) ilipanua uwezo wa S2ST wa pande mbili. Hata hivyo, korasi za sasa zinalenga zaidi lugha za Kihindi-Kiulaya zenye rasilimali nyingi. Seti za data za hivi karibuni za usemi kwa lugha za Nigeria (Meyer et al., 2022; Ògúnrẹ́mí et al., 2024; Emezue et al., 2025), pia zimejikita hasa kwenye ASR au TTS.

Zaidi ya hayo, kadiri dhana ya utafiti ya S2TT inavyozidi kuunganisha Modeli Kubwa za Lugha (LLM), hii imeongeza zaidi mahitaji ya rasilimali (Rubenstein et al., 2023; qian Dong et al., 2024; Zhang et al., 2024; Barrault et al., 2025; Alastruey et al., 2026). Sambamba na hilo, tafsiri ya moja kwa moja ya usemi-kwa-usemi imeelekea kwenye modeli isiyo na maandishi. Wakati mifumo ya awali ilioanisha spektrogramu endelevu (Jia et al., 2019), kazi za baadaye zilianzisha vizio vya akustika bainifu (Lee et al., 2022a,b) vilivyowezesha modeli kukwepa uzalishaji wa maandishi wa kati na kusaidia matumizi katika lugha zisizoandikwa (Zhang et al., 2021; Chen et al., 2023). Licha ya hayo, kwa sababu mbinu hizi bado zinahitaji data kubwa ya usemi sambamba, mikakati kama vile uwekaji lebo-bandia kati ya lugha (Dong et al., 2022; Popuri et al., 2022) na matumizi ya data ya lugha moja (Nachmani et al., 2024) imetumika kupunguza utegemezi huu. Hata hivyo, utegemezi wao kwa LLM husababisha halusinesheni wakati wa kuchakata pembejeo zenye kelele na lafudhi (Sarim et al., 2025).

Licha ya maendeleo makubwa ya kiusanifu, maendeleo katika tafsiri ya usemi yanasalia kuwa na mipaka kutokana na ukosefu wa korasi za usemi sambamba zenye utofauti, lafudhi nyingi, na za pande mbili kwa lugha zenye rasilimali chache. Zaidi ya hayo, kutathmini ikiwa modeli za E2E zinazotegemea vitengo bainifu au LLM zinafanya vizuri zaidi kuliko mifumo ya kufuatana kunahitaji upimaji madhubuti kwenye data halisi za rasilimali chache, badala ya vibadala sanifu vya rasilimali nyingi. Kazi kama hiyo imewasilishwa katika mazingira ya lugha zenye rasilimali nyingi, kama ilivyo katika Bentivogli et al. (2021), lakini bado inakosa tathmini katika lugha za Afrika zenye rasilimali chache. Ili kushughulikia hili, tunatanguliza NaijaS2ST, kigezo cha utafsiri wa usemi sambamba chenye lafudhi nyingi kwa lugha za Nigeria, kikitoa msingi wa data unaohitajika kwa ajili ya tathmini ya dhana za utafsiri wa usemi chini ya hali halisi za rasilimali chache.

p03-01.png

Jedwali la 1: Lugha za NaijaS2ST na chanzo cha data, ikijumuisha familia za lugha, na idadi ya wazungumzaji. Seti ya data iliyopo na idadi yao ya sampuli ni pamoja na: NTREX (1,997) (Federmann et al., 2022), SSA-MT (1,500) (Li et al., 2025), na MAFAND (sentensi 1503 kati ya 1925 sambamba za ha-yo) (Adelani et al., 2022b).

## 3 Seti ya Data ya NaijaS2ST

NaijaS2ST ni kigezo cha usemi–maandishi sambamba kwa ajili ya kufunza na kutathmini modeli za utafsiri wa usemi-kwa-maandishi na utafsiri wa usemi-kwa-usemi katika lugha tano za Nigeria zenye wazungumzaji wengi zaidi na lafudhi zake. Lugha hizo zinajumuisha Kiingereza (lafudhi ya Uingereza na Nigeria), Kihausa, Kiigbo, Pijini ya Nigeria (Naijá), na Kiyorùbá, kila moja ikiwa na angalau wazungumzaji asilia milioni 30. Tofauti na lugha nyingine za Nigeria, Naijá ni lugha ya Krioli yenye msingi wa Kiingereza ambayo inachanganya kurahisisha kwa upatikanaji mpana zaidi (k.m. watu wasio na elimu kubwa) na ushawishi wa msamiati kutoka Kiingereza na baadhi ya lugha za kienyeji. Muundo huu wa kiisimu uliorahisishwa na uliochanganywa unaleta changamoto za kipekee kwa mifumo ya tafsiri ya kiotomatiki ya maandishi na usemi. Taarifa zaidi kuhusu sifa za lugha zimeelezwa katika (§3.1)

Kwa ujumla, NaijaS2ST huwezesha S2ST na S2TT za pande nyingi kwa idadi ya watu zaidi ya milioni 300 wa wazungumzaji asilia. Maelezo kuhusu lugha, idadi ya wazungumzaji wake, na chanzo asili cha data kwa ajili ya uratibu wa data yanaonyeshwa katika Jedwali 1.

## 3.1 Sifa za Lugha

Lugha zote katika NaijaS2ST hutumia hati ya Kilatini na hufuata kikamilifu mpangilio wa maneno wa Kiima-Kitenzi-Yambwa sawa na ule wa Kiingereza. Sifa mahususi za lugha zimetolewa hapa chini.

Kihausa (ha) kinazungumzwa na zaidi ya watu milioni 94 kote Afrika Magharibi na Kati na ni lugha asilia ya Nigeria na Jamhuri ya Niger. Hutumia tahajia yenye msingi wa Kilatini inayojumuisha herufi 44, ikijumuisha vibambo maalum kama vile ɓ, ɗ, na ƙ. Kihausa ni lugha ya toni yenye toni za juu na za chini, na huonyesha muundo wa kimofolojia unaoshikamanisha. Inahusishwa na familia ya lugha ya Kiafro-Asia, ambayo inajumuisha Kiarabu na Kiebrania. Ingawa kuna lahaja nyingi, kazi hii inazingatia lahaja kuu ya Kano inayozungumzwa nchini Nigeria, huku rekodi zote zikikusanywa katika jiji la Kano.

Kiigbo (ig) kinazungumzwa na zaidi ya watu milioni 34 katika sehemu ya Kusini-Mashariki mwa Nigeria. Kiigbo hutumia herufi 34 zenye msingi wa Kilatini, zikiwemo alama za matamshi (alama ya mshazari kushoto ("\"), alama ya mshazari kulia ("/"), na nukta chini kwenye "ị", "ọ", na "ụ"). Hata hivyo, katika nyakati za kisasa, alama za matamshi za juu mara nyingi hupuuzwa. Kiigbo ni lugha yenye toni na ambatizi, na kinatoka katika familia ya lugha ya Naijá-Congo/Volta-Niger.

Kipijini cha Nigeria (Naijá) (pcm) ni lugha ya krioli yenye msingi wa Kiingereza asili yake ikiwa Nigeria na ni sehemu ya mwendelezo mpana wa Kiingereza cha Kipijini cha Afrika Magharibi (WAPE). Naijá inazungumzwa na zaidi ya watu milioni 121 na ni miongoni mwa lugha 20 zinazozungumzwa zaidi duniani. Licha ya hayo, bado inawakilishwa vibaya katika korasi zilizopo. Kutokana na ufanano wake na WAPE, mara nyingi huitwa kwa upana kama WAPE katika seti za data za awali, na kusababisha kutofautiana katika uwakilishi. Katika makala haya, mikataba ya tahajia inayotumika katika Wikipedia inakubaliwa, kwa kufuata mapendekezo ya Adelani et al. (2025).

Yorùbá (yo) asili yake ni Kusini-Magharibi mwa Nigeria, Benin na Togo, na inazungumzwa na zaidi ya watu milioni 54. Yorùbá ina herufi 25 za Kilatini, bila kujumuisha vibambo vya Kilatini (c, q, v, x na z), na badala yake inajumuisha vibambo vya ziada (ẹ, gb, ṣ, ọ). Yorùbá ni lugha inayotenga sana na ni ya Naijá-Congo/Volta-Niger kama Kiigbo. Yorùbá ni lugha ya toni yenye toni tatu: chini ("\"), kati ("-", si lazima) na juu ("/"). Alama za toni na nukta za chini ni muhimu sana katika matamshi ya maneno na kuzalisha sauti sahihi; kutokuwepo kwake mara nyingi husababisha matokeo mabaya zaidi kwenye kazi za usemi za mkondo wa chini kama vile TTS (Ògúnrẹ́mí et al., 2024).

## 3.2 Ukusanyaji wa Data za Maandishi

Takwimu za data za maandishi zinaonyeshwa katika Jedwali 1. Ili kupata sentensi sambamba katika jozi za lugha, tunatumia nyenzo tatu zilizopo: NTREX (Federmann et al., 2022) kwa Hausa–Igbo, SSA-MT (Li et al., 2025) kwa Igbo–Yorùbá, na MAFAND (Adelani et al., 2022b) kwa Hausa–Yorùbá.

p04-01.png

Jedwali 2: Taarifa za Usemi za NaijaS2ST kabla na baada ya Udhibiti Ubora (QC).

Ili kupunguza uchafuzi wa data, seti ya ziada ya sentensi 1,000 inakusanywa kwa Kiingereza kutoka tovuti ya VOA. Sentensi hizi hazilingani na data zoezi yoyote na zimegawanywa kwa usawa katika mazingira ya Nigeria na Uingereza. Hii ni kuwezesha tathmini ya modeli za S2ST katika kushughulikia matamshi ya huluki zenye jina katika mazingira mbalimbali ya kijiografia. Aidha, sentensi 1,000 za tathmini zinakusanywa kila moja kwa Hausa na Yorùbá. Kwa Igbo na Naijá, tuliongeza data ya tathmini kwa kutafsiri sehemu zilizokosekana (yaani, MAFAND kwa Igbo na seti kamili kwa Naijá). Kwa jumla, sentensi 5,000 zinakusanywa kwa ajili ya mafunzo na 1,000 zimehifadhiwa kwa tathmini.

## 3.3 Ukusanyaji wa Data ya Usemi

Uajiri wa Wazungumzaji Tuliajiri waratibu wa lugha (LCs) wanaofanya kazi katika mazingira ya kitaaluma kwa kila moja ya lugha za Nigeria. Kila LC anaendelea kuajiri wazungumzaji ndani ya jiji lilelile, wengi wao kutoka chuo kikuu cha nyumbani, jamii, au familia na marafiki wa karibu. Kwa Hausa, Igbo na Yorùbá, tuliajiri wazungumzaji 72 wengi wao kutoka majimbo ya Kano, Anambra/Imo na Lagos/Ogun mtawalia kurekodi data ya maandishi iliyokusanywa kupitia utaratibu uliofafanuliwa katika §3.2. Kila mtu aliyejitolea alirekodi matamshi 250, yakijumuisha sentensi 6,000 kwa jumla, huku kila sentensi ikirekodiwa mara tatu. Hatimaye, kwa Kiingereza (lafudhi ya Naijá), wazungumzaji kutoka maeneo mawili tofauti nchini Nigeria waliajiriwa katika vyanzo vyote vya data isipokuwa NTREX, nusu kutoka Kaskazini (Kano) na nusu kutoka Kusini (hasa Lagos na mazingira yake), wakihusisha wazungumzaji 32 kwa jumla. Kwa NTREX, data ya usemi ya Kiingereza ilikusanywa pia katika lafudhi hizo hizo mbili na wasemaji wanane zaidi. Wasemaji wa mgawanyo wa mafunzo, maendeleo na majaribio ni tofauti kabisa.

Zana ya Kurekodi Kwa kuwa wafafanuzi walikuwa wametawanyika kijiografia, programu ya simu ya Telegram ilitumika kurekodi matamshi kwa sababu za kivitendo. Uratibu wote na usimamizi wa mradi ulifanywa kupitia WhatsApp kwa kuwa ni jukwaa la mawasiliano linalotumika sana nchini Nigeria. Faili za sauti hurekodiwa kwa kiwango cha sampuli cha 48 kHz na uwiano wa ishara-kwa-kelele wa angalau 30 dB. Jedwali la 2 linatoa maelezo kuhusu idadi ya rekodi, idadi ya saa na mgawanyo wa kijinsia. Tazama Kiambatisho B kwa maelezo.

Udhibiti wa Ubora Udhibiti wa ubora (QC) ulifanyika kwa utaratibu kwa kila msomaji na lugha kwa seti za maendeleo na majaribio. Hasa, matamshi 3 hadi 5 kwa kila msomaji yalichukuliwa sampuli ili kutathmini ubora wa usemi (k.m., uasilia, marudio, ukubwa wa sauti) na hali za kurekodi (k.m., kelele za chinichini, ubora wa maikrofoni). Matatizo yaliyotambuliwa mara nyingi yalijumuisha kelele nyingi za chinichini, ubora duni wa maikrofoni, na sauti ya chini. Kutokana na hili, matamshi kutoka kwa wasomaji ambao mara kwa mara walionyesha matatizo kama haya yalitupiliwa mbali na kurekodiwa upya na washiriki wapya. Rekodi zote zenye matatizo katika seti za maendeleo na majaribio zilirekodiwa upya kikamilifu. Kwa sababu za kibajeti, kurekodi upya hakukufanyika kwa seti ya mafunzo. Badala yake, kipaumbele kilipewa kuhakikisha uratibu safi kabisa wa seti za maendeleo na majaribio. Jedwali la 2 linafupisha takwimu za seti ya data ya usemi kabla na baada ya Udhibiti Ubora.

## 4 Mipangilio ya Majaribio

## 4.1 Modeli

Mbinu za Kufuatana Mifumo ya S2TT na S2ST inayofuatana inahusisha hatua mbili: (1) unukuzi wa ASR na (2) Tafsiri katika lugha lengwa. Katika S2ST, kuna hatua ya tatu ya "usanisi wa sauti," ambapo maandishi yaliyotafsiriwa hubadilishwa kuwa usemi kupitia modeli ya TTS. Kwa ASR, tunatumia modeli ya Omnilingual-ASR 1B LLM (Team et al., 2025). Kwa tafsiri, tunatathmini mifumo miwili: NLLB-200 3.3B (Costa-jussà et al., 2024) iliyofunzwa kwa ajili ya MT pekee, na Tiny-Aya-Global 3B (Salamanca et al., 2026), ambayo inasaidia lugha zetu tatu za Nigeria, lakini haiungi mkono kiasili Naijá. Tunatumia mifano-5 kutoka seti ya DEV kwa udokezaji kwa mifano michache wa modeli TinyAya, Gemma 3n-E2B-it (Gemma 3) na Gemma 4-E4B-it (Gemma 4) (angalia Kiambatisho D kwa ingizo). Majaribio yote ya S2ST yanatumia Gemini 2.5 Flash TTS.

Mbinu za Mwisho-hadi-Mwisho Tofauti na mifumo ya kufuatana, E2E S2TT na S2ST hujifunza kwa pamoja uoanishaji wa moja kwa moja kutoka kwa pembejeo za usemi hadi kwa matokeo ya maandishi au usemi, hivyo kuondoa hitaji la ASR ya kati. Kwa kazi ya S2TT, tunatathmini SeamlessM4T-Large V2 (2.3B) katika mipangilio mitatu: (1) Makisio ya zero-shot kwenye seti ya majaribio (2) Uboreshaji wa lugha moja (Mono-FT) kwa kila lugha ili kuboresha zaidi ujumlishaji (3) Uboreshaji wa lugha nyingi (Multi-FT) unaochanganya lugha zote kwa kila mwelekeo wa tafsiri (Eng↔lugha zenye rasilimali chache (LRL)). Kwa Mono-FT, kila modeli maalum ya lugha hufundishwa kwa kiwango cha kujifunza (LR) cha 1e-5, hatua 16 za mkusanyiko wa gradient (GA) na epoch 3. LR ya 5e-6, hatua 32 za GA na epoch 3 hutumika kwa Multi-FT.

p05-01.png

Jedwali la 3: Matokeo ya tafsiri ya usemi-kwa-maandishi (SSA-COMET ↑). Italiki zinaonyesha bora ndani ya kila mbinu; herufi nzito zinaonyesha bora kwa jumla huku zilizopigiwa mstari zinaonyesha matokeo ya pili bora. Uboreshaji wa lugha nyingi (FT) ni modeli iliyoboreshwa kwenye data zote za lugha za Nigeria. Naijá haiauniwi na NLLB, tunaiweka alama N/A

p05-02.png

Jedwali la 4: Matokeo ya tafsiri ya usemi-kwa-maandishi (ChrF++ ↑). Herufi nzito zinaonyesha bora kwa jumla huku zilizopigiwa mstari zinaonyesha matokeo ya pili bora. Uboreshaji wa lugha nyingi (Multi FT) unatumia data zote za Nigeria. NLLB haiauni Naijá.

Kwa tathmini ya LRL↔English S2ST, tunatumia SeamlessM4T-large 2.3B kwa mipangilio yote miwili ya zero-shot na Mono-FT, kwa kuwa SeamlessM4T-Large V2 haiauni uboreshaji wa S2ST. Kwa vile Kihausa hakiauniwi katika SeamlessM4T, kinawekwa kwenye kipashio msingi cha lugha mbadala kutoka familia ya lugha ileile (Kiarabu), kufuatia Adelani et al. (2022a). Vivyo hivyo, tunaweka Naijá kwa Kifaransa, kwa kuwa inafanana sana na Kiingereza na kwa hivyo inapaswa kuunganishwa na lugha ya Ulaya. Matokeo ya lugha hizi mbili kwa hivyo yanapaswa kufasiriwa kama nyongeza iliyoboreshwa badala ya kuakisi ufunikaji asilia wa lugha nyingi wa modeli. Mafunzo yanafanywa kwa LR ya 1e-5, ukubwa wa kundi 2 na kiwango cha juu cha epoch 10 kwa kusimamishwa mapema. Kumbuka kuwa mwelekeo mwingine katika S2ST (yaani Kiingereza→LRL) umeachwa kwa sababu SeamlessM4T inaauni tu tafsiri kuelekea lugha zenye rasilimali nyingi.

AudioLLMs Tunatathmini LLM za umiliki zinazoauni lugha zenye rasilimali chache kwa kazi za S2TT na S2ST (yaani, Gemini 2.5, Gemini 3.1, GPT-Audio). Kwa kulinganisha, tunatathmini pia Gemma 4 kwa S2TT kama chaguo la programu huria. Kwa kuwa Gemini kwa sasa haiauni S2ST asilia, tunaunda mfumo wa kufuatana wa S2ST kwa kutumia Gemini 2.5 TTS kwenye matokeo ya mfumo wake wa S2TT. Kumbuka kuwa AudioLLMs/LLM nyingi za hali ya juu za aina nyingi, kama vile Qwen3-Omni (Xu et al., 2025) au DeSTA2 (Lu et al., 2025), haziungi mkono lugha zetu zilizofanyiwa utafiti.

## 4.2 Vipimo vya Tathmini

Vipimo vya kileksika na vya upachikaji hutumiwa ili kupata tathmini kamili ya utendaji wa modeli. Hasa, tunaripoti SSA-COMET (-MTL) (Li et al., 2025), ambayo ni upanuzi wa kipimo cha COMET (Rei et al., 2020) kwa lugha za Afrika. COMET inajumuisha ufanano wa semantiki kati ya tafsiri za mfumo na tafsiri rejea kwa kutumia visimbaji vilivyofunzwa awali vya lugha nyingi ili kukokotoa uwakilishaji wa sentensi uliozingatia muktadha. Tunatumia pia ChrF++ (Popović, 2015), kipimo chenye msingi wa n-gram za herufi ambacho kinakokotoa alama-F juu ya mfuatano wa herufi zinazopishana kati ya mfumo na rejea. Kwa kufanya kazi katika kiwango cha herufi, ChrF++ ni nyeti zaidi kwa tofauti za kimofolojia na ufanano wa tahajia kuliko vipimo vya kiwango cha neno, lakini wakati mwingine si vya kutegemewa kwa LRL nyingi (Freitag et al., 2022; Wang et al., 2024).

p06-01.png

Jedwali la 5: Matokeo ya tafsiri ya usemi-kwa-maandishi (SSA-COMET ↑) kwa AudioLLM, yakilinganishwa na uboreshaji unaosimamiwa kikamilifu (Seamless M4T). Italiki zinaonyesha bora ndani ya kila mbinu; herufi nzito ni bora kwa jumla. Matokeo ya pili bora yamepigiwa mstari.

Kwa vipimo vya S2ST, tunakokotoa ASR-COMET kwa kufanya ASR kwenye tafsiri za sauti zilizotabiriwa kwa kutumia Omnilingual-ASR, ikifuatiwa na SSA-COMET kwenye unukuzi, kama ilivyo katika kazi ya S2TT.

## 5 Matokeo

## 5.1 Matokeo ya Tafsiri ya Usemi-kwa-Maandishi

Ulinganisho wa Kiusanifu Kwa ujumla, tunaona faida thabiti ya mbinu za E2E na zile zinazotegemea LLM za sauti ikilinganishwa na mbinu za kawaida za S2TT zinazotumia mifuatano (Majedwali 3–5). Hasa, usanidi bora wa E2E (yaani, SeamlessM4T na Mono-FT au Multi-FT) na Audio LLM yenye nguvu zaidi (Gemini 3.1) zote zinapita mfumo wa mfuatano wa Omnilingual ASR + MT. Mwelekeo huu unalingana na matokeo ya awali kwamba mifumo ya kufuatana ya S2TT inaweza kuathiriwa na uenezaji wa makosa, ambapo makosa ya unukuzi kutoka ASR hujumlisha athari katika hatua za baadaye wakati wa MT (Etchegoyhen et al., 2022). Ili kutathmini kama kushuka kwa utendaji wa kufuatana kunatokana hasa na makosa ya ASR au vikwazo vya MT, tunaoanisha msingi thabiti wa ASR wa Omnilingual na modeli nyingi za MT (Majedwali 3, 4). Matokeo yanaonyesha kwamba kwa Kihausa na Kiigbo, utendaji unabaki kuwa sawa kiasi katika mifumo ya nyuma ya NLLB na TinyAya bila kujali mwelekeo wa lugha. Kinyume chake, Kiyorùbá kinaonyesha uwezekano mkubwa wa kuathiriwa na uchaguzi wa modeli ya MT: kubadilisha NLLB na Tiny Aya kunasababisha kushuka kwa kiasi kikubwa katika SSA-COMET (kwa mfano, 50.6 → 35.5 kwa XX→Eng; 58.0 → 48.4 kwa Eng→XX).

Uboreshaji wa Mwisho-hadi-Mwisho Jedwali la 3 linaonyesha tabia isiyo na ulinganifu kabisa ya zero-shot ya SeamlessM4T katika mielekeo na lugha mbalimbali. Katika mpangilio wa LRL→Kiingereza, utendaji hubadilikabadilika: wakati matokeo ya Kiyorùbá na Kinaijá yapo juu kiasi katika alama za SSA-COMET za 52.4 na 57.0, Kiigbo na Kihausa vinabaki nyuma kwa kiasi kikubwa (20.6 na 14.6, mtawalia). Utendaji wa chini hasa kwa Kihausa na Kinaijá kwa Kiingereza→LRL unatarajiwa kutokana na hali yao ya kutokuungwa mkono katika modeli ya msingi.

Kutopatana kwa vipimo kwa matokeo ya lugha isiyo sahihi Katika mwelekeo wa kinyume wa Kiingereza→LRL, alama za zero-shot za Kiigbo na Kiyorùbá zinaonekana kuonyesha alama za juu kiasi za SSA-COMET (53.1 & 55.4, mtawalia). Hata hivyo, hili halionekani katika ChrF++ (Jedwali 4), ambapo alama hubaki chini kwa kiasi kikubwa. Tofauti hii inaangazia kikwazo kikuu cha vipimo vinavyotegemea upachikaji: SSA-COMET inastahimili zaidi kutolingana kwa msamiati na umbo la nje, ilhali ChrF++ inaadhibu mikengeuko hiyo kwa njia ya moja kwa moja zaidi. Ukaguzi kwa mikono wa matokeo unaonyesha kuwa sehemu kubwa ya utabiri wa SeamlessM4T inabaki katika lugha chanzo. Hii inaashiria kuwa modeli mara nyingi hushindwa kutekeleza tafsiri kikamilifu licha ya kupata alama za wastani za ufanano wa semantiki, na inaangazia haja ya kuwa na vipimo vingi vya tathmini. Ingawa ChrF++ kwa ujumla si ya kutegemewa kwani mara nyingi hupata alama za chini kwa lugha kama Yorùbá zenye matumizi makubwa ya alama za matamshi na kuadhibu maendeleo (yaani, lugha yenye alama ya juu zaidi ya SSA-COMET kati ya lugha tatu ilipata alama ya chini zaidi kwa ChrF++ katika Jedwali 4), inaweza kugundua makosa rahisi ambayo vipimo vya kisasa zaidi haviwezi.

p07-01.png

Jedwali 6: Matokeo ya tafsiri ya usemi-kwa-usemi (ASR-COMET ↑). Italiki zinaonyesha bora zaidi ndani ya kila mbinu; herufi nzito zinaonyesha bora zaidi kwa jumla huku ya pili bora ikipigiwa mstari. Modeli bora kwa kila mbinu hutumika kama msingi wa TTS. Hivyo, tunatumia Omni+NLLB kwa Hausa, Igbo na Yorùbá, na Tiny Aya kwa Naijá, kwani haiauniwi na NLLB.

SeamlessM4T inaonyesha tabia tofauti kabisa kwenye Naijá ikilinganishwa na jozi nyingine za lugha. Ingawa Mono-FT inaboresha alama za SSA-COMET juu ya mpangilio wa Zero-Shot, mwelekeo kinyume unazingatiwa kwa ChrF++. Sababu moja inayowezekana ni kiasi kidogo cha data za mafunzo za Naijá zilizopo, jambo linalofanya uboreshaji, hasa kwa kutumia lugha mbadala, kuwa mgumu zaidi.

## Uboreshaji husaidia uzalishaji wa lugha isiyo sahihi

Uboreshaji hupunguza kwa kiasi kikubwa changamoto hizi, lakini mafanikio hutegemea kwa kiasi kikubwa mwelekeo na mkakati wa mafunzo. Katika mwelekeo wa LRL→Eng, Multi-FT hutoa maboresho makubwa kwa Hausa, Igbo na Naijá jambo linalodokeza kwamba uwakilishi wa pamoja wa lugha husaidia kufidia uhaba wa data kwa kila lugha. Hata hivyo, hii inakuja kwa gharama ndogo kwa Yorùbá, ambapo utendakazi wa zero-shot tayari ni imara, na inaashiria uwezekano wa mwingiliano kati ya lugha. Kwa upande mwingine, Mono-FT huboresha utendakazi kwa uthabiti katika lugha zote na kufikia matokeo bora kwa ujumla katika mwelekeo huu (kwa mfano, 60.3 kwa Yorùbá), huku Naijá ikiwa ubaguzi, pengine kutokana na kiasi kidogo cha data za mafunzo zilizopo. Hii inapendekeza kwamba mafunzo ya pamoja yanaweza kusababisha mabadilishano kati ya lugha ambayo hayapo katika urekebishaji mahususi wa lugha.

Mwelekeo hubadilika kwa English→LRL, ambapo Multi-FT mara kwa mara hufanya vizuri zaidi kuliko Mono-FT katika SSA-COMET na ChrF kwa Hausa, Igbo na Yorùbá, na bado hufikia matokeo ya juu kiasi kwa Naijá. Kwa kuzingatia hali ya rasilimali chache ya mazingira haya, hii inapendekeza kuwa utendaji unaathiriwa zaidi na upatikanaji wa data kwa ujumla, huku mafunzo ya pamoja ya lugha nyingi yakitoa manufaa makubwa kuliko uboreshaji mahususi wa lugha.

p07-02.png

Jedwali la 7: Matokeo ya tathmini ya kibinadamu ya S2ST (wastani wa mizani ya Likert 0-100 ↑). Italiki zinaonyesha bora ndani ya kila mbinu; herufi nzito ni bora kwa jumla. Iliyopigiwa mstari ni ya pili kwa ubora.

Tathmini ya AudioLLM Kama inavyoonyeshwa katika Jedwali la 5, Audio LLMs zinaweka msingi wa juu zaidi kwa S2TT, huku Gemini 3.1 ikiibuka kama modeli yenye nguvu zaidi katika jozi zote za lugha na mielekeo yote. Hasa, chini ya udokezaji kwa mifano, Gemini 3.1 inafikia alama bora zaidi za jumla za SSA-COMET, na inazidi modeli bora zilizoboreshwa za SeamlessM4T (wastani wa tofauti ya pointi -8) na mifumo yote iliyofuatana. Zaidi ya hayo, inaonekana mara kwa mara katika modeli za Gemini kwamba udokezaji kwa mifano husaidia katika kutoa mafanikio ya wastani lakini ya kuaminika juu ya utendaji wake wa zero-shot. Hii inaonyesha kwamba ujifunzaji katika muktadha husaidia kuleta uthabiti wa upatanishi kati ya lugha katika mazingira ya rasilimali chache. Kinyume chake, GPT-Audio inaonyesha utendaji dhaifu na usio thabiti hasa kwa LRL→English, ambapo udokezaji kwa mifano hauboreshi matokeo mara kwa mara, na hata husababisha kuzorota. Vivyo hivyo, Gemma 4 haiboreshi kwa udokezaji kwa mifano, na inaripoti wastani wa alama za chini kabisa katika kategoria ya AudioLLM, na ni ya chini kuliko ile ya SeamlessM4T. Tazama Kiambatisho A.2 kwa maelezo zaidi.

## 5.2 Matokeo ya Tafsiri ya Usemi-kwa-Usemi

Mifumo ya usemi-hadi-usemi Jedwali la 6 linawasilisha matokeo ya S2ST katika mbinu za mfuatano, E2E, na zile zinazotegemea AudioLLM. Matokeo yanaimarisha muundo thabiti ulioonekana katika S2TT; utendaji unasukumwa kwa kiasi kikubwa na ubora wa kipengele cha tafsiri badala ya uzalishaji wa usemi. Kwa LRL→Kiingereza, mifumo ya AudioLLM inafikia matokeo bora zaidi kwa ujumla, huku Gemini 3.1 (few-shot) + TTS ikifikia alama ya juu zaidi kwa Kihausa (63.3), ikizishinda mifumo ya mfuatano kwa tofauti ya 12.9. Faida hii inaonekana katika lugha nyingine, zote zikizishinda mbinu za mfuatano kwa tofauti ya zaidi ya 10. Kumbuka kuwa tofauti ya lafudhi katika kipengele cha TTS (Received Pronunciation (RP) ya Uingereza dhidi ya Kiingereza cha Nigeria) ina athari ndogo katika mwelekeo wa LRL→Kiingereza, ikiwa na tofauti ndogo tu katika lugha zote. Isipokuwa kuu ni mbinu ya mfuatano kwenye Kinaijá, ambapo utendaji unapungua kwa dhahiri chini ya usemi wenye lafudhi ya Uingereza. Hili linaweza kuelezewa na ufanano wa kiisimu kati ya Naijá na Kiingereza chenye lafudhi ya Kinigeria, ambao huenda ukatoa faida wakati usemi lengwa unapolingana kwa karibu zaidi na muktadha wa lugha chanzo. Kwa ujumla, matokeo haya yanapendekeza kuwa uchaguzi wa lafudhi katika kipengele cha TTS una athari ndogo kwa ubora wa usemi-kwa-usemi wakati Kiingereza ni lugha lengwa.

Kinyume chake, mwelekeo wa Kiingereza→LRL unaonyesha faida iliyo wazi zaidi kwa mbinu zenye msingi wa AudioLLM ikilinganishwa na mifumo ya mfululizo. Gemini 3.1 ikiwa na TTS ya Kiingereza cha Kinigeria (Naija) inafikia utendaji bora zaidi katika lugha nyingi lengwa (k.m., 45.8 kwa Kihausa, 40.0 kwa Kiigbo na 47.6 kwa Naijá), huku mbinu ya mfululizo ikisalia kuwa na ufanisi zaidi kwa Kiyorùbá (39.8). Zaidi ya hayo, S2ST ikiwa na SeamlessM4T (ya lugha nyingi) inafanya vibaya zaidi ikilinganishwa na mbinu zote za mfululizo na AudioLLM, jambo ambalo huenda likatokana na ubora dhaifu wa tafsiri kutoka kwa modeli ya V1, na ilitoa tu Kiingereza kwa Naijá. Hili linasisitiza kuwa ubora wa tafsiri unasalia kuwa kikwazo kikuu katika utendaji wa S2ST.

## 5.3 Tathmini ya Kibinadamu

Ili kutathmini ubora wa tafsiri, tunafanya tafiti sita za tathmini ya kibinadamu, zinazolingana na kila jozi ya lugha ya Kiingereza↔XX. Kila utafiti unakamilishwa na wafafanuzi watatu wa lugha mbili, ambao hutathmini utoshelevu wa semantiki wa tafsiri na ubora wa matamshi wa matokeo ya S2ST yaliyozalishwa kwa kipimo cha 0–100. Kwa matamshi 100 yaliyochukuliwa kwa nasibu kutoka kwenye seti ya majaribio ya muktadha wa Nigeria, tunaunda kipengele kimoja cha tathmini kwa kila dhana ya uundaji, kwa kutumia mfumo imara zaidi katika kila moja: Omnilingual-ASR + NLLB (kufuatana), SeamlessM4T Multi-FT (E2E), na Gemini 3.1 + Gemini 2.5-TTS (AudioLLM). Kwa kuwa Eng→XX haina dhana ya E2E, tunatathmini mipangilio ya kufuatana na AudioLLM pekee, na hivyo kutoa vipengele 200 kwa Eng→XX na 300 kwa XX→Eng. Maelezo zaidi yanaweza kupatikana katika Kiambatisho H.

Kwa ujumla, matokeo ya tathmini ya kibinadamu yanaonyesha daraja thabiti katika jozi za lugha na mielekeo ya tafsiri. Mifumo ya AudioLLM inapata alama za juu zaidi za ubora wa tafsiri, ikiwa na wastani wa alama unaozidi 88%, ilhali mifumo ya kufuatana inafikia utendaji wa wastani (65–77%) na modeli za E2E zinapokea alama za chini zaidi (Jedwali 7). Katika lugha zilizotathminiwa, Kiigbo kinapokea alama za chini zaidi za kibinadamu, kikiakisi muundo ulioonekana katika matokeo ya tathmini ya kiotomatiki katika Jedwali 6. Matokeo haya yanaweza kuakisi hadhi ya Kiigbo ya kuwa na rasilimali chache kwa kulinganisha na lugha nyingine.

## 6 Uchambuzi Zaidi

## 6.1 Usambazaji wa Urefu wa Sentensi

Ili kuchunguza zaidi ubora wa tafsiri, tunachambua uwiano wa urefu wa sentensi kati ya utabiri na ukweli halisi katika usanifu mbalimbali. Vielelezo 2 na 3 vinaonyesha usambazaji huu kwa mwelekeo wa LRL→Eng na Eng→LRL, mtawalia. Mbinu ya mfuatano hutoa usambazaji thabiti na finyu zaidi, ukijikita karibu na 1.0 kwa tofauti ndogo. Ijapokuwa mifumo ya mfuatano inaweza kueneza makosa ya ASR kwenye hatua za baadaye, kizuizi chao cha kati husaidia kutekeleza upatanishi wa kimuundo na kuzuia uzalishaji usiodhibitiwa au upunguzaji mkali.

Kinyume chake, SeamlessM4T inaonyesha ukosefu wa uthabiti mkubwa, ikiwa na usambazaji mzito chini unaoashiria upungufu wa utoaji wa kimfumo, hasa kwa Kihausa. Hili huenda linatokana na Kihausa kutosaidiwa katika modeli msingi ya SeamlessM4T na kushughulikiwa kupitia vipashio msingi vya Kiarabu vya wakala, na kusababisha kushindwa mara kwa mara kwa uzalishaji, matokeo ya lugha chanzo yasiyotafsiriwa na maneno yanayojirudia.

LLM za sauti zinaonyesha tofauti kubwa zaidi, huku mikia ya juu mara nyingi ikizidi uwiano wa 2.0, ikionyesha uzalishaji wa kupita kiasi. Uchunguzi kwa mikono wa matokeo 50 marefu zaidi yaliyozalishwa kupita kiasi ulifichua kuwa yote yalikuwa ni vifungu halali, virefu vya kufafanua ambavyo hufungua vishazi vilivyoshikamana kuwa sentensi dhahiri changamano huku vikihifadhi maana. Hii inaelezea tofauti kati ya upendeleo wa binadamu kwa matokeo ya LLM za sauti na uzalishaji wao wa kupita kiasi unaoonekana, kwani vipimo vya uwiano wa urefu wa sentensi huadhibu uwingi huo wa maneno, ilhali watathmini binadamu na vipimo vya semantiki (k.m., SSA-COMET) hukadiria vyema, kwani usahihi wa tafsiri haathiriki. Uchambuzi zaidi umejumuishwa katika Kiambatisho G.

p09-01.png

Kielelezo 2: Uwiano wa urefu wa sentensi wa utabiri na ukweli halisi kwa tafsiri ya XX → Kiingereza.

p09-02.png

Kielelezo 3: Uwiano wa urefu wa sentensi kwa Kiingereza→XX.

## 6.2 Uchambuzi wa Aina za Maneno (POS)

Ili kuelewa zaidi njia za kushindwa za dhana tofauti, tunafanya uchambuzi wa makosa ya POS kwenye matokeo ya mifumo bora zaidi ya AudioLLM na mifumo inayofuatana (Kielelezo 4 na Kiambatisho F). Uwekaji tagi za POS unafanywa kiotomatiki kwa kutumia vitambulishi vya programu huria, ambavyo ni modeli za kisimbaji za AfroXLMR-76L (Adelani et al., 2024) zilizorekebishwa kwa lugha moja na kufunzwa kwenye MasakhaPOS (Dione et al., 2023). Uchambuzi unahusisha tu Eng→XX, ukiweka tagi kwa maandishi ya lugha lengwa ya rejea na yaliyotabiriwa (kwa kitambulishi kilekile) ili kutenga ubora wa uzalishaji wa lugha lengwa.

Inaweza kuonekana kuwa alama za jumla huficha tofauti za kimfumo za dhana. Uchanganuzi wa kiwango cha POS unaonyesha makosa ya AudioLLM hujikita kwenye tagi za darasa-wazi, zenye maudhui (k.m., X, ADV, VERB, SYM) na ni machache zaidi kwenye tagi za darasa-funge (k.m., CCONJ, PROPN, NUM). Mifumo ya kufuatana inaonyesha muundo wa kinyume, ikiwa na SYM, NUM, na PUNCT zinazotawala, na VERB ikibaki thabiti kwa kulinganisha. Tunahusisha hili na tofauti za upendeleo wa kianzilishi; AudioLLM huathirika kwa urahisi na mabadiliko ya semantiki kwenye maneno ya maudhui, huku mifumo ya mfululizo ikiwa hatarini zaidi kwenye kategoria nyeti kwa unukuzi kutokana na kizuizi cha kati cha maandishi.

Zaidi ya hayo, Kiyorùbá kinatofautiana na lugha nyingine, kikionyesha makosa ya juu ya SYM na INTJ na usambazaji tambarare zaidi wa makosa, ilhali Kihausa, Kiigbo, na Kinaijá huonyesha viwango vinavyofanana kwa mapana katika dhana zote. Hili linapatana na unyeti mkubwa wa Kiyorùbá kwa uchaguzi wa modeli ya MT (Sehemu ya 5.1), unaoakisi wasifu wake kama lugha inayojitenga sana inayotegemea alama za toni na nukta chini (Ògúnrẹ́mí et al., 2024). Kwa kuwa Kiyorùbá husimba POS kwa njia ya prosodi na othografia badala ya kimofolojia, tofauti hizi ni dhaifu chini ya unukuzi wa S2T na ni vigumu zaidi kwa vipimo vya jumla kuzinasa (tazama Kiambatisho F).

p09-03.png

Kielelezo 4: Viwango vya makosa vya POS kwa S2TT ya Kiingereza→Kiyorùbá kwa kutumia AudioLLM yenye utendaji bora.

## 7 Hitimisho

Katika makala haya, tulianzisha NaijaS2ST, seti ya data sambamba ya usemi–maandishi kwa Kiigbo, Kihausa, Kiyorùbá, na Pijini ya Kinigeria zikiwa zimeoanishwa na Kiingereza, iliyoundwa kushughulikia uhaba wa rasilimali za usemi za ubora wa juu, zenye utofauti kwa lugha zenye rasilimali chache katika miktadha ya Kiafrika. Seti ya data inawezesha tathmini sanifu ya mifumo ya S2TT na S2ST chini ya hali halisi za lafudhi nyingi na za lugha nyingi, ikiwa na rekodi zilizoratibiwa kwa uangalifu zinazojumuisha wazungumzaji mbalimbali, lahaja, na migawanyo iliyodhibitiwa ubora.

Kwa kutumia NaijaS2ST, tafiti za kina za ulinganishaji zilifanywa katika mbinu za mfuatano, E2E, na zenye msingi wa AudioLLM katika mipangilio ya tafsiri ya pande mbili. Matokeo yanaonyesha faida ya wazi ya mifumo ya E2E na AudioLLM juu ya mbinu za jadi za mfuatano, huku AudioLLM zikifikia utendaji bora zaidi kwa jumla. Uboreshaji ni muhimu kwa modeli za E2E, lakini unaonyesha athari kali za mwelekeo; urekebishaji wa lugha moja unafaa zaidi kwa LRL→Kiingereza, ilhali mafunzo ya lugha nyingi yanaleta faida kubwa zaidi katika mwelekeo wa kinyume. Aidha, ubora wa tafsiri unasalia kuwa kikwazo kikuu kwa S2ST, wakati uchaguzi wa usanisi wa usemi ikiwemo tofauti za lafudhi, una athari ndogo kwa kulinganisha katika hali za LRL→Kiingereza. Tunatumai kazi hii itasaidia utafiti wa siku zijazo kuelekea utafiti imara zaidi, unaoweza kupanuka, na jumuishi wa tafsiri ya usemi ya lugha nyingi.

## 8 Mapungufu

Licha ya upana wa utafiti wetu, vikwazo kadhaa vinasalia. Kwanza, tathmini zetu zinafanywa katika mazingira yaliyodhibitiwa ya nje ya mtandao na kwa hivyo hazichukui masuala ya utekelezaji wa vitendo kama vile kusubiri kwa makisio, vikwazo vya utiririshaji, au ufanisi wa kikokotozi. Hasa, ingawa mifumo inayotegemea AudioLLM inafikia utendaji imara wa tafsiri, inaweza kusababisha gharama kubwa zaidi ya makisio na kusubiri kuliko mbinu za mfuatano au E2E, jambo linaloweza kupunguza utumikaji wake katika mazingira ya wakati halisi au yenye vikwazo vya rasilimali. Aidha, ingawa tumefanya ulinganishi katika dhana mbalimbali za mfuatano, E2E, na zinazotegemea AudioLLM, uchunguzi wetu wa usanidi wa modeli si kamili. Kwa AudioLLM hasa, tunatathmini tu seti ndogo ya mikakati ya kutoa ingizo na usimbuaji, na hatuchunguzi kwa utaratibu nafasi pana ya usanifu wa uhandisi vidokezo, usanidi wa ujifunzaji katika muktadha, au mbinu za upatanishi. Kwa kuzingatia unyeti wa AudioLLM kwa uundaji wa ingizo, mafanikio zaidi ya utendaji yanaweza kufikiwa kupitia uboreshaji wa kina zaidi.

## 9 Masuala ya Kimaadili

Mradi huu ulihusisha kukusanya data ya usemi kutoka kwa washiriki zaidi ya 250 kote Nigeria. Washiriki wote walitoa idhini yao ya ufahamu kwa matumizi ya rekodi zao katika utafiti wa tafsiri ya usemi na walifidiwa kwa haki kwa michango yao. Kwa kuzingatia ukubwa wa juhudi za ukusanyaji wa data, hatukutegemea rekodi za kujitolea. Badala yake, kila mshiriki alirekodi takriban sentensi 250 na akapokea $15 kama fidia (ambayo ni kiwango cha haki nchini Nigeria). Vivyo hivyo, waratibu wa lugha na watafsiri pia walifidiwa ipasavyo kwa kazi yao. Watafsiri walilipwa $0.50 kwa kila sentensi, na kusababisha gharama ya jumla ya tafsiri inayozidi $11,000 katika lugha zote. Katika kipindi chote cha mradi, tulihakikisha kwamba wachangiaji walifidiwa kwa haki huku pia tukiruhusu nafasi ya mazungumzo inapohitajika.

Kuhusu faragha na maadili, hatukukusanya maudhui ya faragha, ya kibinafsi, au nyeti, wala hatukuwauliza washiriki kusoma nyenzo kama hizo. Sentensi zote zilizorekodiwa zilitolewa kutoka kwa korasi zinazopatikana kwa umma zilizotengenezwa kwa ajili ya miradi ya awali ya utafiti wa NLP, ikiwa ni pamoja na seti za data za NTREX, SSA-MT, na VOA. Ili kulinda zaidi faragha ya washiriki, tutakataza matumizi ya seti ya data kwa kazi zinazolenga kuwatambulisha tena wazungumzaji. Aidha, hatuna nia ya kutoa taarifa zozote zinazoweza kumtambulisha mtu binafsi (PII) zinazohusiana na washiriki, kama vile majina, anwani za barua pepe, nambari za simu, au metadata nyingine ya utambulisho.

## 10 Shukrani

Utafiti huu uliungwa mkono na ruzuku ya Google kupitia Mila, Baraza la Utafiti wa Sayansi Asilia na Uhandisi (NSERC) la Kanada, na kwa sehemu na programu ya AI2050 katika Schmidt Sciences. Kazi hii iliungwa mkono kwa sehemu na mikopo ya udhamini ya Azure iliyotolewa na Maabara ya Utafiti ya AI for Good ya Microsoft na Tuzo ya Programu ya Kielimu ya Gemini ya Google. Tunamshukuru Elizabeth Salesky kwa mwongozo wake makini na maoni yenye kufikiri katika utafiti huu wote. Mwisho, tunamshukuru Luel Hagos Beyene kwa usaidizi wake wa kiufundi katika uboreshaji wa modeli ya usemi-kwa-maandishi.

## Maelezo

1 Naijá ni jina la utani maarufu kwa Nigeria, na pia jina mbadala la Nigerian-Pidgin (Naijá).

2 Kila mzungumzaji alilipwa $15 kwa kila matamko 250 yaliyorekodiwa.

3 Kwa sababu ya vikwazo vya bajeti, hatukuweka kipaumbele kupata lafudhi zote mbili kwa sentensi zote za NTREX, kwani sehemu kubwa ya maudhui yana mwelekeo wa Kimagharibi zaidi.

4 Vigezo-kuu vilichaguliwa kupitia urekebishaji wa vigezo-kuu.

5 Uchunguzi wa ubora unaonyesha kwamba Tiny Aya mara nyingi huzalisha ishara za nje kama "mnyororo wa mawazo" na metacommentary katika matokeo ya Yorùbá, ikipendekeza kutofautiana kati ya tabia ya kuzalisha inayoongozwa na maagizo na mahitaji yaliyozuiliwa ya tafsiri.

6 Tazama Kiambatisho E kwa matokeo ya vipimo vingine.

## Marejeo

Ife Adebara, Oluwaseun Nifemi, Rashidat Damilola Sikiru, Olanrewaju Israel Lawal, Ololade Anjuwon, Olubayo Adekanmbi, Anthony Soronnadi, John Emeka Eze, and Ewezu Ngim Ngim. 2026. African voices nigeria: 2500 hours of ethically sourced speech data for four nigerian languages. In 7th Workshop on African Natural Language Processing.

David Ifeoluwa Adelani, Jesujoba Alabi, Angela Fan, Julia Kreutzer, Xiaoyu Shen, Machel Reid, Dana Ruiter, Dietrich Klakow, Peter Nabende, Ernie Chang, and 1 others. 2022a. A few thousand translations go a long way! leveraging pre-trained models for african news translation. In Proceedings of the 2022 Conference of the North American Chapter of the Association for Computational Linguistics: Human Language Technologies, pages 3053–3070.

David Ifeoluwa Adelani, Jesujoba Oluwadara Alabi, Angela Fan, Julia Kreutzer, Xiaoyu Shen, Machel Reid, Dana Ruiter, Dietrich Klakow, Peter Nabende, Ernie Chang, Tajuddeen Gwadabe, Freshia Sackey, Bonaventure F. P. Dossou, Chris Emezue, Colin Leong, Michael Beukman, Shamsuddeen H. Muhammad, Guyo D. Jarso, Oreen Yousuf, and 26 others. 2022b. A few thousand translations go a long way! leveraging pre-trained models for African news translation. In Proceedings of the 2022 Conference of the North American Chapter of the Association for Computational Linguistics: Human Language Technologies, pages 3053–3070, Seattle, United States. Association for Computational Linguistics.

David Ifeoluwa Adelani, A. Seza Doğruöz, Iyanuoluwa Shode, and Anuoluwapo Aremu. 2025. Does generative AI speak Nigerian-Pidgin?: Issues about representativeness and bias for multilingualism in LLMs. In Findings of the Association for Computational Linguistics: NAACL 2025, pages 1571–1583, Albuquerque, New Mexico. Association for Computational Linguistics.

David Ifeoluwa Adelani, Hannah Liu, Xiaoyu Shen, Nikita Vassilyev, Jesujoba O. Alabi, Yanke Mao, Haonan Gao, and En-Shiun Annie Lee. 2024. SIB-200: A simple, inclusive, and big evaluation dataset for topic classification in 200+ languages and dialects. In Proceedings of the 18th Conference of the European Chapter of the Association for Computational Linguistics (Volume 1: Long Papers), pages 226–245, St. Julian's, Malta. Association for Computational Linguistics.

Belen Alastruey, Niyati Bafna, Andrea Caciolai, Kevin Heffernan, Artyom Kozhevnikov, Christophe Ropers, Eduardo Sánchez, Charles-'Eric Saint-James, Yiannis (Ioannis) Tsiamas, Chierh Cheng, Joe Chuang, Paul-Ambroise Duquenne, Mark Duppenthaler, Nate Ekberg, Cynthia Gao, Pere-Lluís Huguet Cabot, João Janeiro, Jean Maillard, Gabriel Mejia Gonzalez, and 11 others. 2026. Omnilingual mt: Machine translation for 1,600 languages. ArXiv, abs/2603.16309.

Rosana Ardila, Megan Branson, Kelly Davis, Michael Kohler, Josh Meyer, Michael Henretty, Reuben Morais, Lindsay Saunders, Francis Tyers, and Gregor Weber. 2020. Common voice: A massively-multilingual speech corpus. In Proceedings of the Twelfth Language Resources and Evaluation Conference, pages 4218–4222, Marseille, France. European Language Resources Association.

Alexei Baevski, Henry Zhou, Abdelrahman Mohamed, and Michael Auli. 2020. wav2vec 2.0: a framework for self-supervised learning of speech representations. In Proceedings of the 34th International Conference on Neural Information Processing Systems, NIPS '20, Red Hook, NY, USA. Curran Associates Inc.

Loïc Barrault, Yu-An Chung, Mariano Coria Meglioli, David Dale, Ning Dong, Paul-Ambroise Duquenne, Hady Elsahar, Hongyu Gong, Kevin Heffernan, John Hoffman, Christopher Klaiber, Pengwei Li, Daniel Licht, Jean Maillard, Alice Rakotoarison, Kaushik Ram Sadagopan, Guillaume Wenzek, Ethan Ye, Bapi Akula, and 49 others. 2025. Joint speech and text machine translation for up to 100 languages. Nature, 637(8046):587–593.

Luisa Bentivogli, Mauro Cettolo, Marco Gaido, Alina Karakanta, Alberto Martinelli, Matteo Negri, and Marco Turchi. 2021. Cascade versus direct speech translation: Do the differences still make a difference? In Proceedings of the 59th Annual Meeting of the Association for Computational Linguistics and the 11th International Joint Conference on Natural Language Processing (Volume 1: Long Papers), pages 2873–2887, Online. Association for Computational Linguistics.

Peng-Jen Chen, Kevin Tran, Yilin Yang, Jingfei Du, Justine Kao, Yu-An Chung, Paden Tomasello, Paul-Ambroise Duquenne, Holger Schwenk, Hongyu Gong, Hirofumi Inaguma, Sravya Popuri, Changhan Wang, Juan Pino, Wei-Ning Hsu, and Ann Lee. 2023. Speech-to-speech translation for a real-world unwritten language. In Findings of the Association for Computational Linguistics: ACL 2023, pages 4969–4983, Toronto, Canada. Association for Computational Linguistics.

Alexis Conneau, Ankur Bapna, Yu Zhang, Min Ma, Patrick von Platen, Anton Lozhkov, Colin Cherry, Ye Jia, Clara Rivera, Mihir Kale, Daan van Esch, Vera Axelrod, Simran Khanuja, Jonathan Clark, Orhan Firat, Michael Auli, Sebastian Ruder, Jason Riesa, and Melvin Johnson. 2022a. XTREME-S: Evaluating Cross-lingual Speech Representations. In Interspeech 2022, pages 3248–3252.

Alexis Conneau, Min Ma, Simran Khanuja, Yu Zhang, Vera Axelrod, Siddharth Dalmia, Jason Riesa, Clara Rivera, and Ankur Bapna. 2022b. Fleurs: Few-shot learning evaluation of universal representations of speech. 2022 IEEE Spoken Language Technology Workshop (SLT), pages 798–805.

Marta Ruiz Costa-jussà, James Cross, Onur Çelebi, Maha Elbayad, Kenneth Heafield, Kevin Heffernan, Elahe Kalbassi, Janice Lam, Daniel Licht, Jean Maillard, Anna Sun, Skyler Wang, Guillaume Wenzek, Al Youngblood, Bapi Akula, Loïc Bar-rault, Gabriel Mejia Gonzalez, Prangthip Hansanti, John Hoffman, and 19 others. 2024. Scaling neural machine translation to 200 languages. Nature, 630:841 – 846.

Cheikh M. Bamba Dione, David Ifeoluwa Adelani, Peter Nabende, Jesujoba Alabi, Thapelo Sindane, Happy Buzaaba, Shamsuddeen Hassan Muhammad, Chris Chinenye Emezue, Perez Ogayo, Anuoluwapo Aremu, Catherine Gitau, Derguene Mbaye, Jonathan Mukiibi, Blessing Sibanda, Bonaventure F. P. Dossou, Andiswa Bukula, Rooweither Mabuya, Allahsera Auguste Tapo, Edwin Munkoh-Buabeng, and 25 others. 2023. MasakhaPOS: Part-of-speech tagging for typologically diverse African languages. In Proceedings of the 61st Annual Meeting of the Association for Computational Linguistics (Volume 1: Long Papers), pages 10883–10900, Toronto, Canada. Association for Computational Linguistics.

Qianqian Dong, Fengpeng Yue, Tom Ko, Mingxuan Wang, Qibing Bai, and Yu Zhang. 2022. Leveraging Pseudo-labeled Data to Improve Direct Speech-to-Speech Translation. In Interspeech 2022, pages 1781–1785.

Paul-Ambroise Duquenne, Hongyu Gong, Ning Dong, Jingfei Du, Ann Lee, Vedanuj Goswami, Changhan Wang, Juan Pino, Benoît Sagot, and Holger Schwenk. 2023. SpeechMatrix: A large-scale mined corpus of multilingual speech-to-speech translations. In Proceedings of the 61st Annual Meeting of the Association for Computational Linguistics (Volume 1: Long Papers), pages 16251–16269, Toronto, Canada. Association for Computational Linguistics.

Chris Emezue, The NaijaVoices Community, Busayo Awobade, Abraham Toluwase Owodunni, Handel Emezue, Gloria Monica Tobechukwu Emezue, Nefertiti Nneoma Emezue, Sewade Ogun, Bunmi Akinremi, David Ifeoluwa Adelani, and Chris Pal. 2025. The NaijaVoices Dataset: Cultivating Large-Scale, High-Quality, Culturally-Rich Speech Data for African Languages. In Interspeech 2025, pages 1338–1342.

Thierry Etchegoyhen, Haritz Arzelus, Harritxu Gete, Aitor Alvarez, Iván G. Torre, Juan Manuel MartínDoñas, Ander González-Docasal, and Edson Benites Fernandez. 2022. Cascade or direct speech translation? a case study. Applied Sciences, 12(3).

Christian Federmann, Tom Kocmi, and Ying Xin. 2022. NTREX-128 – news test references for MT evaluation of 128 languages. In Proceedings of the First Workshop on Scaling Up Multilingual Evaluation, pages 21–24, Online. Association for Computational Linguistics.

Markus Freitag, Ricardo Rei, Nitika Mathur, Chi-kiu Lo, Craig Stewart, Eleftherios Avramidis, Tom Kocmi, George Foster, Alon Lavie, and André F. T. Martins. 2022. Results of WMT22 metrics shared task: Stop using BLEU – neural metrics are better and more robust. In Proceedings of the Seventh Conference on Machine Translation (WMT), pages 46–68, Abu Dhabi, United Arab Emirates (Hybrid). Association for Computational Linguistics.

Naman Goyal, Cynthia Gao, Vishrav Chaudhary, Peng-Jen Chen, Guillaume Wenzek, Da Ju, Sanjana Krishnan, Marc'Aurelio Ranzato, Francisco Guzmán, and Angela Fan. 2022. The Flores-101 evaluation benchmark for low-resource and multilingual machine translation. Transactions of the Association for Computational Linguistics, 10:522–538.

Wei-Ning Hsu, Benjamin Bolte, Yao-Hung Hubert Tsai, Kushal Lakhotia, Ruslan Salakhutdinov, and Abdelrahman Mohamed. 2021. Hubert: Self-supervised speech representation learning by masked prediction of hidden units. IEEE/ACM transactions on audio, speech, and language processing, 29:3451–3460.

Ye Jia, Michelle Tadmor Ramanovich, Quan Wang, and Heiga Zen. 2022. CVSS corpus and massively multilingual speech-to-speech translation. In Proceedings of the Thirteenth Language Resources and Evaluation Conference, pages 6691–6703, Marseille, France. European Language Resources Association.

Ye Jia, Ron J Weiss, Fadi Biadsy, Wolfgang Macherey, Melvin Johnson, Zhifeng Chen, and Yonghui Wu. 2019. Direct speech-to-speech translation with a sequence-to-sequence model. In Proc. Interspeech 2019, pages 1123–1127.

Ann Lee, Peng-Jen Chen, Changhan Wang, Jiatao Gu, Sravya Popuri, Xutai Ma, Adam Polyak, Yossi Adi,

Qing He, Yun Tang, Juan Pino, and Wei-Ning Hsu. 2022a. Direct speech-to-speech translation with discrete units. In Proceedings of the 60th Annual Meeting of the Association for Computational Linguistics (Volume 1: Long Papers), pages 3327–3339, Dublin, Ireland. Association for Computational Linguistics.

Ann Lee, Hongyu Gong, Paul-Ambroise Duquenne, Holger Schwenk, Peng-Jen Chen, Changhan Wang, Sravya Popuri, Yossi Adi, Juan Pino, Jiatao Gu, and Wei-Ning Hsu. 2022b. Textless speech-to-speech translation on real data. In Proceedings of the 2022 Conference of the North American Chapter of the Association for Computational Linguistics: Human Language Technologies, pages 860–872, Seattle, United States. Association for Computational Linguistics.

Senyu Li, Jiayi Wang, Felermino D. M. A. Ali, Colin Cherry, Daniel Deutsch, Eleftheria Briakou, Rui Sousa-Silva, Henrique Lopes Cardoso, Pontus Stenetorp, and David Ifeoluwa Adelani. 2025. SSA-COMET: Do LLMs outperform learned metrics in evaluating MT for under-resourced African languages? In Proceedings of the 2025 Conference on Empirical Methods in Natural Language Processing, pages 12979–12998, Suzhou, China. Association for Computational Linguistics.

Ke-Han Lu, Zhehuai Chen, Szu-Wei Fu, ChaoHan Huck Yang, Jagadeesh Balam, Boris Ginsburg, Yu-Chiang Frank Wang, and Hung-Yi Lee. 2025. Developing instruction-following speech language model without speech instruction-tuning data. In ICASSP 2025 - 2025 IEEE International Conference on Acoustics, Speech and Signal Processing (ICASSP), pages 1–5.

Josh Meyer, David Adelani, Edresson Casanova, Alp Öktem, Daniel Whitenack, Julian Weber, Salomon KABONGO KABENAMUALU, Elizabeth Salesky, Iroro Orife, Colin Leong, Perez Ogayo, Chris Chinenye Emezue, Jonathan Mukiibi, Salomey Osei, Apelete AGBOLO, Victor Akinode, Bernard Opoku, Olanrewaju Samuel, Jesujoba Alabi, and Shamsuddeen Hassan Muhammad. 2022. BibleTTS: a large, high-fidelity, multilingual, and uniquely African speech corpus. In Interspeech 2022, pages 2383–2387.

Eliya Nachmani, Alon Levkovitch, Yifan Ding, Chulayuth Asawaroengchai, Heiga Zen, and Michelle Tadmor Ramanovich. 2024. Translatotron 3: Speech to speech translation with monolingual data. In ICASSP 2024 - 2024 IEEE International Conference on Acoustics, Speech and Signal Processing (ICASSP), pages 10686–10690.

Palanichamy Naveen and Pavel Trojovský. 2024. Overview and challenges of machine translation for contextually appropriate translations. iScience, 27(10):110878.

Tolúlọpẹ Ògúnrẹ́mí, Kọ́lá Túbọsún, Anuoluwapo Aremu, Iroro Orife, and David Ifeoluwa Adelani. 2024. ÌròyìnSpeech: A multi-purpose Yorùbá speech corpus. In Proceedings of the 2024 Joint International Conference on Computational Linguistics, Language Resources and Evaluation (LREC-COLING 2024), pages 9296–9303, Torino, Italia. ELRA and ICCL.

Tobi Olatunji, Tejumade Afonja, Aditya Yadavalli, Chris Chinenye Emezue, Sahib Singh, Bonaventure F. P. Dossou, Joanne Osuchukwu, Salomey Osei, Atnafu Lambebo Tonja, Naome Etori, and Clinton Mbataku. 2023. AfriSpeech-200: Pan-African accented speech dataset for clinical and general domain ASR. Transactions of the Association for Computational Linguistics, 11:1669–1685.

Maja Popović. 2015. chrF: character n-gram F-score for automatic MT evaluation. In Proceedings of the Tenth Workshop on Statistical Machine Translation, pages 392–395, Lisbon, Portugal. Association for Computational Linguistics.

Sravya Popuri, Peng-Jen Chen, Changhan Wang, Juan Pino, Yossi Adi, Jiatao Gu, Wei-Ning Hsu, and Ann Lee. 2022. Enhanced Direct Speech-to-Speech Translation Using Self-supervised Pre-training and Data Augmentation. In Interspeech 2022, pages 5195–5199.

Qian qian Dong, Zhiying Huang, Qiao Tian, Chen Xu, Tom Ko, yunlong zhao, Siyuan Feng, Tang Li, Kexin Wang, Xuxin Cheng, Fengpeng Yue, Ye Bai, Xi Chen, Lu Lu, Zejun MA, Yuping Wang, Mingxuan Wang, and Yuxuan Wang. 2024. Polyvoice: Language models for speech to speech translation. In The Twelfth International Conference on Learning Representations.

Ricardo Rei, Craig Stewart, Ana C Farinha, and Alon Lavie. 2020. COMET: A neural framework for MT evaluation. In Proceedings of the 2020 Conference on Empirical Methods in Natural Language Processing (EMNLP), pages 2685–2702, Online. Association for Computational Linguistics.

Paul K. Rubenstein, Chulayuth Asawaroengchai, Duc Dung Nguyen, Ankur Bapna, Zalán Borsos, Félix de Chaumont Quitry, Peter Chen, Dalia El Badawy, Wei Han, Eugene Kharitonov, Hannah Muckenhirn, Dirk Ryan Padfield, James Qin, Daniel Rozenberg, Tara N. Sainath, Johan Schalkwyk, Matthew Sharifi, Michelle D. Tadmor, Ramanovich, and 12 others. 2023. Audiopalm: A large language model that can speak and listen. ArXiv, abs/2306.12925.

Alejandro R. Salamanca, Diana Abagyan, Daniel D'souza, Ammar Khairi, David Mora, Saurabh Dash, Viraat Aryabumi, Sara Rajaee, Mehrnaz Mofakhami, Ananya Sahu, Thomas Euyang, Brittawnya Prince, Madeline Smith, Hangyu Lin, Acyr Locatelli, Sara Hooker, Tom Kocmi, Aidan Gomez, Ivan Zhang, and 7 others. 2026. Tiny aya: Bridging scale and multilingual depth. Preprint, arXiv:2603.11510.

Mohammad Sarim, Saim Shakeel, Laeeba Javed, Mohammad Nadeem, and 1 others. 2025. Direct speech to speech translation: A review. arXiv preprint arXiv:2503.04799.

Omnilingual ASR Team, Gil Keren, Artyom Kozhevnikov, Yen Meng, Christophe Ropers, Matthew Setzler, Skyler Wang, Ifeoluwanimi Adebara, Michael Auli, Can Balioglu, Kevin Chan, Chierh Cheng, Joe Chuang, Caley Droof, Mark Duppenthaler, Paul-Ambroise Duquenne, Alexander Erben, Cynthia Gao, Gabriel Mejia Gonzalez, and 14 others. 2025. Omnilingual ASR: Open-Source Multilingual Speech Recognition for 1600+ Languages. ArXiv, abs/2511.09690.

Changhan Wang, Morgane Riviere, Ann Lee, Anne Wu, Chaitanya Talnikar, Daniel Haziza, Mary Williamson, Juan Pino, and Emmanuel Dupoux. 2021a. VoxPopuli: A large-scale multilingual speech corpus for representation learning, semi-supervised learning and interpretation. In Proceedings of the 59th Annual Meeting of the Association for Computational Linguistics and the 11th International Joint Conference on Natural Language Processing (Volume 1: Long Papers), pages 993–1003, Online. Association for Computational Linguistics.

Changhan Wang, Anne Wu, Jiatao Gu, and Juan Pino. 2021b. Covost 2 and massively multilingual speech translation. In Interspeech, volume 2021, pages 2247–2251.

Jiayi Wang, David Ifeoluwa Adelani, Sweta Agrawal, Marek Masiak, Ricardo Rei, Eleftheria Briakou, Marine Carpuat, Xuanli He, Sofia Bourhim, Andiswa Bukula, Muhidin Mohamed, Temitayo Olatoye, Tosin Adewumi, Hamam Mokayed, Christine Mwase, Wangui Kimotho, Foutse Yuehgoh, Anuoluwapo Aremu, Jessica Ojo, and 39 others. 2024. AfriMTE and AfriCOMET: Enhancing COMET to embrace under-resourced African languages. In Proceedings of the 2024 Conference of the North American Chapter of the Association for Computational Linguistics: Human Language Technologies (Volume 1: Long Papers), pages 5997–6023, Mexico City, Mexico. Association for Computational Linguistics.

Jin Xu, Zhifang Guo, Hangrui Hu, Yunfei Chu, Xiong Wang, Jinzheng He, Yuxuan Wang, Xian Shi, Ting He, Xinfa Zhu, Yuanjun Lv, Yongqi Wang, Dake Guo, He Wang, Linhan Ma, Pei Zhang, Xinyu Zhang, Hongkun Hao, Zishan Guo, and 19 others. 2025. Qwen3-omni technical report. Preprint, arXiv:2509.17765.

Chen Zhang, Xu Tan, Yi Ren, Tao Qin, Kejun Zhang, and Tie-Yan Liu. 2021. Uwspeech: Speech to speech translation for unwritten languages. In Proceedings of the AAAI Conference on Artificial Intelligence, volume 35, pages 14319–14327.

Shaolei Zhang, Qingkai Fang, Shoutao Guo, Zhengrui Ma, Min Zhang, and Yang Feng. 2024. StreamSpeech: Simultaneous speech-to-speech translation with multi-task learning. In Proceedings of the 62nd Annual Meeting of the Association for Computational Linguistics (Volume 1: Long Papers), pages 8964–8986, Bangkok, Thailand. Association for Computational Linguistics.

## A Nyongeza ya Seti ya Data ya Kiingereza cha Uingereza

## A.1 Seti ya Data

Kwa kutumia data ileile ya Kiingereza kutoka seti yetu ya data ya Kiingereza chenye lafudhi, tunarekodi seti mpya ya majaribio ya Kiingereza cha Uingereza na kusanisi seti ya mafunzo kwa kutumia mchanganyiko wa sauti 10 za TTS za Gemini 2.5. Tunawapa wafafanuzi wa Uingereza zana yetu wenyewe ya kurekodi, ambao waliagizwa wasemaji kurekodi kwenye kompyuta zao ndogo kwa kutumia maikrofoni nzuri katika mazingira tulivu. Tuliwaajiri mzungumzaji mmoja wa kike na watatu wa kiume kupitia jumuiya yetu, ambao ni wazungumzaji asilia wa Kiingereza cha Kusini mwa Uingereza. Kila mtu aliyejitolea alirekodi matamshi 250, yakijumuisha 1000 yanayohitajika kwa seti za maendeleo na za majaribio. Wasemaji walikuwa wanafahamu kwamba rekodi zao zingewekwa hadharani, lakini zitatumika kwa madhumuni ya utafiti pekee, kama ilivyokuwa kwa washiriki wa lugha za Kinigeria.

## A.2 Majaribio na Lafudhi

Tunachunguza zaidi tofauti ya utendaji kati ya Kiingereza chenye lafudhi ya Kinigeria na ya Uingereza, mbinu bora zaidi za mfuatano na AudioLLM zinatathminiwa (Jedwali 5) kwenye seti mpya ya data iliyotajwa katika Sehemu A.1.

Matokeo katika Jedwali 8 yanaangazia tofauti za wazi katika uthabiti kwa pembejeo za Kiingereza chenye lafudhi ya Uingereza na ya Naijá katika usanifu mbalimbali wa modeli. Mbinu zenye nguvu zaidi za mfuatano zinaathiriwa kwa kiasi kikubwa na tofauti za lafudhi, huku utendaji kwa ujumla ukiboreshwa chini ya pembejeo yenye lafudhi ya Uingereza ikilinganishwa na usemi wenye lafudhi ya Naijá. Kinyume chake, AudioLLM yenye utendaji bora zaidi inabaki kuwa thabiti kwa kulinganisha katika hali mbalimbali za lafudhi, ikipata utendaji sawa kwa tafsiri ya Kihausa, Kiigbo, na Naijá chini ya aina zote mbili za pembejeo. Isipokuwa kuu ni Kiyorùbá, ambapo utendaji unapungua kwa dhahiri kwa pembejeo yenye lafudhi ya Uingereza licha ya kupata matokeo ya jumla yenye nguvu zaidi chini ya usemi wenye lafudhi ya Naijá. Matokeo haya yanapendekeza kwamba upatanishi wa lafudhi kati ya usemi chanzi na muktadha wa lugha lengwa unaweza kufaidi hasa tafsiri ya Kiyorùbá. Zaidi ya hayo, pengo la utendaji kati ya udokezaji wa zero-shot na udokezaji kwa mifano ni dogo kwa pembejeo zenye lafudhi ya Uingereza, ikionyesha kwamba mifano ya ndani ya muktadha inatoa faida finyu kwa kulinganisha katika mazingira haya. Kwa ujumla, matokeo haya yanapendekeza kuwa mbinu za AudioLLM kutoka mwanzo hadi mwisho zinaonyesha uthabiti mkubwa zaidi dhidi ya tofauti za lafudhi kuliko mifumo ya ASR+MT inayofuatana.

p14-01.png

Jedwali la 8: Matokeo ya tafsiri ya usemi-hadi-maandishi (SSA-COMET ↑) kwa tathmini ya AudioLLM na mifumo ya kufuatana kwa Kiingereza cha Uingereza → XX. Italiki zinaonyesha bora ndani ya kila mbinu; herufi nzito inaonyesha bora kwa ujumla huku ya pili bora ikipigiwa mstari.

Tathmini ya Usemi-hadi-Usemi modeli ya Omnilingual-ASR 1B inatumiwa kunukuu matokeo ya usemi, ambapo alama za SSA-COMET na ChrF++ zinakokotolewa. Pia tunaboresha modeli ya Omnilingual kwenye seti zetu za mafunzo na maendeleo, ili kuunda Naijá-Omni. Ili kuchanganua athari ya mfumo wa ASR kwenye tathmini, pia tunasanisi tafsiri ya maandishi kwa Kiingereza cha Uingereza cha RP, na kulinganisha matokeo kati ya usemi wenye lafudhi ya Uingereza na Naijá na Omnilingual ya msingi na Naijá-Omni. Kama inavyoonekana katika Jedwali la 9, Naijá-Omni kwa ujumla inaboresha matokeo kwa tafsiri za usemi zenye lafudhi ya Kinigeria na ya Uingereza. Kwa kuvutia, TTS ya Uingereza bado inapata matokeo bora kuliko TTS ya Naijá kwa kutumia Naijá-Omni. Matokeo haya yanaonyesha kuwa upendeleo unaoletwa katika hatua ya TTS huenea hadi kwenye vipimo vya tathmini, hivyo kuchochea uchunguzi zaidi kuhusu mikakati ya tathmini isiyobadilika kwa lafudhi kwa ajili ya S2ST.

## B Maelekezo ya kurekodi

Washiriki walielekezwa kurekodi katika mazingira tulivu, wazungumze kwa uwazi, na waepuke marudio ya maneno. Kufuatia rekodi za awali, maoni yalitolewa kuhusu ubora wa sauti, pamoja na mwongozo kuhusu sehemu zinazohitaji kurekodiwa upya.

## C Leseni

Rasilimali zote zilizotolewa kama sehemu ya kazi hii zinasambazwa chini ya leseni ya CC-BY.

p15-01.png

Jedwali la 9: Matokeo ya S2ST ASR-COMET (↑) yaliyokokotolewa kwa kutumia ASR ya Naijá-Omni iliyorekebishwa kwa undani na Omnilingual-LLM-1B (Omni) asili.

## D Violezo vya Ingizo

p15-patch01.png

Kielelezo 5: Kiolezo cha ingizo kinachotumika kwa tafsiri ya usemi-hadi-maandishi ya LRL→Kiingereza katika Gemini 2.5 na Gemini 3.1.

p15-02.png

Kielelezo 6: Kiolezo cha ingizo kinachotumika kwa LRL → Eng MT kwa Tiny Aya.

p15-03.png

Kielelezo 7: Kiolezo cha ingizo kinachotumika kwa tafsiri ya usemi-hadi-maandishi ya LRL→Kiingereza kwa GPT-Audio

## E Matokeo ya ChrF++ na SpBLEU

Pamoja na matokeo ya SSA-COMET yaliyoripotiwa hapo awali, tunatoa pia alama za ChrF++ kwa majaribio mengine ya S2TT. Zaidi ya hayo, tunajumuisha SpBLEU, ambayo ni kipimo kilichoundwa kwa ajili ya tafsiri ya mashine kinachotathmini ubora wa tafsiri. Tunaripoti pia toleo, ASR-SpBLEU, ambalo linatumia utaratibu uleule wa tathmini kwenye dhana zilizonukuliwa na ASR, hivyo kunasa athari zilizojumlishwa za makosa ya utambuzi na tafsiri katika mifumo ya kufuatana au inayotegemea usemi. Jedwali la 10 hadi Jedwali la 14 linaeleza kwa kina vipimo kamili vya SpBLEU, ChrF++, na ASR-SpBLEU. Yanatumika kutoa uchanganuzi wa kina sana wa mipangilio ya tathmini iliyojadiliwa katika Sehemu ya 5, yakionyesha tofauti za utendaji katika tathmini zenye lafudhi ya Naijá na lafudhi ya Uingereza.

p16-01.png

Jedwali la 10: Matokeo ya tafsiri ya usemi-kwa-maandishi (SpBLEU ↑). Italiki zinaonyesha bora zaidi ndani ya kila mbinu; herufi nzito zinaonyesha bora zaidi kwa jumla huku zilizopigiwa mstari zikionyesha matokeo ya pili bora. Uboreshaji wa lugha nyingi (FT) ni modeli iliyoboreshwa kwenye data zote za lugha za Nigeria.

p16-02.png

Jedwali la 11: Matokeo ya tafsiri ya usemi-kwa-maandishi (SpBLEU ↑) kwa tathmini ya AudioLLM, pamoja na ulinganisho na uboreshaji unaosimamiwa kikamilifu (SFT) (Seamless M4T). Herufi nzito zinaonyesha bora zaidi kwa jumla huku ya pili bora ikipigiwa mstari.

p16-03.png

Jedwali la 12: Matokeo ya tafsiri ya usemi-kwa-maandishi (ChrF++ ↑) kwa tathmini ya AudioLLM, pamoja na ulinganisho na uboreshaji unaosimamiwa kikamilifu (SFT) (Seamless M4T). Herufi nzito zinaonyesha bora zaidi kwa jumla huku ya pili bora ikipigiwa mstari.

p16-04.png

Jedwali la 13: Matokeo ya tafsiri ya usemi-kwa-usemi (ASR-SpBLEU ↑). Herufi nzito zinaonyesha bora zaidi kwa jumla huku ya pili bora ikipigiwa mstari.

p17-01.png

Jedwali la 14: Matokeo ya tafsiri ya usemi-kwa-usemi (ASR-ChrF ↑). Herufi nzito zinaonyesha bora zaidi kwa jumla huku ya pili bora ikipigiwa mstari.

## F Lebo za POS

## F.1 Kiwango cha Makosa ya POS

Kwa kuwa marejeleo na utabiri vinaweza kutofautiana katika uchaguzi wa neno, mpangilio, au idadi, tunapanga mfuatano wao wa lebo kwa kutumia upangaji wa kipashio msingi unaotegemea Sequence Matcher badala ya kudhani ulinganifu wa 1:1, na kukokotoa kiwango cha makosa kwa kila lebo:

p18-01.png

, ambapo M<sub>p</sub>, S<sub>p</sub> na D<sub>p</sub> ni hesabu za ulinganifu, ubadilishaji, na ufutaji kwa lebo p. Mbinu hii inaangazia ruwaza za kiwango cha lebo (k.m. viwango vya juu vya makosa vya PROPN vinavyoonyesha majina yaliyoachwa au yaliyotafsiriwa vibaya) vinavyotokana na tabia ya utafsiri badala ya kelele za uwekaji lebo.

## F.2 Uchambuzi wa Uwekaji Lebo za POS wa Kiyorùbá

Kwa sababu Kiyorùbá hakina unyambulishaji mpana wa kimofolojia unaopatikana katika lugha ambatizi, dhima za kisintaksia (POS) zinategemea sana utambulisho halisi wa msamiati, ambao nao unaamriwa kikamilifu na toni. Kwa mfano, kosa dogo la unukuzi wa ASR katika toni linaweza kubadilisha neno ti (kihusishi/ADP kumaanisha 'kutoka' au 'ya') kuwa tì (kitenzi kumaanisha 'kusukuma' au 'kufunga'), au bí (kiunganishi/SCONJ kumaanisha 'ikiwa') kuwa bi (kitenzi kumaanisha 'kuuliza').

Kwa hivyo, wakati modeli za usemi zinaposhindwa kunasa tofauti hizi ndogo za kifonolojia (udhaifu wa kawaida katika mifumo ya S2T), haileti tu makosa ya tahajia; inasababisha ubadilishaji mkubwa wa msamiati ambao kimsingi hubadilisha muundo wa kisarufi (POS) wa sentensi inayozalishwa.

## G Uondoaji Vipengele vya Uchambuzi wa Sentensi

Ili kushughulikia uzalishaji wa kupita kiasi katika AudioLLMs, tulifanya uchanganuzi wa kiasi katika mielekeo yote minane ya tafsiri, tukipima tofauti za hesabu za maneno kati ya utabiri na marejeleo. Ingawa uzalishaji wa kupita kiasi ni thabiti, athari yake kwa ujumla ni ndogo kwa kuwa wastani wa urefu wa ziada unatofautiana kati ya maneno 2.46 hadi 4.19 kwa kila sentensi (Jedwali ??), huku tofauti za chini zikiwa ndogo kama neno moja. Michepuko mikubwa (maneno 15-52), inayosababishwa na maoni ya ziada, miendelezo ya "kama ya kufikiri" au matokeo yenye maneno mengi zaidi, kama vile mfano wa Igbo→English hapa chini, ni ya kipekee, ikitokea katika sehemu ndogo tu ya visa ikilinganishwa na matokeo yenye urefu karibu na marejeleo.

p18-02.png

Jedwali 15: Takwimu za uzalishaji wa kupita kiasi za AudioLLM (Gemini 3.1). Tofauti inafafanuliwa kama hesabu ya maneno ya utabiri kasoro hesabu ya maneno ya marejeleo. Sampuli inarejelea jumla ya idadi ya sampuli "zilizozalishwa kupita kiasi", Min. kwa tofauti ya chini, Max. kwa tofauti ya juu na Avg. kwa wastani wa tofauti ya hesabu ya maneno.

## Mfano Kutoka kwa Seti ya Majaribio

Utabiri (maneno 31): It is the home of golf. The Old Course of the Royal and Ancient Golf Club is located by the ocean. Some of the most famous images in the sporting world.

Rejea (ukweli halisi) (maneno 7): St. Andrews is famous for many things.

Hii inapendekeza kuwa tofauti ya urefu inachangiwa na mkia mrefu wa uzalishaji wa kupita kiasi usio wa kawaida na mkali badala ya uwingi wa maneno wa kimfumo, na kwamba alama imara za kiotomatiki/binadamu kwa upana zinapatana na tabia ya uzalishaji.

p19-01.png

Kielelezo 8: Viwango vya makosa ya tafsiri ya POS katika jozi za lugha kwa modeli za AudioLLM (nne za juu) na za kufuatana (nne za chini).

## H Uondoaji Vipengele vya Tathmini ya Kibinadamu

## H.1 Ubora wa Matamshi

Kama ilivyo kwa ubora wa tafsiri katika Sehemu ya 5.3, mwelekeo sawa unazingatiwa kwa ubora wa matamshi (Jedwali 16). AudioLLMs tena hupata alama bora zaidi kwa jumla, zikifuatiwa na mifumo ya kufuatana, huku modeli za mwisho-hadi-mwisho zikifanya vibaya zaidi mara kwa mara. Matokeo haya yanapendekeza kuwa mbinu za AudioLLM huzalisha tafsiri sahihi zaidi na matokeo ya usemi wa asili zaidi katika mazingira ya lugha yenye rasilimali chache.

p20-01.png

Jedwali la 16: Matokeo ya tathmini ya kibinadamu ya matamshi ya S2ST (wastani wa mizani ya Likert 0-100 ↑).

## H.2 Ongezeko la Maandishi ya Chanzo

Ili kuchunguza athari za upatikanaji wa maandishi ya chanzo, pia tunarudia nakala za vipengee 300 vya tathmini na kuongeza matoleo yaliyorudiwa kwa unukuzi wa chanzo husika, na kusababisha jumla ya vipengee 600. Kwa maneno mengine, wafafanuzi kwanza walitathmini jozi 300 za sauti lengwa–chanzo na baadaye walitathmini jozi hizo hizo 300 kwa maandishi ya ziada ya chanzo yaliyotolewa. Tunagundua kuwa kwa lugha na mielekeo yote, kuongeza maandishi ya chanzo kulikuwa na athari ndogo kwa alama za wafafanuzi, kama inavyoonyeshwa katika Majedwali 17 ~ 22.

p20-02.png

Jedwali la 17: Ubora wa Sauti kwa mbinu na hali ya maandishi (Kiingereza hadi Hausa).

p20-03.png

Jedwali la 18: Ubora wa Sauti kwa mbinu na hali ya maandishi (Kiingereza hadi Igbo).

p20-04.png

Jedwali 19: Ubora wa Sauti kwa mbinu na hali ya maandishi (Kiingereza hadi Yorùbá).

p20-05.png

Jedwali 20: Ubora wa Sauti kwa mbinu na hali ya maandishi (Hausa hadi Kiingereza).

p20-06.png

Jedwali 21: Ubora wa Sauti kwa mbinu na hali ya maandishi (Igbo hadi Kiingereza).

p20-07.png

Jedwali 22: Ubora wa Sauti kwa mbinu na hali ya maandishi (Yorúbà hadi Kiingereza).

## I Utegemevu wa Mfafanuzi na Upatanifu

Kumbuka katika Kiambatisho H.2 kwamba kulikuwa na jozi 300 za sauti za lengo–chanzo, na jozi 300 za ziada zenye maandishi ya chanzo ya ziada yaliyotolewa, na hivyo kutoa vitu 600 vya tathmini. Zaidi ya hayo, ili kutathmini kama wafafanuzi walitoa ukadiriaji thabiti kwa jozi ileile ya S2ST katika vipindi tofauti na hivyo kukadiria utegemevu wa ufafanuzi, vitu vitano vilivyorudiwa vilivyochaguliwa kwa nasibu pia vinaingizwa katika kila utafiti. Kwa hiyo, kila utafiti una vitu 630 vya tathmini.

Hasa, tofauti baina ya wafafanuzi hupima kiwango ambacho watathmini wa kibinadamu hutofautiana katika ukadiriaji wao wa kipengele kilekile. Katika tathmini hii, kila sampuli ya sauti ilikadiriwa kwa kujitegemea na wafafanuzi wengi, na kutokubaliana kunakadiriwa kama mkengeuko wa kawaida wa alama miongoni mwa wafafanuzi kwa kila kipengele. Mkengeuko wa kawaida wa 0 unaonyesha upatanifu kamili, huku viwango vya juu zaidi vikionyesha tofauti kubwa zaidi katika uamuzi.

Mkengeuko wa juu wa kawaida ulionekana katika alama kamili za tathmini ya kibinadamu, jambo ambalo linaweza kuhusishwa na asili ya chembechembe ndogo sana ya kipimo cha Likert cha 0 – 100, kwani kwa kawaida huanzisha tofauti za urekebishaji wa kibinafsi miongoni mwa wafafanuzi. Ijapokuwa wafafanuzi walikubaliana mara kwa mara juu ya cheo linganifu cha mifumo (yaani, AudioLLMs hufanya vizuri zaidi kuliko mifumo inayofuatana), vigezo vyao binafsi vya kile kinachounda alama kamili "inayokubalika" vilitofautiana kwa kiasi kikubwa. Licha ya tofauti katika ukadiriaji kamili, mielekeo ya jumla inaunga mkono kwa uthabiti hitimisho letu linganifu.

p22-01.png

Kielelezo 9: Uthabiti wa Ndani ya Mfafanuzi kwa ubora wa tafsiri wa S2ST kwa tathmini ya kibinadamu ya Hausa→English. Pointi zilizo karibu zaidi na mshazari zinaonyesha uthabiti wa juu zaidi wa kibinafsi katika vipindi tofauti vya ukadiriaji.

p22-02.png

Kielelezo 10: Uthabiti wa Ndani ya Mfafanuzi kwa ubora wa tafsiri wa S2ST kwa tathmini ya kibinadamu ya Igbo→English. Pointi zilizo karibu zaidi na mshazari zinaonyesha uthabiti wa juu zaidi wa kibinafsi katika vipindi tofauti vya ukadiriaji.

p22-03.png

Kielelezo 11: Uthabiti wa Ndani ya Mfafanuzi kwa ubora wa tafsiri ya S2ST kwa tathmini ya kibinadamu ya Yorùbá → Kiingereza. Pointi zilizo karibu zaidi na mstari wa diagonal zinaonyesha uthabiti wa juu zaidi wa kibinafsi katika vipindi tofauti vya ukadiriaji.

p23-01.png

Kielelezo 12: Uthabiti wa Ndani ya Mfafanuzi kwa ubora wa tafsiri wa S2ST kwa tathmini ya kibinadamu ya Kiingereza → Kiingereza. Pointi zilizo karibu na ulalo zinaonyesha uthabiti wa juu wa ndani katika vipindi tofauti vya ukadiriaji.

p23-02.png

Kielelezo 13: Uthabiti wa Ndani ya Mfafanuzi kwa ubora wa tafsiri ya S2ST kwa tathmini ya kibinadamu ya English→Igbo. Pointi zilizo karibu zaidi na mstari wa diagonal zinaonyesha uthabiti wa juu zaidi wa kibinafsi katika vipindi tofauti vya ukadiriaji.

p23-03.png

Kielelezo 14: Uthabiti wa Ndani ya Mfafanuzi kwa ubora wa tafsiri ya S2ST kwa tathmini ya kibinadamu ya English→Yorùbá. Pointi zilizo karibu na diagonal zinaonyesha uthabiti wa juu zaidi wa kibinafsi katika vipindi tofauti vya ukadiriaji.

p24-01.png

Kielelezo 15: Tofauti Baina ya Wafafanuzi kwa tathmini ya kibinadamu ya ubora wa tafsiri wa S2ST katika jozi zote za lugha.
