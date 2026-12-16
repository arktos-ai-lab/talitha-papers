> Machine translation (sw) of "M-MiniGPT4: Multilingual VLLM Alignment via Translated Data" by Seung Hun Eddie Han, Youssef Mohamed, Mohamed Elhoseiny, https://aclanthology.org/2026.africanlp-main.2/, licensed Creative Commons Attribution 4.0 International (https://creativecommons.org/licenses/by/4.0/). Translation by Ernst van Gassen (Arktos AI Lab), made with open models (fix-deepseek-v4-pro, glossary, madlad-7b, opus-mt, qwen3.6-27b); checked against the original by automated review, and sentences with errors were replaced by another open-model translation; not reviewed by a human; changes were made.

## M-MiniGPT4: Alignment ya lugha nyingi ya VLLM kupitia data iliyotafsiriwa

Seung Hun Eddie Han, Youssef Mohamed, Mohamed Elhoseiny

**Taasisi**  
Seung Hun Han ⋆†*  
Youssef Mohamed ⋆  
Mohamed Elhoseiny  
MBZUAI  
KAUST  
KAUST  
  
†Work done while being an intern at KAUST  
⋆ Equal Contribution

## Muhtasari

Makala hii inawasilisha Modeli Kubwa ya Lugha ya Kuona ya Lugha Nyingi, iitwayo M-MiniGPT4. Modeli yetu inaonyesha uwezo mkubwa wa kuelewa maono na lugha (VLU) katika lugha 11. Tunatumia mchanganyiko wa data asilia ya kilugha na data iliyotafsiriwa ili kuimarisha utendaji wa VLU wa kilugha wa muundo wa MiniGPT4. Aidha, tunapendekeza hatua ya mafunzo ya upatanishi wa lugha nyingi inayotumia korasi za maandishi sambamba ili kuimarisha zaidi uwezo wa lugha nyingi wa modeli yetu. M-MiniGPT4 inapata usahihi wa 36% kwenye vigezo vya lugha nyingi vya MMMU, ikishinda mifano ya hali ya juu katika darasa sawa la uzito, ikiwa ni pamoja na mifano ya msingi iliyotolewa baada ya idadi kubwa ya kazi hii kukamilika. Tunatoa programu huria mifano yetu, msimbo, na seti za data zilizotafsiriwa ili kurahisisha utafiti wa siku zijazo katika mazingira ya rasilimali chache na yenye lugha nyingi.

## 1 Utangulizi

Pamoja na kuongezeka kwa nguvu za Mifumo Mikubwa ya Lugha (LLMs) ya matumizi ya jumla, upanuzi za multimodal zimeanza kupata umakini mkubwa. Hasa, Vision Large Language Models (VLLMs) huunganisha uwezo wa kufikiria wa LLMs na utambuzi wa kuona kwa kutumia encoder ya kuona. Mifano maarufu ya mapema ya VLLMs ya chanzo wazi ni pamoja na (Zhu et al., 2023a), (Liu et al., 2023), na (Dai et al., 2023a).

Hata hivyo, kwa kuwa maendeleo ya awali ya LLM yalilenga hasa lugha ya Kiingereza, VLLMs zilizotokana nayo pia ziliwa na uwezo mdogo wa kuzungumza lugha nyingi. Kwa hiyo, watumiaji wanaofaidika wamepunguzwa kuwa wasemaji wa Kiingereza, na kuacha takriban asilimia 75 ya idadi ya watu duniani hawawezi kufaidika na maendeleo katika VLLMs hizi zenye nguvu za programu huria.

Hivi karibuni, LLMs za chanzo wazi zilizofundishwa kwenye data ya lugha nyingi, kama vile Llama 3.1 (Dubey et al., 2024), Qwen (Team, 2024), na Command R (AI, 2024), zimeibuka. Vilevile, Qwen-VL (Bai et al., 2023), inayotokana na Qwen 2.5 (Yang et al., 2024), imeonyesha uwezo ulioboreshwa wa lugha nyingi. Hata hivyo, mifano mingi ya hii haikubuniwa kwa multilinguality kama lengo lao la msingi, likisababisha vikwazo katika kufunika lugha. Katika kazi hii, tunachunguza uundaji na upimaji dhidi ya vigezo vya VLLM za lugha nyingi kwa kiwango kikubwa kwa kutumia data za sanisi na zilizotafsiriwa na binadamu. Zaidi ya hayo, tunaonyesha kwamba mfumo wa plug-and-play wa MiniGPT4 ni mzuri kwa kujifunza lugha nyingi, ikiruhusu kuongezeka kwa maendeleo ya kujitegemea katika LLMs ya maandishi pekee na encoders ya maono.

