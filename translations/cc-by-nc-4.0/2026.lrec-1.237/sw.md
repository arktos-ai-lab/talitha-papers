> Machine translation (sw) of "Sentiment Analysis and Language Models for Kwanyama" by Ndapa Nakashole, https://aclanthology.org/2026.lrec-1.237/, licensed Creative Commons Attribution-NonCommercial 4.0 International (https://creativecommons.org/licenses/by-nc/4.0/). Translation by Ernst van Gassen (Arktos AI Lab), made with open models (fix-deepseek-v4-pro, glossary, madlad-7b, opus-mt, qwen3.6-27b, rescue-deepseek-v4-pro, rescue-deepseek-v4-pro-bank); checked against the original by automated review, and sentences with errors were replaced by another open-model translation; not reviewed by a human; changes were made.

## Uchambuzi wa Hisia na Modeli za Lugha kwa Kikwanyama

Ndapa Nakashole

**Taasisi**  
Ndapa Nakashole1,2  
1University of California, San Diego  
2Okalai AI  


## Muhtasari

Kikwanyama kinahusiana na Kiswahili, Kizulu, na lugha nyingine zaidi ya 300 katika familia ya Kibantu. Hata hivyo, tofauti na jamaa zake zinazojulikana zaidi, inabakia karibu kutokuwepo kabisa katika Uchakataji wa Lugha Asilia (NLP) wa kisasa. Tunaleta Kikwanyama katika enzi ya LLM ya NLP kupitia michango miwili muhimu. Kwanza, tunatanguliza OKASENTIMENT, seti ya data ya kwanza yenye lebo za hisia kwa Kikwanyama. Tofauti na korasi za awali za hisia za Kiafrika ambazo hutegemea hasa mitandao ya kijamii, OKASENTIMENT imejikita katika kikoa cha nje ya mtandao, chenye umuhimu wa kitamaduni: mapitio ya mahusiano ya kazi za ndani. Seti ya data imefafanuliwa na zaidi ya wazungumzaji asilia 40, chini ya usimamizi wa kitaalamu, kwa udhibiti makini wa ubora. Pili, tunawasilisha OKALM, modeli za kwanza za lugha kwa Kikwanyama (vigezo vya 1B, 3B, na 8B), zilizopatikana kwa kuendelea kufunza awali checkpoints za LLaMA-3 kwenye korasi iliyoratibiwa ya Kikwanyama. Kwa pamoja, OKASENTIMENT na OKALM zinaleta lugha iliyoachwa nyuma katika mandhari ya NLP ya kisasa, zikitoa kigezo chake cha kwanza na modeli za lugha.

## Maneno Muhimu

uchambuzi wa hisia wa rasilimali chache, rasilimali za lugha, NLP ya Kiafrika, Kikwanyama, lugha za Kibantu, modeli za lugha

## 1. Utangulizi

Katika utafiti wao wa lugha 2,485 ambapo wanatathmini ujumuishaji wa rasilimali katika NLP, Joshi et al. (2020) waligundua kuwa zaidi ya 88% (2,191) zilikuwa "Zimeachwa Nyuma": zikikabiliwa na uhaba wa data iliyowekwa lebo na isiyowekwa lebo. Waandishi walihitimisha kuwa ingekuwa "juhudi kubwa, pengine isiyowezekana kuziinua katika nafasi ya kidijitali." Hata hivyo, kwa matumaini ya mipango kama vile No Language Left Behind (NLLB) (Goyal et al., 2022), tunachukua hatua madhubuti kuelekea lengo hilo kwa kuleta Kikwanyama katika NLP ya kisasa.

Kikwanyama ni lugha ya Kibantu inayohusiana na Kiswahili, Kizulu, na Kilingala (Maho, 1999; Guthrie, 1967, 1935). Ni lugha ya kabila kubwa zaidi nchini Namibia (Sensa, 2023), ikiwa na jamii kubwa ya wazungumzaji kusini mwa Angola (Kielelezo 1), inayojumlisha takriban watu milioni 1.5. Licha ya msingi huu mkubwa wa wazungumzaji, Kikwanyama hakina hata miundombinu ya msingi kabisa ya NLP—hakuna upachikaji uliofunzwa awali (Mikolov et al., 2013; Grave et al., 2018), hakuna modeli za lugha za kimuktadha (Vaswani et al., 2017; Peters et al., 2018; Devlin et al., 2019), na hakuna uwakilishi katika vigezo vya LLM ya lugha nyingi (Conneau et al., 2020; Xue et al., 2021; Muennighoff et al., 2022). Kwa ufupi, hakuna korasi zilizowekwa lebo au zisizowekwa lebo zinazopatikana kwa matumizi ya kikompyuta.

Tunachukua hatua za kwanza kuelekea kuziba pengo hili kupitia rasilimali mbili mpya. Kwanza, tunatanguliza OKASENTIMENT, seti ya data ya kwanza ya uchambuzi wa hisia katika Kikwanyama, iliyojikita katika kikoa cha mahusiano ya kazi za nyumbani. Ingawa hisia ni miongoni mwa kazi zilizosomwa sana katika NLP, seti za data zilizopo, ziwe kwa Kiingereza au lugha za Afrika, kwa kawaida hushughulikia mapitio ya sinema, mikahawa, au bidhaa za ununuzi mtandaoni. Kinyume chake, OKASENTIMENT inaakisi muktadha muhimu kijamii na wenye misingi ya kitamaduni: hukumu za kila siku za uaminifu, kutegemeka, na usawa katika mahusiano ya ajira vijijini, kama vile kati ya familia na wafanyakazi wa nyumbani (k.m., wasimamizi wa nyumba, wachungaji wa mbuzi). Mwelekeo huu unatofautiana na korasi za awali za hisia za Afrika, ambazo hutegemea hasa data ya mitandao ya kijamii, hasa Twitter (sasa X.COM) (El Abdouli et al., 2017; Moudjari et al., 2020; Yimam et al., 2020; Martin et al., 2021; Muhammad et al., 2022, 2023).

p01-01.png

Kielelezo 1: Usambazaji wa kijiografia wa wazungumzaji wa Kikwanyama kaskazini mwa Namibia na kusini mwa Angola. Ramani pia inaangazia Kindonga, lahaja inayohusiana kwa karibu inayotumiwa mara kwa mara katika mchanganyiko wa msimbo na inayoakisiwa katika sehemu za seti ya data ya OKASENTIMENT.

Pili, tunatengeneza OKALM, modeli za kwanza za lugha huria kwa Kikwanyama, zenye vigezo vya 1B, 3B, na 8B. Modeli hizi zinapatikana kupitia mafunzo ya awali yanayoendelea ya familia ya LLaMA-3 (Dubey et al., 2024) kwenye korasi iliyoratibiwa ya Kikwanyama.

Kiambishi cha udogo oka- katika majina ya rasilimali zetu ni kiambishi cha udogo katika Kikwanyama, kilichochaguliwa ili kuonyesha kiwango kidogo cha michango hii ya awali na hatua ya awali ya miundombinu ya kidijitali kwa ajili ya lugha hiyo.

## Michango.

Kazi yetu inatoa michango ifuatayo:

1. OKALM: modeli za kwanza za lugha zilizo wazi kwa Kikwanyama (vigezo 1B, 3B, na 8B; tazama §2), zilizotolewa hadharani ili kusaidia utafiti na maendeleo endelevu katika lugha hii isiyowakilishwa vya kutosha.

2. OKASENTIMENT: seti ya kwanza ya data ya hisia kwa Kikwanyama, inayolenga kazi za ndani, iliyofafanuliwa na zaidi ya wazungumzaji asilia 40 chini ya usimamizi wa kitaalamu, ikithibitishwa kupitia i) uchanganuzi wa perplexity, ii) takwimu za msamiati, na iii) tathmini ya kitaalamu (§3, §4).

3. Kigezo cha modeli 14: kinachojumuisha mifumo ya wazi na ya umiliki, iliyotathminiwa kwenye OKASENTIMENT, ikionyesha changamoto za uainishaji wa hisia katika lugha zenye rasilimali chache na ahadi ya urekebishaji unaolengwa (§5).

Rasilimali katika kazi hii zimetolewa kwa uwazi katika https://github.com/okalai-ai/okaResource.

## 2. Modeli za Lugha kwa Kikwanyama

Modeli za lugha ndizo msingi wa karibu kila uwezo wa kisasa wa NLP, kuanzia kukokotoa perplexity hadi kuzalisha maandishi na uboreshaji wa viainishaji vya kazi za baadaye kwenye uwakilishi uliowekwa muktadha. Ili kuwezesha uwezo huu kwa Kikwanyama, tunatengeneza OKALM, modeli za kwanza za lugha zilizo wazi kwa lugha hiyo.

