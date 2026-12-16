> Machine translation (sw) of "Advancing African NLP: UDMorph and flexiPipe" by Maarten Janssen, https://aclanthology.org/2026.africanlp-main.13/, licensed Creative Commons Attribution 4.0 International (https://creativecommons.org/licenses/by/4.0/). Translation by Ernst van Gassen (Arktos AI Lab), made with open models (fix-deepseek-v4-pro, glossary, madlad-7b, opus-mt, qwen3.6-27b); checked against the original by automated review, and sentences with errors were replaced by another open-model translation; not reviewed by a human; changes were made.

## Kuendeleza NLP ya Afrika: UDMorph na flexiPipe

Maarten Janssen

**Taasisi**  
Maarten Janssen  
UFAL, Faculty of Mathematics and Physics  
Charles University, Czechia  


## Muhtasari

Katika makala haya, tunawasilisha baadhi ya juhudi zetu za hivi karibuni za kutoa mifuatano ya uchakataji ya msingi ya NLP kwa lugha za Afrika. Hizi zinajumuisha miundombinu inayoitwa UDMorph ili kufanya data ya mafunzo inayolingana na UD iwe inapatikana kwa rasilimali ambazo hazina uhusiano wa tegemezi, na pakiti ya Python inayoitwa flexiPipe ili kutekeleza kwa urahisi mstari wa NLP katika zana mbalimbali za NLP kwa kutumia mbele moja, ikiwa ni pamoja na mifano inayotolewa na UDMorph. flexiPipe pia hutoa urekebishaji wa Unicode, kipengele ambacho mara nyingi hupuuzwa ambacho kina athari kubwa kwa NLP ya Kiafrika. flexiPipe sasa inatoa mstari wa NLP kwa lugha 33 za Afrika, ongezeko kubwa kutoka kwa idadi ndogo ya mifano ambayo kwa sasa inapatikana kwa urahisi. Na UDMorph imeundwa ili kufanya iwe rahisi kutoa data ya mafunzo kwa lugha zaidi.

## 1 Utangulizi

Katika makala hii, tunaelezea seti ya miradi yetu ya hivi karibuni ya kupanua seti ya lugha ambazo mbinu za NLP zinapatikana. Mkazo ni juu ya mikondo ya uchakataji ya kijadi ya NLP kama vile kuweka tagi, uchanganuzi wa kisarufi, ulemishaji, NER, uchambuzi wa hisia, n.k., na si juu ya uundaji wa miundo ya LLM kwa anuwai ya lugha. Mipango hii hailengwi hasa kwa lugha za Afrika, bali kwa lugha za ulimwengu mzima. Hata hivyo, kwa kuwa takriban asilimia 30 ya lugha zote hai ni za Afrika, wakati asilimia ndogo tu kati yazo zina msaada wowote wa NLP, lugha za Afrika kwa asili zina jukumu muhimu katika miradi hii.

Rasilimali za NLP zimepangwa kuzunguka mradi wa Universal Dependencies (UD), mradi ulio nyuma ya hatua kubwa zaidi ya kutoa data za NLP kwa lugha nyingi, pamoja na miradi ya kompyuta inayotumia data hizo kuunda zana za NLP. Hali ya msaada wa NLP kwa lugha za Kiafrika inaonyeshwa na UD: kati ya treebanks 339 zilizojumuishwa katika toleo la 2.17 la UD, 16 tu ni kwa lugha za Kiafrika, na 2 ni kwa lugha za kihistoria (Kimisri na Kikoptiki), na 4 ni kwa lugha ya Hausa, ikimaanisha kuwa lugha 12 tu za Kiafrika zinawakilishwa. Zaidi ya hayo, wingi wa hizo bado hazijakuwa kubwa vya kutosha au kumalizika vya kutosha ili kutumika kwa mafunzo ya NLP, na kati ya mifano 169 kwa lugha 92 iliyotolewa na UDPipe, 2 tu ni za lugha za Afrika: Afrikaans na Wolof. Kwa kuwa na lugha zaidi ya 2000 hai Afrika, hiyo inamaanisha kwamba kwa sasa mnyororo wa NLP unapatikana kwa asilimia 0.1 tu ya lugha za Afrika.

