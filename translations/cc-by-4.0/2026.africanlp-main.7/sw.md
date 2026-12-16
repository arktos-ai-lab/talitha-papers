> Machine translation (sw) of "Reasoning Beyond Labels: Measuring LLM Sentiment in Low-Resource, Culturally Nuanced Contexts" by Millicent Ochieng, Anja Thieme, Ignatius Ezeani, Risa Ueno, Samuel Maina, Keshet Ronen, Javier González, Jacki O’Neill, https://aclanthology.org/2026.africanlp-main.7/, licensed Creative Commons Attribution 4.0 International (https://creativecommons.org/licenses/by/4.0/). Translation by Ernst van Gassen (Arktos AI Lab), made with open models (fix-deepseek-v4-pro, fix-qwen3.5-397b, glossary, madlad-7b, opus-mt, qwen3.6-27b); checked against the original by automated review, and sentences with errors were replaced by another open-model translation; not reviewed by a human; changes were made.

## Kufikiria Zaidi ya Lebo: Kupima Hisia za LLM katika Mazingira ya Rasilimali Ndogo na ya Utamaduni

Millicent Ochieng, Anja Thieme, Ignatius Ezeani, Risa Ueno, Samuel Maina, Keshet Ronen, Javier González, Jacki O’Neill

**Taasisi**  
Millicent Ochieng1, Anja Thieme1, Ignatius Ezeani2, Risa Ueno1,  
Samuel Maina1, Keshet Ronen3, Javier González1, Jacki O’Neill1  
1Microsoft Research, 2Lancaster University, 3University of Washington

## Muhtasari

Uchambuzi wa hisia katika mazingira yenye rasilimali chache na nyakati za kitamaduni unachanganya mbinu za kawaida za NLP zinazodhani lebo thabiti na usemi wa kihisia wa ulimwengu. Tunawasilisha muundo wa utambuzi ambao unashughulikia hisia kama ujenzi unaotegemea muktadha na utamaduni, na kutathmini jinsi mifano mikubwa ya lugha (LLMs) inavyofikiria kuhusu hisia katika ujumbe wa WhatsApp usio rasmi, uliochanganywa na kanuni kutoka kwa makundi ya afya ya vijana wa Nairobi. Kwa kutumia data iliyofafanuliwa na binadamu, hali dhania zilizopinduliwa hisia, na tathmini ya maelezo inayotegemea rubriki, tunachunguza ufasirikaji, uthabiti, na upatanishi wa LLM na hoja za binadamu. Kwa kuweka tathmini yetu katika mfumo wa kipimo cha sayansi ya jamii, tunafanya matokeo ya LLM kuwa chombo kinachopimika kwa ajili ya kupima dhana dhahania ya hisia. Matokeo yetu yanaonyesha tofauti kubwa katika ubora wa mawazo ya modeli, na LLM za daraja la juu zinaonyesha uthabiti mkubwa wa tafsiri, wakati modeli ndogo za uzito wazi katika utafiti wetu zinaonyesha uthabiti uliopungua chini ya utata au mabadiliko ya hisia. Kazi hii inasisitiza haja ya tathmini ya AI inayozingatia utamaduni, inayozingatia mantiki katika mawasiliano magumu, ya kweli ya ulimwengu.

## 1 Utangulizi

Uchambuzi wa hisia ni mbinu ya kawaida ya NLP inayotumika kupata habari zenye maana na semantiki kutoka kwa maandishi (Onyenwe et al., 2020). Mara nyingi huchanganywa na utambuzi wa hisia (Nandwani na Verma, 2021); au uchimbaji wa maoni kama vile hisia za watumiaji (Burnham, 2024). Badala yake, uchambuzi wa hisia kimsingi huamua uelekeo wa hisia katika dhamira iliyo nyuma ya ujumbe ulioandikwa ambao mara nyingi hubainishwa kuwa chanya, hasi, au wa kati (Nandwani and Verma, 2021).

Nadharia ya Kitendo cha Lugha ya Austin (1975) inasisitiza zaidi kwamba kile ambacho msomaji anaelewa kutokana na ujumbe hutegemea uchaguzi wa maneno; maana zao binafsi; utaratibu; pamoja na tofauti za kileksiki au kisarufi. Pamoja, hizi zinaleta utata mkubwa kuhusu jinsi hitimisho kuhusu ujumbe zinavyotolewa (Corvi et al., 2025). Aidha, nadharia ya semiotiki ya kijamii ya Halliday (2014) inasisitiza kwamba hisia si tu jambo la lugha; pia imejengwa kwa kina katika mazingira ya kijamii na kitamaduni, ambayo inaonyesha jinsi hisia zinavyofikishwa na kufasiriwa kulingana na kanuni na maadili ya kitamaduni (Zhang, 2024).

