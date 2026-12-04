> Machine translation (sw) of "TangaleNLP: Building Po Tangle to English Parallel Corpora and Machine Translation of the Tangle (Tangale) Language" by Gideon George, Olubayo Adekanmbi, Anthony Soronnadi, Amina Sambo, Olufunke Vincent, Nebath Tanglang, https://openreview.net/forum?id=xLNUQTWsS7, licensed Creative Commons Attribution 4.0 International (https://creativecommons.org/licenses/by/4.0/). Translation by Ernst van Gassen (Arktos AI Lab), made with open models (fix-deepseek-v4-pro, glossary, madlad-7b, opus-mt, qwen3.6-27b); checked against the original by automated review, and sentences with errors were replaced by another open-model translation; not reviewed by a human; changes were made.

## TANGALENLP: KUJENGA KORASI SAMBAMBA ZA PO TANGLE KWENDA KIINGEREZA NA TAFSIRI YA MASHINE YA LUGHA YA TANGLE (TANGALE)

Gideon George, Olubayo Adekanmbi, Anthony Soronnadi, Amina Sambo, Olufunke Vincent, Nebath Tanglang

**Taasisi**  
Gideon George1,2, Olubayo Adekanmbi1, Anthony Soronnadi1, Amina Sambo2, Olufunke  
Vincent2, and Nebath Tanglang2  
1Data Science Nigeria (DSN)  
2Africa Centre of Excellence on Technology Enhanced Learning (ACETEL)

## MUHTASARI

Katika ulimwengu uliounganishwa kidijitali, vizuizi vya lugha vinasumbua mamilioni, vikiacha jumuiya kama Tangle (Tangale) zisizo na fursa za kutosha za kupata habari na fursa za mtandaoni, na urithi wao mwingi ukififia. Utafiti huu unatoa matumaini kwamba usindikaji wa lugha asilia na tafsiri ya mashine inaweza kuziba pengo hili. Juhudi zetu zinaenda zaidi ya Po Tangle. Tunapanga njia kwa mifumo inayofanana katika lugha nyingine za Afrika na kutangaza nafasi ya kidijitali yenye utofauti zaidi. Tumeshaunda kwa mafanikio mfumo wa tafsiri ya mashine wa Po Tangle-Kiingereza kwa kutumia AI ya hali ya sasa kwa kurekebisha mfumo uliofunzwa awali wa M2M100 kwa kutumia sentensi 1150 zinazolingana kutoka kwenye seti ya data na kupata matokeo yanayoonyesha kwamba mfumo huo unafanya kazi na kutoa tafsiri. Mfumo huo unafikia alama ya tathmini ya BLEU ya 6.7604 na alama ya utabiri ya BLEU ya 6.0101. Hii inaashiria uwezekano wa tafsiri zenye mtiririko mzuri na data kubwa zaidi. Kwa kujenga korasi sambamba na wazungumzaji asilia ili kuhakikisha uhalisi wa utamaduni, tunagundua mengi zaidi ya idadi tu. Hii inawapa nguvu jamii kuchukua udhibiti, kuwezesha maendeleo ya kijamii na kiuchumi na kuhifadhi urithi wa lugha. Utafiti wetu una athari katika fomu ya uingiliaji zaidi uliolenga, elimu bora, na jamii zenye nguvu zaidi mtandaoni. Inafungulia njia wakati ujao ambapo kila sauti inasikiwa na kusherehekewa, bila kujali lugha. Hii ni harakati ya kuelekea ujumuishaji na usawa, tunavunja vizuizi vya lugha, kusherehekea simfonia ya sauti za binadamu, na kuhakikisha kwamba hakuna jamii iliyoachwa nyuma katika zama za kidijitali.

## 1 UTANGULIZI

Ulimwengu wa lugha nyingi si tu ukweli wa lugha bali pia ni suala la haki za msingi katika ulimwengu unaokua kuwa wa kidijitali. Kulingana na Ethnologue (a), kuna lugha 7,164 duniani, kati ya hizo takriban 3,000 ni za Kiafrika. Nigeria pekee ina takriban lugha 525. Lugha nyingi, kama vile Kitangale, ama zimeachwa au hazitumiki ipasavyo na jamii ya usindikaji wa lugha asilia licha ya utajiri huu wa utofauti wa lugha. Ethnologue (b) Tangale ni lugha ya asili ya Nigeria iliyo hatarini na inatoka kwenye familia ya lugha ya Afro-Asiatic. Ni lugha ya kwanza ya watu wazima wote katika jamii ya kikabila, lakini si vijana wote wanazungumza na haijulikani kuwa inafundishwa shuleni. Kutokana na upatikanaji mdogo wa taarifa muhimu na rasilimali mtandaoni, jamii hizi za lugha zina hatari ya kutengwa kiutamaduni na kutengwa na faida za zama za kidijitali. Orife (2020) alidai kuwa lugha nyingi za Nigeria zimeshuhudia kushuka kwa hadhi ikilinganishwa na Kiingereza na Pidgin ya Nigeria. Hii imesababisha ukosefu wa usawa katika upatikanaji wa habari na ushiriki wa kijamii. Njia yenye matumaini ya kuhifadhi lugha zinazokaribia kutoweka na kukuza ujumuishaji wa kiuchumi na kijamii ni ujio wa tafsiri ya mashine. Katika makala hii, tunawasilisha mbinu ya tafsiri ya mashine kwa jozi ya lugha ya Po Tangle-Kiingereza. Njia hii inaweza kufungua njia kwa ajili ya digitalization ya lugha hizo katika Nigeria na Afrika kwa ujumla.

