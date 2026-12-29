> Machine translation (sw) of "Active Learning with Non-Uniform Costs for African Natural Language Processing" by Bonaventure F. P. Dossou, Ines Arous, Audrey Durand, Jackie Chi Kit Cheung, https://aclanthology.org/2026.findings-eacl.349/, licensed Creative Commons Attribution 4.0 International (https://creativecommons.org/licenses/by/4.0/). Translation by Ernst van Gassen (Arktos AI Lab), made with open models (fix-deepseek-v4-pro, fix-qwen3.6-27b, glossary, madlad-7b, opus-mt, qwen3.6-27b); checked against the original by automated review, and sentences with errors were replaced by another open-model translation; not reviewed by a human; changes were made.

## Ujifunzaji Amilifu wenye Gharama Zisizo Sawasawa kwa Ajili ya Uchakataji wa Lugha Asilia ya Afrika

Bonaventure F. P. Dossou, Ines Arous, Audrey Durand, Jackie Chi Kit Cheung

**Taasisi**  
Bonaventure F. P. Dossou1,2 Ines Arous3 Audrey Durand1,4,5 Jackie Chi Kit Cheung1,2,5  
1Mila Québec AI Institute 2McGill University 3York University  
4Université Laval 5Canada CIFAR AI Chair, Mila

## Muhtasari

Kuweka lebo kwenye seti za data za lugha za Afrika kunasababisha changamoto kubwa kutokana na mazingira mbalimbali ambapo ufafanuzi unakusanywa, na kusababisha gharama za kuweka lebo kutofautiana sana. Gharama hizi hutofautiana kulingana na utata wa kazi, utaalamu wa mfafanuzi, na upatikanaji wa data. Hata hivyo, mifumo mingi ya ujifunzaji amilifu (AL) inadhani gharama sawa za ufafanuzi, jambo linalozuia uwezo wao wa kutumika katika hali halisi, zenye vikwazo vya rasilimali. Ili kutatua hili, tunatangaza KnapsackBALD, njia mpya ya ujifunzaji amilifu inayojua gharama ambayo inachanganya mkakati wa upataji wa BatchBALD na lengo la uboreshaji la 0-1 Knapsack kuchagua sampuli zenye habari na zinazofaa bajeti. Tunapima KnapsackBALD kwenye dataset ya MasakhaNEWS, kigezo cha uainishaji wa habari kwa lugha nyingi ambacho kinajumuisha lugha 11 za Afrika. Njia yetu inaendelea kushinda msingi saba wenye nguvu wa ujifunzaji amilifu, ikiwa ni pamoja na BALD, BatchBALD, na toleo la kuchagua kwa nasibu kama vile PowerBALD na Softmax-BALD, katika hali zote tatu za gharama. Tofauti ya utendaji inaongezeka kadiri usio sawa wa gharama za ufafanuzi unavyozidi kuwa mkali, na kuonyesha uthabiti wa KnapsackBALD katika mipangilio tofauti ya gharama. Matokeo haya yanaonyesha kuwa wakati gharama za ufafanuzi zina tofauti wazi, upataji unaotambua gharama ni muhimu kwa ujifunzaji amilifu wenye ufanisi, kama ilivyothibitishwa katika NLP ya Lugha za Afrika na mazingira yanayofanana. Msingi wetu wa msimbo umefunguliwa hapa.

## 1 Utangulizi

Kufafanua seti za data kwa lugha za Afrika ni changamoto kutokana na utofauti mkubwa wa lugha barani Afrika, ambao husababisha aina mbalimbali za mazingira na mipangilio ya ufafanuzi, jambo linalozidi kuwa changamoto kutokana na ukosefu wa viwango vya kawaida (Eberhard et al., 2019). Upungufu wa maandishi yaliyofafanuliwa na asili ya simulizi hasa ya lugha nyingi huchochea changamoto katika juhudi za ufafanuzi, na kuhitaji njia mpya za ubunifu. Ukosefu huu wa seti za data zilizo na muundo mzuri unazuia maendeleo ya mifumo ya NLP, na kuifanya iwe vigumu kufundisha mifano sahihi (Adelani et al., 2022), kudumisha mgawanyiko wa kidijitali na kuzuia upatikanaji wa teknolojia muhimu kwa mamilioni ya wasemaji (Joshi et al., 2020).

Mbinu tofauti za ufafanuzi zilitengenezwa kupunguza changamoto hizi, kama vile umati wa watu kupitia majukwaa kama Amazon Mechanical Turk, kutumia mipango inayoendeshwa na jamii (Nekoto et al., 2020), na kutumia mbinu za kujifunza kwa nusu usimamizi (Alabi et al., 2022). Mikakati hii inahitaji usimamizi wa ufanisi wa bajeti ili kukusanya data ya ubora wa juu (Chen et al., 2021; Gan et al., 2017; Kulkarni et al., 2023). Gharama za uwekaji lebo zinabadilika sana na ni kubwa, kulingana na hali. Kwa mfano, kuajiri wafanyakazi kwenye Amazon Mechanical Turk kwa kawaida ni nafuu kuliko kusafiri kwa jamii za mitaa. Kuingiliana na makundi maalum ya demografia, kama vile wasemaji wazee wa lugha zilizo hatarini, mara nyingi huhitaji rasilimali za ziada, ikiwa ni pamoja na mawasiliano maalum. Hata hivyo, licha ya gharama za awali kubwa ikilinganishwa na majukwaa ya umati wa watu kama Amazon Mechanical Turk, njia hii inapendelewa kimbinu, kwamba inaruhusu upatikanaji wa wasemaji wenye uwezo wa lugha, kuboresha ubora wa ufafanuzi, na kusaidia ukusanyaji wa data unaotegemea maadili na unaoendana na utamaduni. Mahitaji ya maadili, kama vile kuhakikisha ridhaa iliyoelezwa na kutekeleza ulinzi thabiti wa faragha, pia inahusisha gharama za ziada. Kwa hiyo, usimamizi wa bajeti wenye ufanisi wakati wa kupunguza utegemezi wa data ni wa muhimu sana.

Ujifunzaji amilifu una jukumu muhimu katika kuboresha ufanisi wa data kwa lugha za Afrika (Dossou et al., 2022; Malhotra et al., 2019; Grießhaber et al., 2020; Ghimire et al., 2023). Hata hivyo, mipangilio ya kawaida ya ujifunzaji amilifu inalenga hasa katika kutokuwa na uhakika wa modeli, ikidhani gharama sawa za lebo kwa sampuli zote. Dhana hii haionyeshi hali halisi za ulimwengu ambapo gharama za kuweka lebo zinaweza kutofautiana kwa kiasi kikubwa kulingana na chanzo na asili ya data. Ingawa uchunguzi kadhaa wa awali umetathmini ujifunzaji amilifu unaotegemea gharama chini ya bajeti za ufafanuzi zisizo sawa (Settles et al.; Donmez and Carbonell, 2008; Gao and Saar-Tsechansky, 2020), wamepuuza kutofautiana kwa gharama za ufafanuzi kwa kila mfano. Tunashughulikia pengo hili kwa kuiga waziwazi gharama za ufafanuzi kwa kila mfano na kuziunganisha ndani ya mkakati wa upataji. Kazi yetu inajenga kwenye ufahamu huu kwa kuzingatia tofauti za gharama kwa kiwango cha mfano na kuunganisha moja kwa moja katika mkakati wa upataji wa habari za pamoja kwa kundi. Kushughulikia gharama hizi zisizo sawa kunaruhusu matumizi bora ya bajeti za ufafanuzi zilizopungua, hasa katika mazingira yenye vikwazo vya rasilimali kama vile NLP ya lugha za Afrika.

Kwa kufuatilia mawazo haya, makala hii inatangaza mazingira mapya ya ujifunzaji amilifu yanayoruhusu ufafanuzi wa gharama za kuweka lebo zisizo sawa, na kuruhusu uundaji wa modeli unaobadilika wa gharama za ufafanuzi chini ya vikwazo vya bajeti vilivyobainishwa wazi. Mpangilio huu unatoa uwezo wa kujumuisha sababu nyingi za gharama, na kuhakikisha mchakato wa ujifunzaji amilifu unabaki na ufanisi na kutumia rasilimali za ufafanuzi zilizopungua kwa ufanisi.

Tunapendekeza KnapsackBALD kwa kuchagua kwa kimkakati sampuli zenye habari zaidi ndani ya mpangilio huu mpya. KnapsackBALD inajumuisha BatchBALD (Kirsch et al., 2019), ikipa kipaumbele kwa kuweka lebo kwa sampuli zinazoweza zaidi kuboresha utendaji wa modeli. Ili kuuboresha zaidi ugawaji wa rasilimali, tunajumuisha mbinu ya uboreshaji wa 0-1 Knapsack (Kellerer et al., 2004), kuhakikisha kwamba sampuli zilizochaguliwa zinatoa thamani ya juu ndani ya bajeti iliyotolewa. Kwa hivyo, KnapsackBALD inatoa kipaumbele kwa ufanisi kwa pointi za data zenye habari zaidi huku ikifuata vikwazo vya bajeti, ikisawazisha uboreshaji wa mfano na usimamizi wa gharama.