Katika makala hii tunalenga mipango miwili inayotoa maendeleo fulani katika usaidizi wa lugha za Afrika katika NLP: UDMorph, miundombinu ya rasilimali za NLP, na flexiPipe, kifurushi cha Python cha kuwezesha uchakataji wa NLP kwa lugha nyingi ambacho tumebuni hivi karibuni. flexiPipe kwa sasa inatoa huduma kwa lugha 33 za Afrika (angalia Jedwali 2, ikionyesha msaada kamili wa UD au POS tu), ikitekeleza hasa rasilimali zilizotolewa na Masakhane (Dione et al., 2023) na SADilaR (Mabuya et al., 2020). Baada ya kuwasilisha miradi hiyo miwili, tunajadili baadhi ya masuala ya mifano ya sasa kuhusiana na usahihi, na mtazamo wa jinsi ya kuboresha hali hii katika siku zijazo. Na tunaonesha jinsi vifaa hivi pamoja vinavyoweza kusaidia kutokeza ongezeko la haraka katika idadi ya lugha za Kiafrika ambazo msaada wa NLP unapatikana.

## 2 Rasilimali za Lugha Nyingi

Tumeendelea kufanya kazi kwenye mipango mbalimbali ya kutoa rasilimali za NLP kwa lugha nyingi iwezekanavyo. Lengo la hili lina sehemu tatu: kutoa data zoezi za NLP, zana, na data iliyofafanuliwa inayoweza kutafutwa. Kama ilivyotajwa katika utangulizi, juhudi hizi hazijalenga lugha za Kiafrika, lakini kutokana na msaada wa sasa wa NLP na idadi kubwa ya lugha barani Afrika, lugha za Kiafrika kwa kawaida zina jukumu muhimu. Malengo haya matatu yanahusiana: tunalenga kutafuta na kuunda data ya mafunzo ya NLP, hasa kwa lengo la kutoa mifano ya NLP katika lugha nyingi iwezekanavyo. Na lengo kuu la mifano hiyo ya NLP ni kuweka alama kwa rasilimali za lugha nyingi sana, ili kutoa rasilimali kwa tafiti za kiisimu pamoja na huduma za NLP zinazolenga jamii.

Lengo la sasa ni kutoa toleo lililo na maelezo ya maandishi yote katika StoryWeaver, tovuti ya mchapishaji wa Uhindi Pratham Books, ambayo inatoa hadithi 68,000 za watoto kwa lugha 382. StoryWeaver ina mkazo mkubwa kwenye lugha za India, lakini mojawapo ya rasilimali zilizotumiwa kuanzisha mradi huu ilikuwa mradi wa African StoryBook, ambao unajumuisha takriban hadithi 14,000 katika lugha 270, hasa ingawa si pekee lugha za Afrika.

## 2.1 UDMorph

UDMorph (Janssen, 2024) ni mpango unaoelekezwa kutoa miundombinu inayofuata muundo wa Universal Dependencies, lakini kwa rasilimali zisizo na uhusiano wa tegemezi, ambazo zinafuata mwongozo wa UD kwa ajili ya lemmatization na tagging. Kama UD, inatoa hazina za data ya mafunzo katika muundo wa CoNLL-U. Lakini pia hutoa mazingira ya kusaidia kujenga data ya mafunzo kwa lugha mpya kwa njia iliyoongozwa, na hutoa mifano iliyofundishwa kwenye data ya mafunzo ambayo inaweza kupakuliwa au kutumika kama huduma ya REST.

Chanzo kikubwa cha kwanza cha data za POS zinazoendana na UD kimetokana na mipango mbalimbali ya jamii ya Masakhane, kama vile KenPos (Indede et al., 2022) na MasakhaPOS. Rasilimali hizi zote zimebadilishwa kuwa umbo linalotumika na UDMorph, na zinaweza kutumika kama korasi zilizoandikwa vidokezo zinazoweza kutafutwa, kama data zoezi inayoweza kupakuliwa katika umbo la UD, au kama mifano iliyozoezwa katika GUI ya mtandaoni au huduma ya REST. Data ya Masakhane inatoa lebo za POS pekee, kwa hivyo mifano iliyofunzwa kwenye data hizo haitoi ulemmatishaji.

