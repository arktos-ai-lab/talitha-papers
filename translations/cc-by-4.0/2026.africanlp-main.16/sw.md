> Machine translation (sw) of "Building a Conversational AI Assistant for African Travel Services with LLMs and RAG" by Grace Kevine Ngoufo, Shamsuddeen Hassan Muhammad, Kevin Jeff Fogang Fokoa, https://aclanthology.org/2026.africanlp-main.16/, licensed Creative Commons Attribution 4.0 International (https://creativecommons.org/licenses/by/4.0/). Translation by Ernst van Gassen (Arktos AI Lab), made with open models (fix-deepseek-v4-pro, fix-qwen3.5-397b, glossary, madlad-7b, opus-mt, qwen3.6-27b); checked against the original by automated review, and sentences with errors were replaced by another open-model translation; not reviewed by a human; changes were made.

## Kujenga Msaada wa AI wa Mazungumzo kwa Huduma za Safari za Afrika kwa kutumia LLMs na RAG

Grace Kevine Ngoufo, Shamsuddeen Hassan Muhammad, Kevin Jeff Fogang Fokoa

**Taasisi**  
Grace Kevine Tadaha Ngoufo1  
Shamsuddeen Hassan Muhammad2, Kevin Jeff Fogang Fokoa1  
1AIMS Cameroon, 2Imperial College London  
Correspondence: , 

## Muhtasari

Mashirika ya usafiri katika nchi nyingi za Afrika yanakabiliwa na shinikizo linaloongezeka la kushughulikia idadi kubwa ya maswali ya wateja kwa wafanyakazi wachache au, kwa boti za gumzo zinazotegemea kanuni ambazo hazipo kabisa au zimepitwa na wakati. Ili kukabiliana na changamoto hii, tunatengeneza msaidizi pepe wa mazungumzo unaoendeshwa na Modeli Kubwa ya Lugha (LLM) na kuimarishwa kwa mkondo wa uchakataji wa Uzalishaji Jalizi kwa Upekuzi (RAG). Mfumo unachanganya uwezo wa LLM wa kutoa hoja, upataji wa maarifa mahususi wa kampuni, na ujumuishaji wa API (Application Programming Interface) wa wakati halisi ili kutoa majibu sahihi, yanayozingatia muktadha kupitia WhatsApp, jukwaa la mawasiliano linalotumika zaidi katika eneo hilo. Kiolesura maalum cha wavuti huwawezesha wafanyakazi kupakia na kusasisha nyaraka za ndani, kuhakikisha kwamba msaidizi anabaki sawia na mabadiliko ya taarifa za huduma. Uonyeshaji unaonyesha kuwa suluhisho linalopendekezwa linaongeza kasi ya majibu, kuimarisha uzoefu wa mtumiaji, na kupunguza mzigo wa utendaji.

## 1 Utangulizi

Maendeleo ya haraka ya akili unde duniani kote yamesababisha kuibuka kwa modeli kubwa ya lugha (LLMs), ambazo zinaonyesha uwezo wa kipekee katika uelewa wa lugha asilia, uzalishaji wa maandishi yanayoshikamana, na uendeshaji wa kazi kiotomatiki. Mifano hii inakuwa zana muhimu katika uwanja mbalimbali, ikitoa fursa mpya za uamuzi wa akili na mwingiliano kati ya binadamu na mashine. Hata hivyo, licha ya maendeleo haya ya kimataifa, matumizi ya ufanisi wa teknolojia ya akili bandia (AI) katika nchi nyingi za Afrika bado ni mdogo. Sekta kadhaa zinaendelea kuonyesha kutokuwa na nia ya kuunganisha na kuamini mifumo ya AI, hata ingawa zana kama hizo zinaweza kurahisisha kwa kiasi kikubwa mtiririko wa kazi za uendeshaji na kuchangia ukuaji wa uchumi na mabadiliko ya kidijitali barani (Azaroual, 2024).

Katika miktadha ya Kiafrika, na katika viwango tofauti vya uvumbuzi wa kidijitali na matumizi ya otomatiki, zana za AI zinaonyesha kiwango cha matumizi cha 41%, hasa zikilenga uchanganuzi, utambuzi wa ulaghai na boti za gumzo King et al., 2025. Kutokana na ufikiaji mdogo wa teknolojia za hali ya juu na miundombinu, pamoja na mapengo ya udhibiti na sera kama vile kanuni zilizopitwa na wakati na data isiyotosha King et al., 2025, boti za gumzo hujitahidi kusaidia mazungumzo ya asili na yanayobadilika, mara nyingi zikishindwa kutoa uzoefu wa kuridhisha kwa mtumiaji. Kwa matokeo hayo, utumiaji wao unabaki chini, na mashirika yanakabiliwa na shinikizo linaloongezeka la kushughulikia maombi ya wateja kwa mikono, jambo linalosababisha ucheleweshaji wa huduma na uhasara wa utendaji.