VLLMs kwa kawaida hufundishwa katika hatua tatu. Hatua ya kwanza imeundwa kulinganisha mitambo ya uonekano na lugha na inahusisha data kubwa ya picha na lugha zilizopangwa. Mifano inayofuata hatua ya 1 inaelekea kuonyesha utendaji dhaifu wa kufikiri; kwa hivyo, hatua ya pili inayohusisha data ya maagizo ya ubora wa juu inahitajika ili kuzalisha mifano yenye ufanisi. Ingawa data kwa hatua zote mbili inapatikana kwa urahisi kwa Kiingereza, data ya multimodal ya lugha nyingi yenye ubora wa juu ni nadra, na seti za data za multimodal za lugha nyingi zinazolingana hazipo kiasi. Ili kupunguza tatizo hili, tunatumia mifano ya tafsiri ya hali ya sasa kutafsiri seti maarufu za data za uonekano na lugha. Tunaonyesha kuwa data iliyotafsiriwa huboresha utendaji wa lugha nyingi wa mfumo bila kupungua kwa utendaji wa Kiingereza kwa kiwango kinachoweza kuthibitishwa.

Hata hivyo, data iliyotafsiriwa haizingatii tofauti za kitamaduni na za lugha ambazo hujitokeza tu katika seti za data zilizokusanywa kienyeji. Kwa sababu hiyo, kutegemea tafsiri pekee kunaweza kusababisha VLLM zisizofaa kwa lugha nyingi. Ili kukabiliana na hili, tunatumia korasi za maandishi sambamba zinazotumika kufunza mifano ya tafsiri ya mashine, pamoja na data ya maandishi pekee isiyo sambamba ya lugha nyingi, ili kuboresha upatanishi wa lugha nyingi wa mifano yetu.

Ili kutoa muhtasari, michango yetu ni:

Tunatafsiri seti nyingi za data za uonekano na lugha ili kuunda rasilimali mpya za kielu.

Tunaonyesha matumizi ya korasi za maandishi sambamba ili kuboresha utendaji wa lugha nyingi wa VLLMs.

Tunafunza mfumo wa hali ya sasa (SOTA) wa VLLM wa lugha nyingi unaotegemea muundo wa MiniGPT4.

Tunatafsiri benchimark ya MMMU ili kutathmini utendaji wa hoja za lugha nyingi za VLLMs.

Tunatoa kama programu huria seti zote za data na mifano iliyotafsiriwa ili kuunga mkono jamii.

## 2 Kazi Zinazohusiana

Mifumo Mikubwa ya Lugha na Uwingi wa Lugha. Mifumo Mikubwa ya Lugha (LLMs) imeibuka kama nguvu inayobadilisha hali katika akili bandia, na mafanikio yakitokana na maendeleo katika uwezo wa GPU na data kubwa ya mafunzo. Uwanja ulishuhudia mabadiliko ya mfano na GPT-3 (Brown et al., 2020), kuonyesha uwezo wa ajabu wa zero-shot. Hii ilichochea maendeleo ya mifano mingi, ikiwa ni pamoja na mbadala wa chanzo wazi kama vile Bloom na OPT (Scao et al., 2022; Zhang et al., 2022), na mifano ya kibinafsi kama Chinchilla (Hoffmann et al., 2022), PaLM (Chowdhery et al., 2022), na Megatron-Turing NLG (Smith et al., 2022).

Wakati LLaMA (Touvron et al., 2023) ilianzisha mbinu na vigezo vichache lakini data ya mafunzo ya kina zaidi, na uwanja unaendelea kukua na Llama 2/3, GPT-4, na Mistral (Jiang et al., 2023), mifano hii hasa inalenga Kiingereza. Ili kukabiliana na hili, Multilingual Large Language Models (MLLMs) zimeibuka, zikifanya vizuri katika kazi za kuhamisha lugha. XLM-R (Conneau et al., 2019) ilianzisha uwezo wa lugha mbalimbali, ikifuatiwa na mifano kama Bloom na mT5 (Xue et al., 2020) ambayo kwa makusudi hujumuisha data kubwa isiyo ya Kiingereza. Mabadiliko yao ya maagizo, Bloomz na mT0 (Muennighoff et al., 2022), yana uwezo zaidi wa lugha nyingi. Utafiti wetu unatumia uwezo huu imara wa kuhamisha lugha ili kupanua mifano ya Vision na Lugha katika maombi ya lugha nyingi.

