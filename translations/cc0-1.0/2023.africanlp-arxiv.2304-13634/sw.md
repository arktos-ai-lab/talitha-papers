> Machine translation (sw) of "HausaNLP at SemEval-2023 Task 12: Leveraging African Low Resource TweetData for Sentiment Analysis" by Saheed Abdullahi Salahudeen, Falalu Ibrahim Lawan, Ahmad Mustapha Wali, Amina Abubakar Imam, Aliyu Rabiu Shuaibu, Aliyu Yusuf, Nur Bala Rabiu, Musa Bello, Shamsuddeen Umaru Adamu, Saminu Mohammad Aliyu, Murja Sani Gadanya, Sanah Abdullahi Muaz, Mahmoud Said Ahmad, Abdulkadir Abdullahi, Abdulmalik Yusuf Jamoh, https://arxiv.org/abs/2304.13634, licensed Creative Commons CC0 1.0 Universal (Public Domain Dedication) (https://creativecommons.org/publicdomain/zero/1.0/). Translation by Ernst van Gassen (Arktos AI Lab), made with open models (fix-deepseek-v4-pro, glossary, madlad-7b, opus-mt, qwen3.6-27b, rescue-deepseek-v4-pro); checked against the original by automated review, and sentences with errors were replaced by another open-model translation; not reviewed by a human; changes were made.

## HausaNLP katika SemEval-2023 Kazi 12: Kutumia Data ya Tweet za Rasilimali Ndogo za Afrika kwa Uchambuzi wa Hisia

Saheed Abdullahi Salahudeen, Falalu Ibrahim Lawan, Ahmad Mustapha Wali, Amina Abubakar Imam, Aliyu Rabiu Shuaibu, Aliyu Yusuf, Nur Bala Rabiu, Musa Bello, Shamsuddeen Umaru Adamu, Saminu Mohammad Aliyu, Murja Sani Gadanya, Sanah Abdullahi Muaz, Mahmoud Said Ahmad, Abdulkadir Abdullahi, Abdulmalik Yusuf Jamoh

**Taasisi**  
Saheed Abdullahi Salahudeen1, Falalu Ibrahim Lawan1, Ahmad Mustapha Wali2,  
Amina Abubakar Imam3, Aliyu Rabiu Shuaibu4, Aliyu Yusuf5, Nur Bala Rabiu6,  
Musa Bello1, Shamsuddeen Umaru Adamu1, Saminu Mohammad Aliyu6,  
Murja Sani Gadanya6, Sanah Abdullahi Muaz6, Mahmoud Said Ahmad,  
Abdulkadir Abdullahi7, Abdulmalik Yusuf Jamoh8  
∀HausaNLP, 1Kaduna State University, 2University of Bucharest, 3University of Abuja,  
4Nile University, 5Universiti Teknologi PETRONAS, 6Bayero University Kano,  
7Shehu Shagari College of Education, 8Ahmadu Bello University, Zaria  


## Muhtasari

Tunawasilisha matokeo ya Kazi 12 ya SemEval-2023, kazi ya pamoja ya uchambuzi wa hisia kwa lugha za Afrika zenye rasilimali chache kwa kutumia seti ya data ya Twitter. Kazi hii ilikuwa na kazi ndogo tatu; kazi ndogo A ni uainishaji wa hisia za lugha moja ukiwa na mikondo 12 ambayo yote ni lugha moja, kazi ndogo B ni uainishaji wa hisia za lugha nyingi kwa kutumia mikondo katika kazi ndogo A na kazi ndogo C ni uainishaji wa hisia bila mafunzo ya moja kwa moja. Tunatoa matokeo na maelezo ya kazi ndogo A, kazi ndogo B na kazi ndogo C. Pia tunatoa msimbo kwenye github. Lengo letu ni kutumia data ya tweet za rasilimali ndogo kwa kutumia Afro-xlmr-large iliyofunzwa awali, AfriBERTa-Large, Bert-base-arabic-camelbert-da-sentiment (Arabic-camelbert), Multilingual-BERT (mBERT) na modeli za BERT kwa ajili ya uchambuzi wa hisia wa lugha 14 za Afrika. Seti za data za kazi ndogo hizi zinajumuisha seti za data za Twitter zilizolebelwa kwa madarasa mengi za viwango vya marejeleo kutoka kwa lugha hizi. Matokeo yetu yanaonyesha kuwa modeli ya Afro-xlmr-large ilifanya vizuri zaidi ikilinganishwa na modeli nyingine katika seti nyingi za data za lugha. Vilevile, lugha za Nigeria: Hausa, Igbo, na Yoruba ziliweza kufikia utendaji bora ikilinganishwa na lugha nyingine na hii inaweza kuhusishwa na kiasi kikubwa cha data kilichopo katika lugha hizo.

## 1 Utangulizi

