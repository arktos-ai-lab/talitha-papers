> Machine translation (sw) of "AfriNLLB: Efficient Translation Models for African Languages" by Yasmin Moslem, Aman Kassahun Wassie, Amanuel Gizachew Abebe, https://aclanthology.org/2026.africanlp-main.30/, licensed Creative Commons Attribution 4.0 International (https://creativecommons.org/licenses/by/4.0/). Translation by Ernst van Gassen (Arktos AI Lab), made with open models (fix-deepseek-v4-pro, glossary, madlad-7b, opus-mt, qwen3.6-27b, rescue-deepseek-v4-pro); checked against the original by automated review, and sentences with errors were replaced by another open-model translation; not reviewed by a human; changes were made.

## AfriNLLB: Mifumo ya Tafsiri ya Ufanisi kwa Lugha za Afrika

Yasmin Moslem, Aman Kassahun Wassie, Amanuel Gizachew Abebe

**Taasisi**  
Yasmin Moslem*  
Aman Kassahun Wassie*  
Amanuel Gizachew Abebe*  
ADAPT Centre  
African Institute for  
Shaggar Institute of  
Trinity College Dublin  
Mathematical Sciences (AIMS)  
Technology (SIT)  
Dublin, Ireland  
Addis Ababa, Ethiopia  
Shaggar city, Ethiopia  
  
  


## Muhtasari

Katika kazi hii, tunawasilisha AfriNLLB, mfululizo wa mifano nyepesi kwa ajili ya tafsiri ya ufanisi kutoka na katika lugha za Afrika. AfriNLLB inasaidia jozi 15 za lugha (mielekeo 30 ya tafsiri), ikijumuisha Kiswahili, Kihausa, Kiyoruba, Kiamhari, Kisomali, Kizulu, Kilingala, Kiafrikana, Kiwolofu, na Kiarabu cha Misri, pamoja na lugha nyingine rasmi za Umoja wa Afrika kama vile Kiarabu (MSA), Kifaransa, Kireno, na Kihispania. Data yetu ya mafunzo inajumuisha tafsiri ya pande zote mbili kati ya Kiingereza na lugha 13, na kati ya Kifaransa na lugha mbili (Kilingala na Kiwolof).

AfriNLLB mifano inategemea NLLB-200 600M, ambayo tunakandamiza kwa kutumia upogoaji wa tabaka kwa kurudia na quantization. Tunaboresha mifano iliyopunguzwa kwenye korasi sambamba tulizochagua kwa uangalifu kwa ajili ya lugha za Afrika, tukitumia distillation ya maarifa kutoka kwa mfano mkubwa wa mwalimu. Kazi yetu inalenga kuruhusu utekelezaji wa ufanisi wa mifano ya tafsiri kwa lugha za Afrika katika mazingira yenye rasilimali chache.

Matokeo ya tathmini yeto yanaonyesha kuwa mifano ya AfriNLLB inafikia utendaji unaolingana na kiwango cha msingi wakati ikiwa haraka zaidi kwa kiasi kikubwa. Tunatoa matoleo mawili ya mifano ya AfriNLLB, toleo la Transformers linaloruhusu uboreshaji zaidi na toleo la CTranslate2 kwa makisio yenye ufanisi. Zaidi ya hayo, tunatoa data zote za mafunzo tulizotumia kwa urekebishaji wa kiwango cha msingi na mifano iliyokatwa ili kuwezesha utafiti zaidi.

## 1 AfriNLLB: Historia na motisha

Afrika ni bara lenye utajiri wa lugha, na zaidi ya lugha asilia 2,000 (Grimes, 1996; Heine na Nurse, 2000). Ingawa lugha za Afrika zina mamilioni ya wasemaji wa asili, wengi wao ni lugha zenye rasilimali chache (Azime et al., 2024; Wassie, 2024; Adelani et al., 2025b; Farouq et al., 2025; Ojo et al., 2025). Hii inasababisha uhaba wa seti za data na miundo ya Kiafrika kwa kazi mbalimbali za uchakataji wa lugha asilia, ikiwemo tafsiri ya mashine (MT). Kwa kuwa rasilimali za MT kwa lugha za Afrika zimesambazwa katika vyanzo vingi, kukusanya rasilimali hizi kwa ajili ya kurekebisha mifano ya chanzo wazi ni ghali na kunyonya muda. Zaidi ya hayo, kutoa msaada wa tafsiri kwa wasemaji wa lugha hizi zenye rasilimali chache katika sekta za serikali na afya bado ni changamoto kubwa (Anastasopoulos et al., 2020; Wassie et al., 2025).

AfriNLLB inalenga kuziba pengo hili kwa kutoa mifano bora ya tafsiri na data zoezi zilizoratibiwa.<sup>1,2</sup> Uchaguzi wa lugha kwa AfriNLLB ulizingatia mambo kadhaa, ikiwemo idadi ya wazungumzaji asilia barani Afrika na upatikanaji wa seti za data. Miundo ya AfriNLLB inategemea NLLB-200 (Costa-jussà et al., 2022), na inasaidia jozi 15 za lugha (mielekeo 30 ya tafsiri), ikijumuisha lugha 10 asilia za Kiafrika: Kiswahili, Kihausa, Kiyoruba, Kiamhara, Kisomali, Kizulu, Kilingala, Kiafrikana, Kiwolofu, na Kiarabu cha Kimisri (cf. Jedwali 1). Zaidi ya hayo, tunajumuisha lugha 5 rasmi za Umoja wa Afrika, yaani Kiarabu (MSA), Kiingereza, Kifaransa, Kireno, na Kihispania. Kwa kuwa lugha kadhaa za Afrika hushiriki baadhi ya msamiati na lugha hizi kutokana na mawasiliano ya kihistoria, mifano ya lugha nyingi inaweza kutumia mwingiliano huu wa lugha kupitia kuhamisha mafunzo kutoka lugha zenye rasilimali nyingi ili kuboresha utendaji wa lugha zenye rasilimali chache (Liu et al., 2020; Fan et al., 2021).

