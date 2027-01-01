> Machine translation (sw) of "Amado at SemEval-2025 Task 11: Multi-label Emotion Detection in Amharic and English Data" by Girma Yohannis Bade, Olga Kolesnikova, José Luis Oropeza, Grigori Sidorov, Mesay Gemeda Yigezu, https://aclanthology.org/2025.semeval-1.185/, licensed Creative Commons Attribution 4.0 International (https://creativecommons.org/licenses/by/4.0/). Translation by Ernst van Gassen (Arktos AI Lab), made with open models (fix-deepseek-v4-pro, fix-mistral-small3.2-24b, fix-qwen3.6-27b, glossary, rescue-deepseek-v4-pro-bank); checked against the original by automated review, and sentences with errors were replaced by another open-model translation; not reviewed by a human; changes were made.

## Amado katika SemEval-2025 Kazi 11: Utambuzi wa Hisia wenye Lebo Nyingi katika Data ya Kiamhariki na Kiingereza

Girma Yohannis Bade, Olga Kolesnikova, José Luis Oropeza, Grigori Sidorov, Mesay Gemeda Yigezu

**Taasisi**  
Girma Yohannis Bade 1,a, Olga Kolesnikova2,a, José Luis Oropeza3,a,  
Grigori Sidorov4,a, Mesay Gemeda Yigezu5,a  
aCentro de Investigaciones en Computación(CIC),  
Instituto Politécnico Nacional(IPN), Miguel Othon de Mendizabal,  
Ciudad de México, 07320, México.

## Muhtasari

Hivi karibuni, mitandao ya kijamii imekuwa jukwaa la hisia mbalimbali za binadamu. Ingawa kazi nyingi zilizopo huchukulia maoni ya mtumiaji kama hisia moja, ukweli ni kwamba mtumiaji mmoja anaweza kuwa na hisia zaidi ya moja kwa wakati mmoja, akiwakilisha hisia nyingi kwa wakati mmoja. Utambuzi wa hisia wenye lebo nyingi ni mbinu ya juu zaidi na ya kweli, kwani inatambua ugumu wa hisia za binadamu na asili yake ya kupishana. Makala haya yanawasilisha utambuzi wa hisia wenye lebo nyingi katika data ya Kiamhariki na Kiingereza. Kazi hii ni sehemu ya kazi shirikishi ya 11 ya SemEval2025, ambapo kazi na seti za data hutolewa na waandaaji wa kazi. Ili kutimiza lengo la kazi iliyotolewa, tunaboresha modeli ya msingi ya Transformer ya BERT, tukipitia njia zote tofauti za mtiririko wa kazi. Kwenye data ya majaribio isiyoonekana, tathmini ya modeli ilipata wastani wa alama ya F1 ya jumla ya 0.6300 na 0.7025 kwa Kiamhariki na Kiingereza, mtawalia.

## Maneno Muhimu

Mitandao ya kijamii, Hisia, Lebo nyingi, BERT

## 1 Utangulizi

Katika enzi hii ya kidijitali, watu wanaweza kushiriki kwa uwazi mawazo yao, hisia zao, kutokubaliana kwao, maoni yao, na mitazamo yao kwenye tovuti, blogu ndogo, na majukwaa ya mitandao ya kijamii. Kwa sababu kadhaa, ikiwemo kufanya maamuzi, uchambuzi wa bidhaa, uchambuzi wa maoni ya wateja, matangazo ya kisiasa, utafiti wa masoko, na ufuatiliaji wa mitandao ya kijamii, kuna shauku zaidi ya kupata mitazamo na hisia za watumiaji hawa kote (Belay et al., 2025). Hata hivyo, maoni hayo yote yanatoka kwa hisia na mawazo tofauti, hivyo basi kuwa magumu na yanahitaji hisia hizo zipangwe katika aina fulani ya uwiano (Bade et al., 2024b).

