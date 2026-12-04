> Machine translation (sw) of "YAD: Leveraging T5 for Improved Automatic Diacritization of Yorùbá Text" by Akindele Michael Olawole, Jesujoba O. Alabi, Aderonke Busayo Sakpere, David I. Adelani, https://arxiv.org/abs/2412.20218, licensed Creative Commons Attribution 4.0 International (https://creativecommons.org/licenses/by/4.0/). Translation by Ernst van Gassen (Arktos AI Lab), made with open models (fix-deepseek-v4-pro, fix-qwen3.5-397b, glossary, madlad-7b, opus-mt, qwen3.6-27b); checked against the original by automated review, and sentences with errors were replaced by another open-model translation; not reviewed by a human; changes were made.

## YAD: KUTUMIA T5 ILI KUBORESHA UWEKAJI ALAMA ZA SAUTI KIOTOMATIKI KATIKA MAANDISHI YA KIYORÙBÁ

Akindele Michael Olawole, Jesujoba O. Alabi, Aderonke Busayo Sakpere, David I. Adelani

**Taasisi**  
Akindele Michael Olawole1 ∗, Jesujoba O. Alabi2*, Aderonke Busayo Sakpere1, David I. Adelani3  
1Department of Computer Science, University of Ibadan, Nigeria  
2Spoken Language Systems (LSV), Saarland University, Saarland Informatics Campus, Germany  
3University College London  
, 

## MUHTASARI

Katika kazi hii, tunawasilisha seti ya data ya kipimo ya kuweka alama za diacritics kiotomatiki kwa Kiyorùbá (YAD) kwa ajili ya kutathmini mifumo ya kuweka alama za diacritics ya Kiyorùbá. Zaidi ya hayo, tulifunza awali Transformer ya maandishi-kwa-maandishi, modeli ya T5 kwa Kiyorùbá na tulionyesha kuwa modeli hii inashinda modeli kadhaa za T5 zilizofunzwa kwa lugha nyingi. Hatimaye, tulionyesha kwamba data zaidi na modeli kubwa zaidi ni bora katika kuweka alama za diacritics kwa Kiyorùbá.

Utangulizi Yorùbá, lugha inayozungumzwa hasa katika Afrika Magharibi, inajulikana kwa asili yake ya toni ambayo inatambulika kwa matumizi makubwa ya alama za sauti ili kuashiria tofauti za toni. Katika Yorùbá na lugha nyingine nyingi, alama za diacritics zina jukumu muhimu katika kutofautisha maana za neno na katika matamshi ya neno, na kufanya uwekaji sahihi wa alama za diacritics kuwa muhimu kwa mawasiliano yenye ufanisi na kazi za usindikaji wa lugha (Skiredj & Berrada, 2024). Hata hivyo, kuandika herufi za diacritic kwa mikono huchukua muda mrefu na inahitaji utaalamu maalum wa lugha, jambo linalochochea maendeleo ya mifumo ya kiotomatiki ya kuandika herufi za diacritic. Katika miaka ya hivi karibuni, maendeleo makubwa yamefanyika katika mbinu za uchakataji wa lugha asilia (NLP), na kusababisha uchunguzi wa njia mbalimbali za kuendesha kiotomatiki mchakato wa kuweka alama za sauti kwa lugha zinazotumia alama za sauti (Náplava et al., 2018; Mubarak et al., 2019; Náplava et al., 2021; Stankevicius et al., 2022, inter alia) ikiwemo Yorùbá (Orife, 2018; Orife et al., 2020). Licha ya juhudi hizi, kuna ukosefu wa seti ya data ya kipimo sanifu kwa ajili ya kutathmini na kulinganisha mifumo ya uwekaji alama za sauti ya Kiyorùbá iliyotengenezwa. Zaidi ya hayo, msisitizo umekuwa kwa kiasi kikubwa juu ya ukuzaji wa modeli badala ya kutathmini utumikaji wa mifumo hii, hasa katika muktadha wa modeli nyepesi miongoni mwa kuenea kwa mitandao mikubwa ya neva katika utafiti wa kisasa wa NLP. Katika utafiti huu, tunashughulikia mapengo haya kwa kuanzisha YAD (Yorùbá Automatic Diacritization Dataset), ambayo tumeikusanya kwa kutumia seti ya data ya MENYO-20k (Adelani et al., 2021). Zaidi ya hayo, tunalenga katika kutengeneza vifaa vya kuweka alama za diacritics vyepesi kwa Kiyoruba, kwa kutumia usanifu wa Transformer wa maandishi-kwa-maandishi wa T5 (Raffel et al., 2020), ili kuboresha utumiaji na ufanisi katika enzi za mitandao mikubwa ya neva. Kwa ajili ya uwezekano wa kurudia, tunatoa msimbo wetu na data kwenye GitHub.

