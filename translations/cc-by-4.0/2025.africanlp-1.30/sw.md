> Machine translation (sw) of "Swahili News Classification: Performance, Challenges, and Explainability Across ML, DL, and Transformers" by Manas Pandya, Avinash Kumar Sharma, Arpit Shukla, https://aclanthology.org/2025.africanlp-1.30/, licensed Creative Commons Attribution 4.0 International (https://creativecommons.org/licenses/by/4.0/). Translation by Ernst van Gassen (Arktos AI Lab), made with open models (fix-deepseek-v4-pro, fix-qwen3.5-397b, glossary, madlad-7b, opus-mt, qwen3.6-27b); checked against the original by automated review, and sentences with errors were replaced by another open-model translation; not reviewed by a human; changes were made.

## Uainishaji wa Habari wa Kiswahili: Utendaji, Magumu, na Ufafanuzi Kwenye ML, DL, na Wageuzaji

Manas Pandya, Avinash Kumar Sharma, Arpit Shukla

**Taasisi**  
Manas Pandya, Avinash Kumar Sharma, Arpit Shukla  
  
Indian Institute of Technology Madras, Zanzibar Campus

## Muhtasari

Katika makala hii, tunapendekeza mfumo kamili wa uainishaji wa makala za habari za Kiswahili kwa kutumia mchanganyiko wa mbinu za kiasili za kujifunza kwa mashine, mitandao ya neva ya kina, na mifano inayotegemea transformer. Kwa kusawazisha seti mbili tofauti za data zilizotokana na Harvard Dataverse na Kaggle, njia yetu inashughulikia changamoto za asili za data isiyo sawa katika lugha zenye rasilimali chache. Majaribio yetu yanaonyesha ufanisi wa mbinu iliyopendekezwa na kuweka msingi kwa maendeleo zaidi katika usindikaji wa lugha asilia ya Kiswahili.

## 1 Utangulizi

Ukuaji wa haraka wa majukwaa ya habari za kidijitali umeongeza haja ya mifumo ya kiotomatiki ya uainishaji wa maandishi. Ingawa maendeleo makubwa yamefikiwa katika usindikaji wa lugha asilia (NLP) kwa lugha zenye rasilimali nyingi, lugha zenye rasilimali chache kama Kiswahili bado hazijawakilishwa kwa kiasi kikubwa. Lugha ya Kiswahili, inayozungumzwa na mamilioni ya watu kote Afrika Mashariki, ni muhimu kwa kusambaza habari; hata hivyo, uhaba wa seti za data zilizo na usawa na zilizo na maelezo unaleta changamoto kubwa kwa kuendeleza mifano imara ya NLP.

Utafiti huu unashughulikia changamoto hizi kwa kutumia seti mbili maarufu za data za habari za Kiswahili - moja kutoka Harvard Dataverse na nyingine kutoka Kaggle. Kwa kutumia mbinu za hali ya juu za kusawazisha data, tunapunguza ukosefu wa uwiano wa kategoria na kuongeza uaminifu wa mifano yetu. Zaidi ya hayo, tunachunguza seti mbalimbali za mbinu za uainishaji, kuanzia algoriti za kitamaduni za kujifunza kwa mashine hadi mitandao ya neva ya kina na miundo inayotegemea transformer. Ili kukuza uwazi na imani katika maamuzi ya kiotomatiki, zana za ufafanuzi kama vile LIME na SHAP zinapendekezwa kama njia zinazoahidi kwa kazi ya baadaye, ili kuangazia utendaji wa ndani wa viainishi hivi.

## 2 Kazi Zinazohusiana

Uainishaji wa maandishi kwa muda mrefu umekuwa kazi ya msingi katika Usindikaji wa Lugha ya Asili (NLP), na kazi ya mapema inayotegemea mbinu za kujifunza za mashine kama vile Support Vector Machines (SVM), Naïve Bayes, na Random Forests (Joachims, 1998; McCallum na Nigam, 1998). Mbinu hizi, licha ya urahisi wao, zimeonyesha mafanikio makubwa katika nyanja mbalimbali. Pamoja na ujio wa kujifunza kwa kina, mifano kama vile mitandao ya Convolutional Neural Networks (CNN) na Long Short-Term Memory (LSTM) imekuwa ikitumika zaidi kukamata utegemezi tata wa kimfuatano katika data ya maandishi (Kim, 2014; Hochreiter na Schmidhuber, 1997).

