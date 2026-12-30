> Machine translation (sw) of "Automatic Correction of Writing Anomalies in Hausa Texts" by Ahmad Mustapha Wali, Sergiu Nisioi, https://aclanthology.org/2026.acl-long.430/, licensed Creative Commons Attribution 4.0 International (https://creativecommons.org/licenses/by/4.0/). Translation by Ernst van Gassen (Arktos AI Lab), made with open models (fix-deepseek-v4-pro, glossary, madlad-7b, opus-mt, rescue-deepseek-v4-pro); checked against the original by automated review, and sentences with errors were replaced by another open-model translation; not reviewed by a human; changes were made.

## Usahihishaji Kiotomatiki wa Hitilafu za Uandishi katika Maandiko ya Kihausa

Ahmad Mustapha Wali, Sergiu Nisioi

**Taasisi**  
Ahmad Mustapha Wali and Sergiu Nisioi∗  
Human Language Technologies Research Center  
Faculty of Mathematics and Computer Science  
University of Bucharest  
  


## Muhtasari

Maandiko ya Kihausa mara nyingi yana sifa ya hitilafu za uandishi kama vile ubadilishaji wa herufi usio sahihi na makosa ya nafasi, ambayo wakati mwingine huzuia matumizi ya uchakataji wa lugha asilia (NLP). Makala haya yanawasilisha mbinu ya kusahihisha kiotomatiki hitilafu hizo kwa kufanya uboreshaji wa modeli zinazotegemea transfoma. Kwa kutumia korasi iliyokusanywa kutoka vyanzo kadhaa vya umma, tunaunda seti ya data sambamba ya kiwango kikubwa yenye zaidi ya jozi 400,000 za sentensi za Kihausa zenye kelele na safi kwa kuanzisha kelele iliyozalishwa kisintetiki ili kuiga makosa halisi ya uandishi. Zaidi ya hayo, tunaboresha modeli kadhaa za lugha nyingi na za Kiafrika, ikiwemo M2M100, AfriTeVA, NCAIR1/N-ATLaS, UBC-NLP/cheetah-base, na vibadala vingine vya BART na T5 kwa kazi hii ya usahihishaji. Matokeo yetu ya majaribio yanaonyesha kuwa miundo kama vile M2M100 hupata matokeo ya hali ya juu licha ya ukubwa wao mdogo na mafunzo yao ya awali tofauti, na kwamba kusahihisha makosa kunaweza kuwa na athari kubwa katika kuboresha kazi za kufuatia kama vile uainishaji wa maandishi, tafsiri ya mashine, kujibu maswali, na udokezaji wa LLM kwa ujumla. Utafiti huu unatoa mbinu, seti ya data inayopatikana kwa umma, na ulinganisho wa modeli ili kuboresha ubora wa maandiko ya Kihausa, hivyo kuendeleza uwezo wa NLP kwa lugha hiyo na kutoa maarifa yanayoweza kuhamishwa kwa lugha nyingine zenye rasilimali chache.

## 1 Utangulizi

Kihausa (ha, ISO 639-1) ni sehemu ya tawi la Kichadi la familia ya lugha ya Kiafrika-Kiasia na inazungumzwa sana Afrika Magharibi. Lugha hiyo ina mizizi mirefu ya kihistoria na imeunganishwa na lugha nyingine kuu za Kiafrika-Kiasia (kutoka familia za Kisemiti, Kikushi, na Kiberberi) zinazoenea katika maeneo ya Afrika na Asia Magharibi (Newman, 2000). Kama lugha kuu ya kieneo, Kihausa kina wazungumzaji wengi wa takriban watu milioni 80, wanaoishi hasa Afrika Magharibi (Eberhard et al., 2023). Wengi wa wazungumzaji wa Kihausa nchini Nigeria na Niger ni watumiaji wa lugha ya kwanza (Eberhard et al., 2023). Zaidi ya maeneo haya, Kihausa hutumika kama lingua franca katika maeneo ambako si lugha ya asili (Eberhard et al., 2023; Blench, 2012), kikiwa lugha muhimu kwa mawasiliano baina ya makundi na ujumuishaji wa kieneo katika Ukanda wa Kati wa Nigeria, kaskazini mwa Ghana, na Jamhuri ya Benin.

Kuongezeka kwa matumizi ya Kihausa katika mawasiliano ya kidijitali, hasa kwenye mitandao ya kijamii, kumeibua wasiwasi mpya kuhusu tofauti za tahajia na matumizi ya lugha zisizo rasmi (Zakari et al., 2021). Kuenea kwa makosa ya uandishi katika maandiko yanayopatikana kidijitali kunazidisha ukosefu wa data ya ubora wa juu kwa NLP ya Kihausa. Hitilafu hizi zinaweza kutambuliwa kama ama ubadilishaji wa herufi, ambapo herufi fulani za Kihausa (ɓ, ɗ, ƙ, na ƴ) hubadilishwa na konsonanti za Kiingereza Sanifu, au masuala ya nafasi, ambayo yanahusisha uondoaji na uongezaji wa nafasi kati ya maneno. Ingawa hitilafu hizi za uandishi hutatuliwa kwa urahisi na binadamu, zinaleta changamoto kubwa kwa modeli za NLP.

Kwa mfano, sentensi “abincin ba shi da daɗi” (Kiing. chakula si kitamu) kwa kawaida huandikwa kama “abincin bashi da daɗi,” (Kiing. chakula kilichonunuliwa kwa mkopo ni kitamu) mabadiliko katika semantiki ambayo huathiri kabisa maana ya sentensi. Ubadilishanaji wa herufi, kama vile “Wannan ƴa ta ce” (Kiing. huyu ni binti yangu) kuwa “Wannan ya ta ce” (Kiing. huyu ni dada yangu mkubwa), huleta mkanganyiko na kelele kwenye data. Ingawa usanifu wa modeli na mbinu za mafunzo ni muhimu, utendaji wa mifumo ya NLP pia unategemea ubora wa data zoezi (Hedderich et al., 2021). Jambo hili ni muhimu hasa kwa lugha zenye rasilimali chache kama vile Kihausa, ambapo upatikanaji wa data ni mdogo.

Kazi yetu inaziba mapengo kadhaa kwa NLP ya Kihausa, kwanza kwa kujenga seti kubwa ya data sintetiki ya hitilafu za uandishi kwa kutumia kianzio kidogo cha data ya mitandao ya kijamii, pili kwa kujenga seti ya kwanza ya zana za kusahihisha hitilafu za uandishi katika maandiko ya Kihausa kulingana na usanifu wa Transformer (Hedderich et al., 2021; Shode et al., 2023), na tatu kwa kutathmini athari za kusahihisha makosa kama hayo katika kazi zinazofuata. Kwa muhtasari wa michango yetu, tunatoa:

Uchambuzi na uainishaji wa hitilafu za kawaida za uandishi zinazoenea katika maandiko ya kidijitali ya Kihausa.

Seti mpya ya data inayojumuisha zaidi ya sampuli 400,000, iliyoundwa kwa kuzalisha kelele kisintetiki, ikiiga makosa ya kawaida ya uandishi wa Kihausa, na hivyo kuunda jozi sambamba za kelele-safi zinazofaa kwa kazi za kusahihisha maandiko na utafiti mpana wa NLP ya Kihausa.

Tunafunza na kutathmini modeli kadhaa zinazotegemea Transformer kwa ajili ya utambuzi na usahihishaji wa kiotomatiki wa hitilafu hizi za uandishi za Kihausa zilizotambuliwa.

Tunawasilisha tathmini ya kiasi ya maboresho ya ubora wa maandishi yaliyofikiwa na modeli zetu za usahihishaji, yaliyopimwa kwa kutumia vipimo vya kawaida vya tathmini ya maandishi na kutathminiwa kupitia athari zake kwenye kazi zinazofuata.

## 2 Kazi Zinazohusiana

## Changamoto katika Uchakataji wa Lugha yenye Rasilimali Chache

Uhaba wa data ni changamoto kubwa katika NLP ya lugha yenye rasilimali chache, na lugha zenye rasilimali chache zina hasara ya wazi kwa sababu kwa kawaida hazina maandishi ya kidijitali, korasi zilizofafanuliwa, na data sambamba zinazohitajika kwa tafsiri ya mashine (Lusito et al., 2023). Ukosefu huu wa data zoezi unapunguza moja kwa moja uwezo wa modeli ya NLP kujifunza mifumo ya kiisimu na kujumlisha kwa ufanisi, ukipunguza utendaji wa jumla (Hedderich et al., 2021; Haddow et al., 2022). Aidha, viwango vilivyopungua vya ujuzi wa kidijitali, pamoja na mila imara za masimulizi ya mdomo zinazohusishwa na lugha fulani zenye rasilimali chache, vinazuia zaidi uzalishaji wa korasi na uwakilishi wa data hizo (Joshi et al., 2020; Adelani et al., 2025a).

Lugha nyingi zenye rasilimali chache zina mofolojia tata na mifumo changamano ya msamiati, jambo linaloleta changamoto zaidi (Wiemerslage et al., 2022; Oncevay et al., 2022). Hasa, Kihausa ni lugha ambatizi, inayoleta changamoto zisizo za kawaida katika miktadha yenye rasilimali nyingi kama vile Kiingereza au lugha za Kiromania (Nirenburg, 2009; Uwaezuoke and Anachunam, 2023).

Zaidi ya hayo, lugha zenye rasilimali chache zina zana na rasilimali chache zinazoweza kufikiwa, tofauti na lugha zenye rasilimali nyingi, ambazo zina faida kutokana na mifumoikolojia pana ya miundo ya lugha iliyofunzwa awali, maktaba kamili za NLP, na miundombinu inayofikika kwa urahisi, ikiwemo kibodi za kawaida na mbinu za usimbaji. Nyenzo katika lugha zenye rasilimali chache mara nyingi huhitaji watafiti kutenga muda na fedha kwa busara ili kuanzisha zana na rasilimali kutoka mwanzo (Joshi et al., 2020).