Chanzo kikuu cha pili ni Huduma ya Mtandao ya CTexT NCHLT inayotoa njia mbalimbali za NLP kwa lugha zote rasmi kutoka Afrika Kusini. Huduma hii haizalishi data kwa muundo unaofaa na UD kwa asili, lakini UDMorph inatoa tafsiri ya papo hapo kati ya seti ya lebo inayotumika na CTexT na UD, ili kutoa matokeo yanayokubaliana na UD kwa kiasi kikubwa.

Chanzo cha tatu kikubwa ni UD treebanks rasmi ambazo kwa sasa hazijajumuishwa katika mafunzo ya UDPipe au Stanza (Qi et al., 2020), kwa sababu data au bado si kubwa vya kutosha kufikia parser ya kuaminika ya utegemezi, au bado haijagawanywa kikamilifu katika sehemu zinazoweza kufundishwa. Kwa kuwa uwekaji lebo ni kazi rahisi kikokotozi kuliko uchanganuzi, treebank nyingi kati ya hizo ambazo zimeachwa nje zinaweza kutumika kuzalisha viwekaji lebo na vilemishaji vya kutosha.

## 2.2 flexiPipe

flexiPipe ni kifurushi cha Python cha programu huria tulichokitoa hivi karibuni, kilichokusudiwa kurahisisha matumizi ya taggers, parsers, na mifumo mingine ya NLP iliyopo kwa kutoa front-end moja inayoweza kuendesha michakato kupitia backends mbalimbali kwa namna moja. Hii inajumuisha huduma za REST kama UDPipe2 na UDMorph, vifurushi vya Python kama Stanza, fasttext, HuggingFace transformer models, na SpaCy, na zana za mstari wa amri kama TreeTagger (Schmid, 1994) na UDPipe1. Pia ina tagger inayotegemea Viterbi inayoitwa flexitag, ambayo ni utekelezaji upya wa NeoTag (Janssen, 2012). Kifurushi kina muundo wa moduli unaorahisisha kuongeza viendeshaji vya nyuma vya ziada, ambavyo vinaweza pia kuundwa kama vifurushi huru. Kwa mfano, kuna backend ya Flair, lakini kwa sababu flair haitoi kwa sasa modeli kwa lolote isipokuwa Kiingereza na ni nzito kiasi, si sehemu ya hazina ya flexiPipe, bali inatolewa kama kifurushi huru kinachoweza kusakinisha backend ya ziada ya flexiPipe. Hii inafanya iwe rahisi kujumuisha zana mpya za NLP katika ulimwengu ambapo algoriti zinabadilika kwa kasi.

flexiPipe ni iliyoundwa kwa urahisi wa matumizi, ili kwamba unaweza tu kutumia amri rahisi kama:

$ flexipipe 'This is a short test of a short English sentence.'

na mfumo utatambua kiotomatiki lugha kama Kiingereza, utatafuta mkondo wa usindikaji wa NLP kwa Kiingereza, na utazalisha matokeo yaliyotambulishwa katika umbizo la CoNLL-U. Lakini unaweza pia kudhibiti tabia kwa kuchagua backend na/au modeli waziwazi, kutoa lugha kwa mikono kuhakikisha lugha sahihi inatumika, na kuelezea kazi zitakazofanywa (lemmatization, tagging, parsing, ner) na muundo wa pato. Unapoulizwa, mfumo utapakua moja kwa moja mifano ikiwa kuna mfano unaopatikana kwa lugha/backend. Kati ya mifumo ya nyuma mbalimbali, flexiPipe kwa sasa hutoa mkondo wa uchakataji wa NLP kwa lugha 154 tofauti, ambayo ni pamoja na lugha 33 za kisasa za Afrika kama ilivyoorodheshwa katika Jedwali 2. Kama inavyoonekana, kutokana na vyanzo vya data, mifano hii mingi inatoa tu tagi ya POS. Orodha ya modeli zinazopatikana kwa kila backend inatolewa kupitia hazina ya Git, ambayo pia inaweza kubeba modeli zilizofunzwa katika flexiPipe, au katika moja ya backend zinazotolewa. flexiPipe inavuta data kutoka kwenye hazina hiyo, ili kuhakikisha kuwa orodha ya mifano inayopatikana daima iko hadi sasa.