AfriNLLB ni mfululizo wa mifano ya chanzo wazi yenye ufanisi kwa lugha nyingi za Afrika, inayotokana na malengo mengi:

Kukusanya na kuratibu seti za data za mafunzo ya lugha mbili kwa lugha za Afrika

Kujenga mifano nyepesi ya MT iliyobobea katika kutafsiri lugha za Afrika, kwa kutumia mbinu za kubana kama vile upogoaji na ukadirishaji wa viwango

p02-01.png

Jedwali 1: Lugha za Afrika katika AfriNLLB

p02-02.png

Jedwali la 2: Lugha zisizo za asili katika AfriNLLB

Kufungua chanzo kwa msimbo, data ya mafunzo, na mifano tuliyotengeneza

Kugawana mbinu zetu na masomo tuliyopata ili kurahisisha kazi za siku zijazo katika eneo hili

## 2 Data

Tunatumia uboreshaji wa hatua nyingi kabla na baada ya kukata modeli. Kwanza, tunaboresha msingi wa NLLB-200 600M ili kuboresha utendaji kwa lugha za Afrika. Baadaye, tunaboresha tena modeli zilizokatwa ili kurejesha utendaji wa tafsiri. Kwa madhumuni haya, tunakusanya seti za data hasa katika lugha za Kiafrika (Kiswahili, Kihausa, Kiyoruba, Kiamhara, Kisomali, Kizulu, Kilingala, Kiafrikana, Kiwolofu, na Kiarabu cha Misri) na lugha chache muhimu zenye rasilimali nyingi (Kiarabu (MSA), Kifaransa, Kihispania, Kireno).

## 2.1 Vyanzo vya Data

Tunakusanya seti za data hasa kutoka OPUS (Tiedemann, 2012) na Hugging Face (Lhoest et al., 2021), pamoja na data ya ziada kutoka GitHub na vyanzo vingine vya umma vinavyopatikana mtandaoni. Hii inasababisha jumla ya sampuli milioni 1.2 kwa jozi 11 za lugha za Afrika (9 kutoka/kwa Kiingereza, na 2 kutoka/kwa Kifaransa). Kwa lugha zenye rasilimali nyingi (Kiarabu, Kifaransa, Kihispania, Kireno), tunalenga kukusanya tu 1.5M kwa usindikaji, kuchuja data, na kisha kuchagua 200k kutoka kila jozi ya lugha kwa mafunzo. Jedwali 3 linafupisha data kabla na baada ya kuchujwa, wakati Jedwali 6 linaelezea kwa undani vyanzo vya data.

## 2.2 Usindikaji wa Data

Ili kuhakikisha ubora wa data, tunachakata seti za data katika mnyororo wa hatua nne: (i) uchujaji kulingana na kanuni, (ii) utambuzi wa lugha, (iii) uchujaji wa semantiki, na (iv) makadirio ya ubora. Wakati uchujaji kulingana na kanuni unatumia kanuni zilizobainishwa, hatua nyingine za mnyororo hutumia mfumo wa kutoa alama na kuchuja data kulingana na kizingiti. Tulifanya majaribio na thamani tofauti za kizingiti na tuligundua kuwa 0.6 ni chaguo la kutosha.

Uchujaji kulingana na kanuni unahusisha kuondoa nakala zinazorudiwa, kufuta sehemu tupu, na kuondoa lebo za HTML. Pia tunachuja jozi za sentensi zenye urefu wa chini ya 3 au zaidi ya herufi 200. Zaidi ya hayo, ili kuepuka sehemu zisizolingana, tunafuta jozi za tafsiri zinazozidi uwiano wa urefu wa chanzo-lengwa wa 2x.

Ugunduzi wa lugha hutupa sehemu ambazo hazina uwezekano wa kuwa katika lugha inayotarajiwa. Tunatumia mifano miwili ya kugundua lugha, AfroLID (Adebara et al., 2022) kwa lugha za Afrika na fastText (Joulin et al., 2017) kwa lugha zingine.

Uchujaji wa semantiki hutathmini jozi za tafsiri kwa alama za ulinganifu wa cosine zinazotokana na mifano ya upachikaji wa sentensi, kwa kutumia maktaba ya SentenceTransformers (Reimers na Gurevych, 2019). Ili kushughulikia lugha zote, tunatumia mifano tofauti ya upachikaji inayotegemea msaada wa lugha. Tunatumia DistilUSE (Reimers na Gurevych, 2020; Yang et al., 2020) kwa jozi zote za lugha zenye rasilimali nyingi na LaBSE (Feng et al., 2022) kwa Lugha za Afrika. Tunatumia uchujaji wa kisemantiki kwa lugha zote isipokuwa Lingala kwa kuwa hatukuweza kupata modeli ya upachikaji inayoiunga mkono.

Makadirio ya ubora ni hatua ya mwisho ya mchakato wa kuchuja, ambapo tunatumia tathmini ya tafsiri isiyohusisha marejeo na kuondoa sehemu ambazo ni chini ya kizingiti. Sisi hutumia COMET (Rei et al., 2020) kwa lugha zenye rasilimali nyingi, na mfano wa Masakhane wa AfriCOMET-QE-STL (Wang et al., 2024) kwa lugha za Afrika.

