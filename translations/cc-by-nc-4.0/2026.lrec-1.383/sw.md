> Machine translation (sw) of "KinyCOMET: Automatic Evaluation of Machine Translation Systems for Kinyarwanda–English" by Prince Chris Mazimpaka, Jan Nehring, Samuel Rutunda, Cristina España-Bonet, https://aclanthology.org/2026.lrec-1.383/, licensed Creative Commons Attribution-NonCommercial 4.0 International (https://creativecommons.org/licenses/by-nc/4.0/). Translation by Ernst van Gassen (Arktos AI Lab), made with open models (fix-deepseek-v4-pro, glossary, madlad-7b, qwen3.6-27b, rescue-deepseek-v4-pro, rescue-deepseek-v4-pro-bank); checked against the original by automated review, and sentences with errors were replaced by another open-model translation; not reviewed by a human; changes were made.

## KinyCOMET: Tathmini ya Kiotomatiki ya Mifumo ya Tafsiri ya Mashine kwa Kinyarwanda–Kiingereza

Prince Chris Mazimpaka, Jan Nehring, Samuel Rutunda, Cristina España-Bonet

**Taasisi**  
Prince Chris Mazimpaka1, Jan Nehring2  
Samuel Rutunda3, Cristina España-Bonet4  
1Mbaza Open-Source Community, Kigali, Rwanda  
2Gesellschaft für Internationale Zusammenarbeit (GIZ), Regional AI Hub Rwanda, Kigali, Rwanda  
3Digital Umuganda, KG 7 Ave, Kigali, Rwanda  
4German Research Center for Artificial Intelligence (DFKI), Saarbrücken, Germany  
, ,  
, 

## Muhtasari

Makala haya yanawasilisha KinyCOMET, kipimo kipya cha tathmini ya kiotomatiki kwa tafsiri ya mashine (MT) ya Kinyarwanda–Kiingereza. Tathmini ya sasa ya MT nchini Rwanda inategemea zaidi BLEU na chrF, ambazo zimeonyeshwa kuhusiana vibaya na maamuzi ya binadamu. Ili kuziba pengo hili, tuliunda seti ya data ya Tathmini ya Moja kwa Moja (DA) kwa tafsiri za Kinyarwanda-Kiingereza na kuitumia kuboresha modeli za COMET kwa jozi hii ya lugha. Tunatathmini vibadala viwili: KinyCOMET XLM-RoBERTa, iliyofunzwa kutoka kisimbaji cha lugha nyingi bila data ya Kinyarwanda, na KinyCOMET Unbabel, toleo lililoboreshwa la modeli ya Unbabel COMET. Modeli zote mbili zinafikia uhusiano imara na tathmini za kibinadamu, huku KinyCOMET Unbabel ikizishinda njia zote za msingi, ikiwemo AfriCOMET, chrF, na BLEU. Matokeo yetu yanaonyesha kuwa uboreshaji wa modeli za lugha nyingi zilizofunzwa awali unaweza kutoa watathmini wa ubora wa juu hata kwa lugha zenye rasilimali chache ambazo modeli ya msingi haikufunzwa nazo. Tunatoa modeli zote na seti ya data iliyofafanuliwa kwa umma ili kukuza utafiti zaidi kuhusu tathmini ya lugha za Kiafrika.

## Maneno Muhimu

tathmini ya tafsiri ya mashine, Kinyarwanda, COMET, lugha za Afrika, NLP ya rasilimali chache

## 1. Utangulizi

Bara la Afrika ni makao ya utofauti wa ajabu wa lugha, kukiwa na makadirio ya kuanzia lugha asilia 1,250 hadi 2,100 tofauti (Heine na Nurse, 2000), na kwa hesabu fulani zinazozidi 3,000 (Epstein na Kole, 1998). Idadi ya lugha ni kikwazo kwa maendeleo ya kiuchumi ya nchi. Tatizo jingine ni kwamba watu kutoka maeneo ya vijijini mara nyingi hupata shida kuelewa Kiingereza, jambo ambalo linawatenga kutoka kwenye kazi zenye faida katika sekta ya utalii na kwa ujumla linapunguza ushiriki wao katika ulimwengu wa utandawazi. Tafsiri ya Mashine (MT) inaweza kusaidia kushinda matatizo haya. Pia, MT ni msingi muhimu kwa teknolojia nyingine, kama vile kuzalisha data za mafunzo katika lugha za Kiafrika, kubadilisha zana za Kiingereza kuwa lugha za Kiafrika, na zaidi.

Rwanda ni makao ya mfumo ikolojia unaostawi kuhusu MT. Orodha ya wanaoanzisha biashara na kampuni za TEHAMA, kama vile Digital Umuganda, KINLP, Awesomity, na Artemis AI, hutumia modeli za MT. Zaidi ya hayo, kuna anuwai ya modeli za MT za programu huria kwa Kinyarwanda/Kiingereza, kwa mfano, JoeyNMT (NLLB Team, 2024) au NLLB (NLLB Team, 2024), ambazo zinasaidia lugha nyingi, ikiwemo Kinyarwanda. Zaidi ya hayo, kuna orodha ya seti za data za programu huria za MT, kama zile kutoka Digital Umuganda, Mbaza NLP, au NLLB.

