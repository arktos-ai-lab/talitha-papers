> Machine translation (sw) of "On the Tolerance of Repetition Before Performance Degradation in Kiswahili Automatic Speech Recognition" by Kathleen Siminyu, Kathy Reid, Rebecca Ryakitimbo, Britone Mwasaru, Chenai Chair, https://aclanthology.org/2025.africanlp-1.3/, licensed Creative Commons Attribution 4.0 International (https://creativecommons.org/licenses/by/4.0/). Translation by Ernst van Gassen (Arktos AI Lab), made with open models (fix-deepseek-v4-pro, fix-qwen3.5-397b, glossary, madlad-7b, opus-mt, qwen3.6-27b); checked against the original by automated review, and sentences with errors were replaced by another open-model translation; not reviewed by a human; changes were made.

## Kuhusu Uvumilivu wa Kurudia Kabla ya Kushuka kwa Utendaji katika Utambuzi wa Usemi wa Kiswahili Kiotomatiki

Kathleen Siminyu, Kathy Reid, Rebecca Ryakitimbo, Britone Mwasaru, Chenai Chair

**Taasisi**  
Kathleen Siminyu† Kathy Reid‡ Rebecca Ryakitimbo#  
Britone Mwasaru⋆ Chenai Chair⋆  
†The Distributed AI Research Institute  
‡School of Cybernetics, Australia National University  
# Kuza STEAM Generation ⋆ Independent

## Muhtasari

Mifano ya kisasa ya utambuzi wa usemi wa kiotomatiki (ASR) kutoka mwanzo hadi mwisho inahitaji seti kubwa za data za sauti kwa ajili ya mafunzo. Mradi wa Mozilla Common Voice unakusanya rekodi za usomaji wa sauti kutoka kwa umati wa watu waliojitolea ili kushughulikia hitaji hili. Hata hivyo, mbinu hii mara nyingi husababisha matamshi mengi ya sauti kurekodiwa kwa kila sentensi iliyoandikwa.

Kwa kutumia data ya usemi ya Kiswahili, makala hii kwanza inachunguza ni kiasi gani cha marudio ya sauti katika matamshi kinachoruhusiwa katika seti ya mafunzo kabla ya uharibifu wa mfano kutokea, kisha inachunguza kiwango ambacho mbinu za uongezaji sauti zinaweza kutumiwa ili kuongeza utofauti wa sifa za usemi na kuboresha usahihi.

Tunagundua kuwa kurudia hadi uwiano wa sentensi 1 kwa rekodi 8 za sauti huboresha utendaji, lakini utendaji unapungua kwa uwiano wa 1:16. Pia tunagundua maboresho madogo kutoka kwa ufunikaji wa masafa, ufunikaji wa muda na uimarishaji wa tempo. Utafiti wetu unatoa mwongozo juu ya ujenzi wa seti ya mafunzo kwa wataalamu wa ASR, hasa wale wanaofanya kazi katika lugha zinazohitaji huduma zaidi.

## 1 Utangulizi

Utambuzi wa Kiotomatiki wa Usemi (ASR) ni mchakato wa kubadili usemi wa sauti kuwa maandishi (Washani na Sharma, 2015). Kazi hii imepata umuhimu na ongezeko la matumizi ya mifumo ya kompyuta na binadamu kupitia amri za sauti. Mifano ya kutambua usemi wa mwisho hadi mwisho (E2E) ina vipengele kadhaa vinavyochangia katika maendeleo ya mfumo kwa jumla. Hizi zinajumuisha mfano wa akustiki unaotoa kitengo cha akustiki (phone) chenye uwezekano mkubwa zaidi kulingana na sifa za akustiki za ishara ya ingizo, mfano wa lugha unaoweza kuwakilisha umbo la kiisimu la lugha, na hivyo kufafanua maneno katika lugha hiyo na uwezekano wao wa kutokea pamoja, na msamiati unaoelezea msamiati katika kiwango cha phone (Leino et al., 2015). Mifano hii inahitaji kiasi kikubwa cha data ya mazungumzo kwa ajili ya mafunzo.

Usahihi wa mifano ya ASR ya E2E hupimwa kwa kawaida kwa kutumia vipimo viwili - kiwango cha makosa ya maneno (WER) na kiwango cha makosa ya herufi (CER). WER na CER hufafanuliwa kama idadi ya uingizaji, utoaji na ubadilishaji wa maneno au herufi katika unukuzi, ikigawanywa kwa idadi ya maneno au herufi zinazolingana mtawalia (Kamath et al., 2019). WER hupima usahihi wa mfano wa lugha wakati CER hupima usahihi wa mfano wa akustiki. Tunakiri kwamba ufaafu wa vipimo hivi unapingwa kwa mujibu wa Aksënova et al. (2021).

Katika jitihada za kupunguza viwango vya makosa, jumuiya ya ASR inaendelea kudai kiasi kikubwa zaidi cha data kwa mifumo ya kuzoeza, ikienda kutoka saa 50 hadi 500 hadi 500 za usemi (Moore, 2003). Seti za data za utambuzi wa usemi zinajumuisha rekodi za usemi ambazo zinaambatana na maandishi au nakala zinazolingana. Hizi zinaweza kupatikana kwa kuchukua rekodi za sauti zilizopo, kuziandika, kuzigawanya katika sehemu fupi za sauti na kulinganisha rekodi na maandishi yao. Mchakato huu unaelezea uundaji wa seti ya data ya usemi wa hiari, ambao ni usemi unaotolewa na msemaji kwa njia isiyo rasmi, changamfu, isiyoandaliwa, na ya kawaida (Tucker na Mukai, 2023). Mikusanyiko ya data kama vile FAU Aibo Emotion Corpus (Batliner et al., 2008) ina mazungumzo ya hiari. Katika baadhi ya hali, hati au unukuzi huja kwanza kisha rekodi za sauti hutengenezwa kupitia wazungumzaji wakichochewa kusoma kwa sauti hati huku wakijirekodi, na kusababisha seti ya data ya hotuba iliyochochewa au iliyosomwa. Seti za data kama Multilingual LibriSpeech (Pratap et al., 2020) na Mozilla Common Voice (Ardila et al., 2019) ni mifano ya seti za data za hotuba iliyosomwa. Seti ya data ya Mozilla Common Voice (MCV) ni korasi ya usemi yenye lugha nyingi iliyotengenezwa kwa madhumuni ya Utambuzi wa Usemi wa Kiotomatiki (Ardila et al., 2019). Juhudi za ukusanyaji wa data zinatolewa kwa njia ya umati kabisa kupitia kuandaa na kushirikisha jamii za lugha.

