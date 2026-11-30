> Machine translation (sw) of "A Morpho-Syntactically Annotated Corpus of Ògè Folk Narratives with a Focus on Nominal Structure" by Priscilla Adenuga, https://aclanthology.org/2026.rail-1.1/, licensed Creative Commons Attribution-NonCommercial 4.0 International (https://creativecommons.org/licenses/by-nc/4.0/). Translation by Ernst van Gassen (Arktos AI Lab), made with open models (fix-deepseek-v4-pro, glossary, madlad-7b, qwen3.6-27b, rescue-deepseek-v4-pro); checked against the original by automated review, and sentences with errors were replaced by another open-model translation; not reviewed by a human; changes were made.

## Korasi Iliyofafanuliwa kwa Kimofosintaksia ya Hadithi za Kiasili za Ògè, Ikilenga Muundo wa Nomino

Priscilla Adenuga

**Taasisi**  
Priscilla Lola Adenuga  
Independent Researcher  
Wiesbaden, Germany  


## Muhtasari

Makala haya yanawasilisha korasi ya kimofosintaksia iliyofafanuliwa kwa mikono ya Ògè, lugha ya kiasili yenye rasilimali chache inayozungumzwa nchini Nigeria. Korasi hiyo ina simulizi kumi za kienyeji (takriban tokeni 4,667) zilizokusanywa kwa ajili ya uchunguzi wa muundo wa nomino. Ufafanuzi unaongozwa na wataalamu na unajumuisha uwekaji alama wa aina za maneno katika kiwango cha tokeni pamoja na mfumo uliopangwa wa uainishaji wa kirai kibainishi (DP) ulioundwa ili kunasa miundo ya nomino mahususi kwa lugha. Mpango huo unatofautisha kati ya nomino tupu na virai vya nomino vilivyorekebishwa, ukionyesha sifa kuu ya kimuundo ya Ògè: maumbo ya nomino hubaki imara kimofolojia katika miktadha yote, huku virekebishaji vikionyesha tofauti za kimaumbo na kimsimamo zinazochangia urejelezi, ubainifu, na umashuhuri wa kidiskosi. Tabaka la uainishaji wa DP husimba miundo ya nomino rahisi na changamano, kuwezesha uchanganuzi wa kimfumo wa muundo wa ndani wa virai. Imeundwa kama rasilimali ya kidijitali inayoweza kutumika tena, korasi hiyo inasaidia uwekaji tagi wa kimofosintaksia, utambuzi wa mipaka ya virai vya nomino, na uundaji wa kielelezo wa muundo wa nomino katika mazingira ya NLP yenye rasilimali chache. Seti ya data iliyofafanuliwa itapatikana kwa umma kupitia hazina ya SADiLaR. Kazi hii inaonyesha jinsi uchanganuzi wa kiisimu elezi unavyoweza kuongoza ubuni wa ufafanuzi na inatoa mfumo unaoweza kuigwa wa kuunda rasilimali zilizopangwa kwa lugha za Afrika zenye uhaba wa rasilimali.

## Maneno Muhimu

Ògè, NLP ya rasilimali chache, korasi iliyofafanuliwa, muundo wa nomino, lugha za Afrika

## 1. Utangulizi

Lugha nyingi za kiasili za Afrika zinaendelea kuwa na upungufu mkubwa wa rasilimali kuhusu data za kiisimu zinazopatikana kwa umma na zana za kikompyuta (Joshi et al., 2020; Martin et al., 2022). Ukosefu wa korasi zilizopangwa na kufafanuliwa unazuia utafiti wa kiisimu elezi na uundaji wa mifumo ya Uchakataji wa Lugha Asilia (NLP) kwa lugha hizi. Haja ya uundaji wa rasilimali unaozingatia taaluma ya isimu imetambuliwa kwa mapana kama jambo la msingi katika kukabiliana na pengo hili (Joshi et al., 2020; Martin et al., 2022).

