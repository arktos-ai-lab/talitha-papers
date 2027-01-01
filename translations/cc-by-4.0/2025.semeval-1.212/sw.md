> Machine translation (sw) of "CIC-IPN at SemEval-2025 Task 11: Transformer-Based Approach to Multi-Class Emotion Detection" by Tolulope Abiola, Olumide Ebenezer Ojo, Grigori Sidorov, Olga Kolesnikova, Hiram Calvo, https://aclanthology.org/2025.semeval-1.212/, licensed Creative Commons Attribution 4.0 International (https://creativecommons.org/licenses/by/4.0/). Translation by Ernst van Gassen (Arktos AI Lab), made with open models (fix-deepseek-v4-pro, fix-mistral-small3.2-24b, fix-qwen3.6-27b, glossary, madlad-7b, rescue-deepseek-v4-pro-bank); checked against the original by automated review, and sentences with errors were replaced by another open-model translation; not reviewed by a human; changes were made.

## CIC-IPN katika SemEval-2025 Kazi 11: Mbinu Inayotegemea Transformer kwa Utambuzi wa Hisia za Aina Nyingi

Tolulope Abiola, Olumide Ebenezer Ojo, Grigori Sidorov, Olga Kolesnikova, Hiram Calvo

**Taasisi**  
Abiola O.J.2, Abiola T.O.1, Ojo O.E.1, Kolesnikova O.1, Sidorov G.1, H. Calvo1,  
1Instituto Politécnico Nacional, Centro de Investigación en Computación, CDMX, Mexico.  
2Federal University Oye-Ekiti, Ekiti, Nigeria.  
Correspondence: 

## Muhtasari

Makala hii inawasilisha mbinu ya hatua nyingi kwa uainishaji wa hisia za lebo nyingi kama makala yetu ya maelezo ya mfumo kwa warsha ya SEMEVAL-2025 Kazi A kwa kutumia modeli za ujifunzaji wa mashine na kujifunza kwa kina. Tunajaribu mbinu yetu kwenye seti za data za Kiingereza, Kihispania, na Kiyoruba zenye rasilimali chache, huku kila seti ya data ikiwa na lebo za makundi matano ya hisia: hasira, hofu, furaha, huzuni, na mshangao. Uchakataji wetu wa awali unahusisha usafishaji wa maandishi na uchimbaji wa sifa kwa kutumia bigramu na TF-IDF. Tunatumia regresheni ya logistiki kwa uainishaji wa msingi na kuboresha modeli za Transformer, kama vile BERT na XLM-RoBERTa, kwa utendaji ulioboreshwa. Modeli zilizotokana na Transformer zilifanya vizuri zaidi kuliko modeli ya regresheni ya logistiki, zikipata alama za micro-F1 za 0.7061, 0.7321, na 0.2825 kwa Kiingereza, Kihispania, na Kiyoruba, mtawalia. Hasa, modeli yetu ya Kiyoruba iliyoboreshwa ilifanya vizuri zaidi kuliko modeli ya msingi ya waandaaji wa kazi kwa alama ya micro-F1 ya 0.092, ikionyesha ufanisi wa modeli za Transformer katika kushughulikia kazi za uainishaji wa hisia katika lugha mbalimbali.

## 1 Utangulizi

Hisia zina jukumu muhimu katika mawasiliano ya binadamu, zikitengeneza mwingiliano wetu, maamuzi, na ustawi wa kisaikolojia. Kulingana na Kamusi ya Oxford ya Kiingereza, hisia hufafanuliwa kama "hisia kali inayotokana na mazingira, hali ya moyo, au mahusiano ya mtu na wengine." Katika mwingiliano wa kijamii, hisia hutumika mara kwa mara na huwasaidia watu binafsi kuabiri mahusiano tata na kuelewa mazingira yao Hwang na Matsumoto, 2016. Katika maandishi, hisia zinaweza kuwasilishwa kwa uwazi au kwa njia isiyo ya moja kwa moja kupitia mifumo ya kiisimu, hivyo kuwaruhusu waandishi kuwasilisha hali zao za kiakili. Kwa hiyo, uainishaji wa hisia—kutambua na kuweka lebo kwenye hisia zilizomo katika maandishi—umekuwa eneo muhimu la utafiti katika Uchakataji wa Lugha Asilia (NLP), likiwa na matumizi katika nyanja mbalimbali kama vile masoko, huduma za afya, na elimu.

