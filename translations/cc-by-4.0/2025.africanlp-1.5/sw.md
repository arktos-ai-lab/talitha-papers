> Machine translation (sw) of "Enhancing AI-Driven Farming Advisory in Kenya with Efficient RAG Agents via Quantized Fine-Tuned Language Models" by Theophilus Lincoln Owiti, Andrew Kiprop Kipkebut, https://aclanthology.org/2025.africanlp-1.5/, licensed Creative Commons Attribution 4.0 International (https://creativecommons.org/licenses/by/4.0/). Translation by Ernst van Gassen (Arktos AI Lab), made with open models (fix-deepseek-v4-pro, fix-qwen3.5-397b, glossary, madlad-7b, opus-mt, qwen3.6-27b); checked against the original by automated review, and sentences with errors were replaced by another open-model translation; not reviewed by a human; changes were made.

## Kuboresha Ushauri wa Kilimo unaoendeshwa na AI nchini Kenya kwa kutumia mawakala wa ufanisi wa RAG kupitia mifano ya lugha iliyoboreshwa

Theophilus Lincoln Owiti, Andrew Kiprop Kipkebut

**Taasisi**  
Theophilus Owiti1, Andrew Kipkebut1  
1Kabarak University, Eldama Ravine Road, Kenya  
Correspondence: 

## Muhtasari

Ujumuishaji wa akili bandia (AI) katika kilimo umeathiri kwa kiasi kikubwa taratibu za uamuzi kwa wakulima, hasa katika mikoa kama Kenya, ambapo upatikanaji wa huduma za ushauri sahihi na kwa wakati ni muhimu. Makala hii inachunguza usambazaji wa mawakala wa uzalishaji jalizi kwa upekuzi (RAG) yanayoendeshwa na miundo ya lugha iliyoboreshwa na iliyopunguzwa ukubwa ili kuboresha huduma za ushauri za kilimo zinazoendeshwa na AI. Kwa kuboresha ufanisi wa modeli kupitia quantization na uboreshaji modeli, lengo letu ni kutoa modeli maalum ya lugha katika kilimo na kuhakikisha mapendekezo ya wakati halisi, yenye gharama nafuu na yanayohusiana na muktadha kwa wakulima wadogo. Njia yetu inatumia faida ya seti za data za kilimo za ndani na mbinu za usindikaji wa lugha asilia ili kuboresha upatikanaji na usahihi wa majibu ya ushauri katika lugha za Kenya za ndani. Tunawasilisha kuwa mfano uliopendekezwa una uwezo wa kuboresha utoaji wa habari na utendaji kazi wa kazi ngumu na za kila siku, na hivyo kuifanya iwe suluhisho linaloweza kutumika kwa akili endelevu ya kilimo katika Kenya na nje yake.

## 1 Utangulizi

Ijapokuwa mifano ya chanzo wazi na ya kibiashara ya Lugha Iliyofunzwa Awali (PLMs) imefunzwa kwa seti kubwa za data ya maandishi, inaweza kukosa kanuni za msingi, katika kila kikoa kama Kilimo, zinazotawala matumizi ya maneno kutabiri maneno yanayofuata katika sentensi. Kikwazo hiki kinathibitishwa na ukweli kwamba, LLMs nyingi (Mifano Mikubwa ya Lugha) leo zina utendaji wa jumla wa hali ya juu sana lakini hushindwa katika matatizo maalum yanayoelekezwa kwenye kazi (Josep, 2024). Utafiti huu unalenga kutumia mbinu za uboreshaji na quantization kwa modeli ndogo na kubwa za lugha ili kuunda modeli na mawakala maalum kwa sekta ya kilimo nchini Kenya. Ingawa PLMs zimeonyesha utendaji wa hali ya juu katika kazi za mbele kwa lugha zote zenye rasilimali nyingi na chache, bado kuna kushuka kwa kiwango kikubwa cha utendaji kwa lugha za Afrika zisizowakilishwa vizuri wakati wa mafunzo ya awali (Alabi et al., 2022).

