> Machine translation (sw) of "Exploring Zoonotic Disease Knowledge Through AI for Enhanced Risk, Prevention, and Response Awareness in Low-Resource Languages" by Armand De Wet, Reolin Govender, Tedson Nkoana, Wanda Markotter, Abiodun Modupe, Vukosi Marivate, https://upjournals.up.ac.za/index.php/dhasa/article/view/6740, licensed Creative Commons Attribution-ShareAlike 4.0 International (https://creativecommons.org/licenses/by-sa/4.0/). Translation by Ernst van Gassen (Arktos AI Lab), made with open models (fix-deepseek-v4-pro, fix-qwen3.5-397b, glossary, madlad-7b, qwen3.6-27b, rescue-deepseek-v4-pro); checked against the original by automated review, and sentences with errors were replaced by another open-model translation; not reviewed by a human; changes were made.

## Kuchunguza Maarifa ya Magonjwa ya Kuambukiza kwa Wanyama Kupitia AI kwa Uhamasishaji Bora wa Hatari, Kinga, na Mwitikio katika Lugha zenye Rasilimali Chache

Armand De Wet, Reolin Govender, Tedson Nkoana, Wanda Markotter, Abiodun Modupe, Vukosi Marivate

**Taasisi**  
Armand De Wet1, Reolin Govender1, Tedson Nkoana2, Wanda Markotter2,  
Abiodun Modupe1,3, Vukosi Marivate1,3,4, 5  
1Department of Computer Science, University of Pretoria,  
2Future Africa Institute, University of Pretoria,  
3Data Science for Social Impact,  
4AfriDSAI, University of Pretoria, 5Lelapa AI,  
Correspondence: 

## Muhtasari

Ushirikishwaji mdogo wa lugha katika mawasiliano ya afya ya umma huacha jamii nyingi za Afrika Kusini zikikosa huduma, hasa kuhusu taarifa muhimu za magonjwa ya kuambukiza kwa wanyama kama vile kichaa cha mbwa. Utafiti huu wa majaribio unashughulikia pengo hili kwa kukuza na kutathmini mbinu zinazoendeshwa na AI za kutoa habari thabiti za kichaa cha mbwa kwa wasemaji wa Sepedi, kundi la lugha yenye rasilimali chache. Utafiti huu unawasilisha seti mpya ya data ya Sepedi iliyoratibiwa yenye jozi 60 za maswali na majibu, iliyoundwa kupitia mchakato wa kimfumo: uchambuzi wa kimada wa vyanzo vya Kiingereza vyenye mamlaka uliongoza utengenezaji sintetiki wa jozi za QA, ambazo zilitafsiriwa na kuthibitishwa kwa mikono na mtaalamu mzungumzaji asilia. Seti hii ya data ilitumika kulinganisha miundo miwili mikubwa ya lugha, GPT-4o na Gemini-1.5 Flash, chini ya hali za msingi na zilizoboreshwa kwa uboreshaji modeli. Tathmini ilitumia rubriki inayomlenga binadamu inayotathmini ufasaha, usahihi, na ufaafu wa kitamaduni. Matokeo yanaonyesha tofauti muhimu katika kutumia LLM kwenye vikoa vyenye rasilimali chache. Muundo wa msingi wa GPT-4o, wenye uwezo imara wa kimsingi wa lugha nyingi, ulifanya vizuri zaidi kuliko mipangilio mingine yote, ikiwa ni pamoja na toleo lake lililoboreshwa kwa uboreshaji modeli. Kinyume chake, uboreshaji modeli ulitoa uboreshaji mkubwa kwa modeli ya msingi ya Gemini yenye uwezo mdogo. Matokeo haya yanaonyesha kwamba uboreshaji modeli unaweza kuimarisha modeli dhaifu; faida zake si za ulimwengu wote na zinaweza kuzidiwa na utendakazi imara wa zero-shot wa usanifu wa kisasa zaidi wakati data ya mafunzo ni chache. Seti ya data ya Sepedi ya kichaa cha mbwa ya QA iliyoratibiwa itatolewa chini ya leseni ya wazi ili kusaidia kazi ya baadaye katika mawasiliano ya afya ya umma yenye rasilimali chache. Data inaweza kupatikana kwenye kiungo hiki cha GitHub.

## 1 Utangulizi

Vikwazo vya lugha vinaendelea kuzuia mawasiliano bora ya afya ya umma nchini Afrika Kusini. Ingawa taarifa muhimu za kiafya zinapatikana kwa wingi kwa Kiingereza, mara nyingi hushindwa kufikia jamii ambako lugha za kiasili zinazungumzwa kwa wingi. Pengo hili ni hatari katika muktadha wa magonjwa hatari kama kichaa cha mbwa, ugonjwa unaoambukizwa kutoka kwa wanyama kwenda kwa binadamu unaozuilika lakini mbaya ambao unaendelea kuwa tishio katika majimbo ya vijijini (World Health Organization, 2024; National Institute for Communicable Diseases, 2025). Uhaba wa rasilimali za afya zinazopatikana na zinazofaa kiutamaduni katika lugha kama vile Sepedi, inayozungumzwa na zaidi ya watu milioni 4.6, umehusishwa na kupungua kwa ufahamu wa magonjwa na kuchelewa kwa matibabu, na matokeo mabaya (Makungo et al., 2025; Cotoc and Notaro, 2022).

Kuibuka kwa miundo mikubwa ya lugha (LLMs) kunatoa fursa mpya ya kuziba pengo hili la kiisimu. Utafiti huu unachunguza uwezekano huo kwa kuunda na kutathmini mbinu zinazoendeshwa na AI za kutoa taarifa za kuaminika kuhusu kichaa cha mbwa katika Kisepedi. Kiini cha utafiti huu ni uundaji wa seti ya data mpya ya maswali na majibu (QA) iliyopangwa kimaudhui katika Kisepedi. Ili kujenga rasilimali hii, vyanzo vya afya ya umma vya Kiingereza vyenye mamlaka vilichambuliwa kwanza ili kubaini maeneo muhimu ya kimaudhui. Mada hizi zilitumika kisha kuongoza utengenezaji wa jozi 60 za QA, ambazo zilitafsiriwa katika Kisepedi na kuthibitishwa kwa uthabiti na mtaalamu mzawa wa lugha hiyo ili kuhakikisha usahihi wa kiisimu na kiutamaduni. Seti hii ya data ilitumika kama msingi wa uboreshaji modeli na tathmini ya LLM mbili zinazoongoza: GPT-4o ya OpenAI na Gemini-1.5 Flash ya Google.

