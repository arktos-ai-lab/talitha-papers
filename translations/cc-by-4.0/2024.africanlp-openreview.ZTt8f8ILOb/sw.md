> Machine translation (sw) of "Improving Question-Answering Capabilities in Large Language Models Using Retrieval Augmented Generation (RAG): A Case Study on Yoruba Culture and Language" by Adejumobi Joshua, https://openreview.net/forum?id=ZTt8f8ILOb, licensed Creative Commons Attribution 4.0 International (https://creativecommons.org/licenses/by/4.0/). Translation by Ernst van Gassen (Arktos AI Lab), made with open models (fix-deepseek-v4-pro, fix-qwen3.5-397b, glossary, madlad-7b, opus-mt, qwen3.6-27b); checked against the original by automated review, and sentences with errors were replaced by another open-model translation; not reviewed by a human; changes were made.

## Kuboresha uwezo wa kujibu maswali katika modeli kubwa za lugha kwa kutumia UZALISHAJI JALIZI KWA UPEKUZI (RAG): Utafiti wa kesi juu ya utamaduni na lugha ya Kiyoruba

Adejumobi Joshua

**Taasisi**  
Adejumobi Joshua∗  
Department of Computer Science  
Federal University of Agriculture Abeokuta  


## MUHTASARI

Utafiti huu unashughulikia hali ya halusinesheni katika modeli kubwa za lugha (LLMs), hasa katika GPT-3.5 turbo, inapopewa jukumu la kuchakata maswali katika Kiyoruba—lugha yenye rasilimali chache. Halusinesheni inarejelea uzalishaji wa habari zisizo sahihi, mara nyingi hutokea kutokana na kutofahamu kwa modeli kwa maudhui maalum au lugha ambazo hazijafunikwa kwa kina wakati wa awamu yake ya mafunzo ya awali. Tunapendekeza mbinu mpya inayojumuisha mbinu za uzalishaji jalizi kwa upekuzi (RAG) ili kupunguza tatizo hili. Njia yetu inatumia seti ya data ya kipekee inayotokana na blogu inayolenga Kiyoruba, ikishughulikia mada mbalimbali kuanzia nyenzo za kujifunza lugha hiyo hadi ngano zake. Kwa kupachika data hii katika hifadhidata ya chroma ya programu huria, tunaboresha uwezo wa GPT-3.5 turbo kutoa majibu ambayo si tu sahihi kwa lugha na ukweli bali pia yanalingana na mambo mahususi ya kitamaduni ya urithi wa Kiyoruba. Uboreshaji huu unaashiria hatua muhimu kuelekea kuanzishwa kwa chatbot inayolenga kukuza na kusambaza maarifa kuhusu utamaduni na lugha ya Yoruba.

## 1 UTANGULIZI

Kushughulikia suala la halusinesheni ni muhimu katika uwanja wa Kujibu Maswali Kizalishaji (GQA), ambapo lengo kuu ni kuwapa watumiaji majibu sahihi na ya kweli. Kuwapo kwa maudhui ya halusinesheni katika majibu hakuongozi watumiaji vibaya tu bali pia hudhoofisha kwa kiasi kikubwa kutegemeka kwa mifumo ya GQA. (Ji et al., 2023). Ili kukabiliana na hili, utafiti umeanzisha ubunifu kama vile Knowledge-Enriched Answer Generator (KEAG) ulioanzishwa na (Bi et al., 2019), ambao hutengeneza majibu kwa kusuka pamoja ukweli kutoka vyanzo mbalimbali. Vilevile, (Li et al., 2021) walitengeneza Jenereta ya Majibu Iliyorutubishwa kwa Hoja (REAG), ikiboresha usahihi wa majibu kwa kujumuisha uchotaji wa hoja katika awamu ya usimbaji, hivyo kuhakikisha kisimbuzi kinaegemeza mwitikio wake kwenye hoja iliyochotwa na pembejeo ya awali. Licha ya maendeleo makubwa, ikiwa ni pamoja na michango kutoka (Fan et al., 2019), (Krishna et al., 2021), (Nakano et al., 2021), na (Su et al., 2022), tathmini ya mifumo ya GQA mara nyingi inahusisha hukumu ya binadamu ili kubaini ukweli wa majibu, kimsingi ikihusisha usahihi wa ukweli na uwezekano mdogo wa halusinesheni.