Tunaendelea na mafunzo ya awali kutoka checkpoints za LLaMA-3 (Dubey et al., 2024) ili kuzalisha modeli tatu za lugha za Kikwanyama zenye uzani wazi (1B, 3B, 8B), zilizofunzwa kwenye korasi ya vipashio msingi 6.58M inayotokana hasa na maandishi ya kidini na ya serikali. Mafunzo yetu yanafuata utaratibu wa kipindi kimoja, kwa kufuata maarifa kutoka sheria za upanuzi (Kaplan et al., 2020; Hoffmann et al., 2022). Kwa kuvutia, sheria za upanuzi kwa data inayorudiwa (Muennighoff et al., 2023) hazikufanya kazi katika mazingira yetu: mafunzo zaidi ya kipindi kimoja yalisababisha ufaafu kupita kiasi, pengine kutokana na ukubwa mdogo wa korasi.

Tunaboresha hasara ya kawaida ya uundaji lugha wa kujirudia: L<sub>next</sub> = - log p(t<sub>i+1</sub> | t<sub>1</sub>, t<sub>2</sub>, . . . , t<sub>i</sub>) ambapo t<sub>i</sub> inawakilisha kipashio msingi cha i-th katika mfuatano wa pembejeo.

## Korasi ya Uundaji Lugha.

Korasi yetu ya uundaji lugha inajumuisha vipashio msingi milioni 6.58. Kama ilivyo kwa lugha nyingi zenye rasilimali chache, maandiko ya kidini yanafanyiza sehemu kubwa ya data. Sehemu kubwa ya data yetu ilikusanywa kutoka jw.org, tovuti inayopatikana kwa umma inayodumishwa na jumuiya ya kidini. Chanzo hiki pia kimeweka msingi wa korasi za awali za lugha nyingi kama vile JW300 (Agić and Vulić, 2019), na kwa sehemu, GloT-500 (Imani et al., 2023). Ingawa ni za kidini waziwazi, maandiko hayo yanahusu mada mbalimbali, ikiwa ni pamoja na familia, jamii, afya, na maisha ya kila siku, na hivyo kutoa sampuli ya lugha yenye utofauti wa kimsamiati na kimaudhui.

Makala hizo hasa ni tafsiri kutoka chanzo cha Kiingereza. Kwa upande wetu, zaidi ya 70% ya data inatoka katika kikoa hiki, huku salio likijumuisha nyaraka za serikali (k.m., maandiko ya kisheria kama vile katiba) na kiasi kidogo cha maudhui ya habari.

Ili kuhakikisha ubora wa data, tulitumia hatua za uchakataji wa awali zilizopatana na mbinu bora za kufunza LLM (Soldaini et al., 2024). Hizi zilijumuisha uchujaji wa lugha ili kuondoa maudhui yasiyo ya Kikwanyama, urekebishaji wa usimbaji na kutojumuisha maandiko yenye ubora duni au yenye kelele.

Kwa uchujaji wa lugha, tulifanya ubaguzi kwa baadhi ya maudhui ya Kiingereza ambapo yalitoa thamani ya kiisimu. Kwa mfano, tulihifadhi nyaraka za serikali sambamba katika Kiingereza na Kikwanyama. Tunadhania kuwa maudhui haya ya Kiingereza yaliyoratibiwa yanaweza kusaidia upatanishi kati ya lugha na kuwezesha uhamishaji wa maarifa ya semantiki kwenda Kikwanyama.

Tunatumia kigawanyaji tokeni chaguomsingi cha LLaMA-3; hata hivyo, vigawanyaji tokeni vya sehemu ndogo za maneno vilivyofunzwa kwenye data ya lugha nyingi mara nyingi hugawanya lugha zenye rasilimali chache kwa njia isiyo na uwiano, na kusababisha viwango vya juu vya ugawaji tokeni na ubora duni wa uwakilishaji (Ahia et al., 2023; Zhang et al., 2022; Rust et al., 2021; Muller et al., 2021). Kazi ya baadaye inaweza kuchunguza ugawaji tokeni maalum kwa Kikwanyama.

## Mpangilio wa Mafunzo.

Mafunzo yalifanywa kwa kutumia ushabaha mchanganyiko (fp16) kwenye GPU 4×A40 kwa kiwango cha juu cha kujifunza cha 1e-5, kwa kutumia ratiba ya kiwango cha kujifunza cha cosine na hatua 2500 za kupasha joto. Tuliona muunganiko thabiti katika ukubwa wote wa modeli, kama inavyoonyeshwa kwenye Kielelezo 2. Kwa mafunzo na majaribio yote, tulitumia maktaba ya HuggingFace Transformers (Wolf et al., 2020), ikiruhusu uzalishwaji tena na usambazaji rahisi wa modeli zetu.

## Uzalishaji wa Kaboni.

Licha ya udogo wa seti yetu ya data, kufunza modeli za lugha bado kunasababisha gharama za kimazingira. Hivyo, kwa kuzingatia kanuni zinazojitokeza kuhusu uwazi, tunaripoti masaa ya GPU na makadirio ya uzalishaji wa CO<sub>2</sub> katika Jedwali la 1. Tulitumia kiwango cha kaboni cha 0.2 kgCO<sub>2</sub>e/kWh, kinachowakilisha uzalishaji wa gridi ya umeme ya eneo la seva.

p03-01.png

Kielelezo cha 2: Mikondo ya hasara ya mafunzo kwa modeli tatu za OKALM. Ukubwa wote unaonyesha muunganiko thabiti licha ya data ya mafunzo chache.

p03-02.png

Jedwali 1: Makadirio ya uzalishaji wa kaboni kutoka kwenye mafunzo ya modeli za OKALM.

## 3. Seti ya Data ya OKASENTIMENT

Sasa tunaelekea katika uundaji wa OKASENTIMENT, seti ya data ya kwanza yenye lebo za hisia katika Kikwanyama. Uchambuzi wa hisia kama kazi ya NLP umekomaa kiufundi na una mwangwi wa kijamii. Kuanzia mapitio ya bidhaa hadi hotuba za kisiasa, inasaidia mashine kuelewa si tu kilichosemwa, bali jinsi kilivyohisiwa (Turney, 2002; Pang et al., 2002; Maas et al., 2011; Socher et al., 2013; Liu, 2015; Barbieri et al., 2020; Muhammad et al., 2023).

Katika muktadha wa Kikwanyama, uchambuzi wa hisia unaweza kusaidia kufichua uaminifu, sifa, na uzoefu katika mahusiano ya kazi za nyumbani. Wafanyakazi wa nyumbani kama vile wachungaji wa mbuzi, walezi wa watoto, na watunza nyumba mara nyingi huishi katika nyumba za waajiri wao. Mahusiano haya yanaweza kwenda vizuri au vibaya. Hata hivyo hakuna mifumo rasmi ya uwajibikaji au kushiriki sifa. Uajiri bado unategemea mdomo-kwa-mdomo au matangazo ya redio ya papo kwa papo. Kukosekana kwa mifumo iliyopangwa ya maoni kunaweza kusababisha kukosa fursa, au mbaya zaidi, unyonyaji. Kazi yetu inaweza kusaidia zana za baadaye za maoni, uajiri, au kujenga uaminifu katika mitandao ya kazi za nyumbani.

Kwa lengo hilo, tunatanguliza OKASENTIMENT, seti ya data ya kwanza yenye lebo za hisia katika Kikwanyama. Tofauti na rasilimali za awali za hisia za Kiafrika zinazolenga mitandao ya kijamii, OKASENTIMENT imejikita katika kikoa cha nje ya mtandao, cha ulimwengu halisi: mapitio ya mahusiano ya kazi za nyumbani.

## 3.1. Muundo wa Mchakato wa Ukaguzi

Tuliajiri washiriki wanafunzi kutoka vyuo vikuu viwili vikubwa zaidi vya umma nchini Namibia, tukitumia ufasaha wao wa lugha mbili na uhusiano wao wa kijamii. Majaribio ya awali ya kukusanya mapitio ya wazi yalisababisha utofauti mdogo wa msamiati na upendeleo mkubwa kuelekea hisia chanya. Ili kupunguza hili, tulianza upya na kupitisha mkakati wa ufafanuzi wa kuchochea, ukihamasishwa na kazi za NLP zinazotumia ingizo lililoundwa ili kutoa data tofauti zaidi, kama vile HotpotQA (Yang et al., 2018). Kuwapa washiriki lebo ya hisia, mwelekeo wa hisia, na kipengele—sawa na uchambuzi wa hisia unaozingatia kipengele (Pontiki et al., 2014), lakini ukiwa umejikita katika muktadha wa kijamii na kiuchumi wa kazi za ndani—kulichochea utungaji wa mapitio mahususi zaidi na ya kweli.

