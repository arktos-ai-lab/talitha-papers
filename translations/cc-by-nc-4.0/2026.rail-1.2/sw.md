> Machine translation (sw) of "Extension of Linguistic Resources for South African Languages: Part-of-Speech Annotated Domain-Specific Data" by Tanja Gaustad, Roald Eiselen, Cindy Arlene McKellar, https://aclanthology.org/2026.rail-1.2/, licensed Creative Commons Attribution-NonCommercial 4.0 International (https://creativecommons.org/licenses/by-nc/4.0/). Translation by Ernst van Gassen (Arktos AI Lab), made with open models (fix-deepseek-v4-pro, fix-qwen3.5-397b, glossary, madlad-7b, qwen3.6-27b, rescue-deepseek-v4-pro); checked against the original by automated review, and sentences with errors were replaced by another open-model translation; not reviewed by a human; changes were made.

## Upanuzi wa Rasilimali za Kiisimu kwa Lugha za Afrika Kusini: Data Mahususi ya Kikoa yenye Ufafanuzi wa aina za maneno

Tanja Gaustad, Roald Eiselen, Cindy Arlene McKellar

**Taasisi**  
Tanja Gaustad, Roald Eiselen, Cindy McKellar  
Centre for Text Technology (CTexT)  
North-West University, Potchefstroom, South Africa  


## Muhtasari

Katika makala haya, tunawasilisha data mahususi ya kikoa yenye ufafanuzi wa aina za maneno (POS) kwa lugha tisa za Afrika Kusini. Data hiyo imetolewa kutoka vikoa vitano tofauti (vikoa viwili vya kitaaluma, Caps na tasnifu, vikoa viwili visivyo vya kitaaluma, habari na magazeti, na kikoa kimoja cha tamthiliya, riwaya), ikachakatwa mapema kwa usawa, ikawekewa tagi za POS kiotomatiki na kisha kusahihishwa na wataalamu wa kiisimu. Seti za data za serikali za NCHLT zinazotumika sana (Eiselen na Puttkammer, 2014) pia zimewekewa tagi upya kwa seti za sasa za tagi na kusahihishwa kwa mikono. Seti zote mbili mpya za data mahususi za kikoa na seti za data za NCHL zilizowekewa tagi upya zimepakiwa kwenye hazina ya umma. Ili kuonyesha sifa za data ya kikoa ikilinganishwa na data ya serikali, tunajumuisha na kujadili takwimu za data, yaani uwiano wa aina-tokeni (TTR), tokeni kwa kila sentensi na viwango vya nje-ya-msamiati (OOV), pamoja na matokeo ya uwekaji tagi wa POS kwa kutumia tagia msingi iliyofunzwa kwenye data ya NCHLT na kutumika kwenye vikoa tofauti kwa lugha zote. Takwimu za data na matokeo ya POS yanaonyesha wazi kwamba data ya kikoa ni tofauti kwa kiasi kikubwa na data ya serikali: Kwa vikoa na lugha zote, usahihi wa uwekaji tagi unapungua kwa kiasi kikubwa ikilinganishwa na upimaji kwenye data ya serikali ya ndani ya kikoa. Pia, matokeo ya POS kwa vikoa viwili vyenye viwango vya juu zaidi vya OOV kwa lugha zote (Caps na riwaya) ni ya chini zaidi kuliko ya vikoa vingine. Matokeo haya yanasisitiza hitaji la rasilimali za data tofauti zaidi ambazo kwa upande wake zitasaidia katika ukuzaji wa teknolojia za lugha zisizotegemea kikoa.

## Maneno Muhimu

Ufafanuzi wa POS, data mahususi ya kikoa, lugha zenye rasilimali chache, lugha za Afrika Kusini

## 1. Utangulizi na Usuli

Data ni muhimu kwa maendeleo ya hivi karibuni katika uwanja wa Teknolojia ya Lugha ya Binadamu (HLT) na ujifunzaji wa mashine, kwa mfano ujifunzaji wa kina. Zaidi ya hayo, korasi za lugha (mbalimbali) zinafaidi utafiti wa lugha na ujifunzaji wa lugha. Hata hivyo, lugha rasmi za Afrika Kusini bado zina rasilimali chache kutokana na sababu mbalimbali, kama vile ukosefu wa usawa wa kihistoria, vikwazo vya kiuchumi au vizuizi vya kielimu kutaja chache tu. Pia, kama matokeo ya uhaba wa data, aina mbalimbali za data haziwezi kupatikana kwa lugha za Afrika Kusini.

Katika makala haya, tunaelezea data mpya iliyofafanuliwa kwa aina za maneno (POS) kwa lugha tisa za Afrika Kusini zilizotolewa kutoka nyanja mbalimbali, yaani, maandishi ya kitaaluma, maandishi yasiyo ya kitaaluma na hadithi za kubuniwa. Lengo letu ni kupanua data iliyopo iliyotagiwa POS kwa lugha nne rasmi za Afrika Kusini zenye tahajia unganishi, yaani isiNdebele (NR), isiXhosa (XH), isiZulu (ZU), na Siswati (SS), na pia kwa lugha tano zinazoandikwa kwa njia tengamano, yaani Sesotho sa Leboa/Sepedi (NSO), Sesotho (ST), Setswana (TN), Tshivenḓa (VE), na Xitsonga (TS).

Kwa data iliyowasilishwa hapa, tunatumai kutoa mchango mkubwa katika upatikanaji wa nyenzo za hali ya juu zilizofafanuliwa kwa lugha kwa ajili ya maendeleo ya teknolojia za HLT, lakini pia kwa ajili ya utafiti zaidi wa lugha za Afrika Kusini na wanaisimu (wa korasi), wanabinadamu dijitali na wengine, katika nyanja mbalimbali tofauti.

Zaidi ya upatikanaji wa data, imethibitishwa zaidi kuwa teknolojia za Uchakataji wa Lugha Asilia (NLP) zilizofunzwa kwenye nyanja fulani kwa ujumla hufanya kazi vibaya zaidi zinapotumika kwenye nyanja nyingine (Van Asch na Daelemans, 2010; Derczynski et al., 2013; Schnabel na Schütze, 2013; Plank et al., 2014; Eiselen na Gaustad, 2026). Seti hizi mpya za data pia zitaruhusu vitambulishi imara zaidi kufunzwa ili kuboresha ufafanuzi otomatiki katika aina pana zaidi ya nyanja.

Sehemu iliyobaki ya makala hiyo imepangwa kama ifuatavyo: Sehemu ya 2 ina maelezo ya data mahususi ya kikoa iliyojumuishwa katika korasi mpya zilizotolewa, ikifafanua vyanzo vilivyotumika, kiasi cha tokeni zilizojumuishwa pamoja na mjadala wa utaratibu wa uchakataji wa awali na uteuzi wa data uliofuatwa ili kufikia seti za data za mwisho. Uwasilishaji wa takwimu mbalimbali za data katika Sehemu ya 3, ikijumuisha k.m. Uwiano wa Aina-Tokeni (TTR) na tokeni kwa kila sentensi, unatumika kuonyesha tofauti katika muundo na maudhui ya data mahususi ya nyanja kwa lugha tofauti. Katika Sehemu ya 4, ufafanuzi wa POS unaelezwa. Zaidi ya hayo, tunajadili mpangilio wa majaribio ya POS (yasiyo kamili) yaliyofanywa pamoja na matokeo yake kwa kutumia mfano uliofunzwa kwenye data ya serikali na kutumika kwa seti tofauti za data za nyanja. Tunahitimisha kwa muhtasari wa matokeo yetu na maelezo kuhusu kazi ya baadaye katika Sehemu ya 5.

## 2. Data Mahususi kwa Kikoa

Kwa rasilimali za data zilizoelezwa hapa, tuna data iliyofafanuliwa inayotokana na vikoa tofauti kwa lugha tisa za Kibantu za Afrika Kusini. Hii ilisababisha korasi za tokeni kati ya 55,000 na 75,000 kwa kila lugha zilizokuwa na sehemu sawa za aina tano tofauti za maandishi, yaani aina mbili za maandishi ya kitaaluma (mitihani ya Cheti cha Kitaifa cha Juu (Caps), tasnifu za MA/PhD), aina mbili za maandishi yasiyo ya kitaaluma (habari, magazeti) na fasihi (riwaya). Rasilimali zote za data zinapatikana kwa umma (Gaustad, 2026a,b,c,m,n,o,p,q,r). Tunajumuisha pia maelezo ya korasi kutoka kikoa cha serikali, seti za data za Kituo cha Kitaifa cha Teknolojia ya Lugha ya Binadamu (NCHLT) zilizobadilishwa na kurekebishwa. Tazama Jedwali 1 kwa muhtasari kamili wa seti za data za mwisho.

