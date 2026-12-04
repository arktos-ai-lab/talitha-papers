> Machine translation (sw) of "EkoHate: Offensive and Hate Speech Detection for Code-switched Political discussions on Nigerian Twitter" by Comfort Eseohen Ilevbare, Jesujoba Oluwadara Alabi, David Ifeoluwa Adelani, Firdous Damilola Bakare, Oluwatoyin Bunmi Abiola, Oluwaseyi Adesina Adeyemo, https://openreview.net/forum?id=OSHSs8D0AL, licensed Creative Commons Attribution 4.0 International (https://creativecommons.org/licenses/by/4.0/). Translation by Ernst van Gassen (Arktos AI Lab), made with open models (fix-deepseek-v4-pro, fix-qwen3.5-397b, glossary, madlad-7b, opus-mt, qwen3.6-27b); checked against the original by automated review, and sentences with errors were replaced by another open-model translation; not reviewed by a human; changes were made.

## EKOHATE: UGUNDUZI WA MATAMSHI YA KERESHI NA YA CHUKI KATIKA MIJADALA YA KISIASA INAYOBADILISHA MISIMBO KATIKA TWITA YA NIGERIA

Comfort Eseohen Ilevbare, Jesujoba Oluwadara Alabi, David Ifeoluwa Adelani, Firdous Damilola Bakare, Oluwatoyin Bunmi Abiola, Oluwaseyi Adesina Adeyemo

**Taasisi**  
Comfort Eseohen Ilevbare1 ∗, Jesujoba Oluwadara Alabi2 ∗, David Ifeoluwa Adelani3,  
Firdous Damilola Bakare1, Oluwatoyin Bunmi Abiola1 and Oluwaseyi Adesina Adeyemo1  
1Department of Computer Science, Afe Babalola University, Ado-Ekiti, Nigeria  
2Spoken Language Systems (LSV), Saarland University, Saarland Informatics Campus, Germany  
3University College London  
,   


## MUHTASARI

Wanaigeria wana uwepo mkubwa mtandaoni na wanajadili shughuli za kisiasa na masuala ya siku kwa bidii. Hii ilionekana hasa wakati wa uchaguzi mkuu wa 2023, ambapo Twitter ilitumika kwa kampeni, ukaguzi wa ukweli na uthibitisho, na hata mazungumzo chanya na hasi. Hata hivyo, kazi ndogo au hakuna imefanyika katika utambuzi wa matusi na hotuba za chuki nchini Nigeria. Katika ripoti hii, tumekusanya data za Twitter zilizoelekezwa kwa wagombea watatu wa uchaguzi wa ugavana katika jimbo lenye idadi kubwa ya watu na lenye uchumi imara nchini Nigeria; jimbo la Lagos, kwa lengo la kugundua maneno ya chuki na uchochezi katika majadiliano ya kisiasa. Tunatengeneza EKOHATE—seti ya data ya lugha ya matusi na matamshi ya chuki kwa ajili ya mijadala ya kisiasa kati ya wagombea watatu na wafuasi wao kwa kutumia mpango wa ufafanuzi wa binary (kawaida vs matusi) na wa kina wa lebo nne. Tumechambua seti yetu ya data na kutoa tathmini ya kijarabati ya mbinu za kisasa zaidi katika mazingira yote ya kujifunza kwa usimamizi na ya kuhamisha mafunzo kati ya lugha. Katika mazingira ya kuongozwa, matokeo ya tathmini yetu katika mipango yote miwili ya ufafanuzi ya namna mbili na ya lebo nne yanaonyesha kwamba tunaweza kufikia pointi 95.1 na 70.3 za F1 mtawalia. Zaidi ya hayo, tunaonyesha kwamba seti yetu ya data inahamishwa vizuri sana kwa seti mbili za data za kukera zinazopatikana hadharani (OLID na HateUS2020) kwa angalau alama 62.7 za F1.

## 1 UTANGULIZI

Mtandao wa intaneti, pamoja na majukwaa mbalimbali ya mitandao ya kijamii, umeunganisha ulimwengu wetu, na hivyo kuwezesha mawasiliano ya wakati halisi. Eneo moja ambalo limepata faida kutokana na matumizi ya njia za mitandao ya kijamii ni uchaguzi katika ngazi mbalimbali. Utafiti umeonyesha kuwa majukwaa haya yana athari kwa matokeo ya uchaguzi katika nchi tofauti (Fujiwara et al., 2021; Carney, 2022), lakini si bila kuenea kwa habari za uongo (Grinberg et al., 2019; Carlson, 2020; Yerlikaya & Toker, 2020), usambazaji wa maneno ya chuki (Siegel et al., 2021; Nwozor et al., 2022), na aina nyingine mbalimbali za mashambulizi. Kwa hivyo, juhudi zimefanywa kutambua kiotomatiki maoni yenye chuki na yenye kugawanya Davidson et al. (2017). Hizo zinajumuisha mbinu zilizosimamiwa, ambazo hulenga katika kukusanya na kuunda seti za data za matamshi ya chuki (Mathew et al., 2021; Demus et al., 2022; Ron et al., 2023; Piot et al., 2024).