Makala hii inaelezea kazi iliyojikita katika dataset ya lugha ya Kiswahili iliyopo kwenye MCV. Kiswahili ni lugha ya Kibantu iliyozungumzwa awali na Waswahili wa Afrika ya Mashariki. Ni moja kati ya lugha rasmi za Jumuiya ya Afrika Mashariki pamoja na kuwa lugha ya kitaifa ya Tanzania, Kenya, Jamhuri ya Kidemokrasia ya Kongo na Uganda. Kiswahili kina zaidi ya wasemaji milioni 200. Ni lugha ya Afrika inayozungumzwa zaidi.

Juhudi za kujenga dataset ya Kiswahili kwenye MCV, zimeelezwa kwa undani zaidi katika §3.1. Seti hii ya data ina korasi ya msingi ya maandishi yenye sentensi 134,653 za Kiswahili na kutoka hapo, zaidi ya vipande vya sauti 700,000 vimerekodiwa vikijumlisha jumla ya masaa 1,081 ya data ya sauti. Kuna wasemaji binafsi zaidi ya 1,454 ambao wamechangia sauti zao ili kuunda seti ya data hiyo. Ingawa juhudi hizi ni za kusifiwa, matokeo ya seti ya data kwa Kiswahili, MCV 16 katika baadhi ya kesi ina rekodi za sauti 16 zinazolingana na sentensi moja. Hizi ni mifano ya wasemaji tofauti waliorekodi wenyewe wakisoma sentensi moja kwa sauti.

Kazi hii ni kutusaidia kubaini njia bora ya kutumia seti yetu ya data katika kuzoeza kiolezo cha neva cha utambuzi wa usemi ambacho kinaweza kujumlisha vizuri. Hii seti ya majaribio inachunguza: 1) ni kiasi gani cha marudio ya sauti, kuhusiana na sentensi, kinaweza kujumuishwa katika seti ya data ya mafunzo, kabla ya hili kusababisha kuharibika kwa utendaji wa modeli ya matokeo, na 2) kama mbinu za uongezaji sauti zinaweza kutumika ili kupunguza marudio na kuongeza uanuwai (kasi ya kusema, kelele za chinichini na uingiliaji, kiwango cha sauti) ndani ya seti yetu ya data.

Tunagundua kuwa kurudia hadi uwiano wa sentensi 1 kwa rekodi 8 za sauti huboresha utendaji, lakini utendaji unapungua kwa uwiano wa 1:16. Aidha, mbinu mbalimbali za uongezaji data husababisha uboreshaji; uongezaji data kwa kuficha wakati ulisababisha uboreshaji wa hadi asilimia 4.2, uongezaji data kwa tempo ulisababisha ongezeko la hadi asilimia 3.36 na uongezaji data kwa kuficha masafa ulisababisha ongezeko la hadi asilimia 2.4.

## 2 Kazi za Awali

Tunakadiria kutokana na fasihi ya utambuzi wa usemi, hasa kutokana na maelezo ya uundaji wa seti za data za usemi zilizoibuliwa, ambazo zinalinganishwa na MCV, kama vile Librispeech (Panayotov et al., 2015) na Multilingual Librispeech (Pratap et al., 2020), kwamba katika mazingira bora ya data tunatarajia uwiano wa 1:1 wa sauti na nakala ya usemi ili kuhakikisha aina mbalimbali za kutosha za maudhui katika seti ya data. Katika seti hizi za data, data imetokana na vitabu vya sauti vilivyosomwa na kila kitabu kina rekodi moja tu ya sauti inayoambatana nacho.

Ingawa fasihi ya ujifunzaji wa mashine inapendekeza kwamba kadiri data inayopatikana kufunza mfumo inavyokuwa nyingi, ndivyo mfumo wa matokeo utakavyokuwa bora (Halevy et al., 2009; Brill, 2003), pia kuna fasihi inayoashiria kwamba, hasa katika hali za mafunzo yanayosimamiwa, sampuli zisizotosha kwa ajili ya kujifunza au kurudiarudia ndani ya seti ya data kutasababisha mfumo kuzidi kufaa wakati wa mafunzo (Ying, 2019). Ufaafu kupita kiasi ni tatizo katika ujifunzaji wa mashine chini ya usimamizi ambapo mfano hauwezi kujumlisha kwenye data zisizojulikana, hivyo kufanya kazi vibaya, licha ya kuonekana kujumlisha kwenye data zilizoshuhudiwa zinazopatikana katika seti ya mafunzo (Russell na Norvig, 2010).

