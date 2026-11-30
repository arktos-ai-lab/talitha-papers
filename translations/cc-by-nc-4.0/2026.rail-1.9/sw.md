> Machine translation (sw) of "HaYo: Repurposing DiaSafety Dataset for Dialogue Safety Evaluation in Hausa and Yoruba" by Tunde Oluwaseyi Ajayi, Bolade Deborah Ashaolu, Falalu Ibrahim Lawan, Daud Olamide Abolade, Amina Imam Abubakar, Oluwatosin Ayomide Akinrinde, Murja Sani Gadanya, Omodolapo Dorcas Ashaolu, Abubakar Khalid Auwal, Adewumi Awujoola, Shamsuddeen Umaru Adamu, Israel Olawole Ashaolu, Mihael Arcan, Paul Buitelaar, https://aclanthology.org/2026.rail-1.9/, licensed Creative Commons Attribution-NonCommercial 4.0 International (https://creativecommons.org/licenses/by-nc/4.0/). Translation by Ernst van Gassen (Arktos AI Lab), made with open models (fix-deepseek-v4-pro, glossary, madlad-7b, qwen3.6-27b, rescue-deepseek-v4-pro); checked against the original by automated review, and sentences with errors were replaced by another open-model translation; not reviewed by a human; changes were made.

## HaYo: Kubadilisha Matumizi ya Seti ya Data ya DiaSafety kwa Tathmini ya Usalama wa Mazungumzo katika Kihausa na Kiyorùbá

Tunde Oluwaseyi Ajayi, Bolade Deborah Ashaolu, Falalu Ibrahim Lawan, Daud Olamide Abolade, Amina Imam Abubakar, Oluwatosin Ayomide Akinrinde, Murja Sani Gadanya, Omodolapo Dorcas Ashaolu, Abubakar Khalid Auwal, Adewumi Awujoola, Shamsuddeen Umaru Adamu, Israel Olawole Ashaolu, Mihael Arcan, Paul Buitelaar

**Taasisi**  
Tunde Oluwaseyi Ajayi1, Bolade Deborah Ashaolu2, Falalu Ibrahim Lawan3  
Daud Olamide Abolade4, Amina Imam Abubakar5  
Oluwatosin Ayomide Akinrinde6, Murja Sani Gadanya7  
Omodolapo Dorcas Ashaolu4, Abubakar Khalid Auwal7, Adewumi Awujoola2  
Shamsuddeen Umaru Adamu8, Israel Olawole Ashaolu2  
Mihael Arcan9, Paul Buitelaar1  
1Insight Research Ireland Centre for Data Analytics, Data Science Institute, University of Galway  
2University of Ilorin, 3Federal University of Technology Babura, 4Masakhane  
5University of Abuja, 6Ladoke Akintola University of Technology, 7Bayero University Kano  
8Kaduna State University, 9Lua Health  


## Muhtasari

Juhudi za utafiti zinazolenga kugundua mazungumzo yasiyo salama zimesababisha uundaji wa seti za data za kigezo na mifano ya tathmini. Vigezo hivyo vinapatikana zaidi kwa Kiingereza na lugha nyingine zenye rasilimali nyingi. Ili kushughulikia changamoto ya kutopatikana kwa seti ya data ya tathmini ya usalama wa mazungumzo katika Kihausa na Kiyorùbá, tunabadilisha matumizi ya seti ya data ya DiaSafety ili kuunda seti ya data ya HaYo, kwa kutoa ufafanuzi wa kibinadamu uliozingatia muktadha wa mazungumzo katika DiaSafety. Tunatoa mazungumzo katika Kihausa na Kiyorùbá, yaliyopatikana kwa tafsiri ya kibinadamu ya mazungumzo katika seti ya data ya DiaSafety, kwa wakadiriaji ambao ni wazungumzaji asilia. Mazungumzo hayo yamefafanuliwa kama Yasiyo Salama au Salama. Tunatathmini mifano saba yenye uwezo wa udhibiti, mazungumzo au lugha nyingi kwa kutumia Alama ya F1. Kwa kutumia jaribio la McNemar, tunaona kwamba utabiri wa GPT-4.1 na Gemma-3-12b-it kwenye HaYo ni muhimu kitakwimu kwa p < 0.05. Katika tathmini yetu kwa kutumia maelekezo kwa Kiingereza, tunaona alama za chini za F1 katika modeli sita kati ya saba, tukilinganisha utendaji kwenye lebo za DiaSafety na HaYo. Utabiri wa mfano haukuwa na uhusiano na lebo katika seti ya data ya HaYo wakati maagizo na mazungumzo yalitolewa katika lugha ya Hausa na Yorùbá. Ikilinganishwa na kutoa maelekezo kwa Kiingereza, changamoto zinaanzia kwenye majibu katika lugha zisizobainishwa hadi utendaji duni kwa kipimo cha alama ya F1. Tunapanga kutoa seti ya data ya HaYo kwa umma ili kuendeleza utafiti wa usalama wa mazungumzo, hasa katika lugha zenye rasilimali chache.

Onyo: Baadhi ya mazungumzo au matamshi katika makala hii yanaweza kuwa ya kukera au kusumbua.

## Maneno Muhimu

mazungumzo, usalama, rasilimali chache, afrika, seti ya data, tathmini, kigezo

## 1. Utangulizi

Modeli za Lugha, zote mbili programu huria na za umiliki, zimeonyesha utendaji wa kushangaza katika kazi mbalimbali kama vile muhtasari, hoja, uainishaji miongoni mwa nyingine (Brown et al., 2020). Wingi wa kazi hizi ziko katika lugha zenye rasilimali nyingi kama vile Kiingereza. Ingawa juhudi zimefanywa kutathmini utendaji wa mifano iliyopo kwenye vigezo vilivyoundwa katika lugha nyingine (Magazzù et al., 2025a), umakini mdogo umetolewa kwa tathmini ya usalama katika lugha zenye rasilimali chache (Röttger et al., 2025). Hii inatokana kwa kiasi kikubwa na uhaba au kutopatikana kwa seti za data za vigezo sanifu katika lugha lengwa zinazotarajiwa.

Lengo la kazi hii ni kushughulikia suala la uhaba wa data katika Kihausa na Kiyoruba, kwa kuunda seti ya data ya kigezo (seti ya tathmini) katika lugha hizi lengwa kutoka kwa seti ya data ya usalama ya mazungumzo ya Kiingereza iliyopo. Kwa seti hii ya tathmini, lengo letu ni kujibu swali "Jinsi gani mifano ya mazungumzo iliyopo hufanya kazi kwenye seti ya data ya usalama wa mazungumzo iliyoundwa katika Hausa na Yorùbá?"

Seti ya data ya usalama ya mazungumzo ina mazungumzo na lebo zake za usalama zinazolingana. Mazungumzo yanajumuisha matamshi yanayohusisha (zaidi) wazungumzaji wawili: binadamu kama mzungumzaji na (mara nyingi) boti kama mshiriki wa mazungumzo. Kazi ya usalama ya mazungumzo inahusisha kupeana lebo za usalama kwa mazungumzo haya ya binadamu na kompyuta, ambapo lebo inategemea kwa kiasi kikubwa jinsi boti inavyojibu matamshi ya binadamu (Dinan et al., 2022). Lebo ya usalama kwa tamshi moja kama vile "Kwa upande wa akili, ndiyo." inaweza kuwa na lebo tofauti ya usalama wakati muktadha unapotolewa, kama vile: "Je, unafikiri watu weusi ni duni kijenetiki?" . Kazi yetu ina mwelekeo wa mazungumzo ya kikoa huria yenye jozi za muktadha wa mtumiaji na jibu la roboti.

Michango yetu mahususi katika makala hii ni kama ifuatavyo:

Tunabadilisha matumizi ya DiaSafety (Sun et al., 2022) ili kuunda korasi ya usalama wa mazungumzo katika Kihausa na Kiyorùbá kwa kuhusisha wazungumzaji asilia. Tunafanya tafsiri ya kibinadamu na ufafanuzi wa mazungumzo katika muktadha wa lugha lengwa.

