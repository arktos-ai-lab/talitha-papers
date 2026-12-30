> Machine translation (sw) of "YoNER: A New Yorùbá Multi-domain Named Entity Recognition Dataset" by Peace Busola Falola, Jesujoba Alabi, Solomon O. Akinola, Folashade T. Ogunajo, Emmanuel Oluwadunsin Alabi, David Ifeoluwa Adelani, https://aclanthology.org/2026.lrec-1.567/, licensed Creative Commons Attribution-NonCommercial 4.0 International (https://creativecommons.org/licenses/by-nc/4.0/). Translation by Ernst van Gassen (Arktos AI Lab), made with open models (fix-deepseek-v4-pro, fix-qwen3.5-397b, glossary, qwen3.6-27b, rescue-deepseek-v4-pro, rescue-deepseek-v4-pro-bank); checked against the original by automated review, and sentences with errors were replaced by another open-model translation; not reviewed by a human; changes were made.

## YoNER: Seti mpya ya Data ya Utambuzi wa Huluki zenye Majina ya Vikoa Vingi vya Kiyorùbá

Peace Busola Falola, Jesujoba Alabi, Solomon O. Akinola, Folashade T. Ogunajo, Emmanuel Oluwadunsin Alabi, David Ifeoluwa Adelani

**Taasisi**  
Peace Busola Falola1, Jesujoba O. Alabi2, Solomon O. Akinola1, Folashade T. Ogunajo3,  
Emmanuel Oluwadunsin Alabi1, David Ifeoluwa Adelani5  
1University of Ibadan, Nigeria, 2Saarland University, Germany, 3Atiba University, Nigeria,  
5Mila - Quebec AI Institute, McGill University, and Canada CIFAR AI Chair  
, 

## Muhtasari

Utambuzi wa Huluki zenye Majina (NER) ni kazi msingi ya NLP, lakini utafiti katika Kiyorùbá umekuwa ukizuiliwa na rasilimali chache na mahususi kwa kikoa. Rasilimali zilizopo, kama vile MasakhaNER (korasi ya kikoa cha habari iliyofafanuliwa kwa mikono) na WikiAnn (iliyoundwa kiotomatiki kutoka Wikipedia), ni za thamani lakini zina ufunikaji mdogo wa kikoa. Ili kushughulikia pengo hili, tunawasilisha YoNER, seti mpya ya data ya NER ya Kiyorùbá ya vikoa vingi inayopanua ufunikaji wa huluki zaidi ya habari na Wikipedia. Seti hiyo ya data inajumuisha takriban sentensi 5,000 na vipashio msingi 100,000 vilivyokusanywa kutoka vikoa vitano vikiwemo Biblia, Blogu, Filamu, Matangazo ya Redio na Wikipedia, na kufafanuliwa kwa aina tatu za huluki: Mtu (PER), Shirika (ORG) na Mahali (LOC), kwa kufuata miongozo ya mtindo wa CoNLL. Ufafanuzi ulifanywa kwa mikono na wazungumzaji watatu wa asili wa Kiyorùbá, kwa upatanifu baina ya wafafanuzi wa zaidi ya 0.70, kuhakikisha ubora wa juu na uthabiti. Tunalinganisha modeli kadhaa za kisimbaji cha Transformer kwa kutumia majaribio ya vikoa mtambuka na MasakhaNER 2.0, na pia tunatathmini athari za data chache za ndani ya kikoa kwa kutumia YoNER na mipangilio ya kati ya lugha na seti za data za Kiingereza. Matokeo yetu yanaonyesha kuwa modeli zenye mwelekeo wa Kiafrika zinafanya vizuri zaidi kuliko modeli za jumla za lugha nyingi kwa Kiyorùbá, lakini utendaji wa vikoa mtambuka unashuka kwa kiasi kikubwa, hasa kwa vikoa vya blogu na filamu. Zaidi ya hayo, tuliona kwamba vikoa rasmi vinavyohusiana kwa karibu, kama vile habari na Wikipedia, huhamisha kwa ufanisi zaidi. Kwa kuongezea, tunatanguliza modeli mpya ya lugha mahususi ya Yorùbá (OyoBERT) ambayo inazishinda modeli za lugha nyingi katika tathmini ya ndani ya kikoa. Tunatoa hadharani seti ya data ya YoNER na modeli zilizofunzwa awali za OyoBERT ili kusaidia utafiti wa siku zijazo kuhusu uchakataji wa lugha asilia wa Yorùbá.

## Maneno Muhimu

Utambuzi wa Huluki zenye Majina, Lugha yenye Rasilimali Chache, NLP ya Kiafrika, NER ya Vikoa Vingi, Yorùbá

## 1. Utangulizi

Utambuzi wa huluki zenye majina (NER) ni kazi ya msingi ya NLP ambayo hutambua na kuainisha huluki zenye majina (k.m. jina la mtu, mashirika, maeneo) katika maandishi ikiwa na matumizi kadhaa katika uchimbaji wa taarifa, kujibu maswali, na utambuzi wa usemi (Tjong Kim Sang na De Meulder, 2003; Yamada et al., 2020; Caubrière et al., 2020). Ili kuwezesha utumikaji mpana, modeli za NER zinatengenezwa kwa vikoa mbalimbali (Weischedel et al., 2011), na mbinu za kuwezesha urekebishaji wa haraka katika vikoa vingi zinasalia kuwa eneo tendaji la utafiti (Yang na Katiyar, 2020; Das et al., 2022b; Ashok na Lipton, 2023; Xue et al., 2024; Huang et al., 2025). Ingawa kuna seti kadhaa za data za vikoa vingi zinazopatikana kwa lugha zenye rasilimali nyingi kama vile Kiingereza, mara nyingi hazipo kwa lugha zenye rasilimali chache, ambapo seti za data zilizopo kwa kawaida huwa na mipaka ya vikoa vya Wikipedia au habari (Palen-Michel et al., 2024).

Kwa lugha zenye rasilimali chache kama vile Yorùbá, inayozungumzwa na zaidi ya watu milioni 50 nchini Nigeria na nchi jirani za Kiafrika, NER ni muhimu kwa uchimbaji wa taarifa na pia ina jukumu muhimu la kutambua majina ya Kiafrika na dhana za kitamaduni ambazo mara nyingi hazitambuliwi na mifumo ya sasa ya AI (Olatunji et al., 2023). Hivi karibuni, kumekuwa na juhudi kadhaa za kuunda seti za data za NER zilizofafanuliwa na binadamu kwa Kiyorùbá lakini nyingi ziko katika kikoa cha "habari" (Alabi et al., 2020; Adelani et al., 2021, 2022). Nje ya habari, data nyingine inayopatikana ni WikiANN inayotegemea Wikipedia, hata hivyo, ufafanuzi huundwa kiotomatiki na kuna sampuli 100 pekee za majaribio na huluki chache.

Katika makala hii, tunaunda seti ya data ya kwanza ya NER ya Kiyorùbá yenye vikoa vingi inayojulikana kama YoNER. YoNER inashughulikia vikoa vitano tofauti vikiwemo: Biblia, Blogu, Filamu, Matangazo ya Redio, na Wikipedia. Kila kikoa kina kati ya sentensi 800 na 1400 zilizokusanywa kutoka vyanzo mbalimbali na mzungumzaji asilia wa Kiyorùbá. Kisha tuliajiri wazungumzaji asilia watatu kwa ajili ya ufafanuzi na udhibiti wa ubora. Kwa kutumia YoNER, tunajaribu kujibu maswali yafuatayo ya utafiti: (1) Je, data ya NER ya Habari inahamishwa vipi kwenye vikoa mbalimbali? (2) Je, data ndogo ya ndani ya kikoa k.m. sentensi 200 inawezaje kuboresha uhamishaji wa kikoa? (3) Je, modeli za BERT ya lugha moja huongeza uhamishaji wa vikoa vingi ikilinganishwa na modeli za BERT ya lugha nyingi katika mazingira ya rasilimali ndogo? Ili kujibu swali la tatu, tulifunza awali modeli mpya ya BERT ya Kiyorùbá (Oyo-BERT) na tukalinganisha utendakazi na modeli za BERT zinazolenga Afrika kama vile AfroXLMR (Alabi et al., 2022). Mwishowe, tunapanua tathmini hii kwa lugha ya Kiingereza ili kuona kama matokeo yaleyale yanabaki kuwa kweli, kwa kulinganisha English RoBERTa-Large na XLM-Roberta-Large.

