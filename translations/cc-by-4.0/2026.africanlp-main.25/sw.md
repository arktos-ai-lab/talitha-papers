> Machine translation (sw) of "Sudanese-Flores: Extending FLORES+ to Sudanese Arabic Dialect" by Hadia Mohmmedosman Ahmed Samil, David Ifeoluwa Adelani, https://aclanthology.org/2026.africanlp-main.25/, licensed Creative Commons Attribution 4.0 International (https://creativecommons.org/licenses/by/4.0/). Translation by Ernst van Gassen (Arktos AI Lab), made with open models (fix-deepseek-v4-pro, glossary, madlad-7b, opus-mt, qwen3.6-27b, rescue-deepseek-v4-pro); checked against the original by automated review, and sentences with errors were replaced by another open-model translation; not reviewed by a human; changes were made.

## Sudanese-Flores: Kueneza Flores+ kwa Kiarabu cha Sudan

Hadia Mohmmedosman Ahmed Samil, David Ifeoluwa Adelani

**Taasisi**  
Hadia Mohmmedosman Ahmed Samil  
Mila - Quebec AI Institute, Montreal, Canada  
  
David Ifeoluwa Adelani  
Mila - Quebec AI Institute, McGill University & Canada CIFAR AI Chair  


## Muhtasari

Katika kazi hii, tunatangaza Sudanese-Flores, upanuzi wa kipimo maarufu cha tafsiri ya mashine (MT) Flores+ kwa lahaja ya Kiarabu cha Sudan. Tunatafsiri sehemu zote mbili za DEV na DEVTEST za seti ya data ya Kiarabu Sanifu cha Kisasa katika lahaja ya Kisudani inayolingana, na hivyo kutoa jumla ya sentensi 2,009. Ingawa lahaja hiyo ilianzishwa hivi karibuni katika Google Translate, hakuna benchmark inayopatikana katika lahaja hii licha ya kuzungumzwa na zaidi ya watu milioni 40. Tathmini yetu ya GPT-4.1, Gemini 2.5 Flash, na mifano ya uzito wa wazi (LLaMA-3.3 70B na Qwen-3 80B) ilionyesha kwamba wakati utendaji kutoka Kiingereza hadi Kiarabu ni wa kuvutia (zaidi ya 23 BLEU), wanapambana na lahaja ya Sudan (chini ya 11 BLEU) katika mipangilio ya bila mifano. Katika hali ya few-shot, tulifanikiwa kupata uboreshaji mdogo tu katika utendaji.

## 1 Utangulizi

Kiarabu cha Sudan ni aina inayozungumzwa sana Sudan, lakini bado inawakilishwa kwa kiasi kidogo katika rasilimali za usindikaji wa lugha asilia (NLP), ikizuia utafiti wa tafsiri ya mashine na uigaji wa milugha kwa lugha hii. Licha ya kuongezeka kwa shauku katika lugha zenye rasilimali chache na lahaja za Kiarabu, benchmark nyingi za NLP hulenga Kiarabu Sanifu cha Kisasa (MSA) au lahaja nyingine zinazozungumzwa sana, na kuacha Kiarabu cha Sudan kikibaki bila kuchunguzwa kwa kiasi kikubwa. Pengo hili linachochea hitaji la seti za data sambamba zinazowezesha tathmini ya kimfumo ya mifano ya tafsiri ya mashine kwa Kiarabu cha Sudan.

Katika kazi hii, tunatangaza Sudanese-Flores, upanuzi wa benchmark ya tathmini ya Flores+ ambao unajenga kwenye Flores-200 (NLLB-Team et al., 2022) na tafsiri za Kiarabu cha Sudan kwa sentensi zote katika seti ya data ya asili ya DEV & DEVTEST. Data zetu mpya kimsingi zimetafsiriwa kutoka Kiarabu Sanifu cha Kisasa (MSA), kukiwa na uthibitishaji wa ziada kutoka kwa mgawanyo asilia wa Kiingereza. Sudanese-Flores inawezesha tafsiri kati ya Kiarabu cha Sudan na lugha zingine zote >200 katika FLORES, ikiwa ni pamoja na mwelekeo sita: MSA ↔ Kiarabu cha Sudan, Kiarabu cha Sudan ↔ Kiingereza na MSA ↔ Kiingereza. Dataset yetu mpya inahifadhi utofauti wa maeneo na aina ya sentensi zilizopo katika FLORES +, kuhakikisha uwakilishi mpana wa lugha na utamaduni.

