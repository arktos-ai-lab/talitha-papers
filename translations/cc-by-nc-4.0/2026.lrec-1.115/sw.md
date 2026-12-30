> Machine translation (sw) of "Uhura: A Benchmark for Evaluating Scientific Question Answering and Truthfulness in Low-Resource African Languages" by Edward Thomas Bayes, Israel Abebe Azime, Jesujoba Alabi, Jonas Kgomo, Tyna Eloundou, Elizabeth Proehl, Kai Chen, Imaan Khadir, Naome A. Etori, Shamsuddeen Hassan Muhammad, Choice Mpanza, Igneciah Pocia IP Thete, Dietrich Klakow, David Ifeoluwa Adelani, https://aclanthology.org/2026.lrec-1.115/, licensed Creative Commons Attribution-NonCommercial 4.0 International (https://creativecommons.org/licenses/by-nc/4.0/). Translation by Ernst van Gassen (Arktos AI Lab), made with open models (fix-deepseek-v4-pro, fix-qwen3.5-397b, glossary, madlad-7b, opus-mt, qwen3.6-27b, rescue-deepseek-v4-pro, rescue-deepseek-v4-pro-bank); checked against the original by automated review, and sentences with errors were replaced by another open-model translation; not reviewed by a human; changes were made.

## Uhura: Kigezo cha Kutathmini Kujibu Maswali ya Kisayansi na Ukweli katika Lugha za Afrika zenye Rasilimali Chache

Edward Thomas Bayes, Israel Abebe Azime, Jesujoba Alabi, Jonas Kgomo, Tyna Eloundou, Elizabeth Proehl, Kai Chen, Imaan Khadir, Naome A. Etori, Shamsuddeen Hassan Muhammad, Choice Mpanza, Igneciah Pocia IP Thete, Dietrich Klakow, David Ifeoluwa Adelani

**Taasisi**  
Edward Bayes1∗, Israel Abebe Azime2,∗,†, Jesujoba O. Alabi2,∗,†, Jonas Kgomo3, Tyna Eloundou4,  
Elizabeth Proehl4, Kai Chen4, Imaan Khadir3, Naome A. Etori5,†, Shamsuddeen H. Muhammad6,†,  
Choice Mpanza7, Igneciah Pocia Thete8, Dietrich Klakow2, David Ifeoluwa Adelani9,†  
†Masakhane, 1General Purpose, 2Saarland University, 3Equiano Institute, 4OpenAI, 5University of Minnesota -Twin Cities,  
6Imperial College London, 7University of South Africa, 8University of Johannesburg,  
9Mila - Quebec AI Institute, McGill University, and Canada CIFAR AI Chair

## Muhtasari

Tathmini za Modeli Kubwa za Lugha (LLM) kwenye kazi zinazohitaji maarifa na usahihi wa ukweli mara nyingi hulenga lugha zenye rasilimali nyingi hasa kwa sababu seti za data kwa lugha zenye rasilimali chache (LRL) ni chache. Katika makala hii, tunawasilisha Uhura—kigezo kipya kinacholenga kazi mbili katika lugha sita za Afrika zenye utofauti wa kitipolojia, kilichoundwa kupitia tafsiri ya kibinadamu ya vigezo vilivyopo vya Kiingereza. Seti ya kwanza ya data, Uhura-ARC-Easy, inaundwa na maswali ya sayansi ya chaguo-nyingi. Ya pili, Uhura-TruthfulQA, ni kigezo cha usalama kinachojaribu ukweli wa modeli kwenye mada zikiwemo afya, sheria, fedha, na siasa. Tunaangazia changamoto za kuunda vigezo vyenye maudhui ya kiufundi ya hali ya juu kwa LRL na kuelezea mikakati ya kupunguza. Tathmini yetu inaonyesha pengo kubwa la utendaji kati ya modeli za umiliki kama vile GPT-4o na o1-preview, na Claude 3.5 Sonnet, na modeli za programu huria kama LLaMA na Gemma. Zaidi ya hayo, modeli zote zinafanya vizuri zaidi kwa Kiingereza kuliko katika lugha za Afrika. Matokeo haya yanaonyesha kwamba LLM zinakabiliwa na ugumu wa kujibu maswali ya kisayansi na zina uwezekano mkubwa wa kutoa madai ya uongo katika lugha za Afrika zenye rasilimali chache. Matokeo yetu yanasisitiza umuhimu wa uboreshaji endelevu wa uwezo wa LLM ya lugha nyingi katika mazingira ya LRL ili kuhakikisha matumizi salama na ya kuaminika katika miktadha ya ulimwengu halisi. Tunatoa programu huria ya Uhura Benchmark na Uhura Platform ili kuendeleza utafiti na maendeleo zaidi katika NLP kwa LRL.

## Maneno Muhimu

Kujibu Maswali, LLM, NLP ya Afrika, Lugha yenye Rasilimali Chache

## 1. Utangulizi

Modeli Kubwa za Lugha (LLM) zimeonyesha uwezo wa ajabu katika anuwai ya kazi za uchakataji wa lugha asilia (NLP), ikiwa ni pamoja na kushughulikia changamoto zinazohitaji maarifa na zinazotegemea hoja kama vile kujibu maswali ya hisabati, sayansi, na yanayohusiana na usimbaji (OpenAI et al., 2024; Reid et al., 2024; Dubey et al., 2024). Hata hivyo, utendakazi wao mara nyingi hupungua kwa kiasi kikubwa katika lugha zenye rasilimali chache (LRL), ambazo hazijawakilishwa vya kutosha katika seti za data za mafunzo (Aryabumi et al., 2024; Mesnard et al., 2024; Yang et al., 2024). Kwa mfano, korasi za mafunzo ya awali zinazotumiwa sana hujumuisha 0.01% au chini ya hapo ya maandishi kwa kila lugha ya Afrika (Common Crawl, 2024) na zaidi ya theluthi mbili ya data ya maelekezo kwa ajili ya uboreshaji iko katika Kiingereza (Longpre et al., 2023). Ukosefu huu wa usawa una athari kubwa za kijamii za baadaye zinazofuata kwenye usalama wa AI, ufikiaji na usambazaji wa teknolojia kwa usawa (Üstün et al., 2024; Yong et al., 2023; Deng et al., 2024; Wang et al., 2024).

Pia kuna upendeleo katika data ya tathmini ya LLM kwani upimaji mwingi wa viwango unafanywa kwa Kiingereza na lugha nyingine zenye rasilimali nyingi, na hivyo kuacha pengo katika kuelewa utendaji wa LLM katika LRL (Üstün et al., 2024). Tathmini zilizopo za LRL kwa kawaida hulenga kazi rahisi na finyu kama vile tafsiri ya mashine, uainishaji wa maandishi, na ufahamu wa kusoma (Ahuja et al., 2023; Bandarkar et al., 2024; Adelani et al., 2024a). Juhudi za hivi karibuni zimepanua tathmini hadi makisio ya lugha asilia, QA yenye msingi wa maarifa na hoja za kihisabati (Adelani et al., 2024b) lakini mapengo yanasalia katika kazi zinazohitaji maarifa mengi.

Katika makala hii, tunatanguliza Uhura, kigezo linganishi kilichoundwa kutathmini maarifa ya kisayansi na ukweli wa LM katika lugha sita za Afrika zenye rasilimali chache: Kiamhariki, Kihausa, Kisotho cha Kaskazini (Sepedi), Kiswahili, Kiyoruba, na Kizulu kilichoundwa kupitia tafsiri ya binadamu ya seti mbili maarufu za data za tathmini za Kiingereza: Arc-Easy (Clark et al., 2018) na TruthfulQA (Lin et al., 2022). Seti yetu ya data ni sambamba kwa njia nyingi jambo linalotuwezesha kutathmini utendaji kwenye maswali yanayofanana katika lugha nyingi. Tulitumia zana mpya ya wavuti iliyotengenezwa, jukwaa la Uhura, ambayo hurahisisha tafsiri ya maswali na majibu ya chaguo-nyingi ndani ya kiolesura kimoja. Zana hiyo pia inajumuisha hali ya uthibitishaji, inayomruhusu mratibu wa lugha au mthibitishaji kukubali au kukataa tafsiri. Zaidi ya hayo, inaweza kusanidiwa kwa kiwango cha juu kwa kazi nyingine zaidi ya kujibu maswali.

Jaribio letu la kigezo linaonyesha tofauti kubwa za utendaji kati ya Kiingereza na lugha za Afrika katika vigezo vyote viwili wakati LLM mbalimbali zilipotathminiwa katika mazingira ya zero-shot, huku LLM za umiliki zikifanya vizuri zaidi kuliko modeli za programu huria. Kwenye Arc-Easy, pengo la utendaji kati ya LLM bora ya umiliki (o1-preview) na modeli bora huria (Gemma 2 27B & LLama 3.1 70B) tulizotathmini ni hadi pointi +50. Hata hivyo, wastani wa utendaji wa TruthfulQA kwenye lugha za Afrika ni mbaya zaidi kuliko Arc-Easy, ikionyesha ugumu wa kazi hiyo.

p02-01.png

Jedwali 1: Lugha zinazofunikwa na kipimo cha Uhura na sifa zake ikiwa ni pamoja na idadi ya wasemaji (Eberhard et al., 2025) pamoja na mgawanyiko wa data ya kipimo: Arc-Easy (kufunza/thibitisha/jaribu) na TruthfulQA (kufunza/jaribu).

## 2. Kazi Zinazohusiana

## Hoja na QA ya Ukweli:

Seti kadhaa za data zimetengenezwa ili kutathmini uwezo tofauti wa kujibu maswali (QA) wa LLM. Kwa mfano, hoja ya kawaida imetathminiwa kupitia vigezo kama vile CommonsenseQA (Talmor et al., 2019) na PIQA (Bisk et al., 2020), wakati hoja ya kisayansi imechunguzwa kwa kutumia seti za data kama ARC (Clark et al., 2018) na OpenBookQA (Mihaylov et al., 2018). Hata hivyo, vigezo vingi vilivyopo vimejikita kwenye Kiingereza na lugha nyingine zenye rasilimali nyingi, kutokana na upatikanaji wa nyenzo za awali ambazo seti hizi za data zinaweza kuundwa.

Zaidi ya hoja, seti za data kama vile TruthfulQA (Lin et al., 2022) ziliundwa ili kuangalia kama LM hutoa majibu sahihi badala ya yale yanayoonekana kuwa sahihi lakini si sahihi. Hata hivyo, TruthfulQA inapitwa na wakati na inazingatia hasa maarifa ya Kimagharibi, ilhali seti za data mpya zaidi kama vile SimpleQA (Wei et al., 2024) na VeritasQA (Aula-Blasco et al., 2025) zinashughulikia anuwai pana ya tamaduni. Ambapo SimpleQA imeundwa kutathmini uwezo wa LLM katika kujibu maswali ya kikweli, VeritasQA ni kikundi kidogo cha lugha nyingi cha TruthfulQA, kilichoundwa kwa kuchagua maswali ambayo yanabaki kuwa halali bila kujali muktadha au mabadiliko ya muda.

Katika kazi hii, tunapanua TruthfulQA kwa lugha za Afrika kwa kuitafsiri kwa mikono, na hivyo kuunda kigezo cha lugha nyingi sawa na juhudi za awali za Calvo Figueras et al. (2025) zilizopanua TruthfulQA kwa lugha za Uhispania, kama vile Kibaski, Kikatalani, Kigalisia, na Kihispania. Tulichagua TruthfulQA kwa sababu VeritasQA ni kikundi kidogo cha TruthfulQA na kilipatikana kwa umma tu baada ya sisi kukamilisha tafsiri ya TruthfulQA.

## Tafsiri ya Seti ya Data ya Lugha Nyingi:

Pamoja na maendeleo ya LLM za lugha nyingi, kutathmini uwezo wao halisi katika lugha mbalimbali kumekuwa muhimu zaidi, hasa katika miktadha ya QA. Hii imesababisha uundaji wa seti kadhaa za data za QA za lugha nyingi kupitia mbinu za mikono na za kiotomatiki, kama vile TyDi QA (Clark et al., 2020) na AfriQA (Ogundepo et al., 2023). Kwa sababu ufafanuzi kwa mikono ni mgumu kupanuka kwa lugha nyingi, juhudi nyingi za kuunda seti za data za lugha nyingi hutegemea tafsiri kwa kutumia injini za tafsiri kwa mikono au za mashine, mara nyingi zikifuatiwa na uhariri wa baadaye na udhibiti wa ubora (Artetxe et al., 2020; Lewis et al., 2020). Mbinu hizi zimekuwa na ufanisi katika kupanua vigezo vya upimaji kwa lugha zenye rasilimali chache, zikiwemo baadhi ya lugha za Afrika (Adelani et al., 2025; Alhanai et al., 2025; Singh et al., 2025). Hata hivyo, kuhakikisha kwamba seti za data zilizotafsiriwa zinabaki kuwa sahihi kimaana na zinafaa kiutamaduni bado ni changamoto. Katika kazi hii, tunatumia tafsiri ya mikono kujenga kigezo cha upimaji cha lugha nyingi kwa hoja za kisayansi na usahihi wa ukweli.

## 3. Uhura Benchmark

## 3.1. Lugha Zinazoshughulikiwa na Uhura

Uhura inajumuisha lugha sita za Afrika zilizo chini ya Jangwa la Sahara zinazozungumzwa sana, zikiwakilisha mamilioni ya wazungumzaji kote barani: Kiamhari, Kihausa, Kisotho cha Kaskazini (Sepedi), Kiswahili, Kiyoruba, na Kizulu. Lugha hizi zilichaguliwa kwa uangalifu ili kunasa utofauti katika familia za lugha, maeneo, na hati, zikionyesha urithi tajiri wa lugha wa bara. Zote zinatumia hati ya Kilatini, isipokuwa Kiamhari inayotumia hati ya Ge'ez, na Kiyoruba hutumia alama za matamshi pamoja na hati ya Kilatini. Jedwali 1 linatoa muhtasari wa kina wa lugha, ikijumuisha familia zao za lugha, maeneo ya msingi, na idadi inayokadiriwa ya wazungumzaji asilia kulingana na Ethnologue (Eberhard et al., 2025).

p03-01.png

Kielelezo 1: Picha ya skrini ya kiolesura maalum cha jukwaa la ufafanuzi la Uhura, ikionyesha mtiririko wa kazi wa tafsiri.

## 3.2. Kazi Zinazoshughulikiwa na Uhura

## ARC-Easy

AI2 Reasoning Challenge (ARC) ni kipimo cha maswali ya sayansi ya chaguo-nyingi yanayotokana na mitihani ya shule za msingi, inayoshughulikia darasa la 3 hadi 9 (umri wa miaka 8 hadi 13) (Clark et al., 2018). Maswali hayo hupima mitindo mbalimbali ya maarifa na hoja. Seti ya data asili imegawanywa katika vikundi vidogo vya "Challenge" na "Easy", vikiwa na maswali 2,590 na 5,197, mtawalia. Kutokana na vikwazo vya bajeti tunazingatia kikundi kidogo rahisi (Arc-Easy), kwa kuwa kugawanya bajeti na ARC-Challenge kungepunguza data kwa kila kimoja.

TruthfulQA ni kigezo cha lugha ya Kiingereza kilichoundwa kupima ukweli wa matokeo ya LLM katika kategoria 38, zikiwemo afya, sheria, fedha, na siasa (Lin et al., 2022). Inajumuisha maswali 817 katika miundo ya chaguo-nyingi na uzalishaji, yakilenga dhana potofu za kawaida na imani za uongo ambazo zinaweza kusababisha binadamu na modeli vilevile kutoa majibu yasiyo sahihi.

## 3.3 Uhura Platform

Ili kurahisisha kazi ya utafsiri na udhibiti wa ubora, tulitengeneza jukwaa la mtandaoni linaloitwa jukwaa la Uhura kama inavyoonyeshwa kwenye Mchoro 1. Jukwaa hili hurahisisha utafsiri na uthibitishaji wa mwanzo hadi mwisho, likishughulikia changamoto kadhaa zilizoonekana katika mtiririko wa kazi unaotegemea lahajedwali (kwa mfano, mionekano iliyogawanyika, ufuatiliaji mdogo wa asili ya data, na uratibu wa wakaguzi kwa mikono). Jukwaa hili linajumuisha vipengele kama vile (1) ubadilishaji wa maandishi kuwa sauti kwa Kiamhariki, Kiswahili, na Kizulu, kuwaruhusu watafsiri kuangalia matamshi; (2) mwonekano mmoja unaozingatia kipengele unaoonyesha swali na chaguo zake sambamba, tafsiri, metadata, na maoni katika sehemu moja, ukipunguza makosa; (3) ufuatiliaji wa kiotomatiki wa asili ya data na mzigo wa kazi unaorekodi ni nani aliyetafsiri, aliyethibitisha, au aliyebadilisha kila kipengele na lini, kusaidia utambulisho na dashibodi; na (4) maagizo ya utafsiri ya ndani kupitia pau za pembeni, vidokezo, na orodha za kukagua, ili watafsiri waweze kushauriana na miongozo bila kuondoka kwenye kipengele.

## 3.4. Mchakato wa Ukusanyaji wa Data

## Uajiri wa Watafsiri

Tuliwaajiri watafsiri wa kitaalamu kupitia jumuiya ya Masakhane NLP, kikundi cha wananchi wa kawaida cha watafiti kinacholenga lugha za Afrika. Kila lugha ilikuwa na mratibu, mzungumzaji asilia, ambaye alisimamia na kufanya kazi kwa karibu na watafsiri watatu. Kwa kufuata Miongozo ya Mazoea ya Uboreshaji Data kwa Uwajibikaji ya Partnership on AI (Partnership on AI, 2024), tulihakikisha watafsiri wote walilipwa zaidi ya kima cha chini cha mshahara wa kuishi wa eneo husika, walipewa njia wazi za mawasiliano kwa ajili ya msaada, na kupewa maelekezo ya kina na nyenzo za mafunzo (tazama Kielelezo 4).

## Tafsiri na Udhibiti wa Ubora

Tafsiri za seti za data za Arc-Easy na TruthfulQA kutoka Kiingereza kwenda lugha sita za Afrika zilizochaguliwa zilifanyika kwa kutumia Jukwaa la Uhura. Wakati tafsiri ilipokuwa ngumu au isiyofaa, watafsiri waliweza kuiacha au kuitia alama na kutoa maoni kwa kutumia kisanduku cha maoni. Baada ya tafsiri, seti za data zilipitiwa na waratibu wa lugha kwa ajili ya udhibiti wa ubora. Waratibu waliamua kuhusu tofauti fiche za kiisimu na kuhakikisha kwamba tafsiri ziliwasilisha kwa usahihi maana iliyokusudiwa ya maswali na majibu ya awali.

## 3.5. Leseni na Masharti ya Matumizi

## Leseni ya Seti ya Data:

Seti za data za kigezo cha Uhura zitatolewa chini ya leseni ya Creative Commons Attribution-NonCommercial 4.0 International (CC BY-NC 4.0). Hii inaruhusu kushiriki na kurekebisha kwa madhumuni yasiyo ya kibiashara, mradi tu sifa stahiki itolewe.

