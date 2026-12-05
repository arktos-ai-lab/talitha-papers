> Machine translation (sw) of "Pretraining Strategies using Monolingual and Parallel Data for Low-Resource Machine Translation" by Idriss Nguepi Nguefack, Mara Finkelstein, Toadoum Sari Sakayo, https://aclanthology.org/2025.africanlp-1.6/, licensed Creative Commons Attribution 4.0 International (https://creativecommons.org/licenses/by/4.0/). Translation by Ernst van Gassen (Arktos AI Lab), made with open models (fix-deepseek-v4-pro, glossary, madlad-7b, opus-mt, qwen3.6-27b); checked against the original by automated review, and sentences with errors were replaced by another open-model translation; not reviewed by a human; changes were made.

## Mikakati ya Mafunzo ya Awali kwa Kutumia Data ya Lugha Moja na Data Sambamba kwa Tafsiri ya Mashine ya Rasilimali Chache

Idriss Nguepi Nguefack, Mara Finkelstein, Toadoum Sari Sakayo

**Taasisi**  
Idriss Nguepi Nguefack  
Mara Finkelstein  
Toadoum Sari Sakayo  
AIMS Senegal  
Google  
AIMS Senegal  
  
  


## Muhtasari

Makala hii ya utafiti inachunguza ufanisi wa mikakati mbalimbali ya mafunzo ya awali kwa ajili ya kuunda miundo ya tafsiri ya mashine iliyobinafsishwa kwa lugha zenye rasilimali chache. Ingawa kazi hii inazingatia lugha kadhaa zenye rasilimali chache, ikiwa ni pamoja na Afrikaans, Kiswahili, na Kizulu, mfano wa tafsiri umebuniwa hasa kwa Lingala, lugha ya Kiafrika yenye rasilimali pungufu, ukijenga juu ya mbinu ya mafunzo ya awali iliyoanzishwa na Reid na Artetxe (2021), ambayo ilibuniwa awali kwa lugha zenye rasilimali nyingi. Kupitia mfululizo wa majaribio ya kina, tunachunguza mbinu tofauti za mafunzo ya awali, ikiwemo ujumuishaji wa lugha nyingi na matumizi ya data ya lugha moja na data sambamba wakati wa awamu ya mafunzo ya awali. Matokeo yetu yanaonyesha kuwa mafunzo ya awali kwenye lugha nyingi na kutumia data ya lugha moja na data sambamba huongeza ubora wa tafsiri kwa kiasi kikubwa. Utafiti huu unatoa maarifa muhimu kuhusu mikakati bora ya mafunzo ya awali kwa tafsiri ya mashine ya lugha zenye rasilimali chache, ukisaidia kuziba pengo la utendaji kati ya lugha zenye rasilimali nyingi na lugha zenye rasilimali chache. Matokeo yanachangia lengo kubwa la kuendeleza mifano ya NLP ya pamoja na sahihi zaidi kwa jamii zilizotengwa na idadi ndogo ya watu. Nambari na seti za data zilizotumika katika utafiti huu zinapatikana kwa umma ili kurahisisha utafiti zaidi na kuhakikisha uwezekano wa kurudia, isipokuwa data fulani ambayo inaweza kuwa haijapatikana tena kutokana na mabadiliko katika upatikanaji wa umma.

## 1 Utangulizi

Katika miaka ya hivi karibuni, mbinu za mafunzo ya awali zimepata umaarufu mkubwa na kubadilisha uwanja wa uchakataji wa lugha asilia (NLP). Mafunzo ya awali huhusisha kufunza mfano wa lugha kwenye korasi kubwa ya data ya maandishi, ikiwezesha kujifunza mifumo na uwakilishi wa jumla wa kisarufi. Mfano uliofunzwa kabla unaweza kisha kurekebishwa kwa kazi maalum za mkondo wa chini, kama vile uchambuzi wa hisia, utambuzi wa entiti zilizopewa jina, au tafsiri ya mashine, na kusababisha maboresho makubwa ya utendaji. Ingawa mafunzo ya awali yameonyesha mafanikio ya ajabu katika lugha zenye rasilimali nyingi kama vile Kiingereza, Kihispania, na Kichina, kutumia mbinu hizi kwa lugha zenye rasilimali chache kunaleta changamoto kubwa. Lugha hizi mara nyingi hazina seti kubwa za data zinazohitajika kwa mafunzo bora ya awali, na hivyo kupunguza utendaji wa mifano ya NLP.

Licha ya changamoto hizi, watafiti wamechunguza kwa bidii mbinu mbalimbali za mafunzo ya awali zilizobinafsishwa kwa lugha zenye rasilimali chache (Costa-Jussà et al., 2022). Mbinu hizi ni pamoja na ujifunzaji bila usimamizi na nusu-usimamizi, ujifunzaji hamishi, na mafunzo ya awali kati ya lugha (Khoboko et al., 2025). Mbinu zisizosimamiwa hutumia kiasi kikubwa cha data isiyo na alama ili kujifunza uwakilishi wenye maana, wakati mbinu za nusu-kusimamiwa huongeza utendaji wa mfano kwa kuunganisha data iliyo na alama chache na data nyingi isiyo na alama. Ujifunzaji hamishi unahusisha mafunzo ya awali ya modeli katika lugha yenye rasilimali nyingi na uboreshaji modeli katika lugha yenye rasilimali chache, ukitumia mfanano wa kiisimu (Zheng et al., 2021). Mafunzo ya awali kati ya lugha yanapanua dhana hii kwa kufunza modeli katika lugha nyingi kwa wakati mmoja, na kuziwezesha kujifunza uwakilishi wa pamoja.

