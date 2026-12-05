> Machine translation (sw) of "Fine-tuning Whisper Tiny for Swahili ASR: Challenges and Recommendations for Low-Resource Speech Recognition" by Avinash Kumar Sharma, Manas Pandya, Arpit Shukla, https://aclanthology.org/2025.africanlp-1.11/, licensed Creative Commons Attribution 4.0 International (https://creativecommons.org/licenses/by/4.0/). Translation by Ernst van Gassen (Arktos AI Lab), made with open models (fix-deepseek-v4-pro, glossary, madlad-7b, opus-mt, qwen3.6-27b); checked against the original by automated review, and sentences with errors were replaced by another open-model translation; not reviewed by a human; changes were made.

## Kuboresha Whisper Tiny kwa ASR ya Kiswahili: Changamoto na Mapendekezo kwa Utambuaji wa Lugha zenye Rasilimali Ndogo

Avinash Kumar Sharma, Manas Pandya, Arpit Shukla

**Taasisi**  
Avinash Kumar Sharma, Manas R Pandya, Arpit Shukla  
  
Indian Institute of Technology Madras, Zanzibar Campus

## Muhtasari

Teknolojia za Utambuzi wa Usemi Otomatiki (ASR) zimeona maendeleo makubwa, lakini lugha nyingi zinazozungumzwa sana bado hazijawakilishwa kwa kiasi kinachostahili. Makala hii inachunguza uboreshaji wa mfano wa Whisper Tiny wa OpenAI (vigezo 39M) kwa Kiswahili, lugha ya kimataifa kwa zaidi ya watu milioni 100 kote Afrika Mashariki. Kwa kutumia seti ya data ya sampuli za sauti za Kiswahili 5,520, tunachambua utendaji wa mfano, mifumo ya makosa, na vikwazo baada ya kurekebisha. Matokeo yetu yanaonyesha uwezo wa uboreshaji wa kuboresha usahihi wa unukuzi, huku pia ikiangazia changamoto zinazoendelea kama vile tafsiri potofu za kifonetiki, kushindwa kwa utambuzi wa huluki zenye majina, na ugumu wa maneno yenye muundo mgumu wa kimofolojia. Tunatoa mapendekezo ya kuboresha ASR ya Kiswahili, ikiwa ni pamoja na kueneza kwa toleo kubwa zaidi la mfumo, mabadiliko ya muundo kwa lugha zinazojumlisha, na mikakati ya kuboresha data. Kazi hii inachangia katika upeo unaokua wa utafiti wa kurekebisha mifumo ya ASR ya kielu inayojifunza awali kwa lugha za rasilimali ndogo, ikisisitiza hitaji la njia zinazozingatia sifa za kipekee za lugha za Bantu.

## 1 Utangulizi

Automatic Speech Recognition (ASR) imeleta mapinduzi katika mawasiliano kati ya binadamu na kompyuta, lakini lugha nyingi zinazozungumzwa sana, ikiwa ni pamoja na Kiswahili, bado hazijawakilishwa ipasavyo katika teknolojia ya ASR. Kiswahili ni lugha ya mawasiliano kwa zaidi ya watu milioni 100 kote Afrika Mashariki, lakini uwepo wake katika mifumo ya kisasa ya utambuzi wa maneno ni mdogo ikilinganishwa na lugha zenye rasilimali nyingi kama vile Kiingereza, Mandarin, na Kihispania.

Utafiti huu unachunguza uboreshaji wa mfano wa Whisper Tiny wa OpenAI - aina nyepesi ya mfumo wa Whisper ASR - kwa kutambua usemi wa Kiswahili. Whisper, iliyofunzwa kwenye seti kubwa ya data ya lugha nyingi yenye masaa 680k, inaonyesha matumaini katika lugha nyingi lakini inahitaji urekebishaji maalum kwa lugha zenye rasilimali chache kama Kiswahili ili kufanya kazi kwa ufanisi. Tunachunguza athari za kurekebisha kwa makini kwenye utendaji wa mfano, tukizingatia usahihi wa uandishi, mifumo ya makosa, na changamoto za kurekebisha mifano midogo ya ASR kwa lugha za rasilimali ndogo.

Ili kuongoza utafiti huu, tunalenga kujibu maswali muhimu yafuatayo:

