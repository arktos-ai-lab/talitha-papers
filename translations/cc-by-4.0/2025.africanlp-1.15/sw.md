> Machine translation (sw) of "Retrieval-Augmented Generation Meets Local Languages for Improved Drug Information Access and Comprehension." by Ahmad Ibrahim Ismail, Bashirudeen Ibrahim Opeyemi, Olubayo Adekanmbi, Ife Adebara, https://aclanthology.org/2025.africanlp-1.15/, licensed Creative Commons Attribution 4.0 International (https://creativecommons.org/licenses/by/4.0/). Translation by Ernst van Gassen (Arktos AI Lab), made with open models (fix-deepseek-v4-pro, fix-qwen3.5-397b, glossary, madlad-7b, opus-mt, qwen3.6-27b); checked against the original by automated review, and sentences with errors were replaced by another open-model translation; not reviewed by a human; changes were made.

## Uzalishaji Jalizi kwa Upekuzi Unakutana na Lugha za Ndani Ili Kuboresha Upatikanaji na Uelewa wa Habari za Dawa.

Ahmad Ibrahim Ismail, Bashirudeen Ibrahim Opeyemi, Olubayo Adekanmbi, Ife Adebara

**Taasisi**  
Ahmad Ibrahim Ismail, Bashirudeen Ibrahim Opeyemi,  
Olubayo Adekanmbi, Ife Adebara  
Data Science Nigeria (DSN), Lagos, Nigeria  
,  


## Muhtasari

Makosa ya dawa ni miongoni mwa visababishi vikuu vya madhara yawezayo kuepukwa katika mifumo ya utunzaji wa afya ulimwenguni pote. Sehemu kubwa ya makosa haya hutokana na michakato isiyo na ufanisi ya kupata habari na ukosefu wa ufahamu wa habari za dawa. Katika mazingira yenye rasilimali chache, masuala haya huzidishwa na upatikanaji mdogo wa rasilimali zilizosasishwa na za kuaminika, vikwazo vya kiteknolojia, na vikwazo vya lugha. Uvumbuzi wa kuboresha upatikanaji na uelewa wa habari zinazohusiana na dawa kwa hivyo zinalenga kupunguza makosa ya dawa na kuboresha matokeo ya wagonjwa. Utafiti huu ulitumia chanzo wazi cha Retrieval-Augmented Generation (RAG) kilichounganishwa na tafsiri ya lugha nyingi na mifumo ya Text-to-Speech (TTS). Kwa kutumia zana za programu huria, korasi iliundwa kutoka kwa vyanzo maarufu vya habari za matibabu nchini Nigeria na kuhifadhiwa kama upachikaji wa maandishi ya ngazi ya juu katika hifadhidata ya Chroma. Baada ya swali la mtumiaji, habari muhimu za dawa hupatikana na kuunganishwa kwa kutumia modeli kubwa ya lugha. Hii inaweza kutafsiriwa katika lugha za Yoruba, Igbo, na Hausa, na kubadilishwa kuwa hotuba kupitia mfumo wa TTS, kushughulikia pengo la upatikanaji wa lugha. Tathmini ya mfumo huo iliyofanywa na wataalamu wa fani ilionyesha utendaji wa jumla wenye kuvutia katika tafsiri, ukitimiza usahihi wa wastani wa asilimia 73, na utendaji bora zaidi ulioonekana katika Hausa na Kiyoruba. Matokeo ya TTS yalikuwa na ufanisi wa wastani (wastani = 57%), huku lugha ya Igbo ikipata alama ya juu zaidi katika ufasaha wa usemi (68%). Hata hivyo, utata wa toni, hasa katika Kiyoruba, ulileta changamoto kwa matamshi sahihi, na kuonyesha haja ya uboreshaji wa mtindo maalumu wa lugha. Kushughulikia tofauti hizi za lugha ni muhimu ili kuboresha uelewa na matumizi ya vitendo katika mazingira mbalimbali ya huduma za afya. Matokeo yanaonyesha uwezo wa mfumo wa kuboresha upatikanaji wa habari za dawa, kuboresha uelewa, na kupunguza vikwazo vya lugha. Teknolojia hizi zinaweza kupunguza kwa kiasi kikubwa makosa ya dawa na kuboresha usalama wa mgonjwa. Utafiti huu unatoa ufahamu wa thamani na miongozo ya vitendo kwa ajili ya utekelezaji wa baadaye unaolenga kuimarisha mazoea ya usalama wa dawa duniani.

## 1 Utangulizi