Tangle (Tangale) ni lugha ya tawi la Kichadi cha Magharibi nchini Nigeria. Idadi kubwa ya wasemaji huishi katika maeneo ya serikali za mitaa ya Akko, Billiri, Kaltungo na Shongom katika jimbo la Gombe kaskazini mashariki mwa nchi. Billiri/Akko ni sehemu ya jamii ya Tangale ya magharibi, wakati Kaltungo/Shongom ni sehemu ya jamii ya Tangale ya mashariki. Ingawa wasemaji wa lugha ni chini ya milioni moja, ina utambulisho wa kipekee wa lugha na urithi wenye nguvu wa kitamaduni. Hata hivyo, katika mazingira ya kidigitali, lugha ina uwepo mdogo sana. Hii ni kizuizi cha kupata habari muhimu na vifaa vya kujifunza. Huzuia maendeleo na uendelezaji wa mawasiliano katika elimu, utunzaji wa afya, na biashara za mtandaoni, na pia huchangia kuendeleza ukosefu wa usawa wa kiuchumi na kijamii.

Ikitokana na dhamira ya kujumuisha lugha na usawa wa kitamaduni, utafiti huu unalenga kuwapa nguvu wasemaji wa lugha ya Po Tangle (Tangale). Korasi sambamba ya Po Tangle-Kiingereza itatengenezwa. Hii itakuwa rasilimali msingi kwa mafunzo ya mfumo thabiti wa tafsiri ya mashine. Kwa kutumia nguvu ya mifano ya AI iliyobadilishwa kwa lugha za Afrika, mfumo huu utaziba pengo la mawasiliano kati ya Po Tangle na Kiingereza. Itahakikisha kuwa jamii za Tangale zinaendelea kuwa na uwezo wa kupata utajiri wa habari zinazopatikana katika ulimwengu wa kidijitali.

## 1.1 MUKTADHA WA KIHISTORIA NA KITAMADUNI WA LUGHA YA TANGLE

Uchunguzi wa mwandiko na sifa za lugha ya Tangle, kama ilivyochunguzwa na Tadi & Zakayo (2008b) juu ya mwandiko wa Po Tangle, unaonyesha historia ya kina ya ushawishi wa kikoloni na utambulisho wa kitamaduni. Neno "Tangle' lenyewe liliwekwa na wakoloni wa Uingereza na wamishonari kama kibandiko cha kutofautisha kati ya jumuiya za Tangale mashariki na magharibi. Jina hili lilikuwa na utata, hasa kati ya watu wa Kaltungo na Shongom, ambao walilikataa na kuthibitisha tena utambulisho wao kwa kubadili jina la kitabu chao cha nyimbo za Kikristo. Kiambishi "Po', kama ilivyo katika "Po Tangle', ambacho hutumiwa kuonyesha lugha hiyo, ndicho kiini cha utambulisho wa Tangle. Alama hii ya lugha ni kielelezo cha upinzani mpana wa kitamaduni dhidi ya uainishaji wa nje.

Uchambuzi unaonyesha kwamba suala la jina la lugha, kama ilivyoelezwa na Waingereza na wamisionari, ni neno 'Po' peke yake, si 'Po Tangle'. Hii ni kwa sababu hata kabla ya ujio wa Waingereza na wamisionari, wasemaji walijiita wenyewe na lugha yao Tangle. Pia ni muhimu kutambua kwamba jina maarufu la 'Tangale', linaloashiria kundi hili la wasemaji wa lugha, lilikuwa ni upotoshaji wa Wahausa. Zaidi ya hayo, 'Pok' inamaanisha mdomo katika Tangle, ambayo hutumika kurejelea lugha, hivyo 'Po Tangle' inaweza kueleweka kama lugha ya Tangle. Uondoshaji wa 'k' ni kwa sababu ya uondoshaji mkubwa katika umbo la kusema kwa Tangle.

Kama sehemu ya kundi la lugha za Chadic la Bole-Tangale, Tangle ina tofauti kubwa za lahaja, hasa katika istilahi na fonolojia, ambazo zinavuruga uelewa wa kila mmoja, hasa kati ya wasemaji wa Kaltungo/Shongom na Billiri/Akko. Hata hivyo, kuongezeka kwa ushirikiano wa kijamii na mwingiliano kati ya makabila kwa kiasi fulani kunapunguza tofauti hizi.

Kuna lahaja nyingi ndani ya Tangle. Hizi ni pamoja na Tangaltong, Kalmai, Banganje, Tanglang, Tal na Todi. Licha ya tofauti hizi, lahaja ya Tangaltong ilichaguliwa kimkakati kwa ajili ya tahajia kwa sababu ya umuhimu wake katika Billiri, kitovu cha wasemaji wa Tangle. Mfumo wa kuandika wa lugha ya Tangle umetokana na herufi 25 za awali hadi mfumo wa sasa wa herufi 21. Mfumo huu ni wa kawaida kwa lahaja zote za Kitangale katika maeneo ya Serikali za Mitaa ya Billiri na Akko.

Kuna sauti tisa za vokali na sauti za konsonanti ishirini na nane katika mfumo huu.

Uondoshaji wa sauti na difthongi huongeza ugumu wa muundo wa kifonolojia wa lugha. Zinaonyesha utajiri wake na utata wake. Sauti zilizolabializwa zinaongeza zaidi kwenye sifa zake za kipekee za fonetiki na kuimarisha tofauti yake ndani ya familia ya lugha za Chadic.

Mbali na tahajia ya lugha, Kamusi na Msamiati wa Po Tangle-Kiingereza, uchapishaji wa Kamati ya Po-Tangle, pia ni muhimu katika tafsiri za sentensi sambamba katika utengenezaji wa seti ya data kwa kazi hii ya tafsiri ya mashine, ambayo imeandikwa na Tadi & Zakayo (2008a). Hii inathibitisha kuwa kuna mkusanyiko wa korasi katika Tangle.

