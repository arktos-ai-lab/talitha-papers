> Machine translation (sw) of "Text Normalization for Low-Resource Languages of Africa" by Andrew Zupon, Evan Crew, Sandy Ritchie, https://arxiv.org/abs/2103.15845, licensed Creative Commons Attribution 4.0 International (https://creativecommons.org/licenses/by/4.0/). Translation by Ernst van Gassen (Arktos AI Lab), made with open models (fix-deepseek-v4-pro, fix-qwen3.5-397b, glossary, madlad-7b, opus-mt, qwen3.6-27b); checked against the original by automated review, and sentences with errors were replaced by another open-model translation; not reviewed by a human; changes were made.

## Usawazishaji wa Maandishi kwa Lugha Zenye Rasilimali Chache za Afrika

Andrew Zupon, Evan Crew, Sandy Ritchie

**Taasisi**  
Andrew Zupon∗  
Evan Crew  
Sandy Ritchie  
University of Arizona  
Google  
Google  
  
  


## Muhtasari

Data zoezi kwa modeli za ujifunzaji wa mashine zinaweza kutoka vyanzo vingi tofauti, ambavyo vinaweza kuwa na ubora wa kutiliwa shaka. Kwa lugha zenye rasilimali nyingi kama Kiingereza, kuna data nyingi zinazopatikana, kwa hiyo tunaweza kumudu kutupilia mbali data hizo zenye kutiliwa shaka. Kwa lugha zenye rasilimali chache ambako kuna data chache zaidi zinazopatikana, hatuwezi kumudu kutoa data zenye kutiliwa shaka, iwapo tutaishia na seti ya mafunzo ndogo mno kufunza modeli. Katika utafiti huu, tunachunguza athari za urekebishaji wa maandishi na ubora wa seti ya data kwa seti ya lugha zenye rasilimali chache za Afrika—Kiafrikana, Kiamhari, Kihausa, Kiigbo, Kimalagasi, Kisomali, Kiswahili, na Kizulu. Tunaelezea kisawazishaji chetu cha maandishi ambacho tulijenga katika mfumo wa Pynini, maktaba ya Python kwa transdusa za hali kikomo, na majaribio yetu ya kufunza modeli za lugha kwa lugha za Afrika kwa kutumia Natural Language Toolkit (NLTK), maktaba huria ya Python ya NLP.

## 1 Utangulizi

Malengo ya mradi huu ni kuchunguza athari za usawazishaji wa maandishi na ubora wa seti za data za programu huria zilizopo kwa seti ya lugha za Afrika zenye rasilimali chache. Hii inahusisha kujenga kisawazishaji cha maandishi kwa kutumia Pynini (Gorman, 2016), maktaba ya programu huria ya Python ya sarufi za hali kikomo, na kufunza modeli ya lugha kwa kutumia Natural Language Toolkit (NLTK), maktaba ya programu huria ya Python ya NLP. Ili kufikia malengo haya, tunafanya majaribio na kisawazishaji hiki cha maandishi ili kujibu maswali mawili makuu:

Q1. Je, kujumuishwa kwa sheria za REWRITE mahususi kwa lugha kwenye kisawazishaji cha maandishi kunaathirije perplexity ya modeli ya lugha?

Q2. Je, tunaweza kutathmini ubora wa seti ya data kwa kutumia uwiano wa sentensi zilizokataliwa na kisawazishaji cha maandishi kama kiashiria?

Athari ya mradi huu ni nyingi. Lugha zilizochaguliwa kwa ajili ya mradi huu zina zaidi ya wazungumzaji asilia milioni 300, wengi wao wanaanza kutumia mtandao sasa na katika miaka michache ijayo. Uwezo wao wa kuwasiliana na kupata habari mtandaoni unaweza kuwa mdogo iwapo lugha zao za asili hazipatikani katika programu wanazotumia kupata habari hizi. Hii inaleta upanga wenye makali kuwili kwa watengenezaji na watumiaji; ukosefu wa uwakilishi mtandaoni kwa lugha hizi na nyingine nyingi kunamaanisha kuwa kuna upungufu wa data ya lugha asilia inayopatikana. Sehemu kubwa ya kile kinachopatikana mtandaoni kwa lugha hizi zenye rasilimali chache hakina uwakilishi wa matumizi ya lugha ya kila siku: badala yake kinajumuisha habari na makala za Wikipedia, maandiko ya kidini, n.k. Aidha, lugha nyingi zenye rasilimali chache zina viwango vya tahajia vinavyokinzana kutokana na mabadiliko ya kihistoria ya maandishi hadi viwango vipya vya kitaifa. Kwa kutumia muda kuelewa hali halisi ya lugha na historia ya lugha hizi, tunaweza kwa ufanisi zaidi kuendeleza teknolojia ya kuzisaidia.

## 2 Usawazishaji wa Maandishi

Usawazishaji wa maandishi ni mchakato wa kubadilisha maandishi kuwa umbo sanifu moja. Usawazishaji unaweza kutumika kuunganisha maneno yenye diakritiki zinazobadilika (<résumé> dhidi ya <resume>), matumizi ya herufi kubwa (<John> dhidi ya <john>), au kanuni za tahajia (U.S. <color> dhidi ya U.K. <colour>) kuwa umbo moja.