## 2.1. Kiwango cha De Facto: Kikoa cha Serikali

Kwa lugha za Afrika Kusini, maendeleo ya teknolojia za msingi, kama vile vitambuzi vya POS au vitambua huluki zenye majina, yametokana hasa na korasi za uwanja wa serikali, na hivyo kuzifanya kuwa aina ya data ya kiwango cha de facto. Korasi hizi, ambazo awali zilitolewa kama seti za data za NCHLT mwaka 2014 (Eiselen na Puttkammer, 2014), zina data zilizotambaa kutoka kwenye tovuti za serikali ya Afrika Kusini kwa sababu zinapatikana kwa urahisi kiasi na ni bure kutumia. Nyenzo za kimaandishi ni mchanganyiko wa vijitabu, fomu, maandishi ya kisheria, nyenzo za shule, na maudhui ya taarifa kuhusu mada mbalimbali (afya, manispaa za mitaa, utalii, n.k.). Kama sehemu ya kazi iliyoelezwa hapa, korasi za NCHLT zimebadilishwa kwa seti za lebo zilizorekebishwa zilizoanzishwa kama kiwango kipya na kutumiwa katika utafiti wa hivi karibuni (du Toit na Puttkammer, 2021; Gaustad na Puttkammer, 2021; Puttkammer na Gaustad, 2021) na kukaguliwa ubora kwa makini. Hii ilipelekea kuwepo kwa korasi zilizofafanuliwa kiisimu kwa namna moja kwa POS (na lemmas) kwa lugha tisa (Gaustad, 2026d,e,f,g,h,i,j,k,l), na pia kuwezesha kuunganisha seti za data za NCHLT na seti za data za serikali kwa lugha unganishi zilizotolewa hivi karibuni (Gaustad na Puttkammer, 2022), kuongeza data zinazopatikana za serikali kutoka takribani tokeni 50,000 hadi tokeni 100,000 kwa lugha hizi nne.

Ingawa maandishi ya serikali yana aina mbalimbali za maudhui na teknolojia za msingi zilizoundwa zinafanya kazi ipasavyo ndani ya kikoa kile kile, imeonyeshwa kuwa kutumia na kutathmini teknolojia hizi kwenye vikoa tofauti husababisha upotevu mkubwa wa utendaji (Van Asch na Daelemans, 2010; Derczynski na wenzake, 2013; Schnabel na Schütze, 2013; Plank na wenzake, 2014; Eiselen na Gaustad, 2026). Upotevu huu wa utendaji unaweza kusababishwa na tofauti za msamiati, mada, na mtindo wa uandishi kati ya data ya mafunzo na ya majaribio (Manning, 2011), na unaweza kuhisiwa kwa ukali zaidi na watafiti katika nyanja zinazohusiana, ambao wanataka matokeo mazuri bila kujali kikoa asilia ambacho modeli ilifunzwa. Kwa hiyo mpango wa kufafanua data mbalimbali zaidi.

## 2.2. Kiakademia: Mitihani ya Cheti cha Kitaifa cha Juu (Caps)

Chanzo kinachopatikana kwa urahisi cha data za kitaaluma kwa lugha zote rasmi za Afrika Kusini ni mitihani ya Cheti cha Kitaifa cha Juu (inayojulikana kwa kawaida kama "mitihani ya matrik"). Kila mwanafunzi wa shule ya upili nchini Afrika Kusini anatakiwa kuchagua angalau lugha mbili kati ya lugha kumi na mbili rasmi za Afrika Kusini kama masomo ili kuhitimu kupata diploma ya shule ya upili. Angalau moja ya lugha zilizochaguliwa inahitaji kukamilishwa katika kiwango cha "Lugha ya Nyumbani" ambacho kinarejelea lugha ambayo mwanafunzi ameimudu kusoma, kuandika na mawasiliano baina ya watu. Nyenzo za mtihani wa darasa la 12 za miaka iliyopita hutolewa kupitia tovuti ya Idara ya Elimu ya Msingi na kwa kawaida huwa na maswali ya ufahamu wa kusoma pamoja na maandishi ya uandishi wa muhtasari (tazama Sibeko na van Zaanen (2023) kwa mjadala wa kina zaidi wa yaliyomo katika mitihani hii).

Kwa ajili ya uundaji wa korasi hii, tumepakua mitihani ya lugha zote (isipokuwa Kiingereza) iliyojaribiwa kama Lugha ya Nyumbani kuanzia 2017 hadi 2024 na kutumia hatua zetu za uchakataji wa awali (tazama Sehemu ya 2.7) kwa uteuzi wa mwisho wa data. Jedwali la 1 linaonyesha idadi ya tokeni zilizokusanywa na kufafanuliwa kwa kikoa cha Caps kwa kila lugha.

## 2.3. Kiakademia: Tasnifu za MA na PhD

Kando ya data ya kikoa cha Caps inayolenga wanafunzi wa darasa la 12, mfano wa pili wa uandishi wa kielimu ambao tumejumuisha katika ukusanyaji wetu wa data ni tasnifu za Uzamili na Uzamivu. Uandishi katika tasnifu za vyuo vikuu unawakilisha lugha ya kielimu na rasmi na kwa kawaida hulenga uchambuzi wa kina wa somo fulani. Vyuo vikuu vingi vya Afrika Kusini vina hazina za kielektroniki za tasnifu na tafiti, lakini nyaraka nyingi ziko kwa Kiingereza, zikifuatiwa na Kiafrikana. Lugha nyingine za Afrika Kusini zinawakilishwa kidogo, kikwazo kikubwa kikionekana kuwa ni kupata tasnifu katika isiNdebele, Sesotho na Siswati.

p03-01.png

Jedwali 1: Muhtasari wa hesabu za tokeni kwa kila kikoa na lugha kwa korasi za mwisho.

Mara tu data chanzi ilipopatikana, tulitumia hatua zetu za awali za usindikaji ili kuhakikisha utunzaji sawa wa aina zote tofauti za data na kuchagua idadi inayohitajika ya tokeni. Tazama Jedwali la 1 kwa muhtasari wa hesabu za tokeni kwa kila lugha kwa tasnifu za kielimu.

## 2.4. Habari zisizo za kitaaluma

Makala za habari zilizoratibiwa ni za kuelimisha, zinalenga kutoa habari za wakati unaofaa na zisizo na upendeleo, na zimekusudiwa hadhira kubwa na ya jumla zaidi, jambo linalohitaji uandishi uwe rahisi kufikiwa na usio rasmi kuliko maandishi mengi ya utawala wa umma au ya kitaaluma. Maandishi yasiyo ya kitaaluma kwa ujumla yanatanguliza usomaji na ushirikishaji, yakitumia lugha isiyo na utata ambayo imeundwa kwa ajili ya msisitizo, uwazi, na katika baadhi ya matukio hisia za kusisimua (Bhatia, 1993).

Ingawa data ya habari inapatikana kwa urahisi kwa lugha nyingi zenye rasilimali nyingi, hii sivyo ilivyo kwa lugha za Afrika Kusini. Hii kwa kiasi fulani inatokana na vikwazo vya hakimiliki, lakini pia kwa sababu wachapishaji wengi wa habari wanarejea kwenye Kiingereza badala ya kuchapisha kwa lugha nyingi (jambo linalohitaji muda, juhudi, na pesa zaidi).

Vyanzo vifuatavyo vilitumika kukusanya data ya habari:

Gazeti la Dizindaba, gazeti dogo la kibiashara la majimbo ya Rasi ya Mashariki na Magharibi, kwa isiXhosa;

Isolezwe (via Leipzig Corpora Collection, Goldhahn et al., 2012), a daily Durban-based newspaper, for isiZulu;

Limpopo Mirror, gazeti linalozingatia jamii linalohudumia jamii za vijijini kando ya Mto Limpopo, kwa Tshivenḓa;

KZN Namuhla, Gazeti la Jamii lenye habari za sasa na za ndani, kwa isiZulu;

Seipone, jarida la habari za ndani la kila wiki mbili, kwa Sepedi;