Changamoto hizi zinaonekana hasa katika sekta ya usafiri. Katika utafiti huu, tunalenga wakala wa usafiri unaotoa anuwai ya huduma, ikiwa ni pamoja na uhifadhi wa ndege, usaidizi wa viza, vifurushi vya utalii, kukodisha magari, na mpangilio wa makazi. Kwa sababu ya maswali mengi ya wateja na rasilimali chache za kibinadamu, mara nyingi kampuni hiyo hung'ang'ana kuitikia haraka na kwa usahihi mahitaji ya mteja. Hali hii inaangazia hitaji la msaidizi pepe anayeweza kubadilika na mwenye akili, mwenye uwezo wa kusimamia maswali mbalimbali ya wateja kwa wakati halisi huku akipunguza mzigo wa kazi kwa wafanyakazi wa wakala.

Katika makala hii, tunatatua changamoto hizi kupitia vipengele viwili vikuu vya mfumo. (1) Tunabadilisha boti ya gumzo iliyopo inayotegemea kanuni kuwa msaidizi kamili wa akili bandia wa mazungumzo unaoendeshwa na usanifu wa Uzalishaji Jalizi kwa Upekuzi (RAG), hivyo kuwezesha mfumo kutoa majibu sahihi, yanayozingatia muktadha, na ya kisasa yanayotokana na nyaraka zilizothibitishwa za wakala. (2) Tunaunda jukwaa la wavuti linalobadilika na salama linaloruhusu wafanyakazi wenye ruhusa kupakia na kurekebisha habari (umbo la maandishi au PDF) moja kwa moja katika hifadhidata ya maarifa ya boti ya mazungumzo, kuhakikisha kuwa mfumo unabaki kuwa wa sasa, wa kuaminika, na uliokubaliana na mabadiliko katika sera za safari au huduma zinazotolewa.

Kwa ujumla, kazi hii inatoa maonyesho ya vitendo ya jinsi mifumo ya mazungumzo ya LLM inaweza kuunganishwa kwa ufanisi katika mazingira ya huduma za Afrika, ikitoa msingi kwa upanuzi wa baadaye kama vile msaada wa lugha nyingi na usambazaji katika sekta nyingine.

## 2 Kazi Zinazohusiana

Mawakala wa mazungumzo yamechunguzwa kwa kina katika akili unde, yakipiga hatua kutoka mifumo ya awali inayotegemea kanuni hadi usanifu wa kisasa wa neva na unaoendeshwa na LLM. Mifumo ya mazungumzo ya jadi ilitegemea sheria zilizotengenezwa kwa mikono na mbinu za kujaza nafasi (Weizenbaum, 1966; McTear, 2002), ambazo zilipunguza uwezo wao wa kubadilika na asili. Kujitokeza kwa miundo ya mfuatano-kwa-mfuatano na usanifu unaotegemea transfoma (Vaswani et al., 2017) kuliwezesha majibu yenye ufasaha zaidi, lakini mifumo hii bado ilihitaji seti kubwa za data mahususi kwa kazi na mara nyingi ilitatizika kujumlisha nje ya kikoa chake cha mafunzo.

Maendeleo ya hivi karibuni katika modeli kubwa za lugha (LLMs), kama vile GPT-3 (Brown et al., 2020), PaLM (Chowdhery et al., 1), Llama-2/3 (Touvron et al., 2023) na Mistral (Jiang et al., 2024), yameboresha kwa kiasi kikubwa ubora wa mazungumzo kwa kutumia mafunzo ya awali ya kiwango kikubwa. Miundo hii ina uwezo imara wa bila mifano na kwa mifano michache, ikiwawezesha kusaidia mazungumzo ya kikoa huria na yanayolenga kazi kwa usimamizi mdogo. Hata hivyo, LLMs pia zina uwezekano wa kutoa habari potofu (Maynez et al., 2020) na mara nyingi hutoa habari zisizo sahihi au zisizothibitishika, jambo linalowafanya kuwa na uaminifu mdogo katika nyanja zinazohitaji maarifa sahihi ya ukweli kama vile sheria za safari, mahitaji ya visa, na sera za huduma.

Ili kupunguza halusinesheni, mbinu za uzalishaji jalizi kwa upekuzi (RAG) huchanganya LLMs na vyanzo vya nje vya maarifa (Lewis et al., 2020; Izacard and Grave, 2021). Uboreshaji unaotegemea utafutaji umethibitishwa kuwa na ufanisi kwa kuweka msingi wa matokeo ya mfano, kuboresha usahihi wa ukweli, na kuhakikisha majibu ya kisasa katika maeneo yanayobadilika, ikiwa ni pamoja na huduma kwa wateja na mifuatano ya uchakataji wa utafutaji wa habari.