Upatikanaji wa habari za dawa za jadi na mawasiliano daima yamekuwa yakikabiliwa na masuala mengi ambayo kwa ujumla na kwa haki yameainishwa kama "makosa ya dawa". Makosa ya dawa ndiyo kisababishi kikuu cha madhara yawezayo kuepukwa katika mifumo ya utunzaji wa afya ulimwenguni pote, pamoja na mazoea ya dawa zisizo salama. Kosa la dawa linafafanuliwa na Baraza la Kitaifa la Uratibu la Marekani la Kuripoti na Kuzuia Makosa ya Dawa kama tukio lolote linaloweza kuepukwa ambalo linaweza kusababisha matumizi yasiyo sahihi ya dawa au madhara kwa mgonjwa wakati dawa iko mikononi mwa mtaalamu wa afya, mgonjwa, au mtumiaji (National Coordinating Council for Medication Error Reporting and Prevention).

Shirika la Afya Duniani linatambua kwamba makosa ya dawa hutokea katika kuagiza, kunakili, kutoa, na kusimamia dawa (World Health Organization, 2023). Kwa hivyo, utafutaji wa habari za matibabu na mawasiliano lazima yaboreshwe kwa ufanisi, ufaafu na ushabaha.

Taarifa za dawa kwa kawaida hupatikana kwa mkono kutoka vyanzo vingi, hasa katika mazingira yenye rasilimali chache. Utafiti wa (Ogbonna na Okoye, 2021) uligundua kuwa vyanzo vya kawaida vya habari za dawa nchini Nigeria ni Fahirisi ya Dawa Muhimu ya Nigeria (EMDEX), Mwongozo wa Kitaifa wa Uingereza, Farmakopea na vipeperushi vya taarifa za bidhaa (PILs) vinavyojumuishwa katika vifurushi vya dawa na watengenezaji.

Ingawa taarifa hizi zote kwa kawaida zinapatikana kwa urahisi kwa wataalamu wa afya, utafiti unaonyesha kuwa wataalamu katika maeneo yaliyoendelea hupata taarifa bora zaidi mara nyingi, na kizuacho pekee kilichoripotiwa ni muda (Seidel et al., 2023). Hata hivyo, vyanzo vya habari za dawa vinavyopatikana katika mazingira yenye rasilimali chini kwa kawaida huwa na ubora wa chini na zimepoteza umuhimu zaidi. Mchakato wa kupata taarifa pia ni polepole na usio na ufanisi kutokana na sababu kama upatikanaji wa dawa, mtandao wa intaneti polepole, na idadi kubwa ya wagonjwa (Abdel-Latif et al., 2022).

Wagonjwa, watunzaji na wanunuzi wa dawa pia huhusika katika kufanyiza makosa ya dawa. Vyanzo vingi vya habari vinapatikana kwa watumiaji, walezi na wagonjwa, wakiwemo madaktari na wafamasia, majukwaa na rasilimali za kidijitali, nyenzo zilizochapishwa kama vile PILs na vituo vya habari za dawa (DICs). Wakati watu duniani kote wana ufikiaji wa vyanzo hivi mbalimbali vya habari za dawa, ubora, upatikanaji, na ufanisi wa vyanzo hivi hutofautiana sana, sawa na mwelekeo uliotajwa hapo juu miongoni mwa watoa huduma za afya. Tafiti zinaonyesha kuwa watu kutoka kote duniani husoma nyaraka za taarifa za dawa (PILs), chini ya nusu wanaelewa taarifa iliyokusudiwa huku wengine hata wakiripoti wasiwasi na mkanganyiko baada ya kushauriana na vyanzo vya taarifa za dawa (Rašković et al., 2024; Al Jeraisy et al., 2023; Owusu et al., 2020).

Pendekezo muhimu zaidi kutoka kwa tafiti zote zilizotajwa hapo juu ni kuchunguza njia za kuboresha mawasiliano katika vyanzo tofauti vya habari za dawa na kuboresha mchakato wa kupata habari. Hii inaendana na msisitizo wa Okoye na Ogbonna (2022) juu ya haja ya kujumuisha na kuweka kipaumbele lugha za mitaa katika utoaji wa huduma za afya.

Retrieval-Augmented Generation (RAG) ni mbinu ya hali ya juu katika usindikaji wa lugha asilia ambayo huongeza uwezo wa mifano mikubwa ya lugha (LLMs) kwa kuziunganisha na mifumo ya nje ya utafutaji wa habari, na kuwawezesha kufikia na kujumuisha maarifa ya kisasa, maalum ya uwanja wakati wa mchakato wa kizazi, na hivyo kuboresha usahihi na uaminifu wa majibu yao. Mbinu hii imepata matumizi mengi kwa sababu inatatua tatizo lililoenea zaidi la halusinesheni ya LLM. (Lewis et al.).