Vuk'uzunzele, jarida linalotolewa na serikali, kwa isiNdebele, Sepedi, Sesotho, Setswana, Siswati na Tshivenḓa.

Jedwali la 1 lina hesabu za mwisho za data ya magazeti kwa kila lugha.

## 2.5. isiyo ya kitaaluma: Magazeti

Sawa na habari, majarida huchukuliwa kuwa fasihi maarufu kwa kuwa makala za majarida huandikwa kwa ajili ya na kusomwa na umma kwa ujumla. Ni vyanzo vya habari na kwa kawaida hushughulikia maudhui ya kina zaidi, maalumu au ya kimada ambayo huchapishwa mara chache zaidi kuliko magazeti.

Kwa bahati mbaya, si majarida mengi yanayopatikana (kwa uwazi) kwa lugha za Afrika Kusini. Kwa hiyo, kategoria hii ya data imechanganyika kwa kiasi fulani na yaliyomo hutofautiana kwa kiasi kikubwa kati ya lugha. Vyanzo vifuatavyo vimejumuishwa:

Jarida la Bona, jarida la jumla, kwa Sesotho, isiXhosa na isiZulu;

Pula/Imvula, jarida linalolenga kuelimisha wakulima wanaoibuka, kwa Sesotho, Sesotho sa Leboa, Setswana, isiXhosa na isiZulu (tazama Gaustad et al. (2025) kwa maelezo zaidi);

VIV Mag, jarida la mtandaoni, kwa Xitsonga.

Kwa isiNdebele, Siswati na Tshivenḓa hatukuweza kupata majarida yoyote. Ili bado tufikie jumla ya angalau tokeni 50,000 kwa kila lugha, tuliongeza data iliyojumuishwa kwa kategoria nyingine tatu, yaani habari, riwaya na Caps, lakini kwa matokeo, aina nne tu za korasi za kikoa (badala ya tano) zinapatikana kwa lugha hizi tatu. Tazama Jedwali 1 kwa muhtasari kamili wa hesabu za maneno kwa majarida.

## 2.6. Tamthiliya: Riwaya

Kikoa cha mwisho kilichojumuishwa katika korasi zilizotolewa mahususi kwa kikoa ni riwaya, zinazowakilisha masimulizi ya kubuni. Riwaya kwa ujumla huandikwa ili kuwasilisha hadithi, hisia, na uzoefu, na lugha inayotumika hutofautiana kutoka ya kifasihi na ya kuelezea hadi ya moja kwa moja na ya mazungumzo, kulingana na mtindo wa uandishi na aina ya riwaya. Kwa bahati mbaya, hatuna taarifa za kina kuhusu maudhui au hadhira lengwa ya riwaya zote zilizojumuishwa, kwani taarifa hii mara nyingi haipatikani.

Riwaya katika rasilimali zilizoelezwa zimepatikana kama ifuatavyo:

Riwaya zilizochapishwa na Oxford University Press pamoja na Shuter and Shooter kuanzia 2007 na kuendelea na kupatikana na Kituo cha Afrika Kusini cha Rasilimali za Lugha za Kidijitali (SADiLaR), kwa isiNdebele, Siswati, Sepedi, Sesotho, Setswana, Tshivenḓa, isiXhosa na isiZulu;

Vitabu vya watoto kutoka African Story book kwa Xitsonga;

Vitabu vya watoto kutoka Bookdash kwa Xitsonga.

Jedwali la 1 linaonyesha hesabu za tokeni kwa data kutoka riwaya kwa kila lugha.

## 2.7. Uchakataji wa Awali na Uchaguzi wa Data

Kama hatua ya kwanza, nyaraka zote zilizokusanywa zilitolewa kwa faili za maandishi za UTF-8 na kuunganishwa kwa aina ya chanzo, ikijumuisha alama za kuweka faili za chanzo tofauti zikiwa zimetenganishwa wakati wa uchakataji. Faili zilitenganishwa kwa sentensi na nakala zote halisi zilizo sawa ziliondolewa. Hatua hii ya uchakataji wa awali ilisababisha faili tano tofauti za maandishi za kikoa maalum kwa kila lugha (au nne ambapo magazeti hayakupatikana), kila moja ikiwa na data ya kipekee, iliyotenganishwa kwa sentensi. Kwa sababu ya hali ya kurudiarudia ya chanzo cha data cha Caps, na urudufishaji kamili au sehemu wa makala na hadithi katika baadhi ya vyanzo vya habari, riwaya na magazeti, hatua hii ya kuondoa nakala rudufu iliondoa viwango tofauti vya data kwa lugha na vikoa tofauti: data ya Caps kwa lugha zote ilipunguzwa kwa 20%–25% ilhali vikoa vingine vilipata upunguzaji mdogo zaidi, mara nyingi chini ya 10%, isipokuwa vichache katika riwaya za isiNdebele (44%), magazeti ya Xitsonga (63%) na habari za isiXhosa na isiZulu (42% na 89% mtawalia). Matokeo ya hatua hii ya kwanza ya uchakataji wa awali yalikuwa mkusanyiko mkubwa wa maandishi kwa kila kikoa ambao ulihakikisha kuna nafasi ya kutosha ya kuondoa sehemu zisizohitajika ili data ya mwisho iwe ya ubora bora zaidi. Hesabu za maneno zilianzia 500,000+ kwa lugha zenye rasilimali nyingi, kama isiXhosa na Sepedi, na 30,000 kwa kila kikoa kwa lugha ndogo, zenye rasilimali chache, kama isiNdebele na Siswati.

Machapisho katika lugha za Afrika Kusini mara nyingi huwa na sentensi au vifungu vya maneno vingi vya Kiingereza au lugha nyingine za Afrika Kusini vilivyochanganywa na lugha kuu ya waraka. Ili kuhakikisha kwamba data inayotumika kwa uwekaji tagi wa POS iko hasa katika lugha lengwa, data yote ilipangwa kwa kutumia kitambulishi cha lugha cha kibiashara. Sentensi zilizotambuliwa kuwa za lugha fulani kwa uwezekano ulio juu ya kizingiti kilichowekwa zilihifadhiwa, sentensi zozote zenye uwezekano wa chini zilitupwa. Kwa kuwa baadhi ya lugha zinachukuliwa kuwa na uhaba wa rasilimali, baadhi ya aina za maandishi mahususi ya kikoa zilikuwa vigumu sana kupatikana, na baadhi ya lugha zinafanana sana, jambo linalofanya utambuzi usio sahihi uwezekane zaidi, kizuizi cha uwezekano kiliwekwa tofauti kwa kila lugha na kikoa. Hii ilihakikisha kwamba data iliyohifadhiwa ilikuwa bora iwezekanavyo bila kutoa dhabihu nyingi na kushuka chini ya viwango lengwa vinavyohitajika kwa mradi wa ufafanuzi. Lugha na vikoa vyote vilichujwa kwa ajili ya utambuzi wa lugha kwa angalau uwezekano wa 50%, huku baadhi ya lugha na vikoa vyenye rasilimali nyingi zaidi vikichujwa hadi juu kama 80%.

Kwa kuwa vyanzo vingi vya data vilianzia kama hati za PDF, vilihitaji kutolewa kuwa maandishi ya kawaida. Kwa hati za kisasa zaidi, hii inafanya kazi vizuri sana, lakini hati za zamani zinahitaji kufanyiwa OCR ili kuunda miundo yao ya maandishi inayolingana. Hii inaweza kusababisha kuanzishwa kwa makosa, kama vile herufi zisizokuwepo (zinazosababishwa na alama za kidiakritiki zilizovunjika), maneno yaliyogawanyika au kuunganishwa, na makosa ya tahajia. Ili kupunguza matatizo haya, maandishi yalichujwa kwanza kupitia hati ya kusafisha iliyoondoa mistari yoyote iliyokuwa na herufi zisizo za kawaida katika lugha hiyo ili kuondoa viashiria vya matamshi vilivyovunjika, na kisha kukaguliwa tahajia ili kuondoa makosa ya tahajia yaliyosababishwa na OCR isiyo sahihi. Wakati wa awamu hii ya kusafisha, sentensi zote zilikaguliwa tahajia na kuchujwa kulingana na asilimia ya maneno yaliyoandikwa kwa usahihi. Kwa kuwa vikagua tahajia vya lugha unganishi vina kiwango cha chini cha utambuzi na vikoa na lugha tofauti zilikuwa na viwango tofauti vya data ya ziada iliyopatikana, si lugha zote zilichujwa kwa asilimia sawa ya maneno yaliyoandikwa kwa usahihi. Asilimia ya chini kabisa iliyotumika ilikuwa 60%, ikitumika tu kwa lugha unganishi kutokana na idadi kubwa ya maneno yaliyoandikwa kwa usahihi ambayo vikagua tahajia haviwezi kuyatambua. Lugha nyingine zilichujwa ama kwa 70% au 80% ya maneno yaliyoandikwa kwa usahihi kwa kila sentensi, kutegemea kiwango cha data ya ziada iliyopatikana.

