> Machine translation (sw) of "NTA at SemEval-2025 Task 11: Enhanced Multilingual Textual Multi-label Emotion Detection via Integrated Augmentation Learning" by Nguyen Pham Hoang Le, An Nguyen Tran Khuong, Tram Nguyen Thi Ngoc, Thin Dang Van, https://aclanthology.org/2025.semeval-1.237/, licensed Creative Commons Attribution 4.0 International (https://creativecommons.org/licenses/by/4.0/). Translation by Ernst van Gassen (Arktos AI Lab), made with open models (fix-deepseek-v4-pro, fix-mistral-small3.2-24b, fix-qwen3.6-27b, glossary, qwen3.6-27b, rescue-deepseek-v4-pro-bank); checked against the original by automated review, and sentences with errors were replaced by another open-model translation; not reviewed by a human; changes were made.

## NTA katika SemEval-2025 Task 11: Utambuzi Imara wa Hisia za Maandishi zenye Lebo Nyingi za Lugha Nyingi kupitia Ujifunzaji Uliounganishwa wa Ujalizaji

Nguyen Pham Hoang Le, An Nguyen Tran Khuong, Tram Nguyen Thi Ngoc, Thin Dang Van

**Taasisi**  
Nguyen Pham Hoang Le1,2, An Nguyen Tran Khuong1,2, Tram Nguyen Thi Ngoc1,2  
Thin Dang Van1,2  
1University of Information Technology, Ho Chi Minh City, Vietnam  
2Vietnam National University, Ho Chi Minh City, Vietnam  
, 

## Muhtasari

Utambuzi wa hisia katika maandishi ni muhimu kwa matumizi mbalimbali, lakini maendeleo, hasa katika hali za lebo nyingi, mara nyingi yanakwamishwa na uhaba wa data, hasa kwa lugha zenye rasilimali chache kama Emakhuwa na Tigrinya. Ukosefu huu wa data unazuia utendaji na uwezo wa kujumlisha wa modeli. Ili kukabiliana na hili, timu ya NTA ilitengeneza mfumo wa SemEval-2025 Task 11, ikitumia mbinu za ujalizaji data: kubadilishana, ufutaji, usamplishaji ongezi, uingizaji wa sinonimu unaozingatia hisia na ubadilishaji wa sinonimu ili kuimarisha modeli za msingi za utambuzi wa hisia za maandishi zenye lebo nyingi za lugha nyingi. Mfumo wetu uliopendekezwa ulipata alama za juu zaidi za F1 jumla ikilinganishwa na msingi katika lugha nyingi, ukionyesha mbinu thabiti ya kukabiliana na uhaba wa data. Hii ilisababisha nafasi ya 17 kwa jumla kwenye ubao wa wanaoongoza wa faragha, na cha kushangaza, tulipata alama ya juu zaidi na kuwa washindi katika lugha ya Tigrinya, tukionyesha ufanisi wa mbinu yetu katika mazingira yenye rasilimali chache.

## 1 Utangulizi