Mbinu hizi zina matumaini makubwa kwa kuendeleza NLP katika lugha zenye rasilimali chache, ambazo mara nyingi huzungumzwa na jamii zilizotengwa na zisizowakilishwa. Kutengeneza mikakati bora zaidi ya mafunzo ya awali kunaweza kusaidia kupunguza uhaba wa data na kuchangia katika kuunda mifano ya NLP yenye usahihi zaidi, ujumuishaji, na uzingatiaji wa utamaduni (Adebara et al., 2024). Kuhakikisha kwamba teknolojia za NLP zinanufaisha lugha zote na jamii, bila kujali rasilimali zilizopo, ni hatua muhimu kuelekea ujumuishaji wa lugha (Okolo na Tano, 2024).

Katika kazi hii, tunatathmini ufanisi wa mbinu mbalimbali za mafunzo ya awali kwa lugha zenye rasilimali chache, kwa kuzingatia hasa lugha ya Lingala, lugha ya Kiafrika yenye rasilimali pungufu. Kwa lengo hili, tulichanganya data ya lugha moja na data sambamba, tukidhani kuwa njia hii itatoa matokeo bora zaidi. Tulifanya mafunzo ya awali kwa modeli nyingi kwa kutumia mbinu zilizoelezwa na Reid et al. (2021) na Reid na Artetxe (2021), ambazo zinatofautiana katika aina za data zinazotumika kwa mafunzo ya awali. Hasa, tunachunguza athari za kujumuisha lugha nyingi na kutumia data za lugha moja na data sambamba wakati wa mafunzo ya awali. Hatimaye, tulitathmini modeli hizi zilizopewa mafunzo ya awali kwa kuziboresha kwenye kazi ya tafsiri ya mashine ya mfuatano-kwa-mfuatano kutoka Kiingereza hadi Lingala. Matokeo yetu yanatoa maarifa muhimu kuhusu mikakati bora ya mafunzo ya awali kwa tafsiri ya mashine yenye rasilimali chache na yanachangia lengo pana la kuunda teknolojia jumuishi zaidi za NLP.

## 2 Kazi Zinazohusiana

Tafiti nyingi za awali kuhusu mafunzo ya awali ya lugha nyingi zimetegemea hasa data ya lugha moja (Reid et al., 2021; Pires et al., 2019; Song et al., 2019; Liu et al., 2020). Ingawa ni ya msingi, njia hii haifaidii kikamilifu uwezo wa data sambamba. Mapendekezo kadhaa yamejaribu kuunganisha data sambamba katika mifano ya encoder pekee kwa kufunza mifano miwili kwa wakati mmoja: mfano mmoja wa encoder pekee uliofunzwa kwa lugha ya chanzo na mfano mmoja wa decoder pekee uliofunzwa kwa lugha ya lengo. Wakati wa mafunzo, mfano wa encoder-pekee huzalisha uwakilishi wa siri wa sentensi za chanzo, ambazo kisha hutumiwa kufundisha mfano wa decoder-pekee ili kuzalisha sentensi za lengo (Lample na Conneau, 2019; Hu et al., 2020). Baadhi ya mbinu hubadilisha maneno kulingana na kamusi ya lugha mbili, sawa na lengo la kuondoa kelele katika kamusi (Wu et al., 2019), wakati wengine hutumia kamusi za lugha nyingi lakini hulenga tu lugha zenye rasilimali nyingi (Reid na Artetxe, 2021).

Hata hivyo, njia hizi mara nyingi hushindwa kutumia kwa ufanisi taarifa tajiri katika data sambamba, hasa kwa lugha zenye rasilimali chache. Kinyume chake, mifano ya mfuatano-kwa-mfuatano inatoa njia rahisi zaidi na ya kiasili ya kuunganisha data sambamba. Kwa kujenga juu ya kazi ya Reid na Artetxe (2021), tulijumuisha korasi sambamba katika mafunzo ya awali ya mfuatano-kwa-mfuatano kwa kulisha sentensi sambamba zilizounganishwa kwa kisimbuzi na kutumia mikakati tofauti ya ufichaji. Tofauti na Reid na Artetxe (2021), njia yetu inalenga hasa lugha zenye rasilimali chache huku ikiendelea kutumia mbinu inayofanana.

Maendeleo ya hivi karibuni katika mafunzo ya awali ya lugha nyingi yameboresha zaidi utendaji wa mifano ya NLP kwa lugha zenye rasilimali chache. Kwa mfano, (Pires et al., 2019) walionyesha kuwa multilingual BERT (mBERT) inashika kwa ufanisi maonyesho ya kati ya lugha, ingawa utafiti wao ulizingatia hasa lugha za rasilimali kubwa. Vilevile, (Song et al., 2019) walianzisha mfumo wa MASS, ambao hutumia lengo la mafunzo ya awali la mfuatano-kwa-mfuatano uliofichwa ili kuboresha mifano ya tafsiri ya mashine. Hata hivyo, tafiti hizi hazikuchunguza kwa kina ujumuishaji wa data sambamba kwa lugha zenye rasilimali chache.