Je, kurekebisha kwa makini mfumo wa Whisper Tiny (vigezo 39M) kunaboresha utendaji wake kwa utambuzi wa sauti ya Kiswahili vipi? Ni makosa gani makuu ya uandishi yanayotambuliwa katika mfumo uliorekebishwa kwa makini, na yanaweza kutatuliwaje? Ni changamoto gani za kutumia mifumo midogo ya ASR kwa lugha zenye rasilimali chache, na zinaweza kupunguzwaje kupitia mikakati ya mafunzo na mabadiliko ya muundo?

Kwa kushughulikia maswali haya, kazi hii inachangia katika juhudi zinazoendelea za kuboresha ASR kwa lugha zenye rasilimali za kidijitali zilizopungua, na kuifungua njia kwa teknolojia za sauti zinazojumuisha zaidi. Matokeo yetu yanaangazia umuhimu wa uboreshaji modeli kwa lugha zenye rasilimali chache na kutoa mapendekezo ya vitendo kwa ajili ya utafiti wa baadaye na maendeleo katika ASR ya Kiswahili.

## 2 Usuli na Kazi Zinazohusiana

## 2.1 Utambuzi wa Kiotomatiki wa Lugha kwa Lugha zenye Rasilimali chache

Kuendeleza mifumo ya ASR kwa lugha zenye rasilimali chache kama Kiswahili huja na changamoto kubwa, hasa kutokana na uhaba wa data za mazungumzo zilizoandikwa. Mifumo mingi ya ASR ya hali ya sasa inategemea seti za data kubwa za sauti na maandishi zilizopangwa, ambazo mara nyingi hazipatikani kwa lugha kama hizo. Maendeleo ya hivi karibuni katika kuhamisha mafunzo yamewezesha urekebishaji wa mifano iliyofunzwa awali kwenye lugha zenye rasilimali nyingi, ikiruhusu mifumo ya ASR kufanya kazi vizuri hata na data ndogo ya lugha asilia (Besacier et al., 2014). Uboreshaji wa mifano hii ni muhimu ili kufikia ufanisi bora, kwa sababu inaruhusu mfumo kukabiliana na sifa za kipekee za fonetiki na lugha ya lugha inayolengwa. Utafiti wetu unachunguza mchakato huu kwa kuboresha mfano wa Whisper Tiny kwa Kiswahili, kutathmini utendaji wake na kutambua maeneo ya kuboresha.

## 2.2 Mfumo wa ASR wa Whisper

Mfano wa Whisper wa OpenAI unawakilisha hatua kubwa ya mbele katika ASR ya lugha nyingi Radford et al. (2023). Imefunzwa kwenye seti ya data mbalimbali ya masaa 680,000 ya sauti zilizolebelwa, inatoa uwezo thabiti wa unukuzi katika lugha nyingi. Familia ya Whisper inajumuisha mifano ya ukubwa tofauti, ikiwa kuanzia kutoka Tiny (vigezo 39M) hadi Large (vigezo 1.5B), kila moja ikisawazisha ufanisi wa kompyuta na usahihi wa transkripti. Watafiti wamefanikiwa kuboresha Whisper kwa lugha kadhaa zenye rasilimali chache, kama vile Amharic (Abdou Mohamed et al., 2024), Yoruba (Ahia et al., 2024), na Nepali (Ghimire et al., 2024). Licha ya maendeleo haya, utafiti wa kina kuhusu ubadilishaji wa Whisper kwa Kiswahili bado ni mdogo. Kazi yetu inashughulikia pengo hili kwa kutathmini athari za uboreshaji kwenye utendaji wa ASR ya Kiswahili, ikitoa ufahamu wa changamoto na fursa za kurekebisha mifano midogo ya ASR kwa lugha zenye rasilimali chache.

Ingawa ASR kwa lugha kuu imeona maendeleo makubwa, maendeleo ya ASR ya Kiswahili bado yanabaki kikwazo licha ya matumizi yake ya pana. Juhudi za hivi karibuni ni pamoja na kazi ya Tunde-Onadele na Chao (2022) ambao walitengeneza mifano ya awali ya utambuzi wa usemi kwa Kiswahili kwa kutumia mbinu za jadi za Hidden Markov Model. Katika enzi ya neva, mifano kadhaa iliyofunzwa awali imebadilishwa kwa ajili ya Kiswahili, ikiwa ni pamoja na aina ya wav2vec 2.0 (Akash, 2023; SpeechBrain Team, 2022) ambayo hutumia kujifunza kwa kujisimamia kwenye sauti isiyo na lebo. Juhudi hizi, hata hivyo, mara nyingi hazina nyaraka za kina za mchakato wa uboreshaji modeli na uchambuzi wa makosa maalum kwa sifa za lugha ya Kiswahili. Kazi yetu inakamilisha juhudi hizi kwa kutoa uchambuzi wa kimfumo wa uboreshaji wa modeli fupi inayotegemea transformer na kuweka kumbukumbu za changamoto mahususi za lugha.

