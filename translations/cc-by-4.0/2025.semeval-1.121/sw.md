> Machine translation (sw) of "Trans-Sent at SemEval-2025 Task 11: Text-based Multi-label Emotion Detection using Pre-Trained BERT Transformer Models" by Zafar Sarif, Md Sharib Akhtar, Abhishek Das, Dipankar Das, https://aclanthology.org/2025.semeval-1.121/, licensed Creative Commons Attribution 4.0 International (https://creativecommons.org/licenses/by/4.0/). Translation by Ernst van Gassen (Arktos AI Lab), made with open models (fix-deepseek-v4-pro, fix-qwen3.6-27b, glossary, opus-mt, qwen3.6-27b, rescue-deepseek-v4-pro-bank); checked against the original by automated review, and sentences with errors were replaced by another open-model translation; not reviewed by a human; changes were made.

## Trans-Sent katika SemEval-2025 Task 11: Utambuzi wa Hisia zenye Lebo Nyingi kwa Kutumia Modeli za BERT Transformer Zilizofunzwa Awali

Zafar Sarif, Md Sharib Akhtar, Abhishek Das, Dipankar Das

**Taasisi**  
Zafar Sarif1, Md Sharib Akhtar1, Abhishek Das1, Dipankar Das2  
1Aliah University, Kolkata  
2Jadavpur University, Kolkata  


## Muhtasari

Makala haya yanawasilisha Trans-Sent, mfumo wetu uliotengenezwa kwa ajili ya Mkondo A: Utambuzi wa Hisia zenye Lebo Nyingi wa SemEval-2025 Task 11: Kuziba Pengo katika Utambuzi wa Hisia unaotokana na Maandishi. Lengo la kazi hii ni kutabiri hisia ambazo mzungumzaji anaweza kuwasilisha, yaani hisia zinazotambulika. Kipande cha maandishi kinacholengwa kinatolewa na lengo letu ni kuweka lebo kwenye maandishi kwa 1 na 0 kama 'ndiyo' na 'hapana' kwa makundi mbalimbali ya hisia kama vile furaha, huzuni, hofu, hasira, mshangao na/au karaha. Trans-Sent ni modeli ya uchimbaji wa hisia inayotegemea Transformer. Inatumia modeli mbalimbali za Uwakilishi wa Kisimbaji wa Pande Mbili kutoka kwa Transformer au BERT zilizofunzwa awali kwa kila lugha binafsi ili kuzalisha hisia na kuainisha lebo za hisia. Tumeshiriki katika kazi hiyo kwa lugha 7 tofauti na kupata matokeo ya ushindani. Mfumo wetu unatoa matokeo bora kwa lugha ya Kirusi, kwani umeorodheshwa wa tisa kati ya timu zote zilizoorodheshwa.

## 1 Utangulizi

Utafiti kuhusu uchakataji wa lugha asilia unapata umakini mwingi hivi karibuni. Hata hivyo, utafiti mwingi bado unajikita kwenye lugha chache zenye data zoezi nyingi zinazopatikana. Hisia ni zinazotambuliwa na za siri. Sisi sote tunadhihirisha na kudhibiti hisia zetu kila siku. Hata hivyo, hisia hizi ni tata, fiche, na wakati mwingine ni vigumu kuzielezea (Wiebe et al., 2005, Mohammad et al., 2018). Baadhi ya hisia za msingi ni — shangwe, huzuni, hasira, woga, mshangao, na karaha n.k. Utambuzi wa hisia ni neno pana linalojumuisha kazi kama vile kutambua hisia za mzungumzaji, kubainisha hisia katika maandishi, na kutambua hisia zinazoamshwa kwa msomaji. Kwa kuwa watu hudhihirisha na kutambua hisia kwa njia tata na zinazobadilika, haiwezekani kubaini hisia za mtu kwa uhakika kamili (Mohammad, 2022). Hapa lengo la kazi hii ni kubainisha hisia inayotambulika, yaani, ni hisia gani watu wengi watafikiria kuwa mzungumzaji anaweza kuwa anahisi kutokana na sentensi au kipande kifupi cha maandishi kilichotamkwa na mzungumzaji.

