> Machine translation (sw) of "Bootstrapping Siswati lexical resources from isiZulu" by Roné Wierenga, Laurette Marais, Ilana Wilken, https://upjournals.up.ac.za/index.php/dhasa/article/view/6738, licensed Creative Commons Attribution-ShareAlike 4.0 International (https://creativecommons.org/licenses/by-sa/4.0/). Translation by Ernst van Gassen (Arktos AI Lab), made with open models (fix-deepseek-v4-pro, glossary, madlad-7b, opus-mt, qwen3.6-27b, rescue-deepseek-v4-pro); checked against the original by automated review, and sentences with errors were replaced by another open-model translation; not reviewed by a human; changes were made.

## Kuanzisha rasilimali za istilahi za Kiswati kutoka kwa isiZulu

Roné Wierenga, Laurette Marais, Ilana Wilken

**Taasisi**  
Roné Wierenga  
Laurette Marais  
Ilana Wilken  
NLP Research Group  
NLP Research Group  
NLP Research Group  
CSIR  
CSIR  
CSIR  
Pretoria, South Africa  
Pretoria, South Africa  
Pretoria, South Africa  
  
  


## Muhtasari

IsiZulu na Siswati ni lugha zinazohusiana kwa karibu ambazo zinashiriki sifa muhimu za kimorfosintaksia. Tofauti za kimfumo kati ya lugha hizi zimetambuliwa katika viwango vya kifonolojia na kimofosintaksia. Kutokana na hali ya uhaba wa rasilimali za lugha hizi, ufanano huu umesababisha ujenzi wa rasilimali za lugha za kikompyuta katika viwango vya kimofolojia na kisintaksia. Katika kazi hii, tunachunguza uwezekano wa kurekebisha vipashio vya kileksika katika leksimu ya kikompyuta kutoka Kizulu hadi Kiswati. Tunatumia sarufi za rasilimali za Grammatical Framework kwa lugha zote mbili kuchanganua na kubadilisha vipashio vya kileksika, ambavyo hutathminiwa dhidi ya orodha ya istilahi sambamba. Mchakato wa kurudiarudia unatoa kiwango cha mafanikio cha 70.5%, ikionyesha kuwa mbinu hii inawezekana kwa kiasi kikubwa kama njia ya kupunguza kwa kiasi kikubwa juhudi za kibinadamu zinazohitajika kutengeneza leksimu za rasilimali za kikompyuta kwa Kiswati.

## 1 Utangulizi

Siswati ni lugha ya Bantu ya Kusini ya familia ya lugha za Nguni. Lugha nyingi za Kinguni, zikiwemo isiZulu na Siswati, zinaonyesha kiwango kikubwa cha kuelewana, jambo linalowezesha urekebishaji wa rasilimali za kiisimu zilizotengenezwa kwa lugha moja kwenda nyingine kwa marekebisho madogo kiasi (Bosch et al., 2008; Marais et al., 2024).

Siswati na isiZulu zote zinatambuliwa kama lugha rasmi nchini Afrika Kusini; hata hivyo, data ya sensa inaonyesha kuwa isiZulu ndiyo lugha inayozungumzwa na watu wengi zaidi nchini humo, ikiwa na wasemaji zaidi ya milioni 15, ilhali Siswati ni kundi dogo la lugha kwa kulinganisha, likiwa na wasemaji takriban milioni 3 nchini Afrika Kusini na karibu wasemaji milioni 1 katika Ufalme wa Eswatini (Moors et al., 2018). Kwa hiyo, rasilimali nyingi zaidi za kiisimu zimetengenezwa kwa isiZulu kuliko kwa Siswati, licha ya lugha zote mbili kuainishwa kuwa na upungufu wa rasilimali. Marais et al. (2024) walionyesha kuwa rasilimali za kisintaksia zinaweza kuhamishwa kwa mafanikio kutoka isiZulu kwenda Siswati kutokana na sifa zao za pamoja za kiisimu, kama vile tahajia unganishi na uambishaji mofofonolojia (rejea Taljaard na Bosch (1988) kwa muhtasari wa sarufi ya isiZulu na Taljaard et al. (1991) kwa Siswati). Wakijenga juu ya utafiti huu, utafiti wa sasa ulitumia mbinu nusu-otomatiki kupata leksimu za kikompyuta za Siswati kutoka zile za isiZulu. Tunaonyesha jinsi sarufi rasilimali sambamba za Grammatical Framework za isiZulu na Siswati zinavyowezesha mchakato wa uanzishaji kwa kuwezesha uchanganuzi wa mofosintaksia wa istilahi za isiZulu, pamoja na uzalishaji wa istilahi sambamba za Siswati. Tathmini inafanywa kwa kulinganisha istilahi zilizozalishwa kiotomatiki na zile zinazopatikana katika kamusi sambamba za isiZulu na Siswati.

## 2 Tofauti za Kimofofonolojia na Kileksika Kati ya isiZulu na Siswati