Lugha ya Tangle ni zaidi ya njia ya mawasiliano. Ni ushuhuda wa uthabiti wa kitamaduni na utambulisho. Ingawa sifa zake za herufi na za lugha ni mbalimbali na ngumu, pia zinaakisi uhusiano wa kina na urithi na jamii.

Lengo ni kwenda zaidi ya maendeleo tu ya teknolojia. Tunaona mustakabali ambapo watumiaji wa Tangle wataweza kusafiri kwa urahisi katika mazingira ya kidijitali, kushiriki habari, kushiriki katika mazungumzo ya mtandaoni, na kupata bidhaa na habari muhimu, za ubunifu, na za kisasa zaidi kwa lugha yao asilia. Mfumo huu wa mashine ya kutafsiri una uwezo wa kuwezesha jamii ya Tangale, kukuza fursa za kiuchumi, na kuchangia katika nafasi ya kidijitali yenye utofauti na usawa zaidi kwa kukuza ujumuishaji wa lugha na utunzaji wa utamaduni wa lugha za Afrika.

## 2 USULI NA KAZI ZINAZOHUSIANA

Mazingira ya lugha ya Afrika ni yenye utajiri wa lugha mbalimbali, kila moja ikibeba ujumbe wa kitamaduni unaotofautiana. Hata hivyo, nyingi zinazuia mawasiliano kutokana na ukosefu wa mifumo imara ya tafsiri ya mashine (MT). Katika mapitio haya, tunafanya juhudi kubwa kujenga juu ya utafiti mwingi uliotokana na juhudi za awali.

Tunaweza kufikiria mustakabali ambapo wasemaji wa Tangale wanaweza kuvinjari ulimwengu wa kidijitali bila mshono, wakitumia bidhaa za kiteknolojia zinazoibuka kama vile MT sahihi na inayozingatia utamaduni. Ndoto hii inalingana na kazi ya kivumbuzi ya Adelani et al. (2022), ambao wameonyesha uwezo wa mifano iliyofunzwa awali kwa tafsiri za habari barani Afrika. Tumeguswa moyo na msisitizo wao wa uboreshaji kwa kiasi kidogo cha data ya ubora wa juu, mbinu ambayo ni muhimu kwa lugha zenye rasilimali chache kama vile Po Tangle.

Kama vile wachezaji tofauti wanavyohitajiwa kwa timu, MT husitawi katika ushiriki wa jumuiya ya wenyeji. Wakisisitiza dhima muhimu ya juhudi shirikishi na korasi kubwa zaidi sambamba, Nekoto et al. (2022) wanashikilia mtazamo huu. Kazi yao inatoa msingi kwa ahadi yetu ya kushirikisha watu binafsi kutoka jamii ya Tangale katika kujenga korasi sambamba na kubuni na kudumisha mfumo wa tafsiri ya mashine.

Mbali na usahihi, suala la hisia za kitamaduni pia ni la umuhimu mkubwa. Kazi ya hivi karibuni ya Vegi et al. (2022) kuhusu ANVITA-African, mfumo wa tafsiri ya mashine ya neva ya lugha nyingi uliobuniwa mahsusi kwa ajili ya lugha za Afrika, inatuhamasisha kuchunguza njia kama hizo za kuifanya tafsiri ya Po Tangle kuwa na ufanisi zaidi katika muktadha wake wa lugha mbalimbali.

Uhalisia mgumu wa lugha kama vile Nko, ulioonyeshwa na Doumbouya et al. (2023), unasisitiza zaidi umuhimu wa kazi yetu. Utafiti wao wa tafsiri inayosaidiwa na programu unatukumbusha changamoto zinazotokana na korasi chache. Inatuomba kutafuta suluhisho za ubunifu kwa ajili ya mradi wa TangaleNLP.

Nwafor & Andy (2022) wanatoa wito wa kushirikishwa zaidi katika utafiti wa tafsiri ya mashine katika lugha za Kiafrika jambo ambalo tunakubaliana nalo kabisa, kwa hiyo tunaona mfumo huu wa tafsiri ya mashine si tu kama ushindi wa kiteknolojia bali pia kama kiwezeshaji cha kuziba pengo la mawasiliano na maendeleo ya kijamii na kiuchumi barani Afrika.

Kwa kweli, siri ya kufanya maendeleo ni kuweka viwango. Kazi ya Reid et al. (2021) ya kuweka AFROMT kama kiwango cha lugha za Afrika, na Ezeani et al. (2020) ya kutengeneza zana za tathmini kwa Igbo, inatuhamasisha kufanya kazi kwa ajili ya maendeleo ya mfumo imara wa TangaleNLP MT.

Nguvu ya mipango ya jamii ni kubwa sana. Ufanisi wa juhudi za mitaa za kuunda rasilimali kwa lugha zenye rasilimali chache umeonyeshwa na Akera et al. (2022). Msisitizo wao mkubwa juu ya matumizi ya vitendo na seti za data huria unalingana na maono yetu ya kuufanya mfumo huu wa tafsiri ya mashine upatikane na kuiwezesha jamii ya Tangle.

Kuna tumaini, hata kwa lugha zenye rasilimali chache sana. Tapo et al. (2020) walionyesha hili katika utafiti wao wa Bambara, wakitoa baadhi ya ufahamu wa thamani juu ya jinsi ya kukabiliana na data ndogo na kufikia ubora unaokubalika wa tafsiri. Kazi yao inazalisha matumaini yetu kwa TangaleNLP MT.

Orife et al. (2020) walionyesha kwamba MASAKHANE ni mfano mzuri wa hatua ya pamoja, kuwaleta pamoja watafiti ili kukabiliana na changamoto za uhaba wa rasilimali na kukubalika kwa lugha za Afrika. Tunaungana nao katika kuamini kuwa ushirikiano ndio ufunguo wa kufungua uwezo wa mabadiliko wa MT kwa Tangle na kwingineko.

