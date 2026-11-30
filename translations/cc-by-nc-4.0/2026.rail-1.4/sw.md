> Machine translation (sw) of "Comparing Source Language Selection Strategies for Multi-Source Cross-Lingual Transfer to African Languages" by Tewodros Kederalah Idris, Roald Eiselen, Prasenjit Mitra, https://aclanthology.org/2026.rail-1.4/, licensed Creative Commons Attribution-NonCommercial 4.0 International (https://creativecommons.org/licenses/by-nc/4.0/). Translation by Ernst van Gassen (Arktos AI Lab), made with open models (fix-deepseek-v4-pro, glossary, madlad-7b, qwen3.6-27b, rescue-deepseek-v4-pro); checked against the original by automated review, and sentences with errors were replaced by another open-model translation; not reviewed by a human; changes were made.

## Kulinganisha Mikakati ya Uchaguzi wa Lugha Chanzo kwa Uhamishaji wa Vyanzo Vingi Kati ya Lugha kwa Lugha za Afrika

Tewodros Kederalah Idris, Roald Eiselen, Prasenjit Mitra

**Taasisi**  
Tewodros Kederalah Idris1, Roald Eiselen2, Prasenjit Mitra1  
1Carnegie Mellon University Africa, Kigali, Rwanda  
2Centre for Text Technology, North-West University, Potchefstroom, South Africa  
, , 

## Muhtasari

Ujifunzaji hamishi kati ya lugha huwezesha kujenga mifumo ya NLP kwa lugha zenye rasilimali chache kwa kutumia data kutoka lugha zenye rasilimali nyingi zaidi. Swali muhimu lakini ambalo halijafanyiwa utafiti wa kutosha kwa lugha za Afrika ni: ni lugha zipi chanzo zinapaswa kuchaguliwa kwa uhamishaji wa vyanzo vingi? Tunawasilisha ulinganisho wa kimfumo wa mikakati minne ya uchaguzi wa lugha chanzo: uteuzi nasibu (msingi), umbali wa kijenetiki kulingana na miti ya familia ya lugha, umbali wa kijiografia kulingana na maeneo ya wazungumzaji, na ufanano wa upachikaji kutoka kwa mifano ya lugha nyingi. Tunatathmini mikakati hii kwenye Utambuzi wa Huluki Zilizotajwa, uwekaji lebo wa aina za maneno, na uchambuzi wa hisia katika lugha tano lengwa za Afrika zenye utofauti wa kitipolojia (Hausa, Yoruba, Swahili, Igbo, Kinyarwanda) kwa kutumia mifano mitatu ya lugha nyingi. Tunachunguza zaidi jinsi idadi ya lugha chanzo inavyoathiri utendaji wa uhamishaji. Majaribio yetu yanaonyesha kuwa hakuna mkakati mmoja unaotawala katika kazi zote: umbali wa kijiografia unaongoza kwenye kazi za kuweka tagi za mfuatano huku ufanano wa upachikaji ukiwa na ufanisi zaidi kwa uchambuzi wa hisia, na mikakati yote yenye taarifa inashinda uteuzi nasibu kwa uthabiti.

## Maneno Muhimu

uhamishaji kati ya lugha, uchaguzi wa lugha chanzo, lugha za Afrika, NLP ya lugha nyingi, lugha zenye rasilimali chache

## 1. Utangulizi

Kujenga mifumo ya uchakataji wa lugha asilia kwa lugha zenye rasilimali chache bado ni changamoto kubwa, hasa kwa zaidi ya lugha 2,000 zinazozungumzwa barani Afrika (Eberhard et al., 2024). Lugha hizi zinaonyesha utofauti mkubwa wa kitipolojia katika familia nyingi za lugha (Lugha za Kiniger-Kongo, Afro-Asiatic, Nilo-Saharan, Khoisan), huku lugha nyingi zikiwa na ukaribu mdogo wa kilugha na lugha zenye rasilimali nyingi zaidi (Ogueji et al., 2021; de Vries et al., 2022). Utofauti huu unafanya lugha za Afrika kuwa uwanja bora wa majaribio wa kutathmini mikakati ya uteuzi wa lugha chanzo, kwani uhamishaji mara nyingi unahitaji kuvuka mipaka ya familia ya lugha ambapo vipengele vya kitipolojia vya kawaida vinatoa mwongozo mdogo. Ujifunzaji hamishi kati ya lugha unatoa suluhisho la kuahidi: kutumia data iliyo na lebo kutoka lugha zenye rasilimali nyingi zaidi ili kujenga mifumo kwa lugha zenye data ndogo au zisizo na data ya mafunzo (Pires et al., 2019; Wu and Dredze, 2019). Kazi za hivi karibuni zimeonyesha ufanisi wa miundo ya lugha nyingi iliyofunzwa awali kama vile mBERT (Devlin et al., 2019), XLM-R (Conneau et al., 2020b), na miundo inayolenga Afrika kama AfriBERTa (Ogueji et al., 2021) na AfroXLMR (Alabi et al., 2022) kwa kuhamisha maarifa kati ya lugha. Miundo hii hujifunza uwakilishi usiotegemea lugha unaowezesha uhamishaji hata kati ya lugha zilizo mbali kitipolojia (Conneau et al., 2020a; de Souza et al., 2024).

Ingawa umakini mwingi umelenga kuboresha usanifu wa miundo ya lugha nyingi, swali la msingi la kivitendo bado halijafanyiwa utafiti wa kutosha: ni lugha chanzo zipi watendaji wanapaswa kuchagua kwa uhamishaji kati ya lugha? Swali hili linakuwa muhimu hasa katika mazingira ya uhamishaji wa lugha chanzo nyingi, ambapo kuchanganya data kutoka lugha chanzo nyingi kunaweza kushinda uhamishaji wa lugha chanzo moja (Lim et al., 2024; Ansell et al., 2021). Kwa watendaji wanaofanya kazi na lugha za Afrika, maamuzi ya uteuzi wa lugha chanzo yana athari za moja kwa moja kwa juhudi za ukusanyaji wa data, gharama za ufafanuzi, na utendaji wa mfumo wa matumizi ya mwisho.

Kazi za awali kuhusu uteuzi wa lugha chanzo zimechunguza mikakati mbalimbali. Mbinu za kitipolojia hutumia vipengele vya kiisimu kama vile familia ya lugha, mpangilio wa maneno, na mofolojia (de Vries et al., 2022; Rice et al., 2025), mara nyingi kwa kutumia hifadhidata kama vile URIEL/lang2vec (Littell et al., 2017). Hivi karibuni zaidi, mbinu zenye msingi wa upachikaji zimeonyesha matumaini kwa kukokotoa ufanano moja kwa moja kutoka kwa uwakilishi wa modeli za lugha nyingi (Idris et al., 2026b; Ebrahimi et al., 2025), ingawa ufanisi wake hutofautiana kulingana na kazi na jozi ya lugha (Rice et al., 2025). Mbinu za vyanzo vingi huchanganya data kutoka lugha nyingi (Lim et al., 2024; Ansell et al., 2021), ingawa michanganyiko bora ya lugha chanzo bado haijachunguzwa vya kutosha.

Hata hivyo, utafiti mwingi wa uteuzi wa lugha chanzo umejikita katika lugha za Ulaya na Asia. Kazi za hivi karibuni kuhusu NLP ya Afrika zimeunda modeli maalumu (Ogueji et al., 2021) na vigezo vya upimaji (Adelani et al., 2022; Dione et al., 2023), zikionyesha kuwa uchaguzi wa lugha chanzo unaweza kuboresha utendaji kwa pointi 14 za F1 ikilinganishwa na uhamishaji wa kawaida kutoka Kiingereza (Adelani et al., 2022). Hata hivyo, ulinganishaji wa kimfumo wa mikakati ya uteuzi wa lugha chanzo hasa kwa lugha za Afrika bado haupo. Tafiti zilizopo mara nyingi huhamisha kutoka Kiingereza kwa chaguo-msingi (Thangaraj et al., 2024; Ogundepo et al., 2023), na hivyo kuacha swali wazi iwapo lugha chanzo mbadala au michanganyiko inaweza kuwa na ufanisi zaidi.

