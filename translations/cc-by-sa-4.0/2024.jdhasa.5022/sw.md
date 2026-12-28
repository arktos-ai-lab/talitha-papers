> Machine translation (sw) of "Developing a Code-Mixed Sentiment Analysis Dataset of Xitsonga-English Music Reviews" by Blessing Nkuna, Thipe I Modipa, Simon P. Ramalepe, https://upjournals.up.ac.za/index.php/dhasa/article/view/5022, licensed Creative Commons Attribution-ShareAlike 4.0 International (https://creativecommons.org/licenses/by-sa/4.0/). Translation by Ernst van Gassen (Arktos AI Lab), made with open models (fix-qwen3.6-27b, glossary, madlad-7b, opus-mt, qwen3.6-27b); checked against the original by automated review, and sentences with errors were replaced by another open-model translation; not reviewed by a human; changes were made.

## Kukuza seti ya data ya uchambuzi wa hisia ya mchanganyiko wa lugha ya mapitio ya muziki ya Xitsonga-Kiingereza

Blessing Nkuna, Thipe I Modipa, Simon P. Ramalepe

**Taasisi**  
Blessing Nkuna  
Computer Science Department, University of Limpopo,  
Sovenga 0727, South Africa  
  
Thipe I Modipa  
Computer Science Department,  
University of Limpopo, Sovenga 0727, South Africa  
Center for Artificial Intelligence Research (CAIR),  
South Africa  
  
Simon P. Ramalepe  
Computer Science Department,  
University of Limpopo, Sovenga 0727, South Africa  
University of Limpopo  


## Muhtasari

Uchambuzi wa hisia ni mchakato wa kuainisha hisia za maandishi kuwa chanya, hasi au za kati. Uchambuzi wa hisia wa mchanganyiko wa lugha unarejelea uainishaji wa hisia za maandishi yanayotumia lugha mbili au zaidi. Kuna utafiti mdogo ulioendelezwa kwa ajili ya uchambuzi wa hisia kwenye lugha za mchanganyiko wa Afrika Kusini na hii ni kwa sababu ya kutokuwepo kwa seti ya data iliyofafanuliwa. Lengo la utafiti lilikuwa kukusanya data ya maandishi ya mchanganyiko wa lugha kwa jozi ya lugha ya Xitsonga-Kiingereza. Utafiti huo ulikusanya maoni ya lugha ya Xitsonga na Kiingereza yaliyochanganywa kwa ajili ya tathmini za muziki kutoka kwenye chaneli ya YouTube. Baada ya data kukusanywa, tokenization ilifanywa kwa kutumia maktaba ya python inayoitwa natural language toolkit. Kisha, tulichambua maoni hayo kwa uwepo wa mchanganyiko wa lugha. Data iliyokusanywa ya mchanganyiko wa Xitsonga-Kiingereza ingefaa kujenga modeli ya uchambuzi wa hisia.

## Maneno Muhimu

Mchanganyiko wa lugha, uchambuzi wa hisia, lugha ya Xitsonga-Kiingereza

## 1 Utangulizi

Xitsonga ni moja ya lugha rasmi 12 za Afrika Kusini, ikiwa na idadi ya watu milioni 2.2 wa wasemaji wa Xitsonga (Alexander, 2023). Katika kusini-mashariki mwa Kusini mwa Afrika, Xitsonga imeenea katika eneo kubwa. Pia inazungumzwa sana nchini Zimbabwe na kusini mwa Msumbiji na inajulikana kama Xichangana. Wazungumzaji wa lugha hii hupenda kuichanganya na lugha ya Kiingereza katika mazungumzo yao ya kila siku au wanapoeleza maoni yao (Zerbian, 2007).

