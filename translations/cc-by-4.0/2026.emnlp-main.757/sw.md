> Machine translation (sw) of "AfriScience-MT: Towards Decolonizing Science in Africa through Text Translation" by Idris Abdulmumin, Tajuddeen Gwadabe, Shamsuddeen Hassan Muhammad, David Ifeoluwa Adelani, Nomonde Khalo, Ibrahim Said Ahmad, Abiodun Modupe, Anina Mumm, Sibusiso Biyela, Michelle Rabie, Johanna Havemann, Marek Rei, Jade Abbott, Vukosi Marivate, https://aclanthology.org/2026.emnlp-main.757/, licensed Creative Commons Attribution 4.0 International (https://creativecommons.org/licenses/by/4.0/). Translation by Ernst van Gassen (Arktos AI Lab), made with open models (fix-deepseek-v4-pro, fix-qwen3.5-397b, glossary, qwen3.6-27b, rescue-deepseek-v4-pro); checked against the original by automated review, and sentences with errors were replaced by another open-model translation; not reviewed by a human; changes were made.

## AfriScience-MT: Kuelekea Kuondoa Ukoloni katika Sayansi Barani Afrika kupitia Tafsiri ya Maandishi

Idris Abdulmumin, Tajuddeen Gwadabe, Shamsuddeen Hassan Muhammad, David Ifeoluwa Adelani, Nomonde Khalo, Ibrahim Said Ahmad, Abiodun Modupe, Anina Mumm, Sibusiso Biyela, Michelle Rabie, Johanna Havemann, Marek Rei, Jade Abbott, Vukosi Marivate

**Taasisi**  
Idris Abdulmumin1, Tajuddeen Gwadabe2, Shamsuddeen Hassan Muhammad3,  
David Ifeoluwa Adelani4,5, Nomonde Khalo6, Ibrahim Said Ahmad7, Abiodun Modupe1,  
Anina Mumm8, Sibusiso Biyela9, Michelle Rabie10, Johanna Havemann11, Marek Rei3,  
Jade Abbott12, Vukosi Marivate1,12  
1Data Science for Social Impact, University of Pretoria, 2Masakhane Research Foundation, 3Imperial College London,  
4Mila, McGill University, 5Canada CIFAR AI Chair, 6University of Cape Town, 7University of Wisconsin - Stevens Point,  
8Independent Consultant, 9University of South Africa, 10Independent Researcher, 11Access 2 Perspectives, 12Lelapa AI  
Contact: , 

## Muhtasari

Utawala wa lugha za kikoloni katika elimu na mawasiliano ya kisayansi barani Afrika unazuia jinsi mamia ya mamilioni ya wazungumzaji wa lugha za Afrika wanavyopata na kuzalisha maarifa ya kisayansi. Kikwazo kikuu ni ukosefu wa istilahi za kisayansi zilizoimarika katika lugha hizi. Tunawasilisha AfriScience-MT, korasi sambamba inayoshughulikia lugha sita za Afrika (Kiamhari, Kihausa, Kiganda, Kisotho cha Kaskazini, Kiyorùbá, na Kizulu) katika nyanja 11 za kisayansi. Watafsiri wa kitaalamu, wakifanya kazi na wawasilishaji wataalamu wa sayansi, walitafsiri muhtasari wa lugha rahisi wa makala za kisayansi katika kila lugha lengwa na kuunda istilahi mpya pale ambapo hakukuwa na yoyote. Tunapima mifumo ya tafsiri ya mashine na modeli kubwa za lugha katika mipangilio ya zero-shot, few-shot, na iliyofanyiwa fine-tuning. Matokeo yetu yanaonyesha kuwa modeli za chanzo funge zinafanya vizuri zaidi kuliko modeli zote za programu huria katika viwango vyote viwili vya sentensi na hati: GPT-5.4 na Gemini-3.1-Flash-Lite zinaongoza kwa wastani wa alama za COMET za kiwango cha sentensi za 68.3 na 68.0, mtawalia, na zinalingana kwa wastani wa COMET ya kiwango cha hati ya 48.3. Miongoni mwa mifumo huria, NLLB-1.3B iliyofanyiwa fine-tuning inafikia 67.3 katika kiwango cha sentensi, na TranslateGemma-12B inafikia 44.0 katika kiwango cha hati kwa ujifunzaji katika muktadha wa 1-shot. Tunatoa AfriScience-MT ili kusaidia upimaji na tafsiri ya kisayansi ya kiwango cha hati kwa lugha za Afrika.

## 1 Utangulizi