Kama ilivyotajwa hapo awali, Siswati na isiZulu ni lugha za Kibantu zinazohusiana kwa karibu. Sarufi za lugha zote mbili zinatawaliwa na kanuni mbili za msingi: (i) uainishaji wa nomino, ambao unahusisha mfumo wa ngeli, na (ii) unyambulishaji wa makundi mbalimbali ya maneno ili kuhakikisha upatanisho wa kisarufi. Kwa kawaida, nomino hujumuisha kiambishi awali cha ngeli na mzizi au shina. Viambishi awali vya majina huamua aina ya majina, ambayo hufanya kazi kama mfumo wa kijinsia wa kisarufi, kugawa majina katika makundi maalum. Kila ngeli inahusishwa na vigezo vya kimfumo vinavyodhibiti upatanisho wa kisarufi. Zaidi ya hayo, ngeli hupewa namba, na mifumo ya ngeli ya isiZulu na Siswati inafanana kwa kiasi kikubwa.

Lugha zote mbili pia hutumia kipengele cha kimuundo ambacho mara nyingi hujulikana kama mofimu ya upatanisho, ambayo huashiria rasmi uhusiano kati ya nomino na maneno mengine yote yanayoshirikiana nayo kimahusiano ya kisemantiki-kisintaksia, ikihakikisha upatanisho wa kisarufi (au wa kuoana). Zingatia mfano ufuatao wa isiZulu:

(1) Ukudla kumnandi.

'Chakula ni kitamu sana.'

Katika mfano (1), kiambishi awali cha ngeli uku- huweka makubaliano na kiambishi awali cha kitenzi ku-, ambacho huonyesha mtu wa tatu umoja katika wakati wa sasa. Aina hii ya mofimu hujulikana kama upatanisho wa kiima. Mofimu hizi za upatanisho zinaweza kuashiria upatanisho wa kiima-kitenzi na kudhihirisha kazi za kisemantiki kama vile umiliki, wito, ukanushi, na wingi. Marais et al. (2024) wanatoa muhtasari wa tofauti muhimu za kimofofonolojia kati ya isiZulu na Siswati kama zilivyoelezwa katika fasihi iliyopo. Kwa uwazi, muhtasari mfupi umetolewa hapa chini:

Ingawa leksimu za isiZulu na Siswati zinafanana sana, baadhi ya vipashio vya kileksika, vikiwemo maneno ya mkopo, vinapatikana katika lugha moja bila kuwepo katika nyingine. Tofauti hizi katika lugha hizo mbili si lazima ziwe za kimfumo na si lazima iwezekane kutambua ni maneno ya mkopo au vipashio vya kileksika vipi vina uwezekano wa kutokea katika lugha zote mbili au wapi leksimu za lugha hizi zinatofautiana.

## 3 Mbinu

Kielelezo cha 1 kinaonyesha muhtasari wa mbinu yetu, ambayo inajumuisha awamu tatu tofauti. Awamu hizi zimeonyeshwa kwa mishale ya rangi tofauti: kijani kibichi hafifu kwa Awamu ya 1 (Uundaji wa orodha ya istilahi), buluu hafifu kwa Awamu ya 2 (Urekebishaji wa leksimu) na buluu iliyokolea kwa Awamu ya 3 (Tathmini).

## 3.1 Awamu ya 1: Uundaji wa orodha ya istilahi

Orodha ya istilahi iliundwa kwa kunasa kwa mikono vipashio vya kileksika kutoka The Official Foundation Phase CAPS English-isiZulu Dictionary na The Official Foundation Phase CAPS English-Siswati Dictionary, ambazo ni kamusi za picha zilizotengenezwa na Vitengo vya Kitaifa vya Leksikografia vya Afrika Kusini kwa ajili ya Darasa la R hadi la 3. Orodha sambamba ya istilahi zinazowakilishwa na neno moja katika isiZulu na Siswati ilitolewa. Muhtasari wa kazi iliyofanywa katika awamu hii umetolewa katika Sehemu ya 4.

## 3.2 Awamu ya 2: Upanuzi wa leksika

Awamu ya 2 ilihusisha matumizi ya Sarufi Rasilimali ya isiZulu (RG) ili kuwezesha utambuzi wa mizizi na mashina ndani ya orodha ya istilahi za isiZulu kwa kuchanganua maneno ya isiZulu. Baada ya kubaini tofauti za kimfumo za kifonolojia na kimaandishi kati ya isiZulu na Siswati kutoka kwenye fasihi, hati ya Python ilitengenezwa ambayo hubadilisha mizizi na mashina ya isiZulu kulingana na tofauti hizi. Hatimaye, RG ya Siswati ilitumika kuzalisha (kupitia ulinganifu wa mstari) istilahi za Siswati kwa kutumia mizizi na mashina yaliyobadilishwa. Mchakato huu umejadiliwa katika Sehemu ya 5.

## 3.3 Hatua ya 3: Tathmini

