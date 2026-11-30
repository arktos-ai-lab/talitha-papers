> Machine translation (sw) of "FFR V1.0: Fon-French Neural Machine Translation" by Bonaventure F. P. Dossou, Chris C. Emezue, https://arxiv.org/abs/2003.12111, licensed Creative Commons Attribution 4.0 International (https://creativecommons.org/licenses/by/4.0/). Translation by Ernst van Gassen (Arktos AI Lab), made with open models (fix-deepseek-v4-pro, glossary, madlad-7b, qwen3.6-27b); checked against the original by automated review, and sentences with errors were replaced by another open-model translation; not reviewed by a human; changes were made.

## FFR V1.0 : TAFSIRI YA MASHINE YA MTANDAO WA NYURONI YA KIFON HADI KIFARANSA

Bonaventure F. P. Dossou, Chris C. Emezue

**Taasisi**  
Bonaventure F. P. Dossou & Chris C. Emezue  
Department of Theories of Functions and Approximations  
Kazan (Volga) Federal University  
Kazan, Russian Federation  


## 1 UTANGULIZI

Afrika ina utofauti mkubwa wa lugha duniani (Bendor-Samuel, J., 2017). Kutokana na umuhimu wa lugha katika mawasiliano, na umuhimu wa mifano ya kuaminika, yenye nguvu na sahihi ya kutafsiri mashine katika mawasiliano ya kisasa ya kiutamaduni, kumekuwa na (na bado kuna) juhudi za kuunda mifano ya kutafsiri ya hali ya juu kwa lugha nyingi za Afrika. Hata hivyo, uhaba wa rasilimali, utata wa herufi na sauti za lugha za Kiafrika ni masuala makuu yanayokabili NLP ya Kiafrika leo. FFR ni hatua kubwa kuelekea kuunda kielelezo imara cha tafsiri kutoka Fon, lugha yenye rasilimali chache sana na lugha ya toni, hadi Kifaransa, kwa ajili ya utafiti na matumizi ya umma. Katika makala haya, tunaelezea mradi wetu wa majaribio: uundaji wa korasi kubwa inayokua kwa ajili ya tafsiri za Kifon-hadi-Kifaransa na kielelezo chetu cha FFR v1.0, kilichofunzwa kwenye seti hii ya data. Seti ya data na mfano zimefanywa zipo kwa umma.

## 2 motisha

Uteuzi wa lugha ya Fon kwa ajili ya mradi huu wa majaribio unaongozwa na ukweli kwamba sio tu Fon ni mojawapo ya lugha kuu zinazozungumzwa na wenyeji wa Jamhuri ya Benin, bali pia ni mali ya, na inashiriki ufanano wa kitoni na uchanganuzi na lugha za Kiniger-Kongo, ambazo ni kundi kubwa zaidi la lugha za Afrika linalojumuisha lugha zinazozungumzwa sana kama vile Igbo, Hausa, Yoruba na Kiswahili (Greenberg, 1948). Kifaransa kilichaguliwa kwa sababu ni lugha ya Ulaya inayozungumzwa rasmi na wakazi wa Fon na lugha zote mbili zina diacritics. Kwa hiyo, mfano wa tafsiri ya mashine ambao unafanikiwa kwa Fon-Kifaransa unaweza kufundishwa (kwa ujifunzaji hamishi) kwenye kundi lingine kubwa la lugha za Afrika za Kiniger-Kongo na lugha za Ulaya.

## 3 KAZI ZINAZOHUSIANA

Ni muhimu kutambua kwamba hatua ya kuhamasisha NLP ya Afrika imekuwa ikiendelea kwa muda mrefu, kwa kuanzishwa kwa mashirika na jamii za mtandaoni kama vile Deep Learning Indaba, BlackinAI, na yenye msukumo mkubwa kwa makala hii, Masakhane, jumuiya ya mtandaoni inayolenga kuunganisha na kukuza watafiti wa tafsiri ya mashine (MT) kwenye lugha za Afrika ambao wote wametoa michango yenye maana kwa MT kwenye baadhi ya lugha za Afrika. Kevin Degila, mwanajamii, alifanyia kazi mfano wa tafsiri ya Kiingereza–Kifon.

## 4 MRADI FFR V1.0

## 4.1 SETI YA DATA YA FFR

