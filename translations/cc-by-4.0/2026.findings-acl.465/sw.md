> Machine translation (sw) of "NSL-MT: Linguistically Informed Negative Samples for Efficient Machine Translation in African Low-Resource Languages" by Mamadou K. Keita, Christopher Homan, Huy Le, https://aclanthology.org/2026.findings-acl.465/, licensed Creative Commons Attribution 4.0 International (https://creativecommons.org/licenses/by/4.0/). Translation by Ernst van Gassen (Arktos AI Lab), made with open models (fix-deepseek-v4-pro, glossary, madlad-7b, opus-mt, qwen3.6-27b, rescue-deepseek-v4-pro); checked against the original by automated review, and sentences with errors were replaced by another open-model translation; not reviewed by a human; changes were made.

## NSL-MT: Sampuli hasi zenye taarifa za lugha kwa ajili ya kutafsiri kwa ufanisi kwa mashine katika lugha za Afrika zenye rasilimali chache

Mamadou K. Keita, Christopher Homan, Huy Le

**Taasisi**  
Mamadou K. KEITA1, Christopher Homan1, Huy Le1  
1Rochester Institute of Technology

## Muhtasari

Tunawasilisha tafsiri ya mashine ya kujifunza nafasi hasi (NSL-MT), mbinu ya mafunzo kwa lugha zenye rasilimali duni, ambayo huongeza data sambamba chache kwa ukiukaji uliozalishwa kisintetiki wa sarufi ya lugha lengwa na kuadhibu kwa uwazi modeli inapotoa uwezekano mkubwa kwa matokeo haya yasiyo sahihi kisarufi. NSL-MT inatoa maboresho katika misingi yote tuliyoijaribu, ikijumuisha ongezeko la 3-12% la BLEU kwa modeli zinazofanya vizuri na ongezeko la 56-89% kwa modeli zinazokosa msaada mzuri wa awali. Aidha, NSL-MT inatoa kizidishi cha ufanisi wa data cha mara 5: mafunzo kwa mifano 1,000 yanalingana au kuzidi mafunzo ya kawaida kwa mifano 5,000. Hivyo basi, NSL-MT inatoa mbinu mbadala ya mafunzo yenye ufanisi wa data kwa mazingira ambapo data sambamba ni chache.

## 1 Utangulizi

Kwa lugha zenye rasilimali nyingi, ambapo mamilioni ya sentensi sambamba zinapatikana kwa mafunzo, tafsiri ya mashine ya neva (MT) katika miaka ya hivi karibuni imeona maendeleo ya ajabu (Zhang na Zong, 2020). Kwa bahati mbaya, lugha nyingi zaidi ya 7K+ duniani hazina rasilimali nyingi za mafunzo, huku jozi za sentensi 15K zikiwa kikomo cha kivitendo. Kwa lugha hizi zenye rasilimali chache, kukusanya data sambamba ni ghali (Magueresse na wenzake, 2020). Hata hivyo, utaalamu wa lugha mara nyingi upo kwa namna ya wazungumzaji asilia ambao wanaweza kueleza kanuni za sarufi. Hali hii inaakisi uhalisia kwa mamia ya lugha za Kiafrika, za kiasili, na za wachache duniani kote. Aidha, nyingi za lugha hizi zipo katika mazingira ya kijamii-lugha ambapo lugha za 'kikoloni' zenye rasilimali nyingi hutawala mawasiliano rasmi na elimu (UN, 2023), jambo ambalo linaacha idadi kubwa ya watu, mara nyingi wenye ujuzi mdogo wa kusoma na kuandika, wakishindwa kupata taarifa muhimu katika lugha zao za asili.

p01-01.png

Kielelezo 1: Ulinganisho wa ufanisi wa data kati ya mafunzo ya Kawaida na NSL-MT katika ukubwa tofauti wa seti ya mafunzo. NSL-MT inafikia utendaji wa juu katika ukubwa wote wa data, huku faida kubwa zaidi za kiulinganifu zikitokea katika ukubwa mdogo zaidi wa data.

Katika utafiti huu tunauliza: je, tunaweza kutumia maarifa dhahiri ya lugha ili kufidia upungufu wa data sambamba?

Katika mafunzo ya kawaida ya MT ya neva, modeli zinaweza, kwa data ya kutosha, kujifunza mipaka kati ya matokeo yanayokubalika na yasiyokubalika kwa kuangalia mifumo ya usambazaji. Katika mazingira yenye rasilimali chache, ujifunzaji huu usio wazi unashindwa. Modeli hukutana na mifano michache mno ili kuweza kutofautisha kwa uhakika mifumo ya kisarufi na kelele. Hii husababisha makosa ya kipekee, kama vile mpangilio wa maneno wa lugha chanzo unaowekwa kwenye lugha lengwa, mofolojia inayotumika kwa lugha lengwa, au maneno ya kazi yanayoingizwa kwenye lugha lengwa.

Ili kukabiliana na changamoto hizi, tunapendekeza tafsiri ya mashine ya kujifunza nafasi hasi (NSL-MT), mbinu inayofundisha modeli kwa uwazi kile kisichopaswa kuzalishwa. NSL-MT inatunga mavumbuzi mawili:

Kwanza, inazalisha mifano hasi ngumu inayoongozwa kiisimu. Mbinu za kujifunza kwa kulinganisha (Chen et al., 2020; Gao et al., 2021) kwa kawaida huchukua sampuli hasi kutoka kwa usambazaji wa mafunzo au kutumia uongezaji wa jumla. Hasi hizi mara nyingi ziko mbali na mipaka ya uamuzi, na hutoa ishara dhaifu ya kujifunza. Kinyume chake, mifano yetu inazalishwa ili kuanguka karibu na mpaka wa uamuzi na kuonyesha makosa ya kipekee yanayopatikana katika MT ya rasilimali chache.

Pili, inabadilisha lengo la mafunzo badala ya usambazaji wa data zoezi (chanya). Mbinu za ujalizaji data kama vile tafsiri-ya-nyuma au ufafanuzi-upya huunda mifano chanya ya ziada huku zikidumisha malengo ya kawaida ya uwezekano mkubwa zaidi (Qumar et al., 2025; Mallinson et al., 2017; Sennrich et al., 2016).

Tunachangia:

NSL-MT, mbinu ya mafunzo ambayo husimba vizuizi vya kiisimu kama adhabu zenye uzito wa ukali katika dhima ya kubaini kasoro, ikifundisha modeli kuepuka matokeo batili kiisimu. Misimbo yote itafunguliwa kwa umma baada ya kukubaliwa.

Majaribio yanayoonyesha, miongoni mwa mambo mengine, kwamba NSL-MT:

hutoa maboresho thabiti katika usanifu nne wa modeli na faida za juu kama 89% katika alama ya BLEU kwa modeli ambazo hazina msaada wa awali kwa lugha lengwa, na faida kubwa ingawa za wastani zaidi kwa modeli nyingine.

inatoa kizidishi cha ufanisi wa data cha mara 5, yaani, mafunzo na NSL-MT kwenye mifano 1K yanalingana au kuzidi mafunzo ya kawaida kwenye mifano 5K.

## 2 Kazi Zinazohusiana

Mbinu za awali za tafsiri ya mashine ya lugha zenye rasilimali chache zililenga kuhamisha mafunzo kutoka lugha yenye rasilimali nyingi (Zoph et al., 2016) au mafunzo ya lugha nyingi ambayo hushiriki uwakilishi katika familia za lugha (Aharoni et al., 2019). Mbinu hizi huboresha juu ya misingi ya lugha moja lakini hukwama wakati lugha chanzi na lugha lengwa zinatofautiana kitipolojia (Muller et al., 2022). Kazi yetu inashughulikia kikwazo hiki kwa kusimba kwa uwazi tofauti za kimuundo kati ya lugha kama vizuizi hasi.

Modeli za hivi karibuni za lugha nyingi zilizofunzwa awali zinaonyesha uhamishaji mzuri kati ya lugha. Modeli ya mT5 (Xue et al., 2021) hufunza awali kwa lugha 101 kwa kutumia lengo la utabiri wa kifungu kilichofichwa, wakati NLLB (Team et al., 2022) hufunza kwa lugha 200 kwa kutumia mchanganyiko wa data sambamba na tafsiri-nyuma. AfriMT5 (Adelani et al., 2022) hubobea katika mafunzo ya awali ya lugha nyingi kwa lugha za Afrika. Modeli hizi hutoa vianzio imara, lakini bado zinahitaji uboreshaji ili kufikia utendaji mzuri kwenye lugha zenye rasilimali chache. Tunaonyesha kuwa NSL-MT inaboresha ufanisi wa uboreshaji katika usanifu tofauti wa modeli.

Mbinu za ujalizaji data huunda mifano ya mafunzo sintetiki ili kuongeza ukubwa halisi wa seti ya data. Tafsiri-nyuma huzalisha sentensi za chanzo kutoka kwa data ya lugha moja lengwa, huku ufafanuzi upya ukiunda tafsiri mbadala za sentensi sambamba zilizopo (Qumar et al., 2025; Mallinson et al., 2017; Sennrich et al., 2016). Mbinu hizi hubadilisha usambazaji wa mafunzo na kudumisha malengo ya kawaida ya uwezekano mkubwa zaidi. NSL-MT inatofautiana kimsingi kwa kurekebisha lengo la mafunzo lenyewe ili kujumuisha ushahidi hasi. Aidha, tafsiri-nyuma inahitaji modeli thabiti za mwelekeo wa kinyume ambazo hazipo kwa lugha nyingi zenye rasilimali chache. NSL-MT inahitaji tu maarifa ya kiisimu, ambayo wazungumzaji asilia wanaweza kutoa.

