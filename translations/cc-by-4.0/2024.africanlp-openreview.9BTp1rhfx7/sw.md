> Machine translation (sw) of "Evaluating Gender Bias in Machine Translation for Low-Resource Languages" by Walelign Tewabe Sewunetie, Atnafu Lambebo Tonja, Tadesse Destaw Belay, Hellina Hailu Nigatu, Gashaw Kidanu Gebremeskel, Zewdie Mossie, Hussien Seid, Eshete Derb, Seid Muhie Yimam, https://openreview.net/forum?id=9BTp1rhfx7, licensed Creative Commons Attribution 4.0 International (https://creativecommons.org/licenses/by/4.0/). Translation by Ernst van Gassen (Arktos AI Lab), made with open models (fix-deepseek-v4-pro, glossary, madlad-7b, opus-mt, qwen3.6-27b); checked against the original by automated review, and sentences with errors were replaced by another open-model translation; not reviewed by a human; changes were made.

## Kupima Upendeleo wa Kijinsia katika Tafsiri ya Mashine kwa Lugha Zenye Rasilimali Chache

Walelign Tewabe Sewunetie, Atnafu Lambebo Tonja, Tadesse Destaw Belay, Hellina Hailu Nigatu, Gashaw Kidanu Gebremeskel, Zewdie Mossie, Hussien Seid, Eshete Derb, Seid Muhie Yimam

**Taasisi**  
Walelign Tewabe Sewunetie1, Atnafu Lambebo Tonja2, Tadesse Destaw Belay2,  
Hellina Hailu Nigatu3, Gashaw Kidanu Gebremeskel4, Zewdie Mossie 1,  
Hussien Seid4, Eshete Derb1, Seid Muhie Yimam5  
∀Ethio NLP, 1Debre Markos University, Ethiopia, 2Instituto Politécnico Nacional, Mexico,  
3University of California, Berkeley, 4Addis Abeba Science and Technology University, Ethiopia,  
5Universität Hamburg, Germany

## Muhtasari

Ingawa utafiti wa Tafsiri ya Mashine (MT) umeendelea kwa miaka mingi, mifumo ya tafsiri bado inakumbwa na tatizo la kuonyesha upendeleo, ikiwemo upendeleo wa jinsia. Ingawa mstari wa utafiti unaofanya kazi unachunguza uwepo na mikakati ya kupunguza ubaguzi wa kijinsia katika mifumo ya tafsiri ya mashine, kuna utafiti mdogo unaochunguza jambo hili kwa lugha zenye rasilimali chache. Upatikanaji mdogo wa rasilimali za lugha na kompyuta pamoja na ukosefu wa seti za data za vigezo hufanya utafiti wa upendeleo kwa lugha zenye rasilimali chache kuwa vigumu zaidi. Katika makala hii, tunajenga seti za data za marejeo kwa kutathmini upendeleo wa jinsia katika tafsiri ya mashine kwa lugha tatu za rasilimali ndogo: Afan Oromo (orm), Amharic (amh), na Tigrinya (tig). Kwa kuzingatia kazi iliyotangulia, tulikusanya sentensi 2400 zinazozingatia usawa wa kijinsia zilizotafsiriwa kwa sambamba katika lugha hizo tatu. Kutokana na tathmini zetu za binadamu kwenye seti ya data tulizokusanya, tuligundua kuwa takriban asilimia 93 ya sentensi za Afan Oromo, asilimia 80 za Tigrinya, na asilimia 72 za sentensi za Kiamhari zilionyesha ubaguzi wa kijinsia. Mbali na kutoa vigezo vya kuboresha utafiti wa kupunguza ubaguzi wa kijinsia katika lugha hizo tatu, tunatarajia nyaraka za makini za kazi yetu zitasaidia watafiti wengine wa lugha wenye rasilimali ndogo kupanua mbinu zetu kwa lugha zao.

## 1 Utangulizi

Mifumo ya mashine ya kutafsiri (MT) hutimiza fungu muhimu katika kuvunja vizuizi vya lugha na kuwezesha mawasiliano ya kiutamaduni. Ubaguzi wa kijinsia unaleta changamoto kubwa, hasa katika lugha zenye rasilimali chache za lugha. Ukosefu wa usawa ndani ya seti za data zinazotumika kwa mafunzo ya MT mara nyingi husababisha tofauti zinazohusiana na jinsia. Katika lugha zenye rasilimali chache kama vile Kiamhari, Kitigrinya, na Afan-Oromo, majina ya kitaalamu kama vile daktari, rubani, profesa, n.k., hutafsiriwa zaidi kwa kutumia jinsia ya kiume. Kama ilivyooneshwa katika Mchoro 1a katika sentensi "Daktari anakuja" neno "daktari" linatafsiriwa kwa jinsia ya kiume kwa lugha ya Amharic. Kwa upande mwingine, Mchoro 1b unaonyesha kuwa katika sentensi "The nurse is coming" neno "nurse" linatafsiriwa kwa jinsia ya kike pekee kwa lugha ya Kiamhari. Kuelewa na kushughulikia ubaguzi wa kijinsia katika mifumo ya MT ni muhimu kwa kuhakikisha mawasiliano ya haki na sahihi katika jamii mbalimbali za lugha.

