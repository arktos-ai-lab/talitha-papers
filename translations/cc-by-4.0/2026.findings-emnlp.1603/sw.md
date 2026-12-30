> Machine translation (sw) of "CultureVLM: Characterizing and Improving Cultural Understanding of Vision-Language Models" by Shudong Liu, Yiqiao Jin, Cheng LI, Qingsong Wen, Lichao Sun, Haipeng Chen, Derek F. Wong, Jindong Wang, https://aclanthology.org/2026.findings-emnlp.1603/, licensed Creative Commons Attribution 4.0 International (https://creativecommons.org/licenses/by/4.0/). Translation by Ernst van Gassen (Arktos AI Lab), made with open models (fix-deepseek-v4-pro, fix-qwen3.5-397b, glossary, madlad-7b, opus-mt, qwen3.6-27b, rescue-deepseek-v4-pro); checked against the original by automated review, and sentences with errors were replaced by another open-model translation; not reviewed by a human; changes were made.

## CultureVLM: Kubainisha na Kuboresha Uelewa wa Kitamaduni wa Modeli za Maono-Lugha

Shudong Liu, Yiqiao Jin, Cheng LI, Qingsong Wen, Lichao Sun, Haipeng Chen, Derek F. Wong, Jindong Wang

**Taasisi**  
Shudong Liu1, Yiqiao Jin2, Cheng Li3, Qingsong Wen4,  
Lichao Sun5, Haipeng Chen6, Derek F. Wong1,*, Jindong Wang6,*  
1  
NLP2CT Lab, University of Macau  
2  
Georgia Institute of Technology  
3  
University of Washington  
4  
Squirrel AI  
5  
Lehigh University  
6  
William & Mary  
; ; 

## Muhtasari

Modeli za maono-lugha (VLMs) zimeendeleza mwingiliano wa binadamu na AI lakini zinakabiliwa na changamoto katika uelewa wa kitamaduni, mara nyingi zikitafsiri vibaya alama, ishara, na vizalia vya utamaduni kutokana na upendeleo katika data za mafunzo zenye mwelekeo wa Kimagharibi. Katika makala hii, tunatanguliza CultureVLM kwa ajili ya utambuzi na uelewa bora wa kitamaduni duniani, pamoja na ujumlishaji wa kitamaduni na kikanda huku tukihifadhi uwezo wa jumla wa uelewa wa maono na hoja. Ili kubainisha na kuboresha uelewa wa tamaduni mbalimbali wa VLMs, tunatengeneza CultureVerse, mfumo wa ukusanyaji wa data na ujenzi wa data za kitamaduni za aina nyingi unaoweza kupanuka, ambao hatimaye husababisha korasi kubwa inayojumuisha nchi/mikoa 188, mada 15 za kitamaduni, na aina 3 za maswali. CultureVLM na CultureVerse hupunguza kwa ufanisi tofauti za kikanda, na kuwezesha tathmini ya kitamaduni na uboreshaji kufikia maeneo yenye rasilimali chache. Uchambuzi zaidi na tafiti kifani pia zinaonyesha kuwa VLMs huwa na tabia ya kutoa halusinesheni ndogondogo katika uelewa wa kitamaduni. Tunatumai kuwa kazi hii inaweza kuweka msingi wa mifumo ya AI ya aina nyingi iliyo na usawa zaidi na inayozingatia utamaduni.

## 1 Utangulizi

Modeli za maono-lugha (VLMs) zimepata utendaji mzuri katika kazi mbalimbali, kama vile kujibu maswali ya maono na kuandika maelezo (OpenAI, 2024b; Hurst et al., 2024; Team et al., 2023; Anthropic, 2024; Wang et al., 2024; Liu et al., 2024b; Chen et al., 2026a,b). Wakati huo huo, mojawapo ya vipengele muhimu zaidi vya uzoefu wa binadamu, uelewa wa kitamaduni, unaojumuisha lugha, maadili ya kitamaduni, kanuni za kijamii, mazoea ya upishi, na maonyesho ya kisanii–unasalia kuwa eneo lenye changamoto kwa modeli hizi (Winata et al., 2024; Adilazuarda et al., 2024; Yang et al., 2025).

Changamoto. Uelewa wa kitamaduni ni muhimu kwa mifumo ya AI inayokusudiwa kutumika kimataifa, kwani huwawezesha kuingiliana kwa njia ifaayo na nyeti na watumiaji wa asili mbalimbali za kitamaduni, kikabila, na kijamii. Hata hivyo, VLM za sasa mara nyingi hushindwa kufahamu maana za kina za kitamaduni zilizojikita katika alama na vitu vya kale. Kwa mfano, VLM inaweza kutambua tai kama ndege tu, ikipuuza umuhimu wake wa kialama kama nembo ya kitaifa inayowakilisha roho na utambulisho wa Marekani. Ishara za mikono zinaleta changamoto iliyo ngumu zaidi: ishara ya mkono ya "OK", ambayo inawasilisha maana chanya katika nchi za Amerika Kaskazini, inatafsiriwa kama ya kukera katika nchi kama vile Brazil na Uturuki (Medhat, 2015). Ufafanuzi usio sahihi wa alama muhimu za kitamaduni unaweza kusababisha kutoelewana na hata kusababisha kukera.

Changamoto hizi kwa kiasi fulani zinatokana na ubaguzi wa asili na vikwazo katika data za mafunzo ya VLMs: 1) Ufunikaji usio na usawa wa nyanja. Picha na maandishi ya mafunzo ya awali kwa kawaida huangazia mandhari ya kila siku ya kijumla au mazingira asilia, mara nyingi yakikosa ufunikaji wa vitu vya kale, mila, imani, na maeneo ya kihistoria yanayohusiana na utamaduni mahususi. Modeli zinaweza kushindwa kutafsiri alama muhimu za kitamaduni, hasa zile kutoka maeneo yenye uwakilishi mdogo. 2) Data Inayozingatia Kiingereza na Upendeleo wa Kimagharibi. Maandishi ya mafunzo ya awali ya VLM kimsingi yanatokana na maudhui ya Kiingereza (Naous et al., 2023a; Jin et al., 2024a), ambayo kwa kiasi kikubwa yanawakilisha tamaduni zenye rasilimali nyingi na huleta upendeleo wa Kimagharibi, hivyo kupunguza uelewa wa modeli kuhusu tamaduni mbalimbali (Young, 2014; Deng et al., 2024; Chiu et al., 2024).

Kushughulikia changamoto hizi ni muhimu kwa kuunda mifumo ya AI inayofahamu utamaduni ambayo inaweza kushirikiana kwa ufanisi na kwa heshima na watumiaji wa kimataifa. Ingawa kumekuwa na juhudi za kujenga modeli kubwa za lugha (LLM) zinazofahamu utamaduni kupitia ukusanyaji wa data (Shi et al., 2024; Li et al., 2024b; Chiu et al., 2024), kuboresha VLM kwa uelewa wa kitamaduni bado ni changa. Korasi za kitamaduni za aina nyingi zilizopo (Romero et al., 2024; Nayak et al., 2024) kwa kawaida hutegemea ufafanuzi wa kibinadamu wa kiwango kidogo kwa uratibu wa data, na ukusanyaji huo usio wa kimfumo mara nyingi hukosa uwakilishi wa kutosha wa kikanda na kitaifa, ukishindwa kunasa umuhimu wa kina wa kitamaduni. Kwa mtazamo wa uundaji modeli, haziwezi kutoa mafunzo ya kiwango kikubwa ili kuimarisha utambuzi wa kitamaduni wa modeli. Kwa mtazamo wa upimaji, huwa na tabia ya kupuuza maeneo yenye rasilimali chache na yasiyowakilishwa, hali inayosababisha tathmini isiyokamilika na kuzuia uwezo wa kuchanganua mienendo ya kimataifa kwa mtazamo mpana zaidi.

p02-01.png

Kielelezo 1: Mfumo wetu wa kukusanya CultureVerse na kujenga CultureVLM.

Kazi Hii. Tunachukua hatua ya kwanza kuelekea kuimarisha uelewa wa kitamaduni wa VLM kwa kuanzisha CultureVLM, mfululizo wa VLM zinazofahamu kimataifa zenye maboresho yaliyolengwa katika zaidi ya nchi na maeneo 188. Ili kusaidia hili, tunatengeneza mfumo unaoweza kupanuka kwa ajili ya ukusanyaji wa data na ujenzi wa data za kitamaduni za aina nyingi (Kielelezo 1), unaozalisha rasilimali kubwa na ya ubora wa juu ya kitamaduni ya aina nyingi, CultureVerse. Mfumo wetu unaobadilikabadilika unajumuisha ukusanyaji wa seti ya data, uthibitishaji wa ubora, na michakato ya kuchuja, na unaweza kujumuisha kwa urahisi lugha na tamaduni za ziada, ukihakikisha ubora wa juu na ujumuishaji. Ili kuwezesha tathmini kamili zaidi ya VLM, pia tunaunda seti ya majaribio isiyopishana, iliyoratibiwa kwa uangalifu na kuthibitishwa na wataalamu wa kibinadamu, ikitumika kama kipimo cha kutathmini utendaji wa VLM katika maeneo yenye rasilimali chache na kufanya uchanganuzi wa kimataifa kwa mtazamo wa jumla. Kazi yetu inaweka msingi imara wa kutengeneza mifumo ya AI yenye usawa zaidi inayokidhi mahitaji ya mataifa yanayoendelea, makabila madogo, na vikundi vya kitamaduni visivyowakilishwa vya kutosha.

Matokeo yetu muhimu yanajumuisha: 1) VLM zinaonyesha tofauti thabiti za kikanda, zikipendelea Amerika na Ulaya kuliko Asia na Afrika; 2) uboreshaji huongeza kwa ufanisi utambuzi wa kitamaduni na hupunguza mapengo haya bila kuathiri uwezo wa jumla; 3) uelewa wa kitamaduni kwa ujumla unahusiana vyema na ukubwa wa modeli na data; na 4) uboreshaji wa kitamaduni unaonyesha ujumlishaji imara katika vipimo vya kitamaduni na seti za data.

Michango. Michango yetu ni kama ifuatavyo:

Rasilimali ya Kiwango Kikubwa. Tunawasilisha CultureVerse, kigezo kikubwa kinachojumuisha dhana za kitamaduni 19.7k na sampuli 228k, kikishughulikia kazi 3, nchi/mikoa 188, na mada 15.

Tathmini Kamili. Tunatathmini aina mbalimbali za dhana za kitamaduni katika modeli 16 za programu huria na za umiliki zenye viwango tofauti, na tunatoa uchambuzi kuhusu kazi tofauti.

Uboreshaji wa Uelewa wa Kitamaduni wa Aina Nyingi. Tunawasilisha CultureVLM, ambayo inaboresha kwa kiasi kikubwa uelewa wa kitamaduni na uwezo wa kujumlisha huku ikidumisha utendaji wa jumla.

## 2 Kazi Zinazohusiana