Makala hii inafanya michango miwili ya msingi. Kwanza, inatanguliza kile ambacho, kwa ufahamu wa waandishi, ni seti ya kwanza ya data ya QA ya Kisepedi iliyoratibiwa kwa kikoa maalum cha afya ya umma. Seti ya data imekusudiwa kutolewa kwa umma chini ya leseni huria ili kuwezesha ukaguzi wa nje na utumiaji tena, na inaweza kupatikana kwenye kiungo hiki cha GitHub. Pili, inawasilisha tathmini linganishi ya LLM za msingi na zilizoboreshwa kwa mawasiliano ya afya yenye rasilimali chache. Majaribio yalitoa matokeo muhimu, yasiyo ya kawaida: modeli ya msingi ya GPT-4o, bila uboreshaji modeli wowote, ilifanya vizuri zaidi kuliko usanidi mwingine wote, ikiwa ni pamoja na lahaja yake iliyoboreshwa. Ugunduzi huu unapinga dhana ya kawaida kwamba uboreshaji modeli daima ni bora na unaangazia athari za uwezo imara wa lugha nyingi wa kimsingi wakati data ya mafunzo ni haba. Kinyume chake, uboreshaji modeli ulitoa uboreshaji mkubwa kwa modeli ya Gemini, ikionyesha kwamba urekebishaji uliolengwa bado ni muhimu kwa modeli zenye utendaji dhaifu wa msingi katika mazingira haya.

Sehemu iliyobaki ya makala hii imepangwa kama ifuatavyo. Sehemu ya 2 inachunguza kazi zinazohusiana kuhusu NLP yenye rasilimali chache na mawasiliano ya afya. Sehemu ya 3 inaeleza kwa kina mchakato wetu wa ukusanyaji data na uchambuzi ulioongoza mchakato huo. Sehemu ya 4 inaeleza mbinu yetu ya uundaji wa modeli na matokeo. Sehemu ya 6 inajadili vikwazo vya utafiti na kueleza mwelekeo wa utafiti wa baadaye. Hatimaye, Sehemu ya 5 inafupisha matokeo yetu muhimu na athari pana zaidi.

Makala hii inashughulikia pengo hilo kwa njia mbili. Kwanza, ilijenga seti ya data ya maswali na majibu ya Sepedi iliyoratibiwa kuhusu kichaa cha mbwa, iliyotokana na nyenzo zenye mamlaka za afya ya umma za Afrika Kusini na kuthibitishwa na msemaji asilia wa lugha ya Sepedi. Pili, ilitathmini matoleo ya msingi na yaliyoboreshwa ya modeli mbili kubwa za lugha, GPT-4o na Gemini-1.5 Flash, ili kujaribu kama zinaweza kutoa mwongozo wa afya unaotegemeka na unaofaa kiutamaduni katika Kisepedi. Huu si utafiti wa jumla wa "AI katika afya," bali ni uchunguzi uliolengwa wa mawasiliano ya kichaa cha mbwa katika Kisepedi kwa kutumia modeli kubwa za lugha.

## 2 Mapitio ya Maandiko

Kuunda zana bora za AI kwa ajili ya mawasiliano ya afya ya umma katika lugha zenye rasilimali chache, kama vile Kipedi, kunahitaji kuvinjari makutano ya uchakataji wa lugha asilia (NLP), AI ya lugha nyingi, na taarifa za afya. Mapitio haya yanaunganisha utafiti uliopo katika maeneo haya ili kuweka changamoto na michango ya utafiti katika muktadha. Majadiliano yanalenga vipengele vitatu: uhaba wa rasilimali za kiisimu, matumizi ya miundo mikubwa ya lugha katika mazingira maalumu na yenye rasilimali chache, na mbinu zinazoongoza ukusanyaji na tathmini ya data.

Uhaba huu ni mkali zaidi katika nyanja maalumu kama vile afya ya umma. Taasisi kama vile Taasisi ya Kitaifa ya Magonjwa ya Kuambukiza (NICD) hutoa rasilimali nyingi za lugha ya Kiingereza kuhusu mada kama vile kichaa cha mbwa. Hata hivyo, nyenzo sawa katika Sepedi karibu hazipo kabisa. Pengo hili la kiisimu linakwamisha mawasiliano bora ya kiafya na kuongeza hitaji la seti za data maalumu za kikoa ambazo zinafaa kimatibabu na kiutamaduni. Utafiti huu unashughulikia hili moja kwa moja kwa kuunda seti ya data ya QA ya Sepedi iliyoratibiwa kwa ajili ya kichaa cha mbwa. Inatoa rasilimali ya msingi kwa ajili ya kukuza na kutathmini AI ya mazungumzo maalum.

## 2.1 Changamoto ya Uhaba wa Data katika Sepedi

Ukosefu wa rasilimali za kidijitali umedhoofisha kwa muda mrefu maendeleo ya NLP kwa lugha za Afrika. Sepedi, hasa, inaainishwa mara kwa mara kama lugha yenye rasilimali chache (Marivate et al., 2020). Kazi za msingi za Kituo cha Taifa cha Teknolojia ya Lugha ya Binadamu (NCHLT) na miradi kama Atshumato zimeangazia uhaba wa korasi zilizopangwa na data zilizowekewa maelezo ya ufafanuzi. Ingawa watafiti wameonyesha uwezekano wa kufunza mifano kwa ajili ya Sepedi, wanaendelea kutaja vikwazo vikubwa vinavyohusiana na ukubwa na ubora wa korasi (Makgatho et al., 2021). Korasi ya Pedi inasalia kuwa mojawapo ya vigezo vichache vinavyopatikana hadharani kwa lugha hiyo, ikisisitiza pengo la rasilimali (Marivate et al., 2020).

## 2.2 Miundo Mikubwa ya Lugha kwa Mawasiliano ya Afya yenye Rasilimali Chache