Zaidi ya hayo, usawazishaji unaweza kutumika kutenganisha au kuondoa alama za uakifishaji ambazo huenda zisihusiane na kazi hiyo. Kwa mfano, kwa ajili ya kufunza kitambulishaji rahisi cha aina za maneno, huenda tusingependa kutofautisha kati ya mfuatano <John arrived.> na <John arrived>, ingawa ule wa kwanza una <.> iliyoambatanishwa na kipashio msingi cha pili.

Hii pia ni muhimu kwa matumizi yanayojumuisha kutafsiri maandishi kuwa sauti, ambapo maandishi yasiyo maneno yanaweza kusomwa kwa njia tofauti kulingana na lugha au muktadha. Kwa mfano, mstari wa maandishi <$200> unaweza kutamkwa kama "dola mia mbili" kwa Kiingereza lakini "deux cents dollars" kwa Kifaransa. Kurekebisha maandishi haya kuwa umbo la kawaida linalofaa kulingana na lugha kunaweza kusaidia mfumo kutoa matamshi sahihi unapokutana na <$200> na <two hundred dollars>.

## 3 Kazi Zinazohusiana

Kuna kazi iliyotangulia juu ya uwekaji sanifu wa maandishi kwa ujumla na baadhi ya kazi juu ya uwekaji sanifu wa maandishi kwa lugha za Afrika hasa.

Kisawazishaji cha maandishi katika kazi hii kinategemea kwa kiasi (Chua et al., 2018), ambacho hutekeleza mfumo wa usawazishaji maandishi katika Thrax, maktaba tofauti ya programu huria kwa ajili ya sarufi za hali kikomo.

Mbali na kazi ya jumla ya usawazishaji wa maandishi, kumekuwa na kazi juu ya lugha za Afrika hasa. Kazi hii inajumuisha kazi kwenye lugha binafsi, kama vile Yoruba (Asahiah et al., 2017), Kiswahili (Hurskainen, 2004), na Kizulu (Pretorius na Bosch, 2003), pamoja na baadhi ya kazi zinazohusisha lugha nyingi (Peche et al., 2009). Hata hivyo, sehemu kubwa ya kazi zinazohusisha lugha nyingi zinazingatia lugha za Afrika Kusini, jambo ambalo linapuuza lugha nyingi tunazozihusudu.

## 4 Lugha

Mradi huu unazingatia lugha nane za Afrika zenye rasilimali chache. Lugha hizo hutoka katika familia za lugha tofauti na maeneo mbalimbali ya kijiografia. Jedwali 1 linatoa habari kuhusu lugha hizi, ikiwa ni pamoja na familia ya lugha, idadi ya wasemaji, na nchi ambazo zinazungumzwa hasa.

## 5 Data

Kwa kazi yoyote ya NLP, chanzo cha data kinacheza jukumu muhimu. Mtu anaweza kutumia korasi zilizopo au kuunda seti mpya ya data maalum kwa mradi. Kwa kuwa moja ya malengo ya mradi huu ni kutathmini ubora wa seti za data zilizopo, hatuundi korasi yoyote mpya.

Kwa ajili ya mradi huu, tulitafuta seti za data ambazo (1) zingepata faida kutoka kwa uwekaji viwango na (2) zingekuwa na faida kwa mafunzo ya modeli ya lugha. Kwa sababu hizi, tuliondoa korasi ambazo zilikuwa safi/zilizopambwa kupita kiasi—hazihitaji urekebishaji—na korasi ambazo zilikuwa orodha tu za maneno—hazifai kwa mfano wa lugha.

Chanzo tulichochagua ni Universal Dependencies (UD), Leipzig Corpora Collection (LCC), OSCAR corpus (OSCAR), na An Crúbadán corpus (AC). Awali tulifikiria pia UniMorph, lakini kwa sababu data ilikuwa safi sana na ikiwa na maneno/lemma moja, tulichagua kuiondoa katika majaribio yetu.

Jedwali 2 linaorodhesha upatikanaji wa data kwa kila lugha iliyochukuliwa kutoka kila chanzo. Isipokuwa An Crúbadán, hakuna chanzo kinachofunika lugha zote. Kiafrikana na Kiamhariki tu ndivyo vinavyopatikana katika vyanzo vyote tulivyochagua kuvijumuisha.

Data ya Universal Dependencies inajumuisha sentensi kutoka vyanzo mbalimbali zilizofafanuliwa kwa taarifa za kimofosintaksia ikiwa ni pamoja na lemma, aina za maneno, na uhusiano wa tegemezi.

Kwa sababu data za Universal Dependencies (kwa kawaida) hufafanuliwa kwa mkono, seti hizi za data mara nyingi ni ndogo sana kuliko seti za data kutoka vyanzo vingine (ambavyo kwa kiasi kikubwa hazijafafanuliwa).