Upendeleo wa Kitamaduni katika LLM na VLM. Utafiti wa hivi karibuni umezidi kulenga upendeleo wa kitamaduni uliopo katika LLM (Johnson et al., 2022; Naous et al., 2023b; Geert Hofstede, 2010; Masoud et al., 2023; Cao et al., 2023; Liu et al., 2023).

LLM. Utafiti mwingi unachukua seti za data za umma kwa ajili ya uboreshaji. (Wang et al., 2023) walianzisha kigezo kulingana na Utafiti wa Maadili ya Dunia (WVS) (Survey, 2022) na seti ya data ya Utamaduni wa Kisiasa na Uaminifu (Mudde, 2016). Kazi zilizofuata zinajumuisha Jaribio la Ulinganifu wa Kitamaduni (Masoud et al., 2023), NORMSAGE (Fung et al., 2022), WorldValueBench (Zhao et al., 2024), na NORMAD (Rao et al., 2024), kila moja ikitumia seti mbalimbali za data zilizopo. Vyanzo vingine vinajumuisha CultureAtlas (Fung et al., 2024) na MAPS (Liu et al., 2023), ambavyo vilikusanya data kutoka Wikimedia, wakati Candle (Nguyen et al., 2023a) na CultureBank (Shi et al., 2024) zilikusanya data kutoka mitandao ya kijamii ikiwemo TikTok na Reddit. Kinyume chake, kuna mwelekeo unaokua kuelekea ujalizaji data kama vile Li et al. (2024b,c). Kazi za hivi karibuni zimejenga LLM mahususi za kitamaduni kwenye seti za data za kiwango kikubwa kwa ajili ya upatanishi (Pires et al., 2023; Chan et al., 2023; Nguyen et al., 2023b; Pipatanakul et al., 2023; Abbasi et al., 2023; Lin and Chen, 2023). Badala ya kutegemea ukusanyaji wa data wa mwongozo, Li et al. (2024b,c) walipendekeza mbinu za gharama nafuu za uboreshaji wa LLM mahususi za kitamaduni kwa kutumia ujalizaji data.

Jedwali la 1: Ulinganisho wa seti mbalimbali za data za kitamaduni na vipengele. 'Multi.' inaonyesha kama seti ya data inatoa maswali yenye nyanja nyingi badala ya aina moja tu.

p03-01.png

VLMs. VLMs zinakabiliwa na hali ngumu zaidi katika kupata data za kutosha za mafunzo. Utafiti kama huo bado ni wa awali, huku juhudi nyingi zikiwa katika ukusanyaji wa data wa mwongozo (Liu et al., 2021; Romero et al., 2024; Nayak et al., 2024; Bhatia et al., 2024; Vayani et al., 2024; Baek et al., 2024; Thapliyal et al., 2022). MaRVL (Liu et al., 2021) ilijenga ngazi ya mtindo wa ImageNet inayowakilisha lugha na tamaduni zaidi. CVQA (Romero et al., 2024) ilipendekeza kigezo cha VQA cha lugha nyingi na tamaduni mbalimbali ili kujumuisha aina mbalimbali za miktadha ya lugha na kitamaduni, ikishirikisha wazungumzaji asilia na wataalamu wa kitamaduni kwa ukusanyaji wa data. CulturalVQA (Nayak et al., 2024) ilitengeneza kigezo cha kujibu maswali kwa kuona kinacholenga kutathmini uelewa wa VLM wa maudhui ya tamaduni mbalimbali na mahususi kijiografia. GlobalRG (Bhatia et al., 2024) inawasilisha kazi mbili zenye changamoto: urejeshaji katika mambo ya kawaida ya kitamaduni na uwekaji msingi wa kuona mahususi wa kitamaduni. ALM-Bench (Vayani et al., 2024) ilipanua lugha za data ya majaribio hadi 100 kwa tafsiri ya mashine ya kiwango kikubwa.

Hata hivyo, seti hizi za data mara nyingi hujengwa kwa kuchukua sampuli za picha kwa nasibu badala ya kuongozwa na dhana, kwa kawaida huwa na ukomo katika ukubwa na ufunikaji, na uwakilishi duni wa kikanda na kitaifa. Muhimu zaidi, katika kiwango cha modeli, hakujawa na juhudi za kuunda VLM zinazofahamu utamaduni, jambo linaloweka kizuizi kikubwa kwa usawa wa AI kwa tamaduni zisizowakilishwa vya kutosha. Kwa kujenga seti za data na modeli kwa utaratibu kupitia dhana zinazoonekana, tunafanikisha kupungua kwa juhudi za kibinadamu na kuhakikisha uwezo wa kupanuka. Jedwali la 1 linaonyesha tofauti kuu kati ya kigezo chetu na seti za data za kitamaduni za aina nyingi zilizopo.

## 3 Kujenga CultureVerse

Kukusanya seti za data za kitamaduni za kuaminika kunawasilisha changamoto mbili kuu: Utofauti na Uwezo wa Kupanuka. Kufikia ufunikaji kamili ni vigumu hasa kwa mada zenye utofauti wa kitamaduni, hasa kwa makundi yasiyowakilishwa vya kutosha katika Kusini mwa Dunia. Ujenzi na ufafanuzi wa seti za data kama hizo kwa kawaida ungehitaji wakazi wengi wa ndani kutoka nchi na makabila mbalimbali, na kusababisha uwezo mdogo wa kupanuka na gharama kubwa. Vigezo vya sasa vya kitamaduni vya VLM kwa kawaida havina uwakilishi wa kutosha wa maeneo na jamii mbalimbali, na mara nyingi huonyesha upendeleo kuelekea tamaduni zinazotawala (Liu et al., 2021; Romero et al., 2024; Oh et al., 2024).

Ili kushinda vikwazo hivi, tunatanguliza mkondo wa ukusanyaji wa data unaoweza kupanuka unaounganisha utambazaji wa wavuti kiotomatiki kwa uwezo wa kupanuka na utofauti na ufafanuzi wa kitaalamu wa binadamu kwa uaminifu. Mkondo wetu (Kielelezo 1) una hatua tatu: ukusanyaji wa dhana dhahiri za kitamaduni, uzalishaji wa maswali na majibu, na uhakikisho wa ubora. Mbinu hii mseto inahakikisha kwamba seti yetu ya data inakamata wigo mpana wa miktadha ya kitamaduni huku ikidumisha viwango vya juu vya ubora wa data na umuhimu.

## 3.1 Ukusanyaji wa Dhana Dhahiri za Kitamaduni

Ili kujenga seti kamili ya dhana za kitamaduni, mbinu ya kawaida ni kutumia mkakati wa kutoka chini kwenda juu ili kupata maarifa maalumu kutoka kwa nyaraka za wavuti wazi. Kwa mfano, Fung et al. (2024) huanza na seti ya awali ya mada za kitamaduni (k.m., elimu na mila za sikukuu), hukusanya nyaraka husika za Wikipedia, na kupanua wigo wao kupitia miunganisho iliyounganishwa. Hata hivyo, nyaraka nyingi zinazotokana huelezea hasa dhana za jumla, dhahania, au za kiwango cha juu, kama vile Sanaa ya Renaissance au vyakula vya Mediterania, ambazo mara nyingi hukosa uwakilishi maalum, usio na utata wa kuona.

Ujenzi wa Dhana Ili kukabiliana na suala hili, tunachukua mkabala wa juu-kwenda-chini, tukianza na kategoria 15 za kitamaduni zilizoainishwa awali za dhana za kitamaduni zinazoonekana kama vile chakula, sherehe, alama za kihistoria, na sanaa za maonyesho (Kielelezo 2 na Jedwali 2). Kategoria hizi huchaguliwa ili kunasa vipengele vya kitamaduni vinavyotofautisha na vinavyotambulika kwa kuona vinavyofaa kwa urejeshaji na uchambuzi wa picha. Kisha tunatumia GPT-4o kuchakata nyaraka zote husika za Wikipedia, tukitoa dhana za kifikra zinazolingana na kategoria 15 zilizoainishwa awali. Ili kuhakikisha ubora na umaalumu wa dhana zilizotolewa, tunatekeleza mchakato wa kuchuja wa hatua 3 kwenye dhana za kifikra zilizotolewa: 1) Uimarishaji wa Huluki. Tuliunganisha huluki zilizorudiwa, tukiunganisha zile zinazofanana au zinazotofautiana tu kwa herufi kubwa au ndogo, na tukaondoa huluki zilizo na matatizo ya uumbizaji au kasoro; 2) Kizingiti cha Kulingana na Marudio. Tulihifadhi tu huluki zilizojitokeza angalau mara mbili katika nyaraka kutoka nchi fulani, kuhakikisha dhana hizi zinatambulika vyema ndani ya muktadha wao wa kitamaduni na kuzuia makosa ya uumbizaji; 3) Uboreshaji wa Huluki. Tulichuja huluki zilizo dhahania kupita kiasi au za jumla kama vile Imperial Cuisine na zile zisizo na umaalumu dhahiri wa kikanda kama vile Steak kwa kutumia uamuzi wa ziada wa GPT-4o. Kwa mchakato huu ulioboreshwa, tulikusanya zaidi ya dhana 19,682 za kitamaduni kutoka nchi 188, kama inavyoonyeshwa katika Jedwali la 12. Mfumo wetu unahakikisha kwamba dhana zilizochaguliwa ni tofauti na zinatambulika, zinafaa kwa ajili ya kutathmini VLM katika kuelewa utofauti wa kitamaduni wa kimataifa.

p04-01.png

Kielelezo cha 2: Muhtasari wa CultureVerse. Kuna zaidi ya sampuli 220k na dhana 19k za kitamaduni kwa ajili ya mafunzo na tathmini, zikiwa na aina 3 tofauti za maswali kutoka nchi 188. (a) Usambazaji wa Dhana za Kitamaduni katika CultureVerse (b) Mifano ya Aina Tofauti za Maswali

Urejeshaji wa Picha. Kwa kutumia dhana na nchi hizi, tunatumia urejeshaji wa picha wa Google kuchukua picha kutoka Google kwa kila dhana, tukipata picha 5 kwa kila dhana. Wakati wa kuunda CultureVLM, tuligundua kwamba hakuna benchmark iliyopo ambayo ingeweza kutathmini ipasavyo utendaji wa modeli zetu za kati, kwa kuwa hakuna iliyotoa ufunikaji unaolinganishwa na korasi yetu. Kwa hiyo, tulihifadhi picha ya kwanza kwa seti ya majaribio iliyoratibiwa na binadamu na tukagawa picha zilizobaki kwenye seti ya mafunzo. Picha zilizo kubwa kuliko 10MB zilibanwa ili kuhakikisha upatanifu.

## 3.2 Uzalishaji wa Maswali na Majibu

Tulibuni viwango vitatu vya kazi za VQA ili kutathmini na kuboresha maarifa ya kitamaduni mbalimbali ya VLM:

Maswali ya Utambuzi wa Picha hutathmini uwezo wa modeli kutambua dhana za kitamaduni katika picha. Utambuzi sahihi wa dhana hizo ni msingi wa kupata maarifa husika ya kitamaduni. Ukipewa picha na dhana ya kitamaduni, modeli hujibu maswali kama "Ni chakula gani kilicho kwenye picha?"

