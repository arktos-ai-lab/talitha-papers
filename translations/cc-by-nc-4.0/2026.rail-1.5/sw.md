> Machine translation (sw) of "Benchmarking Text Embedding Models for South African Languages" by Ockert de Villiers, Roald Eiselen, https://aclanthology.org/2026.rail-1.5/, licensed Creative Commons Attribution-NonCommercial 4.0 International (https://creativecommons.org/licenses/by-nc/4.0/). Translation by Ernst van Gassen (Arktos AI Lab), made with open models (fix-deepseek-v4-pro, fix-qwen3.5-397b, glossary, madlad-7b, opus-mt, qwen3.6-27b, rescue-deepseek-v4-pro); checked against the original by automated review, and sentences with errors were replaced by another open-model translation; not reviewed by a human; changes were made.

## Kulinganisha Miundo ya Upachikaji wa Maandishi kwa Lugha za Afrika Kusini

Ockert de Villiers, Roald Eiselen

**Taasisi**  
Ockert de Villiers, Roald Eiselen  
Centre for Text Technology (CTexT)  
North-West University, Potchefstroom, South Africa  


## Muhtasari

Katika kazi hii tunawasilisha mkusanyiko wa miundo ya upachikaji wa lugha moja kwa lugha kumi za Afrika Kusini katika usanifu nne tofauti. Ili kubaini ubora wa miundo ya upachikaji, tunatathmini upachikaji huo kwenye kazi mbili za kuweka lebo za mfuatano, yaani uwekaji lebo wa aina za maneno (POS) na Utambuzi wa Jina la Huluki (NER). Lugha zimepangwa katika lugha za kiunganishi (isiNdebele, isiXhosa, isiZulu, na Siswati), lugha za kitenganishi (Sepedi, Sesotho, Setswana, Tshivenḓa, na Xitsonga), na Kiafrikana ili kubaini ushawishi wa ukubwa wa seti ya data ya mafunzo na taipolojia kwenye ubora wa upachikaji tofauti. Ili kutenga athari za uwakilishi, tunafunza viwekaji lebo vya BiLSTM-CRF, huku tukishikilia usanifu, migawanyo ya data, na bajeti ya mafunzo kuwa thabiti, tukibadilisha tu uwakilishi wa upachikaji wa pembejeo, ambao ni GloVe, fastText, Flair, na RoBERTa. Katika majaribio yetu, GloVe inabaki nyuma ya fastText, Flair, na miundo inayotegemea transfoma, ikithibitisha kwamba vekta tuli za kiwango cha neno hazifai sana kwa lugha zenye mofolojia changamano, zenye rasilimali chache. Upachikaji unaotambua sehemu ndogo za maneno kama vile fastText unasalia kuwa msingi wa kutegemewa na wenye ufanisi wa kikokotozi, huku Flair ikiwa na ushindani zaidi kwa jumla katika kazi zote za uwekaji lebo wa POS na NER.

## Maneno Muhimu

Lugha za Afrika Kusini, upachikaji, uwekaji lebo wa POS, utambuzi wa jina la huluki, NLP yenye rasilimali chache

## 1. Utangulizi

Uwakilishaji wa maneno kwa njia ya vekta katika mfumo wa upachikaji uliashiria mwanzo wa mabadiliko makubwa katika Uchakataji wa Lugha Asilia (NLP). Miundo inayotegemea upachikaji huu imesababisha maboresho mengi ya hali ya juu katika mbinu na matumizi mbalimbali ya isimu kompyuta. Upachikaji pia ulisisitiza maboresho ya awali yaliyowezeshwa na usanifu wa ujifunzajikina, hatimaye kusababisha kuibuka kwa Transformer na 'mapinduzi ya AI' yanayoendelea sasa. Ingawa mifano ya awali ya upachikaji, kama vile Word2Vec na GloVe, imepitwa na uwakilishi wa kimuktadha kama vile BERT, mifano hii ya kimuktadha kwa ujumla inahitaji data nyingi zaidi ya mafunzo ili kujenga uwakilishi mzuri kuliko upachikaji wa awali. Katika mazingira yenye rasilimali chache, upachikaji tuli zaidi bado unaweza kuwa na jukumu katika matumizi ya NLP na utafiti wa lugha ya kompyuta. Katika makala hii, tunatanguliza seti ya mifano ya upachikaji kwa lugha kumi za Afrika Kusini inayoshughulikia usanifu mkuu wa upachikaji na kuthibitisha ubora wao linganishi katika kazi mbili za ufafanuzi wa kiisimu, uwekaji tagi wa aina za maneno (POS) na utambuzi wa huluki zilizotajwa (NER).

Ingawa mifano tofauti ya upachikaji imekuwepo kwa zaidi ya muongo mmoja (Mikolov et al., 2013a; Pennington et al., 2014; Bojanowski et al., 2017; Akbik et al., 2018; Liu et al., 2019), bado kuna idadi ndogo ya upachikaji wa lugha moja unaopatikana kwa lugha zenye ukomo wa rasilimali, na baadhi ya mifano inayopatikana (Grave et al., 2018) imefunzwa kwa data kutoka Wikipedia pekee, ambayo inaweza kuwa na ukomo katika wigo wake. Lugha nyingi za Afrika Kusini zinachukuliwa kuwa za kiambatanishi, zenye muundo tajiri wa mofosintaksia, lakini kuna tofauti katika othografia za lugha hizo. Lugha za Kisotho na Kitwa-Ronga hufuata tahajia tengamano ambapo mofimu huandikwa kama tokeni tofauti, k.m., Sesotho ke a mo rata, huku nyingine zikiwa za unganishi (mofimu zimeunganishwa kuwa neno moja), k.m., isiZulu ngiyamthanda - zote zikimaanisha "Ninampenda". Sifa hizi, zinapounganishwa na mofolojia tajiri na korasi ndogo za mafunzo, zimeonyeshwa hapo awali kuathiri vibaya ubora wa miundo ya kuweka lebo za mfuatano (Loubser na Puttkammer, 2020). Pia kuna swali la kivitendo ambalo bado halijaandikwa vya kutosha: Ni upachikaji upi ambao ni chaguo bora kwa lugha zilizo chini ya vikwazo vya kawaida vya rasilimali chache? Kwa sababu tahajia, mofolojia, na upatikanaji wa data hutofautiana kwa kiasi kikubwa kwa lugha za Afrika Kusini, hii inatoa uwanja mzuri wa majaribio wa kubaini jinsi upachikaji tofauti unavyofanya kazi kati ya tipolojia tofauti na upatikanaji wa data ya mafunzo.

Utafiti huu una malengo matatu: (i) kuanzisha mifano sita tofauti ya upachikaji kwa lugha kumi za Afrika Kusini kutoka kwa usanifu nne wa upachikaji; (ii) kutoa ulinganisho uliodhibitiwa wa mifano hii ya upachikaji kwa ajili ya POS na NER; na (iii) kubaini jinsi upatikanaji wa data na taipolojia ya tahajia (lugha za kiunganishi dhidi ya lugha za kitenganishi) unavyoathiri kwa mfumo ubora wa aina tofauti za upachikaji.

