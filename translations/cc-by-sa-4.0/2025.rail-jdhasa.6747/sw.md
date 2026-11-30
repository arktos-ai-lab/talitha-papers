> Machine translation (sw) of "Building Corpora for Low-Resource Kenyan Languages" by Audrey Mbogho, Quin Awuor, Andrew Kipkebut, Lilian Wanzare, Vivian Oloo, https://upjournals.up.ac.za/index.php/dhasa/article/view/6747, licensed Creative Commons Attribution-ShareAlike 4.0 International (https://creativecommons.org/licenses/by-sa/4.0/). Translation by Ernst van Gassen (Arktos AI Lab), made with open models (fix-deepseek-v4-pro, glossary, madlad-7b, opus-mt, qwen3.6-27b, rescue-deepseek-v4-pro); checked against the original by automated review, and sentences with errors were replaced by another open-model translation; not reviewed by a human; changes were made.

## Kujenga Korasi kwa Lugha za Kenya zenye Rasilimali Chache

Audrey Mbogho, Quin Awuor, Andrew Kipkebut, Lilian Wanzare, Vivian Oloo

**Taasisi**  
Audrey Mbogho  
USIU-Africa  
Nairobi, Kenya  
  
Quin Awuor  
USIU-Africa  
Nairobi, Kenya  
  
Andrew Kipkebut  
Kabarak University  
Nakuru, Kenya  
  
Lilian Wanzare  
Maseno University  
Maseno, Kenya  
  
Vivian Oloo  
Maseno University  
Maseno, Kenya  


## Muhtasari

Uchakataji wa lugha asilia ni mstari wa mbele muhimu katika akili bandia, wenye matumizi mapana katika afya ya umma, kilimo, elimu, na biashara. Hata hivyo, kutokana na ukosefu wa rasilimali za kutosha za kiisimu, lugha za Afrika nyingi zinasalia kuwa na uwakilishi mdogo katika mageuzi haya ya kidijitali. Makala hii inawasilisha utafiti kifani kuhusu uundaji wa korasi za lugha kwa lugha tatu za Kenya zenye uhaba wa rasilimali, Kidaw'ida, Kalenjin, na Dholuo, kwa lengo la kuendeleza uchakataji wa lugha asilia na utafiti wa lugha katika jamii za Afrika. Mradi wetu, uliodumu mwaka mmoja, ulitumia mbinu teule ya kukusanya kutoka kwa umati kukusanya data za maandishi na sauti kutoka kwa wazungumzaji asilia wa lugha hizi. Ukusanyaji wa data ulihusisha (1) kurekodi na kuandika mazungumzo na kutafsiri maandishi yaliyopatikana kwa Kiswahili, kuunda korasi sambamba, na (2) kusoma na kurekodi maandishi yaliyoandikwa ili kuzalisha korasi za usemi. Tulifanya rasilimali hizi zipatikane kwa uhuru kwenye majukwaa ya utafiti wazi, yaani Zenodo kwa korasi za maandishi sambamba na Mozilla Common Voice kwa seti za data za sauti, hivyo kuwezesha michango endelevu na ufikiaji wa wasanidi ili kufunza mifano na kuunda programu za uchakataji wa lugha asilia.

## 1 Utangulizi

Uchakataji wa lugha asilia (NLP) umekuwa sehemu muhimu ya akili bandia (AI) ya kisasa, ukiunda sekta mbalimbali kutoka afya hadi biashara. Katika miaka ya hivi karibuni, maendeleo katika maunzi, algoriti za kisasa, na upatikanaji wa seti kubwa za data za maandishi yamewezesha mifumo ya NLP kutoa uwezo usio na kifani, ikibadilisha vipengele vingi vya shughuli za binadamu (Chollet, 2021). Zana za AI zalishaji, kama vile ChatGPT, zinatoa mfano wa ufikiaji na athari za ubunifu wa NLP. Hata hivyo, maendeleo haya yamezidisha mgawanyiko wa kidijitali duniani, hasa katika masuala ya lugha. Lugha nyingi za Afrika, zikiwemo zile za kiasili za Kenya, bado hazijashirikishwa katika maendeleo haya, hali inayowazuia wazungumzaji wake kupata taarifa muhimu na manufaa ya kiteknolojia (Nekoto et al., 2020).

Mgawanyiko wa kilugha unatokana na ukosefu wa usawa wa kihistoria unaotokana na ukoloni, ambao ulilazimisha lugha za kigeni kama vile Kiingereza, Kifaransa, na Kireno kuwa njia rasmi za mawasiliano barani Afrika. Lugha hizi zinatawala elimu, utawala, na teknolojia, mara nyingi kwa gharama ya lugha za kiasili (Bamgbose, 2011). Sera za lugha katika elimu, ingawa wakati mwingine zinaunga mkono mafundisho ya lugha ya kwanza kwenye karatasi, mara nyingi hazina mifumo ya utekelezaji wa vitendo (Awuor, 2019). Urithi huu umesababisha kutengwa kwa sehemu kubwa ya wakazi wa Afrika, ambao hawazungumzi lugha hizi za kikoloni kwa ufasaha, hivyo kuzuia upatikanaji wao wa taarifa muhimu na zana za kiteknolojia zilizotengenezwa kwa lugha hizo (Nduati, 2016). Wakati wa janga la COVID-19, kwa mfano, taarifa muhimu za afya ya umma nchini Kenya zilisambazwa hasa kwa Kiingereza na Kiswahili, zikiwatenga wazungumzaji wa lugha za kiasili, hasa katika maeneo ya vijijini.

Utengwaji huu wa kilugha unasisitiza hitaji la dharura la kujumuisha lugha za Afrika katika teknolojia za AI na NLP. Kujenga korasi za lugha za hali ya juu kwa lugha zisizowakilishwa vya kutosha ni muhimu ili kuwezesha teknolojia za lugha kama vile tafsiri ya mashine, utambuzi wa usemi, na usanisi wa usemi kwa lugha za Afrika. Katika muktadha huu, mradi wetu ulilenga kukuza korasi za lugha kwa lugha tatu za Kenya, Kidaw'ida, Kalenjin, na Dholuo, kwa kukusanya data za maandishi na usemi na kutafsiri data za maandishi katika Kiswahili ili kuzalisha korasi sambamba. Rasilimali hizi zimekusudiwa kuwezesha uundaji wa programu za NLP zinazokidhi mahitaji ya jamii za Afrika, hivyo kukuza utofauti wa kilugha katika uundaji wa AI.