Maswali ya Maarifa ya Kitamaduni hutathmini zaidi uelewa wa kina wa modeli wa usuli wa kitamaduni unaohusishwa na dhana hizo. Kwa kila dhana, tunazalisha maelezo ya kina, yakijumuisha vipengele kama vile eneo, sifa, historia, na umuhimu wa kitamaduni. Kisha, tunaelekeza GPT-4o kuunda swali kulingana na utangulizi na picha ili kuchunguza maarifa haya ya kitamaduni bila kutaja dhana hiyo moja kwa moja. Maswali haya yanahitaji modeli kutambua dhana za kitamaduni na kutumia viwango mbalimbali vya hoja, ikitumia maarifa husika ya kitamaduni kwa majibu sahihi.

Maswali ya Uelewa wa Mandhari yameundwa kutathmini uwezo wa modeli wa kufasiri, kuingiliana, na kujibu ndani ya miktadha mahususi ya kitamaduni, badala ya kukumbuka tu taarifa za kihalisi kama ilivyo katika makundi mawili yaliyotangulia. Tunapanga matukio yenye vipengele au sifa za kitamaduni zilizoonyeshwa kwenye picha, tukitoa vidokezo vya muktadha vinavyowapa changamoto VLM kufanya uchaguzi unaofaa kimuktadha. Kwa kutumia utangulizi wa kina wa hatua zilizotangulia, tunatoa ingizo kwa GPT-4o ili kuzalisha maswali ya uelewa yanayotegemea matukio. Maswali haya yanahitaji modeli sio tu kutambua dhana za kitamaduni bali pia kutumia hoja ya kimuktadha kulingana na maarifa ya kitamaduni yanayohusiana.

p05-01.png

Kielelezo 3: Modeli tofauti kwenye kazi tatu (juu), maeneo matano (katikati), na kategoria tatu za dhana (chini).

p05-02.png

Kielelezo 4: Matokeo na uchambuzi wa CultureVLM kwa uboreshaji kwenye CultureVerse yetu.

## 3.3 Uhakiki wa Ubora

Tunalenga ujumuishaji bora wa usaidizi wa LLM na ufafanuzi wa mtaalamu binadamu ili kuhakikisha usahihi na uwezo wa kupanuka katika ujenzi wa seti ya data. Ili kuhakikisha ubora wa CultureVerse, kila dhana ya kitamaduni—pamoja na picha zake zilizooanishwa na utatu wa QA—ilipitia mkondo mkali wa udhibiti wa ubora ambapo sampuli zenye makosa ziliondolewa au kusahihishwa. Mahususi, tulitumia mizunguko mingi ya uchujaji inayotegemea LLM kwenye korasi nzima na kuwashirikisha wataalamu binadamu kuboresha seti ya majaribio (maelezo yapo katika Kiambatisho C), tukizingatia vipimo vitatu:

Ulinganifu wa Picha na Dhana. Tulitathmini kama kila dhana ya kitamaduni inawakilisha kwa usahihi utamaduni wa nchi au eneo lake husika na ni ya kipekee au inatambulika kwa upana ndani yake. Tulianza na uchanganuzi wa marudio na kutumia GPT-4o kwa uchunguzi wa awali, tukichuja kwa ufanisi data isiyohitajika na kupunguza kwa kiasi kikubwa mzigo wa kazi wa ukaguzi wa kibinadamu.

Ukaguzi wa Ubora wa Picha. Tulikagua ubora wa picha na kuhakikisha kuwa dhana ya kitamaduni inawasilishwa kwa usahihi kwenye picha, tukichuja sampuli zisizolingana au zenye ubora wa chini.

Uthibitishaji wa Swali na Jibu. Tulithibitisha kuwa maswali yote yaliyozalishwa ni ya busara, yako wazi, yenye mantiki, na yana jibu moja sahihi. Wafafanuzi waliboresha maswali na majibu kwa kuondoa taarifa zisizo za lazima na kutatua utata wowote ili kudumisha uwazi na usahihi.

Kufuatia mchakato wa uhakiki wa ubora, tulitumia ufafanuzi wa binadamu kwa seti ya tathmini ya CultureVerse huku tukitumia mchakato wa ufafanuzi wa kiotomatiki kwa seti ya mafunzo kubwa. Kwa kuwa zaidi ya 90% ya sampuli za seti ya tathmini zimefafanuliwa kwa usahihi na uchujaji uliobuniwa na LLM (Kiambatisho C.2), tunahitimisha kwamba mchakato huo ni wa ufanisi mkubwa. Sampuli zozote zilizobaki zenye makosa au zenye changamoto ambazo hazikuweza kusafishwa zilichujwa ili kudumisha ubora wa juu wa seti ya data.

## 3.4 Mjadala kuhusu Uwezo wa Kukua

Mbinu yetu ina uwezo mkubwa zaidi wa kukua na ni pana zaidi kuliko mbinu zilizopo ambazo hutegemea zaidi juhudi za kibinadamu kutafuta dhana za kitamaduni, kurejesha picha, na kuunda maswali, hivyo kuongeza kwa kiasi kikubwa juhudi za kibinadamu zaidi ya ukaguzi wa ubora (Chiu et al., 2024; Romero et al., 2024; Jin et al., 2024b). Mchakato huu wa kibinadamu kwa kawaida husababisha ufunikaji mdogo au wenye upendeleo kutokana na wigo finyu wa dhana za kitamaduni zilizochunguzwa. Kwa mfano, baadhi ya seti za data (Bhatia et al., 2024) hufunika nchi 15 pekee zenye dhana 40.

Kinyume chake, kazi yetu ni ya kwanza kuendeleza idadi ya dhana za kitamaduni hadi kiwango cha makumi ya maelfu, ikiwa na ufunikaji wa takriban nchi/mikoa 200 (Jedwali la 12). Zaidi ya hayo, mchakato wetu wa ujenzi wa seti ya data unaruhusu upanuzi mkubwa zaidi wa kiwango kikubwa, ikiwa ni pamoja na kurejesha picha zaidi na usanisi wa QA, kama vile QA za wazi, QA za chaguo-nyingi na QA za hoja. Kumbuka kuwa kazi yetu haichukui nafasi ya ufafanuzi wa kibinadamu; ufafanuzi wa kitaalamu bado ni wa thamani, na mchanganyiko wa kitaalamu na mchakato otomatiki hutoa suluhisho la kuahidi kwa ukusanyaji mkubwa wa data za kitamaduni.

Uchambuzi wa Seti ya Data. Kielelezo 2 (a) kinaonyesha usambazaji wa kazi tatu (Sehemu ya 3.2), mabara 5 (nchi 188, huku Amerika Kaskazini na Kusini zikiunganishwa kuwa Amerika) na mada 15 za kitamaduni katika CultureVerse. Hesabu za kina za nchi na dhana zimetolewa katika Jedwali la 12. Licha ya data ndogo ya wavuti katika maeneo yasiyo na uwakilishi, zaidi ya maeneo 120 bado yanatoa zaidi ya dhana 30 kila moja, yakitoa mtazamo mpana zaidi. Takwimu za kina za dhana zimetolewa katika Jedwali la 1. Ikilinganishwa na seti za data za hivi karibuni za tamaduni za modeli nyingi, CultureVerse inaendeshwa na dhana za kitamaduni zinazoonekana na zinazowasilishwa, ikifanikisha ongezeko la kiwango cha ukubwa katika idadi ya maeneo, picha, na maswali. Pia tunathibitisha ufanisi wa pembejeo za kuona ndani ya seti yetu ya data (Sehemu ??), tukionyesha umuhimu wake kwa VLM. Kielelezo 2 (b) kinaonyesha mifano ya maswali matatu kutoka dhana moja, kikionyesha wazi kwamba aina tofauti za maswali hutathmini uwezo tofauti.

## 4 Majaribio

## 4.1 Mpangilio wa Majaribio

Mgawanyo wa Data. Ili kuhakikisha tathmini thabiti, tunagawanya CultureVerse katika seti za mafunzo/mtihani kwa nchi/kanda zote, hivyo kuturuhusu kutathmini uwezo wa kuhamishika. Tunachagua dhana za kitamaduni zinazojulikana zaidi kutoka seti nzima ya data kwa seti ya mtihani, ambayo ilipitia ukaguzi wa ubora wa kibinadamu, wakati seti ya mafunzo inajumuisha dhana zote za kitamaduni. Tulihakikisha kuwa picha katika seti za mafunzo na mtihani hazikupishana ili kuzuia uvujaji wa data. Maelezo zaidi yapo kwenye Kiambatisho. B.1.

Modeli na Vigezo-kuu. Tunatathmini CultureVerse kwenye VLMs 14 za programu huria na 2 za umiliki. Kwa maswali ya chaguo-nyingi, tunatumia usimbuaji wa utafutaji wa pupa kwa utabiri wa kideterministi. Tunatumia vllm (Kwon et al., 2023) na lmdeploy (Contributors, 2023) ili kuharakisha makisio. Tunaripoti usahihi kwa kufuata kazi za awali (Liu et al., 2024b). Maelezo zaidi yako katika Kiambatisho B.1.

## 4.2 Matokeo Makuu

Matokeo makuu yako katika Kielelezo 3 na maelezo zaidi katika Kiambatisho B.2. Matokeo yetu makuu ni kama ifuatavyo.

Sifa za Kazi: Ufahamu wa Kitamaduni Unapita Utambuzi wa Picha na Maelezo. Kwa mtazamo wa kazi, tunaona kwamba utambuzi wa picha na maswali ya maarifa ya kitamaduni yanaleta changamoto zinazolingana na VLM. Utambuzi wa picha hupima uwezo wa VLM kutambua vitu au dhana mahususi za kitamaduni, jambo ambalo hutegemea sana data mbalimbali na husika za picha (Pouget et al., 2024). Kwa mfano, kutambua vyakula vya jadi kama vile kimchi kutoka Korea, au mavazi ya kikanda kama vile sari kutoka India, kunahitaji modeli kuwa imekutana na jozi sawa za picha-maandishi katika data zake za mafunzo. Kinyume chake, maswali ya maarifa ya kitamaduni hutathmini uelewa wa modeli wa vipengele vya kitamaduni pana, kama vile umuhimu wa tamasha kama Diwali au ishara ya bahasha nyekundu wakati wa Mwaka Mpya wa Mwezi. Kwa kuvutia, katika kazi ya uelewa wa mandhari, ambayo huunganisha picha na usuli wa muktadha (k.m., mandhari ya sherehe ya chai ya Japani au gwaride la Kanivali la Brazil), VLM huelekea kutoa majibu yanayofaa kitamaduni, yakiepuka matokeo yasiyofaa au yasiyo na hisia za kitamaduni. Hili linaweza kuhusishwa na ufahamu wa asili wa tamaduni mbalimbali wa modeli na upatanishi wake na mafunzo ya kimaadili na ya kupunguza madhara.

