> Machine translation (sw) of "AFROSCOPE: A Framework for Studying the Linguistic Landscape of Africa" by Sang Yun Kwon, AbdelRahim A. Elmadany, Muhammad Abdul-Mageed, https://aclanthology.org/2026.findings-emnlp.1308/, licensed Creative Commons Attribution 4.0 International (https://creativecommons.org/licenses/by/4.0/). Translation by Ernst van Gassen (Arktos AI Lab), made with open models (fix-deepseek-v4-pro, glossary, madlad-7b, opus-mt, qwen3.6-27b, rescue-deepseek-v4-pro); checked against the original by automated review, and sentences with errors were replaced by another open-model translation; not reviewed by a human; changes were made.

Sang Yun Kwon, AbdelRahim A. Elmadany, Muhammad Abdul-Mageed

**Taasisi**  
AFROSCOPE:  
A Framework for Studying the Linguistic Landscape of Africa  
Sang Yun Kwonξ  
AbdelRahim Elmadanyξ  
Muhammad Abdul-Mageedξ,λ  
ξThe University of British Columbia  
λCanada Research Chair in NLP and ML  
{skwon01@mail.,a.elmadany@,muhammad.mageed@}ubc.ca

p01-02.png

Kielelezo 1: Muhtasari wa mfumo wa AFROSCOPE. Seti ya Data & Ufunikaji huunda AFROSCOPE-DATA kwa kukusanya seti za data za lugha nyingi na metadata kuhusu familia za lugha, hati, na vikoa, huku ikitumia uchanganuzi wa uchafuzi ili kusaidia tathmini safi. Modeli & Uchanganuzi huboresha modeli za msingi ili kutoa AFROSCOPE-MODELS, huanzisha AFROSCOPE-MIRROR kwa utatuzi wa utata wa ngazi mbalimbali wa lugha zinazohusiana kwa karibu, na huchunguza uhamishaji kati ya lugha na uthabiti katika lugha za Afrika.

## Muhtasari

Utambuzi wa Lugha (LID), kazi ya kubainisha lugha ya maandishi fulani, ni hatua ya msingi ya uchakataji wa awali inayounda uaminifu wa matumizi ya NLP ya kazi zinazofuata. Ingawa kazi za hivi karibuni zimepanua LID ya Afrika, mifumo iliyopo bado ina vikwazo katika ufunikaji wa lugha na utofautishaji wa kina kati ya lugha na lahaja zinazohusiana kwa karibu. Tunawasilisha AFROSCOPE, mfumo jumuishi wa LID ya Afrika unaojumuisha AFROSCOPE-DATA, seti ya data inayofunika lugha 640, na AFROSCOPE-MODELS, mkusanyiko wa modeli imara za LID zenye ufunikaji mpana wa lugha za Afrika. Ili kushughulikia mkanganyiko unaoendelea kati ya lugha zinazohusiana kwa karibu, tunapendekeza mbinu ya uainishaji wa ngazi mbalimbali inayotumia AFROSCOPE-MIRROR, modeli maalum ya upachikaji kwa utatuzi wa utata unaolengwa. Mbinu hii inaboresha macro-F<sub>1</sub> kwa pointi 1.57 kwenye kikundi kinachochanganyika kwa urahisi ikilinganishwa na modeli yetu bora ya msingi. Tunachanganua zaidi uhamishaji kati ya lugha na athari za kikoa, tukionyesha jinsi muundo wa familia ya lugha, upatanifu wa hati, na ufunikaji wa kikoa unavyounda utendaji wa LID. Tunaweka LID ya Afrika kama teknolojia wezeshi kwa upimaji wa kiwango kikubwa wa mandhari ya lugha ya Afrika katika maandishi ya kidijitali na tunatoa AFROSCOPE-DATA na AFROSCOPE-MODELS mtandaoni.

## 1 Utangulizi

Utambuzi wa Lugha (LID), kazi ya kubainisha lugha ya maandishi fulani, ni hatua ya msingi katika kuratibu korasi za lugha nyingi kutoka kwa utambazaji wa wavuti (Penedo et al., 2025; Foroutan et al., 2026). Hitilafu za LID husambaa hadi katika hatua za baadaye kama vile tokenization (Duvenhage et al., 2017), uchujaji (Grattafiori et al., 2024; Li et al., 2024), na mpangilio wa data kwa mafunzo ya awali ya lugha nyingi (Conneau et al., 2020; de Gibert et al., 2024; Laurençon et al., 2022). Muhimu zaidi, mifumo ya LID huamua si tu jinsi kila lugha inavyotabiriwa kwa uaminifu bali pia wigo wa lugha zinazoweza kutambulika. Ikiwa lugha iko nje ya wigo, maandishi yake ama hutupwa au huhusishwa kimakosa na lugha iliyo ndani ya wigo, na hivyo kupotosha muundo wa korasi na tathmini ya hatua zinazofuata (Costa-Jussà et al., 2022; Adebara et al., 2022).