Awamu ya mwisho ilikuwa kutathmini vipashio vya kileksika vilivyozalishwa kupitia sarufi rasilimali ya Siswati kwa kuvilinganisha na orodha ya istilahi iliyonaswa kwa mikono iliyotengenezwa wakati wa Awamu ya 1. Lengo kuu la awamu hii lilikuwa ni kukadiria mafanikio ya mbinu ya uanzishaji kupitia urekebishaji, pamoja na kuainisha na kukadiria makosa yaliyotokezwa. Kwa njia hii, maarifa yangeweza kupatikana kuhusu uwezekano wa mbinu ya uanzishaji kwa ajili ya kutengeneza leksika za Kiswati kutoka vyanzo vya Kizulu katika siku zijazo, kwa kurejelea kiasi na asili ya uhariri wa baadaye unaohitajika ili kupata rasilimali ya ubora wa juu. Uchambuzi na tathmini ya mchakato huo unajadiliwa katika Sehemu ya 6.

## 4 Awamu ya 1: Ukusanyaji wa orodha ya istilahi

Mojawapo ya rasilimali sambamba zilizotumika kwa mradi huu ni mfululizo wa kamusi za picha za lugha mbili za Taarifa ya Sera ya Mtaala na Tathmini ya Awamu ya Msingi Rasmi (CAPS) zilizochapishwa na Vitengo vya Kitaifa vya Leksikografia vya Afrika Kusini (NLU) kwa kila lugha rasmi ya Afrika Kusini. Kwa mradi huu, kamusi za Kiingereza-Kizulu (Mbatha et al., 2018) na Kiingereza-Kiswati (Lubisi et al., 2018) zilitumika. Kamusi za picha hutumia Kiingereza kama lugha ya mhimili ili kuwezesha upatikanaji wa leksika katika Madarasa ya R, 1, 2, na 3, yanayojulikana kwa pamoja kama awamu ya msingi katika mfumo wa elimu wa Afrika Kusini. Watoto katika awamu hii kwa kawaida wana umri wa kati ya miaka sita na tisa. Kamusi za picha zinajumuisha orodha sambamba ya istilahi katika lugha rasmi 11 za Afrika Kusini (bila kujumuisha Lugha ya Ishara ya Afrika Kusini). Kwa Kiingereza kikiwa lugha ya mhimili, kila istilahi inalingana na neno moja la Kiingereza, lakini mara nyingi huonyeshwa katika lugha nyingine kwa kutumia istilahi za maneno mengi.

Kwa kuwa kamusi hizi zilitengenezwa na NLUs chini ya Bodi ya Lugha ya Afrika Kusini (PanSALB), tunaweza kudhani kuwa kamusi hizi zilikusanywa na (i) wasemaji asili wa kila lugha na (ii) timu za wataalamu wa lugha na mazoezi ya lugha waliobobea katika nyanja mbalimbali. Kwa kuzingatia kwamba Lugha nyingi za Kibantu za Afrika Kusini, zikiwemo Siswati, bado hazina rasilimali za kutosha, baadhi ya istilahi bado hazipo (rejea Khumalo na Nkomo (2022) kwa mjadala kuhusu changamoto za kuunda istilahi katika isiZulu). Hivyo, kwa ujumla, mara nyingi kuna kutokuwa na uhakika kuhusu uhalali wa tafsiri mahususi kutokana na tofauti za lahaja au ukosefu wa miundo sanifu kwa istilahi mahususi (Khumalo na Nkomo, 2022). Hata hivyo, kamusi hizi mahususi za picha zinaweza kuchukuliwa kuwa zimethibitishwa na za kuaminika kiasi, kwa kuwa masuala yoyote ya usanifishaji au tofauti za lahaja yangekuwa yametatuliwa na NLU husika. Mchakato wa kunasa istilahi kutoka kwenye kamusi kwa kila lugha ulihusisha kazi kubwa ya mikono na ulifanyika kwenye lahajedwali la Microsoft Excel. Kwanza, istilahi zote za Kiingereza zilinaswa kwa mkono na kuainishwa kulingana na mada na kategoria zilizowekwa awali kama zilivyoainishwa kwenye kamusi. Kwa kila istilahi ya Kiingereza, lebo iliongezwa ili kuonyesha kama istilahi hiyo ni nomino, kitenzi, kivumishi, kielezi au sentensi, kama ilivyoonyeshwa kwenye kamusi. Tafsiri za isiZulu na Siswati za kila istilahi ziliongezwa karibu na Kiingereza. Kwa istilahi kadhaa za Kiingereza, zaidi ya tafsiri moja ilitolewa katika isiZulu au Siswati. Katika visa hivyo, seli ziliongezwa kwenye lahajedwali ili kuhakikisha tafsiri bado zinalingana katika lugha hizo tatu. Kwa orodha ya Kiingereza-isiZulu, jumla ya istilahi 1990 zilirekodiwa, na istilahi 1917 kwa orodha ya Kiingereza-Siswati. Istilahi hizi zilikuwa zaidi nomino, zikifuatiwa na vitenzi, vivumishi, sentensi, na vielezi.

p03-01.png

Jedwali la 1: Tofauti za kimofofonolojia za kimfumo kati ya isiZulu na Siswati.

p04-01.png

Kielelezo cha 1: Muhtasari wa mbinu

Kutoka kwenye orodha hii ya istilahi, istilahi zote zilizojumuisha neno moja katika isiZulu na Siswati zilitolewa. Sababu za hili ni kwamba ili kuunda leksimu sambamba za Grammatical Framework (GF), orodha ya kuaminika ya maneno ya isiZulu na Siswati yenye maana sawa inahitajika kwa mchakato wa uanzishaji.