Maendeleo ya hivi karibuni katika LLM za lugha nyingi yanatoa njia yenye matumaini ya kuziba mapengo ya habari katika huduma za afya. Utafiti umeonyesha kuwa uboreshaji modeli kwenye data maalum za kikoa fulani unaweza kuboresha utendaji kwa kiasi kikubwa. Kwa mfano, tafiti zinazotumia matoleo yanayotokana na LLM katika mawasiliano ya afya ya Kivietinamu zilionyesha kuwa uboreshaji modeli unaolengwa uliimarisha usahihi wa kiukweli na imani ya mtumiaji (Bui et al., 2025). Vilevile, kazi ya kurekebisha modeli kwa ajili ya kujibu maswali ya kibayolojia na ya magonjwa ya macho imethibitisha kuwa uboreshaji modeli wa kikoa maalum unaboresha ufasaha na usahihi wa ukweli (Tan et al., 2024; Christophe et al., 2024).

Matokeo haya yalichochea moja kwa moja uamuzi wetu wa kufanya majaribio ya uboreshaji modeli kwa Kisepedi, badala ya kutegemea tu maelekezo ya zero-shot. Zaidi ya hayo, kundi hili la kazi linaangazia upungufu wa vipimo vya kawaida vya kiotomatiki (kwa mfano, BLEU, ROUGE) kwa kutathmini utendaji katika mazingira maalum yenye rasilimali chache, hivyo kuhalalisha mkakati wa tathmini unaozingatia binadamu uliotumika katika utafiti wetu.

## 2.3 Mawazo ya mbinu kwa uchambuzi na tathmini

Seti ya data iliundwa kwa kutumia mbinu zilizothibitishwa za uchunguzi za NLP. Uundaji wa mada, hasa Latent Dirichlet Allocation (LDA) na Non-negative Matrix Factorisation (NMF), ni bora kwa kugundua mada fiche katika korasi za afya ya umma (Murel and Kavlakoglu, 2024; Murakami et al., 2017). Mbinu hii ilitumika kutambua kategoria za msingi za taarifa katika nyaraka za chanzo. Vivyo hivyo, Utambuzi wa Huluki Zenye Majina (NER) ni mbinu sanifu ya kutoa taarifa zilizopangwa, kama vile marejeleo ya kishirika na kijiografia, kutoka kwa maandishi (Li et al., 2022). Mbinu hizi zilitoa msingi wa kimajaribio kwa muundo wa kimada wa jozi za QA zilizozalishwa.

Kwa tathmini, mbinu yetu inayomlenga binadamu inalingana na makubaliano yanayokua kwamba tathmini ya kimaelezo, inayoongozwa na wataalamu ni muhimu katika nyanja zenye hatari kubwa. Tofauti na vipimo vya kiotomatiki, rubriki inayoongozwa na binadamu inaweza kutathmini vipimo kama vile ufaafu wa kitamaduni, umuhimu wa kimuktadha, na tofauti fiche za usahihi wa ukweli, ambazo zote ni muhimu kwa kujenga mifumo ya taarifa za afya inayoaminika. Mbinu hii ya kimaelezo inahakikisha kwamba tathmini yetu ya utendaji wa modeli inategemea ufanisi halisi wa mawasiliano badala ya mfanano wa kitakwimu wa kifikra.

## 3 Ukusanyaji na Usimamizi wa Data na Uchambuzi wa Kichunguzi

Changamoto kubwa katika kuunda zana za NLP kwa Sepedi ni uhaba wa maandishi ya kidijitali yaliyopangwa, mahususi kwa kikoa. Ili kushughulikia hili katika muktadha wa kichaa cha mbwa, utafiti ulitumia mbinu ya hatua mbili. Kwanza, uchambuzi wa data za uchunguzi (EDA) ulifanyika kwenye korasi ya lugha ya Kiingereza iliyoratibiwa ili kubaini mifumo muhimu ya kimada na kiterminolojia. Pili, maarifa haya yalitumika kuongoza uundaji wa seti ya data ya maswali na majibu (QA) ya Sepedi ya sanisi na ya ubora wa juu kwa ajili ya uboreshaji modeli.

## 3.1 Korasi ya Chanzo na Uchambuzi

Mkusanyiko wetu wa awali wa maandishi ulikusanywa kutoka vyanzo vya Kiingereza vyenye mamlaka, vikiwemo nyenzo za uhamasishaji wa umma kutoka Taasisi ya Kitaifa ya Magonjwa ya Kuambukiza (NICD), ripoti za ufuatiliaji wa kikanda, na tafiti husika zilizopitiwa na wenzao. Korasi hii ilifanyiwa mfululizo wa mbinu za NLP, zikiwemo uchambuzi wa marudio ya neno, uchimbaji wa n-gramu, uundaji wa mada, na Utambuzi wa Vyombo Vilivyopewa Majina (NER), ili kuweka ramani kwa utaratibu mazingira ya taarifa za kichaa cha mbwa katika muktadha wa Afrika Kusini. Lengo kuu lilikuwa ni kuanzisha mwongozo unaotegemea ushahidi kwa seti yetu ya data ya Sepedi.

## 3.2 Matokeo Muhimu kutoka kwa Korasi ya Kiingereza

Uchambuzi ulionyesha mkazo mkubwa kwenye afya ya umma na jibu la kliniki. Uchambuzi wa wingi wa maneno (Kielelezo 2) na utoaji wa n-gram (Kielelezo 3) ulibainisha umuhimu wa maneno kama vile kichaa cha mbwa, wanyama, chanjo, na misemo kama "post exposure prophylaxis" na "rabies south africa" (Jedwali 3).

Jedwali 1: Maelezo ya mada na mada kuu kwa kutumia NMF

p03-01.png

Jedwali 2: Maelezo ya mada na mada kuu kwa kutumia LDA

p03-02.png

Uundaji wa mada, kwa kutumia Ugawaji wa Latent Dirichlet (LDA) na Uainishaji wa Matriki Isiyo Hasi (NMF), uliboresha zaidi mifumo hii kuwa makundi ya kimaudhui yaliyo tofauti (Jedwali 2 na 1). Makundi haya yalilingana mara kwa mara na nyanja sita za msingi za afya ya umma:

1. Epidemiolojia na ufuatiliaji

2. Kuzuia na kudhibiti

3. Virolojia na utambuzi

4. Maonyesho ya kliniki

5. Maeneo ya hatari ya kijiografia

6. Uhamasishaji na elimu kwa umma