Mbinu mbili maarufu za kuchakata data za kategoria katika ujifunzaji wa mashine ni uainishaji wa darasa nyingi na wa lebo nyingi. Katika uainishaji wa darasa nyingi, kila kisa hupewa kategoria moja tu kutoka kwa seti iliyobainishwa awali ya madarasa yanayotengana. Kisa kimoja cha tatizo la darasa nyingi ni uchambuzi wa hisia, ambao unahusisha kuainisha maandishi kuwa mazuri, hasi, au ya upande wowote. Lebo hazitengani katika uainishaji wa lebo nyingi, hata hivyo, kwa kuwa kisa kinaweza kuwa sehemu ya zaidi ya kategoria moja kwa wakati mmoja (Yen et al., 2016). Hii inasaidia hasa kwa kazi kama utambuzi wa hisia, ambapo maandishi moja yanaweza kuwasilisha hisia kadhaa kwa wakati mmoja, kama mshangao na furaha. Uainishaji wa lebo nyingi mara nyingi hutumia uamilishaji wa sigmoid, ilhali uainishaji wa darasa nyingi kwa kawaida hutumia uamilishaji wa softmax.

Katika makala haya, tumeanzisha Trans-Sent, modeli ya uchimbaji wa hisia inayotegemea Transformer ili kuchimba hisia za lebo nyingi kutoka kwa data za maandishi. Inatumia modeli mbalimbali za Uwakilishi wa Kisimbaji wa Pande Mbili zilizofunzwa mapema kutoka kwa Transformer au BERT kwa kila lugha ili kuzalisha hisia (Acheampong et al., 2021) na kuainisha lebo za hisia. Baadhi ya hatua za uchakataji wa awali hutumika kwenye data zoezi, kisha data hiyo huchukuliwa sampuli zaidi, kwani mara nyingi seti ya data haina uwiano kwa lebo mbalimbali za hisia. Kisha, uchimbaji wa sifa na uhandisi wa sifa hufanywa ili kutoa miktadha ya kiwango cha sentensi. Hatimaye, modeli tofauti za BERT zilizofunzwa mapema hutumika kutoa hisia.

## 2 Seti ya Data

BRIGHTER (Muhammad et al., 2025) ni mkusanyiko mkubwa wa seti za data za utambuzi wa hisia zenye lebo nyingi unaofunika lugha 28, ukizingatia sana lugha zenye rasilimali chache kutoka Afrika, Asia, Ulaya Mashariki, na Amerika ya Kilatini. Tofauti na seti nyingi za data zilizopo ambazo huzingatia hasa lugha zenye rasilimali nyingi, BRIGHTER ilitengenezwa mahsusi kuziba pengo hili. Seti ya data inajumuisha sampuli za maandishi zilizotoka katika nyanja mbalimbali, ikiwemo majukwaa ya mitandao ya kijamii kama Twitter, Reddit, na Weibo, pamoja na makala ya habari, maandishi ya fasihi, simulizi za kibinafsi, na hotuba. Kila kisa cha maandishi hufafanuliwa na wazungumzaji fasaha na kuwekewa lebo ya moja au zaidi ya hisia sita za msingi—furaha, huzuni, hasira, hofu, mshangao, na karaha—pamoja na kategoria isiyoegemea upande wowote. Seti hii ya data imekusanywa kwa uangalifu kupitia usindikaji wa awali, hatua za udhibiti wa ubora, na tathmini za uaminifu ili kuhakikisha usahihi. Kwa kufanya seti hii ya data ipatikane kwa umma, waandishi wanatumai kuhimiza utafiti kuhusu utambuzi wa hisia katika lugha na miktadha mbalimbali ya kitamaduni, kuboresha ujumuishaji na ufanisi wa matumizi ya NLP (Muhammad et al., 2025).

EthioEmo (Belay et al., 2025) ni seti nyingine ya data ya uainishaji wa hisia yenye lebo nyingi iliyoundwa mahsusi kwa lugha nne za Ethiopia: Kiamhari, Kiafaan Oromo, Kisomali, na Kitigrinya. Inajumuisha hisia sita za msingi—hasira, karaha, hofu, shangwe, huzuni, na mshangao—pamoja na darasa lisiloegemea upande wowote. Seti ya data iliundwa kwa kutumia maandishi yaliyokusanywa kutoka vyanzo mbalimbali, ikiwa ni pamoja na Twitter (X), maoni ya Facebook, maoni ya YouTube, na vichwa vya habari, kuhakikisha anuwai ya maudhui yenye hisia mbalimbali. Ili kudumisha ubora wa juu wa ufafanuzi, wazungumzaji asilia waliajiriwa kuweka lebo kwenye data.