Mkusanyiko wa Korasi za Leipzig ni mkusanyiko wa korasi kutoka vyanzo mbalimbali kwenye mtandao, ikiwa ni pamoja na Wikipedia, newswire, na vyanzo vingine vya mtandao. Korasi zinazoweza kupakuliwa mara nyingi zinapatikana kwa ukubwa tofauti na zinatoka vyanzo tofauti. Kiafrikana pekee ndiyo ina seti ya data kutoka kila aina, na Kiswahili kimegawanywa katika makundi mawili: Kiswahili (lugha binafsi) na Kiswahili (lugha kuu). Ukubwa wa korasi zinazopatikana pia unatofautiana sana kutoka sentensi 10K (Kiswahili Newscrawl) hadi sentensi 1M (Afrikaans Web na Mixed).

Korasi ya OSCAR ni korasi ya lugha nyingi ya data inayopatikana kwa kutumia uainishaji wa lugha na kuchujia korasi ya Common Crawl. Data inayoweza kupakuliwa inapatikana katika toleo la "asili" na "lililoondolewa nakala rudufu".

An Crúbadán inakusanywa kutoka vyanzo mbalimbali kwenye mtandao, ikiwa ni pamoja na Wikipedia, tafsiri za Biblia, blogu, na Twitter. Data inayoweza kupakuliwa ina faili mbili: faili moja ni orodha ya maneno katika lugha iliyopangwa kwa marudio, faili ya pili ni orodha ya bigramu za maneno katika lugha iliyopangwa kwa marudio.

p03-01.png

Jedwali 1: Lugha zilizochaguliwa kwa mradi huu, ikiwa ni pamoja na familia yao (takriban) ya lugha, idadi ya takriban ya wasemaji wote, na nchi kuu zinazozungumzwa.

p03-02.png

Jedwali 2: Data inayopatikana kutoka Universal Dependencies (UD), Leipzig Corpora Collection (LCC), OSCAR (OSCAR), na An Crúbadán (AC).

## 6 Mfumo wa Mradi

Mfululizo wa uchakataji wa mradi huu unajumuisha vipengele viwili vikuu: kisawazishaji cha maandishi na modeli ya lugha.

## 6.1 Kisawazishaji cha Maandishi

Kisawazishaji cha maandishi kimeandikwa kwa kutumia Pynini, maktaba huria ya Python ya sarufi za hali kikomo (Gorman, 2016). Kisawazishaji cha maandishi kinatumia hatua sita zifuatazo kutoka (Chua et al., 2018):

1. Uchakataji wa awali usiotegemea lugha

2. Uchujaji wa tokeni batili

3. Kutumia sheria maalum za lugha

4. Kutenganisha alama za uakifishaji

5. Kufuta alama za uakifishaji zisizo na maneno

6. Kufuta nafasi nyeupe za ziada

Jedwali la 3 linaonyesha mchakato wa mfano unaoonyesha jinsi kisawazishaji cha maandishi kinavyotumia hatua hizi sita kwenye sentensi ya mfano ya Kimalagasi yenye neno moja la Kirusi lililotupwa ndani yake. Kumbuka kuwa katika Kimalagasi, <@> ni kifupi cha kawaida cha <amin'ny> 'pamoja na'.

## 6.2 Mfano wa Lugha

Mfano wa lugha umeandikwa kwa kutumia Natural Language Toolkit (NLTK), maktaba ya Python ya chanzo wazi kwa usindikaji wa lugha asilia (Bird et al., 2009). Modeli ya lugha inasoma matokeo ya kisawazishaji, inagawanya data katika sehemu za mafunzo na majaribio (mgawanyiko wa 80-20), inalinganisha modeli ya lugha na data, na kuhesabu wastani wa perplexity kwenye n-gramu.

p04-01.png

Jedwali 3: Mfano wa matumizi ya kisawazishaji cha maandishi kwenye sentensi ya Kimalagasi. Alama < na > za mwanzo na mwisho zinaonyesha mipaka ya maandishi na si sehemu halisi ya mfuatano. Hizi zinaonyesha nafasi nyeupe za ziada mwishoni mwa mfuatano katika hatua ya 5.

Perplexity (PP) ni kinyume cha uwezekano wa seti ya majaribio, ikisawazishwa kwa idadi ya maneno. Kwa seti ya majaribio W yenye mfano wa lugha wa bigram:

p04-02.png

Kadiri perplexity inavyokuwa ndogo, ndivyo usambazaji wa uwezekano unavyokuwa bora katika kutabiri sampuli. Tulichagua uigaji wa lugha kama kazi na perplexity kama kipimo cha tathmini hapa kulingana na data iliyopatikana. Kazi zingine kama vile uchanganuzi wa kisintaksia au ubadilishaji wa maandishi kuwa sauti zinahitaji maandishi yenye lebo au data ya sauti. Uigaji wa lugha hauhitaji data yoyote yenye lebo, jambo linalofanya iwezekane kulingana na data tuliyonayo ya kufanya kazi kwa lugha hizi. Hata hivyo, perplexity ina hasara zake. Njia moja ya kuhakikisha perplexity ndogo zaidi ingekuwa kubadilisha konsonanti na irabu zote kwa <C> na <V>, mtawalia, au kubadilisha kila neno kwa <uh>. Hilo lingepunguza perplexity, lakini lingepoteza tofauti muhimu na zenye mafaa katika lugha hiyo. Ingawa majaribio yetu yanatumia perplexity kama kipimo cha tathmini, kupungua kwa perplexity si lazima kiwe na maboresho katika mfano. Badala yake, inatoa ishara kuhusu ikiwa sheria zetu maalum za lugha zinatumika, ambazo zinaweza kutusaidia kujua seti gani za data kujumuisha baadaye katika mnyororo wa utendaji.