Hata hivyo, idadi kubwa ya data hizi ziliundwa kwa ajili ya uchaguzi Marekani (Suryawanshi et al., 2020; Grimminger & Klinger, 2021; Zahrah et al., 2022) na nchi nyingine zisizo za Afrika (Alfina et al., 2017; Febriana & Budiarto, 2019). Katika kazi hii, tunalenga katika uchaguzi wa Nigeria. Wanaigeria wana uwepo mkubwa mtandaoni na wanajadili shughuli za kisiasa na masuala ya siku kwa bidii. Hii ilionekana hasa wakati wa uchaguzi mkuu wa 2023, ambapo Twitter ilitumika kwa kampeni, ukaguzi wa ukweli na uthibitisho, na hata mazungumzo chanya na hasi. Hata hivyo, ni machache au hakuna yoyote ambayo imefanywa katika kugundua usemi wenye kuudhi na wenye chuki nchini Nigeria.

Katika makala hii, tunaunda EKOHATE—seti mpya ya data ya kugundua lugha ya matusi na matamshi ya chuki yenye mchanganyiko wa msimbo, iliyo na tweets 3,398 zilizofafanuliwa zilizokusanywa kutoka kwenye machapisho na majibu ya wagombea watatu wakuu wa kisiasa mjini Lagos, zilizofafanuliwa kwa kutumia mpango wa ufafanuzi wa aina mbili ("kawaida" dhidi ya "matusi" yaani matusi na chuki) na mpango wa ufafanuzi wa kina wenye lebo nne. Mpango wa ufafanuzi wa lebo nne unagawanya tweeti katika "kawaida", "matumizi ya lugha ya matusi", "chuki", na "dharau". Kategoria ya mwisho iliongezwa kutokana na ugumu wa kuainisha baadhi ya twiti ambazo hazifai vizuri katika "kawaida" au "matusi" lakini zinaonyesha kutopenda kwa nguvu kwa toni isiyoegemea upande wowote, kama ilivyopendekezwa na (Ron et al., 2023). Jedwali 1 linaonyesha baadhi ya mifano ya twiti na uainishaji wake. Mfano wa mwisho "You will still be voted out of office sir." hautoshei katika kategoria ya "kukera" lakini unaweza kuwa "dharau" kwa Gavana aliyepo madarakani, ukimaanisha kwamba licha ya kampeni yake, bado angepigwa kura ya kumwondoa.

p02-01.png

Jedwali 1: Mifano ya twiti, lebo zake chini ya mipango miwili ya uwekaji lebo. Ambapo N ni Kawaida, O ni ya kukera (yaani, ya matusi na ya chuki), A ni ya matusi, na C ni dharau.

Tathmini yetu inaonyesha kwamba tunaweza kutambua twiti za kukera kwa utendaji wa juu wa 95.1 F1 kwa kuboresha modeli ya BERT ya Twitter maalum ya kikoa Barbieri et al. (2020). Hata hivyo, katika mpango wa ufafanuzi wa lebo nne, alama ya F1 hushuka hadi 70.3 F1 ikionyesha ugumu wa mpango wa uwekaji lebo kwa kina. Zaidi ya hayo, tunaendesha majaribio ya uhamisho wa kujifunza kwa kutumia OLID (Zampieri et al., 2019) na HateUS2020 (Grimminger & Klinger, 2021) ambayo yalifikia pointi 71.1 F1 na 58.6 F1 kulingana na seti ya mtihani wa EKOHATE. Kwa kuvutia, tunagundua kwamba seti yetu ya data inafanikisha utendaji mzuri wa uhamishaji hadi kwenye seti za data zilizopo, ikifikia alama ya F1 ya 71.8 kwenye OLID na 62.7 F1 kwenye HateUS2020, jambo linaloonyesha kwamba seti yetu ya data iliyofafanuliwa inajumlisha kwa mijadala ya kisiasa katika maeneo mengine kama Marekani licha ya umaalumu wa kitamaduni na asili ya mchanganyiko wa lugha ya seti yetu ya data. Tunatumai seti yetu ya data itahimiza tathmini ya mbinu za kugundua usemi wa chuki katika nchi mbalimbali. Ili kuhakikisha uwezo wa kurudia, tunatoa msimbo wetu, data na modeli kwenye GitHub

