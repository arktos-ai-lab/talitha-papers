> Machine translation (sw) of "InstructLR: A Scalable Approach to Create Instruction Dataset for Under-Resourced Languages" by Mamadou K. Keita, Sebastien Diarra, Christopher Homan, Seydou Diallo, https://aclanthology.org/2026.africanlp-main.3/, licensed Creative Commons Attribution 4.0 International (https://creativecommons.org/licenses/by/4.0/). Translation by Ernst van Gassen (Arktos AI Lab), made with open models (fix-deepseek-v4-pro, fix-qwen3.5-397b, glossary, madlad-7b, opus-mt, qwen3.6-27b); checked against the original by automated review, and sentences with errors were replaced by another open-model translation; not reviewed by a human; changes were made.

## InstructLR: Njia Inayoweza Kupanuliwa ya Kutengeneza Seti ya Data ya Maagizo kwa Lugha Zisizo na Rasilimali Nyingi

Mamadou K. Keita, Sebastien Diarra, Christopher Homan, Seydou Diallo

**Taasisi**  
Mamadou K. KEITA1, Sebastien Diarra2, Christopher Homan1, Seydou Diallo3  
1Rochester Institute of Technology, 2RobotsMali 3MALIBA-AI

## Muhtasari

Uzalishaji wa maandishi na viwango vya mazungumzo vinavyofaa kwa lugha zenye rasilimali chache (LRLs) bado ni changamoto kwa mifano mikubwa ya lugha (LLMs) ya hali ya sasa kusaidia. Hii ni hasa kutokana na ugumu wa kutengeneza seti za data za maagizo za ubora wa hali ya juu kwa LRLs, kikwazo kinachotawala katika lugha zinazozungumzwa kote barani Afrika na maeneo mengine. Mbinu za sasa, kama vile utafsiri wa kiotomatiki na uzalishaji wa data za sintetiki, mara nyingi hutoa matokeo ambayo hayana ufasaha au hata usawa wa kisarufi. Katika karatasi hii, tunatangaza InstructLR, mfumo mpya uliobuniwa kutengeneza seti za data za maagizo za ubora wa hali ya juu kwa LRLs. Njia yetu inachanganya uzalishaji wa maandishi unaosimamiwa na LLM na utaratibu wa kuchujia ubora wa tabaka mbili: tabaka la kuchujia la kiotomatiki linalotegemea kuongeza usindikaji wa taarifa (RAG)-kulingana na n-shot prompting, na tabaka la uthibitisho la binadamu katika mzunguko. Kwa kuchukua msukumo kutoka kwa viwango kama vile MMLU katika ufafanuzi wa kazi, InstructLR imesaidia uundaji wa viwango vitatu vya maagizo yenye vikoa vingi: ZarmaInstruct-50k, BambaraInstruct-50k, na FulfuldeInstruct-50k.

## 1 Utangulizi

Mifumo mikubwa ya lugha (LLMs) ina uwezo wa kufanya kazi nyingi, na mifumo ya hivi karibuni wakati mwingine inafanya vizuri zaidi kuliko binadamu, kulingana na lugha. Huwa hufanya kazi vibaya zaidi kwa lugha zenye rasilimali chache (LRLs), kama vile zile zinazozungumzwa barani Afrika na maeneo mengine, kuliko kwa lugha zenye rasilimali nyingi. Tofauti hii ya utendaji ni dhahiri kutokana na uwakilishi mdogo wa lugha hizi katika mafunzo ya awali na seti za data za fine-tuning. Ingawa LLMs kama vile GPT-4 (OpenAI et al., 2024) na Gemini (Team et al., 2024) zimefanya maendeleo katika uwezo wa milugha, lugha nyingi za LRLs bado hazisaidiwi vizuri, ikiwa ni hivyo kabisa.

Mbinu zilizopo za kushughulikia pengo hili pia zinakabiliwa na vikwazo vikubwa. Tafsiri ya mashine (MT) ya seti za data za fine-tuning kutoka lugha zenye rasilimali za juu katika LRLs mara nyingi huzalisha maandishi yasiyo ya kawaida ambayo hayawezi kukamata nuances maalum za lugha (Zhu et al., 2024). Uzazi wa data bandia mara nyingi husababisha maudhui ya hallucinated na ukosefu wa ufahamu wa kitamaduni (Guo na Chen, 2024). Gharama ya juu kidogo ya kuunda data ya maagizo iliyochorwa na binadamu kwa LRL inazidisha hali hiyo kuwa mbaya.

Tunatangaza InstructLR, mfumo mpya uliobuniwa kutengeneza seti za data za kufunza kwa maagizo za ubora wa hali ya juu kwa LRL kupitia njia iliyochanganywa inayolinganisha utomatiki na uthibitisho wa binadamu katika mzunguko. Tofauti na mbinu za tafsiri ya moja kwa moja ambazo mara nyingi hutoa matokeo yasiyo ya kawaida, InstructLR hutumia tafsiri katika hatua ya kizazi cha majibu ya maagizo, ambapo maagizo - mwanzoni katika lugha ya rasilimali ya juu (k.mf., Kifaransa) - hutafsiriwa kwa lengo la LRL pamoja na vipengele vingine vya matokeo. Hii inaruhusu mfano kuzalisha majibu yanayofaa kwa muktadha moja kwa moja katika lugha inayolengwa (kwa sababu maagizo ya rasilimali za juu na rasilimali za chini yatajumuishwa wakati wa uzalishaji wa majibu)-badala ya kutafsiri jozi kamili za maagizo-majibu. Michango yetu ni kama ifuatavyo:

Tunapendekeza InstructLR, mchakato wa kiwango kikubwa unaounganisha uzalishaji wa LLM, marekebisho yaliyotegemea RAG, na uthibitisho wa binadamu katika mzunguko ili kuzalisha data ya maagizo ya ubora wa hali ya juu kwa LRLs.

Tunatumia mfumo huu kuunda vipimo vitatu vya maagizo vya kiwango cha 50k, vyenye vikoa vingi: ZarmaInstruct-50k, BambaraInstruct-50k, na FulfuldeInstruct-50k-all chini ya leseni ya CC-BY-SA 4.0—na viungo vinapatikana hapa: https://huggingface.co/datasets/27Group/InstructLR_Generate_Datasets.

Tunafanya majaribio yanayolinganisha njia tatu za mafunzo: msingi wa sifuri-shoti (bila uboreshaji wa modeli), msingi wa MT-Seed (uboreshaji wa modeli kwenye maagizo yaliyotafsiriwa na mashine), na InstructLR (uboreshaji wa modeli kwenye pato la mfumo wetu). Ulinganisho huu unalenga kutenganisha ufanisi wa mfumo wetu dhidi ya njia za kutafsiri moja kwa moja.

Uchanganuzi wetu unajibu maswali matatu ya utafiti: (RQ1) LLM hufanyaje kazi za kufundisha kwa ajili ya LRLs bila kufanikiwa? (RQ2) Je, uboreshaji modeli kwenye seti za data za InstructLR unaboresha utendaji kwa kiasi gani ikilinganishwa na misingi ya MT? (RQ3) Je, mifano iliyopimwa na InstructLR inajitokeza vizuri kiasi gani kwenye kazi za mbele?

Utafiti wetu unaonyesha kuwa InstructLR inawezesha kufuata maagizo kwa ufanisi katika lugha ambazo hazikuwepo hapo awali, kwa kufikia alama za BLEU za 22.8 (Zarma), 30.1 (Bambara), na 28.9 (Fulfulde) ikilinganishwa na utendaji wa msingi karibu na sifuri. Zaidi ya hayo, mfumo huu unapunguza gharama za uundaji wa seti ya data kwa asilimia 88 kupitia uchujaji wa ubora wa kiotomatiki huku ukiweka ubora mzuri wa lugha, kama ilivyothibitishwa na wasemaji asilia walioipendelea matokeo ya InstructLR kuliko msingi wa tafsiri ya mashine katika asilimia 78-84 ya mulinganyo.

## 2 InstructLR

Tumeundaa InstructLR (Picha 1) ili kusaidia katika kuunda seti za data za maagizo maalum kwa lugha za kiwango cha chini (LRLs).

InstructLR inajumuisha hatua nyingi—zikiwemo: maagizo ya mbegu, uundaji wa jozi ya maagizo-jibu, ukaguzi wa ubora wa kiotomatiki, uthibitisho wa binadamu, na seti ya data ya mwisho—zilizopangwa kama mchakato mfuatano. Katika sehemu hii, tunaelezea kila hatua na kuonyesha jinsi zinavyofanya kazi pamoja kuzalisha data safi ya maagizo.

## 2.1 Maelekezo ya mbegu

Uchaguzi wa Mada Ili kuhakikisha kuwa seti ya data ya mwisho ni kamili na yenye faida kwa mafunzo ya mifumo, InstructLR huanza kwa kuchagua seti mbalimbali ya mada. Tunapata msukumo kutoka kwa viwango vilivyothibitishwa vya kazi nyingi kama vile MMLU (Hendrycks et al., 2021) kwa sababu hutoa mfumo ulio na muundo wa nyanja za maarifa na ujuzi wa kufikiri. Mchakato wetu wa uchaguzi unalenga usambazaji uliosawazishwa katika masafa pana ya maeneo. Hizi ni pamoja na nyanja za STEM (k.m., Fizikia, Hisabati, Sayansi ya Kompyuta), masomo ya kibinadamu (k.m., Historia, Sheria, Falsafa), na sayansi za kijamii. Lengo ni kuunda seti ya data inayounga mkono si kumbuka maarifa tu bali pia maendeleo ya uwezo wa mawazo changamano.

Uzalishaji wa Maagizo ya Mbegu Baada ya kukusanya orodha ya mada, maagizo ya mbegu huzalishwa kwa lugha yenye rasilimali nyingi. Njia hii ni marekebisho muhimu ya njia ya kujifunza (Wang et al., 2023) kwa mazingira ya LRL. Mzunguko wa kawaida wa kujielekeza mwenyewe hauwezekani kiufundi hapa, kwa sababu unahitaji mfano wa mwalimu wenye uwezo mkubwa wa kuzalisha katika lugha lengwa ili kuunda maagizo mapya—sharti la awali ambalo mifano ya sio haifikii kwa lugha kama Zarma. Njia yetu inapunguza hili kwa kutumia LLM kwa kazi inayoweza kufanya vizuri (kufikiria kwa Kifaransa). Chaguo la lugha yenye rasilimali nyingi linategemea uwepo wake katika eneo ambalo LRL lengwa hutumika—k.m., nchi zinazozungumza Kifaransa zitatumia Kifaransa.

Mchakato wa kuzalisha mbegu hutumia njia iliyobadilishwa ya kujieleza, ambapo tunapanga kidokezo cha muundo wa kuzalisha maagizo (angalia Sehemu I.1) ili kutoa maagizo mbalimbali yanayofaa kwa eneo husika. Tunajumuisha mifumo miwili ya udhibiti wa ubora ndani ya kidokezo: (1) Tunaongeza utofauti wa maagizo kwa kutumia vitendo tofauti vya agizo-kama vile, kueleza, kuelezea, kuchambua-ili kuzuia maagizo yanayorudiwa. (2) Harakati hiyo yatia ndani miongozo ya kuepuka matokeo yaliyo na maono, mambo ya kugusika, au ya kuanguka nje ya eneo la shabaha.

Matokeo ni kujengwa katika muundo JSONL, ambapo kila maagizo ni msingi juu ya mada moja.

