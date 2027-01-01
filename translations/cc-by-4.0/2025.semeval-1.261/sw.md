> Machine translation (sw) of "HausaNLP at SemEval-2025 Task 11: Advancing Hausa Text-based Emotion Detection" by Sani Abdullahi Sani, Salim Abubakar, Falalu Ibrahim Lawan, Abdulhamid Abubakar, Maryam Bala, https://aclanthology.org/2025.semeval-1.261/, licensed Creative Commons Attribution 4.0 International (https://creativecommons.org/licenses/by/4.0/). Translation by Ernst van Gassen (Arktos AI Lab), made with open models (fix-mistral-small3.2-24b, fix-qwen3.6-27b, glossary, madlad-7b, rescue-deepseek-v4-pro-bank); checked against the original by automated review, and sentences with errors were replaced by another open-model translation; not reviewed by a human; changes were made.

## HausaNLP katika SemEval-2025 Kazi 11: Kuendeleza Utambuzi wa Hisia unaotokana na Maandishi ya Hausa

Sani Abdullahi Sani, Salim Abubakar, Falalu Ibrahim Lawan, Abdulhamid Abubakar, Maryam Bala

**Taasisi**  
Sani Abdullahi Sani1,2, Salim Abubakar1,3, Falalu Ibrahim Lawan1,4,  
Abdulhamid Abubakar1, Maryam Bala1  
1HausaNLP, 2University of the Witwatersrand, 3Federal Polytechnic Daura, 4Kaduna State University  
correspondence: 

## Muhtasari

Makala hii inawasilisha mbinu yetu ya utambuzi wa hisia zenye lebo nyingi katika Hausa, lugha ya Afrika yenye rasilimali chache, kama sehemu ya SemEval Mkondo A. Tuliiboresha AfriBERTa, modeli inayotegemea transfoma iliyofunzwa awali kwa lugha za Afrika, ili kuainisha maandishi ya Hausa katika hisia sita: hasira, karaha, hofu, furaha, huzuni, na mshangao. Mbinu yetu ilijumuisha usindikaji wa awali wa data, utokenishaji, na uboreshaji wa modeli kwa kutumia API ya Hugging Face Trainer. Mfumo ulipata usahihi wa uthibitishaji wa 74.00%, na alama ya F1 ya 73.50%, ikionyesha ufanisi wa modeli zinazotegemea transfoma kwa utambuzi wa hisia katika lugha zenye rasilimali chache.

## 1 Utangulizi

Utambuzi wa hisia katika maandishi ni kazi ya msingi ya Uchakataji wa Lugha Asilia (NLP) yenye matumizi makubwa katika uchambuzi wa hisia, ufuatiliaji wa mitandao ya kijamii, na usaidizi wa afya ya akili. Ingawa maendeleo makubwa yamefanyika katika lugha zenye rasilimali nyingi, lugha zenye rasilimali chache kama Hausa bado hazijawakilishwa vya kutosha katika mazingira ya NLP. Mojawapo ya changamoto kuu ni upatikanaji mdogo wa seti za data za Hausa zilizofafanuliwa kwa ajili ya utambuzi wa hisia, jambo linalozuia uundaji wa modeli imara. Kazi hii inalenga kuziba pengo hili kwa kutumia seti mpya ya data inayoitwa BRIGHTER na (Muhammad et al., 2025a) na kuboresha modeli inayotegemea transfoma kwa utambuzi wa hisia zenye lebo nyingi katika Hausa.

Uhaba wa misamiati ya kina ya hisia na korasi zilizofafanuliwa hufanya iwe vigumu kuunda na kutathmini mifumo ya utambuzi wa hisia kwa lugha zenye rasilimali chache (Kabir et al., 2023; Al-Wesabi et al., 2023; Raychawdhary et al., 2023a). Zaidi ya hayo, lugha hizi zinaonyesha tofauti nyingi za kimofolojia, sintaksi, na semantiki ambazo hazijakamatwa vizuri na modeli zilizofunzwa kwa lugha zenye rasilimali nyingi (Marreddy et al., 2022; V R et al., 2023). Hali ya uchanganyaji-msimbo, ambapo lugha nyingi hutumika ndani ya maandishi yale yale, huongeza safu nyingine ya utata katika utambuzi wa hisia katika mazingira yenye utofauti wa lugha (Raychawdhary et al., 2023a; Sonu et al., 2022).