Tofauti za tahajia na matumizi ya lugha yasiyo rasmi, hasa katika maandishi ya kidijitali kutoka mazingira yenye rasilimali chache (Nekoto et al., 2020), yanazidisha zaidi changamoto hizi. Kwa hiyo, changamoto hizi mbalimbali huathiri moja kwa moja ufanisi wa kazi za NLP kwa lugha zenye rasilimali chache. Kwa tafsiri ya mashine, kwa mfano, ukosefu wa korasi sambamba husababisha ubora wa tafsiri wa chini ikilinganishwa na jozi za lugha zenye rasilimali nyingi (Imankulova et al., 2019). Vivyo hivyo, ukosefu wa data zilizofafanuliwa na utata wa lugha asilia huzuia shughuli kama vile uwekaji tagi wa aina za maneno, uchanganuzi, na utambuzi wa huluki zenye majina, na hivyo kupunguza ushabaha na uthabiti (Imankulova et al., 2019; Karakanta et al., 2017).

## Uchakataji wa Lugha Asilia wa Kihausa: Hali na Changamoto Mahususi

Zana za NLP kwa Kihausa zimeonyesha ukuaji mkubwa hivi karibuni (Bashir et al., 2017; Abubakar et al., 2019; Akinfaderin, 2020; Rakhmanov and Schlippe, 2022; Parida et al., 2023; Ahmad et al., 2024; Alabi et al., 2025; Sani et al., 2025; Uemura et al., 2026) kutokana kwa sehemu na mfululizo wa hivi karibuni wa Warsha za AfricaNLP (Lignos et al., 2025; Chimoto et al., 2026) na juhudi endelevu za jumuiya ya Masakhane (Adelani et al., 2021; Dione et al., 2023; Muhammad et al., 2025). Licha ya ukuaji wa hivi karibuni wa rasilimali, changamoto bado zipo. Mfumo wa kimofolojia wa Kihausa unatoa matatizo mahususi ya kikompyuta kwa kuchanganya michakato ya kuunganisha na isiyo ya kuunganisha (Crysmann, 2016). Utata huu unaonekana katika mfumo wake wa vitenzi, ambapo unyambulishaji kutoka kwa mzizi mmoja unaweza kuunda maumbo kadhaa yanayohitaji mbinu imara za uchanganuzi wa kimofolojia. Kwa mfano, neno la mzizi "karya" (kuvunja) lina maumbo kadhaa, yakiwemo karyawa (kuvunja), karye (kilichovunjika), kakkarye (kilichovunjika mara kadhaa), kari (kuvunja katika umbo la nomino), karyayye (kitu kilichovunjika(m)) na kadhalika. Mwingiliano wa toni na maana katika Kihausa unaongeza kiwango kingine cha utata ambacho mifumo ya sasa ya NLP wakati mwingine haiwezi kuelewa (Crysmann, 2016; Zakari et al., 2021), kama vile jinsi neno "baba" linavyoweza kumaanisha baba, mama, au rafiki kutegemea na kiimbo kinachotumika.

p03-01.png

Kielelezo 1: Sifa za seti yetu ya data zimerekebishwa ili usambazaji wake wa umbali wa Levenshtein uliorekebishwa ufanane na ule wa seti ya data ya Twitter yenye kelele za kiasili. Mchakato huu unazalisha korasi sambamba ya jozi za sentensi zenye kelele hadi safi. Usambazaji wa Umbali wa Levenshtein Uliorekebishwa kati ya seti ya data ya Twitter na seti ya data yenye kelele iliyozalishwa kisintetiki hurekebishwa kwa vigezo kutoka Jedwali 2.

Modeli zinazotegemea Transformer zimefungua njia mpya kwa NLP ya Kihausa, kwa majaribio yanayotumia modeli za Kiafrika za lugha nyingi (Belay et al., 2025) yakionyesha matumizi yanayowezekana katika utambuzi wa huluki zenye majina na uchambuzi wa hisia, miongoni mwa mengine (Muhammad et al., 2022; Shode et al., 2023; Rakhmanov and Schlippe, 2022). Hata hivyo, kutokana na uwakilishi duni katika data ya mafunzo ya awali, utendaji wao katika Kihausa mara kwa mara unabaki nyuma ya ule wa lugha zenye rasilimali nyingi (Zakari et al., 2021). Mapungufu katika rasilimali za kikompyuta na ukosefu wa data zoezi za ubora wa juu (Salahudeen et al., 2023) huongeza changamoto za uboreshaji wa modeli hizi.

Changamoto hizi za kiufundi zinakuzwa na vikwazo vipana zaidi vya miundombinu na kitaasisi. Ingawa taasisi nyingi za Nigeria na Niger zinatoa kozi za sayansi ya kompyuta na isimu, elimu maalum katika usindikaji wa lugha ya Hausa kikompyuta bado ni nadra (Zakari et al., 2021). Baadhi ya masuala haya yameanza kushughulikiwa na miradi ya ushirikiano ya kimataifa inayoongozwa na jamii hivi karibuni. HausaNLP (Emezue et al., 2023; Ahmad et al., 2025; Hussen et al., 2025) hutoa jukwaa la kuratibu utafiti, kuunda modeli na seti za data, na kushiriki rasilimali miongoni mwa taasisi zinazolenga Kihausa na lugha nyingine za Afrika.

## 3 Ukusanyaji wa Data na Maandalizi

Msingi wa kazi yetu ni korasi kubwa ya Kihausa iliyokusanywa kutoka seti nyingi za data zinazopatikana kwa umma. Seti mahususi za data zilizojumuishwa zinajumuisha Wikipedia ya Kihausa (utambazaji wa data iliyopo), Wikimedia Hausa, na mkusanyiko wa maandishi mengine mbalimbali ya Kihausa. Zaidi ya hayo, maandiko kadhaa ya aina mbalimbali kutoka mradi wa MultiplEYE (Kasperė et al., 2026; Nisioi et al., 2026) yametafsiriwa kwa Kihausa kwa kufuata miongozo rasmi ya mradi (Hollenstein et al., 2026). Maandiko haya yamejumuishwa kama data ya ziada ya nje ya kikoa (OOD), kwa kuwa hayajawahi kuchapishwa mtandaoni hapo awali na yanaweza kutumika kwa ulinganisho wa haki wa modeli. Maandiko hayo ni ya aina nyingi, na yanahusu maandiko mawili ya kishawishi kutoka Programme for International Student Assessment (PISA), maandiko mawili ya kitaasisi (Azimio la Haki za Binadamu na maandiko kutoka Tume ya Ulaya), maandiko saba ya fasihi, na maandiko mawili ya sayansi maarufu. Kwa jumla, tunajumuisha maneno 10,000 ya maandiko yaliyotafsiriwa kwa ubora wa juu katika Kihausa.

Baada ya kuunganisha vyanzo hivi, maandiko husafishwa kwa kuondoa vizalia vya kawaida vya kidijitali kama vile alama za reli, alama za nafasi zisizovunjika ("NBSP"), na mifumo ya manukuu. Maandiko yaliyounganishwa na kusafishwa kisha yaligawanywa katika sentensi. Mchakato huu ulizalisha zaidi ya sentensi 400,000 safi za Kihausa, zilizosambazwa kama ifuatavyo: Hausa Wikipedia (elfu 160), Wikimedia Hausa (elfu 214), Maandiko Mengine (elfu 29). Seti za uthibitishaji na mafunzo kila moja ina sentensi 5000.

Kwa sababu hakuna data inayopatikana kwa urahisi iliyo na maelezo ya makosa kwa Kihausa, tunakabiliwa na tatizo la kuku na yai. Kwa hivyo, makosa mengi ya Kihausa hayapatikani katika vyanzo (nusu-)rasmi kama seti yetu ya data, bali katika maandishi yasiyo rasmi zaidi yaliyochapishwa kwenye mitandao ya kijamii.

Tunatumia seti ya data ya NaijaSenti ya takriban twiti 10,000 za Kihausa (Muhammad et al., 2022, 2023), ambazo kwa kawaida huwa na aina za matatizo tunayotaka kushughulikia. Makosa ya tahajia yanayowezekana hutambuliwa kwanza kwa kutumia mbinu inayotegemea leksika: vipashio msingi visivyopatikana katika orodha ya maneno sanifu ya Kihausa huwekwa alama kama nje-ya-msamiati (OOV). Kwa kila kipashio msingi cha OOV, tunakokotoa ufanano wake na vipashio vya ndani-ya-msamiati kwa kutumia umbali wa Levenshtein uliorekebishwa. Vipashio msingi vyenye urefu zaidi ya herufi mbili huwekwa katika vikapu vinavyotegemea urefu [len(x) −1, len(x) + 1], na ndani ya kila kikapu, umbali wa Levenshtein uliorekebishwa hukokotolewa kwa jozi zote za maneno. Kwa kutumia DBSCAN (eps=0.4, min_samples=2) pamoja na matriki ya umbali iliyokokotolewa awali, makundi ya makosa ya tahajia yanayofanana hutambuliwa huku yakipuuzwa makundi ya kipekee (kelele). Kutokana na matokeo haya, tunakusanya usambazaji wa umbali wa uhariri uliorekebishwa na ukubwa wa makundi, ambao unaonyeshwa kwa histografia kwa seti zote mbili za data (tazama Kielelezo 1). Tunapata usambazaji wa aina za makosa, tukitofautisha kati ya ubadilishaji wa herufi, uwekaji, ufutaji, na makosa ya nafasi. Aina za kelele zilizoletwa zinajumuisha: ubadilishaji usio sahihi wa herufi kwa kubadilisha herufi zenye kulabu maalum za Kihausa (ɓ, ɗ, ƙ, ƴ na herufi zao kubwa) na herufi zao za kawaida za alfabeti ya Kiingereza (b, d, k, y). Makosa ya nafasi ya nasibu na makosa ya kuondoa nafasi, k.m., kuunganisha maneno yaliyokaribiana kwa kuondoa nafasi iliyopo katikati. Ufutaji wa herufi nasibu, urudufishaji wa herufi nasibu, ubadilishaji nasibu wa baadhi ya herufi na herufi nyingine. Ufutaji na uwekaji wa vipande, ukifanya kazi kwenye vipande vya herufi 2 kutoka kwa maneno. Mabadiliko haya hayawezi kutenduliwa kwa mfumo unaotegemea kanuni. Uwezekano wa shughuli hizi huchaguliwa kwa nasibu mwanzoni, kabla ya kuonyeshwa baadaye dhidi ya umbali uliosawazishwa wa seti ya data ya Twitter. Mchakato huo unarudiwa hadi umbali uliosawazishwa wa seti ya data sintetiki ulingane na ule wa seti ya data ya Twitter. Ili kutathmini uaminifu wa kelele iliyozalishwa kisintetiki, mzungumzaji asilia hukagua kwa mikono maudhui yaliyozalishwa katika aina mbalimbali za maandishi kwa njia ya juu juu na isiyo kamili. Uwezekano uliotokana wa makosa haya unaonyeshwa katika Jedwali 1 na hutumika kuzalisha mabadiliko ya kisintetiki kwenye seti ya data asili ili kuakisi hitilafu zinazofanana na za binadamu. Zaidi ya hayo, tunalinganisha usambazaji wa makosa ya uandishi katika seti ya data ya kisintetiki kwa kutumia umbali wa Jensen–Shannon (JS) kati ya usambazaji wa kidiskreti T (twitter) na O (asili), unaofafanuliwa kama