## 2.2 Maelekezo-Response Pair

Mara baada ya mkusanyiko wa maagizo ya mbegu kuandaliwa, hatua inayofuata ni kuzalisha jozi za maagizo-majibu katika LRL inayolengwa. Hii inafanywa kwa kutumia LLM yenye uwezo wa msingi—uwezo wa kuzalisha matokeo ya wastani, lakini yanayokubalika—kuzalisha maudhui katika LRL lengwa.

LLM inapokea kidokezo kwa kutumia kiolezo cha kidokezo kilichopangwa-(angalia Sehemu I.2)-pamoja na mwongozo maalum wa kushughulikia hali za ncha mara nyingi zinazokutana wakati wa tafsiri kati ya lugha yenye rasilimali nyingi na lugha lengwa ya LRL, na vigezo vingine kama vile urefu wa jibu. Maagizo ya mbegu yanawezesha mfumo kutafsiri maagizo kwa LRL na kuzalisha majibu moja kwa moja katika LRL, yakiongozwa na maagizo ya rasilimali nyingi na maagizo ya LRL—tofauti na mbinu za MT zinazotafsiri vipande vilivyolinganishwa tayari. Kifaa hiki kinajumuisha vikwazo vya wazi vinavyoshughulikia: (1) Uboreshaji wa maneno: kanuni za kusimamia istilahi za kiufundi, majina halisi, na istilahi maalum za eneo ambazo huenda hazina usawa wa moja kwa moja katika LRL lengwa. (2) Kipaumbele cha kueleweka: mwongozo wa kupa kipaumbele kwa kueleweka na uaminifu kuliko tafsiri ya neno kwa neno. (3) Lugha ina mipaka hususa: kuna miongozo hususa ya lugha ambayo haiwezi kutolewa kwa ujumla.

p03-01.png

Picha 1: Mchakato wa InstructLR wa kuunda seti za data za uboreshaji wa maagizo za ubora wa juu kwa lugha za chini za rasilimali (LRLs). Mchakato huanza na uchaguzi wa mada na unamalizwa na pato la mwisho.

Kwa kazi za kufikiria, maagizo pia huomba sehemu ya mnyororo wa mawazo (CoT) katika LRL inayolengwa na kuhakikisha kuwa majibu yaliyozalishwa yanajumuisha hatua za kufikiria wazi katika LRL.

Hatua hii inatoa manuskripti zilizopangwa kwa uga muhimu wa metadata, kama ilivyonyeshwa kwenye Jedwali 11. Kila tasodari inajumuisha maagizo asilia katika lugha yenye rasilimali nyingi, maagizo yaliyotafsiriwa katika LRL lengwa, jibu lililotengenezwa katika LRL lengwa, na, kwa ajili ya shughuli za kufikiri, maelezo ya CoT—ikiwa ni shughuli za kufikiri—katika LRL lengwa.

## 2.3 Uchujaji wa Ubora wa Tabaka Mbili

Msururu wa awali uliotengenezwa na LLM mara nyingi huwa na kutokuwa na mstari wa uwanja, matatizo ya mtiririko, na makosa ya ukweli—hasa kwa LRL zenye ufikivu mdogo katika data ya mafunzo ya awali. Ili kutoa seti ya data yenye kiwango cha makosa kilichopunguzwa huku ikibaki juhudi za binadamu zinazoweza kubebwa, tulitekeleza mstari wa ubora wa tabaka mbili unaochanganya tathmini ya ubora wa kiotomatiki na ule unaosimamiwa na binadamu.

Tabaka la 1: Ukaguzi wa Ubora wa Kiotomatiki Ukaguzi wa kiotomatiki wa Retrieval-Augmented Generation (RAG) hushughulikia rasimu kwa kutumia msingi wa maarifa ya sentensi safi, sheria za sarufi, na kamusi za LRL. Ili kuweka msingi wa tathmini ya ubora ya kiotomatiki, kichunguzi cha RAG kunataja habari muhimu ili kuongoza mapendekezo ya marekebisho ya LLM, na kuhakikisha kuwa kila marekebisho yanafuata sheria za lugha za LRL. Kwa kutumia uagizaji wa n-shot ulioelezewa kwa undani, inapendekeza marekebisho au kuashiria manukuu kwa ukaguzi wa binadamu. Wakati RAG inafanikiwa kurekebisha muswada, inaonyeshwa kama "kipaumbele cha chini" kwa tathmini ya binadamu. Ikiwa RAG itatangaza muswada kuwa na matatizo lakini haiwezi kupendekeza marekebisho, itatambuliwa kama "kipaumbele cha juu" kwa ajili ya tathmini ya binadamu. Masimulizi yasiyokuwa na matatizo yaliyogunduliwa yanakubaliwa kama yalivyo.

Sehemu ya RAG ni rahisi wakati LLM inayotumika kwa ukaguzi ina uwezo wa wastani katika LRL. Kwa LRL ambazo hazina "msaada" wa LLM, mbinu mbadala za tabaka la kiotomatiki zingehitajika; na kwa LRL ambapo LLM tayari zina uwezo mkubwa, maingizo rahisi yanaweza kutosha kwa ukaguzi wa kiotomatiki.

Safu ya 2: Uthibitishaji wa Binadamu Timu ya wasemaji wa asili huchunguza rasimu zilizopigwa bendera au kurekebishwa na mfumo wa RAG. Mkataba wa uthibitishaji wa binadamu unatofautiana kulingana na lugha. Hata hivyo, lengo kuu ni kutathmini sarufi, uandishi, na ufasaha. Mipango yote iliyorekebishwa na kuthibitishwa kisha huwekwa kama JSONL.

InstructLR imeundwa kuwa na utambulisho wa lugha, ikihitaji ubadilishaji mdogo tu ili kuweka lengo kwenye LRL mpya. Moduli ya muundo inaruhusu vipengele kuboreshwa au kubadilishwa kulingana na muktadha.

## 3 Uundaji na Uchambuzi wa Seti ya Data

Ili kuonyesha ufanisi wa InstructLR katika kutengeneza seti za data za maagizo, tunaoripoti matumizi yetu yake kutengeneza seti ya data kwa lugha ya Zarma, lugha ya Afrika Magharibi inayozungumzwa na watu zaidi ya milioni sita (Keita et al., 2024).

## 3.1 Maagizo ya mbegu

Katika hatua hii, tulichagua mada 20—zilizooreshwa pamoja na maelezo katika Jedwali 10—na kuendelea na uundaji wa maagizo. Kwa kuwa Zarma inapatikana pamoja na Kifaransa katika matumizi ya kila siku (Keita et al., 2024), tulichagua Kifaransa kama lugha kuu ya kuunda maagizo ya mbegu, na mfano wa Kifaransa unaofaa: mfano wa Mistral 7b (Jiang et al., 2023). Kisha tulitengeneza maagizo ya Kifaransa kwa kila mada na kugawanya sawasawa kati ya mada hizo (≈ 5% kwa kila mada).

## 3.2 Muswada Kizazi

Mara tu baada ya kuwekewa maagizo ya mbegu za Ufaransa pamoja na mada zao zinazohusika, tuliendelea kutokeza michoro ya kwanza ya jozi za mbegu za mafunzo huko Zama. Ili kufikia hili, tulipima mifano kadhaa-Gemini 2.5 Pro, GPT 4.o, na Llama 3.3 (Grattafiori et al., 2024)-ili kubaini ni upi ulionyesha uelewa unaokubalika kwa kiwango fulani wa Kizarma.

Sisi kuchaguliwa Gemini 2.5 Pro kutokana na uelewa wake wa msingi wa Zarma. Ingawa haikuwa kamili, ilishinda mifano mingine katika kuzalisha maandishi ya Zarma yenye uhusiano na hallucinations chache.

Tulirekebisha tempanyo (ona Sehemu I.2) ya Gemini na tukatia ndani miongozo hususa ifuatayo ili kushughulikia visa vinavyoweza kutokea wakati wa kutafsiri kati ya Kifaransa na Zama. Haya ni pamoja na:

Kushughulikia nomino na maneno ya mkopo: Tuliagiza kiolezo hicho kisibadili nomino zifaazo. Kwa mfano, majina ya watu, miji kama Niamey, au nchi kama Niger yanapaswa kubaki kama yalivyo, yakiandikwa kwa herufi za fonetiki za lugha inayolengwa. Vivyo hivyo, neno la kawaida la Kifaransa la mkopo ambalo tayari lilieleweka katika lugha ya Zama, mfano huo ulikusudiwa kudumisha umbo lililotumiwa kwa ukawaida.

Maneno ya kisayansi au ya kiufundi: Ikiwa maandishi yaliyoingizwa yalikuwa na maneno ya kisayansi au ya kiufundi ambayo hayakuwa na maana ya moja kwa moja, inayojulikana kwa kawaida katika Zarma - kwa mfano, neno kama "photosynthesis" au "algorithm" - maagizo yalikuwa kuhifadhi neno la awali bila kubadilika. Kanuni sawa hutumika kwa mambo kama vile majina ya vitabu, nk. Lengo lilikuwa kuepuka kubuni maneno mapya ambayo hayakueleweka.

Usimamizi wa maneno ya Kifaransa yasiyojulikana: Kwa maneno ya Kifaransa katika ingizo ambayo mfumo ulihitaji kutumia katika pato lakini yanaweza kutokuwa na sawa sanifu au mkopo wa kawaida katika lugha ya lengo, tuliruhusu mchakato wa uanaharakati wa sauti. Hii inamaanisha kwamba mfano ulikuwa na uwezo wa "Kufaransa" neno—kukiuandika kwa herufi za sauti za lugha lengwa kulingana na matamshi yake ya Kifaransa. Mfano mzuri wa hili unaweza kuwa neno la Kifaransa "politique," ambalo linaweza kuandikwa kama "politik" katika lugha za Zarma au Bambara, ikiwa hii inalingana na jinsi maneno kama hayo hupigwa na kuandikwa kwa sauti kwa kawaida. Hii ilipendelea kuliko kuacha dhana hiyo au kufanya tafsiri moja kwa moja ambayo inaweza kuwa si sahihi.

## 3.3 Tathmini ya Ubora

Ujenzi wa msingi wa maarifa: Mkaguzi wetu wa RAG alitumia msingi wa maarifa wa sentensi safi 3,000 kutoka kwa seti ya data ya Feriji (Keita et al., 2024), kanuni 20 za sarufi za Kizarma kila moja ikifuatiwa na mifano, na kamusi elezo za lugha mbili, zote zikiwa zimehifadhiwa kwa kutumia kiashiria kizito cha FAISS (Douze et al., 2025). Msingi huu wa maarifa uliwezesha mfumo kutafsiri na kutathmini rasimu kwa usahihi mkubwa.

Muundo wa msingi: Tulitegemea muundo wa Gemini 2.0 flash kwa RAG yetu. Kama sababu ya kuchagua Gemini 2.5 Pro kwa uzalishaji wa manuskripti, uchaguzi wa muundo unaelekezwa na ukweli kwamba muundo tayari una uelewa wa msingi wa lugha.

Maelezo kamili ya kichunguzi cha RAG chetu yanaelezewa katika Sehemu C.

Baada ya kuchakata seti ya data ya manukuu 50,000, manukuu 4,563 yalibainishwa kama ya kipaumbele cha juu—uwiano wa 9.126% wa seti ya data—huku 2,535 zikirekebishwa kwa mafanikio na RAG, zikiangaliwa kama za kipaumbele cha chini (5.07%). Rasimu 42,902 zilizobaki zilikubaliwa bila marekebisho.