Zaidi ya hayo, washiriki pia waliongozwa kumpa jina na kijiji mtu anayepitiwa. Ingawa hatukuwaomba waziwazi watumie uzoefu wao binafsi, wengi yaelekea walikuwa na ujuzi wa mahusiano ya kazi za nyumbani.

## Mfuatano wa Ufafanuzi.

Kwa ujumla, mchakato wa ufafanuzi ulihusisha yafuatayo:

## Uchunguzi wa Washiriki.

Wanafunzi 65 wa chuo kikuu walikamilisha mtihani mfupi wa kutathmini umahiri wa uandishi wa Kikwanyama. Washiriki 46 walifaulu uchunguzi uliofanywa na mratibu anayefahamu Kikwanyama kwa ufasaha, na wakaidhinishwa kushiriki kikamilifu.

## Udhibiti wa ubora.

Mapitio yote yaliyowasilishwa yalikaguliwa kwa mikono na mratibu. Mapitio ya mshiriki mmoja tu yaliondolewa kwa sababu ya ubora duni uliokuwa na maneno machache tu kwa kila pitio. Ingawa washiriki waliagizwa waziwazi kutumia Kikwanyama sanifu, wengine walitumia lahaja ya Kindonga, ambayo inahusiana kwa karibu na inaeleweka kwa pande zote mbili na Kikwanyama. Badala ya kuondoa mapitio haya, tuliyahifadhi ili kuakisi tofauti za asili za lahaja na mazoea ya kubadilishana kodhi yaliyoenea katika eneo hilo.

## Kulipwa.

Ukusanyaji wa data ulifanyika kwa kipindi cha mwezi mmoja. Wachangiaji wote walifidiwa kwa haki, na gharama ya jumla ilikuwa takriban USD 2,500.

## 3.2. Takwimu za Seti ya Data

Seti ya data ya mwisho ya OKASENTIMENT ina: mapitio 1,127 yenye jumla ya vipashio msingi 19,927, yenye urefu wa wastani wa mapitio wa maneno 18 na upeo wa 80 (Kielelezo 3a).

Takwimu za kina zinaonyeshwa katika Jedwali 2. Vipengele 11 vilivyofafanuliwa ni:

uadilifu, adabu, usafi, utunzaji wa watoto, upishi, ushikaji wa wakati, heshima, malipo kwa wakati, mawasiliano, uaminifu, na pendekezo la jumla.

Licha ya juhudi zetu za kusawazisha, kuelemea kidogo kunabaki kutokana na kuanza vibaya kwa awali na kusimamishwa mapema kwa ukusanyaji wa data kutokana na vikwazo vya bajeti. Hata hivyo, usambazaji wa lebo unakaribia kusawazishwa, ikiruhusu uchambuzi wenye maana na mafunzo bora ya modeli.

p04-01.png

Jedwali 2: Takwimu za seti ya data ya OKASENTIMENT.

p04-02.png

Kielelezo 3: (a): urefu wa mapitio kwa maneno. (b): Bi-gramu 20 zinazojitokeza mara nyingi zaidi katika seti ya data.

## 4. Ubora wa Lugha ya Mapitio

Kabla ya kutathmini utendaji wa modeli kwenye OKASENTIMENT, tunatathmini ubora wa lugha yenyewe: je, ni ya asili, inatiririka, na inatambulika kwa wazungumzaji asilia? Seti nyingi za data zenye rasilimali chache zinakabiliwa na matatizo ya ubora wa data, kuthibitisha uhalali wa kilugha ni muhimu ili kuhakikisha kwamba modeli zilizofunzwa kwenye data zitaweza kutumika kwa matukio ya matumizi ya ulimwengu halisi.

## 4.1. Alama za Perplexity

Perplexity ni kipimo sanifu cha kukadiria jinsi modeli ya lugha inavyotabiri sampuli ya maandishi, huku thamani ndogo zikionyesha ufasaha zaidi na utabirikaji wa mfuatano. Tunakokotoa perplexity kwa kutumia LLaMA-3 8B, BLOOMZ (bloomz-7b1) (Muennighoff et al., 2022), LLM ya lugha nyingi iliyofunzwa kwenye lugha 46—ikijumuisha lugha za Afrika zinazohusiana na Kikwanyama, kama vile Kiswahili—na vibadala vyetu vitatu vya OKALM (1B, 3B, 8B).

Tunatathmini perplexity kwenye vikoa vinne: 1) Riwaya ya Kikwanyama (tamthiliya) 2) Makala ya Habari (uandishi wa habari usio wa kubuni) 3) Biblia (maandishi ya kidini yaliyotafsiriwa) 4) Mapitio ya OKASENTIMENT (seti yetu ya data). Vikoa vitatu vya kwanza vimejumuishwa ili kutoa msingi wa kulinganisha, kwani vina maandishi ya ubora wa juu katika Kikwanyama. Makala za habari zinatoka kwenye gazeti la habari la mahali hapo lililochapishwa baada ya tarehe ya mwisho ya data ya mafunzo. Biblia ina uwezekano kuwa sehemu ya korasi ya mafunzo ya awali kwa LLM nyingi, ikiwemo LLaMA-3 na BLOOMZ.

p04-03.png

Kielelezo 4: Perplexity (chini ni bora) ya modeli mbalimbali za lugha katika vikoa vinne vya Kikwanyama. Modeli za OKALM mara kwa mara zinafanya vizuri zaidi ya misingi ya LLaMA-3 isiyoboreshwa.

Kama inavyoonyeshwa kwenye Kielelezo 4, modeli za OKALM zinafanya vizuri zaidi kwa kiasi kikubwa kuliko msingi wa LLaMA-3 isiyoboreshwa katika vikoa vyote. Ingawa OKALM-8B inafikia perplexity ya chini kabisa kwa jumla, hata modeli ndogo zaidi (OKALM-1B) inatoa mafanikio makubwa juu ya modeli za msingi. Biblia inaonyesha perplexity ya chini kabisa ya msingi hata kwenye LLaMA-3 zisizoboreshwa, labda kutokana na uwepo wake katika korasi ya mafunzo ya awali ya LLM nyingi. BLOOMZ, licha ya mafunzo yake ya lugha nyingi, ilitoa alama za perplexity zinazozidi 300 katika vikoa vyote isipokuwa Biblia. Hii inawezekana ni kutokana na ukweli kwamba, ingawa lugha za Kibantu zina asili moja, maumbo yao ya kisasa yametofautiana katika msamiati na muundo (Maho, 1999). Ili kurahisisha usomaji wa mchoro, nambari za BLOOMZ zimeachwa nje ya Mchoro 4.

Kwa ujumla, upunguzaji wa perplexity katika seti yetu ya data unapendekeza kuwa mapitio ni fasaha na ya asili, na kwamba modeli za OKALM zinanasa kwa ufanisi lugha ya Kikwanyama.

## 4.2. Muundo wa Msamiati

Kama kipimo kingine cha uchambuzi wetu wa ubora wa lugha, tunalinganisha muundo wa msamiati wa maoni ya OKASENTIMENT na ule wa korasi tatu za marejeleo zilizotajwa hapo juu. Tunakokotoa usambazaji wa mzunguko wa unigramu kwa kila seti ya data na kuonyesha kwa taswira matokeo katika Picha 5, inayoonyesha histografia za mzunguko wa kipashio msingi katika seti zote nne za data. Usambazaji huo unafanana kwa upana, kukiwa na matumizi ya mara kwa mara ya maneno ya kawaida ya utendaji ya Kikwanyama kama vile kwa (was), na (have), na li (be). Katika seti zote nne za data, vipashio msingi 10 vya juu zaidi kwa mzunguko vinachangia 24-28% ya seti ya data, huku vipashio msingi vilivyobaki vikiangukia katika kategoria ya "OTHER".

Kuelemea halisi kwa masafa, kama katika korasi za marejeleo, ni kiashiria kingine kwamba lugha katika OKASENTIMENT inawakilisha matumizi ya asili ya Kikwanyama.

p05-01.png