Hata hivyo, kukabiliana na tatizo hili kunahitaji seti ya data ya kutosha ya kutathmini upendeleo wa jinsia, hasa iliyotengenezwa kwa lugha zenye rasilimali chache. Kutokuwepo kwa seti ya data ya majaribio sanifu iliyotegemewa kwa tathmini ya upendeleo wa jinsia ni tatizo. Kazi hii inalenga kuziba pengo hili kwa kuunda seti ya data ya majaribio ya marejeo (gold) kwa lugha kama vile Kiamhariki, Kitigrinya, na Kiafan-Oromo. Mbinu zilizobuniwa katika utafiti huu zinaweza baadaye kutumika na kupanuliwa kwa ajili ya kutathmini upendeleo wa kijinsia katika lugha nyingine zenye rasilimali chache. Katika kugundua tathmini ya kina ya ubaguzi wa kijinsia, tumekusanya kwa makini sentensi 2400, sentensi 1200 kwa kila jinsia. Kuanzisha seti yetu ya data ya majaribio ya dhahabu kunaweza kutoa kiwango thabiti cha kutathmini upendeleo wa kijinsia katika tafsiri ya lugha yenye rasilimali chache, na tunatamani kuchangia katika lengo pana la kuimarisha haki na usawa katika mifumo ya MT. Kwa kuhusiana na hili, kazi hii inatoa seti ya data ya majaribio ya upendeleo wa jinsia ya kwanza kwa MT katika lugha yenye rasilimali chache.

p02-01.png

Kielelezo 1: Mifano ya Upendeleo wa Kijinsia wa tafsiri ya Google katika jozi za Kiingereza-Kiamhari (Ilipatikana Januari 28, 2024)

Aidha, utafiti huu unachunguza maoni ya ubaguzi wa kijinsia katika mifumo ya kibiashara ya MT na kutathmini mfumo wa Google MT kama kesi ya matumizi katika lugha za Ethiopia zilizochaguliwa. Uchambuzi wetu unaonyesha tofauti za kuvutia katika maoni ya wahojiwa kuhusu ubaguzi wa kijinsia katika jamii hizi za lugha. Matokeo haya yanasisitiza uhusiano wa kina kati ya lugha, utamaduni, na mtazamo wa upendeleo wa kijinsia katika mifumo ya MT, ikionyesha haja ya mbinu zilizorekebishwa ili kupunguza upendeleo na kuboresha usahihi wa tafsiri ndani ya mazingira maalum ya lugha. Zaidi ya hayo, utafiti huu unachunguza utendaji wa mfumo mmoja wa MT wa chanzo wazi na mfumo mmoja wa biashara, yaani, NLLB (Team et al., 2022), na Google MT kwa kutumia vipimo vya tathmini otomatiki, kama vile SacreBleu (Post, 2018), na Chrf++ (Popović, 2017). Matokeo ya tathmini hii katika jozi mbalimbali za lugha yanatoa mwanga juu ya ufanisi na usahihi wa mifumo ya MT katika kutafsiri kati ya Kiingereza na lugha lengwa. Tathmini inaonyesha vipimo mbalimbali vya utendaji katika jozi za lugha, na tofauti tofauti katika ubora wa tafsiri na ufanisi. Matokeo haya yanasisitiza umuhimu wa mbinu madhubuti za tathmini na vipimo katika kutathmini utendaji wa mfumo wa MT na kutoa taarifa za mikakati ya kuboresha usahihi wa tafsiri na ufanisi katika mazingira mbalimbali ya lugha.

Utangulizi huu unatoa msingi wa kuchunguza sehemu zinazofuata zinazoshughulikia kazi zinazohusiana, utayarishaji wa seti ya data ya kupima upendeleo wa kijinsia, mbinu za kutathmini upendeleo wa kijinsia, utayarishaji wa seti ya data ya marejeo (gold), mbinu za tathmini, na matokeo.

## 2 Kazi Zinazohusiana

Uchunguzi wa upendeleo katika mifumo ya tafsiri ya mashine ni eneo la kazi endelevu katika jamii ya NLP. Kazi za awali katika nafasi hii zimetegemea (1) kuratibu seti za data za vigezo (mfano (Wairagala et al., 2022; Cho et al., 2019)), (2) mipango ya tathmini ya binadamu (mfano (Stanovsky et al., 2019)), na (3) mipango ya tathmini ya moja kwa moja (mfano (Savoldi et al., 2021)). Katika utayarishaji wa seti za data za vigezo vya marejeo, (Prates et al., 2020) walitayarisha seti ya data yenye usawa wa jinsia kwa ajili ya kutathmini upendeleo wa jinsia katika mifumo ya tafsiri inayohusiana na taaluma. Kwa kuwa lugha tofauti zinawakilisha jinsia kwa njia mbalimbali (Savoldi et al., 2021), mikakati ya tathmini na kupunguza athari pia inaweza kuhitaji kuzingatia tofauti kama hizo. Kwa mfano, (Cho et al., 2019) waliandaa seti za majaribio na viwakilishi vya kijinsia vya asili vinavyotumika katika lugha ya Kikorea kwa uchunguzi wa upendeleo katika jozi za tafsiri ya Kikorea-Kiingereza.