## 2 SETI YA DATA YA EKOHATE

## 2.1 Uchaguzi wa Gavana wa Lagos

Lagos (pia inajulikana kama Èkó) ni kitovu cha kibiashara cha Nigeria, mji mkuu wa zamani wa Nigeria, na mji wenye wakazi wengi zaidi nchini Nigeria na Afrika kwa jumla ya wakazi milioni 15 kulingana na Sasu (2023). Katika uchaguzi wa Nigeria wa 2023, Lagos huenda ikawa jimbo la kimkakati zaidi kwa sababu ya nguvu yake ya kupiga kura, na muhimu zaidi kwa sababu mgombea mkuu wa uchaguzi wa urais ni kutoka Lagos. Kulikuwa na wagombea watatu wakuu kutoka vyama vikuu vya kisiasa: All Progressives Congress (APC), Peoples Democratic Party (PDP), na Labour Party (LP). Hilo la mwisho lilikuwa na umaarufu mkubwa hasa kwenye mitandao ya kijamii na hasa miongoni mwa vijana kwa sababu Wanigeria waliliona kama nguvu ya tatu. Kwa hiyo, kulikuwa na twiti nyingi zenye utata na zenye kuudhi kwenye mitandao ya kijamii wakati wa uchaguzi wa Lagos. Hivyo, tunalenga kuchambua tweets za kisiasa wakati wa uchaguzi wa mwisho wa Lagos.

## 2.2 MPANGO WA KUTIA LEBELI

Kuna mifumo tofauti ya kuweka lebo kwa matamshi ya kukera na matamshi ya chuki kwenye mitandao ya kijamii. Njia rahisi zaidi ni kuainisha tweets kama aidha ya kukera au isiyo ya kukera (Zampieri et al., 2019). Katika fasihi (Davidson et al., 2017; Founta et al., 2018), ni maarufu kutofautisha kati ya aina ya maudhui ya kukera kama ya matusi au ya chuki. Hapa, tulitumia mpango wa kuweka lebo wa kawaida (au usio na kukera), matusi, chuki, na dharau. Moja ya mwisho iliongezwa kulingana na ugumu wa kutofautisha kwa usahihi baadhi ya tweets za kisiasa zinazoonyesha kutopendezwa kwa mtu fulani lakini zilizoonyeshwa kwa kutumia sauti isiyo na upande wowote, kufuatia uainishaji wa Ron et al. (2023). Mifano ya twiti kama hizo ni: "Just dey play oooo" na "The sheer effrontery! (..to be contesting)", "As if we were sitting before" (jibu kwa—Èkó E dìde (stand up Lagos)!! GRV..).

Ukusanyaji wa data na ufafanuzi: Twiti zilitolewa kwa mikono kutoka kwenye jukwaa la Twitter katika kipindi cha wiki kumi na takriban twiti 3,398 zilikusanywa na kufafanuliwa. Kwa madhumuni ya utafiti huu, ni twiti na majibu kutoka kwa wagombea watatu—Babajide Olusola Sanwo-Olu anayewakilisha APC, Gbadebo Chinedu Patrick Rhodes-Vivour anayejulikana kwa jina la GRV anayewakilisha LP, na Abdul-Azeez Olajide Adediran, anayejulikana kwa jina la Jandor anayewakilisha PDP, ndizo zilizotumika kutokana na mwingiliano na hisia nyingi kwenye kurasa zao, zikitoa data ya kutosha kwa utafiti huu. Korasi hiyo ilifafanuliwa na wafanyakazi wa kujitolea wawili kwa aina tano tofauti za lebo zifuatazo, kawaida, dharau, matusi, na chuki na isiyobainika. Hakuna moja ya tweets zilizochukuliwa kama isiyo na uhakika. Alama ya makubaliano ya uchambuzi kwa mujibu wa alama ya Fleiss Kappa ni 0.43 ikionyesha makubaliano ya wastani. Kwa kuwa tuna wachambuzi wawili tu, hatukuweza kutumia kura ya wengi. Ili kuamua ufafanuzi wa mwisho, tunawaomba hao wawili wakutane ana kwa ana, wajadili na kutatua ufafanuzi unaopingana. Hatimaye, mmoja wa waandishi wa makala alifanya mapitio ya ufafanuzi ili kuhakikisha ulinganifu.

p03-01.png

(a) Usambazaji wa darasa kwa kila mgombea.

p03-02.png

(b) Usambazaji wa lebo kulingana na lugha.

Kielelezo 1: EkoHate: Seti ya data katika muhtasari.