Katika miaka ya hivi karibuni, miundo inayotegemea transfoma imebadilisha NLP kwa kutumia mbinu za usikivu-binafsi ili kujifunza uwakilishi wa muktadha kwa kiwango kikubwa (Vaswani et al., 2017; Devlin et al., 2019). Miundo hii haijaboresha tu utendaji wa jumla katika kazi za kipimo bali pia imewezesha ushughulikiaji bora zaidi wa matukio ya lugha yenye misamiati tata. Hata hivyo, ingawa maendeleo makubwa yamefanyika kwa lugha zenye rasilimali nyingi, lugha zenye rasilimali chache kama Kiswahili zinaendelea kupata umakini mdogo.

Utafiti wa awali juu ya usindikaji wa maandishi ya Kiswahili umetumia mbinu za jadi za ujifunzaji wa mashine kwa kazi kama vile uchambuzi wa hisia na utambuzi wa huluki zenye majina (Nyoni et al., 2020). Ni hivi karibuni tu kwamba mbinu za kujifunza kwa kina na mbinu zinazotegemea transformer zimechunguzwa kwa ajili ya Kiswahili. Kuanzishwa kwa miundo kama vile AfriBERTa (Ogueji et al., 2021a) na SwahBERTa (Martin et al., 2022) kunaashiria hatua muhimu mbele, kwani miundo hii iliyofunzwa awali hutoa upachikaji wa kimuktadha ulio bora zaidi ulioundwa kwa ajili ya lugha za Afrika. Pamoja na maendeleo haya, matumizi ya transformers za hali ya juu katika uainishaji wa habari za Kiswahili bado hayajafanyiwa utafiti wa kutosha.

Kazi yetu inajenga juu ya kundi hili la utafiti mbalimbali kwa kuunganisha ujifunzaji wa mashine wa kiasili, kujifunza kwa kina, na mifano inayotegemea transfoma kwa ajili ya uainishaji wa habari za Kiswahili. Kwa kutumia miundo mingi ya mifano na kutumia mbinu za kisasa za kuelezea, tunalenga kufunga pengo katika NLP ya rasilimali ndogo na kutoa mfumo wa tathmini kamili ambao si tu unaboresha utendaji wa uainishaji bali pia unaboresha uwazi wa mfano.

## 3 Data

Tunatumia seti mbili za data kwa ajili ya uainishaji wa habari za Kiswahili:

Seti ya Data ya Uainishaji wa Habari za Kiswahili ilipatikana kutoka Kaggle (Antudre, 2020). Ina makala za habari za Kiswahili zilizogawanywa katika makundi matano: kitaifa, michezo, burudani, uchumi na kimataifa. Awali, seti ya data ina sampuli 22,409 katika vipengele vitatu. Ili kupunguza usawa wa kategoria, usampulishaji finyu ulitumika kwa kuchukua sampuli 1,906 kutoka kila kategoria iliyobaki, na kusababisha seti ya data iliyosawazishwa ya sampuli 9,530. Data kisha iligawanywa kuwa sampuli 7,624 za mafunzo na sampuli 1,906 za upimaji.

Harvard Swahili News Dataset Harvard Swahili News Dataset ilipatikana kutoka Harvard Dataverse (Harvard Dataverse, 2020). Seti hii ya data inajumuisha makala ya habari kutoka vyanzo mbalimbali vya habari vya Kiswahili na ina makundi sita: kitaifa (taifa), michezo (michezo), kimataifa (kimataifa), burudani (burudani), afya (afya), na biashara (biashara). Seti ya data ya asili inajumuisha sampuli 31,044 katika vipengele viwili. Ili kushughulikia usawa wa kategoria, usampulishaji finyu ulifanywa kwa kuchukua sampuli 2,611 kutoka kila kategoria, na kutoa seti ya data iliyosawazishwa ya sampuli 15,666. Seti hii ya data iligawanywa kuwa sampuli 12,532 za mafunzo na sampuli 3,134 za upimaji.

## Usindikaji wa awali

