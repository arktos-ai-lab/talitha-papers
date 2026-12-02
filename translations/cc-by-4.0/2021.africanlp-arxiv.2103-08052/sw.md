> Machine translation (sw) of "Crowdsourced Phrase-Based Tokenization for Low-Resourced Neural Machine Translation: The Case of Fon Language" by Bonaventure F. P. Dossou, Chris C. Emezue, https://arxiv.org/abs/2103.08052, licensed Creative Commons Attribution 4.0 International (https://creativecommons.org/licenses/by/4.0/). Translation by Ernst van Gassen (Arktos AI Lab), made with open models (fix-deepseek-v4-pro, fix-qwen3.5-397b, glossary, madlad-7b, opus-mt, qwen3.6-27b); checked against the original by automated review, and sentences with errors were replaced by another open-model translation; not reviewed by a human; changes were made.

## Utokenishaji wa Vishazi Uliotolewa na Watu Wengi kwa Ajili ya Tafsiri ya Mashine ya Neva yenye Rasilimali Ndogo: Kesi ya Lugha ya Fon

Bonaventure F. P. Dossou, Chris C. Emezue

**Taasisi**  
Bonaventure F. P. Dossou  
Chris C. Emezue  
Jacobs University Bremen  
Technical University of Munich  
  


## Muhtasari

Kujenga modeli bora za tafsiri ya mashine ya neva (NMT) kwa lugha za asili za Afrika zenye rasilimali chache sana na zenye utajiri wa mofolojia ni changamoto iliyo wazi. Pamoja na tatizo la kupata rasilimali zinazopatikana kwa ajili yao, kazi nyingi inawekwa katika usindikaji wa awali na utenganishaji. Utafiti wa hivi karibuni umeonyesha kwamba mbinu za kawaida za utokenishaji hazishughulikii ipasavyo sifa za kisarufi, za viakifishi, na za toni za baadhi ya lugha za Afrika. Hiyo, pamoja na upatikanaji mdogo sana wa sampuli za mafunzo, huzuia uzalishaji wa modeli za kuaminika za NMT. Katika makala hii, kwa kutumia lugha ya Fon kama utafiti wa kesi, tunarejea mbinu za kawaida za utokenishaji na kuanzisha utokenishaji wa Word-Expressions-Based (WEB), mkakati wa utokenishaji wa super-words unaohusisha binadamu ili kuunda msamiati bora wa uwakilishi kwa mafunzo. Zaidi ya hayo, tunalinganisha mkakati wetu wa utenganishaji na wengine katika kazi za tafsiri za Fon-Kifaransa na Kifaransa-Fon.

## 1 Utangulizi

Motisha: Katika kazi hii, tunaposema tafsiri, kwa kweli tunazingatia utafsiri wa ubunifu (transcreation), ambao ni aina ya tafsiri inayozingatia sifa za kitamaduni za lugha. Kwa kweli, wakati tafsiri inalenga katika kubadilisha maneno katika lugha chanzo na maneno yanayolingana katika lugha lengwa, utafsiri wa ubunifu unalenga katika kufikisha ujumbe na dhana ileile katika lugha lengwa huku ukihifadhi mtindo, nia, na muktadha wa lugha lengwa.

Utafsiri wa ubunifu ni muhimu sana katika lugha za Afrika kwa sababu namna mawazo yanavyowasilishwa katika lugha za Afrika ni tofauti kabisa na Kiingereza au lugha nyingine zisizo za Afrika. Kwa mfano, lugha ya Igbo katika msingi wake haina tafsiri halisi ya "asubuhi njema", lakini badala yake ina njia yake ya kueleza kitu kama hicho: "Ị bọọla chị". Pia katika lugha ya Fon, hakuna tafsiri ya moja kwa moja ya "Asante", na wanasema "Enan tchè numi" kama njia ya kuonyesha shukrani. Ingawa lugha nyingi duniani zina baadhi ya "misemo" hii ambayo haitafsiriwi kwa moja kwa moja, hiyo (maneno yenye maana isiyo ya moja kwa moja) inapatikana kwa wingi katika lugha nyingi za Afrika. Hii inathibitisha umuhimu wa kuzungumzia upya tafsiri ya lugha za Afrika, kwa kuzingatia kuwasilisha ujumbe katika umbo lake la asili, badala ya tafsiri ya neno kwa neno.

Tatizo la kutenganisha maneno (tokenization) katika utafsiri wa ubunifu (transcreation): Hapa, tunajaribu kuonyesha athari za kutenganisha maneno kwenye utafsiri wa ubunifu na umuhimu wa maarifa ya awali ya lugha kwa ajili ya kutenganisha maneno ya lugha za Afrika zinazokidhi vigezo vya rasilimali ndogo kama Fon.