## 3 Mbinu

## 3.1 Dataset Characterisms

Utafiti huu ulitumia seti kamili ya data ya usemi ya Kiswahili inayojumuisha sampuli 5,520 za sauti pamoja na unukuzi wake unaolingana.

Seti ya data ilipatikana kutoka KenSpeech (Awino et al., 2022), na kutoka kwenye hazina ya awali ya takriban sampuli 6,300. Faili za sauti zilikusanywa kiotomatiki kutoka mtandaoni kwa makundi na kuwekwa vipindi vya kusubiri vya kutosha vya usindikaji ili kuhakikisha uadilifu wa data. Kila faili ya sauti ilioanishwa na nakala yake inayolingana, na kuunda korasi sambamba inayofaa kwa mafunzo ya mfano wa ASR.

Tulichuja maandishi kwa kutumia utambuzi wa lugha wa kiotomatiki kupitia maktaba ya langdetect. Nakala zilizotambuliwa kuwa za Kiswahili kwa wingi zilihifadhiwa, ilhali zile zilizogunduliwa kuwa za Kiingereza kimsingi ziliondolewa. Mchakato huu wa kuchuja ulihakikisha usafi wa lugha unaohitajika kwa mafunzo ya mfumo thabiti wa ASR wa Kiswahili.

## 3.1.1 Urefu Usambazaji

Urefu wa transcript ya seti ya data hufuata takriban usambazaji wa kawaida, na upotovu mdogo hasi. Idadi kubwa ya sampuli (69.7%) ina maneno kati ya 21-40, ikionyesha uwepo wa maneno ya urefu wa kati yanayofaa kwa mafunzo ya ASR. Kielelezo 1 kinaonyesha usambazaji wa urefu wa nakala kwa kila kategoria.

p02-01.png

Kielelezo 1: Usambazaji wa Aina za Urefu wa Transkripti unaonyesha idadi ya sampuli katika kila masafa ya hesabu ya maneno. Masafa ya maneno 21-30 na 31-40 yana sehemu kubwa ya sampuli (69.7%).

Usambazaji wa masafa wa hesabu ya maneno kwa undani umeelezwa katika Kielelezo 2, ukionyesha thamani za wastani na kati.

Maandishi yaliyoandikwa kwa alama huonyesha muundo sawa wa usambazaji lakini kwa viwango vya juu, kama ilivyoonyeshwa katika Kielelezo 3. Hii inaonyesha asili ya subword tokenization, ambapo maneno binafsi mara nyingi hugawanywa katika ishara nyingi, hasa katika lugha zenye utajiri wa mofolojia kama Kiswahili.

Kupitia uchanganuzi wa takwimu, tunakuta kuwa unukuzi za Kiswahili zilikuwa na wastani wa maneno 27.23 na vipashio msingi 71.5, na kiwango cha juu cha maneno 67 na vipashio msingi 170; kati zilikuwa juu kidogo kuliko wastani.

p03-01.png

Kielelezo 2: Histogramu ya Urefu wa Nyaraka inayoonyesha usambazaji wa marudio wa idadi ya maneno. Wastani (maneno 27.23) na katikati (maneno 29.00) zimeonyeshwa kwa mistari ya kitala iliyokatika.

p03-02.png

Kielelezo 3: Usambazaji wa Urefu wa Vipashio Msingi katika seti ya data. Wastani (vipashio msingi 71.50) na kati (vipashio msingi 76.00) vinaonyeshwa kwa mistari wima yenye vistari, ikionyesha uzani ulioongezeka wakati maneno yanapogawanywa kuwa vipashio msingi.

## 3.1.2 Ugawaji wa Data

Ili kurahisisha mafunzo na tathmini ya mfano, seti ya data iligawanywa kwa kutumia mgawanyiko wa kawaida wa 80/20, na kusababisha seti ya Mafunzo yenye sampuli 4,416 (80%), na seti ya Uthibitisho yenye sampuli 1,104 (20%).