## 5 Awamu ya 2: Uanzishaji wa leksimu

Sarufi ya rasilimali ya isiZulu ina kamusi kubwa yenye maelfu kadhaa ya vitu vya kileksika, na kazi inayoelezwa katika makala hii ina lengo la ukuzi wa hatimaye wa kamusi ya Siswati yenye ukubwa kama huo.

Kwa hiyo, kizalia kinacholengwa ni moduli ya leksimu ya GF inayoweza kutumika pamoja na sarufi ya rasilimali ya Siswati. Leksimu kama hiyo inategemea kubainisha mashina ya nomino na mizizi ya vitenzi, huku sarufi yenyewe ikishughulikia mofolojia yote inayohusika. Kwa hiyo, orodha ya mashina na mizizi ya Kiswati lazima iandaliwe ili kutumika kama msingi wa leksimu ya GF.

Katika sehemu hii, tunaelezea mchakato wa kutumia uwezo wa uchanganuzi na ulinganishaji wa mazingira ya utekelezaji ya GF (Angelov na Ljunglöf, 2014), kwa kushirikiana na sarufi za rasilimali za Kizulu na Kiswati, kutoa mashina na mizizi kutoka kwa maneno ya neno moja ya Kizulu, kuyarekebisha kwa Kiswati, na kisha kuzalisha kiotomatiki maneno ya neno moja ya Kiswati kwa kutumia hati kulingana na tofauti za kimfumo zinazojulikana zilizowekwa katika Sehemu ya 2.

p05-01.png

Jedwali la 2: Kategoria za kileksika za maneno katika orodha ya mwisho ya maneno

## 5.1 Kuchanganua maneno ya Kizulu

Orodha ya takriban jozi 1500 za istilahi za neno moja-moja za isiZulu-Siswati zilizochukuliwa kwa mikono ilitumika kama sehemu ya kuanzia, ikijumuisha nomino, vitenzi na vivumishi vinavyoitwa hivyo. Kwa kweli, vivumishi vya kweli katika isiZulu na Siswati ni kikundi kidogo, kilichofungwa ambacho mizizi yake yaweza kuhesabiwa kwa urahisi. Vivumishi vya Kiingereza karibu kila mara hutafsiriwa kwa Kizulu (na Kiswati) kwa kutumia vivumishi vya kiarifu. Kwa hakika, uchanganuzi wa WordNet ya Kizulu (Griesel et al., 2019) ulifunua kwamba 98% ya maneno yaliyonaswa kwa kutafsiri vivumishi vya Kiingereza kwa Kizulu yalikuwa miundo changamano ya kimofolojia, inayotegemea kiarifu ikihusisha kitenzi au nomino (Marais na Pretorius, 2023).

Sarufi ya rasilimali ya isiZulu (ZRG) ilitumika kufanya uchanganuzi wa kimofosintaksia wa kila neno la isiZulu. Hili lilifanywa kwa kutumia ZRG kama kichanganuzi cha kimofosintaksia. Takriban vipengele 400 havikuweza kuchanganuliwa, hasa kutokana na kuwa nomino za kipekee au maneno ya mkopo ambayo hayajajumuishwa katika leksimu kubwa ya isiZulu. Hata hivyo, jumla ya vipengele vya kileksika 1138 vilichanganuliwa kwa mafanikio, vikiwakilisha kiwango cha mafanikio cha takriban 75% na kutoa msingi unaowakilisha ipasavyo kwa jaribio la urekebishaji. Uchanganuzi wa muundo wa orodha ya mwisho ya istilahi kulingana na kategoria ya kileksika umetolewa katika Jedwali la 2.

Kama mfano wa matokeo ya mchakato wa uchanganuzi, na ili kuonyesha jinsi vivumishi vya Kiingereza vilivyotafsiriwa kama vifafanuzi vilivyoshughulikiwa, zingatia mti wa sintaksi uliopatikana kwa kuchanganua tokeni ya isiZulu okuthambile, kama inavyoonyeshwa katika Kielelezo cha 2. Mbali na nodi za majani, kila lebo ya nodi ina jina la kazi na kategoria ya kisintaksia, zikitenganishwa na koloni.

Mti huo unawakilisha kipande cha sentensi rejeshi kinachohusisha kile kiitwacho kitenzi cha hali, ambacho kinaweza kutafsiriwa kwa Kiingereza kwa njia inayolingana kisintaksia kwa kiasi fulani kama '(that) which has become soft', lakini kwa kawaida zaidi hutafsiriwa kwa urahisi kama '(that) which is soft'. Uwepo wa kiwakilishi (Pron) katika mti huo unatokana na ukweli kwamba mofimu ya awali oku- ni mofimu ya upatanisho ya kirejeshi ya ngeli ya 17, ambayo mara nyingi hutumika kuonyesha upatanisho usio dhahiri pasipo na nomino mahususi. Kivumishi cha Kiingereza kwa hiyo kilinaswa na msanidi wa kamusi kwa kutumia muundo wa jamaa wenye kitenzi cha hali na chaguo fulani la taarifa za upatanisho (inapaswa kuzingatiwa kwamba katika visa vingine, chaguo tofauti za upatanisho zilifanywa). Ni kitenzi hiki cha hali ambacho mchakato wetu unalenga kukibadilisha kutoka isiZulu hadi Siswati.