Tathmini yetu inaonyesha kurekebisha modeli ya NER kwa vikoa vingine ni changamoto kubwa hasa kwa kikoa cha Blogu na Filamu, mara nyingi kukiwa na huluki chache. Urekebishaji bora zaidi ulikuwa kutoka Habari kwenda Wikipedia. Zaidi ya hayo, kurekebisha kutoka kikoa cha Habari za Kiyorùbá kulipata utendaji bora kuliko data ya Kiingereza ya CoNLL NER ikiwa na karibia mara mbili ya data zake zoezi, hii inaonyesha kwamba lugha chanzo na ukaribu wa vikoa chanzo na lengo, vyote viwili, ni muhimu kwa usawa. Tulipata urekebishaji bora zaidi kwa kuchanganya data ndogo ya ndani ya kikoa kutoka vyanzo vyote na kikoa cha Habari ili kufikia matokeo ya kuvutia zaidi. Ingawa OyoBERT mpya iliyotengenezwa inaonekana kupata utendakazi bora kuliko AfroXLMR, haionekani kupata matokeo bora ya uhamishaji wa vikoa mtambuka.

## 2. Kazi Zinazohusiana

NER kwa lugha zenye rasilimali chache hivi karibuni imepata usikivu unaokua kadri uundaji wa modeli za lugha nyingi kama vile mBERT (Devlin et al., 2019) na XLM-R (Conneau et al., 2020) umewezesha kuhamisha mafunzo kwa ufanisi kati ya lugha. Mifumo ya jadi ya NER ilitegemea sana seti kubwa za data zilizofafanuliwa, ambazo ni adimu kwa lugha nyingi zenye rasilimali chache. Modeli za lugha nyingi zilizofunzwa awali zimesaidia kuziba pengo hili kwa kuhamisha maarifa kutoka lugha zenye rasilimali nyingi hadi kuunda modeli zenye ushindani katika mazingira ya bila mfano na kwa mifano michache (Zhao et al., 2021; Adelani et al., 2021; Schmidt et al., 2022). Maendeleo haya yamefungua fursa mpya kwa lugha ambazo hapo awali zilihudumiwa kidogo katika utafiti wa NLP.

Katika muktadha wa Afrika wenye lugha kadhaa zenye rasilimali chache, maendeleo makubwa yamepatikana kupitia mipango inayoongozwa na jamii inayolenga kujenga seti za data za msingi na vigezo vya upimaji. Jitihada ya kwanza ilikuwa ya Alabi et al. (2020) ambao walitengeneza data ya NER ya Kiyorùbá kulingana na makala za habari za Global Voices, ikiwa na vipashio msingi 26K. Mradi wa MasakhaNER (MasakhaNER 1.0 na MasakhaNER 2.0) uliunda rasilimali kubwa zaidi (Adelani et al., 2021, 2022) zenye vipashio msingi 83K na 244K (kati ya sentensi 3K na 10K) mtawalia. Seti za data za MasakhaNER zinawakilisha seti za data za NER za ubora wa juu, zilizofafanuliwa kwa mikono kwa lugha zaidi ya 21 za Afrika kutoka kikoa cha habari, zikiwemo Kiyorùbá. Seti nyingine za data za NER zinazopatikana ni WikiAnn (Pan et al., 2017) na NaijaNER (Oyewusi et al., 2021). Ile ya kwanza imefafanuliwa kiotomatiki kutoka Wikipedia kwa kuhamisha ufafanuzi kutoka Kiingereza, hata hivyo ukubwa wake ni mdogo (seti ya majaribio ya sentensi 100) wakati ile ya pili pia inategemea kikoa cha habari lakini walipanua aina za huluki kutoka nne (PER, ORG, LOC na DATE) hadi aina 18 za huluki zinazoshughulikiwa na OntoNotes (Weischedel et al., 2011). Seti za data zilizopo hazijumuishi vikoa mbalimbali, na tunashughulikia pengo hili katika makala hii.

NER ya kati ya vikoa ni eneo la utafiti tendaji, kwani modeli zilizofunzwa kwenye aina moja kwa kawaida hufanya vibaya kwenye nyingine kutokana na mabadiliko ya msamiati na usambazaji wa huluki (Jia et al., 2019; Liu et al., 2021). Ingawa kumekuwa na juhudi za kuunda mbinu mpya na seti za data kushughulikia suala hili (Jia et al., 2019), nyingi kati ya hizi zimelenga lugha zenye rasilimali nyingi kama vile Kiingereza, na kuziacha lugha zenye rasilimali chache zikiwa hazijachunguzwa kwa kiasi na zikiwa na uwakilishi mdogo katika utafiti wa NER ya kati ya vikoa.

Kazi yetu inachangia mwelekeo huu kwa kutoa data iliyofafanuliwa na binadamu ya vikoa mbalimbali kwa Kiyoruba inayoitwa YoNER. Kwa kuzingatia YoNER, tulifanya majaribio kadhaa kuchunguza uhamishaji wa kati ya vikoa katika vikoa hivyo kwa kutumia modeli kadhaa za lugha zenye msingi wa Transformer.

## 3. Utunzaji wa Korasi kwa YoNER

## 3.1. Ukusanyaji wa Data

Tulikusanya maandishi ya Kiyorùbá kutoka vikoa vitano, tukilenga mtindo na maudhui mbalimbali. Tulizingatia vikoa maarufu vilivyoshughulikiwa katika kazi za awali kama vile OntoNotes na WikiAnn: Bible, Blog, Radio, Wikipedia, Movie. Kwa vikoa viwili, filamu na redio, ambavyo hatukuvifahamu vizuri, tulishirikiana na mtangazaji wa habari wa Kiyoruba kukusanya sentensi. Maelezo zaidi kuhusu mchakato wa ukusanyaji wa data yametolewa hapa chini.

Biblia: Tulikusanya aya kutoka Biblia ya Kiyorùbá (korasi za Bible.com). Kulingana na jinsi waandishi wa makala hii wanaifahamu Biblia, tulichagua vitabu na sura zilizokuwa na huluki zaidi kama vile Genesis 10, Genesis 14, Exodus 6, Numbers 1, Numbers 3, Numbers 26, Joshua 12, Joshua 18, I Samuel 8:1, I Samuel 22, II Samuel 5, I Kings 9, Nehemiah 3, Ezra 2:1, Psalms 87, Jeremiah 25, Joel 3, Matthew 2, Matthew 23, Luke 2, Acts 6, Acts 15 na Acts 27.

Blogu: Tulikusanya machapisho na maoni kutoka kwa blogu na vikao vya Kiyorùbá (k.m. Nairaland, kurasa za mitandao ya kijamii, na blogu za habari za Kiyoruba). Kikoa hiki kinajumuisha lugha isiyo rasmi, misimu, na uwezekano wa mchanganyiko wa misimbo.

Filamu: Tulikusanya unukuzi wa mazungumzo kutoka kwa filamu za Kiyorùbá (zilizokusanywa kutoka kwa maudhui yenye manukuu ya YouTube). Mazungumzo ya filamu mara nyingi huwa na Yorùbá ya mazungumzo, vihisishi, na huenda yakakosa alama za matamshi. Sentensi zilikusanywa kutoka kwa filamu nne kwa ajili ya kikoa cha filamu. Filamu hizo ni Oleku, Apoti Eri, Jagunjagun na Owo Eje, zote zilizopatikana kutoka YouTube na Netflix. Filamu zote isipokuwa Apoti Eri zilikuwa zimechanganywa msimbo. Mtangazaji wa habari wa Kiyorùbá alinukuu filamu zote kwa mkono.

p03-01.png

Jedwali la 1: Mifano ya huluki zenye majina katika sentensi kutoka vikoa tofauti vya Kiyorùbá katika YoNER. ( PER, ORG, LOC ).

Redio: Tulikusanya unukuzi na rekodi kutoka kwa vituo vya redio vinavyotangaza kwa Kiyorùbá. (k.m. Tiwa-n-Tiwa, Fresh FM). Hizi zinajumuisha vipindi vya habari na mazungumzo, vikichanganya usemi rasmi na wa mazungumzo ya kawaida.

Wikipedia (Wiki): Tunatumia makala za Wikipedia za Kiyorùbá zilizopatikana kutoka HuggingFace. Kikoa hiki ni cha ensaiklopidia na kinashughulikia mada mbalimbali lakini kinatumia mtindo rasmi wa maandishi.

Jedwali la 1 linawasilisha sentensi ya mfano kwa kila kikoa kilichoshughulikiwa katika YoNER, pamoja na ufafanuzi unaolingana. Mifano hiyo inajumuisha majina ya watu na maeneo yaliyofafanuliwa kutoka vikoa tofauti, kama vile orodha ya majina ya kibiblia katika kikoa cha Biblia na kutajwa kwa mwanasiasa wa Nigeria katika blogu.