Juhudi zilizopo, kama vile AfroLM, kwa kiasi kikubwa zililenga katika mfano wa lugha nyingi ulioandaliwa kwa lugha 23 za Kiafrika kwa kutumia mfumo wa kujifunza kwa kujitegemea. Ingawa inafanya kazi vizuri katika kazi mbalimbali za NLP kama vile kutambua majina (NER), uainishaji wa maandishi, na uchambuzi wa hisia (Dossou et al., 2022), mifano hii haina msingi wa kutosha wa lugha na muktadha katika lugha za Kenya na maarifa ya kilimo.

Katika uwanja wa afya ya mimea, tafiti zimeonyesha kuwa PLMs ni muhimu kwa maombi ya uchimbaji wa maandishi lakini zinakabiliwa na changamoto katika mazingira ya rasilimali za chini kutokana na data iliyo na lebo ndogo. Kwa mfano, utafiti kuhusu uchimbaji wa maandishi kwa ajili ya kutambua hatari za afya ya mimea unaangazia hitaji la mifano iliyofundishwa kwenye seti za data za kilimo za hivi karibuni na maalum kwa uwanja huo (Jiang et al., 2023). Ili kushughulikia mapengo haya, utafiti huu unapendekeza uboreshaji modeli wa PLM zilizopo kwenye korasi ya data za kilimo za Kenya, ukiimarisha uwezo wao wa kuelewa istilahi maalum za kikoa na lugha za Kenya. Lengo ni kuendeleza mfano wa lugha ulioshikamana na wenye ufanisi ulioboreshwa kwa ajili ya kilimo, pamoja na wakala wa AI mwenye uwezo wa kuelewa lugha za Kenya na kutekeleza vitendo vinavyolenga kazi kulingana na pembejeo za lugha asilia.

Ukosefu wa mifano maalum ya kilimo katika lugha za Kenya unaleta pengo kubwa. Wakulima wa Kenya hawana upatikanaji wa suluhisho za kutosha na zenye ufanisi zinazoendeshwa na AI ambazo zinaweza kutoa taarifa za kilimo zilizosasishwa, za kikanda na zinazohusiana na mazingira. Kwa sasa, miundo ya lugha inayopatikana haijumuishi utaalamu mpana wa kilimo, wala haijaboreshwa kwa lugha za Kenya, na hivyo kuifanya isiwe na ufanisi kwa kazi kama vile mwongozo wa kilimo, tathmini ya hatari, elimu ya kifedha, na ufahamu wa soko.

Kikwazo hiki kinaonyesha matokeo yanayoweza kuwa hatari katika sekta ya kilimo na uchumi wa Kenya kwa ujumla. Wakulima wa Kenya hujitahidi kupata habari zenye kutegemeka na zenye kutumika za ukulima, kuanzia mazoea bora ya kupanda hadi mitindo ya soko na ushauri wa kifedha. Rasilimali zinazopatikana mara nyingi ni za jumla, zimetolewa kwa lugha ya Kiingereza au Kiswahili, na zinashindwa kutoa ufahamu wa kikanda ulioundwa kwa ajili ya mikoa na mazao maalum ya wakulima. Wakati mwingine wakulima hawana upatikanaji wa kutosha wa huduma za upanuzi. Matokeo yake, taarifa potofu na ukosefu wa maarifa yanayopatikana huchangia maamuzi mabaya ya kilimo, mavuno madogo, na ukosefu wa utulivu wa kifedha.

Ingawa suluhisho za kilimo zinazoendeshwa na AI nchini Kenya zinaangazia hasa hali ya hewa, uchambuzi wa udongo, utambuzi wa magonjwa ya mazao, na udhibiti wa wadudu, kwa kawaida zinafuata mbinu ya hatua tatu: kutambua tatizo, kutoa mapendekezo, na kuwaelekeza wakulima kwa wafanyabiashara wa vifaa vya kilimo (Agro-vets) ili kupata suluhisho. Hata hivyo, suluhisho hizi hazina kituo kimoja cha ufikiaji, ubinafsishwaji na msaada wa muktadha unaowawezesha wakulima kupata msaada wa kudumu. LLM na mawakala wa AI zimeonyesha ufanisi wake katika kutoa taarifa za papo hapo, zilizobinafsishwa na kutekeleza vitendo katika nyanja nyingine, lakini uwezo wake bado haujatumika katika kilimo cha Kenya.

