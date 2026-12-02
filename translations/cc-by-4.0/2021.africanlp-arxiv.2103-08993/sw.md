> Machine translation (sw) of "Fast Development of ASR in African Languages using Self Supervised Speech Representation Learning" by Jama Hussein Mohamud, Lloyd Acquaye Thompson, Aissatou Ndoye, Laurent Besacier, https://arxiv.org/abs/2103.08993, licensed Creative Commons Attribution 4.0 International (https://creativecommons.org/licenses/by/4.0/). Translation by Ernst van Gassen (Arktos AI Lab), made with open models (fix-deepseek-v4-pro, fix-qwen3.5-397b, glossary, madlad-7b, opus-mt, qwen3.6-27b); checked against the original by automated review, and sentences with errors were replaced by another open-model translation; not reviewed by a human; changes were made.

## Maendeleo ya Haraka ya ASR katika Lugha za Afrika kwa Kutumia Kujifunza Uwakilishi wa Usemi kwa Kujisimamia

Jama Hussein Mohamud, Lloyd Acquaye Thompson, Aissatou Ndoye, Laurent Besacier

**Taasisi**  
Jama Hussein Mohamud∗  
Lloyd Acquaye Thompson∗  
Aissatou Ndoye∗ and Laurent Besacier†  
, and   
∗ African Masters of Machine Intelligence, Rwanda  
† Naver Labs, Europe

## Muhtasari

Makala hii ni ushirikiano usio rasmi ulioanzishwa wakati wa mpango wa African Master of Machine Intelligence (AMMI) mwezi Juni 2020. Baada ya mfululizo wa mihadhara na maabara kuhusu ukusanyaji wa data ya usemi kwa kutumia programu za simu na kuhusu ujifunzaji wa uwakilishi unaojisimamia kutoka kwa usemi, kundi dogo la wanafunzi na mhadhiri waliendelea kufanya kazi kwenye miradi ya utambuzi wa usemi wa kiotomatiki (ASR) kwa lugha tatu: Wolof, Ga, na Kisomali. Makala haya yanaelezea mchakato wa ukusanyaji wa data na mifumo ya ASR iliyotengenezwa kwa kiasi kidogo (saa 1) cha usemi ulionakiliwa kama data ya mafunzo. Katika hali hizi za rasilimali chache, mafunzo ya awali ya modeli kwenye kiasi kikubwa cha usemi ghafi ni jambo la msingi katika kusitawisha mfumo bora wa ASR.

## 1 Utangulizi

Kujifunza kwa kujisimamia kwa kutumia data kubwa isiyo na lebo imechunguzwa na matokeo mazuri katika usindikaji wa picha (Chen et al., 2020a), na usindikaji wa lugha ya asili (Devlin et al., 2018). Kazi za kwanza zilichunguza kujifunza kwa kujisimamia kwa uwakilishi kutoka kwa sauti (Baevski et al., 2019; Kawakami et al., 2020; Chung and Glass, 2020a). Walifanikiwa kuboresha utendaji katika kazi za mbele katika kutambua sauti na hali za chini za rasilimali. Katika makala hii, tunachunguza uwezekano wa kutumia usemi usio na lebo kwa ajili ya utambuzi wa usemi wa moja kwa moja wa mwanzo hadi mwisho (ASR) katika mazingira yenye uhaba mkubwa wa rasilimali: ni saa 1 pekee ya usemi ulionukuliwa (ulikusanywa kwa haraka kwa kutumia programu ya simu ya mkononi (Besacier et al., 2019)) inayopatikana kama data inayosimamiwa ili kufunza mfumo wa ASR.

Kwa usahihi zaidi, tunapima Contrastive Predictive Coding (CPC) (Baevski et al., 2019) kama njia ya kuwakilisha hotuba isiyosimamiwa na kuitumia kwa ASR katika lugha 3 za Afrika: Wolof, Ga, na Somali.

## 2 Kazi Zinazohusiana

