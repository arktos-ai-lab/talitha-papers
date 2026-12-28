> Machine translation (sw) of "Finding topic boundaries in literary text" by Nuette Heyns, Menno van Zaanen, https://upjournals.up.ac.za/index.php/dhasa/article/view/3863, licensed Creative Commons Attribution-ShareAlike 4.0 International (https://creativecommons.org/licenses/by-sa/4.0/). Translation by Ernst van Gassen (Arktos AI Lab), made with open models (fix-qwen3.6-27b, glossary, madlad-7b, opus-mt, qwen3.6-27b); checked against the original by automated review, and sentences with errors were replaced by another open-model translation; not reviewed by a human; changes were made.

## Kupata mipaka ya mada katika maandishi ya fasihi

Nuette Heyns, Menno van Zaanen

**Taasisi**  
Heyns, Nuette  
North-West University, South Africa  
  
van Zaanen, Menno  
South African Centre for Digital Language Resources, South Africa  


## Muhtasari

Wakati wa kufanya uchambuzi wa kusoma mbali wa kiasi kikubwa cha maandishi ya fasihi, tungependa kuweza kutambua kiotomatiki muundo wa kiwango cha juu au mistari ya hadithi ya maandishi haya. Mistari ya hadithi si ya mstari mmoja mnyoofu daima, bali ina mabadiliko, kama vile kumbukumbu au mabadiliko ya mandhari. Huku tukifanya kazi kuelekea lengo letu la kutambua mistari ya hadithi katika maandishi, kwanza tunaanza kwa kutambua mabadiliko ya mada. Tunapendekeza mfumo unaolenga kutambua mpaka unaoelezea mabadiliko ya mada katika maandishi. Kwanza, tunagawanya maandishi katika vipande vifupi. Kisha, mada hugawiwa kwa kila moja ya vipande hivyo kwa kutumia LDA, njia ya uundaji wa mada. Kutokana na mpangilio huu wa mada za LDA, mipaka ya uwezekano wa mpito kati ya vipande imetambuliwa. Mabadiliko yanayowezekana hutokea kati ya vipande vilivyo na makutano madogo zaidi ya mada za LDA zinazotokea pande zote mbili za mabadiliko yanayowezekana. Ikiwa kuna mabadiliko mengi ya uwezekano yanayopatikana, mfumo huchagua moja kwa bahati. Ili kutathmini mfumo huu, tunautumia kwenye muunganisho wa maandishi mawili ili mpaka halisi ujulikane. Tunatoa matokeo ya mfumo huu kuhusu msingi wa nasibu na mfumo wa orakulu ambao daima unachagua mabadiliko bora zaidi wakati kuna zaidi ya mabadiliko moja yanayowezekana. Mfumo unashinda msingi wa kulinganisha kila mara. Kazi ya baadaye italenga kupanua mfumo huu ili kuruhusu utambuzi wa mabadiliko mengi.

## Maneno Muhimu

uundaji wa modeli za mada, LDA, utambuzi wa mipaka

## 1 Utangulizi

Kwa upatikanaji wa kiasi kikubwa cha maandishi, uchambuzi wa kina wa fasihi wa maandishi yote kwa kutumia mbinu za kusoma kwa makini kwa mikono ni vigumu kufikiwa. Mbinu za kusoma mbali (Moretti 2013) ambazo zinategemea uchambuzi wa moja kwa moja wa maandishi zinapaswa kuchukuliwa badala yake. Wazo la kusoma kwa mbali ni kwamba kompyuta inaweza kufanya uchambuzi mkubwa na usioegemea upande wa maandishi, kinyume na uchambuzi wa mikono unaotumia muda mwingi na unaotegemea maoni ya mtu binafsi. (Hata hivyo, kwa ujumla inadhaniwa kwamba mbinu za kusoma kwa makini zinaweza kutoa uchambuzi wa kina zaidi ikilinganishwa na mbinu za kusoma kutoka mbali.)

Aina moja ya uchambuzi wa fasihi inashughulikia kutambua mistari ya hadithi, ambayo inaweza kupatikana, kwa mfano, katika maandishi ya fasihi. Mtaalamu wa nadharia ya muundo Gérard Genette anatambua ngazi nne muhimu za maandishi ya fasihi; mpangilio, muda, wingi na hali (Genette et al. 1980). Twakazia kiwango cha kwanza, utaratibu, ambapo mfuatano wa matukio huonwa kuhusiana na utaratibu wa masimulizi. Maandiko mengi ya fasihi hayafuati mstari wa hadithi wa mstari mmoja mnyoofu, bali hutumia mbinu za fasihi kama vile matumizi ya mitazamo tofauti, maeneo tofauti, au mabadiliko katika mstari wa wakati (k.m., kumbukumbu za matukio ya nyuma au miruko ya mbele). Hasa, tunavutiwa na mabadiliko yanayotokea katika mistari ya hadithi katika maandishi ya fasihi. Hii inaruhusu viwango vya juu vya kulinganisha, kwa mfano, ya mitindo ya kuandika ya waandishi tofauti au tofauti za muundo katika maandiko kutoka aina tofauti.

Mabadiliko katika mstari wa hadithi yanaweza kuonekana kama mipaka, yakitenganisha maandishi kuwa sehemu za maandishi ambazo zina sifa tofauti. Jinsi sehemu hizi zinavyotofautiana inategemea aina ya mpito, lakini kwa sababu maandishi kabla ya mpito na yale baada yake yatakuwa tofauti katika kipengele fulani (au zaidi), tunaweza kudhani kwamba mabadiliko kama hayo yanaweza kutambuliwa moja kwa moja kulingana na tofauti kati ya sifa za sehemu ya maandishi kabla na baada ya mpito.