Utambuzi wa hisia ni eneo muhimu la utafiti katika uchakataji wa lugha asilia (NLP) ambao unalenga kutambua na kuelewa hali za kihisia zinazoonyeshwa katika maandishi. Hisia zina jukumu muhimu katika mawasiliano ya binadamu, zikiathiri jinsi ujumbe unavyofasiriwa na jinsi watu wanavyoitikia wao kwa wao. Kutambua hisia kiotomatiki kutoka kwa maandishi kuna matumizi muhimu katika nyanja mbalimbali, kama vile uchambuzi wa afya ya akili, tathmini ya maoni ya wateja, ufuatiliaji wa mitandao ya kijamii, na mwingiliano wa binadamu na kompyuta. Kwa kuelewa hisia, mifumo inaweza kutoa majibu yaliyobinafsishwa zaidi na yenye huruma, ikiboresha uzoefu wa mtumiaji na michakato ya kufanya maamuzi.

Katika utambuzi wa hisia, hisia moja inarejelea utambulisho wa hisia moja kuu katika maandishi fulani. Kwa mfano, sentensi kama "Nina furaha sana leo!" ingeainishwa kama inayoonyesha hisia "furaha." Mbinu hii inadhani kwamba kila maandishi yanawasilisha hisia moja tu kuu, jambo ambalo hurahisisha kazi lakini huenda lisikunase kikamilifu utata wa usemi wa binadamu. Kwa kweli, watu mara nyingi huonyesha hisia nyingi kwa wakati mmoja, kwani hisia ni nadra kutengwa na zinaweza kuwepo pamoja kwa njia tata.

Hapa ndipo utambuzi wa hisia wenye lebo nyingi unapoingia. Tofauti na uainishaji wa hisia moja, utambuzi wa hisia wenye lebo nyingi unatambua kwamba maandishi moja yanaweza kuonyesha hisia nyingi kwa wakati mmoja. Kwa mfano, sentensi kama "Ninahisi msisimko lakini pia wasiwasi kidogo kuhusu tukio lijalo" inaweza kupewa lebo za "furaha" na "hofu." Utambuzi wa hisia wenye lebo nyingi ni mbinu ya hali ya juu zaidi na ya kweli, kwani inakubali utata wa hisia za binadamu na asili yake ya kupishana. Inaruhusu uwakilishi bora na sahihi zaidi wa maudhui ya kihisia katika maandishi, na kuifanya kuwa ya thamani hasa kwa programu zinazohitaji uelewa wa kina wa hisia za binadamu.

Makala hii inawasilisha mchango wetu kwa Kazi Shirikishi ya 11 ya SemEval 2025 (Muhammad et al., 2025b), ambapo kazi na seti ya data ya kiwango cha dhahabu zilitolewa na waandaaji. Kazi shirikishi ina mikondo mitatu; hata hivyo, timu yetu ilishiriki pekee katika Track_A, ambayo inalenga kugundua hisia nyingi kutoka kwa pembejeo za maandishi katika lugha mbalimbali (Belay et al., 2025; Muhammad et al., 2025a). Kupitia ushiriki huu, tunalenga kuendeleza uundaji wa mifumo jumuishi zaidi na sahihi ya ugunduzi wa hisia kwa data ya Kiamhariki na Kiingereza katika miktadha ya kina.

## 2 Kazi Zinazohusiana