Zaidi ya hayo, (Liu et al., 2020) walipendekeza mafunzo ya awali ya lugha nyingi ya kuondoa kelele kwa ajili ya tafsiri ya mashine ya neva, wakionyesha faida za mafunzo katika lugha nyingi. Kazi yao ilisisitiza umuhimu wa kutumia data ya lugha moja na ya sambamba ili kuboresha ubora wa tafsiri. Kwa kujenga juu ya maarifa haya, utafiti wetu unapanua mikakati hii ya mafunzo ya awali kwa lugha zenye rasilimali chache.

Kwa kuunganisha data ya lugha moja na data sambamba wakati wa mafunzo ya awali, tunalenga kushinda vikwazo vya mbinu zilizopo na kuunda mikakati bora zaidi ya tafsiri ya mashine kwa lugha zenye rasilimali chache. Kazi yetu inachangia katika kundi linalokua la utafiti kuhusu mafunzo ya awali ya lugha nyingi na inatoa maarifa muhimu kuhusu uundaji wa miundo ya NLP jumuishi na sahihi kwa lugha zisizowakilishwa vya kutosha.

## 3 Tatizo

Licha ya maendeleo makubwa katika usindikaji wa lugha asilia (NLP) na tafsiri ya mashine, faida za teknolojia hizi hazijasambazwa sawasawa katika lugha zote. Lugha zenye rasilimali nyingi, kama vile Kiingereza, Kihispania, na Kichina, zimeona uboreshaji mkubwa katika ubora wa tafsiri na maombi ya NLP kutokana na upatikanaji wa seti kubwa za data na utafiti mpana. Hata hivyo, lugha zenye rasilimali chache, ambazo mara nyingi huzungumzwa na jamii zilizotengwa na idadi ya watu wasiowakilishwa ipasavyo, zinaendelea kubaki nyuma (Costa-Jussà et al., 2022). Tofauti hii hutokeza magumu makubwa katika nyanja mbalimbali, kutia ndani elimu, utunzaji wa afya, na mawasiliano ya kidijitali.

Katika muktadha wa elimu, ukosefu wa zana bora za tafsiri ya mashine kwa lugha zenye rasilimali chache husababisha kizuizi cha kupata vifaa na nyenzo za kielimu. Wanafunzi na walimu katika maeneo ambapo lugha hizi zinazungumzwa mara nyingi hutegemea nyenzo katika lugha zenye rasilimali nyingi, jambo ambalo linaweza kuzuia uelewa na matokeo ya kujifunza. Kuboresha tafsiri ya mashine kwa lugha zenye rasilimali chache kunaweza kuwezesha uundaji na usambazaji wa maudhui ya elimu katika lugha za asili (Steigerwald et al., 2022), hivyo kuboresha ufikiaji na ufanisi wa elimu.

Zaidi ya hayo, katika mazingira ya huduma za afya (Al Shamsi et al., 2020), mawasiliano sahihi ni muhimu kwa utambuzi na matibabu ya wagonjwa. Vizuizi vya lugha vinaweza kusababisha mawasiliano mabaya, utambuzi usio sahihi, na matibabu duni. Zana za tafsiri ya mashine zilizobinafsishwa kwa lugha zenye rasilimali chache zinaweza kusaidia kufunga mapengo haya, kuhakikisha watoaji huduma za afya wanaweza kuwasiliana kwa ufanisi na wagonjwa wanaozungumza lugha hizi.

Aidha, mgawanyiko wa kidijitali unazidishwa na ukosefu wa msaada kwa lugha zenye rasilimali chache katika programu na teknolojia za mtandao (Kreienbrinck et al., 2024). Watumiaji wanaozungumza lugha hizi mara nyingi wanakabiliwa na matatizo katika kufikia na kuwasiliana na maudhui ya kidijitali, ambayo hupunguza ushiriki wao katika uchumi wa kidijitali wa kimataifa. Kwa kuboresha tafsiri ya mashine kwa lugha zenye rasilimali chache, tunaweza kufanya majukwaa ya kidijitali yashirikiane zaidi na yapatikane kwa watumiaji wengi zaidi (Bella et al., 2023).

Utafiti huu unalenga kushughulikia changamoto hizi kwa kuchunguza mikakati bora ya mafunzo ya awali kwa mifumo ya tafsiri ya mashine iliyobinafsishwa kwa lugha zenye rasilimali chache. Hasa, tunazingatia Lingala, lugha ya Kiafrika yenye rasilimali chache, na kuchunguza athari za kujumuisha lugha nyingi na data za lugha moja na data sambamba wakati wa awamu ya mafunzo ya awali. Lengo letu ni kukuza mifumo bora zaidi na yenye ujumuishaji wa NLP inayoweza kuboresha mawasiliano, elimu, na ufikivu wa kidijitali kwa wasemaji wa lugha zenye rasilimali chache. Kwa kufanya hivyo, tunatumai kuchangia katika lengo la pana la kupunguza tofauti za lugha na kuendeleza ufikivu sawa wa habari na huduma.

## 4 Seti ya Data

Tulitumia seti mbalimbali za data katika mchakato wetu wa mafunzo ya awali kwa miundo tofauti, ikiwemo seti za data za lugha moja (Kiingereza, Lingala, Kiafrikana, Kiswahili, na Kizulu), pamoja na seti za data sambamba kwa ajili ya uboreshaji modeli. Ili kutoa muhtasari kamili wa data iliyotumika kwa kila lugha, tafadhali angalia Jedwali 1 hapa chini. Inapaswa kubainishwa kuwa tunatumia data za lugha moja na data sambamba kwa mafunzo ya awali, wakati kwa uboreshaji modeli, ni data sambamba pekee inayotumika.