Utafiti huu unatumia RAG kuruhusu LLMs na mifano ya tafsiri kupata na kufanya kazi na taarifa sahihi na za kisasa za matibabu kutoka kwa miundo iliyopangwa na isiyopangwa ili kuzalisha maombi ambayo yanalenga kuboresha upatikanaji na kuboresha uelewa wa habari za dawa na watoa huduma za afya, wagonjwa na walezi ili kupunguza makosa ya dawa. Utafiti huu unatumia miundo na maktaba za programu huria ili kuwaruhusu wadau wanaovutiwa kurekebisha, kubadilisha na kutumia msimbo wa chanzo unaopatikana kwenye hazina ya GitHub kwa uhuru ili kuendeleza lengo la utafiti huu.

## 2 Mapitio ya Maandiko

## 2.1 Uzalishaji Jalizi kwa Upekuzi katika Huduma za Afya

Modeli Kubwa za Lugha (LLMs) zimeonyesha uwezo wa ajabu katika kazi za lugha ya matibabu, hata kujibu maswali ya mitihani ya matibabu kwa usahihi mkubwa nchini Marekani (Sohn et al., 2024). Hata hivyo, matumizi yao katika huduma za afya yamekuwa na ukomo kutokana na uwezo wao wa kuhalusini (kuzalisha matokeo yenye uhakika lakini yasiyo sahihi) na upatikanaji mdogo wa maarifa ya kisasa. Katika uwanja wa matibabu, usahihi ni muhimu; ukweli usio sahihi au dozi inaweza kubeba hatari kubwa. Ili kupunguza masuala haya, RAG imeibuka kama mkakati muhimu. Mifumo ya RAG inaunganisha utafutaji wa maarifa ya nje katika mchakato wa uzalishaji wa LLM, kutoa muktadha muhimu kutoka kwa vyanzo vya data vya kuaminika ili kuboresha usahihi (Miao et al., 2024).

Muunganisho wa RAG na NLP ya matibabu umethibitisha faida wazi katika kuboresha usahihi wa ukweli wa matokeo ya AI. Uchunguzi wa kimfumo na uchambuzi wa meta wa mwaka 2025 wa RAG katika biomedicine uligundua kuwa kuongeza LLMs kwa urejeshaji kuliboresha utendaji kwa kiasi kikubwa, na kutoa ongezeko la pamoja la mara 1.35 katika usahihi ikilinganishwa na LLMs za msingi (95% CI 1.19–1.53, p = 0.001). Uchunguzi huo uliochambua tafiti 20 kutoka 2023–2024 na kubaini mienendo ya kawaida katika jinsi RAG inavyotekelezwa (k.m. aina za vyanzo vya maarifa na mbinu za tathmini), uligundua kuwa nyingi ya tafiti hizi zinaonyesha kuwa RAG inaweza kupunguza kwa kiasi kikubwa uzushi na upendeleo wa LLM, na kufanya matokeo kuwa ya kuaminika zaidi kwa matumizi ya matibabu. Utafiti huo hatimaye unapendekeza mwongozo wa kutumia kwa salama katika kliniki programu zinazotumia nguvu za RAG (Liu et al., 2025).

Timu ya watafiti ilitengeneza Almanac, LLM iliyoboreshwa kwa ajili ya msaada wa uamuzi wa kimatibabu, ambayo ilitathminiwa katika matukio 130 halisi ya kimatibabu. Mfano ulioboreshwa wa RAG ulionyesha uboreshaji wa asilimia 18 katika usahihi wa mapendekezo yake (iliyotathminiwa na madaktari) ikilinganishwa na mfano wa msingi, pamoja na faida katika ukamilifu na usalama (Zakka et al., 2023). Vile vile, timu nyingine ilianzisha Rationale-Guided RAG (RAG2), ikifikia usahihi wa juu hadi 6.1% kwa kuboresha maswali ya utafutaji kupitia hoja zilizotolewa na mfano, na hivyo kupunguza zaidi hatari ya upotoshaji wa taarifa katika muktadha wa matibabu (Sohn et al., 2024). MEDIC, mfumo unaendeshwa na LLM na kuongezewa mwongozo maalum wa uwanja, uliundwa kwa lengo la kupunguza makosa ya dawa kwa kiasi kikubwa katika duka za dawa za mtandaoni. Ilikuwa na uwezo wa kusanifisha maelekezo ya matibabu kwa ufanisi na kutafsiri lugha ngumu ya matibabu kuwa maagizo wazi yanayoeleweka na wagonjwa. Mfumo huu ulifanikiwa kupunguza makosa ya dawa kwa asilimia 33 kama matokeo ya moja kwa moja ya kuboresha uelewa wa mgonjwa wa mawasiliano yanayohusiana na dawa, na kufuata dawa (Pais et al., 2024).

