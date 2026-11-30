> Machine translation (sw) of "Using the isiZulu GF Resource Grammar for morphological annotation" by Laurette Marais, Laurette Pretorius, https://upjournals.up.ac.za/index.php/dhasa/article/view/6741, licensed Creative Commons Attribution-ShareAlike 4.0 International (https://creativecommons.org/licenses/by-sa/4.0/). Translation by Ernst van Gassen (Arktos AI Lab), made with open models (fix-deepseek-v4-pro, glossary, madlad-7b, rescue-deepseek-v4-pro); checked against the original by automated review, and sentences with errors were replaced by another open-model translation; not reviewed by a human; changes were made.

## Kutumia Sarufi Rasilimali ya GF ya isiZulu kwa ufafanuzi wa kimofolojia

Laurette Marais, Laurette Pretorius

**Taasisi**  
Laurette Marais  
Natural Language Processing  
CSIR  
Pretoria, South Africa  
Laurette Pretorius  
Dept of Mathematical Sciences  
Stellenbosch University  
Stellenbosch, South Africa  
  


## Muhtasari

Sarufi Rasilimali ya GF ya isiZulu (ZRG) huwezesha uchanganuzi wa kisintaksia kwa kutumia mfumo wa utekelezaji wa GF. Ili kufanya kazi hii, ZRG inasimba kwa njia fiche taarifa tajiri za morfosintaksia kuhusu isiZulu. Katika makala hii tunaonyesha jinsi taarifa kama hizo zinavyoweza kufanywa dhahiri kwa kurekebisha jinsi sarufi inavyoweka mstari miti ya sintaksi dhahania ya GF. Matokeo yake ni maandishi yenye ufafanuzi, ambayo yanaweza kutumika kwa njia mbalimbali kusaidia uchakataji wa lugha asilia wa lugha yenye uhaba wa rasilimali na changamano kimofolojia kama isiZulu.

## 1 Utangulizi

Kiasi kikubwa cha data ya ubora wa juu ni muhimu kwa kujenga teknolojia za lugha (LTs) zenye manufaa. Ukosefu huu wa data mara nyingi ni mojawapo ya vikwazo vikubwa katika kuendeleza teknolojia kama hizo kwa lugha kama isiZulu, mojawapo ya lugha za Kibantu rasmi za Afrika Kusini.

Aina ya msingi zaidi ya data inaweza kufikiriwa kama maandishi ya lugha katika umbo la kidijitali linaloweza kuchakatwa na mashine, yanayotolewa kutoka chanzo au aina yoyote na mara nyingi hukusanywa kwa kuweka kidijitali maandishi yaliyoandikwa yaliyopo. Katika enzi ambapo LLM mara nyingi huchukuliwa kama lengo kuu la LT, uundaji wa miundo ya LLM kwa lugha za Kibantu unasalia kuwa changamoto iliyo wazi kutokana na ukosefu wa data ya kutosha. Zaidi ya hayo, hali hiyo inazidishwa na uchangamano wa kimofosintaksia wa lugha hizo, ambao huongeza mahitaji ya ukubwa wa seti za data (Hussen et al., 2025). Njia mojawapo ya kupata manufaa zaidi kutoka kwa seti za data zilizopo ni kupitia ufafanuzi.

Kwa ujumla, ufafanuzi wa kiisimu unahusisha uhusishaji wa nukuu za kifafanuzi au za kichanganuzi na data ya lugha (Ide na Pustejovsky, 2017, uk.2). Mbali na kutoa data tajiri zaidi ya kufunzia LT, data iliyofafanuliwa kiisimu pia hutoa rasilimali kwa isimu ya korasi, uwanja unaokua wa utafiti ndani ya lugha za Kibantu (Prinsloo na de Schryver, 2001; Taljard na de Schryver, 2016).

Kuna aina nyingi za ufafanuzi wa kiisimu. Mifano inayojulikana sana ni uwekaji lebo wa kimofosintaksia (k.m. ulemishaji, uwekaji lebo wa aina za maneno na uwekaji lebo wa kimofolojia), uchanganuzi wa kisintaksia, aina mbalimbali za uchanganuzi wa semantiki (k.m. dhima za semantiki, huluki zilizotajwa, hisia na maoni), uchanganuzi wa wakati na tukio na wa kianga, na uchanganuzi wa kiwango cha diskosi ikijumuisha muundo wa diskosi, urejelezi-shirikishi, n.k.

Vipengele viwili muhimu vya mradi wa ufafanuzi wa kiisimu ni, kwanza, mpango wa ufafanuzi unaofafanua lebo au tagi, na pili, zana ya ufafanuzi inayosaidia ufafanuzi sahihi na wa haraka (Ide na Pustejovsky, 2017, uk.3).

Katika makala haya tunaonyesha jinsi ufafanuzi wa kimofolojia wa isiZulu, ukiegemezwa kwenye seti ya vitambulisho vya ZulMorph, unavyotekelezwa kwa usahihi na kwa ufanisi kwa kurekebisha sarufi rasilimali iliyopo ya GF kwa isiZulu (ZRG) (Marais na Pretorius, 2023) kama zana.

Kwa ufafanuzi wa kimofolojia, mbinu mbili zinaweza kuzingatiwa, nazo ni ufafanuzi wa umbo la nje (mofu) na ufafanuzi wa kikanuni (mofimu). Tofauti hii imebainishwa hasa kuhusiana na ugawaji wa kimofolojia kwa isiZulu na lugha nyingine katika kundi la lugha za Nguni (von der Wense et al., 2016; Moeng et al., 2021).

Tunaanza kwa mjadala wa isiZulu katika Sehemu ya 2, ukifuatiwa na muhtasari mfupi wa Mfumo wa Kisarufi (GF) kama zana ya ufafanuzi katika Sehemu ya 3. Katika Sehemu ya 4, tunaangazia vipengele muhimu zaidi vya sarufi rasilimali ya GF ya isiZulu (ZRG), kabla ya kujadili urekebishaji wake kwa ajili ya ufafanuzi wa kimofolojia katika Sehemu ya 5. Hatimaye, katika Sehemu ya 6, tunalinganisha ZRG iliyorekebishwa na zana mbili za kisasa zaidi za ufafanuzi wa kimofolojia wa isiZulu.