Uchambuzi wa hisia ni mbinu ya usindikaji wa lugha asilia ambayo inafuatilia majadiliano ya mtandaoni ya shirika kuhusu chapa yao, bidhaa na huduma kwa kutoa habari kutoka kwa yaliyomo katika nyenzo za chanzo (Chakravarthi et al., 2021). Mashirika, kihistoria, yalitumia uchambuzi wa hisia ili kuamua hisia za wateja juu ya bidhaa kwa kutumia tathmini za bidhaa. Hata hivyo, katika miaka ya hivi karibuni, uchambuzi wa hisia umepanuliwa ili kujumuisha maandishi ya vyombo vya habari vya kijamii (Mäntylä et al., 2018). Uchambuzi wa hisia unaweza kufanywa kwenye maoni ya lugha moja au maoni yaliyochanganywa kwa lugha.

Sentensi moja inayochanganya lugha mbili tofauti inaitwa sentensi ya mchanganyiko wa lugha (Chandu et al., 2018). Matumizi ya lugha mbili au zaidi pamoja yamepata umaarufu miongoni mwa watumiaji wa mitandao ya kijamii kutumia zaidi ya lugha moja. Imekuwa ya kawaida zaidi kwa utafiti uliopo kuchambua hisia kutoka kwa data ya lugha moja badala ya data ya maandishi ya lugha mchanganyiko (Srinivasan na Subalalitha, 2021). Data ya lugha moja inarejelea data ambayo ina lugha moja.

Utafiti uliofanywa na Prabhu et al. (2013) unaonyesha kwamba kutokana na ukosefu wa seti za data zinazofaa zilizofafanuliwa, utafiti uliofanywa juu ya uchambuzi wa hisia za mchanganyiko wa lugha umekuwa mdogo. Katika utafiti mwingine, Dutta et al. (2021) walitaja kwamba mifano ya uchambuzi wa hisia kwa ujumbe, tweets, au maoni na lugha zaidi ya moja, kama vile Kiingereza-Hindi, Kiingereza-Kichina, Kiingereza-Tamil, au Xitsonga-Kiingereza, ni duni. Mifano ya uchambuzi wa hisia iliyopo inazingatia zaidi lugha ya Kiingereza ya lugha moja kuliko lugha za mchanganyiko.

Kwa maarifa yetu bora, utafiti pekee uliofanywa na Muhammad et al. (2023) ulipendekeza mfano wa uchambuzi wa hisia kwa seti ya data ya mchanganyiko wa lugha ya Xitsonga-Kiingereza. Walitengeneza mfano wa uchambuzi wa hisia kwa lugha ya Xitsonga inayozungumzwa katika Msumbiji. Katika utafiti wao, waandishi walipendekeza jaribio la msingi, ambalo lilizingatia hali tatu: (1) modeli za msingi za lugha moja zilizotegemea modeli za lugha nyingi zilizofunzwa awali kwa lugha 12 za AfriSenti zenye data ya mafunzo; (2) mafunzo ya lugha nyingi ya lugha zote 12; na (3) uhamishaji wa bila mifano kutoka kwa lugha yoyote kati ya 12. Pia walitengeneza korasi ya uchambuzi wa hisia ya mchanganyiko wa lugha kwa lugha 13 nyingine tofauti za Afrika ikiwemo Amharic, Kiarabu cha Algeria, Hausa, Igbo, Kinyarwanda, Kiarabu cha Moroko, Kireno cha Msumbiji, Kipidgin cha Nigeria, Oromo, Kiswahili, Tigrinya, Twi, na Yorùbá. Walitumia Twitter Academic API kukusanya dataset ya Twitter. Lengo la utafiti huu ni kukusanya data za maandishi yaliyochanganywa kwa lugha ya Xitsonga-Kiingereza kwa ajili ya maendeleo ya mfano wa uchambuzi wa hisia.

Makala hii imepangwa kama ifuatavyo, Sehemu 2 inajadili kazi zinazohusiana na utafiti. Katika Sehemu 3, tunaangalia mbinu. Sehemu 4, inajadili matokeo na uchambuzi. Hatimaye, hitimisho linafuata katika Sehemu 5.