Ògè, lugha ya kiasili inayozungumzwa nchini Nigeria na inayomilikiwa na familia ya Benue-Congo, inadhihirisha changamoto hizi. Ingawa lugha zinazohusiana kitipolojia kama vile Yorùbá zimepata uangalizi unaoongezeka katika utafiti unaotegemea korasi na wa kikompyuta, Ògè haina rasilimali zilizofafanuliwa zinazopatikana kidijitali. Kwa hiyo, kuunda rasilimali zilizopangwa kwa Ògè ni muhimu si tu kwa madhumuni ya uhifadhi wa nyaraka, bali pia kwa kupanua ufikiaji wa kitipolojia na wa kikompyuta wa lugha ndogo za kiasili za Afrika ndani ya nafasi ileile ya kiisimu. Licha ya kuonyesha mfumo wa nomino tajiri unaohusisha nomino, viwakilishi, vibainishi, nambari, na virekebishi, Ògè haina korasi zilizofafanuliwa zinazoweza kusaidia uchambuzi wa kiisimu wa kimfumo au uundaji wa kikompyuta. Katika mazungumzo ya masimulizi, misemo ya kinomino hutokea kama nomino tupu na pia kama virai vya nomino vilivyorekebishwa, na hivyo kuibua maswali muhimu kuhusu usimbaji wa kimuundo wa rejeleo, ubainifu, na umashuhuri wa mazungumzo. Sifa hizi zinahitaji mikakati ya ufafanuzi ambayo inazingatia muundo wa ndani ya lugha badala ya kurithiwa moja kwa moja kutoka kwa mifumo ya lugha yenye rasilimali nyingi. Makala hii inawasilisha korasi iliyofafanuliwa kimofosintaksia ya masimulizi kumi ya kitamaduni ya Ògè iliyoundwa kunasa muundo wa nomino katika mazungumzo ya kiasili. Korasi hii ina takriban tokeni 4,667 na imefafanuliwa kwa mkono kwa lebo za aina za maneno katika kiwango cha tokeni na mfumo wa uainishaji wa Kirai Kibainishi (DP) ulio na muundo. Sifa kuu ya mpango wa ufafanuzi ni tofauti ya wazi kati ya nomino tupu na virai vya nomino vilivyorekebishwa, ikionyesha uthabiti wa kimofolojia wa maumbo ya nomino na tofauti za kimuundo za virekebishi. Kwa kuunganisha uchanganuzi wa kiisimu wa kifafanuzi na ufafanuzi ulio na muundo, rasilimali hii inatoa miundombinu ya msingi kwa utafiti wa kiisimu na matumizi ya baadaye ya NLP katika mazingira yenye rasilimali chache. Kwa mapana zaidi, kazi hii inachangia juhudi zinazoendelea za kuunda rasilimali za lugha za ubora wa juu, zinazoweza kutumika tena, na zenye msingi wa kiisimu kwa lugha za kiasili za Kiafrika.

## 2. Mazingira ya Lugha ya Ògè

Ògè ni lugha ya kiasili inayozungumzwa nchini Nigeria na ni ya familia ya lugha ya Benue-Congo. Inashiriki sifa za kitipolojia, ikiwemo mpangilio wa maneno wa SVO, na lugha za kieneo zilizo na nyaraka bora zaidi ndani ya nafasi ileile ya kiisimu. Tofauti na lugha hizi, hata hivyo, Ògè haina rasilimali zilizo na maelezo zinazopatikana kidijitali, jambo linalosisitiza hitaji la uundaji wa rasilimali uliopangwa unaolenga lugha ndogo za kiasili.

Utafiti huu unazingatia hasa mfumo wa nomino wa Ògè, ambao una jukumu kuu katika usimbaji wa rejeleo na ufuatiliaji wa washiriki katika mazungumzo ya kisimulizi. Misemo ya kinomino katika Ògè inajumuisha nomino, viwakilishi, viainishi, nambari, na virekebishi vya kivumishi. Sifa moja dhahiri ya kimuundo ya lugha hii ni kwamba nomino zinaweza kutokea kama maumbo tupu au ndani ya virai vya nomino vilivyorekebishwa. Muhimu zaidi, umbo la kimofolojia la nomino linabaki thabiti katika miktadha hii: nomino hazipiti mabadiliko ya wazi ya kimofolojia zinapotokea pamoja na au bila virekebishaji. Kinyume chake, vibainishi vya nomino huonyesha tofauti za kimaumbo na kimaeneo kutegemea mazingira ya kisintaksia na semantiki. Nomino pekee huthibitishwa mara kwa mara katika diskosi ya masimulizi na zinaweza kufasirika kikamilifu katika muktadha. Virai vya nomino vilivyorekebishwa huanzisha taarifa za ziada za kifafanuzi, kikiasi, au kilinganishi ambazo huboresha ufasiri. Ingawa vibainishi havitakiwi kwa lazima kwa ufasiri wa kirejeleo, usambazaji wake huakisi mazingatio ya kiwango cha diskosi kama vile ubainifu, mkazo, na utofautishaji miongoni mwa washiriki. Sifa hizi za kimaumbo hufanya kikoa cha nomino katika Ògè kufaa hasa kwa ufafanuzi lengwa na uchunguzi wa kimfumo unaotegemea korasi.

