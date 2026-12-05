> Machine translation (sw) of "In-Domain African Languages Translation Using LLMs and Multi-armed Bandits" by Pratik Rakesh Singh, Kritarth Prasad, Mohammadi Zaki, Pankaj Wasnik, https://aclanthology.org/2025.africanlp-1.26/, licensed Creative Commons Attribution 4.0 International (https://creativecommons.org/licenses/by/4.0/). Translation by Ernst van Gassen (Arktos AI Lab), made with open models (fix-deepseek-v4-pro, glossary, madlad-7b, opus-mt, qwen3.6-27b); checked against the original by automated review, and sentences with errors were replaced by another open-model translation; not reviewed by a human; changes were made.

## Tafsiri ya Lugha za Afrika Ndani ya Kikoa Kwa Kutumia LLMs na Majambazi ya Mikono Mingi

Pratik Rakesh Singh, Kritarth Prasad, Mohammadi Zaki, Pankaj Wasnik

**Taasisi**  
Pratik Rakesh Singh, Kritarth Prasad, Mohammadi Zaki and Pankaj Wasnik  
Media Analysis Group, Sony Research India  


## Muhtasari

Mifumo ya Neural Machine Translation (NMT) inakabiliwa na changamoto kubwa wakati wa kufanya kazi na lugha zenye rasilimali chache, hasa katika kazi za kubadili uwanja. Matatizo haya yanatokana na data chache za mafunzo na ujumlishaji duni wa modeli, Kwa hiyo, kuchagua modeli bora ya tafsiri ni muhimu ili kufikia utendaji imara kwenye data ya ndani, hasa katika hali ambapo uboreshaji modeli hauwezekani au hafai. Katika makala hii, tunachunguza mikakati ya kuchagua mfumo bora wa NMT kwa eneo fulani kwa kutumia algoriti za bandit, ikiwa ni pamoja na Upper Confidence Bound, Linear UCB, Neural Linear Bandit, na Thompson Sampling. Njia yetu inashughulikia kikwazo cha rasilimali kwa ufanisi kwa kurahisisha uchaguzi bora wa mfumo kwa ujasiri mkubwa. Tunathibitisha njia hii katika lugha tatu za Afrika na maeneo, na kuonyesha uthabiti wake na ufanisi wake katika hali zote mbili ambapo data ya lengo inapatikana na ambapo haipo.

## 1 Utangulizi

Maendeleo katika mifano ya tafsiri ya mashine ya lugha nyingi yamepanua kwa kiasi kikubwa ufikivu wa lugha, na kuruhusu tafsiri hata kwa lugha zenye rasilimali chache. Mifano hii pia imeonyesha utendaji mzuri katika maeneo ya jumla, kama vile Habari, Filamu, na zaidi (Barrault et al., 2020) (Saunders, 2022a). Zaidi ya hayo, pamoja na kuibuka kwa modeli kubwa za lugha, mbinu kama vile ujifunzaji kwa mifano michache na ujifunzaji katika muktadha zimeonyesha uboreshaji mkubwa katika majukumu ya kubadilika kwa kikoa (Garcia et al., 2023) (Aycock and Bawden, 2024). Licha ya maendeleo haya, utendaji wa mifano hii bado unategemea sana ubora na wigo wa data ya kabla ya mafunzo, pamoja na ukubwa wa mfano, hasa kwa lugha za rasilimali za chini. Ni kawaida kwa mfano kufanya vizuri katika uwanja mmoja lakini kukumbana na changamoto katika uwanja mwingine, jambo linalowakilisha changamoto kubwa katika uteuzi wa mfumo bora wa NMT kwa kazi fulani.

p01-01.png

Kielelezo 1: Motisha ya Kuimarisha Mafunzo kwa uteuzi wa mfano katika tafsiri ya mashine: (a) Kutumia seti kubwa ya data kwa mafunzo kunaweza kuwa hakuna ufanisi au kutotekelezeka kwa mazingira ya rasilimali chache, (b) Alama za BLEU hutofautiana kwa kiasi kikubwa kati ya nyanja, na kufanya uteuzi wa mfano usiwe wa kutegemewa, (c) Kuimarisha mafunzo huwezesha uteuzi bora wa mfano kwa data chache na umuhimu wa kitakwimu.

Njia inayotumika kwa kawaida kwa urekebishaji wa kikoa katika kazi za Tafsiri ya Mashine ya Neva (NMT) ni uboreshaji wa mifano ya NMT kwenye data ya ndani ya kikoa kwa kutumia mikakati mbalimbali (Chu na Wang, 2018). Kama ilivyooneshwa katika Picha 1 (a), njia hii inakabiliwa na changamoto kubwa, hasa katika mazingira ya rasilimali ndogo ambapo data ya ndani ya eneo ni duni. Zaidi ya hayo, uboreshaji mara nyingi husababisha upungufu wa utendaji kwenye data ya eneo la jumla kutokana na tatizo la kusahau kwa ghafla (Thompson et al., 2019), na hivyo kuongeza ugumu wa kazi ya kudumisha utendaji thabiti wa mfano katika maeneo tofauti.

Mbinu zinazotegemea uteuzi zimepata umakini mkubwa katika mifumo ya hivi karibuni ya Neural Machine Translation (NMT), ambapo kazi ni kutambua mfano bora unaowezekana kutoka kwa seti iliyotolewa. Njia iliyokubaliwa sana kwa hili ni matumizi ya Selection Block (SB) (Salazar et al., 2020) (Liu na Liu, 2021), ambayo inapanga upya mifano kulingana na kazi maalum iliyopo. Miaka michache iliyopita, mbinu zilizotegemea kujifunza kwa uimarishaji (RL) zimeibuka kama mbinu zinazowezekana za kuboresha uteuzi wa mifumo hii (Prasad et al., 2025). Hata hivyo, kikwazo cha mbinu nyingi hizi ni utegemezi wao kwa kiasi kikubwa cha data ili kuonyesha faida za utendaji juu ya mifumo binafsi ya NMT.