Mkakati huu wa kugawanya data hahakikishia data ya kutosha kwa mafunzo ya mfano huku ikibaki sehemu ya kutosha kwa uthibitisho ili kulinganisha utendaji wa jumla. Njia ya kugawanya kwa tabaka ilihifadhi usambazaji sawa wa urefu wa nakala katika seti zote mbili ili kuzuia upendeleo wa tathmini.

## 3.2 Mfano wa usanifu

Utafiti huu ulitumia mfano wa Whisper Tiny wa OpenAI kama msingi wa maendeleo ya ASR ya Kiswahili. Familia ya mifano ya Whisper inawakilisha mbinu ya hali ya juu ya utambuzi wa usemi wa lugha nyingi, na aina mbalimbali kuanzia Tiny (vigezo vya 39M) hadi Large (vigezo vya 1.5B).

p03-03.png

Kielelezo 4: Mchoro uliorahisishwa wa muundo wa mfano wa Whisper, unaoonyesha mtiririko wa usindikaji kutoka kwa pembejeo ya sauti hadi pato la maandishi kupitia muundo wa encoder-decoder transformer.

## 3.2.1 Vipimo vya Whisper Tiny

Mfano wa Whisper Tiny (OpenAI, 2023), uliochaguliwa kwa ufanisi wake wa hesabu wakati wa kudumisha utendaji wa busara, una vipengele vya usanifu vilivyoonyeshwa katika Jedwali 1.

p03-04.png

Jedwali 1: Vipimo vya Usanifu wa Mfano wa Whisper Tiny

Ikilinganishwa na vibadala vikubwa zaidi vya Whisper, mfano wa Tiny unatoa mahitaji ya kimahesabu yaliyopunguzwa kwa kiasi kikubwa huku ukihifadhi vipengele vya msingi vya usanifu vinavyowezesha utambuzi bora wa usemi. Kielelezo 4 kinaonyesha muundo wa jumla wa usanifu wa mfano wa Whisper.

## 3.2.2 Mfumo wa Usindikaji wa Sauti

Usanifu wa Whisper huchakata sauti kupitia mnyororo wa hatua nyingi uliobuniwa kubadilisha kwa ufanisi sauti ghafi kuwa maandishi yaliyonakiliwa:

Usindikaji wa Awali wa Sauti: Sauti asilia hubadilishwa upya hadi 16 kHz na kubadilishwa kuwa spektrogramu za log-Mel za chaneli 80 zenye dirisha la 25ms na hatua ya 10ms. Usindikaji wa Encoder: Encoder, inayojumuisha tabaka 4 za Transformer zenye vichwa 4 vya makini kila moja, husindika spektrogramu hizi ili kuunda maonyesho ya sauti yenye muktadha. Hatua hii inashika vipengele vya akustiki na fonetiki vya hotuba ya ingizo.

Uzalishaji wa Decoder: Decoder, ambayo pia ina tabaka 4 za Transformer, huzalisha tokeni za maandishi kwa njia ya autoregressive kulingana na uwakilishi uliochambuliwa. Decoder inajumuisha utaratibu wa uangalifu wa msalaba ambao huhudhuria matokeo ya encoder, kuruhusu mfano kulinganisha vipengele vya hotuba na vipengele vya maandishi.

Utabiri wa Kipashio Msingi: Katika kila hatua ya dekodi, mfano huu unatabiri kipashio msingi kinachofuata kutoka katika msamiati wa lugha nyingi wenye takribani vipashio msingi 50,000, ambao unajumuisha vitengo vya subword kwa Kiswahili na lugha nyingine.

## 3.2.3 Uboreshaji kwa Kiswahili

Wakati mfano wa msingi wa Whisper Tiny unajumuisha baadhi ya msaada kwa Kiswahili kupitia mafunzo yake ya awali ya lugha nyingi, marekebisho maalum yalitekelezwa ili kuboresha utendaji wake:

Uanzishaji Maalum wa Lugha: Dekoda ilianzishwa kwa vitambulisho vya tokeni za kitambulisho cha lugha ya Kiswahili ili kuleta upendeleo wa uzalishaji kuelekea pato la Kiswahili.