Lengo la utafiti ni kuunda mfano wa lugha ulioshikamana na wenye ufanisi unaoelewa lugha za Kenya na istilahi za kilimo huku ukiunganishwa na mawakala wa AI ili kusaidia wakulima. Katika kufanya hivyo, lengo letu ni kuziba pengo la maarifa katika kilimo, kuboresha utoaji wa maamuzi, na kuwawezesha wakulima kwa msaada wa AI unaopatikana na unaojumuisha lugha.

## 2 Kazi Zinazohusiana

## Kurekebisha Mifano ya Lugha Iliyofunzwa Awali kwa Lugha za Afrika

Juhudi kadhaa za kutumia modeli zilizofunzwa awali zimesababisha mbinu za uboreshaji modeli za lugha nyingi kwa lugha za Afrika. Mojawapo ya mbinu bora zaidi za kukabiliana na lugha mpya ni uboreshaji modeli unaozoea lugha (LAFT) — kuboresha PLM ya lugha nyingi kwenye maandishi ya lugha moja kwa kutumia lengo la mafunzo ya awali. Hata hivyo, kuzoea kwa lugha lengwa kimoja kimoja huchukua nafasi kubwa ya diski na kuzuia uwezo wa uhamishaji wa kati ya lugha wa mifano inayotokana kwa sababu imebobea kwa lugha moja. Walifanya uboreshaji unaobadilika wa lugha nyingi katika lugha 17 za Afrika zenye rasilimali nyingi zaidi na lugha tatu nyingine zenye rasilimali nyingi zinazozungumzwa sana barani Afrika ili kuhamasisha ujifunzaji wa kuhamisha mafunzo kati ya lugha (Alabi et al., 2022). AfroLM ni mfano wa lugha nyingi uliofunzwa awali kutoka mwanzo kwa lugha 23 za Afrika (juhudi kubwa zaidi hadi sasa) kwa kutumia mfumo wetu mpya wa kujifunza kwa kujitegemea. Ikiwa imefunzwa awali kwenye seti ya data ndogo kwa kiasi kikubwa (mara 14) kuliko mifumo ya msingi iliyopo, inashinda modeli nyingi za lugha za lugha nyingi zilizofunzwa awali (AfriBERTa, XLMR-base, mBERT) kwenye kazi mbalimbali za mkondo wa chini za NLP kama vile NER na uainishaji wa maandishi (Dossou et al., 2022).

## Kuita zana

Miundo mingine ina utendaji bora kuliko Text-Davinci-003 na Claude-2, inafikia utendaji unaolingana na ChatGPT, na ni duni kidogo tu ikilinganishwa na GPT4. Vilevile, mifano (ToolLLaMA ) inaonyesha ujumlisho thabiti kwa APIs zisizoonekana hapo awali, ikihitaji tu nyaraka za API ili kukabiliana na APIs mpya kwa ufanisi. Wao hulenga hasa uboreshaji unaosimamiwa ili kuimarisha uwezo wa kuita zana kwa data ya mafunzo iliyotengenezwa kwa njia ya sintetiki (Qin et al., 2023).

## 3 Ufafanuzi wa Msingi na wa Msingi wa Maelekezo wa Mnyororo wa Mawazo

LLMs sasa pia kuzidi katika maeneo kama vile chombo wito na hoja na mnyororo-wa-mawazo (CoT). Uboreshaji wa CoT kwa maagizo umevutia umakini kwa uwezo wake wa kuhamasisha hoja tata, hatua kwa hatua. LLM zinaweza kuonyesha uwezo wa CoT kwa uhandisi sahihi wa kidokezi na maagizo (Liu et al., 2023), lakini hili ni jambo linalokosekana katika sehemu nyingi za Afrika kutokana na hali ya lugha za Afrika ambazo hazijawakilishwa vya kutosha.