Baada ya kuchakata seti ya data kwa makini, tunaunganisha seti za data na kuondoa makopio ya seti ya data iliyounganishwa ili kuepuka kurudia kwa habari kutoka vyanzo tofauti. Hatimaye tulikuwa na jumla ya 6.4M. Hata hivyo, ili kupunguza kutokuwa na usawa wa data, tulipunguza lugha zenye rasilimali nyingi hadi 200k tu kwa kila jozi ya lugha. Hii inatoa jumla ya sampuli 1.6M (sampuli 3.2M za mwelekeo mbili, baada ya kugeuza seti ya data), ambazo tunatumia kwa mafunzo. Ukubwa wa seti ya data kwa kila mwelekeo wa lugha unatajwa kwenye Jedwali 3, na unaelezewa kwa undani kwenye Jedwali 6.

## 2.3 Uthibitisho na Mtihani Data

Tunatumia Flores200<sup>3</sup> (Costa-jussà et al., 2022) kwa uthibitisho na mtihani, kwa kuwa inashughulikia lugha zote katika majaribio yetu. Tunatumia sehemu ya dev (sehemu 997) ya Flores200 kwa uthibitisho wakati wa mafunzo, na kwa tathmini ya umuhimu wa tabaka kama sehemu ya kupunguza tabaka kwa mzunguko (angalia Sehemu 3), na tunatumia sehemu ya devtest (sehemu 1,012) kwa jaribio na tathmini ya mifano yetu.

p03-01.png

Jedwali 3: Ukubwa wa korasi sambamba kabla na baada ya usindikaji kutoka na kuingia kwa Kiingereza na Kifaransa. Kwa kuwa data zote zimepinduliwa ili kuunda mwelekeo mbadala wa tafsiri, ukubwa wa seti ya data ya mwisho umeongezeka maradufu.

## 3 Mbinu

Katika majaribio yetu, tunatumia upogoaji wa tabaka kwa kurudia kwa mfano wa NLLB-200 600M baada ya uboreshaji wake kwenye seti ya data ya mafunzo. Njia hii inatambua na kuondoa tabaka zinazochangia kidogo kwa ubora wa tafsiri, tabaka moja kwa wakati. Mifano iliyopogolewa kutokana na mchakato huu kisha hufanyiwa uboreshaji tena ili kurejesha sehemu kubwa ya ubora wa tafsiri wa mfano wa msingi. Mifumo inayotokana ni ndogo na haraka zaidi huku ikiweza kudumisha au kushinda ubora wa mfumo wa msingi. Pointi zifuatazo zinaeleza mchakato huo kwa undani.

Tathmini ya umuhimu ya tabaka: Tunafanya tathmini ya umuhimu wa tabaka kwa kupima utendaji wa tafsiri bila kila tabaka. Katika mbinu hii ya uchoyo ya kupogoa tabaka (Peer et al., 2022; Rostami and Dousti, 2024; Moslem et al., 2025; Moslem, 2025), ili kupogoa tabaka n + 1, ni lazima tabaka moja tu bora la kupogoa liongezwe kwenye suluhisho linalojulikana tayari la kupogoa tabaka n. Baada ya kutambua na kuondoa tabaka lenye umuhimu mdogo zaidi, tunarudia tathmini ya umuhimu wa tabaka kwenye tabaka zilizobaki hadi kufikia lengo letu la kukata n. Tunaona kwamba ingawa kuondoa baadhi ya tabaka za mfano (k.m. tabaka ya kwanza au ya mwisho) kunapunguza kwa kiasi kikubwa utendaji wa tafsiri, nyingine husababisha kushuka kidogo tu kwa utendaji. Kufuata Moslem (2025), tunatumia kipimo cha chrF++ kwa ajili ya tathmini ya umuhimu wa tabaka kwa ufanisi na ubora bora zaidi. Tunatumia sehemu ya seti ya uthibitisho ya seti ya data ya Flores200, hasa pale ambapo lugha za Afrika ndizo lengwa, ili kuboresha ubora wa tafsiri yao. Wakati ujao, tunapanga kutumia njia zote mbili.

Upogoaji wa tabaka: Tunapogoa kwa kurudia tabaka moja ya kifumbuzi kwa wakati mmoja, tukichagua tabaka ambayo kuondolewa kwake kuna athari hasi ndogo zaidi kwa ubora wa tafsiri, ikipimwa kwa alama za chrF++. Katika kila marudio, tunatathmini utendaji wa utafsiri wa modeli iliyopogolewa kwenye kipande cha uthibitishaji cha seti ya data ya Flores200, baada ya kuondoa kila tabaka linalozingatiwa. Tabaka ambayo kuondolewa kwake kunatoa utendaji bora zaidi hatimaye hukatwa. Mchakato huu unaendelea hadi idadi iliyowekwa mapema ya tabaka (tabaka 4, 6, au 8) zimeondolewa. Kwa kuondoa tabaka muhimu kidogo, mbinu hii inayoongozwa na utendaji inazalisha mfano mdogo zaidi ambao unaweza kuboreshwa zaidi ili kurejesha ubora wa tafsiri ya mfano wa awali. Pia tulifanya majaribio ya kupogoa tabaka za kati na tukagundua kuwa upogoaji wa tabaka kwa kurudia hutoa matokeo bora zaidi (angalia Sehemu 4.1).

p04-01.png

Jedwali la 4: Utendaji Wastani kwa Mwelekeo wa Tafsiri. Kategoria en ↔ xx inajumuisha jozi 13 za lugha (mielekeo 26 ya tafsiri), huku kategoria fr ↔ xx ikijumuisha jozi 2 za lugha kwa ajili ya Lingala na Wolof (mielekeo 4 ya tafsiri). Miundo iliyokatwa ina kasi inayozidi hadi asilimia 20 ya muundo msingi bila ukadirishaji, na asilimia 57 kwa kutumia ukadirishaji wa float16. Ingawa ina ufanisi zaidi, ubora wa tafsiri wa miundo iliyobanwa unalinganishwa na ule wa muundo wa NLLB-200 uliorekebishwa. Jedwali la 5 linafafanua matokeo ya majaribio.

