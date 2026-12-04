> Machine translation (sw) of "AGE: Amharic, Ge'ez and English Parallel Dataset" by Henok Biadglign Ademtew, Mikiyas Girma Birbo, https://openreview.net/forum?id=tHNfskz2WG, licensed Creative Commons Attribution 4.0 International (https://creativecommons.org/licenses/by/4.0/). Translation by Ernst van Gassen (Arktos AI Lab), made with open models (fix-deepseek-v4-pro, fix-qwen3.5-397b, glossary, madlad-7b, opus-mt, qwen3.6-27b); checked against the original by automated review, and sentences with errors were replaced by another open-model translation; not reviewed by a human; changes were made.

## AGE: Seti ya Data Sambamba ya Kiamhariki, Kige'ez na Kiingereza

Henok Biadglign Ademtew, Mikiyas Girma Birbo

**Taasisi**  
Henok Biadglign Ademtew  
Ethiopian AI Institute  
EthioNLP  
  
Mikiyas Girma Birbo  
Maharishi International University  
EthioNLP  


## MUHTASARI

Lugha za Afrika haziwakilishwi vizuri katika usindikaji wa lugha asilia (NLP). Sababu kuu ni ukosefu wa rasilimali kwa ajili ya mafunzo ya modeli. Lugha zenye rasilimali chache, kama vile Amharic na Ge'ez, haziwezi kufaidika na mbinu za kisasa za NLP kwa sababu ya ukosefu wa seti za data za ubora wa hali ya juu. Makala hii inawasilisha AGE, mpangilio wa programu huria wa pande tatu wa seti ya data sambamba ya Kiamhari, Kige'ez, na Kiingereza. Zaidi ya hayo, tulianzisha seti mpya ya sentensi 1,000 zinazomlenga Ge'ez zilizotokana na maeneo kama vile habari na riwaya. Zaidi ya hayo, tulitengeneza modeli kutoka kwa modeli ya lugha nyingi iliyofunzwa awali, ambayo inaleta 12.29 na 30.66 kwa Kiingereza-Ge'ez na Ge'ez kwa Kiingereza, kwa mtiririko huo, na 9.39 na 12.29 kwa Kiamhari-Ge'ez na Ge'ez-Kiamhari kwa mtiririko huo. Seti yetu ya data na modeli zinapatikana katika hazina ya AGE Dataset.

## 1 UTANGULIZI

Lugha ni msingi ambao mawasiliano hutegemea, kutuwezesha kushirikisha mawazo na kuingiliana na wengine (Adebara & Abdul-Mageed, 2022). Moja ya matumizi ya NLP ni tafsiri ya mashine (MT), ambayo husaidia kurahisisha mawasiliano ya binadamu na mashine na ya binadamu na binadamu (Abate et al., 2019). Upatikanaji wa data ni mojawapo ya vigezo vya kuainisha lugha kama lugha yenye rasilimali nyingi au chache (Ranathunga et al., 2021). Hivi karibuni, nia ya tafsiri ya mashine yenye rasilimali chache imekuwa ikiongezeka ndani ya jamii ya utafiti wa MT (Haddow et al., 2022), pamoja na katika jamii za wasemaji asilia (Nekoto et al., 2020). Hata hivyo, teknolojia za kisasa za NLP zimekuwa zikiendelezwa hasa katika jamii za Magharibi (Adebara & Abdul-Mageed, 2022). Modeli za kisasa za MT zilifunzwa kwenye seti kubwa za data, zikiwemo sentensi katika lugha chanzo na tafsiri zake katika lugha lengwa, ambayo ndiyo yenye ufanisi zaidi kati ya mifumo hii (Tonja et al., 2023).

