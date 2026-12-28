> Machine translation (sw) of "A corpus-based approach to identifying stopwords in multiple languages" by Bronwyn Bowles-King, Tanja Gaustad, Muzi Matfunjwa, Nomsa Skosana, Benito Trollip, Michelle White, Menno Van Zaanen, https://upjournals.up.ac.za/index.php/dhasa/article/view/7691, licensed Creative Commons Attribution-ShareAlike 4.0 International (https://creativecommons.org/licenses/by-sa/4.0/). Translation by Ernst van Gassen (Arktos AI Lab), made with open models (fix-qwen3.6-27b, glossary, madlad-7b, opus-mt, qwen3.6-27b); checked against the original by automated review, and sentences with errors were replaced by another open-model translation; not reviewed by a human; changes were made.

## Njia inayotegemea korasi ya kutambua maneno ya kusimamisha katika lugha nyingi

Bronwyn Bowles-King, Tanja Gaustad, Muzi Matfunjwa, Nomsa Skosana, Benito Trollip, Michelle White, Menno Van Zaanen

**Taasisi**  
Bronwyn Bowles-King1, Tanja Gaustad2, Muzi Matfunjwa1, Nomsa Skosana1,  
Benito Trollip1, Michelle White1, Menno van Zaanen1  
1South African Centre for Digital Language Resources, Potchefstroom, South Africa  
2Centre for Text Technology, North-West University, Potchefstroom, South Africa  
Correspondence: 

## Muhtasari

Maneno ya kusimamisha kwa ujumla huchukuliwa kuwa ya kawaida, maneno yanayotokea mara nyingi ambayo hubeba habari ndogo ya semantiki, na mara nyingi huchujwa wakati wa usindikaji wa awali, kwa mfano, ili kuokoa nguvu ya kompyuta, kuboresha utendaji wa mfano, au kusaidia uchambuzi uliolenga. Hata hivyo, si lugha zote zina orodha ya maneno ya kusimamisha yanayopatikana kwa urahisi. Utafiti huu hutambua vipengele vya takwimu vya maneno katika korasi za matumizi ya jumla ili kutathmini orodha za maneno ya kusimamishwa za Afrikaans, Kiingereza, isiZulu, na Sesotho zinazopo. Tunazingatia kama vipengele vya maneno ya kusimamishwa vinatofautiana kwa lugha hizi ikilinganishwa na vipengele vinavyotumika kawaida kutambua maneno ya kusimamishwa ya Kiingereza, kama vile urefu wa neno, marudio ya neno, marudio ya hati, na mchanganyiko wa vipengele hivi. Ingawa maneno ya kusimamishwa yanapatikana kila mahali katika korasi, ni kundi dogo sana la idadi ya maneno tofauti. Usambazaji huu usio wa usawa unaleta changamoto katika uundaji wa takwimu kwa sababu unaelekeza kiainishi kwa kundi kubwa zaidi la maneno ya maudhui. Kwa hivyo tulitumia urejeshaji wa logiti wa elastic net pamoja na uondoaji vipengele kwa vipengele 25. Utofautishaji bora zaidi wa madarasa ulipatikana kwa kutumia mfano uliopunguzwa wa vigezo vitatu ikiwa ni pamoja na urefu wa neno, wingi wa neno la logi, na wingi wa hati ya logi, na AUCs kati ya 98.20 na 99.99 kwa lugha nne. Uthibitisho wa nje ya fold kwa mfano huu wa msingi ulionyesha ushabaha mdogo (0.87–6.14) na alama za F1 (1.73–11.53), lakini kumbuko tambuzi kubwa (91.36–100.00). Utafiti wetu unapendekeza kuwa vipimo hivi vitatu vya takwimu kwa utambuzi wa maneno ya kusimamishwa vinatenda kwa usawa katika lugha lengwa, bila kujali tahajia au ukubwa wa korasi, na vinaonyesha uwezo wa kuchuja maneno ya kusimamishwa yanayoweza kuchaguliwa kwa ajili ya utathmini na uteuzi uliofuata.

## 1 Utangulizi

Kiasi kikubwa cha utafiti wa Humaniti za Kidijitali (DH) hutumia maandishi kama kitu chake kuu cha uchunguzi, iwe kwa uchambuzi wa kiasi au wa ubora. Ili kutumia mbinu za kidijitali, maandishi haya yanahitaji kupatikana katika muundo wa kidijitali na vyema yakaandaliwa kwa mbinu za kidijitali. Taaluma nyingine, kama vile isimu ya korasi, isimu ya kompyuta, na uchakataji wa lugha asilia (NLP), pia zina utamaduni wa muda mrefu wa kufanya kazi na maandishi ya kidijiti. Mojawapo ya mbinu zinazotumika katika nyanja hizo za utafiti ni matumizi ya orodha za stopword. Katika kazi nyingi za isimu ya korasi na NLP, maneno ya kusimamisha yanatolewa kutoka kwenye maandishi ili kupunguza athari ya kupotosha ya maneno ya mara nyingi. Kwa kuwa ni maneno ya mara nyingi yanayobeba habari ndogo za semantiki au za kipekee, hayachangii mengi kwa maudhui na mara nyingi huchujwa wakati wa kuchakata awali. Kwa hiyo, orodha za maneno ya kusimamisha ni sharti kwa uchunguzi tofauti wa korasi au kazi za NLP za mstari wa chini kama vile Utafutaji wa Habari. Hata hivyo, orodha za maneno ya kusimamisha zinategemea lugha. Kuunda orodha kama hiyo kwa lugha ambayo bado haina orodha kama hiyo kunaweza kusikika kama kazi rahisi kidhana, lakini kutambua maneno ya kusimamisha kwa otomatiki si tatizo lililotatuliwa.

Katika juhudi za kujenga mbinu inayoweza kutumika tena ya kutolea orodha ya maneno ya kusimamisha kutoka kwa maandishi, tutatumia korasi zinazopatikana kwa urahisi kukokotoa vipengele maalum vya msingi wa maneno kwa lugha chache. Kiingereza, kupitia korasi ya Brown, itatumika kama lugha ya marejeleo kutambua vipengele muhimu vya maneno ya kusimamisha. Kwa kujaribu na kutathmini mchanganyiko tofauti wa vipengele vilivyochaguliwa, tunatarajia kupata uelewa wa takwimu gani za msingi wa maneno zinazotambua kwa usahihi zaidi maneno ya kusimamisha. Baada ya hayo, vipengele vilevile vitatumika kwa korasi za Afrikaans, isiZulu, na Sesotho (katika umbo la data ya Wikipedia) kujaribu uwezo wa kutumia tena vipengele vilivyotambuliwa vya maneno ya kusimamisha kwa lugha hizo hata kama zina korasi za ukubwa tofauti na tahajia inayobadilika. Lengo la mwisho ni kubaini kama vipimo vinavyofanikiwa havitegemei lugha au vinatofautiana kwa kila lugha au familia ya lugha, na kama utambuzi wa maneno ya kusimamisha kwa njia ya otomatiki unawezekana kwa lugha zilizochunguzwa.

## 2 Usuli

## 2.1 Utafiti uliopita kuhusu maneno ya kusimamisha