Katika makala haya, tunawasilisha ulinganishaji wa kimfumo wa mikakati minne ya uteuzi wa lugha chanzo kwa lugha za Afrika: uteuzi nasibu (msingi), umbali wa kijenetiki kulingana na uhusiano wa familia ya lugha (Littell et al., 2017), umbali wa kijiografia kulingana na maeneo ya wazungumzaji, na ufanano wa upachikaji uliokokotolewa kutoka kwa mifano ya lugha nyingi. Tunatathmini mikakati hii katika kazi tatu (Utambuzi wa Huluki Zilizopewa Majina, uwekaji tagi wa aina za maneno, na uchambuzi wa hisia), lugha lengwa tano zenye utofauti wa kitipolojia (Kihausa, Kiyoruba, Kiswahili, Kiigbo, na Kinyarwanda), na mifano mitatu ya lugha nyingi (AfriBERTa, AfroXLMR, na Serengeti (Adebara et al., 2023)). Tunachunguza zaidi jinsi idadi ya lugha chanzo inavyoathiri utendaji wa uhamishaji.

Michango yetu ni ya aina tatu. Kwanza, tunatoa ulinganishaji wa kwanza wa kimfumo wa mikakati ya uteuzi wa lugha chanzo mahsusi kwa lugha za Afrika, tukitathmini jinsi mbinu za kijenetiki, kijiografia, na zinazotegemea upachikaji zinavyofanya kazi katika hali mbalimbali za kitipolojia. Pili, tunachunguza athari ya idadi ya lugha chanzo katika mipangilio ya zero-shot, tukitoa mwongozo kuhusu ni seti ngapi za data zilizo na maelezo ambazo watendaji wanapaswa kujifunza kutoka kwake wakati hakuna data ya mafunzo ya lugha lengwa inayopatikana. Tatu, tunachambua ufanisi wa mikakati ya uteuzi katika kazi na usanifu tofauti wa mifano, tukifichua kuwa mkakati bora unategemea aina ya kazi, na hivyo kutoa mwongozo unaotekelezeka kwa watendaji wanaounda mifumo ya NLP kwa lugha za Afrika zenye rasilimali chache.

## 2. Kazi Zinazohusiana

## 2.1. Mikakati ya Uchaguzi wa Lugha Chanzo

Uhamishaji wa kati ya lugha unategemea kuchagua lugha chanzo sahihi ili kuongeza uhamishaji wa maarifa. Kazi za awali zimechunguza mikakati mitatu mikuu ya uchaguzi. Umbali wa kijenetiki, unaotegemea uhusiano wa familia ya lugha, umetumika sana kupitia hifadhidata za kitipolojia kama vile URIEL (Littell et al., 2017). Tafiti za kiwango kikubwa zinaonyesha kuwa umbali wa kijenealojia unatabiri kwa uhakika utendaji wa uhamishaji (de Vries et al., 2022; Rice et al., 2025), huku mbinu za kuorodhesha zilizojifunza kama LangRank (Lin et al., 2019) zikijumuisha vipengele vya kijenetiki pamoja na sifa za seti ya data. Umbali wa kijiografia umependekezwa kama mbadala unaonasa mawasiliano ya lugha na ukopaji wa kieneo (Nasir and Mchechesi, 2022; Winata et al., 2022). Nasir na Mchechesi (2022) walionyesha kuwa ukaribu wa kijiografia unaweza kutabiri lugha chanzo bora kwa tafsiri ya lugha za Kiafrika, huku Winata et al. (2022) wakigundua kuwa lugha zinazofanana kijiografia huboresha urekebishaji wa kati ya lugha. Ufanano wa upachikaji, unaokokotolewa moja kwa moja kutoka kwa uwakilishi wa modeli ya lugha nyingi, umeibuka kama mbadala unaotegemea modeli. Lin et al. (2023) walionyesha kuwa ufanano unaotokana na modeli zilizofunzwa awali unashinda vipengele vya kiisimu kwa 1–2% kwenye uhamishaji wa zero-shot, na Ebrahimi et al. (2025) walidhihirisha kuwa upangaji unaotegemea uwakilishi unashinda misingi inayotegemea vipengele kwa pointi 35.56 katika Normalized Discounted Cumulative Gain (NDCG), kipimo cha ubora wa upangaji kinachopima jinsi vipengele vinavyofaa vinavyowekwa karibu na juu ya orodha iliyopangwa (Järvelin and Kekäläinen, 2002).

Kwa lugha za Afrika hasa, Idris et al. (2026b) walitathmini vipimo vya ufanano wa upachikaji kwa ajili ya kutabiri uhamishaji kati ya lugha katika NER, uwekaji tagi wa POS, na uchambuzi wa hisia, kazi zilezile zilizochunguzwa katika kazi hii, wakigundua kwamba pengo la kosini na vipimo vinavyotegemea urejeshaji vinatabiri kwa kiasi mafanikio ya uhamishaji (ρ = 0.4–0.6).

## 2.2. Uhamishaji wa Kati ya Lugha wa Vyanzo Vingi

Kazi za hivi karibuni zinadhihirisha manufaa ya kuchanganya lugha chanzo nyingi. Lim et al. (2024) walionyesha kwamba uhamishaji wa vyanzo vingi unashinda mara kwa mara mbinu za chanzo kimoja na walichunguza idadi bora za lugha chanzo, wakigundua kwamba kuchanganya vyanzo mbalimbali kunasababisha kuongezeka kwa mchanganyiko wa nafasi za upachikaji katika lugha zote. Ansell et al. (2021) walitengeneza MADG, ambayo inazalisha adapta mahususi za lugha kwa kuchanganya taarifa kutoka vyanzo vingi zilizopimwa kwa ufanano wa kitipolojia. Hata hivyo, Lim et al. walilenga lugha za Ulaya na Asia, wakati MAD-G ilitumia mbinu zinazotegemea adapta badala ya uboreshaji modeli wa moja kwa moja. Hakuna utafiti kati ya hizi uliolinganisha kwa utaratibu mikakati ya uteuzi kwa lugha za Afrika au kuchunguza kama matokeo kuhusu idadi bora za vyanzo yanajumlishwa kwa familia za lugha tofauti za kitipolojia.

## 2.3. NLP ya Lugha za Afrika

Jumuiya ya NLP ya Afrika imeunda rasilimali maalum kushughulikia uwakilishi duni wa lugha (Joshi et al., 2020). Vigezo kama vile MasakhaNER (Adelani et al., 2022), MasakhaPOS (Dione et al., 2023), na AfriSenti (Muhammad et al., 2023) huwezesha tathmini ya utaratibu ya uhamishaji kati ya lugha. Mifano ya lugha nyingi kama AfriBERTa (Ogueji et al., 2021), AfroXLMR (Alabi et al., 2022), na Serengeti (Adebara et al., 2023) zimetengenezwa mahsusi kwa Lugha za Afrika. Tafiti zinazotumia rasilimali hizi zinaonyesha kuwa uchaguzi wa lugha chanzo huathiri kwa kiasi kikubwa utendaji, huku Adelani et al. (2022) wakipata maboresho ya pointi 14 za F1 juu ya Kiingereza kwa NER. Hata hivyo, tafiti hizi zilichunguza uteuzi wa chanzo baada ya tukio badala ya kulinganisha kwa utaratibu mikakati ya uteuzi. Kazi yetu inashughulikia pengo hili kwa kutoa ulinganisho wa kwanza unaodhibitiwa wa mikakati ya uteuzi wa kijenetiki, kijiografia, na unaotegemea upachikaji kwa lugha za Afrika katika kazi nyingi, lugha lengwa, na usanifu wa mifano, huku pia tukichunguza jinsi idadi ya lugha chanzo inavyoathiri utendaji wa uhamishaji.