Katika muktadha huu, waandaaji wa kazi wamependekeza modeli ya msingi katika makala ya maelezo ya kazi (Muhammad et al., 2025) kwa lugha zote. Lakini tumeshiriki katika kazi hiyo kwa lugha 7 – Kiamhari, Kijerumani, Kiingereza, Kihindi, Kimarathi, Kirusi, Kiromania. Katika seti ya data, kuna seti ya mafunzo, maendeleo na majaribio ya data ya maandishi. Awali, data zoezi ziliwekewa lebo za hisia, lakini data za maendeleo na majaribio zilikuwa na maandishi yasiyowekewa lebo pekee. Baadaye, waandaaji walichapisha toleo lenye lebo la seti ya maendeleo pia. Tumetumia data zote za mafunzo na maendeleo zenye lebo kufunza modeli yetu na tukajaribu utendaji wa modeli kwa seti ya data ya majaribio.

## 3 Muhtasari wa Mfumo

Trans-Sent, mfumo wetu umejengwa juu ya BERT (Bidirectional Encoder Representations from Transformers), ukiwa umerekebishwa kwa uainishaji wa hisia wenye lebo nyingi. Hapo awali, tulifanya majaribio kwa mbinu za jadi za ujifunzaji wa mashine (Siam et al., 2022), kwa kutumia upachikaji wa TF-IDF na modeli kama vile Logistic Regression, Decision Trees, na Random Forest n.k. Ili kushughulikia hali ya kazi yenye lebo nyingi, tulitumia mbinu za Label Powerset na Classifier Chaining (Dembczynski et al., 2012), ambazo, licha ya kutoa utabiri ulio na muundo, hazikuwa na ufanisi kwa sababu ya kushindwa kunasa maana ya semantiki na muktadha wa maneno. Usanifu wa modeli yetu iliyopendekezwa ya Trans-Sent unaonyeshwa kwenye Kielelezo 1.

p02-01.png

Kielelezo 1: Usanifu wa mbinu iliyopendekezwa, Trans-Sent

p03-01.png

Kielelezo 2: Uwekaji-tokeni, kinyago-tahadhari na usimbaji-lebo kwa mfano.

Suala la msingi tulilokumbana nalo ni kwamba modeli za kijadi zilitegemea uwakilishaji unaozingatia marudio ya neno, ambao ulitatizika na sampuli za maandishi zisizo kamili au zenye utata. Kwa kuzingatia kwamba hisia hutegemea muktadha kwa kiwango kikubwa na mara nyingi hutokea pamoja, tulihitaji modeli yenye uwezo wa kuelewa tofauti fiche za semantiki na tegemezi za pande mbili. Hili lilipelekea kubadilisha mkabala wetu na kuhamia kwenye mkabala unaotegemea BERT, tukitumia modeli zilizofunzwa awali kama vile bert-base-uncased, ai-forever/ruBert-base n.k. na kuifanyia uboreshaji kwa ajili ya kazi yetu mahususi. Mbinu iliyo nyuma ya utendakazi wa Trans-Sent inaelezwa hapa chini.

## 3.1 Uchakataji wa Awali wa Data

Mbinu chache za usindikaji wa awali wa data hutumika kabla ya kuingiza maandishi kwenye modeli, kama vile usafishaji wa data, uwekaji vipashio, uumbizaji wa pembejeo na usimbaji wa viwango. Uondoaji wa vibambo maalum, ubadilishaji hadi herufi ndogo, usawazishaji wa alama za uakifishaji hutumika kwa usafishaji wa data na viweka vipashio, kama vile kiweka vipashio cha WordPiece kwa modeli ya bert-base-uncased, hutumika kwa uwekaji vipashio. Kila sampuli ya maandishi au kipashio msingi hubadilishwa kuwa 'input_id' na 'attention-masks'. Sentensi zilizowekwa vipashio hubadilishwa kuwa umbo la namba na kinyago-tahadhari huletwa ili kuonyesha vipashio msingi halali (1) na ujazaji (0). Hatimaye, usimbaji wa one-hot hufanywa ili kupata hisia zenye lebo nyingi, yaani, sentensi moja inaweza kuwa na 1 na 0 nyingi kwa hisia tofauti. Hatua mbalimbali katika usindikaji wa awali wa data zinaelezwa katika Kielelezo 2 kwa mfano.