Nyanja hizi sita hazikuchaguliwa kwa njia ya ad hoc. Zilitokana moja kwa moja kutoka kwa vyanzo vyenye mamlaka vya afya ya umma ya Afrika Kusini, ikiwa ni pamoja na mwongozo wa kichaa cha mbwa wa Taasisi ya Kitaifa ya Magonjwa ya Kuambukiza (NICD), ripoti za ufuatiliaji wa mkoa, na itifaki za usimamizi wa kuumwa na wanyama na baada ya kuambukizwa kwa wahudumu wa afya. Uundaji wa mada, uchanganuzi wa marudio, na utambuzi wa huluki zilizotajwa kwa majina kwenye nyenzo hizi ulithibitisha kwamba vikoa hivi vilinasa mahitaji ya msingi ya taarifa kuhusu mfiduo, chanjo, kuripoti, kuongezeka kwa dalili, na hatari ya kijiografia ya ndani.

p04-01.png

Kielelezo 1: Vyombo vikuu vilivyotambuliwa kwa kutumia NER. Kumbuka: Baadhi ya vyombo vya kijiografia viliainishwa vibaya kutokana na vikwazo vya modeli (k.m., "KwaZulu-Natal" iliainishwa kama ORG badala ya GPE).

Zaidi ya hayo, NER ilithibitisha umuhimu wa kikanda wa korasi, ikitambua vyombo muhimu kama vile Afrika Kusini, Limpopo, NICD, na vekta mahususi za wanyama (Kielelezo 1). Ingawa zana ya NER mara kwa mara iliainisha vibaya baadhi ya vyombo (k.m., kutibu mikoa kama mashirika), ilitoa uthibitisho muhimu wa ngazi ya juu wa mwelekeo wa korasi.

Jedwali 3: Trigramu 10 Bora zenye Hesabu za Marudio kutoka korasi ya chanzo.

p04-02.png

p04-03.png

Kielelezo 2: Maneno 20 yanayotokea mara kwa mara zaidi katika korasi ya chanzo ya Kiingereza.

p04-04.png

Kielelezo 3: Mtandao wa Bigramu unaoonyesha jozi za maneno za msingi katika korasi ya chanzo.

## 3.3 Uundaji Ulioongozwa wa Seti ya Data ya Sepedi

Mada sita zilizotambuliwa katika EDA zilitumika kama mfumo ulioandaliwa wa kuzalisha seti yetu ya data ya uboreshaji modeli. Mchakato huu ulihusisha hatua mbili muhimu:

1. Uzalishaji wa QA Sanisi: Jozi za awali za maswali na majibu za Kiingereza zilitolewa kwa kutumia GPT-4o ya OpenAI katika kipindi cha kivinjari shirikishi. Mfano ulielekezwa kutenda kama mfafanuzi wa afya ya umma na kutoa majibu wazi, yasiyo ya kiufundi kuhusu kichaa cha mbwa kwa hadhira ya jumla ya Afrika Kusini. Maelekezo yalisisitiza vikwazo vitatu: (i) kutoa mwongozo wa kimatibabu unaowajibika unaopatana na mazoea yanayotambulika ya Afrika Kusini, (ii) kuelezea hatua za haraka baada ya kukabiliwa na hatari ya kuambukizwa (kwa mfano kusafisha majeraha na kutoa taarifa za dharura) bila kutoa lugha ya kutisha au kufedhehesha, na (iii) kuepuka kubuni huduma au namba za simu ambazo hazipatikani. Kidokezo kilikuwa cha kurudiarudia badala ya kuandikwa kikamilifu: mfano uliombwa kutoa jozi za maswali na majibu kwa kila mada ya kipaumbele cha juu, matokeo yalikaguliwa, na vidokezo viliboreshwa hadi mada zote zilizohitajika zikashughulikiwa. Hakuna vigezo maalum vya usimbuaji (kwa mfano, jotoridi au tokeni za juu) vilivyowekwa kwa mikono katika kiolesura hicho, na chaguo-msingi halisi za mtoa huduma kutoka kipindi hicho haziwezi kurejeshwa. "Ufunikaji wa kina", kwa hiyo, ulimaanisha ujumuishaji wa kulazimishwa wa kila moja ya vikoa sita vilivyotambuliwa katika Sehemu ya 3.2, si kukubali kwa upofu jaribio la kwanza la modeli.

Jozi 60 za maswali na majibu kwa Kiingereza zilizalishwa ili vikoa vyote sita vya afya ya umma vilivyotambuliwa katika Sehemu ya 3.2 (epidemiolojia na ufuatiliaji, kinga na udhibiti, virolojia na utambuzi, uwasilishaji wa kliniki, maeneo ya hatari ya kijiografia, na uhamasishaji na elimu kwa umma) viwakilishwe. Angalau jozi moja ya QA iliundwa kwa kila mada ndogo ndani ya vikoa hivi (k.m., chanjo, mwitikio wa kuumwa, na mahitaji ya kuripoti), kuhakikisha hakuna kikoa kilichoachwa wazi. Kila kikoa kikuu kilichofafanuliwa kutoka vyanzo vya mamlaka kilikuwepo katika seti ya rasimu kabla ya tafsiri, na hakuna mada yenye maana ya kikliniki iliyoachwa.

2. Tafsiri na Uthibitisho wa Wataalamu: Jozi za Kiingereza zilihamishiwa kisha kwa Sepedi kwa kutumia GPT-4o na kufanyiwa ukaguzi wa mkono na msemaji asilia wa Sepedi aliye na uzoefu wa vitendo katika mawasiliano ya afya. Mchunguzi alichunguza kila jozi ya swali-jibu kwa (i) usahihi wa sarufi na maelezo ya asili kwa lugha ya Sepedi, (ii) uhifadhi wa maana ya ukweli kutoka chanzo cha Kiingereza, (iii) umuhimu wa kitamaduni na hali (kwa mfano, jinsi utafutaji wa huduma au mfiduo kwa wanyama unavyoelezwa kwa uhalisia), na (iv) ushauri salama wa matibabu. Urekebishaji ulitumika katika ngazi ya sentensi, na istilahi kwa dhana muhimu za kichaa cha mbwa (kwa mfano, chanjo, matibabu ya baada ya maambukizi, mwanzo wa dalili, na kuripoti dharura) ziliwekwa viwango katika jozi zote kwa uthabiti wa ndani. Utaratibu huu ulitegemea mkaguzi mmoja mtaalamu na haukujumuisha mkadiriaji wa pili huru, kwa hivyo hakuna makubaliano baina ya wakadiriaji yaliyohesabiwa.