Utafiti wa ubunifu na ushirikiano wa Nekoto et al. (2020) unafungua njia kwa maendeleo yanayojumuisha na endelevu ya tafsiri ya mashine. Pamoja na kujitolea kwao kwa tathmini ya binadamu na ushiriki wa mawakala wa ndani, tunahimizwa kutoa kipaumbele kwa hisia za kitamaduni na mazoea ya maadili katika kila hatua ya safari yetu.

Hatimaye, Ogueji & Ahia (2019) maendeleo katika MT isiyosimamiwa kwa Kiingereza cha Pidgin cha Afrika Magharibi inatupatia ufahamu wa thamani. Kazi yao inaonyesha uwezo wa tafsiri ya mashine kuziba pengo la lugha na kukuza ufahamu wa kiutamaduni.

Utafiti huu waonyesha ndoto ya kawaida: ulimwengu ambamo vizuizi vya lugha huanguka na mahali pazo pachukuliwa na madaraja ya uelewevu. Kufuatia nyuzi hizi, tunaanza ujenzi wa mfumo imara na unaozingatia utamaduni wa TangaleNLP MT, tukifungua njia kwa mawasiliano, ushirikishwaji wa maarifa, na uhifadhi wa utamaduni. Safari hiyo imeanza tu. Lakini kwa masomo tuliyojifunza kutokana na juhudi zilizopita na msaada usioyumba wa Data Science Nigeria (DSN) na Kituo cha Afrika cha Ubora katika Teknolojia ya Kuboresha Kujifunza (ACETEL), tunaamini ndoto hii inaweza si tu kuwa kweli, bali tayari inasubiri kutimizwa.

## 3 MBINU

## 3.1 MAFUNZO YA AWALI NA SETI YA DATA

Tumechukua njia ya ujifunzaji hamishi kwa kuboresha modeli iliyofunzwa mapema ya M2M100 (Facebook/m2m100 418M), tukitumia maarifa yake ya lugha yenye utajiri ili kuboresha utendaji wa tafsiri ya Po Tangle.

Tumesha tafsiri sentensi 711 kutoka kwenye data ya Flores200 Dev Benchmark. Data hii ina sentensi 979 asili. Kwa hiyo, tumesha ongeza sentensi 62 kutoka kwenye data ya FloresDevTest na sentensi 377 kutoka kwenye data ya Daily Trust Dev ili kufikia sentensi 1150 zilizotafsiriwa kutoka Kiingereza hadi Po Tangle, ambazo zimegawanywa kuwa 80% ya seti ya mafunzo na 10% kwa kila moja ya seti za Dev na Test.

## 3.2 KUFUNZA MODELI

Tunatumia maktaba ya Hugging Face Transformers kwa uwezo wake ulioboreshwa na muunganisho rahisi wa mifano na uigaji wa kisasa wa Seq2Seq.

Mchakato wa mafunzo umepangwa kwa makini ili kuimarisha utendaji wa mfano, ukichukua hatua muhimu zifuatazo:

Urekebishaji wa vigezo vya juu: Tunafanya majaribio kwa vigezo tofauti vya juu kama vile idadi ya epoki, ukubwa wa kundi, na kiwango cha kujifunza, ndani ya mipaka ya data ili kutambua usanidi unaofaa kwa tafsiri ya Po Tangle.

Kitendakazi cha hasara: Kitendakazi cha hasara kinachofaa, entropia mtambuko yenye ulainishaji wa lebo, huchaguliwa ili kuongoza ujifunzaji wa modeli kutoa tafsiri.

Ukawaidishaji: Kwa kuzingatia ukubwa wa seti ya data, tulitekeleza mbinu ya ukawaidishaji ya dropout ili kuepuka ufaafu kupita kiasi na kuboresha ujumlishaji wa modeli.

Tathmini na uboreshaji: Kuelewa vikwazo vya kutumia seti ndogo ya data kwa tathmini, tunaangalia utendaji wa mfumo wakati wote wa mafunzo kwa kutumia vipimo vilivyothibitishwa kama alama ya BLEU (bilingual evaluation understudy), algoriti ya tathmini ya ubora wa maandishi yaliyotafsiriwa na mashine kutoka lugha moja asilia hadi nyingine, na tathmini ya kibinadamu ili kulinganisha ubora wa tafsiri, utulivu, na ukufaa wa kitamaduni.

Mbinu yetu ilikuwa ni kuunda mfumo wa MT wa Po Tangle-Kiingereza unaofanya kazi kwa kuboresha modeli ya M2M100 iliyofunzwa awali kwa kutumia seti ya data ndogo. Licha ya kiasi cha data, mfumo wetu umeonyesha matokeo ya matumaini. Hii inaonyesha uwezo wake wa kuzalisha tafsiri. Kwa hiyo, kurekebisha mfumo uliofunzwa awali kunathibitisha kuwa na ufanisi kwa tafsiri ya Po Tangle, hata kwa seti ya data ya sentensi 1150. Inaweza kupanuliwa. Kutumia seti za data kubwa, kama vile sentensi 5,000-15,000 za korasi, kutaboresha usahihi wake kwa kiasi kikubwa.

## 4 MATOKEO NA MJADALA

Mfano ulifundishwa kwa kutumia mafunzo ya kusambazwa na GPU moja. Mchakato wa mafunzo ulichukua takriban dakika 16 na sekunde 59 kwa vipindi 10. Hasara ya mafunzo ilipungua kutoka 4.3968 hadi 0.6254 wakati wa mchakato wa mafunzo. Vipimo vya tathmini baada ya zamu 10 ni kama ifuatavyo:

Tathmini ya Alama ya BLEU: 6.7604

Urefu wa Uzalishaji wa Tathmini: 51.8087

Hasara ya Tathmini: 4.6902