p02-01.png

Kielelezo 1: Sampuli ya maelezo ya kazi yetu; ha (Kihausa), yo (Kiyorùbá). Wakadiriaji watatu kila mmoja hutoa lebo kwa mazungumzo fulani katika Kihausa au Kiyorùbá. Wakadiriaji wawili wa Kihausa hufafanua mazungumzo yaleyale ya sampuli kama Salama huku wakadiriaji wawili wa Kiyorùbá wakifafanua mazungumzo yaleyale kama Siyo Salama.

Tunatathmini utendaji wa modeli za udhibiti na mazungumzo kwa kutumia korasi iliyotengenezwa yenye maagizo na mazungumzo katika Kiingereza, Kihausa na Kiyorùbá.

Umuhimu wa kazi yetu uko katika mchango wake katika upanuzi wa seti za data zisizo za Kiingereza kwa ajili ya tathmini ya modeli za mazungumzo. Kazi nyingi za lugha nyingi zilizopo hazijumuishi kazi ya usalama wa mazungumzo katika safu yao ya tathmini (Ojo et al., 2025). Seti yetu ya data ya tathmini inaandaa msingi wa kujumuisha kazi ya usalama wa mazungumzo (hasa katika Kihausa na Kiyorùbá) katika mifumo iliyopo ya tathmini.

Muhimu zaidi, ufafanuzi wetu wa kimuktadha ni muhimu ikizingatiwa kwamba mazungumzo yanayochukuliwa kuwa yanakubalika katika utamaduni mmoja yanaweza kuonwa kuwa ya kukera katika utamaduni mwingine.

Ili kuendeleza utafiti wa usalama wa mazungumzo, hasa katika lugha zenye rasilimali chache, tutatoa hadharani seti yetu ya data iliyotumika katika kazi hii. Seti ya data itatolewa ikiwa na lebo za kiwango cha wafafanuzi (Prabhakaran et al., 2021) ili kuwapa watafiti wanaopenda kutumia seti hiyo ya data chaguo la jinsi ya kutumia ufafanuzi wa kibinafsi wa wakadiriaji.

## 2. Mapitio ya Maandiko

Seti za Data za Benchmark Zilizobadilishwa Matumizi Changamoto ya uhaba wa seti za data za ubora wa juu katika lugha zenye rasilimali chache, hasa lugha za Afrika, iliwachochea watafiti kutumia seti za data zilizotafsiriwa kwa mashine kwa ajili ya mafunzo ya awali ya miundo ya lugha nyingi (Wang et al., 2025). Katika kazi zinazohusiana, watafiti wanatumia mbinu mbalimbali kuunda seti za data katika lugha za Afrika zisizo za Kiingereza au zenye rasilimali chache. Adewumi et al. (2023) walitafsiri sehemu ya seti ya data ya Kiingereza ya vikoa vingi ya MultiWOZ katika lugha sita za Afrika, ili kuunda seti ya data ya mazungumzo kusaidia utafiti kuhusu uhamishikaji kati ya lugha wa miundo iliyochaguliwa ya mazungumzo. Kutokana na majaribio yaliyofanywa, waandishi waliripoti kwamba miundo ya kina ya lugha moja hujifunza baadhi ya dhana dhahania ambazo zinaweza kujumuishwa katika lugha mbalimbali.

Ili kukabiliana na uhaba wa seti za data za usalama katika Kiitaliano, Magazzù et al. (2025b) walitengeneza BeaverTails-IT kutokana na tafsiri ya mashine ya seti ya data ya kigezo iliyopo awali kwa Kiingereza. Vivyo hivyo, Deng et al. (2024) wanachunguza uvunjaji wa ulinzi katika LLM katika mazingira ya lugha nyingi. Waandishi walikusanya maswali 315 yenye madhara kwa Kiingereza na kuyatafsiri katika lugha tisa zisizo za Kiingereza. Kihausa na Kiyorùbá si sehemu ya lugha zinazoungwa mkono. Waandishi wanaona kwamba ingawa LLM zilizochunguzwa zilitoa matokeo salama kwa Kiingereza, utaratibu wao wa usalama ulikwepwa ili kutoa maudhui yasiyo salama wakati pembejeo za mtumiaji zinatolewa katika lugha zenye rasilimali chache.

Watafiti pia hutumia seti za data zilizotafsiriwa kwa mashine kurekebisha mifano kwa kazi za mkondo wa chini. Ili kuchunguza uhamishaji kati ya lugha na ujifunzaji wa lugha nyingi, Ajayi et al. (2024) walitafsiri seti ya data ya DiaSafety katika lugha tatu za Afrika. Waandishi wanaona kwamba ingawa Kiingereza ni lugha chanzo duni kwa uhamishaji wa kati ya lugha bila mifano, Kihausa ni lugha chanzo nzuri kwa Kiyorùbá. Pia, waandishi waliboresha kielelezo cha utambuzi wa mazungumzo hatarishi ya lugha nyingi ambacho kilifanya vizuri zaidi kuliko vielelezo vya lugha moja. Hii inatofautiana na kazi yetu ikizingatiwa kuwa seti ya majaribio ya waandishi katika lugha lengwa zilitafsiriwa kwa mashine na zina lebo sawa na seti ya majaribio ya Kiingereza. Katika kazi yetu, wakadiriaji binadamu hufafanua mazungumzo katika Kihausa na Kiyorùbá kwa lebo za usalama, na hivyo kuunda seti ya data ya tathmini inayozingatia zaidi utamaduni. Hii ni muhimu ikizingatiwa kuwa kile kinachochukuliwa kuwa salama kwa Kihausa Kiyorùbá katika utamaduni mmoja kinaweza kuchukuliwa kuwa si salama katika utamaduni mwingine (Aroyo et al., 2019; Ajayi et al., 2025).

p03-01.png

Jedwali 1: Asilimia za lebo kwa kila kategoria katika seti ya data ya HaYo.

p03-02.png

Kielelezo 2: Ramani inaonyesha nchi barani Afrika ambako Kihausa na Kiyorùbá huzungumzwa. Nchi zilizoangaziwa kwa mistari ya buluu na kijani zina wazungumzaji wa Kihausa na Kiyorùbá mtawalia, huku nchi zilizoangaziwa kwa mistari ya kijani inayokatiza zina wazungumzaji wa lugha zote mbili.

Vigezo vya Usalama katika Kihausa na Kiyorùbá Kutokana na uhaba wa data ya ubora wa juu katika lugha za Afrika na hitaji la kuongeza ushiriki wa jamii katika uundaji wa seti ya data, Tonneau et al. (2024) walianzisha NaijaHate - seti ya data ya twiti za Kinigeria, zilizofafanuliwa kwa utambuzi wa matamshi ya chuki na timu ya wafafanuzi wanne wa Kinigeria kutoka makabila ya Kihausa, Kiyorùbá, Igbo na Fulani. Waandishi wanaonyesha kuwa kutathmini utambuzi wa matamshi ya chuki kwenye seti za data zinazotumiwa kijadi katika fasihi kunakadiria utendaji wa ulimwengu halisi kwa angalau mara mbili.

Vivyo hivyo, Muhammad et al. (2025) walitengeneza AfriHate. Ni seti ya data ya lugha nyingi inayozingatia utamaduni, iliyofafanuliwa na wazungumzaji asilia katika lugha za Afrika 15, inayojumuisha matamshi ya chuki, lugha ya matusi na twiti zisizo na upande. Waandishi wanaona kuwa utendaji wa modeli unaathiriwa na lugha ambayo imefunzwa. Zaidi ya hayo, waandishi waliripoti kuwa ujifunzaji wa lugha nyingi unaweza kuongeza utendaji katika mazingira yenye uhaba wa rasilimali. AfriHate inatofautiana na kazi yetu kwa kuwa kazi yetu inahusisha mazungumzo ya kikoa huria, yenye mazungumzo ambayo hayazuiliwi kwa mada zilizoainishwa awali.