Bila kujua kusoma na kuandika katika lugha za umma, sayansi na teknolojia haziwezi kumilikiwa kiutamaduni na Waafrika – (wa Thiong'o, 1986)

Katika nchi nyingi za Afrika, lugha za kikoloni kama vile Kiingereza, Kifaransa, na Kireno hutumika kama lugha rasmi za elimu na mawasiliano ya kisayansi (Bamgbose, 2000), hali inayowatenga mamilioni ya wazungumzaji wa lugha za kiasili kupata maarifa ya kisayansi. Tafsiri imeibuka kama desturi ya kuondoa ukoloni ili kuziba pengo hili (Mazrui et al., 1998), ikiwa na mafanikio yaliyothibitishwa katika nyanja kama vile tiba na kilimo (Bamgbose, 2000; Alabi et al., 2025). Hata hivyo, ukosefu wa istilahi sanifu za kisayansi katika lugha za Afrika unakwamisha tafsiri sahihi ya dhana za kisayansi. Kwa mfano, Nekoto et al. (2020) waliripoti ugumu wa kutafsiri tafiti za COVID-19 kutokana na kukosekana kwa istilahi za kisayansi zilizoimarika katika lugha za Afrika.

Ili kuziba pengo hili, tunatanguliza AfriScience-MT, korasi sambamba iliyotengenezwa na wataalamu wa mawasiliano ya sayansi na watafsiri wa kitaalamu inayolenga kuondoa ukoloni katika sayansi barani Afrika kwa kutafsiri makala za kisayansi katika lugha sita za Afrika kutoka Magharibi (Kihausa, Kiyorùbá), Mashariki (Kiamhari, Kiganda), na Kusini (Kisotho cha Kaskazini, isiZulu) mwa Afrika. Wataalamu wa mawasiliano ya sayansi kwanza hutengeneza muhtasari wa makala 230 za upatikanaji wazi, na watafsiri wa kitaalamu kisha hutafsiri muhtasari huu huku wakitengeneza kwa pamoja istilahi za kisayansi katika lugha hizi.

Tunaeleza seti ya data ya AfriScience-MT na mchakato wa kuunda istilahi na kupima ubora wa tafsiri katika mazingira kadhaa, ikiwa ni pamoja na LLM za mfuatano-hadi-mfuatano na za dekoda-pekee (za chanzo-wazi na chanzo-fungwa) chini ya zero-shot, ujifunzaji katika muktadha, na uboreshaji. Tunagundua kwamba NLLB iliyoboreshwa, modeli ya encoder-decoder, inafika ndani ya COMET 1 ya GPT-5.4 na Gemini-3.1-Flash-Lite katika kiwango cha sentensi na inapita kila LLM ya uzani-wazi iliyoboreshwa. Kwa tafsiri ya kiwango cha hati, modeli mpya za umiliki zinaongoza, na LLM bora za uzani-wazi zinapita modeli za zamani za GPT-4o na Gemini-1.5-Flash. Pia tunagundua kwamba data mahususi ya kikoa ni muhimu na kwamba kusawazisha kikoa kwa njia bandia kunadhuru zaidi kuliko kunavyosaidia. Tunatoa AfriScience-MT na glosari za kisayansi za lugha mbili zilizotengenezwa kwa pamoja, ambazo tunaamini zitasaidia kuharakisha uondoaji wa ukoloni wa sayansi katika lugha za Afrika.

## 2 Kazi Zinazohusiana

Seti za data za Afrika kwa tafsiri ya mashine: Kujenga korasi sambamba kwa lugha za Afrika kwa muda mrefu kumekuwa changamoto kuu katika MT ya rasilimali chache, huku juhudi za awali zikitegemea uchimbaji wa wavuti na upatanishi wa kiotomatiki, kwa mfano, ParaCrawl (Bañón et al., 2020) na CCAligned (El-Kishky et al., 2020). Rasilimali hizi ziliendeleza MT ya Afrika, ingawa kulikuwa na usawazishaji wenye kelele na matatizo mengine ya ubora (Kreutzer et al., 2022). Abdulmumin et al. (2024) walibaini kutopatana na makosa katika kigezo cha tathmini cha FLORES ambacho kinaweza kuhatarisha uadilifu wa tathmini ya kazi zinazofuata.

Juhudi za hivi karibuni zinasisitiza tafsiri ya kibinadamu kwa ubora wa juu zaidi. Adelani et al. (2022a) walitengeneza MAFAND-MT, korasi ya sambamba iliyochaguliwa kwa mkono inayofunika lugha 21 za Afrika katika eneo la habari. Elmadany et al. (2024) waliunda Toucan ikiwa na kigezo cha AfroLingu-MT kinachoshughulikia lugha za Afrika 43 katika jozi za lugha 156, kuwezesha tafsiri ya nyingi-kwa-nyingi kati ya lugha za Afrika. Karibu zaidi na kazi yetu, Alabi et al. (2025) walitoa AfriDoc-MT, korasi ya kiwango cha hati kwa lugha tano za Afrika (Kiamhari, Kihausa, Kiswahili, Kiyorùbá, isiZulu) katika vikoa vya habari za afya na TEHAMA, ikiwa na zaidi ya sentensi sambamba 10,000 kwa kila jozi ya lugha. AfriScience-MT inakamilisha badala ya kuchukua nafasi ya AfriDoc-MT: tunashughulikia lugha za Afrika sita katika vikoa 11 vya STEM, zikipangiliwa katika kiwango cha sentensi na cha hati, na tunatoa faharasa za kisayansi za lugha mbili ambazo watafsiri walizijenga wakati wa kazi. Juhudi za kijamii za Masakhane, kama vile Nekoto et al. (2020) na Adelani et al. (2022b), zimeendeleza zaidi uga huu. Modeli kubwa za lugha nyingi pia zimeboresha ufunikaji, huku NLLB-200 (NLLB Team, 2024) ikisaidia lugha za Afrika 55.

Tafsiri ya Kisayansi katika lugha za Afrika: Rasilimali nyingi zilizopo za MT kwa lugha za Afrika hulenga maandiko ya madhumuni ya jumla au ya kidini (Akhbardeh et al., 2021; Kreutzer et al., 2022), na hakuna korasi ya STEM ya vikoa vingi inayopatikana hadharani kwa lugha za Afrika iliyopo kwa ufunikaji tunaolenga. Pengo hili lina athari zinazoonekana: wakati wa COVID-19, wahudumu wa afya vijijini walitatizika na miongozo ya matibabu isiyotafsiriwa (Nekoto et al., 2020), na wanafunzi wa STEM wanakabiliwa na changamoto za ufahamu wakati mafundisho yanategemea tu lugha za kikoloni (Prah, 2018). Tunashughulikia hili kwa kuanzisha seti ya data ya AfriScience-MT, korasi ya lugha nyingi ya tafsiri ya kisayansi katika taaluma kumi na moja za kisayansi katika lugha za Afrika, ikijumuisha istilahi zilizotengenezwa kwa ushirikiano kwa dhana zisizo na tafsiri sanifu.

Ufunikaji wa lugha za Afrika katika modeli zilizotathminiwa Nambari za zero-shot katika Jedwali 2, 3, na 5 huchanganya ukubwa wa modeli na mfiduo wa mafunzo ya awali kwa lugha za Afrika. Ufunikaji uliotangazwa hadharani unatofautiana: NLLB-200 inasaidia lugha 55 za Afrika kwa muundo (NLLB Team, 2024); checkpoints za familia ya Aya zinalenga lugha 101, zote sita zetu zikijumuishwa (Salamanca et al., 2026); AfriqueLLM imepata mafunzo zaidi baada ya mafunzo ya awali kwenye data za Afrika kwa uwazi (Yu et al., 2026); TranslateGemma ni toleo la Gemma lililobobea katika tafsiri (Google Translate Research Team et al., 2026; Team et al., 2024b). Visimbuaji vya wazi vya matumizi ya jumla (Llama-3 (Grattafiori et al., 2024), Gemma-2 (Team et al., 2024b)) havitangazi mchanganyiko wao wa lugha za Afrika, na modeli zilizofungwa hazitangazi uwepo wala kiasi cha data yoyote ya mafunzo ya awali ya Afrika. Uongozi wa zero-shot wa modeli funge katika Jedwali 3 na 5 kwa hiyo unaakisi ukubwa na mfiduo usiotangazwa, si ukubwa pekee.

## 3 Seti ya Data ya AfriScience-MT

## 3.1 Lugha na Chanzo cha Data

Seti ya data ya AfriScience-MT inashughulikia lugha sita za Afrika zinazowakilisha maeneo makuu na familia za lugha za Afrika Kusini mwa Jangwa la Sahara: Kihausa na Kiyoruba (Afrika Magharibi, lugha za Kiniger-Kongo), Kiganda (Afrika Mashariki, lugha za Kiniger-Kongo), Kiamhari (Afrika Mashariki, Kiafro-Asiatiki), na Kizulu na Kisotho cha Kaskazini (Afrika ya Kusini, lugha za Kiniger-Kongo). Lugha hizi zinazungumzwa na zaidi ya wazungumzaji asilia milioni 200 katika nchi 15 (Eberhard et al., 2025).

Tulichagua makala 230 za lugha ya Kiingereza zenye ufikiaji wazi kutoka kwa majukwaa matatu: AfricArXiv, Zenodo, na Lens.org, zikienea katika nyanja 11 za kisayansi: Kilimo, Biokemia, Baiolojia, Kemia, Sayansi ya Kompyuta, Uhandisi, Jiografia, Afya, Maarifa Asilia, Sosholojia, na Takwimu. Kanuni mbili ziliongoza uteuzi wa makala.

p03-01.png

Kielelezo cha 1: Mchakato wa kujenga korasi ya AfriScience MT: (1) uteuzi wa makala katika nyanja 11, (2) ufupishaji wa kiwango cha mtu wa kawaida na wawasilishaji wa sayansi, na (3) tafsiri katika lugha 6 za Afrika na watafsiri wa kitaalamu, ikizalisha korasi yenye ulinganifu mwingi ya sentensi 7,605 za Kiingereza zilizopangiliwa.

Umuhimu wa mada Tulipa kipaumbele makala zinazoleta istilahi mpya za kisayansi na kusaidia elimu na mawasiliano ya sayansi ya shahada ya kwanza, tukitenga 70% ya uteuzi kwa sayansi asilia za msingi (baiolojia, fizikia, tiba, na kemia) ili kushughulikia mapengo ya istilahi katika dhana za msingi za STEM.

Demografia ya waandishi Tulitumia kanuni za kuondoa ukoloni kwa kutoa kipaumbele kwa makala zenye waandishi wa kwanza wa Kiafrika, kuhakikisha utofauti wa utaifa wa waandishi katika maeneo ya Afrika, na uwakilishi wa kijinsia.

## 3.2 Mbinu ya Tafsiri ya Kisayansi

Hapo awali tulipendekeza tafsiri kamili ya makala za kisayansi na tukafanya warsha shirikishi kuwafunza watafsiri wa kitaalamu katika kuchakata maudhui ya kitaaluma ya kiufundi. Hata hivyo, tathmini ya baada ya mafunzo ilifichua kuwa tafsiri ya kisayansi ilihitaji muda mrefu zaidi kuliko tafsiri ya kikoa cha jumla, huku watafsiri wa kitaalamu wakiripoti ongezeko la hadi mara 10 katika muda wa kuchakata. Ili kukabiliana na hili, tulitumia mchakato wa hatua mbili: ufupishaji wa kitaalamu ukifuatiwa na tafsiri ya kitaalamu (Kielelezo 1).

Ufupishaji wa kitaalamu Mwasilishaji sayansi mtaalamu wa kikoa kwanza alitayarisha muhtasari ulioandikwa na mtaalamu wenye muundo (maneno 250–350) wa kila makala, akihifadhi istilahi za kiufundi huku akirahisisha muundo wa sentensi. Muhtasari wa kitaalamu uliwawezesha watafsiri wa kitaalamu (waliohitimu kiisimu lakini si wataalamu wa kikoa katika nyanja 11 za STEM) kutafsiri muhtasari usiobadilishwa na kubuni istilahi za faharasa zilizochaguliwa na wawasilishaji sayansi. Faharasa ya istilahi za kisayansi iliambatana na kila muhtasari; usambazaji kwa kila lugha unaonyeshwa katika Jedwali 1.

Tafsiri ya kitaalamu Kisha mtafsiri wa kitaalamu alitafsiri muhtasari wa kitaalamu, muhtasari usiobadilishwa, istilahi, na fasili kutoka Kiingereza hadi lugha lengwa ya Kiafrika. Hatimaye, tulilinganisha tafsiri zote katika lugha zote ili kuhakikisha korasi ya hali ya juu yenye ulinganifu mwingi kupitia itifaki ya ufafanuzi mara mbili, ambayo tuliitekeleza katika mikutano ya kila wiki ya wawasilishaji sayansi/watafsiri wakuu.

## 3.3 Udhibiti wa Ubora

Tulitekeleza hatua nyingi za udhibiti wa ubora katika hatua zote za uundaji wa seti ya data. Tulichagua machapisho ya kisayansi yaliyopitiwa na wenzao na yenye ufikiaji wazi kama matini chanzi na kuhakiki kila muhtasari wa kawaida kwa ukamilifu na uwazi. Kwa kila lugha lengwa, mtafsiri mkuu alikagua tafsiri zote ili kuthibitisha usahihi na kudumisha uthabiti wa istilahi. Hatimaye, tulithibitisha upatanishi wa kiwango cha sentensi na kiwango cha hati kati ya kila tafsiri na chanzo.

## 3.4 Takwimu za Seti ya Data

Korasi ya AfriScience-MT inajumuisha makala 230 za kisayansi na sentensi 7,605 za Kiingereza, kila moja imetafsiriwa katika lugha sita lengwa za Kiafrika (Jedwali la 1). Vikoa 11 vya kisayansi havina uwiano: Afya inatawala kwa sentensi 2,605 katika mgawanyo wa mafunzo pekee (cf. Jedwali la 14 katika Kiambatisho), ikifuatiwa na Sosholojia, Biokemia, na Biolojia (kila moja sentensi 600–700). Zaidi ya hayo, hesabu za vipashio msingi hutofautiana kwa kiasi kikubwa katika lugha lengwa, zikionyesha tofauti za kimofolojia na za tahajia: Kisotho cha Kaskazini ndicho chenye vipashio msingi vingi zaidi kwa vipashio 256,464, Kiamhari na Kizulu ndizo zilizoshikamana zaidi kwa takriban 139k, na chanzo cha Kiingereza kina vipashio msingi 179,517. Jedwali la 1 linaripoti faharasa za kisayansi za lugha mbili zilizotengenezwa kwa pamoja wakati wa tafsiri na zinaanzia zaidi ya 100 hadi takriban maingizo 600 kwa kila lugha. Faharasa kubwa zaidi ni ya Kiyorùbá.

p04-01.png

Jedwali la 1: Takwimu za AfriScience-MT na mgawanyo wa majaribio ya tafsiri ya mashine

## 4 Mpangilio wa Majaribio

Ili kuweka baseline kwenye AfriScience-MT, tunafanya majaribio ya tafsiri ya mashine katika lugha zote sita. Majaribio yetu yanalenga Kiingereza→Lengwa, yakionyesha kisa kikuu cha matumizi cha kutafsiri maudhui ya kisayansi kutoka Kiingereza hadi lugha za Afrika. Pia tunatathmini Lengwa→Kiingereza ili kutathmini uwezo wa pande mbili. Tunatathmini utendaji kwa mihimili minne:

Mwelekeo: Kiingereza→Lengwa (msingi) na Lengwa→Kiingereza, pamoja na uchunguzi wa moja kwa moja wa Kiafrika↔Kiafrika (n-hadi-n).

Modeli: LLM za seq2seq na za kidekoda-pekee (chanzo-wazi na chanzo-fungwa) chini ya zero-shot, ujifunzaji katika muktadha (ICL), na uboreshaji.

Wigo wa mafunzo: ya lugha mbili dhidi ya ya lugha nyingi.

Upeo: tafsiri ya kiwango cha sentensi dhidi ya kiwango cha hati.

Jedwali la 1 linaonyesha mgawanyo wa seti ya data wa 80/10/10 kwa mafunzo, uthibitishaji, na upimaji. Migawanyo inafanywa katika kiwango cha hati ndani ya kila kikoa, ili kila mgawanyo uwe na hati kutoka kila kikoa na hakuna sentensi za ndani ya makala zinazovuja kati ya migawanyo.

Vipimo vya Tathmini Tunaripoti SSA-COMET (Li et al., 2025), lahaja iliyorekebishwa kwa lugha za Kiafrika ya COMET (Rei et al., 2020), kama kipimo chetu cha msingi na chrF (Popović, 2015) kama kipimo cha pili cha kiwango cha juu-juu; tunarejelea SSA-COMET kwa urahisi kama COMET. Tunaweka chrF wazi katika maandishi makuu tu wakati inapobadilisha cheo au kufichua ishara ya kuharibika (pengo kubwa la COMET–chrF linaonyesha uzalishaji fasaha lakini usiolenga lengwa; Jedwali la 12 na Kielelezo cha 2 katika Kiambatisho); chrF kamili kwa kila jozi kwa kila jedwali iko katika Kiambatisho E.5, na mantiki ya kutumia vipimo vyote viwili imetolewa katika Kiambatisho C.2. Kwa tathmini ya kiwango cha hati, tunatumia pia waamuzi wawili wa LLM (GPT-5.5 na Gemini-3.1-Flash-Lite) kwa usahihi, ufasaha, na mshikamano wa msamiati/kiisarufi, tukifuata Sun et al. (2025) na Alabi et al. (2025); maingizo yako katika Violezo 3–5.

Misingi iliyoboreshwa Tunaboresha modeli nne za seq2seq: M2M100-418M na 1.2B (Fan et al., 2021), NLLB-600M na 1.3B (NLLB Team et al., 2022); na LLM sita zenye uzani wazi: Llama3-8B (Grattafiori et al., 2024), Gemma2-9B (Team et al., 2024b), AfriqueLlama-8B na AfriqueQwen-8B (Yu et al., 2026), na vibadala viwili vya Cohere Aya Tiny-Aya-Earth na Tiny-Aya-Global (Salamanca et al., 2026). Uboreshaji wa LLM unatumia QLoRA katika NF4 ya biti 4 kwa ranki r∈{4, 64}. Zaidi ya hayo, tulitumia r∈{8, 16, 32,128} kwa Gemma2-9B na Llama3-8B katika uchanganuzi wa lugha nyingi dhidi ya lugha mbili (Jedwali 16 katika Kiambatisho). Tunatathmini TranslateGemma-12B (Google Translate Research Team et al., 2026) katika zero-shot na ICL pekee. Isipokuwa ukubwa umetolewa, NLLB na M2M100 hurejelea NLLB-1.3B na M2M100-1.2B kubwa zaidi.

Tathmini ya zero- na few-shot Tunatathmini LLM zote kumi na moja (saba wazi; nne zilizofungwa: GPT-4o (OpenAI et al., 2024), Gemini-1.5-Flash (Team et al., 2024a), GPT-5.4 (Singh et al., 2026), Gemini-3.1-Flash-Lite (Team, 2026)) katika zero-shot na ICL.

p05-01.png

Jedwali 2: Utendaji wa kiwango cha sentensi wa zero-shot dhidi ya uliorekebishwa kwa kina (COMET). Modeli nne za seq2seq (M2M100-418M, NLLB-600M, M2M100-1.2B, NLLB-1.3B) na LLM sita za programu huria zinaonekana katika vikundi vyote viwili vikuu; LLM katika kikundi cha Zilizorekebishwa kwa Kina zinatumia LoRA ya kila jozi r=64. Herufi nene: utendaji bora katika zero-shot au Zilizorekebishwa kwa Kina; italiki: utendaji bora ndani ya kikundi cha modeli za seq2seq au LLM. Dokezo kuhusu chrF ya Kiyorùbá: alama za toni huadhibu chrF kwa njia isiyo sawia, kwani diakritiki moja iliyokosekana inaweza kufuta ulinganifu mwingi wa n-gramu za herufi kwa neno hata wakati tafsiri yenyewe ni sahihi. Soma nambari za chrF za Kiyorùbá pamoja na COMET (Sehemu C.2).

Isipokuwa toleo limetolewa, GPT na Gemini hurejelea GPT-5.4 na Gemini-3.1-Flash-Lite mpya zaidi. Katika kiwango cha sentensi, tunatumia usanidi mmoja wa pamoja kwa modeli zote – template5, 10-shot, T =0, na vielelezo vilivyochukuliwa kwa nasibu; katika kiwango cha hati, ambapo pembejeo ni ndefu, tunapunguza vielelezo hadi kimoja na kuripoti zero-shot na 1-shot ICL kwa T =0. Uhalalishaji wa usanidi, uondoaji vipengele wa urejeshaji wa kisemantiki dhidi ya nasibu na wa jotoridi, na vidhibiti vya usimbuaji vinatolewa katika Kiambatisho C.1.

## 5 Matokeo

Jedwali la 8 katika Kiambatisho linawasilisha mtazamo wa kiwango cha familia ya lugha wa utendaji wa modeli.

## 5.1 Utendaji wa Kiwango cha Sentensi

Ufanisi wa uboreshaji unaosimamiwa: Jedwali la 2 linaripoti COMET ya kiwango cha sentensi kwa modeli za zero-shot na zilizoboreshwa katika jozi zote 12 za mwelekeo. Uboreshaji unathibitika kuwa na manufaa katika kila familia ya modeli. Mfumo imara zaidi kwa jumla ni NLLB-1.3B ulioboreshwa kwenye AfriScience-MT, ukiwa na wastani wa 67.3 COMET katika jozi zote 12 na kufikia 70.7 kwenye Kiingereza→Kisotho cha Kaskazini. NLLB-600M ndogo inafuata kwa wastani wa 66.7 – ikiwa nyuma kwa COMET 0.6 tu licha ya kuwa chini ya nusu ya ukubwa, matokeo imara ya ufanisi kwa MT ya Kiafrika. Baseline mbili za M2M100 zinabaki nyuma zaidi (62.6 / 62.1), ikithibitisha kwamba mafunzo ya awali ya lugha nyingi kwa kiwango kikubwa ya NLLB ndiyo yanayofanya kazi nzito. Miongoni mwa LLM saba za wazi (kwa kila jozi LoRA r=64), Tiny-Aya-Global inaongoza kwa wastani wa 64.9, lakini uongozi wake unatia shaka: katika Target→English COMET yake ni ya juu isivyo kawaida huku chrF yake ikiwa chini sana kuliko LLM za wazi zinazolinganishwa. Hii inaonyesha matokeo yanayoweza kuwa fasaha lakini yasiyolenga lengwa ambayo COMET inayathamini, ilhali chrF haifanyi hivyo (Jedwali 12 katika Kiambatisho). Kwa hiyo tunachukulia Gemma2-9B (wastani wa 57.9) kama rejeleo bora la wazi lenye tabia nzuri kwa sehemu iliyobaki ya makala. Kiambatisho D kinaripoti uondoaji vipengele wa daraja la LoRA (r=4 dhidi ya r=64, LLM sita za wazi) na uondoaji vipengele wa wigo wa mafunzo ya lugha mbili dhidi ya lugha nyingi katika familia za NLLB, Llama, na Gemma.

p06-01.png

Jedwali la 3: LLM za wazi dhidi ya zilizofungwa katika ujifunzaji katika muktadha wa kiwango cha sentensi (COMET), safu zote kwa usanidi sare wa template5, mifano 10 (tazama Jedwali la 13 katika Kiambatisho kwa uondoaji vipengele wa kiolezo/mifano uliochagua usanidi huu). Bora ya wazi katika kipande cha zero-shot ni kiwango cha juu kwa kila seli kati ya LLM saba za wazi katika Jedwali la 2. AfriqueLlama-8B, AfriqueQwen-8B, na TranslateGemma-12B zinaharibika kwa ingizo hili (inayoonekana kama COMET ≫ ChrF katika safu zao); tazama Jedwali la 12 katika Kiambatisho kwa msingi wao wa ingizo la kawaida. Herufi nzito: utendaji bora katika zero-shot na ICL; italiki: utendaji bora ndani ya kikundi cha modeli za wazi au zilizofungwa. Dokezo kuhusu chrF ya Kiyorùbá: alama za toni zinaadhibu chrF kwa kiasi kikubwa, kwani alama moja ya matamshi inayokosekana inaweza kufuta mechi nyingi za n-gramu za herufi kwa neno hata wakati tafsiri yenyewe ni sawa. Soma nambari za chrF za Kiyorùbá pamoja na COMET (Sehemu C.2).

Kutolingana kwa mwelekeo Katika seq2seq na LLM zote, Target→English daima inazidi English→Target, kwa wastani wa COMET 1 hadi 3 kwa modeli zenye nguvu zaidi na kwa tofauti kubwa zaidi kwa LLM dhaifu za wazi. Hii inaakisi uwakilishi imara wa Kiingereza wa modeli na ugumu wa asili wa kuzalisha lugha lengwa za Kiafrika zenye mofolojia changamano na inalingana katika mipangilio yetu ya zero-shot, ICL, na iliyofanyiwa mafunzo ya kurekebisha.

Uhamishaji wa Afrika↔Afrika Zero-shot NLLB-1.3B hutafsiri kati ya lugha zetu za Afrika bila kutumia Kiingereza kama daraja (Kielelezo 6 katika Kiambatisho). Matokeo bora zaidi yanapatikana katika lugha lengwa za Kibantu Kisotho cha Kaskazini, Luganda, na isiZulu bila kujali chanzo (zul→nso 66.7 COMET, hau→nso 65.0, nso→lug 63.0); Yorùbá ni dhaifu zaidi kwa usawa kama chanzo na lengwa. Mawasiliano ya Kiafrika kote ndani ya familia ya Kibantu kwa hiyo hayahitaji kupitia Kiingereza.

## 5.2 Udokezaji wa LLM wa Zero- na Few-Shot

Jedwali la 3 linawasilisha LLM zote kumi na moja chini ya usanidi wetu wa pamoja wa ICL (kiolezo cha 5, mifano 10, T =0). GPT na Gemini (GPT-5.4 na Gemini-3.1-Flash-Lite) wanaongoza wastani wa ICL wa kiwango cha sentensi kwa 68.3 na 68.0, huku GPT-4o wakiwa 65.4 na Gemini-1.5-Flash wakiwa 65.9. Pengo lililobaki kutoka kwa LLM kadhaa za wazi hadi kwa modeli bora zilizofungwa linaonekana dogo katika safu ya COMET lakini kwa sehemu linapotosha: LLM tatu za wazi, AfriqueLlama-8B, AfriqueQwen-8B, na TranslateGemma-12B, zinaharibika kwa ingizo hili, huku COMET ≫ chrF katika Jedwali sanjari la 12 katika Kiambatisho, pia zikionyesha matokeo fasaha lakini yasiyolenga lengwa ambayo COMET inayavumilia na chrF inayaadhibu. Modeli mbili safi za wazi kwenye ingizo hili, Llama3-8B na Gemma2-9B-IT, zinafikia ndani ya COMET chache za GPT-4o na Gemini-1.5-Flash na kuzishinda kwenye jozi kadhaa za Lengwa→Kiingereza. Muhimu zaidi, kila LLM ya wazi inatawaliwa na NLLB-1.3B iliyoboreshwa (Jedwali 2; uchanganuzi wa kila kikoa katika Kielelezo 5 kwenye Kiambatisho), hivyo udokezaji si mbadala wa uboreshaji pale data mahususi ya kikoa inapopatikana.

Kwa LLM za wazi, karibu faida yote ya kawaida-kwa-kiolezo inatokana na kiolezo cha ingizo badala ya idadi ya mifano (Sehemu E); kwa modeli tatu zilizoharibika hapo juu, hatua hiyo hiyo ya kiolezo inasababisha ∆ chrF hasi kubwa isiyoonekana kwa COMET. Kwenye mifano iliyofungwa, si mkakati wa urejeshaji (semantiki dhidi ya nasibu) wala jotoridi ya usimbuaji (T =0 dhidi ya T =0.6) haijalishi sana katika usanidi uliopitishwa: uchaguzi wa kiolezo cha ingizo unatawala vyote viwili (Kiambatisho E.4, na Kielelezo 3 na 4 kwenye Kiambatisho).

## 5.3 Uhamishaji wa Data Kati ya Vikoa

Jedwali 4 linatathmini kama data ya lugha za Kiafrika nje ya kikoa (MAFAND-MT, hasa habari) inaweza kuchukua nafasi au kuongeza AfriScience-MT kwa tafsiri ya kisayansi kwenye jozi nne zinazoungwa mkono na MAFAND. Kufunza NLLB-1.3B kwenye AfriScience-MT pekee kunashinda kufunza kwenye MAFAND-MT pekee kwa wastani wa 5–10 COMET katika pande zote mbili, kukiwa na pengo kubwa la 7.1 COMET (62.8 dhidi ya 55.7) kwenye English→Hausa. Kuchanganya korasi hizo mbili (+MF) hakusaidii kwenye COMET na kunadhuru kidogo alama ya AS-MT pekee kwenye baadhi ya jozi: ishara ya ndani ya kikoa ina nguvu ya kutosha kiasi kwamba kuchanganya data ya kikoa cha habari kunaipunguza badala ya kuiongeza. chrF inasimulia hadithi yenye mchanganyiko zaidi. Katika jozi saba kati ya nane, kuongeza MAFAND-MT kunalingana au kunashinda kidogo AS-MT (faida kubwa zaidi ni 1.1 chrF kwenye eng→hau), huku COMET ikipendelea AS-MT kwa pointi 3–10. Tunachukulia hii kama kesi ambapo faida ndogo ya mwingiliano wa herufi kutoka korasi pana haitafsiriki kuwa faida ya semantiki, na tunategemea metriki ya semantiki. Hii inatoa ushahidi wa wazi zaidi katika makala kwamba AfriScience-MT haiwezi kubadilishwa na korasi ya kawaida ya habari.

Katika kiwango cha mafunzo kisichobadilika, kusawazisha uzani wa sampuli ndani ya AfriScience-MT hakusaidii: usambazaji wa asili unashinda sampuli sare (τ=∞) kwa hadi 8.3 chrF kwenye English→Hausa, huku vikoa vyenye data nyingi vikidhurika na vichache tu vidogo vikisaidiwa (Jedwali 14 na Kielelezo 7 katika Kiambatisho; uondoaji vipengele kamili katika Kiambatisho D.3).

## 5.4 Utendaji wa Kiwango cha Hati

Jedwali 5 linaripoti COMET ya kiwango cha hati kwa LLM zote kumi na moja katika hali ya zero-shot na 1-shot ICL. GPT na Gemini wanaongoza wastani wa kiwango cha hati, wote wakifikia 48.3 COMET, huku LLM bora ya wazi (TranslateGemma-12B) ikiwa 44.0 na AfriqueLlama-8B ikiwa 42.0. GPT-4o na Gemini-1.5-Flash wanakaa kati ya 32–35, chini ya TranslateGemma-12B na AfriqueLlama-8B katika pande zote mbili na hesabu zote za shot. Uchanganuzi wa waamuzi wawili kuhusu usahihi, ufasaha, na makosa ya msamiati/isarufi, na mgawanyo wa aina za makosa kwa kila mwelekeo, upo katika Kielelezo 8 (tazama Kiambatisho F). Hasa, modeli bora yenye uzani wazi (TranslateGemma-12B) inafika ndani ya 4.3 COMET ya GPT-5.4 na Gemini-3.1-Flash-Lite na juu kabisa ya GPT-4o na Gemini-1.5-Flash za zamani, ikionyesha kuwa tafsiri shindani ya kisayansi ya kiwango cha hati inaweza kufikiwa kwa modeli inayoweza kuendeshwa kikamilifu kwenye seva zako mwenyewe.

p07-01.png

Jedwali 4: Uhamishaji wa kati ya nyanja kwa NLLB-1.3B iliyofanyiwa marekebisho maalum kwenye AfriScience-MT (AS-MT), MAFAND-MT (MF), au muungano wao (+MF); COMET na chrF kwenye jozi nne za lugha zinazoungwa mkono na MAFAND katika mwelekeo wote. Kumbuka kuhusu chrF ya Yorùbá: alama za toni huadhibu chrF kwa kiasi kikubwa, kwani diakritiki moja iliyopotea inaweza kufuta sehemu kubwa ya n-gramu za herufi zinazolingana kwa neno hata wakati tafsiri yenyewe ni nzuri. Soma nambari za chrF za Yorùbá pamoja na COMET (Sehemu C.2).

## 5.5 Ufunikaji wa istilahi

COMET inaripoti utoshelevu wa jumla lakini haisemi kama istilahi maalum zilifanikiwa kuingizwa kwenye matokeo. Sehemu ya 6 inabainisha tafsiri isiyo sahihi ya istilahi maalum kama hitilafu kuu ya kiwango cha hati, na tunachunguza hilo katika kiwango cha sentensi kwa kutumia glosari zilizotolewa: kwa kila sentensi chanzi ya mgawanyo wa majaribio ambayo upande wake wa Kiingereza una ingizo la glosari (ulinganishaji wa neno zima), tunakagua kama istilahi lengwa iliyolingana inaonekana katika matokeo ya modeli. Watafsiri mara nyingi walitumia maumbo yaliyonyambulika au karibu na visawe badala ya ingizo la kamusi sanifu, hivyo umbo sanifu linaonekana katika asilimia 42.0 tu ya marejeleo yanayostahiki kwa jumla; kwa hiyo tunaripoti kiwango cha mafanikio ghafi (juu ya matukio yote ya chanzi yanayostahiki) na kiwango cha mafanikio kinachotegemea marejeleo kilichowekewa mipaka kwa sentensi ambapo marejeleo yenyewe yanatumia umbo sanifu. Jedwali kamili la kila mfumo, kila lugha lipo katika Kiambatisho C.4.

Uboreshaji kwenye AfriScience-MT huinua ufunikaji wa istilahi wa NLLB-1.3B kwa pointi 9.8 ghafi na 17.2 za marejeleo-masharti (23.7→33.5 ghafi; 49.0→66.2 marejeleo-masharti): faida ya uboreshaji inayoonekana katika Jedwali 2 inakaa hasa kwenye mhimili wa istilahi. GPT-5.4 (80.8% ghafi / 95.3% marejeleo-masharti) na Gemini-3.1-Flash-Lite (74.2% / 94.0%) huzalisha kwa wingi umbo la kikanuni la kamusi ikilinganishwa na tafsiri za kitaalamu, huku NLLB iliyoboreshwa ikifuatilia rejista ya mtafsiri (33.5% ghafi dhidi ya kiwango cha marejeleo cha 42.0%). GPT-4o (23.1% / 46.4%) haifanyi vizuri zaidi ya NLLB ya zero-shot (23.7% / 49.0%) kwa viwango vyote viwili, ikionyesha pengo la modeli funge za zamani dhidi ya mpya ambalo tayari linaonekana katika kiwango cha hati. Yorùbá ni ngumu zaidi katika kila mfumo, ikilingana na athari ya alama za toni kwenye vipimo vya kiwango cha herufi vilivyobainishwa katika Majedwali 2–5.

p08-01.png

Jedwali 5: Kiwango cha hati zero-shot dhidi ya ujifunzaji katika muktadha wa 1-shot (COMET). Vikundi viwili vikuu, kila kimoja kikiwa na mifano funge na wazi ya LLM. Herufi nzito: utendaji bora kwa kila lugha katika mipangilio ya zero-shot na 1-shot; italiki: utendaji bora kwa kila mpangilio (funge au wazi). Dokezo kuhusu chrF ya Yorùbá: alama za toni huadhibu chrF isivyo uwiano, kwani alama moja ya toni inayokosekana inaweza kufuta mechi nyingi za n-gramu za herufi kwa neno hata wakati tafsiri yenyewe ikiwa sawa. Soma nambari za chrF za Yorùbá pamoja na COMET (Sehemu C.2).

## 6 Mjadala

Miongoni mwa modeli tunazoweza kuboresha, data ya kikoa husika inashinda ukubwa. Miongoni mwa modeli tunazoweza kuboresha, kisimbaji-kisimbuaji chenye vigezo bilioni 1.3 kilichofunzwa kwenye AfriScience-MT kina nguvu zaidi ya kila LLM ya uzani wazi iliyoboreshwa katika makala hii na kinatua ndani ya COMET 1 ya GPT-5.4 na Gemini-3.1-Flash-Lite katika kiwango cha sentensi (Majedwali 2 na 3), licha ya kuwa ndogo kwa mara nyingi zaidi. Tafsiri ya kisayansi hutegemea istilahi, rejista, na muundo wa balagha ambao mafunzo ya awali ya kusudi la jumla hayawakilishi vya kutosha, na kiasi kidogo cha data sambamba ya kikoa husika hutoa haya moja kwa moja. Upana si mbadala katika mfumo huu: kuongeza habari za kikoa cha jumla kupitia MAFAND hakusaidii, na kusawazisha usambazaji wa kikoa asili kunadhuru kikamilifu (Majedwali 4 na 14 katika Kiambatisho). Modeli funge zenye mfiduo wa mafunzo ya awali ambao haujafichuliwa bado zinaongoza kwa COMET 0.7–1.0 katika kiwango cha sentensi na COMET 4.3 katika kiwango cha hati; hoja ya NLLB-1.3B inayoweza kupangishwa kwenye seva za ndani ni kwamba inafikia karibu vya kutosha kufanya usambazaji wa Kiafrika kwenye seva za ndani uwezekane (Sehemu G).

Zana sahihi inategemea upeo Matokeo ya kiwango cha sentensi na kiwango cha hati yanaelekeza kwenye chaguo tofauti. Kwa tafsiri ya kisayansi ya kiwango cha sentensi, modeli ya seq2seq iliyofanyiwa fine-tuning ndiyo chaguo bora zaidi la wazi na inashindana na GPT na Gemini, ikiyapita matoleo yao ya zamani. Kinyume chake, pengo la wazi-dhidi-funge linapungua katika kiwango cha hati, huku TranslateGemma-12B na AfriqueLlama-8B zikizipita GPT-4o na Gemini-1.5-Flash za zamani (Jedwali 5). Taratibu mbili zinaweza kusababisha mabadiliko hayo: (i) chanzo kirefu hutoa ishara ya kutosha ya muktadha hivi kwamba uwezo mpana wa kusudi la jumla unakuwa na umuhimu mdogo wakati ingizo linabeba muktadha wake yenyewe, na (ii) uundaji wa kiolezo cha ingizo hubeba faida nyingi za LLM-wazi katika kiwango cha sentensi lakini una nafasi ndogo ya kusaidia katika kiwango cha hati, ambapo modeli funge hutoa utendaji tambarare katika violezo vyote (Jedwali 17 katika Kiambatisho). Uchaguzi wa modeli kwa hiyo unapaswa kuongozwa na upeo badala ya mfumo mmoja bora.

Somo la tathmini Matokeo yetu makuu yalidumu katika uchaguzi wa vipimo, lakini hilo halikuwa la moja kwa moja. SSA-COMET, kama metriki nyingine zilizojifunza, inaweza kutuza maandishi ambayo ni fasaha lakini yamepotea lengo: modeli tatu za wazi zilizalisha COMET ya juu kwenye ingizo la kiolezo huku chrF yao ikiporomoka (Jedwali 12 katika Kiambatisho), na checkpoint ya NLLB ya lugha nyingi inaonyesha COMET na chrF zikikinzana kuhusu ni lugha zipi ni ngumu zaidi (Kielelezo 2 katika Kiambatisho). Kuripoti metriki ya uso pamoja na ile ya semantiki kuligeuza mapungufu haya kuwa ishara inayoonekana (pengo kubwa la COMET–chrF) badala ya mfumuko wa kimya wa alama. Kwa hivyo tunachukulia metriki hizi mbili kama za kukamilishana kwa muundo na tunapendekeza uoanishaji huu kwa tathmini ya MT ya rasilimali chache, ambapo marejeleo ni machache na kuzorota ni rahisi kutotambuliwa.

Istilahi ndiyo njia kuu ya kushindwa Katika pande zote mbili na modeli zote nne zilizofungwa, maudhui yaliyotafsiriwa vibaya (Tafsiri Isiyo Sahihi) yanachangia 77–80% ya makosa ya usahihi katika kiwango cha hati yaliyobainishwa na waamuzi wetu, yakizidi kwa mbali uachaji (13–17%) na nyongeza za halusinesheni (5–7%; Kielelezo 8 katika Kiambatisho). Kwa maandishi ya kisayansi, tafsiri isiyo sahihi mara nyingi ni istilahi maalum inayotolewa kwa kisawe cha jumla au kisicho sahihi. Makosa ya msamiati yanasalia kuwa aina kubwa na endelevu ya makosa hata kwa modeli mpya zaidi (Jedwali 18 katika Kiambatisho). Hili ndilo hasa pengo linalolengwa na faharasa zetu za lugha mbili zilizotengenezwa kwa ushirikiano (Jedwali 1), ambazo ni kubwa zaidi kwa Kiyorùbá (maingizo 587). Kupata istilahi maalum kwa usahihi, badala ya kuepuka uachaji au halusinesheni, ndicho kinachounda tafsiri bora ya kisayansi katika lugha hizi.

## 7 Hitimisho

Tulianzisha AfriScience-MT, korasi sambamba ya tafsiri ya kisayansi inayoshughulikia lugha sita za Afrika katika vikoa 11 vya kisayansi, ikijumuisha makala 230 na sentensi sambamba 7,605 zilizotengenezwa kwa ushirikiano na wawasilishaji wa sayansi na watafsiri wa kitaalamu. Pamoja na korasi, tutatoa faharasa za lugha mbili zilizojengwa wakati wa tafsiri na seti kamili ya utabiri, tathmini, na uzani wa adapta uliofunzwa.

Matokeo yetu kuu ya kimajaribio ni kwamba modeli ya NLLB-1.3B iliyofanyiwa fine-tuning inafikia wastani wa 67.3 SSA-COMET katika jozi 12 za mwelekeo, ikiwashinda GPT-4o (65.4) na Gemini-1.5-Flash (65.9) na kila LLM ya uzani wazi iliyofanyiwa fine-tuning katika kiwango cha sentensi (Majedwali 2 na 3). GPT na Gemini (GPT-5.4, Gemini-3.1-Flash-Lite) wanamshinda kwa kiasi kidogo, kwa 0.7–1.0 COMET (68.3 na 68.0). Faida ya uboreshaji wa lugha mbili inashikilia kwa familia zote za seq2seq na Gemma LoRA; Llama-3.1-8B-Instruct LoRA ni ubaguzi ambapo mafunzo ya lugha mbili na ya lugha nyingi yanalingana. Katika kiwango cha hati, GPT na Gemini wanaongoza kwa wastani wa 48.3 COMET, mbele ya LLM bora ya uzani wazi (TranslateGemma-12B kwa 44.0) na ya GPT-4o na Gemini-1.5-Flash (32–35). Data maalum ya kikoa ni muhimu: kubadilisha na MAFAND-MT ya kikoa cha jumla kunafanya vibaya kwa 5–10 COMET, na kusawazisha kwa nguvu kwa kikoa kunadhuru zaidi kuliko kunavyosaidia. Asimmetria ya mwelekeo inayopendelea Target→English kuliko English→Target inaendelea kuwepo katika mipangilio yote. Tunajadili athari za ufikiaji katika Kiambatisho G.

Tunatoa kiolezo kinachoweza kuigwa cha kuondoa ukoloni katika sayansi barani Afrika kwa kuonyesha kwamba tafsiri ya kisayansi ya ubora wa juu katika lugha za Afrika inaweza kufikiwa kwa rasilimali za kiasi, zinazopatikana wazi. Seti yetu ya data ya programu huria, faharasa, na modeli zilizofunzwa huwawezesha watafiti, waelimishaji, na watunga sera kupanua upatikanaji wa maarifa ya kisayansi katika lugha asilia za Afrika. Kazi ya baadaye itahusu (i) kupanua hadi tafsiri ya maandishi kamili badala ya ufupishaji wa kitaalamu, (ii) kuunda modeli zinazozingatia mofolojia ili kuziba pengo linaloendelea la English→Target, (iii) kuanzisha usanifishaji wa istilahi wa pan-Afrika kwa mchango wa jamii, na (iv) kupanua ufunikaji hadi lugha za ziada na nyanja za kisayansi.

## Shukrani

Idris Abdulmumin anakiri msaada wa ABSA UP Chair of Data Science. David Adelani anakiri msaada wa Natural Sciences and Engineering Research Council (NSERC) ya Kanada, IVADO, na Canada First Research Excellence Fund, na kwa sehemu na programu ya AI2050 katika Schmidt Sciences. Vukosi Marivate anakiri Maabara ya Data Science for Social Impact (DSFSI), inayosaidiwa na ABSA Chair of Data Science na African Institute of Data Science and AI (AfriDSAI). Vukosi Marivate alisaidiwa na AI4D Africa Program (African Languages Lab), inayofadhiliwa na International Development Research Centre (IDRC), Kanada na Foreign, Commonwealth & Development Office (FCDO), Uingereza.

## Mapungufu

Ufunikaji AfriScience-MT inafunika lugha sita za Afrika zinazozungumzwa na takriban watu milioni 200 lakini haijumuishi idadi kubwa ya lugha zaidi ya 2,000 zinazozungumzwa barani humo. Vikoa 11 vya kisayansi vinahusu maslahi ya wafasiri wetu washirika waliopo badala ya sampuli wakilishi ya matokeo ya kisayansi ya Afrika; Kemia (N=46 sentensi za majaribio), Maarifa Asilia (N=92), na Uhandisi (N=93) vina uwakilishi mdogo ikilinganishwa na Afya (N=2,605). Matokeo huenda yasitumike kwa lugha nyingine, vikoa vyenye uwakilishi mdogo, au mifumo ya rasilimali ambapo ishara mahususi ya kikoa ni dhaifu kuliko yetu.

Tathmini Tunategemea SSA-COMET, chrF, na waamuzi wawili wa LLM (GPT-5.5 na Gemini-3.1-Flash-Lite) badala ya MQM ya utaratibu ya kibinadamu na wataalamu wa kikoa wenye ujuzi wa lugha mbili asilia. Mambo matatu yanapunguza hatari inayoletwa na hili. Kwanza, SSA-COMET imerekebishwa kwa undani kwa maamuzi ya binadamu ya ubora wa MT kwa lugha za Afrika kusini mwa Sahara na ndiyo kipimo cha kujifunza chenye nguvu zaidi kilichoripotiwa kwao, na tunachanganya na chrF hasa ili kufichua mapungufu ya ufasaha-lakini-yasiyolenga ambayo kipimo cha semantiki kinaweza kuthawabisha (Jedwali 12 katika Kiambatisho). Pili, mpangilio wetu mkuu unadumu chini ya vipimo vyote viwili, kwa hivyo si vitu vya kipimo bandia. Tatu, korasi yenyewe ilitayarishwa na kuthibitishwa na watafsiri wa kitaalamu kwa mapitio ya kila lugha na mtafsiri mkuu, kwa hivyo udhibiti wa ubora wa kibinadamu upo katika data hata pale unapokosekana katika upimaji wa mfumo. Tunaarifu pia upatanifu kati ya waamuzi (Jedwali la 19 katika Kiambatisho) na kuchukulia hesabu kamili za makosa kuwa tegemezi kwa mwamuzi. Tathmini ya kitaalamu ya kimfumo ya matokeo ya mifumo inabaki kuwa kazi ya baadaye.

Uundaji wa modeli Tunalinganisha seti thabiti ya familia za M2M100, NLLB, na LLM zenye uzani wazi na hatuchunguzi tafsiri iliyoimarishwa kwa urejeshaji, uhariri wa baada ya tafsiri, au vidokezo vya mnyororo wa mawazo; skanisho letu la LoRA linashughulikia vyeo 4, 8, 16, 32, 64, 128 lakini linakaza chaguo zilizobaki za adapta (α=r, 4-bit NF4, seti moja ya moduli lengwa). Chaguo hizi hudumisha ulinganishaji ukiwa umedhibitiwa na unaolingana katika mifumo yote, jambo ambalo madai yetu yanahitaji: hitimisho letu linahusu data na mazingira ya utumiaji – data ya ndani ya kikoa ni ya maamuzi, na mfumo bora unategemea upeo – si mapishi mahususi ya uboreshaji, na uchunguzi wa rank tayari unashughulikia mhimili mkuu wa uwezo. Uhandisi imara zaidi wa kila mfumo ungeweza kuinua alama halisi lakini hauhusiani na hitimisho hili.

Ufunikaji wa modeli funge Miundo yetu ya msingi funge ni familia mbili katika vizazi viwili kila moja (GPT-4o, GPT-5.4; Gemini-1.5-Flash, Gemini-3.1-Flash-Lite); hatukutathmini mifumo mingine ya umiliki au viwango vya uwezo wa juu zaidi. Kwa hiyo hatudai kwamba hizi ndizo LLM zenye nguvu zaidi zinazopatikana; ulinganishaji wote umezuiliwa kwa modeli zilizotajwa. Kwa sababu matokeo yetu kuu ni kwamba modeli ndogo iliyoboreshwa inashindana na modeli kubwa zaidi za umiliki, ufunikaji mpana wa modeli funge ungeimarisha badala ya kupindua hoja hiyo.

## Masuala ya Kimaadili

Kazi hii inajihusisha na uondoaji wa ukoloni wa maarifa ya kisayansi barani Afrika. Tafsiri ni daraja la kivitendo lakini si mbadala wa mradi mpana wa kuthamini lugha za Afrika katika utafiti, kusaidia watafiti wa Kiafrika, na kutambua mifumo ya maarifa asilia kama vyanzo vya mamlaka ya kisayansi. Maamuzi ya ukuzaji wa istilahi huathiri jinsi dhana zinavyoeleweka na kuunganishwa katika mifumo ya maarifa, na mbinu yetu inayoongozwa na watafsiri huenda isiakisi mapendeleo ya kila jamii; tunawasilisha faharasa kama michango kwa mazungumzo yanayoendelea badala ya viwango vya kimamlaka.

Modeli zetu zilizofunzwa ni mifano ya utafiti na hazifai kwa utumiaji wa hatari kubwa (kwa matibabu, kielimu, au kisheria) bila uthibitishaji wa ziada. Makosa ya tafsiri yanaweza kusababisha madhara kwa mgonjwa, kufundisha dhana zisizo sahihi, au kuathiri haki. Watumiaji wanapaswa kuthibitisha ubora na wazungumzaji asilia kabla ya utumiaji na kushirikisha jamii za lugha za Afrika kama washirika, si vyanzo vya data.

Watafsiri wa kitaalamu walilipwa fidia kwa haki. Masharti ya fidia yalijadiliwa kwa uwazi na kukubaliwa kwa pamoja baada ya watafsiri kufahamishwa kuhusu asili na matumizi yaliyokusudiwa ya kazi hiyo. Tunakiri kwamba malipo haya ni malipo ya mara moja, siyo faida inayoendelea. AfriScience-MT itatolewa kwa uwazi; uwazi huo unaleta hatari za unyonyaji wa kibiashara, utumiaji upya wa ubora duni, na ufuatiliaji. Watumiaji wanahimizwa kuheshimu mapendeleo ya jamii, kutambua kazi ya watafsiri, na kuchunguza ushirikishwaji sawa wa faida katika kazi za baadaye. Kufunza zaidi ya modeli 100 kwa makala hii kulitumia rasilimali kubwa za kikompyuta na gharama husika ya kimazingira.

Matumizi ya wasaidizi wa AI Tulitumia msaidizi wa modeli kubwa ya lugha kwa ukaguzi wa sarufi na skripti za kupanga. Madai yote ya kisayansi, majaribio, na uchambuzi ni ya waandishi wenyewe.

## Maelezo

1 https://huggingface.co/datasets/masakhane/afriscience_mt

2 AfricArxiv (https://africarxiv.ubuntunet.net); Lens.org (https://www.lens.org); Zenodo (https://zenodo.org)

3 https://github.com/facebookresearch/fairseq/tree/main/examples/multilingual

4 Hitilafu hii pia iliripotiwa na watumiaji wengine kwenye mabaraza ya Hugging Face: https://discuss.huggingface.co/t/inconsistent-bleu-score-between-test-metrics-test-bleu-and-written-to-file-test-metric-predictions/6352

## Marejeo

Idris Abdulmumin, Sthembiso Mkhwanazi, Mahlatse Mbooi, Shamsuddeen Hassan Muhammad, Ibrahim Said Ahmad, Neo Putini, Miehleketo Mathebula, Matimba Shingange, Tajuddeen Gwadabe, and Vukosi Marivate. 2024. Correcting FLORES evaluation dataset for four African languages. In Proceedings of the Ninth Conference on Machine Translation, pages 570–578, Miami, Florida, USA. Association for Computational Linguistics.

David Ifeoluwa Adelani, Jesujoba Oluwadara Alabi, Angela Fan, Julia Kreutzer, Xiaoyu Shen, Machel Reid, Dana Ruiter, Dietrich Klakow, Peter Nabende, Ernie Chang, Tajuddeen Gwadabe, Freshia Sackey, Bonaventure F. P. Dossou, Chris Emezue, Colin Leong, Michael Beukman, Shamsuddeen H. Muhammad, Guyo D. Jarso, Oreen Yousuf, Andre N. Niyongabo Rubungo, Gilles Hacheme, Eric Peter Wairagala, Muhammad Umair Nasir, Benjamin A. Ajibade, Tunde Oluwaseyi Ajayi, Yvonne Wambui Gitau, Jade Abbott, Mohamed Ahmed, Millicent Ochieng, Anuoluwapo Aremu, Perez Ogayo, Jonathan Mukiibi, Fatoumata Ouoba Kabore, Godson Koffi Kalipe, Derguene Mbaye, Allahsera Auguste Tapo, Victoire M. Memdjokam Koagne, Edwin Munkoh-Buabeng, Valencia Wagner, Idris Abdulmumin, Ayodele Awokoya, Happy Buzaaba, Blessing Sibanda, Andiswa Bukula, and Sam Manthalu. 2022a. A few thousand translations go a long way! leveraging pre-trained models for African news translation. In Proceedings of the 2022 Conference of the North American Chapter of the Association for Computational Linguistics: Human Language Technologies, pages 3053–3070, Seattle, United States. Association for Computational Linguistics.

David Ifeoluwa Adelani, Md Mahfuz Ibn Alam, Antonios Anastasopoulos, Akshita Bhagia, Marta R. Costa-jussà, Jesse Dodge, Fahim Faisal, Christian Federmann, Natalia Fedorova, Francisco Guzmán, Sergey Koshelev, Jean Maillard, Vukosi Marivate, Jonathan Mbuya, Alexandre Mourachko, Safiyyah Saleem, Holger Schwenk, and Guillaume Wenzek. 2022b. Findings of the WMT'22 shared task on large-scale machine translation evaluation for African languages. In Proceedings of the Seventh Conference on Machine Translation (WMT), pages 773–800, Abu Dhabi, United Arab Emirates (Hybrid). Association for Computational Linguistics.

Farhad Akhbardeh, Arkady Arkhangorodsky, Magdalena Biesialska, Ondřej Bojar, Rajen Chatterjee, Vishrav Chaudhary, Marta R. Costa-jussa, Cristina España-Bonet, Angela Fan, Christian Federmann, Markus Freitag, Yvette Graham, Roman Grundkiewicz, Barry Haddow, Leonie Harter, Kenneth Heafield, Christopher Homan, Matthias Huck, Kwabena Amponsah-Kaakyire, Jungo Kasai, Daniel Khashabi, Kevin Knight, Tom Kocmi, Philipp Koehn, Nicholas Lourie, Christof Monz, Makoto Morishita, Masaaki Nagata, Ajay Nagesh, Toshiaki Nakazawa, Matteo Negri, Santanu Pal, Allahsera Auguste Tapo, Marco Turchi, Valentin Vydrin, and Marcos Zampieri. 2021. Findings of the 2021 conference on machine translation (WMT21). In Proceedings of the Sixth Conference on Machine Translation, pages 1–88, Online. Association for Computational Linguistics.

Jesujoba O. Alabi, Israel Abebe Azime, Miaoran Zhang, Cristina España-Bonet, Rachel Bawden, Dawei Zhu, David Ifeoluwa Adelani, Clement Oyeleke Odoje, Idris Akinade, Iffat Maab, Davis David, Shamsuddeen Hassan Muhammad, Neo Putini, David O. Ademuyiwa, Andrew Caines, and Dietrich Klakow. 2025. Afridoc-mt: Document-level mt corpus for african languages.

Ayo Bamgbose. 2000. Language and Exclusion: The Consequences of Language Policies in Africa. LIT Verlag Münster.

Marta Bañón, Pinzhen Chen, Barry Haddow, Kenneth Heafield, Hieu Hoang, Miquel Esplà-Gomis, Mikel L. Forcada, Amir Kamran, Faheem Kirefu, Philipp Koehn, Sergio Ortiz Rojas, Leopoldo Pla Sempere, Gema Ramírez-Sánchez, Elsa Sarrías, Marek Strelec, Brian Thompson, William Waites, Dion Wiggins, and Jaume Zaragoza. 2020. ParaCrawl: Web-scale acquisition of parallel corpora. In Proceedings of the 58th Annual Meeting of the Association for Computational Linguistics, pages 4555–4567, Online. Association for Computational Linguistics.

David M. Eberhard, Gary F. Simons, and Charles D. Fennig. 2025. Ethnologue: Languages of the World, 28 edition. SIL International, Dallas, Texas.

Ahmed El-Kishky, Vishrav Chaudhary, Francisco Guzmán, and Philipp Koehn. 2020. CCAligned: A massive collection of cross-lingual web-document pairs. In Proceedings of the 2020 Conference on Empirical Methods in Natural Language Processing (EMNLP), pages 5960–5969, Online. Association for Computational Linguistics.

AbdelRahim Elmadany, Ife Adebara, and Muhammad Abdul-Mageed. 2024. Toucan: Many-to-many translation for 150 African language pairs. In Findings of the Association for Computational Linguistics: ACL 2024, pages 13189–13206, Bangkok, Thailand. Association for Computational Linguistics.

Angela Fan, Shruti Bhosale, Holger Schwenk, Zhiyi Ma, Ahmed El-Kishky, Siddharth Goyal, Mandeep Baines, Onur Celebi, Guillaume Wenzek, Vishrav Chaudhary, Naman Goyal, Tom Birch, Vitaliy Liptchinsky, Sergey Edunov, Edouard Grave, Michael Auli, and Armand Joulin. 2021. Beyond english-centric multilingual machine translation. J. Mach. Learn. Res., 22(1).

Google Translate Research Team, Mara Finkelstein, Isaac Caswell, Tobias Domhan, Jan-Thorsten Peter, Juraj Juraska, Parker Riley, Daniel Deutsch, Cole Dilanni, Colin Cherry, Eleftheria Briakou, Elizabeth Nielsen, Jiaming Luo, Sweta Agrawal, Wenda Xu, Erin Kats, Stephane Jaskiewicz, Markus Freitag, and David Vilar. 2026. TranslateGemma Technical Report.

Aaron Grattafiori, Abhimanyu Dubey, Abhinav Jauhri, Abhinav Pandey, Abhishek Kadian, Ahmad Al-Dahle, Aiesha Letman, Akhil Mathur, Alan Schelten, Alex Vaughan, Amy Yang, Angela Fan, Anirudh Goyal, Anthony Hartshorn, Aobo Yang, Archi Mitra, Archie Sravankumar, Artem Korenev, Arthur Hinsvark, Arun Rao, Aston Zhang, Aurelien Rodriguez, Austen Gregerson, Ava Spataru, Baptiste Roziere, Bethany Biron, Binh Tang, Bobbie Chern, Charlotte Caucheteux, Chaya Nayak, Chloe Bi, Chris Marra, Chris McConnell, et al. 2024. The llama 3 herd of models.

Tom Kocmi, Christian Federmann, Roman Grundkiewicz, Marcin Junczys-Dowmunt, Hitokazu Matsushita, and Arul Menezes. 2021. To ship or not to ship: An extensive evaluation of automatic metrics for machine translation. In Proceedings of the Sixth Conference on Machine Translation, pages 478–494, Online. Association for Computational Linguistics.

Julia Kreutzer, Isaac Caswell, Lisa Wang, Ahsan Wahab, Daan van Esch, Nasanbayar Ulzii-Orshikh, Allahsera Tapo, Nishant Subramani, Artem Sokolov, Claytone Sikasote, Monang Setyawan, Supheakmungkol Sarin, Sokhar Samb, Benoît Sagot, Clara Rivera, Annette Rios, Isabel Papadimitriou, Salomey Osei, Pedro Ortiz Suarez, Iroro Orife, Kelechi Ogueji, Andre Niyongabo Rubungo, Toan Q. Nguyen, Mathias Müller, André Müller, Shamsuddeen Hassan Muhammad, Nanda Muhammad, Ayanda Mnyakeni, Jamshidbek Mirzakhalov, Tapiwanashe Matangira, Colin Leong, Nze Lawson, Sneha Kudugunta, Yacine Jernite, Mathias Jenny, Orhan Firat, Bonaventure F. P. Dossou, Sakhile Dlamini, Nisansa de Silva, Sakine Çabuk Ballı, Stella Biderman, Alessia Battisti, Ahmed Baruwa, Ankur Bapna, Pallavi Baljekar, Israel Abebe Azime, Ayodele Awokoya, Duygu Ataman, Orevaoghene Ahia, Oghenefego Ahia, Sweta Agrawal, and Mofetoluwa Adeyemi. 2022. Quality at a glance: An audit of web-crawled multilingual datasets. Transactions of the Association for Computational Linguistics, 10:50–72.

Woosuk Kwon, Zhuohan Li, Siyuan Zhuang, Ying Sheng, Lianmin Zheng, Cody Hao Yu, Joseph E. Gonzalez, Hao Zhang, and Ion Stoica. 2023. Efficient memory management for large language model serving with pagedattention. In Proceedings of the ACM SIGOPS 29th Symposium on Operating Systems Principles.

Senyu Li, Jiayi Wang, Felermino D. M. A. Ali, Colin Cherry, Daniel Deutsch, Eleftheria Briakou, Rui Sousa-Silva, Henrique Lopes Cardoso, Pontus Stenetorp, and David Ifeoluwa Adelani. 2025. SSA-COMET: Do LLMs outperform learned metrics in evaluating MT for under-resourced African languages? In Proceedings of the 2025 Conference on Empirical Methods in Natural Language Processing, pages 12990–13009, Suzhou, China. Association for Computational Linguistics.

Ali Al'Amin Mazrui, Alamin M Mazrui, and Alamin Mazrui. 1998. The Power of Babel: language and governance in the African experience. University of Chicago Press.

Arvind Neelakantan, Tao Xu, Raul Puri, Alec Radford, Jesse Michael Han, Jerry Tworek, Qiming Yuan, Nikolas Tezak, Jong Wook Kim, Chris Hallacy, Johannes Heidecke, Pranav Shyam, Boris Power, Tyna Eloundou Nekoul, Girish Sastry, Gretchen Krueger, David Schnurr, Felipe Petroski Such, Kenny Hsu, Madeleine Thompson, Tabarak Khan, Toki Sherbakov, Joanne Jang, Peter Welinder, and Lilian Weng. 2022. Text and code embeddings by contrastive pre-training.

Wilhelmina Nekoto, Vukosi Marivate, Tshinondiwa Matsila, Timi Fasubaa, Taiwo Fagbohungbe, Solomon Oluwole Akinola, Shamsuddeen Muhammad, Salomon Kabongo Kabenamualu, Salomey Osei, Freshia Sackey, Rubungo Andre Niyongabo, Ricky Macharm, Perez Ogayo, Orevaoghene Ahia, Musie Meressa Berhe, Mofetoluwa Adeyemi, Masabata Mokgesi-Selinga, Lawrence Okegbemi, Laura Martinus, Kolawole Tajudeen, Kevin Degila, Kelechi Ogueji, Kathleen Siminyu, Julia Kreutzer, Jason Webster, Jamiil Toure Ali, Jade Abbott, Iroro Orife, Ignatius Ezeani, Idris Abdulkadir Dangana, Herman Kamper, Hady Elsahar, Goodness Duru, Ghollah Kioko, Murhabazi Espoir, Elan van Biljon, Daniel Whitenack, Christopher Onyefuluchi, Chris Chinenye Emezue, Bonaventure F. P. Dossou, Blessing Sibanda, Blessing Bassey, Ayodele Olabiyi, Arshath Ramkilowan, Alp Öktem, Adewale Akinfaderin, and Abdallah Bashir. 2020. Participatory research for low-resourced machine translation: A case study in African languages. In Findings of the Association for Computational Linguistics: EMNLP 2020, pages 2144–2160, Online. Association for Computational Linguistics.

NLLB Team. 2024. Scaling neural machine translation to 200 languages. Nature, 630(8018):841–846.

NLLB Team, Marta R. Costa-jussà, James Cross, Onur Çelebi, Maha Elbayad, Kenneth Heafield, Kevin Heffernan, Elahe Kalbassi, Janice Lam, Daniel Licht, Jean Maillard, Anna Sun, Skyler Wang, Guillaume Wenzek, Al Youngblood, Bapi Akula, Loic Barrault, Gabriel Mejia Gonzalez, Prangthip Hansanti, John Hoffman, Semarley Jarrett, Kaushik Ram Sadagopan, Dirk Rowe, Shannon Spruit, Chau Tran, Pierre Andrews, Necip Fazil Ayan, Shruti Bhosale, Sergey Edunov, Angela Fan, Cynthia Gao, Vedanuj Goswami, Francisco Guzmán, Philipp Koehn, Alexandre Mourachko, Christophe Ropers, Safiyyah Saleem, Holger Schwenk, and Jeff Wang. 2022. No language left behind: Scaling human-centered machine translation.

OpenAI, :, Aaron Hurst, Adam Lerer, Adam P. Goucher, Adam Perelman, Aditya Ramesh, Aidan Clark, AJ Ostrow, Akila Welihinda, Alan Hayes, Alec Radford, Aleksander M ądry, Alex Baker-Whitcomb, Alex Beutel, Alex Borzunov, Alex Carney, Alex Chow, Alex Kirillov, Alex Nichol, Alex Paino, Alex Renzin, Alex Tachard Passos, Alexander Kirillov, Alexi Christakis, Alexis Conneau, Ali Kamali, Allan Jabri, Allison Moyer, Allison Tam, Amadou Crookes, Amin Tootoochian, Amin Tootoonchian, Ananya Kumar, Andrea Vallone, Andrej Karpathy, Andrew Braunstein, Andrew Cann, et al. 2024. Gpt-4o system card.

Maja Popović. 2015. chrF: character n-gram F-score for automatic MT evaluation. In Proceedings of the Tenth Workshop on Statistical Machine Translation, pages 392–395, Lisbon, Portugal. Association for Computational Linguistics.

Kwesi Kwaa Prah. 2018. The challenge of language in post-apartheid south africa. Retrieved July, 19:2023.

Ricardo Rei, Craig Stewart, Ana C Farinha, and Alon Lavie. 2020. COMET: A neural framework for MT evaluation. In Proceedings of the 2020 Conference on Empirical Methods in Natural Language Processing (EMNLP), pages 2685–2702, Online. Association for Computational Linguistics.

Alejandro R. Salamanca, Diana Abagyan, Daniel D'souza, Ammar Khairi, David Mora, Saurabh Dash, Viraat Aryabumi, Sara Rajaee, Mehrnaz Mofakhami, Ananya Sahu, Thomas Euyang, Brittawnya Prince, Madeline Smith, Hangyu Lin, Acyr Locatelli, Sara Hooker, Tom Kocmi, Aidan Gomez, Ivan Zhang, Phil Blunsom, Nick Frosst, Joelle Pineau, Beyza Ermis, Ahmet Üstün, Julia Kreutzer, and Marzieh Fadaee. 2026. Tiny aya: Bridging scale and multilingual depth.

Aaditya Singh, Adam Fry, Adam Perelman, Adam Tart, Adi Ganesh, Ahmed El-Kishky, Aidan McLaughlin, Aiden Low, AJ Ostrow, Akhila Ananthram, Akshay Nathan, Alan Luo, Alec Helyar, Aleksander Madry, Aleksandr Efremov, Aleksandra Spyra, Alex Baker-Whitcomb, Alex Beutel, Alex Karpenko, Alex Makelov, Alex Neitz, Alex Wei, Alexandra Barr, Alexandre Kirchmeyer, Alexey Ivanov, Alexi Christakis, Alistair Gillespie, Allison Tam, Ally Bennett, Alvin Wan, Alyssa Huang, Amy McDonald Sandjideh, et al. 2026. Openai gpt-5 system card.

Yirong Sun, Dawei Zhu, Yanjun Chen, Erjia Xiao, Xinghao Chen, and Xiaoyu Shen. 2025. Fine-grained and multi-dimensional metrics for document-level machine translation.

Yuqing Tang, Chau Tran, Xian Li, Peng-Jen Chen, Naman Goyal, Vishrav Chaudhary, Jiatao Gu, and Angela Fan. 2021. Multilingual translation from denoising pre-training. In Findings of the Association for Computational Linguistics: ACL-IJCNLP 2021, pages 3450–3466, Online. Association for Computational Linguistics.

Gemini Team, Petko Georgiev, Ving Ian Lei, Ryan Burnell, Libin Bai, Anmol Gulati, Garrett Tanzer, Damien Vincent, Zhufeng Pan, Shibo Wang, et al. 2024a. Gemini 1.5: Unlocking multimodal understanding across millions of tokens of context. arXiv preprint arXiv:2403.05530.

Gemma Team, Morgane Riviere, Shreya Pathak, Pier Giuseppe Sessa, Cassidy Hardin, Surya Bhupatiraju, Léonard Hussenot, Thomas Mesnard, Bobak Shahriari, Alexandre Ramé, et al. 2024b. Gemma 2: Improving open language models at a practical size. arXiv preprint arXiv:2408.00118.

The Gemini Team. 2026. Gemini 3.1 flash-lite: Built for intelligence at scale.

Ngũgĩ wa Thiong'o. 1986. Decolonising the Mind: The Politics of Language in African Literature. Heinemann, Portsmouth, NH. Discusses how colonial languages dominate institutional frameworks and academic templates.

Hao Yu, Tianyi Xu, Michael A. Hedderich, Wassim Hamidouche, Syed Waqas Zamir, and David Ifeoluwa Adelani. 2026. Afriquellm: How data mixing and model architecture impact continued pre-training for african languages.

## A Uchakataji wa data

## A.1 Usafishaji wa tafsiri

Tulitumia utaratibu mkali wa usafishaji wa data ili kuhakikisha ubora wa tafsiri. Kwanza, tuliondoa sentensi ambazo hazikutafsiriwa: hali ambapo maandishi ya Kiingereza yalionekana bila kubadilika katika safu za lugha lengwa au kinyume chake (kwa kawaida majina ya sehemu kama vile Abstract au Introduction). Pili, tulichuja sentensi zenye neno moja, ambazo mara nyingi zilikuwa vichwa vya sehemu (k.m., "Title," "Abstract," "Introduction") ambavyo vilitoa ishara ndogo au isiyo na maana ya mafunzo hata zikitafsiriwa. Kwa tafsiri ya kiwango cha sentensi, tuliondoa nakala rudufu za sentensi za Kiingereza huku tukihifadhi utokeaji wake wa kwanza na tafsiri zinazolingana katika lugha lengwa zote ili kuzuia modeli kukariri maudhui yaliyorudiwa. Katika kiwango cha hati, tulihifadhi marudio hayo ili kuhifadhi mtiririko wa asili na mshikamano wa muundo wa hati.

## A.2 Usawazishaji wa faharasa

Glosari za istilahi za kisayansi zilifanyiwa uchakataji wa awali ili kuwezesha ulinganishaji thabiti wa istilahi wakati wa tafsiri. Tuliondoa nafasi nyeupe zisizo za lazima na kubadilisha viingizo vyote kuwa herufi ndogo, hivyo kuwezesha ulinganishaji usiozingatia ukubwa wa herufi kati ya istilahi za glosari na matokeo yake katika maandishi yaliyotafsiriwa. Usawazishaji huu ulionekana kuwa muhimu kwa kutambua na kutathmini kwa usahihi matumizi ya istilahi za kisayansi katika lugha mbalimbali.

## A.3 Mgawanyo wa data

Modeli zote zilitumia migawanyo sawa ya 80/10/10 kwa seti za mafunzo, uthibitishaji, na majaribio. Muhimu zaidi, mgawanyo ulifanywa katika kiwango cha kikoa badala ya nasibu: tuligawa makala kamili (pamoja na sentensi zake zote) kwa kila mgawanyo huku tukihakikisha kila mgawanyo una angalau waraka mmoja kutoka kwa kila moja ya vikoa 11 vya kisayansi. Mbinu hii ya utabakishaji wa kikoa inadumisha utofauti wa kikoa katika migawanyo na kuzuia ufaafu kupita kiasi wa kikoa mahususi, hivyo kuwezesha tathmini thabiti ya ujumlishaji wa kikoa mtambuka. Jedwali la 1 linatoa takwimu za kina kwa kila mgawanyo, likionyesha hesabu za sentensi na nyaraka kwa kila kikoa.

## B Maelezo ya uboreshaji

## B.1 Modeli ya NLLB ya lugha nyingi

Tulifanya fine-tuning ya modeli ya NLLB-200-distilled-600M kwa kutumia Fairseq na mafunzo ya lugha nyingi katika mielekeo yote 12 ya jozi ya lugha kwa wakati mmoja (eng→xxx na xxx→eng). Modeli ilianzishwa kutoka kwenye checkpoint iliyofunzwa awali (facebook/nllb-200-distilled-600M) na kufanyiwa fine-tuning kwa kutumia usanidi chaguomsingi uliotolewa katika Tang et al. (2021). Usanidi chaguomsingi hutumia sampuli ya jotoridi (τ = 1.5), vipashio msingi vya lugha vya kisimbaji upande wa chanzo pamoja na vipashio msingi vya lugha vya kisimbuaji, ulainishaji wa lebo (0.2), kiboreshaji cha Adam (β<sub>1</sub> = 0.9, β<sub>2</sub> = 0.98, ϵ = 1e−06), ratiba ya kiwango cha ujifunzaji ya mzizi wa kipeo cha pili kinyume chenye kiwango cha awali cha ujifunzaji cha 3e−05, visasisho 2,500 vya kupasha joto, upeo wa visasisho 40,000, dropout (0.3), dropout ya umakini (0.1), uozo wa uzani (0.0), upeo wa vipashio msingi kwa kila kundi (1,024), na mkusanyiko wa mwinamo (update-freq=2). Tulihifadhi checkpoints kila baada ya visasisho 5,000, tukihifadhi checkpoints 10 za mwisho, na tukatumia mbegu 222 kwa ajili ya urudiaji. Mafunzo yalitumia usawazishaji wa tabaka la kisimbaji na kisimbuaji kabla ya tabaka ndogo pamoja na usawazishaji wa tabaka la upachikaji.

## B.2 Modeli za lugha mbili za M2M100 na NLLB

Tulifanyia fine-tuning modeli za M2M100 (418M na 1.2B) na NLLB (600M na 1.3B) kwa kutumia maktaba ya Hugging Face Transformers na hati ya fine-tuning iliyotolewa katika Adelani et al. (2022a), kwa kutumia usanidi chaguomsingi. Tulidumisha vigezo vya juu thabiti katika modeli zote: ukubwa wa kundi kwa kila kifaa (16), hatua za mkusanyiko wa mwinamo (2), kiwango cha ujifunzaji (5e−05), vipindi 10 vya mafunzo na usimamishaji wa mapema (uvumilivu=3), kiboreshaji cha AdamW, kipangaji cha kiwango cha ujifunzaji cha mstari chenye hatua 500 za joto, na tathmini katika kila kipindi. Modeli zilitumia mafunzo ya ushabaha mchanganyiko wa fp16 na zilihifadhiwa kulingana na hasara bora ya uthibitishaji.

## B.3 LLM za chanzo huria

Mbali na modeli zilizorekebishwa kwa undani za daraja r=64, tunafunza zaidi r=4 kwa uondoaji vipengele wa daraja katika Jedwali 15. LoRA inalenga makadirio ya kawaida ya q,k,v,o na gate,up,down. Mafunzo yanatumia urefu wa juu wa mfuatano 2048, ukubwa wa kundi 4 kwa kila kifaa, mkusanyiko wa mwinamo 4, AdamW 8-bit, ratiba ya mstari yenye hatua 5 za joto, kiwango cha ujifunzaji 2×10<sup>−4</sup>, uozo wa uzani 0.01, vipindi vya juu 10 na usimamishaji wa mapema wa uvumilivu-2, bf16 (fp16 mbadala), mbegu 3407. Modeli zilizorekebishwa kwa maelekezo hutumia kiolezo chao asili cha mazungumzo na tunafanya hasara ihesabiwe kwenye sehemu ya msaidizi pekee.

## C Tathmini

Modeli zote zilitathminiwa kwa kutumia hati ya nje iliyounganishwa ya tathmini badala ya kutegemea vipimo vya tathmini vilivyojengwa ndani kutoka kwa mifumo ya mafunzo. Wakati wa majaribio ya awali, tuliona tofauti za kimfumo kati ya tathmini za mfumo wa mafunzo na utekelezaji sanifu wa vipimo, hasa katika Adelani et al. (2022a). Kutofautiana huku kunaweza kuripoti vibaya ubora wa tafsiri na kufanya ulinganisho wa modeli mbalimbali usiwe wa kuaminika. Kwa kutenganisha tathmini na mafunzo, tulihakikisha vipimo thabiti na vinavyoweza kulinganishwa katika hali zote za majaribio.

## C.1 Uzalishaji wa tafsiri

Modeli za seq2seq zilizorekebishwa kwa mafunzo Baada ya kukamilika kwa mafunzo, tulizalisha utabiri kwa seti zote za majaribio kwa kutumia checkpoint bora ya kila modeli (iliyochaguliwa kwa hasara ya uthibitishaji). Utabiri ulisimbuliwa kwa kutumia utafutaji wa beam wenye ukubwa wa beam wa 5 na urefu wa juu wa vipashio msingi 200.

LLM Zilizorekebishwa Kwa LLM za uzito-wazi zilizorekebishwa, tulitumia vLLM kwa usimbuaji wa pupa, upeo wa vipashio msingi vipya 512, adhabu ya kurudia 1.08, na vipashio msingi vya kusimamisha vya kiolezo cha mazungumzo cha modeli. Tuliongeza adhabu ya kurudia na vipashio msingi vya kusimamisha wazi baada ya kuharibika kwa Tiny-Aya-Global.

LLM za zero-shot na few-shot Kwa modeli funge (GPT-4o, Gemini-1.5-Flash, GPT-5.4, Gemini-3.1-Flash-Lite), tulifikia API kwa kuweka jotoridi kuwa 0 kwa matokeo yasiyobadilika na vipashio msingi vya juu kuwa 512. Kwa LLM saba za uzani wazi (Llama3-8B, Gemma2-9B-IT, AfriqueLlama-8B, AfriqueQwen-8B, Tiny-Aya-Earth, Tiny-Aya-Global, TranslateGemma-12B), tulitumia usimbuaji wa pupa kwa jotoridi 0 na urefu wa juu wa uzalishaji wa vipashio msingi 512. Mifano ya few-shot (inapotumika) ilichaguliwa kutoka seti ya mafunzo ama kwa nasibu au kwa kutumia utafutaji wa ufanano wa semantiki kulingana na upachikaji wa OpenAI (Neelakantan et al., 2022). Mifano yote ilipangwa kwa usawa kwenye modeli zote kwa kutumia violezo vya ingizo vilivyoelezwa katika Violezo 1 na 2.

Tafsiri ya kiwango cha hati Kwa majaribio ya kiwango cha hati, tuliongeza urefu wa juu wa uzalishaji hadi vipashio msingi 1024 kwa LLM ili kushughulikia tafsiri ndefu zaidi. Modeli za Seq2seq zilidumisha utafutaji wa beam kwa ukubwa wa beam wa 5.

Vidhibiti vya usimbuaji na ukaguzi wa mikono Makisio yote ya LLM yaliyorekebishwa vizuri huendesha usimbuaji wa pupa kwa kutumia vipashio msingi vya mwisho wa zamu vya kiolezo cha mazungumzo cha modeli kama masharti ya kusimamisha wazi na adhabu ndogo ya kurudia (1.08). Tulipitisha vidhibiti hivi baada ya ukaguzi wa sampuli wa kawaida kugundua adapta moja (Tiny-Aya-Global) ikizalisha matokeo yenye sentensi-mbili (<sent>.<sent>) kwenye jozi sita za →Kiingereza. Urudiaji huo ulipunguza COMET kwa nusu huku ukiacha chrF ikiwa tambarare kimsingi: kwa mfano, kwenye lug→eng, COMET ilishuka kutoka 63.9 hadi 21.9, lakini chrF ilibadilika tu kutoka 47.0 hadi 44.9. Mwingiliano wa n-gramu huokoka urudiaji, kwa hivyo kipimo cha umbo la uso hakikuashiria kushindwa. Somo ni pana zaidi ya hitilafu moja: tunapendekeza kuoanisha vipimo vya kiskali na mtazamo mfupi wa kibinadamu kwenye sampuli ya matokeo na kuchukulia mapengo makubwa baina ya vipimo (COMET dhidi ya chrF hapa) kama ishara nafuu ya kuharibika yenyewe. Tunaandika muundo uleule wakati wa makisio kwa LLM tatu za wazi katika Jedwali 12.

Mpangilio wa ICL LLM zote saba za wazi na mifano minne iliyofungwa (GPT-4o, Gemini-1.5-Flash, na GPT-5.4 na Gemini-3.1-Flash-Lite mpya zaidi) zinatathminiwa katika hali ya zero-shot na ICL. Katika kiwango cha sentensi tunachukua mpangilio mmoja kwa LLM zote kumi na moja – kiolezo 5, 10-shot, T =0 – kwa ulinganisho wa haki wa wazi dhidi ya funge; tunahalalisha kila sehemu hapa chini. Katika kiwango cha hati, ambapo pembejeo za chanzo ni ndefu, tunapunguza mifano ya muktadha hadi moja na kuripoti ICL ya zero-shot na 1-shot kwa ingizo la kawaida kwa T =0 (Jedwali 5); uondoaji vipengele wa kiolezo/shot wa kiwango cha hati (violezo 1–3, {0,1}-shot) uko katika Jedwali 17.

Tulifanya makisio kwenye LLM za wazi kwa kutumia vLLM (Kwon et al., 2023) kwa usimbuaji wa pupa (T =0) na seti sare ya vidhibiti vya kuzuia uharibifu - adhabu ya kurudia 1.08, vipashio msingi vya asili vya kusimamisha vya kiolezo cha mazungumzo, na ushughulikiaji wa kawaida wa EOS - ambayo iliondoa mizunguko ya hali mbaya zaidi ya ufasaha bila maana iliyoonekana katika utekelezaji wa mapema bila kuathiri kwa kipimo modeli zilizokuwa na tabia nzuri. Tulichagua mifano ya ICL kutoka kwa mgawanyo wa mafunzo kwa sampuli nasibu au ufanano wa semantiki juu ya upachikaji wa OpenAI (Neelakantan et al., 2022); msingi wa urejeshaji nasibu ni safu wima ya vanilla ya 5-shot katika Jedwali 12. Kwa modeli zilizofungwa, tulifanya pia uondoaji vipengele wa urejeshaji na jotoridi (Jedwali 10). Violezo na sampuli ya ingizo la 5-shot ziko katika Violezo 1, 2 na Mfano 1.

Uhalalishaji wa usanidi Tunahalalisha vipengele vitatu vya usanidi wa kiwango cha sentensi hapa chini.

Kwa nini kiolezo 5: Katika violezo vitano vya ingizo tulivyojaribu, kiolezo 5 kinalingana au kuongoza kwa wingi wa jozi za mwelekeo kwa GPT-4o na Gemini-1.5-Flash (Kielelezo 3 na 4) na kiko ndani ya 0.5 COMET ya kila kiwango cha juu kwa safu mlalo katika modeli sita za rejea katika Jedwali 13; violezo 3 na 5 vinatawala mbadala (tofauti ya 1–3 COMET) juu ya violezo 1, 2, 4, na kufanya kiolezo 5 kuwa chaguo bora na la kuaminika zaidi kwa watoa huduma wote.

Kwa nini 10-shot: Katika kiolezo 5 kilichowekwa, kuhamia kutoka 5- hadi 10-shot kunanunua isiyozidi 1.4 COMET (kwenye Llama3-8B) na isiyozidi 0.2 COMET kwa modeli nne zilizofungwa; 10→20-shot inanunua isiyozidi 0.2 COMET kwenye modeli yoyote ya rejea, chini ya kizingiti cha 1-COMET tulichoweka kwa hesabu ya juu ya shot.

Kwa nini T =0: Kurudia usanidi mkuu wa kila modeli iliyofungwa kwa T =0.6 kunasogeza wastani kwa isiyozidi ±0.7 COMET (Jedwali 10); tunachagua T =0 (greedy) kwa uzalishaji tena.

## C.2 Vipimo

Sera ya Kuripoti Tunaripoti ngazi ya vipimo vitatu vya kiotomatiki kwa sera ifuatayo:

1. SSA-COMET (Li et al., 2025) ndicho kipimo kikuu katika kila jedwali la matini kuu. Ni lahaja ya COMET iliyorekebishwa kwa lugha za Kiafrika na ndicho kipimo pekee kinachofanya kazi katika kiwango cha semantiki kwa lugha hizi. Miangazo ya herufi nzito/italiki na madai ya kimaandishi katika matini kuu hufuatilia SSA-COMET isipokuwa imeelezwa waziwazi.

2. chrF (Popović, 2015) huripotiwa bega kwa bega na SSA-COMET wakati (a) cheo cha COMET dhidi ya chrF kinapotofautiana kwenye matokeo yanayostahili kuangaziwa, au (b) tofauti yenyewe ndiyo matokeo (kuzorota – COMET ≫ chrF). Vinginevyo, tunaacha chrF kutoka kwenye matini kuu ili kuweka majedwali yakiwa mafupi.

3. BLEU hukokotolewa kwa kila seti ya utabiri na itatolewa pamoja na msimbo na utabiri, lakini hairipotiwi katika makala.

Sera hii inafuata mafunzo yaliyopatikana kutokana na tofauti za vipimo kwenye jaribio la NLLB-600M la lugha nyingi (Kielelezo 2, ambapo COMET na chrF hazikubaliani kuhusu lugha zipi ni ngumu zaidi) na juu ya uharibifu wa LLM wazi uliotambuliwa kupitia mapengo makubwa ya COMET − chrF katika Jedwali 12.

Kwa nini SSA-COMET na chrF Vipimo vya kujifunza kama vile COMET (Rei et al., 2020) vinahusiana kwa kiasi kikubwa vyema na uamuzi wa binadamu kuliko vipimo vya mwingiliano wa uso (Kocmi et al., 2021), lakini COMET imefunzwa kwa kiasi kikubwa kwenye maamuzi ya lugha za Ulaya na inafanya vibaya kwenye lugha za Afrika, jambo ambalo lilichochea vibadala vilivyorekebishwa kwa Afrika. SSA-COMET (Li et al., 2025) imerekebishwa kwa ufafanuzi wa binadamu wa ubora wa MT unaohusisha jozi 14 za lugha za Afrika na ndicho kipimo cha kujifunza chenye nguvu zaidi kilichoripotiwa kwa MT ya Afrika kusini mwa Sahara, ikizidi vipimo vya awali vilivyorekebishwa kwa Afrika na kushindana na waamuzi wakubwa zaidi wa LLM; tunakipitisha kama kipimo chetu cha msingi, cha kiwango cha kisemantiki. Tunahifadhi chrF (Popović, 2015) kama ukaguzi wa uso: mwingiliano wa n-gramu za herufi hautegemei ugawaji wa tokeni na unahusiana vizuri zaidi kuliko BLEU kwa lugha zenye mofolojia tajiri, na kipimo cha uso kinakamilisha kile cha neva, kwa kuwa pengo kubwa kati ya COMET na chrF hufichua uzalishaji fasaha lakini usiolenga shabaha ambao COMET huvumilia. BLEU inakokotolewa kwa kila seti ya utabiri na kutolewa pamoja na msimbo, lakini hairipotiwi, ikiwa ndiyo isiyotegemewa zaidi kati ya hizo tatu hapa.

Ukokotoaji Utabiri wote na marejeleo yalichakatwa kupitia hati yetu sanifu ya tathmini, inayokokotoa alama za chrF (Popović, 2015) na SSA-COMET (Li et al., 2025). Kwa tathmini ya kiwango cha sentensi, tulikokotoa vipimo kwenye jozi za sentensi binafsi. Kwa tathmini ya kiwango cha hati, tulikokotoa vipimo kwenye tafsiri kamili za hati (sentensi zilizounganishwa). Mbinu hii ya hati moja huondoa tofauti zinazotokana na utekelezaji na kuhakikisha kuwa tofauti za utendaji zinaakisi uwezo halisi wa modeli badala ya kutofautiana kwa tathmini.

Mpangilio wa LLM-kama-jaji Kwa tathmini ya ubora wa tafsiri katika kiwango cha hati, tuliajiri zaidi majaji wawili wa LLM, GPT-5.5 na Gemini-3.1-Flash-Lite, kwa jotoridi 0 na maingizo thabiti katika modeli zote na jozi za lugha, tukifuata mbinu ya Sun et al. (2025) na Alabi et al. (2025). Kila jaji alitathmini vipimo vinne: ufasaha (1–5, juu ni bora), makosa ya usahihi, makosa ya msamiati, na makosa ya kisarufi (idadi, chini ni bora). Alama zilizoripotiwa katika Jedwali 18 ni wastani wa kila jaji; upatanifu baina ya majaji unachambuliwa katika Sehemu F. Maingizo ya tathmini yanawasilishwa katika Violezo 3–5.

## C.3 Mpangilio wa uondoaji vipengele wa mfumo uliofungwa

Uondoaji vipengele wa modeli funge unaripotiwa kwa Kiingereza→Lengwa pekee (Jedwali 10). Vitalu vinne vimeundwa ili nambari za kawaida na za kiolezo zisilinganishwe kamwe ndani ya kitalu kilekile.

Imeripotiwa, vanilla Vanilla zero-shot dhidi ya vanilla 5-shot katika T =0. Vanilla 5-shot inapatikana tu kwa GPT-5.4 na Gemini-3.1-Flash-Lite; GPT-4o na Gemini-1.5-Flash zinaonekana kama zero-shot pekee.

Imeripotiwa, yenye kiolezo zero-shot yenye kiolezo dhidi ya yenye kiolezo 10-shot kwa T =0. Zero-shot yenye kiolezo ni wastani wa kila jozi wa violezo vitatu vya makala vya 0-shot (1, 2, 4). 10-shot yenye kiolezo ndio usanidi bora wa kila modeli: kiolezo 5 kwa Gemini-1.5-Flash, GPT-5.4, na Gemini-3.1-Flash-Lite; kiolezo 3 kwa GPT-4o.

Uondoaji vipengele wa urejeshaji Uendeshaji uleule wa 10-shot yenye kiolezo kama katika kipengele kilichotangulia, ukilinganishwa na mifano ya 10-shot ya ufanano wa semantiki kwa T =0.

Uondoaji vipengele wa jotoridi T =0 dhidi ya T =0.6 katika usanidi miwili inayolinganishwa kwenye modeli zote nne zilizofungwa: zero-shot yenye kiolezo (wastani wa violezo 1, 2, 4 kwa 0-shot) na 10-shot bora ya kila modeli yenye kiolezo. Vanilla 0-shot kwa T =0.6 imetengwa kwa ajili ya ulinganifu.

Kuangazia kwa herufi nzito huashiria upeo wa kila safu ndani ya kipengele. Italiki huashiria bora kwa kila lugha katika safu mlalo za toleo moja la modeli (k.m. ICL dhidi ya zero-shot ndani ya darasa moja la mtindo wa prompt kwa modeli hiyo); italiki hukandamizwa wakati safu mlalo moja tu katika kundi la modeli ina data kwa safu wima hiyo.

## C.4 Ufunikaji wa istilahi: kiwango cha mafanikio cha istilahi ghafi na chenye masharti ya rejeleo

Kwa kila ingizo la faharasa (e, t) kwa kila lugha lengwa na kila mfumo, tunachunguza kila sentensi chanzi ya mgawanyo wa majaribio ambayo upande wake wa Kiingereza wenye herufi ndogo una e kama neno zima, na kuangalia kama t inaonekana popote katika utabiri wa modeli wenye herufi ndogo. Ulinganishaji wa neno zima upande wa chanzo huturuhusu kubainisha sentensi zinazostahiki kwa usahihi; upande wa lengwa tunaruhusu ulinganishaji wa tungo ndogo ili kuvumilia unyambulishaji wa kimofolojia na kuepuka kutolingana kwa hati ambako usemi wa kawaida wa mpaka wa neno wa Kilatini ungesababisha kwa Kiamhari. Kiwango ghafi cha mafanikio huchukua matukio yote yanayostahiki kama kigawe, huku kiwango cha mafanikio chenye masharti ya rejeleo hujiwekea kikomo kwa yale ambapo rejeleo la kitaalamu lenyewe lina t (kiwango hiki ni wastani wa 42.0% katika lugha zote, kwa sababu watafsiri mara nyingi walitoa ingizo la kamusi kupitia maumbo yaliyonyambulishwa au karibu na visawe badala ya umbo sanifu la kamusi). Jedwali la 6 linatoa viwango vyote viwili kwa Kiingereza→Lengwa kwa mifumo minane iliyochukuliwa kutoka Jedwali 2–5; safu wima za usaidizi huhesabu jozi za (sentensi, neno la istilahi) zinazostahiki chini ya kila kigawe.

## D Uboreshaji: rank ya LoRA, ya lugha mbili dhidi ya lugha nyingi

## D.1 Cheo cha LoRA

Jedwali la 15 linalinganisha LoRA r=4 dhidi ya r=64 kwa LLM sita zilizoboreshwa na zilizo wazi. Katika r=4, AfriqueLlama-8B ndio modeli yenye nguvu zaidi kwenye Kiamhariki→Kiingereza (67.6 COMET, kiwango cha juu zaidi katika jedwali zima); mafunzo yake ya awali ya Kiafrika tayari yanatoa hatua ya kuanzia ambayo adapta za kiwango cha chini hurekebisha haraka. Katika r=64, Tiny-Aya-G inatawala matokeo 9 kati ya 12, ikionyesha kuwa adapta kubwa zaidi hufungua uwezo wake kwa lugha nyingine. AfriqueQwen-8B inafuata nyuma LLM nyingine zilizo wazi katika viwango vyote viwili, ikipendekeza kuwa uboreshaji wa LoRA pekee hautoshi kuifikisha kwenye kiwango sawa kwenye kazi hii.

## D.2 Uboreshaji wa lugha mbili dhidi ya lugha nyingi

Jedwali la 16 linalinganisha uboreshaji wa lugha mbili dhidi ya lugha nyingi kwa familia tatu za modeli. Kwa NLLB, uboreshaji wa lugha mbili una nguvu zaidi kuliko checkpoints za (fupi, za hatua ya awali) za lugha nyingi za NLLB-600M (67.2 vs 39.8 wastani wa COMET katika checkpoint ya mwisho). Kwa Gemma-2-9B LoRA, lugha mbili inaongoza lugha nyingi kwa takriban 3.7 COMET au 5 chrF katika kiwango bora kinacholingana. Llama-3.1-8B ni ubaguzi kati ya familia tatu tulizojaribu: LoRA ya lugha mbili na ya lugha nyingi huishia kimsingi kufungana kwa takriban 57 COMET katika safu zinazolingana. Safu ya Lugha Mbili ya Llama yenye r=64 pia ni tofauti katika mwelekeo wa kinyume – chrF yake ni ya juu kuliko viwango vinavyoikaribia lakini ikiwa na COMET ya chini, ikionyesha kuwa inalingana na muundo wa nje wa herufi za marejeleo bila kuhifadhi maana, na inapaswa kutajwa kwa uangalifu. Kwa ujumla, faida ya lugha mbili ni thabiti kwenye seq2seq na Gemma, huku Llama ikiwa tahadhari ambayo tunaijadili katika Sehemu ya 6.

p18-01.png

Jedwali la 6: Kiwango cha kupata istilahi kwenye faharasa zilizotolewa za lugha mbili, Kiingereza→Lengwa, mgawanyo wa majaribio. Ghafi: utabiri una istilahi sanifu ya lengwa wakati chanzo kina istilahi ya Kiingereza (ulinganishaji wa neno zima). Kwa masharti ya rejeleo: utabiri una istilahi ya lengwa kwenye kikundi kidogo cha sentensi za chanzo zinazostahiki ambapo rejeleo lenyewe pia lina umbo sanifu (kiwango cha masharti ya rejeleo ni wastani wa 42.0% katika lugha zote, yaani watafsiri walitumia vibadala vilivyonyambulishwa au visawe vya karibu kwenye wingi wa sentensi zinazostahiki). Safu wima za usaidizi huhesabu jozi zinazostahiki za (sentensi, istilahi ya faharasa); safu mlalo za modeli funge zina usaidizi maradufu kwa sababu utabiri wao wa usanidi mkuu ulirekodiwa kutoka kwa vibadala vyote viwili vya urejeshaji wakati wa makisio. Uboreshaji huipatia NLLB-1.3B pointi 9.8 ghafi / 17.2 za masharti ya rejeleo; GPT-4o haifanyi vizuri zaidi kuliko NLLB ya zero-shot kwenye kipimo chochote, wakati GPT-5.4 na Gemini-3.1-Flash-Lite zinazalisha kupita kiasi umbo sanifu ikilinganishwa na rejeleo.

## D.3 Usawa wa kikoa na matokeo ya "usawa mdogo ni bora zaidi"

Zaidi ya hayo, Jedwali la 14 linatofautisha usambazaji wa sampuli ndani ya AfriScience-MT katika uondoaji vipengele kwa jumla ya kiasi cha mafunzo kisichobadilika (sentensi 5,792). Mipangilio mitatu ililinganishwa: τ=1 (idadi asilia za kikoa), τ=2 (lainisho la sqrt), na τ=∞ (sare katika vikoa vyote 11). Usawazishaji wa uzani wa sampuli huweka kila sentensi ya mafunzo inapatikana na hubadilisha tu mara ngapi kila moja inachaguliwa, jambo ambalo huturuhusu kutenga athari ya usambazaji kutoka kwa athari ya kiasi cha data – tofauti na ugawaji mdogo mgumu, ambao pia ungetupa ishara ya mafunzo inayoweza kutumika kutoka kwa vikoa vikubwa. Tuligundua kwamba usawazishaji wa kulazimishwa unadhuru: katika kiwango cha kila kikoa, tofauti (delta) ikilinganishwa na sampuli asilia zina rangi nyekundu zaidi (kushuka) kwenye vikoa vya kati na vikubwa na ni buluu chache tu zilizotawanyika (kupanda) kwenye vile vidogo zaidi (kama inavyoonyeshwa kwenye Kielelezo 7a). Kushuka kwa kikoa kimoja kukubwa zaidi ni 8.3 chrF kwenye Kiingereza→Kihausa. Kielelezo 7b kinapanga upya ∆ chrF kwa kila kikoa (τ=∞−τ=1) kwa ukubwa wa seti ya mafunzo, kikionyesha kwamba utaratibu wa usawa unasaidia tu vikoa vichache vidogo zaidi na unadhuru vile vyenye data nyingi. Hitimisho ni kwamba uboreshaji hunufaika zaidi kutokana na data asilia iliyosambazwa kwa wingi – ambapo vikoa vikubwa zaidi vinatoa ishara isiyo na uwiano – kuliko kutokana na usawa wa kikoa bandia, hata wakati usambazaji bandia "unalinda" vikoa vidogo zaidi. chrF na COMET zote zinakubaliana kuhusu mpangilio huu, huku COMET ikionyesha athari dhaifu kidogo.

## E LLM ICL

## E.1 Kiolezo cha ingizo dhidi ya idadi ya mifano

Jedwali 12 linatenganisha athari ya kiolezo cha ingizo kutoka kwa athari ya idadi ya mifano kwenye LLM za wazi kwa kuripoti 0-shot ya kawaida, 5-shot ya kawaida, 5-shot yenye kiolezo, na 10-shot yenye kiolezo bega kwa bega. Kwa modeli mbili safi, karibu faida yote kutoka vanilla hadi kiolezo (takriban 5–10 COMET) inatokana na kiolezo, si kwa idadi ya mifano: ∆ kutoka mifano 5 hadi 10 kwa kiolezo kisichobadilika 5 ni isiyozidi 1.5 COMET / 2.4 chrF. Kwa modeli tatu zilizoharibika za wazi, uundaji kiolezo huzalisha ∆ COMET chanya kubwa ikiambatana na ∆ chrF hasi kubwa (−21.7, −5.9, −23.9 mtawalia), ikithibitisha uharibifu. Msingi wa vanilla kwa hiyo ndio usomaji wa uaminifu zaidi kwa zile modeli tatu, na tunapendekeza kuchukulia namba zao za kiolezo kama mipaka ya juu ya utoshelevu badala ya tafsiri za uaminifu.

TranslateGemma-12B ni mfano unaofichua: kama mfano maalumu wa tafsiri ni nyeti kwa muundo wa ingizo, na ingizo la kiolezo la mifano 10 linamsukuma nje ya usambazaji kwenye matokeo fasaha yasiyolengwa (chrF inashuka kutoka 32.9 kwenye ingizo la vanilla hadi 12.2 inapowekwa kiolezo). Mfano huo huo ndio mfumo wazi imara zaidi katika kiwango cha hati (Jedwali 5), ambapo ingizo rahisi la vanilla la mfano 0/1 linamuweka mwaminifu, hivyo namba zake dhaifu za ICL za kiwango cha sentensi zinaakisi kutolingana kwa muundo wa ingizo badala ya kutoweza kutafsiri.

## E.2 Mchango wa faharasa uliotengwa katika ICL

Kiolezo 5 kinaweka tabaka za maingizo ya faharasa yanayohusiana na chanzo juu ya mifano michache ambayo kiolezo 3 tayari kinatoa, hivyo tofauti kati ya hivyo viwili inatenga mchango wa faharasa zaidi ya mifano. Kwa wastani katika jozi 12 za mwelekeo kwa mifano 10, ∆ hiyo ya faharasa pekee ni ndogo kwa kila mfumo wa ICL: Gemini-1.5-Flash +0.09 COMET / +1.03 chrF, Gemini-3.1-Flash-Lite −0.26 / +0.25, GPT-4o +0.02 / +0.50, GPT-5.4 −0.18 / -0.51, Gemma2-9B-IT +0.90 / +1.19, Llama3-8B +0.63 / +0.33. Kwa hiyo, uongozi wa kiwango cha sentensi wa modeli funge katika Jedwali 3 unatokana zaidi na mifano ya few-shot kuliko na sehemu ya faharasa iliyorejeshwa; faharasa hupita kwa ajili ya marejeleo mawili safi ya wazi (takriban COMET 1) lakini si kwa modeli funge. Hili halipunguzi mchango wa faharasa kwa ujumla (Sehemu ya 5.5 inaonyesha mapengo makubwa ya kumbukumbu ya istilahi sanifu): linasema kwamba sehemu ya ziada ya faharasa juu ya mifano haiongezi kitu kwa modeli funge. Ujumuishaji wa kamusi wakati wa mafunzo kwa LLM za wazi unasalia kuwa kazi ya baadaye.

## E.3 Modeli funge za zamani dhidi ya mpya

Jedwali 11 linalinganisha kila familia ya modeli funge (Gemini, GPT) kati ya matoleo yake ya zamani na mapya katika usanidi mkuu mbili: ICL ya kiwango cha sentensi (kiolezo 5, 10-shot, T =0) na vanilla 0-shot ya kiwango cha hati. Familia zote mbili zinaboresha katika pande zote mbili kwenye COMET; faida ya kiwango cha hati (+13–16 COMET) ni kubwa zaidi kuliko faida ya kiwango cha sentensi (+2–3 COMET). chrF inasonga katika mwelekeo sawa, na faida kubwa zaidi imejikita kwenye Kiingereza→Lengwa katika kiwango cha hati (+9–20 chrF).

## E.4 Uondoaji vipengele wa modeli funge

Jedwali la 10 linaonyesha kuwa katika usanidi uliopitishwa wa templeti ya mifano 10, hakuna mkakati wa urejeshaji (mifano thabiti ya kitempleti ya semantiki dhidi ya nasibu) wala jotoridi ya usimbuaji (T =0 dhidi ya T =0.6) inayobadilisha wastani kwa zaidi ya COMET 1 kwa yoyote kati ya mifano minne funge. Safu za mfano funge za Jedwali la 13 zinatoa gridi kamili ya templeti×mifano katika T =0; kwa GPT-4o na Gemini-1.5-Flash, Kielelezo cha 3 na 4 kinaonyesha gridi hiyo hiyo kwa taswira. Chaguo la templeti linachangia mabadiliko ya COMET 1–3, jambo ambalo lilihamasisha kupitishwa kwa templeti ya 5 katika matokeo makuu. Kwa modeli zilizofungwa, chaguo la kiolezo cha ingizo linatawala urejeshaji na jotoridi.

## E.5 Matokeo kamili ya chrF

Kwa uwazi, tunaripoti matokeo yanayolingana ya chrF ya kila jedwali la COMET katika makala, ili kila matokeo yanayotegemea COMET yaweze kuthibitishwa upya dhidi ya kipimo cha uso. Katika kiwango cha sentensi, Jedwali la 20 linaakisi ulinganisho wa zero-shot na uboreshaji laini wa Jedwali la 2, Jedwali la 21 ulinganisho wa ICL wa wazi-dhidi-ya-funge wa Jedwali la 3, na Jedwali la 23 uondoaji vipengele wa daraja la LoRA wa Jedwali la 15. Katika kiwango cha hati, Jedwali la 22 linaakisi Jedwali la 5. Kwa uondoaji vipengele wa usanidi wa modeli funge, Jedwali 24, Jedwali 25, na Jedwali 26 vinaakisi Jedwali 10, Jedwali 13, na Jedwali 17.

## F Matokeo ya mwamuzi wa LLM katika kiwango cha hati

Jedwali 18 linaripoti wastani kwa kila mwamuzi wa majaji wawili wa LLM (GPT-5.5 na Gemini-3.1-Flash-Lite) kwa modeli nne funge katika usanidi sita wa kiwango cha hati na vipimo vinne: ufasaha (1–5, juu zaidi ni bora), makosa ya usahihi, makosa ya msamiati, na makosa ya kisarufi (idadi, chini zaidi ni bora). Kwenye Kiingereza→Lengwa, GPT-5.4 na Gemini-3.1-Flash-Lite zinapunguza zaidi ya nusu idadi ya makosa ya usahihi kwa kila mwamuzi ya GPT-4o na Gemini-1.5-Flash, hadi 1.5 kutoka makosa 3.1–3.4, na vivyo hivyo hupunguza makosa ya msamiati hadi 1.5 kutoka 2.2–2.4. Ufasaha unafuata mpangilio uleule: modeli mbili mpya zaidi zina wastani wa 3.8/5 dhidi ya 2.6/5. Kwenye Lengwa→Kiingereza, ufasaha unajaa karibu 4.0/5 kwa modeli zote nne, makosa ya usahihi yanashuka ikilinganishwa na Kiingereza→Lengwa, na modeli mbili mpya zaidi zinadumisha uongozi wa wazi katika usahihi. Asimetria ya kimwelekeo inashikilia kwa modeli zote nne, huku Kiingereza→Lengwa kikiwa kigumu zaidi kila mara.

Kielelezo 8 kinakusanya makosa ya usahihi kwa kategoria (Tafsiri Isiyo Sahihi, Kutotaja, Kuongeza, Nyingine) kwa majaji wote wawili, mielekeo yote miwili, na usanidi sita. Tafsiri Isiyo Sahihi na Kutotafsiri huchangia sehemu kubwa ya makosa katika kila modeli na mwelekeo; Nyongeza ni ndogo mfululizo. Upunguzaji huu wa makosa ya usahihi umejikita katika Tafsiri Isiyo Sahihi na Kutotafsiri kwenye English→Target.

Upatanifu baina ya waamuzi Waamuzi wawili wanakubaliana kwa karibu kuhusu ufasaha (Pearson 0.84 katika uchunguzi 288 uliooanishwa; Jedwali 19) lakini wanatafsiri kipimo cha hesabu ya makosa kwa njia tofauti: mwamuzi wa Gemini-3.1-Flash-Lite anaripoti makosa ya usahihi, ya msamiati, na ya kisarufi mara 7–11 zaidi ya mwamuzi wa GPT-5.5, na waamuzi wawili hao wanaonyesha uwiano karibu sufuri au hasi kwenye vipimo vinavyotegemea hesabu. Ugunduzi wa kimaelezo unaoongoza matokeo makuu – GPT-5.4 na Gemini-3.1-Flash-Lite wanapunguza zaidi ya nusu hesabu ya makosa ya usahihi kwa kila mwamuzi ya GPT-4o na Gemini-1.5-Flash kwenye Kiingereza→Lengwa – unashikilia kwa waamuzi wote wawili (GPT-5.5: upunguzaji wa mara 25, 0.47 hadi 0.02; Gemini-3.1-Flash-Lite: upunguzaji wa mara 2, 6.02 hadi 2.95). Upunguzaji wa makosa ya msamiati na ya kisarufi kwenye mwelekeo huo unashikilia kwa mwamuzi wa GPT-5.5 lakini ni mdogo kwa mwamuzi wa Gemini-3.1-Flash-Lite (33% na 23%). Kwa hivyo tunaripoti wastani wa kila mwamuzi katika Jedwali 18 kwa uwazi na tunachukulia hesabu kamili kuwa tegemezi kwa mwamuzi.

Uwiano wa Pearson kwa kila modeli kati ya waamuzi wawili unafuata muundo wa jumla: ufasaha una uwiano mkubwa kwa kila modeli inayotathminiwa isipokuwa Gemini-3.1-Flash-Lite (0.96 Gemini-1.5, 0.93 GPT-4o, 0.67 GPT-5.4, 0.34 Gemini-3.1), huku usahihi ukielea karibu na sufuri (-0.43 hadi +0.22) na ya msamiati/ya kisarufi yakiwa hasi mfululizo (–0.19 hadi –0.85). Modeli inayotathminiwa ya Gemini-3.1 ndiyo ya kipekee kwenye upatanifu wa ufasaha.

Mgawanyo wa jaji–modeli inayotathminiwa (Gemini-3.1-Flash-Lite kama jaji na modeli inayotathminiwa) Kwa sababu Gemini-3.1-Flash-Lite inaonekana kama jaji na pia kama modeli inayotathminiwa, tunakusanya upya Jedwali 18 kwa kutumia jaji asiye na mgongano kwa kila modeli inayotathminiwa: kwa modeli zinazotathminiwa za Gemini-3.1 tunachukua tu uamuzi wa GPT-5.5, kwa modeli zinazotathminiwa za GPT tunachukua tu uamuzi wa Gemini-3.1, na kwa modeli mbili zinazotathminiwa zisizo za jaji (Gemini-1.5-Flash, GPT-4o) tunahifadhi wastani wa majaji wawili. Chini ya mgawanyo huu, GPT-5.4 dhidi ya GPT-4o bado inapata faida kubwa kwenye usahihi wa eng→xxx (5.97→2.67, punguzo la 55% chini ya jaji wa Gemini pekee), ikilingana na mwelekeo kama si ukubwa wa mkusanyiko wa majaji wawili wa makala. Uboreshaji wa Gemini-1.5→Gemini-3.1, hata hivyo, kimsingi umebatilishwa kwenye usahihi wa eng→xxx wakati Gemini haijihukumu tena (0.07→0.18 chini ya GPT-5.5 pekee, dhidi ya 3.07→1.43 chini ya wastani wa majaji wawili). Safu wima inayolingana ya xxx→eng inafuata muundo uleule (1.10→0.93 chini ya GPT-5.5 pekee). Mpangilio wa ufasaha haujabadilika. Kwa hivyo tunahifadhi wastani wa majaji wawili katika Jedwali 18 kwa ulinganifu wa GPT wa zamani dhidi ya mpya, na tunaepuka kuhusisha uboreshaji wa kizazi wa Gemini kwenye hesabu za makosa kwa jaji mmoja.

## G Athari kwa ufikiaji

NLLB-1.3B iliyoboreshwa inaweza kuendeshwa kwenye GPU moja ya kiwango cha kati, kufunzwa upya kwa gharama nafuu, kuendeshwa na taasisi za Afrika, na kukaguliwa mwisho hadi mwisho. Kwa upande mwingine, modeli zilizofungwa ambazo zinaongoza katika kiwango cha sentensi hutozwa kwa kila kipashio msingi na haziwezi kutumiwa nje ya mtandao. NLLB-1.3B iko ndani ya COMET 1 ya GPT-5.4 katika jozi 8 kati ya 12 za mwelekeo, inalingana kwenye eng→nso, na inashinda Gemini-3.1-Flash-Lite kwenye eng→nso na eng→zul; pia inatawala kila LLM ya uzani-wazi iliyoboreshwa. Hoja ya modeli za seq2seq zilizo wazi na zilizoboreshwa kwa ajili ya tafsiri ya kisayansi ya Kiafrika kwa hiyo pia ni hoja ya ufikiaji: modeli unaokaribia mifumo bora ya umiliki pia ni wa gharama nafuu zaidi kuendesha, unaoweza kukaguliwa zaidi, na unaokubalika zaidi kwa umiliki wa jamii. Modeli funge zinabaki kuwa muhimu kama benchmarks na kama mbadala kwa lugha ambapo data sambamba bado haipo, lakini hazipaswi kuwa msingi wa hadithi ya upelekaji.

Kwa nini hatukuboresha TranslateGemma-12B Uboreshaji wake chini ya skanisho letu la LoRA ungeongeza takriban mara tatu muda halisi ukilinganisha na LLM za wazi za 8–9B, na kwa kuwa tayari ni mfumo imara zaidi wa wazi wa kiwango cha hati wa zero-shot katika ulinganisho wetu, tulichagua kutumia bajeti ya kukokotoa kwenye ulinganisho wa moja kwa moja wa wazi dhidi ya funge badala yake.

## G.1 Gharama ya upelekaji na kumbukumbu

Jedwali la 9 linaripoti kilele cha kumbukumbu ya GPU na upitishaji kwa mifumo miwili iliyo wazi inayoshikilia matokeo yetu ya kiwango cha sentensi na hati, pamoja na gharama iliyochapishwa kwa kila kipashio msingi kwa modeli mbili kuu funge. Benchmark ni sentensi 970 za Kiingereza kutoka kwa mgawanyo wa majaribio wa AfriScience-MT (wastani wa maneno 21), inayolingana na hali ya upelekaji badala ya habari za kikoa cha jumla.

Mambo mawili yanabeba hoja ya ufikiaji. Kiwango cha kumbukumbu cha fp16 cha GB 6.1 cha NLLB-1.3B kinatoshea vizuri kwenye kadi ya matumizi ya kawaida ya GB 12; TranslateGemma-12B ikiwa na GB 26.3 bf16 haitoshei, na inahitaji A6000, RTX 4090 yenye usimamizi makini wa kumbukumbu, au bora zaidi. Kiwango cha kurudisha gharama cha kujihudumia pia kinabadilika kwa kiwango kikubwa ukilinganisha na msingi funge: GPT-5.4 ni mara 10× ya Gemini-3.1-Flash-Lite kwa bei ya pembejeo na matokeo, kwa hivyo tunaripoti zote mbili badala ya kutaja ile ghali zaidi. Nambari za upitishaji ni za seva pangishi ya A6000 iliyopatikana wakati wa marekebisho; uwiano wa NLLB-kwa-TranslateGemma unapaswa kudumu kwenye kadi sawa za Ampere, lakini takwimu kamili hazitabiriki kwa GPU za watumiaji bila kupima upya.

p21-01.png

Jedwali la 7: Ujumlishaji wa nje ya kikoa wa uboreshaji wa AS-MT. Wastani kwa kila kipimo katika jozi; FLORES-200 hutumia sentensi 1,012 kwa kila jozi, jaribio la MAFAND-MT sentensi 998–1,558 kwa kila jozi. ∆ COMET chanya inamaanisha uboreshaji wa AS-MT unazidi msingi wa kawaida wa NLLB-1.3B kwenye kipimo hicho cha nje ya kikoa. Safu wima za MAFAND zinajumuisha lugha tano ambazo MAFAND inashughulikia (amh, hau, lug, yor, zul) katika pande zote mbili; safu wima za FLORES zinajumuisha lugha zote sita lengwa katika pande zote mbili.

p21-02.png

Jedwali la 8: Muhtasari bora katika familia wa SSA-COMET. Kila seli ni kiwango cha juu kwa kila jozi ya lugha katika mifumo yote ndani ya familia, ikiwa na wastani katika jozi sita za mwelekeo huo. Herufi nzito: kiwango cha juu cha safu wima kwa kila mwelekeo. Seq2seq iliyoboreshwa (NLLB-1.3B) inafikia ndani ya COMET 1 ya ICL funge kwenye kiwango cha sentensi eng→xxx na COMET 1.3 kwenye →eng; ICL funge inaongoza kiwango cha hati kwa COMET 4.7 na 2.1.

## G.2 Ujumlishaji wa kikoa kingine wa uboreshaji wa AS-MT

Je, uboreshaji wa AS-MT unagharimu NLLB-1.3B umahiri wake wa kikoa cha jumla? Tunaendesha NLLB-1.3B ya kawaida (facebook/nllb-200-1.3B) na checkpoints za NLLB-1.3B zilizoboreshwa kwa AS-MT kwa kila mwelekeo kwenye benchmarks mbili za nje ya kikoa: jaribio la MAFAND-MT (kikoa cha habari, jozi 10 zinazofunika lugha zetu tano zinazopishana pande zote mbili) na devtest ya FLORES-200 (kikoa cha jumla, jozi 12 katika lugha zote sita lengwa). Jedwali la 7 linaripoti tofauti zilizooanishwa. Uboreshaji huo hauharibu benchmark yoyote na unapata faida kidogo: +0.95 COMET kwenye FLORES-200 (chanya kwenye jozi 10 kati ya 12) na +0.50 COMET kwenye MAFAND-MT (chanya kwenye jozi 7 kati ya 10). Faida kubwa zaidi kwa kila mwelekeo ni eng→yor (+5.32 COMET kwenye FLORES, +3.18 kwenye MAFAND), ambapo NLLB ya kawaida ilikuwa dhaifu zaidi na ishara ya AS-MT inahamishwa. Hasara kubwa zaidi kwa kila mwelekeo ni 0.78 COMET kwenye FLORES eng→nso, ndani ya kelele. Checkpoint inayoweza kujipangisha ambayo inafikia ndani ya COMET 1 ya GPT-5.4 kwenye tafsiri ya kisayansi kwa hiyo hairudi nyuma kwenye benchmarks za habari au za kikoa cha jumla.

p21-03.png

Jedwali la 9: Vipimo vya upelekaji. Kumbukumbu ya kilele inayojipangisha na upitishaji hupimwa kwenye NVIDIA RTX A6000 moja (Ampere, 48 GB); NLLB-1.3B inasimbua kwa utafutaji wa boriti (num_beams=5); TranslateGemma-12B inasimbua kwa pupa (do_sample=False), iliyochaguliwa kwa kipimo kibainishi. Safu ya "fp16" ya TranslateGemma-12B ni bfloat16 kwa sababu checkpoint inatolewa katika bf16 na inafurika katika float16; zote ni baiti 2 kwa kila parameta, kwa hiyo kumbukumbu ya kilele inahamishwa kwenye maunzi, lakini upitishaji hauhama. int8 inaripotiwa kwa ukamilifu na ni hatua duni ya uendeshaji kwenye mwenyeji huyu wa Ampere: kumbukumbu inashuka kwa kiasi huku upitishaji unashuka 3–3.5×. Bei za miundo funge ni viwango vilivyochapishwa kutoka kurasa za bei, zilizoangaliwa 2026-08; sentensi tofauti za chanzo hazigusi punguzo la pembejeo lililohifadhiwa, kwa hiyo safu mbili kuu za gharama ni pembejeo na matokeo.

p23-01.png

Jedwali la 10: Uondoaji vipengele wa modeli funge kwenye eng→xxx (COMET) kwa modeli nne funge (za zamani: GPT-4o, Gemini-1.5-Flash; mpya zaidi: GPT-5.4, Gemini-3.1-Flash-Lite). Vitalu vinne: ZS ya kawaida dhidi ya ICL; ZS yenye kiolezo dhidi ya ICL; urejeshaji (wenye kiolezo dhidi ya semantiki wa mifano 10); na jotoridi (T =0 dhidi ya T =0.6, zote zenye kiolezo). Kwa herufi nzito: upeo wa safu kwa kila kitalu. Kwa herufi za mlazo: bora kwa kila toleo katika safu za modeli hiyo. Tazama Sehemu C.3 kwa mpangilio kamili na mantiki nyuma ya kila kitalu.

p24-01.png

Jedwali 11: Mageuzi ya modeli funge, yamepangwa kwa familia (Gemini, GPT) huku ya zamani → mpya kutoka juu hadi chini na safu mlalo ya ∆ ikiripoti (mpya − zamani) kwa kila safu wima. Vitalu viwili: usanidi mkuu wa kiwango cha sentensi (template5_10shot, T =0) na usanidi mkuu wa kiwango cha hati (vanilla doc_0shot). Wastani wa kila mwelekeo katika lugha sita lengwa, pamoja na Wastani wa jumla. Safu mlalo za ∆ hufanya uboreshaji wa kizazi hadi kizazi wa modeli funge uonekane kwa mtazamo mmoja; familia zote mbili zinaboresha kwenye COMET katika mielekeo yote miwili, huku faida ya COMET ya kiwango cha hati (+13–16) ikiwa kubwa zaidi kuliko faida ya kiwango cha sentensi (+2–3). Herufi nzito: upeo wa safu wima ndani ya kila kitalu.

p24-02.png

Jedwali 12: ICL ya kawaida dhidi ya yenye kiolezo kwenye modeli mbili mpya funge (juu: Gemini-3.1-Flash-Lite, GPT-5.4) na LLM saba huria (chini), wastani wa mielekeo miwili katika jozi 12 za eng↔xxx kwa T =0, COMET na chrF bega kwa bega. V<sub>0</sub>: 0-shot ya kawaida (msingi); V<sub>5</sub>: 5-shot ya kawaida (few_shot, urejeshaji nasibu); T<sub>10</sub>: template5_10shot (usanidi wa matini kuu uliofungwa); ∆<sub>V→T</sub>=T<sub>10</sub>−V<sub>5</sub> ni faida kuu kutoka kawaida hadi yenye kiolezo; ∆<sub>Ts: 5→10</sub>=T<sub>s=10</sub>−T<sub>s=5</sub> hutenga athari ya idadi ya mifano (kiolezo kimewekwa kuwa template5). Ndani ya kila kikundi, modeli zenye safu wima zote zilizojazwa zimeorodheshwa juu ya kigawanyo cha ndani ya kikundi (Gemma2-9B-IT, Llama3-8B kwa modeli huria; Gemini-3.1, GPT-5.4 kwa modeli funge); LLM huria zilizobaki zinaonyesha “–” kwa maingizo yanayotokana na T<sub>5</sub>. Tofauti ya COMET ≫ chrF kwenye AfriqueLlama-8B, AfriqueQwen-8B, na TranslateGemma-12B inafichua ishara ya kuzorota: ∆<sub>V→T</sub> COMET chanya kubwa zikiambatana na ∆<sub>V→T</sub> chrF hasi kubwa (−21.7 / −5.9 / −23.9), ikionyesha matokeo fasaha yasiyolenga lengwa badala ya tafsiri halisi. Herufi nzito: upeo wa safu wima katika modeli zote 9.

p25-01.png

p26-01.png

Jedwali 13: Uondoaji vipengele wa kiolezo/idadi ya mifano kwa T =0 kwa modeli sita za marejeleo: mbili huria (Llama3-8B, Gemma2-9B-IT) na nne funge (za zamani: GPT-4o, Gemini-1.5-Flash; mpya: GPT-5.4, Gemini-3.1-Flash-Lite) (COMET). Kila safu mlalo ni usanidi wa (kiolezo, idadi ya mifano) (nambari ya kiolezo kwanza, idadi ya mifano kama hati ndogo s); safu mlalo iliyopigiwa mstari 5<sub>s=10</sub> ndio usanidi uliotumika kote kwenye makala. Herufi nzito: upeo wa safu wima kwa kila lugha ndani ya kila kitalu cha modeli. Safu mlalo ya wastani ya chini ya kila kitalu inaripoti wastani wa kila lugha katika usanidi mbalimbali. Idadi ya mifano imepunguzwa hadi 20; faida ya 10→20-shot ni ndogo.

p27-01.png

p27-02.png

Jedwali 14: Utendaji wa kiwango cha kikoa wa NLLB-1.3B kwenye tafsiri ya eng→xxx chini ya sampuli sare ya jotoridi (τ=∞). Nambari katika mabano ni badiliko linalohusiana na msingi wa usambazaji asilia (τ=1); bluu = uboreshaji, nyekundu = kupungua. Jumla ya kiasi cha mafunzo kinashikiliwa kuwa sentensi 5,792 katika hali zote mbili; ni uzito wa sampuli kwa kila mfano pekee ndio hubadilika.

p28-01.png

Kielelezo 2: Utendaji wa NLLB-600M ya lugha nyingi kulingana na masasisho ya mafunzo (40k, 80k, 200k, 400k); kila lugha imepangwa kama kikundi chake cha pau chenye mstari wa mwelekeo wa ndani ya kikundi. COMET na chrF hazikubaliani kwa kiasi kikubwa kuhusu ni lugha zipi ni ngumu zaidi.

p28-02.png

Jedwali 15: Uboreshaji wa LoRA wa LLM sita za programu huria katika vyeo viwili (COMET). Kila seli ni jozi moja ya (lugha, mwelekeo); kila modeli inaboreshwa kwa lugha mbili kwa kila jozi kwa vipindi 10 vya mafunzo kwa kusimamisha mapema. Kulinganisha r=4 (cheo cha chini, chenye ufanisi wa kigezo) dhidi ya r=64 (cheo kikuu kilichotumika kwingineko kwenye makala) hutenga athari ya uwezo wa adapta. Herufi nzito: alama bora kwa jozi hiyo ya (lugha, mwelekeo) katika vyeo vyote viwili; italiki: alama bora kwa jozi hiyo ndani ya kitalu kimoja cha cheo.

p29-01.png

Kielelezo 3: GPT-4o dhidi ya Gemini-1.5-Flash kwenye eng→xxx, katika violezo vitano vya ingizo na idadi ya mifano ∈ {0, 5, 10, 20}

p30-01.png

Kielelezo 4: GPT-4o dhidi ya Gemini-1.5-Flash kwenye xxx→eng, katika violezo vitano vya ingizo na idadi ya mifano ∈ {0, 5, 10, 20}

p31-01.png

Kielelezo 5: Utendaji kwa kila kikoa kwa jozi 12 za lugha zenye mwelekeo, zilizopangwa kwa lugha. Kila jozi inalinganisha mfumo bora kutoka kwa kila moja ya familia tatu za modeli: NLLB-1.3B (iliyoboreshwa), Gemma2-9B-IT (LoRA r=64), na GPT-5.4 (template5_10shot, T =0) katika vikoa 11 vya kisayansi.

p32-01.png

Kielelezo 6: Tafsiri ya zero-shot ya Kiafrika↔Kiafrika. Kila seli ni jozi moja ya chanzo→lengwa (safu = chanzo, safu wima = lengwa; diagonali zimeachwa). Safu ya juu: NLLB-1.3B; safu ya chini: M2M100-1.2B. Safu wima ya kushoto: ChrF; safu wima ya kulia: COMET.

p32-02.png

(a) chrF kwa kila kikoa kwa τ∈{1, 2, ∞} kwenye eng→xxx, wastani kwa lugha sita lengwa. Kila safu ni utaratibu mmoja wa sampuli; kila safu wima ni kikoa kimoja. Kivuli cheusi zaidi kinaonyesha chrF ya juu zaidi.

p32-03.png

(b) ∆ chrF kwa kila kikoa (τ=∞−τ=1), iliyopangwa kwa ukubwa wa kikoa cha seti ya mafunzo (kupanda). Pau hasi zinaonyesha vikoa ambapo sampuli sare inafanya vibaya kuliko usambazaji asilia; pau chanya zinaonyesha vikoa ambapo inasaidia.

Kielelezo 7: Uondoaji vipengele wa usawa wa kikoa ukionyeshwa: ramani ya joto (kushoto) inaonyesha kuwa sampuli sare (τ=∞) kwa ujumla ni mbaya zaidi kuliko sampuli asilia (τ=1) katika mchanganyiko mwingi wa (utaratibu, kikoa); mwonekano wa ∆ chrF uliopangwa kwa ukubwa (kulia) unaonyesha kuwa utaratibu sare unasaidia vikoa vichache tu vidogo na hudhuru vile vyenye data nyingi, huku kushuka kwa kikoa kimoja kukubwa zaidi kukiwa kwenye Afya (N=2,605). Mwenza wa Jedwali 14.

p33-01.png

Jedwali 16: Uboreshaji wa lugha mbili dhidi ya lugha nyingi kwenye eng→xxx (chrF na COMET bega kwa bega). Familia tatu za modeli: NLLB-600M (ulinganisho wa mfululizo wa checkpoints za lugha nyingi dhidi ya NLLB-600M na uboreshaji wa lugha mbili wa 1.3B); Llama-3.1-8B-Instruct (modeli ya maagizo sawa pande zote mbili); Gemma-2-9B msingi usio wa maagizo. Kwa NLLB, uboreshaji wa lugha mbili una nguvu kubwa zaidi kuliko checkpoints za lugha nyingi. Kwa Gemma LoRA, lugha mbili inaongoza kwa ∼3.7 COMET / ∼5 chrF katika rank bora. Kwa Llama LoRA, lugha mbili na lugha nyingi zinaishia kufungana kimsingi kwenye COMET (∼57). Herufi nzito: alama bora kwa lugha hiyo lengwa (au Wastani) ndani ya kila metriki, katika safu zote za jedwali.

p34-01.png

Kielelezo 8: Usambazaji wa makosa ya usahihi katika kiwango cha hati kwa modeli nne funge, zilizogawanywa kwa kategoria ya makosa (Tafsiri Isiyo Sahihi, Kutokuwepo, Nyongeza, Nyingine). Kila pai inakusanya makosa katika mipangilio sita ya violezo inayofanana kwa modeli za zamani na mpya na jozi sita za lugha katika mwelekeo huo; kategoria zimejumlishwa kwa waamuzi wawili wa LLM (GPT-5.5 na Gemini-3.1-Flash-Lite). n katika kila kichwa cha pai ni wastani wa idadi ya makosa ya usahihi kwa kila mwamuzi. Tafsiri Isiyo Sahihi (maudhui yaliyotafsiriwa vibaya) na Kutokuwepo (maudhui yanayokosekana) huchangia idadi kubwa ya makosa katika kila modeli na mwelekeo; Nyongeza (maudhui ya halusinesheni ambayo hayapo kwenye chanzo) ni ndogo mara kwa mara. Jozi mpya zaidi (GPT-5.4, Gemini-3.1-Flash-Lite) inapunguza zaidi ya nusu wastani wa idadi ya makosa kwa kila mwamuzi wa jozi ya zamani kwenye eng→xxx.

p35-01.png

Jedwali 17: Uondoaji vipengele wa kiolezo/idadi ya mifano katika kiwango cha hati kwa modeli nne funge (za zamani: GPT-4o, Gemini-1.5-Flash; mpya zaidi: GPT-5.4, Gemini-3.1-Flash-Lite) katika gridi ya violezo-3 × idadi ya mifano-2 (COMET). Kila safu ni mpangilio wa (kiolezo, idadi ya mifano) kwa modeli hiyo (nambari ya kiolezo kwanza, idadi ya mifano kama hati ndogo s). LLM za wazi hutumia mpangilio mmoja wa kiwango cha hati kila moja (hakuna vibadala vya kiolezo); tazama Jedwali 5 kwa ulinganisho wa kiwango cha hati wa wazi-dhidi-funge. Herufi nzito: upeo wa safu wima kwa kila lugha ndani ya kila kundi la modeli. Safu ya wastani ya chini ya kila kundi inaripoti wastani wa kila lugha katika mipangilio yote.

p36-01.png

Jedwali 18: Tathmini ya jaji wa LLM ya tafsiri za kiwango cha hati za modeli nne zilizofungwa kwenye usanidi sita wa violezo unaofanana kwa modeli za zamani na mpya. Alama ni wastani wa kila jozi wa waamuzi wawili (GPT-5.5 na Gemini-3.1-Flash-Lite). Ufasaha wa juu ni bora; idadi ya chini ya makosa ya usahihi / ya msamiati / ya kisarufi ni bora.

p36-02.png

Jedwali 19: Upatanifu baina ya waamuzi kwenye vipimo vinne vya tathmini ya kiwango cha hati. Kila safu inakusanya uchunguzi 288 uliooanishwa (modeli nne zilizofungwa × usanidi sita wa violezo × lugha lengwa sita × mielekeo miwili). Waamuzi wawili wanakubaliana kwa karibu kuhusu ufasaha lakini wanatafsiri kiwango cha idadi kamili ya makosa kwa njia tofauti, huku jaji wa Gemini-3.1-Flash-Lite akiripoti makosa mara 7–11 zaidi ya jaji wa GPT-5.5, na vipimo vinavyotegemea idadi vinaonyesha uwiano karibu sufuri au hasi.

p37-01.png

(a) Kiolezo 0: Kiolezo cha Vanilla

p37-02.png

(b) Kiolezo 1: Tafsiri ya kimsingi

p37-03.png

(c) Kiolezo 2: Tafsiri ya kisayansi

p37-04.png

(d) Kiolezo 3: Tafsiri yenye mifano

Kiolezo cha Ingizo 1: Violezo vya ingizo vya kiwango cha sentensi kwa ajili ya tathmini ya tafsiri (inaendelea kwenye ukurasa unaofuata)

p38-01.png

(e) Kiolezo 4: Tafsiri yenye faharasa

p38-02.png

(f) Kiolezo cha 5: Tafsiri yenye mifano na faharasa

Kiolezo cha Ingizo 1: Violezo vya ingizo vya kiwango cha sentensi kwa ajili ya tathmini ya tafsiri. Violezo vinatofautiana katika kiasi cha muktadha uliotolewa: maelekezo ya msingi (1), mkazo wa kisayansi (2), pamoja na mifano (3), pamoja na faharasa (4), na pamoja na mifano na faharasa vyote (5).

p39-01.png

(a) Kiolezo cha 1: Tafsiri ya msingi ya hati

p39-patch01.png

(b) Kiolezo cha 2: Tafsiri ya hati mahususi kwa kikoa

p39-02.png

(c) Kiolezo cha 3: Tafsiri iliyorahisishwa ya hati

p39-03.png

(d) Muundo wa mfano wa mifano michache

Kiolezo cha Ingizo 2: Violezo vya ingizo vya kiwango cha hati kwa ajili ya uzalishaji wa tafsiri. Kishikilia nafasi cha «shots» katika violezo 1-3 kinabadilishwa na muundo wa mifano michache (d) wakati n > 0. Mifano michache inachukuliwa sampuli nasibu kutoka seti ya mafunzo, ikilingana na kikoa cha hati lengwa.

p40-01.png

Kiolezo cha Ingizo 3: Tathmini ya ufasaha kwa ajili ya tathmini ya tafsiri ya kiwango cha hati

p41-01.png

Kiolezo cha Ingizo 4: Tathmini ya usahihi kwa tathmini ya tafsiri ya kiwango cha hati

p42-01.png

Kiolezo cha Ingizo 5: Tathmini ya mshikamano kwa ajili ya tathmini ya tafsiri ya kiwango cha hati

p43-patch01.png

Mfano wa Ingizo 1: Mfano wa ingizo lililozalishwa kwa tafsiri ya Kiingereza→Kihausa kwa kutumia kiolezo cha kiwango cha sentensi 5 (Kiolezo cha Ingizo 1f) chenye istilahi za faharasa na mifano 5. Ingizo la mfumo linachanganya maagizo ya kiolezo na mifano inayolingana na kikoa na istilahi, ikifuatiwa na matini chanzi itakayotafsiriwa.

p44-01.png

Jedwali 20: Utendaji wa kiwango cha sentensi wa zero-shot dhidi ya ulioboreshwa (chrF). Modeli nne za seq2seq (M2M100-418M, NLLB-600M, M2M100-1.2B, NLLB-1.3B) na LLM sita za chanzo huria zinaonekana katika vikundi vyote viwili vikuu; kikundi cha Zero-shot kinajumuisha zaidi TranslateGemma-12B (iliyotathminiwa lakini haikuboreshwa). LLM katika kikundi cha Uboreshaji hutumia LoRA r=64 kwa kila jozi. Modeli zimepangwa kialfabeti ndani ya kila kifungu kidogo. Herufi nzito: upeo wa safu wima ndani ya kikundi kikuu (Zero-shot au Uboreshaji); italiki: upeo wa safu wima ndani ya kifungu kidogo (seq2seq au LLM).

p45-01.png

Jedwali 21: LLM za chanzo huria dhidi ya funge katika ujifunzaji katika muktadha wa kiwango cha sentensi (chrF), safu zote kwenye usanidi sare wa template5_10shot (angalia Jedwali 25 kwa uondoaji vipengele wa kiolezo/mfano uliochagua usanidi huu). LLM bora ya chanzo huria katika kifungu cha zero-shot ni upeo wa kila jozi kati ya LLM saba za chanzo huria katika Jedwali 20. AfriqueLlama-8B, AfriqueQwen-8B, na TranslateGemma-12B huharibika kwenye ingizo hili (linaonekana kama COMET ≫ chrF katika safu zao); angalia Jedwali 12 kwa msingi wao wa ingizo la kawaida. Herufi nzito: utendaji bora kati ya zero-shot na ICL; italiki: utendaji bora ndani ya kikundi cha modeli za chanzo huria au funge.

p46-01.png

Jedwali 22: Zero-shot kiwango cha hati dhidi ya ujifunzaji katika muktadha wa mfano-1 (chrF). Vikundi viwili vikuu; kila kimoja kina vifungu vidogo vya modeli funge na LLM za chanzo huria. Modeli zimepangwa kialfabeti ndani ya kila kifungu kidogo. Herufi nzito: upeo wa safu wima ndani ya kikundi kikuu (Zero-shot au mfano-1); italiki: upeo wa safu wima ndani ya kifungu kidogo (funge au chanzo huria).

p46-02.png

Jedwali 23: Uboreshaji wa LoRA wa LLM sita za programu huria katika rank mbili (chrF). Kila seli ni jozi moja ya (lugha, mwelekeo); kila modeli inaboreshwa kwa lugha mbili kwa kila jozi kwa vipindi 10 vya mafunzo kwa kusimamisha mapema. Kulinganisha r=4 (rank ya chini, yenye ufanisi wa parameta) dhidi ya r=64 (rank kuu iliyotumika kwingineko katika makala) kunatenga athari ya uwezo wa adapta. Herufi nzito: alama bora kwa jozi hiyo ya (lugha, mwelekeo) katika rank zote mbili; italiki: alama bora kwa jozi hiyo ndani ya kifungu cha rank moja.

p47-01.png

Jedwali 24: Uondoaji vipengele wa API funge kwenye eng→xxx (chrF) kwa modeli nne funge (za zamani: GPT-4o, Gemini-1.5-Flash; mpya: GPT-5.4, Gemini-3.1-Flash-Lite). Vifungu vinne: ZS ya kawaida dhidi ya ICL; ZS yenye violezo dhidi ya ICL; urejeshaji (yenye violezo dhidi ya semantiki ya mifano-10); na jotoridi (T =0 dhidi ya T =0.6, zote zenye violezo). Herufi nzito: upeo wa safu wima kwa kila kifungu. Italiki: bora kwa kila toleo katika safu za modeli hiyo. Angalia Sehemu C.3 kwa usanidi kamili na mantiki nyuma ya kila kifungu.

p48-01.png

p49-01.png

Jedwali 25: Uondoaji vipengele wa kiolezo/idadi ya mifano kwa T =0 kwa modeli mbili za marejeleo ya wazi (Llama3-8B, Gemma2-9B-IT) na modeli nne zilizofungwa (chrF). Safu mlalo ni usanidi wa (kiolezo, idadi ya mifano) (nambari ya kiolezo kwanza, idadi ya mifano ikiwa hati ndogo s); safu mlalo iliyopigiwa mstari 5<sub>s=10</sub> ndio usanidi uliotumika katika matokeo makuu. Herufi nzito: upeo wa safu wima kwa kila lugha ndani ya kila kundi la modeli; wastani: wastani katika usanidi wote. Idadi ya mifano imepunguzwa hadi 20 (faida ya 10→20 ni ndogo).

p50-01.png

Jedwali 26: Uondoaji vipengele wa kiolezo/idadi ya mifano katika kiwango cha hati kwa modeli nne zilizofungwa (za zamani: GPT-4o, Gemini-1.5-Flash; mpya: GPT-5.4, Gemini-3.1-Flash-Lite) katika gridi ya violezo-3 × mifano-2 (chrF). Kila safu mlalo ni usanidi wa (kiolezo, idadi ya mifano) kwa modeli hiyo (nambari ya kiolezo kwanza, idadi ya mifano ikiwa hati ndogo s). LLM za wazi hutumia usanidi mmoja wa kiwango cha hati kila moja (hakuna vibadala vya kiolezo); tazama Jedwali 22 kwa ulinganisho wa kiwango cha hati kati ya wazi na zilizofungwa. Herufi nzito: upeo wa safu wima kwa kila lugha ndani ya kila kundi la modeli. Safu mlalo ya wastani ya chini ya kila kundi inaripoti wastani wa kila lugha katika usanidi wote.
