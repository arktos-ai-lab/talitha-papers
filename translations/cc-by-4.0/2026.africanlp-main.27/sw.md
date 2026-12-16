> Machine translation (sw) of "Enhancing Automatic Speech Recognition Models for Maternal and Reproductive Health: Fine-Tuning and Real-World Evaluation in Wolof" by Ertony Basilwango, Yann Le Beux, Oche David Ankeli, Pierre Herve Berdys, Dhananjay Balakrishnan, https://aclanthology.org/2026.africanlp-main.27/, licensed Creative Commons Attribution 4.0 International (https://creativecommons.org/licenses/by/4.0/). Translation by Ernst van Gassen (Arktos AI Lab), made with open models (fix-deepseek-v4-pro, glossary, madlad-7b, opus-mt, qwen3.6-27b); checked against the original by automated review, and sentences with errors were replaced by another open-model translation; not reviewed by a human; changes were made.

## Kuboresha Miundo ya Utambuzi wa Usemi Kiotomatiki kwa Afya ya Mama na Uzazi: Uboreshaji na Tathmini ya Ulimwengu Halisi katika Lugha ya Wolof

Ertony Basilwango, Yann Le Beux, Oche David Ankeli, Pierre Herve Berdys, Dhananjay Balakrishnan

**Taasisi**  
Ertony Basilwango1, Yann Le Beux1, Oche David Ankeli1, Pierre Herve Berdys1  
Dhananjay Balakrishnan1,2,  
1YUX Design, Senegal  
2Stanford University, USA  
  


## Muhtasari

Mifumo ya Utambuzi wa Usemi ya Kiotomatiki (ASR) hufanya vizuri kwa lugha zenye rasilimali nyingi, lakini lugha nyingi za Afrika, ikiwa ni pamoja na Wolof, bado haziwakilishwi vya kutosha, hasa katika huduma za afya ya mama na uzazi. Kazi hii inapendekeza mbinu mahususi ya kikoa ili kuboresha ASR ya Wolof chini ya hali ya rasilimali chache, ikishughulikia data chache zilizofafanuliwa, utofauti wa tahajia, na ubadilishaji msimbo. Tulikusanya seti ya data ya matamshi 750 ya Wolof yaliyothibitishwa yanayofunika maneno muhimu 250 ya afya ya uzazi na tukatumia ujalizaji data ili kuongeza utofauti wa kisauti. Mifano iliyofunzwa awali, ikiwa ni pamoja na wav2vec 2.0 na Whisper, zilifanyiwa tathmini ya kulinganisha ili kuchagua wagombea kwa ajili ya uboreshaji. Kwa kutumia mbinu ya urekebishaji yenye ufanisi wa vigezo ya Low-Rank Adaptation (LoRA), mfano wa Whisper ulirekebishwa kwa kikoa cha afya ya uzazi. Tathmini kwa kutumia Kiwango cha Makosa ya Maneno (WER), Kiwango cha Makosa ya Herufi (CER), na Kiwango cha Makosa ya Maneno Muhimu (KER), ambacho hupima usahihi wa unukuzi wa istilahi muhimu kimatibabu, inaonyesha faida kubwa, ikipunguza WER kutoka 46.5% hadi 23.2% na KER kutoka 17% hadi 11%. Tathmini ya kijamii kwenye matamko 1,340 ya ulimwengu halisi inaonyesha kuharibika kwa wastani, huku WER ikiongezeka kwa 35%. Matokeo haya yanaonyesha kwamba urekebishaji wa kikoa nyepesi kwa kutumia data ndogo zenye ubora wa juu unaweza kuboresha kwa kiasi kikubwa ASR kwa matumizi ya huduma za afya yenye rasilimali chache. Kazi hii inatambulisha moja ya seti za data za kwanza za Wolof za ASR kwa ajili ya huduma za afya na inawasilisha mfumo wa vitendo wa kuunda zana za kuaminika za utambuzi wa usemi katika lugha zisizowakilishwa vya kutosha, hivyo kuboresha upatikanaji wa taarifa na huduma za afya.

## Maneno Muhimu

Utambuzi wa Usemi wa Kiotomatiki, Lugha zenye Rasilimali Chache, Wolof, Afya ya Uzazi, Ujalizaji Data, Urekebishaji wa Kikoa, Tathmini ya ASR katika Mazingira Halisi

## 1 Kauli ya tatizo katika muktadha

Mawasiliano ya mdomo yana jukumu kuu katika maisha ya kila siku katika jamii za Afrika, lakini teknolojia za usemi hazijabadilika kwa kasi sawa kwa lugha za kienyeji (Caubrière na Gauthier, 2024). Vifaa vya unukuzi vilivyopo vinatoa msaada mdogo au hakuna msaada kwa idadi kubwa ya lugha za Afrika, na hivyo kuzuia maendeleo ya utafiti, huduma za kidijitali, na maombi maalumu katika afya, fedha, elimu, na utawala (Imam et al., 2025). Ingawa bara la Afrika lina zaidi ya lugha 2,000, sehemu ndogo sana tu ina aina yoyote ya rasilimali za utambuzi wa usemi wa kiotomatiki (ASR), na chache zaidi zina mifumo inayofanya kazi kwa uaminifu katika mazingira halisi. Korasi chache zinazopatikana mara nyingi huwa na hotuba za kiserikali au maandiko ya kidini, ambayo hayaakisi usemi wa kiajali na wa mazungumzo, na hivyo kuzuia utendaji wa kazi zinazofuata katika nyanja nyingine (Mak et al., 2024).