Tafiti za hivi karibuni kuhusu ugunduzi wa hisia zimetumia mbinu mbalimbali. Serrano-Guerrero et al. (2022) walipendekeza usanifu wa kujifunza kwa kina unaotegemea kitengo rejelevu chenye malango cha pande mbili chenye safu ya mtandao wa neva wa kusokota wa vituo vingi ili kukabiliana na suala la kutambua hisia nyingi kutoka kwa ripoti za wagonjwa, wakikusanya mitazamo mikubwa ya wagonjwa kutoka kwa tovuti, na walitambua hisia kadhaa kutoka kwa tathmini hizi, wakifikia usahihi wa wastani wa 95.82%. Deng na Ren (2020) wanashughulikia ugunduzi wa hisia nyingi katika mitandao ya kijamii mtandaoni kutoka kwa mtazamo wa kiwango cha mtumiaji, wakigundua mahusiano ya lebo za hisia, mahusiano ya kijamii, na mahusiano ya muda kutoka kwa seti ya data ya Twitter iliyofafanuliwa. Wanatumia modeli ya utambuzi wa hisia inayotegemea grafu ya kipengele ili kugundua hisia hizi nyingi, na hatimaye ilizidi viwango vya msingi. Kwa uainishaji wa hisia zenye lebo nyingi, Ameer et al. (2023) walichunguza matumizi ya LSTM pamoja na uboreshaji wa Mitandao ya Transformer kwa kutumia Kuhamisha Mafunzo sanjari na mtandao wa kujifunza wa kichwa kimoja na mtandao wa kujifunza wa vichwa vingi. Kulingana na matokeo ya majaribio, modeli zao bunifu za kuhamisha mafunzo zilizotumia Transformer zilizofunzwa awali zenye na zisizo na mbinu nyingi za kujifunza ziliweza kufikia usahihi wa 62.4%, zikipita hali ya juu zaidi kwenye RoBERTaMA (RoBERTa-Multi-attention).

Rathnayaka et al. (2019) wanatoa mbinu ya kipekee inayotegemea Mtandao wa Kujifunza wa Piramidi (PAN) kwa ajili ya utambuzi wa hisia kwenye blogu ndogo, wakisisitiza faida ya mbinu hiyo katika kunasa hisia nyingi zilizopo kwenye maandishi moja kwa kutathmini maneno kutoka pembe kadhaa, kwa usahihi wa 58.9%.

Ili kusaidia utambuzi wa hisia wenye lebo nyingi na kazi nyingi unaotegemea muktadha, Bendjoudi et al. (2021) wanapendekeza usanifu mpya wa kujifunza kwa kina unaosisitiza moduli tatu muhimu: uchimbaji wa vipengele vya mwili, uchimbaji wa vipengele vya eneo, na uamuzi wa muunganisho. Zaidi ya hayo, dhima mpya ya kubaini kasoro iitwayo multi-label focal loss (MFL) ilichaguliwa kushughulikia data isiyo na uwiano baada ya kulinganisha dhima tatu za kubaini kasoro zinazoendelea na tatu za kategoria ili kuangazia umuhimu wa ushirikiano kati ya dhima za kubaini kasoro katika kujifunza kwa kazi nyingi. Ilipita hali ya juu zaidi kwenye lebo zisizo za mara kwa mara na ikatoa matokeo bora kuliko mchanganyiko mwingine wowote. Vivyo hivyo, Zhang et al. (2020) wanaonyesha mbinu ambazo zina sehemu tatu: moduli ya uwakilishi wa jumla, moduli ya uwakilishi wa hisia, na kiainishaji pinzani. Baada ya kujumuisha uhusiano kati ya hisia mbalimbali kwa kutumia vifafanuzi vya hisia, modeli hiyo hutumia mafunzo pinzani ili kuepuka kuingiza kupita kiasi data muhimu ya hisia kwenye safu ya pamoja, na kufikia wastani wa jumla wa alama za F1 za 50.21%, 41.33%, na 40.24% kwenye seti za data za Kichina, Kiingereza, na Kiindonesia, mtawalia.

Belay et al. (2025) waliwasilisha EthioEmo, seti ya data ya uainishaji wa hisia wenye lebo nyingi kwa lugha nne za Ethiopia—Kiamhari (amh), Kiafaan Oromo (orm), Kisomali (som), na Kitigrinya (tir)—pamoja na seti ya data ya Kiingereza iliyopatikana kutoka SemEval 2018 Task 1 ili kutathmini modeli za lugha za kisimbaji pekee, kisimbaji-dekoda, na dekoda pekee kwa kutumia mbinu za bila mifano na mifano michache za LLM ili kuboresha modeli ndogo za lugha, wakihitimisha kuwa uainishaji sahihi wa hisia wenye lebo nyingi bado hautoshi, hata kwa lugha zenye rasilimali nyingi kama Kiingereza, na kwamba kuna pengo kubwa la utendaji kati ya lugha zenye rasilimali nyingi na zenye rasilimali chache.