Vifundo vya jani vya mti huo vinawakilisha vijistringi vinavyotegemea mofimu vinavyounda neno hilo. Kwa hakika, mojawapo yao ni mzizi wa kitenzi ambao tunatafuta kuutoa ili kuubadilisha kwa Siswati, yaani thamb, inayomaanisha 'kuwa laini'. Taarifa hii inanaswa katika ZRG katika moduli yake ya leksika kwa njia ifuatayo:

p05-02.png

Katika msimbo huu, become_soft_V ni jina la kazi dhahania ya kileksika inayozalisha usemi wa aina ya V, unaowakilisha kitenzi. Hii inafafanuliwa katika moduli dhahania. Moduli halisi ina mantiki ya jinsi kitenzi hiki kinapaswa kuwakilishwa katika isiZulu. Kwa hivyo, mkV ni operesheni ya kuzalisha rekodi inayowakilisha kitenzi cha isiZulu, na inatumia mfuatano "thamb", mzizi, kufanya hivyo.

Sarufi ya rasilimali ya Siswati (SRG) pia ina operesheni mkV, ambayo vile vile inapokea mfuatano wa mzizi kama hoja na kutoa rekodi sahihi inayowakilisha kitenzi cha Siswati. Tunajua kwamba badiliko la kimfumo linalobadilisha /th/ kuwa /ts/ katika muktadha huu lingetoa mzizi sahihi tsamb. Kwa hivyo, lengo letu kwa mfano huu lingekuwa kutoa mstari ufuatao wa msimbo utakaojumuishwa katika moduli ya leksikoni ya Siswati:

become_soft_V = mkV "tsamb" ; -- concrete

Mchakato huu unajadiliwa katika sehemu inayofuata.

p06-01.png

Kielelezo 2: Mti wa kufikirika uliopatikana kwa kuchanganua tokeni ya isiZulu okuthambile

## 5.2 Urekebishaji wa kiotomatiki wa mashina na mizizi

Mara tu miti ya kimofosintaksia ilipopatikana na mizizi na mashina ndani yake kutambuliwa, urekebishaji wa kimfumo ungeweza kutekelezwa ili kuwezesha uundaji wa moduli ya leksimu ya Kiswati. Kwa kuwa mbinu ya urekebishaji ilitumika moja kwa moja kwa mizizi na mashina, hapakuwa na haja ya kuzingatia vipengele vya ziada vya kimuktadha. Kwa hiyo, suluhisho la urekebishaji lilifanya kazi kwa ufanisi kama utaratibu wa kutafuta-na-kubadilisha, kwa kuwa mofimu zilizo karibu na mzizi au shina zilikuwa tayari zimeondolewa kutoka kwa ingizo. Kwa hakika, mchakato wetu unanasa mizizi na mashina katika umbo la msingi (lemma). Sheria za ubadilishaji zilizoonyeshwa katika Jedwali la 3 zilitumika kwa mpangilio uliobainishwa.

Suluhisho hili lina vikwazo fulani. Katika umbo lake la sasa, halitofautishi kati ya maneno ya mkopo na vipashio vingine vya kileksika. Kwa kuwa maneno ya mkopo huwa hayafuati sheria zilezile za kifonolojia kama vipashio vya kileksika vya asili, inawezekana kwamba sheria za ubadilishaji huenda zisitumike kwa uthabiti kwa maneno hayo. Hata hivyo, hakuna moduli au kamusi iliyopo inayotofautisha kwa utaratibu maneno ya mkopo na vipashio vingine vya kileksika katika isiZulu wala Siswati. Kwa sababu hiyo, tofauti hii ingelazimika kufanywa kwa mikono.

Zaidi ya hayo, mbinu ya sasa haizingatii vighairi vya sheria za ubadilishaji zilizofafanuliwa. Ingawa juhudi zilifanywa kutambua vighairi vya kimfumo au mikengeuko, kujumuisha vighairi hivyo kulisababisha makosa yasiyotarajiwa katika uzalishaji wa vipashio vingine vya kileksika. Kwa hiyo, hakuna vighairi vya kimfumo vilivyoweza kushughulikiwa bila kuathiri usahihi wa jumla wa mchakato wa ubadilishaji.

Vikwazo hivi vyote viwili vinatoa fursa za utafiti zaidi. Kazi ya baadaye inaweza kuchunguza mbinu za kutofautisha maneno ya mkopo, ikiwezekana kupitia uchanganuzi unaotegemea korasi au mbinu za ujifunzaji wa mashine zinazolenga kutambua ruwaza za kifonolojia. Vivyo hivyo, kuboresha sheria za ubadilishaji ili kukidhi vighairi bila kuanzisha makosa kunaweza kuongeza usahihi na utumikaji wa mbinu hii.

p06-02.png

Jedwali la 3: Sheria za ubadilishaji za kubadilisha isiZulu kuwa Siswati