## 2 Vipengele vya mofosintaksia ya isiZulu

Mofosintaksia ya isiZulu kimsingi imejengwa juu ya kanuni mbili, yaani, uainishaji wa nomino (mfumo wa ngeli) na upatanisho wa viambishi (mfumo wa viambishi vya upatanisho). IsiZulu ina mofolojia changamano ya kiambatizi (Poulos na Msimang, 1998, uk.6). Zaidi ya hayo, isiZulu inaonesha kiwango kikubwa cha mabadiliko ya kimofofonolojia (Poulos na Msimang, 1998, kur.515-534). Lugha hiyo ina tahajia ya kiunganishi.

Mfumo wa ngeli za nomino. Nomino katika isiZulu ina sehemu kuu mbili, yaani, kiambishi awali cha nomino (kiambishi awali tangulizi na kiambishi awali msingi) na shina la nomino. Zaidi ya hayo, kila nomino ni ya ngeli fulani inayoitwa ngeli kwa sababu ya umbo la kiambishi awali chake, pia hujulikana kama jinsia ya ngeli yake. Dhana hii ya jinsia ya ngeli ni muhimu kwa kuwa inazalisha upatanisho wa kisarufi kwa njia ya viambishi awali hivi vya ngeli. Ngeli za nomino zimehesabiwa kwa nambari. IsiZulu kina ngeli 18 za nomino. Kwa ujumla, nomino hutokea katika jozi za umoja na wingi. Jozi zinazopatikana kwa kawaida ni 1/2; 1a/2a; 3/4; 5/6; 7/8; 9/10; 11/10; 14/6. Nomino katika ngeli 15, 16, 17 na 18 kwa kawaida hazina umbo la wingi. Ngeli 16, 17 na 18 ndizo zinazoitwa ngeli za mahali (Poulos na Msimang, 1998, Sura ya 1).

Mfumo wa viambishi vya upatanisho. Upatanisho ni kipengele cha kimuundo (kiambishi cha upatanisho/mofimu) ambacho kinaashiria rasmi uhusiano kati ya nomino na maneno mengine katika sentensi. Upatanisho huu wa ngeli za jinsia (tazama hapo juu) lazima uzingatiwe katika sehemu zote za usemi ambazo zimeunganishwa na nomino. Kwa hiyo, tunasema kwamba kategoria za maneno kama vile vitenzi, viwakilishi, vivumishi, virejeshi, vimilikishi n.k. huletwa katika upatanisho wa kiambishi (yaani wa kisarufi) kwa njia ya viambishi hivi vya upatanisho (Kosch, 2006, uk.90).

Kitenzi. Ni kategoria ya neno iliyo changamano zaidi kimofolojia, inayojumuisha mofimu nyingi, yaani mzizi, mofimu inayobeba maana ya msingi ya kitenzi, na viambishi (viambishi awali na viambishi tamati), mofimu zinazoongezwa kwenye mzizi ili kukipa kitenzi thamani yake ya kiutendaji inayohitajika, zikieleza aina mbalimbali za hali, maumbo, nyakati, vipengele na ukanushi. Viambishi awali vinavyoweza kutokea ni, kwa mpangilio, mofimu ya ukanushi, kiambishi cha upatanisho wa kiima, mofimu ya ukanushi, mofimu ya wakati, mofimu ya hali, kiambishi cha upatanisho wa yambwa na kiambishi cha kujirejea. Viambishi tamati vinavyowezekana vinajumuisha viendelezi vya kitenzi, kimalizio cha kitenzi, kiambishi tamati cha uhusika na kiambishi tamati cha amri. Kujaza nafasi hizi mbalimbali za viambishi kunategemea thamani ya utendaji inayohitajika ya kitenzi, huku mzizi ukiwa mofimu pekee inayolazimika.

Uhitaji wa uchanganuzi wa kimofolojia wa kikompyuta kama hatua ya kwanza katika LT kwa isiZulu unaonyeshwa kwa njia ya sentensi izalukazi azizukuziphekela imifino (wanawake hawatajipikia mboga wenyewe) katika Kielelezo cha 1, ikichanganuliwa kwa njia ya ZulMorph (Pretorius na Bosch), kichanganuzi cha kisasa zaidi cha hali-kikomo cha kimofolojia kwa isiZulu (Pretorius na Bosch, 2010).

Kitenzi azizukuziphekela kinajumuisha mofimu saba ambazo zinapaswa kutambuliwa na kufafanuliwa ili kuelewa kikamilifu maana yake. Pia inaunganishwa na kiima cha sentensi (nomino ya ngeli ya 8) kwa njia ya upatanisho wa kiima wa (ngeli ya 8), zi. Kutokana na mfano wetu ni wazi kwamba mara tu sentensi inapofafanuliwa kimofolojia kama ilivyo katika (1), taarifa zake zote muhimu za kimofosintaksia zinajulikana. Hasa, inajumuisha aina nyingine za ufafanuzi kama vile lebo za aina za maneno (k.m. NOUN na VERB mtawalia) na ulemishaji (kama mashina) (alukazi, pheka na fino).

## 3 Kutumia GF kwa ufafanuzi

Sarufi rasilimali ni sarufi kikokotozi inayoweka kielelezo cha mofolojia na sintaksi ya lugha kupitia seti ya kanuni. Inalenga hasa kuwa sahihi na pana katika ufunikaji wake wa muundo wa kilugha wa lugha, na inatumika kwa uchanganuzi na uzalishaji.

Grammatical Framework (GF) (Ranta, 2011) ni urasimi wa sarufi kwa sarufi za lugha nyingi. Inatoa lugha ya programu tendi kwa kufafanua ramani/uhusiano unaoweza kugeuzwa kutoka lugha kati hadi lugha halisi. GF imetumika kwa ajili ya kujenga sarufi rasilimali za kina kwa zaidi ya lugha 40. Inachukuliwa kuwa kilele cha ubora katika uhandisi wa sarufi wa lugha nyingi.