Mbinu nyingi za kujifunza kwa kina hutegemea sana idadi kubwa ya data za mafunzo zilizo na lebo. Hasa, mifano ya sasa ya sauti inahitaji maelfu ya masaa ya mazungumzo yaliyorekodiwa ili kupata utendaji mzuri, na hii ni mahitaji ambayo hayakuwepo kwa idadi kubwa ya lugha karibu 7,000 zinazozungumzwa duniani kote (Lewis et al., 2009). Ili kukabiliana na hili, kujifunza kwa kujisimamia hivi karibuni kumependekezwa kama njia mbadala ya kuvutia kwa kujifunza uwakilishi wa data huku ikihitaji data ndogo au isiyo na maelezo. Uwakilishi huo uliojifunzwa umefanikiwa sana katika maono ya kompyuta (Bachman et al., 2019; Chen et al., 2020b; He et al., 2020; Hénaff et al., 2020; Misra and van der Maaten, 2019) na pia katika uchakataji wa lugha asilia (Devlin et al., 2019; Peters et al., 2018; Radford et al., 2018).

Kujifunza kwa kujisimamia kutokana na hotuba kunahusisha kutatua kazi za uongo ambazo hazihitaji maelezo ya binadamu kama mafunzo ya awali kwa kazi halisi za kutatua. Shughuli hizi za uongo zinalenga kutabiri sampuli zinazofuata au kutatua matatizo ya mpangilio. Msimbo wa utabiri wa autoregressive (APC) (Chung et al., 2019; Chung na Glass, 2020b) huzingatia muundo wa mpangilio wa hotuba na kutabiri habari kuhusu sura ya baadaye. Malengo ya kujifunza rahisi yameanzishwa katika Contrastive Predictive Coding (CPC) ambayo inajumuisha kutofautisha muundo wa kweli wa sauti ya baadaye kutoka kwa hasi (Baevski et al., 2019; Schneider et al., 2019; Kahn et al., 2019b). Chung na Glass (2020a) wanaonyesha kuwa uwakilishi kama huo ni muhimu katika kuboresha kazi kadhaa za usemi, wakati Kawakami et al. (2020) wanapanua kazi hizo kwa kuangalia uimara wa uwakilishi kwa uwanja na mabadiliko ya lugha. Katika mkondo huo huo, Rivière et al. (2020) wanalilinganisha mafunzo ya awali ya kujisimamia na yaliyosimamiwa kwa ajili ya ASR na wanaonyesha kwamba mafunzo ya awali ya CPC hutoa sifa zinazohamishika vizuri kwa lugha nyingine, zikiwa sawa au hata kushinda mafunzo ya awali yaliyosimamiwa. Njia nyingine yenye matumaini ni kutumia uboreshaji wa usemi kama kazi ya kujifunza kuwakilisha sifa (Ravanelli et al., 2020; Engel et al., 2020). Hatimaye, kazi kadhaa zinazojisimamia zinaweza kushughulikiwa kwa pamoja ili kugundua uwakilishi bora wa sauti (Pascual et al., 2019).

## 3 Kukusanya Data Haraka kwa Kutumia Programu ya Simu

## 3.1 Ukusanyaji wa Data

Kutumia programu kwenye vifaa vya simu, sasa inawezekana kukusanya rekodi za sauti na video kutoka kwa idadi kubwa ya wasemaji kwa usimamizi mdogo zaidi kutoka kwa mtafiti. Programu hupunguza shinikizo la kufafanua mchakato bora wa uchaguzi wa sampuli, ni wasemaji gani, na data gani hasa kukusanya. Zaidi ya hayo, maelezo ya ziada ya meta yanaweza kukusanywa moja kwa moja kutoka kwa vifaa vya mkononi (viwianishi vya kijiografia, mifumo ya harakati, picha, misimbo ya wakati). Kwa mfano, picha (picha zilizochukuliwa na mamia ya watumiaji) zinaweza kutumiwa kuimarisha orodha ya maneno au, kinyume chake, picha hizi zinaweza kutumiwa kuchochea usemi.

Katika kazi hii, mazungumzo yalirekodiwa kutoka kwa maandishi kwa kutumia LIG-AIKUMA (Blachon et al., 2016; Besacier et al., 2019) ambayo ni toleo lililoboreshwa la programu ya Android Aikuma iliyotengenezwa awali na Steven Bird na wenzake (Bird et al., 2014). Vipengele viliongezwa kwenye programu ili kurahisisha ukusanyaji wa data ya usemi. Matokeo yake ni programu ya bure ya Android inayofanya kazi kwenye simu za mkononi na tablet mbalimbali. Inapendekeza mbinu mbalimbali za ukusanyaji wa sauti (urekodi, kusema tena, tafsiri, na utoaji) na inatoa uwezekano wa kushiriki rekodi kati ya watumiaji. Inaweza kupakuliwa kutoka tovuti maalum.