## 3.3.1 Tathmini ya Binadamu

Annotator pool: Tuliajiri wafanyakazi wa kujitolea watano ambao wote ni wasemaji wa asili wa lugha ya Kizarma wenye uzoefu wa kusoma na kuandika lugha hiyo. Kabla ya kuanza kazi, waandishi wa maelezo walipata mafunzo mafupi kuhusu: kazi ya kuandika maelezo yenyewe, jinsi ya kutumia zana, na ni aina gani za marekebisho zinazokubalika. Aidha, tulipima mkataba wa ki-annotator kwa kutumia Krippendorff ya Alpha, na kupata alama ya 0.793 juu ya sampuli 351 kutoka seti annoted. Matokeo ya tathmini yameonyeshwa katika Jedwali la 1.

Matokeo ya tathmini: Kama ilivyoonyeshwa katika Jedwali 1, miongoni mwa sampuli 4,563 zilizopewa kipaumbele, masuala makuu yaliyobainika ni matatizo ya ufasaha (56.40%), ikifuatiwa na makosa ya matumizi mabaya ya viambishi (24.14%) na makosa ya usawa wa muda (19.46%). Katika sampuli 2,535 zenye kipaumbele cha chini, 1,978 (78.028%) tayari zilikuwa sahihi licha ya kuonyeshwa na mfumo wa kielektroniki, huku 557 zilizobaki (21.97%) zikihitaji marekebisho madogo tu ya kisarufi ambayo hayakuathiri uelewaji.

## 3.4 ZarmaInstruct-50k dataset

Kufuatia mchakato wa InstructLR, tulitengeneza ZarmaInstruct-50k, benchimaki ya maagizo ya kwanza yenye vikoa vingi katika lugha ya Zarma. Seti ya data hii inaundwa na jozi 50,000 za maagizo-jibu zinazofunika mada 20 tofauti (kama ilivyonyeshwa kwenye Jedwali 10). Jedwali 1 linaonyesha takwimu za ZarmaInstruct-50k.

## 3.5 Upanuzi hadi Kibambara na Kifulfulde

Ili kuthibitisha asili isiyo na lugha na uwezo wa kupanuka wa mfumo wetu, tulitumia mchakato kamili wa InstructLR kwa lugha mbili za ziada za Afrika Magharibi zenye rasilimali ndogo: Bambara na Fulfulde. Tulihifadhi njia kuu ya utaratibu iliyotumika kwa Zarma, tukizalisha jozi 50,000 za maagizo-jibu kwa kila lugha kwa kutumia mada za mbegu zinazofanana na Kifaransa kama lugha yenye rasilimali nyingi. Lengo lilikuwa ni kuthibitisha kwamba mfumo huo unaweza kutumika tena kwa ufanisi kwa mabadiliko madogo sana.

Mchakato huo ulitoa viwango vipya viwili vya kiwango kikubwa: BambaraInstruct-50k na FulfuldeInstruct-50k. Msururu wa awali wa wasifu uliotengenezwa na Gemini 2.5 Pro ulionyesha mifumo ya makosa yanayolingana na yale yaliyotazamiwa katika Zarma—ikiwemo matatizo madogo ya utulivu na Uzushi wa kiwango cha neno mara kwa mara, ambayo inagusia hitaji la mfumo wa kuchuja ubora wa tabaka mbili kutatua makosa haya.

Maelezo zaidi kuhusu mchakato wa uzalishaji, tathmini ya ubora wa bidhaa ghafi, na takwimu kamili za dataset kwa Bambara na Fulfulde zinatolewa katika Sehemu ya D.

## 4 Majaribio

Sisi kutathmini InstructLR kupitia majaribio ya kimfumo kwamba kutathmini wote pato ubora na downstream kazi utendaji.

Mipangilio ya Majaribio Tunathibitisha Programu huria sita katika viwango tofauti vya vigezo: Gemma-3-270M, Gemma-3-1B, Gemma-3-4B (Team et al., 2025), Llama-3.1-8B (Grattafiori et al., 2024), Mistral-7B-Instruct-v0.3, na Phi-4 (Abdin et al., 2024). Kwa kila lugha, tuligawanya data zetu 50 katika jozi 49,000 za mafunzo na jozi 1,000 za majaribio kwa ajili ya ukaguzi.

Kwa baselines, Sisi kulinganisha dhidi ya baselines mbili; Zero-Shot Baseline: Kila mfano msingi tathmini juu ya seti mtihani bila fine-tuning. Msingi wa MT-Seed: Ili kutenganisha athari ya mchakato wetu wa uzalishaji, tunatengeneza ulinganisho uliochongwa kwa kutumia MT moja kwa moja ya maagizo yetu ya mbegu ya Kifaransa. Tunafanya urekebishaji wa Llama-3.1-8B (mfumo wetu bora zaidi katika lugha zote zilizojaribiwa kabla ya ule wa MT) kwenye seti za data zilizotengenezwa kwa kutafsiri maagizo 50,000 ya kizazi cha Kifaransa yakiwa sawa kwa kutumia MADLAD-400 (Kudugunta et al., 2023)-kwa sababu MADLAD ndiyo mfumo pekee unaojulikana (hadi tarehe hii) unaounga mkono lugha tatu za majaribio haya. Njia hii inaepuka mkanganyiko unaosababishwa na maagizo maalum ya utamaduni katika seti za data zilizopo kama vile Alpaca (Taori et al., 2023).

Sisi kutumia unsloth (Daniel Han na timu, 2023) na QLoRA (Dettmers et al., 2023) kwa ufanisi fine-tuning. Vigezo vya mafunzo vinajumuisha: kiwango cha kujifunza cha 2e-5, epoka 3, na majibu ya CoT yakiwemo kama malengo yaliyosimamiwa. Tunahakikisha hakuna mwingiliano kati ya seti za mafunzo na seti za majaribio.

Tathmini Otomatiki Jedwali 2 linaonyesha matokeo kwenye seti za majaribio zilizohifadhiwa kwa kutumia vipimo vya BLEU (Papineni et al., 2002), ROUGE-L (Lin, 2004), na METEOR (Banerjee na Lavie, 2005). Utendaji wa zero-shot unaonyesha upungufu wa LLMs za sasa kwa lugha hizi, na alama karibu na sifuri katika mifano yote-ambayo inathibitisha kwamba Zarma, Bambara, na Fulfulde ni ndogo au hazijafunikwa na mifano inayotumika kwa mafunzo.

Fine-tuning juu ya InstructLR dataset inazalisha uboreshaji muhimu. Mfano bora (Llama-3.1-8B na InstructLR) unapata BLEU 22.8 kwa lugha ya Kizarma, 30.1 kwa lugha ya Kibambara, na 28.9 kwa lugha ya Kifulfulde. Matokeo haya yanaonyesha kwamba mfumo wetu unawezesha uwezo wa kufuata maagizo kwa ufanisi katika lugha ambazo hapo awali hazikuwekwa wazi kwa uwezo wao wa kutoa majibu yanayofaa katika lugha hizi. Msingi wa MT-Seed unafikia alama za wastani (katika masafa ya 2.1-3.3) lakini hufikia kiwango cha utendaji wa InstructLR. InstructLR inafikia alama nzuri katika lugha zote, na Bambara na Fulfulde zikionyesha viwango vya juu hasa (katika masafa ya 4.0-4.2). Matokeo ya chini kidogo ya Zarma (2.9-3.7) yanaonyesha muundo mgumu zaidi wa sarufi na vigezo vyetu vya tathmini wakati wa mchakato wa uthibitishaji wa binadamu.

Jedwali 1: Sifa za Seti ya Data ZarmaInstruct-50k na Tathmini ya Ubora. * Asilimia ya manuskripti za kipaumbele cha juu (4,563). † Asilimia ya manuskripti za kipaumbele cha chini (2,535).

p06-01.png

## 4.1 Tathmini ya Kazi za Mwisho

Ili kutathmini matumizi ya vitendo zaidi ya maagizo yafuatayo, sisi kutathmini mifano juu ya Named Entity Recognition (NER). Tulitengeneza data za NER za taarifa 1,000 kwa lugha kila moja na alama za watu, mahali, na mashirika. Mifano ilihimizwa kutoa vikundi kwa kutumia zero-shot prompting bila kazi maalum fine-tuning. Sisi tathmini kwa kutumia usahihi mechi halisi na macroaveraged F1 alama.

Jedwali 4 linaonyesha kuwa mifano iliyofundishwa na InstructLR inaonyesha uwezo mkubwa wa ujumuishaji kwenye kazi zinazofuata. InstructLR inapata matokeo sahihi ya mechi ya 41.2% (Zarma), 54.4% (Bambara), na 50.6% (Fulfulde), ikizidi viwango vya msingi vya zero-shot (9-13% range) na viwango vya msingi vya MT-Seed (27-37% range).

Maboresho juu ya misingi ya MT-Seed (ongezeko la pointi 13-17 za asilimia) hubainisha kuwa njia yetu ya kuchuja ubora hutoa data ya mafunzo thabiti zaidi inayoruhusu ujumuishaji bora wa kazi.

## 5 Mjadala

Matokeo ya majaribio yetu yanaonyesha kuwa InstructLR inafanikiwa kuunda seti za data za maagizo zinazofaa kwa lugha zinazokosa rasilimali. Majaribio yanathibitisha kuwa mifano iliyofanywa kufaa kwa lugha zetu.

Msingi wa MT-Seed unafanya kazi vibaya kuliko InstructLR katika lugha zote. Kwenye Zarma, InstructLR inafanya kazi vizuri kuliko MT-Seed kwa pointi 9.3 za BLEU (22.8 dhidi ya 13.5).

Tathmini ya Binadamu Tunafanya tathmini kamili ya binadamu kwa kutumia wasemaji asilia na modeli yetu yenye utendaji bora (Llama-3.1-8B yenye InstructLR) katika viwango vitatu vya tathmini.

Tathmini ya Mapendeleo ya Jozi Mzungumzaji asilia wawili kwa lugha kila moja walilinganisha kwa kujitegemea matokeo ya mfumo kwenye kidokezo 500 zilizochaguliwa kwa nasibu kutoka kwenye seti zetu za majaribio. Wachunguzi walichagua kati ya vitolewaji vya mfumo au vifungo vyenye kutia alama wakati vitokezwavyo vilikuwa sawasawa katika ubora.

Jedwali 3 linaonyesha mapendeleo makubwa kwa InstructLR katika lugha zote. Dhidi ya misingi ya sifuri-shot, InstructLR inashinda katika 89.2% ya ushindani wa Zarma, 94.0% ya ushindani wa Bambara, na 91.8% ya ushindani wa Fulfulde. Viwango vya juu vya kufungwa na viwango vya msingi vya zero-shot (4-6%) huonyesha kesi ambapo mifumo yote miwili ilizalisha matokeo machache au hakuna matokeo halali. Wakati inapolingishwa na misingi ya MT-Seed, InstructLR inabaki na faida kwa viwango vya ushindi vya 78.4% (Zarma), 83.6% (Bambara), na 80.8% (Fulfulde). Margini ndogo dhidi ya MT-Seed inaakisi kwamba mifumo yote miwili hutoa pato lenye mtiririko, lakini InstructLR inaonyesha ubora wa lugha na ukufaa wa hali ya juu.