## 4.1 Chanzo cha Data

Tulitumia seti za data za sambamba na za lugha moja katika utafiti wetu. Hasa, seti za data sambamba zilipatikana kutoka kwa AfroMT (Reid et al., 2021), kigezo kamili cha tafsiri ya lugha za Kiafrika. Seti za data za lugha moja za Afrikaans, Kiingereza, Lingala, Kiswahili, na Kizulu zilitokana na seti ya data ya programu huria ya CC-100, ambayo inatoa mkusanyiko mbalimbali wa korasi za lugha moja kwa lugha mbalimbali. Inafaa kukumbuka kwamba baadhi ya data hizi huenda zisipatikane hadharani tena. Seti za data zinatoka kwenye vyanzo tofauti na hutofautiana kwa ukubwa na idadi ya sentensi kwa kila lugha, kama ilivyoelezwa kwa kina katika Jedwali 1.

## 4.2 Ubora wa Data na Uchakataji wa Awali

Ili kuhakikisha nguvu ya mifano yetu, tulitumia hatua kadhaa za utengenezaji wa awali kusafisha na kuongeza data. Hatua hizi ni pamoja na uanishaji wa tokeni, usawazishaji, na kuondolewa maradufu. Aidha, tulishughulikia ukosefu wa usawaziko wa data, hasa kwa lugha zenye rasilimali chache kama Lingala, kwa kutumia mbinu kama vile ujalizaji data na usamplishaji ongezi. Hatua hizi za utayarishaji wa awali zilikuwa muhimu kwa kuboresha ubora na uthabiti wa seti za data zilizotumika katika majaribio yetu.

## 4.3 Mgawanyo wa Data

Kulingana na idadi ya sentensi kwa kila lugha iliyoonyeshwa katika Jedwali 1, tulitenga sentensi 3,000 kila moja kwa ajili ya kupima na kuthibitisha katika data sambamba, huku sentensi zilizobaki zikitumika kwa mafunzo wakati wa awamu ya mafunzo ya awali na uboreshaji modeli. Kwa data ya lugha moja, tulitenga 10% kwa ajili ya majaribio, 10% kwa ajili ya uthibitisho, na 80% iliyobaki kwa ajili ya mafunzo katika kila lugha, lakini tu wakati wa hatua ya mafunzo ya awali. Mkakati huu wa kugawanya data ulihakikisha seti ya data iliyosawazishwa na inayowakilisha kwa ajili ya hatua zote mbili za mafunzo ya awali na uboreshaji modeli.

## 5 Miundo na Mbinu

Sehemu hii inawasilisha modeli na mbinu zilizotumika katika utafiti wetu, ikilenga michakato ya mafunzo ya awali na uboreshaji modeli (angalia Kielelezo 1). Lengo letu ni kutathmini ufanisi wa mbinu mbalimbali za mafunzo ya awali na kulinganisha athari zake kwenye utendaji wa mifano ya tafsiri ya mashine kwa lugha zenye rasilimali chache. Hasa, tunazifunza awali modeli zetu katika lugha nne za Afrika (Lingala, Afrikaans, Kiswahili, Kizulu) na kuzitathmini kwenye shughuli za tafsiri ya mashine kutoka Kiingereza hadi Lingala.

p04-01.png

Jedwali la 1: Maelezo ya Seti ya Data

p04-02.png

Kielelezo 1: Chati ya mtiririko kutoka mafunzo ya awali hadi urekebishaji modeli

## 5.1 Miundo ya Mifano

## 5.1.1 Usanifu wa mBART

Mfano wa mBART (Liu et al., 2020) ni kisimbaji-kiotomatiki cha kuondoa kelele cha mfuatano-kwa-mfuatano kilichofunzwa awali kwenye korasi kubwa za lugha moja zinazoenea lugha 25. Inatumia muundo wa kawaida wa Transformer wenye tabaka 12 za encoder na tabaka 12 za decoder, kila moja ikiwa na vipimo vya ndani vya 1024 na vichwa 16 vya makini. Mfano huo unafundishwa kwa kutumia lengo la kuondoa kelele, ambapo pembejeo huharibiwa kwa kuficha, kufuta, au kubadilisha mpangilio wa vipashio msingi, na mfano hujifunza kurejesha mfuatano wa awali. mBART imeonyesha utendaji imara katika kazi za tafsiri ya mashine ya lugha nyingi, hasa katika matukio ya zero-shot na few-shot.

## 5.1.2 Muundo wa AfroBART

Mfano wa AfroBART (Reid et al., 2021) ni tofauti ya mfano wa BART ulioundwa mahsusi kwa lugha za Afrika. Inafundishwa awali kwa mchanganyiko wa data ya lugha moja na data sambamba kutoka lugha nane za Afrika, ikiwemo Lingala. AfroBART hutumia muundo wa Transformer unaofanana na mBART lakini umebadilishwa kulingana na sifa za kipekee na vikwazo vya data vya lugha za Kiafrika. Mtindo huu unalenga kushughulikia changamoto za lugha zenye rasilimali chache kwa kutumia mafunzo ya awali ya lugha nyingi na mbinu za ujifunzaji hamishi.

## 6 Vifaa na ratiba