Njia moja ya uwezekano ni kuchagua mfano bora, ambao umefunzwa kwenye seti ya data ya uwanja wa jumla, na kudhani kuwa itafanya vizuri kwenye seti ya data ya uwanja bila haja ya uboreshaji. Kwa kawaida, mtu anaweza kutathmini mifano kwenye seti ya data ya mtihani kwa kutumia vipimo vya kawaida vya tafsiri ya mashine, kama vile BLEU, ili kuamua mfano bora zaidi. Hata hivyo, katika mazingira yenye vikwazo vya rasilimali, vipimo hivi vinaweza kuonyesha tofauti kubwa, na mara nyingi kuna udhibiti mdogo juu ya umuhimu wa takwimu wa tofauti zilizozingatiwa. Tatizo hili limeonyeshwa katika Kielelezo 1 (b), ambapo wastani wa vipimo hivi vinaweza kutoa hisia potofu ya mfumo bora wa NMT. Katika hali kama hizo, mifano michache isiyo ya kawaida inaweza kuipotosha alama ya BLEU, na kusababisha uteuzi mbaya wa mfano. Zaidi ya hayo, tathmini moja haikabili tofauti kamili katika utendaji wa mfumo, hasa wakati wa kufanya kazi na seti ndogo ya uthibitisho. Hii inasisitiza haja ya mbinu za uteuzi wa mfano ambazo si tu kuchagua mifumo bora ya NMT lakini pia kutoa msingi wa takwimu kwa ajili ya mchakato wa uteuzi, hivyo kupunguza hatari ya hitimisho potofu kulingana na data mdogo.

Ili kukabiliana na changamoto zilizotajwa hapo juu za uteuzi wa mfano kwa ajili ya kubadilishwa kwa uwanja katika mazingira yaliyo na rasilimali chache, mbinu moja inaweza kuwa kutathmini mfumo bora zaidi wa NMT kwa kutumia sampuli chache za data, na hivyo kupunguza kutegemea seti kubwa za data. Hii inaweza kufikiwa kupitia matumizi ya algoriti zinazotegemea bandit (Zhou, 2016) (Bouneffouf et al., 2020), ambazo zinaruhusu uchunguzi na matumizi bora ya utendaji wa mfano, kurahisisha utambuzi wa mfumo unaofanya kazi vizuri zaidi kwa eneo linalotolewa kwa data ndogo. Kama inavyoonyeshwa katika Kielelezo 1 (c), kwa kutumia mbinu hizi, inawezekana kufanya maamuzi yenye taarifa zaidi kuhusu uteuzi wa modeli, hata wakati upatikanaji wa data ya Ndani ya Kikoa unapokuwa mdogo, na hivyo kuhakikisha utendaji bora katika hali za rasilimali chache. Michango yetu muhimu ni muhtasari kama ifuatavyo:

Tunapendekeza njia inayotegemea bandit ili kukadiria mifumo bora kwa uwanja fulani katika mazingira yenye vikwazo vya rasilimali.

Tunathibitisha mbinu yetu kwa kutafsiri kutoka Kiingereza hadi lugha nyingi za Afrika katika vikoa mbalimbali na kutoa ripoti ya utendaji wa algoriti maarufu za banditi zinapotumika kwenye kazi ya uchaguzi wa mfano maalum wa kikoa.

## 2 Kazi Husika na Motisha

Mabadiliko ya uwanja katika tafsiri ya mashine ya neva (NMT) inahusu mbinu zinazolenga kurekebisha mifano ya tafsiri iliyofundishwa kwenye data ya uwanja wa jumla ili kufanya kazi kwa ufanisi katika maeneo maalum ya lengo na sifa za kipekee (Saunders, 2022b). Mabadiliko ya ufanisi ya uwanja kwa kawaida hushughulikia masuala ya uhaba wa data na kutofautiana kwa uwanja (Pang et al., 2024) kupitia mbinu za data-centric na model-centric. Mikakati ya data-centric ni pamoja na tafsiri ya nyuma kwa kutumia data ya lengo la lugha moja (Poncelas et al., 2019; Jin et al., 2020), tafsiri ya mbele na kujifunza (Chinea-Ríos et al., 2017), na uzalishaji wa data ya sintetiki kwa njia ya kuanzishwa kwa kelele au mbinu zinazotegemea kamusi (Vaibhav et al., 2019; Hu et al., 2019; Peng et al., 2020; Zhang et al., 2022). Njia zinazojikita kwenye mfano huongeza vigezo au moduli maalum za kikoa kama vile lebo za kikoa, ubadilishaji wa embedding, njia zinazotegemea adapter, na vyanzo vya kiashiria vinavyotumia kamusi (Kobus et al., 2017; Stergiadis et al., 2021; Pham et al., 2019; Bapna and Firat, 2019; Chen et al., 2021).

