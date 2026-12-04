> Machine translation (sw) of "Africa-Centric Self-Supervised Pretraining for Multilingual Speech Representation in a Sub-Saharan Context" by Antoine Caubrière, Elodie Gauthier, https://openreview.net/forum?id=zLOhcft2E7, licensed Creative Commons Attribution 4.0 International (https://creativecommons.org/licenses/by/4.0/). Translation by Ernst van Gassen (Arktos AI Lab), made with open models (fix-deepseek-v4-pro, glossary, madlad-7b, opus-mt, qwen3.6-27b); checked against the original by automated review, and sentences with errors were replaced by another open-model translation; not reviewed by a human; changes were made.

## Mafunzo ya awali ya kujisimamia yanayolenga Afrika kwa ajili ya uwakilishi wa usemi wa lugha nyingi katika mazingira ya kusini mwa jangwa la Sahara

Antoine Caubrière, Elodie Gauthier

**Taasisi**  
Antoine Caubrière & Elodie Gauthier, Orange Innovation, France  


## MUHTASARI

Tunawasilisha modeli ya kwanza ya usemi ya lugha nyingi inayojifunza yenyewe iliyozoezwa kwenye usemi wa Kiafrika pekee. Modeli hiyo ilijifunza kutoka kwa takriban masaa 60,000 ya vipande vya sauti visivyo na lebo katika lugha na lahaja 21 zinazozungumzwa katika Afrika Kusini mwa Sahara. Kwenye kikundi kidogo cha SSA cha seti ya data ya FLEURS-102, mbinu yetu inayotegemea usanifu wa HuBERT<sub>base</sub> (0.09B) inaonyesha matokeo ya ushindani, kwa kazi ya mkondo wa chini ya ASR, ikilinganishwa na modeli ya w2v-bert-51 (0.6B) iliyofunzwa awali iliyopendekezwa katika kipimo cha FLEURS, huku ikiwa na ufanisi zaidi kwa kutumia data pungufu mara 7 na vigezo vichache mara 6. Zaidi ya hayo, katika muktadha wa kazi ya mkondo wa chini ya LID, mbinu yetu inashinda usahihi wa vigezo vya msingi vya FLEURS kwa zaidi ya 22%.

## 1 UTANGULIZI

Mbinu maarufu za kujifunza kwa kujisimamia (SSL) zimeonyesha uwezo wake wa kushughulikia utambuzi wa usemi wa lugha nyingi (ASR) na zina uwezo wa kufikia utendaji bora (Conneau et al. (2021); Chung et al. (2021); Pratap et al. (2023)). Zinaruhusu modeli kufunzwa awali kwa kutumia kiasi kikubwa cha data isiyo na lebo, na kutoa uwakilishi wa sauti ulio na taarifa zaidi kwa ajili ya mafunzo ya modeli za kazi inayofuata, ikilinganishwa na vipengele vya kawaida kama vile MFCC au benki za vichujio. Modeli iliyofunzwa mapema inaweza kutumika kama kisimbaji cha hotuba kwa uboreshaji au kama kichota sifa kwa kufungia uzani wake wakati wa mafunzo ya kazi ya mkondo wa chini. Kwa vyovyote vile, utendaji wa modeli za kazi ya mkondo wa chini utaathiriwa na sifa za data ya hotuba inayotumika kwa mafunzo ya awali (Zhao & Zhang, 2022).

Ingawa Pires et al. (2019) tayari walionyesha, miaka mitano iliyopita, kwamba kuhamisha mafunzo kutoka lugha zenye rasilimali nyingi kwenda lugha zenye rasilimali chache ni kwa ufanisi zaidi wakati lugha zinashirikisha vipengele sawa vya kitipolojia na, baadaye, Joshi et al. (2020), walifichua kwamba 48% ya vipengele vya kitipolojia vilivyoorodheshwa katika mradi wa uainishaji wa World Atlas of Language Structures (WALS) havionekani katika seti za data, modeli nyingi za usemi za lugha nyingi zilizofunzwa mapema zilizotolewa hadharani leo bado hujifunza hasa kutoka lugha chache tu, na kusababisha uwakilishi wao kupita kiasi kwa gharama ya nyingine (Valk & Alumäe (2021); Conneau et al. (2022); Babu et al. (2022); Zhang et al. (2023)). Lugha za Afrika, ambazo zina sifa za kipekee na hazina rasilimali za kutosha, zinathiriwa sana na hali hii (Clements & Rialland (2007); Yadav & Sitaram (2022)).

