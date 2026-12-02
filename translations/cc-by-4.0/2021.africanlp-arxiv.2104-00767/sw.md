> Machine translation (sw) of "Canonical and Surface Morphological Segmentation for Nguni Languages" by Tumi Moeng, Sheldon Reay, Aaron Daniels, Jan Buys, https://arxiv.org/abs/2104.00767, licensed Creative Commons Attribution 4.0 International (https://creativecommons.org/licenses/by/4.0/). Translation by Ernst van Gassen (Arktos AI Lab), made with open models (fix-deepseek-v4-pro, glossary, madlad-7b, opus-mt, qwen3.6-27b); checked against the original by automated review, and sentences with errors were replaced by another open-model translation; not reviewed by a human; changes were made.

## Ugawaji wa Kimofolojia wa Kikanoni na wa Uso kwa Lugha za Nguni

Tumi Moeng, Sheldon Reay, Aaron Daniels, Jan Buys

**Taasisi**  
Tumi Moeng  
Sheldon Reay  
Aaron Daniels  
Jan Buys  
Department of Computer Science  
University of Cape Town, South Africa  
,

## Muhtasari

Ugawaji wa Kimofolojia unahusisha kuvunja maneno kuwa mofimu, vitengo vidogo zaidi vinavyobeba maana vya lugha. Hii ni kazi muhimu ya NLP kwa lugha zenye mofolojia tajiri na ambatizi kama vile kundi la lugha za Afrika Kusini Nguni. Katika makala hii, tunachunguza mifano iliyosimamiwa na isiyosimamiwa kwa matoleo mawili ya ugawaji wa kimofolojia: ugawaji wa kikanoni na ugawaji wa uso. Tunafunza mifano ya mfuatano-kwa-mfuatano kwa ajili ya ugawaji wa kikanoni, ambapo mofimu za msingi huenda zisiwe sawa na umbo la uso la neno, na Uwanja wa Nasibu wa Masharti (CRF) kwa ajili ya ugawaji wa uso. Transformers zinafaulu zaidi kuliko LSTM zenye umakini katika ugawaji wa kikanoni, zikipata wastani wa alama ya F1 ya 72.5% katika lugha 4. CRFs zilizotegemea sifa zinafaulu zaidi kuliko LSTM-CRFs za pande mbili ili kupata wastani wa 97.1% F1 katika ugawaji wa uso. Katika mazingira yasiyosimamiwa, mbinu inayotegemea entropy kwa kutumia mfano wa lugha wa LSTM wa kiwango cha herufi inashindwa kushinda baseline ya Morfessor, wakati katika baadhi ya lugha hakuna mbinu yoyote inayofanya vizuri zaidi sana kuliko baseline ya nasibu. Tunatumai kuwa utendaji wa juu wa mifano ya ugawaji uliosimamiwa utasaidia kurahisisha maendeleo ya zana bora za NLP kwa lugha za Nguni.

## 1 Utangulizi

Ugawaji wa Kimofimu ni kazi ya kutenganisha maneno kuwa mofimu yake ya muundo, ambazo ni vitengo vidogo vidogo vinavyobeba maana ya lugha (Creutz et al., 2007; Ruokolainen et al., 2013). Kazi hii ni muhimu hasa inapotumika kwa lugha ambatizi, ambazo zina maneno yaliyotengenezwa kwa mofimu zinazoungana, kwa ujumla bila kufanya mabadiliko makubwa katika tahajia ya mofimu hizo. Kupata mofimu hizi huwezesha uchambuzi ambao unaweza kutumika kwa kazi zaidi za Usindikaji wa Lugha ya Asili (NLP) (Creutz et al., 2007). Kwa mfano, kuvunja neno hadi mofimu zinazoliunda kabla ya tafsiri, au kuzalisha mofimu hizo moja baada ya nyingine, kunaweza kusababisha tafsiri sahihi zaidi, hasa katika hali ya rasilimali chache ambapo data zoezi inayopatikana ni chache. Uchambuzi wa mofolojia pia unaweza kutumika katika maendeleo ya zana ambazo zinaweza kuwanufaisha wanafunzi wa lugha na kuwasaidia watafiti wa lugha hizi.

p01-01.png

Picha 1: Neno la Kizulu lenye mgawanyiko wake wa kanoni na wa uso.

Katika makala hii, tunatengeneza mifano ya ugawaji wa kimofolojia kwa lugha za Nguni, kundi la lugha za Afrika Kusini zenye rasilimali chache. Tunafunza mifano iliyosimamiwa na isiyo simamiwa kwa isiNdebele, isiXhosa, isiZulu na siSwati, ambazo zote ni lugha rasmi za Afrika Kusini. Mgawanyiko wa kimorfolojia unatumika hasa kwa lugha za Nguni kwa sababu ni za kuunganisha na zimeandikwa kwa muunganiko (Taljard na Bosch, 2006; Bosch na Pretorius, 2017). Kazi pekee ya awali tunayofahamu kulingana na seti za data tunazotumia ni mbinu inayotegemea sheria (Eiselen na Puttkammer, 2014), ambayo mifano yetu iliyosimamiwa inazidi kwa kiasi kikubwa. Cotterell et al. (2015) walifunza CRF ya nusu-Markov kwa ugawaji wa isiZulu, lakini walitumia korasi tofauti (Spiegler et al., 2010).

Tunachunguza modeli zinazosimamiwa za mfuatano-kwa-mfuatano (Sutskever et al., 2014; Bahdanau et al., 2015; Vaswani et al., 2017) pamoja na Conditional Random Fields (CRFs; Lafferty et al., 2001; Lample et al., 2016; Ma and Hovy, 2016) kwa ajili ya ugawaji. Kwa mifano ya mpangilio hadi mpangilio tunachukulia mchakato wa kubadili neno katika fomu yake iliyogawanyika kama tatizo la ubadilishaji wa mfuatano wa kiwango cha herufi, ambalo awali lilionyeshwa kuwa na ufanisi linapotumika kwa lugha zingine (Wang et al., 2016; Shao, 2017; Ruzsics na Samardžić, 2017). Mifano ya mpangilio hadi mpangilio ina uwezo wa kushughulikia mifuatano ya pembejeo na matokeo yenye urefu tofauti, na hivyo kushughulikia ugawaji wa kikanoni, ambapo mofimu huenda isiwe sawa na sehemu ya neno ambayo inalingana nayo kama ilivyoandikwa (Kann et al., 2016). Kwa upande mwingine, CRFs zinafaa kwa utengaji wa uso, ambapo mofimu ni utengaji safi wa uandishi wa neno. Kielelezo 1 kinaonyesha mfano wa neno pamoja na migawanyiko yake ya kikanoni na ya uso.