## 3.2 Usamplishaji Ongezi

Seti ya data zoezi kwa lugha mbalimbali hazina uwiano, yaani, baadhi ya lebo zinatokea mara nyingi zaidi kuliko nyingine. Mbinu ya usamplishaji ongezi hutumika kuboresha utendaji na kufuta upendeleo wa modeli zilizofundishwa kwa data hizi. Kama mfano, seti ya mafunzo ya data ya Kiingereza (eng) ina kutosawazika kukubwa na hii imeonyeshwa katika Kielelezo 3. Mojawapo ya mbinu za kawaida zaidi, Mbinu ya Uongezaji Sampuli za Wachache Sanisi (SMOTE) (Chawla et al., 2002) inatumiwa na sisi kufanya usamplishaji ongezi. Inalenga katika kuzalisha sampuli sanisi karibu na mpaka wa uamuzi ili kuboresha utenganishaji wa madarasa. Hii inaondoa uwezekano wa modeli yetu kuwa na upendeleo kwa lebo yoyote.

p03-02.png

Kielelezo 3: Data zoezi zisizo na uwiano kwa Kiingereza

## 3.3 Usanifu wa Modeli ya BERT

Kwa kuwa BERT ni modeli inayotegemea transfoma (Tang et al., 2020) inayotumia uangalifu binafsi wa pande mbili, ikiwezesha kuchakata maneno katika muktadha badala ya kwa kutengwa. Usanifu wa BERT (Devlin et al., 2019) unajumuisha tabaka nyingi za mifumo ya uangalifu binafsi, na kuifanya iwe na ufanisi mkubwa kwa kazi zinazohitaji uelewa wa kina wa kilugha. Utekelezaji wetu unatumia modeli ya BertForSequence Classification, ambayo inajumuisha Kisimbaji cha BERT, Tabaka la Dropout na Kichwa cha Kiainishaji, tabaka la mstari lililounganishwa kikamilifu ambalo linaweka upachikaji wa BERT wa vipimo 768 kwenye nyuroni tano/sita za matokeo, zinazolingana na lebo tano/sita zinazowezekana za hisia. Modeli tofauti za BERT zilizofunzwa mapema zilizotumika kwa lugha saba tofauti zimetajwa katika Jedwali la 1.

p04-01.png

Jedwali la 1: Orodha ya modeli za BERT zilizofunzwa mapema zilizotumika kwa lugha tofauti.

## 4 Mpangilio wa Majaribio

Ili kuiboresha modeli inayotegemea BERT kwa uainishaji wa hisia wenye lebo nyingi, tulitumia mkakati wa mafunzo uliopangwa ulioundwa kuboresha utendaji huku ukizuia ufaafu kupita kiasi. Mchakato wa uboreshaji ulifanyika kwa kutumia kiboreshaji cha AdamW, toleo lililoboreshwa la Adam ambalo linajumuisha marekebisho ya upunguzaji wa uzani ili kupunguza udhibiti wa kupita kiasi wa vigezo muhimu. Kiwango cha ujifunzaji kiliwekwa kuwa 2e-5, thamani inayotumika sana kwa uboreshaji wa modeli zinazotegemea Transformer, ikihakikisha usawa kati ya kasi ya muunganiko na uthabiti. Ukubwa wa kundi wa 8 ulichaguliwa, kwa kuzingatia vikwazo vya kikokotozi vya kufunza modeli kubwa za Transformer huku ukidumisha idadi ya kutosha ya sampuli kwa kila sasisho la gradienti.

Ili kuhakikisha ujifunzaji mzuri, modeli ilifunzwa kwa vipindi vya mafunzo 3, kwani majaribio ya awali yalionyesha kuwa utendaji ulitulia zaidi ya hatua hiyo, na vipindi vya mafunzo vya ziada vilisababisha uboreshaji mdogo huku vikiongeza hatari ya ufaafu kupita kiasi. Upunguzaji wa uzani uliwekwa kuwa 0.01 ili kudhibiti vigezo vya modeli na kupunguza athari za vipengele visivyo na umuhimu mkubwa, hivyo kuimarisha ujumlishaji.

