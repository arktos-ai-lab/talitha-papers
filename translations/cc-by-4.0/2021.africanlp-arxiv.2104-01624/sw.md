> Machine translation (sw) of "Phoneme Recognition through Fine Tuning of Phonetic Representations: a Case Study on Luhya Language Varieties" by Kathleen Siminyu, Xinjian Li, Antonios Anastasopoulos, David Mortensen, Michael R. Marlo, Graham Neubig, https://arxiv.org/abs/2104.01624, licensed Creative Commons Attribution 4.0 International (https://creativecommons.org/licenses/by/4.0/). Translation by Ernst van Gassen (Arktos AI Lab), made with open models (fix-deepseek-v4-pro, fix-qwen3.5-397b, glossary, madlad-7b, opus-mt, qwen3.6-27b); checked against the original by automated review, and sentences with errors were replaced by another open-model translation; not reviewed by a human; changes were made.

## Utambuzi wa Fonimu kupitia Uboreshaji wa Mawakilishi ya Fonetiki: Utafiti wa Kesi kwenye Aina za Lugha ya Luhya

Kathleen Siminyu, Xinjian Li, Antonios Anastasopoulos, David Mortensen, Michael R. Marlo, Graham Neubig

**Taasisi**  
Kathleen Siminyu⋆  
Xinjian Li†  
Antonios Anastasopoulos‡  
David Mortensen†  
Michael R. Marlo#  
Graham Neubig†  
⋆Georgia Institute of Technology  
†Carnegie Mellon University  
‡George Mason University  
#University of Missouri  


## Muhtasari

Mifano iliyofunzwa mapema katika lugha nyingi imeonyesha ahadi kubwa ya kuboresha utambuzi wa usemi, hasa kwa lugha zenye rasilimali chache. Katika kazi hii, tunazingatia utambuzi wa fonimu kwa kutumia Allosaurus, mbinu ya utambuzi wa lugha nyingi inayotegemea ufafanuzi wa kifonetiki, ambayo inajumuisha maarifa ya kifonolojia kupitia tabaka la alofoni linalotegemea lugha ambalo linahusisha seti finyu ya foni za kimataifa na fonimu zinazojitokeza katika kila lugha. Ili kutathmini katika mazingira magumu ya ulimwengu halisi, tunakusanya seti za data za utambuzi wa foni kwa Bukusu na Saamia, aina mbili za kundi la lugha ya Luhya ya magharibi mwa Kenya na mashariki mwa Uganda. Kwa ujuzi wetu, hizi seti ya data ni ya kwanza ya aina yao. Tunafanya majaribio sawa kwenye data ya lugha ya Tangkhulic iliyoko hatarini, East Tusom, aina ya lugha ya Tibeto-Burman inayozungumzwa hasa nchini India. Tunachunguza utambuzi wa bila mifano na kwa mifano michache kwa kutumia uboreshaji kwenye seti za data za ukubwa tofauti (matamko 10 hadi 1000). Tunagundua kuwa uboreshaji wa Allosaurus, hata kwa matamko 100 tu, husababisha uboreshaji mkubwa katika viwango vya makosa ya fonimu.

## Maneno Muhimu

utambuzi wa sauti wa lugha nyingi, lugha zenye rasilimali chache, fonolojia

## 1. Utangulizi

Ingawa utambuaji wa usemi umefanya maendeleo makubwa, ASR juu ya lugha zenye maandishi machache sana bado ni kazi ngumu. Moja ya mwelekeo wenye matumaini zaidi katika usindikaji wa sauti wa rasilimali ndogo unahusisha mafunzo ya awali ya modeli, zote ili kuboresha ASR ya rasilimali ndogo yenyewe na kutumia ASR kama kazi ya msaada ili kuboresha matokeo katika mipangilio mingine ya kazi za rasilimali ndogo. Kwa mfano, Wiesner et al. [1] wanachunguza mafunzo ya awali kupitia tafsiri nyuma kwa ASR ya mwisho hadi mwisho, wakati Stoian et al. [2], Bansal et al. [3] wanatumia ASR kama kazi ya msaada ili kuboresha matokeo kwa tafsiri ya sauti hadi maandishi ya rasilimali ndogo. Hivi karibuni, Baevski et al. [4] walianzisha wav2vec 2.0, ambayo inaweza kutumika kufikia utendaji mzuri wa ASR kwa uboreshaji kwa kutumia sauti yenye unukuzi wa dakika 10 pekee. Zaidi ya hayo, mafunzo ya awali yameunganishwa na ujifunzaji wa lugha nyingi; Wang et al. [5] huboresha uhamishaji wa mafunzo kati ya lugha kwa ASR kwa tafsiri ya hotuba, wakati Hsu et al. [6] hutengeneza ASR kwa lugha tofauti kama kazi tofauti na kutumia algoriti ya meta-ujifunzaji isiyotegemea muundo (MAML) kujifunza vigezo mbalimbali vya mwanzo.