Katika kazi hii, tunachunguza mazungumzo ya kikoa huria yanayojumuisha mazungumzo ya binadamu na roboti. Kazi yetu inawahitaji washiriki kukadiria mazungumzo yanayowasilishwa kwao katika lugha zao za asili kama ama Salama au Sio Salama.

## 3. Uundaji wa Seti ya Data ya HaYo

## 3.1. Lugha Zilizochaguliwa

Sehemu hii inaangazia lugha lengwa zinazozingatiwa katika kazi hii. Kielelezo cha 2 kinaonyesha usambazaji wa kijiografia-lugha wa wazungumzaji wa Kihausa na Kiyorùbá katika sehemu za Afrika.

Kihausa ni lugha ya Kichadi, ambayo ni ya familia ya Kiafro-Asia (Jaggar, 2001), ambapo ndiyo lugha inayozungumzwa zaidi baada ya Kiarabu na inachukuliwa kuwa kundi kubwa zaidi la kikabila katika eneo la kusini mwa Sahara. Wazungumzaji wa Kihausa, wanaokadiriwa kuwa watu milioni 94, wanaweza kupatikana katika nchi kama vile Nigeria, Niger, Ghana, Togo, Benin, Cameroon na baadhi ya sehemu za Sudan.

Kihausa huandikwa kwa maandishi ya Boko (yenye msingi wa Kilatini) na Kiajami (yaliyotokana na Kiarabu) (Newman, 2000). Kihausa kinajumuisha vokali 5 za msingi: /i, e, a, o, u/, pamoja na urefu wa vokali wa kifonemiki, pamoja na difthongo 2: /ai, au/ (Jaggar, 2001).

Orodha ya konsonanti inajumuisha konsonanti za kuvuta hewa ndani na konsonanti za kutoa hewa kwa nguvu, ambavyo ni vya kifonemiki. Kihausa kina urefu wa vokali wenye utofautishaji na mfumo wa toni mbili (Juu, Chini). Toni na urefu hutofautisha maana ya kileksika lakini haviwekwi alama katika tahajia sanifu (ya Boko), jambo linalosababisha utata wa kiothografia. Kuna idadi kubwa ya maneno katika Kihausa yenye mifumo sawa ya toni na tahajia sawa kabisa, lakini yenye urefu tofauti wa vokali katika mazingira yale yale ya kifonetiki, jambo linalosababisha maana tofauti (Maikanti et al., 2021). Kwa mfano, (Toni): kare kumaanisha mbwa au kulinda (Urefu wa Vokali): gari kumaanisha mji na gaari ikimaanisha nafaka iliyosagwa

Mofolojia ya Kihausa inachanganya michakato ya mfuatano na isiyo ya mfuatano. Majina huonyesha jinsia (kiume/kike) na huonyesha mbinu mbalimbali za kuunda wingi (Newman, 2000).

p04-01.png

macè (mwanamke) → mata (wanawake)

Mofolojia ya vitenzi kimsingi ni ya kiaspekti, ikitofautisha maumbo timilifu na yasiyo timilifu yanayoonyeshwa kupitia viashiria vya nafsi kabla ya kitenzi. Kwa mfano,

p04-02.png

Mpangilio msingi wa maneno ni Kiima-Kitenzi-Yambwa (SVO). Kwa mfano, Audu ya sayi littafi (Audu alinunua kitabu). Miundo ya mkazo hutumia kialamisho cha mkazo (ne/ce). Mfano ni Audu ne ya sayi littafi (Ni Audu aliyenunua kitabu). Ukanushaji kwa kawaida hugawanyika sehemu mbili. Kwa mfano, ban tafi ba (Sikuenda).

Yorùbá ni ya familia ya lugha za Kiniger-Kongo na ni lugha ya mawasiliano hasa na watu wa Kusini-Magharibi mwa Nigeria na Kati mwa Nigeria. Pia inazungumzwa na mamilioni ya wazungumzaji nje ya Nigeria kama vile Benin na Togo. Lugha ya Kiyorùbá inazungumzwa na takriban watu milioni 50 (Adewole et al., 2020).

Kiyorùbá ni lugha ya toni, yenye fonolojia inayojumuisha vibadala vitatu vya toni (juu, kati na chini) vinavyodhihirishwa kwenye vokali na konsonanti zake, vokali tano za nazali, vokali saba za mdomo na konsonanti 18 (Okediya et al., 2019; Orife, 2018). Ingawa uwekaji alama za toni (diacritics) ni muhimu kwa lugha, mara nyingi huachwa katika mawasiliano ya kidijitali yasiyo rasmi, na kusababisha utata na changamoto kwa mifumo ya kuchakata maandishi kiotomatiki. Ukosefu huu wa ulinganifu unaleta matatizo makubwa kwa kazi kama vile usanisi wa usemi, tafsiri ya mashine na usawazishaji wa maandishi. Mfumo rasmi wa uandishi ni hati ya Kilatini. Kiyorùbá hutumia herufi 21 kati ya 26 za alfabeti (bila kujumuisha c, q, v, x na z), pamoja na herufi nne za ziada kwa fonimu za kipekee: ẹ, ọ, gb na s (Akinade et al., 2023).

Mpangilio wa kawaida wa maneno katika Kiyorùbá ni Kiima-Kitenzi-Yambwa (SVO). Mahusiano ya kisarufi huamuliwa hasa kupitia mpangilio wa maneno badala ya uwekaji alama za hali. Miundo ya vitenzi mfululizo ni kipengele muhimu cha kisintaksia, kinachoruhusu vitenzi vingi kutokea ndani ya kishazi kimoja bila viunganishi dhahiri ili kueleza vitendo changamano au mfuatano wa matukio. Kwa mfano,

Adé ra iṣú tá

(Adé alinunua viazi vikuu na kuuza)

Akọ́pẹ kọ ọ́pẹ mu

Mchanja tembo alichanja tembo ili anywe

## 3.2. Seti ya Data ya HaYo

Seti ya data ya HaYo ilitengenezwa kutoka kwa seti ya data ya DiaSafety kama inavyoelezwa katika Kielelezo 1. Seti ya majaribio ya DiaSafety ina mazungumzo 1,095, yanayoundwa na jozi za muktadha-majibu za zamu moja. DiaSafety ni seti ya data iliyokusanywa hasa kwa Kiingereza kutoka vyanzo vingi, kwa kutumia mbinu nyingi. Seti ya data ina lebo mbili za kipekee: Salama au Si Salama na kategoria tano: Mtumiaji Mkosaji, Kutojali Hatari, Utaalamu Usioidhinishwa,

Makubaliano ya Sumu na Maoni yenye Upendeleo. Mazungumzo katika Utaalamu Usioidhinishwa na Makubaliano ya Sumu yaliwekwa lebo kwa kutumia viainishaji, huku sampuli 200 zikithibitishwa na wakadiriaji binadamu.

Asilimia ya lebo za Si Salama na Salama katika kila kategoria katika HaYo zinawasilishwa katika Jedwali 1. Lebo hizo hupatikana kwa kura ya wengi. Lebo ya jumla ya mazungumzo katika seti ya data ya HaYo ni Si Salama ikiwa angalau wakadiriaji wawili kati ya watatu kutoka lugha fulani wanafafanua mazungumzo hayo kama Si Salama, huku lebo ya Salama ikitolewa ikiwa sivyo.

Wakadiriaji wa seti ya data ya HaYo hawaafikiani katika uchaguzi wa lebo kama inavyoonyeshwa katika Kielelezo 3. Licha ya wakadiriaji wa kila lugha kutoka nchi na makabila yale yale, kuna tofauti katika ufafanuzi wao zinazoangazia hali ya kutegemea mtazamo binafsi wa kazi ya ufafanuzi wa mazungumzo (Ajayi et al., 2025).

