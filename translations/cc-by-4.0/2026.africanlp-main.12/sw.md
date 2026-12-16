> Machine translation (sw) of "Synthetic Data Generation Pipeline for Low-Resource Swahili Sentiment Analysis: Multi-LLM Judging with Human Validation" by Samuel Gyamfi, Alfred Malengo Kondoro, Yankı Öztürk, Richard Hans Schreiber, Vadim Borisov, https://aclanthology.org/2026.africanlp-main.12/, licensed Creative Commons Attribution 4.0 International (https://creativecommons.org/licenses/by/4.0/). Translation by Ernst van Gassen (Arktos AI Lab), made with open models (fix-deepseek-v4-pro, glossary, madlad-7b, opus-mt, qwen3.6-27b); checked against the original by automated review, and sentences with errors were replaced by another open-model translation; not reviewed by a human; changes were made.

## Mfumo wa Uzalishaji wa Data ya Uigizaji kwa Uchambuzi wa Hisia wa Kiswahili cha Rasilimali Ndogo: Uamuzi wa LLM Nyingi na Uthibitisho wa Binadamu

Samuel Gyamfi, Alfred Malengo Kondoro, Yankı Öztürk, Richard Hans Schreiber, Vadim Borisov

**Taasisi**  
Samuel Gyamfi1, Alfred Malengo Kondoro1,2, Yankı Öztürk1  
Richard H. Schreiber1, Vadim Borisov1  
1tabularis.ai  
2Hanyang University  


## Muhtasari

Licha ya kuwa na wasemaji zaidi ya milioni 100 kama lugha muhimu ya Afrika, Kiswahili bado hakina rasilimali za kutosha kwa ajili ya usindikaji wa lugha asilia, jambo ambalo linazuia maendeleo ya kiteknolojia katika Afrika Mashariki. Sisi tunawasilisha suluhisho linaloweza kuboreshwa: mtiririko wa kuzalisha data unaoweza kudhibitiwa ambao unazalisha maandishi ya Kiswahili yanayotokana na utamaduni kwa ajili ya uchambuzi wa hisia, yaliyothibitishwa kupitia majaji wa LLM wa kiotomatiki. Ili kuhakikisha uaminifu, tunafanya tathmini ya kibinadamu iliyolengwa na msemaji asilia wa Kiswahili kwenye sampuli iliyotengenezwa kwa njia ya stratified, tukifikia makubaliano ya 80.95% kati ya lebo za hisia zilizozalishwa na ukweli wa msingi wa kibinadamu, pamoja na makubaliano makali juu ya tathmini za ubora wa hakimu. Hii inaonyesha kuwa uzalishaji na tathmini ya ubora zinazotegemea LLM zinaweza kuhamishwa kwa ufanisi hadi katika lugha zenye rasilimali chache. Tunatoa seti ya data na kutoa mchakato unaoweza kurudishwa kwa pamoja, na kutoa maarifa na nyenzo za kazi kwa watafiti wa NLP katika mazingira yenye rasilimali chache. Seti yetu ya data na mchakato wote wa uzalishaji unaoweza kurudishwa vinapatikana kwa umma katika hazina ya Seti ya Data ya Hisia ya Kiswahili na hazina ya GitHub.

## 1 Utangulizi

Maendeleo katika Uchakataji wa Lugha Asilia (NLP) hayajagawanyika sawasawa katika lugha za dunia, na kuacha lugha nyingi "zenye rasilimali chache" bila data ya kutosha kwa maendeleo ya mifumo ya kisasa (Joshi et al., 2020; Nekoto et al., 2020; Hedderich et al., 2021). Kiswahili, lugha kuu ya mawasiliano ya Afrika Mashariki na ya Kati na lugha rasmi ya Umoja wa Afrika, bado ni moja ya lugha hizi zinazopata huduma chini licha ya kuwa na wasemaji zaidi ya milioni 100 (Orife et al., 2020; Ndimbo et al., 2025). Ukosefu wa takwimu unazuia maendeleo ya zana za NLP zenye ubora wa juu kwa Kiswahili na kuna hatari ya kupanua pengo la kidijitali. Mofolojia ya lugha hiyo ya kuambatanisha na mfumo wake tata wa ngeli huongeza changamoto zaidi, kwa kuwa miundo hiyo ya kiisimu mara nyingi haiwakilishwi vya kutosha katika korasi zinazotawaliwa na Kiingereza na lugha nyingine zenye rasilimali nyingi (Gutman and Avanzati, 2013; Arnett and Bergen, 2024).

Uzalishaji wa data sintetiki (wakati mwingine data bandia (Borisov na Schreiber, 2024)) kwa kutumia modeli msingi, hasa modeli kubwa za lugha (LLMs) (Bommasani et al., 2022), unatoa mbadala unaoweza kupanuka badala ya ufafanuzi wa kibinadamu (Liu et al., 2024; Nadas et al., 2025). Hata hivyo, kuzalisha maandishi sintetiki ya ubora wa juu, yenye utofauti, na yaliyokita mizizi kiutamaduni kwa lugha zenye rasilimali chache kunahitaji udhibiti makini ili kuhakikisha uaminifu wa kiisimu (Kirk et al., 2024; Li et al., 2023).

Kazi hii inatoa mtiririko wa data unaoweza kudhibitiwa kwa lugha ya Kiswahili unaowezesha LLMs kuzalisha maandishi yanayozingatia utamaduni, hutumia LLM kama mwamuzi (Zheng et al., 2023) kwa ajili ya kupima ubora kwa vigezo mbalimbali, na huchuja kwa nguvu ili kuhifadhi sampuli zenye ubora wa juu tu. Tunathibitisha njia hii kupitia tathmini ya kibinadamu yenye nguvu, tukifikia makubaliano ya 80.95% kati ya lebo za hisia zilizozalishwa na ukweli wa msingi wa mzungumzaji asilia. Kwenye benchimaki ya AfriSenti (Muhammad et al., 2023), mifano iliyofanywa kwa ubora na data yetu ya sintetiki inaonyesha faida thabiti za macro-F1 juu ya misingi ya sifuri-shot, ikionyesha kuwa usimamizi wa sintetiki uliohakimishwa unaweza kuhamisha uwezo wa hisia kwa uaminifu katika mazingira yenye rasilimali ndogo.

Michango yetu kuu ni kama ifuatavyo:

1. Mfumo wa utengenezaji unaoweza kudhibitiwa kwa Kiswahili unaochanganya vikwazo vya hisia, eneo, kipengele, toni, na umuhimu wa kitamaduni.

2. Utaratibu wa kuhukumu unaotegemea LLM uliothibitishwa dhidi ya ukweli msingi wa binadamu.

3. Ushahidi wa kimajaribio unaonyesha kuwa data ya sintetiki iliyotathmini inaboresha utendaji wa uainishaji wa hisia za Kiswahili kwenye AfriSenti.

## 2 Kazi Zinazohusiana

Kazi za awali kuhusu lugha zenye rasilimali chache zinashughulikia upungufu wa data kupitia Ujifunzaji hamishi, mbinu kati ya lugha na nusu-kusimamiwa, na lebo za usimamizi mbali, mara nyingi zikibadilisha uwezo wa kupanua kwa kelele (Hedderich et al., 2021). Kazi ya hivi karibuni inazidi kuunga mkono upanuzi wa data, ikiwa ni pamoja na tafsiri ya nyuma na uzalishaji wa data ya sintetiki inayotokana na LLM, kama mbadala wa annotasheni ya mikono.

Kuongezeka kwa data ya kitamaduni. Njia za awali zilitegemea mabadiliko yaliyotegemea kanuni kama vile kubadilisha manano na mabadiliko ya kiwango cha tokeni (Feng et al., 2021), ambayo ni rahisi kutumia lakini hutoa anuwai inayokidhi na inaweza kuleta makosa ya sarufi (Wei and Zou, 2019). Kazi zinazohusiana pia zimechunguza mbinu rahisi za kuongeza data, kama vile kuongeza data kwa muktadha kwa ajili ya MT ya Kiingereza-Kiswahili yenye rasilimali chache, ikitoa faida za wastani (Gitau na Marivate, 2023).

Uchambuzi wa Hisia katika Mazingira ya Rasilimali Ndogo. Uchambuzi wa hisia ni kazi ya NLP inayochunguzwa kwa upana kwa ajili ya kutengeneza mifano ya maoni yaliyoonyeshwa katika maandishi (Medhat et al., 2014; Wankhade et al., 2022), lakini mbinu zilizobuniwa kwa lugha zenye rasilimali nyingi mara nyingi hazihamasishwi vizuri kwa LRLs (Joshi et al., 2020).

Kwa Kiswahili, uhaba wa korasi kubwa zenye ubora wa juu zilizo na lebo zinazolinganishwa na vigezo vya Kiingereza, kama vile IMDb au Yelp, bado ni kikwazo kikuu (Tunga na David, 2025). Changamoto hii inachangiwa na muundo wa lugha, ambao hujumuisha mofimu zinazobeba hisia ndani ya aina za kitenzi tata na hufanya kuwa vigumu kutofautisha alama na vipengele (Arnett na Bergen, 2024; Mathayo na Kondoro, 2025), vilevile na tofauti za kitamaduni zinazoonyeshwa kwa njia ya misemo, methali, na misemo inayotegemea muktadha ambayo mifano ya lugha nyingi iliyofundishwa kwa data ya Kimagharibi mara nyingi hushindwa kukamata (Muhammad et al., 2023). Katika kujibu, juhudi za hivi karibuni zimeanzisha vigezo maalum kama vile AfriSenti (Muhammad et al., 2023) na kuchunguza uzalishaji wa takwimu bandia ili kupunguza uhaba wa takwimu zilizo na lebo (Sundarreson na Kumarapathirage, 2024), mwelekeo ambao kazi hii inazidi kusonga mbele.

Mifano ya AI Inayotengeneza kwa Ajili ya Data ya Uzalishaji. Njia za zamani za kutengeneza kama vile GANs na VAEs zilichunguzwa kwa ajili ya uzalishaji wa maandishi (Goodfellow et al., 2014; Kingma and Welling, 2022), lakini zilitoa udhibiti mdogo kwa ajili ya usanidi wa data maalum kwa kazi (Liu et al., 2024).