Mbinu yetu inatumia AfriBERTa, modeli ya Transformer iliyofunzwa mahususi kwa lugha za Afrika, iliyorekebishwa kwa uainishaji wa hisia wa madarasa mengi. Data ya maandishi inachakatwa awali, inagawanywa vipande kwa kutumia kigawanyaji cha AfriBERTa, na modeli inarekebishwa kwenye seti ya data ya BRIGHTER Hausa. Kazi hii inachangia katika kundi linalokua la utafiti kuhusu utambuzi wa hisia katika lugha zenye rasilimali chache kwa kuonyesha mbinu bora za kurekebisha modeli za Transformer kwa Hausa. Matokeo yetu yanaangazia uwezo wa kutumia modeli zilizofunzwa awali kama AfriBERTa (Ogueji et al., 2021) kwa kazi za utambuzi wa hisia katika lugha za Afrika zenye rasilimali chache.

## 2 Usuli

## 2.1 Mpangilio wa Kazi

SemEval-2024 Track A, ambayo ni kazi ya Utambuzi wa Hisia kwa Lebo Nyingi chini ya Task 11: Bridging the Gap in Text-Based Emotion Detection (Muhammad et al., 2025b) inalenga kuainisha maandishi kutoka lugha nyingi katika makundi sita ya hisia: hasira, karaha, hofu, furaha, huzuni, na mshangao. Ingawa kazi hii inahusisha anuwai pana ya lugha, timu yetu (HausaNLP) ilichagua kujikita katika Kihausa, lugha ya Kichadi inayozungumzwa sana kote Afrika Magharibi na Kati na takriban watu milioni 88, wakiwemo wazungumzaji asilia milioni 54 na watumiaji wa lugha ya pili milioni 34 hasa nchini Nigeria, Niger, na nchi jirani (Wolff, 2024; Eberhard et al., 2024). Ingizo la mfumo ni sampuli ya maandishi katika Kihausa, na matokeo ni vekta iliyosimbwa kwa njia ya one-hot inayoonyesha uwepo au kutokuwepo kwa kila hisia. Kazi hii ni changamoto hasa kutokana na utata wa kujieleza kwa hisia katika Kihausa, pamoja na upatikanaji mdogo wa data iliyofafanuliwa kwa lugha zenye rasilimali chache.

## 2.2 Seti za Data

Seti ya data ya Kihausa imegawanywa katika sehemu tatu: mafunzo, uthibitishaji, na majaribio. Seti ya mafunzo ina takriban sampuli 2,145, seti ya uthibitishaji ina sampuli 356, na seti ya majaribio ina sampuli 1,080. Usambazaji kamili wa seti ya data unaonyeshwa katika Picha 1. Kila sampuli imefafanuliwa kwa lebo moja au zaidi za hisia, zikiwakilishwa kama vekta iliyosimbwa kwa njia ya one-hot kama inavyoonyeshwa katika 1. Seti ya data inaonyesha ukosefu fulani wa uwiano wa darasa, huku hisia fulani (k.m., shangwe na huzuni) zikiwa nyingi zaidi kuliko nyingine (k.m., woga na karaha). Ukosefu huu wa uwiano ulileta changamoto wakati wa mafunzo na tathmini ya modeli.

## 3 Kazi Zinazohusiana

Watafiti kadhaa wamependekeza mbinu bunifu kushughulikia changamoto za utambuzi wa hisia katika mazingira yenye rasilimali chache. Juhudi za kuunda na kufafanua seti za data kwa lugha zenye rasilimali chache zinajumuisha Kazi ya Pamoja ya AfriSenti-SemEval 2023, ambayo ilitoa seti za data zilizofafanuliwa kwa lugha kama Hausa na Igbo (Raychawdhary et al., 2023a). Mbinu kama vile ujifunzaji wa mifano michache na ujifunzaji bila mfano zimetumika kuongeza seti za data na kuboresha utendaji wa modeli katika mazingira yenye uhaba wa data (Agarwal and Abbas, 2025; Hasan et al., 2024).