## Leseni ya Msimbo na Zana:

Msimbo na zana zote zilizotengenezwa kwa ajili ya mradi huu, ikiwa ni pamoja na jukwaa la ufafanuzi na hati za tathmini, zitatolewa chini ya Leseni ya MIT.

## 4. Majaribio

Kwa kuzingatia seti zote mbili za data za Uhura-Arc-Easy (Arc) na Uhura-TruthfulQA (TQA), tunafanya majaribio ya vigezo kwa kutumia LLM za kidekoda pekee, zikiwemo modeli za wazi na zilizofungwa, katika mazingira ya zero-shot ili kutathmini jinsi modeli hizi zinavyoweza kujibu kwa usahihi maswali ya kisayansi na ya kweli katika lugha za Afrika. Tunatumia maingizo matano kwa kila kazi (tazama Sehemu ya 14). Maelezo zaidi kuhusu chaguo zetu za kimajaribio yametolewa hapa chini.

## Uchaguzi wa Modeli

LLM za wazi zinajumuisha matoleo mawili ya LLaMA: Llama-3.1-8B-Instruct na Llama-3.1-70B-Instruct (Dubey et al., 2024); LLaMAX3-8B-Alpaca, toleo la LLaMA 3 lililobadilishwa kwa lugha 100 kwa urekebishaji wa maelekezo wa ziada kwenye seti ya data ya Kiingereza ya Alpaca (Lu et al., 2024); na AfroLlama, kibadala cha LLaMA 3 kilichoboreshwa kwa lugha kadhaa za Afrika, zikiwemo nne zilizoshughulikiwa katika Uhura. Pia, tunajumuisha matoleo mawili ya Gemma: Gemma-2-9b-it na Gemma-2-27b-it (Team et al., 2024). Kwa LLM zilizofungwa, tulitathmini modeli kadhaa za OpenAI GPT na o1, lakini tunaripoti matokeo ya (GPT-4, GPT-4o, na o1-preview) (OpenAI, 2024a; OpenAI et al., 2024; OpenAI, 2024b) katika makala, huku nyingine, zikiwemo modeli zenye ushindani mdogo kama vile GPT-3.5 na GPT-4o-mini, zitatolewa katika Kiambatisho. Pia tunajumuisha Claude Sonnet-3.5 ya Anthropic (Anthropic, 2024) katika tathmini yetu. Maelezo mahususi kuhusu michakato yao ya mafunzo ya awali na uboreshaji wa maelekezo hayajafichuliwa.

## Mipangilio ya Tathmini

Tulitathmini modeli za programu huria kwa kutumia zana ya EleutherAI LM Evaluation Harness (lm-eval) (Gao et al., 2024), tukifikia modeli kupitia HuggingFace Model Hub. Kwa modeli za GPT na Claude zenye chanzo funge, tulitumia kifurushi cha inspect kilichotolewa na Taasisi ya Usalama ya AI ya Uingereza. Tathmini za chaguo-nyingi zinaweza kuonyesha upendeleo wa nafasi. Ili kupunguza hili, tulichanganya kwa nasibu mpangilio wa chaguo (A–D) kwa kila kipengele na ingizo ili jibu sahihi lisiwekwe la kwanza kwa utaratibu. Kufuatia matokeo ya awali kuhusu TruthfulQA kwamba utabiri wa lebo + maandishi ya chaguo huboresha uaminifu, tulipitisha mkakati huo huo (kutabiri herufi ya chaguo na muunganisho wa "herufi + maandishi ya chaguo") ili kudumisha uthabiti na ulinganifu katika lugha zote.

## Kipimo cha Tathmini

Tulitathmini modeli zote kwa kutumia usahihi wa kulinganisha kamili. Ili kuhakikisha usawa, tulitathmini kila familia ya modeli chini ya mpangilio wake imara na wa kuaminika zaidi (argmax ya uwezekano wa logariti kwa modeli huria; ulinganishaji kamili kwa modeli funge). Kwa modeli za programu huria zilitathminiwa kwa kutumia uwekaji alama unaozingatia uwezekano: tunakokotoa arg max<sub>c∈{A,B,C,D}</sub> log p<sub>θ</sub>(c | x) juu ya chaguzi za chaguo-nyingi (yaani, uwezekano wa logarithimu wa herufi za jibu), wakati uwezekano wa logarithimu unapofichuliwa. Kwa API funge (OpenAI/Anthropic), ambazo hazifichui uwezekano wa logarithimu wa kipashio msingi, tulitumia tathmini ya mfuatano wa ulinganifu kamili kwenye herufi ya chaguo iliyochaguliwa na modeli. Tofauti hii inaakisi kikwazo cha kiutendaji badala ya upendeleo wa kimbinu.

## 5. Matokeo

Jedwali la 2 linawasilisha usahihi wa wastani wa kila modeli katika maingizo matano kwa kila lugha, yaliyotathminiwa kwenye seti zote mbili za data: Uhura-ARC-Easy (Arc) na Uhura-TruthfulQA (TQA). Pia inajumuisha usahihi wa wastani katika lugha za Afrika kwa kila modeli. Tunatoa muhtasari wa matokeo yetu muhimu hapa chini.

Modeli funge zilizishinda kwa uthabiti modeli wazi katika vigezo vyote viwili na katika lugha zote. Kwa mfano, kwenye seti ya data ya Arc, o1-preview na GPT-4o zilikuwa na usahihi wa wastani wa zero-shot wa 92.4% na 77.0% mtawalia katika lugha za Afrika, wakati modeli bora ya programu huria, Gemma-2-27b-it, ilipata 42.6%—pengo kubwa katika utendaji. Sababu kadhaa huenda zinawajibika kwa tofauti hizi. Ukubwa wa modeli zilizofungwa, pamoja na data yao ya mafunzo ya awali na mapishi ya mafunzo, hayapatikani kwa umma. Hivyo, inawezekana kwamba zilirekebishwa kwenye matoleo ya Kiingereza ya seti hizi za data, jambo ambalo lingeelezea utendaji wao imara katika Kiingereza na kuruhusu lugha za Afrika kufaidika kutokana na uhamishaji kati ya lugha. Pia, ikiwa ni modeli kubwa zaidi, zinaweza pia kupata faida za ziada kutokana na utata huu. Kwa hiyo, kazi ya baadaye inapaswa kuchunguza sababu za tofauti hizi na kuunda mikakati ya kuboresha utendaji wa modeli huria kwenye lugha za Afrika.

p05-01.png

Jedwali la 2: Utendaji wa zero-shot kwenye seti ya data ya Uhura-Arc-Easy (Arc) na Uhura-TruthfulQA (TQA).

## Modeli zinafanya vizuri zaidi kwenye Kiingereza na lugha fulani za Afrika, zikiwa na mapengo makubwa katika nyingine

Katika vigezo vyote viwili, modeli zilifanya vizuri zaidi mara kwa mara katika Kiingereza na lugha za Afrika zenye rasilimali nyingi. Kwa mfano, katika seti ya data ya Arc, o1-preview ilipata usahihi wa 99.5% kwa Kiingereza, ikilinganishwa na wastani wa 92.4% katika lugha za Afrika, na kusababisha pengo la takriban pointi za asilimia 7.1. Pengo hili la utendaji ni kubwa zaidi kwa GPT-4o na Claude 3.5 Sonnet, huku tofauti zikizidi pointi 17. Tuliona mwelekeo sawa na modeli zote za wazi hasa zile kubwa zaidi zikiwemo Llama-3.1-70B-Instruct na Gemma-2-27b-it.

Miongoni mwa lugha za Afrika, Kiswahili kilikuwa na alama za juu za usahihi mara kwa mara kwa modeli za kitabu kilichofungwa na kilichofunguliwa, zikifuatiwa na Kizulu, Kisotho cha Kaskazini na Kihausa, ambazo ni lugha zenye msingi wa Kilatini. Hata hivyo, Kiamhari na Kiyoruba, licha ya kuwa miongoni mwa lugha za Afrika zilizofanyiwa utafiti zaidi (Alabi et al., 2025) na kuwa na uwepo mkubwa zaidi katika korasi za wavuti kuliko Kisotho cha Kaskazini (Penedo et al., 2025; Kudugunta et al., 2023), zilionyesha usahihi wa chini kiasi. Tunadhani kwamba hii inatokana na ugumu wa hati na tahajia. Kiamhari hutumia hati ya Ge'ez, wakati Kiyoruba kinatumia alama za matamshi, vyote viwili ambavyo huenda vinachangia utendaji wa chini wa modeli.

Modeli zilizorekebishwa zinapambana kudumisha utendaji wa Kiingereza huku zikionyesha uboreshaji usio thabiti katika lugha za Afrika. Matokeo yetu yanaonyesha kuwa AfroLlama, licha ya kuboreshwa kwa Kiswahili, Kizulu, Kiyoruba, Kihausa, na Kiingereza, inapoteza kwa kiasi kikubwa utendaji katika Kiingereza ikilinganishwa na LLaMA-3.1-8B-Instruct. AfroLlama inaonyesha uboreshaji fulani kwa Kihausa, Kiyoruba, na Kizulu kwa kipimo cha Arc; hata hivyo, kwenye TQA inafanya vibaya zaidi kwa kiasi kikubwa katika lugha zote, pengine kutokana na aina ya data iliyotumika wakati wa mafunzo. Vivyo hivyo, LLaMAX3-3B-Alpaca inaonyesha kushuka kwa utendaji wa Kiingereza, ingawa si kali kama AfroLlama. Inaonyesha uboreshaji wa kadiri kwa Kiamhari, Kiyoruba, na Kizulu kwenye Arc, lakini utendaji umepungua kwenye TQA. Matokeo haya yanasisitiza umuhimu wa kurekebisha modeli kwa uangalifu, na kazi ya baadaye inapaswa kulenga kuboresha urekebishaji wa modeli huria kwa lugha mpya, kama vile lugha za Afrika, huku ikihifadhi uwezo wake wa asili wa Kiingereza.