Wazungumzaji asilia walipima majibu 500 kwa kila itifaki katika vipengele vitatu vya ubora kwa kutumia vipimo vya alama 5: ufasaha, usahihi, na umuhimu.

Jedwali 4 linaonyesha faida za ubora kwa InstructLR katika mambo yote na lugha zote. Viwango vya msingi vya zero-shot vinapata alama duni (1.1-1.6) kutokana na takwimu kufikia uboreshaji muhimu juu ya viwango vya msingi vya zero-shot na MT. Zaidi ya hayo, mafanikio ya utendaji katika lugha tatu tofauti—Zarma, Bambara, na Fulfulde—yanathibitisha muundo usiotegemea lugha wa mfumo huu.

p07-01.png

Jedwali 2: Matokeo ya majaribio yaliyotegemea vipimo. G = Gemma-3, L = Llama-3.1-8B, R-L = ROUGE-L, MTR = METEOR.

Sehemu muhimu nyuma ya ufanisi wa mfumo huu ni mifumo yake ya kuchuja ubora yenye tabaka mbili. Tabaka la kiotomatiki linalotegemea RAG linachakata sehemu kubwa ya data (85.8%) bila mchango wa binadamu, jambo ambalo linawezesha moja kwa moja kupunguzwa kwa gharama kwa asilimia 88 ikilinganishwa na uainishaji kamili wa binadamu (angalia Sehemu F). Usawa huu hufanya uundaji wa seti kubwa za data kuwa na uwezekani wa kiuchumi. Ubora wa data inayotokana unathibitishwa na utendaji wa juu katika vipimo vya kiotomatiki—ambapo uboreshaji modeli hutoa alama za BLEU za hadi 22.8 (Zarma), 30.1 (Bambara), na 28.9 (Fulfulde) kutoka kwenye msingi wa karibu sifuri.

Tathmini ya kibinadamu inaongeza mkazo zaidi kwa matokeo haya. Wazungumzaji asilia walionyesha upendeleo mkubwa kwa matokeo ya InstructLR juu ya viwango vya msingi katika 78-94% ya kulinganisha. Pia, mfano uliofundishwa kwenye ZarmaInstruct unapata alama ya 41.2% ya usahihi kwenye kazi ya NER ya zero-shot, uboreshaji mkubwa juu ya viwango vya msingi. Matokeo haya yanapendekeza kuwa dataset kutoka InstructLR inaweza kutumika kama rasilimali za msingi kwa ajili ya maombi ya dunia halisi.

p07-02.png

Jedwali 3: Matokeo ya jaribio la mapendeleo ya binadamu. Tathmini ya binadamu na MT-Seed ziliendeshwa kwa kutumia mfumo wetu bora zaidi (Llama-3.1-8B yenye InstructLR).

Kwa jumla, matokeo haya yanaweka InstructLR kama muundo wenye ufanisi na wa kiuchumi katika kuunda maelekezo mengi ya dataset kwa LRLs, na hivyo kufungua fursa zaidi za utafiti kwa lugha hizi.

## 6 Hitimisho na Kazi ya Baadaye

Makala hii inaleta InstructLR, mfumo wa kuzalisha seti za data za maelekezo ya ubora wa juu kwa lugha za rasilimali za chini. Kazi yetu inashughulikia pengo la muhimu la data linalozuia utendaji wa LLM katika lugha hizi. Kwa kutumia mnyororo huu, tulitengeneza vipimo vitatu vya kiwango cha 50k: ZarmaInstruct-50k, BambaraInstruct-50k, na FulfuldeInstruct-50k. Chujio cha ubora cha tabaka mbili cha mfumo huo, ambacho unaochanganya ukaguzi unaotegemea RAG na uthibitisho wa binadamu, hubadilisha makosa kwa ufanisi huku ikisimamia gharama. Majaribio yetu kuonyesha kwamba fine-tuning juu ya seti hizi data inaruhusu open-source mifano ya kufuata maelekezo katika lugha lengo, kuonyesha uboreshaji mkubwa juu ya wote zero-picha na mashine-tafsiri baselines.

Kazi ya baadaye italenga katika maeneo kadhaa muhimu. Tunalenga kupunguza utegemezi wa mfumo huo kwa LLM za biashara ili kuongeza ufikivu wake. Pia, tunapanga kupanua InstructLR kwa lugha mpya 12, ikiwa ni pamoja na zile zenye lugha za mawasiliano za rasilimali nyingi tofauti na zile zisizo na ufikaji wowote wa LLM uliopo. Hatimaye, tutafanya kazi ya kuendeleza zaidi ya kisasa automatisering ubora tathmini mbinu. Maboresho haya yatalenga sheria tata za sarufi na lengo la kuboresha ugunduzi wa kutofautiana kwa ukweli au utamaduni.

Jedwali 4: Ukadiriaji wa ubora na binadamu na NER ya kazi ya mkondo wa chini. Jaribio la NER liliendeshwa kwa kutumia mfano wetu bora kutoka tathmini ya kiotomatiki: (Llama-3.1-8B na InstructLR) (angalia Jedwali 2)

(a) Viwango vya ubora wa binadamu.

p08-01.png

## Maelezo

1 Hatua hii inafanya kazi tu ikiwa LLM iliyochaguliwa ina uwezo wa msingi wa kuzalisha katika LRL lengwa. La sivyo, habari inayotokezwa ingekuwa matokeo yasiyoweza kutambulika.

2 Wote maagizo 50,000 walikuwa kusindika, na snapshot ya matokeo ni kuonyeshwa katika Jedwali 11.

(b) NER (ulinganisho sahihi na macro-F1).

p08-02.png

## Marejeo

Marah Abdin, Jyoti Aneja, Harkirat Behl, Sébastien Bubeck, Ronen Eldan, Suriya Gunasekar, Michael Harrison, Russell J. Hewett, Mojan Javaheripi, Piero Kauffmann, James R. Lee, Yin Tat Lee, Yuanzhi Li, Weishung Liu, Caio C. T. Mendes, Anh Nguyen, Eric Price, Gustavo de Rosa, Olli Saarikivi, and 8 others. 2024. Phi-4 technical report. Preprint, arXiv:2412.08905.

David Ifeoluwa Adelani, Jade Abbott, Graham Neubig, Daniel D'souza, Julia Kreutzer, Constantine Lignos, Chester Palen-Michel, Happy Buzaaba, Shruti Rijhwani, Sebastian Ruder, Stephen Mayhew, Israel Abebe Azime, Shamsuddeen Muhammad, Chris Chinenye Emezue, Joyce NakatumbaNabende, Perez Ogayo, Anuoluwapo Aremu, Catherine Gitau, Derguene Mbaye, and 42 others. 2021. Masakhaner: Named entity recognition for african languages. Preprint, arXiv:2103.11811.

Tuka Alhanai, Adam Kasumovic, Mohammad Ghassemi, Aven Zitzelberger, Jessica Lundin, and Guillaume Chabot-Couture. 2024. Bridging the gap: Enhancing llm performance for low-resource african languages with new benchmarks, fine-tuning, and cultural adjustments. Preprint, arXiv:2412.12417.

Satanjeev Banerjee and Alon Lavie. 2005. METEOR: An automatic metric for MT evaluation with improved correlation with human judgments. In Proceedings of the ACL Workshop on Intrinsic and Extrinsic Evaluation Measures for Machine Translation and/or Summarization, pages 65-72, Ann Arbor, Michigan. Association for Computational Linguistics.

Pinzhen Chen, Shaoxiong Ji, Nikolay Bogoychev, Andrey Kutuzov, Barry Haddow, and Kenneth Heafield. 2024. Monolingual or multilingual instruction tuning: Which makes a better alpaca. In Findings of the Association for Computational Linguistics: EACL 2024, pages 1347-1356, St. Julian's, Malta. Association for Computational Linguistics.

Michael Han Daniel Han and Unsloth team. 2023. Unsloth.

DeepSeek-AI, Aixin Liu, Bei Feng, Bing Xue, Bingxuan Wang, Bochao Wu, Chengda Lu, Chenggang Zhao, Chengqi Deng, Chenyu Zhang, Chong Ruan, Damai Dai, Daya Guo, Dejian Yang, Deli Chen, Dongjie Ji, Erhang Li, Fangyun Lin, Fucong Dai, and 181 others. 2025. Deepseek-v3 technical report. Preprint, arXiv:2412.19437.

Tim Dettmers, Artidoro Pagnoni, Ari Holtzman, and Luke Zettlemoyer. 2023. Qlora: Efficient fine-tuning of quantized llms. Preprint, arXiv:2305.14314.

Matthijs Douze, Alexandr Guzhva, Chengqi Deng, Jeff Johnson, Gergely Szilvasy, Pierre-Emmanuel Mazaré, Maria Lomeli, Lucas Hosseini, and Hervé Jégou. 2025. The faiss library. Preprint, arXiv:2401.08281.

Aaron Grattafiori, Abhimanyu Dubey, Abhinav Jauhri, Abhinav Pandey, Abhishek Kadian, Ahmad AlDahle, Aiesha Letman, Akhil Mathur, Alan Schelten, Alex Vaughan, Amy Yang, Angela Fan, Anirudh Goyal, Anthony Hartshorn, Aobo Yang, Archi Mitra, Archie Sravankumar, Artem Korenev, Arthur Hinsvark, and 542 others. 2024. The llama 3 herd of models. Preprint, arXiv:2407.21783.

Xu Guo and Yiqiang Chen. 2024. Generative ai for synthetic data generation: Methods, challenges and the future. Preprint, arXiv:2403.04190.

Dan Hendrycks, Collin Burns, Steven Basart, Andy Zou, Mantas Mazeika, Dawn Song, and Jacob Steinhardt. 2021. Measuring massive multitask language understanding. Preprint, arXiv:2009.03300.

Albert Q. Jiang, Alexandre Sablayrolles, Arthur Mensch, Chris Bamford, Devendra Singh Chaplot, Diego de las Casas, Florian Bressand, Gianna Lengyel, Guillaume Lample, Lucile Saulnier, Lélio Renard Lavaud, Marie-Anne Lachaux, Pierre Stock, Teven Le Scao, Thibaut Lavril, Thomas Wang, Timothée Lacroix, and William El Sayed. 2023. Mistral 7b. Preprint, arXiv:2310.06825.

Mamadou Keita, Elysabhete Ibrahim, Habibatou Alfari, and Christopher Homan. 2024. Feriji: A FrenchZarma parallel corpus, glossary & translator. In Proceedings of the 62nd Annual Meeting of the Association for Computational Linguistics (Volume 4: Student Research Workshop), pages 1-9, Bangkok, Thailand. Association for Computational Linguistics.

Sneha Kudugunta, Isaac Caswell, Biao Zhang, Xavier Garcia, Christopher A. Choquette-Choo, Katherine Lee, Derrick Xin, Aditya Kusupati, Romi Stella, Ankur Bapna, and Orhan Firat. 2023. Madlad-400: A multilingual and document-level large audited dataset. Preprint, arXiv:2309.04662.

Chin-Yew Lin. 2004. ROUGE: A package for automatic evaluation of summaries. In Text Summarization Branches Out, pages 74-81, Barcelona, Spain. Association for Computational Linguistics.

Youmi Ma, Sakae Mizuki, Kazuki Fujii, Taishi Nakamura, Masanari Ohi, Hinari Shimada, Taihei Shiotani, Koshiro Saito, Koki Maeda, Kakeru Hattori, Takumi Okamoto, Shigeki Ishida, Rio Yokota, Hiroya Takamura, and Naoaki Okazaki. 2025. Building instruction-tuning datasets from human-written instructions with open-weight large language models. Preprint, arXiv:2503.23714.