Mfano wetu wa lugha hutumia bigrams na unigrams. Kwa kutumia uchujaji unaotegemea sentensi—Hatua ya 2 ya kirekebisha maandishi, ambapo sentensi nzima zenye tokeni batili hubadilishwa na tokeni kishikilia nafasi—sentensi zilizokataliwa huchujwa kabla ya kugawanya data. Ili kukabiliana na tokeni na ngrams ambazo hazijaonekana, modeli ya lugha hutumia ulainishaji wa Laplace (au ongeza-moja) (Manning et al., 2008). Mbinu nyingine za ulainishaji hazikuzingatiwa. Mwishowe, tunahesabu wastani wa perplexity kwenye ngrams katika sehemu ya majaribio.

## 7 Majaribio

Kama ilivyojadiliwa katika Sehemu 1, majaribio yetu yameundwa kujibu maswali mawili:

Q1. Je, kujumuishwa kwa sheria za kuandika upya za lugha mahususi kwenye kisawazishaji cha maandishi kunaathirije perplexity ya modeli ya lugha?

Q2. Je, tunaweza kutathmini ubora wa seti ya data kwa kutumia uwiano wa sentensi zilizokataliwa na kisawazishaji cha maandishi kama kiashiria?

Ili kujibu swali la 1, tunalinganisha kirekebisha maandishi msingi—kile kinachojumuisha hatua zisizotegemea lugha pekee—na kirekebisha maandishi cha majaribio—kile kinachoongeza sheria maalum za lugha.

Ikiwa perplexity inapungua kati ya kisawazishaji cha msingi na kisawazishaji cha majaribio, basi sheria maalum za lugha zilikuwa na athari. Kulingana na matokeo ya awali, perplexity inaonekana kuwa takriban ya kimstari kuhusiana na idadi ya ngrams, majaribio haya pia yanazingatia kupungua kwa perplexity kwa uwiano. Hii inatuwezesha kulinganisha majaribio kati ya lugha na seti za data, hata wakati ukubwa wa seti hizo za data unatofautiana. Kisha tunaweza kulinganisha mabadiliko haya na majaribio yetu mengine ili kuona ni sheria gani maalum za lugha au seti za data zilitoa mchango mkubwa zaidi.

Ili kujibu Q2, tunazingatia idadi ya sentensi zilizokubaliwa na kukataliwa na kisawazishaji.

Yaani, tunahesabu ni sentensi ngapi ambazo Hatua ya 2 ya kisawazishaji cha maandishi kinachotegemea sentensi inakataa. Kadiri uwiano wa sentensi zilizokataliwa unavyokuwa mkubwa, ndivyo seti ya data inavyoweza kuwa na kelele zaidi. Tahadhari moja ni kwamba uwiano huu ni kiakisi cha jinsi tunavyofafanua mfuatano halali/sio halali. Kwa mfano, tulichagua kuzuia urefu wa mifuatano ya tarakimu ili kuzuia nambari ndefu sana. Hii si suluhisho kamili, lakini inaruhusu kupunguza nafasi ya mlolongo halali kwa madhumuni ya majaribio. Kutokana na uwiano wa sentensi zilizokataliwa, tunaweza kutathmini ni lugha gani na korasi zipi zilizo na data ambayo inaweza kuwa na manufaa zaidi kwa kazi ya baadaye.

Sehemu zifuatazo zinajadili majaribio maalumu ya lugha tuliyofanya, ikifuatiwa na majadiliano ya matokeo ya majaribio maalumu ya lugha na ubora wa seti za data.

## 7.1 Kutofautisha kupita kiasi kwa Kiamhari

Kiamhari ndiyo lugha pekee ya seti yetu ambayo haitegemei kwanza tahajia inayotokana na herufi za Kilatini, badala yake abugida ya Ge'ez hutumika (Comrie, 2009). Kiamhari ilirithi tahajia hii kutoka kwa lugha ya Ge'ez—lugha ya Kisemiti ya Kusini inayohusiana kwa karibu ambayo bado inatumika kama lugha ya ibada.

p05-01.png

p05-patch01.png

Kwa jaribio hili, tunapunguza utofautishaji wa kupita kiasi wa grafimu za Kiamhari kwa kuunganisha mfululizo tofauti wa grafimu kwa /h/, /ts/, na /ʔ/ kuwa mfululizo mmoja kila moja. Jaribio hili linachagua toleo linalopendelewa zaidi kulingana na uchunguzi wa Menuta. Mfululizo tofauti wa grafimu kwa kila moja ya fonimu hizi na toleo linalopendelewa zaidi zimeorodheshwa kwenye Jedwali 4. Kazi ya siku zijazo ingeweza kuzingatia badala yake toleo linalotumika zaidi kwa kawaida linalotegemea uchambuzi wa maandishi.

p05-02.png