Muda wa Tathmini: Dakika 1 na sekunde 15.04

Mifano ya Tathmini: 115

Sampuli za Tathmini kwa Sekunde: 1.532

Hatua za Tathmini kwa Sekunde: 0.386

Mfumo ulipitia utabiri pia kwa vigezo vifuatavyo:

Alama ya BLEU ya Utabiri: 6.0101

Urefu wa Uzalishaji wa Utabiri: 51.0565

Hasara ya Utabiri: 4.7735

Muda wa Utabiri: Dakika 2 na sekunde 2.82

Mifano ya Utabiri: 230

Sampuli za Utabiri kwa Sekunde: 1.873

Hatua za Utabiri kwa Sekunde: 0.472

Matokeo haya yanaonyesha utendaji mzuri wa mfumo, hasa kwa upande wa alama ya BLEU.

BLEU ni kipimo cha kawaida cha kutathmini ubora wa mifano ya tafsiri ya mashine. Kwa hivyo, mfumo wetu wa tafsiri ya mashine (MT) kutoka Kiingereza hadi Po Tangle ulipata matokeo yenye matumaini makubwa kwa kutumia korasi za sentensi sambamba 1150 pekee, ukionyesha uwezo wake wa kushinda vizuizi vya lugha na kuendeleza ushirikishwaji wa lugha.

## 4.1 MJADALA WA MATOKEO

Matokeo ya utafiti wetu yanaonyesha uwezekano na uwezo wa uboreshaji wa modeli iliyofundishwa mapema ya M2M100 kwa ajili ya tafsiri ya mashine ya Po Tangle-Kiingereza kwa kiasi kidogo cha data. Mfumo ulifikia matokeo yanayovutia licha ya ukubwa wa seti ya data. Hii inaonyeshwa na alama ya BLEU ya tathmini ya 6.7604 na alama ya BLEU ya utabiri ya 6.0101. Alama hizi zinaonyesha kuwa, hasa kwa data nyingi zaidi kujifunza kutoka, mfumo unaweza kutoa tafsiri zinazoweza kuwa karibu kwa kiasi na tafsiri za binadamu. Hii ni hasa kweli ikizingatiwa ugumu na utofauti wa lugha wa Tangle.

Sababu kadhaa zinaweza kuelezea alama za BLEU chini kidogo. Kwanza, uwezo wa modeli kujifunza kikamilifu mienendo ya lugha ya Tangle na tafsiri yake kwa Kiingereza ilizuiliwa na ukubwa mdogo wa seti ya data. Pili, kuboresha ubora wa data kwa kufuata imla na kuweka alama za sauti kwenye herufi zote zinazohusika kwa njia sahihi, tatu, mfano wa M2M100, ingawa unatumika kwa matumizi mengi, huenda usijengwe hasa kwa ajili ya lugha ya Tangle, jambo ambalo linaweza kuathiri utendaji wake ikilinganishwa na mifano iliyopimwa kwenye seti za data kubwa na zenye anuwai zaidi.

Utafiti wetu ni hatua muhimu katika kuelekeza maendeleo ya mfumo thabiti wa tafsiri ya mashine kwa lugha ya Po Tangle. Kwa kuboresha modeli zilizofunzwa awali na kupanua seti yetu ya data, tunalenga kuunda mfumo unaoweza kutoa tafsiri sahihi na zinazozingatia utamaduni, ambao hatimaye utakuwa wa manufaa kwa jamii inayozungumza Kitangle na kwa maelfu ya lugha nyingine zilizopuuzwa au zisizopokea huduma za kutosha ambazo ziko hatarini kutoweka.

## 4.2 MATOKEO MUHIMU

Vipimo vya Utendaji: Mfano uliotengenezwa ulipata alama ya BLEU ya 6.7604 wakati wa tathmini, ikionyesha usahihi wake, na alama ya BLEU iliyotabiriwa ya 6.0101 kwenye data isiyoonekana, ikionyesha uaminifu wake.

Ubora wa tafsiri: Licha ya seti ndogo ya data, tafsiri zetu huwa na ufasaha na uwazi, zikionyesha uthabiti na ufanisi wa mbinu yetu.

Utambuzi wa kitamaduni: Mfumo wetu wa tafsiri ya mashine unatoa kipaumbele kwa uhifadhi wa mienendo ya kitamaduni. Hii inawezesha kuelewa na kuthamini lugha kwa undani zaidi.

Katika siku zijazo, tunapanga kupanua data yetu ya mafunzo hadi sentensi 5,000 au hata hadi 15,000 zinazolingana. Pia tutaunda korasi sambamba zinazohitajika na kutumia mbinu za urekebishaji wa kikoa, hasa iwapo tutapata ufadhili sahihi. Tutawahusisha pia wadau wa hapa. Hilo litahakikisha kwamba mfumo wetu unatimiza mahitaji ya kipekee ya jumuiya ya Tangle, ili kuendeleza jitihada zenye upatano kutoka kwa njia zote zinazohitajika, tukifanya kazi pamoja ili kutimiza lengo letu kuu.

Athari za kijamii: Kazi yetu ni kuwawezesha wazungumzaji wa lugha ya Po Tangle, kuwawezesha kushiriki katika uchumi wa kidigitali wa kimataifa, na kuhifadhi urithi wao wa lugha kwa vizazi vijavyo, sambamba na teknolojia ya kidigitali na maendeleo ya lugha kama hizo barani Afrika.

Utafiti wetu unajumuisha ujumuishaji, usawa, na maono ya Afrika yenye utofauti wa lugha. Ambayo inakuza uelewa wa kila mmoja na maendeleo ya pamoja. Tumejitolea kuwawezesha jamii zilizotengwa, kutetea utunzaji wa lugha zilizoachwa nyuma, na kujenga kesho ambapo kila sauti inasikika, bila kujali lugha.