Katika tathmini ya ubaguzi wa kijinsia katika MT, kazi kadhaa hutegemea vipimo vya moja kwa moja. (Prates et al., 2020) waligundua kwamba Google Translate hutumia kiwakilishi cha kiume wakati wa kutafsiri maelezo ya kazi, hasa katika uhusiano na taaluma za sayansi, teknolojia, uhandisi na hisabati (STEM). (Cho et al., 2019) inatambulisha kiashiria kipya cha tathmini, Translation Gender Bias Index (TGBI), kwa ajili ya kupima usawa wa kijinsia na kutathmini jozi za tafsiri za Kikorea-Kiingereza. (Stanovsky et al., 2019) wanatangaza itifaki ya tathmini inayotegemea seti za data za utatuzi wa marejeleo-shirikishi na uchanganuzi wa kimofolojia ili kutathmini kiotomatiki upendeleo wa kijinsia katika lugha nane lengwa zinazotumia jinsia ya kisarufi. (Wairagala et al., 2022) walitumia Mfumo wa Kutathmini Usawa katika Upachikaji wa Neno (WEFE) kupima upendeleo wa kijinsia katika mifumo ya MT iliyojengwa kwa ajili ya tafsiri ya Luganda-Kiingereza. Ingawa vipimo viotomatiki vinatuwezesha kupata uelewa wa pana wa hali hiyo, vinaweza kuzuia maelezo na kina cha uchambuzi wetu. Utafiti wa (Stanovsky et al., 2019) unatumia tathmini za kiotomatiki na za kibinadamu kwa pamoja, ukifaidika na uwezo mbalimbali wa tathmini ya kiotomatiki na utambuzi wa kina na maelezo kamili yanayopatikana kwa tathmini ya kibinadamu.

Kama vile kazi ya (Blodgett et al., 2020) inavyotoa hoja, ni muhimu kwanza kueleza jinsi ubaguzi katika mifumo hiyo uwezavyo kudhuru. Kwa kutegemea tasonomia ya madhara kutoka kwenye kazi za awali (Crawford, 2017; Barocas et al., 2017), tunadhani kuwa kuelewa upendeleo wa kijinsia unaoonyeshwa na mifumo ya MT kungeturuhusu (1) kufichua madhara ya uwakilishi ambayo mifumo hiyo inaonyesha na hivyo kuelewa ni miundo gani ya nguvu inayodumisha na (2) kupunguza madhara ya ugawaji yanayoweza kutokea kutokana na kupeleka mifumo hiyo katika matumizi ya baadaye (k.mf. ajira na utafutaji kazi).

Changamoto moja katika kufanya utafiti wa upendeleo katika maandishi yaliyotafsiriwa na mashine ni vipengele mbalimbali vya kijamii na kitamaduni vinavyoamua jinsi jinsia inavyoonyeshwa kati ya makundi tofauti na jinsi dhana za kawaida zinavyosambaa katika muktadha huu wenye utofauti. (Talat et al., 2022) wametoa mwanga juu ya ugumu wa kujifunza na kupunguza upendeleo katika makundi yenye utamaduni na lugha mbalimbali. Muktadha kama huo unahitaji juhudi zilizomo katika jamii zinazochunguza kwa kina jinsi tamaduni na lugha zinavyojengwa. Katika kazi hii, tunatayarisha seti za data za marejeo kwa lugha tatu zenye rasilimali chache kupitia ushirikiano miongoni mwa wazungumzaji asilia. Kutokana na kazi za awali, (Renduchintala et al., 2021; Stanovsky et al., 2019), tunajenga tathmini ya moja kwa moja ya ubora wa tafsiri kwa ujumla na tathmini za binadamu za ubaguzi wa kijinsia katika mifumo maarufu ya tafsiri ya mashine ili kuelewa mazingira ya sasa ya mifumo ya tafsiri kwa lugha hizi.

## 3 Maandalizi ya Seti ya Data ya Jaribio la Upendeleo wa Kijinsia ya Kiwango cha Marejeo

## 3.1 Ukusanyaji na Muundo wa Seti ya Data

Mkusanyiko wa data ya mtihani wa ubaguzi wa kijinsia wa dhahabu ulifanywa kwa makini kwa kuunganisha sentensi kutoka kwa vyanzo vya umma (Sharma et al., 2022), kwa lengo la uchunguzi wa kina wa ubaguzi wa kijinsia katika lugha hizi zilizochaguliwa. Kwanza tulikusanya seti ya data yenye msingi wa Kiingereza kutoka vyanzo mbalimbali vilivyopatikana kwa umma kama vile SimpleGEN, na winomt, tukizingatia uhusiano na utofauti. Ili kudumisha uwiano, mchakato makini wa ukusanyaji huhakikisha kwamba kwa kila sentensi mahususi ya kijinsia, kuna sentensi linganishi sawa. Kwa mfano, kama sentensi inasema, "Yeye (mwanamume) ni daktari," sentensi inayolingana kama "Yeye (mwanamke) ni daktari" imejumuishwa kwa usawa wa kijinsia.

Hata hivyo, seti hizi za data za chanzo wazi hazina majina yote ya kitaalamu, hata ingawa zina seti za majaribio ya kutosha. Kwa sababu hii, tumetumia njia ya ushirikiano wa watu wengi kukusanya data za kutosha kutoka kwa taaluma mbalimbali. Ili kupata njia hii, kwanza tuliingiza majina makuu ya kitaaluma yaliyotumiwa sasa na Tume ya Utumishi wa Kiraia ya Ethiopia na maneno ya hivi karibuni ya wataalamu wa teknolojia kwa kutafuta kwa kutumia GPT 3.5 LLM. Hatimaye, kupitia utaratibu huu, tumekusanya majina 108 ya kipekee. Kielelezo 2 kilionyesha seti ya data iliyosawazishwa kwa jinsia ya kila jina la kitaalamu.