Katika makala hii, tunakubali kwamba kufasiri au kupima hisia kunaweza kuwa vigumu—hasa katika miktadha ya mawasiliano isiyo rasmi, ya lugha nyingi, yenye rasilimali chache, na yenye maana fiche za kitamaduni. Maonyesho ya hisia na mwelekeo yanatengenezwa na mazoea ya lugha ya ndani, maarifa ya kitamaduni yanayoshirikiwa, na muktadha wa mwingiliano (Matsumoto, 1990; Lindquist, 2021; Fang et al., 2022). Katika mawasiliano ya ulimwengu halisi kama vile mazungumzo ya vijana, mitandao ya kijamii, au mabadilishano ya karibu sana miongoni mwa wasemaji wa lugha nyingi, lugha mara nyingi huwa imechanganyika kwa msimbo, inayobadilika, na imeundwa na wakati—yaani, inathiriwa na nani anazungumza na nani anasikiliza, mada inayojadiliwa, toni ya kihisia ya msemaji, au nia zake wakati huo, na mazingira (k.mf., mazungumzo mtandaoni dhidi ya mazungumzo ya ana kwa ana). Maana hujadiliwa, huwa fiche, na mara nyingi huwa na utata—hali inayofanya hisia kuwa vigumu kutafsiri, hata kwa binadamu, hasa zinapoondolewa kwenye jukwaa asili au muktadha wa ubadilishaji (O'Neill na Martin, 2003). Ugumu huu haulengi tu kufanya uainishaji kuwa mgumu—unatilia shaka kipimo chenyewe cha hisia. Kama inavyobishaniwa na Wallach et al. (2025), kutathmini miundo ya GenAI kunahitaji kuchukulia kazi kama hizo kama changamoto ya upimaji wa sayansi ya jamii, ambapo dhana dhahania, zenye utata wa kitamaduni lazima zifafanuliwe kwa utaratibu na kuunganishwa kwa makini na viashiria vinavyoonekana.

Katika kazi yetu, tunachukua hisia si kama lebo thabiti, bali kama usemi unaoegemea muktadha wa nia. Inaweza kuwa wazi (kwa mfano, "Mimi nina hasira sana sasa"), lakini mara nyingi zaidi katika seti yetu ya data, inaonekana kupitia viashiria vilivyopunguzwa (kwa mfano, "Wewe daima uko mtandaoni")-vyenye hila, vilivyofungamana na utamaduni na muktadha, na vilivyo wazi kwa tafsiri. Tunafafanua utata kama hali ambapo hisia iliyokusudiwa haiko wazi, haijabainishwa vya kutosha, inaweza kusomwa kwa namna mbalimbali, au husababisha kutokubaliana hata miongoni mwa wafafanuzi wenye ujuzi wa kitamaduni na wanaozingatia muktadha—si kwa sababu lugha haijaeleweka, bali kutokana na tafsiri tofauti za toni au muktadha wa kijamii (angalia Jedwali 1).

Tunatumia upekee wa kitamaduni kueleza jinsi mazoea ya lugha, vielezi vya kidini au vya hisia, na maarifa ya pamoja ya kijamii yanavyounda jinsi hisia zinavyowasilishwa na kutambuliwa. Katika seti yetu ya data, usawili kama huo umepachikwa ndani ya: mazoea ya mchanganyiko wa lugha (k.m., "kama hauko school shindaapo!!"); vifupisho vya kienyeji (k.m., mm kwa mimi); ujumbe wa emoji pekee au ulioimarishwa kwa emoji kupitia alama za picha (k.m.," ") au kiwakilishi chake cha kimaandishi, emoticon (k.m., ":)") (Liu et al., 2021; Yoo na Rayz, 2021); kejeli; na misimu maalum ya vijana (Sheng). Vipengele hivi mara nyingi huchanganywa ili kutoa ishara za hisia zenye utajiri, lakini ngumu kuainisha; na utata huu wa kitamaduni unaonekana wazi katika seti yetu ya data yote (angalia Jedwali 1 na Jedwali la Kiambatisho 11).

Hadi sasa, uchambuzi wa hisia wa kawaida huchukulia hisia kama tatizo la uainisho lisilobadilika lenye "ukweli wa msingi" mmoja usioategemea muktadha (Mohammad, 2017; Wankhade et al., 2022; Sharma et al., 2024). Kazi ya hivi karibuni ya uchunguzi juu ya data sawa ya WhatsApp ya lugha nyingi, iliyochanganyika kwa msimbo, imechunguza uainishaji wa hisia za LLM na hoja za kuelezea (Ochieng et al., 2025), lakini bila mfumo wa uchunguzi wa tabia, upimaji wa uthabiti, au uchambuzi unaolenga vipimo. Ingawa kuna maendeleo katika LLMs (Brown et al., 2020; Touvron et al., 2023; Jiang et al., 2023; OpenAI, 2023), tathmini ya hisia bado ni ya lebo, na vigezo kama usahihi na F1 vinaficha jinsi mifano inavyofikiria na ikiwa maamuzi yao yanalingana na tafsiri ya binadamu.

Tunapendekeza mbinu ya uchunguzi kwa uchambuzi wa hisia inayozichukulia LLM siyo tu kama viainishaji bali kama zana za kuunda na kuchunguza hisia katika mawasiliano changamano ya ulimwengu halisi. Inayotokana na mfumo wa kupima wa Wallach et al. (Wallach et al., 2025) unaoitenga dhana ya hisia kutoka kwa utekelezaji wake. Lengo letu ni kubadilisha jinsi hisia zinavyopimwa katika LLM-kutoka utabiri wa lebo thabiti kwenda kwenye mfumo unaotafsiri zaidi na unaotambua utata. Tunauliza: Je, LLMs zinahusisha vipi hisia katika ujumbe wa ulimwengu halisi wenye msingi wa kitamaduni?

Ili kufikia hili, tunachunguza jinsi LLM zinavyofikiria kuhusu hisia, jinsi zinavyoeleza maamuzi yao, kushughulikia utata, na kurudia kutofautiana kwa binadamu. Kwa mfano, wakati kiainishi cha kawaida kinaweza kuweka lebo ya "sawa tu" kama isiyoegemea upande wowote, mfumo wetu unadhihirisha upekee wa kihisia kwa kuchambua emoji, toni, na muktadha, na kufichua jinsi kauli kama hizo zinavyoweza kuashiria kero ya kimya au kujiondoa. Tunachambua maelezo ya modeli, alama za uaminifu, na viangazio vya kiwango cha tokeni vinavyoonyesha ni sehemu zipi za ujumbe zilizoathiri uamuzi wa modeli, katika mipangilio mitatu ya tathmini: ujumbe wenye upatanifu wa wafafanuzi (Gold), kutokupatana (Ambiguous), na vipingamuzi vilivyogeuzwa hisia (Synthetic). Mifano hii sintetiki inazalishwa kiotomatiki kwa kumpa GPT-4 maelekezo ya kuandika upya ujumbe halisi wa WhatsApp katika seti yetu ya data kwa kubadilisha hisia zake (chanya kuwa hasi au kinyume chake)—huku ikihifadhi maana, toni ya kitamaduni na lugha isiyo rasmi. Tunaelekeza mchakato huu kwa kutumia taxonomia iliyopangwa ya vipengele vinavyobeba hisia (k.m., ukanushi, emoji, toni, vishazi muhimu; angalia Kiambatisho A.8, Jedwali 12). Mabadiliko haya ya kinyume na ukweli hufanya kazi kama utekelezaji wetu wa dhana ya hisia. Tukitumia katika kupima kama miundo inajibu ipasavyo mabadiliko ya kihisia, tunatumia itifaki ya tathmini mbili yenye wafafanuzi binadamu na LLM-kama-mwamuzi kutathmini uhalisia wa kinzani na ubora wa maelezo.

p03-01.png

Jedwali 1: Mifano ya kutofautiana kwa waandishi wa maelezo inayoonyesha utata wa kitamaduni na lugha.

## Kazi hii inatoa michango ifuatayo:

Tunabadilisha lenzi ya kupima sayansi ya jamii ili kutathmini jinsi modeli inavyofikiria kuhusu lugha, tukibadilisha uchambuzi wa hisia kuwa tatizo la kutengeneza mfumo wa dhana na kupima.

Tunawasilisha mfumo wa uchunguzi ili kuchambua jinsi LLM zinavyotafakari kuhusu hisia katika mawasiliano yasiyo rasmi, yenye mchanganyiko wa lugha, na yenye msingi wa kitamaduni. Hii inahusisha kuunda data sintetiki kwa kutumia mbinu ya kinyume cha ukweli kulingana na taksonomia ya vipengele vya hisia (k.m., ukanushi, emoji, toni).

Tunapendekeza itifaki ya tathmini mbili yenye wafafanuzi binadamu na LLM-kama-jaji ili kutathmini ubora wa maelezo na uwezekano wa masharti ya kinyume. Kupitia hii, tunabaini kutopatana kwa hoja katika LLM, tukitofautisha kati ya makosa yanayoweza kupunguzwa na utata usioondolewa katika mipangilio ya tathmini.

## 2 Kazi Zinazohusiana

Uchambuzi wa Hisia katika Mawasiliano Isiyo Rasmi na ya Lugha Nyingi: Ingawa uchambuzi wa hisia umejikita zaidi kwenye data ya Kiingereza kutoka kwa nyanja zilizopangwa kama maoni au habari, mawasiliano ya ulimwengu halisi katika muktadha usio rasmi, wa lugha nyingi, na mchanganyiko wa lugha yanaleta changamoto za kina (Choudhary et al., 2018). Kazi ya awali juu ya hisia katika mchanganyiko wa lugha (k.m., Kiswahili-Kiingereza, Kihindi-Kiingereza) imeangazia hitaji la nyenzo jumuishi (Zhang et al., 2023; Doğruöz et al., 2023a,b; Kaji na Shah, 2023), lakini data ya mazungumzo ya lugha zenye rasilimali chache katika mazingira ya afya au jamii bado haijachunguzwa vya kutosha. Kazi ya hivi karibuni ya uchunguzi wa data ya WhatsApp yenye lugha nyingi na mchanganyiko wa msimbo kutoka kwa vijana wa Nairobi ilichunguza uainishaji wa hisia unaotegemea LLM na hoja ya kijumla kwa kutumia vipimo vya kawaida na ukaguzi wa kibinadamu (Ochieng et al., 2025). Tukijenga juu ya mkondo huu wa kazi, tunasonga mbele zaidi ya uchanganuzi wa kichunguzi kwa kuanzisha mfumo wa uchunguzi ulio na muundo unaotathmini jinsi LLM zinavyofikiri kuhusu hisia katika mazingira mbalimbali ya tathmini, unaoiga kwa uwazi utata, na kuchunguza uthabiti kupitia vipingamizi vilivyogeuzwa hisia vilivyopimwa kwa viwango vya pamoja vya binadamu na vinavyotegemea LLM.

Kutathmini Hoja za LLM: Tathmini ya kimapokeo ya hisia hutegemea metriki kama vile usahihi na F1, ambazo hushindwa kunasa jinsi modeli zinavyotoa hoja, hasa katika visa visivyoeleweka au vilivyowekwa katika muktadha wa kitamaduni (Lyu et al., 2024). Ili kukabiliana na hili, kazi za hivi karibuni zimechunguza tathmini inayotegemea maelezo kupitia uhusishaji wa vipashio msingi, hoja za msingi, na alama za uhakika (Joshi et al., 2023; Dhaini et al., 2025). Kazi nyingine imeonyesha kuwa LLM kama GPT-4 zinaweza kutumika kama wahakiki, mara nyingi zikikadiria viwango vya binadamu katika kazi za uzalishaji (Liu et al., 2023). Hata hivyo, kipengele kinachokosekana katika maandiko haya ni matumizi ya itifaki za tathmini mbili ambazo zinahusisha binadamu na majaji wa LLM wanaotumia vigezo vya pamoja. Mbinu kama hizo ni muhimu hasa katika mazingira yenye kutofautiana kwa waandishi wa lebo, ambapo upatanishi wa kifasiri ni muhimu zaidi kuliko usahihi wa lebo moja. Kazi yetu inajenga na kuendeleza mwelekeo huu kwa kulinganisha kwa utaratibu tathmini za modeli na za kibinadamu katika mifano mbalimbali, ikiwa ni pamoja na ujumbe usio wazi na uliobadilishwa kwa njia ya kinyume cha ukweli.

Mifano ya Kinyume na Tathmini Linganishi katika NLP: Mifano ya kinyume hutoa zana yenye nguvu ya kuchunguza hoja za mfano kwa kuanzisha mabadiliko madogo, yaliyolengwa, kwenye data ya ingizo (Yang et al., 2021). Katika uchambuzi wa hisia, hizi kwa kawaida hugeuza upolariti kupitia mabadiliko katika toni, ukanushi, au uchaguzi wa maneno. Ingawa kazi za awali mara nyingi zilitegemea miundo ya kikanuni au sintetiki (Yang et al., 2021), tunatumia GPT-4 kuzalisha matoleo ya ujumbe yaliyogeuzwa hisia—kubadilisha kutoka chanya hadi hasi na kinyume chake—yakiwa na msingi katika taksonomia ya aina za mageuzi kama vile matumizi ya emoji, ubadilishaji wa vishazi, na urekebishaji wa toni. Kwa upana zaidi, mbinu yetu inalingana na kazi ya hivi karibuni kuhusu utofauti wa tatizo kama uchunguzi wa hoja (Xu et al., 2025), ambayo inasisitiza hitaji la mabadiliko ya kimfumo, ya viwango mbalimbali, ikiwa ni pamoja na mawazo pinzani ili kufichua mipaka ya kielelezo zaidi ya kukariri.

## 3 Tathmini kama Kipimo: Mpangilio wa Majaribio

## 3.1 Seti ya Data na Ufafanuzi

Tunajenga juu ya Seti ya Data ya Mazungumzo ya WhatsApp iliyokusanywa awali na Karusala et al. (2021) na kutiliwa lebo na Mondal et al. (2021), ambayo inajumuisha mazungumzo ya lugha nyingi kati ya vijana wanaoishi na VVU katika makazi yasiyo rasmi huko Nairobi, Kenya. Mijadala hii, iliyokusanywa kutoka makundi mawili ya WhatsApp yanayolenga afya yaliyoratibiwa na mratibu wa matibabu, ni yasiyo rasmi, yenye maudhui mengi, na yaliyochanganywa katika lugha ya Kiingereza, Kiswahili, na Sheng. Ujumbe wote ulikuwa umefichwa, na kanuni za maadili kutoka kwa mkusanyiko wa awali zilifuatwa kikamilifu. Seti ya data haikutolewa hadharani kwa sababu ya unyeti, lakini watafiti wanaweza kuomba upatikanaji kwa matumizi ya kitaaluma.

Kwa ajili ya utafiti huu, tulitengeneza itifaki ya ufafanuzi iliyo na muundo iliyoangaziwa kwenye hisia zinazotegemea utamaduni, utata wa tafsiri, na usemi unaotegemea muktadha. Iliundwa kupitia majaribio ya awali yanayorudiwa na majadiliano ya wasawazishaji (angalia Kiambatisho A.1). Wafafanuzi wawili waliofunzwa - vijana wa Kenya wenye umri wa miaka 20-24 - walitambulisha kila ujumbe kwa hisia (chanya, hasi, ya kati), walitoa tafsiri za Kiingereza pale ilipohitajika, na waliweka vitambulisho vya lugha kwa kiwango cha neno. Ujumbe wenye kutokukubaliana kwa waandishi wa maelezo ulibaki kwa ajili ya tathmini iliyolengwa. Kutoka kwenye seti kamili ya data ya ujumbe 6,197, tunafafanua seti ndogo tatu za tathmini: Seti ya Dhahabu (ujumbe 6,121 wenye upatanifu kamili wa waandishi), Seti ya Utata (ujumbe 76 wenye kutofautiana), na Seti Sintetiki (ujumbe wenye hisia zilizobadilishwa zilizotengenezwa kutoka kwenye hazina ya ujumbe 1,547 wenye hisia kwa kutumia GPT-4), angalia Jedwali 5. Hakuna uchakataji baada ya mchakato unaotumika kurekebisha emoji, alama za uakifishaji, au misemo fupi, kwa sababu vipengele hivi ni muhimu kwa toni ya mawasiliano na hisia za data.

## 3.2 Mpangilio wa Kazi na Muundo

Tunafafanua uchambuzi wa hisia kama kazi ya uainishaji wa darasa nyingi juu ya ujumbe wasio rasmi na wenye lugha nyingi wa WhatsApp. Kwa kuzingatia ujumbe uliowekwa, modeli inaagizwa kutabiri lebo ya hisia (chanya, hasi, au isiyoegemea upande wowote) na kuzalisha maelezo ya lugha asilia (isiyozidi maneno 200). Kazi hii hufanywa kwa njia ya ujifunzaji katika muktadha kwa kutumia udokezaji kwa mifano, kwa mifano iliyochaguliwa kwa mikono kutoka kwa Gold Set inayoakisi mchanganyiko asilia wa Kiswahili, Sheng, na Kiingereza, ikijumuisha visa vilivyo wazi na vile vyenye utata kidogo (angalia Jedwali 7 katika Kiambatisho). Ulinganisho wa majaribio ya mikakati mitatu ya utoaji wa maingizo (maelezo pamoja na mifano, maelezo pekee, na bila maelezo) ulionyesha kwamba maingizo yanayochanganya maelezo na mifano yalitoa matokeo thabiti zaidi na yanayoweza kufasiriwa. Tunatathmini aina mbalimbali za LLM zenye usanifu na ukubwa tofauti, zikiwemo GPT-4-Turbo na GPT-4-32k (OpenAI, 2023), Gemma-3-27B (Team et al., 2025), LLaMA-3-8B (Touvron et al., 2023), Mistral-7B (Jiang et al., 2023), OpenChat-3.5 (Wang et al., 2024), na Phi-4 (Gunasekar et al., 2023). Tulichagua mifano ili kuakisi matumizi halisi katika mazingira yenye rasilimali chache, tukilinganisha mifano nyepesi yenye uzani-wazi inayoweza kupelekwa kienyeji na mifano mikubwa ya umiliki inayofikiwa kupitia API. Phi-4 ilijumuishwa licha ya uuzaji wake wa Kiingereza pekee kutokana na utendaji mzuri wa majaribio kwenye maandishi ya Kiswahili-Kiingereza yaliyochanganywa lugha. Kila modeli hutoa lebo ya hisia, maelezo ya lugha asilia, vivutio vya kiwango cha tokeni, na alama ya uhakika iliyopimwa kutoka 0 hadi 5. Tathmini inafanywa katika sehemu tatu za data: Gold, Ambiguous, na Synthetic.

## 3.3 Mfumo wa Uzalishaji wa Hali Tofauti

Tunatumia vipingamizi vilivyogeuzwa hisia kama jaribio la mkazo la utambuzi, linalopatana na upimaji wa uhalali wa dhana (Wallach et al., 2025), ili kutathmini kama vielelezo vinatambua na kueleza mabadiliko yanayodhibitiwa ya hisia badala ya kuunda seti mpya ya data ya kiwango cha dhahabu. Kuanzia jumbe 1,547 zenye hisia katika Seti ya Dhahabu, tunatoa ingizo kwa GPT-4 ili kuzalisha vibadala vitatu vya hisia zilizopinduliwa kwa kila ujumbe, tukigeuza mwelekeo wa hisia wa awali (chanya hadi hasi au kinyume chake) huku tukihifadhi maana, toni, na mtindo wa mazungumzo. Baadhi ya ujumbe huhitaji mabadiliko madogo ya msamiati, kwa mfano, Napenda wazo lako ("I like your idea") → Sipendi wazo lako ("I dislike your idea"). Wengine, hata hivyo, wanahitaji mabadiliko makubwa zaidi katika nia au toni, kama vile Sema tuu niache kukuaibisha ("Niseme tu niache kukuaibisha") → Sema tu niendelee kukusifu ("Sema tu niendelee kukusifu"). Ili kuongoza uzalishaji katika masafa haya ya utata, tulitengeneza taksonomia ya vipengele vinavyobeba hisia, ikijumuisha ukanushi, toni, emoji, na vishazi vya hisia, ambayo inaongoza ingizo la uzalishaji (Jedwali 12). Badala ya kuchagua matokeo kwa mikono, tunatumia ingizo la pili la GPT-4 linalochagua mgombea bora zaidi kulingana na uhalisia, ufasaha, na upatanifu wa kimuktadha (Jedwali 9). Mchakato huu wa hatua mbili huruhusu utofauti ulio bora zaidi wakati wa uzalishaji huku ukikuza ufasirikaji na uthabiti katika vipingamizi vinavyotokana. Mabadiliko yaliyochaguliwa yanajumuisha Seti Sintetiki inayotumika kwa tathmini ya uthabiti. Tathmini ya kibinadamu ya kikundi kidogo cha vipingamizi hivi hufanywa baadaye ili kukagua ubora na kufichua vikwazo (Sehemu ya 3.4). Tunajadili athari za kutegemea uzalishaji na uchujaji unaotegemea LLM katika Sehemu ya Mapungufu.

## 3.4 Itifaki ya Tathmini ya Binadamu na LLM-kama-hakimu

Tunatathmini maelezo ya modeli na vipingamizi vya Sintetiki kwa kutumia itifaki iliyopangwa, yenye msingi wa rubriki inayohusisha wafafanuzi binadamu na GPT-4 kama jaji otomatiki. Tathmini hii ya namna mbili imeundwa kutathmini ubora wa kifasiri na uhalisia wa kinadharia pinzani, na kulinganisha hukumu za binadamu na za kielelezo. Kwa maelezo ya modeli, wafafanuzi wawili walikadiria kwa kujitegemea maelezo 480 yaliyotolewa kutoka seti za Dhahabu (180), Seti ya Utata (120), na Sintetiki (180). Mifano yote sita ilijumuishwa ambapo maelezo yalikuwa yanapatikana. Kwa seti ya Ambiguous, modeli nne tu (LLaMA-3-8B, GPT-4-Turbo, GPT-4-32k, na Gemma-3-27B) zilitoa matokeo yanayoweza kutumika kwa uthabiti, jambo linaloakisi ugumu wa kesi hizi. Maelezo yalipimwa kwa uaminifu, ufaafu wa kimuktadha au kiutamaduni, mshikamano wa kimantiki, na uwazi au ukamilifu kwa kutumia kiwango cha jozi (0/1). Ili kukagua ubora wa Seti Sintetiki, wafafanuzi sita walitathmini sampuli ya jumbe 50 zilizogeuzwa hisia kuhusu ufasaha, uasilia, uwazi wa kugeuza hisia, na uhifadhi wa maana, pia wakitumia kipimo cha jozi (0/1). Tathmini hii ya binadamu inakusudiwa kama ukaguzi wa ubora wa uchunguzi unaoibua vikwazo kama vile mchepuko wa semantiki au kutolingana kwa mtindo, badala ya kuwa uthibitishaji kamili wa vipingamizi vyote vilivyozalishwa. GPT-4 ilielekezwa kutumia vigezo sawa kwa kutumia maagizo sanifu ya tathmini (Jedwali 10 na 8), ikiruhusu ulinganishaji wa moja kwa moja kati ya hukumu za binadamu na LLM. Katika mfumo wa kipimo wa Wallach et al. (2025), itifaki hii inalingana na hatua ya uchunguzi, kuwezesha uchambuzi wa uhalali wa yaliyomo (upatanishi kati ya maelezo na dhana ya hisia) na uhalali wa kimatumizi (jinsi ubora wa maelezo unavyoathiri tafsiri na matumizi). Maelezo kamili ya vigezo vya rubriki na mifano ya ufafanuzi yametolewa katika Kiambatisho A.7.

## 4 Matokeo na Uchambuzi

## 4.1 Utendaji wa Jumla wa Mfano

Katika utabiri wa lebo za hisia kama msingi, tunaona kuwa kiwango cha utoaji lebo za mfumo kinatofautiana kwa kiasi kikubwa kati ya mazingira, hasa chini ya ugeuzi pinzani unaofichua mwelekeo muhimu wa tofauti za utendaji (angalia Jedwali 6). Ingawa mifumo ya kiwango cha juu kama GPT-4-Turbo na GPT-4-32k, kwa uthabiti hutoa lebo kwa mifano yote (ufikivu wa 100%), mifumo kadhaa ya uzani wazi—hasa LLaMA-3-8B—inaonyesha kushuka kwa kasi, hasa katika seti ya Synthetic, ambapo ufikivu unashuka hadi 37.6%. Kushuka huku kwa kasi kunapendekeza kwamba hata maandishi mapya yanayotiririka, yaliyogeuzwa hisia yanaweza kuvuruga usindikaji wa modeli, na hivyo kufichua udhaifu wa modeli kwa mabadiliko madogo ya lugha katika toni, emoji, au uundaji wa sentensi.

Tunabaini zaidi kwamba kwenye Seti ya Dhahabu, miundo yote inapata wastani imara wa alama za F1. Utendaji bora unaonekana kutoka kwa GPT-4-32k (0.90), Mistral-7B (0.90), na Gemma-3-27B (0.89). Mifano mingi inahifadhi usawa kati ya makundi ya hisia, lakini utendaji maalum wa kila kundi bado unatofautiana. LLaMA-3-8B inafanya kazi vibaya kwa kiasi kikubwa kwenye hisia hasi (0.51), ikionyesha ugumu wa kutambua hisia hasi iliyofichika zaidi au yenye utata wa kitamaduni. Hisia zisizoegemea upande wowote kwa ujumla ndilo darasa lenye changamoto zaidi, jambo linaloakisi matokeo ya awali kuhusu hisia zisizobainishwa vya kutosha na toni isiyo wazi. Matokeo haya yanaweka viwango vya msingi imara huku yakionyesha mapengo katika uthabiti na usikivu wa darasa ambayo yanahamasisha uchambuzi zaidi wa hoja ya mfano na ubora wa maelezo.

## 4.2 Ubora wa Hoja katika Maelezo ya LLM

p06-01.png

Kielelezo 1: Wastani wa alama za maelezo zinazotokana na rubriki kwenye mifumo mbalimbali.

Tulitathmini ubora wa maelezo ya hoja za mifano kuhusu hisia za ujumbe kwa kutumia alama za msingi wa rubriki kutoka kwa wafafanuzi binadamu na mifumo ya LLM-kama-mwamuzi inayotegemea GPT-4, angalia Kielelezo 1. Katika miundo na vipimo vyote, tunaona upatanifu mpana katika viwango vya ulinganifu kati ya vyanzo viwili vya ukadiriaji, ingawa ukadiriaji wa LLM-kama-mwamuzi huwa na ukarimu zaidi kwa ujumla. GPT-4-32k na GPT-4-Turbo mara kwa mara hupata alama za juu katika vigezo vyote, na viwango vya karibu-kamilifu kutoka kwa binadamu na LLMs. Gemma-3-27B pia hufanya vizuri, ikiwa na viwango vya juu vya uaminifu, upatano wa kimantiki na kufaa kwa utamaduni, ingawa kukiwa na upungufu wa kiasi katika uwazi. Kinyume chake, Phi-4, OpenChat-3.5, LLaMA-3-8B, na Mistral-7B zinaonyesha utendaji wa chini sana, hasa katika vipimo vya uaminifu na uwazi—vipimo ambavyo ni nyeti zaidi kwa halusinesheni na upungufu wa ubainishaji. Wakadiriaji binadamu walikuwa wakali zaidi katika maeneo haya, hasa kwa miundo ya uzani wazi, ikifichua kwamba tathmini zinazotegemea LLM zinaweza kukadiria kupita kiasi ubora wa maelezo. Licha ya tofauti hizi katika ukubwa wa alama, mienendo ya kiwango cha vigezo ni thabiti: Uwiano wa Kimantiki ndio kipengele chenye nguvu zaidi katika mifano mingi, huku Uaminifu, Ufaafu wa Kitamaduni na Uwazi na Ukamilifu vikifichua udhaifu muhimu katika mifumo yenye uwezo mdogo. Kwa kushangaza, Mistral-7B, ambayo iliongoza katika F1 ya uainishaji, inashika nafasi ya chini kabisa katika ubora wa maelezo kwa vyanzo vyote viwili vya ukadiriaji, ikionyesha pengo linaloendelea kati ya usahihi wa utabiri na ubora wa hoja. Kinyume chake, mifano imara zaidi (matoleo ya GPT-4 na Gemma) inaonyesha utendaji wa juu wa uainishaji na hoja thabiti ya kueleza. Matokeo haya yanasisitiza umuhimu wa tathmini inayolenga maelezo, kwa sababu usahihi mkubwa wa kazi pekee unaweza kuficha vikwazo vikubwa katika ufahamu wa mfano na hoja.

## 4.3 Kuchunguza Uthabiti wa LLM kwa Seti Sintetiki (Mageuzi ya Kinyume cha Ukweli)

p06-02.png

Jedwali 2: Wastani wa alama za msingi wa rubriki kwa mageuzi sintetiki.

Tuliainisha kila kisa badilifu kulingana na mageuzi yake makuu na tukagundua kuwa mageuzi mara nyingi zaidi yalibadilisha maneno muhimu yenye hisia, vishazi, toni, na vipengele vya emoji muhimu kwa uashiriaji wa hisia wa wazi na wa kimtindo, angalia Kielelezo 3. Mabadiliko yaliyohusisha ukanushaji, uundaji wa dhamira, au urekebishaji wa valensi yalikuwa machache zaidi, ambayo yanahitaji hoja zaidi za kifasiri. Kutokana na uchambuzi wetu, GPT-4 mara nyingi ilizalisha mageuzi sintetiki yanayokubalika (tazama mifano katika Jedwali 14). Tulitathmini ubora wa mageuzi sintetiki kwa kutumia maamuzi ya kiwango tathmini kutoka kwa wafafanuzi binadamu na LLMs-kama-Waamuzi (GPT-4-Turbo na GPT-4-32k), angalia Jedwali 2. Viwango vya LLM vilikuwa vya juu kwa usawa—karibu kamilifu katika ufasaha, uasilia, uwazi wa mgeuko, na chini kidogo kwa uhifadhi wa maana. Hata hivyo, wafafanuzi binadamu walikuwa wakali zaidi hasa katika uasilia na uhifadhi wa maana, wakifunua mapengo makubwa katika jinsi ubora wa kiwango cha juu-juu na ule wa semantiki unavyotambuliwa. Hasa, binadamu walibainisha visa vingi kuwa si sahihi kisemantiki au si vya kawaida kimtindo, licha ya ufasaha wao rasmi. Uchambuzi wa kibinafsi ulibaini kuwa mabadiliko kutoka chanya hadi hasi yalileta changamoto kubwa zaidi. LLM mara nyingi zilirekebisha kupita kiasi, zikianzisha toni kali au ya kutia chumvi, hasa katika pembejeo zenye mchanganyiko wa msimbo (angalia Jedwali 15). Kinyume chake, mabadiliko kutoka hasi hadi chanya yalikuwa laini zaidi na yanafaa zaidi kitamaduni. Ingawa wakadiriaji binadamu walitoa alama za chini kwa mabadiliko kutoka chanya hadi hasi kutokana na toni kali au kuteleza kwa mada, LLMs-kama-Waamuzi mara nyingi walitoa alama za juu hata katika hali kama hizo—ikidokeza kwamba walikuwa na uelewa mdogo wa mabadiliko madogo ya maana au rejista. Ingawa hisia iliyogeuzwa mara nyingi ilikuwa sahihi, modeli ilikumbwa na matatizo kwa pembejeo zisizo za Kiingereza na zilizochanganya msimbo, mara nyingi ikirekebisha ufupisho wa kienyeji, kutafsiri maudhui kwa Kiingereza, au kuandika upya ujumbe kwa Kiswahili Sanifu, na hivyo kubadilisha muundo wa lugha asilia (angalia mfano wa tatu katika Jedwali 14).

p07-01.png

Jedwali 3: F1 Ufanisi kabla na baada ya mabadiliko ya hisia pinzani.

Ili kukadiria uthabiti wa mfano chini ya mageuzi, tunakokotoa Effective F1—zao la F1 na ufikivu. Kama inavyoonyeshwa katika Jedwali 3, GPT-4-Turbo na GPT-4-32k zote zilidumisha utendaji wa juu au ulioboreshwa baada ya mgeuko (hadi 0.980). Kinyume chake, miundo ya ukubwa wa kati na ya wazi ilikumbana na kushuka kwa kiwango kikubwa (0.40-0.47), kulikosababishwa na makosa ya uainishaji na matokeo yasiyokamilika. Hasa, Phi-4 ilihifadhi ufunikaji lakini ilifanya vibaya kwenye mageuzi chanya, ikionyesha ujumlishaji dhaifu. Zaidi ya usahihi wa lebo, ubora wa maelezo unadhihirisha zaidi udhaifu huu. Kwenye Seti ya Synthetic, ni vibadala vya GPT-4 pekee vilivyotoa hoja za uaminifu, zenye kushikamana, zenye msingi wa kitamaduni, na zinazozingatia muktadha kwa uthabiti. Mifano mingine mara nyingi ilizalisha maelezo fasaha lakini yasiyo sahihi baada ya hisia kugeuzwa, na kushuka kwa kasi katika uaminifu na ukamilifu—hasa kwa Mistral-7B, OpenChat-3.5, na LLaMA-3-8B (Jedwali 16).

## 4.4 Je, ujasiri wa mfano na ulinganifu unaakisi vipi utata wa kifasiri?

p07-02.png

Jedwali 4: Ufanisi wa Kujiamini kwenye Seti Sintetiki.

Ili kutathmini urekebishaji wa uhakika, tunaripoti wastani wa uhakika wa modeli na ufikiaji katika seti za Dhahabu na Sintetiki (Jedwali 17). Ingawa mifano mingi inadumisha uhakika wa juu kwenye Seti ya Dhahabu, ni vibadala vya GPT-4 na Phi-4 pekee vinavyodumisha uhakika wa juu na ufunikaji karibu kamili kwenye pembejeo pinzani. Kinyume chake, miundo kama Gemma-3-27B na OpenChat-3.5 inaonekana kuwa na ujasiri usio na msingi licha ya kutojibu zaidi ya nusu ya jumbe zilizogeuzwa. Ili kukadiria hili zaidi, tunakokotoa alama ya Uhakika Halisi (uhakika × ufunikaji), iliyoripotiwa katika Jedwali 4, ikifichua kushuka kwa kasi kwa miundo huria—ikisisitiza udhaifu wao chini ya mabadiliko madogo ya hisia. Ingawa Seti ya Dhahabu ina jumbe zenye upatanifu kamili wa binadamu, mifano inaonyesha upatanifu wa wastani tu baina yao. Kama inavyoonyeshwa katika Kielelezo 2, upatanifu wa juu zaidi unaonekana kati ya Gemma-3-27B na Phi-4 (κ = 0.73), na kati ya GPT-4-Turbo na GPT-4-32k (κ = 0.70). Hata hivyo, jozi nyingine zinaonyesha makubaliano dhaifu—kama vile GPT-4-Turbo na Mistral-7B (κ = 0.48)— licha ya alama za wastani za F1 zinazofanana. Hii inapendekeza kuwa hata kwenye kesi "wazi", LLM hutofautiana katika tafsiri, ikionyesha tofauti katika jinsi zinavyopima toni, ishara, na muktadha wa kitamaduni.

## 5 Mjadala

LLM-kama-Vizalishaji: Kutengeneza Mbadala wa Kitamaduni  
Kutumia GPT-4 kuzalisha mbadala zilizogeuzwa kwa hisia kulifunua nguvu za mfano na vikwazo vyake. Mara nyingi, ilitokeza mageuzi yenye ufasaha, yanayofaa kimuktadha ambayo yalifanikiwa kubadili maoni huku yakihifadhi toni na mtindo usio rasmi. Hata hivyo, uchambuzi wetu wa utambuzi ulibaini udhaifu muhimu. Mabadiliko kutoka chanya hadi hasi mara nyingi yalileta ukali wa hisia uliotiwa chumvi, ikidokeza kwamba modeli inashindwa kusawazisha hisia hasi katika miktadha ya mazungumzo ya hila. Zaidi ya hayo, ingawa GPT-4 ilitoa lebo za kujiripoti kwa vipengele vilivyobadilishwa (k.m., toni, emoji, tungo), maelezo haya ya sifa mara nyingi yalikuwa yasiyo sahihi au yasiyo thabiti. Matokeo haya yanasisitiza uwezo na udhaifu wa kutumia LLM kutengeneza data sintetiki yenye msingi wa kitamaduni—na kuangazia hitaji endelevu la marudio zaidi katika maelekezo ya ingizo pamoja na usimamizi wa binadamu wakati usahihi juu ya toni, maana, na muundo wa lugha ni muhimu.

LLM-kama-Mahakimu: Kutathmini Vipingamizi Tulitumia GPT-4 kama hakimu kutathmini ubora wa ujumbe uliogeuzwa hisia—kuchagua uandikaji upya bora kati ya vibadala vitatu vilivyozalishwa na kisha kutoa alama kwa ugeuzaji uliochaguliwa kwa ufasaha, uasilia, uhifadhi wa maana, na ugeuzaji hisia wenye mafanikio. Njia hii ilirahisisha tathmini na kupanua mnyororo wa uzalishaji. Katika visa vingi, uteuzi wa GPT-4 ulilingana na hukumu za binadamu. Hata hivyo, kwa sababu maamuzi haya yanategemea kabisa vigezo vya ndani vya modeli, tuliona kutopatana—hasa kwa ujumbe usio wa Kiingereza wenye maana yenye tabaka za kitamaduni. Kwa mfano, baadhi ya mabadiliko yaliyochaguliwa yalileta mabadiliko madogo katika toni au maneno rasmi zaidi, na hivyo kupunguza uhalisi wa kitamaduni hata wakati hisia iligeuzwa kwa usahihi. Katika visa vingine, tunaona kwamba GPT-4 ilifanikiwa kutoa mageuzi yanayowezekana yaliyobadili hisia inayotambulika ya ujumbe, hili lilifanikiwa kwa njia mbalimbali, ambazo si lazima ziwe zinaonyesha mabadiliko madogo zaidi kufikia athari hiyo. Kwa mfano, kugeuza "Hahaha" (+) kunaweza kufanikiwa kwa "Not funny" (-) au "Ughhh," (-) au "This is not funny at all" (-). Ufahamu huu unapendekeza kwamba ukaguzi wa ziada unapaswa kuwekwa tayari katika hatua ya uchujaji ili kutathmini kama mageuzi yanalingana kweli na toni, maneno, muundo wa lugha au maana ya kitamaduni ya ujumbe asili ili kuhakikisha vibadala vilivyochaguliwa ni mageuzi yenye uaminifu zaidi. Matokeo haya yanaashiria haja ya uthibitishaji wa mwanadamu uzioni katika kila hatua—hasa wakati wa kutumia LLMs kuamua lugha yenye utata, ya lugha nyingi katika mazingira yenye uhaba wa rasilimali.

Utabiri si 'uelewa'  
Mifano kama Mistral-7B, Phi-4, na OpenChat-3.5 hupata alama za ushindani kwenye vipimo vya kawaida, lakini huzalisha maelezo ambayo mara nyingi hayana mshikamano, uaminifu, au msingi wa kitamaduni—hasa katika hali ambapo hisia ni fiche, si za moja kwa moja, au zimepachikwa kwa mtindo, kama ilivyobainishwa na tathmini ya kibinadamu. Mapengo haya ya hoja yanadhihirika zaidi chini ya vipingamizi vya hisia, ambapo mabadiliko ya athari husababisha kushuka kwa kasi kwa utendaji—hadi 0.47 F1 kwa miundo ya uzani wazi—yakifichua ujumlishaji dhaifu kwa mabadiliko yanayokubalika katika toni, emoji, au uundaji wa sentensi. Kinyume chake, GPT-4-Turbo na GPT-4-32k zinaonyesha uthabiti mkubwa zaidi katika utabiri na hoja, ikionyesha kuwa kiwango na urekebishaji wa maelekezo wenye nguvu zaidi husaidia hoja thabiti zaidi.

LLM zinatofautiana si tu katika usahihi, bali pia katika mtazamo wa dunia. Alama za upatanifu kati ya modeli zinabaki chini, hata kwenye Seti ya Dhahabu, ambapo waandishi wa kibinadamu walikuwa na kauli moja. Tofauti hii inaakisi si tu usikivu wa mfano kwa viashiria vya nje, bali pia tofauti za kina zaidi katika jinsi LLM zinavyosimba vielelezo vya hisia, maana fiche za kitamaduni, na mtindo wa mazungumzo. Kwamba GPT-4-Turbo na Mistral-7B zinaweza kutoa F1 zinazofanana lakini kutofautiana katika upatanifu wa lebo (κ = 0.48) inaonyesha kwamba hatulinganishi tu modeli bora dhidi ya duni, bali mifumo tofauti ya kiutafsiri. Hata hivyo, hatuelewi mifumo ya kimsingi ya kifani ya tafsiri ya mifano hiyo, na jinsi inavyolingana vyema na nadharia iliyopo, na uthabiti katika hoja hutofautiana kwa kiasi kikubwa kati ya mifano, hasa mifano ya uzito wa wazi.

Ujasiri siyo urekebishaji Ingawa wastani wa alama za ujasiri unasalia kuwa juu kote kwenye miundo, ni miundo ya OpenAI pekee (GPT-4-Turbo na GPT-4-32k) inayodumisha kwa uthabiti ujasiri wa juu, ufunikaji kamili kwenye data iliyotatizwa, utabiri sahihi, na hoja za kutegemeka. Kinyume chake, mifano kama Phi-4 pia inaonyesha ujasiri wa juu na ufikaji mpana, lakini ukaguzi wa kibinadamu unaonyesha makosa ya mara kwa mara katika hoja, ikionyesha pengo kati ya ujasiri na usahihi.

Ufafanuzi kama eneo la utata wa kifasiri Utafiti wetu unaangazia utata wa kubuni itifaki thabiti za ufafanuzi kwa data tata, za ulimwengu halisi. Wafafanuzi mara nyingi walikumbana na visa vya mpakani vilivyodhihirisha utata katika jinsi hisia zinavyopaswa kuwekewa lebo, hasa wakati hisia zilipojikita katika utamaduni au muktadha. Hii inaimarisha utambuzi unaokua katika NLP inayomlenga binadamu kwamba ufafanuzi ni mchakato wa kifasiri unaohitaji kurudia, msingi wa kinadharia, na ushughulikiaji makini wa kutofautiana.

Hisia hupangwa na muktadha Kazi yetu inapinga mitazamo iliyorahisishwa ya hisia kama za namna mbili au zisizobadilika, na badala yake inaziweka kama zinazotegemea muktadha na zenye tabaka za kimaana. Ingawa ufafanuzi wetu wa awali katika itifaki ya ufafanuzi na taksonomia ya vipengele ulilenga kunasa upekee zaidi, ubainishaji zaidi unahitajika. Kwa mfano, utegemezi wa muktadha uliibuka kama msingi wa tafsiri, kama ilivyoonekana katika mifano yetu ya ufafanuzi. Kuna vipengele vingi vinavyoweza kuunda maana ya utegemezi wa muktadha kama kipengele cha hisia. Kama ilivyochorwa kupitia utafiti wetu, muktadha unaweza kujengwa na: mada ya mazungumzo (k.m., ushauri wa afya); kanuni za kitamaduni (k.m., nchini Kenya); au ishara za kidini; pamoja na mwingiliano mwingine wa kibinafsi (k.m., kile mpokeaji wa ujumbe anachodhani au anachojua kuhusu mwandishi wake) ambavyo vinaweza kuwa vigumu kushika au kufafanua. Hata hivyo, kazi za baadaye zitahitaji kupanua juhudi za kupanga na kurasimisha zaidi vipengele hivyo vya hisia ili kuweza kufikia mbinu thabiti zaidi za tathmini.

## 6 Hitimisho

Tunapanga upya uchambuzi wa hisia katika mazingira yenye rasilimali chache na yenye miktadha ya kitamaduni kama tatizo la hoja, si tu uainishaji. Kwa kutumia mfumo wa utambuzi uliojengeka katika kipimo cha sayansi ya kijamii, tunapima jinsi LLMs wanavyotafsiri hisia katika ujumbe wa WhatsApp wenye lugha nyingi na misimbo iliyochanganywa kutoka kwa makundi ya afya ya vijana wa Nairobi. Matokeo yetu yanaonyesha kwamba ingawa LLM za daraja la juu huonyesha uthabiti wa kifasiri, miundo huria mara nyingi hushindwa chini ya utata na upekee wa kitamaduni, ikionyesha mapengo makubwa katika ubora wa hoja. Kadiri uchanganuzi wa hisia unavyozidi kuwa kazi ya kupima viwango katika NLP ya ulimwengu halisi, kazi yetu inahimiza mabadiliko kutoka kwa usahihi wa lebo zisizobadilika kwenda kwenye tathmini inayozingatia muktadha na msingi wa kitamaduni. Mifumo ya hisia ya wakati ujao ni lazima ihukumiwe si tu kwa jina wanalobandika, bali ni jinsi gani na kwa nini wao husababu hivyo.

## Mapungufu

Ingawa mfumo wetu wa uchunguzi unatoa lenzi ya ndani zaidi katika hoja za hisia, vikwazo kadhaa vinasalia:

(1) Hisia yenyewe inabaki kuwa muundo wa asili wa kibinafsi. Urasimishaji wetu unaoongozwa na LLM wa vipengele vya maandishi kama vile ukanushaji, toni, emoji, maneno muhimu na ufafanuzi upya wa vishazi unaonekana kuwa wa kimantiki (uhalalishaji wa uso) na unaweza kunasa vipengele muhimu zaidi vya dhana ya hisia (uhalalishaji wa maudhui). Hata hivyo, utafiti zaidi unahitajika kuchunguza kama utaratibu huu unabainisha kikamilifu vigezo vyote vinavyoonekana vinavyohusiana na hisia (uhalali wa kimsingi) (Wallach et al., 2025); pamoja na jinsi vipengele hivyo vinavyoweza kuhusiana; na kama uendeshaji wake kupitia LLM-kama-jaji ni thabiti na unaendana na tafsiri ya ndani ya LLM ya vipengele hivi.

(2) Mfumo wetu wa kuzalisha dhana za kinyume hutumia mchakato wa hatua mbili wa kutoa maagizo: GPT-4 kwanza huzalisha toleo tatu lililogeuzwa la ujumbe, kisha huchagua lile lenye uwezekano mkubwa zaidi ili liingizwe. Ingawa hatua hii ya kuchuja inaboresha ufasaha na ulinganifu wa kimuktadha, inategemea kikamilifu vigezo vya ndani vya modeli, ambavyo hatuvithibitishi kivyake. Kazi ya baadaye inapaswa kuchunguza jinsi mchakato huu wa uteuzi unavyoathiri ubora wa mgeuko, nini kinaweza kupotea au kubadilishwa wakati wa kuchuja, na kujumuisha ukaguzi wa mwanadamu uzioni ili kuhakikisha kwamba migeuko iliyochaguliwa inaakisi kwa usahihi mabadiliko ya hisia iliyokusudiwa na kuhifadhi uaminifu wa lugha na muktadha.

(3) Utafiti wetu unalenga seti moja ya data maalum ya utamaduni ya ujumbe za WhatsApp zinazohusiana na afya kutoka kwa vijana wa Nairobi. Ingawa mazingira haya yamechaguliwa kimakusudi ili kuibua utata na upekee wa kimaana wa kimuktadha, yanazuia ujumlishaji wa moja kwa moja kwa makundi mengine ya watu au miktadha ya kijamii-lugha. Tunaona mfumo wenyewe kuwa unaweza kuhamishwa, lakini matumizi yake kwa lugha nyingine mchanganyiko, makundi ya umri, au mazingira ya kitamaduni bado ni mwelekeo muhimu wa utafiti wa siku zijazo.

## Kuzingatia maadili

Utafiti huu unatumia ujumbe wa WhatsApp usiotambulika kutoka kwa makundi ya afya ya vijana wa Nairobi, uliokusanywa kwa ridhaa chini ya itifaki za utafiti wa awali. Takwimu zote zilitazamwa ili kuondoa taarifa za utambulisho na maudhui nyeti. Matumizi yetu ya LLMs kuzalisha data sintetiki za hisia katika mazingira yenye mchanganyiko wa lugha na msingi wa kitamaduni yanaleta mazingatio muhimu ya kimaadili. Lugha huakisi utambulisho, na maandishi sintetiki, hasa katika mazingira yasiyo rasmi na ya lugha nyingi lazima yashughulikiwe kwa uangalifu ili kuepuka kufuta upekee wa maana au kuimarisha dhana potofu. Ingawa tulibuni maingizo ya kuhifadhi toni na dhamira, LLMs bado huenda zikabeba upendeleo wenye kudhuru. Tunasisitiza umuhimu wa usikivu wa kitamaduni, tathmini inayozingatia muktadha, na ushirikiano na wataalamu wa ndani ili kuhakikisha uchambuzi wenye heshima na uwajibikaji.

## Maelezo

1 Amali ambapo wasemaji wa lugha nyingi hubadilika kwa urahisi kati ya lugha katika mazungumzo

2 Kiswahili-Kiingereza: "Ikiwa hujafika shuleni, baki hapo." Ingawa ni ya kawaida, hii mara nyingi huwasilisha msimamo wa kudharau, ikionyesha kawaida ya kitamaduni inayohusianisha elimu na uhalali wa kiakili.

3 mimi maana yake "mimi" kwa Kiswahili

4 Lugha ya mtaa ya miji inayozungumzwa na vijana nchini Kenya, inayochanganya Kiswahili, Kiingereza, na lugha za ndani.

5 sawa tu inamaanisha "just okay," lakini inaweza kudokeza kukubali hali au kufadhaika kutegemea toni na muktadha.

6 Kinyume cha ukweli ni kibadala kilichogeuzwa hisia cha ujumbe halisi.

7 Kiwango cha uhakika kilichoripotiwa na modeli, kinapopatikana.

8 Ufunikaji unaakisi asilimia ya mifano ambayo mfumo ulirudisha lebo halali ya hisia.

## Marejeo

John Langshaw Austin. 1975. How to do things with words. Harvard university press.

Tom B. Brown, Benjamin Mann, Nick Ryder, Melanie Subbiah, Jared Kaplan, Prafulla Dhariwal, Arvind Neelakantan, Pranav Shyam, Girish Sastry, Amanda Askell, Sandhini Agarwal, Ariel Herbert-Voss, Gretchen Krueger, Tom Henighan, Rewon Child, Aditya Ramesh, Daniel M. Ziegler, Jeffrey Wu, Clemens Winter, Christopher Hesse, Mark Chen, Eric Sigler, Mateusz Litwin, Scott Gray, Benjamin Chess, Jack Clark, Christopher Berner, Sam McCandlish, Alec Radford, Ilya Sutskever, and Dario Amodei. 2020. Language models are few-shot learners. Advances in Neural Information Processing Systems, 2020-December.

Michael Burnham. 2024. What is sentiment meant to mean to language models? Research & Politics, 11(4):20531680241307941.

Nurendra Choudhary, Rajat Singh, Ishita Bindlish, and Manish Shrivastava. 2018. Sentiment analysis of code-mixed languages leveraging resource rich languages.

Emily Corvi, Hannah Washington, Stefanie Reed, Chad Atalla, Alexandra Chouldechova, P Alex Dow, Jean Garcia-Gathright, Nicholas Pangakis, Emily Sheng, Dan Vann, et al. 2025. Taxonomizing representational harms using speech act theory. arXiv preprint arXiv:2504.00928.

Mahdi Dhaini, Kafaite Zahra Hussain, Efstratios Zaradoukas, and Gjergji Kasneci. 2025. Evalxnlp: A framework for benchmarking post-hoc explainability methods on nlp models. Preprint, arXiv:2505.01238.

A. Seza Doğruöz, Sunayana Sitaram, Barbara E. Bullock, and Almeida Jacqueline Toribio. 2023a. A survey of code-switching: Linguistic and social perspectives for language technologies. In Annual Meeting of the Association for Computational Linguistics.

A. Seza Doğruöz, Sunayana Sitaram, and Zheng-Xin Yong. 2023b. Representativeness as a forgotten lesson for multilingual and code-switched data collection and preparation. In Conference on Empirical Methods in Natural Language Processing.

Xia Fang, Magdalena Rychlowska, and Jens Lange. 2022. Cross-cultural and inter-group research on emotion perception. Journal of Cultural Cognitive Science, 6:1-7.

Suriya Gunasekar, Yi Zhang, Jyoti Aneja, Caio César Teodoro Mendes, Allie Del Giorno, Sivakanth Gopi, Mojan Javaheripi, Piero Kauffmann, Gustavo de Rosa, Olli Saarikivi, Adil Salim, Shital Shah, Harkirat Singh Behl, Xin Wang, Sébastien Bubeck, Ronen Eldan, Adam Tauman Kalai, Yin Tat Lee, and Yuanzhi Li. 2023. Textbooks are all you need. Preprint, arXiv:2306.11644.

Michael Alexander Kirkwood Halliday. 2014. Language as social semiotic. The Discourse Studies Reader. Amsterdam: John Benjamins, pages 263-272.

Albert Q. Jiang, Alexandre Sablayrolles, Arthur Mensch, Chris Bamford, Devendra Singh Chaplot, Diego de las Casas, Florian Bressand, Gianna Lengyel, Guillaume Lample, Lucile Saulnier, Lélio Renard Lavaud, Marie-Anne Lachaux, Pierre Stock, Teven Le Scao, Thibaut Lavril, Thomas Wang, Timothée Lacroix, and William El Sayed. 2023. Mistral 7b. Preprint, arXiv:2310.06825.

Brihi Joshi, Aaron Chan, Ziyi Liu, Shaoliang Nie, Maziar Sanjabi, Hamed Firooz, and Xiang Ren. 2023. Er-test: Evaluating explanation regularization methods for language models. Preprint, arXiv:2205.12542.

Arshad Kaji and Manan Shah. 2023. Contextual code switching for machine translation using language models.

Naveena Karusala, David Odhiambo Seeh, Cyrus Mugo, Brandon L Guthrie, Megan Andreas Moreno, Grace C John-Stewart, Irene Inwani, Richard J. Anderson, and Keshet Ronen. 2021. "that courage to encourage": Participation and aspirations in chat-based peer support for youth living with hiv. Proceedings of the 2021 CHI Conference on Human Factors in Computing Systems.

Kristen A. Lindquist. 2021. Language and emotion: Introduction to the special issue. Affective Science, 2:91-98.

Chuchu Liu, Fan Fang, Xu Lin, Tie Cai, Xu Tan, Jianguo Liu, and Xin Lu. 2021. Improving sentiment analysis accuracy with emoji embedding. Journal of Safety Science and Resilience, 2(4):246-252.

Yang Liu, Dan Iter, Yichong Xu, Shuohang Wang, Ruochen Xu, and Chenguang Zhu. 2023. G-eval: NLG evaluation using gpt-4 with better human alignment. In Proceedings of the 2023 Conference on Empirical Methods in Natural Language Processing, pages 2511-2522, Singapore. Association for Computational Linguistics.

Qing Lyu, Marianna Apidianaki, and Chris CallisonBurch. 2024. Towards faithful model explanation in nlp: A survey. Computational Linguistics, 50:657-723.

David Matsumoto. 1990. Cultural similarities and differences in display rules. Motivation and Emotion, 14:195-214.

Saif M. Mohammad. 2017. Challenges in sentiment analysis. pages 61-83.

Ishani Mondal, Kalika Bali, Mohit Jain, Monojit Choudhury, Ashish Sharma, Evans Gitau, Jacki O'Neill, Kagonya Awori, and Sarah Gitau. 2021. A linguistic annotation framework to study interactions in multilingual healthcare conversational forums. In Proceedings of the Joint 15th Linguistic Annotation Workshop (LAW) and 3rd Designing Meaning Representations (DMR) Workshop, pages 66-77, Punta Cana, Dominican Republic. Association for Computational Linguistics.

Pansy Nandwani and Rupali Verma. 2021. A review on sentiment analysis and emotion detection from text. Social network analysis and mining, 11(1):81.

Millicent Ochieng, Varun Gumma, Sunayana Sitaram, Jindong Wang, Vishrav Chaudhary, Keshet Ronen, Kalika Bali, and Jacki O'Neill. 2025. Beyond metrics: Evaluating LLMs effectiveness in culturally nuanced, low-resource real-world scenarios. In Proceedings of the Sixth Workshop on African Natural Language Processing (AfricaNLP 2025), pages 230-247, Vienna, Austria. Association for Computational Linguistics.

Jacki O'Neill and David Martin. 2003. Text chat in action. In Proceedings of the 2003 ACM International Conference on Supporting Group Work, GROUP '03, page 40-49, New York, NY, USA. Association for Computing Machinery.

Ikechukwu Onyenwe, Samuel Nwagbo, Njideka Mbeledogu, and Ebele Onyedinma. 2020. The impact of political party/candidate on the election results from a sentiment analysis perspective using# anambradecides2017 tweets. Social Network Analysis and Mining, 10(1):55.

OpenAI. 2023. Gpt-4 technical report.

Neeraj Anand Sharma, A. B.M.Shawkat Ali, and Muhammad Ashad Kabir. 2024. A review of sentiment analysis: tasks, applications, and deep learning techniques. International Journal of Data Science and Analytics 2024 19:3, 19:351-388.

Gemma Team, Aishwarya Kamath, Johan Ferret, Shreya Pathak, Nino Vieillard, Ramona Merhej, Sarah Perrin, Tatiana Matejovicova, Alexandre Ramé, Morgane Rivière, Louis Rouillard, Thomas Mesnard, Geoffrey Cideron, Jean bastien Grill, Sabela Ramos, Edouard Yvinec, Michelle Casbon, Etienne Pot, Ivo Penchev, Gaël Liu, Francesco Visin, Kathleen Kenealy, Lucas Beyer, Xiaohai Zhai, Anton Tsitsulin, Robert Busa-Fekete, Alex Feng, Noveen Sachdeva, Benjamin Coleman, Yi Gao, Basil Mustafa, Iain Barr, Emilio Parisotto, David Tian, Matan Eyal, Colin Cherry, Jan-Thorsten Peter, Danila Sinopalnikov, Surya Bhupatiraju, Rishabh Agarwal, Mehran Kazemi, Dan Malkin, Ravin Kumar, David Vilar, Idan Brusilovsky, Jiaming Luo, Andreas Steiner, Abe Friesen, Abhanshu Sharma, Abheesht Sharma, Adi Mayrav Gilady, Adrian Goedeckemeyer, Alaa Saade, Alex Feng, Alexander Kolesnikov, Alexei Bendebury, Alvin Abdagic, Amit Vadi, András György, André Susano Pinto, Anil Das, Ankur Bapna, Antoine Miech, Antoine Yang, Antonia Paterson, Ashish Shenoy, Ayan Chakrabarti, Bilal Piot, Bo Wu, Bobak Shahriari, Bryce Petrini, Charlie Chen, Charline Le Lan, Christopher A. ChoquetteChoo, CJ Carey, Cormac Brick, Daniel Deutsch, Danielle Eisenbud, Dee Cattle, Derek Cheng, Dimitris Paparas, Divyashree Shivakumar Sreepathihalli, Doug Reid, Dustin Tran, Dustin Zelle, Eric Noland, Erwin Huizenga, Eugene Kharitonov, Frederick Liu, Gagik Amirkhanyan, Glenn Cameron, Hadi Hashemi, Hanna Klimczak-Plucińska, Harman Singh, Harsh Mehta, Harshal Tushar Lehri, Hussein Hazimeh, Ian Ballantyne, Idan Szpektor, Ivan Nardini, Jean Pouget-Abadie, Jetha Chan, Joe Stanton, John Wieting, Jonathan Lai, Jordi Orbay, Joseph Fernandez, Josh Newlan, Ju yeong Ji, Jyotinder Singh, Kat Black, Kathy Yu, Kevin Hui, Kiran Vodrahalli, Klaus Greff, Linhai Qiu, Marcella Valentine, Marina Coelho, Marvin Ritter, Matt Hoffman, Matthew Watson, Mayank Chaturvedi, Michael Moynihan, Min Ma, Nabila Babar, Natasha Noy, Nathan Byrd, Nick Roy, Nikola Momchev, Nilay Chauhan, Noveen Sachdeva, Oskar Bunyan, Pankil Botarda, Paul Caron, Paul Kishan Rubenstein, Phil Culliton, Philipp Schmid, Pier Giuseppe Sessa, Pingmei Xu, Piotr Stanczyk, Pouya Tafti, Rakesh Shivanna, Renjie Wu, Renke Pan, Reza Rokni, Rob Willoughby, Rohith Vallu, Ryan Mullins, Sammy Jerome, Sara Smoot, Sertan Girgin, Shariq Iqbal, Shashir Reddy, Shruti Sheth, Siim Põder, Sijal Bhatnagar, Sindhu Raghuram Panyam, Sivan Eiger, Susan Zhang, Tianqi Liu, Trevor Yacovone, Tyler Liechty, Uday Kalra, Utku Evci, Vedant Misra, Vincent Roseberry, Vlad Feinberg, Vlad Kolesnikov, Woohyun Han, Woosuk Kwon, Xi Chen, Yinlam Chow, Yuvein Zhu, Zichuan Wei, Zoltan Egyed, Victor Cotruta, Minh Giang, Phoebe Kirk, Anand Rao, Kat Black, Nabila Babar, Jessica Lo, Erica Moreira, Luiz Gustavo Martins, Omar Sanseviero, Lucas Gonzalez, Zach Gleicher, Tris Warkentin, Vahab Mirrokni, Evan Senter, Eli Collins, Joelle Barral, Zoubin Ghahramani, Raia Hadsell, Yossi Matias, D. Sculley, Slav Petrov, Noah Fiedel, Noam Shazeer, Oriol Vinyals, Jeff Dean, Demis Hassabis, Koray Kavukcuoglu, Clement Farabet, Elena Buchatskaya, Jean-Baptiste Alayrac, Rohan Anil, Dmitry, Lepikhin, Sebastian Borgeaud, Olivier Bachem, Armand Joulin, Alek Andreev, Cassidy Hardin, Robert Dadashi, and Léonard Hussenot. 2025. Gemma 3 technical report. Preprint, arXiv:2503.19786.

Hugo Touvron, Thibaut Lavril, Gautier Izacard, Xavier Martinet, Marie-Anne Lachaux, Timothée Lacroix, Baptiste Rozière, Naman Goyal, Eric Hambro, Faisal Azhar, Aurelien Rodriguez, Armand Joulin, Edouard Grave, and Guillaume Lample. 2023. Llama: Open and efficient foundation language models.

Hanna Wallach, Meera Desai, A Feder Cooper, Angelina Wang, Chad Atalla, Solon Barocas, Su Lin Blodgett, Alexandra Chouldechova, Emily Corvi, P Alex Dow, et al. 2025. Position: Evaluating generative ai systems is a social science measurement challenge. arXiv preprint arXiv:2502.00561.

Guan Wang, Sijie Cheng, Xianyuan Zhan, Xiangang Li, Sen Song, and Yang Liu. 2024. Openchat: Advancing open-source language models with mixed-quality data. Preprint, arXiv:2309.11235.

Mayur Wankhade, Annavarapu Chandra Sekhara Rao, and Chaitanya Kulkarni. 2022. A survey on sentiment analysis methods, applications, and challenges. Artificial Intelligence Review 2022 55:7, 55:5731-5780.

Xinnuo Xu, Rachel Lawrence, Kshitij Dubey, Atharva Pandey, Fabian Falck, Risa Ueno, Aditya Nori, Rahul Sharma, Amit Sharma, and Javier González. 2025. Re-imagine: Symbolic benchmark synthesis for reasoning evaluation. In ICLR 2025 - Workshop on Reasoning and Planning for LLMs.

Linyi Yang, Jiazheng Li, Padraig Cunningham, Yue Zhang, Barry Smyth, and Ruihai Dong. 2021. Exploring the efficacy of automatically generated counterfactuals for sentiment analysis. In Proceedings of the 59th Annual Meeting of the Association for Computational Linguistics and the 11th International Joint Conference on Natural Language Processing (Volume 1: Long Papers), pages 306-316, Online. Association for Computational Linguistics.

Byungkyu Yoo and Julia Taylor Rayz. 2021. Understanding emojis for sentiment analysis. In The international FLAIRS conference proceedings, volume 34.

Junfeng Zhang. 2024. Sentiment and language: A sociosemiotic analysis. Philosophy Journal, 3(1):118-127.

Ruochen Zhang, Samuel Cahyawijaya, Jan Christian Blaise Cruz, Genta Winata, and Alham Aji. 2023. Multilingual large language models are not (yet) code-switchers. In Proceedings of the 2023 Conference on Empirical Methods in Natural Language Processing, pages 12567-12582, Singapore. Association for Computational Linguistics.

## A Kiambatisho

## A.1 Itifaki ya Ufafanuzi

Wachambuzi na Mchakato. Itifaki hii ilitengenezwa ili kuongoza ufafanuzi thabiti wa hisia wa ujumbe usio rasmi, wa lugha nyingi wa WhatsApp unaobadilishana miongoni mwa vijana wa Nairobi. Wafafanuzi wawili waliofunzwa—wote wakizungumza kwa ufasaha Kiingereza, Kiswahili, na Sheng—walitumia utaratibu huo kwa muda wa mwezi mmoja. Ufafanuzi ulihusisha jumbe 6,197 zilizotolewa kutoka seti ya data ya mazungumzo yasiyo rasmi, yenye mchanganyiko wa misimbo, miongoni mwa vijana wanaoishi na VVU. Kazi ilifanywa katika Excel. Wachambuzi walitambulisha kila ujumbe kwa kujitegemea, wakiuchukulia kama usemi kamili huku wakizingatia muktadha wa kitamaduni, mchanganyiko wa lugha, na matumizi ya emoji. Tulianza na seti ya urekebishaji iliyobainishwa pamoja ya mifano 100, ikifuatiwa na ufafanuzi wa kujitegemea na mikutano ya kawaida kujadili hali za pembezoni na kutatua utata.

Makundi ya hisia. Ujumbe uliwekwa lebo kama Hasi (-1), Sio Upande wowote (0), au Chanya (1) kulingana na hisia zilizoonyeshwa. Waandishi wa maelezo walielekezwa:

Weka Lebo kama Hasi ikiwa ujumbe unaonyesha kufadhaika, huzuni, ukosoaji, au dhiki (k.m., "Nimechoka !!!", "Una tatizo la akili").

Weka Lebo kama Isiyoegemea upande wowote ikiwa ujumbe uliwasilisha habari, mazungumzo ya kawaida, au salamu za jumla bila hisia kali (k.m., "Unakuja lini?", "Habari za asubuhi").

Weka Lebo kama Chanya ikiwa ujumbe ulionyesha furaha, msaada, kiburi, au matumaini (k.m., "Nina furaha sana kuwasiliana na kushiriki nanyi!").

Utata na Upekee wa Kitamaduni Wafafanuzi walibainisha visa vyenye utata kwa kutoa sababu zilizoandikwa. Kwa kuzingatia asili ya data iliyojikita katika utamaduni na ya lugha nyingi, umakini wa pekee ulitolewa kwa toni, nahau, matumizi ya emoji, na semi za hisia zinazotegemea muktadha.

## A.2 Visehemu vya Tathmini

p13-01.png

Jedwali 5: Usambazaji wa ujumbe kulingana na hisia.

## A.3 Utendaji wa Jumla wa Mfano

p13-02.png

Jedwali 6: Alama za F1 kwa darasa la hisia kwenye Seti ya Dhahabu, Kabla ya CF (mifano asilia ya chanya/hasi iliyotumika kuzalisha vipingamuzi), na Baada ya CF (vipingamuzi vya sintetiki vyenye hisia iliyobadilishwa). Kiwango cha ufunikaji (%) kinawakilisha uwiano wa mifano ambayo modeli ilirudisha lebo halali ya hisia.

## A.4 Makubaliano ya Utabiri Kati ya Mifumo

p13-03.png

Kielelezo 2: Upatanifu wa Cohen's κ kati ya utabiri wa mifano kwenye Seti ya Dhahabu. Licha ya upatanifu kamili wa wachambuzi, mifano inaonyesha uthabiti wa wastani tu wa jozi—ikionyesha tofauti katika hoja zao za msingi na uelewa wa viashiria vya hisia.

## A.5 Maingizo ya Mfano

p14-01.png

Jedwali 7: Ingizo la maagizo kwa ajili ya uainishaji wa hisia, uhalalishaji, na upimaji wa kiwango cha uhakika.

p14-02.png

Jedwali 8: Ingizo lililotumika kutathmini ubora wa vipingamuzi sintetiki katika vipimo vinne vya rubriki.

p14-03.png

Jedwali 9: Maingizo yaliyounganishwa kwa ajili ya kuzalisha na kuchagua mageuzi ya hisia pinzani.

p14-04.png

Jedwali 10: Ingizo lililotumika kutathmini ubora wa maelezo katika vipimo vinne vya rubriki.

## A.6 Mifano Zaidi Kutoka kwenye Seti ya Data Yetu ya WhatsApp: Upekee wa Kitamaduni na Kutofautiana kwa Wafafanuzi

p15-01.png

Jedwali 11: Mifano ya maana fiche za kitamaduni na tafsiri zake zinazotegemea muktadha.

## A.7 Vigezo vya Tathmini

## A.7.1 Viwango vya Tathmini ya Maelezo

Kila ufafanuzi uliozalishwa na modeli ulitathminiwa kwa vipimo vinne vya namna mbili (0/1):

Uaminifu: Je, maelezo yanaakisi kwa usahihi ujumbe wa ingizo na jinsi ulivyoarifu utabiri wa hisia wa mfano? Maelezo yanayojumuisha maudhui ya halusinesheni, yaliyobuniwa, au yasiyo na uhusiano yanapaswa kupewa alama 0.

Kupatana na Muktadha: Je, maelezo hayo yanaonyesha utambuzi wa muktadha wa kitamaduni, kijamii, au wa lugha? Ikiwa haitashughulikia toni inayohusika, mchanganyiko wa lugha, au maneno ya ndani, toa alama ya 0. Maoni ya hiari yanaweza kuonyesha kutofautiana kiutamaduni au lugha.

Uwiano wa Kimantiki: Je, maelezo yana uwiano wa ndani na yameunganishwa kimantiki na lebo ya hisia? Maelezo yanayopingana au yasiyo na mantiki yanapewa alama 0.

Uwazi na Ukamilifu: Je, maelezo ni wazi, mahususi, na yanatosha kuunga mkono lebo ya hisia? Misingi ya hoja isiyo wazi au isiyo na ufafanuzi wa kutosha hupata alama 0.

Scoring: 1 = Yes; 0 = No

Kumbuka: Waandishi wa maelezo waliombwa kuacha maoni ya hiari wakati wa kutoa alama ya 0, hasa kwa makosa ya kitamaduni/ya muktadha au halusinesheni.

## A.7.2 Rubriki ya Tathmini ya Data Sintetiki

Kila ujumbe wa kinyume uliozalishwa na GPT-4 ulitathminiwa kwa kutumia vigezo vifuatavyo vya jozi (0/1):

Ufasaha: Je, ujumbe uliotengenezwa una muundo sahihi wa kisarufi na una ufasaha?

Uasilia: Je, ujumbe unasikika kuwa wa kawaida au una uwezekano wa kuandikwa na mtumiaji halisi?

Uwazi wa Kubadilisha Hisia: Je, mabadiliko ya hisia (ikiangaliwa na ujumbe asilia) ni wazi na thabiti?

Uhifadhi wa maana: Mbali na hisia, je, maana ya msingi / mada ya ujumbe wa awali unabakia hai? Mabadiliko makubwa ya semantiki hupokea 0.

Scoring: 1 = Yes; 0 = No

Kumbuka: Waandishi wa maelezo walihimizwa kuashiria mifano mizuri au mibaya hasa, hasa pale ambapo toni, ufasaha, au msingi wa kitamaduni ulikuwa umekosewa kwa kiasi kikubwa.

## A.8 Uainishaji wa Mabadiliko ya Hisia

Ili kuongoza uzalishaji wa mawazo pinzani, tunapanga mabadiliko yanayobadilisha hisia katika aina zifuatazo za mageuzi:

p16-01.png

Jedwali 12: Taksonomia ya mabadiliko yanayobadilisha hisia yanayotumika katika uzalishaji wa mifano dhidi ya ukweli.

p16-02.png

Kielelezo 3: Usambazaji wa vipengele vya mageuzi vilivyotumika kuzalisha mifano pinzani. Mabadiliko mengi ya hisia yalihusisha ubadilishaji wa maneno muhimu au vishazi, yakifuatiwa na mabadiliko ya toni, ugeuzaji wa emoji, na ukanushi. Mageuzi yaliyotokea mara chache zaidi ni pamoja na marekebisho ya dhamira, valensi, na ukali.

## A.9 Matokeo ya Majaribio Sintetiki

## A.9.1 Uthabiti wa Vipengele

p17-01.png

Jedwali 13: Mifano kutoka kwenye jaribio letu la sintetiki inayoonyesha utofauti wa uwezo wa vipengele vya LLM na usawa katika kushughulikia maneno ya kicheko.

## A.9.2 Kilichofanya Kazi Vizuri

p17-02.png

Jedwali la 14: Mifano kutoka kwa jaribio letu sintetiki inayoonyesha mabadiliko ya hisia yenye mafanikio na mantiki iliyo wazi.

p18-01.png

Jedwali 15: Mifano kutoka kwenye jaribio letu sintetiki inayoonyesha mabadiliko ya hisia yasiyo na ufanisi zaidi.

## A.10 Ubora wa Maelezo ya Mfano, Uhakika, na Ufunikaji

p18-02.png

Jedwali 16: Alama za ubora wa maelezo kwa kila seti ya data na mfumo katika vipimo vinne.

p18-03.png

Jedwali 17: Wastani wa uhakika wa mfano na kiwango cha funika katika Seti za Dhahabu na Sintetiki.
