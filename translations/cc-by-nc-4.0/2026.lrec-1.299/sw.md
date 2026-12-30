> Machine translation (sw) of "Adja-French Parallel Corpus: A New Resource for Machine Translation of a West African Under-Resourced Language" by Josue Frejus Godeme, Rolando Coto-Solano, https://aclanthology.org/2026.lrec-1.299/, licensed Creative Commons Attribution-NonCommercial 4.0 International (https://creativecommons.org/licenses/by-nc/4.0/). Translation by Ernst van Gassen (Arktos AI Lab), made with open models (fix-deepseek-v4-pro, glossary, opus-mt, qwen3.6-27b, rescue-deepseek-v4-pro, rescue-deepseek-v4-pro-bank); checked against the original by automated review, and sentences with errors were replaced by another open-model translation; not reviewed by a human; changes were made.

## Korasi Sambamba ya Adja-Kifaransa: Rasilimali Mpya kwa Tafsiri ya Mashine ya Lugha ya Afrika Magharibi yenye Rasilimali Chache

Josue Frejus Godeme, Rolando Coto-Solano

**Taasisi**  
Josue Godeme, Rolando Coto-Solano  
Dartmouth College, Dartmouth College,  
,,

## Muhtasari

Tunawasilisha korasi ya kwanza ya maandishi sambamba kwa tafsiri ya mashine ya Adja, lugha ya Gbe yenye rasilimali chache inayozungumzwa na takriban watu 1,000,000 nchini Benin na Togo. Korasi hiyo ina jozi za sentensi 10,000 za Kifaransa-Adja, ikitoa msingi kwa utafiti wa tafsiri ya mashine. Tunaweka matokeo ya msingi kwa kutumia modeli za NLLB na ByT5 zilizofanyiwa uboreshaji, na kufikia chrF++ ya 28 katika mwelekeo wa Kifaransa→Adja, na hadi chrF++ ya 34 katika mwelekeo wa Adja→Kifaransa. Kazi hii inawakilisha rasilimali ya kwanza ya umma ya tafsiri ya mashine kwa Adja. Inatoa vigezo kwa tafiti za baadaye kuhusu lugha hii ya Afrika Magharibi yenye rasilimali chache. Seti ya data inapatikana katika https://huggingface.co/datasets/JosueG/french-adja-parallel-corpus.

## Maneno Muhimu

Lugha ya Adja, korasi sambamba, tafsiri ya mashine, NLP ya rasilimali chache, lugha za Afrika Magharibi, lugha za Gbe

## 1. Utangulizi

Afrika ina zaidi ya lugha 2,000 (Eberhard et al., 2025b), ikiwakilisha mojawapo ya maeneo tajiri zaidi duniani katika utofauti wa lugha, ikiwa na karibu theluthi moja ya lugha za dunia. Miongoni mwa hizi ni Adja, lugha ya Gbe inayozungumzwa na watu takriban 1,000,000 hasa katika Benin ya kusini na Togo ya kusini-mashariki (Eberhard et al., 2025a). Licha ya idadi yake kubwa ya wazungumzaji, Adja bado ina upungufu mkubwa wa rasilimali katika suala la zana za uchakataji wa lugha asilia na seti za data. Kwa ufahamu wetu wote, hakuna korasi sambamba zinazopatikana kwa umma, mifumo ya tafsiri ya mashine, au rasilimali za kikompyuta zilizotambulishwa kwa Adja.

Ukosefu wa teknolojia ya lugha kwa Adja unachangia kutengwa kidijitali kwa wazungumzaji wake na kunazuia upatikanaji wa habari, elimu, na huduma katika lugha yao. Mgawanyiko huu wa kidijitali hauathiri tu wazungumzaji binafsi bali pia uhifadhi na uhai wa lugha yenyewe katika ulimwengu unaozidi kuunganishwa (Kornai, 2013). Kuendeleza rasilimali kwa lugha zenye upungufu wa rasilimali ni muhimu kwa utofauti wa lugha, ujumuishaji wa kidijitali, na upatikanaji sawa wa teknolojia. (Kornai, 2013)

Mifumo ya tafsiri ya mashine (MT), hasa, ina uwezo wa kuvuka vizuizi vya lugha. Hata hivyo, uundaji wa mifumo hiyo unahitaji korasi za maandishi sambamba, ambazo zimekuwa hazipo kwa Adja hadi sasa.

Makala hii inatoa michango ifuatayo:

Tunawasilisha korasi sambamba ya Kifaransa-Kiadja yenye jozi za sentensi 10,000, ikiweka msingi wa kazi ya kikompyuta kuhusu Adja

Tunatoa matokeo ya msingi ya tafsiri ya mashine kwa kutumia mbinu nne, zikijumuisha MT ya kitakwimu na ya neva. Moses SMT (Koehn et al., 2007): mfumo wa MT wa kitakwimu unaotegemea vishazi unaotumia Moses kama msingi usio wa kineva. Tunaripoti thamani za kati za BLEU na chrF++. (NLLB-200 (Team et al., 2022), mBART-50 (Liu et al., 2020), na ByT5 (Xue et al., 2022)), ikionyesha umuhimu wa korasi na changamoto zilizomo katika MT yenye rasilimali chache sana

Tunaweka vigezo vya tathmini kwa ajili ya utafiti wa baadaye wa tafsiri ya mashine ya Adja

Tunatoa korasi hiyo kwa umma chini ya leseni isiyo ya kibiashara ili kuwezesha utafiti zaidi wa kitaaluma