Matokeo ya ugawaji wa kikanoni yanaonyesha kuwa LSTM ya pande mbili yenye umakini inazidi LSTM isiyo na umakini, wakati Transformer inasababisha utendaji bora zaidi katika lugha zote, kwa wastani wa F1 wa 72.5%. Kwa mgawanyiko wa uso, CRF inayotegemea sifa inapata alama ya wastani ya F1 ya 97.1% katika lugha 4, ikilinganishwa na 94.8% kwa Bi-LSTM CRF.

Tulifanya pia utekelezaji wa njia isiyo na usimamizi inayotegemea entropi kwa ajili ya ugawaji wa uso wa kimorfolojia, ikitegemea mifano ya lugha ya LSTM inayotegemea herufi katika mwelekeo wa mbele na nyuma. Tulifanya majaribio na kazi tofauti za lengo zinazotegemea entropi kwa ajili ya mgawanyiko, lakini hakuna iliyofanya vizuri zaidi kuliko msingi wa Morfessor. Kwa baadhi ya lugha, hakuna mbinu inayofanya kazi vizuri zaidi kuliko baseline ya nasibu.

## 2 Usuli: Ugawaji wa Kimofolojia

## 2.1 Lugha za Nguni

Kundi la lugha za Nguni linaundwa na idadi ya lugha zinazozungumzwa Afrika Kusini. IsiZulu, isiXhosa, (Kusini) isiNdebele na siSwati ni lugha rasmi zote za Afrika Kusini na zinaunda idadi kubwa ya wasemaji wa Nguni (pamoja na Ndebele ya Kaskazini ya Zimbabwe). Lugha hizi zina uhusiano wa karibu na kila moja, siSwati ikiwa imebaki kidogo mbali na zingine, na msamiati wa Ndebele ukiathiriwa zaidi na lugha za Sotho-Tswana zinazojirani. Lugha hizi zote zinaweza kuelezwa kama lugha zenye rasilimali chache (Spiegler et al., 2008; Bosch et al., 2008; Bosch na Pretorius, 2017). Lugha za Nguni ni ambatizi na zimeandikwa kiunganishi, maana yake ni kwamba maneno yanaweza kujengwa kutokana na mofimu nyingi zilizoandikwa bila kutenganishwa (Spiegler et al., 2008; Bosch et al., 2008). Maana ya neno ni kitendakazi cha mofimu zake zote. Kwa hivyo, kutoa mofimu ni muhimu kwa uchambuzi wa kisintaksia na aina mbalimbali za usindikaji zaidi wa maandishi ya lugha hizi.

Hii ni mfano wa uunganishaji katika isiZulu (Bosch na Pretorius, 2017):

-phind-a - "kurudia"

-phind-is-a - "kusababisha kurudia"

-phind-el-el-a - "kurudia tena na tena"

## 2.2 Ugawaji wa Kimofolojia

Tunatofautisha njia mbili ambazo neno w linaweza kugawanywa, ugawaji wa uso na ugawaji wa kikanoni (Cotterell et al., 2016):

Ugawaji wa uso: w unagawanywa kuwa mfuatano wa sehemu ndogo za neno, ambazo zinapounganishwa zitatoa w.

Ugawaji wa kikanoni: w inachambuliwa kama mfuatano wa mofimu za kikanoni zinazowakilisha maumbo ya msingi ya mofimu hizo, ambayo yanaweza kutofautiana na umbo lake la kitahajia.

Sehemu za kikanoni zinalingana na mofimu za msingi zinazotumiwa na wataalamu wa lugha, na zinaweza kuwa na habari zaidi kwa uchambuzi wa hatua zinazofuata kuliko ugawaji wa uso pekee (Cotterell et al., 2016).

## 2.3 Data

Ufafanuzi wa kimofolojia uliotumika katika makala hii unatokana na Korasi za Maandishi Zilizofafanuliwa kutoka Kituo cha Kitaifa cha Teknolojia ya Binadamu (NCHLT; Eiselen na Puttkammer, 2014). Tunatumia korasi za isiNdebele, isiXhosa, isiZulu na siSwati ambazo zimefafanuliwa kwa ugawaji wa kimofolojia sanifu. Mofimu pia zimewekewa lebo za dhima zao za kisarufi, lakini katika makala hii tutazingatia kazi ya ugawaji tu, si kazi ya kuweka lebo.

p03-01.png

Jedwali 1: Ukubwa wa seti za data za mgawanyiko wa umbo (idadi ya maneno) baada ya usindikaji wa awali.

Ufafanuzi wa awali wa neno la Kizulu ngezinkonzo ni kama ifuatavyo, ambapo lebo za mofimu zimetolewa katika mabano ya mraba:

p03-02.png

Data hii inajumuisha maandishi mfululizo yaliyofafanuliwa. Tunachakata data ili kutoa seti ya maneno yaliyofafanuliwa. Tunatenga alama za uakifishaji, nambari, na maneno ambayo hayajagawanywa katika ufafanuzi (kwa kuwa mengi yao kwa kweli hayajafafanuliwa au ni utohozi). Data hii inatolewa na mgawanyiko wa mafunzo na majaribio. Tunahakikisha kuwa hakuna mwingiliano kati ya seti za mafunzo na majaribio kwa kuondoa maneno yote yanayoonekana katika maandishi yote mawili kutoka kwa data zoezi. Hili linahakikisha kwamba tunatathmini uwezo wa modeli wa kujumuisha kwa maneno ambayo hayajaonekana. Tunagawanya seti ya maendeleo kutoka kwa seti ya mafunzo kwa njia ileile. Ukubwa wa seti za data zilizochakatwa unatolewa katika Jedwali 1.

## 2.4 Kuzalisha Ugawaji wa Uso