Kutokana na majadiliano na jamii, tuligundua kuwa tatizo la jamii ya MT ya Rwanda ni tathmini. Wataalamu wa MT nchini Rwanda kwa sasa wanatumia BLEU (Papineni et al., 2002) na chrF (Popović, 2015), ambavyo haviambatani vizuri na tathmini za kibinadamu (Freitag et al., 2022). Kwa hiyo, jamii ya NLP ya Rwanda inatathmini modeli zao kwa kutumia wafafanuzi binadamu, jambo ambalo ni la gharama kubwa na linachukua muda mrefu. Jamii ya kisayansi ilipendekeza vipimo vya kisasa zaidi vya tathmini, kama vile METEOR (Banerjee and Lavie, 2005), vipimo vinavyotegemea LLM (Huang et al., 2024), BERTScore (Zhang et al., 2020), na COMET (Rei et al., 2020).

Kwa hiyo, tuliamua kuunda KinyCOMET, kipimo otomatiki kinachotegemea COMET ili kutathmini modeli za tafsiri ya mashine za Kinyarwanda–Kiingereza. Michango ya kisayansi na matokeo ya makala hii ni yafuatayo:

Modeli huria za KinyCOMET, zilizochapishwa kwenye Huggingface

Seti ya data ya wazi ya kufundishia modeli zinazohusiana, iliyochapishwa kwenye Huggingface

Ulinganisho wa KinyCOMET dhidi ya vipimo vya hali ya juu

Ulinganisho wa modeli za MT kwa tafsiri ya Kinyarwanda–Kiingereza

Seti ya data ya mwisho na modeli zinapatikana kwa umma.

## 2. Usuli

Fasihi ya kisayansi inataja mbinu mbalimbali za kiotomatiki za kutathmini utendaji wa modeli za tafsiri ya mashine. Vipimo vya kwanza vilitokana na mwingiliano wa msamiati. BLEU (Papineni et al., 2002) hupima mwingiliano unaotegemea tokeni. Vivyo hivyo, chrF (Popović, 2015) hupima mwingiliano unaotegemea herufi na inafaa zaidi kwa lugha zenye mofolojia tajiri kama vile Kinyarwanda. Hata hivyo, metriki hizi zote mbili hushindwa ikiwa tafsiri sahihi inapotoka kwa kiasi kikubwa kutoka kwa rejea.

Mbinu hizi za awali zinajulikana kama metriki za msamiati kwa sababu zinategemea mwingiliano wa uso kati ya maneno au herufi. Kinyume chake, metriki za semantiki hutathmini jinsi tafsiri inavyohifadhi maana badala ya umbo, kwa kutumia upachikaji wa muktadha kutoka kwa modeli za lugha zilizofunzwa awali. Mifano ni pamoja na BERTScore, COMET, na mbinu za hivi karibuni zenye msingi wa LLM.

Crosslingual Optimized Metric for Evaluation of Translation (COMET) (Rei et al., 2020) ni kipimo cha tathmini ya tafsiri ya mashine ya neva kinachotumia kisimbaji cha lugha nyingi (k.m. XLM-RoBERTa (Conneau et al., 2020)) kutoa upachikaji wa sentensi kwa chanzo, rejea, na dhana. Kisha, inatabiri alama ya ubora kupitia kichwa cha urejeshi kilichofunzwa kwenye data ya ubora iliyofafanuliwa na binadamu. Mpango mmoja unaowezekana wa ufafanuzi ni Direct Assessment (Graham et al., 2013) (DA), ambapo wafafanuzi binadamu huhukumu jinsi tafsiri inavyowasilisha maana ya chanzo kwa usahihi na ufasaha katika kipimo kati ya 1 na 100. COMET inajumuisha vibadala kadhaa: Modeli zenye msingi wa rejea (zilizotumika katika kazi hii) huchukua chanzo, dhana, na tafsiri rejea kama pembejeo ili kutabiri alama ya ubora inayolingana na hukumu za binadamu. Modeli zisizotegemea marejeleo hutegemea tu chanzo na dhana, jambo ambalo ni muhimu wakati marejeleo hayapatikani. Modeli za kuorodhesha hufunzwa kupanga tafsiri kwa ubora badala ya kutabiri alama kamili, huku modeli za maelezo zikiangazia maneno au vishazi vinavyoathiri zaidi tathmini.

AfriCOMET (Wang et al., 2024) inapanua COMET hadi lugha 13 za Afrika, lakini Kinyarwanda haimo miongoni mwa lugha hizi. Kiendelezi cha COMET kipo kwa lugha za ziada na kinajumuisha Kinyarwanda (Li et al., 2025). Hata hivyo, tathmini tunazowasilisha katika kazi hii zinaonyesha kuwa utendaji wa modeli hauko juu vya kutosha kwa matumizi ya kivitendo.

## 3. Mbinu

## 3.1. Uzalishaji wa Data

p02-01.png

Jedwali 1: Idadi ya sampuli katika seti ya data.

Tulitumia korasi tatu za sambamba za Kinyarwanda–Kiingereza zinazopatikana kwa umma kama seti za data chanzi: Mbaza Education, Mbaza Tourism, na Digital Umuganda Dataset. Seti za data chanzo hazina mwelekeo uliofafanuliwa, ni sentensi sambamba tu.