Mbinu hii ya kimfumo ilituruhusu kushinda uhaba wa awali wa data kwa kuunda seti ya data maalum ya Kisepedi, imara kimaudhui. Seti hii ya data, ingawa ni ndogo kwa ukubwa, imejikita katika matokeo ya kimajaribio ya EDA yetu na imeundwa kwa uwazi kwa ajili ya uboreshaji modeli wa LLMs kwa mawasiliano ya afya yanayohusiana na kichaa cha mbwa, ikiunda msingi wa majaribio yaliyofafanuliwa katika Sehemu ya 4.

## 4 Uundaji wa Modeli na Ujaribio

Sehemu hii inaeleza kwa kina mbinu za majaribio, ikiwa ni pamoja na uteuzi wa modeli kubwa za lugha, mchakato wa uboreshaji modeli, mkakati wa tathmini, na matokeo ya uchambuzi wetu linganishi.

## 4.1 Uteuzi wa Modeli

Modeli mbili zilichaguliwa kwa ajili ya utafiti huu: gpt-4o-2024-08-06 ya OpenAI na gemini-1.5-flash-001 ya Google. Modeli hizi zilichaguliwa kwa sababu za kivitendo na za kimkakati. Zote mbili zinaauni urekebishaji wa vigezo kupitia API zinazoweza kufikiwa na zinatoa SDK za Python zilizokomaa, ambazo hurahisisha ujumuishaji, majaribio, na usimamizi wa inferensi. Usanifu wao wa msingi wa Transformer na ufanisi wa tokeni pia ulizifanya kuwa wagombea wanaofaa kwa muktadha wetu wa rasilimali chache. Lengo kuu lilikuwa kulinganisha modeli mbili zinazoongoza chini ya hali zote mbili za msingi na za uboreshaji modeli ili kutathmini uwezo wao wa kutoa majibu sahihi ya lugha ya Sepedi.

## 4.2 Mbinu ya Uboreshaji Modeli

Hatua ya uboreshaji modeli ilitumia seti ya data iliyothibitishwa ya maswali na majibu ya Kisepedi iliyoelezwa katika Sehemu ya 3.3. Kila moja ya jozi 60 zilizopitiwa ilibadilishwa kuwa muundo wa JSONL mahususi kwa mtoa huduma unaohitajika na API za uboreshaji modeli za OpenAI na Google (OpenAI, 2024; Google DeepMind, 2024). Kazi za uboreshaji modeli zilianzishwa kupitia SDK husika, na modeli zilizorekebishwa za GPT-4o na Gemini-1.5 Flash zilifichuliwa kupitia vituo vyao vya mwisho vya inferensi. Kwa hivyo, kifungu hiki kidogo kinalenga jinsi seti ya data iliyoratibiwa ilivyotumiwa na modeli na kupelekwa kwa inferensi, badala ya kuelezea tena mchakato wa uundaji na uthibitishaji wa data uliowasilishwa tayari katika Sehemu ya 3.3.

## 4.3 Mkakati wa Tathmini

Vipimo vya kawaida vya kiotomatiki vya NLP, kama vile BLEU na ROUGE, vinajulikana kuwa si vya kutegemewa katika lugha zenye muundo tata wa kimofolojia, lugha yenye rasilimali chache kama Kisepedi, kwani havichukui tungo zisizofaa kiutamaduni au mwongozo usio salama kiafya. Kwa sababu hii, tathmini iliundwa kuzingatia uamuzi wa binadamu badala ya kutegemea tu alama za ufanano wa maandishi.

Seti ya tathmini ya maswali iliyotengwa iliundwa ambayo haikuonekana katika data ya uboreshaji modeli lakini ilifuata mada sita za msingi za afya ya umma zilizofafanuliwa katika Sehemu ya 3 (epidemiolojia na ufuatiliaji, kinga na udhibiti, virolojia na utambuzi, uwasilishaji wa kliniki, maeneo ya hatari ya kijiografia, na uhamasishaji na elimu kwa umma). Kila swali katika seti hii iliyotengwa liliulizwa kwa vibadala vingi vya modeli, na majibu yote ya modeli yalifichwa majina na kupangwa kwa nasibu kabla ya kupata alama. Mpangilio huu wa upofu ulihakikisha mkaguzi hakuweza kuona ni mfumo upi uliozalisha jibu lipi, na hivyo kupunguza upendeleo kuelekea modeli yoyote maalum ya muuzaji.

Mkaguzi alielekezwa kutathmini kila jibu kwa usahihi wa ukweli, uwazi, na ufaafu wa kitamaduni katika Sepedi, kwa uangalifu maalum kwa maudhui yanayohusu usalama, ikiwa ni pamoja na ushauri kuhusu kukabiliwa na hatari, kuripoti, na muda wa matibabu. Utaratibu huu ulichukulia kazi hiyo kama mawasiliano ya afya, badala ya tafsiri ya jumla, na ulilenga kukadiria manufaa ya ulimwengu halisi kwa mtumiaji wa mwisho anayezungumza Sepedi.

Seti iliyopangwa ya maswali ya tathmini iliyotengwa, tofauti na seti ya mafunzo lakini ikipatana na mada sita zile zile za afya ya umma, ilitengenezwa. Kila swali liliulizwa kwa usanidi wa modeli nne:

GPT-4o ya msingi yenye Muktadha

GPT-4o iliyoboreshwa

Gemini-1.5 Flash ya msingi yenye Muktadha

Gemini-1.5 Flash iliyoboreshwa

Mipangilio ya "yenye Muktadha" inarejelea mkakati rahisi wa uhandisi wa kidokezo ambapo kila swali lilitangulizwa kwa muhtasari tuli, uliotungwa kwa mikono wa taarifa muhimu kuhusu kichaa cha mbwa. Mbinu hii ilihakikisha kwamba miundo msingi ilipata maarifa muhimu ya kikoa bila utata wa mchakato mzima wa Uzalishaji Jalizi kwa Upekuzi (RAG). Matokeo yote ya mfumo yalifichwa sifa na mpangilio wao ulibadilishwa kwa nasibu ili kurahisisha tathmini isiyo na upendeleo na mtaalamu wetu anayezungumza Sepedi, hivyo kupunguza upendeleo unaowezekana.

## 4.4 Rubriki ya Tathmini