Uongezaji data ni mkakati mwingine ambao unaweza kutumika kuzuia ufaafu kupita kiasi. Ongezeko la data ni mfanyizo wa data za sanisia kutoka kwa data zilizopo tayari (Ko et al, 2015). Rebai et al. (2017) wameonyesha kuwa mbinu za ujalizaji data zinaweza kutumika kwa hali ambapo data ndogo inapatikana kwa nia ya kurekebisha vielelezo vya data ili kuongeza kiasi cha data zoezi. Mbinu hizi pia hutumika kuboresha utendaji wa mifumo inayotokana nazo kwani hutumika kuleta anuwai katika data zoezi; vifuniko vya masafa na kidatu vinaweza kusaidia kufanya kielelezo kuwa imara zaidi kinapokabiliwa na kelele za chinichini na mwingiliano katika rekodi za sauti, nyongeza ya kidatu na tempo inaweza kutumika kuongeza 'wazungumzaji' zaidi kwenye seti ya data kwa kuongeza wazungumzaji wenye mifumo sawa ya utamkaji au kuunda wazungumzaji wenye mifumo mipya ya utamkaji, mtawalia (Zhang et al., 2023; Zevallos et al., 2022; Ying, 2019).

## 3 Mbinu

## 3.1 Ukusanyaji wa Data

Kuna hatua kadhaa katika mchakato wa ukusanyaji wa data juu ya MCV.

## 3.1.1 Uumbaji na Ukusanyaji wa Sentensi

Maandishi yaliyopo yanaweza kuongezwa kwenye jukwaa kwa sharti la kuwa katika uwanja wa umma. Haya ni mahitaji kwa sababu seti yote ya data ya MCV imetolewa chini ya leseni ya CC Zero (CC0). Hii ni leseni ya Creative Commons ambayo inaruhusu watengenezaji kuacha hakimiliki zao na kuweka kazi zao katika uwanja wa umma duniani kote. CC0 inaruhusu watumiaji tena kusambaza, kuchanganya, kurekebisha na kujenga juu ya nyenzo katika chombo au muundo wowote, bila masharti yoyote. Pale ambapo kuna maandishi yaliyopo yenye umiliki umetajwa kwa mtu binafsi au shirika, na wako tayari kuondoa haki hizi ili maudhui yaongezwe kwenye jukwaa, wanahitaji kusaini hati ya kuondoa haki inayompa MCV ruhusa. Katika kazi yetu, mipango na matukio ya jamii yamepangwa kusaidia uundaji wa maandishi asilia ya Kiswahili kwa kuongezwa kwenye jukwaa. Mfano mmoja ni ushirikiano na Hekaya Arts Initiative, kundi la waandishi lililopo Mombasa Kenya, ambao ulituwezesha kuandaa mfululizo wa mashindano ya uandishi. Maandiko yaliyowasilishwa kwenye mashindano yameongezwa kwenye jukwaa la MCV na washindi katika kila toleo walipewa tuzo.

p03-01.png

Kielelezo 1: Mhimili wa y unaonyesha idadi ya sentensi na mhimili wa x unaonyesha sauti zinazoambatana zilizorekodiwa kwa matukio katika seti iliyothibitishwa.

p03-02.png

Picha 2: Sawa na picha 1, mhimili wa y unaonyesha idadi ya sentensi na mhimili wa x unaonyesha sauti zinazohusiana zilizorekodiwa kwa sentensi. Katika hali hii, pamoja na idadi ya vipande ambavyo vimeidhinishwa, tunajumuisha vile ambavyo havijathibitishwa na vile ambavyo bado havijathibitishwa.

p03-03.png

Kielelezo 3: Chati ya pai inaonyesha asilimia ya sauti ambazo ama zimethibitishwa, zimebatilishwa - zimepata kura mbili au zaidi za kukataliwa - au bado hazijathibitishwa (yaani hazijathibitishwa) katika toleo la 16 la seti ya data ya MCV Kiswahili.

## 3.1.2 Uthibitishaji wa Sentensi

Sentensi hizi kisha zinahitaji kupitia mchakato wa uthibitishaji. Kila lugha inaweza kuwa na mahitaji tofauti kidogo kwa ajili ya uthibitishaji wa sentensi. Baadhi ya vigezo vya jumla vya ukaguzi ni pamoja na kuhakikisha kwamba tahajia na sarufi katika sentensi ni sahihi, kwamba ni ya kawaida na ya mazungumzo (inapaswa kuwa rahisi kusoma sentensi), kwamba hakuna matumizi ya vifupisho au akronimu na kwamba hakuna tarakimu katika maandishi ya chanzo. Hizi zote zinapaswa kuandikwa kikamilifu na katika muundo wa maandishi ili kuepuka utata wakati wa kusoma kwa sauti. Kila sentensi inahitaji angalau kura 2 za kuidhinisha ili kuongezwa kwenye jukwaa la MCV kwa ajili ya michango ya sauti.

## 3.1.3 Ukusanyaji wa rekodi za sauti

Wachangiaji wanaweza kuchagua kipengele cha 'Speak' kwenye jukwaa la MCV, ambapo sentensi moja kwa wakati inaonyeshwa na mchangiaji anaombwa kujirekodi akisoma kwa sauti. Sentensi mpya, zile ambazo bado hazina rekodi zinazoambatana nazo, zinapewa kipaumbele kwenye jukwaa. Mara baada ya kila sentensi kuwa na angalau rekodi moja inayoambatana nayo, sentensi huanza kuzungushwa tena. Ikiwa mchango wa sauti utakuja kwa kasi zaidi kuliko mchango wa maandishi, baadhi ya sentensi zitakuwa na sauti zaidi ya moja inayoambatana nazo. Jukwaa hili linafuatilia sentensi ambazo mchangiaji binafsi tayari amerekodi sauti, mradi tu ameingia katika akaunti yake. Kwa hiyo, kila mmoja atachangia rekodi moja tu ya sauti kwa kila sentensi. Katika tukio ambapo mchangiaji 'super' anatoa sauti kwa korasi nzima ya maandishi ya msingi, mchangiaji huyo ataanza kupewa sentensi za uchocheaji wa usemi ambazo tayari amerekodi sauti zake. Kwa hiyo inawezekana kwa sentensi moja kuwa na sauti zaidi ya moja inayoambatana nayo, inayotolewa na wasemaji tofauti. Inawezekana pia, ingawa ni nadra, kuwa na nakala za mzungumzaji mmoja akichangia sauti zaidi ya moja kwa sentensi moja. Vipengele hivi vya jukwaa vinaathiri sifa za seti ya data, kwa kuzalisha fursa ya kurudia. Katika kazi yetu ya kukusanya data kwa ajili ya Kiswahili, tulikabiliwa na changamoto kubwa katika upatikanaji wa data za maandishi mapema katika mradi. Juhudi zetu za kukusanya maandishi zilikuwa zikienda sambamba na juhudi za jamii kuchangia na kuthibitisha sauti. Tulijikuta tukipata hadi sauti 30 kwa kila sentensi kwa ajili ya maandiko ambayo yalipandwa kwenye jukwaa katika mwanzo kabisa kama inavyothibitishwa na picha 2, ambayo inaonyesha kiasi cha kurudia katika sentensi zote zinazopatikana na sauti zao zinazoambatana na picha 1, ambayo inaonyesha kiasi cha kurudia katika sehemu iliyothibitishwa ya dataset.