Kwa ujumla, neno la kusimamisha ni neno ambalo linatolewa wakati wa kufanya kazi na konkodansi za korasi au orodha za marudio. Kwa hivyo, maneno ya kusimamisha ni maneno ya kawaida ambayo yanahitajika kuunda sentensi sahihi kwa kiwango cha sintaksia, lakini hayachangii sana kwa maudhui ya sentensi. Kwa mfano, maneno kama "the" na "is" yanaonekana kutoa habari ndogo kwa maana ya sentensi ikilinganishwa na maneno ya maudhui kama "computer" au "bicycle". Kwa ujumla, hayachangii sana kwa maana ya asili au sifa nyingine za kutofautisha maandishi (Turki et al., 2024). Ingawa neno la kusimamisha ni istilahi ambayo wakati mwingine hutumika kwa kupitia tu kama ingekuwa na ufafanuzi uliopatikana kwa makubaliano ya kimataifa, hali hiyo si kweli. Maana ya istilahi ya neno la kusimamisha inaweza kutoka kuwa sawa na neno la kundi funge la kisarufi (Gandotra na Arora, 2018; Kucukyilmaz na Akin, 2024) hadi maneno yenye maudhui madogo ya msamiati au hakuna kabisa (Lo et al., 2005; Sarica na Luo, 2021), au kwa urahisi maneno mafupi yanayotokea mara nyingi (Fox, 1989; de Keyser, 2012).

Ufafanuzi wa maneno ya kusimamisha hutofautiana kulingana na malengo ya utafiti na sifa za korasi, na hakuna orodha moja ya maneno ya kusimamisha yenye uwezo wa kutumika kwa hali zote. Kukubali utegemezi huu wa muktadha, mbinu yetu haitafuti orodha ya jumla ya marejeleo ya maneno ya kusimamisha kwa lugha zinazochunguzwa. Badala yake, tunathmini jinsi vipengele vya takwimu vinavyoweza kuwa na faida katika kusaidia kuendeleza orodha za maneno ya kusimamisha ambazo zimeandaliwa kwa kujitegemea.

Kama mfano wa njia mbalimbali ambazo neno hili limeelezewa na watafiti, Wilbur na Sirotkin (1992, uk. 45) wanafafanua neno la kusimamisha (katika muktadha wa uwanja wa utafutaji wa habari) kutoka kwa mtazamo wa vitendo, wa uwezekano, na wa maandishi kuwa na "uwezekano sawa wa kutokea katika hati zisizo na uhusiano na swali kama vile katika hati zinazohusiana na swali". Katika muktadha wa lugha inayozungumzwa, Saal na Fourie (2021, uk. 1120) hurejelea maneno ya kusimamisha kwa maana zaidi ya ubora kama maneno ya kujazia ambayo husaidia wazungumzaji kutengeneza mawazo yao na kama "verbleek" [imepunguzwa rangi].

Kuzingatia mara ngapi maneno ya kusimamisha hutumika, ni busara kuhitimisha kwamba yana sifa fulani pamoja na athari za vitendo. Watafiti, kama vile Kaur na Buttar (2018) au Lo et al. (2005), mara kwa mara huyafafanua kwa kile ambacho hayana, yaani, kama maneno ambayo peke yake hayaonyeshi mada ya maandishi. Hii ni kweli angalau kwa maneno ya kusimamisha ya matumizi ya jumla. Kuchunguza orodha kutoka lugha mbalimbali, kama vile orodha ya Porter (2001) "Snowball" au seti ya data ya stopwords ya ISO (Diaz, 2016), inaonyesha ishara ndogo ya mada. Kutokana na kuwa na tabia ya kubeba uzito mdogo wa semantiki na mara nyingi hupatikana katika nyaraka nyingi, bila kujali madhumuni au aina, stopwords huathiri michakato ya utafutaji wa habari na lazima zishughulikiwe kwa ufanisi (Kaur na Buttar, 2018).

Makrehchi na Kamel (2008) wanaeleza kuwa kuna aina mbili za maneno ya kusimamisha: jumla na uwanja maalum. Maneno ya kusimamisha ya jumla ni maalum kwa lugha na yanatumika katika muktadha au aina mbalimbali, wakati maneno ya kusimamisha maalum kwa eneo yanahusiana na uwanja maalum (angalia pia Ladani na Desai (2020); Sarica na Luo (2021)). Maneno ya kusimamisha yanaweza kutambuliwa kwa mikono au kuchaguliwa kulingana na uchunguzi wa moja kwa moja na hukumu ya mtafiti. Hasa zaidi, yanaweza kubainishwa na kuainishwa kiisimu, kulingana na makundi ya kisarufi, ya msamiati na ya semantiki, kama inavyofaa kwa data ya utafiti (Ladani na Desai, 2020), na hii imechanganywa kwa ufanisi na uainishaji wa aina za maneno kwa otomatiki (Matrane et al., 2025; Van Huyssteen, 2021). Katika mazoezi, njia tofauti mara nyingi huunganishwa, na hatua ya mwisho inahusisha tathmini na idhini na mzungumzaji asilia au mtaalamu wa lugha, mbinu inayoungwa mkono na watafiti wanaofanya kazi katika muktadha mbalimbali (Agbeyangi, 2026; Dubit na Lamar, 2024; Emezue et al., 2023; Muhammad et al., 2023).

Ferilli (2021) anasema kuwa, kwa korasi fulani, masafa ya neno (TF), idadi ya mara ambazo neno hutokea katika hati, na masafa ya hati (DF), idadi ya hati ambazo neno hutokea, ni njia mbili za takwimu za msingi zinazoweza kutoa matokeo yanayokubalika kwa utambuzi wa maneno ya kusimamisha, hata kwa korasi ndogo na lugha zenye rasilimali chache. Mbinu za takwimu zinazotegemea Sheria ya Zipf pia zinaweza kujumuisha masafa ya neno yaliyosawazishwa (NTF), masafa kinyume ya hati (IDF), na masafa ya neno-masafa kinyume ya hati (TF-IDF) (Ladani na Desai, 2020). TF-IDF imeripotiwa kama kipimo cha ufanisi katika lugha kwa sababu inatambua maneno ya kila mahali ambayo yana uwezekano wa kuwa wagombea wazuri wa stopword (Achsan et al., 2023; Bashir et al., 2024; Thu na Supnithi, 2023). Hata hivyo, watafiti wengine wamechunguza njia mbadala zinazotegemea masafa ya neno, ikiwa ni pamoja na Van Zaanen na Witzlack-Makarevich (2025), waliochunguza maneno ya kusimamisha kwa Khoekhoe, lugha yenye rasilimali chache inayozungumzwa Kusini mwa Afrika (angalia pia Dubit na Lamar (2024)).

