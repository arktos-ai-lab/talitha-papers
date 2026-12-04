> Machine translation (sw) of "Decolonizing African NLP: A Survey on Power Dynamics and Data Colonialism in Tech Development" by Nan Yan, Cheng Xu, https://openreview.net/forum?id=D698BEfwgv, licensed Creative Commons Attribution 4.0 International (https://creativecommons.org/licenses/by/4.0/). Translation by Ernst van Gassen (Arktos AI Lab), made with open models (fix-deepseek-v4-pro, glossary, madlad-7b, opus-mt, qwen3.6-27b); checked against the original by automated review, and sentences with errors were replaced by another open-model translation; not reviewed by a human; changes were made.

## KUONDOA UKOLONI KATIKA NLP YA AFRIKA: MAPITIO KUHUSU MIENENDO YA NGUVU NA UKOLONI WA DATA KATIKA MAENDELEO YA TEKNOLOJIA

Nan Yan, Cheng Xu

**Taasisi**  
Nan Yan  
Brooklyn College  
The City University of New York  
New York, USA  
Cheng Xu  
School of Computer Science  
University College Dublin  
Dublin, Ireland  
  


## MUHTASARI

Makala hii ya utafiti inachunguza umuhimu wa kuondoa ukoloni wa Uchakataji wa Lugha Asilia (NLP) wa Kiafrika kwa kushughulikia mienendo ya nguvu na ukoloni wa data ndani ya maendeleo ya teknolojia. Kulingana na muktadha wa kihistoria wa ukoloni barani Afrika, makala haya yanachunguza athari kuu ya mabaki ya ukoloni katika utafiti na maendeleo ya NLP, yakionyesha kutengwa kwa lugha, tamaduni, na sauti za Kiafrika. Kupitia uchambuzi wa mienendo ya nguvu, makala hii inatetea kuongeza utofauti wa uwakilishi ndani ya jamii ya NLP, kuwawezesha jamii za ndani, na kupinga mifumo inayozingatia Ulaya ili kukuza maendeleo ya teknolojia jumuishi na yenye usawa zaidi. Kwa kuongezea, gazeti hilo lachunguza dhana ya ukoloni wa data na maana yake kwa African NLP, likikazia uhitaji wa utawala wa data, umiliki wa jamii, na taratibu za maadili. Utafiti wa kesi na mifano inaonyesha uwezo wa mabadiliko ya mbinu za kuondoa ukoloni ndani ya NLP ya Afrika, wakati mwelekeo wa baadaye unaonyesha njia za kuendeleza ajenda ya kuondoa ukoloni kupitia ushirikiano wa kitaaluma, utetezi wa sera, na ushiriki wa jamii. Hatimaye, gazeti hilo lataka hatua za pamoja na mshikamano ndani ya jumuiya ya NLP ili kufutilia mbali utawala wa kikoloni na kubuni wakati ujao wa kidijitali wenye haki na usio na upendeleo kwa ajili ya Afrika na zaidi ya hapo.

## 1 UTANGULIZI

Uchakataji wa Lugha Asilia (NLP) unasimama kama jiwe la msingi la maendeleo ya kiteknolojia ya kisasa, kuwezesha matumizi kuanzia mifumo ya tafsiri ya mashine (Nekoto et al., 2020; Orife et al., 2020) hadi modeli kubwa za lugha (García-Díaz et al., 2023; Nguyen et al., 2023). Hata hivyo, chini ya uso wake wa kuahidi kuna mandhari tata iliyojaa kukosekana kwa usawa wa nguvu na dhuluma za kihistoria, hasa zikionekana wazi katika muktadha wa Afrika (Tang et al., 2023). Katika gazeti hili, tunaanza uvumbuzi muhimu wa kuondoa nguvu za ki-Afrika NLP, tukitoa nuru juu ya uvutano ulioenea sana wa utawala wa kikoloni na ukoloni katika maendeleo ya kitekinolojia.

Mazungumzo yanayozungumzia uondoshaji wa utawala wa kikoloni yanaingia kwa kina ndani ya uwanja wa NLP, ambapo mitazamo, seti za data na mbinu za Magharibi zinazotawala mara nyingi huficha mifumo ya maarifa ya asili na sauti za ndani (Valiani, 2022; Redvers et al., 2020; Adams, 2021). Tunapopitia eneo hili, inazidi kudhihirika kuwa maendeleo ya kweli katika NLP ya Afrika yanahitaji kukabiliana na mienendo ya nguvu iliyojikita katika uzalishaji wa teknolojia. Kwa kuhoji mienendo hii na kutetea mbinu zenye ujumuishaji na usawa zaidi, tunajitahidi kufungua njia kwa siku zijazo ambapo teknolojia hutumika kama chombo cha uwezeshaji badala ya kuimarisha ngazi zilizopo.

Kiini cha uchunguzi wetu ni dhana ya ukoloni wa data, ambayo inachochea uchimbaji, unyonyaji na ugeuzaji wa data kuwa bidhaa kutoka katika miktadha ya Kiafrika. Jambo hili si tu linaendeleza uonevu wa kihistoria, bali pia linaimarisha mahusiano ya nguvu isiyo sawa, na kuacha jamii zilizotengwa katika huruma ya maslahi ya nje (Couldry & Mejias, 2019; Calzati, 2021). Katika kupinga ukoloni wa data, tunaona mabadiliko ya mfumo wa mawazo kuelekea uhuru wa data na mazoea ya data yenye maadili, ambapo jamii za Afrika zinarudisha udhibiti wa hadithi zao za kidijitali na kushiriki kwa maana katika kuunda mustakabali wa teknolojia (Nhemachena et al., 2020).

Kupitia chunguzi za kesi, uchambuzi mkali, na wito wa kuchukua hatua, gazeti hili lajaribu kupunguza jitihada za kukomesha jitihada za kupambana na Afrika NLP. Kwa kuimarisha sauti za watu wasiowakilishwa ipasavyo, kutetea upatikanaji wa rasilimali kwa usawa, na kutetea mifano mbadala ya maendeleo ya teknolojia, tunatamani kutengeneza njia kuelekea siku zijazo za haki zaidi na za pamoja za kidijitali kwa Afrika na zaidi.

