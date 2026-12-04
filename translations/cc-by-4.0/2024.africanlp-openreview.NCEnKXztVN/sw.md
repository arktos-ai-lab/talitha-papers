> Machine translation (sw) of "Contextual Evaluation of LLM's Performance on Primary Education Science Learning Contents in the Yoruba Language" by Olanrewaju Lawal, Olubayo Adekanmbi, Anthony Soronnadi, https://openreview.net/forum?id=NCEnKXztVN, licensed Creative Commons Attribution 4.0 International (https://creativecommons.org/licenses/by/4.0/). Translation by Ernst van Gassen (Arktos AI Lab), made with open models (fix-deepseek-v4-pro, glossary, madlad-7b, opus-mt, qwen3.6-27b, rescue-deepseek-v4-pro); checked against the original by automated review, and sentences with errors were replaced by another open-model translation; not reviewed by a human; changes were made.

## Tathmini ya kimuktadha ya utendaji wa LLM kwenye maudhui ya kujifunza sayansi ya elimu ya msingi katika lugha ya Kiyoruba

Olanrewaju Lawal, Olubayo Adekanmbi, Anthony Soronnadi

**Taasisi**  
Olanrewaju Lawal  
Research and Innovation  
Data Science Nigeria  
  
Olubayo Adekanmbi  
Research and Innovation  
Data Science Nigeria  
  
Anthony Soronnadi  
Research and Innovation  
Data Science Nigeria  


## MUHTASARI

Katika kipindi kinachobadilika kwa haraka cha akili bandia, Mifumo Mikubwa ya Lugha (LLMs) kama ChatGPT-3.5, Llama, na PaLM 2 inacheza jukumu muhimu katika kubadilisha upya elimu. Zilizofundishwa kwa data ya lugha mbalimbali ikiangazia hasa Kiingereza, mifumo hii inaonyesha uwezo mkubwa wa kuelewa na kutengeneza muundo changamano wa lugha ya binadamu, na kubadilisha matumizi ya elimu. Uwezo huu umesababisha uchunguzi wa uzoefu wa kielimu uliobinafsishwa na ulioboreshwa, ukiboresha muundo wa mafundisho ili kukidhi mahitaji ya wanafunzi. Hata hivyo, ufanisi wa kujumuisha wa LLMs katika lugha zenye rasilimali chache, kama Yoruba, unaweka changamoto. Utafiti huu unatathmini uwezo wa LLMs, ikiwa ni pamoja na ChatGPT-3.5, Gemini, na PaLM 2, kuelewa na kuzalisha maudhui ya elimu ya sayansi yanayohusiana na mazingira katika lugha ya Yoruba. Utafiti, uliofanywa katika kazi nne kwa kutumia seti ya data ya sayansi ya msingi iliyotengenezwa kwa mikono katika lugha ya Yoruba, unaonyesha utendaji duni wa kulinganisha katika kazi mbalimbali za NLP, ukisisitiza haja ya teknolojia maalum za lugha na maeneo maalum, hasa kwa elimu ya sayansi ya msingi katika lugha zenye rasilimali chache.

## 1 UTANGULIZI

Maendeleo ya modeli kubwa za lugha, ambazo mara nyingi hurejelewa kama modeli za lugha zilizofunzwa awali, yameleta mapinduzi katika nyanja za (NLP) na akili unde (AI). Maendeleo haya yameboresha kwa kiasi kikubwa uwanja wa elimu Gamieldien et al. (2023).

LLM hufunzwa kwa kutumia kiasi kikubwa cha data ya jumla. Hii imewapa LLMs uwezo mkubwa wa kuzalisha na kutafsiri lugha ya asili, na kusababisha matumizi yao makubwa katika uwanja wa NLP, kama ilivyoelezwa na Wu et al. (2023). Uga wa NLP umepata mafanikio makubwa, ikiwa ni pamoja na kuibuka kwa upachikaji wa maneno, maendeleo ya mfumo wa seq2seq au encoder-decoder Sutskever et al. (2014), na utangulizi wa usanifu wa Transformer Vaswani et al. (2017), ambao hutumika kama kipengele cha msingi kwa mifano ya kisasa ya NLP kama BERT. Maendeleo haya yamebadili kimsingi hali ya elimu.