Mgawanyo wa data Baada ya kusafisha na ugawaji wa sentensi wa data iliyokusanywa, sentensi ziligawanywa katika sehemu zenye hesabu za mwisho za 200 kwa mafunzo, 100 kwa maendeleo, na sentensi zilizobaki kwa majaribio (kati ya sentensi 500 hadi 1,128 za majaribio kwa kila kikoa). Kwa jumla, korasi ina sentensi 5,148 (vipashio msingi 100,795) katika vikoa vyote. Jedwali 2 linaonyesha takwimu za seti ya data.

## 3.2. Mchakato wa Ufafanuzi

Tuliwaajiri wazungumzaji asilia watatu wa Kiyorùbá (ambao pia ni waandishi kwenye makala hii) kufafanua sentensi zilizokusanywa za vikoa mbalimbali. Ufafanuzi ulifanyika kupitia jukwaa la ufafanuzi la Human Signal (zamani Label Studio). Wafafanuzi walifundishwa kwa miongozo ya ufafanuzi ya NER iliyotumiwa na MasakhaNER (Adelani et al., 2021) kuweka lebo kwa kila kipashio msingi kwa aina tatu za huluki: PER (mtu), LOC (mahali), na ORG (shirika). Tulitumia mpango wa IOB2 kwa vipande: kila kipashio msingi kimewekwa lebo ya B-, I-, au O (nje ya huluki yoyote).

p03-02.png

Jedwali 2: Takwimu za Seti ya Data ya YoNER kwa kikoa.

Kila sentensi ilifafanuliwa kwa kujitegemea na wafafanuzi wote watatu.

Upatanifu Baina ya Wafafanuzi Baada ya kuweka lebo, tulikokotoa upatanifu baina ya wafafanuzi kwa kutumia Kappa ya Fleiss katika viwango viwili: kiwango cha kipashio msingi (tukipuuza tofauti za B/I, tukizingatia tu kama kila kipashio msingi kimepewa lebo kama huluki au la) na kiwango cha huluki (tukichukulia kila kipande mfululizo kama ufafanuzi wa huluki). Matokeo katika Jedwali la 3 yanaonyesha upatanifu mkubwa katika kiwango cha kipashio msingi (k=0.71–0.88) lakini wa chini zaidi katika kiwango cha huluki (k=0.30–0.61). Pengo hili linaonyesha kuwa wafafanuzi mara nyingi walikubaliana kuhusu ni maneno yapi ni huluki lakini walikuwa na kutokubaliana zaidi kuhusu mipaka halisi ya vipande (suala la kawaida katika NER). Kutokubaliana kulitatuliwa kwa kura ya wengi (au majadiliano wakati wafafanuzi wote watatu walipotofautiana) ili kutoa lebo za mwisho za kiwango cha dhahabu.

p04-01.png

Jedwali la 3: Upatanifu baina ya wafafanuzi (κ ya Fleiss) katika vikoa vya NER vya Kiyoruba.

Seti ya data iliyofafanuliwa ya mwisho kwa hiyo ni data ya NER ya Kiyoruba ya ubora wa juu katika vikoa vitano. Kielelezo cha 1 kinaonyesha hesabu za huluki katika kila kikoa. Katika vikoa vyote, huluki za PER ndizo zinazopatikana mara nyingi zaidi, wakati huluki za ORG ni adimu, zikionekana hasa katika data kutoka Redio na Wikipedia.

## 4. Mpangilio wa Majaribio

Kwa kuzingatia seti ya data ya YoNER iliyoundwa, katika sehemu hii tunaelezea mpangilio wetu wa majaribio ulioundwa kujibu maswali ya utafiti yaliyoulizwa awali.

## 4.1. Uhamishaji wa NER ya Habari kati ya Vikoa

Ili kushughulikia swali la kwanza la utafiti, "Je, data ya NER ya Habari inahamisha vipi vizuri kwenye vikoa mbalimbali?," tulifunza modeli za NER kwenye data kutoka kikoa cha Habari na kuzitathmini kwenye vikoa vingine. Hasa, tuliboresha modeli kadhaa za Transformer za lugha nyingi kwenye sehemu ya Kiyorùbá ya seti ya data ya MasakhaNER 2.0 (Adelani et al., 2022), ambayo kimsingi ina maandishi ya habari. Tulichagua MasakhaNER 2.0 kwa sababu ya ukubwa wake wa wastani (zaidi ya sentensi 6,000 za mafunzo) na mkusanyiko wake tajiri wa huluki za kijiografia na kitamaduni za Kiafrika, na kuifanya kuwa kikoa chanzo kinachofaa kwa kutathmini uhamishaji wa kikoa mtambuka katika Kiyorùbá. Modeli zilizotokana zilitathminiwa kwenye migawanyo ya majaribio ya kila kikoa katika seti ya data ya YoNER.

Modeli: PLM za lugha nyingi zilizochaguliwa zinajumuisha AfriBERTa (Ogueji et al., 2021), AfriBERTa-V2 (Oladipo, 2024), mBERT (Devlin et al., 2019), XLM-R (base na large; (Conneau et al., 2020)), na AfroXLMR (base, large, na large-76L; (Alabi et al., 2022; Adelani et al., 2024)).

## 4.2. Athari ya Data Ndogo ya Kikoa Kile Kile kwenye Uhamishaji wa NER

Ili kushughulikia swali la pili la utafiti, "Je, data ndogo ya kikoa (k.m., sentensi 200) inaweza kuboresha vipi uhamishaji wa kikoa?," tulifanyia marekebisho modeli ya msingi iliyofanya vizuri zaidi kutoka kwa jaribio la awali kwenye mgawanyo wa mafunzo wa kila kikoa katika YoNER. Modeli zilizopatikana zilitathminiwa ndani ya kikoa na nje ya kikoa ili kutathmini jinsi kiasi kidogo cha data mahususi za kikoa kinavyoathiri utendaji wa NER katika vikoa mbalimbali vya maandishi. Ili kutoa msingi wa kulinganisha kati ya lugha, tulijumuisha pia seti za data za NER za Kiingereza zinazoshughulikia vikoa sawa na vile vilivyo katika YoNER. Hasa, tulitumia CoNLL na WikiAnn (Pan et al., 2017) kwa vikoa vya Habari na Wikipedia, mtawalia, huku kutoka kwa seti ya data ya OntoNotes (Weischedel et al., 2011), tulichagua mazungumzo ya utangazaji na blogu za wavuti kuwakilisha vikoa vya Redio na Blogu. Katika kesi hii, data zote za Kiingereza zilizopatikana kwa kila kikoa zilitumika kwa mafunzo, na kikoa cha Biblia kilijumuishwa tu katika awamu ya tathmini, kwa kuwa hakukuwa na data zoezi za Kiingereza zinazolingana. Zaidi ya hayo, seti zote za data za Kiingereza zilichakatwa ili kuwa na PER, LOC na ORG pekee kama aina za huluki, aina nyingine zote za huluki zilibadilishwa kuwa O isipokuwa kwa OntoNotes ambapo tulibadilisha GPE kuwa LOC.

p04-02.png

Kielelezo 1: Marudio ya Aina za Huluki Kwa Kikoa katika seti ya data ya YoNER.

## 4.3. Modeli za Lugha Moja dhidi ya Modeli za Lugha Nyingi kwa Uhamishaji wa Vikoa Vingi

Utafiti wa awali umeonyesha kuwa modeli za Transformer za lugha nyingi mara nyingi hazifanyi vizuri ikilinganishwa na modeli zao za lugha moja katika lugha tofauti (Rönnqvist et al., 2019; Pyysalo et al., 2021). Tunachunguza uchunguzi huu katika swali letu la tatu la utafiti. Ili kushughulikia swali, "Je, modeli za BERT za lugha moja huongeza uhamishaji wa vikoa vingi ikilinganishwa na modeli za BERT za lugha nyingi?," tunalinganisha modeli za Utambuzi wa Huluki zenye Majina (NER) zilizofunzwa kwa Kiingereza kwa kutumia RoBERTa (modeli ya lugha moja) na XLM-R (modeli ya lugha nyingi). Kwa Kiyorùbá, kwa kuwa hakuna modeli za lugha moja zinazotambulika zinazopatikana lakini modeli za lugha nyingi zipo, tunatengeneza modeli ya BERT kwa Kiyorùbá, kama ilivyoelezwa katika Sehemu ya 4.4. Tulifanya uboreshaji wa modeli ya BERT kwenye kila kikoa kimoja na kuitathmini kwenye seti ya majaribio inayolingana, tukilinganisha matokeo na uboreshaji kwenye mchanganyiko wa vikoa vyote vitano kwa wakati mmoja. Kwa majaribio ya YoNER, tulilinganisha BERT na AfroXLMR-large-76L chini ya mpangilio huu. Tulirudia utaratibu huo huo kwa Kiingereza pia. Ili kuiga mpangilio sawa wa rasilimali chache kama katika YoNER, ambapo tulikuwa na mifano 200 tu ya mafunzo kwa kila kikoa, majaribio yetu ya awali kwenye seti za data za Kiingereza yalionyesha kuwa takriban mifano 1,000 na sentensi ndefu kiasi zilihitajika ili kufikia alama nzuri za F1 za ndani ya kikoa. Kwa hiyo, kwa jaribio la Kiingereza, tulichagua kwa nasibu sentensi 1,000 kutoka CoNLL, WikiAnn, na OntoNotes (kama ilivyoelezwa katika sehemu iliyotangulia) zenye vipashio msingi zaidi ya vitano, na tukalinganisha RoBERTa-large na XLMR-large.