## 3. Mbinu

## 3.1. Mbinu za Uchaguzi wa Lugha ya Chanzo

Tunalinganisha mikakati minne ya kuchagua lugha chanzo katika uhamishaji wa kati ya lugha wenye vyanzo vingi:

Uchaguzi Nasibu. Tunachukua sampuli nasibu za lugha K kutoka kwenye dimbwi la vyanzo linalopatikana, zikifanya kazi kama msingi usio na taarifa. Tunatumia mbegu thabiti ili kuhakikisha uzalishwaji tena, na kufanya msingi huu uwe wa kuamua katika majaribio yote.

Umbali wa Kinasaba. Tunachagua lugha K zenye umbali mdogo zaidi wa kinasaba kwa lengwa, uliokokotolewa kwa kutumia hifadhidata ya kitipolojia ya URIEL (Littell et al., 2017) kupitia lang2vec. Umbali wa kinasaba hunasa uhusiano wa familia ya lugha, huku lugha kutoka familia moja zikiwa na umbali mdogo.

Umbali wa Kijiografia. Tunachagua lugha K zenye umbali mdogo zaidi wa kijiografia kwa lengwa, pia zikikokotolewa kupitia URIEL. Umbali wa kijiografia hunasa ukaribu wa anga kati ya idadi za wazungumzaji, ambao unaweza kuakisi mfanano unaosababishwa na mgusano.

Ufanano wa Upachikaji. Tunachagua lugha K zenye ufanano wa juu zaidi wa upachikaji kwa lengwa. Tunatoa upachikaji wa sentensi uliokusanywa kwa wastani kutoka kwenye tabaka la mwisho la kila modeli kwa kutumia sentensi 2,000 sambamba kutoka FLORES-200 (NLLB Team, 2024). Kisha tunakokotoa alama ya pengo la kosini, inayofafanuliwa kama tofauti kati ya wastani wa ufanano wa kosini wa jozi sahihi za tafsiri na ule wa jozi zisizo sahihi. Kipimo hiki hushughulikia tatizo la anisotropi katika upachikaji wa lugha nyingi, ambapo ufanano ghafi wa kosini hushindwa kutofautisha kati ya lugha kwa sababu upachikaji unakusanyika katika koni nyembamba. Ufanano ghafi wa kosini kati ya upachikaji wa lugha nyingi huelekea kutoa alama za juu kwa usawa katika jozi zote za lugha kutokana na mkusanyiko huu, na kufanya iwe vigumu kutofautisha lugha zilizolingana kikweli na zile zinazofanana kijuujuu tu. Pengo la kosini hushughulikia hili kwa kupima kama modeli inaweza kutofautisha jozi sahihi za tafsiri na zisizo sahihi: kwa jozi ya lugha iliyopangwa vizuri, tafsiri sahihi zinapaswa kupata alama za juu zaidi kuliko upangaji nasibu kati ya lugha, na hivyo kuzalisha pengo kubwa. Pengo dogo linaonyesha kwamba modeli inachukulia upangaji sahihi na usio sahihi kwa namna sawa, ikipendekeza upangaji dhaifu wa kiutendaji bila kujali alama ghafi ya kosini. Tunachagua vyanzo vya K vyenye alama za juu zaidi za pengo la kosini kuhusiana na lengwa. Thamani mahususi za K zilizojaribiwa zimefafanuliwa katika Sehemu ya 3.5.

## 3.2. Kazi na Seti za Data

Tunatathmini kazi tatu za kuweka lebo za mfuatano na uainishaji kutoka mradi wa Masakhane:

Utambuzi wa Huluki Zilizotajwa (NER). Tunatumia MasakhaNER 2.0 (Adelani et al., 2022), ambayo hutoa data ya NER iliyoandikwa kwa mikono kwa Lugha za Afrika 20 zenye aina nne za huluki (PER, ORG, LOC, DATE). Tunaripoti alama za F1 za kiwango cha huluki kufuatia mazoezi ya kawaida.

Uwekaji Tagi wa Aina za Maneno (POS). Tunatumia MasakhaPOS (Dione et al., 2023), ambayo hutoa ufafanuzi wa POS kwa Lugha za Afrika 20 kwa kutumia seti ya tagi za Universal Dependencies. Tunaripoti usahihi wa kiwango cha tokeni kufuatia makubaliano ya Universal Dependencies.

Uchambuzi wa Hisia. Tunatumia AfriSenti (Muhammad et al., 2023), ambayo hutoa twiti zilizodokezwa hisia kwa Lugha za Afrika 14 zenye madarasa matatu (chanya, hasi, upande wowote). Tunaripoti alama ya F1 iliyopimwa ili kuzingatia ukosefu wa usawa wa darasa katika data ya mitandao ya kijamii.

Jedwali la 1 linaonyesha ukubwa wa seti ya mafunzo kwa kila lugha na kazi. Ukubwa wa seti za data hutofautiana kwa kiasi kikubwa kwa NER (sentensi 3,384 hadi 7,825) na hisia (sentensi 1,810 hadi 14,172), huku seti za data za POS zikiwa sawa zaidi (sentensi 693 hadi 893). Kwa NER na POS, dimbwi la chanzo lina lugha 19 kwa kila lengwa. Kwa uchambuzi wa hisia, ni lugha 8 pekee zilizo na data inayopatikana katika AfriSenti, na hivyo kusababisha lugha chanzo 7 watahiniwa kwa kila lengwa.

## 3.3. Modeli

Tunatathmini mifano mitatu ya lugha nyingi iliyoundwa kwa ajili ya lugha za Afrika:

AfroXLMR (Alabi et al., 2022): Mfano wa XLM-R uliobadilishwa kupitia mafunzo ya awali yaliyoendelezwa kwenye data za lugha za Kiafrika.

AfriBERTa (Ogueji et al., 2021): Mfano wa Transformer uliofunzwa awali kutoka mwanzo kwa lugha 11 za Afrika.

Serengeti (Adebara et al., 2023): Mfano wa lugha nyingi unaoshughulikia lugha 517 za Afrika na aina zake za lugha.

## 3.4. Lugha

Tunachagua lugha lengwa tano zenye utofauti wa kitipolojia: Hausa (hau), Yoruba (yor), Swahili (swa), Igbo (ibo), na Kinyarwanda (kin). Hizi zinahusisha familia mbili kuu za lugha: Kiafro-Asia (Hausa) na Lugha za Kiniger-Kongo, huku za mwisho zikijumuisha matawi ya Kibantu (Swahili, Kinyarwanda) na Kivolta-Niger (Yoruba, Igbo). Kwa kila lengwa, dimbwi la chanzo linajumuisha lugha nyingine zote zinazopatikana katika seti za data husika, na hivyo kutoa vyanzo watahiniwa 19 kwa NER na POS, na 7 kwa uchambuzi wa hisia.

p04-01.png

Jedwali la 1: Ukubwa wa seti za mafunzo (sentensi) kwa kila lugha na kazi. †Lugha lengwa. ∗Chanzo pekee (hakitumiki kama lengwa). Vyanzo vya data: MasakhaNER 2.0 (NER), MasakhaPOS (POS), AfriSenti (Hisia).

## 3.5. Muundo wa Majaribio