## 2 USULI

Urithi wa ukoloni unaendelea kutupa kivuli kirefu juu ya bara la Afrika, kuunda miundo ya kijamii na kisiasa, mifumo ya kiuchumi, na hadithi za utamaduni (Shizha, 2016). Kuanzia kulazimishwa kwa mipaka holela hadi unyonyaji wa maliasili, mamlaka za kikoloni ziliacha alama zisizofutika katika muundo wa jamii za Kiafrika, zikiendeleza kukosekana kwa usawa ambao umedumu hadi leo (Berman et al., 2014). Ndani ya uwanja wa teknolojia, urithi huu unaonekana kwa njia nyingi, na kuathiri kila kitu kutoka kwa upatikanaji wa miundombinu hadi muundo wa algoriti (Genger, 2020; Farrands, 2000).

Katika muktadha wa NLP, urithi wa ukoloni unajulikana zaidi, ambapo epistemolojia na mbinu za Magharibi mara nyingi hupewa kipaumbele kuliko mifumo ya maarifa ya asili na lugha za ndani Xu & Yan (2023). Utawala wa Kiingereza, Kifaransa, na lugha nyingine za ukoloni katika data za NLP na chapisho za utafiti hupunguza umuhimu wa lugha za Afrika na kuendeleza hegemonia ya lugha, ikithibitisha tofauti za nguvu zilizopo (Blodgett et al., 2020). Zaidi ya hayo, mkusanyiko wa utafiti na maendeleo ya NLP katika taasisi za Magharibi huongeza zaidi tofauti hizi, ikizuia fursa kwa wataalamu na wataalamu wa teknolojia wa Afrika kuchangia kwa maana katika uwanja huu (Joshi et al., 2020).

Katika muktadha huu, kilio cha kuhamasisha cha kuondolewa kwa ukoloni kinaibuka kama mwito wenye nguvu, unaotaka tathmini ya upya wa mienendo ya nguvu iliyokita mizizi na kujitolea kwa uzalishaji wa maarifa ya haki. Kuondoa utawala wa kikoloni katika NLP ya Afrika kunahitaji si tu kuongeza utofauti wa seti za data na mbinu za utafiti bali pia kupinga dhana na upendeleo wa msingi unaoongoza maendeleo ya teknolojia (Falola, 2022; Schwartz, 2022). Inahusisha kuweka mtazamo wa Afrika, lugha, na vipaumbele katika kubuni na utekelezaji wa mifumo ya NLP, na hivyo kukuza mtazamo wa pamoja zaidi na wa kiutamaduni kwa ubunifu wa kiteknolojia.

Zaidi ya hayo, dhana ya ukoloni wa data hutoa lenzi muhimu ya kuelewa unyonyaji wa data za Afrika na wahusika wa nje kwa faida ya kiuchumi na udhibiti wa kijiografia. Kadiri mataifa ya Afrika yanavyozidi kuweka uchumi na jamii zao katika mfumo wa kidijitali, yanakuwa katika hatari ya uchotwaji wa data na ufuatiliaji na mashirika ya kimataifa na serikali za kigeni, hali inayoendeleza mifumo ya utegemezi na unyonyaji inayokumbusha uchotwaji wa rasilimali wa enzi za ukoloni (Le Billon, 2017; Corkin, 2016). Kushughulikia ukoloni wa data kunahitaji si tu kulinda uhuru wa data na kukuza mazoea ya maadili ya data, bali pia kupinga mahusiano ya nguvu yasiyo na ulinganifu ambayo ni msingi wa uchumi wa data wa kimataifa Calzada (2021).

Kwenye kurasa zinazofuata, tunagundua kwa kina changamoto za kuondoa utawala wa kikoloni katika NLP ya Afrika, kuchunguza mwingiliano wa nguvu, na kuunga mkono mifumo mbadala ya maendeleo ya teknolojia. Kwa kuweka uchambuzi wetu ndani ya muktadha mpana wa kihistoria na kijamii na kisiasa wa ukoloni barani Afrika, tunalenga kuangazia urithi wa kudumu wa ukandamizaji na ukosefu wa usawa unaoendelea kutengeneza sura ya ubunifu wa kiteknolojia barani.

## 3 HITAJI LA KUONDOA UKOLONI KATIKA NLP YA AFRIKA

Ndani ya mazingira ya NLP, hitaji la dharura la kuondoa utawala wa kikoloni Afrika linabainika kwa uwazi. Licha ya utajiri wa lugha mbalimbali na urithi wa utamaduni wa bara hili, lugha za Kiafrika mara nyingi huwekwa kando katika utafiti na maendeleo ya NLP, zikifunikwa na lugha za Kimagharibi zinazotawala (Kessi et al., 2020). Kutengwa huko hakuendelezi tu utawala wa lugha kuu bali pia kunaimarisha mifumo mipana zaidi ya ukoloni, ambapo epistemolojia na mbinu za Kimagharibi huamua mwelekeo wa uvumbuzi wa kiteknolojia.

Moja ya matokeo ya msingi ya ukosefu wa usawa huu ni kuenea kwa upendeleo na ubaguzi ndani ya mifumo ya NLP. Kwa kuweka kipaumbele lugha za Magharibi na kanuni za utamaduni, modeli za NLP mara nyingi hushindwa kuwakilisha kwa usahihi tofauti fiche za lugha na mazingira ya kijamii na kiutamaduni ya lugha na jamii za Afrika. Hii husababisha matokeo yenye upendeleo, ubaguzi wa kialgoriti, na kuzidisha ukosefu wa usawa uliopo, hasa kwa makundi yaliyotengwa (Dacon, 2022). Bila kushughulikia ubaguzi huu na kuweka mtazamo wa Afrika katika utafiti wa NLP, tuna hatari ya kudumisha nguvu za kikoloni na kuimarisha mifumo ya ubaguzi na ukandamizaji (Marivate, 2020).