Muhammad et al. (2025a) wanatambulisha BRIGHTER– seti ya seti za data zenye ufafanuzi wa hisia wenye lebo nyingi katika lugha 28. Kwa vielelezo kutoka nyanja mbalimbali vilivyofafanuliwa na wazungumzaji fasaha, BRIGHTER inashughulikia hasa lugha zenye rasilimali chache kutoka Afrika, Asia, Ulaya Mashariki, na Amerika ya Kusini. Pia inaelezea michakato inayohusika katika ukusanyaji wa data na ufafanuzi, pamoja na ugumu wa kuunda seti hizi za data. Inaripoti matokeo mbalimbali ya majaribio kwa utambuzi wa hisia wa kiwango cha ukali na utambulishaji wa hisia wenye lebo nyingi wa lugha moja na wa lugha mtambuka, na inahitimisha kuwa matokeo ya uchunguzi, yote kwa kutumia na bila kutumia LLM, yalionyesha tofauti kubwa katika utendaji katika lugha na nyanja za maandishi.

## 3 Maelezo ya Kazi na Seti ya Data

Tulitumia seti za data ambazo zilikusudiwa hasa kwa kazi hii ili kutambua hisia zenye lebo nyingi katika Kiamhari na Kiingereza (Muhammad et al., 2025a; Belay et al., 2025). Lebo ya darasa ina lebo nyingi ikiwemo hasira, hofu, furaha, huzuni, na mshangao isipokuwa lebo ya 'karaha' inayomilikiwa na data ya Kiamhari pekee. Kazi hii inalenga kuainisha maandishi ya pembejeo yaliyotolewa katika mojawapo ya lebo hizi za darasa, maandishi ya pembejeo yanaweza kuwa katika lebo zaidi ya moja.

p03-01.png

Jedwali 1: Sampuli nne za matukio ya maandishi ya pembejeo pamoja na madarasa yake yenye lebo nyingi, ambapo 1 inaashiria kuwepo kwa hisia katika lebo hiyo husika na 0 kutokuwepo.

Wakati Jedwali 1 linaonyesha muhtasari wa kazi, Jedwali 2 linaonyesha takwimu za seti za data zinazojumuisha data ya mafunzo, uthibitishaji, na majaribio pamoja na usambazaji wa kina.

## 4 Mbinu

Katika sehemu hii, seti kamili ya mbinu na methodolojia inaelezwa. Njia yetu inaimarisha na kuboresha modeli za Transformer za BERT-base ili kuboresha utendaji wa utambuzi wa hisia. Kielelezo 1 kinaonyesha mtiririko wa kazi wa mbinu.

p03-02.png

Kielelezo 1: Mchakato wa jumla wa utambuzi wa hisia wenye lebo nyingi katika data ya Kiamhariki na Kiingereza.

## 4.1 Usindikaji wa Awali na Uchimbaji wa Sifa

Ili kusawazisha data ya pembejeo na kuweka mazingira muhimu kwa mafunzo ya modeli yenye mafanikio, tulitumia mbinu kadhaa za uchakataji wa awali. Ili kudumisha ulinganifu (Bade and Seid, 2018), hatua ya uchakataji ilihusisha kubadilisha data yote ya maandishi kuwa herufi ndogo na kuondoa lebo, alama ya uakifishaji, na nambari (Bade et al., 2024d). Zaidi ya hayo, ugawaji wa maandishi katika vipande na ujazaji wa vipande vilivyogawanywa kwa urefu sawa (max-length = 128) huzingatiwa katika uchakataji wa awali.

p03-03.png

Jedwali la 2: Takwimu za seti ya data za kila darasa za mafunzo, maendeleo, na majaribio ambapo '*' inaashiria hisia zinazopishana na '+' inaashiria rekodi halisi (kwa safu) ya seti ya data. '–' inaonyesha kwamba data ya Kiingereza haina lebo ya 'disgust'.

## 4.2 Modeli Msingi ya Tramsformers