Wanafunzi 29 wa isimu walifafanua data kama sehemu ya mradi wa chuo kikuu. Kwa kufuata utaratibu wa AfriCOMET (Wang et al., 2024), walifafanua DA kwa kipimo kati ya 1 na 100 kwa kutumia zana ya ufafanuzi ya programu huria.

Pia, idadi ndogo ya tafsiri zilikuwa na kasoro. Kwa mfano, ama chanzo au lengwa kilikuwa katika lugha isiyo sahihi, au rejeleo halikutafsiri chanzo ipasavyo. Ili kushughulikia suala hili, tulichukua sampuli 225 kutoka kwa kila moja ya seti tatu za data chanzo, kwa hiyo jumla ya sampuli 675. Kisha, wanafunzi walifafanua alama za DA kati ya 1 na 100 kwa kila sampuli. Kutokana na hitilafu, kila sampuli ilifafanuliwa na wafafanuzi wengi (kiwango cha chini cha 6, wastani wa 7.8, na kiwango cha juu cha 29). Kisha, tulitumia sampuli bora 150 kutoka kwa kila seti ya data, jambo ambalo lilisababisha seti ya data ya sampuli 450. Ukaguzi wa mikono ulithibitisha kuwa hii ilitatua masuala mengi ya ubora yaliyotajwa hapo awali.

Kutoka kwa seti hizi za data, tulitayarisha tafsiri za mashine kwa kutumia mifumo sita: Claude 3.7-Sonnet (2025-02-19), OpenAI GPT-4o (2024-08-06), OpenAI GPT-4.1 (2025-04-14), Google Gemini Flash 2.0 (flash-001), na modeli za Facebook NLLB zenye vigezo vya 1.3B na 600M (NLLB Team, 2024). Tulitumia kila sampuli mara mbili, mara moja kwa kila mwelekeo. Hii ilisababisha sampuli 5400, 50% kwa kila mwelekeo kin2eng na eng2kin.

Kisha, wafafanuzi walifafanua alama za DA. Kutokana na taratibu za chuo kikuu, wafafanuzi 16 walipatikana kwa ufafanuzi wa pili. Wafafanuzi hawa walifafanua tu kikundi kidogo cha sampuli 4,733 kutoka kwa sampuli zetu 5,400 za ubora wa juu kutokana na mkanganyiko kuhusu ni wafafanuzi gani walikuwa wanapatikana kweli. Kila sampuli ilifafanuliwa na wafafanuzi watatu. Ili kuhakikisha ubora wa juu wa data, tuliondoa sampuli zilizo na mkengeuko wa kawaida zaidi ya 20, jambo lililosababisha kuondolewa kwa sampuli 410, 9.5% ya jumla. Hii ilisababisha sampuli 4303, 2225 kwa mwelekeo wa eng2kin na 2078 kwa mwelekeo wa kin2eng. Tuligawanya seti ya data kwa nasibu katika sehemu za 80% za mafunzo, 10% za uthibitishaji na 10% za majaribio. Jedwali la 1 linaonyesha taarifa za kina zaidi kuhusu seti ya data.

## 3.2. Mifano ya Seti ya Data

Jedwali la 2 linaonyesha sampuli tatu kutoka kwenye seti ya data. Tulichagua sampuli kwa nasibu, lakini tulichagua sampuli zenye maandishi mafupi ili kuendana na muundo wa makala.

## 3.3. Mafunzo na Tathmini ya Modeli

Tuliiboresha modeli yetu ya COMET kwa kutumia modeli mbili tofauti za msingi. Katika kisa cha kwanza, tunatumia XLM-RoBERTa (Conneau et al., 2020), ambayo ni modeli ya Transformer inayofanana na RoBERTa (Liu et al., 2019) lakini imefunzwa kwa zaidi ya lugha 100. Kinyarwanda haimo miongoni mwazo. Kwa ufahamu wetu, hakuna modeli ya Transformer ya lugha nyingi ya programu huria iliyofunzwa kwa data ya Kinyarwanda. Tunaita toleo hili la modeli KinyCOMET XLM-RoBERTa.

Katika kisa cha pili, tunaboresha modeli ya Unbabel COMET (Rei et al., 2022). Unbabel COMET pia inategemea XLM-RoBERTa. Iliboreshwa kwenye data ya kazi ya pamoja ya WMT (Freitag et al., 2022) kuanzia 2017–2020. Tunauita toleo hili la modeli KinyCOMET Unbabel. Modeli zote mbili zilifunzwa kwa kutumia skripti za mafunzo zinazopatikana kwa umma.

Matoleo yote mawili ya KinyCOMET yalifunzwa kwenye GPU ya Tesla T4 kwa kutumia ushabaha mchanganyiko wa biti 16, yakiwa na sampuli 3,477 za mafunzo na sampuli 404 za uthibitishaji. Zinashiriki vigezo kadhaa vya juu: kiboreshaji cha AdamW, dropout ya 0.1, uozo wa kitabaka wa 0.95, na ukataji wa mteremko katika 1.0. Katika hali zote mbili, tuliboresha upotevu wa MSE na kuchagua checkpoint bora kulingana na uwiano wa juu zaidi wa Pearson kwenye seti ya uthibitishaji.