Tunahusisha ufafanuzi wa ugawaji wa kikanoni kwa njia ya kiheuristiki hadi kwenye migawanyiko inayolingana ya uso. Kwanza tunakagua ikiwa umbo la kikanoni lililoondolewa ugawaji ni sawa na neno la kitahajia, ambapo migawanyo ya kikanoni na ya uso ni sawa. Vinginevyo, tunahesabu operesheni za uhariri za chini zaidi za umbali wa Levenshtein kutoka umbo la kikanoni lililoondolewa mgawanyiko hadi neno la tahajia. Operesheni hizo zina vikwazo ili kila herufi katika neno la ingizo ilingane na herufi katika umbo la kikanoni lisilogawanywa. Kwa mfano, katika Picha 1, operesheni za kuhariri ni kufuta mofimu ya herufi moja "i" na kubadilisha "a" ya kwanza na "e".

Hatimaye, mfuatano wa vitendo vya urekebishaji huprosesiwa ili kulinganisha sehemu za kanuni na sehemu za uso. Hii inaruhusu kutambua ufutaji wa sehemu za kikanoni, na kupanga mipaka ya mofimu katika umbo la kikanoni kwenye tahajia ili kuunda ugawaji wa uso.

Tulihesabu idadi ya takwimu ili kubaini ufanisi wa njia ya kupata mgawanyiko wa uso. Kwa wastani katika lugha zote nne, asilimia 45 ya ugawaji wa kikanoni wa maneno hutofautiana na ugawaji wao wa uso. Kati ya operesheni zote za kuhariri, 38.83% ya operesheni zilikuwa operesheni za kubadilisha, na 61.17% iliyobaki zilikuwa operesheni za kufuta. Hatimaye, kati ya sehemu zote zilizozalishwa katika umbo la uso, 60.26% ya sehemu ni sawa na mofimu inayolingana katika umbo la kikanoni.

## 2.5 Tathmini

Mifano ya ugawaji hutathminiwa kwa kutumia ushabaha, kumbuko tambuzi na alama ya F1 ya mofimu zilizotambuliwa kwa kila neno, ikilinganishwa na zile katika ugawaji uliofafanuliwa. Tunafuata Cotterell et al. (2016) kwa kuchukulia ugawaji kama seti ya mofimu kwa madhumuni ya utathmini na kuhesabu micro-F1 juu ya seti ya majaribio. Hii ni tofauti na mbinu ya jadi ya kutathmini ugawaji wa kimofolojia kwa usahihi wa kutambua mipaka ya mofimu. Njia hiyo haiwezi kutumika kwa ugawaji wa kikanoni, na tunaamini kwamba msingi wa tathmini moja kwa moja juu ya utambulisho wa mofimu ni kioo bora cha usahihi katika kazi hii.

## 3 Ugawaji wa Kikanoni kwa Mifano ya Mfuatano-kwa-Mfuatano

Tunatumia modeli ya kisimbuzi-kifumbuzi ya Mtandao wa Neva Unaojirudia (RNN) yenye umakini (Bahdanau et al., 2015) na pia modeli ya kisimbuzi-kifumbuzi ya Transformer (Vaswani et al., 2017) kwa kazi ya ugawaji wa kimofolojia wa kikanoni. Kazi hii imeelezwa kama kubadilisha mfuatano wa herufi wa neno lililotolewa kuwa mfuatano wa herufi za matokeo unaotokana na umbo la kikanoni la neno pamoja na mipaka ya sehemu.

## 3.1 Bi-LSTM yenye Umakini

Katika kisimbuzi-kifumbuzi kinachotegemea RNN (Sutskever et al., 2014), kisimbuzi ni RNN inayochakata mlolongo wa ingizo x kwa mfuatano, ikisasisha hali iliyofichwa ya RNN baada ya kusoma kila kipengele cha ingizo. Kifumbuzi ni RNN nyingine inayotumia hali iliyofichwa ya mwisho ya kisimbuzi kama hali yake iliyofichwa ya awali ili kuzalisha mlolongo wa matokeo. Katika kila hatua ya wakati matokeo ya awali yaliyozalishwa na kifumbuzi hupelekwa nyuma katika RNN, ambayo kisha huzalisha ishara inayofuata ya matokeo, hadi mpangilio kamili wa matokeo umezalishwa. Tunatumia RNNs zenye seli za Long-Short-Term-Memory (LSTM) (Hochreiter na Schmidhuber, 1997) ili kuepuka gradients zinazopotea au kupinduka.

Kisimbuzi kinaweza kupanuliwa kuwa na mwelekeo mbili (Schuster na Paliwal, 1997), kikisimba mfuatano kwa kutumia LSTM za mbele na nyuma tofauti. Kwa kila kipengele cha ingizo x<sub>j</sub>, kisimbuzi hutoa tabaka zilizofichwa →h<sub>j</sub> na ←h<sub>j</sub> kwa kutumia RNN ya pande mbili. Muunganisho wa hizi, h<sub>j</sub>, unaweza kuonekana kama uwakilishi wa muktadha wa x<sub>j</sub>.

Ili kushinda vikwazo vya kutumia vekta moja thabiti ya muktadha kuweka mfuatano wote wa ingizo, utaratibu wa makini unaweza kutumika, ambao huruhusu mfumo kuamua kwa ufanisi sehemu gani za mfuatano wa ingizo zinazofaa kuzingatia wakati mfuatano unapopitishwa (Bahdanau et al., 2015). Mbinu ya kujifunza huhesabu alama ya upatanishi e<sub>ij</sub> kati ya ingizo katika nafasi j na matokeo katika nafasi i, kwa kutumia mtandao wa mbele-tu a:

p04-01.png

ambapo s<sub>i−1</sub> ni matokeo kutoka hatua ya awali ya kisimbuzi na h<sub>j</sub> ni uwakilishi wa kifumbuzi katika hatua ya wakati j. Alama za ulinganifu husawazishwa kwa kutumia kitendakazi cha softmax, na vekta ya muktadha c<sub>i</sub> katika hatua ya wakati i ya kifumbuzi inakokotolewa kama wastani uliopimwa wa uwakilishi wa kisimbuzi h<sub>j</sub>:

p04-02.png

Kifumbuzi kwa hiyo kinatumia utaratibu wa umakini kukokotoa kwa mabadiliko uwakilishi wa vekta ya muktadha ya mfuatano wa pembejeo badala ya kutumia hali fiche ya mwisho (isiyobadilika) ya kisimbuzi.

## 3.2 Transformer