Jedwali 4: Fonemi za Kiamhari pamoja na mfululizo wa grafemi unaopendelea na mfululizo mwingine wa grafemi, kulingana na uchunguzi uliofanywa na Menuta (2016).

## 7.2 Uvunjaji wa Maneno katika Kizulu

Kama lugha ya Bantu, Kizulu lina mfumo tajiri wa ngeli za nomino na vipengele vya kugawanya nomino vinavyohusiana. Viainishi vya nomino kwa kawaida huandikwa vikiambatana na neno linalofuata, kama vile <isiZulu> 'lugha ya Kizulu'. Kinyume chake, kwa maneno ya utohozi yanayoanza na irabu, kistari wakati mwingine huwekwa kati ya kiainishi na nomino, kama vile <i-Afrika> 'Afrika'. Hata hivyo, matumizi ya kistari hapa hayalingani. Kwa mfano, ukurasa wa Wikipedia kwa lugha ya Kizulu kuhusu Afrika una jina <i-Afrika>, bila kiunganishi, lakini unajumuisha <i-Afrika> katika mwili wa maandishi. Jaribio letu linatafuta kuunganisha umbo hizi kwa kuondoa vistari kati ya viainishi vya nomino na maneno yanayoanza na irabu.

## 7.3 Mabadiliko ya Kimalagasi na Kifupisho

Majaribio yetu ya Kimalagasi yanatathmini usawazishaji wa matukio mawili tofauti. Kwanza, tahajia rasmi ya Kimalagasy inajumuisha grafimu <n̈> (Biddulph, 1997). Kwa sababu ya uhaba wa grafimu hii, haipatikani mara kwa mara kwenye vibodi vya kompyuta au simu za mkononi. Badala yake, wasemaji wa Kimalagasi hutumia <ñ> badala yake, ambayo inapatikana kwa urahisi zaidi. Pili, wasemaji wa Kimalagasy mara nyingi hutumia kifupi <@> kwa neno la kawaida <amin'ny> 'pamoja na'.

Kwa majaribio yetu, tunabadilisha kila mfano wa <ñ> kuwa <n̈> na kubadilisha kila mfano wa <@> inayojitegemea—yaani, si sehemu ya anwani za barua pepe na kadhalika—na umbo kamili <amin'ny>.

## 7.4 Vifupisho vya Kiafrikana

Afrikaans ina maneno matatu yanayoanza na alama ya apostrofi <'n>, <'t>, na <'k>. <'n> ni kibainishi kisichodhahiri na hakina umbo refu. <'t> na <'k> ni mifupisho ya maneno <het> 'it' na <ek> 'I'. Kuwa na maumbo yaliyofupishwa na yasiyofupishwa katika data kunaweza kuongeza perplexity ya modeli ya lugha. Jaribio hili linaangalia kupanua vifupisho <'t> na <'k> kuwa maumbo yao kamili <het> na <ek>.

## 7.5 Viwango vya Uandishi vya Kihausa na Kiigbo

Kihausa na Kiigbo zote zina viwango vingi vya tahajia, hivyo tunafanya majaribio ya aina moja kwa lugha zote mbili.

p06-patch01.png

Igbo hutumia rasmi alfabeti ya Ọnwụ, iliyotengenezwa mwanzoni mwa miaka ya 1960 (Awde na Wambu, 1999). Kwa sababu ya mapungufu yaliyoonekana katika alfabeti ya Ọnwụ kwa ajili ya kuashiria alama za toni kwenye taipureta na kompyuta, Alfabeti Mpya ya Kiwango ilitengenezwa mwaka 1976 (Oluikpe, 2014). Alfabeti Mpya ya Kiwango inabadilisha <ọ> ya Ọnwụ na <ö>, <ụ> na <ü>, na <ṅ> na <ñ>.

Majaribio yetu kwa lugha hizi mbili yanahusisha kurekebisha kila lugha kwa viwango vyake viwili husika, ama kurekebisha kila kitu kwa kiwango cha Niger/Nigeria kwa lugha ya Hausa au kwa kiwango cha Ọnwụ/New Standard Alphabet kwa lugha ya Igbo. Matokeo ya mwisho yatakuwa seti ya data inayofuata kiwango kimoja au kingine kwa usawa, kwa kila lugha.

## 7.6 Ubora wa Seti ya Data ya Kisomali na Kiswahili

Si kila lugha tunayozingatia ina sheria maalum za lugha za kuandika upya. Lugha za Kisomali na Kiswahili zina mwandiko ulio wazi kiasi, na utafiti wetu kwa wakati huu haupendekezi majaribio yoyote dhahiri ya usawazishaji kwa lugha hizi. Katika hali hii, bado tunavutiwa na ubora wa seti za data zinazopatikana kwa Kisomali na Kiswahili na hivyo bado tunaendesha kisawazishaji cha maandishi juu yake.

## 8 Matokeo ya Kanuni Maalum za Lugha

Jedwali 5 linaonyesha matokeo ya majaribio yetu ya sheria mahususi za lugha kwenye perplexity ya modeli ya lugha. Mifumo iliyotambuliwa kwa sheria maalum za lugha ni kama ifuatavyo:

Kiamhari Kupunguza utofautishaji wa kupita kiasi wa grafimu hupunguza perplexity kwa seti zote za data zilizojaribiwa.

Kizulu Kuondoa vistari kati ya viainishi vya nomino na utohozi unaoanza kwa irabu hupunguza perplexity kwa seti zote za data zilizojaribiwa.

Malagasy Hakuna mabadiliko katika perplexity kwa korasi ya LCC-wiki (hakuna matukio ya <@> pekee na matatu tu ya <ñ> katika sentensi zilizokataliwa). Kupungua kwa perplexity katika korasi za LCC-web na OSCAR.

Tofauti hii inaweza kutokana na asili isiyo rasmi ya matukio tuliyoyangalia. Vifupisho visivyo rasmi kama <@> vinaweza kutoonekana kwenye Wikipedia, lakini vinaweza kuwa na uwezekano mkubwa katika vyanzo mbalimbali vilivyopatikana katika korasi za LCC-web na OSCAR.

Kiafrikana Hakuna mabadiliko katika perplexity kwa UD, LCC-mixed-10K, LCC-web-10K, na LCC-wiki-10K korasi. Mara tunapoongeza hadi 30K kwa korasi hizo za LCC, tunaona kupungua kidogo katika perplexity. Tunaona kupungua kwa perplexity kwa korasi za OSCAR, LCC-news, na LCC-newscrawl, hata kwa korasi za 10K.

Kama Kimalagasi, baadhi ya tofauti hizi zinaweza kutokana na asili ya mifupisho ya Kiafrikana na vikoa vya seti za data. Seti ya data ya UD ya Afrikaans imeundwa na hati za kisheria. Ikiwa mifupisho ni isiyo rasmi, haipaswi kuwa ya ajabu kwamba hatukutani nayo katika data ya UD. Tunapata mifupisho katika korasi za habari za 10K na newscrawl, lakini sio katika korasi ya wavuti ya 10K. Ikiwa habari zimeandikwa kwa lugha rasmi zaidi na vyanzo vya wavuti haviko rasmi, tungetarajia muundo wa kinyume.

p06-patch02.png

Hatimaye, tunaangalia tofauti ya perplexity ya kila jaribio ikilinganishwa na wastani wa kati. Thamani hii inaweza kutusaidia kujua ni majaribio gani yanafanya kazi zaidi ikilinganishwa na mengine. Tunagundua kuwa majaribio yetu ya Kiamhari, Kizulu, na Kimalagasi huwa na upungufu wa kiuwiano mkubwa zaidi katika perplexity kuliko wastani wa kati, na Kiafrikana, Kihausa, na Kiigbo huwa na upungufu mdogo zaidi wa kiuwiano katika perplexity kuliko wastani wa kati.

p07-01.png

Jedwali la 5: Matokeo ya majaribio ya usawazishaji kuhusu perplexity. Thamani zilizokolezwa kwa Chanzo cha Data zinaonyesha hali ambapo kupungua kwa kiuwiano katika perplexity kulikuwa zaidi ya kupungua kwa wastani wa kati katika perplexity. Thamani zilizolazwa kwa Chanzo cha Data zinaonyesha hali ambapo hakukuwa na kupungua katika perplexity.

## 9 Matokeo ya Ubora wa Seti ya Data

Jedwali 6 linaonyesha matokeo ya majaribio yetu kuhusu ubora wa seti ya data kwa kila hali ya jaribio. Jedwali 7 linaonyesha muhtasari wa matokeo haya yaliyopangwa kwa chanzo cha data.

Maumbo yanayochunguzwa kwa kila chanzo cha data ni yafuatayo. UD inaonyesha uwiano mdogo sana wa sentensi kukataliwa. Hii inawezekana kwa sababu UD ni data safi sana. LCC inaonyesha uwiano wa juu wa sentensi zilizokataliwa, ikibadilika kulingana na aina. Data ya LCC newscrawl ina uwiano wa chini zaidi wa makataliwa kati ya aina za LCC, na data ya LCC wiki ina uwiano wa juu zaidi. OSCAR ina kiwango cha juu kinachotofautiana cha sentensi zilizokataliwa. Korasi ya OSCAR ya Kisomali ilikuwa na uwiano wa juu zaidi wa sentensi zilizokataliwa kati ya seti zote za data tulizochunguza (95.53%). AC ilitumika kwa Hausa na Igbo pekee, hivyo takwimu huenda zisichangie habari nyingi.

Hata hivyo, takwimu za AC inaonekana zina kiwango cha juu cha kukataliwa kuliko vyanzo vingine vyote vya habari isipokuwa OSCAR na LCC-wiki.

Sisi pia kuchunguza kutofautiana ndani ya kila chanzo data. Kwa mfano, tuliona kuwa data ya wiki ya LCC ilikuwa na idadi kubwa zaidi ya ukataaji wa aina za LCC. Hata hivyo, tunapoangalia kila lugha, tunaona kwamba matokeo ya LCC wiki ya Kiafrikana, Kisomali, na Kiswahili yako katika asilimia za kumi na kitu za chini hadi za kati. Matokeo ya LCC wiki ya Kiyoruba, Kiamhariki, na Kimalagasi—yote yakiwa juu ya 29% yaliyokataliwa—yanapandisha wastani na kati kwa LCC wiki. Vilevile, matokeo ya OSCAR ya Kimalagasi na Kiafrikana pia yako katika asilimia kumi na kidogo, huku Kiyoruba na Kisomali vikipandisha wastani na wastani wa kati wa OSCAR kwa jumla.