Kwa kuzingatia sentensi ifuatayo ya Kifon: « mɛtà mɛtà wɛ zìnwó hɛn wa aligbo mɛ », ungeitenganisha vipi kwa tokeni bora zaidi? Nini hutokea tukitekeleza njia ya kawaida ya kugawanya sentensi katika vipengele vyake vya maneno: ama kwa kutumia kigawanyo cha nafasi au kwa kutumia vipande vidogo vya maneno (subword units)?

p01-02.png

Kielelezo 1: Ugawaji wa tokeni wa «mɛtà mɛtà wɛ zìnwó hɛn wa aligbo mɛ» kwa kutumia kitenganishi cha nafasi

Hii imefanywa (angalia Kielelezo 1) na tuligundua kuwa modeli ya tafsiri (kwenda Kifaransa), iliyofunzwa kwa sentensi zilizogawanywa kwa njia hii, ilitoa tafsiri halisi ya «chaque singe est entré dans la vie avec sa tête, son destin (Kiingereza: kila tumbili aliingia jukwaa la maisha na kichwa chake, hatima yake)» kwa sentensi hiyo ya Kifon iliyo hapo juu. Lakini hatuzungumzi kuhusu tumbili hapa.

Ni sitiari na hivyo maana ya baadhi ya maneno yanapaswa kuchukuliwa kwa pamoja kama misemo.

Kwa kutumia kitokenishaji kinachotegemea vishazi, tulipata makundi yaliyoonyeshwa katika Kielelezo 2. Mzungumzaji asilia A, akiangalia baadhi ya vishazi hivi vilivyopangwa, atabainisha haraka tatizo la vishazi vilivyopangwa. Pengine modeli inayotegemea vishazi haikuweza kujifunza vishazi hivyo kwa ufanisi kutokana na data ndogo iliyotumika kufunzwa? Pia, tulipata tafsiri ya «singe chaque vient au monde dans vie avec tête et destin (Kiingereza: monkey each comes into world in life with head and fate)». Hata hivyo hilo halionyeshi kikamili wazo na maana ya ujumbe katika Fon.

p02-01.png

Kielelezo 2: Ugawaji wa tokeni wa «mɛtà mɛtà wɛ zìnwó hɛn wa aligbo mɛ» kwa kutumia kigawaji-tokeni chenye msingi wa vishazi

Sasa kwa msaada wa A, kwa mfano huu mahususi, tunapata makundi ya ajabu kama ilivyoonyeshwa katika Kielelezo 3: Tunapofunza modeli kulingana na makundi ya maneno na semi yaliyotolewa na A, tunapata tafsiri inayokaribia zaidi na usemi halisi: «Kila mtu anazaliwa na fursa zake». Tafsiri nyingine ingekuwa kwamba lazima tuwe wazi kwa mabadiliko, na kuendelea kujifunza kutumia faida za kila hali katika maisha

p02-03.png

Kielelezo 3: Ugawaji wa tokeni kwa kutumia maarifa ya awali kutoka kwa A

Utokenishaji kwa ujumla hutazamwa kama tatizo lililotatuliwa. Hata hivyo, katika mazoezi, mara nyingi tunakumbana na matatizo katika kutumia vitokenishaji vya kawaida kwa kazi za NMT, kama ilivyoonyeshwa hapo juu kwa Fon. Huenda hii ikawa ni kwa sababu ya mahitaji maalum ya utokenishaji kwa nyanja fulani (kama vile tiba (He na Kayaalp, 2006; Cruz Díaz na Maña López, 2015)), au lugha. Fon, mojawapo ya matawi matano ya vikundi vya lugha za Gbe (Aja, Ewe, Fon, Gen, na Phla-Phera kulingana na (Capo, 2010)), inazungumzwa na takriban watu milioni 1.7 wanaoishi kusini-magharibi mwa Nigeria, Benin, Togo, na kusini-mashariki mwa Ghana. Kuna takriban lahaja 53 tofauti za Fon zinazozungumzwa kote nchini Benin. Fon ina sarufi na sintaksia changamano, ni lugha yenye toni nyingi na viakifishi vyenye ushawishi mkubwa (Dossou na Emezue, 2020). Ijapokuwa inazungumzwa na wasemaji milioni 1.7, Joshi et al. (2020) wameainisha Fon kama «left behind» au «understudied» kwenye NLP. Hii inaleta changamoto wakati wa kutumia mbinu za kawaida za utokenishaji.