Tunafanya majaribio ya MT ya zero-shot kwa kutumia mifano ya umiliki (GPT-4.1, Gemini 2.5 Flash) pamoja na mifano ya uzito wazi (LLaMA-3.3, Qwen-3) ili kusawazisha tathmini ya utendaji na uwezo wa kuzalishwa tena. Ubora wa tafsiri unatathminiwa kwa kutumia vipimo vya BLEU na ChrF, vikionyesha nguvu na udhaifu katika mwelekeo tofauti. Majaribio yetu yanaonyesha kuwa LLM zinashindwa kutafsiri kutoka Kiingereza hadi Kiarabu cha Sudan ikilinganishwa na MSA, na kushuka kwa utendaji kwa zaidi ya pointi 13.0 za BLEU. Matokeo yetu yanaangazia hitaji la kupanua uwezo wa tafsiri ya mashine kwa lugha na lahaja zenye rasilimali chache zaidi. Kwa kutoa Sudanese-Flores, tunatoa benchmark ambayo inawezesha utafiti unaoweza kurudiwa, inasaidia uundaji wa mifano jumuishi ya NLP ya lugha nyingi, na inachangia kupanua wigo wa NLP kwa lugha na lahaja zisizowakilishwa vya kutosha.

## 2 Kazi Zinazohusiana

Utafiti kuhusu Kiarabu cha NLP kwa kawaida umelenga MSA, mara nyingi ukipuuza aina za lahaja. Ingawa lahaja nyingi za Kiarabu za Kiafrika zinawakilishwa katika seti za data za kiwango kikubwa kama vile Flores-200 (NLLB-Team et al., 2022) na SIB-200 (Adelani et al., 2024) (Kiarabu cha Tunisia, Kiarabu cha Moroko, na Kiarabu cha Misri), Kiarabu cha Sudan hakijashughulikiwa. Kwa ujumla, Kiarabu cha Sudan kinawakilishwa vibaya hasa katika utafiti wa NLP kama vile MT, uchambuzi wa hisia na utambuzi wa usemi. Korasi za kidialekti zilizopo ambazo zinajumuisha Kiarabu cha Sudan (Jarrar et al., 2022) ni ndogo kwa kiasi na zimeundwa hasa kwa ajili ya uchanganuzi wa kimofolojia badala ya MT, jambo linaloangazia hitaji la seti kubwa zaidi za data zinazolenga tafsiri. Vilevile, takwimu nyingine kubwa za mafunzo ya awali zinazojumuisha lugha zaidi ya 400, kama vile FineWeb2 (Penedo et al., 2025) na MADLAD-400 (Kudugunta et al., 2023), hazijumuishi lahaja ya Kisudan.

p02-01.png

Jedwali la 1: Mifano ya sentensi kutoka Sudanese-FLORES. Katika safu ya Kiarabu cha Sudan, maneno mahususi ya lahaja yameangaziwa kwa herufi nzito ili kuonyesha tofauti za kiisimu kutoka MSA. Maneno haya yanaakisi chaguo za kimsamiati za kienyeji (k.m., زول ، الكدايس ، الشفع) na yanadhihirisha semi halisi za Kiarabu cha Sudan zilizonaswa katika seti ya data. Kwa mujibu wa ujuzi wetu, maneno haya yanatumika Sudan pekee.

## 3 Seti ya Data na Mpangilio wa Majaribio

## 3.1 Uundaji wa seti ya data

Sudanese-Flores iliundwa na mzungumzaji mmoja wa asili wa Kisudani, ambaye ni mzungumzaji wa lugha tatu (anazungumza Kiingereza, Kiarabu na lahaja ya Kisudani). Tafsiri hizo zinawakilisha lahaja ya Kiarabu cha Khartoum/Sudan ya Kati, ambayo inaeleweka sana kote Sudan na maeneo jirani. Seti ya data ina sentensi 1,012 katika seti ya DEV na sentensi 997 katika seti ya DEVTEST. Ingawa anazungumza kwa ufasaha katika lugha hizo tatu, kwa urahisi wa tafsiri, alitafsiri Kiarabu kwenda lahaja ya Kisudani kwa sababu zina uhusiano wa karibu. Katika kesi ambapo maandishi ya MSA yalikuwa na utata, chanzo cha Kiingereza kilishauriwa ili kuhakikisha kwamba maana ilihifadhiwa. Tafsiri hii ilichukua kati ya wiki tatu hadi nne, na maoni kutoka kwa wasemaji wengine wa asili wakati wa mchakato. Jedwali 1 linatoa mifano inayoonyesha tofauti kadhaa kati ya MSA na lahaja ya Kiarabu cha Sudan.