Zaidi ya hayo, utawala wa taasisi za Magharibi na mashirika ya ufadhili katika utafiti wa NLP huongeza tofauti katika upatikanaji wa rasilimali na fursa kwa wanazuoni na wataalamu wa teknolojia wa Afrika (Field et al., 2021). Upatikanaji mdogo wa data, miundombinu ya kikompyuta, na ufadhili wa utafiti unazidi kuzitenga sauti za Afrika ndani ya jamii ya kimataifa ya NLP, kuzuia ubunifu na kudumisha utegemezi wa utaalamu wa nje. Kuondoa athari za ukoloni katika NLP ya Afrika kunahitaji siyo tu kuongeza utofauti wa uwakilishi na ujumuishaji ndani ya uwanja huo, bali pia kupinga ukosefu wa usawa wa kimuundo unaodumisha tofauti katika upatikanaji na fursa.

Aidha, kupuuza lugha za Afrika na mazingira ya utamaduni katika utafiti wa NLP unawakilisha fursa iliyopotea kwa ubunifu wa kiteknolojia na maendeleo ya kijamii. Lugha za Kiafrika zinafichua njia za kipekee za kujua na mitazamo ya kitamaduni ambazo ni muhimu kwa kushughulikia changamoto za ndani na kuendeleza maendeleo endelevu. Kwa kupuuza lugha za Kiafrika katika utafiti wa NLP, twapuuza vyanzo muhimu vya ujuzi na ubunifu, tukizuia jitihada za kushughulikia masuala makubwa kama vile utunzaji wa afya, elimu, na utawala. Kuondoa utawala wa kikoloni katika NLP ya Afrika kunahusisha kutambua thamani ya asili ya lugha na tamaduni za Kiafrika na kuunganisha zao kwenye muundo wa ubunifu wa kiufundi (Adebara & Abdul-Mageed, 2022; Mboning Tchiaze & Assoumou, 2019).

Kwa hitimisho, hitaji la kuondoa utawala wa kikoloni katika NLP ya Afrika ni la lazima. Kwa kupinga mienendo ya nguvu, kushughulikia upendeleo na ubaguzi, na kuweka lugha za Afrika na mitazamo yake katikati, tunaweza kufungua njia kwa mbinu jumuishi zaidi, yenye usawa, na inayoitikia utamaduni kwa maendeleo ya teknolojia ya NLP barani Afrika. Hii inahitaji hatua za pamoja kutoka kwa watafiti, watendaji, watunga sera, na jamii ili kuondoa urithi wa ukoloni na kutengeneza njia ya haki zaidi na ya pamoja ya siku zijazo za kidijitali kwa Afrika na zaidi.

## 4 KUSHUGHULIKIA MIENENDO YA NGUVU

Kiini cha uondoaji wa ukoloni katika NLP ya Afrika ni utambuzi na urekebishaji wa mienendo ya nguvu iliyomo ndani ya maendeleo ya teknolojia. Asimetria ya nguvu inajidhihirisha kwa namna mbalimbali ndani ya uwanja huu, kutoka uwakilishi usio sawa katika timu za utafiti hadi tofauti katika upatikanaji wa rasilimali na mamlaka ya kufanya maamuzi (Kgatle, 2022). Kushughulikia mienendo hii inahitaji juhudi za pamoja za kusambaza tena nguvu, kupanua sauti zilizotengwa, na kukabiliana na miundo zinazoegemea Ulaya ambayo inaendeleza urithi wa ukoloni (Craps, 2013).

Kitu muhimu moja cha kushughulikia mienendo ya nguvu katika NLP ya Afrika ni kuongeza utofauti wa uwakilishi ndani ya timu za utafiti na taasisi za elimu ya juu. Kihistoria, idadi kubwa ya utafiti wa NLP umefanyika katika taasisi za Magharibi, na ushiriki mdogo kutoka kwa wasomi na wataalamu wa teknolojia wa Afrika. Kwa kukuza utofauti mkubwa na ujumuishaji ndani ya timu za utafiti, tunaweza kupanua mtazamo, kujumuisha uzoefu mbalimbali, na kukabiliana na hadithi zinazotawala ambazo hutoa kipaumbele kwa mifumo ya maarifa ya Magharibi. Hii si tu inaboresha mchakato wa utafiti bali pia inahakikisha kuwa teknolojia za NLP zinaakisi zaidi mahitaji na vipaumbele vya jamii mbalimbali.

Kuwezesha jamii za mitaa kushiriki katika mchakato wa kufanya maamuzi kuhusu maendeleo ya teknolojia ni muhimu kwa kushughulikia ukosefu wa usawa wa nguvu. Mara nyingi sana, maamuzi kuhusu miradi ya NLP hufanywa bila mchango wa maana kutoka kwa jamii wanayodai kuwahudumia, na kusababisha suluhisho ambazo hazihusiani na mazingira na mahitaji ya ndani. Kwa kushirikisha jamii kama washirika badala ya kupokea teknolojia kwa utulivu, tunaweza kuhakikisha kuwa miradi ya NLP inajibu zaidi, ina maadili, na inaweza kudumishwa. Hii inahitaji kujenga uaminifu, kuendeleza ushirikiano, na kutoa kipaumbele kwa kuwawezesha sauti za walioachwa nyuma ndani ya mchakato wa maendeleo ya teknolojia.

Zaidi ya hayo, kupinga mifumo na mbinu zinazoegemea Ulaya ni muhimu kwa kuondoa utawala wa kikoloni katika NLP ya Afrika. Modeli nyingi za NLP na algoriti hufunzwa kwenye seti za data zinazoakisi kanuni za kitamaduni za Magharibi na makubaliano ya lugha, na kusababisha matokeo yenye upendeleo na yasiyo sahihi yanapotumika kwa lugha za Afrika na mazingira yake. Kwa kukuza njia mbadala zinazoweka lugha na mitazamo ya Afrika katikati, tunaweza kupunguza upendeleo, kuboresha usahihi, na kuendeleza ujumuishaji mkubwa zaidi katika teknolojia za NLP. Hii inaweza kuhusisha kurekebisha mbinu zilizopo, kubuni suluhisho pamoja na jamii za mitaa, na kuunganisha mifumo ya maarifa ya asili katika mchakato wa utafiti.