## 2. Kazi Zinazohusiana

## 2.1. Mipango ya Teknolojia ya Lugha ya Afrika

Harakati za kuendeleza uchakataji wa lugha asilia kwa lugha za Afrika zimepata kasi katika miaka ya hivi karibuni kupitia mashirika ya mashinani na jumuiya za utafiti. Masakhane (Orife et al., 2020), kikundi cha utafiti cha pan-Afrika kilichojitolea kuimarisha NLP kwa lugha za Afrika, kimeratibu juhudi kote barani ili kujenga mifumo ya MT kwa lugha zilizokuwa hazina rasilimali za kutosha (Wang et al., 2024; Adelani et al., 2023, 2022). Mipango ya kikanda kama vile Ghana NLP (Ghana Natural Language Processing (NLP), 2020) na Lelapa AI (Lelapa AI) imejikita katika makundi maalum ya lugha, ikizalisha seti za data na modeli kwa lugha zikiwemo Twi, Yoruba, na isiZulu.

Licha ya maendeleo haya, mapungufu makubwa bado yapo. Kati ya lugha 2,000 za Afrika (Eberhard et al., 2025b), ni sehemu ndogo tu ndiyo yenye rasilimali za kikompyuta. Lugha nyingi, zikiwemo Adja, bado hazipo kabisa katika mipango hii.

## 2.2. Tafsiri ya Mashine ya Rasilimali Ndogo

Maendeleo ya hivi karibuni katika tafsiri ya mashine ya neva yameonyesha uwezekano wa kujenga mifumo kwa lugha zenye rasilimali chache mno. Modeli za mafunzo ya awali za lugha nyingi kama vile NLLB-200 (Team et al., 2022) na mBART (Liu et al., 2020) hutumia kuhamisha mafunzo kati ya lugha ili kuboresha utendaji kwenye lugha zenye data sambamba chache. Modeli hizi zimeonyesha matokeo ya kuahidi kwenye lugha za Afrika ikiwemo Fon (Emezue and Dossou, 2020), na Nko (Doumbouya et al., 2023), hata kwa korasi za mafunzo zenye chini ya jozi 10,000 za sentensi.

Modeli za kiwango cha herufi na kiwango cha baiti kama vile ByT5 (Xue et al., 2022) zimethibitika kuwa bora hasa kwa lugha zenye mofolojia tajiri na ambatizi, kwani zinaepuka hitaji la ugawaji vipande mahususi kwa lugha. Mbinu hii ina matokeo imara kwenye lugha zenye maandishi changamano na rasilimali chache za uchakataji wa awali (Clark et al., 2022).

## 2.3. Uundaji wa Korasi Sambamba kwa Lugha zenye Rasilimali Chache

Kujenga korasi sambamba kwa lugha zenye rasilimali chache mno kunaleta changamoto kubwa. Mbinu za kawaida ni pamoja na kuchimba data za wavuti, kutafsiri seti za data za vigezo zilizopo kama FLORES-200 (Team et al., 2022), na umati wa kompyuta kupitia majukwaa kama vile Tatoeba (Tatoeba Community), na Mozilla Common Voice (Ardila et al., 2020). Ingawa uchimbaji wa wavuti unaweza kutoa data ya kiwango kikubwa, mara nyingi haipatikani kwa lugha zenye uwepo mdogo mtandaoni, kama Adja, lugha inayozungumzwa hasa. Miradi ya utafsiri wa vigezo vya upimaji hutoa data ya ubora wa juu lakini inahitaji uratibu na ufadhili mkubwa. Tatoeba inatoa suluhisho la kati, ikitoa tafsiri zilizochangiwa na jamii ambazo, ingawa si mahususi kwa kikoa, zinaweka msingi kwa ajili ya maendeleo ya MT.

## 2.4. Familia ya Lugha ya Gbe na Adja

Adja ni ya kundi la lugha la Gbe, ambalo linajumuisha Fon, Ewe, Gen, na lugha nyingine zinazohusiana kwa karibu zinazozungumzwa kote Benin, Togo, na Ghana (Kluge, 2005; Tompkins na Kluge, 2002). Sambamba na kazi yetu, Justin et al. (2025) walianzisha Eyaa-Tom, seti ya data ya usemi ya lugha nyingi kwa lugha za Togo ambayo inajumuisha kiasi kidogo cha data ya sauti ya Adja kwa ajili ya kazi za ASR na utambuzi wa lugha. Hata hivyo, hakuna korasi ya maandishi sambamba ya tafsiri ya mashine ya Adja iliyokuwepo kabla ya kazi yetu. Ingawa baadhi ya kazi za kikompyuta zimeanzishwa kwa Fon (Emezue na Dossou, 2020), Adja haijapata uangalizi wowote wa awali katika fasihi ya NLP. Kwa ufahamu wetu, kazi hii inawakilisha rasilimali ya kwanza ya kikokotozi ya MT iliyochapishwa kwa ajili ya Adja.

## 3. Uundaji wa Korasi

## 3.1. Ukusanyaji wa Data

Uteuzi wa Chanzo. Tulichagua sentensi 10,000 za Kifaransa kutoka Tatoeba (Tatoeba Community), jukwaa shirikishi la kukusanya sentensi zilizotafsiriwa zilizochangiwa na watu duniani kote. Sentensi zilichaguliwa kupitia sampuli nasibu sare kutoka seti kamili ya maingizo ya lugha ya Kifaransa yanayopatikana kwenye jukwaa, bila kuchuja kwa mada, urefu, au kikoa. Ingawa Tatoeba hutoa miundo ya sentensi na msamiati mbalimbali, sentensi hizo si mahususi kwa kikoa, hakuna udhibiti wa ubora kwenye sentensi zilizowasilishwa, vikwazo ambavyo tunashughulikia katika Sehemu ya 5.