## 3.1.4 Uthibitishaji wa rekodi za sauti

Wachangiaji wanaweza kuchagua kipengele cha 'Kusikiliza' ambapo wataombwa kucheza sauti zilizorekodiwa tayari na kuzithibitisha, kwa kuzipa ishara ya kidole gumba juu, au kuzitupilia mbali, kwa kuzipa ishara ya kidole gumba chini, kulingana na ikiwa au sio sauti zinafaa vigezo vya ukaguzi vilivyotolewa. Hii inajumuisha kusikiliza kuhakikisha kuwa maudhui ya sauti yanalingana na maandishi yanayohusika, kwamba mzungumzaji anasikika vya kutosha na kwamba hasiti wala haigugumizi. Uthibitishaji huu ni muhimu wakati wa kuzalisha korasi ya utambuzi wa usemi kwa sababu utaathiri moja kwa moja ubora wa mifano iliyozalishwa. Ikiwa transkripti na rekodi ya sauti haziko sahihi, basi mfumo huwa na uwezekano mdogo wa kuwa sahihi. Kazi hii ya uthibitishaji inatolewa na umma na hufanyika katika matukio ya jamii. Kwa hiyo, washiriki si wanaisimu waliofunzwa au wataalamu wa lugha kwa kiasi kikubwa, wao ni wazungumzaji asilia wa lugha hiyo. Kwa kuzingatia utofauti wa wazungumzaji wa Kiswahili, na lafudhi mbalimbali zilizopo, ni muhimu kukusanya kundi la wathibitishaji wenye asili mbalimbali ili kuhakikisha kwamba utofauti huu unadumishwa katika seti ya data inayokusanywa kwa ajili ya ujifunzaji wa mashine. Tuligundua kuwa uthibitishaji wa sauti haupendelewi kama michango ya sauti katika shughuli zetu za jamii. Hii imesababisha asilimia 48.2 tu ya seti yetu ya data kupitia uthibitishaji (37% zilizothibitishwa na 11.2% zilizokataliwa), hadi toleo la MCV 16. Hii ni takriban masaa 400 ya data inayochukuliwa kuwa inafaa kutumika, yaani, iliyothibitishwa, ikilinganishwa na masaa 1081 yaliyopatikana. Kutokana na wasiwasi kuhusu ubora wa data ambayo haijathibitishwa, sisi hutumia tu data iliyothibitishwa na zaidi ya nusu ya data inayopatikana huachwa bila kutumika. Kielelezo 3 kinaonyesha kiwango cha uthibitishaji wa data ya Kiswahili katika toleo la MCV 16.

## 3.2 Uchakataji wa Awali wa Data

Seti ya data ya Kiswahili kwenye MCV 16 inakuja na faili saba:

validated.tsv - ina taarifa za sauti ambazo zimethibitishwa, yaani zimepata angalau kura 2 za kupendekeza

reported.tsv - ina habari kuhusu sentensi ambazo zimeripotiwa kuwa na makosa ya sarufi au uandishi, kuwa na lugha ya matusi, kuwa na lugha tofauti au kuwa vigumu kutamka

invalidated.tsv - ina taarifa za sauti ambazo zimepokea angalau kura 2 za kukataa, na chini ya kura mbili za kukubali

other.tsv - ina taarifa za sauti ambazo hazijathibitishwa wala kubatilishwa

train.tsv - ina orodha ya sauti zilizojumuishwa kama sehemu ya data zoezi

dev.tsv - ina orodha ya sauti zilizojumuishwa kama sehemu ya data ya uthibitishaji iliyotumika kuhakiki ujifunzaji wa modeli wakati wa mafunzo

test.tsv - ina orodha ya sauti zilizojumuishwa kama sehemu ya data ya majaribio

Katika kazi hii, tunatengeneza mgawanyiko wetu wa majaribio badala ya kutumia mgawanyiko wa mafunzo, maendeleo na majaribio uliopatikana na MCV. Tunafanya uamuzi wa kutumia tu mifano ambayo imethibitishwa, yaani, ile iliyoorodheshwa kwenye faili ya validated.tsv kama ilivyochunguzwa na kuthibitishwa na wasemaji wa Kiswahili. Kuna takriban masaa 400 ya data iliyothibitishwa katika seti ya data ya Kiswahili.

Tunachuja sehemu kadhaa ambazo zimeundwa hasa kwa madhumuni ya tathmini ya makundi fulani ya demografia. Hizi ni data za lahaja na anuwai zinazohusiana kwa karibu na Kiswahili: Kiunguja, Kibajuni, Kimakunduchi, Kimvita, Kipemba, Kitumbatu na Kiswahili cha Bara ya Tanzania (Kiswahili kutoka Tanzania ya Ndani). Sehemu hizi ndogo ziliendelezwa kupitia kufanya kazi na wanaisimu na wataalamu wa lugha, kazi ambayo imerekodiwa (Siminyu et al., 2022).