Wakati uchambuzi wa hisia unalenga kubainisha toni ya jumla ya kihisia (chanya, hasi, au isiyoegemea upande wowote) ya maandishi, uainishaji wa hisia unakwenda hatua moja mbele kwa kutambua hisia mahususi kama vile hasira, furaha, hofu, au huzuni. Kazi hii ni changamoto hasa wakati hisia nyingi zinapokuwepo kwa wakati mmoja katika maandishi moja, tatizo linalojulikana kama uainishaji wa hisia wa lebo nyingi. Tofauti na uainishaji wa hisia wa jadi wa lebo moja, ambapo lebo moja tu ya hisia inahusishwa na kauli fulani, uainishaji wa lebo nyingi huweka lebo nyingi za hisia kwenye maandishi, ikionyesha asili tata ya usemi wa hisia za binadamu.

Uainishaji wa hisia wa lebo nyingi unakabiliwa na changamoto nyingi, hasa katika ulimwengu wa mitandao ya kijamii, ambapo lugha hubadilika kwa kasi na muktadha mara nyingi huwa na utata. Kutibu matatizo hayo, watafiti wamegeukia modeli za kujifunza kwa kina, hasa Mitandao ya Neva ya Kurudia (RNNs), mitandao ya Kumbukumbu ya Muda Mfupi Mrefu (LSTM), na mbinu za umakini, ambazo zimeonyesha matokeo ya kuahidi katika miaka ya hivi karibuni. Modeli hizi zinaweza kunasa maonyesho ya hisia yenye utata kwa kujifunza kutoka kwa seti kubwa za data, kama vile SemEval-2018 Task-1 na Blog Emotion Corpus, ambazo zina ufafanuzi wa hisia kwa aina mbalimbali za maandishi ya mitandao ya kijamii.

Hata hivyo, licha ya maendeleo katika kujifunza kwa kina, modeli zilizopo bado zinakabiliwa na vikwazo katika kunasa wigo kamili wa utata wa hisia katika kazi za uainishaji wenye lebo nyingi. Aidha, mbinu za jadi za ujifunzaji wa mashine mara nyingi hukumbwa na changamoto za uhandisi wa sifa, na kuzifanya zisiweze kubadilika kwa urahisi kwa lugha inayobadilika kwa kasi inayotumika kwenye majukwaa kama Twitter. Kwa kuzingatia changamoto hizi, makala hii inachunguza mbinu za Transformer za utambuzi wa hisia wenye lebo nyingi kwa kutumia kuhamisha mafunzo na mifumo ya umakini mwingi. Kwa kuboresha modeli zilizofunzwa awali kama vile BERT na XLMRoBERTa, pamoja na kujumuisha uhandisi wa sifa ili kunasa sifa mahususi za hisia, tunalenga kuimarisha usahihi na uthabiti wa mifumo ya uainishaji wa hisia.

Katika sehemu zinazofuata, kwanza tunakagua kazi zinazohusiana kuhusu uainishaji wa hisia, hasa katika miktadha ya lebo nyingi. Kisha, tunaelezea mbinu yetu, ambayo inajumuisha uchakataji wa awali wa data, usanifu wa modeli, na mpangilio wa majaribio. Hatimaye, tunawasilisha matokeo yetu ya majaribio, yakionyesha ufanisi wa mbinu yetu katika kazi za uainishaji wa hisia za Kiingereza, Kihispania na Kiyoruba.

## 2 Fasihi ya hivi karibuni

Ugunduzi na uainishaji wa maandishi umechukua aina kadhaa na kupata usikivu wa watafiti katika miaka michache iliyopita katika NLP, kwa matumizi ya viainishaji na modeli tofauti, pia modeli sahihi zaidi zinatengenezwa na watafiti, zikifanya majukumu muhimu katika mfululizo wa majaribio ambayo yamefanywa katika kazi za hivi karibuni Abiola et al., 2025b; Kolesnikova and Gelbukh, 2020; Ojo et al., 2024; Adebanji et al., 2022; Abiola et al., 2025a. Mbinu mbalimbali za jadi za ML Ojo et al., 2021, 2020; Sidorov et al., 2013 na modeli za DL Aroyehun and Gelbukh, 2018; Ashraf et al., 2020; Han et al., 2021; Hoang et al., 2022; Poria et al., 2015; Muhammad et al., 2025a zimetumika katika miaka michache iliyopita kwa utabiri wa maandishi kwenye maeneo mbalimbali.