Kielelezo 5: Usambazaji wa unigramu katika korasi nne za Kikwanyama. Kila mwambaa unaonyesha marudio ya asilimia ya kila moja ya vipashio msingi 10 vya juu, huku vipashio msingi vilivyobaki vikiwekwa katika kundi kama "OTHER." Usambazaji wote unaonyesha utawala wa kawaida wa maneno ya kazi na mikenyeuko ya marudio inayofanana, ikisaidia uasilia wa kiisimu wa mapitio ya OKASENTIMENT.

p05-02.png

Jedwali 3: Sampuli za mapitio zilizochaguliwa kuwa za ubora wa juu na mtaalamu binadamu kutoka seti ya data ya OKASENTIMENT, pamoja na lebo zao za hisia, lengo, na kipengele.

## 4.3. Tathmini ya Mtaalamu Binadamu

Ili kukamilisha tathmini zetu za kiotomatiki za ubora wa lugha, tulimshirikisha mwanaisimu wa Kikwanyama, mwandishi wa sarufi ya lugha hiyo, kutathmini seti ya majaribio ya OKASENTIMENT (§3).

Mtaalamu aliulizwa kuweka lebo za hisia kwenye mapitio yote 300 ya majaribio, na kutoa maoni ya ubora juu ya ufasaha na uelezaji wa lugha iliyotumika katika mapitio. Walifikia upatanifu wa 90.33% na lebo za dhahabu, ikionyesha kwamba kazi hiyo inawezekana kwa wazungumzaji asilia wenye ufasaha. Miongoni mwa kutokubaliana 29, 22 zilikuwa kesi ambapo mapitio yasiyoegemea upande wowote yaliainishwa vibaya kama chanya au hasi. Baada ya kukaguliwa, hali hizi mara nyingi zilitokana na ugumu wa kuandika mapitio yasiyoegemea upande wowote kikweli.

Zaidi ya uwekaji lebo, mtaalamu alisifu ubora wa jumla wa mapitio. Walitilia mkazo matumizi ya nahau na methali zenye hekima iliyojikita katika eneo husika, na katika kisa kimoja, rejeleo la kibiblia lilitumika. Kwa jumla, mapitio 38 yalitiliwa alama na mtaalamu kuwa mashuhuri kwa lugha au kijamii. Sampuli za mapitio zilizoangaziwa na mtaalamu zimeonyeshwa katika Jedwali 3.

Ili kutathmini zaidi uthabiti wa uwekaji lebo, mfafanuzi wa pili wa binadamu aliweka lebo kwa kujitegemea kwenye kikundi kidogo cha mapitio. Upatanifu kati ya wafafanuzi, uliopimwa kwa Cohen's κ, ulikuwa 0.73, ukionyesha upatanifu mkubwa (Cohen, 1960), kuonyesha kwamba lebo za hisia ni za kutegemewa na thabiti miongoni mwa wafafanuzi tofauti.

## 4.4. Muhtasari wa Ubora wa Lugha

Kwa pamoja, perplexity ya chini, usambazaji halisi wa msamiati, na uthibitisho wa wataalamu vinathibitisha kuwa mapitio ya OKASENTIMENT yanawakilisha Kikwanyama asilia na cha kisasa.

## 5. Utafiti wa Kimajaribio na Uchambuzi

Je, modeli za kisasa za NLP zinafanyaje kazi kwenye uchambuzi wa hisia katika Kikwanyama? Tunatathmini seti mbalimbali za modeli kwenye OKASENTIMENT, zikijumuisha modeli za ujifunzaji zilizosimamiwa za kiwango kidogo, Transformer za lugha nyingi zilizofunzwa awali zenye kisimbaji pekee, LLM za umiliki, na msingi rahisi wa vipengele bainifu, vilivyofupishwa katika Jedwali 4, kama ifuatavyo:

1. Uboreshaji Unaosimamiwa: Tunaboresha modeli saba za Transformer kwa kutumia sehemu ya mafunzo ya OKASENTIMENT. Hizi zinajumuisha: Vibadala vyetu vitatu vya OKALM vilivyoundwa maalum (1B, 3B, 8B); na Transformer nne za lugha nyingi zenye kisimbaji pekee: AfroXLM-R (Alabi et al., 2022), AfriBERTa (Ogueji et al., 2021), XLM-R Large (Conneau et al., 2020), na mBERT (Devlin et al., 2019), zote zinazotumika sana katika vigezo vya NLP vya Kiafrika.

p06-01.png

Jedwali 4: Modeli zilizotathminiwa kwenye OKASENTIMENT. LLM zilizodokezwa zilifikiwa kupitia API za kulipia.

2. LLM Zilizodokezwa: Modeli za lugha za kibiashara, zinazopatikana kupitia API (za kulipia) zimedaiwa sana kuwa na uwezo wa lugha nyingi (Ahuja et al., 2023; Kasai et al., 2023; Lai et al., 2023). ChatGPT, kwa mfano, inasemekana inashughulikia zaidi ya lugha 90 (Ahuja et al., 2023). Kwa hivyo tunatathmini LLM sita za kibiashara: Gemini 2.0 (Anil et al., 2023), Claude 3 (Anthropic, 2025), DeepSeek-V3 (DeepSeek-AI, 2024), GPT-4o (OpenAI, 2023), GPT-3.5 (Brown et al., 2020), na Mistral-Large (Mistral-AI, 2024). Tulidokeza katika mazingira ya zero-shot, kwani majaribio ya awali kwa mifano ya 3-shot na 5-shot kwa kutumia makundi ya hisia yaliyosawazishwa hayakuleta maboresho yanayopimika, kwa hivyo tunazingatia tathmini ya zero-shot.

3. Msingi Bainifu: Kama kigezo kisicho cha nyuro, na kwa ajili ya ufasirikaji, tunajumuisha kiainishaji cha urejeshi wa logistiki (Cox, 1958) kilichofunzwa kwenye vipengele vya TF-IDF juu ya n-gramu za maneno (n=1–3). Huu ni msingi wa kawaida katika tafiti za awali za uainishaji wa hisia.

## 5.1. Matokeo Makuu ya Uainishaji wa Hisia

Kielelezo cha 6 kinawasilisha usahihi wa jumla wa uainishaji wa hisia katika modeli zote kwenye seti ya majaribio iliyotengwa. Tunatoa uchunguzi muhimu ufuatao:

## Modeli zilizosimamiwa hufanya vizuri zaidi kuliko LLM zilizodokezwa.

Modeli za Transformer zilizoboreshwa zinafanya kazi bora kwa kiasi kikubwa kuliko LLM za umiliki zinazofikiwa kupitia udokezaji. Zote mbili AfroXLM-R na AfriBERTa zinafikia utendaji wa juu zaidi kwa 76.67%, sanjari na ushahidi wa awali wa nguvu zao kwenye lugha za Afrika (Dione et al., 2023). Hii inasisitiza thamani ya urekebishaji unaosimamiwa, hata kwenye seti ndogo za data, wakati modeli ina mfiduo wa awali kwa lugha zinazofanana kimaumbo au kimsamiati.

## Vipengele bainifu vina ushindani.

Kwa kushangaza, modeli ya urejeshi wa logistiki iliyofunzwa kwenye n-gramu inafikia usahihi wa 74%, karibu kufikia Transformer zilizoboreshwa bora zaidi. Hii inapendekeza kuwa mapitio mengi yana viashiria vya mwelekeo wa hisia vinavyotambulika. Hata hivyo, modeli hii haina uthabiti kwenye mapitio marefu yenye viashiria vya hisia vya hila zaidi kama vile ukanushi au kejeli, ambavyo hunaswa vyema na uwakilishi wa kina wa muktadha.

## Athari za kuongeza ukubwa wa OKALM.

Miongoni mwa modeli zetu, OKALM-8B inafikia 70%, ikizifanya bora zaidi OKALM-3B (62%) na OKALM-1B (55%). Matokeo haya yanapatana na mienendo yetu ya perplexity (§4) na yanaakisi mifumo kutoka kazi za awali kuhusu vibadala vya LLaMA vilivyobadilishwa kikoa (Etxaniz et al., 2024), ambapo modeli kubwa kwa ujumla hufanya vizuri zaidi ikizipita ndogo, kesi ambayo kwa kawaida haijachunguzwa vizuri katika fasihi ya kawaida ya sheria za kuongeza ukubwa (Kaplan et al., 2020; Hoffmann et al., 2022). Ingawa modeli za OKALM ziko nyuma ya modeli imara zaidi za lugha nyingi, utendaji wake unathibitisha uwezekano wa uundaji modeli za lugha na uboreshaji katika mazingira yenye vikwazo vikubwa. Hata hivyo, modeli za OKALM bado zinafanya vizuri zaidi kuliko LLM zilizodokezwa, jambo ambalo tunajadili baadaye.