Niklas Muennighoff, Thomas Wang, Lintang Sutawika, Adam Roberts, Stella Biderman, Teven Le Scao, M Saiful Bari, Sheng Shen, Zheng Xin Yong, Hailey Schoelkopf, Xiangru Tang, Dragomir Radev, Alham Fikri Aji, Khalid Almubarak, Samuel Albanie, Zaid Alyafeai, Albert Webson, Edward Raff, and Colin Raffel. 2023. Cross-lingual generalization through multitask fine-tuning. In Proceedings of the 61st Annual Meeting of the Association for Computational Linguistics (Volume 1: Long Papers), pages 15991-16111, Toronto, Canada. Association for Computational Linguistics.

OpenAI, Josh Achiam, Steven Adler, Sandhini Agarwal, Lama Ahmad, Ilge Akkaya, Florencia Leoni Aleman, Diogo Almeida, Janko Altenschmidt, Sam Altman, Shyamal Anadkat, Red Avila, Igor Babuschkin, Suchir Balaji, Valerie Balcom, Paul Baltescu, Haiming Bao, Mohammad Bavarian, Jeff Belgum, and 262 others. 2024. Gpt-4 technical report. Preprint, arXiv:2303.08774.

Kishore Papineni, Salim Roukos, Todd Ward, and WeiJing Zhu. 2002. Bleu: a method for automatic evaluation of machine translation. In Proceedings of the 40th Annual Meeting of the Association for Computational Linguistics, pages 311-318, Philadelphia, Pennsylvania, USA. Association for Computational Linguistics.

Victor Sanh, Albert Webson, Colin Raffel, Stephen H. Bach, Lintang Sutawika, Zaid Alyafeai, Antoine Chaffin, Arnaud Stiegler, Teven Le Scao, Arun Raja, Manan Dey, M Saiful Bari, Canwen Xu, Urmish Thakker, Shanya Sharma Sharma, Eliza Szczechla, Taewoon Kim, Gunjan Chhablani, Nihal Nayak, and 22 others. 2022. Multitask prompted training enables zero-shot task generalization. Preprint, arXiv:2110.08207.

Rohan Taori, Ishaan Gulrajani, Tianyi Zhang, Yann Dubois, Xuechen Li, Carlos Guestrin, Percy Liang, and Tatsunori B. Hashimoto. 2023. Stanford alpaca: An instruction-following llama model. https://github.com/tatsu-lab/stanford_alpaca.

Gemini Team, Rohan Anil, Sebastian Borgeaud, JeanBaptiste Alayrac, Jiahui Yu, Radu Soricut, Johan Schalkwyk, Andrew M. Dai, Anja Hauth, Katie Millican, David Silver, Melvin Johnson, Ioannis Antonoglou, Julian Schrittwieser, Amelia Glaese, Jilin Chen, Emily Pitler, Timothy Lillicrap, Angeliki Lazaridou, and 1331 others. 2024. Gemini: A family of highly capable multimodal models. Preprint, arXiv:2312.11805.

Gemma Team, Aishwarya Kamath, Johan Ferret, Shreya Pathak, Nino Vieillard, Ramona Merhej, Sarah Perrin, Tatiana Matejovicova, Alexandre Ramé, Morgane Rivière, Louis Rouillard, Thomas Mesnard, Geoffrey Cideron, Jean bastien Grill, Sabela Ramos, Edouard Yvinec, Michelle Casbon, Etienne Pot, Ivo Penchev, and 197 others. 2025. Gemma 3 technical report. Preprint, arXiv:2503.19786.

Kosei Uemura, Mahe Chen, Alex Pejovic, Chika Maduabuchi, Yifei Sun, and En-Shiun Annie Lee. 2024. AfriInstruct: Instruction tuning of African languages for diverse tasks. In Findings of the Association for Computational Linguistics: EMNLP 2024, pages 13571-13585, Miami, Florida, USA. Association for Computational Linguistics.

Alex Wang, Yada Pruksachatkun, Nikita Nangia, Amanpreet Singh, Julian Michael, Felix Hill, Omer Levy, and Samuel R. Bowman. 2020. Superglue: A stickier benchmark for general-purpose language understanding systems. Preprint, arXiv:1905.00537.

Alex Wang, Amanpreet Singh, Julian Michael, Felix Hill, Omer Levy, and Samuel R. Bowman. 2019. Glue: A multi-task benchmark and analysis platform for natural language understanding. Preprint, arXiv:1804.07461.

Yizhong Wang, Yeganeh Kordi, Swaroop Mishra, Alisa Liu, Noah A. Smith, Daniel Khashabi, and Hannaneh Hajishirzi. 2023. Self-instruct: Aligning language models with self-generated instructions. In Proceedings of the 61st Annual Meeting of the Association for Computational Linguistics (Volume 1: Long Papers), pages 13484-13508, Toronto, Canada. Association for Computational Linguistics.

Yubo Wang, Xueguang Ma, Ge Zhang, Yuansheng Ni, Abhranil Chandra, Shiguang Guo, Weiming Ren, Aaran Arulraj, Xuan He, Ziyan Jiang, Tianle Li, Max Ku, Kai Wang, Alex Zhuang, Rongqi Fan, Xiang Yue, and Wenhu Chen. 2024. Mmlu-pro: A more robust and challenging multi-task language understanding benchmark. Preprint, arXiv:2406.01574.

Jason Wei, Maarten Bosma, Vincent Y. Zhao, Kelvin Guu, Adams Wei Yu, Brian Lester, Nan Du, Andrew M. Dai, and Quoc V. Le. 2022. Fine-tuned language models are zero-shot learners. Preprint, arXiv:2109.01652.

Wenhao Zhu, Hongyi Liu, Qingxiu Dong, Jingjing Xu, Shujian Huang, Lingpeng Kong, Jiajun Chen, and Lei Li. 2024. Multilingual machine translation with large language models: Empirical results and analysis. In Findings of the Association for Computational Linguistics: NAACL 2024, pages 2765-2781, Mexico City, Mexico. Association for Computational Linguistics.

## A Mapungufu

Ingawa InstructLR inatoa mfumo imara wa kuzalisha data za maagizo kwa lugha za chini ya rasilimali (LRLs), tunatambua vikwazo kadhaa vinavyoathiri ufanisi wake wa sasa na uwezo wake wa kupanuka.

Kwanza, mfumo wetu wa sasa unategemea LLM za biashara kwa ajili ya uzalishaji wa tasodari ya awali, kwani hizi mara nyingi ndizo modeli pekee zenye uwezo wa msingi hata katika LRL nyingi. Utegemeaji huu hutokeza kisababishi cha gharama ambacho huenda kikawa tatizo kwa watafiti. Zaidi ya hayo, mchakato wa InstructLR unahitaji kuwa LRL lengwa lifunikwe angalau kwa kiwango cha chini zaidi na LLM iliyopo tayari. Kwa lugha ambazo hazina usaidizi wa LLM sasa, mfumo huu hauwezi kutumika bila mabadiliko makubwa.

Kikwazo kingine kinahusu upeo ulioonyeshwa wa mfumo wetu. Ingawa tumewatumia kwa mafanikio kwa lugha tatu tofauti za Afrika Magharibi, zote tatu zinashiriki Kifaransa kama lugha ya mawasiliano yenye rasilimali nyingi. Kwa hiyo, kazi zaidi inahitajika ili kuthibitisha ufanisi wake kwa lugha zenye vipengele tofauti au mifumo ya kuandika.

wigo wa tathmini yetu ya ubora pia inatoa kikomo. Tabaka za tathmini ya ubora wa otomatiki na uthibitishaji wa binadamu zinazungumzia hasa usahihi wa sarufi na utiririshaji, sio usahihi wa ukweli. Kwa hiyo makosa katika maarifa ya chanzo cha LLM yanaweza kuenea katika seti za data za mwisho. Zaidi ya hayo, utegemezi wa maagizo ya mbegu ya Kifaransa, hata kwenye mada za jumla zilizochanganywa na MMLU, inaweza kuingiza upendeleo wa kitamaduni kuelekea mitazamo ya Magharibi au ya wasemaji wa Kifaransa. Hatimaye, uthibitishaji wetu wa binadamu unategemea makundi madogo ya wahifadhi, ambayo yanaweza kushindwa kushika tofauti kamili za lahaja ndani ya jamii za lugha.

## B Kazi Zinazohusiana

## Kufunza kwa maagizo kwa lugha zenye rasilimali chache

Uboreshaji wa maagizo unalinganisha LLM na mahitaji ya mtumiaji kwa kuboresha modeli kwenye data ya maagizo ya kazi (Ma et al., 2025). Viwango vya ubora kama vile FLAN, T0, n.k. hutoa seti za data za maelekezo kwa ajili ya LLMs kufundishwa (Wei et al., 2022; Sanh et al., 2022; Wang et al., 2024; Hendrycks et al., 2021; Wang et al., 2020, 2019). Hata hivyo, maendeleo haya yamezingatia lugha zenye rasilimali za juu-kuacha LRLs na ufikiaji mdogo. Hii ni hasa kweli kwa lugha nyingi za Afrika, kutokana na ukosefu wa data maalum ya kazi na gharama ya kuunda data. Kazi ya hivi karibuni inashughulikia pengo hili kwa njia ya maelekezo ya lugha nyingi. Muennighoff et al. (2023) walionyesha kwamba kuboresha mfano wa lugha nyingi katika kazi za Kiingereza kunaweza kuwezesha kufuata maagizo ya zero-shot katika lugha zingine zilizopo tu katika data ya mafunzo ya awali. Zaidi ya hayo, kuongeza sehemu ndogo ya data ya lugha nyingi wakati wa kuboresha hutoa uboreshaji zaidi katika kazi za lugha ya lengo (Muennighoff et al., 2023). Hata hivyo, LRL "zilizodhoofika sana"—hasa lugha za Kiafrika—bado ziko nyuma, kwa kuwa viwango vya sasa vinashughulikia tu lugha zilizowakilishwa vizuri kiasi—kama vile Kihausa au Kiswahili.

Kazi kadhaa zinatoa data ya maagizo maalum kwa lugha za Afrika. Kwa mfano, Masakhane imetengeneza seti za data kwa ajili ya kazi kama vile tafsiri ya mashine (MT) au utambuzi wa huluki zenye majina (mfano, MasakhaNER inasaidia lugha 10 za Afrika (Adelani et al., 2021)). AfriInstruct inajumlisha data ya tafsiri (FLORES, MAFAND-MT kwa lugha 16), data ya uainishaji wa mada na ufupishaji (XL-Sum, n.k.), korasi za hisia (AfriSenti na NollySenti), na viwango vya Masakhane (NER, POS tagging) katika seti moja ya mafunzo (Uemura et al., 2024). Hata hivyo, hizi zimepunguzwa kwa lugha chache za Afrika—hata si nusu ya jumla ya lugha zinazopatikana katika eneo hilo. Kazi yetu inashughulikia hitaji la zana zinazofaa kwa kiwango cha kujenga seti za data za maagizo kwa LRL.