Modeli zilizofunzwa awali kama mBERT, XLM-R, na BanglaBERT zimeboreshwa kwa lugha maalum zenye rasilimali chache, ikionyesha ubora ulioboreshwa katika kazi za kutambua hisia (Raychawdhary et al., 2023b; Kabir et al., 2023; Raychawdhary et al., 2024). Modeli mseto zinazochanganya vipengele vya msamiati na Transformer pia zimechunguzwa ili kuimarisha usahihi wa uainishaji wa hisia (Kabir et al., 2023). Mbinu za hali ya juu kama vile matumizi ya modeli za kujifunza kwa kina (k.m., CNN, DNN) na mbinu mseto (k.m., TCSO-DGNN) zimependekezwa ili kunasa vyema nuances za kihisia katika maandishi (Jadon and Kumar, 2023; Bao and Su, 0).

AfriBERTa, modeli ya Transformer iliyofunzwa awali kwenye korasi mbalimbali za lugha za Afrika, imeonyesha matokeo ya kuahidi kwa kazi kama vile uainishaji wa maandishi na utambuzi wa huluki zenye majina katika Hausa na lugha nyingine za Afrika (Ogueji et al., 2021). Kazi yetu inajenga juu ya maendeleo haya kwa kuboresha AfriBERTa kwa ajili ya utambuzi wa hisia katika Hausa, ikishughulikia changamoto za kipekee za uchakataji wa lugha yenye rasilimali chache.

Mielekeo ya baadaye katika uwanja huu inajumuisha utambuzi wa hisia wa aina nyingi unaojumuisha aina za data za ziada (k.m., sauti, video) ili kukamilisha uchanganuzi wa maandishi (Sarbazi-Azad et al., 2021; Wang na Zhang, 2025), kuunda modeli za kati ya lugha na za lugha nyingi zinazoweza kujumlisha katika lugha nyingi zenye rasilimali chache (Raychawdhary et al., 2023b, 2024), na kushughulikia mazingatio ya kimaadili yanayohusiana na faragha ya data, upendeleo, na utekelezaji wa mifumo ya utambuzi wa hisia katika miktadha mbalimbali ya kitamaduni (Agarwal na Abbas, 2025).

p02-01.png

Kielelezo 1: Usambazaji wa Hisia katika Seti ya Data ya Hausa

## 4 Mbinu - Mpangilio wa Majaribio

## 4.1 Maandalizi ya Data na Usindikaji wa Awali

Ili kuandaa data kwa ajili ya mafunzo, mnyororo wa usindikaji wa awali ulitekelezwa. Kwanza, data ya maandishi ilisafishwa kwa kuibadilisha kuwa herufi ndogo na kuondoa nafasi za ziada. Hatua hii ilihakikisha uthabiti katika umbizo la maandishi na kuboresha ugawanyaji wa vipashio. Kisha, lebo zilizosimbwa kwa njia ya one-hot zilipangwa kwa lebo moja kamili inayowakilisha hisia kuu kwa kila sampuli ya maandishi. Mabadiliko haya yalirahisisha kazi ya uainishaji kuwa tatizo la madarasa mengi lenye madarasa sita.

## 4.2 Ugawanyaji wa Vipashio na Uumbizaji wa Seti ya Data

Data ya maandishi iliyochakatwa iligawanywa vipashio kwa kutumia kigawanyaji cha AfriBERTa, kigawanyaji kilichofunzwa awali kilichoundwa mahsusi kwa lugha za Afrika, ikiwemo Kihausa. Kigawanyaji kilisanidiwa kukata mfuatano mrefu zaidi ya vipashio msingi 128 na kuongeza pedi kwa mfuatano mfupi ili kuhakikisha ukubwa sawa wa ingizo. Seti ya data iliyogawanywa vipashio kisha iliumbizwa kuwa tensa za PyTorch, zilizo na safu wima za input_ids, attention_mask, na label. Hatua hii ilitayarisha data kwa ajili ya kuingizwa kwenye modeli ya Transformer.

Jedwali la 1: Mifano ya Maingizo kutoka Seti ya Data ya Utambuzi wa Hisia za Kihausa