## LLM zilizodokezwa hutoa utendaji duni.

Gemini 2.0 na Claude 3 zinafikia utendaji bora zaidi katika kundi hili, kwa usahihi wa 64.33% na 61.67%, mtawalia. Hata hivyo, modeli nyingine hazifanyi vizuri kwa kiasi kikubwa: GPT-4o, DeepSeek-V3, na GPT-3.5 zote ziko chini ya 47%, na Mistral-Large inafanya kazi katika kiwango cha bahati nasibu (33.33%).

Tulichanganua utabiri wa modeli kwa kutumia matrix ya mkanganyiko, ambayo ilifunua kuwa GPT-3.5 na Mistral-Large zina upendeleo kuelekea lebo hasi. Kinyume chake, Gemini na Claude hutoa utabiri ulio na usawa zaidi na zinaonekana kuonyesha msingi wa sehemu katika semantiki ya msamiati ya Kikwanyama, uchunguzi unaoungwa mkono na uchambuzi zaidi katika §4.

p07-01.png

Kielelezo 6: Usahihi wa uainishaji wa hisia kwenye OKASENTIMENT. LR ni msingi wa urejeshi wa logistiki uliofunzwa kwenye n-gramu. Random ni msingi wa kiwango cha nasibu. Utendaji wa binadamu unatoka kwa mwanaisimu mtaalamu.

p07-02.png

Jedwali 5: Sifa za juu za msamiati zilizochaguliwa kwa kila kundi la hisia kulingana na uzani wa urejeshi wa logistiki, zikionyeshwa katika umbo lao asili la Kikwanyama (tafsiri za Kiingereza kwenye mabano).

## Pengo la utendaji wa binadamu linasalia.

Hata modeli zenye nguvu zaidi zinakosa kwa mbali usahihi wa 90.33% uliofikiwa na mtaalamu binadamu kwenye seti hiyo hiyo ya majaribio (§4). Hii ni fursa. Kama vile viwango vya upimaji kama SuperGLUE (Wang et al., 2019), MMLU (Hendrycks et al., 2021), na BIG Bench (bench authors, 2023) vimechochea maendeleo katika NLP ya madhumuni ya jumla, tunaona OKASENTIMENT ikicheza jukumu sambamba kwa Kikwanyama: changamoto inayoendesha maendeleo ya modeli na uvumbuzi wa tathmini.

## 5.2. Uchambuzi wa Utendaji wa Modeli

## Uchambuzi wa makosa.

Tunachunguza makosa kutoka kwa mojawapo ya modeli bora (AfroXLM-R). Kundi chanya lilikuwa na kiwango cha juu zaidi cha makosa (27%), mara nyingi likichanganywa na hasi. Kundi lisiloegemea upande wowote lilifuata (23%), likiegemea upande hasi. Mifano hasi ilikuwa na kiwango cha chini zaidi cha makosa (20%).

Vyanzo vya kawaida vya makosa vinajumuisha tofauti za lahaja zinazotokana na lahaja ya Kindonga, na uainishaji mbaya wa hisia zilizoonyeshwa wazi. Makosa mengi yalitokea kwenye mifano isiyo na utata (k.m., ile ambayo mtaalamu binadamu aliipata sawa), ikidokeza kuwa modeli bado zinatatizika na vidokezo vya msingi vya upolariti na zinahitaji msingi imara zaidi wa msamiati katika Kikwanyama.

## Uchambuzi wa Vipengele Bainifu.

Tunachunguza n-gramu 20 bora za utabiri kutoka kwa modeli ya urejeshi wa logistiki. Maneno kama "untrustworthy," "dirty," na "harsh" ni viashiria vikali vya hisia hasi. Vipengele vya tabaka chanya na vya upande wowote pia vilipangiliwa kisemantiki kama inavyoonyeshwa katika (Jedwali 5), hivyo kuimarisha zaidi uhalali wa seti ya data.

p07-03.png

Kielelezo 7: Usambazaji wa POS wa maneno katika msamiati wetu wa lugha mbili wa Kiingereza-Kikwanyama.

## Uwekaji Msingi wa Msamiati katika LLM Zilizodokezwa.

Ili kupima kama LLM zilizodokezwa zinaelewa Kikwanyama kikweli au zinakisia tu hisia, tulizitaka zitafsiri maneno 1,000 ya Kiingereza kama vile "book", "man", na "milk" kwa Kikwanyama. Tuliandaa msamiati huu wa lugha mbili ili kufunika aina mbalimbali za aina za maneno (POS) na vikoa vya semantiki, vikiwemo nomino za kawaida, vitenzi, vivumishi, na maneno ya kazi. Usambazaji wa POS wa maneno katika msamiati wetu wa lugha mbili wa Kiingereza-Kikwanyama unaonyeshwa kwenye Kielelezo 7.

Tulikusanya maneno haya kutoka kwa nyenzo zilizopo nje ya mtandao, hasa, kamusi ya enzi ya wamisionari (Tobias na Turvey, 1954).

p08-01.png

Kielelezo 8: Alama za ChrF za LLM zilizodokezwa kwenye kazi ya utafsiri wa neno la OKALEXICON ya Kiingereza-Kikwanyama.

p08-02.png

Kielelezo 9: Uhusiano kati ya alama za ChrF kutoka kazi ya utafsiri wa neno na usahihi wa uainishaji wa hisia kwenye OKASENTIMENT.

Isipokuwa Claude na Gemini, LLM nyingi zilijibu kwa kile kilichoonekana kuwa ni kubahatisha, halusinesheni, au neno kutoka lugha ya Kiafrika isiyo ya kawaida. Tulitathmini matokeo kwa kutumia chrF (Popović, 2015), kipimo cha kiwango cha herufi ambacho hunasa mwingiliano wa sehemu ya neno kwa kuwa Kikwanyama ni lugha yenye mofolojia changamano, na hivyo ChrF inavumilia zaidi kuliko ulinganifu kamili.

Kama inavyoonyeshwa kwenye Kielelezo 8, LLM zilizofanya vizuri zaidi kwenye hisia, Claude na Gemini, pia zinafikia alama za juu zaidi za chrF. Tunaona uhusiano mkubwa (Pearson r = 0.78) kati ya chrF na usahihi wa hisia (Kielelezo 9), ikipendekeza kwamba umahiri wa msamiati ni kikwazo. Hili linapatana na mbinu za awali za uchambuzi wa hisia, ambazo mara nyingi zilitegemea misamiati ya maneno chanya na hasi (Liu, 2015). LLM za kiwango cha juu zinaweza vilevile kufaidika kutokana na msingi imara zaidi katika msamiati wa Kikwanyama.

## 6. Kazi Zinazohusiana

Kazi yetu inajenga rasilimali za uchambuzi wa hisia na modeli za lugha, ikipanua maendeleo haya kwa lugha ambayo kwa kiasi kikubwa haipo katika NLP, Kikwanyama. Tunajadili kazi zinazohusiana katika maeneo mawili: uchambuzi wa hisia katika lugha za Afrika, na kurekebisha modeli zilizofunzwa awali kwa korasi ndogo.

## Uchambuzi wa Hisia katika Lugha za Afrika.

Seti nyingi za awali za data za uchambuzi wa hisia kwa lugha za Afrika zimetolewa kutoka mitandao ya kijamii, hasa Twitter, na hazina msingi wa kikoa (El Abdouli et al., 2017; Moudjari et al., 2020; Yimam et al., 2020; Martin et al., 2021). Juhudi kubwa zaidi za lugha nyingi kama vile NaijaSenti (Muhammad et al., 2022) na AfriSenti (Muhammad et al., 2023) vilevile zimejikita kwenye mitandao ya kijamii, na ingawa zina ufunikaji mpana zaidi, juhudi hizi bado zinapendelea lugha za Afrika zenye rasilimali nyingi zaidi. Kinyume chake, OKASENTIMENT imejengwa kwa lugha ambayo haikuwakilishwa hapo awali, isiyo na rasilimali, ikiwa na mapitio yanayolenga kazi za nyumbani, kikoa cha nje ya mtandao chenye mizizi ya kijamii na kiuchumi na umuhimu mkubwa wa kienyeji.

Ingawa ni ndogo kwa ukubwa, OKASENTIMENT inalinganishwa vyema na vigezo vya awali vya hisia vya Kiingereza, kama vile seti ya data ya mapitio ya filamu ya Pang et al. (2002), ambayo ina mapitio hasi 752 na chanya 1,301. OKALM inapoendelea kubadilika, tunatarajia itaunga mkono ujifunzaji wa mifano michache (Brown et al., 2020) kwa hisia na zaidi ya hapo.

