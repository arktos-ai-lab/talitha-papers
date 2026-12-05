> Machine translation (sw) of "MOZ-Smishing: A Benchmark Dataset for Detecting Mobile Money Frauds" by Felermino D. M. A. Ali, Saide M. Saide, Rui Sousa-Silva, Henrique Lopes Cardoso, https://aclanthology.org/2025.africanlp-1.23/, licensed Creative Commons Attribution 4.0 International (https://creativecommons.org/licenses/by/4.0/). Translation by Ernst van Gassen (Arktos AI Lab), made with open models (fix-deepseek-v4-pro, fix-qwen3.5-397b, glossary, madlad-7b, opus-mt, qwen3.6-27b, rescue-deepseek-v4-pro); checked against the original by automated review, and sentences with errors were replaced by another open-model translation; not reviewed by a human; changes were made.

## MOZ-Smishing: Seti ya Data ya Kipimo cha Kutambua Udanganyifu wa Pesa za Simu

Felermino D. M. A. Ali, Saide M. Saide, Rui Sousa-Silva, Henrique Lopes Cardoso

**Taasisi**  
Felermino D. M. A. Ali1,2,3, Saide M. Saide3, Rui Sousa-Silva2, Henrique Lopes Cardoso1  
1LIACC, Faculdade de Engenharia, Universidade do Porto, Rua Dr. Roberto Frias, 4200-465, Porto, Portugal  
2CLUP, Faculdade de Letras da Universidade do Porto, Via Panorâmica, 4150-564, Porto, Portugal  
3DEI, Faculdade de Engenharia da Universidade Lúrio, Pemba, 3203, Cabo-Delgado, Mozambique  
, , 

## Muhtasari

Licha ya ongezeko la mashambulizi ya smishing yanayolenga mifumo ya kuhamisha pesa kwa njia ya simu za mkononi, kuna upungufu mkubwa wa seti za data za SMS za kughushi zinazopatikana kwa umma katika uwanja huu. Utafiti huu unalenga kushughulikia pengo hili kwa kuunda seti maalum ya data iliyoundwa kugundua mashambulizi ya smishing yanayolenga watumiaji wa Huduma za Uhamishaji Pesa kwa Simu. Seti ya data inajumuisha ujumbe mfupi wa maandishi uliochangwa na watumiaji wa simu za mkononi wa Msumbiji, uliofafanuliwa kwa uangalifu katika makundi mawili: ujumbe halali na majaribio ya ulaghai wa SMS. Ujumbe huo umeandikwa kwa Kireno, mara nyingi ukijumuisha mitindo ya maandishi mafupi na viini vya lugha vya kipekee katika muktadha wa Msumbiji. Pia tunachunguza ufanisi wa LLMs katika kutambua smishing. Kwa kutumia mbinu za kujifunza katika muktadha, tunapima uwezo wa mifano kutambua majaribio ya udanganyifu bila kuhitaji mafunzo ya kina ya kazi maalum. Seti ya data inatolewa chini ya leseni wazi kwenye kiungo ifuatayo: https://huggingface.co/datasets/MOZNLP/MOZ-Smishing

## 1 Utangulizi

Mifumo ya Uhamisho wa Fedha kwa njia ya Simu (MMT) imeibuka kama teknolojia ya kubadilisha fedha, hasa katika nchi zinazoendelea ambapo miundombinu ya benki ya jadi mara nyingi haitoshi au haipatikani. Mifumo hii imeleta mapinduzi katika ujumuishaji wa kifedha kwa kutoa huduma muhimu kwa watu wasio na huduma za kutosha, ikiwawezesha watumiaji kuweka pesa, kutoa pesa, kutuma pesa, kulipia bidhaa na huduma, na kupata mikopo na akiba—yote kwa urahisi wa kifaa cha mkononi. Katika maeneo kama Afrika Kusini mwa Jangwa la Sahara, ambapo matumizi ya benki za jadi bado ni ya chini, mifumo ya MMT imekuwa msingi wa shughuli za kiuchumi na uwezeshaji wa kifedha.

Kulingana na GSMA (2024b), matumizi ya kimataifa ya mifumo ya MMT yamefikia viwango visivyo vya kawaida, na zaidi ya akaunti bilioni 1.75 zilizosajiliwa duniani kote kuanzia mwaka 2024. Mifumo hii inashughulikia takriban dola trilioni 1.4 kwa mwaka, sawa na takriban dola milioni 2.7 kwa dakika. Afrika ya chini ya Jangwa la Sahara imeibuka kuwa eneo lenye shughuli zaidi kwa matumizi ya MMT, ikiongozwa na matumizi ya pana sana ya mifumo kama vile M-Pesa, Airtel Money, na MTN Mobile Money. Hata hivyo, ukuaji huu wa haraka pia umevutia umakini wa wahalifu wa mtandao, na kuwafanya watumiaji wa MMT kuwa hatarini zaidi kwa ulaghai (INTERPOL, 2020).