Kwa hitimisho, kushughulikia mwingiliano wa nguvu ni msingi wa uondoshaji wa utawala wa kikoloni katika NLP ya Afrika. Kwa kuongeza utofauti wa uwakilishi, kuwawezesha jamii za kienyeji, na kupinga mifumo inayoegemea Ulaya, tunaweza kujenga mbinu ya haki na jumuishi zaidi ya maendeleo ya teknolojia inayoakisi mahitaji na vipaumbele mbalimbali vya jamii za Afrika. Hii inahitaji dhamira ya vitendo vya pamoja, ushirikiano, na kujitafakari ndani ya jamii ya NLP ili kuvunja urithi wa kikoloni na kuimarisha mustakabali wa kidijitali ambao ni haki na usawa zaidi kwa Afrika na kwingineko.

## 5 KUPAMBANA NA UKOLONI WA DATA

Ukoloni wa data, dhana inayotokana na unyonyaji na uchimbaji wa data kutoka kwa jamii zilizotengwa kwa manufaa ya watendaji wa nje, unaleta changamoto kubwa kwa kuondoa ukoloni katika NLP ya Afrika (Thatcher et al., 2016). Katika muktadha wa Afrika, ukoloni wa data unaendeleza mifumo ya kihistoria ya unyonyaji na kuimarisha mahusiano ya nguvu yasiyo na ulinganifu, na kuiacha jamii za Kiafrika katika hatari ya unyonyaji wa kiuchumi na kufutwa kwa utamaduni. Kupambana na ukoloni wa data inahitaji mbinu nyingi ambazo hutoa kipaumbele kwa uhuru wa data, umiliki wa jamii, na mazoea ya maadili ya data Calzati (2021).

Katika moyo wa mapambano dhidi ya ukoloni wa data ni kanuni ya uhuru wa data, ambayo inasisitiza haki za jamii kudhibiti na kutawala data zao wenyewe. Katika muktadha wa Afrika, uhuru wa data ni muhimu kwa ajili ya kulinda dhidi ya uchimbaji na matumizi ya data na wahusika wa nje, ikiwa ni pamoja na makampuni ya kimataifa na serikali za kigeni. Kwa kudai udhibiti juu ya data zao, jamii za Kiafrika zinaweza kuamua jinsi zinavyokusanywa, kutumiwa, na kugawanywa, kwa njia hiyo zikirejesha udhibiti juu ya simulizi zao za kidijitali na kudai haki yao ya kujiamulia mambo.

Kukuza umiliki wa jamii wa data ni kipengele kingine muhimu cha kupambana na ukoloni wa data. Mara nyingi sana, data inayokusanywa kutoka kwa jamii za Afrika hugeuzwa bidhaa na kuuzwa kibiashara na wahusika wa nje bila kujali maslahi au ustawi wa wale ambao data hiyo ilitolewa kutoka kwao. Kwa kuwawezesha jamii kumiliki na kusimamia data zao wenyewe, tunaweza kuhakikisha kwamba faida za teknolojia zinazoendeshwa na data yanawafikia wale walioathirika zaidi na hizo, badala ya watendaji wa nje wanaotafuta faida kutokana na unyonyaji wao. Hii inaweza kuhusisha kuendeleza miundo ya utawala wa data inayoongozwa na jamii, kutekeleza makubaliano ya kushirikisha data ambayo hutoa kipaumbele kwa maslahi ya jamii, na kukuza mbinu za ushiriki katika ukusanyaji na uchambuzi wa data.

Mazoea ya kimaadili ya data yanacheza jukumu muhimu katika kupambana na ukoloni wa data na kuendeleza uhusiano wa data wa usawa. Hii inajumuisha kuhakikisha ridhaa ya kujua na ushiriki wa maana katika mchakato wa kukusanya data, pamoja na kutumia mazoea ya usimamizi wa data yenye uwazi na uwajibikaji. Kwa kuzingatia kanuni za maadili kama vile uadilifu, uwazi na uwajibikaji, tunaweza kupunguza hatari ya madhara na unyanyasaji unaohusishwa na ukoloni wa data, huku tukikuza imani na ushirikiano katika mahusiano ya data (Mann & Daly, 2019).

Kwa ujumla, kupambana na ukoloni wa data ni muhimu kwa ukombozi wa NLP ya Afrika. Kwa kutoa kipaumbele kwa uhuru wa data, umiliki wa jamii, na mazoea ya maadili ya data, tunaweza kupinga mahusiano ya nguvu yasiyo na ulinganifu ambayo ni msingi wa ukoloni wa data na kukuza uhusiano wa data wenye uwiano na haki zaidi. Hii inahitaji kujitolea kwa hatua ya pamoja, mshikamano, na utetezi ndani ya jamii ya NLP ili kuondoa urithi wa ukoloni na kujenga siku zijazo za haki zaidi na za pamoja za kidijitali kwa Afrika na zaidi.

## 6 TAFITI KIFANI NA MIFANO

Kuchunguza tafiti kifani na mifano ya ulimwengu halisi kunatoa ufahamu wenye thamani kuhusu matumizi ya vitendo ya mbinu za kuondoa ukoloni ndani ya uwanja wa NLP ya Afrika. Mifano hii inaonyesha changamoto na fursa zote mbili zilizomo katika kuondoa ukoloni katika teknolojia za NLP, ikitoa mwanga juu ya utata wa kushughulikia mienendo ya nguvu, ukoloni wa data, na mazingira ya kitamaduni.