## 5.3 Uwekaji mstari wa maumbo ya uso ya Siswati

Mara tu mashina yalipobadilishwa kiotomatiki, moduli ya leksimu ya Siswati ilizalishwa kama ilivyoelezwa katika Sehemu ya 5.1. Hili lilituwezesha kutumia SRG, kwa kushirikiana na moduli mpya ya leksimu, kuweka upya mstari mti ulioonyeshwa katika Kielelezo cha 2. Matokeo kwa mfano wetu ni tungo "lokutsambile", iliyobadilishwa, kupitia sarufi sambamba, kutoka "okuthambile".

Katika hatua hii, inawezekana kufanya ulinganisho wa moja kwa moja kati ya tungo iliyozalishwa na tungo inayopatikana katika kamusi asili. Ikiwa ni sawa, tunajua kwamba shina lilibadilishwa kwa mafanikio. Hata hivyo, katika kisa cha mfano wetu, kamusi ya Kiswati ina "tsambile", badala ya "lokutsambile". Tofauti ni kwamba mfuatano uliozalishwa unalingana na umbo la kimofosintaksia la neno la kamusi ya Kizulu, wakati neno hilohilo lilijumuishwa katika kamusi ya Kiswati katika umbo tofauti kidogo. Neno la Kizulu linawakilisha muundo kamili wa kirejeshi kwa kutumia thamani ya upatanisho isiyobainishwa ya darasa la 17, wakati neno la Kiswati linawakilisha umbo la msingi kwa kiasi fulani ambalo halina viambishi awali vya kitenzi. Hata hivyo, ni wazi kwamba urekebishaji wa shina ulifanikiwa, na kwamba ingizo sahihi katika leksimu ya GF ya Kiswati lilizalishwa, na kwa hiyo mchakato wa tathmini unapaswa kuakisi hili.

Ili kuzingatia tofauti hizi za umbo la kimofosintaksia kati ya kamusi hizo mbili, katika visa vyote ambapo mifuatano ya Kiswati iliyozalishwa ilishindwa kulinganishwa moja kwa moja na neno la Kizulu, neno la kamusi ya Kiswati lenyewe lilichanganuliwa kwa kutumia leksimu mpya iliyoundwa. Katika mfano wetu, hii inamaanisha kuchanganua "tsambile" kwa kutumia SRG pamoja na leksimu mpya ya Kiswati iliyoundwa. Matokeo yanaonyeshwa katika Kielelezo cha 3, kinachoonyesha kazi sahihi ya kileksika be_soft_V iliyotumika kuchanganua mfuatano kama kipande. Hii inathibitisha kwamba mchakato wa urekebishaji ulifanikiwa kwa mzizi husika wa kitenzi.

## 6 Awamu ya 3: Tathmini/uchambuzi

Kama ilivyotajwa, awamu ya tatu ya jaribio ililenga kutathmini usahihi wa suluhisho la urekebishaji kwa kulinganisha istilahi za Kiswati zilizozalishwa kiotomatiki na zile zilizonaswa kwa mikono kutoka kamusi ya Kiswati.

p07-01.png

Kielelezo 3: Mti dhahania uliopatikana kwa kuchanganua tokeni ya Kiswati tsambile

p07-02.png

Jedwali 4: Muhtasari wa matokeo ya uanzishaji

Mafanikio ya suluhisho la uanzishaji yalitathminiwa kwa kuzingatia mambo kadhaa. Haya yameainishwa katika sehemu hii. Matokeo ya jumla ya kiasi yametolewa katika Jedwali 4.

Jumla ya idadi ya vipengee vya Kizulu inarejelea idadi ya vipengee vya kileksika vinavyojumuisha neno moja vilivyotolewa kutoka kamusi ya picha ya Kizulu. Kama ilivyotajwa, ni vipashio vya kileksika vya neno moja pekee vilivyojumuishwa katika jaribio. "Mafanikio" yanarejelea idadi ya vipashio vya kileksika vya isiZulu ambavyo vilifanikiwa kubadilishwa kuwa vipashio vya kileksika vya Siswati kwa kutumia suluhisho la bootstrapping. Kipashio cha kileksika kiliwekwa alama kama "reparse" wakati isiZulu na Siswati hazijumuishi muundo uleule. Kama ilivyoelezwa katika Sehemu ya 5, istilahi za Siswati zilizoshindwa ulinganisho wa awali zilichanganuliwa upya ili kubaini kama sababu ya kushindwa ni uchaguzi wa maumbo tofauti ya mzizi au shina uleule na watengenezaji tofauti wa kamusi za isiZulu na Siswati. Kwa hiyo, vipengee vilivyochanganuliwa upya pia vinazingatiwa kuwa vimeanzishwa kwa mafanikio, kwa sababu mzizi au shina la Siswati lilirekebishwa kwa usahihi.

Mwisho, Jedwali la 4 linaonyesha idadi ya kushindwa. Hizi zilikuwa hali ambapo suluhisho la bootstrapping halikuweza kuzalisha kiotomatiki kipashio sahihi cha kileksika cha Siswati. Ili kubaini kwa nini kipashio cha kileksika cha Siswati hakikuweza kutabiriwa kwa mafanikio, kushindwa kulipangwa kwa mikono katika vikundi vidogo vilivyoonyeshwa katika Jedwali la 5.