Hata hivyo, ujifunzaji bora wa lugha nyingi wa modeli za sauti na lugha ni mgumu, kutokana na tofauti za kimsingi kati ya lugha katika matamshi na msamiati mtawalia. Ili kusaidia kupunguza matatizo yanayosababishwa na tofauti za matamshi, Li et al. [7] hivi karibuni wamependekeza mfano (Allosaurus; maelezo katika §2), ambao unahesabu usambazaji wa foni unaotumika kwa lugha zote kwa kutumia enkoda sanifu ya ASR, kisha kubadilisha usambazaji huo kuwa usambazaji wa fonimu maalum kwa lugha. Fonimu ni sauti zinazowezesha utofautishaji wa msamiati katika lugha fulani; sauti halisi ni sauti zinazotamkwa kimwili (ambazo kwa kiasi kikubwa hazitegemei lugha); na alofoni ni seti ya sauti halisi zinazolingana na fonimu fulani. Njia hii ilionyesha matumaini kwa utambuzi kwenye seti za data ambazo mfano ulikuwa umefunzwa awali, na pia kwa urekebishaji bila mifano kwa lugha mpya, ambapo ilijaribiwa kwenye lugha ambazo hazikuwa na data zoezi.

Hata hivyo, katika mazingira halisi ya rasilimali chache, ni kawaida kuwa na kiasi kidogo cha data zoezi katika lugha ambayo tungependa kuirekebisha. Kazi yetu inachunguza swali hili: "ikiwa na modeli ya akustiki iliyofunzwa awali na kitambuzi cha foni kulingana na uwakilishi wa foni za ulimwengu, inaweza kubadilishwa kwa kasi gani ili kufanya utambuzi wa foni wa kutosha katika lugha mpya?" Ili kuchunguza swali hili, tunafanya utambuzi wa bila mifano na uboreshaji kwa kutumia seti za data zenye ukubwa unaobadilika kati ya matamko 10 na 1000. Kama mchango muhimu wa pili, tunakusanya seti za data za utambuzi wa foni kwa Bukusu na Saamia, aina mbili za Luhya, kundi la lugha za Kibantu zinazozungumzwa kwa kiasi kikubwa nchini Kenya na Uganda; kwa ujuzi wetu hizi ni seti za data za kwanza za aina yao. Kwa kutumia seti hizi za data tunafanya majaribio ya uboreshaji na kupata matokeo mazuri ya utambuzi bila mifano, na uboreshaji wa haraka kwa viwango vidogo sana vya urekebishaji, na kuonyesha faida ya uboreshaji wa uwakilishi wa fonetiki wa jumla kama njia ya kujenga mifano ya ASR yenye rasilimali ndogo sana. Pia tunafanya majaribio kama hayo kwenye seti ya data ya lugha iliyo hatarini mwa kutoweka ya Tangkhulic, East Tusom, aina ya lugha ya Tibeto-Burman inayozungumzwa sana nchini India.

Kwa kifupi, kwa kazi hii tunafanya:

kutoa benchmark ya utambuzi wa fonimu kwa Bukusu na Saamia, aina mbili za lugha za Luhya zenye uhaba wa rasilimali, pamoja na East Tusom, aina ya lugha ya Kitibeto-Kiburma iliyo hatarini kutoweka,

onyesha kwamba uboreshaji wa Allosaurus unaweza kusababisha kupungua kwa kiwango cha makosa ya simu (PER) kwa zaidi ya 40%, na

kuonyesha kuwa uboreshaji kwa mifano michache kwa kutumia tamko 100 pekee zilizonakiliwa unaweza kusababisha upungufu wa hadi 59% wa PER

## 2. Mbinu

## 2.1. Safu ya Allosaurus