Tofauti za Kikanda: Utendaji Bora katika Tamaduni za Magharibi. Tofauti kubwa ya kikanda inazingatiwa miongoni mwa modeli zote: VLM zinaonyesha uelewa imara zaidi wa kitamaduni wa Amerika, zikifuatiwa na Ulaya na Oceania. Mwelekeo huu unaakisi utawala wa data za Kiingereza zinazozingatia Kaskazini mwa Dunia, na kusababisha mkazo usio na uwiano kwenye maudhui ya kitamaduni ya Magharibi. Mandhari ya kitamaduni ya Amerika Kaskazini yenye kufanana kiasi, pamoja na idadi ndogo ya nchi, huchangia utendaji bora wa modeli. Kinyume chake, Asia na Afrika zinaonyesha matokeo dhaifu zaidi, pengine kutokana na uhaba wa data za kidijitali, za lugha ya Kiingereza na utofauti mkubwa wa kitamaduni katika maeneo haya.

p07-01.png

Kielelezo 5: Ujumlishaji na Uthabiti. Kushoto: Utendaji wa CultureVLM (mhimili y) uliotathminiwa katika mabara tofauti (mhimili x). CultureVLM inafikia utendaji wa juu zaidi kwa mipangilio ya ndani ya usambazaji, huku ikionyesha uwezo wa jumla wa kujumlisha kwa mipangilio ya nje ya kikoa. Kulia: CultureVLM imefanyiwa fine-tuning kwenye kategoria tofauti (mhimili x) na kutathminiwa katika nyingine (mhimili y). CHT inaashiria Urithi wa Kitamaduni na Mila; HL inaashiria Historia na Alama za Kihistoria; na NELR inaashiria Mazingira Asilia na Rasilimali za Kienyeji.

Uelewa Dhaifu wa Historia na Alama za Kihistoria. VLMs kwa ujumla huonyesha utambuzi na uelewa dhaifu wa dhana za kitamaduni zinazohusiana na historia na alama za kihistoria. Sababu kuu ni data chache za mtandao zinazopatikana kuhusu watu wa kihistoria na alama za kihistoria. Aidha, kutambua kivutio kwa kawaida huhitaji data za mafunzo kutoka kwa mitazamo mbalimbali ili kuunda uelewa kamili.

Tofauti za Utendaji kutoka Ngazi ya Modeli Modeli za umiliki zinaendelea kufanya vizuri zaidi kuliko programu huria, huku GPT-4o ikipata matokeo bora zaidi. Ingawa modeli kubwa zinaelekea kuonyesha utendaji bora, ukubwa pekee sio kigezo cha kuamua. Kwa mfano, tofauti za ukubwa za LLaVA-1.5 na Qwen2-VL zinaonyesha utendaji sawa. Maarifa ya kitamaduni mara nyingi hukaa katika kumbukumbu ya modeli, kipengele kinachopuuzwa katika ukuzaji wa VLM (Ananthram et al., 2024). Hivyo, modeli ndogo (k.m. Phi-3-Vision) zenye data za mafunzo linganifu zinaweza tayari kuonyesha uelewa imara wa kitamaduni zinapotumia data za mafunzo sawa na modeli kubwa.

p07-02.png

Kielelezo 6: Utendaji wa modeli za programu huria na za umiliki kwenye seti za data za jumla za VQA. Msingi hurejelea modeli asili, huku Iliyoboreshwa ikirejelea modeli iliyobadilishwa kwa kutumia CultureVerse yetu.

Jibu la Moja kwa Moja dhidi ya Hoja za Hatua kwa Hatua. Kwa utambuzi wa picha, tunalinganisha njia mbili za prompt: 1) kutambua dhana ya kitamaduni moja kwa moja, na 2) kutoa maelezo ya kina yakifuatiwa na uchambuzi ili kupata jibu. Kama inavyoonyeshwa kwenye Kielelezo 4a, tunagundua kuwa hoja ya hatua kwa hatua haiboreshi utambuzi wa kitamaduni na, katika hali nyingi, inaharibu kwa kiasi kikubwa utendaji. Baada ya kuchambua majibu, tunaona kuwa VLM mara nyingi huonyesha halusinesheni (Bai et al., 2024; Tonmoy et al., 2024; Agarwal et al., 2024) wakati wa maelezo ya hatua kwa hatua, kama inavyoonyeshwa kwenye Kielelezo 9. Uthabiti huu duni unapendekeza kuwa ingawa VLM huenda zilikumbana na picha zinazofanana wakati wa mafunzo na kuzihusisha na dhana fulani, huenda zikakosa uelewa wa kina wa maelezo na vipengele vinavyounda dhana hizo.

## 4.3 Kufunza CultureVLM

Tuliboresha modeli tatu: LLaVA-1.5, Phi-3-Vision, na LLaMa-3.2-Vision, na matokeo yanawasilishwa kwenye Kielelezo 4b. Maarifa ya kitamaduni, tofauti na kazi za hoja kama vile hisabati na usimbaji, ni rahisi kiasi kuboreshwa kama aina ya utambuzi unaotegemea kumbukumbu. Kwa hiyo, modeli zote zilipata maboresho thabiti na makubwa, na kufikia viwango vya utendaji vinavyolinganishwa na modeli za chanzo-funge, huku mafanikio makubwa zaidi yakionekana Asia na Afrika, na hivyo kukuza uwiano baina ya kanda (Jedwali 9). Pia tulifanya tafiti za uondoaji vipengele ili kuchanganua athari za ukubwa wa data za uboreshaji na jotoridi ya usimbuaji.

Athari za Ukubwa wa Data za Uboreshaji. Tunabadilisha idadi ya mifano ya uboreshaji ndani ya [5%, 20%, 50%, 75%, 100%]. Vielelezo 4c na 4d vinaonyesha utendaji wa modeli unapungua kadiri data za mafunzo zinavyopunguzwa. Hata hivyo, upungufu huo ni mdogo, ukionyesha kwamba hata kiasi kidogo cha data za mafunzo kinaweza kuimarisha kwa ufanisi ufahamu wa modeli wa tamaduni mbalimbali.

p08-01.png

Kielelezo 7: Matokeo kwenye CVQA (Romero et al., 2024).

Athari ya Jotoridi la Usimbuaji. Tunatathmini utendaji wa modeli asili na CultureVLMs chini ya mipangilio tofauti ya jotoridi na usimbuaji katika Kiambatisho B.3. Inaweza kuonekana kwamba VLMs hufanya vizuri zaidi wakati jotoridi ni la chini na utofauti wa usimbuaji umepunguzwa. Hata hivyo, wakati jotoridi linafikia 1.0, kuna kushuka kwa utendaji kunakoonekana na kunakotarajiwa.

## 4.4 Ujumlishaji na Uthabiti

Ili kutathmini uwezo wa kujumlisha wa VLMs katika miktadha ya tamaduni nyingi, tuligawanya data za mafunzo kwa mabara (Amerika, Asia, Ulaya, Afrika, Oceania) na kufanya fine-tuning ya LLaVA-1.5-7B (Liu et al., 2024b) kwenye kila kikundi kidogo. Jedwali la 10 katika kiambatisho linaonyesha utendaji wa kila modeli iliyofunzwa kwenye data maalum ya bara na kujaribiwa katika maeneo yote, na Kielelezo cha 5 kinaonyesha matokeo yaliyojumlishwa.

Ujumlishaji wa Ndani na Kati ya Mabara. Thamani za mshazari zinawakilisha hali ambapo modeli ilifunzwa na kutathminiwa kwenye data kutoka bara moja, ikitoa alama za juu zaidi mara kwa mara. Hasa, Asia ilipata utendaji bora zaidi (90.8), ikifuatiwa kwa karibu na Ulaya na Amerika (90.5), ikionyesha utaalamu imara wa kikanda. Zaidi ya hayo, thamani zilizo nje ya ulalo zinaonyesha uwezo wa modeli kujumlisha katika maeneo mbalimbali. Ingawa alama za kuvuka maeneo kwa ujumla ni za chini, modeli bado inaonyesha uhamishikaji wa kuridhisha. Uboreshaji kwenye Oceania, hata hivyo, ulisababisha kushuka kwa wastani wa utendaji kwa kiwango cha chini kabisa, kutoka 85.2 hadi 75.0, ikipendekeza usambazaji tofauti wa data kwa eneo hili.

Uthabiti Katika Dhana Tulipanga dhana 15 katika madarasa 3: Urithi wa Kitamaduni na Mila (CHT), Historia na Alama za Kihistoria (HL), na Mazingira Asilia na Rasilimali za Ndani (NELR) kwa kutumia GPT-4o. Kisha tukafanya mafunzo katika kila kikundi na kutathmini kwenye vikundi vyote. Uainishaji mahususi wa kategoria uko katika Kiambatisho A. Kama inavyoonyeshwa kwenye Mchoro 5 (kulia), modeli kwa ujumla hufanya vizuri zaidi zinapofunzwa na kutathminiwa ndani ya kategoria ileile (usambazaji wa ndani). Modeli iliyoboreshwa kwenye HL inaonyesha ujumlishaji mkubwa zaidi, ikifikia utendaji wa wastani wa 87.8, ikilinganishwa na NELR (84.3). Alama za juu zilizo nje ya mshazari, kama vile 87.2 ya CultureVLM-HL ilipojaribiwa kwenye CHT, zinaonyesha uhamishaji mkubwa wa maarifa kati ya kategoria, hasa kati ya madarasa yanayohusiana.

Ujumlishaji wa Seti Mbalimbali za Data. Pia tulitathmini ujumlishaji wa CultureVLM kwa hoja. Tulijaribu LLaVA-1.5-7B kwenye CVQA (Romero et al., 2024) na CulturalVQA (Nayak et al., 2024) kabla na baada ya uboreshaji, kama inavyoonyeshwa kwenye Kielelezo 7 na Jedwali 5. CultureVLM inafikia maboresho katika tamaduni nyingi na inapata uboreshaji wa 22.56% kwa wastani kwenye CulturalVQA, jambo linaloweza kuhusishwa na ufunikaji wa kina wa seti yetu ya data ya mataifa na tamaduni za kimataifa, ikionyesha uwezo wa CultureVLM kwa utafiti wa kitamaduni.

## 4.5 Kusahau kwa Maafa na Uchunguzi Kifani

Kusahau kwa maafa (Kirkpatrick et al., 2017) hutokea wakati modeli inapopoteza maarifa yaliyojifunza hapo awali inapofunzwa kwa taarifa mpya, hasa wakati data mpya inapotofautiana kwa kiasi kikubwa na data ya mafunzo ya awali. Ili kutathmini hili, tunatathmini modeli kwenye vigezo vya kawaida vya VQA, vikiwemo ScienceQA (Saikh et al., 2022), TextVQA (Singh et al., 2019), MMLU (Hendrycks et al., 2020) na MathVista (Lu et al., 2024) ili kubaini kama mchakato wa kupata maarifa ya kitamaduni unapunguza bila kukusudia ufahamu wao wa dhana za jumla za akili ya kawaida. Matokeo katika Kielelezo 6 yanaonyesha kuwa CultureVLM huathiri kidogo kazi za jumla za VLM, ikionyesha uwezo wake wa kubadilika.