## 3. Kazi Zinazohusiana

Uendelezaji wa rasilimali za lugha zilizofafanuliwa umetambuliwa kwa upana kama sharti la awali kwa utafiti wa kiisimu wa kifafanuzi na uchakataji wa lugha asilia, hasa kwa lugha za asili za Kiafrika na lugha nyingine zenye rasilimali chache (Joshi et al., 2020; Martin et al., 2022). Juhudi kadhaa zimelenga mbinu shirikishi na zenye kuongozwa na isimu kwa uendelezaji wa rasilimali za lugha za Kiafrika (Nekoto et al., 2020). Kazi za awali zimesisitiza kwamba mifumo ya ufafanuzi iliyoundwa kwa ajili ya lugha yenye rasilimali nyingi haichukui kikamilifu sifa za kimaumbo za lugha zenye rasilimali chache kila mara (Bird, 2009). Mipango mikubwa ya lugha nyingi kama vile Universal Dependencies hutoa miundombinu muhimu ya lugha mtambuka, lakini urekebishaji mahususi wa lugha bado ni muhimu (Zeman et al., 2020). Licha ya juhudi hizi, korasi zinazopatikana kwa lugha za asili za Afrika bado zina ukomo wa kina cha ufafanuzi, hasa kuhusu tofauti za kina za nomino. Kazi hii inachangia katika eneo hili kwa kutoa korasi iliyofafanuliwa inayolenga nomino ya masimulizi ya Ògè iliyojengwa katika uchambuzi wa lugha ya kifafanuzi.

## 4. Maelezo ya Korasi

Mkusanyiko huu unajumuisha hadithi kumi za watu wa Ògè zilizokusanywa kama sehemu ya utafiti wa kuelezea wa muda mrefu kuhusu muundo wa majina. Maandiko hayo ni ya aina ya ngano simulizi na yanaakisi mila za masimulizi zilizojikita katika utamaduni ndani ya jamii ya wazungumzaji. Yalinakiliwa kutoka kwa usemi uliorekodiwa na baadaye kutayarishwa kwa ufafanuzi wa lugha. Korasi ya sasa inawakilisha kikundi kidogo kilichochaguliwa na kufafanuliwa kwa utaratibu cha kundi pana la data za Ògè zilizokusanywa katika miongo kadhaa ya utafiti wa uwandani. Uteuzi wa masimulizi kumi unaonyesha usawa kati ya ubora wa data na uwezekano wa ufafanuzi, kwani korasi ilifafanuliwa kwa mikono kwa kutumia mbinu inayoongozwa na wataalamu. Maandishi yalichaguliwa kulingana na ubora wa uandishi, ukamilifu, na uwakilishi wa mazungumzo ya hadithi.

Seti ya data iliyofafanuliwa ina takriban tokeni 4,667 katika masimulizi kumi, ikiwa na wastani wa takriban tokeni 467 kwa kila matini. Masimulizi hayo yanatofautiana kwa urefu na yanajumuisha vifungu vya maelezo na sehemu za mazungumzo, hivyo kutoa mazingira mbalimbali ya mazungumzo ambamo misemo ya kinomino hutokea. Tokeni za nomino (nomino na viwakilishi) zinajumuisha sehemu kubwa ya korasi, zikionyesha msisitizo wa kisimulizi kwa washiriki na ufuatiliaji wa marejeleo. Usambazaji huu unatoa msingi tajiri wa kijarabati wa kuchunguza tofauti kati ya nomino tupu na virai vya nomino vilivyorekebishwa katika mazungumzo yanayotokea kiasilia.

Unukuzi ulifuata uwakilishi thabiti wa othografia unaopatana na miongozo iliyoimarishwa ya kimaelezo kwa Ògè. Urekebishaji mdogo ulifanywa ili kuhakikisha uthabiti kati ya matini katika visa vya tofauti za othografia. Hakuna kurahisisha kwa kimuundo au marekebisho ya bandia ya masimulizi yaliyoanzishwa. Ingawa mifano iliyochochewa ilishauriwa wakati wa uchanganuzi wa kiisimu ili kufafanua tofauti katika urekebishaji wa nomino, korasi iliyofafanuliwa yenyewe ina data asilia ya masimulizi pekee. Nyenzo zilizochochewa zilitengwa kwa makusudi ili kuhifadhi uadilifu wa mazungumzo ya hiari ndani ya seti ya data. Unukuzi ulifanywa na wazungumzaji waliofunzwa wa lugha na kupitiwa kwa uthabiti. Maamuzi ya ufafanuzi yaliangaliwa kwa kurudia ili kuhakikisha uaminifu katika maandiko.