Kabla ya mafunzo ya mfano, seti zote mbili za data zilipitia hatua zifuatazo za usindikaji wa awali: kuondolewa kwa herufi maalum; kubadilishwa kwa maandishi kuwa herufi ndogo ili kuhakikisha usawa; ugawaji wa vipashio na kuondolewa kwa maneno ya kusitisha kwa kutumia maktaba maalum za NLP za Kiswahili; kugawanya data katika seti za mafunzo ya 80% na seti za kupima 20%; na kusawazisha seti za data kwa kutumia usampulishaji finyu ili kuhakikisha usambazaji sawa katika makundi. Majedwali 1 na 2 yanatoa muhtasari wa seti za data zilizosawazishwa.

p02-01.png

Jedwali 1: Muhtasari wa takwimu za Seti ya Data ya Uainishaji wa Habari za Kiswahili baada ya usindikaji wa awali na usawa.

p02-02.png

Jedwali 2: Muhtasari wa takwimu za Harvard Swahili News Dataset baada ya usindikaji na usawa.

## 4 Mbinu

## 4.1 Sifa za Data

Ingawa lengo letu kuu ni katika uainishaji wa habari za Kiswahili, kwanza tunachambua sifa muhimu za data ambazo zinaweza kuathiri utendaji wa mfano. Hasa, tunaangalia usambazaji wa urefu wa maandishi katika makundi tofauti katika data zote mbili. Mchoro 1 unaonyesha michoro ya sanduku-na-mdomo, ikionyesha kiwango cha chini, robo ya kwanza, wastani, robo ya tatu, na kiwango cha juu cha urefu wa maandishi kwa kila kategoria.

Kutoka kwenye michoro hii, mifumo michache mashuhuri inajitokeza: Aina fulani (k.m., burudani) huwa na urefu wa wastani wa maandishi mdogo, jambo ambalo linaweza kuathiri utajiri wa msamiati ulionaswa na kuathiri utendaji wa uainishaji.

Vipengele visivyo vya kawaida vinavyozidi herufi 20,000 katika makundi kama vile kitaifa vinaweza kuwa na maandishi ya kina au yanayojirudia, na huenda vikaathiri maamuzi ya kiainishaji ikiwa havitashughulikiwa ipasavyo.

Makundi yenye maneno machache au makala fupi kwa wastani (k.m., afya katika seti ya data ya Harvard) huelekea kuonyesha utendaji wa chini kidogo, yaelekea kwa sababu ya uhaba wa habari za muktadha kwa kila sampuli.

Katika sehemu zinazofuata, tunaangazia kwa undani mbinu za ujenzi wa mifano zilizotumika kutatua changamoto hizi.

## 4.2 Njia ya Ujifunzaji wa Mashine

Tunaanza mbinu yetu kwa algoriti za kujifunza kwa mashine za kawaida, tukitumia mifuatano ya uchakataji ya scikit-learn. Mchakato unahusisha:

p03-01.png

Kielelezo 1: Usambazaji wa Urefu wa Maandishi kwa Kategoria — SwahiliNewsClassificationDataset (afya imeondolewa).

Uwakilishi wa Maudhui: Tunatumia TfidfVectorizer kubadilisha maandishi kuwa vekta za sifa za nambari, tukaweka max_features=5000 ili kuzuia idadi ya vipimo.

Mafunzo ya Modeli: Tunafunza modeli nne: SVM, Logistic Regression, Random Forest, na XGBoost. Kila mfano umewekwa ndani ya Pipeline ili kuhakikisha majaribio yanayoweza kurudishwa na yasiyo na utata.

Tathmini: Tunafuatilia vipimo kama usahihi, alama ya F1, ushabaha, kumbuko tambuzi, muda wa mafunzo, na muda wa makisio. Zaidi ya hayo, tunahifadhi kila mchakato uliofunzwa kwa uchambuzi baadaye na matumizi yanayowezekana katika mbinu za kuelezea.

Njia hii inatoa msingi wa awali wa kulinganisha na miundo changamano zaidi ya kujifunza kwa kina.

## 4.3 Mbinu ya Kujifunza kwa Kina

Ili kunasa vipengele tajiri vya semantiki na kisintaksia, tunatengeneza miundo inayotegemea PyTorch inayotumia tabaka za upachikaji na vipengele vya uchakataji wa mfuatano. Hasa, tunachunguza:

BiLSTM: LSTM ya pande mbili ambayo inaweza kuchakata maandishi kutoka kushoto kwenda kulia na kulia kwenda kushoto, kukamata utegemezi wa muda mrefu.

CNN: Mtandao wa neva wa convolutional unaotegemea maandishi ambao hutumia vichujio vinavyosogea kuchukua sifa za ndani.

BiLSTM+CNN: Mfano mseto ambao kwanza hutumia BiLSTM kukusanya muktadha wa kimuda, ukifuatiwa na msokoto wa 1D ili kunasa vipengele vya ndani vya n-gramu.

## 4.3.1 Uonyeshaji wa Muundo wa Mfano

Kielelezo cha 2 kinaonyesha miundo miwili mikuu ya kujifunza kwa kina tuliyotengeneza kando kando. Tunafundisha mifumo yote ya kina kwa idadi iliyobainishwa ya epoka (k.m., 5), kufuatilia hasara za mafunzo na uthibitishaji, na kisha kutathmini kwenye data za majaribio zilizohifadhiwa ili kutathmini uwezo wa ujumla.

## 4.4 Mbinu Inayotegemea Transformer

Transformers hutumia uangalizi-binafsi kujifunza upachikaji wa kimuktadha na zimeonyesha utendaji wa hali ya juu katika kazi mbalimbali za NLP. Sisi huboresha mifano ifuatayo: AfriBERTa (Ogueji et al., 2021b), XLM-RoBERTa (Conneau et al., 2019), na RoBERTa Swahili (Minixhofer et al., 2022) kwenye seti zetu za data, na kuwawezesha kukabiliana na maudhui ya habari za Kiswahili maalumu.

## 4.4.1 Uonyeshaji wa Muundo wa Transformer

Kielelezo cha 2 kinaonyesha mchoro wa kiwakilishi wa miundo miwili ya Transformer iliyotumika katika majaribio yetu. Tunagawa maandishi ya ingizo kwa kutumia kiainishaji-vipashio kilichopendekezwa na kila mfano, kisha tunayapitisha katika tabaka zilizofunzwa awali. Hatimaye, kichwa rahisi cha uainishaji hutoa uwezekano wa pato. Tunafanya fine-tuning kwa idadi ndogo ya epochs (k.m., 3) kwenye seti zetu za mafunzo kwa kutumia kanuni ya kusimamisha mapema ili kuepuka ufaafu kupita kiasi.

Maelezo ya Utekelezaji. Tunatumia maktaba ya Hugging Face Transformers kwa ajili ya kupakia na kufanya uboreshaji wa modeli. Vigezo vya mafunzo (TrainingArguments) vimewekwa kwa ukubwa mdogo wa kundi (k.m., 4), kiwango cha ujifunzaji cha 2e−5, na urefu wa juu wa mfuatano wa 256. F

## 5 Matokeo ya Majaribio na Majadiliano

Jedwali 3 linafupisha matokeo ya majaribio katika dhana tatu za uundaji wa mifano: mifano ya kawaida ya kujifunza kwa mashine (ML), mifano ya kujifunza kwa kina (DL), na mifano inayotegemea transfoma. Kwa kila seti ya data, maadili bora ya metric yanaangaziwa kwa herufi nzito.

p04-01.png

Kielelezo 2: Mifano ya Usanifu wa Muundo unaotegemea Transformer na Kujifunza kwa Kina

Tathmini yetu ya majaribio inaonyesha mawazo kadhaa ya kukumbukwa:

Miundo ya Kawaida ya Ujifunzaji wa Mashine: Kwa seti ya data ya SwahiliNews, mfano wa SVM ulipata usahihi wa juu zaidi, alama-F1, ushabaha, na kumbuko tambuzi, ikionyesha uthabiti katika kushughulikia vipengele vya maandishi vilivyotolewa kupitia TF-IDF. Logistic Regression ilitoa mafunzo ya haraka na nyakati za makisio, jambo ambalo linaweza kuwa na manufaa katika hali za wakati halisi au zenye vikwazo vya rasilimali. Kwenye Seti ya Data ya Harvard, SVM tena ilishinda mifano mingine ya ML kwa suala la vipimo vya uainishaji, huku Regresioni ya Logistiki ikiendelea na ufanisi wa kihesabu.