Udanganyifu wa fedha kwa njia ya simu za mkononi umekuwa tatizo kubwa barani Afrika, huku idadi ya waathirika ikiongezeka kwa kasi katika miaka ya hivi karibuni. Mtindo huu wa kutisha unasisitiza haja ya haraka ya utambuzi wa ulaghai na mikakati ya kupunguza. Kwa hivyo, suluhisho mbalimbali zimependekezwa ili kukabiliana na changamoto hii (GSMA, 2024a), na msisitizo unaoongezeka juu ya kutumia teknolojia za hali ya juu kama akili bandia na kujifunza kwa mashine ili kugundua na kuzuia shughuli za ulaghai (Delvia Arifin et al., 2016; Balim na Gunal, 2019; Ghourabi et al., 2020; Ghourabi, 2021; Jain na Gupta, 2018, 2019; Jain et al., 2020; Mishra na Soni, 2020, 2021; Roy et al., 2020; Sonowal na Kuppusamy, 2018). Hata hivyo, uhaba wa ubora wa juu, seti za data maalum za uwanja unazuia maendeleo ya mifumo ya ufanisi ya utambuzi wa ulaghai inayotegemea AI. Suluhisho hizi kwa asili zinahitaji data nyingi, zikihitaji kiasi kikubwa cha data zilizolebelwa ili kufunza mifumo inayoweza kutumika. Kwa bahati mbaya, kuna seti chache za data zinazopatikana hadharani kwa ajili ya utambulisho wa smishing na aina nyingine za ulaghai wa fedha za mkononi, zinazozuia maendeleo ya utafiti katika eneo hili muhimu.

Katika utafiti huu, tunalenga kufunga pengo hili kwa kuchangia seti ya data ya kiwango iliyotengenezwa hasa kwa ajili ya kutambua smishing katika muktadha wa MMT. Seti hii ya data imejengwa ili kuakisi matukio ya ulimwengu halisi na inajumuisha seti ya majaribio ya smishing yanayolenga watumiaji halisi wa fedha za simu za mkononi. Zaidi ya hayo, tunatathmini utendaji wa LLM zilizopo kwa kutumia mbinu za ujifunzaji katika muktadha ili kutathmini ufanisi wao katika kutambua majaribio ya smishing. Utafiti wetu unatoa ufahamu muhimu kuhusu uwezo wa LLM katika kutambua udanganyifu na kugusia maeneo ya utafiti na maendeleo ya siku zijazo.

## 2 Mapitio ya Maandiko

Moja kati ya seti za data zinazotumiwa sana kwa utambuzi wa ulaghai wa SMS ni ile iliyopendekezwa na Almeida et al. (2013). Seti hii ya data ina ujumbe 5,574 wa maandishi, zilizogawanywa kuwa ujumbe 4,827 halali na ujumbe 747 wa udanganyifu. Ingawa seti hii ya data imekuwa na athari kubwa katika kuendeleza utafiti wa kutambua smishing, ina vikwazo vilivyotajika. Kwanza, seti ya data ina idadi ndogo ya mifano ya ulaghai wa SMS, jambo ambalo linaweza kupunguza uwezo wa kujumlisha wa mifano iliyofundishwa juu yake. Pili, seti ya data hiyo imeundwa kwa jumbe za maandishi za Kiingereza pekee, jambo linalozuia utumikaji wake kwa maeneo yasiyozungumza Kiingereza ambapo ulaghai wa smishing pia umeenea.

Mikusanyiko mingine ya data inayopatikana kwa umma, kama vile ile iliyopendekezwa na Timko na Rahman (2024) na Chen na Kan (2012), pia inalenga hasa maudhui ya lugha ya Kiingereza na ujumbe wa jumla wa smishing au spam, badala ya kulenga muktadha maalum wa ulaghai wa pesa za mkononi. Ingawa seti hizi za data zimechangia katika maendeleo ya mifumo ya kutambua spam na udanganyifu, hazishughuliki vizuri tofauti za kiasili na muktadha za udanganyifu unaohusiana na MMT, hasa katika maeneo ambapo Kiingereza si lugha kuu.

Ili kutatua pengo la lugha, watafiti wengine wamependekeza seti za data zinazojumuisha lugha nyingine zisizo za Kiingereza. Kwa mfano, Yadav et al. (2011), Ghourabi (2021) na Mambina et al. (2022), wametengeneza seti za data ambazo mbali na Kiingereza pia zilijumuisha Kihindi, Kiarabu na Kiswahili.

Kwa ujumla, seti zote za data zinazopo mara nyingi hazina mkazo maalum kwenye udanganyifu wa pesa za simu, badala yake zinashughulikia aina za jumla zaidi za spam ya SMS au smishing. Kazi yetu inalenga kushughulikia pengo hili kwa kuanzisha seti ya data mpya inayolenga ujumbe wa maandishi wa lugha ya Kireno, kwa msisitizo maalumu juu ya majaribio ya smishing yanayolenga watumiaji wa MMT. Sawa na Mambina et al. (2022); Timko na Rahman (2024), seti hii ya data ilijengwa kwa kutumia mbinu za kijamii, ambapo tulikusanya kwa umati jumbe za smishing na jumbe halali.