Katika hali za rasilimali chache, mbinu kama vile ujalizaji data kupitia ubadilishaji unaotegemea leksimu ya lugha mbili, ujifunzaji hamishi, na mifano ya lugha nyingi iliyofunzwa awali zimetumika (Nag et al., 2020; Liu et al., 2021). Hata hivyo, licha ya maendeleo makubwa katika DA na NMT ya lugha zenye rasilimali chache, mbinu za kuzoea kikoa bado hazijachunguzwa vya kutosha na ni changamoto hasa kwa lugha zenye rasilimali chache, ambapo mara nyingi data sambamba pekee inayopatikana ni chache sana (Siddhant et al., 2022; Ranathunga et al., 2023).

Mbinu ya Uteuzi Hivi karibuni, mbinu mbalimbali za uteuzi zimeanzishwa kabla ya hatua ya uunganishaji katika uteuzi wa tafsiri teule za mawakala wengi. Utafiti mkubwa umejikita kwenye kazi za ufupishaji, ikiwa ni pamoja na kufunza mifano ya kupanga upya kulingana na vipimo vya tathmini (Ravaut et al., 2023), kutumia ujifunzaji wa kutofautisha kwa ajili ya upangaji bora wa tafsiri teule (Liu and Liu, 2021), na kutumia mbinu za upangaji wa jozi kulinganisha moja kwa moja muhtasari teule (Jiang et al., 2023). Katika uwanja wa tafsiri ya mashine ya neva (NMT), utafiti wa hivi karibuni wa (Prasad et al., 2025) umechunguza mikakati ya uteuzi wa mfano kwa kutumia njia inayotegemea DQN. Hata hivyo, njia zote hizi za uteuzi zinahitaji kiasi kikubwa cha data sambamba kwa mafunzo yanayofaa. Hasa, utafiti mdogo umechunguza njia za banditi za muktadha (Lu et al., 2010), ambazo zinahitaji data ndogo sana, ili kueneza uteuzi wa wakala kulingana na muktadha uliotolewa katika hali za tafsiri ya mashine zenye rasilimali chache.

p03-01.png

Kielelezo cha 2: Mchoro wa kijuu wa mkakati unaopendekezwa wa uteuzi wa modeli unaotegemea bendi.

Motisha ya mbinu inayotegemea Bandit Changamoto kuu katika Tafsiri ya Mashine ya Rasilimali Ndogo (LRMT) ni uhaba wa seti za data za mafunzo za ubora wa juu. Tatizo hili linazidi kuongezeka katika tafsiri maalum ya uwanja, ambapo data inakuwa na ukomo zaidi. Wakati mifumo ya NMT ya uwanja wa jumla inaonyesha utendaji wa busara katika kazi mbalimbali, ufanisi wao hutofautiana sana katika maeneo na lugha tofauti. Ili kupunguza tofauti hii na kutambua muundo wa NMT wenye matokeo zaidi kwa kazi iliyofanywa kwa kiasi kidogo cha data, mbinu bora kabisa ya uteuzi ni muhimu. Mkakati huu lazima usizingatie tu data zoezi zilizopo, bali pia utoe uhakika unaoungwa mkono na takwimu katika uteuzi wa mfano.

Mbinu zinazotegemea Bandit zimechunguzwa sana katika mifumo ya mapendekezo, ambapo mapendekezo yanazalishwa kulingana na mwingiliano wa zamani na watumiaji (Silva et al., 2022). Mbinu hii inafaa sana kuchagua mifumo bora ya NMT katika hali ambapo seti ndogo tu ya data ya ndani ya uwanja inapatikana, ikitumia kazi ya malipo inayofaa kwa utendaji wa NMT (Boursier and Perchet, 2024) (Nguyen et al., 2017). Zaidi ya hayo, mbinu za tuzo zisizotegemea rejeleo hutoa njia yenye matumaini ya kutumia mbinu hizi zinazotegemea wizi wa fursa katika kazi za tafsiri ya mashine za kikoa mahususi zisizo na lengo, kama ilivyoonyeshwa na kazi za hivi karibuni (Obuchowski et al., 2024).

## 3 Mbinu

Kama ilivyojadiliwa hapo awali, kuchagua mfano bora kutoka kundi la watahiniwa kwa kutathmini seti ndogo ya data na kisha kuitumia kwa seti nzima ya mtihani ni gharama kubwa kimahesabu na isiyoaminika. Kuamua ukubwa unaohitajika wa sampuli ili kuhakikisha ubora wa mfumo uliochagua huwa muhimu sana katika hali kama hizi. Kwa hivyo, tunachukua njia yenye kanuni zaidi ya kuchagua mfumo wa tafsiri ya mashine kwa wakati halisi kwa kutazama mchakato wa uchaguzi wa mfumo kama tatizo la banditi wa mikono mingi. Tunachunguza algoriti maarufu za banditi zilizobuniwa kwa ajili ya kupunguza majuto, ambazo, chini ya dhana za kinadharia nyepesi, zimethibitishwa kufikia thawabu limbikizi (karibu-) bora kwa muda. Hapa chini, tunatoa muhtasari mfupi wa mbinu zetu, kama ilivyochorwa katika Picha 2.

Kila sentensi chanzo x hupitishwa kupitia Kisimbuzi cha Sentensi cha BERT kisichotegemea Lugha (LaBSE) ili kupata vekta ya kipengele ambayo tunaashiria kwa kutumia alama ile ile x ∈ ℝ<sup>d</sup>. Vekta hii x inafanya kazi kama vekta ya muktadha katika algoriti za banditi za muktadha zilizochunguzwa katika kazi hii. Dimbo la mifumo ya MT hufanya kazi kama mikono {M<sub>1</sub>, M<sub>2</sub>, . . . , M<sub>n</sub>} katika mpangilio wetu wa banditi yenye mikono mingi. Mara tu mkono umechaguliwa na algoriti ya MAB, mfumo wa MT unaolingana unachaguliwa kutafsiri sentensi ya chanzo x ili kupata y katika lugha lengwa. Kisha, tuzo huzalishwa kulingana na x, y na ikiwa tafsiri ya dhahabu ya kumbukumbu inapatikana (angalia sehemu inayofuata kwa maelezo juu ya 'tuzo') ili kupata scalar r.

