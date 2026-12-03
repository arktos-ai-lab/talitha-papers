> Machine translation (sw) of "Adapting to the Low-Resource Double-Bind: Investigating Low-Compute Methods on Low-Resource African Languages" by Colin Leong, Herumb Shandilya, Bonaventure F. P. Dossou, Atnafu Lambebo Tonja, Joel Mathew, Abdul-Hakeem Omotayo, Oreen Yousuf, Zainab Akinjobi, Chris Chinenye Emezue, Shamsudeen Muhammad, Steven Kolawole, Younwoo Choi, Tosin Adewumi, https://arxiv.org/abs/2303.16985, licensed Creative Commons Attribution 4.0 International (https://creativecommons.org/licenses/by/4.0/). Translation by Ernst van Gassen (Arktos AI Lab), made with open models (fix-deepseek-v4-pro, glossary, madlad-7b, opus-mt, qwen3.6-27b); checked against the original by automated review, and sentences with errors were replaced by another open-model translation; not reviewed by a human; changes were made.

## KUKABILIANA NA MKWAMO WA PANDE MBILI WA RASILIMALI CHACHE: KUCHUNGUZA MBINU ZA HESABU NDOGO KWA LUGHA ZA AFRIKA ZENYE RASILIMALI CHACHE

Colin Leong, Herumb Shandilya, Bonaventure F. P. Dossou, Atnafu Lambebo Tonja, Joel Mathew, Abdul-Hakeem Omotayo, Oreen Yousuf, Zainab Akinjobi, Chris Chinenye Emezue, Shamsudeen Muhammad, Steven Kolawole, Younwoo Choi, Tosin Adewumi

**Taasisi**  
∀*, Colin Leong1, Herumb Shandilya∗, Bonaventure F. P. Dossou 2,3,4,14, Atnafu Lambebo Tonja5,  
Joel Mathew6, Abdul-Hakeem Omotayo 7, Oreen Yousuf∗, Zainab Akinjobi 8,  
Chris Chinenye Emezue 9,14, Shamsudeen Muhammad 10, Steven Kolawole 11,  
Younwoo Choi 12, Tosin Adewumi13  
∗Masakhane NLP, 1University of Dayton, 2Center for Intelligent Machines, McGill University, 3Mila Quebec AI Institute,  
4Lelapa AI, 5Instituto Polit´ecnico Nacional, 6USC Information Sciences Institute, 7University of California, Davis  
8New Mexico State University,9 Technical University of Munich, 10University of Porto, 11ML Collective,  
12University of Toronto, 13ML Group, Lule˚a University of Technology,14Lanfrica.

## MUHTASARI

Kazi nyingi za uchakataji wa lugha asilia (NLP) hutumia mifano ya lugha iliyofunzwa awali kwa kiasi kikubwa, ambayo ni ghali kwa kikokotozi. Hata hivyo, upatikanaji wa rasilimali za kompyuta za hali ya juu pamoja na suala la uhaba wa data za lugha za Afrika ni kikwazo halisi kwa majaribio ya utafiti katika lugha hizi. Katika kazi hii, tunachunguza uwezekano wa kutumia mbinu za hesabu ndogo kama vile adapta za lugha katika muktadha wa mkwamo wa pande mbili wa rasilimali ndogo. Tunakusudia kujibu swali lifuatalo: je, adapta za lugha zinawaruhusu wale ambao wamefungwa maradufu na data na uwezo wa kukokotoa kujenga mifano yenye manufaa kivitendo? Kupitia majaribio ya uboreshaji kwenye lugha za Afrika, tunapima ufanisi wao kama mbinu za gharama nafuu kwa NLP za Kiafrika zenye rasilimali chache. Kwa kutumia rasilimali za hesabu bure pekee, matokeo yetu yanaonyesha kuwa adapta za lugha hufikia utendaji sawa na mifano mikubwa ya lugha iliyofunzwa awali ambayo inatumia rasilimali nyingi za hesabu. Hii inafungua mlango kwa majaribio na uchunguzi zaidi juu ya uwezo kamili wa adapta za lugha.

## 1 UTANGULIZI NA HAMASA: KUKABILIANA NA TATIZO LA MKWAMO WA PANDE MBILI WA RASILIMALI NDOGO