GF inatofautisha kati ya sintaksi dhahania (isiyotegemea lugha) na sintaksi halisi (maalum kwa lugha). Sintaksi dhahania inafafanuliwa kwa seti ya kategoria na seti ya kazi ambazo kwa njia yake miti ya sintaksi dhahania hujengwa. Sintaksi halisi, kwa upande mwingine, hupanga dhana na mahusiano haya katika lugha fulani kwa mujibu wa mahitaji ya kiisimu ya lugha husika na huzalisha miti ya uchanganuzi. Kwa kila kategoria dhahania (cat) na kazi (fun) kuna ufafanuzi unaolingana wa aina ya uwekaji mstari (lincat) na sheria ya uwekaji mstari (lin), kwa mtiririko huo, katika sintaksi halisi. Sarufi ya GF ya lugha nyingi inajumuisha sintaksi moja ya kidhahania na sintaksi halisi kwa kila lugha inayotumika.

p03-01.png

Kielelezo 1: Kuonyesha uchangamano wa kimofolojia wa sentensi ya isiZulu

Kama lugha ya programu, GF ina, mbali na mkusanyaji wake, pia mfumo wa wakati wa utekelezaji wa kufanya uchanganuzi na uwekaji mstari. Tafsiri inaweza kufikiwa kwa kuchanganua sentensi kwa kutumia sintaksi halisi ya lugha moja na kisha kuweka mstari mti wa sintaksi ya kidhahania unaotokana kwa kutumia sintaksi halisi ya lugha tofauti. Ufafanuzi kwa kutumia mfumo wa wakati wa utekelezaji wa GF unaweza kufikiwa kwa kuchanganua sentensi kwa kutumia RG na kuweka mstari miti ya sintaksi ya kidhahania inayotokana kwa kutumia toleo lililorekebishwa la RG linaloingiza ufafanuzi. ZRG imetumika kwa njia hii kwa ugawaji wa uso wa kimofolojia (Mkhwanazi na Marais, 2024).

Kwa kuwa RG imeundwa kuiga muundo wa kina wa kilugha, inasimba taarifa kamili ya kimofosintaksia ya sentensi. Muundo wa kina unasimbwa kwa uwazi katika mti wa sintaksi ya kidhahania, wakati muundo wa uso unasimbwa kwa njia isiyo ya moja kwa moja katika sintaksi halisi na hutumika kutambua umbo sahihi la uso la mti. Kurekebisha RG kwa ajili ya ufafanuzi wa kimofolojia kunahusisha kurekebisha mifuatano ya sarufi ili kufanya muundo wa kilugha uwe wazi katika uwekaji mstari.

Faida moja ambayo mbinu hii inayo juu ya uchanganuzi wa kimofolojia wa kiasilia wa hali-kikomo ni uwezo wa kufanya utatuzi wa utata wa kimofolojia ndani ya sentensi. Katika uchanganuzi wa kimofolojia wa kiasilia wa hali-kikomo, utatuzi wa utata kati ya uchanganuzi mbalimbali unaowezekana huonwa kama hatua inayofuata katika mfuatano wa NLP. Sababu ya hili ni kwamba uchanganuzi wa kimofolojia (wa hali-kikomo) hufanywa kwa maneno ya kilugha na kwa hiyo unaweza kutoa uchanganuzi mbalimbali unaokubalika ambao unaweza tu kutatuliwa utata wake katika muktadha ambamo neno hilo linatokea. Wakati wa kutumia RG kufafanua sentensi, mti wa sintaksi dhahania hutoa muktadha wa kisintaksia. Bila shaka, wakati wa kuchanganua sentensi, utatuzi wa utata wa kisintaksia bado unahitajika, kwa kuwa sentensi inaweza kuwa na michanganuo mingi inayowezekana. Kichanganuzi cha GF kinaweza kutumika kwa njia ya kiuwezekano ili kusaidia katika utatuzi wa utata katika kiwango hiki.

Mara tu ufafanuzi wa kimofosintaksia umefanywa, aina nyepesi za ufafanuzi kama vile uwekaji lebo wa aina za maneno na ulemishaji zinaweza kutolewa kwa urahisi na kwa usahihi kutoka kwake kwa kutupilia mbali baadhi ya vipengele vya ufafanuzi wa kina.

## 4 Sarufi Rasilimali ya isiZulu

ZRG ni utekelezaji wa mofosintaksi ya isiZulu kwa kutumia GF (Marais na Pretorius, 2023). Kando na cats, funs, lincats na lins, miundo miwili ya msingi katika GF ambayo tunaijadili kwa ufupi kwa kutumia mfano katika Kielelezo 4, ni aina za parameter (param) na table (table).

Katika isimu, vigezo ni vipengele vyenye thamani nyingi vinavyowakilisha sifa za kisarufi za msingi za lugha. Katika GF vigezo hivyo ni sehemu ya sintaksi halisi kwa kuwa ni mahususi kwa lugha. Kwa hakika "kubuni mfumo wa vigezo ... ni mojawapo ya kazi kuu katika uandishi wa sarufi ya GF" (Ranta et al., 2020, uk.8). Mfumo wa vigezo wa ZRG una fasili 25 za aina za vigezo.

Majedwali hufanya kazi kwenye aina za vigezo na hutumika, miongoni mwa mengine, kuweka tofauti za kimofolojia na unyambulishaji. Kwa mfano, katika ZRG kigezo RInit, ambacho hutofautisha kati ya herufi tofauti za mwanzo zinazowezekana (irabu au konsonanti yoyote) ya mzizi, kinafafanuliwa kwa kuorodhesha thamani zake zinazowezekana zikitenganishwa na '|':

param RInit = RA | RE | RI | RO | RU | RC; Kielelezo 4 kinaonyesha jedwali linalofanya kazi kwenye RInit kwa kugawa kwa kila thamani ya RInit, kibadala kinachohitajika (cha aina ya Str) cha kiambishi awali cha ala nga-, hivyo kuhakikisha ubadilishaji sahihi wa kimofofonolojia kati ya kiambishi awali na mzizi ambao kimeambishwa awali.