Kisha, tunatoa maelezo mafupi ya mkakati wa uchaguzi wa mikono na sheria za sasisho kwa kila moja ya algoriti za bandit tunazochunguza.

Upper Confidence Bound (UCB): UCB (Auer et al., 2002) inategemea kanuni ya matumaini katika uso wa kutokuwa na uhakika (OFU). Inachagua mkono ambao unaongeza 'kikomo cha juu cha uaminifu' cha thawabu yake iliyokadiriwa.

Chagua mkono:

p03-02.png

Sasisha wastani za kijarabati za mikono yote.

ambapo µ̂<sub>a</sub>(t) ni tuzo la kimajaribio linalopatikana kwa kuvuta mkono a hadi raundi t, N<sub>a</sub>(t) ni idadi ya mara ambazo mkono a umevutwa hadi raundi t, na α ni kigezo cha uaminifu.

Thompson Sampling (TS): Thompson Sampling (Thompson, 1933) ni njia ya Bayesian ambapo tunashikilia usambazaji wa posterior juu ya tuzo inayotarajiwa ya kila mkono na kuchagua sampuli kutoka kwake. Hasa, katika hali yetu tunashikilia usambazaji wa Beta juu ya tuzo ya kila mkono ambayo ina vigezo viwili α, β ambavyo awali vinawekwa kuwa 0. Kanuni za uteuzi wa mkono na sasisho la vigezo ni kama ifuatavyo:

Chagua mkono:

p04-01.png

Sasisho:

p04-02.png

Linear UCB (LinUCB): LinUCB (Li et al., 2010; Abbasi-yadkori et al., 2011) hupanua UCB hadi banditi za muktadha, kwa kudhani kwamba zawadi hufuata kazi ya mstari wa vekta ya muktadha/sifa x<sub>t</sub> ∈ ℝ<sup>d</sup> kama ilivyoelezwa hapo awali. Hasa, tunafanya dhana ifuatayo kuhusu kazi ya tuzo kwamba ∀t ≥ 1, r := x<sup>T</sup> θ<sub>a</sub> + kelele kwa mikono yote a.

Chagua mkono:

p04-03.png

p04-04.png

Makadirio ya Mraba Mdogo Zaidi ya kigezo halisi θ<sub>a</sub> cha mkono a.

Neural LinUCB (NL): Neural LinUCB (Xu et al., 2020) ni upanuzi wa kina-kujifunza wa LinUCB, ambapo modeli ya mstari inabadilishwa na mtandao wa neva unaopitisha vipengele hadi uwakilishi wa ndani kabla ya kutumia LinUCB. Hasa, tunabadilisha vekta ya muktadha x kwa mtandao wa neva f(x : w) unaopimwa na w. Mkakati wa uchaguzi wa mikono na kanuni ya sasisho zinabaki vilevile kama katika LinUCB na x ikibadilishwa na f(x; w).

Tuzo: Tuzo hizi hutumika kama ishara kuu katika mazingira yanayotegemea bandit, yakiongoza mchakato wa kujifunza na uamuzi wa algoriti. Lengo kuu katika tatizo la Multi-Armed Bandit (MAB) ni kuongeza tuzo kwa kusawazisha uchunguzi na unyonyaji.

Katika tafsiri ya mashine ya neva (NMT), utendaji wa mfano kwa kawaida hupimwa kwa kutumia vipimo vya kawaida kama vile BLEU na COMET. Vipimo hivi ni muhimu hasa kwa kutathmini jinsi mfano unavyotafsiri vizuri ndani ya kikoa maalum. BLEU hupima jinsi mfano unavyotafsiri kwa usahihi msamiati maalum wa uwanja, wakati COMET hutathmini ufanano wa semantiki wa matokeo ya mfano na tafsiri rejea ndani ya uwanja uliotolewa. Kwa kutumia vipimo hivi, tunazingatia aina mbili za ishara za tuzo kama ifuatavyo:

Wakati data sambamba ipo: Wakati tuna chanzo pamoja na tafsiri ya marejeleo (gold), tunazingatia mchanganyiko wa BLEU (Post, 2018) na COMET inayotegemea marejeleo kama ilivyoonyeshwa hapa chini. Kumbuka kuwa alama zote za BLEU na comet zimepimwa ili ziwe kati ya [0,1].

p04-05.png

Hapa λ ni hyperparameter katika [0,1]. Katika majaribio yetu, tunagundua kuwa λ = 0.4 inatoa matokeo bora zaidi katika kesi yetu.

Hali ya kutokuwa na lengo: Wakati sentensi ya chanzo tu ipo, na lengo halipo, ambayo kwa kawaida ndiyo hali katika lugha zenye rasilimali chache, hasa katika kazi ya tafsiri ya uwanja, tunatumia kipimo cha MT kisicho na marejeleo kama CometKiwi (Rei, 2022) (kilichopangwa kati ya [0,1]), kama ishara ya tuzo.

λ ni kigezo cha udhibiti kinachotuwezesha kudhibiti ushawishi wa vipimo kwenye tuzo, na reward_norm ni thamani ya kuhalalisha inayotumika kuhalalisha vipimo.

## 4 Mpangilio wa Majaribio