Kuita zana ni eneo la kipaumbele katika utafiti huu ambapo lengo letu ni kufikia mfano ambao unaweza kusaidia kuita zana katika lugha za mitaa za Kenya. Ili kufikia hili, tunazingatia kupitisha uboreshaji unaosimamiwa (SFT). Ni njia ya kuboresha uwezo wa kuita zana wa LLMs, ambapo data ya mafunzo mara nyingi huundwa. Mchakato wa sasa wa kuunda data kwa ujumla huhusisha kuchagua seti ya zana, kutengeneza mahitaji kulingana na zana hizi, na kuzalisha taarifa za kuita (Wang et al., 2024).

Data zilizotokana na nyaraka za Kilimo za ndani zimeundwa kwa kutumia tafsiri zilizopangwa kutoka lugha za asili hadi Kiingereza. Tunatumia muundo unaotegemea maagizo katika seti ya data, tukilenga sana kurekebisha data ya mafunzo ili kutumia muundo wa Msururu wa Mawazo na kulenga ufafanuzi wa wito wa zana kwa wito wa zana moja katika lugha za Kenya, kwa vidokezo vya kawaida tunalenga kuimarisha uwezo wa kukamilisha mazungumzo kulingana na korasi ambayo imetafsiriwa kwa lugha mahususi za asili za Kenya.

p03-01.png

Picha ya 1: Mfano wa kifaa hicho kinachotumia data inayotumiwa katika lugha za Kenya. Habari hii inatumia neno Dholuo.

Ujenzi wa seti ya data ya kutumia zana kwa ajili ya mafunzo umegawanywa katika hatua tatu: kukusanya API zinazopo na kuunda API zinazokosekana zinazofunikia makundi mbalimbali (kama vile Biashara ya Kilimo, Hali ya Hewa, Habari kwa Wafugaji), kuandaa maagizo kwa lugha zilizotajwa zinazofunikia API kwa hali za zana moja, na uainishaji wa njia ya suluhisho kwa kila maagizo (Qin et al., 2023). Mfano wa hii inapatikana katika Kielelezo 1.

## 4 Mbinu

Ili kutengeneza mfano wa lugha nyingi uliobobea katika uwanja wa kilimo, tulichukua hatua zifuatazo ili kufikia lengo la kuunda mfano uliobobea kwa kikundi kidogo cha lugha za Afrika na kupima jinsi PLM iliyoboreshwa na iliyopunguzwa (quantized) inavyoweza kufanya kazi katika shughuli mbalimbali za kilimo nchini Kenya.

## 4.1 Ukusanyaji wa Data