Tahajia ya lugha ya Yorùbá inategemea herufi za Kilatini. Alfabeti zake zinajumuisha herufi 25 za Kilatini zikiondoa herufi c, q, v, x na z, na ina herufi tano za ziada (ẹ, gb, ṣ , ọ) zinazowakilisha sauti fulani. Alama za diacritiki, ikiwa ni pamoja na alama za msisitizo na nukta chini ya herufi, hutumika katika Yorùbá kurekodi toni na kimo cha irabu. Toni hizo ni pamoja na toni za chini, za kati na za juu ambazo huashiriwa kwa lafudhi ya mstari unaoshuka (k.m. "à"), lafudhi ya mstari mlalo wa hiari (k.m. "ā") na lafudhi ya mstari unaopanda (k.m. "á") mtawalia.

Seti ya data ya kuweka alama za diacritics kiotomatiki ya Kiyorùbá (YAD) Katika kazi hii, tunawasilisha YAD, seti ya data iliyoundwa kwa ajili ya kutathmini mifumo ya kuweka alama za diacritics kwa Kiyorùbá. YAD imeundwa kwa msingi wa seti ya data ya MENYO-20k, ambayo ni kiwango cha kurejelea kwa tafsiri ya Kiingereza-Yorùbá, ikiwa na sentensi 20,000 zinazolingana. Tuligawanya upande wa Yorùbá wa data ya majaribio ya MENYO-20k katika nusu mbili, tukitenga nusu moja kama seti ya maendeleo (Dev.) na nusu nyingine kama seti ya majaribio (Test). Tulihakikisha kuwa nusu zote mbili za data ziliwakilishwa sawa katika maeneo yote yaliyopo katika MENYO-20k. Kwa kuzingatia mgawanyiko huu, tulitumia mbinu nne za kubashiri kwenye data, tukizingatia asili ya mfuatano-kwa-mfuatano wa kazi ya kuweka alama za diacritics. Kazi hii inahitaji upande wa chanzo na upande wa lengo, ambapo upande wa chanzo unaweza kuwa na maandishi ya Kiyorùbá bila alama za diacritics au maandishi yenye alama za diacritics kwa sehemu, na upande wa lengo ni maandishi ya Kiyorùbá yenye alama za diacritics kikamilifu.

Ili kuunda na kuandaa upande wa chanzo wa data, mbinu zifuatazo zilitumika kwa uwiano maalum kwenye maandishi asilia, yaliyowekwa alama za matamshi vizuri: (i) kuondolewa kwa alama zote za matamshi kwa asilimia 60 ya data, (ii) kuondolewa kwa alama za toni pekee kwa asilimia 20 ya data, (iii) mchanganyiko wa (ii) na kuondolewa kwa neno lolote la nasibu kwa asilimia 10, na (iv) mchanganyiko wa (ii) na kubadilishana nafasi za maneno mawili tofauti (yanayotumika kwa sentensi zenye maneno zaidi ya mawili pekee). Ambapo (iii) na (iv) zinaweza kuonekana kama kazi za kujaza nafasi na kurekebisha makosa ya sarufi mtawalia. Mfano 1, unaonyesha mfano kutoka kwenye seti ya maendeleo ambapo (iv) ilitumika ambapo sibẹsibẹ, na Ṣugbọn zilibadilishwa nafasi upande wa chanzo.

(1) source: sibẹsibẹ, Ṣugbọn Mama o gbagbọ. reference: Ṣùgbụ́n síbẹ̀síbẹ̀, Màmá ò gbàgbọ́