Mitandao ya kijamii inatoa jukwaa lenye maoni ya maudhui ya data juu ya mada nyingi za kuvutia, kama vile mapitio ya bidhaa, maoni juu ya ununuzi au huduma, maslahi ya kisiasa, n.k., ambayo yanaundwa kwa nguvu na watumiaji katika lugha tofauti. Uchambuzi wa hisia katika lugha nyingi unahitajika kwa sababu ya haja ya uainishaji wa ufanisi wa maudhui haya. Hata hivyo, idadi kubwa ya utafiti juu ya uchambuzi wa hisia umefanyika katika lugha zenye rasilimali nyingi (Jha et al., 2016; Vilares et al., 2016; Heikal et al., 2018; Elhadad et al., 2019; Abdullahi et al., 2021; Carvalho na Plastino, 2021) wakati lugha kadhaa za Afrika zenye rasilimali chache zinapata umakini mdogo katika matumizi ya usindikaji wa lugha asilia (NLP) kutokana na ukosefu wa data zinazopatikana kwa umma. Ingawa, hivi karibuni, juhudi kubwa zimefanywa kwa ajili ya maendeleo ya uchambuzi wa hisia kwa baadhi ya lugha za Afrika zenye rasilimali chache (Devlin et al., 2018; Yimam et al., 2020; Ogueji et al., 2021; Abubakar et al., 2021; Muhammad et al., 2022), hata hivyo, uchambuzi wa hisia kwa lugha za Afrika zenye rasilimali chache bado ni eneo la utafiti linalowakilishwa vibaya.

AfriSenti kazi ya pamoja 12 (Muhammad et al., 2023b) inalenga kujenga uchambuzi wa hisia kwa lugha 14 za Afrika zenye rasilimali chache kwa kutumia seti ya data ya Twitter ambayo ni pamoja na Hausa, Yoruba, Igbo, Nigerian Pidgin kutoka Nigeria, Amharic, Tigrinya, na Oromo kutoka Ethiopia, Kiswahili kutoka Kenya na Tanzania, Kiarabu cha Algeria kutoka Algeria, Kinyarwanda kutoka Rwanda, Twi kutoka Ghana, Kireno cha Msumbiji kutoka Msumbiji na Kiarabu cha Moroko / Darija kutoka Moroko. Kazi hiyo ilikuwa na kazi ndogo zifuatazo: Kazi Ndogo A (Uainishaji wa Hisia wa Lugha Moja): Kwa kuzingatia hati ya mafunzo, chambua uainishaji wa hisia wa lugha 12 za Afrika binafsi. Kazi Ndogo B (Uainishaji wa Hisia wa Lugha Nyingi): Kutokana na hati ya mafunzo, chambua uainishaji wa hisia wa lugha nyingi kwa kutumia lugha katika kazi A. Kazi Ndogo C (Uainishaji wa Hisia Bila Mifano): Kutokana na data ya tathmini pekee, chambua uainishaji wa hisia wa lugha mbili tu za Afrika.

Katika makala hii, tunaonyesha njia yetu ya kukabiliana na changamoto zilizotolewa katika Kazi ya SemEval 12 pamoja na vikwazo vinavyotokana na lugha zenye rasilimali chache (Muhammad et al., 2023a). Tulitumia modeli za Bert, AfriBERTa_large na Afro-xlmr-large ili kurahisisha uainishaji wa twiti kwa kutumia mbinu ya lugha moja, ya lugha nyingi na bila mifano. Sehemu nyingine ya makala imepangwa kama ifuatavyo. Sehemu ya 2 ni kazi zinazohusiana. Sehemu ya 3 inaelezea mbinu iliyopendekezwa. Majaribio na tathmini zinajadiliwa katika sehemu ya 4, wakati sehemu ya 5 inatoa baadhi ya hitimisho na kujadili baadhi ya mwelekeo kwa ajili ya kazi ya baadaye.

## 2 Kazi Zinazohusiana

Uchambuzi wa hisia ni mchakato wa kuzalisha hisia chanya au hasi kutoka kwa data kwa kutumia mbinu za kompyuta, na kwa kiasi fulani ni uwezo wa kutabiri na kuainisha tabia kama vile msisimko, hasira, na huzuni (Fortin na Chaib-Draa, 2019). Hisia za maoni (sentiment) na hisia (emotion) zinachukuliwa kuwa zinahusiana, (Akhtar et al., 2019) kwa hivyo, mchakato wa kuweka mwelekeo wa hisia (chanya au hasi) kwenye maandishi na hisia miongoni mwa mambo mengine umekuwa kazi inayojulikana sana katika NLP. (Moore na Barnes, 2020). Kwa hivyo, uchambuzi wa hisia ni kuzalisha maoni kulingana na ingizo lililotolewa na watumiaji (McCann et al., 2018), kampeni ya sasa katika NLP ni kwamba uchambuzi wa hisia unatumika kwa kiasi kikubwa kwa uchimbaji wa maoni kukusanya taarifa kuhusu watumiaji kutoka kwa nyanja tofauti za kipengele fulani.

(Abubakar et al., 2021) waandishi hutumia mbinu ya kujifunza mashine ili kuchanganya vipengele vya Kiingereza na Kihausa ili kupima utendaji wa uainishaji na kuunda mchakato wa uainishaji wa hisia sahihi zaidi. (Yimam et al., 2020; Ogueji et al., 2021) walionyesha kwamba mafunzo yanawezekana kwa kutumia maandishi yasiyozidi 1GB ili kujenga modeli shindani ya lugha nyingi. Matokeo yao yanaonyesha kuwa "smalldata" mbinu inayotumia lugha zinazofanana na nyingine inaweza wakati mwingine kuwa na ufanisi zaidi kuliko mafunzo yaliyochanganywa kwenye data kubwa yenye lugha zenye rasilimali nyingi.