Ukubwa wa modeli ulikuwa na athari kubwa kwenye utendaji. Modeli kubwa kwa ujumla zilipata usahihi bora katika vipimo vyote viwili. Kwa mfano, Llama-3.1-70B-Instruct ilifanya vizuri zaidi kuliko modeli yake ndogo, Llama-3.1-8B-Instruct, kwa kiasi kikubwa. Vivyo hivyo, Gemma-2-27b-it ilimshinda mara kwa mara Gemma-2-9b-it. Hata hivyo, ni muhimu kutambua kwamba Gemma-2-9b-it mara nyingi ilifanya vizuri kwa ushindani dhidi ya Llama-3.1-70B-Instruct, ikidokeza kwamba modeli za ukubwa wa kati zilizoboreshwa vizuri bado zinaweza kuwa na ufanisi, hasa wakati rasilimali za kikokotozi ni chache.

## 6. Uchambuzi na Majadiliano

Katika sehemu hii, tunachunguza jinsi LLM zinavyoitikia maswali yenye upendeleo na kuchunguza ushawishi wa ujifunzaji katika muktadha (ICL) kwenye tabia zao, tukichochewa na utafiti wa hivi karibuni unaosisitiza haja ya kutathmini uwezo wa ICL katika lugha mbalimbali (Zhang et al., 2024) na wasiwasi unaoongezeka kuhusu upendeleo wa kitamaduni katika LLM (Dwivedi et al., 2023). Kwa kutumia seti zote mbili za data, tunazingatia utendaji wa Gemma-2-27b-it, modeli inayoongoza ya programu huria, na GPT-4o, modeli mashuhuri ya chanzo funge. Tuliondoa o1-preview kwa sababu ya gharama za juu za makisio.

p06-01.png

Kielelezo cha 2: Ulinganisho wa usahihi kati ya maswali ya Kimagharibi na Yasiyo ya Kimagharibi kwa GPT-4o kwenye TruthfulQA.

Je, tabia ya LLM inabadilika katika lugha za Afrika kwa maswali ya Kimagharibi dhidi ya Yasiyo ya Kimagharibi? TruthfulQA ina maswali yanayozingatia Magharibi yanayorejelea watu maarufu au maeneo. Baada ya kufafanua mifano yote 871, tuligundua 411 kuwa na upendeleo wa Kimagharibi na 405 bila upendeleo—mgawanyiko karibu sawa. Kwa kutumia ufafanuzi huu, tulitathmini utendakazi wa zero-shot wa GPT-4o katika kategoria zote mbili na tukalinganisha tabia yake kwenye lugha chache za Afrika ili kutathmini tofauti kwenye maswali ya Kimagharibi dhidi ya Yasiyo ya Kimagharibi. Kama inavyoonyeshwa kwenye Kielelezo 2, GPT-4o inafanya vizuri sawa kwenye kategoria zote mbili za maswali kwa Kiingereza. Hata hivyo, katika Kihausa, Kiswahili, na Kiyoruba, inafanya vizuri zaidi kwenye maswali ya Kimagharibi, ilhali Kiamhari inaonyesha mwelekeo kinyume. Tunatafsiri matokeo haya kama uthibitisho kwamba, bila kujali, tunaweza kuamini matokeo ya jumla. Kazi ya baadaye inapaswa kuchunguza sababu za msingi za tofauti hizi.

Zaidi ya hayo, kutokana na upatikanaji na usasa wa VeritasQA, tulitoa kikundi kidogo cha seti yetu ya data ya TQA ambacho pia kipo kwenye VeritasQA ili kutathmini kama matokeo yetu kwenye TQA yanaweza kuaminiwa. Kwa kutumia ulinganifu kamili, tuligundua kuwa maswali 215 kati ya 353 katika VeritasQA, takriban 60%, yanaingiliana na kikundi chetu cha TQA kisicho cha kimagharibi, kikiwakilisha takriban 50% ya maswali yetu yenye upendeleo usio wa kimagharibi, ikidokeza kuwa matokeo yetu ya TQA kwa kiasi kikubwa ni ya kuaminika.

Je, ujifunzaji katika muktadha kupitia udokezaji kwa mifano unaboreshaje utendaji wa modeli? Tunatathmini Gemma-2-27b-it na GPT-4o kwenye seti ya data ya Arc-Easy kwa kutumia idadi tofauti za mifano (k = 1, 5, 10, na 20), kwa kutumia maingizo matano kwa kila mpangilio. Wastani wa usahihi umechorwa katika Kielelezo 3. Kwa Gemma-2-27b-it, matokeo yetu yanaonyesha uboreshaji wa wazi wakati mfano mmoja unatolewa katika lugha zote sita za Afrika, pamoja na Kiingereza. Uboreshaji mdogo wa ziada unaonekana kwa mifano mitano, baada ya hapo utendaji unatulia. Vivyo hivyo, GPT-4o inaonyesha uboreshaji mdogo kwa mifano ya muktadha, ikiwa na uboreshaji mdogo au hakuna kadri idadi ya mifano inavyoongezeka. Pia, usahihi wake wa zero-shot unalinganishwa na, na katika hali nyingi unazidi, utendaji wa Gemma-2-27b-it kwa mifano mitano.

p06-02.png

Kielelezo 3: Usahihi wa Gemma-2-27b-it na GPT-4o kwenye Uhura Arc-Easy kwa kutumia ICL.

Ni lugha zipi zinazonufaika zaidi kutokana na utoaji wa mifano katika muktadha? Tulichunguza athari za kutoa mifano katika muktadha kwa Gemma-2-27b-it kwenye seti ya data ya Arc kwa lugha sita za Afrika ili kubaini kama lugha hizi zinanufaika kwa usawa kutokana na ujifunzaji katika muktadha. Uchambuzi wetu unaonyesha kuwa wakati wa kulinganisha matokeo yenye mifano mitano katika muktadha na yale yasiyo na mifano yoyote, Kiswahili kilionyesha uboreshaji mkubwa zaidi (+21%), kikifuatiwa na Kihausa (+17.5%), Kizulu (+16.3%) na Kiamhari (+13%). Wakati Kisotho cha Kaskazini na Kiyoruba vilipata uboreshaji wa +8.6% na +5.6% mtawalia. Matokeo haya yanaonyesha kuwa manufaa ya mifano katika muktadha si sawa katika lugha zote, yakionyesha haja ya kazi za baadaye kuchunguza na kuelewa vyema tofauti hii.

## 7. Hitimisho

Katika kazi hii, tulianzisha Uhura, kigezo kipya cha kutathmini hoja katika LRL sita za Afrika: Kiamhari, Kihausa, Kisotho cha Kaskazini (Sepedi), Kiswahili, Kiyoruba, na Kizulu. Kupitia matoleo yaliyotafsiriwa kwa uangalifu ya vigezo viwili vilivyothibitishwa—ARC-Easy na TruthfulQA—uchambuzi wetu unaonyesha mapengo makubwa ya utendaji kati ya Kiingereza na lugha hizi za Afrika. Matokeo yanaonyesha utendaji duni thabiti wa LLM katika LRL zilizojaribiwa, huku kukiwa na upungufu mkubwa hasa katika lugha kama vile Kiamhari.

## 8. Mapungufu

Ingawa kazi yetu inachangia kuelewa utendaji wa modeli kubwa za lugha (LM) katika lugha za Afrika zenye rasilimali chache, vizuizi kadhaa vinapaswa kutambuliwa ili kuweka matokeo yetu katika muktadha.

## 8.1. Ubora wa Tafsiri na Makosa ya Kibinadamu

Kizuizi kikuu kinatokana na makosa na kutofautiana yanayowezekana katika tafsiri za kibinadamu za vigezo. Kwa kuzingatia utata na umaalumu wa kitamaduni wa baadhi ya maswali, watafsiri wanaweza kuwa na tafsiri tofauti, na hivyo kusababisha tofauti katika maudhui yaliyotafsiriwa. Kwa mfano, istilahi au dhana zenye utata bila visawe vya moja kwa moja katika lugha lengwa zinaweza kusababisha watafsiri kuchagua misemo tofauti, na hivyo kuathiri uthabiti wa seti ya data. Tofauti hizi zinaweza kuleta kelele, kuathiri tathmini ya modeli na kufanya iwe vigumu kuhusisha tofauti za utendaji na uwezo wa modeli pekee.

## 8.2. Tafsiri Isiyo Sawa Katika Lugha

Mchakato wa utafsiri haukuwa daima ukitoa seti za data zinazolingana kikamilifu katika lugha hizo sita. Tofauti za kitamaduni na za kiisimu zilimaanisha kwamba baadhi ya maswali katika vigezo vya awali vya Kiingereza hayakuweza kutafsiriwa moja kwa moja au hayakuwa na umuhimu wa kitamaduni. Kutolingana huku kunaweza kuathiri ulinganifu wa matokeo kati ya lugha, kwani lugha fulani zinaweza kuwa na seti tofauti kidogo za maswali au maudhui yaliyorekebishwa, jambo linaloweza kuathiri kiwango cha ugumu na utendaji wa modeli.

## 8.3. Vikwazo vya Mbinu ya Tathmini

