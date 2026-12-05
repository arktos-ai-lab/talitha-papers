> Machine translation (sw) of "Story Generation with Large Language Models for African Languages" by Catherine Nana Nyaah Essuman, Jan Buys, https://aclanthology.org/2025.africanlp-1.16/, licensed Creative Commons Attribution 4.0 International (https://creativecommons.org/licenses/by/4.0/). Translation by Ernst van Gassen (Arktos AI Lab), made with open models (fix-deepseek-v4-pro, fix-qwen3.5-397b, glossary, madlad-7b, opus-mt, qwen3.6-27b); checked against the original by automated review, and sentences with errors were replaced by another open-model translation; not reviewed by a human; changes were made.

## Uzalishaji wa Hadithi kwa Kutumia Mifumo Mikubwa ya Lugha kwa Ajili ya Lugha za Afrika

Catherine Nana Nyaah Essuman, Jan Buys

**Taasisi**  
Catherine Nana Nyaah Essuman  
African Institute for Mathematical Sciences  
University of Cape Town  
  
Jan Buys  
University of Cape Town  


## Muhtasari

Maendeleo ya modeli kubwa za lugha (LLMs) kwa lugha za Afrika yamezuiliwa na ukosefu wa data kubwa ya kimaandishi. Utafiti uliopita umethibitisha kuwa mifumo midogo ya lugha, inapojifunza kwenye data ya uigaji iliyotengenezwa na mifumo mikubwa, inaweza kuzalisha hadithi fupi za Kiingereza zinazoeleweka, ikitoa chaguo bora la kutumia data badala ya mafunzo ya awali kwa kiwango kikubwa. Katika makala hii, tunatumia mbinu sawa ili kuunda na kutathmini mifano midogo ya lugha kwa ajili ya kuzalisha hadithi za watoto kwa isiZulu na Yoruba, kwa kutumia seti za data sintetiki zilizoundwa kupitia tafsiri na uelekezaji wa lugha nyingi. Tunafundisha mifano sita mahususi ya lugha inayotofautiana kwa ukubwa na chanzo cha seti ya data, na inayotegemea usanifu wa GPT-2. Matokeo yetu yanaonyesha kuwa miundo iliyozoezwa kwenye data sintetiki ya lugha zenye rasilimali chache ina uwezo wa kuzalisha hadithi fupi zenye upatano na ufasaha katika isiZulu na Kiyoruba. Mifano iliyofunzwa kwenye seti kubwa za data za sintetiki kwa ujumla hufanya vizuri zaidi katika suala la mshikamano na sarufi, na pia huwa na tabia ya kujumlisha vizuri, kama inavyoonekana na viwango vyao vya chini vya utata wa tathmini. Mifano iliyofundishwa kwenye seti za data zinazozalishwa kupitia kuuliza badala ya tafsiri huzalisha hadithi sawa au zenye uhusiano zaidi na kuonyesha ubunifu zaidi, lakini hufanya vibaya katika suala la kujumlisha kwa data isiyoonekana. Mbali na uwezekano wa maombi ya elimu ya uzalishaji wa hadithi za kiotomatiki, mbinu yetu ina uwezekano wa kutumika kama msingi wa mifano ya lugha ya chini ya rasilimali yenye ufanisi zaidi.

## 1 Utangulizi

Katika miaka ya hivi karibuni, mifano ya lugha ya Transformer iliyofunzwa awali imetumika kama msingi wa mifumo ya NLP kwa uzalishaji wa maandishi, uelewa na muhtasari, na uchimbaji wa habari (Razumovskaia et al., 2024). Hata hivyo, maendeleo mengi yamejikita kwenye lugha zenye rasilimali nyingi (HRLs) kama vile Kiingereza na Kifaransa, na kuacha lugha zenye rasilimali chache (LRLs) na lugha za Afrika hasa zikiwakilishwa kwa kiasi kidogo katika maendeleo ya Mifumo ya Lugha (LMs). Baadhi ya lugha hizi, licha ya kuwa na mamilioni ya wasemaji, hazina takwimu za kutosha mtandaoni ili kufundisha LMs imara au kuendeleza na kusambaza mifumo ambayo inaweza kuwahudumia wasemaji wao. Ingawa juhudi nyingi zimefanywa kutengeneza LMs, ukosefu wa seti za data zinazofaa unabaki kuwa changamoto kubwa. Kwa kujibu, utafiti wa hivi karibuni umelenga kuunda seti za data kwa lugha za Kiafrika, ama kwa njia ya maelezo ya mikono au kwa njia ya uzalishaji wa data za sintetiki (Adelani et al., 2023; Tonja et al., 2024; Adelani et al., 2025).

Matumizi ya data ya sintetiki yameonyeshwa kuwa muhimu kwa mafunzo ya LM katika mazingira yenye rasilimali chache. Liu et al. (2024) wanashikilia kuwa data za sintetiki hushughulikia upungufu wa data, kuruhusu mifano kujumlisha vizuri wakati data za sintetiki za ubora wa juu husaidia kuepuka upendeleo. Gunasekar et al. (2023) pia inaonyesha kuwa seti za data zilizotengenezwa na ubora wa juu zinaweza kuboresha kujifunza kwa mfano. Kazi yetu imechochewa na TinyStories (Eldan na Li, 2023) ambayo hutumia data za kisasa zinazojumuisha hadithi fupi kwa kutumia lugha rahisi kufundisha mifano midogo ya lugha. Kazi hiyo inaonyesha kwamba data sintetiki ya ubora wa juu inaweza kuwezesha mifano midogo kulingana utendaji wa mifano mikubwa kwa kuzingatia maudhui thabiti na mbalimbali.

Lengo la makala hii ni kuchunguza iwapo mbinu sawa inaweza kutumika kuzalisha hadithi sintetiki zenye ubora wa juu katika lugha zenye rasilimali chache, ambazo zinaweza kutumika kufundisha mifano midogo lakini yenye uwezo wa lugha. Tunafundisha mifano sita inayotegemea usanifu wa GPT-2 kutoka mwanzo kwa ajili ya isiZulu na Yoruba, tukitumia seti za data sintetiki za ukubwa tofauti na mbinu za kuzalisha hadithi za watoto. Tunatathmini utendaji wa mifano hii kwa kutumia uchambuzi wa kiwango na ubora ili kuchunguza kama LM zilizofunzwa kwenye data sintetiki ya LRL zinaweza kuzalisha hadithi zenye mshikamano na ufasaha. Tunalinganisha utendaji wa miundo iliyozoezwa kwenye hadithi zilizotafsiriwa na ule wa miundo iliyozoezwa kwenye hadithi zilizozalishwa kwa kutumia kichochezi kutoka kwa mfano wa lugha nyingi.