Ndani ya eneo la utafiti wa Usindikaji wa Lugha Asilia (NLP) Afrika, maendeleo makubwa yamefanyika katika kushughulikia ukosefu wa rasilimali za kidijitali, seti za data, na teknolojia za lugha kwa lugha za Kiafrika. Mipango kama vile Masakhane (Nekoto et al., 2020), mfano wa AfriBERTa (Ogueji et al., 2021), na juhudi za MasakhaNER 2.0 za kuhamisha mafunzo yanayolenga Afrika au utambuzi wa huluki zenye majina (Adelani et al., 2022) zimechangia rasilimali za NLP za lugha nyingi kwa lugha za Afrika zenye rasilimali chache. Hata hivyo, matumizi ya AI ya mazungumzo yaliyoundwa kwa ajili ya viwanda vya huduma barani Afrika bado hayajachunguzwa. Boti za gumzo zilizopo zinazotumika katika mazingira ya Afrika mara nyingi hutegemea miundo inayotegemea kanuni au inayoongozwa na violezo (Marone na Mbengue, 2025), hali inayosababisha mwingiliano usio na unyumbufu na uwezo mdogo wa kupanuka.

Licha ya kuongezeka kwa upatikanaji wa rasilimali za NLP za Afrika, tafiti chache sana zinalenga katika wasaidizi wa mazungumzo ya LLM kwa kazi maalum za viwanda, kama vile mashirika ya usafiri, utalii au msaada wa wateja. Kazi iliyopita juu ya wasaidizi maalum wa kikoa inalenga hasa mifumo ya RAG ya matumizi ya jumla (Gao et al., 2023) au mifumo ya maarifa ya kibiashara, lakini haishughulikii changamoto za kipekee za miundombinu, upatikanaji wa data, au utumiaji zinazokabili masoko ya Afrika.

Kazi yetu inachangia kuziba pengo hili kwa kuonyesha kisa halisi cha matumizi ya usaidizi wa mazungumzo unaoendeshwa na LLM na kujikita kwenye RAG katika muktadha wa wakala wa usafiri barani Afrika. Tofauti na mifumo ya awali iliyotegemea kanuni iliyotumika ndani ya eneo, tunajenga mfumo wenye uwezo wa mazungumzo asilia, upataji taarifa wenye msingi, na usasishaji wa maarifa unaobadilika kupitia jukwaa maalum la wavuti.

## 3 Ujenzi wa Mfumo

Sehemu hii inawasilisha usanifu wa boti ya gumzo pendekezwa, iliyoundwa kuboresha mfumo uliopo kwa mbinu inayobadilika zaidi na inayoweza kupanuka. Mfumo huu unajumuisha LLM kwa mazungumzo asilia na yanayotiririka, mnyororo wa RAG unaotumia hifadhidata ya vekta na modeli ya upachikaji kutoa ushabaha kwa boti kuhusu maarifa maalum ya kampuni, API ya nje (Application Programming Interface) kwa habari za wakati halisi kama vile chaguzi za ndege, na muunganisho wa Meta Webhook kuruhusu mazungumzo kupitia WhatsApp.

## 3.1 Vyanzo vya Data na Hifadhidata ya Maarifa

Ili kuhakikisha utoaji wa taarifa sahihi na ya kuaminika kwa muda mrefu, boti yetu ya gumzo inategemea vyanzo vitatu vya msingi vya data.

Maarifa ya Jumla ya LLM Moja ya vyanzo vya msingi vya taarifa vinavyotumika na boti yetu ya mazungumzo ni maarifa ya jumla yaliyowekwa ndani ya LLM yetu. Modeli kubwa za lugha hufunzwa kwa kutumia korasi kubwa na mbalimbali, ikiwa ni pamoja na hati za wavuti zinazopatikana kwa umma, msimbo, picha, sauti, video, na zaidi; hivyo kuzipa maarifa pana ya dunia, mifumo ya lugha, na uwezo imara wa hoja (Google DeepMind, 2024a). Maarifa haya ya matumizi ya jumla huunda tabaka la msingi la mfumo wetu na huruhusu mfano kutoa majibu yanayolingana na yanayohusiana na muktadha hata wakati habari maalum za uwanja hazipatikani nje.

p03-01.png

Picha 1: Kiolesura cha Kuingia cha Awali: Msimamizi anaingia kwenye mfumo kwa kuingiza taarifa za uthibitisho, ikiwa ni pamoja na jina la mtumiaji na neno siri, ili kuingia kwa usalama na kudhibiti utendaji wa mfumo.

