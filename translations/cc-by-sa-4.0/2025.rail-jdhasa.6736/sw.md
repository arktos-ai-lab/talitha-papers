> Machine translation (sw) of "Mafoko: Structuring and Building Open Multilingual Terminologies for South African NLP" by Vukosi Marivate, Isheanesu Joseph Dzingirai, Fiskani Banda, Richard Lastrucci, Thapelo Sindane, Keabetswe Madumo, Kayode Olaleye, Abiodun Modupe, Unarine Netshifhefhe, Herkulaas Combrink, Mohlatlego Nakeng, Matome Ledwaba, https://upjournals.up.ac.za/index.php/dhasa/article/view/6736, licensed Creative Commons Attribution-ShareAlike 4.0 International (https://creativecommons.org/licenses/by-sa/4.0/). Translation by Ernst van Gassen (Arktos AI Lab), made with open models (fix-deepseek-v4-pro, glossary, madlad-7b, qwen3.6-27b, rescue-deepseek-v4-pro); checked against the original by automated review, and sentences with errors were replaced by another open-model translation; not reviewed by a human; changes were made.

## Mafoko: Kuunda na Kujenga Istilahi Huria za Lugha Nyingi kwa NLP ya Afrika Kusini

Vukosi Marivate, Isheanesu Joseph Dzingirai, Fiskani Banda, Richard Lastrucci, Thapelo Sindane, Keabetswe Madumo, Kayode Olaleye, Abiodun Modupe, Unarine Netshifhefhe, Herkulaas Combrink, Mohlatlego Nakeng, Matome Ledwaba

**Taasisi**  
Vukosi Marivate1,2,3, Isheanesu Dzingirai1, Fiskani Banda1, Richard Lastrucci1,  
Thapelo Sindane1, Keabetswe Madumo1, Kayode Olaleye1, Abiodun Modupe1,  
Unarine Netshifhefhe1, Herkulaas Combrink4,5, Mohlatlego Nakeng1, Matome Ledwaba1  
1Data Science for Social Impact, Dept. of Computer Science, University of Pretoria,  
2AfriDSAI, University of Pretoria, 3Lelapa AI,  
4Economics and Management Sciences, University of the Free State,  
5Interdisciplinary Centre for Digital Futures, University of the Free State  
Correspondence: 

## Muhtasari

Ukosefu mkubwa wa data ya istilahi iliyopangwa kwa lugha rasmi za Afrika Kusini unakwamisha maendeleo katika NLP ya lugha nyingi, licha ya kuwepo kwa orodha nyingi za istilahi za serikali na kitaaluma. Rasilimali hizi muhimu zinasalia zikiwa zimegawanyika na kufungiwa katika miundo isiyosomeka kwa mashine, na hivyo kuzifanya zisitumike kwa utafiti na maendeleo ya kikompyuta. Mafoko inashughulikia changamoto hii kwa kukusanya, kusafisha, na kusawazisha rasilimali hizi zilizotawanyika kwa utaratibu kuwa seti za data huria na zinazoweza kushirikiana. Tunawasilisha seti ya data ya msingi ya Mafoko, iliyotolewa chini ya mfumo wa usawa, unaozingatia Afrika wa NOODL. Ili kuonyesha matumizi yake ya haraka, tunaunganisha istilahi hiyo katika mchakato wa Uzalishaji Jalizi kwa Upekuzi (RAG). Majaribio yanaonyesha maboresho makubwa katika usahihi na uthabiti wa kikoa mahususi wa tafsiri ya mashine ya Kiingereza hadi Tshivenda kwa miundo mikubwa ya lugha. Mafoko inatoa msingi unaoweza kupanuka wa kuunda teknolojia imara na zenye usawa za NLP, ikihakikisha utofauti tajiri wa lugha za Afrika Kusini unawakilishwa katika enzi ya kidijitali.

## 1 Utangulizi

Maendeleo ya Uchakataji wa Lugha Asilia (NLP) yanafungamana kimsingi na upatikanaji wa rasilimali za lugha zenye ubora wa juu. Hata hivyo, idadi kubwa ya lugha za dunia, ikiwemo lugha rasmi 12 za Afrika Kusini, bado zina upungufu mkubwa wa rasilimali katika suala hili (Joshi et al., 2020). Uhaba huu unaleta kikwazo kikubwa kwa maendeleo ya kiteknolojia na uhifadhi wa lugha. Ingawa mipango mikubwa ya kiserikali na kielimu nchini Afrika Kusini imetoa orodha za istilahi za lugha nyingi kwa miaka mingi (Taljard, 2015), rasilimali hizi muhimu bado kwa kiasi kikubwa zimetawanyika, zimefungwa katika miundo isiyosomeka kwa mashine kama PDF (wakati mwingine zinapatikana kama PDF zilizochanganuliwa au maandishi bapa yasiyo na muundo unaoweza kutumika tena), na hazina muundo sanifu unaohitajika kwa matumizi ya kisasa ya kikompyuta.

Ili kuziba pengo hili muhimu, tunatanguliza Mafoko, Mradi wa Istilahi, Leksimu, na Glosari ulioratibiwa wa Afrika Kusini. Dhamira ya Mafoko si kuunda istilahi mpya kutoka mwanzo, bali ni kukusanya kwa utaratibu, kuweka kidijitali, na kusanifisha rasilimali hizi za istilahi zilizotawanyika na kufadhiliwa kwa umma. Kwa kuzibadilisha kuwa miundo inayoweza kushirikiana na kusomeka kwa mashine, tunafungua uwezo wake kwa wimbi jipya la matumizi ya kilugha na kikompyuta.

Makala hii inawasilisha kazi ya msingi na toleo la awali la mradi wa Mafoko. Michango yetu ya msingi ni ya aina tatu: Kwanza, tunatoa toleo la kwanza la seti ya data ya Mafoko, rasilimali ya istilahi iliyopangwa, ya lugha nyingi inayoshughulikia vikoa muhimu kwa lugha za Afrika Kusini. Pili, tunatoa seti hii ya data chini ya Leseni Mpya ya Data Huria ya Nwulite Obodo inayozingatia Afrika (NOODL) ili kuhakikisha usimamizi wa data wenye usawa na ushirikishwaji wa manufaa kwa wenyeji (Okorie na Omino, 2024). Tatu, tunaonyesha thamani ya haraka ya kivitendo ya seti ya data kwa kuiunganisha katika mkondo wa Uzalishaji jalizi kwa upekuzi (RAG), ambao unaleta maboresho makubwa katika usahihi na uthabiti wa tafsiri ya mashine kwa jozi ya lugha ya Kiingereza hadi Tshivenda.