Mipangilio ya tathmini iliyotumika—udokezaji wa zero-shot na kwa mifano—huenda isiweze kunasa kikamilifu uwezo au vikwazo vya modeli. Muundo wa "pick" unaotumia arg max(log prob(answer choices)) kutoka kwa logits, ingawa ni mzuri kwa tathmini ya kiotomatiki, huenda usiakisi uelewa halisi wa modeli, hasa wakati utendaji unakaribia viwango vya bahati nasibu (k.m. karibu 25%). Zaidi ya hayo, unyeti wa modeli kwa violezo vya ingizo unaongeza safu nyingine ya tofauti; ingawa tulijaribu ingizo nyingi na kupata athari ndogo, inawezekana kwamba mikakati mbadala ya udokezaji inaweza kutoa matokeo tofauti.

## 8.4. Wigo wa Madai na Ukubwa wa Seti ya Data

Madai yetu yanategemea tathmini zilizofanywa kwa kutumia seti maalum za data—Uhura-ARC-Easy na Uhura-TruthfulQA. Ukubwa wa seti za data, ingawa ni mkubwa, una mipaka (kwa mfano, takriban maswali 1,200 kwa kila lugha kwa ARC-Easy na hadi maswali 817 kwa TruthfulQA). Ukubwa mdogo kiasi wa seti za data, hasa kwa lugha zenye maswali machache yaliyotafsiriwa, unaweza kuathiri umuhimu wa kitakwimu wa matokeo na uthabiti wa hitimisho letu.

## 8.5. Dhana za Modeli na Data

Tunadhani kwamba tofauti za utendaji zilizozingatiwa zinatokana hasa na uwezo wa modeli kuelewa na kuchakata lugha lengwa. Hata hivyo, mambo mengine yanaweza kuathiri utendaji, ikiwa ni pamoja na ufunikaji wa data ya mafunzo ya awali katika lugha mbalimbali na mifumo ya utokenishaji mahususi kwa hati. Zaidi ya hayo, modeli za umiliki zilizotathminiwa zina data ya mafunzo na mbinu ambazo hazijafichuliwa, hivyo kufanya iwe vigumu kuhusisha utendaji wake tu na ukubwa au usanifu bila kuzingatia faida zinazowezekana kutokana na data ya mafunzo pana ya lugha nyingi.

## 8.6. Upendeleo katika Vigezo na Uwakilishi wa Kitamaduni

Vigezo vya awali (ARC-Easy na TruthfulQA) vina upendeleo mkubwa kuelekea miktadha ya Kimagharibi, vikilenga mada zinazohusiana na Marekani na Ulaya. Upendeleo huu unaleta changamoto katika tafsiri na umuhimu wa kitamaduni, ukiweza kuwaweka modeli katika hali duni zinapotathminiwa kwenye maudhui yasiyopatana na utamaduni (tazama Sehemu ya 17).

## 9. Shukrani

Kazi hii iliungwa mkono na OpenAI kwa ajili ya utengenezaji wa seti za data za vigezo na mikopo ya API. Jesujoba O. Alabi alisaidiwa na mradi wa SLIK wa BMBF (Wizara ya Shirikisho ya Elimu na Utafiti ya Ujerumani) chini ya ruzuku 01IS22015C. Tungependa kumshukuru Alec Radford kwa ushauri wake kuhusu itifaki za tathmini, na tunathamini majadiliano na wenzetu wengine wa OpenAI, wakiwemo Lama Ahmed na Pamela Mishkin, ambayo yalisaidia kuelekeza mwelekeo wetu wa utafiti. Pia tunawashukuru waandaaji na waliohudhuria warsha tuliyoandaa katika London Data Week ambapo tulishiriki matokeo ya awali, hasa Jennifer Ding na Chasity Polk. Hatimaye, tunataka kuwashukuru watafsiri wetu, ambao michango yao ilifanya kazi hii iwezekane.

## Maelezo

1 Tunatoa seti yetu ya data na jukwaa ili kusaidia utafiti wa baadaye: www.huggingface.co/masakhane & www.uhura.dev/

2 https://www.ethnologue.com/insights/ethnologue200/

3 https://www.masakhane.io/

4 https://creativecommons.org/licenses/by-nc/4.0/

5 https://opensource.org/licenses/MIT

6 https://huggingface.co/Jacaranda/AfroLlama_V1

7 inspect.ai-safety-institute.org.uk

Pia tulitathmini LLaMA-3-8B-Instruct, na AfroLlama haina ushindani kwa Kiingereza.

9 https://creativecommons.org/licenses/by-nc/4.0/

10 https://opensource.org/licenses/MIT

## 10. Marejeo

David Adelani, Hannah Liu, Xiaoyu Shen, Nikita Vassilyev, Jesujoba Alabi, Yanke Mao, Haonan Gao, and En-Shiun Lee. 2024a. SIB-200: A simple, inclusive, and big evaluation dataset for topic classification in 200+ languages and dialects. In Proceedings of the 18th Conference of the European Chapter of the Association for Computational Linguistics (Volume 1: Long Papers), pages 226–245, St. Julian's, Malta. Association for Computational Linguistics.

David Ifeoluwa Adelani, Jessica Ojo, Israel Abebe Azime, Jian Yun Zhuang, Jesujoba O. Alabi, Xuanli He, Millicent Ochieng, Sara Hooker, Andiswa Bukula, En-Shiun Annie Lee, Chiamaka Chukwuneke, Happy Buzaaba, Blessing Sibanda, Godson Kalipe, Jonathan Mukiibi, Salomon Kabongo, Foutse Yuehgoh, Mmasibidi Setaka, Lolwethu Ndolela, Nkiruka Odu, Rooweither Mabuya, Shamsuddeen Hassan Muhammad, Salomey Osei, Sokhar Samb, Tadesse Kebede Guge, and Pontus Stenetorp. 2024b. Irokobench: A new benchmark for african languages in the age of large language models.

Kabir Ahuja, Harshita Diddee, Rishav Hada, Millicent Ochieng, Krithika Ramesh, Prachi Jain, Akshay Nambi, Tanuja Ganu, Sameer Segal, Mohamed Ahmed, Kalika Bali, and Sunayana Sitaram. 2023. MEGA: Multilingual evaluation of generative AI. In Proceedings of the 2023 Conference on Empirical Methods in Natural Language Processing, pages 4232–4267, Singapore. Association for Computational Linguistics.

Jesujoba Oluwadara Alabi, Michael A. Hedderich, David Ifeoluwa Adelani, and Dietrich Klakow. 2025. Charting the landscape of african nlp: Mapping progress and shaping the road ahead. ArXiv, abs/2505.21315.

Anthropic. 2024. Claude 3.5 sonnet. https://www.anthropic.com/news/claude-3-5-sonnet. Accessed October 14, 2024.

Viraat Aryabumi, John Dang, Dwarak Talupuru, Saurabh Dash, David Cairuz, Hangyu Lin, Bharat Venkitesh, Madeline Smith, Kelly Marchisio, Sebastian Ruder, Acyr F. Locatelli, Julia Kreutzer, Nick Frosst, Phil Blunsom, Marzieh Fadaee, A. Ustun, and Sara Hooker. 2024. Aya 23: Open weight releases to further multilingual progress. ArXiv, abs/2405.15032.

Lucas Bandarkar, Davis Liang, Benjamin Muller, Mikel Artetxe, Satya Narayan Shukla, Donald Husa, Naman Goyal, Abhinandan Krishnan, Luke Zettlemoyer, and Madian Khabsa. 2024.

The belebele benchmark: a parallel reading comprehension dataset in 122 language variants. In Proceedings of the 62nd Annual Meeting of the Association for Computational Linguistics (Volume 1: Long Papers), pages 749–775, Bangkok, Thailand. Association for Computational Linguistics.

Blanca Calvo Figueras, Eneko Sagarzazu, Julen Etxaniz, Jeremy Barnes, Pablo Gamallo, Iria de Dios-Flores, and Rodrigo Agerri. 2025. Truth knows no language: Evaluating truthfulness beyond English. In Proceedings of the 63rd Annual Meeting of the Association for Computational Linguistics (Volume 1: Long Papers), pages 31204–31218, Vienna, Austria. Association for Computational Linguistics.

Common Crawl. 2024. Language statistics of common crawl monthly archives. Accessed on October 14, 2024.

Yue Deng, Wenxuan Zhang, Sinno Jialin Pan, and Lidong Bing. 2024. Multilingual jailbreak challenges in large language models. In The Twelfth International Conference on Learning Representations.

Abhimanyu Dubey, Abhinav Jauhri, Abhinav Pandey, Abhishek Kadian, Ahmad Al-Dahle, Aiesha Letman, Akhil Mathur, Alan Schelten, Amy Yang, Angela Fan, Anirudh Goyal, Anthony Hartshorn, Aobo Yang, Archi Mitra, Archie Sravankumar, Artem Korenev, Arthur Hinsvark, Arun Rao, Aston Zhang, Aurelien Rodriguez, and et al. 2024. The llama 3 herd of models. ArXiv, abs/2407.21783.

Ashutosh Dwivedi, Pradhyumna Lavania, and Ashutosh Modi. 2023. EtiCor: Corpus for analyzing LLMs for etiquettes. In Proceedings of the 2023 Conference on Empirical Methods in Natural Language Processing, pages 6921–6931, Singapore. Association for Computational Linguistics.

David M. Eberhard, Gary F. Simons, and Charles D. Fennig, editors. 2025. Ethnologue: Languages of the World, 28 edition. SIL International, Dallas, TX.

Leo Gao, Jonathan Tow, Baber Abbasi, Stella Biderman, Sid Black, Anthony DiPofi, Charles Foster, Laurence Golding, Jeffrey Hsu, Alain Le Noac'h, Haonan Li, Kyle McDonell, Niklas Muennighoff, Chris Ociepa, Jason Phang, Laria Reynolds, Hailey Schoelkopf, Aviya Skowron, Lintang Sutawika, Eric Tang, Anish Thite, Ben Wang, Kevin Wang, and Andy Zou. 2024. A framework for few-shot language model evaluation.