Maelekezo ya Uzalishaji Kwa sababu ya ukosefu wa data ya maagizo yaliyoandikwa na binadamu katika LRL nyingi, mbadala maarufu ni uzalishaji wa maagizo ya sintetiki. Mfumo wa kujifundisha uliopendekezwa na Wang et al. (2023) ulionyesha kwamba mtu anaweza kuunda seti ya data ya maagizo kwa kuchochea mfano wa lugha na idadi ndogo ya kazi za mbegu ili kuzalisha jozi mpya za maagizo-majibu. Kufuatia hili, watafiti wamechunguza kueneza mafunzo ya lugha nyingine. Kwa mfano, Chen et al. (2024) hutafsiri maagizo ya Kiingereza ya Alpaca katika lugha nane ili kulinganisha maagizo ya lugha nyingi dhidi ya maagizo ya lugha moja, na hugundua kwamba hata maagizo yaliyotafsiriwa na mashine yanaweza kutoa faida za lugha.

Pia, ni muhimu kutaja mwelekeo wa hivi karibuni wa kutumia LLMs kama annotators ili kupunguza gharama ya kujenga data LRL. Kwa mfano, Alhanai et al. (2024) wanatumia GPT-4o kuotomatisha sehemu za mchakato wao wa tathmini ya ubora kwa kuwa na mfumo huo ukitoa alama kwa maandishi yaliyotengenezwa kulingana na vipimo kama vile utulivu na usahihi wa ukweli.

Hata hivyo, mbinu za data za kiuchumi kabisa hazijamiiwa kuwa na uaminifu kamili kwa suala la ubora. Maagizo yaliyotokana na mfano yanaweza kuwa na makosa, misemo isiyoeleweka, au kutofaa kiutamaduni katika LRL inayolengwa. Kazi ya hivi karibuni inagundua hitaji la udhibiti wa makini wa data iliyotengenezwa na LLM kwa kutumia mbinu kama vile kuandika upya maagizo yaliyotengenezwa au kuwa na LLM nyingi kuzungumza na kila mmoja ili kukuza mazungumzo ya maoni (Ma et al., 2025). Licha ya ufumbuzi huu, upungufu huu bado unabaki, na unathibitisha haja ya mbinu za binadamu-katika-mzunguko ndani ya michakato hii.

InstructLR inatumia njia hizi za awali na kuunganisha nguvu zake katika mfumo mmoja wa kuzalisha data ya maagizo ya usindikaji wa lugha ya binadamu yenye ubora kwa LRLs na mchango mdogo wa binadamu. Ingawa mbinu za kujifunza na kutafsiri hutoa uwezo wa kuongezeka, mara nyingi hazina ubora kwa LRLs. InstructLR inahusu kikwazo hiki kwa kuunganisha mchakato imara wa uchujaji wa ubora wa tabaka mbili unaotambua LRL, ambao unajumuisha vipimo vya msingi wa RAG na uthibitisho wa binadamu katika mzunguko ili kuhakikisha uaminifu na utulivu wa hali ya juu.

## C RAG-Msingi Checker Maelezo

Katika sehemu hii, tunatoa muhtasari wa kipimo cha Retrieval-Augmented Generation (RAG) kilichotengenezwa kwa ajili ya tathmini ya ubora wa maandishi ya Kizarma. Mfumo wetu unachanganya utafutaji wa msongamano na uchambuzi wa modeli ya lugha kutambua na kurekebisha makosa ya sarufi na kuboresha utiririshaji wa maandishi.

## C.1 Muundo wa Mfumo

Kikagua cha RAG kinajumuisha vipengele viwili vikuu: moduli ya upataji na moduli ya uundaji/tathmini. Moduli ya upataji hutumia msingi wa maarifa unaotegemea sentensi 3,000 safi za Zarma kutoka kwenye seti ya data ya Feriji (Keita et al., 2024), kanuni 20 za sarufi ya Zarma pamoja na mifano, na kamusi za lugha mbili. Vipengele hivi vilikuwa vimehifadhiwa kwa kutumia kiashiria kizito cha FAISS (Douze et al., 2025) kwa ajili ya kutafuta semantiki kwa ufanisi.

Kwa sehemu ya uzalishaji, tulitumia mfano wa Gemini 2.0 Flash, uliochaguliwa kwa uelewa wake wa miundo ya lugha ya Zarma. Mtindo huu hushughulikia habari za muktadha zilizopatikana pamoja na maandishi ya kuingia ili kufanya ukaguzi wa sarufi na marekebisho.

p11-01.png

Jedwali 5: Vipimo vya utendaji wa kifaa kinachotegemea RAG kwenye sentensi 300 za majaribio za Zarma

Mfumo huo hutenda kazi kupitia kikanyagio kifuatacho:

1. Input maandishi ni kuchambua kutambua mwelekeo uwezekano wa makosa.

2. Kanuni za sarufi zinazohusika, sentensi za mfano, na kichwa cha maneno hutolewa kutoka kwenye msingi wa maarifa.

3. Muktadha uliopatikana unajumuishwa katika kidokezo kinachowelekeza LLM kuchambua na, ikiwa inahitajika, kurekebisha maandishi.

4. Mfumo huo hutoa tathmini iliyopangwa, ikiwa ni pamoja na utambuzi wa makosa na mapendekezo ya marekebisho.

Ubuni wetu wa haraka ulikuwa wa maana ili kuhakikisha utendaji wenye kutegemeka. Maelekezo ya haraka yalijumuisha maagizo ya kutambua majina sahihi, kudumisha mshikamano wa lugha, na kutoa hoja wazi kwa marekebisho yoyote.

## C.2 Tathmini Itifaki

Ili kutathmini kichunguzi cha RAG, tulibuni seti ya majaribio iliyodhibitiwa ya sentensi 300 za Zarma. Seti ya majaribio ilijumuisha sentensi 200 zenye makosa ya sarufi yaliyochanganywa, yaliyotengenezwa kwa kuomba LLM ya DeepSeek v3 (DeepSeek-AI et al., 2025) kuvunja sheria maalum za sarufi ya Zarma, na sentensi 100 zisizobadilishwa ambazo zilitumika kama kiwango cha dhahabu cha kupima viwango vya chanya uongo. Kila sentensi ilishughulikiwa kupitia kichanganuaji cha RAG, na uchanganuzi na masahihisho ya mfumo huo yalilinganishwa na marejezo ya dhahabu.

## C.3 Matokeo ya Tathmini

Jedwali 5 linaonyesha matokeo ya kiasi ya jaribio lililodhibitiwa. Alama ya wastani ya GLEU (0.8978) inaonyesha usawa wa karibu wa n-gramu na marekebisho ya dhahabu. Usahihi wa M 2 wa 0.3400 unaonyesha kuwa angalau pendekezo moja lililingana kabisa na marekebisho ya dhahabu kwa asilimia 34 ya sentensi za makosa. Hakuna matokeo chanya ya uongo yaliyorekodiwa katika sentensi 100 sahihi. Kwa kuongezea, wasemaji wenyeji 2 wa Zama walikadiria ufasaha wa vitokezwaji kuwa 4.3/5.

## C.4 Uwekaji wa Maagizo

Mkaguzi hutumia msukumo wa kiini ufuatao:

p12-01.png

Kielelezo 2: Ingizo lililotumika kwa uchambuzi na tathmini inayotegemea RAG.

## C.5 Uchambuzi wa Mifano

p12-02.png

Kielelezo 3: Mfano wa matokeo ya uchambuzi wa RAG kwa sentensi moja.

## D Uwezo wa Kutumika kwa Hali Zote: Kubadilisha InstructLR ili Iweze Kutumika kwa Lugha za Bambara na Fulfulde

Ili kuthibitisha uwezo wa kubadilika na kupanuka wa InstructLR katika lugha tofauti, tulitumia mfumo huo kwa lugha mbili za ziada za Afrika Magharibi: Bambara na Fulfulde.

## Mpangilio wa Majaribio

Katika majaribio haya, tulihifadhi muundo wa msingi wa mchakato uliotumika katika utekelezaji wa Zarma. Tuliunda jozi 50,000 za maagizo na majibu kwa lugha zote mbili za Bambara na Fulfulde kwa kutumia Gemini 2.5 Pro, mfano uleule uliotumika kwa Zarma, na maagizo yakiwa yamesambazwa kwa nasibu katika mada 20. Lengo lilikuwa kutathmini iwapo mfumo huo ungeweza kuhamishwa kwa LRLs zingine kwa marekebisho madogo.

Ili kutathmini ubora wa pato la asili na kuelewa vizuri zaidi hitaji la hatua ya kuchujia kwa utaratibu, tulitekeleza toleo lililorahisishwa la mchakato huo kwa kutojumuishia utaratibu wa kuchujia ubora wa tabaka mbili. Badala yake, tulitoa sampuli nasibu ya jozi 300 za maagizo na majibu ya tasodari kwa kila lugha kwa wasemaji asilia kwa ajili ya tathmini ya ubora kwa mikono.

## Matokeo ya Tathmini

Kwa lugha ya Bambara, tathmini ya wasemaji wa asili ilionyesha kwamba takriban asilimia 26 ya sampuli zilikuwa na matatizo madogo ya ufasaha. Matatizo haya hayakuathiri uelewa kwa kiasi kikubwa lakini yalionyesha hitaji la maelezo bora zaidi. Tatizo kubwa zaidi lilikuwa ugunduzi wa maneno ya uongo katika asilimia 2 ya sampuli - mfano mmoja ukiwa na neno la Kihindi na mwingine ukiwa na neno la Kirusi. Licha ya masuala haya, asilimia 72 inayobaki ya sampuli hizo ilionekana kuwa sahihi na yenye kueleweka.

Kuhusu lugha ya Fulfulde, tathmini ilionyesha muundo unaofanana, ambapo takriban asilimia 17 ya sampuli zilikuwa na makosa ya utulivu wa lugha na asilimia 1 zikiwa na maneno yaliyochorwa kwa ubongo. Makosa katika Fulfulde mara nyingi yalikuwa yanahusiana na mfumo wake changamano wa ngeli—kitu ambacho kichunguzi chetu cha RAG kinaweza kushughulikia.

Kwa lugha zote mbili, watathmini walibainisha kuwa maudhui yalikuwa yanapatikana kwa urahisi kwa wasemaji wa lugha mbili. Upatikanaji huu unatokana na mbinu ya muundo wa istilahi za kiufundi, ambazo zilibaki bila kubadilika au zilibadilishwa kutoka Kifaransa. Ingawa hii inahakikisha uelewa kwa wasemaji wa lugha mbili, wasemaji wa lugha moja wanaweza kukumbana na changamoto na dhana hizi za kiufundi.

Majaribio haya yaliyopimwa na Bambara na Fulfulde yanaonyesha sehemu ya msingi ya utengenezaji wa maagizo-jibu ya InstructLR inahamia vizuri katika LRL zinazotofautiana lugha. Uwepo wa masuala ya ufasaha na halusinesheni unasisitiza umuhimu wa mbinu ya kuchuja ubora kwa tabaka mbili ili kuzalisha seti za data zenye uaminifu wa juu kwa kiwango kikubwa.

## E Itifaki ya Wafafanuzi na Uhakiki wa Ubora

Uaminifu wa seti ya mwisho ya data inategemea kwa sehemu juu ya ubora na uthabiti wa safu ya uthibitishaji wa binadamu. Ili kuhakikisha kiwango cha juu cha usahihi, tulibuni na kutekeleza itifaki iliyopangwa ya kuwaajiri waandishi wa maelezo, kuwafunza, na kusimamia mtiririko wa kazi. Sehemu hii inatoa maelezo ya kina ya mchakato huo.

## E.1 Uajiri na Mafunzo