## 10 Kazi ya baadaye na hitimisho

Kulingana na matokeo yetu, maeneo kadhaa ya kazi ya siku zijazo yanaweza kutambuliwa.

Kwanza, tunaona kuwa seti fulani za data hazikuonyesha mabadiliko yoyote katika perplexity kati ya hali ya msingi na hali ya majaribio, wakati seti nyingine za data kwa lugha ileile zinaonyesha hivyo (k.mf. Afrikaans). Ukiongeza kina, tunaona kwamba aina au mtindo wa data na aina ya mabadiliko tunayofanya yana jukumu muhimu. Kwa Kiafrikana, mifupisho <'t> na <'k> si rasmi. Kwa hivyo, hatupaswi kutarajia kupata matukio mengi yao katika korasi ya nyaraka za kisheria, jambo ambalo ndilo tunaloliona hasa kwenye data ya Kiafrikana ya UD. Kuzingatia aina/eneo la data kunaweza kusaidia kueleza kama mabadiliko maalum ya lugha yatakuwa na ufanisi katika kurekebisha data.

p08-01.png

Jedwali 6: Sentensi zilizohifadhiwa na zilizokataliwa kutoka kila chanzo cha data kwa kila lugha. Kwa lugha za Kiamhari, Kimalagasi na Kiafrikana, sehemu ndogo tu ya data ya OSCAR ilitumika kutokana na vikwazo vya kompyuta. Data ya OSCAR ilikuwa na mistari 10,000 tu, na kila mistari ikiwa na sentensi moja au zaidi.

p08-02.png

Jedwali 7: Wastani na wastani wa kati wa asilimia ya sentensi zilizokataliwa kutoka kila chanzo cha data.

Pili, hatukuona badiliko lolote katika perplexity ya majaribio ya Kihausa au Kiigbo. Kwa mara nyingine tena, habari hizo zapatikana. Kwa lugha zote mbili, tulitumia tu data ya An Crúbadán. Hata hivyo, lugha zote mbili hawana Wikipedia, hivyo kazi ya baadaye inaweza kutumia kwamba uwezekano wa kujenga seti ya data mwakilishi zaidi. Hata hivyo, lengo moja la mradi huu lilikuwa kuchunguza seti za data zilizopo, ndiyo maana hatukutumia Wikipedia kutengeneza korasi zetu wenyewe za Kihausa au Kiigbo hapo mwanzo.

Tatu, ingawa tulijua kuwa kutumia perplexity kutathmini modeli ya lugha hapa kulikuwa na hatari, matokeo yetu yanapendekeza kisa kipya cha matumizi. Hata kama hatuna uhakika ikiwa badiliko katika perplexity kwa kweli ni bora au baya zaidi, bado twaweza kulitumia kuamua kama mabadiliko yetu yametumika au sivyo. Kumbuka kisa cha Kihausa na Kiigbo, ambapo kanuni zetu mahususi kwa lugha—hata kama zilikusudiwa vizuri—hazikufanya lolote. Kipimo hiki kinaweza kutumika kama hatua ya kwanza katika kutathmini umuhimu wa seti ya data kwa kazi ya mkondo wa chini. Ikiwa lengo ni kuiga jinsi wasemaji wa lugha wanavyoandika kweli, basi labda kutumia hati za kisheria au maandishi ya kidini kama data ya mafunzo haitatoa matokeo yanayotaka.

Hatimaye, karatasi hii inaripoti juu ya mada kuu tatu. Kwanza, uwekaji sanifu wa maandishi ni muhimu, hasa kwa lugha za rasilimali ndogo zenye milioni za wasemaji. Pili, uchambuzi wa lugha ni sehemu muhimu ya uwekaji sanifu wa maandishi. Bila huo, hatungeweza kutekeleza kanuni za usawazishaji mahususi kwa lugha zilizoelezwa hapo juu. Hii ni muhimu hasa kwa lugha za Afrika, ambazo zina utata usio wa kawaida kupatikana katika lugha zilizochunguzwa zaidi za k.m. Ulaya, kama vile tahajia sanifu nyingi. Tatu, seti za data zilizopo za chanzo wazi zinaweza kusaidia kutoa maamuzi ya kubuni kwa teknolojia ya lugha ya rasilimali ya chini.

## Maelezo

* Kazi iliyofanywa kama mtumishi wa muda mfupi (intern) katika Google.

1, Grafu na nyuzi za maandishi zinawakilishwa hapa kati ya mabano yaliyounganishwa kwa kamba.

2 Ingawa matokeo yetu kwa lugha fulani yanaonyesha kwamba hatua inayofuata ingekuwa nzuri.

3 https://universaldependencies.org/

4 https://wortschatz.uni-leipzig.de/en/

5 OSCAR-coprus.com

6 crubadan.org

7 https://unimorph.github.io/

8 Toleo 2.6, lililotolewa 02020.05.15.