Zaidi ya hayo, sentensi 100 zilichaguliwa kwa nasibu kwa uhakiki na mzungumzaji asilia wa pili, ambaye alithibitisha kuwa kila sentensi ilihifadhi maana ya asili na kutumia Kiarabu cha Sudan asilia. Tunaona kwamba hakuna njia rasmi ya kuandika Kiarabu cha Sudani na baadhi ya herufi zina matamshi yaleyale. Tofauti hizi za uandishi hazisababishi matatizo yoyote katika uelewa, na wasomaji wanaweza kuelewa wazi maana ya sentensi zote.

## 3.2 Mpangilio wa Majaribio

Tuliagiza LLM mbili zinazoongoza katika hali zote mbili za zero-shot na few-shot (5-shots): GPT-4.1 na Gemini 2.5 Flash. Aidha, tunatathmini pia modeli kubwa za lugha zenye uzito wazi, zikiwemo Llama-3.3 na Qwen-3, ili kuboresha uzalishwaji na ufikiaji. Tunatumia prompt moja tu. Template ileile ya prompt inatumika kwa modeli zote na mwelekeo wote wa tafsiri. Ingizo tulilotumia ni rahisi sana, lililopatikana kutoka kwa makala ya AfroBench (Ojo et al., 2025):

p02-03.png

Kwa mifano michache, tuliongeza mifano mitano kutoka kwenye seti ya DEV kwenye prompt. Tunabainisha kuwa ingawa udokezaji kwa mifano unaweza kuboresha utendaji katika baadhi ya hali, pia unaweza kuathiri matokeo vibaya, hasa kwa tafsiri ya lahaja, ikionyesha kuwa udokezaji kwa mifano haulingani kwa uthabiti katika mielekeo yote ya tafsiri kwa Kiarabu cha Sudan.

p03-01.png

Jedwali 2: Utendaji wa tafsiri ya MT wa BLEU / ChrF++ kwenye Sudanese-Flores katika mielekeo sita ya tafsiri: lahaja za Kiarabu → Kiingereza (arb-eng & apd-eng), Kiingereza → lahaja za Kiarabu (eng-arb & eng-apd), na MSA↔Kiarabu cha Sudan (apd-arb & arb-apd). Matokeo yameripotiwa kwenye seti ya DEVTEST. Matokeo bora yameandikwa kwa herufi nzito na matokeo ya pili bora yamepigiwa mstari.

Tunatathmini mielekeo sita ya tafsiri ili kutathmini kikamilifu utendaji wa modeli: MSA↔Kiingereza, Kiarabu cha Sudani↔Kiingereza, na MSA ↔ Kiarabu cha Sudani. Maelekezo ya lugha yaliyoripotiwa katika Jedwali 1 yamepangwa kwa jozi ya chanzo-lengo na ni pamoja na mchanganyiko wote wa arb, apd, na eng.

## 3.3 Vipimo vya Tathmini

Tunapima ubora wa tafsiri kwa kutumia BLEU (SacreBLEU) (Post, 2018) na ChrF++ (Popović, 2017).

## 4 Matokeo na Mjadala

Jedwali 2 linaonyesha matokeo ya GPT-4.1 na Gemini 2.5 Flash pamoja na mifano ya uzito wa wazi (Llama-3.3 na Qwen-3) kwenye Sudanese-Flores katika mipangilio ya zero-shot na chache-shot katika mwelekeo sita wa tafsiri. Matokeo yanaripotiwa kwenye mgawanyo wa DEVTEST kwa kutumia vipimo vya BLEU na ChrF.

GPT-4.1 kwa ujumla hufanya vizuri zaidi kuliko Gemini 2.5 Flash

Katika mipangilio ya zero-shot, tunapata GPT-4.1 inaweza kutafsiri vizuri zaidi kuliko Gemini-2.5 Flash katika takriban mielekeo yote isipokuwa arb-apd. Katika mwelekeo wa apd-eng, pengo la utendaji katika pointi za BLEU ni zaidi ya +10, hata hivyo, katika eng-apd, ni chini. Ugunduzi huu unafanana na maoni ya AfroBench-Lite (Ojo et al, 2025)

LLM za wamiliki ni bora mara kwa mara kuliko LLM za wazi

Katika takriban mazingira yote, tunagundua LLM za umiliki kama vile GPT-4.1 na Gemini 2.5 Flash zina utendaji bora kuliko LLM za wazi kama vile Llama 3.3 70B na Qwen 3 80B.

Hata hivyo, kwa risasi chache, kuna kuongezeka kwa ufanisi kwa Llama 3.3 70B na angalau ongezeko la +2.0 kwa mwelekeo katika lahaja ya Sudan, hasa kwa mwelekeo wa arb-apd. Kwa upande mwingine, faida za Qwen 3 80B baada ya mifano michache si thabiti na mara nyingi ni ndogo.