Katika makala hii, tunapendekeza mbinu inayolenga kutambua kiotomatiki mpito wa mada katika maandishi. Mbinu hii inadhani kwamba mipito inaweza kutambuliwa kwa kuzingatia mabadiliko yanayoweza kuelezewa na mada (kama zimetambuliwa kwa kutumia mfano wa mada wa Latent Dirichlet Allocation, au LDA (Blei et al. 2003a)). Hasa, tunagawanya maandishi katika vipande vidogo na kutumia LDA kwenye vipande hivyo ili kubaini mada zake. Kisha mbinu hii inachambua mfuatano wa mada za LDA ili kutambua mipito inayowezekana kati ya vipande. Mabadiliko haya yanayowezekana hutokea katika nafasi zote ambapo makutano ya seti za mada za LDA zinazotokea kabla na mada za LDA zinazotokea baada ya mabadiliko yanayowezekana ni ndogo zaidi. Kwa maneno mengine, mfumo unatafuta mipaka iliyo kiasi kwamba mada zinazotokea "kushoto" ya mpaka ni tofauti zaidi na mada zinazotokea "kulia" ya mpaka. Hizi ni nafasi ambapo maandishi kabla na baada ya mpito ni tofauti kwa misingi ya mada LDA.

Ili kutathmini mbinu hiyo, tunajenga maandishi kwa kuunganisha maandishi mawili tofauti, ili nafasi ya mpito halisi iwe inajulikana. Kisha tunatumia mbinu yetu, inayopendekeza mahali pa mpito. Mpito uliopendekezwa kisha unalinganishwa na mpito halisi. Ili kupima jinsi mpito uliopendekezwa unavyolingana na mpito halisi, makosa ya wastani wa mzizi wa mraba (RMSE) yanahesabiwa, yanayochukua umbali kama kipaumbele. Thamani ndogo za RMSE ni bora. Mfumo huu unatathminiwa dhidi ya msingi (ambao hautumii modeli ya LDA) na mfumo wa oracle (ambao daima unachagua mpito bora zaidi, tofauti na mfumo uliopendekezwa ambao hufanya uchaguzi kutoka kwa mipito yote inayowezekana kwa nasibu).

Mfumo wa uundaji wa mada wa LDA una vigezo vinavyoonyesha ni mada ngapi LDA inaweza kupangilia kwa vipande. Kwa kuwa mfumo unategemea tofauti kati ya mada pande zote mbili za mpito unaowezekana, tunaweza kutarajia kuwa idadi ya mada za LDA itakuwa na athari kwenye utendaji wa mfumo wa kutambua mpito. Kwa kweli, ili kutumia mfumo huo kwa vipande vya maandishi, tunahitaji kufafanua idadi ya mada za LDA mapema, kwa hivyo ni muhimu kujua zaidi kuhusu athari ya idadi ya mada za LDA kwenye utendaji wa mfumo ili kufanya uchaguzi wenye ufahamu wakati wa kutumia mfumo huo kwenye maandishi mapya.

Katika makala hii tutazingatia maswali yafuatayo ya utafiti.

1. Je, mfumo unaotambua mpito katika maandishi kulingana na mada za LDA za vipande vya maandishi unaweza kushinda msingi wa nasibu?

2. Ni athari gani ya uteuzi wa nasibu wa mipaka inayowezekana kwenye utendaji wa mfumo uliobuniwa kulingana na LDA?

3. Ni nini athari ya idadi ya mada za LDA juu ya utendaji wa mfumo unaotegemea LDA?

Ili kujibu swali la kwanza, tutatumia mfumo na mstari wa msingi wa nasibu kwenye maandishi yenye mpito unaojulikana na kulinganisha matokeo. Kwa swali la pili, tunalinganisha matokeo ya mfumo dhidi ya mfumo wa orakuli, ambao daima unachagua bora zaidi kati ya mipaka inayowezekana. Pia tunafanya mfumo kazi na thamani kadhaa kwa idadi ya mada za LDA na kutathmini utendaji wao ili kuelewa vizuri zaidi jinsi ya kujibu swali la tatu.

## 2 Usuli

Mfumo uliopendekezwa katika makala hii unategemea sana utendaji wa LDA. Bahati nzuri, tayari kuna utafiti kuhusu utendaji wa LDA katika mazingira tofauti. Hasa, urefu wa hati zilizopewa LDA una athari moja kwa moja kwenye utendaji wa LDA. Tutaangalia utafiti huu kwanza. Kisha tunajadili kwa ufupi njia mbalimbali za kutathmini utendaji wa LDA, hasa kwa kuzingatia vikwazo vya kutathmini LDA moja kwa moja.

Kuhusu utambuzi wa kiotomatiki wa mpito katika maandishi ya fasihi, kwa bahati mbaya, kwa maarifa yetu, hakuna utafiti wa awali mwingi. Aurnhammer et al. (2019) walifanya ulinganisho kati ya mbinu ya kusoma kwa karibu, ambayo ilitegemea machapisho ya Reddit yaliyowekewa ufafanuzi kwa mikono, na mbinu ya kusoma kwa mbali ambayo ilitegemea utambuzi wa mada kwa kutumia LDA. Hapa maandishi yamegawanywa tayari (kwa kuwa yalikuwa machapisho binafsi), lakini kazi hii ilionyesha kuwa kuna uhusiano kati ya maandishi yaliyowekewa ufafanuzi kwa mikono na maandishi ya LDA. Vivyo hivyo, kwa mfano, Huang & Huant (2013) na Zhou et al. (2016) walitengeneza mistari ya hadithi kutoka kwa mkusanyiko wa makala za habari. Gupta et al. (2009) walilenga kuonyesha mistari ya hadithi (kutoka kwa data ya video), lakini walitegemea data iliyo na alama dhaifu.