Katika miaka mitano iliyopita, kumekuwa na ongezeko kubwa la shughuli za NLP kwa lugha za Afrika. Kuna haja ya kupata picha ya jumla ya kile kinachofanyika na wapi. Utafutaji wa "African language NLP" unaonyesha mkusanyiko wa shughuli katika nchi chache tu, miongoni mwao Afrika Kusini, Nigeria, Ethiopia, Kenya, na Ghana. Hali hii ya mambo inaonyeshwa katika Kielelezo 1 kulingana na idadi ya kutajwa kwa Lugha maalum za Afrika katika vyanzo vya mtandao vinavyopatikana kwa umma. Ingawa mradi wetu ulijikita katika lugha tatu tu za Kenya, lengo moja la makala hii ni kuhamasisha wengine kuanzisha miradi kama hiyo kote katika bara la Afrika na kuhakikisha kwamba hakuna lugha inayoachwa nyuma.

p02-01.png

Kielelezo 1: Usambazaji wa shughuli za NLP barani Afrika kulingana na idadi ya istilahi za NLP zinazoonekana kuhusiana na kila nchi katika vyanzo vya umma

Utafiti huu ulilenga kujibu maswali yafuatayo:

1. Ni mbinu zipi zinazofaa katika kupata data kwa ajili ya kujenga korasi za lugha kwa lugha zenye rasilimali chache?

2. Ni nini kinachoweza kuwahamasisha watu wa jamii ya lugha inayolengwa kuchangia data za lugha?

3. Ni njia gani zinaweza kutumika kuhakikisha ubora wa data ya lugha iliyokusanywa?

## 2 Usuli kuhusu Kidaw'ida, Kalenjin na Dholuo

Katika sehemu hii, tunatoa taarifa za usuli kuhusu kila lugha na kuelezea data zozote za lugha zinazopatikana kwa ajili yake. Pia tunaelezea hadhi ya lugha kuhusiana na rasilimali za NLP.

## 2.1 Kidaw'ida (Kodi ya ISO 639-3: dav)

Kidaw'ida ni lugha ya Kibantu inayozungumzwa nchini Kenya na takriban watu nusu milioni katika Kaunti ya Taita Taveta Kusini-Mashariki. Mbali na Biblia, na Kitabu cha Nyimbo cha Kianglikana, machapisho machache katika Kidaw'ida yanaweza kupatikana. Frank Mcharo na Peter Bostock walichapisha, kwa Kidaw'ida, kitabu kidogo chenye kurasa 71 kuhusu mila na desturi za W'adaw'ida (Mcharo, 1995). Hii ni rasilimali yenye hakimiliki na inaweza kutumika tu kwa ruhusa. Zaidi ya hayo, inapatikana tu kwa nakala iliyochapishwa. Ingawa makala za mtandaoni, machapisho ya mitandao ya kijamii na vitabu vya hadithi vilivyojichapisha vilivyoandikwa kwa Kidaw'ida vinajulikana kuwepo, ni vigumu kuvigundua na kuviunganisha. Kwa hakika, majukwaa ya mitandao ya kijamii kama Facebook, X na WhatsApp yanaweza kuwa chanzo kikubwa cha maandishi ya Kidaw'ida, lakini kuyatoa kutoka katika mchanganyiko wa lugha zinazotumika kwenye majukwaa hayo kunaleta changamoto kubwa.

Kidaw'ida kinakabiliwa na tishio la glotofajia kutoka kwa Kiswahili chenye nguvu zaidi kutokana na ukaribu wao wa kijiografia na mchanganyiko wa wazungumzaji wa lugha tofauti za Kenya. Glotofajia ni neno lililobuniwa na mwanaisimu Mfaransa Louis-Jean Calvet (Calvet, 1974) kuelezea "kuliwa" kwa lugha na lugha nyingine yenye nguvu zaidi. Inakamata kikamilifu kile kinachoweza kusemwa kuwa tishio kubwa zaidi la sasa kwa Kidaw'ida. Tishio hili linashuhudiwa kwa wakati halisi huku maneno ya Kiswahili yakichukua nafasi ya maneno ya Kidaw'ida kwa kasi katika mazungumzo ya kila siku. Katika hali za kawaida, ukopaji wa maneno ni baraka kwa lugha kwani huipa lugha maneno ambayo haina, hivyo kuimarisha uwezo wa kujieleza wa lugha hiyo. Lakini ubadilishaji wa maneno wakati hauhitajiki unatia wasiwasi sana kwani unaweza kumaanisha mmomonyoko wa utamaduni na upotevu wa maarifa muhimu ya kiasili. Hii si kukana mageuzi yasiyoepukika ya lugha zote, bali ni kutoa tahadhari kuhusu kasi ya mabadiliko yanayoathiri lugha kama Kidaw'ida zinazozungumzwa na idadi ndogo ya watu na ambazo zinatishiwa na lugha kubwa.

## 2.2 Kalenjin (Nambari ya ISO 639-3: kln)

Kalenjin ni lugha ya Kiniloti, inayomilikiwa na tawi la Kiniloti cha Mashariki la familia ya lugha ya Kinilo-Sahara. Inazungumzwa hasa na watu wa Kalenjin, ambao kwa wingi wanaishi katika eneo la Bonde la Ufa nchini Kenya, hasa katika kaunti kama vile Uasin Gishu, Elgeyo-Marakwet, Bomet, Baringo, Nandi, na Kericho. Lugha hiyo pia inazungumzwa na idadi ndogo za watu katika sehemu za Uganda na Tanzania (Naibei na Lwangale, 2018). Watu wa Kalenjin ni sehemu ya kundi kubwa la Waniloti ambao walihama kutoka Bonde la Nile hadi eneo la Maziwa Makuu ya Afrika Mashariki maelfu ya miaka iliyopita (Chelimo na Chelelgo, 2016). Mchakato wa uhamiaji, ulioanza karibu na karne ya kumi na tano, uliona Kalenjin wanasambaa kote katika Bonde la Rift na kuingia katika maeneo yanayozunguka. Kama mwanachama wa kundi la Nilotiki ya Mashariki, Kalenjin hushiriki vipengele vya lugha na lugha zingine kama vile Turkana, Pokot, na Maasai, ambazo zote huzungumzwa na makundi ya kikabila katika mkoa huo (Naibei na Lwangale, 2018). Kalenjin ina umuhimu mkubwa katika maisha ya kitamaduni na kijamii ya wazungumzaji wake. Inatumika kwa mawasiliano ya kila siku, katika sherehe za kitamaduni, na katika usimulizi wa hadithi, huku fasihi simulizi ikiwa sehemu muhimu ya utambulisho wa kitamaduni wa Kalenjin. Hata hivyo, sawa na lugha za Afrika nyingi, matumizi ya Kalenjin katika nyanja rasmi kama vile elimu, utawala, na vyombo vya habari ni finyu. Nchini Kenya, Kiingereza na Kiswahili vinatawala katika sekta hizi, na hivyo kuiweka Kalenjin hasa katika mawasiliano yasiyo rasmi (Ogot, 2002). Kalenjin, kama lugha nyingine za kiasili nchini Kenya, inakabiliwa na changamoto ya mabadiliko ya lugha, ambapo vizazi vijana vina mwelekeo wa kupendelea Kiingereza na Kiswahili kwa ajili ya uhamaji wa kijamii na fursa za kiuchumi. Licha ya hayo, lugha hiyo bado ni sehemu muhimu ya utambulisho wa Kalenjin na inaendelea kupitishwa katika vizazi vingi, hasa katika maeneo ya mashambani.