VLLMs: Maendeleo ya hivi karibuni katika uunganishaji wa maono na lugha yamelenga kurekebisha LLM ili kuchakata taarifa za kuonekana. Mbinu za mapema kama VisualGPT (Chen et al., 2022) na Flamingo (Alayrac et al., 2022) ziliunganisha LLM zilizofunzwa kabla na vipengele vya kuona. BLIP-2 (Li et al., 2023) ilileta Q-former ili kuunganisha maonyesho ya kuona na lugha. Kujenga juu ya hili, MiniGPT-4 (Zhu et al., 2023b) imeboresha utendaji kwa kujumuisha mfano wa Vicuna. LLaVA (Liu et al., 2023) iliunganisha encoder ya picha iliyoganda na LLaMA kupitia maagizo ya tuning, wakati InstructBLIP (Dai et al., 2023b) ilitumia seti 26 tofauti za data. Ukiwa na matokeo kwa lugha ya Kiingereza, uwezo wa kuwasiliana kwa kutumia lugha tofauti - tofauti katika violezo hivi bado haujajulikana.

Katika miaka ya hivi karibuni, mifano kama vile PALO (Rasheed et al., 2025) imeshughulikia kipengele cha lugha nyingi cha VLLMs, kuunga mkono hoja ya kuona kwa lugha 10 kupitia seti za data za maagizo zilizotafsiriwa. Ingawa PALO ilionyesha uelewa wa kimwonekano unaotia matumaini, ilifanya kazi vibaya kwenye benchmark za hoja za kimwonekano. Tumeshaona kuwa mifano ya PALO ilifanya kazi vizuri kwa maelezo marefu lakini ilishindwa kutoa majibu ya moja kwa moja kwa maswali. Katika karatasi hii, tunaonyesha kuwa tatizo hili linatokana na ukubwa mdogo wa seti ya data ya PALO. Kwa hiyo, tunatoa seti ya data iliyotafsiriwa yenye anuwai zaidi, ikisababisha utendaji bora zaidi katika kazi zote mbili za uelewa na hoja.

## 3 Seti za Data

VLLMs zinahitaji data za multimodal za ubora wa juu. Tulitumia No Language Left Behind (NLLB 1.3B) (Costa-jussà et al., 2022) kutafsiri seti za data za maono na lugha zinazopatikana kwa urahisi katika lugha 10: Kichina, Kihindi, Kihispania, Kifaransa, Kiarabu, Kibengali, Kirusi, Kiurdu, Kijapani, na Kikorea. Kwa kuongezea, tulitafsiri alama ya kusababu ya MMMU (Yue et al., 2024) kwa kutumia mfano uleule. Tunatumia seti za data za V&L na seti za data za maandishi pekee.

## 3.1 Seti za Data za V&L

Conceptual Captions (Sharma et al., 2018), SBU (Ordonez et al., 2011), na LAION (Schuhmann et al., 2021) ni seti za data zenye lebo dhaifu zinazojumuisha jozi za picha na maelezo ya Kiingereza. Zinatumiwa kwa mafunzo ya awali ya Hatua ya 1 ili kulinganisha mitambo ya uonekano na maandishi. Kwa pamoja, zinajumuisha takriban vifaa milioni 5.

LLaVA-Instruct inajumuisha jozi milioni 6.8 za picha-nakala za Kiingereza zinazotumika kufundisha mfano wa LLaVA 1.5 (Liu et al., 2023). Maandishi hayo yanajumuisha mazungumzo na majibu yaliyotengenezwa na GPT-4. Tulitafsiri seti hii ya data kwa kutumia NLLB kwa lugha zote 10 lengwa. Tunarejelea toleo lililotafsiriwa kama LAVAM.

PALO inajumuisha jozi milioni 2 za picha-nakala zinazotumika kufundisha mfano wa PALO (Rasheed et al., 2025). Watengenezaji wa seti ya data walitafsiri seti ya data ya LLaVA-665K katika lugha 9 tofauti.