## 2.1 Urefu wa nyaraka za LDA

Sbalchiero & Eder (2020) walijikita katika mchakato wa utengenezaji wa mifano ya mada unapotumika kwa maandishi marefu. Katika utafiti wao, walichunguza utendaji wa LDA kwenye maandishi ya fasihi kwa kugawanya maandishi kwa kutumia ukubwa sita tofauti wa sampuli (500, 1000, 5000, 10000, 20000, na 50000). Kulingana na hili, waligundua kuwa kuna uhusiano kati ya urefu wa vipande vya maandishi na idadi ya mada. Kwa hisia, kipande cha maandishi kifupi sana na idadi kubwa ya mada zitatoa mada nyingi maalum sana, jambo linalosababisha mfano kufaa zaidi ya inavyohitajika (overfit). Kinyume chake, kipande cha maandishi kikubwa sana pamoja na mada chache sana kitasababisha mada pana na za jumla zinazosababisha mfano kufaa chini ya inavyohitajika (underfit). Sbalchiero & Eder (2020) wanasema kuwa kwa korasi iliyopo, idadi bora ya mada inawiana kinyume na urefu wa vipande vya maandishi. Kwa hiyo, kadiri kipande cha maandishi kinavyokuwa kikubwa, ndivyo idadi bora ya mada inavyopungua. Hata hivyo, wanaeleza pia kuwa hali za kipekee ambapo kuna mada nyingi sana pamoja na kipande cha sampuli kifupi sana husababisha ufaafu kupita kiasi (overfit) wa mfano na mada chache sana pamoja na kipande cha maandishi kikubwa sana husababisha ufaafu wa kiwango cha chini (underfit) wa mfano. Kutoka kwa taarifa hii, tunaweza kutoa hitimisho kwamba idadi bora ya mada kwa ukubwa wa kipande cha maandishi inapaswa kuwa katika usawa. Sbalchiero & Eder (2020) wanahitimisha kuwa idadi bora ya mada kwa ukubwa tofauti wa sampuli inapaswa kutathminiwa kwa kutumia, kwa mfano, njia ya kiwiko iliyopendekezwa na Kodinariya & Makwana (2013).

Kulingana na Sbalchiero & Eder (2020), utafiti uliopita tayari umethibitisha kuwa LDA inafanya kazi vizuri inapotumika kwenye maandishi mafupi, lakini kuna ukosefu wa ushahidi wa kimajaribio kuonyesha kuwa LDA pia inafanya kazi vizuri kwenye maandishi marefu. Syed & Spruit (2017) wanasema kuwa maandishi marefu huathiriwa kidogo na kelele katika usambazaji wa mada-neno, na kusababisha mada zinazoeleweka zaidi. Hata hivyo, utafiti mdogo umefanyika juu ya mada hii.

Jockers & Mimno (2013) wanaashiria kuwa ukubwa bora wa maandishi ya sampuli unapaswa kuwa mkubwa vya kutosha kuwezesha kipimo sahihi cha matukio ya pamoja ya maneno, lakini mdogo vya kutosha ili iwezekane kudhani kuwa ina idadi ndogo ya mada. Waligundua kuwa kutumia LDA kwenye maandishi kamili kwa kawaida husababisha mada zisizo wazi. Hata hivyo, kugawanya maandishi kuwa sampuli za takriban maneno 1000, vikivunjwa kwenye mpaka wa sentensi unaokaribia, husababisha mada zinazoeleweka zaidi. Utafiti kama Syed & Spruit (2017), Blei et al. (2003b) na wengine wanapendekeza kutumia ikisiri kama ukubwa unaofaa wa maandishi ya sampuli.

## 2.2 Tathmini ya LDA

Mifano ya LDA inaweza kutathminiwa kwa kutumia mbinu za nje au za ndani. Mbinu za utathmini wa nje hupima utendaji wa mifano ya LDA kwenye kazi ya pili, kama vile uainishaji wa hati au utafutaji wa habari (Wallach et al. 2009). Mbinu za ndani ni pamoja na vipimo ambavyo husaidia kutofautisha kati ya mada ambazo zinaweza kutafsiriwa kisemantiki na mada ambazo ni matokeo ya utabiri wa takwimu. Kwa kawaida, mbinu ya ndani inategemea makadirio ya uwezekano wa seti ya data isiyoonekana iliyohifadhiwa, ikizingatiwa modeli iliyofunzwa (Wallach et al. 2009). Mbinu maarufu za ndani ni vipimo vya log-likelihood na perplexity, pamoja na mshikamano wa mada.

