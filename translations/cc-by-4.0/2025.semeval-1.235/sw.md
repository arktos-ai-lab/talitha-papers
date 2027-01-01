> Machine translation (sw) of "McGill-NLP at SemEval-2025 Task 11: Bridging the Gap in Text-Based Emotion Detection" by Vivek Verma, David Ifeoluwa Adelani, https://aclanthology.org/2025.semeval-1.235/, licensed Creative Commons Attribution 4.0 International (https://creativecommons.org/licenses/by/4.0/). Translation by Ernst van Gassen (Arktos AI Lab), made with open models (fix-deepseek-v4-pro, fix-mistral-small3.2-24b, fix-qwen3.6-27b, glossary, opus-mt, rescue-deepseek-v4-pro-bank); checked against the original by automated review, and sentences with errors were replaced by another open-model translation; not reviewed by a human; changes were made.

## McGill-NLP katika SemEval-2025 Kazi ya 11: Kufunga Pengo katika Utambuzi wa Hisia Unaotegemea Maandishi

Vivek Verma, David Ifeoluwa Adelani

**Taasisi**  
Vivek Verma1,2*, David Ifeoluwa Adelani2,3,4  
1Université de Montréal, 2Mila - Quebec AI Institute,  
3McGill University 4Canada CIFAR AI Chair  


## Muhtasari

Katika makala hii, tunawasilisha matokeo ya SemEval-2025 Emotion Detection Shared Task Track A ambayo inalenga utambuzi wa hisia wenye lebo nyingi. Mbinu ya timu yetu inatumia udokezaji wa GPT-4o, uboreshaji wa kisimbaji cha NLLB-LLM2Vec, na mchanganyiko wa mbinu hizi mbili kutatua Track A. Mbinu yetu ya mchanganyiko inashinda mbinu ya msingi iliyoboresha kisimbaji cha RemBERT katika lugha 24 kati ya 28. Zaidi ya hayo, matokeo yetu yanaonyesha kwamba wastani wa utendaji ni mbaya zaidi kwa lugha zenye rasilimali chache katika lugha za Kiafrika-Kiasia, lugha za Kiniger-Kongo na Kiaustronesia zikiwa na alama za utendaji za pointi 50 za F1 na chini yake. Njia yetu rahisi ilishika nafasi ya pili kwa Kinyarwanda, na kushika nafasi katika top-5 kwa Kiafrikana, Kiarabu cha Algeria, Kinigeria-Pidgin, Kisunda, na Kiswahili, katika Mkondo A wa Emotion Detection Shared Task.

## 1 Utangulizi

Utambuzi wa hisia ni kazi ya kutambua na kuainisha hisia zinazoonyeshwa katika data ya maandishi (Acheampong et al., 2020). Ukipewa kipande cha maandishi, kama vile sentensi, hati, sentensi, au muhtasari, lengo linaweza kuwa kubainisha hisia ya msingi inayowasilishwa na mzungumzaji au ile inayoamshwa kwa msikilizaji. Hisia zina jukumu muhimu katika mwingiliano wa binadamu na mahusiano baina ya watu (Ekman, 1999). Katika usemi halisi, wazungumzaji mara nyingi hutoa viashiria vingi visivyo vya maneno kama vile sura za uso au ishara za mikono ili kuwasilisha hisia zao. Hata wakati huo hisia za mzungumzaji zinaweza kuwa ngumu kutambua na tatizo hili linakuwa gumu zaidi kwa maandishi kwa sababu ya viashiria vidogo, ukosefu wa vihisishi, kejeli au dhihaka, au utata wa maana (Kratzwald et al., 2018; Chatterjee et al., 2019).

Watu hutumia maandishi kwenye mitandao ya kijamii kama vile reddit na kuna ukuaji wa mazungumzo ya kimaandishi huku umaarufu wa majukwaa haya ukiongezeka (Chatterjee et al., 2019). Mwingiliano mwingi kati ya binadamu na LLM uko katika maandishi na hivyo utambuzi wa hisia katika maandishi ni muhimu kwa modeli za NLP kujibu ipasavyo. Nandwani na Verma (2021) wanaelezea aina mbalimbali za matumizi kwa biashara, sekta ya afya, sekta ya elimu, n.k. ambazo zina hitaji la utambuzi sahihi wa hisia.