Awamu ya 1: Ulinganisho wa Mikakati. Tunaweka K = 3 lugha chanzo kufuatia Lim et al. (2024), ambao waligundua hii kuwa na ufanisi kwa uhamishaji wa vyanzo vingi. Kwa kila mchanganyiko wa kazi, modeli, na lugha lengwa, tunachagua vyanzo kwa kutumia kila moja ya mikakati minne, tunafanya uboreshaji modeli kwenye data ya chanzo iliyounganishwa, na kutathmini kwenye seti ya majaribio ya lengwa. Lugha zote tano lengwa zinaonekana katika seti zote tatu za data, na kusababisha kazi 3 × modeli 3 × malengo 5 × mikakati 4 = usanidi 180 wa majaribio.

Awamu ya 2: Idadi Bora ya Vyanzo. Kwa kutumia uteuzi unaotegemea upachikaji (ambao unafikia wastani wa juu zaidi kwa jumla katika Awamu ya 1), tunabadilisha idadi ya lugha chanzo K ∈ {1, 2, 3, 5} ili kuchunguza ikiwa chaguo la K = 3 linajumlishwa kwa lugha za Afrika. Tunajaribu michanganyiko yote ya kazi, modeli, na lugha lengwa kwa kila thamani ya K, na hivyo kutoa kazi 3 × modeli 3 × malengo 5 × thamani 4 za K = 180 za usanidi wa ziada.

p04-02.png

Jedwali 2: Matokeo ya Awamu 1: Utendaji wa wastani kwa mkakati wa uteuzi (K=3). Matokeo bora kwa kila kazi yameandikwa kwa herufi nzito. NER na hisia huripoti F1; POS huripoti Usahihi.

## 3.6. Maelezo ya Mafunzo

Tunaboresha modeli zote kwa mafunzo ya ziada kwa hadi vipindi 10 kwa kutumia kiboreshaji cha AdamW chenye kiwango cha kujifunza 2 × 10^−5, ukubwa wa kundi 16, uozo wa uzani 0.01, na uwiano wa upashaji joto wa awali 0.1. Urefu wa juu wa mfuatano umewekwa kuwa tokeni 256 kwa NER na POS, na tokeni 128 kwa hisia. Tunatumia tathmini ya kiwango cha kipindi na kuchagua kituo bora zaidi kulingana na F1 ya uthibitishaji wa lugha chanzo (au usahihi kwa POS), huku tukidumisha tathmini ya zero-shot kwenye lugha lengwa. Kwa mafunzo ya vyanzo vingi, tunaunganisha data ya mafunzo kutoka lugha chanzo zote zilizochaguliwa bila kufanya sampuli upya, na hivyo kuruhusu tofauti ya asili ya ukubwa wa seti ya data. Tunatumia migawanyo ya kawaida ya mafunzo/uthibitishaji/jaribio inayotolewa na kila kigezo.

## 4. Matokeo

## 4.1. Awamu ya 1: Ulinganishi wa Mikakati

Jedwali la 2 linawasilisha utendaji wa kila mkakati wa uteuzi wa lugha chanzo katika kazi zote tatu, ukiwa wastani wa miundo 3 na lugha lengwa 5 kwa kila kazi.

Matokeo yanaonyesha kwamba hakuna mkakati mmoja wa uteuzi unaotawala katika kazi zote. Umbali wa kijiografia unapata utendaji bora zaidi kwenye NER (.673) na POS (.711), huku uteuzi unaotegemea upachikaji ukiongoza kwenye hisia (.505). Mikakati yote mitatu yenye taarifa inashinda uteuzi wa nasibu, kwa faida ya pointi za asilimia 3–8 katika wastani wa jumla.

Mifumo kadhaa mahususi ya kazi inajitokeza. Kwa kazi mbili za kuweka lebo za mfuatano (NER na POS), umbali wa kijiografia unatoa ishara kali zaidi ya uhamishaji. Hii inaweza kuakisi ukweli kwamba lugha za Afrika zilizo karibu kijiografia zinashiriki vipengele vya kimuundo vinavyohusiana na utabiri wa kiwango cha tokeni, kama vile mifumo sawa ya kimofolojia au mikopo iliyoshirikiwa, hata zinapokuwa za familia tofauti za lugha. Kwa uchambuzi wa hisia, uteuzi unaotegemea upachikaji hutoa utendaji bora zaidi, huku umbali wa kijiografia ukifanya vibaya zaidi (.427), hata chini ya uteuzi nasibu (.451). Tofauti hii huenda inaakisi kutolingana kwa kikoa: ukaribu wa kijiografia hunasa mfanano wa kimuundo unaohusiana na uwekaji lebo wa mfuatano, lakini mifumo ya kujieleza kwa hisia katika mitandao ya kijamii inaweza kutegemea zaidi upatanishi wa kati ya lugha unaonaswa na mfanano wa upachikaji.

p05-01.png

Jedwali la 3: Matokeo ya Awamu ya 1 kwa kila modeli, yaliyokokotolewa wastani katika lugha lengwa tano (K=3). Matokeo bora kwa kila modeli na kazi yameandikwa kwa herufi nzito.

Katika kazi zote, mikakati mitatu yenye taarifa inafanya vizuri zaidi kuliko uteuzi nasibu, ikithibitisha kwamba uteuzi wa lugha chanzo wenye kanuni hutoa manufaa ya maana kwa uhamishaji wa kati ya lugha kwenda lugha za Afrika.

Utendaji kwa Kila Modeli. Jedwali la 3 linaripoti utendaji wa wastani kwa kila modeli kivyake. Viwango vya mikakati vina uwiano kwa kiasi kikubwa katika modeli zote: umbali wa kijiografia unaongoza kwenye NER kwa modeli zote tatu na kwenye POS kwa AfroXLMR na Serengeti, huku mfanano wa upachikaji unaongoza kwenye hisia kwa zote tatu. Hata hivyo, modeli binafsi zinaonyesha tofauti kubwa. AfriBERTa inaonyesha alama za chini kwa kiasi kikubwa chini ya umbali wa kijenetiki kwa NER (wastani .542 dhidi ya .707 kwa AfroXLMR), hasa kwa Kihausa (.382) ambapo vyanzo vilivyochaguliwa (Bambara, Ghomala, Ewe) havishiriki familia wala data ya mafunzo ya awali na lengwa. AfroXLMR inapata alama za juu zaidi kwenye NER na POS, huku Serengeti ikiongoza kidogo kwenye hisia.

Utendaji kwa Kila Lugha. Jedwali la 4 linaonyesha utendaji wa NER ukigawanywa kwa lugha lengwa, ukiwa wastani katika mifano mitatu. Umbali wa kijiografia unapata alama za juu zaidi kwa malengo matatu kati ya matano (Kihausa, Kiigbo, Kinyarwanda). Kwa Kiswahili, umbali wa kijenetiki unafanya vizuri zaidi, ukitambua kwa usahihi jamaa wa Kibantu (Luganda, Chichewa, Kinyarwanda). Kwa Kiyoruba, umbali wa kijenetiki pia unaongoza kwa kutambua Kiigbo kinachohusiana kwa karibu. Matokeo haya yanaonyesha kwamba ufanisi wa kila mkakati unategemea mahusiano ya kitipolojia yanayopatikana katika dimbwi la vyanzo.

Mifumo ya Uteuzi wa Chanzo. Jedwali la 5 linaonyesha lugha chanzo zilizoteuliwa na kila mkakati katika shabaha zote tano. Mikakati hiyo inaonyesha tabia tofauti za uteuzi zinazoakisi dhana zao za kimsingi.

p05-02.png

Jedwali la 4: Alama za F1 za NER kwa lugha lengwa, wastani katika modeli tatu (K=3). Matokeo bora kwa kila lugha yameandikwa kwa herufi nzito.