Tulichunguza hazina ya CorporaCreator iliyopo, zana ya mstari wa amri ya kuunda korasi za Mozilla Common Voice kwa matumizi katika kazi hii, hata hivyo haikutoa unyumbufu wa kukusanya seti zetu za tathmini, hasa jinsi zinavyopaswa kuwa kubwa. Tuligundua kuwa ingawa ni muhimu kuwa na uwezo wa kuchagua idadi ya kurudia kwa sauti zilizojumuishwa katika seti ya mafunzo, hii ilibadilisha muundo wa seti za maendeleo na majaribio katika kila tukio, tabia ambayo inafanya seti ya kwanza ya majaribio katika kazi hii isiweze kulinganishwa. Kwa hiyo tuliamua kuunda hati zetu wenyewe kwa ajili ya usindikaji wa awali wa data.

Tuligawanya data yetu katika seti 3, seti ya mafunzo, seti ya maendeleo na seti ya majaribio, kwa uwiano wa 60:20:20.

Katika kuunda seti zetu za mafunzo, maendeleo na majaribio, tunazingatia mambo kadhaa:

Sauti zote zinazolingana na sentensi moja lazima zionekane katika seti moja tu

Kwamba sauti zote zilizochangishwa na mzungumzaji mmoja lazima pia ziwe katika seti moja tu

Ambapo mzungumzaji mmoja anaweza kuwa amechangia sentensi moja zaidi ya mara moja, tunafuta matukio yanayorudiwa

## 4 Majaribio

## 4.1 Jaribio 1: Usawazisho wa Data Nyingi dhidi ya Kurudia Kidogo

Katika seti ya kwanza ya majaribio, tunazingatia maelewano katika kuunda seti ya mafunzo. Kwa upande mmoja, ongezeko la kurudia sauti, kuhusiana na sentensi moja, huunda data zaidi za mafunzo. Kwa upande mwingine, urudiaji wa rekodi za sauti kuhusiana na sentensi ya mtu binafsi unaweza kupunguza utendaji wa modeli ya matokeo kutokana na ufaafu kupita kiasi. Tunaongeza uwiano wa maandishi hadi sauti kufuata mwendeleo wa kijiometri hadi idadi ya juu ya marudio inayopatikana, katika hali hii 16, kwa nia ya kuchora kipinde kinachoweza kuonyesha matokeo na kubaini kama kuna kiwango ambapo data zaidi na marudio zaidi husababisha kushuka kwa utendaji katika miundo ya matokeo. Data imeundwa katika mipangilio ifuatayo;

1:1 - kila sentensi ikiambatanishwa na rekodi ya sauti 1

1:2 - kila sentensi ikiwa na rekodi mbili za sauti zinazohusiana nayo

1:4 - kila sentensi na rekodi nne za sauti zinazohusiana

1:8 - kila sentensi ikiwa na rekodi 8 za sauti zinazoandama

1:16 - kila sentensi ikiwa na rekodi 16 za sauti zinazoambatana

Tunatumia zana za Coqui AI Speech-to-Text (STT) kwa majaribio haya. Usanifu wa Coqui STT unajumuisha mtandao wa neva wa aina ya RNN wenye tabaka 5 zilizofichwa, ambapo tabaka tatu za kwanza na la tano si za mzunguko na hutumia kitendakazi cha kuamilisha cha rectified-linear (ReLu) kilichokatwa, huku tabaka la nne likiwa tabaka la mzunguko lenye mwelekeo pande mbili. Kazi ya hasara ya CTC inatumiwa na mtandao. Mfumo umeshirikishwa na mfano wa lugha wa N-gram. Ili kubaini mipangilio bora ya vigezo vya juu, tunafanya marudio kadhaa ya jaribio kwa ulinganifu wa 1:1 wa data na mipangilio ifuatayo:

-n_hidden: 1024, 2048, 5024

-reduce_lr_on_plateau: true

-plateau_epochs: 10

-plateau_reduction: 0.025, 0.05, 0.1

-early_stop: true

-es_epochs: 25

-es_min_delta: 0.01, 0.02, 0.05

-dropout_rate: 0.3

-epochs: 60 (kwa ajili ya utafutaji wetu wa kigezo-parameta)

Mara tu tunapochagua vigezo vya juu vinavyofaa kwa majaribio yetu, tunafanya mizunguko ya mafunzo kwa mipangilio tofauti ya uwiano wa sentensi hadi sauti; 1:1, 1:2, 1:4, 1:8 na 1:16. Kisha tunatumia alama bora kama msingi wa seti yetu ya pili ya majaribio.

## 4.2 Jaribio 2: Ongezeko la Data kwa Ajili ya Data Nyingi

Katika seti hii ya majaribio, tunataka zaidi kuchunguza mbinu zinazoturuhusu kutumia kwa ufanisi data inayopatikana kwetu, licha ya kurudia. Tunachunguza matumizi ya mbinu za usanisi wa data za sauti ili kuongeza kurudia baadaye kwa rekodi za sauti ikilinganishwa na sentensi ya mtu binafsi. Uongezaji ufuatao unatumika kwenye kurudia kwa rekodi za sauti:

Ongezeko la sauti hubadilisha sauti ya wimbi kwa kuipima kwenye mhimili wa masafa. Kwa kuhamisha kiwango cha sauti, tunajaribu kuongeza aina ya "wasemaji" katika seti ya data, (Bellettini na Mazzini, 2008) hasa inavyohusiana na umri ikizingatiwa mwelekeo potovu wa data inayopatikana kuelekea wasemaji wachanga (Shahnawazuddin et al., 2020)