Hisia zina ushawishi mkubwa katika mwingiliano wa binadamu kwa sababu huathiri jinsi watu wanavyohusiana, kuwasiliana, kufanya maamuzi, na hata kudumisha afya ya akili. Kuweza kutambua na kuelewa hisia zinazoonyeshwa katika lugha ni muhimu hasa kwa ajili ya maendeleo ya violesura vinavyobadilika vya binadamu na mashine, mifumo ya AI yenye akili ya kihisia, na huduma ya afya ya akili inayolengwa kupitia kupambana na unyogovu. Ingawa kumekuwa na maendeleo katika utambuzi wa hisia, bado una upungufu katika lugha nyingi kama vile Kiingereza, ambayo hutokea kutawala dunia. Kuacha wingi wa utofauti wa kiethnolugha wa dunia bila kushughulikiwa kunaleta mapengo ambayo hayawezi kujazwa kiotomatiki na uelewa wa kihisia wa kimagharibi. SemEval 2025 Task 11 "Bridging the Gap In Text-Based Emotion Detection"(Muhammad et al., 2025b) inajaribu kutatua tatizo hili kwa kutumia utambuzi wa hisia wa lugha nyingi kwa lugha 32 za Kiafrika, Kiasia na Kiulaya kama vile Emakhuwa, Amharic, Hausa na Swahili. Kazi hiyo inalenga hasa utambuzi wa hisia za maarifa, yaani, hisia ambayo msikilizaji anaikisia kutoka kwa maneno ya mzungumzaji na inazingatia mwingiliano unaoizunguka. Washiriki wanafanya kazi katika mikondo mitatu. Mkondo A: Hisia za Lebo Nyingi, Mkondo B: Ukali wa Hisia, Mkondo C: Utambuzi wa Hisia Kati ya Lugha. Tunazingatia Mkondo A, Hisia za Lebo Nyingi. Tunatambua hisia zinazoonyeshwa na mzungumzaji katika kipande cha maandishi lengwa kilichotolewa kwa kutumia modeli za Transformer kama vile DeBERTa, RoBERTa, na mXLM-R, kwa kuwa hizi ni modeli zenye nguvu kutoka familia tofauti za kilugha. Kupambana na ukosefu wa data za mazoezi, tunatumia mbinu za ujalizaji data kama vile ubadilishaji wa visawe, ufutaji wa maneno nasibu, na usamplishaji ongezi kwa ajili ya kategoria za hisia zenye data chache. Mbinu hizi huboresha utendaji wa modeli kwa lugha zenye upatikanaji mdogo wa rasilimali. Uchambuzi unaonyesha mabadiliko chanya katika alama za macro-F1, ikionyesha manufaa ya modeli kubwa za lugha pamoja na data za hali ya juu kwa utambuzi wa hisia za kitamaduni mbalimbali. Hili halitatui tu tatizo la utofauti wa lugha, bali pia huongeza upatikanaji wa teknolojia zinazotambua hisia duniani kote.

## 2 Kazi Zinazohusiana

Utambuzi wa hisia umeendelea kwa kasi, ukichochewa na modeli za Transformer (BERT, RoBERTa) ambazo hunasa muktadha vizuri zaidi kuliko zana za zamani za leksika au vipengele vilivyotengenezwa kwa mkono(Mohammad and Turney, 2013). Juhudi za lugha nyingi, kama XLM-R(Conneau et al., 2020), zinapambana na lugha zenye rasilimali chache—lugha za Afrika, kwa mfano, bado zinabaki nyuma licha ya marekebisho kama Afro-XLM-R(Alabi et al., 2022a). Kuongezea kwenye mkanganyiko, kazi za hisia za lebo nyingi zinahitaji modeli zilizorekebishwa ili kushughulikia hisia zinazopishana. Uhaba wa data unasalia kuwa kikwazo.

Ingawa mbinu kama EDA(Wei na Zou, 2019) hubadilisha au kufuta maneno kwa nasibu, mbinu yetu mseto inachanganya uongezaji data uliobinafsishwa na marekebisho ya modeli, ikilenga kuhifadhi upekee wa kitamaduni na kiisimu ambao mara nyingi hupotea katika tafsiri.

## 3 Maelezo ya Kazi ya Pamoja