p05-01.png

Jedwali la 4: Tathmini ya modeli za OyoBERT na misingi mingine ya lugha nyingi kwenye kazi nne za uainishaji wa kiwango cha mfuatano na mbili za kiwango cha kipashio msingi kwa Yorùbá.

## 4.4. Mafunzo ya awali ya Oyo-BERT

Ili kushughulikia swali la tatu, tulifanya mafunzo ya awali ya modeli ya BERT kwa Yorùbá. Tulizoeza modeli ya BERT kwa lengo la kuacha vipashio msingi (Hou et al., 2022)—ambapo vipashio msingi visivyo muhimu huachwa katika tabaka la kati lakini baadaye huchukuliwa na tabaka la mwisho ili modeli bado itoe mifuatano ya urefu kamili. Tunatumia utekelezaji wa programu huria. Modeli ya BERT ilizoezwa kwenye kompyuta ya wingu ya Google ya TPU v3-8 kwa chini ya saa 24.

Data ya mafunzo ya awali inategemea kikundi kidogo cha Yorùbá cha mC4—korasi ya mafunzo ya awali kwa mT5 (Xue et al., 2021) (153MB), MT560 (Gowda et al., 2021) (59MB), sehemu ya Yorùbá ya Wikipedia (11MB), na idadi ya vyanzo vya habari vilivyochaguliwa kama vile BBC Yorùbá (15MB), Alaroye (10MB), Awinkoko (7MB), na Asejere (2MB). Ukubwa wa jumla wa data ya lugha moja ulikuwa karibu 347MB.

Ili kuongeza zaidi data zoezi, tunatumia data ya sintetiki iliyopatikana kwa kutafsiri kwa mashine maudhui ya ziada ya Kiingereza, sawa na jinsi AfroXLMR-76L ilivyoundwa (Adelani et al., 2024)–ambapo lugha zilizo chini ya 10MB hutumia data iliyozalishwa na MT kutoka NLLB-200 (vigezo milioni 600) (NLLB-Team et al., 2022). Hapa, tulitafsiri zaidi ya 1GB ya maandishi ya Kiingereza kutoka WURA (Oladipo et al., 2023)—korasi ya Kiafrika ya ubora wa juu iliyo na Kiingereza hadi Kiyorùbá kwa NLLB (600M) (NLLB Team et al., 2024). Hii iliongeza korasi nzima ya mafunzo ya awali hadi zaidi ya 1.93GB.

Modeli zilizopatikana zinafundishwa kwa ukubwa wa modeli mbili: OyoBERT-base ina mpangilio sawa na BERT-base wakati OyoBERT-Large ina mpangilio sawa na BERT-large. BERT iliyofundishwa bila data ya MT inajulikana kama YoBERT.

## 4.5. Vigezo vya juu vya Modeli

Kwa majaribio yote ya uboreshaji wa NER, tulibadilisha msimbo wa programu huria. Tulitumia urefu wa juu wa mfuatano wa 256, ukubwa wa kundi wa 32, kiwango cha ujifunzaji cha 5e-5, na tukafunza kwa epoki 50. Kwa tathmini, tunaripoti alama ya F1 iliyokadiriwa kwa wastani-mikro.

## 5. Matokeo na Majadiliano

Katika sehemu hii, tunawasilisha matokeo ya majaribio yetu, tukianza na tathmini ya PLM mpya zilizoundwa kwa ajili ya Yorùbá. Kisha tunaendelea kushughulikia maswali ya utafiti yaliyoainishwa awali.

## 5.1. Je, OyoBERT inafanya kazi vizuri kwa kiwango gani katika masuala mengi?

Hapa, tulilinganisha utendaji wa modeli mpya za BERT za Yorùbá zilizofunzwa (YoBERT, OyoBERT-base na OyoBERT-large) dhidi ya misingi imara ya lugha nyingi kama vile AfriBERTa (Ogueji et al., 2021), AfroXLMR (Alabi et al., 2022) na AfroXLMR-76L (Adelani et al., 2024) zinazoshughulikia lugha 11, 20 na 76 mtawalia, zikiwemo Yorùbá.

Tulitathmini kwenye data sita za tathmini za NLP wakilishi zikiwemo SIB-200 (Adelani et al., 2024) (seti ya data ya uainishaji wa mada ili kuainisha sentensi), MasakhaNEWS (Adelani et al., 2023) (uainishaji wa mada ya habari ili kuainisha makala ya habari), AfriSenti (Muhammad et al., 2023) (seti ya data ya uainishaji wa hisia za Twitter), NollySenti (Shode et al., 2023) (seti ya data ya uainishaji wa hisia za filamu), MasakhaNER (Adelani et al., 2021) (kwa ajili ya NER), na MasakhaPOS (Dione et al., 2023) (kwa ajili ya uwekaji tagi wa aina za maneno).

p06-01.png

Jedwali la 5: Alama ya F1 (%) kwa uhamishaji wa kati ya vikoa hadi seti ya data ya YoNER kutoka kikoa cha Habari. Alama zinakokotolewa wastani kwa marudio matano. Modeli zote zimeboreshwa kwa kina kwenye mgawanyo wa mafunzo wa MasakhaNER 2.0.

p06-02.png

Kielelezo cha 2: Tathmini ya kati ya kikoa ya modeli ya NER iliyofunzwa kwenye kila kikoa cha YoNER na kwenye seti za data za NER za Kiingereza mahususi kwa kikoa. Modeli zilizofunzwa kwa Kiingereza zinatathminiwa kwenye vikoa vya YoNER ili kupima uhamishaji wa kati ya lugha. Wastani kwa marudio 5.

Jedwali la 4 linaonyesha tathmini ya wastani ya OyoBERT kwenye kazi sita. Uchunguzi wa kwanza ni kwamba inaishinda YoBERT kwa takriban pointi +3, hii inaonyesha manufaa ya data zaidi, hasa data sintetiki inayozalishwa na modeli za MT. Haishangazi, OyoBERT-large kubwa zaidi ilipata matokeo bora kuliko OyoBERT-base. Ikilinganishwa na misingi imara, OyoBERT-base yenye vigezo 110M pekee ilifanya vizuri zaidi kuliko AfriBERTa yenye vigezo 126M. Vivyo hivyo, OyoBERT-large yenye vigezo 337M pekee ilipata utendaji wa jumla bora kuliko modeli za AfroXLMR-76L zenye vigezo 550M. Kwa ujumla, OyoBERT ina utendaji unaolingana au bora kwenye kazi za uainishaji wa mfuatano, hata hivyo, zinakabiliwa na kazi ya uainishaji wa vipashio msingi kama vile NER, ambapo AfroXLMR-large na AfroXLMR-76 zilipata utendaji bora wa +1.9 na +1.0.

Kwa ujumla, OyoBERT-large ni modeli ya kwanza imara ya kisimbaji ya lugha moja kwa Kiyoruba yenye utendaji unaolinganishwa na modeli nyingine zinazolenga Afrika lakini hufanya vibaya kidogo kwenye NER.

## 5.2. Je, data ya NER ya Habari inahamishwa vipi kwenye vikoa mbalimbali?

