> Machine translation (sw) of "Less can be More: Towards a Parameter-Efficient Fine-Tuning of Wav2Vec2 XLSR for Low-Resource Cape Verdean Creole ASR" by Mateus Neves Andrade, Mouhamadou Lamine Ba, Idy Diop, Arlindo Oliveira da Veiga, https://aclanthology.org/2026.rail-1.7/, licensed Creative Commons Attribution-NonCommercial 4.0 International (https://creativecommons.org/licenses/by-nc/4.0/). Translation by Ernst van Gassen (Arktos AI Lab), made with open models (fix-deepseek-v4-pro, fix-qwen3.5-397b, glossary, madlad-7b, qwen3.6-27b, rescue-deepseek-v4-pro); checked against the original by automated review, and sentences with errors were replaced by another open-model translation; not reviewed by a human; changes were made.

## Kidogo Inaweza Kuwa Zaidi: Kuelekea Urekebishaji Mahususi wenye Ufanisi wa Parameta wa Wav2Vec 2.0 XLSR kwa ASR ya Krioli ya Cape Verde yenye Rasilimali Chache

Mateus Neves Andrade, Mouhamadou Lamine Ba, Idy Diop, Arlindo Oliveira da Veiga

**Taasisi**  
Mateus N. Andrade1, Mouhamadou Lamine Ba2, Idy Diop2, Arlindo O. da Veiga1  
1University of Cape Verde, Cabo Verde  
2Université Cheikh Anta Diop, Sénégal  
,   
, 

## Muhtasari

Utambuzi wa Usemi wa Kiotomatiki (ASR) kwa lugha yenye rasilimali chache bado ni changamoto kutokana na data iliyofafanuliwa ndogo na tofauti kubwa za kiisimu. Katika kazi hii, tunachunguza mikakati ya urekebishaji yenye ufanisi wa vigezo kwa ASR ya Krioli ya Cape Verde kwa kutumia modeli ya Wav2Vec 2.0 XLSR. Tunatathmini athari za kugandisha tabaka kwa mpangilio kwenye utendaji wa modeli, uthabiti wa mafunzo, na ufanisi wa kikokotozi. Majaribio yaliyofanywa kwenye seti ya data mpya iliyokusanywa ya lahaja ya Santiago yanaonyesha kuwa urekebishaji kamili unafikia utendaji bora kabisa (WER 0.212, CER 0.120). Hata hivyo, mipangilio kadhaa ya kugandisha inafikia utendaji wa utambuzi unaolingana huku ikipunguza kwa kiasi kikubwa idadi ya parameta zinazoweza kufunzwa na kuonyesha muunganiko thabiti zaidi. Matokeo haya yanaangazia uwiano kati ya uwezo wa kubadilika na ufanisi, yakionyesha kuwa kugandisha kwa kuchagua kunaweza kutumika kama mkakati madhubuti wa udhibiti katika mazingira yenye rasilimali chache. Kazi hii inatoa maarifa ya kivitendo kuhusu urekebishaji wenye ufanisi wa parameta kwa lugha za Krioli zenye rasilimali pungufu.

## Maneno Muhimu

ASR, Wav2Vec 2.0, XLSR, Krioli ya Cape Verde, Lugha zenye Rasilimali Chache, Kugandisha Tabaka, Ufanisi wa Kikokotozi

## 1. Utangulizi

Teknolojia za Utambuzi wa Usemi Kiotomatiki (ASR) zimepata maendeleo ya ajabu katika miaka ya hivi karibuni, yakichochewa kwa kiasi kikubwa na ujifunzaji wa kina na miundo mikubwa iliyofunzwa awali kwa kujisimamia yenyewe (Sikasote and Anastasopoulos, 2022; Zhao and Zhang, 2022; Pindoh and Yonta, 2025). Hata hivyo, maendeleo haya yamenufaisha kwa kiasi kikubwa lugha zenye rasilimali nyingi (Grosman, 2021), wakati lugha zenye rasilimali chache na zisizo na nyaraka za kutosha zinaendelea kukabiliwa na mapengo makubwa ya utendaji (Dione, 2021; Yi et al., 2021). Tofauti hii inaonekana zaidi kwa lugha za Krioli (Macaire et al., 2022), ambazo mara nyingi zina sifa ya data chache zilizofafanuliwa, tofauti kubwa za lahaja, na ukosefu wa mikataba sanifu ya tahajia.

Krioli ya Cape Verde inadhihirisha changamoto hizi. Inapozungumzwa katika visiwa vingi, inaonyesha tofauti kubwa za kifonetiki, kileksika, na kitahajia kati ya lahaja. Aidha, ukosefu wa korasi kubwa za usemi zinazopatikana hadharani unachanganya uundaji wa miundo ya akustika na lugha (Valdman et al., 2015), na kufanya mafunzo ya moja kwa moja ya mifumo ya ASR ya mwanzo hadi mwisho kuwa yasiyotekelezeka na mara nyingi yasiyofaa. Katika muktadha huu, ujifunzaji hamishi kutoka kwa miundo ya lugha nyingi iliyofunzwa awali umeibuka (Caubrière and Gauthier, 2024) kama mkakati wenye matumaini kuwezesha ASR katika mazingira hayo yenye rasilimali duni.

Miundo ya hivi karibuni ya kujisimamia yenyewe, kama vile Wav2Vec 2.0 (Anidjar et al., 2024) na viendelezi vyake vya lugha nyingi (k.m., XLSR) (Grosman, 2021; Gulli et al., 2024; Dat et al., 2025), imeonyesha uwezo imara wa uhawilishaji kati ya lugha kwa kujifunza uwakilishi wa jumla wa akustika kutoka kwa kiasi kikubwa cha sauti zisizo na lebo. Hata hivyo, kuzibadilisha miundo hii kwa ufanisi kwa lugha yenye rasilimali chache bado ni tatizo la utafiti lililo wazi. Urekebishaji kupita kiasi unaweza kusababisha ufaafu kupita kiasi wa data ya mafunzo na muunganiko usio thabiti, huku ubadilishaji wenye vizuizi vikali unaweza kuzuia uwezo wa modeli wa kunasa sifa za kifonetiki na kiothografia mahususi za lugha.

Suluhisho linalozidi kuchunguzwa ni kugandisha tabaka kwa kuchagua (Eberhard et al., 2021; Pasula, 2025), ambapo vikundi vidogo vya tabaka za modeli iliyofunzwa awali huwekwa sawa wakati wa urekebishaji. Tafiti za awali zinapendekeza kuwa tabaka za chini husimba uwakilishi wa jumla wa kifonetiki-akustika ambao unaweza kuhamishwa kati ya lugha, ilhali tabaka za juu hunasa taarifa zaidi mahususi za lugha (Yosinski et al., 2014; Peters et al., 2019). Kugandisha tabaka za chini kwa hivyo kunaweza kufanya kazi kama utaratibu wa udhibiti fiche, kuboresha uthabiti wa mafunzo na kusaidia kupunguza ufaafu kupita kiasi katika mazingira ya rasilimali chache. Hata hivyo, kina na kiwango bora cha kugandisha, hasa kwa lugha za Krioli, bado havijachunguzwa vya kutosha.