Baada ya kukagua tahajia, data iliyobaki ilichujwa zaidi ili kuondoa sentensi zilizovunjika zilizosababishwa na uchimbaji wa PDF, vichwa vya habari na vipengele vya orodha. Kwa kuwa uwekaji tagi wa POS unategemea muundo wa sentensi, uchujaji ulifanyika kwa jaribio la kuhifadhi sentensi kamili pekee, yaani sentensi zinazoanza na herufi kubwa na kumalizia kwa alama ya uakifishaji ya kumalizia sentensi au nukta mbili. Katika hatua hii, sentensi zozote zilizoundwa na zaidi ya nusu ya herufi kubwa pia zilichujwa ili kuondoa maelekezo na vichwa vya habari visivyo kamili vilivyopo katika data ya Caps.

Hatua hizi zote za kusafisha zilimaanisha kwamba data iliyobaki haikuwa tena maandishi yanayoendelea kama yanavyopatikana katika hati za kawaida. Pia ilisababisha kiasi kikubwa cha pili cha data kuondolewa. Data iliyotengwa katika hatua hii (bila kuhesabu data iliyokuwa tayari imeondolewa wakati wa uondoaji nakala rudufu) ilikuwa na wastani wa 48% ikihesabiwa katika lugha na vikoa vyote. Lugha unganishi hata hivyo zilipata hasara ya wastani ya data ya juu zaidi kuliko lugha tenganishi (43% kwa lugha tenganishi na 54% kwa lugha unganishi), hasa kutokana na matatizo yaliyotajwa hapo awali ya kukagua tahajia kwa lugha ambatizi sana. Tofauti nyingine katika kiasi cha data kilichotupwa zinaweza kuhusishwa na ubora wa pembejeo asili huku maandishi yanayotoka kwenye PDF za zamani yakiwa na matatizo zaidi. Kwa kuzingatia kiasi kilichowekwa cha data cha kufafanuliwa kwa kila kikoa, mchakato mkali wa kusafisha ulihakikisha data ya mwisho itakuwa ya ubora na utumiaji wa juu zaidi iwezekanavyo.

Kwa baadhi ya vikoa na lugha data nyingi zaidi ilibaki kuliko ilivyohitajika kwa ufafanuzi, kwa hivyo data iliyobaki katika hatua hii ilipunguzwa zaidi hadi takriban kiasi kilichotakiwa, huku nafasi fulani ikiachwa kwa hatua ya mwisho ya kusafisha. Wakati wa hatua hii ya uteuzi wa data, vipande nasibu vya sentensi 10 vilichaguliwa kwa namna ambayo data kutoka kila faili ya uteuzi asili ilijumuishwa na faili kubwa zilichangia vipande vingi zaidi kuliko faili ndogo. Kwa njia hii uteuzi wa data ulisambazwa kwa usawa katika faili zote za awali.

Hatua ya mwisho ya uchakataji wa awali iliyotumika ilikuwa ukaguzi wa ufanano. Kwa kuwa ufafanuzi wa POS ni ghali na bajeti ya mradi huu ilikuwa ndogo, ni kiasi fulani tu cha data kutoka kila kikoa kingeweza kufafanuliwa. Kwa sababu hii tulijaribu kuepuka urudufishaji (wa karibu) wa sentensi ili kujumuisha data mpya zaidi na ya kipekee. Sentensi zilizokuwa sawa isipokuwa kwa herufi moja, nambari moja au neno moja zilikuwa nyingi hasa katika data ya Caps. Ili kuondoa sentensi hizi zinazokaribia kufanana, data yote iliyochaguliwa (kwa kila kikoa) ilipitishwa kwenye hati ya uchujaji wa ufanano. Hati hiyo ililinganisha kila sentensi mpya na sentensi zote zilizokuwa zimehifadhiwa awali kwa kupima umbali wa Levenshtein kati ya sentensi hizo. Sentensi zenye ufanano wa asilimia 70 na zaidi zilitupwa huku sentensi zisizofanana sana ziliongezwa kwenye data iliyohifadhiwa ili zilinganishwe na sentensi za baadaye. Mchakato huu ni wa polepole kiasi, ndiyo maana ulifanywa tu baada ya uteuzi wa data ulioelezwa katika aya iliyotangulia. Uondoaji nakala rudufu unaozingatia ufanano ulisababisha kiasi kidogo sana cha data kutupwa, huku karibu kila kikoa kikipata hasara isiyozidi 1%. Isipokuwa kwa hili lilikuwa kikoa cha Caps ambapo hasara ya data ilikuwa wastani wa 6% kutokana na hali ya kurudiarudia sana ya data ya kikoa hiki.

## 3. Takwimu za Data

Jedwali la 2 linaonyesha muhtasari wa takwimu muhimu za rasilimali za lugha zilizowasilishwa katika makala haya. Tumejumlisha hesabu tofauti kwa lugha zilizoandikwa kwa kuunganisha na kutenganisha kwa maslahi ya usomaji wa jedwali na tunaripoti mikengeuko ya kawaida. Muhtasari huu—pamoja na matokeo ya POS yaliyojadiliwa katika Sehemu ya 4—unatumika kuonyesha ufanano na tofauti kati ya vikundi vya lugha na vilevile vikoa, na kwa matumaini unaonyesha hitaji la data mahususi kwa kikoa ili kuleta utofauti katika maudhui ya rasilimali za lugha zilizopo.

Uwiano wa aina-tokeni (uliosawazishwa) (TTR) unaonyesha athari za othografia mbili tofauti zinazotumika kwa lugha za Kibantu za Afrika Kusini: Lugha zilizoandikwa kwa kuunganisha (NR, SS, XH, ZU) zina thamani za juu zaidi za TTR kuliko lugha zilizoandikwa kwa kutenganisha (NSO, ST, TN, TS, VE). Zaidi ya hayo, sentensi kwa kawaida ni fupi, yaani zina tokeni chache, kwa lugha zinazoandikwa kwa kuunganisha ikilinganishwa na zile zinazoandikwa kwa kutenganisha (angalia Prinsloo na de Schryver (2002) kwa mjadala wa kina zaidi wa vipimo hivi na umuhimu wake kwa muktadha wa Afrika Kusini).

Ili kupima tofauti za kileksika kati ya vikoa, viwango vya maneno nje ya msamiati (OOV) pia vinajumuishwa. Hivi vinaonyesha uwiano wa maneno yasiyojulikana kuhusiana na korasi ya jumla, katika kesi yetu korasi ya mafunzo ya NCHLT iliyo na data za serikali. Thamani zilizoripotiwa katika Jedwali 2 zinaonyesha vizuri kwamba korasi zote za vikoa tofauti zina kiasi kikubwa cha vipengele vipya vya msamiati ambavyo havipo katika data za mafunzo za NCHLT, na hivyo kuchangia katika mseto wa maudhui ya kileksika yanayopatikana.

p06-01.png

Jedwali 2: Muhtasari wa takwimu za data za kikoa mahususi huku lugha zikiwa zimewekwa wastani kwa kila mtindo wa uandishi (mkengeuko wa kawaida katika mabano).