Umbali wa kijenetiki huchagua kwa kuzingatia uhusiano wa familia ya lugha. Kwa shabaha za Kibantu (Kiswahili, Kinyarwanda), inatambua kwa usahihi jamaa wa Kibantu: Luganda, Chichewa, na shabaha nyingine ya Kibantu (Kinyarwanda kwa Kiswahili, Kiswahili kwa Kinyarwanda). Kwa Kiyoruba, inatambua Kiigbo (zote ni za Volta-Niger). Hata hivyo, kwa Kihausa (Kiafro-Asiatiki), hakuna jamaa wa karibu waliopo katika kundi la vyanzo, na mkakati huo hurejea kwenye lugha za Kiniger-Kongo zenye uhusiano wa mbali.

Umbali wa kijiografia huchagua kulingana na ukaribu wa wazungumzaji. Lengwa za Afrika Mashariki (Swahili, Kinyarwanda) hupokea vyanzo vya Afrika Mashariki (Kinyarwanda/Swahili, Luganda, Luo), huku lengwa za Afrika Magharibi (Hausa, Yoruba, Igbo) zikipokea vyanzo vya Afrika Magharibi vikiwemo Nigerian Pidgin, Ghomala, Yoruba, na Fon. Kwa dhahiri, uteuzi wa kijiografia unaweka Yoruba kama chanzo kwa Hausa na Igbo zote mbili, ukinasa mkusanyiko wa kikanda wa lugha za Kinigeria.

Uteuzi unaotegemea upachikaji unaonyesha muundo tofauti: huchagua mara kwa mara Hausa, Swahili, na lugha za Kibantu za Kusini (Zulu, Xhosa) kwenye lengwa zote, bila kujali ukaribu wa kijenetiki au kijiografia. Kwa dhahiri, modeli zote tatu huchagua vyanzo vinavyofanana licha ya miundo tofauti sana ya mafunzo ya awali: AfriBERTa ilifunzwa awali kwa lugha 11 (bila kujumuisha Kizulu au Kixhosa), AfroXLMR ilibadilishwa kwa lugha 17 (ikijumuisha Kizulu na Kixhosa), na Serengeti inashughulikia lugha 517. Ukweli kwamba AfriBERTa huchagua Kizulu na Kixhosa licha ya kutowahi kufunzwa awali kwa lugha hizo unaonyesha kwamba lugha za Kibantu huunda kundi finyu la kitipolojia katika nafasi ya upachikaji: mara modeli inapojifunza uwakilishi kwa baadhi ya lugha za Kibantu (k.m., Kiswahili, Kinyarwanda), hutengeneza uwakilishi unaopatana vizuri na lugha nyingine za Kibantu hata bila mfichuo wa moja kwa moja. Hii huenda ikaakisi ufanano mkubwa wa kimuundo miongoni mwa lugha za Kibantu, ikijumuisha mifumo ya pamoja ya ngeli, mofolojia ya vitenzi, na msamiati mpana wenye asili moja. Ingawa kiasi cha data ya mafunzo ya awali kinaweza kuimarisha mkusanyiko huu kwa lugha zenye rasilimali nyingi, ushahidi wa AfriBERTa unaonyesha kwamba ufanano wa kitipolojia ndio kichocheo kikuu.

p06-01.png

Jedwali la 5: Lugha chanzo zilizochaguliwa kwa kila mkakati kwa ajili ya NER (K=3).

p06-02.png

Kielelezo cha 1: Utendaji wa uhamishaji dhidi ya idadi ya lugha chanzo (K) kwa kutumia uteuzi unaotegemea upachikaji. NER na POS huboreshwa kimonotoni hadi K=5, huku hisia zikibaki palepale kwenye K=3. Pointi zinaonyesha wastani wa utendaji katika miundo mitatu na lugha lengwa tano; pau za makosa zinaonyesha mkengeuko wa kawaida katika usanidi huu 15.

## 4.2. Awamu ya 2: Idadi Bora ya Vyanzo

Kwa kutumia uteuzi unaotegemea upachikaji (ambao unapata wastani wa juu zaidi katika Awamu ya 1), tunabadilisha idadi ya lugha chanzo ili kubaini K bora. Kielelezo cha 1 kinawasilisha matokeo yaliyokokotolewa wastani katika miundo mitatu na shabaha tano.

Matokeo yanaonyesha kuwa lugha za chanzo nyingi zaidi kwa ujumla huiboresha utendaji wa uhamisho. Kwa NER na POS, utendaji huongezeka kimonotoni kutoka K=1 hadi K=5, huku K=5 ikizidi K=3 kwa asilimia 4.1 na 2.5 za pointi mtawalia. Hii inatofautiana na uchunguzi uliopita kuhusu lugha za Ulaya, ambapo Lim et al. (2024) waliona faida zinazopungua zaidi ya K=3. Uboreshaji unaoendelea na K=5 kwa lugha za Afrika unaweza kuakisi utofauti mkubwa wa kitipolojia katika dimbwi letu la vyanzo, ambapo hata chanzo cha tano bora kinatoa taarifa nyongeza ambazo hazijakamatwa na tatu bora.

Uchambuzi wa hisia unaonyesha tabia tofauti, huku utendaji ukitulia katika K=3. Hii inaweza kuakisi dimbwi dogo la vyanzo kwa hisia (lugha 8 dhidi ya 19 kwa NER/POS) au kutolingana kwa kikoa kati ya data ya hisia inayotokana na Twitter na sentensi za FLORES-200 za kikoa cha habari zilizotumika kukokotoa ufanano wa upachikaji.

## 4.3. Uchambuzi

Kwa nini umbali wa kijiografia unafanya vizuri kwenye uwekaji lebo wa mfuatano? Utendaji imara wa umbali wa kijiografia kwenye NER na POS unapendekeza kwamba ukaribu wa kikanda unanasa vipengele muhimu vya kiisimu kwa kazi za kiwango cha tokeni. Lugha za Afrika zilizo karibu kijiografia mara nyingi hushiriki ukopaji wa kileksika, mikakati sawa ya kimofolojia, na kaida zinazopishana za huluki zilizotajwa kutokana na miktadha ya pamoja ya kitamaduni na kisiasa. Kwa mfano, uteuzi wa kijiografia unaweka Nigerian Pidgin, Ghomala, na Yoruba kama vyanzo vya Hausa, ambazo zote zinashiriki eneo la kiisimu la Afrika Magharibi ambapo mgusano mkubwa wa lugha umezalisha vipengele vinavyokutana katika msamiati, fonolojia, na mofosintaksia. Kwa shabaha za Afrika Mashariki, inatambua lugha kutoka Maziwa Makuu na maeneo ya pwani ya Afrika Mashariki, ambapo lugha za Kibantu zimepitia muunganiko unaosababishwa na mgusano tofauti na jamaa zao za Kibantu cha Kusini. Hii pia inasaidia kueleza kwa nini umbali wa kijiografia unashinda ufanano wa upachikaji kwenye uwekaji lebo wa mfuatano licha ya kutumia jumla ya data ndogo ya mafunzo (Jedwali 6): uteuzi wa kijiografia unazalisha vyanzo vya kikanda vilivyo tofauti kimuundo, ilhali ufanano wa upachikaji unajikita kwenye kundi la Kibantu, ukitoa ishara ya kimuundo inayojirudia kutoka kwa lugha zinazofanana kitipolojia.