Hatimaye, tunaweka mfumo wa majaribio unaotambua gharama ambao unafanya uigaji wa gharama za ufafanuzi kwa kila sampuli kulingana na uaminifu wa mfafanuzi na ugumu wa sampuli ili kutathmini njia yetu. Tunafafanua hali tatu tofauti za gharama, zinazoakisi viwango vinavyoongezeka vya gharama ya ufafanuzi, na kuanzisha njia mbili za kupanga ili kutathmini ufanisi wa njia za ujifunzaji amilifu zisizo sawa chini ya hali tofauti. Michango yetu ni kama ifuatavyo:

Tunapanga mpangilio mpya wa ujifunzaji amilifu unaounganisha gharama za sampuli zisizo sawa.

Tunaingiza KnapsackBALD, ambayo inasawazisha maarifa ya sampuli na vikwazo vya bajeti ili kuboresha uteuzi wa sampuli.

Tunafafanua hali tatu tofauti za gharama zinazoelezea viwango vinavyoongezeka vya gharama za ufafanuzi na kutengeneza njia mbili za kupanga ili kutathmini ufanisi wa mbinu yetu chini ya hali tofauti.

Katika kazi ya uainishaji wa habari inayohusisha lugha 11 za Afrika, tunaonyesha kwamba KnapsackBALD inapata alama za juu za F1 kuliko viwango vya msingi vya ujifunzaji amilifu, hasa chini ya tofauti kubwa za gharama. Matokeo yetu yanaonyesha kuwa pengo la utendaji huongezeka kwa usawa kadiri gharama za ufafanuzi zinavyoongezeka. Hii inaonyesha uthabiti wa KnapsackBALD katika hali isiyo sawa ya kuweka lebo na kuanzisha msingi wa utafiti wa baadaye katika ujifunzaji amilifu kwa lugha za Afrika.

## 2 Kazi Zinazohusiana

Ujifunzaji amilifu umechunguzwa kwa kina kama mkakati wa kupunguza juhudi za kuweka lebo kwa kuchagua mifano yenye habari kwa njia ya kurudia. Aina mbalimbali za dhima za upataji zimependekezwa, ikiwa ni pamoja na mbinu zinazotegemea kutokuwa na uhakika kama vile BALD (Gal et al., 2017a), BatchBALD (Kirsch et al., 2019), PowerBALD, SoftmaxBALD, na SoftrankBALD (Kirsch et al., 2023).

Ujifunzaji Amilifu wa Bayesian kwa Kutofautiana (BALD) huchagua mfano mmoja mmoja kulingana na habari za pamoja kati ya utabiri na vigezo vya modeli, wakati BatchBALD hupanua hii kwa vikundi kwa kuunda ushirikiano wa habari. Mikakati mingine ya upatikanaji inalenga utofauti na uwakilishi: uteuzi wa seti ya msingi (Sener na Savarese, 2018a,b) huboresha ufikiaji wa jiometri, wakati BADGE (Ash et al., 2020) huchanganya kutokuwa na uhakika wa gradient na kukusanya ili kuchagua vikundi mbalimbali. Kwa bahati mbaya, mbinu hizi ni ghali sana kikompyuta (Kirsch et al., 2023). Katika majaribio yetu, tunalinganisha dhidi ya misingi sita imara ya ujifunzaji amilifu, ikiwa ni pamoja na uchaguzi wa nasibu, na toleo nyingi za BALD.

Usampulishaji linganuzi pia umependekezwa ili kuboresha habari kwa kuzingatia mifano ngumu ya kinyume, lakini unaweza kuanzisha kutokuwa na utulivu kwa kusisitiza sana mifano ngumu ya bandia (Margatina et al., 2021). Kinyume chake, BatchBALD imeendelea kuibuka kama moja ya mikakati imara na inayotumika sana ya utafutaji wa batch-mode katika kazi za awali (Gal et al., 2017b; Siddhant and Lipton, 2018; Kirsch et al., 2019). KnapsackBALD iliyopendekezwa inapanua BatchBALD kwa kuunganisha gharama za kuweka lebo maalum kwa kila mfano kupitia uboreshaji wa msingi wa knapsack. Ingawa aina za hivi karibuni kama SoftrankBALD zipo, tunajenga juu ya BatchBALD, ikizingatiwa ufanisi wake uliopo na urahisi wake katika ujifunzaji amilifu wenye bajeti.

Ujifunzaji amilifu wenye gharama halisi za ufafanuzi umepimwa kwa kupima na kutengeneza mfano wa muda wa ufafanuzi katika kazi na maeneo yote (Settles et al.; Settles, 2012). Ingawa kazi hizi zinaonyesha kwamba gharama za kuweka lebo hutofautiana sana katika matukio, taarifa ya gharama hutumiwa kuchambua ufanisi wa kujifunza katika ngazi ya kazi, badala ya kujumuishwa waziwazi kama kizuizi cha ngazi ya mfano ndani ya kazi ya upatikanaji. Donmez na Carbonell (2008); Wang et al. (2017); Zhang na Chaudhuri (2015) wanaiga maelewano kati ya gharama na usahihi juu ya wafafanuzi wasio wakamilifu wengi. Utafiti wa hivi karibuni zaidi unazingatia maelewano ya malengo mengi kati ya juhudi za mtumiaji na manufaa ya mfumo (Lee et al., 2020; Chakraborty, 2020), au kuanzisha maswali yanayojua bajeti na waweka lebo dhaifu na wenye nguvu (Gao na Saar-Tsechansky, 2020; Krishnamurthy et al., 2019; Xie et al., 2018). Zaidi ya dhima za upataji, utafiti mwingine unaotegemea bajeti umekagua maelewano ya rasilimali kwa ujumla. Chen et al. (2021) inachunguza kama bajeti inapaswa kutengwa kwa kufafanua data mpya au kusafisha lebo zilizopo. Kulkarni et al. (2023) huboresha ugawaji wa bajeti katika kazi za kuweka lebo kwenye grafu kupitia mikakati ya bandit, huku Gan et al. (2017) akipendekeza mifumo ya vivutio kwa ajili ya ufafanuzi wa umati wenye ubora wa juu chini ya mipaka ya bajeti. Kazi hizi zinaonyesha kwamba ujifunzaji amilifu unaotambua gharama umechunguzwa katika vipimo vingi, ikiwa ni pamoja na bajeti za kiwango cha kazi, uaminifu wa kiwango cha mfafanuzi, na ugawaji wa rasilimali kwa kiwango cha mfumo mpana. Hata hivyo, kwa kawaida haziunganishi moja kwa moja gharama za ufafanuzi wa kiwango cha mfano ndani ya dhima ya upataji, wala haziizingatii uteuzi wa kikundi pamoja chini ya bajeti ya lebo ya jumla.

Licha ya mwendo huu unaokua wa kazi, njia nyingi zinazopo zinaiga gharama za kuweka lebo kwa kiwango cha kazi, ambapo gharama zinaakisi juhudi za jumla za ufafanuzi katika kazi nzima au seti ya data badala ya kuongoza maamuzi binafsi ya maswali. Tofauti hii inalingana na vikundi vya awali vya mifumo ya gharama katika ujifunzaji amilifu, ambavyo hutenga gharama za kiwango cha kazi (juhudi za jumla za ufafanuzi), gharama za kiwango cha mfaafanuzi (tofauti kutokana na uaminifu au kasi ya mfaafanuzi), na gharama za kiwango cha mfano (gharama zinazobadilika kati ya mifano binafsi na kuathiri moja kwa moja maamuzi ya uwanja) (Tomanek and Hahn, 2010; Huang et al., 2017; Herde et al., 2021). Kazi zinazohusiana lakini za kuongezea pia zimechunguza ujifunzaji amilifu unaozingatia gharama katika mazingira ya mtandaoni na ya utiririshaji. Kwa mfano, Heuillet et al. (2024) inafafanua ujifunzaji amilifu wa mtandaoni kama tatizo la ufuatiliaji sehemu, ambapo wakala anabadilishana gharama ya kupata lebo dhidi ya gharama ya makosa ya utabiri kwa muda. Mfumo huu unalenga uamuzi mfululizo chini ya maoni ya sehemu na unatofautiana kimsingi na mazingira ya msingi wa hazina inayozingatiwa katika makala hii, ambapo lengo ni kuchagua vikundi vya mifano isiyo na lebo kwa ajili ya ufafanuzi chini ya bajeti thabiti ya kuweka lebo. Ingawa njia zote mbili za kazi zinashughulikia kujifunza kwa kuzingatia gharama, hufanya kazi chini ya dhana tofauti na ufafanuzi wa gharama, na kwa hivyo ni za kuongezeana.