## 2 Kazi Zinazohusiana

Kwa kuwa uchambuzi wa hisia unasonga mbele, unakabiliwa na changamoto ya data iliyofafanuliwa ya mchanganyiko wa lugha ambayo ni chache (Choudhary et al., 2018). Matumizi ya lugha za mchanganyiko wa lugha katika mitandao ya kijamii yamepanuka kwa kiasi kikubwa kutokana na umaarufu wake unaoongezeka. Vichanganuzi vya uchambuzi wa hisia kwa data ya mchanganyiko wa lugha vinakuwa lazima kwa sababu mifano ya uchambuzi wa hisia kwa data ya lugha moja tayari ipo na vichanganuzi hivi havitumiki kwa ufanisi kwa data ya mchanganyiko wa lugha (Chakravarthi et al., 2020).

Mabokela na Schlippe (2022) walitangaza korasi ya kwanza ya SAfriSenti inayojumuisha Kiingereza, Sepedi, na Setswana. Zaidi ya tweets elfu arobaini za lugha tatu zilikusanywa, na 36.6% zikiwa zimechanganywa. Kwa matokeo ya kazi hii, walitengeneza msamiati wa hisia kwa Sepedi na Setswana, ambayo yanajumuishwa katika viwekaji lebo vya hisia kupitia mofimu ambavyo vinaonyesha daraja la hisia. Utafiti huu haukujenga mifano yoyote ya mafunzo na kupima seti yake ya data, wala haikupima utendaji wake kwa sababu hakuna mifano iliyotengenezwa.

Mandal et al. (2018) walifanya utafiti uliolenga kukusanya mkusanyiko wa misimbo iliyochanganywa kwa uchambuzi wa hisia katika lugha za Kibengali-Kiingereza. Walikusanya sentensi 600 za mchanganyiko wa lugha. Takwimu zilikusanywa kutoka Twitter kwa kutumia API ya utiririshaji wa umma. Maneno ya Kibengali chanya na hasi yanayotumika kwa kawaida yalitumika kama maneno muhimu. Kisha walichuja na kusafisha data na kufanya uainishaji wa mwelekeo wa hisia. Mielekeo ya hisia ilitathminiwa kwa kutumia Bengali SentiWordNet. Ili kufafanua alama za lugha na hisia, walibuni mfumo unaosaidia katika ufafanuzi wa msingi. Walibuni mifumo miwili, moja kwa alama za lugha na nyingine kwa alama za hisia; kwa alama za lugha walitumia moduli ya hatua mbili kwa kuchanganya moduli zilizotegemea msamiati pamoja na moduli ya mafunzo yanayosimamiwa na kwa alama za hisia walitumia mfumo mchanganyiko kwa ajili ya uainishaji wa hisia. Waligundua kwamba twiti nyingi katika seti za mafunzo na majaribio zina data chache kiasi zisizoegemea upande wowote. Walipata pia kuwa kifaa cha alama za lugha kilifanya kazi vizuri kuliko kifaa cha alama za hisia.

Sabri et al. (2021) walikusanya, kuweka lebo na kuunda korasi kwa tweets za Kiingereza-Kiajemi zilizochanganywa. Kisha walipendekeza mfumo unaotumia upachikaji uliofunzwa awali wa BERT na mifumo ya tafsiri kujifunza kiotomatiki mwelekeo wa hisia wa twiti. Walikusanya twiti 3,640 zenye lebo za mwelekeo wa hisia, twiti zao zilikusanywa kwa kutumia API ya Twitter. Walitengeneza uwakilishi wa vekta wa ingizo la maandishi ili kuweza kuingiza data katika mfumo wa ujifunzaji wa mashine. Ili kufanya hivyo, walitumia hatua hizi tatu: (1) Kutafuta maneno yasiyo ya Kiajemi katika sentensi, (2) kutafsiri maneno yasiyo ya Kiajemi kwa kutumia zana ya otomatiki inayoitwa Yandex, (3) kuunda upachikaji kwa data ya maandishi kwa kutumia mfumo wa BERT ya lugha nyingi uliofunzwa awali. Walipakia data kwenye mfumo wa pamoja unaoundwa na mitandao mitatu ya Bidirectional Long Short-Term Memory (BiLSTM), na kulinganisha na Naive Bayes na msitu wa nasibu. Mtindo wa pamoja ulifanya vizuri zaidi kuliko mifano mingine miwili.