Matumizi ya modeli inayotegemea transformer, inayojulikana kwa ufanisi wake na uthabiti katika kusimamia aina mbalimbali za kazi za NLP, kutambua hisia zenye lebo nyingi katika lugha mbili ilikuwa jambo kuu la mbinu yetu (Bade et al., 2024c, 2025). Tulitumia maktaba ya transformers kutenganisha data ya maandishi, tukiunganisha kusimamisha mapema, na kufanya marekebisho yanayobadilika ya kiwango cha kujifunza ili kuzuia ufaafu kupita kiasi na kuharakisha muunganiko hadi hali bora ya modeli ili kuboresha modeli ya BERT-base inayotegemea Transformer katika seti ya data. Kwa kutumia API ya Trainer ya Hugging Face, mafunzo yalifanywa kwa uangalifu, kwa kutumia mbinu zikiwemo urekebishaji unaotegemea uthibitisho na uboreshaji wa ukubwa wa kundi ili kuhakikisha ufanisi wa modeli (Mersha et al., 2024). Pamoja na tathmini za mara kwa mara za kurekebisha vigezo vya mafunzo kulingana na data ya utendaji wa wakati halisi, modeli zilifundishwa kwa upeo wa juu wa epoka tano. Ili kuhakikisha ujumlishaji bora na utegemevu kwenye data isiyojulikana, modeli ilithibitishwa kwa kutumia seti tofauti ya data ya uthibitishaji (Bade et al., 2024a).

## 4.3 Matokeo na Majadiliano

Tuliona uwezo wa modeli iliyorekebishwa vizuri kulingana na BERT kugundua hisia za lebo nyingi katika Kiamhariki na Kiingereza. Kipimo cha utendaji kilijumuisha wastani wa jumla wa usahihi (Acc), kumbuko tambuzi (Rec), ushabaha (Pre), na alama ya F1.

Usahihi: Hupima uwiano wa lebo zilizotabiriwa kwa usahihi juu ya lebo zote.

Kumbuko tambuzi: Hupima uwiano wa lebo chanya zilizotabiriwa kwa usahihi kati ya lebo zote halisi chanya.

Ushabaha: Hupima uwiano wa lebo chanya zilizotabiriwa kwa usahihi kati ya lebo zote zilizotabiriwa kuwa chanya.

Alama ya F1: Wastani wa muwiano wa ushabaha na kumbuko tambuzi, ukitoa usawa kati ya hizo mbili.

Hata hivyo, kama kawaida na kwa madhumuni ya kuorodhesha, wastani wa alama ya F1 jumla ilitumika kupima utendaji wa modeli. Wastani-jumla hukokotoa metriki kwa kila lebo na kisha huchukua wastani usiopimwa uzito. Hivyo, modeli yetu iliyotengenezwa ya BERT-base ilifikia alama ya F1 ya wastani-jumla ya 0.6300 kwa Kiamhariki na 0.7025 kwa Kiingereza, mtawalia. Jedwali la 3 linatoa maelezo ya matokeo.

p04-01.png

Jedwali 3: Utendaji wa kiainishaji kwenye seti ya data ya majaribio.

Kutoka kwenye Jedwali la 3, ni dhahiri kwamba modeli iliyoteuliwa inaonyesha utendaji imara zaidi kwenye data ya Kiingereza ikilinganishwa na Kiamhariki. Wakati modeli inafikia usahihi wa 0.4405 na alama ya F1 jumla ya 0.7025 kwa Kiingereza, pia inaonyesha matokeo mazuri kiasi kwa Kiamhariki, ikiwa na usahihi wa 0.4696 na alama ya F1 jumla ya 0.6300. Hii inapendekeza kwamba modeli ina upendeleo zaidi kuelekea Kiingereza, kwa uwezekano kutokana na mambo kama vile upatikanaji wa data zaidi za zoezi, uwakilishi bora zaidi wa lugha, au ugumu wa asili wa lugha katika Kiamhari. Hata hivyo, utendaji wa modeli kwenye Kiamhariki bado unapongezwa, ukionyesha uwezo wake kwa matumizi ya lugha nyingi kwa uimarishaji zaidi na uboreshaji.

## 5 Uchambuzi wa Makosa na Vikwazo