## 2 Kazi Zinazohusiana

Kutunga hadithi na LLM kumethibitika kuwa mfikio mzuri wa kutokeza maandishi yenye kushikamana na kuvutia. TinyStories (Eldan na Li, 2023) ilionyesha kwamba hata mifano ya kiwango cha chini inaweza kuzalisha hadithi fupi zinazoeleweka, ikitoa mbinu yenye matumaini ya kufundisha mifano ya uzalishaji wa hadithi yenye ufanisi na rasilimali ndogo za kompyuta. Matokeo haya yanatoa njia yenye matumaini ya kukuza mifano kwa lugha zenye rasilimali chache (LRL) katika mazingira ambayo pia mara nyingi hupungukiwa na miundombinu inayohitajika kwa mafunzo makubwa ya awali.

Razumovskaia et al. (2024) walichunguza uzalishaji wa hadithi katika lugha mbalimbali kwa kuzalisha hadithi katika lugha nyingi kutoka mpango mmoja katika Kiingereza. Kazi hii inakamilisha matokeo ya Eldan na Li (2023), ikivuta umakini kwa uwezo wa LLMs katika lugha mbalimbali, ambayo ni muhimu kwa lugha za Afrika zinazokosa data nyingi. Tafiti hizi mbili zinasisitiza umuhimu wa kujenga LLM zinazoweza kuunda hadithi thabiti katika mazingira yenye rasilimali chache, jambo ambalo ni changamoto kubwa kwa lugha za Afrika. Katika mbinu tofauti, mfumo wa GROVE (Wen et al., 2023) hutumia Retrieval-Augmented Generation (RAGs) ili kuboresha uhusiano na utata wa hadithi. Mbinu hii inasisitiza zaidi umuhimu wa habari za ziada (iwe kupitia mipango kati ya lugha au utafutaji wa ushahidi) ili kuboresha ubora wa hadithi. Njia zote mbili zinaonyesha kuwa kutumia habari za nje kunaweza kuboresha uwezo wa kuzalisha kwa LLMs.

Katika utafiti wetu, tunajenga juu ya mawazo haya kwa kutumia mbinu mbili kwa ajili ya uzalishaji wa data bandia: tafsiri ya hadithi zilizopo katika isiZulu na Yoruba kwa kutumia mfano wa tafsiri ya lugha nyingi, na moja kwa moja kuchochea mfano wa lugha nyingi kuzalisha hadithi katika lugha zote mbili lengo, ili kujenga LMs ambayo inaweza kuzalisha hadithi katika isiZulu na Yoruba.

## 3 Mbinu

## 3.1 Uzalishaji wa Seti ya Data

Tunafuata mbinu mbili za kuzalisha seti za data za sintetiki: tafsiri ya mashine ya hadithi za Kiingereza hadi katika lugha lengwa, na kuamsha mfano wa lugha ya lugha nyingi kuzalisha hadithi katika lugha lengwa.

Tunatumia seti ya data ya TinyStories (Eldan and Li, 2023) kama chanzo cha hadithi za Kiingereza zitakazotafsiriwa. Seti hii ya data inajumuisha hadithi zilizotengenezwa kwa kuagiza GPT-3.5 na GPT-4. Maingizo yalichagua maneno muhimu yasiyopangwa kutoka kwa seti ya nomino 3,000, vitenzi, na vivumishi ili kuzalisha hadithi zinazolenga watoto wenye umri wa miaka 3 hadi 5. Seti ya data ina takriban hadithi milioni 2 za kipekee, lakini kwa madhumuni ya utafiti huu, thumni moja (250,000) ya hadithi hizi ilitumika. Hadithi hizo zilitafsiriwa kutoka lugha ya Kiingereza kwenda lugha ya isiZulu na lugha ya Yoruba kwa kutumia mfumo wa kisasa wa Seamless Massively Multilingual and Multimodal Machine Translation (Seamless M4T-V2) model version 2 (Communication et al., 2023).

Kwa njia ya pili ya uzalishaji wa data tulitumia AfroLlama, mfano wa uzalishaji wa maandishi ya lugha nyingi uliotengenezwa na Jacaranda Health, ambao uliboreshwa kutoka kwa Llama 3 ya Meta AI, ili kuzalisha hadithi za bandia moja kwa moja katika isiZulu na Yoruba. Ili kuzalisha hadithi, tuliunda maelekezo yanayotofautiana katika maudhui lakini yenye muundo unaoendana katika lugha za lengo zinazolenga kuongoza mtindo wa kuzalisha hadithi za watoto. Mifano ya vidokezo inaonyeshwa kwenye Jedwali 1. Tulizalisha hadithi fupi 10,000 tofauti kuhusu wahusika mbalimbali, zikiwa na mwanzo, katikati na mwisho wazi.

Sote pamoja tulitengeneza seti sita za data sintetiki:

isiZulu na Yoruba Kubwa: Hadithi 250,000 kutoka seti ya data ya TinyStories, iliyotafsiriwa kwa isiZulu na Yoruba.

IsiZulu na Yoruba Mini: Hadithi 10,000 zilizochukuliwa kutoka seti ya awali ya 250,000 TinyStories, zilizotafsiriwa katika isiZulu na Yoruba.

isiZulu na Yoruba Kidokezo: Hadithi 10,000 zilizotengenezwa kwa kuwapa Afro Llama kidokezo cha kutengeneza hadithi kwa lugha za isiZulu na Yoruba.

Tuligawanya kila moja ya data hizi katika seti za mafunzo (70%), uthibitishaji (20%) na tathmini (10%).

## 3.2 Uanzishaji wa Mfano na Kujifunza kwa Awali