Seti za data na vipimo vya tathmini: Kwa majaribio yetu, tunatumia seti za data sambamba kwa tafsiri ya Kiingereza hadi lugha za Afrika, tukilenga lugha tatu za Afrika: Kiingereza-kwa-Yoruba (en-yo), Kiingereza-kwa-Swahili (en-sw) na Kiingereza-kwa-Igbo (en-ig). Tunachukua sampuli 1,000 sambamba kwa uthibitishaji (data ya mbegu kwa muunganiko wa mfano) na upimaji kila moja. Seti za data zinagusa nyanja tatu: Habari, Filamu, na maandishi ya kidini.

Kikoa cha Habari: Tunatumia seti ya data ya Lafand-MT (Adelani et al., 2022), ambayo ina data sambamba kwa lugha za Kiingereza hadi 16 za Afrika, zilizokusanywa kutoka kwa korasi mbalimbali za habari.

p05-01.png

Jedwali 1: Utendaji kwenye vipimo vya BLEU wakati data ya sambamba ipo.

p05-02.png

Jedwali la 2: Utendaji kwenye vipimo vya BLEU katika hali ya Bila-Lengo

Eneo la Filamu: Tunatumia seti ya data ya OpenSubtitles (Lison na Tiedemann, 2016), ambayo inajumuisha tafsiri zinazolingana za mazungumzo kutoka kwa filamu mbalimbali na vipindi vya televisheni. Eneo hili ni muhimu kwa kushika matumizi ya lugha isiyo rasmi na mienendo ya mazungumzo katika tafsiri.