Uchunguzi unaonyesha kuwa kazi ya kuainisha hisia ni ngumu na hata tata kwa uwezo wa binadamu. Hii inaonyesha umuhimu wa kazi hii katika kutathmini modeli za sasa na kubainisha kuwa, hata kwa lugha zenye rasilimali nyingi kama Kiingereza, uainishaji wa hisia kwa lebo nyingi unahitaji utafiti zaidi. Kutoweza kubainisha hisia sahihi za waandishi—jambo linalohitaji muktadha—na mwingiliano kati ya baadhi ya makundi ya hisia, kama hasira na karaha (kwa mfano, hasira na karaha zinaweza kujitokeza pamoja, na furaha na mshangao pia zinaweza kuonyesha ufanano) ni baadhi ya changamoto. Licha ya vikwazo vingi, modeli yetu imeonyesha utendaji unaolingana katika kugundua hisia za lebo nyingi. Jedwali la 4 linalinganisha utendaji wa modeli yetu dhidi ya modeli msingi ya SemEval iliyotumia RemBERT, kwa kutumia alama ya F1 jumla.

p04-02.png

Jedwali la 4: Ulinganisho wa utendaji wa modeli yetu dhidi ya modeli ya msingi ya SemEval, ukionyesha kuwepo kwa tofauti zisizo muhimu, ikionyesha kuwa BERT ilifanya karibu sawa na modeli ya msingi.

## 6 Hitimisho na Kazi za Baadaye

Utafiti huu ulichunguza matumizi ya modeli inayotegemea Transformer kwa utambuzi wa hisia zenye lebo nyingi katika Kiamhariki na Kiingereza. Kulingana na utafiti, modeli ya BERT inayotegemea Transformer ilitoa alama za juu za F1 kwa seti zote mbili za data za Kiingereza na Kiamhariki, ikionyesha matokeo bora. Matokeo ya utafiti yanaunga mkono dhana kwamba modeli za Transformer zina uwezo mkubwa wa kuainisha maandishi katika hisia zenye lebo nyingi. Ili kuboresha kiwango cha usahihi, hatua inayofuata inapaswa kulenga kutumia seti kubwa za data, mbinu bora za uboreshaji, na vipengele vya muktadha.

## Shukrani

Kazi hiyo ilifanywa kwa msaada wa sehemu kutoka kwa Serikali ya Mexico kupitia ruzuku A1-S-47854 ya CONACYT, Mexico, ruzuku 20241816, 20241819, na 20240951 za Secretaría de Investigación y Posgrado ya Instituto Politécnico Nacional, Mexico. Waandishi wanamshukuru CONACYT kwa rasilimali za kompyuta zilizoletwa kwao kupitia Plataforma de Aprendizaje Profundo para Tecnologías del Lenguaje ya Laboratorio de Supercómputo ya INAOE, Mexico na wanatambua msaada wa Microsoft kupitia Tuzo ya Microsoft Latin America PhD.

## Marejeo

Iqra Ameer, Necva Bölücü, Muhammad Hammad Fahim Siddiqui, Burcu Can, Grigori Sidorov, and Alexander Gelbukh. 2023. Multi-label emotion classification in texts using transfer learning. Expert Systems with Applications, 213:118534.

Girma Bade, Olga Kolesnikova, Grigori Sidorov, and José Oropeza. 2024a. Social media hate and offensive speech detection using machine learning method. In Proceedings of the Fourth Workshop on Speech, Vision, and Language Technologies for Dravidian Languages, pages 240–244.

Girma Yohannis Bade, O Koleniskova, José Luis Oropeza, Grigori Sidorov, and Kidist Feleke Bergene. 2024b. Hope speech in social media texts using transformer. In Proceedings of the Iberian Languages Evaluation Forum (IberLEF 2024), co-located with the 40th Conference of the Spanish Society for Natural Language Processing (SEPLN 2024), CEURWS. org.

Girma Yohannis Bade, Olga Kolesnikova, and Jose Luis Oropeza. 2024c. Evaluating the quality of data: Case of sarcasm dataset.