Uboreshaji: Tunatumia uboreshaji wa hatua nyingi. Kwanza, tunaboresha muundo wa msingi wa NLLB-200 kwenye seti ya data ya mafunzo ili kuboresha ubora wake kwa lugha za Afrika. Kwa kuwa kukata modeli zilizoboreshwa husababisha kupungua kwa utendaji, hatua ya kukata inafuatwa na uboreshaji wa modeli iliyokatwa kwa kipindi 1 kwa kutumia seti ya data ya mafunzo (angalia Sehemu 2). Wakati wa mafunzo, tunatumia kiwango cha kujifunza cha 5e-5, ukubwa wa kundi wa 8, hatua za mkusanyiko wa gradienti za 4, na kusimamishwa mapema kwa thamani ya subira ya mikimbio 10 ya tathmini. Tathmini hutokea kila hatua 1000 za mafunzo. Mfano wa mwisho uliohifadhiwa ndio mfano bora kulingana na alama ya hasara ya tathmini. Mafunzo yanafanyika kwenye GPU moja ya A40 48GB. Tunatumia mfumo wa Transformers<sup>4</sup> (Wolf et al., 2020) kwa mafunzo. Kama inavyoonyeshwa na Jedwali 4, hatua hii ya uboreshaji imefanikiwa kurejesha ubora wa tafsiri wa mfano wa msingi.

Knowledge distillation: Ili kuboresha ubora wa mifano yetu, tunatumia knowledge distillation ya kiwango cha mlolongo (Kim na Rush, 2016; Crego na Senellart, 2016; Gandhi et al., 2023), ambapo mfano wa mwanafunzi unafanyiwa uboreshaji kwa mchanganyiko wa data halisi na data sintetiki iliyotengenezwa na mfano wa mwalimu kwa seti ileile ya data ya mafunzo. Katika hali hii, mfano wa mwalimu ni msingi wa NLLB-200 3.3B huku wanafunzi wakiwa ni msingi wa NLLB-200 600M na kisha mifano iliyopogolewa kulingana na toleo letu lililorekebishwa kwa undani. Baada ya kutengeneza data, tunachuja kwa kuondoa nakala zinazofanana kabisa (ulinganisho kamili upande wa lengo wa data halisi), na tunafuata mchakato wa kuchuja tunaoitumia kuchakata data ya awali ya mafunzo (angalia Sehemu 2). Data ya "distillation" ya maarifa baada ya kuchujwa ni visehemu 568k vya lugha za Afrika.

## 4 Tathmini na Matokeo

Kwa makisio, tunatumia CTranslate2<sup>5</sup> (Klein et al., 2020), ikiwa na ukubwa wa boriti wa 3 na ukubwa wa kundi wa vipashio msingi 1024, kwenye GPU ya A40 48GB.

Ili kutathmini mifumo yetu, tulikokotoa BLEU (Papineni et al., 2002), chrF++ (Popović, 2017), kama inavyotekelezwa katika maktaba ya sacreBLEU<sup>6</sup> (Post, 2018). Kwa tathmini ya semantiki, tunatumia AfriCOMET (Wang et al., 2024) kwa lugha za Afrika, na COMET (Rei et al., 2020) kwa Kiarabu na lugha za Ulaya.<sup>7</sup>

Mchakato wa kukata tabaka kwa mizunguko ya tabaka 4 za decoder ulitengeneza mfumo wa 548M ambao ni 23% wa haraka wastani kuliko msingi. Zaidi ya hayo, uharibifu wa ubora unaosababishwa na ukataji umepunguzwa kwa njia ya uboreshaji na distillation ya maarifa. Kama ilivyothibitishwa na Jedwali 4 na kuelezewa kwa undani na Jedwali 7, kwa mwisho wa mchakato, mfano uliopunguzwa ulikuwa ukiweza kurejesha sehemu kubwa ya ubora wa tafsiri wa mfano wa msingi. Zaidi ya hayo, quantization (float16) ya mfano uliokatwa matawi iliboresha zaidi utendaji wa makisio, na kuufanya mfano kuwa 57% haraka kuliko wa msingi.

## 4.1 Utafiti wa Uondoshaji

Katika utafiti huu wa ablation, tunalinganisha hali tatu: (i) kuondoa tabaka za kati<sup>8</sup> badala ya kuamua kwa kurudia tabaka za kuondoa kulingana na tathmini ya umuhimu wa tabaka (rej. Sehemu ya 3), (ii) kupogoa tabaka za kisimbuzi na kifumbuzi badala ya kupogoa tabaka za kifumbuzi pekee, na (iii) kupogoa thamani mbalimbali za tabaka za kifumbuzi, yaani tabaka 4, 6, na 8.

Tunaona kuwa upogoaji wa tabaka kwa kurudia unafanya vizuri zaidi kuliko upogoaji wa tabaka za kati katika hali zote mbili za kuondoa tabaka za kifumbuzi pekee au tabaka za kisimbuzi na kifumbuzi pamoja. Uboreshaji baada ya kupogoa ni muhimu katika hali zote, kwani unapunguza athari ya upogoaji kwenye utendaji. Kielelezo 1 kinaonyesha mifano minne iliyopogolewa, kabla na baada ya uboreshaji:

Middle pruning, 4 decoder layers (Mid 548M)

Middle pruning, 4 encoder layers and 4 decoder layers (Mid 498M)

Iterative pruning, 4 decoder layers (Iter 548M)