Ongezeko la tempo hubadilisha kasi ya uchezaji kwa kupima wimbi kando ya mhimili wa muda. Hii itasaidia mifano yetu kuwa imara dhidi ya wasemaji wenye viwango tofauti vya kuzungumza (Ko et al., 2015)

Ongezeko la kufunika masafa huweka vipindi vya masafa ndani ya sampuli zilizoongezwa kuwa sifuri (kimya) katika masafa ya nasibu. Hii husaidia mfano kuwa imara unapokutana na kelele za mandhari na vurugu nyingine za sauti (Park et al., 2019)

Uongezaji wa kinyago cha muda huweka vipindi vya muda ndani ya sampuli zilizoongezwa kuwa sifuri (kimya) katika nafasi nasibu. Hii inaongeza aina kwa njia inayofanana na kifuniko cha masafa, kwa kufanya mifumo iwe imara dhidi ya kelele za nyuma na mwingiliano (Park et al., 2019)

Kwa jaribio hili, tunatumia data kutoka kwenye mpangilio wa "1:4" (sentensi 1 ikiwa na rekodi 4 za sauti zinazoambatana) na matokeo ya jaribio la kwanza kama msingi wetu, kwa sababu mpangilio huu unawakilisha kiasi kinachokubalika cha kurudia kabla ya data ya ziada kuwa na kelele.

p06-01.png

Picha 4: Viwango vya makosa ya herufi na viwango vya makosa ya maneno kwa mipangilio tofauti ya uwiano wa sentensi hadi rekodi za sauti. Hivi hupungua polepole kadiri marudio yanavyoongezeka hadi kufikia mpangilio wa 1:8, baada ya hapo kuna ongezeko.

Katika mpangilio huu wa majaribio, tukiwa na rekodi 4 za sauti zinazohusiana na sentensi moja, tunabadilisha uwiano wa rekodi asilia za sauti na rekodi za sauti zilizoongezwa data kama ifuatavyo:

3:1 - rekodi 3 za sauti katika muundo wake wa awali na rekodi ya mwisho ya sauti imeongezwa. Katika kesi hii 25% ya data imeongezwa.

2:2 - 2 sauti katika umbo lao la asili na 2 ya kurudia baadaye zimeongezewa. Katika kesi hii 50% ya data imeongezwa.

1:3 - sauti 1 iko katika umbo lake asilia na marudio 3 yanayofuata yameongezwa. Katika hali hii, 75% ya data imeongezwa.

Zana ya Coqui AI STT imetekeleza mtiririko wa kabla ya usindikaji wenye mbinu mbalimbali za kuongeza data. Kipengele hiki kinatuwezesha kuweka thamani ya uwezekano kwa kila mbinu ya kuongeza inayotumika. Kwa hivyo tunatumia thamani 0.25 kufikia mpangilio wa "3:1", 0.5 kufikia mpangilio wa "2:2" na 0.75 kufikia mpangilio wa "1:3"

Tunatumia vigezo vya juu bora vilivyochaguliwa katika jaribio la 1 kuendesha majaribio yetu.

## 5 Matokeo

Kielelezo 4 kinaonyesha matokeo ya seti ya kwanza ya majaribio katika 4.1. Inaonyesha WER na CER kwa mipangilio tofauti ya majaribio ya 'uwiano wa sentensi hadi sauti', yaani 1:1, 1:2, 1:4, 1:8 na 1:16. Tunaona kupungua taratibu katika WER na CER, jambo ambalo linapatana na matarajio yetu kwamba kwa data zaidi, utendaji wa jumla wa mifano unaboreka. Hii ni kweli hadi kwenye mpangilio wa 1:8, tunapofika kwenye mpangilio wa 1:16, utendaji unaonekana kushuka. Kushuka huku kwa utendaji kunaweza kuashiria ni kiasi gani cha marudio kinakubalika, ikionyesha kwamba matukio 16 ya sauti ya sentensi ileile ni mengi mno licha ya tofauti za ziada zinazoletwa na kila sauti inayofuata kusomwa na mzungumzaji tofauti. Kuchunguza kiasi cha data katika kila mpangilio kinaonyesha kuwa tofauti kati ya mipangilio ya 1:4 na 1:8 ni masaa 19 huku ile kati ya 1:8 na 1:16 ikiwa ni masaa 0.6, kama ilivyoelezwa katika picha 5. Tukichunguza nakala rudufu, tulipata ushahidi wa kelele. Sauti ambazo ziliingizwa kama nakala zaidi ya toleo la nne na la nane zilikuwa na uwezekano wa kupata kura chanya na kura hasi kutoka kwa mchakato wa uthibitishaji, kwa mfano, kura chanya 2 na kura hasi 1, au kura chanya 4 na kura hasi 3.

Jedwali la 1: CER iliyopatikana pamoja na mabadiliko ya asilimia (yaliyoashiriwa kama ∆) ikizingatiwa msingi wakati 25%, 50% na 75% ya data inapoongezwa kwa kutumia viongeza data vya kuficha masafa, kuficha muda, tempo na kidoto.

p07-01.png

p07-02.png

Picha 5: Kiasi cha data, kwa suala la masaa, kilichomo katika kila moja ya mipangilio ya 'uwiano wa sentensi hadi sauti' katika majaribio ya 4.1

Kisha tulitumia matokeo ya mpangilio wa majaribio wa 1:4 kama alama yetu ya msingi kwa kulinganisha katika seti ya pili ya majaribio ili kuondoa matukio hayo yenye utata.