9 OSCAR inaendelea kupanuka daima. Data iliyotumika kwa mradi huu ilipakuliwa tarehe 2020.09.09.

10 Msimbo wa programu wa mradi huu unapatikana katika https://github.com/googleinterns/text-norm-for-low-resource-languages.

11 Hatua hii inabadilisha maandishi kuwa herufi ndogo, inatumia urekebishaji wa Unicode NFC, na inatumia sheria za kiulimwengu za kilugha (k.m. kubadilisha herufi zote zinazofanana na alama ya mkato kuwa APOSTROPHE).

Unicode NFC (Umbo C la Usawazishaji) ni utenganishaji sanifu ukifuatiwa na uunganishaji sanifu. Kifupi chake rasmi kufuatana na Ukia ni 'O' (kwa Kiingereza 'o') na kifupi chake cha kimataifa ni 'OI'. Hii ni muhimu kwa sababu gramemu kadhaa ni moja kati ya zile za Ufichu na nyingine zinazofanana na hizo ni herufi za Kinicodi, kwa hiyo PROFESAó ngumu kila wakati.

12 Hatua hii inakataa sentensi nzima zenye vipashio msingi visivyo halali kwa lugha hiyo. Tokeni halali hujumuisha alama za mwanzo za hiari, zinazofuatiwa na alama za alphanumeric, zinazofuatiwa na alama za mwisho, pamoja na nyakati chache, namba kubwa, na anwani za wavuti / barua pepe. Mbinu hii ni ya kidhamira, na bila shaka itakosa baadhi ya vipashio msingi halali, lakini tunataka kuwa wahafidhina katika kile tunachoruhusu.

13 Hasa, tunahifadhi APOSTROPHE (') na HYPHEN (-), ambazo zinaweza kuhesabiwa kama grafimu katika lugha fulani.

14 Zaidi ya nafasi moja kati ya tokeni

15 Kwa mfano, perplexity ya seti za data za LCC 30K ni takriban mara mbili ya juu kuliko ile ya seti za data za LCC 10K. Tunataka kuweza kulinganisha hayo hata na tofauti hii.

16 Katika kesi yetu, sisi kuruhusu hadi tarakimu sita (pamoja na separator tarakimu) ikifuatiwa na nafasi hadi nne decimal.

17 (Menuta, 2016) inataja uchambuzi wa matini kwa mfano wa [ts], lakini haitoi maelezo ya kutosha kwa jumla ili kuitumia hapa.

18 https://zu.wikipedia.org/wiki/IAfrika, as of 02020.09.10

19 Grafimu <n̈> inapatikana tu katika takriban lugha saba na jina la bendi ya Spın̈al Tap.

20 Maumbo kamili na yaliyofupishwa yanaweza kuwa na tofauti za rejista au semantiki, sawa na Kiingereza "it is" dhidi ya "it's".

## Marejeo

Franklin Oladiipo Asahiah, Odetunji Ajadi Odejobi, and Emmanuel Rotimi Adagunodo. 2017. Restoring tone-marks in standard Yorùbá electronic text: improved model. Computer Science, 18.

Nicholas Awde and Onyekachi Wambu. 1999. Igbo-English, English-Igbo Dictionary and Phrasebook. Hippocrene Books.

Joseph Biddulph. 1997. An Introduction to Malagasy: The Language of Madagascar. J. Biddulph.

Steven Bird, Ewan Klein, and Edward Loper. 2009. Natural language processing with Python: analyzing text with the natural language toolkit. " O'Reilly Media, Inc.".

Mason Chua, Daan van Esch, Noah Coccaro, Eunjoon Cho, Sujeet Bhandari, and Libin Jia. 2018. Text normalization infrastructure that scales to hundreds of language varieties. In Proceedings of the 11th edition of the Language Resources and Evaluation Conference.

Bernard Comrie. 2009. The world's major languages. Routledge.

Florian Coulmas. 1999. The Blackwell encyclopedia of writing systems. Wiley-Blackwell.

Kyle Gorman. 2016. Pynini: A Python library for weighted finite-state grammar compilation. In Proceedings of the SIGFSM Workshop on Statistical NLP and Weighted Automata, pages 75–80, Berlin, Germany. Association for Computational Linguistics.

Arvi Hurskainen. 2004. Swahili language manager: A storehouse for developing multiple computational applications. Nordic Journal of African Studies, 13(3):363–397.

Christopher D Manning, Hinrich Schütze, and Prabhakar Raghavan. 2008. Introduction to information retrieval. Cambridge university press.

Fekede Menuta. 2016. Over-differentiation in Amharic orthography and attitude towards reform. The Ethiopian Journal of Social Sciences and Language Studies (EJSSLS), 3(1):3–32.

Esther N Oluikpe. 2014. Igbo language research: Yesterday and today. Language Matters, 45(1):110–126.

M Peche, MH Davel, and E Barnard. 2009. Development of a spoken language identification system for South African languages. SAIEE Africa Research Journal, 100(4):97–103.

Laurette Pretorius and Sonja E Bosch. 2003. Computational aids for Zulu natural language processing. Southern African Linguistics and Applied Language Studies, 21(4):267–282.