Wakati wa kuunda GF RG, inawezekana ama kujumuisha maumbo yote kamili ya maneno kama mifuatano katika sarufi, na kuunganisha maneno haya kuwa vishazi na sentensi wakati wa utekelezaji, au kujumuisha maneno madogo yenye maana, yenye manufaa, yaani mofu, kama mifuatano inayofungwa pamoja wakati wa utekelezaji kuwa maneno, ambayo nayo huunganishwa kuwa vishazi na sentensi. Kutokana na upunguzaji mkubwa wa ukubwa wa sarufi iliyokusanywa, mbinu ya pili imekuwa mazoea ya kawaida katika uundaji wa GF RG kwa lugha zenye mofolojia changamano.

## 5 Kurekebisha ZRG

Katika sehemu hii tunajadili mbinu ya ufafanuzi iliyochaguliwa kwa ajili ya kazi inayoelezwa katika makala haya, kisha tunazingatia kwa mtazamo wa kivitendo jinsi ambavyo utekelezaji wa urekebishaji wa kimofolojia wa ZRG (MZRG) ungefanywa, na hatimaye tunajadili urekebishaji wenyewe kwa mujibu wa kanuni na maamuzi ya kubuni yanayohusika.

## 5.1 Mbinu ya ufafanuzi wa kimofolojia

Katika ufafanuzi wa umbo la uso, kazi ni kutambua mahali ambapo mipaka ya mofimu inatokea na kuingiza tag sahihi ya kimofolojia kwenye mipaka hii. Kwa lugha zenye kiwango kikubwa cha mabadiliko ya mofofonolojia, hii si kazi ndogo. Kwa hakika, katika kisa cha muunganiko wa mofimu katika isiZulu, swali la mahali pa kuweka alama ya mpaka mara nyingi halina jibu sahihi lililo wazi kutoka mtazamo wa kiisimu au wa kikokotozi. Hata hivyo, mkakati thabiti na wenye utaratibu ni muhimu. Katika ufafanuzi wa kikanoni, kazi ni kutambua mofimu ambazo zimesababisha umbo fulani la uso na kuzalisha tena mofimu hizo katika umbo lao la kikanoni, pamoja na lebo zinazofaa.

Kama ilivyobainishwa kwa kisa cha ugawaji wa kimofolojia wa isiZulu (Mkhwanazi na Marais, 2024), ufafanuzi wa kimofolojia wa umbo la uso na ufafanuzi wa kimofolojia wa kikanoni kwa kawaida hutumikia matumizi tofauti. Hasa, lebo za aina za maneno zinaweza kutolewa kwa urahisi kutoka kwa ufafanuzi wa umbo la uso, wakati ulemishaji unaweza kutolewa kutoka kwa ufafanuzi wa kikanoni.

Katika makala hii, tunazingatia ufafanuzi wa umbo la uso. Zingatia mti wa sintaksi katika Kielelezo 2 ambao unajipanga kwa mstari kuwa sentensi ya isiZulu umfazi uyapheka ('mwanamke anapika') kwa kutumia ZRG ya kawaida. Kumbuka kwamba mti unaonyesha jinsi sarufi inavyotumia mifuatano ya sehemu ndogo za maneno. Mifuatano hii, inayowakilisha mofu, hujifunga pamoja kwa njia maalum wakati wa utekelezaji ili kutoa maumbo sahihi ya uso.

Lengo letu katika kurekebisha ZRG kwa ajili ya ufafanuzi wa kimofolojia wa umbo la uso ni kuzalisha mti wa sintaksi kama ule ulioonyeshwa kwenye Kielelezo 3.

p04-01.png

Kielelezo 2: Mti wa sintaksi wa sentensi ya isiZulu.

p04-02.png

Kielelezo 3: Mti wa sintaksi wa sentensi ya isiZulu iliyofafanuliwa.

## 5.2 Utekelezaji wa MZRG

Kwa kuwa mifuatano yote iliyomo katika ZRG imefafanuliwa katika moduli ya rasilimali ya ResZul, kwa mtazamo wa kivitendo, kurekebisha sarufi kunahusisha kufanya mabadiliko kwenye moduli moja. Kwa kutumia seti ya lebo za ZulMorph kama mwongozo wetu, moduli hii ilibadilishwa kwa utaratibu kwa kuingiza lebo zinazofaa kwenye vipengele vya mfuatano. Kielelezo 4 kinaonyesha badiliko kama hilo, ambalo lilihusisha kuingiza tagi ya mofimu mwishoni mwa kila kipengele cha mfuatano. Kwa hakika, mofu zinazounda mifuatano ya sarufi hupambwa tu kwa tagi zinazofaa. Kielelezo 5 kinaonyesha jinsi urekebishaji wa operesheni hiyo hiyo ungeonekana, ikiwa ufafanuzi wa kikanuni ungezingatiwa. Hapa, ukubwa wa jedwali unapunguzwa ili kuondoa utaratibu wa kushughulikia mpishano wa mofofonolojia. Kumbuka kwamba ingawa hili linawakilisha badiliko kubwa zaidi, ni rahisi kutekeleza, kwa kuwa linajumuisha kurahisisha sarufi kwa njia za kimfumo na zinazotabirika.

Mabadiliko mengine yaliyohitajika kwa ufafanuzi wa juujuu yalikuwa changamano zaidi, kama lile lililoonyeshwa na ulinganisho katika Kielelezo 6. Katika ZRG asilia, operesheni prefix_nasal hufanya ulinganishaji wa muundo kwenye mfuatano wa mzizi katika kauli ya case na kuzalisha kifungu kidogo kinachohitajika, yaani mzizi uliotangulizwa kwa umbo sahihi la sauti ya nazali inayohusishwa na mofimu za ngeli za 9 na 10. Kwa mfano, tawi la kwanza la kauli ya case huwakilisha kisa cha mizizi inayoanza na "ph", ambapo sauti ya nazali hutangulizwa kama "m", huku "h" ikiondolewa kutoka kwenye mzizi. Katika MZRG, alama ya [NPre] inaingizwa, pamoja na alama inayoonyesha ngeli inayohusishwa na kiambishi awali hicho. Hii inazalishwa na operesheni kisaidizi inayoitwa noun_prefix_tag, ambayo thamani ya jinsia ya ngeli na nambari hutolewa kama hoja. Hizi nazo lazima zitolewe kwa prefix_nasal. Kwa kuzingatia kwamba taarifa hii daima ni sehemu ya muktadha wa kisintaksia ambamo prefix_nasal inaitwa, mabadiliko haya yanaweza kuunganishwa kwa urahisi katika sarufi.