Takwimu za data za EkoHate Kielelezo 1a zinaonyesha usambazaji wa data iliyofafanuliwa kwa wagombea watatu wa kisiasa: Jandor, GRV, na Sanwo-Olu, wakiwa na tweets 332, 1385, na 1682 mtawalia. Gavana aliye madarakani, anayewakilisha APC, alipata ushiriki mkubwa zaidi, na kusababisha tweeti nyingi. Kwa wagombea hawa wote, twiti zilizoainishwa kama za matusi zilichangia asilimia 40 ya jumla, huku twiti za chuki zikiwa kategoria yenye idadi ndogo zaidi kwa ujumla.

Seti ya data inaonyesha sifa kuu tatu: ni ya lugha nyingi, ina sifa za kubadilishana msimbo, na ina kelele asili kutokana na asili yake ya mitandao ya kijamii. Ina tweets kwa Kiingereza, Kiyoruba, na Kipidgin cha Nigeria (au Naija), ambazo ni lugha zinazotumika kwa kawaida nchini Nigeria. Zaidi ya hayo, inajumuisha mifano ya kubadilishana lugha kati ya lugha hizi. Kielelezo 1b kinaonyesha usambazaji wa twiti katika lugha za Kiyoruba, Kinaija, Msimbo-Mseto na Kiingereza, zikiwa na twiti 120 (3.5%), 247 (7.3%), 884 (26.0%), na 2,144 (63.2%) mtawalia. Tweets za matusi zinazidi tweets za kawaida katika lugha zote, na tweets za Yoruba, Code-Switch, na Naija zina kiwango cha juu cha maudhui ya matusi ikilinganishwa na makundi mengine ndani ya kila lugha.

Tumegawanya data kwa kila lebo katika 70%, 10% na 20% ili kuunda seti za mafunzo, maendeleo na majaribio.

## 3 MPANGILIO WA MAJARIBIO

Seti ya data Kwa utafiti wetu, tulichagua mipangilio ya namna mbili na ya tabaka nyingi. Kwa mipangilio ya namna mbili kwa kutumia EkoHate, tunazingatia usanidi wa lebo za namna mbili: "kawaida dhidi ya kukera" (N-O), na "kawaida dhidi ya chuki" (N-H). Kwa darasa nyingi, tunazingatia: "kawaida dhidi ya matusi dhidi ya chuki" (N-A-H), na "kawaida dhidi ya matusi dhidi ya chuki dhidi ya dharau" (N-A-H-C).

Ili kutathmini ubora na uthabiti wa ufafanuzi wetu ikilinganishwa na kazi za awali, tulifanya majaribio ya uhamishaji baina ya korasi. Kwa kazi hii, tulichagua seti mbili za data zinazojulikana sana ambazo ni seti ya data ya utambuzi wa lugha ya kukera (OLID) (Zampieri et al., 2019), na korasi ya utambuzi wa hotuba ya kukera na msimamo kutoka uchaguzi wa Marekani wa 2020 (HateUS2020) (Grimminger & Klinger, 2021). Hizi ni seti zote mbili za data zilizokusanywa kutoka Twitter na kufafanuliwa kwa mikono. Wakati OLID ilitumia muundo wa kukera na usio wa kukera, HateUS2020 ilitumia muundo wa chuki na usio wa chuki. Seti hizi za data hazikuwa na seti ya uthibitishaji, kwa hivyo, tulichagua 10% ya sehemu zao za mafunzo kama seti ya maendeleo. Angalia Jedwali 2 kwa ajili ya vigawanyo na ukubwa wa data.

p04-01.png

Jedwali 2: mgawanyiko wa data mbalimbali.

p04-02.png

Jedwali 3: Matokeo ya kugundua lugha za chuki na matusi katika seti ya data ya EkoHate.

Modeli na Mafunzo Kwa kutumia seti za data husika, tunaboresha Twitter-RoBERTa-base (Barbieri et al., 2020). Kila modeli ilifunzwa kwa epoka 10 na urefu wa juu wa uingizaji wa 256, ukubwa wa kundi wa 16, kiwango cha kujifunza cha 2 · 10<sup>−5</sup> kwa kutumia mfumo wa Huggingface Transformers (Wolf et al., 2020). Tumeripoti alama ya F1 kwa kila lebo pamoja na wastani wa F1 wa marudio 5 kwa modeli tofauti.

## 4 MATOKEO