Kwa bahati nzuri, lugha za Kiafrika zinapata umaarufu katika jamii ya NLP. Tafiti kadhaa zimeonyesha ufanisi wa modeli zilizofunzwa mapema zinazolenga Afrika, zikionyesha utendaji bora ikilinganishwa na modeli kubwa za lugha nyingi zilizofunzwa mapema ambazo kimsingi hufunzwa kwa Kiingereza (Ogueji et al. (2021); Adelani et al. (2022); Dossou et al. (2022); Adebara et al. (2022)). Katika usindikaji wa usemi, changamoto kadhaa na machapisho ya rasilimali mpya yameonekana hivi karibuni (Sikasote & Anastasopoulos (2021); Boito et al. (2022); Olatunji et al. (2023); Wanjawa et al. (2023)). Katika kazi ya ASR, Ritchie et al. (2022) walipata utendaji bora kwa lugha kadhaa za Afrika wakati wa kutumia mbinu za kujisimamia na uundaji wa modeli za lugha nyingi, ikilinganishwa na mbinu za jadi.

Kwa kuzingatia kazi hizi, tunashughulikia katika makala hii uwakilishi mdogo wa lugha za Afrika kwa kupendekeza modeli ya lugha nyingi ya usemi iliyoandaliwa awali mahsusi kwa ajili ya kutekeleza kazi za mkondo wa chini katika lugha za Afrika Kusini mwa Jangwa la Sahara (SSA), kwa kutumia tu data iliyosemwa kutoka eneo hili.

## 2 SETI ZA DATA

Isiyo na lebo Seti ya data iliyofunzwa awali tuliyounda inaundwa na rekodi za habari za utangazaji kutoka vyanzo mbalimbali vinavyopatikana kwa umma kwenye Wavuti, katika nchi kadhaa, wakati wa Mei 2023. Wakati mwingine, rekodi ileile ingepatikana kwa lugha tofauti zinazozungumzwa nchini. Data zilizokusanywa zilikuwa na rekodi za studio (mazingira yaliyodhibitiwa, mazungumzo yaliyoandaliwa) na mahojiano ya barabarani (mazingira yenye kelele, mazungumzo ya hiari). Mara kwa mara, jingles au nyimbo zilionekana katika maudhui ya sauti. Kwa hivyo, tulitumia zana ya kutambua shughuli ya sauti (VAD) (Bredin, 2023) ili kupata sehemu zinazojumuisha sauti tu. Hatimaye, tulikusanya seti ya data ambayo inajumuisha takriban masaa 60 000 ya sehemu za sauti na inafunika lugha 21 na lahaja zake. Kwa maelezo zaidi, angalia kiambatisho A.

Iliyo na Lebo Conneau et al. (2022) walitoa hadharani seti ya data ya usemi sambamba katika lugha 102 na kuipendekeza kama kigezo. Data zimegawanywa katika familia kuu saba, ikiwa ni pamoja na kundi la Afrika Kusini mwa Jangwa la Sahara. Kwa hivyo, tunatathmini mbinu yetu kwenye sehemu hii ndogo ya SSA (FLEURS<sub>SSA</sub>) ambayo imeundwa na lugha 20, ambazo 5 zipo katika seti yetu ya data iliyofunzwa awali.

## 3 MAJARIBIO

Majaribio yalifanyika kwa kutumia mbinu inayojulikana ya HuBERT (Hsu et al., 2021) na mpangilio wa msingi (vigezo vya 90M). Kazi ya mafunzo ya awali ilifanikishwa kwa kutumia data isiyo na lebo na zana ya fairseq (Ott et al., 2019) kupitia marudio mawili mfululizo kwenye GPU 4 za A100 40Gb. Mzunguko wa kwanza ulifunzwa kwa hatua 275k, ukitumia upangaji makundi wa K-means uliokokotolewa kwenye MFCC zilizotolewa kutoka kwenye seti ya mafunzo kama lebo za lengo. Mzunguko wa pili ulifunzwa kwa hatua 500k, na ulitumia upachikaji kutoka kwenye tabaka la 6 la Transformer kwa kutumia masaa 600 ya seti ya mafunzo. Uwiano kati ya lugha umehifadhiwa. Modeli iliyofunzwa awali iliyopatikana hatimaye inapatikana kwa umma.