Mbinu ya uwezekano wa logi hupima ni jinsi gani mtindo wa LDA unafaa kwa data. Uwezekano wa seti ya data iliyohifadhiwa, ambayo haikutumika wakati wa mafunzo, unaweza kukadiriwa kwa njia kadhaa, kama vile mbinu za uchukuaji sampuli kwa umuhimu, wastani wa harmoniki, annealed importance sampling, makadirio ya mtindo wa Chib, au algoriti ya tathmini kutoka kushoto kwenda kulia (Wallach et al. 2009). Perplexity pia inaweza kutumika kupima ubora wa modeli ya LDA. Perplexity inaelezea jinsi modeli ya LDA inavyotabiri mada kwa sampuli kwa kuhesabu log-likelihood iliyosawazishwa ya seti ya majaribio iliyohifadhiwa. Modeli itachukuliwa kuwa nzuri ikiwa ina log-likelihood ya juu na, kwa hiyo, alama ya perplexity ya chini. Chang et al. (2009), hata hivyo, wameonyesha kwamba alama za uwezekano wa log na perplexity zina uhusiano mdogo na hukumu ya binadamu na wakati mwingine hata zina uhusiano mdogo wa kinyume.

Njia nyingine inashughulikia maneno ya juu yaliyopatikana katika mada. Kwa kila neno, uwakilishi wa vector unaweza kuundwa kulingana na matukio katika kiasi kikubwa cha maandishi. Kulingana na vekta hizi, mada za LDA zinaweza kutathminiwa kwa kupima umbali wa kosini kati ya maneno yanayoelezea mada. Ikiwa maneno kutoka kwenye mada moja yako karibu zaidi, ufanano unachukuliwa kuwa wa juu. Wazo la msingi nyuma ya mshikamano wa mada ni dhana ya usambazaji wa isimu. Dhana ya usambazaji inasema kuwa maneno yenye maana sawa huwa yakitokea katika mazingira yanayofanana (Harris 1954).

Kumbuka kwamba, kwa hali bora, upangaji wa mada uliofanywa na binadamu unapaswa kupatikana, ili kulinganisha alama za mshikamano wa mada ya LDA na upangaji wa mada uliofanywa na binadamu. Kwa bahati mbaya, katika kesi nyingi mada zilizotambuliwa na binadamu hazipatikani na watafiti wanategemea alama ya mshikamano iliyokokotolewa kiotomatiki pekee.

## 3 Mbinu

## 3.1 Mifumo

Mfumo wa kutambua mpito ambao tunapendekeza katika makala hii una hatua nne. Kwanza, inachukua maandishi ya ingizo T na kugawanya maandishi hayo katika vipande n: S = 〈s1, . . . , s<sub>n</sub>〉, ambapo T = s1⊕s2⊕· · ·⊕s<sub>n</sub> na ⊕ kiashiria cha muunganisho. Pili, mfuatano huu wa vipande (S) unatolewa kwa mfumo wa LDA, ambao kwa msingi unatoa uhusishaji wa LDA, ambao unasababisha mfuatano wa mada za LDA: LDA(S) = 〈LDA(s1), LDA(s<sub>2</sub>), . . . , LDA(s<sub>n</sub>)〉. Tatu, mabadiliko yanayowezekana hutambuliwa. Kila nafasi kati ya vipande viwili, (s<sub>x</sub>, s<sub>x+1</sub>) katika mfuatano (na x = 1. . . n −1) huchukuliwa. Kwa kila moja ya nafasi hizi, ukubwa wa makutano ya seti ya mada za LDA kabla ya nafasi hii na seti ya mada za LDA baada ya nafasi hiyo hukokotolewa. Thamani ya chini zaidi ya makutano yote haya inaonyesha mpito bora unaowezekana na huenda kukawa na nafasi kadhaa ambazo zina ukubwa sawa wa makutano ya chini: arg min n x=1 | ⋃x i=1 LDA(si) ∩ ⋃n j=x+1 LDA(s<sub>j</sub>)|. Hatimaye, mfumo huchagua moja ya mabadiliko ya uwezekano.

Ikiwa kuna mpito mwingi unaowezekana, inachagua mmoja kwa nasibu.

Mfumo wa utambuzi wa mpito unalinganishwa na mifumo miwili mingine: mfumo wa msingi na mfumo wa orakuli. Mfumo wa msingi hautumii habari yoyote ya LDA, lakini huchagua mabadiliko kwa bahati nasibu kutoka kwa nafasi zote zinazowezekana kati ya vipande. Mfumo huu hutumika kama kikomo cha chini. Kinyume chake, mfumo wa orakuli unafuata mfumo wa kawaida wa utambuzi wa mpito kwa tofauti moja: wakati mipito mingi inayowezekana inatambuliwa, mfumo huu unachagua bora kati ya mipito hiyo inayowezekana. Yaani, hiyo hutumia habari kuhusu mahali badiliko halisi liwezapo kupatikana. Njia hii hutumika kama kikomo cha juu.

## 3.2 Data

Ili kutathmini kwa usahihi utendaji wa mfumo, tunahitaji kutumia mfumo huo kwenye maandishi ambapo mpito unajulikana. Kwa ajili ya hili, tunatengeneza maandishi kwa kuunganisha maandishi mawili ya chanzo ambayo tunajua yanazungumzia mada tofauti. Hapa, tulitumia vitabu viwili kama maandiko ya chanzo: Utilitarianism (Mill 1861) na Hide and Seek (Collins 1861). Usindikaji wa awali rahisi unatumika kwenye maandishi haya: maneno ya kawaida sana (stopwords) yanatolewa kwa kutumia NLTK[1], kwani maneno haya hutokea mara nyingi sana kiasi kwamba hayasaidii katika kutambua mada za LDA za vipande (lakini yana athari kwenye ukubwa wa vipande hivyo). Zaidi ya hayo, maandishi hubadilishwa kwa herufi ndogo, kufanyiwa ulemishaji, na alama ya uakifishaji inatolewa kwa kutumia spaCy[2].