Kinyume chake, njia yetu inatangaza utaratibu mmoja wa utafutaji ambao unajumuisha waziwazi tofauti ya gharama kwa kila mfano. Tofauti hizi zinaweza kusababishwa na vigezo kama vile urefu, ugumu, au uaminifu wa mfafanuzi. Tunajumuisha uigaji huu wa gharama kwenye mzunguko wa ujifunzaji amilifu kwa kutumia uboreshaji wa kifurushi chenye kikomo cha bajeti. Tunafafanua uteuzi wa kundi kama tatizo la uboreshaji lenye vikwazo ili kuiga waziwazi gharama ya ufafanuzi. Hii inatuwezesha kusawazisha maarifa na gharama katika kila hatua ya utafutaji, hivyo kueneza ujifunzaji amilifu uliobuniwa kwenye habari za pamoja kwa hali halisi zenye gharama tofauti za ufafanuzi. Njia hii inaeneza mbinu za zamani zinazojua gharama kwa mazingira ambapo gharama ni za kina na lazima zisawazishwe moja kwa moja dhidi ya maarifa katika kila hatua ya upataji.

## 3 Ujifunzaji Amilifu unaozingatia Gharama na Gharama zisizo Sawa

Tunafanya dhana zifuatazo kulingana na mazingira ya ujifunzaji amilifu ya kiklasiki (Gal et al., 2017a; Jain et al., 2022; Kirsch et al., 2019, 2023). Hebu X na Y ziashirie nafasi za sampuli na lebo, mtawalia. Hebu D<sup>0</sup><sub>train</sub> = {(x<sub>i</sub>, y<sub>i</sub>)}<sup>n</sup><sub>i=1</sub> ∈ X × Y iwe seti ya data ya mafunzo ya awali inayopatikana ya sampuli n na hebu D<sup>0</sup><sub>pool</sub> = {x<sub>i</sub>}<sup>m</sup><sub>i=1</sub> ∈ X iwe hazina ya sampuli m zisizo na lebo. Hebu f<sup>0</sup> iashirie modeli ya awali ya utabiri iliyofundishwa kwenye D<sup>0</sup><sub>train</sub>. Lengo ni kutumia sampuli kutoka D<sup>0</sup><sub>pool</sub> kufanya fine-tuning ya f<sup>0</sup>.

Mchakato wa upataji hufanyika katika raundi kadhaa r = 1, 2, . . . , R. Hebu D<sup>r−1</sup><sub>train</sub> na D<sup>r−1</sup><sub>pool</sub> ziashirie seti ya data ya mafunzo na hazina isiyo na lebo ya kuchagua kutoka mwanzo wa raundi r, mtawalia. Katika kila mzunguko wa upatikanaji r, tunalenga kujenga seti (kundi) B<sup>r</sup> ⊂ D<sup>r−1</sup><sub>pool</sub> ya sampuli za kuweka lebo. Sampuli hizi zinatolewa kutoka kwenye hazina na kuongezwa kwenye seti ya data ya mafunzo pamoja na lebo zao:

p04-01.png

Raundi r inatoa modeli mpya f<sup>r</sup>, ambayo imeboreshwa kwenye seti ya data ya mafunzo iliyosasishwa D<sup>r</sup><sub>train</sub>.

Gharama zisizo sawa: Ili kuunda modeli ya gharama za kuweka lebo zisizo sawa ambazo hazibadiliki katika raundi za ujifunzaji amilifu, tunafafanua g kuwa dhima ya kuunda modeli ya gharama (CMF) ambayo inatoa gharama iliyoigwa ya kuweka lebo kwa sampuli yoyote x ∈ X:

p04-02.png

Tunakokotoa kabla g(x), ∀x ∈ D<sup>0</sup><sub>pool</sub>.

Bajeti: Ili kuiga hali yenye vikwazo vya bajeti, tunafafanua pia bajeti ya jumla inayopatikana C, ambayo inapaswa kuheshimiwa katika mchakato mzima wa upataji (yaani, katika duru zote za upataji):

p04-03.png

Bajeti iliyobaki C<sup>r</sup> mwishoni mwa mzunguko wa r inaweza kuhesabiwa kama ifuatavyo:

p04-04.png

Lengo: Katika ujifunzaji amilifu unaotegemea gharama yenye gharama zisizo sawa, lengo ni kujenga mfululizo wa makundi (B<sup>r</sup>)<sup>R</sup><sub>r=1</sub> ili mfumo wa mwisho f<sup>R</sup> ufikie utendaji bora zaidi chini ya kipimo cha tathmini kilichochaguliwa Perf(f<sup>R</sup>) (k.m., alama ya F1), ikiwa chini ya bajeti ya lebo. Kirasmi,

p04-05.png

ambapo g(x) ni gharama ya kuweka lebo ya kitu x na C ni bajeti ya jumla.

## 4 KnapsackBALD

KnapsackBALD, kwa kiwango cha juu, inachanganya hatua tatu muhimu: uteuzi wa awali, upangaji wa nafasi, na uboreshaji wa knapsack. Kwanza, tunachagua seti ya wagombea wenye matumaini kutoka kwenye hazina kwa kukadiria habari zao. Kisha, tunawapanga wagombea hawa ili kuipa kipaumbele mifano inayotoa maelewano bora zaidi kati ya uwingi wa taarifa na gharama ya kuweka lebo. Hatimaye, tunatumia suluhisho la knapsack kuchagua kundi halisi B<sup>r</sup>, kuhakikisha kuwa mifano iliyochaguliwa inazidisha thamani yao ya pamoja huku ikikidhi bajeti iliyobaki. Mgawanyo huu unatokana na mawazo ya vitendo na kinadharia: uteuzi wa awali unapunguza mzigo wa kompyuta, mpangilio unashika faida ya kulinganisha ya wagombea, na hatua ya knapsack inalazimisha ufahamu wa gharama.

## 4.1 Maelezo

Tunaunda B<sup>r</sup> katika hatua tatu:

1. Chaguo la Awali: Hebu b ∈ N<sub>>0</sub> iashirie idadi ya sampuli zinazopaswa kupatikana kila raundi r kutoka D<sup>r−1</sup><sub>pool</sub> kwa kutumia dhima ya upataji â. Dhima â hutumia D<sup>r−1</sup><sub>pool</sub> na ukubwa wa hoja b kama ingizo ili kurudisha kundi B<sup>r</sup> la sampuli b zenye habari nyingi. Tunahesabu alama ya habari ya sampuli zinazopatikana x ∈ D<sup>r−1</sup><sub>pool</sub>. Kwa hivyo, tunajenga seti iliyochaguliwa awali A iliyofafanuliwa kama ifuatavyo:

p04-06.png

2. Kupanga nafasi: Tunafafanua dhima ya kupanga nafasi ρ ili kupanga sampuli zilizopatikana na kuchagua sampuli za top-k. Tunatumia ρ kwenye sampuli zilizochaguliwa awali ili kupata seti A<sup>k</sup> ⊆ A. Seti hii inajumuisha sampuli za juu-k kutoka A, pamoja na alama zao za gharama na maarifa, zilizotolewa na:

p04-07.png

na x <sub>i</sub> ∈ A kwa wote i. Ingawa uboreshaji wa knapsack unahakikisha suluhisho linalofaa bajeti kwa kutumia (a(x<sub>i</sub>), g(x<sub>i</sub>)), tunagundua kuwa kutumia hatua ya knapsack pekee husababisha suluhisho kali zinazochagua mifano michache ghali lakini yenye habari nyingi, au kinyume chake mifano mingi rahisi lakini yenye habari kidogo, na kusababisha utendaji wa jumla kuwa mbaya. Tunagundua kwa majaribio kuwa kuanzisha hatua ya ziada ya kupanga nafasi inaweza kupunguza tatizo hili, kama tunavyoeleza hapa, badala ya kuboresha makadirio ya habari za sampuli. Hatua ya kupanga nafasi inapanga seti ya wagombea kabla ya uboreshaji, na kuhakikisha kuwa knapsack inaakisi vizuri zaidi mapendeleo ya upataji. Tunajadili njia tofauti za kupanga nafasi katika Sehemu 4.2.

3. Ujenzi wa B<sup>r</sup> na Knapsack: Tunafafanua dhima ya knapsack κ inayochagua sampuli ndani ya bajeti ya sasa C<sup>r</sup> ikiongeza habari. Tunatekeleza κ kwenye A<sup>k</sup> ili kupata B<sup>r</sup> ⊆ A<sup>k</sup> :

p05-01.png