Kuna njia za kihesabu za kisasa zaidi kadhaa za kubainisha maneno ya kusimamisha, pamoja na kujaribu sifa zake na kubainisha ufanisi wake, ikiwa ni pamoja na matumizi ya sifa za grafu ya mtandao wa maneno (Ali et al., 2024), takwimu za uwezekano kama vile entropy (Lo et al., 2005), au usambazaji wa Poisson (Baradad and Mugabushaka, 2015). Ingawa njia hizi zinazohitaji uwezo mkubwa wa kihesabu zimefanikiwa katika lugha zenye rasilimali nyingi, uwezo wao wa kuhamishiwa kwa lugha zenye rasilimali chache na za aina tofauti kitipolojia bado ni changamoto ambayo haijatatuliwa. Hasa, viwango vya marudio, usambazaji wa hati, na usawa wa tahajia vinaweza kutofautiana sana kati ya lugha. Kutathmini jinsi sifa za takwimu za maneno ya kusimamisha zinavyofanya kazi katika mofolojia tofauti za lugha za Kusini mwa Afrika ni muhimu katika maendeleo ya teknolojia mpya za lugha.

## 2.2 Maneno ya kuzuia katika lugha za Afrika Kusini na lugha nyingine zenye rasilimali chache

Utafiti uliojikita kwenye maneno ya kusimamisha kwa lugha za Afrika Kusini ni mdogo, si lazima ujikite kwenye lugha rasmi (Van Zaanen na Witzlack-Makarevich, 2025), na, kwa kiwango fulani, umepitwa na wakati (Taljard na De Schryver, 2002). Katika hali nyingi, maneno ya kusimamisha hutajwa tu kwa kupita na huondolewa kutoka kwenye korasi kabla ya kuchunguzwa au kuchambuliwa (Oriola and Kotzé, 2020; Saal and Fourie, 2021).

Emezue et al. (2023) wanaelezea mradi wa African Stopwords unaolenga kuchunguza, kuendeleza, na kuratibu orodha za stopwords kwa lugha za Kiafrika. Mradi huu unalenga kutatua upungufu wa rasilimali za maneno ya kusimamisha zilizosanifiwa kwa lugha za Afrika zenye rasilimali chache na kupendekeza mbinu ya kimfumo inayohusisha ukusanyaji wa data mbalimbali za lugha moja kutoka maeneo mbalimbali, utambuzi wa moja kwa moja wa maneno yanayoweza kuwa ya kusimamisha kwa kutumia mbinu za takwimu kama vile TF-IDF, entropi, faida ya taarifa, na tofauti ya Kullback–Leibler, ikifuatiwa na tathmini ya kibinadamu ili kuthibitisha ufaafu wa kiisimu wa maneno yaliyotambuliwa. Mradi pia unatarajia kuunganisha rasilimali zitakazopatikana katika zana zilizopo za NLP kama vile NLTK au kuendeleza kifurushi maalum cha Python. Kazi hii ni muhimu kwa lugha za Afrika kwa sababu inaonyesha mbinu wazi na ya ushirikiano katika maendeleo ya maneno ya kusimamisha, ikiunganisha mbinu za kompyuta zinazotegemea marudio na uthibitisho wa lugha wa kibinadamu, na michango ya jamii. Tangu kuanzishwa kwake, mradi huu umekusanya orodha za maneno ya kusimamisha kwa lugha za Afrikaans, Hausa, isiZulu, Kinyarwanda, Kirundi, Kiswahili, Kiingereza cha Pijini cha Nigeria, Sesotho, Somali, na Yorùbá, wakati rasilimali zilizopendekezwa kwa lugha za Amharic, Igbo, na Shona hazipatikani wakati wa kuandika. Mradi huo unatumia mbinu ya programu huria kupitia hazina yake ya GitHub ya African Stopwords, ambayo inatoa orodha za maneno ya kusimamisha maalum kwa lugha, hati za uchimbaji, mwongozo wa michango, na jukwaa la majadiliano ambapo watafiti wanaweza kujadili wagombea wa maneno ya kusimamisha yanayoweza kuwa na mgogoro, pamoja na kupanua, kukagua, na kuboresha orodha za maneno ya kusimamisha kwa lugha za Afrika zenye rasilimali chache. Kwa kusikitisha, mradi huu hauonekani kuwa wenye utendaji kwa sasa.

Van Zaanen na Witzlack-Makarevich (2025) walichunguza jinsi ya kutengeneza orodha ya maneno ya kusimamisha kwa lugha ya Khoekhoe kwa kutumia mifumo ya masafa ya maneno katika aina tofauti za maandishi. Korasi mbili zilitumika: korasi ya Khoekhoe yenye aina sita (mazungumzo, hadithi, elimu, mchanganyiko, habari, na dini) na Korasi ya Brown (Kučera na Francis, 1967) kama korasi ya marejeleo ya Kiingereza. Kwa kila aina, watafiti waliorodhesha maneno kwa wingi na kuchagua maneno N ya juu. Kiwango cha kuingiliana kati ya orodha za aina maalumu kilipimwa kwa kutumia kigezo cha Jaccard, badala ya TF-IDF ya jadi. Utafiti ulionyesha kuwa zote mbili, kigezo cha korasi (Kiingereza dhidi ya Khoekhoe) na jozi ya aina (aina mbili zinazolinganishwa) ziliathiri kwa hali ya takwimu mwingiliano wa maneno mara kwa mara, na korasi ikichukua sehemu kubwa ya tofauti kuliko jozi ya aina. Wakati Kiingereza kinaonyesha kiwango cha juu cha kuingiliana katika maneno ya mara kwa mara katika aina mbalimbali, Khoekhoe ilionyesha kiwango cha chini cha kuingiliana. Van Zaanen na Witzlack-Makarevich (2025) wanapendekeza kwamba tofauti hii inaweza kuwa na uhusiano na sifa za kitipolojia (aina ya lugha) za Khoekhoe, na kufanya utambuzi wa maneno ya kusimamisha kupitia mbinu zinazotegemea masafa kuwa changamoto zaidi. Imeangaziwa kuwa ingawa masafa ya maneno yanaweza kuchangia katika maendeleo ya orodha za maneno ya kusimamisha, kutegemea masafa pekee huenda kusitoshe kwa Khoekhoe, na mbinu za ziada zinaweza kuhitajika ili kutengeneza orodha yenye ufanisi ya maneno ya kusimamisha kwa lugha hii yenye rasilimali chache.

## 2.3 Mazingira ya lugha

Kama ilivyojadiliwa katika Sehemu 2.1, kuna ufafanuzi mwingi wa maneno ya kusimamisha pamoja na njia mbalimbali za kuwatambua. Lugha za Afrika Kusini hutoa mwelekeo wa kuvutia zaidi wa uchunguzi. Zinawakilisha familia mbalimbali za lugha zenye sifa za lugha tofauti (Germanic, Sotho, Nguni, na wengine), lakini lugha hizi pia hutumia mitindo tofauti ya kuandika ya tahajia (kutenganisha dhidi ya kuunganisha), ambayo yote inaweza kuathiri jinsi bora ya kutambua maneno ya kusimamisha. Zaidi ya hayo, lugha za Afrika Kusini kwa ujumla huchukuliwa kuwa na rasilimali chache, maana yake idadi ya data zilizopo ni ndogo. Wakati wa kutumia njia za takwimu zinazotegemea data, rasilimali chache zinaweza kuwa changamoto ya ziada.

Mbali na Kiingereza, uchunguzi wa sasa unajumuisha tatu kati ya lugha rasmi kumi na mbili za Afrika Kusini:

Afrikaans, ambayo ni lugha ya Kigermaniki (ya kuchanganya mofimu) inayofanana na Kiingereza, lakini yenye uundaji wa maneno ambatani unaotumika sana;