Ingawa uchambuzi wa hisia umetumika kwa kiasi kikubwa katika lugha nyingi zenye rasilimali nyingi kama vile Kiingereza na Kifaransa tu kutaja chache, umakini mdogo unalipwa kwa lugha za Kiafrika zenye rasilimali chache. (Muhammad et al., 2022) waliwasilisha seti ya data ya kwanza ya kina ya hisia za Twitter iliyofafanuliwa na binadamu kwa lugha za Hausa, Igbo, Nigerian-Pidgin, na Yoruba—lugha nne zinazozungumzwa zaidi nchini Nigeria—inayojumuisha takriban twiti 30,000 zilizofafanuliwa kwa kila lugha (na 14,000 kwa Nigerian-Pidgin) na sehemu kubwa ya twiti zenye mchanganyiko wa lugha. Kwa lugha hizi za rasilimali ndogo, walipendekeza mbinu za kukusanya, kuchuja, kuchakata, na kuweka lebo za maandishi ambazo zinatuwezesha kujenga seti za data. Walitumia mifano mbalimbali iliyokuwa imefunzwa awali na mbinu za uhamisho. Waligundua kuwa mbinu bora zaidi ni mifano maalum ya lugha na urekebishaji unaobadilika kulingana na lugha.

## 3 Maelezo ya Kazi ya Pamoja

Kazi ya Pamoja ya AfriSenti-SemEval 12 inategemea mkusanyiko wa data za Twitter katika lugha 14 za Afrika kwa ajili ya uainishaji wa hisia. Washiriki wanapewa seti ya data ya mafunzo na wanatakiwa kufanya utabiri kwa kutumia uainishaji wa hisia wa madarasa mengi. Inajumuisha kazi ndogo tatu: uainishaji wa hisia za lugha moja, uainishaji wa hisia za lugha nyingi, na uainishaji wa hisia za zero-shot. Katika makala hii, tunakazia kazi ndogo zote tatu zenye jumla ya lugha 14.

## 3.1 Kazi ndogo A: Uainishaji wa hisia za lugha moja

Kwa ajili ya kazi ndogo hii, tumetumia lugha moja kwa ajili ya uainishaji wa hisia. Kwa kutumia data ya mafunzo katika lugha lengwa, tunabainisha hisia za twiti katika lugha lengwa (chanya, hasi, au upande wowote). Ikiwa twiti inahusisha hisia chanya na hasi, hisia yenye nguvu zaidi inapaswa kuchaguliwa. Kazi hii ndogo inajumuisha lugha 12 za Kiafrika: Kihausa, Kiyoruba, Kiigbo, Pijini ya Nigeria, Kiamhara, Kiarabu cha Algeria, Kiarabu cha Morocco/Darija, Kiswahili, Kinyarwanda, Kitwi, Kireno cha Msumbiji, Xitsonga (lahaja ya Msumbiji). Kwa ajili ya kazi ndogo hii, seti ya data imegawanywa katika 70% ya mafunzo na 30% ya uthibitisho. Tunachagua lugha binafsi, kuboresha modeli kwa kutumia data ya mafunzo iliyotolewa, na kurekebisha vigezo kadhaa vya hiper ili kupata utendaji bora kwa kutumia modeli 2 tu: Afro-xlmr-large na Bert-base-arabic-camelbert-da-sentiment. Afro-xlmr-large hutumika katika lugha zote isipokuwa Darija na Kiarabu cha Algeria, na hii ni kwa sababu mfumo wa Afro-xlmr-large haukufundishwa kwa kutumia lugha hizi mbili, kwa hivyo, tumetumia Bert-base-arabic-camelbert-da-sentiment kwa lugha hizi 2.

## 3.2 Kazi ndogo B: Uainishaji wa hisia za lugha nyingi

Kwa kutumia data zoezi iliyounganishwa kutoka Kazi Ndogo A (Njia 1 hadi 12), tunaamua upolariti wa twiti katika lugha lengwa (chanya, hasi, au isiyoegemea upande wowote). Kwa kazi ndogo hii, seti ya data ya lugha nyingi imegawanywa katika sehemu tatu: 90% ya mafunzo, 5% kila moja kwa ajili ya uthibitisho na seti ya mtihani. Mgawanyiko wa sehemu tatu unaruhusu tathmini thabiti zaidi ya mfano, huepuka ufaafu kupita kiasi, na hutoa makadirio bora ya utendaji wa jumla wa mfano. Tulitekeleza modeli 1 pekee kwa kazi hii ndogo: Afroxlmr-large-ner-masakhaner-1.0-2.0 na hii ni kwa sababu modeli hiyo ilifunzwa kwa kutumia karibu lugha zote za Afrika.

## 3.3 Kazi Ndogo C: Uainishaji Bila Mifano

Ujifunzaji bila mifano ni aina ya ujifunzaji wa mashine unaoruhusu mfano kufanya kazi kwenye nukta mpya ya data bila kufunzwa kwa nukta zozote za data kutoka darasa hilo. Kama ilivyotolewa katika Kazi Ndogo C, kufanya kazi na lugha zenye rasilimali chache. Ujifunzaji bila mifano unaweza kutumika kuainisha hisia za maandishi katika lugha mbili za Afrika zisizo na lebo, Tigrinya na Oromo. Utekelezaji wa kujifunza bila mifano kwa uchambuzi wa hisia ni kutumia modeli ya lugha nyingi kama AfroXLM-R, ambayo imefunzwa awali kwenye korasi kubwa ya maandishi kutoka lugha nyingi za Afrika. Modeli ya lugha iliyofunzwa awali, itajifunza kuelewa mifumo ya msingi katika lugha mbalimbali na kutumia maarifa haya kuainisha maandishi katika lugha 2 mpya.