Mbali na usindikaji wa NLP, flexiPipe pia hutoa amri ya umoja wa tagging kwa backends mbalimbali, ikiwa ni pamoja na UDPipe1, SpaCy, fasttext, na Stanza. Unahitaji tu kutoa njia hadi kwenye folda yenye data zoezi, na kutaja lugha na jina la mfano, na backend ya kutumia, na mfumo utafunza mfano katika backend hiyo. Hivyo unaweza treni mfano katika backends mbalimbali na amri halisi sawa:

$ flexipipe train -backend fasttext -train-data /path/to/conllu -name my-swahili -language swa

Mara baada ya mafunzo, mfano itakuwa moja kwa moja inapatikana kwa matumizi ya ndani. Hii inafanya iwe rahisi sana kutengeneza modeli mpya, na kujaribu katika backend nyingi ili kuona ni njia gani inafanya kazi vizuri zaidi kwa data ya mafunzo. Mfumo utathibiti kiotomatiki data zipi zimetolewa katika seti ya data, na kutengeneza kazi zinazofaa katika modeli (kubaini, kutafuta neno la msingi, uchambuzi).

Hatimaye, flexiPipe ina kijaribio cha benchmark kilichojengewa ndani, ikifanya iwe rahisi kujaribu kufunza backend mbalimbali kwenye data ileile, na kupata ulinganisho wa jinsi kila backend inavyofanya kazi kwa lugha maalum na seti ya data. Ingawa amri ni rahisi, mafunzo yanaweza kuchukua muda mrefu kulingana na backend na vifaa vinavyopatikana.

flexiPipe imeunganishwa kwenye jukwaa la korasi la TEITOK (Janssen, 2016), ambalo hutumika kwa miradi mbalimbali ya lugha zenye rasilimali chache na linaunda mfumo wa nyuma wa UDMorph (ambapo flexiPipe yenyewe ni mfumo wa nyuma wa NLP unaotumika na UDMorph). flexiPipe inaweza kufanya alama moja kwa moja kwenye faili za TEI/XML kama zinavyotumika katika TEITOK, na mifano mipya inaweza kufundishwa kwa kutumia korasi za TEITOK, ili ndani ya mfumo iwezekane kutumia mfano uliofundishwa hasa kwa korasi ya ndani, ambayo kwa lugha za LRL au za kihistoria mara nyingi hufanya kazi vizuri zaidi kuliko mifano iliyopo tayari. Mifano iliyofunzwa kwenye mashine ya mtumiaji inaweza kupatikana kwa urahisi kupitia hifadhi ya mifano ya flexipipe. Hii ina maana kwamba flexiPipe si tu hutoa mkondo wa uchakataji wa NLP kwa idadi kubwa ya lugha, lakini pia hutoa miundombinu kwa urahisi kuongeza mifano kwa lugha mpya.

## 3 Kupungua kwa Usahihi na Usawazishaji

UDPipe2 kwa sasa ni tagger na parser yenye utendaji bora zaidi kwa lugha nyingi. Kulingana na vipimo rasmi, mfano bora uliofunzwa kwenye UD2.17 (Latin-LLCT) unapata usahihi wa 99.78%, na kati ya mifano 169, mifano 18 inapata zaidi ya 99%, na 67 zaidi ya 98%, na mifano 12 pekee inapata chini ya 90%, na mfano mbaya zaidi ukipata 83.82%. Lugha mbili pekee za Afrika kwenye orodha hiyo zimepata alama kulingana na matarajio kwenye orodha hiyo: Wolof (95.29%), na Afrikaans (98.73%).