Ahia et al. (2021) waliunda neno la "low-resource double-bind" ili kuelezea kutokea kwa pamoja kwa vikwazo vya data na vikwazo vya rasilimali za kompyuta. Hasa katika mazingira ya Afrika, kikomo hiki mara nyingi hutokea kwa sababu watu wengi hawana upatikanaji wa rasilimali za kompyuta kama GPUs na TPUs ili kujenga miradi tofauti ya utafiti ambayo inahitaji rasilimali zaidi na zaidi za kompyuta. Kikomo kingine ni upatikanaji wa seti za data: lugha za Kiafrika ni sehemu ndogo ya rasilimali za lugha zinazopatikana, na utafiti wa NLP mara chache huzingatia (Nekoto et al., 2020). Hii ina athari kubwa kwa watafiti wanaofanya kazi kwenye kazi tofauti za NLP kwa lugha za Afrika. Katika utafiti huu, tunakumbatia mkwamo huu wa pande mbili na kuchunguza mbinu zenye ufanisi wa kikokotozi chini ya hali ya data chache na uwezo mdogo wa kukokotoa ambao utawawezesha watafiti kufanya kazi mbalimbali za NLP kwa lugha za Afrika bila kuzuiliwa na seti ya data na rasilimali za kikokotozi. Tunatafuta kujibu ikiwa, na jinsi, hizi zinaweza kutumika kujenga mifano muhimu kwa kazi tofauti za NLP. Tunalenga hasa kufunza adapta za lugha na za kazi Pfeiffer et al. (2020) na kuzitathmini kwenye kazi za utambuzi wa entiti zilizotajwa (NER) za mkondo wa chini.

## 1.1 CHANGAMOTO ZA KIPEKEE KWA MAFUNZO YA MODELI CHINI YA MKWAMO WA PANDE MBILI

Mafunzo chini ya hali ya mkwamo wa pande mbili inajumuisha changamoto maalum kadhaa. Kwa mfano, kutumia rasilimali za hesabu za bure kunazuia ukubwa wa modeli, seti ya data; na husababisha urefu wa mafunzo. Vikomo vya rasilimali vinaweza kusababisha mafunzo kusitishwa kwa kufikia kikomo cha muda, na hivyo kuweka mipaka ya muda halisi wa mafunzo.

## 1.2 ADAPTA ZA LUGHA, ADAPTA ZA KAZI NA ADAPTERHUB

Uboreshaji wa sehemu zote au sehemu kubwa ya modeli iliyofunzwa awali unahitaji rasilimali nyingi za kikompyuta na pia unategemea upatikanaji wa seti ya data kwa kazi maalum ambayo ni tatizo katika muktadha wa Afrika. Pfeiffer et al. (2020) walianzisha AdapterHub, ambayo ni hifadhi kuu ya moduli za adapta zilizofunzwa awali. Adapta inarejelea seti ya uzito mpya ulioongezwa, kwa kawaida ndani ya tabaka za modeli ya Transformer. Adapta hutoa njia mbadala ya kuboresha kikamilifu modeli kwa kila kazi ya mkondo wa chini huku ikidumisha utendaji. Adapta pia ina faida ya kuhitaji nafasi ndogo ya kuhifadhi kama 1MB kwa kila kazi (Houlsby et al., 2019). Badala ya mafunzo ya awali ya modeli kubwa ya lugha, adapta ya lugha inaweza kufanyiwa mafunzo ya awali kwa kila lugha. Moduli za adapta zina ufanisi wa vigezo, ni endelevu, na zinafikia karibu matokeo ya SOTA katika kazi za rasilimali chache na za kati ya lugha (Houlsby et al., 2019; He et al., 2021). Katika kazi hii, tunatumia uboreshaji unaotegemea adapta kwa lugha za Afrika kwa sababu imethibitishwa kupunguza matatizo ya kusahau vizuri zaidi kuliko uboreshaji, kwa sababu inatoa uwakilishi wenye mkengeuko mdogo zaidi kutoka kwa yale yaliyotengenezwa na mafunzo ya awali asilia (He et al., 2021). Zaidi ya hayo, uboreshaji wa adapta hauchukui muda mwingi kwa sababu ya asili yake nyepesi: tunaamini hii itakuwa mojawapo ya faida kuu kwa watu wanaopungukiwa sana na rasilimali za kikompyuta.

## 2 HALI YA SASA NA MATOKEO: MAFUNZO YA MODELI YA JUMUIYA KWA KUTUMIA RASILIMALI ZA BURE