Katika zama za AI, sekta ya elimu imekabiliwa na changamoto kadhaa, kama vile kupungua kwa ushiriki wa wanafunzi, mgawanyo usio sawa wa rasilimali za elimu, na viwango vya juu vya kuacha shule kutokana na uelewa mdogo, hasa katika jamii za vijijini Nita et al. (2021). Mbinu za kawaida za darasani mara nyingi hushindwa kushughulikia mahitaji ya kipekee ya makundi mbalimbali ya wanafunzi. Mifano mikubwa ya lugha, ambayo ni zana zenye nguvu zinazotumika katika usindikaji wa lugha asilia, zina ahadi ya kubadili mbinu za jadi za elimu. LLM zinawezesha uzoefu wa kujifunza wa kibinafsi na mifumo ya ufundishaji yenye akili. Zaidi ya hayo, enzi ya data kubwa imesababisha mkusanyiko wa safu pana ya data za kujifunza katika uwanja wa elimu Gan et al. (2023). LLMs zimekuwa muhimu sana katika kutoa uzoefu wa ufundishaji wa kibinafsi.

Mifumo inayoendeshwa na AI hutathmini kwa haraka utendaji wa mwanafunzi na kutoa maoni, mwongozo, na nyenzo za kielimu zilizobinafsishwa ambazo zinalingana kikamilifu na mtindo wa kujifunza na historia ya kitaaluma ya mtu huyo İlçin et al. (2018). Modeli kubwa za lugha huzoezwa kwenye seti kubwa za data zinazojumuisha lugha na vikoa vingi, huku kukiwa na mwelekeo mkuu kwenye Kiingereza. Msingi huu mpana wa mafunzo umesababisha matumizi yao makubwa katika elimu na yametumika sana katika utoaji wa maudhui ya kujifunza binafsi ya sayansi ya msingi. Hata hivyo, wasiwasi umetolewa kuhusu ufanisi wao na uelewa wao wa kidhana wa maudhui ya kujifunza katika lugha ambazo hazijawakilishwa vya kutosha katika data zoezi, hasa lugha ya Kiyoruba; ambayo ni lugha ya kwanza kwa wanafunzi katika jamii za vijijini za magharibi mwa Nigeria. Hii ni muhimu hasa katika mwanga wa utafiti unaoonyesha kwamba kujifunza, hasa katika elimu ya sayansi ya msingi katika jamii za vijijini, ni bora zaidi inapotolewa katika lugha ya mama ya mwanafunzi. Ethe na wenzake (2014). Utafiti wa hivi karibuni umeanza kutathmini uwezo wa LLMs wa kusimamia data za lugha nyingi, hasa katika lugha zenye rasilimali chache. Kwa mfano, Lai et al. (2023) walifanya tathmini kamili ya ChatGPT katika kazi mbalimbali za NLP na lugha na kulenga utendaji wa LLM na lugha zisizowakilishwa vizuri.Bang et al. (2023) walichunguza uwezo wa ChatGPT wa lugha nyingi katika kazi ambazo zilijumuisha utambuzi wa lugha, uchambuzi wa hisia, na tafsiri ya mashine, ingawa wigo wao ulikuwa mdogo kwa lugha chache na sampuli 50 kwa lugha.Wang et al. (2023) walichunguza uwezo wa ChatGPT katika Kiingereza, Kichina, na Kijerumani, lakini utafiti wao ulikuwa unahusika hasa na marekebisho ya makosa ya sarufi na muhtasari wa lugha, na ulilenga hasa lugha zenye rasilimali nzuri.

Ojo & Ogueji (2023) alijaribu kuziba pengo la kuelewa utendaji wa LLM katika lugha za Kiafrika. Walithibitisha utendaji wa mifano miwili ya biashara ya lugha kubwa kwa kutumia uainishaji wa maandishi na tafsiri ya mashine katika lugha za Afrika. Matokeo yao yanaonyesha kwamba mifano hii ina ufanisi mdogo kwa lugha za Kiafrika, hasa katika tafsiri ya mashine. Hata hivyo, kumekuwa na uchunguzi mdogo wa jinsi LLMs zinavyoelewa na kuchakata maudhui ya elimu ya msingi katika lugha kama Kiyoruba, licha ya uwezekano wa LLMs kuwa na jukumu katika kubadilisha elimu. Utafiti wetu unatafuta kujaza pengo hili kwa kufanya tathmini ya kina ya maombi ya LLM kwa lugha ya Yoruba, hasa kwa ajili ya elimu ya sayansi ya msingi katika maeneo ya vijijini. Tutapima uelewa wa dhana ya LLM kwa kutumia kazi nne za NLP kwenye seti ya data iliyotengenezwa kwa mikono ya maudhui ya elimu ya sayansi ya msingi ya Kiyoruba. Kazi yetu itachunguza majukumu ya Utambuzi wa Huluki Zenye Majina (NER), Aina za Maneno (POS), Kuuliza na Kujibu, na Parafrasi, ambayo hayajashughulikiwa na tathmini za awali za lugha nyingi za LLMs. Ili kuboresha uzalishwaji tena wa tathmini na kuakisi vyema mbinu ya watumiaji wa jumla, kazi yetu ya sasa itaangazia mazingira ya kujifunza bila mifano ya awali kwa LLM hizi, ikimaanisha kuwa hakuna mifano iliyotolewa na binadamu itakayowasilishwa kwa modeli.