Tunasasisha bajeti ya sasa C<sup>r</sup> kulingana na Eq. 3. Baada ya kupata B<sup>r</sup>, tunaboresha D<sup>r</sup><sub>train</sub> na D<sup>r</sup><sub>pool</sub> kulingana na Eq. 1, na kupata mfano mpya wa utabiri f<sup>r</sup>.

## 4.2 Njia za Kupanga Kwa Mpangilio

Katika sehemu hii, tunafafanua toleo mbili za KnapsackBALD zinazotegemea aina ya mpangilio inayotumika katika hatua ya pili ya ujenzi wa B<sup>r</sup>.

Njia ya Kupanga 1: BatchBALD-Driven Knapsack yenye Alama Kubwa (HS-BDK): Seti A<sup>k</sup> inapatikana kwa kuchagua sampuli zenye habari zaidi kati ya kilele-k. Kisha, knapsack inatatuliwa kwa kutumia bajeti iliyobaki C<sup>r</sup> na A<sup>k</sup>. Mchakato huu husababisha kundi la B<sup>r</sup> la wagombea wenye habari nyingi ambao wanaridhisha vikwazo vya knapsack vya hali.

Njia ya Kupanga 2: Uchaguzi wa BatchBALD-Knapsack wa Gharama Ndogo (LC-BDK): Seti A<sup>k</sup> inapatikana kwa kuchagua sampuli za juu-k zisizo na gharama kubwa (kulingana na gharama zilizoigwa g(x) ∀x ∈ A). Kisha, kama katika HS-BDK, knapsack inatatuliwa kwa kutumia bajeti iliyobaki C<sup>r</sup> na seti A<sup>k</sup>. Mchakato huu husababisha kundi B<sup>r</sup> linalokidhi vikwazo vya knapsack. Kwa HS-BDK, B<sup>r</sup> kwa kawaida ina sampuli chache lakini zenye habari zaidi (na mara nyingi ni ghali zaidi), wakati LC-BDK inaelekea kutoa vikundi vikubwa vilivyoundwa na sampuli za bei nafuu ambazo bado zinachangia kuboresha mfano.

## 5 Maelezo ya Hali

Tunapendekeza hali tatu za uwekaji lebo ili kupima mbinu za ujifunzaji amilifu zinazozingatia gharama chini ya gharama zisizo sawa katika mazingira yaliyotengenezwa ambayo yanashikilia mienendo ya ulimwengu halisi.

Hali 1 (Gharama Zinazobadilika Visivyo sawa): Dhima ya gharama g huzalisha gharama za nasibu, zikifuata usambazaji sare wa mfululizo. Kwa maneno mengine, kwa sampuli fulani x, g(x) = e<sup>t</sup>, t ∼ U<sub>[a,b]</sub>} ambapo U<sub>[a,b]</sub> ni usambazaji wa uwezekano sawa katika kipindi [a,b]. Tunatumia hasa a = 1 na b = 5, lakini pia tunafanya majaribio na thamani tofauti za a na b ili kuchunguza hali zaidi za kipekee.

Hali 2 (Uaminifu wa Mfafanuzi): Tofauti na Hali 1, ambapo gharama ni nasibu tu, hapa, gharama zimefungamanishwa na uaminifu wa mfafanuzi. Kwa sampuli x, tunaweka alama ya uaminifu λ<sub>x</sub> iliyochaguliwa kutoka usambazaji sawa U<sub>[1,5]</sub>, ambapo thamani kubwa zinalingana na wafafanuzi wenye uaminifu zaidi. Alama hii si uwezekano bali ni kigezo cha mbadala ambacho tunabadilisha kuwa gharama kupitia g(x) = e<sup>λ<sub>x</sub></sup>, kuhakikisha kuwa uaminifu wa juu unahusishwa na gharama kubwa za ufafanuzi. Katika mpangilio huu, kila sampuli inahusishwa na gharama moja inayotokana na uaminifu, badala ya wafafanuzi wengi, kwa hivyo maarifa bado yanahesabiwa kwa kujitegemea kupitia BatchBALD, wakati gharama zinaonyesha uaminifu wa mfafanuzi kama kigezo cha nje.

Hali 3 (Ugumu wa Sampuli): Dhima ya gharama g inazalisha gharama kulingana na ugumu wa sampuli x. Tunatumia perplexity ya modeli ya lugha kama wakala wetu wa ugumu. Kwa maneno mengine, ili kuhesabu ugumu wa sampuli x, tunahesabu perplexity yake β<sub>x</sub> kwa kutumia modeli kubwa ya lugha ambayo imeshafunzwa awali kwa lugha ya x. Pia tunathibitisha uhusiano chanya kati ya ugumu na gharama ya ufafanuzi (ugumu mkubwa → gharama kubwa ya sampuli). Hii inamaanisha wazi kwamba kadiri perplexity inavyokuwa juu, ndivyo gharama ya ufafanuzi inavyokuwa kubwa. Katika hali hii, kwa sampuli ya ingizo x iliyotolewa, tunafafanua g(x) = e<sup>β<sub>x</sub></sup>.

Mazingira haya matatu yanawakilisha mifano inayowezekana ya mipangilio ya ufafanuzi wa data ya ulimwengu halisi (Nguyen and Smeulders, 2004; Geva et al., 2019), lakini si kamili. Katika mazoezi, mambo mengine mengi (k.m., upatikanaji wa wafafanuzi wa lugha nyingi) yanaweza kuathiri gharama za ufafanuzi. Hata hivyo, kwa sababu gharama za ufafanuzi wa kiwango cha mfano wa ulimwengu halisi hazipatikani, tunazisimulia katika kazi hii. Mazingira haya yaliyosimuliwa yameundwa kutenganisha athari ya gharama tofauti za kiwango cha mfano chini ya bajeti iliyobainishwa ya lebo katika mazingira ya ujifunzaji amilifu ya kundi lililodhibitiwa, badala ya kufanya mfano kamili wa mchakato wote wa ufafanuzi unaowezekana.

## 5.1 Viwango vya Ukali wa Gharama

Ili kuendelea kutathmini uthabiti wa mbinu zetu, tunapendekeza kutathmini utendaji chini ya hali kali zaidi hatua kwa hatua. Kwa kila hali, tunafafanua viwango vitatu vya ukali:

Kiwango cha 1 (Ukali wa Msingi): Hutumia masafa ya gharama ya chaguo-msingi yaliyoorodheshwa kwa kila hali, ikitumika kama sehemu ya marejeleo kwa kulinganisha. Thamani hizi ni chaguo letu la majaribio ili kuwakilisha kiwango cha msingi cha tofauti ya gharama. Haziko imara na zinaweza kuorodheshwa kwa njia tofauti kulingana na mazingira ya majaribio, na viwango vya juu vinapanua masafa polepole ili kufanya uigaji wa hali kali zaidi.

Kiwango cha 2 (Ukali wa Kati): Huongeza tofauti ya gharama ndani ya kila hali. Kwa Hali 1 na Hali 2, tunaongeza mpaka wa juu b kwa sampuli ya gharama ya usawa na kipeo kutoka 5 hadi 10, na hivyo kuongeza mara mbili gharama ya juu inayowezekana ikilinganishwa na Kiwango cha 1. Kwa Hali 3, tunazidisha kipeo katika kazi ya gharama inayotegemea perplexity kwa kizidisho cha 5, ambayo kwa njia ileile inapanua kuenea kwa gharama ikilinganishwa na ngazi ya 1. Tunaita hili kiwango cha wastani cha ugumu kwa sababu huongeza sana tofauti za gharama huku bado ikiweka uwiano sawa wa gharama na habari; viwango vikubwa zaidi huvuta uwiano huu zaidi, na kusababisha hali zilizochanua na kali zaidi.

Kiwango cha 3 (Ukali wa Juu): Inawakilisha mazingira ya ufafanuzi yenye ukali wa juu zaidi. Kikomo cha juu b katika Hali 1 na 2 kinaongezwa zaidi kutoka 10 hadi 20, wakati kipeo katika Hali 3 kinazidishwa kwa kizidisho cha 10, na kuunda usambazaji wa gharama uliopinda sana. Mpangilio huu unalingana na matukio ya ulimwengu halisi ambapo ufafanuzi unahitaji ujuzi wa chache au juhudi kali, kama vile ufafanuzi wa lugha wa kina katika lugha zenye rasilimali chache (Geva et al., 2019), ambapo sehemu ndogo ya sampuli inaweza kuwa na gharama kubwa zaidi kupata.

Hii inatuwezesha kujaribu ikiwa njia zetu zinabaki kuwa na ufanisi kadiri gharama za ufafanuzi zinavyoendelea kuwa zisizo sawa kati ya pointi za data.

## 5.2 Ufafanuzi wa Gharama na Bajeti Zilizosanifishwa