Wolof inaleta changamoto kubwa kwa ASR kutokana na fonolojia yake tajiri (irabu 17 na konsonanti 45) (Cissé na Sadat, 2023) na tofauti kubwa za tahajia zinazochangiwa na matumizi ya kikanda, ubadilishaji msimbo na Kifaransa, na ukosefu wa mfumo sanifu wa kuandika, jambo linalosababisha kutokuwa na usawa katika unukuzi na matamshi ambalo linazuia uundaji wa modeli za akustiki na za lugha (Bourdeau, 2024), (Cissé na Sadat, 2023). Katika Wolof, tofauti kama hizo zinakuzwa zaidi na kanuni za tahajia zinazonyumbulika na mabadiliko ya kimofofonolojia, hali inayofanya usawazishaji na ushughulikiaji wa makosa kuwa hatua muhimu za uchakataji wa awali kwa ajili ya ASR inayotegemeka (Aliou, 2010).

Upungufu huu wa kiteknolojia unaathiri afya ya mama na afya ya uzazi, eneo ambalo nyaraka sahihi na mawasiliano ni muhimu kwa usalama wa mgonjwa, kuendelea kwa huduma, na ufuatiliaji wa afya ya umma. Ukosefu wa mifumo ya ASR inayotegemeka kwa lugha za ndani, unaoongeza hatari ya upotevu wa taarifa na makosa ya kikliniki, hutenga zaidi watu ambao tayari hawapati huduma za kutosha na huzuia mifumo ya afya kutumia ufanisi unaoendeshwa na AI.

## 2 Kazi Zinazohusiana

## 2.1 ASR kwa Lugha za Kiafrika zenye Rasilimali Ndogo

Utambuzi wa usemi otomatiki (ASR) kwa lugha za Afrika bado ni changamoto kutokana na data iliyopungua, utofauti mkubwa wa lugha, na ukosefu wa mifumo sanifu ya kuandika. Lugha nyingi za Afrika hazina data ya kutosha ya sauti iliyolebelwa, jambo linalofanya iwe ngumu kujenga mifumo ya ASR inayoweza kutegemewa (Hedderich et al., 2021). Mikusanyiko ya data inayopatikana mara nyingi hutokana na vyanzo rasmi, kama vile hotuba za serikali au matangazo ya habari, ambayo hayaonyeshi mazungumzo ya kila siku (Gauthier et al., 2016). Mipango ya hivi karibuni kama vile AfriSpeech-200 inalenga kuboresha ufikiaji wa lafudhi za Kiafrika (Olatunji et al., 2023), lakini bado haikamati kikamilifu miktadha ya kikoa mahususi kama vile huduma za afya, ambapo msamiati, matamshi, na mazungumzo hutofautiana. Kutathmini ASR katika mazingira yenye rasilimali chache pia ni vigumu kwa sababu hakuna viwango sanifu vya kulinganisha wala mazoea thabiti ya ufafanuzi. Vipimo vya kawaida, kama vile Kiwango cha Makosa ya Maneno (WER) na Kiwango cha Makosa ya Herufi (CER), hutumika sana kupima usahihi wa unukuzi (Jurafsky na Martin, 2009). Hata hivyo, vipimo hivi ni nyeti sana kwa tofauti za tahajia na mtindo wa uandishi, jambo ambalo ni changamoto hasa kwa lugha za Afrika zenye tahajia zinazoendelea kubadilika.

## 2.2 Wolof ASR na Matatizo ya Lugha

Wolof, inayozungumzwa na watu milioni 10-12 nchini Senegal, Gambia, na Mauritania, bado haijawakilishwa vizuri katika teknolojia ya mazungumzo. Seti za data za awali (Gauthier et al., 2016);(Diop, 2015);(Aliou, 2010) )zina kikomo kwa ukubwa na kikoa. Lugha hiyo inaonyesha tofauti kubwa za tahajia, ubadilishaji msimbo na Kifaransa, na mabadiliko changamano ya sauti, ambayo hufanya ASR kuwa changamoto (Aliou, 2010), (Bourdeau, 2024). Seti za data za hivi karibuni, kama vile Kallaama (Gauthier et al., 2024), zinashughulikia kilimo, lakini kutolingana kwa kikoa bado kunaendelea, na kuonyesha haja ya korasi maalumu na usindikaji wa awali, hasa kwa maeneo nyeti kama vile huduma za afya.

## 2.3 Urekebishaji wa Kikoa na Uboreshaji kwa ASR

Ili kukabiliana na uhaba wa data, watafiti wamebadili mifano ya ASR iliyofunzwa awali kwa lugha zenye rasilimali chache kwa kutumia data ndogo iliyo na lebo. Mifano ya kujifunza yenyewe kama wav2vec 2.0 (Baevski et al., 2020), Massively Multilingual Speech (MMS) (Pratap et al., 2023) na Whisper (Radford et al., 2022) hujifunza uwakilishi thabiti wa sauti unaohamishwa vizuri. Mbinu za uboreshaji wenye ufanisi wa vigezo kama vile Low-Rank Adaptation (LoRA) (Hu et al., 2021) zinaruhusu uboreshaji kwa gharama ya chini ya kompyuta, jambo ambalo ni muhimu katika mazingira ya Afrika yenye upatikanaji mdogo wa GPU. Kazi iliyotangulia inaonyesha kwamba urekebishaji mwepesi, maalum wa lugha unaweza kushinda mifano ya lugha nyingi iliyofundishwa kwenye seti kubwa zaidi lakini zinazohusiana kidogo za data (Caubrière na Gauthier, 2024). Njia hizi ni muhimu hasa kwa kazi maalum kwa kikoa, kama vile afya ya mama, ambapo kukusanya data yenye lebo ni changamoto.