Tuliendesha mradi wa ushirikiano, ambapo wanajamii wa kujitolea walitumia rasilimali za bure (yaani, Google Colab) kufunza awali adapta za lugha kwa lugha kadhaa za Afrika, kisha walitumia adapta hizo za lugha kuboresha modeli kwenye seti za data za MasakhaNER 1.0 na 2.0 (Adelani et al., 2021; 2022b), ili kubaini ni faida gani adapta za lugha zingetoa. Tulitumia Weights and Biases (Biewald, 2020) kwa ufuatiliaji na uchambuzi wa majaribio. Wanachama wa Jumuiya waliambiwa wasitumie rasilimali zozote za kompyuta ambazo hazipatikani kwa mwanafunzi aliyehitimu katika Afrika mwenye fedha chache.

## 2.1 MAJARIBIO YA AWALI: FUNZA AWALI ADAPTA ZA LUGHA NA UBORESHAJI KWENYE NER

Kwa majaribio yetu ya awali, tulijikita katika kuunda mnyororo wa kazi ili kutathmini adapta za lugha moja. Tulitumia mipangilio ya chaguo-msingi iliyochukuliwa kutoka kwa mifano ya AdapterHub, na tulifunza awali moduli za adapta za lugha moja kwa kutumia roberta-base kama mfano wa msingi. Kisha kila adapta ya lugha ilitumiwa kufanya kazi za NER za mkondo wa chini katika lugha husika. Kila adapta ya lugha imefunzwa awali kwa kutumia seti ya data ya MAFAND-MT, seti kubwa zaidi ya data ya kipimo cha MT kwa lugha za Afrika katika uwanja wa habari, ikijumuisha lugha 21 (Adelani et al., 2022a). Tulitumia sentensi za lugha lengwa kufunza awali adapta za lugha moja, na uboreshaji kwenye NER ulifanywa kwa kutumia seti zote mbili za data za MasakhaNER (1.0 na 2.0). Ili kulinganisha na kutathmini utendaji kwa kutumia adapta za lugha katika kazi ya mkondo wa chini, tulifanya jaribio la msingi kwa kuboresha modeli ya lugha iliyofunzwa awali ya roberta-base. Taarifa kuhusu mgawanyo wa seti za data zimewasilishwa na kufafanuliwa kwa kina katika Jedwali 1.

## 3 MATOKEO NA KAZI ZA BAADAYE

Katika sehemu hii, tunajadili matokeo ya majaribio ya njia yetu na kazi za siku zijazo.

## 3.1 ADAPTA ZINAWEZESHA MARUDIO YA HARAKA

Kwenye Jedwali 2, tunaonyesha matokeo ya majaribio mawili, katika Lugha 12 za Afrika:

p03-01.png

Jedwali 1: Lugha zenye Msimbo wa ISO 639-2. Data ya mafunzo ya adapta ya lugha ilichukuliwa kutoka kwenye seti ya data ya MAFAND. Data ya uboreshaji na tathmini ya NER ilichukuliwa kutoka kwenye seti za data za MasakhaNER na MasakhaNER 2.0.

p03-02.png

Jedwali 2: Matokeo ya wastani wa alama za F1 za tathmini na utabiri kwa lugha.

NER ya msingi: mpangilio ambapo roberta-base imetumika kufanya moja kwa moja NER ya mkondo wa chini (uboreshaji na tathmini) kwa kutumia MasakhaNER 1.0 na 2.0.

NER ya adapta: mpangilio ambapo kwanza tulifunza adapta ya lugha kulingana na roberta-base, kisha tukaitumia adapta hiyo kufanya kazi ya NER ya mkondo wa chini.

Matokeo yetu ya awali (Jedwali 2) yenye adapta za lugha yanaonyesha utendaji wa wastani unaolingana na roberta-base iliyoboreshwa kwenye kazi ya mkondo wa chini ya NER: hii inaonyesha kwamba ni kweli inawezekana kufunza adapta ya lugha moja katika mazingira ya Afrika yenye rasilimali chache, kwa kutumia rasilimali za kompyuta bure pekee huku ikifikia utendaji unaolingana na modeli kubwa ya lugha iliyofunzwa awali ambayo inahitaji rasilimali nyingi za kompyuta.

Kwa kuzingatia jinsi adapta zinavyoweza kufundishwa na kufundishwa upya kwa kasi, inawezekana kufanya majaribio ya haraka na ya mara kwa mara. Kwa hivyo, kuna majaribio mengi tunayotaka kuchunguza zaidi:

Kupanua majaribio kwa Miundo Mingine ya Msingi: Tutapanua majaribio yetu kwa mifano mikubwa ya lugha nyingi iliyofunzwa awali kama XLM-R (Conneau et al., 2020), lakini pia kwa miundo ya lugha yenye mwelekeo wa Kiafrika kama AfroLM (Dossou et al., 2022), AfriBERTa (Ogueji et al., 2021), na AfroXLMR (Alabi et al., 2022). Hii itaruhusu ulinganisho wa moja kwa moja na vipimo vya awali kwenye seti za data za MasakhaNER.

Kupunguza Matatizo ya Data Ndogo kwa Kutumia Mbinu Zinazotegemea Filojenia: Tutachambua jinsi mafunzo ya adapta yanayotegemea filojenia yanavyoathiri utendaji. Faisal & Anastasopoulos (2022) walifanya kazi hii kwenye lugha nyingine, zisizo za Afrika, zenye rasilimali ndogo. Kwa kuwa mafunzo ya adapta za lugha moja yameonyeshwa kuwa yanatumia muda kidogo, tunatumaini kuwa mafunzo ya adapta kwenye lugha nyingi zinazofanana kwa lugha yatatoa matokeo bora.

Kupima Mabadilishano ya Uboreshaji wa Utendaji dhidi ya Ukubwa wa Seti ya Data: Kwa kuzingatia jinsi adapta zinavyoweza kufundishwa kwa haraka, tunaweza kubainisha uwiano wa ukubwa bora wa data ili kuongeza utendaji hadi kiwango cha juu. Matumizi ya nguvu za umeme yangehitaji kuchanganuliwa katika muktadha huu pia.

Njia nyingine za hesabu ndogo: Pamoja na mfumo wa AdapterHub, tunataka kuchambua kwa kulinganisha njia nyingine za hesabu ndogo kama vile Geiping & Goldstein (2022)

## 4 HITIMISHO

Tumejenga mnyororo wa kazi wa kuchambua mbinu za hesabu ndogo kwenye lugha za rasilimali ndogo. Matokeo ya awali yanaashiria kwamba moduli za adapta za lugha zinaweza kufundishwa haraka na kwa urahisi kwenye rasilimali bure kabisa kama vile Google Colab, na kufungua mlango kwa majaribio na uchunguzi zaidi. Tunatumaini kufanya mizunguko zaidi ya majaribio na kutoa mifano iliyofunzwa na mazoea bora ya mafunzo ya vitendo ya mifano wakati rasilimali ni chache kwa upande wa data na kompyuta.

## Maelezo

∀Kuwakilisha jamii nzima ya Masakhane.

## MAREJEO

David Adelani, Jesujoba Alabi, Angela Fan, Julia Kreutzer, Xiaoyu Shen, Machel Reid, Dana Ruiter, Dietrich Klakow, Peter Nabende, Ernie Chang, Tajuddeen Gwadabe, Freshia Sackey, Bonaventure F. P. Dossou, Chris Emezue, Colin Leong, Michael Beukman, Shamsuddeen Muhammad, Guyo Jarso, Oreen Yousuf, Andre Niyongabo Rubungo, Gilles Hacheme, Eric Peter Wairagala, Muhammad Umair Nasir, Benjamin Ajibade, Tunde Ajayi, Yvonne Gitau, Jade Abbott, Mohamed Ahmed, Millicent Ochieng, Anuoluwapo Aremu, Perez Ogayo, Jonathan Mukiibi, Fatoumata Ouoba Kabore, Godson Kalipe, Derguene Mbaye, Allahsera Auguste Tapo, Victoire Memdjokam Koagne, Edwin Munkoh-Buabeng, Valencia Wagner, Idris Abdulmumin, Ayodele Awokoya, Happy Buzaaba, Blessing Sibanda, Andiswa Bukula, and Sam Manthalu. A few thousand translations go a long way! leveraging pre-trained models for African news translation. In Proceedings of the 2022 Conference of the North American Chapter of the Association for Computational Linguistics: Human Language Technologies, pp. 3053-3070, Seattle, United States, July 2022a. Association for Computational Linguistics. doi: 10.18653/v1/2022.naacl-main.223. URL https://aclanthology.org/2022.naacl-main.223.