Ukusanyaji wa data ulifanyika mwezi Juni 2020, wakati wa African Master of Machine Intelligence. Mradi wa kurekodi hotuba ulifanyika kwa kutumia LIG-AIKUMA. Kila mwanafunzi (au wanafunzi wawili) alirekodi muda wa saa 2 wa hotuba katika lugha yao ya kienyeji akitumia programu ya simu. Hii ilisababisha kuwepo kwa hifadhi 30 zinazojumuisha jumla ya lugha 19 za Afrika.

## 3.2 Lugha tatu

Lugha ya Wolof inatoka kwenye familia ya lugha za Kiniger-Kongo, ambayo inafuata tawi la Atlantiki. Inazungumzwa nchini Senegal, Gambia, na Mauritania na ni lugha asili ya kikundi cha watu wa Wolof. Takriban watu milioni kumi wanazungumza Wolof. Ina fonimu za konsonanti 29 na fonimu za vokali 9.

Takriban milioni mbili za wakazi wa asili huko Accra wanazungumza lugha ya Ga-Adangme. Ni sehemu ya tawi la Kwa la familia ya lugha za Kiniger-Kongo. Lugha ya Ga ina fonimu 31 za konsonanti, vokali 7 za mdomo, vokali 5 za pua zenye urefu tofauti wa vokali. Maandishi yaliyonakiliwa yalinakiliwa kutoka kwenye vyanzo tofauti vya umma kupitia kwenye Intaneti na kwenye karatasi ngumu za nakala. Korasi hiyo inajumuisha Fasihi ya Ga, maudhui ya kidini kutoka tovuti ya Mashahidi wa Yehova, mashairi, na nyimbo zilizotungwa kwa Ga.

Kisomali ni lugha ya Afroasiatic inayotoka tawi la Cushitic. Ni lugha rasmi ya Somalia na Somaliland, lugha ya taifa ya Djibouti, na lugha ya kazi katika eneo la Somalia la Ethiopia na Kaskazini Mashariki mwa Kenya. Kimeandikwa rasmi kwa alfabeti ya Kilatini na kina konsonanti 21 na fonimu 5 za vokali. Korasi ya maandishi ya Kisomali ni mkusanyo wa mashairi yaliyopatikana kutoka (Hadraawi).

Katika gazeti hili, tulikazia habari tatu za lugha ya Kiafrika (1h au 2h) zilizokusanywa na waandishi. Jumla ya semi zote kwa seti zote za data zilizokusanywa inajumlisha hadi 8359 kama ilivyoonyeshwa kwenye jedwali 1. Tuligawanya data katika mafunzo, maendeleo, na majaribio kwa kila lugha na kufunza mifumo yetu ya ASR kwenye sehemu ya mafunzo na kuichunguza kwenye sehemu ya majaribio.

Pia tulipata faida kutokana na seti kubwa ya data (20h) katika Wolof iliyokusanywa wakati wa mradi wa awali na Gauthier et al. (2016).

p02-01.png

Jedwali 1: Idadi ya Semi kwa kila seti ndogo ya data iliyokusanywa kwa kutumia LIG-AIKUMA

## 4 Ujifunzaji wa Uwakilishi unaojisimamia kwa Usimbaji wa Kutabiri kwa Ulinganifu (CPC)

p03-01.png

Kielelezo 1: Usanifu wa CPC: kielelezo kilichochukuliwa kutoka kwa van den Oord et al. (2019). Kisimbaji kisicho cha mstari g<sub>enc</sub> kinabainisha mfuatano wa uchunguzi wa ingizo x<sub>t</sub> hadi uwakilishi fiche z<sub>t</sub> = g<sub>enc</sub>(x<sub>t</sub>). Kisha modeli ya autoregressive g<sub>ar</sub> inakusanya zote z<=t katika nafasi fiche ili kupata uwakilishi fiche wa muktadha c<sub>t</sub> = g<sub>ar</sub>(z<=t), na x<sub>t+k</sub> inaonyesha uchunguzi wa siku zijazo huku x<sub>t−k</sub> ikiwakilisha uwakilishi fiche uliochunguzwa.