Katika idadi ndogo ya visa, ilibidi utofautishaji wa kina zaidi utekelezwe ili kutofautisha visa ambapo mofimu tofauti husababisha mfuatano sawa wa uso. Hii ilihusisha kuongeza matawi ya masharti kwenye operesheni zilizopo.

## 5.3 Kubuni seti ya tagi na mkakati wa ufafanuzi

Ili kudumisha ulinganifu na kazi za awali, seti ya tagi ya ZulMorph na kichanganuzi vilitumika kama hatua yetu ya kuanzia, kwa kuzingatia kwamba vinazalisha maelezo ya kimofolojia ya kikanuni, wakati urekebishaji wetu unalenga maelezo ya kimofolojia ya umbo la uso.

Tofauti kuu katika ufafanuzi wa kimofolojia wa umbo la uso ni utambuzi wa mipaka ya mofimu. Kutokana na kiwango cha juu cha ubadilishanaji wa kimofofonolojia, na hasa muunganiko wa mofimu, unaodhihirishwa na isiZulu, mkakati wa kutambua mipaka hiyo kwa utaratibu ulihitajika.

Kwa kuwa vinatoa maudhui makuu ya semantiki, mizizi na mashina vinapewa kipaumbele. Iwapo mzizi unabaki bila kubadilika wakati wa muunganiko wa mofimu, mofimu iliyo karibu inachukuliwa kuwa imefyonza badiliko hilo. Kwa mfano, wakati kiambishi cha upatanisho cha ngeli ya 9 (chenye umbo la kikanoni e-) kimeambishwa mbele kwenye mzizi wa kitenzi eq, huku ufafanuzi wa ZulMorph ukiwa e[RC][9]eq[VRoot]a[VT], ufafanuzi wa ZRG ni [RC][9]eq[VRoot]a[VT]. Kama ilivyo katika kisa hiki, hii wakati mwingine husababisha mofimu "tupu". Vitambulisho hata hivyo vinaingizwa, kwa kuwa ufafanuzi lazima bado uonyeshe ni mofimu zipi zinazochangia umbo la mwisho la uso. Mbali na visa ambapo kuna tofauti katika seti za vitambulisho vya ZulMorph na MZRG (zitakazojadiliwa baadaye katika sehemu hii), hii inahakikisha kwamba mfuatano wa vitambulisho vya mofimu unafanana kati ya mifumo hiyo miwili kwa neno lolote. Jedwali la 1 linaorodhesha mifano iliyojadiliwa katika sehemu hii, huku ufafanuzi wa ZulMorph ukiwa pamoja na ufafanuzi wa MZRG kwa rangi ya buluu.

Wakati mwingine, shina na mofimu iliyo karibu nayo hubadilika, kama ilivyo katika kisa cha ubapa wa sauti wa mahali unaotokea katika nomino wakati wa kuongeza kiambishi tamati cha mahali. Kwa mfano, kwa shina la nomino -chopho ('ncha (ya dunia/ya sumaku)'), umbo lake la kieneo la umoja ni echosheni. Tunaufafanua huu kama inavyoonyeshwa katika mfano wa 2 wa Jedwali la 1, ambapo -eni inachukuliwa kama kiambishi tamati cha kieneo, ingawa umbo lake la kikanoni ni -ini. Mlolongo wa michakato ya kifonetiki unaosababisha mabadiliko ya aina hii umerekodiwa na Poulos na Msimang (1998), ukionyesha kwamba i ya mwanzo ya kiambishi tamati -ini hupitia ushushaji wa irabu na kuwa e, ambayo kisha huchochea michakato zaidi ndani ya shina la nomino. Katika visa vya mashina yanayoishia kwa e, kiambishi tamati kinachukuliwa kuwa -ni. Kwa hiyo, ufafanuzi wa ezweni ('katika/kwenda nchini') utakuwa e[LocPre]zwe[NStem][5-6]ni[LocSuf] (angalia mfano 3 katika Jedwali 1).

Kwa mofimu nyingine, sehemu zozote za mofimu zinazobaki baada ya mabadiliko ya sauti zinachukuliwa kuwa sehemu ya mofimu hiyo. Kwa mfano, umbo la mahali la nomino ya ngeli ya 1a kudadewenu ('kwa dada yako') limefafanuliwa kama inavyoonyeshwa katika mfano wa 4 wa Jedwali 1.

Kwa ujumla, ikiwa hakuna kanuni nyingine inayoweza kutumika, mipaka ya silabi huongoza utambuzi wa mpaka wa mofimu katika visa vya muunganiko wa mofimu.

Tofauti moja kubwa kati ya ZulMorph na MZRG ni jinsi viambishi awali vya nomino vinavyoshughulikiwa. ZulMorph hutofautisha kwa uthabiti kiambishi awali cha awali (kwa tagi [NPrePre]) na kiambishi awali cha msingi (kwa tagi [BPre]) ambavyo kwa pamoja hujumuisha kiambishi awali cha nomino. Kutokana na mara kwa mara ambapo angalau mojawapo ya mofimu hizi huwa "tupu" kutokana na ubadilishaji wa kimofofonolojia, MZRG huiweka tagi kiambishi awali cha nomino kama mofimu moja yenye tagi [NPre].

p06-01.png

Kielelezo 4: Vipande vya msimbo asilia na vilivyorekebishwa kwa ajili ya kuzalisha vibadala vya kiambishi awali cha ala.

p06-02.png

Kielelezo 5: Msimbo uliorekebishwa kwa ajili ya ufafanuzi wa kikanuni.