Hatimaye, Mafoko hutoa rasilimali ya kivitendo na mfumo unaoweza kupanuka kwa ajili ya kukuza NLP thabiti na teknolojia za lugha zinazoakisi utajiri wa utofauti wa lugha wa Afrika Kusini.

## 2 motisha

Lugha rasmi za Afrika Kusini, isipokuwa Kiingereza na kwa kiasi kidogo Kiafrikana, zinaendelea kuwa na upungufu mkubwa wa rasilimali katika kikoa cha kidijitali (Joshi na wengine, 2020). Licha ya uwekezaji mkubwa kutoka kwa taasisi za serikali—ikiwemo Idara ya Michezo, Sanaa na Utamaduni (DSAC), Bodi ya Lugha ya Afrika Kusini (PanSALB), na Takwimu za Afrika Kusini (StatsSA), katika kuunda istilahi kwa vikoa muhimu, rasilimali hizi za thamani kwa kiasi kikubwa hazitumiki kwa NLP ya kisasa. Vikwazo vya msingi ni vya kiufundi na kisheria: rasilimali mara nyingi huchapishwa kama nyaraka tuli, zisizosomeka kwa mashine (Handbook) na mara nyingi hukosa leseni zinazoruhusu matumizi tena zilizo wazi zinazohitajika kwa matumizi tena ya kikompyuta na utafiti. Kutofikika huku kwa kimfumo kunakwamisha maendeleo ya kiteknolojia na kudhoofisha juhudi za kufikia usawa wa lugha katika nyanja ya kidijitali ya Afrika Kusini. Tunatambua kazi ya Kituo cha Afrika Kusini cha Rasilimali za Lugha za Kidijitali (SADILAR) ambacho kimefanya kazi kuwezesha uundaji, kuhifadhi baadhi ya rasilimali hizi au kutoa njia za kuzifuatilia (kwa mfano kupitia mradi wa LwimiLinks). LwimiLinks bado inakabiliwa na changamoto kwamba data iliyounganishwa au inayopatikana mara nyingi iko katika muundo wa PDF.

Vyuo vikuu vya Afrika Kusini pia ni wahusika wakuu katika mazingira haya, vikitengeneza rasilimali za lugha kwa kuitikia sera za kitaifa zinazoamuru matumizi ya lugha za kiasili katika elimu ya juu (of Arts and Culture, 2003; of Higher Education and Training, 2020). Vitengo vya lugha katika taasisi kama Chuo Kikuu cha KwaZulu-Natal, Chuo Kikuu cha Pretoria, na Chuo Kikuu cha Kaskazini-Magharibi vimezalisha istilahi za taaluma mahususi na korasi muhimu. Hata hivyo, michango hii ya kitaaluma mara nyingi inakumbwa na hatima sawa na rasilimali za serikali: inabaki imetengwa ndani ya hazina za kitaasisi, ikikosa usanifishaji na uwezo wa kuingiliana unaohitajika kwa ujumuishaji mpana katika mifumo ya NLP na AI. Haja ya hatua kama vile Jumuiya ya Mazoezi ya Lugha za Afrika ya Vyuo Vikuu vya Afrika Kusini (COPAL) inaangazia mgawanyiko huu unaoendelea, ambao mradi wa kimfumo kama Mafoko umeundwa kushughulikia.

Motisha kuu ya Mafoko ni kufungua uwezo wa mali hizi za lugha zilizolala. Kwa kuweka kidijitali kwa utaratibu (Taljard et al., 2022), kuunda muundo, na kutoa rasilimali hizi chini ya leseni zenye usawa (Okorie and Omino, 2024; Rajab et al., 2025) zinazofuata kanuni za FAIR (Wilkinson et al., 2016), tunaweza kuimarisha moja kwa moja uwezo wa AI na NLP kwa lugha za kiasili za Afrika Kusini. Istilahi zilizopangwa vizuri zinaweza kuingizwa ili kurekebisha vizuri miundo mikubwa ya lugha (LLMs), kuboresha tafsiri ya mashine, na kuwezesha kizazi kipya cha teknolojia jumuishi kama vile vikagua tahajia vinavyoendeshwa na AI na wasaidizi wa sauti. Hii, kwa upande wake, inawawezesha wanaisimu, waelimishaji, na wavumbuzi kujenga programu zinazofaa kiutamaduni, mahususi kwa kikoa, kutoka uchunguzi wa afya kwa isiZulu hadi zana za elimu ya kifedha kwa Setswana. Mpito kuelekea rasilimali huria, zinazoweza kusomeka na mashine kwa hiyo ni hatua muhimu kuelekea kuhakikisha kwamba lugha za Afrika Kusini hazisalimiki tu bali zinasitawi katika enzi ya kidijitali, zikitimiza ahadi ya lugha nyingi ya sera za serikali na elimu ya juu.

## 3 Mbinu

Mbinu ya Mafoko imejikita katika uhifadhi, usanifishaji, na usambazaji wa rasilimali zilizopo za kiisimu, badala ya uundaji wa istilahi mpya kutoka mwanzo. Mbinu yetu inakusanya kwa utaratibu istilahi kutoka vyanzo mbalimbali ili kuongeza ufikiaji na manufaa yake kwa utafiti wa kiisimu, elimu, na matumizi ya kikompyuta.

## 3.1 Utambuzi wa Chanzo

Awamu ya awali ilihusisha kutambua na kukusanya rasilimali za istilahi zilizoundwa na kuhifadhiwa na vyuo vikuu vya Afrika Kusini, idara za serikali, na taasisi za utafiti. Vyuo vikuu, mara nyingi kama sehemu ya utekelezaji wa sera zao za lugha, huunda rasilimali kama hizo, ingawa nyingi ziko katika miundo isiyoweza kusomeka na mashine kama PDF. Tulishirikiana na DSAC kutathmini jalada lao la miradi ya istilahi iliyoagizwa. Zaidi ya hayo, hazina pana za istilahi zinazodumishwa na Statistics South Africa (StatsSA) na mashirika mengine ya kiserikali yalitambuliwa kama vyanzo vya msingi vya data.