Kwa kuweka modeli, mgawanyo wa data, na bajeti ya mafunzo sawa, kazi hii inatoa kigezo cha upachikaji kinachotenga athari za uwakilishi. Tunatathmini modeli za upachikaji za GloVe (Pennington et al., 2014), fastText (Bojanowski et al., 2017), Flair (Akbik et al., 2018, 2019), RoBERTa (Liu et al., 2019), na XLM-R (Conneau et al., 2020) kwenye uwekaji tagi wa POS na NER kwa lugha kumi za Afrika Kusini, tukipanga lugha kwa othografia za kiunganishi dhidi ya za kitenganishi, na kwa ziada Kiafrikana.

## Michango

Tunatanguliza modeli za upachikaji kwa lugha kumi za Afrika Kusini katika usanifu nne tofauti.

Tunatoa kigezo kinachodhibitiwa kinacholinganisha usanifu tofauti wa upachikaji katika kazi za POS na NER kwa lugha kumi za Afrika Kusini.

Tunatoa uchanganuzi wa taipolojia unaolinganisha matokeo kwa mifumo ya uandishi ya lugha za kiunganishi na za kitenganishi.

## Matokeo muhimu

Kwa kazi za kuweka lebo za mfuatano kama vile uwekaji tagi wa POS na NER, modeli za lugha za LSTM zenye msingi wa herufi za Flair zinaonyesha ubora wa juu zaidi na thabiti zaidi, hasa kwa lugha za kiunganishi. fastText inabaki kuwa mshindani wa karibu, ikitoa utendaji imara wa uwekaji tagi wa POS kwa gharama iliyopunguzwa ya kikokotoo.

## 2. Usuli na Kazi Zinazohusiana

## 2.1. Upachikaji wa Maneno

Upachikaji wa maneno huchora tokeni kwa vekta mnene ambazo zinaweza kutumika kama pembejeo kwa programu mbalimbali za uchakataji wa lugha, lakini pia kama zana ya uchunguzi kwa uchanganuzi wa lugha. Ingawa uwakilishaji wa vekta wa maneno ulianzishwa kwa mara ya kwanza mwaka 2003 (Bengio et al., 2003), uwakilishaji huu ulianza kutumika zaidi baada ya kuanzishwa kwa mifano ya upachikaji ya Word2Vec (Mikolov et al., 2013b,a) na GloVe (Pennington et al., 2014). Upachikaji huu uliruhusu mafunzo bora ya uwakilishaji uliojumuisha taarifa za semantiki na mofosintaksia. Hii iliruhusu usanifu tata zaidi wa neva kuiga kwa usahihi kazi mbalimbali za NLP. Baadaye, mifano mbadala ya upachikaji ilianzishwa, awali kwa kujumuisha maneno-ndogo katika hesabu ya upachikaji (Bojanowski et al., 2017), ikifuatiwa na kuanzishwa kwa upachikaji wa kimuktadha katika kiwango cha herufi (Akbik et al., 2018) na kiwango cha neno (Devlin et al., 2019).

Kufunza mifano ya upachikaji kunahitaji kiasi kikubwa cha data ya maandishi ili kujifunza uwakilishaji wenye taarifa, ambapo mifano ya awali ilifunzwa kwa kutumia korasi za tokeni bilioni kadhaa (Pennington et al., 2014; Mikolov et al., 2013b; Bojanowski et al., 2017), huku mifano ya hivi karibuni ya Transformer kwa lugha zenye rasilimali nyingi na mifano ya lugha nyingi ikifunzwa kwa kutumia mamia ya mabilioni ya tokeni. Upatikanaji wa data katika kiwango hiki unasalia kuwa changamoto kubwa kwa lugha nyingi katika Kusini mwa dunia, na hata wakati kiasi kikubwa cha data kinapatikana, ubora wa data mara nyingi unatia shaka (Kreutzer et al., 2022).

Tunazingatia familia tatu za upachikaji zenye usawazisho tofauti zinazohusiana na lugha za Afrika Kusini: (i) upachikaji tuli wa kiwango cha neno ambao hutoa vekta moja kwa kila tokeni (GloVe); (ii) upachikaji tuli unaotambua sehemu za neno ambao hujumuisha upachikaji kutoka mchanganyiko wa n-gramu za neno na herufi (fastText); na (iii) upachikaji wa muktadha ambao uwakilishi wa tokeni unategemea muktadha wa sentensi (Flair na RoBERTa). Tunasisitiza usindikaji wa maneno yasiyo katika kamusi, uimara wa kimorfolojia, na ufanisi wa data.

Vekta tuli za maneno GloVe (Pennington et al., 2014) hujifunza vekta tuli za maneno kwa kurekebisha modeli ya miraba ndogo yenye uzani kwa takwimu za utokeaji pamoja wa kimataifa, ikifunza zao la nukta la vekta za maneno na muktadha kukadiria logariti ya hesabu za utokeaji pamoja. GloVe huwakilisha kila aina ya neno kwa vekta moja na haiwezi kutoa uwakilishi wa kipekee kwa maneno ambayo hayajaonekana (OOVs).

Vekta tuli zinazofahamu sehemu ndogo za neno fastText (Bojanowski et al., 2017) hutoa upachikaji tuli lakini unaofahamu sehemu ndogo za neno ambao ni thabiti zaidi kwa uchangamano wa kimofolojia na unaweza kuunda vekta kwa maneno ambayo hayajaonekana (OOV). Kila neno linawakilishwa kama mchanganyiko wa vekta za tokeni na n-gramu za herufi, zilizofunzwa kwa lengo la skip-gram au mfuko wa maneno endelevu (CBOW).

Upachikaji wa muktadha Flair (Akbik et al., 2018, 2019) hutoa upachikaji wa tungo za muktadha kwa kufunza miundo ya lugha ya LSTM ya mbele na nyuma katika kiwango cha herufi, na kufanya uwakilishi wa kila tokeni kuwa kazi ya herufi zinazounda tokeni, pamoja na muktadha unaozunguka. Miundo ya Transformer (k.m., BERT (Devlin et al., 2019), RoBERTa (Liu et al., 2019)) hutoa upachikaji wa muktadha katika kiwango cha sehemu ndogo ya neno kupitia uangalizi-binafsi, kwa ujumla ikitoa utendaji imara kwa gharama ya juu ya kikokotoo.

## 2.2. Muktadha wa NLP ya Afrika Kusini