Patra et al. (2018) walitangaza utafiti kuhusu uchambuzi wa hisia wa jozi za data za lugha mchanganyiko za Hindi-Kiingereza na Bengali-Kiingereza zilizokusanywa kutoka kwenye mitandao ya kijamii. API ya Twitter ilitumika kukusanya data zote za lugha mchanganyiko za Bengali na Hindi kutoka kwenye Twitter. Mifumo ya msingi ilibuniwa kwa kugawa thamani za hisia kwa nasibu; walitumia upachikaji wa neno wa Glove, alama za TF-IDF za n-gramu za maneno, mfumo uliobuniwa kulingana na msamiati wa hisia, Mashine ya Vecta ya Msaada, Naive Bayes, Matriksi ya Neno la Hati, Mitandao ya Neural ya Convolutional, BiLSTM. Vipimo vya tathmini ushabaha, kumbuko tambuzi na alama ya f vilitumika. Ugunduzi ulikuwa kwamba baadhi ya mifumo ya kujifunza kwa kina inafanikiwa kwa kazi nyingi za NLP na mfumo uliobuniwa kulingana na n-gramu ulikuwa na matokeo bora kwa F1-score.

Singh et al. (2018) walitangaza seti ya data ya kipekee ya tweet za Kiingereza-Kihindi zilizochanganywa, zilizowekewa lebo za lugha na POS. Utafiti ulijadili mfano wa POS tagging uliofunzwa kwenye seti ya data iliyokusanywa. API ya mtiririko ya Twitter ilitumika kukusanya tweet. Kwa ajili ya ufafanuzi wa data, wasemaji wawili wa lugha mbili wenye ufasaha wa Kiingereza na Kihindi walifafanua tweet. Mfano wa uwekaji lebo za aina za maneno (POS tagging) kwa kutumia Uwanja wa Nasibu wa Masharti (Conditional Random Field) (CRF) na Mitandao ya Neva ya Kujirudia (Recurrent Neural Networks) ya LSTM uliendelezwa. Uchunguzi huo ulionyesha kwamba CRF ilikuwa na matokeo bora zaidi.

Sabty et al. (2019) walikusanya na kukuza korasi ya kwanza iliyofafanuliwa ya mchanganyiko wa msimbo kwa Kiarabu-Kiingereza. Walikuza zaidi mitandao ya neva ya kina na upachikaji wa neno kwa maandishi ya mchanganyiko wa msimbo wa Kiarabu-Kiingereza. Data iliyotumika katika utafiti ilikusanywa kutoka vyanzo vitatu tofauti: (1) Korasi ya usemi iliyonukuliwa kupitia mahojiano yasiyo rasmi, (2) Twitter kwa kutumia API ya mtiririko, (3) Seti ya data ya Kiarabu ANERCorp kwa Utambuzi wa Huluki Zenye Majina (NER) kwa kutafsiri baadhi ya data za NER za Kiarabu zilizofafanuliwa tayari. Walipakia mifumo miwili ya upachikaji wa neno ili kufunika lugha mbili kwa sababu korasi ni ya lugha nyingi. Katika utafiti wao, mfumo wa upachikaji wa neno wa Kiarabu ulizalishwa na kupakiwa katika mfumo wa NER, kisha uliundwa na kuhifadhiwa kwa kutumia mbinu ya word2Vec (W2V). Algorithm ya W2V ilitumia Bag-of-Words endelevu, skip-gram, na kujifunza kwa kina pamoja na mbinu hizi. Mfano wa W2V ulifundishwa kwa kutumia seti ya data ya habari ya Kiarabu ya kujitegemea. Mifumo iliyoendelezwa ilipata alama ya chini ya F1 kwa sababu data ya mafunzo ilikuwa na moja tu ya lugha mbili na data ya kupima ilikuwa na sentensi zilizochanganywa.