CPC hujifunza vipengele vya kujisimamia kwa kutabiri vipengele vya baadaye vya siri kwa kutumia mifano yenye nguvu ya autoregressive. Tulifuata mbinu ya Rivière et al. (2020) na kutumia mfano wa kujisimamia kabla ya mafunzo ulioanzishwa katika Schneider et al. (2019) (wav2vec) ambayo inategemea kanuni ya utabiri wa kulinganisha (angalia picha 1).

Mfano huu hutumia (1) mtandao wa encoder ambao hubadilisha ishara ya sauti kuwa uwakilishi wa siri, na (2) mtandao wa muktadha ambao hukusanya hatua nyingi za wakati ili kujenga uwakilishi wa muktadha. Muundo kamili (encoder+context) hujifunza kutoka mwanzo hadi mwisho kutofautisha sampuli iliyo hatua k katika siku zijazo kutoka kwa sampuli hasi zilizochaguliwa kwa usawa kutoka kwenye mfuatano huo huo wa sauti. Hasara ya kulinganisha hupunguzwa kwa kila hatua k = 1, ..., K na hasara ya jumla hujumuishwa juu ya ukubwa tofauti wa hatua (maelezo zaidi katika Schneider et al. (2019)). Usanifu wa CPC katika Mtini. 1 uliopatikana kutoka kwa van den Oord et al. (2019) unaelezea mtiririko wa mfano wa CPC kwa undani na, kwa hivyo, tutawataka wasomaji kuchunguza makala ya awali.

Tulitathmini mfano wa CPC uliofunzwa awali kwenye seti kubwa ya data ya Kiingereza kwa kuutumia kama kichimbua sifa kwa ASR kwa kutumia seti zetu tatu za data za Kiafrika (1-2hr). Vivyo hivyo tulizoeza modeli mpya ya CPC kwenye data ya 20hr Wolof na kujaribu jinsi inavyoweza kuhamishia hadi ASR kwa kutumia seti za data zilezile za Kiafrika (1-2hr).

## 5 Majaribio na Matokeo

Sehemu hii inaeleza njia iliyotumiwa katika majaribio hayo na matokeo yake ambayo yameandikwa katika meza ya 2 na 3 pamoja na uchunguzi fulani wenye mafaa uliofanywa kutokana na tarakimu hizo.

## 5.1 Majaribio

Jedwali 2 linaripoti kiwango cha makosa ya fonimu (PER) kwa mifano minne ya ASR ikiwa na Linear/MFCC kama msingi. MFCC (Mel Frequency Cepstral Coefficients) hutumika kama kipengele cha kawaida cha sauti kwa utambuzi wa usemi na utambuzi wa msemaji. Mfano wa CPC-English ulifunzwa awali kwenye seti kubwa ya data ya Kiingereza (Libri-Light) yenye masaa 60k ya data ghafi ya usemi (Kahn et al., 2019a). Mfano wa CPC-Wolof unafunzwa kwenye seti ya data ya Wolof ya masaa 20 kama ilivyoelezwa awali. Katika mfano wa CPC-Finetuned-Wolof, tulianzisha uzito wa mfano wa CPC na ule wa mfano wa CPC-Kiingereza na kisha tukarekebisha vigezo vyake kwa kutumia korasi ya 20h ya Wolof.

Kwa mafunzo yaliyosimamiwa ya ASR, tulifunga mfano baada ya mafunzo ya awali na tulijifunza tu kiainishaji cha mstari kwa lugha lengwa kwa kutumia sehemu ndogo zilizonakiliwa (yaani, saa 1 kila moja) za lugha 3. Kama ilivyoelezwa katika (Rivière et al., 2020), uainishaji wa mstari hufanywa kutoka kwa kuunganisha uwakilishi wa vekta 8 mfululizo ili kulinganisha ukubwa wa wastani wa fonimu. Kisha tunatumia hasara ya CTC (Graves et al., 2006) kati ya utabiri wa mfano wetu na unukuzi wa fonimu zisizolingana. Miundo yote ya uti wa mgongo ya CPC ilifunzwa kwa epoka 200 na majaribio yote ya kurekebisha vizuri ya ASR yalifanywa kwa epoka 30.

## 5.2 Matokeo