Katika miongo miwili iliyopita, NLP ya Afrika Kusini imekua kwa kiasi kikubwa huku vikundi mbalimbali vya utafiti vikilenga kuendeleza rasilimali na teknolojia za NLP kwa lugha za Afrika Kusini na lugha za Afrika kwa ujumla zaidi, pamoja na mfumo-ikolojia kiasi wa korasi na seti za data (Eiselen and Puttkammer, 2014; Barnard et al., 2014; Orife et al., 2020; Adelani et al., 2021; Dione et al., 2023), lakini changamoto kadhaa zimesalia: upatikanaji usio sawa wa data, tofauti za tahajia (Loubser and Puttkammer, 2020), na ubadilishaji msimbo wa mara kwa mara unaozingatiwa katika mawasiliano ya lugha nyingi (Moodley, 2007; Biswas et al., 2022). Jumuiya ya Masakhane (Orife et al., 2020) imeendeleza uundaji na tathmini shirikishi ya seti ya data na imetoa seti za data za MasakhaNER (Adelani et al., 2021) na MasakhaPOS (Dione et al., 2023) na viwekaji lebo vya msingi vya mfuatano (CNN-BiLSTM-CRF; mBERT/XLM-R iliyorekebishwa vizuri) kwa lugha za Afrika Kusini na za Afrika. Taasisi za ndani zimechangia korasi sambamba (k.m. Autshumato (Groenewald and Fourie, 2009; Gaustad and McKellar, 2024)) na vichanganuzi vya mofolojia (du Toit and Puttkammer, 2021); kazi ya hivi karibuni inaongeza korasi zilizo na ufafanuzi wa kimofolojia kwa lugha tisa za Afrika Kusini (Gaustad and McKellar, 2024).

Hivi karibuni zaidi, kumekuwa na tafiti kadhaa zilizotathmini uwezekano wa mbinu za neva kwa lugha za Afrika Kusini. Loubser na Puttkammer (2020) waliripoti mafanikio makubwa katika uchanganuzi wa maneno ambatani na wastani wa chini kidogo kwa lugha za kiunganishi dhidi ya lugha za kitenganishi katika uwekaji tagi wa POS na NER. du Toit na Puttkammer (2021) walisisitiza jinsi taipolojia inavyoathiri muundo wa modeli kwa lugha za Kinguni. AfriBERTa (Ogueji et al., 2021) na AfroXLMR (Alabi et al., 2022) walionyesha kuwa Transformer za lugha nyingi zenye ushindani zinaweza kufunzwa kwa kutumia korasi za lugha za Afrika ambazo ni ndogo kiasi, jambo linalosisitiza uwezo wa upachikaji wa muktadha wa sehemu ndogo za maneno katika mazingira yenye rasilimali chache.

Licha ya maendeleo haya, uhaba wa data na ukosefu wa usawa vinaendelea, hasa kwa lugha za Afrika Kusini. Ingawa Kiafrikana, Kixhosa, na Kizulu zina korasi kubwa zinazopatikana, Kindebele, Kiswati, Tshivenḓa, na Xitsonga zinaendelea kuwa na upungufu mkubwa wa rasilimali. Bado kuna juhudi kadhaa zinazoendelea za kuboresha upatikanaji wa data katika lugha hizi, lakini nyingi ya lugha hizi zitaendelea kuwa na upungufu wa rasilimali kwa siku zijazo zinazoonekana.

## 3. Modeli za Upachikaji

Ingawa usanifu mbalimbali wa upachikaji hutumia mikakati tofauti ya kujifunza uwakilishi uliovekta, zote zinahitaji kiasi kikubwa cha data ya maandishi. Katika muktadha wa lugha za Afrika Kusini, kiasi cha data kinachopatikana kwa lugha mbalimbali kinatofautiana sana, kutoka kiasi kidogo sana cha data kinachopatikana kwa isiNdebele, hadi kiasi kikubwa kiasi cha data kinachopatikana kwa Afrikaans. Ili kuongeza kiasi cha data ya mafunzo inayopatikana, vyanzo kadhaa vilichunguzwa ili kuthibitisha ubora na umuhimu wake katika kufunza miundo ya upachikaji, ikiwemo OPUS (Skadiņš et al., 2014), Leipzig Corpora Collection (Goldhahn et al., 2012), CommonCrawl, NCHLT (Eiselen na Puttkammer, 2014), na Autshumato (Gaustad et al., 2024a,b; Gaustad na McKellar, 2024; Groenewald na Fourie, 2009).

Baada ya kuondoa vipengee vilivyorudiwa, data yote kutoka kwenye ukusanyaji wa data hizi zinazopatikana kwa umma ilipitishwa kwenye kitambulishi cha Lugha za Afrika Kusini cha NCHLT (Puttkammer et al., 2016) ili kuhakikisha kuwa data yote ilikuwa katika lugha inayohitajika. Baada ya utambuzi wa lugha, data ilisafishwa kwa kuondoa vipengee ambavyo vina uwezekano wa kuwa na muundo mbovu, kama vile sentensi zinazojumuisha nambari pekee, mistari yenye anwani za barua pepe na viungo, na herufi za UTF-8 zenye hitilafu. Hakuna uondoaji wa herufi kubwa au usawazishaji uliofanywa, kwa kuwa sifa hizi zinaweza kuwa muhimu katika baadhi ya miktadha kama vile utambuzi wa huluki zilizotajwa, ambapo matumizi ya herufi kubwa yanabaki kuwa muhimu. Vyanzo hivi viliunganishwa na nyenzo za ndani ambazo mikataba ya hakimiliki imesainiwa, lakini ambazo haziko katika uwanja wa umma, ili kuunda seti za data za lugha moja kwa kila lugha.

Jedwali la 1 linatoa muhtasari wa hesabu za mwisho za sentensi na tokeni za data ya mafunzo ya upachikaji inayopatikana kwa kila lugha. Mbali na tofauti katika upatikanaji wa data kwa lugha husika, tofauti kati ya lugha zinazoandikwa kwa kuunganisha na kwa kutenganisha pia inaonekana kutoka kwenye jedwali hili. Kwa mfano, ingawa Sesotho (sot) na Siswati (ssw) zina idadi sawa ya sentensi zinazopatikana, Siswati ina chini ya nusu ya idadi ya tokeni. Hili ni muhimu hasa kwa upachikaji wa maneno, kwani uwakilishaji uliojifunza unategemea utokeaji pamoja wa maneno, na kwa hiyo, kwa lugha zenye idadi ndogo ya tokeni na saizi kubwa za msamiati, ubora wa upachikaji pia una uwezekano wa kuwa chini. Kwa jumla, mifano sita tofauti ya upachikaji ilifunzwa kwa kila lugha, aina mbili za fastText, mfuko wa maneno endelevu (CBOW) na Skip-grams, upachikaji wa GloVe, upachikaji wa mbele na wa nyuma wa Flair, na mfano wa lugha uliofichwa wa RoBERTa. Maelezo ya parameta juu za mafunzo kwa kila mfano yametolewa katika Jedwali la 3 katika Kiambatisho A.

p04-01.png

Jedwali la 1: Idadi ya sentensi na tokeni za data ya mafunzo ya upachikaji

## 4. Mpangilio wa Majaribio

## 4.1. Seti za Data