Wakati wa kulinganisha thamani za vikoa tofauti, tunaona kwamba habari (kwa lugha zinazoandikwa kwa kuunganisha) na Caps na habari (kwa lugha zinazoandikwa kwa kutenganisha) zina TTR ya juu zaidi, ilhali korasi ya mafunzo ya NCHLT na tasnifu (kwa mitindo yote miwili ya uandishi) zina TTR ya chini zaidi. Hii inaashiria urudiaji zaidi katika vikoa viwili vyenye thamani za chini za TTR, jambo ambalo linapatana na matumizi ya lugha yaliyoratibiwa zaidi (tasnifu na data za serikali) pamoja na mwelekeo/mada finyu zaidi (tasnifu). Vivyo hivyo, habari, NCHLT train na tasnifu (kwa lugha za kuunganisha) na habari, magazeti na NCHLT train (kwa lugha za kutenganisha) zote zina sentensi ndefu, ilhali riwaya na maandiko ya Caps (kwa mitindo yote miwili ya othografia) yanajumuisha sentensi fupi. Hii inaweza kuhusishwa na kiwango kinachotarajiwa cha umahiri wa lugha wa hadhira inayolengwa, yaani wanafunzi wa lugha wa darasa la 12 kwa Caps na wasomaji wachanga kwa angalau sehemu ya riwaya. Kwa kuvutia, viwango vya OOV vilivyozingatiwa kwa riwaya na Caps (tena kwa mitindo yote miwili ya uandishi) pia vinaonyesha kiwango cha juu zaidi cha msamiati ambao haupo katika data ya mafunzo ya NCHLT. Kama tutakavyoona katika mjadala wa matokeo ya POS katika Sehemu ya 4.3, hii inaashiria ukweli kwamba nyanja hizi mbili ni tofauti zaidi na data ya serikali.

## 4. Uwekaji Tagi wa POS

## 4.1. Ufafanuzi wa POS na Seti za Tagi

Baada ya kukamilisha upatikanaji wa data, uchakataji wa awali na uteuzi wa mwisho wa data, tuliendelea na ufafanuzi wa POS. Katika hatua ya kwanza, data zote zilitiwa maelezo kiotomatiki kwa taarifa za POS kwa kutumia Huduma za Wavuti za CTexT NCHLT zinazopatikana kwenye https://hlt.nwu.ac.za/. Ufafanuzi huu wa kiotomatiki ulikaguliwa baadaye na, ikihitajika, kusahihishwa na wataalamu wa lugha. Katika hatua hii, makosa ya tahajia, makosa ya OCR na masuala mengine kutokana na michakato isiyokamilika ya uwekaji kidijitali na uchimbaji pia yalitambuliwa na kusahihishwa kwa mikono.

Tofauti na seti ya lebo za POS za Kiingereza, kwa mfano seti ya Penn Treebank yenye jumla ya lebo 48 (Marcus et al., 1993; Taylor et al., 2003), au seti ya lebo ya Universal POS (UPOS) (Petrov et al., 2012) yenye lebo 17, seti kamili ya lebo za POS kwa lugha za Kibantu kwa kawaida ni kubwa zaidi kwa kiasi kikubwa ili kukidhi utofautishaji wa vipengele vya kiisimu kama vile ngeli (zinazohesabiwa kati ya aina 12 na 20 tofauti), viambishi mbalimbali vya upatanisho, pamoja na aina za ziada za viwakilishi. Ingawa kumekuwa na majaribio kwa Lugha chache za Kibantu kutumia seti ya lebo ya UPOS isiyotegemea lugha (Dione et al., 2023; Gaustad et al., 2024), kupata lebo za UPOS zinazolingana kwa baadhi ya kategoria za POS mahususi kwa Kibantu kumeonekana kuwa changamoto.

Kwa data iliyowasilishwa hapa, seti kamili za lebo za POS zinaanzia lebo 107 kwa lugha za kuunganisha maneno hadi kati ya lebo 197 (NSO) na 243 (VE) kwa lugha za kutenganisha maneno. Sababu kuu ya seti kubwa zaidi za lebo za POS kwa lugha zinazoandikwa kwa kutenganisha maneno iko katika tahajia: tokeni zinazoandikwa kwa kuambatanisha kwa isiNdebele, isiXhosa, isiZulu na Siswati (na kwa hiyo hazitagiwi tofauti), zinahitaji lebo yao wenyewe ya POS katika lugha zinazoandikwa kwa kutenganisha maneno, kwa mfano PART kwa chembe au MORPH kwa viashiria vya wakati, hali na ukanushi. Itifaki za POS zenye seti husika za tagi, mifano na maelezo zinasambazwa pamoja na data.

## 4.2. Majaribio ya POS na Watagishaji

Katika jitihada za kupata taswira ya kwanza ya athari za vikoa tofauti kwenye usahihi wa uwekaji tagi wa POS, tulifanya jaribio la msingi na lisilo kamili kwa kutumia modeli iliyofunzwa kwenye data ya serikali kwa kila lugha na kisha tukatumia vifaa hivyo vya msingi vya kuweka tagi za POS kwa kila seti ya data ya kikoa tofauti kwa zamu. Vitambulishi mahususi vya lugha vilifunzwa kwenye data ya mafunzo yenye maelezo ya POS ya NCHLT kwa kutumia mfumo wa FLAIR wa biLSTM-CRF (Akbik et al., 2019) na upachikaji wa herufi wa nyuma wa FLAIR (Eiselen, 2023a,b,c,d,e,f,g,h,i). BiLSTM ina vitengo 512 vya siri vilivyofunzwa kwa upeo wa vipindi 80 kwa ukubwa wa kundi wa 128.

Upachikaji haukuboreshwa kwa mafunzo ya ziada wakati wa mafunzo. Ili kuhakikisha matokeo yanayolinganishwa katika lugha na vikoa, majaribio yalitumia usanifu sawa wa kitambulishi kwa lugha zote, ingawa kunaweza kuwa na mipangilio bora zaidi kwa lugha binafsi, kama vile kutumia modeli tofauti za upachikaji, ukubwa tofauti wa kundi, au idadi tofauti za vitengo fiche.

## 4.3. Matokeo ya POS

Matokeo ya vifaa vya kuweka tagi vilivyofunzwa kwenye data ya NCHLT na kutumika kwa kila kikoa na lugha yanawasilishwa katika Kielelezo 1a (kwa kila lugha na kikoa) na 1b (kwa kila kikoa). Matokeo haya yanaonyesha wazi asili na kiwango cha kushuka kwa usahihi wa uwekaji tagi wakati data yetu kutoka vikoa tofauti inapowekwa maelezo kiotomatiki.

Kwanza, tathmini za majaribio ya ndani ya kikoa cha NCHLT katika Kielelezo 1a zinaonyesha utendaji bora katika lugha zote, na katika hali nyingi zinawazidi kwa kiasi kikubwa viwekaji tagi vya POS katika vikoa vingine. Hili linaweza pia kuonekana katika Kielelezo 1b huku isiNdebele ikiwa thamani ya nje isiyo ya kawaida ya data ya majaribio ya NCHLT. Uharibifu kwa vikoa vingine unaonekana zaidi kwa vikoa vya Caps na riwaya, kukiwa na kurudi nyuma kwa kati ya ~4% (ZU Caps) na ~13% (riwaya za ST na SS) katika usahihi kamili.

Matokeo haya ya usahihi pia kwa ujumla yanaakisi viwango vya OOV vya seti mbalimbali (tazama Jedwali 2), huku Caps na riwaya zikionyesha viwango vya juu zaidi vya OOV, wakati data za magazeti na habari zina viwango vya chini vya OOV, na kwa ujumla zinazidi vikoa vya Caps na riwaya, kama inavyoonyeshwa katika Kielelezo 1b. Kielelezo hiki pia kilionyesha vizuri kwamba riwaya zina usambaaji mpana zaidi wa usahihi wa uwekaji tagi, zikifuatiwa na Caps na tasnifu, wakati habari na magazeti vinafanya kazi kwa usawa zaidi katika lugha zote (kukiwa na thamani mbili dhahiri za nje: NSO inafanya vizuri zaidi kwa magazeti na NR inafanya vibaya zaidi kwa habari).

Aidha, kuna (tena) tofauti ya wazi kati ya mitindo miwili ya othografia: Lugha tenganishi kwa ujumla hufanya vizuri zaidi kuliko lugha unganishi, ingawa kuna baadhi ya thamani za nje mahususi kwa lugha na kikoa katika matokeo. Siswati, kwa mfano, inafanya kazi katika kiwango sawa na lugha tenganishi kwenye majaribio ya NCHLT na vyanzo vya magazeti/habari, lakini inafanya vibaya zaidi kwenye kikoa cha tasnifu. Sesotho pia inafanya kazi sawa na lugha nyingine tenganishi kwenye seti ya majaribio ya NCHLT, lakini inafanya kazi kwa kulinganishwa na lugha unganishi kwa seti za Caps, riwaya na tasnifu. Kitu kingine kinachojitokeza wazi ni majarida kwa Xitsonga, ambayo ndiyo kikoa chenye utendaji mbaya zaidi kwa lugha hiyo. Hii inaweza kwa kiasi fulani kutokana na ukweli kwamba jarida ambalo data ilitolewa lina idadi kubwa kiasi ya hadithi fupi za mfululizo, ambazo zinaonyesha sifa zinazofanana zaidi na riwaya kuliko maudhui ya kawaida ya jarida.