## 2.4 Ujalizaji Data na Uthabiti

Ujalizaji data kwa kawaida hutumika kuboresha ASR katika mazingira ya chini ya rasilimali. Mbinu kama vile mabadiliko ya kasi, uingizaji wa kelele, mwinuko wa sauti, na mabadiliko ya ukubwa wa sauti zinaweza kupunguza Kiwango cha Makosa ya Maneno (WER) (Alex et al., 2023); (Ko et al., 2015), hasa wakati kukusanya data ya ulimwengu halisi ni vigumu, kama vile katika huduma za afya. Hata hivyo, mifano iliyofundishwa kwa data iliyongezwa tu inaweza bado kuwa na changamoto katika hali za ulimwengu halisi (Flynn na Ragni, 2024). Kutumia usemi usio kamili au wenye kelele pia kunaweza kusaidia; data iliyorekodiwa na jamii na kuchaguliwa kwa uangalifu inaweza kuboresha uundaji wa modeli ya akustiki wakati data safi ni chache. (Badenhorst na de Wet, 2019).

## 2.5 Tathmini ya ASR katika Mazingira Halisi na Inayomlenga Binadamu

Tathmini ya kawaida ya ASR kwenye seti safi za data za vigezo mara nyingi hushindwa kuakisi utendaji wa ulimwengu halisi. Mifano iliyopimwa kwenye seti moja ya data inaweza kupoteza WER 35-50% inapotumika katika nyanja tofauti au hali za akustiki (Likhomanenko et al., 2021); (Shah et al., 2024); Katika afya, hii ni muhimu: hata mifano yenye WER ya chini kwa ujumla inaweza kutambua vibaya istilahi za matibabu, na kuweka usalama wa wagonjwa hatarini (Afonja et al., 2024). Uboreshaji kwenye usemi wa kikliniki wenye lafudhi na mahususi kwa kikoa huboresha utambuzi wa huluki za kimatibabu, ukionyesha hitaji la tathmini inayozingatia kikoa na inayomlenga binadamu. Zaidi ya hayo, vipimo vya ubora wa usemi, kama vile DNSMOS (Reddy et al., 2021), si kila wakati vinatabiri usahihi wa ASR, ikisisitiza umuhimu wa tathmini ya moja kwa moja kwenye data ya ulimwengu halisi.

## 3 Eneo la Utafiti, Data, na Mbinu

## 3.1 Ukusanyaji wa Data

Kwa ushirikiano na wataalamu wa kikoa na washirika wa jamii, tuliunda seti ya data ya Wolof yenye matamko 750 (saa 2) yanayotokana na maneno muhimu 250 ya afya ya mama na uzazi, yakijumuisha huduma za kabla ya kujifungua, huduma za wakati wa kujifungua, matatizo, maambukizi, na upangaji uzazi. Maneno yalitafsiriwa na kuthibitishwa kiutamaduni, kisha yakarekodiwa kupitia jukwaa la Looka, mfumo wa ukusanyaji wa data za kidijitali unaowezesha kurekodi kutoka mbali na ushiriki wa utafiti, na wasemaji 20 wa kanda mbalimbali wenye uwakilishi wa usawa wa jinsia. Ili kupunguza uathiriwa na wasemaji binafsi au maneno muhimu mahususi, tulipa kipaumbele utofauti wa wasemaji, tukatumia ujalizaji data, na tukafanya mgawanyiko wa kiwango cha tamko huku tukidumisha utofauti wa wasemaji katika seti za mafunzo na majaribio. Ingawa uathirikaji fulani hauepukiki katika mazingira yenye rasilimali chache, muundo huu unapunguza ufaafu kupita kiasi kwa wasemaji maalum au vipengele vya msamiati. Kila rudio lilipitiwa na wanaisimu, wataalamu wa afya, na wanasayansi ya jamii ili kutambua na kurekebisha upendeleo unaowezekana.

p03-01.png

Kielelezo 1: Mtiririko wa Kazi wa Kiwango cha Juu

## 3.2 Maadili, Faragha, na Vizuizi vya Utekelezaji

Kwa kuzingatia hali nyeti ya data za afya ya mama na ya uzazi, washiriki wote walitoa idhini baada ya kuarifiwa. Faili za sauti zilifichwa utambulisho na kuhifadhiwa kwa usalama, na hatua za kupunguza hatari zilitekelezwa ili kuhakikisha ushiriki hausababishi madhara yoyote. Hatua hizi hufanya seti ya data kuwa sahihi kiadili kwa ajili ya utafiti katika muktadha wa huduma za afya.

## 3.3 Usindikaji wa awali

## · Usawazishaji

Wolof huonyesha tofauti kubwa za kimsamiati na za kitahajia, ambapo maumbo mbalimbali yanaweza kueleza maana ileile kutegemea eneo, msemaji, au mikataba ya unukuzi (Afonja et al., 2024). Ili kukabiliana na hili, tulitumia mchakato wa usawazishaji wa hatua nyingi, ukijumuisha usanifishaji wa tahajia, usawazishaji wa herufi kubwa na ndogo, uwakilishi sanifu wa namba, na uondoaji wa alama za uakifishaji zisizo muhimu (Rahimi na Homayounpour, 2022).

p03-02.png

Jedwali 1: Mifano ya Usawazishaji wa Tahajia ya Wolof

## · Ujalizaji data