Hata hivyo, usahihi huu si lazima kuwa viashiria vya utendaji katika ulimwengu halisi: vinapimwa kwa kuchukua treebank sawa, kama vile treebank ya EWT ya Kiingereza, ambayo imegawanywa katika sehemu tatu: 80% kwa mafunzo, 10% kwa kurekebisha modeli mara tu imefunzwa (dev), na 10% kupima usahihi wa mwisho wa modeli. Kwa kuwa sehemu zote ni sehemu zilizosawazishwa zilizochukuliwa kutoka kwenye mradi huo huo, zina mtindo huo huo, aina, kanuni za uandishi, n.k. Hata hivyo, ikiwa tunataka kutumia tagger kwenye maandishi yenye mtindo tofauti, kuna kushuka kwa usahihi: ikiwa tunapima modeli iliyofunzwa kwenye treebank ya EWT kwa Kiingereza yenyewe, tunapata usahihi wa 97.5%, lakini ikiwa tunapima kwenye treebank nyingine za Kiingereza, matokeo ni ya chini, kama ilivyonyeshwa kwenye Jedwali 1, ambapo nguzo zinaonyesha modeli iliyotumika, na safu zinaonyesha Treebank ambayo inapimwa. Kama unavyoweza kuona, kushuka kwa usahihi kati ya treebank kunaonekana, lakini ni kidogo - alama ya chini kabisa ni wakati wa kutumia modeli iliyofunzwa kwenye data ya usemi ya wanafunzi kwenye treebank ndogo ya ATIS, na usahihi wa 90.2% tu - lakini modeli kubwa zaidi, iliyosawazishwa zaidi kama EWT inapata angalau 94.8% wakati inapimwa kwenye treebank yoyote, ikiwa ni pamoja na data ya usemi ya ESL. Hii inamaanisha kuwa mfano kama english_ewt-ud-2.17-251125 unaweza kutarajiwa kuweka lebo kwa usahihi aina yoyote ya maandishi ya Kiingereza.

Hata hivyo, kwa lugha nyingine, ikiwa ni pamoja na lugha nyingi za Afrika, kushuka kwa usahihi ni kubwa zaidi. Kwa Yoruba, kuna seti mbili za mafunzo: upande mmoja, data za mafunzo zilizotolewa na mradi wa KenPos, ambazo zinatoa UPOS kwa jumla ya tokeni 43,598, na upande mwingine, treebank ya Yoruba-YTB kutoka UD, ambayo inatoa treebank kamili kwa tokeni 8,243. Wakati wa kupimwa kwenye treebank walipofunzwa, modeli zote mbili zinafanya kazi kwa kutosha: 98.1% kwa modeli ndogo ya yor-ytb, na 98.5% kwa modeli ya KenPos. Hata hivyo, ikiwa tutapima modeli ya KenPos moja kwa moja kwenye treebank ya YTB, ilipata alama 60.3% tu; na ikiwa tutapima modeli ya YTB kwenye seti ya data ya KenPos, inapata alama chini zaidi: 46.2%. Kuna sababu mbalimbali ambazo zinaweza kuonyeshwa kama sababu zinazowezekana kwa kupungua kwa usahihi huu mkubwa. Ya kwanza ni kwamba YTB ni lugha ya liturujia kutoka Biblia, wakati data ya KenPos ni lugha ya kisasa ya Yoruba kwa kiasi kikubwa kutoka kwenye mtandao. Pili ni tofauti katika tahajia: YTB daima hutumia toni, wakati KenPos hutumia mara nyingi lakini si daima. Tofauti ya tatu ni tofauti katika tafsiri ya sarufi: neno àwọn (the/that) limeelezwa katika sarufi za jadi kama kiashiria cha wingi, na YTB treebank inafuata kiwango hicho. Lakini kwa kuwa àwọn pia inaweza kutumiwa kwa kujitegemea, KenPos anaiona kuwa kiwakilishi. Tofauti hizi za mtindo, lahaja, tahajia na mkakati wa utambulishaji haziwezi kutatuliwa kwa urahisi, na husababisha kushuka kwa usahihi kulikojitokeza zaidi. Zikiwa pamoja, tofauti hizi za mtindo, lahaja, tahajia, na mkakati wa uwekaji tagi zinaunda uchambuzi wa makosa ya ubora unaoashiria kutolingana kwa data na ufafanuzi, badala ya mipaka ya modeli pekee, kama sababu kuu ya kushuka kwa usahihi kwa kiwango kikubwa.