p04-02.png

ambapo M = ½(T + O) na D<sub>KL</sub> inaashiria mkengeuko wa Kullback–Leibler. Umbali wa JS uliokokotolewa wa 0.14 unaonyesha ulinganifu mzuri kati ya usambazaji wa umbali wa kijarabati na wa kisintetiki.

p04-01.png

Jedwali 1: Usanidi wa Kelele katika Kiwango cha Herufi.

## 4 Modeli za Urekebishaji Otomatiki

Kazi ya usahihishaji kiotomatiki inaundwa kama kutafsiri sentensi za Kihausa zenye kelele (mlolongo wa pembejeo) kuwa umbo lake sanifu lililosahihishwa (mlolongo wa lengo). Tunachunguza aina mbalimbali za modeli za Transformer ya lugha nyingi na ya Kiafrika kwa kuzifanyia uboreshaji kwenye seti ya data ya Hausa sambamba yenye kelele na safi iliyozalishwa kisanisi. Tunatumia modeli zifuatazo zilizofunzwa awali ambazo zimeona Kihausa.

M2M100 (Fan et al., 2020) ni modeli ya seq2seq ya lugha nyingi kwa kiwango kikubwa, tunatumia toleo lenye vigezo 418M. Miundo hii imeundwa kwa ajili ya tafsiri nyingi-kwa-nyingi ya lugha nyingi na inaweza kubadilishwa kwa ajili ya kazi za marekebisho ya lugha moja.

AfriTeVA: tunatumia matoleo yote ya "base", "small" na "large" ya AfriTeVA (Jude Ogundepo et al., 2022), modeli ya seq2seq iliyofunzwa awali kwenye seti mbalimbali za lugha za Afrika, ikijumuisha Kihausa;

mT5 (Xue et al., 2021) ni Transformer ya T5 ya lugha nyingi ikijumuisha Kihausa katika lugha zake 101 za mafunzo ya awali.

AfriMBART (Adelani et al., 2022) modeli ya BART ya lugha nyingi (Tang et al., 2020) iliyofunzwa kwa tafsiri ya mashine ya lugha 16 za Afrika

UBC-NLP/cheetah-base (Adebara et al., 2024) modeli ya lugha ya T5 ya lugha nyingi kwa kiwango kikubwa kwa lugha 517 za Afrika na aina za lugha.

NCAIR1/N-ATLaS (Technologies et al., 2025) ni mfano wa lugha nyingi ulioboreshwa unaotegemea Llama-3 8B ulioundwa kusaidia lugha za Afrika, ikiwemo Hausa, Igbo, na Yoruba pamoja na Kiingereza.

p05-01.png

Jedwali la 2: Utendaji wa mifano mbalimbali ya Transformer kwenye seti ya majaribio ya usahihishaji wa maandishi ya Hausa. Mifano yenye utendaji bora zaidi imeangaziwa kwa kijivu. Chini ni bora kwa WER na CER; juu ni bora kwa vingine. M2M100 iliyorekebishwa kwa kazi ya usanifishaji wa maandishi inapata matokeo imara, bora kuliko mifano iliyorekebishwa kwa lugha nyingi kwa ajili ya lugha za Afrika. Mfano pekee ambao ni bora kidogo ni mfano wa 8B uliorekebishwa. GPT-5.1 inafanya vibaya kwa usanifishaji wa maandishi ya Hausa na inalinganishwa na msingi wa kutofanya mabadiliko yoyote kwenye data (safu ya kwanza).

Modeli hizi zinaboreshwa kwa kutumia sentensi za Hausa zenye kelele kama pembejeo na sentensi safi zinazolingana kama matokeo lengwa. Mfano wa N-ATLaS unaboreshwa kikamilifu kwa vipindi viwili kwa kutumia mfumo wa Axolotl (Axolotl maintainers and contributors, 2023) na maagizo ya msingi yaliyonakiliwa neno kwa neno katika Kiambatisho D. Zaidi ya hayo, tunatumia misingi mitatu zaidi: 1. msingi wa kunakili ambao unanakili tu maandishi yenye kelele bila operesheni yoyote; 2. modeli ya mfuatano-kwa-mfuatano inayotegemea LSTM; na 3. GPT-5.1 iliyopewa ingizo mara tatu (tazama Kiambatisho C) kwa vigezo chaguomsingi, wastani wa alama unaripotiwa ±0.001. Maelezo kuhusu vigezo vya juu kwa modeli nyingine zote yanapatikana katika Kiambatisho A na katika msimbo uliotolewa.

## 4.1 Vipimo vya Tathmini ya Kiotomatiki

Kiwango cha Makosa ya Herufi (CER) (Wigington et al., 2017; James et al., 2024) hupima idadi ya chini zaidi ya operesheni za uhariri (uingizaji, ufutaji, ubadilishaji) zinazohitajika kubadilisha matokeo yaliyotabiriwa kuwa maandishi ya rejeleo, ikigawanywa kwa urefu wa maandishi ya rejeleo. Kiwango cha Makosa ya Maneno (WER) hukokotoa idadi ya uhariri wa kiwango cha neno unaohitajika kubadilisha sentensi iliyosahihishwa kuwa sentensi ya rejeleo, ikigawanywa kwa idadi ya maneno katika sentensi ya rejeleo. Kipimo hiki ni muhimu wakati makosa yanaathiri kwa kiasi kikubwa mipaka ya maneno au uchaguzi wa maneno (NithyaKalyani na Jothilakshmi, 2019). BLEU kutoka SacreBleu (Post, 2018) hupima mwingiliano wa ushabaha wa n-gramu kati ya maandishi yaliyozalishwa na rejeleo. METEOR - Kipimo cha Tathmini ya Tafsiri kwa Mpangilio Dhahiri hutathmini tafsiri kwa kupatanisha unigramu kati ya matokeo na rejeleo, kikikokotoa alama kulingana na ushabaha, kumbuko tambuzi, na adhabu ya mgawanyiko. Alama ya F1 ya Kipashio Msingi hukokotoa alama kulingana na mwingiliano wa vipashio msingi kati ya sentensi zilizotabiriwa na za rejeleo. Inatoa kipimo cha uwiano cha ushabaha na kumbuko tambuzi katika kiwango cha vipashio.

## 5 Matokeo

Utendaji wa modeli umewasilishwa katika Jedwali 2, kwa BLEU, METEOR, na F1, alama za juu ni bora, wakati kwa WER na CER, alama za chini zinaonyesha utendaji bora. Matokeo yanaonyesha kuwa usahihishaji wa maandishi ya Kihausa ni kazi inayoweza kufikiwa, huku modeli ya M2M100 (418M) ikipata alama bora katika vipimo vyote, ikirejesha kwa kiasi kikubwa maandishi yenye kelele kwenye ubora wa asili.

Kwa kushangaza, M2M100 inafanya vizuri zaidi kuliko modeli kama vile AfriTeVA, UBC-NLP/cheetah-base na modeli nyingine zilizofunzwa kwa lugha za Afrika. Modeli hiyo inalingana na modeli kubwa zaidi na yenye nguvu zaidi inayotegemea LLaMa 3 8B ambayo imerekebishwa kwa maelekezo kwa zaidi ya vipashio msingi milioni 400 vya data ya maelekezo ya lugha nyingi kwa lugha za Afrika – NCAIR1/N-ATLaS. Ya mwisho inapata alama bora za jumla (±0.001 wakati wa uendeshaji mara nyingi), hata hivyo, kutokana na mahitaji makubwa zaidi ya kukokotoa ya modeli hii, tunachukulia modeli inayofanya vizuri zaidi kuwa M2M100 ndogo na yenye ufanisi zaidi.

p06-01.png

Jedwali 3: Matokeo ya tathmini juu ya usahihishaji wa kelele-kwa-safi wa Kihausa kwa data ya nje ya kikoa. Thamani kwa ujumla ni ndogo kuliko kwa data ya ndani ya kikoa Jedwali 2, hata hivyo daraja la modeli limehifadhiwa - M2M ikiwa modeli inayofanya vizuri zaidi ikifuatiwa na Cheetah.

Majaribio yetu yanaonyesha kuwa mkakati wa mafunzo ya awali na usanifu ni muhimu. AfriTeVA ni usanifu wa kawaida unaofanana na T5 uliofunzwa awali kwa lugha 10 za Afrika ambapo lugha tatu zinatawala korasi Kiswahili, Kitigrinya, na Kihausa, lugha ambazo ni kutoka familia tofauti za lugha: Kibantu, Kikushi, Kichadi. Cheetah pia ni modeli inayofanana na T5, huku M2M100 ikiwa ni modeli ya kisimbaji–kisimbuaji iliyofunzwa awali kwenye kazi inayofanana zaidi na yetu: tafsiri nyingi-kwa-nyingi katika lugha 100, zikiwemo lugha 18 za Afrika.

Aidha, kuna pia uwezekano wa uchafuzi wa data. M2M100 imefunzwa awali kwenye data ambayo si ya umma, ambayo, kulingana na Fan et al. (2020), data nyingi ni Common Crawl na tafsiri sintetiki. Mafunzo ya AfriTeVA ni korasi ya AfriBERTa (Ogueji et al., 2021) ambayo pia inategemea Common Crawl kwa kuzingatia zaidi ubora. Ili kujaribu dhana ya uchafuzi wa data, tathmini zetu zote hazijumuishi mwingiliano wa kukadiria wa MinHashLSH (Zhu et al., 2024) kati ya AfriBERTa na seti yetu ya majaribio. Tuliweza kupata mwingiliano kama huo 56 tu kwa kizingiti cha mgawo wa Jaccard cha 0.5 na athari zake zinafikia mabadiliko chini ya 0.001 katika vipimo vya mwisho. Zaidi ya hayo, tunatathmini modeli hizo pekee kwenye seti ya data ya faragha ya OOD (tazama Jedwali 3), ambayo inaonyesha daraja la utendaji linalofanana miongoni mwa modeli hizo, ingawa kwa alama za chini kwa jumla.