Kazi nyingi za awali kuhusu ugunduzi wa hisia zimejikita kwenye mitandao ya neva ya kina kama vile Mitandao ya Neva ya Kukunja (CNNs) na Mitandao ya Neva ya Kurudia (RNNs) kama mitandao ya Kumbukumbu ya Muda Mfupi Mrefu (LSTM). Hata hivyo, modeli hizi hazijatumia mbinu nyingi za umakini au mitandao inayotegemea Transformer kama vile XLNet, DistilBERT, na RoBERTa kwa uainishaji wa hisia wa lebo nyingi. Ameer et al., 2023 walipendekeza mbinu nyingi za umakini ili kufichua mchango wa kila neno kwa kila hisia, jambo ambalo halikuwa limechunguzwa hapo awali. Modeli yao ya RoBERTa-Multi-Attention (RoBERTa-MA) ilifikia usahihi wa 62.4%, ikizidi usahihi wa hali ya juu wa awali wa 58.8% kwenye seti ya data ya SemEval-2018 Task-1C. Vivyo hivyo, modeli yao ya XLNet-MA ilifikia usahihi wa 45.6% kwenye seti ya data ya Ren-CECps kwa Kichina, ikionyesha ufanisi wa modeli zenye msingi wa Transformer katika uainishaji wa hisia wenye lebo nyingi.

Shahiki na wenzake, 2024 walifanya uchanganuzi wa kisaikolojia na kihisia wa mijadala ya sarafu za kidijitali kwenye mitandao ya kijamii, wakilenga mali tisa kuu za kidijitali, zikiwemo Bitcoin, Ethereum, na Dogecoin. Kwa kutumia mbinu za hali ya juu za uchanganuzi wa maandishi, utafiti ulichunguza mifumo ya kiisimu na maonyesho ya hisia katika jamii mbalimbali za sarafu za kidijitali. Waandishi pia walichanganua kutajwa kwa pamoja miongoni mwa sarafu za kidijitali ili kuelewa uhusiano wao. Seti ya data ya twiti 832,559 ilikusanywa na kusafishwa hadi 115,899 kwa uchanganuzi, ikitoa maarifa kuhusu mazungumzo tofauti yanayozunguka kila sarafu na mwelekeo wa kihisia unaounda mijadala ya sarafu za kidijitali mtandaoni.

Utambuzi wa hisia za usemi (SER) una jukumu muhimu katika kuimarisha mwingiliano wa binadamu na kompyuta (HCI) kwa kuwezesha mashine kuelewa hisia za binadamu kutoka kwa ishara za akustika. Hata hivyo, ukosefu wa seti za data za kiwango kikubwa unabaki kuwa changamoto kubwa katika uwanja huu. BanSpEmo: Seti ya Data ya Sauti ya Kibangla kwa Utambuzi wa Hisia za Usemi na Tathmini Yake ya Msingi Kusal et al., 2025 inashughulikia suala hili kwa kuanzisha BANSpEmo, seti ya data ya hisia za usemi wa Kibangla inayojumuisha rekodi 792 kutoka kwa wazungumzaji asilia 22, ikishughulikia hisia sita: karaha, furaha, hasira, huzuni, mshangao, na hofu. Utafiti unatathmini modeli za msingi, zikiwemo support vector machine (SVM), logistic regression (LR), na multinomial Naïve Bayes, na kubaini kuwa SVM inapata usahihi wa juu zaidi wa 87.18%. Zikichochewa na kazi hii, modeli zenye msingi wa transformer zinatoa mbinu ya hali ya juu kwa SER kwa kutumia uwakilishi wa kina wa kimuktadha kwa ajili ya utambuzi bora wa hisia za madaraja mengi katika lugha mbalimbali. Utafiti huu unajenga juu ya seti kama hizo za data ili kuimarisha uainishaji wa hisia kati ya lugha kwa kutumia usanifu wa transformer.