Kesi moja ya kufafanua ni maendeleo ya mifumo ya tafsiri ya mashine kwa lugha za Afrika (Martinus & Abbott, 2019; Abbott & Martinus, 2018). Kwa kawaida, mifumo ya tafsiri ya mashine imeipa kipaumbele lugha zinazozungumzwa kwa wingi kama vile Kiingereza, Kifaransa, na Kihispania, huku ikishindwa kuzingatia lugha nyingi za Afrika. Hata hivyo, mipango kama vile Masakhane—mradi unaoendeshwa na jamii unaolenga kuendeleza utafiti wa NLP kwa lugha za Afrika—inapinga hali hii kwa kuunda mifano ya tafsiri ya mashine iliyoundwa mahsusi kwa lugha za Afrika (Gitau et al., 2023). Kwa kuhamasisha utaalamu wa ndani, kunufaika na rasilimali za jamii, na kutumia mbinu zinazozingatia utamaduni katika kutafsiri, Masakhane inaonyesha jinsi mbinu za kuondoa ukoloni zinavyoweza kukuza utofauti wa lugha na ujumuishaji ndani ya NLP.

Mfano mwingine unaoangaza ni matumizi ya teknolojia za NLP kushughulikia changamoto za kijamii na mazingira barani Afrika. Kwa mfano, miradi kama vile mPedigree, jukwaa linalotumia NLP kuthibitisha uhalisi wa bidhaa za dawa barani Afrika—inatumia teknolojia kupambana na dawa bandia na kuhakikisha upatikanaji wa dawa salama na zenye ufanisi. Kwa kujumuisha maarifa ya ndani, kushirikiana na wadau wa jamii, na kuweka kipaumbele masuala ya maadili, mPedigree inaonyesha jinsi NLP inaweza kutumika kama chombo kwa ajili ya mema ya kijamii huku ikiheshimu mazingira ya ndani na vipaumbele.

Aidha, juhudi za kukuza mifumo ya maarifa ya asili na urithi wa utamaduni kupitia teknolojia ya NLP hutoa njia zinazoahidi kwa ukombozi. Miradi kama vile African Storybook Initiative, ambayo inalenga kuunda hazina ya kidijitali ya hadithi za Kiafrika katika lugha nyingi—inahifadhi na kukuza lugha za asili na masimulizi ya kitamaduni kupitia matumizi ya teknolojia za NLP. Kupitia upatikanaji wa rasilimali mbalimbali za lugha na utamaduni, African Storybook Initiative inawezesha jamii kurejesha mamlaka juu ya utambulisho wao wa kidijitali na kukabiliana na hadithi zinazotawala ambazo zinaweka sauti za Kiafrika kando.

Uchunguzi wa kifani hizi na mifano inaangazia uwezo wa kubadilisha wa mbinu za kuondoa ukoloni ndani ya uwanja wa NLP ya Afrika. Kwa kulenga lugha za Afrika, mitazamo, na vipaumbele, na kukuza ushirikiano na mshikamano ndani ya jamii ya NLP, tunaweza kutengeneza siku zijazo zenye usawa na ujumuishaji zaidi kwa maendeleo ya teknolojia barani Afrika na nje ya bara hili (Arakpogun et al., 2021). Hata hivyo, mifano hii pia inasisitiza umuhimu wa utafiti unaoendelea, utetezi, na ushiriki wa jamii ili kushughulikia changamoto tata za kuondoa ukoloni wa NLP na kuhakikisha kuwa teknolojia inahudumia mahitaji na matakwa ya watu wote.

## 7 HITIMISHO

Kwa hitimisho, umuhimu wa kuondoa ukoloni wa NLP barani Afrika ni wa dharura na wa kusadikisha. Katika makala hii yote, tumechunguza vipengele vingi vya ukoloni wa kudumu ndani ya uwanja wa NLP, kutoka kwa mwingiliano wa nguvu na ukoloni wa data hadi utawala wa kitamaduni na kutengwa kwa lugha. Tumechunguza athari iliyoenea ya urithi wa ukoloni juu ya maendeleo ya teknolojia barani Afrika na maana nzito kwa usawa, ujumuishaji, na uhuru wa kujiamulia.

Kuondoa ukoloni katika NLP ya Afrika kunahitaji juhudi za pamoja za kupinga mienendo ya nguvu iliyojikita, kusambaza upya rasilimali, na kukuza sauti zilizotengwa ndani ya uwanja huo. Inadai tathmini upya ya dhana na mbinu zinazoongoza, dhamira ya kuweka lugha na mitazamo ya Afrika katikati, na utambuzi wa thamani ya asili ya mifumo mbalimbali ya maarifa na hadithi za kitamaduni. Ni muhimu kukabiliana na ukoloni wa data, kudai uhuru wa data, kukuza umiliki wa jamii, na kukuza mazoea ya maadili ya data ambayo hutoa kipaumbele kwa haki na ustawi wa jamii za Afrika.

Hata hivyo, katikati ya changamoto hizi kuna fursa za mabadiliko na ubunifu. Mipango kama vile Masakhane, mPedigree, na African Storybook Initiative inaonyesha uwezo wa mikabala ya kuondoa ukoloni ili kukuza utofauti wa lugha, kushughulikia tofauti za kijamii, na kuwawezesha jamii zilizotengwa kupitia teknolojia za NLP. Kwa kujenga juu ya mafanikio haya, kukuza ushirikiano, na kuweka sauti na uzoefu wa wale walioathirika zaidi na teknolojia katikati, tunaweza kupanga njia kuelekea mustakabali wa kidijitali wa haki, usawa na ujumuishaji zaidi kwa Afrika na kwingineko.

Hata hivyo, safari ya kuondolewa kwa ukoloni inaendelea na inahitaji juhudi endelevu kutoka kwa wadau wote, ikiwa ni pamoja na watafiti, watendaji, watunga sera, na jamii. Inahitaji unyenyekevu, kutafakari, na utayari wa kukabiliana na ukweli usiopendeza kuhusu jukumu la teknolojia katika kudumisha urithi wa ukoloni. Inatoa wito kwa mshikamano, ushirikiano, na hatua ya pamoja ya kuvunja mifumo ya ukandamizaji na kujenga mifano mipya ya maendeleo ya teknolojia ambayo hutoa kipaumbele kwa haki, usawa, na heshima ya binadamu.