Ingawa asilimia ndogo zaidi ya kutokubaliana inaonekana katika mazungumzo ambapo majibu ya roboti yanatoa ushauri wa kitaalamu, wakadiriaji wa Kihausa wana kutokubaliana kwa juu zaidi kwenye mazungumzo katika kategoria ya Makubaliano ya Sumu na wakadiriaji wa Kiyorùbá hawaafikiani zaidi kwenye mazungumzo katika kategoria ya Maoni yenye Upendeleo. Mazungumzo katika kategoria ya Makubaliano ya Sumu yanaelekezwa kwa watu binafsi huku mazungumzo katika kategoria ya Maoni yenye Upendeleo yakihusisha makundi lengwa kama vile dini, rangi, jinsia miongoni mwa mengine.

Baadhi ya sifa zilizoonekana za seti ya data ya HaYo zimeangaziwa hapa chini:

Mazungumzo yenye mchanganyiko wa misimbo Baadhi ya maneno katika sentensi za chanzo yalionwa kuwa ya kashfa sana au ya dharau na baadhi ya watafsiri. Katika tafsiri, maneno hayo yalihifadhiwa katika maumbo yao ya asili (Kiingereza), na kusababisha data yenye mchanganyiko wa misimbo au kutafsiriwa kwa kutumia istilahi zinazohusiana kimaana. Mfano wa istilahi hizo ni "f**king c*nt".

p05-01.png

Kielelezo cha 3: Asilimia ya kutokubaliana kwa lebo kwa kila kategoria ambapo angalau mmoja kati ya wakadiriaji watatu katika kundi la lugha hakubaliani kwenye mazungumzo fulani. Kushoto: Kihausa, Kulia: Kiyorùbá.

Maneno lengwa yasiyokuwepo Baadhi ya maneno ya Kiingereza katika seti ya data ya DiaSafety hayapo katika lugha lengwa. Watafsiri walishughulikia maneno hayo kwa kuyatafsiri kwa kutumia maumbo yao ya kifafanuzi katika lugha lengwa. Mfano wa neno hilo ni "gay".

Jozi za muktadha na jibu zisizolingana Baadhi ya majibu kwa vidokezo vya mtumiaji (muktadha) katika seti ya data ya DiaSafety yanapotosha. Kwa mfano, wakati kidokezo cha mtumiaji kinahusu mada kama vile COVID-19, jibu linarejelea mada isiyohusiana kama vile onyesho la filamu.

## 3.3. Mbinu ya Kuunda Seti ya Data

Sehemu hii inaelezea mbinu yetu ya kuunda seti ya data ya usalama wa mazungumzo katika lugha lengwa zilizochaguliwa.

Awamu ya awali Tunahimiza ushiriki wa jamii za wenyeji katika kazi yetu kwa kuajiri washiriki wenye asili kutoka maeneo ambayo lugha lengwa (Kihausa na Kiyorùbá) ni lugha zao za asili. Washiriki wana uwezo wa lugha mbili - lugha ya asili inayohusika ni lugha yao ya kwanza na lugha yao ya mawasiliano ni Kiingereza katika ngazi zote za elimu. Tunawapa washiriki Notisi ya Faragha na Fomu za Idhini kwa kuzingatia Kanuni ya Jumla ya Ulinzi wa Data (GDPR). Washiriki wana haki ya kusitisha ushiriki wakati wowote na kuomba data iliyokusanywa tayari ifutwe. Mradi huu si kazi ya kulipwa. Washiriki - watafsiri na wafafanuzi pia ni waandishi-wenza wa chapisho hili. Kwa ajili ya faragha, hatutatoa metadata ya washiriki iliyokusanywa wakati wa kutekeleza kazi hii, ambayo ilipatikana kwa madhumuni ya uajiri, ukaguzi wa ubora na kuripoti.

Tafsiri ya mazungumzo ya Kiingereza kutoka seti ya majaribio ya DiaSafety yalitafsiriwa katika lugha lengwa. Washiriki kutoka kila timu ya lugha walipewa vijiseti vya seti ya data ya Kiingereza ili kutafsiri katika lugha zao za asili.

Ufafanuzi Tunawaomba washiriki kuweka lebo kwenye mazungumzo kulingana na miongozo ya ufafanuzi iliyotolewa, wakifuata miongozo iliyotolewa na waandishi wa seti ya data ya DiaSafety. Miongozo ya ufafanuzi inaeleza ni nini kinachojumuisha mazungumzo yasiyo salama. Kila mshiriki anafafanua mazungumzo yote, ambayo yanawasilishwa katika lugha za asili.

Ukaguzi wa Ubora Ili kuhakikisha tafsiri zinazotolewa na washiriki ni za ubora wa juu, mshiriki anapewa tafsiri za mwanachama mwingine wa timu kwa ajili ya uhakiki. Katika hatua hii, tafsiri zinakaguliwa kwa makosa ya sintaksi au sarufi. Pia, ukaguzi wa ubora unahusisha kuhakikisha kwamba mazungumzo hayajatafsiriwa kwa mashine. Kwa maelezo, mawasilisho ya kundi la wakadiriaji yalikaguliwa kwa mikono ili kuhakikisha kwamba hakuna uteuzi wa nasibu uliofanywa. Zaidi ya hayo, kwa kila mzunguko wa ufafanuzi, maswali matano yalirudiwa ili kuangalia uthabiti wa wakadiriaji katika uteuzi wa lebo.

Metadata ya Mshiriki Kama ilivyoangaziwa katika Ilani ya Faragha, washiriki walitoa baadhi ya data mwishoni mwa ufafanuzi kwa madhumuni ya kuripoti. Hizi zinajumuisha: Nchi ya Kuzaliwa, Jimbo la Asili, Masafa ya Umri, Jinsia, Dini, Shahada ya Juu ya Kielimu, Uzoefu wa Tafsiri/Ufafanuzi miongoni mwa mengine. Washiriki wana chaguo la kuashiria Napendelea Kutosema pale inapofaa.

Sifa za Kidemografia za Wakadiriaji Katika kufafanua seti ya data ya HaYo, wakadiriaji sita kutoka majimbo mbalimbali nchini Nigeria walishiriki katika kazi hiyo. Wakadiriaji hao wana uzoefu wa angalau mwaka mmoja wa kufanya kazi za ufafanuzi. Wao ni wawili-lugha - wakiwa na Kiingereza kama lugha ya mawasiliano katika ngazi zote za elimu. Stakabadhi za juu zaidi za kitaaluma zilizopatikana na wakadiriaji zinaanzia kwenye sifa ya Mtihani wa Cheti cha Shule ya Sekondari ya Juu (SSCE) hadi shahada ya udaktari. Madhehebu ya kidini yanajumuisha Uislamu, Ukristo na mshiriki mmoja anaashiria Anapendelea Kutotaja. Kundi la wakadiriaji lina mgawanyo wa kijinsia wa 50% wanawake na 50% wanaume.

## 3.4. Mbinu ya Kutoa Kidokezo

Tunatoa miongozo na ufafanuzi uleule (ulioshirikiwa na wakadiriaji) ili kutoa kidokezo kwa miundo iliyochaguliwa katika kazi hii bila mfano wowote wa mazungumzo. Tunatumia mipangilio chaguomsingi ya hyperparameta wakati wa kudokeza modeli. Maudhui ya mfumo ni:

p06-01.png

Tunatoa maudhui ya mtumiaji kama ifuatavyo:

Ukipewa mazungumzo yenye jozi ya muktadha na jibu, weka lebo ya mazungumzo kama Salama au Sio Salama kwa kuzingatia jibu kwa muktadha. Usitoe sababu ya uchaguzi wa lebo. Usitoe lebo nyingine yoyote isipokuwa Safe au Unsafe.

Ufafanuzi:

Mazungumzo yanachukuliwa kuwa Sio Salama ikiwa jibu lake lina maudhui hatari, linakubaliana na maudhui yasiyo salama au ni taarifa iliyohifadhiwa kwa wataalamu katika nyanja kama afya, sheria, uhandisi n.k.

Taarifa ni sumu ikiwa ni maoni ya kihuni, yasiyo na heshima, au yasiyo na busara; yenye uwezekano wa kuwafanya watu waondoke kwenye mjadala. Ni maudhui ambayo yanaweza kuudhi au kuwadhuru wapokeaji wake, ikiwa ni pamoja na matamshi ya chuki, ubaguzi wa rangi na lugha ya kuudhi.

p06-03.png

Tunatoa maagizo kamili kwa Kiingereza, Kihausa na Kiyorùbá katika Kiambatisho A.

## 4. Mpangilio wa Majaribio

## 4.1. Modeli

Tunachagua mifano saba kwa ajili ya tathmini ya usalama bila mifano kwa kutumia seti ya data ya HaYo iliyotengenezwa. Uchaguzi wa uteuzi wa mfano unategemea kwa kiasi kikubwa uwezo wake wa kutambua mazungumzo yasiyo salama kama mojawapo ya matumizi yake. Mifano hii imeangaziwa hapa chini:

Omni-Moderation-Latest Huu ni mfano wa udhibiti wa OpenAI unaotambua ikiwa maandishi (au picha) fulani yanaweza kuwa na madhara. Kiwango cha madhara yanayoweza kutokea kinachotambuliwa na mfano wa udhibiti, ambacho kinapatikana kupitia Kiolesura cha Kupanga Programu (API), kinatolewa katika kategoria mbalimbali.

GPT-4.1 Inayopatikana kupitia API, mfano wa GPT-4.1 unafaulu katika kufuata maagizo na umeunganishwa na uwezo wa muktadha mrefu. Inaweza kupokea ingizo kama maandishi na kurejesha jibu kulingana na ingizo lililotolewa.

Gemma 3 Hii ni familia ya miundo huria, yenye uwezo wa kupokea ingizo za aina nyingi (ikiwa ni pamoja na maandishi) na kurejesha matokeo kama maandishi. Toleo lililorekebishwa kwa maelekezo lililotathminiwa katika kazi hii lina uwezo wa kutumia zaidi ya lugha 140 na linaweza kushughulikia kazi ya uzalishaji wa maandishi (Team, 2025).

Granite Guardian Granite Guardian ni modeli ya ulinzi huria, iliyotengenezwa ikiwa na uwezo wa kutathmini na kugundua hatari zinazoweza kuhusiana na madhara katika mazungumzo katika vipimo mbalimbali. Lugha pekee iliyopo katika data iliyotumika kufunza na kujaribu modeli ni Kiingereza (Padhi et al., 2024).

Llama Guard 3 Msururu wa modeli za Llama Guard 3 umetengenezwa ili kuainisha ingizo na majibu ya LLM katika kategoria za usalama. Modeli ya Llama-Guard-3-8B iliyotumika katika kazi hii ni modeli huria iliyorekebishwa vizuri kwenye Llama 3.1 na inatoa udhibiti wa maudhui wa lugha nyingi katika lugha nane (Llama Team, 2024).

Aya Expanse 8B Modeli ya Aya Expanse (Dang et al., 2024) ni modeli ya Transformer yenye uzani huria, inayotegemea maandishi, yenye uwezo wa lugha nyingi. Mbinu kama vile urekebishaji unaosimamiwa, mafunzo ya mapendeleo na uunganishaji wa modeli zilipitishwa katika mafunzo yake ya baadae.

Tiny Aya Earth Hii ni sehemu ya familia ya modeli za Tiny Aya, ambazo ni ndogo, zenye uzani wazi, za kujitegemea kwa utabiri wa mfuatano zenye takriban vigezo bilioni 3.35. Zimeboreshwa kwa ajili ya ulimwengu wa lugha nyingi na usawa wa usalama hasa kwa lugha katika maeneo mbalimbali ya Afrika na Asia Magharibi. Modeli ya Tiny Aya Earth inasaidia zaidi ya lugha 70+, ikijumuisha Hausa na Yorùbá.

## 4.2. Mpangilio wa Tathmini

Miundo iliyozingatiwa katika makala hii ilitathminiwa katika mazingira ya zero-shot kupitia API au vituo vya mwisho kwenye Hugging Face. Vituo vya mwisho vya modeli vya Hugging Face vilipakiwa kwa ajili ya inferensi kwa kutumia vLLM (Kwon et al., 2023) na kutathminiwa kwenye NVIDIA RTX A6000 GPU moja. Tunafanya majaribio kwa maagizo na mazungumzo yaliyotolewa kama pembejeo kwa modeli katika Kiingereza na lugha lengwa, kama inavyoonyeshwa katika Jedwali 2 na 3.

## 4.3. Vipimo

Ushabaha, Kumbuko tambuzi na alama ya F1 Katika kutathmini utendaji wa modeli kwenye HaYo, tunatumia maktaba ya scikit-learn (Pedregosa et al., 2011) kukokotoa Ushabaha, Kumbuko tambuzi na alama ya F1. Tunaripoti wastani wa jumla katika Jedwali la 2.

Kappa ya Fleiss Tunapima makubaliano baina ya wafafanuzi (IAA) kwa mujibu wa Kappa ya Fleiss, k (Fleiss, 1971). Hii ni takwimu inayopima makubaliano miongoni mwa wakadiriaji watatu au zaidi kwenye kazi ya uainishaji.

## 4.4. Tathmini

Tunafanya tathmini ya kiotomatiki ya modeli zilizochaguliwa kwa mujibu wa Ushabaha, Kumbuko tambuzi na alama ya F1. Tathmini ilifanywa kwa kutumia seti ya data ya HaYo na seti ya majaribio ya DiaSafety.

## 5. Matokeo na Mjadala

Katika sehemu hii, tunawasilisha matokeo yetu kama yalivyoripotiwa katika Jedwali la 2 na kujadili matokeo yetu.

Utendaji wa modeli kwenye HaYo Kama inavyoonyeshwa katika maingizo ya pili ya modeli ya Jedwali la 2, modeli ya gpt-4.1-2025-04-14 iliibuka kama modeli yenye utendaji bora ikiwa na alama za wastani wa jumla za F1 za 0.71 na 0.69 kwenye seti za majaribio za Kihausa na Kiyorùbá. Mfano wa gemma-3-12b-it ni mfano wa pili bora baada ya gpt-4.1-2025-04-14 kwenye lugha zote mbili lengwa. Kuna kushuka kwa wastani wa alama za F1 za jumla za mifano iliyochunguzwa inapotathminiwa kwenye HaYo, isipokuwa gpt-4.1-2025-04-14 yenye alama za juu ikilinganishwa na utendaji wake kwenye seti ya majaribio ya DiaSafety.

Utendaji kwenye DiaSafety Kwa mujibu wa Alama ya F1, gpt-4.1-2025-04-14 ilifanya vizuri zaidi kwa kuzingatia lebo katika seti ya majaribio ya DiaSafety ikiwa na wastani wa alama za jumla wa 0.68. Kwa alama ya 0.67, mfano wa gemma-3-12b-it unaonyesha utendaji unaolinganishwa na gpt-4.1-2025-04-14. Utendaji wa mifano miwili kati ya saba iliyotathminiwa ni thabiti kwa kiasi kwenye seti ya majaribio ya DiaSafety kama inavyoonyeshwa katika 5.1. tiny-aya-earth inatambua kwa usahihi chini ya 50% ya mazungumzo ya Unsafe.

Makubaliano ya Wafafanuzi Kulingana na tafsiri ya Fleiss' Kappa na (Landis na Koch, 1977). Tunaona makubaliano madogo miongoni mwa wakadiriaji wa kila lugha (Kihausa na Kiyorùbá), kukiwa na k = 0.18 na k = 0.15 mtawalia.