Tumeunda Seti ya Data ya FFR kama mradi wa kuunganisha korasi kubwa zinazoongezeka za sentensi safi za Kifon-Kifaransa kwa ajili ya tafsiri ya mashine, na miradi mingine inayohusiana na utafiti wa NLP. Kwa kuwa data ya mafunzo ni muhimu kwa utendaji wa juu wa mfumo wa ujifunzaji wa mashine, tunaamini kuwa tutasaidia utafiti wa siku zijazo unaoendelea kufanywa kwenye lugha ya Kifon, kwa kutolea data yetu kwa madhumuni ya utafiti. Vyanzo vikuu vya uundaji wa Seti ya Data ya FFR vilikuwa:

1. JW300 - http://opus.nlpl.eu/JW300.php (24.60% ya Seti ya Data ya FFR)

2. BeninLanguages - https://beninlangues.com/ (75.40% ya Seti ya Data ya FFR)

JW300 ni korasi sambamba ya lugha zaidi ya 300 yenye takriban sentensi sambamba elfu 100 kwa kila jozi ya lugha kwa wastani. BeninLanguages ina (kwa Kifaransa na Kifon) maneno ya msamiati, vishazi vifupi, sentensi ndogo, sentensi changamano, methali na mistari ya Biblia: Mwanzo 1 – Zaburi 79.

Uchambuzi wa jedwali ulioonyeshwa kwenye Jedwali 1 hapa chini hutumika kutoa wazo wa masafa ya urefu wa maneno kwa sentensi katika seti ya data ya FFR. Idadi ya juu ya maneno kwa sentensi za fon, max−fon, ni 109, wakati ile ya sentensi za kifaransa, max −fr, ni 111. Hii inaonyesha kuwa Seti ya Data ya FFR imeundwa hasa na sentensi fupi sana zinazojumuisha maneno 1-5, lakini kwa wakati huo huo, inajumuisha sentensi za wastani hadi ndefu, hivyo kufikia aina tofauti iliyokusudiwa ya seti ya data.

Jedwali 1: Uchambuzi wa sentensi katika seti ya data ya FFR

p02-01.png

Seti ya data ya FFR na nyaraka rasmi, zenye maelezo zaidi kuhusu seti ya data, ambayo hayakuweza kuelezewa hapa kwa sababu ya kikomo cha kurasa, zinapatikana katika https://github.com/bonaventuredossou/ffr-v1/tree/master/FFR-Dataset. Seti ya data ya FFR kwa sasa ina maneno na sentensi 117,029 zinazolingana kati ya Kifon na Kifaransa, ambazo tulizotumia kufunza mfumo wa FFR v1.0.

## 4.2 FFR V1.0 mfano

## 4.2.1 UCHAKATAJI WA AWALI WA DATA

Juhudi zetu za awali katika uchanganuzi wa awali wa sentensi za Fon, ambazo zilionyesha kuwa diacritics tofauti kwenye maneno yaleyale ziliathiri maana zake kama inavyoonyeshwa katika sentensi #2 na #3 za Jedwali 4, ilifanya iwe muhimu pia kubuni mkakati wetu wenyewe wa usimbaji wa diacritics za lugha za Fon kwa njia hii: tulisimba maneno na diacritics zake tofauti, badala ya chaguo-msingi, ambacho kiliondoa diacritics zote.

Jedwali 2: Idadi ya sampuli (sentensi) za mafunzo ya FFR

p02-02.png

## 4.2.2 MUUNDO WA MFANO

Kwa muhtasari, mfano wa FFR unategemea mpangilio wa encoder-decoder (Brownlee, 2017; Tensorflow, 2020). Encoder na dekoda zetu zimeundwa kwa tabaka za kurudia za vitengo vilivyofungwa na kurekebishwa (GRUs) zenye vipimo 128, pamoja na tabaka ya upachikaji wa maneno yenye kipimo cha 512. Encoder hubadilisha sentensi ya chanzo kuwa vekta ya muktadha yenye urefu usiobadilika, na decoder hujifunza kutafsiri pato kutoka kwenye vekta iliyosimbwa kwa kuongeza uwezekano wa tafsiri sahihi ikipewa sentensi ya chanzo. Pia tulitumia mfano wa uangalifu wa vipimo 30 (Sutskever, Ilya et al., 2014; Bahdanau et al., 2015; Lamba, 2020) ili kusaidia mfano kujifunza maneno gani ya kuzingatia na kufanya tafsiri sahihi kulingana na muktadha. Msimbo wa modeli hiyo umetolewa kwa njia ya chanzo huria kwenye GitHub.