Hadi sasa, hakuna mfumo wa MT unaopatikana hadharani kwa lugha ya Ge'ez na haujawakilishwa katika mifumo ya kibiashara ya MT kama vile Lesan, Google Translate, Microsoft Translator, na Yandex Translate. Pia haijumuishwi katika modeli za lugha nyingi zilizofunzwa awali kwa kiwango kikubwa kama vile NLLB(Team et al., 2022), MT5(Xue et al., 2021), ByT5(elalliance, 2022), na M2M-100(Fan et al., 2020). Hilo hufanya iwe vigumu kwa watu kujifunza na kutumia lugha hiyo. Hivyo, kwa kuzingatia Ge'ez, lugha ya kale yenye umuhimu mkubwa wa kiutamaduni na kidini nchini Ethiopia, pamoja na Amharic, lugha rasmi ya kazi ya nchi, na Kiingereza, lugha ya kimataifa, seti hii ya data inalenga kuziba pengo kati ya hazina za kihistoria za lugha na maendeleo ya kisasa ya kiteknolojia. Kupitia kazi hii, tuna lengo la kuandaa seti ya data kwa ajili ya watafiti na wataalamu wa teknolojia wanaonuia kuendeleza uwezo wa tafsiri ya mashine, masomo ya lugha, na jitihada za kuhifadhi utamaduni. Zaidi ya hayo, kwa kuongeza rasilimali zinazopatikana kwa Ge'ez, tunachangia katika lengo la pana la kuendeleza lugha zenye rasilimali chache.

## 2 KAZI ZINAZOHUSIANA

Moja ya changamoto kubwa katika kuendeleza modeli za MT kwa lugha ya Kige'ez ni ukosefu wa data za umma. Kulikuwa na majaribio ya kukusanya korasi sambamba kwa ajili ya kazi za MT kutoka Ge'ez hadi Kiingereza na kutoka Ge'ez hadi Kiamhari, lakini maendeleo hayakuwa ya kuridhisha. (Mulugeta, 2015) alifanyia utafiti Ge'ez-Amharic MT kwa kutumia SMT. Alitumia IRSTLM kwa ajili ya uigaji wa lugha. Utafiti ulifanyika kwenye seti ya data inayojumuisha sentensi 12,840 za sambamba za Kiamhari-Kige'ez, na kufikia wastani wa usahihi wa tafsiri na alama ya BLEU ya 8.26 kulingana na uthibitisho wa mara 10. (Abate et al., 2019) ni seti pekee ya data inayopatikana kwa umma iliyokuwa sehemu ya juhudi za kufunza Tafsiri ya Kitakwimu ya Mashine (SMT) kwa Lugha za Kiingereza-Kiethiopia na ilitengeneza sentensi sambamba 11,663 za Ge'ez-Kiingereza. Walipata tafsiri za Kiingereza-Kige'ez na Kige'ez-Kiingereza kwa alama za BLEU za 6.67 na 18.01, mtawalia. Kwa kutumia mbinu za kujifunza kwa kina, (Getachew & Yayeh, 2023) wamechunguza NMT ya pande mbili kutoka Ge'ez hadi Kiingereza. Jaribio lilifanywa kwa kutumia sentensi 16,569 sambamba kutoka kwa Biblia Takatifu na Vita vya Watakatifu na kuandaa kwa mkono sentensi za mazungumzo ya kila siku. Matokeo yalionyesha kuwa modeli ya Transformer (Vaswani et al., 2023) ilifikia alama za BLEU za 27.19 kwa tafsiri kutoka Kiingereza hadi Ge'ez na 29.39 kwa tafsiri kutoka Ge'ez hadi Kiingereza. Kazi nyingine ya (Tegenaw et al., 2023) ilitumia NMT na Transformer na kujaribu majaribio matatu yaliyotumia modeli ya lugha iliyofunzwa awali iliyofichwa (MLM) kwa kutumia seti ya data ya lugha moja ya sentensi 33,004 kwa kila lugha. Majaribio hayo yalihusisha korasi sambamba kwa mafunzo yanayosimamiwa bila modeli iliyofunzwa awali na kuboresha modeli ya MLM iliyofunzwa awali kwa kutumia seti ya data ya lugha mbili. Matokeo yalitathminiwa kwa kutumia alama ya BLEU, kufikia 31.65 katika jaribio la pili na 33.02 katika jaribio la tatu. Kazi nyingine ya hivi karibuni na (Wassie, 2023) iliboresha tafsiri kwa BLEU 4 kwa kutumia modeli mpya lakini ikakumbana na changamoto na NLLB-200 kwa Ge'ez kutokana na data isiyotosheleza. Pia walifanya majaribio na jaribio la GPT-3.5, ambalo lilisababisha alama ya BLEU ya 9.2, ikifanya vibaya ikilinganishwa na 15.2 ya modeli yao. Wao pia walibainisha ugumu wa mafunzo ya modeli za Ge'ez MT.