Mifano ya Kujifunza Kina: Katika mifano ya Kujifunza Kina, muundo wa CNN ulionyesha ufanisi zaidi kuliko BiLSTM na mshirika wa BiLSTM+CNN kwenye seti ya data ya SwahiliNews. Katika seti ya data ya Harvard, mifano ya BiLSTM+CNN na CNN ilionyesha ufanisi sawa. CNNs walikuwa muhimu hasa katika kutofautisha karibu kuhusiana na makundi ya habari kwa kukamata sifa za mitaa.

Miundo Inayotegemea Transformer: Miundo ya Transformer, ikitumia uangalifu-binafsi, ilitoa utendaji wa juu zaidi kwa uthabiti katika seti zote mbili za data. Hasa, mfano wa RoBERTa Base Wechsel Swahili ulipata usahihi bora, alama ya F1, ushabaha, na kumbuko tambuzi. Ingawa Transformers huchukua muda mrefu zaidi wa mafunzo na makisio, uwezo wao wa kunasa misisitizo ya kimuktadha katika makala ya habari za Kiswahili husababisha faida kubwa za utendaji.

Tafsiri za ziada: urefu mfupi wa maandishi katika baadhi ya makundi, kama vile burudani na afya, unahusiana na utendaji uliopungua kidogo. Mifano ya ML hutoa ufanisi wa hesabu lakini kwa ujumla huzidiwa na DL na mifano inayotegemea transfoma, ambayo hutoa uwezo bora wa utabiri. Tofauti katika ukubwa na muundo wa seti ya data zinasisitiza umuhimu wa usindikaji maalum wa awali na uboreshaji wa mifano; hasa mifano ya Transformer ilionyesha uwezo mkubwa wa kubadilika.

Ulinganisho na Kazi ya Awali: Ikilinganishwa na matokeo yaliyoripotiwa na (Murindanyi et al., 2023), ambapo SVM bora ilifikia 83% na mfano wao wa CNN-BiLSTM+Attention ulifikia 84% ya usahihi wa mtihani (pamoja na Bagging ensemble kwa 90%), mifano yetu ya SVM, CNN-based, na hybrid hukutana au kuzidi vigezo hivi. Zaidi ya hayo, mifano yetu inayotumia transfoma imeweka kiwango kipya cha hali ya juu, ikipata usahihi wa kupima wa zaidi ya asilimia 93 na kuonyesha maendeleo makubwa katika uainishaji wa habari za Kiswahili.

p05-01.png

Jedwali la 3: Matokeo ya Majaribio. Katika jedwali, thamani zilizo na herufi nzito zinaonyesha utendaji bora kwa kila kipimo kwa kila seti ya data/mfano, na vivutio vinawakilisha bora kwa ujumla.

Ujumlishaji: Ingawa majaribio yetu yanalenga Kiswahili, lugha nyingi za Kibantu hushiriki miundo sawa ya kiisimu, mifumo ya kimofolojia, na vipengele vya kisemantiki. Matokeo yake, mbinu na ufahamu ulioonyeshwa hapa unaweza kuenea kwa lugha zinazohusiana, kutoa uhamisho wa kujifunza na kubadilika.

Kwa ujumla, majaribio yetu yanaonyesha kuwa ingawa mifano ya ML na DL inatoa misingi bora na ufanisi, usanifu unaotegemea transformer, hasa ule uliofanyiwa uboreshaji mwafaka, unafikia utendaji bora wa uainishaji.

## 6 Changamoto

Utafiti huu umeonyesha kwamba uteuzi makini wa mifano na usindikaji wa awali unaweza kutoa matokeo thabiti ya uainishaji kwa makala za habari za Kiswahili kupitia mbinu za kawaida za ujifunzaji wa mashine, kujifunza kwa kina, na mbinu zinazotegemea transfoma. Hasa, miundo ya Transformer, hasa mfano wa RoBERTa Base Wechsel Swahili, imeonyesha utendaji bora katika kunasa viini vya data ya lugha ya Kiswahili, licha ya kuongezeka kwa gharama ya kikokotoo. Hata hivyo, changamoto kadhaa bado zipo ambazo zinapaswa kushughulikiwa ili kuboresha zaidi matumizi ya NLP kwa Kiswahili.