Kwa kuwa sentensi nyingi za Fon (na kwa upanuzi lugha nyingi za Afrika) ni kama sentensi iliyochorwa katika Kielelezo 1 (au mchanganyiko wa usemi kama huo), kuna haja ya kurejea tena kwenye utokenishaji wa lugha hizi. Katika makala hii, tukitumia lugha ya Fon katika jaribio letu, tunachunguza mbinu za kawaida za utokenishaji, na kuanzisha utokenishaji wa Word-Expressions-Based (WEB). Zaidi ya hayo, tunajaribu mkakati wetu wa utokenishaji kwenye kazi za tafsiri za Fon-Kifaransa na Kifaransa-Fon. Michango yetu kuu ni seti ya data, uchambuzi wetu na mapendekezo ya WEB kwa lugha za Afrika zenye rasilimali chache sana (ALRLs). Seti ya data, modeli na msimbo zitatolewa kama programu huria kwenye ukurasa wetu wa GitHub.

## 2 Historia na kazi zinazohusiana

Modeli za kisasa za NMT kwa kawaida zinahitaji kiasi kikubwa cha data sambamba ili kujifunza kwa ufanisi uwakilishi wa lugha chanzi na lugha lengwa zenye utajiri wa kimofolojia. Ingawa suluhisho zilizopendekezwa, kama vile kujifunza kwa uhamisho kutoka kwa lugha yenye rasilimali nyingi (HRL) kwenda kwa lugha yenye rasilimali chache (LRL) (Gu et al., 2018; Renduchintala et al., 2018; Karakanta et al., 2018), na kutumia data ya lugha moja (Sennrich et al., 2016a; Zhang and Zong, 2016; Burlot and Yvon, 2018; Hoang et al., 2018), zimeonyesha ufanisi, bado hazijaweza kutoa matokeo bora ya tafsiri kwa ALRL nyingi. Mbinu za kawaida za utokenishaji, kama vile Subword Units (SU) (Sennrich et al., 2015), zilizochochewa na byte-pair-encoding (BPE) (Gage, 1994), zimeboresha sana mifumo ya sasa ya NMT. Hata hivyo, tafiti zimeonyesha kuwa BPE haiongezi ufanisi wa mifumo ya NMT kwa lugha za uchanganuzi (Abbott na Martinus, 2018). Ngo et al. (2019) wanaonyesha kuwa wakati tofauti za kimorfolojia zinapopatikana kati ya lugha za chanzo na lengo, SU haiboreshi matokeo kwa kiasi kikubwa. Kwa hiyo, kuna haja kubwa ya kurejea NMT kwa kuzingatia lugha zenye rasilimali chache, ambazo ni ngumu kimorfolojia kama vile Fon. Hii inaweza kuhusisha kuangalia jinsi ya kurekebisha mikakati ya kawaida ya NMT kwa lugha hizi.

## 3 Tokenization Mikakati na Changamoto zao kwa Fon

Katika sehemu hii, tunajadili kwa ufupi mikakati ya kawaida ya utokenishaji inayotumika katika NMT, pamoja na changamoto zinazokabiliwa wakati wa kuzitumia kwa Fon. Ugawaji wa vitengo kulingana na maneno (WB) unajumuisha kugawanya sentensi kuwa maneno, kulingana na kigawanyo. Tutaonyesha mipaka ya mbinu hii kwa kutumia usemi huu wa Kifon: «un ɖo ganji» . «un» peke yake ni kihisishi, kuonyesha hisia ya kushangaa au kustaajabisha. Lakini «un ɖo» tayari inamaanisha "mimi ni", "mimi niko", au "nina", kutegemea muktadha inapotumika. Usemi wote, «un ɖo ganji» , unaweza kumaanisha "niko sawa" au "niko salama".

Utokenishaji unaotegemea vishazi (PhB) husimba vishazi (kundi la maneno) kama vipashio vya atomiki, badala ya maneno. Kwa sababu hiyo, modeli zilizofunzwa kwa PhB zina uwezo wa kujifunza na kutafsiri vishazi mahususi vya lugha (vishazi vya nomino, vitenzi na vihusishi), na kuzifanya kuwa bora kuliko WB kwa lugha ya Fon. Hata hivyo, kutokana na uchache wa rasilimali za lugha hii na unasibu wa upatanishi wa PhB, baadhi ya jozi zilizotolewa si sahihi kwa muktadha kila mara. Kwa mfano, upatanishi wa kompyuta ulitoa mtawalia [zɛn, une (moja)] na [azɔn, la (kibainishi)], badala ya [zɛn, une marmite (chungu)] na [azɔn, la maladie (ugonjwa)].