Tafsiri kutoka Kiingereza hadi lahaja ya Sudan ni changamoto

Tunagundua pengo kubwa katika utendaji kati ya kutafsiri kutoka eng-arb na eng-apd, na kushuka kwa takriban pointi 17 za BLEU kwa GPT-4.1 na pointi 13 kwa Gemini-2.5 Flash katika mazingira ya zero-shot. Upungufu sawa umeonekana kwa mifano ya uzito wa wazi, ikionyesha kuwa tafsiri katika Kiarabu cha Sudani bado ni changamoto katika familia tofauti za mifano. Kwa ajabu, few-shot haionekani kusaidia sana ingawa kuna baadhi ya uboreshaji mdogo.

Tafsiri kutoka lahaja ya Sudan hadi Kiingereza inaonekana kuwa rahisi zaidi.

Kwa kuzingatia ufanano wa MSA na lahaja ya Kisudani, haishangazi kwamba LLM zinaweza kutafsiri kwa urahisi hadi Kiingereza. Ingawa utendaji ni chini kuliko wa MSA, ni wa juu kwa kiasi kinachojulikana (yaani, zaidi ya BLEU 32 na GPT-4.1 na zaidi ya BLEU 21 na Gemini). Mtindo huu ni thabiti katika mifano, ingawa utendaji bado ni chini ya tafsiri kutoka MSA.

Mifano michache haisaidii sana, na inaweza hata kudhuru utendakazi

Mwelekeo rahisi zaidi tunaopata ni kutoka MSA kwenda Kisudani, na kinyume chake. Hata hivyo, kwa mifano michache, wakati mwingine inasaidia katika mwelekeo wa apd-arb ilhali katika visa vingine inadhuru sana utendaji wakati wa kuzalisha Kiarabu cha Sudan. Hili linadokeza zaidi kwamba udokezaji kwa mifano haulingani kwa uthabiti katika pande zote za tafsiri kwa Kiarabu cha Sudan. Tunaacha uchunguzi zaidi wa mikakati ya prompting kwa kazi ya baadaye.

p04-01.png

Jedwali 3: Uchambuzi wa makosa ya ubora katika mwelekeo mbalimbali wa tafsiri. Kila ingizo linaonyesha sentensi ya chanzo, pato la mfano, marejeleo, aina ya kosa, na uchunguzi unaoelezea kutokuendana. Kutokuendana kwa lahaja maalum au la mtindo limeangaziwa katika safu ya uchunguzi; maneno maalum ya Sudan yameandikwa kwa herufi nzito katika pato la mfano.

## 5 Uchambuzi wa Makosa wa Kimaelezo

Ili kuelewa vizuri zaidi tabia ya mfano kwenye data za lahaja, tunafanya uchambuzi wa makosa kwa ubora kwa kutumia mifano inayowakilisha iliyonyeshwa kwenye Jedwali 3. Mfano huo unaonyesha halusinesheni ya mara kwa mara ya MSA wakati wa kutafsiri kutoka Kiarabu cha Sudan, ukiingiza fomu sanifu ambazo hazipo katika chanzo. Kwa matokeo ya Kisudan, makosa hasa yanahusisha ufahamu wa lahaja, ikiwa ni pamoja na chaguzi za maneno zisizolingana na kudhoofika kwa misemo maalum ya Kisudan au alama za kimaumbo, wakati maana ya msingi imehifadhiwa. Kwa ujumla, makosa ni kwa kiasi kikubwa ya kimtindo badala ya semantiki na huonekana zaidi katika maelekezo yanayohusiana na Kisudani kutokana na tofauti za lahaja na data ndogo ya mafunzo.

## 6 Hitimisho

Katika karatasi hii, tunatangaza Sudanese-Flores, kiwango kipya kinachopanua Flores-200 hadi lahaja ya Kiarabu cha Sudan. Tathmini zetu zinaonyesha wazi uhitaji wa benchmark kama hiyo, kwa kuwa LLM za sasa zinang'ang'ana kutokeza lahaja ya Wasudani, hasa zinapotafsiri kutoka Kiingereza ambacho pia ni lugha rasmi nchini Sudan.

## 7 Shukrani

Utafiti huu uliungwa mkono na msaada wa fedha wa Mila-Quebec AI Institute P2v5. Tunashukuru kwa msaada wa Siva Reddy katika mradi mzima.

## Mapungufu