Tatizo linalorudiwa ambalo limetajwa katika majaribio haya ni ukosefu wa kushiriki data na umma. Kama inavyoonyeshwa katika Jedwali 1, kuna ukosefu wa uwekaji wazi wa seti ya data na modeli, kikwazo kikubwa kwa uwakilishi wa Ge'ez katika NLP. Hii pia inaashiria kuwa licha ya utafiti wa kina katika masomo mbalimbali, ni muhimu kuwa na juhudi za pamoja kati ya watafiti ili kuunda na kusambaza rasilimali zinazopatikana kwa umma. Juhudi za ushirikiano zitaimarisha maendeleo zaidi katika kupanua rasilimali za lugha ya Ge'ez.

Jedwali 1: Muhtasari wa kazi zinazohusiana kwa Ge'ez, Sentensi inaonyesha idadi ya sentensi zilizotumika wakati wa jaribio. Seti ya data na Modeli inaonyesha upatikanaji wa seti za data na modeli katika hazina zinazopatikana kwa umma, na Mbinu inaonyesha mbinu iliyotumika kujenga modeli.

p02-01.png

## 3 LUGHA YA GE'EZ

Ge'ez (gez), ambayo pia inaitwa Ethiopic, ni mojawapo ya lugha za zamani zaidi za Kisemiti (Tareke et al., 2002) na alfabeti zake ni miongoni mwa alfabeti za kale zaidi ambazo zinatumiwa leo. Zaidi ya hayo, lugha ya Ge'ez ni miongoni mwa lugha nne (Sabaan, Kigiriki, na Kiarabu) ambazo zimekuwepo na zinaendelea kutumiwa katika sanaa za kale za mwandiko. Kwa sasa Ge'ez si lugha inayozungumzwa sana wala lugha ya kienyeji ya watu wowote. Matumizi yake ni mdogo kwa lugha ya kiliturujia ya Wakristo wa Kanisa la Kiorthodoksi la Tewahedo la Ethiopia, Kanisa la Kiorthodoksi la Tewahedo la Eritrea, Kanisa Katoliki la Ethiopia, na Kanisa Katoliki la Eritrea (Molla & Tabor, 2018). Pia hutumika wakati wa sala na katika sherehe za kidini za umma zinazopangwa mara kwa mara. Biblia inatawala fasihi, na inajumuisha vitabu vya Deuterocanonical. Kulingana na (Molla & Tabor, 2018), lugha hiyo pia ina maandishi mengi ya awali ya enzi za kati na ya mapema ya kisasa. Vitabu vingi muhimu vinalingana na fasihi ya Kanisa Othodoksi la Ethiopia Tewahedo. Kazi hizi zinajumuisha liturujia ya Kikristo ya Kiorthodoksi (vitabu vya huduma, sala, nyimbo), hagiografia, na aina mbalimbali za fasihi ya Kipatriki. Karibu maandishi 200 yaliandikwa kuhusu watakatifu wa Ethiopia waliozaliwa nyumbani kutoka karne ya kumi na nne hadi karne ya kumi na tisa. Ulinganifu wa kidini wa fasihi ya Kige'ez ulitokana na elimu ya jadi kuwa wajibu wa makuhani na wamonaki. Habari zaidi kuhusu alfabeti iliyo kwenye Ge'ez yaweza kupatikana katika kiambatisho.

## 4 UUNDAJI WA SETI YA DATA

Tunawasilisha seti yetu mpya ya data sambamba inayomlenga Kige'ez; AGE — Kiamhara, Kige'ez, Kiingereza kwa tafsiri ya mashine.

## 4.1 UKUSANYAJI WA DATA

Tafsiri ya Mashine (MT) inahitaji kutumia sentensi sambamba kutoka lugha za chanzo na lengo. Tulianza kwa kuunda seti ya data mpya ya sentensi sambamba inayojumuisha jozi 1,000 za sentensi. Baada ya kusafisha, tulitoa jozi za sentensi 17585 na 18676 kwa jozi za lugha ya Kiamhari-Kige'ez na Kige'ez-Kiingereza, mtawalia. Sababu ya kutopatana kwa idadi hiyo ni kwamba vyanzo fulani vina ama Kiamhari-Ge'ez ama Kiingereza-Ge'ez. Kwa mfano, kwa "Kufale" (Kitabu cha Jubilei), seti yetu ya data ilijumuisha jozi za sentensi katika Kige'ez na Kiingereza pekee. Jozi zilizochukuliwa zilikusanywa kutoka The Open Siddur Project, YouVersion, Ethiopic Bible, na Awde Mehret.