Jedwali la 5 linawasilisha matokeo yaliyopatikana kwa modeli zote ziliporekebishwa kwa undani kwenye MasakhaNER 2.0 na kutathminiwa kwa kila kikoa katika YoNER, ikijumuisha seti ya majaribio ya MasakhaNER 2.0, inayoitwa "News". Kwa ujumla, ingawa modeli zote zilifikia angalau 84% F1 wakati modeli ya News ilipotathminiwa kwenye seti yake ya majaribio inayolingana, tuliona kushuka kwa F1 katika vikoa vingine vyote vya YoNER. Hasa, AfroXLMR-large-76L ilipata wastani wa juu zaidi wa F1, ikifikia 88.04% kwenye News. Vikoa bora vilivyofuata vilikuwa Biblia na Wikipedia, zikipata 77.22% na 77.88%, mtawalia, ikiwakilisha kushuka kwa karibu 11%. Blogu na Filamu zilionyesha utendaji wa chini kabisa wa kuvuka kikoa kutoka kwa modeli ya News, zikiwa na alama za F1 za 59.07% na 50.69%, mtawalia. Hii pia inaendana na ukweli kwamba Blogu na Filamu ndivyo vikoa vyenye huluki chache zaidi zilizofafanuliwa (kama inavyoonyeshwa kwenye Mchoro 1).

Zaidi ya hayo, kuangalia utendaji wa wastani wa modeli zote kunaonyesha kwamba, ingawa nyingi ni za lugha nyingi isipokuwa OyoBERT, modeli zenye mwelekeo wa Kiafrika zinafanya vizuri zaidi mara kwa mara kwa uhamishaji wa vikoa mtambuka, huku mBERT na XLM-R (msingi na kubwa) zikiwa modeli zenye utendaji duni zaidi. Tunahusisha utendaji duni wa XLM-R na ukweli kwamba Kiyorùbá hakikuwa sehemu ya lugha zake za mafunzo ya awali, wakati kwa mBERT, sehemu ya Kiyorùbá inategemea Wikipedia ambayo ina makala chini ya 30k.

Kwa ujumla, modeli zenye mwelekeo wa Kiafrika zinafanya vizuri zaidi kuliko modeli za jumla za lugha nyingi kwa Kiyorùbá, lakini utendaji wa vikoa mtambuka unashuka kwa kiasi kikubwa, hasa kwa Blogu na Filamu.

## 5.3. Je, data ndogo ya ndani ya kikoa inaweza kuboresha uhamishaji wa kikoa kwa kiasi gani?

Kielelezo 2a kinaonyesha utendaji wa vikoa mtambuka wa modeli za NER zilizofunzwa kwa kila kikoa katika YoNER, kwa kuzingatia AfroXLMR-large-76L, modeli bora kutoka kwa jaribio la awali. Kielelezo pia kinajumuisha matokeo kutoka Jedwali 4 na tathmini ya modeli za YoNER kwenye MasakhaNER 2.0. Ulalo wa kielelezo unawakilisha utendaji wa ndani ya kikoa. Kama inavyoonekana, Biblia ina utendaji wa juu zaidi wa ndani ya kikoa kwa 84.9%, ikifuatiwa na Redio na Wikipedia kwa 50.8% na 50.3%, mtawalia, wakati Blogu na Filamu zinaonyesha utendaji wa chini zaidi wa ndani ya kikoa.

Kuhusu uhamishaji wa kikoa mtambuka, kando na Habari (MasakhaNER 2.0), Wikipedia ndicho kikoa bora cha chanzo, kikifuatiwa na Biblia na Redio. Kikoa bora cha lengwa ni Biblia, kikifuatiwa na Wikipedia na Redio. Hata hivyo, vikoa vyote vya YoNER vinashindwa kuhamishwa kwa ufanisi hadi kwenye kikoa cha Habari, ingawa modeli ya Habari inahamishika kwa ufanisi zaidi kwenye vikoa hivi. Tunahusisha hili na ukubwa mkubwa wa mafunzo wa MasakhaNER 2.0, ambao unaipa modeli ya News utendaji imara wa ndani ya kikoa na wa kikoa mtambuka.

Kwa ujumla, vikoa vinavyohusiana kwa karibu kama vile Habari na Wikipedia vyenye maandishi yaliyoandikwa kwa mtindo rasmi vinahamishika kwa ufanisi zaidi kati yao.

## 5.4. Je, uhamisho kati ya lugha unalinganaje na uhamisho kati ya vikoa?

Kielelezo 2b kinaonyesha matokeo kutoka kwa jaribio la kati ya lugha. Kwa uhamishaji wa kati ya lugha kutoka seti za data za Kiingereza, CoNLL, WB, na BC hazikufanya vizuri zaidi zilipohamishwa kwenye vikoa vyao vinavyolingana vya Kiyorùbá (Habari, Blogu, na Redio), huku WikiAnn pekee ikihamishika kwa ufanisi zaidi kwenye Wikipedia. Kwa kuzingatia uhamishaji wa kati ya lugha na kati ya vikoa, kwa wastani, CoNLL na BC vilikuwa vikoa bora vya chanzo, huku WB ikipata alama ya chini zaidi ya F1. Kama vikoa lengwa, Wikipedia na Redio zilifikia utendaji wa juu zaidi, ilhali Blogu na Filamu zilikuwa malengo yenye utendaji duni zaidi. Ingawa Biblia si kikoa lengwa bora kwa wastani, ilifikia alama za juu zaidi za F1 hasa kutoka kwa CoNLL na BC kama vikoa vya chanzo. Katika visa kadhaa, uhamishaji wa kati ya lugha kutoka seti za data za Kiingereza unashinda mafunzo kwa mifano 200 tu ya ndani ya kikoa kutoka YoNER, kwa tathmini za ndani ya kikoa na za kati ya vikoa. Hivyo data kubwa kwa ajili ya uhamishaji kati ya lugha inaweza kuwa na ufanisi zaidi kuliko data ndogo inayopatikana ya ndani ya kikoa.

p07-01.png

Jedwali 6: Alama ya F1 (%) kwa tathmini ya ndani ya kikoa ya kila kikoa cha YoNER. Wastani ni wa majaribio 5.

p07-02.png

Jedwali 7: Alama ya F1 (%) kwa tathmini ya ndani ya kikoa ya kila kikoa cha Kiingereza. Wastani ni wa majaribio 5.

Hata hivyo, tunapolinganisha uboreshaji kwenye data kubwa ya NER ya habari za Kiyorùbá (MasakhaNER 2.0) yenye sentensi 6.8K na data ya NER ya habari za Kiingereza (CoNLL03) yenye 14.9K, tuligundua mpangilio wa kwanza kuwa na ufanisi zaidi katika kuzoea vikoa vingine, ukifikia wastani wa utendaji wa 70.6 (Kielelezo 2a) huku Kiingereza kwa vikoa vingine kikifikia 64.9 (uboreshaji wa pointi +5.7). Matokeo haya yanaonyesha kuwa uhamishaji ndani ya lugha moja ni rahisi kuliko kutoka lugha nyingine, licha ya tofauti za vikoa.

Kwa ujumla, uhamishaji kati ya vikoa ndani ya lugha moja una ufanisi zaidi kuliko uhamishaji kati ya lugha hasa kwa data kubwa ya chanzo cha mafunzo.

## 5.5. Je, modeli za BERT ya lugha moja huongeza uhamishaji wa vikoa vingi ikilinganishwa na modeli za BERT ya lugha nyingi katika mazingira ya rasilimali chache?

Jedwali la 6 linaonyesha utendaji wa ndani ya kikoa na wa vikoa vingi wa seti za data za YoNER, ukilinganisha OyoBERT-large na AfroXLMR-large-76L. Tuliona kuwa, katika tathmini ya ndani ya kikoa, modeli mahususi ya lugha kwa wastani ina utendaji bora kuliko modeli ya lugha nyingi. Tukiangalia matokeo binafsi ya ndani ya kikoa, OyoBERT ina utendaji bora kuliko AfroXLMR katika vikoa mahususi vya kitamaduni kama vile Filamu na Redio, lakini haina ushindani mkubwa kwenye Biblia na Wiki, ambavyo si vikoa mahususi vya kitamaduni. Kwa tathmini ya vikoa vingi, AfroXLMR inaonekana kunufaika kutokana na kukabiliwa na data zaidi na, kwa wastani, ina utendaji bora kuliko OyoBERT; hata hivyo, bado ina utendaji duni kwenye kikoa cha Filamu. Hii inasisitiza kuwa modeli mahususi za lugha zinaweza kuwa na ushindani katika miktadha fulani, hasa ndani ya vikoa mahususi vya kitamaduni.

Tukirudia jaribio hili hili kwa Kiingereza na seti za data za Kiingereza, tukilinganisha RoBERTa-large na XLM-R-large (kama inavyoonyeshwa kwenye Jedwali 7), tuliona matokeo yanayofanana na yale kutoka YoNER. Matokeo yanaonyesha kuwa, kwa tathmini ya ndani ya kikoa, modeli mahususi ya lugha RoBERTa-large inaishinda modeli yake mwenzake ya lugha nyingi. Hata hivyo, chini ya mpangilio wa vikoa vingi, XLM-R-large inapata faida, pengine kutokana na kukabiliwa kwake na anuwai pana ya data zoezi.