Majibu ya miundo yalipimwa dhidi ya rubriki ya vipimo vitano, kama ilivyoelezwa kwa kina katika Jedwali la 4. Vigezo, ufasaha, usahihi wa kihalisia, umuhimu, uwazi, na ufaafu wa kitamaduni, vilikadiriwa kwa kipimo cha alama tano kutoka 1 (Duni) hadi 5 (Bora). Mfumo huu ulioandaliwa uliwezesha uchambuzi wa kina, wa kimaelezo wa ubora wa matokeo, ukinasa tofauti fiche ambazo vipimo vya kiotomatiki vingekosa.

Rubriki ilifanya "ubora" upimike kama unavyohusika kwa vitendo katika mwongozo wa afya: Je, mzungumzaji wa Sepedi anaweza kuelewa jibu? Je, ushauri ni salama kwa ukweli? Je, mtindo unafaa katika eneo husika badala ya kuwa wa kigeni kiutamaduni au wa kudharau?

Kila kigezo kilipewa alama kwa kipimo cha alama tano. Hii ilituruhusu kulinganisha vibadala vya modeli kwenye vipimo muhimu kiafya na kijamii katika ujumbe wa afya ya umma wenye hatari kubwa, badala ya tu mwingiliano wa maandishi na rejeleo.

## 4.5 Matokeo na Mjadala

Matokeo ya tathmini ya kibinadamu, yaliyofupishwa katika Kielelezo 4, yanafichua tofauti muhimu katika utendaji wa modeli. Kinyume na dhana yetu ya awali, modeli ya msingi ya GPT-4o ilipata alama za juu zaidi katika vigezo vyote vitano, ikizidi kidogo kibadala chake kilichorekebishwa vizuri. Hii inapendekeza kwamba kwa modeli yenye uwezo wa lugha nyingi ulio imara sana tayari, uboreshaji modeli kwenye seti ndogo ya data hutoa manufaa finyu, kama yapo, ya ziada.

Kinyume chake, uboreshaji modeli ulileta uboreshaji mkubwa kwa modeli ya Gemini. Toleo lililoboreshwa lilionyesha usahihi wa kiukweli na umuhimu bora zaidi kwa kiasi kikubwa ikilinganishwa na modeli ya msingi, ambayo ilipata alama za chini zaidi katika vipimo vyote. Hii inaangazia thamani ya urekebishaji maalum wa kikoa kwa modeli zenye utendaji dhaifu wa msingi katika lugha fulani yenye rasilimali chache.

Matokeo haya yanapinga dhana kwamba uboreshaji modeli ni bora zaidi kila wakati. Badala yake, yanaonyesha kwamba ufanisi wa urekebishaji unategemea sana nguvu ya modeli msingi na ukubwa wa data ya mafunzo inayopatikana. Ni muhimu kutambua kwamba mkaguzi mmoja mtaalamu alifanya tathmini hii. Ingawa hii ilihakikisha uthabiti, pia inaleta kutegemea mtazamo wa mtu mmoja; kwa hivyo matokeo yanapaswa kufasiriwa kama dalili ya utendaji ndani ya utafiti huu wa majaribio.

## 5 Hitimisho

Utafiti huu wa jaribio ulichunguza uwezekano wa kutumia LLM zenye lugha nyingi kusambaza habari muhimu za afya ya umma kuhusu kichaa cha mbwa kwa jamii zinazozungumza Sepedi. Kwa kulenga lugha yenye rasilimali chache, kazi hii ilishughulikia pengo kubwa katika upatikanaji wa rasilimali za afya za kidijitali nchini Afrika Kusini. Ilichunguza njia kuelekea AI yenye usawa zaidi wa lugha.

Jedwali 4: Rubriki ya kupima alama iliyotumika kwa tathmini ya kibinadamu ya majibu ya Sepedi yaliyotengenezwa na mfano.

p07-01.png

p07-02.png

Kielelezo 4: Mchoro wa rada unaoilinganisha alama za tathmini ya kibinadamu kulingana na vigezo vitano. Ingawa uboreshaji modeli uliboresha utendaji wa Gemini, mfumo wa msingi wa OpenAI ulifanya vizuri zaidi kuliko mipangilio yote mingine, ikiwa ni pamoja na toleo lake lililoboreshwa. Alama zinaakisi tathmini ya mtaalamu mmoja anayezungumza lugha ya Sepedi.

Mbinu hiyo ilifuata mchakato wa hatua nyingi, ikianza na uchambuzi wa uchunguzi wa nyenzo zenye mamlaka ili kutambua mada kuu za afya ya umma. Uchambuzi huu uliongeza maarifa kwa ajili ya kuunda seti ya data iliyochaguliwa ya jozi 60 za maswali na majibu ya Kisepedi, ambayo baadaye ilitumika kurekebisha na kutathmini GPT-4o ya OpenAI na Gemini-1.5 Flash ya Google. Kwa kutumia rubriki inayomlenga binadamu iliyotathmini ufasaha wa lugha, ufaafu wa kitamaduni, na usahihi wa ukweli, utafiti ulilinganisha utendaji wa vibadala vya modeli vya msingi na vilivyoboreshwa.

Tathmini ilitoa matokeo muhimu, na kwa kiasi fulani yanayopingana na matarajio: modeli ya msingi ya GPT-4o ilifanya vizuri zaidi kuliko usanidi mwingine wote, ikiwa ni pamoja na toleo lake lenyewe lililoboreshwa. Matokeo haya yanapendekeza kwamba kwa modeli zenye uwezo imara wa lugha nyingi wa kimsingi, manufaa ya uboreshaji modeli kwenye seti ndogo, maalum ya data yanaweza kuwa madogo. Kinyume chake, uboreshaji modeli uliboresha kwa kiasi kikubwa utendaji wa modeli ya Gemini, na kuthibitisha thamani ya urekebishaji maalum wa kazi kwa LLM ambazo hazina uwezo mkubwa katika msingi katika lugha zenye rasilimali chache.

Kutolingana huku kuna matokeo ya moja kwa moja ya kiutendaji. Inapendekeza kwamba katika mazingira ya afya ya umma yenye rasilimali chache, modeli stadi ya lugha nyingi inaweza tayari kutoa mwongozo unaoweza kutumika wa Kisepedi inapounganishwa na uwekaji makini wa kidokezo na uandaaji wa muktadha, hata bila uboreshaji modeli maalum wa kazi. Kinyume chake, modeli dhaifu ya msingi bado inaweza kufanywa kuwa yenye uwezo kupitia uboreshaji modeli kwenye seti ndogo lakini iliyothibitishwa ya data. Kwa vitendo, swali si tu "je, tufanye uboreshaji modeli," bali "ni aina gani ya modeli inayotumika." Tofauti hii ni muhimu kwa utekelezaji wowote wa ulimwengu halisi ambapo data iliyo na lebo na uwezo wa mapitio ya wataalamu ni mdogo.