## 3.2 Ufunikaji wa Kikoa

Upeo wa Mafoko hauzingatii kikoa kimakusudi, ikiruhusu ujumuishaji wa orodha za istilahi kutoka safu pana ya nyanja. Kwa mfano, orodha za DSAC zinajumuisha vikoa kama vile Teknolojia ya Habari na Mawasiliano (ICT), Hisabati, Fedha, Sayansi za Afya, na Utaratibu wa Bunge. Mkusanyiko wa StatsSA hutoa istilahi pana ya lugha nyingi kwa takwimu. Vivyo hivyo, mradi wa Open Educational Resource Term Bank (OERTB) ulilenga katika kuunda istilahi za lugha za Kiafrika kwa elimu ya juu katika taaluma mbalimbali (University of Pretoria, 2019; Taljard, 2015). Ufunikaji huu mpana unahakikisha matumizi ya seti ya data katika miktadha mbalimbali ya utafiti na matumizi. Tunajumuisha faharasa ya lugha nyingi ya Chuo Kikuu cha Pretoria, UNISA Multilingual Robotics Glossary: South African Languages Version, Multilingual Linguistic Terminology Project (SAMLT) (Griesel and Mojapelo, 2022) na AI Terminologies in African Languages (in African Languages Contributors, 2025).

## 3.3 Changamoto katika Upataji wa Data

Changamoto ya msingi ilikuwa kushinda tabia iliyogawanyika na mara nyingi isiyopatikana ya chanzo cha data. Hii ilijumuisha kukabiliana na vikwazo vya leseni, ambavyo mara nyingi vilikuwa visivyo wazi au vya kizuizi, na kushughulikia mapungufu ya ufikiaji, kama vile milango inayoruhusu tu maswali ya neno moja. Utofauti wa miundo ya data, kuanzia PDF zilizochanganuliwa hadi lahajedwali zilizopangwa—ulihitaji juhudi kubwa na maalum za uchakataji wa awali. Vikwazo hivi ni kielelezo cha changamoto pana katika ukuzaji wa rasilimali za lugha kwa lugha za Afrika (Taljard et al., 2022). Hata ndani ya chanzo kimoja kama DSAC, tuliona kutofautiana katika muundo, kama vile uwakilishi wa aina za maneno, katika orodha tofauti za istilahi.

## 3.4 Urekebishaji na Uundaji wa Data

Mchakato wa ukusanyaji ulianza na uchimbaji wa data kiotomatiki. Kwa kuwa sehemu kubwa ya nyenzo chanzi ilikuwa katika umbizo la PDF, tulitengeneza mchakato wa uchimbaji wa moduli kwa kutumia zana zenye msingi wa Python. Mchakato ulihitaji marekebisho maalum kwa kila muundo wa kipekee wa hati, kama inavyoonyeshwa na tofauti za uumbizaji kati ya vyanzo vya DSAC (Kielelezo 1a) na StatsSA (Kielelezo 1b). Kwa baadhi ya rasilimali, kama vile orodha ya StatsSA, tulibahatika kupewa kwa faragha toleo la lahajedwali, jambo ambalo lilirahisisha sana uchakataji wa awali.

Uchimbaji wa kiotomatiki ulifuatiwa na uchakataji wa baadae wa mwongozo wa kina ili kuhakikisha ubora na manufaa ya seti ya data. Mwanachama wa timu aliyejitolea alifanya usafishaji wa kina ili kurekebisha makosa ya uchimbaji, kuondoa vizalia kama vile vichwa vya kurasa na herufi zilizoharibika, na kujenga upya miundo ya majedwali ili kudumisha ulinganifu wa moja kwa moja kati ya istilahi chanzi na lengwa. Ili kuhifadhi uhalisi wa rasilimali asili, tofauti za orthografia (matumizi ya vistari, herufi kubwa zisizo thabiti, au alama za lafudhi katika viingizo vya kileksika) na uumbizaji kutoka kwa hati chanzi zilihifadhiwa. Palipo na tafsiri nyingi kwa istilahi moja, vibadala vyote vilijumuishwa ili kuwezesha uchunguzi wa tofauti za kileksika, usinonimia, na tofauti za kikanda. Takwimu za seti za data zinapatikana katika Jedwali la 1.

Kila rekodi iliboreshwa kwa metadata ya asili, ikijumuisha taasisi iliyoanzisha, tarehe ya kuchapishwa, na taarifa za mchangiaji pale zilipopatikana. Ili kuhakikisha ushirikiano, lugha zote zilisawazishwa kwa kutumia misimbo ya ISO 639-3. Data kwa sasa inatolewa katika miundo ya CSV na JSON, huku toleo la TermBase eXchange (TBX) likipangwa kwa matoleo ya baadaye. Seti hii ya data ya msingi (v0) imeundwa kwa ajili ya uboreshaji wa kurudia, huku kazi ya baadaye ikipangwa kujumuisha vitambulisho vya aina za maneno, uainishaji wa kikoa cha semantiki, na muundo wa leksikografia unaozingatia TEI (Burnard et al., 2014).

## 3.5 Utoaji na Upatikanaji wa Data

Seti ya data ina leseni ya wazi (tazama Sehemu ya 3.6) na inapatikana kwenye majukwaa mbalimbali, ikiwemo GitHub, Zenodo (Marivate et al., 2025), na mkusanyiko wa HuggingFace, ili kuendana na kanuni za data za FAIR (Wilkinson et al., 2016). Tunafanya kazi na SADILAR kuchangia mpango wao wa LwimiLinks (Mafoko tayari imeorodheshwa huko), lakini pia tunatumai kuwa na kioo cha Mafoko kinachopatikana kupitia vioo vya kidijitali vya SADILAR. Tunapanga kutoa chaguo zote mbili za upakuaji wa wingi na ufikiaji wa API. Kiolesura cha maoni na uthibitishaji pia kinatengenezwa ili kuwezesha uboreshaji unaoongozwa na jamii na wanaisimu, watafsiri, na wadau wengine. Mbinu hii inasaidia mzunguko mzuri wa uboreshaji endelevu, kuhakikisha rasilimali inabaki kuwa muhimu na sahihi kwa muda.

## 3.6 Utoaji Leseni chini ya NOODL