Kazi ya Pamoja ya SemEval-2025 ya 11 inalenga utambuzi wa hisia unaotegemea maandishi, hasa kutambua hisia inayochukuliwa kuwa ya mzungumzaji kulingana na kipande kifupi cha maandishi. Inajumuisha mikondo mitatu, hata hivyo, tunazingatia tu Mkondo A: Utambuzi wa Hisia wenye Lebo Nyingi: Ukipewa kipande lengwa cha maandishi, tabiri hisia inayochukuliwa kuwa ya mzungumzaji. Hasa, chagua ikiwa kila moja ya hisia zifuatazo inatumika: furaha, huzuni, hofu, hasira, mshangao, au karaha. Kwa maneno mengine, weka lebo kwenye kipande cha maandishi kwa: furaha (1) au hakuna furaha (0), huzuni (1) au hakuna huzuni (0), hasira (1) au hakuna hasira (0), mshangao (1) au hakuna mshangao (0), na karaha (1) au hakuna karaha (0). Kumbuka kuwa kwa baadhi ya lugha kama vile Kiingereza, seti ya hisia zinazochukuliwa inajumuisha hisia 5: furaha, huzuni, hofu, hasira, au mshangao na haijumuishi karaha. Seti ya data ya mafunzo yenye lebo za hisia za dhahabu itatolewa kwa mkondo huu. Seti ya data kwa ajili ya kazi hii shirikishi (Muhammad et al., 2025a; Belay et al., 2025) imetolewa kutoka vyanzo vitano vya lugha nyingi: machapisho ya mitandao ya kijamii, simulizi za kibinafsi, mazungumzo/hotuba, maandishi ya fasihi, na data ya habari, ikijumuisha maudhui yaliyoandikwa na binadamu na yaliyozalishwa na mashine. Mkondo huu unajumuisha lugha 28 kutoka nchi mbalimbali barani Afrika, Asia, na Ulaya, zikiwemo: Kiafrikana (afr), Kiarabu cha Algeria (arq), Kiamhara (amh), Kichina (chn), Emakhuwa (vmw), Kiingereza (eng), Kijerumani (deu), Kihausa (hau), Kihindi (hin), Kiigbo (ibo), Kinyarwanda (kin), Kimarathi (mar), Kiarabu cha Moroko (ary), Pijini ya Kinigeria (pcm), Kioromo (orm), Kireno cha Brazili (ptbr), Kireno cha Msumbiji (ptmz), Kiromania (ron), Kirusi (rus), Kisomali (som), Kihispania cha Amerika ya Kusini (esp), Kisunda (sun), Kiswahili (swa), Kiswidi (swe), Kitatari (tat), Kitigrinya (tir), Kiukraini (ukr), na Kiyoruba (yor).

## 4 Muhtasari wa Mfumo

Usanifu wa mfumo wetu umeonyeshwa katika Kielelezo 1. Mchakato umegawanywa katika hatua kuu tano: usindikaji wa awali, ujalizaji data, uboreshaji, mpango wa upigaji kura na uboreshaji wa kizingiti. Muundo wa kina wa mchakato umeelezewa katika sehemu ndogo zinazofuata hapa chini.

## 4.1 Usindikaji wa awali

Mchakato wa kuandaa data kabla ya mafunzo huboresha matokeo ya modeli kwa kusawazisha na kusafisha data ya pembejeo. Utafiti huu unahusisha kutekeleza mfululizo ufuatao wa hatua za usindikaji wa awali:

1. Kubadilisha herufi kuwa ndogo: Mchakato wa usanifishaji wa maandishi hubadilisha kila herufi kuwa ndogo katika lugha zote ili kudumisha usawa na kurahisisha utata wa data. Kwa mfano: The Brown Fox inakuwa the brown fox. Kwa kubadilisha maneno yote kuwa na herufi ndogo, modeli hujifunza kutambua maneno kulingana na maana yake badala ya ukubwa wa herufi zake.

2. Uondoaji wa Nafasi Nyeupe: Tunaondoa nafasi zote zisizohitajika ili kudumisha nafasi sawa katika maandishi yote. Mchakato huo huondoa nafasi nyeupe za mwanzo na mwisho kutoka kwenye maandishi na kuunganisha nafasi nyingi kati ya maneno kuwa nafasi moja. Uondoaji wa nafasi nyeupe za ziada huhakikisha nafasi thabiti katika maandishi yote jambo linalozuia tofauti zisizotakikana kama inavyoonyeshwa na mabadiliko ya " Hello world! " kuwa "Hello world! ".

3. Usawazishaji wa Msamiati: Katika uchakataji wa Kiingereza tunatumia usawazishaji wa msamiati kama mbinu ya ziada ya uchakataji wa awali. Mchakato huo hubadilisha vibadala vya maneno visivyo sanifu kuwa maumbo yake sanifu. Mchakato wa usawazishaji wa kimsamiati hupanua mikato ya kawaida ya Kiingereza kuwa maumbo yake kamili hivyo you'll hugeuka kuwa you will, they're inakuwa they are, na can't hubadilika kuwa cannot. Mchakato wa ubadilishaji maandishi hubadilisha istilahi za misimu na misimbo iliyofupishwa kwa vilinganishi vyake kamili vya lugha sanifu kama vile kugeuza ASAP kuwa As Soon As Possible.

## 4.2 Ujalizaji Data