## 4.2 UCHAKATAJI WA AWALI WA DATA

Seti yetu ya data, iliyotolewa kutoka vyanzo mbalimbali, ilionyesha kutopatana kwa maandishi kwa kiasi kikubwa. Tuligundua sehemu za data zikiwa zimepoteza mpangilio sana na tukiziondoa kutoka kwenye mkusanyiko wetu. Kielelezo 1 kinaonyesha mfumo wa jumla wa mchakato wa maendeleo ya seti ya data. Ilikuwa na kazi kuu mbili. Kazi ya kwanza ilikuwa ukusanyaji wa data, ambao ulihusisha kutambua vyanzo ambavyo sentensi sanjari za sehemu tatu za Kiamhariki, Kige'ez, na Kiingereza zilikusanywa. Kazi ya pili ilikuwa kutafsiri sentensi chache zilizokusanywa hadi Ge'ez. Kazi hiyo ilihusisha watafsiri na wapitiaji. Watafsiri watatu na watathmini watatu walipewa jukumu la kushughulikia seti ya sentensi 1,000. Tulitengeneza zana ya ndani ili kurahisisha mchakato wa utafsiri na tathmini, ambayo ilirahisisha sana mchakato wote wa kazi. Tulifanya hatua kadhaa za utayari ili kuweka viwango vya vipashio msingi vyote katika sentensi za Kiamhari na Kiingereza zilizokusanywa kutoka vyanzo vingi. Hatua hizi zilijumuisha kusafisha data (kuondoa URLs, hashtags, na misemo iliyorudiwa), kurekebisha herufi za Kiamharic za homofoni, na kubadili herufi za Kiingereza kuwa herufi ndogo.

Kielelezo 1: Ukusanyaji wa data na mifuatano ya uchakataji kabla ya usindikaji

p03-01.png

Jedwali 2: Muhtasari wa Ukubwa na Sifa za Seti ya Data

p04-01.png

## 5 MAJARIBIO YA MSINGI

Kama ilivyooneshwa kwenye jedwali 1, utafiti uliopita ulitumia hasa SMT (Josef & Ney, 2001), na NMT chache sana zilizotumia transformers (Vaswani et al., 2023). Ili kupanua tafiti hizi, tulijumuisha mbinu kwa kutumia NLLB-200 (Team et al., 2022), modeli ya lugha iliyofunzwa kabla.

NLLB-200: modeli ya Mixture-of-Experts (MoE) yenye vigezo 54B iliyo na milango michache. Imeonyesha matokeo bora zaidi (SOTA) katika jozi nyingi za lugha, ikiboresha alama za BLEU za modeli iliyotangulia kwa asilimia 44. Modeli ya mwisho iliyochujwa kwa distilasheni inabaki na usaidizi kamili wa tafsiri kwa lugha zote 202. Team et al. (2022)

Kufikia modeli kubwa ya NLLB-200 kunahitaji angalau GPU nne za 32GB kwa makisio pekee, ikionyesha hitaji la rasilimali kubwa za kikompyuta. Kwa hiyo, tulitumia toleo la NLLB-200 600M lenye vigezo, ambalo ni modeli mnene ya Transformer iliyofupishwa kutoka NLLB-200 kwa sababu ya mahitaji yake madogo sana ya rasilimali, na hivyo kuifanya chaguo la kivitendo zaidi kwa vikwazo vyetu vya kikokotozi.