Katika muktadha wa rasilimali ndogo, utafiti ulionyesha uwezo wa RAG wa kuboresha uzalishaji wa ufahamu wa dawa kutoka kwa hifadhidata za matibabu za ndani kwa kuunda chatbot inayoitwa "Drug Insights". Chatbot hii, iliyoundwa kulingana na mahitaji ya wafanyakazi wa huduma za afya nchini Nigeria iliweza kwa ufanisi kuziba pengo la upatikanaji wa taarifa za dawa (Owoyemi et al., 2025). RAG hutumika kama mtindo wa mtihani wa "kitabu cha wazi" kwa LLMs, kuhakikisha kuwa majibu yao yanaungwa mkono na vyanzo halisi badala ya data ya mafunzo ya ndani ya mfano.

## 2.2 Matumizi ya Lugha Mbalimbali katika Huduma za Afya

Suluhisho nyingi za hali ya juu za NLP ya matibabu, ikiwa ni pamoja na mifumo iliyoboreshwa na RAG, zimekuwa zikitengenezwa katika lugha chache zenye rasilimali nyingi, hasa Kiingereza. Hii inasababisha vikwazo katika jamii zenye lugha nyingi na mazingira yenye rasilimali chache, ambapo wagonjwa na wafanyakazi wa afya mara nyingi huongea na kusoma kwa lugha za ndani. Kupunguza pengo la lugha ni muhimu kwa upatikanaji wa usawa wa habari za afya.

Juhudi za hivi karibuni katika NLP ya lugha nyingi na kati ya lugha zinalenga kuwezesha mifumo ya AI ya kimatibabu inayoweza kufanya kazi katika lugha mbalimbali, ama kwa kujenga mifano ya lugha nyingi au kwa kuunganisha moduli za tafsiri na urejeshaji wa habari. Moja ya maonyesho ya mapema ya mbinu kama hiyo iliendeleza mfumo wa kujibu maswali ya lugha nyingi kwa upatikanaji wa habari za huduma za afya za vijijini. Prototipi yao ilikuwa mnyororo kamili wa NLP uliojumlisha utambuzi wa huluki zenye majina (NER) kwenye maswali ya watumiaji, kutafsiri maswali hayo kwa Kiingereza (lugha ya hifadhidata ya maarifa ya matibabu), kupata taarifa zinazohusika, na kisha kuzalisha majibu ambayo yangebadilishwa tena kwa lugha ya ndani ya mtumiaji (Vinod et al., 2021). Muundo wao uliundwa kuwa wa rasilimali chache na usioegemea lugha maalumu, ukilenga "lugha za kiasili" zinazozungumzwa katika maeneo ya vijijini ya nchi zinazoendelea. Iliwawezesha watumiaji kuuliza maswali ya afya kwa lugha yao ya asili na kupokea majibu yaliyotegemea maarifa ya kimataifa ya matibabu. Matokeo yao yalionyesha kuwa mifumo kama hiyo inaweza kutumika katika mifumo ya afya kutoa ushauri juu ya matatizo ya kawaida ya afya na hata kuzalisha muhtasari wa awali wa rekodi za afya za wagonjwa kwa ukaguzi wa wataalamu wa matibabu.

Miradi iliyofuata imeendelea na kazi hii. Mpango wa AwezaMed nchini Afrika Kusini ulitengeneza mtafsiri wa hotuba kwa ajili ya huduma za afya za akina mama wakati wa mlipuko wa COVID-19, ukiwezesha mawasiliano kati ya madaktari wanaozungumza Kiingereza na wagonjwa wanaozungumza lugha za kienyeji ili kusambaza ujuzi wa wakati unaofaa kuhusu kuzuia na matibabu (Hu et al, 2025).

## 2.3 Maombi katika Nchi za Kipato cha Chini na cha Kati

Mchanganyiko wa RAG na NLP ya lugha nyingi unafungua fursa zinazovutia sana kwa nchi za mapato ya chini na ya kati. LMICs nyingi zinakabiliwa na upungufu mkubwa wa wataalamu wa afya, na wale katika mazoezi mara nyingi hutumikia idadi ya watu wenye lugha nyingi na rasilimali chache. Mifumo ya AI ambayo hutoa msaada wa uamuzi na habari katika lugha za mitaa inaweza kusaidia kuziba pengo katika utoaji wa huduma za afya (Okoye na Ogbonna, 2022).