Tofauti nyingine muhimu ni ukosefu wa ufafanuzi wa viendelezi vya mzizi wa kitenzi. Huu ulikuwa uamuzi wa kubuni wa ZRG, ambapo viambishi hivyo vilichukuliwa kuwa sehemu ya mizizi ya vitenzi iliyonyambuliwa katika leksimu, badala ya kushughulikiwa kwa tija ndani ya utekelezaji wa mofosintaksia wa ZRG. Kwa hiyo, ushisa hufafanuliwa na ZulMorph kama u[SC][3]sh[VRoot]is[CausExt]a[VT], huku ufafanuzi wa MZRG ukiwa u[SC][3]shis[VRoot]a[VT] (tazama mfano wa 5 wa Jedwali 1).

## 6 Kutumia MZRG

Lengo la sehemu hii ni kuonyesha MZRG ikifanya kazi kama kichanganuzi cha kimofolojia, na kuiweka katika muktadha kama zana miongoni mwa zana nyingine za kisasa za uchanganuzi wa kimofolojia kwa isiZulu. Kwa hiyo tunalinganisha MZRG na ZulMorph (kama zana nyingine inayotegemea kanuni) na CTexT Core Technologies (zana inayoendeshwa na data).

Korasi iliyotumika kama msingi wetu ni treebank ya sentensi 100 zilizochukuliwa kutoka kitabu cha kiada cha isiZulu (Taljaard na Bosch, 1988). Sentensi zilichaguliwa kuwakilisha seti ya sentensi zenye utofauti wa kilugha, zilizotumika awali kuonyesha na kufundisha aina mbalimbali za miundo ya lugha katika isiZulu. Kwa hiyo inawakilisha seti mwafaka ya sentensi kwa kulinganisha uchanganuzi wa ZulMorph na ule wa MZRG. Sentensi 100 zinajumuisha tokeni 243, ambapo 184 ni za kipekee, ingawa zinaonekana katika miktadha tofauti ya kisintaksia (na kwa hiyo zinaweza kuwa na uchanganuzi tofauti).

treebank ya GF inaweza kupatikana kupitia uhandisi wa moja kwa moja au kwa kuchanganua korasi ya sentensi kwa kutumia utendakazi wa uchanganuzi wa kistatistiki wa wakati wa utekelezaji wa GF. Korasi hii ya sentensi 100 ilipatikana kwa kutumia mchanganyiko wa njia zote mbili (Marais na Pretorius, 2023). Sentensi hizo kwa hiyo zilijulikana kuwa ndani ya ufafanuzi wa ZRG asilia.

## 6.1 MZRG ikilinganishwa na zana inayotegemea kanuni

Wakati wa kulinganisha zana mbili zinazotegemea kanuni, mawazo sawa kuhusu utendakazi wa zana hizo yapo, yaani kwamba zana zinazotegemea kanuni zimeundwa kwa ajili ya usahihi na zinaweza kushindwa kabisa kwa pembejeo isiyo sahihi kisarufi au pembejeo iliyo nje ya ufafanuzi wake. Katika kulinganisha MZRG na ZulMorph, lengo si kutathmini usahihi, bali ni kujadili athari za miundo tofauti ya mifumo hiyo miwili kwenye seti ya sentensi zilizoundwa vizuri.

Ingawa korasi yetu ilichaguliwa kuwa tofauti kiisimu, haiwezi kutumika kama msingi unaofaa wa kufikia hitimisho la kitakwimu kuhusu tofauti ambazo ZulMorph na MZRG zingetoa kwenye maandishi ya kawaida ya isiZulu. Hata hivyo, ufahamu fulani bado unaweza kupatikana kwa kukadiria tofauti ndani ya seti hii.

Kwa ulinganisho wetu, tunatumia ZRG asilia na MZRG kuweka mstari sentensi zote 100. Kisha tunatumia ZulMorph kupata uchanganuzi kwa kila tokeni katika uwekaji mstari wa ZRG, ambao kisha hutatuliwa utata kwa mikono. Pia tunafanya kurahisisha kwa uchanganuzi wa ZulMorph ili kupuuza tofauti kuu zinazojulikana kati ya seti hizo mbili, yaani ujumuishaji wa kiambishi awali cha awali cha nomino na kiambishi awali cha msingi, pamoja na viendelezi ndani ya mizizi ya vitenzi.

Kwa hiyo tuna orodha sambamba ya tokeni 243 zilizochanganuliwa kutoka korasi ya sentensi 100, na kusababisha urefu wa wastani wa sentensi wa tokeni 2.4. Kwanza tunaamua uchanganuzi wa kipekee katika kila orodha: orodha ya ZulMorph ina uchanganuzi 187 wa kipekee, wakati orodha ya MZRG ina 188. Tofauti hiyo inatokana na neno ukudla kutumika kama nomino yenye maana ya 'chakula' na kama kitenzi jina chenye maana ya 'kula' katika miti tofauti. Katika umbo lililorahisishwa, ZulMorph daima hutoa uchanganuzi wa kitenzi nomino, yaani uku[NPre][15]dl[VRoot]a[VT], wakati katika miktadha tofauti ya kisintaksia, kulingana na muundo wa mti wa sintaksi dhahania, MZRG hutoa uku[NPre][15]dl[VRoot]a[VT] (katika sentensi yenye maana ya 'Kula ni vizuri') na uku[NPre][15]dla[NStem][15] (katika sentensi yenye maana ya 'Mwanamke anapika chakula.').

p07-patch01.png

Kielelezo 6: Vipande vya msimbo asilia na vilivyobadilishwa kwa ajili ya mizizi iliyotangulizwa kwa sauti ya nazali ya ngeli za 9 na 10.

p07-01.png

Jedwali 1: Ulinganisho wa ufafanuzi wa ZulMorph na MZRG (bluu)