Usimbaji kwa kutumia SU umepiga hatua kubwa katika NMT, hasa kutokana na uwezo wake wa kusimba kwa ufanisi maneno adimu yaliyo nje ya msamiati (OOV) (Sennrich et al., 2016b). Machácek et al. (2018), wakichambua mgawanyiko wa maneno kwa ajili ya NMT, waliripoti kuwa sifa ya kawaida ya BPE na SU inategemea usambazaji wa mfuatano wa herufi, lakini haizingatii sifa zozote za kimorfolojia za lugha husika. Mbali na utokenishaji unaotegemea kanuni, kuna mbinu za ujifunzaji wa mashine za utokenishaji vilevile, ambazo kwa kusikitisha huhitaji kiasi kikubwa cha sampuli za mafunzo (matoleo ya asili na yaliyotokenishwa ya maandishi yaleyale) (Riley, 1989; Mikheev, 2000; Jurish na Würzner, 2013). Kwa kadiri ya ufahamu wetu, hakuna ugawaji wa maneno maalum kwa lugha uliopendekezwa kwa Fon hasa, na kwa ALRL kwa ujumla, ingawa kumekuwa na kazi kadhaa za kurekebisha NMT hasa kwao (kama (Orife et al., 2020; van Biljon et al., 2020; Vaswani et al., 2017), kutaja chache tu).

## 4 Utokenishaji wa Word-Expressions-Based (WEB)

WEB inahusisha upatanishi na utoaji wa semi zenye maana kulingana na vipengele vya lugha ya Fon (fonimu, mofimu, leksimu, sintaksi, na muktadha). Hii inahitaji usaidizi wa wasemaji asilia wa Kifoni-Kifaransa. Baadhi ya mifano ya upatanishi mzuri ni:

p03-02.png

Ni muhimu kuzingatia kuwa WEB si mchakato unaomhusisha binadamu katika mzunguko, kwa sababu haitegemei mchango wa binadamu ili kufanya kazi. Uingiliaji wa binadamu hutokea wakati wa kusafisha na kufanya uchakataji wa awali wa seti ya data. Tunaelezea algoriti yetu kama algoriti ya utafutaji wa kujirudia ambayo hupata mchanganyiko bora wa maneno na semi ambao utazalisha tafsiri bora kwa sentensi chanzi. Algoriti ifuatayo ilibuniwa ili kusimba sentensi za ingizo kwa kutumia misamiati iliyothibitishwa:

1. Pita kwenye msamiati na toa orodha L ya michanganyiko yote inayowezekana ya maneno kwa ajili ya maneno na semi zinazoonekana katika sentensi S.

2. Kanuni muhimu katika Kifon: mpangilio wa juu wa maneno = semi sahihi na zenye maana zaidi. Kutumia kanuni hii, kwa kila kipengele (neno au usemi), w ∈ L,

(a) Angalia kama kuna mpangilio wa neno wa juu, v ∈ L, ambapo w ⊊ v.

(b) Ikiwa 2a ni kweli,ondoa w, vinginevyo uhifadhi w.

3. Matokeo ni orodha L̂ ya semi bora kutoka L ya awali, zinazounda sentensi ya awali S.

4. Ongeza vibainishi <start> na <end> mtawalia mwanzoni na mwishoni mwa kila kipengele ŵ (neno au usemi) ∈ L̂.

5. Simba kila ŵ (neno au usemi) ∈ L̂

Tunadai kuwa WEB inaweza kupanuka vizuri kwa sababu inahitaji maarifa na hisia kutoka kwa wasemaji wa lugha mbili tu, ikimaanisha kwamba tunaweza kupata vishazi hivyo kutoka kwa watu wengi. Tunataka kusema wazi, ili kuepuka mkanganyiko wowote, kwamba WEB inaweza kutafsiriwa kama toleo lingine la PhB, kuhusisha tathmini ya binadamu.

Kwa utafiti wetu, ilichukua kikundi cha watu 8, wote wenye lugha mbili wakizungumza Kifon na Kifaransa, na takriban saa 350 kwa jumla ili kupatanisha na kutoa sentensi zenye maana kwa mikono. Hakuna mafunzo ya awali waliyopewa wafafanuzi, ikizingatiwa ukweli kwamba wengi wao ni wanaisimu na wenyeji wa lugha ya Fon. Hii ilifanya hatua ya kugawanya sentensi kuwa semi, kuwa ya kawaida zaidi, inayotegemewa na ya haraka zaidi.

## 5 Seti ya Data ya Fon-Kifaransa: Mchakato wa Ukusanyaji, Usafi na Upanuzi wa Data

Kwa kuwa lengo letu ni kuunda mfumo wa kutafsiri unaotegemeka utakaotumiwa na jamii ya kisasa inayozungumza Kifon, tumeazimia kukusanya data zaidi katika uwanja wa mazungumzo ya kila siku kwa ajili ya utafiti huu. Kwa sababu ya ushirikiano mwingi na wazungumzaji wa lugha mbili Kifon-Kifaransa, waandishi wa habari na wanaisimu, tulikusanya nukuu za kila siku, methali na sentensi pamoja na tafsiri zake za Kifaransa. Baada ya hatua ya kukusanya, tulipata seti ya data yenye jozi 8074 za sentensi za Kifon-Kifaransa.