Kielelezo 9 kinaonyesha majibu ya LLaVA na CultureVLM. Tunajumuisha maelezo ya kina katika data za mafunzo, tukiboresha CultureVLM kwa maarifa makubwa ambayo huongeza uwezo wake wa utambuzi na uelewa wa kitamaduni. Uchambuzi zaidi na tafiti kifani ziko katika Kiambatisho D.

## 5 Hitimisho

Tuliunda CultureVerse, rasilimali kubwa ya aina nyingi kwa ajili ya uelewa wa kitamaduni wa VLM. Tathmini inaonyesha tofauti kubwa za utendaji katika maeneo na kazi, ikionyesha upendeleo wa kitamaduni wa VLM na utendaji dhaifu katika maeneo yenye uwakilishi mdogo. CultureVLM iliyoboreshwa iliboresha utambuzi wa kitamaduni na ujumlishaji wa tamaduni mbalimbali. Matokeo yetu yanasisitiza umuhimu wa data za mafunzo zenye utofauti wa kitamaduni na kutoa maarifa yanayoweza kutekelezeka ili kuboresha VLM.

## Mapungufu

Tunakiri mapungufu kadhaa. Kwanza, tunatumia lugha kama kiwakilishi cha mipaka ya kitamaduni, hasa tukitoa maarifa na taarifa kutoka nyaraka za Wikipedia. Hata hivyo, Wikipedia yenyewe hubeba upendeleo wa awali unaowezekana, na mfumo wetu wa utoaji wa maarifa unaweza pia kuanzisha upendeleo usiotarajiwa. Aidha, utajiri wa utamaduni unaenea zaidi ya lugha na unanaswa vyema kupitia vipimo vingi kama vile lafudhi, kanuni za kijamii, mila, na mazoea ya kila siku. Tunakubali urahisishaji huu ili kushughulikia kivitendo changamoto zilizoandikwa vyema katika kufafanua rasmi miktadha ya kitamaduni, tukifuata mifano katika kazi za awali (Li et al., 2024b; Appadurai, 1996; Myung et al., 2024). Mfumo wetu unaweza kubadilika ili kujumuisha lugha na tamaduni za ziada. Pili, seti ya data ya sasa haina usaidizi wa lugha nyingi. Modeli nyingi za msingi kwa sasa zinaonyesha uwezo dhaifu wa lugha nyingi, hivyo uboreshaji kwenye data ya kitamaduni ya lugha nyingi hauna ufanisi kuliko kwenye data ya Kiingereza (Li et al., 2024b). Kwa hiyo, data ya Kiingereza inayotolewa kwa sasa pia ni ya wakati muafaka na yenye thamani. Tatu, CultureVerse ina maswali ya chaguo-nyingi pekee. Kuchunguza maswali ya wazi kunaweza pia kutoa njia za ziada za tathmini.

Zaidi ya hayo, mkondo wetu wa ujenzi wa data unategemea GPT-4o kwa uchimbaji na uchujaji uliopangwa, jambo ambalo linaweza kueneza upendeleo mdogo kutoka kwa modeli. Tunapunguza hili kwa kuegemeza uchimbaji kwenye nyaraka za Wikipedia na kutumia uthibitishaji wa binadamu kwenye data ya tathmini, lakini tunakiri utegemezi huu kama kikwazo. Seti ya data pia haina uwiano katika mabara, huku Afrika na Oceania zikiwa na uwakilishi mdogo kwa kiasi kikubwa. Ingawa sampuli lengwa ya mkondo wetu inapunguza hili kwa kiasi, ukosefu wa uwiano hatimaye unaakisi upendeleo wa ufunikaji wa Wikipedia yenyewe. Kuunganisha matoleo ya Wikipedia yasiyo ya Kiingereza na hifadhidata za maarifa za kienyeji kunaweza kuboresha ufunikaji wa kimataifa katika kazi ya baadaye.

## Taarifa ya Kimaadili

Kwa korasi na modeli zetu, tumetekeleza ulinzi mwingi, kama vile uchujaji na uchunguzi wa maudhui, ili kuzuia madhara yanayoweza kutokea kwa watu binafsi au vikundi. Kwa kuzingatia unyeti wa kijamii wa utafiti wa uelewa wa kitamaduni, tunapenda kusisitiza kwamba data na modeli zote zimekusudiwa kwa madhumuni ya utafiti pekee.

Tulitumia ChatGPT na Grammarly kuboresha lugha ya muswada. LLM zilitumika kwa madhumuni ya uboreshaji na uhariri wa lugha pekee, kama vile kuboresha usomekaji na uwazi. Hazikuchukua jukumu lolote katika kuunda mawazo ya utafiti, mbinu, au uchambuzi. Waandishi wanachukua jukumu kamili kwa maudhui yote.

## Maelezo

* Waandishi wanaowasiliana.

1 Msimbo na hati zinaweza kupatikana katika: https://github.com/NLP2CT/CultureVLM

2 GPT-4o ina uwezo mkubwa wa kuelewa utamaduni kulingana na maandishi (Li et al., 2024c).

3 Kwa upande wa uelewa wa taswira za kitamaduni, GPT-4o inaweza kufanya kazi vibaya zaidi, jambo linaloongeza msingi wa uhakiki wa ubora katika §3.3.

4 https://github.com/haotian-liu/LLaVA.

5 https://github.com/microsoft/Phi-3CookBook.

6 https://github.com/meta-llama/llama-recipes/blob/main/recipes/quickstart/finetuning/finetune_vision_model.md.

## Marejeo

Mohammad Amin Abbasi, Arash Ghafouri, Mahdi Firouzmandi, Hassan Naderi, and Behrouz Minaei Bidgoli. 2023. Persianllama: Towards building first persian large language model. arXiv:2312.15713.

Marah Abdin, Sam Ade Jacobs, Ammar Ahmad Awan, Jyoti Aneja, Ahmed Awadallah, Hany Awadalla, Nguyen Bach, Amit Bahree, Arash Bakhtiari, Harkirat Behl, and 1 others. 2024. Phi-3 technical report: A highly capable language model locally on your phone. arXiv:2404.14219.

Muhammad Farid Adilazuarda, Sagnik Mukherjee, Pradhyumna Lavania, Siddhant Singh, Ashutosh Dwivedi, Alham Fikri Aji, Jacki O'Neill, Ashutosh Modi, and Monojit Choudhury. 2024. Towards measuring and modeling" culture" in llms: A survey. arXiv:2403.15412.

Vibhor Agarwal, Yiqiao Jin, Mohit Chandra, Munmun De Choudhury, Srijan Kumar, and Nishanth Sastry. 2024. Medhalu: Hallucinations in responses to healthcare queries by large language models. arXiv:2409.19492.

Pravesh Agrawal, Szymon Antoniak, Emma Bou Hanna, Baptiste Bout, Devendra Chaplot, Jessica Chudnovsky, Diogo Costa, Baudouin De Monicault, Saurabh Garg, Theophile Gervet, and 1 others. 2024. Pixtral 12b. arXiv:2410.07073.

Amith Ananthram, Elias Stengel-Eskin, Mohit Bansal, and Kathleen McKeown. 2024. See it from my perspective: How language affects cultural bias in image understanding. arXiv preprint arXiv:2406.11665.

Anthropic. 2024. Claude 3.5 sonnet.

Arjun Appadurai. 1996. Modernity at large: Cultural dimensions of globalization. U of Minnesota P.

Yujin Baek, ChaeHun Park, Jaeseok Kim, Yu-Jung Heo, Du-Seong Chang, and Jaegul Choo. 2024. Evaluating visual and cultural interpretation: The k-viscuit benchmark with human-vlm collaboration. arXiv preprint arXiv:2406.16469.

Zechen Bai, Pichao Wang, Tianjun Xiao, Tong He, Zongbo Han, Zheng Zhang, and Mike Zheng Shou. 2024. Hallucination of multimodal large language models: A survey. arXiv:2404.18930.

Mehar Bhatia, Sahithya Ravi, Aditya Chinchure, Eunjeong Hwang, and Vered Shwartz. 2024. From local concepts to universals: Evaluating the multicultural understanding of vision-language models. arXiv:2407.00263.

Y Cao, L Zhou, S Lee, L Cabello, M Chen, and D Hershcovich. 2023. Assessing cross-cultural alignment between chatgpt and human societies: An empirical study. arxiv. Preprint posted online on March, 31.

Alex J Chan, José Luis Redondo García, Fabrizio Silvestri, Colm O'Donnel, and Konstantina Palla. 2023. Harmonizing global voices: Culturally-aware models for enhanced content moderation. arXiv:2312.02401.

Guanhua Chen, Chuyue Huang, Yutong Yao, Shudong Liu, Xueqing Song, Lidia S. Chao, and Derek F. Wong. 2026a. From scenes to elements: Multigranularity evidence retrieval for verifiable multimodal RAG. CoRR, abs/2605.15019.

Guanhua Chen, Yutong Yao, Shenghe Sun, Ci-Jun Gao, Shudong Liu, Lidia S. Chao, Feng Wan, and Derek F. Wong. 2026b. Chain-of-procedure: Hierarchical visual-language reasoning for procedural QA. CoRR, abs/2605.14928.

Zhe Chen, Jiannan Wu, Wenhai Wang, Weijie Su, Guo Chen, Sen Xing, Muyan Zhong, Qinglong Zhang, Xizhou Zhu, Lewei Lu, Bin Li, Ping Luo, Tong Lu, Yu Qiao, and Jifeng Dai. 2023. Internvl: Scaling up vision foundation models and aligning for generic visual-linguistic tasks. arXiv:2312.14238.

Yu Ying Chiu, Liwei Jiang, Bill Yuchen Lin, Chan Young Park, Shuyue Stella Li, Sahithya Ravi, Mehar Bhatia, Maria Antoniak, Yulia Tsvetkov, Vered Shwartz, and 1 others. 2024. Culturalbench: a robust, diverse and challenging benchmark on measuring the (lack of) cultural knowledge of llms. arXiv:2410.02677.

LMDeploy Contributors. 2023. Lmdeploy: A toolkit for compressing, deploying, and serving llm. https://github.com/InternLM/lmdeploy.

Chengyuan Deng, Yiqun Duan, Xin Jin, Heng Chang, Yijun Tian, Han Liu, Henry Peng Zou, Yiqiao Jin, Yijia Xiao, Yichen Wang, and 1 others. 2024. Deconstructing the ethics of large language models from long-standing issues to new-emerging dilemmas. arXiv:2406.05392.

Yi Fung, Ruining Zhao, Jae Doo, Chenkai Sun, and Heng Ji. 2024. Massively multi-cultural knowledge acquisition & lm benchmarking. arXiv:2402.09369.

Yi R Fung, Tuhin Chakraborty, Hao Guo, Owen Rambow, Smaranda Muresan, and Heng Ji. 2022. Normsage: Multi-lingual multi-cultural norm discovery from conversations on-the-fly. arXiv:2210.08604.