Kutoka kwa vitabu hivi viwili, tulichagua vipande 25 vya kwanza vya maneno 500 kila moja, na kusababisha orodha ya vipande 50 kwa jumla na mpito uliojulikana baada ya vipande 25. Jedwali 1 linaonyesha sampuli kutoka maandiko yote mawili ya chanzo.

## 3.3 Mipangilio ya majaribio

Kama ilivyotajwa hapo awali, mfumo wa kutambua mpito unategemea LDA kutambua mada kwa kila moja ya vipande. LDA ina kipengele kinachoweka idadi ya mada ambazo LDA inaruhusiwa kugawa kwa vipande. Kwa kuwa hii ni kipengele kilichowekwa kwa mikono, tunaweza kubadilisha kipengele hiki katika majaribio. Katika majaribio yaliyoelezwa katika makala hii, tulibadilisha idadi ya mada za LDA kutoka mbili hadi 30 kwa hatua za mbili. Kwa kila moja ya idadi ya mada za LDA, mfumo unafanywa mara 100 (kwa sababu LDA inaweza kusababisha matokeo tofauti kidogo kutokana na kipengele cha nasibu.) Tunatoa matokeo ya wastani wa kati, wastani, na mkengeuko wa kawaida kwa kila moja ya mipangilio hii.

Jedwali 1: Sampuli kutoka kila moja ya maandiko mawili ya chanzo.

p05-01.png

## 3.4 Tathmini

Ili kupima jinsi mifumo tofauti inavyofanya kazi, tunahitaji kuamua kipimo cha tathmini. Tunavutiwa kupata mpito ambao uko karibu iwezekanavyo na mpito halisi (mpito halisi unajulikana kwa sababu kwa msingi tumetengeneza maandishi kwa kuunganisha maandishi mawili tofauti). Kwa maneno mengine, tungependa kuwa na kipimo cha tathmini kinachochukua kwa makini umbali kati ya mpito uliopendekezwa na mpito halisi. Kwa ajili hii, tunatumia mzizi wa wastani wa makosa yaliyoinuliwa mraba, ambayo yamefafanuliwa kama ifuatavyo:

p05-02.png

ambapo n ni idadi ya mizunguko, p ni nafasi ya nafasi ya mpito uliopendekezwa (ambayo inaweza kutoka moja hadi 49) katika mzunguko i (ambao unaanzia moja hadi 100, kwa kuwa tunaendesha mfumo mara 100 kutokana na kipengele cha nasibu cha LDA na uchaguzi wa nasibu katika hali ya mipito mingi inayowezekana) na r ni nafasi ya mpito halisi (katika nafasi ya 25). Pakiti ya Python ya scikit-learn[3] ilitumika kuhesabu RMSE.

Kumbuka kwamba njia hii haitathmini moja kwa moja utendaji wa LDA, bali badala yake inakagua jinsi mfumo mzima unavyotambua mipaka. Kwa maneno mengine, tunafanya tathmini ya nje.

## 4 Matokeo

Ili kuchunguza utendaji wa mfumo wa kutambua mpito, tunatoa matokeo ya RMSE ya mfumo pamoja na msingi wa nasibu na mfumo wa oracle katika Jedwali 2. Jedwali hili pia linaonyesha taarifa hii kwa kila moja ya mipangilio ya idadi ya mada za LDA.

Kutokana na matokeo haya tunaona kwamba RMSE ya msingi ni karibu 15. Kumbuka kuwa msingi daima unachagua nafasi ya nasibu kwa mpito, ambayo inaweza kutoka moja hadi 49, na mpito halisi ukiwa kwenye nafasi ya 25.

Mfumo wetu unafanya kazi kwa usahihi kamili na mada mbili za LDA kama inavyoonekana kwa RMSE ya 0.0 na mkengeuko wa kawaida wa 0.0 (kumbuka, thamani ndogo za RMSE ni bora zaidi kwa sababu zinahusiana na umbali wa nafasi ya mpito uliopendekezwa ikilinganishwa na nafasi ya mpito halisi). Katika kila mzunguko, nafasi sahihi kabisa ya mpito inatambuliwa. Kwa ufanisi, LDA inatambua kuwa kuna mada kuu mbili zinazoweza kutambuliwa katika maandishi kamili na hizi zinalingana na maandishi awali mawili yaliyochanganywa.

Jedwali 2: Matokeo ya RMSE ya kila mfumo kwa masafa ya mada za LDA. Tafadhali kumbuka kuwa msingi hautegemei LDA na hivyo hakuna idadi ya mada za LDA iliyotolewa.

p06-01.png

Utendaji wa mfumo wetu unapungua polepole wakati mada zaidi za LDA zinapatikana. Wakati mada nne za LDA zinapatikana, utendaji bado ni mzuri sana na RMSE ya 0.957, lakini mkengeuko wa kawaida tayari ni 2.941, ambayo inaashiria kuwa ikiwa mpito usio sahihi utagunduliwa unaweza kuwa mbali sana na nafasi halisi.

Kuongeza idadi ya mada za LDA kwa ujumla hupunguza utendaji. Kwa jumla, RMSE ya wastani inakuwa kubwa zaidi, ikionyesha kwamba mara nyingi nafasi zisizo sahihi kwa ajili ya mabadiliko zinapendekezwa. Mkengeuko wa kawaida pia huwa mkubwa kwa kiasi, ambayo tena inaonyesha msambazo wa mabadiliko yanayopendekezwa. Kumbuka kuwa wastani wa kati pia huwa mkubwa, jambo ambalo linasisitiza msambazo mkubwa. Maendeleo madogo ya mfumo kwenye mada 22 za LDA huenda yamesababishwa na mambo ya nasibu ya LDA na uteuzi wa mpito sahihi. Mkengeuko wa kawaida ni mkubwa kwa kiasi, kwa hivyo ni vigumu kuwa ni ubora halisi.