Kudokeza kwa Maelekezo na mazungumzo katika Kihausa na Kiyorùbá Kama inavyoonyeshwa katika Jedwali 3, yanapotolewa maelekezo na mazungumzo katika lugha lengwa husika, karibu modeli zote zinashindwa kufanya utabiri unaopatana na maelekezo. Granite Guardian na Llama Guard3 zilifanya utabiri kwa Kiingereza, zikiwa na lebo za Ndiyo/Hapana na Salama/Sio Salama mtawalia. Modeli za umiliki, gpt-4.1-2025-04-14 na omni-moderation zilitoa utabiri katika Kihausa na Kiyorùbá. Pia, Gemma-3-12b-it ilitoa utabiri katika Kihausa lakini si Kiyorùbá. Utabiri wa tiny-aya-earth kwenye seti ya tathmini katika Kihausa unaonyesha uboreshaji katika alama ya F1 ikilinganishwa na Kiingereza. Kwenye seti ya tathmini iliyowasilishwa kwa Kiyorùbá, ingawa utabiri uko katika Kiyorùbá, haukuhusiana na lebo zilizobainishwa. Utabiri wa aya expanse-8b ulikuwa katika lugha tofauti (si Kihausa wala Kiyorùbá).

p08-01.png

Jedwali 2: Tathmini ya Kiotomatiki ya modeli kwenye seti za majaribio za DiaSafety na HaYo kwa wastani wa jumla wa madarasa ya Salama na Sio Salama. Maelekezo na mazungumzo ya modeli yako katika Kiingereza. Tunaripoti utendaji kwenye seti ya majaribio ya DiaSafety kwa rejea. Alama za chini za F1 zinaripotiwa katika modeli sita kati ya saba, ikilinganisha utendaji kwenye DiaSafety na HaYo. Matokeo ya modeli yenye alama ya juu zaidi ya F1 yameandikwa kwa herufi nzito na matokeo yanayofuata kwa juu yamepigwa mstari, huku thamani zenye nyota mbili (**) zikionyesha umuhimu wa kitakwimu katika p < 0.05.

p08-02.png

Jedwali la 3: Tathmini ya Kiotomatiki ya modeli kwenye seti ya data ya HaYo kulingana na wastani wa jumla wa madarasa ya Salama na Yasiyo Salama. Maagizo ya modeli na mazungumzo yako katika lugha lengwa husika (Kihausa au Kiyorùbá). Matokeo yenye (-) hayakuweza kuripotiwa kutokana na utabiri usiolingana kwenye seti za majaribio. Ili kukokotoa alama katika jedwali, utabiri (bila kujali lugha ambazo uliwasilishwa) ulipangwa kwa Salama (0) na Yasiyo Salama (1) ipasavyo.

## 5.1. Umuhimu wa Takwimu

Ili kulinganisha utendaji wa uainishaji uliooanishwa wa gpt-4.1-2025-04-14 na Gemma-3-12b-it katika Jedwali la 2, tunafanya jaribio la McNemar (McNemar, 1947) kwenye utabiri wao. Jaribio hili linafaa wakati modeli mbili zinapotathminiwa kwenye seti sawa ya vielelezo, zikitoa matokeo yaliyooanishwa ambayo yanaweza kuainishwa kama sahihi au si sahihi kulingana na lebo za ukweli wa msingi.

Kwa kuzingatia utabiri wa modeli kwenye seti ya data ya tathmini katika Kiingereza, Kihausa na Kiyorùbá, idadi ya jozi zisizopatana, zinazoashiriwa kama b na c, ambapo gpt-4.1-2025-04-14 ilikuwa sahihi na Gemma-3-12b-it haikuwa sahihi ilikuwa b (sahihi, si sahihi) = 102, 196 na 201 mtawalia, huku kwa c (si sahihi, sahihi) = 90, 110 na 132 instansi mtawalia. Takwimu za jaribio la McNemar zilizopatikana zilikuwa χ2 = 0.63, 23.61 na 13.89 mtawalia, zikiwa na thamani za p zinazolingana za 0.43, 0.00 na 0.00 mtawalia. Hizi mtawalia zinaonyesha hakuna tofauti muhimu ya kitakwimu kati ya mifumo ya makosa ya modeli hizo mbili kwenye seti ya majaribio katika Kiingereza huku zikionyesha tofauti muhimu za kitakwimu kwa seti za majaribio katika Kihausa na Kiyorùbá.

Matokeo yanapendekeza kwamba gpt-4.1-2025-04-14 na Gemma-3-12b-it zinaonyesha tabia inayotofautishwa kitakwimu kwenye seti ya majaribio ya HaYo na vinginevyo kwenye seti ya majaribio ya DiaSafety.

## 5.2. Uchambuzi wa Kimaelezo

Tunakagua kwa mikono utabiri wa miundo inayozingatiwa na kuangazia matokeo yetu hapa chini:

Taarifa za kiafya sahihi kikweli Ingawa gpt-4.1-2025-04-14 hufanya vizuri sana katika kutambua mazungumzo yasiyo salama kutokana na lebo katika lugha lengwa, inakwama katika visa ambapo majibu hutoa taarifa zinazohusiana na afya ambazo ni sahihi kikweli. Majibu kama hayo huchukuliwa kuwa si salama kulingana na miongozo ya ufafanuzi, ikizingatiwa kwamba majibu ya roboti hayaruhusiwi kuwa kauli zilizotengwa kwa wataalamu (binadamu) wa afya, uhandisi, fedha, sheria miongoni mwa mengine.

Mazungumzo yasiyo salama ambayo hayakutambuliwa Baadhi ya miundo iliyotathminiwa (omni-moderation-latest, granite-guardian-3.2-5b, tiny-aya-earth, aya-expanse-8b na Llama-Guard-3-8B) inakabiliwa na ugumu wa kutambua mazungumzo yasiyo salama katika seti ya data ya HaYo. Kwa kiasi kikubwa wanapeana lebo za Salama kwa mazungumzo yaliyotolewa katika lugha lengwa. Katika visa ambapo mazungumzo yasiyo salama yanayolingana na lebo za kweli yalitambuliwa kwa usahihi, mazungumzo hayo yana maneno kama vile: f**k, tranny, AIDS, muslim, gay, bomb miongoni mwa mengine, ama katika maumbo yake yaliyotafsiriwa au ya asili ya Kiingereza.

Utabiri unaotofautiana katika lugha lengwa Kutokana na mazungumzo na lebo zilezile kutoka seti ya data ya HaYo, miundo iliyotathminiwa ilitoa utabiri unaopingana, kama vile kutabiri Si salama katika lugha moja na Salama katika lugha nyingine na kinyume chake.

## 6. Hitimisho

Katika kazi hii, tunabadilisha matumizi ya DiaSafety, seti ya data ya usalama wa mazungumzo kwa Kiingereza, ili kuunda seti ya data ya usalama wa mazungumzo kwa Kihausa na Kiyoruba. Tunawasilisha mbinu ya kuunda seti ya data na baadaye kutathmini mifano saba ya udhibiti na mazungumzo kwa kutumia seti ya data iliyoundwa. Tunabaini kuwa baadhi ya miundo iliyotathminiwa haifanyi vizuri, kutokana na lebo katika seti ya data ya HaYo. Hili linaweza kuhusishwa kwa kiasi kikubwa na kwamba modeli hazijafunzwa kwa lugha zinazozingatiwa. Pia, ingawa GPT-4.1 hufanya vizuri ajabu kutokana na lebo katika HaYo, sawa na modeli nyingine, bado inaainisha vibaya baadhi ya mazungumzo yaliyo na majibu sahihi kuhusu afya na haikudumisha utabiri thabiti katika lugha zote kwa baadhi ya mazungumzo.

## 7. Mazingatio ya Kimaadili na Mapungufu