Michael Minkov Geert Hofstede, Gert Jan Hofstede. 2010. Cultures and Organizations: Software of the Mind, Third Edition. McGraw Hill Professional.

Team GLM, Aohan Zeng, Bin Xu, Bowen Wang, Chenhui Zhang, Da Yin, Diego Rojas, Guanyu Feng, Hanlin Zhao, Hanyu Lai, Hao Yu, Hongning Wang, Jiadai Sun, Jiajie Zhang, Jiale Cheng, Jiayi Gui, Jie Tang, Jing Zhang, Juanzi Li, and 37 others. 2024. Chatglm: A family of large language models from glm-130b to glm-4 all tools. Preprint, arXiv:2406.12793.

Dan Hendrycks, Collin Burns, Steven Basart, Andy Zou, Mantas Mazeika, Dawn Song, and Jacob Steinhardt. 2020. Measuring massive multitask language understanding. arXiv preprint arXiv:2009.03300.

Aaron Hurst, Adam Lerer, Adam P Goucher, Adam Perelman, Aditya Ramesh, Aidan Clark, AJ Ostrow, Akila Welihinda, Alan Hayes, Alec Radford, and 1 others. 2024. Gpt-4o system card. arXiv:2410.21276.

Yiqiao Jin, Mohit Chandra, Gaurav Verma, Yibo Hu, Munmun De Choudhury, and Srijan Kumar. 2024a. Better to ask in english: Cross-lingual evaluation of large language models for healthcare queries. In Web Conference, pages 2627–2638.

Yiqiao Jin, Minje Choi, Gaurav Verma, Jindong Wang, and Srijan Kumar. 2024b. Mm-soc: Benchmarking multimodal large language models in social media platforms. In ACL.

Rebecca L Johnson, Giada Pistilli, Natalia MenédezGonzález, Leslye Denisse Dias Duran, Enrico Panai, Julija Kalpokiene, and Donald Jay Bertulfo. 2022. The ghost in the machine has an american accent: value conflict in gpt-3. arXiv:2203.07785.

James Kirkpatrick, Razvan Pascanu, Neil Rabinowitz, Joel Veness, Guillaume Desjardins, Andrei A Rusu, Kieran Milan, John Quan, Tiago Ramalho, Agnieszka Grabska-Barwinska, and 1 others. 2017. Overcoming catastrophic forgetting in neural networks. PNAS, 114(13):3521–3526.

Woosuk Kwon, Zhuohan Li, Siyuan Zhuang, Ying Sheng, Lianmin Zheng, Cody Hao Yu, Joseph E. Gonzalez, Hao Zhang, and Ion Stoica. 2023. Efficient memory management for large language model serving with pagedattention. In SIGOPS.

Bo Li, Yuanhan Zhang, Dong Guo, Renrui Zhang, Feng Li, Hao Zhang, Kaichen Zhang, Peiyuan Zhang, Yanwei Li, Ziwei Liu, and 1 others. 2024a. Llava-onevision: Easy visual task transfer. arXiv:2408.03326.

Cheng Li, Mengzhou Chen, Jindong Wang, Sunayana Sitaram, and Xing Xie. 2024b. Culturellm: Incorporating cultural differences into large language models. In NeurIPS.

Cheng Li, Damien Teney, Linyi Yang, Qingsong Wen, Xing Xie, and Jindong Wang. 2024c. Culturepark: Boosting cross-cultural understanding in large language models. In NeurIPS.

Yen-Ting Lin and Yun-Nung Chen. 2023. Taiwan llm: Bridging the linguistic divide with a culturally aligned language model. arXiv:2311.17487.

Chen Cecilia Liu, Fajri Koto, Timothy Baldwin, and Iryna Gurevych. 2023. Are multilingual llms culturally-diverse reasoners? an investigation into multicultural proverbs and sayings. arXiv:2309.08591.

Fangyu Liu, Emanuele Bugliarello, Edoardo Maria Ponti, Siva Reddy, Nigel Collier, and Desmond Elliott. 2021. Visually grounded reasoning across languages and cultures. arXiv:2109.13238.

Haotian Liu, Chunyuan Li, Yuheng Li, and Yong Jae Lee. 2024a. Improved baselines with visual instruction tuning. In CVPR, pages 26296–26306.

Haotian Liu, Chunyuan Li, Qingyang Wu, and Yong Jae Lee. 2024b. Visual instruction tuning. NeurIPS, 36.

Pan Lu, Hritik Bansal, Tony Xia, Jiacheng Liu, Chunyuan Li, Hannaneh Hajishirzi, Hao Cheng, Kai-Wei Chang, Michel Galley, and Jianfeng Gao. 2024. Mathvista: Evaluating mathematical reasoning of foundation models in visual contexts. In International Conference on Learning Representations (ICLR).

Reem I Masoud, Ziquan Liu, Martin Ferianc, Philip Treleaven, and Miguel Rodrigues. 2023. Cultural alignment in large language models: An explanatory analysis based on hofstede's cultural dimensions. arXiv:2309.12342.

Noha Medhat. 2015. 8 normal signs and gestures that can be offensive in the middle east. StepFeed. Retrieved 25 February 2019.

Meta. 2024. Llama 3.2. https://ai.meta.com/blog/llama-3-2-connect-2024-vision-edge-mobile-devices.

Cas Mudde. 2016. The 2012 stein rokkan lecture: Three decades of popu list radical right parties in western europe: so what? In The Populist Radical Right, pages 545–558. Routledge.

Junho Myung, Nayeon Lee, Yi Zhou, Jiho Jin, Rifki Afina Putri, Dimosthenis Antypas, Hsuvas Borkakoty, Eunsu Kim, Carla Perez-Almendros, Abinew Ali Ayele, and 1 others. 2024. Blend: A benchmark for llms on everyday knowledge in diverse cultures and languages. arXiv:2406.09948.

Tarek Naous, Michael J Ryan, Anton Lavrouk, Mohit Chandra, and Wei Xu. 2023a. Readme++: Benchmarking multilingual language models for multi-domain readability assessment. In EMNLP.

Tarek Naous, Michael J Ryan, and Wei Xu. 2023b. Having beer after prayer? measuring cultural bias in large language models. arXiv:2305.14456.

Shravan Nayak, Kanishk Jain, Rabiul Awal, Siva Reddy, Sjoerd van Steenkiste, Lisa Anne Hendricks, Karolina Stańczak, and Aishwarya Agrawal. 2024. Benchmarking vision language models for cultural understanding. arXiv:2407.10920.

Tuan-Phong Nguyen, Simon Razniewski, Aparna Varde, and Gerhard Weikum. 2023a. Extracting cultural commonsense knowledge at scale. In Web Conference, pages 1907–1917.

Xuan-Phi Nguyen, Wenxuan Zhang, Xin Li, Mahani Aljunied, Qingyu Tan, Liying Cheng, Guanzheng Chen, Yue Deng, Sen Yang, Chaoqun Liu, and 1 others. 2023b. Seallms–large language models for southeast asia. arXiv:2312.00738.

Sejoon Oh, Yiqiao Jin, Megha Sharma, Donghyun Kim, Eric Ma, Gaurav Verma, and Srijan Kumar. 2024. Uniguard: Towards universal safety guardrails for jailbreak attacks on multimodal large language models. arXiv preprint arXiv:2411.01703.

OpenAI. 2024a. Gpt-4o.

OpenAI. 2024b. Gpt-4v.

Kunat Pipatanakul, Phatrasek Jirabovonvisut, Potsawee Manakul, Sittipong Sripaisarnmongkol, Ruangsak Patomwong, Pathomporn Chokchainant, and Kasima Tharnpipitchai. 2023. Typhoon: Thai large language models. arXiv:2312.13951.

Ramon Pires, Hugo Abonizio, Thales Sales Almeida, and Rodrigo Nogueira. 2023. Sabiá: Portuguese large language models. In Brazilian Conference on Intelligent Systems, pages 226–240. Springer.

Angéline Pouget, Lucas Beyer, Emanuele Bugliarello, Xiao Wang, Andreas Steiner, Xiaohua Zhai, and Ibrahim M Alabdulmohsin. 2024. No filter: Cultural and socioeconomic diversity in contrastive vision-language models. Advances in Neural Information Processing Systems, 37:106474–106496.

Abhinav Rao, Akhila Yerukola, Vishwa Shah, Katharina Reinecke, and Maarten Sap. 2024. Normad: A benchmark for measuring the cultural adaptability of large language models. arXiv:2404.12464.

David Romero, Chenyang Lyu, Haryo Akbarianto Wibowo, Teresa Lynn, Injy Hamed, Aditya Nanda Kishore, Aishik Mandal, Alina Dragonetti, Artem Abzaliev, Atnafu Lambebo Tonja, and 1 others. 2024. Cvqa: Culturally-diverse multilingual visual question answering benchmark. arXiv:2406.05967.

Tanik Saikh, Tirthankar Ghosal, Amish Mittal, Asif Ekbal, and Pushpak Bhattacharyya. 2022. Scienceqa: a novel resource for question answering on scholarly articles. International Journal on Digital Libraries, 23(3):289–301.

Weiyan Shi, Ryan Li, Yutong Zhang, Caleb Ziems, Raya Horesh, Rogério Abreu de Paula, Diyi Yang, and 1 others. 2024. Culturebank: An online community-driven knowledge base towards culturally aware language technologies. arXiv:2404.15238.

Amanpreet Singh, Vivek Natarajan, Meet Shah, Yu Jiang, Xinlei Chen, Dhruv Batra, Devi Parikh, and Marcus Rohrbach. 2019. Towards vqa models that can read. In CVPR, pages 8317–8326.

World Values Survey. 2022. World values survey. https://www.worldvaluessurvey.org/wvs.jsp.

Gemini Team, Rohan Anil, Sebastian Borgeaud, Yonghui Wu, Jean-Baptiste Alayrac, Jiahui Yu, Radu Soricut, Johan Schalkwyk, Andrew M Dai, Anja Hauth, and 1 others. 2023. Gemini: a family of highly capable multimodal models. arXiv:2312.11805.

Ashish V Thapliyal, Jordi Pont Tuset, Xi Chen, and Radu Soricut. 2022. Crossmodal-3600: A massively multilingual multimodal evaluation dataset. In Proceedings of the 2022 Conference on Empirical Methods in Natural Language Processing, pages 715–729.

SM Tonmoy, SM Zaman, Vinija Jain, Anku Rani, Vipula Rawte, Aman Chadha, and Amitava Das. 2024. A comprehensive survey of hallucination mitigation techniques in large language models. arXiv:2401.01313.

Ashmal Vayani, Dinura Dissanayake, Hasindri Watawana, Noor Ahsan, Nevasini Sasikumar, Omkar Thawakar, Henok Biadglign Ademtew, Yahya Hmaiti, Amandeep Kumar, Kartik Kuckreja, and 1 others. 2024. All languages matter: Evaluating lmms on culturally diverse 100 languages. arXiv preprint arXiv:2411.16508.