Picha ya Cambrian (CI) ni seti ya data ya ubora wa juu yenye multimodal iliyotolewa kwa ajili ya familia ya mifano ya Cambrian-1 (Tong et al., 2024), ikiwa na takriban jozi milioni 58 za picha na maandishi ya Kiingereza. Tumesha tafsiri seti hii ya data kwa lugha zote 10 lengwa na tunaitaja toleo lililotafsiriwa kama CI M.

WIT ni seti ya data yenye lugha nyingi kwa asili inayotokana na Wikipedia, ikiwa na jozi 130K za picha-na-makala (Srinivasan et al., 2021). Tulichuja zaidi ya 95% ya pointi za data za asili kutokana na matatizo ya ubora (maandishi yaliyoharibika, makala fupi). Tulitumia mfano wa NLLB-CLIP (Visheratin, 2023) kupima ufanano wa kosini kati ya maelezo na picha (S<sub>I,C</sub>) na kuchagua jozi pekee ambazo S<sub>I,C</sub> ≥ 0.0.

## 3.2 Text Corpora

Maandishi ya Cambrian (CT) ni seti ya data ya maandishi yenye ubora wa juu iliyotolewa kwa mifano ya Cambrian-1 (Tong et al., 2024), inayojumuisha data ya milioni 22. Tulitafsiri maneno hayo katika lugha zilizolengwa, tukiyaita tafsiri ya CT M.

Flores ni seti ya data yenye lugha nyingi kwa asili, inayotokana na Wikipedia, ikiwa na jozi 110K za tafsiri kati ya lugha 11 (Team, 2022).

XStoryCloze ni seti ya data ya kukamilisha kifungu iliyotafsiriwa na binadamu, inayotokana na StoryCloze (Lin et al., 2021), ikiwa na pointi za data 20K katika lugha 10.

Tunachanganya Flores na XStoryCloze kuwa MText katika majaribio yetu.

## 3.3 Benchmark ya MMMU ya lugha nyingi

Tulitumia NLLB kutafsiri alama ya MMMU, ambayo imekusudiwa kupima uwezo wa kufikiri wa VLM. Tulihalalisha ubora wa tafsiri yetu kwa kuipima kabla na baada ya kuitafsiri tena. hasa, tulihakiki mfumo wetu kwenye MMMU rasmi ya Kiingereza, tukitafsiri MMMU kwa lugha lengwa, na kisha kurudisha tafsiri hiyo kwa Kiingereza. Hatimaye, tulitathmini mfano wetu kwenye toleo lililotafsiriwa kinyume. Ikiwa tafsiri ilisababisha upotevu mkubwa wa habari, utendaji unapaswa kushuka; hata hivyo, kama ilivyooneshwa kwenye Jedwali 1, utendaji unabaki thabiti.

p03-01.png

Jedwali 1: Uthibitishaji wa utendaji kupitia tafsiri nyuma. Tunaripoti usahihi wa wastani baada ya tafsiri nyuma kutoka kwa lugha zote lengwa. E-MMMU: MMMU ya Kiingereza; BT-MMMU: MMMU Iliyotafsiriwa Nyuma.

## 4 Majaribio

## 4.1 Uwekaji wa Mfano

Tunategemeza mfano wetu kwenye usanifu wa MiniGPT4 (Zhu et al., 2023b). Ili kusaidia ulinganyifu wa lugha nyingi, tunabadilisha LLM ya Vicuna na Llama 3 (Dubey et al., 2024), ambayo inaonyesha utendaji bora katika kazi za lugha nyingi. Mchakato wetu wa mafunzo unajumuisha hatua tatu, kila moja ikiundwa ili kuboresha vipengele maalum vya utendaji wa mfumo.

Hatua ya 1 inalenga kurekebisha modaliti za kuona na lugha. Tunatumia seti za data za picha-na-maelezo kwa kiwango kikubwa (Conceptual Captions, SBU, na LAION). Majaribio yetu yanaonyesha kwamba kujumuisha seti za data za ziada katika hatua hii haitoi uboreshaji wa utendaji; kwa hivyo, hatua hii inabaki sambamba na utekelezaji wa awali wa MiniGPT4.

Hatua ya 2 inaboresha uelewa wa lugha nyingi kwa kufunza kwa kutumia data za multimodal za lugha nyingi. Tunatumia seti za data zilizotafsiriwa (ccSBU, LAION, LAVAM, PALO). Tunafanya majaribio zaidi na seti ya data ya Picha ya Cambrian (CI) na toleo lake lililotafsiriwa (CI M).