Mchakato wa Tafsiri. Tuliunda timu ya wazungumzaji watano asilia wa Adja katika eneo la Couffo nchini Benin, eneo ambalo Adja inazungumzwa kwa wingi. Timu hiyo ilijumuisha watafsiri wawili, mwalimu wa lugha ya Adja aliyeidhinishwa na serikali na mzungumzaji mwenye uzoefu na ufasaha, na wanukuu watatu, wote wakiwa wazungumzaji asilia wa Adja.

Mchakato wa tafsiri uliendelea kama ifuatavyo katika kipindi cha miezi sita:

1. Sentensi za Kifaransa zilisomwa kwa sauti na maana zake kujadiliwa ili kuhakikisha ufahamu sahihi.

2. Watafsiri walitoa tafsiri za Adja kwa mdomo, wakidumisha matumizi ya lugha asilia.

3. Waandishi wa transkripti walirekodi tafsiri za Adja kwa maandishi

4. Tafsiri zilichapwa na kupangiliwa kwa matumizi ya kikompyuta.

Mchakato huu wa kushirikiana na wa mikono ulihakikisha ubora wa tafsiri wa juu kupitia ushirikishwaji wa moja kwa moja wa wazungumzaji asilia wenye ujuzi imara wa kusoma na kuandika katika Kifaransa na Adja. Ingawa ulihitaji nguvu kazi kubwa, mbinu hii ililazimishwa na muunganisho mdogo wa intaneti na viwango tofauti vya ujuzi wa kidijitali katika eneo hilo, changamoto za kawaida katika uhifadhi wa lugha yenye rasilimali chache. Kazi za baadaye zinaweza kuchunguza zana za kidijitali ili kurahisisha ukusanyaji wa data, ingawa vikwazo vya miundombinu bado ni vikubwa.

Uchakataji wa Data na Udhibiti wa Ubora. Kufuatia uwekaji katika mfumo wa kidijitali, jozi za sentensi zilichakatwa kupitia mnyororo maalum wa kusafisha ili kusawazisha usimbaji, kurekebisha nafasi, na kuhakikisha uthabiti wa alama ya uakifishaji kati ya chanzo cha Kifaransa na lengo la Adja. Mnyororo huo ulitumia hatua zifuatazo kwa mpangilio:

1. Usawazishaji wa Unicode (NFKC). Maandishi yote yalisawazishwa kwa umbo la NFKC, kutatua kutopatana kwa usimbaji kama vile diakritiki zilizojumuishwa dhidi ya zilizotenganishwa zinazojitokeza wakati wa kuchapa herufi za Adja kwenye kibodi tofauti.

2. Usawazishaji wa nafasi. Nafasi mbili zilibanwa; nafasi kabla ya alama ya uakifishaji ya mwisho wa sentensi (. , ! ? ; :) ziliondolewa.

3. Usawazishaji wa herufi zisizo za kawaida. Mibofyo ya nyuma ya ufizi ya Kilatini ǃ (Unicode U+01C3), ambayo mara kwa mara huingizwa na kibodi kama kibadala kinachofanana kwa kuonekana, ilibadilishwa na ASCII ! ya kawaida.

4. Uthabiti wa alama za uakifishaji pande mbili. Kwa kila jozi, alama ya uakifishaji ya mwisho wa sentensi ilikaguliwa katika pande zote mbili: ikiwa sentensi ya Kifaransa inaishia kwa ? au !, sentensi ya Adja inatakiwa kulingana; tofauti zinazoweza kutambulika kutoka kwa maneno ya kazi ya kuuliza hurekebishwa kiotomatiki, na visa visivyo na uhakika huwekewa alama kwa ukaguzi wa binadamu.

5. Ulinganishaji wa alama za kunukuu. Ikiwa sentensi ya Kifaransa ina guillemets (« ») au alama za kunukuu mbili za kawaida, alama za kunukuu zinazolingana huongezwa kwenye sentensi ya Adja.

Matumizi ya watafsiri wawili huru wanaofanya kazi kutoka kwenye nyenzo sawa ya chanzo yalitoa uthibitishaji wa ubora usio wa moja kwa moja, kwani watafsiri wote wawili walishiriki msingi sawa wa kiisimu na walitoa tafsiri thabiti. Korasi iliyosafishwa inajulikana kama seti ya data iliyosawazishwa v2 na inatumika katika majaribio yote yaliyoripotiwa katika makala hii.

## 3.2. Migawanyo ya Data

Tunaunda migawanyo miwili inayokamilishana kutoka kwa jozi 10,000 za sentensi zilezile.

Mgawanyo nasibu. Jozi zinachanganywa kwa usawa nasibu (mbegu 42) na kukatwa 80/10/10, na kutoa jozi 8,000 za mafunzo / 1,000 za uthibitishaji / 1,000 za mtihani.

Mgawanyo uliotabakishwa kwa urefu. Ili kuhakikisha seti za mafunzo, uthibitishaji, na mtihani zinashiriki usambazaji sawa wa urefu wa sentensi, kwanza tunaweka jozi zote katika makundi kulingana na urefu wa sentensi chanzi ya Kifaransa: fupi (≤ maneno 8), za kati (maneno 9–16), na ndefu (> maneno 16). Kisha tunachukua sampuli 80/10/10 kwa uwiano ndani ya kila kundi na kuunganisha matokeo, na kutoa jozi 7,999 za mafunzo / 999 za uthibitishaji / 1,002 za mtihani. Jedwali la 1 linaripoti mgawanyo uliopatikana.