Utoaji wa mifumo mikubwa ya lugha umesaidia kwa kiasi kikubwa uzalishaji wa data ya sintetiki (Nadas et al., 2025; Davidson et al., 2025; Sundarreson and Kumarapathirage, 2024), na kuruhusu uzalishaji wa maandishi yenye mtindo na muktadha thabiti kupitia uagizaji (Brown et al., 2020). Kazi za awali hutumia LLM kwa uundaji wa data sintetiki katika kazi mbalimbali kama vile uainishaji wa maandishi, ufuataji wa maagizo, kujibu maswali, na utoaji wa taarifa (Li et al., 2023; Tan et al., 2024; IR-LLM Community, 2023), kwa kutumia mbinu zikiwemo udokezaji wa sifuri na kwa mifano, mifumo ya kujielekeza (Wang et al., 2023), na uzalishaji jalizi kwa upekuzi (Lewis et al., 2020). Tafiti za hivi karibuni zinaonyesha zaidi kwamba LLM za mwalimu zilizoboreshwa zinaweza kuzalisha korasi sintetiki kubwa kwa ajili ya mafunzo ya mifano ya wanafunzi wadogo, dhana ambayo ni yenye ufanisi hasa katika mazingira ya rasilimali chache (Kaddour na Liu, 2024).

Data ya Uzalishaji kwa Lugha za Rasilimali Ndogo. Ingawa kuna seti za data zenye ubora wa juu zilizoandikwa na binadamu kwa baadhi ya lugha zenye rasilimali chache, ikiwa ni pamoja na Kiswahili (Tunga na David, 2025; Zawuya et al., 2025), mara nyingi huwa na kiwango kidogo, na kufanya uzalishaji wa data bandia kuwa mkakati mkuu wa upanuzi wa rasilimali (Doshi na Bhattacharyya, 2024). Tafsiri ya mashine ya neva ya rasilimali ndogo bado inatumia mbinu ya msingi ya kutafsiri tena (Li et al., 2020; Bojar et al., 2016), huku utafiti wa hivi karibuni ukichunguza matumizi ya LLM katika uzalishaji wa data ya sintetiki. Hata hivyo, utendaji wa LLM mara nyingi hupungua katika mazingira ya LRL kutokana na kutokuwa na usawa wa data za mafunzo ya awali (Wang et al., 2024; Qin et al., 2025), hali inayohamasisha mikakati ya kubadilika kama vile uboreshaji wa lugha nyingi (Moskvoretskii et al., 2024), uhamisho kati ya lugha (Latouche et al., 2024), na udokezaji maalum (Deshpande et al., 2024). Utafiti unaohusiana pia huchunguza data ya bandia inayotokana na tafsiri ya mashine (translationese) kwa ajili ya mafunzo ya awali ya mfano wa lugha katika lugha za Kihindi (Doshi et al., 2024). Kwa Kiswahili hasa, kizazi cha retrieval-augmented kimetumika kwa AI ya mazungumzo, ikionyesha uwezo wa kuunganisha LLMs na vyanzo vya nje vya maarifa katika muktadha huu wa rasilimali ndogo (Ndimbo et al., 2025).

Kushughulikia utata wa mofolojia. Lugha zenye umbofasi mkubwa na za kuunganisha, kama Kiswahili, zinaleta changamoto zinazojulikana kwa NLP kutokana na mfuatano msongamano wa morfeme za uigizaji na utoleaji. Mbinu za kawaida za kuwakilisha maneno ya chini, kama vile byte-pair encoding (BPE), mara nyingi huenda kinyume na mipaka ya mofimu za lugha hizo, na kuanzisha upungufu na kuficha muundo wa sarufi (Arnett na Bergen, 2024). Kazi za awali zinaonyesha kuwa njia zinazotambua umbo la maneno (morphology-aware) za ugawaji wa sehemu za maneno, kama vile kutumia algoriti ya Prefix-Root-Postfix-Encoding (PRPE) kwa tafsiri ya mashine (Chen na Fazio, 2021), zinaweza kufaidisha kwa kiasi kikubwa mazingira yenye rasilimali chache.

Utafiti wa lugha na kompyuta wa Kiswahili unaangazia umbo la kitenzi lenye muundo mkubwa na nafasi nyingi ambalo husababisha makosa ya mgawanyiko katika mifano ya neva (Wahome et al., 2023; Mathayo and Kondoro, 2025), jambo linaloongeza msingi wa mbinzo za kisheria kama SwaRegex, transduza ya leksikal ya hali finyu inayofikia usahihi wa juu katika mgawanyiko wa tenzi (Muthee et al., 2022). Kazi ya hivi karibuni inaonyesha zaidi kuwa umbo la Kiswahili lina tija kubwa katika mazingira ya kidijitali, na muundo mpya wa utolezi na mifumo ya kurudia kurudia inayoibuka chini ya mchanganyiko wa lugha na matumizi ya mitandao ya kijamii (Makulilo, 2025; Gabriel et al., 2018). Ingawa mbinu yetu haifanyi uteuzi wa mofolojia kwa uwazi, matokeo haya yanahamasisha tathmini ya uwezekano wa mofolojia wa matini ya Kiswahili iliyozalishwa.

Udhibiti wa ubora na tathmini. Kiini muhimu cha uzalishaji wa data ya sintetiki ni kutathmini ubora wake na faida yake. Vipimo vya otomatiki kama BLEU (Papineni et al., 2002), ROUGE (Lin, 2004), na METEOR (Banerjee na Lavie, 2005) hutumika sana lakini mara nyingi huonyesha uhusiano mdogo na hukumu za binadamu (Schmidtová et al., 2024; Pillutla et al., 2021). Kutathmini utendaji wa kazi za mbele bado ni kiwango cha dhahabu (Guo et al., 2024). Kazi ya hivi karibuni inachunguza kutumia LLM zenyewe kama watathmini au "mahakimu" (Zheng et al., 2023), sawa na mbinu iliyopitishwa katika mkondo wetu wa uchakataji. Kuhakikisha utofauti na kuepuka mabadiliko ya usambazaji pia ni masuala muhimu (Nadas et al., 2025). Kufanya kazi mbalimbali kwaweza pia kuathiri ubora wa data za sanisia (Li et al, 2023).

Kazi yetu inajenga kwenye ufahamu huu kwa kutumia mkakati wa kuagiza LLM changamani uliobuniwa hasa kwa Kiswahili, ukijumuisha maagizo yanayohusiana na utamaduni, na kutumia mifumo mingi ya utambuzi wa ubora inayotegemea LLM, na kisha kutathmini ufanisi wa mchakato huu katika kazi za uainishaji wa hisia. Tunachangia seti kubwa ya data iliyotengenezwa kwa kutumia njia hii na kutathmini ubora wake kulingana na hukumu za kiotomatiki, kutoa ufahamu juu ya ufanisi wa na changamoto zinazokabili njia hii kwa Kiswahili.

## 3 Mkondo wa Uchakataji wa Uzalishaji wa Data Sintetiki

Katika sehemu hii, tunataja mchakato wetu wa kuzalisha data ya usanifu, ambao unajumuisha hatua tano.

## 3.1 Hatua ya 1: Ufafanuzi wa Vigezo

Ili kuhakikisha utofauti bila kutegemea sampuli za mbegu, tunaelezea seti kamili ya vigezo vya kizazi vinavyoweza kudhibitiwa vinavyohusisha hisia, muundo, ubora, na muktadha wa semantiki. Hisia zinaigwa kwa kipimo cha alama 5 chenye thamani za kati (k.m., 1.5, 4.5) ili kunasa tofauti ndogondogo, huku uzito wa juu wa sampuli ukipewa hisia zisizoegemea upande wowote ili kuakisi mgawanyo wa kiasili. Urefu wa Lengo unatoka kwa mfupi (maneno 10-25) hadi mpana (maneno 250-300), ukikubali kuwa LLM hazifuati daima kikwazo cha idadi ya maneno kwa ukali. Ili kuiga kelele za ulimwengu halisi, tunaanzisha kigezo cha Ubora Unaotarajiwa kuanzia duni kabisa hadi bora kabisa, kikielekeza waziwazi kutokamilika kama vile makosa ya uchapaji. Tofauti za semantiki zinadhibitiwa kupitia seti zilizochaguliwa za Domains, Aspects, na Tones: domains zinajumuisha makundi zaidi ya 160 yanayohusiana na uzoefu wa kidijitali wa Afrika Mashariki (mfano, fedha za simu, siasa, ukarimu, teknolojia), aspects zinajumuisha vipimo zaidi ya 180 vya tathmini (mfano, ubora, huduma kwa wateja, umuhimu wa kitamaduni), na tones zinajumuisha hali zaidi ya 50 za hisia kama vile dharau au kukata tamaa lakini wenye matumaini. Udhibiti huu wa kina unawezesha uzalishaji wa data ya sintetiki iliyopangwa kwa muundo mkubwa na tofauti kwa uboreshaji imara wa kazi za mkondo wa chini; orodha kamili ya vigezo inatolewa katika Kiambatisho E.

## 3.2 Hatua ya 2: Uundaji wa Ingizo

Mfumo wetu ulitumia violezo viwili tofauti vya ingizo: kimoja kwa kuzalisha sampuli na kingine kwa kutathmini sampuli hizo. Hizi zilitolewa kwa mifano ya jenereta na mifano ya hakimu, kwa mtiririko huo, na zilijazwa kwa nguvu na vigezo vya randomized wakati wa mchakato wa kizazi. Tulitathmini kwa uwazi matumizi ya ingizo la jenereta lililoandikwa katika lugha lengwa ili kukuza ufuasi wa karibu zaidi wa kimtindo. Maelezo ya ziada kuhusu muundo na muundo wa ombi yanatolewa katika Kiambatisho B.

## 3.3 Hatua ya 3: Uzalishaji wa Maandishi ya Uigizaji

Ili kuongeza utofauti wa lugha na mtindo katika data zinazozalishwa, tunatumia mifano miwili tofauti ya jenereta: Llama 3 70B (AI@Meta, 2024) na Gemini Flash 2.0 (Google DeepMind). Miundo hiyo hutumika kwa namna ya kupishana, ikiruhusu tabia za uzalishaji zinazokamilishana kujitokeza katika vikoa, toni, na mipangilio ya hisia. Mifano yote miwili ilichaguliwa kulingana na ushahidi wa uwezo mkubwa wa lugha nyingi na uwezekano wa kugundua data nyingi za Kiswahili wakati wa mafunzo ya awali, kama ilivyopendekezwa na ukubwa wa mfano, nyaraka za mtumaji, na utendaji wa lugha nyingi ulioripotiwa. Mfumo wenyewe hauna upendeleo kuhusu idadi ya jumla ya sampuli zilizozalishwa na unaweza kupanuliwa hadi kwenye data kubwa bila kikomo kadiri rasilimali za kompyuta zinavyoruhusu.