Matokeo ya jaribio la pili yanaonyeshwa kwenye Jedwali 1. Tunapata kwamba uongezaji wa kinyago cha masafa ulisababisha mara kwa mara uboreshaji wa hadi 2.4% katika CER juu ya alama ya msingi iliyopatikana katika jaribio la kwanza. Hii inawezekana kutokana na tofauti kubwa ya mipangilio ya sauti iliyowakilishwa katika data, ikizingatiwa kuwa seti hii ya data imekusanywa kwa njia ya ushirikishaji wa umati kutoka kwa jamii. Inawezekana kwamba uongezaji wa kinyago cha masafa husababisha kutoweka kabisa kwa kelele katika sampuli za sauti na hivyo kuwezesha modeli kujifunza zaidi kutoka kwa usemi unaopaswa kunakiliwa.

Ongezeko la kinyago cha muda lilisababisha uboreshaji wa utendaji wakati 25% na 75% ya seti ya data ilipoongezwa, hadi 4.2%, lakini kupungua kwa utendaji wakati 50% ya seti ya data ilipoongezwa. Sawa na ufunikaji wa masafa, ufunikaji wa wakati husababisha kufutwa kwa hatua za wakati ambazo huenda zikawa na kelele.

Uongezaji wa tempo ulileta uboreshaji tu wakati 50% ya seti ya data ilipoongezwa na uongezaji wa pitch haukupelekea ongezeko lolote katika utendaji lakini ulionyesha kupungua kwa kushangaza kwa -224.42% wakati 25% ya seti ya data ilipoongezwa. Mhimili wa masafa ulipimwa kwa kipengele cha sauti cha 0.1 hadi 0.3, jambo ambalo linamaanisha kushushwa kwa kiasi kikubwa kwa sauti chini sana ya ile ya asili, hali iliyosababisha sauti kuwa za chini na huenda zisieleweke. Njia bora ingekuwa kubadili pitch hatua kwa hatua kwa oktavi, k.m. 0.5 kuchukua moja oktavi chini, 0.25 kuchukua mbili oktavi chini na 2.0 kuongeza pitch kwa oktavi moja.

Hakuna faida thabiti katika utendaji kwenye mipangilio yoyote ya ujalizaji data (25%, 50% au 75%), jambo linalotuongoza kwa hitimisho tena kwamba kuchagua aina sahihi ya ujalizaji data kulingana na data inayohusika ni muhimu zaidi. Kwa ujumla, tumeamua kwamba kuwa na data zaidi, licha ya kurudia-rudia, kunaweza kuwa na manufaa na kwamba uchaguzi wa mbinu ifaayo ya ujalizaji data unaweza kuongeza tofauti kubwa zaidi katika seti ya data na kuifanya iwe yenye manufaa zaidi.

## 6 Kazi za Baadaye

Kwa kuzingatia ugumu unaokabiliwa katika kutambua vyanzo vya data ya maandishi ya Kiswahili, kazi ya siku zijazo inaweza kuchunguza mbinu za uteuzi wa data kwa matamshi ya usemi na/au data ya maandishi. Hii inaweza kusaidia kuondoa upungufu wa data na kuruhusu ukusanyaji wa data ya maandishi uliolengwa vyema, na baadaye ukusanyaji wa data ya sauti kwa lugha zenye rasilimali chache. Zaidi ya hayo, kwa kuwa kuna data nyingi zinazopatikana ambazo hatukuweza kutumia kutokana na ukosefu wa uthibitishaji, tunahimiza juhudi za jamii za kuendelea kuthibitisha data hii. Pungufu moja la kazi hii ni kwamba majaribio yameendeshwa kwenye seti moja ya data na lugha moja, kazi hii ingenufaika kutokana na upanuzi wa kujumuisha lugha za ziada na seti za data kama ushahidi wa uwezo wa kujumlisha kwa mazingira ya ziada. Hatimaye, kutokana na upatikanaji wa baadhi ya data kwa ajili ya lahaja na aina zinazohusiana kwa karibu na Kiswahili, itakuwa nzuri kuona jinsi mfumo uliotengenezwa unavyofanya kazi unapofanyiwa tathmini ya mazungumzo kutoka lahaja na aina hizi.

## 7 Hitimisho

Katika makala hii, tulifafanua mbinu ya ukusanyaji wa data kwa usemi uliosomwa katika MCV na kuangazia kikwazo cha kuwa na matamshi mengi ya sauti yaliyorekodiwa kutoka sentensi moja iliyoandikwa wakati wa kuunda seti ya mafunzo ya ASR.

Ili kutathmini ni kiasi gani cha kurudia sentensi kinaruhusiwa, tulifundisha mifano kadhaa ya ASR kwenye data ya Kiswahili kwa kutumia uwiano tofauti wa sentensi kwa rekodi ya sauti, tukigundua kuwa uwiano wa 1:8 ni bora, huku utendaji ukishuka kwa 1:16. Zaidi ya hayo, tulifanya aina nyingi za kuongeza sauti, tukionyesha uboreshaji mdogo katika CER kwa kuongeza maski ya wakati (uboreshaji wa 4.20%) kwa kuongeza 25% na kuongeza tempo (uboreshaji wa 3.36%) kwa kuongeza 50%.

Hitimisho muhimu kwa wataalamu wa ASR, hasa wale wanaofanya kazi na lugha zenye rasilimali chache zilizo na data finyu ya usemi, ni kwamba inafaa kujumuisha sentensi zilizorudiwa katika seti ya mafunzo, hata hivyo uchaguzi wa uboreshaji bora wa sauti unategemea muktadha.

## Shukrani

## Maelezo

1 Utafiti huu ulifanyika wakati waandishi - Kathleen Siminyu, Rebecca Ryakitimbo, Britone Mwasaru na Chenai Chair - walikuwa wamejiunga na Mozilla Foundation.

2 Kiswahili kikipata umaarufu duniani kote https://africarenewal.un.org/en/magazine/swahili-gaining-popularity-globally