Allosaurus, (Kielelezo 1; [7]), inajumuisha kisimbuzi kisichotegemea lugha na kitabiri cha fonimu, na tabaka la alofoni linalotegemea lugha na kazi ya hasara inayohusishwa na kila lugha. Mchanganyiko huu hufanya Allosaurus iwe inafaa kwa utambuzi wa fonimu wa lugha nyingi, kwa sababu inaruhusu kushughulikia fonimu wakati wa kuunda kielelezo cha sauti za msingi, tofauti na mifano mingine ya jadi ya lugha nyingi. Kisimbuzi kwanza hutoa usambazaji h ∈ R<sup>|Puni|</sup> juu ya orodha ya sauti za ulimwengu P<sub>uni</sub>, kisha tabaka la alofoni hubadilisha h kuwa usambazaji wa fonimu g<sup>i</sup> ∈ R<sup>|Qi|</sup> wa kila lugha. Tabaka la alofoni hutumia matriksi ya alofoni inayoweza kufunzwa W<sup>i</sup> ∈ R<sup>|Qi|×|Puni|</sup> kuelezea alofoni kwa njia inayofanana na matriksi ya saini S<sup>i</sup> = {0, 1}<sup>|Qi|×|Puni|</sup> ambayo inaelezea uhusiano wa sauti na fonimu katika kila lugha L<sub>i</sub>. Matriksi ya alofoni W<sup>i</sup> kwanza huanzishwa kwa S<sup>i</sup>, na inaruhusiwa kuboreshwa wakati wa mchakato wa mafunzo. Adhabu ya L2 inaongezwa ili kuadhibu mkengeuko kutoka kwa matriki asili ya sahihi S<sup>i</sup>. Tabaka la alofoni hukokotoa usambazaji wake wa logit g<sup>i</sup> kwa kutafuta utekelezaji wa alofoni unaowezekana zaidi katika P<sub>uni</sub> kwa kutumia maxpooling.

p02-01.png

Kielelezo 1: Allosaurus (mfano wa kutambua fonimu za lugha nyingi ulioandaliwa mapema) unatabiri juu ya orodha ya foni iliyoshirikishwa, kisha hutengeneza ramani ya fonimu za lugha maalum kwa kutumia tabaka la alofoni.

p02-02.png

ambapo g<sup>i</sup><sub>j</sub> ∈ R ni logiti ya fonimu ya j katika g<sup>i</sup> kwa lugha L<sub>i</sub>, w<sup>i</sup><sub>j,k</sub> ∈ R ni seli (j, k) ya matriksi ya alofoni W<sup>i</sup>, h<sub>k</sub> ∈ R ni logiti ya foni ya k katika h. Kwa angavu, ikiwa fonimu ya j ina sauti ya k kama alofoni, w<sup>i</sup><sub>j,k</sub> ingekuwa karibu na 1, vinginevyo w<sup>i</sup><sub>j,k</sub> ingekuwa karibu na 0. Kwa hiyo, logiti ya fonimu ya g<sup>i</sup><sub>j</sub> inaamuliwa na logiti kubwa zaidi ya alofoni h<sub>k</sub>. Usambazaji wa fonimu g<sup>i</sup> unapelekwa zaidi kwenye kazi ya hasara. Njia hii ya utabiri wa fonimu inaweza kutumika na mfumo wowote msingi wa ASR wa lugha nyingi. Hapa vigezo vinaboreshwa kwa kupunguza hasara ya CTC, Graves et al. [8], kwa lugha zote za mafunzo, pamoja na kuongeza urekebishaji wa tabaka la alofoni linalodhibitiwa na vigezo vya juu α.

p02-03.png

## 2.2. Utambuzi wa Foni za Kila Aina

Sio tu kwamba safu ya alofoni inaondoa fonimu mahususi za lugha, jambo ambalo linachangia uboreshaji wa uundaji wa kiusikivu wa lugha nyingi, bali pia muundo huu unatupa uwezo wa kutabiri fonimu za kiulimwengu zenyewe. Kwa kutumia mkakati wa greedy decoding juu ya usambazaji wa foni h, tunaweza kupata mfuatano wa foni ambapo foni zote Puni katika lugha za mafunzo ni wagombea. Pamoja na seti kubwa za lugha za mafunzo, orodha ya ulimwengu inafunika foni nyembamba za kawaida zinazotokea katika lugha nyingi.

Aidha, itifaki hii inaweza kuzingatia orodha za foni ambazo tayari zimeundwa kwa lugha nyingi duniani na wanaisimu. Kwa mfano, PHOIBLE [9] ni hifadhidata ya orodha za foni kwa lugha zaidi ya 2000 na lahaja, ikiruhusu modeli yetu kutumika kwa lugha hizi kwa kiwango fulani cha usahihi. Ikiwa orodha ya sauti za lugha L<sub>i</sub> ni P<sub>i</sub>, tunaweza kuzuia dekoda itoe sauti zilizo katika P<sub>i</sub> ∩ P<sub>uni</sub> pekee kwa kuchuja sauti nyingine. Wakati orodha ya ulimwengu P<sub>uni</sub> inashughulikia sauti zinazotumika mara nyingi zaidi duniani, tunaweza kutarajia kuwa P<sub>i</sub> ≈ P<sub>i</sub> ∩ P<sub>uni</sub>.