Jedwali letu linaonyesha kuwa matokeo bora zaidi (PER ya chini kabisa) yanapatikana kwa kutumia mfano uliofunzwa awali CPC-English (60K), jambo ambalo linathibitisha kuwa mfano wa CPC uliofunzwa kwenye seti kubwa ya data unaweza kuhamia vizuri katika lugha mbalimbali. Kwa upande mwingine, mafunzo ya mfano wa CPC katika masaa 20 ya mazungumzo ya Wolof (CPC-Wolof ) ni bora kuliko msingi wa MFCC lakini mbaya zaidi kuliko mafunzo ya awali ya CPC-Kiingereza (60K). Huenda ufafanuzi mmoja ni kwamba CPC-Kiingereza kimezoezwa kwa namna nyingi za uzungumzaji kuliko CPC-Wolof. Kwa kushangaza, kubadilisha muundo wetu wa CPC kwa Wolof kwa njia ya fine tuning (CPC-Finetuned-Wolof ) hakuboresha matokeo yoyote katika kazi ya Wolof ASR.

Pia tulichunguza jinsi matumizi ya data kubwa kwa uboreshaji yanavyoboresha utendaji. Jedwali 3 linaelezea matokeo ya PER kwa majaribio yaliyofanywa kwa kuzingatia ukubwa wa data kwa lugha ya Wolof. Jaribio zote zilitumia mfano wa CPC uliofunzwa awali kwenye dataset kubwa sana ya Kiingereza (60k-hrs). Tuligandisha vigezo na kutumia data ya Wolof iliyonakiliwa ya saa 1 kupata PER ya 0.32 (tayari imetangazwa kwenye jedwali 2). Kisha, tulitumia muundo wa CPC-Kiingereza, tukaongeza kiainishaji cha mstari kwa utambuzi wa fonimu na kisha tukafanya uboreshaji wa usanifu mzima (muundo wa msingi + kiainishaji cha mstari) kwa kutumia ama 1h (mstari wa 2d) katika Wolof au 20h (mstari wa 3d) katika Wolof.

p04-01.png

Jedwali 2: Uhamishaji wa mifano iliyofundishwa awali kwa njia ya kujisimamia hadi ASR (inayopimwa kama Kiwango cha Makosa ya Fonimu - PER kwenye seti za majaribio) katika lugha 3 (wol:Wolof, so:Somali, ga:Ga). Linear/MFCCs: msingi kwa kutumia vipengele vya MFCC. CPC English: mfano uliofundishwa awali kwa masaa 60k ya hotuba ya Kiingereza (kutoka (Kahn et al., 2019a)). CPC Wolof: mfano uliofundishwa awali kwa masaa 20 ya data ya Wolof. CPC-Finetuned-Wolof: CPC English iliyofanyiwa uboreshaji kwa masaa 20 ya data ya Wolof. Kwa ASR tunafundisha kiainishaji cha mstari juu ya vipengele vilivyogandishwa kwa kutumia saa 1 kwa kila lugha.

p04-02.png

Jedwali 3: PER kwenye ASR ya Wolof (seti ya majaribio) kwa kutumia saa 1 ya usemi uliyonakiliwa / saa 20 za usemi uliyonakiliwa.

Tunaweza kuchunguza kutokana na matokeo kwamba kutumia kiasi kikubwa cha data (yaani 20hrs) kwa finetuning kunaboresha PER (ambayo ilifikia PER yake bora = 0.28). Uboreshaji huu unatokana na data kubwa zaidi, kwani uboreshaji wa usanifu mzima kwa kutumia saa 1 pekee ya hotuba iliyonakiliwa ulidhoofisha matokeo ikilinganishwa na modeli ya CPC iliyogandishwa (linganisha mistari 1 na 2 ya jedwali lilelile).

Pia tulionyesha kuwa lugha zinazotoka kwenye familia moja zilitengeneza matokeo yasiyoweza kutofautishwa wakati wa kutumia Wolof kama msingi. Wolof na Ga ni washiriki wa familia ya lugha ya Niger-Congo hivyo wakipata 0.43 na 0.44 kwa ajili ya PER. Inaonekana kwamba mfano ulioandaliwa kwa Wolof unaweza kuhamisha vizuri kwa lugha zingine za kijiografia zilizo karibu, lakini madai haya yanapaswa kuthibitishwa na mfano wa uti wa mgongo ulioandaliwa kwa data zaidi ya Wolof.