## Kurekebisha Modeli Zilizofunzwa Awali kwa Korasi Ndogo.

Tunafanya mafunzo ya awali yanayoendelea ya modeli za LLaMA-3 kwa kutumia masasisho kamili ya vigezo kwenye korasi ndogo. Ingawa kazi ya baadaye inaweza kuchunguza mbinu za uboreshaji wenye ufanisi wa vigezo—kama vile mbinu zinazotegemea adapta (Houlsby et al., 2019; Pfeiffer et al., 2020, 2021) au LoRA (Hu et al., 2022)—matokeo ya hivi karibuni yanapendekeza kwamba mafunzo ya awali yanayoendelea yanasalia kuwa chaguo bora chini ya vikwazo vikali vya data, kama ilivyoonyeshwa na Ebrahimi na Kann (2021) ambao walionyesha maboresho makubwa juu ya XLM-R (Conneau et al., 2020) wakitumia maandishi ya Agano Jipya pekee katika lugha 1600+. Uelewa huu unaongoza moja kwa moja mbinu yetu.

## 7. Hitimisho

Tulianzisha za kwanza za Kikwanyama: 1) seti ya data ya uchambuzi wa hisia, na 2) modeli huria za lugha. Rasilimali hizi zinaanza kushughulikia ukosefu wa zana za NLP kwa jamii ya wasemaji zaidi ya milioni moja. Zaidi ya matokeo ya kiufundi, tulikazia mazoea ya kimaadili na ya uwazi, ikiwemo malipo ya haki kwa wachangiaji na kuripoti kuhusu kaboni. Tunatumai kazi yetu haichochei tu utafiti katika NLP ya Kikwanyama, bali pia inachochea kazi kwenye lugha zilizo katika hali sawa.

## 8. Marejeo

Željko Agić and Ivan Vulić. 2019. JW300: A wide-coverage parallel corpus for low-resource languages. In Proceedings of the 57th Annual Meeting of the Association for Computational Linguistics, pages 3204–3210, Florence, Italy. Association for Computational Linguistics.

Orevaoghene Ahia, Sachin Kumar, Hila Gonen, Jungo Kasai, David Mortensen, Noah Smith, and Yulia Tsvetkov. 2023. Do all languages cost the same? tokenization in the era of commercial language models. In Proceedings of the 2023 Conference on Empirical Methods in Natural Language Processing, pages 9904–9923, Singapore. Association for Computational Linguistics.

Kabir Ahuja, Harshita Diddee, Rishav Hada, Millicent Ochieng, Krithika Ramesh, Prachi Jain, Akshay Nambi, Tanuja Ganu, Sameer Segal, Mohamed Ahmed, Kalika Bali, and Sunayana Sitaram. 2023. MEGA: Multilingual evaluation of generative AI. In Proceedings of the 2023 Conference on Empirical Methods in Natural Language Processing, pages 4232–4267, Singapore. Association for Computational Linguistics.

Jesujoba O. Alabi, David Ifeoluwa Adelani, Marius Mosbach, and Dietrich Klakow. 2022. Adapting pre-trained language models to African languages via multilingual adaptive fine-tuning. In Proceedings of the 29th International Conference on Computational Linguistics, pages 4336–4349, Gyeongju, Republic of Korea. International Committee on Computational Linguistics.

Rohan Anil, Sebastian Borgeaud, Yonghui Wu, Jean-Baptiste Alayrac, Jiahui Yu, Radu Soricut, Johan Schalkwyk, Andrew M. Dai, Anja Hauth, Katie Millican, David Silver, Slav Petrov, Melvin Johnson, Ioannis Antonoglou, Julian Schrittwieser, Amelia Glaese, Jilin Chen, Emily Pitler, Timothy P. Lillicrap, Angeliki Lazaridou, Orhan Firat, James Molloy, Michael Isard, Paul Ronald Barham, Tom Hennigan, Benjamin Lee, Fabio Viola, Malcolm Reynolds, Yuanzhong Xu, Ryan Doherty, Eli Collins, Clemens Meyer, Eliza Rutherford, Erica Moreira, Kareem Ayoub, Megha Goel, George Tucker, Enrique Piqueras, Maxim Krikun, Iain Barr, Nikolay Savinov, Ivo Danihelka, Becca Roelofs, Anaïs White, Anders Andreassen, Tamara von Glehn, Lakshman Yagati, Mehran Kazemi, Lucas Gonzalez, Misha Khalman, Jakub Sygnowski, and et al. 2023. Gemini: A family of highly capable multimodal models. CoRR, abs/2312.11805.

Anthropic. 2025. Claude opus 4-5. https://www.anthropic.com/.

Francesco Barbieri, Jose Camacho-Collados, Luis Espinosa Anke, and Leonardo Neves. 2020. TweetEval: Unified benchmark and comparative evaluation for tweet classification. In Findings of the Association for Computational Linguistics: EMNLP 2020, pages 1644–1650, Online. Association for Computational Linguistics.

BIG bench authors. 2023. Beyond the imitation game: Quantifying and extrapolating the capabilities of language models. Transactions on Machine Learning Research.

Tom B. Brown, Benjamin Mann, Nick Ryder, Melanie Subbiah, Jared Kaplan, Prafulla Dhariwal, Arvind Neelakantan, Pranav Shyam, Girish Sastry, Amanda Askell, Sandhini Agarwal, Ariel Herbert-Voss, Gretchen Krueger, Tom Henighan, Rewon Child, Aditya Ramesh, Daniel M. Ziegler, Jeffrey Wu, Clemens Winter, Christopher Hesse, Mark Chen, Eric Sigler, Mateusz Litwin, Scott Gray, Benjamin Chess, Jack Clark, Christopher Berner, Sam McCandlish, Alec Radford, Ilya Sutskever, and Dario Amodei. 2020. Language models are few-shot learners. In Advances in Neural Information Processing Systems 33: Annual Conference on Neural Information Processing Systems 2020, NeurIPS 2020, December 6-12, 2020, virtual.

Namibia Statistics Agency Census. 2023. 2023 population and housing census main report.

Jacob Cohen. 1960. A coefficient of agreement for nominal scales. Educational and psychological measurement, 20(1):37–46.

Alexis Conneau, Kartikay Khandelwal, Naman Goyal, Vishrav Chaudhary, Guillaume Wenzek, Francisco Guzmán, Edouard Grave, Myle Ott, Luke Zettlemoyer, and Veselin Stoyanov. 2020. Unsupervised cross-lingual representation learning at scale. In Proceedings of the 58th Annual Meeting of the Association for Computational Linguistics, pages 8440–8451, Online. Association for Computational Linguistics.

David R Cox. 1958. The regression analysis of binary sequences. Journal of the Royal Statistical Society Series B: Statistical Methodology, 20(2):215–232.

DeepSeek-AI. 2024. Deepseek-v3 technical report.

Jacob Devlin, Ming-Wei Chang, Kenton Lee, and Kristina Toutanova. 2019. BERT: Pre-training of deep bidirectional transformers for language understanding. In Proceedings of the 2019 Conference of the North American Chapter of the Association for Computational Linguistics: Human Language Technologies, Volume 1 (Long and Short Papers), pages 4171–4186, Minneapolis, Minnesota. Association for Computational Linguistics.

Cheikh M. Bamba Dione, David Ifeoluwa Adelani, Peter Nabende, Jesujoba Alabi, Thapelo Sindane, Happy Buzaaba, Shamsuddeen Hassan Muhammad, Chris Chinenye Emezue, Perez Ogayo, Anuoluwapo Aremu, Catherine Gitau, Derguene Mbaye, Jonathan Mukiibi, Blessing Sibanda, Bonaventure F. P. Dossou, Andiswa Bukula, Rooweither Mabuya, Allahsera Auguste Tapo, Edwin Munkoh-Buabeng, Victoire Memdjokam Koagne, Fatoumata Ouoba Kabore, Amelia Taylor, Godson Kalipe, Tebogo Macucwa, Vukosi Marivate, Tajuddeen Gwadabe, Mboning Tchiaze Elvis, Ikechukwu Onyenwe, Gratien Atindogbe, Tolulope Adelani, Idris Akinade, Olanrewaju Samuel, Marien Nahimana, Théogène Musabeyezu, Emile Niyomutabazi, Ester Chimhenga, Kudzai Gotosa, Patrick Mizha, Apelete Agbolo, Seydou Traore, Chinedu Uchechukwu, Aliyu Yusuf, Muhammad Abdullahi, and Dietrich Klakow. 2023. MasakhaPOS: Part-of-speech tagging for typologically diverse African languages. In Proceedings of the 61st Annual Meeting of the Association for Computational Linguistics (Volume 1: Long Papers), pages 10883–10900, Toronto, Canada. Association for Computational Linguistics.