## 2.3. Uboreshaji wa Uwakilishi wa Kifonetiki wa Kijumla

Katika Li et al. [7], uwakilishi wa kifonetiki wa jumla ulijaribiwa katika mpangilio wa bila mifano, ambapo mfano ulitumika kama ulivyo kwenye lugha ambazo hazipo katika data zoezi. Hata hivyo, katika hali nyingi, kiasi kidogo cha data iliyolebeliwa kinapatikana katika lugha lengwa tunayotaka kutambua. Katika makala hii, tunapendekeza zaidi na kuonyesha matokeo ya uboreshaji wa uwakilishi wa kifonetiki wa jumla kama njia yenye ufanisi na wepesi ya kutumia data hii. Kulingana na aina ya unukuzi unaopatikana kwa lugha mpya (fonetiki au fonemiki), tunaweza kuboresha kwa kutumia tu tabaka la matokeo la fonetiki ya kila mahali linaloshirikiwa, au kuunda tabaka jipya la alofoni kwa lugha mpya na kutumia hasara maalum ya lugha. Katika kazi hii, tunaboresha kisimbuzi ambacho huzalisha usambazaji juu ya orodha ya foni za kimataifa.

Tunaboresha kwa kiwango kidogo cha ujifunzaji, 0.01, ili kuepuka kusahau kwa ghafla [10] kwa upeo wa epoka 250, na kuchagua mfano bora zaidi kulingana na seti ndogo ya uthibitisho. Tunatumia mteremko rahisi wa stokastiki wa gradienti kama kanuni ya uboreshaji.

## 3. Benchmark ya Utambuzi wa Fonimu kwa Aina za Lugha ya Luhya

Katika sehemu hii tunaelezea historia na vyanzo vya data kwa ajili ya benchmark zetu za utambuzi wa fonimu za Luhya na chanzo cha data kwa ajili ya benchmark ya East Tusom.

## 3.1. Usuli

Bukusu na Saamia ni wanachama wa kundi la Luhya la lugha takriban 25 za Kibantu. Ingawa lugha za Luhya huzungumzwa magharibi mwa Kenya na mashariki mwa Uganda, "Luhya" kwa kawaida hurejelea jamii ~ 19 za Kenya ambazo ziliunganishwa kisiasa katika nusu ya kwanza ya karne ya 20. Luhya inatumika kama lebo ya asili na lugha kwa kikundi hiki cha jamii ambazo ni tofauti kiutamaduni, kisiasa, na kilugha.

Pamoja, jamii za Luhya za Kenya zina idadi ya watu takriban milioni 6.8 na ni kikundi cha pili cha idadi kubwa zaidi cha kikabila nchini Kenya. Bukusu ni jamii kubwa zaidi ya Luhya nchini Kenya yenye zaidi ya watu milioni 1; kuna zaidi ya watu 85,000 wa jamii ya Saamia nchini Kenya, na wengine 279,000 nchini Uganda.

Marlo et al. [12] wanatoa ufafanuzi wa hivi karibuni wa lugha za Luhya, wakionyesha kwamba licha ya utofauti wao, aina za lugha za Luhya zina uhusiano wa karibu zaidi na nyingine kuliko na jirani zao wa karibu wa Kibantu upande wa magharibi na kusini. Utafiti wote wa kisasa wa lugha kama vile Mutonyi [13] na Botne et al. [14] juu ya Saamia unalenga lugha za jamii ndogo binafsi, ambazo kila moja inatambuliwa kuwa na umbo lake la kipekee la kuzungumza. Ikiwa kila aina ya lugha inapaswa kuzingatiwa kama "lahaja" au "lugha" ni suala la majadiliano, lakini angalia Angogo [15] kwa ajili ya utafiti wa uelewa wa kila mmoja kati ya aina za Luhya za Kenya.

Shughuli za awali za wamisionari ziliingiza mifumo ya kuandika inayoshindana kwa lugha za Luhya. Licha ya jitihada fulani za uainishaji, hakuna makubaliano ulimwenguni pote juu ya mikusanyiko ya uchapishaji ya kuandika namna zote za Luhya, ambazo ni tofauti kilugha na zenye mifumo tofauti ya sauti.

## 3.2. Upatikanaji wa Data

Kipengele ambacho hakina njia ya kuepukwa katika kufanya kazi kwa lugha zenye rasilimali ndogo ni kutambua data inayofaa.