## 2.3 Dholuo (Nambari ya ISO 639-3: luo)

Dholuo ni lugha ya Kiniloti inayomilikiwa na tawi la Kiniloti cha Magharibi la familia ya lugha ya Nilo-Saharan. Inazungumzwa hasa na kabila la Waluo, ambao wanaishi hasa katika sehemu za magharibi mwa Kenya, kando ya mwambao wa Ziwa Viktoria, na sehemu za Tanzania na Uganda (Omulo na Williams, 2018). Lugha hiyo inafuatilia asili yake hadi uhamiaji wa watu wa Kiniloti kutoka kusini mwa Sudan, ambao walihamia hatua kwa hatua na kuishi katika eneo la Maziwa Makuu ya Afrika Mashariki karibu karne ya 15 (Heine na Nurse, 2000). Kama lugha ya Kiniloti cha Magharibi, Dholuo inashiriki ufanano wa kiisimu na lugha nyingine katika familia hiyo, kama vile Kiacholi na Kilango zinazozungumzwa nchini Uganda na Sudan Kusini.

Dholuo ina jukumu muhimu katika maisha ya kitamaduni na kijamii ya watu wa Luo, ikitumika kama njia ya mawasiliano katika maisha ya kila siku, desturi za jadi, na maonyesho ya kisanii kama vile muziki na fasihi simulizi. Hata hivyo, matumizi yake yanazuiliwa kwa mazingira yasiyo rasmi, kwani Kiingereza na Kiswahili vinatawala nyanja rasmi kama vile elimu, utawala, na biashara nchini Kenya (Nduati, 2016).

## 2.4 Changamoto Zinazokabili Lugha za Afrika zenye Rasilimali Chache

Changamoto zinazokabili lugha hizo tatu katika utafiti huu zinaonyesha vizuizi vya kawaida vinavyozuia lugha za Afrika zenye rasilimali chache kuwa na uwezo wa kidijitali kwa matumizi ya NLP. Kutokana na uzoefu wa Kidaw'ida, Kalenjin, na Dholuo, tunabainisha mapengo muhimu yafuatayo (Mbogho et al., 2025):

1. Upungufu wa Rasilimali za Kidijitali: Korasi kamili za maandishi, rekodi za usemi, na seti za data zilizofafanuliwa ni chache au hazipo kabisa. Bila data kubwa ya kiisimu, ni vigumu kuunda matumizi madhubuti ya NLP kama vile utambuzi wa usemi, tafsiri ya mashine, na uzalishaji wa lugha.

2. Uwezo Mdogo wa Utafiti: Utafiti wa lugha yenye rasilimali chache kwa kawaida unahitaji wazungumzaji wa lugha hiyo wenye mafunzo husika ya kiufundi. Jamii za lugha ndogo zinakabiliwa na changamoto za kupata watafiti wenye ujuzi wa kiisimu na utaalamu wa NLP ili kuongoza mipango kama hiyo.

3. Ukosefu wa Msaada wa Kitaasisi: Nyanja rasmi kama vile elimu, utawala, na vyombo vya habari kwa kiasi kikubwa hutumia lugha kuu (Kiingereza na Kiswahili nchini Kenya), na hivyo kuziweka lugha za kiasili kwenye mawasiliano yasiyo rasmi. Sera za lugha, ingawa wakati mwingine zinaunga mkono kwenye karatasi, mara nyingi hazina mifumo ya utekelezaji wa vitendo (Awuor, 2019).

4. Changamoto za Ushirikishwaji wa Jamii: Ingawa kuna msisimko wa awali, kudumisha ushiriki wa muda mrefu wa jamii katika miradi ya ukusanyaji wa data ya lugha kunahitaji ushirikishwaji thabiti na malipo yanayofaa. Wajitoleaji wanahitaji motisha zaidi ya uhifadhi wa lugha pekee.

5. Hatari ya Kutengwa Kidijitali: Bila juhudi kubwa za kujenga rasilimali za lugha na zana za NLP, lugha zenye rasilimali chache zinakabiliwa na kutoweka kidijitali, ambapo wazungumzaji wanatengwa na teknolojia za mawasiliano zinazoendeshwa na AI na huduma za kidijitali.

6. Uwezo wa Kupanua Rasilimali: Miradi ya sasa ya lugha za Afrika inazalisha seti za data za kiasi (makumi ya maelfu ya tokeni au mamia ya saa za usemi), wakati miundo ya lugha ya kisasa zaidi inahitaji seti kubwa za data katika kiwango cha trilioni za tokeni (Liu et al., 2024). Mbinu lazima ziweze kupanuka na kuwa endelevu.

## 3 Kazi Zinazohusiana

Lugha nyingi za Afrika kimsingi ni za mazungumzo, zikiwa na maandishi machache na hata machache zaidi yanayopatikana kwa njia ya kielektroniki. Hii ina maana kwamba mbinu za kawaida za ukusanyaji wa data mtandaoni, kama vile kutambaa kwa wavuti, hazitumiki katika hali nyingi. Kwa hiyo, kwa Lugha nyingi za Afrika, watafiti lazima wategemee mbinu nyingine za kukusanya data, kama vile kazi ya uwandani, ushirikishwaji wa jamii, na ushirikiano na wazungumzaji asilia. Kwa kutafuta na kukusanya data kikamilifu kupitia njia hizi, watafiti wanaweza kuhakikisha kwamba kazi yao inajumuisha na inawakilisha mandhari mbalimbali za lugha za Afrika. Sehemu hii inakagua mifano michache ya mbinu za watafiti wengine za kujenga korasi za lugha za Afrika ambazo tulipata msukumo kutoka kwake kwa ajili ya mradi wetu.