## 5. Mpango wa Ufafanuzi

Korasi imefafanuliwa kwa mikono kwa kutumia mbinu inayoongozwa na wataalamu iliyoarifiwa na uchanganuzi wa awali wa maelezo wa muundo wa nomino wa Ògè. Ufafanuzi ulifanywa katika kiwango cha tokeni na unajumuisha uwekaji tagi wa aina za maneno katika madarasa yote ya maneno. Tokeni ziligawanywa kulingana na mipaka ya maneno ya kiothografia iliyowekwa wakati wa unukuzi. Data zilizofafanuliwa zimepangwa katika muundo wa jedwali ulio na mpangilio, ambapo kila tokeni inahusishwa na lebo yake ya aina za maneno (POS) na lebo ya uainishaji wa DP. Mpango wa ufafanuzi unapeana kategoria za aina za maneno kwa nomino, viwakilishi, vibainishi, vivumishi, vitenzi, na vipengele vingine vya kazi. Ingawa tokeni zote hupokea lebo za POS ili kuhifadhi ukamilifu wa kimuktadha, lengo kuu la uchanganuzi la ufafanuzi liko katika kategoria za nomino, yaani nomino, viwakilishi, vibainishi, na virekebishi vya nomino.

Kipengele kikuu cha mpango huo ni uwekaji alama wazi wa nomino tupu kinyume na virai vya nomino vilivyorekebishwa. Nomino tupu zinatambuliwa kama vichwa vya nomino vinavyojitokeza bila urekebishaji wa wazi ndani ya muktadha wao wa kisintaksia wa karibu. Vishazi vya nomino vilivyorekebishwa vinafafanuliwa kwa uwekaji alama wazi wa vipengele vya kurekebisha na uhusiano wake wa kimuundo na nomino kichwa.

Kwa sababu maumbo ya nomino katika Ògè yanabaki imara kimofolojia katika miktadha yote, umakini maalum ulitolewa katika kutambua tofauti za virekebishi na kuhakikisha uainishaji thabiti. Maamuzi ya ufafanuzi yaliongozwa na vigezo vya maelezo vilivyoanzishwa wakati wa uchanganuzi wa awali wa kiisimu. Kesi za pembeni zilipitiwa mara kwa mara katika matini mbalimbali ili kudumisha uthabiti. Mwongozo wa ufafanuzi ulioandikwa ulitengenezwa ili kuhakikisha utumiaji wa kimfumo wa fasili za kategoria katika korasi nzima. Mifano iliyopatikana kutokana na masimulizi yale yale ilishauriwa wakati wa ufafanuzi ili kutatua kesi zenye utata na kuthibitisha tafsiri za kimuundo. Hata hivyo, nyenzo hizi zilizokusanywa kwa kuwahoji wazungumzaji hazikujumuishwa katika korasi yenyewe. Mbinu hii ilihakikisha kwamba ufafanuzi ulibaki katika misingi ya mazungumzo asilia huku ukinufaika na uthibitishaji wa kiisimu uliodhibitiwa.

## 5.1 Mfumo wa Uainishaji wa DP

Kando na uwekaji tagi wa aina za maneno na ufafanuzi wa kiwango cha nomino, korasi inajumuisha mfumo wa uainishaji uliopangwa wa Virai Vibainishi (DPs). Mfumo huu unajengwa juu ya mikataba iliyoimarishwa ya ufafanuzi wa maneno na vifupisho, hasa Kanuni za Leipzig za Ufafanuzi na mapendekezo yanayohusiana ya ufafanuzi wa kimofolojia (k.m., Corbett, 2000; Corbett, 2006; Creissels, 2006), huku ukizirekebisha kulingana na sifa za kimuundo za misemo ya kinomino ya Ògè. Mfumo wa uainishaji unatofautisha kati ya miundo sahili na changamano ya DP iliyothibitishwa katika masimulizi. Vikategoria vinajumuisha viwakilishi huru, nomino tupu, viashiria, vikadirifu, nambari (kardinali na ordinali), na miundo ya kinomino yenye vipengele vingi. DP changamano zinasimbwa kupitia lebo za kiunzi zinazoakisi muundo wao wa ndani, kama vile:

N (Nomino)

BARE N (Nomino Tupu)

N + A (Nomino + Kivumishi)

N + PRO (Nomino + Kiwakilishi)

D + N (Kionyeshi + Nomino)

CARD + N (Kardinali + Nomino)

Q + N (Kikadirifu + Nomino)

N + N (Nomino + Nomino)

Miundo yenye vipengele vingi (k.m., D + N + N + PRO)