Iterative pruning, 4 encoder layers and 4 decoder layers (Iter 498M)

Inapokuja suala la kuondoa tabaka za encoder pamoja na tabaka za decoder, si wazi kwa kiwango gani hii inaathiri ubora. Waziwazi, kuondoa tabaka za encoder kunapunguza zaidi ukubwa wa mfano, ambayo inaweza kusababisha kupungua kwa utendaji. Kubakiwa kwa tabaka za encoder kamili kilipendekezwa na kazi za awali kuhusu sauti (Gandhi et al., 2023; Moslem, 2025), jambo linaloweka swali la kama dhana hiyo inatumika pia kwa mifumo ya encoder-decoder inayotegemea maandishi kama vile NLLB-200. Tunalenga kuchunguza hili zaidi katika kazi za siku zijazo.

Zaidi ya hayo, tulichunguza kwa kina athari ya kuweka tabaka zote 12 za encoder kamili wakati wa kuondoa idadi tofauti za tabaka za decoder kwa mfululizo. Tulifanya majaribio na mipangilio mitatu ya kukata, tukiondoa tabaka 4, 6, au 8 za decoder, na kusababisha mifumo yenye tabaka 12 za encoder na tabaka 8, 6, au 4 za decoder, mtawalia. Kama ilivyoonyeshwa katika Kielelezo 2 na Kielelezo 3, athari ya idadi ya tabaka za dekodi zilizoondolewa hutofautiana kati ya jozi za lugha, ingawa kuondoa hadi tabaka 6 (50%) hutoa matokeo sawa au bora ikilinganishwa na msingi wa NLLB-200 600M, shukrani kwa uboreshaji kabla na baada ya kukata. Jedwali 5 linaeleza zaidi matokeo ya utendaji kwa mujibu wa ubora wa tafsiri na kasi ya makisio.

p05-01.png

Kielelezo 1: Ulinganisho wa Ubora na Ufanisi. Miundo iliyopogolewa kwa kurudia inaonyesha uwiano bora wa kasi na ubora ikilinganishwa na vibadala vilivyopogolewa katikati. Miundo ya 548M inajumuisha tabaka 12 za kisimbuzi na tabaka 8 za kifumbuzi (yaani, tabaka 4 za kifumbuzi zimepogolewa), huku miundo ya 498M ikijumuisha tabaka 8 za kisimbuzi na tabaka 8 za kifumbuzi (yaani, tabaka 8 zimepogolewa, 4 kutoka kisimbuzi na 4 kutoka kifumbuzi). Chati inaripoti wastani wa alama za chrF++ katika jozi zote za lugha kabla na baada ya uboreshaji wa miundo iliyopogolewa.

## 5 Hitimisho na Kazi za Baadaye

Katika kazi hii, tuliwasilisha AfriNLLB, miundo nyepesi kwa lugha za Afrika, inayofikia zaidi ya 20–50% ya mafanikio ya utendaji wa makisio ikilinganishwa na msingi wake NLLB-200 600M. Tunatoa modeli zenye ukubwa mbalimbali ili zikidhi mahitaji mbalimbali.

Tumeonyesha kwamba upogoaji wa tabaka kwa kurudia ni mbinu madhubuti ya kubana modeli huku tukihifadhi ubora wa tafsiri. Mbinu hii inategemea tathmini ya umuhimu wa tabaka, ikifuatiwa na kurekebisha kwa makini kwenye dataset ya ukubwa wa wastani. Mchakato huu wa kupogoa tabaka kwa kurudia unapunguza ukubwa wa mfano na kuongeza kasi ya makisio. Tunafungua kwa umma miundo na data za AfriNLLB. Zaidi ya hayo, ili kuhakikisha uzalishaji tena, tunafanya msimbo wote wa usindikaji na mafunzo upatikane kwa umma.

Katika matoleo ya baadaye ya AfriNLLB, tuna mpango wa kuongeza lugha zaidi. Maelekezo ya utafiti ni pamoja na kuchunguza mbinu za ujalizaji data mbali na knowledge distillation, kama vile tafsiri-nyuma. Zaidi ya hayo, tunapanga kupanua njia yetu hadi miundo mingine, kama vile modeli kubwa za lugha za autoregressive na modeli za encoder pekee.

Tunatumaini kwamba kwa kutoa mifano ya AfriNLLB, data zoezi, na msimbo, tutawezesha utafiti zaidi juu ya lugha za Afrika, na kusaidia jamii ya Afrika duniani kote.

## Maelezo

1 https://github.com/AfriNLP/AfriNLLB

2 https://hf.co/collections/AfriNLP/afrinllb

* Mchango sawa

3 https://hf.co/datasets/facebook/flores

4 https://github.com/huggingface/transformers

5 https://github.com/OpenNMT/CTranslate2

6 https://github.com/mjpost/sacrebleu

7 Hasa, tulitumia mfano wa "africomet-mtl" kwa AfriCOMET na mfano wa "wmt22-comet-da" kwa COMET.

8 Kwa ukataji wa tabaka za katikati, tunaondoa tabaka 4 hadi 7 zikiwemo.

p09-01.png

p09-02.png

Kielelezo 2: Utendaji wa tafsiri (chrF++) kutoka Kiingereza/Kifaransa hadi lugha za Afrika.

p09-03.png

p09-04.png

Kielelezo 3: Ufanisi wa tafsiri (chrF++) kutoka lugha za Afrika hadi Kiingereza/Kifaransa.

p10-01.png

Jedwali 5: Tathmini ya kina ya utendaji katika mielekeo yote ya tafsiri. Miundo ya AfriNLLB hutumia mipangilio mbalimbali ya tabaka za kisimbuzi-kifumbuzi (12-8, 12-6, 12-4, 8-8) pamoja na na bila ukadirifu wa float16.