Mpangilio wa Kazi: Mfano huo ulisanidiwa hasa kwa ajili ya kazi za unukuzi badala ya tafsiri, ukikazia uwezo wake katika uchakataji sahihi wa ndani ya lugha.

## 4 Matokeo

## 4.1 Maendeleo ya Mafunzo

Mfano ulifundishwa kwa epoka zote mbili 5 na 100, na vipimo vya tathmini vilivyochukuliwa katika hatua za kati na za mwisho. Mafunzo ya kipindi cha 5 yaliendelea bila matatizo makubwa ya kiufundi, ingawa baadhi ya changamoto za usindikaji wa sauti zilionekana. Mafunzo ya zaidi ya epoka 100 yalionyesha uboreshaji mkubwa, ambapo hasara ya uthibitisho ilipungua polepole na WER ikaboreshwa kutoka 82.95% hadi 30.62%, ikionyesha faida za uboreshaji wa muda mrefu kwa lugha zenye rasilimali chache.

Ikilinganishwa na mfano mdogo wa Whisper uliofundishwa na Pplantiga kwenye Hugging Face (Plantinga, 2025), ambao ulipata WER ya 27.62%, mfano wetu mdogo, wenye WER ya 30.62%, hutoa biashara bora kwa kupunguza utata, ingawa utendaji ni mdogo kidogo.

## 4.2 Mienendo ya Mafunzo na Uthibitishaji

Jedwali 2 linafupisha vipimo vya Mafunzo na Uthibitishaji kwa mifumo yote miwili ya mafunzo ya epoki 5 na epoki 100.

p04-01.png

Jedwali 2: Vipimo vya Mafunzo ya Epoki 5 na Epoki 100

Mfano wa 100-epoch ulipata WER ya 30.62%, ikiwakilisha uboreshaji wa 63.1% juu ya mfano wa 5-epoch. Kupungua huku kwa WER kunathibitisha umuhimu wa mafunzo ya muda mrefu kwa lugha zenye rasilimali chache, ingawa changamoto bado zipo katika kufikia matumizi ya vitendo (kawaida <20% WER).

## 4.3 Uchambuzi wa Hitilafu kwa Njia ya Kina

Uchunguzi wa kina wa matokeo ya muundo ulifunua mifumo kadhaa ya makosa ya kurudia, na uboreshaji mkubwa katika muundo wa 100-epoch.

## 4.3.1 Ukadiriaji wa Kifonetiki

Mtindo huu mara nyingi huzalisha tafsiri za fonetiki zinazoaminika lakini zisizo sahihi, kama ilivyoonyeshwa katika Jedwali 3. Ingawa mtindo wa 100-epoch ulipunguza makosa kama vile kutoweka kwa vokali mbili na masuala ya mgawanyiko, changamoto ziliendelea.

p04-02.png

Jedwali 3: Mfano wa Makosa ya Makadirio ya Fonetiki

## 4.3.2 Utambuzi wa Huluki Zenye Majina

Mfano huo ulionyesha ugumu wa kutumia nomino zinazofaa, kama inavyoonyeshwa katika Jedwali 4. Mtindo wa 100-epoch ulionyesha uboreshaji mdogo lakini bado ulipambana na majina yasiyo ya Kiswahili.

p05-01.png

Jedwali 4: Mfano wa Makosa ya Utambuzi wa Huluki Zenye Majina

## 4.3.3 Uzalishaji wa Mifumo ya Kurudia

Katika matukio kadhaa, mfumo ulizalisha matokeo yanayorudiwa na yasiyotoa habari, hasa wakati wa kukutana na sauti ngumu, kama ilivyooneshwa kwenye Jedwali 5. Mtindo wa 100-epoch ulipunguza idadi ya makosa kama hayo lakini haukuyaondoa kabisa.

p05-02.png

Jedwali 5: Mfano wa Repeatable Pattern Kizazi

## 4.3.4 Uhusiano wa Urefu wa Sentensi

Uchambuzi ulionyesha kuwa usahihi wa uandishi ulikuwa na uhusiano hasi wa wastani na urefu wa sentensi, ambapo sentensi ndefu kwa ujumla zilikuwa na viwango vya makosa vilivyokuwa juu. Mwelekeo huu ulidumu katika mfano wa epochi 100, ingawa ukubwa wa uhusiano ulipungua kidogo.

## 5 Mjadala

## 5.1 Vizuizi vya Uwezo wa Mfano