Kwa kuzingatia uhusiano imara wa kihistoria na kiisimu kati ya Kireno na Krioli ya Cape Verde, miundo iliyofunzwa awali inatoa msingi wenye matumaini wa kuunda mifumo ya ASR kwa lugha hii yenye rasilimali chache. Kwa kujenga juu ya hili, tunachunguza mikakati ya ujifunzaji hamishi kwa ASR ya Krioli ya Cape Verde kwa kutumia modeli iliyofunzwa awali ya Wav2Vec2-large-XLSR. Kazi yetu inalenga hasa ugandishaji wa tabaka kwa mpangilio kama utaratibu wa kuboresha uthabiti wa mafunzo na ufanisi wa kikokotozi, ikichanganua athari zake kwenye muunganiko na usahihi wa mwisho wa utambuzi. Kwa lengo hili, tulifanya majaribio kwenye seti ya data mpya iliyokusanywa ya rekodi 1,787 za usemi zinazonasa tofauti nyingi za lahaja za Krioli ya Cape Verde. Tofauti na kazi za awali ambazo mara nyingi hutegemea tu kiwango cha makosa ya maneno (WER), mfumo wetu wa tathmini unajumuisha WER na kiwango cha makosa ya herufi (CER). Mbinu hii ya vipimo viwili inawezesha uchanganuzi wenye undani zaidi wa makosa ya tahajia na ya kiwango cha sehemu ndogo za maneno, jambo muhimu kuzingatia kwa lugha zenye tahajia isiyosanifishwa. Tunabadilisha kwa utaratibu kina cha tabaka zilizogandishwa ili kubaini mikakati ya urekebishaji ya vitendo inayosawazisha utendaji na uthabiti.

Makala hii inafanya michango miwili ya msingi. Kwanza, tunatanguliza seti ya data mpya, iliyokusanywa ya usemi kwa Krioli ya Cape Verde, ikiongeza kwenye mkusanyiko unaokua wa rasilimali kwa lugha zenye ushawishi wa Kiafrika. Pili, tunatoa mkakati wa urekebishaji uliothibitishwa kimajaribio na wenye ufanisi wa vigezo kwa miundo mikubwa ya usemi inayojisimamia yenyewe katika muktadha wa rasilimali chache.

Sehemu iliyobaki ya makala imeundwa kama ifuatavyo. Sehemu ya 2 inapitia kazi zinazohusiana kuhusu miundo ya usemi inayojisimamia yenyewe na mikakati ya urekebishaji yenye ufanisi wa vigezo kwa ASR ya rasilimali chache. Sehemu ya 3 inawasilisha seti ya data ya Krioli ya Cape Verde, muundo wetu wa msingi wa ASR, na mkakati wa kugandisha tabaka kwa ngazi uliopitishwa katika utafiti huu. Sehemu ya 4 inawasilisha na kujadili matokeo ya majaribio, ikishughulikia vipimo vya utendaji (WER, CER), uchanganuzi wa muunganiko, uchanganuzi wa makosa, na ubadilishanaji wa kikokotozi. Sehemu ya 5 inahitimisha makala na kueleza mwelekeo wa kazi ya baadaye.

## 2. Kazi Zinazohusiana

Maendeleo ya hivi karibuni katika ujifunzaji unaojisimamia yenyewe, hasa Wav2Vec 2.0, yameboresha kwa kiasi kikubwa utendaji wa ASR katika hali zenye vikwazo vya rasilimali. Kujifunza kuwakilisha hotuba kwa kujisimamia kimsingi kumebadilisha mandhari ya utambuzi wa moja kwa moja wa hotuba (ASR). Hasa, modeli kama vile Wav2Vec 2.0 zina uwezo wa kujifunza uwakilishi wa hali ya juu wa akustika fiche kutoka kwa korasi kubwa za usemi zisizo na lebo, ambazo baadaye zinaweza kurekebishwa vizuri kwa kutumia kiasi kidogo cha data zenye lebo. Dhana hii ya kujisimamia imesababisha maboresho makubwa katika utendaji wa ASR kwa kuwezesha ujifunzaji hamishi imara katika lugha mbalimbali na nyanja za matumizi (Baevski et al., 2020; Caubrière na Gauthier, 2024). Kujenga juu ya msingi huu, upanuzi wa kati ya lugha kama vile XLSR-53 na mrithi wake XLS-R umeonyesha zaidi uwezo mkubwa wa kujumlisha, hasa katika mazingira ya lugha yenye rasilimali chache, kwa kutumia mafunzo ya awali ya lugha nyingi ili kujifunza uwakilishi wa akustika usiotegemea lugha (Conneau et al., 2021). Maendeleo haya yanatoa motisha kubwa ya kuchunguza mikakati ya urekebishaji iliyolengwa ya modeli za mazungumzo zinazojisimamia kwa lugha zenye rasilimali chache, jambo ambalo ndilo lengo la mbinu iliyowasilishwa katika kazi hii.

Licha ya maendeleo haya, kufanya uboreshaji modeli kwa modeli kubwa zilizofunzwa awali kwenye seti ndogo za data zenye lebo huleta changamoto kubwa, ikiwa ni pamoja na ujifunzaji banifu, muunganiko usio thabiti, na kusahau kwa ghafla uwakilishi uliofunzwa awali, hasa wakati lugha lengwa inapoonyesha tofauti kubwa za kifonetiki au kiothografia. Tafiti za hivi karibuni zimesisitiza umuhimu wa mikakati ya uboreshaji modeli iliyodhibitiwa—kama vile kugandisha tabaka kwa kuchagua (Pasula, 2025) ili kupunguza athari hizi na kusaidia kupunguza ujifunzaji banifu katika mazingira ya utambuzi wa usemi yenye rasilimali chache (Kunze et al., 2022). Eberhard na Zesch (Eberhard et al., 2021) walifanya uchambuzi wa kimfumo wa kugandisha tabaka wakati wa kuhamisha modeli za ASR kwa lugha zenye rasilimali chache, wakionyesha kwamba kugandisha tabaka za chini kunahifadhi uwakilishi wa jumla wa akustika-fonetiki na kusaidia kupunguza ufaafu kupita kiasi. Kazi za awali zinapendekeza kwamba tabaka za chini za Transformer hunasa uwakilishi wa jumla wa akustika, wakati tabaka za juu zinahusiana zaidi na kazi maalum. Matokeo sawa yanaripotiwa na Pasula (Pasula, 2025), ambaye anaonyesha kwamba kugandisha kwa kuchagua kunaboresha kasi ya muunganiko na kupunguza viwango vya makosa katika majaribio ya ASR ya lugha nyingi kwa kutumia seti ya data ya MuST-C.