Ili kuonyesha zaidi mpango wa ufafanuzi, Jedwali 1 linatoa mifano wakilishi ya usanidi uliochaguliwa wa DP ulioonekana katika korasi.

p03-01.png

Jedwali 1: Mifano ya mipangilio ya virai vibainishi katika korasi ya Ògè

Matumizi ya mikataba ya ufupisho wa kimfumo huhakikisha ulinganifu na mazoea mapana ya ufafanuzi wa kimofolojia huku yakiruhusu uzani toshelevu wa kunasa mifumo ya DP mahususi kwa lugha. Badala ya kuweka violezo vya kisintaksia vilivyofafanuliwa nje, mpango huu unaakisi kanuni za usambazaji zilizotazamwa katika korasi. Safu hii ya uainishaji wa DP inakamilisha uwekaji tagi wa POS katika kiwango cha tokeni kwa kutoa taarifa za kimuundo kuhusu utungaji wa virai nomino. Inawezesha uchanganuzi wa kiasi wa utata wa DP na kurahisisha uundaji wa kikokotozi wa baadaye wa muundo nomino katika Ògè.

## 5.2 Usambazaji wa Aina za DP katika Korasi

Mfumo wa uainishaji wa DP unawezesha uchunguzi wa kiasi wa mipangilio ya kirai cha nomino katika korasi nzima. Ukaguzi wa awali wa data iliyoanishwa unaonyesha kwamba nomino tupu na miundo rahisi ya nomino-kivumishi ni miongoni mwa aina za DP zinazojitokeza mara nyingi zaidi. Miundo yenye vipengele vingi inayohusisha viashiria, nambari, viwakilishi, na vivumishi pia hutokea, hasa katika miktadha ya kifafanuzi au ya kulinganisha ndani ya masimulizi. Ingawa korasi haikubuniwa kama uchunguzi wa kitakwimu wa marudio ya DP, ufafanuzi unaonyesha mifumo ya usambazaji iliyopangika. Nomino tupu mara nyingi hutokea katika miktadha ambapo virejelewa vimeshatolewa katika mazungumzo au vinaweza kurejeshwa kimuktadha. DP zilizobadilishwa huwa zinatokea katika mazingira yanayohitaji utofautishaji, mkazo, au uelezo wa kina. Uwepo wa virai vibainishi (DP) changamano kimuundo, ikijumuisha miundo yenye vipashio vingi (k.m., kiashiria + nomino tupu + kiwakilishi), unaonyesha kwamba muundo wa kinomino wa Ògè unaonyesha mpangilio wa ndani unaoweza kunaswa kwa utaratibu kupitia ufafanuzi. Utofauti huu wa kisambazaji unaimarisha umuhimu wa kujumuisha uainishaji wa kiwango cha DP pamoja na uwekaji tagi wa POS wa kiwango cha tokeni.

Uchambuzi wa baadaye wa kiasi wa korasi hii unaweza kuchunguza zaidi uhusiano kati ya utata wa DP na kazi ya kimazungumzo, hivyo kueneza matumizi ya rasilimali hiyo katika uigaji wa kikompyuta wa muundo wa kirai cha nomino.

## 6. Urekebishaji wa Nomino na Nomino Tupu katika Ògè

Misemo ya kinomino katika masimulizi ya Ògè hutokea kama nomino tupu na pia kama virai vya nomino vilivyorekebishwa. Sifa kuu ya kimuundo inayoonekana katika korasi ni kutobadilika kwa kimofolojia kwa maumbo ya nomino katika mazingira haya. Uboreshaji wa kirejeleo hupatikana kupitia uongezaji wa vipashio vya kurekebisha huku kichwa cha nomino kikisalia kuwa thabiti kirasmi. Nomino tupu hupatikana mara kwa mara katika masimulizi na zinaweza kufasiriwa kikamilifu katika muktadha. Kwa kawaida hutokea pale ambapo virejelewa vimetolewa katika mazungumzo au vinaweza kurejeshwa kimuktadha, na katika hali kama hizo kichwa nomino pekee kinatosha kutambua kirejelewa kilichokusudiwa. Ukaguzi wa awali wa korasi unapendekeza kwamba miundo ya nomino tupu inajumuisha sehemu kubwa ya matukio ya nomino, hasa katika miktadha ya ufuatiliaji wa washiriki ndani ya mazungumzo ya masimulizi. Virai nomino vilivyorekebishwa, kinyume chake, huleta maelezo ya kifafanuzi, ya kulinganisha, au ya kukadiria ambayo huboresha ufasiri. Virekebishi nomino huchangia katika ubainifu, msisitizo, na utofautishaji kati ya huluki. Usambazaji wake si wa kiholela; badala yake, virekebishi huelekea kutokea katika miktadha ambapo wazungumzaji wanalenga kuangazia sifa muhimu, kuondoa utata wa kirejelewa, au kuashiria umashuhuri wa masimulizi. Data kwa hiyo inapendekeza kwamba urekebishaji nomino katika Ògè una tabaka za kimuundo badala ya kusimbwa kimofolojia: tofauti za semantiki na za mazungumzo hutimizwa kupitia muundo wa kiunzi badala ya ubadilishaji wa vichwa. Kwa mtazamo wa ufafanuzi, kutofautisha kati ya nomino tupu na vishazi nomino vilivyorekebishwa kulihitaji vigezo vya kimuundo badala ya vya kiwango cha juu juu. Kwa sababu maumbo ya nomino hayabadiliki kimofolojia katika miktadha tofauti, uwepo au kutokuwepo kwa urekebishaji lazima ubainishwe kupitia mpangilio wa kisintaksia na tafsiri ya kimuktadha. Mbinu hii ya kimuundo iliongoza usimbaji dhahiri wa nomino tupu na vipengele vya kirekebishaji ndani ya mpango wa ufafanuzi.