Korasi nyingine za mchanganyiko wa lugha zimekusanywa kwa ajili ya lugha za Afrika Kusini (Ramalepe et al. 2022; Modipa et al. 2022). Hata hivyo, korasi hizi hazifai hasa kwa uchambuzi wa hisia. Data ilikusanywa kwa ajili ya utambuzi wa hotuba na masomo ya uzalishaji wa maandishi. Lugha zilizolengwa zilikuwa Sepedi na Kiingereza. Katika utafiti huu tunalenga kukuza korasi ya mchanganyiko wa lugha ya Xitsonga-Kiingereza. Seti ya data iliyotengenezwa itatumika kufunza mfumo wa uchambuzi wa hisia kwa lugha ya Xitsonga ya Afrika Kusini kwa kutumia mbinu ya kumbukumbu ya muda mrefu na mfupi.

## 3 Mbinu

Katika sehemu hii, tunajadili mchakato uliotumika kukusanya maoni ya muziki yaliyochanganywa kwa lugha ya Xitsonga na Kiingereza kutoka YouTube na jinsi data ilivyosafishwa na kufanyiwa usindikaji. Utafiti ulilenga maoni yaliyochanganywa, yaani, maoni ambayo ni mchanganyiko wa Xitsonga na Kiingereza.

## 3.1 Ukusanyaji wa Data na Usafishaji

Maoni yalikusanywa kutoka kwenye chaneli ya YouTube ya Xitsonga, ambapo chaneli hiyo inachapisha nyimbo za Xitsonga, maonyesho ya muziki, na mahojiano na wasanii wanaosambaza muziki wao. Maoni yalikusanywa kwa kutumia programu ya web scraping. Kwa kila chapisho la muziki kwenye chaneli hiyo, tulikopi URL ya chapisho hicho na kuingiza kwenye programu na kuchota maoni. Ili kuhakikisha kuwa maoni yalikuwa na mchanganyiko wa lugha, tulipitia kwa mkono maoni yaliyokusanywa ili kuthibitisha uwepo wa mchanganyiko wa lugha. Utafiti huo ulifanikiwa kukusanya maoni 989 ya muziki yaliyochanganywa kwa lugha ya Xitsonga na Kiingereza. Hatua inayofuata baada ya kukusanya maoni ilikuwa ni kusafisha maoni; hii ilijumuisha kuondoa nambari, emoji, alama za uakifishaji, maneno ya kusimamisha na kubadilisha herufi kubwa kuwa ndogo.

Jedwali 1 linaonyesha muundo wa jumla wa jinsi data ilivyopangwa. Tunawasilisha maoni baada ya mchakato wa usafi. Kuna maneno 12 144 ambayo hufanya maoni 989. Maoni mengi yana maneno 6; data ina wastani wa maoni 12.28 ambayo ni takriban 12, data pia ina mkengeuko wa kawaida wa juu wa 9.30 ambayo inamaanisha kuwa idadi ya maneno katika maoni yameenea kutoka wastani. Maoni yenye idadi kubwa zaidi ya maneno yana maneno 85 na yale yenye idadi ndogo zaidi yana maneno 2.

Jedwali 1: Takwimu za Muhtasari kwa maoni yote

p04-01.png

## 3.2 Tokenization