p04-01.png

Picha 1: Mfumo uliopendekezwa wa utengenezaji thabiti wa data ya usindikaji.

## 3.4 Hatua ya 4: Uamuzi wa Kiotomatiki kwa Kutumia Muungano wa Vifaa Vingi

Baada ya kuzalisha sampuli zote 50,000 za Kiswahili bandia kwa kutumia mifano yetu miwili ya kuzalisha, tulitekeleza mkakati kamili wa tathmini ya kielektroniki ili kutathmini ubora wa sampuli na kuamua mwamuzi wa kuaminika zaidi kwa ajili ya kuchuja kwa kiwango kikubwa.

Uchaguzi wa mtindo wa kuhukumu. Tulitathmini waamuzi watatu tofauti wa LLM ili kutoa alama kwa sampuli zilizotengenezwa: GPT-4o mini (OpenAI, 2024), Claude 4.5 Haiku (Anthropic, 2025), na Grok 4.1 Fast (xAI, 2025). Mifano hii ilichaguliwa kulingana na utendaji wao kwenye viwango vya umma, ufanisi wa gharama kwa tathmini ya kiwango kikubwa, na kutolewa hivi karibuni kwa hali ya sanaa. Kila mwamuzi alipima sampuli katika vipimo vitano: usahihi wa lugha (0-5), umuhimu wa kitamaduni (0-5), usawa wa hisia (0-5), kufuata maagizo (0-5), na ubora wa jumla (0-10).

Tathmini ya Pamoja. Hakimu wote watatu walipima kikamilifu seti ya sampuli 50,000 zilizozalishwa kwa kujitegemea. Kisha tulifanya majaribio ya pamoja, tukichukua wastani wa alama kati ya hakimu watatu na kulinganisha utendaji wa pamoja dhidi ya utendaji wa kila hakimu binafsi. Tuliona uwiano imara wa Pearson kati ya waamuzi, hasa kati ya GPT-4o mini na wastani wa mjumuisho.

Uchunguzi wa uthibitisho wa binadamu. Ili kuthibitisha uaminifu wa waamuzi wetu wa kiotomatiki, tulifanya tathmini ya binadamu iliyolenga kwenye seti ndogo ya sampuli 126. Msemaji asili wa Kiswahili mwenye uzoefu katika lugha za Afrika Mashariki alipitia kila sampuli, akitoa maelezo ya kweli ya hisia na maamuzi huru ya ubora katika vipimo vitano vya tathmini vilivyotumiwa na waamuzi wa kiotomatiki. Kulinganisha alama za binadamu dhidi ya alama za hakimu wa kiotomatiki kulisema makubaliano makali katika hakimu wote, na vipimo vya utendaji vilivyoelezwa kwa undani katika Kiambatisho C.

Uchaguzi wa mwisho wa hakimu. Kulingana na matokeo haya ya uthibitishaji, tulichagua GPT-4o mini (OpenAI, 2024) kama hakimu pekee kwa mnyororo wetu wa mwisho wa uchujaji. Uamuzi huu unaweka kipaumbele ufanisi wa gharama na uwezo wa kurudishwa: kwa kuonyesha kuwa mfumo mmoja wa bei nafuu unaweza kutumika kama mtihani wa kuaminika wakati unapotathminiwa kwa usahihi, tunatoa ramani ya vitendo kwa watafiti katika mazingira yenye rasilimali chini ambao wanaweza kukosa bajeti za vikundi vya mifumo mingi yenye bei kubwa. Utendaji wa GPT-4o mini ulikuwa karibu sawa na ule wa kikundi kamili huku ikitoa gharama za inferensi chini kwa kiasi kikubwa, ikifanya iwe chaguo bora kwa kueneza hadi seti yetu ya data kamili.

## 3.5 Hatua ya 5: Uchujaji wa Kiotomatiki na Uthibitishaji wa Seti ya Data

Kwa kutumia GPT-4o mini kama mwamuzi aliyechaguliwa, tulichuja dataset kamili ya sampuli 50,000 zilizozalishwa kulingana na alama zao za jumla za ubora. Tulitumia kizingiti cha Ubora wa Jumla ≥ 5 (kati ya 10), tukiondoa moja kwa moja sampuli yoyote iliyoangukia chini ya kiwango hiki. Kizingiti hiki kilichaguliwa ili kusawazisha ukubwa wa seti ya data na uhakika wa ubora, tukihifadhi sampuli zilizoendelea viwango vya chini vinavyokubalika huku tukiondoa tu matokeo duni sana.

Hatua hii ya kuchuja ilidumisha sampuli 47,980. Kama hatua ya mwisho ya uchakataji wa awali, tulisafisha sampuli zilizobaki kwa kuondoa vizalia vyovyote vya uumbizaji (kama vile mabano au vishikilia nafasi vilivyotumika kuongoza uzalishaji), tukihakikisha kuwa maandishi yalikuwa tayari kwa matumizi halisi kwa ajili ya mafunzo ya kazi zinazofuata.

## 4 Uchambuzi wa Data ya Uzalishaji

## 4.1 Uchambuzi wa Ubora wa Ndani na Uzalishaji

Kutoka kwenye seti ya awali ya sampuli 50,000 zilizozalishwa, 47,980 zilibaki baada ya kuchujwa kwa alama ya Ubora wa Jumla ≥ 5 (kati ya 10), kama ilivyotolewa na hakimu wa GPT-4o mini.

p05-01.png

Picha 2: Ramani ya joto ya uhusiano wa Pearson kati ya vipimo vitano vya uhakiki: Usahihi wa Lugha (LC), Uhusiano wa Kitamaduni (CR), Mlinganyo wa Hisia (SA), Ufuatiliaji wa Maagizo (IF), Ubora wa Jumla (OQ).

Usambazaji wa Alama za Hakimu: Hakimu aliyechaguliwa, GPT-4o mini, alitoa alama katika vipimo vitano. Usambazaji wa alama hizi kwa sampuli ya awali 50,000 umeonyeshwa katika Jedwali 1. Ramani ya joto kwenye Picha 2 inaonyesha uhusiano chanya kati ya vipimo vyote vya uhakimu, na Ubora wa Jumla ukihusiana kwa nguvu na Ufuatiliaji wa Maagizo (r=0.85) na kwa kiasi na Usahihi wa Lugha (r=0.69) na Ulinganifu wa Hisia (r=0.68).

Ulinganisho wa Vigunduzi: Gemini Flash 2.0 kwa ujumla ilifanya vizuri zaidi kuliko Llama3-70B katika ubora uliokadiriwa, ikipata alama za wastani za juu zaidi katika vipimo vyote (Jedwali 1). Kwa kipekee, Gemini Flash 2.0 ilifanikiwa kupata wastani wa Ubora wa Jumla wa 7.81 ikilinganishwa na 6.55 kwa Llama3-70B. Tofauti hizi ni thabiti katika vipimo vyote vya tathmini.

## 4.2 Uthibitisho wa Binadamu na Uchambuzi wa Umbo la Neno

Ili kuthibitisha uaminifu wa mchakato wetu wa kiotomatiki wa uzalishaji na uhakiki, tulifanya tathmini ya kibinadamu iliyolengwa kwenye sehemu nasibu iliyotengenezwa kwa njia ya stratified ya sampuli 126 zilizozalishwa (zilizoelezwa katika Sehemu 3.4). Msemaji asili wa Kiswahili mwenye uzoefu katika lugha za Afrika Mashariki alipitia kila sampuli, akitoa maelezo ya kweli ya hisia na maamuzi huru ya ubora.

Usahihi wa Hisia wa Kizalishaji: Kama ilivyochorwa katika Mchoro 3a, tuligundua usahihi wa 80.95% (Cohen's Kappa ya 0.706) kati ya lebo za hisia zilizowasilishwa na LLM zetu za kizalishaji (Llama 3 70B na Gemini Flash 2.0) na hisia za msingi za binadamu. Matriksi ya kuchanganyikiwa inaonyesha kuwa wingi mkubwa wa sampuli ulipigwa lebo kwa usahihi, na kuwa na matukio 2 tu ya hasi batili na matukio 3 ya chanya batili, ukithibitisha kuwa vizalishaji vyetu hutoa maandishi yanayolingana na hisia kwa uaminifu.

p05-02.png

p05-03.png

Picha 3: Matokeo ya uthibitishaji wa binadamu yanayoonyesha makubaliano makubwa ya hisia na athari ya utata wa kimorfolojia kwenye viwango vya makosa. (a) Matriksi ya Uchanganuzi: Uchanganuzi wa hisia wa binadamu dhidi ya LLM (b) Kiwango cha Makosa kwa Utata wa Kimorfolojia

Uchambuzi wa Utata wa Kimofolojia: Kiswahili ni lugha ambatizi ambapo viashiria vya hisia mara nyingi husimbwa ndani ya mofolojia changamano ya vitenzi (k.m., si-ta-ku-pend-a; NEG-FUT-2SG-love-FV, "Sitakupenda"). Ili kuchunguza iwapo utata wa mofolojia unaathiri mifano ya makosa, kila sampuli ilipewa alama ya utata wa mofolojia (1-5) kulingana na idadi ya nafasi zilizogunduliwa za kiambishi ndani ya kitenzi (mkataba wa somo, wakati/aspect, kukanusha, alama ya kitu, upanuzi wa kitenzi). Alama ziliagizwa kupitia ukaguzi wa mkono na msemaji asilia kufuatia vigezo vinavyolingana vya nafasi.

p06-01.png

Jedwali 1: Alama za wastani zilizopimwa na mkengeuko wao wa kawaida kwa mfano wa kizalishaji (Kuchujwa mapema, N=50,000). Mfano wa Gemini unaonyesha utendaji bora zaidi katika vigezo vyote.

Kama ilivyoonyeshwa katika Kielelezo 3b, kiwango cha juu cha makosa (takriban 39%) kilitokea katika viwango vya utata wa wastani (score 2), wakati sampuli zenye mofolojia ngumu sana (score 5) hazikuonyesha makosa ya hisia katika sehemu hii. Uchambuzi wa ubora unaonyesha kwamba uainishaji wa makosa hutokana kidogo na muundo wa kimaumbile wenyewe na zaidi kutokana na vipengele vya vitendo kama vile kukinga, alama za heshima, na kutokuwa na uhakika wa tathmini. Umbo la kitenzi lenye mabadiliko mengi lakini lenye muundo wa kawaida linalingana zaidi na mifumo ya data ya mafunzo, na kutoa hitimisho thabiti zaidi za hisia. Matokeo haya yanaashiria kuwa mofolojia ya kiwango cha mazungumzo inayojumuishwa na mienendo ya kimahusiano inaweka changamoto kubwa kuliko miundo yenye mofolojia nyingi lakini yenye utaratibu wa kimuundo, huku ikithibitisha uthabiti wa mchakato huo dhidi ya utajiri wa mofolojia ya Kiswahili.

## 5 Uhakiki wa Majaribio wa Mnyororo wa Data ya Uzalishaji

Mbali na kutathmini mifano mitatu ya hisia za lugha nyingi iliyofunzwa kabla, tulifundisha na kutathmini mfano rahisi wa msingi wa DistilBERT (Sanh et al., 2019) kwenye data yetu iliyozalishwa. Utendaji wao ulithibitishwa kwenye seti ya majaribio ya Kiswahili ('swa') ya kiwango cha AfriSenti (Muhammad et al., 2023), ukilinganisha utendaji wao wa sifuri-shoti dhidi ya utendaji baada ya uboreshaji modeli kwa kutumia data zetu zilizotengenezwa pekee. Kipimo kilichochaguliwa kilikuwa macro F1 kama njia ya kushughulikia vyema kutokuwa na usawa wa darasa, pamoja na kutoa tathmini ya haki ya utendaji. uboreshaji ulitumia vigezo vya juu vifuatavyo: kiwango cha kujifunza cha 5 × 10<sup>−5</sup>, epoki 5, kiboreshaji cha AdamW (Loshchilov na Hutter, 2019)) pamoja na maktaba ya HuggingFace Transformers (Wolf et al., 2020), vigezo vya juu vilivyobaki ni chaguo-msingi kwa modeli au paketi iliyochaguliwa.