Mbinu mbalimbali zimejaribiwa kutatua utambuzi wa hisia. Acheampong et al. (2020) wanatoa orodha ya mbinu za kisasa zaidi kuanzia 2015 hadi 2020 zikiwemo zile za msingi wa kanuni, msingi wa ujifunzaji wa mashine, na mbinu mseto zinazochanganya hizi mbili. Katika SemEval2018 (Mohammad et al., 2018), Alhuzali na Ananiadou (2021) wanatumia BERT (Devlin et al., 2019) kujifunza uwakilishi wa neno uliozingatia muktadha na kuuchanganya na safu ya mstari kupata alama moja kwa kila kipashio msingi kutatua utambuzi wa hisia wenye lebo nyingi katika Kiingereza, Kiarabu, na Kihispania. Kwa kazi hiyo hiyo Huang et al. (2021) wanatumia LSTM za pande mbili kama visimbaji na visimbuaji. Das et al. (2021) wanafanya majaribio na usanifu mbalimbali unaotegemea ujifunzaji wa mashine, kujifunza kwa kina, na Transformer na kupata utendaji bora kutoka kwa XLM-R (Conneau et al., 2020) kwa uainishaji wa hisia kwenye maandishi ya Kibengali. Plaza-del Arco et al. (2022) wanachunguza uainishaji wa hisia katika mpangilio wa kujifunza bila mifano kwa kutumia Makisio ya Lugha Asilia (NLI). Katika nyakati za hivi karibuni zaidi, LLM zinatumika kwa kila aina ya kazi za NLP na katika SemEval-2024 Task 3 (Wang et al., 2024), theluthi moja ya timu zilitumia LLM. Timu ya petkatz (Kazakov et al., 2024) iliyoshika nafasi ya pili, iliboresha GPT-3.5 kwa uainishaji wa hisia.

Timu yetu ilitumia mchanganyiko wa GPT-4o (OpenAI, 2024) kutokana na mafanikio ya GPT-4 (OpenAI et al., 2024), na NLLB-LLM2Vec (Schmidt et al., 2024) ambayo inaunganisha visimbaji vya Tafsiri ya Mashine (MT) kwenye miundo msingi ya LLM. MT-LLM huhifadhi upatanishi wa uwakilishi wa lugha nyingi kutoka kwa kisimbaji cha MT, na kuruhusu lugha zenye rasilimali chache kufaidika na maarifa ya LLM zinazozingatia Kiingereza. Kwa GPT-4o tunatumia mbinu ya udokezaji kwa mifano (Brown et al., 2020) na kwa NLLB-LLM2Vec tunaboresha adapta za LoRA kwa kila lugha kwa seti ya mafunzo na ya uthibitishaji ya data iliyotolewa.

## 2 Maelezo ya Kazi

Kazi hii (Muhammad et al., 2025b) inalenga kutambua na kupima hisia inayochukuliwa kuwa ya mzungumzaji kulingana na sentensi fulani au kipande kifupi cha maandishi. Hii ina maana ya kuamua hisia ambayo mzungumzaji anaonekana kueleza, badala ya hisia zinazoamshwa kwa msikilizaji, au mtu mwingine yeyote aliyetajwa katika maandishi, au hisia halisi ya mzungumzaji.

Hisia zinazoangaliwa kwa kazi hii zinatoka katika hisia sita za msingi za Ekman (Ekman, 1992) - furaha, huzuni, hofu, hasira, mshangao, au karaha. Ufafanuzi wa hisia hizi umetolewa katika Muhammad et al. (2025a), ambao tunauwasilisha hapa:

Furaha: "Maonyesho ya furaha, raha, au kuridhika."

Huzuni: "Maonyesho ya kutokuwa na furaha, majonzi, au kukatishwa tamaa."

Hofu: "Maonyesho ya wasiwasi, hangaiko, au kicho."

Hasira: "Maonyesho ya kufadhaika, kukerwa, au ghadhabu."

Mshangao: "Maonyesho ya kustaajabisha au matukio yasiyotarajiwa."

Karaha: "Mwitikio kwa kitu chenye kuudhi au kisichopendeza."

Kazi za pamoja zina Mikondo Mitatu ya matatizo - Mkondo A, Mkondo B, na Mkondo C. Mkondo A ni wa utambuzi wa hisia kwa lebo nyingi ambapo tukiwa tumepata kipande cha maandishi tunatathmini uwepo wa kila moja ya hisia sita zilizoelezwa hapo juu na kutoa uainishaji jozi wa 0 au 1 kwa kila moja yao. Mkondo B ni wa utambuzi wa ukali wa hisia ambapo kila moja ya hisia inaweza kuwa na thamani za kiwango kutoka 0 hadi 3. 0 ikimaanisha hakuna hisia, 1 kwa kiwango cha chini cha hisia, 2 kwa kiwango cha wastani cha hisia, na 3 kwa kiwango cha juu cha hisia. Mkondo C ni wa utambuzi wa hisia kati ya lugha ambapo tukiwa tumepewa data zoezi zenye lebo katika lugha moja, utabiri unahitaji kufanywa kwa visa vya maandishi katika lugha nyingine. Baadhi ya lugha katika kazi zote 3 zinajumuisha hisia tano, zikiondoa hisia ya karaha.