Kuripoti matokeo kwenye migawanyo yote miwili kunaturuhusu kutathmini kama mgawanyo wa urefu katika seti ya majaribio unaathiri alama za tathmini. Seti za majaribio zimehifadhiwa kwa ajili ya tathmini ya mwisho na zitatumika kama vigezo sanifu vya utafiti wa siku za usoni wa MT wa Adja.

p03-02.png

Jedwali la 1: Idadi ya sentensi kwa tabaka la urefu kwa mgawanyo uliotabakishwa. Seti zote tatu zinashiriki wastani wa urefu wa chanzo wa Kifaransa wa maneno 6.4.

p03-03.png

Jedwali la 2: Takwimu za kina za korasi sambamba ya Adja-Kifaransa.

## 3.3. Takwimu za Korasi

Jedwali la 2 linawasilisha takwimu za kina za korasi yetu sambamba ya jozi 10,000 za sentensi za Adja-Kifaransa. Korasi inaonyesha sifa kadhaa ambazo zinafaa hasa kwa tafsiri ya mashine ya neva katika mazingira ya rasilimali chache. Jedwali 3 linaonyesha jozi za sentensi zinazowakilisha kutoka kwenye korasi.

Uchambuzi wa kitakwimu unafunua sifa nne muhimu za korasi:

Usambazaji wa urefu wa sentensi uliosawazishwa. Lugha zote mbili zinaonyesha urefu wa sentensi wa thamani ya kati wa maneno 6 na mikengeuko ya wastani ya kiwango (Kifaransa: σ = 2.92, Adja: σ = 3.18), ikionyesha mchanganyiko uliosawazishwa wa utata wa sentensi. Korasi inajumuisha takriban 39% ya sentensi fupi (≤ maneno 5), 59% ya sentensi za urefu wa kati (maneno 6–15), na 1.5% ya sentensi ndefu (> maneno 15). Usambazaji huu unapendekeza kukabiliwa na aina mbalimbali za miundo ya kisintaksia, kutoka kwa miundo rahisi ya vishazi katika sentensi fupi hadi sentensi ngumu zaidi zenye utegemezi na uvumishaji, huku ikiepuka masuala ya uchache wa data yanayohusiana na sentensi ndefu sana katika miktadha yenye rasilimali chache.

Utajiri wa msamiati na utata wa kimofolojia. Adja inaonyesha utofauti wa juu zaidi wa msamiati kuliko Kifaransa, ikiwa na Uwiano wa Aina-Tokeni wa 0.188 ikilinganishwa na 0.172 wa Kifaransa (9.5% ya juu zaidi). Tofauti hii, ikijumlishwa na ukubwa mkubwa wa msamiati wa Adja (vipashio msingi 12,560 dhidi ya 11,385 vya kipekee licha ya idadi za vipashio msingi kulinganishwa), inaakisi utajiri wa kimofolojia unaobainisha lugha za Gbe. Idadi kubwa za HAPAX: 66% kwa Adja na 63% kwa Kifaransa ni za kawaida kwa korasi zenye rasilimali chache na zinapendekeza fursa za upanuzi wa baadaye.

Ukubwa wa korasi unaolinganishwa. Idadi za jumla za vipashio msingi zinazokaribia kufanana (Kifaransa: vipashio msingi 66,245; Adja: vipashio msingi 66,661) huhakikisha mafunzo ya pande mbili yaliyosawazishwa, yakizuia upendeleo wa modeli unaoweza kutokea kutokana na korasi sambamba zisizolingana.

Ufunikaji wa msamiati wa kutosha. Kwa zaidi ya vipashio msingi 11,000 vya kipekee kwa kila lugha, korasi hii hunasa tofauti kubwa ya msamiati inayofaa kwa majaribio ya awali ya MT ya neva, ingawa uwiano mkubwa wa maneno yanayotokea mara moja unaonyesha manufaa yanayowezekana kutokana na data sambamba ya ziada.

p04-01.png

Jedwali 3: Jozi za sentensi zinazowakilisha kutoka kwenye korasi.

## 4. Majaribio ya Msingi

Tunaweka matokeo ya msingi kwa kutumia mbinu tatu za kisasa na mbinu moja ya kijadi:

Moses Statistical MT (Koehn et al., 2007): Tulifunza modeli ya Moses kwa sababu mbinu za zamani, za kitakwimu bado zinaweza kuwa njia bora ya kufunza seti ndogo sana za data. Tulifunza kwa mizunguko 5.

NLLB-200 (Team et al., 2022): Tunaboresha modeli ya nllb-200-distilled-600M, iliyoanzishwa kutoka kipashio msingi cha lugha ya Ewe (ewe_Latn) kama mbadala wa Adja, tukitumia uhamishaji kati ya lugha kutoka lugha ya Gbe inayopatikana iliyo karibu zaidi. Tunatumia kusimamisha mapema kwenye chrF (uvumilivu wa tathmini 10) ili kuzuia ufaafu kupita kiasi.

mBART-50 (Liu et al., 2020): Tunaboresha mbart-large-50-many-to-many-mmt, tukianzisha kutoka upachikaji wa lugha chanzo ya Kifaransa (fr_XX) kama hatua ya kuanzia kwa lengwa la Adja. Tunasajili kipashio msingi kipya cha lugha ya aj_Latn na kubadilisha ukubwa wa upachikaji wa vipashio msingi ipasavyo.