Changamoto kuu ni upatikanaji mdogo wa data iliyofafanuliwa kwa ubora wa juu kwa Kiswahili, ambayo inazuia mafunzo ya modeli na ujumlishaji. Mahitaji makubwa ya kompyuta ya mifano ya transformer inatoa kizuizi cha ziada kwa usambazaji wa ufanisi, hasa katika mazingira yenye rasilimali chache.

Mifano iliyofunzwa hasa kwenye data ya habari inaweza isihamishe vizuri kwa maeneo mengine, kama vile maandishi ya matibabu au ya kisheria, na kufanya marekebisho ya uwanja kuwa eneo muhimu kwa utafiti wa baadaye. Mchakato changamano wa kufanya maamuzi wa mifano ya transformer pia unaangazia mgawanyiko unaendelea kati ya utendaji wa utabiri na uwezo wa kueleweka.

Zaidi ya hayo, mofolojia tajiri ya Kiswahili na tofauti za kieneo zinaendelea kutatiza utokenishaji, upachikaji, na ujumlishaji wa modeli, jambo linalohitaji mikakati ya kisasa zaidi ya uchakataji wa awali.

## 7 Kazi za Baadaye

Kuhusu wigo wa baadaye, utajirishaji wa seti za data zilizopo kupitia vyanzo vipya vya data na mbinu za hali ya juu za ujalizaji data bado ni muhimu ili kupunguza tofauti za kategoria na kuboresha uwakilishi kwa kategoria zenye uwakilishi duni.

Eneo muhimu kwa kazi ya siku zijazo ni matumizi ya kimfumo na tathmini ya mbinu za hali ya juu za ufasirikaji, kama vile Local Interpretable Model-Agnostic Explanations (LIME) (Ribeiro et al., 2016) na SHAP (Lundberg and Lee, 2017), ili kutoa uwazi na ufahamu katika utabiri wa modeli. Uchunguzi zaidi unaweza kujumuisha ufasiri unaozingatia umakini katika Transformer, pamoja na uboreshaji wa rasilimali kupitia mikakati ya kufinyaza modeli kama vile distillation ya maarifa na quantization ili kuwezesha utekelezaji wa wakati halisi. Kupanua mifano hii katika miktadha ya kati ya lugha au ya lugha nyingi kunaweza kuongeza zaidi utumikaji wake katika lugha nyingine zenye rasilimali chache.

Katika kazi ya siku zijazo, tunapanga kupanua upeo wa seti yetu ya data kwa kukusanya na kuunganisha data ya lugha ya Kiswahili kutoka vyanzo mbalimbali zaidi, ikiwa ni pamoja na vyombo vya habari vingine, mitandao ya kijamii, na blogu. Kwa kujumuisha maudhui kutoka nyanja hizi mbalimbali, tunalenga kujenga korasi pana na yenye uwakilishi zaidi inayonasa utajiri wa kiisimu, uanuwai wa mada, na matumizi ya lugha isiyo rasmi yaliyoenea katika mawasiliano ya Kiswahili ya ulimwengu halisi.

Habari hizo zilizoongezwa zingeboresha uwezo wa raia na uthabiti wa wanamitindo wetu na pia kuwezesha uchunguzi ulio tofauti katika lugha mbalimbali, upotoshaji wa maneno, na maendeleo katika mfumo wa kompyuta unaozungumza Kiswahili. Njia hii inatarajiwa kuwezesha maendeleo ya mifumo bora na yenye ujumuishaji zaidi ya NLP kwa Kiswahili na lugha nyingine zenye rasilimali chache. Ujumuishaji katika mifumo ya ulimwengu halisi, kama vile jukwaa za kukusanya habari za moja kwa moja zinazohitaji makisio ya wakati halisi na kujifunza endelevu, bado ni mwelekeo muhimu kwa athari ya vitendo katika siku zijazo.

## 8 Hitimisho