## 6 Hitimisho

Tuliwasilisha mradi kamili wa maendeleo ya ASR kwa lugha tatu kutoka Afrika: Wolof, Ga, na Somali. Mradi ulijumuisha ukusanyaji wa data (kwa kutumia programu maalum ya simu ya mkononi), kutumia mifano iliyofunzwa awali katika lugha tofauti (Kiingereza), na mafunzo ya mifumo ya utambuzi wa fonimu kwa kiasi kidogo cha data iliyosimamiwa.

Wakati ujifunzaji wa kuhamisha mafunzo kati ya lugha umeonyesha mafanikio mengi katika usemi na uchakataji wa lugha asilia, kazi yetu inaonyesha mafanikio sawa katika lugha kadhaa za Afrika. Mbinu yetu pia inashinda msingi wa MFCC, jambo linaloonyesha kwamba uwakilishi uliojifunzwa na CPC unaweza kujenga mifumo ya ASR hata tunapokuwa na data chache (za usemi-na-maandishi).

Kama kazi za baadaye, mfano mpya wa wav2vec2.0 (Baevski et al., 2020) unaonekana kama mwelekeo wenye matumaini kwa majaribio zaidi ya ujifunzaji wa uwakilishi wa kujisimamia kwa ASR.

## Maelezo

1 http://lig-aikuma.imag.fr

2 https://aimsammi.org

3 https://github.com/besacier/AMMIcourse/tree/master/STUDENTS-RETURN

4 http://www.farshaxan.com/Gabayaa/hadraawi.html

5 https://github.com/besacier/ALFFA_PUBLIC/tree/master/ASR/WOLOF

6 Kufanyia kazi muundo wa wav2vec2.0 ulioletwa hivi karibuni wa Baevski et al. (2020) kunaachwa kwa kazi ya baadaye.

## Marejeo

Philip Bachman, R Devon Hjelm, and William Buchwalter. 2019. Learning representations by maximizing mutual information across views. arXiv preprint arXiv:1906.00910.

Alexei Baevski, Michael Auli, and Abdelrahman Mohamed. 2019. Effectiveness of self-supervised pre-training for speech recognition.

Alexei Baevski, Henry Zhou, Abdelrahman Mohamed, and Michael Auli. 2020. wav2vec 2.0: A framework for self-supervised learning of speech representations.

Laurent Besacier, Elodie Gauthier, and Sylvie Voisin. 2019. Lessons learnt after development and use of a data collection app for language documentation (lig-aikuma). In International Congress of Phonetic Sciences ICPhS 2019, Melbourne, Australia.

Steven Bird, Florian R. Hanke, Oliver Adams, and Haejoong Lee. 2014. Aikuma: A mobile app for collaborative language documentation. ACL 2014.

D. Blachon, E. Gauthier, L. Besacier, G.-N. Kouarata, M. Adda-Decker, and A. Rialland. 2016. Parallel speech collection for under-resourced language studies using the LIG-Aikuma mobile device app. In Proceedings of SLTU (Spoken Language Technologies for Under-Resourced Languages).

Ting Chen, Simon Kornblith, Mohammad Norouzi, and Geoffrey Hinton. 2020a. A simple framework for contrastive learning of visual representations.

Ting Chen, Simon Kornblith, Mohammad Norouzi, and Geoffrey Hinton. 2020b. A simple framework for contrastive learning of visual representations.

Yu-An Chung and James Glass. 2020a. Generative pre-training for speech with autoregressive predictive coding. In ICASSP 2020-2020 IEEE International Conference on Acoustics, Speech and Signal Processing (ICASSP), pages 3497–3501. IEEE.

Yu-An Chung and James Glass. 2020b. Improved speech representations with multi-target autoregressive predictive coding.

Yu-An Chung, Wei-Ning Hsu, Hao Tang, and James R. Glass. 2019. An unsupervised autoregressive model for speech representation learning. CoRR, abs/1904.03240.

Jacob Devlin, Ming-Wei Chang, Kenton Lee, and Kristina Toutanova. 2018. BERT: pre-training of deep bidirectional transformers for language understanding. CoRR, abs/1810.04805.

Jacob Devlin, Ming-Wei Chang, Kenton Lee, and Kristina Toutanova. 2019. Bert: Pre-training of deep bidirectional transformers for language understanding.