Kwa kuhitimisha, kiwekaji tagi cha Sesotho sa Leboa kinafanya vizuri zaidi katika vikoa tofauti, wakati matokeo ya usahihi wa uwekaji tagi wa isiNdebele kwa ujumla ni mabaya zaidi kwa vikoa tofauti, isipokuwa kikoa cha tasnifu ambapo Siswati inafanya vibaya zaidi. Kwa lugha zote, riwaya ndicho kikoa kigumu zaidi kukabiliana nacho chenye alama za jumla mbaya zaidi, kikifuatiwa na kikoa cha Caps, wakati data za majarida, habari na tasnifu zote zinafanya vivyo hivyo, isipokuwa moja au mbili.

## 5. Hitimisho na Kazi za Baadaye

Katika makala hii, tumewasilisha data mpya kutoka vikoa vitano tofauti kwa Lugha tisa za Kibantu za Afrika Kusini, pamoja na data ya NCHLT iliyofafanuliwa kwa usawa kwa POS, kwa lengo la kusaidia kupunguza uchache wa data na kuchangia katika mseto wa rasilimali za lugha kwa lugha hizi. Takwimu za data zilizojumuishwa na matokeo ya usahihi wa POS ya kitambulishi cha "kawaida" kilichofunzwa kwa data ya serikali na kutumika kwa vikoa tofauti yanaonyesha tofauti katika maudhui na muundo wa data kutoka vikoa visivyo vya serikali: Katika data yetu, tunaona kwamba vikoa visivyo vya kitaaluma vya habari na majarida vinafanana zaidi na data ya serikali kuliko tasnifu za kitaaluma, wakati data ya Caps (ya kitaaluma) na riwaya (za kubuni) hazifanani kabisa na data ya serikali.

p08-01.png

(a) Ramani ya joto ya usahihi wa utambulishaji wa POS kwa kila lugha na kikoa. Kumbuka kuwa matokeo ya magazeti na habari katika NR, SS, na VE yamehifadhiwa sawa (kama ilivyoelezwa katika Sehemu ya 2.5).

p08-02.png

(b) Mchoro wa kisanduku wa usahihi wa uwekaji tagi wa POS kwa kila kikoa.

Kielelezo 1: Matokeo ya usahihi wa uwekaji tagi wa POS kwa kila lugha na kikoa kwa modeli iliyofunzwa kwenye data ya NCHLT.

Matokeo haya yanaonyesha umuhimu wa kujumuisha vyanzo vya data mbalimbali iwezekanavyo katika rasilimali kwa lugha yoyote na yanaweza kutumika kuongoza juhudi za baadaye za upatikanaji na ukusanyaji wa data. Zaidi ya hayo, data mahususi kwa kikoa ni muhimu ili kupima uwezo wa kujumlisha na utendaji wa teknolojia za msingi, kama vile vitambulishi vya POS, hasa ikiwa teknolojia hizi zinatumika kwenye vikoa vipya katika Binadamu Dijitali kwa mfano. Kuongeza aina mbalimbali za data maalum za kikoa kwenye seti za mafunzo kunaweza pia kuongeza usahihi wa uwekaji tagi wa POS au utambuzi wa huluki zenye majina, jambo ambalo linaweza kuboresha kazi za mkondo wa chini, kama vile uchanganuzi wa utegemezi au tafsiri ya mashine.

Kwa kutumia data iliyowasilishwa hapa, kazi ya baadaye itajumuisha kujenga teknolojia za msingi zilizoboreshwa na zinazojitegemea zaidi kikoa. Tunapanga kufanya rasilimali hizi zipatikane kama vifurushi vya python vya programu huria, na pia kuziunganisha katika API ya wavuti iliyopo ya NCHLT kwa ufikiaji rahisi na matumizi na watafiti, pia nje ya HLT. Zaidi ya hayo, tutaendelea kuchunguza athari za vikoa tofauti na uchache wa data kwenye utendaji wa teknolojia ya msingi.

## 6. Mazingatio ya Kimaadili na Mipaka

Data iliyoelezwa katika makala hii imekusanywa kwa uangalifu mkubwa unaozingatia viwango vya juu zaidi vya maadili vinavyowezekana, na tunatumaini kuwa tunakuza upatikanaji wa data mbalimbali kwa usawa zaidi kwa kufanya rasilimali hizi zipatikane waziwazi katika hazina ya SADiLaR.

Kizuizi kikuu cha kazi iliyowasilishwa kinatokana na data iliyopatikana: Kama ilivyoelezwa kwa kina katika Sehemu ya 2, kutokana na uchache wa chaguo kwa lugha za Kibantu za Afrika Kusini, chaguzi zote zilizowezekana zililazimika kufuatiliwa ili kupata data ya kutosha ya ubora wa juu kwa korasi lengwa maalum za kikoa zenye angalau tokeni 10,000 kila moja. Hii inasababisha data tofauti zaidi kuliko ingekuwa kwa lugha zenye rasilimali nyingi zaidi, na hivyo kuathiri ujumlishaji wa data na matokeo yaliyopatikana kwenye data. Hata hivyo, tunaamini rasilimali za data tofauti zaidi ni za thamani bila kujali kizuizi hiki kinachowezekana.

## 7. Shukrani

Utafiti huu ulifadhiliwa na Kituo cha Afrika Kusini cha Rasilimali za Lugha za Kidijitali (SADiLaR) chini ya miradi "Uboreshaji wa korasi za lugha kwa lugha za Afrika Kusini" na "Usasishaji na upanuzi wa rasilimali za lugha na teknolojia za msingi kwa lugha za Afrika Kusini". SADiLaR ni miundombinu ya utafiti iliyoanzishwa na Idara ya Sayansi na Ubunifu (DSI) ya serikali ya Afrika Kusini kama sehemu ya Ramani ya Miundombinu ya Utafiti ya Afrika Kusini (SARIR).

## Maelezo