Kwa modeli zilizofunzwa katika utafiti huu, tulianzisha uzani kwa nasibu, ikimaanisha kuwa hakuna uzani wa modeli iliyofunzwa awali uliotumika wakati wa mchakato wa mafunzo. Tulifundisha mifano kabisa kwenye seti za data sintetiki zilizotengenezwa kutoka kwa korasi yetu, bila kutumia korasi za nje au mafunzo ya awali ya lugha nyingi. Ingawa mbinu hii inaruhusu uchunguzi wa utendaji wa muundo unaotegemea tu data ya sintetiki, ukosefu wa mfichuo wa lugha ya ulimwengu halisi unaweza kupunguza uwezo wa miundo kujumlisha kwa ufanisi kwa data isiyoonekana. Kufunza kutoka mwanzo kwa kutumia data ya sintetiki kunaweza kusababisha upendeleo tofauti na ule unaonekana katika mifano iliyopewa mafunzo ya awali kwa kutumia data ya ulimwengu halisi. Motisha yetu ilikuwa kutenga athari za seti yetu ya data ya sanisia na kuepuka athari zinazoweza kutokea za uhamishaji kutoka korasi za nje.

p03-01.png

Jedwali 1: Vidokezo vya kutengeneza hadithi kwa lugha ya Yobura (1 & 2) na Zulu (3 & 4)

## 3.3 Uchakataji wa Awali & Mafunzo ya Model

Tulifunza mifano sita maalum ya lugha, moja kwa kila seti ya data sintetiki iliyozalishwa. Maandishi yaligawanywa kwa kutumia Byte-Level Byte-Pair Encoding (BPE) (Wang et al., 2020) kwa isiZulu na SentencePiece BPE (Kudo na Richardson, 2018) kwa Yoruba. Jedwali 2 linaonyesha idadi ya vitengo (tokens) katika kila moja ya data seti hizo.

Tunafunza mifumo ya uundaji wa hadithi kwa kutumia muundo wa GPT-2 (Generative Pre-trained Transformer 2), ambao ni mfumo wa lugha wa autoregressive unaotegemea Transformer (Radford et al., 2019). Katika kiini chake kuna kizuizi cha dekoda ya Transformer kilichoanzishwa na (Vaswani et al., 2017), ambacho hutumia mbinu za uangalifu-jikita kuchakata data mfuatano. Utendaji wetu ni msingi wa mfano wa nanoGPT wa Andrej Kaparthy. Mifumo yetu ni midogo kuliko toleo la "ndogo" la GPT-2, ikiwa na vipimo vilivyotajwa kwenye Jedwali 3. Ukubwa wa mfumo ni vigezo 30.59M kwa mifumo ya isiZulu na vigezo 29.20M kwa mifumo ya Yoruba. Ukubwa wa mfano ulichaguliwa kwa uwiano wa ukubwa wa data ya mafunzo inayopatikana, huku ikiruhusu uwezekano wa hesabu katika mazingira ya chini ya rasilimali. Lengo ni kuonyesha kuwa na mfumo mdogo zaidi, hadithi zenye msimamo na mwendelezo bado zinaweza kuundwa katika lugha yenye rasilimali ndogo.

## 3.4 Kutengeneza Hadithi kutoka kwa Mifano Iliyofundishwa

Tunatumia mifano iliyofundishwa kwenye data zetu za isiZulu na Yoruba kuunda hadithi mpya. Tunathibitisha mifano kwa kutathmini ubora wa hadithi zilizoundwa. Baadhi ya tathmini pia hutumia seti za data za tathmini zilizotengwa kutoka kwenye seti za data asilia zilizozalishwa kwa tafsiri au kwa kutoa maelekezo. Tunatengeneza hadithi 1,000 kutoka kwenye kila moja ya mifano ili kuhakikisha kuna data ya kutosha kutathmini utendaji wa mifano kulingana na vipimo vya utathmini vilivyochaguliwa. Ili kuunda hadithi, tunauliza mfano kwa kutumia alama ya kuanza na kuchagua hadithi kwa kutumia thamani za vigezo vikuu vilivyotajwa kwenye Jedwali 4. Tunaweka vigezo hivi vya juu ili kuhakikisha uwiano kati ya utofauti na mshikamano katika hadithi zinazozalishwa. Idadi ya juu ya alama za 512 ni sawa na urefu wa muktadha wa mfano wakati wa mafunzo. Jotoridi ya 0.7 hutumika ili kuhakikisha utofauti katika vizazi vya mfano, huku sampuli ya juu-k ikiwa na k=50 inapunguza idadi ya maneno yanayowezekana ya baadaye ambayo mfano unaweza kusampuli ili kudumisha mshikamano.

## 3.5 Vipimo vya Tathmini

Ili kutathmini ubora wa hadithi za sampuli tulizozalisha na utendaji wa mifano yetu, tunatumia vipimo kadhaa vya tathmini:

1. Perplexity ni kipimo kilichosanifishwa cha uwezekano wa maandishi yaliyopimwa na mfano:

p03-02.png

ambayo inapandisha kipeo wastani wa Uwezekano Hasi wa Logarithimu, ambapo N ni idadi ya vipashio msingi katika seti ya tathmini na w<sub>1</sub>, w<sub>2</sub>, · · · , w<sub>N</sub> ni vipashio msingi.

p04-01.png

Jedwali 2: Ukubwa wa seti za data (idadi ya vipashio msingi) kwa seti za data sintetiki zilizozalishwa

p04-02.png

Jedwali la 3: Vigezo vya juu vya usanifu wa Transformer

p04-03.png

Jedwali 4: Vigezo vya Uzalishaji wa Hadithi

2. Utofauti Tunazingatia vipimo viwili. Utofauti wa Kisamiati, unaojulikana pia kama Uwiano wa Aina-Tokeni (TTR), hupima aina mbalimbali za msamiati uliotumika katika hadithi zilizozalishwa:

p04-04.png

Ufanano wa Kisemantiki hupima jinsi hadithi zilizotengenezwa zinavyotofautiana kutoka kwa kila moja kwa suala la maana, jambo ambalo linatusaidia kuelewa ikiwa mfano wetu ni mbunifu katika kutengeneza hadithi za kipekee:

p04-05.png

ambapo A na B ni upachikaji wa sentensi za hadithi mbili tofauti, na ||A|| na ||B|| ni ukubwa wake husika. Tunahesabu alama ya mfanano wa semantiki kwa kufanya ulinganifu wa jozi kati ya hadithi zote ndani ya kila seti iliyotengenezwa na seti ya tathmini, kwa wastani wa alama za mfanano wa cosine.