Tulifanya mafunzo ya awali ya mifano yetu kwenye mashine moja iliyo na GPU mbili za NVIDIA T4, vCPU 32, na RAM ya GB 120, na kila awamu ya mafunzo ya awali ikichukua takriban siku nne. Uboreshaji ulifanywa kwenye mashine yenye GPU moja ya NVIDIA T4, vCPU 32, na RAM 60 GB, na ikichukua takriban siku moja kukamilika.

Rasilimali za kikompyuta zilizotumika katika utafiti huu zilitosha kushughulikia kwa ufanisi mafunzo ya awali na uboreshaji modeli. GPU za NVIDIA T4 ziliharakisha mchakato wa mafunzo, na kutuwezesha kufanya majaribio mengi ndani ya muda unaofaa. Zaidi ya hayo, RAM na vCPUs nyingi ziliwezesha utekelezaji laini, tukiruhusu kuchakata seti kubwa za data na kufunza mifumo changamano bila vikwazo vikubwa.

Mafunzo ya awali yalikuwa awamu iliyotumia muda mwingi zaidi, ikihitaji hadi siku tano kwa baadhi ya majaribio, hasa yale yanayohusisha lugha nyingi na seti kubwa za data. Kinyume chake, uboreshaji ulikuwa haraka kiasi, ukichukua takriban siku moja kukamilika. Matumizi haya bora ya rasilimali za kikompyuta na usimamizi makini wa muda yaliwezesha tathmini ya kina ya mikakati mbalimbali ya mafunzo ya awali na athari zake kwenye utendaji wa tafsiri ya mashine kwa lugha zenye rasilimali chache.

## 6.1 Mafunzo ya awali

Ili kuelewa vyema athari za aina tofauti za data kwenye mkakati wa mafunzo ya awali, tulifanya vikao vingi vya mafunzo ya awali, tukifanya marekebisho madogo kama vile kubadilisha aina ya data au kazi ya kuondoa kelele iliyotumika. Maelezo ya mbinu hizi za mafunzo ya awali yanatolewa katika sehemu zinazofuata.

## 6.1.1 Mafunzo ya Awali ya Kwanza

Kwa majaribio ya kwanza, tulitumia data ya lugha moja tu ya Lingala kutoka kwa AfroMT (Reid et al., 2021) (angalia maelezo ya data katika Jedwali 1). Tuligawa data zote kwa tokeni kwa kutumia SentencePiece (Kudo na Richardson, 2018), tukitumia msamiati wa lugha nyingi wa maneno madogo 80k.

Tulitumia utekelezaji wa mBART na kazi rahisi ya kuondoa kelele kutoka kwa maktaba ya fairseq (Ott et al., 2019) kufundisha mifano yetu. Mpangilio wetu ulijumuisha muundo wa Transformer-base wenye vipimo vya ndani vya 768, ukubwa wa mbele wa 3072, na tabaka 6 kwa pamoja kwa encoder na decoder. Urefu wa juu wa mlolongo ulikuwa 1024, na tulifunza mifano yetu kwa ukubwa wa kundi wa 1024 kwa mizunguko 100k kwenye GPU moja ya NVIDIA T4, yenye vCPUs 32 na RAM ya GB 60. Mchakato wa mafunzo ulichukua takriban masaa 24.

## 6.1.2 Mafunzo ya Awali ya Pili

Kwa jaribio hili, tulitumia data ya lugha moja ya lugha zote, isipokuwa Kiingereza, kwa kazi ya kuondoa kelele na pia data sambamba ya lugha zote kwa kazi ya kutafsiri. Njia hii iliunganisha kazi mbili (uondoaji kelele na tafsiri) juu ya aina mbili tofauti za data. Ingawa mbinu hii ilipendekezwa katika (Reid na Artetxe, 2021), ililenga hasa lugha zenye rasilimali nyingi; sisi tulitumia mbinu hiyo hiyo lakini tukalenga lugha zenye rasilimali chache.

Kuhusu parameta juu, tulitumia SentencePiece (Kudo na Richardson, 2018) kutenganisha data zote katika vipande, kwa kutumia msamiati wa lugha nyingi wa vipande vya maneno 80K. Pia tulitumia utekelezaji wa mBART kutoka kwenye maktaba ya fairseq2 (Ott et al., 2019) ili kufunza modeli yetu. Muundo wetu ulijumuisha muundo wa Transformer wenye vipimo vya ndani vya 768, ukubwa wa mbele wa 3072, na tabaka 6 kwa pamoja kwa encoder na decoder. Urefu wa juu wa mfuatano ulikuwa 1024, na tulifunza modeli yetu kwa ukubwa wa batchi wa 1024 kwa mizunguko 100K. Modeli hiyo ilikuwa na takriban vigezo milioni 162 na mafunzo yaliendelea kwa siku 4.

## 6.1.3 Mafunzo ya Awali ya Tatu

Kwa jaribio hili, tumetumia data ya lugha moja kutoka lugha zote (Kiafrikana, Kiingereza, Lingala, Kiswahili na Kizulu) kwa kazi ya kupunguza kelele, pamoja na data sambamba kutoka lugha zote (Kiingereza-Lingala, Kiingereza-Kiafrikana, Kiingereza-Kiswahili, na Kiingereza-Kizulu) kwa kazi ya tafsiri. Jaribio hili lilichanganya kazi mbili za mafunzo ya awali (kutakasa kelele na kutafsiri) kwa kutumia aina mbili tofauti za data (data ya lugha moja na data sambamba). Inafaa kutambua kwamba tulichagua sampuli nasibu ya MB 10 ya data ya lugha moja kutoka lugha ya Kiingereza. Kwa kujumuisha lugha zote katika hatua hii, tulilenga kufikia mfumo thabiti zaidi.