Ili kuboresha uthabiti wa ASR katika mazingira yenye rasilimali chache, tulitumia mbinu za kawaida za ujalizaji data zinazojulikana kupunguza WER (Ko et al., 2015; Bagchi et al., 2020). Kutumia mabadiliko ya kasi (±10%), kubadilisha sauti (±2 semitone), kurekebisha sauti (±3 dB), na kelele za nyuma za kuongeza (SNR 20-30 dB) katika seti ya data ya asili ilisababisha takriban masaa 10 ya data kwa jumla. Njia hii inakamilisha usemi wenye kelele asilia, ambao ni wa manufaa katika mazingira ya ASR yenye rasilimali chache (Badenhorst na de Wet, 2019).

## 3.4 Ulinganishaji wa Mifano ya ASR kwenye Data ya Afya ya Uzazi na Mama

Kabla ya uboreshaji, miundo ya programu huria ilipimwa kwa sampuli 120 zilizosafishwa kutoka seti yetu ya data ya afya ya uzazi kwa kutumia kiwango cha makosa ya maneno (WER) na kiwango cha makosa ya herufi (CER) (Rahimi na Homayounpour, 2022). Miundo yenye WER chini ya 50% ilichaguliwa kwa urekebishaji wa kikoa mahususi, kwani hutoa kigezo cha kutosha cha kujifunza kutoka kwa data chache za ndani ya kikoa. Kwa hivyo, kizingiti hutumika kama hatua ya uchunguzi yenye ufanisi wa hesabu badala ya kikomo bora. Uchaguzi huu wa awali unafuata mazoea yaliyothibitishwa ya kuhamisha mafunzo ya ASR, ambapo mifano yenye utendaji wa awali unaokubalika hubadilika kwa ufanisi zaidi kuliko ile yenye utendaji duni (Baevski et al., 2020); (Hu et al., 2021)

p04-01.png

Jedwali 2: Uchambuzi wa mifumo ya ASR kwenye data ya Wolof kuhusu afya ya mama na uzazi.

## Nukuu ya Modeli

Miundo hiyo inarejelewa kwa majina yao yaliyofupishwa katika majedwali na vielelezo kote katika makala

Alwaly/whisper: Alwaly/whisper-medium-wolof

CAYTU/whisper: CAYTU/whisper-large-v2

Facebook/mms: Facebook/mms-1b-fl102

bilalfaye/wav2vec2: bilalfaye/wav2vec2-largemms-1b-wolof

## 3.5 Mbinu ya Uboreshaji

Tumeboresha mifano mitatu tofauti ya utambuzi wa usemi kwenye mazungumzo ya kimatibabu ya Wolof kwa kutumia Low-Rank Adaptation (LoRA), mbinu nyepesi ya kuboresha ambayo huboresha sehemu ndogo tu ya kila mfano (Hu et al., 2021). Mbinu hii inawezesha mifano kunasa mifumo ya usemi wa kienyeji, lafudhi, na matamshi maalum kwa kikoa hata kwa kiasi kidogo cha data iliyofafanuliwa, huku ikiweka mahitaji ya kikompyuta ya chini na muda mfupi wa mafunzo. Kwa kusasisha seti ndogo tu ya vigezo, LoRA hutoa njia bora ya kuboresha mifano mikubwa iliyofunzwa awali ili iwe maalum kwa lugha zisizowakilishwa vizuri na usemi wa kikoa cha huduma ya afya bila haja ya vifaa vikubwa au seti kubwa za data.

Seti ya data ya afya ya mama na uzazi iligawanywa kuwa 80% kwa mafunzo (masaa 10 ya sauti) na 20% kwa upimaji (masaa 2). Uboreshaji ulifanyika kwa epoka 20 na tathmini katika kila epoka, kwa kutumia mafunzo ya mchanganyiko wa usahihi (fp16) na kiboreshaji cha AdamW (Loshchilov na Hutter, 2019). Mafunzo yalifanywa kwenye GPU ya NVIDIA A100-SXM4 (GB 40) yenye CUDA 12.4.

Matokeo yanaonyesha kuwa mfano wa Alwaly ulipata kiwango cha chini cha makosa ya maneno (WER)

p04-02.png

Kielelezo 2: Mikunjo ya hasara ya mafunzo na uthibitishaji ya mfano wa Alwaly baada ya uboreshaji

Grafu ya kwanza inaonyesha upotezaji wa mafunzo na uthibitishaji, zote zikipungua katika epoka, ikionyesha muunganiko wenye mafanikio wa mfano. Grafu ya pili inaonyesha kupungua kwa WER (rangi ya machungwa) na CER (rangi ya bluu), ikionyesha uboreshaji katika usahihi wa unukuzi wa usemi wa mfano, hasa kwa afya ya mama na uzazi katika Wolof.

p04-03.png

Jedwali 3: Utendaji wa mfano baada ya kufanya uboreshaji wa kina kwenye data ya afya ya mama na uzazi

Zaidi ya mfano mkuu unaotegemea Whisper, tuliboresha pia CAYTU/Whisper-large-v2 na Facebook/MMS. Ijapokuwa zote zilifaidika na urekebishaji wa LoRA, faida za utendaji zilikuwa ndogo na ucheleweshaji wao wa juu wa makisio unawafanya wasifae kwa utumiaji mwepesi katika mazingira ya afya yenye rasilimali chache. Matokeo haya yanathibitisha kuwa kuchagua mfano uliofunzwa awali wenye WER ya msingi inayokubalika ni muhimu kwa urekebishaji wa kikoa unaofaa na yanaonyesha kuwa hitimisho letu halijafungwa kwa usanifu wa mfano mmoja tu.