Miongoni mwa tokeni 243 katika kila orodha, uchanganuzi 127 (52.2%) ni sawa, ambapo 101 kati yake ni za kipekee. Maneno haya yanawakilisha yale ambayo hayajapitia ubadilishaji wa mofofonolojia, na hivyo si tu mfuatano wa tagi, bali pia maumbo ya uso ni sawa. Kwa upande mwingine, uchanganuzi 208 (85.6%) hushiriki mifuatano ya tagi inayofanana, ambapo 159 kati yake ni ya kipekee. Katika hali kama hizo, ZulMorph na MZRG hutoa mfuatano wa tagi sawa (mbali na urahisishaji uliotajwa hapo juu), ingawa umbo la uso la tokeni huonyesha ubadilishaji wa mofofonolojia.

Tofauti katika mifuatano ya tagi kwa tokeni zilizobaki ni matokeo ya maamuzi tofauti ya muundo yaliyochukuliwa katika uundaji wa mifumo hiyo miwili, kama vile tofauti katika jinsi upatanisho wa kiima unavyowekwa tagi katika miktadha tofauti, hali ambapo nomino ni za ngeli moja tu na si za jozi ya ngeli (hii haijasimbwa katika ZRG), tofauti katika ZRG kati ya nomino za mahali na vielezi vingine, na tofauti ndogo katika jinsi taarifa ya ngeli inavyohusishwa na tagi fulani, kama vile kiambishi awali cha kiunganishi cha kuwa. Hata hivyo, seti zote mbili za uchanganuzi ni sahihi kabisa kuhusiana na maamuzi haya ya muundo.

## 6.2 MZRG ikilinganishwa na zana inayoendeshwa na data

Baada ya kuonyesha jinsi MZRG inavyolinganishwa na ZulMorph, sasa tunaitofautisha na zana inayoendeshwa na data. Yumkini kichanganuzi cha kimofolojia kinachoendeshwa na data cha kisasa zaidi kinachopatikana bure kwa isiZulu ni zana ya CTexT Core Technologies (CTT) iliyojumuishwa na kifurushi cha Python cha ctextcore (Centre for Text Technology). Inatoa uchanganuzi kwa ingizo lolote, tofauti na ZRG na ZulMorph. Kwa ujumla, zana zinazotegemea kanuni hupatia kipaumbele usahihi kuliko ufunikaji, huku zana zinazotegemea data zikipatia kipaumbele ufunikaji, mara nyingi zikisababisha usahihi wa chini. Hii ni kesi hasa katika mazingira yenye uhaba wa rasilimali.

p08-01.png

Jedwali la 2: Ulinganisho wa awali wa usahihi

Lengo letu katika ulinganisho huu (Jedwali la 2) ni kutoa dalili fulani ya tofauti katika usahihi wa kichanganuzi cha CTT ikilinganishwa na MZRG. Kwa hiyo tunatumia kichanganuzi cha CTT kwenye seti ileile ya sentensi zenye utofauti wa kisarufi. Matokeo yanatathminiwa kwa mikono na mafanikio na makosa yanaainishwa: kwa kila uchanganuzi wa tokeni, tunaonyesha kama ni sahihi, kama shina au mzizi wa tokeni umetambuliwa kwa usahihi, na kama mfuatano wa mofimu unakubalika hata kidogo. Kumbuka kuwa kategoria ya mwisho haizingatii kama uchanganuzi wa tokeni yoyote ile unakubalika kwa neno hilo, bali tu kama mfuatano wa tagi ni ule unaoweza kuwepo katika isiZulu. Makosa ya kawaida ni hali ambapo mizizi miwili au mashina yapo katika uchanganuzi, ambapo viambishi awali vya kitenzi na shina la nomino au viambishi awali vya nomino (visivyo sahihi) na mzizi wa kitenzi vipo, au ambapo viambishi awali vinatokea mwishoni mwa mfuatano.

Wasiwasi mmoja kuhusu kichanganuzi cha CTT ni kutofautiana kwake kuhusiana na umbo la uso au ufafanuzi wa kikanuni. Data ambayo ilifunzwa inajumuisha ufafanuzi wa kikanuni (Gaustad na McKellar, 2024), lakini katika hali nyingi, CTT ilishindwa kutoa maumbo ya kikanuni ya mofimu. Uchanganuzi wetu katika Jedwali la 2 haukuiadhibu CTT kwa hili, lakini inaweza kuwa tatizo kwa kutumia CTT ndani ya mchakato mkubwa wa NLP.

Vipimo vitatu vilifunua vikundi vidogo ndani ya uchanganuzi: seti ya tokeni zilizochanganuliwa kwa usahihi ni kikundi kidogo cha zile ambazo shina au mzizi umetambuliwa kwa usahihi, ambacho nacho ni kikundi kidogo cha uchanganuzi ule unaowakilisha mfuatano wa mofimu unaokubalika. Ikitazamwa kutoka mtazamo wa mtumiaji, kwenye seti ya sentensi zilizoundwa vizuri zenye urefu wa wastani wa tokeni 2.4 kwa kila sentensi, mtumiaji anaweza kutarajia karibu theluthi moja ya uchanganuzi kuwa usiowezekana, huku mzizi au shina likitambuliwa kimakosa. Zaidi ya hayo, mtumiaji anaweza kutarajia chini kidogo ya nusu ya uchanganuzi kutambua kimakosa mzizi au shina na chini kidogo ya 60% ya uchanganuzi kuwa na makosa kwa namna fulani.

Ulinganisho kamili wa usahihi na ufunikaji, kwa kurejelea kipimo cha usahihi na kipimo cha kumbukumbu, wa MZRG na CTT kwenye korasi kubwa zaidi, isiyoratibiwa sana na ya kiasili zaidi uko nje ya wigo wa makala hii na ni sehemu ya kazi ya baadaye. Ulinganisho uliotolewa hapa unapaswa kuchukuliwa kama matokeo ya awali yanayoonyesha kwamba tathmini linganishi ya kina zaidi inaweza kuwa yenye manufaa.

## 6.3 Kupata ufafanuzi sahihi

Tunahitimisha sehemu hii kwa kueleza kwa ufupi mtiririko wa kazi unaohitajika kwa kutumia MZRG, ZulMorph na kichanganuzi cha CTT ili kupata ufafanuzi sahihi wa kimofolojia kwa korasi ya isiZulu.