p04-01.png

Jedwali la 1: Usahihi wa UPOS baina ya mifano kwa mifano ya Kiingereza

## 3.1 Usawazishaji wa Unicode

Hata hivyo, kuna tofauti moja kati ya seti mbili za data za Yoruba ambayo mara nyingi hupuuzwa kutokana na ukweli kwamba haionekani katika Kiingereza: katika YTB treebank, diacritics zimehifadhiwa kama alama za UTF zilizounganishwa (NFC), wakati katika data ya KenPos, zimehifadhiwa kama alama tofauti (NFD). Na hii si mahususi kwa Kiyoruba, bali hutokea katika lugha nyingi zenye diacritics, hasa wakati si herufi zote zilizounganishwa zinapatikana katika UTF - ambayo ni hali ya lugha nyingi za Afrika. Tofauti hii katika usawazishaji wa UTF inamaanisha kuwa wakati wa kuendesha benchmark bila kushughulikia usawazishaji kwanza, baadhi ya vitu vinahesabiwa kuwa si sahihi ambavyo havipaswi, kwa sababu matokeo ni tofauti tu katika usawazishaji. Lakini pia inamaanisha kuwa maneno ambayo kwa kanuni yanajulikana kutoka kwa data zoezi bado yanachukuliwa kama OOV wakati yanapotumwa kwa backend katika muundo usio sahihi, jambo ambalo haliathiri tu vipashio msingi hivyo, bali pia muktadha wake. Hiyo ndiyo sababu flexiPipe inafuatilia ni usawazishaji gani wa UTF uliotumika katika kila modeli, na hutuma maandishi katika muundo huo, na baada ya hapo daima hutoa muundo huo katika matokeo, kwa chaguo-msingi ikitumia NFC, ili kuhakikisha uthabiti katika kazi za baadaye. Ikiwa tutasawazisha data zoezi za KenPos kuwa NFC kabla ya kufunza modeli, na kisha pia tusawazishe katika ulinganishaji wa benchmark, kujaribu modeli ya KenPos dhidi ya treebank ya YTB kunatoa kiwango cha usahihi cha 66.2% (kukua kutoka 60.3%), na kujaribu kinyume kunapanda hadi 60.0% (kukua kutoka 46.2%), na kusababisha ongezeko la usahihi la 30% kwa kusawazisha tu diacritics. Na inapaswa kuzingatiwa kwamba makosa hayo yanajumuisha hali ambapo àwọn imewekwa tagi kama PRON au DET, jambo ambalo si kosa katika matokeo bali ni tofauti ya utagiaji iliyokusudiwa, ikimaanisha kuwa utendaji halisi wa ulimwengu ni wa juu kuliko huo (lakini si rahisi kupimika).

## 4 Hitimisho

Miradi mbalimbali iliyoorodheshwa katika makala hii, na hasa UDMorph na flexiPipe, huandaa njia rahisi za kufikia mikondo ya uchakataji ya NLP kwa lugha nyingi zaidi kuliko zipatikanavyo kwa ukawaida. Kazi hii inajenga na kuongeza mchango wa msingi wa jamii ya NLP ya Afrika, hasa Masakhane na SADilaR, ambapo data zote za mafunzo na mifano inatoka, kwa kutoa miundombinu ya kufanya mifano yao iwe rahisi kupata na kutumika. Inaunganisha mifano iliyofundishwa kwenye data hizo katika mkondo wa uchakataji rahisi kutumia, na kufanya usindikaji wa NLP kwa lugha za Afrika kuwa rahisi zaidi. Si hivyo tu, bali pia inatoa mfumo rahisi kutumia wa kuunda data mpya zoezi kwa lugha zaidi (za Afrika), kufunza mifano kwenye data hizo kwa kutumia chaguo tofauti za mifumo ya nyuma, na kuwa na mahali pa kufanya mifano hiyo iwe inapatikana ili iweze kutumika pamoja na mifano mingi tayari inayopatikana. Pamoja, UDMorph na flexiPipe tayari zimewezesha usindikaji wa NLP kwa lugha 33 za Afrika, ambayo ni mara 10 zaidi ya lugha 3 zilizotolewa na UDPipe na Stanza pamoja.