Eneo la Maandishi ya Dini: Tunakusanya seti ya data kutoka vyanzo mbalimbali, ikiwa ni pamoja na CCAligned (El-Kishky et al., 2020) na Tanzil (inapatikana katika https://tanzil.net/), ambayo ina tafsiri za Qurani kwa lugha nyingi. Eneo hili ni la thamani hasa kwa kutafsia maudhui rasmi ya kidini.

Ili kutathmini utendaji wa mifumo, tunategemea BLEU (Papineni et al., 2002), kipimo kinachokubalika sana katika tafsiri ya mashine. BLEU hupima kwa ufanisi kiwango cha mwingiliano kati ya tafsiri zilizotengenezwa na mfumo na tafsiri rejea, ikichukua usahihi wa kutafsiri istilahi maalum za eneo husika, ambayo ni hasa yenye ufanisi kwa Tafsiri za Ndani ya Eneo (In-Domain Translations).

Mifano: Tunajaribu ufanisi wa mbinu yetu kwa kutumia misingi, ambayo pia hutenda kama mikono ya majambazi. Mifano iliyotumika ni Mchanganyiko wa LLM na mifano ya msingi kama vile Aya101 (Üstün et al., 2024), NLLB200 3.3B (NLLB) (Team, 2022), Madlad400 10B (Madlad) (Kudugunta et al., 2023), Gemma2 9B (et al., 2024b) na Llama3.1 8B (et al., 2024a); mifano yote iliyotumika kwa majaribio iko katika hali yake ya msingi au iliyofunzwa awali.

Uchaguzi wa Vigezo-himu: Kwa tathmini ya mikakati yetu iliyopendekezwa inayotegemea bandit, tunatumia algoriti nne maarufu za bandit za uteuzi wa mikono ambazo ni UCB, LinUCB, Neural Bandit, na Thompson Sampling kama zilivyojadiliwa kwa kina katika Sehemu ya 3. Thamani za vigezo-hisishi mahususi kwa kila mkakati wa bandit zimetolewa katika Jedwali 3. Uteuzi wa vigezo-hai ulifanywa kwa kuzingatia mbinu ya kujaribu na kurekebisha, ambapo sentensi chache za awali za uthibitishaji zilitumika kwa muunganiko wa algoriti na algoriti ilijaribiwa kwenye sentensi zilizobaki.

p05-03.png

Jedwali 3: Thamani za vigezo vya juu vilivyotumika katika majaribio yetu.

## 5 Matokeo

Wakati data sambamba ipo: Vigezo vya juu vinarekebishwa kwenye seti ya uthibitishaji na kugandishwa kwa algoriti zote. Mifano inayotegemea Bandit ilichunguza tuzo ambayo ni jumla iliyopimwa ya BLEU na Comet inayotegemea marejeleo kwenye seti ya uchunguzi (Sehemu 3 Tuzo), utendaji unathibitishwa kwa kutumia sampuli 1000 za majaribio kwa kila eneo na lugha. Kama ilivyoonyeshwa katika Jedwali 1, mbinu nyingi zinazotegemea Bandit, wakati wa kuchagua mkono bora, ama hufanya sawa na au kuzidi mfano bora wa NMT, kuonyesha ufanisi wa njia yetu iliyopendekezwa. Kwa wastani, UCB (Kikomo cha Juu cha Uaminifu) hufikia utendaji bora katika lugha na maeneo yote, ikizidi modeli bora, NLLB, kwa uboreshaji wa wastani wa 2.68% katika alama ya BLEU. Zaidi ya hayo, katika hali maalum—kama vile Neural Linear Bandit (NL) katika kikoa cha Filamu kwa Kiyoruba, UCB katika kikoa cha Habari kwa Kiigbo na Kiswahili, na Thompson Sampling (TS) katika kikoa cha Habari kwa Kiyoruba, Kidini, na Kiswahili—algoriti zinazotegemea Bandit huzidi utendaji wa modeli bora zaidi inayowezekana ya NMT. Hilo ladokeza kwamba algoriti hizi zaweza mara kwa mara kuchagua mifumo mbadala ya NMT, zikitokeza maendeleo madogo lakini yenye kutambulika katika ubora wa tafsiri. Katika muhtasari, matokeo yanaonyesha kwamba mbinu zinazotegemea Bandit zinaweza kutambua kwa ufanisi mifano bora zaidi ya NMT, hata kwa seti ndogo sana za mafunzo, kuonyesha nguvu na manufaa ya mkakati wetu wa mafunzo uliopendekezwa.

Matokeo katika Hali ya Bila Lengo: Katika jaribio hili, tunachunguza hali ambayo tafsiri za lengo kwa seti ya data ya ndani ya kikoa hazipatikani, changamoto ya kawaida katika mazingira ya lugha za rasilimali ndogo. Matukio kama hayo yanaweza kushughulikiwa kwa kutumia tuzo zisizotegemea marejeleo (Sehemu ya 3: Tuzo), hasa kwa kutumia vipimo vinavyotegemea CometKiwi kwa ajili ya tathmini ya NMT. Uchunguzi wa miundo inayotegemea Bandit hufuata mpangilio ule ule kama ulivyojadiliwa hapo awali, huku upimaji ukifanywa kwenye sampuli 1000. Kama ilivyonyeshwa kwenye Jedwali 2, njia zinazotegemea Bandit zinafanikiwa kutambua mikono bora kwa tafsiri hata katika kutokuwepo kwa tafsiri za lengo kwa ajili ya uzalishaji wa tuzo. Miongoni mwa algoriti mbalimbali za Bandit, UCB inafanya kazi vizuri zaidi, ikifuatiwa na LinUCB na NL. Hasa, katika baadhi ya matukio, uteuzi unaozingatia Bandit unashinda kidogo mifano bora ya kibinafsi, na kuashiria unyumbufu wa njia yetu. Hii inaonyesha kwamba njia yetu inaweza kutumika kwa ufanisi kwa uteuzi wa mfano katika kazi ya tafsiri ya kikoa bila lengo ambapo tafsiri za marejeleo hazipatikani.

## 6 Hitimisho

Katika makala hii, tulielezea njia inayotegemea bandit ya kuchagua mfumo bora wa NMT wa kufanya mabadiliko ya uwanja, hasa katika mazingira yenye rasilimali chache. Njia yetu inasawazisha kwa ufanisi utafutaji na matumizi kwa kutumia mikakati kama vile Upper Confidence Bound, Linear UCB, Neural Linear Bandit, na Thompson Sampling, ikiruhusu uteuzi bora wa mfano kwa ujasiri mkubwa. Matokeo ya majaribio katika lugha na maeneo mengi ya Afrika yanathibitisha nguvu ya mbinu yetu, ikionyesha ufanisi wake katika kuwepo na kutokuwepo kwa data ya eneo la lengo. Matokeo yetu yanaangazia uwezo wa mbinu zinazotegemea bandit kuboresha utendaji wa NMT katika mazingira yenye vikwazo vya rasilimali, na kufungua njia kwa mchakato bora zaidi na unaobadilika wa uteuzi wa modeli.

## Marejeo

Yasin Abbasi-yadkori, Dávid Pál, and Csaba Szepesvári. 2011. Improved algorithms for linear stochastic bandits. In Advances in Neural Information Processing Systems, volume 24. Curran Associates, Inc.

David Adelani et al. 2022. A few thousand translations go a long way! leveraging pre-trained models for African news translation. In Proceedings of the 2022 Conference of the North American Chapter of the Association for Computational Linguistics: Human Language Technologies, pages 3053–3070, Seattle, United States. Association for Computational Linguistics.

Peter Auer, Nicolò Cesa-Bianchi, and Paul Fischer. 2002. Finite-time analysis of the multiarmed bandit problem. Machine Learning, 47(2):235–256.

Seth Aycock and Rachel Bawden. 2024. Topic-guided example selection for domain adaptation in LLM-based machine translation. In Proceedings of the 18th Conference of the European Chapter of the Association for Computational Linguistics: Student Research Workshop, pages 175–195, St. Julian's, Malta. Association for Computational Linguistics.

Ankur Bapna and Orhan Firat. 2019. Simple, scalable adaptation for neural machine translation. In Proceedings of the 2019 Conference on Empirical Methods in Natural Language Processing and the 9th International Joint Conference on Natural Language Processing (EMNLP-IJCNLP), pages 1538–1548, Hong Kong, China. Association for Computational Linguistics.

Loïc Barrault, Magdalena Biesialska, Marta R. Costajussà, Fethi Bougares, and Olivier Galibert. 2020. Findings of the first shared task on lifelong learning machine translation. In Proceedings of the Fifth Conference on Machine Translation, pages 56–64, Online. Association for Computational Linguistics.

Djallel Bouneffouf, Irina Rish, and Charu Aggarwal. 2020. Survey on applications of multi-armed and contextual bandits. In 2020 IEEE Congress on Evolutionary Computation (CEC), pages 1–8.

Etienne Boursier and Vianney Perchet. 2024. A survey on multi-player bandits. Preprint, arXiv:2211.16275.

Guanhua Chen, Yun Chen, Yong Wang, and Victor O. K. Li. 2021. Lexical-constraint-aware neural machine translation via data augmentation. In Proceedings of the Twenty-Ninth International Joint Conference on Artificial Intelligence, IJCAI'20.

Mara Chinea-Ríos, Álvaro Peris, and Francisco Casacuberta. 2017. Adapting neural machine translation with parallel synthetic data. In Proceedings of the Second Conference on Machine Translation, pages 138–147, Copenhagen, Denmark. Association for Computational Linguistics.

Chenhui Chu and Rui Wang. 2018. A survey of domain adaptation for neural machine translation. In Proceedings of the 27th International Conference on Computational Linguistics, pages 1304–1319, Santa Fe, New Mexico, USA. Association for Computational Linguistics.

Ahmed El-Kishky, Vishrav Chaudhary, Francisco Guzman, and Philipp Koehn. 2020. Ccaligned: A massive collection of cross-lingual web-document pairs. Preprint, arXiv:1911.06154.

Xavier Garcia, Yamini Bansal, Colin Cherry, George Foster, Maxim Krikun, Fangxiaoyu Feng, Melvin Johnson, and Orhan Firat. 2023. The unreasonable effectiveness of few-shot learning for machine translation. Preprint, arXiv:2302.01398.

Junjie Hu, Mengzhou Xia, Graham Neubig, and Jaime Carbonell. 2019. Domain adaptation of neural machine translation by lexicon induction. In Proceedings of the 57th Annual Meeting of the Association for Computational Linguistics, pages 2989–3001, Florence, Italy. Association for Computational Linguistics.

Dongfu Jiang, Xiang Ren, and Bill Yuchen Lin. 2023. LLM-blender: Ensembling large language models with pairwise ranking and generative fusion. In Proceedings of the 61st Annual Meeting of the Association for Computational Linguistics (Volume 1: Long Papers), pages 14165–14178, Toronto, Canada. Association for Computational Linguistics.

Di Jin, Zhijing Jin, Joey Tianyi Zhou, and Peter Szolovits. 2020. A simple baseline to semi-supervised domain adaptation for machine translation. Preprint, arXiv:2001.08140.

Catherine Kobus, Josep Crego, and Jean Senellart. 2017. Domain control for neural machine translation. Preprint, arXiv:1612.06140.

Sneha Kudugunta, Isaac Caswell, Biao Zhang, Xavier Garcia, Christopher A. Choquette-Choo, Katherine Lee, Derrick Xin, Aditya Kusupati, Romi Stella, Ankur Bapna, and Orhan Firat. 2023. Madlad-400: A multilingual and document-level large audited dataset. Preprint, arXiv:2309.04662.

Lihong Li, Wei Chu, John Langford, and Robert E. Schapire. 2010. A contextual-bandit approach to personalized news article recommendation. In Proceedings of the 19th International Conference on World Wide Web, WWW '10, page 661–670, New York, NY, USA. Association for Computing Machinery.

Pierre Lison and Jörg Tiedemann. 2016. OpenSubtitles2016: Extracting large parallel corpora from movie and TV subtitles. In Proceedings of the Tenth International Conference on Language Resources and Evaluation (LREC'16), pages 923–929, Portorož, Slovenia. European Language Resources Association (ELRA).

Yixin Liu and Pengfei Liu. 2021. SimCLS: A simple framework for contrastive learning of abstractive summarization. In Proceedings of the 59th Annual Meeting of the Association for Computational Linguistics and the 11th International Joint Conference on Natural Language Processing (Volume 2: Short Papers), pages 1065–1072, Online. Association for Computational Linguistics.

Zihan Liu, Genta Indra Winata, and Pascale Fung. 2021. Continual mixed-language pre-training for extremely low-resource neural machine translation. In Findings of the Association for Computational Linguistics: ACL-IJCNLP 2021, pages 2706–2718, Online. Association for Computational Linguistics.

Tyler Lu, David Pal, and Martin Pal. 2010. Contextual multi-armed bandits. In Proceedings of the Thirteenth International Conference on Artificial Intelligence and Statistics, volume 9 of Proceedings of Machine Learning Research, pages 485–492, Chia Laguna Resort, Sardinia, Italy. PMLR.

Sreyashi Nag, Mihir Kale, Varun Lakshminarasimhan, and Swapnil Singhavi. 2020. Incorporating bilingual dictionaries for low resource semi-supervised neural machine translation. Preprint, arXiv:2004.02071.

Khanh Nguyen, Hal Daumé III, and Jordan Boyd-Graber. 2017. Reinforcement learning for bandit neural machine translation with simulated human feedback. Preprint, arXiv:1707.07402.

Aleksander Obuchowski, Barbara Klaudel, Piotr Frąckowski, Sebastian Krajna, Wasyl Badyra, Michał Czubenko, and Zdzisław Kowalczuk. 2024. Target-free domain adaptation through cross-adaptation (student abstract). Proceedings of the AAAI Conference on Artificial Intelligence, 38(21):23602–23603.

Jianhui Pang, Fanghua Ye, Longyue Wang, Dian Yu, Derek F. Wong, Shuming Shi, and Zhaopeng Tu. 2024. Salute the classic: Revisiting challenges of machine translation in the age of large language models. Preprint, arXiv:2401.08350.

Kishore Papineni, Salim Roukos, Todd Ward, and Wei-Jing Zhu. 2002. Bleu: a method for automatic evaluation of machine translation. In Proceedings of the 40th Annual Meeting on Association for Computational Linguistics, ACL '02, page 311–318, USA. Association for Computational Linguistics.

Wei Peng, Chongxuan Huang, Tianhao Li, Yun Chen, and Qun Liu. 2020. Dictionary-based data augmentation for cross-domain neural machine translation. Preprint, arXiv:2004.02577.

MinhQuang Pham, Josep Crego, François Yvon, and Jean Senellart. 2019. Generic and specialized word embeddings for multi-domain machine translation. In Proceedings of the 16th International Conference on Spoken Language Translation, Hong Kong. Association for Computational Linguistics.

Alberto Poncelas, Gideon Maillette de Buy Wenniger, and Andy Way. 2019. Adaptation of machine translation models with back-translated data using transductive data selection methods. Preprint, arXiv:1906.07808.

Matt Post. 2018. A call for clarity in reporting BLEU scores. In Proceedings of the Third Conference on Machine Translation: Research Papers, pages 186–191, Brussels, Belgium. Association for Computational Linguistics.

Kritarth Prasad, Mohammadi Zaki, Pratik Singh, and Pankaj Wasnik. 2025. Faster machine translation ensembling with reinforcement learning and competitive correction. Preprint, arXiv:2501.15219.

Surangika Ranathunga, En-Shiun Annie Lee, Marjana Prifti Skenduli, Ravi Shekhar, Mehreen Alam, and Rishemjit Kaur. 2023. Neural machine translation for low-resource languages: A survey. ACM Comput. Surv., 55(11).

Mathieu Ravaut, Shafiq Joty, and Nancy F. Chen. 2023. Summareranker: A multi-task mixture-of-experts reranking framework for abstractive summarization. Preprint, arXiv:2203.06569.

Ricardo et al. Rei. 2022. CometKiwi: IST-unbabel 2022 submission for the quality estimation shared task. In Proceedings of the Seventh Conference on Machine Translation (WMT), pages 634–645, Abu Dhabi, United Arab Emirates (Hybrid). Association for Computational Linguistics.

Julian Salazar, Davis Liang, Toan Q. Nguyen, and Katrin Kirchhoff. 2020. Masked language model scoring. In Proceedings of the 58th Annual Meeting of the Association for Computational Linguistics, pages 2699–2712, Online. Association for Computational Linguistics.

Danielle Saunders. 2022a. Domain adaptation and multi-domain adaptation for neural machine translation: A survey. Preprint, arXiv:2104.06951.

Danielle Saunders. 2022b. Domain adaptation and multi-domain adaptation for neural machine translation: A survey. Preprint, arXiv:2104.06951.

Aditya Siddhant, Ankur Bapna, Orhan Firat, Yuan Cao, Mia Xu Chen, Isaac Caswell, and Xavier Garcia. 2022. Towards the next 1000 languages in multilingual machine translation: Exploring the synergy between supervised and self-supervised learning. Preprint, arXiv:2201.03110.

Nícollas Silva, Heitor Werneck, Thiago Silva, Adriano C.M. Pereira, and Leonardo Rocha. 2022. Multi-armed bandits in recommendation systems: A survey of the state-of-the-art and future directions. Expert Systems with Applications, 197:116669.

Emmanouil Stergiadis, Satendra Kumar, Fedor Kovalev, and Pavel Levin. 2021. Multi-domain adaptation in neural machine translation through multidimensional tagging. In Proceedings of Machine Translation Summit XVIII: Users and Providers Track, pages 396–420, Virtual. Association for Machine Translation in the Americas.

NLLB Team. 2022. No language left behind: Scaling human-centered machine translation. Preprint, arXiv:2207.04672.

Aaron Grattafiori et al. 2024a. The llama 3 herd of models. Preprint, arXiv:2407.21783.

Gemma Team et al. 2024b. Gemma 2: Improving open language models at a practical size. Preprint, arXiv:2408.00118.

Brian Thompson, Jeremy Gwinnup, Huda Khayrallah, Kevin Duh, and Philipp Koehn. 2019. Overcoming catastrophic forgetting during domain adaptation of neural machine translation. In Proceedings of the 2019 Conference of the North American Chapter of the Association for Computational Linguistics: Human Language Technologies, Volume 1 (Long and Short Papers), pages 2062–2068, Minneapolis, Minnesota. Association for Computational Linguistics.

William R Thompson. 1933. On the likelihood that one unknown probability exceeds another in view of the evidence of two samples. Biometrika, 25(3-4):285–294.

Vaibhav Vaibhav, Sumeet Singh, Craig Stewart, and Graham Neubig. 2019. Improving robustness of machine translation with synthetic noise. In Proceedings of the 2019 Conference of the North American Chapter of the Association for Computational Linguistics: Human Language Technologies, Volume 1 (Long and Short Papers), pages 1916–1920, Minneapolis, Minnesota. Association for Computational Linguistics.

Pan Xu, Zheng Wen, Handong Zhao, and Quanquan Gu. 2020. Neural contextual bandits with deep representation and shallow exploration. CoRR, abs/2012.01780.

Hongxiao Zhang, Hui Huang, Jiale Gao, Yufeng Chen, Jinan Xu, and Jian Liu. 2022. Iterative constrained back-translation for unsupervised domain adaptation of machine translation. In Proceedings of the 29th International Conference on Computational Linguistics, pages 5054–5065, Gyeongju, Republic of Korea. International Committee on Computational Linguistics.

Li Zhou. 2016. A survey on contextual multi-armed bandits. Preprint, arXiv:1508.03326.

Ahmet Üstün, Viraat Aryabumi, Zheng-Xin Yong, Wei-Yin Ko, Daniel D'souza, Gbemileke Onilude, Neel Bhandari, Shivalika Singh, Hui-Lee Ooi, Amr Kayid, Freddie Vargus, Phil Blunsom, Shayne Longpre, Niklas Muennighoff, Marzieh Fadaee, Julia Kreutzer, and Sara Hooker. 2024. Aya model: An instruction finetuned open-access multilingual language model. Preprint, arXiv:2402.07827.