3. Tathmini ya ubora kwa kutumia Gemini Tunafuata mbinu ya Eldan na Li (2023), ambayo ilimwagiza GPT-4 kutoa alama kwa hadithi zilizotengenezwa. Tunamwagiza Gemini 1.5 Pro, LLM iliyotengenezwa na Google, kutoa alama kwa hadithi zilizozalishwa na seti ya marejeleo ya tathmini kutoka kwa kila moja ya mifano sita kulingana na Sarufi, Uwiano, Plot, na Ubunifu. Kila moja kati ya makundi hayo hupewa alama kati ya 10 na alama ya jumla pia hutolewa. Maagizo yaliyotumika kwa tathmini hii yanaonyeshwa kwenye Jedwali 5.

p04-patch01.png

Jedwali la 5: Kidokezo cha Kutathmini Hadithi

p04-06.png

Jedwali 6: Hasara za Mafunzo na Uthibitishaji kwa Mifumo

## 4 Matokeo na Mjadala

Tunarejelea mifano sita iliyofundishwa kama ifuatavyo:

IsiZulu na Yoruba Plus Models: Hii inahusu mifano mafunzo juu ya isiZulu kubwa na Yoruba kubwa dataset.

Mifano ya isiZulu na Yoruba Lite: Hii inarejelea mifano iliyopimwa kwenye seti za data za isiZulu Mini na Yoruba Mini.

IsiZulu na Yoruba Guide Models: Hii inahusu mifano mafunzo juu ya isiZulu Prompt na Yoruba Prompt dataset.

Tarehe 6 inaonyesha kwamba kila mmoja wa wale violezo sita waliohitimu baada ya kuzoezwa kwa vipindi 20.

## 4.1 Tathmini ya Mfano

Matokeo ya tathmini ya modeli, kwa kutumia Perplexity na Alama za Utofauti (Uwiano wa Tokeni-Aina na Ufanano wa Kisemantiki) yametolewa katika Jedwali 7.

p05-01.png

Jedwali 7: Perplexity, Uwiano wa Aina-Token, na Ufanano wa Semantiki kwa Hadithi Zilizozalishwa & Seti za Data za Tathmini

Tunakokotoa perplexity ya kila seti ya hadithi zilizozalishwa kwa kutumia modeli iliyotumika kuzalisha seti husika ya hadithi. Ulinganisho unafunua ufahamu kadhaa muhimu. YorubaPlus ina utata wa chini zaidi wa 5.92 wa kutengeneza hadithi, ikionyesha kuwa ina ujasiri na usahihi zaidi katika kutengeneza hadithi zinazofaa ikilinganishwa na mifano mingine. Hii inatofautiana na isiZuluPlus, ambayo ina utata wa juu wa 34.37, ikionyesha kuwa isiZuluPlus inapata shida zaidi katika kutengeneza hadithi zinazofaa na sahihi.

Zaidi ya hayo, tunahesabu perplexity ya seti za tathmini Kubwa kwa kila lugha katika kila moja ya mifano. Hii inaruhusu kulinganisha matokeo haya ya perplexity kati ya mifano; perplexity ndogo inaonyesha ujumlishaji bora. Katika seti za tathmini, YorubaPlus bado hufanya vizuri na perplexity ya 7.47, wakati isiZuluPlus ina perplexity ya 15.82, ambayo ni bora lakini bado ni ya juu kuliko YorubaPlus, ikionyesha kwamba mfano wa Yoruba unajumlisha kwa ufanisi zaidi.

Vilevile, isiZuluLite ina perplexity ya juu ya 40.83 kwa kuzalisha hadithi, ikionyesha kuwa haina uhakika wa kutosha katika kuzalisha maandishi yenye mwelekeo ikilinganishwa na YorubaLite, ambayo ina perplexity ya 7.43. YorubaLite hufanya vizuri zaidi katika uzalishaji na tathmini, na perplexities ya 7.43 na 7.13, kwa mtiririko huo, ikipendekeza ujumlisho bora na uzalishaji sahihi zaidi.

Wakati wa kuchambua mifano iliyofundishwa kwa kutumia seti za data zilizotengenezwa kupitia uagizaji, isiZuluGuide ina perplexity ya 15.98 kwa kuzalisha hadithi, ambayo ni chini ya ile ya isiZuluLite lakini bado ni juu kwa kiwango fulani. Hata hivyo, isiZuluGuide inaonyesha perplexity ya juu zaidi ya 154.05 kwenye seti za tathmini, ikionyesha kuwa ingawa inazalisha hadithi nzuri kwa kiasi zinazolingana na data zoezi, inashindwa kujumlisha kwa data ambayo haijaonekana. Kumbuka kuwa kutofautiana huku kunatokana na chanzo tofauti cha data zoezi (ambapo mifano ya Lite na Plus ina chanzo sawa cha data zoezi, ikitumia tu ukubwa tofauti wa data).

Kwa YorubaGuide, perplexity ya kuzalisha hadithi ni 14.42, ambayo ni juu kuliko YorubaLite (7.43) lakini chini kuliko isiZuluGuide. Hata hivyo, tathmini ya perplexity kwa ajili ya YorubaGuide ni 275.62, ambayo ni ya juu zaidi kuliko 7.13 ya YorubaLite, kupendekeza kwamba YorubaGuide ina changamoto kubwa katika generalization.

TTR hii (Uwiano wa Aina na Alama) iko katika masafa ya sifuri na moja, ambapo thamani ya juu ya TTR inaonyesha matumizi ya msamiati wenye utofauti zaidi. Ulinganisho wa matokeo ya TTR unaonyesha mwelekeo kadhaa kulingana na ukubwa wa data ya mafunzo na aina ya dataset. IsiZuluLite ina TTR ya juu ya 0.0743 ikilinganishwa na isiZuluPlus' 0.0653, ikipendekeza kwamba mifano iliyofundishwa kwenye seti ndogo za data inaweza kuonyesha utofauti wa maneno zaidi, na athari hii ni kubwa zaidi katika isiZulu kuliko katika Yoruba.