Katika majaribio ya kufunza modeli zenye nguvu kwenye lugha zenye rasilimali chache, tunakumbana na masuala ya ubora wa data ya modeli kwa ujumla na ufafanuzi upya wa hisia zilizopachikwa katika muktadha. Modeli yetu inajumuisha na kujumlisha mbinu nne za kimsingi—kubadilishana, kufuta, sampuli za ziada, na ubadilishaji wa visawe mahususi kwa hisia. Kwa kuongezea, modeli yetu hutumia kibadala cha visawe kilicholengwa kwa kila sentensi kwa Kiingereza. Tutaelezea kila mbinu na motisha yake kwa kina tunapoendelea.

p03-01.png

Kielelezo 1: Usanifu wa mfumo wa timu ya NTA

## 4.2.1 Uongezaji wa Kubadilishana

Ili kushughulikia tatizo la utegemezi kupita kiasi kwenye mitego ya mpangilio maalum wa maneno, tunatekeleza mipangilio upya ya nasibu, inayojumuisha uwekaji nasibu wa maneno mawili katika sentensi. Mbinu hii husaidia modeli kujifunza jinsi ya kunasa maudhui ya kihisia yasiyobadilika bila kujali mpangilio wa maneno. Kwa mfano, sentensi "I love this beautiful place" inaweza kubadilishwa kuwa "I beautiful this love place", hivyo, kupima uwezo wa modeli kutambua viashiria vya kihisia kuhusiana na upendeleo wa nafasi.

## 4.2.2 Ujalizaji kwa Ufutaji

Katika hali nyingi, data halisi ya kimaandishi hujaa kelele au taarifa zinazokosekana. Ili kuunda upya hali kama hizo, tunafuta vishazi ndani ya sentensi zenye zaidi ya maneno matatu na hapa ndipo tunapoiachia modeli itambue hisia yenyewe. Mfano mmoja ungekuwa "The weather is beautiful and sunny today" ikipunguzwa kuwa "The is beautiful and today," na hii inakagua uwezo wa modeli kuainisha kwa usahihi wakati maneno muhimu hayapo.

## 4.2.3 Usamplishaji Ongezi

Usamplishaji ongezi ni jinsi tunavyoshughulikia ukosefu wa usawa wa kategoria pamoja na kuhamasisha utambuzi wa hisia za pamoja kwa kuunda sampuli mpya kutoka kwa zilizopo. Lebo ya sampuli zinazozalishwa imewekwa kama muungano wa seti asili za hisia zilizopo. Kwa mfano, mchanganyiko wa "This news makes me surprised" (mshangao) na "What a wonderful day!" (furaha) huzalisha sentensi "This news makes me surprised. What a wonderful day!" ikiwa na lebo ya mchanganyiko ya mshangao + furaha. Mbinu hii inaboresha uwezo wa modeli kudhibiti hisia mchanganyiko kwa wakati mmoja.

## 4.2.4 Uingizaji wa Visawe Unaozingatia Hisia

Ili kukuza umuhimu wa hisia, tunatumia Msamiati wa Hisia wa NRC (Mohammad na Turney, 2013) kuingiza visawe mahususi vya hisia katika sentensi. Kwa sampuli iliyo na lebo ya hasira iliyo na neno "annoyed", tunaingiza maneno kama vile "furious" au "enraged" kutoka kwenye msamiati. Hii huboresha msongamano wa kihisia bila kupotosha hisia asilia, ikiimarisha ufahamu wa modeli wa msamiati mahususi wa kikoa.

## 4.2.5 Ubadilishaji wa Visawe

Mchakato wa kubadilisha visawe unaofanywa kwa Kiingereza unasaidiwa zaidi na WordNet (Miller, 1994) ikiruhusu ubadilishaji zaidi huku pia ikifungwa na ukaguzi wa uthabiti wa hisia kupitia Msamiati wa NRC. Fikiria, kwa mfano, "I felt ecstatic after the celebration." Maandishi haya yanabadilishwa kuwa "I felt elated after the celebration." Maana na ukali wa hisia zote huhifadhiwa. Mbinu kama hiyo inaweza tu kufanywa kwa Kiingereza kwa sababu ya upatikanaji mkubwa wa visawe vyenye tofauti ndogo ndani ya WordNet vinavyoruhusu ujumlishaji bila kupoteza usahihi katika lebo. Kwa kumalizia, mbinu hizi zinapanua korasi faafu ya mafunzo, zinakuza uthabiti dhidi ya tofauti za kisintaksia, na kunoa usikivu wa modeli kwa ishara za kihisia kati ya lugha—faida muhimu kwa usindikaji wa lugha yenye rasilimali chache.