Data ilikusanywa kutoka vyanzo tofauti. Kwa mfano, sentensi za lugha zilizotolewa na Tech Innovators Network Kenya (THiNK), tovuti zinazopatikana kwa umma na nyaraka kuhusu kilimo na maandishi ya Biblia yaliyotolewa kwa kutumia OCR. Seti ya data ya THiNK ilijumuisha jozi za lugha ya kienyeji na Kiswahili, kwa hivyo, ili kuwa na jozi ya lugha ya kienyeji na Kiingereza kwa kila lugha (Luyha, Luo, Kalenjin, Kidaw'ida-Kiswahili) seti ya data iliyojumuisha jozi za sentensi 91,097 ilibadilishwa ili kushughulikia tafsiri ya mikono ya maneno ya Kiswahili kwenda Kiingereza. Angalia Jedwali 1 kwa mfano wa jozi ya lugha kwa jozi za sentensi za lugha ya ndani na Kiswahili.

p04-01.png

Jedwali 1: Idadi ya jumla ya sentensi za jozi za lugha zilizotolewa na THiNK.

## 4.2 QLoRA kwa Urekebishaji Mwafaka

Kwa uboreshaji modeli wenye ufanisi, tunapendekeza kutumia QLoRA (Uzito wa modeli uliopunguzwa + Adapta za Kiwango cha Chini) pamoja na modeli Llama-2-7B, Llama-3-8B Instruct na Llama-3.1-8B, ambayo inapunguza matumizi ya kumbukumbu bila kuathiri utendaji wa awali wa modeli kama inavyoonyeshwa kwenye Kielelezo 2. Mbinu hii ya uboreshaji inatoa faida kadhaa: 4-bit NormalFloat, ambayo hufanya vizuri zaidi kuliko 4-bit Integers na 4-bit Floats katika matokeo ya kijarabati; Double Quantization, ambayo inabana viasili vya ukadiriaji, ikiokoa wastani wa biti 0.37 kwa kila kigezo; na Paged Optimizers, ambayo hupunguza miinuko ya kumbukumbu inayosababishwa na uhifadhi wa vipindi vya gradient wakati wa kuchakata vikundi vidogo vya mfuatano mrefu (Dettmers et al., 2023).

Mbinu hii inaongozwa na upitishaji wa Quantile Quantization, aina bora ya data inayokadiria quantile ya tensor ya pembejeo kwa kutumia kazi ya usambazaji limbikizi ya kimajaribio (Dettmers et al., 2023). Ingawa quantization ya LLMs imekuwa ikilenga makisio kijadi, QLoRA imeonyesha mafanikio makubwa kwa kuwezesha backpropagation kupitia uzani zilizogandishwa na zilizo quantized kwa viwango vikubwa vya modeli (Belkada et al., 2023).

p04-02.png

Kielelezo 2: QLORA inathibitisha kuwa na ufanisi zaidi kuliko LoRA kwa kukadiria modeli ya Transformer kwa ushabaha wa 4-bit na kutumia viboreshaji vya kurasa kushughulikia miinuko ya ghafla ya matumizi ya kumbukumbu. Picha hii imechukuliwa kutoka (Dettmers et al., 2023)

## 4.3 Uboreshaji Unaosimamiwa

SFT (Uboreshaji unaosimamiwa), hubadilisha mfano uliofunzwa awali kwa kazi maalum kwa kuchukua seti za data zilizo na lebo kama pembejeo zilizojengwa kwa kazi zilizokusudiwa. Ili kuwa na ufanisi, idadi kubwa ya data asilia na rasilimali zinahitajika kutengeneza na kuweka lebo kwenye data za SFT (Ross et al., 2025).

Utafiti huo una lengo la kutumia korasi za Afrika zilizoboreshwa kutoka lugha mbalimbali nchini Kenya. Takwimu hizi zitaongezwa zaidi kwenye seti za maagizo ya kawaida na ya mnyororo wa mawazo pamoja na tafsiri kutoka lugha ya Kiingereza hadi lugha za kienyeji za Kenya. Katika mchakato huu wa SFT, data italishwa kwenye hatua ya mafunzo ambapo tutatumia Transformer Reinforcement Learning (TRL) inayotoa SFTTrainer inayofanya iwe rahisi kusimamia na kuboresha LLM wazi, ni darasa dogo la Trainer kutoka maktaba ya transformers na inasaidia vipengele vyote vilevile, ikiwa ni pamoja na kurekodi, tathmini, na uhifadhi wa vituo, lakini inaongeza vipengele vingine vya ubora wa maisha, ikiwa ni pamoja na usaidizi wa PEFT (uboreshaji wenye ufanisi wa vigezo) ikiwemo Q-LoRA, au Spectrum (Schmid, 2025) Hatua hii imeonyeshwa kwenye Picha 3.

p05-01.png

Kielelezo 3: Mtiririko mfupi wa kazi ya mchakato wa mafunzo. Hii inaelezea kwa kifupi jinsi data ya lugha iliyoelezewa inavyopelekwa kwa QLoRA kwa ajili ya mafunzo na kufanyiwa majaribio zaidi.

## 4.4 Baada ya Mafunzo Quantization

Hii inahusisha kuchukua mfano wetu uliorekebishwa kwa mafunzo maalum na kupunguza usahihi wa vigezo vya mfano wakati wa awamu ya makisio. Mbinu hii haihusishi mabadiliko yoyote katika mchakato wa mafunzo yenyewe. Masafa badilishi ya vigezo yanakokotolewa upya wakati wa utekelezaji, kama tulivyofanya kazi na mifano ya matriksi (Valenzuela, 2024). Mbinu hii inaruhusu kupunguza ukubwa wa miundo hii inayozidi kufanyiwa urekebishaji maalum kwa lengo la kuifanya ifanye kazi vizuri zaidi katika Kilimo lakini pia inaweza kuruhusiwa kwa urahisi kuendeshwa kwenye vifaa vya kiwango cha mtumiaji kwa kushuka kidogo kwa utendaji. Mfano uliopunguzwa utajaribiwa zaidi kulingana na maeneo mbalimbali ya kilimo, na utendaji wake utatathminiwa na kurekebishwa zaidi ili kufikia matokeo bora.

## 4.5 Wakala wa RAG na Uitaji wa Zana

Katika utafiti huu, sisi kutumia LangGraph kuendeleza wakala wa nje na kujenga Agentic RAG maombi ambayo kuboresha mchakato wa uamuzi wa mfano kupelekwa. Programu hizi zinawezesha mfumo kuuamua kama inabidi kupata taarifa kutoka kwenye hifadhidata ya vekta au kutoa majibu moja kwa moja, kama ilivyochorwa katika Picha 4. Zaidi ya hayo, tunapanua uwezo wa wakala kwa kutumia LangChain na LangGraph kupanga mfano wa programu huria ulioboreshwa uliowekwa kwenye Hugging Face. Hii inawezesha wakulima kuunganisha na mfumo kwa kutumia lugha asilia ili kupata taarifa muhimu na kufikia kwa urahisi zana mbalimbali za kiotomatiki kwa ajili ya kazi tofauti.

p05-02.png

Kielelezo 4: Utekelezaji wa mfano uliorekebishwa kwa AI Agents kutumia LangChain

Mbali na hili, sisi kutathmini katika-kujengwa pia-kuita kuamua utendaji wake na ufanisi. Uwezo wa kuita zana unapatikana kupitia seti ya data iliyowekewa maelezo ambayo ilikuwa na maagizo ya muundo wa CoT ambayo huboresha hoja na pia mfano uliofunzwa unafaidika na data ya muundo wa maagizo iliyotolewa wakati wa mafunzo.

## 5 Hitimisho

Utafiti huu unaonyesha uwezekano wa mifano ya lugha iliyoboreshwa kwa ufinyuzi katika kuboresha huduma za ushauri wa kilimo zinazoendeshwa na AI kupitia mawakala wa ufanisi wa RAG. Kwa kuboresha ukubwa wa mfumo na ufanisi wa kihisabati, tunawezesha mapendekezo ya wakati halisi, ya eneo husika, na yenye gharama nafuu yaliyobinafsishwa kwa mahitaji ya wakulima wadogo nchini Kenya. Matokeo yetu yanaonyesha kwamba mbinu iliyopendekezwa inaongeza usahihi wa majibu na utendaji wa mfumo ikilinganishwa na mifano ya kawaida, kupunguza vikwazo vya rasilimali wakati wa kudumisha matokeo ya ushauri ya ubora wa juu. Kazi ya baadaye italenga kupanua wigo wa seti ya data, kuunganisha pembejeo za aina nyingi kama vile picha za satelaiti, na kuboresha ufasiri wa modeli ili kuimarisha zaidi uamuzi wa kilimo unaoendeshwa na AI katika mazingira yenye rasilimali chache.

## Mapungufu

Mbinu za uboreshaji modeli zilizotumika katika utafiti huu zimethibitika kuwa na ufanisi, ingawa, kikwazo kikubwa ni uhaba wa seti za data zenye ubora wa juu, zilizo na maelezo zinazopatikana kwa ajili ya uboreshaji modeli katika lugha za Afrika. Mchakato wa kuunda data seti kama hizo unahitaji rasilimali nyingi na unachukua muda mrefu, ukihitaji masaa mengi ya utayarishaji wa data. Uhaba huu wa data unaopatikana kwa urahisi umezua changamoto katika kukuza violezo imara na sahihi vinavyotengenezwa kwa ajili ya sekta ya kilimo nchini Kenya na mazingira mengine ya Afrika.Afrika inakabiliwa na uhaba mkubwa wa lugha tofauti - tofauti ambazo kwa kweli zinanasa tofauti za mawasiliano katika lugha za wenyeji. Ili kukabiliana na hili, tunapendekeza maendeleo ya seti za data za kina na zenye ubora wa hali ya juu ambazo zinaonyesha utofauti wa lugha na mazingira ya kitamaduni ya lugha za asili za Afrika, na hivyo kuwezesha matumizi sahihi zaidi na ya pamoja ya usindikaji wa lugha asilia.

## Shukrani

Utafiti huu haungewezekana bila msaada wa kipekee wa wadau wetu. Shukrani za pekee kwa washauri na wenzetu kwa ufahamu wao muhimu, maoni na majadiliano, ambayo yalichangia pakubwa kuboresha kazi yetu. Pia tunatambua msaada mkubwa kutoka kwa jamii mbalimbali za chanzo wazi na wabunifu ambao zana, seti za data na miundo mbinu yao walichukua jukumu muhimu katika utafiti huu. Aidha, tunawashukuru wakulima na wataalamu wa kilimo nchini Kenya walioshirikisha uzoefu wao, kutusaidia kuelewa vyema mahitaji ya vitendo ya ushauri wa kilimo unaoongozwa na AI.

## Maelezo

1 https://huggingface.co/datasets/thinkKenya/kenyan-low-resource-language-data

2 https://huggingface.co/docs/trl/index

## Marejeo

O. J. Alabi, I. D. Adelani, M. Mosbach, and D. Klakow. 2022. Adapting pre-trained language models to african languages via multilingual adaptive fine-tuning. In Proceedings of the 2022 Conference on Computational Linguistics (COLING).

Y. Belkada, M. Sun, T. von Köller, S. Mangrulkar, B. Bossan, L. Debut, and S. Liu. 2023. Finetune llms on your own consumer hardware using tools from pytorch and hugging face ecosystem.

T. Dettmers, A. Pagnoni, A. Holtzman, and L. Zettlemoyer. 2023. Qlora: Efficient fine-tuning of quantized llms. arXiv preprint arXiv:2305.14314.

F. P. Dossou, L. A. Tonja, Y. Oreen, S. Osei, A. Oppong, S. Iyanuoluwa, and C. Emezue. 2022. Afrolm: A self-active learning-based multilingual pretrained language model for 23 african languages. In Proceedings of the Third Workshop on Simple and Efficient Natural Language Processing (SustaiNLP), pages 52–64, Abu Dhabi. Association for Computational Linguistics.

S. Jiang, S. Cormier, A. Rafael, and F. Rousseaux. 2023. Improving text mining in plant health domain with gan and/or pre-trained language model. Frontiers in Artificial Intelligence.

F. Josep. 2024. Fine-tuning llms: A guide with examples.

Hanmeng Liu, Zhiyang Teng, Leyang Cui, Chaoli Zhang, Qiji Zhou, and Yue Zhang. 2023. Logicot: Logical chain-of-thought instruction tuning. In Findings of the Association for Computational Linguistics: EMNLP 2023, pages 2908–2921.

Yujia Qin, Shihao Liang, Yining Ye, Kunlun Zhu, Lan Yan, Yaxi Lu, Yankai Lin, Xin Cong, Xiangru Tang, Bill Qian, Sihan Zhao, Lauren Hong, Runchu Tian, Ruobing Xie, Jie Zhou, Mark Gerstein, Dahai Li, Zhiyuan Liu, and Maosong Sun. 2023. Toolllm: Facilitating large language models to master 16000+ real-world apis. arXiv preprint arXiv:2307.16789.

E. Ross, Y. Kansal, J. Renzella, A. Vassar, and A. Taylor. 2025. Supervised fine-tuning llms to behave as pedagogical agents in programming education. arXiv preprint arXiv:2502.20527.

Philipp Schmid. 2025. Fine-tune llms in 2025. Accessed: 2025-03-06.

Andrea Valenzuela. 2024. Quantization for large language models (llms): Reduce ai model sizes efficiently. Accessed: 2025-03-06.

Zezhong Wang, Xingshan Zeng, Weiwen Liu, Liangyou Li, Yasheng Wang, Lifeng Shang, Xin Jiang, and Qun Liu. 2024. Toolflow: Boosting llm tool-calling through natural and coherent dialogue synthesis. arXiv preprint arXiv:2410.18447.