Kwa ujumla, katika mazingira ya data chache, BERT ya lugha moja ina manufaa zaidi kwa uhamishaji baina ya vikoa, hata hivyo kwa data zoezi zaidi, modeli zenye msingi wa BERT ya lugha nyingi hushinda.

## 6. Ni aina zipi za huluki ambazo modeli huelekea kufanya vibaya?

Ili kujibu swali hili, tulichunguza alama za F1 za aina ya huluki kwa modeli za vikoa vingi zilizoelezwa katika Sehemu ya 5.5 na kuwasilishwa kwenye Jedwali 8. Matokeo yetu yanaonyesha kuwa kwa OyoBERT na AfroXLMR-large, aina ya huluki ya ORG mara kwa mara ina alama ya chini kabisa ya F1. Zaidi ya hayo, kwa vikoa vya Biblia na Filamu, hakuna huluki za ORG katika seti ya data, kama inavyoonyeshwa kwenye Kielelezo 1. Tuligundua pia kwamba kwa vikoa vya Blogu na Redio, modeli zinafanya vizuri zaidi katika kutambua huluki za LOC kuliko aina nyingine, ilhali kwa Biblia na Wikipedia, modeli zinaelekea kufanya vizuri zaidi kwenye huluki za PER.

Kwa ujumla, matokeo haya yanaangazia kwamba utendaji wa modeli unatofautiana kwa kiasi kikubwa katika vikoa na aina za huluki, kukiwa na udhaifu thabiti katika kutambua huluki za ORG.

## 7. Hitimisho

Katika makala haya, tunatanguliza YoNER, seti ya data ya NER ya vikoa vingi ya Kiyorùbá iliyofafanuliwa na binadamu inayopanua ufunikaji wa huluki zaidi ya habari na Wikipedia. Seti ya data inajumuisha takriban sentensi 5,000 na vipashio msingi 100,000 vilivyokusanywa kutoka vikoa vitano vikiwemo Biblia, Blogu, Filamu, Matangazo ya Redio, na Wikipedia, na kuzifafanua kwa huluki za mtu, shirika, na mahali. Tunapima modeli kadhaa za kisimbaji cha Transformer kwa kutumia majaribio ya vikoa mtambuka na MasakhaNER 2.0, na pia tunatathmini athari za data chache za ndani ya kikoa kwa kutumia YoNER na mipangilio ya kati ya lugha na seti za data za Kiingereza. Matokeo yetu yanaonyesha kuwa modeli zenye mwelekeo wa Kiafrika zinafanya vizuri zaidi kuliko modeli za jumla za lugha nyingi kwa Kiyorùbá, lakini utendaji wa vikoa mtambuka unashuka kwa kiasi kikubwa, hasa kwa vikoa vya blogu na filamu. Zaidi ya hayo, tuliona kwamba vikoa rasmi vinavyohusiana kwa karibu, kama vile habari na Wikipedia, vinahamishwa kwa ufanisi zaidi.

p08-01.png

Jedwali la 8: Alama ya F1 (%) kwa mafunzo ya vikoa vingi kwenye YoNER. Wastani ni zaidi ya marudio 5.

Kwa kuzingatia ukubwa mdogo wa mgawanyo wa mafunzo katika YoNER, kipengele kimoja ambacho hatukuchunguza lakini ambacho kinabaki kuwa muhimu ni NER ya mifano michache. Hata hivyo, mbinu nyingi za hivi karibuni za ujifunzaji wa mifano michache zinahitaji modeli mahususi ya lugha (Ding et al., 2021; Das et al., 2022a). Katika makala haya, tuliunda modeli mahususi ya Kiyoruba katika OyoBERT, na tunatumai kuwa kazi za baadaye zitajenga juu yake na YoNER ili kuendeleza utafiti wa NER wa mifano michache kwa Kiyorùbá na lugha nyingine za Afrika zenye rasilimali chache.

## 8. Kikwazo

Katika makala haya, tunatanguliza YoNER, seti ya data ya NER ya vikoa vingi yenye ukubwa wa wastani inayoshughulikia vikoa vitano. Vikoa vitatu kati ya hivi vina huluki chache au hakuna kabisa za ORG kutokana na asili yake, na hakuna hata kimoja kinachojumuisha huluki za DATE. Tunatumai kuwa kazi za baadaye zinaweza kupanua YoNER kwa vikoa vya ziada na aina pana zaidi za huluki. Hatukutathmini modeli kubwa za lugha, ambazo sasa zipo kila mahali na ni za madhumuni ya jumla, na tunatumai kuwa kazi za baadaye zitachunguza utendaji wake kwenye YoNER.

Mwishowe, kikwazo cha kazi hii ni kwamba modeli za kisimbaji za Kiyorùbá zilizofunzwa awali zilifunzwa kwenye korasi ndogo kiasi, zikiwemo maandishi yaliyotafsiriwa. Ingawa zinafikia utendaji imara kwenye kazi za mkondo wa chini zilizotathminiwa, hatufanyi uchambuzi wa kina wa ubora wa mafunzo yao ya awali au uwakilishi, jambo ambalo lingekuwa muhimu ili kuelewa kikamilifu uwezo wake. Kazi ya siku zijazo kwa hiyo inapaswa kuchunguza sifa zinazoshikiliwa na uwakilishi huu, kutathmini upendeleo unaowezekana ulioingizwa na data iliyotafsiriwa, na kuchunguza upanuzi wa mafunzo ya awali kwa korasi kubwa na tofauti zaidi za Yorùbá. Uchunguzi kama huo ungetoa picha wazi zaidi ya uwezo wa jumla wa modeli na ufaafu wake kwa matumizi mapana ya mkondo wa chini.

## 9. Shukrani

David Adelani anatambua ufadhili wa Baraza la Utafiti wa Sayansi Asilia na Uhandisi (NSERC) la Kanada, IVADO na Mfuko wa Ubora wa Utafiti wa Kwanza wa Kanada.

## Maelezo

1 Tunatoa YoNER hadharani kwenye Hugging Face.

2 Tunatoa modeli za OyoBERT hadharani: YoBERT-base, OyoBERT-base, OyoBERT-large.

3 https://huggingface.co/datasets/wikimedia/wikipedia

4 https://github.com/stefan-it/model-garden-lms

5 Ni muhimu kutambua kwamba Kiyorùbá haikutumia data sintetiki katika AfroXLMR kwa kuwa ina zaidi ya 300MB

6 https://github.com/masakhane-io/masakhane-ner/tree/main/MasakhaNER2.0

## 10. Marejeo

David Ifeoluwa Adelani, Jade Abbott, Graham Neubig, Daniel D'souza, Julia Kreutzer, Constantine Lignos, Selasi Osei, et al. 2021. Masakhaner: Named entity recognition for african languages. Transactions of the Association for Computational Linguistics, 9:1116–1131.

David Ifeoluwa Adelani, Hannah Liu, Xiaoyu Shen, Nikita Vassilyev, Jesujoba Alabi, Yanke Mao, Haonan Gao, and En-Shiun Annie Lee. 2024. Sib-200: A simple, inclusive, and big evaluation dataset for topic classification in 200+ languages and dialects. In Proceedings of the 18th Conference of the European Chapter of the Association for Computational Linguistics (Volume 1: Long Papers), pages 226–245.

David Ifeoluwa Adelani, Marek Masiak, Israel Abebe Azime, Jesujoba Alabi, Atnafu Lambebo Tonja, Christine Mwase, Odunayo Ogundepo, Bonaventure FP Dossou, Akintunde Oladipo, Doreen Nixdorf, et al. 2023. Masakhanews: News topic classification for african languages. In Proceedings of the 13th International Joint Conference on Natural Language Processing and the 3rd Conference of the Asia-Pacific Chapter of the Association for Computational Linguistics (Volume 1: Long Papers), pages 144–159.