Kiwango cha juu cha makosa ya neno (WER) kilichoonekana katika mfano wa kipindi cha 5 (82.95%) kinaonyesha kuwa uwezo wa mfano wa Whisper Tiny (vigezo vya 39M) hautoshi kwa ASR ya Kiswahili yenye nguvu. Mfano wa 100-epoch ulipata WER ya 30.62%, ikionyesha uboreshaji mkubwa lakini bado ni mdogo wa matumizi ya vitendo.

## 5.2 Changamoto za Lugha katika Kiswahili ASR

Sifa kadhaa za lugha za Kiswahili zinaleta changamoto maalum kwa mifumo ya ASR:

## 5.2.1 Uchangamano wa Kimofolojia

Kama lugha ya agglutinative, Kiswahili hujenga maneno kwa kuunganisha mofimu nyingi. Kitenzi kimoja cha Kiswahili kinaweza kusimba taarifa kuhusu kiima, yambwa, njeo, hali, na kauli kupitia viambishi awali na viambishi tamati. Utata huu huongeza nafasi ya maneno na hufanya ugunduzi wa mipaka ya maneno kuwa changamoto, kama ilivyodhihirishwa na makosa kama vile kugawa jitihada katika jiti ada. Mtindo wa 100-epoch ulionyesha uboreshaji mdogo katika kushughulikia maneno tata ya kimaumbile, lakini bado ulikabiliwa na mgawanyiko.

## 5.2.2 Tofauti za Toni

Ingawa Kiswahili sanifu si lugha ya toni, tofauti katika toni zinaweza kuathiri maana, hasa katika lahaja za kikanda. Ugumu wa mfano huu na baadhi ya tofauti za fonetiki unaweza kuhusishwa kwa sehemu na uwakilishi usio wa kutosha wa vipengele vya toni. Mafunzo ya kupanuliwa yalipunguza makosa fulani ya sauti lakini hayakutatua changamoto hii kikamilifu.

## 5.2.3 Utofauti wa lahaja

Kiswahili kinaonyesha tofauti kubwa za lahaja katika Afrika Mashariki, na kuna tofauti zinazojulikana kati ya aina za Tanzania na Kenya. Uwakilishi wa kikanda wa seti ya data unaweza kuathiri uwezo wa mfano kuenea kwenye mipaka ya lahaja. Mtindo wa 100-epoch ulionyesha ujumlisho ulioboreshwa lakini bado ulipambana na tofauti za lahaja maalum.

## 5.3 Mazingatio ya Data

Ukubwa wa seti ya data ya mafunzo (sampuli 5,520 ≈ masaa 19.7) ni ndogo ikilinganishwa na seti za data zinazotumika kwa maendeleo ya ASR ya lugha ya rasilimali ya juu, ambayo mara nyingi hujumuisha mamia ya maelfu ya masaa ya sauti. Jedwali 6 hutoa ulinganisho na seti nyingine za data za ASR.

p06-01.png

Jedwali la 6: Ulinganisho wa Ukubwa wa Seti za Data kwa Maendeleo ya ASR

Utofauti mdogo wa data unaweza kuzuia uwezo wa modeli kujumlisha kwa wasemaji mbalimbali, mazingira ya akustika, na miktadha ya lugha. Mafunzo ya muda mrefu yaliboresha utendaji, lakini hayakuweza kulipia kikamilifu upungufu wa seti ya data.

## 6 Kazi za Baadaye

Kutokana na matokeo yetu kutoka awamu ya 5 na awamu ya 100, tunapendekeza mapendekezo kadhaa ya kuboresha utendaji wa ASR ya Kiswahili:

## 6.1 Uboreshaji wa Muundo wa Mfano

Jedwali 7 linafupisha mapendekezo yetu ya kupanua kwa toleo kubwa zaidi la mifano, ambayo inaweza kupunguza zaidi WER iliyotazamiwa katika majaribio yetu.

p06-patch01.png

Jedwali la 7: Mapendekezo ya Kupanua Kielelezo

Jedwali 8 linaonyesha mapendekezo yetu kwa ajili ya marekebisho ya usanifu ili kukabiliana vyema na vipengele vya lugha ya Kiswahili.

p06-03.png

Jedwali 8: Architectural Mapendekezo Mabadiliko

## 6.2 Ubora wa Mbinu za Mafunzo