Ili kutathmini athari za ujalizaji data, tulifanya jaribio la ziada la uboreshaji wa modeli iliyochaguliwa ya Alwaly/Whisper kwa kutumia tu seti ya data ya awali ya masaa 2 bila ujalizaji. Mazingira haya yalisababisha WER ya 29%, ikilinganishwa na WER ya 23% wakati wa mafunzo kwa kutumia data iliyojalizwa. Hii inathibitisha kuwa ujalizaji data unacheza jukumu muhimu katika kuboresha uthabiti chini ya hali za rasilimali ndogo. Ingawa mbinu hizi zote za ujalizaji zilitumika kwa pamoja, hatukupima kando mchango wa kila mbinu.

## 3.6 Tathmini ya istilahi za matibabu

Utafiti wa hivi karibuni umegusia udhaifu wa kutegemea tu kiwango cha makosa ya maneno (WER) kwa lugha zenye mofolojia tajiri (K et al., 2025). Ili kunasa usahihi wa kikoa, tumetumia Kiwango cha Makosa ya Maneno Muhimu (KER), tukizingatia maneno ya afya ya mama na uzazi. KER hutathmini ubora wa unukuzi katika kiwango cha herufi kwa kusawazisha maneno muhimu yaliyotabiriwa na marejeleo. Inakokotolewa kwa kutumia dynamic programming kukadiria umbali wa uhariri wa Levenshtein (Levenshtein, 1966), ambao hukokotoa tofauti kati ya tungo mbili kwa kuhesabu uingizaji, ufutaji, na ubadilishaji unaohitajika kubadilisha tungo moja kuwa nyingine.

Vipimo vya kawaida kama vile WER na CER mara nyingi hushindwa kukamata makosa katika maneno muhimu ya kikoa. Ili kukabiliana na hili, tulitathmini kiwango cha makosa ya maneno muhimu (KER), kipimo kinachokadiria ubora wa utambuzi wa seti iliyobainishwa awali ya maneno muhimu ya afya ya mama na uzazi, hivyo kutathmini uwezo wa mfano kunasa istilahi muhimu za kikoa. Maneno muhimu yaligunduliwa kwa kutumia ulinganishaji wa kamba kwa ukadirifu. Ulinganishaji kwa ukadirifu unalinganisha kamba kwa kupima umbali wa kuhariri, yaani, idadi ya chini ya viingizo, vifutio, au vibadala vya kiwango cha herufi vinavyohitajika kubadilisha kamba moja kuwa nyingine, ikiruhusu tofauti ndogo kati ya maandishi yaliyotambuliwa na marejeleo. Ulinganisho wa dirisha linalosogea ulitumika kulinganisha maandishi mafupi yaliyogawanywa na maneno muhimu ya lengo. Uboreshaji ulipunguza KER kutoka 0.169 hadi 0.11, ukionyesha utambuzi ulioboreshwa wa istilahi muhimu za kimatibabu na kuangazia thamani ya tathmini nyeti ya kikoa katika ASR ya huduma ya afya.

p05-01.png

Ambapo S, D, I na N zinawakilisha idadi ya mabadiliko, ufutaji na uingizaji katika jumla ya idadi ya maneno muhimu yaliyopatikana. Ili kutambua maneno muhimu katika matokeo ya ASR, tulitumia ulinganishaji wa kamba usio kamili pamoja na urekebishaji wa maandishi na utafutaji wa dirisha linalosogea, tukichagua ulinganifu ulio karibu zaidi kulingana na mfanano wa Levenshtein.

Utafutaji wa Dirisha la Kusogea hutumika kutafuta tungo ndogo zinazolingana kati ya neno kuu linalotarajiwa na matokeo ya ASR kwa kulinganisha sehemu ndogo za tungo zote mbili na kuchagua ulinganisho bora wakati dirisha linaposogea kwenye maandishi. Ufanano wa Levenshtein kisha hukokotoa kinyume cha umbali wa Levenshtein, ukikadiria ufanano kati ya nyuzi hizo mbili. Mbinu hii ilicheza jukumu muhimu katika uboreshaji wa modeli, ambao ulisababisha kupungua kwa kiwango cha makosa ya maneno muhimu (KER), kushuka kutoka 0.17 hadi 0.11. Ubora huu unaonyesha uwezo ulioongezeka wa modeli kukamata istilahi maalum kwa kikoa, zinazohusiana na tiba.

p05-02.png

Jedwali la 4: Tathmini ya utendaji wa modeli kulingana na kipimo cha KER (Kiwango cha Makosa ya Maneno Muhimu ya Kitiba)

## 3.7 Tathmini juu ya F1-score

Kiwango cha F1 kilitumika kutathmini utendaji kutokana na ufanisi wake katika tathmini zinazohusiana na afya, hasa kwa kupima utambuzi sahihi wa istilahi za matibabu. Kiwango cha F1 cha 0.809 kinaonyesha utendaji mzuri wa mfano, ikionyesha utambuzi wa kuaminika wa maneno muhimu ya matibabu. (Sokolova na Lapalme, 2009)

## 3.8 Tathmini Inayotegemea Binadamu

Vigezo vya kawaida vya ASR mara nyingi hushindwa kuakisi hali za ulimwengu halisi, huku utendaji ukishuka kwenye sauti zenye kelele na zilizo nje ya kikoa (Likhomanenko et al., 2021). Kufuatia mapendekezo kwa ajili ya tathmini ya jamii (Khan et al., 2024), tulipima Wolof ASR yetu kwa kutumia rekodi zilizokusanywa na jamii kukamata tofauti za asili katika lafudhi, matamshi, na mazingira ya kurekodi.