Tunazingatia mkondo mmoja, kwa hivyo uwasilishaji wetu ni wa Mkondo A pekee ambao ulikuwa na lugha 28 katika seti ya data (Muhammad et al., 2025a; Belay et al., 2025): Kiafrikana (afr), Kiarabu cha Algeria (arq), Kiamhara (amh), Kireno (cha Kibrazili) (ptbr), Kichina cha Mandarin (chn), Emakhuwa (vmw), Kiingereza (eng), Kijerumani (deu), Kihausa (hau), Kihindi (hin), Kiigbo (ibo), Kinyarwanda (kin), Kihispania (cha Amerika ya Kilatini) (esp), Kimarathi (mar), Kiarabu cha Moroko (ary), Kireno (cha Msumbiji) (pt-MZ), Pijini ya Nigeria (pcm), Kioromo (orm), Kiromania (ron), Kirusi (rus), Kisomali (som), Kisunda (sun), Kiswahili (swa), Kiswidi (swe), Kitatari (tat), Kitigrinya (tir), Kiukraini (ukr), Kiyoruba (yor).

## 3 Muhtasari wa Mfumo

Mfumo wetu wa kutatua Track A unajumuisha GPT-4o, NLLB-LLM2Vec na mbinu ya mkusanyiko ili kuchanganya matokeo bora kutoka kwa hizo mbili. Tunaelezea kila moja ya haya hapa chini:

## 3.1 Udokezaji GPT-4o katika mazingira ya mifano michache

Tunatoa ingizo kwa GPT-4o kupitia API. Kwa kila lugha ingizo lina sehemu ya muktadha tuli inayojumuisha maelezo ya Kazi, mpangilio wa hisia, na mifano 50 ya kwanza kutoka seti ya mafunzo. Hoji badilifu inaongezwa kwenye muktadha tuli kwa kila ingizo katika seti ya majaribio, ikihitaji wito mmoja wa API kwa kila ingizo.

Seti ya DEV inatumika kwa njia ya kiheuristic, kabla ya kuendesha kwenye seti ya majaribio, ili kujaribu maingizo na miundo tofauti ya maingizo, na kuchagua moja inayotoa alama bora ya F1. Kwa lugha zote, tulihifadhi ingizo kwa Kiingereza na tunatumia mifano na kisa cha majaribio katika lugha lengwa pekee. Tunazingatia udokezaji kwa Kiingereza kwa sababu kazi za awali tayari zinaonyesha kwamba udokezaji kwa Kiingereza hufanya kazi vizuri zaidi kwa wastani (Lin et al., 2021).

## 3.2 NLLB - LLM2Vec

NLLB-LLM2Vec ilitengenezwa ili kuchanganya uwakilishi bora wa lugha nyingi wa modeli za MT na LLM ambazo hufanya vizuri kwenye NLU ya Kiingereza, kutokana na mafunzo yao ya uundaji modeli wa lugha kwenye korasi kubwa. Inachanganya kisimbaji cha MT cha modeli ya NLLB yenye vigezo milioni 600 (Team et al., 2022) na kibadala cha Llama 3-8B (Meta AI, 2024) kilichopitia 'mchakato wa LLM2Vec' (BehnamGhader et al., 2024)

Tunaboresha adapta za LoRA kwa kila lugha. Tunafunza kwa daraja r=16, alpha α=32, na kutumia ukwantishaji wa mtindo wa QLoRA wa biti 4 (Dettmers et al., 2023). Tunatumia uozo wa uzani wa 0.01, ukubwa wa kundi la 4 kwa kila kifaa, na tunafunza kwa epoka 2. Tunatumia seti ya mafunzo na seti ya maendeleo iliyotolewa kikamilifu kama seti za mafunzo na uthibitishaji. Baada ya uboreshaji tunachunguza kizingiti kati ya 0.3 hadi 0.7 kwa nyongeza za 0.05 kwa ajili ya uainishaji ili kuongeza alama ya f1 kwenye seti ya uthibitishaji. Kisha tunazalisha utabiri kwenye seti ya majaribio kutoka kwa modeli iliyoboreshwa. Uboreshaji ulifanyika kwenye GPU moja ya Nvidia V100 ya 32GB.

p03-01.png

Jedwali 1: Matokeo kwenye seti ya majaribio kwa GPT-4o (mifano michache), NLLB-LLM2Vec, na mchanganyiko wa hizi mbili (uwasilishaji ulioorodheshwa), pamoja na alama ya msingi ya RemBERT. Matukio ambapo njia yetu ya mchanganyiko inafanya kazi vizuri zaidi kuliko msingi wa RemBERT zimeashiriwa kwa herufi nzito. Wastani wa macro F1 katika lugha zote kwa kila mfumo unaonyeshwa katika safu ya mwisho.

## 3.3 Mchanganyiko wa GPT-4o na NLLB-LLM2Vec

Kwa uwasilishaji wetu wa mwisho, tunatumia matokeo bora kutoka kwa mifumo miwili katika kiwango cha hisia. Hii ina maana kwamba uwasilishaji kwa lugha moja unaweza kuwa na hisia chache kutoka GPT-4o na chache kutoka NLLB-LLM2Vec kulingana na ni ipi kati ya hizo mbili ilifanya vizuri zaidi kwa kila hisia. Kwa hakika, hii inapaswa kufanywa kwa kuangalia matokeo hayo kwenye seti ya uthibitishaji na kuamuliwa mapema, badala ya kuangalia matokeo ya seti ya majaribio na kuchagua bora zaidi.