Utambuzi wa hisia katika mawasiliano ya mtandaoni umefanyiwa utafiti kwa kina, lakini mbinu nyingi huzingatia tu viashiria vya kimaandishi, na kupuuza nafasi ya emoji katika kuwasilisha hisia. Multimodal Text-Emoji Fusion Using Deep Neural Networks for Text-Based Emotion Detection in Online Communication Kusal et al., 2025 inaangazia umuhimu wa kujumuisha uchanganuzi wa emoji ili kuboresha ufasiri wa hisia, hasa katika hali ambapo maandishi pekee huenda yasikamata kikamilifu dhamira ya kihisia. Utafiti unapendekeza mfumo mseto wa kujifunza kwa kina unaozingatia emoji ambao unatumia mitandao ya neva ya kikonvolisheni na ya kurudia kwa utambuzi wa hisia wa aina nyingi. Zikichochewa na hili, modeli zenye msingi wa transformer zinatoa mbinu yenye kuahidi kwa utambuzi wa hisia za madaraja mengi kati ya lugha, kwani zinaweza kunasa mahusiano ya kina ya kimuktadha katika data ya aina nyingi. Utafiti huu unajenga juu ya maarifa hayo kwa kuunganisha usanifu wa transformer kwa uainishaji bora wa hisia katika mazingira mbalimbali ya kilugha.

## 3 Mbinu

Mbinu yetu inahusisha mkabala wa hatua nyingi wa uchakataji wa awali wa maandishi, uchimbaji wa sifa, na uainishaji wa hisia zenye lebo nyingi kwa kutumia modeli za ujifunzaji wa mashine na kujifunza kwa kina. Majaribio yalifanywa kwenye seti za data za Kiingereza na Kihispania ili kujaribu mbinu yetu katika lugha tofauti, ikiwemo lugha yenye rasilimali chache ya Kiyoruba.

## 3.1 Uchakataji wa Awali wa Seti ya Data

Tulipakia seti zetu za data kwenye Pandas DataFrames kutoka faili tatu tofauti za seti za data za mafunzo, maendeleo (uthibitishaji), na majaribio kama zilivyotolewa na waandaaji wa kazi shirikishi Muhammad et al., 2025b. Seti za data zina sampuli za maandishi zilizo na lebo za kategoria tano za hisia: hasira, hofu, furaha, huzuni, na mshangao. Darasa 0 linaonyesha kutokuwepo kwa hisia kwa kila darasa, na darasa 1 linaonyesha hisia kwa kila darasa. Jedwali la 1, 2 na 3 linatoa mwanga kuhusu seti za data za Kiingereza, Kihispania na Kiyoruba, mtawalia.

Jedwali la 1: Usambazaji wa Lebo za Hisia za Namna Mbili katika Seti ya Data

p03-01.png

Jedwali la 2: Usambazaji wa Lebo za Hisia za Namna Mbili katika Seti ya Data ya Kihispania

p03-02.png

Uchakataji wetu wa awali ulihusisha uondoaji wa vibambo maalum, vipashio msingi visivyo maneno, nafasi nyeupe za ziada, na kugeuza maandishi kuwa herufi ndogo kwa misemo ya regex. Uondoaji wa stop words haukutumiwa mwanzoni, kwa sababu maneno fulani yanayoonyesha hisia yanaweza kuchujwa bila kukusudia. Usambazaji wa marudio ya hisia ulichambuliwa ili kuelewa ukosefu wa uwiano wa tabaka. Uchambuzi huu ulifanywa kwa kutumia Pandas.

Jedwali la 3: Usambazaji wa Lebo za Hisia za Namna Mbili katika Seti ya Data ya Kiyoruba

p03-03.png

## 3.2 Uongezaji wa Sifa za Bigramu

Ili kuimarisha uwakilishi wa maandishi, tulitoa bigramu za juu kwa kutumia moduli ya CountVectorizer kutoka sklearn. Mchakato wa uchimbaji wa bigramu ulihusisha kubadilisha maandishi kuwa modeli ya mfuko wa maneno yenye vipashio msingi vya bigramu, kisha tulihesabu marudio yao kwenye seti ya data na kuchagua bigramu zilizo na marudio ya juu zaidi. Bigramu hizi kisha ziliongezwa kwenye maandishi asilia, zikiboresha taarifa za muktadha huku zikihifadhi miundo ya mfuatano.