Sambamba na hayo, kazi kadhaa, kama vile (Severini, 2023), zinasisitiza umuhimu wa tathmini katika kiwango cha herufi kwa lugha zenye rasilimali chache. Ingawa Kiwango cha Makosa ya Maneno (WER) kinasalia kuwa kipimo kikuu katika ASR, Kiwango cha Makosa ya Herufi (CER) kinatoa ufahamu wenye undani zaidi kuhusu makosa ya tahajia na ya kiwango cha sehemu ndogo za neno, hasa kwa lugha zenye mifumo ya tahajia isiyosanifishwa (Kumar et al., 2025). Hili ni muhimu hasa kwa lugha za Krioli, ambapo tofauti za tahajia zinaweza kuongeza WER bila lazima kuakisi makosa ya utambuzi wa kifonetiki.

Utafiti kuhusu ASR kwa lugha za Krioli bado ni mdogo. Utafiti uliopo mara nyingi unalenga Krioli ya Haiti (Havard et al., 2025) au Krioli ya Mauritius na Krioli ya Guadeloupe (Macaire et al., 2022), huku michango michache zaidi ikishughulikia Krioli ya Cape Verde. Mbinu zilizoripotiwa kwa kawaida hutegemea seti ndogo za data na hazichunguzi kwa utaratibu mikakati ya urekebishaji kama vile kugandisha tabaka au usanifishaji wa kifonetiki. Kwa hiyo, kuna ukosefu wa mwongozo wa kitaalamu kuhusu jinsi bora ya kurekebisha miundo mikubwa ya ASR iliyofunzwa awali kwa lugha za Krioli.

Tofauti na kazi za awali, utafiti huu unachanganya kugandisha tabaka kwa kuchagua, ujalizaji data, na usawazishaji fonetiki laini ndani ya mfumo mmoja wa majaribio. Zaidi ya hayo, unatoa uchanganuzi wa pamoja wa WER na CER, unaowezesha tathmini kamili zaidi ya utendaji wa ASR katika mazingira yenye utata wa kiisimu na rasilimali chache.

## 3. Mbinu

Hapa tunaeleza kwa kina mbinu iliyotumika kuchunguza mikakati ya urekebishaji yenye ufanisi wa vigezo kwa ASR ya Krioli ya Cape Verde. Kwanza tunaeleza korasi ya usemi na hatua za uchakataji wa awali zinazotumika kwa data ya sauti na maandishi (Sehemu ya 3.1). Kisha tunawasilisha usanifu wa modeli ya msingi na mkakati wetu uliopendekezwa wa kugandisha kwa mpangilio (Sehemu ya 3.2). Mwishowe, tunaeleza mpangilio wa majaribio, ikijumuisha usanidi wa mafunzo, kipimo cha tathmini, na rasilimali za kikokotozi (Sehemu ya 3.3).

## 3.1. Seti ya Data na Uchakataji wa Awali

Sehemu hii inaeleza korasi ya usemi iliyotumika katika utafiti wetu na hatua za uchakataji wa awali zinazotumika kwa data ya sauti na maandishi ili kuzitayarisha kwa mafunzo ya modeli.

## 3.1.1. Korasi ya Krioli ya Cape Verde

Krioli ya Cape Verde ipo kama mwendelezo wa lahaja katika visiwa vyote vya Cape Verde, ikigawanywa kwa mapana katika makundi ya Sotavento (kusini) na Barlavento (kaskazini) (Veiga, 1995; Baptista, 2002). Ingawa zinashiriki kwa kiasi kikubwa leksimu inayotokana na Kireno, aina hizi hutofautiana katika utamkaji wa kifonetiki, mifumo ya kimofosintaksia, na mazoea ya kiothografia. Kukosekana kwa kiwango kamili cha kiothografia kilichounganishwa kunachangia zaidi tofauti baina ya lahaja (Veiga, 2004).

Seti ya data kwa ajili ya utafiti huu imechukuliwa pekee kutoka lahaja ya Santiago, aina maarufu ya kundi la Sotavento. Uchaguzi huu unachochewa na ukweli kwamba ni mojawapo ya aina zinazozungumzwa sana na zenye ushawishi mkubwa wa kiisimu, zinazotumiwa mara kwa mara katika vyombo vya habari na elimu, na kuifanya kuwa hatua ya kimantiki ya kuanzia kwa ajili ya maendeleo ya ASR. Korasi hii inajumuisha rekodi za usemi 1,787, zikiwa na jumla ya takriban masaa 2 ya sauti. Ingawa inalenga lahaja moja, inaonyesha tofauti kubwa ndani ya lahaja katika asili ya mzungumzaji, matamshi, na mazoea ya unukuzi. Kwa hiyo, inatoa jukwaa la majaribio lenye changamoto na la kweli kwa ajili ya kuunda miundo thabiti ya ASR, ikinasa kutopatana kwa kifonetiki na kwa tahajia kunakowakilisha hali za ulimwengu halisi kwa Krioli ya Cape Verde.

## 3.1.2. Usanifishaji wa Kifonetiki

Katika lugha zenye utofauti mkubwa wa tahajia, kama ilivyo katika hali yetu, mikakati ya usawazishaji mwepesi hutumika kwa kawaida ili kuboresha uthabiti wa kigawanyaji vipande na uthabiti wa ASR, hasa katika hali za rasilimali chache (Besacier et al., 2014; Lippmann, 1997). Kwa sababu hiyo, tulitekeleza hatua ya usawazishaji wa kifonetiki ili kuboresha uthabiti wa data kabla ya mafunzo. Kamusi maalum iliundwa ili kuoanisha tofauti za kawaida za tahajia na alama za matamshi kwa umbo sanifu la kifonetiki (k.m., kusawazisha maneno yenye alama tofauti za mkazo au tahajia mbadala kwa uwakilishi mmoja). Mchakato huu mwepesi wa usawazishaji unapunguza tofauti katika kiwango cha herufi, jambo ambalo lina manufaa hasa kwa uthabiti wa dekoda yenye msingi wa CTC na kwa kupata Kiwango cha Makosa ya Herufi (CER) chenye maana zaidi kwa kuzuia mfano usiadhibiwe kwa tahajia zisizo thabiti lakini zenye usawa wa kifonetiki.

## 3.1.3. Ujalizaji data

Ili kukabiliana na uhaba wa data na kuboresha uthabiti wa mfano dhidi ya tofauti za akustika, tulitumia ujalizaji data mtandaoni wakati wa mafunzo, kwa kufuata mbinu zilizoelezwa na (Huh et al., 2023). Ongezeko la data lilijumuisha mabadiliko ya muda, kama vile kubadilisha kasi ya usemaji, na kuongeza kelele ya chinichini ili kuiga mazingira tofauti ya akustika. Hili ni muhimu hasa kwa ASR ya Krioli, ambapo rekodi zilizopo mara nyingi huakisi utofauti mdogo wa akustika, na hurahisisha ujumlishaji bora kwa hali zisizoonekana.