Modeli hizo mbili zinatofautiana katika mipangilio ifuatayo. Tulitumia mipangilio chaguo-msingi ya skripti za mafunzo za umma za Unbabel, tukirekebisha ukubwa wa kundi pekee ili kuendana na seva yetu ya GPU. Kwa toleo la XLM-RoBERTa, tulitumia ukubwa wa kundi wa 8, kiwango cha ujifunzaji cha kisimbaji cha 1 × 10<sup>−6</sup>, na kiwango kikuu cha ujifunzaji cha 1.5 × 10<sup>−5</sup>. Mafunzo yaliendelea kwa hadi epoka 10 huku uthibitishaji ukifanywa mara mbili kwa kila epoka, kisimbaji kikigandishwa kwa epoka 0.3 za kwanza, na kusimamishwa mapema kwa subira ya 3.

Kwa toleo la Unbabel, tulitumia ukubwa wa kundi wa 4 pamoja na mkusanyiko wa mwinuko juu ya hatua 2 (ukubwa wa kundi halisi wa 8) na kiwango cha ujifunzaji kilichounganishwa cha 1 × 10<sup>−5</sup> kwa kisimbaji na tabaka mahususi za kazi. Mafunzo yaliendelea kwa hadi epoka 15 huku uthibitishaji ukifanywa mara mbili kwa kila epoka, na kusimamishwa mapema kwa subira ya 4.

Tunalinganisha modeli zetu mbili na vipimo kadhaa vilivyopo: Unbabel (Rei et al., 2020), ambayo imefunzwa kwa lugha 102, lakini si kwa Kinyarwanda. AfriCOMET STL 1.1 (Li et al., 2025) ni toleo lililofunzwa kwa data ya AfriCOMET inayojumuisha Kinyarwanda. Pia, tunalinganisha modeli zetu na BLEU na chrF.

Kwa kufuata mbinu ya waandishi wa COMET (Rei et al., 2020), tunatumia Kendall-Tau τ (Kendall, 1938) na Spearman ρ (Spearman, 1904) kupima uwiano kati ya matokeo ya modeli na alama za DAs za binadamu. Graham et al. (2015) wanasema kuwa Pearson anapendekezwa zaidi ya Kendall-Tau kwa sababu inaruhusu ulinganishaji wa moja kwa moja wa ukadiriaji endelevu wa binadamu, hufanya tathmini isiyo na kizio na angavu zaidi, na inasaidia upimaji wa umuhimu wa kitakwimu.

Tunalinganisha modeli zote zilizo hapo juu kwenye sehemu ya majaribio ya seti yetu ya data. Kwa bahati mbaya, hatuwezi kuzilinganisha na seti ya majaribio ya SSA-COMET (Li et al., 2025) kwa sababu, wakati wa kuandika, seti ya data hiyo si ya umma.

## 4. Modeli

## 4.1. Tathmini ya KinyCOMET

Jedwali la 3 linaonyesha uwiano wa tathmini ya kiotomatiki ya vipimo tofauti na hukumu za binadamu, kwa mwelekeo binafsi, na wastani katika mielekeo yote miwili. Modeli zetu zote mbili, KinyCOMET Unbabel na KinyCOMET XML-RoBERTa, zinafikia matokeo ya hali ya juu. Kama ilivyotarajiwa, chrF inafanya vizuri zaidi kuliko BLEU. Kwa ujumla (isipokuwa moja), modeli zenye msingi wa COMET hufanya vizuri zaidi kuliko BLEU na chrF. Alama za chini kwa vibadala vyote viwili vya AfriCOMET zinashangaza. Unbabel, ambayo haijafunzwa kwenye jozi hiyo mahususi ya lugha, inafanya vizuri zaidi kuliko AfriCOMET. Tambua kwamba mwelekeo eng2kin unafanya vizuri zaidi kuliko mwelekeo kin2eng kwa uthabiti katika vipimo vyote.

p04-01.png

Jedwali 2: Mifano kutoka seti ya data

## 4.2. Tathmini ya Tafsiri ya Mashine Kinyarwanda–Kiingereza

Jedwali 4 linaonyesha alama za DA za wafafanuzi binadamu kwa mifumo tofauti ya MT iliyotumika kuzalisha seti yetu ya data. Kwa ujumla, mbinu zenye msingi wa LLM hufanya vizuri zaidi kuliko modeli za NLLB. Ingawa GPT-4.0 na GPT-4.1 zina utendaji bora kwenye kin2eng, Gemini-2.0 Flash inapata matokeo ya hali ya juu kwa eng2kin. Zikiwa zimewekwa wastani katika pande zote mbili, GPT-4o, GPT-4.1 na Gemini-2.0-Flash zinapata matokeo bora. Hata hivyo, alama zinafanana sana, na alama zote ziko ndani ya mikengeuko ya kawaida ya kila moja. Hasa, modeli za LLM zina matokeo yanayofanana sana.

## 4.3. Usambazaji wa Alama za Tathmini Moja kwa Moja