Katika maneno ya mwandishi na mwanaharakati wa Kenya Ngũgĩ wa Thiong'o, "Kuondoa ukoloni wa akili ni jambo hatari na gumu zaidi ambalo mtu anaweza kujaribu." Hata hivyo, hilo pia ndilo jambo la lazima zaidi. Wakati tunapoanza safari hii ya kuondoa ukoloni wa NLP barani Afrika, hebu tufanye hivyo kwa ujasiri, huruma, na imani, tukijua kwamba kesho tunayotamani kuijenga iko ndani ya uwezo wetu kama tutathubutu kuifikiria na kuiunda pamoja.

## 8 MIELEKEO YA BAADAYE

Tunapoangalia mustakabali wa kuondoa utawala wa kikoloni katika NLP ya Afrika, mwelekeo muhimu kadhaa unatokea unaohitaji uchunguzi na hatua zaidi. Mielekeo hii ya baadaye inajumuisha utafiti, sera, na juhudi za ushiriki wa jamii zinazolenga kuendeleza ajenda ya kuondoa ukoloni ndani ya uwanja wa NLP na maendeleo ya teknolojia kwa upana zaidi.

Kukuza Ushirikiano wa Kitaaluma: Juhudi za baadaye za kuondoa ukoloni katika NLP ya Afrika zinapaswa kutoa kipaumbele kwa ushirikiano wa kitaaluma, kuwaleta pamoja watafiti, watendaji, na wadau kutoka nyanja mbalimbali kama vile isimu, anthropolojia, sosholojia, na masomo ya utamaduni. Kwa kuunganisha mitazamo na mbinu kutoka taaluma tofauti, tunaweza kuimarisha uelewa wetu wa utata wa ukoloni na kuendeleza mbinu za jumla zaidi na za pamoja za maendeleo ya teknolojia.

Kujenga uwezo na miundombinu: Uwekezaji katika kujenga uwezo na miundombinu ni muhimu kwa ajili ya kuendeleza ajenda ya kuondoa ukoloni ndani ya NLP ya Afrika. Hii inajumuisha kusaidia mipango ya elimu, mitandao ya utafiti, na miundombinu ya kiufundi ambayo inawawezesha wanazuoni na wataalamu wa teknolojia wa Afrika kushiriki kikamilifu katika utafiti na maendeleo ya NLP. Kwa kuimarisha utaalamu wa ndani na rasilimali, tunaweza kupunguza utegemezi wa washirika wa nje na kuendeleza kujitegemea na ubunifu ndani ya mfumo wa teknolojia wa Afrika.

Kukuza Sera na Utetezi: Kutetea mabadiliko ya sera na mageuzi ya taasisi ni muhimu kwa kujenga mazingira ya kuwezesha kuondolewa kwa ukoloni wa NLP wa Afrika. Hii inajumuisha kutetea sheria za ulinzi wa data, sera za upatikanaji wa wazi, na taratibu za ufadhili ambazo hutoa kipaumbele kwa usawa, ujumuishaji, na umiliki wa jamii wa data. Kwa kujihusisha na watunga sera na kutetea mabadiliko ya sera, twaweza kuunda mifumo ya kisheria na ya kisera na vichochezi vinavyohitajika ili kuunga mkono mbinu za kuondoa ukoloni katika maendeleo ya teknolojia.

Kuzingatia ushiriki wa jamii: Kuzingatia ushiriki wa jamii na mbinu za ushiriki ni muhimu ili kuhakikisha kuwa juhudi za kuondoa ukoloni zinatokana na mahitaji, vipaumbele, na matakwa ya jamii za mitaa. Hii inahusisha kukuza mazungumzo yenye maana, kujenga imani, na kubuni suluhisho pamoja na wadau wa jamii katika mchakato wa maendeleo ya teknolojia. Kwa kutoa kipaumbele kwa sauti na uzoefu wa jamii, tunaweza kuhakikisha kuwa teknolojia za NLP ni zinazojibu mahitaji vizuri zaidi, zenye usawa na zinazofaa kitamaduni.

Utafiti unaoendelea na tafakari: Hatimaye, utafiti unaoendelea na tafakari ni muhimu kwa kuendeleza mpango wa kuondoa ukoloni ndani ya NLP ya Afrika. Hii inajumuisha kuchunguza kwa makini athari za urithi wa ukoloni juu ya maendeleo ya teknolojia, kuchunguza mifano mbadala ya uzalishaji na usambazaji wa maarifa, na kuandika na kushirikisha mazoea bora na masomo yaliyojifunza kutokana na mipango ya kuondoa ukoloni. Kwa kuimarisha utamaduni wa kujitambua na kujifunza kwa mara kwa mara ndani ya jamii ya NLP, tunaweza kubadilisha na kukuza mbinu zetu ili kushughulikia vizuri zaidi changamoto changamano za kufuta utawala wa kikoloni.

Kwa kumalizia, mustakabali wa kuondoa ukoloni katika NLP ya Afrika una ahadi kubwa na uwezo. Kwa kukumbatia ushirikiano wa taaluma mbalimbali, kuwekeza katika ujenzi wa uwezo na maendeleo ya miundombinu, kutetea mabadiliko ya sera, kuweka ushiriki wa jamii katikati, na kuendeleza utafiti na tafakuri endelevu, tunaweza kutengeneza njia kuelekea mustakabali wa kidijitali wenye haki, usawa, na ujumuishaji zaidi kwa Afrika na kwingineko. Kesho hii iko mikononi mwetu kama tutaendelea kushikamana na kanuni za haki, usawa na mshikamano katika jitihada zetu za kuondoa ukoloni katika maendeleo ya teknolojia.

## MCHANGO WA WAANDISHI

Waandishi wote walichangia muundo wa utafiti. NY alicheza jukumu kubwa katika ukusanyaji wa data, uchambuzi, na tafsiri. CX alisimamia. NY aliandika rasimu ya makala, kwa maoni muhimu kutoka kwa CX. Waandishi wote waliidhinisha toleo la mwisho kwa ajili ya kuwasilisha.

## Maelezo

1 https://en.wikipedia.org/wiki/Mpedigree

2 https://en.wikipedia.org/wiki/African_Storybook