Kwa muhtasari, utafiti huu unatoa mchango wa mapema lakini unaoonekana kuelekea AI yenye usawa kwa mawasiliano ya afya. Matokeo yake ya msingi si tu seti ya mifano iliyotathminiwa, bali mtiririko wa kazi wa kimsingi, kutoka uratibu wa data kwa mada hadi tathmini inayozingatia binadamu, ambao unaweza kubadilishwa kwa lugha nyingine zenye rasilimali chache na nyanja za afya. Juhudi za baadaye zinapaswa kuweka kipaumbele katika uundaji wa seti kubwa zaidi za data zilizothibitishwa na jamii na mikakati thabiti ya usambazaji inayozingatia miundombinu ili kuongeza umuhimu, uaminifu, na athari za umma za teknolojia hizi.

Kikwazo kikuu cha usambazaji ni ukosefu wa miundombinu. Mbinu ya sasa inachukulia upatikanaji wa mtandaoni wa vituo vya mwisho vya inferensi, ambao mara nyingi hauhakikishwi katika mazingira ya vijijini ambapo hatari ya kichaa cha mbwa ni kubwa zaidi. Usambazaji wowote wa ulimwengu halisi utahitaji njia zinazoweza kufanya kazi nje ya mtandao au za kipimo data cha chini (kwa mfano, SMS au USSD), pamoja na uangalizi wa binadamu kwa ajili ya dharura zinazohitaji hatua za haraka. Bila hili, mifano yenye nguvu kitaalam haitabadilika kuwa upatikanaji wa vitendo.

Mchakato wa kazi uliobuniwa hapa ni wa moduli kwa makusudi. Uchimbaji wa mada kutoka vyanzo rasmi, uzalishaji unaodhibitiwa wa nyenzo za QA, marekebisho ya mzungumzaji asilia kwa upatanishi wa lugha na utamaduni, na tathmini isiyo na upendeleo inayomlenga binadamu, kimsingi, vinaweza kurudiwa kwa magonjwa mengine na Lugha nyingine za Afrika Kusini. Hili ni muhimu kwa uwezo wa kupanuka, kwani linapendekeza kwamba mashirika ya afya ya umma na jamii za lugha zinaweza kuiga mchakato huo kwa vipaumbele kama vile afya ya uzazi au uhamasishaji kuhusu kifua kikuu bila kulazimika kujenga upya mbinu nzima kutoka mwanzo.

## 6 Mapungufu

Ingawa utafiti huu wa majaribio unaonyesha uwezo wa LLM kwa mawasiliano ya afya ya Kisepedi, matokeo yake yanakabiliwa na vikwazo kadhaa vinavyofafanua ajenda iliyo wazi ya kazi ya baadaye.

Kwanza, kikwazo kikuu ni seti ndogo ya data ya sanisi ya jozi 60 za maswali na majibu iliyotumika kwa uboreshaji modeli. Ijapokuwa imeratibiwa kwa umuhimu wa kimada na usahihi wa kilugha, ukubwa wake mdogo na asili ya sanisi vinaweza kuleta kasoro za tafsiri na kushindwa kunasa kikamilifu utofauti wa maswali halisi yanayohusu jamii mahususi. Uhaba huu wa data huenda unaeleza kwa nini uboreshaji modeli ulitoa maboresho madogo tu kwa modeli msingi imara kama GPT-4o, ikipendekeza kwamba urekebishaji wa kiwango kidogo haukuimarisha kwa kiasi kikubwa uwezo wake imara wa kimsingi.

Pili, mfumo wa tathmini, ingawa una utajiri wa kimaelezo, ulitegemea mkaguzi mmoja mtaalamu. Mbinu hii, ingawa ni thabiti, inaleta uwezekano wa upendeleo na inapunguza uwezo wa kujumlisha matokeo yetu. Tathmini thabiti zaidi ingehitaji jopo pana la wakaguzi na kujumuisha vipimo vilivyopangwa vya kugundua makosa ya kiukweli au uzushi, ambayo ni muhimu kwa usambazaji salama katika muktadha wa afya ya umma.

Tatu, upeo wa mradi ulikuwa finyu kimakusudi, ukizingatia ugonjwa mmoja (kichaa cha mbwa) na lugha moja (Sepedi). Utumikaji wa moja kwa moja wa miundo hii na matokeo kwa nyanja nyingine za afya au lugha yenye rasilimali chache haujahakikishwa bila marekebisho zaidi na uthibitisho. Mwishowe, mfano wa msingi wa wavuti unadhani upatikanaji thabiti wa intaneti, ambao unasalia kuwa kikwazo kikubwa katika jamii nyingi za vijijini ambazo kazi hii inalenga kuhudumia. Kwa kuzingatia lugha yenye rasilimali chache, kazi hii ilishughulikia pengo kubwa katika upatikanaji wa rasilimali za afya za kidijitali nchini Afrika Kusini. Ilichunguza njia kuelekea AI yenye usawa zaidi wa lugha.

Hata hivyo, usambazaji wa vitendo unasalia kuwa na vikwazo kutokana na upatikanaji wa miundombinu. Mbinu ya sasa inadhani upatikanaji wa vituo vya inferensi vilivyounganishwa kwenye intaneti, jambo ambalo halijahakikishwa katika jamii nyingi za vijijini zenye hatari kubwa zaidi ya kuambukizwa kichaa cha mbwa. Hii inaleta pengo kati ya uwezekano wa kiufundi na utoaji halisi. Utoaji wowote wa ulimwengu halisi ungehitaji njia zinazoweza kufanya kazi nje ya mtandao au za kipimo data cha chini, kama vile SMS au USSD, au vijibu vyepesi vilivyo kwenye kifaa, pamoja na utaratibu wa usimamizi wa kibinadamu katika hali ambapo uongezaji wa huduma ya matibabu unahitaji kufanyika haraka.