Tulitengeneza kitendakazi kisaidizi kilichopitia kila ingizo la maandishi na kuongeza vipashio msingi vya bigramu vilivyojitokeza kwenye sampuli, kuhusiana na marudio yake. Uhandisi wetu wa ziada wa sifa uliboresha uwezo wa modeli wa kunasa mifumo ya utokeaji-pamoja inayoashiria usemi wa hisia.

## 3.3 Uchimbaji wa Sifa za TF-IDF na Modeli ya Regresheni ya Logistiki

Tulibadilisha data ya maandishi iliyochakatwa awali kuwa sifa za namba kwa kutumia uvektaishaji wa Term Frequency-Inverse Document Frequency (TF-IDF) kupitia TfidfVectorizer kutoka Scikit-learn. Ubadilishaji huu ulisaidia kukadiria umuhimu wa maneno ukilinganisha na korasi nzima.

Mbinu yetu ya uainishaji wa lebo nyingi ilipitishwa kwa kutumia OneVsRestClassifier, ambayo hufunza viainishaji tofauti vya Regresheni ya Logistiki kwa kila lebo ya hisia. Modeli ilifunzwa kwa max_iter=1000 ili kuhakikisha utengemavu. Utabiri ulitathminiwa kwa kutumia vipimo vya ushabaha, kumbuko tambuzi, na alama ya F1 kutoka sklearn.metrics.

## 3.4 Uboreshaji wa Modeli za Transformer kwa Uainishaji wa Hisia

Zaidi ya ujifunzaji wa mashine wa kijadi, tulitekeleza mbinu ya kujifunza kwa kina kwa kutumia modeli msingi ya BERT (bert-base-uncased) kwa seti ya data ya Kiingereza na (xlm-roberta-base) kwa seti za data za Kiyoruba na Kihispania kutoka maktaba ya Hugging Face Transformers. Maandishi yaligawanywa katika vipashio msingi kwa kutumia BertTokenizer, huku maandishi marefu yakikatwa hadi upeo wa vipashio msingi 512.

Tulifanya uboreshaji wa modeli kwa uainishaji kwenye seti ya data huku aina ya tatizo ikiwekwa kuwa uainishaji wa lebo nyingi, kwa kutumia dhima ya kubaini kasoro ya cross-entropy ya binary (BCEWithLogitsLoss). Ukosefu wa usawa wa darasa ulipunguzwa kwa kutumia hasara iliyopimwa, iliyokokotolewa kulingana na uwiano wa matukio chanya na hasi kwa kila lebo ya hisia.

Seti ya data ilibadilishwa kuwa umbizo la Hugging Face Dataset na kugawanywa katika vipashio msingi kwa ajili ya upangaji bora wa vikundi. Mafunzo yalifanywa kwa kutumia API ya Hugging Face Trainer, kwa ukubwa wa kundi wa 16, epoka 20, na kupungua kwa uzito wa 0.01. Modeli ilitathminiwa kwa kuzingatia alama ya macro-F1 na kuboreshwa kwenye GPU ya RTX 3080 Nvidia 16GB.

## 3.5 Vipimo vya Tathmini na Uchambuzi wa Utendaji

Utendaji wa modeli ulipimwa kwa kutumia ushabaha, kumbuko tambuzi, na alama ya F1. Utabiri wa modeli ya BERT uligeuzwa kuwa uwezekano kwa kutumia chaguo la kukokotoa la sigmoidi lenye kizingiti cha ugawaji wa lebo.

## 4 Matokeo

## 4.1 Utendaji wa Regresheni ya Logistiki

Vipimo vya utendaji vya modeli ya regresheni ya logistiki kwenye seti ya data ya dev vinaonyesha alama ya micro F1 ya 0.50. Modeli ilipata alama nzuri ya F1 katika utambuzi wa hofu kwenye seti ya data ya Kiingereza kwa kuwa inachukua sehemu kubwa ya darasa la hisia lililopo kwenye seti ya data lakini ilitatizika na madarasa ya hisia ya wachache kutokana na kutokuwa na usawa wa data.

## 4.2 Utendaji wa Modeli ya BERT Iliyofanyiwa Fine-Tuning