Kencorpus (Wanjawa et al., 2023) ni korasi ya Kiswahili, Dholuo, na Luhya, tatu kati ya lugha zinazozungumzwa sana nchini Kenya. Korasi hiyo inajumuisha hati za maandishi, faili za sauti, na seti ya data ya kujibu maswali. Ukusanyaji wa data ulifanywa na watafiti waliotumwa kwenye jamii, shule na vyombo vya habari. Kencorpus ilikusanya sentensi 4,442 za maandishi na saa 177 za usemi uliorekodiwa. Kutokana na data ghafi, mradi huo ulifafanua maandishi ya Dholuo na Luhya kwa kutumia lebo za aina za maneno na kuunda jozi za swali-jibu kwa ajili ya korasi ya Kiswahili. Zaidi ya hayo, korasi sambamba iliundwa kwa kutafsiri seti za data za Dholuo na Luhya katika Kiswahili.

Adelani et al. (2021) walitumia tovuti za habari mtandaoni kuunda seti za data za utambuzi wa huluki zenye majina (NER) kwa Lugha kumi za Afrika: Kiamhara, Kihausa, Kiigbo, Kinyarwanda, Kiganda, Kijaluo, Pijini ya Kinigeria, Kiswahili, Kiwolofu, na Kiyoruba. Data hiyo ilijumuisha takriban sentensi 30,000 ambazo zilifafanuliwa kwa kazi ya NER. Ukubwa wa idadi ya wazungumzaji wa lugha hizo kumi unaanzia milioni 4 kwa Dholuo hadi milioni 98 kwa Kiswahili. Wajitolea walifafanua data ghafi kwa lebo za huluki za mtu, mahali, shirika na tarehe. Wafafanuzi walikuwa sehemu ya jumuiya ya Masakhane na hawakulipwa bali walijumuishwa kama waandishi-wenza kwenye makala. Wafafanuzi wengi wa huluki zilezile walitoa uhakika na uhakiki wa ubora. Mbinu hii inatoa mbadala unaowezekana kwa mbinu ya kawaida zaidi ya kukusanya kwa kulipa au bila kulipa kupitia umati. Wajitolea ambao ni sehemu ya jumuiya kama vile Masakhane ambayo imeandaliwa kwa ajili ya kazi ya lugha tayari wana motisha na ujuzi na wanaweza kuwa tayari zaidi kushiriki.

Nakatumba-Nabende et al. (2024) walitengeneza rasilimali za maandishi na usemi kwa lugha nne za Uganda na Kiswahili. Lugha nne za Uganda ni Luganda, Runyankore-Rukinga, Lumasaba, na Acholi. Baadhi ya data za maandishi ziliundwa kwa kutafsiri maandishi ya Kiingereza katika Lugha tano za Afrika. Maandishi ya Kiingereza yalipatikana kutoka vyanzo mbalimbali vilivyochapishwa, vikiwemo Wikipedia ya Kiingereza, mitandao ya kijamii, magazeti ya mtandaoni ya ndani, vitabu vya hadithi, riwaya na mikataba ya haki za binadamu. Mbali na kuzalisha data kwa lugha za Afrika, mchakato huu pia ulizalisha korasi sambamba za Kiingereza na lugha za Afrika. Maandishi ya ziada yalipatikana kwa kuajiri wazungumzaji asilia kupitia ujumuishaji wa umati ili kuandika sentensi na kuzipitia kwa ubora. Kutokana na ukosefu wa ufikiaji wa kompyuta, baadhi ya wachangiaji waliandika sentensi zao kwa mkono, ambazo zilipaswa kuchapwa baadaye. Sentensi za maandishi zilisomwa baadaye na wazungumzaji asilia, tena kupitia ushirikishaji wa umati, na kurekodiwa ili kuzalisha korasi za usemi. Korasi tano za maandishi sambamba ziliundwa zikiwa na jozi 40,000 za sentensi kila moja. Mradi pia ulirekodi saa 582 za usemi wa Luganda na saa 1100 za usemi wa Swahili.

Ogayo et al. (2022) walijenga seti ya data ya usanisi wa usemi kwa Lugha za Afrika 11: Dhouo, Lingala, Kikuyu, Yoruba, Hausa, Luganda, Ibibio, Kiswahili, Wolof, Fongbe na Suba. Data hizo zilijumuisha jumla ya matamshi 65,537 yaliyosambazwa kwa njia isiyo sawa kati ya lugha, yakianzia matamshi 125 hadi 11,971. Matamshi hayo yalilingana na jumla ya saa 113.84 za rekodi, yakianzia saa 0.33 hadi 24.82. Maandiko ya kidini na vyanzo vingine vya mtandaoni na vya kuchapishwa vilitumika kama vyanzo vya data. Data hizo ziliongezewa michango kutoka kwa washiriki walioajiriwa. Ili kusaidia kuhimiza ushiriki wa jamii, mwongozo wa kina kuhusu mbinu za ukusanyaji wa data na utoaji leseni za data ulitolewa. Kwa sababu ya ubora wa sauti unaohitajika kwa usanisi wa usemi, vipaji vya sauti vilichunguzwa kwa makini na kulipwa kwa fedha taslimu na vitu.

Mifano iliyojadiliwa katika sehemu hii inatoa wazo la aina za shughuli zinazoendelea katika ujenzi wa korasi kwa NLP ya lugha za Kiafrika, na inapendekeza mbinu ambazo zimeonyeshwa kufanya kazi vizuri na ambazo wengine wanaweza kuiga. Ni muhimu kutambua kwamba mifano hii inalenga maeneo na lugha maalum na inawakilisha kwa kiasi tu utofauti wa lugha za Afrika. Pia zinatoa mwonekano mdogo tu wa kiasi kikubwa cha kazi inayoendelea ya NLP (ikiwa ni pamoja na ujenzi wa korasi) barani Afrika. Kadiri kasi katika teknolojia za lugha za Kiafrika inavyoongezeka, watafiti wanahitaji kuwa na nia ya makusudi katika kuhakikisha kwamba hakuna lugha inayoachwa nyuma na kwamba ukosefu wa usawa wa kimataifa haurudiwi ndani ya nchi.