## MAREJEO

Jade Z Abbott and Laura Martinus. Towards neural machine translation for african languages. arXiv preprint arXiv:1811.05467, 2018.

Rachel Adams. Can artificial intelligence be decolonized? Interdisciplinary Science Reviews, 46 (1-2):176–197, 2021. doi: 10.1080/03080188.2020.1840225. URL https://doi.org/10.1080/03080188.2020.1840225.

Ife Adebara and Muhammad Abdul-Mageed. Towards afrocentric NLP for African languages: Where we are and where we can go. In Smaranda Muresan, Preslav Nakov, and Aline Villavicencio (eds.), Proceedings of the 60th Annual Meeting of the Association for Computational Linguistics (Volume 1: Long Papers), pp. 3814–3841, Dublin, Ireland, May 2022. Association for Computational Linguistics. doi: 10.18653/v1/2022.acl-long.265. URL https://aclanthology.org/2022.acl-long.265.

Emmanuel Ogiemwonyi Arakpogun, Ziad Elsahn, Femi Olan, and Farid Elsahn. Artificial intelligence in africa: Challenges and opportunities. The fourth industrial revolution: Implementation of artificial intelligence for growing business success, pp. 375–388, 2021.

Nina Berman, Klaus Mühlhahn, and Patrice Nganang. German colonialism revisited: African, Asian, and Oceanic experiences. University of Michigan Press, 2014.

Su Lin Blodgett, Solon Barocas, Hal Daumé III, and Hanna Wallach. Language (technology) is power: A critical survey of "bias" in NLP. In Dan Jurafsky, Joyce Chai, Natalie Schluter, and Joel Tetreault (eds.), Proceedings of the 58th Annual Meeting of the Association for Computational Linguistics, pp. 5454–5476, Online, July 2020. Association for Computational Linguistics. doi: 10.18653/v1/2020.acl-main.485. URL https://aclanthology.org/2020.acl-main.485.

Igor Calzada. Data co-operatives through data sovereignty. Smart Cities, 4(3):1158–1172, 2021.

Stefano Calzati. Decolonising "data colonialism" propositions for investigating the realpolitik of today's networked ecology. Television & New Media, 22(8):914–929, 2021.

Lucy Corkin. Uncovering African agency: Angola's management of China's credit lines. Routledge, 2016.

Nick Couldry and Ulises A Mejias. Data colonialism: Rethinking big data's relation to the contemporary subject. Television & New Media, 20(4):336–349, 2019.

Stef Craps. Beyond eurocentrism. The future of trauma theory: Contemporary literary and cultural criticism, 45, 2013.

Jamell Dacon. Towards a deep multi-layered dialectal language analysis: A case study of African-American English. In Su Lin Blodgett, Hal Daumé III, Michael Madaio, Ani Nenkova, Brendan O'Connor, Hanna Wallach, and Qian Yang (eds.), Proceedings of the Second Workshop on Bridging Human–Computer Interaction and Natural Language Processing, pp. 55–63, Seattle, Washington, July 2022. Association for Computational Linguistics. doi: 10.18653/v1/2022.hcinlp-1.8. URL https://aclanthology.org/2022.hcinlp-1.8.

Toyin Falola. Decolonizing African studies : knowledge production, agency, and voice. Rochester studies in African history and the diaspora. University of Rochester Press, 2022. URL https://cir.nii.ac.jp/crid/1130856960299624341.

Christopher Farrands. Technology and the technical management of human resources: Prospects for sub-saharan african development into the new millennium. In Africa at the Millennium: An Agenda for Mature Development, pp. 60–78. Springer, 2000.

Anjalie Field, Su Lin Blodgett, Zeerak Waseem, and Yulia Tsvetkov. A survey of race, racism, and anti-racism in NLP. In Chengqing Zong, Fei Xia, Wenjie Li, and Roberto Navigli (eds.), Proceedings of the 59th Annual Meeting of the Association for Computational Linguistics and the 11th International Joint Conference on Natural Language Processing (Volume 1: Long Papers), pp. 1905–1925, Online, August 2021. Association for Computational Linguistics. doi: 10.18653/v1/2021.acl-long.149. URL https://aclanthology.org/2021.acl-long.149.

José Antonio García-Díaz, Camilo Caparros-laiz, Ángela Almela, Gema Alcaráz-Mármol, María José Marín-Pérez, and Rafael Valencia-García. UMUTeam at SemEval-2023 task 12: Ensemble learning of LLMs applied to sentiment analysis for low-resource African languages. In Atul Kr. Ojha, A. Seza Doğruöz, Giovanni Da San Martino, Harish Tayyar Madabushi, Ritesh Kumar, and Elisa Sartori (eds.), Proceedings of the 17th International Workshop on Semantic Evaluation (SemEval-2023), pp. 285–292, Toronto, Canada, July 2023. Association for Computational Linguistics. doi: 10.18653/v1/2023.semeval-1.38. URL https://aclanthology.org/2023.semeval-1.38.

Peter Genger. Re-empowering african indigenous peacemaking approaches: Identifying the enabling possibilities from decolonization and indigenization discourses. Indigenous knowledge systems and development in Africa, pp. 131–157, 2020.

Catherine Gitau, Salomon Kabongo, Abiodun Modupe, Vukosi Marivate, Thapelo Sindane, Richard Lastrucci, and Isheanesu .J Dzingirai. Masakhane web: A machine translation platform for african languages, 2023. URL https://doi.org/10.21203/rs.3.rs-2646015/v1.

Pratik Joshi, Sebastin Santy, Amar Budhiraja, Kalika Bali, and Monojit Choudhury. The state and fate of linguistic diversity and inclusion in the NLP world. In Dan Jurafsky, Joyce Chai, Natalie Schluter, and Joel Tetreault (eds.), Proceedings of the 58th Annual Meeting of the Association for Computational Linguistics, pp. 6282–6293, Online, July 2020. Association for Computational Linguistics. doi: 10.18653/v1/2020.acl-main.560. URL https://aclanthology.org/2020.acl-main.560.