Modeli ya uwekaji alama za matamshi Tunafanya mafunzo ya awali ya modeli za T5 kutoka mwanzo kwa kutumia korasi ya Kiyorùbá ya WURA (Oladipo et al., 2023) na JW300 (Agić & Vulić, 2019) kwa ukubwa tofauti: tiny (idadi ya tabaka za encoder/decoder (L=4), vichwa (H=4)), mini (L=4, H=4), small (L=8, H=6), base (L=12, H=12) zinazolingana na vigezo vya 14M, 18M, 60M na 280M. Modeli zote hutumia ukubwa wa msamiati wa 32K isipokuwa modeli ndogo. Tuliita modeli yetu oyo-T5. . Modeli zote zilifunzwa awali kwa kutumia msimbo wa HuggingFace Flax na TPU v3-8 kwa hatua 100-200K, jambo lililochukua takriban siku moja kila moja.

Baada ya mafunzo ya awali, tulifundisha modeli zetu za baseline za kuweka alama za diacritics kwa uboreshaji wa modeli za lugha zilizopo zilizofundishwa kwa lugha nyingi, MT5 (Xue et al., 2021), AfriMT5 (Adelani et al., 2022), AfriTeVa-V2 (Oladipo et al., 2023), na UMT5 (Chung et al., 2023). Tunatumia MT5-base, Afri-MT5-base, toleo la msingi na kubwa la AfriTeVa-V2, na UMT5. tunaboresha modeli hizi kwa kutumia HuggingFace Transformers (Wolf et al., 2020). Modeli hizi za mwisho za diacritization hupimwa kwa kutumia seti za majaribio na maendeleo za SacreBLEU (Post, 2018) na ChrF (Popović, 2015).

Data ya mafunzo na tathmini Kwa majaribio yetu, tulifunza modeli za kuweka alama za diacritics kwa kutumia data kutoka vyanzo vitatu, ambavyo ni, Biblia ya Yorùbá, mchanganyiko wa mgawanyiko wa mafunzo na maendeleo wa MENYO-20k (sasa inaitwa mgawanyiko wa mafunzo wa YAD kutoka hapa kuelekea mbele), na JW300 (Agić & Vulić, 2019). Jedwali 1 linaonyesha idadi ya sentensi katika kila mgawanyiko. Mchanganyiko tofauti wa seti hizi za data ulitumika kufunza modeli zetu, na isipokuwa kama ilivyoelezwa vinginevyo, tulitekeleza mbinu nne zilizoelezwa awali kwenye data zoezi pia. Tulitathmini modeli zetu kwenye vipande vya maendeleo na vya majaribio vya YAD, na pia kwenye seti ya majaribio ya Global Voices (GV) iliyopo kutoka Orife et al. (2020). Zaidi ya hayo, tulitumia sampuli ya asilimia 10 ya Biblia kama seti ya majaribio. Ili wengine waweze kuzalisha upya kazi hii, tunatoa msimbo wetu, data na modeli kwenye GitHub.

Baseline models na matokeo Tulifunza modeli za kuweka alama za diacritics kwa uboreshaji wa MT5, Afri-MT5, AfriTeVa-V2, na UMT5, kwenye sehemu ya mafunzo ya YAD. Matokeo ya majaribio kama yanavyoonyeshwa katika Jedwali 2 yanaonyesha kuwa AfriTeVa-V2-large inazidi modeli nyingine za lugha nyingi sana. Cha kufurahisha, Oyo-T5-base inaonyesha ushindani kwenye BLEU na CHRF sawa na AfriTeVa-V2-large, licha ya kuwa na vigezo vichache ikilinganishwa na AfriTeVa-V2-large.

p02-01.png

Jedwali 2: Tathmini ya modeli ya kuweka alama za diacritics kwenye seti za YAD Dev. na Test.

Jedwali 1: Jinsi data ya korasi tofauti inavyogawanywa.

Athari ya kuongeza ukubwa wa modeli Kwa kuwa Oyo-T5-base ni modeli yenye ushindani licha ya ukubwa wake, tulichagua kufundisha viweka-alama vyepesi kwa kufanya uboreshaji wa vibadala vidogo vya modeli ya Oyo-T5 kwenye data zoezi ya YAD ili kuchunguza athari ya ukubwa wa modeli kwenye kazi hii. Tulitathmini modeli kwenye YAD dev. na seti za majaribio. Kama inavyoonyeshwa kwenye Jedwali 4, modeli kubwa ni bora kwa kazi hii. Hata hivyo, Oyo-T5-small yenye vigezo 60M hata ilishinda AfriTeVa-base yenye vigezo 313M kwenye kazi ileile.