Katika utafiti huu, tunatumia Gemini-2.5-flash, inayopatikana kupitia API yake rasmi, kama LLM kuu inayowezesha boti ya gumzo. Gemini-2.5-flash ni sehemu ya familia ya Gemini, iliyoundwa na Google Deep-mind. Imebuniwa kwa ajili ya makisio bora na ya wakati halisi, ikifanya ifae vyema kwa matumizi ya mwingiliano kama vile boti za gumzo (Google DeepMind, 2024b). Matumizi ya langchain community huipatia mfumo kumbukumbu ya ndani ambayo husaidia kuhifadhi historia ya mazungumzo kwa kila mtumiaji (Community, 2023).

Ili kurekebisha ujuzi wa jumla wa LLM kwa muktadha mahususi wa programu yetu, yaani, kikoa cha kampuni, data za ndani, na mahitaji ya mtumiaji, sisi hutegemea uhandisi vidokezo. Uhandisi vidokezo hutumia maelekezo yaliyobuniwa kwa uangalifu, violezo vya muktadha, na uundaji wa maswali ili kuongoza LLM kuelekea kuzalisha matokeo yanayolingana na kikoa na mtindo unaotakiwa. Njia hii imechunguzwa sana na imeonyeshwa kuboresha kwa kiasi kikubwa utendaji wa LLMs katika kazi nyingi bila kubadilisha uzito wao wa ndani (Li et al., 2023).

API ya nje (Application Programming Interface) API ni seti ya sheria na maelezo ambayo inaruhusu mifumo tofauti ya programu kuwasiliana na kubadilishana data na utendaji (Postman, 2024). Katika kazi yetu, tunatumia API kadhaa zinazotolewa na kampuni, hasa kwa ajili ya kupata nambari za uwanja wa ndege za IATA (International Air Transport Association), kupata upatikanaji wa ndege kwa wakati halisi kulingana na mahali pa kufika na aina ya safari (kwenda na kurudi au njia moja), na maelezo mengine ya utendaji. Ujumuishaji wa API hizi na LLM unafikiwa kupitia Model Context Protocol (MCP), usanifu unaojumuisha hasa mtindo wa mwingiliano wa mteja-seva unaowezesha mawasiliano salama na yenye ufanisi kati ya boti ya gumzo na huduma za nje (Protocol, 2023).

Maarifa Mahususi ya Kampuni Kwa kuzingatia kuwa LLMs hutoa maarifa ya jumla tu, ni muhimu kutoa taarifa maalum za kampuni kama vile shughuli za shirika, bidhaa zinazopatikana, na maelezo ya huduma ya sasa. Ili kushughulikia hitaji hili, tulitengeneza kiolesura maalum cha wavuti kwa wafanyakazi (Picha 2). Upatikanaji wa jukwaa hili unalindwa na utaratibu wa uthibitishaji (Picha 1), kuhakikisha kuwa wafanyakazi waliothibitishwa pekee wanaweza kupakia, kurekebisha, au kudhibiti nyaraka za ndani za kampuni.

Kupitia kiolesura hiki salama, wafanyakazi wanaweza kupakia au kusasisha nyaraka za ndani, zikiwemo faili za maandishi na PDF, zenye taarifa zinazohusiana na huduma za kampuni. Mara baada ya kupakiwa, nyaraka huchakatwa kiotomatiki, hupachikwa, na kuhifadhiwa katika hifadhidata ya vekta. Ufikiaji huu unaodhibitiwa husaidia kulinda taarifa nyeti za kampuni na kuzuia ufichuzi au ugeuzaji wa data za ndani bila idhini, huku ukihakikisha kuwa boti ya gumzo inatoa majibu sahihi na ya kisasa kila mara wakati wa mwingiliano wa mtumiaji.

Zaidi ya hayo, mfumo unasaidia utendaji wa usimamizi wa nyaraka, ikiwa ni pamoja na kufuta nyaraka zilizopita au zisizo na umuhimu na kuhesabu takwimu ili kufuatilia idadi ya nyaraka zinazopatikana katika hifadhidata. Vipengele hivi vinachangia zaidi katika utawala wa data na faragha kwa kuruhusu wanasimamizi kudumisha taarifa muhimu na za sasa tu ndani ya mfumo.

p04-01.png

Picha 2: Meneja wa Msingi wa Maarifa wa Mtandao: Kiolesura kinachotegemea mtandao kwa usimamizi wa data, kinachoruhusu wafanyakazi wenye ruhusa kupakia maudhui, kusimamia data iliyopo, na kutazama takwimu za hifadhidata ya vekta.

Ili kusaidia mchakato huu wa kupata taarifa, tunategemea hifadhidata ya vekta, mfumo unaohifadhi data katika umbo la vekta za nambari za vipimo vingi. Muundo huu unawezesha utafutaji bora wa kufanana, ukiruhusu boti ya gumzo kupata taarifa muhimu zaidi kulingana na maana ya semantiki badala ya ulinganishaji wa maneno muhimu rahisi. Kuna hifadhidata kadhaa za vector (mfano, Pinecone, Weaviate, Milvus), kila moja ikiwa na uwezo tofauti. Katika utafiti huu, tunatumia Qdrant, hifadhidata ya vekta ya programu huria iliyoboreshwa kwa utafutaji wa kufanana kwa vekta wenye utendaji wa juu na programu za AI zinazoweza kupanuka (Team, 2023). Qdrant ilichaguliwa kwa sababu inatoa msaada wenye nguvu kwa utafutaji wa semantiki, inatoa utendaji wa haraka wa maswali, na inabaki kuwa bure na rahisi kutumia, jambo ambalo linaiweka katika hali nzuri ya kukidhi vikwazo vyetu vya uwekaji.