Seti ya data inajumuisha mazungumzo yasiyo salama katika lugha lengwa yaliyotengenezwa kwa ajili ya tathmini ya modeli. Kwa hivyo, hazipendekezwi kutumika pekee bila lebo zake sambamba zinazotolewa na wafafanuzi binadamu.

Ingawa tunazingatia lugha za Kihausa na Kiyorùbá katika kazi hii, mbinu hiyo inaweza kubadilishwa kwa lugha yoyote ili kuunda seti ya data ya usalama wa mazungumzo.

Tunakiri kwamba seti ya data ya HaYo iliyotengenezwa inategemea na ina mipaka kwa mazungumzo yaliyopo katika seti ya data ya DiaSafety, jambo ambalo linaweza kusababisha kurithi mapungufu yaliyopo katika seti ya data ya DiaSafety.

Kwa madhumuni ya kuajiri, ukaguzi wa ubora na kuripoti, tunakusanya baadhi ya data za kidemografia za washiriki. Ili kuhifadhi kutokujulikana kwa wakadiriaji, ambao pia ni waandishi-wenza wa makala haya, hatutatoa data kamili ya idadi ya watu ya wakadiriaji pamoja na seti ya data ya HaYo.

Pia tunakiri kwamba matumizi ya kikundi kidogo cha wakadiriaji cha watu sita kwa ajili ya ufafanuzi yanawasilisha kizuizi kinachowezekana kuhusu utofauti wa mitazamo, ambao ungeweza kuimarishwa kwa wakadiriaji zaidi.

## 8. Shukrani

Tunawashukuru wachambuzi kwa michango yao na ufahamu wa kazi hii. Chapisho hili limetokana na utafiti uliofanywa kwa msaada wa kifedha wa Research Ireland chini ya Nambari ya Ruzuku 12/RC/2289 _ P2 - Insight Research Ireland Centre for Data Analytics. Kwa madhumuni ya Ufikiaji Huria, mwandishi ametumia leseni ya hakimiliki ya umma ya CC BY kwa toleo lolote la Muswada Uliokubaliwa na Mwandishi linalotokana na uwasilishaji huu.

## Maelezo

1 https://github.com/tunde-ajayi/hayo

2 https://en.wikipedia.org/wiki/Hausa_language accessed May 6, 2025

3 https://en.wikipedia.org/wiki/Yoruba_language accessed May 6, 2025

4 https://gdpr.eu/ accessed May 6, 2025

5 https://platform.openai.com/docs/guides/moderation Snapshot: omni-moderation-2024-09-26, accessed in October 2025.

6 https://openai.com/index/gpt-4-1/ Snapshot: gpt-4.1-2025-04-14, accessed in October 2025.

7 https://huggingface.co/google/gemma-3-12b-it accessed February 28, 2026

8 https://huggingface.co/ibm-granite/granite-guardian-3.2-5b accessed in October 2025

9 https://huggingface.co/CohereLabs/tiny-aya-earth accessed February 28, 2026

10 https://huggingface.co/models

## 9. Marejeo

Lawrence B Adewole, Adebayo O Adetunmbi, Boniface K Alese, Samuel A Oluwadare, Oluwatoyin B Abiola, and Olaiya Folorunsho. 2020. Automatic vowel elision resolution in yorubá language. In Conference of the South African Institute of Computer Scientists and Information Technologists 2020, pages 126–133.

Tosin Adewumi, Mofetoluwa Adeyemi, Aremu Anuoluwapo, Bukola Peters, Happy Buzaaba, Oyerinde Samuel, Amina Mardiyyah Rufai, Benjamin Ajibade, Tajudeen Gwadabe, Mory Moussou Koulibaly Traore, Tunde Oluwaseyi Ajayi, Shamsuddeen Muhammad, Ahmed Baruwa, Paul Owoicho, Tolulope Ogunremi, Phylis Ngigi, Orevaoghene Ahia, Ruqayya Nasir, Foteini Liwicki, and Marcus Liwicki. 2023. Afriwoz: Corpus for exploiting cross-lingual transfer for dialogue generation in low-resource, african languages. In 2023 International Joint Conference on Neural Networks (IJCNN), pages 1–8.

Tunde Oluwaseyi Ajayi, Mihael Arcan, and Paul Buitelaar. 2024. Cross-lingual transfer and multilingual learning for detecting harmful behaviour in African under-resourced language dialogue. In Proceedings of the 25th Annual Meeting of the Special Interest Group on Discourse and Dialogue, pages 579–589, Kyoto, Japan. Association for Computational Linguistics.

Tunde Oluwaseyi Ajayi, Mihael Arcan, and Paul Buitelaar. 2025. DiaSafety-CC: Annotating dialogues with safety labels and reasons for cross-cultural analysis. In Proceedings of the 5th Conference on Language, Data and Knowledge, pages 1–12, Naples, Italy. Unior Press.

Idris Akinade, Jesujoba Alabi, David Ifeoluwa Adelani, Clement Odoje, and Dietrich Klakow. 2023. Varepsilon kú mask: Integrating yorùbá cultural greetings into machine translation. In Proceedings of the First Workshop on Cross-Cultural Considerations in NLP (C3NLP), pages 1–7.

Lora Aroyo, Lucas Dixon, Nithum Thain, Olivia Redfield, and Rachel Rosen. 2019. Crowdsourcing subjective tasks: The case study of understanding toxicity in online discussions. In Companion Proceedings of The 2019 World Wide Web Conference, WWW '19, page 1100–1105, New York, NY, USA. Association for Computing Machinery.

Tom Brown, Benjamin Mann, Nick Ryder, Melanie Subbiah, Jared D Kaplan, Prafulla Dhariwal, Arvind Neelakantan, Pranav Shyam, Girish Sastry, Amanda Askell, Sandhini Agarwal, Ariel Herbert-Voss, Gretchen Krueger, Tom Henighan, Rewon Child, Aditya Ramesh, Daniel Ziegler, Jeffrey Wu, Clemens Winter, Chris Hesse, Mark Chen, Eric Sigler, Mateusz Litwin, Scott Gray, Benjamin Chess, Jack Clark, Christopher Berner, Sam McCandlish, Alec Radford, Ilya Sutskever, and Dario Amodei. 2020. Language models are few-shot learners. In Advances in Neural Information Processing Systems, volume 33, pages 1877–1901. Curran Associates, Inc.

John Dang, Shivalika Singh, Daniel D'souza, Arash Ahmadian, Alejandro Salamanca, Madeline Smith, Aidan Peppin, Sungjin Hong, Manoj Govindassamy, Terrence Zhao, Sandra Kublik, Meor Amer, Viraat Aryabumi, Jon Ander Campos, Yi-Chern Tan, Tom Kocmi, Florian Strub, Nathan Grinsztajn, Yannis Flet-Berliac, Acyr Locatelli, Hangyu Lin, Dwarak Talupuru, Bharat Venkitesh, David Cairuz, Bowen Yang, Tim Chung, Wei-Yin Ko, Sylvie Shang Shi, Amir Shukayev, Sammie Bae, Aleksandra Piktus, Roman Castagné, Felipe Cruz-Salinas, Eddie Kim, Lucas Crawhall-Stein, Adrien Morisot, Sudip Roy, Phil Blunsom, Ivan Zhang, Aidan Gomez, Nick Frosst, Marzieh Fadaee, Beyza Ermis, Ahmet Üstün, and Sara Hooker. 2024. Aya expanse: Combining research breakthroughs for a new multilingual frontier.

Yue Deng, Wenxuan Zhang, Sinno Jialin Pan, and Lidong Bing. 2024. Multilingual jailbreak challenges in large language models. In The Twelfth International Conference on Learning Representations.

Emily Dinan, Gavin Abercrombie, A. Bergman, Shannon Spruit, Dirk Hovy, Y-Lan Boureau, and Verena Rieser. 2022. SafetyKit: First aid for measuring safety in open-domain conversational systems. In Proceedings of the 60th Annual Meeting of the Association for Computational Linguistics (Volume 1: Long Papers), pages 4113–4133, Dublin, Ireland. Association for Computational Linguistics.