## 3.2. Muundo na Mkakati wa Urekebishaji

Sehemu hii inaeleza kwa kina usanifu wa muundo wa msingi wa ASR na inatanguliza mkakati wetu wa kugandisha kwa mpangilio kwa ajili ya urekebishaji wenye ufanisi wa vigezo.

## 3.2.1. Muundo wa Msingi wa Modeli

Mfumo wetu wa msingi wa ASR umejengwa juu ya usanifu wa Wav2Vec 2.0 large-XLSR, muundo unaotegemea Transformer ulioundwa kwa ajili ya kujifunza kwa kujisimamia kwa lugha nyingi (tazama Kielelezo 1). Muundo huo huchakata mawimbi ghafi ya sauti kupitia kichimbuzi cha vipengele cha konvolisheni, ambacho huzalisha uwakilishi fiche wa akustika. Uwakilishi huu kisha huingizwa kwenye kisimbuzi cha Transformer chenye tabaka 24 ambacho huiga tegemezi za muda wa masafa marefu kwa kutumia mbinu za uangalizi-binafsi. Hatimaye, safu ya mstari ikifuatiwa na kichwa cha Uainishaji wa Kitambo cha Kiunganishi (CTC) hukadiria hali zilizofichwa zilizo katika muktadha kwa msamiati lengwa kwa ajili ya utabiri wa mfuatano.

Kulingana na utafiti wa awali uliolenga kuchagua uanzishaji wa modeli unaofaa zaidi (tazama Jedwali 1), majaribio yote yaliyofuata yalianzishwa kutoka kwenye kituo cha ukaguzi cha XLSR-CORAA. Modeli hii, iliyorekebishwa vizuri kwa Kireno kutoka kwenye msingi wa lugha nyingi wa XLSR-53, ilionyesha utendakazi wa ushindani wa moja kwa moja kwenye Krioli ya Cape Verde.

p04-01.png

Kielelezo 1: Mbinu ya Wav2Vec 2.0 (Baevski et al., 2020)

Ili kuhakikisha ulinganisho wa haki kati ya usanidi, usanifu wa msingi uliwekwa sawa katika majaribio yote.

Tathmini ya awali ilifanywa kwa kutumia seti mbili za majaribio zenye ukubwa na sifa tofauti:

Mpangilio wa Jaribio (TC) 1: faili 132 za sauti za Krioli katika umbizo la .mp3 (dakika 9 na sekunde 38, MB 13.1).

Usanidi wa Majaribio (TC) 2: faili 366 za sauti za Krioli katika miundo ya .mp3 na .wav (dakika 22 na sekunde 43, MB 32.6).

Tunatathmini modeli nne za Wav2Vec2.0 zilizofunzwa awali: W2V2-PT/EN/FR, seti ya Modeli za Lugha Moja kwa Kireno, Kiingereza, na Kifaransa (Jonatasgrosman/wav2vec2-large-xlsr-53*); XLSR-CORAA, modeli ya lugha nyingi iliyorekebishwa vizuri kwenye seti ya data ya Kireno ya CORAA (Edresson/wav2vec2-large-xlsr-coraa-portuguese); W2V2-960h, modeli kubwa iliyofunzwa awali na kurekebishwa vizuri kwa saa 960 za LibriSpeech (facebook/wav2vec2-large-960h); na W2V2-LV60, modeli kubwa iliyofunzwa awali kwa saa 60k za usemi (facebook/wav2vec2-large-lv60).

Majaribio haya yalitoa msingi wa kuchagua modeli ya msingi na kuanzisha mpangilio wa tathmini uliotumika katika uchambuzi uliofuata. Matokeo ya awali yalionyesha viwango vya juu vya CER, ambavyo baadaye vilihusishwa na kutokuwepo kwa usanifishaji wa maandishi na usimbuaji usio sahihi wa lebo zilizofichwa, kama inavyojadiliwa katika Sehemu ya 4.

p04-02.png

Jedwali la 1: Ulinganisho wa utendaji wa modeli za Wav2Vec 2.0 zilizofunzwa awali (za lugha moja na za lugha nyingi) kwa uteuzi wa modeli ya msingi.

p04-03.png

Kielelezo cha 2: Uwakilishi wa kidhana wa ujumla wa kiisimu katika tabaka za Wav2Vec 2.0 na athari zake kwa ugandishaji wa tabaka kwa kuchagua katika ASR ya Kikrioli.

## 3.2.2. Mkakati wa Ugandishaji ulio na Muundo

Mbinu yetu ya urekebishaji inachochewa na asili ya kihierarkia ya usanifu wa Wav2Vec 2.0 (tazama Kielelezo cha 2). Kulingana na matokeo ya Eberhard et al. (2021) kwamba tabaka za chini za Transformer hunasa vipengele vya jumla vya akustika-fonetiki, tunatumia mkakati wa ugandishaji wa kihierarkia unaotanguliza ugandishaji wa taratibu wa tabaka za juu. Ili kujaribu hili, tunatumia mkakati wa ugandishaji ulio na muundo ambao unabadilisha kwa utaratibu kina cha urekebishaji ili kuchambua usawa kati ya kuhifadhi uwakilishi thabiti uliofunzwa awali na kuwezesha urekebishaji wa kutosha kwa Krioli ya Cape Verde.

Kama inavyoonyeshwa katika Jedwali 2, tunafafanua usanidi kadhaa wa majaribio:

OF (Uboreshaji Modeli Kamili): Msingi ambapo vigezo vyote vya modeli (kichimbua sifa na Transformer) vinaweza kufunzwa.

FEF (Kichimbua Sifa Kimegandishwa): Ni kichimbua sifa cha kikonvolisheni pekee ndicho kilichogandishwa; tabaka zote 24 za Transformer zinafunzwa.

F > N (Ugandishaji Teuzi): Tabaka za Transformer 0 hadi N zinaweza kufunzwa, huku tabaka N+1 hadi 23 zikiwa zimegandishwa.

Mbinu hii iliyopangwa inaruhusu uchanganuzi unaodhibitiwa wa jinsi kina cha urekebishaji kinavyoathiri si tu usahihi wa utambuzi bali pia ufanisi wa kikokotoo na uthabiti wa muunganiko—masuala muhimu kwa uundaji wa ASR wa rasilimali chache.

p05-01.png

Jedwali 2: Usanidi wa ugandishaji teuzi, uwiano wa vigezo vinavyoweza kufunzwa, na muda wa mafunzo.

OF: Hakuna ugandishaji; FEF: Kichimbua sifa kimegandishwa; F>N: Tabaka za Transformer zilizo juu ya N zimegandishwa; TL: Tabaka Zinazoweza Kufunzwa.

## 3.3. Mpangilio wa Majaribio

Sehemu hii inaelezea usanidi wa mafunzo, vipimo vya tathmini, na rasilimali za kikokotoo zilizotumika kufanya majaribio yetu.