Utafiti huu hasa unachunguza changamoto ya halusinesheni katika GPT-3.5 turbo wakati wa kujibu maswali katika Kiyoruba, lugha yenye rasilimali chache, kwa kutumia mfumo wa RAG ulioanzishwa na (Lewis et al., 2020). Tunakusanya seti ya data iliyojaa kiini cha utamaduni wa Kiyoruba kutoka kwenye blogu maalum na kuiunganisha hii kwenye hifadhidata ya chroma, hivyo kuinua utendaji wa GPT-3.5 turbo kutoa majibu yaliyo sahihi kwa ukweli. Sawa na uwanja mpana wa GQA, utafiti huu hutumia tathmini ya kibinadamu kupima matokeo ya modeli, kwa sababu metriki bora ya kiotomatiki ya kutathmini kazi hii haijaamuliwa, kwa mfano ufanisi wa RAGAs kwenye data ya Kiyoruba haujabainishwa kikamilifu.

## 2 UKUSANYAJI WA DATA NA USINDIKAJI

Seti ya data ya utafiti huu ilikusanywa kupitia mchakato wa uvunaji wa wavuti kutoka https://www.theyorubablog.com/, ikitumia maktaba ya Beautiful Soup katika Python kwa ajili ya uchanganuzi wa maudhui ya HTML. Tovuti hiyo imejitolea kuhifadhi na kukuza utamaduni wa Wayoruba, tulitoa hasa maandishi yanayohusiana na utamaduni, kujifunza mambo ya msingi ya lugha, Utamaduni wa Kiyoruba, chakula, na Majina. Kufuatia ukusanyaji, data ghafi ilipitia mfululizo wa hatua za usindikaji wa awali ili kuhakikisha kuwa inafaa kwa uchambuzi.

## 3 UZALISHAJI JALIZI KWA UPEKUZI

## 3.1 UGAWANYAJI KATIKA VIKUNDI NA UPACHIKAJI

Baada ya kuhifadhi data ya blogu ya Kiyoruba iliyopakuliwa kwenye faili la maandishi, tulitumia kigawanyaji maandishi kinachojirudia cha Langchain kugawanya maudhui ya tovuti katika vipande. Hii inasaidia kuboresha ufanisi wa usindikaji na kutayarisha data kwa modeli itakayotumika kwani gpt 3.5 turbo ina urefu wa juu wa vipashio msingi 4,096. Uwezo wa kigawanyaji maandishi cha kujirudia kuweka maandishi yanayohusiana pamoja pia ulisaidia kudumisha mshikamano na umuhimu wa kitamaduni wa habari. Ili kushughulikia kwa ufanisi lugha ya Kiyoruba, tulitumia modeli ya Language-Agnostic BERT Sentence Embedding (LaBSE) ya Google. Kwa kuzingatia mafunzo ya LaBSE katika seti mbalimbali za lugha, ikiwa ni pamoja na zile zenye rasilimali chache, ilisaidia katika kuunda upachikaji unaonasa viini vya semantiki vya sentensi za Kiyoruba. Upachikaji uliozalishwa ulihifadhiwa kisha katika hifadhidata ya Chroma ukitoa suluhisho la uhifadhi lililopangwa na lenye ufanisi.

## 3.2 UREJESHAJI NA UZALISHAJI

Utaratibu wa kurejesha ndani ya hifadhidata ya Chroma unategemea mfanano wa upachikaji. Wakati mtumiaji anapoweka swali, Chroma hubadilisha swali hili kuwa upachikaji kwa kutumia modeli au mfumo uliobainishwa kwa data iliyohifadhiwa, katika kesi yetu LaBSE. Mfanano wa kosini kati ya upachikaji wa swali na upachikaji uliohifadhiwa ndani ya mkusanyiko ulioelekezwa kisha huhesabiwa. Mfumo huo unapata maingizo yenye alama za juu zaidi za ufanano, ukitumia kwa ufanisi upachikaji kama daraja kati ya data ghafi ya maandishi au isiyo na muundo na mahitaji ya taarifa ya mtumiaji. Moduli ya LangChain Retrieval QA ilitumika kwa uzalishaji, moduli hii ni mfumo wa hali ya juu wa kujenga mifumo ya kujibu maswali inayotumia modeli kubwa za lugha (LLMs). Baada ya kupata nyaraka muhimu kutoka kwa hifadhidata ya chroma, maudhui yaliyopatikana yanaunganishwa kwa uangalifu na swali la awali la mtumiaji, na kuunda ingizo lililoboreshwa. Ingizo hili lililoboreshwa baadaye huingizwa kwenye LLM, kama vile GPT-3.5 turbo ya OpenAI, ambayo kwa ustadi huunganisha maarifa yaliyounganishwa ili kutengeneza jibu. Mchakato huu unafaidika na muktadha wa kina uliotolewa na hati zilizopatikana, pamoja na maarifa mengi ya awali ya modeli, ili kuzalisha jibu lenye kina na maarifa.