Zana za RAG za ufikiaji huria ni muhimu hasa katika nchi zenye mapato ya chini na ya kati (LMICs), ambapo gharama na mifumo ya umiliki ni vizuizi, mfumo huria unaruhusu ubunifu wa ndani na uboreshaji endelevu na jamii. Ujumuishaji wa wataalamu wa kikanda katika kujenga zana hizi huhakikisha kuwa suluhisho ni sahihi kwa utamaduni na lugha.

## 3 Mbinu

## 3.1 Ukusanyaji na Utoaji wa Data

Utafiti huu unatumia data kutoka kwa vyanzo muhimu zaidi vya habari za matibabu nchini Nigeria. Maelezo haya yalitolewa katika muundo wa maandishi kwa kutumia maktaba za Python kama PyMuPDF kwa faili za PDF, requests na beautifulsoup kwa data zilizopatikana kutoka kwenye wavuti. Maktaba hizi ni za kawaida katika NLP na hutoa bora zaidi kuchakata data huku zikidumisha mahusiano asilia ya kisemantiki. Pia zilituruhusu kuhifadhi na kufikia metadata ya nyaraka za chanzo ili kuunda korasi kubwa, mchakato muhimu kwa mnyororo wetu wakati wa hatua ya usanisi, kwani inaruhusu LLM katika kazi yetu kufanya maamuzi bora zaidi.

## 3.2 Uchakataji wa Data Kabla ya Matumizi

Maktaba rahisi ya regex ilitumika katika utafiti huu kusafisha data. Mchakato huu ulihusisha kuondoa mistari mitupu kupita kiasi, kurekebisha maneno yaliyounganishwa kwa kistari wakati wa kuvunja mistari (k.mf., "examnple" hadi "example"), kurekebisha nafasi karibu na alama za uakifishaji, kuondoa nafasi za ziada kabla ya mistari mipya, kulinganisha na kuondoa mifumo isiyohitajika kama ile inayoonekana katika faharasa na viambatisho, na kurejesha aya zilizovunjika. Darasa la RecursiveCharacterTextSplitter kutoka kwa mfumo wa LangChain lilitumika kugawanya maandishi safi katika vipande vinavyoweza kudhibitiwa. Inafanya kazi kwa kugawanya maandishi kwa kutumia mlolongo uliofafanuliwa awali wa herufi, ikiendelea kwa kujirudia kupitia orodha hadi kipande kinachotokea kikidhi vigezo vya urefu unaotakiwa (chunk_size=1024). Kuweka kipengele 'chunk_overlap=100' kunaruhusu herufi kuingiliana kati ya vipande vinavyofuata, kuhakikisha mwendelezo wa muktadha kwenye sehemu. Hii pia inaruhusu ufafanuzi na ufikiaji wa schema ya data iliyopangwa, ambapo taarifa muhimu za dawa, k.m., jina, daraja, dalili za matumizi, mwingiliano, vikwazo vya matumizi, n.k., zilizofafanuliwa katika vyanzo vya asili zinahifadhiwa.

## 3.3 Uwekaji wa Vekta na Uhifadhi wa Vekta

multilingual-e5-large, mfano wa programu huria, wa kisasa, wa utendaji wa juu, wa lugha nyingi wa upachikaji maandishi uliotengenezwa na Microsoft na unaopatikana kwenye Huggingface ulitumika kubadilisha vipande vya maandishi kuwa upachikaji wa vekta. Upachikaji huu ulihifadhiwa kisha katika Chroma, hifadhidata ya vekta ya programu huria iliyoundwa kuhifadhi na kupata upachikaji wa vekta kwa ufanisi. Kuunganisha hifadhi ya vekta ya Chroma na usaidizi wa metadata huwezesha usimamizi bora na urejeshaji wa upachikaji, hivyo kurahisisha utafutaji sahihi wa jirani wa karibu kulingana na metriki chaguomsingi ya umbali wa Euclidean.

## 3.4 Uzalishaji wa Habari za Dawa

Kwa msingi wa maarifa katika hifadhidata ya Chroma, mfumo huu hutumia mbinu ya uzalishaji jalizi kwa upekuzi (RAG) kusanisi na kuzalisha taarifa zinazohusiana na dawa. Wakati swali limewasilishwa, utafutaji wa kufanana hufanywa ndani ya hifadhidata ili kupata habari muhimu zaidi zinazohusiana na dawa kutoka kwa vyanzo vya maarifa vilivyoorodheshwa. Maandishi yaliyopatikana yenye maelezo ya dawa yaliyopangwa kisha hupitishwa kama ingizo la muktadha kwa modeli kubwa ya lugha (GPT 3.5 turbo ya OpenAI), ambayo inachambua muktadha uliopatikana, ikitoa maelezo muhimu, na kutunga jibu fupi, lenye mtiririko, na lenye umuhimu wa kimatibabu.