Transformer ni mfano wa mfuatano ambao hautumii urudiaji na badala yake unategemea dhana ya umakini binafsi (Vaswani et al., 2017). Katika mfumo wa kisimbuzi-kisimbuaji, kisimbuzi cha Transformer hutumia umakini wa vichwa vingi kukokotoa umakini binafsi juu ya mfuatano wa ingizo. Kifumbuzi hutumia bloku mbili za umakini wa vichwa vingi, juu yake chenyewe na juu ya kisimbuzi. Ufichaji hutumika kuzuia kifungu cha kwanza kukokotoa umakini binafsi juu ya nafasi za kifumbuzi zinazofuata nafasi ya sasa ya mfuatano. Kizuizi cha Transformer kinajumuisha tabaka zinazobadilishana za umakini binafsi wa vichwa vingi na tabaka za mbele-tu. Umakini binafsi unaweza kukokotolewa sambamba, hivyo kuongeza ufanisi wa kimahesabu. Kwa sababu ya ukosefu wa mzunguko, upachikaji wa nafasi hutumika kusimba mpangilio wa vipengele vya mfuatano katika kisimbuzi na kifumbuzi.

## 3.3 Mpangilio wa Majaribio

BiLSTM yenye makini ilitekelezwa kwa kurekebisha msingi wa msimbo wa PyTorch uliopo tayari ili kuunga mkono ubadilishaji wa kiwango cha herufi na kisimbuzi cha pande mbili. Transformer ilitekelezwa katika msingi uleule wa msimbo. Kama mfano unazalisha sehemu ya matokeo, inazalisha "-" kuashiria mipaka ya mofimu. Kama msingi tunatumia kisimbuzi-kifumbuzi bila umakini. Kila mfano ulifundishwa kwenye seti ya data kwa kila lugha kwa kujitegemea.

Kulingana na kurekebisha vigezo vya juu, ukubwa wa kundi uliwekwa kwenye 32 au 64 kwa modeli zote mbili za Transformer na BiLSTM+Attention. Viwango bora vya kujifunza vilikuwa 0.0001 kwa biLSTM yenye makini, na 0.0005 kwa Transformer. Vipimo vya ndani kwa modeli zote mbili vilibainishwa kuwa 256, na kupunguzwa kwa uwezo (dropout) ilitekelezwa kwa kiwango cha 0.3. BiLSTM yenye makini ilitumia tabaka 2. Adam (Kingma na Ba, 2017) iligundulika kuwa kiboreshaji bora kuliko Stochastic Gradient Descent kwa modeli zote mbili.

Ili kulinganisha na kazi za awali, tulitumia vigawaji vya msingi wa sheria vya NCHLT (Eiselen na Puttkammer, 2014), ambavyo vilitumia korasi ileile ya mafunzo (asili) kwa ajili ya maendeleo ya mfano, kwenye seti yetu ya majaribio. Mifumo hutoa seti ya ugawaji mwingi unaowezekana kwa maneno fulani; tunahesabu kikomo cha juu cha utendaji kwa kuchagua ugawaji wenye alama ya juu zaidi ambapo chaguzi nyingi zimetolewa.

## 3.4 Matokeo

Jedwali 2 linaonyesha utendaji wa ugawaji wa kikanoni wa kila mfano kwenye kila lugha. Eiselen na Puttkammer (2014) waliripoti alama za F1 za 82% hadi 85% kwa mfano wa msingi wa sheria wa NCHLT kwenye lugha za Nguni. Hata hivyo, hawaelezi kikamilifu mpangilio wao wa majaribio na kama au jinsi wanavyotatua utata kati ya matokeo ya mifumo mingi. Mifumo ya msingi wa sheria inafanya kazi vibaya zaidi kuliko yoyote ya mifumo yetu, licha ya ukweli kwamba tunaripoti kikomo cha juu cha utendaji wake. Pengo ni jembamba zaidi kwa ushabaha kuliko kwa kumbuko tambuzi. Mfumo unaotegemea sheria una ushabaha mkubwa kuliko mfano unaotegemea LSTM kwa isiNdebele, lakini kila mahali pengine mifano yetu hufanya vizuri zaidi. Mifumo inayotegemea kanuni hutoa ugawaji wa kikanoni, lakini hutoa ugawaji unaolingana na umbo la uso kwa 92.7% ya maneno katika seti ya majaribio (wastani wa lugha 4), wakati katika ufafanuzi wa marejeo (gold), 73.6% pekee zina ugawaji ambao mofimu zake ni sawa na maumbo yao ya uso.

p05-01.png

Jedwali 2: Matokeo ya ugawaji wa kikanoni. Ushabaha (P), Kumbuko tambuzi (R) na Alama za F1 (F1) zimetolewa kama asilimia. Mstari wa juu kwa kila mfano unaripoti wastani wa lugha 4. Kwa mifumo inayotegemea kanuni, tunaripoti kikomo cha juu cha usahihi kati ya migawanyiko inayowezekana iliyotengenezwa.

Mfumo wa Bi-LSTM+Attention unafanya kazi vizuri zaidi kuliko LSTM ya encoder-decoder kwa lugha zote nne, na kuongeza wastani wa Alama ya F1 kwa asilimia 4.82. Lugha ya siSwati, ambayo ilikuwa na urefu wa wastani wa neno wa 7 katika seti ya data (ikilinganishwa na 9 kwa lugha tatu nyingine), ilipata ongezeko kubwa zaidi kati ya lugha zote nne kwa kuongezeka kwa asilimia 8.67.

Mfumo wa Transformer ulionyesha matokeo bora zaidi katika lugha zote na vipimo vyote. Ilishinda mfano wa msingi wa LSTM kwa 11.95%, na mfano wa Bi-LSTM+Attention kwa 7.13%. Alama ya F1 kwa isiZulu imeboreshwa kwa pointi 9.7 za asilimia kutoka 65.37% hadi 74.06%. Hii inaonyesha uwezo wa mfano kujifunza vipengele ndani ya lugha yenye rasilimali chache. Transformer ilifanya kazi vizuri katika mazingira yenye rasilimali chache, na data zaidi zingeweza kuboresha utendaji wake zaidi. Utendaji wa Transformer pia ulikuwa thabiti zaidi katika lugha zote: alama zake za F1 zina mkengeuko sanifu wa chini kabisa kati ya mifano mitatu. Matokeo ya Transformer yanaonyesha kuwa kutegemea tu umakini ni njia inayowezekana ya mgawanyiko wa kimorfolojia. Jedwali 3 linaonyesha matokeo ya mfano kutoka kwa mifano yote mitatu ikilinganishwa na pato la lengo.