## 3 Dataset Ukusanyaji

Tulikusanya data kutoka kwa watumiaji wa huduma za MMT nchini Msumbiji, nchi ambayo kwa sasa inashuhudia wimbi la matumizi ya huduma hizo. Eneo la MMT nchini Msumbiji linamilikiwa na majukwaa kadhaa maarufu, ikiwa ni pamoja na M-PESA, E-Mola, na mKeshi, yanayoendeshwa na kampuni kubwa ya simu za mkononi nchini humo: Vodacom, Movitel, na Tmcel. Hata hivyo, ukuzi wa haraka wa huduma hizi umeongoza pia kwenye ongezeko la utendaji wa ulaghai unaolenga watumiaji. Kwa mfano, Vodacom, mwendeshaji wa M-Pesa, aliripoti kwamba takriban watu 80 huwa wahanga wa miamala ya ulaghai ya fedha za simu kila siku nchini Msumbiji. Mwelekeo huo wenye kushtua ulikazia uhitaji wa kujifunza na kuelewa udanganyifu huo. Ili kushughulikia hili, tulikusanya ujumbe wa ulaghai kutoka kwa watumiaji, ikiwa ni pamoja na wale ambao tayari walikuwa wameathiriwa na mipango kama hiyo.

Mbinu ya kukusanya data ilijumuisha hatua zifuatazo:

Umati wa Kompyuta wa Ujumbe wa Kulaghai: Tulizindua kampeni ya kuwaalika watu kujiunga na kikundi maalum cha WhatsApp. Washiriki walihimizwa kushirikisha ujumbe wa maandishi wa kutiliwa shaka au wa udanganyifu ambao walikuwa wamepokea, hasa wale kutoka kwa vyanzo visivyojulikana ambavyo vilionekana kulenga akaunti zao za fedha za mkononi. Maelekezo ya wazi yalitolewa ili kuwaongoza washiriki kutambua ujumbe huu, wakisisitiza umuhimu wa kushirikisha tu ujumbe ambao waliamini ni jaribio la kuwadanganya au kuwasababishia hasara ya kifedha. Washiriki wanaweza kushirikisha ujumbe huu ama kwa kuwasilisha picha za skrini au kutuma maandishi moja kwa moja kwa kundi.

p02-01.png

Kielelezo 1: Mfano wa ujumbe mfupi wa hadaa.

Umati wa Kompyuta wa Ujumbe Halali: Vilevile, tuliwaalika washiriki kushiriki ujumbe ambao waliona kuwa halali. Tuliwahimiza kuwasilisha ujumbe unaohusiana na mada za MMT, pamoja na ujumbe mwingine usio wa ulaghai. Hilo lilitusaidia kujenga seti ya data yenye usawaziko kwa ajili ya uchanganuzi wa kulinganisha.

Usindikaji wa Awali wa Data: Tulisindikia data tuliyokusanya kwa kufanya hatua zifuatazo. Kwanza, picha zote za ujumbe ziliandikwa katika muundo wa maandishi ya kawaida. Kisha, tulitambua na kuondoa jumbe zilizorudiwa. Hatimaye, vitambulisho vyote vya kibinafsi ndani ya ujumbe halali vilifichwa ili kuhakikisha faragha ya mtumiaji.

Seti ya data ya mwisho inajumuisha matukio 552 ya ujumbe za smishing na ujumbe 2,009 halali za maandishi. Kielelezo 2 kinaonyesha nafasi ya upachikaji ya makundi yote mawili kwa kutumia uundaji wa makundi kwa UMAP (Uniform Manifold Approximation and Projection for Dimension Reduction) (McInnes et al., 2020), kikidhihirisha usambazaji wake. Zaidi ya hayo, Jedwali 1 linaonyesha mfano wa pointi 8 za data, ambalo linaonyesha mifano ya ujumbe halali na za smishing kutoka kwenye seti yetu ya data.

p03-01.png

Kielelezo 2: Upangaji makundi wa UMAP, ambapo nukta za bluu zinawakilisha ujumbe halali, huku nukta nyekundu zikiwa ni ujumbe wa ulaghai wa smishing

## 4 Uchambuzi wa Data wa Kuchunguza

## 4.1 Mbinu za Ulaghai wa Smishing

Ili kuendeleza uchambuzi wetu wa mbinu zinazotumiwa na wadanganyifu, tulifanya uchambuzi wa maudhui kwenye ujumbe uliokusanywa. Uchambuzi wetu ulibaini mifumo kadhaa inayojirudia na mbinu za uhandisi wa kijamii zinazotumiwa na wadanganyifu. Mbinu hizi kimsingi zinalenga kuwadanganya watumiaji kuhamisha fedha moja kwa moja au bila kukusudia, hatimaye kusababisha hasara ya kifedha. Tulitambua mbinu zifuatazo:

Ujumbe wa SMS kwa wingi: Tulikusanya jumla ya jumbe 692 za maandishi kutoka kwenye seti yetu ya data. Baada ya kuchakata awali, tulitambua kuwa jumbe 140 zilikuwa nakala rudufu. Kwa kushangaza, kudumu kwa ujumbe wa nakala kulitoa taarifa muhimu kuhusu mikakati ya utendaji ya wadanganyifu. Kutokana na ujumbe sawa kuonekana kusambazwa kwa idadi kubwa ya wapokeaji kupitia nambari nyingi za simu, inapendekezwa kwamba wadanganyifu huwalenga wapokeaji mbalimbali kwa wakati mmoja, na hivyo kuongeza uwezekano kwamba angalau baadhi ya waathirika wataanguka katika mtego wao. Aidha, tuliona kwamba wadanganyifu mara nyingi hutumia akaunti tofauti au nambari za mawasiliano katika ujumbe mbalimbali. Mkakati huu wa makusudi huenda unatumika kama utaratibu wa kuepuka kugunduliwa na kufuatiliwa.

Kujidai kuwa shughuli iliyopo ilipangwa hapo awali: Wadanganyifu huunda mtego wa kisaikolojia kwamba shughuli ilikubaliwa hapo awali kwa kutaja kwa uwazi mwingiliano au mazungumzo ya awali, kama ilivyoonyeshwa na misemo isiyo wazi kama:

"aquele valor" ("kiasi hicho cha pesa").

Kuunda Haraka na Shinikizo: Wadanganyifu hujaribu kusababisha hofu au dharura, kuchochea hatua ya haraka kutoka kwa waathirika wao. Mbinu za kawaida zinazotumiwa na wadanganyifu kuwashawishi waathirika kwa haraka, na mara nyingi bila busara, ni pamoja na kutumia maneno yafuatayo:

"manda agora" ("tuma sasa");

"tem problema a minha conta M-pesa" ("akaunti yangu ya M-pesa ina tatizo");

"meu telefone caiu em água" (simu yangu ilianguka majini)

"já podes mandar" ("unaweza kutuma sasa").

Kujifanya kama Watu Wanaoaminika au Mawasiliano ya Kifamilia: Walaghai hutumia mbinu za kujifanya ambazo zinahusisha kujifanya kuwa watu wanaoaminika kama vile watu wa familia au marafiki. Mara nyingi wao hutumia lugha isiyo rasmi na salamu wanazozijua kama vile "amigo/a" ("rafiki"), "man", au salamu za kawaida kama vile:

"oi," "boa tarde," "bom dia" (salamu zisizo rasmi).

p04-01.png

Jedwali 1: Ujumbe wa mfano kutoka kwenye seti ya data. Nambari za simu zilizotumika kupokea malipo ya ulaghai zinaonyeshwa kwa rangi ya buluu, mifumo ya MMT iliyotumiwa na walaghai imetajwa kwa rangi ya nyekundu, na majina ambayo walaghai walijisajili kwa akaunti zao za MMT yameangaziwa kwa rangi ya kijani.

Kuigiza majina ya kawaida: Wadanganyifu huongeza uhalisi na uaminifu wa ujumbe wa ulaghai kwa kuchagua kwa makini majina ya kawaida ya mitaa. Majina yaliyotambuliwa katika ujumbe hayo ni:

Majina ya Kwanza 5 yanayotumika mara nyingi zaidi: "Maria", "Luisa", "Alberto", "Ana".

Majina ya Ukoo 5 Yanayotumika Sana: "João", "José", "Mário", "Joaquim", "Manuel"

Majina ya familia ya Msumbiji: "Siquice", "Chacuanda", "Nhampossa", "Páisse", "Mustafa", "Mapisse", "Nhalungo", "Cuamba", "Mutucua", "Machava", "Malangisse", n.k.

Matatizo bandia ya kiufundi au dharura: Ujumbe wengi hutumia matukio yanayohusisha matatizo bandia ya kiufundi au dharura ili kuhalalisha matumizi ya nambari ya simu isiyojulikana. Mifano ya mara kwa mara inayopatikana katika ujumbe ni:

"minha conta tem problema" ("akaunti yangu ina tatizo"),

"meu número não tá receber dinheiro" ("nambari yangu haiwezi kupokea pesa tena"),

"telefone desligado," "telefone caiu na água" ("simu imezimwa," "simu imeanguka majini").

Heshima na Adabu ya Uongo: Wadanganyifu wanajumuisha kimakini maneno ya heshima na adabu katika ujumbe wao, kupunguza tahadhari ya waathirika na kupunguza shaka. Mifano inajumuisha maneno kama vile:

"desculpe pelo incómodo" ("samahani kwa ajili ya usumbufu"),

"por favor" ("tafadhali"),