Haishangazi, mifano isiyo na mafunzo ya awali ya wazi ya Kihausa kama vile mT5 na mBART hufanya vibaya kuliko mifano yoyote iliyofunzwa awali kwenye Kihausa na lugha za Afrika, ikiwa na alama zinazofanana na GPT-5.1 na karibu na msingi wa Copy.

## 5.1 Tathmini ya Kibinadamu

Tunafanya tathmini ya kibinadamu ya utabiri wa modeli bora kwa kutumia seti ya sampuli 500 zilizochaguliwa kwa nasibu zenye aina mbalimbali za maandishi. Mzungumzaji asilia wa Kihausa anaulizwa kutoa tathmini za namna mbili za usahihi kwa maandishi yaliyosahihishwa kiotomatiki. Tathmini inaonyesha kuwa utabiri 358 (71.6%) ni sahihi kulingana na rejeleo. Ndani ya utabiri huu sahihi, sampuli 57 (12.5%) zina angalau tukio moja ambapo herufi za Kihausa zenye kulabu (ɓ, ɗ, ƙ, ƴ) zimebadilishwa na zile zinazofanana na Kilatini. Zaidi ya hayo, sampuli 135 (27%) zimetiwa alama kuwa si sahihi. Lebo hii isiyo sahihi inajumuisha matukio ambapo matokeo ya modeli hayakulingana kwa usahihi na rejeleo neno kwa neno lakini maana ya msingi ilibaki kwa kiasi kikubwa ikiwa sawa. Sehemu ndogo tu ya sentensi 7 (1.4%) kati ya jumla ya 500, zilihukumiwa kuwa na utabiri mbaya kuliko ingizo la awali.

Ulinganisho wa mikono kati ya modeli za M2M na modeli ya N-ATLaS unaonyesha usawa mkubwa sana, kwa hivyo, tathmini ya kibinadamu ililenga zaidi AfriTeVA. Modeli hizi, kutokana na kazi yao ya mafunzo ya awali, zina mwelekeo wa kujenga upya makosa kwa kutumia ufafanuzi kwa maneno mengine na maneno tofauti na rejeleo. Kwa mfano, muundo unatabiri "... wasannin gudun mita 100" (mashindano ya mbio za mita 100) badala ya sahihi "... tseren gudun mita 100" (mbio za mita 100). Kimaana, sentensi zinaweza kufanana, lakini tabia hii ni chanzo cha makosa ya kazi zinazofuata.

Kiambatisho B kina mifano kadhaa ya maandishi yaliyotabiriwa kutoka kwa muundo wenye utendaji bora zaidi. Modeli huelekea kuhifadhi mshikamano wa jumla wa kirai. Kwa hivyo, makosa ya uchapaji au tahajia ambayo hayaathiri mshikamano (yaani, mabadiliko ya njeo / nafsi), lakini yanabadilisha maana asili hayarekebishwi. Zaidi ya hayo, kwa kuwa modeli ya msingi ni ya lugha nyingi, twaona visa kadhaa ambapo huluki zenye majina zimechafuliwa na lugha nyinginezo - hivi havirekebishwi au kunakiliwa kwa kutumia viwango vya Kihausa (e.g.,Pridnestrovie), bali kwa kutumia tahajia mbadala ambazo ni halali katika lugha nyinginezo (e.g., Pridnistria).

## 6 Athari kwa Kazi Zinazofuata

Ili kutathmini athari ya kiutendaji ya usahihishaji wa maandishi, tunafanya tathmini za kazi zinazofuata kwenye kazi kadhaa: utambuzi wa aina ya maandishi, tafsiri ya mashine, na mwitikio wa ingizo la LLM. Tathmini hizi zimeundwa ili kubaini kiwango ambacho datataka huharibu utendaji katika kazi mbalimbali ikilinganishwa na data asilia, na kuamua kama usahihishaji wa kiotomatiki unaweza kurejesha viwango vya utendaji asilia.

## 6.1 Utambuzi wa Aina ya Maandishi

Kwa kazi hii tunatumia vipande 750 vilivyopo vya seti ya data ya nje ya kikoa ya MultiplEYE, iliyotafsiriwa na kuhaririwa kwa Kihausa na mtafsiri mtaalamu.

p07-01.png

Kielelezo 2: Usambazaji wa aina za maandishi katika data.

Data ina maandishi mawili ya kishawishi kutoka Programme for International Student Assessment (PISA), maandishi moja kutoka Wikipedia, sehemu ya Azimio la Kimataifa la Haki za Binadamu, maandishi kutoka Tume ya Ulaya, maandishi saba ya kifasihi, na maandishi mawili ya sayansi maarufu. Darasa la wengi linajumuisha aina ya Fasihi, kama inavyoonekana katika Kielelezo 2 na tunafanya mgawanyo nasibu uliotabakishwa kwa ajili ya tathmini ya modeli.

Tunafunza kiainishi cha utambuzi wa aina ya maandishi katika kiwango cha sentensi kwa kutumia modeli ya AfriBERTa-base (Ogueji et al., 2021) na kutathmini modeli hiyo kwa kutumia uthibitishaji mtambuka wa mikunjo 5 yenye matabaka. Alama za tathmini linganishi kati ya viainishi vilivyofunzwa kwenye data iliyoingizwa kelele na data iliyosafishwa kiotomatiki na kuripoti matokeo katika Jedwali la 4. Original inawakilisha maandishi marejeleo safi yaliyohaririwa na binadamu (ama kutoka kwenye korasi safi zilizopo au kutoka kwa tafsiri ya kitaalamu). Noisy inawakilisha maandishi yaliyopatikana kwa kuingiza kelele sintetiki kwenye maandishi asili. Cleaned ni maandishi yaliyosahihishwa kiotomatiki yanayozalishwa na modeli ya urekebishaji inapotumika kwa pembejeo yenye kelele.

p07-02.png

Jedwali la 4: Ulinganisho wa utendaji wa utambuzi wa aina ya maandishi kati ya modeli zilizofunzwa kwenye datataka dhidi ya data iliyosafishwa. Usahihi umepungua kidogo kwenye data yenye kelele huku urekebishaji kiotomatiki ukirejesha utendaji wa awali.

Kelele katika data inapunguza uwezo wa viainishi kutabiri kwa usahihi aina ya maandishi huku usafishaji kiotomatiki ukirejesha uwezo wa modeli kujifunza na kufanya utabiri kutoka kwa data, ingawa kwa ongezeko dogo la mkengeuko wa kawaida.

Tumefanya majaribio pia kwenye seti ya data ya hisia ya mteb/NaijaSenti, bila kuona tofauti yoyote muhimu ya kitakwimu kati ya modeli kwenye datataka dhidi ya modeli kwenye seti ya data iliyosahihishwa (usahihi wa 78% katika hali zote mbili). Athari ya kelele kwenye uainishaji wa maandishi si kali ikilinganishwa na kazi nyingine, kama tutakavyoona baadaye.

## 6.2 Kazi ya Tafsiri ya Mashine ya Kihausa-Kiingereza

Ubora wa tafsiri unatathminiwa kwa kutumia kikundi kidogo cha kigezo cha FLORES+ (NLLB Team et al., 2024; Abdulmumin et al., 2024) kinachojumuisha jozi 997 za sentensi za Kiingereza-Kihausa zilizotafsiriwa na binadamu. Kelele iliongezwa kwa kutumia utaratibu uleule kama kwa data nyingine kwa kutumia vigezo katika Jedwali 1.

Ili kutafsiri, tunatumia modeli mbili za umiliki: Google Translate na GPT-5.1, na modeli mbili za programu huria: NLLB-200 (NLLB Team et al., 2024) na Tencent Hunyuan 7B (Zheng et al., 2025). Huu wa mwisho ulipata alama bora za tathmini katika lugha 30 kati ya 31 kwenye WMT2025 ya hivi karibuni (Kocmi et al., 2025). Kwa tafsiri inayotegemea LLM, maingizo yaliyotumika kwa mifumo ya tafsiri inayotegemea LLM yametolewa katika Kiambatisho E. Tathmini inafanywa kwa kutumia kipimo cha mfuatano BLEU na MetricX-24-Hybrid-XL (Juraska et al., 2024) na matokeo yanaonyeshwa katika Jedwali 5.

p08-01.png

Jedwali 5: Ulinganisho wa ubora wa tafsiri kwenye maandishi asili, yenye kelele, na yaliyosafishwa ya Kihausa katika mifumo minne ya tafsiri kwenye seti ya data ya FLORES+. Maandishi yaliyosahihishwa kiotomatiki mara kwa mara hupata tafsiri bora kuliko maandishi yenye kelele.

Muundo bora wa tafsiri, au tuseme ule unaolingana vyema na seti ya FLORES+ ni Google Translate, ukifuatiwa na programu huria NLLB-200, udokezaji bila mfano wa GPT-5.1, na Hunyuan MT. Muundo huu wa mwisho haujawahi kuonyeshwa Kihausa, kwa hivyo inatarajiwa utafanya vibaya zaidi.

Uchambuzi wa mikono wa tafsiri kulingana na ufanano wake unaonyesha kuwa tafsiri kutoka kwa maandishi yaliyosafishwa kwa ujumla zinafanana sana na zile kutoka kwa maandishi asilia, badala ya kuwa karibu zaidi na rejeleo. Inatarajiwa kuona alama za chini za tathmini ya sentensi zilizosafishwa kwa sababu maandishi yaliyosafishwa yanazalishwa kiotomatiki na, ingawa yanaondoa kelele ya tahajia, yanaweza kuanzisha mabadiliko yasiyotarajiwa (tazama mifano katika Kiambatisho B). Pia kuna vizalia katika seti ya data ya FLORES+ ambapo marejeleo si tafsiri halisi au hali ambapo hakuna muktadha wa kutosha kutafsiri vizuri asilia (k.m., safu za 226, 334, 495 katika mgawanyo wa maendeleo).

Kwa tafsiri ya mashine, tofauti na kazi ya uainishaji wa maandishi, urejeshaji wa kiotomatiki wa makosa si kamili na vishazi vinaweza kupoteza maana yake ya awali, hivyo kutafsiriwa vibaya katika Kiingereza.

## 6.3 Ufuataji wa Maagizo