Msingi wa EkoHate Tunaboresha Twitter-RoBERTa-base kwenye seti ya data ya EkoHate katika mipangilio yote miwili ya namna mbili na ya madaraja mengi na tunawasilisha matokeo katika Jedwali 3. Tuliona kwamba usanidi wa namna mbili ni kazi rahisi zenye F1 ya juu, hata hivyo, usanidi wa darasa nyingi ni mgumu ambapo madarasa hayatabiriwi vizuri kwa usawa. Mwishowe, tuliona kwamba katika mipangilio yote, darasa la chuki ndilo lililokuwa gumu zaidi.

Mazingira ya Uhamishaji wa Seti ya Data Kati ya Mikusanyiko Tofauti Kwa jaribio hili, tulifunza Twitter-RoBERTa-base kwenye seti za data zilizopo na tukakadiria utendaji wake kwenye seti ya data ya EkoHate na kinyume chake. Jedwali 4 linaonyesha matokeo yetu ya uhamishaji wa cross-corpus wa zero-shot. Kama ilivyotarajiwa, wakati modeli zilizofundishwa kwenye korasi zinafanyiwa tathmini kwa kutumia data yao ya mtihani husika, tulipata alama ya juu ya F1 huku ya chini ikiwa ni HateUS2020, ambapo tulipata alama ya 77.8 F1. Hata hivyo, wakati mifano hii inapotathminiwa kwenye korasi tofauti, tuligundua utendaji wa chini sana, kwa mfano, HateUS2020→ EkoHate ilitoa alama 58.6. Kwa kushangaza, uhamishaji kutoka kwenye data yetu mpya iliyoundwa, EkoHate inafanya vizuri kidogo kuliko OLID (+1%) & HateUS2020 (+4%), jambo linaloonyesha seti yetu ya data inajumlisha zaidi.

Badala ya kuripoti wastani wa alama ya F1, tuliamua kutathmini athari za kuunganisha modeli za msingi za EkoHate. Jedwali 5 linaonyesha uboreshaji wa +2.3 katika mpango wa N-A-H-C kwa kukusanya, huku mipango mingine ikionyesha uboreshaji mdogo tu.

p05-01.png

Jedwali 4: Matokeo ya uhamisho wa data kati ya EkoHate na mikusanyo mingine ya data.

p05-02.png

Jedwali 5: Matokeo ya mchanganyiko wa modeli katika mipangilio tofauti.

## 5 KAZI ZINAZOHUSIANA

Vitabu kadhaa vimefanywa ili kutengeneza data za maneno ya chuki, lakini vingi vimekazia Kiingereza na lugha nyingine za hali ya juu, mara nyingi katika muktadha wa nchi hususa (Mathew et al., 2021; Demus et al., 2022; Ron et al., 2023; Ayele et al., 2023; Piot et al., 2024). Hata hivyo, katika muktadha wa Afrika, ni seti chache tu za data za usemi wenye chuki zilizopo kwa ufahamu wetu. Kwa mfano, Ayele et al. (2023b) waliunda seti ya data ya maneno ya chuki kwa twiti za Kiamhari kwa kutumia muundo wa maneno ya chuki na yasiyo ya chuki, wakati Aliyu et al. (2022) waliunda seti ya data ya kugundua maneno ya chuki dhidi ya wafugaji wa Fulani kwa kutumia muundo wa chuki / isiyo ya chuki / isiyo na uhakika. Kazi hizi, hata hivyo, kimsingi zinalenga chuki ya rangi. Katika kazi hii, tunalenga katika hotuba chuki uchaguzi-kuhusiana, ambayo ni pamoja na mambo ya rangi.

## 6 HITIMISHO

Katika makala hii, tunawasilisha seti ya data ya EkoHate kwa ajili ya ugunduzi wa usemi wenye kuudhi na chuki. Seti yetu ya data ina mchanganyiko wa lugha na inalenga majadiliano ya kisiasa katika uchaguzi wa mwisho wa 2023 wa Lagos. Sisi uliofanywa tathmini empirical katika mazingira kuongozwa kikamilifu, ambayo inashughulikia kazi zote mbili binary na multi-kidato, kupata multi-kidato kuwa changamoto zaidi. Hata hivyo, mbinu za pamoja zimeboresha kidogo utendaji wa madarasa mengi. Zaidi ya hayo, majaribio baina ya korasi kati ya EkoHate na seti za data zilizopo yalithibitisha ulinganifu wa ufafanuzi wetu na umuhimu wa seti yetu ya data.

## SHUKRANI

Jesujoba Alabi aliungwa mkono kwa sehemu na mradi wa SLIK wa BMBF (Wizara ya Elimu na Utafiti ya Ujerumani) chini ya ruzuku 01IS22015C. David Adelani anatambua msaada wa mpango wa DeepMind Academic Fellowship. Oluwaseyi Adeyemo anatambua msaada wa mwanzilishi, Chuo Kikuu cha Afe Babalola, Ado-Ekiti, Nigeria.