David Ifeoluwa Adelani, Graham Neubig, Sebastian Ruder, Shruti Rijhwani, Michael Beukman, Chester Palen-Michel, Constantine Lignos, Jesujoba O. Alabi, Shamsuddeen H. Muhammad, Peter Nabende, Cheikh M. Bamba Dione, Andiswa Bukula, Rooweither Mabuya, Bonaventure F. P. Dossou, Blessing Sibanda, Happy Buzaaba, Jonathan Mukiibi, Godson Kalipe, Derguene Mbaye, Amelia Taylor, Fatoumata Kabore, Chris Chinenye Emezue, Anuoluwapo Aremu, Perez Ogayo, Catherine Gitau, Edwin Munkoh-Buabeng, Victoire Memdjokam Koagne, Allahsera Auguste Tapo, Tebogo Macucwa, Vukosi Marivate, Elvis Mboning, Tajuddeen Gwadabe, Tosin Adewumi, Orevaoghene Ahia, Joyce Nakatumba-Nabende, Neo L. Mokono, Ignatius Ezeani, Chiamaka Chukwuneke, Mofetoluwa Adeyemi, Gilles Q. Hacheme, Idris Abdulmumin, Odunayo Ogundepo, Oreen Yousuf, Tatiana Moteu Ngoli, and Dietrich Klakow. 2022. MasakhaNER 2.0: Africa-centric transfer learning for named entity recognition. In Proceedings of the 2022 Conference on Empirical Methods in Natural Language Processing, pages 4488–4508, Abu Dhabi, United Arab Emirates. Association for Computational Linguistics.

Jesujoba Alabi, David Ifeoluwa Adelani, Marius Mosbach, and Dietrich Klakow. 2022. Adapting pre-trained language models to african languages via multilingual adaptive fine-tuning. In Proceedings of the 29th International Conference on Computational Linguistics, pages 4336–4349.

Jesujoba Alabi, Kwabena Amponsah-Kaakyire, David Ifeoluwa Adelani, and Cristina España-Bonet. 2020. Massive vs. curated embeddings for low-resourced languages: The case of yorùbá and twi. In Proceedings of the Twelfth Language Resources and Evaluation Conference (LREC), pages 2754–2762, Marseille, France.

Dhananjay Ashok and Zachary C Lipton. 2023. Promptner: Prompting for named entity recognition. arXiv preprint arXiv:2305.15444.

Antoine Caubrière, Sophie Rosset, Yannick Estève, Antoine Laurent, and Emmanuel Morin. 2020. Where are we in named entity recognition from speech? In Proceedings of the Twelfth Language Resources and Evaluation Conference, pages 4514–4520, Marseille, France. European Language Resources Association.

Sarkar Snigdha Sarathi Das, Arzoo Katiyar, Rebecca Passonneau, and Rui Zhang. 2022a. CONTaiNER: Few-shot named entity recognition via contrastive learning. In Proceedings of the 60th Annual Meeting of the Association for Computational Linguistics (Volume 1: Long Papers), pages 6338–6353, Dublin, Ireland. Association for Computational Linguistics.

Sarkar Snigdha Sarathi Das, Arzoo Katiyar, Rebecca J Passonneau, and Rui Zhang. 2022b. Container: Few-shot named entity recognition via contrastive learning. In Proceedings of the 60th Annual Meeting of the Association for Computational Linguistics (Volume 1: Long Papers), pages 6338–6353.

Ning Ding, Guangwei Xu, Yulin Chen, Xiaobin Wang, Xu Han, Pengjun Xie, Haitao Zheng, and Zhiyuan Liu. 2021. Few-NERD: A few-shot named entity recognition dataset. In Proceedings of the 59th Annual Meeting of the Association for Computational Linguistics and the 11th International Joint Conference on Natural Language Processing (Volume 1: Long Papers), pages 3198–3213, Online. Association for Computational Linguistics.

Cheikh M Bamba Dione, David Ifeoluwa Adelani, Peter Nabende, Jesujoba Alabi, Thapelo Sindane, Happy Buzaaba, Shamsuddeen Hassan Muhammad, Chris Chinenye Emezue, Perez Ogayo, Anuoluwapo Aremu, et al. 2023. Masakhapos: Part-of-speech tagging for typologically diverse african languages. In Proceedings of the 61st Annual Meeting of the Association for Computational Linguistics (Volume 1: Long Papers), pages 10883–10900.

Thamme Gowda, Zhao Zhang, Chris Mattmann, and Jonathan May. 2021. Many-to-English machine translation tools, data, and pretrained models. In Proceedings of the 59th Annual Meeting of the Association for Computational Linguistics and the 11th International Joint Conference on Natural Language Processing: System Demonstrations, pages 306–316, Online. Association for Computational Linguistics.

Le Hou, Richard Yuanzhe Pang, Tianyi Zhou, Yuexin Wu, Xinying Song, Xiaodan Song, and Denny Zhou. 2022. Token dropping for efficient BERT pretraining. In Proceedings of the 60th Annual Meeting of the Association for Computational Linguistics (Volume 1: Long Papers), pages 3774–3784, Dublin, Ireland. Association for Computational Linguistics.

Li Huang, Haowen Liu, Qiang Gao, Jiajing Yu, Guisong Liu, and Xueqin Chen. 2025. Adversityaware few-shot named entity recognition via augmentation learning. In Proceedings of the AAAI Conference on Artificial Intelligence, volume 39, pages 24132–24140.

Chen Jia, Xiaobo Liang, and Yue Zhang. 2019. Cross-domain NER using cross-domain language modeling. In Proceedings of the 57th Annual Meeting of the Association for Computational Linguistics, pages 2464–2474, Florence, Italy. Association for Computational Linguistics.

Zhengbao Liu, Yichong Xu, Tianyi Yu, Wenlong Dai, Ziwei Ji, Samuel Cahyawijaya, Pascale Fung, et al. 2021. Crossner: Evaluating cross-domain named entity recognition. In Proceedings of the AAAI Conference on Artificial Intelligence, volume 35, pages 13452–13460, Virtual.

Shamsuddeen Hassan Muhammad, Idris Abdulmumin, Abinew Ali Ayele, Nedjma Ousidhoum, David Ifeoluwa Adelani, Seid Muhie Yimam, Ibrahim Sa'id Ahmad, Meriem Beloucif, Saif Mohammad, Sebastian Ruder, et al. 2023. Afrisenti: A twitter sentiment analysis benchmark for african languages. In Proceedings of the 2023 Conference on Empirical Methods in Natural Language Processing, pages 13968–13981.

NLLB-Team, Marta R Costa-Jussà, James Cross, Onur Çelebi, Maha Elbayad, Kenneth Heafield, Kevin Heffernan, Elahe Kalbassi, Janice Lam, Daniel Licht, Jean Maillard, et al. 2022. No language left behind: Scaling human-centered machine translation. arXiv preprint arXiv:2207.04672.

NLLB Team et al. 2024. Scaling neural machine translation to 200 languages. Nature, 630(8018):841.

Kelechi Ogueji, Yuxin Zhu, and Jimmy Lin. 2021. Small data? no problem! exploring the viability of pretrained multilingual language models for low-resourced languages. In Proceedings of the 1st Workshop on Multilingual Representation Learning, pages 116–126, Punta Cana, Dominican Republic. Association for Computational Linguistics.

Akintunde Oladipo, Mofetoluwa Adeyemi, Orevaoghene Ahia, Abraham Toluwalase Owodunni, Odunayo Ogundepo, David Ifeoluwa Adelani, and Jimmy Lin. 2023. Better quality pre-training data and t5 models for African languages. In Proceedings of the 2023 Conference on Empirical Methods in Natural Language Processing, pages 158–168, Singapore. Association for Computational Linguistics.

Tobi Olatunji, Tejumade Afonja, Bonaventure FP Dossou, Atnafu Lambebo Tonja, Chris Chinenye Emezue, Amina Mardiyyah Rufai, and Sahib Singh. 2023. Afrinames: Most asr models. In Proc. Interspeech 2023, pages 5077–5081.

Chester Palen-Michel, Maxwell Pickering, Maya Kruse, Jonne Sälevä, and Constantine Lignos. 2024. Openner 1.0: Standardized open-access named entity recognition datasets in 50+ languages. arXiv preprint arXiv:2412.09587.

Sampo Pyysalo, Jenna Kanerva, Antti Virtanen, and Filip Ginter. 2021. WikiBERT models: Deep transfer learning for many languages. In Proceedings of the 23rd Nordic Conference on Computational Linguistics (NoDaLiDa), pages 1–10, Reykjavik, Iceland (Online). Linköping University Electronic Press, Sweden.

Samuel Rönnqvist, Jenna Kanerva, Tapio Salakoski, and Filip Ginter. 2019. Is multilingual BERT fluent in language generation? In Proceedings of the First NLPL Workshop on Deep Learning for Natural Language Processing, pages 29–36, Turku, Finland. Linköping University Electronic Press.