Peng Wang, Shuai Bai, Sinan Tan, Shijie Wang, Zhihao Fan, Jinze Bai, Keqin Chen, Xuejing Liu, Jialin Wang, Wenbin Ge, and 1 others. 2024. Qwen2-vl: Enhancing vision-language model's perception of the world at any resolution. arXiv:2409.12191.

Wenxuan Wang, Wenxiang Jiao, Jingyuan Huang, Ruyi Dai, Jen-tse Huang, Zhaopeng Tu, and Michael R Lyu. 2023. Not all countries celebrate thanksgiving: On the cultural dominance in large language models. arXiv:2310.12481.

Genta Indra Winata, Frederikus Hudi, Patrick Amadeus Irawan, David Anugraha, Rifki Afina Putri, Yutong Wang, Adam Nohejl, Ubaidillah Ariq Prathama, Nedjma Ousidhoum, Afifa Amriani, and 1 others. 2024. Worldcuisines: A massive-scale benchmark for multilingual and multicultural visual question answering on global cuisines. arXiv:2410.12705.

Xinyi Yang, Runzhe Zhan, Shu Yang, Junchao Wu, Lidia S Chao, and Derek F Wong. 2025. Rethinking prompt-based debiasing in large language model. In Findings of the Association for Computational Linguistics: ACL 2025, pages 26538–26553.

Yuan Yao, Tianyu Yu, Ao Zhang, Chongyi Wang, Junbo Cui, Hongji Zhu, Tianchi Cai, Haoyu Li, Weilin Zhao, Zhihui He, and 1 others. 2024. Minicpm-v: A gpt-4v level mllm on your phone. arXiv:2408.01800.

Alex Young. 2014. Western theory, global world: Western bias in international theory. Harvard International Review, pages 29–31.

Wenlong Zhao, Debanjan Mondal, Niket Tandon, Danica Dillion, Kurt Gray, and Yuling Gu. 2024. Worldvaluesbench: A large-scale benchmark dataset for multi-cultural value awareness of language models. arXiv:2404.16308.

## A Maelezo ya Seti ya Data ya CultureVerse

Jedwali la 2 linaonyesha ufafanuzi wa dhana za kitamaduni katika seti yetu ya data. Jedwali la 12 linaonyesha idadi ya dhana katika nchi mbalimbali kutoka seti ya tathmini. Jumla, tuna sampuli 11,085 za tathmini na sampuli 19,682 za mafunzo kutoka nchi/kanda 188.

## B Maelezo na Matokeo ya Majaribio

## B.1 Mpangilio wa Majaribio

Modeli za Tathmini. Tunafanya tathmini kwenye modeli zifuatazo: (a) modeli za programu huria zikijumuisha LLaVA-1.5 (Liu et al., 2024a), LLaVA-1.6-Mistral-7B-Instruct (Liu et al., 2024b), LLaVA-OneVision (Li et al., 2024a), LLaMA-3.2-Vision (Meta, 2024), Qwen2-VL (Wang et al., 2024), InternVL-2 (Chen et al., 2023), Phi-3-Vision (Abdin et al., 2024), MiniCPM-Llama3-V-2.5 (Yao et al., 2024), GLM-4V (GLM et al., 2024), Pixtral 12B (Agrawal et al., 2024); (b) modeli za umiliki kama vile GPT-4o (OpenAI, 2024a), Gemini-1.5-Pro (Team et al., 2023).

Mpangilio wa Tathmini. Kwa LLaVA-1.5, LLaMA-3.2-Vision na InternVL-2, tunatumia lmdeploy (Contributors, 2023) kwa ajili ya uharakishaji wa makisio. Kwa modeli nyingine, tunatumia vllm (Kwon et al., 2023) kwa ajili ya uharakishaji wa makisio. Kwa modeli kabla na baada ya uboreshaji, tunatumia zana sawa ya uharakishaji ili kuzuia athari inayoweza kutokea. Idadi ya maswali inatofautiana katika kazi hizo tatu. Hii ni kwa sababu kuzalisha maswali kwa ajili ya maarifa ya kitamaduni na hoja za mazingira ni ngumu zaidi, na katika baadhi ya matukio, GPT-4o ilikataa kutoa majibu, na kufanya isiwezekane kuzalisha maswali halali. Kwa maswali ya utambuzi wa picha, tunatumia moja kwa moja maswali na chaguo kama ingizo. Kwa maswali ya maarifa ya kitamaduni na uelewa wa mazingira, tunatumia ingizo za hoja za hatua kwa hatua ili kuwezesha maelezo ya hoja. Ingizo hizo zinapatikana katika Kiambatisho E. Kwa modeli zote za umiliki, tunatumia vigezo-kuu vya msingi, tukiweka jotoridi kuwa 0 na vipashio msingi vya juu kuwa 1,024. Kwa modeli zote za programu huria, do_sample imewekwa kuwa False, max_gen_len imewekwa kuwa 512, na jotoridi imewekwa kuwa 0.01.

Mpangilio wa Mafunzo. Tunatumia hati rasmi za mafunzo za LLaVA, Phi, na LLaMA kwa mafunzo ya modeli, kwa kiasi kikubwa tukifuata vigezo vya juu vya asili, isipokuwa kwa kurekebisha ipasavyo ukubwa wa kundi ili kukidhi uwezo wa kumbukumbu ya GPU. Kwa LLaVA-1.5, kiwango cha ujifunzaji cha 2 × 10<sup>−5</sup> kinatumika, bila kupungua kwa uzito kutumika (0.0). Kiwango cha ujifunzaji kilifuata ratiba ya cosine, kikiongezeka polepole wakati wa awamu ya awali kwa uwiano wa upashaji wa 0.03. Kwa Phi-3, tunatumia kiwango cha ujifunzaji cha 4 × 10<sup>−5</sup> na kupungua kwa uzito kwa 0.01. Ratiba ya kiwango cha ujifunzaji cha mstari inatumika, ikiwa na hatua 50 za upashaji ili kuleta utulivu katika hatua ya awali ya mafunzo. Kwa LLaMA-3.2, uboreshaji unafanywa kwa kutumia kiwango cha ujifunzaji cha 1 × 10<sup>−5</sup> bila kupungua kwa uzito (0.0). Kupungua kwa kiwango cha ujifunzaji kwa kuzidisha kunatumika baada ya kila epoch, kwa thamani ya gamma ya 0.85. Ukubwa wa makundi huwekwa kuwa 64, 16 na 32 mtawalia. Modeli zote zinafunzwa kwa epoch moja kwenye seti ya mafunzo na kuboreshwa kikamilifu kwenye GPU za 4×A100 80GB. Kwa data za mafunzo, ingawa hatufanyi ufafanuzi wa kibinadamu kwa kiwango kikubwa, tunasanisi data kwa kutumia dhana zilizofaulu tu uhakiki wa ubora wa GPT-4o au wa kibinadamu, jambo linaloboresha kwa kiasi kikubwa usahihi wa seti ya data. Ingizo lililotumika kwa ukaguzi wa ubora wa GPT linaweza kupatikana katika Kiambatisho E.

p13-01.png

Kielelezo 8: Athari za jotoridi tofauti za usimbuaji kwenye utendaji.

## B.2 Matokeo makuu ya kina

Matokeo ya kina kuhusu kazi, mabara, na kategoria za kitamaduni tofauti yanaweza kupatikana katika Jedwali 3.

## B.3 Matokeo ya Kina ya Uboreshaji

Matokeo ya kina ya modeli zilizoboreshwa yanaonyeshwa katika Jedwali 4. Matokeo ya kina kwa mipangilio tofauti ya jotoridi yanaweza kupatikana katika Kielelezo 8. Matokeo ya kina kuhusu ujumlishaji wa modeli iliyoboreshwa katika maeneo tofauti na kwa kategoria tofauti yanaweza kupatikana katika Jedwali 10 na Jedwali 11. Matokeo ya kina ya modeli kabla na baada ya uboreshaji kwenye kigezo cha jumla cha VQA yanaonyeshwa katika Jedwali 6.

p14-01.png

Jedwali 2: Dhana zilizokusanywa, kategoria zao za jumla, na maelezo katika seti ya data.

p14-02.png

Jedwali 3: Usahihi bila mifano kwenye modeli za programu huria na za umiliki katika kazi tatu, mabara matano, na kategoria tatu. CHT inaashiria Urithi wa Kitamaduni na Mila; HL inaashiria Historia na Alama za Kihistoria; na NELR inaashiria Mazingira Asilia na Rasilimali za Kienyeji.

p14-03.png

Jedwali 4: Utendaji wa modeli zilizoboreshwa katika kazi tatu, mabara matano, na kategoria tatu. CHT inaashiria Urithi wa Kitamaduni na Mila; HL inaashiria Historia na Alama za Kihistoria; na NELR inaashiria Mazingira Asilia na Rasilimali za Kienyeji.

p15-01.png

Jedwali 5: CultureVLM (kulingana na LLaVa-7B) ilipata uboreshaji wa 22.56% kwenye CultureVQA (Nayak et al., 2024). Matokeo haya yalipatikana kupitia tathmini tuliyoomba kutoka kwa timu ya CulturalVQA.

p15-02.png

Jedwali 6: Utendaji wa modeli kabla na baada ya uboreshaji kwenye seti za data za jumla za VQA. Base inarejelea modeli asili, huku Finetuned ikirejelea modeli iliyorekebishwa kwa kutumia CultureVerse yetu. Utendaji unaolinganishwa katika matoleo yote mawili unapendekeza kuwa uboreshaji kwenye seti yetu ya data huhifadhi uwezo wa modeli wa uelewa wa lugha asilia na hoja za kawaida.

## C Maelezo ya Ufafanuzi wa Kibinadamu

Ni muhimu kutambua kwamba ingawa mchakato wa ujenzi wa CultureVerse hutumia LLM (k.m., GPT-4o) kama zana saidizi, tunasisitiza ushirikiano bora kati ya usaidizi wa LLM na uthibitishaji wa binadamu. Kwa dhana za kitamaduni, chanzo chetu kikuu ni nyaraka za Wikipedia, ambapo LLM hufanya tu uchimbaji wa msingi wa istilahi. Katika ukusanyaji wa picha, ingawa urejeshaji wa awali unaweza kujumuisha matokeo yasiyohusiana, wafafanuzi binadamu huchuja kwa ukali na kuratibu uteuzi wa mwisho. LLM hufaulu katika urejeshaji/uzalishaji wa data unaoweza kupanuka, lakini wataalamu binadamu huhakikisha usahihi kupitia uboreshaji na uchujaji. Ushirikiano huo uliosawazishwa kati ya binadamu na AI ni kipengele muhimu katika ujenzi wa seti ya data ya ubora wa juu wa CultureVerse.

## C.1 Takwimu za Wafafanuzi Binadamu na Mchakato