Kazi ya (Adelani et al., 2022) ya kuzoea kwa ufanisi modeli zilizofundishwa mapema kwa kiwango kikubwa na kupata utendaji ulioboreshwa inaashiria kwamba modeli hizi zina uwezo bora kwa seti ndogo za data. Kwa hiyo, tumegawanya data yetu kuwa TRAIN (80%), DEV (10%), na mgawanyiko wa TEST (10%). Tunaboresha modeli kwa kutumia zana ya Transformer ya HuggingFace (Wolf et al., 2020) kwa kiwango cha kujifunza cha 5e-5, ukubwa wa kundi wa 4 kwa kila kifaa, urefu wa juu wa chanzo, na urefu wa juu wa lengo wa 128, na ukubwa wa boriti wa 10. Majaribio yote yalifanywa kwenye Google Colab Pro. Kisha, ubora wa tafsiri unatathminiwa kwa kutumia alama ya BLEU (Papineni et al., 2002), kiwango katika uwanja kwa ajili ya kutopendelea kwake na uhusiano na hukumu ya binadamu. Majaribio yetu ya msingi yalilenga kwenye shughuli za tafsiri ya pande mbili, tafsiri za Kiamhariki-Kige'ez na Kiingereza-Kige'ez, kwa lengo la kuweka uelewa wa kimsingi wa uwezo wa modeli ya NLLB-200 600M ndani ya muktadha wa seti yetu ya data. Kwa kuwa lengo letu kuu lilikuwa ni kukuza tafsiri ya mashine kwa lugha ya Ge'ez, tulipuuza kufunza modeli hiyo kwenye tafsiri ya pande mbili ya Kiingereza-Amhariki.

Jedwali 3: Matokeo ya msingi ya NLLB-200 600M

p04-02.png

## 6 MATOKEO NA MJADALA

Katika kazi hii, tulibadilisha modeli ya NLLB-200 600M ili kutathmini utendaji wake katika lugha ya Kige'ez. Matokeo yetu kama ilivyoonyeshwa katika Jedwali 3 yanaonyesha mabadiliko ya wazi katika utendaji wa alama za BLEU kwa jozi mbalimbali za lugha. Kwa tafsiri kutoka Kiamhari hadi Kige'ez na kinyume chake, modeli ilipata alama za BLEU za 9.03 na 12.26 kwa tathmini, na ongezeko dogo katika awamu ya utabiri hadi 9.39 na 12.87, mtawalia. Alama zetu za BLEU zilionyesha ongezeko kubwa katika alama za jozi ya lugha ya Kige'ez kwenda Kiingereza. Hasa, tafsiri za Kiingereza zilionyesha utendaji bora, huku jozi ya Kige'ez kwenda Kiingereza ikipata alama za juu zaidi za 30.35 katika tathmini na 30.66 katika utabiri, ikionyesha uwezo imara wa modeli katika mwelekeo huu wa lugha.

Alama za juu zilizorekodiwa katika tafsiri zinazohusisha Kiingereza zinaweza kusababishwa na mchanganyiko wa mambo, ikiwa ni pamoja na rasilimali tajiri zaidi za kiisimu zinazopatikana kwa Kiingereza na mafunzo ya awali ya NLLB-200, ambayo yanajumuisha sentensi bilioni 21.5 kwa Kiingereza (Team et al., 2022). Tofauti ya alama kati ya jozi za lugha zinazohusisha Kiamhari na zile zinazohusisha Kiingereza inaonyesha changamoto zinazohusiana na kuwa na rasilimali chache. Alama za chini za BLEU kwa tafsiri kutoka Kiamhari hadi Kige'ez zinaashiria changamoto za asili katika kufafanua mienendo ya Kige'ez, lugha ya Kisemitiki yenye mofolojia changamano. (Tran et al., 2014) walisema kuwa kutafsiri kwa lugha zenye umbo la neno lenye utajiri ni tatizo lisilo rahisi hasa katika tafsiri ya mashine kwa sababu ya kiwango cha juu cha utata wa mabadiliko ya umbo la neno katika lugha lengwa, ambayo mara nyingi haikukamatwa vizuri na mifano ya tafsiri ya maneno iliyopo. Kwa upande mwingine, utendaji bora ulirekodiwa kwa tafsiri kutoka Kige'ez hadi Kiingereza, ambayo ni ishara ya kutia moyo ya uwezo wa modeli hiyo kubadilika, hasa ikizingatiwa kuwa data ya Kige'ez haikujumuishwa katika data ya mafunzo ya awali ya NLLB-200. Mafanikio ya modeli katika eneo hili yanaonyesha uwezo wa mifumo kama hiyo inapoboreshwa ipasavyo, hata wakati wa kufanya kazi na lugha ambazo kwa kawaida hazipatiwi huduma za kutosha na teknolojia za NLP. Hatimaye, tutatoa modeli zetu na seti ya data kwa umma kutumia na kuendeleza kazi yetu.

## 7 HITIMISHO NA KAZI ZA BAADAYE