## Maelezo

∗ Mchango sawa.

1 https://github.com/befittingcrown/EkoHate

2 Ingawa data zetu ni za lugha nyingi na zinazobadilishana kodhi, tuligundua katika uchambuzi wetu wa awali kwamba modeli ya Kiingereza pekee ilifanya vizuri zaidi kuliko modeli ya lugha nyingi. Matokeo yamo katika Kiambatisho A

## MAREJEO

Jesujoba O. Alabi, David Ifeoluwa Adelani, Marius Mosbach, and Dietrich Klakow. Adapting pre-trained language models to African languages via multilingual adaptive fine-tuning. In Nicoletta Calzolari, Chu-Ren Huang, Hansaem Kim, James Pustejovsky, Leo Wanner, Key-Sun Choi, Pum-Mo Ryu, Hsin-Hsi Chen, Lucia Donatelli, Heng Ji, Sadao Kurohashi, Patrizia Paggio, Nianwen Xue, Seokhwan Kim, Younggyun Hahm, Zhong He, Tony Kyungil Lee, Enrico Santus, Francis Bond, and Seung-Hoon Na (eds.), Proceedings of the 29th International Conference on Computational Linguistics, pp. 4336–4349, Gyeongju, Republic of Korea, October 2022. International Committee on Computational Linguistics. URL https://aclanthology.org/2022.coling-1.382.

Ika Alfina, Rio Mulia, Mohamad Ivan Fanany, and Yudo Ekanata. Hate speech detection in the indonesian language: A dataset and preliminary study. In 2017 International Conference on Advanced Computer Science and Information Systems (ICACSIS), pp. 233–238, 2017. doi: 10.1109/ICACSIS.2017.8355039.

Saminu Mohammad Aliyu, Gregory Maksha Wajiga, Muhammad Murtala, Shamsuddeen Hassan Muhammad, Idris Abdulmumin, and Ibrahim Said Ahmad. Herdphobia: A dataset for hate speech against fulani in nigeria, 2022.

Abinew Ali Ayele, Skadi Dinter, Seid Muhie Yimam, and Chris Biemann. Multilingual racial hate speech detection using transfer learning. In Ruslan Mitkov and Galia Angelova (eds.), Proceedings of the 14th International Conference on Recent Advances in Natural Language Processing, pp. 41–48, Varna, Bulgaria, September 2023a. INCOMA Ltd., Shoumen, Bulgaria. URL https://aclanthology.org/2023.ranlp-1.5.

Abinew Ali Ayele, Seid Muhie Yimam, Tadesse Destaw Belay, Tesfa Asfaw, and Chris Biemann. Exploring Amharic hate speech data collection and classification approaches. In Ruslan Mitkov and Galia Angelova (eds.), Proceedings of the 14th International Conference on Recent Advances in Natural Language Processing, pp. 49–59, Varna, Bulgaria, September 2023b. INCOMA Ltd., Shoumen, Bulgaria. URL https://aclanthology.org/2023.ranlp-1.6.

Francesco Barbieri, Jose Camacho-Collados, Luis Espinosa Anke, and Leonardo Neves. TweetEval: Unified benchmark and comparative evaluation for tweet classification. In Trevor Cohn, Yulan He, and Yang Liu (eds.), Findings of the Association for Computational Linguistics: EMNLP 2020, pp. 1644–1650, Online, November 2020. Association for Computational Linguistics. doi: 10.18653/v1/2020.findings-emnlp.148. URL https://aclanthology.org/2020.findings-emnlp.148.

Matt Carlson. Fake news as an informational moral panic: the symbolic deviancy of social media during the 2016 us presidential election. Information, Communication & Society, 23(3):374–388, 2020. doi: 10.1080/1369118X.2018.1505934. URL https://doi.org/10.1080/1369118X.2018.1505934.

Kevin Carney. The effect of social media on voters: experimental evidence from an indian election. Job Market Paper, pp. 1–44, 2022.

Alexis Conneau, Kartikay Khandelwal, Naman Goyal, Vishrav Chaudhary, Guillaume Wenzek, Francisco Guzmán, Edouard Grave, Myle Ott, Luke Zettlemoyer, and Veselin Stoyanov. Unsupervised cross-lingual representation learning at scale. CoRR, abs/1911.02116, 2019. URL http://arxiv.org/abs/1911.02116.

Thomas Davidson, Dana Warmsley, Michael Macy, and Ingmar Weber. Automated hate speech detection and the problem of offensive language. In Proceedings of the 11th International AAAI Conference on Web and Social Media, ICWSM '17, pp. 512–515, 2017.