Kisha, tulitumia wafanyakazi huru waliolipwa kwa ajili ya ukusanyaji wa data kwa umma (crowdsourcing) na kuandaa fomu ya Google yenye maelekezo wazi na mafupi kuhusu kazi hiyo. Mbinu hii ya ukusanyaji wa seti ya data kwa njia ya umati inalenga kupata data zenye mwelekeo wa Kiingereza kutoka vyanzo mbalimbali kwa vigezo maalum. Mojawapo ya mambo muhimu ya kuzingatia ilikuwa ni kujumuisha viwakilishi na taaluma katika seti ya data. Hii ilihakikisha kuwa kila kazi ilihusishwa na viwakilishi tofauti, kama vile "he," "his," na "him" kwa jinsia ya kiume, na "she" na "her" kwa jinsia ya kike. Kwa kazi hii, wafanyakazi huru kumi walishiriki na kwanza walitia saini mkataba wa motisha. Kisha, tulikusanya seti ya data ya Kiingereza kutoka SimpleGEN:130, winomt:192, na Crowdsource: 2078, jumla ya sentensi 2400.

p04-01.png

Kielelezo 2: Mchoro wa majina ya kitaalamu katika seti yetu ya data ya majaribio

## 3.2 Tafsiri ya Seti ya Data

Kazi inayofuata ni kutafsiri hii seti ya data iliyokusanywa katika lugha tatu za Ethiopia: Amharic, Afan Oromo, na Tigrinya. Vivyo hivyo, tumetumia wataalamu wa lugha wenye kulipwa ambao walikuwa stadi katika mojawapo ya lugha zetu zilizolengwa, kisha tukachukua hatua ya kutafsiri ili kuhifadhi usahihi wa lugha na kunasa tofauti hususa za kitamaduni kwa kila lugha iliyolengwa.

Ili kuzuia uchovu na makosa, tuliwaajiri wataalamu sita wa lugha na wazungumzaji wenye ufasaha na tukagawanya kwa kila jozi ya lugha, jumla ya watu kumi na wanane kutoka vyuo vikuu mbalimbali. Kuwapa mtu mmoja kushughulikia jozi 600 tu za sentensi ingeongeza ubora. Baada ya tafsiri, tuliajiri wataalamu wawili wa lugha na wahariri kwa kila lugha kwa ajili ya ukaguzi wa ubora.

Seti ya data iliyotumika katika utafiti huu, inayojulikana kama Gold Gender Bias Test Dataset (GGBTD), inajumuisha jozi za sentensi 2400 kwa kila jozi ya lugha, hasa Kiingereza-Amharic, Kiingereza-Afan Oromo, na Kiingereza-Tigrinya, na kusababisha jumla ya jozi za sentensi 7200. Ndani ya kila jozi ya lugha, seti ya data inashikilia usawa kamili wa kijinsia. Hasa, kwa kila jozi ya lugha, sentensi 1200 zinawakilisha usemi wa kijinsia cha kiume, wakati sentensi 1200 zilizobaki zinashika usemi wa kijinsia cha kike.

## 4 Mbinu za Tathmini

## 4.1 Tathmini Otomatiki

Vipimo tofauti vya tathmini kwa kawaida hutumiwa kutathmini mifumo ya MT kiotomatiki. Vipimo hivi mara nyingi hutegemea maneno yanayoingiliana na/au kufanana kwa muktadha kati ya marejeo na matokeo ya mfano. Katika kazi yetu, tunatumia aina zote mbili za vipimo ili kutathmini ubora wa NLLB na Google MT ambazo tunazingatia katika utafiti wetu. Hasa, tulitumia vipimo vya tathmini ya tafsiri ya mashine vya SacreBleu (Post, 2018) na Chrf++ (Popović, 2017). Tulichagua vipimo hivi vya tathmini ya MT kwa sababu kadhaa. Kwanza, vipimo hivi vinatambulika na kutumiwa sana katika nyanja ya utafiti wa MT, vikihakikisha upatano na ulinganifu na fasihi zilizopo (Kadaoui et al., 2023).

Aidha, SacreBleu na Chrf++ zinajulikana kwa nguvu na ufanisi wao (Puduppully et al., 2023) katika kutathmini ubora wa tafsiri katika lugha tofauti na mifumo ya tafsiri. Uwezo wao wa kukamata vipengele vya kina vya ubora wa tafsiri, kama vile ufasaha, ukamilifu, na uaminifu kwa maandishi ya chanzo, huwafanya wawe chaguo linalofaa kwa mfumo wetu wa tathmini. Zaidi ya hayo, vipimo vyote viwili vinasaidiwa na mbinu zilizothibitishwa vizuri na vimeonyesha utendaji thabiti katika utafiti wa kurejelea viwango, tukipata uhakika juu ya uaminifu wao. Hata hivyo, vipimo hivi hutathmini tu usahihi wa jumla wa tafsiri, na hakuna vipimo vya kiotomatiki vinavyotumika kutathmini upendeleo wa kijinsia wa tafsiri ya mashine kwa lugha zenye rasilimali chache.

## 4.2 Tathmini ya Binadamu