## 5 Matokeo na Uchambuzi

## 5.1 Kipimo cha Tathmini

Kwa tathmini, tulitekeleza mkakati wa tathmini wa kila baada ya epoki, ambapo utendaji wa modeli ulipimwa mwishoni mwa kila epoki kwa kutumia vipimo vya kawaida vya uainishaji kama vile macro F1-score na micro F1-score. Mbinu hii ilituruhusu kufuatilia maendeleo ya ujifunzaji wa modeli, kugundua uwezekano wa ufaafu kupita kiasi au ufaafu wa kiwango cha chini, na kurekebisha vigezo vya juu ikihitajika. Uchaguzi wa mwisho wa modeli ulitegemea hifadhi ya modeli yenye utendaji bora, kuhakikisha ujumlishaji bora kwa data isiyoonekana.

## 5.2 Matokeo

Hapo awali, mafunzo hufanywa kwenye data ya mafunzo na matokeo hukaguliwa kwa seti ya data ya maendeleo, matokeo huwasilishwa kupitia tovuti na kisha alama hutolewa na mratibu kulingana na macro F1 na kuonyeshwa kwenye ubao wa viongozi. Mara awamu hii inapokamilika, toleo la mwisho lenye lebo la seti ya data ya maendeleo kwa lugha zote pia hutolewa. Kwa awamu ya mwisho, tumetumia seti ya data ya mafunzo na ya maendeleo yenye lebo kufunza modeli yetu na kupima utendaji wake kwa data ya majaribio. Utendaji wa Trans-Sent unaonyeshwa kwa umbo la jedwali katika Jedwali la 2.

p04-02.png

Jedwali la 2: Utendaji wa Trans-Sent kwa lugha tofauti kwenye data ya majaribio

Katika matokeo, inaonyesha utendaji wa modeli yetu kwa lebo tofauti na micro F1 pamoja na macro F1. Waandaaji wamechagua alama ya Macro F1 kama alama ya mwisho ya modeli yoyote. Na kwa msingi huo, cheo cha mwisho kinachapishwa nao. Trans-Sent imefanya vizuri ipasavyo kwa kuorodheshwa bora kwa lugha ya Kirusi na kushika nafasi ya 9 kati ya washikiliaji wote wa nafasi.

## 5.3 Uchambuzi

Kutoka kwa Jedwali la 2 la matokeo, tunaona kwamba lugha tofauti zinaonyesha utendaji unaotofautiana katika uainishaji wa hisia wenye lebo nyingi. Alama za Macro F1 zinaonyesha kwamba lugha kama Kirusi (0.8829), Kimarathi (0.8029), na Kihindi (0.8244) zinafanya vizuri zaidi, ilhali lugha kama Kijerumani (0.4797) na Kiamhari (0.547) zinabaki nyuma. Sababu kadhaa huchangia tofauti hizi:

## A) Utata wa Kimofolojia

Baadhi ya lugha zina sarufi na mofolojia tata, hivyo kufanya iwe vigumu kwa modeli kujumlisha. Kwa mfano, Kijerumani kina maneno ambatani na mpangilio wa maneno unaobadilika, jambo ambalo linaweza kufanya miundo ya sentensi iwe na utata zaidi kwa modeli za uainishaji wa hisia. Kwa upande mwingine, Kihindi kina mifumo ya kisintaksia inayotabirika zaidi, jambo ambalo lilichangia matokeo bora.

## B) Usaidizi wa Modeli Iliyofunzwa Awali

Lugha zenye rasilimali imara za NLP na upachikaji uliofunzwa awali (kama Kiingereza, Kirusi, na Kihindi) hunufaika kutokana na uelewa bora wa kimuktadha. Kinyume chake, kwa lugha ya Kimarathi modeli iliyofunzwa awali inakosa uelewa mbalimbali wa kimuktadha, jambo ambalo linasababisha kushuka kwa utendaji kwa lugha hii.

## C) Uwakilishi wa Hisia Katika Tamaduni Mbalimbali