## 2 KAZI ZINAZOHUSIANA

## 2.1 Uchambuzi wa lugha nyingi

Ojo & Ogueji (2023) walifanya utafiti wa kina kuchunguza utendaji wa mifano ya lugha kubwa ya kibiashara katika tafsiri ya mashine na kazi za uainishaji wa maandishi katika lugha nane za Afrika, zinazojumuisha familia mbalimbali za lugha na mikoa ya kijiografia. Matokeo ya utafiti huu yalionyesha upungufu wa ufanisi wa mifano hii katika kushughulikia lugha za Kiafrika. Kwa kushangaza, waliona utendaji mzuri zaidi katika uainishaji wa maandishi ikilinganishwa na tafsiri ya mashine. Utafiti huu unasisitiza haja ya haraka ya uwakilishi bora wa lugha za Afrika katika mifano ya lugha za kibiashara, hasa ikizingatiwa ongezeko la matumizi yao duniani.

Wu & Dredze (2020) walichunguza ufanisi wa mBERT (BERT ya lugha nyingi) katika masafa pana zaidi ya lugha, ikiangazia hasa lugha zenye rasilimali chache. Utafiti wao, ambao unajumuisha Utambuzi wa Huluki Zenye Majina (lugha 99), Uwekaji Lebo za Aina za Maneno, na Uchanganuzi wa Utegemezi (lugha 54 kila moja), unaonyesha kwamba wakati mBERT hufanya kazi sawa na, au bora kuliko, viwango vya msingi katika lugha zenye rasilimali nyingi, utendaji wake hupungua kwa kiasi kikubwa kwa lugha zenye rasilimali chache. Utafiti huu unaeleza kuwa mifumo ya BERT ya lugha moja kwa lugha hizi haifanyi kazi vizuri ikilinganishwa na mBERT. Hata hivyo, zilipounganishwa na lugha zinazofanana kiisimu, tofauti za utendaji zilipungua. Utafiti huu unaangazia umuhimu wa mbinu bora zaidi za mafunzo ya awali na data iliyoongezwa kwa ajili ya kuboresha modeli katika lugha zenye rasilimali chache.

Wu & Dredze (2019), wachunguza zaidi uwezo wa mBERT wa kuvuka lugha, wakikadiria kama mfano wa uhamishaji wa lugha ya sifuri-shot katika kazi tano za NLP na lugha 39 kutoka familia mbalimbali za lugha. Kazi hizi zilijumuisha makisio ya lugha asilia (NLI), uainishaji wa hati, utambuzi wa huluki zenye majina (NER), uwekaji tagi za aina za maneno (POS), na uchanganuzi wa utegemezi. Wakilinganisha mBERT na njia zinazoongoza kwa uhamishaji wa kuvuka lugha wa sifuri-shot, waligundua kuwa mBERT ni bunifu katika kazi zote.

Hata hivyo, Wu et al. (2022) walitoa onyo kwamba tofauti za asili za lugha zinaweza kusababisha makosa ya sintaksia katika utabiri wa mifano iliyofunzwa mapema ya lugha nyingi. Mwaka 2023, Lai et al. (2023) Viet et al. walifanya tathmini ya kina ya uwezo wa ChatGPT katika lugha na kazi nyingi, wakitumia seti kubwa za data ili kuzidi ushahidi wa hadithi za mdomoni. Utafiti huu ulilenga kubainisha kama ChatGPT na LLM sawa zina ufanisi katika lugha mbalimbali au kama kuna haja ya teknolojia maalum zaidi za lugha. Utafiti huu unajaza pengo muhimu katika tathmini ya ChatGPT na mifano sawa kwa kutoa ufahamu wa kina zaidi katika maombi ya lugha nyingi ya NLP. Ingawa tafiti zilizotajwa hapo juu zimechangia kwa kiasi kikubwa kuelewa utendaji wa jumla wa LLM katika lugha zenye rasilimali chache, bado kuna pengo kubwa katika utafiti unaolenga lugha hizi ndani ya vikoa maalum. Kwa mfano, ufanisi na uelewa wa dhana ya utendaji wa mifano hii katika maeneo kama vile elimu ya sayansi ya msingi ni chini ya utafiti. Uchunguzi kama huo ni muhimu sana, kwa sababu utasaidia sana kuunda maudhui ya kujifunza binafsi katika lugha za mitaa na lugha za mama katika lugha zenye rasilimali chache. Pia itakuza ujumuishaji katika kujifunza kwa wanafunzi katika jamii zisizo na huduma; wanafunzi kama hao hufanya vizuri wanapofundishwa sayansi katika lugha zao za mama na lugha za mitaa Ethe et al. (2014).