isiZulu, lugha ya Nguni yenye mchanganyiko mkubwa wa viambishi na mtindo wa kuandika unaounganisha maneno, jambo ambalo linamaanisha kuwa maneno huwa marefu zaidi, yanatokea mara chache, na yana muundo mgumu zaidi wa kimorfolojia;

Sesotho, lugha ya Sotho yenye tahajia ya kutenganisha, na kusababisha maneno mengi mafupi, yenye utata mkubwa.

Kwa kutumia vipimo vya takwimu vinavyofanana na mchanganyiko wa vipimo hivyo kwa lugha hizi tofauti, tunaamini tutaweza kutambua mikakati inayofanikiwa ya kutambua maneno ya kusimamisha (stopwords) katika lugha zote hizi zinazotofautiana kwa kiwango kikubwa cha lugha.

## 3 Mbinu

Lengo la utafiti huu ni kusaidia kuendeleza orodha za stopword kwa lugha ambazo bado hazina orodha kama hizo. Hapa, tunaangalia kama vipengele vilivyochukuliwa kutoka kwenye korasi vinaweza kusaidia katika kutambua (angalau, orodha ya awali ya) maneno ya kusimamisha. Ili kutathmini mbinu yetu, tunatumia orodha za maneno ya kusimamisha zilizopo, na ili kuelewa vizuri zaidi athari za sifa za tahajia pamoja na sifa za lugha kwa manufaa ya vipengele, tunajaribu mbinu yetu kwenye lugha nne tofauti, yaani Kiingereza (kwa tathmini za awali), Afrikaans, isiZulu, na Sesotho (angalia Sehemu 2.3 kwa maelezo zaidi). Tunaanza na korasi ya marejeleo ya jumla na orodha ya maneno ya kusimamisha zilizopo kwa kila lugha na kuchukua vipengele vya takwimu vya maneno (urefu wa neno, TF, NTF, DF, IDF, thamani zilizobadilishwa kwa logarithimu za vipimo hivi, na aina mbalimbali za TF-IDF). Kulingana na vipengele hivi, tunafunza mifano ya takwimu kutambua maneno ya kusimamisha kiotomatiki. Kisha tunatathmini mifano dhidi ya orodha za maneno ya kusimamisha zilizopo ili kubaini vipengele gani vinachangia zaidi katika utambuzi wa maneno ya kusimamisha.

## 3.1 Data

## 3.1.1 Korasi

Kwa Kiingereza, Brown Corpus (Standard Corpus of Present-Day Edited American English) ilitumika kuhesabu vipengele. Ilikuwa korasi ya maandishi ya jumla ya kwanza inayoweza kusomwa na kompyuta, iliyotengenezwa na Kučera na Francis (1967). Ina maneno 933,698 (baada ya kuchuja alama za uakifishaji na maneno yenye namba) ya maandishi yaliyohaririwa ya Kiingereza cha Marekani yaliyochapishwa mwaka wa 1961 na inashughulikia aina kumi na tano, kwa mfano, ripoti za vyombo vya habari, tahariri, dini, ujuzi na burudani, na hadithi za kisayansi. Data ya korasi imegawanywa katika hati 500 zenye wastani wa maneno 1867.4 (mkengeuko wa kawaida (SD): 57.4) yaliyochujwa. Ingawa ni korasi ya zamani, muundo wake unaruhusu kupima toleo tofauti za TF-IDF zinazohitaji data ya kiwango cha hati inayohusishwa na takwimu za neno (kama ilivyoelezwa katika Sehemu 3.2).

Kwa ajili ya lugha tatu za Afrika Kusini, tulitoa makala kutoka kwenye nyaraka ya Wikipedia ya 2025. Wikipedia ni kamusi elezo ya ushirikiano ambayo inashughulikia dhana mbalimbali na maeneo, na inapatikana kwa binadamu na kompyuta. Hii inafanya iwe korasi bora ya matumizi ya jumla (Mehdi et al., 2017). Kila makala huchukuliwa kama hati binafsi. Makala yalichujwa kutoka kwenye toleo la XML, kubadilishwa kuwa hati za maandishi rahisi za UTF-8, na alama ya uakifishaji na nambari ziliondolewa. Jedwali 1 linatoa muhtasari wa korasi nne, ikiwa ni pamoja na chanzo chao, lugha, idadi ya hati zilizojumuishwa, jumla ya hesabu ya maneno, na wastani na SD kwa idadi ya maneno kwa kila hati.

## 3.1.2 Orodha za maneno ya kusimamisha kwa tathmini

Ili kutathmini ufanisi wa sifa tofauti na mchanganyiko wa sifa kwa kutambua maneno ya kusimamisha yanayoweza kuwepo, tunatumia orodha za maneno ya kusimamisha zilizopo kama data ya kiwango cha dhahabu. Kwa Kiingereza, tulichagua kutumia orodha ya kawaida ya maneno ya kusimamisha ya NLTK yenye istilahi 127 (Bird et al., 2009), rasilimali inayotumika sana katika jamii ya NLP.

Jedwali 1: Muhtasari wa korasi zilizotumika, idadi ya jumla ya hati, maneno kwa kila korasi, na wastani na SD ya idadi ya maneno kwa kila hati (baada ya kuondoa alama za uakifishaji na maneno yenye nambari) kwa kila moja ya lugha.

p05-01.png

Jedwali 2: Muhtasari wa idadi ya maneno kwenye orodha za maneno ya kusimamisha zilizotumika kwa ajili ya tathmini katika majaribio yetu kwa kila lugha na chanzo.

p05-02.png

Kama ilivyojadiliwa katika Sehemu ya 2.2, hakuna orodha nyingi za stopword zinazopatikana kwa lugha za Afrika Kusini. Mkusanyiko mmoja wa orodha za maneno ya kusimamisha kwa lugha za Afrika Kusini ni ule uliokusanywa na Tatman (2017) ukitumia African Storybook Project kama korasi ili kutoa orodha za masafa na kutambua maneno ya kusimamisha (pia inarejelewa katika Emezue et al. (2023)). Kwa bahati mbaya, hakuna maelezo zaidi yaliyotolewa juu ya vigezo vilivyotumika kuongeza neno kwenye orodha ya stopword. African Storybook ina vitabu vya hadithi za picha za watoto vinavyolenga kuboresha kujua kusoma na kuandika mapema. Hii inaweza kuzuia utofauti na utajiri wa msamiati wa korasi ya chanzo. Orodha zinazotokana zina idadi ndogo ya maneno ya kusimamisha: 51 kwa Afrikaans, 31 kwa Sesotho, na 29 kwa isiZulu (angalia Jedwali 2).

Kuhusu Afrikaans, Van Huyssteen (2021) anatoa chanzo mbadala lenye aina nne tofauti za orodha za maneno ya kusimamisha zilizotokana na korasi ya Taalkommissie (Taalkommissie van die Suid-Afrikaanse Akademie vir Wetenskap en Kuns, 2011), korasi iliyotengenezwa kwa njia ya utaratibu yenye maneno milioni 60 yanayojumuisha aina na maeneo mengi tofauti. Vigezo vya uteuzi vilivyotumika kutambua maneno ya kusimamisha vinajumuisha, miongoni mwa vingine, urefu wa neno, marudio ya neno, taarifa za aina za maneno, na thamani ya Zipf, pamoja na uteuzi wa kiubora. Kama orodha ya ziada ya tathmini, tunatumia orodha kamili ya maneno 253 ya kusimamisha ya Van Huyssteen (2021), ambayo inajumuisha baadhi ya istilahi zisizo za Kiafrikaans.