Washiriki kutoka maeneo mbalimbali ya Senegal walitengeneza maneno yao wenyewe kuhusu afya ya mama na uzazi na kuyarekodi katika mazingira ya kila siku. Seti ya data iliyotokea ina rekodi 1,340 zisizojalizwa (masaa 3 ya usemi), zilizosawazishwa kwa jinsia (50% wanawake) na zina utofauti wa lahaja. Ikilinganishwa na data iliyodhibitiwa, tathmini ya ulimwengu halisi ilionyesha kushuka kwa utendaji (WER: 0.23 → 0.31; CER: 0.08 → 0.12), kulikosababishwa na kelele za mazingira, matamshi ya kikanda, na hotuba ya kujitokea. Matokeo haya yanaonyesha kuwa tathmini inayomlenga binadamu na yenye uhalali wa kiikolojia ni muhimu kwa kupeleka mifumo ya ASR katika mazingira yenye rasilimali chache.

p06-01.png

Jedwali 5: Tathmini Inayotegemea Binadamu

## 3.9 Uchambuzi wa Makosa na Uchunguzi wa Lugha

Uchambuzi wa ubora wa matokeo ya ASR ya Wolof unaonyesha kwamba "makosa" mengi yaliyobaki yanahusiana na vibadala vya tahajia au kifonetiki badala ya kushindwa kwa utambuzi halisi. Tofauti hizi mara nyingi hutokana na mifumo ya kiasili ya usemi, lafudhi za kikanda, na mchanganyiko wa lugha, huku zikiendelea kuhifadhi maana inayokusudiwa. Kwa hivyo, vipimo vya kawaida vya WER na CER vinaweza kukadiria viwango vya makosa kuwa vya juu kupita kiasi katika miktadha hiyo. Jedwali 6 linatoa mifano inayowakilisha tofauti hizi.

Uchunguzi huu unahamasisha matumizi ya Kiwango cha Makosa ya Neno Muhimu (KER) pamoja na WER na CER kwa ajili ya tathmini ya ASR maalum ya kikoa, na usawazishaji kabla ya kukokotoa vipimo vya tathmini au uboreshaji wa modeli kwenye data ya Wolof.

## 4 Majaribio na Matokeo

## 4.1 Ulinganishaji wa Mifumo ya ASR Iliyofunzwa Awali

Tulitathmini mifano kadhaa ya ASR ya programu huria kwenye matamshi 120 ya lugha ya Wolof kuhusu afya ya uzazi na mama kwa kutumia kiwango cha makosa ya maneno (WER), kiwango cha makosa ya herufi (CER), na muda wa kusubiri wa makisio. Mifumo zilizorekebishwa kwa kikoa na mifumo maalum kwa Wolof mara kwa mara ilishinda mifumo ya jumla ya lugha nyingi. Alwaly/whisper-medium-wolof ilipata utendaji bora wa msingi (WER: 46.4%, CER: 17.2%) na ilichaguliwa kwa urekebishaji zaidi, huku mifano yenye WER juu ya 50% ikiondolewa.

## 4.2 Uboreshaji na LoRA

Modeli iliyochaguliwa ya Whisper iliboreshwa kwa kutumia Low-Rank Adaptation (LoRA) kwenye takriban masaa 10 ya usemi ulioongezwa wa afya ya mama. Uboreshaji ulipunguza kwa kiasi kikubwa viwango vya makosa (Jedwali 4), ukithibitisha ufanisi wa urekebishaji mwepesi wa kikoa kwa ASR ya matibabu. Ili kuakisi matumizi ya ulimwengu halisi, tathmini ilifanywa kwa CER iliyopunguzwa kwa uthabiti katika modeli zote, ikionyesha uthabiti ulioboreshwa dhidi ya tofauti za tahajia katika Wolof.

Ili kunasa vyema makosa muhimu ya kikoa, tulitathmini Kiwango cha Makosa ya Maneno Muhimu (KER) kwenye istilahi ya afya ya mama na uzazi kwa kutumia maandishi yaliyosawazishwa na ulinganishi wa mifuatano ya kamba usio kamili. Uboreshaji ulipunguza KER kutoka 0.169 hadi 0.11, ukionyesha utambuzi ulioboreshwa wa istilahi muhimu za kimatibabu na kuangazia vikwazo vya WER na CER kwa tathmini maalum kwa kikoa.

## 4.3 Tathmini ya Dunia Halisi Inayotegemea Binadamu

Tulitathmini zaidi mfano huo kwenye matamko yaliyorekodiwa na jamii 1,340 yaliyokusanywa katika mazingira ya kila siku nchini Senegal. Ikilinganishwa na data ya mtihani uliodhibitiwa, utendaji ulipungua (WER: 0.23 → 0.31; CER: 0.08 → 0.12), ikionyesha athari za kelele, lafudhi za kikanda, na usemi wa papo hapo. Hili linathibitisha kwamba tathmini inayotegemea vigezo pekee inakadiria kupita kiasi utendaji wa ASR katika mazingira halisi.

## 5 Michango muhimu

Kazi yetu inaonyesha zaidi kwamba, hata kwa kutumia seti ya data ndogo iliyochaguliwa kwa uangalifu, utendaji wa ASR wenye ufanisi unaweza kufikiwa kupitia ujalizaji data na uboreshaji wa LoRA, wakati tathmini kwenye seti ya data kubwa zaidi ya ulimwengu halisi inahakikisha uthabiti. Hii inaonyesha kwamba katika mazingira ya rasilimali chache, yaliyo maalum kwa kikoa, kuchanganya kimkakati data ndogo ya ubora wa juu na korasi kubwa za tathmini huruhusu usambazaji wa kuaminika wa ASR, na kuifanya iwezekane kusaidia programu muhimu kama vile huduma za afya ya mama na uzazi katika jamii zinazozungumza Wolof.