ZulMorph ni sahihi sana (Bosch, 2020) na ikiwa na leksimu ya maelfu ya vipengele, hutoa ufunikaji bora wa lugha ya isiZulu. Hata hivyo, juhudi za ziada za kibinadamu zinahitajika ili kuondoa utata katika uchanganuzi wote unaowezekana kwa kila tokeni. Aina hii ya mbinu ilifuatwa katika kuendeleza korasi zilizofafanuliwa ambazo kichanganuzi cha CTT kilifunzwa juu yake (Gaustad na McKellar, 2024).

Kichanganuzi cha CTT kitatoa matokeo kwa ingizo lolote, lakini kinahitaji juhudi za ziada za kibinadamu katika kusahihisha uchanganuzi wenye makosa. Uchanganuzi wetu unaonyesha kwamba karibu 60% ya tokeni zinaweza kuhitaji kusahihishwa kwa njia hii, au karibu 50% ikiwa utambuzi sahihi wa mashina au mizizi pekee unahitajika.

MZRG inategemea upatikanaji wa treebank ya GF. Mfumo wa utekelezaji wa GF kwa kushirikiana na ZRG asilia hutoa kichanganuzi cha uwezekano, ambacho kinapunguza juhudi zinazohusika, yaani zile za kubainisha kwa mikono kati ya miti inayowezekana. Mara tu treebank inapopatikana, ufafanuzi wa kuaminika wa hali ya juu, uliowekwa muktadha wa kisintaksia unaweza kuzalishwa kupitia MZRG.

## 7 Hitimisho

Tuliwasilisha toleo lililorekebishwa la ZRG kwa ajili ya ufafanuzi wa kimofolojia (MZRG). Vipengele vya mfuatano wa ZRG vilipambwa kwa lebo za kimofolojia, na kusababisha uchanganuzi wa kimofolojia unaofaa kimuktadha. Urekebishaji huo unadhihirisha kielelezo cha mofosintaksia cha ZRG wakati wa mchakato wa uwekaji mstari. Tulilinganisha MZRG na zana nyingine mbili za kisasa ili kuonyesha jinsi inavyoweza kutumika kwenye seti mbalimbali ya kiisimu ya sentensi za isiZulu.

## Maelezo

1 https://portal.sadilar.org/FiniteState/demo/zulmorph

2 Mofimu ni kipashio kidogo zaidi chenye maana katika sarufi ya lugha na mofu ni utambulishaji wa kifonetiki wa mofimu.

3 Viambishi tamati vya hiari ni pamoja na kipunguzi, kikuzi, kitenzi-jina na cha kike n.k. Havijadiliwi zaidi.

4 Mfumo wa namba za Meinhof

5 Hakuna zaidi ya mofimu moja hasi inayoweza kutokea. Zinatokana na miundo tofauti ya maneno.

## Marejeo

Sonja Bosch. 2020. Computational morphology systems for Zulu-a comparison. Nordic Journal of African Studies, 29(3):28-28.

Centre for Text Technology. CTexT Core Technologies for South African languages.

Tanja Gaustad and Cindy A McKellar. 2024. Updated morphologically annotated corpora for 9 south african languages. Journal of Open Humanities Data, 10(1).

Kedir Yassin Hussen, Walelign Tewabe Sewunetie, Abinew Ali Ayele, Sukairaj Hafiz Imam, Shamsuddeen Hassan Muhammad, and Seid Muhie Yimam. 2025. The state of Large Language Models for African languages: Progress and challenges.

Nancy Ide and James Pustejovsky. 2017. Handbook of Linguistic Annotation, 1st edition. Springer Publishing Company, Incorporated.

Inge M. Kosch. 2006. Topics in morphology in the African language context. Unisa Press.

Laurette Marais and Laurette Pretorius. 2023. Parsing IsiZulu Text Using Grammatical Framework. In Distributed Computing and Artificial Intelligence, Special Sessions I, 20th International Conference, pages 167-177, Cham. Springer Nature Switzerland.

Sthembiso Mkhwanazi and Laurette Marais. 2024. Generation of segmented isiZulu text. Journal of the Digital Humanities Association of Southern Africa, 5(1).

Tumi Moeng, Sheldon Reay, Aaron Daniels, and Jan Buys. 2021. Canonical and surface morphological segmentation for Nguni languages. In Southern African Conference for Artificial Intelligence Research, pages 125-139. Springer.

George Poulos and Christian T. Msimang. 1998. A linguistic analysis of Zulu. Via Afrika Ltd.

Laurette Pretorius and Sonja Bosch. ZulMorph: Finite state morphological analyser for Zulu (Version 20190103).

Laurette Pretorius and Sonja Bosch. 2010. Finite State Morphology of the Nguni Language Cluster: Modelling and Implementation Issues. In Finite-State Methods and Natural Language Processing, pages 123-130, Berlin, Heidelberg. Springer Berlin Heidelberg.

DJ Prinsloo and Gilles-Maurice de Schryver. 2001. Corpus applications for the African languages, with special reference to research, teaching, learning and software. Southern African Linguistics and Applied Language Studies, 19(1-2):111-131.

Aarne Ranta. 2011. Grammatical Framework: Programming with multilingual grammars. CSLI Publications, Stanford, California.

Aarne Ranta, Krasimir Angelov, Normunds Gruzitis, and Prasanth Kolachina. 2020. Abstract syntax as interlingua: Scaling up the Grammatical Framework from controlled languages to robust pipelines. Computational Linguistics, 46(2):425-486.

P.C. Taljaard and S.E. Bosch. 1988. Handbook of IsiZulu. J.L. Van Schaik.

Elsabé Taljard and Gilles-Maurice de Schryver. 2016. A corpus-driven account of the noun classes and genders in Northern Sotho. Southern African Linguistics and Applied Language Studies, 34(2):169-185.

Katharina von der Wense, Ryan Cotterell, and Hinrich Schütze. 2016. Neural morphological analysis: Encoding-decoding canonical segments. In Proceedings of the 2016 conference on empirical methods in natural language processing, pages 961-967.