p05-02.png

Jedwali 3: Sampuli za matokeo ya modeli kwa ugawaji wa kikanoni, ikilinganishwa na ugawaji lengwa (marejeleo).

p05-03.png

Picha 2: Usambazaji wa makini wa vichwa viwili vya umakini vya Transformer.

Mchoro 2 unaonyesha vichwa viwili kati ya vile 8 vya umakini vya kisimbuzi-kwa-kifumbuzi vya modeli ya Transformer. Matriksi za umakini zinaonyesha kwamba mbinu ya kujifunza ina uwezo wa kupatanisha sehemu za pembejeo kwa mofimu sahihi zinazolingana za matokeo; hii inaweza kuonekana mara kwa mara katika vichwa vya umakini.

Matokeo yanaonyesha kwamba katika mazingira yenye rasilimali chache, mifano inaweza kujifunza na kutoa vipengele kutoka kwa lugha kwa kiwango cha kuridhisha. Hata hivyo, ukubwa wa seti za data hutoa maelezo bora ya kwa nini mifano haikuweza kufikia usahihi wa juu. isiNdebele ina seti ya mafunzo ndogo zaidi, pamoja na utendaji wa chini zaidi katika mifumo yote. siSwati pia ina seti ya data ndogo, lakini maneno ni mafupi na kwa hiyo kuna sehemu chache, jambo linalofanya tatizo liwe rahisi.

Kwa hiyo, utendaji wa juu zaidi wa modeli zinazotegemea umakini uko kwenye seti ya data ya siSwati. Kinyume chake, mfano unaoelekezwa na kanuni na LSTM ya msingi hufanya kazi vibaya zaidi kiasi kwenye siSwati.

## 4 Ugawaji wa Uso kwa Kutumia Uwanja wa Nasibu wa Masharti

## 4.1 CRFs

Sehemu za Nasibu za Masharti (CRFs) ni aina ya miundo ya ubaguzi, iliyosawazishwa kwa ujumla, ya uwezekano wa kuweka lebo kwenye mfuatano (Lafferty et al., 2001). Tunatumia CRF za jadi zinazotegemea sifa (logi-mstari) pamoja na CRF za mtandao wa neva zinazotegemea LSTM za pande mbili kwenye kazi ya ugawaji wa kimofolojia wa uso. CRF inachukua mfuatano X kama ingizo na kukadiria usambazaji wa uwezekano P (Y |X), ambapo Y ni mfuatano wenye urefu uleule wa X. Kila lebo y katika Y inalingana na tokeni x ya ingizo.

Kwa ugawaji wa kimofolojia, pembejeo ni neno, lililowakilishwa kama mfuatano wa herufi, na matokeo ni mfuatano wa lebo unaosimba ugawaji. Alama zinazowezekana ni B, M, E, na S, zinazowakilisha, kwa mtiririko huo, iwapo herufi ni mwanzo wa mofimu mpya, sehemu ya mofimu ya sasa, mwisho wa mofimu ya sasa, au mofimu ya urefu mmoja.

CRF inahesabu alama ya sifa s(X, y<sub>i</sub>, y<sub>i+1</sub>) kwa kila nafasi i. Yaani, inatoa alama kwa kila mpangilio unaowezekana wa jozi ya lebo katika nafasi zinazofuatana, ili uwezekano wa lebo uhusianishwe na kila mmoja na sio huru. Jumla ya alama isiyosawazishwa ambayo CRF inaweka kwa mfuatano fulani wa lebo Y ni:

p06-01.png

Uwezekano kisha unaweza kuhesabiwa kwa kusawazisha alama juu ya Y<sup>|X|</sup>, seti ya mfuatano wote wa lebo zinazowezekana zenye urefu sawa na X:

p06-02.png

Jumla inahitaji kuhesabiwa kwa ufanisi wakati wa mafunzo: Hii inaweza kufanywa kwa kutumia upangaji programu unaobadilika na algoriti ya mbele. Wakati wa upimaji, modeli hutumia algoriti ya upangaji programu unaobadilika inayohusiana inayojulikana kama Algoriti ya Viterbi kuhesabu mfuatano wa lebo wenye alama ya juu zaidi kwa ingizo fulani. Muda wa utekelezaji wa programu inayobadilika ni wa kipeo cha pili kwa idadi ya lebo zinazowezekana, lakini hapa ni seti ndogo.

## 4.2 Bi-LSTM CRFs

CRF ya jadi ni mfano wa log-linear wenye idadi kubwa ya vipengele vilivyobuniwa kwa mikono, visivyo na msongamano, na kwa kawaida vinavyothaminiwa kwa binari. Mfano anajifunza uzito kwa kila kipengele. Vinginevyo, kitendakazi cha kutoa alama kinaweza pia kuwekewa vigezo kwa kutumia mitandao ya neva, ambayo inaweza kujifunza vipengele badala yake. Tunatumia LSTM ya pande mbili (Hochreiter na Schmidhuber, 1997) kusimba mlolongo wa pembejeo. Bi-LSTM CRF yetu inafuata ile ya kazi za awali kwenye uainishaji wa mfuatano wa neva (Lample et al., 2016; Ma and Hovy, 2016).

Ili kutekeleza utendaji wa alama za CRF, matokeo ya Bi-LSTM yanawakilishwa kama matriksi P ya n kwa k, ambapo n ni idadi ya maneno katika mfuatano na k ni idadi ya lebo katika alfabeti ya lebo. Kila kipengele P<sub>ij</sub> kinawakilisha alama (isiyosawazishwa) ya kutoa lebo y = j (kama kiashiria ndani ya kamusi ya lebo) kwa x. Alama ya CRF inafafanuliwa kama

p06-03.png

ambapo A ni matriksi ya mraba iliyofunzwa ya vipimo L + 2, ambapo L ni idadi ya lebo katika alfabeti ya lebo, na lebo 2 zilizojumuishwa zinawakilisha mwanzo na mwisho wa mfuatano (Lample et al., 2016).