Kabla ya kuhifadhiwa katika Qdrant, data ya maandishi lazima ibadilishwe kuwa vekta kwa kutumia mfano wa upachikaji. Modeli hii hubadilisha maandishi kuwa uwakilishi wa nambari unaohifadhi maana ya semantiki, ikiruhusu mfumo kulinganisha na kurejesha nyaraka kulingana na ufanano wao wa kidhana. Kwa madhumuni haya, tunatumia mfano wa upachikaji wa BGE-M3, ambao unaunga mkono utafutaji mnene na wa vekta nyingi pamoja na usindikaji wa lugha nyingi (Chen et al., 2024; Xiao et al., 2024). Chaguo letu linatokana na usawa wake wa usahihi na ufanisi wa kihesabu:

mfano huu ni bure, mwepesi, na una uwezo wa kuzalisha upachikaji tajiri unaonasa uhusiano tata wa kisemantiki. Tabia hizi ni muhimu kwa kuhakikisha utafutaji wa semantiki wa ubora wa juu na, hatimaye, kuboresha uwezo wa boti ya gumzo wa kutoa majibu ya kuaminika, yanayofahamu muktadha.

## 3.2 Utekelezaji wa Mfumo

Utekelezaji kamili wa mfumo umebuniwa kuzunguka muundo mchanganyiko unaochanganya uzalishaji, upataji, na mwingiliano wa API wa wakati halisi. Picha 3 inaonyesha muhtasari wa mtiririko wa kazi, na vipengele vikuu vimeelezwa hapa chini.

Kiolesura cha Mtumiaji. Ili kuwezesha usambazaji wa ulimwengu halisi na kwa ufanisi kukidhi mahitaji ya uendeshaji ya wakala wa usafiri, boti ya gumzo imeunganishwa na WhatsApp, ambayo ni jukwaa la mawasiliano linalotumika sana katika kanda. Chaguo hili huhakikisha kwamba watumiaji wanaweza kuingiliana na mfumo kupitia kiolesura kinachojulikana na kinachopatikana, kikipunguza vizuizi vya utumiaji.

Muunganisho hufuata mtiririko wa kazi ulio na muundo: Wakati mtumiaji anapotuma ujumbe kwa nambari ya WhatsApp Business ya wakala, ujumbe huo kwanza hutumwa na Meta Developer Webhook hadi kwenye seva ya nyuma. Kisha seva ya nyuma huchakata swali, ikitumia uwezo wa boti ya gumzo wa uelewa wa lugha asilia na utafutaji ili kuzalisha jibu linalofaa. Mara tu jibu litakapozalishwa, linatumwa tena kwa mtumiaji kupitia WhatsApp Cloud API, na hivyo kukamilisha mzunguko wa mwingiliano. Usanifu huu sio tu unahakikisha mawasiliano ya wakati halisi bali pia unahakikisha uwezo wa kupanuka, kutegemewa, na urahisi wa matengenezo. Kwa kutumia jukwaa la ujumbe lililotumika sana, mfumo hutoa uzoefu wa mtumiaji usio na vikwazo na unaoeleweka kwa urahisi huku ukiunga mkono malengo ya utendaji ya shirika na kuongeza ushiriki wa wateja.

p05-01.png

Picha 3: Usanifu wa Mfumo: Mtiririko wetu wa kazi mseto wa msaidizi wa mazungumzo unaochanganya uelekezaji kulingana na nia, Multi-Component Processing (MCP), na uzalishaji jalizi kwa upekuzi (RAG). Ujumbe wa mtumiaji unaopokelewa kupitia WhatsApp unaainishwa kwanza na LLM; nia za kuhifadhi tiketi za ndege huanzisha wito wa API, huku maswali ya jumla ya safari yakiamsha mfumo wa RAG ili kurejesha maarifa kutoka kwenye hifadhidata.

Huduma ya Seva ya Nyuma Mara tu ujumbe wa mtumiaji unaponaswa na kupelekwa kwenye seva ya nyuma, kwanza huchakatwa na muundo wa Gemini, ambao una jukumu la kufasiri ujumbe na kutambua nia. Ikiwa swali ni la asili ya jumla, kwa mfano, salamu au maombi ya habari pana, isiyo maalum, mfumo hujibu moja kwa moja kwa kutumia maarifa yake yaliyoelimishwa awali. Hata hivyo, ikiwa swali linahusu huduma za kampuni, mfumo unawasha moja ya njia mbili maalum za usimamizi.