Ili kubaini ubora na umuhimu wa upachikaji, tunatathmini upachikaji kwenye kazi mbili za ufafanuzi wa kiisimu: kuweka tagi za POS na NER. Kwa kazi zote mbili, tunatumia korasi zilizopo zilizofafanuliwa kwa lugha za Afrika Kusini kutoka seti tano za data zinazopatikana hadharani:

Data ya MasakhaNER na MasakhaPOS kwa tsn, xho, na zul;

Data ya POS iliyo na maelezo ya NCHLT (Eiselen na Puttkammer, 2014) kwa afr (Puttkammer et al., 2014a) na lugha za kitenganishi (nso, sot, tsn, tso, na ven) (Puttkammer et al., 2014b,c,d,e,f);

Korasi zilizoboreshwa kiisimu (LEC) (Gaustad na Puttkammer, 2022) kwa lugha zinazoandikwa kwa muunganiko (nbl, ssw, xho, na zul) (Puttkammer na Gaustad, 2021); na

NCHLT Korasi zilizofafanuliwa kwa huluki zilizotajwa kwa lugha zote (Eiselen, 2016) (Golele et al., 2016; Mahlangu and Eiselen, 2016; Malangwane et al., 2016; Manzini and Eiselen, 2016; Phakedi and Eiselen, 2016; Podile and Eiselen, 2016; Prinsloo and Eiselen, 2016; Setaka and Eiselen, 2016; Tshikota et al., 2016; van Huyssteen et al., 2016).

Kwa kuwa korasi husika zilizofafanuliwa kwa POS hazikufuata mifumo yote ya ufafanuzi sawa, na ili kufanya ulinganisho kati ya seti za data husika uwezekane, ufafanuzi wote ulirahisishwa hadi kwenye seti ya aina za maneno za ulimwengu wote kama ilivyofafanuliwa kama sehemu ya mradi wa Universal dependency (De Marneffe et al., 2021). Jedwali la 2 linatoa muhtasari wa seti za data husika zilizotumika katika majaribio ya ulinganishaji.

p04-02.png

Jedwali 2: Idadi ya tokeni kwa korasi za POS na NER katika lugha za Afrika Kusini.

## 4.2. Modeli za Upachikaji

Tunalinganisha miundo sita ya upachikaji iliyofunzwa kama ilivyojadiliwa katika Sehemu ya 3 kwa kila lugha. Kando na miundo hii ya lugha moja, tunajumuisha pia muundo wa lugha nyingi, XLM-R-base, ili kubaini kama miundo ya lugha moja inashinda muundo wa lugha nyingi.

fastText (CBOW, Skip-gramu) (Bojanowski et al., 2017)

GloVe (Pennington et al., 2014)

Flair (mbele, nyuma) (Akbik et al., 2018, 2019)

RoBERTa (Liu et al., 2019)

XLM-R-base (Conneau et al., 2020)

## 4.3. Mfumo wa Mafunzo na Vigezo Vikuu

Kwa majaribio yote, tunatumia kiwekaji lebo cha Flair BiLSTM-CRF (Akbik et al., 2019) kufunza na kutathmini miundo husika. Ingawa usanifu wa kisasa zaidi, kama vile waainishaji wenye msingi wa Transformer, umeonyeshwa kuboresha utendaji kwenye baadhi ya kazi za kuweka lebo za mfuatano, majaribio ya awali na Transformer yalifanya vibaya mara kwa mara katika mazingira ya rasilimali chache.

p05-01.png

Kielelezo 1: Alama za Micro-F1 kwa UPOS kwa kila kibadala cha modeli ya upachikaji kwa lugha za kitenganishi

p05-02.png

Kielelezo 2: Alama za Micro-F1 kwa UPOS kwa kila kibadala cha modeli ya upachikaji kwa lugha za kiunganishi na Kiafrikana

Ili kutenga athari za uwakilishi wa upachikaji katika majaribio, tunadumisha vigezo vya modeli, migawanyo ya data, na bajeti ya mafunzo kuwa thabiti katika mikimbio yote; kipengele pekee kinachobadilika ni aina ya upachikaji inayotumika. Tunaboresha kwa kutumia mteremko wa kistokastiki wa gradient (SGD) na kipanga kiwango cha kujifunza cha AnnealOnPlateau, kilichosanidiwa kwa subira ya epoka 3, kipengele cha kupunguza cha 0.5, na kiwango cha chini cha kujifunza (min LR) cha 1×10-4. Tunatumia uondoaji wa neno (0.05) na uondoaji uliofungwa (wa kubadilika) (0.5). Mafunzo yanaendeshwa kwenye GPU ya NVIDIA RTX5000.

Kwa madhumuni ya tathmini, tunatumia Micro-F1 kwenye kiwango cha tokeni kwa uwekaji lebo wa POS (kazi ya kuweka lebo ya tokeni moja), na ulinganifu kamili wa kiwango cha huluki kwa NER (kazi ya kuweka lebo ya tokeni nyingi).

## 5. Matokeo

## 5.1. Uwekaji Tagi wa Aina za Maneno (POS)

Kielelezo 1 na 2 vinaonyesha matokeo ya uwekaji tagi wa POS kwa vibadala vya modeli za upachikaji kwa kila lugha kwa lugha za kitenganishi na lugha za kiunganishi (huku afr ikionyeshwa kando) mtawalia. Kwa lugha za kitenganishi, modeli zote za upachikaji za lugha moja zinafanya vizuri kwa kufanana sana, huku upachikaji wa GloVe ukifanya vibaya kidogo kwa lugha zote za kitenganishi, na modeli ya XLM-R ikifanya vibaya kwa kiasi kikubwa. Hata hivyo, hakuna modeli moja ya upachikaji ambayo mara kwa mara inafanya vizuri zaidi katika lugha zote. Lugha mbili zenye data ndogo sana ya mafunzo ya modeli ya upachikaji, Xitsonga na Tshivenḓa, zinafanya vibaya zaidi kuliko lugha nyingine tatu za kitenganishi, lakini tofauti si kubwa kama inavyoweza kutarajiwa.

Kwa lugha za kiambatanishi, kuna tofauti zaidi kwa modeli husika za upachikaji, hasa kwa modeli za GloVe ambazo zinafanya vibaya kwa kiasi kikubwa kuliko modeli nyingine, isipokuwa kwa isiNdebele na isiZulu, hata ikilinganishwa na upachikaji wa XLM-R. Ufanisi huu dhaifu zaidi wa GloVe unatokana na ukweli kwamba lugha za kiunganishi zina mofolojia changamano zaidi, na kwa upande mwingine, msamiati mkubwa zaidi wenye uwakilishi mwembamba zaidi katika korasi za mafunzo ya upachikaji. Kwa kuwa GloVe haizingatii vipengele vya kimofolojia, kama vile maneno-ndogo, haishangazi kwamba upachikaji huu unafanya vibaya zaidi. Kwa mara nyingine tena, hakuna modeli moja dhahiri ya upachikaji iliyo bora katika hali zote, lakini vibadala vya Flair kwa ujumla ni mojawapo ya modeli mbili zenye utendaji bora katika kazi hii. Kama ilivyokuwa kwa lugha tengamano, modeli ya XLM-R ina utendaji duni zaidi, hata kwa lugha zilizojumuishwa katika mfumo wake wa mafunzo (Kiafrikana na isiXhosa). Kwa kushangaza, lugha zote mbili ambatani zenye data ndogo sana ya mafunzo ya upachikaji, isiNdebele na Siswati, bado zinafikia usahihi mzuri wa kuweka tagi za POS, ikionyesha kwamba hata kwa data ndogo ya mafunzo, modeli za upachikaji za lugha moja hujumuisha taarifa za kutosha za kiisimu kutoa uwekaji tagi sahihi wa POS.