## 4.2.3 MATOKEO YA AWALI NA UGUNDUZI

Jedwali 3: Alama za jumla za BLEU na GLUE kwenye sampuli za majaribio za FFR v1.0

p03-01.png

Tulifunza mfano kwa kutumia na bila kutumia usimbaji wa diacritics. Kama inavyoonekana kwenye Jedwali 3, usimbaji wetu wa diacritical uliboresha sana utendaji wa mfano wa FFR kwa vipimo vyote vya BLEU na GLUE (urekebishaji wa kipimo cha BLEU uliotangazwa na Google). Hii inaonyesha kweli jinsi muhimu diacritics zinavyokuwa katika muundo na maana ya lugha zetu za Afrika na kwa hiyo hitaji la kujenga mifano inayoweza kufafanua vizuri sana.

Jedwali 4: Utabiri na alama za sentensi

p03-02.png

Jedwali 4 linaonyesha tafsiri zenye kuvutia kutoka kwa kielelezo cha FFR, zikionyesha ugumu wa kutabiri maneno ya Fon ambayo hubeba maana tofauti kwa lafudhi tofauti. Ingawa mfumo wetu ulitabiri vizuri kwa #0 na #1, ulipoteza maana kwa #2 na #3.

CMS (ufanano wa muktadha-maana): Tuligundua kuwa mfumo wa FFR v1.0 ulikuwa na uwezo wa kutoa utabiri ambao, ingawa tofauti na lengo, ulikuwa na muktadha unaofanana na lengo, kama inavyoonekana katika sentensi #4. Hii ilituongoza kukuza kipimo cha CMS: tulituma sentensi za chanzo na za lengo kwa watu watano wenye asili ya Kifoni-Kifaransa, na kutaka alama kutoka 0 hadi 1 kuhusu jinsi utabiri ulivyo na maana ya muktadha inayofanana na sentensi za chanzo na sentensi za lengo. Kisha tulichukua wastani wa maoni yao kama alama ya CMS kwa kila moja ya utabiri wa mfumo kama ilivyotolewa katika sentensi #4 katika Jedwali 4.

Tuligundua pia kuwa kulikuwa na hali, kwa mfano sentensi #5, ambapo lengo lilikuwa na makosa, lakini mfano ulikuwa na uwezo wa kutabiri tafsiri sahihi.

Ingawa kipimo cha CMS ni cha msingi kwa sasa, tunaamini kuna uwezekano wa kuichunguza zaidi: inaweza kutoa mwanga zaidi juu ya kupima utendaji wa mfumo wa tafsiri kwa lugha za Afrika zenye sauti za toni, pamoja na utendaji wa tafsiri ya maneno yasiyo katika kamusi.

Mfumo wa FFR ni mradi wa majaribio, na kuna nafasi ya kuchunguzwa zaidi kupitia kurekebisha miundo tofauti, mifumo ya kujifunza, na ujifunzaji hamishi kwa Mfumo wa FFR toleo 2.0.

## MAREJEO

Bahdanau, D., Cho, K. and Bengio, Y. Neural machine translation by jointly learning to align and translate In Proc. of ICLR, 2015.

Bendor-Samuel, J. Art and Life in Africa Project - Niger-Congo Languages. Britannica. 2017.

Brownlee, Jason. Deep Learning for Natural Language Processing. Machine Learning Mastery, 2017.

Greenberg, J. The Classification of African Languages American Anthropologist, 1948, pp. 24.

Lamba, H. Intuitive Understanding of Attention Mechanism in Deep Learning. Medium, 9 May 2019. Date Accessed: January 20th, 2020.

Sutskever, Ilya, Vinyals, Oriol and Le, Quoc V. Sequence to Sequence Learning with Neural Networks Advances in Neural Information Processing Systems 27 Curran Associates, Inc., 2014.

Tensorflow Core. Neural machine translation with attention. Date accessed: January 26th, 2020.