Ingawa Sudanese-Flores inatoa benchmark muhimu kwa MT ya Kiarabu cha Sudan, ina vikwazo vya asili. Seti ya data ilitengenezwa hasa na mzungumzaji asilia mmoja, jambo ambalo linaweza kuzuia tofauti za lahaja, ingawa tulijumuisha uthibitisho kutoka kwa mzungumzaji asilia wa pili ili kuhakikisha uasilia. Ukubwa wa seti ya data (sentensi 2,009) ni mdogo, ukiwakilisha asili ya lahaja hii yenye rasilimali chache, lakini ni ya kutosha kwa kulinganisha na tathmini. Mkazo wetu kwenye lahaja ya Khartoum/Sudan ya Kati huhakikisha uelewa mpana kote Sudan, ingawa tofauti za kikanda zinaweza kuwepo. Hatimaye, imlaa ya Kiarabu cha Sudan haijasawazishwa kabisa, jambo ambalo linaweza kuathiri tathmini ya kiwango cha uso lakini halizuia uelewa wa maana.

## Masuala ya Kimaadili

Tunatanguliza ukamilifu wa lugha na utamaduni wa Kiarabu cha Sudan. Tafsiri zilifanywa na msemaji asilia na kuthibitishwa na msemaji asilia wa pili ili kuhakikisha usahihi na asili. Dataset haina taarifa binafsi zinazotambulika au maudhui nyeti. Watumiaji wanapaswa kuwa na ufahamu kwamba mifano ya MT inaweza kuzalisha upendeleo uliopo katika data zao za mafunzo; tathmini makini inashauriwa wakati wa kutumia mifano katika mazingira ya ulimwengu halisi yanayohusisha lahaja hii.

## Marejeo

David Ifeoluwa Adelani, Hannah Liu, Xiaoyu Shen, Nikita Vassilyev, Jesujoba O. Alabi, Yanke Mao, Haonan Gao, and En-Shiun Annie Lee. 2024. SIB-200: A simple, inclusive, and big evaluation dataset for topic classification in 200+ languages and dialects. In Proceedings of the 18th Conference of the European Chapter of the Association for Computational Linguistics (Volume 1: Long Papers), pages 226-245, St. Julian's, Malta. Association for Computational Linguistics.

Mustafa Jarrar, Fadi A. Zaraket, Tymaa Hammouda, Daanish Masood Alavi, and Martin Wählisch. 2022. Lîsan: Yemeni, iraqi, libyan, and sudanese arabic dialect corpora with morphological annotations. Preprint, arXiv:2212.06468. Accessed: 2025-12-20.

Sneha Kudugunta, Isaac Rayburn Caswell, Biao Zhang, Xavier Garcia, Derrick Xin, Aditya Kusupati, Romi Stella, Ankur Bapna, and Orhan Firat. 2023. MADLAD-400: A multilingual and document-level large audited dataset. In Thirty-seventh Conference on Neural Information Processing Systems Datasets and Benchmarks Track.

NLLB-Team, Marta R. Costa-jussà, James Cross, Onur Çelebi, Maha Elbayad, Kenneth Heafield, Kevin Heffernan, Elahe Kalbassi, Janice Lam, Daniel Licht, Jean Maillard, Anna Sun, Skyler Wang, Guillaume Wenzek, Al Youngblood, Bapi Akula, Loic Barrault, Gabriel Mejia Gonzalez, Prangthip Hansanti, and 20 others. 2022. No language left behind: Scaling human-centered machine translation.

Jessica Ojo, Odunayo Ogundepo, Akintunde Oladipo, Kelechi Ogueji, Jimmy Lin, Pontus Stenetorp, and David Ifeoluwa Adelani. 2025. AfroBench: How good are large language models on African languages? In Findings of the Association for Computational Linguistics: ACL 2025, pages 19048-19095, Vienna, Austria. Association for Computational Linguistics.

Guilherme Penedo, Hynek Kydlíček, Vinko Sabolčec, Bettina Messmer, Negar Foroutan, Amir Hossein Kargaran, Colin Raffel, Martin Jaggi, Leandro Von Werra, and Thomas Wolf. 2025. Fineweb2: One pipeline to scale them all — adapting pre-training data processing to every language. In Second Conference on Language Modeling.

Maja Popović. 2017. chrF++: Towards character and word n-gram F-score for automatic mt evaluation. In Proceedings of the Second Conference on Machine Translation, pages 568-575. Association for Computational Linguistics.

Matt Post. 2018. A call for clarity in reporting BLEU scores. In Proceedings of the Third Conference on Machine Translation: Research Papers, pages 186-191. Association for Computational Linguistics.