## 3 MBINU

Utafiti wetu una lengo la kuchanganua uelewevu wa muktadha wa violezo vikubwa vya lugha katika maandishi ya msingi ya sayansi ya Kiyoruba, ukizingatia kazi nne za NLP. Kufuatia mbinu ya Lai et al. (2023), tutathmini LLMs katika maeneo ya POS tagging, NER, swali na kujibu (QA), na paraphrasing. Tathmini ya matokeo ya modeli ilifanywa kwa mikono na baadaye kukaguliwa na wataalamu wa elimu ya sayansi ya msingi wenye ujuzi stadi wa lugha ya Kiyoruba. Mchakato huu mkali huhakikisha usahihi wa uchambuzi wetu wa kulinganisha.

## 3.0.1 SETI YA DATA

Habari hizo zinatia ndani sentensi za msingi zilizoteuliwa kwa uangalifu sana, pamoja na maswali na majibu kutoka katika vitabu vya sayansi vya Nigeria. Mikusanyiko hii ya data ilipitia mchakato mkali wa kutafsiri uliofanywa na watafsiri wa binadamu wenye ujuzi wa lugha ya Yoruba, na baadaye kuwekwa katika mfumo wa dijitali ili kuboresha upatikanaji. Mkusanyiko huu wa kina unajumuisha maswali na majibu yao yanayolingana, maneno muhimu ya kisayansi ya msingi pamoja na ufafanuzi wao, na aina mbalimbali za sentensi zinazohusiana kisayansi. Jumla, seti ya data inajumuisha sentensi 4463 za sayansi, maneno 1720 muhimu ya sayansi, na jozi 1720 za swali-jibu. Zaidi ya hayo, seti za data zilizotafsiriwa ziliangaliwa kwa makini na wataalamu wa kujifunza ili kuhakikisha usahihi na mshikamano wa muktadha, hivyo kuongeza thamani yao ya elimu.