Jesse Engel, Lamtharn Hantrakul, Chenjie Gu, and Adam Roberts. 2020. Ddsp: Differentiable digital signal processing.

Elodie Gauthier, Laurent Besacier, Sylvie Voisin, Michael Melese, and Uriel Pascal Elingui. 2016. Collecting resources in sub-saharan african languages for automatic speech recognition: a case study of wolof. In 10th Language Resources and Evaluation Conference (LREC 2016).

Alex Graves, Santiago Fernández, Faustino Gomez, and Jürgen Schmidhuber. 2006. Connectionist temporal classification: Labelling unsegmented sequence data with recurrent neural networks. In Proceedings of the 23rd International Conference on Machine Learning, ICML '06, page 369–376, New York, NY, USA. Association for Computing Machinery.

Kaiming He, Haoqi Fan, Yuxin Wu, Saining Xie, and Ross Girshick. 2020. Momentum contrast for unsupervised visual representation learning.

Olivier J. Hénaff, Aravind Srinivas, Jeffrey De Fauw, Ali Razavi, Carl Doersch, S. M. Ali Eslami, and Aaron van den Oord. 2020. Data-efficient image recognition with contrastive predictive coding.

Jacob Kahn, Morgane Rivière, Weiyi Zheng, Evgeny Kharitonov, Qiantong Xu, Pierre-Emmanuel Mazaré, Julien Karadayi, Vitaliy Liptchinsky, Ronan Collobert, Christian Fuegen, Tatiana Likhomanenko, Gabriel Synnaeve, Armand Joulin, Abdelrahman Mohamed, and Emmanuel Dupoux. 2019a. Libri-light: A benchmark for ASR with limited or no supervision. CoRR, abs/1912.07875.

Jacob Kahn, Morgane Rivière, Weiyi Zheng, Evgeny Kharitonov, Qiantong Xu, Pierre-Emmanuel Mazaré, Julien Karadayi, Vitaliy Liptchinsky, Ronan Collobert, Christian Fuegen, Tatiana Likhomanenko, Gabriel Synnaeve, Armand Joulin, Abdelrahman Mohamed, and Emmanuel Dupoux. 2019b. Libri-light: A benchmark for asr with limited or no supervision.

Kazuya Kawakami, Luyu Wang, Chris Dyer, Phil Blunsom, and Aaron van den Oord. 2020. Learning robust and multilingual speech representations. arXiv preprint arXiv:2001.11128.

M Paul Lewis, Gary F Simons, and Charles D Fennig. 2009. Ethnologue: languages of the world, dallas, texas: Sil international. Online version: http://www. ethnologue. com, 12(12):2010.

Ishan Misra and Laurens van der Maaten. 2019. Self-supervised learning of pretext-invariant representations.

Aaron van den Oord, Yazhe Li, and Oriol Vinyals. 2019. Representation learning with contrastive predictive coding.

Santiago Pascual, Mirco Ravanelli, Joan Serra, Antonio Bonafonte, and Yoshua Bengio. 2019. Learning problem-agnostic speech representations from multiple self-supervised tasks. arXiv preprint arXiv:1904.03416.

Matthew E. Peters, Mark Neumann, Mohit Iyyer, Matt Gardner, Christopher Clark, Kenton Lee, and Luke Zettlemoyer. 2018. Deep contextualized word representations.

Alec Radford, Karthik Narasimhan, Tim Salimans, and Ilya Sutskever. 2018. Improving language understanding by generative pre-training.

Mirco Ravanelli, Jianyuan Zhong, Santiago Pascual, Pawel Swietojanski, Joao Monteiro, Jan Trmal, and Yoshua Bengio. 2020. Multi-task self-supervised learning for robust speech recognition.

Morgane Rivière, Armand Joulin, Pierre-Emmanuel Mazaré, and Emmanuel Dupoux. 2020. Unsupervised pretraining transfers well across languages. In ICASSP 2020-2020 IEEE International Conference on Acoustics, Speech and Signal Processing (ICASSP), pages 7414–7418. IEEE.

Steffen Schneider, Alexei Baevski, Ronan Collobert, and Michael Auli. 2019. wav2vec: Unsupervised Pre-Training for Speech Recognition. In Proc. Interspeech 2019, pages 3465–3469.