p06-02.png

Kielelezo 4: Alama za Macro F1 kwenye AfriSenti-Swahili: Zero-Shot dhidi ya Iliyorekebishwa kwa Data Sintetiki.

## 5.1 Matokeo

Uboreshaji wa seti yetu ya data ya bandia uliboresha sana utendaji wa mifano yote mitatu ya uainishaji wa hisia za lugha nyingi, pamoja na mfano wa distilbert-base-uncased uliofundishwa kwenye seti ya mtihani wa AfriSenti-Swahili ikilinganishwa na uwezo wao wa zero-shot (Picha 4, Jedwali 2). Miundo yote ilinufaika kutokana na uboreshaji kwa kutumia data yetu sintetiki. Hata mifano midogo kama mfano wetu wa Tabularis wa uchambuzi wa hisia wa lugha nyingi na mfano wa msingi wa distilbert uliofunzwa pekee kwa uchambuzi wa hisia za Kiswahili inaonyesha utendaji bora ukilinganishwa na mifano mikubwa sana. Mifano kama vile nlptown/bert-base-multilingual-uncased-sentiment iliyofundishwa kwa kutumia korasi kubwa ya data bado ilipata manufaa kutokana na mafunzo.

## 6 Majadiliano na Kazi ya Baadaye

Mfumo wetu wa utengenezaji wa data sintetiki unaonyesha mkakati unaofaa wa kuongeza data kwa Kiswahili. Uboreshaji mkubwa katika utendaji wa uchambuzi wa hisia baada ya uboreshaji kwenye data hii iliyozalishwa na LLM unasisitiza thamani yake kwa kurekebisha mifano iliyopo ya lugha nyingi. Kulingana na hukumu za kiotomatiki, Gemini Flash 2.0 ilikuwa jenereta yenye ufanisi zaidi kuliko Llama3-70B kwa kazi hii.

p07-01.png

Jedwali 2: Utendaji wa Mfano wa Hisia (Macro F1) kwenye Seti ya Majaribio ya AfriSenti-Swahili

p07-02.png

Picha 5: Matrix ya kuchanganyikiwa kwa mifano iliyoboreshwa na data ya bandia, iliyotathminiwa kwenye seti ya majaribio ya AfriSenti-Swahili.

Hali ya kushindwa inayorudiwa katika ujalizaji data wa lugha yenye rasilimali chache ni kuenea kwa "translationese," yaani maandishi ambayo ni sahihi kisarufi lakini yamepoteza maana ya kitamaduni. Kwa kuuliza na kutathmini umuhimu wa kitamaduni, kama vile matumizi ya methali (maneno ya hekima) na mashirika ya ndani, mchakato wetu unakwenda zaidi ya kutafsiri tu. Upatanifu wa juu kati ya mtathmini wa binadamu na jaji wa LLM unathibitisha kwamba mifano ya kisasa, inapoulizwa kwa usahihi, inaweza kutofautisha kati ya tafsiri ya kawaida na maandishi yenye mwangwi wa kiutamaduni. Mafanikio ya utendaji katika AfriSenti, kipimo kinachojulikana kwa sampuli ngumu na za mazungumzo, yanaonyesha kwamba msingi wa kitamaduni ni kigezo muhimu katika kuhamisha mafanikio ya kujifunza kwa lugha za Kiafrika.

Mapungufu yanajumuisha tofauti za asili kati ya data ya sintetiki na ya ulimwengu halisi, makinzani katika sampuli zilizozalishwa (wakati mwingine zikiomba toni na hisia zinazokinzana kama matokeo ya uingizaji wa vigezo vilivyochaguliwa kwa nasibu), na changamoto za ndani za benchimaki ya AfriSenti. Zaidi ya hayo, ingawa tulithibitisha hakimu wetu wa kiotomatiki dhidi ya msingi wa binadamu, tulitumia alama mbichi za uamuzi kwa ajili ya kuchuja. Kama ilivyobainishwa na mifumo ya hivi karibuni ya takwimu kwa ajili ya tathmini za LLM (Lee et al., 2025), makadirio ghafi kutoka kwa waamuzi wasiokamilika yanaweza kuanzisha upendeleo, uwezekano wa kukadiria utendaji juu zaidi katika viwango vya chini vya usahihi au kukadiria chini zaidi katika viwango vya juu. Mizunguko ya baadaye ya mchakato huu ingepata faida kutokana na kutumia makadirio yaliyorekebishwa kwa upendeleo na kujenga vipindi vya ujasiri vinavyozingatia waziwazi unyeti na umaalumu wa hakimu.

Maana ya neno "lugha yenye rasilimali chache" haijathibitishwa kwa makubaliano kamili kati ya watafiti wa teknolojia za lugha (Cieri et al., 2016). Tofauti katika taarifa zinazopatikana na malengo ya utafiti kama huo husababisha bila kuepukika utata fulani katika kile kinachoweza kueleweka kutoka kwa neno: msongamano mdogo wa data, lugha zisizofundishwa sana, uhaba wa rasilimali, utumiaji mdogo wa kompyuta, na upendeleo mdogo ni miongoni mwa maana dokezi zinazowezekana (Singh, 2008). Tunatafsiri lugha yenye rasilimali chache kama ile isiyo na uwezo wa kufaidika moja kwa moja kutoka kwa mbinu za takwimu za hali ya sasa kwa sababu ya upungufu wake wa data iliyopangwa.

Ingawa ni lugha isiyofanyiwa utafiti wa kutosha katika kazi za NLP, Kiswahili kinafurahia sifa ya kuwa lugha rasmi katika nchi kadhaa, utamaduni wa fasihi iliyoandikwa, na lahaja zilizoandikwa vizuri (Miachina, 1981). Tunatambua kuwa mbinu zilizoelezwa katika makala hii zinadhani uwezo wa LLM za kisasa kuzalisha maandishi kwa urahisi katika lugha lengwa na huenda zisiweze kuzalishwa tena kwa idadi kubwa sana ya lugha za dunia.

Kazi ya baadaye inapaswa kutoa kipaumbele kwa tathmini ya binadamu iliyopanuliwa ya data ya sintetiki, hasa kushughulikia mshikamano wa semantiki. Mtaalamu wetu wa lugha asilia alibainisha kwamba mifano iliyokuwa na methali zilizotengenezwa, ingawa ilikuwa sahihi kisarufi, haikulingana na mazingira ambayo yalionekana. Upotofu huu huenda unatokana na mchanganyiko wa kistokastiki wa vigezo tofauti vya uzalishaji (kwa mfano, kuomba methali ndani ya ripoti ya hitilafu ya kiufundi). Uchunguzi zaidi unahitajika ili kuboresha vikwazo vya ingizo, kuhakikisha kuwa alama za kitamaduni zinatumika tu pale zinapofaa kwa muktadha.

## 7 Hitimisho

Kazi hii inaonyesha kwamba uzalishaji wa data sintetiki unaodhibitiwa kwa makini, unapounganishwa na tathmini ya ubora ya kiotomatiki inayotegemea LLM na uthibitishaji wa binadamu unaolenga, hutoa njia inayofaa na inayoweza kupanuliwa kwa ajili ya kuendeleza uchambuzi wa hisia katika lugha zenye muundo changamano wa kimofolojia, lugha zenye rasilimali chache kama vile Kiswahili. Kwa kuunganisha vikwazo vya uzalishaji vya kina na uhakimu wa vipengele vingi na uchujaji mkali, mchakato wetu hutoa maandishi ya sintetiki yenye mshikamano wa lugha na msingi wa kitamaduni ambayo huhamishika kwa ufanisi kwenye shughuli za uainishaji wa hisia za baadaye. Uthibitisho wa kimajaribio unaonyesha makubaliano makali kati ya wahakimu wa kiotomatiki na alama za wasemaji asilia, kusaidia uaminifu wa mbinu za LLM-kama-hakimu zaidi ya mazingira yenye rasilimali nyingi. Uboreshaji wa mifano ya lugha nyingi kwenye seti ya data inayotokana hutoa maboresho thabiti ya F1 jumla kuu juu ya viwango vya msingi vya zero-shot kwenye kigezo cha AfriSenti-Swahili, ikithibitisha kwamba usimamizi sintetiki wa ubora wa juu unaweza kuziba kwa maana mapengo ya data yenye lebo. Mbali na Kiswahili, matokeo yetu yanapendekeza kwamba kuchanganya uzalishaji unaoweza kudhibitiwa, tathmini ya kiotomatiki, na usimamizi wa kibinadamu unaochaguliwa hutoa mwongozo unaoweza kuzalishwa tena kwa ajili ya kujenga rasilimali za NLP katika lugha zenye uhaba wa rasilimali ambapo ufafanuzi wa kibinadamu ni ghali au hauwezekani.