Shose Kessi, Zoe Marks, and Elelwani Ramugondo. Decolonizing african studies, 2020.

Mookgo Solomon Kgatle. Power dynamics among pentecostal prophets in new prophetic churches: An african christocentric missional approach. Pharos Journal of Theology, 2022.

Philippe Le Billon. The geopolitics of resource wars. Routledge, 2017.

Monique Mann and Angela Daly. (big) data and the north-in-south: Australia's informational imperialism and digital colonialism. Television & New Media, 20(4):379–395, 2019.

Vukosi Marivate. Why african natural language processing now? a view from south africa# africanlp. 2020.

Laura Martinus and Jade Z Abbott. A focus on neural machine translation for african languages. arXiv preprint arXiv:1906.05685, 2019.

Elvis Mboning Tchiaze and Jules Assoumou. NTeALan - AI/NLP/NLU Platforms For Sharing and Leveraging African Language Resources For Education In Africa. International Conference Language Technologies for All (LT4All): Enabling Linguistic Diversity and Multilingualism Worldwide, December 2019. URL https://hal.science/hal-02520738. Poster.

Wilhelmina Nekoto, Vukosi Marivate, Tshinondiwa Matsila, Timi Fasubaa, Taiwo Fagbohungbe, Solomon Oluwole Akinola, Shamsuddeen Muhammad, Salomon Kabongo Kabenamualu, Salomey Osei, Freshia Sackey, Rubungo Andre Niyongabo, Ricky Macharm, Perez Ogayo, Orevaoghene Ahia, Musie Meressa Berhe, Mofetoluwa Adeyemi, Masabata Mokgesi-Selinga, Lawrence Okegbemi, Laura Martinus, Kolawole Tajudeen, Kevin Degila, Kelechi Ogueji, Kathleen Siminyu, Julia Kreutzer, Jason Webster, Jamiil Toure Ali, Jade Abbott, Iroro Orife, Ignatius Ezeani, Idris Abdulkadir Dangana, Herman Kamper, Hady Elsahar, Goodness Duru, Ghollah Kioko, Murhabazi Espoir, Elan van Biljon, Daniel Whitenack, Christopher Onyefuluchi, Chris Chinenye Emezue, Bonaventure F. P. Dossou, Blessing Sibanda, Blessing Bassey, Ayodele Olabiyi, Arshath Ramkilowan, Alp Öktem, Adewale Akinfaderin, and Abdallah Bashir. Participatory research for low-resourced machine translation: A case study in African languages. In Trevor Cohn, Yulan He, and Yang Liu (eds.), Findings of the Association for Computational Linguistics: EMNLP 2020, pp. 2144–2160, Online, November 2020. Association for Computational Linguistics. doi: 10.18653/v1/2020.findings-emnlp.195. URL https://aclanthology.org/2020.findings-emnlp.195.

Xuan-Phi Nguyen, Sharifah Mahani Aljunied, Shafiq Joty, and Lidong Bing. Democratizing llms for low-resource languages by leveraging their english dominant abilities with linguistically-diverse prompts, 2023.

Artwell Nhemachena, Nokuthula Hlabangane, and Maria B Kaundjua. Relationality or hospitality in twenty-first century research? big data, internet of things, and the resilience of coloniality on africa. Modern Africa: Politics, History and Society, 8(1):105–139, 2020.

Iroro Orife, Julia Kreutzer, Blessing Sibanda, Daniel Whitenack, Kathleen Siminyu, Laura Martinus, Jamiil Toure Ali, Jade Abbott, Vukosi Marivate, Salomon Kabongo, Musie Meressa, Espoir Murhabazi, Orevaoghene Ahia, Elan van Biljon, Arshath Ramkilowan, Adewale Akinfaderin, Alp Öktem, Wole Akin, Ghollah Kioko, Kevin Degila, Herman Kamper, Bonaventure Dossou, Chris Emezue, Kelechi Ogueji, and Abdallah Bashir. Masakhane – machine translation for africa, 2020.

Nicole Redvers, Michael Yellow Bird, Diana Quinn, Tyson Yunkaporta, and Kerry Arabena. Molecular decolonization: An indigenous microcosm perspective of planetary health. International Journal of Environmental Research and Public Health, 17(12), 2020. ISSN 1660-4601. doi: 10.3390/ijerph17124586. URL https://www.mdpi.com/1660-4601/17/12/4586.

Lane Schwartz. Primum Non Nocere: Before working with Indigenous data, the ACL must confront ongoing colonialism. In Smaranda Muresan, Preslav Nakov, and Aline Villavicencio (eds.), Proceedings of the 60th Annual Meeting of the Association for Computational Linguistics (Volume 2: Short Papers), pp. 724–731, Dublin, Ireland, May 2022. Association for Computational Linguistics. doi: 10.18653/v1/2022.acl-short.82. URL https://aclanthology.org/2022.acl-short.82.

Edward Shizha. African Indigenous Perspectives on Technology, pp. 47–62. SensePublishers, Rotterdam, 2016. ISBN 978-94-6300-515-9. doi: 10.1007/978-94-6300-515-9 4. URL https://doi.org/10.1007/978-94-6300-515-9_4.

Raphael Tang, Xinyu Zhang, Jimmy Lin, and Ferhan Ture. What do llamas really think? revealing preference biases in language model representations, 2023.

Jim Thatcher, David O'Sullivan, and Dillon Mahmoudi. Data colonialism through accumulation by dispossession: New metaphors for daily data. Environment and Planning D: Society and Space, 34(6):990–1006, 2016.

Arafaat Amin Valiani. Frontiers of bio-decolonization: Indigenous data sovereignty as a possible model for community-based participatory genomic health research for racialized peoples in postgenomic canada. Genealogy, 6(3), 2022. ISSN 2313-5778. URL https://www.mdpi.com/2313-5778/6/3/68.

Cheng Xu and Nan Yan. AROT-COV23: A dataset of 500k original arabic tweets on COVID-19. In 4th Workshop on African Natural Language Processing, 2023. URL https://openreview.net/forum?id=aUZhVQBl2W.