Kazi hii inajaribiwa kwa kutumia seti ya data za vigezo vya Kihausa zinazotathmini kazi kadhaa kama vile Utambuzi wa Huluki zenye Majina (MasakhaNER) (Adelani et al., 2021) na seti za data za IrokoBench zilizochapishwa hivi karibuni na Adelani et al. (2025b) zinazojumuisha Hoja za Hisabati QA (AfriMGSM), Makisio ya Lugha Asilia (AfriXNLI), na QA ya Chaguo-Nyingi (AfriMMLU). Hii ya mwisho imegawanywa kwa somo, kama vile hisabati ya msingi, ukweli wa kimataifa, jiografia ya shule ya upili, uchumi mdogo wa shule ya upili, na sheria ya kimataifa.

p08-02.png

Jedwali la 6: Ulinganisho wa utendaji kati ya pembejeo Asili, zenye Kelele, na Zilizosafishwa. Utambuzi wa huluki zenye majina unatathminiwa kwa kutumia alama ya F1 huku mengine yote yakitumia usahihi. NER ndiyo kazi iliyoathiriwa zaidi kwa sababu inategemea kutambua mpaka halisi wa neno wa huluki.

Tunatumia modeli ya umiliki ya GPT-5.4 na kutathmini utendaji wa zero-shot kwenye data asili, yenye kelele, na iliyosafishwa, tukikiri kwamba modeli za umiliki zinaweza kuchafuliwa na data, hasa kwa vile vigezo ni tafsiri za vibadala vya Kiingereza. Tunatathmini NER kwa kutumia alama ya F1 na kazi nyingine zote kwa kutumia usahihi wa kawaida.

Jedwali la 6 linaonyesha kwamba modeli kubwa za lugha za umiliki ni nyeti kwa kelele inayoletwa kwenye maelekezo na kwamba hatua ya awali ya kusafisha na kurekebisha data inaweza kusababisha uwezo bora wa kufuata maelekezo. Kazi ya utambuzi wa huluki zenye majina (NER) ndiyo iliyoathiriwa zaidi (ikishuka kutoka alama ya F1 asili ya 0.64 hadi 0.19 kwa kelele na 0.37 baada ya kusafishwa) kwa sababu mipaka ya maneno haihifadhiwi kikamilifu baada ya kusafisha kelele. Licha ya kushuka huku, maboresho dhidi ya data yenye kelele ni karibu mara mbili.

Kwa maswali yenye majibu mengi, yaani, Upimaji wa Uelewa wa Lugha wa Kazi Nyingi Kubwa (MMLU), kila somo lina maswali 100 na tunaweza kuona tofauti kati ya masomo; kwa mfano, jiografia na ukweli huathiriwa zaidi kuliko sheria au uchumi. Baadhi ya matokeo ni ya kubahatisha, kama vile sheria, ambapo toleo lililosafishwa linapata alama za juu kuliko mengine yote, matokeo ambayo yanaleta baadhi ya vikwazo vya aina hii ya ulinganisho wa tathmini. Vivyo hivyo, kushuka kwa utendaji kwa Uelewa wa Lugha Asilia (NLI) (73 → 64 → 66) kunaonyesha kuwa usawazishaji wa maandishi hauwezi kurejesha ubora ili modeli za kibiashara zitabiri uhusiano sahihi wa maandishi na kwamba kuna pengo dogo la kushangaza kati ya maandishi yenye kelele na yaliyosahihishwa.

Kigezo cha Hisabati cha Shule ya Msingi cha Lugha Nyingi za Afrika (MGSM) kinaonyesha kushuka kwa kiasi kikubwa kwa utendaji chini ya hali zenye kelele, ambako hakurejeshwi baada ya kusafishwa.

Kwa ujumla, matokeo yanaonyesha kuwa uthabiti dhidi ya kelele hutofautiana kwa kiasi kikubwa kwa kazi, huku kazi za utabiri zilizopangwa zikiwa hatarini zaidi, na kwamba mbinu rahisi za kusafisha hutoa faida zisizo sawa kulingana na asili ya kazi.

## 7 Hitimisho

Makala haya yanashughulikia suala lililoenea la hitilafu za uandishi wa tahajia katika maandishi ya kidijitali ya Kihausa, ambalo linazuia uundaji wa zana thabiti za NLP.

Tunalinganisha suluhu kadhaa zinazozingatia uboreshaji wa modeli za Transformer kwa kutumia korasi mpya, iliyozalishwa kisintetiki ya jozi za sentensi safi na zenye kelele za Kihausa zaidi ya 400,000. Seti ya data imeundwa kuakisi mifumo halisi ya makosa.

Majaribio yetu yanaonyesha kuwa modeli ya mfuatano-kwa-mfuatano ya M2M100 (418M) inafikia utendaji unaolinganishwa na modeli za 8B zilizoboreshwa kwa usimamizi kwenye Kihausa na lugha nyingine za Afrika. Tathmini ya kibinadamu na ya kiotomatiki ya mbinu hizo pia inafichua vikwazo vya usawazishaji na kwamba modeli hizo huenda zisiweze kurejesha kabisa data asilia, jambo ambalo linachochea mielekeo ya baadaye kuchunguzwa kwa Kihausa.

Kwa ujumla, matokeo haya yanaonyesha kuwa modeli ndogo zilizorekebishwa kwa kina, zilizofunzwa kwenye data iliyochafuliwa kisanisi, zinaweza kuimarisha kwa kiasi kikubwa ubora wa maandishi ya Kihausa na kazi za matumizi ya NLP ikiwemo tafsiri ya mashine, uainishaji wa maandishi, na ufuataji wa maelekezo ya LLM. Hii ina athari kubwa kwa NLP ya Kihausa, kwani rasilimali za maandishi safi ni muhimu kwa ajili ya kuunda programu za matumizi sahihi zaidi na za kuaminika kama vile tafsiri ya mashine na uchambuzi wa hisia, hivyo kuboresha rasilimali za kidijitali kwa jamii inayozungumza Kihausa. Kazi hii inatoa hatua kuelekea kuimarisha rasilimali za lugha ya Kihausa na inatoa mbinu inayoweza kuigwa kwa ajili ya kukabiliana na changamoto kama hizo katika lugha nyingine zenye rasilimali chache.

Ili kuhakikisha uwezo kamili wa kuzalisha matokeo tena na kuwezesha utafiti zaidi, seti ya data sambamba ya kelele-safi iliyozalishwa kisanisi, pamoja na msimbo wa modeli zetu, imewekwa wazi kwa umma.

## Mapungufu

Vikwazo vya sasa vya kazi yetu ambavyo tumebaini vinajumuisha

1. matumizi ya data ya mitandao ya kijamii kama chanzo cha kelele na hitilafu zinazozalishwa na mtumiaji; kelele hii kisha inahamishiwa kwenye maandishi yaliyohaririwa yenye ubora mzuri

2. maandishi yaliyohaririwa yanatoka katika aina mbalimbali na kelele sanisi inaweza isitokee kiasili katika nyaraka hizo

3. tathmini ya kazi za matumizi hutumia vipimo vya kiotomatiki pekee ambavyo vinaweza kuanzisha upendeleo fulani kuelekea lugha fulani, uchambuzi zaidi unahitajika ili kuelewa ni sehemu zipi za maandishi haziwezi kurekebishika na kama hili ni suala halisi katika maandishi ya mtandaoni

## Shukrani

Tungependa kutoa shukrani zetu kwa Habib Sani Yahaya kwa mchango wake katika kutafsiri na kurekebisha maandiko ya MultiplEYE.

Utafiti huu unaungwa mkono na InstRead: Research Instruments for the Text Complexity, Simplification and Readability Assessment CNCS - UEFISCDI project number PN-IV-P2-2.1-TE-2023-2007 na kwa mradi wa "Romanian Hub for Artificial Intelligence - HRIA", Smart Growth, Digitization and Financial Instruments Program, 2021-2027, MySMIS no. 351416.

## Maelezo

∗ Mwandishi wa mawasiliano.

1 Imetolewa chini ya leseni ya CC-BY-4.0.

2 Sahihi: nrefs:1|case:mixed|eff:no|tok:13a| smooth:exp|version:2.4.3

3 https://huggingface.co/castorini/afriberta_base

4 https://huggingface.co/datasets/openlanguagedata/flores_plus

5 https://github.com/ahmadmwali/HausaSeq2Seq

## Marejeo

Idris Abdulmumin, Sthembiso Mkhwanazi, Mahlatse S. Mbooi, Shamsuddeen Hassan Muhammad, Ibrahim Said Ahmad, Neo N. Putini, Miehleketo Mathebula, Matimba Shingange, Tajuddeen Gwadabe, and Vukosi Marivate. 2024. Correcting FLORES evaluation dataset for four African languages. In Proceedings of the Ninth Conference on Machine Translation, Miami, USA. Association for Computational Linguistics.

Amina Imam Abubakar, Abubakar Roko, AB Muhammad, and Ibrahim Saidu. 2019. Hausa wordnet: An electronic lexical resource. Saudi Journal of Engineering and Technology, 4(8):279–285.

Ife Adebara, AbdelRahim Elmadany, and Muhammad Abdul-Mageed. 2024. Cheetah: Natural language generation for 517 African languages. In Proceedings of the 62nd Annual Meeting of the Association for Computational Linguistics (Volume 1: Long Papers), pages 12798–12823, Bangkok, Thailand and virtual meeting. Association for Computational Linguistics.

David Adelani, Jesujoba Alabi, Angela Fan, Julia Kreutzer, Xiaoyu Shen, Machel Reid, Dana Ruiter, Dietrich Klakow, Peter Nabende, Ernie Chang, Tajuddeen Gwadabe, Freshia Sackey, Bonaventure F. P. Dossou, Chris Emezue, Colin Leong, Michael Beukman, Shamsuddeen Muhammad, Guyo Jarso, Oreen Yousuf, and 26 others. 2022. A few thousand translations go a long way! leveraging pre-trained models for African news translation. In Proceedings of the 2022 Conference of the North American Chapter of the Association for Computational Linguistics: Human Language Technologies, pages 3053–3070, Seattle, United States. Association for Computational Linguistics.