Girma Yohannis Bade, Olga Kolesnikova, José Luis Oropeza, and Grigori Sidorov. 2024d. Lexicon-based language relatedness analysis. Procedia Computer Science, 244:268–277.

Girma Yohannis Bade and Hussien Seid. 2018. Development of longest-match based stemmer for texts of wolaita language. International Journal on Data Science and Technology, 4(3):79–83.

Girma Yohannis Bade, Muhammad Tayyab Zamir, Olga Kolesnikova, José Luis Oropeza, Grigori Sidorov, and Alexander Gelbukh. 2025. Girma@ dravidianlangtech 2025: Detecting ai generated product reviews. In Proceedings of the Fifth Workshop on Speech, Vision, and Language Technologies for Dravidian Languages, pages 133–138.

Tadesse Destaw Belay, Israel Abebe Azime, Abinew Ali Ayele, Grigori Sidorov, Dietrich Klakow, Philip Slusallek, Olga Kolesnikova, and Seid Muhie Yimam. 2025. Evaluating the capabilities of large language models for multi-label emotion understanding. In Proceedings of the 31st International Conference on Computational Linguistics, pages 3523–3540, Abu Dhabi, UAE. Association for Computational Linguistics.

Ilyes Bendjoudi, Frederic Vanderhaegen, Denis Hamad, and Fadi Dornaika. 2021. Multi-label, multi-task cnn approach for context-based emotion recognition. Information Fusion, 76:422–428.

Jiawen Deng and Fuji Ren. 2020. Multi-label emotion detection via emotion-specified feature extraction and emotion correlation learning. IEEE Transactions on Affective Computing, 14(1):475–486.

Melkamu Abay Mersha, Girma Yohannis Bade, Jugal Kalita, Olga Kolesnikova, Alexander Gelbukh, and 1 others. 2024. Ethio-fake: Cutting-edge approaches to combat fake news in under-resourced languages using explainable ai. Procedia Computer Science, 244:133–142.

Shamsuddeen Hassan Muhammad, Nedjma Ousidhoum, Idris Abdulmumin, Jan Philip Wahle, Terry Ruas, Meriem Beloucif, Christine de Kock, Nirmal Surange, Daniela Teodorescu, Ibrahim Said Ahmad, and 1 others. 2025a. Brighter: Bridging the gap in human-annotated textual emotion recognition datasets for 28 languages. arXiv preprint arXiv:2502.11926.

Shamsuddeen Hassan Muhammad, Nedjma Ousidhoum, Idris Abdulmumin, Seid Muhie Yimam, Jan Philip Wahle, Terry Ruas, Meriem Beloucif, Christine De Kock, Tadesse Destaw Belay, Ibrahim Said Ahmad, Nirmal Surange, Daniela Teodorescu, David Ifeoluwa Adelani, Alham Fikri Aji, Felermino Ali, Vladimir Araujo, Abinew Ali Ayele, Oana Ignat, Alexander Panchenko, and 2 others. 2025b. SemEval task 11: Bridging the gap in text-based emotion detection. In Proceedings of the 19th International Workshop on Semantic Evaluation (SemEval-2025), Vienna, Austria. Association for Computational Linguistics.

Prabod Rathnayaka, Supun Abeysinghe, Chamod Samarajeewa, Isura Manchanayake, Malaka J Walpola, Rashmika Nawaratne, Tharindu Bandaragoda, and Damminda Alahakoon. 2019. Gated recurrent neural network approach for multilabel emotion detection in microblogs. arXiv preprint arXiv:1907.07653.

Jesus Serrano-Guerrero, Mohammad Bani-Doumi, Francisco P Romero, and Jose A Olivas. 2022. Understanding what patients think about hospitals: A deep learning approach for detecting emotions in patient opinions. Artificial Intelligence in Medicine, 128:102298.

Dong Zhang, Xincheng Ju, Junhui Li, Shoushan Li, Qiaoming Zhu, and Guodong Zhou. 2020. Multimodal multi-label emotion detection with modality and label dependence. In Proceedings of the 2020 conference on empirical methods in natural language processing (EMNLP), pages 3584–3593.