Kama mifano hii inavyoonyesha, miradi ya sasa ya lugha za Kiafrika, bila kujali mbinu zinazotumiwa, inazalisha tu kiasi cha wastani cha data, kwa kawaida makumi ya maelfu ya tokeni au mamia ya saa za usemi uliorekodiwa. Kwa upande mwingine, maendeleo ya hivi karibuni katika NLP ni katika mifano ya lugha kubwa (LLMs), ambayo inahitaji seti kubwa ya data. Llama 2 kutoka Meta ilifunzwa kwa tokeni trilioni 2 (Touvron et al., 2023); LLM ya hivi karibuni ya OpenAI ilifunzwa kwa data nyingi zaidi kuliko hii, ingawa maelezo mahususi hayajatangazwa rasmi. Kwa hivyo, ni muhimu kwamba mbinu zinazotumika kwa ukusanyaji wa data ziweze kupanuka na kuwa endelevu ili kusaidia juhudi za utafiti pana zaidi katika bara zima. Hili ni changamoto kubwa linalohitaji suluhu za kibunifu na tunatumai kuwa kazi yetu inatoa mchango chanya kwa mbinu zilizopo.

## 4 Mbinu Yetu

Lengo letu kuu lilikuwa kukusanya data ya maandishi na usemi kwa lugha tatu za kiasili za Kenya, ambazo ni Kidaw'ida, Kalenjin, na Dholuo. Lugha hizi zilichaguliwa kwa sababu ni lugha za nyumbani za timu ya utafiti. Mradi ulipendekeza kukusanya data kutoka kwa wanajamii wa lugha hizo kupitia ushirikishaji wa umma. Ukusanyaji wa data ulitekelezwa kupitia ruzuku kutoka Lacuna Fund, ambayo ilifanya iwezekane kulipa posho ndogo kuwafidia wachangiaji wa data za lugha kwa muda wao, juhudi na maarifa waliyoshiriki.

## 4.1 Ukusanyaji wa Data ya Maudhui

Mbinu mbili zilitumika kuzalisha data za maandishi:

1. Wachangiaji waliandika sentensi katika lugha tatu zinazoshughulikiwa na mradi huu. Hizi zinaweza kuwa sentensi za kubuniwa au sentensi kutoka kwa nyenzo za umma. Baadhi ya wachangiaji walitaka kutumia Biblia, lakini Biblia nyingi za lugha za kienyeji nchini Kenya zina hakimiliki ya Bible Society of Kenya na British and Foreign Bible Society. Hata hivyo, tulishauri kwamba wangeweza kutumia nyenzo hizo zenye hakimiliki kwa ajili ya msukumo. Kwa mfano, hadithi ya Biblia inaweza kutumika kama kidokezo na kuwakumbusha jambo lingine ambalo wangeweza kuandika kulihusu. Suala la ufaafu wa kitamaduni wa data mara nyingi linatajwa kama kikwazo dhidi ya kutumia maandishi yenye asili ya kigeni, lakini tunapendekeza kwamba maandishi hayo yanaweza kuchochea mawazo.

2. Washiriki walirekodi mazungumzo katika lugha tatu, na mazungumzo hayo yaliandikwa baadaye. Washiriki katika mazungumzo walifahamishwa kuhusu kurekodiwa mapema na kuombwa kutia sahihi fomu ya ridhaa. Wakati wa unakili, maneno yaliyokuwa katika lugha nyingine tofauti na lugha lengwa yalibadilishwa, kwani usemi wa kubadilisha msimbo ulikuwa nje ya wigo wa mradi.

Sentensi zilizokusanywa zilitafsiriwa kwa Kiswahili ili kuzalisha korasi sambamba tatu. Microsoft Excel na Google Sheets zilitumika kutunga na kutafsiri sentensi. Lahajedwali zilizotokana zilihifadhiwa kwenye Google Drive na GitHub kwa muda wote wa mradi.

Uhakikisho wa ubora ulifanikishwa kwa kutambua wachangiaji wenye viwango vya juu vya ustadi wa lugha ambao waliteuliwa kuwa Viongozi wa Ukusanyaji wa Data (DCLs) na kulipwa mshahara wa kila mwezi. DCLs waliwatambua wachangiaji wa lugha ambao walijua walikuwa na sifa na kuwapendekeza kwa ajili ya kuajiriwa. DCLs pia walichangia data na kukagua data ya wachangiaji kwa tahajia sahihi, sarufi, ufasaha, na tafsiri sahihi katika Kiswahili. DCLs walirekebisha makosa yoyote walioyapata katika data.

Ili kuongeza ushiriki katika kazi ya NLP, 7 kati ya akina DCL waliochaguliwa walikuwa wa kike na 5 walikuwa wa kiume, na 5 kati ya watafiti hao walikuwa wa kike na 1 alikuwa wa kiume. Wanawake pia waliwakilishwa vizuri miongoni mwa wachangiaji, kama inavyoonekana katika Jedwali la 1. Ni muhimu kuwa na uwiano wa kijinsia katika miradi ya lugha ili kuhakikisha kwamba programu zinafanya kazi kwa kila mtu na pia kuepuka upendeleo, kwa mfano, katika AI generative.

## 4.2 Ukusanyaji wa Data za Sauti