Hata hivyo, vikwazo kama vile kutegemea mfanano wa lugha na dhana kwamba uwasilishaji uliojifunza unaweza kuhamishwa kati ya lugha, vinaweza kusababisha utendaji duni kwa sababu lugha lengwa inaweza kutofautiana sana na lugha zilizo katika korasi ya mafunzo ya awali (Wang and Jiang, 2021)

## 3.4 Dataset Maelezo

Seti ya data ya AfriSenti ni mkusanyiko wa seti za data za Twitter kwa uchambuzi wa hisia za lugha za Afrika. Seti ya data iliyotumika kwa ajili ya kazi ya pamoja ya 12 ya AfriSenti-SemEval 2023 inajumuisha lugha 14: Hausa, Yoruba, Igbo, Nigerian-Pidgin, Amharic, Kiarabu cha Algeria, Kiarabu cha Moroko/Darija, Kiswahili, Kinyarwanda, Twi, Kireno cha Msumbiji, Setswana, isiZulu, Tigrinya, Xitsonga, na Oromo. Seti za data ni za kiwango cha marejeleo zenye lebo za madarasa mengi (chanya, hasi, na upande wowote). Kila tweet inafafanuliwa na wafafanuzi watatu kufuatana na mwongozo wa ufafanuzi katika (Mohammad, 2016) kama ilivyoonyeshwa kwenye Jedwali 1 na Kielelezo 1. Jedwali 1 linaonyesha usambazaji wa seti za data za lugha, lebo za hisia, na ukubwa.

## 4 Njia Iliyopendekezwa

Katika sehemu hii, tunaelezea mbinu yetu iliyopendekezwa kwa ajili ya kazi ya SemEval iliyoshirikishwa yaani kutumia data za tweets zenye rasilimali chache kwa ajili ya uchambuzi wa hisia za lugha za Afrika. Lengo letu ni kutambua uainishaji wa hisia za lugha za Afrika zenye rasilimali chache kwa kutumia mifano ya AfriBERTa-large, BERT-base-multilingual-cased na Afro-xlmr-large. Pia tumeshiriki msimbo huo kwenye github.

## 4.1 Maelezo ya Mifano

## 4.1.1 Afro-xlmr-large

Afro-xlmr-large (Alabi et al., 2022) iliundwa kwa kurekebisha modeli ya XLM-R-large kwa Uigaji wa Lugha Uliofichwa (MLM) kwenye lugha 17 za Afrika (Afrikaans, Amharic, Hausa, Igbo, Malagasy, Chichewa, Oromo, Nigerian Pidgin, Kinyarwanda, Kirundi, Shona, Somali, Sesotho, Kiswahili, isiXhosa, Yoruba na isiZulu), ikifunika familia kuu za lugha za Afrika na lugha 3 zenye rasilimali nyingi (Kiarabu, Kifaransa na Kiingereza). Afro-xlmr-large hutumiwa kurahisisha uainishaji wa hisia za tweets katika lugha za Afrika zenye rasilimali chache zilizojumuishwa katika kazi ya pamoja ya AfriSenti 12. Sababu ya kutumia Afro-xlmr-large ni kwamba ni modeli ya lugha nyingi ambayo imebadilishwa ili kuhusisha aina mbalimbali za lugha za Afrika, ikiwa ni pamoja na zile zenye rasilimali chache. Mfano wa lugha nyingi uliundwa ili kusaidia kushinda changamoto ya kutokuwa na data za kutosha katika lugha zenye rasilimali chache. Hata hivyo, udhaifu mmoja unaowezekana wa Afro-xlmr-large ni kwamba huenda usifanye kazi vizuri katika shughuli za uchambuzi wa hisia kwa lugha ambazo hazijajumuishwa katika modeli na modeli kwa kawaida inahitaji kiasi kikubwa cha rasilimali za kompyuta, jambo ambalo ni kikwazo.

## 4.1.2 BERT