ByT5 (Xue et al., 2022): Tunaboresha byt5-base, modeli ya kiwango cha baiti ambayo haihitaji ugawaji vipashio maalum wa lugha, na kuifanya ifaayo kwa lugha yenye rasilimali chache za uchakataji wa awali.

Modeli zote tatu zimeboreshwa kwa kutumia Adafactor (kiwango cha ujifunzaji 1 × 10⁻⁴, hakuna hatua linganifu), ukubwa wa kundi 16, na usimamishaji wa mapema kwenye chrF ya uthibitishaji kwa subira 10. Tunafunza kwa hadi epoka 50 kwa kila modeli. Tunaendesha kila usanidi kwa mbegu 5 za nasibu (42, 123, 456, 789, 1024) na kuripoti wastani ± mkengeuko sanifu. Matokeo kwenye migawanyo yote miwili ya nasibu na iliyotabakishwa kwa urefu yanaripotiwa. Tathmini inatumia BLEU (Papineni et al., 2002) na chrF++ (Popović, 2017).

Jedwali la 4 linawasilisha matokeo yetu ya msingi kwa pande zote mbili za tafsiri. Mafunzo ya ByT5 yaliyotabakishwa yalikuwa na matokeo bora katika mwelekeo wa Adja-kwenda-Kifaransa. Katika mwelekeo wa Kifaransa-kwenda-Adja, ByT5 iliyotabakishwa ilikuwa na ChrF++ bora, lakini Moses wa zamani alikuwa na BLEU bora. Adja si lugha yenye mofolojia tajiri, hivyo inaleta maana kwamba n-gramu za BLEU zingempa Moses faida juu ya modeli mpya zaidi.

## 5. Mjadala na Hitimisho

Tumewasilisha korasi ya kwanza ya maandishi sambamba inayopatikana kwa umma na matokeo ya msingi ya tafsiri ya mashine kwa Adja, lugha ya Afrika Magharibi isiyo na rasilimali za kutosha. Korasi yetu ya sentensi 10,000, iliyokusanywa kupitia juhudi za ushirikiano za miezi sita na wazungumzaji asilia wa Adja nchini Benin, inatoa msingi kwa utafiti wa baadaye kuhusu teknolojia za lugha ya Adja.

## 5.1. Mwelekeo wa Baadaye

Njia kadhaa zipo kwa ajili ya kupanua na kuboresha kazi hii:

Korasi za Vikoa Mahususi. Tunapanga kuunda korasi zilizolengwa katika vikoa vya kipaumbele cha juu kama vile huduma za afya, kilimo, elimu, na huduma za serikali. Seti hizi za data za kikoa maalum zingehudumia vyema mahitaji ya vitendo ya tafsiri nchini Benin na Togo.

Haja ya utengenezaji wa ASR Adja kimsingi ni lugha ya mazungumzo, na teknolojia za lugha zenye athari kubwa kwa wazungumzaji wake huenda zikategemea usemi. Mchakato wa tafsiri ya mdomo tuliotumia ambapo watafsiri walitoa tafsiri za Adja kwa sauti kabla ya unukuzi ulibuniwa kwa sehemu kuhifadhi Adja asilia ya mazungumzo. Utengenezaji wa ASR kwa Adja ungekamilisha kazi ya MT iliyowasilishwa hapa, kuwezesha mifumo kamili ya tafsiri ya lugha ya mazungumzo ambayo inaweza kuhudumia wazungumzaji wengi wa Adja ambao huwasiliana hasa kwa usemi badala ya maandishi. Tafsiri ya mashine ilikuwa hatua ya kwanza tu.

Upatikanaji wa Data. Seti ya data inapatikana katika https://huggingface.co/datasets/JosueG/french-adja-parallel-corpupus chini ya leseni isiyo ya kibiashara kulinda dhidi ya matumizi ya unyonyaji huku ikiwezesha utafiti wa kitaaluma.

Kazi hii inawakilisha hatua ya kwanza katika safari ndefu kuelekea msaada kamili wa teknolojia ya lugha kwa Adja. Tunatumai rasilimali hii itachochea utafiti zaidi na kuonyesha uwezekano wa kujenga zana za NLP kwa lugha ambazo hazina rasilimali za kutosha.

p05-01.png

Jedwali 4: Matokeo ya msingi ya MT kwenye seti za majaribio za nasibu na zilizotabakishwa kwa urefu (wastani ± mkengeuko wa kawaida katika mbegu 5). Bora kwa kila mwelekeo kwa herufi nzito.

## 5.2. Vikwazo na Changamoto

Ingawa korasi hii inawakilisha hatua muhimu ya kwanza, vikwazo kadhaa vinapaswa kutambuliwa:

Mwingiliano wa Data Unaowezekana. NLLB-200 ilifunzwa awali kwenye korasi kubwa ya lugha nyingi ambayo inaweza kujumuisha data ya Tatoeba kwa jozi nyingi za lugha. Hata hivyo, kwa kuwa hakukuwa na data ya lugha ya Adja katika korasi yoyote ya umma wakati wa mafunzo ya NLLB, marejeleo yetu ya majaribio ya Adja hayapo katika data zoezi za NLLB. Sentensi za chanzo za Kifaransa zinaweza kuonekana katika data za mafunzo ya awali ya NLLB (katika jozi za Kifaransa–Kiingereza au nyinginezo), lakini hii haijumuishi uchafuzi wa upande wa lengwa kwa mwelekeo wa tathmini wa Kifaransa→Adja. Seti ya data ya mafunzo ya ByT5 vilevile haina data ya Adja. Kwa hiyo tunachukulia hatari ya uchafuzi wa data wenye maana kuwa hafifu.