## 4 Matokeo na Mjadala

Matokeo kutoka kwa mbinu hizo mbili, na mchanganyiko ambao ni uwasilishaji wetu wa mwisho ulioorodheshwa, yameonyeshwa katika Jedwali 1. Utendaji unatofautiana kutoka 0.1256 macro F1 kwa Emakhuwa (vmw) ikiwa ya chini zaidi hadi 0.8802 kwa Hindi (hin) ikiwa ya juu zaidi. Tulikokotoa matokeo kwa lugha zote 28. Tukilinganisha matokeo yetu na timu nyingine, kwenye lugha 12 kati ya 28, timu yetu iko katika viwango 10 vya juu kwa lugha hiyo. Mbinu yetu ya mchanganyiko inafanya vizuri zaidi kuliko Baseline RemBERT (Chung et al., 2021) iliyotolewa na waandaaji wa Kazi (Muhammad et al., 2025a) kwenye lugha 24 kati ya 28.

p03-02.png

Jedwali 2: Wastani wa alama ya macro F1 ya uwasilishaji ulioorodheshwa, ukiwa umepangwa kwa familia ya lugha.

Wastani wa alama ya F1 katika familia za lugha (Muhammad et al., 2025a; Belay et al., 2025) umeonyeshwa katika Jedwali 2. Tunaona kwamba lugha za Kituruki na Kiindo-Ulaya zina alama za juu zaidi huku lugha za Kiaustronesia na Kiniger-Kongo zikiwa na alama za chini zaidi. Udokezaji kwa mifano kwenye GPT-4o unafanya vizuri zaidi kuliko NLLB-LLM2Vec kwenye lugha nyingi katika familia za Kiindo-Ulaya, Kiniger-Kongo, Kituruki, na Kiaustronesia, ilhali NLLB-LLM2Vec inafanya vizuri zaidi kwenye lugha katika familia ya Krioli, na ya Kisino-Tibet na nusu ya lugha katika familia ya Kiafrika-Kiasia.

Kuna mambo machache ambayo tungeweza kufanya ili kutafuta utendaji bora. Tuna vigezo sawa vya mafunzo kwa NLLB-LLM2Vec kwa kila lugha na huenda tungenufaika kwa kurekebisha vigezo katika kiwango cha lugha. Tungeweza pia kuongeza idadi ya vipindi vya mafunzo kwa utendaji bora.

## 4.1 Majaribio Baada ya Tarehe ya Mwisho ya Mashindano

Kwa kuzingatia mapungufu yetu katika uboreshaji wa NLLB-LLM2Vec yetu, tunatathmini lugha kwa undani zaidi ili kuboresha utendaji. Tunaanzisha dropout ya lora ya 0.05 katika vigezo vya LoRA, tunafunza kwa epoki 5 badala ya 2 na tukachagua epoki inayoongeza alama ya F1 kwenye seti ya dev. Katika kila epoki, tunazalisha uwezekano wa uainishaji kwa kila hisia katika seti ya dev. Ili kubadilisha uwezekano kuwa uainishaji, tunahitaji kikomo cha kizingiti, na tunachagua kuwa na kizingiti tofauti kwa kila hisia. Tunafanya hivi kwa kupitia thamani za kizingiti katika masafa [0.05, 0.7], kwa nyongeza za 0.05, na kuchagua ile inayoongeza alama ya macro F1 kwenye seti ya dev. Tunatumia utabiri wa seti ya majaribio kutoka kwa epoki yenye alama bora ya F1 kwenye seti ya dev.

p04-01.png

Jedwali 3: Matokeo kwenye seti ya majaribio kwa NLLB-LLM2Vec (Iliyorekebishwa) yenye urekebishaji bora wa vigezo vya juu (Baada ya Tarehe ya Mwisho ya Mashindano) ikilinganishwa na yale ya matokeo katika uwasilishaji ulioorodheshwa kabla ya tarehe ya mwisho ya mashindano. Tunaona ongezeko kubwa la utendaji kwenye seti ya majaribio ikilinganishwa na toleo letu la awali la NLLB-LLM2Vec, huku wastani wa macro F1 ukiongezeka kutoka 49.6 hadi 55.8. Uboreshaji huu unapita wastani wa macro F1 wa Msingi wa 50.9. Lugha zenye uboreshaji mkubwa kutokana na urekebishaji wa vigezo vya juu zimewekwa alama kwa herufi nzito.

Juhudi zetu maalum kwa lugha zinaboresha utendaji kwa NLLB-LLM2Vec. Tunaboresha tu kwenye seti ya dev bila kuangalia seti ya majaribio na tunapima seti ya majaribio mara moja tu mwishoni. Alama mpya zimeonyeshwa katika Jedwali 3