Mfano wa lugha wa Bert (Bidirectional Encoder Representations from Transformers) ulitangazwa na watafiti kutoka Google mwaka 2018 na umekuwa njia maarufu na yenye ufanisi katika kazi za uchakataji wa lugha asilia kama vile uchambuzi wa hisia, utambuzi wa huluki zenye majina na kujibu maswali (Devlin et al., 2018). Bert imepata utendaji wa hali ya juu katika alama mbalimbali, na mafunzo yake ya awali kwenye korasi kubwa za maandishi yameonyesha kuwa yenye ufanisi katika kukamata taarifa za muktadha wa maneno. Hata hivyo, kikwazo kimoja cha Bert ni gharama yake ya kompyuta na mahitaji ya kumbukumbu. Usanifu wa modeli ni tata, na mafunzo ya kiasi kikubwa cha data inaweza kuwa ghali kimahesabu na ya muda mrefu. Upungufu mwingine ni udhaifu wake kwa mashambulizi pinzani, ambapo usumbufu mdogo katika maandishi ya pembejeo unaweza kusababisha mabadiliko makubwa katika utabiri wa matokeo. Bert imeonyesha ufanisi katika kunasa tofauti fiche na utata wa lugha, hasa katika lugha zenye mofolojia na sintaksi tajiri. (Inoue et al., 2021) walitumia mifano ya Bert iliyofundishwa kwenye data ya maandishi ya Kiarabu na kufanikiwa katika utendaji wa hali ya juu katika vigezo vya uchambuzi wa hisia za Kiarabu. Vilevile, Afro-XLMR-large (Alabi et al., 2022) na MasakhaNER-1.0/2.0 (Adelani et al., 2021) zilitumia mifano inayotegemea Bert kwa utambuzi wa huluki zenye majina na kufikia usahihi mkubwa katika seti za data za lugha za Kiafrika. Tunafanya majaribio na mifano mingi iliyofundishwa mapema inayotegemea BERT ili kuchagua bora zaidi kwa ushindani kwenye seti za data:

p04-01.png

Jedwali 1: Usambazaji wa twiti katika Lugha. Kuonyesha usambazaji uliosawazishwa wa twiti mbalimbali katika lugha 14 kwa Kazi Ndogo A ya lugha moja, Kazi Ndogo B ya lugha nyingi na Kazi Ndogo C ya Zero Shot

p04-02.png

Kielelezo 1: Usambazaji wa Twiti Katika Lugha. Tunaonyesha ulinganisho wa kielelezo wa twiti mbalimbali katika Lugha 12 za Kazi Ndogo A ya lugha moja

Bert-base-arabic-camelbert-da-sentiment : Bert-base-arabic-camelbert-da-sentiment (Inoue et al., 2021) ni mkusanyiko wa miundo ya BERT iliyofunzwa awali kwenye maandishi ya Kiarabu yenye ukubwa na vibadala tofauti. Seti ya data ya Kiarabu Sentiment Tweet Dataset (ASTD) (Nabil et al., 2015), Korasi ya Kiarabu ya Matamshi na Hisia za Tweets (ArSAS) (Elmadany et al., 2018) na seti za data za SemEval zinatumika kwa uboreshaji wa mfano.

Afroxlmr-large-ner-masakhaner-1.0-2.0 : masakhane/afroxlmr-large-ner-masakhaner-1.0-2.0 (Adelani et al., 2021) ni mfano wa utambuzi wa huluki zenye majina (NER) kwa lugha 21 za Afrika. Hasa, mfano huu ni mfano wa Davlan/afro-xlmr-large ambao uliboreshwa kwa kukusanya seti za data za lugha za Kiafrika zilizopatikana kutoka matoleo mawili ya seti za data za MasakhaNER yaani MasakhaNER 1.0 na MasakhaNER 2.0. Faida moja kubwa ya kutumia mfano huu ni kwamba umefundishwa kwa lugha mbalimbali za Afrika na umeboreshwa kwa seti za data maalumu kwa lugha hizo. Hii ina maana kwamba inafaa kwa uchambuzi wa hisia katika lugha za Kiafrika, ambayo inaweza kuwa changamoto kwa mifano mingine kama Bert amefundishwa lugha ya Kiarabu na Afroxmlr-large haishughulikii lugha zingine 5.

BERT ya lugha nyingi (mBERT) : mBERT (Devlin et al., 2018) ni toleo la lugha nyingi la BERT lililofunzwa awali kwenye seti ya data ya lugha 104 kubwa zaidi kutoka Wikipedia. Inatumia Uundaji wa Lugha Uliofichwa (MLM).

AfriBERTa-Large : AfriBERTa-Large (Ogueji et al., 2021) imefundishwa kutumia mBERT kwa kutumia lugha 11 za Afrika ambazo ni, Afaan Oromoo (pia huitwa Oromo), Amharic, Gahuza (lugha iliyochanganywa yenye Kinyarwanda na Kirundi), Hausa, Igbo, Nigerian Pidgin, Somali, Kiswahili, Tigrinya na Yorùbá. Ilishinda mBERT na XLM-R katika lugha kadhaa na ni bingwa sana kwa ujumla.

p05-01.png

Jedwali la 2: Seti ya Hyperparameta za Kazi Ndogo

Jedwali 3 linaeleza matokeo ya Mifumo Mikubwa ya Lugha (LLMs) kwa kutumia kipimo cha F1 Kilichozidishwa. Majaribio ya kina yalifanywa kabla ya kuchagua bora zaidi katika seti za data na kazi ndogo. Afro-XLMR-Large ilifanya kazi vizuri zaidi katika lugha nyingi. Pia, utendaji wa Bert-base-arabic-camelbert-da-sentiment kwenye seti za data za Kiarabu ni wa kushangaza.

## 5 majaribio na Tathmini

Sehemu hii inaelezea mipangilio ya majaribio na tathmini kwa njia yetu iliyopendekezwa kwa Kazi 12 ya SemEval-2023.

## 5.1 Mipangilio ya Majaribio

Kazi ndogo 3 zinatumia ukubwa tofauti wa mafunzo na upimaji. Tunaboresha mifano kwa data zoezi zilizotolewa na kurekebisha hyperparameta kadhaa ili kupata utendaji bora kama inavyoonyeshwa kwenye Jedwali 2. Kazi Ndogo C hutumia hyperparameta zilezile kama Kazi Ndogo A.