"bom dia," "boa tarde" ("Habari ya asubuhi," "habari ya alasiri").

Makosa Madogo, Microtext, na Makosa ya Uchapaji: Hatimaye, makosa ya makusudi ya uchapaji au microtext yaligundulika mara kwa mara katika ujumbe wa smishing, yakifanya yaonekane kama maandishi halisi ya kawaida. Tuligundua makosa mengi ya makusudi ya kawaida au sarufi isiyo rasmi, hivyo kufanya ujumbe uonekane wa asili na wa haraka. Wadanganyifu pia wanaweza kutumia makosa haya kuepuka uchujaji wa kiotomatiki au mifumo ya kutambua spam. Mifano ni pamoja na kifupisho, matumizi mabaya ya herufi kubwa, herufi zilizorahisishwa, au misemo isiyoendana na sarufi, ambayo hufanya ujumbe kuonekana wa kweli na wa hiari, na kupunguza mashaka.

## 4.2 Mifumo ya Pesa ya Simu inayotumika na Wadanganyifu

Uchambuzi wetu ulionyesha kwamba wafisadi mara nyingi hutumia njia mbalimbali za MMT kupokea pesa haramu. Miongoni mwa majukwaa yanayotumika sana ni M-Pesa, E-mola, na Ponto-24. Tumebaini kuwepo kwa upendeleo mkubwa kwa matumizi ya M-Pesa. Upendeleo huu unaweza kuhusishwa na hadhi ya M-Pesa kama moja ya majukwaa ya zamani na makubwa ya MMT katika soko, ikiwa na msingi mpana wa watumiaji na kiasi kikubwa cha miamala. Hata hivyo, mwelekeo huu pia unaonyesha udhaifu muhimu ndani ya majukwaa haya, kwani yanaonekana kuwa na uwezekano wa kutumiwa na wahalifu kwa aina hii ya shughuli haramu. Ukosefu wa taratibu madhubuti za kufuatilia na kuashiria shughuli zinazotia shaka kwenye majukwaa haya huongeza tatizo zaidi.

Zaidi ya hayo, uchambuzi wetu ulionyesha kuwa nambari za simu zinazotumiwa kupokea fedha za ulaghai kwa kawaida ni za kipekee na hazitumiwi tena katika ujumbe tofauti wa udanganyifu (angalia Kielelezo 3). Hii inapendekeza kwamba wadanganyifu hutumia mkakati wa "matumizi ya mara moja" kwa nambari hizi, uwezekano wa kuepuka kugunduliwa na kuharakisha juhudi za kufuatilia shughuli. Jambo la kuvutia, tulitambua muundo unaojirudia katika nambari za simu zinazotumiwa na wahalifu hawa. Hasa, nambari mara nyingi zilionyesha viambishi awali mfululizo (angalia Kielelezo 4), ikionyesha kwamba washambuliaji wanaweza kuwa na ufikiaji wa mlolongo wa kadi za SIM zilizonunuliwa kwa wingi. Mchoro huu unadokeza kiwango cha mpangilio na ubunifu miongoni mwa wadanganyifu, kwani wanaonekana kupata na kutumia kadi nyingi za SIM kwa utaratibu ili kuwezesha mipango yao.

p05-01.png

Kielelezo 3: Marudio ya nambari za simu kwenye jumbe za ulaghai

p05-02.png

Kielelezo 4: Kiambishi awali cha tarakimu nne kinachotumika mara nyingi zaidi

## 5 Majaribio na Matokeo

Sehemu hii inaelezea uanzishaji wetu wa majaribio, inaonyesha matokeo kutoka kwa vigezo mbalimbali vya LLMs kwa uchunguzi wa smishing, na inajadili athari za matokeo haya katika muktadha wa utambuzi wa ulaghai wa uhamisho wa fedha za rununu. Hasa, tunachunguza uwezo wa ujifunzaji katika muktadha katika LLM mbalimbali kwa kutumia hali tofauti za udokezaji kwa mifano.

## 5.1 Mpangilio wa Majaribio

Kwa kutumia seti yetu mpya ya data, tulifanya majaribio ya kutathmini ufanisi wa LLM za kisasa katika kutambua ujumbe wa smishing. Mifano iliyochaguliwa kwa ajili ya tathmini yetu ni pamoja na Dolly-v2-12B (Conover et al., 2023), mfano wa mazungumzo wa chanzo wazi uliotengenezwa na Databricks; Mistral-Small-24B (Jiang et al., 2024), uliotengenezwa na Mistral AI; Qwen2.5-14B, mfano wa lugha ya lugha nyingi ulioanzishwa na Alibaba (Yang et al., 2024); na EuroLLM-9B, LLM iliyoboreshwa hasa kwa ajili ya kazi za lugha nyingi za Ulaya (Martins et al., 2025).