Christoph Demus, Jonas Pitz, Mina Schütz, Nadine Probol, Melanie Siegel, and Dirk Labudde. Detox: A comprehensive dataset for German offensive language and conversation analysis. In Kanika Narang, Aida Mostafazadeh Davani, Lambert Mathias, Bertie Vidgen, and Zeerak Talat (eds.), Proceedings of the Sixth Workshop on Online Abuse and Harms (WOAH), pp. 143–153, Seattle, Washington (Hybrid), July 2022. Association for Computational Linguistics. doi: 10.18653/v1/2022.woah-1.14. URL https://aclanthology.org/2022.woah-1.14.

Trisna Febriana and Arif Budiarto. Twitter dataset for hate speech and cyberbullying detection in indonesian language. In 2019 International Conference on Information Management and Technology (ICIMTech), volume 1, pp. 379–382, 2019. doi: 10.1109/ICIMTech.2019.8843722.

Antigoni Founta, Constantinos Djouvas, Despoina Chatzakou, Ilias Leontiadis, Jeremy Blackburn, Gianluca Stringhini, Athena Vakali, Michael Sirivianos, and Nicolas Kourtellis. Large scale crowdsourcing and characterization of twitter abusive behavior. Proceedings of the International AAAI Conference on Web and Social Media, 12(1), Jun. 2018. doi: 10.1609/icwsm.v12i1.14991. URL https://ojs.aaai.org/index.php/ICWSM/article/view/14991.

Thomas Fujiwara, Karsten Müller, and Carlo Schwarz. The effect of social media on elections: Evidence from the united states. Working Paper 28849, National Bureau of Economic Research, May 2021. URL http://www.nber.org/papers/w28849.

Lara Grimminger and Roman Klinger. Hate towards the political opponent: A Twitter corpus study of the 2020 US elections on the basis of offensive speech and stance detection. In Orphee De Clercq, Alexandra Balahur, Joao Sedoc, Valentin Barriere, Shabnam Tafreshi, Sven Buechel, and Veronique Hoste (eds.), Proceedings of the Eleventh Workshop on Computational Approaches to Subjectivity, Sentiment and Social Media Analysis, pp. 171–180, Online, April 2021. Association for Computational Linguistics. URL https://aclanthology.org/2021.wassa-1.18.

Nir Grinberg, Kenneth Joseph, Lisa Friedland, Briony Swire-Thompson, and David Lazer. Fake news on twitter during the 2016 u.s. presidential election. Science, 363(6425):374–378, 2019. doi: 10.1126/science.aau2706. URL https://www.science.org/doi/abs/10.1126/science.aau2706.

Yinhan Liu, Myle Ott, Naman Goyal, Jingfei Du, Mandar Joshi, Danqi Chen, Omer Levy, Mike Lewis, Luke Zettlemoyer, and Veselin Stoyanov. Roberta: A robustly optimized bert pretraining approach. arXiv preprint arXiv:1907.11692, 2019.

Binny Mathew, Punyajoy Saha, Seid Muhie Yimam, Chris Biemann, Pawan Goyal, and Animesh Mukherjee. Hatexplain: A benchmark dataset for explainable hate speech detection. Proceedings of the AAAI Conference on Artificial Intelligence, 35(17):14867–14875, May 2021. doi: 10.1609/aaai.v35i17.17745. URL https://ojs.aaai.org/index.php/AAAI/article/view/17745.

Agaptus Nwozor, Olanrewaju OP Ajakaiye, Onjefu Okidu, Alex Olanrewaju, and Oladiran Afolabi. Social media in politics: Interrogating electorate-driven hate speech in nigeria's 2019 presidential campaigns. JeDEM-eJournal of eDemocracy and Open Government, 14(1):104–129, 2022.

Paloma Piot, Patricia Martín-Rodilla, and Javier Parapar. Metahate: A dataset for unifying efforts on hate speech detection, 2024.

Gal Ron, Effi Levi, Odelia Oshri, and Shaul Shenhav. Factoring hate speech: A new annotation framework to study hate speech in social media. In Yi-ling Chung, Paul R\"ottger, Debora Nozza, Zeerak Talat, and Aida Mostafazadeh Davani (eds.), The 7th Workshop on Online Abuse and Harms (WOAH), pp. 215–220, Toronto, Canada, July 2023. Association for Computational Linguistics. doi: 10.18653/v1/2023.woah-1.21. URL https://aclanthology.org/2023.woah-1.21.

Doris Dokua Sasu. Population of lagos, nigeria 2000-2035. statista, Dec. 2023. URL https://www.statista.com/statistics/1308467/population-of-lagos-nigeria/.