Tulifanya utabiri wa mwisho wa seti ya majaribio kwenye modeli za Transformer kwa kuwa ilifanya vizuri zaidi kuliko modeli ya regresheni ya logistiki kwenye seti ya data ya maendeleo kwa lugha tatu tulizofanyia kazi. Kama upangaji wa alama bila kujua ulivyoombwa na waandaaji wa warsha, lebo zilizotabiriwa za modeli za Transformer zilihifadhiwa katika faili ya CSV, ambapo kila safu mlalo ilikuwa na kitambulisho na lebo za hisia za binary zilizotabiriwa. Uchakataji wa baada ulihakikisha hakuna thamani zilizokosekana, na lebo zilibadilishwa kuwa binary (0 au 1) ili kuendana na muundo wa seti ya data.

p04-01.png

Kielelezo 1: Matriki ya Mkanganyiko ya Utabiri wa Seti ya Data ya Kiingereza

Modeli ina alama ya micro-F1 ya 0.7061, 0.7321 na 0.2825 kwa seti za data za Kiingereza, Kihispania na Kiyoruba, mtawalia; modeli zetu za Kiingereza na Kihispania zilifanya vibaya kidogo kuliko modeli ya Msingi ya SEMEVAL ambayo ina alama ya micro-F1 ya 0.7083 na 0.7744 lakini modeli yetu ya Kiyoruba iliyofanyiwa fine-tuning ilifanya vizuri zaidi kuliko modeli ya msingi ambayo ina alama ya micro-F1 ya 0.0922. Uchambuzi wa matokeo ya utabiri wa modeli za Transformer kwenye seti ya data ya majaribio katika lugha hizi umeonyeshwa kwenye vielelezo 1 hadi 6.

Alama ya chini ya micro-F1 iliyozingatiwa kwa seti ya data ya Kiyoruba katika kazi ya utambuzi wa hisia za madarasa mengi inaweza kuhusishwa na changamoto kadhaa zinazohusiana na lugha zenye rasilimali chache. Kimsingi, upatikanaji mdogo wa data zoezi zilizofafanuliwa katika Kiyoruba huenda ulizuia uwezo wa modeli kujumlisha vizuri katika darasa tofauti za hisia. Zaidi ya hayo, mfichuo wa modeli za Transformer zilizofunzwa awali kwa Kiyoruba wakati wa mafunzo ya awali, husababisha uwakilishi dhaifu wa lugha. Tofauti za kitamaduni na kiisimu katika usemi wa hisia, ambazo mara nyingi hutegemea muktadha na ni za nahau katika Kiyoruba, pia huchangia ugumu wa kutambua hisia kwa usahihi. Mambo haya kwa pamoja huenda yalisababisha utendaji uliopungua wa modeli ikilinganishwa na Kiingereza na Kihispania.

## 5 Hitimisho

Jaribio lilionyesha ufanisi wa modeli za Transformer juu ya ujifunzaji wa mashine wa jadi kwa uainishaji wa hisia wenye lebo nyingi. Kuongezwa kwa vipengele vya bigram kuliboresha uwakilishi wa vipengele kwa regresheni ya logistiki na modeli ya kujifunza kwa kina iliyotumika kama tulivyogundua wakati wa hatua ya uundaji na seti ya data ya uundaji kwamba inaboresha matokeo ya kila modeli kati ya +3 hadi +10%, lakini kujifunza kwa kina kulitoa mbinu thabiti zaidi ya kunasa maana ya kimuktadha. Kazi ya baadaye itachunguza uainishaji wa hisia kati ya lugha na uboreshaji mahususi wa kikoa kwa utendaji ulioboreshwa.

p05-01.png

Kielelezo 2: ROC ya Utabiri wa Seti ya Data ya Kiingereza

p05-02.png

Kielelezo 3: Matriki ya Mkanganyiko ya Utabiri wa Seti ya Data ya Kihispania

p05-03.png

Kielelezo 4: ROC ya Utabiri wa Seti ya Data ya Kihispania

p05-04.png

Kielelezo 5: Matriki ya Mkanganyiko wa Utabiri wa Seti ya Data ya Yoruba

p05-05.png

Kielelezo 6: ROC ya Utabiri wa Seti ya Data ya Kiyoruba

## 6 Mapungufu