David Ifeoluwa Adelani, Jade Abbott, Graham Neubig, Daniel D'souza, Julia Kreutzer, Constantine Lignos, Chester Palen-Michel, Happy Buzaaba, Shruti Rijhwani, Sebastian Ruder, Stephen Mayhew, Israel Abebe Azime, Shamsuddeen H. Muhammad, Chris Chinenye Emezue, Joyce Nakatumba-Nabende, Perez Ogayo, Aremu Anuoluwapo, Catherine Gitau, Derguene Mbaye, and 42 others. 2021. MasakhaNER: Named entity recognition for african languages. Transactions of the Association for Computational Linguistics, 9:1116–1131.

David Ifeoluwa Adelani, A. Seza Doğruöz, Iyanuoluwa Shode, and Anuoluwapo Aremu. 2025a. Does generative AI speak Nigerian-Pidgin?: Issues about representativeness and bias for multilingualism in LLMs. In Findings of the Association for Computational Linguistics: NAACL 2025, pages 1571–1583, Albuquerque, New Mexico. Association for Computational Linguistics.

David Ifeoluwa Adelani, Jessica Ojo, Israel Abebe Azime, Jian Yun Zhuang, Jesujoba Oluwadara Alabi, Xuanli He, Millicent Ochieng, Sara Hooker, Andiswa Bukula, En-Shiun Annie Lee, Chiamaka Ijeoma Chukwuneke, Happy Buzaaba, Blessing Kudzaishe Sibanda, Godson Koffi Kalipe, Jonathan Mukiibi, Salomon Kabongo Kabenamualu, Foutse Yuehgoh, Mmasibidi Setaka, Lolwethu Ndolela, and 8 others. 2025b. IrokoBench: A new benchmark for African languages in the age of large language models. In Proceedings of the 2025 Conference of the Nations of the Americas Chapter of the Association for Computational Linguistics: Human Language Technologies (Volume 1: Long Papers), pages 2732–2757, Albuquerque, New Mexico. Association for Computational Linguistics.

Ibrahim Ahmad, Shiran Dudy, Resmi Ramachandranpillai, and Kenneth Church. 2024. Are generative language models multicultural? a study on Hausa culture and emotions using ChatGPT. In Proceedings of the 2nd Workshop on Cross-Cultural Considerations in NLP, pages 98–106, Bangkok, Thailand. Association for Computational Linguistics.

Ibrahim Said Ahmad, Shiran Dudy, Tadesse Destaw Belay, Idris Abdulmumin, Seid Muhie Yimam, Shamsuddeen Hassan Muhammad, and Kenneth Church. 2025. Exploring cultural nuances in emotion perception across 15 african languages. Preprint, arXiv:2503.19642.

Adewale Akinfaderin. 2020. HausaMT v1.0: Towards English-Hausa neural machine translation. In Proceedings of the Fourth Widening Natural Language Processing Workshop, pages 144–147, Seattle, USA. Association for Computational Linguistics.

Jesujoba Oluwadara Alabi, Israel Abebe Azime, Miaoran Zhang, Cristina España-Bonet, Rachel Bawden, Dawei Zhu, David Ifeoluwa Adelani, Clement Oyeleke Odoje, Idris Akinade, Iffat Maab, Davis David, Shamsuddeen Hassan Muhammad, Neo Putini, David O. Ademuyiwa, Andrew Caines, and Dietrich Klakow. 2025. AFRIDOC-MT: Documentlevel MT corpus for African languages. In Proceedings of the 2025 Conference on Empirical Methods in Natural Language Processing, pages 27770–27806, Suzhou, China. Association for Computational Linguistics.

Axolotl maintainers and contributors. 2023. Axolotl: Open source llm post-training.

Muazzam Bashir, Azilawati Rozaimee, and Wan Malini Wan Isa. 2017. Automatic hausa language-text summarization based on feature extraction using naïve bayes model. World Applied Science Journal, 35(9):2074–2080.

Tadesse Destaw Belay, Israel Abebe Azime, Ibrahim Said Ahmad, David Ifeoluwa Adelani, Idris Abdulmumin, Abinew Ali Ayele, Shamsuddeen Hassan Muhammad, and Seid Muhie Yimam. 2025. AfroXLMR-social: Adapting pre-trained language models for African languages social media text. In Findings of the Association for Computational Linguistics: EMNLP 2025, pages 15570–15587, Suzhou, China. Association for Computational Linguistics.

Roger Blench. 2012. An atlas of Nigerian languages. Kay Williamson Educational Foundation Oxford.

Everlyn Asiko Chimoto, Constantine Lignos, Shamsuddeen Muhammad, Idris Abdulmumin, Clemencia Siro, and David Ifeoluwa Adelani, editors. 2026. Proceedings of the 7th Workshop on African Natural Language Processing (AfricaNLP 2026). Association for Computational Linguistics, Rabat, Morocco.

Berthold Crysmann. 2016. Representing morphological tone in a computational grammar of hausa. Journal of Language Modelling, 3(2).

Cheikh M Bamba Dione, David Ifeoluwa Adelani, Peter Nabende, Jesujoba Alabi, Thapelo Sindane, Happy Buzaaba, Shamsuddeen Hassan Muhammad, Chris Chinenye Emezue, Perez Ogayo, Anuoluwapo Aremu, and 1 others. 2023. Masakhapos: Part-of-speech tagging for typologically diverse african languages. In Proceedings of the 61st Annual Meeting of the Association for Computational Linguistics (Volume 1: Long Papers), pages 10883–10900.

David M. Eberhard, Gary F. Simons, and Charles D. Fennig. 2023. Ethnologue: Languages of the world.

Chris Emezue, Hellina Nigatu, Cynthia Thinwa, Helper Zhou, Shamsuddeen Muhammad, Lerato Louis, Idris Abdulmumin, Samuel Oyerinde, Benjamin Ajibade, Olanrewaju Samuel, Oviawe Joshua, Emeka Onwuegbuzia, Handel Emezue, Ifeoluwatayo A. Ige, Atnafu Lambebo Tonja, Chiamaka Chukwuneke, Bonaventure F. P. Dossou, Naome A. Etori, Mbonu Chinedu Emmanuel, and 3 others. 2023. The african stopwords project: curating stopwords for african languages. Preprint, arXiv:2304.12155.

Angela Fan, Shruti Bhosale, Holger Schwenk, Zhiyi Ma, Ahmed El-Kishky, Siddharth Goyal, Mandeep Baines, Onur Celebi, Guillaume Wenzek, Vishrav Chaudhary, Naman Goyal, Tom Birch, Vitaliy Liptchinsky, Sergey Edunov, Edouard Grave, Michael Auli, and Armand Joulin. 2020. Beyond english-centric multilingual machine translation. Preprint, arXiv:2010.11125.

Barry Haddow, Rachel Bawden, Antonio Valerio Miceli Barone, Jindřich Helcl, and Alexandra Birch. 2022. Survey of low-resource machine translation. Computational Linguistics, 48(3):673–732.

Michael A. Hedderich, Lukas Lange, Heike Adel, Jannik Strötgen, and Dietrich Klakow. 2021. A survey on recent approaches for natural language processing in low-resource scenarios. Proceedings of the 2022 Conference of the North American Chapter of the Association for Computational Linguistics: Human Language Technologies.

Nora Hollenstein, Marie-Luise Müller, Deborah N. Jakobi, Cui Ding, Maja Stegenwallner-Schütz, Ana Matić, Eva Pavlinušić Vilus, Ramunė Kasperė, Anna Bondar, Maroš Filip, Stefan Frank, Jana Hofmann, Thyra Krosness, Kaidi Lõo, Johanne Nedergaard, Chiara Tschirner, and Lena A. Jäger. 2026. MultiplEYE Data Collection Guidelines.

Kedir Yassin Hussen, Walelign Tewabe Sewunetie, Abinew Ali Ayele, Sukairaj Hafiz Imam, Shamsuddeen Hassan Muhammad, and Seid Muhie Yimam. 2025. The state of large language models for african languages: Progress and challenges. Preprint, arXiv:2506.02280.

Aizhan Imankulova, Takayuki Sato, and Mamoru Komachi. 2019. Filtered pseudo-parallel corpus improves low-resource neural machine translation. ACM Transactions on Asian and Low-Resource Language Information Processing, 19(2):1–16.

Jesin James, Deepa P Gopinath, and 1 others. 2024. Advocating character error rate for multilingual asr evaluation. arXiv preprint arXiv:2410.07400.

Pratik Joshi, Sebastin Santy, Amar Budhiraja, Kalika Bali, and Monojit Choudhury. 2020. The state and fate of linguistic diversity and inclusion in the nlp world.

Odunayo Jude Ogundepo, Akintunde Oladipo, Mofetoluwa Adeyemi, Kelechi Ogueji, and Jimmy Lin. 2022. AfriTeVA: Extending ?small data? pretraining approaches to sequence-to-sequence models. In Proceedings of the Third Workshop on Deep Learning for Low-Resource Natural Language Processing, pages 126–135, Hybrid. Association for Computational Linguistics.

Juraj Juraska, Daniel Deutsch, Mara Finkelstein, and Markus Freitag. 2024. MetricX-24: The Google submission to the WMT 2024 metrics shared task. In Proceedings of the Ninth Conference on Machine Translation, pages 492–504, Miami, Florida, USA. Association for Computational Linguistics.

Alina Karakanta, Jon Dehdari, and Josef Van Genabith. 2017. Neural machine translation for low-resource languages without parallel corpora. Machine Translation, 32(1-2):167-189.

Ramunė Kasperė, Anna Bondar, Sergiu Nisioi, Maja Stegenwallner-Schütz, Hanne B. Søndergaard Knudsen, Ana Matić, Eva Pavlinušić Vilus, Dorota KlimekJankowska, Chiara Tschirner, Not Battesta Soliva, Deborah N. Jakobi, Cui Ding, Dima Abu Romi, Cengiz Acarturk, Matilda Agdler, Anton Marius Alexandru, Mohd Faizan Ansari, Annalisa Arcidiacono, Elizabete Ausma Velta Barisa, and 87 others. 2026. The multipleye text corpus: Towards a diverse and ever-expanding multilingual text corpus. In Proceedings of the 2026 International Conference on Language Resources and Evaluation (LREC 2026), Rabat, Morocco. European Language Resources Association and International Committee on Computational Linguistics.

Tom Kocmi, Eleftherios Avramidis, Rachel Bawden, Ondřej Bojar, Konstantin Dranch, Anton Dvorkovich, Sergey Dukanov, Natalia Fedorova, Mark Fishel, Markus Freitag, Thamme Gowda, Roman Grundkiewicz, Barry Haddow, Marzena Karpinska, Philipp Koehn, Howard Lakougna, Jessica Lundin, Kenton Murray, Masaaki Nagata, and 9 others. 2025. Preliminary ranking of wmt25 general machine translation systems. Preprint, arXiv:2508.14909.

