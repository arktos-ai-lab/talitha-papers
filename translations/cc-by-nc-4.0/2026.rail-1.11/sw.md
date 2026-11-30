> Machine translation (sw) of "Getting Close to Cloze: Investigating Language Model and Human Cloze-test Performance in Afrikaans" by Susan Lotz, Rik van Noord, Gertjan van Noord, https://aclanthology.org/2026.rail-1.11/, licensed Creative Commons Attribution-NonCommercial 4.0 International (https://creativecommons.org/licenses/by-nc/4.0/). Translation by Ernst van Gassen (Arktos AI Lab), made with open models (fix-deepseek-v4-pro, glossary, madlad-7b, qwen3.6-27b, rescue-deepseek-v4-pro); checked against the original by automated review, and sentences with errors were replaced by another open-model translation; not reviewed by a human; changes were made.

## Kukaribia Kufikia Cloze: Kuchunguza Utendaji wa Mfano wa Lugha na Utendaji wa Majaribio ya Cloze ya Binadamu katika Afrikaans

Susan Lotz, Rik van Noord, Gertjan van Noord

**Taasisi**  
Susan Lotz♢♠, Rik van Noord♢, Gertjan van Noord♢  
♢CLCG, University of Groningen; ♠SU Language Centre, Stellenbosch University  


## Muhtasari