p04-01.png

Picha 1: Mchoro wa mtiririko wa mfumo

## 3.5 Tafsiri

Ili kufikia lengo la utafiti huu, matokeo yaliyounganishwa na LLM lazima yapatikane kwa mtumiaji wa mwisho katika lugha za mitaa. Ili kurahisisha hili, utafiti ulitumia NLLB ya Meta, mfano wa mashine ya kutafsiri lugha nyingi inayoweza kutafsiri kati ya lugha 200, ikiwa ni pamoja na lugha nyingi zenye rasilimali chache.

## 3.6 Kutoka Maandishi hadi Sauti (TTS)

Mfumo wa kompyuta wa Spi-tch Text-to-Speech (TTS) ulitumiwa kubadili habari za kimaandishi kuwa taarifa inayosemwa kotekote katika lugha za Kiyoruba, Kiigbo, na lugha za Kihausa. Pamoja na kuunga mkono lugha hizi, Spi-tch hutoa uteuzi wa sauti nane za kipekee, kila moja ikiwa na sifa bainifu, ili kuboresha vipengele mahususi vya usemi uliosanisiwa. Ili kuhakikisha matamshi sahihi, hasa katika lugha za toni kama vile Yoruba, tulitumia kipengele cha Spitch cha kuashiria toni kabla ya uzalishaji wa hotuba, kuruhusu mfano kutamka maneno vizuri wakati wa usanisi. Matokeo ya sauti yaliyozalishwa yalikuwa katika muundo wa 'wav', na kurahisisha muunganisho usio na vikwazo ndani ya programu yetu.

## 4 Matokeo

Matokeo ya utafiti huu ni programu ya mazungumzo inayoendeshwa na RAG (iliyotengenezwa kwa kutumia streamlit) inayotumia korasi ya data bora za habari za dawa katika eneo hilo. Mfumo huu umetengenezwa kwa kutumia zana mbalimbali za chanzo wazi ili kurahisisha uwezekano wa kurudia na umefungwa kuzunguka UI rahisi kutumia (angalia Kiambatisho 6) kwa kutumia Streamlit.

Madaftari na misimbo iliyotumika yanapatikana kwenye GitHub

## 4.1 Mkakati wa Tathmini

Mfumo huo ulitathminiwa na vikundi vitatu huru vya wafamasia wenye leseni, ambao walitathmini vipengele vya tafsiri ya maandishi na sauti kwa kuzingatia mfumo wa tathmini uliopangwa. Kila kikundi kilipewa maswali 20, na Kikundi 2 kilizalisha maswali ya ziada yanayohusiana na uwanja maalum kulingana na uzoefu wao wa kliniki. Vigezo vya tathmini vililenga katika vipengele vitatu muhimu:

1. Usahihi wa Taarifa za Dawa – Usahihi na ukamilifu wa taarifa zinazohusiana na dawa zilizohifadhiwa katika matokeo ya tafsiri.

2. Usahihi wa Matokeo ya Lugha – usahihi wa tafsiri katika lugha lengwa (Yoruba, Igbo, na Hausa).

3. Muundo wa Matokeo/Kukamilika – Uwiano wa matokeo ya mwisho, muundo wa kisarufi, na ukamilifu.

## 4.2 Maelezo ya Dawa kwa Lugha za Kienyeji

Kwa tafsiri ya maandishi, matokeo yalirekodiwa kando kwa kila lugha kati ya hizo tatu (Yoruba, Igbo, na Hausa) na kujumlishwa kwa watathmini wote watatu. Alama ya wastani kwa ujumla ya tafsiri ya maandishi ilikuwa (73%), ikionyesha usahihi na ukamilifu wa hali ya juu katika uwezo wa mfumo wa kutafsiri taarifa zinazohusiana na dawa.

Lugha ya Yoruba ilikuwa na alama za juu zaidi (80%), ikionyesha usahihi mkubwa katika ufasaha wa lugha na uhifadhi wa habari za dawa. Lugha ya Hausa ilifuatiwa kwa karibu, wakati lugha ya Igbo ilikuwa na utendaji wa chini kidogo, hasa katika Usahihi wa Taarifa za Dawa, ambapo ilirekodi alama ya chini ya asilimia 60 katika tathmini moja.

p05-01.png

Jedwali 1: Muhtasari wa Tathmini kwa pato la tafsiri ya lugha.

## 4.3 Sauti ya Matokeo ya Habari za Dawa (TTS)