1. Muda wa mafunzo uliopitishwa: Mafunzo yetu ya epoki 100 yalionyesha uboreshaji mkubwa wa WER, na kuashiria kuwa muda mrefu wa mafunzo ni faida kwa lugha zenye rasilimali chache. Kuacha mapema kulingana na utendaji wa uthibitisho kunaweza kuzuia overfitting.

2. Usanidi wa kiwango cha kujifunza: Fanya mipangilio ya kiwango cha kujifunza yenye utata zaidi, kama vile cosine annealing yenye kuanzisha upya kwa joto, ili kuboresha mienendo ya uboreshaji na mkusanyiko.

3. Uboreshaji wa vigezo vya juu: Fanya utafutaji wa kimfumo wa gridi au uboreshaji wa Bayesian wa vigezo muhimu vya juu, ikiwa ni pamoja na ukubwa wa kundi na kiwango cha kujifunza, ili kuongeza utendaji.

4. Mafunzo ya hatua kwa hatua: Tumia njia ya kujifunza kwa mtaala ambapo mfumo huanza kujifunza kwenye sentensi fupi na rahisi kabla ya kuendelea na mifano ngumu zaidi, kwani sentensi ndefu bado ni changamoto.

## 6.3 Data Maendeleo Mikakati

Jedwali 9 linaelezea mikakati yetu inayopendekezwa ya uboreshaji wa data ili kushughulikia vikwazo vya seti ya data ya sasa.

## 7 Hitimisho

Utafiti huu ulithibitisha uboreshaji wa modeli ya Whisper Tiny kwa ASR ya Kiswahili kwa kutumia mifumo ya mafunzo ya epoch 5 na epoch 100. Modeli ya epoch 100 ilifikia WER ya 30.62%, bora zaidi kuliko modeli ya epoch 5 (82.95%). Hata hivyo, utendaji unabaki chini ya matumizi ya vitendo, ikionyesha changamoto katika kurekebisha mifano midogo ya ASR kwa lugha zenye rasilimali chache.

p07-01.png

Jedwali 9: Ilipendekeza Data Enhancement Mikakati

Mifumo ya makosa, kama vile takribani za kifonetiki na matatizo ya utambuzi wa huluki zenye majina na tofauti za lahaja, hupendekeza vikwazo katika kukamata utata wa lugha ya Kiswahili. Ingawa mafunzo ya kuendelea yalipunguza baadhi ya makosa, changamoto za maneno yenye muundo changamano bado zipo.

Utafiti huu unachangia katika kurekebisha mifumo ya ASR ya lugha nyingi kwa ajili ya lugha zenye rasilimali chache na unasisitiza hitaji la njia zilizobinafsishwa kwa lugha za Bantu kama Kiswahili. Kazi inapaswa kuzingatia:

Kutathmini miundo mikubwa ya Whisper kwa ajili ya uwezo wa kupanuka. Kukuza mabadiliko ya muundo kwa Kiswahili na lugha za Bantu. Kutengeneza data za sauti za Kiswahili zinazotofautiana zaidi. Kuchunguza mbinu za kujifunza kwa kazi nyingi. Kuendeleza mifumo ya ASR kwa lugha kama Kiswahili ni hatua muhimu kuelekea teknolojia ya usemaji inayojumuisha zaidi kwa jamii mbalimbali za lugha.

## Mapungufu

Utafiti huu una vikwazo kadhaa. Kwanza, modeli ya Whisper Tiny tu iliyotumika, ambayo inaweza kushindwa kuwakilisha utendaji wa toleo kubwa zaidi la Whisper kwa ASR ya Kiswahili. Pili, seti ya data, yenye sampuli 5,520, ni ndogo, na inaweza kuzuia kufichua mifumo mbalimbali ya kuzungumza Kiswahili. Tatu, tulijikita katika lahaja ya Kiswahili sanifu bila kuzingatia tofauti za mitaa. Nne, uboreshaji zaidi wa vigezo vya hyperparameter unaweza kuboresha matokeo, licha ya mafunzo kwa epoki 100. Hatimaye, tathmini yetu inayotegemea Kiwango cha Makosa ya Maneno (Word Error Rate) huenda isieleze kikamilifu usahihi wa semantiki au matumizi ya vitendo ya transcriptions.

## Maelezo

1 Configuration ni katika Orodha ya A

## Marejeo