p03-01.png

p03-02.png

Kielelezo cha 2: Utambuzi wa Hisia wenye Lebo Nyingi - Muhtasari wa Mfumo

## 4.3 Uchaguzi wa Modeli na Uboreshaji

Modeli ya AfriBERTa Small, toleo fupi la usanifu wa AfriBERTa, ilichaguliwa kwa kazi hii hasa kwa sababu ya ukomo wa kompyuta. Modeli iliboreshwa kwa uainishaji wa mfuatano ikiwa na lebo sita za matokeo zinazolingana na hisia sita.

Mchakato wa uboreshaji ulifanywa kwa kutumia API ya Hugging Face Trainer. Vigezo vya mafunzo viliwekwa kwa kiwango cha ujifunzaji cha 2e-5, ukubwa wa kundi wa 8, na epoki 5. Ili kuboresha mafunzo, ushabaha mchanganyiko (fp16) uliwezeshwa, na ratiba ya kupasha joto yenye hatua 500 ilitumika ili kuongeza kiwango cha ujifunzaji hatua kwa hatua mwanzoni mwa mafunzo.

Modeli ilitathminiwa kwenye seti ya uthibitishaji baada ya kila epoka, na modeli bora ilihifadhiwa kulingana na usahihi wa uthibitishaji.

## 4.4 Vipimo vya Tathmini

Wakati wa mafunzo, utendaji wa modeli ulitathminiwa kwa kutumia vipimo vya kawaida vya uainishaji: usahihi, ushabaha, kumbuko tambuzi, na alama ya F1. Vipimo hivi vilihesabiwa kwa kutumia kitendaji cha classification_report kutoka maktaba ya sklearn.metrics. Tathmini ilifanywa kwenye seti ya uthibitishaji baada ya kila epoka ili kufuatilia maendeleo ya modeli na kuhakikisha kuwa inajifunza kwa ufanisi.

## 4.5 Kuhifadhi Modeli na Makisio

Baada ya uboreshaji, modeli yenye utendaji bora ilihifadhiwa kwenye diski kwa matumizi ya baadaye. Modeli na kigawanyaji maneno vilihifadhiwa. Kwa makisio, modeli ilipakiwa kwa kutumia API ya pipeline ya Hugging Face, ambayo imerahisisha mchakato wa kufanya utabiri kwenye sampuli mpya za maandishi. Modeli ilijaribiwa kwenye sampuli ya maandishi ya Kihausa, na hisia iliyotabiriwa ilionyeshwa.

## 4.6 Utabiri wa Seti ya Majaribio

Ili kutathmini utendaji wa modeli kwenye data isiyoonekana na kuwasilisha kwa SemEval 2025 Task 11, utabiri ulifanywa kwenye seti ya majaribio. Seti ya majaribio ilipakiwa kutoka faili ya CSV, na modeli ilitabiri hisia kuu kwa kila sampuli ya maandishi. Utabiri ulibadilishwa kuwa lebo zilizosimbwa kwa njia ya one-hot na kuhifadhiwa tena kwenye faili mpya ya CSV. Faili hii ilikuwa na sampuli za awali za maandishi pamoja na lebo za hisia zilizotabiriwa, ikiruhusu uchambuzi na tathmini zaidi.

Jedwali 2: Vipimo vya Mafunzo na Uthibitishaji kwa Modeli ya AfriBERTa Iliyoboreshwa

p04-01.png

p04-02.png

Kielelezo 3: Ulinganisho wa Hasara ya Mafunzo na Uthibitishaji Katika Vipindi: Grafu inaonyesha maendeleo ya hasara ya mafunzo na uthibitishaji katika vipindi vitano. Hasara ya mafunzo inapungua kwa kasi, ikionyesha kuwa modeli inajifunza kutoka kwa data. Hata hivyo, hasara ya uthibitishaji awali inapungua lakini baadaye inabadilikabadilika, ikipendekeza uwezekano wa ufaafu kupita kiasi au tofauti katika utendaji wa ujumlishaji.

## 5 Matokeo na Mjadala