Makala hii inawasilisha jaribio la kuandaa korasi sanifu sambamba kwa lugha ya Kige'ez. Sentensi elfu moja mpya zilizotafsiriwa zilikusanywa kutoka maeneo yasiyo ya kidini, na data ya maandishi mengine ilikusanywa kutoka maeneo ya kidini kwenye mtandao. Kisha, data hizo zinachakatwa zaidi na kurekebishwa ili kutayarisha seti ya data sambamba kwa ajili ya kazi ya mafunzo ya modeli. Kwa kutumia seti yetu ya data, tulifanya uboreshaji wa modeli ya NLLB-200. Matokeo ya majaribio yanaonyesha kwamba kutafsiri kutoka na kwenda Kiingereza kulisababisha matokeo bora ya BLEU kuliko kutafsiri kutoka Kiingereza kwenda Kige'ez na kutoka Kiamhari kwenda Kige'ez na kinyume chake. Wingi wa data za Kiingereza katika modeli iliyofunzwa awali na utajiri wa kimofolojia wa lugha za Ethiopia huathiri kwa kiasi kikubwa utendaji wa modeli wakati wa mafunzo ya pande mbili yanayohusisha Ge'ez na Kiamhariki na wakati lugha hizi ni lugha lengwa. Kwa ujuzi wetu, hii ni seti ya data ya kwanza iliyo tayari kwa matumizi ya lugha tatu za Kiamhara, Kige'ez, na Kiingereza. Mpango wetu wa kufanya seti ya data na modeli ziwe programu huria utafungua milango kwa watafiti na wasanidi wengi. Kazi ya baadaye ni pamoja na kuongeza wingi na utofauti wa seti ya data. Tunakusudia pia kuingiza vyanzo kadhaa vya data vya Ge'ez ambavyo sasa havipo katika seti hii ya data.

## Maelezo

1 https://lesan.ai

2 http://translate.google.com/

3 https://www.microsoft.com/en-us/translator/

4 https://translate.yandex.com

5 https://opensiddur.org/

6 https://www.bible.com/

7 https://www.ethiopicbible.com/

8 https://awdemehret.org/

## MAREJEO

Solomon Teferra Abate, Michael Melese, Martha Yifiru Tachbelie, Million Meshesha, Solomon Atinafu, Wondwossen Mulugeta, Yaregal Assabie, Hafte Abera, Biniyam Ephrem, Tewodros Gebreselassie, et al. English-ethiopian languages statistical machine translation. In Proceedings of the 2019 Workshop on Widening NLP, pp. 27–30, 2019.

Biruk Abel. Geez to amharic machine translation, 2018. URL https://etd.aau.edu.et/items/300f79a0-2ea3-4884-9e1b-70edf141c902.

Ife Adebara and Muhammad Abdul-Mageed. Towards afrocentric nlp for african languages: Where we are and where we can go, 2022.

David Adelani, Jesujoba Alabi, Angela Fan, Julia Kreutzer, Xiaoyu Shen, Machel Reid, Dana Ruiter, Dietrich Klakow, Peter Nabende, Ernie Chang, Tajuddeen Gwadabe, Freshia Sackey, Bonaventure F. P. Dossou, Chris Emezue, Colin Leong, Michael Beukman, Shamsuddeen Muhammad, Guyo Jarso, Oreen Yousuf, Andre Niyongabo Rubungo, Gilles Hacheme, Eric Peter Wairagala, Muhammad Umair Nasir, Benjamin Ajibade, Tunde Ajayi, Yvonne Gitau, Jade Abbott, Mohamed Ahmed, Millicent Ochieng, Anuoluwapo Aremu, Perez Ogayo, Jonathan Mukiibi, Fatoumata Ouoba Kabore, Godson Kalipe, Derguene Mbaye, Allahsera Auguste Tapo, Victoire Memdjokam Koagne, Edwin Munkoh-Buabeng, Valencia Wagner, Idris Abdulmumin, Ayodele Awokoya, Happy Buzaaba, Blessing Sibanda, Andiswa Bukula, and Sam Manthalu. A few thousand translations go a long way! leveraging pre-trained models for African news translation. In Marine Carpuat, Marie-Catherine de Marneffe, and Ivan Vladimir Meza Ruiz (eds.), Proceedings of the 2022 Conference of the North American Chapter of the Association for Computational Linguistics: Human Language Technologies, pp. 3053–3070, Seattle, United States, July 2022. Association for Computational Linguistics. doi: 10.18653/v1/2022.naacl-main.223. URL https://aclanthology.org/2022.naacl-main.223.