Noreen Abdou Mohamed, Arbi Allak, Karim Gaanoun, Ibrahim Benelallam, Zineb Erraji, and Ahmed Bahafid. 2024. Multilingual speech recognition initiative for african languages. International Journal of Data Science and Analytics, pages 1–16.

Orevaoghene Ahia, Ayeni Aremu, David Abagyan, Hila Gonen, David I. Adelani, David Abolade, Noah A. Smith, and Yulia Tsvetkov. 2024. Voices unheard: Nlp resources and models for yorúbá regional dialects. arXiv preprint arXiv:2406.19564.

P. B. Akash. 2023. Xlsr swahili model. https://huggingface.co/Akashpb13/Swahili_xlsr.

David Awino, Lawrence Muchemi, Lilian D. A. Wanzare, Evans Ombui, Bernard Wanjawa, Ochieng McOnyango, and Florence Indede. 2022. Kenspeech: Swahili speech transcriptions. https://doi.org/10.7910/DVN/YHXJSU.

Laurent Besacier, Etienne Barnard, Alexey Karpov, and Tanja Schultz. 2014. Automatic speech recognition for under-resourced languages: A survey. Speech Communication, 56:85–100.

Ram Rijal Ghimire, Prajwal Poudyal, and Bal Krishna Bal. 2024. Improving on the limitations of the asr model in low-resourced environments using parameter-efficient fine-tuning. In Proceedings of the 21st International Conference on Natural Language Processing (ICON), pages 408–415.

OpenAI. 2023. Whisper: A universal speech recognition model. [Accessed: 9-Mar-2025].

Peter Plantinga. 2025. Whisper small model for swahili.

Alec Radford, Jong Wook Kim, Tao Xu, Greg Brockman, Christine McLeavey, and Ilya Sutskever. 2023. Robust speech recognition via large-scale weak supervision. In International Conference on Machine Learning, pages 28492–28518. PMLR.

SpeechBrain Team. 2022. Asr wav2vec2 model for swahili. https://huggingface.co/speechbrain/asr-wav2vec2-dvoice-swahili.

Olamide Tunde-Onadele and Joseph Chao. 2022. Speech recognition for low-resource languages: Case study on swahili. In Proceedings of the 3rd Workshop on Computational Methods for Endangered Languages, pages 148–152.

## Kiambatisho

## A Mipangilio ya Uboreshaji

Urekebishaji wa mfano wa Whisper Tiny kwa ajili ya ASR ya Kiswahili ulifanyika kupitia mchakato maalum wa uboreshaji ulioboreshwa kwa ajili ya kujifunza kwa ufanisi huku ukizuia ufaafu kupita kiasi. Jedwali la 10 linaeleza kwa kina vigezo vya juu vilivyochaguliwa kwa utaratibu huu wa uboreshaji.

p08-01.png

Jedwali 10: Vigezo vya Juu kwa Uboreshaji wa Whisper Tiny

uteuzi wa hyperparameters hizi iliongozwa na masuala kadhaa:

Kumbukumbu Uboreshaji: mchanganyiko wa wastani kundi ukubwa (8) na hatua gradient mkusanyiko (4) alitoa ufanisi kundi ukubwa wa 32, uwiano kati ya ufanisi wa takwimu na GPU kumbukumbu vikwazo.

Learning Dynamics: kiwango cha kujifunza ya 5e-5 na uwiano warmup ya 0.1 ilichaguliwa kuruhusu hatua kwa hatua marekebisho ya uzito kabla ya mafunzo wakati kuepuka updates uharibifu mapema katika mafunzo.

Ufanisi wa Kikokotozi: Mafunzo ya ushabaha mseto (FP16) na uhifadhi wa alama za mabadiliko (gradient checkpointing) viliwashwa ili kuboresha matumizi ya kumbukumbu ya GPU na kuharakisha mafunzo bila kuathiri ubora wa mfano.

Umaalumu wa Lugha: Vidhibiti vya decoder vilivyolazimishwa vilihakikisha kuwa mfumo ulitengeneza maandishi ya Kiswahili bila kujali lugha iliyotambuliwa katika sauti, jambo ambalo lilikuwa muhimu kwa uanukiaji ulio na lengo maalum.

## A.1 Miundombinu ya Mafunzo

Fine-tuning ulifanyika juu ya mazingira high-performance computing na vigezo kuonyeshwa katika Jedwali 11.

p08-02.png

Jedwali 11: Vigezo vya Miundombinu ya Mafunzo