Seti ya data ya Sepedi ya kichaa cha mbwa ya QA iliyothibitishwa iliyoelezwa katika utafiti huu itapatikana kwa umma chini ya leseni huria na inaweza kupatikana kwenye [kiungo hiki cha GitHub. Hii inakusudiwa kusaidia uwezo wa kurudiwa kwa matokeo na tathmini huru.

Vikwazo hivi vinaangazia mielekeo kadhaa muhimu ya utafiti wa baadaye:

Upanuzi wa seti ya data kupitia ushiriki wa jamii: Kazi ya baadaye inapaswa kupewa kipaumbele katika uundaji wa seti za data kubwa na tofauti zaidi ili kushughulikia kizuizi cha sasa cha data. Hili linaweza kufikiwa kupitia mbinu shirikishi, ikiwa ni pamoja na kushirikiana na wahudumu wa afya wa jamii na wazungumzaji wa ndani kukusanya maswali halisi na kuunda pamoja majibu yanayopatana na utamaduni.

Tathmini thabiti, ya wakaguzi wengi: Ili kuboresha uaminifu, tathmini ya baadaye itatumia mfumo wa wakaguzi wengi unaohusisha jopo la wazungumzaji asilia. Itifaki za utambuzi wa kimfumo wa uzushi na uthibitishaji wa ukweli dhidi ya vyanzo vya matibabu vinavyoaminika zitakamilisha hili.

Miundo ya ufikiaji inayofikika: Vikwazo vya miundombinu ni kizuizi cha kivitendo. Kipaumbele kikuu ni kuchunguza miundo nyepesi inayofaa kwa usambazaji wa nje ya mtandao au wa kipimo data cha chini. Hii inajumuisha kutengeneza violesura vinavyofikika kupitia SMS au USSD ili kuhakikisha ufikiaji sawa kwa jamii zenye muunganisho mdogo wa intaneti.

Kupanua kwa vikoa na lugha mpya: Mtiririko wa kazi ulioanzishwa ulibuniwa kwa matumizi tena. Miradi ya baadaye itarekebisha mfumo huu kwa mada nyingine muhimu za afya ya umma (k.m., afya ya uzazi, magonjwa yasiyoambukiza) na lugha za Afrika za Kusini zenye rasilimali chache.

Kwa kushughulikia maeneo haya, kazi hii inaweza kupanuliwa kuelekea zana za AI imara kiufundi, zilizopatanishwa kiutamaduni, na zinazofikika kivitendo kwa mawasiliano ya afya ya umma katika bara la Afrika.

## Shukrani

Waandishi wanashukuru kwa dhati msaada wa ABSA Chair of Data Science na Maabara ya Data Science for Social Impact (DSFSI) katika Chuo Kikuu cha Pretoria. Kazi hii iliungwa mkono na Maendeleo ya Kimataifa ya Uingereza na Kituo cha Maendeleo cha Utafiti wa Kimataifa (IDRC), Ottawa, Kanada, chini ya Mpango wa AI4D Afrika. DSFSI pia inatambua michango kutoka kwa NVIDIA, Google.org, OpenAI, na Meta.

Pia tunatoa shukrani zetu kwa msaada wa msingi wa maarifa uliotolewa na Taasisi ya Kitaifa ya Magonjwa ya Kuambukiza ya Huduma za Maabara ya Kitaifa ya Afya, Idara ya Kitaifa ya Afya ya Afrika Kusini.

## Marejeo

Nhat Bui, Giang Nguyen, Nguyen Nguyen, Bao Vo, Luan Vo, Tom Huynh, Arthur Tang, Van Nhiem Tran, Tuyen Huynh, Huy Quang Nguyen, and Minh Dinh. 2025. Fine-tuning large language models for improved health communication in low-resource languages. Computer Methods and Programs in Biomedicine, 263:108655.

Clément Christophe, Praveen K. Kanithi, Prateek Munjal, Tathagata Raha, Nasir Hayat, Ronnie Rajan, Ahmed Al-Mahrooqi, Avani Gupta, Muhammad Umar Salman, Gurpreet Gosal, Bhargav Kanakiya, Charles Chen, Natalia Vassilieva, Boulbaba Ben Amor, Marco A. F. Pimentel, and Shadab Khan. 2024. Med42: Evaluating fine-tuning strategies for medical LLMs: full-parameter vs. parameter-efficient approaches. Preprint, arXiv:2404.14779.

Crina Cotoc and Stephen Notaro. 2022. Race, zoonoses and animal-assisted interventions in paediatric cancer. International Journal of Environmental Research and Public Health, 19(13):7772.

Jing Li, Aixin Sun, Jianglei Han, and Chenliang Li. 2022. A survey on deep learning for named entity recognition. IEEE Transactions on Knowledge and Data Engineering, 34(1):50-70.

Mack Makgatho, Vukosi Marivate, Tshephisho Sefara, and Valencia Wagner. 2021. Training cross-lingual embeddings for setswana and sepedi. arXiv preprint arXiv:2111.06230.

Unarine Makungo, Lehlohonolo Kumalo, Jacqueline Weyer, Tumiso Malatji, Lebitsi Ranoto, and Veerle Msimang. 2025. Epidemiological trends of animal bites and human rabies cases in limpopo, south africa, 2011-2023: A retrospective review. Public Health Bulletin South Africa, 6(3). Polokwane Mankweng Research Ethics Committee Ref: PMREC 30 October UL 2024/A.

Vukosi Marivate, Tshephisho Sefara, Vongani Chabalala, Keamogetswe Makhaya, Tumisho Mokgonyane, Rethabile Mokoena, and Abiodun Modupe. 2020. Low resource language dataset creation, curation and classification: Setswana and sepedi. arXiv preprint arXiv:2004.13842.

Akira Murakami, Paul Thompson, Susan Hunston, and Dominik Vajn. 2017. ‹what is this corpus about?›: using topic modelling to explore a specialised corpus. Corpora, 12(2):243-277.

Jacob Murel and Eda Kavlakoglu. 2024. What is topic modeling?

National Institute for Communicable Diseases. 2025. Rabies (disease index).

Ting Fang Tan, Kabilan Elangovan, Liyuan Jin, Jie Yao, Yong Li, Joshua Lim, Stanley Poh, Wei Yan Ng, Daniel Lim, Yuhe Ke, Nan Liu, and Daniel Shu Wei Ting. 2024. Fine-tuning large language model (LLM) artificial intelligence chatbots in ophthalmology and LLM-based evaluation using GPT-4. Preprint, arXiv:2402.10083.

World Health Organization. 2024. Rabies.