## 4.3 Utekelezaji

Utekelezaji wetu wa CRF inayotegemea sifa hutumia maktaba ya sklearn-crfsuite. Vipengele vilivyotumika ni n-gramu za herufi zenye n katika masafa ya 0 hadi 6, iwapo herufi ni irabu au konsonanti, na iwapo herufi ni ya herufi kubwa au ndogo. Tunarekebisha utekelezaji uliopo wa Bi-LSTM-CRF unaofaa kwa kazi ya ugawaji.

Kwa CRF inayotegemea sifa, tulirekebisha uchaguzi wa sifa, epsilon (ambayo huamua hali ya muungano), na idadi ya mizunguko ya mafunzo. Vipimo bora vya hyperparameters vilikuwa epsilon ya 1e-7 na kiwango cha juu cha mizunguko 160 ya mafunzo.

Kwa Bi-LSTM CRF tulirekebisha idadi ya epoka za mafunzo na kiwango cha ujifunzaji. Mifano bora kabisa ilizoezwa kwa epoka 20, kukiwa na kiwango cha ujifunzaji cha 9e-4 kwa isiXhosa na isiZulu, na 4e-4 kwa isiNedebele na siSwati.

## 4.4 Matokeo

Jedwali 4 linaonyesha matokeo ya mifano miwili ya CRF katika kazi ya kugawanya uso. CRF iliyotokana na sifa ilitoa utendaji wa juu sana katika kazi ya kugawanya uso kwa wastani wa alama ya F1 ya 97.13%. Kwa ajabu, utendaji wa Bi-LSTM CRF ni chini zaidi ya 3%, na alama wastani ya F1 ya 93.81% katika lugha nne. Tofauti hiyo ni kubwa zaidi kwenye SiSwati kuliko kwenye lugha nyingine, na alama ya F1 ya takriban 5% chini. Moja ya sababu zinazowezekana za utendaji wa chini wa BiLSTM CRF ni ukubwa mdogo wa seti ya data. Tofauti na mifano ya mpangilio hadi mpangilio, utendaji hupungua katika SiSwati badala ya isiNdebele, ikipendekeza kwamba inaweza kuwa vigumu zaidi kurekebisha CRF katika mpangilio mfupi kuliko mifano ya mpangilio hadi mpangilio.

Ijapokuwa hailinganishwi moja kwa moja, Cotterell et al. (2015) waliripoti F1 ya 90.16% kwa ugawaji wa uso wa isiZulu kwa kutumia CRF ya nusu-Markov kwenye korasi ya Ukwabelana. Hata hivyo, pamoja na kutumia korasi tofauti, walifanya mafunzo ya nusu-simamiwa kwa kutumia mifano 1 000 tu ya mafunzo iliyo na vidokezo (pamoja na korasi kubwa zaidi isiyo na vidokezo). Kwa ajili ya utafiti wa baadaye, tungependa kuchunguza zaidi hadi nini kiwango ambacho tofauti ya utendaji kati ya ugawaji wa kanuni na ugawaji wa uso inatokana na mifano ikilinganishwa na ugumu wa asili mkubwa wa kazi ya ugawaji wa kanuni.

## 5 Ugawaji Usiosimamiwa

Ugawaji usio na usimamizi ni muhimu kwa lugha zenye rasilimali chache kwa sababu ufafanuzi wa kimofolojia haupatikani kwa nyingi kati yao. Tunatumia Morfessor (Creutz na Lagus, 2007), mfano unaotumika sana kwa ajili ya ugawaji usio na usimamizi, ili kupima kiwango cha ugawaji usio na usimamizi kwenye seti hizi za data, tukifuata mpangilio uleule wa usindikaji wa awali na tathmini kama ulivyofanywa kwa ugawaji wa uso wenye usimamizi. Tunatumia muundo wa Morfessor-Baseline, ambao hutumia vigezo vya kuboresha ugawaji kwa kutegemea Urefu wa Chini Kabisa wa Maelezo. Tunalinganisha hili na msingi wa ugawaji wa nasibu unaoingiza mipaka ya sehemu katika nafasi za nasibu ndani ya neno, kama njia ya kuangalia kama mifano isiyosimamiwa inajifunza chochote muhimu. Pia tulitekeleza mfano unaotegemea entropy, kufuatia kazi ya awali ya kugawanya isiXhosa bila usimamizi (Mzamo et al., 2019a,b).

p07-01.png

Jedwali 4: Matokeo ya Kazi ya Ugawaji wa Uso.

## 5.1 Modeli Inayotegemea Entropi

Shannon (1948) alianzisha dhana ya entropy, ambayo hupima kiasi cha habari zinazozalishwa na tukio au mchakato. Entropi ya masharti ya x<sub>i</sub> katika mfuatano x<sub>1:i</sub> kwa modeli fulani ya uwezekano P(x|x<sub>1:i-1</sub>) inaweza kufafanuliwa kama

p07-02.png

ambapo x∗ ni seti ya thamani zinazowezekana za kipengele cha mfuatano x.

Dhahania nyuma ya ugawaji wa kimofolojia unaotegemea entropi ni kwamba ndani ya mofimu, kila herufi inayofuata itakuwa isiyotarajiwa kidogo (hivyo kuwa na entropi ya chini) kuliko ile iliyotangulia, wakati katika mwanzo wa mofimu mpya entropi itaongezeka kwa sababu herufi hiyo haiwezi kutabirika kwa urahisi.

Kazi ya awali ilitumia modeli za lugha za n-gramu za herufi zilizolainishwa kukadiria entropi (Mzamo et al., 2019a,b). Hapa tunatumia mfumo wa lugha wa LSTM wa kiwango cha herufi badala yake ambao unasoma neno lote, ukijifunza kukadiria uwezekano wa herufi zinazofuata. Tulifunza mifumo ya lugha katika mwelekeo wa mbele (kushoto hadi kulia) na nyuma. Miundo hii hutumika kupata entropi za kushoto na kulia za maneno, mtawalia. Tulifunza LSTM za tabaka 2 zenye ukubwa wa hali ya ndani wa 200, kiwango cha kupunguza (dropout) cha 0.2, na SGD yenye kiwango cha kuanza cha kujifunza cha 20 ambacho hupunguzwa wakati wa mafunzo.

p08-01.png