1 Tazama chapisho la blogu "NLP with low-resourced languages: beyond bean counting artefacts" (https://keet.wordpress.com/2026/01/) na Keet na Khumalo (2026) kwa mjadala kuhusu utajiri wa rasilimali za lugha.

2 Kazi ya Afrikaans inafanywa sasa na data hiyo pia itatolewa hivi karibuni.

3 Kwa isiZulu na Sepedi, data ni mchanganyiko wa tokeni 20,000 na 30,000 zilizofafanuliwa awali mtawalia (Gaustad, 2024a,b) (zilizotumika kama ushahidi wa dhana ili kupata fedha) pamoja na data ya ziada ili kutengeneza korasi kamili ya angalau tokeni 55,000 kwa lugha.

4 Seti za data za asili za NCHLT zinapatikana katika Puttkammer et al. (2014a,b,c,d,e,f,g,h,i).

5 Ikijumuisha Lugha ya Ishara ya Afrika Kusini (SASL) ambayo ilitambuliwa kama lugha rasmi mwaka 2023.

6 https://www.education.gov.za/Curriculum/NationalSeniorCertificate(NSC)Examinations.aspx

7 https://dizindaba.co.za/

8 https://corpora.uni-leipzig.de/

9 https://www.limpopomirror.co.za/

10 https://kznnamuhlanews.co.za/

11 https://seiponemadireng.co.za/

12 https://www.vukuzenzele.gov.za/

13 https://www.bona.co.za/

14 https://www.vivmag.co.za/

15 https://sadilar.org/en/

16 https://www.africanstorybook.org/

17 https://bookdash.org/

18 Takwimu kamili za data kwa lugha moja moja zinapatikana katika Jedwali 3 katika Kiambatisho A.

19 Uwiano wa aina na tokeni unasawazishwa kwa kila tokeni 1,000.

20 Vipaketi vya msingi vya Python vinapatikana kwenye https://pypi.org/project/ctextcore/.

21 Kwa lugha nyingi zilizojumuishwa, tulikuwa na ufikiaji wa mtaalamu mmoja tu wa lugha aliye na uwezo (hali ya ukosefu wa rasilimali inatumika pia kwa wataalamu wa lugha), na hivyo hatuwezi kuripoti makubaliano kati ya wafafanuzi.

22 Uchambuzi wa kina zaidi wa urekebishaji wa kikoa uko nje ya upeo wa makala hii. Hata hivyo, matokeo ya urekebishaji wa kikoa cha POS kwenye data ya isiZulu na Sepedi yanaweza kupatikana katika Eiselen na Gaustad (2026).

23 https://hlt.nwu.ac.za/

24 https://repo.sadilar.org/home

## 8. Marejeo

Alan Akbik, Tanja Bergmann, Duncan Blythe, Kashif Rasul, Stefan Schweter, and Roland Vollgraf. 2019. FLAIR: An easy-to-use framework for state-of-the-art NLP. In NAACL 2019, 2019 Annual Conference of the North American Chapter of the Association for Computational Linguistics (Demonstrations), pages 54–59.

Vijay K. Bhatia. 1993. Analyzing Genre: Language use in professional settings. Longman, New York.

Leon Derczynski, Alan Ritter, Sam Clark, and Kalina Bontcheva. 2013. Twitter part-of-speech tagging for all: Overcoming sparse and noisy data. In Proceedings of the International Conference Recent Advances in Natural Language Processing RANLP 2013, pages 198–206, Hissar, Bulgaria. INCOMA Ltd. Shoumen.

Cheikh M. Bamba Dione, David Ifeoluwa Adelani, Peter Nabende, Jesujoba Alabi, Thapelo Sindane, Happy Buzaaba, Shamsuddeen Hassan Muhammad, Chris Chinenye Emezue, Perez Ogayo, Anuoluwapo Aremu, Catherine Gitau, Derguene Mbaye, Jonathan Mukiibi, Blessing Sibanda, Bonaventure F. P. Dossou, Andiswa Bukula, Rooweither Mabuya, Allahsera Auguste Tapo, Edwin Munkoh-Buabeng, Victoire Memdjokam Koagne, Fatoumata Ouoba Kabore, Amelia Taylor, Godson Kalipe, Tebogo Macucwa, Vukosi Marivate, Tajuddeen Gwadabe, Mboning Tchiaze Elvis, Ikechukwu Onyenwe, Gratien Atindogbe, Tolulope Adelani, Idris Akinade, Olanrewaju Samuel, Marien Nahimana, Théogène Musabeyezu, Emile Niyomutabazi, Ester Chimhenga, Kudzai Gotosa, Patrick Mizha, Apelete Agbolo, Seydou Traore, Chinedu Uchechukwu, Aliyu Yusuf, Muhammad Abdullahi, and Dietrich Klakow. 2023. MasakhaPOS: Part-of-speech tagging for typologically diverse African languages. In Proceedings of the 61st Annual Meeting of the Association for Computational Linguistics (Volume 1: Long Papers), pages 10883–10900, Toronto, Canada. Association for Computational Linguistics.

Jakobus S. du Toit and Martin J. Puttkammer. 2021. Developing core technologies for resource-scarce Nguni languages. Information, 12(520):1–12.

Roald Eiselen and Tanja Gaustad. 2026. Domain adaptation in sequence labelling: A case study for two South African languages. Northern European Journal of Language Technology, 12(1).

Roald Eiselen and Martin J. Puttkammer. 2014. Developing text resources for ten South African languages. In Proceedings of the Ninth International Conference on Language Resources and Evaluation (LREC 2014), pages 3698–3703, Reykjavik, Iceland. European Language Resources Association (ELRA).

Tanja Gaustad, Ansu Berg, Rigardt Pretorius, and Roald Eiselen. 2024. The first universal dependency treebank for Tswana: Tswana-Popapolelo. In Proceedings of the Fifth Workshop on Resources for African Indigenous Languages @ LREC-COLING 2024, pages 55–65, Torino, Italy. ELRA and ICCL.

Tanja Gaustad, Cindy A. McKellar, and Martin J. Puttkammer. 2025. Multilingual data from the agricultural domain: Presenting the NWU-Pula/Imvula Corpora. Journal of the Digital Humanities Association of Southern Africa (DHASA), 6(2).

Tanja Gaustad and Martin J. Puttkammer. 2021. Development of linguistically annotated parallel language resources for four South African languages. Journal of the Digital Humanities Association of Southern Africa (DHASA): Proceedings of the 2nd workshop on Resources for African Indigenous Language (RAIL) at DHASA 2021, 3(3).

Tanja Gaustad and Martin J. Puttkammer. 2022. Linguistically annotated dataset for four official South African languages with a conjunctive orthography: isiNdebele, isiXhosa, isiZulu, and Siswati. Data in Brief, 41.

Dirk Goldhahn, Thomas Eckart, and Uwe Quasthoff. 2012. Building large monolingual dictionaries at the Leipzig corpora collection: From 100 to 200 languages. In Proceedings of the 8th International Language Resources and Evaluation (LREC'12), pages 759–765, Istanbul, Turkey. European Language Resource Association (ELRA).

C. Maria Keet and Langa Khumalo. 2026. Contextualising levels of language resourcedness for NLP tasks. Technical report, arXiv.

Chris Manning. 2011. Part-of-speech tagging from 97% to 100%: Is it time for some linguistics? In Computational Linguistics and Intelligent Text Processing. CICLing 2011., volume 6608 of Lecture Notes in Computer Science, pages 171–189, Berlin, Heidelberg. Springer.

Mitchell P. Marcus, Beatrice Santorini, and Mary Ann Marcinkiewicz. 1993. Building a large annotated corpus of English: The Penn Treebank. Computational Linguistics, 19(2):313–330.

Slav Petrov, Dipanjan Das, and Ryan McDonald. 2012. A universal part-of-speech tagset. In Proceedings of the Eighth International Conference on Language Resources and Evaluation (LREC'12), pages 2089–2096, Istanbul, Turkey. European Language Resources Association (ELRA).

Barbara Plank, Anders Johannsen, and Anders Søgaard. 2014. Importance weighting and unsupervised domain adaptation of POS taggers: a negative result. In 2014 Conference on Empirical Methods in Natural Language Processing (EMNLP), pages 968–973, Doha, Qatar. Association for Computational Linguistics.

Danie J. Prinsloo and Gilles-Maurice de Schryver. 2002. Towards an 11x11 array for the degree of conjunctivism / disjunctivism of the South African languages. Nordic Journal of African Studies, 11(2):249–265.

Tobias Schnabel and Hinrich Schütze. 2013. Towards robust cross-domain domain adaptation for part-of-speech tagging. In Proceedings of the Sixth International Joint Conference on Natural Language Processing, pages 198–206, Nagoya, Japan. Asian Federation of Natural Language Processing.

Johannes Sibeko and Menno van Zaanen. 2023. A data set of final year high school examination texts of South African Home and First Additional Language subjects. Journal of Open Humanities Data, 9(1).

Ann Taylor, Mitchell Marcus, and Beatrice Santorini. 2003. The Penn Treebank: An overview. In Anne Abeillé, editor, Treebanks: Building and using Parsed corpora, volume 20 of Text, Speech and Language Technology, pages 5–22. Springer, Dordrecht.

Vincent Van Asch and Walter Daelemans. 2010. Using domain similarity for performance estimation. In Proceedings of the 2010 Workshop on Domain Adaptation for Natural Language Processing, pages 31–36, Uppsala, Sweden. Association for Computational Linguistics.

## 9. Marejeo ya Rasilimali za Lugha

Roald Eiselen. 2023a. NCHLT isiNdebele FLAIR-backward embeddings. Centre for Text Technology (CTexT). SADiLaR Language Resource Repository. PID https://hdl.handle.net/20.500.12185/607.

Roald Eiselen. 2023b. NCHLT isiXhosa FLAIR-backward embeddings. Centre for Text Technology (CTexT). SADiLaR Language Resource Repository. PID https://hdl.handle.net/20.500.12185/614.

Roald Eiselen. 2023c. NCHLT isiZulu FLAIR-backward embeddings. Centre for Text Technology (CTexT). SADiLaR Language Resource Repository. PID https://hdl.handle.net/20.500.12185/615.

Roald Eiselen. 2023d. NCHLT Sepedi FLAIR-backward embeddings. Centre for Text Technology (CTexT). SADiLaR Language Resource Repository. PID https://hdl.handle.net/20.500.12185/608.

Roald Eiselen. 2023e. NCHLT Sesotho FLAIR-backward embeddings. Centre for Text Technology (CTexT). SADiLaR Language Resource Repository. PID https://hdl.handle.net/20.500.12185/610.

Roald Eiselen. 2023f. NCHLT Setswana FLAIR-backward embeddings. Centre for Text Technology (CTexT). SADiLaR Language Resource Repository. PID https://hdl.handle.net/20.500.12185/611.

Roald Eiselen. 2023g. NCHLT Siswati FLAIR-backward embeddings. Centre for Text Technology (CTexT). SADiLaR Language Resource Repository. PID https://hdl.handle.net/20.500.12185/609.

Roald Eiselen. 2023h. NCHLT Tshivenda FLAIR-backward embeddings. Centre for Text Technology (CTexT). SADiLaR Language Resource Repository. PID https://hdl.handle.net/20.500.12185/613.

Roald Eiselen. 2023i. NCHLT Xitsonga FLAIR-backward embeddings. Centre for Text Technology (CTexT). SADiLaR Language Resource Repository. PID https://hdl.handle.net/20.500.12185/612.

Tanja Gaustad. 2024a. POS annotated corpus in 5 different genres for Sepedi. Centre for Text Technology (CTexT). SADiLaR Language Resource Repository. PID https://hdl.handle.net/20.500.12185/670.

Tanja Gaustad. 2024b. POS annotated corpus with 5 different text types for isiZulu. Centre for Text Technology (CTexT). SADiLaR Language Resource Repository. PID https://hdl.handle.net/20.500.12185/671.

Tanja Gaustad. 2026a. isiNdebele Domain corpus POS annotated (4 domains). Centre for Text Technology (CTexT). SADiLaR Language Resource Repository. PID https://hdl.handle.net/20.500.12185/704.

Tanja Gaustad. 2026b. isiXhosa Domain corpus POS annotated (5 domains). Centre for Text Technology (CTexT). SADiLaR Language Resource Repository. PID https://hdl.handle.net/20.500.12185/702.

Tanja Gaustad. 2026c. isiZulu Domain corpus POS annotated (5 domains). Centre for Text Technology (CTexT). SADiLaR Language Resource Repository. PID https://hdl.handle.net/20.500.12185/701.

Tanja Gaustad. 2026d. NCHLT isiNdebele POS and Lemma annotated corpus. Centre for Text Technology (CTexT). SADiLaR Language Resource Repository. PID https://hdl.handle.net/20.500.12185/713.

Tanja Gaustad. 2026e. NCHLT isiXhosa POS and Lemma annotated corpus. Centre for Text Technology (CTexT). SADiLaR Language Resource Repository. PID https://hdl.handle.net/20.500.12185/711.

Tanja Gaustad. 2026f. NCHLT isiZulu POS and Lemma annotated corpus. Centre for Text Technology (CTexT). SADiLaR Language Resource Repository. PID https://hdl.handle.net/20.500.12185/712.

Tanja Gaustad. 2026g. NCHLT Sepedi POS and Lemma annotated corpus. Centre for Text Technology (CTexT). SADiLaR Language Resource Repository. PID https://hdl.handle.net/20.500.12185/708.

Tanja Gaustad. 2026h. NCHLT Sesotho POS and Lemma annotated corpus. Centre for Text Technology (CTexT). SADiLaR Language Resource Repository. PID https://hdl.handle.net/20.500.12185/709.

Tanja Gaustad. 2026i. NCHLT Setswana POS and Lemma annotated corpus. Centre for Text Technology (CTexT). SADiLaR Language Resource Repository. PID https://hdl.handle.net/20.500.12185/707.

Tanja Gaustad. 2026j. NCHLT Siswati POS and Lemma annotated corpus. Centre for Text Technology (CTexT). SADiLaR Language Resource Repository. PID https://hdl.handle.net/20.500.12185/710.

Tanja Gaustad. 2026k. NCHLT Tshivenda POS and Lemma annotated corpus. Centre for Text Technology (CTexT). SADiLaR Language Resource Repository. PID https://hdl.handle.net/20.500.12185/706.

Tanja Gaustad. 2026l. NCHLT Xitsonga POS and Lemma annotated corpus. Centre for Text Technology (CTexT). SADiLaR Language Resource Repository. PID https://hdl.handle.net/20.500.12185/705.

Tanja Gaustad. 2026m. Sepedi Domain corpus POS annotated (5 domains). Centre for Text Technology (CTexT). SADiLaR Language Resource Repository. PID https://hdl.handle.net/20.500.12185/700.

Tanja Gaustad. 2026n. Sesotho Domain corpus POS annotated (5 domains). Centre for Text Technology (CTexT). SADiLaR Language Resource Repository. PID https://hdl.handle.net/20.500.12185/699.

Tanja Gaustad. 2026o. Setswana Domain corpus POS annotated (5 domains). Centre for Text Technology (CTexT). SADiLaR Language Resource Repository. PID https://hdl.handle.net/20.500.12185/698.

Tanja Gaustad. 2026p. Siswati Domain corpus POS annotated (4 domains). Centre for Text Technology (CTexT). SADiLaR Language Resource Repository. PID https://hdl.handle.net/20.500.12185/703.

Tanja Gaustad. 2026q. Tshivenda Domain corpus POS annotated (4 domains). Centre for Text Technology (CTexT). SADiLaR Language Resource Repository. PID https://hdl.handle.net/20.500.12185/696.

Tanja Gaustad. 2026r. Xitsonga Domain corpus POS annotated (5 domains). Centre for Text Technology (CTexT). SADiLaR Language Resource Repository. PID https://hdl.handle.net/20.500.12185/697.

Martin Puttkammer and Tanja Gaustad. 2021. Linguistically enriched corpora for conjunctively written South African languages. Centre for Text Technology (CTexT). SADiLaR Language Resource Repository. PID https://hdl.handle.net/20.500.12185/546.

Martin Puttkammer and Martin Schlemmer and Ruan Bekker. 2014a. NCHLT isiNdebele Annotated Text Corpora. Centre for Text Technology (CTexT). SADiLaR Language Resource Repository. PID https://hdl.handle.net/20.500.12185/302.

Martin Puttkammer and Martin Schlemmer and Ruan Bekker. 2014b. NCHLT isiXhosa Annotated Text Corpora. Centre for Text Technology (CTexT). SADiLaR Language Resource Repository. PID https://hdl.handle.net/20.500.12185/309.

Martin Puttkammer and Martin Schlemmer and Ruan Bekker. 2014c. NCHLT isiZulu Annotated Text Corpora. Centre for Text Technology (CTexT). SADiLaR Language Resource Repository. PID https://hdl.handle.net/20.500.12185/315.

Martin Puttkammer and Martin Schlemmer and Ruan Bekker. 2014d. NCHLT Sepedi Annotated Text Corpora. Centre for Text Technology (CTexT). SADiLaR Language Resource Repository. PID https://hdl.handle.net/20.500.12185/325. Martin Puttkammer and Martin Schlemmer and Ruan Bekker. 2014e. NCHLT Sesotho Annotated Text Corpora. Centre for Text Technology (CTexT). SADi- LaR Language Resource Repository. PID https://hdl.handle.net/20.500.12185/332. Martin Puttkammer and Martin Schlemmer and Ruan Bekker. 2014f. NCHLT Setswana Annotated Text Corpora. Centre for Text Technology (CTexT). SADi- LaR Language Resource Repository. PID https://hdl.handle.net/20.500.12185/337. Martin Puttkammer and Martin Schlemmer and Ruan Bekker. 2014g. NCHLT Siswati Annotated Text Corpora. Centre for Text Technology (CTexT). SADi- LaR Language Resource Repository. PID https://hdl.handle.net/20.500.12185/344. Martin Puttkammer and Martin Schlemmer and Ruan Bekker. 2014h. NCHLT Tshivenda Annotated Text Corpora. Centre for Text Technology (CTexT). SADiLaR Language Resource Repository. PID https://hdl.handle.net/20.500.12185/353. Martin Puttkammer and Martin Schlemmer and Ruan Bekker. 2014i. NCHLT Xitsonga Annotated Text Corpora. Centre for Text Technology (CTexT). SADiLaR Language Resource Repository. PID https://hdl.handle.net/20.500.12185/359.

## Kiambatisho A: Jedwali la Takwimu za Kitakwimu

p13-01.png

Jedwali la 3: Takwimu za kitakwimu za data mahususi kwa kila lugha.