David Adelani, Graham Neubig, Sebastian Ruder, Shruti Rijhwani, Michael Beukman, Chester Palen-Michel, Constantine Lignos, Jesujoba Alabi, Shamsuddeen Muhammad, Peter Nabende, Cheikh M. Bamba Dione, Andiswa Bukula, Rooweither Mabuya, Bonaventure F. P. Dossou, Blessing Sibanda, Happy Buzaaba, Jonathan Mukiibi, Godson Kalipe, Derguene Mbaye, Amelia Taylor, Fatoumata Kabore, Chris Chinenye Emezue, Anuoluwapo Aremu, Perez Ogayo, Catherine Gitau, Edwin Munkoh-Buabeng, Victoire Memdjokam Koagne, Allahsera Auguste Tapo, Tebogo Macucwa, Vukosi Marivate, Mboning Tchiaze Elvis, Tajuddeen Gwadabe, Tosin Adewumi, Orevaoghene Ahia, Joyce Nakatumba-Nabende, Neo Lerato Mokono, Ignatius Ezeani, Chiamaka Chukwuneke, Mofetoluwa Oluwaseun Adeyemi, Gilles Quentin Hacheme, Idris Abdulmumin, Odunayo Ogundepo, Oreen Yousuf, Tatiana Moteu, and Dietrich Klakow. MasakhaNER 2.0: Africa-centric transfer learning for named entity recognition. In Proceedings of the 2022 Conference on Empirical Methods in Natural Language Processing, pp. 4488-4508, Abu Dhabi, United Arab Emirates, December 2022b. Association for Computational Linguistics. URL https://aclanthology.org/2022.emnlp-main.298.

David Ifeoluwa Adelani, Jade Abbott, Graham Neubig, Daniel D'souza, Julia Kreutzer, Constantine Lignos, Chester Palen-Michel, Happy Buzaaba, Shruti Rijhwani, Sebastian Ruder, Stephen Mayhew, Israel Abebe Azime, Shamsuddeen H. Muhammad, Chris Chinenye Emezue, Joyce Nakatumba-Nabende, Perez Ogayo, Aremu Anuoluwapo, Catherine Gitau, Derguene Mbaye, Jesujoba Alabi, Seid Muhie Yimam, Tajuddeen Rabiu Gwadabe, Ignatius Ezeani, Rubungo Andre Niyongabo, Jonathan Mukiibi, Verrah Otiende, Iroro Orife, Davis David, Samba Ngom, Tosin Adewumi, Paul Rayson, Mofetoluwa Adeyemi, Gerald Muriuki, Emmanuel Anebi, Chiamaka Chukwuneke, Nkiruka Odu, Eric Peter Wairagala, Samuel Oyerinde, Clemencia Siro, Tobius Saul Bateesa, Temilola Oloyede, Yvonne Wambui, Victor Akinode, Deborah Nabagereka, Maurice Katusiime, Ayodele Awokoya, Mouhamadane MBOUP, Dibora Gebreyohannes, Henok Tilaye, Kelechi Nwaike, Degaga Wolde, Abdoulaye Faye, Blessing Sibanda, Orevaoghene Ahia, Bonaventure F. P. Dossou, Kelechi Ogueji, Thierno Ibrahima DIOP, Abdoulaye Diallo, Adewale

Akinfaderin, Tendai Marengereke, and Salomey Osei. MasakhaNER: Named entity recognition for African languages. Transactions of the Association for Computational Linguistics, 9: 1116-1131, 2021. doi: 10.1162/tacl a 00416. URL https://aclanthology.org/2021.tacl-1.66.

Orevaoghene Ahia, Julia Kreutzer, and Sara Hooker. The low-resource double bind: An empirical study of pruning for low-resource machine translation. In Findings of the Association for Computational Linguistics: EMNLP 2021, pp. 3316-3333, Punta Cana, Dominican Republic, November 2021. Association for Computational Linguistics. doi: 10.18653/v1/2021.findings-emnlp.282. URL https://aclanthology.org/2021.findings-emnlp.282.

Jesujoba O. Alabi, David Ifeoluwa Adelani, Marius Mosbach, and Dietrich Klakow. Adapting pre-trained language models to African languages via multilingual adaptive fine-tuning. In Proceedings of the 29th International Conference on Computational Linguistics, pp. 4336-4349, Gyeongju, Republic of Korea, October 2022. International Committee on Computational Linguistics. URL https://aclanthology.org/2022.coling-1.382.

Lukas Biewald. Experiment tracking with weights and biases, 2020. URL https://www.wandb.com/. Software available from wandb.com.