Ili kuelewa asili ya seti ya data, tunalinganisha usambazaji wa DA zetu na ule wa seti ya data sanifu inayotumika katika tathmini ya MT, seti za data za WMT (data kutoka 2017–2022 kutoka jozi 41 tofauti za lugha) (Bojar et al., 2017; Ma et al., 2018, 2019; Mathur et al., 2020; Freitag et al., 2021, 2022). Pia, tuliongeza usambazaji wa DA ambazo modeli tofauti zilitabiri kwenye kipande cha majaribio cha seti za data za KinyCOMET. Data ya WMT inatumia kipimo kingine cha DA tofauti na chetu, kwa hivyo tulirekebisha alama zote kwa kila seti ya data au modeli kwa kipimo kutoka 0-1 kwa kutumia Usawazishaji wa Min-Max x̃ = (x−min(x)) / (max(x)−min(x)).

Kielelezo cha 1 kinaonyesha mchoro wa kisanduku wa alama za DA zilizosawazishwa. Katika seti zote mbili za data, alama zimejikita hasa katika masafa madogo ya kipimo. Ni KinyCOMET XML-RoBERTa na KinyCOMET Unbabel pekee ndizo zinazonasa usambazaji vizuri.

Wakati wingi wa data ya mafunzo unapoangukia katika masafa madogo kama hayo, modeli zinaweza kujifunza kutabiri alama za DA zilizojikita karibu na eneo hili dogo pia.

p04-02.png

Kielelezo cha 1: Usambazaji wa alama za DA katika data ya WMT 2017-2022, seti yetu ya data na utabiri wa modeli kwenye seti yetu ya data.

Ikiwa seti ya data ya majaribio itaangukia ndani ya masafa yale yale, tunapata matokeo mazuri. Hii inaweza pia kuelezea alama za chini za AfriCOMET kwenye seti yetu ya data ya majaribio, kwa sababu alama za AfriCOMET zinaweza kufuata usambazaji tofauti.

Ikiwa tungeendesha upya ukusanyaji wa data, tungejumuisha modeli dhaifu za MT ili kunasa alama za chini za DA pia ili kufundisha modeli kutabiri alama za chini pia.

p05-01.png

Jedwali la 3: Uwiano wa vipimo na hukumu za binadamu, kwa mwelekeo mmoja mmoja na wastani katika pande zote mbili.

p05-02.png

Jedwali la 4: Ulinganisho wa DA kwa mifumo ya MT iliyotumika kwa pande zote mbili za tafsiri na wastani wake (zote mbili). Jedwali linaonyesha wastani wa DA na mkengeuko wa kawaida katika mabano.

## 5. Mjadala

Modeli yetu inazidi kiwango cha sasa cha juu kabisa. Uboreshaji wa Unbabel kwa kesi yetu mahususi ya matumizi ulionekana kuwa bora zaidi kuliko kufunza modeli kutoka mwanzo. Tunadhani kwamba KinyCOMET Unbabel inapata manufaa kutokana na kuhamisha mafunzo kutoka lugha nyingine ambazo awali ilifundishwa. Kwa ujumla, Unbabel inafikia utendaji wa juu, kwa wastani bora kuliko AfriCOMET, jambo ambalo linashangaza ikizingatiwa kwamba si modeli ya msingi wala uboreshaji uliotumia data ya Kinyarwanda.

Kwa ujumla, alama za Kinyarwanda-kwenda-Kiingereza (kin2eng) ni za juu kuliko alama za Kiingereza-kwenda-Kinyarwanda (eng2kin). Hili halikutarajiwa, kwani mtu anaweza kudhani kwamba modeli ya lugha ya Kiingereza ina nguvu zaidi kuliko modeli ya Kinyarwanda, na kwa hiyo ingetathmini sampuli za Kiingereza kwa usahihi zaidi. Tunawaachia watafiti wa baadaye kuelezea jambo hili.

Seti yetu ya data pia inaonyesha mgawanyo uliokolea isivyo kawaida wa alama za Tathmini ya Moja kwa Moja (DA), ikidokeza kwamba seti ya data yenye utofauti zaidi ingetoa matokeo ya tathmini yenye taarifa zaidi. Hatimaye, data inaonyesha wazi kwamba alama za chrF na BLEU haziambatani vizuri na maamuzi ya binadamu.

## 6. Masuala ya Kimaadili

## 6.1. Fidia ya wafafanuzi

Wafafanuzi wetu wa data walizalisha seti ya data kama sehemu ya semina ya chuo kikuu na kwa hiyo walifidiwa kupitia utimilifu wa mahitaji yao ya kitaaluma na kujifunza kwa vitendo kuhusu uzalishaji wa data kwa ajili ya tathmini ya tafsiri ya mashine. Wafafanuzi hawakupokea fidia ya ziada ya kifedha.

## 6.2. Uchimbaji wa Data na Ugawaji wa Faida

Majadiliano ya hivi karibuni kuhusu unyonyaji wa data na ugawanaji wa haki wa manufaa (Okorie na Omino, 2025; Rajab et al., 2025) yamekosoa mazoea ya kawaida ya utoaji leseni katika utafiti wa NLP. Kwa kawaida, seti za data na modeli za AI huchapishwa chini ya leseni huria kama vile Leseni ya Creative Commons Attribution, ambayo inaruhusu matumizi huru kwa lengo la kukuza uvumbuzi na kuwezesha matumizi ya kibiashara. Hata hivyo, mbinu hii inaweza kuendeleza unyonyaji wa data: kutokana na tofauti za nguvu kati ya watendaji katika Kaskazini ya Dunia na Kusini ya Dunia, watendaji wenye rasilimali nyingi kutoka Kaskazini ya Dunia wana nafasi nzuri zaidi ya kugeuza seti za data zilizotolewa wazi (kutoka Kusini ya Dunia) kuwa bidhaa/teknolojia zenye faida ambazo zinaweza kisha / zinaletwa tena kwa jamii zilezile asili kama huduma za kidijitali za kibiashara. Okorie na Omino (2025) na Rajab et al. (2025) wanasisitiza kwamba seti za data za lugha zinawakilisha maarifa ya pamoja ya jamii zinazozungumza lugha hizo na wanadai kwamba jamii hizi zinapaswa kushiriki, na kufaidika kwa usawa, kutokana na matumizi yoyote ya baadaye au ufanyaji biashara wa rasilimali zao za kiisimu.