Tunaona kwamba wastani wa alama za F1 za jumla uliongezeka kutoka 49.6 hadi 55.8 ambao uko nyuma kidogo ya GPT-4o yenye wastani wa alama za F1 za jumla wa 56.9. NLLB-LLM2Vec pekee, bila mbinu yoyote ya mchanganyiko, inafanya vizuri zaidi kuliko alama ya Msingi ya RemBERT kwenye lugha 19 kati ya 28 na kwa wastani wa F1 wa jumla. Kwenye lugha chache inafanya vizuri zaidi kuliko mbinu ya awali ya Mchanganyiko, huku ongezeko muhimu zaidi likiwa kwenye Emakhuwa (vmw) kutoka 12.6 hadi 28.4. Hili lingeliweka timu yetu katika nafasi ya pili kwa lugha hii. Katika takriban nusu ya lugha kuna ongezeko la zaidi ya pointi 5 katika alama ya F1, ikionyesha umuhimu wa urekebishaji bora wa vigezo vya juu.

## 5 Hitimisho

Katika kazi hii, tunawasilisha mbinu yetu kwa Wimbo A wa Kazi 11 ya SemEval-2025 ya utambuzi wa hisia zenye lebo nyingi katika maandishi kwenye lugha 28. Tunafanya majaribio kwa mbinu mbili - udokezaji kwa mifano na GPT-4o na uboreshaji wa NLLB-LLM2Vec kwa adapta za LoRA, na kuwasilisha mchanganyiko wa hizi mbili kwa matokeo yetu bora. Modeli yetu inafanya vizuri zaidi kuliko matokeo ya Msingi katika lugha nyingi. Tunaona pia kwamba wastani wa alama za F1 ziko kwenye alama 50 za F1 na chini yake kwa lugha zenye rasilimali chache katika lugha za Kiafrika-Kiasia, Kiniger-Kongo na Kiaustronesia.

Pia tunawasilisha maboresho na uchambuzi kuhusu utendaji wa NLLB-LLM2Vec kwa kazi hii kwa kurekebisha vyema vigezo vya juu kwenye seti ya maendeleo. Hii inasababisha NLLB-LLM2Vec kushinda matokeo ya Msingi katika lugha 19, na utendaji wake unakaribia utendaji wa GPT-4o kwa wastani wa alama ya jumla ya F1 katika lugha zote. Kazi zaidi inaweza kufanywa ili kuboresha mbinu ya mchanganyiko ifanye kazi kwa ufasaha zaidi na kuchanganya matokeo ya GPT-4o na NLLB-LLM2Vec kwa kuzingatia seti ya maendeleo. Hii bila shaka itatoa matokeo bora kuliko uwasilishaji wetu ulioorodheshwa.

## Maelezo

* Kazi hii ilifanyika wakati wa mazoezi ya kazi huko Mila.

1 Msimbo wetu utapatikana hapa

## Marejeo

Frank A. Acheampong, Wenyu Chen, and Henry Nunoo-Mensah. 2020. Text-based emotion detection: Advances, challenges, and opportunities. Engineering Reports, 2(e12189).

Hassan Alhuzali and Sophia Ananiadou. 2021. SpanEmo: Casting multi-label emotion classification as span-prediction. In Proceedings of the 16th Conference of the European Chapter of the Association for Computational Linguistics: Main Volume, pages 1573–1584, Online. Association for Computational Linguistics.

Parishad BehnamGhader, Vaibhav Adlakha, Marius Mosbach, Dzmitry Bahdanau, Nicolas Chapados, and Siva Reddy. 2024. Llm2vec: Large language models are secretly powerful text encoders. Preprint, arXiv:2404.05961.

Tadesse Destaw Belay, Israel Abebe Azime, Abinew Ali Ayele, Grigori Sidorov, Dietrich Klakow, Philip Slusallek, Olga Kolesnikova, and Seid Muhie Yimam. 2025. Evaluating the capabilities of large language models for multi-label emotion understanding. In Tom B. Brown, Benjamin Mann, Nick Ryder, Melanie Subbiah, Jared Kaplan, Prafulla Dhariwal, Arvind Neelakantan, Pranav Shyam, Girish Sastry, Amanda Askell, Sandhini Agarwal, Ariel Herbert-Voss, Gretchen Krueger, Tom Henighan, Rewon Child, Aditya Ramesh, Daniel M. Ziegler, Jeffrey Wu, Clemens Winter, Christopher Hesse, Mark Chen, Eric Sigler, Mateusz Litwin, Scott Gray, Benjamin Chess, Jack Clark, Christopher Berner, Sam McCandlish, Alec Radford, Ilya Sutskever, and Dario Amodei. 2020. Language models are few-shot learners. CoRR, abs/2005.14165.

Ankush Chatterjee, Umang Gupta, Manoj Kumar Chinnakotla, Radhakrishnan Srikanth, Michel Galley, and Puneet Agrawal. 2019. Understanding emotions in text using deep learning and big data. Computers in Human Behavior, 93:309–317.