Ubora wa Data ya Chanzo. Sentensi zetu za Kifaransa zinatoka Tatoeba, jukwaa la umati ambapo mtumiaji yeyote anaweza kuchangia tafsiri. Tatoeba haithibitishi kama wachangiaji ni wazungumzaji asilia, wala haitekelezi hatua za udhibiti ubora zaidi ya kuripoti kwa jamii. Kwa hiyo, sentensi chanzi za Kifaransa zinaweza kuwa na makosa ya kisarufi, usemi usio wa asili, au matumizi yasiyo ya kawaida ambayo yanaweza kuenea katika tafsiri za Adja.

Ukosefu wa Umaalumu wa Kikoa. Sentensi za Tatoeba hushughulikia mada nasibu bila mshikamano wa kimaudhui, zikiruka kutoka somo moja hadi jingine bila kulenga kikoa. Unasibu huu unapunguza manufaa ya korasi kwa matumizi mahususi ya kikoa kama vile huduma za afya, elimu, au huduma za serikali: mazingira ambapo tafsiri ya mashine ingekuwa ya thamani zaidi kwa wazungumzaji wa Adja.

Tofauti za Lahaja na Kimaeneo. Sentensi za Kifaransa zinaakisi matumizi ya Kifaransa ya kimataifa badala ya aina mahususi ya Kifaransa inayozungumzwa nchini Benin na Togo. Misemo ya kimaeneo, marejeleo ya kitamaduni, na msamiati unaohusiana na eneo husika huenda usiwakilishwe vya kutosha. Vivyo hivyo, ingawa wafasiri wetu walikuwa wakiishi katika mkoa wa Kouffo, Adja yenyewe inaweza kuwa na tofauti za lahaja katika jamii tofauti ambazo korasi yetu haizichukui.

Upeo wa Kiwango cha Sentensi. Korasi yetu ina sentensi zilizojitenga badala ya matini endelevu. Hii inapunguza utumikaji wake kwa kazi zinazohitaji uelewa wa kiwango cha matini endelevu, kama vile tafsiri ya hati, mifumo ya mazungumzo, au ufafanuzi unaotegemea muktadha.

Ukubwa wa Korasi. Ingawa sentensi 10,000 zinawakilisha mafanikio makubwa kwa lugha ambayo hapo awali haikuwa na kumbukumbu, bado ni ndogo ikilinganishwa na mamilioni ya jozi za sentensi ambazo kwa kawaida hutumika kufunza mifumo ya ubora wa juu ya MT. Alama za chini za BLEU tunazoziona (Sehemu ya 4) zinaakisi uhaba huu wa data.

Mwelekeo wa Tafsiri. Kwa kuwa korasi yetu ilitolewa kwa kutafsiri vyanzo vya Kifaransa kwenda Adja, kazi ya baadaye ya kukusanya maandishi ya Adja yaliyotolewa kiasilia na kuyatafsiri kwa Kifaransa ingekamilisha rasilimali hii na kuwezesha tathmini katika pande zote za lugha asili ya chanzo.

Licha ya vikwazo hivi, korasi hii inaweka msingi muhimu. Changamoto tunazozitambua zinaelekeza kwenye mwelekeo wa uboreshaji wa baadaye badala ya kudhoofisha thamani ya rasilimali ya sasa.

## Shukrani

Tunawashukuru sana wanajamii wanaozungumza Adja katika eneo la Couffo nchini Benin ambao walitoa muda wao na utaalamu wao kutafsiri na kunakili korasi hii kwa kipindi cha miezi sita. Kujitolea kwao kuandika na kuendeleza lugha yao kulifanya kazi hii iwezekane. Tunawashukuru pia jamii pana ya wazungumzaji wa Adja kwa msaada wao katika mradi huu.

## Masuala ya Kimaadili

Kazi hii inahusisha jamii ya lugha. Tulifanya kazi na wazungumzaji asilia wa Adja katika mchakato wa ukusanyaji wa data. Korasi itatolewa chini ya leseni isiyo ya kibiashara ili kulinda dhidi ya matumizi ya unyonyaji huku ikiwezesha utafiti wa kitaaluma.

## Maelezo

1 https://tatoeba.org

## 6. Marejeo