Wakati wa kulinganisha mifano iliyofundishwa kwenye seti za data zilizochochewa dhidi ya zilizotafsiriwa, isiZuluGuide inaonyesha TTR ya chini ya 0.0545, ikionyesha utofauti mdogo wa msamiati kuliko isiZuluLite (0.0743) na isiZuluPlus (0.0653). Kinyume chake, modeli zilizofunzwa kwenye seti za data za Kiyoruba zilizozalishwa kupitia uongozaji (YorubaGuide: 0.0208) zinaonyesha utofauti zaidi wa kileksika kuliko modeli zilizofunzwa kwenye seti za data zilizotafsiriwa (YorubaLite: 0.0181, YorubaPlus: 0.0158). Zaidi ya hayo, seti za tathmini zinaonyesha mara kwa mara alama za TTR za juu kuliko hadithi zilizotengenezwa, ikionyesha kuwa data za tathmini zina istilahi nyingi zaidi. Kwa mfano, TTR ya seti ya tathmini ya isiZuluLite ni 0.1202 ikilinganishwa na TTR ya hadithi zilizozalishwa ya 0.0743. Hii inapendekeza kuwa ingawa mifano inashika aina fulani za tokeni, hadithi zilizotengenezwa bado hazina utajiri wa istilahi unaonekana kwenye seti za tathmini, ikionyesha vikwazo katika utofauti wa istilahi wakati wa kutengeneza hadithi.

Matokeo ya ulinganifu wa semantiki ni kati ya sifuri na moja, na matokeo karibu na sifuri yanaonyesha hakuna ulinganifu kati ya hadithi, na matokeo karibu na moja yanaonyesha ulinganifu mkubwa. Ulinganisho wa alama za mfanano wa maana unaangazia athari ya ukubwa wa data ya mafunzo na aina ya seti ya data. Mifano iliyofunzwa kwenye seti kubwa za data (hadithi 250,000) huwa na alama za chini za ufanano wa semantiki ikilinganishwa na ile iliyofunzwa kwenye seti ndogo za data (hadithi 10,000) kwa hadithi zilizotengenezwa. Kwa mfano, isiZuluPlus inapata alama ya 0.6549, wakati isiZuluLite inapata 0.7044, ikipendekeza kuwa seti kubwa za data husababisha hadithi zinazofanana kidogo katika isiZulu. Hata hivyo, mwelekeo huu hauko wazi kiasi hicho katika mifano ya Kiyoruba, ambapo YorubaLite inapata alama ya 0.7567 na YorubaPlus 0.7505, ikionyesha kuwa ukubwa wa data set una athari ndogo zaidi kwenye mfanano wa hadithi zilizotengenezwa kwa Kiyoruba.

Mifano iliyofundishwa kwenye seti za data zilizozalishwa kwa mwongozo (isiZuluGuide: 0.7453, YorubaGuide: 0.7451) inaonyesha alama za ulinganifu wa semantiki thabiti zaidi ikilinganishwa na zile zilizofundishwa kwenye seti za data zilizotafsiriwa, kama isiZuluLite (0.7044), ikipendekeza kuwa mifano iliyofundishwa kwenye seti za data zilizozalishwa kupitia mwongozo husababisha uzalishaji wa hadithi thabiti zaidi. Wakati wa kulinganisha hadithi zilizozalishwa na seti za tathmini, seti za data za tathmini mara kwa mara huonyesha alama za ulinganifu wa juu. Kwa mfano, hadithi zilizozalishwa na isiZuluPlus zina alama ya 0.6549, wakati seti ya tathmini ina alama ya 0.7603. Mtindo huu unaonekana katika mifano yote, na mifano ya isiZulu inaonyesha pengo kubwa kati ya hadithi zilizozalishwa na seti ya tathmini, ikionyesha utofauti zaidi katika hadithi zilizozalishwa ikilinganishwa na seti ya data ya tathmini. Kumbuka kwamba hapa tunatumia seti za tathmini zinazolingana na kila moja ya mifano, ambayo inaelezea kwa nini matokeo ya mifano ya Plus na Lite yanakaribiana sana, na matokeo ya Guide yakitofautiana.

Kwa Tathmini ya Ubora, tunapata alama za kikundi kidogo cha hadithi 200 zilizozalishwa kutoka kwa kila modeli na hadithi 200 kutoka seti zetu za data za tathmini (ambazo zilizalishwa kupitia tafsiri au uongozaji). Gemini 1.5 Pro inahamasishwa kutoa alama ya 10 kwa kila moja ya makundi yafuatayo: Sarufi, Ufanano, Mchoro na Ubunifu. Jedwali 8 linaonyesha wastani wa alama kwa kila moja ya makundi hayo.

Wakati wa kulinganisha mifano iliyofundishwa kwa hadithi 250,000 (isiZuluPlus na YorubaPlus) na ile iliyofundishwa kwa hadithi 10,000 (isiZuluLite na YorubaLite), athari ya ukubwa wa seti ya data ni dhahiri. Seti kubwa za data husababisha utendaji bora katika sarufi na mshikamano, kama inavyoonekana na YorubaPlus kupata alama ya 7.196 katika sarufi ikilinganishwa na 6.865 ya YorubaLite, na isiZuluPlus kupata alama ya 5.120 katika mshikamano ikilinganishwa na 3.475 ya isiZuluLite. Hata hivyo, hakuna tofauti kubwa zinazozingatiwa katika alama za ubunifu na mchoro, ikionyesha kuwa vipengele hivi vinategemea zaidi asili ya hadithi kuliko ukubwa wa seti ya data. Mifano iliyofundishwa kwenye seti za data zilizotengenezwa kupitia uagizaji, kama vile isiZuluGuide na YorubaGuide, hufanya vizuri zaidi kuliko wenzao waliojitengeneza kupitia tafsiri (isiZuluLite na YorubaLite) katika sarufi na ubunifu, ambapo isiZuluGuide ilipata alama ya 6.830 katika sarufi na 5.490 katika ubunifu ikilinganishwa na 4.615 na 3.955 za isiZuluLite. Vilevile, YorubaGuide inaboresha ubunifu kwa alama ya 5.890 ikilinganishwa na 4.910 kwa YorubaLite, ikionyesha kuwa uagizaji unaweza kuongeza utofauti katika data ya mafunzo. Wakati wa kulinganisha hadithi zilizozalishwa na seti za tathmini, seti za tathmini zimepata alama kubwa zaidi katika kategoria zote, ikionyesha kuwa ingawa mifumo inashika vipengele fulani vya ubora, inashindwa kufanana kabisa na utata wa hadithi asilia zilizozalishwa kupitia tafsiri na uagizaji. Kwa mfano, seti ya tathmini ya isiZuluPlus ilipata alama 8.650 katika sarufi, zaidi ya alama ya hadithi iliyozalishwa ya 6.440, na seti ya tathmini ya YorubaLite ilipata alama 5.775 kwa ubunifu ikilinganishwa na 3.955 kwa hadithi zilizozalishwa.