Kazi ndogo zote zitatathminiwa kwa kutumia kipimo cha tathmini sanifu cha F1 yenye uzani.

## 6 Matokeo na Mjadala

Jedwali 3 linaonyesha utendaji wa lugha 14 za Afrika zilizopimwa kwa kutumia kipimo cha F1 kilichozidishwa.

Kwa kazi ndogo ya lugha moja, utendaji bora wa seti ya data katika miundo iliyofunzwa awali ni lugha ya Hausa ikiwa na Wastani wa 74.50%, ikifuatiwa na Igbo na Yoruba zenye 71.32% na 64.55% mtawalia. Kwa upande wa utendaji wa modeli, kila modeli iliyofunzwa awali ilifanya vizuri zaidi katika angalau seti moja ya data ya lugha moja. Hata hivyo, Afro-xlmr-Large ilishika nafasi ya juu katika utendaji bora katika seti 7 za data za lugha moja, ikifuatiwa na AfriBERTa-Large na Arabic-Camelbert kwa utendaji bora wa 3 na 2 mtawalia. BERT na mBERT zikiwa na utendaji bora mdogo zaidi wa 1 kila moja.

p06-01.png

Jedwali la 3: Utendaji wa Uainishaji wa Hisia kwa Kazi Ndogo Tatu. Kazi Ndogo A - Lugha Moja, Kazi Ndogo B - Lugha Nyingi na Kazi Ndogo C - Zero Shot. *Toleo la Afroxlmr-large-ner-masakhaner-1.0-2.0 la Afroxlmr linatumika kwa Seti ya Data ya Lugha Nyingi. **Bert-base-arabic-camelbert-da-sentiment

Ni muhimu kuzingatia kwamba mfano uliofunzwa awali wa Arabic-Camelbert ulifanya kazi vizuri zaidi katika Darija na Kiarabu cha Moroko kwa sababu ulifunzwa awali katika data za Kiarabu. Vile vile kwa Afro-xlmr-Large na AfriBERTa-Large ambazo kwa kiasi kikubwa zilifundishwa katika seti kadhaa za data za Afro-centric.

Kwa kazi ndogo ya lugha nyingi, Afro-xlmr-Large pia ilifanya kazi vizuri zaidi. Hii inatarajiwa sana kwa sababu seti ya data imeundwa kwa lugha zote 12 katika kazi ndogo ya lugha moja. Ufanisi wa kushangaza wa 69.50% pia unatokana na kiasi kikubwa cha seti ya data. Utendaji wa AfriBERTa-Large pia ulikuwa wa kuvutia kwa asilimia 69.30 tofauti ya asilimia 0.20 tu. Utendaji huu unaonyesha kwamba kuna uwezekano wa kujenga modeli kati ya lugha kwa mfumo wa juu zaidi wa NLP.

Kwa kazi ndogo ya bila mifano, ikiwa na seti mbili za data, AfriBERTa-Large na Afro-xlmr-Large wanashiriki nafasi za juu huku kila mmoja akiibuka bora katika njia 1. AfriBERTa-Large ilitawala njia ya Tigrinya sufuri kwa utendaji wa kuvutia wa asilimia 62.50. Wakati Afro-xlmr-Large bado inadai utendaji mwingine bora kwenye njia ya seti ya data ya Oromo kwa 46.20% kama alama bora.

Hatimaye, kwa wastani wa utendaji katika kazi ndogo zote tatu, Afro-xlmr-Large iliongoza kwa alama ya jumla ya juu zaidi ya 62.26%. Ilifuatwa na AfriBERTa-Large yenye 60.53%. mBERT, Arabic-CamelBERT na BERT zikafuata mbali kwenye nafasi ya tatu kwa 59.53.00%, ya nne kwa 56.35% na ya tano kwa 53.12% mtawalia.

## 6.1 Utafiti wa Uondoaji Vipengele

Tunafanya zaidi utafiti wa uondoaji ili kuhusisha sababu ya utendaji kwenye seti za data na kazi ndogo. Kwa ya lugha moja, lugha ya Xitsonga ilipata utendaji mdogo zaidi kwa F1 iliyopimwa ya 50.3%. Huku Hausa ikipata utendaji bora zaidi kwa 81.00%.

Kama ilivyoonyeshwa katika Jedwali 1, lugha ya Xitsonga ina kiasi kidogo cha data ya ukubwa wa mafunzo ya 804 tu na hivyo utendaji wa chini. Wakati Kihausa kina 14172 na kilipata utendaji bora katika modeli zote tano zilizofunzwa awali. Kwa hiyo, sisi ni wa maoni kwamba kuna uhusiano kati ya utendaji na kiasi cha data kwa lugha fulani. Kuna utendaji bora unapotumika katika lugha zenye seti za data kubwa kuliko katika seti ndogo ya data.

## 7 Hitimisho na Kazi za Baadaye