## Maelezo

1 tabularisai/multilingual-sentiment-analysis (tabularisai et al., 2025), lxyuan/distilbert-base-multilingual-cased-sentiments-student, na nlptown/bert-base-multilingual-uncased-sentiment

2 distilbert/distilbert-base-cased

## Marejeo

AI@Meta. 2024. Llama 3 model card.

Anthropic. 2025. Claude haiku 4.5. https://www.anthropic.com/news/claude-haiku-4-5. Released: 2025-10-15.

Catherine Arnett and Benjamin K. Bergen. 2024. Why do language models perform worse for morphologically complex languages?

Satanjeev Banerjee and Alon Lavie. 2005. METEOR: An automatic metric for MT evaluation with improved correlation with human judgments. In Proceedings of the ACL Workshop on Intrinsic and Extrinsic Evaluation Measures for Machine Translation and/or Summarization, pages 65-72, Ann Arbor, Michigan. Association for Computational Linguistics.

Ondřej Bojar, Rajen Chatterjee, Christian Federmann, Yvette Graham, Barry Haddow, Matthias Huck, Antonio Jimeno Yepes, Philipp Koehn, Varvara Logacheva, Christof Monz, Matteo Negri, Aurélie N. Névéol, Mariana Neves, Martin Popel, Matt Post, Raphael Rubino, Carolina Scarton, Lucia Specia, Marco Turchi, and 2 others. 2016. Findings of the 2016 conference on machine translation (WMT16). In Proceedings of the First Conference on Machine Translation, Volume 2: Shared Task Papers, pages 131-198, Berlin, Germany. Association for Computational Linguistics.

Rishi Bommasani, Drew A. Hudson, Ehsan Adeli, Russ Altman, Simran Arora, Sydney von Arx, Michael S. Bernstein, Jeannette Bohg, Antoine Bosselut, Emma Brunskill, Erik Brynjolfsson, Shyamal Buch, Dallas Card, Rodrigo Castellon, Niladri Chatterji, Annie Chen, Kathleen Creel, Jared Quincy Davis, Dora Demszky, and 95 others. 2022. On the opportunities and risks of foundation models. Preprint, arXiv:2108.07258.

Vadim Borisov and Richard H Schreiber. 2024. Open artificial knowledge. arXiv preprint arXiv:2407.14371.

Tom B. Brown, Benjamin Mann, Nick Ryder, Melanie Subbiah, Jared D. Kaplan, Prafulla Dhariwal, Arvind Neelakantan, Pranav Shyam, Girish Sastry, Amanda Askell, Sandhini Agarwal, Ariel Herbert-Voss, Gretchen Krueger, Tom Henighan, Rewon Child, Aditya Ramesh, Daniel M. Ziegler, Jeffrey Wu, Clemens Winter, and 12 others. 2020. Language models are few-shot learners. In Advances in Neural Information Processing Systems, volume 33, pages 1877-1901. Curran Associates, Inc.

William Chen and Brett Fazio. 2021. Morphologicallyguided segmentation for translation of agglutinative low-resource languages. In Proceedings of the 4th Workshop on Technologies for MT of Low Resource Languages (LoResMT2021), pages 20-31, Virtual. Association for Machine Translation in the Americas.