3 Seti ya data ya Mozilla Common Voice Kiswahili https://commonvoice.mozilla.org/sw/datasets

4 Leseni za Creative Commons https://creativecommons.org/about/cclicenses/

5 Mkataba wa Mchango wa Common Voice kwa Kazi Zilizopo Tayari https://drive.google.com/file/d/1Afxtf0L5Xumn8OCG3G1-EDJ9iFLByICs/view?usp=sharing

6 Common Voice na Hekaya Arts Initiative Zatangaza Washindi wa Mashindano ya Uandishi wa Kiswahili https://foundation.mozilla.org/en/blog/common-voice-hekaya-arts-initiative-announce-kiswahili-writing-competition-winners/

7 Tamasha la Common Voice Kiswahili laleta jamii pamoja ili kukuza dataset https://foundation.mozilla.org/en/blog/common-voice-kiswahili-festival-brings-community-together-to-grow-dataset/

8 Hifadhidata ya Github ya CorporaCreator https://github.com/common-voice/CorporaCreator

9 Coqui STT hazina ya Github https://github.com/coqui-ai/STT

## Marejeo

Alëna Aksënova, Daan van Esch, James Flynn, and Pavel Golik. 2021. How might we create better benchmarks for speech recognition? In Proceedings of the 1st Workshop on Benchmarking: Past, Present and Future, pages 22–34.

Rosana Ardila, Megan Branson, Kelly Davis, Michael Henretty, Michael Kohler, Josh Meyer, Reuben Morais, Lindsay Saunders, Francis M Tyers, and Gregor Weber. 2019. Common voice: A massively-multilingual speech corpus. arXiv preprint arXiv:1912.06670.

Anton Batliner, Stefan Steidl, and Elmar Nöth. 2008. Releasing a thoroughly annotated and processed spontaneous emotional database: the fau aibo emotion corpus.

Carlo Bellettini and Gianluca Mazzini. 2008. Reliable automatic recognition for pitch-shifted audio. In 2008 Proceedings of 17th International Conference on Computer Communications and Networks, pages 1–6. IEEE.

Eric Brill. 2003. Processing natural language without natural language processing. In International Conference on Intelligent Text Processing and Computational Linguistics, pages 360–369. Springer.

Alon Halevy, Peter Norvig, and Fernando Pereira. 2009. The unreasonable effectiveness of data. IEEE intelligent systems, 24(2):8–12.

Uday Kamath, John Liu, James Whitaker, Uday Kamath, John Liu, and James Whitaker. 2019. Automatic speech recognition. In Deep Learning for NLP and Speech Recognition, pages 369–404. Springer.

Tom Ko, Vijayaditya Peddinti, Daniel Povey, and Sanjeev Khudanpur. 2015. Audio augmentation for speech recognition. In Proc. Interspeech 2015, pages 3586–3589.

Katri Leino et al. 2015. Maximum a posteriori for acoustic model adaptation in automatic speech recognition. Master's thesis.

Roger K Moore. 2003. A comparison of the data requirements of automatic speech recognition systems and human listeners. In INTERSPEECH, pages 2581–2584.

Vassil Panayotov, Guoguo Chen, Daniel Povey, and Sanjeev Khudanpur. 2015. Librispeech: an asr corpus based on public domain audio books. In 2015 IEEE international conference on acoustics, speech and signal processing (ICASSP), pages 5206–5210. IEEE.

Daniel S Park, William Chan, Yu Zhang, Chung-Cheng Chiu, Barret Zoph, Ekin D Cubuk, and Quoc V Le. 2019. Specaugment: A simple data augmentation method for automatic speech recognition. arXiv preprint arXiv:1904.08779.

Vineel Pratap, Qiantong Xu, Anuroop Sriram, Gabriel Synnaeve, and Ronan Collobert. 2020. Mls: A large-scale multilingual dataset for speech research. arXiv preprint arXiv:2012.03411.

Ilyes Rebai, Yessine BenAyed, Walid Mahdi, and Jean-Pierre Lorré. 2017. Improving speech recognition using data augmentation and acoustic model fusion. Procedia Computer Science, 112:316–322.

Stuart J Russell and Peter Norvig. 2010. Artificial intelligence a modern approach. London.

S Shahnawazuddin, Nagaraj Adiga, Hemant Kumar Kathania, and B Tarun Sai. 2020. Creating speaker independent asr system through prosody modification based data augmentation. Pattern Recognition Letters, 131:213–218.

Kathleen Siminyu, Kibibi Mohamed Amran, Abdulrahman Ndegwa Karatu, Mnata Resani, Mwimbi Makobo Junior, Rebecca Ryakitimbo, and Britone Mwasaru. 2022. Corpus development of kiswahili speech recognition test and evaluation sets, preemptively mitigating demographic bias through collaboration with linguists. In Proceedings of the Fifth Workshop on the Use of Computational Methods in the Study of Endangered Languages, pages 13–19.

Benjamin V Tucker and Yoichi Mukai. 2023. Spontaneous Speech. Cambridge University Press.

Nitin Washani and Sandeep Sharma. 2015. Speech recognition system: A review. International Journal of Computer Applications, 115(18).

Xue Ying. 2019. An overview of overfitting and its solutions. In Journal of physics: Conference series, volume 1168, page 022022. IOP Publishing.

Rodolfo Zevallos, Nuria Bel, Guillermo Cámbara, Mireia Farrús, and Jordi Luque. 2022. Data augmentation for low-resource quechua asr improvement. arXiv preprint arXiv:2207.06872.

Yuanyuan Zhang, Aaricia Herygers, Tanvina Patel, Zhengjun Yue, and Odette Scharenborg. 2023. Exploring data augmentation in bias mitigation against non-native-accented speech. In 2023 IEEE Automatic Speech Recognition and Understanding Workshop (ASRU), pages 1–8. IEEE.