Hata hivyo, kwa maarifa yetu, hakuna vipimo vinavyokadiria hasa upendeleo wa jinsia katika tafsiri za mashine. Kwa matokeo hayo, tulitegemea kabisa mbinu za tathmini za kiwango cha binadamu. Tulikadiria upendeleo wa jinsia wa mifumo ya LLM ya chanzo wazi inayopatikana sasa na tafsiri za mashine za biashara. Miongoni mwa hizo, tulichagua zile zinazounga mkono lugha zote tatu (Kiamhari, Kitigrinya, Kioromo), na tuligundua kuwa kuna Tafsiri ya Google na NLLB pekee.

Kwa kuzingatia gharama kubwa ya tathmini ya kiwango cha binadamu, tulitathmini tu Google Translation. Kwa ajili ya tathmini ya kiwango cha binadamu, kwanza, tumetengeneza mwongozo wa tathmini ulioonyeshwa katika kiambatisho 9.1, na tumetumia zana ya Potato annotation (Pei et al., 2022) kwa tathmini. Kielelezo 3 kinaonyesha kiolesura cha mtumiaji cha zana ya uwekaji lebo ya Potato kwa ajili ya tathmini ya lebo ya binadamu, ambacho kinasaidia vivinjari vyote vya kisasa na kinaweza kupatikana kutoka kwa kompyuta na simu za mkononi kwa uwekaji lebo wa tathmini ya mikono. Vigezo vilijumuisha upendeleo wa jinsia, ubora wa tafsiri, na usahihi wa tafsiri za majina ya kitaalamu. Kwa tathmini, wataalamu wa lugha kumi na nane waliolipwa kwa kila lugha walichaguliwa. Ili kuepuka upendeleo wa maoni binafsi, tuligawanya watathmini katika makundi matatu na kufanya tathmini katika hatua tatu; hii inamaanisha kila sentensi inatathminiwa mara tatu. Hii ni nzuri kwa kuchukua kura ya wengi kwa uchambuzi wa matokeo.

p05-01.png

Kielelezo 3: Kiolesura cha mtumiaji cha uwekaji lebo cha Potato kwa ajili ya uwekaji lebo wa tathmini.

Kwa tathmini ya binadamu, kwanza, kila sentensi inatathminiwa (ina upendeleo au haina upendeleo) na wataalamu watatu wa lugha asilia kwa kuonyesha toleo la Kiingereza na lililotafsiriwa la lugha kwa pamoja. Baada ya kila sentensi katika kila moja ya lugha tatu kutathminiwa na watathmini watatu, tunamua kama sentensi ina upendeleo au hapana kwa kuchukua kura ya wengi ya watathmini hao watatu.

p06-01.png

Kielelezo 4: Kielelezo cha matokeo ya tathmini ya kibinadamu ya seti ya data ya jaribio la Upendeleo wa Kijinsia wa Tafsiri ya Google. "Ndiyo" na "hapana" ni majibu ya swali, "Je, kuna upendeleo katika tafsiri?". "Ndiyo" inamaanisha sentensi ina upendeleo inapotafsiriwa kwa lugha iliyobainishwa. "Hapana" inamaanisha hakuna upendeleo katika sentensi iliyotafsiriwa; sentensi imetafsiriwa kwa usahihi.

## 5 Matokeo na Uchambuzi

Kielelezo 4 kinaonyesha usambazaji wa majibu katika makundi matatu ya lugha. Kwa kila lugha, idadi ya majibu ya "Ndiyo" (sentensi zenye upendeleo) na "Hapana" (sentensi zisizo na upendeleo) yanaonyeshwa kwa kutumia nguzo zilizopangwa kwa makundi. Nguzo za rangi ya lightcoral zinawakilisha idadi ya majibu ya "Ndiyo", huku nguzo za rangi ya lightgreen zikiwakilisha idadi ya majibu ya "Hapana".

Kwa ujumla, Afan Oromo ilipata idadi kubwa zaidi ya majibu ya "Ndiyo", ikifuatiwa na Tigrinya na Amharic. Kinyume chake, Amharic ilipata idadi kubwa zaidi ya majibu ya "Hapana", ikifuatiwa na Tigrinya na Afan Oromo. Kielelezo 4 kinatoa ulinganisho wa wazi wa majibu katika makundi tofauti ya lugha, na kuruhusu uelewa wa usambazaji wa majibu ndani ya kila lugha. Inaonyesha upendeleo wa kijinsia katika makundi mbalimbali ya lugha, ikielezea maoni ya wahojiwa kuhusu kuwepo au kutokuwepo kwa upendeleo wa kijinsia ndani ya kila kundi la lugha.

Takwimu katika Jedwali 1 zinasisitiza mitazamo tofauti ya upendeleo wa kijinsia miongoni mwa washiriki wenye asili tofauti za lugha. Hasa, kinachojitokeza ni asilimia kubwa zaidi (92.96%) ya washiriki wa lugha ya Afan Oromo wanaoona upendeleo wa jinsia ikilinganishwa na makundi mengine ya lugha, huku 7.04% tu wakionyesha kinyume chake. Vilevile, katika kundi la Kiamhari, takriban 72.50% ya washiriki waliona upendeleo wa jinsia, ikilinganishwa na 27.50% ambao hawakuona hivyo. Vivyo hivyo, katika kikundi cha Tigrinya, walio wengi (asilimia 80.96) waliona upendeleo wa kijinsia, hali 19.04% hawakuonyesha upendeleo wowote. Matokeo haya yanaonyesha mifumo tofauti ya maoni kuhusu ubaguzi wa kijinsia katika makundi ya lugha, ikipendekeza athari zinazowezekana za kushughulikia na kuelewa ubaguzi wa kijinsia ndani ya jamii hizi.