Modeli ya AfriBERTa iliyoboreshwa ilionyesha uboreshaji thabiti katika epoki za mafunzo, kama inavyoonyeshwa katika Jedwali 2. Modeli ilifikia utendaji wake bora katika epoki ya tano, ikiwa na usahihi wa mafunzo wa 74.16% na alama ya F1 ya 73.93%. Alama za ushabaha na kumbuko tambuzi pia zilikuwa imara, kwa 75.15% na 73.48%, mtawalia. Matokeo haya yanaonyesha kuwa modeli ilijifunza kwa ufanisi kuainisha hisia katika maandishi ya Hausa, licha ya changamoto zilizoletwa na ukosefu wa uwiano wa darasa na datataka.

Zaidi ya hayo, modeli ilionyesha maendeleo thabiti, hasara ya mafunzo ikipungua kutoka 1.5168 katika epoki ya kwanza hadi 0.3385 katika epoki ya tano. Hasara ya uthibitishaji pia ilipungua mwanzoni lakini ilitulia karibu 0.8393 katika epoki ya mwisho, ikidokeza kuwa modeli ilifikia hatua ya muunganiko. Utendaji wa modeli kwenye seti ya uthibitishaji uliendana na matokeo ya mafunzo, ukifikia usahihi wa 74.00% na alama ya F1 ya 73.50%, ikionyesha uwezo wake wa kujumlisha kwa data isiyoonekana.

Modeli ilifanya vizuri hasa kwenye hisia kama vile shangwe na huzuni, ambazo zilikuwa nyingi zaidi katika seti ya data. Hata hivyo, ilishindwa kidogo na hisia zisizowakilishwa vizuri kama vile hofu na karaha, labda kutokana na uwakilishi wao mdogo katika data zoezi. Hii inaangazia umuhimu wa kushughulikia ukosefu wa usawa wa darasa katika kazi za baadaye, ikiwezekana kupitia mbinu kama vile ujalizaji data au dhima za kubaini kasoro zilizopimwa. Kwa ujumla, matokeo yanasisitiza ufanisi wa AfriBERTa kwa utambuzi wa hisia katika lugha zenye rasilimali chache na kutoa msingi imara kwa utafiti wa baadaye katika kikoa hiki.

## 6 Hitimisho

Katika kazi hii, tuliiboresha modeli ya AfriBERTa kwa utambuzi wa hisia zenye lebo nyingi katika maandishi ya Hausa, na kufikia usahihi wa 74.00% na alama ya F1 ya 73.50%. Modeli ilifanya vizuri kwenye hisia zilizoenea kama vile furaha na huzuni lakini ilitatizika na hisia zisizowakilishwa vya kutosha kama vile hofu na karaha, ikionyesha changamoto ya ukosefu wa usawa wa darasa. Mbinu yetu inaonyesha ufanisi wa modeli zinazotegemea transfoma kwa kazi za lugha zenye rasilimali chache. Kazi ya baadaye inaweza kushughulikia ukosefu wa usawa wa darasa kupitia ujalizaji data au dhima za kubaini kasoro zilizopimwa na kupanua kazi hii kwa lugha nyingine za Afrika. Utafiti huu unatoa msingi imara kwa utambuzi wa hisia katika Hausa na unachangia katika ukuzaji wa mifumo jumuishi ya NLP.

## 7 Ukomo

Upungufu mkubwa wa kazi hii ni utofauti wa lahaja za lugha ya Hausa. Seti ya data inawakilisha hasa Kihausa sanifu, ambacho huenda kisijumlishe vizuri lahaja za kieneo au tofauti zisizo rasmi zinazotumika sana katika mitandao ya kijamii na mazingira ya mazungumzo. Hii inaweza kusababisha uainishaji mbaya wa hisia wakati wa kuchakata maandishi kutoka lahaja zisizowakilishwa vya kutosha.

Changamoto nyingine ni ujumla wa seti ya data. Ingawa seti ya data imeratibiwa kwa uangalifu, huenda isinase kikamilifu utofauti wa hisia zinazoonyeshwa katika miktadha tofauti, kama vile kejeli, mchanganyiko wa msimbo na Kiingereza au Kiarabu, na misemo mahususi ya kitamaduni. Hii inapunguza uthabiti wa modeli inapotumika kwa data isiyoonekana ya ulimwengu halisi.