## 4.3 Modeli

Mbinu yetu hutumia DeBERTa-v3, XLNet, na RoBERTa kwa kuchakata data ya Kiingereza. Kwa lugha zisizo za Kiingereza, tunakusanya mkusanyiko wa modeli za lugha nyingi: mBERT, mXLM-R (kwa lugha zote zisizo za Kiingereza), na AfroXLMR-large (Alabi et al., 2022b) (kwa lugha za Afrika). Uteuzi wa modeli ulipa kipaumbele uwezo wa kuchakata data mbalimbali za lugha na kutoa utendaji thabiti katika anuwai ya kazi za lugha.

## 4.3.1 DeBERTa

DeBERTa (He et al., 2021) (Decoding-enhanced BERT with Disentangled Attention) ni fursa ya modeli inayoboresha uenezaji wa BERT na RoBERTa. Zaidi ya hayo, hutumia mbinu ya kujifunza iliyotenganishwa ambapo nyongeza ya maudhui na nafasi hufanywa kivyake. Hivyo, DeBERTa ni bora kwa sababu imethibitisha kwa mafanikio kufafanua mwingiliano kati ya nafasi na maudhui ya vipashio msingi katika kazi kadhaa za NLP.

## 4.3.2 RoBERTa

RoBERTa (Robustly Optimized BERT Approach) huboresha usanifu wa BERT kwa kufunza kwa upana zaidi kwenye seti ya data kubwa zaidi na kuondoa mbinu ya utabiri wa sentensi inayofuata, ikizingatia pekee kazi za uundaji modeli za lugha thabiti zaidi. Modeli hii imethibitika kuwa na ufanisi kutokana na mbinu yake ya mafunzo iliyoboreshwa na korasi kubwa zaidi ya mafunzo.

## 4.3.3 XLNet

XLNet (Yang et al., 2020) inaingiza kanuni za Transformer-XL katika mbinu ya jumla ya mafunzo ya awali yanayotabiri kwa mfuatano. Inashinda BERT kwa kujifunza kwenye mipangilio yote inayowezekana ya maneno ya mfuatano wa pembejeo, hivyo kunasa muktadha mpana na kuelewa tegemezi zilizopanuliwa katika maandishi.

## 4.3.4 Modeli za Lugha Nyingi

Kwa kazi zinazohusisha lugha nyingine isipokuwa Kiingereza, tunatumia nguvu ya modeli za lugha nyingi:

mBERT (Pires et al., 2019) (BERT ya lugha nyingi) imefunzwa awali kwenye korasi kubwa inayojumuisha maandishi kutoka lugha 104, jambo linalosaidia uwezo wake wa kuelewa na kuchakata lugha nyingi kwa ufanisi.

mXLM-R (XLM-RoBERTa) inapanua uwezo wa modeli za XLM kwa kufunza kwenye seti ya data ya lugha nyingi iliyo pana zaidi, ikiboresha zaidi ufanisi wake katika mazingira ya kati ya lugha.

AfroXLMR-large iliundwa kwa kurekebisha modeli ya XLM-R-large kwa MLM kwenye lugha 17 za Afrika (Kiafrikana, Kiamhara, Kihausa, Kiigbo, Kimalagasi, Chichewa, Kioromo, Nigerian-Pidgin, Kinyarwanda, Kirundi, Shona, Kisomali, Sesotho, Kiswahili, isiXhosa, Kiyoruba, na isiZulu) ikifunika familia kuu za lugha za Afrika na lugha 3 zenye rasilimali nyingi (Kiarabu, Kifaransa, na Kiingereza).

Modeli hizi ni muhimu katika kuhakikisha kuwa suluhisho zetu za NLP si tu zina ufanisi bali pia zinatumika kwa wote katika mazingira tofauti ya lugha.