Katika makala hii, tuliwasilisha maelezo yetu ya mfumo kwa ajili ya kazi ya pamoja ya SemEval kuhusu uchambuzi wa hisia kwa lugha za Afrika zenye rasilimali chache kwa kutumia seti ya data ya Twitter. Kazi hii inaundwa na kazi ndogo tatu: ya lugha moja, ya lugha nyingi, na bila mifano. LLM kadhaa zilizofunzwa awali zilitumika kwa uboreshaji modeli. Afro-xlmr-large ilifanya vizuri zaidi kwa kulinganisha katika kazi ndogo zote tatu, ikishika nafasi ya kwanza katika 9 kati ya 15. AfriBERTa ilishika nafasi ya kwanza katika 4, huku Bert-base-arabic-camelbert-da-sentiment ikifanya vizuri zaidi katika seti za data za Kiarabu za Darija na Kiarabu cha Algeria. BERT na mBERT pia zilifanikiwa kuja juu katika kazi 1 kila moja. Matokeo ya majaribio yalionyesha kuwa lugha za Nigeria: Hausa, Igbo na Yoruba zilipata matokeo bora ikilinganishwa na lugha zingine kutokana na wingi wa data zilizopo katika lugha hizo. Matokeo yetu yanaonyesha kwamba ujifunzaji wa kina una ufanisi katika uainishaji wa hisia katika lugha ya Kiafrika ikizingatiwa data sahihi, mfano na mafunzo. Kwa kazi ya baadaye, kujumuisha vyanzo vingine vya data kama vile mapitio ya filamu au makala ya habari kwa ajili ya uwezo wa kujumlisha. Pia tunapendekeza uboreshaji kwa lugha maalum binafsi ili kujumuisha sifa za kilugha maalum kwa kila lugha, kama vile nahau au lugha ya mazungumzo.

## Shukrani

Tunapenda kutambua msaada wa Usimamizi wa HausaNLP kwa kutupatia toleo la Google Colab GPU Premium.

## Maelezo

1 https://github.com/afrisenti-semeval

2 https://github.com/ahmadmwali/SemEval-AfriSenti

## Marejeo

Saheed Salahudeen Abdullahi, Sun Yiming, Shamsuddeen Hassan Muhammad, Abdulrasheed Mustapha, Ahmad Muhammad Aminu, Abdulkadir Abdullahi, Musa Bello, and Saminu Mohammad Aliyu. 2021. Deep sequence models for text classification tasks. In 2021 International Conference on Electrical, Communication, and Computer Engineering (ICECCE), pages 1–6. IEEE.

Amina Imam Abubakar, Abubakar Roko, Aminu Muhammad Bui, and Ibrahim Saidu. 2021. An enhanced feature acquisition for sentiment analysis of english and hausa tweets. International Journal of Advanced Computer Science and Applications, 12(9).

David Ifeoluwa Adelani, Jade Abbott, Graham Neubig, Daniel D'souza, Julia Kreutzer, Constantine Lignos, Chester Palen-Michel, Happy Buzaaba, Shruti Rijhwani, Sebastian Ruder, Stephen Mayhew, Israel Abebe Azime, Shamsuddeen H. Muhammad, Chris Chinenye Emezue, Joyce Nakatumba-Nabende, Perez Ogayo, Aremu Anuoluwapo, Catherine Gitau, Derguene Mbaye, Jesujoba Alabi, Seid Muhie Yimam, Tajuddeen Rabiu Gwadabe, Ignatius Ezeani, Rubungo Andre Niyongabo, Jonathan Mukiibi, Verrah Otiende, Iroro Orife, Davis David, Samba Ngom, Tosin Adewumi, Paul Rayson, Mofetoluwa Adeyemi, Gerald Muriuki, Emmanuel Anebi, Chiamaka Chukwuneke, Nkiruka Odu, Eric Peter Wairagala, Samuel Oyerinde, Clemencia Siro, Tobius Saul Bateesa, Temilola Oloyede, Yvonne Wambui, Victor Akinode, Deborah Nabagereka, Maurice Katusiime, Ayodele Awokoya, Mouhamadane MBOUP, Dibora Gebreyohannes, Henok Tilaye, Kelechi Nwaike, Degaga Wolde, Abdoulaye Faye, Blessing Sibanda, Orevaoghene Ahia, Bonaventure F. P. Dossou, Kelechi Ogueji, Thierno Ibrahima DIOP, Abdoulaye Diallo, Adewale Akinfaderin, Tendai Marengereke, and Salomey Osei. 2021. MasakhaNER: Named Entity Recognition for African Languages. Transactions of the Association for Computational Linguistics, 9:1116–1131.

Md Shad Akhtar, Dushyant Singh Chauhan, Deepanway Ghosal, Soujanya Poria, Asif Ekbal, and Pushpak Bhattacharyya. 2019. Multi-task learning for multi-modal emotion recognition and sentiment analysis. arXiv preprint arXiv:1905.05812.

Jesujoba O Alabi, David Ifeoluwa Adelani, Marius Mosbach, and Dietrich Klakow. 2022. Adapting pre-trained language models to african languages via multilingual adaptive fine-tuning. In Proceedings of the 29th International Conference on Computational Linguistics, pages 4336–4349.

Jonnathan Carvalho and Alexandre Plastino. 2021. On the evaluation and combination of state-of-the-art features in twitter sentiment analysis. Artificial Intelligence Review, 54:1887–1936.

Jacob Devlin, Ming-Wei Chang, Kenton Lee, and Kristina Toutanova. 2018. Bert: Pre-training of deep bidirectional transformers for language understanding. arXiv preprint arXiv:1810.04805.