Jedwali 2 linaonyesha muhtasari wa maoni yaliyogawanywa vipande. Inaonyesha safu 5 za kwanza za maoni yaliyotokenishwa na idadi ya maneno ambayo kila maoni lina. Mchakato wa tokenization ulifanyika na maktaba ya Python inayoitwa Natural Language Toolkit (NLTK).

Tunaona kwamba idadi ya maneno ya Kiingereza katika maoni 5 ya kwanza ni kwa wastani wa juu kuliko maneno ya Xitsonga. Kwa mfano, katika maoni ya kwanza kuna maneno 8 ya Kiingereza ikilinganishwa na maneno 2 ya Xitsonga, na maneno 5 ya Kiingereza ikilinganishwa na neno 1 la Xitsonga katika maoni ya pili ya mwisho.

Jedwali 2: Maoni yaliyotokenishwa

p04-02.png

p04-03.png

## 4 Matokeo na Uchambuzi

Jedwali 3 linaonyesha takwimu za muhtasari wa maneno ya Xitsonga katika seti ya data iliyokusanywa baada ya hatua ya usindikaji wa awali. Kuna maneno 8 506 ya Xitsonga katika seti ya data. Tulihesabu idadi ya maneno kutoka kila maoni na tuligundua kuwa idadi ya chini kabisa ya maneno ya Xitsonga ni 1 na idadi ya juu kabisa ya maneno ya Xitsonga ni 80. Maoni mengi yana maneno 4 ya Xitsonga. Idadi wastani ya maneno ya Xitsonga katika seti ya data ni 8.6. Maneno haya yana mkengeuko wa kawaida wa juu wa 8.19 ambayo inamaanisha kuwa idadi ya maneno ya Xitsonga katika maoni yameenea zaidi kutoka wastani.

Jedwali 4 linaonyesha takwimu muhtasari za maneno ya Kiingereza. Kuna maneno 3 638 ya Kiingereza katika dataset. Uchunguzi wetu unaonyesha kuwa kuna maoni yenye neno moja la Kiingereza na maneno mengi ya Xitsonga. Idadi kubwa ya maneno katika maoni ni 34, na maoni mengi yana maneno 2 ya Kiingereza ndani yake. Idadi wastani ya maneno ya Kiingereza ni 3.68 na mkengeuko wa kawaida wa 3.10 ambayo inamaanisha kuwa idadi ya maneno ya Kiingereza katika maoni yameenea zaidi kutoka wastani.

Jedwali 3: Takwimu za muhtasari kwa maneno ya Xitsonga

p04-04.png

Jedwali 5 linaonyesha mzunguko wa maneno ya Xitsonga na Kiingereza, ingizo la kwanza lina safu inayoitwa idadi ya maneno, yenye ingizo la kwanza kuwa 1 na mzunguko wa 166 kwa Kiingereza na 18 kwa Xitsonga. Uchunguzi huu unaonyesha kuwa kuna sentensi 166 ambazo zina neno moja tu la Kiingereza na maoni 18 ambayo yana neno moja tu la Xitsonga ndani yake. Katika hali ya safu mbili zenye sifuri, hiyo itamaanisha kuwa kuna sentensi sifuri zinazojumuisha idadi fulani ya maneno kwa lugha moja, kwa mfano kuna maoni sifuri yenye maneno 17 ya Xitsonga na kuna maoni sifuri yenye maneno 39 ya Kiingereza.

Jedwali 6 linaonyesha mzunguko wa kila neno katika seti ya data. Inaonyesha sehemu ya mizunguko lakini si yote. Kwa mfano, kwenye kila maoni, utafiti ulihesabu idadi ya maneno ya Xitsonga na Kiingereza. Kisha tulikusanya maoni yenye idadi sawa ya maneno pamoja, kwa mfano, katika ingizo la kwanza. Kuna maoni 5 ambayo yana maneno 2 tu.

Jedwali 4: Takwimu za Muhtasari kwa maneno ya Kiingereza

p05-01.png