## 3.3.1. Mipangilio ya Mafunzo

Seti ya data iligawanywa katika seti za mafunzo na majaribio kwa kutumia mgawanyo wa 80/20 na mbegu nasibu isiyobadilika (seed=42) ili kuhakikisha uzalishaji tena. Seti ya majaribio ilitengwa kikamilifu na haikutumika wakati wa mafunzo au uundaji wa modeli, na hakuna mwingiliano kati ya sampuli za mafunzo na majaribio. Kwa kuzingatia ukubwa mdogo wa seti ya data, hakuna seti tofauti ya uthibitishaji iliyotumika.

Uchakataji wa awali ulitumika kwa kila mgawanyo kivyake. Mbinu za Ujalizaji data zilitumika kwa seti ya mafunzo pekee ili kuboresha uthabiti wa modeli, huku seti ya majaribio ikichakatwa bila ujalizaji ili kuhakikisha tathmini ya haki na isiyo na upendeleo. Matokeo yote yaliyoripotiwa ya WER na CER yanahesabiwa kwenye seti hii ya majaribio ambayo haijaonekana.

Ili kuhakikisha ulinganifu wa haki, modeli zote zilirekebishwa vizuri chini ya hali sawa za majaribio. Modeli zilifunzwa kwa jumla ya epoka 35 kwa kutumia kiboreshaji AdamW chenye kiwango cha ujifunzaji cha 5e-5 na ukubwa wa kundi wa 8. Uchaguzi wa modeli ulitegemea mienendo ya mafunzo kutokana na ukubwa mdogo wa seti ya data. Vipengele vingine vyote vya parameta juu vilihifadhiwa katika maadili yao ya chaguo-msingi kama ilivyoelezwa katika utekelezaji wa awali wa Wav2Vec 2.0.

## 3.3.2. Vipimo vya Tathmini (WER, CER)

Tunatathmini utendaji wa modeli kwa kutumia vipimo viwili vya kawaida vya ASR: Kiwango cha Makosa ya Maneno (WER) na Kiwango cha Makosa ya Herufi (CER). WER hupima idadi ya ubadilishaji, ufutaji na uingizaji wa kiwango cha neno unaohitajika ili kulinganisha dhana na unukuzi wa rejeleo. Ingawa WER ndicho kipimo kikuu cha ASR, CER hutoa uchanganuzi saidizi wenye undani zaidi kwa kufanya kazi katika kiwango cha herufi.

Kwa kuzingatia utofauti mkubwa wa tahajia na ukosefu wa mfumo sanifu wa uandishi wa Krioli ya Cape Verde, CER ni muhimu hasa. Inaturuhusu kutathmini uwezo wa modeli wa kujifunza kanuni za kifonetiki na za sehemu ndogo za maneno, hata wakati unukuzi wa kiwango cha neno haufanani. Mbinu hii ya metriki mbili inawezesha tathmini kamili zaidi ya jinsi mikakati yetu ya urekebishaji inavyoathiri usahihi wa kileksika na uthabiti wa kiwango cha herufi.

## 3.3.3. Rasilimali za Kikokotoo

Majaribio yote yalifanywa kwa kutumia Google Colab kama jukwaa la kikokotoo. Mazingira ya maunzi yalijumuisha GB 53 za RAM ya mfumo, GB 22.5 za kumbukumbu ya GPU, na GB 235.7 za nafasi ya diski inayopatikana. Usanidi huu ulitoa rasilimali za kutosha kurekebisha vizuri modeli kubwa za usemi zilizofunzwa awali huku ukidumisha hali thabiti za majaribio katika usanidi wote wa kugandisha.

## 4. Matokeo na Mjadala

Matokeo ya majaribio yaliyowasilishwa katika sehemu hii yanaakisi moja kwa moja dhana za usanifu zilizoletwa katika Sehemu ya 3.2.2. Kwa kugandisha hatua kwa hatua tabaka za chini za Transformer huku kitoa sifa kikibaki kimegandishwa katika usanidi wote, tunatenga athari ya urekebishaji wa kiwango cha Transformer na kutathmini ushawishi wake kwenye mienendo ya mafunzo na utendaji wa utambuzi.

Kama ilivyochorwa katika Picha 3, mnyororo wa majaribio unachanganya mikakati ya kuongeza data, uchambuzi wa mfanano, na ukaguzi wa kina wa makosa. Ingawa ujalizaji unatumika kuboresha uthabiti, hauleti utofauti wa kiwango cha kikoa au kiwango cha mzungumzaji kwa upande wa utofauti wa kikoa au mzungumzaji. Seti ya data inabaki kuwa na mipaka katika suala hili, kwani inatoka kwenye kikoa na mchapishaji mmoja, kama ilivyojadiliwa katika Sehemu ya 6. Mbinu hii iliyopangwa inasaidia tathmini ya ngazi mbalimbali ya utendaji wa ASR, ikijumuisha WER, CER, na usambazaji wa aina za makosa, ambayo ni muhimu hasa kwa lugha zenye utofauti mkubwa wa kiothografia na kifonetiki.

Tathmini inazingatia mienendo ya mafunzo, usahihi wa utambuzi, na uthabiti, ikitumia hasara ya uthibitishaji, kiwango cha makosa ya maneno (WER), na kiwango cha makosa ya herufi (CER) kama vipimo vya msingi.

p06-01.png

Kielelezo 3: Mikakati ya Majaribio ya Uboreshaji wa Mfano wa Wav2Vec2-large-XLSR

p06-02.png

Kielelezo 4: Mabadiliko ya Hasara ya Uthibitishaji

## 4.1. Mienendo ya Mafunzo na Hasara ya Uthibitishaji

Kielelezo 4 kinaonyesha mabadiliko ya hasara ya uthibitishaji katika usanidi wote wa kugandisha. Miundo isiyo na tabaka zilizogandishwa huonyesha kupungua kwa haraka kwa hasara wakati wa epoka za mwanzo za mafunzo, na kufikia thamani za ushindani kwa ujumla. Hata hivyo, tabia hii inaambatana na mizunguko yanayoonekana katika epoka za baadaye, ikionyesha uthabiti uliopungua wa mafunzo na uwezekano mkubwa wa ufaafu kupita kiasi.

Kinyume chake, miundo yenye kugandisha tabaka kwa kuchagua huonyesha mwelekeo laini wa hasara na mifumo thabiti zaidi ya muunganiko. Usanidi wenye kugandisha kwa wastani (takriban tabaka 5–11 zilizogandishwa) hufikia thamani za hasara ya uthibitishaji zinazolingana na msingi usiogandishwa huku zikionyesha tofauti ndogo sana. Kugandisha kwa kiasi kikubwa (zaidi ya tabaka 12), ingawa kuna manufaa kwa muunganiko thabiti, husababisha hasara ya uthibitishaji iliyo juu kidogo, ikipendekeza uwezo uliopungua wa kubadilika.