Abhimanyu Dubey, Abhinav Jauhri, Abhinav Pandey, Abhishek Kadian, Ahmad Al-Dahle, Aiesha Letman, et al. 2024. The llama 3 herd of models.

Abteen Ebrahimi and Katharina Kann. 2021. How to adapt your pretrained multilingual model to 1600 languages. In Proceedings of the 59th Annual Meeting of the Association for Computational Linguistics and the 11th International Joint Conference on Natural Language Processing (Volume 1: Long Papers), pages 4555–4567, Online. Association for Computational Linguistics.

Abdeljalil El Abdouli, Larbi Hassouni, and Houda Anoun. 2017. Sentiment analysis of moroccan tweets using naive bayes algorithm. International Journal of Computer Science and Information Security (IJCSIS), 15(12):191–200.

Julen Etxaniz, Oscar Sainz, Naiara Perez, Itziar Aldabe, German Rigau, Eneko Agirre, Aitor Ormazabal, Mikel Artetxe, and Aitor Soroa. 2024. Latxa: An open language model and evaluation suite for Basque. In Proceedings of the 62nd Annual Meeting of the Association for Computational Linguistics (Volume 1: Long Papers), pages 14952–14972, Bangkok, Thailand. Association for Computational Linguistics.

Naman Goyal, Cynthia Gao, Vishrav Chaudhary, Peng-Jen Chen, Guillaume Wenzek, Da Ju, Sanjana Krishnan, Marc'Aurelio Ranzato, Francisco Guzmán, and Angela Fan. 2022. The Flores-101 evaluation benchmark for low-resource and multilingual machine translation. Transactions of the Association for Computational Linguistics, 10:522–538.

Edouard Grave, Piotr Bojanowski, Prakhar Gupta, Armand Joulin, and Tomas Mikolov. 2018. Learning word vectors for 157 languages. In Proceedings of the Eleventh International Conference on Language Resources and Evaluation (LREC 2018), Miyazaki, Japan. European Language Resources Association (ELRA).

Malcolm Guthrie. 1935. Lingala grammar and dictionary. (Lingala).

Malcolm Guthrie. 1967. Comparative bantu. an introduction to comparative linguistics and the prehistory of the bantu languages.

Dan Hendrycks, Collin Burns, Steven Basart, Andy Zou, Mantas Mazeika, Dawn Song, and Jacob Steinhardt. 2021. Measuring massive multitask language understanding. In 9th International Conference on Learning Representations, ICLR 2021, Virtual Event, Austria, May 3-7, 2021. OpenReview.net.

Jordan Hoffmann, Sebastian Borgeaud, Arthur Mensch, Elena Buchatskaya, Trevor Cai, Eliza Rutherford, Diego de Las Casas, Lisa Anne Hendricks, Johannes Welbl, Aidan Clark, et al. 2022. Training compute-optimal large language models. arXiv preprint arXiv:2203.15556.

Neil Houlsby, Andrei Giurgiu, Stanislaw Jastrzebski, Bruna Morrone, Quentin De Laroussilhe, Andrea Gesmundo, Mona Attariyan, and Sylvain Gelly. 2019. Parameter-efficient transfer learning for nlp. In International conference on machine learning, pages 2790–2799. PMLR.

Edward J. Hu, Yelong Shen, Phillip Wallis, Zeyuan Allen-Zhu, Yuanzhi Li, Shean Wang, Lu Wang, and Weizhu Chen. 2022. Lora: Low-rank adaptation of large language models. In ICLR.

Ayyoob Imani, Peiqin Lin, Amir Hossein Kargaran, Silvia Severini, Masoud Jalili Sabet, Nora Kassner, Chunlan Ma, Helmut Schmid, André Martins, François Yvon, and Hinrich Schütze. 2023.

Glot500: Scaling multilingual corpora and language models to 500 languages. In Proceedings of the 61st Annual Meeting of the Association for Computational Linguistics (Volume 1: Long Papers), pages 1082–1117, Toronto, Canada. Association for Computational Linguistics.

Pratik Joshi, Sebastin Santy, Amar Budhiraja, Kalika Bali, and Monojit Choudhury. 2020. The state and fate of linguistic diversity and inclusion in the NLP world. In Proceedings of the 58th Annual Meeting of the Association for Computational Linguistics, pages 6282–6293, Online. Association for Computational Linguistics.

Jared Kaplan, Sam McCandlish, Tom Henighan, Tom B Brown, Benjamin Chess, Rewon Child, Scott Gray, Alec Radford, Jeffrey Wu, and Dario Amodei. 2020. Scaling laws for neural language models. arXiv preprint arXiv:2001.08361.

Jungo Kasai, Yuhei Kasai, Keisuke Sakaguchi, Yutaro Yamada, and Dragomir Radev. 2023. Evaluating gpt-4 and chatgpt on japanese medical licensing examinations. arXiv preprint arXiv:2303.18027.

Viet Dac Lai, Nghia Trung Ngo, Amir Pouran Ben Veyseh, Hieu Man, Franck Dernoncourt, Trung Bui, and Thien Huu Nguyen. 2023. Chatgpt beyond english: Towards a comprehensive evaluation of large language models in multilingual learning. arXiv preprint arXiv:2304.05613.

Bing Liu. 2015. Sentiment Analysis: Mining Opinions, Sentiments, and Emotions. Cambridge University Press.

Andrew L. Maas, Raymond E. Daly, Peter T. Pham, Dan Huang, Andrew Y. Ng, and Christopher Potts. 2011. Learning word vectors for sentiment analysis. In Proceedings of the 49th Annual Meeting of the Association for Computational Linguistics: Human Language Technologies, pages 142–150, Portland, Oregon, USA. Association for Computational Linguistics.

Jouni Filip Maho. 1999. A Comparative Study of Bantu Noun Classes, volume 13 of Orientalia et Africana Gothoburgensia. Acta Universitatis Gothoburgensis, Göteborg. Doctoral dissertation, University of Gothenburg, November 1999.

Gati L Martin, Medard E Mswahili, and Young-Seob Jeong. 2021. Sentiment classification in swahili language using multilingual bert. arXiv preprint arXiv:2104.09006.

Tomas Mikolov, Kai Chen, Greg Corrado, and Jeffrey Dean. 2013. Efficient estimation of word representations in vector space. arXiv preprint arXiv:1301.3781.

Mistral-AI. 2024. Mistral large. https://mistral.ai/news/mistral-large.

Leila Moudjari, Karima Akli-Astouati, and Farah Benamara. 2020. An Algerian corpus and an annotation platform for opinion and emotion analysis. In Proceedings of the Twelfth Language Resources and Evaluation Conference, pages 1202–1210, Marseille, France. European Language Resources Association.

Niklas Muennighoff, Alexander Rush, Boaz Barak, Teven Le Scao, Nouamane Tazi, Aleksandra Piktus, Sampo Pyysalo, Thomas Wolf, and Colin A Raffel. 2023. Scaling data-constrained language models. Advances in Neural Information Processing Systems, 36:50358–50376.

Niklas Muennighoff, Thomas Wang, Lintang Sutawika, Adam Roberts, Stella Biderman, Teven Le Scao, M Saiful Bari, Sheng Shen, Zheng-Xin Yong, Hailey Schoelkopf, et al. 2022. Crosslingual generalization through multitask finetuning. arXiv preprint arXiv:2211.01786.

Shamsuddeen Hassan Muhammad, Idris Abdulmumin, Abinew Ali Ayele, Nedjma Ousidhoum, David Ifeoluwa Adelani, Seid Muhie Yimam, Ibrahim Sa'id Ahmad, Meriem Beloucif, Saif M. Mohammad, Sebastian Ruder, Oumaima Hourrane, Pavel Brazdil, Alipio Jorge, Felermino Dário Mário António Ali, Davis David, Salomey Osei, Bello Shehu Bello, Falalu Ibrahim, Tajuddeen Gwadabe, Samuel Rutunda, Tadesse Belay, Wendimu Baye Messelle, Hailu Beshada Balcha, Sisay Adugna Chala, Hagos Tesfahun Gebremichael, Bernard Opoku, and Stephen Arthur. 2023. AfriSenti: A Twitter sentiment analysis benchmark for African languages. In Proceedings of the 2023 Conference on Empirical Methods in Natural Language Processing, pages 13968–13981, Singapore. Association for Computational Linguistics.