Mchakato wa kusafisha, ambao ulihusisha wazungumzaji wa lugha mbili wa Fon-Kifaransa, hasa ulijumuisha uchambuzi wa maana za kimuktadha za sentensi za Fon, na ukaguzi wa ubora wa tafsiri za Kifaransa. Katika visa vingi, ambapo tafsiri za Kifaransa zilikuwa mbaya kwelikweli, tulifanya marekebisho makubwa.

Uchunguzi mwingine mkubwa ulikuwa uwepo wa sentensi nyingi ndefu na ngumu. Ndipo ilipoanza wazo la kupanua seti ya data: tulikuwa tukigawanya, wakati inawezekana, sentensi za Fon kuwa maneno mafupi, huru, na yenye maana (usemi wa maneno 1-6), na kwa hiyo kuongeza tafsiri zao za Kifaransa. Mwishoni mwa mchakato huu, tulipata seti yetu ya mwisho ya data yenye jozi 25,383 za sentensi za Fon-Kifaransa. Majaribio, yaliyoelezwa katika makala hii, yalifanyika kwa kutumia seti ya mwisho ya data (Dossou et al., 2021).

Tunaamini kwa dhati kwamba kuwashirikisha wazungumzaji wa lugha mbili za Kifon-Kifaransa katika mchakato wa kusafisha kuliboresha sana ubora wa seti ya data. Kwa kweli, makosa mengi ya tafsiri ya awali yalipuuzwa na utokenishaji wa kawaida unaotegemea kanuni (kama WB, PhB na SU) na mbinu za usafi. Hata hivyo, kwa msaada wa maarifa ya lugha angavu au asilia ya wazungumzaji wa lugha mbili wa Fon-Kifaransa, makosa mengi yalirekebishwa. Hii inaonyesha umuhimu wa kuwa na wasemaji wa asili wa lugha za Afrika zenye rasilimali chache ili kusafisha na kutathmini seti ya data wakati wa hatua za awali za ukusanyaji wake.

## 6 Mbinu, Matokeo na Hitimisho

Katika sehemu hii, tunaelezea utekelezaji wa WB, PhB, SU, WEB na tunalinganisha matokeo ya modeli yetu ya NMT iliyofundishwa kwenye hizi kwa uchambuzi wetu.

## 6.1 Uundaji wa misamiati ya WB, PhB, SU na WEB

Kwa WB, tuligawanya sentensi kulingana na kitenganishi cha kawaida cha 'nafasi', kwa kutumia kitokenishaji cha maandishi cha TensorFlow-Keras, na kupata msamiati wa vipashio msingi (maneno) 7,845 na 8,756 vya Kifon na Kifaransa mtawalia.

Kwa PhB, tulitumia modeli ya IBM1 kutoka moduli ya nltk.translate.api ili kupatanisha na kutoa jozi zote zinazowezekana za sentensi. Jambo kuu tuliloona ni kwamba, baadhi ya jozi zilizozalishwa hazikuwa na maana ama hazikuwa zinalingana, lakini hatukujaribu kuzipanga upya ili kuona jinsi jozi zilizozalishwa, bila uingiliaji wa binadamu, zingeathiri ubora wa tafsiri. Kwa kufanya hivyo, tulipata msamiati wa vipashio msingi 10,576 na 11,724 vya Kifon na Kifaransa mtawalia (neno na semi).

Kwa SU tulitumia SubwordTextEncoder ya TensorFlow yenye ukubwa wa msamiati lengwa wa 8500, jambo ambalo lilisababisha ukubwa wa msamiati wa 7,952 na 8,116 kwa Fon na Kifaransa mtawalia. Kumekuwa na utafiti unaopendekeza kwamba kuna haja ya kurekebisha parameta juu pekee katika BPE – saizi ya msamiati lengwa – kwa sababu ingawa athari ya saizi ya msamiati kwenye ubora wa tafsiri ni ndogo kiasi kwa lugha zenye rasilimali nyingi (Haddow et al., 2018), misamiati mikubwa katika lugha zenye rasilimali chache mara nyingi husababisha vipashio vidogo vya marudio ya chini viwakilishwe kama vitengo vya atomiki wakati wa mafunzo, hivyo kuzuia uwezo wa kujifunza uwakilishi mzuri wa hali ya juu (Sennrich and Zhang, 2019a). Kwa utafiti wetu wa majaribio, hata hivyo hatukufanya urekebishaji wowote.

Ili kutekeleza WEB, tulizingatia semi za kipekee kama vitengo vya atomiki. Kwa kutumia hatua zilizoangaziwa kwa WEB katika sehemu ya 4, tulisimba vipashio hivyo vya msingi na kupata msamiati wa vipashio msingi 18,759 na 19,785 vya Kifon na Kifaransa (maneno na semi) vilivyotumika kwa mafunzo ya modeli.