Kwa nini ufanano wa upachikaji unaongoza kwenye hisia? Uteuzi unaotegemea upachikaji unashinda mikakati mingine yote kwenye uchambuzi wa hisia huku ukifanya vizuri kwa kulinganishwa kwenye kazi za kuweka lebo za mfuatano. Kwa hisia, uwakilishi wa mfuatano uliounganishwa unaotumika kwa uainishaji unaweza kunufaika zaidi kutokana na nafasi za upachikaji zilizosawazishwa kuliko kutokana na ufanano wa kimuundo wa kiwango cha tokeni. Ufanano wa upachikaji, unaokokotolewa kutoka sentensi sambamba za FLORES-200, unanasa jinsi lugha mbili zinavyoshiriki nafasi ya uwakilishi ya pamoja katika modeli fulani, jambo ambalo linahusiana moja kwa moja na jinsi vipengele vinavyobeba hisia vinavyohamishwa vizuri. Kinyume chake, ukaribu wa kijiografia na kijenetiki unaweza kuchagua lugha zinazofanana kimuundo ambazo hata hivyo zinaeleza hisia kwa njia tofauti katika kikoa cha mitandao ya kijamii.

Wakati gani umbali wa lugha husaidia? Umbali wa kijenetiki unafaa zaidi wakati lengwa lina jamaa wa karibu katika dimbwi la chanzo. Kwa Kiswahili, umbali wa kijenetiki huchagua lugha nyingine za Kibantu (Luganda, Chichewa, Kinyarwanda) na kufikia kiwango cha juu cha NER F1 (.777). Kwa Kiyoruba, kuchagua Kiigbo (zote ni Volta-Niger) pia kunathibitisha ufanisi. Hata hivyo, kwa Kihausa (Kiafro-Asiatiki), hakuna jamaa wa karibu waliopo kwenye dimbwi la chanzo, na umbali wa kijenetiki hurejea kwa lugha za Kiniger-Kongo zenye uhusiano wa mbali, na hivyo kutoa NER F1 ya chini kabisa (.535) miongoni mwa michanganyiko yote ya mkakati na lengwa.

Tofauti za kazi. Kazi hizo tatu zinaonyesha viwango tofauti vya mikakati, jambo ambalo tunahusisha na tofauti kati ya utabiri wa kiwango cha tokeni na kiwango cha mfuatano. NER na POS ni kazi za kuweka lebo kwenye mfuatano ambapo uwakilishi wa kila tokeni huamua moja kwa moja lebo yake. Kazi hizi hunufaika kutokana na ufanano wa kimuundo unaonaswa na ukaribu wa kijiografia. Uchambuzi wa hisia hutegemea uwakilishi wa mfuatano uliounganishwa kwa ajili ya uainishaji, na hivyo kuufanya uwe nyeti zaidi kwa upatanishi wa nafasi ya upachikaji kwa ujumla kuliko kwa vipengele vya kimuundo vya kiwango cha tokeni. Tofauti hii inapendekeza kwamba watendaji wanapaswa kuzingatia aina ya kazi wakati wa kuchagua mkakati wa uteuzi.

Uchambuzi wa wingi wa data ya mafunzo. Kwa kuwa lugha chanzo zina ukubwa tofauti wa seti ya data (Jedwali 1), mikakati tofauti hutoa jumla ya data ya mafunzo tofauti. Ili kutathmini kama tofauti za utendaji zinaakisi tu wingi wa data, Jedwali 6 linaripoti wastani wa jumla ya sentensi za mafunzo pamoja na utendaji kwa kila mkakati na kazi. Kwa sababu mifano yote mitatu huchagua vyanzo vinavyofanana kwa kila mkakati (umbali wa kijenetiki na kijiografia hautegemei mfano, na ufanano wa upachikaji hutoa viwango sawa katika mifano yote), jumla hizi za data ya mafunzo hutumika kwa usawa kwa mifano yote; utendaji wa kila mfano unaweza kurejelewa kwa mtambuka katika Jedwali 3. Viwango vya wingi wa data havilingani na viwango vya utendaji kwenye kazi zozote kati ya hizo tatu. Kwa NER, umbali wa kijiografia unafikia F1 ya juu zaidi (.673) huku ukitumia wastani mdogo wa data ya mafunzo (sentensi 15,986), ikilinganishwa na 18,378 kwa ufanano wa upachikaji. Katika kiwango cha kila lengwa, mkakati wenye data nyingi zaidi ya mafunzo ndio unaofanya vizuri zaidi katika kisa 1 tu kati ya 5. Kwa POS, mikakati yote hutumia jumla zinazokaribia kufanana (sentensi 2,211 hadi 2,302) kutokana na ukubwa sawa wa seti ya data katika MasakhaPOS, ikitoa kidhibiti asilia cha wingi wa data; umbali wa kijiografia bado unaongoza. Kwa hisia, umbali wa kijiografia hutumia data nyingi zaidi (sentensi 23,320) lakini bado hufanya vibaya zaidi (.427), wakati ufanano wa upachikaji unapata utendaji bora zaidi (.505) kwa jumla ndogo zaidi (20,062). Mifumo hii inaonyesha kwamba tofauti za mikakati zilizozingatiwa zinaonyesha athari halisi za uteuzi wa lugha badala ya vizalia vya wingi wa data.

p07-01.png

Jedwali la 6: Wastani wa jumla ya sentensi za mafunzo (Data) na utendaji (Alama) kwa kila mkakati na kazi. Mkakati wenye utendaji bora zaidi (kwa herufi nzito) hautumii data nyingi zaidi kwa kazi yoyote.

## 5. Hitimisho

Tuliwasilisha ulinganisho wa kimfumo wa mikakati ya uteuzi wa lugha chanzo kwa uhamishaji wa kati ya lugha wa vyanzo vingi kwenda kwa lugha za Afrika. Majaribio yetu katika kazi tatu, lugha lengwa tano, na mifano mitatu ya lugha nyingi yanatoa matokeo kadhaa muhimu.

Kwanza, hakuna mkakati mmoja unaotawala katika kazi zote. Umbali wa kijiografia unapata utendaji bora zaidi kwenye kazi zote mbili za kuweka lebo za mfuatano (NER na POS), wakati ufanano wa upachikaji unaongoza kwenye uchambuzi wa hisia. Utegemezi huu wa kazi haujawahi kurekodiwa kwa lugha za Afrika na unatofautiana na kazi za awali kuhusu lugha za Ulaya zinazopendekeza kwamba mbinu za msingi wa upachikaji hufanya vizuri zaidi kuliko vipimo vya umbali wa kilugha (Lin et al., 2023; Ebrahimi et al., 2025).

Pili, mikakati yote ya uteuzi wenye taarifa inashinda uteuzi nasibu, kwa faida ya pointi za asilimia 3–8 kwa jumla. Hii inathibitisha kwamba uteuzi wa lugha chanzo wenye kanuni unatoa manufaa ya maana bila kujali mkakati gani umechaguliwa, na kwamba mazoea ya kawaida ya kuhamisha kutoka Kiingereza kwa chaguo-msingi yanaacha utendaji mkubwa bila kutumika.

Tatu, lugha za chanzo nyingi kwa ujumla huiboresha utendaji wa uhamisho. Tofauti na matokeo ya awali kuhusu lugha za Ulaya yanayoonyesha faida zinazopungua baada ya K=3 (Lim et al., 2024), tunaona uboreshaji unaoendelea hadi K=5 kwa NER na POS, ikipendekeza kwamba vyanzo mbalimbali kitipolojia vinanufaika na lugha za ziada.