Hatua ya 3 inazingatia kuimarisha uwezo wa lugha nyingi. Tunafanya tafiti za uondoaji vipengele kwa kutumia seti za data za CI na Cambrian Text (CT) katika matoleo ya asili na yaliyotafsiriwa (CI M, CT M), pamoja na korasi sambamba zilizotumika kwa tafsiri (MText).

## 4.2 Matokeo

Jedwali 3 linalinganisha modeli yetu na modeli za kisasa za lugha-mwonekano kwenye viwango vya MMMU na MMMU Multi. Kwenye MMMU Multi, modeli yetu inazishinda kwa kiasi kikubwa mbinu nyingine za uboreshaji zilizojengwa kwenye modeli msingi ileile, ikiboresha kutoka 13.12% (PALO) hadi 33.45%, licha ya mbinu zote mbili kutumia msingi wa Llama-3. Mbinu yetu pia huzidi utendaji wa mfano wa hivi karibuni wa msingi wa chanzo wazi, Qwen-VL 2.5, ambayo hufikia 25.46% kwenye kigezo hiki, ikionyesha ufanisi wa njia iliyopendekezwa kwa sababu za multi-modal, multi-step.

p04-01.png

Jedwali 2: Utafiti wa Uondoshaji wa Vipengele kwenye Mchanganyiko wa Data ya Mafunzo. CI: Picha ya Cambrian; CT: Neno la Cambrian; M: Tafsiri/Toleo la Lugha Nyingi.

p04-02.png

Jedwali 3: Ulinganisho na Mifano Bora ya Sasa ya Lugha na Uonekano.

Katika kiwango cha MMMU, Qwen-VL 2.5 inapata usahihi wa juu (52.89%) kuliko mfano wetu. Tunasema tofauti hii inatokana hasa na tofauti katika kiwango cha kufunza maagizo na utofauti wa data, kwani Qwen-VL 2.5 inafaidika na kufunzwa kwa maagizo kwa kina zaidi kuliko ilivyotumika katika mazingira yetu.

Jedwali 2 linaonyesha uchunguzi wetu wa ablation. Mambo kadhaa makuu yanaibuka:

Kuongeza Cambrian Image dataset (CI) katika Awamu ya 2 huboresha utendaji katika vigezo vyote viwili.

Kutumia toleo lililotafsiriwa (CI M) katika Hatua ya 2 hutoa uboreshaji zaidi (36.69% kwenye MMMU na 33.57% kwenye MMMU Multi).

Mpangilio bora unachanganya CI M katika Hatua ya 2 na CI M + CT M + MText katika Hatua ya 3.

Kujumuisha data ya maandishi ya lugha nyingi (MText) katika Hatua ya 3 kwa ujumla huiboresha utendaji wakati inapojumuishwa na seti za data zilizotafsiriwa.

Matokeo haya yanaonyesha ufanisi wa mbinu yetu ya mafunzo ya hatua tatu na umuhimu wa kujumuisha data ya lugha nyingi ya multimodal ili kuboresha uelewa wa maono na lugha kati ya lugha.

## 5 Hitimisho

Katika makala hii, tuliwasilisha M-MiniGPT4, mfano wa lugha nyingi wa kuona-lugha unaoonyesha utendaji imara katika lugha 11. Njia yetu inatumia mchakato wa mafunzo wa hatua tatu unaounganisha kwa ufanisi data ya asili yenye lugha nyingi na seti za data zilizotafsiriwa ili kuboresha uelewa wa lugha na uonekano kati ya lugha. Tumeonyesha kuwa kutumia data ya lugha na uonekano iliyotafsiriwa huboresha kwa kiasi kikubwa utendaji wa lugha nyingi na kuwa kujumuisha korasi za maandishi sambamba huongeza zaidi uwezo wa mfano.

Majaribio yetu yanaonyesha kuwa M-MiniGPT4 inafikia kiwango cha hali ya juu cha utendaji wa lugha nyingi katika vigezo vya MMMU Multi (33.45%), ikizidi sana mifano iliyopo kama Qwen-VL 2.5 na PALO katika kazi za kufikiria lugha nyingi. Kwa kufungua chanzo kwa mifano yetu na seti za data zilizotafsiriwa, tunawezesha utafiti zaidi katika AI ya lugha nyingi ya aina nyingi, na kufanya teknolojia hizi ziwe rahisi kupatikana kwa wazungumzaji wasiozungumza Kiingereza duniani kote.