Jedwali 5: Masafa ya maneno ya Xitsonga na Kiingereza katika maoni.

p05-02.png

Jedwali 6: Masafa ya maoni yote

p05-03.png

Picha 1 inaonyesha idadi ya maoni ikilinganishwa na idadi ya maneno. Seti ya data inatawaliwa na maoni yenye urefu wa maneno 7 na 10. Maoni marefu hayapo mengi sana. Tena Picha 2 inaonyesha grafu ya mzunguko wa maneno ya Xitsonga na Kiingereza. Maneno mafupi yanatawala katika seti ya data kwa lugha zote mbili.

p05-04.png

Mchoro 1: Grafu ya mzunguko wa maoni yote

p06-01.png

Kielelezo 2: Grafu ya matumizi ya maneno ya Xitsonga na maneno ya Kiingereza

Jedwali 7: Maneno yanayotumika zaidi ya Xitsonga na Kiingereza.

p06-02.png

Ufunguo: P- Kiwakilishi, N- Nomino, V- Kitenzi, C- Kiunganishi, PP- Kihusishi, A- Kivumishi.

Jedwali 7 linaonyesha maneno 10 yanayotumika zaidi katika seti ya data kwa lugha zote mbili za Kiingereza na Xitsonga. Kwa lugha ya Xitsonga, maneno yanayotokea mara nyingi zaidi ni vihusishi, huku kwa lugha ya Kiingereza, maneno yanayotokea mara nyingi zaidi ni nomino. Pia, uonekano wa maneno ya Kiingereza unapatikana chini ya 100, wakati kwa maneno ya Xitsonga uonekano wa juu ni karibu 200.

## 5 Hitimisho

Data iliyokusanywa inafaa kutengeneza mfano wa uchambuzi wa hisia wa mchanganyiko wa lugha kwa jozi ya lugha ya Xitsonga-Kiingereza. Uwiano wa wastani wa mchanganyiko wa lugha unapendekeza kuwa kuna maneno 9 ya Xitsonga katika maoni ya maneno 12 na maneno 3 ya Kiingereza katika maoni ya maneno 12; hii inaonyesha kuwa watumiaji wengi wanapendelea kutumia lugha ya Xitsonga zaidi kuliko lugha ya Kiingereza katika maoni ya mchanganyiko wa lugha. Kwa kazi ya baadaye, utafiti utakusanya maoni ya lugha moja kwa Kiingereza na Xitsonga. Utafiti utashauri utafiti zaidi wa uchambuzi wa hisia kwenye lugha za mchanganyiko wa Afrika Kusini. Seti ya data iliyokusanywa inafaa kwa uchambuzi wa hisia kwa sababu utafiti uliopo katika eneo hili unakosa seti za data za kutosha za mchanganyiko wa lugha.

## Marejeo

Alexander, M 2023, 'The 11 languages of South Africa' https://southafrica-info.com/arts-culture/11-languages-south-africa/

Chakravarthi, BR, Priyadharshini, R, Muralidaran, V, Suryawanshi, S, Jose, N, Sherly, E & McCrae, JP 2020, 'Overview of the track on Sentiment Analysis for Dravidian Languages in Code-Mixed Text', ACM International Conference Proceeding Series, pp. 21–24.

Chakravarthi, BR, Priyadharshini, R, Thavareesan, S, Chinnappa, D, Thenmozhi, D, Sherly, E, McCrae, JP, Hande, A, Ponnusamy, R, Banerjee, S & Vasantharajan, C 2021, 'Findings of the Sentiment Analysis of Dravidian Languages in Code-Mixed Text', CEUR Workshop Proceedings, 3159, pp. 872–886.

Chandu, KR, Loginova, E, Gupta, V, Van Genabith, J, Neumann, G, Chinnakotla, MK, Nyberg, E & Black, AW 2018 'Code-Mixed Question Answering Challenge: Crowd-sourcing Data and Techniques', Proceedings of the Annual Meeting of the Association for Computational Linguistics, (Cm), pp. 29–38.