Gharama zilizoigwa g(x) ni namba chanya halisi. Ili kuhakikisha usawa bila kujali kiwango cha gharama, tunasanifisha gharama ili (a) wastani wa gharama uwe 1, na (b) jumla ya gharama iwe takriban sawa na ukubwa wa seti ya data ya awali D<sup>0</sup><sub>pool</sub>. ∀x ∈ D<sup>0</sup><sub>pool</sub>, tunafafanua upya g(x), thamani ya gharama iliyosanifishwa ya x kama:

p06-01.png

Tunafafanua bajeti ya jumla kama asilimia p ya jumla ya gharama ya kuweka lebo ya bwawa la awali:

p06-02.png

## 6 Majaribio

Tulifanya majaribio yetu katika mazingira ya uainishaji wa lugha nyingi kwa kutumia ujifunzaji amilifu unaotambua bajeti. Kwa ajili ya majaribio, tunaweka b = 80, k = 60, p = 30, na R = 5.

## 6.1 Seti za Data na Kipimo cha Tathmini

Tunatathmini mbinu zetu kwenye MasakhaNEWS (Adelani et al., 2023), kigezo cha uainishaji wa mada za habari kwa lugha nyingi ambacho kinajumuisha lugha 17 za Afrika kutoka familia mbalimbali (Afro-Asiatic, Niger-Congo, Indo-European) na mikoa ya Mashariki, Magharibi, Kati na Kusini mwa Afrika. Kila makala imewekwa alama na moja ya mada saba: biashara, burudani, afya, siasa, dini, michezo, au teknolojia. Mkusanyiko wa data unatoa makala 2,000 hadi 12,000 kwa kila lugha kutoka vyanzo vya kimataifa (mfano, BBC, VOA) na vyanzo vya ndani vya Afrika (mfano, Gambuuze, Isolezwe).

MasakhaNEWS inafaa hasa kwa utafiti wetu kwa sababu tatu: (1) ni kiwango cha kurejelea kinachopatikana kwa umma kikamilifu zaidi kwa ajili ya uainishaji wa habari za Afrika, kinachofunika muktadha mbalimbali wa lugha na kanda; (2) inatoa lebo zinazothibitishwa na binadamu katika nyanja nyingi, jambo linaloiifanya kuwa na thamani kwa ajili ya kutathmini ujifunzaji amilifu ambapo gharama za ufafanuzi ni muhimu; na (3) inaelezea hali halisi za rasilimali ndogo, ikiwa na data ndogo kwa lugha na gharama tofauti za ufafanuzi zinazohusiana na upatikanaji na utaalamu wa wafafanuzi. Sifa hizi zinaifanya kuwa mazingira bora ya majaribio ya kuchunguza ujifunzaji amilifu unaozingatia bajeti katika NLP ya Afrika.

Tunafuata mgawanyiko rasmi wa mafunzo, maendeleo, na majaribio kwa lugha zote. Katika majaribio yetu ya ujifunzaji amilifu, tuligawanya zaidi seti rasmi ya mafunzo katika nusu mbili sawa: moja hutumika kama D<sup>0</sup><sub>train</sub>, na nyingine inakuwa hazina isiyo na lebo D<sup>0</sup><sub>pool</sub>, ambapo tunapuuza kabisa lebo za rejea ili kufanana na hali halisi ya data isiyo na lebo yenye rasilimali chache. Hii inahakikisha kwamba D<sup>0</sup><sub>train</sub> na D<sup>0</sup><sub>pool</sub> zote mbili zinatoka kwenye kikoa na usambazaji sawa, na kuzuia mabadiliko ya kikoa kati ya data ya mwanzo iliyolebelwa na bwawa lisilo na lebo, ambayo ingeweza kuathiri utendaji wa baadaye wa modeli (Adelani et al., 2022). Mpangilio kama huo unaakisi mifumo halisi ya ufafanuzi katika NLP ya Afrika, ambapo seti ya mbegu ya awali inaweza kuwa na lebo, lakini maandishi mengi yanayopatikana bado hayana lebo, na hivyo kuhitaji uulizaji amilifu chini ya vikwazo vya bajeti.

Utendaji wa baadaye unatathminiwa kwenye seti ya majaribio baada ya kila mzunguko r. Tunatathmini ufanisi hasa kwa kutumia F1-score. Tunaripoti utendaji wa mwisho kutoka kwenye raundi ya mwisho ya upatikanaji, tukichukua wastani juu ya mbegu tano nasibu. Maelezo ya vigezo vya juu yametolewa katika Jedwali 6.

p07-01.png

Jedwali 1: Alama za macro-F1 za kiwango cha 1 katika hali tatu. BatchBALD inafanya vizuri zaidi kuliko misingi mingine ya AL, uchaguzi wa nasibu, na RABS. Alama zilizo na herufi nzito zinaonyesha utendaji bora kwa kila lugha na hali.

p07-02.png

Jedwali 2: Tathmini ya Utendaji kwa Hali 1 katika Viwango Tofauti vya Ukali. Safu ya mwisho inaonyesha faida ya wastani ya asilimia ya kila njia katika alama ya F1 ikilinganishwa na kiwango cha msingi. Thamani zilizo na herufi nzito zinaashiria njia yenye utendaji bora kwa kila lugha na kiwango.

p07-03.png

Jedwali 3: Tathmini ya Utendaji kwa Hali ya 2 katika Viwango Tofauti vya Ukali. Safu ya mwisho inaripoti wastani wa faida ya asilimia ya kila njia ikilinganishwa na kiwango cha msingi. Thamani zilizo na herufi nzito zinaashiria njia yenye utendaji bora kwa kila lugha na kiwango.

## 6.2 Modeli

Mfano wa lugha iliyofundishwa mapema na kutumika katika majaribio yetu yote ni AfroXLMR-Large (Alabi et al., 2022), transformer ya lugha nyingi iliyopatikana kwa kuendeleza mafunzo ya awali ya MLM ya XLM-R Large katika lugha 17 za Afrika, ikiwa ni pamoja na Amharic, Hausa, Igbo, Oromo, Kiswahili, Yoruba, na nyingine, zinazojumuisha familia kubwa za lugha za Afrika, pamoja na lugha tatu zenye rasilimali nyingi: Kiingereza, Kifaransa, na Kiarabu. Tulichagua AfroXLMR-Large kwa sababu inatoa uwakilishi bora zaidi wa lugha kwa lugha za Afrika ikilinganishwa na modeli za kawaida za lugha nyingi, kwa sababu ya urekebishaji wake kwenye korasi kubwa za maandishi ya Afrika. Kazi ya awali (Alabi et al., 2022) imethibitisha kuwa AfroXLMR inaboresha sana utendaji wa kazi za mbele ikilinganishwa na miundo ya lugha nyingi iliyopimwa awali kama vile XLM-R katika mazingira ya Afrika yenye rasilimali chini, na hivyo kuifanya iwe na faida kubwa kwa kipekee katika kutathmini mbinu za ujifunzaji amilifu ambapo upungufu wa data na gharama za ufafanuzi ni changamoto kuu.

p08-01.png

Jedwali 4: Tathmini ya Utendaji kwa Hali ya 3 katika Viwango Tofauti vya Ukali. Thamani zilizo na herufi nzito zinaonyesha mbinu yenye utendaji bora kwa kila lugha na kiwango. Safu ya mwisho inaripoti wastani wa faida ya asilimia ya kila mbinu ikilinganishwa na msingi.

p08-02.png

Picha 1: Uboreshaji wa kiwango cha lugha wa HS-BDK na LC-BDK ikilinganishwa na msingi katika viwango vinavyoongezeka vya ukali wa gharama ya upataji, vilivyonyeshwa kwa kila hali. Kila nukta inawakilisha uboreshaji wa alama ya F1 kwa lugha fulani katika kiwango maalum cha gharama, na mistari ya vistari inaonyesha mstari wa kufaa bora. Thamani za mteremko zinaonyesha kiwango kilichokadiriwa cha uboreshaji kadiri ukali wa gharama unavyoongezeka. Uonyeshaji huu unaangazia jinsi kila mbinu inavyopanuka chini ya hali tofauti za gharama ndani ya kila hali.

## 6.3 Misingi ya Ulinganisho

Tunatathmini dhima sita za upataji za ujifunzaji amilifu zinazojulikana na kutumika sana, ikiwa ni pamoja na Random Sampling, BALD (Gal et al., 2017a), SoftRank-BALD, Softmax-BALD, PowerBALD (Kirsch et al., 2023), na BatchBALD (Kirsch et al., 2019). Mbinu zote hutumia ukubwa sawa wa hoja, muundo wa mfano, na usanidi wa mafunzo.

