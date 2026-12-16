> Machine translation (sw) of "Linguistically Informed Evaluation of Multilingual ASR for African Languages" by Fei-Yueh Chen, Lateef Adeleke, C. M. Downey, https://aclanthology.org/2026.africanlp-main.14/, licensed Creative Commons Attribution 4.0 International (https://creativecommons.org/licenses/by/4.0/). Translation by Ernst van Gassen (Arktos AI Lab), made with open models (fix-deepseek-v4-pro, glossary, madlad-7b, opus-mt, qwen3.6-27b); checked against the original by automated review, and sentences with errors were replaced by another open-model translation; not reviewed by a human; changes were made.

## Tathmini ya ASR ya Lugha Nyingi kwa Lugha za Kiafrika

Fei-Yueh Chen, Lateef Adeleke, C. M. Downey

**Taasisi**  
Fei-Yueh Chen*  
Lateef Adeleke*  
C.M. Downey  
Department of Linguistics  
University of Rochester  


## Muhtasari

Kiwango cha makosa ya maneno (Word Error Rate - WER) huonyesha vibaya utendaji wa mifano ya ASR kwa lugha za Kiafrika kwa kuunganisha makosa ya fonolojia, toni, na makosa mengine ya lugha katika kosa moja la kileksika. Kinyume chake, Kiwango cha Makosa ya Vipengele (FER) hivi karibuni kimevutia umakini kama kipimo kinachoweza kutumika ambacho kinaonyesha makosa yenye maana ya lugha katika utendaji wa mifano. Katika makala hii, tunatathmini visimbuzi vitatu vya usemi kwenye lugha mbili za Afrika kwa kukamilisha WER na CER, na FER, na kuongeza upanuzi unaozingatia toni (TER). Twaonyesha kwamba kwa kukokotoa makosa kwenye vipengele vya kifonolojia, FER na TER hufunua mifumo ya makosa yenye umuhimu wa kilugha hata wakati usahihi wa kiwango cha neno unabaki kuwa mdogo. Matokeo yetu yanaonyesha kuwa mifano inafanya vizuri zaidi kwenye vipengele vya kisegmenti, huku toni (hasa za kati na za kushuka) zikibaki kuwa vipengele vigumu zaidi. Matokeo kwenye Yoruba yanaonyesha tofauti kubwa katika vipimo, na WER=0.788, CER=0.305, na FER=0.151. Vilevile kwa Uneme (lugha inayokaribia kutoweka ambayo haikuwepo katika takwimu za kabla ya mafunzo) mfano wenye WER karibu jumla na CER 0.461 unapata FER ya chini ya 0.267. Hii inaonyesha kuwa makosa ya modeli mara nyingi yanatokana na makosa ya sifa za kifonetiki za mtu binafsi, ambayo hufichwa na vipimo vya yote-au-hakuna kama vile WER.

## 1 Utangulizi

Mifano ya hivi karibuni ya ASR ya lugha nyingi, kama vile wav2vec2.0 (Baevski et al., 2020) au toleo la multilingual HuBERT (Boito et al., 2024), zimefanya ASR kwa lugha zenye rasilimali chache kuwa rahisi zaidi. Kiwango cha Makosa ya Maneno (WER) bado ni kiwango cha kawaida cha tathmini ya mfano wa ASR, lakini ingawa ni muhimu, kina vikwazo vinavyojulikana kama vile kutibu kwake makosa yote kama sawa, na kutokuwa na uwezo wake wa kutoa taarifa zenye maana za kiisimu kwa uchambuzi wa makosa. K et al. (2025) wanaozaa hoja kwamba WER haifai kimkakati kama kipimo cha tathmini kwa ujumla kwa ASR ya lugha nyingi, kwani tathmini yake inayotegemea maneno husababisha alama za makosa kubwa ambazo hazielezei ubora halisi wa uandishi au hukumu ya binadamu. Vilevile, utafiti wa hivi karibuni uliolenga Afrika umeonyesha kwamba masuala ya ASR ya Afrika yanaweza kuhusishwa si tu na uhaba wa data, bali pia na vigezo vya kupima utendaji wa mifano. Imam et al. (2025a) wanathibitisha kuwa Kiwango cha Makosa ya Maneno (WER) ndicho kipimo cha tathmini kikuu katika ASR kwa lugha za Afrika licha ya vikwazo vyake katika kunasa makosa ya toni, tofauti za alama za matamshi, na utajiri wa kimofolojia. Hivyo, tathmini kupitia WER inaficha ufahamu kuhusu kama mfumo unashindwa hasa kwa sauti fulani au tofauti ya sehemu. Kazi ya hivi karibuni inapendekeza vigezo vinavyozingatia vitengo vidogo kama vile herufi (CER) (K et al., 2025), fonemi (Mortensen et al., 2016; Imam et al., 2025b), na sifa (FER) (Zhu et al., 2021).

Katika kazi hii, tunapima ASR ya lugha nyingi kwa lugha mbili za Afrika zenye rasilimali chache kwa kuongezea WER na CER, pamoja na FER, ambayo huhesabu makosa juu ya vipengele vya fonolojia vya kila sehemu. Pia tunaongeza toni kwa vector ya kipengele ili kukamata kiwango cha makosa ya toni (TER), ambayo ni muhimu hasa kwa lugha za Afrika, ambapo toni ni vitengo vya lugha vya kulinganisha. Tunafanya majaribio kwenye lugha mbili zinazohusiana kimaumbo - Kiyoruba na Kiuneme - kwa kutumia mHuBERT-25-Hz kutoka TWIST (Hassid et al., 2023) na mHuBERT-147 (Boito et al., 2024) kabla na baada ya uboreshaji wa lugha. Kwa Yoruba, tunatumia seti ya data ya FLORES (Conneau et al., 2022), na kwa Uneme, tunatumia seti mpya ya data iliyoundwa kutoka kwa kazi yetu ya uwanja na jamii ya usemi katika jimbo la Edo, Nigeria. Kwa njia hii, tunaweza kulinganisha utendaji wa mfano kati ya lugha ambayo ilionekana na mfano wa mafunzo ya awali (Yoruba), na moja ambayo haikuwa (Uneme), kabla na baada ya finetuning. Ili kupata alama ya msingi, sisi pia huchanganua muundo wetu wa data ya Kiingereza kutoka FLORES.