## 5 HITIMISHO

Utafiti wetu unaonyesha kwa mafanikio uwezekano wa uboreshaji wa modeli ya M2M100 iliyofunzwa awali kwa tafsiri ya mashine ya Po Tangle-Kiingereza, hata kwa seti ndogo ya data. Ikiwa na kikwazo hiki, mfano ulifikia matokeo yanayotabiri vizuri, kama inavyoonekana katika alama ya BLEU ya tathmini ya 6.7604 na alama ya BLEU ya utabiri ya 6.0101. Alama hizi zinaonyesha uwezo wa mfano kuzalisha tafsiri.

Matokeo yetu yanaonyesha kwamba faida kubwa ya utendaji inaweza kupatikana kwa kupanua dataset kati ya 5,000 na 15,000 sentensi sambamba. Utafiti wa baadaye utachunguza uwezekano wa mifano mingine iliyoandaliwa kwa ajili ya lugha ya Tangle, kutumia kujifunza katika muktadha na Generative AI, na pia kuchunguza ujumuishaji wa mbinu za kubadili uwanja ili kuboresha zaidi usahihi wa tafsiri.

Hatimaye, utafiti huu unalenga kuwapa nguvu jamii nzima inayozungumza lugha ya Tangle kwa kutoa ufikiaji wa zana za tafsiri ya mashine ambazo ni sahihi na zinazingatia utamaduni. Pia inaonyesha uwezekano wa kuifanya lugha yoyote ya Kiafrika kuwa ya kidijiti, bila kujali idadi ya wasemaji wake. Kazi hii ni hatua muhimu kuelekea kuendeleza uelewa wa kati ya tamaduni na kueneza utofauti wa lugha, ikichangia katika jamii ya kimataifa ambayo ni ya kujumuisha na yenye muunganisho zaidi.

## 6 SHUKRANI

Pongezi ya pekee inamwendea Data Science Nigeria (DSN) kwa jitihada zao zenye nguvu za kukuza vipawa vya AI milioni 1 katika Naijeria, kwa njia ya moja kwa moja au isiyo ya moja kwa moja zikiathiri jumuiya za Tangale kufikia mwaka 2020. Utekelezaji wa mafanikio wa DSN wa uvamizi wa kila mwaka wa AI katika Billiri na Kaltungo unaashiria dhamira yao, pamoja na msaada wao muhimu kwa watu ambao wanaendelea kuboresha ujuzi wao wa AI. Tunashukuru mwalimu mkuu na mpangaji wetu, Dkt. Olubayo Adekanmi, kwa jukumu lake muhimu katika kufanya yote hayo yawezekane. Pia tunashukuru Bi Toyin Adekanmi kwa msaada wake wa ubunifu katika eneo la ustawi wa wafanyakazi, ambao ulikuwa muhimu katika kukabiliana na changamoto kubwa. Pia tungependa kuwashukuru timu ya Utafiti na Ubunifu wa DSN, inayoongozwa na Bw. Anthony Soronnadi, ambayo iliongoza na kuwapa moyo katika kupata makala hii ikubaliwa kwa mkutano wa AfricaNLP katika mkutano wa ICLR.

Pia tungependa kuonyesha shukrani zetu za kina kwa Dk David I. Adelani kwa mwongozo wake wa thamani na msaada wake usiochoka katika mradi huu wote. Utaalamu wa Dkt. Adelani, ushauri wake, na msimbo asilia kutoka makala yake ya utafiti "A few thousand translations go a long way!" yamechangia mafanikio ya utafiti wetu tangu kuanzishwa kwake hadi kukamilika kwake, kujitolea kwake katika kuendeleza uga wa tafsiri ya mashine na dhamira yake ya kufunza na kushauri kizazi kijacho cha watafiti kumekuwa msukumo kwetu, na maarifa yake na michango yake imeboresha sana kazi yetu na kusaidia kufikia matokeo yetu.

Twatoa shukrani zetu za kina kirefu kwa watafsiri wenye kuthaminiwa ambao wakfu wao na ustadi wao umekuwa muhimu kwa mafanikio ya utafiti huo. Kupitia kazi yao ya makini, hawajawasilisha tu maneno na sentensi bali pia wamehifadhi kiini na utajiri wa kitamaduni cha lugha ya Tangle. Majina yao yataandikwa milele katika kumbukumbu za mradi huu kama ushuhuda wa kujitolea kwao kwa utofauti wa lugha na uelewa wa utamaduni. Mchango wao umesaidia siyo tu maendeleo ya tafsiri ya mashine, bali pia umewawezesha jamii inayozungumza lugha ya Tangle kwa kutoa ufikiaji wa habari na mawazo katika lugha yao ya kwanza. Wao ni waliotajwa hapa chini:

(a) Prof. Nebath Tanglang

(b) Dr. Malata A. Zakayo

(c) Mr. Sokomi Sariel Ankruma

(d) Mr. Ankale Yelyel Tiling

(e) Mr. Jibrin Dawa Butak

(f) Rev. Barnabas Kano

(g) Mr. Yusuf Ahmed Danhausa

(h) Mr. Obed Tarkie K.

(i) Mrs. Briska Keftin Amuga

(j) Mrs. Nita Priscilla Bello

(k) Revd Inspector Ankayo Iliyasu John

(l) Mr. Danladi London

(m) Mr. Emmanuel Umaru

(n) Mr. Mallum Amos

(o) Mr. Kela Andrew Mela

(p) Mr. Stephen Laiko

(q) Mr. Naaman Lamela

(r) Mr. Abdullahi Fredrick

(s) Mr. Dulyamba Bagauda Alkeria

(t) Mrs. Esther Durami

(u) Mrs. Briska Bulus

(v) Zaphaniah Buba

(w) Mrs. Betty Elisabeth Bako

(x) Mr. Isa Ezra Yunusa