elalliance. Byt5: Towards a token-free future with pre-trained byte-to-byte models, 2022.

Angela Fan, Shruti Bhosale, Holger Schwenk, Zhiyi Ma, Ahmed El-Kishky, Siddharth Goyal, Mandeep Baines, Onur Celebi, Guillaume Wenzek, Vishrav Chaudhary, Naman Goyal, Tom Birch, Vitaliy Liptchinsky, Sergey Edunov, Edouard Grave, Michael Auli, and Armand Joulin. Beyond english-centric multilingual machine translation, 2020.

Sefineh Getachew and Yirga Yayeh. Gex'ez-english bi-directional neural machine translation using transformer. In 2023 International Conference on Information and Communication Technology for Development for Africa (ICT4DA), pp. 160–164, 2023. doi: 10.1109/ICT4DA59526.2023.10302254.

Barry Haddow, Rachel Bawden, Antonio Valerio Miceli Barone, Jindřich Helcl, and Alexandra Birch. Survey of low-resource machine translation, 2022.

Franz Josef and Hermann Ney. Statistical machine translation. 06 2001.

Tadesse Kassa. Morpheme-based bi-directional ge'ez -amharic machine translation, 2018. URL https://etd.aau.edu.et/items/913a60ec-95ef-4033-adb9-e89f4a1debe0.

Ertiban Demewoz Molla and Debre Tabor. An analysis of ge'ez language heritage potential: traditional church schools and the practices of ethiopian orthodox tewahido churches. 2018.

Dawit Mulugeta. Geez to amharic automatic machine translation: A statistical approach, 2015. URL https://etd.aau.edu.et/items/473d6ec9-06bb-4b66-9852-b2200e402992.

Wilhelmina Nekoto, Vukosi Marivate, Tshinondiwa Matsila, Timi Fasubaa, Taiwo Fagbohungbe, Solomon Oluwole Akinola, Shamsuddeen Muhammad, Salomon Kabongo Kabenamualu, Salomey Osei, Freshia Sackey, Rubungo Andre Niyongabo, Ricky Macharm, Perez Ogayo, Orevaoghene Ahia, Musie Meressa Berhe, Mofetoluwa Adeyemi, Masabata Mokgesi-Selinga, Lawrence Okegbemi, Laura Martinus, Kolawole Tajudeen, Kevin Degila, Kelechi Ogueji, Kathleen Siminyu, Julia Kreutzer, Jason Webster, Jamiil Toure Ali, Jade Abbott, Iroro Orife, Ignatius Ezeani, Idris Abdulkadir Dangana, Herman Kamper, Hady Elsahar, Goodness Duru, Ghollah Kioko, Murhabazi Espoir, Elan van Biljon, Daniel Whitenack, Christopher Onyefuluchi, Chris Chinenye Emezue, Bonaventure F. P. Dossou, Blessing Sibanda, Blessing Bassey, Ayodele Olabiyi, Arshath Ramkilowan, Alp Öktem, Adewale Akinfaderin, and Abdallah Bashir. Participatory research for low-resourced machine translation: A case study in African languages. In Trevor Cohn, Yulan He, and Yang Liu (eds.), Findings of the Association for Computational Linguistics: EMNLP 2020, pp. 2144–2160, Online, November 2020. Association for Computational Linguistics. doi: 10.18653/v1/2020.findings-emnlp.195.

Kishore Papineni, Salim Roukos, Todd Ward, and Wei-Jing Zhu. Bleu: a method for automatic evaluation of machine translation. In Pierre Isabelle, Eugene Charniak, and Dekang Lin (eds.), Proceedings of the 40th Annual Meeting of the Association for Computational Linguistics, pp. 311–318, Philadelphia, Pennsylvania, USA, July 2002. Association for Computational Linguistics. doi: 10.3115/1073083.1073135. URL https://aclanthology.org/P02-1040.

Surangika Ranathunga, En-Shiun Annie Lee, Marjana Prifti Skenduli, Ravi Shekhar, Mehreen Alam, and Rishemjit Kaur. Neural machine translation for low-resource languages: A survey. ACM Computing Surveys, 2021.