## 6.3. Mfumo wa Utoaji Leseni

Kwa sababu seti yetu ya data inategemea rasilimali za kiisimu zilizotayarishwa na wazungumzaji na wanafunzi wa Rwanda, mbinu za ushirikishwaji faida kwa usawa ni muhimu hasa. Tunakusudia kutumia mfumo wa utoaji leseni wa NOODL (Okorie na Omino, 2025) kwa uchapishaji wa seti yetu ya data. Leseni ya NOODL inatofautisha kati ya aina mbili za watumiaji: wakati watumiaji kutoka nchi zinazoendelea wanaweza kufikia seti ya data bila malipo, watumiaji kutoka nchi zilizoendelea lazima watoe aina fulani ya ushirikishwaji faida (k.m. ada ya kifedha ya leseni, ufikiaji wa rasilimali na miundombinu, ushirikiano). Ili kusimamia mchakato huu wa ushirikishwaji faida, tunapanga kuteua msimamizi wa leseni ambaye anaweza kuamua ushirikishwaji faida / bei kwa seti ya data na kutumika kama kituo cha mawasiliano kwa watumiaji wa Kaskazini ya Dunia wanaotaka kupata leseni ya data. Kwa kuwa jamii inayozungumza Kinyarwanda inajumuisha hasa watu kutoka Rwanda, tunaona serikali ya Rwanda kuwa msimamizi wa data anayefaa. Ingawa leseni ya NOODL inatumika moja kwa moja kwa seti ya data, taratibu zilezile za kugawana manufaa zinaenea kwa modeli zetu kama kazi zinazotokana na data hiyo.

## 6.4. Muda wa Utekelezaji wa Utoaji Leseni

Miundo hii ya utoaji leseni ni mipya sana, na hakuna mifano iliyowekwa ya kutoa seti za data chini ya leseni ya NOODL. Hasa, kushirikiana na jamii, kuwasiliana na serikali ya Rwanda na kuanzisha jukumu lao kama msimamizi wa data kutahitaji mchakato mrefu. Ili kuhakikisha upokeaji wa haraka wa seti yetu ya data na modeli na jamii ya watafiti na makampuni ya tafsiri ya mashine ya Rwanda, awali tutazichapisha chini ya leseni ya Creative Commons BY. Kadri mazungumzo yetu na serikali ya Rwanda yanavyoendelea, na tukisubiri ridhaa yao kutumika kama msimamizi wa data, tutabadilisha hadi leseni ya NOODL. Msimamizi wa data anaweza pia kuchagua kuruhusu watumiaji wa Kaskazini ya Dunia kufikia data na modeli kwa uhuru kwa madhumuni ya utafiti yasiyo ya kibiashara. Hatimaye, NOODL inasisitiza kwamba mipango ya kugawana manufaa lazima ifafanuliwe na jamii chanzi (kwa kawaida kupitia msimamizi wa data aliyeteuliwa). Kwa hiyo, sisi kama waundaji wa seti ya data tunajiepusha na kufafanua kwa upande mmoja masharti ya leseni kwa niaba ya jamii.

## 7. Hitimisho

Katika kazi hii, tulianzisha KinyCOMET, kipimo cha tathmini ya kiotomatiki kilichoundwa mahususi kwa tafsiri ya mashine ya Kinyarwanda–Kiingereza. Kwa kuboresha modeli za COMET kwa data mpya iliyokusanywa ya Tathmini ya Moja kwa Moja (DA), tulionyesha kwamba mbinu yetu inapata uwiano imara na hukumu za binadamu na inashinda vipimo vilivyopo, vikiwemo AfriCOMET, BLEU, na chrF.

Zaidi ya modeli yenyewe, tunachangia seti ya data ya ubora wa juu, inayopatikana kwa umma ya tathmini za tafsiri za binadamu kwa Kinyarwanda–Kiingereza. Rasilimali hii inaziba pengo muhimu kwa utafiti wa lugha za Kiafrika na inatoa msingi kwa kazi zaidi ya tathmini na uundaji wa modeli.

## Maelezo

1 https://digitalumuganda.com

2 https://kinlp.org

3 https://awesomity.rw

4 https://artemis.rw

5 https: //github.com/mbaza-nlp

6 https://huggingface.co/datasets/chrismazii/kinycomet_dataset

7 https://huggingface.co/chrismazii/kinycomet_unbabel

8 https://github.com/marek357/annotation-tool-frontend

9 https://wmt-metrics-task.github.io

10 https://github.com/Unbabel/COMET

11 https://creativecommons.org/licenses/by/4.0