Kila modeli ilitathminiwa kwa kutumia mbinu ya ujifunzaji katika muktadha, ambapo izingizo zilizoundwa kwa makini zilijumuisha mifano ya usawa ya ujumbe halali na wa ulaghai wa SMS. Zaidi ya hayo, utendaji wa mfano ulitathminiwa chini ya hali nyingi za kujifunza, ikiwa ni pamoja na mipangilio ya 0-shot na few-shot. Ili kuhakikisha uthabiti na uzalishaji tena, miundo yote ilipokea ingizo sanifu (angalia Kielelezo 5 na Kielelezo 7), likielezea kazi na kutoa mifano iliyo na lebo ya "Legitimate" au "Smishing".

p05-03.png

Kielelezo cha 5: Mfano wa kiolezo cha ingizo la mifano michache

Tulipima utendaji wa kila modeli kwa kutumia vipimo vya tathmini vinavyotumika sana katika kazi za uainishaji wa pande mbili, vikiwemo alama ya F1 kwa kila darasa (Smishing na Legitimate), na wastani wa Macro-F1 katika madarasa yote ili kuzingatia uwezekano wa kutokuwa na usawa katika mgawanyo wa darasa.

Maabara yote yaliyofanywa yalitekelezwa kwenye kadi 4 za GPU za NVIDIA A10.

## Matokeo ya Uchunguzi 5.2

Matokeo ya majaribio yetu ni iliyotolewa katika Jedwali 2. Qwen2.5-14B ilifikia kwa dhahiri utendaji wa juu zaidi kwa jumla miongoni mwa modeli zilizotathminiwa, ikiwa na alama za F1 zilizo juu zaidi mara kwa mara katika hali nyingi, na kufikia alama ya F1 Jumla ya 0.79 katika mpangilio wa kujifunza kwa mifano 16. Mistral-Small-24B na EuroLLM-9B pia zilionyesha uboreshaji kadiri idadi ya mifano ya few-shot ilivyokuwa ikiongezeka, ingawa utendaji wao wa jumla ulibaki chini kidogo kuliko Qwen2.5-14B katika hali zilizopimwa.

p06-01.png

Jedwali la 2: Utendaji wa mifano katika mipangilio tofauti ya mifano michache kwa kutumia vidokezo vya Kireno na Kiingereza, huku thamani za juu zaidi zikionyeshwa kwa herufi nzito.

Matokeo ya majaribio yanaonyesha kwa uthabiti kwamba kuongeza mifano maalum ya kazi huongeza ufanisi wa ugunduzi wa mfano. Kadiri idadi ya mifano ya few-shot ilivyoongezeka kutoka 0-shot hadi 16-shot, mifano mingi iliboresha utendaji wake wa uainishaji (angalia Kielelezo 6), ikionyesha jukumu muhimu ambalo ujifunzaji katika muktadha unaofaa unaweza kutimiza wakati wa kutumia LLM za matumizi ya jumla kwenye kazi maalum.

Hata hivyo, ilionekana kwamba mifano ilipata utendaji bora katika kuainisha ujumbe halali ikilinganishwa na ujumbe wa smishing. Tofauti hii inaonyesha changamoto endelevu katika kutumia LLMs za matumizi ya jumla kutambua smishing. Utendaji dhaifu wa miundo hiyo kwenye jumbe za ulaghai wa simu unaonyesha kuwa huenda ikawa vigumu kwao kutambua vidokezo vya hila, maandishi mafupi, au tahajia ambavyo mara nyingi hutambulisha jumbe za ulaghai wa simu. Ugunduzi huu unafungua mlango kwa uchunguzi zaidi na uboreshaji, labda kwa njia ya kulenga fine-tuning na ukusanyaji wa mifano zaidi.

Kichocheo cha Kiingereza dhidi ya Kireno Kama ilivyoonyeshwa katika Jedwali 6, LLM kwa ujumla zilifanya vizuri zaidi zilipochochewa kwa Kiingereza, jambo ambalo linatarajiwa kutokana na data zao zoezi ambazo kwa kiasi kikubwa ni za Kiingereza. Hata hivyo, baadhi ya modeli, kama vile Qwen2.5 na Mistral, zimepata matokeo katika Kireno ambayo ubora wake unashindana na ule wa Kiingereza, ikionyesha uwezo unaoongezeka wa lugha nyingi wa LLM za kisasa. Maingizo ya Kiingereza pia yalisababisha uboreshaji thabiti na thabiti zaidi kadiri idadi ya mifano michache ilivyokuwa ikiongezeka. Kinyume chake, mazingio ya Kireno yalisababisha kushuka kwa utendaji kwa miundo kama Dolly, ambayo ilionyesha mabadiliko makubwa kadiri idadi ya mifano ya Kireno ilivyoongezeka. Tofauti hiyo inaangazia upatanishi imara wa Dolly na maingizo ya Kiingereza.

## 6 Hitimisho