## 4.4 Modeli ya Pamoja

Tunafanya majaribio kwa kutumia mbinu mbili za pamoja:

Upigaji Kura Laini: Hukokotoa wastani wa uwezekano wa utabiri kutoka kwa kila modeli sehemu na kuchagua lebo yenye uwezekano wa juu zaidi wa wastani kama matokeo ya mwisho.

Upigaji Kura Mgumu: Huchagua lebo iliyotabiriwa mara nyingi zaidi na modeli sehemu kama matokeo ya mwisho, kwa kutumia kanuni ya kura ya wengi.

Tunatumia Upigaji Kura Mgumu kwa Kiingereza na lugha za Afrika na Upigaji Kura Laini kwa lugha nyingine zote kwa sababu Upigaji Kura Mgumu unahitaji angalau modeli tatu.

## 4.5 Uboreshaji wa Kizingiti

Logiti za matokeo za modeli hubadilishwa kuwa uwezekano kwa kutumia kitendakazi cha sigmoid. Tunarekebisha kizingiti t kwa ajili ya uainishaji:

1. Pitia thamani za kizingiti zinazoweza kutokea kutoka 0.40 hadi 0.60.

2. Kokotoa hasara ya Binary Cross-Entropy kwa kila kizingiti kwenye seti ya uthibitishaji.

3. Chagua kizingiti t kinachopunguza hasara, na kuboresha usahihi wa utabiri wa modeli.

Mbinu hii inaruhusu uboreshaji wa modeli ili kufikia utendaji bora katika seti mbalimbali za data za lugha na kazi.

## 5 Mpangilio wa Majaribio

Data na Uchakataji wa Awali: Katika majaribio yetu, tunatumia seti ya data ya mafunzo iliyotolewa na waandaaji. Tunachanganya data kwa mbegu nasibu isiyobadilika (42) na kuigawanya katika vikundi vidogo vya mafunzo na uthibitishaji kwa uwiano wa 80:20. Hii inahakikisha njia thabiti na inayoweza kurudiwa ya kutathmini utendaji wa modeli katika mchakato mzima wa uundaji.

Mipangilio ya Usanidi: Tulitekeleza modeli zetu kwa kutumia Trainer API kutoka maktaba ya Hugging Face (Wolf et al., 2020) kwa mipangilio ifuatayo ya vigezo vya juu:

Kiwango cha ujifunzaji: 2e-5

Kiboreshaji: AdamW chenye kipangaji cha kiwango cha ujifunzaji cha cosine

Idadi ya epoka: 20

Kusimamisha mapema: EarlyStoppingCallback chenye subira ya 3

## 6 Matokeo

Tunawasilisha matokeo yetu katika visehemu viwili. Kisehemu cha kwanza kinalinganisha matokeo pamoja na bila ya uongezaji, na cha pili kinalinganisha matokeo rasmi na Msingi wa SemEval.

## 6.1 Ulinganisho wa Matokeo ya Ujalizaji na ya Bila Ujalizaji

Ulinganisho wa matokeo ya jumla yaliyoongezwa na yasiyoongezwa umeonyeshwa katika Jedwali 1 (kwa matokeo ya kina katika kila lugha, tazama kiambatisho A). Matokeo yaliyoongezwa yanapata Alama-F1 bora katika lugha 21 kati ya 28, na katika matokeo ya jumla, ikilinganishwa na matokeo yasiyoongezwa. Matokeo haya yanathibitisha kuwa uongezaji unasaidia kuongeza utendaji wa mfumo, hasa katika lugha zenye rasilimali chache.

Jedwali 1: Ulinganisho wa Matokeo ya Jumla Yaliyoongezwa na Yasiyoongezwa

p05-01.png

## 6.2 Ulinganisho wa Matokeo Rasmi na Msingi wa SemEval