Matokeo haya yanaunga mkono dhana kwamba kugandisha tabaka za chini huhifadhi uwakilishi wa akustika uliofunzwa awali huku kukipunguza masasisho ya vigezo kupita kiasi ambayo yanaweza kuyumbisha mafunzo katika mazingira yenye rasilimali chache.

p06-03.png

Kielelezo 5: Mabadiliko ya WER kwa Usanidi

## 4.2. Utendaji wa Kiwango cha Makosa ya Maneno (WER)

Kielelezo 5 kinaonyesha mabadiliko ya WER katika vipindi vya mafunzo kwa usanidi wote wa kugandisha. Msingi unaoweza kufunzwa kikamilifu (0F) huungana haraka na kufikia WER kamili ya chini kabisa (0.212). Hata hivyo, mwelekeo wake unaonyesha mtetemo mkubwa zaidi katika vipindi vya baadaye ikilinganishwa na usanidi kadhaa uliogandishwa kwa kuchagua.

Miundo inayotumia kina cha wastani hadi kirefu cha kugandisha (F>14–F>15) inafikia thamani za mwisho za WER zinazokaribia kufanana (0.213), zikitofautiana na msingi kwa 0.001 pekee. Misanidi kama vile F>12 na F>13 inabaki na ushindani (0.219–0.222), wakati kugandisha kwa nguvu zaidi (F>3–F>6) kunasababisha uharibifu dhahiri wa utendaji.

Matokeo haya yanaonyesha kuwa kugandisha kwa mpangilio wa hierarkia si bora kuliko urekebishaji kamili katika WER kamili. Badala yake, inafikia usahihi wa utambuzi unaolinganishwa huku ikipunguza kwa kiasi kikubwa idadi ya vigezo vinavyoweza kufunzwa na kuonyesha muunganiko thabiti zaidi. Pengo dogo la utendaji kati ya 0F na F>14–F>15 linapendekeza kwamba urekebishaji kamili wa tabaka zote za Transformer si lazima kabisa kwa utambuzi shindani wa kiwango cha neno katika mazingira haya yenye rasilimali chache.

Tofauti kati ya hasara ya uthibitishaji na WER inaonyesha zaidi kwamba tofauti ndogo katika thamani za lengo la uboreshaji hazibadiliki kila wakati kuwa maboresho yenye maana katika usahihi wa utambuzi, hasa katika lugha zenye kubadilika kiisimu na zisizo sanifu kimaandishi.

## 4.3. Utendaji wa Kiwango cha Makosa ya Herufi (CER)

Tathmini ya kiwango cha herufi hutoa ufahamu saidizi katika tabia ya uundaji wa kiwango kidogo cha neno. Kama inavyoonyeshwa katika Jedwali 3, msingi unaoweza kufunzwa kikamilifu (0F) unafikia CER kamili shindani (0.120). Hata hivyo, usanidi wenye kina cha wastani hadi kilichopanuliwa cha kugandisha hudumisha utendaji shindani sana wa kiwango cha herufi, huku thamani za CER zikianzia 0.123 (F>20) hadi 0.127 (F>15).

p07-01.png

Kielelezo 6: Mabadiliko ya CER kwa Usanidi

Ingawa kugandisha kwa kuchagua hakuzidi msingi katika CER kamili, usanidi kadhaa uliogandishwa unaonyesha muunganiko thabiti zaidi. Hasa, modeli zilizo na kugandisha zaidi ya tabaka 12 zinaonyesha kupungua kwa mabadiliko ya CER katika vipindi ikilinganishwa na modeli inayoweza kufunzwa kikamilifu.

Kugandisha kwa nguvu (F>3–F>6) kunaongeza kwa kiasi kikubwa CER (0.159–0.182), kuthibitisha kwamba kizuizi cha kupindukia cha urekebishaji wa Transformer kinapunguza uwezo wa uundaji wa vipashio vya nusu-neno.

Kwa ujumla, usanidi uliogandishwa unaonyesha muunganiko thabiti zaidi ikilinganishwa na urekebishaji kamili.

## 4.4. Kasi ya Muunganiko na Uthabiti wa Mafunzo

Maboresho ya uthabiti yaliyozingatiwa kwa kina cha wastani cha kugandisha yanapatana na uchunguzi wa awali kwamba urekebishaji wa sehemu unaweza kupunguza ufaafu kupita kiasi katika mazingira ya data chache (Peters et al., 2019). Modeli zinazotumia kugandisha tabaka hufikia thamani thabiti za WER na CER kwa kasi zaidi kuliko modeli isiyogandishwa. Athari hii inaonekana zaidi katika usanidi wenye tabaka 11-15 zilizogandishwa, ambapo muunganiko wa mapema unafikiwa kwa mabadiliko yaliyopunguzwa.

## 4.5. Mabadilishano Kati ya Uwezo wa Kubadilika na Ujumlishaji

Matokeo yanaangazia uwiano dhahiri kati ya ubadilikaji kamili na udhibiti. Ingawa urekebishaji kamili hufikia utendaji bora kabisa, kugandisha tabaka kwa kuchagua huwezesha utaratibu wa urekebishaji wenye ufanisi zaidi na ubora wa utambuzi unaolingana.

Kwa mtazamo wa udhibiti, kugandisha kwa kihierarkia kunabana urekebishaji wa modeli kwa njia iliyopangwa, na hivyo kupunguza ufaafu kupita kiasi. Mipangilio iliyogandishwa huonyesha muunganiko thabiti zaidi katika hali zenye rasilimali chache. Hii inapendekeza kwamba utendaji wa ushindani unaweza kufikiwa bila kusasisha kikamilifu vigezo vyote vya modeli, kusawazisha usahihi, ufanisi, na uthabiti.

## 4.6. Athari kwa ASR za Rasilimali Chache na Krioli

Matokeo ya majaribio yana athari kadhaa kwa ASR katika miktadha ya lugha zenye rasilimali chache na za Krioli:

1. Kugandisha tabaka kunapaswa kuzingatiwa kama mkakati wa kawaida wa urekebishaji katika mazingira yenye rasilimali chache, hasa wakati ufanisi wa kikokotozi na uthabiti wa mafunzo ni muhimu.

2. Ingawa WER na CER zina uhusiano mkubwa katika majaribio yetu, CER inatoa ufahamu wa ziada kuhusu makosa ya kiwango cha herufi, jambo ambalo ni muhimu hasa kwa lugha zenye tofauti za imla.

3. Uthabiti wa mafunzo na tabia ya muunganiko ni vipimo muhimu vya tathmini katika ASR ya rasilimali chache, zaidi ya vipimo vya usahihi wa mwisho.

Kwa kuchanganua mambo haya kwa utaratibu, utafiti huu unatoa mwongozo wa vitendo wa kupeleka mifumo thabiti ya ASR katika mazingira yenye utata wa lugha na yenye uhaba wa rasilimali.