Leseni za kawaida za wazi, ingawa zinakuza utumiaji tena, mara nyingi hushindwa kushughulikia ukosefu wa usawa wa mamlaka na miktadha ya kihistoria iliyomo katika data inayozalishwa na jamii. Ili kuhakikisha utawala wenye usawa, Mafoko inapitisha Leseni ya Data Huria ya Nwulite Obodo (NOODL), mfumo unaozingatia Afrika ulioundwa kulinda uhuru wa kujiamulia wa jamii za wenyeji na kuamuru ugawanaji wa faida kwa haki (Okorie na Omino, 2024).

Tofauti na leseni za kawaida, NOODL inatofautisha ufikiaji kulingana na muktadha wa mtumiaji, inaamuru uwekezaji tena kutoka kwa matumizi ya kibiashara na mashirika nje ya maeneo yanayoendelea, na inajumuisha masharti ya kuimarisha udhibiti wa jamii. Kwa Mafoko, hii inamaanisha:

p04-01.png

Kielelezo 1: Tofauti za uumbizaji katika orodha tofauti za istilahi. (a) Kipande cha Istilahi ya VVU ya DSAC (b) Kipande cha Istilahi ya Lugha Nyingi ya StatsSA

1. Watafiti wa Afrika Kusini na wa Afrika wengine wanapata ufikiaji huria wenye vizuizi vichache.

2. Wachangiaji wa jamii wanapewa sifa, na matumizi ya baadaye lazima yarudishe thamani kwa waanzishaji.

3. Matumizi ya kibiashara na mashirika ya nje yanahitaji masharti yaliyojadiliwa, kurekebisha ukosefu wa usawa wa kihistoria katika mtiririko wa data.

NOODL inawawezesha watafiti kuendeleza na kushiriki kwa ajenda ya pamoja, ili kukuza uvumbuzi na pia kukuza data inayopatikana kwa lugha zenye rasilimali chache.

## 4 Maombi ya istilahi

Seti za data za Mafoko si tu vitu vilivyochaguliwa kwa makini; ni rasilimali muhimu kwa tathmini ya kompyuta na uchunguzi wa lugha. Matumizi yao ya msingi yanaangukia katika maeneo mawili muhimu: kutoa kigezo kinachohitajika sana kwa miundo ya NLP ya lugha nyingi na kuwezesha uchambuzi wa kina wa lugha katika muktadha wa lugha nyingi.

## 4.1 Kigezo cha Tathmini ya NLP ya Lugha Nyingi

Kikwazo kikubwa katika kuendeleza NLP kwa lugha za Afrika ni ukosefu wa vigezo vya tathmini vilivyosanifishwa na mahususi kwa kikoa (Adelani et al., 2023). Mafoko inashughulikia moja kwa moja pengo hili kwa kutoa istilahi za kiwango cha dhahabu zinazoweza kutumika kutathmini kwa ukali utendaji wa modeli.

Kesi moja ya msingi ya matumizi ni katika kutathmini uthabiti kati ya lugha wa mifumo ya tafsiri ya mashine.

Kwa kupewa neno la Kiingereza, modeli inaweza kuchochewa kutoa tafsiri katika lugha za Afrika Kusini mbalimbali. Matokeo haya yanayozalishwa na mashine yanaweza kisha kulinganishwa kwa kiasi dhidi ya istilahi za ukweli msingi katika seti ya data, ikifichua uwezo wa modeli kushughulikia msamiati mahususi wa kikoa.

Zaidi ya hayo, istilahi za lugha nyingi zilizopangiliwa huwezesha tathmini ya upachikaji wa maneno wa lugha nyingi (Ruder et al., 2019; Upadhyay et al., 2016). Kwa kufanya uchanganuzi wa makundi au kupima ufanano wa kosine wa jozi za istilahi (Almeida and Xexéo, 2019), watafiti wanaweza kuchunguza jinsi dhana zenye ulinganifu wa kisemantiki zinavyowekwa pamoja vizuri ndani ya nafasi ya vekta iliyoshirikiwa (Glavaš et al., 2019). Hii inatoa maarifa muhimu kuhusu ubora wa uwakilishi kati ya lugha, hasa kwa lugha zenye rasilimali chache. Kwa kutumika kama nyenzo ya tathmini, Mafoko inasaidia aina ya upimaji shirikishi na unaozingatia jamii unaohitajika kwa ajili ya kujenga teknolojia zenye manufaa ya kweli (Nekoto et al., 2020).

## 4.2 Nyenzo kwa ajili ya Uchunguzi wa Kiisimu na Kijamii-Kiisimu

Zaidi ya matumizi ya kikompyuta, seti ya data inatoa fursa tele kwa ajili ya utafiti wa kiisimu na wa leksikografia. Inatumika kama korasi yenye thamani kwa ajili ya kuchunguza mienendo ya mgusano wa lugha, usanifishaji, na mabadiliko nchini Afrika Kusini, ikionyesha aina ya uchambuzi unaoongozwa na korasi ambao umekuwa msingi wa leksikografia ya kisasa kwa lugha za Afrika (Prinsloo na De Schryver, 2001).

Kwa kuwa seti ya data inahifadhi tafsiri nyingi kwa istilahi nyingi, inarahisisha uchunguzi wa tofauti za kileksika (Freixa, 2022), usinonimia, na upendeleo wa kilahaja. Wanaisimu wanaweza kutumia data hii kuchunguza mikakati ya uundaji wa istilahi katika lugha mbalimbali, wakichunguza kama tafsiri ni neolojia, kaliki, upanuzi wa semantiki, au mikopo. Uchambuzi kama huo unaweza kufichua tofauti za kina za kiakili au za kidhana kati ya lugha.

Jedwali la 1: Muhtasari wa seti za data zilizokusanywa katika toleo la awali la Mafoko (v0).

p05-01.png

Zaidi ya hayo, data hutoa lenzi ya kipekee kwa uchunguzi wa kijamii-lugha katika mipango na sera za lugha. Inanasa matokeo ya juhudi rasmi za kuendeleza istilahi, ikiwaruhusu watafiti kuchanganua mvutano kati ya usanifishaji wa juu chini na matumizi ya kikaboni, ya kiwango cha jamii. Hii inafanya seti ya data kuwa rasilimali muhimu kwa wasomi wanaochunguza siasa za lugha na muundo wa mitaala katika jamii zenye lugha nyingi, changamoto iliyoenea katika bara la Afrika (Heugh and Stroud, 2019).