Alama za chini kiasi kwenye seti za data za Masakhane kwa lugha zote mbili ambatani na tengamano zinaweza kuhusishwa hasa na ukweli kwamba seti hizi za data zina data ndogo sana ya mafunzo, lakini pia zinaweza kutokana na vikoa lengwa vya seti husika za data. Kwa kuwa sehemu kubwa ya data ya mafunzo ya upachikaji inatoka katika kikoa cha serikali, na data iliyo na vidokezo ya NCHLT pia inatoka katika kikoa cha serikali, uwakilishi uliojifunza huenda usiwe kiwakilishi cha vikoa ambavyo data ya Masahkane inatoka.

## 5.2. Utambuzi wa Kitu Kilichotajwa kwa Jina (NER)

Matokeo ya NER yametolewa katika Kielelezo 3 na 4 kwa lugha tengamano na ambatani mtawalia. Matokeo yanaonyesha muundo sawa na ule uliopatikana kwa uwekaji tagi za POS, ukiwa na tofauti ndogo kiasi kwa lugha tengamano, tofauti kubwa kiasi kwa lugha ambatani, na hakuna modeli moja ya upachikaji inayofanya vizuri zaidi kwa jumla. Kama ilivyo kwa majaribio ya POS, upachikaji wa GloVe una utendaji duni zaidi kuliko upachikaji mwingine, hasa kwa lugha ambatani. Kwa ujumla hata hivyo, upachikaji unaofanya vizuri zaidi katika lugha zote unaonekana kuwa mojawapo ya vibadala vya Flair, hasa kwa lugha za kiunganishi, na huenda unaweza kuhusishwa na ukweli kwamba upachikaji wa kimuktadha wa kiwango cha herufi unafaa zaidi kutoa taarifa muhimu za vekta ili kutofautisha huluki zilizotajwa katika lugha hizi.

p06-01.png

Kielelezo 3: Alama za Micro-F1 kwa NER kwa kila kibadala cha upachikaji kwa lugha za kitenganishi.

Utendaji duni zaidi wa Sesotho na Tshivenḓa (<.70) unaonekana kuwa ni matokeo ya uthabiti wa ufafanuzi katika data ya mafunzo, lakini pia unaweza kuashiria baadhi ya mapungufu katika miundo ya upachikaji kwa lugha hizi, hasa kwa vile Sesotho ina korasi kubwa kiasi ya mafunzo ya upachikaji, na utendaji sawa na ule wa Sesotho sa Leboa na Setswana ungetarajiwa. Inashangaza pia kwamba isiNdebele na Siswati zote zinafanya vizuri kiasi katika kazi hii, ikizingatiwa data ndogo ya mafunzo ya upachikaji inayopatikana.

Kuhusiana na matokeo kwenye seti za data za Masakhane, na hasa matokeo ya XLM-R, matokeo yetu kwa kiasi fulani yanapingana na yale yaliyowasilishwa na (Dione et al., 2023; Adelani et al., 2022). Hii inaweza kuwa kutokana na ukweli kwamba, katika majaribio yao, walirekebisha kwa ustadi miundo ya upachikaji kama sehemu ya utaratibu wao wa mafunzo. Tuliamua kutorekebisha upachikaji kwa kuzingatia dhana kwamba seti za mafunzo zinazozingatiwa ni ndogo sana, na kurekebisha upachikaji kunaweza kudhoofisha ubora wake kwenye seti kubwa au ya jumla zaidi ya majaribio.

## 6. Mjadala

Kutokana na majaribio yetu na miundo tofauti ya upachikaji wa lugha moja katika anuwai ya lugha na tipolojia, upachikaji wa Flair ndio unaofanya vizuri zaidi kwa uthabiti katika kazi zote za POS na NER na tipolojia tofauti za lugha. Upachikaji wa fastText bado unatoa msingi imara na wenye ufanisi wa kikokotozi (ndani ya chini ya ≈ pointi 0.3 kwa POS na ≈ pointi 1 kwa NER kwa wastani). Mifano changamano zaidi ya Transformer ya RoBERTa inalingana na Flair kwenye POS lakini haizidi Flair au fastText kwenye NER. Upachikaji tuli wa GloVe unafanya vibaya zaidi kwa dhahiri katika kazi zote mbili na kwa lugha zote, hasa kwa lugha za kiunganishi, ambapo ukosefu wake wa uundaji wa sehemu ndogo za maneno na ushughulikiaji wa tokeni zisizo za msamiati au zenye mofolojia changamano unapunguza ubora wa uwakilishi unaopatikana. Zaidi ya hayo, mifano yote inazidi mfano wa lugha nyingi wa XLM-R, hata wakati lugha imejumuishwa katika utaratibu wa mafunzo wa XLMR.

p06-02.png

Kielelezo 4: Alama za Micro-F1 kwa NER kwa kila upachikaji kwa lugha za kiunganishi, ikijumuisha Kiafrikana

## 7. Hitimisho

Katika kazi hii tulianzisha mifano sita ya upachikaji wa lugha moja kwa lugha kumi za Afrika Kusini kutoka kwa usanifu nne za upachikaji, yaani GloVe, fastText, Flair, na RoBERTa. Mifano ya upachikaji ilifunzwa kwa mchanganyiko wa korasi zinazopatikana kwa umma na nyenzo zenye hakimiliki za ndani ya taasisi, kukiwa na tofauti kubwa kati ya korasi kubwa zaidi, zaidi ya tokeni milioni 380 kwa Kiafrikana, na ndogo zaidi, tokeni milioni 3.6 tu kwa isiNdebele. Tofauti hii katika ukubwa wa korasi ya mafunzo, na asili mbalimbali za tahajia za lugha za Afrika Kusini zilifanya mifano hii kuwa uwanja bora wa majaribio wa kutathmini athari ambazo ukubwa wa data ya mafunzo na tipolojia ya lugha zote zina nazo kwenye kazi za ufafanuzi wa kilugha.