Licha ya matokeo yenye matumaini ya mbinu yetu ya uainishaji wa hisia za lugha nyingi, vikwazo kadhaa lazima vitambuliwe. Ukosefu wa usawa wa data, hasa katika lugha zenye rasilimali chache kama Kiyoruba, huathiri utendaji wa modeli, na kusababisha utabiri wenye upendeleo ambapo hisia zisizowakilishwa vya kutosha ni vigumu zaidi kugundua. Ingawa dhima za kubaini kasoro zenye uzani na mbinu za ujalizaji data zilitumika, changamoto katika kusawazisha mgawanyo wa madarasa zinaendelea kuwepo. Hatimaye, tofauti za kiisimu na kitamaduni kati ya Kiingereza, Kihispania, na Kiyoruba huathiri uwakilishaji wa hisia. Utafiti wa baadaye unapaswa kuchunguza mikakati ya urekebishaji kati ya lugha, ujalizaji data ulioboreshwa kwa lugha zenye rasilimali chache, na mifumo ya kuweka vizingiti inayobadilika ili kuimarisha utendaji wa uainishaji.

## Shukrani

Kazi hii ilifanywa kwa msaada wa sehemu kutoka Serikali ya Meksiko kupitia ruzuku A1-S-47854 ya CONACYT, Meksiko, ruzuku 20241816, 20241819, na 20240951 za Secretaría de Investigación y Posgrado ya Instituto Politécnico Nacional, Meksiko. Waandishi wanamshukuru CONACYT kwa rasilimali za kompyuta zilizoletwa kwao kupitia Plataforma de Aprendizaje Profundo para Tecnologías del Lenguaje ya Laboratorio de Supercómputo ya INAOE, Meksiko na wanatambua msaada wa Microsoft kupitia Tuzo ya Uzamivu ya Microsoft Amerika ya Kilatini.

## Marejeo

Tolulope O. Abiola, Tewodros A. Bizuneh, Oluwatobi J. Abiola, Temitope O. Oladepo, Olumide E. Ojo, Adebanji O. O., Grigori Sidorov, and Olga Kolesnikova. 2025a. Cic-nlp at genai detection task 1: Leveraging distilbert for detecting machine-generated text in english. In Proceedings of the 31st International Conference on Computational Linguistics (COLING), Abu Dhabi, UAE. Association for Computational Linguistics.

Tolulope O. Abiola, Tewodros A. Bizuneh, Fatima Uroosa, Nida Hafeez, Grigori Sidorov, Olga Kolesnikova, and Olumide E. Ojo. 2025b. Cic-nlp at genai detection task 1: Advancing multilingual machine-generated text detection. In Proceedings of the 31st International Conference on Computational Linguistics (COLING), Abu Dhabi, UAE. Association for Computational Linguistics.

Olaronke Oluwayemisi Adebanji, Irina Gelbukh, Hiram Calvo, and Olumide Ebenezer Ojo. 2022. Sequential models for sentiment analysis: A comparative study. In Advances in Computational Intelligence, 21st Mexican International Conference on Artificial Intelligence, MICAI 2022, Proceedings, Part II, Monterrey, Mexico. Springer.

Iqra Ameer, Necva Bölücü, Muhammad Hammad Fahim Siddiqui, Burcu Can, Grigori Sidorov, and Alexander Gelbukh. 2023. Multi-label emotion classification in texts using transfer learning. Expert Systems with Applications, 213:118534.

S.T. Aroyehun and A. Gelbukh. 2018. Aggression detection in social media: using deep neural networks, data augmentation, and pseudo labeling. In Proceedings of the First Workshop on Trolling, Aggression and Cyberbullying (TRAC-2018), pages 90–97, Santa Fe, New Mexico, USA. Association for Computational Linguistics.

N. Ashraf, R. Mustafa, G. Sidorov, and A.F. Gelbukh. 2020. Individual vs. group violent threats classification in online discussions. In Companion of The 2020 Web Conference, pages 629–633, Taipei, Taiwan.

W. Han, H. Chen, A. Gelbukh, A. Zadeh, L.P. Morency, and S. Poria. 2021. Bi-bimodal modality fusion for correlation-controlled multimodal sentiment analysis. In Proceedings of the 2021 International Conference on Multimodal Interaction, pages 6–15, New York, NY, USA. Association for Computing Machinery.

Thang Ta Hoang, Olumide Ebenezer Ojo, Olaronke Oluwayemisi Adebanji, Hiram Calvo, and Alexander Gelbukh. 2022. The combination of bert and data oversampling for answer type prediction. In Proceedings of the Central Europe Workshop, volume 3119.