## 4.2 Mifano ya Uzalishaji

Picha 1 inaonyesha mifano miwili ya hadithi zilizotengenezwa, moja kutoka kwa mfumo wa YorubaPlus na nyingine kutoka kwa mfumo wa isiZuluGuide, pamoja na tafsiri zake kwa Kiingereza.

## 4.3 Mjadala

Kwa ujumla, katika mifano sita, tunaona tofauti katika utendaji wa mifano kati ya isiZulu na mifano ya Yoruba, kama vile kati ya mifano iliyofundishwa kwenye seti za data zilizozalishwa kupitia kuuliza dhidi ya tafsiri.

YorubaPlus daima inaonyesha alama za chini za kushangaza, ikionyesha uhusiano bora na ujumla, kwa kuzalisha hadithi na kwa seti za tathmini. Kinyume chake, isiZuluPlus na miundo iliyofunzwa kwa kutumia mbinu za kuchochea (isiZuluGuide, YorubaGuide) huonyesha utata wa juu zaidi, hasa wakati wa tathmini, ikionyesha kwamba inakabiliwa na changamoto ya ujumlishaji kwa data isiyoonekana. Hilo linaonyesha kwamba ingawa seti za data zinazotokana na kichocheo huenda zikasaidia kutokeza hadithi zenye kushikamana zaidi wakati wa mafunzo, si lazima ziboreshe uwezo wa kiolezo wa kujumlisha kwa ujumla data zisizoonekana. Hata hivyo, ukubwa mdogo wa seti za mafunzo zilizotengenezwa na prompt ni kigezo cha kuchanganya kinachowezekana hapa. Mifano iliyofundishwa kwenye seti za data kubwa (YorubaPlus na isiZuluPlus), huwa na ujenamuzi bora zaidi, kama inavyoonekana kwa perplexity zao za chini za tathmini.

Miundo iliyofunzwa kwenye seti ndogo za data huwa na utofauti wa kileksika wa juu zaidi kuliko ile iliyofunzwa kwenye seti kubwa za data, kama inavyoonyeshwa na alama za juu za TTR na ufanano wa semantiki. Mifano iliyofundishwa kwenye seti ndogo za data inaweza kuzalisha hadithi zenye msamiati uliobadilika zaidi, lakini itasababisha hadithi zilizozalishwa zenye mfanano mkubwa kati yao. Hii inaonekana zaidi katika mifano ya isiZulu ikilinganishwa na ile ya mifano ya Yoruba, ambayo inapendekeza kwamba ukubwa wa seti ya data una athari kwenye vipengele katika lugha hizi.

## Habari - YorubaPlus

Ìgbà kan wà tí e̱ye̱ kékeré kan wà tí orúko̱ rè̱ ń jé̱ Tweety. Tweety fé̱ràn láti máa fò lo̱ sókè lójú ò̱run, kó sì máa bá àwo̱n ò̱ré̱ ré̱ ṣeré. Ló̱jó̱ kan, nígbà tí Tweety ń fò lo̱, ó rí adágún omi kan tó lé̱wà ní òdìkejì adágún náà. Ó fé̱ sún mó̱ o̱n, àmó̱ ó ga jù fún un. Tweety so̱ pé: "Mo lè ràn é̱ló̱wó̱". Tweety àti Tweety jo̱ gbé e̱ye̱ kékeré náà kúrò nínú adágún náà. Lé̱yìn tí e̱ye̱ kékeré náà ti fò lo̱, Tweety so̱ pé: "O ṣeun fún ìrànló̱wó̱ re̱, Tweety kékeré. Inú mi dùn pé o ràn mí ló̱wó̱". Láti o̱jó̱ ye̱n ni Tweety àti Tweety ti di ò̱ré̱ tímó̱tímó̱, tí wó̱n sì máa ń jo̱ máa ṣeré lójoojúmó̱.

## Habari - isiZuluGuide

Kwesinye isikhathi, kwakukhona umfana ogama lakhe lingu Liam owayehlala edolobhaneni elincane. Wayenobungani obukhulu nomndeni wakhe nabangane bakhe, kodwa wayezizwa eyedwa kancane. Ngelinye ilanga, uLiam wahlangana nentombazane egama layo lingu Zinhle. Njengoba bengazi omunye nomunye, baqala ukuba ngabangane bokuphila okujabulisayo ndawonye. Bahamba baya ohambweni ndawonye, babelana ngamabali nezindaba, futhi benza izinkumbulo eziningi ezimnandi. Ekugcineni, ubungani babo babuthuthukiswa ngaphezu kokuba ngabangani, futhi bobabili babazi ukuthi bazohlale bekhona komunye nomunye.

## Tafsiri ya Kiingereza - YorubaPlus

Kulikuwa na ndege mdogo ambaye alitwa Tweety. Tweety alipenda kuruka angani, na siku moja alipokuwa akiruka, aligundua bwawa zuri upande mwingine wa ziwa. Alitaka kukaribia, lakini ilikuwa juu sana kwake. Tweety alisema, "Naweza kukusaidia." Tweety na ndege mdogo pamoja walimsaidia ndege mdogo kutoka kwenye bwawa. Baada ya yule ndege mdogo kuruka zake, Tweety alisema, "Asante kwa msaada wako, Tweety mdogo. Nafurahi kwamba ulinisaidia." Tangu siku hiyo, Tweety na ndege mdogo wakawa marafiki wa karibu na kucheza pamoja kila siku.

## Tafsiri ya Kiingereza - isiZuluGuide

Mara moja, kulikuwa na mwanamwana aliyewitwa Liam ambaye alikuishi katika mji mdogo. Alikuwa na urafiki mkubwa pamoja na familia yake na marafiki wake, lakini alihisi upweke kidogo. Siku moja, Liam alikutana na msichana aitwaye Zinhle. Walipojuana, walianza kuwa marafiki na kushiriki pamoja mambo ya kusisimua. Walikwenda katika safari, kushiriki hadithi, na kuundwa kumbukumbu nyingi za ajabu. Hatimaye, urafiki wao ulikua zaidi ya kuwa marafiki tu, na wote wawili walijua kwamba wangekuwa hapo kila wakati kwa kila mmoja.

Picha 1: Mifano ya hadithi zilizotengenezwa na tafsiri zao kwa Kiingereza kutoka YorubaPlus na isiZuluGuide

p08-01.png