Kuhusu vigezo vya hali ya juu, tulitumia mpangilio uleule ulio katika jaribio la awali. Mfano huo ulikuwa na vigezo takriban milioni 162, na mafunzo yalidumu kwa siku 5. Baadaye tulirudisha jaribio hili kwa mpangilio uleule lakini tukiongeza data ya Kiingereza kutoka 10MB hadi 112MB.

## 6.1.4 Mafunzo ya Awali ya Nne

Tulifanya jaribio la nne ambamo tulitumia tu data za lugha mbili zilizo sambamba na za moja kwa moja, Kiingereza na Lingala. Inahitajika kutambua kwamba tulitumia kazi na vigezo vya juu vilevile kama katika jaribio la awali. Kuhusu muda wa mafunzo ya awali, ilichukua takriban siku mbili.

## 6.2 Urekebishaji

Sehemu hii inatoa muhtasari wa majaribio mbalimbali ya uboreshaji tuliyofanya kwenye mifano iliyopo, ikiwa ni pamoja na yale tuliyojifunza awali wenyewe. Tulitumia data sambamba iliyoelezwa kwenye Jedwali 1 kuboresha mifumo yote iliyofunzwa awali, kwa kuzingatia hasa tafsiri ya mashine kati ya Kiingereza na Kilingala.

Kama msingi, tulianza kwa kuboresha modeli ya mBART (Liu et al., 2020), ambayo imetayarishwa awali kwa lugha 25 zenye rasilimali nyingi lakini haijumuishi Lingala. Kisha, tulifanyia marekebisho maalum modeli ya AfroBART (Reid et al., 2021), ambayo imefunzwa awali kwa data ya lugha moja yenye rasilimali chache pekee, ikiwemo Lingala. Hatimaye, tuliendelea kuboresha modeli zetu zilizotayarishwa awali.

Tulitathmini matokeo ya mfumo kwa kutumia vipimo viwili vya tathmini ya kiotomatiki: BLEU iliyopunguzwa tokeni (Papineni et al., 2002) na chrF (Popović, 2015). Ingawa BLEU ni kipimo cha kawaida cha tafsiri ya mashine, tunatumia chrF kupima utendaji katika kiwango cha herufi, ikizingatiwa utajiri wa kimofolojia wa lugha katika benchmark ya AfroMT. Metriki zote mbili zilihesabiwa kwa kutumia maktaba ya SacreBLEU.

## 7 Matokeo na Mjadala

Kama inavyoonyeshwa katika Jedwali 2, tulifanya uboreshaji modeli kwenye modeli tano zilizofunzwa awali zenye miundo iliyotofautiana sana. Tulitumia modeli za mBART na AfroBART kama pointi za kuanzia ili kufunza modeli ya tafsiri ya kiotomatiki kutoka Kiingereza hadi Kilingala. Tathmini ya modeli hii ilionyesha kuwa AfroBART inafanya vizuri zaidi kuliko mBART kwa suala la alama zote za BLEU na chrF. Hii inaweza kuelezewa na ukweli kwamba data ya lugha moja iliyotumika kufundisha awali AfroBART inajumuisha Lingala, lugha lengwa ya tafsiri, wakati mBART inafundishwa awali tu kwenye lugha zenye rasilimali nyingi.

Alama za BLEU na chrF za Jaribio 1 ni chini sana kuliko zile za mBART na AfroBART. Hii inaweza kuhusishwa na ukweli kwamba data iliyotumika kufunza awali mfano wetu wa majaribio ilijumuisha data ya lugha moja pekee kutoka lugha moja (Lingala), wakati mBART ilifunzwa awali kwa lugha 25, na AfroBART ilifunzwa kwa lugha 8 za Afrika, ikiwemo Lingala. Kwa hiyo, tunaweza kuhitimisha kwa busara kwamba mafunzo ya awali kwa lugha nyingi yanaathiri kwa njia chanya utendaji wa mfano wa tafsiri unaotokea.

Alama zilizopatikana kutoka kwa tathmini ya mfano katika Jaribio 1 zilituongoza kufikiria mbinu nyingine iliyohusisha kutumia data ya lugha moja na data sambamba wakati wa awamu ya mafunzo ya awali. Njia hii ilisababisha ongezeko la pointi 2 za BLEU na pointi 2 za chrF ikilinganishwa na Jaribio 1. Kwa hivyo, tunaweza kusema kwa uhakika kwamba mkakati uliotumika katika jaribio hili ni faida zaidi kwa suala la alama zote za BLEU na chrF ikilinganishwa na Jaribio 1.

Tulifanya jaribio la ziada ambapo tuliongeza sampuli nasibu ya MB 10 ya data ya Kiingereza ya lugha moja. Hii ilisababisha alama za chini sana, kama ilivyoonyeshwa katika Jedwali 2. Baadaye, tuliongeza ukubwa wa data ya Kiingereza ya lugha moja hadi 112 MB, jambo ambalo lilisababisha ongezeko la pointi 4 za BLEU na pointi 3 za chrF.