Katika majaribio yetu ya kuweka tagi za POS na NER tuligundua kwamba ingawa lugha zilizo na seti kubwa za mafunzo ya upachikaji zilifanya vizuri zaidi kuliko zile zilizo na seti ndogo, uwakilishi wa upachikaji katika lugha zote ulitoa matokeo yanayokubalika kwa kiasi kwa lugha zote isipokuwa moja au mbili. Ilionyeshwa pia kwamba modeli hizi za upachikaji za lugha moja hufanya vizuri zaidi kuliko modeli ya lugha nyingi ya XLM-R katika majaribio yote, hata kwa lugha zilizojumuishwa katika utaratibu wa mafunzo wa XLM-R. Ingawa modeli nyingi za upachikaji zilifanya kazi kwa kulinganishwa ndani ya kila lugha, upachikaji wa Flair hufanya vizuri mara kwa mara, bila kujali kazi au taipolojia. Modeli za Transformer za RoBERTa ambazo ni changamano zaidi na zenye gharama kubwa kikokotoo hazikufanya vizuri vile, lakini zinaweza kufaa zaidi kwa kazi nyingine isipokuwa uwekaji lebo wa mfuatano wa kiisimu katika mazingira yenye rasilimali chache.

Ingawa modeli hizi hutoa msingi mzuri na hatua ya kuanzia kwa kutoa uwakilishi wa vekta, kuna njia kadhaa za utafiti wa baadaye ambazo zimesalia. Mbali na urekebishaji mzuri wa modeli zilizopo za lugha nyingi, na hasa modeli zenye mwelekeo wa Kiafrika, kwa data ya ziada kwa lugha hizi zenye rasilimali chache, modeli hizi za upachikaji zinapaswa kujaribiwa kwenye aina mbalimbali zaidi za kazi zaidi ya uwekaji lebo wa mfuatano. Utafiti zaidi kuhusu asili na uwakilishi wa ndani wa modeli za upachikaji unaweza pia kutoa ufahamu zaidi kuhusu aina ya taarifa iliyosimbwa katika modeli ambazo zinaweza kutumika katika maendeleo zaidi ya NLP na utafiti wa isimu kikokotoo kwa lugha za Afrika Kusini.

## 8. Mapungufu

Hitimisho letu lina mipaka kutokana na ukosefu wa usawa wa ukubwa wa seti ya data katika lugha zote na kwa usanifu thabiti; matokeo yanaweza kutofautiana kwa modeli kubwa zaidi au viwekaji lebo mbadala, pamoja na mipangilio au usanidi mwingine. Zaidi ya hayo, sehemu kubwa ya data iliyotumika kufunza upachikaji na viwekaji lebo vilivyofuata inatoka katika nyaraka za serikali, hasa kwa lugha zenye data chache sana. Miundo hii na matokeo yaliyoripotiwa yanaweza kuharibika kwa kiasi kikubwa kwenye seti za majaribio katika vikoa vingine. Mwishowe, miundo ya upachikaji imejaribiwa tu kwenye kazi mbili za kuweka lebo za mfuatano, na manufaa yake kwa kazi ngumu zaidi na vigezo vingine vya upimaji yanapaswa kuthibitishwa.

## Maelezo

1 https://commoncrawl.org/

2 https://github.com/masakhane-io/masakhane-ner

3 https://github.com/masakhane-io/masakhane-pos

4 Miundo yote ya upachikaji inapatikana kwa kupakuliwa kutoka https://repo.sadilar.org/home

5 Matokeo kamili yanapatikana katika Jedwali 4 na 5 katika Kiambatisho B

## 9. Marejeo

David Ifeoluwa Adelani, Jade Abbott, Graham Neubig, Daniel D'Souza, Julia Kreutzer, Constantine Lignos, Chester Palen-Michel, Happy Buzaaba, Shruti Rijhwani, Sebastian Ruder, et al. 2021. Masakhaner: Named entity recognition for african languages. Transactions of the Association for Computational Linguistics, 9:1116–1131.

David Ifeoluwa Adelani, Graham Neubig, Sebastian Ruder, Shruti Rijhwani, Michael Beukman, Chester Palen-Michel, Constantine Lignos, Jesujoba O. Alabi, Shamsuddeen H. Muhammad, Peter Nabende, Cheikh M. Bamba Dione, Andiswa Bukula, Rooweither Mabuya, Bonaventure F. P. Dossou, Blessing Sibanda, Happy Buzaaba, Jonathan Mukiibi, Godson Kalipe, Derguene Mbaye, Amelia Taylor, Fatoumata Kabore, Chris Chinenye Emezue, Anuoluwapo Aremu, Perez Ogayo, Catherine Gitau, Edwin Munkoh-Buabeng, Victoire Memdjokam Koagne, Allahsera Auguste Tapo, Tebogo Macucwa, Vukosi Marivate, Elvis Mboning, Tajuddeen Gwadabe, Tosin Adewumi, Orevaoghene Ahia, Joyce Nakatumba-Nabende, Neo L. Mokono, Ignatius Ezeani, Chiamaka Chukwuneke, Mofetoluwa Adeyemi, Gilles Q. Hacheme, Idris Abdulmumin, Odunayo Ogundepo, Oreen Yousuf, Tatiana Moteu Ngoli, and Dietrich Klakow. 2022. MasakhaNER 2.0: Africa-centric transfer learning for named entity recognition. In Proceedings of the 2022 Conference on Empirical Methods in Natural Language Processing, pages 4488–4508, Abu Dhabi, United Arab Emirates. Association for Computational Linguistics.

Alan Akbik, Tanja Bergmann, Duncan Blythe, Kashif Rasul, Stefan Schweter, and Roland Vollgraf. 2019. Flair: An easy-to-use framework for state-of-the-art nlp. In Proceedings of the 2019 Conference of the North American Chapter of the Association for Computational Linguistics: Demonstrations, pages 54–59, Minneapolis, USA. ACL.

Alan Akbik, Duncan Blythe, and Roland Vollgraf. 2018. Contextual string embeddings for sequence labeling. In Proceedings of the 27th International Conference on Computational Linguistics (COLING), pages 1638–1649, Santa Fe, New Mexico. ACL.

Jesujoba O. Alabi, David Ifeoluwa Adelani, Marius Mosbach, and Dietrich Klakow. 2022. Adapting pre-trained language models to African languages via multilingual adaptive fine-tuning. In Proceedings of the 29th International Conference on Computational Linguistics, pages 4336–4349, Gyeongju, Republic of Korea. International Committee on Computational Linguistics.

Etienne Barnard, Marelie H. Davel, Charl van Heerden, Febe de Wet, and Jaco Badenhorst. 2014. The NCHLT speech corpus of the south african languages. In Proceedings of the 4th Workshop on Spoken Language Technologies for Under-resourced Languages (SLTU), St. Petersburg, Russia. ISCA.

Yoshua Bengio, Réjean Ducharme, Pascal Vincent, and Christian Jauvin. 2003. A neural probabilistic language model. Journal of machine learning research, 3(Feb):1137–1155.