Mohamed K Elhadad, Kin Fun Li, and Fayez Gebali. 2019. Sentiment analysis of arabic and english tweets. In Web, Artificial Intelligence and Network Applications: Proceedings of the Workshops of the 33rd International Conference on Advanced Information Networking and Applications (WAINA-2019) 33, pages 334–348. Springer.

A Elmadany, Hamdy Mubarak, and Walid Magdy. 2018. Arsas: An arabic speech-act and sentiment corpus of tweets. OSACT, 3:20.

Mathieu Pagé Fortin and Brahim Chaib-Draa. 2019. Multimodal sentiment analysis: A multitask learning approach. In ICPRAM, pages 368–376.

Maha Heikal, Marwan Torki, and Nagwa El-Makky. 2018. Sentiment analysis of arabic tweets using deep learning. Procedia Computer Science, 142:114–122.

Go Inoue, Bashar Alhafni, Nurpeiis Baimukan, Houda Bouamor, and Nizar Habash. 2021. The interplay of variant, size, and task type in arabic pre-trained language models. arXiv preprint arXiv:2103.06678.

Vandana Jha, GR Shreedevi, P Deepa Shenoy, and KR Venugopal. 2016. Generating multilingual subjectivity resources using english language. Int. J. Comput. Appl, 152(9):41–47.

Bryan McCann, Nitish Shirish Keskar, Caiming Xiong, and Richard Socher. 2018. The natural language decathlon: Multitask learning as question answering. arXiv preprint arXiv:1806.08730.

Saif Mohammad. 2016. A practical guide to sentiment annotation: Challenges and solutions. In Proceedings of the 7th workshop on computational approaches to subjectivity, sentiment and social media analysis, pages 174–179.

Andrew Moore and Jeremy Barnes. 2020. Multitask learning of negation and speculation for targeted sentiment classification. arXiv preprint arXiv:2010.08318.

Shamsuddeen Hassan Muhammad, Idris Abdulmumin, Abinew Ali Ayele, Nedjma Ousidhoum, David Ifeoluwa Adelani, Seid Muhie Yimam, Ibrahim Sa'id Ahmad, Meriem Beloucif, Saif M. Mohammad, Sebastian Ruder, Oumaima Hourrane, Pavel Brazdil, Felermino Dário Mário António Ali, Davis David, Salomey Osei, Bello Shehu Bello, Falalu Ibrahim, Tajuddeen Gwadabe, Samuel Rutunda, Tadesse Belay, Wendimu Baye Messelle, Hailu Beshada Balcha, Sisay Adugna Chala, Hagos Tesfahun Gebremichael, Bernard Opoku, and Steven Arthur. 2023a. AfriSenti: A Twitter Sentiment Analysis Benchmark for African Languages.

Shamsuddeen Hassan Muhammad, Idris Abdulmumin, Seid Muhie Yimam, David Ifeoluwa Adelani, Ibrahim Sa'id Ahmad, Nedjma Ousidhoum, Abinew Ali Ayele, Saif M. Mohammad, Meriem Beloucif, and Sebastian Ruder. 2023b. SemEval-2023 Task 12: Sentiment Analysis for African Languages (AfriSenti-SemEval). In Proceedings of the 17th International Workshop on Semantic Evaluation (SemEval-2023). Association for Computational Linguistics.

Shamsuddeen Hassan Muhammad, David Ifeoluwa Adelani, Sebastian Ruder, Ibrahim Sa'id Ahmad, Idris Abdulmumin, Bello Shehu Bello, Monojit Choudhury, Chris Chinenye Emezue, Saheed Salahudeen Abdullahi, Anuoluwapo Aremu, Alípio Jorge, and Pavel Brazdil. 2022. NaijaSenti: A Nigerian Twitter sentiment corpus for multilingual sentiment analysis. In Proceedings of the Thirteenth Language Resources and Evaluation Conference, pages 590–602, Marseille, France. European Language Resources Association.

Mahmoud Nabil, Mohamed Aly, and Amir Atiya. 2015. Astd: Arabic sentiment tweets dataset. In Proceedings of the 2015 conference on empirical methods in natural language processing, pages 2515–2519.

Kelechi Ogueji, Yuxin Zhu, and Jimmy Lin. 2021. Small data? no problem! exploring the viability of pretrained multilingual language models for low-resourced languages. In Proceedings of the 1st Workshop on Multilingual Representation Learning, pages 116–126.

David Vilares, Miguel A Alonso, and Carlos Gómez-Rodríguez. 2016. En-es-cs: An english-spanish code-switching twitter corpus for multilingual sentiment analysis. In Proceedings of the Tenth International Conference on Language Resources and Evaluation (LREC'16), pages 4149–4153.

Jinghua Wang and Jianmin Jiang. 2021. Learning across tasks for zero-shot domain adaptation from a single source domain. IEEE Transactions on Pattern Analysis and Machine Intelligence, 44(10):6264–6279.

Seid Muhie Yimam, Hizkiel Mitiku Alemayehu, Abinew Ayele, and Chris Biemann. 2020. Exploring amharic sentiment analysis from social media texts: Building annotation tools and classification models. In Proceedings of the 28th International Conference on Computational Linguistics, pages 1048–1060.