Zaidi ya hayo, vikwazo vya kikokotozi viliathiri uchaguzi wa AfriBERTa-small badala ya modeli kubwa zaidi za Transformer. Ingawa hii inahakikisha ufanisi, inaweza kuja kwa gharama ya usahihi wa chini ikilinganishwa na modeli zenye uwezo wa juu zaidi. Uwiano wa kutoa-na-kuchukua kati ya ufanisi wa hesabu na utendaji wa modeli ni jambo muhimu la kuzingatia kwa utekelezaji wa vitendo.

Mwishowe, modeli za kujifunza kwa kina mara nyingi hukosa ufasirikaji, na hivyo kufanya iwe vigumu kueleza kwa nini hisia fulani ilitabiriwa. Hili linaweza kuleta changamoto katika matumizi yenye hatari kubwa, kama vile ufuatiliaji wa afya ya akili au utambuzi wa mgogoro, ambapo uwazi ni muhimu.

## Shukrani

Waandishi wanashukuru Google DeepMind kwa msaada wa fedha wa utafiti.

## Marejeo

Ritika Agarwal and Noorhan Abbas. 2025. Emotion detection in hindi language using gpt and bert. In Artificial Intelligence XLI, pages 105–118, Cham. Springer Nature Switzerland.

Fahd N. Al-Wesabi, Hala J. Alshahrani, Azza Elneil Osman, and Elmouez Samir Abd Elhameed. 2023. Low-resource language processing using improved deep learning with hunter–prey optimization algorithm. Mathematics, 11(21).

Dianqing Bao and Wen Su. 0. Optimizing deep learning-based natural language processing for sentiment analysis. International Journal of High Speed Electronics and Systems, 0(0):2540304.

David M. Eberhard, Gary F. Simons, and Charles D. Fennig. 2024. Ethnologue: Languages of the World, twenty-seventh edition. SIL International, Dallas, Texas. Online version: http://www.ethnologue.com.

Md. Arid Hasan, Shudipta Das, Afiyat Anjum, Firoj Alam, Anika Anjum, Avijit Sarker, and Sheak Rashed Haider Noori. 2024. Zero- and few-shot prompting with LLMs: A comparative study with fine-tuned models for Bangla sentiment analysis. In Proceedings of the 2024 Joint International Conference on Computational Linguistics, Language Resources and Evaluation (LREC-COLING 2024), pages 17808–17818, Torino, Italia. ELRA and ICCL.

Anil Kumar Jadon and Suresh Kumar. 2023. A comparative study of cnns and dnns for emotion detection from text using tf-idf. In 2023 International Conference on Advances in Computation, Communication and Information Technology (ICAICCIT), pages 1329–1334.

Ahasan Kabir, Animesh Roy, and Zaima Taheri. 2023. BEmoLexBERT: A hybrid model for multilabel textual emotion classification in Bangla by combining transformers with lexicon features. In Proceedings of the First Workshop on Bangla Language Processing (BLP-2023), pages 56–61, Singapore. Association for Computational Linguistics.

Mounika Marreddy, Subba Reddy Oota, Lakshmi Sireesha Vakada, Venkata Charan Chinni, and Radhika Mamidi. 2022. Am i a resource-poor language? data sets, embeddings, models and analysis for four different nlp tasks in telugu language. ACM Trans. Asian Low-Resour. Lang. Inf. Process., 22(1).

Shamsuddeen Hassan Muhammad, Nedjma Ousidhoum, Idris Abdulmumin, Jan Philip Wahle, Terry Ruas, Meriem Beloucif, Christine de Kock, Nirmal Surange, Daniela Teodorescu, Ibrahim Said Ahmad, David Ifeoluwa Adelani, Alham Fikri Aji, Felermino D. M. A. Ali, Ilseyar Alimova, Vladimir Araujo, Nikolay Babakov, Naomi Baes, Ana-Maria Bucur, Andiswa Bukula, Guanqun Cao, Rodrigo Tufino Cardenas, Rendi Chevi, Chiamaka Ijeoma Chukwuneke, Alexandra Ciobotaru, Daryna Dementieva, Murja Sani Gadanya, Robert Geislinger, Bela Gipp, Oumaima Hourrane, Oana Ignat, Falalu Ibrahim Lawan, Rooweither Mabuya, Rahmad Mahendra, Vukosi Marivate, Andrew Piper, Alexander Panchenko, Charles Henrique Porto Ferreira, Vitaly Protasov, Samuel Rutunda, Manish Shrivastava, Aura Cristina Udrea, Lilian Diana Awuor Wanzare, Sophie Wu, Florian Valentin Wunderlich, Hanif Muhammad Zhafran, Tianhui Zhang, Yi Zhou, and Saif M. Mohammad. 2025a. Brighter: Bridging the gap in human-annotated textual emotion recognition datasets for 28 languages. Preprint, arXiv:2502.11926.