## 3.2 Mpangilio wa majaribio na vipengele

Majaribio yaliyoelezewa hapa yanajumuisha hatua mbili. Kwanza, kwa kila neno katika korasi, tunahesabu vipengele 25, yaani vipengele kuu tisa kama vilivyoorodheshwa katika Jedwali 3 na mazao ya kuzidisha kumi na sita ya jozi za vipengele vya masafa ya neno (tf_n, tf_l, ntf_n, na ntf_l) na masafa ya hati (df, log_df, idf, na log_idf) kama vipimo vya mwingiliano. Pamoja na vipengele, tunajumuisha taarifa kuhusu kama neno linaweza kupatikana katika orodha ya maneno ya kusimamisha inayochunguzwa kama kigeu lengwa. Pili, tunatengeneza mifano ya regresheni ya logistiki kwa kutumia vipengele hivi. Kubadilisha vipengele vinavyotumika na kutumia regresheni ya logistiki ya mtandao wa elastiki (Zou and Hastie, 2005) inatuwezesha kujaribu michango (au ufanisi) wa vipengele tofauti katika kutambua maneno ya kusimamisha. Kipimo cha tathmini kilichotumiwa mwanzoni ni Eneo Chini ya Mzingo wa Sifa za Uwezo wa Kupokea (AUC), ambayo hutoa ishara ya uwezo wa mfano wa uainishaji kutofautisha kati ya madarasa, katika kesi hii, kutenganisha maneno ya kusimamisha kutoka maneno yasiyo ya kusimamisha (Fawcett, 2006). Hata hivyo, baada ya kupata vipengele vinavyofaa zaidi, tunatoa ushabaha, kumbuko tambuzi, na alama za F1 za kina zaidi za mifano yenye utendaji bora.

Baada ya kutambua mfano wenye ufanisi zaidi, tunalinganisha pia matokeo ya mifano yenye vipengele vilevile kwenye lugha tofauti. Hii inatoa ufahamu kuhusu uthabiti wa vipengele kati ya lugha.

## 3.3 Uchaguzi wa sifa kwenye data ya Kiingereza

Mchakato wa uteuzi wa sifa unajumuisha awamu mbili. Kwanza, tunachambua mifano yote kwenye korasi ya Brown ya Kiingereza na orodha inayolingana ya maneno ya kusimamisha ya NLTK. Kulingana na matokeo ya uchambuzi huu, tunatumia mipangilio ya mifumo bora (kulingana na data ya Kiingereza) kwenye korasi tatu za lugha za Afrika na orodha za maneno ya kusimamisha.

Kwa mifano ya Kiingereza, tulifanya mifano ya urejeshaji wa logiti wa mtandao wa elastic (ikiwa na vigezo vya mchanganyiko α vilivyowekwa kuwa 0.5) kutabiri hali ya maneno ya kusimamisha kulingana na orodha ya vipengele tisa vya athari kuu vilivyopanuliwa na vipengele kumi na sita vya mwingiliano (zao la vipengele nne vya marudio ya neno na vipengele nne vya marudio ya hati) (Jedwali 3). Vipengele vingi hivi vina uhusiano mkali na kila mmoja (collinear), kwa sababu ni mageuzi au upimaji upya wa masafa yale yale ya msingi, na vipengele vya mwingiliano ni mazao ya kuzidisha kwao. Regresheni ya elastic net inafaa kwa sababu sehemu ya ridge hupunguza vigawo vya vipengele vinavyohusiana pamoja na kuyafanya makadirio yao kuwa thabiti. Sehemu ya lasso inaweza kuweka vizigezo visivyohitajika kuwa sifuri. Kwa kuwa adhabu ya elastic net huathiriwa na kiwango cha vipengele, vipengele vyote husanifiwa ndani ya pakiti ya glmnet na kurudisha vigawo kwenye kiwango cha asili.

Jedwali 3: Muhtasari wa vipengele tisa vya athari kuu.

p06-01.png

Kwa kuwa maneno ya kusimamisha huunda sehemu ndogo tu ya maneno katika korasi (0.32%), uthibitishaji mtambuka wenye matabaka wa makunjo matano unatumika kudumisha uwiano wa darasa ndani ya kila kunjo, na uzito wa darasa kinyume na masafa unatumika wakati wa kufunza modeli ili kupambana na ukosefu wa usawa huu (Kuhn and Johnson, 2013). Makundi ya sifa yalilinganishwa kwa wastani wao wa AUC uliothibitishwa mtambuka katika mbegu kumi, kila mbegu ikizalisha mgawanyo tofauti wa makundi uliopangwa kwa nasibu; kwa kila mfano tulitumia kiwango cha juu cha wastani wa AUC uliothibitishwa mtambuka juu ya njia ya λ.

Mfano wa msingi wenye vipengele vyote tisa vya athari kuu unalinganishwa dhidi ya mfano kamili, ambao pia unajumuisha vipengele kumi na sita vya mwingiliano. Mfumo rahisi wa msingi unafanya kazi vizuri kidogo kuliko mfumo kamili katika AUC iliyothibitishwa kwa njia ya mseto (99.22 na 99.21, mtawalia). Uchunguzi wa vizidishi vilivyofaa unaonyesha kuwa mifumo yote miwili inakusanyika kwenye vipengele vya msingi vinavyofanana, hasa kipengele cha urefu wa neno, kipimo cha marudio, na kipimo cha marudio ya hati. (Vigawo vya mifano hiyo vinatolewa kwenye Jedwali 8 katika Kiambatisho A.) Mfumo kamili unagawanya ishara hii kwenye vipengele vya mwingiliano badala ya kufunua muundo wa ziada (ambayo inaweza kutokana na ukweli kwamba vipengele vya mwingiliano havitoi taarifa mpya za asili kuhusu vipengele vya athari kuu). Kwa kuzingatia hili, uchambuzi wa baadaye hutumia tu mfano wa msingi ulio na vipengele tisa vya athari kuu.

Kuzingatia vipengele tisa vya athari kuu, mchanganyiko sita wa vipengele hivi hulinganishwa, ikiwa ni pamoja na matoleo ghafi, yaliyosawazishwa, na yaliyobadilishwa kwa logarithimu ya vipengele vya masafa na masafa ya hati (angalia Jedwali 4). Utendaji wa utabiri ni thabiti sana katika mchanganyiko wote, na AUC ikiwa na anuwai ndogo kati ya 99.04 na 99.22. Mifumo inayojumuisha vipengele vilivyosawazishwa au vilivyobadilishwa kwa logarithm kwa kawaida inalingana au kuzidi kidogo vipengele vyao vya asili, hivyo kuchochea utafiti zaidi wa kupata seti ndogo zaidi ya vipengele inayobaki na utendaji sawa.