Alexis Conneau, Kartikay Khandelwal, Naman Goyal, Vishrav Chaudhary, Guillaume Wenzek, Francisco Guzmán, Edouard Grave, Myle Ott, Luke Zettlemoyer, and Veselin Stoyanov. Unsupervised cross-lingual representation learning at scale. In Proceedings of the 58th Annual Meeting of the Association for Computational Linguistics, pp. 8440-8451, Online, July 2020. Association for Computational Linguistics. doi: 10.18653/v1/2020.acl-main.747. URL https://aclanthology.org/2020.acl-main.747.

Bonaventure F. P. Dossou, Atnafu Tonja, Oreen Yousuf, Salomey Osei, Abigail Oppong, Iyanuoluwa Shode, Oluwabusayo Olufunke Awoyomi, and Chris Emezue. AfroLM: A self-active learning-based multilingual pre-trained language model for 23 African languages. In Proceedings of The Third Workshop on Simple and Efficient Natural Language Processing (SustaiNLP), pp. 52-64, Abu Dhabi, United Arab Emirates (Hybrid), December 2022. Association for Computational Linguistics. URL https://aclanthology.org/2022.sustainlp-1.11.

Fahim Faisal and Antonios Anastasopoulos. Phylogeny-inspired adaptation of multilingual models to new languages. In Proceedings of the 2nd Conference of the Asia-Pacific Chapter of the Association for Computational Linguistics and the 12th International Joint Conference on Natural Language Processing (Volume 1: Long Papers), pp. 434-452, Online only, November 2022. Association for Computational Linguistics. URL https://aclanthology.org/2022.aacl-main.34.

Jonas Geiping and Tom Goldstein. Cramming: Training a language model on a single gpu in one day, 2022. URL https://arxiv.org/abs/2212.14034.

Ruidan He, Linlin Liu, Hai Ye, Qingyu Tan, Bosheng Ding, Liying Cheng, Jiawei Low, Lidong Bing, and Luo Si. On the effectiveness of adapter-based tuning for pre-trained language model adaptation. In Proceedings of the 59th Annual Meeting of the Association for Computational Linguistics and the 11th International Joint Conference on Natural Language Processing (Volume 1: Long Papers), pp. 2208-2222, Online, August 2021. Association for Computational Linguistics. doi: 10.18653/v1/2021.acl-long.172. URL https://aclanthology.org/2021.acl-long.172.

Neil Houlsby, Andrei Giurgiu, Stanislaw Jastrzebski, Bruna Morrone, Quentin De Laroussilhe, Andrea Gesmundo, Mona Attariyan, and Sylvain Gelly. Parameter-efficient transfer learning for NLP. In Kamalika Chaudhuri and Ruslan Salakhutdinov (eds.), Proceedings of the 36th International Conference on Machine Learning, volume 97 of Proceedings of Machine Learning Research, pp. 2790-2799. PMLR, 09-15 Jun 2019. URL https://proceedings.mlr.press/v97/houlsby19a.html.

Wilhelmina Nekoto, Vukosi Marivate, Tshinondiwa Matsila, Timi Fasubaa, Tajudeen Kolawole, Taiwo Fagbohungbe, Solomon Oluwole Akinola, Shamsuddeen Hassan Muhammad, Salomon Kabongo, Salomey Osei, et al. Participatory research for low-resourced machine translation: A case study in african languages. arXiv preprint arXiv:2010.02353, 2020.

Kelechi Ogueji, Yuxin Zhu, and Jimmy Lin. Small data? no problem! exploring the viability of pre-trained multilingual language models for low-resourced languages. In Proceedings of the 1st Workshop on Multilingual Representation Learning, pp. 116-126, Punta Cana, Dominican Republic, November 2021. Association for Computational Linguistics. doi: 10.18653/v1/2021. mrl-1.11. URL https://aclanthology.org/2021.mrl-1.11.

Jonas Pfeiffer, Andreas Rücklé, Clifton Poth, Aishwarya Kamath, Ivan Vulić, Sebastian Ruder, Kyunghyun Cho, and Iryna Gurevych. Adapterhub: A framework for adapting transformers. In Proceedings of the 2020 Conference on Empirical Methods in Natural Language Processing (EMNLP 2020): Systems Demonstrations, pp. 46-54, Online, 2020. Association for Computational Linguistics. URL https://www.aclweb.org/anthology/2020.emnlp-demos.7.