Katika utafiti wetu, tunashughulikia pengo la utafiti uliopo katika kupambana na mashambulizi yanayoelekezwa kwa watumiaji wa mtandao wa simu za mkononi kwenye majukwaa ya uhamishaji wa fedha, hususani katika mazingira yasiyo ya kiingereza. Ili kufikia lengo hili, tulianzisha seti ya data ya umma ya lugha ya Kireno, mahususi kwa kikoa na iliyokusanywa kwa umati, iliyoundwa kwa uwazi kwa kazi ya kugundua na kuelewa ujumbe wa ulaghai wa simu unaolenga watumiaji wa huduma za fedha za simu. Uchambuzi wetu wa uchunguzi wa data ulifunua mbinu na mikakati muhimu iliyotumiwa na washambuliaji, na kutoa ufahamu wa thamani ambao unaweza kurahisisha uboreshaji wa kampeni za ufahamu wa watumiaji na zana za usalama.

p07-01.png

Kielelezo 6: Alama za Macro F1 kwa miundo tofauti katika mipangilio ya mafunzo kwa mifano michache

Hatimaye, majaribio yetu ya kina yalitoa benchmark muhimu za kutathmini jinsi modeli kubwa za lugha zinavyofanya kazi kupitia mbinu ya ujifunzaji katika muktadha kwenye kazi hii maalum ya uwanja. Matokeo yetu yalionyesha kwamba mifano kama vile Qwen2.5-14B ya lugha nyingi ilionyesha utendaji imara, hasa kadiri mifano zaidi ya muktadha ilivyotolewa katika matukio ya ingizo.

Utafiti wetu unasisitiza wazi uwezo wa modeli kubwa za lugha kugundua ulaghai wa kuhamisha fedha kwa njia ya simu za mkononi kwa kutumia mikakati makini ya uongozaji inayolenga kazi. Hata hivyo, udhaifu unaoendelea wa majukwaa haya unasisitiza haja muhimu ya mafunzo zaidi, uboreshaji wa mifano maalum ya kikoa, na kuboresha uwezo wa jumla wa lugha wa AI ili kufikia unyeti mkubwa kwa nuances za lugha za maandishi yanayohusiana na ulaghai.

## Mapungufu

Licha ya matokeo yenye matumaini ya utafiti huu, vikwazo na mipaka kadhaa muhimu lazima yatambuliwe:

Rasilimali Chache za Kikokotozi: Kikwazo kikubwa zaidi kilikuwa uwezo mdogo wa kikokotozi uliopatikana kupitia vifaa vyetu (GPU 4 za NVIDIA A10), ambao ulituzuia kufanya majaribio na LLM kubwa zaidi za kisasa kama vile Llama-3.3-70B, Deepseek-R1-70B au Falcon. Ujumuishaji wa mifumo mikubwa zaidi unaweza kutoa utendaji wa juu zaidi, lakini kuthibitisha dhana hii ingehitaji rasilimali za kompyuta kubwa zaidi kuliko zile zilizopo kwetu.

Ukosefu wa Mwelekeo wa Kimuda: Seti yetu ya data inawakilisha jumbe za ulaghai wa SMS zilizokusanywa katika kipindi mahususi cha wakati na katika muktadha wa Msumbiji. Kwa hivyo, ni sifa za picha tuli za utapeli, ambazo hubadilika kila mara, ndizo zinazonaswa. Utafiti zaidi unapaswa kukusanya sampuli za muda mrefu ili kufuatilia mbinu zinazoendelea za udanganyifu na kudumisha utambuzi wenye ufanisi.

## Shukrani

Kazi hii iliungwa mkono kifedha na UID/00027 - Artificial Intelligence and Computer Science Laboratory (LIACC), iliyofadhiliwa na Fundação para a Ciência e a Tecnologia (FCT), I.P./MCTES kupitia fedha za kitaifa. Felermino Ali anapokea msaada wa bursari ya PhD (yenye marejeleo SFRH/BD/151435/2021), inayofadhiliwa na FCT, pamoja na msaada kutoka kwa miradi ya Msingi (UIDB/00022/2020) na ya Programu (UIDP/00022/2020) ya Kituo cha Isimu cha Chuo Kikuu cha Porto.

Waandishi shukrani kila mtu ambaye alichangia katika ujenzi wa seti data. Shukrani maalum kwa Ekoko Clesh, Ednilson Sarmento, Clinton Uachave, Noémia Viegas, na wenzetu wote na wanafunzi wa Chuo Kikuu cha Lurio, ambao wamekuwa wakifanya kikamilifu ukusanyaji wa data.

## Marejeo

Tiago Almeida, José María Hidalgo, and Tiago Silva. 2013. Towards SMS spam filtering: Results under a new dataset.

Caner Balim and Efnan Sora Gunal. 2019. Automatic detection of smishing attacks by machine learning methods. In 2019 1st International Informatics and Software Engineering Conference (UBMYK), pages 1–3.

Tao Chen and Min-Yen Kan. 2012. Creating a live, public short message service corpus: the nus sms corpus. Language Resources and Evaluation.