Ili kupata seti ndogo zaidi ya vipengele ambayo bado inafanya vizuri, michanganyiko mitano inalinganishwa: modeli tatu zenye vipengele viwili kila moja na modeli mbili zenye vipengele vitatu kila moja. Kama tunavyoweza kuona katika Jedwali 5, modeli ya vipengele vitatu ikiwa ni pamoja na urefu wa neno, masafa ya maneno ya logi, na masafa ya nyaraka za logi, inayojulikana kama modeli ya msingi, ilifanya sawa na modeli kuu ya vipengele tisa (AUC 99.20 dhidi ya 99.22) na toleo linalotumia masafa ya nyaraka kinyume badala ya toleo la logi (modeli core_idf 99.21). Kuondoa urefu (model tf_log_df_log) kulipunguza utendaji zaidi (AUC 99.10), jambo linalodokeza kwamba urefu unapaswa kuhifadhiwa.

Jedwali 4: Mchanganyiko sita wa viashiria vya athari kuu na AUC ya wastani.

p07-01.png

Jedwali 5: Mchanganyiko wa vipengele vilivyopunguzwa pamoja na wastani wa AUC.

p07-02.png

Jedwali 6: Wastani wa AUC iliyopatikana kwa uthibitishaji mtambuka kwa modeli kuu ikilinganishwa na modeli za msingi, kwa lugha.

p07-03.png

## 4 Matokeo, tathmini na majadiliano

Baada ya uteuzi wa vipengele kwenye data ya Kiingereza, sasa tunaripoti matokeo yetu. Kama ilivyoelezwa hapo juu, zote modeli kuu yenye vipengele kuu tisa na modeli ya msingi yenye vipengele vitatu vinavyotabiri zaidi vinafanya kazi vizuri na AUC 99.22 na 99.20 kwa Kiingereza na hivyo kufanikiwa kutambua maneno ya kusimamisha. Kwa Afrikaans, isiZulu, na Sesotho, modeli kuu (vipengele tisa) na modeli ya msingi (vipengele vitatu) ziliendeshwa kwa kulinganisha AUC. Modeli ya msingi ilifanya kazi sawa na modeli kuu katika lugha zote, tofauti ndogo katika wastani wa AUC (angalia Jedwali 6).

Matokeo ya AUC ya 99.99 kwa orodha ya maneno ya kusimamisha ya Afrikaans ya Tatman (2017) yaliyopatikana yanapaswa kutafsiriwa kwa uangalifu. Uchunguzi dhidi ya kiwango cha marudio cha korasi ulionyesha kuwa maneno 40 kati ya 50 ya kusimamisha yalikuwa ndani ya aina za maneno 150 zinazotokea mara nyingi zaidi, na maneno yaliyobaki ya kusimamisha yakisambazwa kwenye mkia mrefu (hadi kiwango cha 873). Kwa hivyo, orodha ya maneno ya kusimamisha haijaelezewa na kikomo kamili cha masafa, lakini kwa sababu imeelemea sana kuelekea maneno yanayotokea mara nyingi zaidi katika korasi, vipengele vinavyotokana na masafa vina uwezo mkubwa wa utabiri wa uanachama wa orodha. Utendaji huu wa karibu kamili haupaswi kutafsiriwa kama ushahidi wa kigezo cha maneno ya kusimamisha chenye mwelekeo zaidi; badala yake, inaelezea sifa za muundo wa orodha yenyewe.

Kwa kuwa kuna uchache wa maneno ya kusimamisha katika data, kipimo cha AUC peke yake si kiashiria bora cha ufanisi. Hivyo, tathmini za nje ya kunjo zilizopachikwa (nested) za modeli ya msingi yenye vipengele vitatu huendeshwa. Kwa kila moja ya mbegu kumi zisizo na utaratibu, maneno yaligawanywa kuwa makunjo matano ya nje yenye matabaka. Ndani ya kila kunjo ya nje, λ ilichaguliwa kwa kutumia uthibitishaji mtambuka wa ndani wenye kunjo tano kwenye data ya mafunzo pekee, na utabiri ulitengenezwa kwa kunjo lililotengwa. Utabiri huu uliunganishwa ili kupata uwezekano mmoja wa nje ya foldi kwa neno kila mbegu. ROC-AUC, ushabaha, kumbuko tambuzi na alama ya F1 zilihesabiwa kisha. Ushabaha, kumbuko tambuzi na alama ya F1 zilihesabiwa kwa kutumia kikomo cha uwezekano cha 0.5: maneno yenye uwezekano uliotabirika ≥ 0.5 yaliainishwa kama maneno ya kusimamisha, na hayo yenye uwezekano < 0.5 kama maneno yasiyo ya kusimamisha. Uzito wa darasa kinyume na masafa ulitumika wakati wa kufanya muundo wa mfano ili kushughulikia ukosefu wa usawa wa darasa. Mbegu za nasibu ziliamua mgawanyo wa makunjo, na thamani zilizoripotiwa ni wastani kwenye mbegu kumi. Jedwali 7 linaonyesha matokeo kwa kila lugha na orodha ya maneno ya kusimamisha.

Wastani wa mfumo wa msingi wa Kiingereza katika mbegu kumi ulikuwa 6.14 kwa ushabaha, 93.46 kwa kumbuko tambuzi, na 11.53 kwa alama ya F1 (angalia Jedwali 7). Hii inaonyesha kwamba maneno mengi yaliyotangazwa na mfano kama maneno ya kusimamisha yalikuwa chanya hadaifu (ushabaha mdogo), lakini kwa wakati huo huo, mfano unafanikiwa kutambua maneno mengi ya kweli ya kusimamisha (kumbuko tambuzi kubwa). Kama ilivyo na korasi ya Brown ya Kiingereza, kumbuko tambuzi kilibaki juu kwa usawa katika lugha zote tatu za Afrika (91.36–100), wakati ushabaha ulikuwa wa chini kote na hasa wa chini kuliko Kiingereza kwa isiZulu na maneno ya kusimamisha ya Afrikaans Van Huyssteen (2021) (<1). Kuzingatia idadi ndogo sana ya maneno ya kusimamisha ya Sesotho (n = 31) na isiZulu (n = 29), makadirio haya ya ushabaha yanapaswa kuchukuliwa kwa uangalifu. Hata hivyo, mtindo wa kumbuko tambuzi ya juu na ushabaha wa chini unaendana na uchache wa maneno yanayoweza kuwa ya kusimamisha kwa lugha tofauti, kwa hivyo kupendekeza kwamba mifano inaweza kuwa bora zaidi kwa kupanga kwa daraja maneno yanayoweza kuwa ya kusimamisha kwa ukaguzi wa mikono kuliko uainishaji jozi usiosimamiwa (Kumova Metin na Karaoğlan, 2017).

Jedwali 7: Utendaji wa nje ya foldi wa mfumo wa msingi, wastani katika mbegu kumi, kwa lugha.

p08-01.png