Ujifunzaji wa ulinganishi umethibitika kuwa bora kwa ujifunzaji wa uwakilishi na uchakataji wa lugha asilia (Gao et al., 2021; Chen et al., 2020). Mbinu hizi hujifunza kwa kutofautisha mifano chanya na hasi katika nafasi ya upachikaji. Zina ufanisi hasa katika kujifunza mapendeleo ya binadamu, lakini kufanya hivyo kunahitaji maoni kutoka kwa binadamu (Hejna et al., 2024), rasilimali ghali kiasi. NSL-MT inashiriki kanuni ya msingi ya kujifunza kutokana na ushahidi hasi lakini hufanya kazi katika kiwango cha sentensi badala ya kiwango cha uwakilishi. Ambapo mbinu linganishi huzalisha hasi kupitia sampuli nasibu au ujalizaji data, NSL-MT hutegemea ukiukaji wa kiisimu uliolengwa, ikitengeneza hasi ngumu zinazoshughulikia kipekee aina za kushindwa zinazojulikana. Tofauti hii inathibitika kuwa muhimu kwa mazingira yenye rasilimali chache, ambapo hasi nasibu huthibitika kuwa hazitoshi au zenye madhara kwa ishara ya kujifunza.

Mafunzo yanayoimarishwa na maoni ya wanadamu (RLHF) hutumika sana kwa kupatanisha modeli za lugha na mapendeleo ya wanadamu (Ouyang et al., 2022). Mbinu za RLHF, kama vile uboreshaji wa upendeleo wa moja kwa moja (DPO) au ΦPO (Rafailov et al., 2024; Azar et al., 2023), hufunza modeli za thawabu kuhusu hukumu za wanadamu za ubora wa matokeo, kisha hutumia thawabu hizi kuboresha modeli za uzalishaji. Mbinu hii inashiriki lengo la NSL-MT la kufundisha modeli kile isichopaswa kuzalisha. Hata hivyo, RLHF inahitaji kukusanya hukumu za wanadamu kwa kiwango kikubwa, jambo ambalo ni ghali kiasi, hasa kwa lugha zenye rasilimali chache. NSL-MT hutoa njia mbadala ya vitendo kwa kusimba vikwazo vya lugha ambavyo vingekuwa ghali kujifunza kutoka kwa maoni ya binadamu. Ambapo RLHF hujifunza kutokana na mapendeleo ya binadamu yasiyo wazi, NSL-MT husimba kanuni za kiisimu zilizo wazi.

Kazi ya uhawilishaji kati ya lugha imechunguza jinsi tipolojia ya kiisimu inavyoathiri mafanikio ya uhawilishaji. Tafiti zinaonyesha kuwa ufanano wa kisintaksia unatabiri ufanisi wa uhawilishaji vizuri zaidi kuliko uhusiano au ukaribu wa kijiografia (Blaschke et al., 2025; Lin et al., 2019). Matokeo haya yanawiana na utafiti wetu wa uondoaji vipengele wa aina ya vikwazo, ambao unaonyesha kuwa kategoria tofauti za ukiukaji huchangia kwa namna tofauti katika lugha mbalimbali kulingana na sifa zao za kitipolojia. Matokeo yetu yanathibitisha kuwa uhawilishaji bora unahitaji uangalifu wa wazi kwa tofauti za kimuundo kati ya lugha chanzi na lugha lengwa.

Utafiti wa urekebishaji wa maelekezo umeonyesha kuwa maelezo ya kazi na maonyesho huboresha utendaji wa modeli (modeli za lugha) kwenye kazi za matumizi (Wei et al., 2022). Kazi hii inaonyesha thamani ya ubainishaji wa wazi wa kazi zaidi ya ujifunzaji wa ruwaza zisizo wazi. NSL-MT inatumia kanuni sawa kwa ubora wa tafsiri kwa kubainisha kwa uwazi ni nini kinachojumuisha matokeo yasiyo sahihi. Wakati urekebishaji wa maelekezo huziambia modeli nini cha kufanya, NSL-MT huziambia modeli nini pia kisifanyike.

## 3 NSL-MT

NSL-MT ni mbinu ya mafunzo, na utekelezaji wa dhana ya Principled Learning (PrL) (Keita et al., 2025), ambayo hufundisha kwa uwazi modeli za tafsiri nini kisizalishwe. NSL-MT huongeza data sambamba kwa mifano hasi iliyozalishwa kisintetiki ambayo inakiuka vikwazo maalum vya kiisimu. Modeli hujifunza kuweka uwezekano mdogo kwa ukiukaji huu, hivyo kuboresha uelewa wake wa muundo sahihi wa lugha lengwa.

Kanuni ya msingi: Mafunzo mengi ya MT ya neva huboresha modeli ili kuongeza uwezekano wa tafsiri sahihi. Hata hivyo, ukadiriaji wa uwezekano mkubwa pekee hautoi dalili yoyote ya wazi kuhusu kile ambacho modeli inapaswa kuepuka. NSL-MT hushughulikia pengo hili kwa kuanzisha lengo pinzani ambalo linaadhibu modeli kwa kuweka uwezekano mkubwa kwa matokeo batili ya kiisimu.

## 3.1 Uzalishaji wa Ukiukaji

Kwa kila jozi ya sentensi sambamba (x, y) katika seti ya mafunzo, tunazalisha seti ya mifano hasi V(y) = {v<sub>1</sub>, v<sub>2</sub>, . . . , v<sub>k</sub>} ambapo kila v<sub>i</sub> ni toleo lililoharibika la y linalokiuka kanuni mahususi za kisarufi au kimiundo za lugha lengwa. Tunafafanua aina tatu za ukiukaji:

Ukiukwaji wa kimorfolojia huharibu muundo wa ndani wa maneno. Kwa lugha zisizo na jinsia ya kisarufi, tunaongeza viashiria vya jinsia vya mtindo wa lugha yenye rasilimali nyingi (Kifaransa katika kesi yetu). Kwa lugha zenye mifumo ya ngeli, tunaweka viambishi vya ngeli visivyo sahihi. Kwa uundaji wa wingi, tunabadilisha viashiria mahususi vya lugha na -s ya wingi ya Kifaransa. Ukiukaji huu unalenga mifumo ya upatanifu ambayo modeli zenye rasilimali chache mara nyingi hushindwa kujifunza kutoka kwa mifano chanya pekee.

Ukiukaji wa kisintaksia hubadilisha mpangilio na mahusiano ya kimiundo. Tunatumia mabadiliko ya mpangilio wa maneno ambayo yanaweka mifumo ya SVO ya Kifaransa kwenye lugha za SOV au VSO. Tunahamisha vivumishi kutoka kwenye nafasi yao sahihi ya baada ya jina kwenda kwenye nafasi ya kabla ya jina inayotumika kwa kawaida katika Kifaransa. Tunabadilisha vihusishi vya nyuma kwa vihusishi vya mbele vya Kifaransa. Ukiukaji huu huzuia modeli kurejea kwenye sintaksi ya lugha chanzo kwa chaguo-msingi.

Ukiukaji wa msamiati huleta chaguo zisizofaa za msamiati. Sisi huingiza vibainishi vya Kifaransa ambapo lugha lengwa hutumia viambishi tamati. Tunaongeza vitenzi visaidizi vya Kifaransa ambapo lugha lengwa hutumia mifumo tofauti ya uwekaji alama. Tunatumia mifumo ya ukanushi ya Kifaransa badala ya mbinu za ukanushi za lugha lengwa. Ukiukaji huu unashughulikia uingiliaji kutoka kwa mifumo ya lugha chanzo yenye rasilimali nyingi.

Kila aina ya ukiukaji t hubeba uzito wa ukali unaohusishwa s<sub>t</sub> ∈ [0, 1] unaoakisi athari yake katika ufahamu. Tunapeana ukali wa juu kwa ukiukaji unaovunja kimsingi upatanifu wa kisarufi (s<sub>t</sub> = 1.0) na ukali wa chini kwa ukiukaji unaoathiri mtindo lakini kuhifadhi maana ya msingi (s<sub>t</sub> = 0.6).

## 3.2 Lengo la Mafunzo

NSL-MT inachanganya ishara chanya na hasi za kujifunza katika lengo moja. Kwa kundi la mafunzo lenye tafsiri sahihi na ukiukaji uliotengenezwa, tunahesabu

p03-01.png

ambapo α ni kigezo cha juu cha uzani.

Algorithm 1 Mafunzo ya NSL-MT

p04-01.png

Tunafafanua hasara chanya kama kawaida:

p04-02.png

ambapo θ inawakilisha vigezo vya modeli.

Kwa mifano hasi, tunataka modeli ipe uwezekano mdogo kwa matokeo yasiyo sahihi kisarufi. Hili linafanywa kwa kupunguza uwezekano wa logi (ulio na uzito wa ukali) wa ukiukaji:

p04-03.png