Kwa mafunzo ya kazi ya mkondo wa chini, tulitumia zana ya SpeechBrain (Ravanelli et al., 2021). Modeli ya mwisho iliyofunzwa awali inachukuliwa kama kisimbuzi cha sauti na inaboreshwa kikamilifu kwa kutumia tabaka mbili za mstari za 1024 na matokeo ya softmax juu. Mkusanyiko wa kwanza wa mfumo wa utambuzi wa usemi (60k<sub>(0.09B)</sub>) unapatikana kwa uboreshaji wa moja kwa moja wa modeli nzima katika kila lugha ya seti ya data ya FLEURS. Kundi la pili (60k<sub>FT−ALL(0.09B)</sub>) kisha hupatikana kwa kwanza kufanya uboreshaji kwa pamoja kwenye lugha zote kabla ya kufanya uboreshaji tena kwenye kila lugha.

Kufuatia mbinu ya makala ya FLEURS (Conneau et al., 2022) na ili kuwa na usawa na matokeo yao, hatukupima upya dhana kwa modeli ya lugha. Viwango vya wastani vya makosa ya herufi (CERs) vilivyopatikana katika lugha 20 za seti ya majaribio ya FLEURS<sub>SSA</sub> vimetolewa katika jedwali 1. Alama za kina kwa kila lugha zimetolewa katika kiambatisho B.

p02-01.png

Jedwali 1: Matokeo ya wastani kwenye sehemu ndogo ya SSA ya seti ya mtihani wa FLEURS-102. (matokeo ya kina katika kiambatisho)

Matokeo yanaonyesha kuwa modeli ambayo ni ndogo mara sita na iliyofunzwa kwa data ndogo mara saba inaweza kufikia kiwango cha utendaji ambacho ni karibu sana na msingi bora wa FLEURS. Modeli hii ni hatua katika mwelekeo wa mbinu maalum zaidi lakini za gharama nafuu zilizofunzwa awali.

Ili kuhakikisha ubora wa uwakilishi wa hotuba, tuliufanyia uboreshaji modeli yetu iliyofunzwa awali kwa kutumia SpeechBrain kwa ajili ya kazi ya mkondo wa chini ya utambuzi wa lugha (LID). Tulitumia ujumlishaji wastani unaobadilika kutoa matokeo yenye umbo [Batch,1,20] na tukatumia softmax. Tunaita modeli hii 60K<sub>LID</sub>. Modeli hiyo inafunzwa kwa epoka 15 kwenye lugha 20 za kikundi kidogo cha FLEURS<sub>SSA</sub>.

Tunapendekeza pia hali ya pili ambapo tumetumia ujumlishaji wastani unaobadilika ili kutoa matokeo yenye umbo [Batch,1,768], pamoja na kuongeza tabaka mbili za mstari ili kupunguza taratibu vipimo kutoka 768 hadi 256 kisha kutoka 256 hadi 20. Tunaita modeli hii 60K<sub>LID−smooth</sub>. Inafundishwa chini ya hali zinazofanana na 60K<sub>LID</sub>. Usahihi kwa hali zote mbili unatajwa kwenye Jedwali 2.

p03-01.png

Jedwali 2: Usahihi wa LID kwenye sehemu ya SSA ya seti ya majaribio ya FLEURS-102.

Majaribio yameonyesha kwamba modeli yetu iliyofunzwa awali hutoa matokeo yaliyoboreshwa kwa kiasi kikubwa. Maendeleo hayo yanaweza kuhusishwa na utaalamu wa modeli hiyo katika lugha za SSA. Hasa, tulitumia data ya hotuba ya Afrika Kusini mwa Jangwa la Sahara pekee kwa mafunzo ya awali na, wakati wa uboreshaji modeli, modeli ilifunzwa kwenye lugha 20 za Afrika Kusini mwa Jangwa la Sahara kutoka seti ya data ya FLEURS pekee, badala ya seti kamili ya data ya lugha 102.

Matokeo yaliyopatikana katika kazi zote mbili za mkondo wa chini yanaonyesha kwamba modeli zetu huzalisha uwakilishi muhimu wa usemi wa lugha nyingi ndani ya muktadha maalum wa lugha za SSA.

## 4 HITIMISHO