Matokeo haya yana athari za kivitendo kwa wataalamu wanaojenga mifumo ya NLP kwa lugha za Afrika zenye rasilimali chache. Kwa kazi za kiwango cha tokeni kama vile kuweka lebo za NER na POS, umbali wa kijiografia unatoa kigezo rahisi na bora cha uteuzi. Kwa kazi za uainishaji wa kiwango cha mfuatano kama vile uchambuzi wa hisia, wataalamu wanapaswa kukokotoa ufanano wa upachikaji (kwa mfano, kwa kutumia pengo la kosini kwenye sentensi sambamba za FLORES-200) kutoka kwa modeli ya lugha nyingi lengwa. Wakati rasilimali zinaruhusu, kujumuisha lugha chanzo zaidi (K=5) kunatoa matokeo bora kuliko K=3 inayotumiwa kwa kawaida.

## 6. Mapungufu

Utafiti wetu una vikwazo kadhaa. Kwanza, ulinganisho wetu wa mikakati haudhibiti jumla ya wingi wa data ya mafunzo. Kwa kuwa lugha chanzo zina ukubwa tofauti wa seti ya data (Jedwali 1), mikakati tofauti hutoa jumla tofauti ya mifano ya mafunzo. Uchambuzi wetu katika Jedwali 6 unaonyesha kwamba viwango vya wingi wa data havilingani na viwango vya utendaji kwa kazi yoyote, ikionyesha kwamba tofauti zilizozingatiwa si tu mabaki ya wingi wa data. Hata hivyo, ulinganisho uliodhibitiwa kikamilifu unaoshikilia jumla ya data ya mafunzo kuwa thabiti ungetenga kwa uthabiti zaidi athari za mkakati kutoka kwa athari za wingi wa data. Katika kazi sambamba, tunashughulikia hili moja kwa moja kupitia mfumo wenye kikomo cha bajeti unaoshikilia jumla ya data ya mafunzo kuwa thabiti katika mikakati yote, tukigundua kwamba mara wingi wa data unapodhibitiwa, uhamishaji wa vyanzo vingi unasalia kuwa na manufaa makubwa huku tofauti kati ya mikakati mahususi ya ugawaji zikiwa ndogo (Idris et al., 2026a).

Pili, tunaripoti matokeo kutoka kwa mbegu moja ya nasibu kwa ulinganisho wa mikakati ya kijenetiki na kijiografia kutokana na vikwazo vya kompyuta vya GPU. Ingawa mifumo thabiti katika usanidi 15 kwa kila kazi (modeli 3 × shabaha 5) na uchambuzi wa kila modeli katika Jedwali 3 hutoa ushahidi wa kuridhisha, majaribio ya mbegu nyingi yangeimarisha imani. Majaribio yetu ya kubadilisha idadi ya lugha chanzo (Sehemu ya 3.5) na uteuzi unaotegemea upachikaji yote yanajumuisha mbegu nyingi na yanaonyesha mielekeo thabiti.

Tatu, tunatathmini mifano mitatu pekee; ingawa hizi zinawakilisha mikakati mbalimbali ya mafunzo ya awali, matokeo yanaweza kutofautiana kwa usanifu mwingine. Nne, kipimo chetu cha ufanano wa upachikaji kinategemea FLORES-200, ambayo inaweza isinase ufanano mahususi wa kikoa kwa kazi kama uchambuzi wa hisia unaotegemea maandishi ya mitandao ya kijamii.

## 7. Taarifa ya Maadili

Kazi hii inatumia seti za data zinazopatikana kwa umma na mifano iliyofunzwa awali. Hatuoni athari hasi za kijamii kutokana na utafiti huu. Seti zote za data zilizotumika (MasakhaNER 2.0, MasakhaPOS, AfriSenti) ziliundwa kwa idhini ifaayo na mazoea ya ufafanuzi kama ilivyoelezwa katika machapisho yao husika.

## 8. Shukrani

Chapisho hili lilitengenezwa kama sehemu ya Kituo cha Mabadiliko Jumuishi ya Kidijitali ya Afrika (CIDTA), na, Mtandao wa Afretec ambao unasimamiwa na Chuo Kikuu cha Carnegie Mellon Afrika na unapokea msaada wa kifedha kutoka kwa Wakfu wa Mastercard. Maoni yaliyoelezwa katika hati hii ni ya waandishi pekee na si lazima yaakisi yale ya Chuo Kikuu cha Carnegie Mellon au Wakfu wa Mastercard.

## 9. Marejeo

Ife Adebara, AbdelRahim Elmadany, Muhammad Abdul-Mageed, and Alcides Inciarte. 2023. Serengeti: Massively multilingual language models for Africa. In Findings of the Association for Computational Linguistics: ACL 2023, pages 75–94, Toronto, Canada. Association for Computational Linguistics.

David Ifeoluwa Adelani, Graham Neubig, Sebastian Ruder, Shruti Rijhwani, Michael Beukman, Chester Palen-Michel, Constantine Lignos, Jesujoba Oluwadara Alabi, Shamsuddeen Hassan Muhammad, Peter Nabende, Cheikh M. Bamba Dione, Andiswa Bukula, Rooweither Mabuya, Bonaventure F. P. Dossou, Blessing K. Sibanda, Happy Buzaaba, Jonathan Mukiibi, Godson Kalipe, Derguene Mbaye, Amelia Taylor, Fatoumata Kabore, Chris Chinenye Emezue, Anuoluwapo Aremu, Perez Ogayo, Catherine Gitau, Edwin Munkoh-Buabeng, Victoire Memdjokam Koagne, Allahsera Auguste Tapo, Tebogo Macucwa, Vukosi Marivate, Elvis Mboning, Tajuddeen Gwadabe, Tosin P. Adewumi, Orevaoghene Ahia, Joyce Nakatumba-Nabende, Neo Lerato Mokono, Ignatius M Ezeani, Chiamaka Chukwuneke, Mofetoluwa Adeyemi, Gilles Hacheme, Idris Abdulmumin, Odunayo Ogundepo, Oreen Yousuf, Tatiana Moteu Ngoli, and Dietrich Klakow. 2022. Masakhaner 2.0: Africa-centric transfer learning for named entity recognition. In Proceedings of the 2022 Conference on Empirical Methods in Natural Language Processing, pages 4488–4508, Abu Dhabi, United Arab Emirates. Association for Computational Linguistics.

Jesujoba Alabi, Kwabena Amponsah-Kaakyire, David Adelani, and Cristina Brasil. 2022. Adapting pre-trained language models to African languages via multilingual adaptive fine-tuning. In Proceedings of the 29th International Conference on Computational Linguistics, pages 4336–4349, Gyeongju, Republic of Korea. International Committee on Computational Linguistics.

Alan Ansell, Edoardo Maria Ponti, Jonas Pfeiffer, Sebastian Ruder, Goran Glavaš, Ivan Vulić, and Anna Korhonen. 2021. MAD-G: Multilingual adapter generation for efficient cross-lingual transfer. In Findings of the Association for Computational Linguistics: EMNLP 2021, pages 4762–4781, Punta Cana, Dominican Republic. Association for Computational Linguistics.

Alexis Conneau, Kartikay Khandelwal, Naman Goyal, Vishrav Chaudhary, Guillaume Wenzek, Francisco Guzmán, Edouard Grave, Myle Ott, Luke Zettlemoyer, and Veselin Stoyanov. 2020a. Emerging cross-lingual structure in pretrained language models. In Proceedings of the 58th Annual Meeting of the Association for Computational Linguistics, pages 8615–8631, Online. Association for Computational Linguistics.

Alexis Conneau, Kartikay Khandelwal, Naman Goyal, Vishrav Chaudhary, Guillaume Wenzek, Francisco Guzmán, Edouard Grave, Myle Ott, Luke Zettlemoyer, and Veselin Stoyanov. 2020b. Unsupervised cross-lingual representation learning at scale. In Proceedings of the 58th Annual Meeting of the Association for Computational Linguistics, pages 8440–8451, Online. Association for Computational Linguistics.