## 4.7. Uchambuzi wa Makosa kwa Usanidi wa Kugandisha

Kina cha kugandisha kwa kuchagua huathiri moja kwa moja usahihi na ufanisi wa kimahesabu. Usanidi wenye uwiano mkubwa wa vigezo vinavyoweza kufunzwa (0F, FEF) huonyesha mifumo isiyo thabiti ya ubadilishaji na uunganishaji licha ya viwango vya chini vya kuachwa, ikipendekeza ufaafu kupita kiasi katika tabaka za juu za Transformer. Kinyume chake, kugandisha kwa nguvu (F>3–F>6), ambako kunapunguza kwa kiasi kikubwa asilimia ya vigezo vinavyoweza kufunzwa, huongeza uachaji na miunganiko ya maneno, na kusababisha viwango vya juu zaidi vya WER na CER.

Mipangilio ya kati (F>11–F>15), inayolingana na uwiano wa wastani wa tabaka zinazoweza kufundishwa, hufikia usawa bora kati ya utendaji na ufanisi. Mipangilio hii inapunguza makosa yanayovuruga muundo huku ikituliza viwango vya uingizaji, na hivyo kutoa WER yenye ushindani. Ugandishaji wa kina zaidi (F>20) unadumisha CER yenye ushindani huku ukipunguza kwa kiasi kikubwa idadi ya vigezo vinavyoweza kufunzwa.

Kama inavyoonyeshwa katika Kielelezo 5 (WER × % inayoweza kufunzwa × muda wa mafunzo), utendaji unafuata mwelekeo usio wa mstari: si uboreshaji modeli kamili wala kugandisha kupita kiasi ndio bora. Badala yake, kugandisha tabaka kwa wastani huongeza usahihi huku kikipunguza kwa kiasi kikubwa gharama za kikokotozi, ikionyesha athari ya udhibiti wa ujumlishaji (regularization) inayopunguza ujifunzaji banifu wa kileksika bila kuathiri ujumlishaji.

## 5. Hitimisho

Kazi hii ilichunguza mikakati ya urekebishaji wenye ufanisi wa vigezo kwa ASR ya Krioli ya Cape Verde yenye rasilimali chache kwa kutumia Wav2Vec 2.0 XLSR. Matokeo yanaonyesha kwamba kugandisha tabaka kwa kuchagua kunaweza kudumisha utendaji unaolinganishwa na urekebishaji kamili huku yakipunguza mahitaji ya kikokotozi na kuboresha uthabiti wa mafunzo.

Matokeo haya yanaangazia uwezo wa ugandishaji uliopangwa kama mkakati wa urekebishaji wa vitendo kwa ASR yenye rasilimali chache. Hata hivyo, hitimisho zimepunguzwa na ukubwa na upeo wa seti ya data, na kazi ya siku zijazo inapaswa kuchunguza korasi kubwa na tofauti zaidi, pamoja na mbinu mbadala za ufanisi wa vigezo kama vile adapters na LoRA.

## 6. Mazingatio ya kimaadili na mipaka

## 6.1. Masuala ya Kimaadili

Data za usemi zilizotumika katika utafiti huu zilikusanywa kutoka kwa nyenzo za sauti zinazopatikana hadharani kwenye tovuti rasmi ya Mashahidi wa Yehova. Hakuna data za kibinafsi au nyeti zilizokusanywa, na hakuna mwingiliano wa moja kwa moja na wazungumzaji uliofanyika. Hata hivyo, rekodi hazikutayarishwa awali kwa madhumuni ya utafiti wa ASR, na idhini ya wazi kwa matumizi tena ya kikompyuta haikuandikwa rasmi. Maendeleo ya baadaye ya korasi yanapaswa kutoa kipaumbele kwa taratibu za ridhaa ya hiari na iliyoarifiwa zilizopangwa kwa ajili ya utafiti wa teknolojia ya lugha.

Seti ya data inaakisi kikoa kimoja cha kidini na kimawasiliano, ambacho kinaweza kusababisha upendeleo wa kileksika na kimtindo. Uendelezaji endelevu wa ASR kwa Krioli ya Cape Verde unapaswa kuhusisha taasisi za kienyeji na washikadau wa jamii ili kuhakikisha usambazaji wa kiteknolojia unaowajibika na unaojumuisha wote.

Utafiti huu hauhusishi utambuzi wa kibayometriki, ufuatiliaji, au majaribio ya binadamu.

## 6.2. Mapungufu

Korasi inajumuisha takriban masaa 2 ya usemi (rekodi 1,787), jambo linalozuia uwezo wa kujumlisha ikilinganishwa na seti kubwa za data za ASR. Ni aina ya Santiago (kundi la Sotavento) ya Krioli ya Cape Verde pekee inayowakilishwa; kwa hivyo, matokeo hayawezi kujumlishwa kwa lahaja nyingine.

Rekodi zote zinatoka kwenye kikoa kimoja, jambo linaloweza kuathiri uthabiti katika miktadha ya usemi wa papo kwa papo. Ingawa usanifishaji wa kifonetiki ulitumika, kutokuwepo kwa tahajia sanifu kunaweza kuathiri tathmini ya WER. Hatimaye, utafiti unazingatia pekee kugandisha kwa tabaka teule kunakotumika kwa modeli iliyofunzwa awali ya Facebook AI Research Wav2Vec2-large-XLSR; mikakati mbadala ya urekebishaji yenye ufanisi wa vigezo haikuchunguzwa.

## 7. Shukrani

Waandishi wanapenda kutoa shukrani zao za dhati kwa Responsible Artificial Intelligence Lab katika Chuo Kikuu cha Sayansi na Teknolojia cha Kwame Nkrumah (RAIL–KNUST, Kumasi, Ghana), kwa Kituo cha Utafiti wa Maendeleo ya Kimataifa (IDRC, Ottawa, Kanada), na kwa UK International Development (London, Uingereza), kupitia Mtandao wa AI4PEP, kwa msaada wa kifedha uliotolewa kwa ajili ya utafiti huu. Waandishi pia wanatambua msaada wa Université Cheikh Anta Diop (UCAD, Dakar, Senegal) na mradi wa DiCentre4AI, mpango unaoungwa mkono na IDRC na Foreign, Commonwealth & Development Office (FCDO). Shukrani zaidi zinatolewa kwa RS2Lab katika Uni-CV na kwa wenzetu ambao maabara inashirikiwa nao kila siku. Waandishi pia wanawashukuru maprofesa wa isimu katika Uni-CV kwa msaada wao endelevu katika kazi hii yote.

p09-01.png

Jedwali la 3: Utendaji wa ASR na uchambuzi wa makosa katika usanidi wa kugandisha.

## 8. Marejeo

Anidjar, O. H., Marbel, R., and Yozevitch, R. (2024). Whisper turns stronger: Augmenting Wav2Vec 2.0 for Superior ASR in Low-Resource Languages. ArXiv, abs/2501.00425.