Kwa kweli, katika siku na umri huu ambapo mifumo mikubwa ya lugha inatawala mandhari ya NLP, jukumu la mifumo ya jadi ya NLP kwa ajili ya lemmatization, tagging, parsing, NER, n.k. ni ndogo kuliko ilivyokuwa awali, lakini mifumo ya jadi bado inacheza jukumu muhimu katika uundaji wa rasilimali za lugha zinazoweza kutafutwa, ambazo kwa upande wake zinaweza kusaidia si tu kwa utafiti wa lugha, bali pia katika kufundisha lugha, na kuboresha ufikivu wa rasilimali za lugha kwa ujumla.

Kuongezeka kutoka mifano 3 hadi 33 ya lugha za Afrika (inayopatikana kupitia zana zinazopatikana kwa urahisi) ni ongezeko kubwa, lakini bado inawakilisha zaidi ya asilimia 1 tu ya lugha za Afrika. Ili kufikia asilimia kubwa zaidi, kazi kubwa ya kujenga data za mafunzo inahitajika na jamii ya NLP ya Afrika, lakini tunatarajia kwamba rasilimali na zana zilizotolewa katika karatasi hii zitawezesha mchakato huo, pamoja na kufanya iwe rahisi kubadilisha moja kwa moja data yoyote ya mafunzo ya ziada katika zana za NLP zinazopatikana.

## Mapungufu

Ingawa flexiPipe hutoa msaada wa NLP kwa lugha nyingi mpya katika mazingira rahisi kutumia, taarifa zinazotolewa ni chache kwa wengi wao ikilinganishwa na mifano ya UD: mifano mingi ya Masakhane hutoa tu UPOS na haitoi uchambuzi wa kina wa morphosyntactic, lemmatization au mahusiano ya utegemezi. Mifano iliyofundishwa kwenye UD treebanks ambayo haijajumuishwa katika UDPipe ina usahihi mdogo kwa sababu kiasi cha data ya mafunzo bado ni mdogo.

Bila shaka, katika siku na zama hizi, ambapo modeli kubwa za lugha zinatawala mandhari ya NLP, jukumu la mifumo ya utendaji ya jadi ya NLP kwa ajili ya ulemishaji, uwekaji tagi, uchanganuzi, NER, n.k. ni dogo kuliko ilivyokuwa, lakini mifumo ya jadi bado ina jukumu muhimu katika uundaji wa rasilimali za lugha zinazoweza kutafutwa, ambazo kwa upande wake zinaweza kusaidia si tu kwa utafiti wa lugha, bali pia katika ufundishaji wa lugha na katika kuboresha ufikiaji wa rasilimali za lugha kwa ujumla. Na mifuatano ya kawaida ya uchakataji wa NLP haidai nguvu nyingi za kikokotozi na hivyo ni ya haraka zaidi, ni ya kubainika na hivyo yaweza kutabirika zaidi, na hata kwa sasa mara nyingi ni sahihi zaidi kuliko mifano ya kuzalisha inavyokuwa kwa kazi hizi. Zaidi ya hayo, UDMorph na flexiPipe zinaweza kukamilisha mbinu za LLM kwa lugha za Afrika kwa kutoa matini zenye ubora wa hali ya juu na zilizochambuliwa kwa ajili ya kuboresha au kutathmini, kwa kutoa maudhui yaliyoboreshwa kwa lugha kwa mifumo ya retrieval-augmented au tool-augmented LLM, na kwa kuwezesha ukaguzi wa moja kwa moja wa matokeo ya LLM dhidi ya uchambuzi wa UD-style.

Kwa mifano inayofanya kazi vibaya, uchambuzi wa kina wa makosa ili kuona kama yanaweza kusababishwa na upungufu wa data, kutofautiana kwa mfumo wa uainishaji, au vikwazo vya muundo, ingekuwa na msaada mkubwa, lakini itabakiwa kwa kazi za baadaye zinazohusisha wasemaji asilia wa lugha zinazoendelea kuchambuliwa.