ambapo s(v) ni uzito wa ukali wa ukiukaji v. Ukali wa juu unamaanisha adhabu kali zaidi wakati modeli inapopenda matokeo mabaya.

## 3.3 Utekelezaji

Algorithm 1 inawasilisha utaratibu wa mafunzo wa NSL-MT. Kwa kila mfano wa mafunzo, tunazalisha ukiukaji ili kuzuia modeli kukariri mfuatano maalum ulioharibika. Tunachukua sampuli ya idadi ya ukiukaji kwa usawa kati ya 3 na 5 kwa kila mfano chanya, na kuunda uwiano wa 3:1 hadi 5:1 wa mifano hasi kwa mifano chanya.

Tunatekeleza jenereta za ukiukaji kama mifumo inayotegemea kanuni inayoweka maarifa ya kiisimu kuhusu mifumo ya makosa ya kawaida. Kila jenereta inachukua sentensi sahihi lengwa y na kutoa toleo lililoharibika v pamoja na alama yake ya ukali s. Jenereta hufanya kazi kwa njia ileile kwa ingizo fulani na aina ya ukiukaji, lakini tunatanguliza unasibu kwa kuchukua sampuli ya ukiukaji gani wa kutumia na kwa mpangilio upi.

Wakati wa mafunzo, tunachanganya mifano chanya na hasi ndani ya kila kundi ili kuzuia modeli isijifunze mifumo inayotegemea nafasi. Tunatumia mbinu za kawaida kama vile upunguzaji wa mwinuko na upashaji joto wa kiwango cha ujifunzaji ili kuhakikisha uboreshaji thabiti.

## 4 Majaribio na Matokeo

Tunachunguza maswali yafuatayo.

RQ1. Je, kanuni dhahiri za hasi zilizowekwa katika dhima ya kubaini kasoro huboresha ubora wa tafsiri ya rasilimali chache ikilinganishwa na mafunzo ya kawaida ya uwezekano mkubwa?

RQ2. Je, ufanisi wa NSL-MT unatofautiana vipi na ukubwa wa data za mafunzo, na katika kizingiti gani NSL-MT hutoa faida ya juu zaidi kiulinganifu?

RQ3. Ni aina zipi za vikwazo vya kiisimu vinavyochangia zaidi katika ubora wa tafsiri?

Tunabuni majaribio yetu ili kuakisi hali halisi za tafsiri zenye rasilimali chache. Tunazingatia mazingira ambapo data sambamba iliyo na maelezo ni chache (si zaidi ya jozi 15,000 za sentensi) na gharama ya kuunda korasi za ziada za sambamba ni ghali. Hata hivyo, wazungumzaji wa lugha mbili wanaoelewa lugha chanzi na lugha lengwa wanaweza kukusanya kanuni za kisarufi na mifumo ya makosa ya kawaida katika muda wa saa chache.

Ili kuthibitisha NSL-MT chini ya hali hizi, tunachagua lugha tatu zinazozungumzwa Afrika Magharibi: Zarma (familia ya Nilo-Saharan), Bambara (familia ya Mande), na Fulfulde (familia ya Atlantic-Congo). Tulifanya majaribio zaidi kwa Kiingereza hadi lugha za Afrika (tazama Sehemu C).

## 4.1 Mpangilio wa Majaribio

Seti za Data Tunatumia seti ya data ya maelekezo ya vikoa vingi, InstructLR (Keita et al., 2026). Seti ya data ina benchmark 3 za mifano 50,000 kwa kila moja ya lugha zetu tatu na kila maelekezo yana tafsiri yake ya Kifaransa. Kwa kila lugha, tunatoa jozi 15,000 za sentensi za maelekezo kwa mafunzo, jozi 500 kwa uthibitishaji, na jozi 1,000 kwa upimaji. Tunahakikisha hakuna mwingiliano kati ya mgawanyo na modeli zote zinafunzwa kwenye seti zilezile zilizochaguliwa.

Modeli Tunatathmini NSL-MT kwenye modeli nne za tafsiri ya lugha nyingi zinazoshughulikia usanifu tofauti:

NLLB-200-distilled-600M (Team et al., 2022): Modeli yenye vigezo 600M iliyofunzwa kwenye lugha 200 Tunaboresha toleo lililochujwa kwenye lugha zetu lengwa.

AfriMT5-base (Adelani et al., 2022): Modeli ya kisimbuzi-kifumbuzi yenye vigezo 300M iliyofunzwa awali kwenye lugha 17 za Afrika.

mT5-base (Xue et al., 2021): Toleo la lugha nyingi la T5 lenye vigezo 580M lililofunzwa awali kwenye lugha 101 kwa kutumia uundaji wa lugha kwa kuficha.

mT5-small: Toleo la mT5 lenye vigezo 300M. Tunajumuisha modeli hii ili kupima ufanisi wa NSL-MT kwenye usanifu mdogo.

Mipangilio ya mafunzo imeelezewa kwa kina katika sehemu A.

## 4.2 Matokeo

Jedwali 1 linawasilisha utendaji wa NSL-MT ikilinganishwa na mafunzo ya kawaida katika modeli na lugha zote. NSL-MT inazidi mafunzo ya kawaida katika vipimo vyote vya tathmini na usanifu wa modeli.

NSL-MT inaleta maboresho katika usanifu wote wa modeli. Kwa NLLB-200, ambayo tayari inafanya vizuri kutokana na mafunzo yake ya awali kwa kiwango kikubwa, NSL-MT inatoa maboresho ya wastani lakini yenye faida kutoka 3.5% hadi 11.7% ya uboreshaji wa BLEU. Kwa AfriMT5-base, ambayo inaonyesha utendaji wa wastani wa msingi, NSL-MT inatoa maboresho kuanzia 56.5% hadi 89.2% ya uboreshaji wa BLEU. Kwa mT5-base na mT5-small, ambazo zinakabiliwa na changamoto kwenye lugha hizi zenye rasilimali chache bila NSL-MT, maboresho ni makubwa zaidi.

Ukubwa wa uboreshaji unalingana kinyume na utendaji wa msingi. Modeli ambazo tayari zinatafsiri vizuri zinafaidika kidogo kutoka kwa NSL-MT, huku modeli zinazotoa tafsiri duni bila NSL-MT zikionyesha mafanikio.

Katika vipimo vyote, BLEU inaonyesha maboresho makubwa zaidi ya kiulinganifu, ikifuatiwa na chrF++, na kisha COMET. BLEU hupima ulinganifu kamili wa n-gramu na hivyo inathibitika kuwa nyeti hasa kwa makosa ya kisarufi ambayo NSL-MT inalenga. chrF++ hufanya kazi katika kiwango cha herufi na inaonyesha maboresho madogo lakini bado yapo. COMET, ambayo inategemea uwakilishi wa semantiki uliojifunza, inaonyesha mafanikio thabiti lakini ya wastani zaidi.

Tathmini ya Kibinadamu Wazungumzaji asilia wawili wa kujitolea kwa kila moja ya lugha za Zarma na Bambara walitathmini kwa upofu sampuli 50 za nasibu. Kwa kila sampuli, wafafanuzi walichagua tafsiri waliyoipendelea, matokeo ya msingi au ya NSL-MT, na kukadiria uhakika kwa kipimo cha 1-5 (1=hakuna uhakika, 5=uhakika mkubwa).