Kwa uzalishaji wa hotuba, alama ya wastani katika lugha zote ilikuwa 57%, ikionyesha kiwango cha wastani cha usahihi na muundo wa pato ikilinganishwa na tafsiri ya maandishi. Igbo (asilimia 70) ndiyo iliyokuwa lugha bora zaidi, ikionyesha usahihi mkubwa wa utoaji wa sauti. Lugha ya Yoruba ilifanya vibaya zaidi, na mtathmini mmoja aliipa alama ya 40% kutokana na uwazi wa matamshi na masuala ya muundo.

p05-02.png

Jedwali 2: Muhtasari wa tathmini ya matokeo ya TTS.

## 5 Majadiliano

Utafiti huu ulilenga kushughulikia suala muhimu la makosa ya dawa kutokana na vizuizi mbalimbali kutoka kwa wahudumu wa afya, wagonjwa, na walezi kwa kusisitiza umuhimu wa taarifa sahihi, zinazopatikana na zinazoeleweka za dawa, hasa katika mazingira yenye uhaba wa rasilimali. Ilitumia mfumo wa Uzalishaji Jalizi kwa Upekuzi (RAG) uliounganishwa na programu huria za lugha, tafsiri na miundo ya sauti. Ilionyesha uwezo mkubwa wa kuboresha utafutaji na uelewa wa habari za dawa, hivyo kuchangia kupunguza makosa ya dawa. Mfumo huo waweza kutumika ukiwa msaidizi mwenye akili kwa wataalamu wa afya, ukiwawezesha kuwashauri wagonjwa wanaozungumza lugha yao tu na hivyo kuimarisha uelewevu, utii, na kushikamana na dawa walizoagizwa. Matokeo yalionyesha utendaji imara wa mchakato wa urejeshaji na sehemu ya tafsiri ya maandishi. Usahihi wa juu zaidi ulipatikana kwa lugha ya Kiyoruba, huku wastani bora ukirekodiwa kwa lugha ya Kihausa, jambo linaloonyesha uwezo mzuri wa kimuundo wa kuzoea lugha wa modeli ya lugha nyingi. Utendaji wa wastani wa tafsiri za maandishi ya Igbo, hasa katika Usahihi wa Taarifa za Dawa, unasisitiza haja ya mafunzo zaidi au uboreshaji modeli wa lugha kwenye data maalum ya uwanja. Kinyume chake, sehemu ya Maandishi-hadi-Sauti (TTS) ilionyesha utendaji tofauti zaidi. Tafsiri za sauti za lugha ya Igbo zilionyesha usahihi wa juu zaidi, ikionyesha ufanisi wa fonetiki na uwazi. Kinyume chake, matokeo ya sauti ya Yoruba yalionyesha utendaji wa chini, hasa kutokana na matatizo ya matamshi yanayotokana na utata wa toni wa lugha hiyo. Hii inaonyesha haja muhimu ya kuboresha mifano ya TTS, hasa kwa lugha za toni, ili kuboresha uelewa wa mtumiaji na kuhakikisha utoaji sahihi wa habari za dawa.

## 6 Hitimisho

Utafiti huu unaonyesha kuwa utekelezaji wa RAG katika mifumo ya tafsiri ya lugha nyingi na TTS unaweza kuongeza upatikanaji, urahisi wa kupata na uelewa wa maarifa kuhusu taarifa za dawa, hasa katika mazingira yenye rasilimali chache. Matokeo haya ya kusisimua katika usahihi wa tafsiri ya maandishi, maelezo kutoka kwa wataalamu wa uwanja bado yanaonyesha hitaji la uboreshaji katika mfumo wa TTS. Hata hivyo, utafiti huu umethibitisha kuwa mfumo wa RAG-powered ni chombo kizuri kwa juhudi za baadaye za kuboresha uelewa wa habari za dawa na kupunguza makosa ya dawa.

## Maelezo

1 PyMuPDF ni maktaba nyepesi ya uchanganuzi wa faili za PDF na XPS https://pymupdf.readthedocs.io/, Requests ni maktaba rahisi na nzuri ya HTTP https://docs.python-requests.org/, na BeautifulSoup ni maktaba ya Python ya kuchanganua na kukusanya taarifa kutoka kwa HTML na XML https://beautiful-soup-4.readthedocs.io/.

2 https://www.langchain.com/

3 https://huggingface.co/intfloat/multilingual-e5-large

4 Hugging Face ni jukwaa la AI linaloweka programu huria za ujifunzaji wa mashine, seti za data, na zana. http://https://huggingface.co/

5 https://docs.trychroma.com/docs/overview/introduction

6 https://openai.com

7 https://huggingface.co/docs/transformers/model_doc/nllb