Baevski, A., Zhou, Y., Mohamed, A., and Auli, M. (2020). Wav2vec 2.0: A Framework for Self-Supervised Learning of Speech Representations. In Advances in Neural Information Processing Systems.

Baptista, M. (2002). The Syntax of Cape Verdean Creole: The Sotavento Varieties. Linguistik Aktuell/Linguistics Today. John Benjamins Publishing Company, Amsterdam/Philadelphia.

Besacier, L., Barnard, E., Karpov, A., and Schultz, T. (2014). Automatic Speech Recognition for Under- Resourced Languages: A Survey. In Speech Communication, pages 85–100.

Caubrière, A. and Gauthier, E. (2024). Africa-Centric Self-Supervised Pre-Training for Multilingual Speech Representation in a Sub-Saharan Context. ArXiv, abs/2404.02000.

Conneau, A., Baevski, A., Collobert, R., Mohamed, A., and Auli, M. (2021). Unsupervised Cross-lingual Representation Learning for Speech Recognition. In Proceedings of Interspeech, pages 2426–2430.

Dat, P. T., Dat, T. H., et al. (2025). Xlsr-Kanformer: A KAN-Intergrated model for Synthetic Speech Detection. In 2025 IEEE International Conference on Advanced Visual and Signal-Based Systems (AVSS), page 1–6. IEEE.

Dione, C. M. B. (2021). Multilingual Dependency Parsing for Low-Resource African Languages: Case Studies on Bambara, Wolof, and Yoruba. In Oepen, S., Sagae, K., Tsarfaty, R., Bouma, G., Seddah, D., and Zeman, D., editors, Proceedings of the 17th International Conference on Parsing Technologies and the IWPT 2021 Shared Task on Parsing into Enhanced Universal Dependencies (IWPT 2021), pages 84–92, Online. Association for Computational Linguistics.

Eberhard, O. et al. (2021). Effects of Layer Freezing on Transferring a Speech Recognition System to Under-resourced Languages. In Evang, K., Kallmeyer, L., Osswald, R., Waszczuk, J., and Zesch, T., editors, Proceedings of the 17th Conference on Natural Language Processing (KONVENS 2021), pages 208–212, Düsseldorf, Germany. KONVENS 2021 Organizers.

Grosman, J. (2021). Fine-tuned XLSR-53 large model for speech recognition in English. https://huggingface.co/jonatasgrosman/wav2vec2-large-xlsr-53-english.

Gulli, A., Costantini, F., Sidraschi, D., and Li Destri, E. (2024). Fine-Tuning a Pre-Trained Wav2Vec2 model for Automatic Speech Recognition - Experiments with de Zahrar Sproche. In Calzolari, N., Kan, M. -Y., Hoste, V., Lenci, A., Sakti, S., and Xue, N., editors, Proceedings of the 2024 Joint International Conference on Computational Linguistics, Language Resources and Evaluation (LREC-COLING 2024), pages 7336–7342, Torino, Italia. ELRA and ICCL.

Havard, W. N., Govain, R., Lecouteux, B., and Schang, E. (2025). Self-Supervised Models of Speech Processing for Haitian Creole. BABEL, 1091(547):544.

Huh, M., Ray, R., and Karnei, C. (2023). A Comparison of Speech Data Augmentation Methods Using S3PRL Toolkit. arXiv preprint arXiv:2303.00510.

Kumar, T. D., James, J., Gopinath, D. P., and Krishnan, M. A. (2025). Advocating Character Error Rate for Multilingual ASR Evaluation. In Chiruzzo, L., Ritter, A., and Wang, L., editors, Findings of the Association for Computational Linguistics: NAACL 2025, pages 4941–4950, Albuquerque, New Mexico. Association for Computational Linguistics.

Kunze, J., Kirsch, L., and Schütze, H. (2022). Transfer Learning for Low-Resource Speech Recognition. In Proceedings of the International Conference on Speech and Computer. Springer.

Lippmann, R. P. (1997). Speech Recognition by Machines and Humans. Speech Communication, 22(1):1–15.

Macaire, C., Schwab, D., Lecouteux, B., and Schang, E. (2022). Automatic Speech Recognition and Query By Example for Creole Languages Documentation. In Muresan, S., Nakov, P., and Villavicencio, A., editors, Findings of the Association for Computational Linguistics: ACL 2022, pages 2512–2520, Dublin, Ireland. Association for Computational Linguistics.

Pasula, R. (2025). Optimizing Speech Models with Freezing. International Journal of Innovative Science and Research Technology, pages 69–73.

Peters, M. E., Ruder, S., and Smith, N. A. (2019). To Tune or Not to Tune? Adapting Pretrained Representations to Diverse Tasks. In Proceedings of the 4th Workshop on Representation Learning for NLP, pages 7–14.

Pindoh, P. D. and Yonta, P. M. (2025). Self-supervised and multilingual learning applied to the wolof, swahili and fongbe. Revue Africaine de Recherche en Informatique et Mathématiques Appliquées, Volume 42 - Special issue CRI 2023 - 2024/2025.

Severini, S. (2023). Character-Level and SyntaxLevel Models for Low-Resource and Multilingual Natural Language Processing. PhD thesis, lmu.

Sikasote, C. and Anastasopoulos, A. (2022). BembaSpeech: A Speech Recognition Corpus for the Bemba Language. In Calzolari, N., Béchet, F., Blache, P., Choukri, K., Cieri, C., Declerck, T., Goggi, S., Isahara, H., Maegaard, B., Mariani, J., Mazo, H., Odijk, J., and Piperidis, S., editors, Proceedings of the Thirteenth Language Resources and Evaluation Conference, pages 7277–7283, Marseille, France. European Language Resources Association.

Valdman, A., Villeneuve, A. -J., and Siegel, J. (2015). On the influence of the standard norm of Haitian Creole on the Haïtien dialect: Evidence from sociolinguistic variation in the third person singular pronoun. Journal of Pidgin and Creole Languages, 30:1–43.

Veiga, M. (1995). O Crioulo de Cabo Verde: Introdução à Gramática. Instituto Caboverdiano do Livro.

Veiga, M. (2004). A Construção do Bilinguismo. Instituto da Biblioteca Nacional.

Yi, C., Wang, J., Cheng, N., Zhou, S., and Xu, B. (2021). Transfer Ability of Monolingual Wav2Vec2.0 for Low-resource Speech Recognition. In 2021 International Joint Conference on Neural Networks (IJCNN), pages 1–6.

Yosinski, J., Clune, J., Bengio, Y., and Lipson, H. (2014). How Transferable Are Features in Deep Neural Networks? Advances in Neural Information Processing Systems, pages 3320–3328.

Zhao, J. and Zhang, W. -Q. (2022). Improving Automatic Speech Recognition Performance for Low-Resource Languages with Self-Supervised Models. IEEE Journal of Selected Topics in Signal Processing, 16(6):1227–1241.