David Ifeoluwa Adelani, Marek Masiak, Israel Abebe Azime, Jesujoba Alabi, Atnafu Lambebo Tonja, Christine Mwase, Odunayo Ogundepo, Bonaventure F. P. Dossou, Akintunde Oladipo, Doreen Nixdorf, Chris Chinenye Emezue, Sana Al-azzawi, Blessing Sibanda, Davis David, Lolwethu Ndolela, Jonathan Mukiibi, Tunde Ajayi, Tatiana Moteu, Brian Odhiambo, Abraham Owodunni, Nnaemeka Obiefuna, Muhidin Mohamed, Shamsuddeen Hassan Muhammad, Teshome Mulugeta Ababu, Saheed Abdullahi Salahudeen, Mesay Gemeda Yigezu, Tajuddeen Gwadabe, Idris Abdulmumin, Mahlet Taye, Oluwabusayo Awoyomi, Iyanuoluwa Shode, Tolulope Adelani, Habiba Abdulganiyu, Abdul-Hakeem Omotayo, Adetola Adeeko, Abeeb Afolabi, Anuoluwapo Aremu, Olanrewaju Samuel, Clemencia Siro, Wangari Kimotho, Onyekachi Ogbu, Chinedu Mbonu, Chiamaka Chukwuneke, Samuel Fanijo, Jessica Ojo, Oyinkansola Awosan, Tadesse Kebede, Toadoum Sari Sakayo, Pamela Nyatsine, Freedmore Sidume, Oreen Yousuf, Mardiyyah Oduwole, Kanda Tshinu, Ussen Kimanuka, Thina Diko, Siyanda Nxakama, Sinodos Nigusse, Abdulmejid Johar, Shafie Mohamed, Fuad Mire Hassan, Moges Ahmed Mehamed, Evrard Ngabire, Jules Jules, Ivan Ssenkungu, and Pontus Stenetorp. 2023. MasakhaNEWS: News Topic Classification for African languages. In Proceedings of the 13th International Joint Conference on Natural Language Processing and the 3rd Conference of the Asia-Pacific Chapter of the Association for Computational Linguistics (Volume 1: Long Papers), pages 144–159, Nusa Dua, Bali. Association for Computational Linguistics.

David Ifeoluwa Adelani, Graham Neubig, Sebastian Ruder, Shruti Rijhwani, Michael Beukman, Chester Palen-Michel, Constantine Lignos, Jesujoba O. Alabi, Shamsuddeen H. Muhammad, Peter Nabende, Cheikh M. Bamba Dione, Andiswa Bukula, Rooweither Mabuya, Bonaventure F. P. Dossou, Blessing Sibanda, Happy Buzaaba, Jonathan Mukiibi, Godson Kalipe, Derguene Mbaye, Amelia Taylor, Fatoumata Kabore, Chris Chinenye Emezue, Anuoluwapo Aremu, Perez Ogayo, Catherine Gitau, Edwin Munkoh-Buabeng, Victoire M. Koagne, Allahsera Auguste Tapo, Tebogo Macucwa, Vukosi Marivate, Elvis Mboning, Tajuddeen Gwadabe, Tosin Adewumi, Orevaoghene Ahia, Joyce Nakatumba-Nabende, Neo L. Mokono, Ignatius Ezeani, Chiamaka Chukwuneke, Mofetoluwa Adeyemi, Gilles Q. Hacheme, Idris Abdulmumin, Odunayo Ogundepo, Oreen Yousuf, Tatiana Moteu Ngoli, and Dietrich Klakow. 2022. MasakhaNER 2.0: Africa-centric Transfer Learning for Named Entity Recognition.

Rosana Ardila, Megan Branson, Kelly Davis, Michael Kohler, Josh Meyer, Michael Henretty, Reuben Morais, Lindsay Saunders, Francis Tyers, and Gregor Weber. 2020. Common Voice: A Massively-Multilingual Speech Corpus. In Proceedings of the Twelfth Language Resources and Evaluation Conference, pages 4218–4222, Marseille, France. European Language Resources Association.

Jonathan H. Clark, Dan Garrette, Iulia Turc, and John Wieting. 2022. Canine: Pre-training an Efficient Tokenization-Free Encoder for Language Representation. Transactions of the Association for Computational Linguistics, 10:73–91.

Moussa Koulako Bala Doumbouya, Baba Mamadi Diané, Solo Farabado Cissé, Djibrila Diané, Abdoulaye Sow, Séré Moussa Doumbouya, Daouda Bangoura, Fodé Moriba Bayo, Ibrahima Sory 2. Condé, Kalo Mory Diané, Chris Piech, and Christopher Manning. 2023. Machine Translation for Nko: Tools, Corpora and Baseline Results.

David M. Eberhard, Gary F. Simons, and Charles D. Fennig. 2025a. Aja. https://www.ethnologue.com/language/ajg. In Ethnologue: Languages of the World, Twenty-eighth edition. Dallas, Texas: SIL International.

David M. Eberhard, Gary F. Simons, and Charles D. Fennig, editors. 2025b. Ethnologue: Languages of the World, twenty-eighth edition. SIL International, Dallas, Texas. Online version: https://www.ethnologue.com/insights/continents-most-indigenous-languages/.

Chris Chinenye Emezue and Femi Pancrace Bonaventure Dossou. 2020. FFR v1.1: Fon-French neural machine translation. In Proceedings of the Fourth Widening Natural Language Processing Workshop, pages 83–87, Seattle, USA. Association for Computational Linguistics.

Ghana Natural Language Processing (NLP). 2020. Ghana nlp: An open source initiative for natural language processing of ghanaian languages. https://ghananlp.github.io/.Accessed: 2025-10-22.

Bakoubolo Essowe Justin, Kodjo François Xegbe, Catherine Nana Nyaah Essuman, and Kossi Mawouéna Samuel Afola. 2025. YodiV3: NLP for Togolese languages with Eyaa-Tom dataset and the Lom metric. In Proceedings of the Sixth Workshop on African Natural Language Processing (AfricaNLP 2025), pages 143–149. Association for Computational Linguistics.

Angela Kluge. 2005. A Synchronic Lexical Study of Gbe Language Varieties: The Effects of Different Similarity Judgment Criteria. Linguistic Discovery, 3(1). PDF available: 2477k.