Miundo inayoweza kukadiria usomaji wa maandishi fulani kiotomatiki ni rasilimali muhimu kwa lugha yoyote. Hata hivyo kuna lugha nyingi ambazo miundo kama hiyo haifanyi kazi vizuri au bado haipo kabisa. Katika makala hii, tunaweka msingi wa kutengeneza programu ya hali ya juu kwa Kiafrikana kwa kufanya miundo ya lugha ya kisimbuzi pekee (LMs) ikamilishe seti ya majaribio ya kujaza nafasi ambayo tayari yamekamilishwa na binadamu. Uwiano imara kati ya utendaji wa jaribio la cloze wa binadamu na LM ni ishara kwamba LM inaweza kutumika kama mbadala wa washiriki binadamu. Tunaonyesha kwamba matokeo ya miundo iliyofunzwa kwa Kiafrikana (baadhi) yanalingana vizuri kiasi na majibu ya binadamu, jambo linalosisitiza uwezo wa LMs kutumika katika tathmini ya kiotomatiki ya usomaji. Uchambuzi wa kina zaidi unathibitisha kwamba uwiano huo hausukumwi na aina chache tu za maneno zinazowiana kwa nguvu, bali unasambaa kwa usawa kiasi katika aina zote za maneno. Tunathibitisha zaidi kwa njia ya tathmini ya mkono kwamba, katika hali ambapo utendaji wa jaribio la cloze wa binadamu na LM unawiana kwa nguvu kwa sababu wote wawili walikosea, majibu ya LM huwa yanapotea zaidi kuliko majibu ya binadamu kwa vipengele vile vile vya cloze. Inafaa kutajwa kwamba modeli yenye uwiano bora zaidi, afRoBERTa (r=0.62; Spearman's ρ=0.62), si modeli sahihi zaidi wala kubwa zaidi, bali ni modeli iliyofunzwa kwa Kiafrikana pekee, ikionyesha manufaa ya LM ndogo za lugha moja ikilinganishwa na modeli kubwa za lugha nyingi kwa madhumuni mahususi.

## Maneno Muhimu

majaribio ya kujaza nafasi, usomaji, mshangao, modeli za lugha, Kiafrikana

## 1. Utangulizi

Waandishi wanataka wasomaji wasome maandishi yao. Wasomaji wanapendelea kusoma maandishi ambayo wanaweza kuyaelewa kwa urahisi kiasi. Tathmini ya usomaji huonyesha jinsi maandishi yanavyoweza kusomeka kwa hadhira fulani, hivyo kusaidia kuwaunganisha wasomaji na maandishi katika kiwango kinachofaa. Katika utafiti wa jadi wa usomaji, majaribio ya kujaza nafasi yametumika kama kipimo cha kubainisha usomaji wa maandishi fulani (Taylor, 1953), huku tafiti kadhaa zikionyesha uwiano imara kati ya alama za kujaza nafasi na alama za jadi za mtihani wa ufahamu (Bormuth, 1967, 1968; Kamalski, 2007; Gellert and Elbro, 2013). Majaribio ya kujaza nafasi yanawahitaji washiriki kujaza maneno ambayo yameachwa kutoka katika maandishi kwa vipindi fulani. Kiwango ambacho washiriki wanafanikiwa katika kazi hii kinatoa dalili ya jinsi maandishi yanavyosomeka, kwani kinaonyesha ni kwa kiwango gani mshiriki aliweza kulitangulia neno linalofuata (lililoachwa) (tazama Sehemu ya 2.1 kwa maelezo zaidi).

Tathmini ya kiotomatiki ya usomaji hutumia vipimo vya kiotomatiki, siku hizi hasa mifano ya kujifunza kina (Wilkens et al., 2024), ili kutathmini usomaji. Iwapo majaribio ya kuficha neno yanayolenga kubainisha usomaji wa matini kwa hadhira fulani ya binadamu yanaweza kukamilishwa na modeli ya lugha (LM) kwa uwiano imara na majibu ya binadamu, LM hiyo inaweza kutumika kama mbadala wa washiriki binadamu. Hatua ambayo kwa kawaida ni ghali na inayochukua muda katika uundaji wa vipimo vya tathmini ya usomaji inaweza kwa njia hii kutekelezwa kwa urahisi zaidi, na seti kubwa za majaribio ya kuficha neno kiotomatiki zinazoakisi majibu mbadala ya kuaminika kwa lugha zenye rasilimali chache zinaweza kupatikana kwa urahisi zaidi.

Baadhi ya kazi za awali tayari zilitumia LM kukamilisha majaribio ya kuficha neno. Benzahra na Yvon (2019) huenda walikuwa wa kwanza kuchunguza ugumu wa kuficha neno kwa kutumia modeli za lugha za neva (LMs), wakitumia GPT-2 (Radford et al., 2019), lakini bila mafanikio. Olney (2022) anahoji kwamba GPT-2, kwa kuwa ni ya kujirudia na inaruhusu tu muktadha wa upande wa kushoto kutumika, haikuwa LM bora ya neva kutumika kwa kazi hii. Baadaye, Olney (2022) alitumia T5 (Raffel et al., 2020) kukamilisha vipimo vya cloze na aligundua kwamba, katika seti zote tatu za korasi alizochunguza, utabiri wa T5 ulihusiana sana na alama za cloze za binadamu. Aidha, Hofmann et al. (2022) na Shain et al. (2024) walipata ushahidi wa kusadikisha wa kutumia LM kama mbadala wa tabia ya binadamu katika majaribio ya kuficha neno. Katika utafiti wa hivi karibuni zaidi, Lopes Rego et al. (2024) wanatumia LMs kuongeza modeli ya utambuzi ya kusoma, na Sadlier-Brown et al. (2024) waligundua kwamba, kati ya LMs 5 walizochunguza, RoBERTa ilionekana kutoa matokeo yanayofanana zaidi na binadamu katika majaribio ya kujaza nafasi yaliyotumika katika majaribio yao.

Utafiti wa awali ulilenga zaidi Kiingereza, hata hivyo, na kuna lugha nyingine nyingi ambazo zitafaidika kwa kuwa na modeli za tathmini ya kiotomatiki ya usomaji. Katika makala hii, tunachukua hatua ya kwanza kuelekea kujenga mfumo kama huo kwa Kiafrikana, lugha isiyo na uambishaji ya Kihindi-Kiulaya ya Kijerumani, inayotumiwa na zaidi ya wasemaji milioni 6.5 katika kusini mwa Afrika. Tunachunguza ikiwa LMs za lugha nyingi au za lugha maalum zenye encoder pekee zinaweza kukamilisha kwa mafanikio seti ya majaribio ya kujaza nafasi ya Kiafrikana yenye lengo la kubainisha usomaji ambayo hapo awali pia ilikamilishwa na washiriki binadamu (Lotz et al., ijayo). Kisha, tunathibitisha ni matokeo ya LM gani yanayohusiana vyema zaidi na majibu ya washiriki binadamu waliopo ya kujaza nafasi, na ikiwa uwiano huu unaweza kuashiria uwezekano wa kuunda modeli ya kutosha ya kutabiri usomaji. Lengo letu si kupata LM inayofanya vizuri zaidi katika kazi ya kukamilisha kujaza nafasi, bali ile inayohusiana vyema zaidi na majibu ya binadamu, vipengele viwili ambavyo vinaweza kutofautiana kwa kiasi kikubwa (Oh na Linzen, 2025).

Michango Kwa ufahamu wetu, sisi ni wa kwanza kuendesha majaribio ya LM kwenye seti ya majaribio ya kujaza nafasi na kuchunguza uwiano na majibu ya binadamu kwa seti hiyo hiyo kwa lugha nyingine isipokuwa Kiingereza. Katika makala hii, tunafanya yafuatayo:

1. Tunaonyesha kwamba kuna uhusiano wa wastani, lakini wazi kati ya matokeo ya cloze ya LMs na binadamu, kuonyesha uwezo wa kutumia mifano kama hiyo kwa utabiri wa usomaji wa moja kwa moja kwa lugha ya Kiafrikana.

2. Tunafanya ufafanuzi wa mkono wa sehemu ndogo ya data yetu ikionyesha kuwa, katika hali ambapo utendaji wa jaribio la cloze wa binadamu na LM unalingana kwa nguvu kwa sababu wote walikuwa na makosa, majibu ya LM huwa yamepotezeka zaidi kuliko majibu ya binadamu kwa vitu vilevile vya cloze.

3. Kwa njia ya uchambuzi wa aina za maneno, tunathibitisha kwamba uhusiano ulioripotiwa pia hauongozwi na makundi machache ya maneno yanayohusiana sana tu.

4. Tunaona kwamba uhusiano bora unapatikana kwa mfano mdogo uliofundishwa kwa Kiafrikana tu (afRoBERTa), ukumbusho wazi kwamba bado kuna haja ya LMs ndogo za lugha moja, licha ya mafanikio ya hivi karibuni ya LMs kubwa za lugha nyingi.

## 2. Kazi za Awali

## 2.1. Mitihani ya cloze na usomaji

Mtihani wa cloze, ulioanzishwa na Taylor (1953) kama kigezo cha usomaji, umekuwa chombo muhimu katika ukuzaji wa vipimo vya usomaji kwa zaidi ya miaka 70. Kama seti ya data ya kiwango cha dhahabu, matokeo ya mtihani wa cloze ya binadamu yanawakilisha kigezo cha utabiri wa usomaji ambacho kinaweza kutumika katika kuunda programu za msingi wa sheria kama vile fomula za kawaida (DuBay, 2004; François, 2015; Jansen et al., 2017), na, hivi karibuni zaidi, kwa tathmini ya kiotomatiki ya usomaji, ambapo mifumo hutumia ujifunzaji wa mashine (Collins-Thompson, 2014; Kleijn, 2018; Vajjala na Lučić, 2018; Crossley et al., 2019; Vajjala, 2022).

Mitihani ya cloze inawahitaji washiriki kujaza maneno ambayo yameachwa kutoka kwa maandishi kwa vipindi fulani (Bormuth, 1967). Nafasi zilizoachwa wazi zinaweza kuchaguliwa kulingana na vigezo tofauti kwa majaribio tofauti: kila neno la nth linaweza kuondolewa au aina mahususi za maneno zifutwe (Kobayashi, 2002). Majaribio ya Cloze hupimwa kwa kutumia mbinu ya upimaji kamili, ambapo neno asilia pekee ndilo linalochukuliwa kuwa jibu sahihi, au kwa kutumia mbinu ya upimaji wa semantiki au mbinu ya upimaji unaokubalika, ambapo visawe na maneno mengine yanayowezekana yanaweza kukubaliwa kuwa sahihi (Bachman, 1985; O'Toole and King, 2011).

Kiwango ambacho washiriki wanafanikiwa kujaza nafasi zilizoachwa wazi kinatoa dalili ya jinsi matini inavyosomeka, kwani inaonyesha ni kwa kiwango gani mshiriki aliweza kulitangulia neno linalofuata (lililoachwa) katika muktadha wa matini. Wakati wa kusoma, binadamu pia huyatangulia maneno yanayofuata yale wanayoyasoma kwa wakati huo, uchunguzi unaompelekea Goodman (1967) kuelezea usomaji kama "mchezo wa kubahatisha wa kisaikolojia-lugha". Wasomaji na washiriki wa jaribio la cloze kwa hiyo wote hutegemea ujuzi wa lugha, viashiria vya kumbukumbu na muktadha ili kuelewa wanachosoma au wanachohitaji kujaza. Ufanano wa kitendo cha kujaza jaribio la cloze na usomaji unatoa uhalali imara wa kiunzi kwa jaribio la cloze (Horton, 1974; Jansen et al., 2017).

Tafiti kadhaa pia zinaonyesha uwiano imara kati ya alama za cloze na alama za jadi za mtihani wa ufahamu (Bormuth, 1967, 1968; Kamalski, 2007; Gellert and Elbro, 2013). Hivi karibuni tumefanya kazi fulani katika kuunda kipimo kipya cha usomekaji cha jadi kilichojaribiwa kwa majaribio kwa ajili ya Kiafrikana hasa (Lotz et al., inayokuja). Hatujaweza kuwasilisha fomula ya kuaminika kwa kutumia mbinu ya jadi, na kwa hiyo tutakumbatia mbinu za kisasa zaidi, ambapo kujumuisha LMs ni hatua inayofuata, iliyoripotiwa katika makala hii. Tutatumia seti ya data iliyopo ya jaribio la cloze iliyokamilishwa na binadamu katika utafiti huo kwa ajili ya utafiti wa sasa.

## 2.2. Kazi za Cloze katika NLP

Katika uchakataji wa lugha asilia (NLP), kazi ya cloze inajengwa juu ya utaratibu wa awali wa cloze. Inahusisha utabiri wa kujaza nafasi zilizo wazi, ambapo LM inapaswa kukisia neno au maneno yanayokosekana kutoka kwa maneno yanayotangulia na kufuata nafasi zilizo wazi. Kazi za kujaza nafasi zimekuwa zikitumika katika NLP kwa njia kadhaa katika kipindi cha miaka 10 iliyopita: miongoni mwa mengine kama majaribio ya jinsi mfumo unavyotumia muktadha unaozunguka kuchagua neno linalofaa linalokosekana (Paperno et al., 2016); kama vigezo vya ufahamu wa kusoma ambapo modeli inapaswa kujaza neno linalokosekana katika swali kwa kutumia taarifa kutoka kifungu kilichotolewa (Hermann et al., 2015); kama njia ya kufunza LM za encoder pekee (Devlin et al., 2019); na kama vidokezo rahisi vya kujaza nafasi zilizo wazi ili kuangalia ni maarifa gani ya kiukweli au ya kilugha ambayo modeli hizo zilizofunzwa awali zinaonekana kuwa zimehifadhi (Petroni et al., 2019).

Ingawa kazi ya cloze imetumika katika tafiti nyingi kufunza au kutathmini LM, imetumika mara chache zaidi kwa njia ambayo majaribio ya cloze kwa kawaida huwasilishwa kwa binadamu, hasa katika lugha nyingine isipokuwa Kiingereza. Mfano wa utafiti kama huo ni ule wa Puccinelli et al. (2021), ambao wanatumia LMs za encoder pekee kufanya jaribio la cloze la tathmini la Kiitaliano ambalo kwa kawaida hufanywa na wanafunzi wapya wa chuo kikuu ili kubaini kiwango chao cha kuanzia. Waligundua kuwa LM zinaweza kufaulu majaribio hayo kwa mafanikio, lakini hawakuoanisha utendaji wa binadamu na ule wa LM. Mpangilio wao pia ulitofautiana na majaribio ya kujaza nafasi katika utafiti wetu kwa kuwa washiriki walipaswa kuchagua kutoka kwenye orodha iliyochaguliwa awali ya maneno. Mfano mwingine ni utafiti wa Nikiforova et al. (2020), wanaotumia seti ya majaribio ya kujaza nafasi ya Kirusi (Laurinavichyute et al., 2017) iliyokamilishwa awali na binadamu ili kuchunguza jinsi LM zilizochaguliwa zinavyofanya kazi katika kazi ya kutabiri neno linalofuata, kutokana na korasi. Kazi ya awali ya kujaza nafasi kwa washiriki binadamu ilikuwa kutabiri kwa mfululizo maneno yanayofuata kwa kila muktadha katika jaribio la kujaza nafasi. Hakuna uoanishaji kati ya utendaji wa binadamu na LM uliokokotolewa, ingawa waandishi walitumia matarajio halisi ya binadamu kuhusu neno linalofuata kwa mfuatano fulani kama inavyoonekana katika matokeo ya kujaza nafasi kama ukweli wa msingi wa kutathmini matokeo ya LM.

Kazi yetu Katika utafiti wetu, tunatumia kazi ya kujaza nafasi kama ilivyotumiwa awali kwa washiriki binadamu, huku LM zikilazimika kukamilisha seti ileile ya jaribio la kujaza nafasi. Badala ya kuwa na kipengele kimoja tu cha kujaza nafasi kwa kila sentensi, seti ya jaribio la kujaza nafasi tunayotumia ina vipengele vingi vya kujaza nafasi kwa kila sentensi. Tunaamini sisi ni wa kwanza kutumia LM kukamilisha seti ya jaribio la kujaza nafasi iliyoundwa kwa ajili ya washiriki binadamu katika Kiafrikana, na kwamba sisi ni wa kwanza kuoanisha utendaji wa binadamu na ule wa LM kwa lugha nyingine isipokuwa Kiingereza.

## 2.3. Rasilimali za NLP kwa Afrikaans

Kiafrikana ni lugha asilia ya Kiafrika (Kotzé, 2018; PanSALB, 2021), iliyojengeka kutokana na lahaja za Kiholanzi za karne ya 17 zilizogusana na lugha kadhaa za asili na za kigeni zilizozungumzwa katika makazi ya Cape kwenye ncha ya kusini kabisa ya Afrika kuanzia katikati ya karne ya 17 na kuendelea (Davids, 1994; Conradie na Coetzee, 2014). Ni mojawapo ya lugha rasmi 12 za Afrika Kusini na hutumiwa na zaidi ya wazungumzaji milioni 6.5 kusini mwa Afrika. Kwa mtazamo wa NLP, Kiafrikana huchukuliwa kuwa lugha yenye rasilimali chache (Dirix, 2023; Eiselen na Gaustad, 2023), huku Joshi na wenzake (2020b) wakiiweka katika kategoria ya 'nyota inayochipukia', ngazi ya tatu ya uainishaji wao wa lugha wa vigezo sita, ambapo 0 inawakilisha lugha zenye rasilimali chache mno na 6 inawakilisha lugha zinazonufaika na kila mafanikio ya NLP.

Baadhi ya kazi za msingi kwa NLP kwa Kiafrikana zimefanywa kweli: Kituo cha Afrika Kusini cha Rasilimali za Lugha za Kidijitali (SADiLaR Language Resource Repository) huhifadhi, miongoni mwa rasilimali nyingine, korasi za maandishi zilizolematizwa, zilizowekewa lebo za aina za maneno (POS), zilizochambuliwa kimofolojia na rasilimali nyingine, korasi sambamba ya Kiingereza–Kiafrikana ya Autshumato (McKellar, 2022), na LM inayotegemea RoBERTa ambayo imefunzwa kwa Kiafrikana pekee (Eiselen, 2023). Kiafrikana pia kimejumuishwa katika LM kadhaa za lugha nyingi (Conneau na wenzake, 2020; Alabi na wenzake, 2022; Dossou na wenzake, 2022; Adebara na wenzake, 2023). Treebank ya utegemezi kwa Kiafrikana, AfriBooms (Augustinus et al., 2016), imeundwa, ikiwezesha utokenishaji wa kiotomatiki, uwekaji lebo wa POS, ulematishaji na uchanganuzi wa utegemezi (Qi et al., 2020), na VivA Corpus Portal hufanya korasi kadhaa za Kiafrikana zipatikane kwa utafutaji wa mtandaoni (Virtuele Instituut vir Afrikaans (VivA)). Baadhi ya kazi za awali zimefanywa kuhusu athari za uhaba wa data kwenye modeli ya kuzalisha ya kujibu maswali (QA) kwa Kiafrikana (Moape na wenzake, 2025), na Kiafrikana kimejumuishwa katika tathmini ya QA ya lugha nyingi katika Kiwango cha BELEBELE (Bandarkar na wenzake, 2024) na AfroBench (Ojo na wenzake, 2025).

## 3. Mbinu

## 3.1. Seti ya data

Tunatumia seti yetu ya data ya majaribio ya kuziba nafasi iliyokusanywa katika Lotz et al. (inakuja). Utafiti huu ulijumuisha washiriki 595 wanaozungumza Kiafrikana, wote wenye umri wa zaidi ya miaka 18. Seti ya makala 40 yenye takriban maneno 300 kila moja kutoka aina 7 ilitumika (makala 6 kutoka jarida maarufu la kila wiki, maandiko 6 yaliyotolewa na serikali ya Afrika Kusini, makala 6 za magazeti, vipeperushi 6 vya bima, vipeperushi 6 vya afya, majarida 5 ya kielektroniki na maandiko 5 ya ridhaa ya taarifa). Maandiko yalichaguliwa ili kuwakilisha viwango tofauti vya usomaji, kwa mfano, makala za jarida maarufu la kila wiki zingetarajiwa kuwa katika rejista ya chini na hivyo kuwa rahisi kusoma kuliko maandiko ya serikali yaliyochaguliwa. Majaribio matano ya kuziba nafasi yaliundwa kwa kila moja ya maandiko 40, ambayo yalitoa majaribio 200 ya kuziba nafasi ya nakala ngumu, yenye takriban vipengele 50 vya kuziba nafasi katika kila jaribio. Kulikuwa na takriban washiriki 6 kwa kila jaribio la kuziba nafasi, wakitofautiana kati ya 2 na 10. Kila mshiriki alikamilisha takriban vipengele 100 vya kuziba nafasi, na kusababisha seti ya data ya ufafanuzi 59,111. Mbinu ya upimaji kamili (O'Toole and King, 2011) ilifuatwa ili kuhakikisha upimaji thabiti.

## 3.2. Miundo ya lugha

Tulifanya majaribio ya kukamilisha cloze kwa kutumia LM zilizofichwa zenye msingi wa transfoma za kisimbuzi pekee, kwani lengo lao la mafunzo ya awali linalingana moja kwa moja na kazi ya cloze ya kutabiri tokeni zilizofichwa. Tulitumia aina tatu za LM: miundo iliyofunzwa mahususi kwa Kiafrikana, miundo ya lugha nyingi yenye Kiafrikana katika data yao ya mafunzo, pamoja na miundo ya lugha moja iliyofunzwa kwa lugha moja inayohusiana na Kiafrikana kwa njia tofauti: Kiholanzi kama lugha shirikishi ya Kifrankonia Chini, na Kiingereza kama jamaa wa mbali zaidi wa Kigermaniki Magharibi wa Anglo-Frisia.

Miundo ya Kiafrikana Muundo mkuu tunaotumia katika utafiti huu ni afRoBERTa (Eiselen, 2023), muundo unaotegemea RoBERTa-base (Liu et al., 2019), lakini uliofunzwa kwa maandishi ya Kiafrikana pekee – takriban maneno milioni 350. afRoBERTa ilitengenezwa na Kituo cha Teknolojia ya Maandishi (CTexT) katika Chuo Kikuu cha North-West nchini Afrika Kusini. Zaidi ya hayo, tunatumia Afro-XLM-R (Alabi et al., 2022), ambayo ni marekebisho ya XLM-R-large (Conneau et al., 2020) yenye uboreshaji modeli wa lugha nyingi kwa lugha 17 za Afrika, ikijumuisha Kiafrikana (iliyofunzwa kwa korasi ya mC4: 752.2 MB; sentensi 3,697,430). AfroXLM-R kwa hakika ni muundo wa lugha nyingi, lakini inatofautiana na miundo mingine ya lugha nyingi kwa kuwa bado ina mwelekeo mahususi kwa Kiafrikana.

Miundo ya lugha nyingi Tunatumia LM tatu tofauti za lugha nyingi. Mbili za kwanza ni XLM-R base na large (Conneau et al., 2020), ambazo ni miundo yenye msingi wa RoBERTa iliyofunzwa kwa lugha 100 kwenye data ya TB 2.5 ya CommonCrawl. Hatimaye, tunatumia mmBERT ndogo (Marone et al., 2025), ambayo ilifunzwa kwa data ya TB 3 kwenye lugha 1,800, ikiwa na mkazo wa ziada kwenye lugha zenye rasilimali chache.

Miundo ya lugha moja isiyo ya Kiafrikana Kwa ukamilifu, tuliendesha pia miundo miwili ambayo haikufunzwa kwa Kiafrikana chenyewe kabisa, bali kwa lugha zinazohusiana tu, yaani muundo wa Kiholanzi BERTje (De Vries et al., 2019) na muundo wa Kiingereza DeBERTaV3 (He et al., 2021). Hata hivyo, tuligundua kuwa miundo hii, kimsingi, haikuweza kutekeleza kazi hiyo, kwani msamiati wao hauna maneno ya kutosha katika Kiafrikana. Kwa ajili ya ufupi, hatujumuishi matokeo ya miundo hiyo katika sehemu inayofuata.

## 3.3. Mipangilio ya LM

Muktadha Ili kukamilisha majaribio ya kujaza nafasi, LM katika utafiti huu zinapaswa kutabiri vificho vingi kwa kila sentensi. Hata hivyo, ikiwa haya yote yangetabiriwa kwa wakati mmoja, modeli hiyo ingewekwa katika hali duni ikilinganishwa na binadamu, kwani binadamu wanaweza kufuatilia utabiri wao wa awali na kuutumia kama muktadha, jambo linalosaidia katika utabiri unaofuata. Kwa hiyo, ili kuhakikisha mchakato ulio karibu iwezekanavyo na ule ambao binadamu wangeufuata, tunamfanya modeli hiyo ipitie jaribio la kujaza nafasi kutoka kushoto kwenda kulia, na kuingiza utabiri wake wa mwisho kama muktadha wa ziada kwa utabiri unaofuata.

Tokenization Kwa kuwa LM za kinachobadilisha hutumia utokenishaji wa vipande vidogo vya maneno, inaweza kutokea kwamba neno lililofichwa linajumuisha zaidi ya kipande kimoja kidogo. Tuliamua kumfanya modeli hiyo ama (1) itabiri tu kipande kidogo cha kwanza kwa kila kificho (mpangilio wa 'kwanza') au (2) itengeneze kila kipande kidogo hatua kwa hatua hadi neno kamili lijengwe upya (ujengaji upya wa kurudia) na kulinganisha matokeo hayo. Baadhi ya watafiti huchagua urahisi wa Chaguo la 1 (Kalo na Fichtel, 2022; Jacobs na wenzake, 2024), hata hivyo ikiwa tokeni moja tu kwa kila kificho inaruhusiwa, mtu hawezi kutathmini kikamilifu majibu ya maneno yenye vipande vingi. Mkakati wa ujenzi upya wa kurudia (Kalinsky na wenzake, 2023) katika Chaguo la 2 unahusiana na utabiri wa span wa SpanBERT (Joshi na wenzake, 2020a), na unahakikisha kwamba modeli zinatathminiwa kwa haki wakati wa kujenga upya maneno yenye tokeni nyingi. Katika majaribio yetu, kulikuwa na tofauti ndogo kati ya mipangilio hiyo miwili, na kwa hiyo tunaamua kuonyesha tu matokeo ya mpangilio wa ujenzi upya wa kurudia ulio wa kweli zaidi.

Urekebishaji Ruhusa za matumizi ya herufi kubwa, alama za diacritics za Kiafrikana na matumizi ya vistari katika Kiafrikana hufanywa kupitia urekebishaji. Tathmini ya matumizi ya kibainishi kisicho dhahiri 'n, mkato wa umbo lake la kihistoria la Kiholanzi een, pia imelegezwa, ikiruhusu vibadala kadhaa ('n, ' n, na n, kutaja vichache, hata kama si sahihi kwa ukali kutokana na koma ya juu isiyo sahihi kutumika au kuachwa) kuchukuliwa kuwa sahihi (sawa na Kiingereza: a).

p04-01.png

Kielelezo 1: Usahihi dhidi ya uwezekano wa LM kwa miundo iliyotumika katika makala hii. Utabiri umegawanywa katika vikundi kwa kila 0.05 ya kujiamini na unahitaji angalau mifano 100 ili kujumuishwa.

p05-01.png

Jedwali 1: Mfano wa kutumia mpango wetu wa ufafanuzi.

## 3.4. Tathmini

Tunavutiwa na jinsi matokeo ya LM yanavyolingana na majibu ya binadamu. Tunalinganisha matokeo ya kila LM na alama ya wastani ya binadamu kwenye kipengele fulani cha kujaza pengo. Kwa mfano, ikiwa binadamu 4 kati ya 6 walitoa jibu sahihi, hii itatoa alama ya usahihi ya 0.67. Tunahesabu Pearson's r na r2, pamoja na Spearman's ρ juu ya vitu 10,996 tofauti vya cloze. Ni wazi jinsi ya kupima matokeo ya binadamu, lakini kuna njia nyingi za kukokotoa utendaji wa LM. Mbinu tatu tulizotumia zimeelezwa hapa chini.

Uwezekano Kipimo kilicho dhahiri zaidi kingekuwa matumizi ya uwezekano wa softmax wa jibu sahihi. Hii haijalishi cheo cha jibu: ikiwa modeli ilitoa uwezekano wa 21% kwa jibu sahihi, tunahusianisha tu 0.21 na alama ya binadamu, iwe modeli ilikuwa na hili kama utabiri wake bora au la. Kama ukaguzi wa busara, tunachora kujiamini (=uwezekano) wa utabiri wa mwisho wa kila modeli dhidi ya usahihi wake, na tunapata uwiano wazi kati ya viwili hivyo katika Kielelezo 1.

Cheo cha kinyume Mtu anaweza kusema kuwa upangaji wa majibu ni ishara bora kuliko uwezekano pekee. Kwa kipimo hiki, tunatoa alama kulingana na cheo cha kinyume cha jibu sahihi, kinachofafanuliwa kama RR = 1/i, ambapo i ni faharasa ya jibu sahihi. Hii inatoa uzito zaidi kwa tofauti ndogo juu ya cheo, wakati tofauti chini ya cheo hazina maana (Olney, 2022).

Top-K Njia tofauti ya kujumuisha taarifa za cheo ni kuangalia utabiri wa Top-K, na kutoa tu alama ya 1 ikiwa utabiri sahihi unatokea katika Top-K. Kwa mfano, ikiwa modeli inatabiri neno sahihi katika nafasi ya 10, itapata alama ya 1 kwa K=10 na zaidi, lakini alama ya 0 kwa K=9 na chini.

## 3.5. Ufafanuzi wa mikono

Kwa uelewa bora wa jinsi binadamu na LM zinavyotofautiana wakati wa kutoa majibu kwa seti ya jaribio la kujaza pengo, tunafanya ufafanuzi wa mikono kwenye kikundi kidogo cha data. Majibu ya kujaza pengo kwa maandishi saba, moja kwa kila aina yetu saba ya maandishi, yalifafanuliwa na wafafanuzi wanne. Wafafanuzi wanazungumza Kiafrikana kama lugha yao ya asili, wote wana digrii za shahada ya kwanza zinazohusiana na lugha, na watatu wana sifa za uzamili. Wawili ni wataalamu wa lugha wenye uzoefu wa zaidi ya miaka 25 kila mmoja, mmoja ni mwanafunzi wa uzamili wa isimu, na mmoja ni mkutubi aliyestaafu. Wafafanuzi walipokea maelekezo wazi kwa kazi hiyo, yakijumuisha mifano ya kina ya ufafanuzi. Hakukuwa na tofauti iliyofanywa kati ya vikundi vidogo vya majibu ya kujaza pengo ya binadamu na LM vilipowasilishwa kwa wafafanuzi; majibu yalichanganywa kabla ya ufafanuzi na kurejeshwa katika mpangilio baadaye.

Kwa kufuata utaratibu wa Carrell et al. (1993) wa Kukubalika wa alama za kujaza nafasi kwa ajili ya utafiti wao kuhusu mikakati ya usomaji wa lugha ya kwanza na lugha ya pili, tulitengeneza mpango wa ufafanuzi unaojumuisha kategoria tano:

1. Ulinganifu, pamoja na tofauti ya tahajia/nyingine

2. Neno linalofanana

3. Ulinganifu unaowezekana katika muktadha

4. Ulinganifu mbadala (maana tofauti)

5. Si sahihi

Kategoria hizi zilitumika kufafanua majibu ambayo tayari yalichukuliwa kuwa si sahihi kulingana na mbinu ya upimaji kamili wa cloze. Ikiwa jibu la binadamu au LM lilikuwa sawa kabisa kwa mfuatano wa herufi na jibu sahihi, hakukuwa na haja ya ufafanuzi. Kwa kila kipengele husika cha kujaza nafasi, wafafanuzi walitathmini matokeo ya afRoBERTa, pamoja na jibu la binadamu lililotokea mara nyingi zaidi. Tuliunganisha ufafanuzi wa wafafanuzi wanne, kwa kuchagua ufafanuzi uliotokea mara nyingi zaidi kwa kila kipengele cha kujaza nafasi, na katika hali ambapo kulikuwa na sare, tukionyesha uamuzi wa Mfafanuzi 4, mfafanuzi mwenye uzoefu zaidi, na pia mwandishi wa utafiti huu. Ufafanuzi unaweza kuchukuliwa kama pointi kwenye mwendelezo wenye kukubalika kwa kuridhisha upande mmoja na ukosefu kamili wa usahihi upande mwingine. Mfano wa matumizi ya mpango wa ufafanuzi unaweza kuonekana katika Jedwali 1.

p06-01.png

Kielelezo 2: Utendaji katika top-K kwa LM zinazochunguzwa.

Makubaliano Tulitathmini makubaliano baina ya wakadiriaji kwa kutumia alpha ya Krippendorff (α) na wastani wa Cohen's kappa yenye uzani wa mstari kwa jozi (Cohen's κw) kutokana na asili ya kiorodha ya mpango wa ufafanuzi. Katika wafafanuzi wanne, tunapata α ya Krippendorff ya 0.63. Thamani za Cohen's κw za jozi kwa jozi 6 za wafafanuzi zilianzia 0.44 hadi 0.64, zikionyesha makubaliano ya wastani kati ya wafafanuzi.

## 4. Matokeo na Mjadala

Jedwali 2 linaonyesha matokeo makuu ya utafiti wetu. Modeli zote zina uwiano wazi, ingawa wa kiasi, na majibu ya binadamu. Tunapata uwiano bora zaidi tunapoangalia uwezekano wa LM moja kwa moja, badala ya mbinu ya kisasa zaidi ya cheo kinyume. Inafaa kutajwa kuwa mfano wenye uwiano bora zaidi kwa hakika ni afRoBERTa (r=0.62; r2=0.38; Spearman's ρ=0.62), ambao ulifunzwa kwa Kiafrikana pekee. Uchunguzi huu unaonyesha kuwa bado kuna haja ya wazi ya kuunda mifano hiyo midogo, ya kisimbuzi pekee kwa lugha moja, hata kama LM kubwa zinaweza kushughulikia kazi nyingi kwa lugha fulani.

Kubwa si bora zaidi Kielelezo 2a na 2b kinaonyesha usahihi na uwiano (ρ) wakati wa kutumia thamani za Top-K kutoka 1 hadi 25, ambapo thamani ya K ya 1 kwa kawaida hutumika kukokotoa usahihi wa LM kwenye kazi. Vielelezo hivi husaidia kuleta uchunguzi muhimu dhahiri: mifano inayofanya vizuri zaidi kwenye kazi kwa ujumla (AfroXLM-R na XLM-R-large) kwa hakika hailingani vizuri zaidi na majibu ya binadamu. Kufunza tu LM bora zaidi kwa wazi si njia ya kuwasilisha mifano bora zaidi ya kukadiria usomaji. Uchunguzi huu unathibitisha matokeo ya Oh na Linzen (2025), ambao wanapendekeza utafiti zaidi ufanyike juu ya kufunza LM zenye uhalisia zaidi wa kiakili.

p06-02.png

Jedwali 2: Matokeo ya kutumia LM kadhaa kwenye seti yetu ya data ya majaribio ya kujaza pengo katika Kiafrikana. Pearson's r, r2 na Spearman's ρ ni vipimo vya uwiano na majibu ya binadamu. "Acc" inaashiria usahihi wa jumla wa LM (K=1). "Sc" inaashiria alama ya wastani ya RR ya mfano. Usahihi wa binadamu ulikuwa 0.51.

Matokeo kwa aina Katika Jedwali la 3 tunaonyesha usahihi (K=1) na uwiano wa modeli bora ya uwiano, afRoBERTa, kwa kila aina ya maandishi. Inaonekana kwamba vipimo havitofautiani sana kutoka kwa kila aina ya maandishi. Kwa upande mmoja hii ni habari njema: kutumia LM kwa njia hii ni mbinu thabiti ambayo haipotosheki kwa urahisi na maandishi ya mtindo tofauti. Kwa upande mwingine, mtu angechukulia kwamba maandishi haya yangekuwa na viwango tofauti vya usomaji – jambo ambalo LMs bado hazijaweza kuinasa kiotomatiki. Kuamua jinsi ya kutekeleza hili kwa ufanisi kunabaki kuwa changamoto kuu kwa utafiti wa baadaye.

p07-01.png

Jedwali la 3: Alama kwa kila aina ya maandishi kwa afRoBERTa, kwa kutumia mbinu ya uwezekano kukokotoa uwiano. "Inst" inaashiria idadi ya vipengee vya mazoezi ya kujaza nafasi vilivyojazwa, na K=1 kwa usahihi wa LM.

p07-02.png

Kielelezo cha 3: Ulinganisho wa uwezekano wa LM (afRoBERTa) na ule wa binadamu uliokusanywa kwa matukio yaliyochorwa. Mstari mweusi unaashiria pointi ambapo kundi la binadamu lililokusanywa na LM hupeana uwezekano sawa kwa utabiri wao wa juu-1 husika.

Uwezekano wa binadamu na LM Ili kuchunguza jinsi uwezekano wa binadamu na LM unavyohusiana, tunafuata Goldstein et al. (2022) na kukusanya matarajio ya binadamu na LM (afRoBERTa) kwa kila kipengee cha mazoezi ya kujaza nafasi katika Kielelezo cha 3. Mhimili wa x unaonyesha uwezekano uliokadiriwa na binadamu kwa jibu la binadamu lililo la kawaida zaidi: kwa kila kipengele cha kujaza nafasi, tunakusanya majibu ya binadamu yaliyopo (yakibadilika kutoka 2 hadi 10) na kufafanua uwezekano kama uwiano wa washiriki waliotoa jibu lililo la kawaida zaidi. Mhimili wa y unaonyesha uwezekano uliokadiriwa na LM wa utabiri wake wa juu-1 (K=1). Kumbuka kuwa uwezekano uliochorwa unaakisi ujasiri, sio usahihi. Usahihi unatathminiwa kivyake kwa kulinganisha jibu la binadamu lililo la kawaida zaidi na utabiri wa juu-1 wa LM na jibu sahihi la kujaza nafasi. Kati ya matukio 10,797 yaliyopangwa, LM na binadamu wote wako sahihi katika visa 4,643 (43%, kijani); wote wawili hawako sahihi katika visa 2,714 (25%, nyekundu), majibu ya binadamu pekee ndiyo sahihi katika visa 2,974 (28%, buluu) na LM pekee ndiyo sahihi katika visa 466 (4%, zambarau). Hii inaonyesha kuwa, ingawa binadamu binafsi wana usahihi unaofanana sana na LMs (tazama Jedwali 3), vikundi vilivyokusanywa vya binadamu kwa wazi vina usahihi zaidi.

p07-03.png

Jedwali 4: Uchambuzi wa usahihi wa LM (%) kwenye maneno ya marejeleo yenye vipande vingi kwa thamani tofauti za tathmini ya Juu-K, ikitathminiwa katika mipangilio miwili.

Usahihi wa vipande vingi Idadi ya maneno sahihi ambayo yamegawanywa katika vipande vingi inategemea kigawanyaji ishara, ambacho kinaweza kutofautiana kati ya miundo. Ni changamoto ya ziada kwa modeli kuzalisha maneno hayo yenye tokeni nyingi kwa usahihi. Tunaripoti usahihi wa LM kwenye maneno hayo katika Jedwali 4. Idadi kadhaa ya maarifa muhimu yanajitokeza kutoka kwenye data: Kwanza, afRoBERTa inapaswa kutabiri maneno yenye sehemu nyingi machache sana, kwa kuwa hii ndiyo modeli pekee yenye kigawanyaji tokeni kilichorekebishwa mahususi kwa Kiafrikana. Pili, ingawa kigawanyaji tokeni mahususi kwa Kiafrikana hakikuboresha utendaji wa jumla wa modeli, Kielelezo 2a kinapendekeza kwamba kinaweza kuwa kimechangia uwiano imara kati ya matokeo ya modeli na majibu ya binadamu. Tatu, usahihi kwa maneno yenye sehemu nyingi bado ni wa chini kabisa, hata wakati mpangilio msamehevu wa 'first' unapotumika, ambapo modeli zinahitaji kutabiri sehemu ya kwanza pekee. Tunafasiri hili kama kuonyesha kwamba ufundi wa kulazimika kutabiri tokeni zenye sehemu nyingi hauathiri uchanganuzi vibaya. Kwa kweli, inatarajiwa kwamba itakuwa vigumu kwa LM kupata tokeni zenye sehemu nyingi sawa, bila kujali utekelezaji wa kiufundi. Maneno haya kwa ufafanuzi ni adimu kiasi, kwa kuwa hayakuunganishwa kuwa tokeni moja wakati wa mafunzo, na kwa hiyo ni vigumu zaidi kuyatabiri hata hivyo.

p08-01.png

Jedwali la 5: Asilimia ya ufafanuzi kwa kila kategoria, ikigawanywa kwa majibu ya binadamu au LM. Safu wima mbili za kulia kabisa zinaonyesha asilimia kwenye kikundi kidogo (matukio 98) ambapo binadamu na vilevile LM awali walijibu kipengele cha kujaza pengo kimakosa.

## 4.1. Tathmini ya Kibinadamu

Uchambuzi wetu unaonyesha uwiano mkubwa wakati LM na binadamu wote wanapokosea. Lakini binadamu na LM wanaweza pia kukosea kwa njia tofauti. Kati ya matukio 2,714 ambapo afRoBERTa na vilevile binadamu waliounganishwa walijibu kimakosa, walijibu kwa neno lile lile hasa katika matukio 614 (23%). Ili kupata uelewa wa kina zaidi wa tofauti katika makosa yaliyofanywa na binadamu na afRoBERTa, tulifanya kikundi kidogo cha majibu ya kujaza pengo ya binadamu na LM yafafanuliwe kulingana na mpango wa ufafanuzi ulioelezwa katika Sehemu ya 3.5.

Kwa kuwa tunafafanua tu matukio ambapo hakuna ulinganifu kamili wa mfuatano wa herufi, kulikuwa na majibu 122 ya kujaza pengo ya binadamu na majibu 206 ya kujaza pengo ya LM ya kufafanua. Jedwali la 5 linaonyesha matokeo ya pamoja ya ufafanuzi. Kuna mwelekeo wazi hapa: wanadamu waliokusanywa walikuwa sahihi mara nyingi zaidi kuliko LM (AfRoBERTa), na pia mara chache zaidi hawakuwa sahihi kabisa. Wakati wanadamu na LM wote walipokuwa si sahihi kulingana na mbinu ya awali ya upimaji kamili (safu mbili za kulia kabisa katika Jedwali 5), tunaona kwamba wanadamu mara nyingi zaidi angalau wanakaribia jibu sahihi, hasa wakijibu mara kwa mara zaidi kwa chaguo ambalo lingekuwa sawa. Uchambuzi huu unaonyesha kwamba, katika hali ambapo utendaji wa jaribio la kujaza pengo la wanadamu na LM unalingana sana kwa sababu wote walikuwa si sahihi, majibu ya LM yana mwelekeo wa kuwa mbali zaidi na jibu sahihi kuliko majibu ya wanadamu kwa vipengee sawa vya kujaza pengo.

## 4.2. Uchambuzi wa kina

Ili kuhakikisha kwamba ulinganifu tuliopata hausukumwi tu na aina chache za maneno zinazolingana sana, tunatumia Stanza (Qi et al., 2020) kuweka lebo za kategoria za maneno za seti ya data ya marejeleo na kuzilinganisha na majibu ya kujaza pengo ya wanadamu na LM. Jedwali 6 linaonyesha matokeo kwa kila lebo ya UPOS kwa modeli ya afRoBERTa. Ni wazi kwamba wanadamu na LM wanaona maneno yaleyale kuwa rahisi au magumu: tofauti kubwa zaidi katika usahihi wa LM na wanadamu kwa kila lebo ya UPOS ni 10% tu. Uwiano wa jumla kati ya usahihi wa majibu ya binadamu na ule wa LM hausababishwi na idadi ndogo ya kategoria za maneno zinazowiana kwa nguvu sana – kuna angalau uwiano wa wastani kwa vikundi vyote vya aina za maneno.

p08-02.png

Jedwali la 6: Uchambuzi wa UPOS kwa usahihi wa LM (afRoBERTa) na wa binadamu.

Matokeo ya aina za maneno pia yanalingana na dhana kwamba LM ingekuwa bora zaidi katika kupata maneno ya kazi sawa, ilhali binadamu wangekuwa bora zaidi katika kutoa maneno sahihi ya maudhui kama majibu ya cloze (Bachman, 1985; Xie et al., 2018; Goldstein et al., 2022). Maneno ya kazi, kama vile vibainishi, vihusishi, viwakilishi, viunganishi, na chembe, hufuata mifumo tofauti na yanadhibitiwa na sarufi, na hivyo kufanya iwezekane zaidi kwa LM kuyabahatisha kwa usahihi. Kinyume chake, maneno ya maudhui, kama vile nomino, vitenzi vikuu, vivumishi na vielezi, hayadhibitiwi sana na hubeba maana zaidi – jambo ambalo binadamu wangelielewa vizuri zaidi.

LM kweli ilifanya vibaya zaidi kwenye vivumishi (20%), nomino (21%) na vitenzi (31%). Ingawa binadamu kwa wazi wanafanya vizuri zaidi, bado walikuwa bora kwa 10% tu kwa zaidi kuliko LM. LM iliwazidi binadamu kwenye maneno ya kazi kwa wastani wa 5% (aina za UPOS za vihusishi, visaidizi na chembe), isipokuwa moja: vibainishi (DET). Kwa aina za XPOS mahususi kwa lugha (tazama Jedwali la 8 katika Kiambatisho D), usahihi wa LM kwa kweli ni 17% juu zaidi kwa kategoria ya kibainishi dhahiri (LB). Hata hivyo, LM haikuweza kupata hata moja kati ya matukio 262 ya vibainishi visivyo dhahiri (LO) kwa usahihi, hata baada ya kulegeza tathmini ya vibainishi hivyo. Kategoria hii inaundwa kikamilifu na kibainishi kisicho dhahiri 'n katika Kiafrikana, mkato wa umbo lake la kihistoria la Kiholanzi een. Kama inavyojitokeza, modeli ya afRoBERTa kwa kushangaza haina neno hili kama tokeni moja katika msamiati wake. Kwa sababu kutabiri tokeni nyingi kwa usahihi ni jambo ambalo LM zote zinashindwa nalo katika mpangilio wetu, suala hili la kiufundi huenda ndilo sababu ya utendakazi mbaya kwenye tagi hii ya XPOS.

## 5. Hitimisho

Katika makala hii, tunaweka msingi wa kukuza mfumo wa tathmini ya usomaji wa ubora wa juu kwa Afrikaans. Sisi ni wa kwanza kutumia seti ya data ya majaribio ya kufunika nafasi yaliyojazwa na binadamu kuchunguza uwiano na LM kwenye data hiyo kwa lugha nyingine isiyokuwa Kiingereza. Tunagundua kwamba LM katika utafiti huu kwa hakika zinawiana vizuri na majibu ya binadamu, zikionyesha uwezo wake wa kutathmini usomaji kiotomatiki. Uwiano huo pia hausukumwi na aina chache tu za maneno zinazowiana kwa nguvu; badala yake unasambaa kwa usawa kiasi katika aina zote za maneno. Tunaonyesha zaidi kwamba, katika hali ambapo utendaji wa jaribio la kujaza nafasi wa binadamu na LM unahusiana kwa nguvu kwa sababu wote wawili walikosea, majibu ya LM huwa yako mbali zaidi kuliko majibu ya binadamu kwa vipengee vile vile vya kujaza nafasi. Inastahili kutajwa kwamba modeli yenye uwiano bora zaidi si modeli kubwa zaidi wala sahihi zaidi, bali ni modeli ndogo ya lugha moja – uchunguzi unaosisitiza hitaji la LM ndogo za lugha moja.

Katika kazi ya baadaye, tunalenga kuanzisha korasi kubwa ya maandishi ya Kiafrikana katika viwango mbalimbali vya usomaji, ili kufunza na kutathmini mifumo ya ubora wa juu inayoweza kubaini kiotomatiki usomaji wa maandishi yoyote yaliyotolewa katika Kiafrikana.

## 6. Mapungufu

Utafiti huu ni hatua ya mwanzo tu ya kuunda mfumo wa ubora wa juu wa tathmini ya usomaji kwa Kiafrikana. Utafiti unafanywa kwenye seti ya data katika Kiafrikana, chaguo ambalo linafaa kwa lengo letu la sasa, lakini linapunguza utafiti, kwani lugha nyingine hazijumuishwi. Seti ya data pia haiwakilishi maandishi yote yanayopatikana katika Kiafrikana. Tulichagua zaidi kufanya majaribio na modeli za lugha zenye encoder pekee, jambo ambalo linatosha kwa lengo letu la sasa, lakini kwa kweli kuna modeli nyingi zaidi ambazo zinaweza kufanyiwa majaribio. Ufafanuzi wa kikundi kidogo cha majibu ya kujaza nafasi ungeweza pia kuwa mpana zaidi, lakini ulitimiza lengo lake kwa uchunguzi wetu.

## 7. Shukrani

Tungependa kumshukuru Carel Jansen kwa kuanzisha ukusanyaji wa seti ya data ya jaribio la cloze la binadamu, na kueleza shukrani kwa mchango wake kwenye makala hii. Tunapenda pia kuwashukuru wachambuzi wetu wasiojulikana kwa maoni yao ya thamani juu ya matoleo ya awali ya makala hii. Pia tunawashukuru sana wafafanuzi wetu. Ufadhili kutoka Chuo Kikuu cha Stellenbosch, Chuo Kikuu cha Groningen na Wakfu wa Van Ewijck uliwezesha utafiti huu.

## Maelezo

1 Laha moja ya Excel kwa bahati mbaya iliharibika, kwa hiyo tunafanya kazi na faili 199.

2 Msimbo wote unapatikana katika: https://github.com/lotzdata/LM_human_cloze_performance

3 Kwa kuzingatia ukubwa mkubwa wa sampuli, uwiano wetu wote ni muhimu, na vipindi vya kujiamini vidogo sana, ambavyo tunaviacha kwa ufupi.

4 Hili mara nyingi hujulikana kama surprisal pia.

5 Maelekezo ya kina ya ufafanuzi yanaonyeshwa kwenye Jedwali 7 katika Kiambatisho C.

6 Tazama Kielelezo 5 katika Nyongeza B kwa ajili ya matrix ya mkanganyiko kati ya wafafanuzi wawili.

7 Kwa kuwa uwezekano wa binadamu uliokusanywa unategemea idadi ndogo na inayobadilika ya majibu, thamani za mhimili wa x ni si endelevu, jambo ambalo hutoa mistari inayoonekana yenye pointi nyingi zilizowekwa juu ya kila moja. Tunaongeza tofauti nasibu (jitter) ya hadi 0.03 kwenye pointi za data ili kuboresha mwonekano. Mchoro halisi unapatikana kama Kielelezo 4 katika Kiambatisho A.

8 Usahihi wa kuweka lebo unaripotiwa kuwa 98.6% kwa UPOS na 95.8% kwa XPOS (Stanford NLP Group, 2024).

9 Fomu kamili za kifupisho zinapatikana hapa: https://universaldependencies.org/u/pos/

10 Msanidi programu alithibitisha kuwa 'n ilikuwa katika data ya mafunzo, lakini hakuweza kufafanua kwa nini haikuwa tokeni moja.

## 8. Marejeo

Ife Adebara, AbdelRahim Elmadany, Muhammad Abdul-Mageed, and Alcides Alcoba Inciarte. 2023. SERENGETI: Massively multilingual language models for Africa. In Findings of the Association for Computational Linguistics: ACL 2023, pages 1498–1537, Toronto, Canada. Association for Computational Linguistics.

Jesujoba O. Alabi, David Ifeoluwa Adelani, Marius Mosbach, and Dietrich Klakow. 2022. Adapting pre-trained language models to African languages via multilingual adaptive fine-tuning. In Proceedings of the 29th International Conference on Computational Linguistics, pages 4336–4349, Gyeongju, Republic of Korea. International Committee on Computational Linguistics.

Liesbeth Augustinus, Peter Dirix, Daniel van Niekerk, Ineke Schuurman, Vincent Vandeghinste, Frank Van Eynde, and Gerhard van Huyssteen. 2016. AfriBooms: An online treebank for Afrikaans. In Proceedings of the Tenth International Conference on Language Resources and Evaluation (LREC'16), pages 677–682, Portorož, Slovenia. European Language Resources Association (ELRA).

Lyle F Bachman. 1985. Performance on cloze tests with fixed-ratio and rational deletions. TESOL Quarterly, 19(3):535–556.

Lucas Bandarkar, Davis Liang, Benjamin Muller, Mikel Artetxe, Satya Narayan Shukla, Donald Husa, Naman Goyal, Abhinandan Krishnan, Luke Zettlemoyer, and Madian Khabsa. 2024. The Belebele Benchmark: A parallel reading comprehension dataset in 122 language variants. In Proceedings of the 62nd Annual Meeting of the Association for Computational Linguistics (Volume 1: Long Papers), pages 749–775, Bangkok, Thailand. Association for Computational Linguistics.

Marc Benzahra and François Yvon. 2019. Measuring text readability with machine comprehension: a pilot study. In Proceedings of the Fourteenth Workshop on Innovative Use of NLP for Building Educational Applications, pages 412–422, Florence, Italy. Association for Computational Linguistics.

John R. Bormuth. 1967. The cloze readability procedure: A review of research on its use for evaluating instructional materials. Research Report ED010983, University of California, Los Angeles, CRESST / Centre for the Study of Evaluation.

John R. Bormuth. 1968. Cloze as a measure of readability: Criterion-reference scores. Yearbook of the International Reading Association, 17:303–317.

Patricia L Carrell, Joan J. Carson, and Dong Zhe. 1993. First and second language reading strategies: Evidence from cloze. Reading in a Foreign Language, 10(1):953–65.

Kevyn Collins-Thompson. 2014. Computational assessment of text readability. ITL-International Journal of Applied Linguistics, 165(2):97–135.

Alexis Conneau, Kartikay Khandelwal, Naman Goyal, Vishrav Chaudhary, Guillaume Wenzek, Francisco Guzmán, Edouard Grave, Myle Ott, Luke Zettlemoyer, and Veselin Stoyanov. 2020. Unsupervised cross-lingual representation learning at scale. In Proceedings of the 58th Annual Meeting of the Association for Computational Linguistics, pages 8440–8451, Online. Association for Computational Linguistics.

Jac Conradie and Anna Coetzee. 2014. 47. Afrikaans, pages 897–918. De Gruyter Mouton, Berlin, Boston.

Scott A Crossley, Stephen Skalicky, and Mihai Dascalu. 2019. Moving beyond classic readability formulas: New methods and new models. Journal of Research in Reading, 42(3-4):541–561.

Achmat Davids. 1994. Afrikaans—die produk van akkulturasie. In G. Olivier and A. Coetzee, editors, Nuwe perspektiewe op die geskiedenis van Afrikaans, pages 110–119. Southern Boekuitgewers, Pretoria.

Wietse De Vries, Andreas van Cranenburgh, Arianna Bisazza, Tommaso Caselli, Gertjan van Noord, and Malvina Nissim. 2019. BERTje: A Dutch BERT model. arXiv preprint arXiv:1912.09582.

Jacob Devlin, Ming-Wei Chang, Kenton Lee, and Kristina Toutanova. 2019. BERT: Pre-training of deep bidirectional transformers for language understanding. In Proceedings of the 2019 Conference of the North American Chapter of the Association for Computational Linguistics: Human Language Technologies, Volume 1 (Long and Short Papers), pages 4171–4186, Minneapolis, Minnesota. Association for Computational Linguistics.

Peter Dirix. 2023. The need for a large(r) Afrikaans treebank. Stellenbosch Papers in Linguistics Plus, 67.

Bonaventure F. P. Dossou, Atnafu Lambebo Tonja, Oreen Yousuf, Salomey Osei, Abigail Oppong, Iyanuoluwa Shode, Oluwabusayo Olufunke Awoyomi, and Chris Emezue. 2022. AfroLM: A self-active learning-based multilingual pretrained language model for 23 African languages. In Proceedings of the Third Workshop on Simple and Efficient Natural Language Processing (SustaiNLP), pages 52–64, Abu Dhabi, United Arab Emirates (Hybrid). Association for Computational Linguistics.

William H. DuBay. 2004. The principles of readability. Report, Impact Information, Costa Mesa, CA. Available at ERIC. Accessed 20 September 2022.

Roald Eiselen. 2023. NCHLT Afrikaans RoBERTa language model. SADiLaR Language Resource Repository, License: Creative Commons Attribution 4.0 International (CC-BY 4.0). Accessed 5 Oct 2023.

Roald Eiselen and Tanja Gaustad. 2023. Deep learning and low-resource languages: How much data is enough? A case study of three linguistically distinct South African languages. In Proceedings of the Fourth Workshop on Resources for African Indigenous Languages (RAIL 2023), pages 42–53. Association for Computational Linguistics.

Thomas François. 2015. When readability meets computational linguistics: A new paradigm in readability. Revue française de linguistique appliquée, (2):79–97.

Anna S. Gellert and Carsten Elbro. 2013. Activation of background knowledge for inference making: Effects on reading comprehension. Scientific Studies of Reading, 17(5):435–452.

A. Goldstein, Z. Zada, E. Buchnik, M. Schain, A. Price, B. Aubrey, S. A. Nastase, A. Feder, D. Emanuel, A. Cohen, A. Jansen, H. Gazula, G. Choe, A. Rao, C. Kim, C. Casto, L. Fanda, W. Doyle, D. Friedman, P. Dugan, L. Melloni, R. Reichart, S. Devore, A. Flinker, L. Hasenfratz, O. Levy, A. Hassidim, M. P. Brenner, Y. Matias, K. A. Norman, O. Devinsky, and U. Hasson. 2022. Shared computational principles for language processing in humans and deep language models. Nature Neuroscience, 25:369–380.

K. S. Goodman. 1967. Reading: A psycholinguistic guessing game. Journal of the Reading Specialist, 6:126–135.

Pengcheng He, Jianfeng Gao, and Weizhu Chen. 2021. DeBERTaV3: Improving DeBERTa using ELECTRA-style pre-training with gradient-disentangled embedding sharing. CoRR, abs/2111.09543.

Karl Moritz Hermann, Tomáš Kočiský, Edward Grefenstette, Lasse Espeholt, Will Kay, Mustafa Suleyman, and Phil Blunsom. 2015. Teaching machines to read and comprehend. In Advances in Neural Information Processing Systems 28, pages 1693–1701.

Markus J Hofmann, Steffen Remus, Chris Biemann, Ralph Radach, and Lars Kuchinke. 2022. Language models explain word reading times better than empirical predictability. Frontiers in Artificial Intelligence, 4:730570.

Raymond Joseph Horton. 1974. The construct validity of cloze procedure: An exploratory factor analysis of cloze, paragraph reading, and structure-of-intellect tests. Reading Research Quarterly, 10(2):248–251.

Cassandra L Jacobs, Loïc Grobol, and Alvin Tsang. 2024. Large-scale cloze evaluation reveals that token prediction tasks are neither lexically nor semantically aligned. arXiv preprint arXiv:2410.12057.

Carel Jansen, Rose Richards, and Liezl Van Zyl. 2017. Evaluating four readability formulas for Afrikaans. Stellenbosch Papers in Linguistics Plus, 53:149–166.

Mandar Joshi, Danqi Chen, Yinhan Liu, Daniel S. Weld, Luke Zettlemoyer, and Omer Levy. 2020a. SpanBERT: Improving pre-training by representing and predicting spans. Transactions of the Association for Computational Linguistics, 8:64–77.

Pratik Joshi, Sebastin Santy, Amar Budhiraja, Kalika Bali, and Monojit Choudhury. 2020b. The state and fate of linguistic diversity and inclusion in the NLP world. In Proceedings of the 58th Annual Meeting of the Association for Computational Linguistics, pages 6282–6293, Online. Association for Computational Linguistics.

Tom Kalinsky, Assaf Kasirer, and Yoav Goldberg. 2023. Simple and effective multi-token completion from masked language models. In Findings of the Association for Computational Linguistics: EACL 2023, pages 2345–2359. Association for Computational Linguistics.

Jan-Christoph Kalo and Leandra Fichtel. 2022. Kamel: Knowledge analysis with multitoken entities in language models. In Automated Knowledge Base Construction (AKBC).

Judith M. H. Kamalski. 2007. Coherence Marking, Comprehension and Persuasion: On the Processing and Representation of Discourse. Ph.D. thesis, Utrecht University.

Suzanne Kleijn. 2018. Clozing in on readability: How linguistic features affect and predict text comprehension and on-line processing. Ph.D. thesis, Utrecht University.

Miyoko Kobayashi. 2002. Cloze tests revisited: Exploring item characteristics with special attention to scoring methods. The Modern Language Journal, 86(4):571–586.

Ernst Kotzé. 2018. Die klassifikasie van Afrikaans. LitNet (Menings). Published 18 April 2018. Accessed: 2026-02-16.

Anna Laurinavichyute, Irina A Sekerina, Kristina Bagdasaryan, Svetlana Alexeeva, and Nikita Zmanovksy. 2017. Russian sentence corpus: Benchmark measures of eye movements in reading in cyrillic. International Journal of Corpus Linguistics.

Yinhan Liu, Myle Ott, Naman Goyal, Jingfei Du, Mandar Joshi, Danqi Chen, Omer Levy, Mike Lewis, Luke Zettlemoyer, and Veselin Stoyanov. 2019. RoBERTa: A robustly optimized BERT pretraining approach. arXiv preprint arXiv:1907.11692.

Adrielli Tina Lopes Rego, Joshua Snell, and Martijn Meeter. 2024. Language models outperform cloze predictability in a cognitive model of reading. PLOS Computational Biology, 20(9):e1012117.

Susan Lotz, Bo Blankers, Rik van Noord, and Carel Jansen. forthcoming. Readability assessment in Afrikaans: Cloze scores, linguistic features and cross-validated linear regression. Southern African Linguistics and Applied Language Studies, forthcoming (preprint).

Marc Marone, Orion Weller, William Fleshman, Eugene Yang, Dawn Lawrie, and Benjamin Van Durme. 2025. mmBERT: A modern multilingual encoder with annealed language learning. arXiv preprint arXiv:2509.06888.

Cindy McKellar. 2022. Autshumato English–Afrikaans parallel corpora. SADiLaR Language Resource Repository.

Tebatso Gorgina Moape, Fulufhelo Mthombeni, and Annemie Stoman. 2025. Evaluating the impact of data scarcity on model performance in a low-resource Afrikaans question answering model. In 2025 Conference on Information Communications Technology and Society (ICTAS), pages 1–6.

Anastasia Nikiforova, Sergey Pletenev, Daria Sinitsyna, Semen Sorokin, Anastasia Lopukhina, and Nick Howell. 2020. Language models for cloze task answer generation in Russian. In Proceedings of the Second Workshop on Linguistic and Neurocognitive Resources, pages 28–37, Marseille, France. European Language Resources Association.

Byung-Doh Oh and Tal Linzen. 2025. To model human linguistic prediction, make LLMs less superhuman. arXiv preprint arXiv:2510.05141.

Jessica Ojo, Odunayo Ogundepo, Akintunde Oladipo, Kelechi Ogueji, Jimmy Lin, Pontus Stenetorp, and David Ifeoluwa Adelani. 2025. AfroBench: How good are large language models on African languages? In Findings of the Association for Computational Linguistics: ACL 2025, pages 19048–19095, Vienna, Austria. Association for Computational Linguistics.

Andrew M Olney. 2022. Assessing readability by filling cloze items with transformers. In International Conference on Artificial Intelligence in Education, pages 307–318. Springer.

JM O'Toole and RAR King. 2011. The deceptive mean: Conceptual scoring of cloze entries differentially advantages more able readers. Language Testing, 28(1):127–144.

PanSALB. 2021. The status of Afrikaans as an indigenous South African language. Accessed: 2026-02-16.

Denis Paperno, Germán Kruszewski, Angeliki Lazaridou, Ngoc Quan Pham, Raffaella Bernardi, Sandro Pezzelle, Marco Baroni, Gemma Boleda, and Raquel Fernández. 2016. The LAMBADA dataset: Word prediction requiring a broad discourse context. In Proceedings of the 54th Annual Meeting of the Association for Computational Linguistics (Volume 1: Long Papers), pages 1525–1534, Berlin, Germany. Association for Computational Linguistics.

Fabio Petroni, Tim Rocktäschel, Sebastian Riedel, Patrick Lewis, Anton Bakhtin, Yuxiang Wu, and Alexander Miller. 2019. Language models as knowledge bases? In Proceedings of the 2019 Conference on Empirical Methods in Natural Language Processing and the 9th International Joint Conference on Natural Language Processing (EMNLP-IJCNLP), pages 2463–2473, Hong Kong, China. Association for Computational Linguistics.

Daniele Puccinelli, Silvia Demartini, and Pier Luigi Ferrari. 2021. Tackling Italian University assessment tests with transformer-based language models. In Proceedings of the Eighth Italian Conference on Computational Linguistics (CLiC-it 2021), pages 404–409, Milan, Italy. CEUR Workshop Proceedings.

Peng Qi, Yuhao Zhang, Yuhui Zhang, Jason Bolton, and Christopher D. Manning. 2020. Stanza: A Python natural language processing toolkit for many human languages. In Proceedings of the 58th Annual Meeting of the Association for Computational Linguistics: System Demonstrations, pages 101–108, Online. Association for Computational Linguistics.

Alec Radford, Jeffrey Wu, Rewon Child, David Luan, Dario Amodei, and Ilya Sutskever. 2019. Language models are unsupervised multitask learners. OpenAI Technical Report.

Colin Raffel, Noam Shazeer, Adam Roberts, Katherine Lee, Sharan Narang, Michael Matena, Yanqi Zhou, Wei Li, and Peter J. Liu. 2020. Exploring the limits of transfer learning with a unified text-to-text transformer. Journal of machine learning research, 21(1).

SADiLaR Language Resource Repository. Search results for Afrikaans. Accessed: 2026-02-17.

Emily Sadlier-Brown, Millie Lou, Miikka Silfverberg, and Carla Kam. 2024. How useful is context, actually? Comparing LLMs and humans on discourse marker prediction. In Proceedings of the Workshop on Cognitive Modeling and Computational Linguistics, pages 231–241, Bangkok, Thailand. Association for Computational Linguistics.

C. Shain, C. Meister, T. Pimentel, R. Cotterell, and R. Lévy. 2024. Large-scale evidence for logarithmic effects of word predictability on reading time. Proceedings of the National Academy of Sciences, 121.

Stanford NLP Group. 2024. Model performance - Stanza. Accessed: 19 February 2026.

W. L. Taylor. 1953. "Cloze procedure": A new tool for measuring readability. Journalism Quarterly, 30:415–433.

Sowmya Vajjala. 2022. Trends, limitations and open challenges in automatic readability assessment research. In Proceedings of the Thirteenth Language Resources and Evaluation Conference, pages 5366–5377, Marseille, France. European Language Resources Association.

Sowmya Vajjala and Ivana Lučić. 2018. OneStopEnglish corpus: A new corpus for automatic readability assessment and text simplification. In Proceedings of the Thirteenth Workshop on Innovative Use of NLP for Building Educational Applications, pages 297–304, New Orleans, Louisiana. Association for Computational Linguistics.

Virtuele Instituut vir Afrikaans (VivA). Korpusportaal: Oop (explore corpus). Accessed: 2026-02-17.

Rodrigo Wilkens, Patrick Watrin, Rémi Cardon, Alice Pintard, Isabelle Gribomont, and Thomas François. 2024. Exploring hybrid approaches to readability: experiments on the complementarity between linguistic features and transformers. In Findings of the Association for Computational Linguistics: EACL 2024, pages 2316–2331, St. Julian's, Malta. Association for Computational Linguistics.

Qizhe Xie, Guokun Lai, Zihang Dai, and Eduard Hovy. 2018. Large-scale cloze test dataset created by teachers. In Proceedings of the 2018 Conference on Empirical Methods in Natural Language Processing, pages 2344–2356, Brussels, Belgium. Association for Computational Linguistics.

## A. Mchoro wa awali wa mtawanyiko

Kielelezo cha 4 kinaonyesha mchoro wa mtawanyiko katika Kielelezo cha 3 bila mtikiso wowote ili kuboresha taswira. Ikiwa idadi kubwa ya washiriki wa binadamu waliruka kipengele, kipengele hicho hakikuweza kuchorwa, na matokeo yake ni idadi ndogo ya visa vilivyochorwa kuliko idadi ya jumla ya vitu vya kujaza nafasi.

p13-01.png

Kielelezo cha 4: Mchoro wa awali wa mtawanyiko: Ulinganisho wa uwezekano wa LM (afRoBERTa) na wa kibinadamu uliokusanywa kwa vipengele vilivyopangwa. Mstari mweusi unaashiria pointi ambapo kundi la kibinadamu lililokusanywa na LM vinatoa uwezekano sawa kwa utabiri wao wa juu-1 husika.

## B. Matrix ya Mkanganyiko

Kielelezo cha 5 kinaonyesha matrix ya mkanganyiko kwa Wafafanuzi 1 na 2. Inaonyesha mwelekeo wa jumla, unaoonekana pia kwa wafafanuzi wengine, kwamba wafafanuzi mara nyingi walikubaliana kuhusu ukali wa jumla au ukaribu wa ulinganifu, lakini si mara zote kuhusu kiwango halisi cha mpaka kati ya kategoria jirani.

p13-02.png

Kielelezo 5: Matriksi ya kuchanganyikiwa kwa ufafanuzi na Wafafanuzi 1 na 2 (Cohen's κ<sub>w</sub> ya jozi = 0.64), ikionyesha kuchanganyikiwa kidogo na makundi yanayofuatana.

p14-01.png

Jedwali la 7: Maelekezo ya ziada kwa wafafanuzi.

## C. Maelekezo ya kina ya ufafanuzi

Jedwali la 7 linaonyesha maelekezo ya kina zaidi ya ufafanuzi kwa kila kategoria ambayo yalitolewa kwa wafafanuzi wanne.

## D. Matokeo ya kina ya XPOS

Jedwali la 8 linaonyesha ulinganisho kati ya utendaji wa LM na binadamu kwa kila lebo ya XPOS.

p14-02.png

Jedwali la 8: Uchambuzi wa XPOS kwa usahihi wa LM na binadamu. Miundo kamili ya vifupisho inapatikana hapa: https://www.sketchengine.eu/afrikaans-part-of-speech-tagset/