Hatimaye, tulifanya jaribio la mwisho tukitumia data sambamba na ya lugha moja ya Kiingereza na Kilingala pekee. Tuligundua kupungua kwa kiasi kikubwa katika alama zote mbili za BLEU na chrF, kama ilivyonyeshwa kwenye Jedwali 2. Kutokana na hili, tunaweza kuthibitisha kuwa mafunzo ya awali ya mfano unaojumuisha lugha nyingine za Afrika ni yenye ufanisi zaidi kuliko mafunzo ya awali ya mfano kwenye lugha za chanzo na lugha lengwa pekee.

## 8 Hitimisho

Kwa hitimisho, utafiti wetu ulilenga kuchunguza mikakati ya mafunzo ya awali kwa miundo ya tafsiri ya mashine inayotumia lugha zenye rasilimali chache. Tulifanya mfululizo wa majaribio, tukianzisha hatua kwa hatua data ya lugha moja na data sambamba kwa mifumo iliyopata mafunzo ya awali.

Kwanza, tulifanyia marekebisho mfano uliofunzwa awali kwa kutumia data sambamba kutoka lugha za chanzo na lugha lengwa pekee. Kisha, tuliongeza data ya lugha moja katika mchakato wa mafunzo ya awali, jambo ambalo lilisababisha uboreshaji mkubwa katika alama za BLEU na chrF za modeli.

Kisha, tuliongeza sampuli nasibu ya data ya Kiingereza ya lugha moja, ambayo ilisababisha alama za chini sana. Hata hivyo, tulipoongeza ukubwa wa data ya Kiingereza ya lugha moja, tulishuhudia uboreshaji mkubwa katika utendaji wa tafsiri wa mfumo.

Hatimaye, tulifanya jaribio kwa kutumia data sambamba na ya lugha moja kutoka kwa Kiingereza na Kilingala. Tuliona kupungua kwa alama za BLEU na chrF. Hata hivyo, tulipofanya mafunzo ya awali ya modeli kwa kutumia lugha nyingi za Afrika, ikiwemo lugha yenye rasilimali chache, tuliona athari chanya kwenye utendaji wa tafsiri. Utafiti wetu unasisitiza umuhimu wa kuzingatia mikakati ya mafunzo ya awali kwa lugha zenye rasilimali chache katika tafsiri ya mashine.

Inafaa kutambua kuwa mbinu ya mafunzo ya awali tuliyotumia ilianzishwa na Reid na Artetxe (2021), lakini awali ililenga lugha zenye rasilimali nyingi pekee. Utafiti wetu unaonyesha kuwa njia hii pia inaweza kuwa na faida kwa lugha zenye rasilimali chache. Kwa kufurahisha, mBART, ambayo haikufunzwa awali kwa lugha zozote za Afrika, bado ilifanya vizuri zaidi kuliko mpangilio wetu wa mafunzo ya awali ya lugha nyingi katika baadhi ya hali. Ingawa alama zilikuwa karibu, mBART ilifanya vizuri kidogo, jambo ambalo linaweza kuhusishwa na ukubwa wake mkubwa wa modeli, mafunzo ya awali ya kina zaidi kwenye data bora, au faida za kiusanifu. Hii inapendekeza kuwa mafunzo ya awali kwenye lugha zenye rasilimali nyingi bado yanaweza kutoa manufaa yanayoweza kuhamishwa kwa hali za rasilimali chache. Utafiti wa siku zijazo katika eneo hili unaweza kuchunguza mbinu tofauti za mafunzo ya awali na kujumuisha maarifa zaidi ya kiisimu ili kuboresha zaidi utendaji wa mifano ya tafsiri ya mashine kwa lugha zenye rasilimali chache.

p07-01.png

Jedwali 2: Urekebishaji modeli juu ya Kiingereza na Lingala

## Mapungufu

Licha ya ufahamu wa thamani uliopatikana kutokana na utafiti huu, kuna vikwazo kadhaa vya kuzingatia. Upatikanaji na ubora wa data kwa lugha zenye rasilimali chache, kama vile Lingala, huathiri kwa kiasi kikubwa ufanisi wa mikakati ya mafunzo ya awali. Zaidi ya hayo, matokeo huenda yasifae kwa lugha zote zenye rasilimali chache kutokana na tofauti za kisarufi na kimsamiati. Rasilimali za kikompyuta zinazohitajika kwa mafunzo ya awali na uboreshaji modeli pia zinaweza kuwa kikwazo, na utegemezi kwenye alama za BLEU na chrF huenda usinase ubora wa tafsiri kikamilifu, hasa kwa lugha zenye utajiri wa kimofolojia. Kazi ya baadaye inapaswa kuchunguza vyanzo vingi zaidi vya data na mbinu za tathmini, kama vile tathmini ya binadamu, ili kukabiliana vyema na changamoto hizi.

## 9 Shukrani

Tunapenda kutoa shukrani zetu za dhati kwa Taasisi ya Afrika ya Sayansi ya Hisabati (AIMS) na programu ya Shahada ya Uzamili ya Afrika ya Ufahamu wa Mashine (AMMI). Msaada wao usio na kikwazo na kutoa mafunzo bora ya kujifunza mashine umekuwa muhimu katika mafanikio ya mradi wetu. Tunashukuru sana kwa mwongozo na msaada wao katika juhudi hii.