Jedwali 8: Alama za Wastani za Mifumo ya isiZulu na Yoruba na Seti za Takwimu za Uthibitishaji

Mifano iliyofundishwa kwenye data zilizotengenezwa kupitia uagizaji hupendekeza alama za ufanano wa maana na TTR zinazolingana na zile zilizofundishwa kwenye data zilizotengenezwa kupitia tafsiri. Mifano ya isiZulu huzalisha matokeo ya kudumu kutoka kwa seti za data zinazotegemea maagizo ikilinganishwa na seti za data zinazotegemea tafsiri.

Kwa suala la tathmini ya ubora, matokeo yanaashiria kuwa mifano iliyofundishwa kwenye data zilizotengenezwa kupitia uagizaji kwa ujumla hufanya vizuri zaidi katika ubunifu ikilinganishwa na mifano iliyofundishwa kwenye data zilizotafsiriwa. Hii inathibitisha zaidi dhana kwamba mifano inayofundishwa kwenye hadithi zilizotengenezwa kupitia uagizaji inaweza kuwa bora zaidi katika kushika vipengele vya mawazo katika mchakato wa kutengeneza hadithi.

Mifano iliyofundishwa kwenye data kubwa huwa na uwezo bora zaidi kwa upande wa sarufi na mshikamano wa hadithi zilizotengenezwa. Hii inamaanisha kuwa mifano inaweza kuhitaji kufundishwa kwenye data kubwa zaidi ili kuweza kushika vipengele vya lugha za Kiafrika. Hata hivyo, alama katika makundi ya ubunifu na mchoro hazihisi sana ukubwa wa data, ikionyesha kuwa mafunzo kwenye data ya sintetiki kubwa huenda isitoshe kuongeza ubunifu na mchoro wa mchakato wa utengenezaji. Tathmini ya ubora wa Gemini inathibitisha kuwa ingawa mifano yetu inaweza kutengeneza hadithi zinazofanya vizuri kwa upande wa sarufi na mshikamano, inapigana na changamoto katika kutoa hadithi zenye ubunifu na mchoro thabiti.

Histogrami za usambazaji wa alama za Gemini kwa kila katika kila moja ya hadithi zilizotengenezwa na mfumo na hadithi za seti ya data ya tathmini zimetolewa katika Kiambatisho A.

## 5 Hitimisho

Kazi hii ilichunguza uwezekano wa kufunza mifano kwa ajili ya uundaji wa hadithi katika lugha za Afrika zenye rasilimali chini kwa kutumia data ya sintetiki. Matokeo yanaonyesha kuwa inawezekana kufunza mifano inayoweza kuunda hadithi zenye sarufi sahihi na muunganiko, jambo linalotabiriki hasa ikizingatiwa ukubwa mdogo wa data ya mafunzo. Mifano iliyofunzwa kwa hadithi zilizoundwa kwa kuuliza mfano mkubwa wa lugha nyingi uliozoeleka ulionyesha nguvu maalum kwa upande wa ubora wa matokeo yaliyotengenezwa, lakini ulionyesha ujenamuzi mdogo kuliko mifano iliyofunzwa kwa hadithi zilizotafsiriwa, ambazo zinaonyesha utofauti zaidi. Kwa ujumla, pamoja na kutoa data mpya za hadithi za watoto katika isiZulu na Yoruba, ambazo zinaweza kuwa na matumizi ya vitendo, kwa mfano katika programu za ufundishaji wa kusoma, matokeo yetu yanapendekeza kuwa mafunzo ya awali kwenye data seti za sintetiki zilizodhibitiwa zinaweza kuwa njia inayotabiriki kwa uchunguzi wa baadaye wa mafunzo ya awali ya mifano ya lugha zenye rasilimali chini ya matumizi ya jumla.

## Mapungufu

Mbinu yetu inategemea upatikanaji wa mifano ya tafsiri yenye ubora wa kutosha au LLMs za lugha nyingi kwa lugha zinazolengwa, ambazo hazipatikani kila wakati kwa lugha za Afrika zenye rasilimali chache. Hata hivyo, kwa ujumla violezo vya kutafsiri huhitaji data chache zaidi ya mazoezi ya lugha za kawaida za kilugha. Kuongeza vikwazo kizazi au filters ubora inaweza kusaidia kuboresha ubora wa data synthetic katika mazingira ya chini ya rasilimali. Seti kubwa zaidi za data za mafunzo sintetiki zingeweza kusababisha mifano ya ubora wa juu, hata hivyo utafiti ulifanyika ndani ya rasilimali chache za kikompyuta zilizopo. Pretraining mifano juu ya mchanganyiko wa data halisi na bandia ni uwezekano wa kusababisha mifano bora. Uboreshaji na kutathmini mifano kwenye seti za data za urekebishaji wa maelekezo utawezesha tathmini bora ya uwezo wa njia hii kupanuka zaidi ya uzalishaji wa hadithi.

## Shukrani

Catherine Essuman alipata usaidizi wa kifedha kutoka kwa mpango wa Shahada ya Uzamili ya Google DeepMind African Institute for Mathematical Sciences (AIMS) AI for Science. Kazi hii inatokana na utafiti ulioungwa mkono kwa sehemu na Taasisi ya Utafiti wa Taifa ya Afrika Kusini (Grant Number 151601).

## Maelezo

1 https://huggingface.co/datasets/roneneldan/TinyStories

2 https://huggingface.co/Jacaranda/AfroLlama_V1

3 https://github.com/karpathy/nanoGPT

## Marejeo

David Ifeoluwa Adelani, Marek Masiak, Israel Abebe Azime, Jesujoba Alabi, Atnafu Lambebo Tonja, Christine Mwase, Odunayo Ogundepo, Bonaventure F. P. Dossou, Akintunde Oladipo, Doreen Nixdorf, Chris Chinenye Emezue, Sana Al-azzawi, Blessing Sibanda, Davis David, Lolwethu Ndolela, Jonathan Mukiibi, Tunde Ajayi, Tatiana Moteu, Brian Odhiambo, and 46 others. 2023. MasakhaNEWS: News topic classification for African languages. In Proceedings of the 13th International Joint Conference on Natural Language Processing and the 3rd Conference of the Asia-Pacific Chapter of the Association for Computational Linguistics (Volume 1: Long Papers), pages 144–159, Nusa Dua, Bali. Association for Computational Linguistics.