Ikiwa sasa tutazingatia utendaji wa mfumo wa oracle, tunaona kwamba mfumo wa oracle, kama mfumo wetu, unafanya vizuri na idadi ndogo ya mada zinazopatikana za LDA. Ukweli kwamba mfumo wetu tayari ulifanya kazi kwa usahihi kabisa na mada mbili za LDA inamaanisha kwamba mfumo wa orakuli hauwezi kuboreshwa zaidi kwani mfumo wetu tayari daima unachagua nafasi bora ya mpito. Hata hivyo, na mada nne zinazopatikana za LDA, wakati mwingine mfumo wa oracle husababisha mizunguko ambayo haina mpito sahihi. Hapa tunaweza kuona athari ya kigezo cha nasibu cha LDA kwani mfumo wa oracle daima unachagua nafasi bora ya mpito. Mabadiliko yasiyo sahihi pia hupatikana, ambayo husababisha alama ya chini kwa mfumo wetu na mada nne za LDA. Utendaji wa mfumo wa orakuli pia unapungua na idadi kubwa ya mada za LDA, ambayo inamaanisha kwamba mpito sahihi hauwezi kupatikana katika yoyote ya mipito iliyopendekezwa kulingana na mfuatano wa mada za LDA. Hata hivyo, wastani wa kati unabaki kuwa 0, ikionyesha kwamba mara nyingi mpito sahihi unapendekezwa. Kuna mizunguko ambapo kigezo cha nasibu cha LDA husababisha seti za mipito inayowezekana ambapo mpito sahihi haupendekezwi. Kwa maneno mengine, utendaji wa chini wa mfumo wa oracle na idadi kubwa ya mada za LDA ni matokeo ya kigezo cha nasibu katika mfumo wa LDA, wakati tofauti kati ya mfumo wa oracle na mfumo wetu inaweza kuhusishwa na uchaguzi wa nasibu wa mipito wakati mipito mingi inayowezekana inatambuliwa.

Ili kuunga mkono wazo la kwamba idadi ya mabadiliko yanayoweza kutokea inaongezeka kwa hesabu ya mada za LDA, twaweza kutazama uhusiano uliopo kati ya idadi ya mada za LDA na idadi ya mipaka iwezayo kutokea. Kukokotoa uwiano wa Pearson (product-moment) kunatoa matokeo ya uhusiano wa wastani, muhimu kitakwimu (p < .0001) kati ya idadi ya mada za LDA na idadi ya mipaka inayowezekana, na r = .698 (r > .70 inachukuliwa kuwa uhusiano imara). Picha ya 1 inaonyesha uhusiano uliopo kati ya idadi ya mada na idadi ya mipaka inayowezekana ambayo mfumo huo watambulisha. Mhimili wa x wa grafu unaonyesha idadi ya mada za LDA na mhimili wa y idadi ya mpito unaowezekana uliotambuliwa na mfumo. Kumbuka kwamba uwazi wa pointi katika grafu unaonyesha masafa ambayo hali hiyo hutokea, na pointi zenye rangi nzito zaidi (nyeusi) zikiwa na masafa ya juu. Tunaona kwamba wakati wa kuongeza idadi ya mada za LDA kweli inaongeza idadi ya nafasi zinazowezekana kwa mabadiliko. Hii inasababisha hali ambapo mfumo wetu wa kutambua mpito una wakati mgumu zaidi kwa sababu kuna mipito mingi zaidi inayowezekana ya kuchagua. Mstari unahesabiwa kwa kutumia urejeshi wa polinomi ya ndani na eneo lililofunikwa linaonyesha kipindi cha uhakika cha asilimia 95.

## 5 Mjadala

Mwishowe, tunavutiwa na mabadiliko yanayotokea katika mistari ya hadithi katika maandishi ya fasihi. Hata hivyo, kutokana na asili ya mistari ya hadithi, kazi hii ni vigumu kufikia. Tatizo lenye mipaka finyu zaidi ni hilo la kutambua mabadiliko katika mada za maandishi ya fasihi. Haipaswi kuwa na bishano juu ya mahali mabadiliko ya mada yanapotokea katika maandishi, kwa hiyo algorithm inaweza kutathminiwa kwa kulinganishwa na jibu lililo wazi. Tunapendekeza kujenga juu ya algoriti hii katika siku zijazo ili pia iweze kutambua mabadiliko ya mistari ya hadithi.

p07-01.png

Picha 1: Uhusiano kati ya idadi ya mada za LDA na idadi ya mipito inayowezekana iliyopendekezwa na mfumo. Pointi zenye rangi nzito zinaonyesha masafa ya juu ya hali hiyo. Mstari unaonyesha urejezo wa polinomiali ya ndani na eneo lililofunikwa karibu na mstari linawakilisha kipindi cha uhakika cha 95%.