Constantine Lignos, Idris Abdulmumin, and David Adelani, editors. 2025. Proceedings of the Sixth Workshop on African Natural Language Processing (AfricaNLP 2025). Association for Computational Linguistics, Vienna, Austria.

Stefano Lusito, Edoardo Ferrante, and Jean Maillard. 2023. Text normalization for low-resource languages: the case of ligurian. In Proceedings of the sixth workshop on the use of computational methods in the study of endangered languages, pages 98–103.

Shamsuddeen Hassan Muhammad, Idris Abdulmumin, Abinew Ali Ayele, Nedjma Ousidhoum, David Ifeoluwa Adelani, Seid Muhie Yimam, Ibrahim Sa'id Ahmad, Meriem Beloucif, Saif Mohammad, Sebastian Ruder, Oumaima Hourrane, Pavel Brazdil, Felermino D'ario M'ario Ant'onio Ali, Davis Davis, Salomey Osei, Bello Shehu Bello, Falalu Ibrahim, Tajuddeen Gwadabe, Samuel Rutunda, and 7 others. 2023. Afrisenti: A twitter sentiment analysis benchmark for african languages.

Shamsuddeen Hassan Muhammad, David Ifeoluwa Adelani, Sebastian Ruder, Ibrahim Sa'id Ahmad, Idris Abdulmumin, Bello Shehu Bello, Monojit Choudhury, Chris Chinenye Emezue, Saheed Salahudeen Abdullahi, Anuoluwapo Aremu, Alípio Jorge, and Pavel Brazdil. 2022. NaijaSenti: A Nigerian Twitter sentiment corpus for multilingual sentiment analysis. In Proceedings of the Thirteenth Language Resources and Evaluation Conference, pages 590–602, Marseille, France. European Language Resources Association.

Shamsuddeen Hassan Muhammad, Ibrahim Said Ahmad, Idris Abdulmumin, Falalu Ibrahim Lawan, Sukairaj Hafiz Imam, Yusuf Aliyu, Sani Abdullahi Sani, Ali Usman Umar, Tajuddeen Gwadabe, Kenneth Church, and Vukosi Marivate. 2025. HausaNLP: Current status, challenges and future directions for Hausa natural language processing. In Proceedings of the Sixth Workshop on African Natural Language Processing (AfricaNLP 2025), pages 176–191, Vienna, Austria. Association for Computational Linguistics.

Wilhelmina Nekoto, Vukosi Marivate, Tshinondiwa Matsila, Timi Fasubaa, Tajudeen Kolawole, Taiwo Fagbohungbe, Solomon Oluwole Akinola, Shamsuddeen Hassan Muhammad, Salomon Kabongo, Salomey Osei, Sackey Freshia, Rubungo Andre Niyongabo, Ricky Macharm, Perez Ogayo, Orevaoghene Ahia, Musie Meressa, Mofe Adeyemi, Masabata Mokgesi-Selinga, Lawrence Okegbemi, and 29 others. 2020. Participatory research for low-resourced machine translation: A case study in african languages. arXiv (Cornell University).

Paul Newman. 2000. The Hausa Language: An Encyclopedic Reference Grammar. Yale University Press, New Haven.

S. Nirenburg. 2009. Language Engineering for LesserStudied Languages. IOS Press.

Sergiu Nisioi, Anna Bondar, Ramunė Kasperė, and Maja Stegenwallner-Schütz. 2026. The multipleye text corpus data and materials.

A. NithyaKalyani and S. Jothilakshmi. 2019. Speech Summarization for Tamil Language, pages 113–138. Academic Press.

NLLB Team, Marta R. Costa-jussà, James Cross, Onur Çelebi, Maha Elbayad, Kenneth Heafield, Kevin Heffernan, Elahe Kalbassi, Janice Lam, Daniel Licht, Jean Maillard, Anna Sun, Skyler Wang, Guillaume Wenzek, Al Youngblood, Bapi Akula, Loic Barrault, Gabriel Mejia Gonzalez, Prangthip Hansanti, and 20 others. 2024. Scaling neural machine translation to 200 languages. Nature, 630(8018):841–846.

Kelechi Ogueji, Yuxin Zhu, and Jimmy Lin. 2021. Small data? no problem! exploring the viability of pretrained multilingual language models for low-resourced languages. In Proceedings of the 1st Workshop on Multilingual Representation Learning, pages 116–126, Punta Cana, Dominican Republic. Association for Computational Linguistics.

Arturo Oncevay, Gerardo Cardoso, Carlo Alva, César Lara Ávila, Jovita Vásquez Balarezo, Saúl Escobar Rodríguez, Delio Siticonatzi Camaiteri, Esaú Zumaeta Rojas, Didier López Francis, Juan López Bautista, Nimia Acho Rios, Remigio Zapata Cesareo, Héctor Erasmo Gómez Montoya, and Roberto Zariquiey. 2022. SchAman: Spell-checking resources and benchmark for endangered languages from amazonia. In Proceedings of the 2nd Conference of the Asia-Pacific Chapter of the Association for Computational Linguistics and the 12th International Joint Conference on Natural Language Processing (Volume 2: Short Papers), pages 411–417, Online only. Association for Computational Linguistics.

Shantipriya Parida, Idris Abdulmumin, Shamsuddeen Hassan Muhammad, Aneesh Bose, Guneet Singh Kohli, Ibrahim Said Ahmad, Ketan Kotwal, Sayan Deb Sarkar, Ondřej Bojar, and Habeebah Kakudi. 2023. HaVQA: A dataset for visual question answering and multimodal research in Hausa language. In Findings of the Association for Computational Linguistics: ACL 2023, pages 10162–10183, Toronto, Canada. Association for Computational Linguistics.

Matt Post. 2018. A call for clarity in reporting BLEU scores. In Proceedings of the Third Conference on Machine Translation: Research Papers, pages 186–191, Belgium, Brussels. Association for Computational Linguistics.

Ochilbek Rakhmanov and Tim Schlippe. 2022. Sentiment analysis for Hausa: Classifying students' comments. In Proceedings of the 1st Annual Meeting of the ELRA/ISCA Special Interest Group on Under-Resourced Languages, pages 98–105, Marseille, France. European Language Resources Association.

Saheed Abdullahi Salahudeen, Falalu Ibrahim Lawan, Ahmad Wali, Amina Abubakar Imam, Aliyu Rabiu Shuaibu, Aliyu Yusuf, Nur Bala Rabiu, Musa Bello, Shamsuddeen Umaru Adamu, and Saminu Mohammad Aliyu. 2023. Hausanlp at semeval-2023 task 12: Leveraging african low resource tweetdata for sentiment analysis. In Proceedings of the 16th International Workshop on Semantic Evaluation (SemEval-2022), pages 50–57.

Sani Abdullahi Sani, Shamsuddeen Hassan Muhammad, and Devon Jarvis. 2025. Investigating the impact of language-adaptive fine-tuning on sentiment analysis in Hausa language using AfriBERTa. In Proceedings of the First Workshop on Language Models for Low-Resource Languages, pages 101–111, Abu Dhabi, United Arab Emirates. Association for Computational Linguistics.

Iyanuoluwa Shode, David Ifeoluwa Adelani, Jing Peng, and Anna Feldman. 2023. Nollysenti: Leveraging transfer learning and machine translation for nigerian movie sentiment classification. arXiv (Cornell University).

Yuqing Tang, Chau Tran, Xian Li, Peng-Jen Chen, Naman Goyal, Vishrav Chaudhary, Jiatao Gu, and Angela Fan. 2020. Multilingual translation with extensible multilingual pretraining and finetuning.

Awarri Technologies, National Information Technology, and Development Agency. 2025. N-atlas-llm: A multilingual african language model. Fine-tuned Llama-3 8B model for African languages developed in collaboration with the Federal Government of Nigeria.

Kosei Uemura, Miaoran Zhang, and David Ifeoluwa Adelani. 2026. AfriMTEB and AfriE5: Benchmarking and adapting text embedding models for African languages. In Proceedings of the 19th Conference of the European Chapter of the Association for Computational Linguistics (Volume 1: Long Papers), pages 3697–3717, Rabat, Morocco. Association for Computational Linguistics.

Aghaegbuna Uwaezuoke and Gift Anachunam. 2023. A contrastive study of reduplication in the igbo and hausa languages. Journal of The Linguistic Association of Nigeria, 26(1):82–105.

Adam Wiemerslage, Miikka Silfverberg, Changbing Yang, Arya McCarthy, Garrett Nicolai, Eliana Colunga, and Katharina Kann. 2022. Morphological processing of low-resource languages: Where we are and what's next. Findings of the Association for Computational Linguistics: ACL 2022, pages 988–1007.

Curtis Wigington, Seth Stewart, Brian Davis, Bill Barrett, Brian Price, and Scott Cohen. 2017. Data augmentation for recognition of handwritten words and lines using a cnn-lstm network. In 2017 14th IAPR International Conference on Document Analysis and Recognition (ICDAR), pages 639–645.

Linting Xue, Noah Constant, Adam Roberts, Mihir Kale, Rami Al-Rfou, Aditya Siddhant, Aditya Barua, and Colin Raffel. 2021. mT5: A massively multilingual pre-trained text-to-text transformer. In Proceedings of the 2021 Conference of the North American Chapter of the Association for Computational Linguistics: Human Language Technologies, pages 483–498, Online. Association for Computational Linguistics.

Rufai Yusuf Zakari, Zaharaddeen Karami Lawal, and Idris Abdulmumin. 2021. A systematic literature review of hausa natural language processing. International Journal of Computer and Information Technology, 10(4).

Mao Zheng, Zheng Li, Bingxin Qu, Mingyang Song, Yang Du, Mingrui Sun, and Di Wang. 2025. Hunyuan-mt technical report. Preprint, arXiv:2509.05209.

Eric Zhu, Vadim Markovtsev, Aleksey Astafiev, Arham Khan, Chris Ha, Wojciech Łukasiewicz, Adam Foster, Sinusoidal36, Spandan Thakur, Stefano Ortolani, Titusz, Vojtech Letal, Zac Bentley, fpug, hguhlich, long2ice, oisincar, Ron Assa, Senad Ibraimoski, and 8 others. 2024. ekzhu/datasketch: v1.6.5.