Tuliandikisha kikundi cha wasemaji wenyeji kwa ajili ya kila lugha iliyolengwa. Juhudi kuu za uthibitishaji wa ZarmaInstruct-50k zilifanywa na timu ya wawekaji lebo watano. Kwa ajili ya tathmini ya awali ya ubora wa Bambara na Fulfulde, tulifanya kazi na wasemaji wa asili wawili kwa kila lugha. Washiriki wote ni wanafunzi waliohitimu ambao wana asili rasmi ya Sayansi ya Kompyuta nao wanazungumza kwa ufasaha lugha yao ya asili na Kifaransa. Ingawa hakuna yeyote aliyekuwa na uzoefu rasmi wa awali katika annotasheni ya lugha, uzoefu wao wa kiufundi uliwezesha kuanzishwa kwa haraka kwa mahitaji ya kazi iliyopangwa.

Kabla ya kuanza kazi kuu ya ufafanuzi, washiriki wote walifanyiwa kikao cha mafunzo ya lazima cha dakika 40. Mkutano huo ulijadili:

1. Malengo ya Mradi: Muhtasari wa lengo la mradi la kuunda seti za data za maagizo za ubora wa hali ya juu na jukumu la uthibitisho wa binadamu katika kurekebisha makosa ya kina ambayo mifumo ya utaratibu hupoteza.

2. Zana: Maelekezo ya vitendo ya kuingia kwenye kiolesura cha uainishaji, ambacho kilitekelezwa katika Google Sheets kwa sababu ya urahisi wa upatikanaji na sifa zake za ushirikiano wa wakati halisi.

3. Miongozo ya Lugha: Uchambuzi wa kina wa miongozo ya uainishaji (angalia Sehemu E.3), ikiangazia kutofautisha kati ya aina tofauti za makosa.

Baada ya mafunzo, waandikishaji walishiriki katika awamu ya upatanishaji. Wakati wa awamu hii, wachambuzi wote kwa kujitegemea walichambua seti ya kawaida ya rasimu 50. Baadaye, kikundi hicho kilikusanyika ili kuzungumzia maamuzi yao na kutatua kutoelewana kokote.

## E.2 Mchakato wa Uchambuzi na Zana

Kazi ya ufafanuzi ilisimamiwa kikamilifu ndani ya mazingira yaliyoshirikiwa ya Google Sheets. Kila lugha ilikuwa na kitabu maalumu cha kazi, na rasimu ziligawiwa kwa wafafanuzi katika makundi ya rasimu 200. Karatasi hiyo ilijengwa kwa nguzo zifuatazo ili kutengeneza kiambato cha kazi kilicho wazi na chenye matokeo:

draft_id: Kitambulisho cha kipekee kwa kila jozi ya maagizo-jibu.

instruction_lrl: Maelekezo ya asili, yasiyorekebishwa, katika LRL lengwa, kama yalivyotengenezwa na LLM. Sehemu hii ilifungwa.

_lrl: Jibu asilia, lisilosahihishwa katika LRL lengwa. Sehemu hii ilifungwa.

hali_ya_rag: Hali iliyowekwa na kichunguzi cha kiotomatiki (k.m., 'top_priority', 'low_priority').

is_correct: dropdown menu na chaguzi mbili ('Ndiyo', 'Hapana'). Wachambuzi walichagua 'Ndiyo' ikiwa rasimu haikuwa na makosa kabisa.

corrected_instruction: Uga unao wezesha kuhariri ambapo mtumiaji wa kutoa alama anatoa toleo lililorekebishwa la maagizo, ikiwa inahitajika.

corrected_response: Uga unao wezesha kuhariri kwa ajili ya toleo lililorekebishwa la jibu.

error_category: Menyu kunjuzi yenye kategoria za makosa zilizobainishwa awali (k.m., 'Fluency', 'Matumizi Mabaya ya Kiambishi Tamati', 'Kutopatana kwa Njeo', 'Tahajia'). Data hii iliyopangwa kwa muundo ilikuwa muhimu kwa uchambuzi wetu wa makosa.

maoni: Uga wa maandishi wa hiari ambao mtumiaji anaweza kuacha maelezo kuhusu hali zisizo wazi au marekebisho magumu.

Walioandaa alama walipewa maagizo ya kwanza kutathmini rasimu na kuweka bendera ya is _correct. Ikiwa walichagua 'Hapana', walilazimishwa kisha kutoa marekebisho katika sehemu zinazofanana za 'corrected_' na kuchagua kategoria kuu ya makosa.

## E.3 Miongozo ya Ufafanuzi

Ili kudumisha ulinganifu, waandishi wote wa maelezo walizingatia seti iliyobainishwa ya miongozo:

Jedwali 6: Takwimu za Seti ya Data ya BambaraInstruct-50k.

p14-01.png

Jedwali 7: Takwimu za Seti ya Data ya FulfuldeInstruct-50k.

p14-02.png

1. Uhifadhi wa Nia ya Semantiki: Kanuni kuu ilikuwa ni kurekebisha makosa ya lugha bila kubadilisha maana kuu au nia ya maagizo ya asili ya Kifaransa. Lengo lilikuwa kurekebisha lugha, si maudhui.

2. Kipaumbele cha Ufasaha na Uasilia: Marekebisho yanapaswa kusababisha maandishi yanayosikika kama ya kawaida kwa mzungumzaji asilia. Mara nyingi hili lilihusisha kurekebisha sentensi zilizokuwa sahihi kisarufi lakini zenye ugeni wa kimatamshi kutokana na tafsiri sisisi.

3. Sahihisha Makosa Yote ya Kiisimu: Wafafanuzi walipewa jukumu la kutambua na kurekebisha makosa yote ya kisarufi, ya tahajia, na kisintaksia. Hii ilijumuisha masuala ya njeo, upatanifu wa nomino-kitenzi, na matumizi mabaya ya maneno ya kazi au viambishi tamati.

4. Kuhakikisha Ushughulikiaji Thabiti wa Maneno ya Mkopo: Wawekaji lebo walifuata sheria zilezile zilizotolewa kwa LLM: istilahi za kiufundi kutoka Kifaransa zilipaswa kuhifadhiwa, na maneno mengine yasiyotafsirika yalipaswa kutolewa kwa kutumia urekebishaji wa kifonetiki.

## E.4 Aina za Makosa ya Kawaida na Mifano ya Urekebishaji

Wakati wa awamu ya uthibitisho wa binadamu, mifano kadhaa ya makosa ya mara kwa mara iliibuka. Jedwali 8 linatoa mifano elekezi ya makosa haya ya kawaida na masahihisho yaliyotumiwa na waandishi wa maelezo kwa lugha ya Zarma.

## E.5 Upatanifu kati ya Wafafanuzi (IAA)

Ili kuhalalisha upatano wa utaratibu wetu wa kutoa maelezo na uwazi wa miongozo yetu, tulipima makubaliano ya Inter-Annotator (IAA). Tulihesabu Alpha ya Krippendorff (α). Kwa seti ya data ya Zarma, sampuli iliyochaguliwa kwa nasibu ya rasimu 351 ilifafanuliwa na wafafanuzi wote watano. Kwa lugha za Kibambara na Kifulfulde, sampuli ndogo ya rasimu 50 zilifanyiwa ufafanuzi mtambuka ili kuthibitisha kazi ya awali ya tathmini ya ubora.

Jedwali 8: Mifano ya makosa ya kawaida na marekebisho yaliyotumika katika Zarma.

p15-01.png

Matokeo, yaliyoonyeshwa katika Jedwali 9, yanaonyesha kiwango kikubwa cha makubaliano kwa kazi ya kwanza ya kuandika maelezo ya lugha ya Kizarma na makubaliano kwa tathmini ya awali ya lugha za Bambara na Fulfulde.

Alama ya alpha iliyo juu sana kwa Zarma (α = 0.793) inaonyesha kuwa mwongozo ulikuwa na ufanisi na wataalamu wa kutoa alama walitumia mwongozo huo. Uchambuzi wa migongano uligundua chanzo kuu mbili:

Ubinafsishaji katika Ufasaha: Chanzo cha mara kwa mara zaidi cha kutokubaliana kiliibuka kutokana na asili ya kibinafsi ya ufasaha. Mchambuzi mmoja anaweza kukubali usemi kuwa unatosha, huku mwingine akipendekeza usemi mbadala.

Tofauti za Lahaja: Mara kwa mara kutokubaliana kidogo kulitokana na tofauti za kimaeneo katika msamiati au miundo ya sentensi inayopendekezwa.

Katika kesi zote za kutokubaliana, toleo la mwisho lililojumuishwa katika seti ya data liliamuliwa kupitia kura ya wingi. Ikiwa hakuna idadi kubwa iliyokuwepo, uamuzi wa mwisho ulichukuliwa na mwandishi mkuu kwa kushauriana na wachambuzi.

## F Gharama Ulinganisho

Ili kukadiria ufanisi wa kiuchumi wa mfumo wetu, tunatoa ulinganisho wa kina wa gharama za kujenga seti ya data ya maagizo ya LRL yenye jozi 50,000 chini ya hali tatu tofauti: LLM Pekee (Hakuna QC), Urekebishaji Kamili wa Binadamu, na mchakato wetu uliopendekezwa wa InstructLR (RAG + Binadamu). Uchambuzi huo, uliofupishwa katika Kielelezo 4, unashughulikia mifano ya kibiashara ya API na mifano ya programu huria inayoendeshwa kwenye vifaa vyako mwenyewe, ukizingatia gharama zao kwa kila tokeni na viwango vya makosa vya msingi vilivyokadiriwa—idadi ya jozi zilizozalishwa zinazohitaji kusahihishwa kabla ya uchujaji wowote.

Mfumo wetu wa gharama unategemea makadirio yafuatayo ya sasa:

Gharama za LLM: Tunatumia wastani wa tokeni 75 kwa kila jozi ya maagizo-jibu, jumla ya takriban tokeni milioni 3.75 kwa seti ya data yote. Bei za API za kibiashara zinakadiriwa kuwa $ 12 / 1M tokens kwa Gemini 2.5 Pro na $ 10 / 1M tokens kwa GPT-4o. Mifano huru iliyohifadhiwa kwenye seva yenyewe ina gharama ndogo sana ya kukokotoa, iliyokadiriwa kuwa chini ya $0.01/1M tokens kwenye GPU ya mtumiaji mmoja.

Gharama ya Uchambuzi wa Binadamu: Tunadhani kwamba mtaalamu wa uchambuzi anaweza kuchunguza na kurekebisha jozi iliyotengenezwa kwa gharama ya $0.40 kwa kila jozi. Kiwango hicho kilichaguliwa kwa kutegemea uchunguzi kama huo uliofanywa wakati uliopita.

Kiwango cha makosa ya msingi: Kulingana na majaribio yetu ya awali, tunatumia viwango vya makosa yafuatayo kwa muswada wa awali uliozalishwa: Gemini 2.5 Pro (15%), DeepSeek-V3 (25%), GPT-4o (70%), na Llama-3-8B (95%).

Matokeo yanaonyesha tofauti za gharama zinazosababishwa hasa na kazi ya binadamu inayohitajika. Katika hali ya Marekebisho Kamili ya Binadamu, kila moja ya rasimu 50,000 inakaguliwa. Hii inafanya gharama ya kazi ya binadamu kuwa $20,000 kubwa (jozi 50,000 × $0.40/jozi) ambayo inafanya gharama ya awali ya API ya LLM ($45 kwa Gemini) kuwa karibu isiwa na umuhimu kwa bajeti ya jumla ya mradi. Gharama hii ya juu hufanya uundaji wa seti ya data kwa kiwango kikubwa kuwa "CHANGAMOTO SANA" kwa timu nyingi za utafiti.