Zaidi ya hayo, tunatathmini msingi mwingine tuliouunda sisi, uteuzi wa bajeti ulio na ufahamu wa urudufu na mwepesi (RABS) ambao hubadilisha taarifa ya pamoja ya BatchBALD na alama ya pointwise BALD na adhabu ya utofauti wa pairwise chini ya C<sup>r</sup>. RABS hutumika kama msingi kwa kufupisha dhana ya BatchBALD katika muundo mwepesi unaotambua urudufu, ikituruhusu kujaribu ufanisi wake chini ya vikwazo vya bajeti. Kwa kuzingatia seti A iliyochaguliwa awali (inayoelezwa katika Sehemu 4.1), tunahesabu mifanano ya cosine ya jozi sim<sub>i j</sub> ≥0, kati ya vipengele vya A, na tunajenga B<sup>r</sup> kwa kutatua

p08-03.png

kulingana na Eq. 2, ambapo λ ≥ 0 inaweka usawa kati ya habari na urudufu. Tunafanya kuwa mstari x<sub>i</sub>x<sub>j</sub> kupitia vigezo vya msaada y<sub>i j</sub> yenye y<sub>i j</sub> ≤ x<sub>i</sub>, y<sub>i j</sub> ≤ x<sub>j</sub>, y<sub>i j</sub> ≥ x<sub>i</sub>+x<sub>j</sub>−1, na kutoa programu ya mstari yenye namba kamili mchanganyiko. Vikwazo vinahakikisha y<sub>i j</sub> = 1 ikiwa x<sub>i</sub> na x<sub>j</sub> zote zimechaguliwa, hivyo adhabu inatumika tu kwa vitu vinavyofanana vilivyochaguliwa pamoja. Tunatoa maelezo kamili kuhusu RABS katika nyongeza.

## 7 Matokeo na Mjadala

Katika mazingira ya gharama sawa, BatchBALD inafikia utendaji bora zaidi katika lugha nyingi, kwa hivyo tunaitumia kama msingi mkuu na kama dhima ya uwingi wa taarifa ndani ya KnapsackBALD.

Chini ya gharama zisizo sawa, HS-BDK na LC-BDK zote zinauboresha kulinganisha na msingi, na ukubwa wa uboreshaji kuongezeka kadiri ugumu wa gharama unavyoongezeka. Katika hali zetu zote, faida ni ndogo katika ukali wa chini na kubwa katika ukali wa juu (takriban +12%), ikionyesha kuwa upataji unaozingatia gharama ni faida hasa wakati gharama ziko mbalimbali zaidi.

Aina hizi mbili zinaonyesha mifumo tofauti. LC-BDK mara nyingi inaonyesha faida za kulinganisha kubwa zaidi katika ukali wa juu katika Hali 1 na 3, wakati HS-BDK inaonyesha uboreshaji thabiti zaidi katika lugha na hali, hasa katika Hali 2. Hizi ni uchunguzi wa maelezo kutoka kwa majaribio yetu badala ya madai kuhusu mifumo ya msingi.

Uchambuzi wa miteremko katika Picha 1 unathibitisha mienendo hii: miteremko ni chanya kwa njia zote mbili kadiri ukali unavyoongezeka, na LC-BDK ikionyesha kwa ujumla miteremko mikali zaidi katika Hali 1 na 3 na HS-BDK ikionyesha miteremko tambarare lakini chanya. Kwa ujumla, mbinu zote mbili zinaushinda msingi kwa uwazi zaidi kadiri tofauti ya gharama inavyoongezeka.

Kwa ufupi, majaribio yetu yanaonyesha kuwa uteuzi wa batch unaozingatia gharama hutoa faida zinazoongezeka kadiri ukali wa gharama unavyoongezeka. Kati ya mikakati miwili hiyo, LC-BDK huwa na maboresho makubwa zaidi katika ukali wa juu, wakati HS-BDK inatoa faida thabiti zaidi katika mazingira yote. Tunaripoti mienendo hii kama uchunguzi wa kimajaribio maalum kwa hali zetu na mifano ya gharama.

## 8 Hitimisho

Makala hii inatambulisha mpangilio mpya wa ujifunzaji amilifu wenye gharama zisizo sawa ili kuboresha uteuzi wa sampuli kwa modeli za ujifunzaji wa mashine katika lugha za Afrika zinazokosa rasilimali. Tulipendekeza njia mbili, HS-BDK na LC-BDK, na kuzitathmini kwa viwango vinavyoongezeka vya ukali wa gharama ya upataji. Njia zetu zilionyesha ubora wa juu kuliko misingi, na pengo la utendaji likipanuka kadiri ukali wa gharama unavyoongezeka. Chini ya hali za gharama za ufafanuzi tofauti zilizochunguzwa, matokeo haya yanaonyesha kuwa kuzingatia waziwazi tofauti za gharama katika uteuzi wa sampuli kunaweza kuboresha utendaji kwa kiasi kikubwa, hasa katika mazingira yenye vikwazo vya rasilimali. Utafiti wa baadaye unaweza kuchunguza upanuzi wa mbinu hizi kwa maeneo mengine na mipangilio ya gharama ili kuboresha zaidi uwezo wa kubadilika na utendaji wa mfano.

## 9 Mapungufu

Kazi hii inaanzisha mfumo mpya wa ujifunzaji amilifu unaotambua gharama, uliobinafsishwa kwa mazingira yasiyo na rasilimali za kutosha, na inaonyesha uboreshaji unaoendelea katika lugha mbalimbali za Afrika na miundo ya gharama.

Ingawa njia yetu inatumika kwa ujumla, tunalenga kwenye kazi za uainishaji wa maandishi na uigaji wa gharama zinazolingana na hali halisi. Kupanua mfumo huu hadi kwenye kazi nyingine (k.m., tafsiri ya mashine au sauti) na kuthibitisha katika mazingira halisi ya ufafanuzi bado ni njia muhimu za kazi za siku zijazo. Hata hivyo, njia hizi zinatumika kwa kazi nyingi na kutoa ushahidi wa kina wa uthabiti na kubadilika chini ya mienendo tofauti ya gharama za ufafanuzi.

## 10 Mazingatio ya Kimaadili na Hatari

Utafiti huu hauhusishi ukusanyaji wala ufafanuzi wa data nyeti. Majaribio yote hufanywa kwenye seti za data zinazopatikana kwa umma, na mbinu zilizopendekezwa hazitegemei modeli fulani na ni za kazi kwa ujumla. Lengo letu kuu ni kuboresha ufanisi na ujumuishaji katika teknolojia ya lugha yenye rasilimali chache, hasa kwa lugha za Afrika. Ingawa tunafanya uigaji wa hali za gharama, utekelezaji wa ulimwengu halisi unapaswa kuhakikisha kuwa mazoea ya ufafanuzi yanabaki wazi, shirikishi, na yanalingana na mahitaji ya jamii za ndani. Hii ni pamoja na kuheshimu utofauti wa lugha na kuepuka kudharau lahaja au makundi ya wasemaji wasiowakilishwa ipasavyo.

## Shukrani

Waandishi wanashukuru NVIDIA kwa kutoa rasilimali za kihisabati. Pia tunatambua msaada wa kifedha kutoka kwa mpango wa Canada CIFAR AI Chair. Utafiti huu ulifanyika kwa sehemu kutokana na fedha kutoka kwa Connected Minds Canada First Research Excellence Fund kwa Ines Arous.

## Maelezo

1 https://www.mturk.com/

## Marejeo

David Adelani, Jesujoba Alabi, Angela Fan, Julia Kreutzer, Xiaoyu Shen, Machel Reid, Dana Ruiter, Dietrich Klakow, Peter Nabende, Ernie Chang, Tajuddeen Gwadabe, Freshia Sackey, Bonaventure F. P. Dossou, Chris Emezue, Colin Leong, Michael Beukman, Shamsuddeen Muhammad, Guyo Jarso, Oreen Yousuf, Andre Niyongabo Rubungo, Gilles Hacheme, Eric Peter Wairagala, Muhammad Umair Nasir, Benjamin Ajibade, Tunde Ajayi, Yvonne Gitau, Jade Abbott, Mohamed Ahmed, Millicent Ochieng, Anuoluwapo Aremu, Perez Ogayo, Jonathan Mukiibi, Fatoumata Ouoba Kabore, Godson Kalipe, Derguene Mbaye, Allahsera Auguste Tapo, Victoire Memdjokam Koagne, Edwin Munkoh-Buabeng, Valencia Wagner, Idris Abdulmumin, Ayodele Awokoya, Happy Buzaaba, Blessing Sibanda, Andiswa Bukula, and Sam Manthalu. 2022. A few thousand translations go a long way! leveraging pre-trained models for African news translation. In Proceedings of the 2022 Conference of the North American Chapter of the Association for Computational Linguistics: Human Language Technologies, pages 3053–3070, Seattle, United States. Association for Computational Linguistics.