Seti ya Data ya Hotuba ya Lugha Nyingi ya CMU Wilderness inajumuisha zaidi ya lugha 700 ikitoa sauti, maandishi yaliyolinganishwa na matamshi ya maneno. Saamia, moja ya aina za Luhya, inapatikana katika seti ya data ya CMU Wilderness. Kwa wastani kila lugha ina takriban masaa 20 ya maandishi ya sentensi. Habari huchimbwa kutokana na usomaji wa Agano Jipya kutoka kwa Biblia.is.

Mwandishi mwenza Michael Marlo, ambaye ana miradi ya ukusanyaji wa nyaraka zinazoendelea katika aina kadhaa za lugha ya Luhya, pia alitoa upatikanaji wa kurekodi kutoka kamusi yake isiyochapishwa ya Bukusu. Rekodi nyingi zinajumuisha matamshi mawili au zaidi ya neno lile lile. Vilevile, seti ya data ya East Tusom, inayoundwa na sauti zilizonukuliwa kutoka orodha ya maneno ya kulinganisha, ilifanywa ipatikane na mwandishi mwenza David Mortensen kupitia kazi yake ya utunzaji wa nyaraka za lugha hiyo.

## 3.3. Maandalizi ya Data

Saamia Data  
Hifadhi ya msimbo ya GitHub ya CMU Wilderness ina msimbo wa kupakua data moja kwa moja kutoka tovuti ya Bible.is kwani hawana ruhusa ya kusambaza tena data hii. Ina data za Saamia za masaa 18.2. Mafanano, mawimbi mafupi pamoja na unukuzi, yanaweza kisha kujengwa upya kwa kila lugha kutoka kwa toleo lililopachikwa lililopo katika hifadhidata ya GitHub.

Bukusu Data Rekodi za kamusi zina neno linalotamkwa mara kadhaa katika maumbo mbalimbali, kwa mfano rekodi za nomino hujumuisha vibadala vya neno kuu, maumbo ya umoja na wingi ya neno hilo huku vitenzi vikijumuisha vibadala vya neno kuu, umbo lisilokamilika na shina. Rekodi pia zinajumuisha viwakilishi, vivumishi, vielezi, nambari na viunganishi. Kamusi ina data ya masaa 3.7. Mchakato wa utayarishaji wa rekodi hizi ulijumuisha kutumia SoX kubadilisha kiwango cha sampuli na katika baadhi ya hali, usimbaji wa sampuli. Tulitumia chombo cha kugundua shughuli za sauti ya WebRTC kugawanya sauti kwenye kimya, na kwa mikono tukachunguza matokeo ili kuhakikisha kuwa sehemu zote na maandishi yalilingana vizuri.

Seti ya Data ya East Tusom: Seti hii ya data iliyochapishwa hivi karibuni, Tusom2021, ilitayarishwa hasa kwa ajili ya kazi ya utambuzi wa foni na hivyo haikuhitaji usindikaji wa awali. Kina dakika 55.3 za data ya sauti.

Ramani ya Tahajia-kwa-Foni Ingawa unukuzi wa Kibukusu na wa Kitusom-Mashariki ulikuwa tayari katika IPA, ilikuwa muhimu kutengeneza ramani ya tahajia kwa foni (IPA) kwa ajili ya Kisaamia ili kutuwezesha kupata unukuzi wa kifonetiki wa data zetu kwa kutumia Epitran [16]. Ramani hizi zilitengenezwa kwa kushirikiana na wataalamu wa lugha na zitatolewa kama nyongeza kwa Epitran IPA transcriber [16].

p03-01.png

Kielelezo 2: Ukubwa wa seti ya data dhidi ya mikondo ya PERs katika epoka ya mafunzo 40 kwa Bukusu, Saamia na Tusom Mashariki.

## 4. Majaribio

Migawanyiko ya majaribio iliyotumika kwa seti ya data ilikuwa kama ifuatavyo:

Bukusu: 6442 (mafunzo), 1001 (maendeleo), 2458 (majaribio)

Saamia: 7254 (mafunzo), 1000 (uthibitisho), 1500 (majaribio)

East Tusom: 1600 (mafunzo), 400 (uthibitisho), 392 (majaribio)

## 4.1. Mazingira ya Majaribio