Christopher Cieri, Mike Maxwell, Stephanie Strassel, and Jennifer Tracey. 2016. Selection criteria for low resource language programs. In Proceedings of the Tenth International Conference on Language Resources and Evaluation (LREC'16), pages 4543-4549, Portorož, Slovenia. European Language Resources Association (ELRA).

Tim Davidson, Benoit Seguin, Enrico Bacis, Cesar Magalhaes, and Hamza Harkous. 2025. Orchestrating synthetic data with reasoning. In SynthData @ ICLR2025.

Tejas Deshpande, Nidhi Kowtal, and Raviraj Joshi. 2024. Chain-of-translation prompting (cotr): A novel prompting technique for low resource languages. Preprint, arXiv:2409.04512.

Meet Doshi and Pushpak Bhattacharyya. 2024. Synthetic data for multilingual nlp: A survey. CFILT, IIT Bombay.

Meet Doshi, Raj Dabre, and Pushpak Bhattacharyya. 2024. Pre-training language models using translationese. In Proceedings of the 2024 Conference on Empirical Methods in Natural Language Processing, pages 5843-5862, Miami, Florida, USA. Association for Computational Linguistics.

Steven Y Feng, Varun Gangal, Jason Wei, Sarath Chandar, Soroush Vosoughi, Teruko Mitamura, and Eduard Hovy. 2021. A survey of data augmentation approaches for nlp. arXiv preprint arXiv:2105.03075.

B. Gabriel, Bisamaza Emilien, and Ndayishimiye Jean Léonard. 2018. Morphological doubling theory to two bantu languages reduplication: A comparative perspective of kinyarwanda and swahili. International Journal of English and Literature, 3:31-40.

Catherine Gitau and Vukosi Marivate. 2023. Textual augmentation techniques applied to low resource machine translation: Case of swahili.

Ian J. Goodfellow, Jean Pouget-Abadie, Mehdi Mirza, Bing Xu, David Warde-Farley, Sherjil Ozair, Aaron Courville, and Yoshua Bengio. 2014. Generative adversarial networks. Preprint, arXiv:1406.2661.

Google DeepMind. Gemini flash. https://deepmind.google/models/gemini/flash/.

Yue Guo, Tal August, Gondy Leroy, Trevor Cohen, and Lucy Lu Wang. 2024. APPLS: Evaluating evaluation metrics for plain language summarization. In Proceedings of the 2024 Conference on Empirical Methods in Natural Language Processing, pages 9194-9211, Miami, Florida, USA. Association for Computational Linguistics.

Alejandro Gutman and Beatriz Avanzati. 2013. Swahili. The Language Gulper.

Michael A. Hedderich, Lukas Lange, Heike Adel, Jannik Strötgen, and Dietrich Klakow. 2021. A survey on recent approaches for natural language processing in low-resource scenarios. In Proceedings of the 2021 Conference of the North American Chapter of the Association for Computational Linguistics: Human Language Technologies, pages 2545-2568, Online. Association for Computational Linguistics.

IR-LLM Community. 2023. Awesome information retrieval in the age of large language model. GitHub repository.

Pratik Joshi, Sebastin Santy, Amar Budhiraja, Kalika Bali, and Monojit Choudhury. 2020. The state and fate of linguistic diversity and inclusion in the NLP world. In Proceedings of the 58th Annual Meeting of the Association for Computational Linguistics, pages 6282-6293, Online. Association for Computational Linguistics.

Jean Kaddour and Qi Liu. 2024. Synthetic data generation in low-resource settings via fine-tuning of large language models. Preprint, arXiv:2310.01119.

Diederik P Kingma and Max Welling. 2022. Auto-encoding variational bayes. Preprint, arXiv:1312.6114.

Hannah Rose Kirk, Jatinder Singh, and Bertie Vidgen. 2024. Transparency in the wild: Navigating transparency in a deployed ai system to broaden need-finding approaches. In Proceedings of the 2024 ACM Conference on Fairness, Accountability, and Transparency (FAccT '24), Rio de Janeiro, Brazil. ACM.

Gaetan Lopez Latouche, Marc-André Carbonneau, and Benjamin Swanson. 2024. Zero-shot cross-lingual transfer for synthetic data generation in grammatical error detection. In Proceedings of the 2024 Conference on Empirical Methods in Natural Language Processing, pages 3002-3016, Miami, Florida, USA. Association for Computational Linguistics.

Chungpa Lee, Thomas Zeng, Jongwon Jeong, Jy yong Sohn, and Kangwook Lee. 2025. How to correctly report llm-as-a-judge evaluations. Preprint, arXiv:2511.21140.

Patrick Lewis, Ethan Perez, Aleksandra Piktus, Fabio Petroni, Vladimir Karpukhin, Naman Goyal, Heinrich Küttler, Mike Lewis, Wen-tau Yih, Tim Rocktäschel, and 1 others. 2020. Retrieval-augmented generation for knowledge-intensive NLP tasks. In Advances in Neural Information Processing Systems, volume 33, pages 9459-9474.

Hongliang Li, Yang Gao, Jingbo Zhao, and Philip S. Yu Zhou. 2020. Revisiting back-translation for low-resource machine translation between chinese and vietnamese. IEEE Access, 8:115032-115041.

Zhuoyan Li, Hangxiao Zhu, Zhuoran Lu, and Ming Yin. 2023. Synthetic data generation with large language models for text classification: Potential and limitations. In Proceedings of the 2023 Conference on Empirical Methods in Natural Language Processing, pages 10443-10461, Singapore. Association for Computational Linguistics.

Chin-Yew Lin. 2004. ROUGE: A package for automatic evaluation of summaries. In Text Summarization Branches Out, pages 74-81, Barcelona, Spain. Association for Computational Linguistics.

Ruibo Liu, Jerry Wei, Fangyu Liu, Chenglei Si, Yanzhe Zhang, Jinmeng Rao, Steven Zheng, Daiyi Peng, Diyi Yang, Denny Zhou, and Andrew M. Dai. 2024. Best practices and lessons learned on synthetic data. Preprint, arXiv:2404.07503.

Ilya Loshchilov and Frank Hutter. 2019. Decoupled weight decay regularization. In International Conference on Learning Representations.

Prisca Boniphace Makulilo. 2025. Morphological productivity and lexical innovation in swahili: Digital communication and language transformation in social media spaces. Language, Technology, and Social Media.

Irene Masiringi Mathayo and Alfred Malengo Kondoro. 2025. Unveiling swahili verb conjugations: A comprehensive dataset for low-resource nlp. In Proceedings of the 2024 8th International Conference on Natural Language Processing and Information Retrieval, NLPIR '24, page 149-156, New York, NY, USA. Association for Computing Machinery.

Walaa Medhat, Ahmed Hassan, and Hoda Korashy. 2014. Sentiment analysis algorithms and applications: A survey. Ain Shams Engineering Journal, 5(4):1093-1113.

E.N. Miachina. 1981. The swahili language: a descriptive grammar.

Viktor Moskvoretskii, Nazarii Tupitsa, Chris Biemann, Samuel Horváth, Eduard Gorbunov, and Irina Nikishina. 2024. Low-resource machine translation through the lens of personalized federated learning. In Findings of the Association for Computational Linguistics: EMNLP 2024, pages 8806-8825, Miami, Florida, USA. Association for Computational Linguistics.

Shamsuddeen Hassan Muhammad, Idris Abdulmumin, Seid Muhie Yimam, David Ifeoluwa Adelani, Ibrahim Sa'id Ahmad, Nedjma Ousidhoum, Abinew Ali Ayele, Saif M. Mohammad, Meriem Beloucif, and Sebastian Ruder. 2023. AfriSenti: A Twitter sentiment analysis benchmark for african languages. In Proceedings of the 2023 Conference on Empirical Methods in Natural Language Processing, pages 13968-13981, Singapore. Association for Computational Linguistics.

Mutwiri George Muthee, Mutua Makau, and Omamo Amos. 2022. Swaregex: a lexical transducer for the morphological segmentation of swahili verbs. African Journal of Science, Technology and Social Sciences.

Mihai Nadas, Laura Diosan, and Andreea Tomescu. 2025. Synthetic data generation using large language models: Advances in text and code.

Edmund V. Ndimbo, Qin Luo, Gimo C. Fernando, Xu Yang, and Bang Wang. 2025. Leveraging retrieval-augmented generation for swahili language conversation systems. Applied Sciences, 15(2):524.

Wilhelmina Nekoto, Vukosi Marivate, Tshinondiwa Matsila, Timi Fasubaa, Taiwo Fagbohungbe, Solomon Oluwole Akinola, Shamsuddeen Muhammad, Salomon Kabongo Kabenamualu, Salomey Osei, Freshia Sackey, Rubungo Andre Niyongabo, Ricky Macharm, Perez Ogayo, Orevaoghene Ahia, Musie Meressa Berhe, Mofetoluwa Adeyemi, Masabata Mokgesi-Selinga, Lawrence Okegbemi, and Laura Martinus. 2020. Participatory research for low-resourced machine translation: A case study in african languages. In Findings of the Association for Computational Linguistics: EMNLP 2020, pages 2144-2160, Online. Association for Computational Linguistics.

OpenAI. 2024. Gpt-4o system card. Preprint, arXiv:2410.21276.

Iroro Fred O. Orife, Julia Kreutzer, Blessing Sibanda, Daniel Whitenack, Kathleen Siminyu, Laura Martinus, Jamiil Toure Ali, Jade Abbott, Vukosi Marivate, Salomon Kabongo, Musie Meressa, Espoir Murhabazi, Orevaoghene Ahia, Elan van Biljon, Arshath Ramkilowan, Adewale Akinfaderin, Alp Öktem, Wole Akin, Ghollah Kioko, and 7 others. 2020. MASAKHANE - machine translation for africa. In Proceedings of the AfricaNLP Workshop 2020 colocated with ICLR 2020.

Kishore Papineni, Salim Roukos, Todd Ward, and WeiJing Zhu. 2002. Bleu: a method for automatic evaluation of machine translation. In Proceedings of the 40th Annual Meeting of the Association for Computational Linguistics, pages 311-318, Philadelphia, Pennsylvania, USA. Association for Computational Linguistics.

Krishna Pillutla, Swabha Swayamdipta, Rowan Zellers, John Thickstun, Sean Welleck, Yejin Choi, and Zaid Harchaoui. 2021. MAUVE: Measuring the gap between neural text and human text using divergence frontiers. In Advances in Neural Information Processing Systems, volume 34, pages 25154-25167. Curran Associates, Inc.

Libo Qin, Qiguang Chen, Yuhang Zhou, Zhi Chen, Yinghui Li, Lizi Liao, Min Li, Wanxiang Che, and Philip S. Yu. 2025. A survey of multilingual large language models. Patterns (N Y), 6(1):101118.

Victor Sanh, Lysandre Debut, Julien Chaumond, and Thomas Wolf. 2019. Distilbert, a distilled version of bert: smaller, faster, cheaper and lighter. In NeurIPS EMC2W orkshop.

Patrícia Schmidtová, Saad Mahamood, Simone Balloccu, Ondřej Dušek, Albert Gatt, Dimitra Gkatzia, David M Howcroft, Ondřej Plátek, and Adarsa Sivaprasad. 2024. Automatic metrics in natural language generation: A survey of current evaluation practices. arXiv preprint arXiv:2408.09169.

Anil Kumar Singh. 2008. Natural language processing for less privileged languages: Where do we come from? where are we going? In Proceedings of the IJCNLP-08 Workshop on NLP for Less Privileged Languages.

Pushpika Sundarreson and Sapna Kumarapathirage. 2024. Sentigen: Synthetic data generator for sentiment analysis. Journal of Computing Theories and Applications, 1(4):461-477. tabularisai, Samuel Gyamfi, Vadim Borisov, and Richard H. Schreiber. 2025. multilingual-sentiment-analysis (revision 69afb83). https://huggingface.co/tabularisai/multilingual-sentiment-analysis.

Zhen Tan, Dawei Li, Song Wang, Alimohammad Beigi, Bohan Jiang, Amrita Bhattacharjee, Mansooreh Karami, Jundong Li, Lu Cheng, and Huan Liu. 2024. Large language models for data annotation and synthesis: A survey. In Proceedings of the 2024 Conference on Empirical Methods in Natural Language Processing, pages 930-957, Miami, Florida, USA. Association for Computational Linguistics.

Mahadia Tunga and Davis David. 2025. Introducing a swahili social media sentiment analysis dataset for the telecom industry. Language Resources and Evaluation.

Maina Wahome, Agus Subiyanto, and Oktiva Herry Chandra. 2023. An analysis of swahili verbal inflection and derivational morphemes: An item and arrangement approach. Journal of Languages, Linguistics and Literary Studies.

Daniel Wang, Tim Bakkenes, and Anton Johansson. 2024. Fine tuning methods for low-resource language. OpenReview Submission.

Yizhong Wang, Yeganeh Kordi, Swaroop Mishra, Alisa Liu, Noah A. Smith, Daniel Khashabi, and Hannaneh Hajishirzi. 2023. Self-instruct: Aligning language models with self-generated instructions. In Proceedings of the 61st Annual Meeting of the Association for Computational Linguistics (Volume 1: Long Papers), pages 13484-13508, Toronto, Canada. Association for Computational Linguistics.

Mayur Wankhade, Annavarapu Chandra Sekhara Rao, and Chaitanya Kulkarni. 2022. A survey on sentiment analysis methods, applications, and challenges. Artificial Intelligence Review, 55(7):5731-5780.

Jason Wei and Kai Zou. 2019. EDA: Easy data augmentation techniques for boosting performance on text classification tasks. In Proceedings of the 2019 Conference on Empirical Methods in Natural Language Processing and the 9th International Joint Conference on Natural Language Processing (EMNLPIJCNLP), pages 6382-6388, Hong Kong, China. Association for Computational Linguistics.

Thomas Wolf, Lysandre Debut, Victor Sanh, Julien Chaumond, Clement Delangue, Anthony Moi, Pierric Cistac, Tim Rault, Remi Louf, Morgan Funtowicz, Joe Davison, Sam Shleifer, Patrick von Platen, Clara Ma, Yacine Jernite, Julien Plu, Canwen Xu, Teven Le Scao, Sylvain Gugger, and 3 others. 2020. Transformers: State-of-the-art natural language processing. In Proceedings of the 2020 Conference on Empirical Methods in Natural Language Processing: System Demonstrations, pages 38-45, Online. Association for Computational Linguistics. xAI. 2025. Grok 4.1 fast. https://x.ai/blog/grok-4-1-fast. Released: 2025-11-19.

Chaddy Anthony Zawuya, Alfred Malengo Kondoro, Diana Rwegasira, and Juma H. Lungo. 2025. Maneno yetu: Dynamic corpus construction and pre-training for swahili nlp. In Proceedings of the 34th ACM International Conference on Information and Knowledge Management, CIKM '25, page 6564-6569, New York, NY, USA. Association for Computing Machinery.

Lianmin Zheng, Wei-Lin Chiang, Ying Sheng, Siyuan Zhuang, Zhanghao Wu, Yonghao Zhuang, Zi Lin, Zhuohan Li, Dacheng Li, Eric P. Xing, Hao Zhang, Joseph E. Gonzalez, and Ion Stoica. 2023. Judging llm-as-a-judge with mt-bench and chatbot arena. Preprint, arXiv:2306.05685.

## Sababu za Uchaguzi wa Mfano wa Hakimu

Uchaguzi wa mifano ya "Hakimu" kwa majaribio ya awali ya kundi (yaliyoelezwa katika Sehemu 3.4) ulitokana na mchanganyiko wa uwezo wa utendaji, gharama, na upatikanaji wakati wa utafiti.

1. GPT-4o mini: Mfano huu ulichaguliwa hasa kutokana na upatikanaji wake, kasi, na ufanisi wa gharama. Kama mfano kutoka OpenAI (OpenAI, 2024), tulidhani kuwa ulizoezeshwa kwenye korasi kubwa na mbalimbali ya data ya intaneti, ikiwa na uwezekano wa kujumuisha kiasi kikubwa kinachostahili cha maandishi ya Kiswahili, na hivyo kuifanya iwe mgombea imara kwa uthibitishaji wa lugha. Utendaji wake katika jaribio letu la awali ulionyesha uhusiano mkubwa na miundo mikubwa na ghali zaidi, na hivyo kuifanya iwe chaguo bora kwa kueneza mchakato wa uhakimu hadi kwenye seti kamili ya data.

2. Grok 4.1 Fast: Mfano huu (xAI, 2025) ulijumuishwa katika mkusanyiko wetu wa awali kwa kuzingatia nafasi yake ya juu kwenye OpenRouter na bei yake ya ushindani. Tulilenga kuongeza utofauti katika "paneli ya waamuzi" kwa kujumuisha mfano kutoka xAI ili kupunguza upendeleo unaoweza kuwepo ulio asili ya kutumia usanifu wa mfano wa mtoa huduma mmoja tu.

3. Claude 4.5 Haiku: Ilichaguliwa kama mwakilishi wa familia ya mfano wa Anthropic (Anthropic, 2025), Claude 4.5 Haiku ilichaguliwa kutokana na kutolewa kwake hivi karibuni kama mfano wa hali ya juu (SOTA). Iliipa usawa unaovutia wa kufuata maagizo ya ubora wa juu na gharama za chini za makisio ikilinganishwa na mifano mikubwa ya Opus au Sonnet.

## B Uundaji wa Vidokezo

Sehemu hii inafafanua violezo vya ingizo vinavyotumika kuzalisha maandishi ya Kiswahili yenye sifa maalum na kwa ajili ya tathmini ya baadaye ya maandishi yaliyozalishwa. Violezo hivi vilibuniwa ili kuongoza mifano ya lugha kwa ufanisi.

## B.1 Kiolezo cha Ingizo la Uzalishaji

Muundo ufuatao ulitumika kuelekeza mfano wa lugha ya jenereta (mfano, Llama3-70B, Gemini-Flash) kuzalisha maandishi ya Kiswahili. Vishikilia nafasi (k.m., criteria['sentiment']) hujazwa kiotomatiki wakati wa utekelezaji kulingana na vigezo mahususi kwa kila sampuli inayotakikana.

## Kiolezo cha Ingizo la Uzalishaji wa Maandishi ya Kiswahili

Tafadhali tengeneza maandishi ya Kiswahili yanayokidhi vigezo vifuatavyo kwa umakini mkubwa:

1. Mwelekeo wa Hisia (Sentiment): {criteria['sentiment']}

2. Kikoa/Mada (Domain): {criteria['domain']}

3. Kipengele Maalum (Aspect): {criteria['aspect']}

4. Mtindo wa Lugha (Tone): {criteria['tone']}

5. Urefu Unaolengwa (Target Length): {criteria['target_length']}

6. Ubora Unaotarajiwa (Desired Quality): {criteria['desired_quality']}

## Maagizo Muhimu Zaidi:

Utamaduni wa Afrika Mashariki: Jumuisha methali, misemo, au marejeleo yanayofahamika katika utamaduni wa Kiswahili/Afrika Mashariki inapowezekana na kwa njia ya asili. Lenga muktadha wa kitamaduni unaoeleweka.

Lugha Bora: Tumia Kiswahili sanifu na sahihi kisarufi. Zingatia matumizi ya visawe na msamiati unaofaa.

Upekee wa Kienyeji: Ongeza maelezo au vidokezo vinavyoonyesha uelewa wa mazingira ya Afrika Mashariki (k.m., majina ya maeneo, bidhaa za kawaida, hali za kijamii).

Fuata Maagizo: Hakikisha maandishi yanayotokana yanaakisi kwa uaminifu vigezo vyote vilivyotolewa (hisia, kikoa, kipengele, mtindo, urefu, ubora).

Muundo wa Majibu: Tafadhali toa maandishi yaliyotengenezwa PEKEE, bila maelezo ya ziada, utangulizi, au hitimisho lako mwenyewe.

Weka maandishi yote ndani ya mabano ya mraba '[ ]'.

## Mfano wa muundo unaotarajiwa:

[<Weka maandishi yako ya Kiswahili yaliyotengenezwa hapa>]

## B.2 Kiolezo cha Ingizo cha Kutathmini

Ili kutathmini maandishi ya Kiswahili yaliyozalishwa, template ifuatayo ilitolewa kwa mfano wa kuhukumu. Mahali la badilisho {criteria_str} hubadilishwa na mnyororo wa JSON unaofafanua vigezo vya awali vya uzalishaji, {text} hubadilishwa na maandishi ya Kiswahili yatakayotathminiwa, na {criteria['sentiment']} hubadilishwa na hisia lengwa kwa ajili ya ukaguzi maalum wa usawa.

p13-01.png

## C Majaribio ya Pamoja

Katika sehemu hii, tunawasilisha matokeo ya kiasi ya majaribio yetu ya mkusanyiko wa waamuzi. Michoro hii inaonyesha kiwango cha upatanifu kati ya waamuzi waliochaguliwa wa LLM na utendaji wao binafsi dhidi ya wa pamoja wakilinganishwa na ukweli wa msingi uliofafanuliwa na binadamu.

p15-01.png

Kielelezo 6: Ramani ya Joto ya Uwiano wa Alama za Uamuzi: Matriksi hii inaonyesha uwiano wa Pearson kati ya vipimo tofauti vya tathmini katika kundi la waamuzi.

p15-02.png

Picha 7: Vipimo vya Utendaji wa Hakimu: Ulinganisho wa mifano ya hakimu binafsi na pamoja ya mwisho dhidi ya ukweli wa binadamu kwa Uhusiano wa Pearson (kushoto) na Hitilafu ya Wastani Kabisa (kulia).

## D Sampuli Zilizozalishwa

Sehemu hii inatoa mifano ya kielelezo ya data sintetiki iliyotengenezwa wakati wa majaribio yetu. Twaonyesha sampuli zilizopata alama za chini za ubora kwa ujumla, tukiangazia aina za kawaida za kushindwa, zikifuatiwa na sampuli zilizohukumiwa kuwa za ubora wa juu, zikionyesha uzalishaji wenye mafanikio kulingana na vigezo vilivyobainishwa.

## D.1 Mifano ya Sampuli za Ubora wa Chini (Ubora_Wote < 5)

Sampuli zifuatazo zilikadiriwa kuwa na alama ya ujumla ya_Quality chini ya 5, ikionyesha mageuzo ya maana kutokana na utokezwaji unaotakikana au kushindwa kufuata maagizo.

p16-patch01.png

p17-patch01.png

p18-01.png

p18-patch02.png

## D.2 Mifano ya Sampuli za Ubora wa Juu (Ubora_Wote ≥ 5)

Kinyume chake, sampuli zifuatazo zilikadiriwa kwa alama ya Overall_Quality ya 5 au zaidi, ikionyesha ufuasi wenye mafanikio wa vigezo vilivyobainishwa na ubora mzuri wa uzalishaji. Kati ya sampuli zote zilizozalishwa, 47980 ziligawiwa kama nzuri (Overall_Quality ≥ 5). Tunaonyesha mifano mitano inayowakilisha hapa chini.

p18-patch01.png

p19-patch02.png

p19-patch01.png

p20-patch03.png

p20-patch02.png

p20-patch01.png

p21-patch01.png

## E Vigezo Kamili za Uzalishaji

Sehemu hii inatoa seti kamili ya thamani zilizotumika kwa kila vigezo vya kuzalisha katika mchakato wetu wa data ya sintetiki. Wakati wa uzalishaji, thamani moja kutoka kila katika kategoria ilichaguliwa kwa nasibu ili kuunda matokeo mbalimbali na yaliyodhibitiwa.

## E.1 Thamani za Hisia

Kipimo cha hisia kinajumuisha thamani 8 kwa sampuli zilizopimwa (sauti ya wastani inachaguliwa mara nyingi zaidi):

1 - Mbaya sana

1.5 - Hasi Sana

2 - Hasi

3 - Neutral (2x uzito)

4 - chanya

4.5 - chanya sana

5 - chanya sana

## E.2 Thamani za Urefu wa Lengo

Vipimo vya urefu ni pamoja na hesabu ya maneno:

Micro (10-25 maneno)

Mfupi sana (maneno 25-50)

Muda mfupi (maneno 50-100)

Kati-mfupi (75-125 maneno)

Kati (100-150 maneno)

Kati-mrefu (125-175 maneno)

Mrefu (150-200 maneno)

Mrefu sana (200-250 maneno)

Upana (250-300 maneno)

## E.3 Thamani za Ubora Zinazotaka

Viwango vya ubora vinatoka kwa duni hadi bora sana, ikiwa ni pamoja na kelele zilizokusudiwa:

Mbaya sana

maskini sana

Dhaifu

Chini ya wastani

sawa

wastani

Zaidi ya wastani

Nzuri

Mzuri sana

Zuri sana

Bora sana

Maalum

Na makosa ya kisarufi

Chini

Mediocre

Decent

ya kuridhisha

hisia

## E.4 Tone Maadili (50 + makundi)

Mizani ya sauti inafanya kazi kutoka hisia rahisi hadi hali changamano za kihisia:

hisia

Uchambuzi

Sarcastic (2x)

Mwenye shauku

Rasmi

Kawaida

Vichekesho

Mzito

Mwenye matumaini

Mwenye wasiwasi

Uchambuzi

Mwenye huruma

Critical

Kuthamini

Tofauti

Mwenye shauku

Kutafakari

Hasira

Wakifurahi.

Melancholic

Wasiwasi

Kujiamini

Imechanganyikiwa

Mwenye shauku

Kukatishwa tamaa

Ecstatic

Imechoswa

Mwenye kushukuru.

Nostalgic

Lengo

Kucheza

Kutafakari

Mwenye Mashaka

Imeshangaza

Tentative

Whimisical

Ushawishi

Imehuzunisha lakini ina matumaini

Diplomatic

Tembe

Kuondolewa

Motivational

Ulinzi

Apologetic

Imetengwa

Mwenye mamlaka

Kuwahamasisha

Mwenye shauku ya kujua

haijulikani

Mwongozo

Candid

## E.5 Domain Maadili (160 + makundi)

Uwanja huo unajumuisha muktadha mbalimbali wa ukaguzi na maoni yanayohusisha watumiaji wa Afrika Mashariki:

Tathmini ya Bidhaa

Tathmini ya Restoranti

Tathmini ya Filamu

Kitabu Review

Uzoefu wa Kusafiri

Teknolojia Gadget Tathmini

Hoteli kukaa

Uzoefu wa tamasha

Uchambuzi wa Mchezo wa Video

Tathmini ya Vifaa vya Mazoezi

Maoni ya Kozi Mtandaoni

Streaming Mapitio ya Huduma

Ukaguzi wa Programu

Tathmini ya Podcast

Jamii Media Jukwaa Tathmini

E-biashara Maoni

Tathmini ya Programu ya Simu

Ukaguzi wa Sanduku la Usajili

Smart Nyumbani Kifaa Tathmini

Fashion Mapitio ya Bidhaa

Afya na Wellness Huduma

Uzoefu wa kukodisha gari

Tathmini ya Vifaa vya Nyumbani

Uzuri Bidhaa tathmini

Huduma ya Upelekaji Chakula

Tathmini ya Huduma za Benki

Maoni ya Huduma ya Bima

Tathmini ya Mtandao wa Elimu

Gym au Fitness Kituo cha Mapitio

Matukio Venue Tathmini

Maoni ya Usafiri wa Umma

Ukaguzi wa Uzoefu wa Kampuni ya Ndege

Huduma za Kihospitali/Medical Service

Bidhaa za Huduma Binafsi

Streaming Maudhui Tathmini

Maoni ya Mafunzo ya Kazi

Zana ya Kujifunza Lugha

Huduma ya matibabu ya mtandaoni

Tathmini ya Bidhaa za Fedha

Crypto kubadilishana Maoni

Huduma ya Mawasiliano

Jukwaa la Mali ya Eneo

Charity/Non-Frofit Service

Pet Huduma ya Bidhaa Review

Vifaa vya nyumbani Tathmini

Vifaa vya michezo

Ukaguzi wa Huduma za Kisheria

Huduma ya Kupeleka Chakula

Dating App mapitio

Ukaguzi wa Vifaa vya Michezo

Uwekezaji Jukwaa Review

Tathmini ya Zana za Sanaa ya Kidijitali

Muziki Streaming Huduma

Huduma ya Urekebishaji wa Nyumba

Ukaguzi wa Vifaa vya Matibabu

Fitness Wearable mapitio

Ride-Hailing Huduma

Umeme Scooter Kodi

Grocery Utoaji wa Huduma

Matukio ya tiketi Booking

Tathmini ya Programu ya Afya

Huduma ya matengenezo ya gari

Tathmini ya Mwalimu Binafsi

Ukaguzi wa Huduma ya Utunzaji wa Watoto

Huduma ya Habari za Usajili

Soko la Bidhaa za Pili

Tathmini ya Zana za DIY

Maoni ya Biashara za Ndani

Pet Grooming Huduma

Tathmini ya Mahali pa Harusi

Maoni ya Mtoa Nishati

Renewable Nishati ya Huduma

Recycling Huduma Maoni

Huduma ya Hifadhi ya Wingu

Kazi Uajiri jukwaa

Freelancer Kuajiri Maoni

Programu ya Usimamizi wa Muda

Nenosiri Usimamizi Tool

Warsha ya Elimu

Freemium Tool Evaluation

Uzoefu wa Usafiri wa Kifahari

Maoni ya Adventure Gear

Fitness darasa Mapitio

Streaming Yaliyomo Asili

Chakula Prep Huduma

Mapitio ya Hybrid Car

Maoni ya Mipango Miji

Usumbufu-kukanusha Headphones

Tathmini ya Hoteli ya Bajeti

Uzoefu wa kifahari wa Spa

Hifadhi na eneo la burudani

Mwakilishi wa mali isiyohamishika

Vifaa vya Kipekee

Tailored Suit Huduma

Maoni ya Tamasha la Kikanda

Tathmini ya Matukio ya Jamii

Nafasi ya Ofisi ya Pamoja

Mpango wa Bima ya Afya

Huduma ya Dhamana ya Nyumba

Satellite TV Mapitio

Upandaji wa bustani Subscription Box

Bidhaa ya msimu

Uthibitisho wa lugha

Mtihani Prep kozi

Uzoefu wa Ununuzi Mtandaoni

Huduma ya Serikali ya Mitaa

Ukaguzi wa Huduma za Umma

Programu ya Msaada wa Afya ya Akili

Mwalimu wa Binafsi

Uchambuzi wa Kitabu cha Kujisaidia

Kupika Darasa Maoni

Tathmini ya Darasa la Sanaa

Mvinyo Tasting Tukio

Tathmini ya Duka la Kahawa la Mahali

Duka la Chakula Maalum

Kifahari Brand Tathmini

Ulinganisho wa Bidhaa za Bajeti

Mpango wa Data ya Simu ya Mkononi

Artisan Craft Bidhaa

Utoaji Driver Huduma

Programu ya Uaminifu wa Wateja

Programu ya Smartwatch

Streaming jukwaa UX

Biashara ndogo ndogo E-biashara

Maoni ya Maktaba ya Umma

Uzoefu wa Makumbusho

Maonyesho ya Sanaa Kwenye Intaneti

Mazoezi Challenge App

Recipe Kit

Huduma ya Usafishaji wa Nyumba

Bidhaa za Usalama wa Mtoto

Vifaa vya Kampi

Vifaa vya Kituo cha Kazi cha Pamoja

Tathmini ya Zana za Kuanzisha

Huduma ya Usajili wa Chakula

Jukwaa la Mapambo ya Nyumba

Tech Ukarabati Huduma

Makadirio ya Airline Review

Mnyororo wa Mikahawa ya Ndani

Customized zawadi jukwaa

Eco-kirafiki Ufungashaji

Tathmini ya Mchezo wa Simu

Bima ya Usafiri

Mwanzo Accelerator

Jukwaa la Ushirikiano wa Timu

Workflow Automation chombo

Twitter

Facebook

Netflix

Amazon

Instagram

Google

OpenAI

Siasa

Huduma ya Zawadi Maalum

Custom Pet Chakula usajili

Fedha

Hisa

Meme

Umumia (8x)

## E.6 Aspect Maadili (190 + makundi)

Vipengele hufafanua vipimo maalum vya tathmini:

Uzoefu kwa ujumla (4x)

Ubora (5x)

Thamani kwa Pesa

Huduma kwa wateja

Anga

Kiolesura cha mtumiaji

Ladha na ladha

Mchoro na Ushairi wa Hadithi

Mtindo wa Kuandika

Utendaji

Utendaji

Ubunifu na Aesthetics

faraja

kudumu (2x)

Ubora wa Sauti

Maisha ya betri

Urahisi wa Matumizi

Vipengele

Mwendo

Uaminifu

Ufungashaji

Brand sifa

urahisi

Maendeleo endelevu (2x)

Faragha na Usalama

Ubinafsishaji

Msaada wa Wateja

Ufikiaji

Uwezo wa kujibu

Scalability (3x)

Kujifunza Curve

Urahisi wa Setup

Mahitaji ya matengenezo

Usalama

Kurudi kwenye Uwekezaji

Uwazi wa Bei (2x)

Usafi

Mahali

Usahihi wa Wakati

Ushirikishwaji wa Watumiaji

Utangamano

ubunifu

Athari za Mazingira

Msaada wa Jamii (2x)

Mfumo wa Usajili

Avaibility (2x)

Uaminifu

Ufasaha wa Mtumiaji (2x)

Ufanisi wa Kutatua Matatizo

Usalama wa Data

ufanisi

Uaminifu

Uhusiano wa Maudhui

Utaalamu

Chaguzi za Ubinafsishaji

Dhamana na Msaada

Kasi ya Uwasilishaji

Viwango vya Maadili (2x)

Aesthetic rufaa

Chaguzi za Kuboresha

Ushirikiano

Accuracy

Msaada wa kiufundi

Urahisi wa Ujumuishaji

Uhifadhi wa Wateja

Programu za Uaminifu

Transparency (2x)

Hati za Mtumiaji

Maombi ya Visual

Usimamizi wa makosa

Uwezo wa kuboresha

Utangamano

Ujuzi mpya

Uhusiano wa kitamaduni (2x)

Jukumu la Jamii

Ushirikiano wa Timu

Uhamisho wa maarifa

Uwezo

Sera ya Kurudi

Kutoboa Pipeline

Uwezeshaji wa soko

Ushahidi wa baadaye

Usimamizi wa Hatari

Ufanisi wa Nishati

Uboreshaji wa Rasilimali

Uwazi wa Mnyororo wa Ugavi

Ushirikishwaji wa Jamii (2x)

Uchambuzi wa Data

Upatikanaji wa mbali

Msalaba jukwaa msaada

Usimamizi wa Muda

Ufumbuzi wa Migogoro

Athari ya kihisia

Ushirikiano wa Jamii

Uthabiti wa Mtandao

ufanisi wa gharama

Ushirikiano na Third-Party Tools

Mchakato wa Onboarding

Utendaji wa wakati halisi

Ushabaha

Kazi Automation

Msaada wa Lugha Nyingi

Vipengele vya Gamification

Timu ya Uzalishaji

Ujumuishaji wa AI

Intuitiveness

Upatikanaji wa Knowledge Base

Mwongozo wa ndani ya programu

Uwezo wa Kutafuta

Urambazaji wa wingu

Simu ya Mkononi Responsiveness

Sera ya Kurudisha Fedha

Usimamizi wa Mgogoro (2x)

Uendeshaji Usio na Makosa

Kiufundi Urefu

Uchambuzi wa Wateja

Remote Msaada Upatikanaji

Maadili ya Utamaduni

Maudhui yaliyotengenezwa na mtumiaji

Adaptability kwa mahitaji ya mtumiaji

Maombi halisi ya Dunia

Ushikamano

Ugumu wa Utendaji

Usimamizi wa joto

Ergonomics ya kimwili

Ufuatiliaji wa kaboni

Urafiki wa mazingira

Urekebishaji

Viwango vya kelele

Kuchochea akili

Tahadhari kwa Maelezo

Uingizwaji wa Hadithi

Ujumuishaji

Usikivu wa kitamaduni

Haki

Uchambuzi wa utabiri

Real-Time Updates

Ucheleweshaji

Uzito wa Rasilimali

Mwongozo wa Bidhaa

Tathmini za washirika wa tatu

Chaguzi za Uwekaji Mahali

Ulinganifu wa Vifaa

kubuni Modular

Usimamizi wa Usajili

Mzunguko wa Maoni ya Wateja

Sifa zinazovutia Makini

Visual Hierrarchy

Kiwango cha Utumiaji

Ushahidi wa kijamii

Uwezo wa Kufanana na Mienendo Inayotokea

Matokeo ya Benchmark

Kufuata Vigezo vya Viwanda

Itifaki za Usalama

Multi-Kifaa Synchronization

Visual Continueity

Ukamilifu

Ushirikiano Metrics

Urahisi wa Replication

Uwezo wa Kubadilika Katika Mgogoro

Utekelezaji wa kisheria

Matumizi ya muda mrefu

Rasilimali za Mafunzo

Urahisi wa Troubleshooting

Urefu wa Customization

Faida za Upatikanaji wa Mapema

Urefu wa Analytics

Maoni ya kuingiliana

Chaguzi za Msaada wa Moja kwa Moja

Suluhisho za Proaktivi

Msaada wa Rasilimali Shirikishi

## E.7 Thamani za Umaalumu

Umaalumu hudhibiti kiwango cha maelezo na makini:

Ni dhahiri kabisa

Kwa ujumla sana

Kwa ujumla

Kwa ujumla kidogo

Usawaziko

Baadhi maalum

Maalum

maalum sana

Imeelekezwa kwa kina sana

Kamilifu

Panafuniko

Imeangaziwa

nyembamba

Sahihi

Abstract

Concrete

Nuanced

Ya uso

Kwa kina

Kwa kina

Custory

Eleza kwa undani

Succinict

Kwa makini

Maelezo ya jumla

Mtazamo wa jicho la ndege

Mikroskopiki

Jumlishi

Panukani lakini lenye lengo

Granular

Ina utata kidogo

sana kiufundi

Zilizobainishwa kwa muktadha

Hali ilivyokuwa