p05-01.png

Jedwali 1: Matokeo ya majaribio ya mfumo wetu uliofunzwa kwenye WB, SU, PhB na WEB.

## 6.2 Ugawaji wa seti ya data, usanifu wa modeli na mafunzo.

Kutoka kwenye seti ya data, na kwa sababu ya kiasi cha data kitakachotumika kwa mafunzo, tulichagua kwa makini sentensi 155 mchanganyiko (fupi, ndefu na changamano) zinazowakilisha, yaani sentensi zilizotengenezwa kwa misemo (au maneno) 2 au zaidi, kama data ya majaribio; sentensi ambazo tunaamini zingepima uwezo wa modeli kutafsiri kwa usahihi misemo ya mpangilio wa maneno ya juu katika Fon. Asilimia 10 ya data ya mafunzo ilihifadhiwa kwa uthibitishaji.

Kwa mafunzo, tulitumia usanifu wa msingi wa kisimbuzi-kisimbuaji (Sutskever et al., 2014), unaoundwa na tabaka za kurudia za vitengo vilivyorekebishwa vilivyo na lango (GRUs) za mwelekeo 128 (Cho et al., 2014), pamoja na tabaka la upachikaji wa maneno la mwelekeo 256 na muundo wa uangalifu wa mwelekeo 10 (Bahdanau et al., 2015).

Tulifunza kwa ukubwa wa kundi wa 100, kiwango cha ujifunzaji cha 0.001 na epoki 500, tukitumia hasara ya uthibitishaji kufuatilia utendaji wa modeli. Mafunzo yalichukua vipindi vyote 500, huku hasara ikipungua kutoka kipindi kimoja hadi kingine. Tungependa kusisitiza kwamba ni baada ya epoki 500 tu, kwa vigezo vya juu vilivyotolewa, ndipo tulipata tafsiri muhimu na zenye maana.

Mchakato wote wa mafunzo ulichukua siku 14 kwenye GPU ya Tesla K80 yenye GB 16. Tulitathmini utendaji wa modeli zetu za NMT kwa kutumia vipimo vya SacreBleu (Post, 2018), METEOR (Banerjee na Lavie, 2005), CharacTER (TER) (Wang et al., 2016), na chrF (Popović, 2015).

## 6.3 Matokeo na hitimisho

Jedwali 1 na Jedwali 2 zinaonyesha kwamba modeli yetu ya msingi hufanya vizuri zaidi na PhB, na bora zaidi na WEB, katika suala la kipimo na ubora wa tafsiri. Ni muhimu kuzingatia kuwa ingawa alama za BLEU za PhB na WEB, zilizopunguzwa kwenye kazi ya Fr→Fon, alama za BLEU za WB na SU ziliongezeka kwenye kazi hiyo. Tunakisia kwamba huenda ikawa hivyo kwa sababu WB na SU viliboresha uelewevu wa modeli wa semi za Kifaransa zaidi ya Fon, wakithibitisha magunduzi ya (Abbott na Martinus, 2018), na (Ngo et al., 2019). Hii inathibitisha hoja yetu kwamba ili kusaidia mifumo ya NMT kutafsiri ALRLs vizuri zaidi, ni muhimu sana kuunda michakato ya utokenishaji inayotosha ambayo inaweza kuwakilisha na kusimba muundo na mofolojia yao vizuri zaidi.

p05-02.png

Jedwali 2: Tafsiri za modeli kwa WB, PhB, SU na WEB

Hii ni mradi wa majaribio na kuna nafasi ya kuchunguzwa zaidi kwa kuboresha WEB. Tunafanya pia kazi ya kuunganisha WEB na SU iliyoboreshwa, ili kupata manufaa ya pande zote mbili. Kwa mfano, Sennrich na Zhang (2019b) na Sennrich et al. (2017) wamebainisha umuhimu wa kurekebisha ukubwa wa kamusi ya BPE hasa katika mazingira yenye rasilimali chache. Kwa kuwa hakukuwa na urekebishaji katika jaribio letu, si wazi kama SU ingeweza kutumika kwa njia hiyo ili kusababisha utendaji bora. Pili, tunafanya kazi ya kutoa majukwaa ili huduma ya tafsiri itumike. Tunaamini kwamba itakuwa njia nzuri ya kukusanya data zaidi na kuendelea daima kuboresha utendaji wa modeli.

## 7 Shukrani

Tungependa kuwashukuru wafafanuzi waliosaidia kupata seti bora ya data iliyotumiwa katika uchunguzi huu: hii inatia ndani hasa Fabroni Bill Yoclounon, na Ricardo Ahounvlame. Pia tungependa kuwashukuru wakaguzi kwa maoni yao yenye kujenga, na Julia Kreutzer kwa msaada na ushauri.