Jedwali la 2 linaonyesha kwamba, kwa kila lugha, wafafanuzi wote wawili walipendelea matokeo ya NSL-MT kwenye sampuli zote (Cohen's κ = 1.000, p < 0.001). Wastani wa ukadiriaji wa uhakika ulizidi 4.0/5.0 kwa lugha zote mbili, huku upatanifu baina ya wafafanuzi ukiwa 79.5% kwa ulinganifu kamili na 93.2% ndani ya pointi ±1. Alama kamili ya uwiano katika lugha zote inahesabiwa haki na ukweli kwamba kwa sampuli chache, modeli za msingi zilitoa matokeo "yasiyo sahihi" sana, wakati mwingine hata yasiyosomwa; ilhali NSL-MT ilitoa matokeo, ingawa si sahihi kabisa, yanayokubalika ikilinganishwa na modeli za msingi.

## 4.3 Utafiti wa Uondoaji Vipengele

Tunafanya utafiti wa uondoaji vipengele ili kubaini ni kategoria zipi za vizuizi vya kiisimu zinachangia zaidi utendaji wa NSL-MT. Tunafunza modeli za AfriMT5-base kwa kutumia ukiukaji wa kimofolojia pekee, ukiukaji wa kisintaksia pekee, au ukiukaji wa msamiati pekee, na kulinganisha hizi na mkabala kamili wa NSL-MT unaochanganya kategoria zote tatu.

Jedwali la 3 linawasilisha matokeo. Kila aina ya kizuizi kivyake inashinda modeli ya msingi, ikithibitisha kwamba kategoria zote tatu hutoa ishara muhimu ya kujifunza. Hata hivyo, mchango wa kiulinganifu unatofautiana kulingana na lugha.

Kwa Kizarma, ukiukaji wa msamiati unatoa mchango mkubwa zaidi wa pekee (+12.4 BLEU), ukifuatiwa na ukiukaji wa kimofolojia (+11.6 BLEU) na ukiukaji wa kisintaksia (+7.0 BLEU). Mtindo huu unaakisi utegemezi wa Kizarma kwenye chembe na visaidizi, uliothibitishwa na seti yetu ya kanuni.

Kwa Kibambara, ukiukaji wa kisintaksia unatawala (+11.7 BLEU), ukizidi ule wa kimofolojia (+7.7 BLEU) na wa msamiati (+3.7 BLEU).

Kwa Kifulfulde, ukiukaji wa kimofolojia unachangia zaidi (+13.9 BLEU), ukiukaji wa msamiati pia unasaidia (+11.5 BLEU), huku ukiukaji wa kisintaksia ukitoa manufaa madogo (+0.7 BLEU).

Mbinu kamili ya NSL-MT inayochanganya aina zote za vikwazo inazidi aina yoyote pekee, ikiwa na mafanikio kuanzia 4.1 hadi 7.3 BLEU juu ya aina bora zaidi ya kikwazo pekee. Athari hii ya kujumlisha inaonyesha kwamba kategoria tofauti za ukiukaji zinakamata vipengele vinavyokamilishana vya sifa za kiisimu.

## 4.4 Uchambuzi wa Ufanisi wa Data

Tunachunguza jinsi utendaji wa NSL-MT unavyokua na ukubwa wa data za mafunzo. Tunafunza modeli za AfriMT5-base kwa kutumia sentensi sambamba 100, 500, 1,000, na 5,000 kwa mafunzo ya kawaida na NSL-MT. Kielelezo cha 1 kinapanga mikondo ya kujifunza kwa lugha zote tatu katika vipimo vyote vitatu.

p06-01.png

Jedwali la 1: Matokeo makuu yakilinganisha mafunzo ya msingi na NSL-MT katika usanifu wa modeli nne kwenye lugha tatu za Afrika. Tunafunza modeli zote kwa sentensi sambamba 15,000. ∆ inaonyesha uboreshaji wa kiulinganifu ((NSL-MT − msingi) / msingi × 100%).

p06-02.png

Jedwali la 2: Tathmini ya kibinadamu inayoonyesha upendeleo kwa NSL-MT dhidi ya msingi wa NLLB katika sampuli 50 kwa kila lugha, ikiwa na ukadiriaji wa imani ya juu. Upatanifu kamili wa wafafanuzi: 79.5%, ndani ya ±1: 93.2%. *** p < 0.001

NSL-MT inafanya vizuri zaidi kuliko mafunzo ya kawaida katika kila ukubwa wa data kwa lugha zote na vipimo vyote. Faida ya NSL-MT inaongezeka kadri data inavyopungua. Katika mifano 100, mafunzo ya kawaida yanazalisha alama za BLEU karibu na sifuri (0.01-0.04), wakati NSL-MT inafikia 0.55-3.38 BLEU, ikiwakilisha mafanikio ya pointi 0.5-3.3. Katika mifano 500, NSL-MT inatoa mafanikio ya pointi 5.7-8.1 za BLEU. Kwa mifano 1,000, NSL-MT inafikia BLEU 13.55-15.15 ikilinganishwa na 3.12-7.23 kwa mafunzo ya kawaida, ikiwakilisha maboresho ya pointi 8.3-11.0. Kwa mifano 5,000, NSL-MT inadumisha faida kubwa kwa mafanikio ya pointi 17.8-21.4 za BLEU.

Jedwali la 4 linakadiria ufanisi wa data wa NSL-MT kwa kulinganisha utendaji katika ukubwa tofauti wa data. NSL-MT yenye mifano 1,000 inalingana au kuzidi mafunzo ya kawaida yenye mifano 5,000 kwa Zarma katika vipimo vyote. Kwa Bambara na Fulfulde, NSL-MT yenye mifano 1,000 inafikia 76-90% ya utendaji wa mafunzo ya kawaida kwa mifano 5,000. Ugunduzi huu unaonyesha kuwa NSL-MT inatoa kizidishi cha ufanisi wa data cha mara 5 kwa maneno ya vitendo.

Mikondo ya kujifunza inafichua kuwa faida za NSL-MT zinabaki hata data inapoongezeka. Wakati uboreshaji unapungua, pengo kati ya NSL-MT na mafunzo ya kawaida linaendelea kupanuka. Kwa mifano 15,000, NSL-MT bado ina utendaji bora kuliko mafunzo ya kawaida kwa tofauti ya pointi 17.3-18.8 za BLEU.

## 4.5 Uchambuzi wa Usanifu Mtambuka

Tunachunguza ikiwa maboresho ya NSL-MT yanatumika katika usanifu mbalimbali wa modeli kwa kukokotoa uwiano kati ya faida za NSL-MT katika modeli nne zilizojaribiwa. Kwa kila lugha na kipimo, tunakokotoa vigawo vya uwiano vya Pearson kati ya ukubwa wa maboresho yaliyozingatiwa kwa jozi tofauti za modeli.

Matokeo yanaonyesha uwiano imara chanya (wastani r = 0.82, p < 0.01) kati ya maboresho katika usanifu mbalimbali. Lugha zinazonufaika zaidi kutoka NSL-MT kwenye usanifu mmoja huwa na tabia ya kunufaika zaidi pia kwenye usanifu mwingine. Ugunduzi huu unapendekeza kuwa NSL-MT inazingatia zaidi sifa za kiisimu badala ya kutojali usanifu.

Pia tunaona ubaguzi mmoja: mT5-small inaonyesha maboresho makubwa ikilinganishwa na modeli kubwa zaidi. Tunahusisha muundo huu na ugumu ulioongezeka wa kujifunza mifumo changamano ya kiisimu kwa uwezo mdogo wa modeli. NSL-MT hutoa thamani kubwa wakati modeli haiwezi kujifunza mifumo kwa urahisi kupitia ujifunzaji usio dhahiri pekee.

## 4.6 Uchambuzi wa Makosa

Tunachanganua kwa mikono tafsiri 100 zilizochukuliwa kwa nasibu kutoka kwa modeli ya AfriMT5-base kwa kila lugha, tukilinganisha makosa katika mafunzo ya kawaida dhidi ya NSL-MT. Tunaainisha makosa katika kategoria za kimofolojia (upatanifu, unyambulishaji), kisintaksia (mpangilio wa maneno, muundo wa vishazi), ya msamiati (uteuzi usiofaa wa neno), na semantiki (uhifadhi wa maana).

NSL-MT inapunguza makosa ya kimofolojia kwa 73% kwa wastani katika lugha zote, ikiwa na upunguzaji mkubwa zaidi (81%) kwa Kifulfulde. Makosa ya kisintaksia yanapungua kwa 68% kwa wastani, ikiwa na upunguzaji mkubwa zaidi (76%) kwa Kibambara. Makosa ya msamiati yanapungua kwa 61% kwa wastani, ikiwa na upunguzaji mkubwa zaidi (69%) kwa Kizarma. Makosa ya semantiki yanaonyesha mabadiliko madogo (upunguzaji wa 3%), ikionyesha kuwa NSL-MT inaboresha umbo bila kupoteza maana.

p07-01.png

Jedwali 3: Utafiti wa uondoaji vipengele unaoonyesha mchango wa aina tofauti za vikwazo. Tunafunza modeli zote kwa sentensi 15,000 sambamba kwa kutumia AfriMT5-base. Kila safu inawakilisha mafunzo kwa aina maalum ya kikwazo pekee, isipokuwa Full NSL-MT inayotumia vikwazo vyote.

p07-02.png

Jedwali 4: Ulinganisho wa ufanisi wa data unaoonyesha kuwa NSL-MT yenye mifano michache inalingana au inakaribia mafunzo ya Kawaida yenye data mara 5 zaidi.

Uchambuzi wa makosa unathibitisha kuwa NSL-MT inawezesha modeli kuepuka mifumo halisi ya makosa tunayoadhibu wakati wa mafunzo, huku ikidumisha usahihi wa semantiki kwa maandishi chanzi.

## 5 Mjadala

Katika sehemu hii, tunachunguza athari za matokeo kutoka kwa majaribio yetu na kuchunguza mifumo inayosababisha ufanisi wa NSL-MT.

Kwa Nini NSL-MT Inafanya Kazi NSL-MT inafanikiwa kwa sababu inashughulikia hali mahususi ya kushindwa kwa mifumo ya MT ya neva. Mafunzo ya kawaida ya uwezekano mkubwa huboresha modeli ili kutoa tafsiri zilizozingatiwa lakini haitoi taarifa dhahiri kuhusu kile kinachounda tafsiri batili. Katika mazingira yenye rasilimali nyingi, modeli hujifunza kwa njia isiyo dhahiri kuepuka makosa kwa kukutana na mifano chanya ya kutosha inayofafanua mipaka ya kukubalika kisarufi. Katika mazingira yenye rasilimali chache, mafunzo haya yasiyo dhahiri hushindikana kwa sababu data za mafunzo hukosa ufunikaji unaohitajika kuweka mipaka iliyo wazi.

NSL-MT hufanya mipaka hii kuwa wazi. Kwa kuzalisha ukiukaji unaolenga mifumo ya makosa inayojulikana, tunatoa ushahidi hasi ambao ungehitaji data sambamba mara makumi zaidi ili kujifunza kwa njia isiyo wazi. Modeli iliyofunzwa kwa mifano chanya 15,000 huenda isione kamwe idadi ya kutosha ya matukio ya mpangilio sahihi wa kivumishi-nomino ili kukisia kanuni kwa uhakika. Hata hivyo, kukabiliwa na ukiukaji wazi 60,000 wa mpangilio wa kivumishi-nomino, ukiukaji 4 kwa kila mfano chanya, hutengeneza ishara ya kujifunza isiyo na utata.

Utaratibu wa uzani wa ukali ni muhimu kwa ufanisi wa NSL-MT. Si makosa yote yana umuhimu sawa kwa mawasiliano. Ukiukaji wa upatanifu wa jinsia katika lugha zisizo na jinsia ya kisarufi huwakilisha makosa ya kimsingi ya kategoria ambayo huharibu ufahamu kwa ukali. Ukiukaji wa uingizaji wa vibainishi hutengeneza matokeo magumu lakini kwa ujumla yanayoeleweka. Kwa kupima ukiukaji kulingana na athari zake kwa maana, NSL-MT huongoza modeli kuweka kipaumbele kuepuka makosa huku ikivumilia mikengeuko midogo ya kimtindo inapohitajika.

Athari za Lugha Mahususi Utafiti wa uondoaji vipengele unaonyesha kuwa aina tofauti za vizuizi huchangia kwa namna tofauti katika lugha mbalimbali. Zarma hunufaika zaidi kutokana na vizuizi vya msamiati kwa sababu ya utegemezi wake mkubwa kwenye chembe na visaidizi ili kueleza mahusiano ya kisarufi. Bambara inaonyesha mafanikio makubwa zaidi kutokana na vizuizi vya kisintaksia kwa sababu mpangilio wake thabiti wa maneno wa SOV unatofautiana na mifumo ya Kifaransa ya SVO. Fulfulde inaonyesha maboresho makubwa kutokana na vizuizi vya kimofolojia.

Mifumo hii inathibitisha motisha yetu ya kinadharia kwa NSL-MT. Mbinu hiyo hufanya kazi vizuri zaidi inapolenga tofauti mahususi za kimuundo kati ya lugha chanzi na lugha lengwa.

Ufanisi wa Data Matokeo kuhusu ufanisi wa data yanaonyesha mifumo miwili tofauti ya ufanisi wa NSL-MT. Katika ukubwa mdogo sana wa data (mifano 100-500), NSL-MT huzuia kushindwa kabisa kwa mafunzo. Bila NSL-MT, modeli hutoa matokeo yasiyoshikamana kwa sababu hazina ishara ya kutosha kutambua ruwaza za kimsingi. NSL-MT hutoa muundo unaowezesha kujifunza hata kutokana na mifano chanya midogo.

Katika ukubwa wa wastani wa data (mifano 1,000-5,000), NSL-MT huharakisha muunganiko kuelekea suluhisho ambazo mafunzo ya kawaida yangefikia hatimaye kwa data zaidi. Kizidishi cha ufanisi wa data cha mara 5 tunachokiona katika mifano 1,000 kinawakilisha kizingiti cha vitendo ambapo NSL-MT hufanya miradi ambayo hapo awali haikuwezekana iweze kutekelezeka. Kukusanya sentensi 5,000 sambamba kunaweza kugharimu maelfu ya dola, huku kuunda kanuni 20 za kiisimu kunahitaji saa za mashauriano ya mzungumzaji asilia.

Katika ukubwa mkubwa wa data (mifano 15,000+), NSL-MT inaendelea kuboresha utendaji lakini faida ya kiulinganifu inapungua. Ruwaza hii inapendekeza kuwa NSL-MT kimsingi inafidia data za mafunzo zisizotosha badala ya kubadilisha kimsingi kile ambacho modeli zinaweza kujifunza. Kwa kuzingatia data sambamba isiyo na kikomo, mafunzo ya kawaida yanaweza hatimaye kufikia utendaji wa NSL-MT. Hata hivyo, data sambamba isiyo na kikomo bado haiwezekani, kwa sasa, kwa lugha nyingi zenye rasilimali chache.

Ujumlishaji wa Usanifu Mtambuka NSL-MT unaboresha tofauti zote nne za usanifu zilizojaribiwa, na ukubwa wa vigezo. NLLB-200 inanufaika kidogo zaidi kwa sababu mafunzo yake ya awali ya lugha nyingi tayari yanakamata mifumo mingi kati ya lugha. AfriMT5 inanufaika kwa sababu mafunzo yake ya awali yanahusu lugha za Afrika lakini hayana kiwango cha NLLB. Vibadala vya mT5 vinanufaika zaidi kutoka kwa NSL-MT.

Ruwaza hii ya ujumlishaji inaonyesha kuwa ufanisi wa NSL-MT unategemea zaidi sifa za kiisimu za kazi ya utafsiri kuliko uchaguzi mahususi wa usanifu. Mbinu hiyo inafanya kazi kwa kutoa taarifa ambazo modeli zinahitaji lakini haziwezi kuzitoa kwa urahisi kutoka kwa mifano chanya pekee na seti ndogo ya mafunzo. Usanifu wowote unaotumia ujifunzaji wa msingi wa mwinuko kuboresha uwezekano utafaidi kutokana na vikwazo hasi vilivyobainishwa wazi.

NSL-MT inaruhusu maendeleo ya MT kwa lugha ambapo mbinu za jadi hushindwa kutokana na ukosefu wa data za kutosha. Mbinu hiyo inahitaji rasilimali mbili: korasi ndogo sambamba na wazungumzaji asilia wanaoweza kuunda kanuni za kisarufi. Rasilimali ya kwanza inapatikana kwa mamia ya lugha lakini ni ndogo sana kwa mafunzo bora. Rasilimali ya pili inapatikana kwa maelfu ya lugha lakini bado haitumiki ipasavyo na mbinu za sasa.

Uwekezaji wa muda kwa utekelezaji wa NSL-MT unabaki kuwa mdogo. Kuunda vizalishaji vya ukiukaji kwa lugha tatu katika utafiti wetu kulihitaji takriban saa 15 za mashauriano ya wanaisimu pamoja na saa 10 za upangaji programu (kama hakuna zana ya AI iliyotumika). Uwekezaji huu unazalisha zana zinazoweza kutumika tena ambazo zinatumika kwa modeli yoyote ya tafsiri. Kinyume chake, kukusanya sentensi 10,000 za ziada sambamba kungehitaji wiki za muda wa mtafsiri na kugharimu maelfu ya dola.

## 6 Hitimisho

Tunatanguliza ujifunzaji wa nafasi hasi, mbinu ya mafunzo inayofundisha modeli za tafsiri nini zisitoe kwa kuongeza data sambamba ya kawaida kwa ukiukaji unaozingatia isimu. NSL-MT inashughulikia kizuizi cha msingi cha mafunzo ya uwezekano mkubwa katika mazingira yenye rasilimali chache: modeli hupokea taarifa kubwa kuhusu tafsiri sahihi lakini hakuna taarifa dhahiri kuhusu tafsiri zisizo sahihi. Kwa kuzalisha mifano hasi inayokiuka vizuizi maalum vya kisarufi, NSL-MT hutoa ishara thabiti ya ujifunzaji ambayo vinginevyo ingehitaji data sambamba iliyo mara makumi zaidi. Majaribio yetu kuhusu tafsiri ya Kifaransa kwenda Kiafrika yanaonyesha kuwa NSL-MT inaboresha utendaji katika usanifu tofauti wa modeli. NSL-MT inatoa manufaa katika hali zenye ukomo mkubwa wa data, ikitoa kizidishi cha ufanisi wa data cha mara 5 kwa mifano 1,000 ya mafunzo. Matokeo haya yanasisitizwa zaidi na matokeo ya lugha zetu za Kiingereza kwenda Kiafrika yaliyofanywa kwa mifano michache zaidi. Mbinu hiyo inathibitika kuwa na ufanisi zaidi kwa aina za vizuizi vinavyolenga tofauti maalum za kimuundo kati ya lugha chanzi na lugha lengwa, na inathibitisha kuwa maarifa ya kiisimu yaliyosimbwa kama vizuizi hasi huwezesha ujifunzaji wenye ufanisi zaidi.

## 7 Mapungufu

Tunakiri mapungufu kadhaa ya kazi yetu yanayopendekeza mwelekeo wa utafiti wa baadaye.

Ubora wa Jenereta ya Ukiukaji Ufanisi wa NSL-MT unategemea ubora wa jenereta za ukiukaji. Jenereta zetu hujumuisha maarifa ya kiisimu yaliyopatikana kupitia maelezo ya sarufi na ushauri wa mzungumzaji asilia. Hata hivyo, maarifa haya bado hayajakamilika. Tunalenga mifumo ya makosa ya kawaida lakini hatuwezi kuorodhesha ukiukaji wote unaowezekana wa sarufi ya lugha lengwa. Seti za ukiukaji za kina zaidi zinaweza kuboresha utendaji wa NSL-MT zaidi, lakini kuziunda kunahitaji uchambuzi wa kina zaidi wa kiisimu.

Ufunikaji wa Lugha Tunatathmini NSL-MT kwa lugha 6 pekee. Hatutumii "benchmark" zozote "kubwa/zinazojulikana" (k.m., FLORES, n.k.) kwa sababu haziendani na muktadha wetu wa mipangilio ya rasilimali chache. Lugha nyingi katika benchmark hizi ni lugha zenye rasilimali nyingi, na hazilingani na muktadha wetu. Hata hivyo, tunakubali kwamba hilo ni udhaifu kwa kuwa 'njia inayokubalika kwa kawaida' ni kufunika benchmark zaidi.

Wigo wa Tathmini Tunategemea hasa vipimo vya kiotomatiki na tathmini ya kibinadamu kutathmini ubora wa tafsiri. Ingawa BLEU, chrF++, na COMET zinahusiana na maamuzi ya binadamu, hazinasi vipengele vyote vya utoshelevu wa tafsiri. COMET hasa hutumia mawakilishi yaliyojifunzwa ambayo yanaweza kushindwa kufafanua kwa ukamilifu tofauti za semantiki za lugha zenye rasilimali chache. Zaidi ya hayo, tathmini ya kibinadamu ya kiwango kidogo ilibuniwa kimakusudi kama inavyoelezwa katika sehemu ya 4.2 ili kuakisi mazingira ya rasilimali chache. Tunakubali kwamba hili linaweza kuonekana kama upungufu, hasa likitazamwa kupitia lenzi inayozingatia rasilimali nyingi.

Gharama ya Ukokotoaji ya NSL-MT huongeza muda wa mafunzo kwa takriban mara 4 kutokana na mifano hasi ya ziada katika kila kundi. Gharama hii ya ziada inabaki kuwa inaweza kudhibitiwa kwa majaribio ya utafiti lakini inaweza kuleta changamoto kwa matukio ya kiwango kikubwa. Mchakato wa kuzalisha ukiukaji wenyewe unahitaji hesabu ndogo lakini unaleta utata wa kihandisi.

Ujumlishaji Zaidi ya Tafsiri Tunaonyesha ufanisi wa NSL-MT kwa tafsiri ya mashine lakini hatutathmini utumikaji wake kwa kazi nyingine za uzalishaji wa lugha asilia. Kanuni ya msingi ya kujifunza kutoka kwa mifano hasi inapaswa kuhamishwa kwa kazi kama vile ufupishaji wa maandishi, uzalishaji wa mazungumzo, au usahihishaji wa makosa ya kisarufi. Hata hivyo, kazi hizi zinaweza kuhitaji mikakati tofauti ya ukiukaji kuliko ile tunayotumia kwa tafsiri.

## Maelezo

1 Hili linachochea mkazo wetu katika kutafsiri kutoka lugha zenye rasilimali nyingi kwenda lugha zenye rasilimali chache, badala ya kinyume chake, kwani tafsiri hiyo inawezesha upatikanaji mpana wa habari.

2 Kifaransa kimechaguliwa kwa sababu lugha zilizoshughulikiwa katika utafiti wetu zinaishi pamoja nacho. Nchi zinazozungumza lugha hizi zina Kifaransa kama sehemu au lugha rasmi pekee.

3 Kwa mazingira ya rasilimali chache, haturejelei idadi ndogo ya wasemaji, bali upatikanaji wa rasilimali. Kwa hiyo, hakuna haja ya kufanya majaribio kwenye lugha za Afrika zenye rasilimali nyingi. Lugha zilizochaguliwa ni zenye rasilimali chache kweli.

## Marejeo

David Ifeoluwa Adelani and 1 others. 2022. A few thousand translations go a long way! leveraging pre-trained models for african news translation. In Proceedings of NAACL-HLT, pages 3053–3070.

Roee Aharoni, Melvin Johnson, and Orhan Firat. 2019. Massively multilingual neural machine translation. In Proceedings of NAACL-HLT, pages 3874–3884.

Mohammad Gheshlaghi Azar, Mark Rowland, Bilal Piot, Daniel Guo, Daniele Calandriello, Michal Valko, and Rémi Munos. 2023. A general theoretical paradigm to understand learning from human preferences. Preprint, arXiv:2310.12036.

Verena Blaschke, Masha Fedzechkina, and Maartje ter Hoeve. 2025. Analyzing the effect of linguistic similarity on cross-lingual transfer: Tasks and experimental setups matter. Preprint, arXiv:2501.14491.

Isaac Caswell, Elizabeth Nielsen, Jiaming Luo, Colin Cherry, Geza Kovacs, Hadar Shemtov, Partha Talukdar, Dinesh Tewari, Baba Mamadi Diane, Djibrila Diane, Solo Farabado Cissé, Koulako Moussa Doumbouya, Edoardo Ferrante, Alessandro Guasoni, Christopher Homan, Mamadou K. Keita, Sudhamoy DebBarma, Ali Kuzhuget, David Anugraha, and 7 others. 2025. Smol: Professionally translated parallel data for 115 under-represented languages. Preprint, arXiv:2502.12301.

Ting Chen, Simon Kornblith, Mohammad Norouzi, and Geoffrey Hinton. 2020. A simple framework for contrastive learning of visual representations. In International Conference on Machine Learning, pages 1597–1607. PMLR.

Tianyu Gao, Xingcheng Yao, and Danqi Chen. 2021. Simcse: Simple contrastive learning of sentence embeddings. In Proceedings of the 2021 Conference on Empirical Methods in Natural Language Processing, pages 6894–6910.

Joey Hejna, Rafael Rafailov, Harshit Sikchi, Chelsea Finn, Scott Niekum, W. Bradley Knox, and Dorsa Sadigh. 2024. Contrastive preference learning: Learning from human feedback without rl. Preprint, arXiv:2310.13639.

Mamadou K. Keita, Sebastien Diarra, Christopher M Homan, and Seydou Diallo. 2026. InstructLR: A scalable approach to create instruction dataset for under-resourced languages. In Proceedings of the 7th Workshop on African Natural Language Processing (AfricaNLP 2026), pages 17–36, Rabat, Morocco. Association for Computational Linguistics.

Mamadou K. Keita, Christopher Homan, and Sebastien Diarra. 2025. R2t: Rule-encoded loss functions for low-resource sequence tagging. Preprint, arXiv:2510.13854.

Yu-Hsiang Lin, Chian-Yu Chen, Jean Lee, Zirui Li, Yuyan Zhang, Mengzhou Xia, Shruti Rijhwani, Junxian He, Zhisong Zhang, Xuezhe Ma, and 1 others. 2019. Choosing transfer languages for cross-lingual learning. In Proceedings of ACL, pages 3125–3135.

Alexandre Magueresse, Vincent Carles, and Evan Heetderks. 2020. Low-resource languages: A review of past work and future challenges. Preprint, arXiv:2006.07264.

Jonathan Mallinson, Rico Sennrich, and Mirella Lapata. 2017. Paraphrasing revisited with neural machine translation. In Proceedings of EACL, pages 881–893.

Benjamin Muller, Deepanshu Gupta, Siddharth Patwardhan, Jean-Philippe Fauconnier, David Vandyke, and Sachin Agarwal. 2022. Languages you know influence those you learn: Impact of language characteristics on multi-lingual text-to-text transfer. Preprint, arXiv:2212.01757.

Long Ouyang, Jeffrey Wu, Xu Jiang, and 1 others. 2022. Training language models to follow instructions with human feedback. Advances in Neural Information Processing Systems, 35:27730–27744.

Kishore Papineni and 1 others. 2002. Bleu: a method for automatic evaluation of machine translation. In Proceedings of ACL, pages 311–318.

Maja Popović. 2017. chrf++: words helping character n-grams. In Proceedings of WMT, pages 612–618.

Syed Matla Ul Qumar, Muzaffar Azim, and S. M. K. Quadri. 2025. Enhancing low-resource neural machine translation with decoding-based data augmentation. International Journal of Information Technology.

Rafael Rafailov, Archit Sharma, Eric Mitchell, Stefano Ermon, Christopher D. Manning, and Chelsea Finn. 2024. Direct preference optimization: Your language model is secretly a reward model. Preprint, arXiv:2305.18290.

Ricardo Rei and 1 others. 2020. Comet: A neural framework for mt evaluation. In Proceedings of EMNLP, pages 2685–2702.

Rico Sennrich, Barry Haddow, and Alexandra Birch. 2016. Improving neural machine translation models with monolingual data. In Proceedings of ACL, pages 86–96.

NLLB Team and 1 others. 2022. No language left behind: Scaling human-centered machine translation. arXiv preprint arXiv:2207.04672.

UN. 2023. Why indigenous languages matter. United Nations.

Jason Wei, Maarten Bosma, Vincent Y Zhao, Kelvin Guu, Adams Wei Yu, Brian Lester, Nan Du, Andrew M Dai, and Quoc V Le. 2022. Finetuned language models are zero-shot learners. International Conference on Learning Representations.

Linting Xue and 1 others. 2021. mt5: A massively multilingual pre-trained text-to-text transformer. Proceedings of NAACL-HLT, pages 483–498.

JiaJun Zhang and ChengQing Zong. 2020. Neural machine translation: Challenges, progress and future. Science China Technological Sciences, 63(10):2028–2050.

Barret Zoph, Deniz Yuret, Jonathan May, and Kevin Knight. 2016. Transfer learning for low-resource neural machine translation. In Proceedings of EMNLP, pages 1568–1575.

## A Mipangilio ya Majaribio

Mpangilio wa Mafunzo Tunafunza modeli zote kwa vipindi 3 vya mafunzo kwa kutumia ukubwa wa kundi wa 16 na urefu wa juu wa mfuatano wa vipashio msingi 128. Tunatumia kiboreshaji cha AdamW chenye kiwango cha ujifunzaji cha 2 × 10<sup>−5</sup> na upashaji joto wa mstari katika hatua 500. Tunaweka uzani wa NSL-MT α = 0.7 kulingana na majaribio ya awali kwenye seti ya uthibitishaji. Tunakata miinuko kwa kiwango cha juu cha 1.0 ili kuhakikisha uthabiti wa mafunzo. Kwa mafunzo ya NSL-MT, tunazalisha ukiukaji 3-5 kwa kila mfano chanya, na hivyo kuunda uwiano wa takriban 4:1 wa mifano hasi dhidi ya mifano chanya katika kila kundi.

Tunatekeleza jenereta za ukiukaji kwa kila lugha lengwa kwa kuzingatia maelezo ya kiisimu na mashauriano ya mzungumzaji asilia. Kila jenereta husimba ukiukaji wa kanuni maalum 15-20 unaohusu kategoria za kimofolojia, kisintaksia, na za msamiati. Tunaweka uzani wa ukali kuwa 1.0 kwa ukiukaji wa upatanifu, 0.9 kwa ukiukaji wa mpangilio wa neno, 0.8 kwa ukiukaji wa nafasi ya kivumishi, na 0.7 kwa ukiukaji wa uingizaji wa vibainishi na visaidizi.

Vipimo vya Tathmini Tunaripoti vipimo vitatu ili kutathmini ubora wa tafsiri: BLEU (Papineni et al., 2002), chrF++ (Popović, 2017), COMET (Rei et al., 2020).

Pia tunakokotoa vipindi vya kujiamini vya 95% kwa kutumia sampuli tena za bootstrap kwa marudio 1,000 kwa alama za BLEU na chrF++. Kwa COMET, tunaripoti alama iliyokokotolewa katika mifano yote ya jaribio.

## B Uchambuzi wa Vigezo vya Juu

Tunafanya majaribio ya ziada ili kutathmini uthabiti wa NSL-MT kwa chaguzi za vigezo vya juu. Majaribio haya yanatumia lugha ya Zarma na AfriMT5-base iliyofunzwa kwa mifano 5,000 kwa vipindi 3 vya mafunzo. Tunachunguza vigezo viwili muhimu vya juu: uzani hasi α na uwiano wa ukiukaji.

## B.1 Unyeti wa Alpha

Kigezo cha juu cha uzani hasi α katika Mlinganyo 2 kinadhibiti umuhimu wa mifano hasi katika lengo la mafunzo. Tunajaribu thamani nne: α ∈ {0.3, 0.5, 0.7, 0.9} ili kubaini unyeti wa NSL-MT kwa kigezo hiki.

Jedwali la 5 linawasilisha matokeo. Utendaji wa NSL-MT unasalia imara katika thamani tofauti za α, huku alama za BLEU zikitofautiana kwa pointi 0.54 pekee (27.13-27.67) na alama za chrF++ zikitofautiana kwa pointi 0.21 (43.87-44.08). Alama za COMET zinaonyesha uthabiti sawa, zikianzia 0.7512 hadi 0.7535. Utendaji huu unaonyesha kuwa ufanisi wa NSL-MT hautegemei lazima urekebishaji sahihi wa α.

Faida nzuri ya viwango vya chini vya α (0.3-0.5) juu ya viwango vya juu (0.9) inapendekeza kuwa adhabu kali kupita kiasi ya mifano hasi inaweza kuharibu utendaji kidogo. Hata hivyo, tofauti zinabaki ndani ya vipindi vya kujiamini, ikionyesha kuwa α yoyote ∈ [0.3, 0.9] inazalisha matokeo ya ushindani. Tulichagua α = 0.7 kwa majaribio yetu makuu kulingana na utendaji wa seti ya uthibitishaji, lakini matokeo haya yanaonyesha kuwa chaguzi mbadala zingezalisha matokeo yanayolingana.

p11-01.png

Jedwali la 5: Uchambuzi wa unyeti wa alpha kwenye Zarma kwa kutumia AfriMT5-base na mifano 5,000 ya mafunzo. Utendaji unabaki thabiti katika viwango tofauti vya α, ukibadilika kwa chini ya 2% katika vipimo vyote.

## B.2 Unyeti wa Uwiano wa Ukiukaji

Uwiano wa ukiukaji huamua ni mifano hasi ngapi inayoambatana na kila mfano chanya wakati wa mafunzo. Tunajaribu uwiano tatu kwa kubadilisha idadi ya ukiukaji unaozalishwa kwa kila mfano chanya: 2:1 (kuzalisha ukiukaji 1-2), 4:1 (kuzalisha ukiukaji 3-5, chaguo letu msingi), na 6:1 (kuzalisha ukiukaji 5-7).

Jedwali la 6 linaonyesha kwamba uwiano wa ukiukaji unaathiri kwa kiasi kikubwa ufanisi wa NSL-MT. Uwiano wa 2:1 unazalisha alama za chini (19.44 BLEU, 35.52 chrF++, 0.7188 COMET), ikipendekeza ishara hasi isiyotosha kwa ujifunzaji mzuri. Uwiano wa 4:1 unatoa utendaji wa wastani (27.11 BLEU, 43.71 chrF++, 0.7512 COMET), wakati uwiano wa 6:1 unafikia matokeo bora zaidi (30.69 BLEU, 47.64 chrF++, 0.7689 COMET).

Matokeo haya yanadhihirisha kwamba NSL-MT inanufaika kutokana na uwiano wa juu wa ukiukaji, huku uwiano wa 6:1 ukiboresha BLEU kwa 13.1% juu ya chaguo msingi la 4:1 na kwa 57.8% juu ya uwiano wa 2:1. Hii inapendekeza kwamba kuweka mifano wazi kwa mifano hasi tofauti zaidi kunaimarisha uwezo wao wa kutofautisha matokeo halali na batili. Hata hivyo, tunabainisha kwamba uwiano wa juu unaongeza gharama ya kikokotozi kwa uwiano. Uwiano wa 4:1 unawakilisha usawa wa kivitendo kati ya ufanisi na uokoaji wa rasilimali, ingawa watafiti wenye rasilimali za kutosha za kikokotozi wanaweza kunufaika kwa kutumia uwiano wa 6:1 au zaidi.

Pengo kati ya uwiano wa 2:1 na wa juu zaidi linaonyesha kuwa NSL-MT inahitaji kiwango cha chini cha mifano hasi ili kufanya kazi kwa ufanisi. Kukiwa na ukiukaji mchache sana, modeli inaweza isikumbane na ufunikaji wa kutosha wa mifumo ya makosa, hivyo kupunguza uwezo wa NSL-MT wa kuunda mipaka ya kisarufi iliyo wazi.

p11-02.png

Jedwali la 6: Uchanganuzi wa unyeti wa uwiano wa ukiukaji kwenye Kizarma kwa kutumia AfriMT5-base ikiwa na mifano 5,000 ya mafunzo. Uwiano wa juu wa ukiukaji hutoa ishara imara ya kujifunza, huku 6:1 ikifanya vizuri zaidi ya 4:1 kwa 13.1% BLEU na 2:1 kwa 57.8% BLEU.

## B.3 Mjadala

Majaribio haya yanaonyesha kuwa NSL-MT inatoa sifa za uthabiti zinazotamanika. Kigezo cha juu α kinaonyesha unyeti mdogo, hivyo kumruhusu mtu yeyote kuchagua thamani katika masafa [0.3, 0.9] bila urekebishaji makini. Uthabiti huu hurahisisha matumizi ya NSL-MT kwa jozi za lugha mpya ambapo data ya uthibitishaji inaweza kuwa chache.

Kinyume chake, uwiano wa ukiukaji unahitaji kuzingatiwa kwa makini zaidi. Matokeo yetu yanapendekeza kutumia uwiano wa angalau 4:1, huku 6:1 au zaidi ikitoa manufaa ya ziada wakati rasilimali za kikompyuta zinaruhusu. Mafanikio makubwa ya utendaji kutoka kwa uwiano wa juu yanathibitisha kanuni kuu ya NSL-MT: ushahidi hasi wa wazi huharakisha ujifunzaji, na ushahidi hasi zaidi huleta maboresho makubwa zaidi.

Pia tunaona kwamba matokeo haya yanaunga mkono matokeo yetu makuu. Uwiano wa 4:1 uliotumika katika majaribio yetu ya msingi unawakilisha chaguo la kihafidhina linalosawazisha ufanisi na tija. Matokeo makubwa zaidi katika 6:1 yanapendekeza kwamba maboresho yetu yaliyoripotiwa yanaweza 'kudharau' uwezo kamili wa NSL-MT wakati vikwazo vya kikokotozi vinaweza kudhibitiwa.

## C Majaribio Zaidi

Tuliendesha majaribio zaidi ili kuthibitisha vipengele visivyotegemea lugha. Tulichagua Kiingereza → lugha 3 za Afrika: Kiigbo, Kiganda, na Kiswahili. Tulichagua sehemu ya SMOLSENT ya seti ya data ya SMOL (Caswell et al., 2025). Sehemu hiyo ilikuwa na: safu 863 (baadhi zina sentensi nyingi) ambazo tuligawa katika 90% na 10%. Tulitumia mpangilio sawa kabisa na jaribio kuu katika sehemu ya 4, na tunaripoti alama za BLEU na Chrf++. Tulitumia NLLB, AfriMT5-base, na AfriMT5-base. Jedwali la 7 linawasilisha matokeo ya tafsiri kutoka Kiingereza kwenda Kiafrika.

NSL-MT inatoa maboresho katika jozi zote tatu za lugha kutoka Kiingereza kwenda Kiafrika na usanifu wa modeli. Kwa NLLB-200, Kiswahili kinaonyesha ongezeko kubwa zaidi huku BLEU ikiboreshwa kutoka 2.29 hadi 40.02 (+1648.0%). Igbo inaboreshwa kutoka 27.69 hadi 35.93 BLEU (+29.8%), wakati Luganda inaongezeka zaidi ya mara mbili kutoka 7.77 hadi 19.56 (+151.8%).

Kwa mT5-base na AfriMT5-base, alama za jumla zinasalia kuwa chini kutokana na usaidizi mdogo wa awali wa modeli hizo kwa lugha hizi, lakini faida za kiulinganifu zinasalia kuwa kubwa. mT5-base hupata maboresho kuanzia 113.3% hadi 7957.1% katika lugha mbalimbali, huku AfriMT5-base ikionyesha faida kutoka 71.9% hadi 3130.0%. Hata wakati utendaji wa jumla unasalia kuwa wa kawaida, NSL-MT hutoa maboresho yasiyopuuzika.

Aidha, ruwaza hiyo inalingana na matokeo yetu makuu kuhusu tafsiri ya Kifaransa kwenda Kiafrika (Sehemu ya 4). NSL-MT hutoa faida kubwa zaidi za kiulinganifu kwa lugha ambapo utendaji wa modeli za msingi ni duni zaidi (Kiswahili na Kiganda kwa modeli nyingi) na maboresho madogo lakini yapo pale ambapo modeli za msingi zinafanya kazi kwa kiwango cha wastani (Kiigbo kwa NLLB-200). Hii inathibitisha kuwa NSL-MT inatoa thamani kubwa zaidi pale ambapo modeli hazina maarifa ya kutosha yasiyo dhahiri ya muundo wa lugha lengwa.

## D Maelezo ya Uzalishaji wa Ukiukaji

Sehemu hii inaeleza jenereta za ukiukaji kwa kila moja ya lugha sita katika majaribio yetu. Kila jenereta husimba maarifa ya lugha kuhusu mifumo ya makosa ya kawaida inayotokea kutokana na mgongano kati ya lugha. Tunapanga ukiukaji katika makundi matatu: ya kimofolojia (yanayoathiri muundo wa ndani wa neno), ya kisintaksia (yanayoathiri mpangilio wa maneno na muundo wa vishazi), na ya msamiati (yanayoathiri uchaguzi wa msamiati na matumizi ya maneno ya kazi).

Usanifu wa Jenereta Kila jenereta ya ukiukaji inafuata usanifu wa kawaida. Ikipewa sentensi sahihi lengwa y, jenereta hutoa seti ya sentensi zilizoharibika V(y) kwa kutumia mabadiliko yanayotegemea kanuni. Kila badiliko linalenga sifa maalum ya kisarufi ya lugha lengwa. Jenereta hurejesha tuple za (vio-lated_text, violation_type, severity_weight) ambapo uzani wa ukali huanzia 0.6 hadi 1.0 kulingana na athari ya ukiukaji kwenye ufahamu.

Kwa kila mfano wa mafunzo, tunachukua sampuli ya ukiukaji 3-5 kutoka kwa aina za ukiukaji zilizopo. Sampuli hii inaleta tofauti katika ishara ya mafunzo huku ikidumisha ufunikaji thabiti wa mifumo ya makosa. Jenereta hufanya kazi "kwa njia isiyobadilika" kwa aina fulani ya ukiukaji lakini tunabadilisha bila mpangilio ni ukiukaji gani wa kutumia na kwa mpangilio gani.

## D.1 Ukiukaji wa Zarma

Zarma ni sehemu ya familia ya lugha ya Nilo-Saharan na inatofautiana na Kifaransa katika mpangilio wa maneno (SOV dhidi ya SVO), uwekaji wa kivumishi (baada ya nomino dhidi ya kabla ya nomino), na uashiriaji wa njeo (visaidizi dhidi ya unyambulishaji). Jedwali la 8 linawasilisha aina za ukiukaji pamoja na mifano.

## D.2 Ukiukaji wa Bambara

Bambara ni sehemu ya familia ya lugha ya Mande na ina mpangilio madhubuti wa maneno wa SOV, vihusishi vya nyuma (badala ya vihusishi vya mbele), na hutumia kiambishi tamati -w kwa uwingishaji. Jedwali la 9 linawasilisha aina za ukiukaji.

## D.3 Ukiukaji wa Fulfulde

Fulfulde ni sehemu ya familia ya lugha ya Atlantic-Congo na ina mfumo changamano wa ngeli wenye zaidi ya ngeli 20. Kila ngeli ina viambishi tamati tofauti vya umoja na wingi, na viashiria vya upatanifu lazima vilingane kati ya vibainishi, vivumishi, na vitenzi. Jedwali la 10 linawasilisha aina za ukiukaji.

p13-01.png

Jedwali la 7: Matokeo ya tafsiri ya Kiingereza kwenda Kiafrika katika modeli tatu.

p13-02.png

Jedwali la 8: Aina za ukiukaji wa Kizarma pamoja na mifano.

## D.4 Ukiukaji wa Kiswahili

Kiswahili ni sehemu ya familia ya lugha ya Kibantu na ina mfumo mpana wa ngeli wenye upatanifu unaozingatia ngeli kwenye vitenzi, vivumishi, na vimilikishi. Jedwali la 11 linawasilisha aina za ukiukaji.

## D.5 Ukiukaji wa Kiigbo

Igbo ni sehemu ya familia ya lugha ya Atlantic-Congo na ina upatanifu wa irabu, tofauti za toni, na miundo ya vitenzi mfululizo. Jedwali la 12 linawasilisha aina za ukiukaji.

## D.6 Ukiukaji wa Luganda

Luganda ni sehemu ya familia ya lugha ya Kibantu na inashiriki vipengele vingi na Kiswahili, ikiwemo upatanifu mpana wa ngeli na mofolojia ya vitenzi yenye kuambatanisha. Jedwali la 13 linawasilisha aina za ukiukaji.

## D.7 Miongozo ya Utekelezaji

Tunatekeleza kila jenereta ya ukiukaji kama darasa la Python lenye mbinu kwa kila aina ya ukiukaji. Jenereta hizo zinashiriki kiolesura cha pamoja: zikipewa jozi ya sentensi ya chanzo na lengwa, zinarejesha orodha ya tuple za (maandishi_yaliyokiukwa, aina_ya_ukiukaji, ukali).

Kila jenereta hutumia ukiukaji kupitia operesheni za ubadilishaji wa mifuatano ya herufi: ubadilishaji wa kiambishi tamati kwa ukiukaji wa kimofolojia, upangaji upya wa maneno kwa ukiukaji wa kisintaksia, na uingizaji/ufutaji wa maneno kwa ukiukaji wa msamiati. Tunatumia regex kutambua maeneo yanayowezekana ya ukiukaji na tunatumia mabadiliko tu wakati muundo lengwa unalingana.

Ili kuzuia ukiukaji wenye kasoro, tunajumuisha ukaguzi unaohakikisha: (1) maandishi yaliyokiukwa yanatofautiana na ya awali, (2) maandishi yaliyokiukwa si tupu, na (3) ukiukaji uleule hauonekani mara nyingi katika seti ya ukiukaji. Pia tunapunguza idadi ya ukiukaji kwa kila sentensi ili kuzuia uharibifu wa kupindukia ambao unaweza kufunika ishara ya kujifunza.

p14-01.png

Jedwali la 9: Aina za ukiukaji wa Kibambara pamoja na mifano.

Uzito wa ukali hupewa kulingana na uamuzi wa kiisimu kuhusu ni kiasi gani kila aina ya ukiukaji inaathiri ufahamu. Ukiukaji wa upatanifu (ngeli, jinsia, upatanifu wa vitenzi) hupokea uzani wa juu zaidi (1.0) kwa sababu unavuruga muundo wa kisarufi. Ukiukaji wa mpangilio wa maneno hupokea uzito wa juu (0.9) kwa sababu unaweza kubadilisha maana au kufanya sentensi zisiwe za kisarufi. Uingizaji wa maneno ya kazi hupokea uzani wa chini (0.6-0.7) kwa sababu hutoa matokeo yasiyo ya kawaida lakini mara nyingi yanaeleweka.

p15-01.png

Jedwali 10: Aina za ukiukaji wa Fulfulde pamoja na mifano.

p15-02.png

Jedwali 11: Aina za ukiukaji wa Kiswahili pamoja na mifano.

p16-01.png

Jedwali 12: Aina za ukiukaji wa Igbo pamoja na mifano.

p16-02.png

Jedwali 13: Aina za ukiukaji wa Luganda pamoja na mifano.