p11-01.png

Jedwali 6: Takwimu za seti ya data kwa jozi zote za lugha. Thamani zinaonyeshwa kama Asili/Mwisho (K=elfu, M=milioni), na "-" inamaanisha seti ya data haitumiki.

p12-01.png

Jedwali 7: Tathmini ya kina ya mifano ya AfriNLLB kwa kila mwelekeo wa lugha. Kwa ujumla, mifano iliyobanwa inafikia ubora wa tafsiri unaolinganishwa au ulioboreshwa huku ikitoa faida kubwa ya upitishaji wa makisio juu ya msingi wa NLLB-200 600M.

## Marejeo

Idris Abdulmumin, Satya Ranjan Dash, Musa Abdullahi Dawud, Shantipriya Parida, Shamsuddeen Muhammad, Ibrahim Sa'id Ahmad, Subhadarshi Panda, Ondřej Bojar, Bashir Shehu Galadanci, and Bello Shehu Bello. 2022. Hausa visual genome: A dataset for multi-modal English to Hausa machine translation. In Proceedings of the Thirteenth Language Resources and Evaluation Conference, pages 6471-6479, Marseille, France. European Language Resources Association.

Ife Adebara, AbdelRahim Elmadany, Muhammad Abdul-Mageed, and Alcides Inciarte. 2022. AfroLID: A neural language identification tool for African languages. In Proceedings of the 2022 Conference on Empirical Methods in Natural Language Processing, pages 1958-1981, Abu Dhabi, United Arab Emirates. Association for Computational Linguistics.

David Adelani, Jesujoba Alabi, Angela Fan, Julia Kreutzer, Xiaoyu Shen, Machel Reid, Dana Ruiter, Dietrich Klakow, Peter Nabende, and 14 others. 2022. A few thousand translations go a long way! leveraging pre-trained models for African news translation. In Proceedings of the 2022 Conference of the North American Chapter of the Association for Computational Linguistics: Human Language Technologies, pages 3053-3070. Association for Computational Linguistics.

David Adelani, Dana Ruiter, Jesujoba Alabi, Damilola Adebonojo, Adesina Ayeni, Mofetoluwa Adeyemi, Ayodele Awokoya, and Cristina Espa na-Bonet. 2021. MENYO-20k: A multi-domain English-Yor'ub'a corpus for machine translation and domain adaptation. In Proceedings of the Second Workshop on African Natural Language Processing, pages 27-34. Association for Computational Linguistics.

David Ifeoluwa Adelani, Alison Chi, Simbiat Aderibigbe, Butoyi Beatrice, Tumaini Balikwisha, Barkwende Hugues Diallo, Tunde Oluwaseyi Ajayi, Joseph K. O. Oaminu, Ruqayya Nasir Iro, and 12 others. 2025a. AFRIDOC-MT: Document-level MT Corpus for African Languages. arXiv preprint arXiv:2501.06374.

David Ifeoluwa Adelani, Jessica Ojo, Israel Abebe Azime, Jian Yun Zhuang, Jesujoba Oluwadara Alabi, Xuanli He, Millicent Ochieng, Sara Hooker, Andiswa Bukula, and 18 others. 2025b. IrokoBench: A new benchmark for African languages in the age of large language models. In Proceedings of the 2025 Conference of the Nations of the Americas Chapter of the Association for Computational Linguistics: Human Language Technologies (Volume 1: Long Papers), pages 2732-2757, Albuquerque, New Mexico. Association for Computational Linguistics.

Rania Al-Sabbagh. 2024. Arzen-multigenre: An aligned parallel dataset of egyptian arabic song lyrics, novels, and subtitles, with english translations. Data in Brief, 54:110271.

Duarte Miguel Alves, Jose Pombal, Nuno M. Guerreiro, Pedro Henrique Martins, Joao Alves, Amin Farajian, Ben Peters, Ricardo Rei, Patrick Fernandes, and 4 others. 2025. WMT24++: Expanding the Language Coverage of WMT24 to 55 Languages & Dialects. arXiv preprint arXiv:2502.12404.

Antonios Anastasopoulos, Alessandro Cattelan, ZiYi Dou, Marcello Federico, Christian Federmann, Dmitriy Genzel, Franscisco Guzmán, Junjie Hu, Macduff Hughes, and 9 others. 2020. TICO-19: the Translation Initiative for COvid-19. In Proceedings of the 1st Workshop on NLP for COVID-19 (Part 2) at EMNLP 2020, Online. Association for Computational Linguistics.

Israel Abebe Azime, Atnafu Lambebo Tonja, Tadesse Destaw Belay, Mitiku Yohannes Fuge, Aman Kassahun Wassie, Eyasu Shiferaw Jada, Yonas Chanie, Walelign Tewabe Sewunetie, and Seid Muhie Yimam. 2024. Walia-LLM: Enhancing Amharic-LLaMA by integrating task-specific and generative datasets. In Findings of the Association for Computational Linguistics: EMNLP 2024, pages 432-444, Miami, Florida, USA. Association for Computational Linguistics.

Isaac Caswell, Elizabeth Nielsen, Jiaming Luo, Colin Cherry, Geza Kovacs, Hadar Shemtov, Partha Talukdar, Dinesh Tewari, Baba Mamadi Diane, and 13 others. 2025. SMOL: Professionally translated parallel data for 115 under-represented languages. arXiv preprint arXiv:2502.12301.

Mauro Cettolo, Christian Girardi, and Marcello Federico. 2012. WIT3: Web inventory of transcribed and translated talks. In Proceedings of the 16th Annual Conference of the European Association for Machine Translation, pages 261-268. European Association for Machine Translation.