## 6.1 Mfano wa Kielelezo Uliotolewa Ufafanuzi

Ili kuonyesha mpango wa ufafanuzi na tofauti kati ya nomino tupu na virai vya nomino vilivyorekebishwa, zingatia dondoo zifuatazo kutoka kwenye korasi.

p04-01.png

Katika sentensi hii, ùwà 'shamba' hufanya kazi kama nomino tupu. Kirai kibainishi (DP) kinajumuisha tu kichwa cha kinomino bila kibainishi, nambari, au urekebishaji wa kivumishi. Nomino huhifadhi umbo lake la kawaida la kimofolojia, na tafsiri hutegemea ujuzi wa muktadha ndani ya simulizi.

p04-02.png

Hapa, kirai nomino kinajumuisha kirekebishi cha ukadirifu. Kichwa cha nomino huonekana katika umbo lake thabiti la kimofolojia, huku kipengele cha kurekebisha kikichangia ubainifu wa ziada wa semantiki. Ndani ya mpango wa ufafanuzi, nomino huwekwa lebo kama NOUN, na kirekebishi kinasimbwa kama sehemu ya muundo wa DP uliopangwa unaoakisi muundo wake wa ndani.

p04-03.png

Katika mfano huu, kishazi nomino kina vipengele vingi, kikionyesha muundo changamano zaidi wa DP. Ufafanuzi hunasa kichwa cha nomino na muundo wa ndani wa vipengele vya kurekebisha. Katika korasi, tofauti kama hizo huwekwa alama kwa utaratibu: nomino tupu hufafanuliwa kama vichwa vya nomino bila vitambulisho vya kirekebishi vinavyohusiana, ilhali virai vya nomino vilivyorekebishwa hujumuisha usimbaji dhahiri wa vipengele vya kirekebishi na uhusiano wake wa kimuundo na nomino kichwa. Mifano hii inaonyesha jinsi ufafanuzi unavyonasa utofauti wenye maana kimuundo huku ukihifadhi uthabiti wa umbo la kichwa.

## 6.2 Changamoto za Ufafanuzi na Maarifa ya Kiisimu

Mchakato wa ufafanuzi ulifichua changamoto zinazosisitiza umuhimu wa usanifu wa korasi unaozingatia isimu kwa lugha zenye rasilimali chache. Kama ilivyobainishwa katika kazi za awali, mifumo ya ufafanuzi iliyotengenezwa kwa lugha yenye rasilimali nyingi haihamishiki kwa urahisi kila mara kwa mifumo tofauti kimuundo (Bird, 2009; Zeman et al., 2020). Katika Ògè, kutokuwepo kwa ubadilishaji dhahiri wa kimofolojia kati ya miktadha tupu na iliyorekebishwa kunamaanisha kuwa urekebishaji hauwezi kutambuliwa kupitia mofolojia ya uso pekee. Badala yake, mpangilio wa kimuundo na muktadha wa mazungumzo lazima uongoze maamuzi ya ufafanuzi. Changamoto moja ya mara kwa mara ilihusisha kutofautisha miundo ya kirekebishi iliyounganishwa kwa karibu na mifuatano inayoweza kuwa imeimarishwa kimsamiati. Katika visa fulani, vipengele vya virekebishaji huonekana karibu na nomino na kuonyesha upungufu wa utofautishaji wa kifonolojia au wa kiothografia, na hivyo kuibua maswali ya ugawaji na ya kategoria. Masuala sawa ya ugawaji yameandikwa katika juhudi za ufafanuzi kwa lugha zenye mofolojia tajiri na zenye rasilimali chache (Bender, 2011). Visa hivi vilihitaji ulinganishaji wa mara kwa mara wa matini mbalimbali na ushauri wa data iliyokusanywa ili kuhakikisha uthabiti.