Ili kuwawezesha wachangiaji wetu waliotawanywa kijiografia kutoa michango ya data za sauti kwa urahisi, tuliamua kwamba jukwaa la mtandaoni la ufikiaji huria lingekuwa bora. Kwa kushangaza kabisa, tuliweza kupata chaguzi mbili tu: Living Dictionaries (https://livingdictionaries.app) na Mozilla Common Voice (https://commonvoice.mozilla.org).

Hapo awali, ilionekana kuwa Living Dictionaries ingekuwa rahisi kutumia. Mozilla Common Voice inahusisha njia ngumu ya kuanza, ambayo tunaelezea hapa chini. Living Dictionaries, ingawa ni rahisi kuanza nayo, ilionekana kutofaa kwa madhumuni kwani lengo kuu la jukwaa hilo ni uhifadhi wa lugha na limeundwa kwa ajili ya kazi za kiisimu badala ya miradi ya NLP. Kwa mfano, wakati wa kurekodi sauti kwa ajili ya NLP, kishazi kilekile kinahitajika kusomwa na watu wengi. Hili haliungwi mkono vizuri katika Living Dictionaries kwani lengo huko ni kunasa jinsi kishazi kinavyozungumzwa na kuwa na mtu mmoja akizungumza inatosha. Kwa upande mwingine, katika NLP na, hasa zaidi, katika utambuzi wa usemi otomatiki (ASR), sifa tofauti za sauti za watu wakati wa kuzungumza kishazi kilekile lazima zinaswe, ili programu zilizojengwa kwenye data hizo ziweze kufanya kazi kwa kila mtu.

Hivyo, hatimaye tuliamua kutumia Mozilla Common Voice. Hatua ya kwanza ilikuwa kutuma ombi la lugha. Mara tu ombi hili lilipoidhinishwa kwa kila moja ya lugha zetu tatu, ilitubidi kubinafsisha kurasa zinazohusiana na lugha zetu kwa kutumia jukwaa lililotolewa na Mozilla linalojulikana kama Pontoon (https://pontoon.mozilla.org). Hii ilihusisha kutafsiri zaidi ya mifuatano elfu moja ya kiufundi katika kila lugha, kazi inayohitaji maarifa ya kiufundi na ujuzi wa lugha, ikiwa ni pamoja na uwezo wa kuunda istilahi zinazofaa kwa dhana mpya za kiufundi kama vile "database", "download" au "speech recognition". Mchakato huu ulichukua muda mrefu sana na ulikuwa hatua ya lazima kabla ya kuzindua lugha kwenye Mozilla Common Voice. Baada ya uzinduzi, tulipakia sentensi za maandishi zilizokusanywa awali na mara tu maandishi ya kutosha yalipopatikana kwenye jukwaa, tunaweza kuanza kusoma na kurekodi. DCL zetu ziliajiri wajitolea zaidi kusoma na kurekodi, kuhakikisha utofauti wa sauti unaohitajika kwa data ya usemi.

DCL zilitoa uhakiki endelevu wa ubora kwa kukagua na kusahihisha, inapohitajika, maandishi na data ya sauti wakati huo huo na mchango wa data.

## 5 Matokeo

## 5.1 Data ya Maandishi

Tulikusanya sentensi 30,000 za maandishi kwa kila moja ya lugha tatu na tukawafanya wachangiaji wenye ujuzi katika lugha yao ya kwanza na Kiswahili watoe tafsiri. Hii ilisababisha kuundwa kwa korasi tatu sambamba: Kidaw'ida-Kiswahili,

Kalenjin-Kiswahili na Dholuo-Kiswahili. Korasi hizi sambamba zinapatikana bure kwa kupakuliwa kutoka https://zenodo.org/records/13355021 (Mbogho et al., 2025). Hazina ileile inabaki kwenye Github, ambapo inaweza kusasishwa na kupakiwa tena kwenye Zenodo. Hili ni muhimu si tu kwa upanuzi endelevu wa seti za data, bali pia kwa kufanya masahihisho yoyote yanayohitajika na maboresho ya ubora.

Ili kuchanganua uthabiti wa tafsiri wa korasi hizo, tulitumia vipimo viwili. Cha kwanza ni Uwiano wa Wastani wa Urefu wa Sentensi unaokokotoa uwiano wa urefu wa wastani wa sentensi wa lugha lengwa kwa urefu wa wastani wa sentensi wa lugha chanzo. Kipimo hiki kinaonyesha kama tafsiri zinapanuka au kusinyaa ikilinganishwa na asili. Nambari kati ya 0.8 na 1.3 kwa ujumla huchukuliwa kuwa kielelezo cha tafsiri zenye ubora mzuri. Kwa korasi tatu katika utafiti huu, uwiano wa wastani wa urefu wa sentensi unaangukia katika masafa 1.0-1.2, ikionyesha kuwa sentensi lengwa kwa ujumla ni ndefu zaidi kwa hadi 14% kwa Dholuo-Kiswahili na 13% kwa Kidawida-Kiswahili. Kwa Kalenjin-Kiswahili, upanuzi ni mdogo (sentensi chanzi na lengwa kwa ujumla zina urefu sawa) na asilimia iko chini ya 1% (tazama Jedwali 2).

Jedwali 2 pia linaonyesha uwiano wa urefu wa sentensi uliokokotolewa kwa kutumia kipimo cha Pearson's r. Hii inaonyesha jinsi urefu wa sentensi unavyolingana kwa nguvu kati ya lugha hizo mbili katika seti ya data sambamba. Inapima uthabiti wa tafsiri ambapo thamani za juu ya 0.8 zinaonyesha uwezekano wa ulinganifu mzuri na mifumo thabiti ya urefu wa tafsiri huku thamani za chini ya 0.5 zikionyesha matatizo yanayowezekana ya ulinganifu au tofauti kubwa za kimuundo kati ya lugha. Korasi tatu zinaonyesha mifumo thabiti ya upangiliaji kati ya Kiswahili na lugha za ndani zinazolingana na thamani zaidi ya 0.8, isipokuwa Kalenjin, ambayo ina takriban 0.75.

Maarifa haya hapo juu yatakuwa muhimu wakati mifano ya tafsiri ya mashine inapofunzwa na programu tumizi husika zinapotengenezwa.

## 5.2 Data ya Sauti

Ukusanyaji wa data ya sauti unaendelea, lakini kwa sasa data ya usemi kwenye Mozilla Common Voice ni kama inavyoonyeshwa katika Jedwali la 2.

Kama jinsia, umri ni jambo muhimu la kuzingatia kwa ukusanyaji wa data ya sauti kwani sauti ya mtu kwa kawaida hubadilika na umri. Kwa sababu hii, kategoria za umri zinapaswa kuenea katika masafa mapana na zilingane na usambazaji katika idadi ya watu kwa ujumla kadri inavyowezekana. Kielelezo cha 1 kinaonyesha usambazaji wa umri wa wachangiaji wa sauti katika mradi wetu. Wengi wa wachangiaji walikuwa na umri wa kati ya miaka 20 na 29. Hivyo, kuna nafasi ya kuboresha katika suala hili tunapopanga upanuzi wa kazi.

p07-01.png

Jedwali la 1: Uchambuzi wa uthabiti wa tafsiri

p07-02.png

Jedwali la 2: Data ya usemi katika jukwaa la Mozilla Common Voice

p07-03.png

Kielelezo 2: Masafa ya umri wa wachangiaji sauti

## 6 Mjadala

Kazi hii iliongozwa na maswali matatu ya utafiti. Tulilenga kujua ni njia gani zinazofaa katika kupata data kwa ajili ya kujenga korasi za lugha kwa lugha zenye rasilimali chache; jinsi ya kuhamasisha jamii kuchangia data ya lugha; na jinsi ya kuhakikisha ubora katika data iliyokusanywa.

Tumerejelea aina ya ukusanyaji wa umati tulioutumia kama "wa kuchagua" kwa sababu wachangiaji walijulikana na wanachama wa timu ya mradi. Watafiti waliajiri DCLs waliowajua na, kwa upande wao, DCLs waliajiri wachangiaji kutoka miongoni mwa mawasiliano yao ya karibu. Hili lilikuwa muhimu kwa sababu ustadi wa lugha ulikuwa jambo la kuzingatia sana, na kutumia umati "wa nasibu" kungeweza kuathiri ubora wa data. Tuligundua kuwa ushirikishaji wa umati kwa kuchagua (crowd-sourcing teule) ni njia muhimu ya kukuza korasi za lugha za Afrika, kwa kusawazisha uzalishaji wa data wa haraka na uhakikisho wa ubora. Hata hivyo, mbinu hii huenda isiweze kupanuka vizuri kwa miradi mikubwa zaidi. Katika hali hiyo, mradi unaweza kulazimika kukubali data zenye ubora tofauti na kisha kutumia hatua za ziada za udhibiti wa ubora kwa nguvu zaidi katika awamu inayofuata.

Kuhusu kuhamasisha jamii kushiriki katika miradi ya lugha kama yetu, somo kutoka kwa mradi huu ni kwamba malipo ni muhimu sana. Baadhi ya wachangiaji wetu walikuwa wakipitia vipindi vya ukosefu wa ajira, na hili ndilo lililowapa uhuru wa kushiriki. Ni muhimu kutoa fidia ya kuridhisha kwa muda, juhudi na utaalamu wa lugha wa wachangiaji. Pia tuligundua kwamba watu wengi ambao tulizungumza nao hawakuwa na hisia ya umuhimu wa lugha yao wenyewe. Kupitia mradi wetu, tuna ushahidi wa kimazungumzo kwamba kuna ongezeko la ufahamu wa thamani ya lugha za Afrika na wa njia ambazo jamii zinaweza kushiriki katika juhudi za kujenga korasi.

Ubora katika data zilizokusanywa bado ni changamoto. Ingawa data nyingi tulizozalisha katika mradi huu ni za ubora mzuri, wakati mwingine tunapata michango ya ubora wa chini katika seti za data. Kazi ya kupitia na kusahihisha kwa hiyo inaendelea. Tunahusisha changamoto hii na ukosefu wa umakini kuelekea kazi hiyo miongoni mwa wachache wa wachangiaji. Tunakisia kwamba fidia inayohitajika ambayo tumesisitiza hapo juu inaweza kuwa upanga wenye makali kuwili; mradi unaweza kuvutia washiriki kwa sababu ya malipo, badala ya kujitolea kutoa michango bora ya lugha. Hata hivyo, tunatiwa moyo na ukweli kwamba wengi wa washiriki walikuwa makini kuhusu kazi hiyo na walihisi wana maslahi binafsi katika kukuza lugha yao wenyewe. Kuelimisha jamii za Kiafrika kuhusu thamani ya lugha zao na uwezo wao wa kutoa michango muhimu kunapaswa kuwa kipaumbele katika miradi ya lugha.

## 7 Hitimisho na Kazi za Baadaye

Mradi huu ulidumu kwa mwaka mmoja na kuzalisha takriban jozi za sentensi 90,000 kwa ajili ya korasi za maandishi sambamba za Kidaw'ida-Kiswahili, Kalenjin-Kiswahilli na Dholuo-Kiswahili. Pia tulikusanya saa 268 za usemi uliorekodiwa kwa Kidaw'ida, Kalenjin na Dholuo kufikia wakati wa hitimisho la mradi.

Watafiti wanatafuta kikamilifu ufadhili zaidi ili kuendeleza kazi hiyo na kuipanua kwa lugha za Afrika za ziada. Tunapendekeza kwamba seti za data zitumike katika hali yao ya sasa kufunza mifano ili kuweka msingi ambao unaweza kutumika kama kiashiria cha kiwango cha usahihi kinachoweza kufikiwa kwa sasa. Pia ni muhimu kuandika kile kinachowezekana kwa seti ndogo za data kwani si programu zote zinazohitaji kiasi kikubwa cha data.

Seti za data zinapatikana kwenye majukwaa ya ufikiaji wazi, yaani, Zenodo na Mozilla Common Voice. Mtu yeyote anayetaka kupakua data kutoka kwenye jukwaa lolote anaweza kufanya hivyo bila gharama na kwa vizuizi vidogo, kwani leseni kwenye majukwaa yote mawili zinaruhusu sana. Watengenezaji wanahimizwa kutumia fursa hii ya ufikiaji usio na vikwazo kwa data ili kufunza mifano na kuunda programu katika lugha hizi tatu. Jamii za lugha zinahimizwa kuendelea kuongeza kwenye hazina hizo ili kufikia usahihi mkubwa zaidi katika mifano ya baadaye.

Mradi huu unaonyesha jinsi juhudi za mashinani katika ujenzi wa korasi zinaweza kusaidia ujumuishaji wa lugha za Afrika katika ubunifu wa akili bandia. Mbali na kujaza mapengo ya rasilimali, korasi hizi ni muhimu katika kukuza utofauti wa lugha na kuwezesha jamii za mitaa kwa kuwezesha matumizi ya uchakataji wa lugha asilia yaliyoundwa kwa mahitaji yao. Wakati nchi za Kiafrika kama Kenya zinavyozidi kukumbatia mabadiliko ya kidijitali, kuendeleza rasilimali za lugha za kienyeji kunakuwa muhimu kwa ukuaji jumuishi. Tunahimiza ushirikiano endelevu kutoka kwa wazungumzaji asilia na wasanidi ili kupanua na kutumia korasi hizi.

## Mapungufu

Kizuizi kimoja cha mradi huu ni kwamba hatukufanya juhudi za kutosha kuajiri washiriki katika vikundi vyote vya umri. Wengi wao waliangukia katika kundi la umri wa miaka 20-29. Hii ingezuia utendaji wa mifano ya utambuzi wa usemi otomatiki iliyofundishwa kwenye data. Hata hivyo, tunatarajia kwamba mchango unaoendelea kutoka kwa jamii pana utaleta uwakilishi mkubwa zaidi kuhusiana na umri. Bado, ni muhimu kuzingatia kipengele cha umri katika kazi za baadaye.

Masuala ya leseni ni wasiwasi mkubwa katika uundaji wa korasi kwa lugha yenye rasilimali chache. Ushiriki mkubwa zaidi wa wataalamu wa mali miliki ni muhimu ili kuhakikisha kwamba jamii za lugha hazinyimwi bali zinanufaika kutokana na data inayotokana na matumizi yanayohusiana. Uzingativu huu ulizuiliwa na fedha zilizopo.

Kama ilivyotajwa awali, ingawa tulihakikisha kwamba kila mchangiaji alijulikana na mtu fulani katika timu ya mradi, bado tulikuwa na washiriki ambao hawakuchukulia kazi hiyo kwa uzito na walichangia data ya ubora wa chini. Katika miradi ya baadaye, tutatanguliza uthibitishaji imara zaidi wa wachangiaji na uajiri wa timu kubwa zaidi ya uhakikisho wa ubora.

## Shukrani

Kazi hii ilifanyika kwa msaada kutoka Lacuna Fund, mpango ulioanzishwa kwa pamoja na The Rockefeller Foundation, Google.org, Canada's International Development Research Centre, na GIZ kwa niaba ya German Federal Ministry for Economic Cooperation and Development (BMZ). Waandishi pia wanapenda kushukuru jamii za lugha za Kidaw'ida, Kalenjin na Dholuo kwa kushiriki lugha zao na ulimwengu.

## Tangazo

Maoni yaliyotolewa humu si lazima yawakilishe yale ya Lacuna Fund, Kamati yake ya Uongozi, wafadhili wake, au Meridian Institute.

## Marejeo

David Ifeoluwa Adelani, Jade Abbott, Graham Neubig, Daniel D'souza, Julia Kreutzer, Constantine Lignos, Chester Palen-Michel, Happy Buzaaba, Shruti Rijhwani, Sebastian Ruder, and 1 others. 2021. Masakhaner: Named entity recognition for african languages. Transactions of the Association for Computational Linguistics, 9:1116–1131.

Quin Elizabeth Awuor. 2019. Language policy in education: The practicality of its implementation and way forward. Journal of Language, Technology & Entrepreneurship in Africa, 10(1):94–109.

Ayo Bamgbose. 2011. African languages today: The challenge of and prospects for empowerment under globalization. In Selected proceedings of the 40th annual conference on African linguistics, pages 1–14. Cascadilla Proceedings Project Somerville.

Louis-Jean Calvet. 1974. Linguistique et colonialisme. Petit traité de glottophagie, Paris, Payot.

Florence J. Chelimo and Kiplagat Chelelgo. 2016. Precolonial political organization of the kalenjin of kenya: An overview. International journal of innovative research and development, 5.

François Chollet. 2021. Deep learning with Python. Manning.

Bernd Heine and Derek Nurse. 2000. African languages: An introduction. Cambridge University Press, United Kingdom.

Yang Liu, Jiahuan Cao, Chongyu Liu, Kai Ding, and Lianwen Jin. 2024. Datasets for large language models: A comprehensive survey. arXiv preprint arXiv:2402.18041.

Audrey Mbogho, Quin Awuor, Andrew Kipkebut, Lilian Wanzare, and Vivian Oloo. 2025. Building low-resource african language corpora: A case study of kidawida, kalenjin and dholuo. arXiv preprint arXiv:2501.11003.

A.F. Mcharo. 1995. Mizango na Maza ra Kidawida ra Kufuma Kokala. Peter Bostock, Kenya.

Faith K Naibei and David Lwangale. 2018. A comparative study of the kalenjin dialects. International Journal of Academic Research in Business and Social Sciences, 8(8):476–503.

Joyce Nakatumba-Nabende, Claire Babirye, Peter Nabende, Jeremy Francis Tusubira, Jonathan Mukiibi, Eric Peter Wairagala, Chodrine Mutebi, Tobius Saul Bateesa, Alvin Nahabwe, Hewitt Tusiime, and 1 others. 2024. Building text and speech benchmark datasets and models for low-resourced east african languages: Experiences and lessons. Applied AI Letters, 5(2):e92.

Rosemary N Nduati. 2016. The post-colonial language and identity experiences of transnational Kenyan teachers in US Universities. Ph.D. thesis, Syracuse University.

Wilhelmina Nekoto, Vukosi Marivate, Tshinondiwa Matsila, Timi Fasubaa, Tajudeen Kolawole, Taiwo Fagbohungbe, Solomon Oluwole Akinola, Shamsuddeen Hassan Muhammad, Salomon Kabongo, Salomey Osei, and 1 others. 2020. Participatory research for low-resourced machine translation: A case study in african languages. arXiv preprint arXiv:2010.02353.

Perez Ogayo, Graham Neubig, and Alan W Black. 2022. Building tts systems for low resource languages under resource constraints. In Proc. S4SG 2022.

Bethwell A Ogot. 2002. Historical portrait of western kenya up to 1895 bethwell a. ogot. Historical Studies and Social Change in Western Kenya: Essays in Memory of Professor Gideon S. Were, 13(4):99–120.

Albert Gordon Omulo and John James Williams. 2018. A survey of the influence of 'ethnicity', in african governance, with special reference to its impact in kenya vis-à-vis its luo community. African Identities, 16(1):87–102.

Hugo Touvron, Louis Martin, Kevin R. Stone, Peter Albert, Amjad Almahairi, Yasmine Babaei, Nikolay Bashlykov, Soumya Batra, Prajjwal Bhargava, and 1 others. 2023. Llama 2: Open foundation and fine-tuned chat models. ArXiv, abs/2307.09288.

Barack Wanjawa, Lilian Wanzare, Florence Indede, Owen McOnyango, Edward Ombui, and Lawrence Muchemi. 2023. Kencorpus: A kenyan language corpus of Swahili, dholuo and luhya for natural language processing tasks. In Journal for Language Technology and Computational Linguistics, Vol. 36 No. 2, pages 1–27, unknown. German Society for Computational Linguistics and Language Technology.