## 6 Mipaka na Mitazamo

Utafiti huu unategemea seti ndogo ya data iliyoratibiwa kwa makini na seti iliyoelezwa mapema ya maneno muhimu ya afya ya uzazi, iliyoundwa kutoa kipaumbele kwa uhalali wa lugha, umuhimu wa kikoa, na utofauti wa msemaji badala ya kiwango. Kwa hiyo, matokeo hayawezi kutumika kwa jumla kwa mazungumzo yasiyo na mipaka. Kazi ya siku zijazo itachunguza makundi makubwa ya wasemaji, istilahi pana, na uchunguzi wa kimfumo wa uondoaji vipengele. Tuna mpango wa kuboresha Wolof ASR kwa kutumia mikakati ya lugha nyingi na lugha mbalimbali, kutumia lugha zinazohusiana ili kuboresha utendaji katika mazingira ya huduma za afya yenye rasilimali chache sana. Data zoezi za ziada zitajumuisha wasemaji zaidi, maeneo zaidi, mazingira ya kila siku, na mbinu za hali ya juu za ujalizaji ili kuakisi vyema tofauti za ulimwengu halisi. Juhudi za baadaye pia zitalenga katika kuendeleza kamusi maalumu za idadi ya watu zilizoundwa kwa kiwango cha elimu, eneo, na muktadha wa afya, ili kuwezesha tathmini na marekebisho ya kina zaidi. Hatimaye, tunalenga kupanua wigo wa lugha na lahaja ili kujumuisha lahaja za ziada za Wolof na lugha nyingine za Afrika zenye rasilimali chache.

p07-01.png

Jedwali 6: Uchambuzi wa kina wa makosa ya mfano

## 7 Hitimisho

Utafiti huu unaonyesha kwamba uboreshaji mwepesi wa LoRA wa mifano ya ASR iliyofunzwa awali, ukichanganywa na seti ndogo lakini zilizokusanywa kwa makini za data maalum za kikoa na tathmini ya ulimwengu halisi, unaweza kuboresha kwa kiasi kikubwa utendaji wa ASR ya Wolof kwa afya ya mama na uzazi. Ingawa matokeo ya vigezo yanaonyesha mafanikio makubwa, kushuka kwa utendaji katika mazingira ya kiasili kunasisitiza haja ya tathmini inayozingatia binadamu na inayofahamu kikoa wakati wa kuendeleza mifumo ya ASR kwa mazingira ya huduma ya afya yenye rasilimali chache. Kwa kulenga afya ya uzazi katika lugha ya Wolof, kazi hii inatumika kama uchunguzi kifani unaoonyesha jinsi ukusanyaji wa data wenye lengo na urekebishaji mwepesi unavyoweza kutoa ASR bora inayolenga kikoa husika. Matokeo haya yanatoa msingi wa vitendo wa kupanua mbinu zinazofanana kwa lugha nyingine zenye rasilimali chache na nyanja za huduma za afya katika utafiti wa siku zijazo.

## Marejeo

Tejumade Afonja, Tobi Olatunji, Sewade Ogun, Naome A. Etori, Abraham Owodunni, and Moshood Yekini. 2024. Performant ASR Models for Medical Entities in Accented Speech. In Interspeech 2024, pages 2315-2319.

Ashish Alex, Lin Wang, Paolo Gastaldo, and Andrea Cavallaro. 2023. Data augmentation for speech separation. Speech Communication, 152:102949.

Diuf Aliou. 2010. Some morphonological phenomenons in suffixations of wolof language. Russian Journal of Linguistics, (3):50-53.

Jaco Badenhorst and Febe de Wet. 2019. The usefulness of imperfect speech data for asr development in low-resource languages. Information, 10(9):268.

Alexei Baevski, Yuhao Zhou, Abdelrahman Mohamed, and Michael Auli. 2020. wav2vec 2.0: A framework for self-supervised learning of speech representations.

In Advances in Neural Information Processing Systems 33: Annual Conference on Neural Information Processing Systems 2020, NeurIPS 2020, December 6-12, 2020, virtual.

Corentin Bourdeau. 2024. The wolof basic clause and its information-structural derivatives. Linguistique et langues africaines, 10(2).

Antoine Caubrière and Elodie Gauthier. 2024. Représentation de la parole multilingue par apprentissage auto-supervisé dans un contexte subsaharien. In Actes des 35èmes Journées d'Études sur la Parole, pages 163-172, Toulouse, France. ATALA and AFPC.

Thierno Ibrahima Cissé and Fatiha Sadat. 2023. Automatic spell checker and correction for underrepresented spoken languages: Case study on Wolof. In Proceedings of the Fourth workshop on Resources for African Indigenous Languages (RAIL 2023), pages 1-10, Dubrovnik, Croatia. Association for Computational Linguistics.

T. I. Cissé and F. Sadat. 2023. Automatic spell checker and correction for under-represented spoken languages: Case study on wolof. arXiv.

Faje Fatu Diop. 2015. Active processes in the senegalese linguoculture and the wolof language in the course of globalization. RUDN Journal of Language Studies, Semiotics and Semantics, 3:89-94. English translation of Russian original.

Robert Flynn and Anton Ragni. 2024. How much context does my attention-based asr system need? In Proceedings of Interspeech 2024, Kos, Greece. ISCA.