Kwa mujibu wa ufahamu wetu, tunawasilisha modeli ya kwanza ya programu huria ya SSL iliyofunzwa awali kikamilifu kwenye lugha za Afrika zilizo kusini mwa Jangwa la Sahara. Kwa kuzingatia tu usemi wa Kiafrika unaojumuisha sifa maalum ambazo hazijaonekana katika lugha nyingine zinazozungumzwa duniani, tuliboresha uthabiti kwenye kazi ya mkondo wa chini ya ASR kwa lugha za SSA. Ingawa tunapata matokeo sawa na modeli bora iliyowasilishwa katika makala ya FLEURS (w2v-BERT-51) kwenye kikundi kidogo cha jumla cha SSA, bado mbinu yetu ni yenye ufanisi zaidi kwa kutumia data ndogo sana na idadi iliyopunguzwa ya vigezo kwa mafunzo ya awali. Kwenye kazi ya mkondo wa chini ya LID, matokeo yanaonyesha kuwa modeli yetu maalum iliyofunzwa katika muktadha wa SSA inafanya vizuri zaidi kuliko misingi miwili ya FLEURS, kwa kupata zaidi ya 22% katika usahihi kamili.

## Maelezo

1 https://wals.info/feature

2 https://huggingface.co/Orange/

## MAREJEO

Ife Adebara, AbdelRahim Elmadany, Muhammad Abdul-Mageed, and Alcides Alcoba Inciarte. Serengeti: Massively multilingual language models for africa. arXiv preprint arXiv:2212.10785, 2022.

David Adelani, Graham Neubig, Sebastian Ruder, Shruti Rijhwani, Michael Beukman, Chester Palen-Michel, Constantine Lignos, Jesujoba Alabi, Shamsuddeen Muhammad, Peter Nabende, Cheikh M. Bamba Dione, Andiswa Bukula, Rooweither Mabuya, Bonaventure F. P. Dossou, Blessing Sibanda, Happy Buzaaba, Jonathan Mukiibi, Godson Kalipe, Derguene Mbaye, Amelia Taylor, Fatoumata Kabore, Chris Chinenye Emezue, Anuoluwapo Aremu, Perez Ogayo, Catherine Gitau, Edwin Munkoh-Buabeng, Victoire Memdjokam Koagne, Allahsera Auguste Tapo, Tebogo Macucwa, Vukosi Marivate, Mboning Tchiaze Elvis, Tajuddeen Gwadabe, Tosin Adewumi, Orevaoghene Ahia, Joyce Nakatumba-Nabende, Neo Lerato Mokono, Ignatius Ezeani, Chiamaka Chukwuneke, Mofetoluwa Oluwaseun Adeyemi, Gilles Quentin Hacheme, Idris Abdulmumin, Odunayo Ogundepo, Oreen Yousuf, Tatiana Moteu, and Dietrich Klakow. MasakhaNER 2.0: Africa-centric Transfer Learning for Named Entity Recognition. In Proceedings of the 2022 Conference on Empirical Methods in Natural Language Processing, pp. 4488–4508, Abu Dhabi, United Arab Emirates, December 2022. Association for Computational Linguistics. doi: 10.18653/v1/2022.emnlp-main.298. URL https://aclanthology.org/2022.emnlp-main.298.

Arun Babu, Changhan Wang, Andros Tjandra, Kushal Lakhotia, Qiantong Xu, Naman Goyal, Kritika Singh, Patrick von Platen, Yatharth Saraf, Juan Pino, Alexei Baevski, Alexis Conneau, and Michael Auli. XLS-R: Self-supervised Cross-lingual Speech Representation Learning at Scale. In Proc. Interspeech 2022, pp. 2278–2282, 2022. doi: 10.21437/Interspeech.2022-143.

Marcely Zanon Boito, Fethi Bougares, Florentin Barbier, Souhir Gahbiche, Loïc Barrault, Mickaël Rouvier, and Yannick Estève. Speech resources in the tamasheq language. In Proceedings of the Thirteenth Language Resources and Evaluation Conference, pp. 2066–2071, 2022.

Hervé Bredin. pyannote.audio 2.1 speaker diarization pipeline: principle, benchmark, and recipe. In Proc. Interspeech 2023, 2023.