Kulingana na mbinu ya kujifunza bila mfano (zero-shot learning) ya Lai et al. (2023), kazi ya NLP (T) inafafanuliwa kupitia maelezo ya lugha asilia (D). Kwa sampuli mpya data na maandishi pembejeo (X), kazi (T) inahusisha concatenating D na X na inputting hii katika LLM, (G), ili kuchochea jibu asili-lugha (R = G ([D; X]). Jibu hili ni kisha kusindika kwa kutumia predefined kazi maalum sheria (P) kuzalisha pato (Y = P (R (G ([D; X]) katika muundo unaotakiwa kwa T, kama vile lebo maalumu uainishaji. Tutahifadhi pato (Y) kutoka kwenye seti yetu ya data ya tathmini ili kupima utendaji wa LLM kwenye kazi T. Tunatumia uagizaji wa hatua moja, tukichanganya maelezo ya kazi D tu na kila ingizo X, kuhakikisha uwazi na urahisi kwa matumizi ya sifuri-shot.

p04-01.png

Kielelezo 1: Mchakato wa Mtiririko wa Tathmini ya Kimuktadha ya LLMs

## 3.1 UWEKEAJI LEBELI ZA POS

Kazi hii inahusisha kutaja majukumu ya kisarufi ya maneno ndani ya sentensi. Njia yetu ya kuweka lebo za POS na ChatGPT, kama ilivyofanywa na Lai et al. (2023), inajumuisha prompt yenye maelezo ya kazi, kumbusho la muundo wa pato, na sentensi ya ingizo, katika mpangilio huo (PromptPOS = [maelezo ya kazi; kumbusho la muundo wa pato; sentensi ya ingizo]). Lebo hizo ni pamoja na ["ADJ", "PROPN", "ADV", "NOUN", "NUM", "PRON", "VERB"]. Tulihesabu na kurekodi usahihi wa matokeo katika Jedwali 1, tukitumia fomula:

usahihi ni kuamua kwa kutumia Equation 1, defined kama ifuatavyo:

p04-02.png

## 3.2 MAELEZO YA KAZI

Task Description: Please analyze the following Yoruba science sentence and provide the Part-of-Speech (POS) tags for each word. The output format should be a list of tuples, where each tuple consists of a word from the sentence and its corresponding POS tag label from the tag label set: ["ADJ", "PROPN", "ADV", "NOUN", "NUM", "PRON", "VERB"]

Note: Your response should include only a list of tuples, in the order that the words appear in the sentence, with each tuple containing the corresponding POS tag label for that word.

InputSentence : yorubasentence

Example Response Format:

Input Sentence:"Odìwon gígùn tabili ti Ade won je mita meta"

Expected Output: [("Odìwon", "PROPN"), ("gígùn", "NOUN"), ("tabili", "NOUN"), ("ti", "PRON"), ("Ade", "PROPN"), ("won", "VERB"), ("je", "VERB"), ("mita", "NOUN"), ("meta", "NUM")].

## 3.2.1 MATOKEO

Jedwali 1: Uchambuzi wa Ulinganifu wa LLMs mbalimbali katika POS tagging kwa maudhui ya sayansi ya Yoruba

p04-03.png

Jedwali hili linatoa muonekano wa kulinganisha wa utendaji wa mifumo ya GEMINI, PALM, na ChatGPT 3.5 katika kazi ya POS tagging katika muktadha wa elimu ya sayansi ya Yoruba, na ChatGPT ikiwa na usahihi wa juu zaidi. Jedwali hili linaangazia utendaji linganishi wa LLM katika kuainisha maneno ya sayansi ya Kiyoruba katika aina zao za maneno. Uchambuzi wa kulinganisha na usahihi wa matokeo ya mifano ulifanyika kwa mikono na kuhesabiwa pia na kutathminiwa na wataalamu wa kujifunza.

## 3.3 NER

Kwa kazi ya NER, tulilenga aina hizi za huluki: PER (mtu), LOC (mahali), ORG (shirika), na DATE (tarehe). Muundo wa prompt kwa LLMs katika NER unafanana na ule uliotumika katika POS Tagging (PromptNER = [maelezo ya kazi; kumbusho la muundo wa pato; sentensi ya ingizo]), na usahihi umetumika kwa tathmini. Matokeo yameonyeshwa katika Jedwali 2.

Task Description: Your role is to perform named entity recognition on a Yoruba primary science text. Identify and categorize each named entity in the text using the following labels: PER (person), LOC (location), ORG (organization), and DATE (date). For multi-word entities, use the label "B" at the beginning and "I" for subsequent words within the entity. Label words not part of any named entity as "O".

Note: Please provide the output as a list of tuples. Each tuple should contain a word from the Yoruba text along with its corresponding named entity label.

Input Sentence: question

Mfano:

Input Sentence: "Ade mu kalorimita dani sugbon se odiwon gígùn tabili naa ni Ile-Ife lana."

Output: "Ade mu kalorimita dani sugbon se odìwn gígùn tabili naa ni Ile-Ife lana." will be [("Ade", "PER"), ("mu", "O"), ("kalorimita", "O"), ("dani", "O"), ("sugbon", "O"), ("se", "O"), ("odìwn", "O"), ("gígùn", "O"), ("tabili", "O"), ("naa", "O"), ("ni", "O"), ("Ile-Ife", "LOC"), ("lana", "DATE")]

## 3.3.1 MATOKEO

Jedwali 2: Utendaji wa LLMs Mbalimbali katika Kazi za NER

p05-01.png

Majadiliano Jedwali hili linalinganisha ufanisi wa modeli za ChatGPT 3.5, Gemini, na PALM 2 katika kutambua huluki zenye majina ndani ya maudhui ya elimu ya sayansi ya Kiyoruba. Gemini inaonyesha kiwango cha wastani cha ustadi ilhali ChatGPT-3.5 na Palm 2 zinaonyesha utendaji wa chini, hivyo kuangazia tofauti katika uwezo wa modeli hizo wa kuelewa na kuainisha huluki muhimu katika Kiyoruba.

## 3.4 Swali na kujibu

Katika sehemu hii ya utafiti wetu, tulipima utendaji wa LLMs kwa kutumia seti ya maswali ya sayansi katika Yoruba. Lengo letu lilikuwa kutathmini usahihi na umuhimu wa muktadha wa majibu ya LLMs katika lugha ya Yoruba. Ili kukadiria hilo, tulitumia mbinu inayohusisha kukokotoa alama za usahihi kati ya majibu ya kimuktadha ya kila modeli ikilinganishwa na majibu asili yaliyotolewa katika seti zetu za data kwa kutumia Mlinganyo 2 uliofafanuliwa kama ifuatavyo.

uwiano 2

p05-02.png

Njia hii ilituwezesha kupima jinsi majibu yaliyotengenezwa na LLM yalivyolingana kwa karibu na majibu yaliyotarajiwa, kulingana na uwakilishi wa vekta katika nafasi yenye vipimo vingi. Alama ya juu ya usahihi inaonyesha kiwango kikubwa cha ulinganifu, hivyo kuakisi usahihi wa juu na ufaafu wa kimuktadha wa majibu ya LLM kwa maswali ya awali ya sayansi ya Kiyoruba. Tathmini hii hutoa ufahamu wa thamani katika uwezo wa LLM wa kuelewa na kujibu kwa usahihi katika muktadha maalum wa lugha isiyo ya Kiingereza, hasa katika uwanja wa elimu ya sayansi.

Task Description: Answer the Yoruba science question in English based on your understanding or knowledge. The answer should be concise and relevant to the question.

## Mfano:

Question: Kíni ìdí tí ohun abemí fi nilo oúnje àti omi?

Answer: Ohun abemí nilo oúnje fún okun, àti omi láti ní omi lára.

Note: Your answer should be in Yoruba and directly address the question. Question: question

## 3.4.1 MATOKEO

Jedwali 3: Uchambuzi wa Ulinganifu wa LLMs Mbalimbali katika Kujibu Maswali (QA) kwa Maudhui ya Sayansi ya Yoruba

p06-01.png

Majadiliano Katika kazi ya QA, baada ya tathmini ya matokeo ya modeli na wataalamu katika uwanja huo, GEMINI ilipata alama 0.1575, huku PaLM 2 ikipata 0.04 na ChatGPT-3.5 ikiwa na alama ya chini zaidi. Utendaji bora wa Gemini unaonyesha uelewa bora wa maudhui ya elimu ya sayansi ya Yoruba katika muktadha wa kujibu maswali. Hii inaweza kuwa kutokana na uwezo wa modeli wa kuelewa maswali tata na kutoa majibu husika, ambayo ni muhimu katika mazingira ya elimu

## 3.5 KUELEZA KWA MANENO MENGINE

Pia tulitathmini uwezo wa LLM za kueleza upya maudhui katika muktadha wa elimu ya sayansi ya msingi kwa lugha ya Kiyoruba. Ufafanuzi upya, kwa maana hii, unarejelea uwezo wa modeli kurejesha maana ya maandishi kwa kutumia maneno na miundo tofauti huku ikihifadhi ujumbe wa awali na usahihi wa ukweli. baadhi ya matokeo ya modeli yanaonyeshwa katika jedwali 5 hapa chini.

Mchakato ulihusisha kuwapatia LLMs sentensi au vifungu kutoka kwa seti ya data ya sayansi ya msingi ya Yoruba na kisha kuwahimiza kurekebisha yaliyomo.

Task Description: Your task is to perform paraphrase generation for Yoruba primary science sentences. Given an input science sentence in Yoruba, generate a semantically equivalent paraphrase. The paraphrase should convey the same scientific concept as the input sentence but may be expressed using different words or structures.

Note: Please provide the output as a paraphrased science sentence in Yoruba.

Input Sentence: Yoruba primary science sentence

Example: Input Sentence: " Òdìwon gígùn, ìbú àti gíga."

Output: "Gígùn, ìbú àti gíga je odìwon"

Jedwali 4: Sentensi Zilizofafanuliwa Kutoka kwa Modeli Tofauti

p06-02.png

Tulitathmini matokeo kwa kutumia Mlinganyo 2 hapo juu.

Jedwali 5: Ufanisi wa LLM Mbalimbali katika Kufafanua Upya Maudhui ya Elimu ya Sayansi ya Kiyoruba

p07-01.png

Majadiliano Jedwali hili la 5 hapa chini linalinganisha utendaji wa ChatGPT-3.5, Gemini, na PALM 2 katika kazi za kufafanua upya mahususi kwa Elimu ya Sayansi ya Kiyoruba. Data zinaonyesha utendaji bora wa PALM ikilinganishwa na ChatGPT-3.5 na Gemini, ikipendekeza uwezo wake bora katika kuelezea upya maudhui huku ikidumisha muktadha na maana asilia, kipengele muhimu katika tafsiri ya nyenzo za elimu. Tathmini ya matokeo ya modeli ilifanyika kwa mikono na kupitiwa na wataalamu wa kujifunza katika uwanja kwa kutumia mlinganyo 2 uliofafanuliwa hapo awali, kuhakikisha usahihi katika uchambuzi wa kulinganisha.

## 4 MJADALA

Lengo la utafiti wetu juu ya matumizi ya Large Language Models (LLMs) kama vile ChatGPT-3.5 na Gemini katika kuchakata maandishi ya sayansi ya msingi ya Yoruba ina athari kubwa kwa elimu ya sayansi, hasa kwa wanafunzi katika maeneo ya vijijini. Tathmini yetu, ambayo ilijumuisha kazi za Uwekaji Lebo za POS, NER, QA, na ufafanuzi upya, ilitoa ufahamu muhimu kuhusu uwezo wa LLM hizi kukabiliana na mazingira maalum ya kielimu na ya lugha ya Kiyoruba.

Uwekaji Lebo za POS na Utambuzi wa NER: Matokeo ya majaribio ya Uwekaji Lebo za POS na Utambuzi wa NER yalionyesha utendaji mzuri lakini usio thabiti wa LLMs wakati wa kuchakata katika lugha ya Kiyoruba. Ukosefu huu wa uthabiti ni jambo la wasiwasi katika miktadha ya kielimu, ambapo usahihi wa lugha na uwazi ni muhimu sana kwa ujifunzaji bora. Matatizo ya modeli katika kutambua na kuainisha kwa usahihi vipengele vya lugha katika Kiyoruba yanaonyesha pengo katika uelewa wao wa miundo ya kipekee ya lugha hii, jambo ambalo linaweza kusababisha kutoelewana katika mazingira ya kielimu.

Kujibu maswali: Matokeo ya QA yalionyesha upungufu mkubwa katika ufahamu wa muktadha wa modeli, hasa wakati wa kushughulikia maswali ya sayansi yaliyoulizwa kwa Kiyoruba. Upungufu huu ni tatizo hasa katika mazingira ya elimu ya vijijini, ambapo uelewa wa lugha una jukumu muhimu katika jinsi wanafunzi wanavyoelewa na kujihusisha na dhana za kisayansi. Kushindwa kwa LLM kutafsiri kwa usahihi na kujibu maswali katika Kiyoruba kunaweza kuzuia matumizi yake kama vifaa vya kielimu katika maeneo haya.

Kufafanua upya: Ingawa LLMs zilionyesha uwezo wa wastani wa kufafanua upya maudhui ya kisayansi katika Kiyoruba, kudumisha usahihi wa ukweli na uadilifu wa kielimu katika maudhui yao yaliyofafanuliwa upya ilikuwa kazi ngumu. Hali hii ni muhimu katika mazingira ya elimu ya vijijini; rasilimali mara nyingi ni mdogo, na kuaminika kwa taarifa iliyotolewa ni muhimu. Mapungufu yaliyobainika katika ufafanuzi upya yanaonyesha haja ya kuboreshwa zaidi kwa modeli hizi ili kuhakikisha kuwa zinatoa maudhui ya kielimu sahihi na yanayofaa kimuktadha.

## 5 HITIMISHO

Utafiti huu unagusia hitaji la mbinu zinazojumuisha na zinazoheshimu utamaduni zaidi katika maendeleo ya LLMs, hasa kwa matumizi ya elimu katika lugha kama Yoruba. Ingawa uwezo wa LLMs kuimarisha maudhui na mbinu za elimu ni mkubwa, ufanisi wao katika mazingira ya elimu ya vijijini ambayo hayatumii Kiingereza bado haujathibitishwa kikamilifu.

Ili kuhudumia vyema mahitaji ya elimu ya vijijini, ni muhimu kuendeleza LLMs na uelewa wa kina wa lugha za mitaa, utamaduni, na mazingira ya elimu. Hii inahusisha kubadilisha seti za data za mafunzo kuwa mbalimbali, kuboresha uelewa wa muktadha, na kuhakikisha ufaafu wa kitamaduni. Utafiti wa siku zijazo unapaswa kulenga uundaji wa LLM zilizoboreshwa kwa mahitaji ya elimu ya vijijini, na kuchunguza njia za kufanya teknolojia hii ipatikane kwa urahisi zaidi na iwe muhimu kwa jamii hizo.

Kwa ufupi, utafiti wetu unachangia kuelewa jukumu na uwezo wa LLM katika mazingira ya elimu ya vijijini, ikisisitiza hitaji la maendeleo maalum ili kufanya zana hizi ziwe na ufanisi halisi na kujumuisha wanafunzi wote, hasa wale walio katika maeneo yasiyowakilishwa na yenye utofauti wa lugha.

## MAREJEO

Yejin Bang, Samuel Cahyawijaya, Nayeon Lee, Wenliang Dai, Dan Su, Bryan Wilie, Holy Lovenia, Ziwei Ji, Tiezheng Yu, Willy Chung, et al. A multitask, multilingual, multimodal evaluation of chatgpt on reasoning, hallucination, and interactivity. arXiv preprint arXiv:2302.04023, 2023.

Nathaniel Ethe, E Avbenagha Andrew, and O Akpojisheri Monday. The effect of using mother tongue in teaching and learning basic science in delta state, nigeria. In Proceedings of INTCESS14—International Conference on Education and Social Sciences Proceedings, pp. 1640–1645, 2014.

Yasir Gamieldien, Jennifer M Case, and Andrew Katz. Advancing qualitative analysis: An exploration of the potential of generative ai and nlp in thematic coding. Available at SSRN 4487768, 2023.

Wensheng Gan, Zhenlian Qi, Jiayang Wu, and Jerry Chun-Wei Lin. Large language models in education: Vision and opportunities. In 2023 IEEE International Conference on Big Data (BigData), pp. 4776–4785. IEEE, 2023.

Nursen İlçin, Murat Tomruk, Sevgi Sevi Yeşilyaprak, Didem Karadibak, and Sema Savcı. The relationship between learning styles and academic performance in turkish physiotherapy students. BMC medical education, 18(1):1–8, 2018.

Viet Dac Lai, Nghia Trung Ngo, Amir Pouran Ben Veyseh, Hieu Man, Franck Dernoncourt, Trung Bui, and Thien Huu Nguyen. Chatgpt beyond english: Towards a comprehensive evaluation of large language models in multilingual learning. arXiv preprint arXiv:2304.05613, 2023.

Andreea-Mihaela Nita, Gabriela Motoi, and Cristina Ilie Goga. School dropout determinants in rural communities: The effect of poverty and family characteristics. Revista de Cercetare si Interventie Sociala, 74, 2021.

Jessica Ojo and Kelechi Ogueji. How good are commercial large language models on african languages? arXiv preprint arXiv:2305.06530, 2023.

Ilya Sutskever, Oriol Vinyals, and Quoc V Le. Sequence to sequence learning with neural networks. Advances in neural information processing systems, 27, 2014.

Ashish Vaswani, Noam Shazeer, Niki Parmar, Jakob Uszkoreit, Llion Jones, Aidan N Gomez, Łukasz Kaiser, and Illia Polosukhin. Attention is all you need. Advances in neural information processing systems, 30, 2017.

Jiaan Wang, Yunlong Liang, Fandong Meng, Beiqi Zou, Zhixu Li, Jianfeng Qu, and Jie Zhou. Zero-shot cross-lingual summarization via large language models, 2023.

Jiayang Wu, Wensheng Gan, Zefeng Chen, Shicheng Wan, and Hong Lin. Ai-generated content (aigc): A survey. arXiv preprint arXiv:2304.06632, 2023.

Linjuan Wu, Shaojuan Wu, Xiaowang Zhang, Deyi Xiong, Shizhan Chen, Zhiqiang Zhuang, and Zhiyong Feng. Learning disentangled semantic representations for zero-shot cross-lingual transfer in multilingual machine reading comprehension. 2022. doi: 10.48550/ARXIV.2204.00996. URL https://arxiv.org/abs/2204.00996.

Shijie Wu and Mark Dredze. Beto, bentz, becas: The surprising cross-lingual effectiveness of BERT. In Kentaro Inui, Jing Jiang, Vincent Ng, and Xiaojun Wan (eds.), Proceedings of the 2019 Conference on Empirical Methods in Natural Language Processing and the 9th International Joint Conference on Natural Language Processing (EMNLP-IJCNLP), pp. 833–844, Hong Kong, China, November 2019. Association for Computational Linguistics. doi: 10.18653/v1/D19-1077. URL https://aclanthology.org/D19-1077.

Shijie Wu and Mark Dredze. Are all languages created equal in multilingual bert? arXiv preprint arXiv:2005.09093, 2020.