Michango yetu inajumuisha: (1) Kutoa msingi wa kwanza wa ASR na tathmini kwa Uneme, lugha ya Edoid iliyo hatarini; (2) Kupanua tathmini ya Kiwango cha Makosa ya Vipengele (FER) ili kujumuisha Kiwango cha Makosa ya Toni (TER) kwa kuongeza vipengele vya toni vya juu ya vipande kwenye vekta ya vipengele vya kifonolojia; (3) Kuonyesha kwa uthabiti kwamba WER inapotosha utendaji wa kiisimu wa mifumo katika lugha za Afrika zenye toni kwa kufyonza ujifunzaji wa kifonolojia kuwa kushindwa kwa msamiati; (4) Kuonyesha kwamba vipengele vya kifonolojia hujifunzwa hata wakati mifumo inapokumbana na changamoto za usahihi wa msamiati kwenye lugha zilizo hatarini ambazo hazikuonekana wakati wa mafunzo ya awali; (5) Kuonyesha kwamba usemi makini, neno kwa neno, unapunguza utendaji wa ASR ikilinganishwa na usemi asilia wakati mifumo inapofunzwa kwenye data ya mazungumzo - ushahidi wa hisia za mabadiliko ya kikoa. Kwa ujumla, tunaonyesha kwamba ushirikiano kati ya wataalamu wa lugha, jamii za lugha, na wataalamu wa NLP unawezesha mifumo tajiri ya tathmini inayoheshimu aina za lugha za Afrika.

## 2 Kazi Zinazohusiana

## 2.1 Vigezo vya Lengo kwa Utambuzi wa Hotuba

Baadhi ya kazi zimeonyesha kwamba kuwakilisha simu na vektor za fonolojia za sehemu ndogo huboresha ASR ya lugha nyingi na hutoa vipimo vya tathmini ambavyo hutoa ufahamu wa kina zaidi wa lugha katika utendaji wa mifano.

Mortensen et al. (2016) hutambulisha PanPhon, chombo ambacho huonyesha ishara za IPA kwa vekta za vipengele vya kutamka. Kwa sababu PanPhon hushughulikia sehemu kama zinazoweza kugawanywa katika vipengele vya kutamka, inaruhusu uundaji wa mifano inayotambua vipengele na tathmini katika maelfu ya sehemu katika nafasi ya fonolojia iliyoshirikiwa. PanPhon inaruhusu hesabu ya umbali wa uhariri unaotegemea sifa, kuruhusu utambuzi wa makosa ya fonolojia katika utendaji wa mifano. Hata hivyo, PanPhon inachukua tu vipengele vya sehemu na haizingatii vipengele vya suprasegmental kama vile toni katika vipengele vyake vya vector.

Zhu et al. (2021) inapanua matumizi ya sifa za kifonolojia kupitia usanifu wao wa JoinAP, unaochanganya upachikaji wa sifa za kifonolojia na mifano ya akustiki ya neva. Wanawakilisha kila sehemu kama vekta ya sifa za kifonolojia zilizoundwa kwa kufuata PanPhon, na kisha kubadilisha hii kuwa upachikaji wa fonimu unaotumika katika tabaka la matokeo ya akustiki la mfano. Wao huonyesha kwamba mbinu ya ASR inayotegemea vipengele huwezesha sauti ambazo ni sawa katika lugha zote kuunganishwa na vipengele vilivyoshirikishwa badala ya kutibiwa kama visivyohusiana, na hivyo kuboresha utendaji wa utambuzi katika ASR ya lugha nyingi.

Kazi hizi zinaonyesha kuwa mawakilishi ya sifa za fonolojia yanafaa kwa kutathmini ASR ya lugha nyingi, na yanaweza kutoa ufahamu wa lugha wakati wa uchambuzi wa makosa. Tunajenga juu ya mawazo haya kwa kupanua vipimo vya utathmini ili kujumuisha FER pamoja na WER na CER kwa lugha za Kiafrika, na kwa sababu utathmini wa sauti ni muhimu kwa lugha nyingi za Kiafrika, kama vile Uneme na Yoruba, ambapo sauti ni tofauti na zimeashiri wazi kwenye virefu, tuliongeza sauti kwenye vekta za sifa.

## 2.2 Visimbuzi vya Usemi

Enkoda za usemi hutumia mitandao ya neva kubadilisha mawimbi ghafi kuwa uwakilishi fiche wa hali ya juu. Mfumo wa wav2vec 2.0 (Baevski et al., 2020) unaunganisha kichotao sifa za CNN na kisimbuzi cha Transformer (Vaswani et al., 2023). Hii imekuwa njia inayotawala katika miaka ya hivi karibuni. Wakati wav2vec 2.0 inatumia ujifunzaji wa kulinganisha, HuBERT (Hsu et al., 2021) inatumia lengo la utabiri kwa kuficha. Mfano huu umefundishwa kutabiri vitengo tofauti vya sauti, ambavyo vinazalishwa kwa kukusanya vipengele vya sauti (k.m., kupitia K-maana).

Kazi ya hivi karibuni imepanua muundo wa HuBERT hadi katika nyanja tofauti. TWIST (Hassid et al., 2023) inapendekeza mkondo wa kazi kwa ajili ya mifano ya lugha-sauti, ikijumuisha visimbuzi vya usemi, vikadiriaji, mifano ya lugha, na visanifu sauti. Wao hutoa mifano kadhaa ya HuBERT iliyofundishwa na data ya ziada ya Kiingereza. mHuBERT-147 (Boito et al., 2024) hupima mfano kwa mazingira ya lugha nyingi, mafunzo katika lugha 147 ili kujifunza mifumo ya jumla ya mazungumzo.

## 3 Data

Data kwa ajili ya kazi hii ni kutoka vyanzo viwili tofauti. Seti ya data ya Kiyoruba inatoka kwenye seti ya data ya lugha nyingi ya FLORES (Conneau et al., 2022), ambayo inajumuisha jozi za sauti na nyaraka za sentensi kwa lugha zaidi ya 100, ikiwa ni pamoja na Kiyoruba. Sehemu ya Kiyoruba ina zaidi ya saa 10 za jozi za sauti na nakala, huku sauti ikiwa imechukuliwa sampuli kwa 16kHz. Ingawa Yoruba si lugha yenye rasilimali nyingi katika maana halisi, ina maelezo bora na seti za data za umma kuliko Uneme, ambayo ni lugha isiyo na utafiti wa kutosha, inayokaribia kutoweka na hakuna seti ya data ya umma ya ASR.