Yu-An Chung, Yu Zhang, Wei Han, Chung-Cheng Chiu, James Qin, Ruoming Pang, and Yonghui Wu. w2v-bert: Combining contrastive learning and masked language modeling for self-supervised speech pre-training. In 2021 IEEE Automatic Speech Recognition and Understanding Workshop (ASRU), pp. 244–250, 2021. doi: 10.1109/ASRU51503.2021.9688253.

G. N. Clements and Annie Rialland. Africa as a phonological area, pp. 36–85. Cambridge Approaches to Language Contact. Cambridge University Press, 2007.

Alexis Conneau, Alexei Baevski, Ronan Collobert, Abdelrahman Mohamed, and Michael Auli. Unsupervised Cross-Lingual Representation Learning for Speech Recognition. In Proc. Interspeech 2021, pp. 2426–2430, 2021. doi: 10.21437/Interspeech.2021-329.

Alexis Conneau, Min Ma, Simran Khanuja, Yu Zhang, Vera Axelrod, Siddharth Dalmia, Jason Riesa, Clara Rivera, and Ankur Bapna. Fleurs: Few-shot learning evaluation of universal representations of speech. In 2022 IEEE Spoken Language Technology Workshop (SLT), pp. 798–805, 2022. doi: 10.1109/SLT54892.2023.10023141.

Bonaventure FP Dossou, Atnafu Lambebo Tonja, Oreen Yousuf, Salomey Osei, Abigail Oppong, Iyanuoluwa Shode, Oluwabusayo Olufunke Awoyomi, and Chris Emezue. Afrolm: A self-active learning-based multilingual pretrained language model for 23 african languages. In Proceedings of The Third Workshop on Simple and Efficient Natural Language Processing (SustaiNLP), pp. 52–64, 2022.

Wei-Ning Hsu, Benjamin Bolte, Yao-Hung Hubert Tsai, Kushal Lakhotia, Ruslan Salakhutdinov, and Abdelrahman Mohamed. HuBERT: Self-Supervised Speech Representation Learning by Masked Prediction of Hidden Units. IEEE/ACM Transactions on Audio, Speech, and Language Processing, 29:3451–3460, 2021. doi: 10.1109/TASLP.2021.3122291.

Pratik Joshi, Sebastin Santy, Amar Budhiraja, Kalika Bali, and Monojit Choudhury. The state and fate of linguistic diversity and inclusion in the nlp world. arXiv preprint arXiv:2004.09095, 2020.

Kelechi Ogueji, Yuxin Zhu, and Jimmy Lin. Small data? no problem! exploring the viability of pretrained multilingual language models for low-resourced languages. In Proceedings of the 1st Workshop on Multilingual Representation Learning, pp. 116–126, 2021.

Tobi Olatunji, Tejumade Afonja, Aditya Yadavalli, Chris Chinenye Emezue, Sahib Singh, Bonaventure F. P. Dossou, Joanne Osuchukwu, Salomey Osei, Atnafu Lambebo Tonja, Naome Etori, and Clinton Mbataku. AfriSpeech-200: Pan-African Accented Speech Dataset for Clinical and General Domain ASR. Transactions of the Association for Computational Linguistics, 11:1669–1685, 12 2023. ISSN 2307-387X. doi: 10.1162/tacl a 00627. URL https://doi.org/10.1162/tacl_a_00627.

Myle Ott, Sergey Edunov, Alexei Baevski, Angela Fan, Sam Gross, Nathan Ng, David Grangier, and Michael Auli. fairseq: A fast, extensible toolkit for sequence modeling. CoRR, abs/1904.01038, 2019. URL http://arxiv.org/abs/1904.01038.

Telmo Pires, Eva Schlinger, and Dan Garrette. How multilingual is multilingual BERT? In Anna Korhonen, David Traum, and Lluís Màrquez (eds.), Proceedings of the 57th Annual Meeting of the Association for Computational Linguistics, pp. 4996–5001, Florence, Italy, July 2019. Association for Computational Linguistics. doi: 10.18653/v1/P19-1493. URL https://aclanthology.org/P19-1493.

Vineel Pratap, Andros Tjandra, Bowen Shi, Paden Tomasello, Arun Babu, Sayani Kundu, Ali Elkahky, Zhaoheng Ni, Apoorv Vyas, Maryam Fazel-Zarandi, Alexei Baevski, Yossi Adi, Xiaohui Zhang, Wei-Ning Hsu, Alexis Conneau, and Michael Auli. Scaling speech technology to 1,000+ languages, 2023.