Athari ya kuongeza data zoezi Tukiendelea, tunachagua kutathmini athari ya ukubwa wa data zoezi kwenye modeli za kuweka alama za diacritics. Kwa hiyo, tulifunza modeli mpya za kuweka alama za diacritics kwenye Biblia, JW300, na mchanganyiko wao na data zoezi za YAD kwa kutumia Oyo-T5-base kama modeli ya msingi na kuzitathmini kwenye seti za majaribio za Biblia, GV, na YAD. Kwa seti hizi za majaribio, tunatumia toleo ambapo alama zote za diacritics zimeondolewa kutoka upande wa chanzo bila kutumia mbinu zilizoelezwa awali.

Jedwali 3 inaonyesha kwamba mafunzo juu ya data zaidi ni bora. Pia, mafunzo kwa JW300 pekee yalishinda matokeo bora zaidi yaliyopatikana na Orife et al. (2020) kwenye GV kwa pointi 11.6 za BLEU. Zaidi ya hayo, tuligundua kuwa modeli zilizofunzwa kwenye kikoa maalum huwa na utendaji bora zaidi kwenye kikoa hicho. Kwa mfano, modeli zilizofunzwa kwenye Biblia zilipata uboreshaji wa pointi +17.6 za BLEU ikilinganishwa na modeli inayofuata kwa utendaji bora, ambayo ilifunzwa kwenye JW300. Ni muhimu kutambua kuwa data za mafunzo ya YAD, zilizopatikana kutokana na mchanganyiko wa mafunzo ya MENYO-20k na maendeleo, zilijumuisha habari za Global Voices. Kwa hiyo, tunashuku kuwa alama zake za juu za BLEU kwenye seti ya majaribio ya GV zinaweza kuhusishwa na uwezekano wa uvujaji wa data. Hatimaye, matokeo yetu yanapendekeza kuwa data nyingi kwa ujumla husababisha utendaji bora, kama inavyothibitishwa na matokeo kutoka kwa modeli iliyofunzwa kwenye seti ya data iliyochanganywa.

p03-01.png

Jedwali 3: Athari ya kiwango cha data kwenye Biblia, GV na YAD. Jedwali 4: Athari ya kiwango cha modeli kwenye YAD.

Hitimisho Katika kazi hii tunawasilisha seti ya data ya kipimo ya kuweka alama za diacritics kiotomatiki kwa Kiyorùbá (YAD) ya kutathmini mifumo ya kuweka alama za diacritics ya Kiyorùbá. Zaidi ya hayo, tulifunza awali modeli ya Transformer ya maandishi-kwa-maandishi, T5 kwa Kiyorùbá na tulionyesha kuwa modeli hii inashinda modeli kadhaa za T5 zilizofunzwa kwa lugha nyingi. Hatimaye, tulionyesha kwamba data zaidi na modeli kubwa zaidi ni bora katika kuweka alama za diacritics kwa Kiyorùbá.

## SHUKRANI

Jesujoba Alabi aliungwa mkono kwa sehemu na mradi wa SLIK wa BMBF (Wizara ya Elimu na Utafiti ya Ujerumani) chini ya ruzuku 01IS22015C. David Adelani anatambua msaada wa mpango wa DeepMind Academic Fellowship. Kazi hii iliungwa mkono kwa sehemu na mikopo ya Oracle Cloud na rasilimali zinazohusiana zilizotolewa na Oracle.

## Maelezo

∗ Mchango sawa.

1 https://github.com/ajesujoba/YAD

2 Lahaja ya Oyo Yorùbá (YO) ya T5. Lahaja ya Oyo ni lahaja iliyowekwa kanuni kwa ajili ya kuandika Yorùbá.

3 kigawanyaji "intl", data zote huja bila kugawanywa.

4 https://github.com/ajesujoba/YAD

5 Pia tunachambua athari hii kwenye maandishi yenye doti chini tu upande wa chanzo na kutoa matokeo katika Kiambatisho A

## MAREJEO

David Adelani, Dana Ruiter, Jesujoba Alabi, Damilola Adebonojo, Adesina Ayeni, Mofe Adeyemi, Ayodele Esther Awokoya, and Cristina España-Bonet. The effect of domain and diacritics in Yoruba–English neural machine translation. In Kevin Duh and Francisco Guzmán (eds.), Proceedings of Machine Translation Summit XVIII: Research Track, pp. 61–75, Virtual, August 2021. Association for Machine Translation in the Americas. URL https://aclanthology.org/2021.mtsummit-research.6.