Changamoto nyingine ilihusu ufasiri unaozingatia muktadha wa mazungumzo. Nomino tupu zinaweza kufanya kazi kwa njia tofauti kulingana na iwapo kirejelewa kimetambulishwa hivi karibuni, kimetajwa hapo awali, au kinajitokeza kimuktadha. Ingawa hadhi ya kimazungumzo haijasimbwa moja kwa moja katika safu ya ufafanuzi, maamuzi ya ufafanuzi yalifafanuliwa na muktadha wa masimulizi ili kuhakikisha utambuzi sahihi wa vichwa vya nomino na miundo ya virekebishaji. Mwingiliano kati ya muundo wa nomino na umashuhuri wa kimazungumzo ni muhimu katika uundaji wa mfano wa marejeleo (Joshi et al., 2020), na kuimarisha umuhimu wa ushabaha wa muundo katika ufafanuzi wa korasi.

Kwa pamoja, uchunguzi huu unaonyesha kwamba ufafanuzi sahihi wa muundo wa nomino wa Ògè unahitaji vigezo vya kimuundo na vinavyozingatia mazungumzo badala ya uchunguzi wa kimofolojia pekee. Korasi inayotokana huakisi tofauti za ndani ya lugha huku ikibaki inafaa kwa uundaji wa kikokotozi na utumiaji tena katika miktadha ya NLP yenye rasilimali chache.

## 7. Kesi za Matumizi ya NLP na Athari Zake

Korasi iliyofafanuliwa inasaidia uwekaji tagi za kimofosintaksia na utambuzi wa virai vya nomino katika mazingira yenye rasilimali chache. Kwa sababu mipaka ya DP na muundo wa ndani vimesimbwa kwa uwazi, seti ya data inaweza kutumika kama nyenzo ya mafunzo ya kisimamiwa kwa utambuzi wa mipaka ya virai vya nomino, uwekaji lebo wa mfuatano, na majaribio ya uchanganuzi wa kimuundo. Uwekaji alama wa wazi wa vichwa nomino na vipashio vya virekebishi hutoa pembejeo iliyopangwa inayofaa kwa uundaji wa muundo wa ndani wa DP na ufuatiliaji wa rejeleo.

Kama rasilimali yenye msingi wa kiisimu, korasi hutoa msingi kwa matumizi ya NLP yanayohusisha Ògè na lugha asilia za Kiafrika zinazohusiana. Uthabiti wa kimofolojia wa maumbo ya nomino, ukichanganywa na tofauti katika utambulishaji wa virekebishi, hutoa mazingira yaliyodhibitiwa kwa ajili ya kuchunguza uundaji wa muundo nomino katika miktadha yenye rasilimali chache. Tofauti ya wazi kati ya nomino tupu na virai vya nomino vilivyorekebishwa inaweza kuwezesha mbinu za kisimamiwa au za Ujifunzaji hamishi kwa uundaji wa muundo nomino. Zaidi ya hayo, seti ya data inaweza kusaidia utafiti linganishi katika lugha za kiasili za Kiafrika zinazoonyesha mifumo sawa ya nomino

## 8. Maadili, Mipaka, na Upatikanaji wa Data

Korasi hii ina masimulizi ya kiasili yaliyojikita katika utamaduni yaliyorekodiwa ndani ya jamii ya wazungumzaji. Maandiko hayana taarifa nyeti za kibinafsi, na hakuna data za kibinafsi zinazoweza kutambulika zilizojumuishwa. Masimulizi hayo yanawakilisha nyenzo za kimapokeo za mdomo badala ya masimulizi ya kisasa ya kibinafsi. Rasilimali hii inakusudiwa kusaidia juhudi za uhifadhi wa lugha na uhifadhi wa kidijitali huku ikiheshimu umiliki wa jamii wa maarifa ya kitamaduni.