Jedwali 5: Alama za Ushabaha (P), Kumbuko Tambuzi (R) na F1 kwa ugawaji wa kimofolojia usio na usimamizi.

Tulifanya majaribio na idadi ya kazi za lengo tofauti zinazotumia entropi kuamua mahali pa kukatiza neno. Tuligundua kuwa mkakati bora ulikuwa kuzingatia jumla ya entropi za kushoto na kulia kwenye kila nafasi ya herufi na kuweka mpaka wa sehemu ikiwa jumla hiyo inazidi vigezo vilivyobainishwa kupitia majaribio. Tunaita mfumo huu Entropi Isiyobadilika. Vigezo thabiti 4, 3, 12 na 2.5 vilitumika kwa isiNdebele, siSwati, isiXhosa na isiZulu, mtawalia.

Tulijaribu pia kuingiza mpaka wa sehemu kwa kutegemea kama entropi inaongezeka kati ya nafasi zinazokaribiana, pamoja na lengo linalolinganisha jumla ya entropi za kushoto na kulia na wastani wa entropi zote za neno ili kuweka kizingiti cha kiuwiano. Hayo yanafanana na vitendakazi vya lengo vilivyopendekezwa na Mzamo et al. (2019b). Hata hivyo, katika majaribio yetu, lengo la entropi thabiti lilifanya vizuri zaidi kuliko njia yoyote ya hizo mbili.

## 5.2 Matokeo

Matokeo ya modeli zisizosimamiwa yametolewa katika Jedwali 5. Mifumo yetu inayotegemea entropi haizidi kiwango cha msingi cha Morfessor. Njia inayotegemea entropi ilifanya vizuri zaidi kuliko msingi wa nasibu kwa wastani wa 7.22%, lakini ilikuwa chini kwa 1.96% kuliko Morfessor.

Matokeo yanaashiria kuwa kuna tofauti kubwa za kimuundo kati ya lugha. Hasa, mifano yote miwili inafanya kazi vizuri zaidi kwa siSwati kuliko kwa lugha nyingine. Hilo laweza kuelezwa kwa sehemu kwa maneno ya siSwati yenye sehemu chache kwa wastani kuliko lugha nyinginezo. Mfano unaotegemea entropy hufanya vizuri zaidi kuliko Morfessor kwenye siSwati, ukiwa na kumbuko tambuzi ya juu hasa ya 58.8%. Mifano yote miwili inafanya kazi kidogo tu juu ya msingi wa nasibu kwa isiNdebele na isiZulu. Kwa isiXhosa, modeli ya entropi ina utendaji wa chini vivyo hivyo, huku Morfessor akifanya vizuri zaidi kwa asilimia 10, ikionyesha kwamba iliweza kujifunza muundo zaidi wa lugha kuliko modeli yetu.

Mzamo et al. (2019b,a) pia waligundua kwamba mifano inayotegemea entropy haikufanya vizuri kuliko Morfessor, ingawa yao ilitokana na mifano ya lugha ya n-gram badala ya LSTMs. Waliripoti alama za hadi 77% usahihi wa utambuzi wa mipaka. Tulipata matokeo yanayofanana wakati wa kutathmini Morfessor kwa kutumia kipimo hicho, lakini kwenye kipimo cha F1 kinachotegemea morfimu matokeo ni ya chini sana.

## 6 Hitimisho

Tulitengeneza mifano iliyosimamiwa kwa ajili ya ugawaji wa uso na wa kikanoni, pamoja na modeli moja ya ugawaji isiyosimamiwa, kwa lugha 4 za Nguni. Miundo ya mfuatano-kwa-mfuatano ilishinda baseline ya msingi wa kanuni kwa kiasi kikubwa katika ugawaji wa kikanoni, huku Transformer zikipata utendaji wa juu zaidi. CRF inayotegemea sifa ilipata usahihi mkubwa sana katika kazi ya kugawanya uso, kwa wastani wa alama ya F1 ya 97.1%, ikizidi Bi-LSTM CRF.

Matokeo thabiti ya modeli zinazosimamiwa yanafungua njia mpya za kutumia mifano kwa ajili ya ugawaji wa kimofolojia katika kazi zinazofuata za uchakataji wa lugha za Nguni. Kwa kazi ya baadaye, utendaji huenda ukaboreshwa zaidi kupitia mafunzo ya nusu-kusimamiwa, kama mifano ya mpangilio hadi mpangilio kwa kawaida hufaidika wakati wa mafunzo kwenye seti kubwa za data. Mazoezi ya lugha mbalimbali yaweza kuchunguzwa pia, kwa sababu ya ufanani uliopo kati ya lugha hizo.

Utendaji wa mifano yote isiyo na usimamizi ni chini sana kuliko mifano yenye usimamizi. Tunadhani kwamba mifano tofauti sana itahitajika ili kufanya maendeleo katika ugawaji wa kimorfolojia usio na usimamizi.

## Shukrani

Kazi hii inatokana na utafiti ulioungwa mkono kwa sehemu na National Research Foundation of South Africa (Grant Number: 129850) na South African Centre for High Performance Computing. Tunashukuru Zola Mahlaza kwa maoni ya thamani, na Francois Meyer kwa kuendesha msingi wa ziada.

## Maelezo

1 Msimbo wa mifano yetu unapatikana katika https://github.com/DarkPr0digy/MORPH_SEGMENT

2 Lugha za Sotho-Tswana, kundi lingine kubwa la lugha za Afrika Kusini, huandikwa kwa mtindo wa kutenganisha: mofimu kwa kawaida huandikwa kama maneno tofauti, ingawa lugha hizo ni za kuunganisha (agglutinative).

Seti 3 za data zinapatikana katika https://repo.sadilar.org/handle/20.500.12185/7

4 Inapatikana katika https://repo.sadilar.org/handle/20.500.12185/7/discover?filtertype=type&filter_relational_operator=equals&filter=Modules

5 https://github.com/TeamHG-Memex/sklearn-crfsuite

## Marejeo

Dzmitry Bahdanau, Kyunghyun Cho, and Yoshua Bengio. 2015. Neural machine translation by jointly learning to align and translate. In International Conference on Learning Representations.

Sonja Bosch, Laurette Pretorius, Kholisa Podile, and Axel Fleisch. 2008. Experimental fast-tracking of morphological analysers for nguni languages. In LREC 2008.