Seti ya data ya Uneme imeundwa hivi karibuni na inatokana kabisa na utafiti wetu wa uwanja wa mwaka 2025 katika jamii ya lugha sehemu ya kaskazini ya jimbo la Edo, Nigeria. Rekodi na nakala zilikusanywa kama sehemu ya mradi mpana wa nyaraka kuhusu lugha ya Uneme, utamaduni, na mila, zilizohifadhiwa katika Maktaba ya Lugha Zinazokaribia Kutoweka (Adeleke, 2025). Seti ya data inajumuisha takriban saa 8 za rekodi na inanasa aina mbalimbali, ikiwemo masimulizi, mahojiano, na uchocheaji. Kuna wasemaji saba (wanaume 4 na wanawake 3) katika sehemu iliyotumika kwa kazi hii.

p03-01.png

Jedwali 1: Idadi ya kauli katika sehemu ndogo za Kiingereza na Kiyoruba za korasi ya usemi ya FLEURS.

Usindikaji wa Data ya Uneme Rekodi ziligawanywa kwa kutumia vikwazo vya kutulia kwa kutumia Audacity (Audacity Team, 2025) na SayMore (SIL International, 2025), na kufanyiwa transkripsi kwa mkono na wanasayansi wa lugha waliofundiwa ambao wana ujuzi wa lugha hiyo kwa kutumia SayMore. Unukuzi wetu huhifadhi tahajia ya lugha kwa kuweka alama za toni kwenye irabu na konsonanti za silabi kwa uwazi.

Katika jaribio la kupima kama mtindo wa usemi unaweza kuathiri utendaji wa mfano, tulikusanya seti ya data ya usemi tofauti na makini kwa Uneme. Katika sehemu hii, msemaji tofauti hurejesha kwa polepole, kwa uwazi, na kwa makusudi matamshi yaliyochaguliwa kutoka kwa rekodi za awali kwa kuyasoma neno kwa neno. Data ya usemi wa makini hutumika kwa ajili ya upimaji pekee, na haijumuishwi katika mafunzo ya mfano au uthibitishaji kwa sababu ni seti ndogo sana ya data. Kwa njia hii, tunapima iwapo utendaji wa mifano utaboresha na matamshi yaliyozalishwa neno kwa neno juu ya msingi wa lugha ya asili.

Hivyo, tuna seti mbili tofauti za data za majaribio: Testnatural ili kuthibitisha kwenye kasi na mtindo wa kawaida wa kuzungumza, na test-careful ili kujaribu kwenye mazungumzo makini. Kwa ujumla, data ya Uneme ina sauti za muda wa saa chache zaidi miongoni mwa zile lugha tatu. Uwakilishi katika Majedwali 1 na 2 ni kwa kiwango cha usemi na si kwa idadi ya saa. Data ya Uneme ina matamshi zaidi kwa sababu tu tunatumia Saymore na Audacity kwa ugawaji wa kiotomatiki kwa mapumziko, tofauti na seti ya data kutoka FLORES, ambayo imegawanywa kwa sentensi.

p03-02.png

Jedwali 2: Idadi ya matamshi katika seti yetu mpya ya data ya Uneme.

## 4 Mbinu

Tunafanya mafunzo na tathmini ya ASR ya lugha moja kwa Uneme, Kiyoruba, na Kiingereza kwa kutumia aina tatu za visimbuzi na aina mbili za vifumbuzi.

## 4.1 Uwakilishi

Kisimbuzi kilichofunzwa awali, kikipewa kundi la mawimbi ya sauti w ∈ ℝ<sup>batch×samples</sup> yenye kiwango cha sampuli kilichowekwa kama vile 16 kHz, hubadilisha mawimbi hayo kuwa uwakilishi wa kiwango cha juu v ∈ ℝ<sup>batch×frames×dim</sup>.

Kifumbuzi kinachoweza kufundishwa, kikipewa ukubwa wa msamiati V wa lugha ya mafunzo, huchora uwakilishi v hadi usambazaji wa msamiati, ambapo matokeo ni q ∈ ℝ<sup>batch×frames×V</sup>. Hasara ya CTC na usimbuaji hutathminiwa baadaye kwa ajili ya kukokotoa hasara na utabiri (Graves et al., 2006), na mfuatano wa mwisho wa matokeo unajumuisha herufi zenye urefu wa mfuatano pungufu au sawa na fremu.

## 4.2 Mfano wa usanifu

Tunachagua mHuBERT-25-Hz (Hassid et al., 2023) kama kisimbuzi cha msingi. Yenyewe inategemea kituo cha ukaguzi cha modeli cha HuBERT-base-95M (Hsu et al., 2021), lakini imefunzwa kwa data ya ziada ya Kiingereza. Zaidi ya hayo, kwa kuwa ina ukubwa wa hatua kubwa kuliko vituo vingine, tunatarajia iwe na usikivu mdogo kuliko vituo vingine viwili. Mifano ya kulinganisha ya lugha nyingi kama vile wav2vec2.0 XLS-R (Baevski et al., 2020) na mHuBERT-147 (Boito et al., 2024) ina ukubwa wa hop wa 320 (50 Hz) na ilifundishwa katika lugha zaidi ya mia.

Wakati wa mafunzo, kisimbuzi hugandishwa, na ni kifumbuzi pekee kinachoweza kufunzwa. Tunabuni aina mbili za vifumbuzi: safu ya Linear na modeli ya 2-Transformer Block. Yawo ya kwanza ina tabaka moja tu lililounganishwa kikamilifu, ambalo limeundwa kujaribu kwa ufanisi zaidi uwezo wa encoder, huku ile ya pili ikiwa na Transformer Blocks mbili na kutarajiwa kutoa matokeo bora zaidi.

Kwa kila bloku ya Transformer, tunatumia kache ya K-V, makini yenye Upachikaji wa Rotary (Su et al., 2024), SWiGLU (Shazeer, 2020) kama chaguo la utendaji, na RMSNorm (Zhang and Sennrich, 2019) kwa ajili ya usawazishaji wa awali. Muundo huu unatokana na GPT-OSS (OpenAI, 2025).

## 4.3 Sifa za fonolojia