Jedwali 9: Alama za Makubaliano ya Watafsiri

p16-01.png

Mnyororo wa kazi wa InstructLR unalenga kutatua changamoto hii. Mchakato wetu wa kuchujia wa tabaka mbili hupunguza idadi ya jozi zinazohitaji ukaguzi wa binadamu kwa takriban 88%, ikimaanisha wathibitishaji wanahitaji tu kukagua jozi 6,000 zilizotajwa kama "kipaumbele cha juu" au zilizarekebishwa na mfumo wa RAG. Hii inapunguza gharama ya uthibitishaji wa binadamu kutoka $ 20,000 hadi $ 2,400 tu (jozi 6,000 × $ 0.40 / jozi).

Faida hii ya ufanisi ina athari kadhaa. Kwa mfano wa kibiashara wa juu kama Gemini 2.5 Pro, InstructLR hupunguza gharama ya jumla ya mradi kutoka $ 20,045 (Full Correction) hadi $ 2,445 - akiba ya karibu 88%. Mfumo huu hufanya hata mifano yenye viwango vya juu sana vya makosa iwe na uwezo wa kiuchumi; mfano wa Llama-3-8B unaoendeshwa kwenye vifaa vyako mwenyewe, licha ya kiwango chake cha makosa cha 95%, unaweza kutumika kuzalisha seti ya data ya ubora wa juu kwa gharama ya jumla ya takriban $2,400, kwani chujio la RAG la kiotomatiki hushughulikia idadi kubwa ya makosa.

Matokeo haya yanaonyesha kuwa thamani "msingi" ya InstructLR ipo katika kupunguza kazi ya binadamu kwa njia maalum. Kwa kuchanganya uzalishaji wa LLM unaoweza kupanuliwa na chujio cha ubora kilichotumika kwa ufanisi na kiotomatiki, mfumo wetu hufanya uundaji wa seti za data za maagizo za kiwango kikubwa na ubora wa hali ya juu kwa LRL kuwa na gharama nafuu na inayowezekana kiuchumi.

## G Kanuni za Sarufi ya Kizarma

Tumeandaa sheria zifuatazo kwa kuzingatia nyaraka za lugha na uchunguzi kutoka kwa vyanzo mbalimbali. Sheria hizi hazikamilishwa kwa hizi pekee; hata hivyo, hii inawakilisha msingi wa kazi za baadaye.

## Kanuni ya 1: Viwakilishi - Viwakilishi vya Kibinafsi

Viwakilishi vya nafsi katika lugha ya Zarma havibadiliki katika hali za nomino, shamirisho, na umiliki.

ay - mimi, mimi, yangu

ni - wewe, yako (mmoja)

a (nga) - yeye, yeye, yeye; yake, yake, yake

iri (ir) - sisi, sisi, yetu

p16-02.png

i (ngey, ey) - wao, wao, yao

## Kanuni ya 2: Viwakilishi - Viwakilishi vya Kuonesha

Viwakilishi vya kuonyesha huonyesha vitu maalum; kiambishi din kinaweza kuongezwa kwa majina kwa ajili ya upekee.

wo - hii, kwamba

wey - hizi, hizo

## Kanuni ya 3: Viwakilishi - Viwakilishi visivyobainisha

Viwakilishi visivyobainisha hurejelea vitu visivyo na utambulisho maalum.

boro - mtu, mmoja (mtu)

hay kulu - kila kitu

hay fo - kitu fulani

## Kanuni ya 4: Nomino - Kiambishi cha Uhakika

Vibainishi vya uhakika vinaonyeshwa kwa kuongeza "a" au "o" kwenye nomino kulingana na mwisho wake.

## Mtindo:

Kumalizia kwa "a": ongeza "a" (k.m. zanka → zankaa); vighairi: maandishi ya kabla ya 1999 huenda yasibadilike.

Mwisho "o": badilisha kuwa "a" au ongeza "a" (k.m. wayboro → waybora).

p17-01.png

Kielelezo 4: Gharama jumla ya mradi iliyokadiriwa kwa kuzalisha jozi 50,000 za maagizo-jibu chini ya hali tatu za udhibiti wa ubora. Kila mchoro wa wima unaonyesha gharama ya pamoja ya hesabu/API za LLM na ufafanuzi wowote unaohitajika wa binadamu.

Mwisho "ko": badilisha kuwa "kwa" (k.m. darbayko → darbaykwa).

Mwisho "e, i, u, konsonanti": badilisha kuwa "o" au ongeza "o" (k.m. wande → wando).

Mwisho "ay": badilisha "ay" kuwa "a" au ongeza "o" (k.m. farkay → farka au farkayo).

## Mifano:

zanka → zankaa - mtoto → mtoto

wayboro → waybora - mwanamke → mwanamke

darbayko → darbaykwa - mvuvi → mvuvi

hansi → hanso - mbwa → mbwa

farkay → farka - punda → punda

## Kanuni ya 5: majina - wingi dhahiri

Wingi maalum hutengenezwa kwa kubadilisha irabu ya umoja maalum na "ey".

Badilisha irabu ya mwisho na "ey" (k.m. zankaa → zankey).

zankaa → zankey - mtoto → watoto

hanso → hansey - mbwa → mbwa

farka → farkey - punda → punda

## Kanuni ya 6: Nomino - Kifungu Kisichobainisha

Hakuna kibainishi kisicho dhahiri; "fo" (moja) hutumika kubainisha "fulani" au "moja".

Ongeza "fo" baada ya nomino kwa ubainifu (k.m. musu → musu fo).

musu - paka

musu fo - (baadhi) paka, paka mmoja

## Kanuni ya 7: Majina - Jinsia

Hakuna jinsia ya kisarufi; maneno maalum huonyesha kiume / kike kwa viumbe hai.

alboro - mwanamume

wayboro - mwanamke

## Kanuni ya 8: Vitenzi - Kitendo Kilichokamilika (Njeo ya Wakati Uliopita)

Vitenzi visivyo na visaidizi huonyesha vitendo vilivyokamilika (njeo iliyopita).

Kiima + Kitenzi (k.m. ay neera).

ay neera - niliuza

a neera - aliuza

zankaa kani - mtoto akaenda kulala

## Kanuni ya 9: Vitenzi - Kitendo Kisichokamilika (Njeo ya Wakati Ujao)

Wakati wa baadaye hutumia kitenzi cha msaada "ga" kabla ya kitenzi.

Kiima + ga + Kitenzi (k.m. ay ga neera).

ay ga neera - Mimi kuuza

i ga neera - watauuza

## Kanuni ya 10: Vitenzi - Kipengele Endelevu

Hali ya endelevu hutumia "go no ga" kabla ya kitenzi kwa matendo yanayoendelea.

Kiima + go no ga + Kitenzi (k.m. ay go no ga neera).

ay go no ga neera - Ninauza

a go no ga neera - yeye / yeye ni kuuza

## Kanuni ya 11: Vitenzi - Hali ya Tega

Kauli ya kutegemea hutumia "ma" kuonyesha vitendo vinavyowezekana.

Kiima + ma + Kitenzi (k.m. ay ma neera).

ay ma neera - Ninapaswa kuuza

ni ma neera - unapaswa kuuza

## Kanuni ya 12: Vitenzi - Amri

Hutumia neno "ma" au 'wa" kabla ya kitenzi hicho, au kitenzi pekee.

p18-01.png

p18-02.png

p18-03.png

p18-04.png

## Kanuni ya 13: Vitenzi - Kuwa

Kitenzi "to be" kinabadilika kulingana na muktadho: "go", "ya ... no", au "ga ti".

A go fu - Yeye yuko nyumbani

Ay ya alfa no - Mimi ni mwalimu

Nga ga ti wayboro - Yeye ni mwanamke

## Kanuni ya 14: Vitenzi - Vitenzi Visivyo vya Kawaida

Baadhi ya vitenzi huweka yambwa kwa njia isiyo ya kawaida (k.m. yambwa ya moja kwa moja kabla ya kitenzi bila "na").

Ay di a - Nilimwona yeye

A ne ay se - Alisema kwangu

## Kanuni ya 15: Vivumishi - Vivumishi Vifaavyo

Vivumishi hufuata nomino wanayobadili.

fu beeri - nyumba kubwa

hansi kayna - mbwa mdogo

## Kanuni 16: Muundo wa Sentensi - Mpangilio Msingi

Mpangilio msingi wa sentensi ni Kiima-Kitenzi-Yambwa (SVO).

Ay neera bari - niliuza farasi

## Kanuni 17: Muundo wa Sentensi - Kitu cha Moja kwa Moja

Kitu cha moja kwa moja kabla ya kitenzi kinahitaji "na" katika zamani chanya.

Ay na bari neera - Niliuza farasi

## Kanuni ya 18: Muundo wa Sentensi - Yambwa Tendwa

Kitu kisicho cha moja kwa moja kinatiwa alama kwa "se" baada ya kitu.

Ay no bari wayboro se - Nilimkabidhi mwanamke farasi

## Kanuni ya 19: Ukanushi - Ukanushi wa Wakati Uliopita

Hali ya wakati uliopita yenye ukanushi hutumia "mana" baada ya kiima.

Ay mana neera - Sikuuza

## Kanuni ya 20: Ukanushi - Hasi ya Wakati Uliopo / Ujao

Hali ya ukanushi ya wakati uliopo/ujao hutumia "si" badala ya "ga".

Ay si neera - Siuzi / sitauza

## H Mada zilizochaguliwa

Katika sehemu hii, tunatoa orodha ya mada na maelezo mafupi ya kila moja ambayo tumetumia katika uundaji wa seti ya data katika karatasi hii yote.

## I Violezo vya Ingizo

Katika sehemu hii, tunaonyesha violezo vyote tofauti vya maingizo vilivyotumika katika mfumo wa InstructLR.

## I.1 Kiolezo cha Ingizo la Maagizo ya Mbegu

## I.2 Kifaa cha Kidokezo na Jibu

Tulifungua mfumo wa Gemini kwa kutumia kidokezo kilichochapishwa hapa chini ili kupata jozi ya maagizo na majibu ya LRL kutoka kwa ingizo la Kifaransa.

## J Seti za Data Zilizotengenezwa: Picha za Wakati

Jedwali 10: Orodha ya mada 20 zilizotumika kwa uundaji wa seti ya data.

p19-01.png

p19-02.png

Picha 5: Maagizo yaliyotumika kutengeneza maagizo ya mbegu kutoka kwenye eneo maalum.

p19-03.png

Picha 6: Mpangilio wa Kidokezo kwa ajili ya kuzalisha jozi za maagizo za Lugha Yenye Rasilimali Chache (LRL).

Jedwali 11: Picha ya jozi 20 za maagizo-majibu kutoka ZarmaInstruct-50k. Picha ya Rasimu zilizozalishwa. Safu zinawakilisha: instr_fr = maagizo ya Kifaransa, instr_lrl = maagizo katika LRL inayolengwa, resp_lrl = Majibu katika LRL, CoT_lrl = Mnyororo wa Mawazo katika kizazi cha majibu katika LRL (N / A kwa mada isiyo na hoja), topic_fr = Jina la mada kwa Kifaransa, lang = Nambari ya lugha.

p20-01.png