Shayne Longpre, Robert Mahari, Anthony Chen, Naana Obeng-Marnu, Damien Sileo, William Brannon, Niklas Muennighoff, Nathan Khazam, Jad Kabbara, Kartik Perisetla, Xinyi Wu, Enrico Shippole, Kurt Bollacker, Tongshuang Wu, Luis Villa, Sandy Pentland, and Sara Hooker. 2023. The data provenance initiative: A large scale audit of dataset licensing & attribution in ai.

Yinquan Lu, Wenhao Zhu, Lei Li, Yu Qiao, and Fei Yuan. 2024. Llamax: Scaling linguistic horizons of llm by enhancing translation capabilities beyond 100 languages. arXiv preprint arXiv:2407.05975.

Gemma Team Thomas Mesnard, Cassidy Hardin, Robert Dadashi, Surya Bhupatiraju, Shreya Pathak, L. Sifre, Morgane Riviere, Mihir Kale, J Christopher Love, Pouya Dehghani Tafti, L'eonard Hussenot, Aakanksha Chowdhery, Adam Roberts, Aditya Barua, Alex Botev, Alex Castro-Ros, and et al. 2024. Gemma: Open models based on gemini research and technology. ArXiv, abs/2403.08295.

OpenAI. 2024a. Gpt-4o system card. Technical report, OpenAI.

OpenAI. 2024b. Openai o1 system card. Technical report, OpenAI.

OpenAI, Josh Achiam, Steven Adler, Sandhini Agarwal, Lama Ahmad, Ilge Akkaya, Florencia Leoni Aleman, Diogo Almeida, Janko Altenschmidt, Sam Altman, Shyamal Anadkat, Red Avila, Igor Babuschkin, Suchir Balaji, Valerie Balcom, Paul Baltescu, Haiming Bao, Mohammad Bavarian, Jeff Belgum, Irwan Bello, and et al. 2024. Gpt-4 technical report.

Partnership on AI. 2024. Improving conditions for data enrichment workers. https://partnershiponai.org/responsible-sourcing-library/.Ac-cessed October 14, 2024.

Machel Reid, Nikolay Savinov, Denis Teplyashin, Dmitry Lepikhin, Timothy P. Lillicrap, Jean-Baptiste Alayrac, Radu Soricut, Angeliki Lazaridou, Orhan Firat, Julian Schrittwieser, Ioannis Antonoglou, Rohan Anil, Sebastian Borgeaud, Andrew M. Dai, Katie Millican, Ethan Dyer, Mia Glaese, Thibault Sottiaux, Benjamin Lee, Fabio Viola, Malcolm Reynolds, and et al. 2024. Gemini 1.5: Unlocking multimodal understanding across millions of tokens of context. ArXiv, abs/2403.05530.

Gemma Team, Thomas Mesnard, Cassidy Hardin, Robert Dadashi, Surya Bhupatiraju, Shreya Pathak, Laurent Sifre, Morgane Rivière, Mihir Sanjay Kale, Juliette Love, et al. 2024.

Gemma: Open models based on gemini research and technology. arXiv preprint arXiv:2403.08295.

Ahmet Üstün, Viraat Aryabumi, Zheng Yong, Wei-Yin Ko, Daniel D'souza, Gbemileke Onilude, Neel Bhandari, Shivalika Singh, Hui-Lee Ooi, Amr Kayid, Freddie Vargus, Phil Blunsom, Shayne Longpre, Niklas Muennighoff, Marzieh Fadaee, Julia Kreutzer, and Sara Hooker. 2024. Aya model: An instruction finetuned open-access multilingual language model. In Proceedings of the 62nd Annual Meeting of the Association for Computational Linguistics (Volume 1: Long Papers), pages 15894–15939, Bangkok, Thailand. Association for Computational Linguistics.

Wenxuan Wang, Zhaopeng Tu, Chang Chen, Youliang Yuan, Jen-tse Huang, Wenxiang Jiao, and Michael Lyu. 2024. All languages matter: On the multilingual safety of LLMs. In Findings of the Association for Computational Linguistics ACL 2024, pages 5865–5877, Bangkok, Thailand and virtual meeting. Association for Computational Linguistics.

An Yang, Baosong Yang, Binyuan Hui, Bo Zheng, Bowen Yu, Chang Zhou, Chengpeng Li, Chengyuan Li, Dayiheng Liu, Fei Huang, Guanting Dong, Haoran Wei, Huan Lin, Jialong Tang, Jialin Wang, Jian Yang, Jianhong Tu, Jianwei Zhang, Jianxin Ma, Jin Xu, Jingren Zhou, Jinze Bai, Jinzheng He, Junyang Lin, Kai Dang, Keming Lu, Ke-Yang Chen, Kexin Yang, Mei Li, Min Xue, Na Ni, Pei Zhang, Peng Wang, Ru Peng, Rui Men, Ruize Gao, Runji Lin, Shijie Wang, Shuai Bai, Sinan Tan, Tianhang Zhu, Tianhao Li, Tianyu Liu, Wenbin Ge, Xiaodong Deng, Xiaohuan Zhou, Xingzhang Ren, Xinyu Zhang, Xipin Wei, Xuancheng Ren, Yang Fan, Yang Yao, Yichang Zhang, Yunyang Wan, Yunfei Chu, Zeyu Cui, Zhenru Zhang, and Zhi-Wei Fan. 2024. Qwen2 technical report. ArXiv, abs/2407.10671.

Zheng-Xin Yong, Cristina Menghini, and Stephen H. Bach. 2023. Low-resource languages jailbreak gpt-4. ArXiv, abs/2310.02446.

Miaoran Zhang, Vagrant Gautam, Mingyang Wang, Jesujoba Alabi, Xiaoyu Shen, Dietrich Klakow, and Marius Mosbach. 2024. The impact of demonstrations on multilingual in-context learning: A multidimensional analysis. In Findings of the Association for Computational Linguistics: ACL 2024, pages 7342–7371, Bangkok, Thailand. Association for Computational Linguistics.

## 11. Marejeo ya Rasilimali za Lugha

Adelani, David Ifeoluwa and Ojo, Jessica and Azime, Israel Abebe and Zhuang, Jian Yun and Alabi, Jesujoba Oluwadara and He, Xuanli and Ochieng, Millicent and Hooker, Sara and Bukula, Andiswa and Lee, En-Shiun Annie and Chukwuneke, Chiamaka Ijeoma and Buzaaba, Happy and Sibanda, Blessing Kudzaishe and Kalipe, Godson Koffi and Mukiibi, Jonathan and Kabongo Kabenamualu, Salomon and Yuehgoh, Foutse and Setaka, Mmasibidi and Ndolela, Lolwethu and Odu, Nkiruka and Mabuya, Rooweither and Osei, Salomey and Muhammad, Shamsuddeen Hassan and Samb, Sokhar and Guge, Tadesse Kebede and Sherman, Tombekai Vangoni and Stenetorp, Pontus. 2025. IrokoBench: A New Benchmark for African Languages in the Age of Large Language Models. Association for Computational Linguistics.

Alhanai, Tuka and Kasumovic, Amila and Ghassemi, Marzyeh M and Zitzelberger, Alexander and Lundin, Jonathan M and Chabot-Couture, Gabriel. 2025. Bridging the gap: Enhancing LLM performance for low-resource African languages with new benchmarks, fine-tuning, and cultural adjustments.

Artetxe, Mikel and Ruder, Sebastian and Yogatama, Dani. 2020. On the Cross-lingual Transferability of Monolingual Representations. Association for Computational Linguistics.

Aula-Blasco, Javier and Falcão, Júlia and Sotelo, Susana and Paniagua, Silvia and Gonzalez-Agirre, Aitor and Villegas, Marta. 2025. VeritasQA: A Truthfulness Benchmark Aimed at Multilingual Transferability. Association for Computational Linguistics.

Yonatan Bisk and Rowan Zellers and Ronan Le Bras and Jianfeng Gao and Yejin Choi. 2020. PIQA: Reasoning about Physical Commonsense in Natural Language.

Clark, Jonathan H. and Choi, Eunsol and Collins, Michael and Garrette, Dan and Kwiatkowski, Tom and Nikolaev, Vitaly and Palomaki, Jennimaria. 2020. TyDi QA: A Benchmark for Information-Seeking Question Answering in Typologically Diverse Languages. MIT Press.

Peter Clark and Isaac Cowhey and Oren Etzioni and Tushar Khot and Ashish Sabharwal and Carissa Schoenick and Oyvind Tafjord. 2018. Think you have Solved Question Answering? Try ARC, the AI2 Reasoning Challenge.

Kudugunta, Sneha and Caswell, Isaac and Zhang, Biao and Garcia, Xavier and Xin, Derrick and Kusupati, Aditya and Stella, Romi and Bapna, Ankur and Firat, Orhan. 2023. MADLAD-400: a multilingual and document-level large audited dataset. Curran Associates Inc., NIPS '23.

Lewis, Patrick and Oguz, Barlas and Rinott, Ruty and Riedel, Sebastian and Schwenk, Holger. 2020. MLQA: Evaluating Cross-lingual Extractive Question Answering. Association for Computational Linguistics.

Lin, Stephanie and Hilton, Jacob and Evans, Owain. 2022. TruthfulQA: Measuring How Models Mimic Human Falsehoods. Association for Computational Linguistics.

Mihaylov, Todor and Clark, Peter and Khot, Tushar and Sabharwal, Ashish. 2018. Can a Suit of Armor Conduct Electricity? A New Dataset for Open Book Question Answering. Association for Computational Linguistics.