Kwa makusudio ya kuhifadhi tiketi za ndege, mfumo wa Model Context Protocol (MCP) huwashwa. Katika hali hii, API ya nje ya kuhifadhi ndege haipitishwi mara moja. Badala yake, modeli ya Gemini huanzisha mazungumzo ya kufafanua ili kukusanya vigezo vyote muhimu vya uhifadhi kutoka kwa mtumiaji, ikiwa ni pamoja na mahali pa kuelekea, idadi ya wasafiri, tarehe za safari, na aina ya safari (kwenda na kurudi au kwenda moja kwa moja). Mara tu taarifa zitakapokamilika, mfumo wa MCP hupata matokeo yanayolingana. Matokeo haya kisha hupelekwa nyuma kupitia mfano wa Gemini, ambao hurekebisha, kuthibitisha, au kurekebisha matokeo kama inavyohitajika kabla ya kuzalisha jibu la mwisho lililo tayari kwa mtumiaji.

Kwa nia nyingine zote zinazohusiana na huduma ambazo hazihusishi kuhifadhi tiketi za ndege, mfumo huu huwasha mtiririko wa uzalishaji jalizi kwa upekuzi (RAG). Katika mtiririko huu wa kazi, upachikaji wa swali la mtumiaji unalinganishwa dhidi ya upachikaji wa hati zilizohifadhiwa ndani ya hifadhidata ya vekta ya kampuni. Taarifa muhimu zaidi hurejeshwa (matokeo ya upekuzi wa RAG) na kutolewa kwa mfano wa Gemini pamoja na swali asili. Kisha mfumo unachanganya muktadha huu maalum wa eneo na uwezo wake wa kuzalisha ili kutoa jibu sahihi, lenye usawa, na lenye msingi wa muktadha.

Mpangilio mzima unaongozwa na maagizo yaliyotengenezwa kwa makini ambayo huelekeza tabia ya mfano katika matukio tofauti. Muundo huu unaimarishwa zaidi na mikakati ya udokezaji kwa mifano, ambayo huipatia mfano huo mifano halisi ya tabia inayotarajiwa, hivyo kuboresha uwezo wake wa kujumlisha katika maswali mbalimbali huku ikihakikisha usahihi, upatano, na upatanishi na mahitaji ya kiutendaji ya kampuni hiyo.

## 4 Utumiaji na Uchambuzi

Kampuni za usafiri mara nyingi hukabiliwa na idadi kubwa ya maswali ya wateja huku zikiwa hazina wafanyakazi wa kutosha wa huduma kwa wateja, hali inayosababisha kusubiri kwa muda mrefu na kutoridhishwa kwa wateja. Boti za gumzo za kiutaratibu zilizopo zina vikwazo kutokana na mwingiliano mgumu wa hatua kwa hatua ambao unaweza kuwa wa polepole na wa kusumbua. Ili kushughulikia suala hili, tunapendekeza boti ya gumzo inayowezesha wateja kuwasiliana kwa kawaida kupitia WhatsApp na kupokea majibu ya haraka na yanayofaa bila uingiliaji wa binadamu. Mfumo huu ulitengenezwa na kupelekwa kazini kwa ushirikiano na wakala halisi wa usafiri unaokumbwa na changamoto hizi, na uliundwa kushughulikia maswali yote ya wateja yanayohusiana na huduma za wakala huo, ikiwemo uhifadhi, bei, ratiba, sera, na usaidizi wa jumla. Utumiaji huu wa ulimwengu halisi unaonyesha uwezekano wa vitendo wa suluhisho na uwezo wake wa kuboresha muda wa majibu, kuboresha ubora wa huduma za wateja, na kupunguza mzigo wa utendaji kwa wakala wa safari.

p06-01.png

p06-02.png

Picha 4: Usimamizi wa Hali ya Mazungumzo: Mfano unaoonyesha jinsi msaidizi anavyoshughulikia mienendo changamano ya mazungumzo. Mfumo husimamia mabadiliko ya muktadha (kutoka kwa baba hadi kwa binti), husahihisha dhana za awali (kutoka safari ya kwenda tu hadi safari ya kwenda na kurudi), huthibitisha vigezo vingi kupitia maswali ya ufafanuzi, na hubadilisha lugha kwa urahisi (kutoka Kiingereza hadi Kifaransa) huku ukidumisha upatanisho wa kimuktadha.