Hyung Won Chung, Thibault Fevry, Henry Tsai, Melvin Johnson, and Sebastian Ruder. 2021. Rethinking embedding coupling in pre-trained language models. In International Conference on Learning Representations.

Alexis Conneau, Kartikay Khandelwal, Naman Goyal, Vishrav Chaudhary, Guillaume Wenzek, Francisco Guzmán, Edouard Grave, Myle Ott, Luke Zettlemoyer, and Veselin Stoyanov. 2020. Unsupervised cross-lingual representation learning at scale. In Proceedings of the 58th Annual Meeting of the Association for Computational Linguistics, pages 8440–8451, Online. Association for Computational Linguistics.

Avishek Das, Omar Sharif, Mohammed Moshiul Hoque, and Iqbal H. Sarker. 2021. Emotion classification in a resource constrained language using transformer-based approach. In Proceedings of the 2021 Conference of the North American Chapter of the Association for Computational Linguistics: Student Research Workshop, pages 150–158, Online. Association for Computational Linguistics.

Tim Dettmers, Artidoro Pagnoni, Ari Holtzman, and Luke Zettlemoyer. 2023. QLoRA: Efficient fine-tuning of quantized LLMs. In Thirty-seventh Conference on Neural Information Processing Systems.

Jacob Devlin, Ming-Wei Chang, Kenton Lee, and Kristina Toutanova. 2019. BERT: Pre-training of deep bidirectional transformers for language understanding. In Proceedings of the 2019 Conference of the North American Chapter of the Association for Computational Linguistics: Human Language Technologies, Volume 1 (Long and Short Papers), pages 4171–4186, Minneapolis, Minnesota. Association for Computational Linguistics.

Paul Ekman. 1992. Are there basic emotions? Psychological Review, 99(3):550–553.

Paul Ekman. 1999. Basic emotions. In Tim Dalgleish and Mick J. Power, editors, Handbook of Cognition and Emotion, pages 45–60. John Wiley & Sons Ltd.

Chenyang Huang, Amine Trabelsi, Xuebin Qin, Nawshad Farruque, Lili Mou, and Osmar Zaïane. 2021. Seq2Emo: A sequence to multi-label emotion classification model. In Proceedings of the 2021 Conference of the North American Chapter of the Association for Computational Linguistics: Human Language Technologies, pages 4717–4724, Online. Association for Computational Linguistics.

Roman Kazakov, Kseniia Petukhova, and Ekaterina Kochmar. 2024. PetKaz at SemEval-2024 task 3: Advancing emotion classification with an LLM for emotion-cause pair extraction in conversations. In Proceedings of the 18th International Workshop on Semantic Evaluation (SemEval-2024), pages 1127–1134, Mexico City, Mexico. Association for Computational Linguistics.

Bernhard Kratzwald, Suzana Ilić, Mathias Kraus, Stefan Feuerriegel, and Helmut Prendinger. 2018. Deep learning for affective computing: Text-based emotion recognition in decision support. Decision Support Systems, 115:24–35.

Xi Victoria Lin, Todor Mihaylov, Mikel Artetxe, Tianlu Wang, Shuohui Chen, Daniel Simig, Myle Ott, Naman Goyal, Shruti Bhosale, Jingfei Du, Ramakanth Pasunuru, Sam Shleifer, Punit Singh Koura, Vishrav Chaudhary, Brian O'Horo, Jeff Wang, Luke Zettlemoyer, Zornitsa Kozareva, Mona T. Diab, Veselin Stoyanov, and Xian Li. 2021. Few-shot learning with multilingual language models. CoRR, abs/2112.10668.

Meta AI. 2024. Llama 3 model card.

Saif Mohammad, Felipe Bravo-Marquez, Mohammad Salameh, and Svetlana Kiritchenko. 2018. SemEval-2018 task 1: Affect in tweets. In Proceedings of the 12th International Workshop on Semantic Evaluation, pages 1–17, New Orleans, Louisiana. Association for Computational Linguistics.

Shamsuddeen Hassan Muhammad, Nedjma Ousidhoum, Idris Abdulmumin, Jan Philip Wahle, Terry Ruas, Meriem Beloucif, Christine de Kock, Nirmal Surange, Daniela Teodorescu, Ibrahim Said Ahmad, David Ifeoluwa Adelani, Alham Fikri Aji, Felermino D. M. A. Ali, Ilseyar Alimova, Vladimir Araujo, Nikolay Babakov, Naomi Baes, Ana-Maria Bucur, Andiswa Bukula, Guanqun Cao, Rodrigo Tufino Cardenas, Rendi Chevi, Chiamaka Ijeoma Chukwuneke, Alexandra Ciobotaru, Daryna Dementieva, Murja Sani Gadanya, Robert Geislinger, Bela Gipp, Oumaima Hourrane, Oana Ignat, Falalu Ibrahim Lawan, Rooweither Mabuya, Rahmad Mahendra, Vukosi Marivate, Andrew Piper, Alexander Panchenko, Charles Henrique Porto Ferreira, Vitaly Protasov, Samuel Rutunda, Manish Shrivastava, Aura Cristina Udrea, Lilian Diana Awuor Wanzare, Sophie Wu, Florian Valentin Wunderlich, Hanif Muhammad Zhafran, Tianhui Zhang, Yi Zhou, and Saif M. Mohammad. 2025a. Brighter: Bridging the gap in human-annotated textual emotion recognition datasets for 28 languages. Preprint, arXiv:2502.11926.