Udhihirishaji wa hisia hutofautiana kulingana na tamaduni. Baadhi ya lugha zinaweza kuwa na tofauti zilizo wazi zaidi kati ya hisia, huku nyingine zikitumia maneno yale yale kwa hali nyingi za kihisia. Kwa mfano, katika Kirusi na Kihindi, maneno yenye hisia yanaweza kufafanuliwa kwa uwazi zaidi, jambo linalosaidia uainishaji.

## D) Changamoto za Uwekaji Vipashio

Lugha zenye unyambulishaji tajiri na maandishi changamano (kama Kiamhari) zinakumbana na changamoto katika utokenishaji, jambo linalosababisha upachikaji usio bora.

Kinyume chake, lugha zenye uwekaji vipashio rahisi (kama Kirusi na Kihindi) huruhusu modeli kunasa maana kwa ufanisi zaidi.

## 6 Hitimisho

Tulianzisha Trans-Sent, modeli inayotegemea Transformer kwa ajili ya utambuzi wa hisia zenye lebo nyingi katika SemEval-2025 Task 11, ikitumia modeli za BERT zilizofunzwa awali kuainisha furaha, huzuni, hasira, hofu, mshangao, na karaha katika lugha saba. Mbinu yetu ilichanganya uchakataji wa awali wa data, usamplishaji ongezi unaotegemea SMOTE, na uboreshaji, na kufikia matokeo ya ushindani, huku Kirusi ikishika nafasi ya tisa kwa jumla. Utendaji ulitofautiana kati ya lugha kutokana na uchangamano wa kimofolojia, upatikanaji wa modeli zilizofunzwa awali, tofauti za kitamaduni, na changamoto za uwekaji vipashio. Wakati Kirusi, Marathi, na Kihindi zilifanya vizuri, Kijerumani na Kiamhari zilikumbana na matatizo kutokana na uchangamano wa kisarufi na miundo ya sentensi yenye utata. Tumekazia pia athari za kutosawazika kwa data, kwa kuwa hisia fulani zilionekana mara nyingi kuliko nyingine, zikiathiri usahihi wa kuainishwa. Modeli za jadi za ujifunzaji wa mashine zilipambana na utata wa uainishaji wa lebo nyingi, na kuthibitisha tena ufanisi wa usanifu unaotegemea Transformer.

Licha ya nguvu zake, Trans-Sent ina nafasi ya kuboreshwa. Kazi ya baadaye inaweza kuchunguza ujalizaji data bora, ujifunzaji kati ya lugha, na modeli za mjumuisho ili kuboresha uainishaji. Zaidi ya hayo, kujumuisha uundaji modeli unaozingatia muktadha na data ya aina nyingi kunaweza kuongeza usahihi. Kupanua hadi lugha zenye rasilimali chache kupitia uboreshaji wa nyanja mahususi ni mwelekeo mwingine wenye matumaini.

## Maelezo

1 https://huggingface.co/models

## Marejeo

Wiebe, J., Wilson, T., & Cardie, C. (2005). Annotating expressions of opinions and emotions in language. Language resources and evaluation, 39,165-210.

Mohammad, S., Bravo-Marquez, F., Salameh, M., & Kiritchenko, S. (2018, June). Semeval-2018 task 1: Affect in tweets. In Proceedings of the 12th international workshop on semantic evaluation (pp. 1-17).

Mohammad, S. M. (2022). Best practices in the creation and use of emotion lexicons. arXiv preprint arXiv:2210.07206.

Yen, I. E. H., Huang, X., Ravikumar, P., Zhong, K., & Dhillon, I. (2016, June). Pd-sparse: A primal and dual sparse approach to extreme multiclass and multilabel classification. In International conference on machine learning (pp. 3069-3077). PMLR.

Acheampong, F. A., Nunoo-Mensah, H., & Chen, W. (2021). Transformer models for text-based emotion detection: a review of BERT-based approaches. Artificial Intelligence Review, 54(8), 5789-5829.

Muhammad, S. H., Ousidhoum, N., Abdulmumin, I., Wahle, J. P., Ruas, T., Beloucif, M., de Kock, C., Surange, N., Teodorescu, D., Ahmad, I. S., Adelani, D. I., Aji, A. F., Ali, F. D. M. A., Alimova, I., Araujo, V., Babakov, N., Baes, N., Bucur, A.-M., Bukula, A., … Mohammad, S. M. (2025). BRIGHTER: BRIdging the gap in human-annotated textual emotion recognition datasets for 28 languages. arXiv.