## 5 Kuboresha Tafsiri kwa Orodha za Istilahi na RAG

Ili kuonyesha thamani ya kivitendo ya istilahi za Mafoko, tulifanya majaribio kutathmini athari zake katika kuboresha ubora wa tafsiri ya mashine kwa jozi ya lugha yenye rasilimali chache. Licha ya maendeleo katika LLMs, utendaji wao mara nyingi hupungua wakati wa kutafsiri istilahi za kikoa maalum au adimu, hasa kwa lugha zenye korasi sambamba chache za ubora wa juu kama zile za Afrika Kusini (Zhong et al., 2024). Hii inaweza kusababisha tafsiri potofu muhimu, kama vile kuchanganya neno register katika muktadha wa hisabati (ridzhisitara) dhidi ya ule wa uchaguzi (redzhistara) katika Tshivenda.

Jaribio letu linachunguza ikiwa mkondo wa Uzalishaji jalizi kwa upekuzi (RAG), uliotajirishwa na istilahi yetu iliyoratibiwa, unaweza kupunguza masuala haya. Mkondo mzima unaonyeshwa kwenye Kielelezo 2.

## 5.1 Kazi na Miundo

Tulitathmini tafsiri ya Kiingereza kwenda Tshivenda katika nyanja mbili tofauti: Hisabati na Uchaguzi, kwa kutumia orodha za istilahi kutoka DSAC. Seti za data zilizotumika kujenga istilahi ya RAG zilikuwa seti za data za nyanja ya Uchaguzi na Hisabati (Darasa la R hadi 6) za Kiingereza-Tshivenda. Seti ya data ya istilahi ya uchaguzi ilijumuisha jozi 576 za istilahi za Kiingereza-Tshivenda na taarifa zake za muktadha zinazofafanua jinsi istilahi inavyotumika. Seti ya data ya istilahi ya hisabati ilijumuisha jozi 966 za istilahi za Kiingereza-Tshivenda na taarifa zake za muktadha. Mchakato wa uchimbaji wa data kutoka faili za PDF, usafishaji na upatanishi ulifanywa kiotomatiki kupitia hati ya Python. Tulitumia miundo miwili mikubwa ya lugha kutathmini athari ya mbinu yetu ya RAG: GPT-4o-mini yenye utendaji wa juu na LLaMA3-8B ya programu huria.

p06-01.png

Kielelezo 2: Muhtasari wa Michakato ya RAG na LLM

## 5.2 Masharti ya Majaribio

Tulifanya majaribio kwa kila mfano chini ya hali tatu ili kutenganisha athari ya mnyororo wa RAG:

1. Bila RAG (Msingi): LLM ilichochewa kufanya tafsiri ya moja kwa moja bila muktadha wowote wa ziada.

2. RAG na Istilahi za Semantiki: Istilahi muhimu (nomino, vitenzi, vielezi) zilitolewa kutoka maandishi ya chanzo kwa kutumia mfano wa spaCy wa en_core_web_sm. Istilahi hizi zilitumika kurejesha maingizo husika kutoka hifadhi ya vekta ya Mafoko ili kuongeza kidokezo cha LLM.

3. RAG na Maneno Adimu: Maneno yalichaguliwa kutoka katika maandishi ya chanzo kwa kuzingatia matumizi yao ya chini katika korasi za Kiingereza kwa ujumla (Reuters (Lewis, 1997), Inaugural Speeches(Ahrens, 2021)) kwa kutumia maktaba ya wordfreq. Mkakati huu unaelekeza urejeshaji kwenye msamiati wenye changamoto kubwa zaidi, maalum kwa kikoa.

Katika hali zote mbili za RAG, tafsiri na fasili zilizorejeshwa ziliongezwa kwenye kidokezo, zikitoa mifano ya kimuktadha ili kuongoza LLM.

## 5.3 Vipimo vya Tathmini

Tulitathmini ubora wa tafsiri kwa kutumia jozi 20 za seti za majaribio za uchaguzi na 20 za hisabati kwa kutumia vipimo sanifu vya kiotomatiki: BLEU kwa ushabaha wa n-gramu, na chrF na chrF++ kwa kumbuko tambuzi ya n-gramu za herufi. Alama za juu zaidi zinaonyesha ubora bora wa tafsiri. Seti za majaribio zilitengenezwa kwa kutumia: mipango ya mafundisho ya mwaka ya 2025/2026 ya hisabati ya darasa la 4 kwa hisabati; kipeperushi cha baada ya tangazo la uchaguzi wa serikali za mitaa wa 2016 na Hotuba ya Taifa ya 2009 ya Rais wa zamani Kgalema Motlanthe'S kwa uchaguzi. Matokeo yanawasilishwa katika Jedwali la 3 na sentensi za mfano zilizotumika kwa tathmini zinaonyeshwa katika Jedwali la 2.

p06-02.png

Jedwali la 2: Sentensi za Mfano za Kiingereza na Tshivenda kwa Kikoa

## 5.4 Matokeo na Uchambuzi

## 5.4.1 matokeo ya kiasi

Kama ilivyoonyeshwa kwenye Jedwali 3, ujumuishaji wa mnyororo wa RAG wenye istilahi za Mafoko husababisha uboreshaji mkubwa katika ubora wa tafsiri katika vipimo vyote kwa modeli zote mbili na nyanja zote.

Kwa GPT-4o-mini, mafanikio ni makubwa. Katika kikoa cha Hisabati, alama ya BLEU inaboreshwa kutoka 7.33 hadi 13.33 na alama ya chrF++ kutoka 17.73 hadi 39.39 kwa kutumia RAG ya istilahi adimu. Katika kikoa cha Uchaguzi, RAG ya istilahi za kisemantiki inatoa matokeo bora zaidi, ikiongeza alama ya BLEU kutoka 5.87 hadi 10.41 na chrF++ kutoka 26.99 hadi 36.85.

Kwa LLaMA3-8B, ingawa utendakazi wake kwa jumla ni wa chini kuliko ule wa GPT-4o-mini, pia unanufaika sana kutokana na RAG. Katika vikoa vyote viwili, RAG ya istilahi za kisemantiki inatoa matokeo bora zaidi. Kwa kikoa cha Uchaguzi, BLEU inaboreshwa kutoka 1.97 hadi 4.03 na chrF++ kutoka 16.49 hadi 24.20. Mafanikio ya utendakazi yanaonyeshwa kwa michoro katika Kielelezo 3a na 3b.