Kwa jumla, mifano ya takwimu ya vipengele vya stopword vilivyojaribiwa katika utafiti huu hufanya kazi kwa usawa kwa lugha nne zilizochunguzwa. Hilo lina matokeo kadhaa. Kwanza, inathibitisha athari ya vipengele kadhaa vya jumla vya maneno ya kusimamisha vilivyotangazwa sana katika fasihi iliyopo, ikiwa ni pamoja na urefu wa neno, mzunguko wa neno, na mzunguko wa hati (de Keyser, 2012; Fox, 1989; Kucukyilmaz and Akin, 2024; Lo et al., 2005). Vipengele hivi vya msingi tayari husaidia katika kutafuta maneno ya kusimamisha, lakini vipengele hivi si imara sana kwa sababu maneno mengi yasiyo ya kusimamisha yamewekwa alama kama maneno ya kusimamisha.

Pili, sifa za kutofautisha ni thabiti katika korasi tofauti za lugha zilizopimwa. Hii inaonyesha kwamba hata korasi yenye ukubwa mdogo zaidi, korasi ya Sesotho (±280,000 maneno), inatosha kutoa matokeo ya kuaminika kwa kutambua maneno ya kusimamisha. Sababu ya hii inaweza kuwa kwamba maneno mengi ya kusimamisha hupatikana kichwani mwa mzingo wa Zipfian. Korasi ndogo tayari hutoa kichwa cha kuaminika, na kufanya uainishaji wa maneno ya kusimamisha katika sehemu hiyo ya mzingo uwezekane.

Tatu, vipengele muhimu zaidi pia ni thabiti katika lugha zote. Hii inapendekeza, kwa ajabu, kwamba tahajia ya lugha si kigezo muhimu katika njia hii. Ingawa tahajia inatarajiwa kuwa na athari kubwa kwenye mstari wa Zipfian wa lugha (k.m., lugha za kutenganisha zitakuwa na maneno mafupi yasiyo na maana kichwani mwa mstari wa Zipfian, wakati lugha za kuunganisha zitakuwa tayari na maneno yenye maana kichwani mwa mstari), kwa maneno ya kusimamisha hii haionekani kuwa na athari kubwa. Hata hivyo, inawezekana pia kwamba katika hali hii kipengele cha masafa ya hati kina athari kubwa zaidi kwani maneno ya kusimamisha kwa kawaida hupatikana katika hati mbalimbali.

## 5 Hitimisho

Katika makala hii, tulieleza uchunguzi wa kupata takwimu za maneno katika korasi zinazotupa uwezo wa kutambua maneno ya kusimamisha kwa Kiingereza, Afrikaans, isiZulu, na Sesotho. Jumla, vipengele 25 (vipengele pekee tisa na vipengele vilivyochanganywa kumi na sita) vilijaribiwa na mifano ya regresheni ya logiti ili kutambua vipengele bora vya utabiri kwa maneno ya kusimamisha. Utafiti ulithibitisha kuwa maneno ya kusimamisha ni kundi dogo ndani ya korasi asilia kwa idadi ya maneno ya kipekee (tofauti). Taratibu za kawaida za tathmini na kufaisha modeli kwenye usambazaji kama huo zitaelemea kuelekea darasa la wengi. Utafiti uligundua kuwa hii inaweza kudhibitiwa kwa kutumia mbinu ya elastic net iliyounganishwa na uzito wa darasa kinyume na masafa ulio na upendeleo kwa maneno ya kusimamisha, na uthibitishaji mtambuka wenye matabaka katika raundi nyingi.

Uchunguzi wetu ulionyesha kwamba (mchanganyiko wa) sifa tisa zilizochaguliwa ni muhimu kwa utabiri, na mfano wenye sifa tatu tu, yaani urefu wa neno, kipimo cha wingi wa neno, na kipimo cha wingi wa hati, hutoa matokeo mazuri ya utambuzi. Zaidi ya hayo, kwa Kiingereza na lugha tatu za Afrika Kusini, Afrikaans, isiZulu, na Sesotho, zinapotumia vipengele vilevile, mifumo hutoa matokeo yanayofanana. Hii ni bila kujali kiasi cha data iliyopo (ukubwa wa korasi) pamoja na aina ya tahajia. Kwa lugha zote nne, kumbuko tambuzi (utambuzi wa maneno yote ya kusimamisha) ni juu, lakini ushabaha (uchaguzi wa maneno sahihi ya kusimamisha) ni chini sana. Hii inamaanisha kuwa mifumo inaweza kutumika kama chujio kutambua maneno yanayoweza kuwa ya kusimamisha, lakini kwa uchaguzi wa mwisho, uthibitisho wa binadamu unahitajika.

Kazi ya siku zijazo inaweza kupanua utafiti huu kwa kuchunguza vipimo vingine vya takwimu, kama vile tofauti ya Kullback–Leibler, entropi, au michoro ya mtandao, ili ikiwezekana kuboresha ushabaha wakati wa kutumia modeli za takwimu kwa korasi kwa ajili ya utambuzi wa kiotomatiki wa maneno ya kusimamisha.

## Maelezo

1 Saal na Fourie (2021, uk. 1120) wanafafanua maneno ya kusimamisha kama: "woorde wat semanties byna geheel en al verbleek het en deur sprekers gebruik word om hulself tyd te gee om hul woorde agtermekaar te kry" [maneno ambayo kwa maana yake yamepoteza karibu maana yote na hutumiwa na wasemaji ili kujipatia muda wa kuyaweka maneno yao pamoja].

2 https://www.nltk.org/

3 https://github.com/masakhane-io/masakhanePreprocessor/tree/main/african-stopwords

4 https://dumps.wikimedia.org/

5 https://www.africanstorybook.org

6 Kumbuka kuwa matokeo katika Jedwali 7 yamekokotolewa kwa kutumia data ambazo modeli haikuziona na zimehifadhiwa, ikilinganishwa na matokeo katika majedwali ya awali ambayo yanaonyesha kiwango cha juu cha makosa ya wastani ya uthibitishaji mtambuka kwa kila thamani ya λ, jambo linalosababisha matokeo ya matumaini.

## Marejeo

Harry Tursulistyono Yani Achsan, Heru Suhartanto, Wahyu Catur Wibowo, Deshinta A. Dewi, and Khairul Ismed. 2023. Automatic extraction of Indonesian stopwords. International Journal of Advanced Computer Science and Applications, 14(2):166–171.

Abayomi O Agbeyangi. 2026. Text detoxification in isiXhosa and Yorùbá: A cross-lingual machine learning approach for low-resource African languages. arXiv preprint arXiv:2601.05624.

Felermino DMA Ali, Gabriel de Jesus, Henrique Lopes Cardoso, Sérgio Nunes, and Rui Sousa-Silva. 2024. Network-based approach for stopwords detection. In Proceedings of the 16th International Conference on Computational Processing of Portuguese, volume 2, pages 55–63.

Vicenç Parisi Baradad and Alexis-Michel Mugabushaka. 2015. Corpus specific stop words to improve the textual analysis in scientometrics. In Proceedings of ISSI, pages 999–1005.

Abubakar Salisu Bashir, Abdulkadir Abubakar Bichi, and Alhassan Adamu. 2024. Automatic construction of generic Hausa language stop words list using term frequency-inverse document frequency. Journal of Electrical Systems and Information Technology, 11(58).

Steven Bird, Ewan Klein, and Edward Loper. 2009. Natural language processing with Python: analyzing text with the natural language toolkit. O'Reilly Media, Inc.