Elodie Gauthier, Aminata Ndiaye, and Abdoulaye Guissé. 2024. Kallaama: A transcribed speech dataset about agriculture in the three most widely spoken languages in Senegal. In Proceedings of the Fifth Workshop on Resources for African Indigenous Languages @ LREC-COLING 2024, pages 10-19, Torino, Italia. ELRA and ICCL.

Etienne Gauthier, Laurent Besacier, Stephanie Voisin, Mekuriaw Melese, and Ulrich P. Elingui. 2016. Collecting resources in sub-saharan african languages for automatic speech recognition: A case study of wolof. In Proceedings of the 10th International Conference on Language Resources and Evaluation (LREC 2016).

Michael A. Hedderich, Lukas Lange, Heike Adel, Jannik Strötgen, and Dietrich Klakow. 2021. A survey on recent approaches for natural language processing in low-resource scenarios. In Proceedings of the 2021 Conference of the North American Chapter of the Association for Computational Linguistics: Human Language Technologies (NAACL-HLT), pages 2545-2568, Online. Association for Computational Linguistics.

Edward J. Hu, Yelong Shen, Phillip Wallis, Zeyuan Allen-Zhu, Yuanzhi Li, Shean Wang, Lu Wang, and Weizhu Chen. 2021. Lora: Low-rank adaptation of large language models. Preprint, arXiv:2106.09685.

Sukairaj Hafiz Imam, Babangida Sani, Dawit Ketema Gete, Bedru Yimam Ahmed, Ibrahim Said Ahmad, Idris Abdulmumin, Seid Muhie Yimam, Muhammad Yahuza Bello, and Shamsuddeen Hassan Muhammad. 2025. Automatic speech recognition for African low-resource languages: Challenges and future directions. In Proceedings of the Sixth Workshop on African Natural Language Processing (AfricaNLP 2025), pages 89-94, Vienna, Austria. Association for Computational Linguistics.

Dan Jurafsky and James H. Martin. 2009. Speech and language processing : an introduction to natural language processing, computational linguistics, and speech recognition. Pearson Prentice Hall, Upper Saddle River, N.J.

Thennal D K, Jesin James, Deepa Padmini Gopinath, and Muhammed Ashraf K. 2025. Advocating character error rate for multilingual ASR evaluation. In Findings of the Association for Computational Linguistics: NAACL 2025, pages 4926-4935, Albuquerque, New Mexico. Association for Computational Linguistics.

Hania Khan, Aleena Fatima Khalid, and Zaryab Hassan. 2024. Transcending controlled environments assessing the transferability of asrrobust nlu models to real-world applications. Preprint, arXiv:2401.09354.

Tom Ko, Vijayaditya Peddinti, Daniel Povey, and Sanjeev Khudanpur. 2015. Audio augmentation for speech recognition. In Interspeech 2015, pages 3586-3589.

Vladimir I. Levenshtein. 1966. Binary codes capable of correcting deletions, insertions, and reversals. Soviet Physics Doklady, 10(8):707-710.

Tatiana Likhomanenko, Qiantong Xu, Vineel Pratap, Paden Tomasello, Jacob Kahn, Gilad Avidov, Ronan Collobert, and Gabriel Synnaeve. 2021. Rethinking evaluation in asr: Are our models robust enough? Preprint, arXiv:2010.11745.

Ilya Loshchilov and Frank Hutter. 2019. Decoupled weight decay regularization. In International Conference on Learning Representations.

Franco Mak, Avashna Govender, and Jaco Badenhorst. 2024. Exploring asr fine-tuning on limited domain-specific data for low-resource languages. Journal of the Digital Humanities Association of Southern Africa, 5(1):-.

Tobi Olatunji, Tejumade Afonja, Aditya Yadavalli, Chris Chinenye Emezue, Sahib Singh, Bonaventure F. P. Dossou, Joanne Osuchukwu, Salomey Osei, Atnafu Lambebo Tonja, Naome Etori, and Clinton Mbataku. 2023. Afrispeech-200: Pan-african accented speech dataset for clinical and general domain asr. Preprint, arXiv:2310.00274.

Vineel Pratap, Andros Tjandra, Bowen Shi, Paden Tomasello, Arun Babu, Sayani Kundu, Ali Elkahky, Zhaoheng Ni, Apoorv Vyas, Maryam Fazel-Zarandi, Alexei Baevski, Yossi Adi, Xiaohui Zhang, Wei-Ning Hsu, Alexis Conneau, and Michael Auli. 2023. Scaling speech technology to 1,000+ languages. Preprint, arXiv:2305.13516.

Alec Radford, Jong Wook Kim, Tao Xu, Greg Brockman, Christine McLeavey, and Ilya Sutskever. 2022. Robust speech recognition via large-scale weak supervision. Preprint, arXiv:2212.04356.

Zahra Rahimi and Mohammad Mehdi Homayounpour. 2022. The impact of preprocessing on word embedding quality: A comparative study. Language Resources and Evaluation.

Chandan K. A. Reddy, Vishak Gopal, and Ross Cutler. 2021. Dnsmos: A non-intrusive perceptual objective speech quality metric to evaluate noise suppressors. In Proceedings of the IEEE International Conference on Acoustics, Speech and Signal Processing (ICASSP) 2021.

Muhammad A. Shah, David Solans Noguero, Mikko A. Heikkila, Bhiksha Raj, and Nicolas Kourtellis. 2024. Speech robust bench: A robustness benchmark for speech recognition. Preprint, arXiv:2403.07937.

Marina Sokolova and Guy Lapalme. 2009. A systematic analysis of performance measures for classification tasks. Information Processing Management, 45(4):427-437.