Kwa muhtasari, matokeo yetu yanaonyesha nguvu na udhaifu wa mifano tofauti ya NLP kwa ajili ya uainishaji wa habari za Kiswahili. Wakati mifano ya kawaida ya kujifunza kwa mashine hutoa viwango vya msingi vinavyoweza kutafsiriwa na mifano ya kujifunza kwa kina hutoa utendaji na ufanisi wa uwiano, mifano inayotegemea transfoma hupata matokeo ya hali ya juu kupitia uelewa wa muktadha. Kukabiliana na changamoto zinazohusiana na upatikanaji wa data, ufanisi wa kompyuta, na hasa uwezo wa kueleweka wa mfano ni muhimu kwa matumizi ya pana zaidi. Kwa kukabiliana na changamoto hizi na kufuata mwelekeo wa siku zijazo ulioelezewa, utafiti huu unachangia katika kuendeleza NLP kwa Kiswahili na lugha nyingine zenye rasilimali chache, na kuhamasisha matumizi ya AI yanayojumuisha na yanayofaa zaidi.

## Maelezo

1 Tafadhali angalia kiambatisho 'A' kwa maelezo zaidi kuhusu utekelezaji sahihi wa mifano yetu

2 Angalia kiambatisho 'A' kwa maelezo zaidi kuhusu utekelezaji sahihi wa mifano yetu

## Marejeo

Waalbanny Antudre. 2020. Swahili news classification dataset. Available at: https://www.kaggle.com/datasets/waalbannyantudre/swahili-news-classification-dataset.

Alexis Conneau, Kartikay Khandelwal, Naman Goyal, Vishrav Chaudhary, Guillaume Wenzek, Francisco Guzmán, Edouard Grave, Myle Ott, Luke Zettlemoyer, and Veselin Stoyanov. 2019. Unsupervised cross-lingual representation learning at scale. CoRR, abs/1911.02116.

J. Devlin, M.-W. Chang, K. Lee, and K. Toutanova. 2019. Bert: Pre-training of deep bidirectional transformers for language understanding. In Proc. NAACL-HLT.

Harvard Dataverse. 2020. Swahili news dataset. Available at: https://dataverse.harvard.edu/dataset.xhtml?persistentId=doi:10.7910/DVN/UZHZ3I.

S. Hochreiter and J. Schmidhuber. 1997. Long short-term memory. Neural Computation, 9(8):1735–1780.

T. Joachims. 1998. Text categorization with support vector machines: Learning with many relevant features. In Proc. European Conference on Machine Learning.

Y. Kim. 2014. Convolutional neural networks for sentence classification. In Proc. EMNLP.

S. M. Lundberg and S.-I. Lee. 2017. A unified approach to interpreting model predictions. In Advances in Neural Information Processing Systems.

M. Martin et al. 2022. Swahbert: Enhancing swahili nlp with pretrained transformers. In Proc. EACL.

A. McCallum and K. Nigam. 1998. A comparison of event models for naïve bayes text classification. In Proc. AAAI-98 Workshop on Learning for Text Categorization.

Benjamin Minixhofer, Fabian Paischer, and Navid Rekabsaz. 2022. WECHSEL: Effective initialization of subword embeddings for cross-lingual transfer of monolingual language models. pages 3992–4006, Seattle, United States. Association for Computational Linguistics.

Sudi Murindanyi, Yiiki Afedra Brian, Andrew Katumba, and Joyce Nakatumba-Nabende. 2023. Explainable machine learning models for swahili news classification. In 7th International Conference on Natural Language Processing and Information Retrieval (NLPIR).

P. Nyoni et al. 2020. Comparative analysis of swahili text classification techniques. Journal of African Language Technology, 3:45–62.

A. Ogueji et al. 2021a. Afriberta: A pretrained language model for african languages. In Proc. ACL.

Kelechi Ogueji, Yuxin Zhu, and Jimmy Lin. 2021b. Small data? no problem! exploring the viability of pretrained multilingual language models for low-resourced languages. In Proceedings of the 1st Workshop on Multilingual Representation Learning, pages 116–126, Punta Cana, Dominican Republic. Association for Computational Linguistics.

M. T. Ribeiro, S. Singh, and C. Guestrin. 2016. Why should i trust you? explaining the predictions of any classifier. In Proc. KDD.

A. Vaswani et al. 2017. Attention is all you need. In Advances in Neural Information Processing Systems.

## Kiambatisho

## A Maelezo ya Utekelezaji

Sehemu hii inaelezea maelezo ya utekelezaji, ikiwa ni pamoja na mafunzo ya mfano na urekebishaji wa vigezo vya juu kwa kila kategoria ya mifano iliyozingatiwa katika utafiti wetu.