Alexandra A. Siegel, Evgenii Nikitin, Pablo Barberá, Joanna Sterling, Bethany Pullen, Richard Bonneau, Jonathan Nagler, and Joshua A. Tucker. Trumping hate on twitter? online hate speech in the 2016 u.s. election campaign and its aftermath. Quarterly Journal of Political Science, 16 (1):71–104, 2021. ISSN 1554-0626. doi: 10.1561/100.00019045. URL http://dx.doi.org/10.1561/100.00019045.

Shardul Suryawanshi, Bharathi Raja Chakravarthi, Mihael Arcan, and Paul Buitelaar. Multimodal meme dataset (MultiOFF) for identifying offensive content in image and text. In Ritesh Kumar, Atul Kr. Ojha, Bornini Lahiri, Marcos Zampieri, Shervin Malmasi, Vanessa Murdock, and Daniel Kadar (eds.), Proceedings of the Second Workshop on Trolling, Aggression and Cyberbullying, pp. 32–41, Marseille, France, May 2020. European Language Resources Association (ELRA). ISBN 979-10-95546-56-6. URL https://aclanthology.org/2020.trac-1.6.

Thomas Wolf, Lysandre Debut, Victor Sanh, Julien Chaumond, Clement Delangue, Anthony Moi, Pierric Cistac, Tim Rault, Remi Louf, Morgan Funtowicz, Joe Davison, Sam Shleifer, Patrick von Platen, Clara Ma, Yacine Jernite, Julien Plu, Canwen Xu, Teven Le Scao, Sylvain Gugger, Mariama Drame, Quentin Lhoest, and Alexander Rush. Transformers: State-of-the-art natural language processing. In Qun Liu and David Schlangen (eds.), Proceedings of the 2020 Conference on Empirical Methods in Natural Language Processing: System Demonstrations, pp. 38–45, Online, October 2020. Association for Computational Linguistics. doi: 10.18653/v1/2020.emnlp-demos.6. URL https://aclanthology.org/2020.emnlp-demos.6.

Turgay Yerlikaya and Seca Toker. Social media and fake news in the post-truth era: The manipulation of politics in the election process. Insight Turkey, 22:177–196, 2020. URL https://api.semanticscholar.org/CorpusID:225728790.

Fatima Zahrah, Jason R. C. Nurse, and Michael Goldsmith. A comparison of online hate on reddit and 4chan: a case study of the 2020 us election. In Proceedings of the 37th ACM/SIGAPP Symposium on Applied Computing, SAC '22, pp. 1797–1800, New York, NY, USA, 2022. Association for Computing Machinery. ISBN 9781450387132. doi: 10.1145/3477314.3507226. URL https://doi.org/10.1145/3477314.3507226.

Marcos Zampieri, Shervin Malmasi, Preslav Nakov, Sara Rosenthal, Noura Farra, and Ritesh Kumar. Predicting the type and target of offensive posts in social media. In Jill Burstein, Christy Doran, and Thamar Solorio (eds.), Proceedings of the 2019 Conference of the North American Chapter of the Association for Computational Linguistics: Human Language Technologies, Volume 1 (Long and Short Papers), pp. 1415–1420, Minneapolis, Minnesota, June 2019. Association for Computational Linguistics. doi: 10.18653/v1/N19-1144. URL https://aclanthology.org/N19-1144.

## UTENDAJI KWA KUTUMIA MODELI TOFAUTI ZA LUGHA ZILIZOFUNZWA MAPEMA

Tulilinganisha utendaji wa RoBERTa Liu et al. (2019) (mfano wa PLM wa Kiingereza), XLM-RoBERTa Conneau et al. (2019) (PLM ya lugha nyingi iliyofunzwa kwa lugha 100 ikiondoa Nigerian-Pidgin na Kiyoruba), Twitter-RoBERTa (Barbieri et al., 2020) (iliyofunzwa kwa twiti za Kiingereza) na AfroXLMR (Alabi et al., 2022) (PLM yenye mwelekeo wa Afrika inayojumuisha Kiingereza, Nigerian-Pidgin, na Kiyoruba katika mafunzo yake ya awali). Matokeo yetu yanaonyesha kwamba modeli za Kiingereza zina utendaji bora kuliko vibadala vya lugha nyingi, na PLM ya kikoa cha Twitter ina utendaji sawa na modeli ya RoBERTa iliyofunzwa kwenye kikoa cha jumla. Tumeamua kutumia modeli maalum ya kikoa cha Twitter kwa majaribio yaliyosalia.

p08-01.png

Jedwali 6: Kulinganisha aina za RoBERTa kwenye EkoHate N-A-H-C. Tunaripoti wastani wa Macro F1 baada ya majaribio 5.