Belay, T. D., Azime, I. A., Ayele, A. A., Sidorov, G., Klakow, D., Slusallek, P., Kolesnikova, O., & Yimam, S. M. (2025). Evaluating the capabilities of large language models for multi-label emotion understanding. Proceedings of the 31st International Conference on Computational Linguistics, 3523–3540. Association for Computational Linguistics.

Muhammad, S. H., Ousidhoum, N., Abdulmumin, I., Yimam, S. M., Wahle, J. P., Ruas, T., Beloucif, M., De Kock, C., Belay, T. D., Ahmad, I. S., Surange, N., Teodorescu, D., Adelani, D. I., Aji, A. F., Ali, F., Araujo, V., Ayele, A. A., Ignat, O., Panchenko, A., Zhou, Y., & Mohammad, S. M. (2025). SemEval Task 11: Bridging the gap in text-based emotion detection. Proceedings of the 19th International Workshop on Semantic Evaluation (SemEval-2025). Association for Computational Linguistics.

Siam, A. I., Soliman, N. F., Algarni, A. D., Abd ElSamie, F. E., & Sedik, A. (2022). Deploying machine learning techniques for human emotion detection. Computational intelligence and neuroscience, 2022(1), 8032673.

Dembczyński, K., Waegeman, W., & Hüllermeier, E. (2012). An analysis of chaining in multi-label classification. In ECAI 2012 (pp. 294-299). IOS Press.

Chawla, N. V., Bowyer, K. W., Hall, L. O., & Kegelmeyer, W. P. (2002). SMOTE: synthetic minority over-sampling technique. Journal of artificial intelligence research, 16,321-357.

Tang, T., Tang, X., & Yuan, T. (2020). Fine-tuning BERT for multi-label sentiment analysis in unbalanced code-switching text. IEEE Access, 8, 193248-193256.

Devlin, J., Chang, M. W., Lee, K., & Toutanova, K. (2019, June). Bert: Pre-training of deep bidirectional transformers for language understanding.

In Proceedings of the 2019 conference of the North American chapter of the association for computational linguistics: human language technologies, volume 1 (long and short papers) (pp. 4171-4186).

## A Kiambatisho

## A.1 Matokeo kwenye Seti ya Maendeleo

Kama ilivyotajwa awali, waandaaji wa kazi hii wametoa seti ya data, ambayo inajumuisha seti ya data ya mafunzo, maendeleo na jaribio. Hapo awali, tulifunza modeli yetu kwenye seti ya mafunzo na kisha tukajaribu modeli hiyo kwenye seti ya maendeleo. Hatimaye inakuwa na lebo na kuzalisha faili ya .csv. Ili kuangalia utendaji yaani usahihi, micro F1 na macro F1 n.k. wa modeli, faili hii iliwasilishwa kwenye tovuti. Hatimaye, alama ilizalishwa. Kulingana na alama hizo modeli yetu ilisasishwa kiufundi. Wakati huo tulipata matokeo yaliyotajwa katika Jedwali 3. Tumeshiriki katika lugha 4 pekee.

Inaonekana kwamba matokeo yanafanana kabisa kwa seti ya maendeleo na matokeo yetu ya mwisho, ambayo tuliyapata kwa seti ya majaribio. Ni kwa maandishi ya Kimarathi pekee ambapo kushuka kwa kiasi kikubwa kwa utendaji kunaonekana kwani macro F1-score inapungua. Kwa seti ya majaribio tulifikia macro F1-score 0.8029, lakini kwenye seti ya maendeleo ilikuwa 0.9066. Ingawa ni vigumu sana kuchambua kushuka huku kwa utendaji, tulibainisha sababu chache zinazowezekana za hili katika sehemu ya uchambuzi. Ukosefu wa ufahamu wa kimuktadha wa modeli iliyorekebishwa awali kuhusu lugha ya Kimarathi, tofauti za kitamaduni kuhusu hisia kwa watu mbalimbali wanaozungumza Kimarathi ni baadhi ya sababu tunazoweza kuorodhesha hapa.

p06-01.png

Jedwali 3: Utendaji wa Trans-Sent kwa lugha tofauti kwenye seti ya maendeleo