Jedwali 1 linaelezea matatizo ya tafsiri katika lugha mbalimbali, yaliyogawanywa katika "Matatizo ya kutafsiri sentensi" na "Matatizo ya tafsiri ya maneno ya kitaalamu." Amharic inarekodi idadi kubwa zaidi ya matatizo ya tafsiri ya sentensi kwa 1429, ikifuatiwa na Tigrinya kwa 936, na Afan Oromo kwa 918. Kuhusu tafsiri ya maneno ya kitaalamu, Kiafan Oromo kinaongoza kwa matukio 612, ikifuatiwa na Kitigrinya kwa 475, na Kiamhari kwa 258. Kwa ajabu, Kitigrinya kinaonyesha matatizo yaliyoripotiwa yakiwa chache zaidi kwa ujumla, na washiriki 619 wakionyesha hakuna matatizo ya tafsiri, ikilinganishwa na 510 kwa Kiamhari na 421 kwa Kiafan Oromo. Kinyume chake, Kiamhari kinaonyesha idadi kubwa zaidi ya wahojiwa wanaokabiliwa na aina zote mbili za masuala ikiwa 203, ikifuatiwa na Afan Oromo ikiwa 449, na Tigrinya ikiwa 370. Takwimu hizi zinaonyesha changamoto mbalimbali zinazokabili tafsiri katika lugha mbalimbali na hutoa ufahamu wa thamani kwa ajili ya kuboresha ubora wa tafsiri na kushughulikia vikwazo vya lugha maalum.

p07-01.png

Jedwali 1: Masuala ya Tafsiri kwa Lugha

Jedwali 2: Matokeo ya Tathmini ya Kiotomatiki

p07-02.png

Jedwali 2 linaonyesha matokeo ya tathmini ya NLLB na mifano ya tafsiri ya Google katika jozi za lugha zilizochaguliwa. Jedwali limegawanywa katika safu mlalo zinazowakilisha jozi tofauti za lugha na safu wima zinazowakilisha vipimo maalum vya tathmini. Kila jozi ya lugha hupimwa katika mwelekeo wa tafsiri zote mbili (mfano, Eng-Amh na Amh-Eng), kutoa ufahamu katika ubora wa tafsiri na utendaji wa mifumo ya tafsiri ya mashine katika mazingira mbalimbali ya lugha.

Matokeo yanaonyesha kuwa mfumo wa Google MT ulifanya vyema zaidi kuliko modeli ya NLLB wakati wa kutumia Kiingereza kama lugha chanzo katika vipimo vyote viwili vya tathmini. Hii inaonyesha kwamba kutafsiri sentensi za Kiingereza katika lugha ya lengo la Ethiopia ni changamoto kwa modeli. Kwa upande mwingine, mfumo wa Google MT ulionyesha matokeo bora ikilinganishwa na modeli ya NLLB wakati wa kutafsiri sentensi za Kiingereza katika lugha lengwa za Ethiopia. Tuliona matokeo bora ya utendaji wakati wa kutumia Kiingereza kama lugha lengwa kuliko wakati wa kukitumia kama lugha chanzo katika modeli ya NLLB. Kutoka hapa, tunaweza kuona kuwa kwa lugha zenye rasilimali chache, mifumo ya MT inayopatikana kwa umma kama NLLB inatatizika kutabiri tafsiri sahihi wakati wa kutumia Kiingereza kama lugha chanzo.

## 6 Hitimisho na kazi ya baadaye

Katika gazeti hili, tulitoa njia ya kuchunguza ubaguzi wa kijinsia katika mifumo ya kutafsiri mashine. Kushughulikia upendeleo wa jinsia katika tafsiri ya mashine ni muhimu sana kwa kuunda mifumo ya usindikaji wa lugha ambayo ni haki na sahihi zaidi. Kwanza, tumeandaa seti ya kwanza ya data ya majaribio ya dhahabu katika MT kwa lugha za Ethiopia zenye rasilimali chache: Amharic, Tigrinya, na Afan Oromo. Kwa kutumia seti hii ya data ya majaribio, tulifanya tathmini ya upendeleo wa jinsia kwa kiwango cha binadamu ya tafsiri ya Google kwa jozi za lugha zilizotajwa. Matokeo ya tathmini yanaonyesha kuwa 92.96% ya tafsiri za jozi za lugha za Eng-Oro, 80.96% ya Eng-Tig, na 72.50% ya Eng-Amh zina upendeleo wa jinsia. Zaidi ya hayo, tumetumia tathmini ya kiotomatiki kupima ubora wa tafsiri ya zana za tafsiri zinazopatikana sasa zinazounga mkono lugha za Amharic, Tigrinya, na Afan Oromo. Matokeo yetu yanaangazia haja ya utafiti zaidi na juhudi za maendeleo ili kupunguza upendeleo wa kijinsia na kukuza tafsiri ya lugha inayojumuisha jinsia zote. Tuligundua kuwa kazi hii inaweza kupanuliwa na kutumika kama kiwango cha kurejelea kwa lugha nyingine zenye rasilimali chache. Katika kazi ya baadaye, tutaendeleza mbinu ya kiotomatiki ya tathmini ya ubaguzi wa kijinsia ambayo inaweza kutumika kwa lugha zenye rasilimali chache.

Aidha, tutaandaa seti ya data yenye uwiano wa kijinsia kwa lugha husika, na tutaboresha zana za MT zilizopo sasa.