Shamsuddeen Hassan Muhammad, Nedjma Ousidhoum, Idris Abdulmumin, Seid Muhie Yimam, Jan Philip Wahle, Terry Ruas, Meriem Beloucif, Christine De Kock, Tadesse Destaw Belay, Ibrahim Said Ahmad, Nirmal Surange, Daniela Teodorescu, David Ifeoluwa Adelani, Alham Fikri Aji, Felermino Ali, Vladimir Araujo, Abinew Ali Ayele, Oana Ignat, Alexander Panchenko, Yi Zhou, and Saif M. Mohammad. 2025b. SemEval task 11: Bridging the gap in text-based emotion detection. In Proceedings of the 19th International Workshop on Semantic Evaluation (SemEval-2025), Vienna, Austria. Association for Computational Linguistics.

Pankaj Nandwani and Raksha Verma. 2021. A review on sentiment analysis and emotion detection from text. Social Network Analysis and Mining, 11(1):81.

OpenAI. 2024. Hello gpt-4o. Online. Accessed: 2025-02-25.

OpenAI, Josh Achiam, Steven Adler, Sandhini Agarwal, Lama Ahmad, Ilge Akkaya, Florencia Leoni Aleman, Diogo Almeida, Janko Altenschmidt, Sam Altman, Shyamal Anadkat, Red Avila, Igor Babuschkin, Suchir Balaji, Valerie Balcom, Paul Baltescu, Haiming Bao, Mohammad Bavarian, Jeff Belgum, Irwan Bello, Jake Berdine, Gabriel Bernadett-Shapiro, Christopher Berner, Lenny Bogdonoff, Oleg Boiko, Madelaine Boyd, Anna-Luisa Brakman, Greg Brockman, Tim Brooks, Miles Brundage, Kevin Button, Trevor Cai, Rosie Campbell, Andrew Cann, Brittany Carey, Chelsea Carlson, Rory Carmichael, Brooke Chan, Che Chang, Fotis Chantzis, Derek Chen, Sully Chen, Ruby Chen, Jason Chen, Mark Chen, Ben Chess, Chester Cho, Casey Chu, Hyung Won Chung, Dave Cummings, Jeremiah Currier, Yunxing Dai, Cory Decareaux, Thomas Degry, Noah Deutsch, Damien Deville, Arka Dhar, David Dohan, Steve Dowling, Sheila Dunning, Adrien Ecoffet, Atty Eleti, Tyna Eloundou, David Farhi, Liam Fedus, Niko Felix, Simón Posada Fishman, Juston Forte, Isabella Fulford, Leo Gao, Elie Georges, Christian Gibson, Vik Goel, Tarun Gogineni, Gabriel Goh, Rapha Gontijo-Lopes, Jonathan Gordon, Morgan Grafstein, Scott Gray, Ryan Greene, Joshua Gross, Shixiang Shane Gu, Yufei Guo, Chris Hallacy, Jesse Han, Jeff Harris, Yuchen He, Mike Heaton, Johannes Heidecke, Chris Hesse, Alan Hickey, Wade Hickey, Peter Hoeschele, Brandon Houghton, Kenny Hsu, Shengli Hu, Xin Hu, Joost Huizinga, Shantanu Jain, Shawn Jain, Joanne Jang, Angela Jiang, Roger Jiang, Haozhun Jin, Denny Jin, Shino Jomoto, Billie Jonn, Heewoo Jun, Tomer Kaftan, Łukasz Kaiser, Ali Kamali, Ingmar Kanitscheider, Nitish Shirish Keskar, Tabarak Khan, Logan Kilpatrick, Jong Wook Kim, Christina Kim, Yongjik Kim, Jan Hendrik Kirchner, Jamie Kiros, Matt Knight, Daniel Kokotajlo, Łukasz Kondraciuk, Andrew Kondrich, Aris Konstantinidis, Kyle Kosic, Gretchen Krueger, Vishal Kuo, Michael Lampe, Ikai Lan, Teddy Lee, Jan Leike, Jade Leung, Daniel Levy, Chak Ming Li, Rachel Lim, Molly Lin, Stephanie Lin, Mateusz Litwin, Theresa Lopez, Ryan Lowe, Patricia Lue, Anna Makanju, Kim Malfacini, Sam Manning, Todor Markov, Yaniv Markovski, Bianca Martin, Katie Mayer, Andrew Mayne, Bob McGrew, Scott Mayer McKinney, Christine McLeavey, Paul McMillan, Jake McNeil, David Medina, Aalok Mehta, Jacob Menick, Luke Metz, Andrey Mishchenko, Pamela Mishkin, Vinnie Monaco, Evan Morikawa, Daniel Mossing, Tong Mu, Mira Murati, Oleg Murk, David Mély, Ashvin Nair, Reiichiro Nakano, Rajeev Nayak, Arvind Neelakantan, Richard Ngo, Hyeonwoo Noh, Long Ouyang, Cullen O'Keefe, Jakub Pachocki, Alex Paino, Joe Palermo, Ashley Pantuliano, Giambattista Parascandolo, Joel Parish, Emy Parparita, Alex Passos, Mikhail Pavlov, Andrew Peng, Adam Perelman, Filipe de Avila Belbute Peres, Michael Petrov, Henrique Ponde de Oliveira Pinto, Michael, Pokorny, Michelle Pokrass, Vitchyr H. Pong, Tolly Powell, Alethea Power, Boris Power, Elizabeth Proehl, Raul Puri, Alec Radford, Jack Rae, Aditya Ramesh, Cameron Raymond, Francis Real, Kendra Rimbach, Carl Ross, Bob Rotsted, Henri Roussez, Nick Ryder, Mario Saltarelli, Ted Sanders, Shibani Santurkar, Girish Sastry, Heather Schmidt, David Schnurr, John Schulman, Daniel Selsam, Kyla Sheppard, Toki Sherbakov, Jessica Shieh, Sarah Shoker, Pranav Shyam, Szymon Sidor, Eric Sigler, Maddie Simens, Jordan Sitkin, Katarina Slama, Ian Sohl, Benjamin Sokolowsky, Yang Song, Natalie Staudacher, Felipe Petroski Such, Natalie Summers, Ilya Sutskever, Jie Tang, Nikolas Tezak, Madeleine B. Thompson, Phil Tillet, Amin Tootoonchian, Elizabeth Tseng, Preston Tuggle, Nick Turley, Jerry Tworek, Juan Felipe Cerón Uribe, Andrea Vallone, Arun Vijayvergiya, Chelsea Voss, Carroll Wainwright, Justin Jay Wang, Alvin Wang, Ben Wang, Jonathan Ward, Jason Wei, CJ Weinmann, Akila Welihinda, Peter Welinder, Jiayi Weng, Lilian Weng, Matt Wiethoff, Dave Willner, Clemens Winter, Samuel Wolrich, Hannah Wong, Lauren Workman, Sherwin Wu, Jeff Wu, Michael Wu, Kai Xiao, Tao Xu, Sarah Yoo, Kevin Yu, Qiming Yuan, Wojciech Zaremba, Rowan Zellers, Chong Zhang, Marvin Zhang, Shengjia Zhao, Tianhao Zheng, Juntang Zhuang, William Zhuk, and Barret Zoph. 2024. Gpt-4 technical report. Preprint, arXiv:2303.08774.