## 6 Mapungufu

Licha ya matokeo yenye matumaini, M-MiniGPT4 inakabiliwa na vikwazo kadhaa:

Nuansi ya Tafsiri: Kutegemea tafsiri ya mashine kunaweza kutonasa kikamilifu nuansi za kitamaduni na hila za lugha zilizopo katika data ya lugha nyingi iliyokusanywa kwa asili.

Ufunikaji wa Lugha: Ingawa modeli yetu ilifanywa kufanya kazi kwa lugha 11, hii inafunika sehemu ndogo tu ya lugha za dunia.

Tofauti za rasilimali: Ubora wa tafsiri hutofautiana, na lugha zenye rasilimali nyingi (mfano, Kihispania, Kifaransa) hufaidika kutokana na tafsiri bora ikilinganishwa na lugha zenye rasilimali chache (mfano, Kibengali, Kiurdu).

Tathmini: Vipimo vyetu huenda visitathmini kwa ukamilifu vipengele vyote vya uelewa wa tamaduni mbalimbali katika hoja za taswira.

Upendeleo Uliorithiwa: Kutegemea LLM zilizochakatwa mapema huarithi upendeleo na vikwazo vinavyotokana na mifumo ya msingi.

Kazi ya baadaye inapaswa kulenga kupanua wigo wa lugha, kujumuisha takwimu zaidi za lugha nyingi zilizokusanywa kienyeji, na kuendeleza mifumo ya tathmini ya kina kwa ajili ya ufahamu wa kiutamaduni.

## Maelezo

* Corrsponding author:  1 cochrane.org/news/cochrane-evidence-differentlanguages

## Marejeo

Cohere AI. 2024. Cohere command r models. Accessed: 2024-12-24.

Jean-Baptiste Alayrac, Jeff Donahue, Pauline Luc, Antoine Miech, Iain Barr, Yana Hasson, Karel Lenc, Arthur Mensch, Katherine Millican, Malcolm Reynolds, et al. 2022. Flamingo: a visual language model for few-shot learning. Advances in Neural Information Processing Systems, 35:23716-23736.

Jinze Bai, Shuai Bai, Shusheng Yang, Shijie Wang, Sinan Tan, Peng Wang, Junyang Lin, Chang Zhou, and Jingren Zhou. 2023. Qwen-vl: A versatile vision-language model for understanding, localization, text reading, and beyond. Preprint, arXiv:2308.12966.

Tom B. Brown, Benjamin Mann, Nick Ryder, Melanie Subbiah, Jared Kaplan, Prafulla Dhariwal, Arvind Neelakantan, Pranav Shyam, Girish Sastry, Amanda Askell, Sandhini Agarwal, Ariel Herbert-Voss, Gretchen Krueger, Tom Henighan, Rewon Child, Aditya Ramesh, Daniel M. Ziegler, Jeffrey Wu, Clemens Winter, Christopher Hesse, Mark Chen, Eric Sigler, Mateusz Litwin, Scott Gray, Benjamin Chess, Jack Clark, Christopher Berner, Sam McCandlish, Alec Radford, Ilya Sutskever, and Dario Amodei. 2020. Language models are few-shot learners. Preprint, arXiv:2005.14165.

Jun Chen, Han Guo, Kai Yi, Boyang Li, and Mohamed Elhoseiny. 2022. Visualgpt: Data-efficient adaptation of pre-trained language models for image captioning. In Proceedings of the IEEE/CVF Conference on Computer Vision and Pattern Recognition, pages 18030-18040.

Aakanksha Chowdhery, Sharan Narang, Jacob Devlin, Maarten Bosma, Gaurav Mishra, Adam Roberts, Paul Barham, Hyung Won Chung, Charles Sutton, Sebastian Gehrmann, et al. 2022. Palm: Scaling language modeling with pathways. arXiv preprint arXiv:2204.02311.

Alexis Conneau, Kartikay Khandelwal, Naman Goyal, Vishrav Chaudhary, Guillaume Wenzek, Francisco Guzmán, Edouard Grave, Myle Ott, Luke Zettlemoyer, and Veselin Stoyanov. 2019. Unsupervised cross-lingual representation learning at scale. arXiv preprint arXiv:1911.02116.