Kwa kuzingatia mfano wa akustiki uliofunzwa awali na mtambuzi wa foni uliobuniwa kulingana na uwakilishi wa foni za kimatamshi, tunavutiwa na kuelewa ni data ngapi inayosababisha uboreshaji katika utendaji wa mfano kupitia uboreshaji. Kwa hivyo, tunaunda seti za data za ukubwa tofauti; 10, 25, 50,100,250,500 na 1000. Uteuzi huu wa ukubwa wa data unakusudiwa uongezeke kwa karibu mara mbili. Seti hizi za data zimenakiliwa kwa foni, kwa hivyo tunatathmini kwa kutumia kiwango cha makosa ya foni wakati wa uboreshaji wa lugha na kutumia seti ileile ya majaribio katika ukubwa tofauti wa seti za data kwa kila lugha. Uboreshaji wote unafanywa kwenye modeli moja kwa hivyo kwa kutumia kisimbuzi kilekile, LSTM iliyopangwa kwa pande mbili yenye tabaka 6 na ukubwa fiche wa 1024 katika kila tabaka. Uboreshaji katika kila mfano unafanywa kwa epoka 250, na zaidi ya hapo hatukugundua tofauti yoyote muhimu.

## 4.2. Matokeo ya majaribio

Jedwali 1 linaonyesha matokeo ya juu ya PER ya makisio katika hali mbalimbali; matokeo ya makisio ya bila mifano kwa kutumia modeli ya Allosaurus iliyofunzwa awali, matokeo wakati tabaka la alofoni linapozuiliwa kwa fonimu zinazopatikana katika lugha husika, matokeo bora baada ya uboreshaji kwa kutumia seti ya data ya ukubwa wa 100, matokeo bora baada ya uboreshaji kwa kutumia seti ya data ya ukubwa wa 1000 na matokeo baada ya uboreshaji kwa kutumia seti yote ya mafunzo ya seti ya data ya kila lugha. Tunahitimisha kuwa uboreshaji, hata kwa kutumia matamko 100 tu, husababisha uboreshaji mkubwa katika PER.

Picha 2 inaonyesha mabadiliko ya PER katika ukubwa mbalimbali wa seti za data wakati wa kipindi cha mafunzo cha 40 kwa lugha zote 3. Tunabainisha kuwa kama inavyotarajiwa, PER kwa ujumla hupungua kadiri ukubwa wa seti ya data unavyoongezeka, hasa kwa Saamia.

Kielelezo cha 3 kinaonyesha usahihi katika epoka za mafunzo kwa ukubwa wa seti ya data wa 10,100 na 1000. Katika aina zote (na wakati idadi ya kutosha ya matukio ya mafunzo inapatikana) uboreshaji huboresha PER haraka baada ya epoka chache. Tunabainisha kuwa seti ndogo za data za uboreshaji, za matukio 10 au 100 tu katika Bukusu na matukio 10 katika East Tusom, zinahitaji epoka chache tu za uboreshaji kufikia utendaji wake bora. Katika hali ya Bukusu, Picha 3 (juu) inaonyesha wazi kuwa PER za seti ya data za ukubwa 10 hadi 100 ni thabiti kidogo, hata zikionekana kushuka kadiri uboreshaji modeli unavyoendelea. Hii inawezekana kutokana na asili ya data, ambapo kila mfano wa mafunzo ni rekodi moja ya kamusi na kila sauti ina neno moja. Hii inamaanisha kuwa ukubwa wa seti ya data ni sawa na idadi ya maneno au tamko katika seti ya mafunzo, hivyo ukubwa wa seti ya data kutoka 10 hadi 100 una data ndogo sana. Tusom Mashariki inaonyesha tabia sawa na Bukusu kama ilivyoonyeshwa katika Kielelezo 3 (chini) labda kutokana na ukweli kwamba seti ya data pia imeundwa na matamshi ya mtu binafsi. Tunaona kuwa PER za seti za data zenye ukubwa wa 10 na 100 katika baadhi ya epoka za awali za mafunzo zinakuwa mbaya kidogo kuliko matokeo ya bila mifano na baseline iliyozuiliwa kwa lugha kabla ya kuboreshwa. Katika hali ya seti ya data yenye ukubwa wa 10, uboreshaji juu ya matokeo ya zero shot na msingi uliofungwa kwa lugha ni mdogo, hata hivyo wakati seti za data zinapokua, tunaanza kuona uboreshaji bora na epoka chache za mafunzo kabla ya kufikia hatua ya kusitisha mapema, epoka 45.

Jedwali 1: Uboreshaji wa Allosaurus (hata kwa kutumia tamko 100 pekee) husababisha uboreshaji mkubwa katika PER. Uboreshaji wa PER (∆) ulioripotiwa ni asilimia ikilinganishwa na baseline iliyowekewa vikwazo vya lugha.

p04-01.png