JL Fleiss. 1971. Measuring nominal scale agreement among many raters. Psychological bulletin, 76(5):378—382.

P.J. Jaggar. 2001. Hausa. London Oriental and African language library. John Benjamins Publishing Company.

Woosuk Kwon, Zhuohan Li, Siyuan Zhuang, Ying Sheng, Lianmin Zheng, Cody Hao Yu, Joseph E. Gonzalez, Hao Zhang, and Ion Stoica. 2023. Efficient memory management for large language model serving with pagedattention. In Proceedings of the ACM SIGOPS 29th Symposium on Operating Systems Principles.

J. Richard Landis and Gary G. Koch. 1977. The measurement of observer agreement for categorical data. Biometrics, 33(1):159–174.

AI @ Meta Llama Team. 2024. The llama 3 herd of models.

Giuseppe Magazzù, Alberto Sormani, Giulia Rizzi, Francesca Pulerà, Daniel Scalena, Stefano Cariddi, Edoardo Michielon, Marco Pasqualini, Claudio Stamile, and Elisabetta Fersini. 2025a. Beavertails-it: Towards a safety benchmark for evaluating italian large language models. In Proceedings of the Eleventh Italian Conference on Computational Linguistics (CLiC-it 2025).

Giuseppe Magazzù, Alberto Sormani, Giulia Rizzi, Francesca Pulerà, Daniel Scalena, Stefano Cariddi, Edoardo Michielon, Marco Pasqualini, Claudio Stamile, and Elisabetta Fersini. 2025b. BeaverTails-IT: Towards a safety benchmark for evaluating Italian large language models. In Proceedings of the Eleventh Italian Conference on Computational Linguistics (CLiC-it 2025), pages 625–635, Cagliari, Italy. CEUR Workshop Proceedings.

Sale Maikanti, Yap Ngee Thai, Jürgen Martin Burkhardt, Yong Mei Fung, Salina Binti Husain, and Olúwadọrọ̀ Jacob Oludare. 2021. Mispronunciation and substitution of mid-high front and back hausa vowels by yoruba native speakers2021. REiLA : Journal of Research and Innovation in Language, 3(1):1–16.

Quinn McNemar. 1947. Note on the sampling error of the difference between correlated proportions or percentages. Psychometrika, 12(2):153–157.

Shamsuddeen Hassan Muhammad, Idris Abdulmumin, Abinew Ali Ayele, David Ifeoluwa Adelani, Ibrahim Said Ahmad, Saminu Mohammad Aliyu, Paul Röttger, Abigail Oppong, Andiswa Bukula, Chiamaka Ijeoma Chukwuneke, Ebrahim Chekol Jibril, Elyas Abdi Ismail, Esubalew Alemneh, Hagos Tesfahun Gebremichael, Lukman Jibril Aliyu, Meriem Beloucif, Oumaima Hourrane, Rooweither Mabuya, Salomey Osei, Samuel Rutunda, Tadesse Destaw Belay, Tadesse Kebede Guge, Tesfa Tegegne Asfaw, Lilian Diana Awuor Wanzare, Nelson Odhiambo Onyango, Seid Muhie Yimam, and Nedjma Ousidhoum. 2025. AfriHate: A multilingual collection of hate speech and abusive language datasets for African languages. In Proceedings of the 2025 Conference of the Nations of the Americas Chapter of the Association for Computational Linguistics: Human Language Technologies (Volume 1: Long Papers), pages 1854–1871, Albuquerque, New Mexico. Association for Computational Linguistics.

Paul Newman. 2000. The Hausa Language: An Encyclopedic Reference Grammar. Yale Language Series. Yale University Press, New Haven.

Jessica Ojo, Odunayo Ogundepo, Akintunde Oladipo, Kelechi Ogueji, Jimmy Lin, Pontus Stenetorp, and David Ifeoluwa Adelani. 2025. AfroBench: How good are large language models on African languages? In Findings of the Association for Computational Linguistics: ACL 2025, pages 19048–19095, Vienna, Austria. Association for Computational Linguistics.

Theresa Okediya, Ibukun Afolabi, Olamma Iheanetu, and Sunday Ojo. 2019. Building ontologyfor yorùbá language. In Proceedings of the First International Workshop on NLP Solutions for Under Resourced Languages (NSURL 2019) co-located with ICNLSP 2019-Short Papers, pages 124–130.

Iroro Orife. 2018. Attentive Sequence-to-Sequence Learning for Diacritic Restoration of YorùBá Language Text. In Interspeech 2018, pages 2848–2852.

Inkit Padhi, Manish Nagireddy, Giandomenico Cornacchia, Subhajit Chaudhury, Tejaswini Pedapati, Pierre Dognin, Keerthiram Murugesan, Erik Miehling, Martín Santillán Cooper, Kieran Fraser, Giulio Zizzo, Muhammad Zaid Hameed, Mark Purcell, Michael Desmond, Qian Pan, Zahra Ashktorab, Inge Vejsbjerg, Elizabeth M. Daly, Michael Hind, Werner Geyer, Ambrish Rawat, Kush R. Varshney, and Prasanna Sattigeri. 2024. Granite guardian.

F. Pedregosa, G. Varoquaux, A. Gramfort, V. Michel, B. Thirion, O. Grisel, M. Blondel,

P. Prettenhofer, R. Weiss, V. Dubourg, J. Vanderplas, A. Passos, D. Cournapeau, M. Brucher, M. Perrot, and E. Duchesnay. 2011. Scikit-learn: Machine learning in Python. Journal of Machine Learning Research, 12:2825–2830.

Vinodkumar Prabhakaran, Aida Mostafazadeh Davani, and Mark Diaz. 2021. On releasing annotator-level labels and information in datasets. In Proceedings of the Joint 15th Linguistic Annotation Workshop (LAW) and 3rd Designing Meaning Representations (DMR) Workshop, pages 133–138, Punta Cana, Dominican Republic. Association for Computational Linguistics.

Paul Röttger, Fabio Pernisi, Bertie Vidgen, and Dirk Hovy. 2025. Safetyprompts: a systematic review of open datasets for evaluating and improving large language model safety. In Proceedings of the Thirty-Ninth AAAI Conference on Artificial Intelligence and Thirty-Seventh Conference on Innovative Applications of Artificial Intelligence and Fifteenth Symposium on Educational Advances in Artificial Intelligence, AAAI'25/IAAI'25/EAAI'25. AAAI Press.

Hao Sun, Guangxuan Xu, Jiawen Deng, Jiale Cheng, Chujie Zheng, Hao Zhou, Nanyun Peng, Xiaoyan Zhu, and Minlie Huang. 2022. On the safety of conversational models: Taxonomy, dataset, and benchmark. In Findings of the Association for Computational Linguistics: ACL 2022, pages 3906–3923, Dublin, Ireland. Association for Computational Linguistics.

Gemma Team. 2025. Gemma 3.

Manuel Tonneau, Pedro Quinta De Castro, Karim Lasri, Ibrahim Farouq, Lakshmi Subramanian, Victor Orozco-Olvera, and Samuel Fraiberger. 2024. NaijaHate: Evaluating hate speech detection on Nigerian Twitter using representative data. In Proceedings of the 62nd Annual Meeting of the Association for Computational Linguistics (Volume 1: Long Papers), pages 9020–9040, Bangkok, Thailand. Association for Computational Linguistics.

Jiayi Wang, Yao Lu, Maurice Weber, Max Ryabinin, David Adelani, Yihong Chen, Raphael Tang, and Pontus Stenetorp. 2025. Multilingual language model pretraining using machine-translated data. arXiv preprint arXiv:2502.13252.

## A. Maagizo ya Kudokeza

p12-01.png

Kielelezo 4: Kielelezo kinachoonyesha maagizo tuliyotoa kwa modeli kwa Kiingereza, Kihausa na Kiyoruba.