David Adelani, Jesujoba Alabi, Angela Fan, Julia Kreutzer, Xiaoyu Shen, Machel Reid, Dana Ruiter, Dietrich Klakow, Peter Nabende, Ernie Chang, Tajuddeen Gwadabe, Freshia Sackey, Bonaventure F. P. Dossou, Chris Emezue, Colin Leong, Michael Beukman, Shamsuddeen Muhammad, Guyo Jarso, Oreen Yousuf, Andre Niyongabo Rubungo, Gilles Hacheme, Eric Peter Wairagala, Muhammad Umair Nasir, Benjamin Ajibade, Tunde Ajayi, Yvonne Gitau, Jade Abbott, Mohamed Ahmed, Millicent Ochieng, Anuoluwapo Aremu, Perez Ogayo, Jonathan Mukiibi, Fatoumata Ouoba Kabore, Godson Kalipe, Derguene Mbaye, Allahsera Auguste Tapo, Victoire Memdjokam Koagne, Edwin Munkoh-Buabeng, Valencia Wagner, Idris Abdulmumin, Ayodele Awokoya, Happy Buzaaba, Blessing Sibanda, Andiswa Bukula, and Sam Manthalu. A few thousand translations go a long way! leveraging pre-trained models for African news translation. In Proceedings of the 2022 Conference of the North American Chapter of the Association for Computational Linguistics: Human Language Technologies, pp. 3053–3070, Seattle, United States, July 2022. Association for Computational Linguistics. doi: 10.18653/v1/2022.naacl-main.223. URL https://aclanthology.org/2022.naacl-main.223.

Željko Agić and Ivan Vulić. JW300: A wide-coverage parallel corpus for low-resource languages. In Anna Korhonen, David Traum, and Lluís Màrquez (eds.), Proceedings of the 57th Annual Meeting of the Association for Computational Linguistics, pp. 3204–3210, Florence, Italy, July 2019. Association for Computational Linguistics. doi: 10.18653/v1/P19-1310. URL https://aclanthology.org/P19-1310.

Hyung Won Chung, Xavier Garcia, Adam Roberts, Yi Tay, Orhan Firat, Sharan Narang, and Noah Constant. Unimax: Fairer and more effective language sampling for large-scale multilingual pretraining. In The Eleventh International Conference on Learning Representations, 2023. URL https://openreview.net/forum?id=kXwdL1cWOAi.

Hamdy Mubarak, Ahmed Abdelali, Hassan Sajjad, Younes Samih, and Kareem Darwish. Highly effective Arabic diacritization using sequence to sequence modeling. In Jill Burstein, Christy Doran, and Thamar Solorio (eds.), Proceedings of the 2019 Conference of the North American Chapter of the Association for Computational Linguistics: Human Language Technologies, Volume 1 (Long and Short Papers), pp. 2390–2395, Minneapolis, Minnesota, June 2019. Association for Computational Linguistics. doi: 10.18653/v1/N19-1248. URL https://aclanthology.org/N19-1248.

Jakub Náplava, Milan Straka, Pavel Straňák, and Jan Hajič. Diacritics restoration using neural networks. In Nicoletta Calzolari, Khalid Choukri, Christopher Cieri, Thierry Declerck, Sara Goggi, Koiti Hasida, Hitoshi Isahara, Bente Maegaard, Joseph Mariani, Hélène Mazo, Asuncion Moreno, Jan Odijk, Stelios Piperidis, and Takenobu Tokunaga (eds.), Proceedings of the Eleventh International Conference on Language Resources and Evaluation (LREC 2018), Miyazaki, Japan, May 2018. European Language Resources Association (ELRA). URL https://aclanthology.org/L18-1247.

Jakub Náplava, Milan Straka, and Jana Straková. Diacritics restoration using BERT with analysis on czech language. CoRR, abs/2105.11408, 2021. URL https://arxiv.org/abs/2105.11408.

Akintunde Oladipo, Mofetoluwa Adeyemi, Orevaoghene Ahia, Abraham Owodunni, Odunayo Ogundepo, David Adelani, and Jimmy Lin. Better quality pre-training data and t5 models for African languages. In Houda Bouamor, Juan Pino, and Kalika Bali (eds.), Proceedings of the 2023 Conference on Empirical Methods in Natural Language Processing, pp. 158–168, Singapore, December 2023. Association for Computational Linguistics. doi: 10.18653/v1/2023.emnlp-main.11. URL https://aclanthology.org/2023.emnlp-main.11.