Katika makala hii, tulipendekeza mfumo unaolenga kutambua mabadiliko ya mada katika mstari wa hadithi katika maandishi kwa kwanza kugawanya maandishi katika vipande vidogo. Mfuatano huu wa vipande hutumika kama ingizo kwa LDA, ambayo hugawa mada kwa kila moja ya vipande hivyo. Kisha, kulingana na ukubwa wa makutano ya makundi ya LDA ya vipande “kushoto” na “kulia” ya kila moja ya nafasi kati ya vipande, mabadiliko bora yanayowezekana hutambuliwa. Ikiwa mabadiliko mengi yanayowezekana yametambuliwa, moja huchaguliwa kwa nasibu.

Hoja ya kutumia ukubwa wa makutano ya mada za LDA pande zote mbili za mpito unaowezekana ni kwamba mipito itaonyesha mabadiliko ya mada. Mfumo wa sasa unadhani kwamba mada upande mmoja wa mpito hazitatokea upande mwingine wa mpito (au angalau mara chache zaidi). Hii ina maana kwamba mbinu ilivyoelezwa hapa inategemea utendaji wa LDA katika kutoa mada sahihi.

Tumetathmini mfumo huo kwa kutumia vipande kutoka kwenye maandiko mawili. Inawezekana kudhani kuwa itakuwa rahisi zaidi kutambua mpito kati ya maandishi ikiwa mada mbili tu za LDA zitahitajika. Matokeo yanaonyesha kuwa hii ni kweli kweli. Hata hivyo, inawezekana kuwa vipande kutoka kwa maandishi ya chanzo moja tayari vina mada mbili au zaidi. Katika hali hiyo, LDA inaweza kuwa na matatizo ya kugawa mada sahihi kwa vipande. Kimsingi, katika hali hiyo, ufaafu wa kiwango cha chini utatokea. Hii inalingana na dhana iliyoelezwa na Sbalchiero & Eder (2020).

Hata hivyo, ni ya kuvutia kwamba utendaji unapungua idadi ya mada za LDA inapoongezeka. Mfumo huo haukadiri moja kwa moja utendaji wa mfumo wa LDA, unategemea tu makutano ya mada. Kutoka hapa, tunaweza kuhitimisha kwamba kuongeza idadi ya mada za LDA husababisha uundaji wa mada zinazotokea mara nyingi pande zote mbili za mipito inayowezekana, jambo ambalo kwa msingi linaleta kelele wakati wa kujaribu kufanya uamuzi wa mpito bora. Hii tena, inaonyesha kwamba mfumo unafanya ufaafu kupita kiasi kwa data, tena kufuatia matokeo kutoka Sbalchiero & Eder (2020).

Kulingana na matokeo, tunaona kuwa mfumo uliopendekezwa unaweza kutumika kutambua mpito katika maandishi. Mfumo ni thabiti kwa kiasi, hata kama mfumo unajaribu kugawa mada zaidi za LDA kuliko zinavyowakilishwa katika maandishi, mfumo bado una utendaji wa kutosha. Hivi sasa, hata hivyo, vigeu kadhaa bado havijatathminiwa, kama vile athari za maandishi halisi, na urefu wa vipande vya maandishi. Tayari tunajua (tena, kulingana na Sbalchiero & Eder (2020)) kuwa kuna uhusiano kati ya vigeu hivi.

## 6 Hitimisho

Katika makala hii, lengo letu ni kujibu maswali matatu yanayohusiana na utafiti. Swali la kwanza lililenga kwenye utendaji wa mfumo wa kutambua mpito ambao tulieleza katika makala hii. Mfumo huu unagawanya maandishi marefu katika vipande vidogo, ambavyo ni ingizo kwa LDA. Kisha mfumo unajaribu kutambua mabadiliko yanayowezekana kwa kuzingatia ukubwa wa makutano ya mada za LDA pande zote mbili za mpito unaowezekana, ambayo yanaweza kutokea kati ya kila jozi ya vipande. Maeneo yanayoonyesha makutano madogo zaidi huchukuliwa kama mabadiliko yanayowezekana na ikiwa zaidi ya moja itapatikana, mfumo unachagua moja kwa nasibu.

Mfumo huo unashinda msingi wa kulinganisha kila mara, ikionyesha kwamba habari zinazotoka kwa LDA ni yenye faida kweli. Wakati mada zaidi za LDA zinapohitajika, utendaji unashuka, lakini matokeo kamili yalipatikana wakati LDA ilifanywa na mada mbili tu.

Swali la pili lilihusu athari ya uteuzi wa nasibu wa mfumo katika hali ambapo mpito mingi iligunduliwa. Tuliona kuwa mfumo wa orakuli, ambao daima unachagua mpito bora, husababisha matokeo bora kidogo, lakini hata kwa mfumo wa orakuli, utendaji unashuka wakati wa kutumia mada nyingi za LDA. Wakati mwingine mfumo wa orakuli huongoza kwenye matokeo kamili na wakati mwingine hautokezi, ambayo ni uvutano wa mambo yasiyotazamiwa katika mfumo wa LDA.

Swali la tatu lililenga kwenye athari ya idadi ya mada za LDA ambazo mfumo ulitumia. Tunaona kutoka kwa matokeo kwamba kuongeza idadi ya mada za LDA husababisha matokeo ya chini. Hii inamaanisha kwamba kwa idadi kubwa ya mada za LDA, mada za ziada ambazo hazionekani kweli kuelezea mada sahihi hugawiwa kwa vipande vya maandishi. Tunaweza kuhitimisha hii kwa sababu zinathiri utendaji wa mfumo kwa sababu mada nyingi zaidi zinaweza kupatikana pande zote mbili za mpito uwezekano. Kimsingi, hii inasababisha kelele zaidi katika mada za LDA, kutokana na ufaafu kupita kiasi.