Piet de Keyser. 2012. Techniques applied in automatic indexing of text material. In Indexing, Chandos Information Professional Series, chapter 3, pages 65–78. Chandos Publishing.

Gene Diaz. 2016. Stopwords ISO project.

Rachel E. Dubit and Annie K. Lamar. 2024. Era- and genre-specific stop word lists for low-resource computational research: A classical Latin exemplum. Journal of Open Humanities Data, 10.

Chris Emezue, Hellina Nigatu, Cynthia Thinwa, Helper Zhou, Shamsuddeen Muhammad, Lerato Louis, Idris Abdulmumin, Samuel Oyerinde, Benjamin Ajibade, Olanrewaju Samuel, Oviawe Joshua, Emeka Onwuegbuzia, Handel Emezue, Ifeoluwatayo A. Ige, Atnafu Lambebo Tonja, Chiamaka Chukwuneke, Bonaventure F. P. Dossou, Naome A. Etori, Mbonu Chinedu Emmanuel, and 3 others. 2023. The African stopwords project: curating stopwords for African languages. arXiv preprint arXiv:2304.12155.

Tom Fawcett. 2006. An introduction to ROC analysis. Pattern Recognition Letters, 27(8):861–874.

Stefano Ferilli. 2021. Automatic multilingual stopwords identification from very small corpora. Electronics, 10(17):2169.

Christopher Fox. 1989. A stop list for general text. SIGIR Forum, 24(1-2):19-21.

Sonam Gandotra and Bhavna Arora. 2018. Functional words removal techniques: A review. In Fifth International Conference on Parallel, Distributed and Grid Computing (PDGC), pages 546–550. IEEE.

Jashanjot Kaur and P Kaur Buttar. 2018. A systematic review on stopword removal algorithms. International Journal on Future Revolution in Computer Science & Communication Engineering, 4(4):207–210.

Tayfun Kucukyilmaz and Tayfun Akin. 2024. A feature-based approach on automatic stopword detection. In Intelligent Systems and Applications (IntelliSys), pages 51–67. Springer Nature Switzerland.

Max Kuhn and Kjell Johnson. 2013. Remedies for severe class imbalance. In Max Kuhn and Kjell Johnson, editors, Applied Predictive Modeling, pages 419–443. Springer New York.

Senem Kumova Metin and Bahar Karaoğlan. 2017. Stop word detection as a binary classification problem. Anadolu University Journal of Science and Technology A - Applied Sciences and Engineering, 18(2):346–359.

Henry Kučera and W. Nelson Francis. 1967. Computational analysis of present-day American English. Providence, Brown University Press, Providence, USA.

Dhara J. Ladani and Nikita P. Desai. 2020. Stopword identification and removal techniques on TC and IR applications: A survey. In 6th International Conference on Advanced Computing and Communication Systems (ICACCS), pages 466–472. IEEE.

Rachel Tsz-Wai Lo, Ben He, and Iadh Ounis. 2005. Automatically building a stopword list for an information retrieval system. Journal on Digital Information Management, 5:17–24. Special Issue on the 5th Dutch-Belgian Information Retrieval Workshop (DIR).

Masoud Makrehchi and Mohamed S Kamel. 2008. Automatic extraction of domain-specific stopwords from labeled documents. In European Conference on Information Retrieval, pages 222–233. Springer.

Yassir Matrane, Faouzia Benabbou, Zineb Ellaky, and Chaimae Zaoui. 2025. An automatic stop words removal in Maghrebi Arabic dialect text classification using part of speech tagging. In Innovations in Smart Cities Applications, volume 8, pages 187–196. Springer Nature Switzerland.

Mohamad Mehdi, Chitu Okoli, Mostafa Mesgari, Finn Årup Nielsen, and Arto Lanamäki. 2017. Excavating the mother lode of human-generated text: A systematic review of research that uses the Wikipedia corpus. Information Processing and Management, 53(2):505–529.

Shamsuddeen Hassan Muhammad, Idris Abdulmumin, Abinew Ali Ayele, Nedjma Ousidhoum, David Ifeoluwa Adelani, Seid Muhie Yimam, Ibrahim Sa'id Ahmad, Meriem Beloucif, Saif Mohammad, Sebastian Ruder, Oumaima Hourrane, Pavel Brazdil, Alípio Jorge, Felermino Dário Mário António Ali, Davis David, Salomey Osei, Bello Shehu Bello, Falalu Ibrahim, Tajuddeen Gwadabe, and 8 others. 2023. Afrisenti: A Twitter sentiment analysis benchmark for African languages. In Proceedings of the 2023 conference on Empirical Methods in Natural Language Processing, pages 13968–13981. Association for Computational Linguistics.

Oluwafemi Oriola and Eduan Kotzé. 2020. Evaluating machine learning techniques for detecting offensive and hate speech in South African tweets. IEEE Access, 8:21496–21509.

Martin F Porter. 2001. Snowball: A language for stemming algorithms.

E. Saal and A. Fourie. 2021. "dit en dat" en "al daai goed": 'n korpuslinguistiese ondersoek na pragmatiese merkers in gesproke Afrikaans. Tydskrif vir Geesteswetenskappe, 61(4-1):1112–1128.

Serhad Sarica and Jianxi Luo. 2021. Stopwords in technical language processing. PLOS ONE, 16(8):e0254937.

Taalkommissie van die Suid-Afrikaanse Akademie vir Wetenskap en Kuns. 2011. Taalkommissiekorpus 1.1. Technical report, Centre for Text Technology (CText), North-West University, Potchefstroom, South Africa.

Elsabé Taljard and Gilles-Maurice De Schryver. 2002. Semi-automatic term extraction for the African languages, with special reference to Northern Sotho. Lexikos, 12(1):44–74.

Rachael Tatman. 2017. Stopword lists for African languages.

Ye Kyaw Thu and Thepchai Supnithi. 2023. Embedding meets frequency: Novel approaches to stopword identification in Burmese. In 18th International Joint Symposium on Artificial Intelligence and Natural Language Processing (iSAI-NLP), pages 1–6. IEEE.

Houcemeddine Turki, Naome A Etori, Mohamed Ali Hadj Taieb, Abdul-Hakeem Omotayo, Chris Chinenye Emezue, Mohamed Ben Aouicha, Ayodele Awokoya, Falalu Ibrahim Lawan, and Doreen Nixdorf. 2024. Text categorization can enhance domain-agnostic stopword extraction. In International Conference on Language Processing and Knowledge Management, pages 122–132. Springer.

Gerhard Van Huyssteen. 2021. Afrikaans stoplist for corpus research 1.0.

Menno Van Zaanen and Alena Witzlack-Makarevich. 2025. Stop words in Khoekhoe. Journal of the Digital Humanities Association of Southern Africa (DHASA), 6(2).

W. John Wilbur and Karl Sirotkin. 1992. The automatic identification of stop words. Journal of Information Science, 18(1):45–55.

Hui Zou and Trevor Hastie. 2005. Regularization and variable selection via the elastic net. Journal of the Royal Statistical Society Series B: Statistical Methodology, 67(2):301–320.

## A Kiambatisho

Jedwali 8: Vigawo vya regresheni ya logistiki ya elastic net: mifano kuu na kamili.

p11-01.png