p07-01.png

Jedwali la 3: Utendaji wa tafsiri wa GPT-4o-mini na LLaMA3-8B katika mipangilio tofauti ikiwa na na bila RAG. Alama bora kwa kila modeli na kikoa zimeandikwa kwa herufi nzito.

p07-02.png

p07-03.png

Kielelezo cha 3: Ulinganisho wa vipimo vya utendaji wa tafsiri wa modeli za GPT-4o-mini na LLaMA3-8B kwenye seti za data za Kiingereza hadi Tshivenda za Hisabati na Uchaguzi. (a) GPT-4o-mini Kiingereza hadi Tshivenda Hisabati (b) LLaMA3-8B Kiingereza hadi Tshivenda Uchaguzi

## 5.4.2 Uchambuzi

Ingawa matokeo ni ya chini kutokana na matumizi ya mifano ya msingi ya awali, ukosefu wa kurekebisha kwa undani, na ukubwa mdogo wa seti ya majaribio ya sampuli 20 kwa kila eneo, matokeo bado yanaashiria kwa nguvu kuwa kutoa istilahi maalum za eneo katika muktadha kupitia RAG ni njia yenye ufanisi mkubwa wa kuboresha utendaji wa tafsiri ya LLM kwa lugha zenye rasilimali ndogo ambapo matokeo yamekaribia kuzidishwa mara mbili. Ukweli kwamba hii inashikilia kwa modeli ya kisasa ya umiliki na modeli ndogo ya programu huria inasisitiza uthabiti wa mbinu hii.

Kwa kuvutia, mkakati bora wa RAG ulitofautiana kati ya modeli. Kwa LLaMA3-8B, urejeshaji kulingana na istilahi za semantiki ulikuwa bora zaidi mfululizo. Hii inapendekeza modeli inafaidika kutokana na mwongozo juu ya anuwai pana ya msamiati. Kwa GPT-4o-mini yenye uwezo zaidi, mkakati wa istilahi adimu ulionekana kuwa bora katika kikoa maalumu sana cha Hisabati. Hii inaweza kuashiria kwamba modeli tayari ina ufahamu imara wa istilahi za kawaida za semantiki, na utendakazi wake unaboreshwa zaidi kwa kutoa muktadha kwa msamiati maalumu zaidi na usiotumika mara kwa mara. Pengo la jumla la utendakazi kati ya modeli hizo mbili huenda linaakisi tofauti katika data zao za mafunzo ya awali na uwezo wao wa asili wa kushughulikia lugha zenye rasilimali chache.

## 5.5 Mjadala

Matokeo haya ya kuahidi kwa Tshivenda yanafungua njia kadhaa za kazi ya baadaye. Kwanza, mfumo huu wa tathmini unapaswa kupanuliwa kwa lugha nyingine rasmi za Afrika Kusini ili kuthibitisha ujumlishwaji wa matokeo yetu. Pili, itakuwa muhimu kuchunguza kwa nini mkakati wa RAG wa istilahi adimu ulikuwa na ufanisi hasa kwa GPT-4o-mini na kama muundo huu unashikilia katika nyanja na modeli nyingine.

## 6 Mwelekeo wa Baadaye na Wito wa Data Huria

Upanuzi wa Mafoko unategemea utambuzi endelevu na ujumuishaji wa rasilimali za istilahi zilizotawanyika. Kama inavyoonyeshwa katika Jedwali 4, kuna glosari nyingi za thamani katika taasisi za Afrika Kusini, lakini ufikiaji wake unatofautiana sana, kutoka kwa seti za data zenye leseni huria kama glosari ya robotiki ya Unisa hadi milango ya wavuti kutoka Chuo Kikuu cha Stellenbosch inayokataza upakuaji wa wingi.

Jedwali la 4: Mifano ya Nyenzo za Ziada za Istilahi kwa Ajili ya Ujumuishaji.

p08-01.png

Changamoto kubwa ni hali ya muda mfupi ya rasilimali za kidijitali. Hali inayokaribia ya kutokuwa mtandaoni ya UKZN Termbank na Full UP OERTB, ambayo kwa bahati nzuri tuna nakala rudufu ya sehemu yake, inaangazia tishio kubwa la uozo wa kidijitali na hitaji la haraka la uhifadhi wa data kwa makusudi. Uwezo wetu wa kufikia The South African Trilingual Wine Industry Dictionary ni mkubwa, lakini haina leseni iliyo wazi ya kutumia tena.

Mazingira haya yanaonyesha hitaji muhimu la juhudi iliyopangwa na iliyojikita katikati kama Mafoko. Tunatambua vikwazo vya kitaasisi vinavyoweza kusababisha ufikiaji wenye vizuizi, kama vile hitaji la kufuatilia matumizi kwa ajili ya ripoti za ufadhili. Hata hivyo, tunatetea mabadiliko ya pamoja kuelekea miundo iliyo wazi na inayosomeka kwa mashine chini ya leseni zilizo wazi na zinazoruhusu. Hii si tu inalingana na kanuni za Inayopatikana, Inayofikika, Inayoweza Kuingiliana, na Inayoweza Kutumika Tena (FAIR) bali pia inawawezesha watafiti, wataalamu wa lugha, na watengenezaji programu kwa kutoa uwazi wa kisheria na kiufundi unaohitajika ili kubuni. Kuhakikisha kwamba lugha za kiasili za Afrika Kusini zinastawi katika enzi ya kidijitali kunahitaji juhudi za pamoja kufanya rasilimali hizi za msingi zipatikane kwa uwazi na kwa uendelevu.

## 7 Hitimisho

Makala hii ilianzisha Mafoko, mradi unaokabiliana moja kwa moja na uhaba mkubwa wa istilahi zilizopangwa, zinazosomeka na mashine kwa lugha rasmi za Afrika Kusini. Kwa kukusanya, kusafisha, na kusawazisha kwa utaratibu rasilimali zilizogawanyika kutoka vyanzo vya serikali na vya kitaaluma, tumeunda seti ya data ya msingi, yenye ufikiaji wazi. Utumiaji wetu wa leseni ya NOODL inayozingatia Afrika unahakikisha zaidi kwamba rasilimali hizi zinatumika kwa namna iliyo sawa na inayonufaisha jamii zao asili.