Flor Miriam Plaza-del Arco, María-Teresa MartínValdivia, and Roman Klinger. 2022. Natural language inference prompts for zero-shot emotion classification in text across corpora. In Proceedings of the 29th International Conference on Computational Linguistics, pages 6805–6817, Gyeongju, Republic of Korea. International Committee on Computational Linguistics.

Fabian David Schmidt, Philipp Borchert, Ivan Vulić, and Goran Glavaš. 2024. Self-distillation for model stacking unlocks cross-lingual nlu in 200+ languages. Preprint, arXiv:2406.12739.

NLLB Team, Marta R. Costa-jussà, James Cross, Onur Çelebi, Maha Elbayad, Kenneth Heafield, Kevin Heffernan, Elahe Kalbassi, Janice Lam, Daniel Licht, Jean Maillard, Anna Sun, Skyler Wang, Guillaume Wenzek, Al Youngblood, Bapi Akula, Loic Barrault, Gabriel Mejia Gonzalez, Prangthip Hansanti, John Hoffman, Semarley Jarrett, Kaushik Ram Sadagopan, Dirk Rowe, Shannon Spruit, Chau Tran, Pierre Andrews, Necip Fazil Ayan, Shruti Bhosale, Sergey Edunov, Angela Fan, Cynthia Gao, Vedanuj Goswami, Francisco Guzmán, Philipp Koehn, Alexandre Mourachko, Christophe Ropers, Safiyyah Saleem, Holger Schwenk, and Jeff Wang. 2022. No language left behind: Scaling human-centered machine translation. Preprint, arXiv:2207.04672.

Fanfan Wang, Heqing Ma, Rui Xia, Jianfei Yu, and Erik Cambria. 2024. SemEval-2024 task 3: Multimodal emotion cause analysis in conversations. In Proceedings of the 18th International Workshop on Semantic Evaluation (SemEval-2024), pages 2039–2050, Mexico City, Mexico. Association for Computational Linguistics.