Mirco Ravanelli, Titouan Parcollet, Peter Plantinga, Aku Rouhe, Samuele Cornell, Loren Lugosch, Cem Subakan, Nauman Dawalatabad, Abdelwahab Heba, Jianyuan Zhong, Ju-Chieh Chou, Sung-Lin Yeh, Szu-Wei Fu, Chien-Feng Liao, Elena Rastorgueva, François Grondin, William Aris, Hwidong Na, Yan Gao, Renato De Mori, and Yoshua Bengio. Speechbrain: A general-purpose speech toolkit, 2021.

Sandy Ritchie, You-Chi Cheng, Mingqing Chen, Rajiv Mathews, Daan van Esch, Bo Li, and Khe Chai Sim (eds.). Large vocabulary speech recognition for languages of Africa: multilingual modeling and self-supervised learning, 2022. URL https://arxiv.org/abs/2208.03067.

Claytone Sikasote and Antonios Anastasopoulos. Bembaspeech: A speech recognition corpus for the bemba language, 2021.

Jörgen Valk and Tanel Alumäe. Voxlingua107: a dataset for spoken language recognition. In 2021 IEEE Spoken Language Technology Workshop (SLT), pp. 652–658. IEEE, 2021.

Barack W. Wanjawa, Lilian D. A. Wanzare, Florence Indede, Owen Mconyango, Lawrence Muchemi, and Edward Ombui. Kenswquad—a question answering dataset for swahili low-resource language. ACM Trans. Asian Low-Resour. Lang. Inf. Process., 22(4), apr 2023. ISSN 2375-4699. doi: 10.1145/3578553. URL https://doi.org/10.1145/3578553.

Hemant Yadav and Sunayana Sitaram. A survey of multilingual models for automatic speech recognition, 2022.

Yu Zhang, Wei Han, James Qin, Yongqiang Wang, Ankur Bapna, Zhehuai Chen, Nanxin Chen, Bo Li, Vera Axelrod, Gary Wang, Zhong Meng, Ke Hu, Andrew Rosenberg, Rohit Prabhavalkar, Daniel S. Park, Parisa Haghani, Jason Riesa, Ginger Perng, Hagen Soltau, Trevor Strohman, Bhuvana Ramabhadran, Tara Sainath, Pedro Moreno, Chung-Cheng Chiu, Johan Schalkwyk, Françoise Beaufays, and Yonghui Wu. Google usm: Scaling automatic speech recognition beyond 100 languages, 2023.

Jing Zhao and Wei-Qiang Zhang. Improving automatic speech recognition performance for low-resource languages with self-supervised models. IEEE Journal of Selected Topics in Signal Processing, 16(6):1227–1241, 2022. doi: 10.1109/JSTSP.2022.3184480.

## A MAELEZO KAMILI YA SETI YA DATA ILIYOFUNZWA MAPEMA

Katika jedwali 3 linalofuata, tunawasilisha usambazaji wa lugha katika seti ya mafunzo ya awali.

Tulitumia mgawanyiko wa kiotomatiki kwenye rekodi asilia. Kwa seti ya lugha ya Kifaransa, Kifaransa chenye lafudhi ya Kiafrika pekee kilitumiwa. Safu ya "Unknown" mwishoni mwa jedwali inamaanisha rekodi za hotuba zenye mchanganyiko wa lugha. Hakuna utambuzi wa lugha (LID) wa kiotomatiki uliotumika kwenye sehemu hizo.

p06-01.png

Jedwali 3: Usambazaji wa lugha katika seti ya mafunzo ya awali.

## B MATOKEO KAMILI KUHUSU SEHEMU YA FLEURS-102 YA AFRIKA KUSINI MWA JANGWA LA SAHARA

Matokeo yaliyoorodheshwa hapa chini yamepatikana wakati wa kutumia uboreshaji modeli wa lugha moja kwa kila lugha ya Afrika Kusini mwa Sahara iliyotolewa katika seti ya majaribio ya FLEURS.

Alama zilizoandikwa kwa herufi nzito zinaonyesha matokeo bora kulingana na njia. Tunaonyesha alama za kiwango cha makosa ya herufi (CER) pamoja na viwango vya makosa ya maneno (WERs).

p07-01.png

Jedwali 4: Matokeo yaliyopatikana kwenye seti ya Majaribio ya lugha 20 kutoka sehemu ya SSA ya FLEURS-102.