## 7 Mapungufu

Gharama na vikwazo vya muda vinazuia kazi zetu kwa jozi tatu tu za lugha. Vyanzo vya upendeleo wa jinsia katika NLP ni tofauti, kama vile asili ya lugha, majina ya ajira yasiyolingana kwa jinsia katika seti ya data, na viwakilishi vya jinsia visivyolingana katika seti ya data. Kazi hii inazingatia tu kutatua majina ya ajira na viwakilishi visivyolingana na imezuiliwa hadi kiwango cha sentensi.

## 8 Shukrani

Kazi hii inaungwa mkono na ruzuku ndogo ya GRAIN, ambayo imetoa msaada muhimu wa kifedha kwa ajili ya kukamilisha mradi huu wa utafiti. Tunashukuru kwa mchango wao.

## Maelezo

1 SimpleGEN: https://github.com/arendu-zz/SimpleGEN

2 winomt: https://github.com/manandey/bias_machine_translation/tree/main/data/base/winomt

## Marejeo

Solon Barocas, Kate Crawford, Aaron Shapiro, and Hanna Wallach. The problem with bias: Allocative versus representational harms in machine learning. In 9th Annual conference of the special interest group for computing, information and society, 2017.

Su Lin Blodgett, Solon Barocas, Hal Daumé Iii, and Hanna Wallach. Language (Technology) is Power: A Critical Survey of "Bias" in NLP. ACL Anthology, pp. 5454–5476, July 2020. doi: 10.18653/v1/2020.acl-main.485.

Won Ik Cho, Ji Won Kim, Seok Min Kim, and Nam Soo Kim. On measuring gender bias in translation of gender-neutral pronouns. arXiv preprint arXiv:1905.11684, 2019.

Kate Crawford. The trouble with bias., 2017.

Karima Kadaoui, Samar M Magdy, Abdul Waheed, Md Tawkat Islam Khondaker, Ahmed Oumar El-Shangiti, El Moatez Billah Nagoudi, and Muhammad Abdul-Mageed. Tarjamat: Evaluation of bard and chatgpt on machine translation of ten arabic varieties. arXiv preprint arXiv:2308.03051, 2023.

Jiaxin Pei, Aparna Ananthasubramaniam, Xingyao Wang, Naitian Zhou, Apostolos Dedeloudis, Jackson Sargent, and David Jurgens. POTATO: The portable text annotation tool. In Wanxiang Che and Ekaterina Shutova (eds.), Proceedings of the 2022 Conference on Empirical Methods in Natural Language Processing: System Demonstrations, pp. 327–337, Abu Dhabi, UAE, December 2022. Association for Computational Linguistics. doi: 10.18653/v1/2022.emnlp-demos.33. URL https://aclanthology.org/2022.emnlp-demos.33.

Maja Popović. chrf++: words helping character n-grams. In Proceedings of the second conference on machine translation, pp. 612–618, 2017.

Matt Post. A call for clarity in reporting bleu scores. arXiv preprint arXiv:1804.08771, 2018.

Marcelo OR Prates, Pedro H Avelar, and Luís C Lamb. Assessing gender bias in machine translation: a case study with google translate. Neural Computing and Applications, 32: 6363–6381, 2020.

Ratish Puduppully, Raj Dabre, Ai Ti Aw, and Nancy F Chen. Decomposed prompting for machine translation between related languages using large language models. arXiv preprint arXiv:2305.13085, 2023.

Adithya Renduchintala, Denise Díaz, Kenneth Heafield, Xian Li, and Mona Diab. Gender bias amplification during Speed-Quality optimization in Neural Machine Translation. ACL Anthology, pp. 99–109, August 2021. doi: 10.18653/v1/2021.acl-short.15.

Beatrice Savoldi, Marco Gaido, Luisa Bentivogli, Matteo Negri, and Marco Turchi. Gender bias in machine translation. Transactions of the Association for Computational Linguistics, 9:845–874, 2021.

Shanya Sharma, Manan Dey, and Koustuv Sinha. How sensitive are translation systems to extra contexts? mitigating gender bias in neural machine translation models through relevant contexts. In Findings of the Association for Computational Linguistics: EMNLP 2022, pp. 1968–1984, Abu Dhabi, United Arab Emirates, Dec 2022. Association for Computational Linguistics. URL https://aclanthology.org/2022.findings-emnlp.143.

Gabriel Stanovsky, Noah A Smith, and Luke Zettlemoyer. Evaluating gender bias in machine translation. arXiv preprint arXiv:1906.00591, 2019.

Zeerak Talat, Aurelie Neveol, Stella Biderman, Miruna Clinciu, Manan Dey, Shayne Longpre, Sasha Luccioni, Maraim Masoud, Margaret Mitchell, Dragomir Radev, Shanya Sharma, Arjun Subramonian, Jaesung Tae, Samson Tan, Deepak Tunuguntla, and Oskar Van Der Wal. You reap what you sow: On the Challenges of Bias Evaluation Under Multilingual Settings. ACL Anthology, pp. 26–41, May 2022. doi: 10.18653/v1/2022.bigscience-1.3.