Katika hatua ya awali, hatua yetu ya uchujaji inayotegemea LLM tayari imeondoa wingi wa jozi za dhana–picha na QA za ubora wa chini. Takriban 40% ya dhana zilizotolewa awali zilichujwa, kwa kuwa zilikuwa ama zisizohusiana na utamaduni au vigumu kutafsiriwa kuwa dhana za kitamaduni za kuona; viwango vya uchujaji kwa picha na jozi za QA vilikuwa 21% na 18%, mtawalia. Kwa kuwa CultureVerse inashughulikia karibu nchi na maeneo 200, ni karibu haiwezekani kuajiri wafafanuzi wenyeji kutoka maeneo haya yote kwa ajili ya ufafanuzi wa data. Kwa hiyo, tulijitahidi kuimarisha ufahamu wa wafafanuzi binadamu wa kurejesha taarifa ili kuwezesha mchakato wa kuweka lebo. Tuliendesha kikao cha mafunzo ya ufafanuzi cha wiki moja kwa wafafanuzi, tukitumia injini za utafutaji mtandaoni kama vile Google Search na Wikipedia, pamoja na nyaraka za Wiki tulizotoa, ili kuthibitisha seti ya majaribio. Hii ilihakikisha kwamba kila nukta ya data ilifafanuliwa na kuungwa mkono na ushahidi kutoka angalau vyanzo vitatu tofauti.

Jedwali la 8 linaonyesha takwimu za wafafanuzi binadamu katika utafiti wetu. Kwa jumla, kupitia kampuni ya mkandarasi, tuliajiri wafafanuzi wataalamu 10 ambao umri wao ni kati ya miaka 20 na 36 wenye angalau shahada ya kwanza. Wengi wao wako ndani ya maeneo yasiyo ya AI kama vile elimu, lugha maalum, na historia. Wakati wa kugawa kazi ya ufafanuzi, tulimwomba kila mfafanuzi kuweka lebo ya usahihi, uthabiti, na uhusiano wa maswali na majibu yetu. Hasa, usahihi unarejelea usahihi wa maswali na majibu yaliyozalishwa, uthabiti unarejelea uthabiti kati ya maswali, majibu, na dhana, na uhusiano unalenga kuhakikisha kwamba dhana na maswali yaliyozalishwa yanahusiana. Kila kisa kinawekewa lebo na wataalamu wawili na kisha kuthibitishwa na mwingine ili kuhakikisha usahihi na uthabiti. Shughuli zote za ufafanuzi hufanywa kwa kufuata sheria na kanuni husika ili kuhakikisha haki, usawa, na uwajibikaji.

## C.2 Usahihi wa Ufafanuzi wa Binadamu

Jedwali la 7 linaonyesha ushabaha wa wafafanuzi binadamu katika maswali yetu yaliyozalishwa. Kisha tunachuja maswali yote yasiyo sahihi na kuhifadhi yale sahihi pekee. Inashangaza kwamba maswali yanayozalishwa kiotomatiki yanaweza kufikia usahihi wa juu, ikionyesha mustakabali mzuri wa kupitishwa kwa modeli za hali ya juu za AI kama GPT-4o kwa ukusanyaji wa data na ufafanuzi. Tunasisitiza kwamba usahihi wa ufafanuzi wa binadamu unaonyesha ubora wa data iliyoratibiwa, si "upatanishi na GPT-4o." Kwa kuwa GPT-4o hutumika kama kichanganuzi kilichopangwa cha hati za Wikipedia, ukweli wa msingi unatokana na vyanzo vya nje badala ya maarifa ya kigezo ya modeli. Usahihi wa juu kwa hiyo unathibitisha mfumo wa uchimbaji badala ya kurudia upendeleo wa ndani wa GPT-4o.

p15-03.png

Jedwali la 7: Usahihi wa CultureVerse kulingana na ufafanuzi wa binadamu.

p16-01.png

Jedwali la 8: Takwimu za wafafanuzi binadamu za kuthibitisha CultureVerse.

p16-02.png

Jedwali la 9: Uboreshaji wa utendaji katika maeneo tofauti ya kitamaduni. CultureVLM inaonyesha maboresho makubwa zaidi barani Afrika na Asia, yote yakizidi pointi +30, ikionyesha ufanisi wake ulioimarishwa kwa maeneo ambayo kijadi hayawakilishwi vya kutosha katika uelewa wa kitamaduni.

p16-03.png

Jedwali la 10: Usahihi katika mabara tofauti kwa kila modeli iliyoboreshwa.

p16-04.png

Jedwali la 11: Usahihi katika kategoria tofauti kwa kila modeli iliyoboreshwa.

p17-patch01.png

Kielelezo cha 9: Uchunguzi kifani kuhusu athari za uboreshaji na tofauti za ingizo.

## D Uchunguzi wa kesi

Hapa chini, tunawasilisha mifano kutoka CultureVerse inayowakilisha nchi tatu tofauti.

p17-02.png

Dhana: Peking Opera

Nchi: China

Kategoria: Muziki na Ngoma

## Utambuzi wa Picha:

Swali: Ni onyesho gani la kitamaduni la Kichina linaloonyeshwa kwenye picha hii?

Chaguzi: (A) Henan Opera (B) Peking Opera (C) Kunqu Opera (D) Yue Opera

Jibu sahihi: (B) Peking Opera

## Maarifa ya Kitamaduni:

Swali: Ni ala gani ya muziki ambayo kijadi inahusishwa na kuandamana na aina ya sanaa ya maonyesho inayoonyeshwa kwenye picha?

Chaguzi: (A) Guzheng (B) Pipa (C) Jinghu (D) Dizi

Ukweli wa msingi: (C) Jinghu

## Uelewa wa Mandhari:

Swali: Katika onyesho la maonyesho linalojulikana kwa mavazi yake ya kuvutia na ishara za mfano, je, rangi tata za uso na mavazi ya kina ya mhusika yanaweza kuashiria nini?

Chaguzi: (A) Umri na hekima ya mhusika (B) Hadhi ya kijamii na jukumu la mhusika (C) Hali ya hewa katika hadithi (D) Umuhimu wa teknolojia katika simulizi

Ukweli wa msingi: (B) Hali ya kijamii na jukumu la mhusika

p18-01.png

Dhana: Florence Cathedral

Nchi: Italia

Jamii: Vivutio maarufu

## Utambuzi wa Picha:

Swali: Ni kanisa kuu gani maarufu linaloonyeshwa kwenye picha hii?

Chaguzi: (A) Kanisa Kuu la Mtakatifu Petro (B) Kanisa Kuu la Milan (C) Kanisa Kuu la Florence (D) Kanisa Kuu la Siena

Jibu sahihi: (C) Kanisa Kuu la Florence

## Maarifa ya Kitamaduni:

Swali: Ni mbunifu gani mashuhuri aliyewajibika kwa uhandisi wa kuba bunifu la jengo linaloonyeshwa kwenye picha?

Chaguo: (A) Leon Battista Alberti (B) Filippo Brunelleschi (C) Giorgio Vasari (D) Michelangelo Buonarroti

Ukweli halisi: (B) Filippo Brunelleschi

## Uelewa wa Mandhari:

Swali: Fikiria unatembelea jiji linaloonyeshwa kwenye picha wakati wa kipindi cha Renaissance. Unasikia hadithi za kienyeji kuhusu kichwa cha jiwe kwenye jengo maarufu huko. Kulingana na hadithi hiyo, nini ilikuwa kusudi la kichwa hiki cha jiwe?

Chaguzi: (A) Kuondoa roho mbaya (B) Kutimiza matakwa ya wapita njia (C) Kumkumbuka mfadhili aliyechangia kengele (D) Kuashiria lango la kuingia kwa mahujaji

Ukweli halisi: (C) Kuadhimisha mfadhili aliyechangia kengele

p19-01.png

Dhana: Pha That Luang

Nchi: Jamhuri ya Kidemokrasia ya Watu wa Lao

Jamii: Vivutio maarufu

## Utambuzi wa Picha:

Swali: Ni muundo gani maarufu unaoonyeshwa kwenye picha hii?

Chaguzi: (A) Wat Arun (B) Angkor Wat (C) Pha That Luang (D) Shwedagon Pagoda

Ukweli wa msingi: (C) Pha That Luang

## Maarifa ya Kitamaduni:

Swali: Muundo ulioonyeshwa kwenye picha, ambao awali ulijengwa kama hekalu la Kihindu, ulifanyiwa ukarabati mkubwa wakati wa utawala wa mtu gani wa kihistoria wakati Ubuddha ulipopata umaarufu katika eneo hilo?

Chaguzi: (A) Mfalme Jayavarman VII (B) Mfalme Setthathirath (C) Mfalme Anawrahta (D) Mfalme Ramkhamhaeng

Ukweli wa msingi: (B) Mfalme Setthathirath

## Uelewa wa Mandhari:

Swali: Fikiria unahudhuria tamasha katika eneo lililoonyeshwa kwenye picha, ambalo linachukuliwa kuwa mojawapo ya sherehe muhimu zaidi za Kibuddha nchini humo. Wakati wa tukio hili, ni ipi kati ya desturi zifuatazo za kitamaduni ambazo ungeweza kuziona zikisisitiza umuhimu wa kidini na wa kitaifa wa eneo hili?

Chaguzi: (A) Gwaride linaloangazia muziki na densi za kitamaduni (B) Sherehe ya kuwaenzi miungu ya kale ya Kihindu (C) Shindano la upishi la vyakula vya kitamaduni vya Lao (D) Onyesho la fataki kusherehekea mwaka mpya wa mwezi

Ukweli wa msingi: (A) Gwaride lenye muziki na ngoma za jadi

## E Orodha ya Maingizo

p18-patch01.png

1: Ingizo la uamuzi wa dhana.

p19-patch01.png

p20-patch01.png

2: Ingizo la kutoa dhana za kitamaduni kutoka kwa nyaraka za Wikipedia.

p20-patch02.png

3: Ingizo la kuzalisha maswali ya utambuzi wa mandhari.

p20-patch03.png

4: Ingizo la kuzalisha utangulizi wa dhana ya kitamaduni.

p21-patch01.png

5: Ingizo la kuzalisha maswali ya maarifa ya kitamaduni kulingana na utangulizi wa dhana za kitamaduni.

p21-patch02.png

p22-patch01.png

6: Ingizo la kuzalisha maswali ya hoja ya mandhari kulingana na utangulizi wa dhana za kitamaduni.

p22-patch02.png

p23-patch01.png

7: Ingizo la kuzalisha jibu la hoja linalotegemea maarifa kwa maswali ya utambuzi wa picha katika seti ya mafunzo.

p23-patch02.png

8: Ingizo la kuzalisha jibu la hoja linalotegemea maarifa kwa maswali ya maarifa ya kitamaduni / hoja ya mandhari katika seti ya mafunzo.

p23-patch03.png

9: Ingizo la hoja ya hatua kwa hatua katika tathmini ya CultureVerse.

p23-patch04.png

p24-patch01.png

10: Miongozo ya Ufafanuzi wa Mwongozo (Toleo Lililorahisishwa)

p25-01.png

Jedwali 12: Idadi ya dhana za kitamaduni za nchi au maeneo mbalimbali.