Mike Conover, Matt Hayes, Ankit Mathur, Jianwei Xie, Jun Wan, Sam Shah, Ali Ghodsi, Patrick Wendell, Matei Zaharia, and Reynold Xin. 2023. Free dolly: Introducing the world's first truly open instruction-tuned llm.

Dea Delvia Arifin, Shaufiah, and Moch. Arif Bijaksana. 2016. Enhancing spam detection on mobile phone short message service (sms) performance using fpgrowth and naive bayes classifier. In 2016 IEEE Asia Pacific Conference on Wireless and Mobile (AP-WiMob), pages 80–84.

Abdallah Ghourabi. 2021. Sm-detector: A security model based on bert to detect smishing messages in mobile environments. Concurrency and Computation: Practice and Experience, 33(24):e6452.

Abdallah Ghourabi, Mahmood A. Mahmood, and Qusay M. Alzubi. 2020. A hybrid cnn-lstm model for sms spam detection in arabic and english messages. Future Internet, 12(9).

GSMA. 2024a. Mobile money fraud typologies and mitigation strategies. Technical report, GSMA.

GSMA. 2024b. The state of the industry report on mobile money 2024. Technical report, GSMA.

INTERPOL. 2020. Mobile money and organized crime in africa. Technical report, INTERPOL.

Ankit Kumar Jain and B. B. Gupta. 2019. Feature based approach for detection of smishing messages in the mobile environment. J. Inf. Technol. Res., 12(2):17–35.

Ankit Kumar Jain and B.B. Gupta. 2018. Rule-based framework for detection of smishing messages in mobile environment. Procedia Computer Science, 125:617–623. The 6th International Conference on Smart Computing and Communications.

Ankit Kumar Jain, Sumit Kumar Yadav, and Neelam Choudhary. 2020. A novel approach to detect spam and smishing sms using machine learning techniques. Int. J. E-Services Mob. Appl., 12(1):21–38.

Albert Q Jiang, Alexandre Sablayrolles, Antoine Roux, Arthur Mensch, Blanche Savary, Chris Bamford, Devendra Singh Chaplot, Diego de las Casas, Emma Bou Hanna, Florian Bressand, et al. 2024. Mixtral of experts. arXiv preprint arXiv:2401.04088.

Iddi S. Mambina, Jema D. Ndibwile, and Kisangiri F. Michael. 2022. Classifying swahili smishing attacks for mobile money users: A machine-learning approach. IEEE Access, 10:83061–83074.

Pedro Henrique Martins, Patrick Fernandes, João Alves, Nuno M. Guerreiro, Ricardo Rei, Duarte M. Alves, José Pombal, Amin Farajian, Manuel Faysse, Mateusz Klimaszewski, Pierre Colombo, Barry Haddow, José G.C. de Souza, Alexandra Birch, and André F.T. Martins. 2025. Eurollm: Multilingual language models for europe. Procedia Computer Science, 255:53–62. Proceedings of the Second EuroHPC user day.

Leland McInnes, John Healy, and James Melville. 2020. Umap: Uniform manifold approximation and projection for dimension reduction. Preprint, arXiv:1802.03426.

Sandhya Mishra and Devpriya Soni. 2020. Smishing detector: A security model to detect smishing through sms content analysis and url behavior analysis. Future Gener. Comput. Syst., 108:803–815.

Sandhya Mishra and Devpriya Soni. 2021. Dsmishsmsa system to detect smishing sms. Neural computing & applications, 108:1–18.

Pradeep Kumar Roy, Jyoti Prakash Singh, and Snehasish Banerjee. 2020. Deep learning to filter sms spam. Future Generation Computer Systems, 102:524–533.

Gunikhan Sonowal and K S Kuppusamy. 2018. SmiDCA: An Anti-Smishing Model with Machine Learning Approach. The Computer Journal, 61(8):1143–1157.

Daniel Timko and Muhammad Lutfor Rahman. 2024. Smishing dataset i: Phishing sms dataset from smishtank.com. In Proceedings of the Fourteenth ACM Conference on Data and Application Security and Privacy, CODASPY '24, page 289–294, New York, NY, USA. Association for Computing Machinery.

Kuldeep Yadav, Ponnurangam Kumaraguru, Atul Goyal, Ashish Gupta, and Vinayak Naik. 2011. Smsassassin: Crowdsourcing driven mobile-based system for sms spam filtering. In Proceedings of the 12th Workshop on Mobile Computing Systems and Applications, HotMobile '11, page 1–6, New York, NY, USA. Association for Computing Machinery.

An Yang, Baosong Yang, Beichen Zhang, Binyuan Hui, Bo Zheng, Bowen Yu, Chengyuan Li, Dayiheng Liu, Fei Huang, Haoran Wei, et al. 2024. Qwen2. 5 technical report. arXiv preprint arXiv:2412.15115.

## Ingizo la Kireno

p09-01.png

Kielelezo 7: Kiolezo cha ingizo la Kireno