## Shukrani

Mifano ya lugha za Kiafrika iliyotolewa katika ripoti hii bila shaka haingewezekana bila kazi ya watu wa Masakhane, SADiLaR, na UD treebanks mbalimbali, pamoja na watafiti wa UDPipe, SpaCy, na Stanza. Kazi hii imetengenezwa katika mfumo wa LINDAT/CLARIAH-CZ Research Infrastructure (https://lindat.cz), inayoungwa mkono na Wizara ya Elimu, Vijana na Michezo ya Jamhuri ya Czech (mradi namba LM2023062).

## Maelezo

1 https://universaldependencies.org/

2 https://storyweaver.org.in/

3 https://github.com/masakhane-io/masakhane-pos

4 https://hlt.nwu.ac.za/

5 https://github.com/ufal/flexipipe

6 https://lindat.mff.cuni.cz/services/udpipe/

7 https://stanfordnlp.github.io/stanza/

8 https://fasttext.cc/

9 https://spacy.io/

10 https://flairnlp.github.io/

11 https://github.com/ufal/flexipipe-models

12 https://ufal.mff.cuni.cz/udpipe/2/models

13 Ulinganisho mkubwa kama huu unaweza kutolewa tu kwa lugha chache zenye mifano mbalimbali inayolinganishwa - hata lugha yenye kuungwa mkono vizuri kama Kijerumani ina mifano 2 tu ya UDPipe, na lugha nyingi zina 1 tu.

## Marejeo

Cheikh M. Bamba Dione, David Ifeoluwa Adelani, Peter Nabende, Jesujoba Alabi, Thapelo Sindane, Happy Buzaaba, Shamsuddeen Hassan Muhammad, Chris Chinenye Emezue, Perez Ogayo, Anuoluwapo Aremu, Catherine Gitau, Derguene Mbaye, Jonathan Mukiibi, Blessing Sibanda, Bonaventure F. P. Dossou, Andiswa Bukula, Rooweither Mabuya, Allahsera Auguste Tapo, Edwin Munkoh-Buabeng, and 25 others. 2023. MasakhaPOS: Part-of-speech tagging for typo-logically diverse African languages. In Proceedings of the 61st Annual Meeting of the Association for Computational Linguistics (Volume 1: Long Papers), pages 10883-10900, Toronto, Canada. Association for Computational Linguistics.

Florence Indede, Owen McOnyango, Lilian D.A. Wanzare, Barack Wanjawa, Edward Ombui, and Lawrence Muchemi. 2022. KenPos: Kenyan Languages Part of Speech Tagged dataset.

Maarten Janssen. 2012. NeoTag: a POS tagger for grammatical neologism detection. In Proceedings of the Eighth International Conference on Language Resources and Evaluation (LREC'12), pages 2118-2124, Istanbul, Turkey. European Language Resources Association (ELRA).

Maarten Janssen. 2016. TEITOK: Text-faithful annotated corpora. In Proceedings of the Tenth International Conference on Language Resources and Evaluation (LREC'16), pages 4037-4043, Portorož, Slovenia. European Language Resources Association (ELRA).

Maarten Janssen. 2024. UDMorph: Morphosyntactically tagged UD corpora. In Proceedings of the 2024 Joint International Conference on Computational Linguistics, Language Resources and Evaluation (LREC-COLING 2024), pages 16933-16940, Torino, Italia. ELRA and ICCL.

Rooweither Mabuya, Dimakatso Mathe, Mmasibidi Setaka, and Menno Zaanen. 2020. Digitizing humanities in south africa: Computational linguistic resources, training, and community building. Pop! Public Open Participatory, 02.

Peng Qi, Yuhao Zhang, Yuhui Zhang, Jason Bolton, and Christopher D. Manning. 2020. Stanza: A Python natural language processing toolkit for many human languages. In Proceedings of the 58th Annual Meeting of the Association for Computational Linguistics: System Demonstrations.

Helmut Schmid. 1994. Probabilistic part-of-speech tagging using decision trees.

Jedwali 2: Lugha za Afrika katika Flexipipe

p07-01.png