Philipp Koehn, Hieu Hoang, Alexandra Birch, Chris Callison-Burch, Marcello Federico, Nicola Bertoldi, Brooke Cowan, Wade Shen, Christine Moran, Richard Zens, Chris Dyer, Ondřej Bojar, Alexandra Constantin, and Evan Herbst. 2007. Moses: Open source toolkit for statistical machine translation. In Proceedings of the 45th Annual Meeting of the Association for Computational Linguistics Companion Volume Proceedings of the Demo and Poster Sessions, pages 177–180, Prague, Czech Republic. Association for Computational Linguistics.

András Kornai. 2013. Digital Language Death. PLOS ONE, 8(10):e77056.

Lelapa AI. Lelapa AI: Building AI for Africa, by Africans. https://lelapa.ai/home/. Accessed: 2025-10-22.

Yinhan Liu, Jiatao Gu, Naman Goyal, Xian Li, Sergey Edunov, Marjan Ghazvininejad, Mike Lewis, and Luke Zettlemoyer. 2020. Multilingual Denoising Pre-training for Neural Machine Translation.

Iroro Orife, Julia Kreutzer, Blessing Sibanda, Daniel Whitenack, Kathleen Siminyu, Laura Martinus, Jamiil Toure Ali, Jade Abbott, Vukosi Marivate, Salomon Kabongo, Musie Meressa, Espoir Murhabazi, Orevaoghene Ahia, Elan van Biljon, Arshath Ramkilowan, Adewale Akinfaderin, Alp Öktem, Wole Akin, Ghollah Kioko, Kevin Degila, Herman Kamper, Bonaventure Dossou, Chris Emezue, Kelechi Ogueji, and Abdallah Bashir. 2020. Masakhane – Machine Translation For Africa.

Kishore Papineni, Salim Roukos, Todd Ward, and Wei-Jing Zhu. 2002. BLEU: a Method for Automatic Evaluation of Machine Translation. In Proceedings of the 40th Annual Meeting of the Association for Computational Linguistics, pages 311–318, Philadelphia, Pennsylvania, USA. Association for Computational Linguistics.

Maja Popović. 2017. chrF++: words helping character n-grams. In Proceedings of the Second Conference on Machine Translation, pages 612–618, Copenhagen, Denmark. Association for Computational Linguistics.

Tatoeba Community. Tatoeba: A Collection of Sentences and Translations. https://tatoeba.org/en/. Collaborative, open, and free database of multilingual sentences and translations. Accessed: 2025-10-22.

NLLB Team, Marta R. Costa-jussà, James Cross, Onur Çelebi, Maha Elbayad, Kenneth Heafield, Kevin Heffernan, Elahe Kalbassi, Janice Lam, Daniel Licht, Jean Maillard, Anna Sun, Skyler Wang, Guillaume Wenzek, Al Youngblood, Bapi Akula, Loic Barrault, Gabriel Mejia Gonzalez, Prangthip Hansanti, John Hoffman, Semarley Jarrett, Kaushik Ram Sadagopan, Dirk Rowe, Shannon Spruit, Chau Tran, Pierre Andrews, Necip Fazil Ayan, Shruti Bhosale, Sergey Edunov, Angela Fan, Cynthia Gao, Vedanuj Goswami, Francisco Guzmán, Philipp Koehn, Alexandre Mourachko, Christophe Ropers, Safiyyah Saleem, Holger Schwenk, and Jeff Wang. 2022. No Language Left Behind: Scaling Human-Centered Machine Translation.

Barbara Tompkins and Angela Kluge. 2002. Sociolinguistic Survey of the Aja Language Area. Technical report, SIL International. SIL Electronic Survey Reports 2002-020.

Jiayi Wang, David Ifeoluwa Adelani, Sweta Agrawal, Marek Masiak, Ricardo Rei, Eleftheria Briakou, Marine Carpuat, Xuanli He, Sofia Bourhim, Andiswa Bukula, Muhidin Mohamed, Temitayo Olatoye, Tosin Adewumi, Hamam Mokayed, Christine Mwase, Wangui Kimotho, Foutse Yuehgoh, Anuoluwapo Aremu, Jessica Ojo, Shamsuddeen Hassan Muhammad, Salomey Osei, Abdul-Hakeem Omotayo, Chiamaka Chukwuneke, Perez Ogayo, Oumaima Hourrane, Salma El Anigri, Lolwethu Ndolela, Thabiso Mangwana, Shafie Abdi Mohamed, Ayinde Hassan, Oluwabusayo Olufunke Awoyomi, Lama Alkhaled, Sana Al-Azzawi, Naome A. Etori, Millicent Ochieng, Clemencia Siro, Samuel Njoroge, Eric Muchiri, Wangari Kimotho, Lyse Naomi Wamba Momo, Daud Abolade, Simbiat Ajao, Iyanuoluwa Shode, Ricky Macharm, Ruqayya Nasir Iro, Saheed S. Abdullahi, Stephen E. Moore, Bernard Opoku, Zainab Akinjobi, Abeeb Afolabi, Nnaemeka Obiefuna, Onyekachi Raphael Ogbu, Sam Brian, Verrah Akinyi Otiende, Chinedu Emmanuel Mbonu, Sakayo Toadoum Sari, Yao Lu, and Pontus Stenetorp. 2024. AfriMTE and AfriCOMET: Enhancing COMET to Embrace Under-resourced African Languages.

Linting Xue, Aditya Barua, Noah Constant, Rami Al-Rfou, Sharan Narang, Mihir Kale, Adam Roberts, and Colin Raffel. 2022. ByT5: Towards a token-free future with pre-trained byte-to-byte models.