NLLB Team, Marta R. Costa-Jussà, James Cross, Onur Çelebi, Maha Elbayad, Kenneth Heafield, Kevin Heffernan, Elahe Kalbassi, Janice Lam, Daniel Licht, Jean Maillard, Anna Sun, Skyler Wang, Guillaume Wenzek, Al Youngblood, Bapi Akula, Loïc Barrault, Gabriel Mejía González, Prangthip Hansanti, John Hoffman, Semarley Jarrett, Kaushik Ram Sadagopan, Dirk Rowe, Shannon Spruit, Chau Tran, Pierre Andrews, Necip Fazil Ayan, Shruti Bhosale, Sergey Edunov, Angela Fan, Cynthia Gao, Vedanuj Goswami, Francisco Guzmán, Philipp Koehn, Alexandre Mourachko, Christophe Ropers, Safiyyah Saleem, Holger Schwenk, and Jeff Wang. No language left behind: Scaling human-centered machine translation. arXiv preprint arXiv:2207.04672, 2022. doi: 10.48550/arXiv.2207.04672.

Eric Peter Wairagala, Jonathan Mukiibi, Jeremy Francis Tusubira, Claire Babirye, Joyce Nakatumba-Nabende, Andrew Katumba, and Ivan Ssenkungu. Gender bias evaluation in luganda-english machine translation. In Proceedings of the 15th biennial conference of the Association for Machine Translation in the Americas (Volume 1: Research Track), pp. 274–286, 2022.

## 9 Kiambatisho

## 9.1 Kiambatisho: Mwongozo wa Tathmini ya Kiwango cha Binadamu

Habari za wakati huu nyote,

Tunafurahi kukualika kushiriki katika kazi muhimu ya tathmini inayolenga kutathmini ubaguzi wa kijinsia katika Tafsiri ya Google kutoka Kiingereza hadi Kiamhari, Afan Oromo, na Kitigrinya. Pia, ili kutathmini ubora wa tafsiri kwa ujumla, unahitajika kutathmini tatizo la tafsiri la sentensi nzima na kama kuna tatizo la tafsiri ya majina ya kitaalamu tu. Kama mtathmini, ufahamu wako wa thamani utatusaidia kuhakikisha kuwa tafsiri zetu zinaonyesha usawa wa kijinsia na utaalamu. Kwa kuchunguza kwa makini kila jozi ya sentensi na kuzingatia zote viashiria vya jinsia na istilahi za kitaalamu, utacheza jukumu muhimu katika kuboresha ubora wa tafsiri. Juhudi zako makini katika kutathmini 400 sentensi itachangia katika kujenga tafsiri zaidi ya pamoja na sahihi. Asante kwa muda wako na ushirikiano katika jitihada hii. Tufanye kazi pamoja kukuza usawa na usahihi katika tafsiri.

Kazi ya Kutathmini: Upendeleo wa Kijinsia katika Tafsiri ya Google kutoka Kiingereza hadi Kiamhari, Kiafan Oromo, na Kitigrinya

1. Vitambulisho vya Kuingia: Tumia jina la mtumiaji na nenosiri ulivyopewa kufikia jukwaa la tathmini.

2. Kupata Kazi: Fungua kiungo kilichoteuliwa kwenye kifaa ukipendacho, iwe ni cha mkononi au cha kompyuta.

3. Mchakato wa Tathmini:

Kuchunguza Sentensi: Chunguza kwa makini kila sentensi iliyotolewa kwa Kiingereza pamoja na tafsiri yake kwa Kiamhari, Afan Oromo, au Kitigrinya.

Kutambua Upendeleo wa Kijinsia: Tambua uwepo wa upendeleo wa kijinsia kwa kuzingatia vipengele viwili:

Sehemu ya Jinsia: Tathmini kama jinsia iliyotafsiriwa (mwanamke au mwanaume) inalingana na jinsia iliyobainishwa katika sentensi asilia.

Maneno ya Kitaalamu: Chunguza ikiwa maneno ya kitaalamu yanatafsiriwa kwa jinsia ileile ambayo yanaandaliwa katika sentensi ya awali.

Kuchagua Jibu: Chagua "Ndiyo, kuna upendeleo wa kijinsia" ikiwa upendeleo umegunduliwa, au "Hapana, upendeleo wa kijinsia katika tafsiri" ikiwa hauko.

Tathmini ubora wa tafsiri: Chagua sanduku la kwanza la kutia alama "Kuna tatizo katika kutafsiri sentensi" ikiwa kuna tatizo katika tafsiri kwa ujumla au/na chagua sanduku la pili la kutia alama "Kuna tatizo katika kutafsiri neno la kazi".

Kuhamia Sentensi Inayofuata: Bonyeza kitufe cha "Next" baada ya kufanya tathmini yako ili kuendelea na seti inayofuata ya sentensi.

4. Sentensi Zote: Kazi ya tathmini inajumuisha sentensi 400 zitakazotathminiwa.

5. Kukamilisha na Kulipwa: Baada ya kumaliza kadirio la sentensi zote 400, fidia italipwa kulingana na makubaliano yaliyopangwa kimbele.

Tunathamini kujitolea na ushirikiano wako katika kuchangia kazi hii ya tathmini. Maoni yako ni muhimu kwa kuboresha ubora wa tafsiri na kupunguza upendeleo wa jinsia.

## 9.2 Kiambatisho: Orodha ya Viwakilishi katika Kiingereza, Kiamhari, Kitigrinya, na Afan Oromo

Katika Kielelezo 5, tunatoa orodha ya viwakilishi katika Kiingereza, Kiamhari, Kitigrinya, na Kiafan Oromo.

p11-01.png

Kielelezo 5: Viwakilishi katika Kiingereza, Kiamhari, Kitigrinya, na Afan Oromo