Matokeo rasmi yameonyeshwa katika Jedwali 2. Mfumo wetu unapata matokeo bora kwa lugha zifuatazo: afr, amh, arq, chn, eng, hau, orm, som, sun, swe, tat, tir, vmw, na yor, ikilinganishwa na msingi wa SemEval. Kwa bahati mbaya, kwa lugha zilizobaki, utendaji wa mfumo wetu haukuwa mzuri vile. Tuligundua kuwa tofauti hii katika utendaji huenda inatokana na upatikanaji wa rasilimali. Kwa lugha zenye rasilimali chache, ujifunzaji wetu wa ujalizaji ulisaidia mfumo kuboresha utendaji, ukipita msingi, kwa kushangaza, tulipata alama ya juu zaidi na tukawa mshindi katika lugha ya Tigrinya, ikionyesha ufanisi wa mbinu yetu katika mazingira ya rasilimali chache. Hata hivyo, kwa lugha zenye rasilimali nyingi, ujifunzaji wetu wa ujalizaji haukuboresha utendaji kwa kiasi kikubwa, na utendaji wa modeli yetu haukuwa imara kama ule wa msingi. Kwa hiyo, matokeo yetu yalikuwa chini ya matokeo ya msingi.

Jedwali la 2: Utendaji wa mfumo wetu kwenye seti za majaribio za faragha

p05-02.png

## 7 Hitimisho

Utafiti huu unashughulikia utambuzi wa hisia zenye lebo nyingi katika lugha zenye rasilimali chache kwa kutumia mbinu mseto inayochanganya ujalizaji data unaolengwa (usawazishaji wa msamiati, upanuzi wa visawe) na vikundi vya modeli mahususi kwa lugha. Mfumo ulionyesha utendaji imara, ukizuia kwa ufanisi upendeleo wa data na kuzipita misingi kwa jumla. Ingawa ulifanikiwa, maboresho bado yanahitajika kwa lugha fulani. Kazi ya baadaye italenga kufanya majaribio na modeli za ziada na mbinu za ujalizaji ili kuimarisha utendaji zaidi.

## Shukrani

Utafiti huu uliungwa mkono na Mfuko wa Usaidizi wa Utafiti wa Kisayansi wa VNUHCM-Chuo Kikuu cha Teknolojia ya Habari.

## Marejeo

Jesujoba O. Alabi, David Ifeoluwa Adelani, Marius Mosbach, and Dietrich Klakow. 2022a. Adapting pre-trained language models to african languages via multilingual adaptive fine-tuning. Preprint, arXiv:2204.06487.

Jesujoba O. Alabi, David Ifeoluwa Adelani, Marius Mosbach, and Dietrich Klakow. 2022b. Adapting pre-trained language models to African languages via multilingual adaptive fine-tuning. In Proceedings of the 29th International Conference on Computational Linguistics, pages 4336–4349, Gyeongju, Republic of Korea. International Committee on Computational Linguistics.

Tadesse Destaw Belay, Israel Abebe Azime, Abinew Ali Ayele, Grigori Sidorov, Dietrich Klakow, Philip Slusallek, Olga Kolesnikova, and Seid Muhie Yimam. 2025. Evaluating the capabilities of large language models for multi-label emotion understanding. In Proceedings of the 31st International Conference on Computational Linguistics, pages 3523–3540, Abu Dhabi, UAE. Association for Computational Linguistics.

Alexis Conneau, Kartikay Khandelwal, Naman Goyal, Vishrav Chaudhary, Guillaume Wenzek, Francisco Guzmán, Edouard Grave, Myle Ott, Luke Zettlemoyer, and Veselin Stoyanov. 2020. Unsupervised cross-lingual representation learning at scale. In Proceedings of the 58th Annual Meeting of the Association for Computational Linguistics, pages 8440–8451, Online. Association for Computational Linguistics.

Pengcheng He, Xiaodong Liu, Jianfeng Gao, and Weizhu Chen. 2021. Deberta: Decoding-enhanced bert with disentangled attention. Preprint, arXiv:2006.03654.

George A. Miller. 1994. WordNet: A lexical database for English. In Human Language Technology: Proceedings of a Workshop held at Plainsboro, New Jersey, March 8-11, 1994.

Saif M. Mohammad and Peter D. Turney. 2013. Crowdsourcing a word-emotion association lexicon. Preprint, arXiv:1308.6297.