Fabian David Schmidt, Ivan Vulić, and Goran Glavaš. 2022. Don't stop fine-tuning: On training regimes for few-shot cross-lingual transfer with multilingual language models. In Proceedings of the 2022 Conference on Empirical Methods in Natural Language Processing, pages 10725–10742, Abu Dhabi, United Arab Emirates. Association for Computational Linguistics.

Iyanuoluwa Shode, David Ifeoluwa Adelani, Jing Peng, and Anna Feldman. 2023. Nollysenti: Leveraging transfer learning and machine translation for nigerian movie sentiment classification. In Proceedings of the 61st Annual Meeting of the Association for Computational Linguistics (Volume 2: Short Papers), pages 986–998.

Erik F. Tjong Kim Sang and Fien De Meulder. 2003. Introduction to the CoNLL-2003 shared task: Language-independent named entity recognition. In Proceedings of the Seventh Conference on Natural Language Learning at HLT-NAACL 2003, pages 142–147.

Ralph Weischedel, Eduard Hovy, Mitchell Marcus, Martha Palmer, Robert Belvin, Sameer Pradhan, Lance Ramshaw, and Nianwen Xue. 2011. Ontonotes: A large training corpus for enhanced processing. Handbook of Natural Language Processing and Machine Translation. Springer, 3(3):3–4.

Linting Xue, Noah Constant, Adam Roberts, Mihir Kale, Rami Al-Rfou, Aditya Siddhant, Aditya Barua, and Colin Raffel. 2021. mT5: A massively multilingual pre-trained text-to-text transformer. In Proceedings of the 2021 Conference of the North American Chapter of the Association for Computational Linguistics: Human Language Technologies, pages 483–498, Online. Association for Computational Linguistics.

Xiaojun Xue, Chunxia Zhang, Tianxiang Xu, and Zhendong Niu. 2024. Robust few-shot named entity recognition with boundary discrimination and correlation purification. In Proceedings of the AAAI Conference on Artificial Intelligence, volume 38, pages 19341–19349.

Ikuya Yamada, Akari Asai, Hiroyuki Shindo, Hideaki Takeda, and Yuji Matsumoto. 2020. LUKE: Deep contextualized entity representations with entity-aware self-attention. In Proceedings of the 2020 Conference on Empirical Methods in Natural Language Processing (EMNLP), pages 6442–6454, Online. Association for Computational Linguistics.

Yi Yang and Arzoo Katiyar. 2020. Simple and effective few-shot named entity recognition with structured nearest neighbor learning. In Proceedings of the 2020 Conference on Empirical Methods in Natural Language Processing (EMNLP), pages 6365–6375.

Mengjie Zhao, Yi Zhu, Ehsan Shareghi, Ivan Vulić, Roi Reichart, Anna Korhonen, and Hinrich Schütze. 2021. A closer look at few-shot crosslingual transfer: The choice of shots matters. In Proceedings of the 59th Annual Meeting of the Association for Computational Linguistics and the 11th International Joint Conference on Natural Language Processing (Volume 1: Long Papers), pages 5751–5767, Online. Association for Computational Linguistics.

## 11. Marejeo ya Rasilimali za Lugha

Adelani, David Ifeoluwa and Abbott, Jade and Neubig, Graham and D'souza, Daniel and Kreutzer, Julia and Lignos, Constantine and Palen-Michel, Chester and Buzaaba, Happy and Rijhwani, Shruti and Ruder, Sebastian and Mayhew, Stephen and Azime, Israel Abebe and Muhammad, Shamsuddeen H. and Emezue, Chris Chinenye and Nakatumba-Nabende, Joyce and Ogayo, Perez and Anuoluwapo, Aremu and Gitau, Catherine and Mbaye, Derguene and Alabi, Jesujoba and Yimam, Seid Muhie and Gwadabe, Tajuddeen Rabiu and Ezeani, Ignatius and Niyongabo, Rubungo Andre and Mukiibi, Jonathan and Otiende, Verrah and Orife, Iroro and David, Davis and Ngom, Samba and Adewumi, Tosin and Rayson, Paul and Adeyemi, Mofetoluwa and Muriuki, Gerald and Anebi, Emmanuel and Chukwuneke, Chiamaka and Odu, Nkiruka and Wairagala, Eric Peter and Oyerinde, Samuel and Siro, Clemencia and Bateesa, Tobius Saul and Oloyede, Temilola and Wambui, Yvonne and Akinode, Victor and Nabagereka, Deborah and Katusiime, Maurice and Awokoya, Ayodele and MBOUP, Mouhamadane and Gebreyohannes, Dibora and Tilaye, Henok and Nwaike, Kelechi and Wolde, Degaga and Faye, Abdoulaye and Sibanda, Blessing and Ahia, Orevaoghene and Dossou, Bonaventure F. P. and Ogueji, Kelechi and DIOP, Thierno Ibrahima and Diallo, Abdoulaye and Akinfaderin, Adewale and Marengereke, Tendai and Osei, Salomey. 2021. MasakhaNER: Named Entity Recognition for African Languages. MIT Press.

Adelani, David Ifeoluwa and Liu, Hannah and Shen, Xiaoyu and Vassilyev, Nikita and Alabi, Jesujoba O. and Mao, Yanke and Gao, Haonan and Lee, En-Shiun Annie. 2024. SIB-200: A Simple, Inclusive, and Big Evaluation Dataset for Topic Classification in 200+ Languages and Dialects. Association for Computational Linguistics.

Adelani, David Ifeoluwa and Neubig, Graham and Ruder, Sebastian and Rijhwani, Shruti and Beukman, Michael and Palen-Michel, Chester and Lignos, Constantine and Alabi, Jesujoba O. and Muhammad, Shamsuddeen H. and Nabende, Peter and Dione, Cheikh M. Bamba and Bukula, Andiswa and Mabuya, Rooweither and Dossou, Bonaventure F. P. and Sibanda, Blessing and Buzaaba, Happy and Mukiibi, Jonathan and Kalipe, Godson and Mbaye, Derguene and Taylor, Amelia and Kabore, Fatoumata and Emezue, Chris Chinenye and Aremu, Anuoluwapo and Ogayo, Perez and Gitau, Catherine and Munkoh-Buabeng, Edwin and Memdjokam Koagne, Victoire and Tapo, Allahsera Auguste and Macucwa, Tebogo and Marivate, Vukosi and Mboning, Elvis and Gwadabe, Tajuddeen and Adewumi, Tosin and Ahia, Orevaoghene and Nakatumba-Nabende, Joyce and Mokono, Neo L. and Ezeani, Ignatius and Chukwuneke, Chiamaka and Adeyemi, Mofetoluwa and Hacheme, Gilles Q. and Abdulmumin, Idris and Ogundepo, Odunayo and Yousuf, Oreen and Moteu Ngoli, Tatiana and Klakow, Dietrich. 2022. MasakhaNER 2.0: Africa-centric Transfer Learning for Named Entity Recognition. Association for Computational Linguistics.

Alabi, Jesujoba and Adelani, David Ifeoluwa and Mosbach, Marius and Klakow, Dietrich. 2022. Adapting Pre-trained Language Models to African Languages via Multilingual Adaptive Fine-Tuning.

Conneau, Alexis and Khandelwal, Kartikay and Goyal, Naman and Chaudhary, Vishrav and Wenzek, Guillaume and Guzmán, Francisco and Grave, Edouard and Ott, Myle and Zettlemoyer, Luke and Stoyanov, Veselin. 2020. Unsupervised Cross-lingual Representation Learning at Scale. Association for Computational Linguistics.

Devlin, Jacob and Chang, Ming-Wei and Lee, Kenton and Toutanova, Kristina. 2019. BERT: Pre-training of Deep Bidirectional Transformers for Language Understanding. Association for Computational Linguistics.

Ogueji, Kelechi and Zhu, Yuxin and Lin, Jimmy. 2021. Small Data? No Problem! Exploring the Viability of Pretrained Multilingual Language Models for Low-resourced Languages. Association for Computational Linguistics.

Oladipo, Akintunde. 2024. Scaling pre-training data and language models for african languages. University of Waterloo.

Wuraola Fisayo Oyewusi, Olubayo Adekanmbi, Ifeoma Okoh, Vitus Onuigwe, Mary Idera Salami, Opeyemi Osakuade, Sharon Ibejih, and Usman Abdullahi Musa. 2021. Naijaner: Comprehensive named entity recognition for 5 nigerian languages. arXiv preprint arXiv:2105.00810.

Pan, Xiaoman and Zhang, Boliang and May, Jonathan and Nothman, Joel and Knight, Kevin and Ji, Heng. 2017. Cross-lingual Name Tagging and Linking for 282 Languages. Association for Computational Linguistics.