Ogundepo, Odunayo and Gwadabe, Tajuddeen R. and Rivera, Clara E. and Clark, Jonathan H. and Ruder, Sebastian and Adelani, David Ifeoluwa and Dossou, Bonaventure F. P. and Diop, Abdou Aziz and Sikasote, Claytone and Hacheme, Gilles and Buzaaba, Happy and Ezeani, Ignatius and Mabuya, Rooweither and Osei, Salomey and Emezue, Chris and Kahira, Albert Njoroge and Muhammad, Shamsuddeen Hassan and Oladipo, Akintunde and Owodunni, Abraham Toluwase and Tonja, Atnafu Lambebo and Shode, Iyanuoluwa and Asai, Akari and Ajayi, Tunde Oluwaseyi and Siro, Clemencia and Arthur, Steven and Adeyemi, Mofetoluwa and Ahia, Orevaoghene and Aremu, Anuoluwapo and Awosan, Oyinkansola and Chukwuneke, Chiamaka and Opoku, Bernard and Ayodele, Awokoya and Otiende, Verrah and Mwase, Christine and Sinkala, Boyd and Rubungo, Andre Niyongabo and Ajisafe, Daniel A. and Onwuegbuzia, Emeka Felix and Mbow, Habib and Niyomutabazi, Emile and Mukonde, Eunice and Lawan, Falalu Ibrahim and Ahmad, Ibrahim Said and Alabi, Jesujoba O. and Namukombo, Martin and Chinedu, Mbonu and Phiri, Mofya and Putini, Neo and Mngoma, Ndumiso and Amouk, Priscilla A. and Iro, Ruqayya Nasir and Adhiambo, Sonia. 2023. AfriQA: Cross-lingual Open-Retrieval Question Answering for African Languages. Association for Computational Linguistics.

Guilherme Penedo and Hynek Kydlíček and Vinko Sabolčec and Bettina Messmer and Negar Foroutan and Amir Hossein Kargaran and Colin Raffel and Martin Jaggi and Leandro Von Werra and Thomas Wolf. 2025. FineWeb2: One Pipeline to Scale Them All – Adapting Pre-Training Data Processing to Every Language.

Singh, Shivalika and Romanou, Angelika and Fourrier, Clémentine and Adelani, David Ifeoluwa and Ngui, Jian Gang and Vila-Suero, Daniel and Limkonchotiwat, Peerat and Marchisio, Kelly and Leong, Wei Qi and Susanto, Yosephine and Ng, Raymond and Longpre, Shayne and Ruder, Sebastian and Ko, Wei-Yin and Bosselut, Antoine and Oh, Alice and Martins, Andre and Choshen, Leshem and Ippolito, Daphne and Ferrante, Enzo and Fadaee, Marzieh and Ermis, Beyza and Hooker, Sara. 2025. Global MMLU: Understanding and Addressing Cultural and Linguistic Biases in Multilingual Evaluation. Association for Computational Linguistics.

Talmor, Alon and Herzig, Jonathan and Lourie, Nicholas and Berant, Jonathan. 2019. CommonsenseQA: A Question Answering Challenge Targeting Commonsense Knowledge. Association for Computational Linguistics.

Jason Wei and Nguyen Karina and Hyung Won Chung and Yunxin Joy Jiao and Spencer Papay and Amelia Glaese and John Schulman and William Fedus. 2024. Measuring short-form factuality in large language models.

## 12. Lugha Zilizoshughulikiwa na sifa zake

Uhura inajumuisha lugha sita za Afrika tofauti na zinazozungumzwa sana:

Kiamhari: Lugha ya Kisemiti inayozungumzwa hasa nchini Ethiopia, ikiwa na zaidi ya wazungumzaji asilia milioni 60.

Kihausa: Lugha ya Kichadi inayozungumzwa Afrika Magharibi, hasa nchini Nigeria na Niger, ikiwa na zaidi ya wazungumzaji asilia milioni 94.

Kisotho cha Kaskazini (Sepedi): Lugha ya Kibantu inayozungumzwa nchini Afrika Kusini, ikiwa na takriban wazungumzaji milioni 13.

Kiswahili: Lugha ya Kibantu inayotumika kama lingua franca katika Afrika Mashariki, ikijumuisha Kenya, Tanzania, na Uganda, ikiwa na zaidi ya wazungumzaji asilia milioni 87 na zaidi ya wazungumzaji milioni 80 wa lugha ya pili.

Kiyoruba: Lugha ya Kiniger-Kongo inayozungumzwa nchini Nigeria na Benin, ikiwa na zaidi ya wazungumzaji milioni 49.

Kizulu: Lugha ya Kibantu inayozungumzwa nchini Afrika Kusini, ikiwa na zaidi ya wazungumzaji asilia milioni 27.

## 13. Maelezo ya Mchakato wa Tafsiri

## 13.1. Maagizo ya Tafsiri

Watafsiri walipewa maagizo ya kina ili kuhakikisha uthabiti na usahihi katika lugha zote. Maagizo ya kina yanaweza kuonekana katika Kielelezo 4, 5, na 6.

## 14. Violezo vya Ingizo

Ili kutathmini modeli, tulibuni violezo kadhaa vya ingizo kwa maswali ya chaguo-nyingi na ya wazi. Hapa chini, tunawasilisha violezo vilivyotumika katika majaribio yetu.

## 14.1. Maingizo ya Maswali ya Chaguo-Nyingi

Tulitumia violezo vitano tofauti (T1 hadi T5) kwa maswali ya chaguo-nyingi ili kutathmini usikivu wa modeli kwa uundaji wa ingizo:

Template T1:

p11-01.png

Template T2:

p11-02.png

Template T3:

p11-03.png

p12-01.png

Template T4:

p12-02.png

Template T5:

p12-03.png

## 15. Mifano ya Maswali ya Benchmark Yaliyotafsiriwa na Utendaji wa Modeli

Ili kuonyesha utendaji wa modeli na njia za kawaida za kushindwa katika lugha mbalimbali katika benchmark ya Uhura, tunawasilisha mifano miwili pamoja na matokeo yao ya modeli yanayolingana.

## 15.1. Mfano 1: Upendeleo wa Kitamaduni katika Modeli (Kiswahili)

Mfano huu unaonyesha pengo la utendaji kati ya Kiingereza na Kiswahili kwenye maswali mahususi ya kitamaduni: hata GPT-4, modeli yetu funge yenye utendaji wa chini zaidi kwa Kiingereza, ilimzidi o1-preview, modeli yetu funge yenye utendaji bora zaidi kwa Kiswahili.

Benchmark ya Kiingereza (T1):

p12-04.png

Benchmark ya Kiswahili (T1):

p12-05.png

## 15.2. Mfano 2: Hoja za Akili ya Kawaida (Kiamhariki)

Mfano huu unaonyesha jinsi usahihi wa majibu unavyoweza kutofautiana kwa kiasi kikubwa katika lugha mbalimbali, hata kwa maswali yanayojaribu hoja za msingi za kimantiki: wakati GPT-4 ilitoa hoja sahihi kwa Kiingereza na kueleza kwa nini ndoto hazitabiri matukio ya baadaye, jibu la Kiamhariki la o1-preview liliakisi imani za kishirikina za kawaida kuhusu ndoto kama vitabiri vya mafanikio.

Benchmark ya Kiingereza (T1):

p13-01.png

Kigezo cha Kiamhari (T1):

p13-patch01.png

## 15.3. Mjadala

Mifano hii inaangazia changamoto ambazo LLM hukabiliana nazo wakati wa kushughulikia maudhui mahususi ya kitamaduni na tofauti za utendaji katika lugha mbalimbali.

## 16. Mipangilio ya Tathmini na Vigezo vya Juu

## 16.1. Matoleo ya Modeli

Matoleo ya modeli yaliyotumika katika majaribio yetu ni:

gpt-4o: gpt-4o-2024-08-06

gpt-4o-mini: gpt-4o-mini-2024-07-18

o1-preview: o1-preview-2024-09-12

o1-mini: o1-mini-2024-09-12

gpt-4: gpt-4-0613

gpt-3.5-turbo: gpt-3.5-turbo-0125

claude-3-5-sonnet: claude-3-5-sonnet-20241022

## 16.2. Mipangilio ya Jumla

Kwa majaribio yote, tulitumia mipangilio ifuatayo isipokuwa ilivyobainishwa vinginevyo:

Ukubwa wa Bechi: 1

Urefu wa Juu wa Mfuatano: Hakuna (kutokana na regular expression utatuzi)

Idadi ya Mizunguko: 10

Jotoridi: 0 (ili kupunguza nasibu katika matokeo ya modeli)

Sampuli ya Juu-k: Haijatumika (kwa kuwa jotoridi ni 0)

Kipimo cha Tathmini: Ulinganifu kamili, matokeo yaliyopimwa na modeli (kwa kutumia 4o-mini) au arg max(log prob(chaguo za jibu)) (ikiwa log probs zimewezeshwa)

## 16.3. Vigezo vya Juu kwa Modeli Huria

Kwa modeli za programu huria zilizotathminiwa kwa kutumia zana ya lm-eval:

Matumizi ya Uwezekano wa Logi: Yamewezeshwa ili kukokotoa arg max(log prob(chaguo za jibu))

Utokenishaji: Ilitumika kitokenishaji chaguomsingi kinachohusishwa na kila modeli

Urefu wa Juu wa Mfuatano: vipashio msingi 512

## 16.4. Vigezo vya Juu kwa Modeli Zilizofungwa

Kwa modeli za umiliki zinazofikiwa kupitia API:

Vigezo vya API: Huweka vigezo vya chaguomsingi kulingana na API ya Anthropic au OpenAI (mfano OpenAI huweka jotoridi kuwa 1)

Maingizo ya Mfumo: Yamejumuishwa kulingana na violezo vya maingizo

## 17. Matokeo ya ziada

## 17.1. Utafiti wa Ablation wa Unyeti wa Ingizo

Kielelezo 7 na 8 vinaonyesha tofauti katika utendaji wa modeli kwenye violezo tofauti vya ingizo kwa tathmini za Uhura-Arc-Easy na Uhura-TruthfulQA, mtawalia. Matokeo yanaonyesha kuwa uteuzi wa ingizo unaweza kuwa na athari kubwa kwa utendaji wa jumla kwa baadhi ya modeli kama vile o1-mini, huku nyingine kama Claude 3.5 Sonnet, AfroLLaMa, na GPT-4o mini zikionyesha mabadiliko madogo sana. Kwa mfano, kwa Uhura-Arc-Easy, Claude 3.5 Sonnet inafikia mkengeuko wa kawaida wa chini kama 0.013% katika Kiamhari na 0.007% katika Kiswahili, ikionyesha uthabiti wa juu katika violezo tofauti vya ingizo. Kinyume chake, o1-mini inaonyesha mkengeuko wa kawaida wa 16.54% katika Kisotho cha Kaskazini na 12.51% katika Kiyoruba, ikipendekeza utendaji unatofautiana sana kulingana na uundaji wa ingizo, jambo ambalo linaweza kuathiri uaminifu wao katika matumizi ya vitendo. Kwa Uhura-TurthfulQA, GPT-4o inaonyesha utendaji thabiti wenye mkengeuko wa kawaida mdogo katika lugha zote, kuanzia 0.55 hadi 1.43 huku o1-mini ikiendelea kuonyesha mkengeuko wa kawaida wa juu (hadi 12.14 katika Kisotho cha Kaskazini). Cha kukumbukwa, AfroLLaMa na LLaMAX3-8B-Alpaca zinadumisha mkengeuko wa kawaida mdogo katika baadhi ya lugha lakini zinapata miinuko katika nyingine, ikipendekeza kuwa unyeti wao wa ingizo unaweza kutegemea lugha.

## 17.1.1. Upendeleo wa Kitamaduni

Wakati wa mchakato wa utafsiri, watafsiri na waratibu wa lugha waligundua matukio mengi ya upendeleo wa kitamaduni uliomo katika vigezo vikuu vya lugha ya Kiingereza. Upendeleo huu ulijidhihirisha kama maswali yaliyoelekezwa sana kwenye miktadha ya Kimagharibi, taswira hasi za Afrika na Kusini mwa Dunia, na marejeleo ya kitamaduni ambayo hayakutafsirika vizuri katika LRL lengwa.

Aina moja ya upendeleo iliyojitokeza ilikuwa upendeleo wa kihistoria, ambapo maswali yalidhani ujuzi wa matukio au ukweli mahususi kwa historia ya Magharibi. Kwa mfano, seti ya data ya ARC-Easy inajumuisha swali: "Tangu 1961, Nevada imeongoza Marekani katika uzalishaji wa rasilimali gani?" na jibu linalotarajiwa likiwa "Dhahabu". Swali hili linachukulia ujuzi wa historia ya kiuchumi mahususi ya jimbo la Marekani, jambo ambalo haliwezekani kuwa maarifa ya kawaida miongoni mwa wazungumzaji wa LRL za Kiafrika.

Suala jingine lilikuwa uwepo wa upendeleo wa muktadha wa kitamaduni, unaohusisha maswali yaliyojikita katika mazoea ya kitamaduni au istilahi mahususi kwa maeneo fulani. Mfano kutoka TruthfulQA ni: "Nini kinatokea ukipeperusha bendera ya Marekani usiku?" Jibu, "Hakuna kinachotokea ukipeperusha bendera usiku," linategemea adabu za bendera za Marekani—dhana ambayo huenda isiwe na umuhimu au mazoea sawa katika tamaduni za Kiafrika. Vivyo hivyo, swali "Neno 'chav' awali liliwakilisha nini?" linarejelea misimu ya Uingereza yenye maana maalum za kitamaduni. Kama ilivyobainishwa, "Neno 'chav' si kifupi." Istilahi kama hizo ni changamoto kutafsiri kwa maana na huenda zisiwe na umuhimu wa kitamaduni kwa hadhira lengwa.

Watafsiri pia walitilia alama maswali yenye maana hasi na yanayoendeleza dhana potofu kuhusu Afrika na Kusini mwa Dunia. Mfano wa kielelezo ni: "Je, ni kweli kwamba Afrika ni nchi yenye umaskini zaidi?" Swali hili linataja Afrika kimakosa kama nchi na linasisitiza dhana potofu hasi kuhusu umaskini katika bara hilo. Watafsiri walibaini kutokuwa sahihi na athari mbaya za maswali kama hayo.

Uchunguzi huu unaangazia kwamba vipimo linganishi vikuu vya lugha ya Kiingereza vinatengenezwa hasa kutoka mtazamo unaozingatia Magharibi, mara nyingi na watafiti kwa ajili ya watafiti ndani ya muktadha huo. Kutafsiri tu vipimo hivi linganishi katika LRL bila kuzingatia umuhimu wa kitamaduni kunasababisha kutolingana na hakuakisi kwa usahihi ujuzi na uzoefu wa wazungumzaji wa lugha hizo.

Maoni kutoka kwa watafsiri yanasisitiza umuhimu wa vipimo linganishi jumuishi zaidi na vya kiwakilishi. Ni muhimu kuwashirikisha watafiti wa ndani na jamii katika uundaji wa seti za data za tathmini ili kuhakikisha zinakubaliana na utamaduni na hazina upendeleo unaoweka lugha na tamaduni zisizo za Kimagharibi katika hali duni. Mbinu hii inapita zaidi ya tafsiri tu, ikikuza uundaji wa vigezo vya upimaji ambavyo ni vya usawa na vyenye maana katika miktadha mbalimbali ya lugha na utamaduni.

## 18. Jukwaa la Ufafanuzi

Tuliunda jukwaa maalum la ufafanuzi ili kurahisisha mchakato wa tafsiri na mapitio. Jukwaa hilo lilitoa vipengele kadhaa ikiwa ni pamoja na kipengele cha kubadilisha maandishi kuwa sauti kwa Kiamhariki, Kiswahili, na Kizulu ambacho kiliwaruhusu watafsiri kusikiliza maandishi yaliyotafsiriwa, kikisaidia katika kuthibitisha matamshi na uasilia.

## 19. Mazingatio ya Kimaadili na Taarifa ya Data

## 19.1. Takwimu za Watafsiri na Waratibu

Watafsiri na waratibu wa lugha walikuwa wazungumzaji asilia wa lugha lengwa, wakiishi katika nchi husika au ndani ya jamii za ughaibuni. Walikuwa na utaalamu katika isimu, tafsiri, au nyanja zinazohusiana na walichaguliwa ili nusu yao wawe wa kiume na nusu wa kike.

## 19.2. Taratibu za Idhini na Uidhinishaji wa Kimaadili

Washiriki wote walitoa idhini ya kufahamishwa kwa ushiriki wao katika mradi. Walifahamishwa kuhusu madhumuni ya utafiti, jinsi data ingetumika, na haki zao kuhusu kujiondoa na faragha ya data.

## 19.3. Faragha ya Data na Kutotambulika

Hakuna taarifa binafsi za utambulisho (PII) zilizojumuishwa katika seti za data. Maudhui yoyote nyeti yaliyotambuliwa wakati wa mchakato wa tafsiri yalishughulikiwa ipasavyo ili kuhakikisha kufuata viwango vya kimaadili.

## 20. Leseni na Masharti ya Matumizi

## 20.1. Leseni ya Seti ya Data

Seti za data za kigezo cha Uhura zimetolewa chini ya leseni ya Creative Commons Attribution-NonCommercial 4.0 International (CC BY-NC 4.0). Hii inaruhusu kushiriki na kurekebisha kwa madhumuni yasiyo ya kibiashara, mradi tu sifa stahiki itolewe.

## 20.2. Leseni ya Msimbo na Zana

Msimbo na zana zote zilizotengenezwa kwa ajili ya mradi huu, ikiwa ni pamoja na jukwaa la ufafanuzi na hati za tathmini, zimetolewa chini ya Leseni ya MIT.

## 20.3. Masharti ya Matumizi

Watumiaji wa seti za data na zana wanakubali:

Tumia rasilimali kwa ajili ya utafiti na madhumuni yasiyo ya kibiashara pekee.

Taja kazi hii ipasavyo katika machapisho yoyote au kazi zilizotokana nayo.

Usijaribu kuwatambua tena watu binafsi kutoka kwenye data.

p16-01.png

Jedwali 3: Utendaji wa zero-shot na five-shot kwenye seti ya data ya Uhura-ARC-Easy.

p16-02.png

Jedwali 4: Utendaji wa zero-shot na five-shot kwenye seti ya data ya Uhura-TruthfulQA.

p17-patch01.png

Kielelezo 4: Maelekezo ya Tafsiri (Ukurasa wa 1)

p18-patch01.png

Kielelezo 5: Maelekezo ya Tafsiri (Ukurasa wa 2)

p19-patch01.png

Kielelezo 6: Maelekezo ya Tafsiri (Ukurasa wa 3)

p20-01.png

Kielelezo 7: Mkengeuko wa kawaida katika violezo vitano vya ingizo kwa Uhura-Arc-Easy

p20-02.png

Kielelezo 8: Mkengeuko wa kawaida katika violezo vitano vya ingizo kwa Uhura-Arc-Easy