Picha 4 na 5 zinaonyesha mwingiliano wa kawaida na boti ya mazungumzo iliyopendekezwa. Wakati mtumiaji anaanza upya kipindi, mfumo unahifadhi muktadha wa mazungumzo ya awali na kutoa chaguo kuendelea pale mazungumzo yalivyosimama. Baada ya taarifa zinazohitajika kukusanywa, boti ya gumzo huanzisha utafutaji wa ndege mara tu mtumiaji anapothibitisha waziwazi kuwa maelezo yaliyokusanywa ni sahihi. Kwa kuongezea, mfumo huo hubadilika kulingana na lugha ya mtumiaji hasa (Kiingereza na Kifaransa), ambayo ni miongoni mwa lugha zisemwazo sana katika nchi nyingi za Afrika. Muda wa kujibu pia ni wa haraka sana, ukitoa hisia ya mazungumzo karibu ya wakati halisi na wakala wa binadamu.

Mfano uliowasilishwa katika makala hii unaangazia uwezo wa boti ya gumzo kusalia sambamba na kikoa kilichokusudiwa iwe swali linahusu uhifadhi wa nafasi za ndege au huduma nyingine yoyote inayotolewa na kampuni, huku ikitoa uzoefu wa mtumiaji wenye mazungumzo halisi na unaozingatia muktadha.

## Hitimisho na Kazi za Baadaye

Katika kazi hii, tunawasilisha boti ya gumzo inayoendeshwa na modeli kubwa ya lugha (LLM), ikiwa na mfumo wa uzalishaji jalizi kwa upekuzi (RAG), na iliyoundwa kwa ajili ya shirika la usafiri linalotoa anuwai ya huduma. Msaidizi pepe anaonyesha uwezo wa kuelewa maswali ya mtumiaji, kutoa mwongozo unaofaa, na kusaidia wateja katika mwingiliano wote, huku akidumisha mtiririko laini wa mazungumzo kutokana na ucheleweshaji wake mdogo na toni yake rafiki kwa mtumiaji. Kwa kazi ya baadaye, tutazingatia mielekeo miwili mikuu. Kwanza, tunapanga kutengeneza toleo lenye sauti la boti ya gumzo. Hii itajumuisha kuunganisha mifano ya usemi-kwa-maandishi na maandishi-kwa-usemi, kuwezesha watumiaji kuingiliana kupitia ujumbe wa sauti wa WhatsApp. Pili, tunalenga kuunganisha lugha za Afrika katika mfumo ili kuongeza ufikivu na umuhimu wa kitamaduni. Tutaanza na lugha zinazozungumzwa sana kama vile Kiswahili na Hausa, na hatua kwa hatua tutaongeza lugha nyingine, kuhakikisha kuwa boti ya gumzo inakuwa na ujumuishaji zaidi na inaendana vyema na utofauti wa lugha barani Afrika. Kipengele kama hicho kingeboresha upatikanaji kwa kiasi kikubwa, hasa kwa watumiaji wenye viwango vya chini vya kusoma na kuandika au wale ambao kwa asili wanapendelea mawasiliano ya sauti. Kwa kuunga mkono mwingiliano wa kuzungumza, boti ya gumzo itakuwa angavu zaidi na inayoweza kukabiliana na tabia halisi za watumiaji kote barani Afrika.

p07-01.png

p07-02.png

Picha 5: Mfano wa Mtiririko wa Mazungumzo: Mabadilishano ya WhatsApp yanayoonyesha uwezo wa msaidizi wa kuhifadhi tiketi za ndege. Mfumo huchota vigezo vya safari (mahali pa kutoka, mahali pa kufika, tarehe), unapendekeza tarehe ya kurudi, unaonyesha chaguzi kadhaa za ndege zenye bei zilizobadilishwa (INR hadi XAF), na kutoa viungo vya uhifadhi.

## Marejeo

David Ifeoluwa Adelani, Graham Neubig, Sebastian Ruder, Shruti Rijhwani, Michael Beukman, Chester Palen-Michel, Constantine Lignos, Jesujoba Alabi, Shamsuddeen H Muhammad, Peter Nabende, and 1 others. 2022. Masakhaner 2.0: Africa-centric transfer learning for named entity recognition. In Proceedings of the 2022 Conference on Empirical Methods in Natural Language Processing, pages 4488-4508.

Fahd Azaroual. 2024. Artificial intelligence in africa: Challenges and opportunities. Policy Brief. PB, pages 23-24.

Tom Brown, Benjamin Mann, Nick Ryder, Melanie Subbiah, Jared D Kaplan, Prafulla Dhariwal, Arvind Neelakantan, Pranav Shyam, Girish Sastry, Amanda Askell, and 1 others. 2020. Language models are few-shot learners. Advances in neural information processing systems, 33:1877-1901.

Jianlv Chen, Shitao Xiao, Peitian Zhang, Kun Luo, Defu Lian, and Zheng Liu. 2024. Bge m3-embedding: Multi-lingual, multi-functionality, multi-granularity text embeddings through self-knowledge distillation. arXiv preprint arXiv:2401.XXXXX.