Toleo la sasa lina takriban tokeni 4,667 na linazingatia hasa muundo wa nomino na ufafanuzi wa kiwango cha DP. Ingawa uwekaji tagi wa aina za maneno unatolewa kwa tokeni zote, ufafanuzi wa kina wa utegemezi wa kisintaksia na vipengele vya kiwango cha mazungumzo havijajumuishwa katika hatua hii. Simulizi zilizofafanuliwa zinawakilisha toleo la awali lililotolewa kutoka kundi pana la data za Ògè zilizokusanywa kwa miongo kadhaa, zikiwemo nyenzo za ziada za simulizi na zilizochochewa. Kazi ya baadaye itapanua mfumo wa ufafanuzi kwa maandiko zaidi ndani ya hifadhi hii kubwa zaidi. Korasi iliyofafanuliwa itawekwa katika hazina ya SADiLaR katika muundo wa kidijitali uliopangwa unaofaa kwa matumizi tena. Toleo litajumuisha maandiko yaliyofafanuliwa pamoja na nyaraka za mpango wa ufafanuzi na mfumo wa uainishaji wa DP ili kuwezesha uzalishaji tena na utafiti zaidi.

## 9. Hitimisho

Makala hii imewasilisha korasi ya kimofosintaksia iliyofafanuliwa kwa mikono ya hadithi kumi za kifasihi za Ògè (takriban tokeni 4,667), ikiwa na mkazo uliopangwa kwenye misemo ya kinomino. Rasilimali hii inachanganya uwekaji tagi wa aina za maneno katika kiwango cha tokeni na mfumo wa uainishaji wa DP wenye msingi wa kiisimu ambao unatofautisha kwa uwazi kati ya nomino tupu na virai vya nomino vilivyorekebishwa. Kwa kunasa mipangilio ya nomino rahisi na changamano, korasi hii inaandika sifa za kimuundo muhimu kwa rejeleo na mpangilio wa mazungumzo katika Ògè.

Muundo wa ufafanuzi unaonyesha jinsi uchanganuzi wa kiisimu wa maelezo ya kina unavyoweza kuchangia uundaji wa rasilimali za kidijitali zinazoweza kutumika tena kwa lugha zenye rasilimali chache. Kama seti ya data inayopatikana kwa umma, korasi hii inatoa miundombinu ya msingi kwa kazi za kikompyuta kuhusu Ògè, ikijumuisha uwekaji tagi wa kimofosintaksia, utambuzi wa mipaka ya virai vya nomino, na uigaji wa muundo wa nomino katika mazingira yenye rasilimali chache. Kwa mapana zaidi, kazi hii inasaidia juhudi zinazoendelea za kupanua rasilimali za kidijitali zilizopangwa kwa ajili ya lugha za kiasili za Kiafrika na kuimarisha uwepo wao katika utafiti wa kikompyuta.

## 10. Marejeo

Bender, E. M. (2011). On Achieving and Evaluating Language-independence in NLP. Linguistic Issues in Language Technology, 6.

Bird, S. (2009). Last Words: Natural Language Processing and Linguistic Fieldwork. Computational Linguistics, 35(3), 469-474.

Corbett, G. G. (2000). Number. Cambridge University Press.

Corbett, G. G. (2006). Agreement. Cambridge: Cambridge University Press.

Creissels, D. (2006). Syntaxe générale une introduction typologique 1: catégories et constructions.

Lehmann, C. (1982). Directions for Interlinear Morphemic Translations. Folia Linguistica, 16.

Joshi, P., Santy, S., Budhiraja, A., Bali, K., & Choudhury, M. (2020, July). The State and Fate of Linguistic Diversity and Inclusion in the NLP World. In Proceedings of the 58th Annual Meeting of the Association for Computational Linguistics (pp. 6282-6293).

Orife, I., Kreutzer, J., Sibanda, B., Whitenack, D., Siminyu, K., Martinus, L., Ali, J. T., Abbott, J., Marivate, V., Kabongo, S., Meressa, M., Murhabazi, E., Ahia, O., Van Biljon, E., Ramkilowan, A., Akinfaderin, A., Öktem, A., Akin, W., Kioko, G., . . . Bashir, A. (2020). Masakhane - Machine Translation for Africa. ArXiv. https://arxiv.org/abs/2003.11529

Nekoto, W., Marivate, V., Matsila, T., Fasubaa, T., Fagbohungbe, T., Akinola, S. O., ... & Bashir, A. (2020). Participatory Research for Lowresourced Machine Translation: A Case Study in African Languages. In Findings of the Association for Computational Linguistics, EMNLP (pp. 2144-2160).

Nivre, J., De Marneffe, M. C., Ginter, F., Hajic, J., Manning, C. D., Pyysalo, S., ... & Zeman, D. (2020). Universal Dependencies v2: An Evergrowing Multilingual Treebank Collection. In Proceedings of the twelfth language resources and evaluation conference (pp. 4034-4043).