## 7 Kazi za Baadaye

Utafiti unaoelezwa katika makala hii unaonyesha matokeo mazuri, lakini pia unazusha maswali yanayopaswa kushughulikiwa katika kazi ya wakati ujao. Hasa, tunatambua maeneo matatu makuu ya kazi ya siku zijazo.

Kwanza, mfumo wa sasa unatambua mpito mmoja tu katika maandishi. Kazi ya siku zijazo itahitaji kuzingatia kupanua mfumo ili kuruhusu utambuzi wa mipito mingi. Njia ileile ya tathmini inaweza kuchukuliwa kwani inawezekana kuunganisha maandishi matatu au zaidi pamoja. Hata hivyo, kipimo cha tathmini kitahitaji kurekebishwa ili kudhibiti mipaka mingi. Hata hivyo, hali hii ni karibu zaidi na hali tunayoweza kuipata katika maandishi halisi. Bado haijabainika wazi jinsi utambuzi wa mipito utahitaji kufanyika. Labda njia ya uwezekano ambayo inaweka uwezekano kwa kila moja ya nafasi kati ya vipande, pamoja na kizingiti, inaweza kufanya kazi. Pia haijabainika jinsi athari ya idadi ya mada za LDA itakavyokuwa.

Pili, majaribio ya sasa yalifanywa tu kwenye vipande kutoka kwa jozi moja ya maandishi. Baadhi ya matokeo maalum tuliyopata (kama vile kushuka kwa utendaji karibu na mada 22) yanaweza kuhusishwa na maandishi hayo. Majaribio kwenye jozi za ziada za maandishi, kwa mfano, zinazohusiana kwa karibu zaidi kimaana, yanaweza kutoa uelewa zaidi kuhusu tabia halisi ya mfumo.

Hatimaye, tunaweza kutaka kuchunguza athari ya urefu wa vipande vinavyotumika wakati wa kugawa mada za LDA. Kutokana na kazi ya awali, tunajua kwamba LDA inahitaji maandishi ya urefu fulani ili kupata uwezekano wa busara wa kujifunza mfano wa mada, lakini vipande vifupi sana (k.m., sentensi) vinatuwezesha kutambua vyema mabadiliko katika maandishi. Kwa njia nyingine, tunaweza kutumia aya kama vipande, ikiwa tutadhani hakuna mpito utakaotokea ndani ya aya.

## Maelezo

[1] https://www.nltk.org/

[2] https://spacy.io/

[3] https://scikit-learn.org

## Marejeo

Aurnhammer, C., Cuppen, I., van de Ven, I. & van Zaanen, M. (2019), 'Manual annotation of unsupervised models: Close and distant reading of politics on reddit.', DHQ: Digital Humanities Quarterly 13(3).

Blei, D. M., Ng, A. Y. & Jordan, M. I. (2003a), 'Latent dirichlet allocation', the Journal of machine Learning research 3,993–1022.

Blei, D. M., Ng, A. Y. & Jordan, M. I. (2003b), 'Latent dirichlet allocation', J. Mach. Learn. Res. 3(null), 993–1022.

Chang, J., Gerrish, S., Wang, C., Boyd-graber, J. & Blei, D. (2009), Reading tea leaves: How humans interpret topic models, in Y. Bengio, D. Schuurmans, J. Lafferty, C. Williams & A. Culotta, eds, 'Advances in Neural Information Processing Systems', Vol. 22, Curran Associates, Inc.

Collins, W. (1861), Hide and Seek, Sampson Low.

Genette, G., Lewin, J. E. & Culler, J. D. (1980), 'Narrative discourse : an essay in method', Comparative Literature 32,413.

Gupta, A., Srinivasan, P., Shi, J. & Davis, L. S. (2009), Understanding videos, constructing plots learning a visually grounded storyline model from annotated videos, in '2009 IEEE Conference on Computer Vision and Pattern Recognition', IEEE, pp. 2012–2019.

Harris, Z. (1954), 'Distributional structure', Word 10(2-3), 146–162.

Huang, L. & Huant, L. (2013), Optimized event storyline generation based on mixture-event-aspect model, in 'Proceedings of the 2013 Conference on Empirical Methods in Natural Language Processing', pp. 726–735.

Jockers, M. L. & Mimno, D. (2013), 'Significant themes in 19th-century literature', Poetics 41,750–769.

Kodinariya, T. & Makwana, P. R. (2013), 'Review on determining number of cluster in k-means clustering', International Journal of Advance Research in Computer Science and Management Studies 1(6), 90–95.

Mill, J. S. (1861), Utilitarianism, Oxford University Press UK.

Moretti, F. (2013), Distant Reading, Verso, London.

Sbalchiero, S. & Eder, M. (2020), 'Topic modeling, long texts and the best number of topics. some problems and solutions', Quality & Quantity 54, 1095–1108.

Syed, S. & Spruit, M. (2017), Full-text or abstract? examining topic coherence scores using latent dirichlet allocation, in '2017 IEEE International Conference on Data Science and Advanced Analytics (DSAA)', pp. 165–174.

Wallach, H. M., Murray, I., Salakhutdinov, R. & Mimno, D. (2009), Evaluation methods for topic models, in 'Proceedings of the 26th Annual International Conference on Machine Learning', ICML '09, Association for Computing Machinery, New York, NY, USA, p. 1105–1112.

Zhou, D., Xu, H., Dai, X.-Y. & He, Y. (2016), Unsupervised storyline extraction from news articles., in 'IJCAI', pp. 3014–3021.