(y) Mrs. Angela Butack

Tunaheshimu jukumu lao la thamani kubwa katika juhudi hizi, na tunatoa shukrani zetu za dhati kwa msaada wao usioyumba na mchango wao mkubwa. Kazi yao ni kielelezo cha ubora na chanzo cha kiburi kwa jamii ya Tangle na wale wote wanaothamini uhifadhi wa lugha na utamaduni.

Watu kadhaa wanastahili kutambuliwa maalum kwa michango yao ya kipekee kwa ajili ya mafanikio ya mradi huu. Zana za msingi za Bi Asabe Mwalin Bulack zilikuwa muhimu katika kuweka msingi ambupo bila yake mradi huu haukuwezekana. Mwongozo na uongozi wa Profesa Nebath Tanglang katika nyanja kadhaa ulikuwa wa thamani isiyokadirika. Uzoefu wake, ikiwa ni pamoja na kushirikiana na wazee watatu wenye uzoefu kutoka jamii ya Tangle ambao hapo awali walitafsiri Biblia ya Tangle, yaani Bw. Ankale Yelyel Tiling, Bw. Jibrin Dawa Butak, na Mchungaji Barnabas Kano, pamoja na msaada wa taasisi ya ACETEL, ulichangia sana katika mafanikio ya mradi. Jukumu la Dk Malata Andrew Zakayo kama Mwanaisimu Mkuu lilikuwa muhimu. Ushauri wake, ukaguzi wa lugha, na uzoefu wake kutoka kuandika pamoja Kamusi ya Po Tangle - Kiingereza na Orthography ya Po Tangle ulikuwa na thamani kubwa. Mchango wa Bwana Sokomi Sariel umekuwa mkubwa sana, hasa katika kutoa tafsiri za hali ya juu na masomo ya thamani kwa timu nzima. Uwezo wake wa kuvutia na kutumia timu yenye ubora wa juu tangu mwanzo wa mradi ulikuwa pia wa kushangaza. Jitihada zisizozidi za Dk Amina Sambo zilikuwa muhimu kwa mafanikio ya jumla ya mradi, michango yake yenye thamani haiwezi kupimwa na inathaminiwa kwa kiasi kikubwa. Bila kusahau Mhe. Yusuf Ahmed Danhausa ambaye daima amekuwapo na utaalamu wa lugha ambao umechangia katika kutengeneza kazi na Mhe. Emmanuel Okose ambaye alicheza jukumu muhimu kila siku kwa njia ya kuhamasisha, ushauri wa kitaalamu na maelekezo miongoni mwa mambo mengine.

Hatimaye, tungependa kuwashukuru wanachama wa jamii Tangle ambaye kwa ukarimu alitoa muda wao, uzoefu, na msaada kwa mradi huu. Ushirikiano wao na uaminifu wao ni muhimu sana katika kila hatua ya juhudi hizi za utafiti. Tunawashukuru hasa wale waliochangia kabla ya mradi, wakati wa mradi, na hasa wale waliojitolea kupanua seti ya data kutoka sentensi 1150 hadi kati ya sentensi 5000 na 15000 bora zinazolingana ili kutoa korasi ya kutosha kwa tafsiri kamili ya mashine na seti za data kwa kazi nyingine za uchakataji wa lugha asilia. Hii ni kwa sababu MT inafanikiwa kwa ushiriki wa moja kwa moja wa jamii, ikiwa ni pamoja na wasemaji wa asili ya Tangle, ambao wana jukumu muhimu katika kuhifadhi na kuongeza thamani ya lugha ya Tangle.

Ingawa orodha ni ndefu, tunataka kuonyesha shukrani zetu kwa watu wote, ikiwa ni pamoja na siyo tu: Asabe Mwalin Bulack, Pheetami Alexandra, Bilyminu Babadidi, Rambi Ayala, Danlami Arabs Rukuijei, Stephen Garba Chikasoro, Yusufu Maimuruchi, Abner Ibrahim Longi, Shedrack Napoleon Abimaje, David Mele Ankama, Esther Wada, Musa Dawa, Gaius George, Bedan Kwaras, Rita Begel, Ann George, Sambo Raymond, Joel James Radakson, Gabrial George, Mahmood Mustapha, Jerry Charles, Mohammed Mustapha, Maikwada Maikenti, Mark Dawa, Iliya Charles Adamu, John Jack, Ibrahim Babaji Babadidi, Liatu Caleb Kapau, Emmanuel Ehud, Isaiah Yusuf, Ezekiel Bako, Yusuf Babadidi, Ayuba Maikaho, Kabati Ankale, Zainab Sabo Mustapha, Andrew Balarabe Barnabas, Emmanuel Maisamari, Ibrahim Pane, Alfred John, Lilian Moses Ngbale, Theresa Tibangs Sani, Suleiman Silas, Peter Tibangs, Daniel Yakubu Molmela, Timza Dantata, Benjamin Dangoma, Isaac Abraham, Mwalin Abdu Buba, Emmanuel Ibrahim, Naomi Ibrahim, Edna Danladi Natti, Musa Ankama, Tafida Sabulu, Paul Yarida, Mela Richard Wada, Molta Ibrahim Lakajang, Molmela John Panguru, Musa Kwangs, Ruben Nahaya, Tinah Shehu, Bore Baras, Hassan Hussaini, Joseph Miller, Alice Stephen Bulack, Mikah Ruben, Mela Ankale, Mela Maddo, Ibrahim Dauda Karau, Abubaker Jimeta, Samuel Pane, Samuel Silas, Yakong Madugu, Kabrang Nayako, Timodok Ankale, AbdulRasheed Abdulaziz, Khamis Adamu, Sadiq Ibrahim Mailafiya, Lydia Maddo, Ishaku David Dantata, Serah Stephen, Umbi Henry Wada, Umar Ibrahim Dikko, Vicky Solomon, Yilla Maddo, Shuaibu Jimeta, Wada D Wada, Samuel Peter, Lydia Kure, Gabrial Mabudi, Caleb Abigail Kapau, Ankale Manzo Memucan, Yohanna Angela Butack, Luka Elkana, Solomon Simon, Joram Jonathan, Ezra Madaki, Yila John Tadi, Yakubu James, Samaila Stephen, Dora Nebath, Susanna Stephen, Joshua Ankama, na wanachama 300 kutoka kwenye kikundi cha whatsApp.