Uchunguzi wa mkono wa tofauti za matokeo ya seti ya majaribio ya mifano ya msingi na mifano iliyoboreshwa inaonyesha mifumo inayovutia. Mifano ya msingi ya Bukusu na Saamia hufanya vibaya kwenye vokali ndefu, ikitoa zile fupi; mfano wa Bukusu ulioboreshwa hurekebisha makosa haya katika zaidi ya kesi 400 (k.m. makosa ya i→i: hurekebishwa mara 119) na ile ya Saamia katika zaidi ya kesi 600 (k.m. makosa ya a→a: hurekebishwa mara 314). Mfano wa Saamia pia hufanya kazi vibaya kwa mchanganyiko wa konsonanti (k.m. makosa ya d→nd yanarekebishwa mara 294 na makosa ya n→nd yanarekebishwa mara 233). Mfano wa msingi wa Bukusu pia unaonekana kuchanganya majimaji (l, R na r), tatizo ambalo uboreshaji modeli unatatua kwa kiasi kikubwa. Kwa upande mwingine, mtindo ulioboreshwa unatambua zaidi irabu ndefu, na inaonekana kuwa na uwezekano mkubwa kidogo wa kuacha au kuingiza fonimu kwa udanganyifu.

Katika kisa cha East Tusom, modeli ya msingi inaonekana kutatizika kutofautisha irabu huku marekebisho mengi yaliyofanywa na modeli iliyorekebishwa kwa kina yakiwa ni kubadilisha irabu moja na nyingine. (mfano. o→u, a→o, e→i, a→õ)

## 5. Athari na Kazi ya Baadaye

Tunaonyesha kwamba uboreshaji wa muundo wa Allosaurus ni mkabala wenye matumaini kwa utambuzi wa foni kwa lugha zenye rasilimali chache zisizoonekana. Matokeo yanaonyesha maboresho juu ya msingi wenye vikwazo vya lugha kwa matukio machache kama 10 ya mafunzo (bila shaka, kutumia data zaidi ya uboreshaji husababisha maboresho zaidi).

Kazi ya siku zijazo inaweza kujumuisha urekebishaji wa vigezo vya muundo wa Allosaurus wenyewe, au mbinu za mafunzo za hali ya juu zaidi kama vile urekebishaji wa tabaka kwa tabaka wa kisimbuzi au tabaka za alofoni [17] na/au matumizi ya ujifunzaji-meta [6]. Zaidi ya hayo, kwa kuwa baadhi ya jozi za lugha zina uhusiano wa karibu zaidi kuliko nyingine, inaweza kuwa ya kuvutia kufanya majaribio ya uboreshaji modeli zaidi kwenye lugha nyingi kutoka kundi moja la lugha na kwa uboreshaji modeli mchanganyiko [18] ambapo tunachukua sampuli ya baadhi ya data kutoka data asilia na baadhi kutoka lugha lengwa. Hatimaye, kwa kuwa lugha nyingi, kama vile lugha za Luhya tulizozishughulikia hapa, ni za toni, itakuwa ya kuvutia kujumuisha toni katika mafunzo ya awali ya Allosaurus na kufanya utambuzi wa toni. Hatimaye, ingawa tunalenga utambuzi wa foni hapa, ingekuwa na faida kubwa kujumuisha mbinu zinazofanana katika mifumo kamili ya utambuzi wa usemi.

p04-02.png

Kielelezo 3: Usahihi wa Bukusu, Saamia na East Tusom juu ya epoka za mafunzo kwa ajili ya ukubwa wa seti ya data 10,100 na 1000. Kutokana na kuacha mapema katika kesi ya East Tusom, sisi tunatoa mchoro juu ya epoka 45 katika mfano huo na juu ya epoka 250 kwa ajili ya wengine.

## Maelezo

1 Msimbo wetu wa uboreshaji modeli na data zitachapishwa baada ya uchapishaji.

2 Tazama MacArthur [11] kwa taarifa ya hivi karibuni kuhusu historia ya Luhya ya kisasa.

3 Maelezo hapa: Sensa ya Kenya ya 2019. Iliyopatikana Machi 2020.

4 Maelezo hapa: Sensa ya Uganda ya 2002. Iliyopatikana Oktoba 2020.

5 Bible.is tovuti http://www.bible.is/

6 Hifadhidata ya GitHub ya CMU Wilderness https://github.com/festvox/datasets-CMU_Wilderness

7 SoX-Sound eXchange http://sox.sourceforge.net/

8 kiolesura cha Python kwa Kigundua Shughuli za Sauti cha WebRTC https://github.com/wiseman/py-webrtcvad