## A.1 Mifano ya Kujifunza kwa Mashine

Mifano ya ML ya kiklasiki ilifunzwa kwa kutumia vipengele vya TF-IDF kwa ukubwa wa msamiati uliopunguzwa hadi maneno 5000. Kwa SVM, kiini cha mstari kilitumika kwa makadirio ya uwezekano yaliyowezeshwa, na kigezo cha urekebishaji C kilichaguliwa kutoka {0.01, 0.1, 1, 10} kwa kutumia utafutaji wa gridi na uthibitishaji wa mseto wa mara tano. Urejeshaji wa Kimahesabu uliwekwa na upeo wa marudio 1000 kwa muunganiko, na C ilirekebishwa vivyo hivyo. Random Forest ilitumia vikadirio 200, na kina cha juu kilichorekebishwa kati ya 10, 20, na None, na hali ya nasibu iliyowekwa kwenye 42 kwa ajili ya kuzaliana tena. XGBoost ilitumia kipimo cha tathmini cha hasara ya multilog na idadi yake ya vikadirio na kiwango cha kujifunza kilirekebishwa kupitia utafutaji wa gridi. Miundo yote ya kiklasiki ilitekelezwa kwa kutumia mkondo wa scikit-learn, na vigezo vya juu bora vilichaguliwa kulingana na utendaji wa alama ya F1 kwenye seti ya uthibitishaji.

## A.2 Miundo ya Kujifunza kwa Kina

Mifano ya kujifunza kwa kina ilitekelezwa kwa kutumia PyTorch na TensorFlow. Kwa modeli ya BiLSTM, tulitumia saizi ya upachikaji ya 128, vitengo 256 vilivyofichwa, na usanifu wa pande mbili, uliofunzwa kwa epoka tano. Mfano wa CNN wa maandishi ulitumia ukubwa huo huo wa upachikaji, tabaka moja la usokotaji 1D lenye vichujio 256, na pia ulijifunza kwa epoka tano. Mfano mseto wa BiLSTM+CNN ulitoa kwanza vipengele kwa kutumia BiLSTM na kisha kutumia tabaka za CNN, tena mafunzo kwa epoka tano. Seti ya data iligawanywa vipande vya maneno kwa ukubwa wa msamiati wa 10,000 na urefu wa mfuatano wa 300. Miundo yote ilitumia ukubwa wa kundi wa 32 na kiboreshaji cha Adam chenye kiwango cha kujifunza cha 0.001. Vigezo vya juu viliamuliwa kupitia majaribio ya awali na utendaji wa seti ya uthibitisho, huku kusimamisha mapema kukitumika ikiwa hasara ya uthibitisho haikuboresha kwa epoka mbili mfululizo.

## A.3 Mifano Inayotegemea Transformer

Mifano mitatu inayotegemea transformer iliborewa kwa kutumia maktaba ya transformers. AfriBERTa na XLM-RoBERTa zilifunzwa kwa epoka tatu kwa ukubwa wa kundi wa 4, kiwango cha kujifunza cha 2 × 10-5, na kupungua kwa uzito wa 0.01. Mfano wa RoBERTa Base Wechsel Kiswahili pia ulifundishwa kwa vipindi vitatu, ukubwa wa kundi 4, na kurekebishwa kwa kutumia hatua za mrundiko wa mwinamo za 4. Kiboreshaji cha AdamW kilitumika kwa mifano yote, na maandishi ya ingizo yaligawanywa katika vipashio msingi hadi urefu wa juu wa mfuatano wa vipashio msingi 256. Vigezo vya juu vilichaguliwa kupitia utafutaji wa gridi ndogo kwenye seti ya uthibitisho, na kuacha mapema kulingana na alama ya F1.

## A.4 Rasilimali za Kuhesabu

Mifumo yote ilifundishwa katika mazingira yenye uwezo wa GPU. Mifano ya kujifunza kwa mashine ilitekelezwa kwenye CPU, wakati kujifunza kwa kina na mifano ya transfoma ilifundishwa kwa kutumia GPU ya NVIDIA Tesla V100. Muda wa mafunzo ulitofautiana, huku mifano ya Transformer ikihitaji muda mwingi zaidi—wastani wa kati ya sekunde 700 hadi 1400 kwa kila mfano.