## Maelezo

1 https://www.nltk.org/)

2 https://www.tensorflow.org/api_docs/python/tf/keras/preprocessing/text/Tokenizer

3 https://www.nltk.org/api/nltk.translate.html

4 https://www.tensorflow.org/datasets/api_docs/python/tfds/deprecated/text/SubwordTextEncoder

## Marejeo

Jade Z. Abbott and Laura Martinus. 2018. Towards neural machine translation for african languages. CoRR, abs/1811.05467.

Dzmitry Bahdanau, Kyunghyun Cho, and Yoshua Bengio. 2015. Neural machine translation by jointly learning to align and translate. In 3rd International Conference on Learning Representations, ICLR 2015, San Diego, CA, USA, May 7-9, 2015, Conference Track Proceedings.

Satanjeev Banerjee and Alon Lavie. 2005. METEOR: An automatic metric for MT evaluation with improved correlation with human judgments. In Proceedings of the ACL Workshop on Intrinsic and Extrinsic Evaluation Measures for Machine Translation and/or Summarization, pages 65–72, Ann Arbor, Michigan. Association for Computational Linguistics.

Elan van Biljon, Arnu Pretorius, and Julia Kreutzer. 2020. On optimal transformer depth for low-resource language translation. In Proceedings of the International Conference on Learning Representations, https://arxiv.org/abs/2004.04418.

Franck Burlot and François Yvon. 2018. Using monolingual data in neural machine translation: a systematic study. In Proceedings of the Third Conference on Machine Translation: Research Papers, pages 144–155, Belgium, Brussels. Association for Computational Linguistics.

Hounkpati B.C. Capo. 2010. A Comparative Phonology of Gbe. De Gruyter Mouton, Berlin, Boston.

Kyunghyun Cho, Bart van Merrienboer, Çaglar Gülçehre, Fethi Bougares, Holger Schwenk, and Yoshua Bengio. 2014. Learning phrase representations using RNN encoder-decoder for statistical machine translation. CoRR, abs/1406.1078.

Noa P. Cruz Díaz and Manuel Maña López. 2015. An analysis of biomedical tokenization: Problems and strategies. In Proceedings of the Sixth International Workshop on Health Text Mining and Information Analysis, pages 40–49, Lisbon, Portugal. Association for Computational Linguistics.

Bonaventure F. P. Dossou and Chris C. Emezue. 2020. Ffr v1.0: Fon-french neural machine translation. In Proceedings of the AfricanNLP Workshop, International Conference on Learning Representations, arXiv:arXiv:2003.12111.

Bonaventure F. P. Dossou, Fabroni Yoclounon, Ricardo Ahounvlamè, and Chris Emezue. 2021. Fon french daily dialogues parallel data.

Philip Gage. 1994. A new algorithm for data compression. C Users J., 12(2):23–38.

Jiatao Gu, Hany Hassan, Jacob Devlin, and Victor O.K. Li. 2018. Universal neural machine translation for extremely low resource languages. In Proceedings of the 2018 Conference of the North American Chapter of the Association for Computational Linguistics: Human Language Technologies, Volume 1 (Long Papers), pages 344–354, New Orleans, Louisiana. Association for Computational Linguistics.

Barry Haddow, Nikolay Bogoychev, Denis Emelin, Ulrich Germann, Roman Grundkiewicz, Kenneth Heafield, Antonio Valerio Miceli Barone, and Rico Sennrich. 2018. The university of Edinburgh's submissions to the WMT18 news translation task. In Proceedings of the Third Conference on Machine Translation: Shared Task Papers, pages 399–409, Belgium, Brussels. Association for Computational Linguistics.

Ying He and Mehmet Kayaalp. 2006. A Comparison of 13 Tokenizers on MEDLINE.

Vu Cong Duy Hoang, Philipp Koehn, Gholamreza Haffari, and Trevor Cohn. 2018. Iterative back-translation for neural machine translation. In Proceedings of the 2nd Workshop on Neural Machine Translation and Generation, pages 18–24, Melbourne, Australia. Association for Computational Linguistics.

Pratik M. Joshi, Sebastin Santy, Amar Budhiraja, Kalika Bali, and Monojit Choudhury. 2020. The state and fate of linguistic diversity and inclusion in the nlp world. ArXiv, abs/2004.09095.

Bryan Jurish and Kay-Michael Würzner. 2013. Word and sentence tokenization with hidden markov models. J. Lang. Technol. Comput. Linguistics, 28:61–83.

Alina Karakanta, Jon Dehdari, and Josef Genabith. 2018. Neural machine translation for low-resource languages without parallel corpora. Machine Translation, 32(1-2):167-189.