## A Vigezo vya Mafunzo

## Vigezo vya juu vya modeli za T5, BART, na M2M.

Vigezo vya juu vya mafunzo chaguomsingi vinajumuisha kiwango cha kujifunza cha 2e-5, ukubwa wa kundi la mafunzo wa 4 kwa kila kifaa, ukubwa wa kundi la tathmini wa 8 kwa kila kifaa, mihula 3 ya mafunzo, hatua za mkusanyiko wa mwinuko wa 4, na uozo wa uzani wa 1e-3. Urefu wa juu zaidi wa mfuatano kwa ugawaji vipashio uliwekwa kuwa vipashio 256, na uzalishaji wakati wa tathmini ulisanidiwa ukiwa na upeo wa vipashio vipya 256 na beam 4 kwa utafutaji wa beam. Mipangilio mahususi ya LoRA ilihusisha daraja (r) la 16, alpha ya 32, na dropout ya 0.05. Mafunzo yalifanywa kwenye GPU za NVIDIA L4 na H100 kwa kutumia maktaba ya accelerate.

## Vigezo vya juu kwa uboreshaji wa LLM

Majaribio yanatumia mfumo wa Axolotl ulioanzishwa kutoka NCAIR1/N-ATLaS. Mafunzo yanatumia korasi ya Kihausa iliyoumbizwa kwa maelekezo inayotokana na kazi ya kusahihisha kelele-kwenda-safi, ikihifadhi 5% ya faili ya mafunzo kwa uthibitishaji. Masasisho ya modeli yanafanywa kwa ukubwa wa bechi-ndogo ya 1 na hatua 32 za mkusanyiko wa mwinamo. Kiboreshaji ni AdamW ya 8-bit kutoka BitsAndBytes, iliyosanidiwa kwa β<sub>1</sub> = 0.9, β<sub>2</sub> = 0.999, ϵ = 1 × 10<sup>−8</sup>, na uozo wa uzani wa 0.001. Kiwango cha ujifunzaji kiliwekwa kuwa 2 × 10<sup>−5</sup> kwa kutumia kipanga ratiba cha ujifunzaji cha cosine chenye hatua 100 za kupasha joto. Modeli zilifunzwa kwa vipindi viwili, huku tathmini ikifanywa kwa kutumia makundi ya sampuli 8 na vipimo vya kawaida vya causal LM (perplexity).

## B Sampuli za Data

Hapa chini tunatoa mifano kadhaa ya sentensi ambazo zimesanifishwa kiotomatiki kwa kutumia modeli yetu bora. Tumechagua marekebisho kamili na sentensi zilizo na makosa ya aina mbalimbali. Kwa herufi nzito tunaangazia makosa makuu yanayofanya utabiri kuwa tofauti na rejeleo la kweli.

1. Input (Noisy): AnhaifiAbubakar Malami ,musulmin fulani, a ranar 17 gaAfrilunshekara ta 1967 a Birnin Kebbi, babban birnin JiharKebbi, Arewacin Najeria y.

Prediction: An haifi Abubakar Malami, musulmin fulani, a ranar 17 ga Afrilun shekara ta 1967 a Birnin Kebbi, babban birnin Jihar Kebbi, Arewacin Najeriya.

Reference: An haifi Abubakar Malami, musulmin fulani, a ranar 17 ga Afrilun shekara ta 1967 a Birnin Kebbi, babban birnin Jihar Kebbi, Arewacin Najeriya.

Tafsiri ya Kiingereza: Abubakar Malami, Mwislamu wa Kifulani, alizaliwa tarehe 17 Aprili, 1967, huko Birnin Kebbi, mji mkuu wa Jimbo la Kebbi, Kaskazini mwa Nigeria.

Uchunguzi: Utabiri huo unafanana na rejeleo, maana ya awali inahifadhiwa.

2. Input (Noisy): Transnistria ( Prid nsetrovie ), kuma anafurta Transdniestria, shi ne wani ɓangare na Moldova gabashin koginDniesterr kuma ( tun 1990 )a ka-ayyanadakuma fiyeko ƙasa da aiki zaman kanta a jihar ba ta re dda wani kasada kasa fitarwa da ga duk wanisarki jihar.

Prediction: Transnistria ( Pridnistria ), kuma ana furta Transnistria, shi ne wani ɓangare na Moldova gabashin kogin Dniester kuma ( tun 1990 ) aka-yayya da kuma fiye ko ƙasa da aiki zaman kanta a jihar ba tare da wani kasa da kasa fitarwa daga duk wani sarki jihar.

Reference: Transnistria ( Pridnestrovie ), kuma ana furta Transdniestria, shi ne wani ɓangare na Moldova gabashin kogin Dniester kuma ( tun 1990 ) a ka-ayyana da kuma fiye ko ƙasa da aiki zaman kanta a jihar ba tare da wani kasa da kasa fitarwa daga duk wani sarki jihar.

Tafsiri ya Kiingereza: Transnistria (Pridnestrovie), pia hutamkwa Transdniestria, ni sehemu ya Moldova mashariki mwa Mto Dniester na (tangu 1990) imetangazwa kama, kwa kiasi fulani, dola huru bila utambuzi wowote wa kimataifa kutoka kwa dola yoyote huru.

Uchunguzi: Modeli hufanya makosa katika kiwango cha huluki yenye jina, hutumia kibadala (halali) cha lugha nyingi (Pridnistria kutoka Kimasedonia) badala ya kibadala mahususi cha Kihausa (Pridnestrovie).

3. Input (Noisy): Kwararrunna'ura nadan adam (HMI) shine tsarin sarrafa allo nadijital ( ta mafahii da fasahar Ha ptic ) wanda kuma a karaba tare ad SF90Stradale.

Prediction: Kwararrun na 'ura na dan adam ( HMI ) shine tsarin sarrafa allo na dijital ( ta mafi fiye da fasahar Hapttic ) wanda kuma aka karaba tare da SF90 Stradale.

Reference: Kwararrun na'ura na dan adam (HMI) shine tsarin sarrafa allo na dijital (ta amfani da fasahar Haptic ) wanda kuma aka raba tare da SF90 Stradale.

Tafsiri ya Kiingereza: Human Machine Interface (HMI) ni mfumo wa kidijitali wa kudhibiti onyesho (unatumia teknolojia ya Haptic) ambao pia unashirikiwa na SF90 Stradale.

Uchunguzi: Maana asili imehifadhiwa, modeli inaleta mabadiliko ya njeo na usemi wa hali ya juu zaidi.

4. Input (Noisy): Dukena Courland ya kaf a sansaninSt.Andrea indaya sayi bayi kum aya say da kayan Ingilishi ,amma a ciki n Fabrairu 1660 ya sayar da wurin ga Dutch.

Prediction: Duk ne na Courland ya kafa sansanin St. Andrea inda ya sayi bayi kuma ya sayar da kayan Ingilishi, amma a cikin Fabrairu 1660 ya sayar da wurin ga Dutch.

Reference: Duke na Courland ya kafa sansanin St. Andrea inda ya sayi bayi kuma ya sayar da kayan Ingilishi, amma a cikin Fabrairu 1660 ya sayar da wurin ga Dutch.

Tafsiri ya Kiingereza: Duke wa Courland alianzisha ngome ya St. Andrea ambapo alinunua watumwa na kuuza bidhaa za Kiingereza, lakini mnamo Februari 1660 aliuza eneo hilo kwa Waholanzi.

Uchunguzi: Modeli inabadilisha kiima cha sentensi ("Duke of Courland" na "All of Courland", ikichanganya "Duke" na neno la Kihausa "duk" linalotafsiriwa kuwa "wote") na kufanya sentensi kuwa isiyo ya kisarufi na ngumu kusoma.

5. Input (Noisy): Hydrogen chloride, acetic acid, da mai yawansauran Brønsted-Lowry aci d ba zasu iya samar da haɗin kai tare da nau 'in electron ba, duk da haka, don haka ba Lewis acid ba ne.

Prediction: Hy ( Sin, acetic acid, da mai yawan wasa na (n ƙungiya-L purposery aci da ba za su iya samar da haɗin kai tare da nau 'in, duk da haka, don ba haka ba acid ba ne.

Reference: Hydrogen chloride, acetic acid, da mafi yawan sauran Brønsted-Lowry acid ba za su iya samar da haɗin kai tare da nau 'in electron ba, duk da haka, don haka ba Lewis acid ba ne.

Tafsiri ya Kiingereza: Kloridi ya hidrojeni, asidi asetiki, na asidi nyingine nyingi za Brønsted-Lowry haziwezi kuunda vifungo vya uratibu na jozi za elektroni, kwa hivyo, si asidi za Lewis.

Uchunguzi: Maana imebadilika kutoka kwa awali. Ingawa ingizo linaeleweka kabisa, utabiri wa modeli unakuwa usio na mantiki kabisa (utabiri wa modeli unatafsiriwa takriban kuwa "Hy (China, acetic acid, and the very playful of the (n L-team purposery to eat with the possibility of providing cooperation together with the type, even though, therefore it is not an acid.")

## C GPT Ingizo la Marekebisho Bila Mfano

You will be given a sentence in Hausa and your task is to automatically correct it. Please respect the following indications:

1. Read the sentence carefully, analyze it to understand it's context.

2. Correct any grammatical, spelling, or punctuation errors in the sentence.

3. Ensure that the corrected sentence maintains the original meaning and context.

4. Provide the corrected sentence as your output without any additional explanations or comments.

5. Do not change the structure of the sentence more than necessary to correct the errors.

## D LLM Maelekezo ya SFT

### Instruction:

Correct the noisy Hausa text below into a clean, grammatically correct version. Do not change the structure of the sentence.

### Input:

{noisy}

### Response:

## E LLM Ingizo la Tafsiri

You are a professional translator specializing in Hausa to English translation. You will receive text in Hausa that may contain informal language, colloquialisms, and errors.

Your task:

1. Translate the provided Hausa text to English accurately

2. Preserve the meaning and tone of the original text

3. For "noisy input": Translate as-is, maintaining any informal language or errors in meaning but translate them to English

4. For "clean input": Translate the clean, corrected version naturally Guidelines:

Maintain natural English flow while staying faithful to the Hausa original

Keep cultural context and idioms where possible

If text contains code-switching, translate only the Hausa portions

Do not add explanations or notes, only provide the translation

Preserve any numbers, names, or specific terms as they appear