Ingawa LID mara nyingi huchukuliwa kama suala lililotatuliwa kwa kiasi kikubwa (McNamee, 2005; Blodgett and O'Connor, 2017), tathmini za hivi karibuni zinaonyesha kwamba utendaji unabaki kutofautiana katika lugha na vikoa (Ojo et al., 2025; Suarez et al., 2026). LID kwa lugha za Afrika inabaki kuwa changamoto hasa. Vigezo vya sasa vya upimaji hufunika sehemu ndogo tu ya lugha za bara, na hata ndani ya ufunikaji huu mdogo, utendaji mara nyingi hubaki nyuma ya ule wa lugha zenye rasilimali nyingi zaidi. Wakati huo huo, korasi kuu zilizotambazwa kwenye wavuti kwa lugha za Afrika zinakabiliwa na masuala ya kimfumo ya ubora (Kreutzer et al., 2022), ikiwa ni pamoja na maandishi yenye kelele au yasiyoweza kutumika, nyaraka zilizohusishwa kimakosa (Alabi et al., 2020), na mkusanyiko mkubwa wa nyenzo za kidini au zilizotafsiriwa ambazo hazionyeshi ipasavyo matumizi ya lugha ya kila siku (Kargaran et al., 2023). Vizalia hivi vinaharibu utendakazi wa kazi zinazofuata na kutia chumvi ufunikaji dhahiri—aina ya usafishaji wa uwakilishi (Burchell et al., 2023) unaoimarisha tofauti katika teknolojia ya lugha (Blasi et al., 2022). Mifumo ya hivi karibuni ya LID (Kargaran et al., 2023; Foroutan et al., 2026), ikijumuisha modeli zinazolenga Afrika (Adebara et al., 2022), imefanya maendeleo muhimu. Hata hivyo, mapengo mawili makuu yanasalia: wigo, yaani, seti ya lugha za Afrika zinazoweza kutambuliwa kwa uhakika, na upambanuzi, yaani, uwezo wa kutofautisha lugha na lahaja zinazohusiana kwa karibu. Tunashughulikia pengo hili kwa kutumia AFROSCOPE, mfumo wa pamoja wa LID barani Afrika. Kama inavyoonyeshwa kwenye Kielelezo 1, AFROSCOPE ina michango mitatu mikuu:

(i) Data na modeli zinazolenga ufunikaji. Tunatanguliza AFROSCOPE-DATA, seti ya data ya lugha nyingi ya kiwango kikubwa iliyoratibiwa kupanua ufunikaji wa lugha na kikoa kwa LID ya Afrika. AFROSCOPE-DATA inajumuisha lugha 640 katika othografia na vikoa mbalimbali (§3), kuwezesha tathmini ya kina zaidi ya utendakazi wa LID ya Afrika, ikijumuisha uchanganuzi wa kina katika vikoa vyote. Kwa kutumia AFROSCOPE-DATA, tunafunza AFROSCOPE-MODELS, familia ya modeli za LID zinazoshinda misingi ya awali ya LID ya Kiafrika katika mazingira yetu ya tathmini (§4).

(ii) Utatuzi wa utata wa kihierarkia wa lugha zinazohusiana kwa karibu. Tunaonyesha kuwa lugha zinazohusiana kijenetiki na zilizo karibu kijiografia ni chanzo kikuu cha chanya hadaifu, hasa wakati lebo zinalingana na aina zinazohusiana kwa karibu au wanachama wa lugha-jumuishi. Ili kushughulikia hili, tunatanguliza AFROSCOPE-MIRROR, modeli nyepesi ya upachikaji wa utofautishaji iliyobobea kwa vikundi vya lugha vinavyochanganywa mara kwa mara, na kuitumia katika utaratibu wa makisio ya kihierarkia unaofanya utatuzi wa utata uliolengwa tu wakati utenganishaji wa kina unapohitajika (§6.1.1). Muundo huu unaboresha utofautishaji kati ya lugha zinazohusiana kwa karibu huku ukihifadhi LID ya ufunikaji mpana.

(iii) Uchambuzi wa uhamishaji na uthabiti. Kwa kutumia AFROSCOPE-DATA, tunachambua utendaji wa LID kwa ufunikaji na kikoa (§5), na kusoma athari za uhamishaji wa lugha nyingi—ikiwemo uhamishaji chanya na uingiliaji hasi—kulingana na muundo wa familia ya lugha na mwingiliano wa hati (§6.2). Uchambuzi huu unatoa mwongozo wa kivitendo kwa ajili ya kujenga, kutathmini, na kuratibu mifumo thabiti ya LID ya Kiafrika.

## 2 Kazi Zinazohusiana

Utofauti wa lugha barani Afrika. Afrika ni miongoni mwa maeneo yenye utofauti mkubwa zaidi wa lugha, ikijumuisha familia nyingi za lugha na wasifu wa kitipolojia (Heine and Nurse, 2000; Eberhard et al., 2021). Kwa mifumo ya NLP, utofauti huu unajidhihirisha katika matukio ambayo yanatatiza moja kwa moja uundaji wa korasi na LID, ikijumuisha mofolojia tajiri, tofauti za tahajia, na mazoea ya lugha nyingi yaliyoenea kama vile kubadilisha msimbo (Ojo et al., 2025; Hussen et al., 2025). Aidha, aina za lugha zenye mipaka isiyo thabiti zinachanganya uwekaji lebo na tathmini (Abdulmumin et al., 2024; Alabi et al., 2025), hasa kwa lugha za Afrika zenye diglosia kama Kiarabu. Kazi za hivi karibuni zimejibu kwa nyenzo mpya, benchmarks, na modeli zinazolenga Afrika, ambazo tunazijadili—pamoja na changamoto zinazohusiana—katika Kiambatisho A.1.

Uhalisi wa data na ubora wa korasi. Korasi kubwa za lugha nyingi mara nyingi huwa na maandishi yaliyohusishwa kimakosa, misimbo ya lugha isiyo wazi, na masuala mengine ya ubora ambayo yanaathiri kwa kiasi kikubwa mazingira yenye rasilimali chache (Kreutzer et al., 2022). Tafiti za awali za nyenzo na mifumo ya utendaji ya lugha nyingi zinazotumika sana zinabainisha kelele za kimfumo na makosa ya uwekaji lebo (Bañón et al., 2020; Schwenk et al., 2021; Xue et al., 2021), na zinasisitiza jukumu la ubora wa LID na usindikaji wa awali katika kupunguza vizalia hivyo (Agarwal et al., 2023). Kuboresha uhalisi kwa hiyo ni muhimu katika kujenga teknolojia za lugha zinazotegemeka na zinazowakilisha kitamaduni (Ojo et al., 2023; Zhong et al., 2024; Alhanai et al., 2025), jambo linalochochea uundaji wa seti ya data unaodhibiti kwa uwazi ufunikaji, utofauti wa kikoa, na uchafuzi.

p03-01.png

Kielelezo 2: Usambazaji wa rasilimali za lugha na vikoa kwa GlotLID-C, AfroLID, na AFROSCOPE-DATA. Kila jozi ya michoro inaonyesha usambazaji wa lugha wa idadi ya sentensi kati ya lugha (kushoto) na muundo wa kikoa unaofanana (kulia). AFROSCOPE-DATA inapunguza usio sawa wa lugha na mkusanyiko wa kikoa ikilinganishwa na korasi za chanzo. Vikoa vinavyohesabu chini ya 3% ya seti ya data vimejumuishwa chini ya Nyingine.

## Maendeleo katika utambuzi wa lugha za Afrika.

Tathmini za hivi karibuni zinaonyesha kuwa ufunikaji wa LID kwa lugha za Afrika bado ni finyu na utendaji unabaki nyuma kwa kiasi kikubwa (Suarez et al., 2026). Licha ya maendeleo kutoka kwa mifumo inayotegemea FastText (Joulin et al., 2017; Kargaran et al., 2023; Burchell et al., 2023) hadi modeli zinazotegemea transfoma zinazolenga Afrika (Adebara et al., 2022, 2023, 2024), pamoja na maendeleo ya kimbinu kupitia ujifunzaji wa kulinganisha (Foroutan et al., 2026) na mbinu za kihierarkia (Agarwal et al., 2023), juhudi za kulengwa kwa LID ya Afrika bado ni muhimu ili kushughulikia matatizo mahususi kwa lugha za Afrika, kama vile utofauti wa kikoa na aina zinazohusiana kwa karibu (Salamanca et al., 2026).

## 3 Kushughulikia Ufunikaji na Kutokuwa na Uwiano wa Kikoa: AFROSCOPE-DATA

Kujenga mifumo imara ya LID kwa lugha za Afrika kunahitaji data ambayo ni pana katika mihimili miwili: ufunikaji wa lugha na ufunikaji wa kikoa. Rasilimali zilizopo zinafunika tu kikundi kidogo cha lugha za Afrika, na kuacha nyingi zikiwa na uwakilishi mdogo au hazipo kabisa na kufanya iwe vigumu kupima maendeleo ya kweli. Hata miongoni mwa lugha zilizofunikwa, idadi ya sentensi imejikita sana katika idadi ndogo ya lugha zenye rasilimali nyingi kwa kulinganisha (Kielelezo 2a). Ufunikaji wa kikoa nao hauna uwiano: maandishi ya kidini, hasa tafsiri za Biblia, huchangia asilimia 73.10 na 94.70 ya sentensi katika GlotLID (Kielelezo 2a) na AfroLID (Kielelezo 2b), mtawalia. Usambazaji huu finyu unazuia ujumlishaji kwa maandishi ya kidijitali yenye tofauti nyingi, ikiwa ni pamoja na maandishi ya wavuti, nyaraka za kiutawala, na hotuba iliyoandikwa kutoka sauti.

Ili kukabiliana na changamoto hizi, tunakusanya AFROSCOPE-DATA (Kielelezo 2c) kwa kutumia mkakati unaoongozwa na malengo mawili: (i) kuongeza ufunikaji wa lugha ili kupunguza makosa ya lugha jamaa nje ya modeli (Caswell et al., 2020; Kreutzer et al., 2022), ambapo maandishi kutoka lugha isiyosaidiwa yanahusishwa kimakosa na jamaa wa karibu anayesaidiwa; na (ii) kuongeza utofauti wa kikoa ili kupunguza mkusanyiko finyu wa kikoa katika data za lugha za Kiafrika zilizopo.

AFROSCOPE-DATA (Jedwali 1) inajumuisha lugha za Afrika 640 katika familia nane za lugha, hati saba, na vikoa nane. Kwa ufahamu wetu wote, AFROSCOPE-DATA inatoa ufunikaji mpana zaidi ulioelezwa hadharani kwa LID ya Kiafrika kwa mujibu wa idadi ya pamoja ya lebo za lugha za Kiafrika na kategoria za kikoa.

## 3.1 Ukusanyaji na Uchukuaji Sampuli wa Data

Tunakusanya AFROSCOPE-DATA kutoka vyanzo vilivyoelezwa hadharani, tukipa kipaumbele seti za data zinazotoa metadata ya kutosha ya asili kwa ajili ya kuweka lebo za kikoa cha jumla. Ili kuongeza ufunikaji, tunatumia GlotLID-C (Kargaran et al., 2023), AfroLID (Adebara et al., 2022), na SimbaText (Elmadany et al., 2025) kama vyanzo vya mafunzo, kutokana na upana wake na upatikanaji wa metadata (Jedwali 1).

Ili kupunguza usio sawa wa lugha, tunachagua korasi ya mafunzo ya ukubwa usiobadilika kwa kutumia ulainishaji wa jotoridi, tukifuata mazoea ya awali ya lugha nyingi (Arivazhagan et al., 2019; Costa-Jussà et al., 2022; Burchell et al., 2023). Kwa lugha l yenye sehemu ya korasi p<sub>l</sub>, tunachukua sampuli sawia na p<sub>l</sub><sup>α</sup>, ambapo α = 0.3. Tunatumia ulainishaji huo huo kwa ngazi za daraja katika kiwango cha kikoa: ndani ya bajeti ya kila lugha, kikoa d chenye sehemu ya ndani ya lugha p<sub>d</sub> kinachukuliwa sampuli sawia na p<sub>d</sub><sup>α</sup>. Hii inapunguza utawala wa vikoa vya masafa ya juu, kama vile maandiko ya kidini, na kuongeza uwakilishi wa vile vya masafa ya chini.

Kwa njia ya mkakati huu wa sampuli, AFROSCOPE-DATA inapunguza ukosefu wa usawa katika pande zote mbili (Kielelezo 2c). Lugha 10 za juu zinachangia asilimia 9 tu ya sentensi, chini kutoka asilimia 29 katika GlotLID-C. Maudhui yanayotokana na Biblia yamepunguzwa hadi 53.5%, ikilinganishwa na 73.1% na 94.7% katika GlotLID-C na AfroLID, mtawalia. Tunatoa maelezo zaidi kuhusu uratibu na uchukuaji wa sampuli katika Kiambatisho B.

p04-01.png

Jedwali 1: Takwimu za muhtasari za seti za data zilizotumika kuunda na kutathmini AFROSCOPE-DATA. Tunaripoti idadi ya sentensi (Sent.), lebo za lugha (Lang.), makundi ya ngazi ya juu ya familia za lugha (Family), hati (Script), na vikoa (Domain). Mraba wenye rangi huonyesha kategoria za vikoa zinazowakilishwa katika kila chanzo. Maelezo kuhusu muundo wa chanzo na ulinganishaji wa vikoa yametolewa katika Kiambatisho B.2.

## 3.2 Familia, Hati, na Ufunikaji wa Kikoa

Familia ya lugha. AFROSCOPE-DATA inajumuisha makundi nane ya ngazi ya juu: Afro-Asiatic, Austronesian, Creole, Indo-European, Khoe-Kwadi, lugha changamano, lugha za Kiniger-Kongo, na Nilo-Saharan. Utofauti huu unapunguza utegemezi kwa viashiria kutoka familia kubwa kama vile lugha za Kiniger-Kongo na kusaidia tathmini ya ujumlishaji wa familia mbalimbali. Tunatumia mpangilio huu wa ngazi katika uchambuzi wetu wa uhamishaji (§6.2).

Hati. Tunajumuisha mifumo saba ya uandishi: Kilatini (Latn), Kiarabu (Arab), Ge'ez (Ethi), N'Ko (Nkoo), Tifinagh (Tfng), Koptiki (Copt), na Vai (Vaii). Tunabainisha kwa uwazi hati kwa kila lugha (language_script), kwani lugha binafsi zinaweza kutumia mifumo mingi ya uandishi (k.m., gof, ttq), hivyo kuwezesha tathmini inayozingatia hati na uchambuzi wa tofauti za tahajia.

Kikoa. Ili kuchambua athari za kikoa, kwanza tunachukua uainishaji wa kikoa-chanzo kutoka GlotLID (Kargaran et al., 2023), ambao unaweka vyanzo katika makundi mapana kama vile biblia, habari, wavuti, serikali, na maandishi ya kijamii. Tunapanua ulinganishaji huu kwa vyanzo visivyopo kwenye taksonomia asili ya GlotLID, kwa kutumia metadata ya asili inayotolewa na kila seti ya data. Hii inatoa seti fupi ya vikoa: Hotuba, Haki za Kibinadamu, kazi ya umma mtandaoni, Habari, Biblia, Wavuti, Serikali, na Nyingine. Tunakabidhi kila sentensi lebo ya kikoa kupitia ulinganishaji huu wa kiwango cha chanzo na kutumia lebo hizo kwa tathmini inayodhibitiwa kwa kikoa; tunajadili athari za kikoa kwa kina katika §5.

## 4 Mpangilio wa Majaribio

Data ya tathmini. Tunatathmini kwenye seti sita za nje za TATHMINI zinazojumuisha vikoa mbalimbali na ufunikaji wa lugha: FLORES+ (NLLB Team et al., 2024), UDHR (Kargaran et al., 2023), MAFAND (Adelani et al., 2022), SmolSent (Caswell et al., 2025), MCS-350 (Agarwal et al., 2023), na CommonLID (Suarez et al., 2026). Pia tunatathmini kwenye mgawanyo wa majaribio wa AFROSCOPE-DATA uliotengwa. Kwa pamoja, vigezo hivi vinaturuhusu kutathmini LID ya Kiafrika yenye wigo mpana na uthabiti katika vikoa mbalimbali.

Uchambuzi wa uchafuzi. Kwa sababu rasilimali kadhaa za LID za Kiafrika zimetokana na vyanzo vya umma vinavyoingiliana, tunapima kwa uwazi mwingiliano uliobaki kati ya data za TRAIN na EVALUATION. Tunatumia kigezo kali cha uchafuzi wa 4-gram: sentensi ya majaribio inawekwa alama kama imechafuliwa ikiwa 4-gram zake zote zinaonekana ndani ya sentensi moja ya mafunzo. Jedwali la 3 linaripoti viwango vya uchafuzi katika korasi tatu za mafunzo na seti sita za tathmini za nje. AFROSCOPE-DATA haionyeshi uchafuzi wowote uliogunduliwa kwenye seti zozote za EVALUATION chini ya kigezo hiki, ilhali korasi za AfroSimba na GlotLID-C zinaonyesha mwingiliano mkubwa kiasi, hasa kwenye MCS-350 (14.15% na GlotLID-C) na MAFAND (8.13% na GlotLID-C). Tunarudi kwenye uhusiano kati ya uchafuzi na utendaji wa modeli ya kazi inayofuata katika §5.

p05-01.png

Jedwali 2: Utendaji wa utambuzi wa lugha katika vigezo saba vya tathmini, ambapo n inaashiria idadi ya lugha za Afrika katika kila kigezo. Tunaripoti macro-F<sub>1</sub> na kiwango cha chanya hadaifu (FPR), huku macro-F<sub>1</sub> ya juu na FPR ya chini zikionyesha utendaji bora. Hati ndogo za chini zinaashiria korasi ya uboreshaji: <sub>GL</sub> = GlotLID, <sub>AS</sub> = AfroSimba, na <sub>AF</sub> = AFROSCOPE. + Mirror inaongeza AFROSCOPE-MIRROR kwa utatuzi wa utata unaolengwa. Mistari nyekundu inaonyesha matokeo ya kigezo yaliyoathiriwa na uchafuzi mkubwa wa mafunzo–tathmini, na herufi nzito inaashiria alama bora ya macro-F<sub>1</sub> kwa kila kigezo.

p05-02.png

Jedwali 3: Uchafuzi wa mafunzo–tathmini katika vigezo vya nje. Tunaripoti asilimia ya sentensi za tathmini zilizochafuliwa (Cont.) na idadi ya lugha zilizoathiriwa (Lang.) kwa kila korasi ya mafunzo. Viwango vya juu zaidi vya uchafuzi vimeandikwa kwa herufi nzito.

## 4.1 Itifaki ya Tathmini na Vipimo

Kufuatia (Kargaran et al., 2023), tunatathmini kila modeli kwenye kigezo kamili badala ya kuchuja mifano kwa seti ya lugha inayotumika na modeli, yaani, lugha katika nafasi yake ya lebo za mafunzo. Mpangilio huu unaakisi hali halisi zaidi za utekelezaji wa LID, ambapo mifumo hukutana na maandishi katika lugha zilizo nje ya nafasi yao ya lebo za mafunzo na lazima iepuke kukabidhi maandishi hayo kimakosa kwa lugha iliyo ndani ya wigo. Pia inafanya tofauti za ufunikaji kuonekana: modeli zenye nafasi finyu za lebo huadhibiwa zinapolazimisha lugha zisizotumika kwenye lebo zinazotumika zinazohusiana au zinazofanana kijuujuu.

Tunaripoti Macro-F<sub>1</sub>, ambayo inakokotoa wastani wa utendaji katika lugha zote, pamoja na Kiwango cha Chanya Hadaifu (FPR), kinachofafanuliwa kama: FPR = FP/(FP+TN), ambapo FP ni idadi ya chanya hadaifu na TN ni idadi ya hasi halisi. Macro-F<sub>1</sub> hupima wastani wa ubora wa utambuzi kwa kila lugha, huku FPR ikinasa mara ngapi modeli inakabidhi maandishi kimakosa kwa lugha ambayo si yake. Tofauti hii ni muhimu kwa LID ya Afrika, ambapo lugha zisizoungwa mkono au zinazohusiana kwa karibu zinaweza vinginevyo kuainishwa kimakosa kama jamaa zao zenye rasilimali nyingi zaidi.

## 4.2 Misingi ya Ulinganisho

Tunalinganisha dhidi ya seti mbalimbali za mifumo ya LID, kuanzia waainishaji wenye msingi wa FastText hadi modeli za lugha za Kiafrika zenye msingi wa transfoma.

Modeli za FastText. Tunatathmini mifumo mitatu iliyopo ya LID yenye msingi wa FastText: GlotLID-M (Kargaran et al., 2023), OpenLID (Burchell et al., 2023) na ConLID (Foroutan et al., 2026). ConLID inajumuisha ujifunzaji wa kulinganisha unaosimamiwa ili kuboresha uthabiti kwenye data za nje ya kikoa.

Modeli za neva. Tunatathmini modeli tatu zenye msingi wa transfoma zilizotengenezwa kwa ajili ya lugha za Afrika: AfroLID (Adebara et al., 2022), Serengeti (Adebara et al., 2023), na Cheetah (Adebara et al., 2024). Ili kutenga athari za data za mafunzo, tunaboresha modeli hizi kwenye kila chanzo cha TRAIN kinapofaa, na tunarejelea modeli zinazotokana kwa pamoja kama AFROSCOPE-MODELS. Kwa sababu SimbaText ni ndogo sana kuliko vyanzo vingine vya mafunzo, tunaiunganisha na AfroLID kuunda chanzo cha mafunzo cha pamoja, AfroSimba. Vigezo vya juu vya uboreshaji vinatolewa katika Kiambatisho C.

## 5 Matokeo

Jedwali la 2 linaripoti macro-F<sub>1</sub> na FPR katika seti zote za nje za EVALUATION kwa seti kamili ya baseline na vibadala vya AFROSCOPE-MODELS. AFROSCOPE-MODELS hufikia utendaji bora zaidi kwa ujumla, zikiongoza kwenye benchmarks tano kati ya saba, huku mafanikio makubwa zaidi yakionekana kwenye benchmarks zenye ufunikaji mpana wa lugha. Maboresho makubwa zaidi hutokea kwenye seti mbili pana zaidi za tathmini, AFROSCOPE-DATA Test (lugha 640) na UDHR (lugha 117), ambapo kibadala bora cha Serengeti<sub>AF+ Mirror</sub> hupata 97.87 na 77.91 macro-F<sub>1</sub>, mtawalia, na FPR za 0.0000 na 0.0006. Seti za data zenye ufunikaji finyu wa lugha, kama vile FLORES+, CommonLID, na SmolSent, zinaonyesha muundo uleule wa jumla lakini kwa tofauti ndogo zaidi. GlotLID-M na ConLID, zote zikiwa zimefunzwa kwenye korasi ya GlotLID-C, hufikia matokeo bora zaidi tu kwenye MAFAND (90.87 na 90.65 macro-F<sub>1</sub>) na MCS-350 (77.56 macro-F<sub>1</sub>). Hizi pia ni seti za data za tathmini ambazo korasi ya GlotLID-C inaonyesha uchafuzi wa juu zaidi, ikidokeza kwamba mwingiliano wa tathmini unaweza kuchangia faida yao kwenye benchmarks hizi badala ya kuakisi ujumlishaji mpana zaidi.

Utendaji na ufunikaji. Ufunikaji ni kichocheo kikuu cha tofauti za utendaji katika seti za tathmini. Lugha ambazo hazipo katika nafasi ya lebo ya mafunzo ya modeli huathirika kwa upotoshaji wa kulazimishwa, ambapo modeli huzipangia kwa lugha inayohusiana au inayofanana kijuujuu inayotumika, hivyo kuongeza FPR. Katika seti saba za tathmini, nafasi ya lebo ya korasi ya GlotLID-C haina ufunikaji kwa maingizo 171 ya lugha za tathmini huku AFROSCOPE-DATA ikifunika zote isipokuwa 31. Kwenye seti za data ambapo korasi zote mbili zinafunika karibu lugha zote za tathmini, kama vile FLORES+, MAFAND, na SmolSent, utendaji wa modeli hujikusanya ndani ya masafa finyu ya macro-F<sub>1</sub>. Kinyume chake, kwenye seti pana za tathmini zenye mapengo makubwa ya ufunikaji, kama vile UDHR na MCS-350, vibadala vya AFROSCOPE-MODELS hufikia wastani wa macro-F<sub>1</sub> wa 75.25 ikilinganishwa na 67.25 kwa baseline zisizo za AFROSCOPE-DATA, huku wastani wa FPR ukipungua kutoka 0.00101 hadi 0.00067.

Utendaji kwa kikoa. Kielelezo cha 3 kinaonyesha kuwa utendaji wa modeli unachangiwa kwa kiasi kikubwa na kiasi na usambazaji wa data za mafunzo mahususi kwa kikoa. Vikoa vyenye rasilimali nyingi kama vile Biblia, Habari, Crowdsourcing, na Serikali kwa ujumla hupata alama imara za kila lugha za macro-F<sub>1</sub>, huku lugha nyingi zikikusanyika karibu na kilele cha usambazaji. Kinyume chake, vikoa vyenye rasilimali chache au tofauti zaidi vinaonyesha tabia dhaifu na isiyo imara. Haki za Kibinadamu ina mifano michache tu ya mafunzo katika lugha 60, na matokeo yake ya kila lugha yanajumuisha mkia wa chini mkali, huku lugha kadhaa zikipata macro-F<sub>1</sub> karibu na sifuri. Mwelekeo huu unasaidia kuelezea utendaji wa chini kiasi kwenye UDHR, benchmark ya haki za binadamu. Vivyo hivyo, kikoa cha Wavuti kina ufunikaji wa wastani wa mafunzo lakini utendaji dhaifu zaidi wa mkia wa chini, ikidokeza kwamba utofauti wa kikoa na tofauti za maandishi pia huathiri uthabiti zaidi ya idadi ya mifano pekee. Kwa ujumla, matokeo haya yanaonyesha kuwa utendaji wa LID unategemea ufunikaji wa lugha na ufunikaji wa kikoa: vikoa vinavyowakilishwa vizuri katika mafunzo vinajumlisha kwa uaminifu zaidi, huku vikoa vichache au vilivyosambazwa kwa njia isiyo sawa vikitoa utendaji dhaifu kwa baadhi ya lugha.

p06-01.png

Jedwali la 4: Ulinganisho wa mifumo maalum ya LID na LLM za mstari wa mbele kwenye Jaribio la AFROSCOPE.

p06-02.png

Kielelezo 3: Alama za kila lugha za macro-F<sub>1</sub> katika vikoa. Ukubwa wa kiputo unalingana na mifano ya mafunzo.

Ulinganisho na LLM za kisasa zaidi. Kwa kuzingatia kwamba LLM sasa zinaweka kiwango cha juu zaidi katika kazi nyingi za NLP, tunatathmini LLM tatu za kisasa zaidi kwenye jaribio la AFROSCOPE-DATA: Gemini-Pro, Claude-4.7-OPUS, na GPT-5.4-mini. Violezo vya ingizo, uumbizaji wa lebo ya mgombea, na maelezo mengine ya tathmini yametolewa katika Kiambatisho D. Kama inavyoonyeshwa katika Jedwali 4, LLM zote tatu ziko nyuma kwa kiasi kikubwa ikilinganishwa na mifumo maalum ya LID: yenye nguvu zaidi, Claude-4.7-OPUS, inafikia tu 47.40 F<sub>1</sub> (FPR 0.0041), ikilinganishwa na 69.08 kwa GlotLID-M na 97.71 kwa AFROSCOPE-MODELS. Pengo hili linapendekeza kwamba licha ya uwezo wao mpana wa lugha nyingi, LLM za madhumuni ya jumla si mbadala wa modeli maalum za LID kwenye lugha za Afrika.

## 6 Uchambuzi

Katika sehemu hii, tunachambua mielekeo iliyo nyuma ya matokeo ya jumla katika Jedwali 2. Tunazingatia hasa jaribio la AFROSCOPE-DATA kwa sababu lina ufunikaji mpana zaidi wa lugha, huku tukitumia seti za tathmini za nje kujaribu kama mifumo hiyo hiyo inajirudia katika vikoa na vigezo. Uchambuzi wetu unashughulikia maswali mawili: (i) je, uwezekano wa kuchanganyikiwa kati ya lugha zinazohusiana kwa karibu unaathiri vipi utendaji? na (ii) ni lugha zipi zinazoshirikiana au kuingiliana zaidi, na jinsi gani uhusiano wa familia ya lugha na upatanifu wa hati huathiri athari hizi?

## 6.1 Kuchanganyika katika lugha zinazohusiana

Tunapata kwamba kuchanganyika kwa lebo ni hali ya kushindwa kwa msingi: ugawaji wa mara kwa mara wa chanya hadaifu kati ya lugha lengwa na seti ndogo ya lebo zinazohusiana au zilizo karibu kijiografia. Jedwali la 5 linaonyesha muhtasari wa mifano ya kuchanganyika inayowakilisha iliyotambuliwa katika seti za tathmini. Kesi kama hizo ni za kawaida hasa katika makundi ya lugha-jumuishi ya ISO na lugha au lahaja zinazohusiana kwa karibu ambazo zinashiriki mwingiliano mkubwa wa kimsamiati na wa kitahajia. Tunapata kwamba machanganyiko haya yanajirudia katika angalau seti nne kati ya sita za tathmini, ikionyesha kwamba makosa ni thabiti katika seti za data badala ya kuwa athari za benchmark zilizojitenga. Miongoni mwa aina za lugha-jumuishi, Kiarabu (ara: aeb, ary, arz) na Fulah (ful: fub, fuf, fuv) ni wawakilishi. Jozi zenye mkanganyiko mkubwa mara nyingi zinahusiana kijenetiki na ziko karibu kijiografia, kama vile Lamnso (lns) na Tikar (tik) nchini Kamerun, na Anii (blo) na Lukpa (dop) nchini Togo. Vikundi hivi vinachangia sehemu isiyolingana ya chanya hadaifu, ikidokeza kwamba modeli zinashindwa kutofautisha aina zenye tofauti ndogo. Kwa pamoja, mielekeo hii inaonyesha kwamba makosa mengi yanaakisi ulinganifu halisi wa lugha na upambanuzi wa lebo badala ya kelele nasibu. Tunatoa mifano zaidi katika Kiambatisho E.1.

p07-01.png

Jedwali la 5: Mielekeo wakilishi ya chanya hadaifu kwa lugha zenye utatanishi mkubwa. Tunaweka visa katika vikundi vya utatanishi unaohusiana na lugha-jumuishi na vikundi vingine vya lugha zenye utatanishi mkubwa. FP inaripoti kiwango cha chanya hadaifu (%), FC inaripoti hesabu ya chanya hadaifu, na TC inaorodhesha lebo lengwa za mara kwa mara ambazo lugha lengwa imepewa kimakosa.

## 6.1.1 Utatuzi wa AFROSCOPE-MIRROR

Ili kushughulikia utatanishi huu wa kimfumo, tunatanguliza AFROSCOPE-MIRROR, modeli nyepesi ya upachikaji wa utofautishaji inayotumika ndani ya utaratibu wa makisio ya ngazi mbalimbali. Modeli msingi ya LID kwanza inatoa utabiri wa wigo mpana. Utabiri unapoangukia ndani ya kikundi chenye utatanishi kilichobainishwa awali na uhakika wa modeli uko chini ya kizingiti τ, AFROSCOPE-MIRROR inafanya hatua ya utatuzi mahususi kwa kikundi kwa kutumia upachikaji maalumu. Tunajenga AFROSCOPE-MIRROR juu ya AfroLID<sub>AF</sub> na Serengeti<sub>AF</sub>, modeli zetu za msingi zenye nguvu zaidi kwenye seti za tathmini za nje, na kuifundisha kwa Mirror-BERT (Liu et al., 2021), lengo la kujifunza la kulinganisha ambalo halina usimamizi ambalo huvuta uwakilishi sawa wa semantiki pamoja huku likisukuma zile zisizohusiana mbali. Taratibu za kina za mafunzo na vigezo vya juu viko katika Kiambatisho E.1.

Kielelezo 4 kinalinganisha nafasi za upachikaji zinazozalishwa na Serengeti<sub>AF</sub> na Serengeti<sub>AF + Mirror</sub>, kikionyesha kwa njia ya picha utengano ulio wazi zaidi kati ya lebo zinazochanganya na upangaji makundi uliobana zaidi ndani ya lebo baada ya utaalamishaji.

Tunatathmini mkakati huu kwenye lugha 30 zinazochanganya katika Jedwali E.2, ikijumuisha lugha lengwa na washirika wao wakuu wa mkanganyiko, kwenye vizingiti mbalimbali vya uaminifu. Kwenye seti nzima, wastani wa faida ya makro-F<sub>1</sub> ni pointi +1.57. Kama inavyoonyeshwa katika Jedwali 2, kuongeza AFROSCOPE-MIRROR kunatoa faida thabiti kwenye vigezo vya nje: Serengeti<sub>AF + Mirror</sub> inaboresha juu ya modeli yake msingi kwenye seti zote saba za tathmini (k.m., +2.40 kwenye FLORES+, +3.28 kwenye UDHR, +2.47 kwenye Mafand), na AfroLID<sub>AF + Mirror</sub> inaboresha kwenye seti tano kati ya saba za data. Katika kiwango cha lugha (Jedwali 6), tunaona maboresho kwa aina zinazohusiana kwa karibu ndani ya makundi ya lugha-jumuishi, kama vile aina za Kiarabu (ara) aeb, arq, na ary, ambazo zinaboresha kwa +0.63, +0.79, na +0.31, mtawalia, pamoja na aina ya Kiswahili (swa) swc (+0.55). Pia tunaona maboresho kwa jozi za kikanda zinazochanganya, ikijumuisha Kinyarwanda (kin) na run (+0.71). Hata hivyo, idadi ndogo ya lugha hushuka, ikiwemo niq (-0.10) na kbp (-0.14), ikidokeza kwamba uelekezaji wa kihierarkia unaweza kuanzisha utata usio wa lazima wakati modeli msingi tayari inategemewa kwa lebo fulani.

p08-01.png

Kielelezo 4: Taswira ya UMAP ikilinganisha nafasi za upachikaji za msingi za Serengeti<sub>AF</sub> (juu) na Serengeti<sub>AF + Mirror</sub> (chini). Tunaonyesha vikundi vinne: lugha-jumuishi mbili, Kiarabu (ara) na Dinka (din), na vikundi viwili vya mkanganyiko Anii (blo) na Kinyarwanda (kin). Upachikaji maalumu unaonyesha utengano ulioboreshwa kati ya aina za lugha zinazohusiana kwa karibu.

p08-02.png

Jedwali 6: Sampuli ya matokeo ya uainishaji wa kihierarkia kwa kutumia upachikaji wa AFROSCOPE-MIRROR katika vizingiti vya uhakika τ. F<sub>1</sub> ya msingi inaonyesha utendaji wa Serengeti msingi; safu wima ∆ zinaonyesha uboreshaji katika F<sub>1</sub> juu ya msingi. Herufi nzito inaonyesha F<sub>1</sub> bora kwa kila lugha. Matokeo kamili yametolewa katika Kiambatisho E.2

## 6.2 Ushirikiano wa Uhamisho na Mwingiliano

Kwa kuzingatia rasilimali chache na zisizo na uwiano, LID bora ya Kiafrika inategemea uhawilishaji kati ya lugha. Tunachunguza ni lugha zipi zinazoshirikiana au kuingiliana zaidi, na jinsi familia ya lugha na upatanifu wa hati vinavyounda athari hizi. Ili kukadiria hili, tunarekebisha Alama ya Uhawilishaji wa Lugha Mbili (BTS) (Longpre et al., 2025) kwa utambuzi wa lugha. Kwa lugha chanzo s na lengwa t, tunalinganisha modeli ya lugha moja iliyofunzwa kwa data lengwa D<sub>t</sub> dhidi ya modeli ya lugha mbili iliyofunzwa kwa D<sub>t</sub> ∪ D<sub>s</sub>, ikitathminiwa kwa seti ya majaribio ya lengwa iliyotengwa. Kwa hasara ya msalaba-entropi, ambapo chini ni bora, tunafafanua:

p08-03.png

ili thamani chanya zionyeshe uboreshaji. Vivyo hivyo, kwa macro-F<sub>1</sub>, ambapo juu ni bora, tunafafanua:

p08-04.png

Tunahesabu alama zote mbili katika lugha 30 zinazowakilisha familia tano za lugha za Afrika.

Kielelezo 5 kinaonyesha kuwa uhawilishaji kati ya lugha katika LID ya Afrika unatawaliwa na hati ya pamoja na uhusiano wa karibu kwa kina wa lugha badala ya ushirika mpana wa familia. Mafunzo-pamoja yanatoa faida kubwa zaidi za F1 kwa shabaha zenye rasilimali chache zenye misingi dhaifu ya lugha moja (k.m., fuv, dyu, bam; BTS ya F<sub>1</sub> hadi +0.22), sanjari na uokoaji wa msingi badala ya uhawilishaji mahususi wa familia. Kimuhimu, mahusiano ya karibu zaidi hayana manufaa kwa usawa: aina zenye kuelewana kwa pande zote kama vile kundi la Kiarabu (arz, ary, aeb) na jozi ya Kimande bam–dyu zinaboresha F<sub>1</sub> lakini zinaharibu ulinganifu wa uwezekano, huku BTS inayotegemea hasara ikiwa chini kama -0.24. Uchanganuzi wa rejeshi kwa jozi zote unathibitisha kuwa hati na uhusiano huu wa binamu wanaochanganya—sio familia ya lugha—ndio vitabiri vikuu vya uhawilishaji; ushirika wa familia pekee sio muhimu. Mabadilishano haya ya usahihi–calibration yanachochea utatuzi wa utata wa kihierarkia. Tunaripoti uchambuzi kamili wa kila familia katika Kiambatisho E.2.

p09-01.png

Kielelezo 5: Athari za uhamishaji wa jozi kote katika lugha za Afrika, zikipimwa kwa (a) F<sub>1</sub>-BTS (usahihi) na (b) loss-BTS (calibration). Safu mlalo zinaonyesha lugha lengwa na safu wima zinaonyesha lugha chanzo zilizotumika kwa mafunzo-pamoja; thamani za seli zinaonyesha alama ya uhamishaji, huku rangi joto zikionyesha uhamishaji chanya na rangi baridi zikionyesha uhamishaji hasi. Pau za rangi kando ya mihimili zinaonyesha makundi ya ngazi ya juu ya familia ya lugha. Visanduku vyenye vitone vinasisitiza vikundi vilivyochaguliwa vya ndani ya familia au vya hati moja ambapo uhamishaji una mpangilio maalum, kama vile aina za Kiarabu, lugha za Kibantu za Kusini, lugha za Kimande, na aina za Kifulani. Paneli zote mbili zinashiriki kipimo cha rangi linganifu cha kawaida; kumbuka kuwa F<sub>1</sub>-BTS na loss-BTS ni kiasi tofauti, kwa hivyo jozi ileile inaweza kupata usahihi katika (a) huku ikipoteza calibration katika (b).

## 7 Hitimisho

Tunawasilisha AFROSCOPE, mfumo mmoja wa LID ya Afrika unaochanganya data ya wigo mpana, modeli imara za LID, utatuzi wa utata unaolengwa, na uchambuzi wa kiisimu. Tunawasilisha AFROSCOPE-DATA, seti ya data ya kiwango kikubwa inayojumuisha lebo 640 za lugha, ambayo tunaitumia kufunza AFROSCOPE-MODELS, familia ya modeli za LID za Afrika zinazozishinda baseline za awali zilizolenga Afrika katika tathmini za ndani na nje.

Ili kushughulikia mkanganyiko unaoendelea miongoni mwa lugha na aina zinazohusiana kwa karibu, tunapendekeza mbinu ya makisio ya kihierarkia inayotegemea AFROSCOPE-MIRROR, modeli maalum ya upachikaji kwa vikundi vya lugha vinavyochanganyikiwa mara kwa mara. Kwenye seti kamili ya vikundi vya mkanganyiko vilivyotambuliwa, mbinu hii inaboresha macro-F<sub>1</sub> kwa wastani wa pointi +1.57.

Hatimaye, uchambuzi wetu wa uhamishaji unaonyesha kuwa uhamishaji wa LID ya Afrika unaathiriwa zaidi na hati, uhusiano wa kina wa familia na uwezekano wa kuchanganyikiwa kuliko uanachama mpana wa familia. Mahusiano haya yanaweza kuboresha utendaji wa rasilimali chache huku yakipunguza usahihi wa calibration, na hivyo kuchochea utatuzi wa utata unaolengwa kwa kutumia AFROSCOPE-MIRROR. Tunatumaini AFROSCOPE, AFROSCOPE-DATA, na AFROSCOPE-MODELS zitasaidia NLP ya Kiafrika inayotegemeka na kazi ya baadaye kuhusu aina zinazotofautiana kidogo, mabadiliko ya kikoa, na maandishi ya lugha mchanganyiko.

## Mapungufu

Tunabainisha vikwazo kadhaa vya utafiti wa sasa.

1. Maandishi ya lugha mchanganyiko na yaliyobadilishana msimbo. Uundaji wetu unachukulia kila kisa kuwa cha lebo moja ya lugha. Hili halichukui kikamilifu matukio muhimu katika mandhari ya lugha ya Afrika, ikiwa ni pamoja na ubadilishanaji wa msimbo, nyaraka za lugha mchanganyiko, mazoea ya lugha mtambuka, na aina za lugha za mawasiliano kama vile pijini na krioli. Kupanua AFROSCOPE hadi utambuzi wa lugha wa lebo nyingi, kiwango cha hati, au kiwango cha kipande ni mwelekeo muhimu kwa kazi ya baadaye. Kwa kuhusiana, upambanuzi ambao lugha hufafanuliwa kwao hauna ulinganifu katika vyanzo vyetu vya data, na katika baadhi ya matukio aina zinazohusiana kwa karibu au lugha tofauti zinaweza kuunganishwa chini ya lebo moja. Ukaguzi makini zaidi wa maamuzi haya ya kuweka lebo, unaohakikisha kwamba tofauti za lugha zinawekwa kwa uthabiti na ipasavyo, unahitajika lakini uko nje ya upeo wa kazi hii.

2. Metadata ya lugha na chaguzi za uainishaji. AFROSCOPE-DATA inategemea katalogi za nje, hasa Ethnologue, ili kugawa vitambulisho vya lugha, vikundi vya kijenetiki, na metadata ya hati. Rasilimali mbadala, kama vile Glottolog, zinaweza kutofautiana katika uainishaji, utoaji wa majina, ushughulikiaji wa lugha-jumuishi, na mpangilio wa ngazi za familia. Chaguzi hizi zinaweza kuathiri uchanganuzi unaotegemea ukaribu wa kijenetiki au upatanifu wa hati. Kazi ya baadaye inapaswa kutathmini usikivu kwa vyanzo mbadala vya metadata na kutoa ulinganishaji katika viwango vya katalogi.

3. Uelekezaji na calibration unaotegemea uhakika. Mbinu yetu ya utatuzi wa utata wa kihierarkia inategemea uhakika wa modeli kuamua wakati wa kutumia hatua ya uboreshaji mahususi wa kikundi. Ingawa hii inaboresha utendaji kwenye lebo nyingi zinazochanganya, mafanikio si sawa katika lugha au vizingiti, na baadhi ya hali huonyesha kuzorota. Kuboresha urekebishaji wa uwezekano na kujifunza sera ya uelekezaji, badala ya kutegemea vizingiti thabiti vya uaminifu, kunaweza kuongeza uthabiti zaidi.

4. Kukosekana kwa usawa wa kikoa na chanzo. Ingawa AFROSCOPE-DATA inaboresha utofauti wa kikoa ikilinganishwa na rasilimali za awali za LID za Kiafrika, baadhi ya vikoa bado ni vidogo zaidi au vina tofauti kubwa zaidi kuliko vingine. Kama matokeo, utendaji bado unaweza kuwa dhaifu kwa vikoa vyenye data za mafunzo chache au tofauti kubwa ya ndani, kama vile maandishi ya wavuti, nyaraka za haki za binadamu, au maudhui yasiyo rasmi yaliyotengenezwa na mtumiaji. Kazi ya baadaye inapaswa kupanua data zinazotokea kiasili katika vikoa visivyowakilishwa vya kutosha na kutathmini uthabiti chini ya mabadiliko ya kikoa.

## Shukrani

Tunatambua usaidizi kutoka Canada Research Chairs (CRC), CLEAR Global kwa ufadhili kutoka Gates Foundation, Baraza la Utafiti wa Sayansi Asilia na Uhandisi la Kanada (NSERC; RGPIN-2026-07098), Baraza la Utafiti wa Sayansi ya Jamii na Binadamu la Kanada (SSHRC; 895-2020-1004), Wakfu wa Ubunifu wa Kanada (CFI; 37771), Muungano wa Utafiti wa Dijitali wa Kanada, na UBC ARC-Sockeye. Matokeo na hitimisho yaliyomo ndani ya kazi hii ni ya waandishi na si lazima yaakisi misimamo au sera za wafadhili wowote.

## Maelezo

1 https://github.com/UBC-NLP/AfroScope

† Tunapunguza hadi mifano 100 kwa kila lugha ili kupunguza gharama ya makisio.

3 https://alliancecan.ca

4 https://arc.ubc.ca/ubc-arc-sockeye

5 https://github.com/cambridgeltl/mirror-bert

## Marejeo

Idris Abdulmumin, Sthembiso Mkhwanazi, Mahlatse Mbooi, Shamsuddeen Hassan Muhammad, Ibrahim Said Ahmad, Neo Putini, Miehleketo Mathebula, Matimba Shingange, Tajuddeen Gwadabe, and Vukosi Marivate. 2024. Correcting FLORES evaluation dataset for four African languages. In Proceedings of the Ninth Conference on Machine Translation, pages 570–578, Miami, Florida, USA. Association for Computational Linguistics.

Ife Adebara, AbdelRahim Elmadany, and Muhammad Abdul-Mageed. 2024. Cheetah: Natural language generation for 517 African languages. In Proceedings of the 62nd Annual Meeting of the Association for Computational Linguistics (Volume 1: Long Papers), pages 12798–12823, Bangkok, Thailand. Association for Computational Linguistics.

Ife Adebara, AbdelRahim Elmadany, Muhammad Abdul-Mageed, and Alcides Alcoba Inciarte. 2023. SERENGETI: Massively multilingual language models for Africa. In Findings of the Association for Computational Linguistics: ACL 2023, pages 1498–1537, Toronto, Canada. Association for Computational Linguistics.

Ife Adebara, AbdelRahim Elmadany, Muhammad Abdul-Mageed, and Alcides Inciarte. 2022. AfroLID: A neural language identification tool for African languages. In Proceedings of the 2022 Conference on Empirical Methods in Natural Language Processing, pages 1958–1981, Abu Dhabi, United Arab Emirates. Association for Computational Linguistics.

Ife Adebara, Hawau Olamide Toyin, Nahom Tesfu Ghebremichael, AbdelRahim A. Elmadany, and Muhammad Abdul-Mageed. 2025. Where are we? evaluating LLM performance on African languages. In Proceedings of the 63rd Annual Meeting of the Association for Computational Linguistics (Volume 1: Long Papers), pages 32704–32731, Vienna, Austria. Association for Computational Linguistics.

David Adelani, Jesujoba Alabi, Angela Fan, Julia Kreutzer, Xiaoyu Shen, Machel Reid, Dana Ruiter, Dietrich Klakow, Peter Nabende, Ernie Chang, Tajuddeen Gwadabe, Freshia Sackey, Bonaventure F. P. Dossou, Chris Emezue, Colin Leong, Michael Beukman, Shamsuddeen Muhammad, Guyo Jarso, Oreen Yousuf, Andre Niyongabo Rubungo, Gilles Hacheme, Eric Peter Wairagala, Muhammad Umair Nasir, Benjamin Ajibade, Tunde Ajayi, Yvonne Gitau, Jade Abbott, Mohamed Ahmed, Millicent Ochieng, Anuoluwapo Aremu, Perez Ogayo, Jonathan Mukiibi, Fatoumata Ouoba Kabore, Godson Kalipe, Derguene Mbaye, Allahsera Auguste Tapo, Victoire Memdjokam Koagne, Edwin Munkoh-Buabeng, Valencia Wagner, Idris Abdulmumin, Ayodele Awokoya, Happy Buzaaba, Blessing Sibanda, Andiswa Bukula, and Sam Manthalu. 2022. A few thousand translations go a long way! leveraging pre-trained models for African news translation. In Proceedings of the 2022 Conference of the North American Chapter of the Association for Computational Linguistics: Human Language Technologies, pages 3053–3070, Seattle, United States. Association for Computational Linguistics.

David Ifeoluwa Adelani, Jessica Ojo, Israel Abebe Azime, Jian Yun Zhuang, Jesujoba Oluwadara Alabi, Xuanli He, Millicent Ochieng, Sara Hooker, Andiswa Bukula, En-Shiun Annie Lee, Chiamaka Ijeoma Chukwuneke, Happy Buzaaba, Blessing Kudzaishe Sibanda, Godson Koffi Kalipe, Jonathan Mukiibi, Salomon Kabongo Kabenamualu, Foutse Yuehgoh, Mmasibidi Setaka, Lolwethu Ndolela, Nkiruka Odu, Rooweither Mabuya, Salomey Osei, Shamsuddeen Hassan Muhammad, Sokhar Samb, Tadesse Kebede Guge, Tombekai Vangoni Sherman, and Pontus Stenetorp. 2025. IrokoBench: A new benchmark for African languages in the age of large language models. In Proceedings of the 2025 Conference of the Nations of the Americas Chapter of the Association for Computational Linguistics: Human Language Technologies (Volume 1: Long Papers), pages 2732–2757, Albuquerque, New Mexico. Association for Computational Linguistics.

Milind Agarwal, Md Mahfuz Ibn Alam, and Antonios Anastasopoulos. 2023. LIMIT: Language identification, misidentification, and translation using hierarchical models in 350+ languages. In Proceedings of the 2023 Conference on Empirical Methods in Natural Language Processing, pages 14496–14519, Singapore. Association for Computational Linguistics.

Jesujoba O. Alabi, Kwabena Amponsah-Kaakyire, David I. Adelani, and Cristina España-Bonet. 2020. Massive vs. curated embeddings for low-resourced languages: the case of Yorùbá and Twi. In Proceedings of the Twelfth Language Resources and Evaluation Conference, pages 2754–2762, Marseille, France. European Language Resources Association.

Jesujoba Oluwadara Alabi, Michael A. Hedderich, David Ifeoluwa Adelani, and Dietrich Klakow. 2025. Charting the landscape of African NLP: Mapping progress and shaping the road ahead. In Proceedings of the 2025 Conference on Empirical Methods in Natural Language Processing, pages 27807–27841, Suzhou, China. Association for Computational Linguistics.

Tuka Alhanai, Adam Kasumovic, Mohammad M Ghassemi, Aven Zitzelberger, Jessica M Lundin, and Guillaume Chabot-Couture. 2025. Bridging the gap: enhancing llm performance for low-resource african languages with new benchmarks, fine-tuning, and cultural adjustments. In Proceedings of the AAAI Conference on Artificial Intelligence, volume 39, pages 27802–27812.

Naveen Arivazhagan, Ankur Bapna, Orhan Firat, Dmitry Lepikhin, Melvin Johnson, Maxim Krikun, Mia Xu Chen, Yuan Cao, George Foster, Colin Cherry, et al. 2019. Massively multilingual neural machine translation in the wild: Findings and challenges. arXiv preprint arXiv:1907.05019.

Marta Bañón, Pinzhen Chen, Barry Haddow, Kenneth Heafield, Hieu Hoang, Miquel Esplà-Gomis, Mikel L. Forcada, Amir Kamran, Faheem Kirefu, Philipp Koehn, Sergio Ortiz Rojas, Leopoldo Pla Sempere, Gema Ramírez-Sánchez, Elsa Sarrías, Marek Strelec, Brian Thompson, William Waites, Dion Wiggins, and Jaume Zaragoza. 2020. Paracrawl: Web-scale acquisition of parallel corpora. In Proceedings of the 58th Annual Meeting of the Association for Computational Linguistics, pages 4555–4567.

Damian Blasi, Antonios Anastasopoulos, and Graham Neubig. 2022. Systematic inequalities in language technology performance across the world's languages. In Proceedings of the 60th Annual Meeting of the Association for Computational Linguistics (Volume 1: Long Papers), pages 5486–5505, Dublin, Ireland. Association for Computational Linguistics.

Su Lin Blodgett and Brendan O'Connor. 2017. Racial disparity in natural language processing: A case study of social media african-american english. arXiv preprint arXiv:1707.00061.

Laurie Burchell, Alexandra Birch, Nikolay Bogoychev, and Kenneth Heafield. 2023. An open dataset and model for language identification. In Proceedings of the 61st Annual Meeting of the Association for Computational Linguistics (Volume 2: Short Papers), pages 865–879, Toronto, Canada. Association for Computational Linguistics.

Isaac Caswell, Theresa Breiner, Daan van Esch, and Ankur Bapna. 2020. Language ID in the wild: Unexpected challenges on the path to a thousand-language web text corpus. In Proceedings of the 28th International Conference on Computational Linguistics, pages 6588–6608, Barcelona, Spain (Online). International Committee on Computational Linguistics.

Isaac Caswell, Elizabeth Nielsen, Jiaming Luo, Colin Cherry, Geza Kovacs, Hadar Shemtov, Partha Talukdar, Dinesh Tewari, Baba Mamadi Diane, Djibrila Diane, Solo Farabado Cissé, Koulako Moussa Doumbouya, Edoardo Ferrante, Alessandro Guasoni, Christopher Homan, Mamadou K. Keita, Sudhamoy DebBarma, Ali Kuzhuget, David Anugraha, Muhammad Ravi Shulthan Habibi, Sina Ahmadi, Anthony Munthali, Jonathan Mingfei Liu, and Jonathan Eng. 2025. SMOL: Professionally translated parallel data for 115 under-represented languages. In Proceedings of the Tenth Conference on Machine Translation, pages 1103–1123, Suzhou, China. Association for Computational Linguistics.

Alexis Conneau, Kartikay Khandelwal, Naman Goyal, Vishrav Chaudhary, Guillaume Wenzek, Francisco Guzmán, Edouard Grave, Myle Ott, Luke Zettlemoyer, and Veselin Stoyanov. 2020. Unsupervised cross-lingual representation learning at scale. In Proceedings of the 58th Annual Meeting of the Association for Computational Linguistics, pages 8440–8451, Online. Association for Computational Linguistics.

Marta R Costa-Jussà, James Cross, Onur Çelebi, Maha Elbayad, Kenneth Heafield, Kevin Heffernan, Elahe Kalbassi, Janice Lam, Daniel Licht, Jean Maillard, et al. 2022. No language left behind: Scaling human-centered machine translation. arXiv preprint arXiv:2207.04672.

Ona de Gibert, Graeme Nail, Nikolay Arefyev, Marta Bañón, Jelmer van der Linde, Shaoxiong Ji, Jaume Zaragoza-Bernabeu, Mikko Aulamo, Gema Ramírez-Sánchez, Andrey Kutuzov, Sampo Pyysalo, Stephan Oepen, and Jörg Tiedemann. 2024. A new massive multilingual dataset for high-performance language technologies. In Proceedings of the 2024 Joint International Conference on Computational Linguistics, Language Resources and Evaluation (LREC-COLING 2024), pages 1116–1128, Torino, Italia. ELRA and ICCL.

Bernardt Duvenhage, Mfundo Ntini, and Phala Ramonyai. 2017. Improved text language identification for the south african languages. In 2017 Pattern Recognition Association of South Africa and Robotics and Mechatronics (PRASA-RobMech), pages 214–218. IEEE.

David M. Eberhard, Gary F. Simons, and Charles D. Fennig, editors. 2021. Ethnologue: Languages of the World, 24th edition. SIL International, Dallas, Texas.

AbdelRahim A. Elmadany, Sang Yun Kwon, Hawau Olamide Toyin, Alcides Alcoba Inciarte, Hanan Aldarmaki, and Muhammad Abdul-Mageed. 2025. Voice of a continent: Mapping Africa's speech technology frontier. In Proceedings of the 2025 Conference on Empirical Methods in Natural Language Processing, pages 11028–11050, Suzhou, China. Association for Computational Linguistics.

Negar Foroutan, Jakhongir Saydaliev, Grace Kim, and Antoine Bosselut. 2026. ConLID: Supervised contrastive learning for low-resource language identification. In Proceedings of the 19th Conference of the European Chapter of the Association for Computational Linguistics (Volume 1: Long Papers), pages 6693–6708, Rabat, Morocco. Association for Computational Linguistics.

Aaron Grattafiori, Abhimanyu Dubey, Abhinav Jauhri, Abhinav Pandey, Abhishek Kadian, Ahmad Al-Dahle, Aiesha Letman, Akhil Mathur, Alan Schelten, Alex Vaughan, et al. 2024. The llama 3 herd of models. arXiv preprint arXiv:2407.21783.

B. Heine and D. Nurse. 2000. African Languages: An Introduction. Cambridge University Press.

Kedir Yassin Hussen, Walelign Tewabe Sewunetie, Abinew Ali Ayele, Sukairaj Hafiz Imam, Shamsuddeen Hassan Muhammad, and Seid Muhie Yimam. 2025. The state of large language models for african languages: Progress and challenges. arXiv preprint arXiv:2506.02280.

Armand Joulin, Edouard Grave, Piotr Bojanowski, and Tomas Mikolov. 2017. Bag of tricks for efficient text classification. In Proceedings of the 15th Conference of the European Chapter of the Association for Computational Linguistics: Volume 2, Short Papers, pages 427–431, Valencia, Spain. Association for Computational Linguistics.

Amir Hossein Kargaran, Ayyoob Imani, François Yvon, and Hinrich Schuetze. 2023. GlotLID: Language identification for low-resource languages. In Findings of the Association for Computational Linguistics: EMNLP 2023, pages 6155–6218, Singapore. Association for Computational Linguistics.

Julia Kreutzer, Isaac Caswell, Alex Wang, Abdul Wahab, Naman Goyal, Noah Constant, Xinying Chen, Guillaume Wenzek, Vishrav Chaudhary, Francisco Guzmán, Philipp Koehn, Ondřej Bojar, Christian Federmann, Nizar Habash, Yulia Tsvetkov, Holger Schwenk, and Alexis Conneau. 2022. Quality at a glance: An audit of web-crawled multilingual datasets. In Proceedings of the 2022 Conference on Empirical Methods in Natural Language Processing, pages 6825–6843.

Hugo Laurençon, Lucile Saulnier, Thomas Wang, Christopher Akiki, Albert Villanova del Moral, Teven Le Scao, Leandro Von Werra, Chenghao Mou, Eduardo González Ponferrada, Huu Nguyen, Jörg Frohberg, Mario Šaško, Quentin Lhoest, Angelina McMillan-Major, Gerard Dupont, Stella Biderman, Anna Rogers, Loubna Ben allal, Francesco De Toni, Giada Pistilli, Olivier Nguyen, Somaieh Nikpoor, Maraim Masoud, Pierre Colombo, Javier de la Rosa, Paulo Villegas, Tristan Thrush, Shayne Longpre, Sebastian Nagel, Leon Weber, Manuel Muñoz, Jian Zhu, Daniel Van Strien, Zaid Alyafeai, Khalid Almubarak, Minh Chien Vu, Itziar Gonzalez-Dios, Aitor Soroa, Kyle Lo, Manan Dey, Pedro Ortiz Suarez, Aaron Gokaslan, Shamik Bose, David Adelani, Long Phan, Hieu Tran, Ian Yu, Suhas Pai, Jenny Chim, Violette Lepercq, Suzana Ilic, Margaret Mitchell, Sasha Alexandra Luccioni, and Yacine Jernite. 2022. The bigscience roots corpus: A 1.6tb composite multilingual dataset. In Advances in Neural Information Processing Systems, volume 35, pages 31809–31826. Curran Associates, Inc.

Jeffrey Li, Alex Fang, Georgios Smyrnis, Maor Ivgi, Matt Jordan, Samir Gadre, Hritik Bansal, Etash Guha, Sedrick Keh, Kushal Arora, Saurabh Garg, Rui Xin, Niklas Muennighoff, Reinhard Heckel, Jean Mercat, Mayee Chen, Suchin Gururangan, Mitchell Wortsman, Alon Albalak, Yonatan Bitton, Marianna Nezhurina, Amro Abbas, Cheng-Yu Hsieh, Dhruba Ghosh, Josh Gardner, Maciej Kilian, Hanlin Zhang, Rulin Shao, Sarah Pratt, Sunny Sanyal, Gabriel Ilharco, Giannis Daras, Kalyani Marathe, Aaron Gokaslan, Jieyu Zhang, Khyathi Chandu, Thao Nguyen, Igor Vasiljevic, Sham Kakade, Shuran Song, Sujay Sanghavi, Fartash Faghri, Sewoong Oh, Luke Zettlemoyer, Kyle Lo, Alaaeldin El-Nouby, Hadi Pouransari, Alexander Toshev, Stephanie Wang, Dirk Groeneveld, Luca Soldaini, Pang Wei Koh, Jenia Jitsev, Thomas Kollar, Alexandros G. Dimakis, Yair Carmon, Achal Dav, Ludwig Schmidt, and Vaishaal Shankar. 2024. Datacomp-lm: in search of the next generation of training sets for language models. In Proceedings of the 38th International Conference on Neural Information Processing Systems, NIPS '24, Red Hook, NY, USA. Curran Associates Inc.

Fangyu Liu, Ivan Vulić, Anna Korhonen, and Nigel Collier. 2021. Fast, effective, and self-supervised: Transforming masked language models into universal lexical and sentence encoders. In Proceedings of the 2021 Conference on Empirical Methods in Natural Language Processing, pages 1442–1459, Online and Punta Cana, Dominican Republic. Association for Computational Linguistics.

Shayne Longpre, Sneha Kudugunta, Niklas Muennighoff, I Hsu, Isaac Caswell, Alex Pentland, Sercan Arik, Chen-Yu Lee, Sayna Ebrahimi, et al. 2025. Atlas: Adaptive transfer scaling laws for multilingual pretraining, finetuning, and decoding the curse of multilinguality. arXiv preprint arXiv:2510.22037.

Paul McNamee. 2005. Language identification: a solved problem suitable for undergraduate instruction. J. Comput. Sci. Coll., 20(3):94–101.

NLLB Team, Marta R. Costa-jussà, James Cross, Onur Çelebi, Maha Elbayad, Kenneth Heafield, Kevin Heffernan, Elahe Kalbassi, Janice Lam, Daniel Licht, Jean Maillard, Anna Sun, Skyler Wang, Guillaume Wenzek, Al Youngblood, Bapi Akula, Loic Barrault, Gabriel Mejia Gonzalez, Prangthip Hansanti, John Hoffman, Semarley Jarrett, Kaushik Ram Sadagopan, Dirk Rowe, Shannon Spruit, Chau Tran, Pierre Andrews, Necip Fazil Ayan, Shruti Bhosale, Sergey Edunov, Angela Fan, Cynthia Gao, Vedanuj Goswami, Francisco Guzmán, Philipp Koehn, Alexandre Mourachko, Christophe Ropers, Safiyyah Saleem, Holger Schwenk, and Jeff Wang. 2024. Scaling neural machine translation to 200 languages. Nature, 630(8018):841–846.

Tolúlp Ògúnrmí, Christopher D. Manning, and Dan Jurafsky. 2023. Multilingual self-supervised speech representations improve the speech recognition of low-resource African languages with code-switching. In Proceedings of the 6th Workshop on Computational Approaches to Linguistic Code-Switching, pages 83–88, Singapore. Association for Computational Linguistics.

Jessica Ojo, Zina Kamel, and David Ifeoluwa Adelani. 2025. Divers-bench: Evaluating language identification across domain shifts and code-switching. arXiv preprint arXiv:2509.17768.

Jessica Ojo, Kelechi Ogueji, Pontus Stenetorp, and David Ifeoluwa Adelani. 2023. How good are large language models on african languages? arXiv preprint arXiv:2311.07978.

Kayode Olaleye, Arturo Oncevay, Mathieu Sibue, Nombuyiselo Zondi, Michelle Terblanche, Sibongile Mapikitla, Richard Lastrucci, Charese Smiley, and Vukosi Marivate. 2025. AfroCS-xs: Creating a compact, high-quality, human-validated code-switched dataset for African languages. In Proceedings of the 63rd Annual Meeting of the Association for Computational Linguistics (Volume 1: Long Papers), pages 33391–33410, Vienna, Austria. Association for Computational Linguistics.

Guilherme Penedo, Hynek Kydlíček, Vinko Sabolčec, Bettina Messmer, Negar Foroutan, Amir Hossein Kargaran, Colin Raffel, Martin Jaggi, Leandro Von Werra, and Thomas Wolf. 2025. Fineweb2: One pipeline to scale them all–adapting pre-training data processing to every language. arXiv preprint arXiv:2506.20920.

Alejandro R Salamanca, Diana Abagyan, Daniel D'souza, Ammar Khairi, David Mora, Saurabh Dash, Viraat Aryabumi, Sara Rajaee, Mehrnaz Mofakhami, Ananya Sahu, et al. 2026. Tiny aya: Bridging scale and multilingual depth. arXiv preprint arXiv:2603.11510.

Holger Schwenk, Guillaume Wenzek, Sergey Edunov, Edouard Grave, and Armand Joulin. 2021. Wikimatrix: Mining 135m parallel sentences in 1620 language pairs from wikipedia. In Proceedings of the 16th Conference of the European Chapter of the Association for Computational Linguistics: Main Volume, pages 1351–1361.

Pedro Ortiz Suarez, Laurie Burchell, Catherine Arnett, Rafael Mosquera, Sara Hincapié Monsalve, Thom Vaughan, Damian Stewart, Malte Ostendorff, Idris Abdulmumin, Vukosi Marivate, Shamsuddeen Hassan Muhammad, Atnafu Lambebo Tonja, Hend Al-Khalifa, Nadia Ghezaiel Hammouda, Verrah Akinyi Otiende, Tack Hwa Wong, Jakhongir Saydaliev, Melika Nobakhtian, Muhammad Ravi Shulthan Habibi, Chalamalasetti Kranti, Carol Muchemi, Khang Nguyen, Faisal Muhammad Adam, Luis Frentzen Salim, Reem Alqifari, Cynthia Jayne Amol, Joseph Marvin Imperial, Ilker Kesen, Ahmad Mustafid, Pavel Stepachev, Leshem Choshen, David Anugraha, Hamada Nayel, Seid Muhie Yimam, Vallerie Alexandra Putra, My Chiffon Nguyen, Azmine Toushik Wasi, Gouthami Vadithya, Rob van der Goot, Lanwenn ar C'horr, Karan Dua, Andrew Yates, Mithil Bangera, Yeshil Bangera, Hitesh Laxmichand Patel, Shu Okabe, Fenal Ashokbhai Ilasariya, Dmitry Gaynullin, Genta Indra Winata, Yiyuan Li, Juan Pablo Martínez, Amit Agarwal, Ikhlasul Akmal Hanif, Raia Abu Ahmad, Esther Adenuga, Filbert Aurelian Tjiaranata, Weerayut Buaphet, Michael Anugraha, Sowmya Vajjala, Benjamin L Rice, Azril Hafizi Amirudin, Jesujoba Oluwadara Alabi, Srikant Panda, Yassine Toughrai, Bruhan Kyomuhendo, Daniel Ruffinelli, Akshata, Manuel Goulão, Ej Zhou, Ingrid Gabriela Franco Ramirez, Cristina Aggazzotti, Konstantin Dobler, Jun Kevin, Quentin Pagès, Nicholas Andrews, Nuhu Ibrahim, Mattes Ruckdeschel, Amr Keleg, Mike Zhang, Casper Rufaro Muziri, Saron Samuel, Sotaro Takeshita, Kun Kerdthaisong, Luca Foppiano, Rasul Dent, Tommaso Green, Ahmad Mustapha Wali, Kamohelo Makaaka, Vicky Feliren, Inshirah Idris, Hande Celikkanat, Abdulhamid Abubakar, Jean Maillard, Benoît Sagot, Thibault Clérice, Kenton Murray, and Sarah K. K. Luger. 2026. CommonLID: Re-evaluating state-of-the-art language identification performance on web data. In Proceedings of the 64th Annual Meeting of the Association for Computational Linguistics (Volume 1: Long Papers), pages 33063–33080, San Diego, California, United States. Association for Computational Linguistics.

Linting Xue, Noah Constant, Adam Roberts, Mihir Kale, Rami Al-Rfou, Aditya Siddhant, Ansari Barua, and Colin Raffel. 2021. mt5: A massively multilingual pre-trained text-to-text transformer. In Proceedings of the 2021 Conference of the North American Chapter of the Association for Computational Linguistics: Human Language Technologies, pages 483–498.

Tianyang Zhong, Zhenyuan Yang, Zhengliang Liu, Ruidong Zhang, Yiheng Liu, Haiyang Sun, Yi Pan, Yiwei Li, Yifan Zhou, Hanqi Jiang, et al. 2024. Opportunities and challenges of large language models for low-resource languages in humanities research. arXiv preprint arXiv:2412.04497.

## Viambatisho

Viambatisho vifuatavyo vinatoa nyenzo kamili za ziada zinazounga mkono matokeo makuu ya kazi hii. Tunajumuisha mapitio ya fasihi yaliyopanuliwa, maelezo ya kina ya seti za data na modeli, mjadala wa kina zaidi wa mpangilio wa majaribio, na uchambuzi na mijadala ya ziada.

§A: Mapitio ya fasihi ya kina zaidi

§B: Ukusanyaji na Uchakataji wa Data

§C: Modeli za Msingi

§E: Majadiliano

## A Mapitio ya Maandiko

## A.1 Utofauti wa Lugha za Afrika.

Lugha nyingi za Afrika ni ambatizi (k.m., Kiswahili, Kizulu), jambo linalotatiza utokenishaji na uchanganuzi wa sarufi (Abdulmumin et al., 2024; Hussen et al., 2025), huku mawasiliano ya kila siku mara nyingi yakihusisha kubadilisha msimbo na Kiingereza na lugha nyingine (Ògúnrmí et al., 2023).

Seti za data kama AfroCS-xs zinaonyesha kuwa rasilimali ndogo, zenye ubora wa juu zinaweza kuongeza utendaji wa LLM kwenye kazi za mchanganyiko wa misimbo (Olaleye et al., 2025). Mifano kama Afrolid, SERENGETI na Cheetah inaonyesha uwezekano wa uundaji wa mifano ya lugha nyingi kwa kiwango kikubwa kwa lugha za Afrika (Adebara et al., 2022, 2023, 2024). Vigezo vya upimaji vikiwemo Sahara (Adebara et al., 2025), SimbaBench (Elmadany et al., 2025), IrokoBench (Adelani et al., 2025), na AfroBench (Ojo et al., 2023).

## A.2 Uhalisi wa Data.

Tafiti za korasi za lugha nyingi kama vile ParaCrawl (Bañón et al., 2020), WikiMatrix (Schwenk et al., 2021), na mC4 (Xue et al., 2021) zinafunua makosa yaliyoenea, data zilizowekewa lebo vibaya, na misimbo ya lugha yenye utata (Kreutzer et al., 2022). Kwa mfano, Alabi et al. (2020) walionyesha kuwa upachikaji mwingi wa fastText ulikuwa umewekewa lebo vibaya kwa maneno kutoka lugha nyingine. Uhalisi duni wa data unadhoofisha moja kwa moja uwakilishaji wa kitamaduni, kwani data zisizo sahihi au zilizowekewa lebo vibaya hushindwa kunasa miktadha tata ya kiisimu na kitamaduni iliyomo katika lugha zenye rasilimali chache (Zhong et al., 2024). Kushughulikia masuala haya ya ubora ni muhimu kwa kujenga teknolojia za lugha zinazotegemeka (Alhanai et al., 2025; Ojo et al., 2023).

## B Ukusanyaji na Sampuli za Data

## B.1 Ukusanyaji wa Data

Tunaondoa nakala za sentensi katika vyanzo vyote ili kuhakikisha kwamba kila mfano unaonekana mara moja tu katika AFROSCOPE-DATA. Kisha tunagawanya data katika sehemu za mafunzo, maendeleo, na majaribio, tukifanya uondoaji wa nakala kabla ya kugawanya ili hakuna sentensi inayoshirikiwa kati ya sehemu. Tunahakikisha kwamba kila sentensi imeandikwa kwa hati sahihi, kwa kuzingatia hifadhidata za mifumo ya uandishi za Ethnologue (Eberhard et al., 2021). Wakati wa sampuli za jotoridi tunaweka upeo wa sentensi kuwa sentensi milioni 10. Sehemu zinazotokana zina sentensi 5,952,573 kwa mafunzo, 463,875 kwa dev, na 232,563 kwa majaribio. Orodha kamili ya lugha zinazoungwa mkono na AFROSCOPE, pamoja na idadi ya sentensi kwa kila lugha, imetolewa katika Jedwali E.5–E.8.

Hapo chini, tunaelezea vyanzo vilivyotumika kuunda AFROSCOPE-DATA.

## Korasi ya Mafunzo

GlotLID-C. Tunatoa lugha 523 za Afrika kutoka GlotLID-C, mkusanyiko unaojumuisha lugha 2,099 duniani kote (Kargaran et al., 2023).

AfroLID. Seti ya data ya wavuti ya vikoa vingi iliyoratibiwa kwa mikono inayojumuisha lugha 513 za Afrika (Adebara et al., 2022).

SimbaText. Data ya maandishi inayotokana na usemi inayojumuisha lugha 103 za Afrika, iliyokusanywa awali kwa ajili ya utambuzi wa usemi na lugha (Elmadany et al., 2025).

## Seti za Data za Tathmini

FLORES+. Sentensi zilizotafsiriwa kitaalamu katika lugha 200, zikitoa kigezo safi na sanifu, hasa kwa lugha zenye rasilimali chache (NLLB Team et al., 2024).

MAFAND. Data zilizokaguliwa kwa mikono kutoka habari, Wikipedia, na maandiko ya kidini katika lugha 55 za Afrika (Adelani et al., 2022).

SMOL. Seti ya data ya benchmark ya lugha nyingi inayojumuisha data zilizotafsiriwa kitaalamu za kiwango cha sentensi na kiwango cha hati kwa LRL 115 (Caswell et al., 2025).

MCS-350. Hadithi sambamba za watoto katika lugha 151 za Afrika, zilizotolewa kutoka mkusanyiko wa lugha nyingi wa matini 50k katika lugha zaidi ya 350 (Agarwal et al., 2023).

UDHR. Tamko la Kimataifa la Haki za Binadamu, lililotafsiriwa katika anuwai pana ya lugha (Kargaran et al., 2023).

CommonLID. Data sambamba zilizotafsiriwa kitaalamu kwa lugha 115 zisizowakilishwa vya kutosha (Suarez et al., 2026).

## B.2 Uainishaji wa kikoa.

Tunagawa vikoa kwa kulinganisha maneno muhimu yanayopatikana katika metadata inayohusishwa na kila sentensi, kwa kufuata mpango wa uainishaji kutoka (Kargaran et al., 2023). Jedwali B.2 linaorodhesha ulinganifu mahususi wa maneno muhimu.

p16-01.png

Jedwali B.1: Mifano ya vitambulisho vya metadata vya kiwango cha sentensi vinavyotumika kwa uainishaji wa kikoa.

## C Vigezo vya Juu vya Mafunzo kwa Modeli za Msingi

Ili kutenga athari za data za mafunzo, tunafunza au kuboresha usanifu wa modeli unaolingana kwenye kila chanzo cha TRAIN inapowezekana. Hii inaturuhusu kutathmini kama mafanikio yanatokana na usanifu wa modeli, korasi ya mafunzo, au mwingiliano wake. Kwa sababu SimbaText ni ndogo kwa kiasi kikubwa kuliko vyanzo vingine vya mafunzo, tunaiunganisha na AfroLID ili kuunda chanzo cha mafunzo cha pamoja, AfroSimba. AfroLID na Serengeti ni vibadala vya XLM-RoBERTa, na Cheetah ni modeli inayotegemea T5.

## C.1 Modeli za Neva

Tunatumia vigezo vya juu katika Jedwali D.1 kwa AfroLID (Adebara et al., 2022) na Serengeti (Adebara et al., 2023) (zote ni vibadala vya XLM-R), na Jedwali D.2 kwa Cheetah (Adebara et al., 2024).

p16-02.png

Jedwali B.2: Maneno muhimu yaliyotolewa kutoka metadata ya seti ya data ili kuainisha vyanzo katika kategoria za kikoa.

## D Kutathmini LLM za Chanzo Huria

## D.1 Maingizo kwa Modeli za Chanzo Huria

Kielelezo D.1 kinaonyesha kiolezo cha ingizo kilichotumika kupata utabiri wa lugha kutoka kwa LLM. Tunatoa lebo teule za ISO 639-3 katika ingizo na kuelekeza modeli irudishe msimbo wa lugha pekee. Ili kupunguza gharama ya makisio tunapunguza sampuli za kila lugha hadi mifano 100 kwa kila lugha.

p16-03.png

Jedwali D.1: Vigezo vya juu vya mafunzo kwa Afrolid na Serengeti.

p16-04.png

Jedwali D.2: Vigezo vya juu vya mafunzo kwa modeli ya Cheetah.

## E Majadiliano

## E.1 Kuchanganyika katika lugha zinazohusiana

Ili kuchunguza lugha zenye FPR ya juu, tunatenga lugha zenye alama chini ya F<sub>1</sub> 90 katika seti zote za data za tathmini—na kutambua makosa matatu ya juu ya uainishaji kwa kila moja ili kuunda vikundi vya mkanganyiko. Uchambuzi huu unatoa vikundi 13 tofauti vinavyojumuisha jumla ya lugha 30. Tunagundua kuwa mkanganyiko huu kimsingi unatokana na aidha miundo ya lugha-jumuishi (k.m., ful dhidi ya fub) au ukaribu wa kijiografia (k.m., bsq dhidi ya bas). Jedwali E.2 linaeleza kwa kina muundo wa vikundi vyote vya mkanganyiko, na tunaripoti maboresho yanayolingana ya utendaji kwa kila lugha binafsi.

p17-01.png

Kielelezo D.1: Kiolezo cha ingizo kinachotumika kwa utambuzi wa lugha unaotegemea LLM.

Utaratibu wa mafunzo wa Mirror-BERT Tunafuata taratibu kutoka hazina rasmi ya github ya Mirror-BERT. Tunatumia Serengeti<sub>AF</sub> kwa jaribio hili kwa kuwa ndio modeli yetu yenye utendaji bora zaidi. Jedwali E.1 linaonyesha vigezo vya juu tunavyotumia kufunza AFROSCOPE-MIRROR. Tunaona katika Kielelezo 4 kwamba nafasi za lebo za Serengeti<sub>AF + Mirror</sub> zinaonyesha utenganishaji bora zaidi katika nafasi za upachikaji kuliko Serengeti<sub>AF</sub>.

p17-02.png

Jedwali E.1: Vigezo vya juu vya mafunzo kwa modeli ya Mirror-BERT.

## E.2 Ushirikiano na Uingiliaji katika Uhamishaji

Tunabadilisha Alama ya Uhamishaji wa Lugha Mbili (BTS) (Longpre et al., 2025) kwa utambuzi wa lugha. Kwa chanzo s na lengwa t, tunalinganisha modeli ya lugha moja iliyofunzwa kwenye data lengwa D<sub>t</sub> dhidi ya modeli ya lugha mbili iliyofunzwa kwenye D<sub>t</sub> ∪ D<sub>s</sub>, ikitathminiwa kwenye seti ya majaribio ya lengwa iliyotengwa. Kwa hasara ya msalaba-entropi, ambapo ndogo ni bora, tunafafanua:

p17-03.png

ili viashiria vyenye thamani chanya vionyeshe uboreshaji. Kwa macro-F<sub>1</sub>, ambapo juu zaidi ni bora, tunafafanua:

p17-04.png

## E.2.1 Uchaguzi wa lugha

Tunachagua lugha 30 zinazojumuisha makundi matano. Ili kujaza masafa ya umbali wa kijeni, tunapanga lugha zinazostahiki (zile zenye angalau sentensi 10,000) kwa mpangilio wao wa ngazi wa familia na kuhifadhi makundi yaliyo na jozi zilizothibitishwa zinazochanganyika kirahisi, zilizotokana na uchambuzi wetu wa chanya hadaifu (Kiambatisho E.1). Hii inatoa makundi ya aina zinazoeleweka kwa pande zote—lahaja za Kiarabu (arz, ary, aeb), aina za Kifulani (fub, fuv, fuh, fuq, fue), na jozi ya Kimande (bam, dyu)—pamoja na lugha za mbali zaidi za familia moja na vikundi visivyohusiana vya nje (plt, afr, sag). Kielelezo E.1 kinaonyesha uhusiano wa kina wa lugha zilizochaguliwa katika mpangilio wa ngazi wa familia.

## E.2.2 Mpangilio wa Majaribio

Kila lugha inachangia sentensi 1,000 lengwa na seti ya majaribio iliyotengwa; modeli za lugha mbili zinapokea sentensi 200 za usuli kutoka kwa kila lugha nyingine ili modeli zote zishiriki nafasi moja ya lebo. Tunaboresha Serengeti<sub>AF</sub> kwa baseline 30 za lugha moja (thamani ya kati juu ya vianzio vitatu) na jozi 435 za lugha (kianzio kimoja), tukitoa matriki ya uhamishaji ya mwelekeo 30 X 30 kwa kila kipimo.

Mafanikio ya F<sub>1</sub> yanafuata nafasi ya kuboresha. Thamani kubwa zaidi za F<sub>1</sub>-BTS hutokea kwa baseline dhaifu zaidi—fuv (0.62), fuq (0.53), dyu (0.69), bam (0.73)—ambazo huboreshwa kutoka karibu chanzo chochote (bam→dyu = +0.22, fub→fuv = +0.16; Jedwali E.3). F<sub>1</sub>-BTS inahusiana na nafasi ya kuboresha ya lengwa (r = 0.60), ikionyesha uokoaji wa rasilimali chache badala ya uhamishaji mahususi wa kifamilia; baseline imara (kin, xho, tso, tsn, zote > 0.98) huonyesha BTS karibu sifuri.

Binamu huharibu kalibreshoni. Ishara iliyo wazi zaidi iko katika loss-BTS. Aina za Kiarabu huunda kundi la loss-BTS hasi (aeb→ary = -0.24, aeb→arz = -0.18, ary→aeb = -0.15), na jozi ya Mande inarudia hili (dyu→bam = -0.17). Zote huonyesha F<sub>1</sub>-BTS chanya: mafunzo-pamoja ya aina zinazoeleweka kwa pande zote huchagua lebo sahihi lakini hueneza wingi wa uwezekano kote kwa binamu, hivyo kuongeza msalaba-entropi. Ubadilishanaji huu unaonekana katika Kielelezo E.2, ambapo jozi za binamu hukaa katika eneo la faida ya pande zote chini ya F<sub>1</sub> lakini eneo la hasara ya pande zote chini ya entropia mtambuka. Bambara (bam) na Jula (dyu) ni aina za Manding zilizo karibu zinazozungumzwa kote Mali, Côte d'Ivoire, na Burkina Faso (Eberhard et al., 2021), kwa hivyo uingiliaji huu unatarajiwa.

Hati hudhibiti uhamishaji. Uhamishaji mkubwa unakomea kwa jozi zenye hati sawa: 78% ya mabadiliko ya F<sub>1</sub> yenye |BTS| ≥ 0.05 na mabadiliko yote ya urekebishaji yenye |BTS| ≥ 0.10 hutokea ndani ya hati moja (Jedwali E.4). Kwa kudhibiti nafasi ya kuboresha na hali ya ubinamu, hati iliyoshirikiwa inatabiri kwa kujitegemea ukubwa mkubwa wa uhamishaji wa F<sub>1</sub> (β = +0.005). Isipokuwa ni uokoaji wa rasilimali chache, ambapo shabaha dhaifu za Kifulani huboreshwa kutoka chanzo chochote. Hati bainifu zenye misingi imara, kama jozi ya Kiethiopia amh–tir (> 0.99), zinaonyesha uhamishaji mdogo (wastani |BTS<sup>L</sup>| = 0.006), kwani ubainifu wa tahajia hauachi mkanganyiko wowote wa kutatua.

Umbali hudhibiti athari. Jozi za familia tofauti zinaonyesha loss-BTS karibu na sifuri (wastani wa umbali-5 = +0.002, n = 472). Kufanya uchanganuzi wa rejeshi wa loss-BTS kwenye umbali wa kijenetiki d na d<sup>2</sup> kunatoa umbo la U lililopinduliwa lenye maana (β<sub>d</sub> = +0.015, β<sub>d²</sub> = −0.002): binamu wa umbali-0 ni hasi kipekee (wastani = -0.029), umbali wote mkubwa karibu na sifuri. F<sub>1</sub>-BTS haionyeshi muundo wa umbali, ikifichwa na ujazi wa kiwango cha juu.

p19-01.png

Jedwali E.2: Matokeo ya uainishaji wa ngazi mbalimbali kwa kutumia upachikaji wa AFROSCOPE-MIRROR katika vizingiti vya uaminifu vinavyopatikana (τ = 0.75, 0.85, 0.95). F<sub>1</sub> ya msingi inaonyesha utendaji wa msingi wa Serengeti; safu za ∆ zinaonyesha uboreshaji juu ya msingi. Maandishi mazito yanaonyesha utendaji bora kwa kila lugha.

p20-01.png

Kielelezo E.1: Usambazaji wa lugha katika makundi makuu ya lugha, familia ndogo za kati, na makundi yenye uainishaji wa kina zaidi, ukichukua uhusiano wao wa kijenetiki.

p20-02.png

Kielelezo E.2: Ulinganifu wa uhamishaji wa mwelekeo kwa (a) F<sub>1</sub>-BTS na (b) loss-BTS. Kila nukta ni jozi ya lugha; mihimili inaonyesha BTS katika kila mwelekeo, na mstari wa vitone unaashiria ulinganifu kamili. Binamu wanaochanganyika (waliowekwa kwenye duara) wanakaa katika eneo la faida ya pande zote (juu-kulia) chini ya F<sub>1</sub> lakini eneo la hasara ya pande zote (chini-kushoto) chini ya entropia mtambuka, ikionyesha mabadilishano ya usahihi–calibration; nukta zilizo nje ya mstari wa ulalo zinaonyesha uhamishaji usiolingana.

p21-01.png

Jedwali E.3: Matukio makubwa zaidi ya uhamishaji wa F<sub>1</sub>. Binamu wanaochanganyika wanaboresha F<sub>1</sub> huku wakiharibu calibration (BTS<sup>L</sup> hasi).

p21-02.png

Jedwali E.4: Ukubwa wa wastani wa uhamishaji kwa jozi ya hati. Jozi za ndani ya hati (maandishi mazito) zinatawala; kundi la ndani ya Kiarabu linabeba athari kubwa zaidi za calibration.

p22-01.png

Jedwali E.5: Lugha zilizoshughulikiwa katika AFROSCOPE-DATA– Sehemu ya I.

p23-01.png

Jedwali E.6: Lugha zilizoshughulikiwa katika AFROSCOPE-DATA– Sehemu ya II.

p24-01.png

Jedwali E.7: Lugha zilizoshughulikiwa katika AFROSCOPE-DATA– Sehemu ya III.

p25-01.png

Jedwali E.8: Lugha zilizoshughulikiwa katika AFROSCOPE-DATA– Sehemu ya IV.

p26-01.png

Jedwali E.9: Lugha zilizoshughulikiwa katika AFROSCOPE-DATA– Sehemu ya V.