David Ifeoluwa Adelani, Marek Masiak, Israel Abebe Azime, Jesujoba Alabi, Atnafu Lambebo Tonja, Christine Mwase, Odunayo Ogundepo, Bonaventure F. P. Dossou, Akintunde Oladipo, Doreen Nixdorf, Chris Chinenye Emezue, sana al azzawi, Blessing Sibanda, Davis David, Lolwethu Ndolela, Jonathan Mukiibi, Tunde Ajayi, Tatiana Moteu, Brian Odhiambo, Abraham Owodunni, Nnaemeka Obiefuna, Muhidin Mohamed, Shamsuddeen Hassan Muhammad, Teshome Mulugeta Ababu, Saheed Abdullahi Salahudeen, Mesay Gemeda Yigezu, Tajuddeen Gwadabe, Idris Abdulmumin, Mahlet Taye, Oluwabusayo Awoyomi, Iyanuoluwa Shode, Tolulope Adelani, Habiba Abdulganiyu, Abdul-Hakeem Omotayo, Adetola Adeeko, Abeeb Afolabi, Anuoluwapo Aremu, Olanrewaju Samuel, Clemencia Siro, Wangari Kimotho, Onyekachi Ogbu, Chinedu Mbonu, Chiamaka Chukwuneke, Samuel Fanijo, Jessica Ojo, Oyinkansola Awosan, Tadesse Kebede, Toadoum Sari Sakayo, Pamela Nyatsine, Freedmore Sidume, Oreen Yousuf, Mardiyyah Oduwole, Tshinu Tshinu, Ussen Kimanuka, Thina Diko, Siyanda Nxakama, Sinodos Nigusse, Abdulmejid Johar, Shafie Mohamed, Fuad Mire Hassan, Moges Ahmed Mehamed, Evrard Ngabire, Jules Jules, Ivan Ssenkungu, and Pontus Stenetorp. 2023. Masakhanews: News topic classification for african languages. Preprint, arXiv:2304.09972.

Jesujoba O. Alabi, David Ifeoluwa Adelani, Marius Mosbach, and Dietrich Klakow. 2022. Adapting pretrained language models to African languages via multilingual adaptive fine-tuning. In Proceedings of the 29th International Conference on Computational Linguistics, pages 4336–4349, Gyeongju, Republic of Korea. International Committee on Computational Linguistics.

Jordan T. Ash, Chicheng Zhang, Akshay Krishnamurthy, John Langford, and Alekh Agarwal. 2020. Deep batch active learning by diverse, uncertain gradient lower bounds. In International Conference on Learning Representations.

Shayok Chakraborty. 2020. Asking the right questions to the right users: Active learning with imperfect oracles. Proceedings of the AAAI Conference on Artificial Intelligence, 34(04):3365–3372.

Derek Chen, Zhou Yu, and Samuel R Bowman. 2021. Clean or annotate: How to spend a limited data collection budget. arXiv preprint arXiv:2110.08355.

Pinar Donmez and Jaime G. Carbonell. 2008. Proactive learning: cost-sensitive active learning with multiple imperfect oracles. In Proceedings of the 17th ACM Conference on Information and Knowledge Management, CIKM '08, page 619–628, New York, NY, USA. Association for Computing Machinery.

Bonaventure F. P. Dossou, Atnafu Lambebo Tonja, Oreen Yousuf, Salomey Osei, Abigail Oppong, Iyanuoluwa Shode, Oluwabusayo Olufunke Awoyomi, and Chris Emezue. 2022. AfroLM: A self-active learning-based multilingual pretrained language model for 23 African languages. In Proceedings of The Third Workshop on Simple and Efficient Natural Language Processing (SustaiNLP), pages 52–64, Abu Dhabi, United Arab Emirates (Hybrid). Association for Computational Linguistics.

David Eberhard, Gary Simons, and Chuck Fennig. 2019. Ethnologue: Languages of the World, 22nd Edition.

Yarin Gal, Riashat Islam, and Zoubin Ghahramani. 2017a. Deep bayesian active learning with image data. In Proceedings of the 34th International Conference on Machine Learning - Volume 70, ICML'17, page 1183–1192. JMLR.org.

Yarin Gal, Riashat Islam, and Zoubin Ghahramani. 2017b. Deep Bayesian active learning with image data. In Proceedings of the 34th International Conference on Machine Learning-Volume 70, pages 1183–1192. JMLR. org.

Xiaoying Gan, Xiong Wang, Wenhao Niu, Gai Hang, Xiaohua Tian, Xinbing Wang, and Jun Xu. 2017. Incentivize multi-class crowd labeling under budget constraint. IEEE Journal on Selected Areas in Communications, 35(4):893–905.

Ruijiang Gao and Maytal Saar-Tsechansky. 2020. Costaccuracy aware adaptive labeling for active learning. Proceedings of the AAAI Conference on Artificial Intelligence, 34(03):2569–2576.

Mor Geva, Yoav Goldberg, and Jonathan Berant. 2019. Are we modeling the task or the annotator? an investigation of annotator bias in natural language understanding datasets. In Proceedings of the 2019 Conference on Empirical Methods in Natural Language Processing and the 9th International Joint Conference on Natural Language Processing (EMNLP-IJCNLP), pages 1161–1166, Hong Kong, China. Association for Computational Linguistics.

Rupak Raj Ghimire, Bal Krishna Bal, and Prakash Poudyal. 2023. Active learning approach for fine-tuning pre-trained ASR model for a low-resourced language: A case study of Nepali. In Proceedings of the 20th International Conference on Natural Language Processing (ICON), pages 82–89, Goa University, Goa, India. NLP Association of India (NLPAI).

Daniel Grießhaber, Johannes Maucher, and Ngoc Thang Vu. 2020. Fine-tuning bert for low-resource natural language understanding via active learning. arXiv preprint arXiv:2012.02462.

Marek Herde, Denis Huseljic, Bernhard Sick, and Adrian Calma. 2021. A survey on cost types, interaction schemes, and annotator performance models in selection algorithms for active learning in classification. IEEE Access, 9:166970–166989.

Maxime Heuillet, Ola Ahmad, and Audrey Durand. 2024. Neural active learning meets the partial monitoring framework. In Proceedings of the Fortieth Conference on Uncertainty in Artificial Intelligence, volume 244 of Proceedings of Machine Learning Research, pages 1621–1639. PMLR.

Sheng-Jun Huang, Jia-Lve Chen, Xin Mu, and Zhi-Hua Zhou. 2017. Cost-effective active learning from diverse labelers. In Proceedings of the Twenty-Sixth International Joint Conference on Artificial Intelligence, IJCAI-17, pages 1879–1885.

Moksh Jain, Emmanuel Bengio, Alex HernandezGarcia, Jarrid Rector-Brooks, Bonaventure F. P. Dossou, Chanakya Ajit Ekbote, Jie Fu, Tianyu Zhang, Michael Kilgour, Dinghuai Zhang, Lena Simine, Payel Das, and Yoshua Bengio. 2022. Biological sequence design with GFlowNets. In Proceedings of the 39th International Conference on Machine Learning, volume 162 of Proceedings of Machine Learning Research, pages 9786–9801. PMLR.

Pratik Joshi, Sebastin Santy, Amar Budhiraja, Kalika Bali, and Monojit Choudhury. 2020. The state and fate of linguistic diversity and inclusion in the NLP world. In Proceedings of the 58th Annual Meeting of the Association for Computational Linguistics, pages 6282–6293, Online. Association for Computational Linguistics.

Hans Kellerer, Ulrich Pferschy, David Pisinger, Hans Kellerer, Ulrich Pferschy, and David Pisinger. 2004. Introduction to np-completeness of knapsack problems. Knapsack problems, pages 483–493.

Andreas Kirsch, Joost van Amersfoort, and Yarin Gal. 2019. BatchBALD: efficient and diverse batch acquisition for deep Bayesian active learning. Curran Associates Inc., Red Hook, NY, USA.

Andreas Kirsch, Sebastian Farquhar, Parmida Atighehchian, Andrew Jesson, Frederic BranchaudCharron, and Yarin Gal. 2023. Stochastic batch acquisition: A simple baseline for deep active learning. Preprint, arXiv:2106.12059.

Akshay Krishnamurthy, Alekh Agarwal, Tzu-Kuo Huang, John Langford, and Hal Daumé III. 2019. Active learning for cost-sensitive classification. Journal of Machine Learning Research.

Adithya Kulkarni, Mohna Chakraborty, Sihong Xie, and Qi Li. 2023. Optimal budget allocation for crowdsourcing labels for graphs. In Uncertainty in Artificial Intelligence, pages 1154–1163. PMLR.

Ji-Ung Lee, Christian M. Meyer, and Iryna Gurevych. 2020. Empowering Active Learning to Jointly Optimize System and User Demands. In Proceedings of the 58th Annual Meeting of the Association for Computational Linguistics, pages 4233–4247, Online. Association for Computational Linguistics.