## 8. Marejeo

Satanjeev Banerjee and Alon Lavie. 2005. METEOR: An automatic metric for MT evaluation with improved correlation with human judgments. In Proceedings of the ACL Workshop on Intrinsic and Extrinsic Evaluation Measures for Machine Translation and/or Summarization, pages 65–72, Ann Arbor, Michigan. Association for Computational Linguistics.

Ondřej Bojar, Yvette Graham, and Amir Kamran. 2017. Results of the WMT17 metrics shared task. In Proceedings of the Second Conference on Machine Translation, pages 489–513, Copenhagen, Denmark. Association for Computational Linguistics.

Alexis Conneau, Kartikay Khandelwal, Naman Goyal, Vishrav Chaudhary, Guillaume Wenzek,

Francisco Guzmán, Edouard Grave, Myle Ott, Luke Zettlemoyer, and Veselin Stoyanov. 2020. Unsupervised cross-lingual representation learning at scale. In Proceedings of the 58th Annual Meeting of the Association for Computational Linguistics, pages 8440–8451, Online. Association for Computational Linguistics.

Jacob Devlin, Ming-Wei Chang, Kenton Lee, and Kristina Toutanova. 2019. BERT: Pre-training of deep bidirectional transformers for language understanding. In Proceedings of the 2019 Conference of the North American Chapter of the Association for Computational Linguistics: Human Language Technologies, Volume 1 (Long and Short Papers), pages 4171–4186, Minneapolis, Minnesota. Association for Computational Linguistics.

E.L. Epstein and R. Kole. 1998. The Language of African Literature. Africa World Press.

Markus Freitag, Ricardo Rei, Nitika Mathur, Chi-kiu Lo, Craig Stewart, Eleftherios Avramidis, Tom Kocmi, George Foster, Alon Lavie, and André F. T. Martins. 2022. Results of WMT22 metrics shared task: Stop using BLEU – neural metrics are better and more robust. In Proceedings of the Seventh Conference on Machine Translation (WMT), pages 46–68, Abu Dhabi, United Arab Emirates (Hybrid). Association for Computational Linguistics.

Markus Freitag, Ricardo Rei, Nitika Mathur, Chi-kiu Lo, Craig Stewart, George Foster, Alon Lavie, and Ondřej Bojar. 2021. Results of the WMT21 metrics shared task: Evaluating metrics with expert-based human evaluations on TED and news domain. In Proceedings of the Sixth Conference on Machine Translation, pages 733–774, Online. Association for Computational Linguistics.

Yvette Graham, Timothy Baldwin, and Nitika Mathur. 2015. Accurate evaluation of segment-level machine translation metrics. In Proceedings of the 2015 Conference of the North American Chapter of the Association for Computational Linguistics: Human Language Technologies, pages 1183–1191, Denver, Colorado. Association for Computational Linguistics.

Yvette Graham, Timothy Baldwin, Alistair Moffat, and Justin Zobel. 2013. Continuous measurement scales in human evaluation of machine translation. In Proceedings of the 7th Linguistic Annotation Workshop and Interoperability with Discourse, pages 33–41, Sofia, Bulgaria. Association for Computational Linguistics.

Michael Hanna and Ondřej Bojar. 2021. A fine-grained analysis of BERTScore. In Proceedings of the Sixth Conference on Machine Translation, pages 507–517, Online. Association for Computational Linguistics.

Bernd Heine and Derek Nurse. 2000. African Languages: An Introduction. Cambridge University Press, Cambridge.

Xu Huang, Zhirui Zhang, Xiang Geng, Yichao Du, Jiajun Chen, and Shujian Huang. 2024. Lost in the source language: How large language models evaluate the quality of machine translation. In Findings of the Association for Computational Linguistics: ACL 2024, pages 3546–3562, Bangkok, Thailand. Association for Computational Linguistics.

M. G. Kendall. 1938. A new measure of rank correlation. Biometrika, 30(1/2):81–93.

Senyu Li, Jiayi Wang, Felermino D. M. A. Ali, Colin Cherry, Daniel Deutsch, Eleftheria Briakou, Rui Sousa-Silva, Henrique Lopes Cardoso, Pontus Stenetorp, and David Ifeoluwa Adelani. 2025. SSA-COMET: Do LLMs Outperform Learned Metrics in Evaluating MT for Under-Resourced African Languages?

Yinhan Liu, Myle Ott, Naman Goyal, Jingfei Du, Mandar Joshi, Danqi Chen, Omer Levy, Mike Lewis, Luke Zettlemoyer, and Veselin Stoyanov. 2019. RoBERTa: A robustly optimized BERT pretraining approach.

Qingsong Ma, Ondřej Bojar, and Yvette Graham. 2018. Results of the WMT18 metrics shared task: Both characters and embeddings achieve good performance. In Proceedings of the Third Conference on Machine Translation: Shared Task Papers, pages 671–688, Belgium, Brussels. Association for Computational Linguistics.

Qingsong Ma, Johnny Wei, Ondřej Bojar, and Yvette Graham. 2019. Results of the WMT19 metrics shared task: Segment-level and strong MT systems pose big challenges. In Proceedings of the Fourth Conference on Machine Translation (Volume 2: Shared Task Papers, Day 1), pages 62–90, Florence, Italy. Association for Computational Linguistics.