Christos Christodouloupoulos and Mark Steedman. 2015. A massively parallel corpus: the bible in 100 languages. Language Resources and Evaluation, 49(2):375-395.

Marta R Costa-jussà, James Cross, OnurÇelebi, Maha Elbayad, Kenneth Heafield, Kevin Heffernan, Elahe Kalbassi, Janice Lam, Daniel Licht, and 29 others. 2022. No Language Left Behind: Scaling human-centered machine translation. arXiv [cs.CL].

Josep Crego and Jean Senellart. 2016. Neural Machine Translation from Simplified Translations. arXiv [cs.CL].

Andreas Eisele and Yu Chen. 2010. MultiUN: A multilingual corpus from united nation documents. In Proceedings of the Seventh International Conference on Language Resources and Evaluation (LREC'10). European Language Resources Association (ELRA).

Kenneth Enevoldsen, Isaac Chung, Imene Kerboua, Márton Kardos, Ashwin Mathur, David Stap, Jay Gala, Wissam Siblini, Dominik Krzemiński, and 77 others. 2025. Mmteb: Massive multilingual text embedding benchmark. arXiv preprint arXiv:2502.13595.

Angela Fan, Shruti Bhosale, Holger Schwenk, Zhiyi Ma, Ahmed El-Kishky, Siddharth Goyal, Mandeep Baines, Onur Celebi, Guillaume Wenzek, and 7 others. 2021. Beyond English-Centric Multilingual Machine Translation. Journal of Machine Learning Research, 22(107):1-48.

Muhammad Hazim Al Farouq, Aman Kassahun Wassie, and Yasmin Moslem. 2025. Bemba Speech Translation: Exploring a Low-Resource African Language. In Proceedings of the 22nd International Conference on Spoken Language Translation (IWSLT 2025), pages 354-359, Vienna, Austria (in-person and online). Association for Computational Linguistics.

Christian Federmann, Tom Kocmi, and Ying Xin. 2022. NTREX-128 - a benchmark for evaluating machine translation performance. In Proceedings of the First Workshop on Scaling Up Multilingual Evaluation, pages 21-24. Association for Computational Linguistics.

Fangxiaoyu Feng, Yinfei Yang, Daniel Cer, Naveen Arivazhagan, and Wei Wang. 2022. Language-agnostic BERT sentence embedding. In Proceedings of the 60th Annual Meeting of the Association for Computational Linguistics (Volume 1: Long Papers), pages 878-891, Stroudsburg, PA, USA. Association for Computational Linguistics.

Sanchit Gandhi, Patrick von Platen, and Alexander M Rush. 2023. Distil-Whisper: Robust knowledge distillation via large-scale pseudo labelling. arXiv [cs.CL].

Barbara F. Grimes. 1996. Ethnologue: Languages of the World, 13th edition. SIL International, Dallas, TX. Summer Institute of Linguistics.

Bernd Heine and Derek Nurse, editors. 2000. African Languages: An Introduction. Cambridge University Press, Cambridge.

Andreea Iana, Goran Glavoči'c, and Heiko Paulheim. 2023. News without borders: Domain adaptation of multilingual sentence embeddings for cross-lingual news recommendation. In Proceedings of the 17th ACM Conference on Recommender Systems. ACM.

Armand Joulin, Edouard Grave, Piotr Bojanowski, and Tomas Mikolov. 2017. Bag of Tricks for Efficient Text Classification. In Proceedings of the 15th Conference of the European Chapter of the Association for Computational Linguistics: Volume 2, Short Papers, pages 427-431, Valencia, Spain. Association for Computational Linguistics.

Yoon Kim and Alexander M Rush. 2016. Sequence-Level Knowledge Distillation. In Proceedings of the 2016 Conference on Empirical Methods in Natural Language Processing, pages 1317-1327, Austin, Texas. Association for Computational Linguistics.

Guillaume Klein, Dakun Zhang, Clément Chouteau, Josep Crego, and Jean Senellart. 2020. Efficient and high-quality neural machine translation with OpenNMT. In Proceedings of the Fourth Workshop on Neural Generation and Translation, pages 211-217, Stroudsburg, PA, USA. Association for Computational Linguistics.

Laban Kumbuga, Joyce Nakatumba-Nabende, Jonathan Mukiibi, and Andrew Katumba. 2024. SALT: Sunbird African language translation corpus. In Proceedings of the 2024 Joint International Conference on Computational Linguistics, Language Resources and Evaluation (LREC-COLING 2024), pages 5462-5472. ELRA and ICCL.

Quentin Lhoest, Albert Villanova del Moral, Yacine Jernite, Abhishek Thakur, Patrick von Platen, Suraj Patil, Julien Chaumond, Mariama Drame, Julien Plu, and 23 others. 2021. Datasets: A community library for natural language processing. In Proceedings of the 2021 Conference on Empirical Methods in Natural Language Processing: System Demonstrations, pages 175-184, Stroudsburg, PA, USA. Association for Computational Linguistics.

Yinhan Liu, Jiatao Gu, Naman Goyal, Xian Li, Sergey Edunov, Marjan Ghazvininejad, Mike Lewis, and Luke Zettlemoyer. 2020. Multilingual Denoising Pre-training for Neural Machine Translation. Transactions of the Association for Computational Linguistics, 8:726-742.

Yasmin Moslem. 2025. Efficient speech translation through model compression and knowledge distillation. In Proceedings of the 22nd International Conference on Spoken Language Translation (IWSLT 2025), pages 379-388, Stroudsburg, PA, USA. Association for Computational Linguistics.

Yasmin Moslem, Muhammad Hazim Al Farouq, and John Kelleher. 2025. Iterative layer pruning for efficient translation inference. In Proceedings of the Tenth Conference on Machine Translation, pages 1022-1027, Suzhou, China. Association for Computational Linguistics.

Jessica Ojo, Odunayo Ogundepo, Akintunde Oladipo, Kelechi Ogueji, Jimmy Lin, Pontus Stenetorp, and David Ifeoluwa Adelani. 2025. AfroBench: How good are large language models on African languages? In Findings of the Association for Computational Linguistics: ACL 2025, pages 19048-19095, Vienna, Austria. Association for Computational Linguistics.

Kishore Papineni, Salim Roukos, Todd Ward, and WeiJing Zhu. 2002. Bleu: a Method for Automatic Evaluation of Machine Translation. In Proceedings of the 40th Annual Meeting of the Association for Computational Linguistics, pages 311-318, Philadelphia, Pennsylvania, USA. Association for Computational Linguistics.

David Peer, Sebastian Stabinger, Stefan Engl, and Antonio Rodríguez-Sánchez. 2022. Greedy-layer pruning: Speeding up transformer models for natural language processing. Pattern Recognit. Lett., 157:76-82.

Maja Popović. 2017. chrF++: words helping character n-grams. In Proceedings of the Second Conference on Machine Translation, pages 612-618, Copenhagen, Denmark. Association for Computational Linguistics.

Matt Post. 2018. A Call for Clarity in Reporting BLEU Scores. In Proceedings of the Third Conference on Machine Translation: Research Papers, pages 186-191, Brussels, Belgium. Association for Computational Linguistics.

Ricardo Rei, Craig Stewart, Ana C Farinha, and Alon Lavie. 2020. COMET: A Neural Framework for MT Evaluation. In Proceedings of the 2020 Conference on Empirical Methods in Natural Language Processing (EMNLP), pages 2685-2702, Online. Association for Computational Linguistics.

Nils Reimers and Iryna Gurevych. 2019. SentenceBERT: Sentence Embeddings using Siamese BERT-Networks. In Proceedings of the 2019 Conference on Empirical Methods in Natural Language Processing and the 9th International Joint Conference on Natural Language Processing (EMNLP-IJCNLP), pages 3982-3992, Hong Kong, China. Association for Computational Linguistics.

Nils Reimers and Iryna Gurevych. 2020. Making monolingual sentence embeddings multilingual using knowledge distillation. In Proceedings of the 2020 Conference on Empirical Methods in Natural Language Processing (EMNLP), pages 4512-4525, Stroudsburg, PA, USA. Association for Computational Linguistics.

Pedram Rostami and Mohammad Javad Dousti. 2024. CULL-MT: Compression using language and layer pruning for machine translation. arXiv [cs.CL].

Ralf Steinberger, Bruno Pouliquen, Anna Widiger, Camelia Ignat, Tomaž Erjavec, Dan Tufiş, and Dániel Varga. 2006. The JRC-Acquis: A multilingual aligned parallel corpus with 20+ languages. In Proceedings of the Fifth International Conference on Language Resources and Evaluation (LREC'06), Genoa, Italy. European Language Resources Association (ELRA).

Jörg Tiedemann. 2012. Parallel Data, Tools and Interfaces in OPUS. In Proceedings of the Eighth International Conference on Language Resources and Evaluation (LREC'12), pages 2214-2218, Istanbul, Turkey. European Language Resources Association (ELRA).

Jörg Tiedemann. 2020. The Tatoeba Translation Challenge - Realistic Data Sets for Low Resource and Multilingual MT. In Proceedings of the Fifth Conference on Machine Translation, pages 1174-1182, Online. Association for Computational Linguistics.

Jiayi Wang, David Adelani, Sweta Agrawal, Marek Masiak, Ricardo Rei, Eleftheria Briakou, Marine Carpuat, Xuanli He, Sofia Bourhim, and 49 others. 2024. AfriMTE and AfriCOMET: Enhancing COMET to embrace under-resourced African languages. In Proceedings of the 2024 Conference of the North American Chapter of the Association for Computational Linguistics: Human Language Technologies (Volume 1: Long Papers), pages 5997-6023, Stroudsburg, PA, USA. Association for Computational Linguistics.

Aman Kassahun Wassie. 2024. Machine translation for ge'ez language. arXiv preprint arXiv:2311.14530, arXiv:2311.14530.

Aman Kassahun Wassie, Mahdi Molaei, and Yasmin Moslem. 2025. Domain-specific translation with open-source large language models: Resourceoriented analysis. arXiv preprint arXiv:2412.05862, arXiv:2412.05862.

Thomas Wolf, Lysandre Debut, Victor Sanh, Julien Chaumond, Clement Delangue, Anthony Moi, Pierric Cistac, Tim Rault, Remi Louf, and 13 others. 2020. Transformers: State-of-the-art natural language processing. In Proceedings of the 2020 Conference on Empirical Methods in Natural Language Processing: System Demonstrations, pages 38-45, Stroudsburg, PA, USA. Association for Computational Linguistics.

Yinfei Yang, Daniel Cer, Amin Ahmad, Mandy Guo, Jax Law, Noah Constant, Gustavo Hernandez Abrego, Steve Yuan, Chris Tar, and 3 others. 2020. Multilingual Universal Sentence Encoder for Semantic Retrieval. In Proceedings of the 58th Annual Meeting of the Association for Computational Linguistics: System Demonstrations, pages 87-94, Online. Association for Computational Linguistics.

Biao Zhang, Philip Williams, Ivan Titov, and Rico Sennrich. 2020. Improving massively multilingual neural machine translation and zero-shot translation. In Proceedings of the 58th Annual Meeting of the Association for Computational Linguistics, pages 1628-1639. Association for Computational Linguistics.