Iroro Orife. Attentive sequence-to-sequence learning for diacritic restoration of yorùbá language text. Proc. Interspeech 2018, pp. 2848–2852, 2018.

Iroro Orife, David I. Adelani, Timi Fasubaa, Victor Williamson, Wuraola Fisayo Oyewusi, Olamilekan Wahab, and Kola Tubosun. Improving yorùbá diacritic restoration, 2020.

Maja Popović. chrF: character n-gram F-score for automatic MT evaluation. In Ondřej Bojar, Rajan Chatterjee, Christian Federmann, Barry Haddow, Chris Hokamp, Matthias Huck, Varvara Logacheva, and Pavel Pecina (eds.), Proceedings of the Tenth Workshop on Statistical Machine Translation, pp. 392–395, Lisbon, Portugal, September 2015. Association for Computational Linguistics. doi: 10.18653/v1/W15-3049. URL https://aclanthology.org/W15-3049.

Matt Post. A call for clarity in reporting BLEU scores. In Proceedings of the Third Conference on Machine Translation: Research Papers, pp. 186–191, Belgium, Brussels, October 2018. Association for Computational Linguistics. URL https://www.aclweb.org/anthology/W18-6319.

Colin Raffel, Noam Shazeer, Adam Roberts, Katherine Lee, Sharan Narang, Michael Matena, Yanqi Zhou, Wei Li, and Peter J. Liu. Exploring the limits of transfer learning with a unified text-to-text transformer. Journal of Machine Learning Research, 21(140):1–67, 2020. URL http://jmlr.org/papers/v21/20-074.html.

Abderrahman Skiredj and Ismail Berrada. Arabic text diacritization in the age of transfer learning: Token classification is all you need, 2024.

Lukas Stankevicius, Mantas Lukosevicius, Jurgita Kapociute-Dzikiene, Monika Briediene, and Tomas Krilavicius. Correcting diacritics and typos with byt5 transformer model. CoRR, abs/2201.13242, 2022. URL https://arxiv.org/abs/2201.13242.

Thomas Wolf, Lysandre Debut, Victor Sanh, Julien Chaumond, Clement Delangue, Anthony Moi, Pierric Cistac, Tim Rault, Remi Louf, Morgan Funtowicz, Joe Davison, Sam Shleifer, Patrick von Platen, Clara Ma, Yacine Jernite, Julien Plu, Canwen Xu, Teven Le Scao, Sylvain Gugger, Mariama Drame, Quentin Lhoest, and Alexander Rush. Transformers: State-of-the-art natural language processing. In Qun Liu and David Schlangen (eds.), Proceedings of the 2020 Conference on Empirical Methods in Natural Language Processing: System Demonstrations, pp. 38–45, Online, October 2020. Association for Computational Linguistics. doi: 10.18653/v1/2020. emnlp-demos.6. URL https://aclanthology.org/2020.emnlp-demos.6.

Linting Xue, Noah Constant, Adam Roberts, Mihir Kale, Rami Al-Rfou, Aditya Siddhant, Aditya Barua, and Colin Raffel. mT5: A massively multilingual pre-trained text-to-text transformer. In Kristina Toutanova, Anna Rumshisky, Luke Zettlemoyer, Dilek Hakkani-Tur, Iz Beltagy, Steven Bethard, Ryan Cotterell, Tanmoy Chakraborty, and Yichao Zhou (eds.), Proceedings of the 2021 Conference of the North American Chapter of the Association for Computational Linguistics: Human Language Technologies, pp. 483–498, Online, June 2021. Association for Computational Linguistics. doi: 10.18653/v1/2021.naacl-main.41. URL https://aclanthology.org/2021.naacl-main.41.

## A ATHARI YA KUTUMIA ALAMA ZA SAUTI KWA MAANDISHI YASIYO NA ALAMA ZA SAUTI IKILINGANISHWA NA MAANDISHI YENYE NUKTA CHINI YA HERUFI TU

p05-01.png

Jedwali 5: Athari ya kutumia alama za sauti kwenye maandishi yasiyo na alama za sauti ikilinganishwa na maandishi yenye alama za chini tu