8 https://docs.spi-tch.com/getting-started/welcome

## Marejeo

Mohamed Mahmoud Abdel-Latif, Hosny Ahmed Elewa, and Amal Abd El.Moneim Soliman El-Kholy. 2022. Perceptions and attitudes of hospital' prescribers towards drug information sources and prescribing practices. Brazilian Journal of Pharmaceutical Sciences, 58:e20498. Accessed: 2025-03-09.

Majed Al Jeraisy, Heba Alshammari, Mashael Albassam, Kholoud Al Aamer, and Mostafa A. Abolfotouh. 2023. Utility of patient information leaflet and perceived impact of its use on medication adherence. BMC Public Health, 23(488). Accessed: 2025-03-09.

S. Hu and 1 others. 2025. Natural language processing technologies for public health in africa: Scoping review. Journal of Medical Internet Research, 27:e68720.

Patrick Lewis, Ethan Perez, Aleksandra Piktus, Fabio Petroni, Vladimir Karpukhin, Naman Goyal, Heinrich Küttler, Mike Lewis, Wen-tau Yih, Tim Rocktäschel, Sebastian Riedel, and Douwe Kiela. Retrieval-augmented generation for knowledge-intensive nlp tasks. arXiv preprint arXiv:200 ::contentReference[oaicite:0]index=0.

S. Liu and 1 others. 2025. Improving large language model applications in biomedicine with retrieval-augmented generation: a systematic review, meta-analysis, and clinical development guidelines. Journal of the American Medical Informatics Association (JAMIA). Ahead of print.

C. Miao and 1 others. 2024. Integration of retrieval-augmented generation (rag) in clinical practice: Enhancing clinical decision support and information retrieval in nephrology. Medicina, 60(3):445.

National Coordinating Council for Medication Error Reporting and Prevention. About medication errors. Accessed: 2025-03-09.

Brian O. Ogbonna and Ijeoma Mary-Ann Okoye. 2021. Utilization of drug information services in selected tertiary hospitals in enugu state, nigeria. Journal of Current Biomedical Research, 1(1):15–22. Accessed: 2025-03-09.

Ijeoma Okoye and Brian O. Ogbonna. 2022. Drug information services utilization in nigeria from 1980-2020: A narrative review of related studies. Journal of Current Biomedical Research, 2(4):380–390. Accessed: 2025-03-09.

J. Owoyemi and 1 others. 2025. "drug insights" – an open-source rag chatbot for medication lookup in africa. medRxiv preprint.

Frederick W. A. Owusu, Genevieve Naana Yeboah, Rahel Adutwiwah Aboagye, Cedric Dzidzor K. Amengor, and Philomena Entsie. 2020. The role of the patient information leaflet in patients' medication therapy: A case study within the kumasi metropolis of ghana. The Scientific World Journal, 2020:2489137. Accessed: 2025-03-09.

C. Pais and 1 others. 2024. Large language models for preventing medication direction errors in online pharmacies. Nature Medicine, 30(6):1574–1582.

Aleksandar Rašković, Maja Steinbach, Snežana Mugoša, Jovan Baljak, Dušan Prodanović, Stanislav Sabo, Dragica Bukumirić, Boris Milijašević, and Milica Paut Kusturica. 2024. Patient information leaflets: How do patients comprehend and understand drug information? Archives of Pharmacy Practice, 15(1):7–11. Accessed: 2025-03-09.

Pia Seidel, Bo Rolander, Anna L. Eriksson, Ulf Lindahl, Susanna M. Wallerstedt, Staffan Hägg, and Anders Kling. 2023. Drug information sources in professional work—a questionnaire study on physicians' usage and preferences (the drug information study). European Journal of Clinical Pharmacology, 79:767–774.

J. Sohn and 1 others. 2024. Rationale-guided rag for medical question answering. arXiv preprint arXiv:2411.00300.

V. Vinod and 1 others. 2021. Multilingual medical qa and information retrieval for rural health. In ICLR AI4PH Workshop.

World Health Organization. 2023. Global burden of preventable medication-related harm in health care: a systematic review. Technical report. Accessed: 2025-03-09.

C. Zakka and 1 others. 2023. Almanac — retrieval-augmented language models for clinical medicine. NEJM AI, 2(3).

## Kiambatisho

## Kiambatisho A: Picha ya Skrini ya Streamlit

p07-01.png

Picha 2: Picha ya mfumo unaoendeshwa kwenye Streamlit pamoja na swali la mfano na pato.

## Kiambatisho B: Hifadhi ya GitHub

Msimbo kamili wa chanzo wa mradi huu unapatikana hapa: https://bit.ly/RAGDRUGINFOLANGUAGE