Leandro Rodrigues de Souza, Thiago Almeida, Roberto A. Lotufo, and Rodrigo Nogueira. 2024. Measuring cross-lingual transfer in bytes. arXiv preprint arXiv:2404.08191.

Wietse de Vries, Martijn Wieling, and Malvina Nissim. 2022. Make the best of cross-lingual transfer: Evidence from POS tagging with over 100 languages. In Proceedings of the 60th Annual Meeting of the Association for Computational Linguistics (Volume 1: Long Papers), pages 7231–7246, Dublin, Ireland. Association for Computational Linguistics.

Jacob Devlin, Ming-Wei Chang, Kenton Lee, and Kristina Toutanova. 2019. BERT: Pre-training of deep bidirectional transformers for language understanding. In Proceedings of the 2019 Conference of the North American Chapter of the Association for Computational Linguistics, pages 4171–4186, Minneapolis, Minnesota. Association for Computational Linguistics.

Cheikh M. Bamba Dione, David Ifeoluwa Adelani, Kathleen Siminyu, Andiswa Bukula, Rooweither Mabuya, Happy Buzaaba, Godson Kalipe, Jonathan Mukiibi, Victoire Auguste Memdjokam Koagne, Blessing K. Sibanda, Tatiana Moteu Ngoli, Tosin Adewumi, Fatoumata Kabore, Chris Chinenye Emezue, Catherine Gitau, Edwin Munkoh-Buabeng, Oreen Yousuf, Tajuddeen Gwadabe, Shamsuddeen Hassan Siminyu, Vukosi Marivate, and Dietrich Klakow. 2023. Masakhapos: Part-of-speech tagging for typologically diverse African languages. In Proceedings of the 2023 Conference on Empirical Methods in Natural Language Processing, pages 11504–11522, Singapore. Association for Computational Linguistics.

David M. Eberhard, Gary F. Simons, and Charles D. Fennig. 2024. Ethnologue: Languages of the world.

Abteen Ebrahimi, Adam Wiemerslage, and Katharina von der Wense. 2025. Model-based ranking of source languages for zero-shot cross-lingual transfer. arXiv preprint arXiv:2510.03202.

Tewodros Kederalah Idris, Roald Eiselen, and Prasenjit Mitra. 2026a. Budget-xfer: Budget-constrained source language selection for cross-lingual transfer to african languages. arXiv preprint arXiv:2603.27651.

Tewodros Kederalah Idris, Prasenjit Mitra, and Roald Eiselen. 2026b. Can embedding similarity predict cross-lingual transfer? a systematic study on african languages.

Kalervo Järvelin and Jaana Kekäläinen. 2002. Cumulated gain-based evaluation of IR techniques. ACM Transactions on Information Systems, 20(4):422–446.

Pratik Joshi, Sebastin Santy, Amar Budhiraja, Kalika Bali, and Monojit Choudhury. 2020. The state and fate of linguistic diversity and inclusion in the NLP world. Proceedings of the 58th Annual Meeting of the Association for Computational Linguistics, pages 6282–6293.

Seong Hoon Lim, Taejun Yun, Jinhyeon Kim, Jihun Choi, and Taeuk Kim. 2024. Analysis of multi-source language training in cross-lingual transfer. In Proceedings of the 18th Conference of the European Chapter of the Association for Computational Linguistics, St. Julian's, Malta. Association for Computational Linguistics.

Peiqin Lin, Chengzhi Hu, Zheyu Zhang, André F. T. Martins, and Hinrich Schütze. 2023. mPLM-sim: Better cross-lingual similarity and transfer in multilingual pretrained language models. In Proceedings of ACL.

Yu-Hsiang Lin, Chian-Yu Chen, Jean Lee, Zirui Li, Yuyan Zhang, Mengzhou Xia, Shruti Rijhwani, Junxian He, Zhisong Zhang, Xuezhe Ma, Antonios Anastasopoulos, Patrick Littell, and Graham Neubig. 2019. Choosing transfer languages for cross-lingual learning. In Proceedings of the 57th Annual Meeting of the Association for Computational Linguistics, pages 3125–3135, Florence, Italy. Association for Computational Linguistics.

Patrick Littell, David Mortensen, Ke Lin, Katherine Kairis, Carlisle Turner, and Lori Levin. 2017. URIEL and lang2vec: Representing languages as typological, geographical, and phylogenetic vectors. In Proceedings of the 15th Conference of the European Chapter of the Association for Computational Linguistics: Volume 2, Short Papers, pages 8–14, Valencia, Spain. Association for Computational Linguistics.

Shamsuddeen Hassan Muhammad, Idris Abdulmumin, Abinew Ali Ayele, Nedjma Ousidhoum, David Ifeoluwa Adelani, Seid Muhie Yimam, Ibrahim Sa'id Ahmad, Meriem Belber, Saif Mohammad, Sebastian Ruder, Oumaima Hourrane, Pavel Brazdil, Alípio Jorge, Felermino Ali, Chester Davis, Salomey Osei, Bello Shehu Bello, Falalu Ibrahim, Tajuddeen Gwadabe, Samuel Rutunda, Tadesse Belay, Wendimu Baye Yamusi, Hailu Bekele, Emran Gebremichael, Nathnaiel Yohannes, and Aster Setotaw. 2023. AfriSenti: A Twitter sentiment analysis benchmark for African languages. In Proceedings of the 2023 Conference on Empirical Methods in Natural Language Processing, pages 5319–5336, Singapore. Association for Computational Linguistics.

Muhammad Umair Nasir and Innocent Amos Mchechesi. 2022. Geographical distance is the new hyperparameter: A case study of finding the optimal pre-trained language for English-isiZulu machine translation. In Proceedings of EMNLP.

NLLB Team. 2024. Scaling neural machine translation to 200 languages. Nature, 630:841–846.

Kelechi Ogueji, Yuxin Zhu, and Jimmy Lin. 2021. Small data? no problem! exploring the viability of pretrained multilingual language models for low-resourced languages. In Proceedings of the 1st Workshop on Multilingual Representation Learning, pages 116–126, Punta Cana, Dominican Republic. Association for Computational Linguistics.

Odunayo Ogundepo, David Ifeoluwa Adelani, Akintunde Oladipo, Dietrich Klakow, and Jimmy Lin. 2023. AfriQA: Cross-lingual open-retrieval question answering for African languages. In Proceedings of the 2023 Conference on Empirical Methods in Natural Language Processing, pages 11867–11882, Singapore. Association for Computational Linguistics.

Telmo Pires, Eva Schlinger, and Dan Garrette. 2019. How multilingual is multilingual BERT? In Proceedings of the 57th Annual Meeting of the Association for Computational Linguistics, pages 4996–5001, Florence, Italy. Association for Computational Linguistics.

Enora Rice, Ali Marashian, Hannah Haynie, Katharina von der Wense, and Alexis Palmer. 2025. Untangling the influence of typology, data and model architecture on ranking transfer languages for cross-lingual pos tagging. arXiv preprint arXiv:2503.19979.

Harish Thangaraj, Ananya Chenat, Jivat Walia, and Vukosi Marivate. 2024. Cross-lingual transfer of multilingual models on low resource African languages. In Proceedings of the 2024 Conference on Empirical Methods in Natural Language Processing. Association for Computational Linguistics.

Genta Indra Winata, Shijie Wu, Mayank Kulkarni, Thamar Solorio, and Daniel Preotiuc-Pietro. 2022. Cross-lingual few-shot learning on unseen languages. In Proceedings of AACL-IJCNLP.

Shijie Wu and Mark Dredze. 2019. Beto, bentz, becas: The surprising cross-lingual effectiveness of BERT. In Proceedings of the 2019 Conference on Empirical Methods in Natural Language Processing, pages 833–844, Hong Kong, China. Association for Computational Linguistics.