## 4 MATOKEO YA MAJARIBIO, HITIMISHO NA KAZI YA BAADAYE

Baada ya kujumuisha mfumo wa Retrieval-Augmented Generation (RAG), utendaji wa GPT katika kujibu maswali fulani ulionyesha kuboreshwa kwa kuonekana, kama ilivyotathminiwa na watathmini wa binadamu wakilinganisha matokeo ya GPT na bila utekelezaji wa RAG. Ushahidi huu unathibitisha dhana kwamba RAG inaweza kweli kupunguza tatizo la kutoa maudhui yasiyo sahihi au yasiyo na uhusiano, hasa katika majibu ya maswali kuhusu maudhui maalum katika lugha zenye rasilimali chache. Kwa ajili ya jitihada za siku zijazo, kupanua hifadhidata ili kujumuisha data ya sauti kutoka tovuti inapendekezwa ili kuongeza utajiri wa seti ya data zaidi. Zaidi ya hayo, kuunganisha RAG na mbinu za uboreshaji na kutumia kipimo cha kiotomatiki kilichobainishwa vizuri kwa tathmini kunapendekezwa ili kuboresha mchakato wa tathmini na utendaji wa jumla wa mfumo.

## Maelezo

Tumia tanbihi kwa kutoa taarifa zaidi kuhusu mwandishi (ukurasa wa tovuti, anwani mbadala)—si kwa kutambua mashirika ya ufadhili. Shukrani za ufadhili huwekwa mwishoni mwa makala.

## MAREJEO

Bin Bi, Chen Wu, Ming Yan, Wei Wang, Jiangnan Xia, and Chenliang Li. Incorporating external knowledge into machine reading for generative question answering. arXiv preprint arXiv:1909.02745, 2019.

Angela Fan, Yacine Jernite, Ethan Perez, David Grangier, Jason Weston, and Michael Auli. Eli5: Long form question answering. arXiv preprint arXiv:1907.09190, 2019.

Ziwei Ji, Nayeon Lee, Rita Frieske, Tiezheng Yu, Dan Su, Yan Xu, Etsuko Ishii, Ye Jin Bang, Andrea Madotto, and Pascale Fung. Survey of hallucination in natural language generation. ACM Computing Surveys, 55(12):1–38, 2023.

Kalpesh Krishna, Aurko Roy, and Mohit Iyyer. Hurdles to progress in long-form question answering. arXiv preprint arXiv:2103.06332, 2021.

Patrick Lewis, Ethan Perez, Aleksandra Piktus, Fabio Petroni, Vladimir Karpukhin, Naman Goyal, Heinrich Küttler, Mike Lewis, Wen-tau Yih, Tim Rocktäschel, et al. Retrieval-augmented generation for knowledge-intensive nlp tasks. Advances in Neural Information Processing Systems, 33: 9459–9474, 2020.

Chenliang Li, Bin Bi, Ming Yan, Wei Wang, and Songfang Huang. Addressing semantic drift in generative question answering with auxiliary extraction. In Proceedings of the 59th Annual Meeting of the Association for Computational Linguistics and the 11th International Joint Conference on Natural Language Processing (Volume 2: Short Papers), pp. 942–947, 2021.

Reiichiro Nakano, Jacob Hilton, Suchir Balaji, Jeff Wu, Long Ouyang, Christina Kim, Christopher Hesse, Shantanu Jain, Vineet Kosaraju, William Saunders, et al. Webgpt: Browser-assisted question-answering with human feedback. arXiv preprint arXiv:2112.09332, 2021.

Dan Su, Xiaoguang Li, Jindi Zhang, Lifeng Shang, Xin Jiang, Qun Liu, and Pascale Fung. Read before generate! faithful long form question answering with machine reading. arXiv preprint arXiv:2203.00343, 2022.

## A KIAMBATISHO

Picha zifuatazo zinaonyesha baadhi ya maswali yaliyoulizwa kwa modeli, pamoja na bila RAG.

p03-01.png

Kielelezo 1: Pamoja na RAG

p03-02.png

Kielelezo 2: Bila RAG

p04-01.png

Kielelezo 3: Pamoja na RAG

p04-02.png

Kielelezo 4: Bila RAG