H. C. Hwang and D. Matsumoto. 2016. Emotional expression. In C. Abell and J. Smith, editors, The Expression of Emotion: Philosophical, Psychological and Legal Perspectives, pages 137–156. Cambridge University Press, Cambridge.

O. Kolesnikova and A. Gelbukh. 2020. A study of lexical function detection with word2vec and supervised machine learning. J. Intell. Fuzzy Syst., 39.

Sheetal Kusal, Shruti Patil, and Ketan Kotecha. 2025. Multimodal text-emoji fusion using deep neural networks for text-based emotion detection in online communication. Journal of Big Data, 12.

Shamsuddeen Hassan Muhammad, Nedjma Ousidhoum, Idris Abdulmumin, Jan Philip Wahle, Terry Ruas, Meriem Beloucif, Christine de Kock, Nirmal Surange, Daniela Teodorescu, Ibrahim Said Ahmad, David Ifeoluwa Adelani, Alham Fikri Aji, Felermino D. M. A. Ali, Ilseyar Alimova, Vladimir Araujo, Nikolay Babakov, Naomi Baes, Ana-Maria Bucur, Andiswa Bukula, Guanqun Cao, Rodrigo Tufino Cardenas, Rendi Chevi, Chiamaka Ijeoma Chukwuneke, Alexandra Ciobotaru, Daryna Dementieva, Murja Sani Gadanya, Robert Geislinger, Bela Gipp, Oumaima Hourrane, Oana Ignat, Falalu Ibrahim Lawan, Rooweither Mabuya, Rahmad Mahendra, Vukosi Marivate, Andrew Piper, Alexander Panchenko, Charles Henrique Porto Ferreira, Vitaly Protasov, Samuel Rutunda, Manish Shrivastava, Aura Cristina Udrea, Lilian Diana Awuor Wanzare, Sophie Wu, Florian Valentin Wunderlich, Hanif Muhammad Zhafran, Tianhui Zhang, Yi Zhou, and Saif M. Mohammad. 2025a. Brighter: Bridging the gap in human-annotated textual emotion recognition datasets for 28 languages. Preprint, arXiv:2502.11926.

Shamsuddeen Hassan Muhammad, Nedjma Ousidhoum, Idris Abdulmumin, Seid Muhie Yimam, Jan Philip Wahle, Terry Ruas, Meriem Beloucif, Christine De Kock, Tadesse Destaw Belay, Ibrahim Said Ahmad, Nirmal Surange, Daniela Teodorescu, David Ifeoluwa Adelani, Alham Fikri Aji, Felermino Ali, Vladimir Araujo, Abinew Ali Ayele, Oana Ignat, Alexander Panchenko, Yi Zhou, and Saif M. Mohammad. 2025b. SemEval task 11: Bridging the gap in text-based emotion detection. In Proceedings of the 19th International Workshop on Semantic Evaluation (SemEval-2025), Vienna, Austria. Association for Computational Linguistics.

OE Ojo, A Gelbukh, H Calvo, and OO Adebanji. 2021. Performance study of n-grams in the analysis of sentiments. Journal of the Nigerian Society of Physical Sciences, pages 477–483.

O.E. Ojo, A. Gelbukh, H. Calvo, O.O. Adebanji, and G. Sidorov. 2020. Sentiment detection in economics texts. In Advances in Computational Intelligence: 19th Mexican International Conference on Artificial Intelligence, MICAI 2020, Mexico City, Mexico, 12–17 October 2020, Proceedings, Part II, pages 271–281, Berlin, Heidelberg. Springer-Verlag.

Olumide E Ojo, Olaronke O Adebanji, Hiram Calvo, Alexander Gelbukh, Anna Feldman, and Ofir Ben Shoham. 2024. Doctor or ai? efficient neural network for response classification in health consultations. IEEE Access.

S. Poria, E. Cambria, and A. Gelbukh. 2015. Deep convolutional neural network textual features and multiple kernel learning for utterance-level multimodal sentiment analysis. In EMNLP.

Tash Shahiki and et al. 2024. Psycholinguistic and emotional analysis of cryptocurrency discussions on social media: Focusing on nine major digital assets. Journal of Computational Linguistics and Social Media, 14:2703.

G. Sidorov et al. 2013. Empirical study of machine learning based approach for opinion mining in tweets. In MICAI 2012. LNCS (LNAI), volume 7629, pages 1–14, Heidelberg. Springer.