Marta R Costa-jussà, James Cross, Onur Çelebi, Maha Elbayad, Kenneth Heafield, Kevin Heffernan, Elahe Kalbassi, Janice Lam, Daniel Licht, Jean Maillard, et al. 2022. No language left behind: Scaling human-centered machine translation. arXiv preprint arXiv:2207.04672.

Wenliang Dai, Junnan Li, Dongxu Li, Anthony Meng Huat Tiong, Junqi Zhao, Weisheng Wang, Boyang Li, Pascale Fung, and Steven Hoi. 2023a. Instructblip: Towards general-purpose vision-language models with instruction tuning. Preprint, arXiv:2305.06500.

Wenliang Dai, Junnan Li, Dongxu Li, Anthony Meng Huat Tiong, Junqi Zhao, Weisheng Wang, Boyang Li, Pascale Fung, and Steven Hoi. 2023b. Instructblip: Towards general-purpose vision-language models with instruction tuning. arXiv preprint arXiv:2305.06500.

Abhimanyu Dubey, Abhinav Jauhri, Abhinav Pandey, Abhishek Kadian, Ahmad Al-Dahle, Aiesha Letman, Akhil Mathur, Alan Schelten, Amy Yang, Angela Fan, et al. 2024. The llama 3 herd of models. arXiv preprint arXiv:2407.21783.

Jordan Hoffmann, Sebastian Borgeaud, Arthur Mensch, Elena Buchatskaya, Trevor Cai, Eliza Rutherford, Diego de Las Casas, Lisa Anne Hendricks, Johannes Welbl, Aidan Clark, et al. 2022. Training compute-optimal large language models. arXiv preprint arXiv:2203.15556.

Albert Q Jiang, Alexandre Sablayrolles, Arthur Mensch, Chris Bamford, Devendra Singh Chaplot, Diego de las Casas, Florian Bressand, Gianna Lengyel, Guillaume Lample, Lucile Saulnier, et al. 2023. Mistral 7b. arXiv preprint arXiv:2310.06825.

Junnan Li, Dongxu Li, Silvio Savarese, and Steven Hoi. 2023. Blip-2: Bootstrapping language-image pretraining with frozen image encoders and large language models. arXiv preprint arXiv:2301.12597.

Xi Victoria Lin, Todor Mihaylov, Mikel Artetxe, Tianlu Wang, Shuohui Chen, Daniel Simig, Myle Ott, Naman Goyal, Shruti Bhosale, Jingfei Du, Ramakanth Pasunuru, Sam Shleifer, Punit Singh Koura, Vishrav Chaudhary, Brian O'Horo, Jeff Wang, Luke Zettlemoyer, Zornitsa Kozareva, Mona T. Diab, Veselin Stoyanov, and Xian Li. 2021. Few-shot learning with multilingual language models. CoRR, abs/2112.10668.

Haotian Liu, Chunyuan Li, Qingyang Wu, and Yong Jae Lee. 2023. Visual instruction tuning. In NeurIPS.

Niklas Muennighoff, Thomas Wang, Lintang Sutawika, Adam Roberts, Stella Biderman, Teven Le Scao, M Saiful Bari, Sheng Shen, Zheng-Xin Yong, Hailey Schoelkopf, et al. 2022. Cross-lingual generalization through multitask fine-tuning. arXiv preprint arXiv:2211.01786.

Vicente Ordonez, Girish Kulkarni, and Tamara Berg. 2011. Im2text: Describing images using 1 million captioned photographs. In Advances in Neural Information Processing Systems, volume 24. Curran Associates, Inc.

Hanoona Rasheed, Muhammad Maaz, Abdelrahman Shaker, Salman Khan, Hisham Cholakal, Rao M. Anwer, Tim Baldwin, Michael Felsberg, and Fahad S. Khan. 2025. Palo: A large multilingual multimodal language model. In Proceedings of the IEEE/CVF Winter Conference on Applications of Computer Vision (WACV 2025).

Teven Le Scao, Angela Fan, Christopher Akiki, Ellie Pavlick, Suzana Ilić, Daniel Hesslow, Roman Castagné, Alexandra Sasha Luccioni, François Yvon, Matthias Gallé, et al. 2022. Bloom: A 176b-parameter open-access multilingual language model. arXiv preprint arXiv:2211.05100.