Astik Biswas, Emre Yılmaz, Ewald van der Westhuizen, Febe de Wet, and Thomas Niesler. 2022. Code-switched automatic speech recognition in five south african languages. Computer Speech & Language, 71:101262.

Piotr Bojanowski, Edouard Grave, Armand Joulin, and Tomas Mikolov. 2017. Enriching word vectors with subword information. Transactions of the Association for Computational Linguistics, 5:135–146.

Alexis Conneau, Kartikay Khandelwal, Naman Goyal, Vishrav Chaudhary, Guillaume Wenzek, Francisco Guzmán, Edouard Grave, Myle Ott, Luke Zettlemoyer, and Veselin Stoyanov. 2020. Unsupervised cross-lingual representation learning at scale. In Proceedings of the 58th Annual Meeting of the Association for Computational Linguistics, pages 8440–8451, Online. Association for Computational Linguistics.

Marie-Catherine De Marneffe, Christopher D Manning, Joakim Nivre, and Daniel Zeman. 2021. Universal Dependencies. Computational Linguistics, 47(2):255–308.

Jacob Devlin, Ming-Wei Chang, Kenton Lee, and Kristina Toutanova. 2019. Bert: Pre-training of deep bidirectional transformers for language understanding. In Proceedings of NAACL-HLT 2019, pages 4171–4186.

Cheikh M. Bamba Dione, David Ifeoluwa Adelani, Peter Nabende, Jesujoba Alabi, Thapelo Sindane, Happy Buzaaba, Shamsuddeen Hassan Muhammad, Chris Chinenye Emezue, Perez Ogayo, Anuoluwapo Aremu, Catherine Gitau, Derguene Mbaye, Jonathan Mukiibi, Blessing Sibanda, Bonaventure F. P. Dossou, Andiswa Bukula, Rooweither Mabuya, Allahsera Auguste Tapo, Edwin Munkoh-Buabeng, Victoire Memdjokam Koagne, Fatoumata Ouoba Kabore, Amelia Taylor, Godson Kalipe, Tebogo Macucwa, Vukosi Marivate, Tajuddeen Gwadabe, Mboning Tchiaze Elvis, Ikechukwu Onyenwe, Gratien Atindogbe, Tolulope Adelani, Idris Akinade, Olanrewaju Samuel, Marien Nahimana, Théogène Musabeyezu, Emile Niyomutabazi, Ester Chimhenga, Kudzai Gotosa, Patrick Mizha, Apelete Agbolo, Seydou Traore, Chinedu Uchechukwu, Aliyu Yusuf, Muhammad Abdullahi, and Dietrich Klakow. 2023. MasakhaPOS: Part-of-Speech tagging for typologically diverse African languages. In Proceedings of the 61st Annual Meeting of the Association for Computational Linguistics (Volume 1: Long Papers), pages 10883–10900, Toronto, Canada. Association for Computational Linguistics.

J. du Toit and M. Puttkammer. 2021. Neural approaches to core technologies for nguni languages. Information, 12(7):276.