Ili kunasa kwa ufanisi tofauti za kifonolojia kati ya Uneme, Yoruba, na Kiingereza, tunatumia uwakilishi wa sifa finyu uliochochewa na PanPhon (Mortensen et al., 2016). Kabla ya kutolea sifa, tunafanya ubadilishaji wa Grapheme-to-Phoneme (G2P). Kwa Uneme na Yoruba, tahajia inalingana kwa karibu na Alfabeti ya Kifonetiki ya Kimataifa (IPA), na sehemu ambazo vinginevyo zinawakilishwa kwa alama zisizo za IPA zina mpangilio wa moja kwa moja kati ya alama na sehemu, hivyo kuturuhusu kutumia mpangilio wa moja kwa moja unaotegemea sheria. Kwa Kiingereza, tunatumia zana ya g2p-en kupata unukuzi wa kifonetiki. Baada ya mabadiliko ya G2P, tunaweka kila sehemu ya fonetiki kwenye vekta ya vipimo 24. Thamani katika vekta ni hasa kutoka kwenye seti {-1, 0, +1}. Thamani ya +1 inaonyesha uwepo wa sifa, -1 inaonyesha ukosefu wake, na 0 inamaanisha sifa hiyo haifai au haijatajwa.

Muundo huu wa uchache unatuwezesha kutofautisha kati ya utabiri usio sahihi na sifa isiyo na umuhimu. Kwa mfano, fonemi za Kiingereza hazina toni za maneno, hivyo vipimo vyote vinavyohusiana na toni kwa Kiingereza vinawekwa kuwa 0. Hii inazuia mfano kuadhibiwa kwa sifa zisizoeleweka wakati tunalinganisha lugha na mifumo tofauti ya fonolojia.

Orodha yetu ya vipengele imeundwa kusaidia fonolojia ya Edoid na Yoruboid. Tunachukua konsonanti changamano kama sehemu moja badala ya mfululizo au makundi ya konsonanti. Hii inajumuisha velari za mdomoni zenye matamshi mawili (k.m., kp, gb), vikwaruzo maalum katika Uneme (vb, gh, kh), na vikwamizi (ch). Orodha kamili ya fasili za sifa na upangaji wa sehemu imetolewa katika Jedwali za Kiambatisho 8, 9, 10, 11.

## 4.4 Sifa za Toni

Kwa kuwa Uneme na Yoruba ni lugha za toni, ambapo toni huwekwa alama mara kwa mara kwenye irabu au nazali za silabi, tunachora toni kama sifa ya juu ya kisegmenti inayoshikiliwa kwenye irabu na nazali za silabi. Tunaweka vipimo maalum kwenye vekta ya sifa ili kuwakilisha viwango vya toni (TONE_HIGH, TONE_LOW, TONE_MID).

Tunatumia kanuni maalum za lugha ili kuunganisha imla na sifa hizi za sauti:

Uneme: Kulingana na tahajia, tunaweka alama za mkazo kali (´) kama HIGH na alama za mkazo mzito (') kama LOW. Muhimu, irabu zisizo na alama yoyote ya diacritiki zinachorwa kuwa DOWNSTEP.

Yoruba: Tunatofautisha kati ya viwango vitatu vya toni vinavyotofautishwa katika lugha: HIGH, LOW, na MID (kwa kawaida havina alama kama ilivyo katika tahajia ya lugha).

Kiingereza: Kwa kuwa Kiingereza ni lugha isiyo na toni, vipengele vyote vya toni vimefunikwa kuwa 0.

Kwa kutenganisha vipengele vya toni na vipengele vingine vya kutamka, tunaweza kutathmini kwa kujitegemea utendaji wa mfano kwenye kiimbo.

## 4.5 Kiwango cha Makosa ya Vipengele vya Fonetiki

Ili kutathmini ubora wa mfuatano uliotengenezwa, tunatumia algoriti ya Needleman-Wunsch (Needleman na Wunsch, 1970) kulinganisha mfuatano wa dhana na mfuatano wa marejeleo. Tunabadilisha gharama ya kawaida ya ubadilishaji ili iendane na uwakilishi wetu wa sifa zenye sifuri nyingi. Tunakokotoa "umbali uliobainishwa na maski ya NA" kati ya vekta ya marejeleo v<sub>ref</sub> na vekta ya dhana v<sub>hyp</sub>.

Umbali unahesabiwa tu kwenye vipimo ambapo sifa inatumika (si sifuri). Formula ni:

p04-01.png

ambapo M (i) ni maski inayolingana na 1 ikiwa v(i) ref au v(i) hyp si sifuri, na 0 vinginevyo. Hilo hutokeza gharama kati ya 0 na 1, inayowakilisha uwiano wa sifa zisizolingana miongoni mwa zile zinazohusika.

Kipimo cha Hitilafu ya Sifa (FER) cha mwisho ni jumla ya gharama za usawazishaji zilizogawanywa kwa idadi ya jumla ya sehemu katika marejeleo. Kwa kuongezea, tunahesabu Kiwango cha Makosa ya Toni (TER) kwa kuzingatia kwa makini vipimo vinavyohusiana na toni.

## 5 Matokeo

Tunatathmini utendaji wa mifano katika lugha tatu: Kiingereza (msingi wa rasilimali nyingi, data nyingi katika mafunzo ya awali), Kiyoruba (rasilimali chache, imeonekana katika mafunzo ya awali), na Uneme (hatarini, haijaonekana katika mafunzo ya awali). Tunalinganisha usanifu mbili za kifumbuzi (Linear dhidi ya Transformer) na vituo tofauti vya kukagua vya kisimbuzi. Mpangilio wa majaribio unaonyeshwa katika Kiambatisho A.

## 5.1 Kiingereza (Baseline)

Kama benchmark yenye rasilimali nyingi, Kiingereza kinatuwezesha kuthibitisha mfumo wa uchimbaji wa sifa. Kati ya mipangilio yote, mpangilio wa mHuBERT-147 + Transformer ulifanikiwa kupata utendaji bora zaidi, ukitolea WER ya 0.511 na CER ya 0.167. Hii inawakilisha uboreshaji mkubwa (kupunguzwa takriban 20% kwa uwiano katika WER) ikilinganishwa na kiwango cha kawaida cha mHuBERT.

Kutathmini FER hutoa ufahamu wa kina zaidi kuhusu changamoto maalum za fonetiki. Tunapata kwamba ingawa makundi ya konsonanti (vizuiwa, vikwaruzo, nazali) yalionyesha uthabiti wa wastani (FER ≈0.11-0.18), vipengele vinavyohusiana na irabu vilionekana kuwa na uwezekano mkubwa wa makosa. Hasa, irabu za nyuma (fer_V_BACK ≈ 0.27) na irabu za rhotiki (fer_V_RHOTIC ≈ 0.35) zilikuwa vyanzo vya makosa makubwa. Zaidi hasa, difthongi zilionyesha kiwango cha juu kabisa cha makosa (≈0.45), kikiakisi ugumu wa kuiga mabadiliko ya spektra yanayobadilika na irabu zenye shabaha nyingi katika Kiingereza.

Kama ilivyotarajiwa, vifumbuzi vya mstari vinashindwa kutoa matokeo ya ushindani. Mpangilio wa wav2vec + Linear unanguka hadi kutoa matokeo yasiyo na maana (k.mf., mfuatano unaorudiwa), na kusababisha WER ya 1.0. Hata kwa uwakilishi imara zaidi wa mHuBERT-147, kifumbuzi cha mstari huzalisha mfuatano wenye entropi ya juu, uliojaa vokali, ikithibitisha kwamba ramani sahili ya mstari haitoshi kwa kufumbua tahajia ya Kiingereza kutoka kwa upachikaji wa akustika.

## 5.2 Kiyoruba (Lugha ya Kiafrika Iliyoonekana Katika Mafunzo ya Awali)

Sawa na Kiingereza, modeli ya mHuBERT-147 + Transformer inashinda usanidi mwingine, ikifikia WER ya chini kabisa (0.788) na TER (0.372). Ingawa usahihi wa sehemu ni imara kwa kiasi—ukiwa na viwango vya makosa ya vipengele (FER) vya konsonanti na irabu za msingi vikiwa kati ya 0.06 na 0.12—vipengele vya kiimbo-juu bado ni changamoto.

Kiwango cha makosa ya toni (TER) cha 0.372 kinaonyesha kuwa zaidi ya theluthi moja ya vitengo vya kubeba toni vinagawanywa vibaya. Uchambuzi wa makosa ya kipengele unaonyesha kwamba toni ya kati (fer_TONE_M ≈ 0.34) ilikuwa changamoto zaidi kuliko toni za juu au za chini. Zaidi ya hayo, sifa maalum za irabu kama vile Advanced Tongue Root (ATR) na unazali zilionyesha viwango vya juu vya makosa (0.14 na 0.11, mtawalia). Uchambuzi wa ubora unaonyesha kuwa ingawa mfumo unashika muundo wa msingi wa sehemu za Kiyoruba, unashindwa kutofautisha maneno yanayotegemea toni na tofauti za kina za irabu pekee.

## 5.3 Uneme (seti yetu mpya ya data)

Tunatathmini Uneme kwenye seti mbili tofauti za majaribio: usemi wa asili (uneme-ASR) na usemi makini (careful_speech). Matokeo yameonyeshwa katika Jedwali 4. Kwenye seti ya majaribio ya mazungumzo ya asili, mfumo wa mHuBERT-147 + Transformer unafikia WER ya 0.997. Ingawa WER iko karibu na jumla, CER (0.461) na FER (0.267) zinaonyesha kuwa mfano unajifunza miundo ya kifonolojia licha ya kushindwa kutoa vipengele sahihi vya msamiati. Kiwango cha Makosa ya Toni ni 0.402.

Kwa ajabu, utendaji kwenye seti ya data ya careful_speech ulikuwa mbaya zaidi kwa kiasi kikubwa katika vipimo vyote. Mfano huo huo ulitoa WER ya 1.622, CER ya 0.837, na FER ya 0.515. Tunajadili athari za matokeo haya yasiyotarajiwa katika Sehemu 6.

Kulinganisha matokeo ya mHuBERT-147 + Transformer katika seti zote mbili za data, tunaona mwelekeo thabiti katika makosa ya kipengele. Sifa yenye utendaji mbaya zaidi ni V_BACK kila wakati (FER=0.280 kwa uneme-ASR, FER=0.373 kwa careful_speech), ikifuatiwa karibu na sifa nyingine za irabu kama vile V_HEIGHT_MID na V_ROUND. Hili linaonyesha kwamba modeli hiyo hushindwa kwa utaratibu kutofautisha tofauti za nyuma za irabu (k.m., /u/ dhidi ya /i/), bila kujali mtindo wa usemi. Vilevile, kwa utabiri wa toni, DOWNSTEP (toni isiyo na alama) ni kategoria yenye changamoto zaidi kila wakati au inakaribia usawa na makosa ya Toni ya Juu. Kwa mfano, kwenye uneme-ASR, FER ya DOWNSTEP ni 0.565 wakati FER ya Sauti ya Juu ni 0.559. Hii inapendekeza kwamba modeli ina ugumu mahususi katika kujifunza ukosefu wa toni iliyotiwa alama kama kipengele bainifu cha kiimbo.

Tunabainisha pia uharibifu mkubwa wa utendaji wa msingi wa wav2vec + Linear. Kukiwa na WER wa 1.0 na CER > 0.9, modeli hii kimsingi inashindwa kujifunza ramani yoyote yenye maana, jambo linaloonekana katika alama zake za FER zilizo karibu na nasibu (k.m., V_BACK > 0.99). Hii inaangazia kwamba kutumia tu visimbuzi vikubwa vya lugha nyingi bila kina cha kutosha cha kifumbuzi au data ya uboreshaji haitoshi kwa lugha za toni zenye rasilimali chache kama Uneme.

## 6 Mjadala

## 6.1 Uhalali wa FER juu ya WER

Matokeo yetu yanaonyesha upungufu wa kiwango cha makosa ya maneno (WER) kwa lugha za Afrika zenye rasilimali chache.

p06-01.png

Jedwali 3: Utendaji wa ASR katika seti za mtihani wa FLEURS Kiingereza na Yoruba. TER imeripotiwa tu kwa Yoruba. Pia tunaripoti toni na kipengele (isipokuwa kwa toni) na alama mbaya zaidi (Worst F, Worst T).

p06-02.png

Jedwali 4: Utendaji wa ASR kwenye data za Uneme (careful_speech na uneme-ASR) katika vichujio tofauti. Tunaripoti toni na sifa (ukiondoa toni) zenye alama mbaya zaidi (Worst F, Worst T). Namba zenye umbo mkubwa zinaonyesha matokeo bora zaidi kwa kila seti ya data.

Kwa Uneme, WER inazunguka karibu 1.0 (100%) kwa mifano mingi, ikimaanisha kushindwa kabisa kwa mfumo. Hata hivyo, Kiwango cha Makosa ya Vipengele (FER) inaonyesha picha tofauti. Mfumo bora wa Uneme unafikia FER ya 0.267, ikimaanisha karibu 74% ya vipengele vya fonolojia vilipatikana kwa usahihi. Tofauti hii inaonyesha kwamba mfano unajifunza kwa ufanisi ramani ya sauti-kwa-fonetiki lakini hukosa baadhi ya vipengele vya lugha - k.m. toni na vimo vya irabu - vinavyohitajika kutatua sauti katika maneno halali. Kwa sababu hii, FER hutoa takwimu za maendeleo zenye undani zaidi (na zenye matumaini kidogo), hasa kwa lugha zinazokaribia kutoweka ambako WER mara nyingi huwa 100%. FER hutoa ufahamu ambao ungesaidia kuboresha ukusanyaji wa data na vipengele vya lugha vinavyohitaji umakini zaidi.

## 6.2 Kufikiria upya CER

Kulinganisha alama za CER na WER, matokeo yetu yanaunga mkono hitimisho sawa na K et al. (2024); Mortensen et al. (2016): kwamba WER haifanyi tathmini ya kutosha ya utendaji wa mfano, na inaweza kubadilishwa vizuri na CER kwa ASR ya lugha nyingi. Matokeo yetu yanaonyesha kuwa alama za WER hufanya kazi vibaya chini ya mafunzo ya rasilimali ndogo, wakati CER na FER zinaonyesha uthabiti zaidi.

Hata hivyo, kutegemea CER pekee kuna vikwazo vikubwa katika kina cha tathmini. Ingawa CER hutumika kama kiashiria cha usahihi wa kifonetiki kwa kiasi fulani, inachukua ubadilishaji wote wa herufi sawa, bila kujali umbali wa kifonetiki. Hitilafu ya ubadilishaji inayohusisha kutofautiana kwa sifa moja (k.m., ghuna) inaadhibiwa kwa usawa sawa na ubadilishaji unaojumuisha kutofautiana kwa sifa nyingi. Ukosefu huu wa maelezo ya ndani hufanya tathmini ya kina kuwa vigumu na kuficha mafanikio ya sehemu ya modeli katika kujifunza muundo wa kifonolojia.

p07-01.png

Jedwali 5: Kiwango cha Makosa ya Toni (TER) na Viwango vya Makosa ya Sifa za Toni (FER) kwa seti za data za Uneme zinazotumia visimbuzi na vifumbuzi tofauti. Nguzo za FER zinachambua makosa kwa kila kategoria ya toni: Juu (H), Chini (L), na Kushuka (DS).

p07-02.png

Jedwali 6: Mifano ya Matokeo ya ASR yenye Uchambuzi wa Aina ya Makosa. Makosa yamepewa rangi (ugawaji haujaangaziwa): makosa ya toni pekee, makosa ya sifa, uondoshaji/uingizaji, makosa mchanganyiko, sahihi. Mfumo unashika vipengele vingi vya sehemu kwa usahihi huku ukikumbana hasa na changamoto za toni na ubora wa irabu.

Zaidi ya hayo, tunaona tofauti ambapo mifumo inafikia alama za juu za FER licha ya CER dhaifu. Jambo hili hutokea wakati mfano unapotabiri vibaya sifa maalumu, ya mara kwa mara huku ukitabiri kwa usahihi idadi kubwa ya sifa zingine. Katika visa hivyo, CER inaadhibu herufi nzima kwa kushindwa kwa sifa moja, ilhali FER inaakisi kwa usahihi kwamba sehemu kubwa ya taarifa za kifonolojia zilihifadhiwa.

Muhimu zaidi, wakati wa kulinganisha CER na TER, inakuwa wazi kwamba CER haiwezi kutenganisha athari ya makosa ya sauti ndani ya kiwango cha jumla cha makosa. Majaribio yetu ya lugha za toni, kama vile Un-eme na Yoruba, yanaonyesha kuwa TER ni mara kwa mara zaidi kuliko viwango vya makosa kwa vipengele vya konsonanti na vokali. Kwa mfano, katika mtihani wa uneme-ASR uliowekwa kwa kutumia mHuBERT-147 encoder, mfano ulikuwa na TER ya 0.402, wakati FER za konsonanti na vokali zilikuwa chini sana (k.m., FER za silabi na konsonanti kwa 0.145). Hii inathibitisha kuwa sehemu kubwa ya makosa ya kiwango cha herufi hayatokani na makosa ya msingi ya kifonetiki, bali yanatokana na utabiri usio sahihi wa miundo ya kiimbo. Hizi ni fikra muhimu za lugha ambazo FER na TER zinaweza kutoa, lakini ambazo hazionekani wakati wa kutegemea CER peke yake.

## 6.3 Changamoto za Toni na Vipengele vya Juu ya Kiimbo

Toni zinaendelea kuwa changamoto kubwa. Katika lugha ya Kiyoruba, Kiwango cha Makosa ya Toni kilikuwa 0.372, ambacho ni cha juu kuliko FER ya jumla (0.151), huku toni ya kati ikichangia kiwango cha juu zaidi cha makosa.

Vilevile, katika Uneme, Kiwango cha Makosa ya Toni (TER) kilikuwa 0.402, huku toni ya DOWNSTEP ikichangia kiwango cha juu zaidi cha makosa. TER ni kubwa sana kuliko FER ya jumla (0.267). Ukweli huu, ukichukuliwa pamoja, unathibitisha kuwa vipengele vya kawaida vya spektra katika usanifu kama HuBERT huenda visinase kwa kutosha umuhimu wa kiwango cha sauti bila mafunzo ya awali yanayozingatia kiwango cha sauti au ujalizaji data.

## 6.4 Kitendawili cha "Usemi Makini"

Uchunguzi wa kushangaza ni uharibifu wa utendaji katika seti ya data ya careful_speech. Kwa wazi, usemi wa polepole na wenye ufasaha wapaswa kuwa rahisi zaidi kutambua. Hata hivyo, modeli yetu bora zaidi ilishuka kutoka FER ya 0.267 (asili) hadi 0.515 (makini).

Tunadhani sababu mbili za hili. Kwanza, kutolingana kwa kikoa: Mfumo uliboreshwa kwenye data asilia na ya mazungumzo, na usemi makini haupo katika seti yetu ya mafunzo. Prosodia ya "mazungumzo makini" yenye sifa za mapumziko yaliyozidi, tofauti ya silabi, na mifumo iliyobadilika ya mwelekeo wa sauti-inawezekana kuwa na mabadiliko ya nje ya usambazaji kwa mfumo. Pili, ufaafu kupita kiasi kwa mtindo wa kusema: Huenda modeli ilijifunza kupita kiasi kwa kasi hususa ya usemaji na mifumo ya utamkaji-pamoja ya wasemaji waliozoezwa. Ugunduzi huu unadokeza kwamba kwa lugha zenye rasilimali chache, usemi "safi" na wa kusoma neno kwa neno si mara zote seti bora ya majaribio ikiwa data zoezi ni za kujitokeza; modeli inatarajia uchafu wa usemi asilia.

## 6.5 Transformer dhidi ya Vifumbuzi vya Mstari

Katika lugha zote, kifumbuzi cha Transformer kilifanya vizuri zaidi kuliko kifumbuzi cha Linear kwa kiasi kikubwa. Kwa Kiingereza, kifumbuzi cha Linear kwenye mHuBERT-147 kilitoa WER ya 1.074, wakati Transformer ilipunguza hii hadi 0.511. Hii inathibitisha kwamba hata kwa visimbuzi vyenye nguvu vilivyofunzwa awali, makadirio sahili ya mstari hayatoshi kwa kupanga uwakilishi wa kiakustiki hadi vipashio msingi tofauti, hasa wakati hati lengwa (tahajia) inahitaji muunganisho changamano wa toni (kama katika Kiyoruba/Kiuneme).

## 7 Mapungufu

Kizuizi kuu cha mfumo wetu wa tathmini ni utegemezi wake mkubwa kwa ubora wa ubadilishaji wa Grapheme-to-Phoneme (G2P). Mbinu yetu inategemea ramani ya wazi kati ya uandishi wa lugha ya lengo na utekelezaji wake wa fonetiki. Dhana hii inashikilia kwa Uneme na Yoruba, ambapo mifumo ya kuandika inalingana kwa karibu na Alfabeti ya Kimataifa ya Sauti (IPA) na alama ni sahihi kwa sauti. Hata hivyo, kutumia mfumo huu kwa lugha zenye tahajia za kina au uhusiano usio wazi kati ya sauti na alama ungehitaji mifano ya G2P yenye usahihi mkubwa na maalum kwa lugha, ambayo inaweza kutopatikana kwa lugha nyingi zenye rasilimali chache.

Zaidi ya hayo, muundo wetu wa majaribio unalenga usahihi wa sifa za lugha lakini hauzingatii tofauti za nje ya lugha. Hatukuunda kwa uwazi sifa za akustiki maalum za mzungumzaji, kama vile umri, jinsia, lafudhi, na lahaja binafsi, ambazo zinaweza kuathiri kwa kiasi kikubwa utendaji wa mfano. Vile vile, kwa kuwa rekodi zetu zinatokana na masaa mengi ya urekodi, ni vigumu kugawanya kwa sentensi zenye maana. Badala yake, tunatumia Saymore na Audacity kugawanya kwa mapumziko. Vipengele hivi vinaleta tofauti za sauti na maneno ambazo zinaweza kuathiri usahihi wa utabiri wa sifa, lakini zinaanguka nje ya wigo wa tathmini yetu ya sasa ya fonolojia.

## 8 Hitimisho

Kazi hii inatoa tathmini inayozingatia lugha ya ASR ya lugha nyingi kwa lugha za Afrika, ikilenga Yoruba na Uneme. Kwa kutumia Kiwango cha Makosa ya Sifa (FER) na Kiwango cha Makosa ya Toni (TER), tunaonyesha kuwa vipimo vya kawaida kama WER huficha maendeleo yenye maana katika mazingira ya rasilimali ndogo. Majaribio yetu na mHuBERT-147 yanaonyesha kuwa ingawa mfumo unashika vipengele vya sehemu vizuri kwa kiasi (FER ≈ 0.15-0.27), unashindwa na vipengele vya juu ya sehemu kama toni na mabadiliko katika mitindo ya kuzungumza.

Kwa lugha ya Uneme, tunatoa matokeo ya kwanza ya baseline, tukithibitisha kuwa ingawa utambuzi wa kiwango cha neno unabaki kuwa changamoto, ujenzi upya wa kifonolojia unawezekana. Kazi ya baadaye lazima izingatie kuunganisha visimbuzi vinavyotambua kiwango cha sauti na kupanua data ya maandishi ili kuziba pengo kati ya usahihi wa kifonetiki na usahihi wa kimsamiati. Tunahitimisha kwamba ushirikiano kati ya wataalamu wa lugha na wataalamu wa NLP ni muhimu katika kuunda seti ya data na mifumo ya tathmini inayoheshimu aina za lugha za Afrika.

## Maelezo

* Waandishi hawa walichangia kwa usawa katika kazi hii.

1 https://pypi.org/project/g2p-en/

## Marejeo

Lateef Adeleke. 2025. Uneme iron technology. Endangered Languages Archive. Accessed: 2025-10-05.

Audacity Team. 2025. Audacity: Free, open source, cross-platform audio software. https://www.audacityteam.org/. Version 3.7.4.

Alexei Baevski, Henry Zhou, Abdelrahman Mohamed, and Michael Auli. 2020. wav2vec 2.0: A framework for self-supervised learning of speech representations. Preprint, arXiv:2006.11477.

Marcely Zanon Boito, Vivek Iyer, Nikolaos Lagos, Laurent Besacier, and Ioan Calapodescu. 2024. mhubert-147: A compact multilingual hubert model. arXiv preprint arXiv:2406.06371.

Alexis Conneau, Min Ma, Simran Khanuja, Yu Zhang, Vera Axelrod, Siddharth Dalmia, Jason Riesa, Clara Rivera, and Ankur Bapna. 2022. Fleurs: Few-shot learning evaluation of universal representations of speech. Preprint, arXiv:2205.12446.

Alex Graves, Santiago Fernández, Faustino Gomez, and Jürgen Schmidhuber. 2006. Connectionist temporal classification: labelling unsegmented sequence data with recurrent neural networks. In Proceedings of the 23rd International Conference on Machine Learning, ICML '06, page 369-376, New York, NY, USA. Association for Computing Machinery.

Michael Hassid, Tal Remez, Tu Anh Nguyen, Itai Gat, Alexis Conneau, Felix Kreuk, Jade Copet, Alexandre Defossez, Gabriel Synnaeve, Emmanuel Dupoux, Roy Schwartz, and Yossi Adi. 2023. Textually pre-trained speech language models. In Proceedings of the 37th International Conference on Neural Information Processing Systems, NIPS '23, Red Hook, NY, USA. Curran Associates Inc.

Wei-Ning Hsu, Benjamin Bolte, Yao-Hung Hubert Tsai, Kushal Lakhotia, Ruslan Salakhutdinov, and Abdelrahman Mohamed. 2021. Hubert: Self-supervised speech representation learning by masked prediction of hidden units. Preprint, arXiv:2106.07447.

Sukairaj Hafiz Imam, Tadesse Destaw Belay, Kedir Yassin Husse, Ibrahim Said Ahmad, Idris Abdulmumin, Hadiza Ali Umar, Muhammad Yahuza Bello, Joyce Nakatumba-Nabende, Seid Muhie Yimam, and Shamsuddeen Hassan Muhammad. 2025a. Automatic speech recognition (asr) for african low-resource languages: A systematic literature review. Preprint, arXiv:2510.01145.

Sukairaj Hafiz Imam, Babangida Sani, Dawit Ketema Gete, Bedru Yimam Ahmed, Ibrahim Sa'id Ahmad, Idris Abdulmumin, Seid Muhie Yimam, Muhammad Yahuza Bello, and Shamsuddeen Hassan Muhammad. 2025b. Automatic speech recognition for african low-resource languages: Challenges and future directions. In Proceedings of the Sixth Workshop on African Natural Language Processing (AfricaNLP 2025), pages 89-94.

Thennal D K, Jesin James, Deepa P Gopinath, and Muhammed Ashraf K. 2024. Advocating character error rate for multilingual asr evaluation. Preprint, arXiv:2410.07400.

Thennal D K, Jesin James, Deepa Padmini Gopinath, and Muhammed Ashraf K. 2025. Advocating character error rate for multilingual ASR evaluation. In Findings of the Association for Computational Linguistics: NAACL 2025, pages 4926-4935, Albuquerque, New Mexico. Association for Computational Linguistics.

David R Mortensen, Patrick Littell, Akash Bharadwaj, Kartik Goyal, Chris Dyer, and Lori Levin. 2016. Panphon: A resource for mapping ipa segments to articulatory feature vectors. In Proceedings of COLING 2016, the 26th International Conference on Computational Linguistics: Technical Papers, pages 3475-3484.

Saul B Needleman and Christian D Wunsch. 1970. A general method applicable to the search for similarities in the amino acid sequence of two proteins. Journal of Molecular Biology, 48(3):443-453.

OpenAI. 2025. gpt-oss-120b & gpt-oss-20b Model Card. Preprint, arXiv:2508.10925.

Noam Shazeer. 2020. Glu variants improve transformer. Preprint, arXiv:2002.05202.

SIL International. 2025. Saymore: A tool for managing and analyzing language documentation data. https://software.sil.org/saymore/. Version 3.7.2.

Jianlin Su, Murtadha Ahmed, Yu Lu, Shengfeng Pan, Wen Bo, and Yunfeng Liu. 2024. Roformer: Enhanced transformer with rotary position embedding. Neurocomput., 568(C).

Ashish Vaswani, Noam Shazeer, Niki Parmar, Jakob Uszkoreit, Llion Jones, Aidan N. Gomez, Lukasz Kaiser, and Illia Polosukhin. 2023. Attention is all you need. Preprint, arXiv:1706.03762.

Biao Zhang and Rico Sennrich. 2019. Root mean square layer normalization. Curran Associates Inc., Red Hook, NY, USA.

Chengrui Zhu, Keyu An, Huahuan Zheng, and Zhijian Ou. 2021. Multilingual and crosslingual speech recognition using phonological-vector based phone embeddings. In 2021 IEEE Automatic Speech Recognition and Understanding Workshop (ASRU), pages 1034-1041. IEEE.

## A Mpangilio wa Majaribio

Tunatoa vigezo vya hali na mipangilio iliyotumika katika majaribio yetu kwa undani katika Jedwali 7.

## B Orodha ya Vipengele

Jedwali la 8 linawasilisha orodha kamili ya sifa 24 za kifonetiki za matamshi zinazotumika kwa tathmini ya FER. Tabia hizi zimegawanywa katika makundi makuu, mazingira ya laringe, namna na mahali pa kutamka, sifa za vokali, na tabia za suprasegmentali.

Kila sifa inaweza kuchukua thamani ya tatu kutoka {-1, 0, +1}, ikiwakilisha kutokuwepo, hali isiyo na ufafanuzi, au uwepo wa sifa maalum ya utaratibu wa sauti. Kumbuka kuwa sifa fulani (k.m., TONE_M, DOWNSTEP, V_ATR) ni za lugha maalum na zinatumika tu kwa Yoruba au Uneme, huku zikibaki zikiwekewa sifuri kwa Kiingereza.

Jedwali 7: Vigezo vya Juu na Mipangilio ya Mfano. Visimbuzi vyote viligandishwa wakati wa mafunzo.

p10-01.png

## C Ramani za Sifa

## C.1 Uneme

Jedwali 9 linatoa ramani za sifa za Uneme. Vipande vinategemea uandishi wa lugha, lakini alama nyingi ni kama za IPA, na zile ambazo si hivyo bado zinawakilisha sauti za kipekee.

## C.2 Yoruba

Jedwali 10 hutoa ramani za sifa kwa ajili ya Kiyoruba. Vipande vinategemea uandishi wa lugha, lakini alama nyingi ni kama za IPA, na zile ambazo si hivyo bado zinawakilisha sauti za kipekee.

## C.3 Kiingereza

Jedwali la 11 linatoa ramani za sifa za Kiingereza. Sehemu hizo zinategemea muundo wa ARPABET.

Jedwali 8: Orodha Kamili ya Vipengele vya Kutamka. Mfano huu unatumia vipengele 24. Safu ya Ukubwa inaonyesha iwapo kipengele kinatumika kwa jumla au maalum kwa lugha fulani katika seti yetu ya data (Kiingereza, Yoruba, Uneme).

p11-01.png

Jedwali 9: Matriksi ya Vipengele vya Fonetiki vya Uneme (vekta 24) kwa kutumia Visiguo

p12-01.png

Jedwali 10: Matriksi ya Vipengele vya Fonetiki ya Kiyoruba (vekta 24) kwa kutumia Visiguo

p13-01.png

Jedwali 11: Matriksi ya Vipengele vya Fonetiki ya Kiingereza (ARPABET) (vekta 24) kwa kutumia Visiguo

p14-01.png