Christoph Schuhmann, Richard Vencu, Romain Beaumont, Robert Kaczmarczyk, Clayton Mullis, Aarush Katta, Theo Coombes, Jenia Jitsev, and Aran Komatsuzaki. 2021. Laion-400m: Open dataset of clip-filtered 400 million image-text pairs. arXiv preprint arXiv:2111.02114.

Piyush Sharma, Nan Ding, Sebastian Goodman, and Radu Soricut. 2018. Conceptual captions: A cleaned, hypernymed, image alt-text dataset for automatic image captioning. In Proceedings of the 56th Annual Meeting of the Association for Computational Linguistics (Volume 1: Long Papers), pages 2556-2565.

Shaden Smith, Mostofa Patwary, Brandon Norick, Patrick LeGresley, Samyam Rajbhandari, Jared Casper, Zhun Liu, Shrimai Prabhumoye, George Zerveas, Vijay Korthikanti, et al. 2022. Using deep-speed and megatron to train megatron-turing nlg 530b, a large-scale generative language model. arXiv preprint arXiv:2201.11990.

Krishna Srinivasan, Karthik Raman, Jiecao Chen, Michael Bendersky, and Marc Najork. 2021. Wit: Wikipedia-based image text dataset for multimodal multilingual machine learning. In Proceedings of the 44th International ACM SIGIR Conference on Research and Development in Information Retrieval, SIGIR '21, page 2443-2449. ACM.

NLLB Team. 2022. No language left behind: Scaling human-centered machine translation.

Qwen Team. 2024. Qwen2.5 technical report. Preprint, arXiv:2412.15115.

Shengbang Tong, Ellis Brown, Penghao Wu, Sanghyun Woo, Manoj Middepogu, Sai Charitha Akula, Jihan Yang, Shusheng Yang, Adithya Iyer, Xichen Pan, Ziteng Wang, Rob Fergus, Yann LeCun, and Saining Xie. 2024. Cambrian-1: A fully open, vision-centric exploration of multimodal llms. Preprint, arXiv:2406.16860.

Hugo Touvron, Thibaut Lavril, Gautier Izacard, Xavier Martinet, Marie-Anne Lachaux, Timothée Lacroix, Baptiste Rozière, Naman Goyal, Eric Hambro, Faisal Azhar, et al. 2023. Llama: Open and efficient foundation language models. arXiv preprint arXiv:2302.13971.

Alexander Visheratin. 2023. Nllb-clip - train performant multilingual image retrieval model on a budget. Preprint, arXiv:2309.01859.

Linting Xue, Noah Constant, Adam Roberts, Mihir Kale, Rami Al-Rfou, Aditya Siddhant, Aditya Barua, and Colin Raffel. 2020. mt5: A massively multilingual pre-trained text-to-text transformer. arXiv preprint arXiv:2010.11934.

An Yang, Baosong Yang, Beichen Zhang, Binyuan Hui, Bo Zheng, Bowen Yu, Chengyuan Li, Dayiheng Liu, Fei Huang, Haoran Wei, et al. 2024. Qwen2. 5 technical report. arXiv preprint arXiv:2412.15115.

Xiang Yue, Yuansheng Ni, Kai Zhang, Tianyu Zheng, Ruoqi Liu, Ge Zhang, Samuel Stevens, Dongfu Jiang, Weiming Ren, Yuxuan Sun, et al. 2024. Mmmu: A massive multi-discipline multimodal understanding and reasoning benchmark for expert agi. In Proceedings of the IEEE/CVF Conference on Computer Vision and Pattern Recognition, pages 9556-9567.

Susan Zhang, Stephen Roller, Naman Goyal, Mikel Artetxe, Moya Chen, Shuohui Chen, Christopher Dewan, Mona Diab, Xian Li, Xi Victoria Lin, et al. 2022. Opt: Open pre-trained transformer language models. arXiv preprint arXiv:2205.01068.

Deyao Zhu, Jun Chen, Xiaoqian Shen, Xiang Li, and Mohamed Elhoseiny. 2023a. Minigpt-4: Enhancing vision-language understanding with advanced large language models. Preprint, arXiv:2304.10592.

Deyao Zhu, Jun Chen, Xiaoqian Shen, Xiang Li, and Mohamed Elhoseiny. 2023b. Minigpt-4: Enhancing vision-language understanding with advanced large language models. arXiv preprint arXiv:2304.10592.