Shamsuddeen Hassan Muhammad, Nedjma Ousidhoum, Idris Abdulmumin, Jan Philip Wahle, Terry Ruas, Meriem Beloucif, Christine de Kock, Nirmal Surange, Daniela Teodorescu, Ibrahim Said Ahmad, David Ifeoluwa Adelani, Alham Fikri Aji, Felermino D. M. A. Ali, Ilseyar Alimova, Vladimir Araujo, Nikolay Babakov, Naomi Baes, Ana-Maria Bucur, Andiswa Bukula, Guanqun Cao, Rodrigo Tufino Cardenas, Rendi Chevi, Chiamaka Ijeoma Chukwuneke, Alexandra Ciobotaru, Daryna Dementieva, Murja Sani Gadanya, Robert Geislinger, Bela Gipp, Oumaima Hourrane, Oana Ignat, Falalu Ibrahim Lawan, Rooweither Mabuya, Rahmad Mahendra, Vukosi Marivate, Andrew Piper, Alexander Panchenko, Charles Henrique Porto Ferreira, Vitaly Protasov, Samuel Rutunda, Manish Shrivastava, Aura Cristina Udrea, Lilian Diana Awuor Wanzare, Sophie Wu, Florian Valentin Wunderlich, Hanif Muhammad Zhafran, Tianhui Zhang, Yi Zhou, and Saif M. Mohammad. 2025a. Brighter: Bridging the gap in human-annotated textual emotion recognition datasets for 28 languages. Preprint, arXiv:2502.11926.

Shamsuddeen Hassan Muhammad, Nedjma Ousidhoum, Idris Abdulmumin, Seid Muhie Yimam, Jan Philip Wahle, Terry Ruas, Meriem Beloucif, Christine De Kock, Tadesse Destaw Belay, Ibrahim Said Ahmad, Nirmal Surange, Daniela Teodorescu, David Ifeoluwa Adelani, Alham Fikri Aji, Felermino Ali, Vladimir Araujo, Abinew Ali Ayele, Oana Ignat, Alexander Panchenko, Yi Zhou, and Saif M. Mohammad. 2025b. SemEval task 11: Bridging the gap in text-based emotion detection. In Proceedings of the 19th International Workshop on Semantic Evaluation (SemEval-2025), Vienna, Austria. Association for Computational Linguistics.

Telmo Pires, Eva Schlinger, and Dan Garrette. 2019. How multilingual is multilingual BERT? In Proceedings of the 57th Annual Meeting of the Association for Computational Linguistics, pages 4996–5001, Florence, Italy. Association for Computational Linguistics.

Jason Wei and Kai Zou. 2019. EDA: Easy data augmentation techniques for boosting performance on text classification tasks. In Proceedings of the 2019 Conference on Empirical Methods in Natural Language Processing and the 9th International Joint Conference on Natural Language Processing (EMNLP-IJCNLP), pages 6382–6388, Hong Kong, China. Association for Computational Linguistics.

Thomas Wolf, Lysandre Debut, Victor Sanh, Julien Chaumond, Clement Delangue, Anthony Moi, Pierric Cistac, Tim Rault, Remi Louf, Morgan Funtowicz, Joe Davison, Sam Shleifer, Patrick von Platen, Clara Ma, Yacine Jernite, Julien Plu, Canwen Xu, Teven Le Scao, Sylvain Gugger, Mariama Drame, Quentin Lhoest, and Alexander Rush. 2020. Transformers: State-of-the-art natural language processing. In Proceedings of the 2020 Conference on Empirical Methods in Natural Language Processing: System Demonstrations, pages 38–45, Online. Association for Computational Linguistics.

Zhilin Yang, Zihang Dai, Yiming Yang, Jaime Carbonell, Ruslan Salakhutdinov, and Quoc V. Le. 2020. Xlnet: Generalized autoregressive pretraining for language understanding. Preprint, arXiv:1906.08237.

## Ulinganisho wa kina wa matokeo yaliyoongezwa na yasiyoongezwa

Katika utafiti wetu wa awali, tunachunguza utendaji wa mbinu zisizoongezwa na zilizoongezwa katika kila lugha. Ulinganisho wa kina wa matokeo yaliyoongezwa na yasiyoongezwa kwa kila lugha na matokeo ya jumla yameonyeshwa katika Jedwali 3.

Jedwali 3: Ulinganisho wa kina wa Matokeo yaliyoongezwa na yasiyoongezwa

p07-01.png