p08-01.png

Jedwali la 5: Muhtasari wa matokeo ya uanzishaji wa bootstrapping

## 6.1 Uchambuzi wa makosa

Makosa ya herufi kubwa: Vitenzi vitatu vya Siswati viliainishwa kimakosa kama makosa kwa sababu herufi kubwa za maneno hazilingani. Kwa mfano, neno Chinese (Eng), iShayina (zul) liliandikwa kwa herufi kubwa kama liShayina wakati neno katika kamusi limetolewa kama Lishayina (ssw). Kwa hiyo hatuchukulii aina hii ya kutolingana kama kosa halisi.

Makosa ya ngeli: Katika matukio haya vipashio vya kileksika vilitolewa kwa usahihi lakini mofimu ya ngeli isiyo sahihi iliongezwa. Kwa mfano iNgisi (zul) ilitumika kutengeneza liNgisi (ssw); hata hivyo umbo sahihi lililojumuishwa katika kamusi ya picha ya Siswati lilikuwa Umngisi (ssw). Makosa 21 tu ya ngeli yalifanywa.

Vipashio vya kileksika vya kipekee na maneno yanayotokana na lugha nyingine: Kesi ambapo vipashio vya kileksika vya isiZulu na Siswati havitokani na mzizi uleule na kisawe cha Siswati kwa namna yoyote hakiwezi kutokana na isiZulu ziliainishwa kama vipashio vya kileksika vya kipekee au maneno yanayotokana na lugha nyingine. Tafsiri za isiZulu na Siswati za simu ya mkononi ni iselula na makhalekhikhini, mtawalia. Umbo la isiZulu linatokana na Kiingereza ilhali umbo la Siswati haliwezi kutokana na Kiingereza wala isiZulu, jambo linalofanya vipashio hivi vya kileksika visiweze kutabirika kwa kutumia suluhisho la bootstrapping.

Tofauti za kifonolojia: Kushindwa ambapo Siswati inapotoka kutoka kwa isiZulu kutokana na tofauti ya matamshi ambayo inawakilishwa kimaandishi, kwa mfano lugha ni ulimi katika isiZulu na lulwimi katika Siswati, kuliainishwa kama tofauti za kifonolojia. Maneno mengi yenye tofauti za kifonolojia ni maneno ya mkopo kutoka isiZulu katika Siswati.

Makosa ya vighairi: Matukio ambapo suluhisho la bootstrapping lilitumika kwa vipashio vya kileksika vinavyoweza kuchukuliwa kama vighairi kwa kanuni na ambapo mabadiliko yaliyofanywa na suluhisho la bootstrapping yalisababisha umbo lisilo sahihi la Siswati kuzalishwa yaliainishwa kama makosa ya vighairi. Katika matukio haya umbo la Siswati linatokana na mzizi uleule kama umbo la isiZulu lakini linapotoka kutoka kwa isiZulu kwa njia isiyotabirika au isiyo ya kimfumo, jambo linalofanya iwe vigumu kueleza minyambuo hii katika suluhisho la bootstrapping la Siswati bila kusababisha kiwango cha juu zaidi cha kushindwa. Baadhi ya minyambuo hii ni midogo, kwa mfano <h> inaongezwa kwa neno la isiZulu la ng'ombe inkabi ili kuunda inkhabi katika Siswati, ilhali nyingine zinaonyesha kiwango cha juu zaidi cha kupotoka, kama maneno ya panya igundane (zul) na ligundvwane (ssw) ambapo kiambishi awali kingeweza kuzalishwa kwa usahihi na RG lakini <vw> katika <dvwane> haikuweza kutazamiwa au kuelezewa katika suluhisho la bootstrapping. Katika visa kama vile ligundvwane (ssw) urahisi wa kanuni zilizoainishwa katika suluhisho la uanzishaji huzuia umbo sahihi kuzalishwa, hata hivyo, kuongeza tabaka za utata kwenye kanuni hizi kungeweza kutoa umbo sahihi. Uboreshaji wa kanuni hizi ili kushughulikia vighairi zaidi umehifadhiwa kwa ajili ya utafiti wa baadaye.

Makosa ya kamusi: Matukio haya yalishukiwa kutokana na maingizo yasiyo sahihi ya kamusi, vibadala vya lahaja, au kutopatana kwa binadamu katika kamusi ya picha ya Kiswati.

Kwa pamoja, matokeo haya yanaonyesha kiwango cha jumla cha mafanikio cha 62.5% wakati wa kujumuisha makosa ya herufi kubwa na kushindwa kutokana na upekee wa kipengele cha kileksika - hasa vile vilivyotokana na lugha nyingine. Iwapo hayo, pamoja na makosa ya kamusi yanayoshukiwa, yametengwa, suluhisho la uanzishaji lilipata usahihi ulioboreshwa wa 70.5%. Hii inalingana na matokeo mengine katika isimu ya kikokotozi ya lugha za Kibantu ambayo yanaonyesha viwango vya mafanikio kati ya 65–75% kwa uhamisho unaotegemea kanuni kati ya lugha zinazohusiana kwa karibu (Marais et al., 2024), kuimarisha uwezekano wa uanzishaji baina ya lugha katika mazingira yenye uhaba wa rasilimali.