Aakanksha Chowdhery, Sharan Narang, Jacob Devlin, Maarten Bosma, Gaurav Mishra, Adam Roberts, Paul Barham, Hyung Won Chung, Charles Sutton, Sebastian Gehrmann, and 1 others. 1. others. 2022. palm: Scaling language modeling with pathways. arXiv preprint arXiv:2204.02311.

LangChain Community. 2023. Langchain: Building applications with llms. https://docs.langchain.com/oss/python/langchain/.

Yunfan Gao, Yun Xiong, Xinyu Gao, Kangxiang Jia, Jinliu Pan, Yuxi Bi, Yixin Dai, Jiawei Sun, Haofen Wang, and Haofen Wang. 2023. Retrieval-augmented generation for large language models: A survey. arXiv preprint arXiv:2312.10997, 2(1).

Google DeepMind. 2024a. Gemini 2 flash model card. https://modelcards.withgoogle.com/assets/documents/gemini-2-flash.pdf.

Google DeepMind. 2024b. Gemini flash. https://deepmind.google/technologies/gemini/flash/.

Gautier Izacard and Edouard Grave. 2021. Leveraging passage retrieval with generative models for open domain question answering. In Proceedings of the 16th conference of the european chapter of the association for computational linguistics: main volume, pages 874-880.

Albert Q Jiang, Alexandre Sablayrolles, Antoine Roux, Arthur Mensch, Blanche Savary, Chris Bamford, Devendra Singh Chaplot, Diego de las Casas, Emma Bou Hanna, Florian Bressand, and 1 others. 2024. Mixtral of experts. arXiv preprint arXiv:2401.04088.

Stephen King, Toni Morrison, Ernest Hemingway, F Scott Fitzgerald, and Mark Twain. 2025. Digital innovation and automation in african enterprises.

Patrick Lewis, Ethan Perez, Aleksandra Piktus, Fabio Petroni, Vladimir Karpukhin, Naman Goyal, Heinrich Küttler, Mike Lewis, Wen-tau Yih, Tim Rocktäschel, and 1 others. 2020. Retrieval-augmented generation for knowledge-intensive nlp tasks. Advances in neural information processing systems, 33:9459-9474.

Y Li, J Chen, and X Wang. 2023. Prompt engineering for large language models: A survey. arXiv preprint.

Reine Marie Ndéla Marone and Moustapha Mbengue. 2025. Chatbots and artificial intelligence to support digital university libraries in africa: Opportunities and challenges. Digital Libraries Across Continents, pages 72-92.

Joshua Maynez, Shashi Narayan, Bernd Bohnet, and Ryan McDonald. 2020. On faithfulness and factuality in abstractive summarization. arXiv preprint arXiv:2005.00661.

Michael F McTear. 2002. Spoken dialogue technology: enabling the conversational user interface. ACM Computing Surveys (CSUR), 34(1):90-169.

Wilhelmina Nekoto, Vukosi Marivate, Tshinondiwa Matsila, Timi Fasubaa, Taiwo Fagbohungbe, Solomon Oluwole Akinola, Shamsuddeen Muhammad, Salomon Kabongo Kabenamualu, Salomey Osei, Freshia Sackey, and 1 others. 2020. Participatory research for low-resourced machine translation: A case study in african languages. In Findings of the Association for Computational Linguistics: EMNLP 2020, pages 2144-2160.

Keneth Ogueji and 1 others. 2021. Afriberta: African multilingual language model. In NeurIPS Workshop on AfricanNLP.

Postman. 2024. What is an api? a beginner's guide to apis. https://www.postman.com/what-is-an-api/.

Model Context Protocol. 2023. What is the model context protocol (mcp)? https://modelcontextprotocol.io/docs/getting-started/intro.

Qdrant Team. 2023. Qdrant: High-performance vector database for scalable ai applications. https://qdrant.tech.

Hugo Touvron, Thibaut Lavril, Gautier Izacard, Xavier Martinet, Marie-Anne Lachaux, Timothée Lacroix, Baptiste Rozière, Naman Goyal, Eric Hambro, Faisal Azhar, and 1 others. 2023. Llama: Open and efficient foundation language models. arXiv preprint arXiv:2302.13971.

Ashish Vaswani, Noam Shazeer, Niki Parmar, Jakob Uszkoreit, Llion Jones, Aidan N Gomez, Łukasz Kaiser, and Illia Polosukhin. 2017. Attention is all you need. Advances in neural information processing systems, 30.

Joseph Weizenbaum. 1966. Eliza-a computer program for the study of natural language communication between man and machine. Communications of the ACM, 9(1):36-45.

Jun Xiao, Sheng Zhang, Zhuosheng Zhang, Fei Huang, and Heng Ji. 2024. Bge-m3: Multi-functionality, multi-linguality, and multi-granularity embedding model. https://bge-model.com/bge/bge_m3.html.