Roald Eiselen. 2016. Government domain named entity recognition for South African languages. In Proceedings of the Tenth International Conference on Language Resources and Evaluation (LREC'16), pages 3344–3348, Portorož, Slovenia. European Language Resources Association (ELRA).

Roald Eiselen and Martin J. Puttkammer. 2014. Developing text resources for ten South African languages. In Proceedings of the Ninth International Conference on Language Resources and Evaluation (LREC 2014), pages 3698–3703, Reykjavik, Iceland. European Language Resources Association (ELRA).

Tanja Gaustad and Cindy McKellar. 2024. Updated morphologically annotated corpora for 9 South African languages. Journal of Open Humanities Data, 10(38):1–5.

Tanja Gaustad, Cindy McKellar, and Martin Puttkammer. 2024a. Dataset for Siswati: Parallel textual data for English and Siswati and monolingual textual data for Siswati. Data in Brief, 54.

Tanja Gaustad, Cindy A. McKellar, and Martin J. Puttkammer. 2024b. Machine translation training data for English–Tshivenḓa. Data in Brief, 57.

Tanja Gaustad and Martin J. Puttkammer. 2022. Linguistically annotated dataset for four official South African languages with a conjunctive orthography: isiNdebele, isiXhosa, isiZulu, and Siswati. Data in Brief, 41.

Dirk Goldhahn, Thomas Eckart, and Uwe Quasthoff. 2012. Building large monolingual dictionaries at the Leipzig corpora collection: From 100 to 200 languages. In Proceedings of the 8th International Language Resources and Evaluation (LREC'12), pages 759–765, Istanbul, Turkey. European Language Resource Association (ELRA).

Edouard Grave, Piotr Bojanowski, Prakhar Gupta, Armand Joulin, and Tomas Mikolov. 2018. Learning word vectors for 157 languages. In Proceedings of the International Conference on Language Resources and Evaluation (LREC 2018).

Hendrik Johannes Groenewald and Wildrich Fourie. 2009. Introducing the autshumato integrated translation environment. In Proceedings of the 13th Annual Conference of the European Association for Machine Translation (EAMT), Barcelona, Spain.

Julia Kreutzer, Isaac Caswell, Lisa Wang, Ahsan Wahab, Daan van Esch, Nasanbayar Ulzii-Orshikh, Allahsera Tapo, Nishant Subramani, Artem Sokolov, and Claytone Sikasote. 2022. Quality at a glance: An audit of web-crawled multilingual datasets. Transactions of the Association for Computational Linguistics, 10:50–72.

Yinhan Liu, Myle Ott, Naman Goyal, Jingfei Du, Mandar Joshi, Danqi Chen, Omer Levy, Mike Lewis, Luke Zettlemoyer, and Veselin Stoyanov. 2019. Roberta: A robustly optimized bert pretraining approach. arXiv preprint arXiv:1907.11692.

Melinda Loubser and Martin J. Puttkammer. 2020. Viability of neural networks for core technologies for resource-scarce languages. Information, 11(1):41.

Tomas Mikolov, Kai Chen, Greg Corrado, and Jeffrey Dean. 2013a. Efficient estimation of word representations in vector space. arXiv preprint arXiv:1301.3781.

Tomas Mikolov, Ilya Sutskever, Kai Chen, Greg S. Corrado, and Jeffrey Dean. 2013b. Distributed representations of words and phrases and their compositionality. In Advances in Neural Information Processing Systems (NeurIPS 2013), volume 26.

Visvaganthie Moodley. 2007. Codeswitching in the multilingual english first language classroom. International Journal of Bilingual Education and Bilingualism, 10(6):707–722.

Kelechi Ogueji, Yuxin Zhu, and Jimmy Lin. 2021. Small data? no problem! exploring the viability of pretrained multilingual language models for low-resourced languages. In Proceedings of the 1st Workshop on Multilingual Representation Learning, pages 116–126.

Iroro Orife, Julia Kreutzer, Blessing Sibanda, Daniel Whitenack, Kathleen Siminyu, Laura Martinus, Jamiil Toure Ali, Jade Abbott, Vukosi Marivate, Salomon Kabongo, et al. 2020. Masakhane: Machine translation for africa. arXiv preprint arXiv:2003.11529.

Jeffrey Pennington, Richard Socher, and Christopher D. Manning. 2014. Glove: Global vectors for word representation. In Proceedings of the 2014 Conference on Empirical Methods in Natural Language Processing (EMNLP), pages 1532–1543, Doha, Qatar. ACL.

Raivis Skadiņš, Jörg Tiedemann, Roberts Rozis, and Daiga Deksne. 2014. Billions of parallel words for free: Building and using the eu bookshop corpus. In Proceedings of the 9th International Conference on Language Resources and Evaluation (LREC-2014), Reykjavik, Iceland. European Language Resources Association (ELRA).

## 10. Marejeo ya Rasilimali za Lugha

N.C.P. Golele and X.E. Mabaso and Roald Eiselen. 2016. NCHLT Xitsonga Named Entity Annotated Corpus. Centre for Text Technology (CTexT). SADiLaR Language Resource Repository. PID https://hdl.handle.net/20.500.12185/362.

K.S. Mahlangu and Roald Eiselen. 2016. NCHLT isiNdebele Named Entity Annotated Corpus. Centre for Text Technology (CTexT). SADiLaR Language Resource Repository. PID https://hdl.handle.net/20.500.12185/306.

B.B. Malangwane and M.N. Kekana and S.S. Sedibe and B.C. Ndhlovu and Roald Eiselen. 2016. NCHLT Siswati Named Entity Annotated Corpus. Centre for Text Technology (CTexT). SADiLaR Language Resource Repository. PID https://hdl.handle.net/20.500.12185/346.

A.N. Manzini and Roald Eiselen. 2016. NCHLT isiZulu Named Entity Annotated Corpus. Centre for Text Technology (CTexT). SADiLaR Language Resource Repository. PID https://hdl.handle.net/20.500.12185/319.

S.S.B.M. Phakedi and Roald Eiselen. 2016. NCHLT Setswana Named Entity Annotated Corpus. Centre for Text Technology (CTexT). SADiLaR Language Resource Repository. PID https://hdl.handle.net/20.500.12185/341.

K. Podile and Roald Eiselen. 2016. NCHLT isiXhosa Named Entity Annotated Corpus. Centre for Text Technology (CTexT). SADiLaR Language Resource Repository. PID https://hdl.handle.net/20.500.12185/312.

D.J. Prinsloo and Roald Eiselen. 2016. NCHLT Sepedi Named Entity Annotated Corpus. Centre for Text Technology (CTexT). SADiLaR Language Resource Repository. PID https://hdl.handle.net/20.500.12185/328.

Martin Puttkammer and Tanja Gaustad. 2021. Linguistically enriched corpora for conjunctively written South African languages. Centre for Text Technology (CTexT). SADiLaR Language Resource Repository. PID https://hdl.handle.net/20.500.12185/546.

Martin Puttkammer and Justin Hocking and Roald Eiselen. 2016. NCHLT South African Language Identifier. Centre for Text Technology (CTexT). SADiLaR Language Resource Repository. PID https://hdl.handle.net/20.500.12185/350.

Martin Puttkammer and Martin Schlemmer and Ruan Bekker. 2014a. NCHLT Afrikaans Annotated Text Corpora. Centre for Text Technology (CTexT). SADiLaR Language Resource Repository. PID https://hdl.handle.net/20.500.12185/296.

Martin Puttkammer and Martin Schlemmer and Ruan Bekker. 2014b. NCHLT Sepedi Annotated Text Corpora. Centre for Text Technology (CTexT). SADiLaR Language Resource Repository. PID https://hdl.handle.net/20.500.12185/325.

Martin Puttkammer and Martin Schlemmer and Ruan Bekker. 2014c. NCHLT Sesotho Annotated Text Corpora. Centre for Text Technology (CTexT). SADiLaR Language Resource Repository. PID https://hdl.handle.net/20.500.12185/332.

Martin Puttkammer and Martin Schlemmer and Ruan Bekker. 2014d. NCHLT Setswana Annotated Text Corpora. Centre for Text Technology (CTexT). SADiLaR Language Resource Repository. PID https://hdl.handle.net/20.500.12185/337.

Martin Puttkammer and Martin Schlemmer and Ruan Bekker. 2014e. NCHLT Siswati Annotated Text Corpora. Centre for Text Technology (CTexT). SADiLaR Language Resource Repository. PID https://hdl.handle.net/20.500.12185/344.

Martin Puttkammer and Martin Schlemmer and Ruan Bekker. 2014f. NCHLT Tshivenda Annotated Text Corpora. Centre for Text Technology (CTexT). SADiLaR Language Resource Repository. PID https://hdl.handle.net/20.500.12185/353.

M. Setaka and Roald Eiselen. 2016. NCHLT Sesotho Named Entity Annotated Corpus. Centre for Text Technology (CTexT). SADiLaR Language Resource Repository. PID https://hdl.handle.net/20.500.12185/334.

S.L. Tshikota and M.E. Takalani and A. Nyoni and Roald Eiselen. 2016. NCHLT Tshivenda Named Entity Annotated Corpus. Centre for Text Technology (CTexT). SADiLaR Language Resource Repository. PID https://hdl.handle.net/20.500.12185/355.

Gerhard van Huyssteen and Martin Puttkammer and E.B. Trollip and J.C. Liversage and Roald Eiselen. 2016. NCHLT Afrikaans Named Entity Annotated Corpus. Centre for Text Technology (CTexT). SADiLaR Language Resource Repository. PID https://hdl.handle.net/20.500.12185/299.

## Kiambatisho A: Vigezo vya Mafunzo ya Modeli za Upachikaji

Jedwali la 3 linatoa maelezo kuhusu parameta juu muhimu zilizotumika wakati wa mafunzo ya miundo ya upachikaji. Parameta juu zilizoripotiwa zilichaguliwa awali baada ya kufanya majaribio ya awali kwa lugha zote za kiunganishi na za kitenganishi. Kutokana na idadi kubwa ya parameta juu zinazowezekana, ni vigezo tu vilivyojaribiwa kwa uwazi na vinavyokengeuka kutoka kwa thamani chaguomsingi ndivyo vimeripotiwa hapa.

p10-01.png

Jedwali la 3: Parameta juu za mafunzo kwa miundo ya upachikaji katika lugha za Kiafrikana, kiunganishi, na kitenganishi.

## Kiambatisho B: Matokeo Kamili ya Tathmini

p11-01.png

Jedwali la 4: Alama za Micro-F1 kwa UPOS kwa kila kibadala cha muundo wa upachikaji katika lugha kumi za Afrika Kusini

p11-02.png

Jedwali la 5: Alama za Micro-F1 kwa NER kwa kila kibadala cha muundo wa upachikaji katika lugha kumi za Afrika Kusini