Tumeonyesha thamani ya haraka, ya kivitendo ya istilahi hii iliyopangwa kupitia majaribio ya RAG, ambayo yalileta maboresho makubwa katika usahihi na uthabiti wa tafsiri ya mashine kutoka Kiingereza kwenda Tshivenda. Matokeo haya yanathibitisha dhana yetu kuu: kwamba istilahi zilizotunzwa vizuri, zinazopatikana si zoezi la kitaaluma tu bali ni muhimu kwa kuimarisha utendaji wa teknolojia za lugha kwa lugha zenye rasilimali chache. Hatimaye, Mafoko inatumika kama rasilimali mpya yenye thamani na wito wa kuchukua hatua, ikitoa msingi unaoweza kupanuka wa kuunda teknolojia za NLP jumuishi zaidi na zenye uwezo zinazoakisi utajiri wa anuwai ya lugha za Afrika Kusini na bara la Afrika.

## 8 Mapungufu

Ingawa Mafoko inafanikiwa kupanga rasilimali zilizopo za istilahi katika miundo inayopatikana kwa urahisi zaidi, vikwazo kadhaa vinaweka mipaka ya wigo wa kazi hii na kutoa njia za utafiti wa baadaye.

Kwanza, ukamilifu wa seti yetu ya data unazuiwa kiasili na upatikanaji na ufikiaji wa nyenzo za chanzo. Kama ilivyobainishwa, seti nyingi za data za istilahi na faharasa zenye thamani katika mfumo wa ikolojia wa lugha za Afrika Kusini zinaendelea kuwa vigumu kujumuishwa. Kutofikika huku kunatokana si tu na nyenzo kutochapishwa au kufungiwa katika miundo iliyochanganuliwa bali pia na uozo wa kidijitali, ambapo nyenzo kama UP OERTB hupotea mtandaoni kabisa, au huwekwa nyuma ya milango ya wavuti yenye vizuizi inayozuia upakuaji wa wingi. Uendelevu wa rasilimali za lugha za kidijitali katika muktadha wa Kiafrika ni changamoto kubwa inayoathiri miradi kama yetu (Taljard et al., 2022).

Pili, majaribio ya tafsiri ya mashine, ingawa yanaahidi, hutumika hasa kama uthibitisho wa dhana kuonyesha manufaa. Tathmini yetu ilihusu tafsiri ya Kiingereza-kwa-Tshivenda katika maeneo mawili maalum. Tathmini kamili zaidi inahitajika kutathmini athari ya Mafoko katika lugha zote 11 rasmi na kwenye safu pana zaidi ya kazi za NLP, kama vile utambuzi wa vyombo vilivyopewa jina (NER) au urejeshaji wa taarifa kati ya lugha. Kazi ya baadaye inapaswa kupima utendaji kwenye kazi na lugha mbalimbali ili kuelewa kikamilifu uwezo na vikwazo vya rasilimali, kwa kufuata viwango vya tathmini vinavyoongozwa na jamii (Nekoto et al., 2020).

Hatimaye, upokeaji wetu wa leseni ya NOODL, ingawa una kanuni, unaweza kuleta vikwazo vya kiutendaji. Kama mfumo mpya wa usimamizi wa data unaozingatia Afrika, unaweza kukabiliwa na changamoto za kupitishwa kutoka kwa taasisi au watafiti waliozoea leseni zinazotambulika zaidi kimataifa kama vile Creative Commons.

Kuelimisha watumiaji watarajiwa kuhusu muundo wake wa ushirikishwaji faida wenye usawa ni muhimu lakini kunahitaji juhudi za kujitolea zaidi ya upeo wa dokezo hili la awali la mradi. Utata wa usimamizi wa data na utoaji leseni kwa lugha zenye rasilimali chache unasalia kuwa eneo muhimu kwa uchunguzi zaidi (Okorie na Omino, 2024; Rajab et al., 2025).

## Shukrani

Waandishi wanashukuru kwa dhati msaada wa ABSA Chair of Data Science na Maabara ya Data Science for Social Impact (DSFSI) katika Chuo Kikuu cha Pretoria. Kazi hii iliungwa mkono na UK International Development na International Development Research Centre (IDRC), Ottawa, Kanada, chini ya Mpango wa AI4D Africa. DSFSI pia inashukuru kwa michango kutoka kwa NVIDIA, Google.org, OpenAI, na Meta.

## Maelezo

1 Mafoko ni neno la Kisetswana (TSN) linalomaanisha maneno.

2 LwimiLinks ni mahali pa istilahi za lugha nyingi na rasilimali nyingine muhimu za lugha. https://lwimilinks.sadilar.org

3 https://www.statssa.gov.za

4 https://ir.unisa.ac.za/handle/10500/30440

5 https://hdl.handle.net/20.500.12185/669

6 https://github.com/dsfsi/za-mafoko

7 https://doi.org/10.5281/zenodo.17484991

8 https://huggingface.co/collections/dsfsi/za-mafoko

* Glosari ya robotiki ya Unisa imetolewa tena chini ya CC-BY-NC-SA (haioani na NOODL) lakini imeundwa kama matoleo mengine yote ya Mafoko.

1 https://ukzntermbank.ukzn.ac.za huenda imebadilishwa na ZuluLex

2 http://oertb.tlterm.com/

3 https://lwimilinks.sadilar.org

4 https://www.sawis.co.za/dictionary/Dictionary_Eng.pdf

5 https://glossaries.mandela.ac.za

6 https://ched.uct.ac.za/multilingualism-education-project/projects/multilingual-glossaries-project

7 https://www1.sun.ac.za/languagecentre-terminologies/

8 https://languagecentre.sun.ac.za/wp-content/uploads/2021/01/Stats_Eng_Afr_fin.pdf

9 https://baqonde.usal.es/polokelo/

10 http://mlg.cput.ac.za

## Marejeo

David Ifeoluwa Adelani, Marek Masiak, Israel Abebe Azime, Jesujoba Alabi, Atnafu Lambebo Tonja, Christine Mwase, Odunayo Ogundepo, Bonaventure FP Dossou, Akintunde Oladipo, Doreen Nixdorf, and 1 others. 2023. Masakhanews: News topic classification for african languages. In Proceedings of the 13th International Joint Conference on Natural Language Processing and the 3rd Conference of the Asia-Pacific Chapter of the Association for Computational Linguistics (Volume 1: Long Papers), pages 144-159.