Dominik Machácek, Jonás Vidra, and Ondrej Bojar. 2018. Morphological and language-agnostic word segmentation for NMT. CoRR, abs/1806.05482.

Andrei Mikheev. 2000. Tagging sentence boundaries. In Proceedings of the 1st North American Chapter of the Association for Computational Linguistics Conference, NAACL 2000, page 264–271, USA. Association for Computational Linguistics.

Thi-Vinh Ngo, Thanh-Le Ha, Phuong-Thai Nguyen, and Le-Minh Nguyen. 2019. Overcoming the rare word problem for low-resource language pairs in neural machine translation. In Proceedings of the 6th Workshop on Asian Translation, pages 207–214, Hong Kong, China. Association for Computational Linguistics.

Iroro Orife, Julia Kreutzer, Blessing Sibanda, Daniel Whitenack, Kathleen Siminyu, Laura Martinus, Jamiil Toure Ali, Jade Abbott, Vukosi Marivate, Salomon Kabongo, Musie Meressa, Espoir Murhabazi, Orevaoghene Ahia, Elan van Biljon, Arshath Ramkilowan, Adewale Akinfaderin, Alp Öktem, Wole Akin, Ghollah Kioko, Kevin Degila, Herman Kamper, Bonaventure Dossou, Chris Emezue, Kelechi Ogueji, and Abdallah Bashir. 2020. Masakhane – machine translation for africa.

Maja Popović. 2015. chrF: character n-gram F-score for automatic MT evaluation. In Proceedings of the Tenth Workshop on Statistical Machine Translation, pages 392–395, Lisbon, Portugal. Association for Computational Linguistics.

Matt Post. 2018. A call for clarity in reporting BLEU scores. In Proceedings of the Third Conference on Machine Translation: Research Papers, pages 186–191, Belgium, Brussels. Association for Computational Linguistics.

Adithya Renduchintala, Pamela Shapiro, Kevin Duh, and Philipp Koehn. 2018. Character-aware decoder for neural machine translation. CoRR, abs/1809.02223.

Michael D. Riley. 1989. Some applications of tree-based modelling to speech and language. In Proceedings of the Workshop on Speech and Natural Language, HLT '89, page 339–352, USA. Association for Computational Linguistics.

Rico Sennrich, Alexandra Birch, Anna Currey, Ulrich Germann, Barry Haddow, Kenneth Heafield, Antonio Valerio Miceli Barone, and Philip Williams. 2017. The university of Edinburgh's neural MT systems for WMT17. In Proceedings of the Second Conference on Machine Translation, pages 389–399, Copenhagen, Denmark. Association for Computational Linguistics.

Rico Sennrich, Barry Haddow, and Alexandra Birch. 2015. Neural machine translation of rare words with subword units. CoRR, abs/1508.07909.

Rico Sennrich, Barry Haddow, and Alexandra Birch. 2016a. Improving neural machine translation models with monolingual data. In Proceedings of the 54th Annual Meeting of the Association for Computational Linguistics (Volume 1: Long Papers), pages 86–96, Berlin, Germany. Association for Computational Linguistics.

Rico Sennrich, Barry Haddow, and Alexandra Birch. 2016b. Neural machine translation of rare words with subword units. In Proceedings of the 54th Annual Meeting of the Association for Computational Linguistics (Volume 1: Long Papers), pages 1715–1725, Berlin, Germany. Association for Computational Linguistics.

Rico Sennrich and Biao Zhang. 2019a. Revisiting low-resource neural machine translation: A case study. In Proceedings of the 57th Annual Meeting of the Association for Computational Linguistics, pages 211–221, Florence, Italy. Association for Computational Linguistics.

Rico Sennrich and Biao Zhang. 2019b. Revisiting low-resource neural machine translation: A case study. CoRR, abs/1905.11901.

Ilya Sutskever, Oriol Vinyals, and Quoc V. Le. 2014. Sequence to sequence learning with neural networks. CoRR, abs/1409.3215.

Ashish Vaswani, Noam Shazeer, Niki Parmar, Jakob Uszkoreit, Llion Jones, Aidan N. Gomez, Lukasz Kaiser, and Illia Polosukhin. 2017. Attention is all you need. CoRR, abs/1706.03762.

Weiyue Wang, Jan-Thorsten Peter, Hendrik Rosendahl, and Hermann Ney. 2016. CharacTer: Translation edit rate on character level. In Proceedings of the First Conference on Machine Translation: Volume 2, Shared Task Papers, pages 505–510, Berlin, Germany. Association for Computational Linguistics.

Jiajun Zhang and Chengqing Zong. 2016. Exploiting source-side monolingual data in neural machine translation. In Proceedings of the 2016 Conference on Empirical Methods in Natural Language Processing, page 1535, Austin, Texas. Association for Computational Linguistics.