Choudhary, N, Singh, R, Bindlish, I. & Shrivastava, M 2018, 'Sentiment Analysis of Code-Mixed Languages leveraging Resource Rich Languages', Computational Linguistics and Intelligent Text Processing, pp 104-114.

Dutta, S, Agrawal, H & Roy, PK 2021, 'Sentiment Analysis on Multilingual Code-Mixed Kannada Language', CEUR Workshop Proceedings, 3159, pp. 908–918.

Mabokela, KR & Schlippe, T 2022, 'A Sentiment Corpus for South African Under-Resourced Languages in a Multilingual Context', 1st Annual Meeting of the ELRA/ISCA Special Interest Group on Under-Resourced Languages, SIGUL 2022 - held in conjunction with the International Conference on Language Resources and Evaluation, LREC 2022 - Proceedings, pp. 70–77.

Mandal, S, Mahata, SK & Das, D 2018, 'Preparing Bengali-English Code-Mixed Corpus for Sentiment Analysis of Indian Languages', Computation and Language [Preprint].

Mäntylä, MV, Graziotin, D & Kuutila, M 2018, 'The evolution of sentiment analysis—A review of research topics, venues, and top cited papers', Computer Science Review, 27, pp. 16–32.

Modipa, T. I., & Davel, M. H. 2022. 'Two sepedi-english code-switched speech corpora'. Language Resources and Evaluation, 56(3), 703-727.

Muhammad, SH, Abdulmumin, I, Ayele, AA, Ousidhoum, N, Adelani, DI, Yimam, SM, Ahmad, SI, Beloucif, M, Mohammad, S, Ruder, S, Hourrane, S, Brazdil, P, Ali, FDMA, Davis, D, Osei, S, Bello, BS, Ibrahim, F, Gwadabe, F, Rutunda, S, Belay, T, Messelle, WB, Balcha, HB, Chala, SA, Gebremichael, HT, Opoku, B, & Arthur, S 2023, 'AfriSenti: A Twitter Sentiment Analysis Benchmark for African Languages', Computation and Language [Preprint].

Patra, BG, Das, D & Das, A 2018, 'Sentiment Analysis of Code-Mixed Indian Languages: An Overview of SAIL_Code-Mixed Shared Task @ICON-2017', Computation and Language [Preprint].

Prabhu, A, Joshi, A, Shrivastava, M & Varma, V 2013, 'Towards Sub-Word Level Compositions for Sentiment Analysis of Hindi-English Code Mixed Text', International Conference on Computational Linguistics, pp. 2482-2491

Ramalepe, S., Modipa, T. I., & Davel, M. H. 2022. 'The Analysis of the Sepedi-English Code-switched Radio News Corpus'. Journal of the Digital Humanities Association of Southern Africa, 4(01).

Sabri, N, Edalat, A & Bahrak, B 2021, 'Sentiment Analysis of Persian-English Code-mixed Texts', 26th International Computer Conference, Computer Society of Iran, CSICC 2021 [Preprint].

Sabty, C, Elmahdy, M & Abdennadher, S 2019, 'Named Entity Recognition on Arabic-English Code-Mixed Data', Proceedings - 13th IEEE International Conference on Semantic Computing, ICSC 2019, pp. 93–97.

Singh, K, Sen, I & Kumaraguru, P 2018, 'A Twitter Corpus for Hindi-English Code Mixed POS Tagging', Proceedings of the Annual Meeting of the Association for Computational Linguistics, pp. 12–17.

Srinivasan, R & Subalalitha, CN 2021, 'Sentimental analysis from imbalanced code-mixed data using machine learning approaches', Distributed and Parallel Databases [Preprint].

Zerbian, S 2007, 'A First Approach to Information Structuring in Xitsonga/ Xichangana', SOAS Working Papers in Linguistics, 15, pp. 65–78.