## 7 Hitimisho

Makala hii ilionyesha uwezekano wa kuanzisha kamusi elezo ya kompyuta kwa lugha ya Siswati kwa kutumia rasilimali zilizopo katika lugha ya isiZulu, kwa kutumia uhusiano wao wa karibu wa lugha ndani ya kundi la lugha ya Nguni. Kupitia matumizi ya sarufi za rasilimali za Mfumo wa Kisarufi, tuliweza kutathmini matumizi ya mabadiliko ya kimfumo ya kifonolojia na kimofolojia ili kuzalisha istilahi sambamba za Kizulu na Kiswati.

Matokeo yanaonyesha kiwango cha mafanikio cha 70.5%, na kufanya mbinu hii iweze kutekelezeka kwa kiasi kikubwa kama njia ya kupunguza kwa kiasi kikubwa juhudi za mikono zinazohitajika kuunda leksika za rasilimali za kikokotozi kwa Siswati. Matokeo haya yanalinganishwa na, na katika baadhi ya matukio yanazidi, viwango vya mafanikio vilivyoripotiwa katika kazi zinazohusiana ambazo zilitumia bootstrapping na ujifunzaji hamishi katika lugha za Kibantu zilizo karibu (Marais et al., 2024), na hasa isiZulu na Siswati. Hata hivyo, kiwango cha makosa kilichobaki kinasisitiza changamoto zinazoendelea, ikiwa ni pamoja na tofauti za kifonolojia, ramani zisizo za kawaida za kimofolojia, na upatanishi usiokamilika katika kategoria za kileksika.

Mada inayoendelea imekuwa changamoto inayoletwa na maneno yaliyojumuishwa katika isiZulu na Siswati kutoka lugha nyingine, mara nyingi Kiingereza. Mbinu zinazolenga kifonolojia zinaweza kutoa njia ya kushughulikia upungufu huu wa mbinu ya sasa ya bootstrapping.

Matokeo haya yanathibitisha dai pana la kiisimu kwamba kushiriki rasilimali ndani ya familia za lugha kunaweza kuwa na tija, lakini pia yanaunga mkono uchunguzi wa awali katika fasihi kwamba tofauti za usanifishaji na tofauti za lahaja lazima zishughulikiwe ili kuboresha matokeo.

## Shukrani

## Maelezo

1 Ingawa jina la chaguo la kukokotoa limechaguliwa ili kurahisisha mjadala wa msimbo wa GF kwa wasomaji wa Kiingereza, halina umuhimu wowote wa kikokotozi.

## Marejeo

Krasimir Angelov and Peter Ljunglöf. 2014. Fast statistical parsing with parallel multiple context-free grammars. In Proceedings of the 14th Conference of the European Chapter of the Association for Computational Linguistics, pages 368-376.

Sonja Bosch, Laurette Pretorius, and Axel Fleisch. 2008. Experimental Bootstrapping of Morphological Analysers for Nguni Languages. Nordic Journal of African Studies, 17(2):23.

Marissa Griesel, Sonja Bosch, and Mampaka Lydia Mojapelo. 2019. Thinking globally, acting locally–progress in the African wordnet project. In Proceedings of the 10th global wordnet conference, pages 191-196.

Langa Khumalo and Dion Nkomo. 2022. The intellectualization of african languages through terminology and lexicography: Methodological reflections with special reference to lexicographic products of the university of kwazulu-natal. Lexikos, 32:1817-1853.

M. Lubisi, South African National Lexicography Units, and Siswati National Lexicography Unit. 2018. Official foundation phase CAPS English-Siswati picture dictionary. South African National Lexicography Units.

Laurette Marais and Laurette Pretorius. 2023. Extending the usage of adjectives in the Zulu AfWN. In Proceedings of the 12th Global Wordnet Conference, pages 303-314.

Laurette Marais, Laurette Pretorius, and Lionel Clive Posthumus. 2024. Bootstrapping syntactic resources from isiZulu to Siswati. In Proceedings of the Fifth Workshop on Resources for African Indigenous Languages@ LREC-COLING 2024, pages 77-85.

M.O. Mbatha, South African National Lexicography Units, and IsiZulu National Lexicography Unit. 2018. Official foundation phase CAPS English-isiZulu picture dictionary. South African National Lexicography Units.

Carmen Moors, Ilana Wilken, Karen Calteaux, and Tebogo Gumede. 2018. Human language technology audit 2018: analysing the development trends in resource availability in all South African languages. In In Proceedings of the Annual Conference of the South African Institute of Computer Scientists and Information Technologists, SAICSIT '18, page 296-304.

P.C. Taljaard and Sonja Bosch. 1988. Handbook of IsiZulu. J.L. Van Schaik, Johannesburg.

P.C. Taljaard, J.N. Khumalo, and Sonja Bosch. 1991. Handbook of Siswati. J.L. Van Schaik, Johannesburg.