Shamsuddeen Hassan Muhammad, David Ifeoluwa Adelani, Sebastian Ruder, Ibrahim Sa'id Ahmad, Idris Abdulmumin, Bello Shehu Bello, Monojit Choudhury, Chris Chinenye Emezue, Saheed Salahudeen Abdullahi, Anuoluwapo Aremu, Alípio Jorge, and Pavel Brazdil. 2022. NaijaSenti: A Nigerian Twitter sentiment corpus for multilingual sentiment analysis. In Proceedings of the Thirteenth Language Resources and Evaluation Conference, pages 590–602, Marseille, France. European Language Resources Association.

Benjamin Muller, Antonios Anastasopoulos, Benoît Sagot, and Djamé Seddah. 2021. When being unseen from mBERT is just the beginning: Handling new languages with multilingual language models. In Proceedings of the 2021 Conference of the North American Chapter of the Association for Computational Linguistics: Human Language Technologies, pages 448–462, Online. Association for Computational Linguistics.

Kelechi Ogueji, Yuxin Zhu, and Jimmy Lin. 2021. Small data? no problem! exploring the viability of pretrained multilingual language models for low-resourced languages. In Proceedings of the 1st Workshop on Multilingual Representation Learning, pages 116–126, Punta Cana, Dominican Republic. Association for Computational Linguistics.

OpenAI. 2023. GPT-4 technical report. CoRR, abs/2303.08774.

Bo Pang, Lillian Lee, and Shivakumar Vaithyanathan. 2002. Thumbs up? sentiment classification using machine learning techniques. In Proceedings of the 2002 Conference on Empirical Methods in Natural Language Processing (EMNLP 2002), pages 79–86. Association for Computational Linguistics.

Matthew E. Peters, Mark Neumann, Mohit Iyyer, Matt Gardner, Christopher Clark, Kenton Lee, and Luke Zettlemoyer. 2018. Deep contextualized word representations. In Proceedings of the 2018 Conference of the North American Chapter of the Association for Computational Linguistics: Human Language Technologies, Volume 1 (Long Papers), pages 2227–2237, New Orleans, Louisiana. Association for Computational Linguistics.

Jonas Pfeiffer, Aishwarya Kamath, Andreas Rücklé, Kyunghyun Cho, and Iryna Gurevych. 2021. AdapterFusion: Non-destructive task composition for transfer learning. In Proceedings of the 16th Conference of the European Chapter of the Association for Computational Linguistics: Main Volume, pages 487–503, Online. Association for Computational Linguistics.

Jonas Pfeiffer, Ivan Vulić, Iryna Gurevych, and Sebastian Ruder. 2020. MAD-X: An Adapter-Based Framework for Multi-Task Cross-Lingual Transfer. In Proceedings of the 2020 Conference on Empirical Methods in Natural Language Processing (EMNLP), pages 7654–7673, Online. Association for Computational Linguistics.

Maria Pontiki, Dimitris Galanis, John Pavlopoulos, Harris Papageorgiou, Ion Androutsopoulos, and Suresh Manandhar. 2014. SemEval-2014 task 4: Aspect based sentiment analysis. In Proceedings of the 8th International Workshop on Semantic Evaluation (SemEval 2014), pages 27–35, Dublin, Ireland. Association for Computational Linguistics.

Maja Popović. 2015. chrF: character n-gram F-score for automatic MT evaluation. In Proceedings of the Tenth Workshop on Statistical Machine Translation, pages 392–395, Lisbon, Portugal. Association for Computational Linguistics.

Phillip Rust, Jonas Pfeiffer, Ivan Vulić, Sebastian Ruder, and Iryna Gurevych. 2021. How good is your tokenizer? on the monolingual performance of multilingual language models. In Proceedings of the 59th Annual Meeting of the Association for Computational Linguistics and the 11th International Joint Conference on Natural Language Processing (Volume 1: Long Papers), pages 3118–3135, Online. Association for Computational Linguistics.

Richard Socher, Alex Perelygin, Jean Wu, Jason Chuang, Christopher D Manning, Andrew Y Ng, and Christopher Potts. 2013. Recursive deep models for semantic compositionality over a sentiment treebank. In Proceedings of the 2013 conference on empirical methods in natural language processing, pages 1631–1642.

Luca Soldaini, Rodney Kinney, Akshita Bhagia, Dustin Schwenk, David Atkinson, Russell Authur, Ben Bogin, Khyathi Chandu, Jennifer Dumas, Yanai Elazar, Valentin Hofmann, Ananya Jha, Sachin Kumar, Li Lucy, Xinxi Lyu, Nathan Lambert, Ian Magnusson, Jacob Morrison, Niklas Muennighoff, Aakanksha Naik, Crystal Nam, Matthew Peters, Abhilasha Ravichander, Kyle Richardson, Zejiang Shen, Emma Strubell, Nishant Subramani, Oyvind Tafjord, Evan Walsh, Luke Zettlemoyer, Noah Smith, Hannaneh Hajishirzi, Iz Beltagy, Dirk Groeneveld, Jesse Dodge, and Kyle Lo. 2024. Dolma: an open corpus of three trillion tokens for language model pretraining research. In Proceedings of the 62nd Annual Meeting of the Association for Computational Linguistics (Volume 1: Long Papers), pages 15725–15788, Bangkok, Thailand. Association for Computational Linguistics.

George Wolfe Robert Tobias and Basil HC Turvey. 1954. English-kwanyama dictionary. Witswatersrand University Press.

Peter Turney. 2002. Thumbs up or thumbs down? semantic orientation applied to unsupervised classification of reviews. In Proceedings of the 40th Annual Meeting of the Association for Computational Linguistics, pages 417–424, Philadelphia, Pennsylvania, USA. Association for Computational Linguistics.

Ashish Vaswani, Noam Shazeer, Niki Parmar, Jakob Uszkoreit, Llion Jones, Aidan N Gomez, Łukasz Kaiser, and Illia Polosukhin. 2017. Attention is all you need. Advances in neural information processing systems, 30.

Alex Wang, Yada Pruksachatkun, Nikita Nangia, Amanpreet Singh, Julian Michael, Felix Hill, Omer Levy, and Samuel Bowman. 2019. Superglue: A stickier benchmark for general-purpose language understanding systems. Advances in neural information processing systems, 32.

Thomas Wolf, Lysandre Debut, Victor Sanh, Julien Chaumond, Clement Delangue, Anthony Moi, Pierric Cistac, Tim Rault, Remi Louf, Morgan Funtowicz, Joe Davison, Sam Shleifer, Patrick von Platen, Clara Ma, Yacine Jernite, Julien Plu, Canwen Xu, Teven Le Scao, Sylvain Gugger, Mariama Drame, Quentin Lhoest, and Alexander Rush. 2020. Transformers: State-of-the-art natural language processing. In Proceedings of the 2020 Conference on Empirical Methods in Natural Language Processing: System Demonstrations, pages 38–45, Online. Association for Computational Linguistics.

Linting Xue, Noah Constant, Adam Roberts, Mihir Kale, Rami Al-Rfou, Aditya Siddhant, Aditya Barua, and Colin Raffel. 2021. mT5: A massively multilingual pre-trained text-to-text transformer. In Proceedings of the 2021 Conference of the North American Chapter of the Association for Computational Linguistics: Human Language Technologies, pages 483–498, Online. Association for Computational Linguistics.

Zhilin Yang, Peng Qi, Saizheng Zhang, Yoshua Bengio, William Cohen, Ruslan Salakhutdinov, and Christopher D. Manning. 2018. HotpotQA: A dataset for diverse, explainable multi-hop question answering. In Proceedings of the 2018 Conference on Empirical Methods in Natural Language Processing, pages 2369–2380, Brussels, Belgium. Association for Computational Linguistics.

Seid Muhie Yimam, Hizkiel Mitiku Alemayehu, Abinew Ayele, and Chris Biemann. 2020. Exploring Amharic sentiment analysis from social media texts: Building annotation tools and classification models. In Proceedings of the 28th International Conference on Computational Linguistics, pages 1048–1060, Barcelona, Spain (Online). International Committee on Computational Linguistics.

Shiyue Zhang, Vishrav Chaudhary, Naman Goyal, James Cross, Guillaume Wenzek, Mohit Bansal, and Francisco Guzman. 2022. How robust is neural machine translation to language imbalance in multilingual tokenizer training? In Proceedings of the 15th biennial conference of the Association for Machine Translation in the Americas (Volume 1: Research Track), pages 97–116, Orlando, USA. Association for Machine Translation in the Americas.