Shamsuddeen Hassan Muhammad, Nedjma Ousidhoum, Idris Abdulmumin, Seid Muhie Yimam, Jan Philip Wahle, Terry Ruas, Meriem Beloucif, Christine De Kock, Tadesse Destaw Belay, Ibrahim Said Ahmad, Nirmal Surange, Daniela Teodorescu, David Ifeoluwa Adelani, Alham Fikri Aji, Felermino Ali, Vladimir Araujo, Abinew Ali Ayele, Oana Ignat, Alexander Panchenko, Yi Zhou, and Saif M. Mohammad. 2025b. SemEval task 11: Bridging the gap in text-based emotion detection. In Proceedings of the 19th International Workshop on Semantic Evaluation (SemEval-2025), Vienna, Austria. Association for Computational Linguistics.

Kelechi Ogueji, Yuxin Zhu, and Jimmy Lin. 2021. Small data? no problem! exploring the viability of pretrained multilingual language models for low-resourced languages. In Proceedings of the 1st Workshop on Multilingual Representation Learning, pages 116–126, Punta Cana, Dominican Republic. Association for Computational Linguistics.

Nilanjana Raychawdhary, Amit Das, Sutanu Bhattacharya, Gerry Dozier, and Cheryl D. Seals. 2024. Optimizing multilingual sentiment analysis in low-resource languages with adaptive pretraining and strategic language selection. In 2024 IEEE 3rd International Conference on Computing and Machine Intelligence (ICMI), pages 1–5.

Nilanjana Raychawdhary, Amit Das, Gerry Dozier, and Cheryl D. Seals. 2023a. Seals_Lab at SemEval-2023 task 12: Sentiment analysis for low-resource African languages, Hausa and Igbo. In Proceedings of the 17th International Workshop on Semantic Evaluation (SemEval-2023), pages 1508–1517, Toronto, Canada. Association for Computational Linguistics.

Nilanjana Raychawdhary, Nathaniel Hughes, Sutanu Bhattacharya, Gerry Dozier, and Cheryl D. Seals. 2023b. A transformer-based language model for sentiment classification and cross-linguistic generalization: Empowering low-resource african languages. In 2023 IEEE International Conference on Artificial Intelligence, Blockchain, and Internet of Things (AIBThings), pages 1–5.

Saeed Sarbazi-Azad, Ahmad Akbari, and Mohsen Khazeni. 2021. Exaaec: A new multi-label emotion classification corpus in arabic tweets. In 2021 11th International Conference on Computer Engineering and Knowledge (ICCKE), pages 465–470.

Sanket Sonu, Rejwanul Haque, Mohammed Hasanuzzaman, Paul Stynes, and Pramod Pathak. 2022. Identifying emotions in code mixed Hindi-English tweets. In Proceedings of the WILDRE-6 Workshop within the 13th Language Resources and Evaluation Conference, pages 35–41, Marseille, France. European Language Resources Association.

Girija V R, Sudha T, and Riboy Cheriyan. 2023. Analysis of sentiments in low resource languages: Challenges and solutions. In 2023 IEEE International Conference on Recent Advances in Systems Science and Engineering (RASSE), pages 1–6.

Jing Wang and Ci Zhang. 2025. Cross-modality fusion with eeg and text for enhanced emotion detection in english writing. Frontiers in Neurorobotics, 18.

H. Ekkehard Wolff. 2024. Hausa language. Encyclopedia Britannica. Accessed: 2024-10-13.