David Ifeoluwa Adelani, Jessica Ojo, Israel Abebe Azime, Jian Yun Zhuang, Jesujoba Oluwadara Alabi, Xuanli He, Millicent Ochieng, Sara Hooker, Andiswa Bukula, En-Shiun Annie Lee, Chiamaka Ijeoma Chukwuneke, Happy Buzaaba, Blessing Kudzaishe Sibanda, Godson Koffi Kalipe, Jonathan Mukiibi, Salomon Kabongo Kabenamualu, Foutse Yuehgoh, Mmasibidi Setaka, Lolwethu Ndolela, and 8 others. 2025. IrokoBench: A new benchmark for African languages in the age of large language models. In Proceedings of the 2025 Conference of the Nations of the Americas Chapter of the Association for Computational Linguistics: Human Language Technologies (Volume 1: Long Papers), pages 2732–2757, Albuquerque, New Mexico. Association for Computational Linguistics.

Seamless Communication, Loïc Barrault, Yu-An Chung, Mariano Cora Meglioli, David Dale, Ning Dong, Paul-Ambroise Duquenne, Hady Elsahar, Hongyu Gong, Kevin Heffernan, John Hoffman, Christopher Klaiber, Pengwei Li, Daniel Licht, Jean Maillard, Alice Rakotoarison, Kaushik Ram Sadagopan, Guillaume Wenzek, Ethan Ye, and 49 others. 2023. Seamlessm4t: Massively multilingual & multimodal machine translation. Preprint, arXiv:2308.11596.

Ronen Eldan and Yuanzhi Li. 2023. Tinystories: How small can language models be and still speak coherent english? Preprint, arXiv:2305.07759.

Suriya Gunasekar, Yi Zhang, Jyoti Aneja, Caio César Teodoro Mendes, Allie Del Giorno, Sivakanth Gopi, Mojan Javaheripi, Piero Kauffmann, Gustavo de Rosa, Olli Saarikivi, Adil Salim, Shital Shah, Harkirat Singh Behl, Xin Wang, Sébastien Bubeck, Ronen Eldan, Adam Tauman Kalai, Yin Tat Lee, and Yuanzhi Li. 2023. Textbooks are all you need. Preprint, arXiv:2306.11644.

Taku Kudo and John Richardson. 2018. SentencePiece: A simple and language independent subword tokenizer and detokenizer for neural text processing. In Proceedings of the 2018 Conference on Empirical Methods in Natural Language Processing: System Demonstrations, pages 66–71, Brussels, Belgium. Association for Computational Linguistics.

Ruibo Liu, Jerry Wei, Fangyu Liu, Chenglei Si, Yanzhe Zhang, Jinmeng Rao, Steven Zheng, Daiyi Peng, Diyi Yang, Denny Zhou, and Andrew M. Dai. 2024. Best practices and lessons learned on synthetic data. In First Conference on Language Modeling.

Alec Radford, Jeff Wu, Rewon Child, David Luan, Dario Amodei, and Ilya Sutskever. 2019. Language models are unsupervised multitask learners.

Evgeniia Razumovskaia, Joshua Maynez, Annie Louis, Mirella Lapata, and Shashi Narayan. 2024. Little red riding hood goes around the globe: Crosslingual story planning and generation with large language models. In Proceedings of the 2024 Joint International Conference on Computational Linguistics, Language Resources and Evaluation (LREC-COLING 2024), pages 10616–10631, Torino, Italia. ELRA and ICCL.

Atnafu Lambebo Tonja, Bonaventure F. P. Dossou, Jessica Ojo, Jenalea Rajab, Fadel Thior, Eric Peter Wairagala, Anuoluwapo Aremu, Pelonomi Moiloa, Jade Abbott, Vukosi Marivate, and Benjamin Rosman. 2024. Inkubalm: A small language model for low-resource african languages. Preprint, arXiv:2408.17024.

Ashish Vaswani, Noam Shazeer, Niki Parmar, Jakob Uszkoreit, Llion Jones, Aidan N. Gomez, Łukasz Kaiser, and Illia Polosukhin. 2017. Attention is all you need. In Proceedings of the 31st International Conference on Neural Information Processing Systems, page 6000–6010.

Changhan Wang, Kyunghyun Cho, and Jiatao Gu. 2020. Neural machine translation with byte-level subwords. Proceedings of the AAAI Conference on Artificial Intelligence, 34(05):9154–9160.

Zhihua Wen, Zhiliang Tian, Wei Wu, Yuxin Yang, Yanqi Shi, Zhen Huang, and Dongsheng Li. 2023. GROVE: A retrieval-augmented complex story generation framework with a forest of evidence. In Findings of the Association for Computational Linguistics: EMNLP 2023, pages 3980–3998, Singapore. Association for Computational Linguistics.

## A Kiambatisho

p10-01.png

Kielelezo 2: Usambazaji wa Alama za Gemini kwa Vizazi vya Mfano wa isiZuluPlus

p10-02.png

Kielelezo 3: Usambazaji wa Alama za Gemini kwa Seti ya Tathmini ya isiZuluPlus

p10-03.png

Kielelezo 4: Usambazaji wa Matokeo ya Gemini kwa Vizazi vya Mfano wa YorubaPlus

p10-04.png

Kielelezo 5: Usambazaji wa Matokeo ya Gemini kwa Kikundi cha Tathmini cha YorubaPlus

p10-05.png

Kielelezo 6: Usambazaji wa Alama za Gemini kwa Vizazi vya Mfano wa isiZuluLite

p10-06.png

Kielelezo 7: Usambazaji wa Alama za Gemini kwa Seti ya Tathmini ya isiZuluLite

p10-07.png

Kielelezo 8: Usambazaji wa Matokeo ya Gemini kwa Vizazi vya Mfano wa YorubaLite

p10-08.png

Kielelezo 9: Usambazaji wa alama za Gemini kwa seti ya tathmini ya YorubaLite

p11-01.png

Kielelezo 10: Usambazaji wa Matokeo ya Gemini kwa Vizazi vya IsiZuluGuide Model

p11-02.png

Kielelezo 11: Usambazaji wa alama za Gemini kwa seti ya tathmini ya isiZuluGuide

p11-03.png

Picha 12: Usambazaji wa Alama za Gemini kwa Uzalishaji wa Modeli ya YorubaGuide

p11-04.png

Kielelezo 13: Usambazaji wa alama za Gemini kwa seti ya tathmini ya YorubaGuide