Nitika Mathur, Johnny Wei, Markus Freitag, Qingsong Ma, and Ondřej Bojar. 2020. Results of the WMT20 metrics shared task. In Proceedings of the Fifth Conference on Machine Translation, pages 688–725, Online. Association for Computational Linguistics.

NLLB Team. 2024. Scaling neural machine translation to 200 languages. Nature, 630:pages841–846.

Patrick Nyongabo. 2017. Kinyarwanda-English Translator. A Statistical Machine Learning Approach. Bachelor's thesis, Hendrix University, 1600 Washington Ave, Conway, AR 72032, United States.

Antoine Nzeyimana. 2024. Low-resource neural machine translation with morphological modeling. ArXiv:2404.02392 [cs].

Chijioke I Okorie and Melissa Omino. 2025. Addressing inequitable openness in licences for sharing african data and datasets through the nwulite obodo open data licence. Law, Technology and Humans.

Kishore Papineni, Salim Roukos, Todd Ward, and Wei-Jing Zhu. 2002. BLEU: a method for automatic evaluation of machine translation. In Proceedings of the 40th Annual Meeting of the Association for Computational Linguistics, pages 311–318, Philadelphia, Pennsylvania, USA. Association for Computational Linguistics.

Maja Popović. 2015. chrF: character n-gram F-score for automatic MT evaluation. In Proceedings of the Tenth Workshop on Statistical Machine Translation, pages 392–395, Lisbon, Portugal. Association for Computational Linguistics.

Jenalea Rajab, Anuoluwapo Aremu, Everlyn Asiko Chimoto, Dale Dunbar, Graham Morrissey, Fadel Thior, Luandrie Potgieter, Jessica Ojo, Atnafu Lambebo Tonja, Wilhelmina NdapewaOnyothi Nekoto, Pelonomi Moiloa, Jade Abbott, Vukosi Marivate, and Benjamin Rosman. 2025. The esethu framework: Reimagining sustainable dataset governance and curation for low-resource languages. In Proceedings of the 63rd Annual Meeting of the Association for Computational Linguistics (Volume 1: Long Papers), pages 30763–30776, Vienna, Austria. Association for Computational Linguistics.

Ricardo Rei, José G. C. de Souza, Duarte Alves, Chrysoula Zerva, Ana C Farinha, Taisiya Glushkova, Alon Lavie, Luisa Coheur, and André F. T. Martins. 2022. COMET-22: Unbabel-IST 2022 submission for the metrics shared task. In Proceedings of the Seventh Conference on Machine Translation (WMT), pages 578–585, Abu Dhabi, United Arab Emirates (Hybrid). Association for Computational Linguistics.

Ricardo Rei, Craig Stewart, Ana C Farinha, and Alon Lavie. 2020. COMET: A neural framework for MT evaluation. In Proceedings of the 2020 Conference on Empirical Methods in Natural Language Processing (EMNLP), pages 2685–2702, Online. Association for Computational Linguistics.

C. Spearman. 1904. The Proof and Measurement of Association Between two Things. American Journal of Psychology, 15:88–103.

Jiayi Wang, David Ifeoluwa Adelani, Sweta Agrawal, Marek Masiak, Ricardo Rei, Eleftheria Briakou, Marine Carpuat, Xuanli He, Sofia Bourhim, Andiswa Bukula, Muhidin Mohamed, Temitayo Olatoye, Tosin Adewumi, Hamam Mokayed, Christine Mwase, Wangui Kimotho, Foutse Yuehgoh, Anuoluwapo Aremu, Jessica Ojo, Shamsuddeen Hassan Muhammad, Salomey Osei, Abdul-Hakeem Omotayo, Chiamaka Chukwuneke, Perez Ogayo, Oumaima Hourrane, Salma El Anigri, Lolwethu Ndolela, Thabiso Mangwana, Shafie Abdi Mohamed, Hassan Ayinde, Oluwabusayo Olufunke Awoyomi, Lama Alkhaled, Sana Al-azzawi, Naome A. Etori, Millicent Ochieng, Clemencia Siro, Njoroge Kiragu, Eric Muchiri, Wangari Kimotho, Lyse Naomi Wamba Momo, Daud Abolade, Simbiat Ajao, Iyanuoluwa Shode, Ricky Macharm, Ruqayya Nasir Iro, Saheed S. Abdullahi, Stephen E. Moore, Bernard Opoku, Zainab Akinjobi, Abeeb Afolabi, Nnaemeka Obiefuna, Onyekachi Raphael Ogbu, Sam Ochieng' , Verrah Akinyi Otiende, Chinedu Emmanuel Mbonu, Sakayo Toadoum Sari, Yao Lu, and Pontus Stenetorp. 2024. AfriMTE and AfriCOMET: Enhancing COMET to embrace under-resourced African languages. In Proceedings of the 2024 Conference of the North American Chapter of the Association for Computational Linguistics: Human Language Technologies (Volume 1: Long Papers), pages 5997–6023, Mexico City, Mexico. Association for Computational Linguistics.

Tianyi Zhang, Varsha Kishore, Felix Wu, Kilian Q. Weinberger, and Yoav Artzi. 2020. BERTScore: Evaluating text generation with BERT. In International Conference on Learning Representations.

## 9. Marejeo ya Rasilimali za Lugha