Sonja E. Bosch and Laurette Pretorius. 2017. A Computational Approach to Zulu Verb Morphology within the Context of Lexical Semantics. Lexikos, 27:152 – 182.

Ryan Cotterell, Thomas Müller, Alexander Fraser, and Hinrich Schütze. 2015. Labeled morphological segmentation with semi-Markov models. In Proceedings of the Nineteenth Conference on Computational Natural Language Learning, pages 164–174, Beijing, China. Association for Computational Linguistics.

Ryan Cotterell, Tim Vieira, and Hinrich Schütze. 2016. A joint model of orthography and morphological segmentation. In Proceedings of the 2016 Conference of the North American Chapter of the Association for Computational Linguistics: Human Language Technologies, pages 664–669, San Diego, California. Association for Computational Linguistics.

Mathias Creutz, Teemu Hirsimäki, Mikko Kurimo, Antti Puurula, Janne Pylkkönen, Vesa Siivola, Matti Varjokallio, Ebru Arisoy, Murat Saraçlar, and Andreas Stolcke. 2007. Morph-based speech recognition and modeling of out-of-vocabulary words across languages. ACM Transactions on Speech and Language Processing (TSLP), 5(1):1–29.

Mathias Creutz and Krista Lagus. 2007. Unsupervised models for morpheme segmentation and morphology learning. ACM Trans. Speech Lang. Process., 4(1).

Roald Eiselen and Martin Puttkammer. 2014. Developing text resources for ten south African languages. In Proceedings of the Ninth International Conference on Language Resources and Evaluation (LREC-2014), pages 3698–3703, Reykjavik, Iceland. European Languages Resources Association (ELRA).

Sepp Hochreiter and Jürgen Schmidhuber. 1997. Long short-term memory. Neural computation, 9(8):1735–1780.

Katharina Kann, Ryan Cotterell, and Hinrich Schütze. 2016. Neural morphological analysis: Encodingdecoding canonical segments. In Proceedings of the 2016 Conference on Empirical Methods in Natural Language Processing, pages 961–967, Austin, Texas. Association for Computational Linguistics.

Diederik P. Kingma and Jimmy Ba. 2017. Adam: A method for stochastic optimization. arXiv preprint 1412.6980.

John D. Lafferty, Andrew McCallum, and Fernando C. N. Pereira. 2001. Conditional random fields: Probabilistic models for segmenting and labeling sequence data. In Proceedings of the Eighteenth International Conference on Machine Learning, ICML '01, page 282–289, San Francisco, CA, USA. Morgan Kaufmann Publishers Inc.

Guillaume Lample, Miguel Ballesteros, Sandeep Subramanian, Kazuya Kawakami, and Chris Dyer. 2016. Neural architectures for named entity recognition. In Proceedings of the 2016 Conference of the North American Chapter of the Association for Computational Linguistics: Human Language Technologies, pages 260–270, San Diego, California. Association for Computational Linguistics.

Xuezhe Ma and Eduard Hovy. 2016. End-to-end sequence labeling via bi-directional LSTM-CNNs-CRF. In Proceedings of the 54th Annual Meeting of the Association for Computational Linguistics (Volume 1: Long Papers), pages 1064–1074, Berlin, Germany. Association for Computational Linguistics.

Lulamile Mzamo, Albert Helberg, and Sonja Bosch. 2019a. Evaluation of combined bi-directional branching entropy language models for morphological segmentation of isixhosa. In South African Forum of Artificial Intelligence Research, pages 77–89.

Lulamile Mzamo, Albert Helberg, and Sonja Bosch. 2019b. Towards an unsupervised morphological segmenter for isixhosa. In SAUPEC/RobMech/PRASA, pages 166–170.

Teemu Ruokolainen, Oskar Kohonen, Sami Virpioja, and Mikko Kurimo. 2013. Supervised morphological segmentation in a low-resource learning setting using conditional random fields. In Proceedings of the Seventeenth Conference on Computational Natural Language Learning, pages 29–37, Sofia, Bulgaria. Association for Computational Linguistics.

Tatyana Ruzsics and Tanja Samardžić. 2017. Neural sequence-to-sequence learning of internal word structure. In Proceedings of the 21st Conference on Computational Natural Language Learning (CoNLL 2017), pages 184–194, Vancouver, Canada. Association for Computational Linguistics.

Mike Schuster and Kuldip K Paliwal. 1997. Bidirectional recurrent neural networks. IEEE transactions on Signal Processing, 45(11):2673–2681.

C. E. Shannon. 1948. A Mathematical Theory of Communication. Bell System Technical Journal, 27(3):379–423.

Yan Shao. 2017. Cross-lingual word segmentation and morpheme segmentation as sequence labelling. In The First Workshop on Multi-Language Processing in a Globalising World, pages 75–80. Dublin City University.

Sebastian Spiegler, Bruno Golénia, Ksenia Shalonova, Peter Flach, and Roger Tucker. 2008. Learning the morphology of zulu with different degrees of supervision. In 2008 IEEE Spoken Language Technology Workshop, pages 9–12. IEEE.

Sebastian Spiegler, Andrew van der Spuy, and Peter A. Flach. 2010. Ukwabelana - an open-source morphological Zulu corpus. In Proceedings of the 23rd International Conference on Computational Linguistics (Coling 2010), pages 1020–1028, Beijing, China. Coling 2010 Organizing Committee.

Ilya Sutskever, Oriol Vinyals, and Quoc V Le. 2014. Sequence to sequence learning with neural networks. In Advances in Neural Information Processing Systems, pages 3104–3112.

Elsabé Taljard and Sonja E Bosch. 2006. A comparison of approaches to word class tagging: Disjunctively vs. conjunctively written bantu languages. Nordic journal of African studies, 15(4).

Ashish Vaswani, Noam Shazeer, Niki Parmar, Jakob Uszkoreit, Llion Jones, Aidan N Gomez, Łukasz Kaiser, and Illia Polosukhin. 2017. Attention is all you need. In Advances in Neural Information Processing Systems, pages 5998–6008.

Linlin Wang, Zhu Cao, Yu Xia, and Gerard de Melo. 2016. Morphological segmentation with window lstm neural networks. In Proceedings of the Thirtieth AAAI Conference on Artificial Intelligence, AAAI'16, page 2842–2848. AAAI Press.