Kathleen Ahrens. 2021. NLTK Inaugural Address Corpus: U.S. Presidential Inaugural Addresses (1789-2021). Originally compiled from C-SPAN sources by Kathleen Ahrens. Available via the NLTK corpora collection.

Felipe Almeida and Geraldo Xexéo. 2019. Word embeddings: A survey. arXiv preprint arXiv:1901.09069.

Lou Burnard, Syd Bauman, and 1 others. 2014. TEI P5: Guidelines for Electronic Text Encoding and Interchange. Text Encoding Initiative Consortium.

Judit Freixa. 2022. Causes of terminological variation. In Theoretical Perspectives on Terminology, pages 399-420. John Benjamins Publishing Company.

Goran Glavaš, Robert Litschko, Sebastian Ruder, and Ivan Vulić. 2019. How to (properly) evaluate cross-lingual word embeddings: On strong baselines, comparative analyses, and some misconceptions. In Proceedings of the 57th Annual Meeting of the Association for Computational Linguistics, pages 710-721, Florence, Italy. Association for Computational Linguistics.

Marissa Griesel and Mampaka Mojapelo. 2022. Multilingual linguistic terminology. SADiLaR Language Resource Repository, License: Creative Commons Attribution 4.0 license.

Open Data Handbook. Machine readable.

Kathleen Heugh and Christopher Stroud. 2019. Multilingualism in South African Education: A Southern Perspective, page 216-238. Studies in English Language. Cambridge University Press.

AI Terminologies in African Languages Contributors. 2025. Ai terminologies in african languages dataset. https://github.com/google-research-datasets/ssa-ai-terminologies/.Version 2025-07-14. Licensed under CC BY-SA 4.0.

Pratik Joshi, Sebastin Santy, Amar Budhiraja, Kalika Bali, and Monojit Choudhury. 2020. The state and fate of linguistic diversity and inclusion in the nlp world. In Proceedings of the 58th Annual Meeting of the Association for Computational Linguistics, pages 6282-6293.

David D. Lewis. 1997. Reuters-21578, distribution 1.0. http://kdd.ics.uci.edu/databases/reuters21578/reuters21578.html. ApteMod version, widely used benchmark corpus for text categorization.

Vukosi Marivate, Isheanesu Dzingirai, Fiskani Ella Banda, Lastrucci Richard, THAPELO SINDANE, Keabetswe Madumo, Kayode Olaleye, Abiodun Modupe, Unarine Leo Netshifhefhe, Herkulaas MvE Combrink, Mohlatlego Nakeng, and Matome Brilliant Ledwaba. 2025. Mafoko companion dataset for mafoko open multilingual terminologies paper.

Wilhelmina Nekoto, Vukosi Marivate, Tshinondiwa Matsila, Timi Fasubaa, Taiwo Fagbohungbe, Solomon Oluwole Akinola, Shamsuddeen Muhammad, Salomon Kabongo Kabenamualu, Salomey Osei, Freshia Sackey, Rubungo Andre Niyongabo, Ricky Macharm, Perez Ogayo, Orevaoghene Ahia, Musie Meressa Berhe, Mofetoluwa Adeyemi, Masabata Mokgesi-Selinga, Lawrence Okegbemi, Laura Martinus, and 28 others. 2020. Participatory research for low-resourced machine translation: A case study in African languages. In Findings of the Association for Computational Linguistics: EMNLP 2020, pages 2144-2160, Online. Association for Computational Linguistics.

Department of Arts and Culture. 2003. National language policy framework. Accessed: 2025-04-19.

Department of Higher Education and Training. 2020. Language policy framework for public higher education institutions. https://www.dhet.gov.za/SiteAssets/Policy%20Frameworks/LanguagePolicyFramework.pdf. Government Gazette No. 43860, 30 October 2020. Effective from 1 January 2022.

C. Okorie and M. Omino. 2024. Licensing African Datasets. [Online]. Available: https://www.licensingafricandatasets.com [Accessed: Jun. 30, 2025].

Daniël Jacobus Prinsloo and Gilles-Maurice De Schryver. 2001. Corpus applications for the african languages, with special reference to research, teaching, learning and software. Southern African Linguistics and Applied Language Studies, 19(1-2):111-131.

Jenalea Rajab, Anuoluwapo Aremu, Everlyn Asiko Chimoto, Dale Dunbar, Graham Morrissey, Fadel Thior, Luandrie Potgieter, Jessico Ojo, Atnafu Lambebo Tonja, Maushami Chetty, and 1 others. 2025. The esethu framework: Reimagining sustainable dataset governance and curation for low-resource languages. arXiv preprint arXiv:2502.15916.

Sebastian Ruder, Ivan Vulić, and Anders Søgaard. 2019. A survey of cross-lingual word embedding models. Journal of Artificial Intelligence Research, 65:569-631.

Elsabé Taljard. 2015. Collocations and grammatical patterns in a multilingual online term bank. Lexikos, 25:387-402.

Elsabé Taljard, Danie Prinsloo, and Michelle Goosen. 2022. Creating electronic resources for african languages through digitisation: a technical report. Journal of the Digital Humanities Association of Southern Africa, 4(01).

University of Pretoria. 2019. Open educational resource term bank (oertb). Accessed: 2025-07-25.

Shyam Upadhyay, Manaal Faruqui, Chris Dyer, and Dan Roth. 2016. Cross-lingual models of word embeddings: An empirical comparison. In Proceedings of the 54th Annual Meeting of the Association for Computational Linguistics (Volume 1: Long Papers), pages 1661-1670.

Mark D Wilkinson, Michel Dumontier, IJsbrand Jan Aalbersberg, Gabrielle Appleton, Myles Axton, Arie Baak, Niklas Blomberg, Jan-Willem Boiten, Luiz Bonino da Silva Santos, Philip E Bourne, and 1 others. 2016. The fair guiding principles for scientific data management and stewardship. Scientific data, 3(1):1-9.

Tianyang Zhong, Zhenyuan Yang, Zhengliang Liu, Ruidong Zhang, Yiheng Liu, Haiyang Sun, Yi Pan, Yiwei Li, Yifan Zhou, Hanqi Jiang, Junhao Chen, and Tianming Liu. 2024. Opportunities and challenges of large language models for low-resource languages in humanities research. Preprint, arXiv:2412.04497. ArXiv preprint.