Karan Malhotra, Shubham Bansal, and Sriram Ganapathy. 2019. Active learning methods for low resource end-to-end speech recognition. In Interspeech, pages 2215–2219.

Katerina Margatina, Giorgos Vernikos, Loïc Barrault, and Nikolaos Aletras. 2021. Active learning by acquiring contrastive examples. In Proceedings of the 2021 Conference on Empirical Methods in Natural Language Processing, pages 650–663, Online and Punta Cana, Dominican Republic. Association for Computational Linguistics.

Wilhelmina Nekoto, Vukosi Marivate, Tshinondiwa Matsila, Timi Fasubaa, Taiwo Fagbohungbe, Solomon Oluwole Akinola, Shamsuddeen Muhammad, Salomon Kabongo Kabenamualu, Salomey Osei, Freshia Sackey, Rubungo Andre Niyongabo, Ricky Macharm, Perez Ogayo, Orevaoghene Ahia, Musie Meressa Berhe, Mofetoluwa Adeyemi, Masabata Mokgesi-Selinga, Lawrence Okegbemi, Laura Martinus, Kolawole Tajudeen, Kevin Degila, Kelechi Ogueji, Kathleen Siminyu, Julia Kreutzer, Jason Webster, Jamiil Toure Ali, Jade Abbott, Iroro Orife, Ignatius Ezeani, Idris Abdulkadir Dangana, Herman Kamper, Hady Elsahar, Goodness Duru, Ghollah Kioko, Murhabazi Espoir, Elan van Biljon, Daniel Whitenack, Christopher Onyefuluchi, Chris Chinenye Emezue, Bonaventure F. P. Dossou, Blessing Sibanda, Blessing Bassey, Ayodele Olabiyi, Arshath Ramkilowan, Alp Öktem, Adewale Akinfaderin, and Abdallah Bashir. 2020. Participatory research for low-resourced machine translation: A case study in African languages. In Findings of the Association for Computational Linguistics: EMNLP 2020, pages 2144–2160, Online. Association for Computational Linguistics.

Hieu T. Nguyen and Arnold Smeulders. 2004. Active learning using pre-clustering. In Proceedings of the Twenty-First International Conference on Machine Learning, ICML '04, page 79, New York, NY, USA. Association for Computing Machinery.

Ozan Sener and Silvio Savarese. 2018a. Active learning for convolutional neural networks: A core-set approach. In International Conference on Learning Representations.

Ozan Sener and Silvio Savarese. 2018b. Active learning for convolutional neural networks: A core-set approach. In International Conference on Learning Representations.

Burr Settles. 2012. Active learning. Synthesis Lectures on Artificial Intelligence and Machine Learning, 6(1):1–114.

Burr Settles, Mark Craven, and Lewis Friedland. Active learning with real annotation costs.

Aditya Siddhant and Zachary C Lipton. 2018. Deep Bayesian active learning for natural language processing: Results of a large-scale empirical study. arXiv preprint arXiv:1808.05697.

Katrin Tomanek and Udo Hahn. 2010. A comparison of models for cost-sensitive active learning. In Coling 2010: Posters, pages 1247–1255, Beijing, China. Coling 2010 Organizing Committee.

Keze Wang, Dongyu Zhang, Ya Li, Ruimao Zhang, and Liang Lin. 2017. Cost-effective active learning for deep image classification. IEEE Transactions on Circuits and Systems for Video Technology, 27(12):2591–2600.

Kaige Xie, Cheng Chang, Liliang Ren, Lu Chen, and Kai Yu. 2018. Cost-sensitive active learning for dialogue state tracking. In Proceedings of the 19th Annual SIGdial Meeting on Discourse and Dialogue, pages 209–213, Melbourne, Australia. Association for Computational Linguistics.

Chicheng Zhang and Kamalika Chaudhuri. 2015. Active learning from weak and strong labelers. In Advances in Neural Information Processing Systems, volume 28. Curran Associates, Inc.

## Muundo wa Jumla wa RABS

Tunazingatia tatizo la uteuzi kwenye seti ya vitu vichaguzi n, vilivyotajwa na i ∈ {1, . . . , b}. Kila kitu kinahusishwa na alama ya habari a<sub>i</sub> ≥ 0, gharama g(x<sub>i</sub>) ≥ 0, na kinaweza kulinganishwa kwa jozi na vitu vingine kupitia kipimo cha mfanano sim<sub>i j</sub> ≥ 0 kwa kila jozi tofauti (i, j) yenye i < j. Kigezo cha uamuzi x<sub>i</sub> ∈ {0, 1} kinaonyesha kama kitu i kimechaguliwa.

Lengo ni kuchagua sehemu ya vitu inayozidisha habari jumla huku ikiadhibu urudufu, kulingana na bajeti jumla inayopatikana C<sup>r</sup> kwenye gharama. Muundo wa asili wa tatizo hilo ni

p12-01.png

Neno la kwanza katika Eq. 6 linatoa tuzo kwa kuchagua vitu vyenye habari, wakati neno la pili linatoa adhabu kwa kuchagua vitu vinavyofanana kwa pamoja, hivyo kuhamasisha utofauti. Mipaka ya bajeti Eq. 7 inahakikisha kwamba gharama ya jumla ya vitu vilivyochaguliwa haizidi C<sup>r</sup>.

## A.1 Ufanyaji kuwa Mstari

Vipengele vya mraba x<sub>i</sub>x<sub>j</sub> hufanya mfano kuwa mpango wa mraba wa binary. Ili kupata mpango sawa wa mstari, tunaanzisha vigezo saidizi vinavyoendelea y<sub>i j</sub> ∈ [0, 1] kwa i < j, kila kimoja kinawakilisha bidhaa x<sub>i</sub>x<sub>j</sub>. Modeli iliyofanywa kuwa mstari ni

p12-04.png

Vikwazo (Milinganyo 10-12) huhakikisha kuwa y<sub>i j</sub> = 1 ikiwa na tu ikiwa x<sub>i</sub> na x<sub>j</sub> zote ni 1, jambo ambalo ni muhimu kwa sababu neno sim<sub>i j</sub> linatolewa katika lengo na hivyo linawakilisha adhabu. Bila kikomo cha chini (Eq. 12), kitatuzi kinaweza kuweka y<sub>i j</sub> = 0 ili kuepuka adhabu hata wakati vitu vyote viwili vimechaguliwa.

## A.2 Ufafanuzi wa Jozi Moja

Kwa jozi maalum (i, j), tunafafanua a := a<sub>i</sub>, b := a<sub>j</sub>, na c := sim<sub>i j</sub> ≥ 0. Kwa maamuzi ya binari x<sub>i</sub>, x<sub>j</sub> ∈ {0, 1}, mchango wa jozi kwa lengo, chini ya bajeti ya chaguo la vitu viwili c<sub>i</sub>x<sub>i</sub> + c<sub>j</sub>x<sub>j</sub> ≤ R, ni

p12-10.png

Hapa y ni kigezo saidizi kinacholingana kabisa na x<sub>i</sub>x<sub>j</sub> katika ufumbuzi wowote bora wa binari, kuhakikisha adhabu c inatumika tu wakati vitu vyote viwili vimechaguliwa.

## A.3 Matokeo na Uchambuzi

Katika hali zote tatu, adhabu ya urudufu inaonyesha kilele tambarare thabiti: λ = 0.6 hutoa Macro-F1 ya juu zaidi kwa lugha karibu zote katika Hali 1 na 2, na kwa lugha nyingi katika Hali 3 (ikiwa na ubaguzi mdogo ambapo λ = 0.8 ni bora kidogo). Utendaji hutofautiana kidogo juu ya masafa λ ∈ {0.5, 1.0}, ikionyesha kuwa njia hii si nyeti sana kwa mabadiliko ya wastani katika nguvu ya adhabu. Thamani kubwa za λ huwa na mwelekeo wa kuchagua kidogo katika maeneo yenye msongamano (alama za chini katika λ = 1.0), wakati thamani ndogo hupunguza faida ya kuondoa kurudia (alama za chini katika λ = 0.5).

p13-01.png

Jedwali 5: Alama za Macro-F1 katika Mazingira 1, 2, na 3 kwa thamani tofauti za uzito wa utofauti λ. Bora kwa lugha (safu) ndani ya kila sehemu ya mazingira iko kwa herufi nzito.

Kwa pamoja, matokeo yanathibitisha kutumia uzito mdogo wa chaguo-msingi wa urudufu, λ≈0.6, na kwa hiari kurekebisha ndani ya [0.6, 0.8] ikiwa duru ya maendeleo inapatikana.

## B Vigezo vya Juu vya Majaribio

p13-02.png

Jedwali 6: Mpangilio wa Majaribio kwa Kufunza Modeli