Aidha, tunapenda kutoa shukrani zetu za dhati kwa Google kwa kutupatia kwa ukarimu ufikiaji wa Google Cloud Platform (GCP). Rasilimali hii ya thamani kubwa ilituwezesha kufanya majaribio yetu kwa ufanisi na ufaafu wa hali ya juu. Tunatambua mchango mkubwa kwamba msaada huu umefanya kwa utafiti wetu.

Zaidi ya hayo, tungependa kutoa shukrani maalum kwa wafanyakazi wa AMMI wenye dhati. Msaada wao wa kipekee na usaidizi wao usiobadilika umekuwa na thamani kubwa kwetu. Uzoefu wao na kujitolea wamecheza jukumu muhimu katika maendeleo na utekelezaji wa mradi wetu.

## Maelezo

1 https://github.com/nguepigit2020/Project1.git

2 https://github.com/facebookresearch/fairseq

## Marejeo

Ife Adebara, AbdelRahim Elmadany, and Muhammad Abdul-Mageed. 2024. Cheetah: Natural language generation for 517 african languages. arXiv preprint arXiv:2401.01053.

Hilal Al Shamsi, Abdullah G Almutairi, Sulaiman Al Mashrafi, and Talib Al Kalbani. 2020. Implications of language barriers for healthcare: a systematic review. Oman medical journal, 35(2):e122.

Gábor Bella, Paula Helm, Gertraud Koch, and Fausto Giunchiglia. 2023. Towards bridging the digital language divide. arXiv preprint arXiv:2307.13405.

Marta R Costa-Jussà, James Cross, Onur Çelebi, Maha Elbayad, Kenneth Heafield, Kevin Heffernan, Elahe Kalbassi, Janice Lam, Daniel Licht, Jean Maillard, et al. 2022. No language left behind: Scaling human-centered machine translation. arXiv preprint arXiv:2207.04672.

Junjie Hu, Melvin Johnson, Orhan Firat, Aditya Siddhant, and Graham Neubig. 2020. Explicit alignment objectives for multilingual bidirectional encoders. arXiv preprint arXiv:2010.07972.

Pitso Walter Khoboko, Vukosi Marivate, and Joseph Sefara. 2025. Optimizing translation for low-resource languages: Efficient fine-tuning with custom prompt engineering in large language models. Machine Learning with Applications, page 100649.

Annika Kreienbrinck, Saskia Hanft-Robert, and Mike Mösko. 2024. Usability of technological tools to overcome language barriers in health care: a scoping review protocol. BMJ open, 14(3):e079814.

Taku Kudo and John Richardson. 2018. Sentencepiece: A simple and language independent subword tokenizer and detokenizer for neural text processing. arXiv preprint arXiv:1808.06226.

Guillaume Lample and Alexis Conneau. 2019. Cross-lingual language model pretraining. arXiv preprint arXiv:1901.07291.

Yinhan Liu, Jiatao Gu, Naman Goyal, Xian Li, Sergey Edunov, Marjan Ghazvininejad, Mike Lewis, and Luke Zettlemoyer. 2020. Multilingual denoising pretraining for neural machine translation. Transactions of the Association for Computational Linguistics, 8:726–742.

Chinasa T Okolo and Marie Tano. 2024. Closing the gap: A call for more inclusive language technologies.

Myle Ott, Sergey Edunov, Alexei Baevski, Angela Fan, Sam Gross, Nathan Ng, David Grangier, and Michael Auli. 2019. fairseq: A fast, extensible toolkit for sequence modeling. arXiv preprint arXiv:1904.01038.

Kishore Papineni, Salim Roukos, Todd Ward, and Wei-Jing Zhu. 2002. Bleu: a method for automatic evaluation of machine translation. In Proceedings of the 40th annual meeting of the Association for Computational Linguistics, pages 311–318.

Telmo Pires, Eva Schlinger, and Dan Garrette. 2019. How multilingual is multilingual bert? arXiv preprint arXiv:1906.01502.

Maja Popović. 2015. chrf: character n-gram f-score for automatic mt evaluation. In Proceedings of the tenth workshop on statistical machine translation, pages 392–395.

Machel Reid and Mikel Artetxe. 2021. Paradise: Exploiting parallel data for multilingual sequence-to-sequence pretraining. arXiv preprint arXiv:2108.01887.

Machel Reid, Junjie Hu, Graham Neubig, and Yutaka Matsuo. 2021. Afromt: Pretraining strategies and reproducible benchmarks for translation of 8 african languages. arXiv preprint arXiv:2109.04715.

Kaitao Song, Xu Tan, Tao Qin, Jianfeng Lu, and Tie-Yan Liu. 2019. Mass: Masked sequence to sequence pre-training for language generation. arXiv preprint arXiv:1905.02450.

Emma Steigerwald, Valeria Ramírez-Castañeda, Débora YC Brandt, András Báldi, Julie Teresa Shapiro, Lynne Bowker, and Rebecca D Tarvin. 2022. Overcoming language barriers in academia: Machine translation tools and a vision for a multilingual future. BioScience, 72(10):988–998.

Shijie Wu, Alexis Conneau, Haoran Li, Luke Zettlemoyer, and Veselin Stoyanov. 2019. Emerging cross-lingual structure in pretrained language models. arXiv preprint arXiv:1911.01464.

Francis Zheng, Machel Reid, Edison Marrese-Taylor, and Yutaka Matsuo. 2021. Low-resource machine translation using cross-lingual language model pretraining. In Proceedings of the First Workshop on Natural Language Processing for Indigenous Languages of the Americas, pages 234–240.