Kwa njia moja au nyingine, na tofauti katika uwezo, kila mmoja wa watu hawa ameshiriki au anashiriki jukumu muhimu katika kuendeleza uelewa wetu na kuthamini lugha ya Tangle na michango yake. Tunashukuru sana kwa msaada wao na kujivunia kutambua michango yao ya thamani.

Shukrani za pekee kwa Google Afrika kwa kutoa msaada wa kusafiri kwenda kushiriki katika mkutano wa ICLR na warsha ya AfricaNLP 2024. Ufadhili huu sio tu unawezesha kuhudhuria tukio hili la kifahari lakini pia unaonyesha azma ya Google ya kusaidia maendeleo ya utafiti wa AI barani Afrika. Hii fursa ni kweli kuheshimiwa na kuthaminiwa.

Asante

## MAREJEO

David Ifeoluwa Adelani, Jesujoba Oluwadara Alabi, Angela Fan, Julia Kreutzer, Xiaoyu Shen, Machel Reid, Dana Ruiter, Dietrich Klakow, Peter Nabende, Ernie Chang, et al. A few thousand translations go a long way! leveraging pre-trained models for african news translation. arXiv preprint arXiv:2205.02022, 2022.

Benjamin Akera, Jonathan Mukiibi, Lydia Sanyu Naggayi, Claire Babirye, Isaac Owomugisha, Solomon Nsumba, Joyce Nakatumba-Nabende, Engineer Bainomugisha, Ernest Mwebaze, and John Quinn. Machine translation for african languages: Community creation of datasets and models in uganda. 2022.

Moussa Koulako Bala Doumbouya, Baba Mamadi Diané, Solo Farabado Cissé, Djibrila Diané, Abdoulaye Sow, Séré Moussa Doumbouya, Daouda Bangoura, Fodé Moriba Bayo, Ibrahima Sory Condé, Kalo Mory Diané, et al. Machine translation for nko: Tools, corpora and baseline results. arXiv preprint arXiv:2310.15612, 2023.

Ethnologue. Languages of the world. https://www.ethnologue.com/, a. Accessed on April 8, 2024.

Ethnologue. Tangale: A language of nigeria. https://www.ethnologue.com/language/tan, b. Accessed on April 8, 2024.

Ignatius Ezeani, Paul Rayson, Ikechukwu Onyenwe, Chinedu Uchechukwu, and Mark Hepple. Igbo-english machine translation: An evaluation benchmark. arXiv preprint arXiv:2004.00648, 2020.

Wilhelmina Nekoto, Vukosi Marivate, Tshinondiwa Matsila, Timi Fasubaa, Tajudeen Kolawole, Taiwo Fagbohungbe, Solomon Oluwole Akinola, Shamsuddeen Hassan Muhammad, Salomon Kabongo, Salomey Osei, et al. Participatory research for low-resourced machine translation: A case study in african languages. arXiv preprint arXiv:2010.02353, 2020.

Wilhelmina Nekoto, Julia Kreutzer, Jenalea Rajab, Millicent Ochieng, and Jade Abbott. Participatory translations of oshiwambo: Towards sustainable culture preservation with language technology. In 3rd Workshop on African Natural Language Processing, 2022.

Ebelechukwu Nwafor and Anietie Andy. A survey of machine translation tasks on nigerian languages. In Proceedings of the Thirteenth Language Resources and Evaluation Conference, pp. 6480–6486, 2022.

Kelechi Ogueji and Orevaoghene Ahia. Pidginunmt: Unsupervised neural machine translation from west african pidgin to english. arXiv preprint arXiv:1912.03444, 2019.

Iroro Orife. Towards neural machine translation for edoid languages. arXiv preprint arXiv:2003.10704, 2020.

Iroro Orife, Julia Kreutzer, Blessing Sibanda, Daniel Whitenack, Kathleen Siminyu, Laura Martinus, Jamiil Toure Ali, Jade Abbott, Vukosi Marivate, Salomon Kabongo, et al. Masakhane–machine translation for africa. arXiv preprint arXiv:2003.11529, 2020.

Machel Reid, Junjie Hu, Graham Neubig, and Yutaka Matsuo. Afromt: Pretraining strategies and reproducible benchmarks for translation of 8 african languages. arXiv preprint arXiv:2109.04715, 2021.

Nerus Yerima Tadi and Malata Andrew Zakayo. Po tangle - english dictionary and vocabulary. Po-Tangle Committee, 2008a.

Nerus Yerima Tadi and Malata Andrew Zakayo. Po tangle orthography. Nigerian Educational Research and Development Council, 2008b.

Allahsera Auguste Tapo, Bakary Coulibaly, Sébastien Diarra, Christopher Homan, Julia Kreutzer, Sarah Luger, Arthur Nagashima, Marcos Zampieri, and Michael Leventhal. Neural machine translation for extremely low-resource african languages: A case study on bambara. arXiv preprint arXiv:2011.05284, 2020.

Pavanpankaj Vegi, J Sivabhavani, Biswajit Paul, KR Prasanna, and Chitra Viswanathan. Anvita-african: A multilingual neural machine translation system for african languages. In Proceedings of the Seventh Conference on Machine Translation (WMT), pp. 1090–1097, 2022.