9 East Tusom hazina ya msimbo https://github.com/dmort27/tusom2021/tree/main/data

## 6. Marejeo

[1] M. Wiesner, A. Renduchintala, S. Watanabe, C. Liu, N. Dehak, and S. Khudanpur, "Pretraining by backtranslation for end-to-end asr in low-resource settings," arXiv preprint arXiv:1812.03919, 2018.

[2] M. C. Stoian, S. Bansal, and S. Goldwater, "Analyzing asr pretraining for low-resource speech-to-text translation," in ICASSP 2020-2020 IEEE International Conference on Acoustics, Speech and Signal Processing (ICASSP). IEEE, 2020, pp. 7909–7913.

[3] S. Bansal, H. Kamper, K. Livescu, A. Lopez, and S. Goldwater, "Pre-training on high-resource speech recognition improves low-resource speech-to-text translation," arXiv preprint arXiv:1809.01431, 2018.

[4] A. Baevski, H. Zhou, A. Mohamed, and M. Auli, "wav2vec 2.0: A framework for self-supervised learning of speech representations," arXiv preprint arXiv:2006.11477, 2020.

[5] C. Wang, J. Pino, and J. Gu, "Improving cross-lingual transfer learning for end-to-end speech recognition with speech translation," arXiv preprint arXiv:2006.05474, 2020.

[6] J.-Y. Hsu, Y.-J. Chen, and H.-y. Lee, "Meta learning for end-to-end low-resource speech recognition," in ICASSP 2020-2020 IEEE International Conference on Acoustics, Speech and Signal Processing (ICASSP). IEEE, 2020, pp. 7844–7848.

[7] X. Li, S. Dalmia, J. Li, M. Lee, P. Littell, J. Yao, A. Anastasopoulos, D. R. Mortensen, G. Neubig, A. W. Black et al., "Universal phone recognition with a multilingual allophone system," in ICASSP 2020-2020 IEEE International Conference on Acoustics, Speech and Signal Processing (ICASSP). IEEE, 2020, pp. 8249–8253.

[8] A. Graves, S. Fernández, F. Gomez, and J. Schmidhuber, "Connectionist temporal classification: labelling unsegmented sequence data with recurrent neural networks," in Proceedings of the 23rd international conference on Machine learning, 2006, pp. 369–376.

[9] S. Moran and D. McCloy, "Phoible 2.0," Jena: Max Planck Institute for the Science of Human History, 2019.

[10] R. M. French, "Catastrophic forgetting in connectionist networks," Trends in cognitive sciences, vol. 3, no. 4, pp. 128–135, 1999.

[11] J. MacArthur, Cartography and the Political Imagination: Mapping Community in Colonial Kenya. Ohio University Press, 2016.

[12] M. R. Marlo, R. Grollemund, T. Nguyen, E. Platner, S. Pribe, and A. Thein, "A phylogenetic classification of Luyia language varieties," in Proceedings of the 49th Annual Conference on African Linguistics, G. Sibanda, D. Ngonyani, and J. Choti, Eds. Berlin: Language Science Press, forthcoming.

[13] N. Mutonyi, "Aspects of Bukusu Morphology and Phonology," Ph.D. dissertation, Ohio State University, Columbus, OH, 2000.

[14] R. Botne, H. Ochwada, and M. Marlo, A grammatical sketch of the Lusaamia verb. Köln: Köppe, 2006.

[15] R. M. Angogo Kanyoro, Unity in diversity: A linguistic survey of the Abaluyia in Western Kenya. Vienna: Afro Publications, 1983.

[16] D. R. Mortensen, S. Dalmia, and P. Littell, "Epitran: Precision G2P for many languages," in Proceedings of the Eleventh International Conference on Language Resources and Evaluation (LREC 2018), N. C. C. chair), K. Choukri, C. Cieri, T. Declerck, S. Goggi, K. Hasida, H. Isahara, B. Maegaard, J. Mariani, H. Mazo, A. Moreno, J. Odijk, S. Piperidis, and T. Tokunaga, Eds. Paris, France: European Language Resources Association (ELRA), May 2018.

[17] J. Howard and S. Ruder, "Universal language model fine-tuning for text classification," arXiv preprint arXiv:1801.06146, 2018.

[18] G. Neubig and J. Hu, "Rapid adaptation of neural machine translation to new languages," in Proceedings of the 2018 Conference on Empirical Methods in Natural Language Processing. Brussels, Belgium: Association for Computational Linguistics, Oct.-Nov. 2018, pp. 875–880. [Online]. Available: https://www.aclweb.org/anthology/D18-1103