Gebru Tareke, Bahru Zewde, and David Pool. A history of modern ethiopia 1855-1991. The International Journal of African Historical Studies, 35:587, 01 2002. doi: 10.2307/3097685.

NLLB Team, Marta R. Costa-jussà, James Cross, Onur Çelebi, Maha Elbayad, Kenneth Heafield, Kevin Heffernan, Elahe Kalbassi, Janice Lam, Daniel Licht, Jean Maillard, Anna Sun, Skyler Wang, Guillaume Wenzek, Al Youngblood, Bapi Akula, Loic Barrault, Gabriel Mejia Gonzalez, Prangthip Hansanti, John Hoffman, Semarley Jarrett, Kaushik Ram Sadagopan, Dirk Rowe, Shannon Spruit, Chau Tran, Pierre Andrews, Necip Fazil Ayan, Shruti Bhosale, Sergey Edunov, Angela Fan, Cynthia Gao, Vedanuj Goswami, Francisco Guzmán, Philipp Koehn, Alexandre Mourachko, Christophe Ropers, Safiyyah Saleem, Holger Schwenk, and Jeff Wang. No language left behind: Scaling human-centered machine translation, 2022.

Ermias Tegenaw, Kris Calpotura, and Ashebir Dereje. Ge'ez to amharic translation with neural network-based technique, 2023. URL https://repository.ju.edu.et//handle/123456789/8128.

Atnafu Lambebo Tonja, Tadesse Destaw Belay, Olga Kolesnikova, Seid Muhie Yimam, Abinew Ali Ayele, Grigori Sidorov, and Alexander Gelbukh. Amhen: Amharic-english large parallel corpus for machine translation, 2023.

Ke M. Tran, Arianna Bisazza, and Christof Monz. Word translation prediction for morphologically rich languages with bilingual neural networks. In Conference on Empirical Methods in Natural Language Processing, 2014. URL https://api.semanticscholar.org/CorpusID:6992433.

Ashish Vaswani, Noam Shazeer, Niki Parmar, Jakob Uszkoreit, Llion Jones, Aidan N. Gomez, Lukasz Kaiser, and Illia Polosukhin. Attention is all you need, 2023.

Aman Kassahun Wassie. Machine translation for ge'ez language, 2023.

Thomas Wolf, Lysandre Debut, Victor Sanh, Julien Chaumond, Clement Delangue, Anthony Moi, Pierric Cistac, Tim Rault, Rémi Louf, Morgan Funtowicz, Joe Davison, Sam Shleifer, Patrick von Platen, Clara Ma, Yacine Jernite, Julien Plu, Canwen Xu, Teven Le Scao, Sylvain Gugger, Mariama Drame, Quentin Lhoest, and Alexander M. Rush. Huggingface's transformers: State-of-the-art natural language processing, 2020.

Linting Xue, Noah Constant, Adam Roberts, Mihir Kale, Rami Al-Rfou, Aditya Siddhant, Aditya Barua, and Colin Raffel. mt5: A massively multilingual pre-trained text-to-text transformer, 2021.

## A KIAMBATISHO

## A.1 GRAFU YA UPOTEVU

Mikondo ya hasara ya mafunzo kwa modeli ya NLLB200 600M kati ya Kiamhara, Kige'ez, na Kiingereza, ikionyesha maendeleo ya ujifunzaji wa modeli katika hatua 10,000. Kufikia mwisho wa hatua 10,000, hasara ya mafunzo kwa modeli zote inaonekana kuungana, ambayo ina maana kwamba zinaweza kuwa zinakaribia utendaji wake bora.

Kielelezo 2: Grafu ya Hasara ya NLLB-200

p08-01.png

## A.2 KIOLESURA CHA WAVUTI CHA ZANA YA NDANI

Picha ya skrini ya kiolesura cha tathmini ya tafsiri ya lugha nyingi ikionyesha jozi za sentensi katika lugha za Kiamhari, Kigeez, na Kiingereza, pamoja na chaguzi za mwingiliano wa mtumiaji kwa ajili ya kuidhinisha au kutoa maoni juu ya tafsiri kwa ajili ya kuhakikisha ubora na madhumuni ya kuratibu data.

Kielelezo 3: Kiolesura cha wakaguzi cha mfumo wetu wa ndani.

p08-02.png

Kielelezo 4: Kiolesura cha mfumo wetu wa ndani unaopokea data yote.

p09-01.png
