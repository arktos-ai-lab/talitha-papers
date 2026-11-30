> Machine translation (sw) of "Stop words in Khoekhoe" by Menno Van Zaanen, Alena Witzlack-Makarevich, https://upjournals.up.ac.za/index.php/dhasa/article/view/6746, licensed Creative Commons Attribution-ShareAlike 4.0 International (https://creativecommons.org/licenses/by-sa/4.0/). Translation by Ernst van Gassen (Arktos AI Lab), made with open models (fix-deepseek-v4-pro, glossary, madlad-7b, opus-mt, qwen3.6-27b, rescue-deepseek-v4-pro); checked against the original by automated review, and sentences with errors were replaced by another open-model translation; not reviewed by a human; changes were made.

## Maneno ya kusimamisha katika Khoekhoe

Menno Van Zaanen, Alena Witzlack-Makarevich

**Taasisi**  
Menno van Zaanen  
South African Centre for Digital Language Resources  
North-West University  
Potchefstroom, South Africa  
  
Alena Witzlack-Makarevich  
University of Bremen  
Bremen, Germany  


## Muhtasari

Orodha za maneno ya kusimamisha ni rasilimali muhimu zinazoruhusu uchujaji wa maneno katika maandiko ambayo kwa kawaida hayana maudhui (mengi). Kuchuja maneno ya kusimamisha kunaweza kuboresha ufanisi na usahihi wa uchakataji wa data. Maneno ya kusimamisha kwa kawaida ni mafupi na hutokea mara nyingi sana katika maandiko. Orodha za maneno ya kusimamisha hutegemea lugha na lugha nyingi zenye rasilimali chache kwa sasa hazina orodha za maneno ya kusimamisha (sahihi). Katika makala hii, tunaangalia jinsi tunavyoweza kuunda, kwa kuzingatia marudio ya neno, orodha ya maneno ya kusimamisha kwa Khoekhoe, ambayo ni lugha yenye rasilimali chache inayozungumzwa Kusini mwa Afrika. Kwa kuwa maneno ya kusimamisha hayana maudhui mengi, yanaweza kutarajiwa kutokea kwa uthabiti katika maandiko tofauti. Tunalinganisha orodha za maneno yanayotokea mara nyingi zaidi kati ya maandiko ya aina tofauti na ni maneno gani yanayoonekana katika orodha hizi kwa uthabiti. Tunaangalia mwingiliano wa maneno ya mara kwa mara katika maandiko ya Kiingereza na kulinganisha haya na orodha ya maneno ya kusimamisha ya Kiingereza inayojulikana pia, na kulinganisha matokeo na mwingiliano wa maneno ya mara kwa mara katika maandiko ya Khoekhoe. Matokeo yanaonyesha kwamba kuna mwingiliano mkubwa kati ya aina za maandiko kwa Kiingereza, lakini mwingiliano kati ya aina za maandiko za Khoekhoe ni mdogo. Hii inaweza kuwa kutokana na wasifu tofauti wa kitipolojia wa Khoekhoe. Hii inamaanisha kwamba kuunda orodha ya maneno ya kusimamisha kwa Khoekhoe ni ngumu zaidi na kuna uwezekano mkubwa kunahitaji mbinu nyingine ili kutoa orodha ya maneno ya kusimamisha yenye manufaa.

## 1 Utangulizi

Neno lugha yenye rasilimali chache linarejelea lugha ambazo zina rasilimali za kidijitali chache au hazina kabisa. Lugha zenye rasilimali chache huleta changamoto tofauti katika eneo la uchakataji wa lugha asilia kutokana na ubora na wingi wa seti za data zenye ufafanuzi na zisizo na ufafanuzi na rasilimali nyingine za kiisimu zinazohitajika kwa ajili ya ukuzaji wa programu za NLP (tazama Pakray et al. 2025; Pava et al. 2025 kwa muhtasari wa hivi karibuni). Ingawa baadhi ya lugha hizi mara nyingi hazina maslahi ya kibiashara au maslahi yake ni machache, hii haimaanishi kwamba ni muhimu kidogo au hata kwamba zina wazungumzaji wachache kuliko lugha zenye rasilimali nyingi (kwa mfano, Kiajemi chenye zaidi ya wazungumzaji milioni 90 kulingana na Eberhard et al. 2025 ni miongoni mwa lugha zenye rasilimali chache). Kwa upande mwingine, kuunda programu za vitendo za NLP kwa lugha zenye rasilimali chache ni muhimu kwa kuhifadhi utofauti wa kiisimu, kukuza ushirikishwaji ndani ya ulimwengu wa kidijitali, na kutoa msingi imara wa kupanua uelewa wetu wa uwezo wa kiisimu wa binadamu na utofauti wa kiisimu (Pakray et al., 2025).

Lugha nyingi zinazozungumzwa Afrika, hasa Kusini mwa Afrika, zinachukuliwa kuwa na rasilimali chache. Moja ya lugha hizi ni Khoekhoe, ambayo pia inakosa rasilimali nyingi. Khoekhoe haina uwepo imara mtandaoni (kwa mfano, kwenye tovuti au mitandao ya kijamii), na (kwa kiasi fulani kutokana na ukosefu wa nyenzo za mafunzo ya isimu kompyuta) hakuna msaada katika zana nyingi, kama vile vichakata maneno, ingawa kamusi ya mtandaoni inayotokana na umati inakusanywa kwa sasa na Universal Dependencies Treebank ya tokeni 27,000 imetolewa hivi karibuni (Tulchynska et al., 2025b,a).

Moja ya rasilimali za msingi za NLP kwa lugha ni orodha ya maneno ya kusimamisha. Orodha kama hiyo hutoa maneno ambayo kwa ujumla hayana maana (nyingi) (tazama kwa mfano, Luhn 1957; Lo et al. 2005; Manning et al. 2008). Tunajadili maelezo mahususi ya maneno ya kusimamisha kwa kina katika Sehemu ya 2.1. Ili kukabiliana na uhaba wa rasilimali za kidijitali kwa Khoekhoe, katika makala hii, tunachunguza uundaji wa orodha ya maneno ya kusimamisha ya Khoekhoe. Ili kutambua maneno ya kusimamisha ya Khoekhoe, tunategemea wazo kwamba maneno ya kusimamisha hutokea mara kwa mara katika maandiko (Fox, 1989). Iwapo, hata hivyo, tunatumia maandishi kuhusu mada fulani, maandishi hayo yatakuwa na mgawanyo tofauti wa masafa ya maneno ikilinganishwa na maandishi kuhusu mada nyingine (tazama k.m., Kilgarriff 1997). Ili kutambua maneno ya kusimamisha, tunaweza kulinganisha orodha za masafa za maandishi katika aina mbalimbali za maandishi. Maneno yanayotokea mara kwa mara hata kama mada za maandishi ni tofauti yana uwezekano wa kuwa maneno ya kusimamisha.

Ili kujaribu wazo la masafa ya juu thabiti ya maneno ya seti ya maneno kati ya maandishi ya aina mbalimbali, tunachunguza kwanza uthabiti wa maneno ya masafa ya juu katika maandishi ya Kiingereza katika aina mbalimbali za maandishi. Tunaweza kulinganisha maneno haya dhidi ya orodha ya maneno ya kusimamisha inayojulikana kwa Kiingereza. Kisha, tunatumia mbinu hiyo hiyo kwa maandishi ya Khoekhoe katika aina mbalimbali za maandishi.

Makala hii imeundwa kama ifuatavyo. Kwanza tunatoa usuli fulani kuhusu maneno ya kusimamisha pamoja na lugha ya Khoekhoe katika Sehemu ya 2. Kisha (Sehemu 3) tunawasilisha mbinu iliyotumika, ambayo inajumuisha maelezo mafupi ya korasi zilizotumika na njia ya vitendo iliyochukuliwa. Baada ya kutumia mbinu hiyo kwenye maandishi katika korasi, tunawasilisha matokeo katika Sehemu ya 4 na kuyajadili katika Sehemu ya 5. Hatimaye, katika Sehemu ya 6 tunahitimisha.

## 2 Usuli

## 2.1 Maneno ya kusimamisha

Orodha za maneno ya kusimamisha ni orodha za maneno ambazo hazibeba maana (nyingi) na hivyo zina uwezo mdogo wa kutofautisha, kwa mfano, wakati wa kuorodhesha nyaraka au kuchakata maswali (tazama k.m., Luhn 1957; Lo et al. 2005; Manning et al. 2008) na kwa hiyo zinaweza kuwa na msaada mdogo katika urejeshaji wa taarifa. Maneno haya kwa kawaida hutokea mara nyingi sana (Fox, 1989) katika aina zote za maandiko na pia kwa kawaida ni mafupi sana, kama vile the, of, and, na to.

Orodha za maneno ya kusimamisha zimekuwa zikitengenezwa kwa kawaida katika muktadha wa uwanja wa utafutaji wa habari (van Rijsbergen, 1979; Baeza-Yates na Ribeiro-Neto, 1999). Ili kutafuta nyaraka katika mkusanyiko mkubwa wa nyaraka kwa kuzingatia swali la utafutaji, mtu hutegemea faharasa zinazotambua kwa ufanisi nyaraka zenye istilahi za swali. Kujumuisha maneno katika faharasa ambayo hayaelezi maudhui hakusaidii katika kutambua nyaraka husika, bali huchukua tu kumbukumbu na kupunguza kasi ya utafutaji. Hasa, hii inatumika kwa maneno yanayotokea mara kwa mara ambayo hayachangii katika utambuzi wa nyaraka husika. Kwa hivyo, kuondoa maneno ambayo kwa kawaida hayaelezi maudhui kulitarajiwa kunufaisha mchakato mzima (Huston na Croft, 2010).

Wakiwa wamechochewa na kazi ya Luhn (1957), orodha kadhaa za maneno ya kusimamisha zilizokusanywa awali zimetengenezwa. Ya kwanza kabisa ni orodha ya maneno ya kusimamisha ya Van Rijsbergen (au "Van list", (van Rijsbergen, 1979)), ambayo ina maneno 250 ya kusimamisha kulingana na marudio ya neno. Orodha ya maneno ya kusimamisha ya Brown (Fox, 1989), ambayo tunaitumia katika utafiti huu, ina maneno 421 ya kusimamisha na pia kwa kiasi fulani inategemea marudio ya neno. Maneno yanayotokea mara nyingi zaidi yanajumuisha the, and, a, that, na was. Maneno machache kati ya yale yanayotokea mara kwa mara yaliondolewa kwenye orodha kwa sababu yalichukuliwa kuwa muhimu sana kama istilahi za faharasa zinazowezekana (hivyo, muhimu sana kwa utafutaji). Yanajumuisha business, family na house. Zaidi ya hayo, maneno 26 yaliongezwa kwa mikono kwenye orodha kwa kuwa yalitarajiwa kuwa ya mara kwa mara katika baadhi ya aina za tanzu. Yanajumuisha sure, behind, na whether. Orodha hizi zinajulikana kama orodha za maneno ya kusimamisha za kawaida au za kiwango. Orodha hizi za kawaida za maneno ya kusimamisha zimeshutumiwa kwa kuwa za jumla mno na zilizopitwa na wakati, na njia mbadala mbalimbali za uundaji na utunzaji wa orodha za maneno ya kusimamisha zimependekezwa zikiwemo, kwa mfano, zile zinazotegemea mbinu ya TF-IDF (Term Frequency-Inverse Document Frequency), tazama kwa mfano, (Saif et al., 2014) kwa muhtasari na Chavan et al. (2024) kwa mfano wa matumizi yake katika lugha yenye rasilimali chache ya Kimarathi.

Kuna orodha kadhaa za maneno ya kusimamisha kwa Kiingereza. Hizi zinaweza kuwa orodha za kiasi cha jumla zinazolenga maneno ambayo kwa ujumla hayasaidii katika kutambua nyaraka husika, lakini, zaidi ya hayo, kutegemeana na kazi, baadhi ya orodha zinaweza pia kuwa na maneno yenye maudhui ambayo hayana manufaa katika utambuzi wa nyaraka husika katika eneo fulani la somo (Hvitfeldt and Silge, 2021).

Orodha ya maneno ya kusimamisha ni rasilimali muhimu ya kidijitali ambayo ina kazi ya kuwezesha na kwa hivyo ni muhimu kwa rasilimali nyingine nyingi za kidijitali. Kwa mfano, maneno ya kusimamisha ni muhimu katika hali za kivitendo, kama vile urejeshaji wa taarifa (van Rijsbergen, 1979; Baeza-Yates and Ribeiro-Neto, 1999), uainishaji wa maandishi (Uysal and Gunal, 2014), uchambuzi wa hisia (Saif et al., 2014), na hata utambulisho wa uandishi (Zhao and Zobel, 2005). Ingawa katika mifumo ya kisasa ya urejeshaji wa taarifa, matumizi ya orodha za maneno ya kusimamisha si ya kawaida sana (Jurafsky and Martin, 2025), uondoaji wa maneno ya kusimamisha bado ni muhimu katika kazi mbalimbali za NLP.

## 2.2 Lugha ya Khoekhoe

Khoekhoe, inayojulikana pia kama Nama-Damara (ISO 639-3: naq; Glottocode: nama1264), ni lugha ya Khoe ya familia ya Khoe-Kwadi (Güldemann, 2014). Khoekhoe inawakilisha mwendelezo wa lahaja (Haacke, 2018). Inajumuisha aina mbili za kaskazini (Hai Şom na } Ākhoe) ambazo zinatofautiana kwa kiasi kikubwa na aina za kati na za kusini, ambazo ziko karibu zaidi na kile kinachochukuliwa kuwa Khoekhoe sanifu. Makala haya yanategemea korasi ambayo ina maandishi yaliyoandikwa katika Khoekhoe sanifu na inajumuisha data ya mazungumzo kutoka kwa aina za mwisho pekee.

Khoekhoe inazungumzwa hasa katikati na kusini mwa Namibia. Kwa takriban wazungumzaji 245,000 (11.8% ya jumla ya idadi ya watu wa Namibia), Khoekhoe ni lugha ya pili inayozungumzwa zaidi nchini humo baada ya Oshiwambo (Namibia Statistics Agency, 2011). Ingawa Khoekhoe imeandikwa vizuri na inapokea utambuzi rasmi kama lugha ya kufundishia katika mfumo wa elimu wa Namibia (Brenzinger, 2013), na licha ya kuwa lugha kubwa zaidi ya mibofyo isiyo ya Kibantu barani Afrika, Haacke na Eiseb (2002) wanaiona kama "lugha iliyo hatarini". Khoekhoe ina mapokeo finyu ya kifasihi, kihistoria yakiwa yamejikita kwenye vitabu vya kusoma shuleni na maandiko ya kidini yaliyokusanywa na wamisionari.

Lugha nyingine za Khoisan, zikiwemo lugha nyingine kumi na tatu za Khoe-Kwadi zina rasilimali chache za kidijitali kuliko Khoekhoe. Kwa ufahamu wetu hakuna korasi ya kidijitali inayopatikana ya ukubwa wa kutosha iliyopo kwa lugha hizi, hata tafsiri ya Biblia, mojawapo ya kazi zilizotafsiriwa zaidi kwa lugha zenye rasilimali chache (Pava et al., 2025).

Orodha ya fonimu za Khoekhoe inajumuisha fonimu 20 za mibofyo, ikiwa na matamshi manne ya msingi ya mibofyo (ya meno, ya fizi, ya kaakaa, na ya pembeni) na matamshi matano ya pili (Haacke, 2013, kur. 54–55). Kama ilivyo katika lugha nyingine za Khoisan (cf. Nakagawa et al. (2023)), mizizi ya Khoekhoe inatawaliwa na vikwazo vifuatavyo vya fonotaktiki: Umbo la kawaida la mzizi ni C<sub>1</sub>V1C2V2 (k.m., }khoro 'chupa'), ambapo konsonanti nne pekee zinaweza kutokea kama C2: w, r, m na n. Maumbo mengine mawili yanayowezekana ya mizizi ni C<sub>1</sub>V1V2 na C<sub>1</sub>V1N (k.m., xai 'kudu' na xam 'simba' mtawalia). Miundo hii ilitokea kihistoria kutokana na udondoshaji wa konsonanti ya kati ya vokali C2. N katika muundo wa pili inawakilisha konsonanti za nazali m au n. Wakati V 1 na V 2 zinafanana, husababisha vokali ndefu ya mdomo au ya nazali. Vokali ndefu za mdomo zinawakilishwa na herufi ya vokali yenye alama ya makroni, kwa mfano, <ā>. Vokali ndefu ya nazali inawakilishwa na herufi ya vokali yenye alama ya mkia-mviringo, kwa mfano, <â>. Korasi iliyotumika katika utafiti huu inafuata tahajia sanifu ya Khoekhoe kama ilivyoelezwa katika Curriculum Committee for Khoekhoegowab (2003). Ingawa Khoekhoe ni lugha ya toni, inayoonyesha toni nne tofauti za rejista (Haacke, 1999), toni hazijawekwa alama katika tahajia sanifu na pia hazipo katika korasi ya Khoekhoe iliyowasilishwa hapa.

## 3 Mbinu

Kwa ujumla, kama ilivyotajwa katika Sehemu ya 2, maneno ya kusimamisha ni ya mara kwa mara sana na si maneno ya maudhui. Hii inatupa njia ya kuyatambua kiotomatiki. Kwanza, kama tu Fox (1989), tunaweza kuchukua maneno ya mara kwa mara zaidi ya lugha (kwa kuzingatia korasi) kama orodha yetu ya maneno ya kusimamisha. Pili, kwa kuzingatia dhana ya muktadha iliyotajwa na Hvitfeldt na Silge (2021), tunaweza kuboresha mkabala wa mara kwa mara pekee kwa kuzingatia matumizi ya neno katika aina tofauti za maandishi.

Ili kutambua maneno ya kusimamisha yanayowezekana, tunachunguza ni maneno gani ambayo yanayotokea mara nyingi sana na, kwa wakati huo huo, yasiyotegemea aina ya maandishi, kwa kutumia mbinu inayoongozwa na data. Kuanzia korasi yenye maandishi katika aina tofauti, tunaweza kupanga maneno kwa urahisi kulingana na mara kwa mara yao kwa kila aina. Maneno ya kusimamisha basi ni yale yaliyopangwa juu ambayo yanaingiliana kati ya aina tofauti.

Tunatumia mkabala huu kwa korasi ya Khoekhoe inayojumuisha maandishi yenye taarifa za aina husika. Kisha tunalinganisha matokeo ya Khoekhoe dhidi ya yale ya korasi ya Kiingereza (yenye taarifa za aina ya maandishi). Kwa Kiingereza tunaweza pia kulinganisha maneno yanayotokea mara kwa mara zaidi yasiyotegemea aina ya maandishi dhidi ya orodha ya maneno ya kusimamisha inayojulikana.

Kwanza tunaelezea korasi na orodha ya maneno ya kusimamisha tunayotumia (Sehemu ya 3.1), ikifuatiwa na maelezo ya mbinu iliyochukuliwa (Sehemu ya 3.2).

## 3.1 Ukusanyaji wa data

Katika utafiti huu wa sasa, tulitumia korasi mbili. Ya kwanza ni korasi ya maandishi ya Khoekhoe, ambayo ndiyo lengo kuu la utafiti. Ya pili ni korasi ya Brown, ambayo tunaitumia kama korasi ya marejeleo ya Kiingereza, ambayo inaturuhusu kuchunguza ikiwa mbinu inayotumika kwa Khoekhoe ina tabia sawa na ile inayotumika kwa Kiingereza. Zaidi ya hayo, tunaweza kulinganisha tabia ya maneno ya Kiingereza yanayotokea mara kwa mara zaidi dhidi ya orodha ya maneno ya kusimamisha inayojulikana. Rasilimali hizi zinaelezewa hapa kwa undani zaidi.

Korasi ya Khoekhoe iliyotumika katika utafiti huu ilikusanywa kutoka vyanzo mbalimbali. Inajumuisha maandiko ya aina sita kama ilivyoelezwa katika Jedwali la 3. Aina ya mazungumzo (Mazungumzo) inajumuisha hasa mazungumzo ya watu wawili kati ya marafiki, ndugu, na wafanyakazi wenza na ilikusanywa mjini Windhoek mwaka 2023. Mazungumzo hayo yaliandikwa kwa lugha ya Khoekhoe na wanafunzi wa Chuo Kikuu cha Namibia. Aina za maandishi zilizoandikwa zinajumuisha vitabu kadhaa vya kubuni (Fiction), vitabu vya shule (Learned), makala za magazeti za toleo la Khoekhoe la gazeti la Namibia New Era (Press), tafsiri ya Biblia katika Khoekhoe (Religion), pamoja na aina nyingine chache za maandiko zilizounganishwa kuwa Misc (kwa mfano, maandiko kadhaa ya kiutaratibu na tafsiri za manukuu ya filamu). Korasi hiyo inachakatwa katika R na kugawanywa katika tokeni kwa kutumia unnest_tokens() kutoka kifurushi cha tidytext (Silge and Robinson, 2016).

Korasi ya Brown (Kučera and Francis, 1967) ni mkusanyiko wa sampuli za maandiko (sampuli 500 za Kiingereza cha Kimarekani kila moja ikiwa na zaidi kidogo ya tokeni 2000). Sampuli za maandishi zimegawanywa katika aina mbalimbali: Belles-Lettres, Fiction (yenye migawanyiko: jumla, siri, sayansi, shani, mapenzi), Vichekesho, Kitaaluma, Mchanganyiko: machapisho ya serikali na ya ndani ya mashirika (Misc), Hadithi maarufu, Habari (yenye migawanyiko: ripoti, tahariri na uhakiki), Dini, na Ujuzi na burudani. Muhtasari wa aina za korasi ya Brown unaweza kupatikana katika Jedwali 4.

Katika kiambatisho (katika Jedwali 3 na 4) tunatoa muhtasari wa mgawanyo wa maneno kwa korasi zote mbili ambapo tunachanganya migawanyiko. Kwa uchanganuzi, hata hivyo, katika makala hii, tunazingatia tu aina tano zinazoweza kupatikana katika korasi zote mbili. Mgawanyo wa maneno katika aina hizi za korasi zote mbili unaweza kupatikana katika Jedwali 1. Kumbuka kwamba korasi zote mbili zina ukubwa unaokaribia kufanana na sampuli iliyotumika katika majaribio pia ina ukubwa unaofanana, ingawa mgawanyo wa tokeni ni tofauti kidogo.

Jedwali 1: Mgawanyo wa maneno kwa kila aina uliotumika katika mbinu kutoka korasi za Khoekhoe na Brown.

p04-01.png

Ili kuweza kulinganisha maneno yanayotumika mara kwa mara katika aina tofauti za Kiingereza, tunachukua orodha ya maneno ya kusimamisha kwa Kiingereza kutoka Korasi ya Maneno ya Kusimamisha ya NLTK (Bird et al., 2009). Orodha hii ya maneno ya kusimamisha ina maneno 198 ya Kiingereza.

## 3.2 Mbinu

Ili kuchunguza kama tunaweza kutumia maneno N ya juu katika Khoekhoe kutambua maneno ya kusimamisha, tunachukua korasi kama ilivyoelezwa katika Sehemu ya 3.1. Tunagawanya korasi katika aina tofauti na kutumia aina kama ilivyoelezwa katika Jedwali la 1. Kwa kila aina, kisha tunapanga maneno kulingana na marudio na kuchukua maneno N ya juu. Kisha tunapima mwingiliano wa maneno N ya juu kwa jozi kwa aina zote katika korasi. Pia tunatumia mbinu hiyo hiyo kwa korasi ya Brown. Hii inaturuhusu kulinganisha tabia ya maneno yanayotokea mara kwa mara katika aina mbalimbali kati ya Khoekhoe na Kiingereza.

Tunatarajia maneno ya kusimamisha kutokea katika maneno N ya juu, lakini mpangilio wa maneno haya (ndani ya N ya juu) hauna umuhimu. Tunavutiwa tu kama maneno yaleyale yanatokea juu ya orodha za masafa. Kipimo kinachopima mwingiliano wa vipengele kati ya seti mbili ni mgawo wa Jaccard. Kutumia kipimo hiki kwenye orodha zetu za masafa, hukokotoa uwiano wa idadi ya maneno ya makutano ya seti mbili juu ya idadi ya maneno katika muungano wa seti mbili. Migawo ya Jaccard inaanzia kati ya 1 (mwingiliano kamili) na 0 (hakuna mwingiliano kabisa). Wakati A na B ni seti za maneno N ya juu zaidi kwa masafa katika aina mbili, mgawo wa Jaccard unaweza kuhesabiwa kama ifuatavyo.

p04-02.png

Ingawa hatujui ni maneno mangapi yanapaswa kuwemo katika orodha ya maneno ya kusimamisha, orodha ya maneno ya kusimamisha ya Kiingereza kutoka NLTK inatupa makadirio ya jumla. Ingawa orodha tofauti za maneno ya kusimamisha zinaweza kuwa na urefu tofauti, ikizingatiwa kwamba orodha za maneno ya kusimamisha ya Kiingereza ya NLTK zina takriban maneno 200, tunachunguza migawo ya Jaccard kwa kubadilisha N kutoka 1 hadi 200.

Kumbuka kwamba ili tuweze kulinganisha orodha ya maneno ya kusimamisha ya Kiingereza dhidi ya aina za Kiingereza, tunahitaji kuhakikisha kuwa tuna cheo cha masafa kwa maneno katika orodha ya maneno ya kusimamisha ya NLTK pia. Kwa bahati mbaya, orodha ya maneno ya kusimamisha ya NLTK imepangwa kwa alfabeti. Tunakokotoa cheo cha maneno haya ya kusimamisha kulingana na marudio ya kutokea katika korasi nzima ya Brown.

Kwa muhtasari, kwa kila aina ya utanzu, kwanza tunapanga maneno yote kulingana na marudio yake. Kisha, tunachagua maneno N ya juu (ambapo N inaanzia 1 hadi 200) na kukokotoa migawo ya Jaccard kwa kulinganisha aina za utanzu kwa jozi. Ili kupata muhtasari wa migawo hii, inaweza kupangwa kwa grafu. Kumbuka kwamba pamoja na ulinganisho wa jozi kati ya aina za utanzu, kwa Kiingereza pia tunakokotoa migawo ya Jaccard kati ya aina za utanzu na orodha ya maneno ya kusimamisha ya NLTK (Maneno ya kusimamisha) na korasi nzima (Jumla).

## 4 Matokeo

Kwa kila jozi ya aina za utanzu, tunalinganisha mwingiliano wa maneno N ya juu kwa kutumia migawo ya Jaccard. Sasa tunaweza kuchunguza umuhimu wa kitakwimu wa athari ya jozi ya aina ya utanzu inayozingatiwa na chanzo (ama Khoekhoe au Brown) kwenye migawo ya Jaccard. Tunaona kwamba vigezo vyote viwili vina athari muhimu kitakwimu kwenye vigawo vya Jaccard (p < .0001). Kigezo huru cha jozi ya aina za maandishi kilichangia 15% ya tofauti katika mwingiliano wa maneno N ya juu (η2 p = .15), ilhali kigezo cha korasi kinachangia 26% (η2 p = .26) ya tofauti. Kufanya uchambuzi wa TukeyHSD kwenye mfano wa takwimu unaonyesha kuwa kuna tofauti muhimu kitakwimu kati ya korasi mbili (p < .0001) na kwamba kuna tofauti muhimu (p < .05) kati ya jozi nyingi za aina za maandishi. Tunatoa muhtasari wa ulinganishi kati ya jozi za aina ya matini ambazo si muhimu kitakwimu (kwa α = .05 katika Jedwali 2). Pale ambapo ulinganishi kati ya jozi si muhimu, hii inalingana na zile chati katika Kielelezo 1 ambazo maumbo yake ni sawa.

Uchunguzi wa kina zaidi unaweza kufanywa kwa kuonyesha vigawo vya Jaccard kwa korasi zote mbili na jozi za aina za maandishi, kama katika Kielelezo 1. Kila chati binafsi inawakilisha vigawo vya Jaccard (vinavyowakilishwa kwenye mhimili wa y) kwa maneno N ya juu (yanayowakilishwa kwenye mhimili wa x). Chati zote zina taarifa kuhusu korasi za Khoekhoe (mstari wa vitone) na Brown (mstari kamili). Vigawo vya juu vya Jaccard vinaonyesha mwingiliano mkubwa na vigawo vya chini vinaonyesha mwingiliano mdogo. Zaidi ya hayo, safu ya chini inawakilisha vigawo vya Jaccard kwa aina tofauti za korasi ya Brown na orodha ya maneno ya kusimamisha ya Kiingereza iliyoorodheshwa kutoka NLTK. Ulinganisho sawa hauwezekani kwa Khoekhoe kwa kuwa hatuna orodha ya maneno ya kusimamisha ya Khoekhoe inayopatikana.

Kielelezo 1 kinapendekeza idadi ya uchunguzi. Kwanza, tunaona kwamba kadiri N inavyoongezeka (yaani, maneno ya juu yanayotumika mara kwa mara kwa ulinganisho), vigawo vya Jaccard vinashuka, lakini vinatulia karibu na maneno 100 kwa Kiingereza na chini ya maneno 50 kwa Khoekhoe. Hii inaonyesha kwamba wakati N ni ndogo sana, maneno mengi yanayotumika mara kwa mara kati ya aina ni yale yale. Kuongeza idadi ya maneno yanayozingatiwa husababisha tofauti kubwa kati ya aina.

Pili, kwa ujumla, vigawo vya Jaccard vya Khoekhoe kwa kawaida ni vya chini (isipokuwa kwa ulinganisho kati ya aina za Fiction na Learned na kwa N ndogo kwa Fiction na Religion). Hii inaonyesha kwamba tanzu nyingi zilizolinganishwa hazishiriki maneno mengi katika maneno N ya juu zaidi yanayotokea mara kwa mara.

Tatu, vigawo vya Jaccard vya Khoekhoe kwa kawaida havionyeshi kilele thabiti wakati N ni ndogo. Hili si lolote tulilokuwa tunatarajia. Inamaanisha kwamba hata kama tutazingatia tu maneno ambayo kwa kweli hutokea mara kwa mara zaidi (tukichukua N ndogo sana), mwingiliano kati ya maneno katika tanzu tofauti ni mdogo sana. Kwa maneno mengine, Khoekhoe inaonekana kutokuwa na maneno thabiti yanayotokea mara kwa mara au maneno ya kusimamisha kama Kiingereza kilivyo navyo.

Nne, tukiangalia vigawo vya Jaccard vya orodha ya maneno ya kusimamisha ya Kiingereza na tanzu tofauti, tunaona kwamba vigawo (kwa tanzu nyingi) hushuka baada ya takriban maneno 75, lakini kwa ujumla hubaki juu kiasi (kati ya 0.5 na 0.25). Hii inaonyesha kwamba kuna maneno mengi kiasi ya kusimamisha katika maneno ya Kiingereza yanayotokea mara kwa mara zaidi katika tanzu tofauti. Vigawo vya chini vya Jaccard vilivyo na N ya juu vinaonyesha kwamba wakati huo maneno yanayotokea mara kwa mara yanayopatikana hayamo katika orodha ya maneno ya kusimamisha.

Tano, tunaona kwamba tunapolinganisha orodha ya maneno ya kusimamisha dhidi ya korasi nzima ya Brown, hadi karibu N = 75 vigawo vya Jaccard ni vya juu sana. Baada ya hapo, vigawo vya Jaccard hushuka, jambo linaloashiria kwamba maneno yasiyo ya kusimamisha yanapatikana katika maneno yanayotokea mara kwa mara zaidi ya korasi.

## 5 Mjadala

Wazo nyuma ya utafiti ulioelezwa hapa ni kwamba maneno ya kusimamisha ni maneno yanayotokea mara kwa mara ambayo hutokea (mara kwa mara) katika aina zote za maandishi. Kwa hivyo, ulinganisho kati ya maneno yanayotokea mara kwa mara zaidi katika aina tofauti unapaswa kumruhusu mtu kutambua maneno haya ya kusimamisha. Ili kuchunguza hili, tulilinganisha maneno yanayotokea mara kwa mara zaidi kati ya jozi za aina kwa kutumia kigavo cha Jaccard na tulifanya hivi kwa korasi za Khoekhoe na Kiingereza.

Matokeo yanaonyesha kwamba mbinu hiyo inatoa matokeo tofauti kwa korasi za Khoekhoe na Kiingereza. Sio tu kwamba vigawo vya Jaccard kwa Khoekhoe mara nyingi ni vya chini kuliko vile vya Kiingereza, vile vile vilele (vidogo) vinavyoonekana katika matokeo ya Kiingereza havipo katika matokeo ya Khoekhoe.

p06-01.png

Kielelezo 1: Muhtasari wa ulinganisho wa jozi kati ya aina katika korasi za Brown (mstari imara) na Khoekhoe (mstari wa vitone). Vigawo vya Jaccard (vinavyowakilishwa kwenye mihimili ya y) vinakokotolewa kwa maneno N ya juu ambapo N inaanzia 1 hadi 200 (inayowakilishwa kwenye mihimili ya x). Kumbuka kwamba data ya maneno ya kusimamisha inapatikana tu kwa data ya Brown.

Jedwali 2: Muhtasari wa ulinganisho wa jozi ambao si tofauti kwa kiasi kikubwa na ulinganisho mwingine wa jozi.

p07-01.png

Matokeo haya ni ya kushangaza kwa kiasi fulani; tulitarajia maneno ya kusimamisha ya Khoekhoe kuwa kama maneno ya kusimamisha ya Kiingereza. Sifa za kiisimu za Khoekhoe, hata hivyo, zinaweza kutoa jibu kwa hili. Ingawa Khoekhoe inalinganishwa na Kiingereza kwa suala la uchangamano wa kimofolojia, maneno yake ya kisarufi ya mara kwa mara (kwa mfano, chembe na visaidizi) mara chache tu huwa na zaidi ya umbo moja la neno, ilhali katika Kiingereza maneno mengi ya mara kwa mara yasiyo ya maudhui yana maumbo ya maneno ya mara kwa mara, ambayo kwa pamoja hufanya sehemu kubwa ya orodha ya 200 bora. Kwa mfano, kuna tokeni mbili tu za uwekaji alama wa ukanushaji katika Khoekhoe (tama ya mara kwa mara sana katika wakati uliopo na uliopita na tide isiyo ya mara kwa mara katika wakati ujao). Katika orodha ya maneno ya kusimamisha ya NLTK kwa Kiingereza, kwa upande mwingine, kuna takriban vipengele 30 vyenye kialamisho cha ukanushaji ikijumuisha maumbo ya kiothografia kama aren, aren't, didn, didn't, n.k. (ambayo kimsingi yanahusiana na tofauti katika utokenishaji). Wingi sawa wa maumbo ya maneno hupatikana kwa viwakilishi, kwa mfano, pamoja na you, orodha inajumuisha you'd, you'll, you're, na you've, pamoja na your na yours. Hakuna tofauti linganifu katika maumbo ya viwakilishi vya mara kwa mara yaliyopo katika Khoekhoe, ingawa kuna aina nyingi zaidi za viwakilishi vya nafsi ikijumuisha zile zisizo za mara kwa mara sana, kama vile sāse kwa nafsi ya kwanza jumuishi wingi wa kike (yaani, "sisi" kwa maana ya mzungumzaji wa kike na wasikilizaji wa kike wakijumuisha).

Kimsingi, wakati masafa ya maneno ya kisarufi ya mara kwa mara ya juu yanafunikwa na takriban maneno 50 katika Khoekhoe, baada ya haya maneno mbalimbali ya maudhui (nomino, vitenzi, kielezi) huanza kuonekana katika orodha ya 200 bora. Maneno haya nayo hutofautiana zaidi kati ya aina za maandishi. Kwa upande mwingine katika Kiingereza, kuna aina nyingi zaidi za maneno ya masafa ya juu ya baadhi ya maneno ya kisarufi yanayopatikana kila mahali, ambayo yanasambazwa kwa usawa zaidi katika aina mbalimbali za maandishi.

Tukiangalia vigawo vya Jaccard kati ya maneno ya kusimamisha ya Kiingereza kutoka kwenye orodha ya maneno ya kusimamisha na aina tofauti za maandishi, tunaona pia kwamba vigawo hivyo hutulia haraka kiasi. Kutegemea (kidogo) aina ya maandishi inayozingatiwa, vigawo hivyo ni vya juu kiasi hadi takriban N = 75. Baada ya hapo vigawo vya Jaccard hupungua. Hii inaashiria kwamba karibu na hatua hiyo, maneno ya maudhui yanazidi kuwa ya masafa ya juu. Hii inalingana na ukweli kwamba maneno ya kusimamisha hayapo daima kwenye maneno yanayotumika mara nyingi zaidi. Kutokana na hili tunaweza kujifunza kwamba uundaji wa orodha ya maneno ya kusimamisha hauwezi kutegemea tu masafa ya maneno. Uchambuzi wa kina wa maneno ya kusimamisha unahitajika.

## 6 Hitimisho

Orodha za maneno ya kusimamisha ni rasilimali muhimu kwa anuwai pana ya kazi za uchakataji wa lugha asilia. Kwa lugha nyingi zenye rasilimali chache, hata hivyo, orodha hizi hazipatikani. Katika makala hii, tunaangalia kama tunaweza kukuza orodha za maneno ya kusimamisha kulingana na taarifa za marudio ya maneno kutoka kwa korasi za aina tofauti.

Kazi ya awali katika kutambua orodha za maneno ya kusimamisha ilitegemea dhana kwamba maneno ya kusimamisha yanatokea mara nyingi na yanabaki kuwa na marudio makubwa kwa usawa katika hati mbalimbali. Hii ina maana kwamba kwa kuangalia mwingiliano wa maneno yenye marudio ya juu kati ya nyaraka (au nyaraka kutoka aina mbalimbali za maandishi), tunapaswa kuweza kutambua maneno ya kusimamisha. Hapa, tunatumia njia hii kwa korasi ya Kiingereza (Brown) na ya Khoekhoe ambayo ina hati zilizogawiwa katika aina mbalimbali za maandishi. Tunatumia mgawo wa Jaccard kupima mwingiliano kati ya maneno katika aina mbalimbali za maandishi.

Matokeo yanaonyesha kuwa korasi ya Kiingereza ina vigawo vya Jaccard vilivyo juu kiasi kwa ulinganisho wa aina tofauti za maandishi, jambo linaloashiria kuwa maneno ya kusimamisha (yaliyochukuliwa kutoka kwenye orodha ya maneno ya kusimamisha inayojulikana) kwa hakika mara nyingi yapo katika sehemu za juu za orodha za maneno zilizopangwa kwa marudio. Hata hivyo, kwa Khoekhoe, vigawo vya Jaccard ni vya chini zaidi, jambo linalomaanisha kuwa kuna tofauti zaidi katika maneno yanayotokea mara kwa mara katika aina tofauti za maandishi.

## Mapungufu

Utafiti uliowasilishwa katika makala hii una idadi ya vikwazo. Kwanza, uchaguzi wa aina za maandishi na (kiasi cha) matini unaweza kuwa na ushawishi kwenye matokeo. Hata hivyo, ikizingatiwa kuwa korasi zote mbili zina takriban tokeni milioni 1, ushawishi wa jambo hili unaweza kuwa mdogo. Kwa upande mwingine, inapaswa kuzingatiwa kuwa kwa ujumla matini chache zaidi zilijumuishwa katika korasi ya Khoekhoe (kwa mfano, matini chache tu ndefu katika Tamthiliya) na baadhi ya aina za maandishi (Dini) ziliwakilishwa kupita kiasi, jambo hili linaweza kuwa limepotosha ufanano na tofauti kati ya baadhi ya aina za maandishi na kati ya aina mahususi za maandishi na marudio ya jumla.

Pili, kutegemeana na kazi, orodha ya maneno ya kusimamisha yenye tofauti kidogo inaweza kuhitajika. Wakati kwa baadhi ya kazi, kwa mfano, vitenzi vya modali au vielezi vya mara kwa mara havina umuhimu, kwa nyingine vinaweza kuwa na umuhimu. Hii ina maana kwamba orodha ya maneno ya kusimamisha ya jumla si muhimu kila wakati.

Hatimaye, kwa sababu za kivitendo, tulichagua kutumia orodha ya maneno ya kusimamisha iliyopo ya Kiingereza kama msingi, hata hivyo, kama tunavyojadili hapo juu, orodha ya maneno ya kusimamisha ya Kiingereza ina idadi kubwa ya maumbo ya maneno na vibadala vya tahajia (k.m., vinavyohusiana na maamuzi ya ugawaji wa tokeni) kwa vipengele vingi visivyo vya maudhui. Ulinganisho wa vipengele vya marudio ya juu vya Khoekhoe na lugha nyingine unaweza kusababisha picha inayofanana zaidi.

## Maelezo

1 Ona https://lexikhoe.com/.

2 Brown corpus inaweza kupakuliwa kutoka https://raw.githubusercontent.com/nltk/nltk_data/gh-pages/packages/corpora/brown.zip.

3 Tazama https://raw.githubusercontent.com/nltk/nltk_data/gh-pages/packages/corpora/stopwords.zip.

## Marejeo

Ricardo Baeza-Yates and Berthier Ribeiro-Neto. 1999. Modern information retrieval. Addison-Wesley Publishing Company, Reading, MA, USA.

Steven Bird, Ewan Klein, and Edward Loper. 2009. NLTK: The natural language toolkit. In Proceedings of the ACL 2009 Interactive Demonstrations, pages 66–71. Association for Computational Linguistics.

Matthias Brenzinger. 2013. The twelve modern Khoisan languages. In Alena Witzlack-Makarevich and Martina Ernszt, editors, Khoisan languages and linguistics: Proceedings of the 3rd International Symposium, July 6-10, 2008, Riezlern/Kleinwalsertal, Research in Khoisan Studies. Cologne: Rüdiger Köppe.

Rohan Chavan, Vishal Madle, Gaurav Patil, and Raviraj Joshi. 2024. Curating stopwords in Marathi - A TF-IDF approach. In 2024 IEEE 9th International Conference for Convergence in Technology (I2CT), page 1–6. IEEE.

Curriculum Committee for Khoekhoegowab. 2003. Khoekhoegowab: 3||î Xoaigaub. Gamsberg Macmillan, Windhoek.

David M. Eberhard, Gary F. Simons, and Charles D. Fennig. 2025. Ethnologue: Languages of the World, 28 edition. SIL International, Dallas, TX, USA.

Christopher Fox. 1989. A stop list for general text. ACM SIGIR Forum, 24(1-2):19–35.

Tom Güldemann. 2014. 'Khoisan' linguistic classification today. In Tom Güldemann and Anne-Maria Fehn, editors, Beyond 'Khoisan': Historical relations in the Kalahari Basin, pages 1–41. John Benjamins, Amsterdam.

Wilfrid H. G. Haacke. 1999. The tonology of Khoekhoe (Nama/Damara). Rüdiger Köppe, Cologne.

Wilfrid H. G. Haacke. 2018. Khoekhoegowab (Nama/Damara). In The social and political history of Southern Africa's languages, pages 133–158. Palgrave Macmillan, London.

Wilfrid H. G. Haacke and Eliphas Eiseb. 2002. A Khoekhoegowab dictionary with an English–Khoekhoegowab index. Gamsberg Macmillan, Windhoek.

Wilfrid H.G. Haacke. 2013. Phonetics and phonology: Namibian Khoekhoe (Nama/Damara). In Rainer Vossen, editor, The Khoesan languages, pages 51–56. Routledge, London.

Samuel Huston and W. Bruce Croft. 2010. Evaluating verbose query processing techniques. In Proceedings of the 33rd International ACM SIGIR Conference on Research and Development in Information Retrieval, pages 291–298, New York, NY, USA. Association for Computing Machinery.

Emil Hvitfeldt and Julia Silge. 2021. Supervised Machine Learning for Text Analysis in R. Chapman and Hall/CRC.

Daniel Jurafsky and James H. Martin. 2025. Speech and Language Processing: An Introduction to Natural Language Processing, Computational Linguistics, and Speech Recognition with Language Models, 3rd edition. Online manuscript released August 24, 2025.

Adam Kilgarriff. 1997. Putting frequencies in the dictionary. International Journal of Lexicography, 10(2):135–155.

Henry Kučera and W. Nelson Francis. 1967. Computational analysis of present-day American English. Brown University Press, Providence.

Rachel T.-W. Lo, Ben He, and Iadh Ounis. 2005. Automatically building a stopword list for an information retrieval system. Journal of Digital Information Management: Special Issue on the 5th Dutch-Belgian Information Retrieval Workshop (DIR '05), 3(1):3–8.

Hans Peter Luhn. 1957. A statistical approach to mechanized encoding and searching of literary information. IBM Journal of Research and Development, 1(4):309–317.

Christopher D. Manning, Prabhakar Raghavan, and Hinrich Schütze. 2008. Introduction to information retrieval. Cambridge University Press, Cambridge.

Hirosi Nakagawa, Alena Witzlack-Makarevich, Daniel Auer, Anne-Maria Fehn, Linda Ammann Gerlach, Tom Güldemann, Sylvanus Job, Florian Lionnet, Christfried Naumann, Hitomi Ono, and Lee J. Pratchett. 2023. Towards a phonological typology of the Kalahari Basin Area languages. Linguistic Typology, 27(2):509–535.

Namibia Statistics Agency. 2011. Namibia household income & expenditure survey 2009/2010. Technical report, Namibia Statistics Agency, Windhoek.

Partha Pakray, Alexander Gelbukh, and Sivaji Bandyopadhyay. 2025. Natural language processing applications for low-resource languages. Natural Language Processing, 31(2):183–197.

Juan N. Pava, Caroline Meinhardt, Haifa Badi Uz Zaman, Toni Friedman, Sang T. Truong, Daniel Zhang, Elena Cryst, Vukosi Marivate, and Sanmi Koyejo. 2025. Mind the (language) gap: Mapping the challenges of LLM development in low-resource language contexts. White paper, Stanford Institute for Human-Centered AI (HAI) / The Asia Foundation / University of Pretoria. Available online.

Hassan Saif, Miriam Fernandez, Yulan He, and Harith Alani. 2014. On stopwords, filtering and data sparsity for sentiment analysis of Twitter. In Proceedings of the Ninth International Conference on Language Resources and Evaluation (LREC'14), pages 810–817, Reykjavik, Iceland. European Language Resources Association (ELRA).

Julia Silge and David Robinson. 2016. Tidytext: Text mining and analysis using tidy data principles in R. Journal of Open Source Software, 1(3):37.

Kira Tulchynska, Sylvanus Job, and Alena Witzlack-Makarevich. 2025a. Universal Dependencies treebank for Khoekhoe (KDT). In Proceedings of the Eighth Workshop on Universal Dependencies (UDW, SyntaxFest 2025), pages 119–128, Ljubljana, Slovenia. Association for Computational Linguistics.

Kira Tulchynska, Alena Witzlack-Makarevich, Sylvanus Job, and Michael Hahn. 2025b. Universal dependencies treebank for khoekhoe (KDT). In Daniel Zeman and et al., editors, Universal Dependencies 2.16. Universal Dependencies Consortium.

Alper Kursat Uysal and Serkan Gunal. 2014. The impact of preprocessing on text classification. Information processing & management, 50(1):104–112.

C. J. van Rijsbergen. 1979. Information Retrieval, 2nd edition. University of Glasgow, Glasgow, UK. Printout.

Ying Zhao and Justin Zobel. 2005. Effective and scalable authorship attribution using function words. In Asia Information Retrieval Symposium, pages 174–189. Springer.

## Uonyeshaji wa makusanyiko kamili ya data

Katika makala hii, tumechagua tu aina za maandishi zile kutoka korasi ya Khoekhoe na korasi ya Brown zinazotokea katika korasi zote mbili. Hapa tunatoa taarifa zinazofanana na Jedwali 1, lakini sasa kwa Khoekhoe corpus kamili katika Jedwali 3 na Brown corpus kamili (baada ya kuondoa non-word tokens) katika Jedwali 4. Michoro inayofanana na ile ya Kielelezo 1 inaweza kupatikana katika Kielelezo 2 kwa aina zote za Khoekhoe na katika Kielelezo 3 kwa aina zote za Brown.

Jedwali la 3: Usambazaji wa maneno kwa kila aina katika korasi kamili ya Khoekhoe.

p10-01.png

Jedwali la 4: Usambazaji wa maneno kwa kila aina katika korasi kamili ya Brown. Aina za Press na Fiction zimeunganishwa katika kiwango hicho. Tokeni zote zisizo za maneno zimeondolewa.

p10-02.png

p11-01.png

Kielelezo cha 2: Muhtasari wa ulinganishi wa jozi kati ya aina katika korasi kamili ya Khoekhoe. Vigawanyo vya Jaccard (vinavyowakilishwa kwenye mihimili ya y) vinakokotolewa kwa maneno N ya juu ambapo N inaanzia 1 hadi 200 (inayowakilishwa kwenye mihimili ya x).

p12-01.png

Kielelezo cha 3: Muhtasari wa ulinganishi wa jozi kati ya aina katika korasi kamili ya Brown. Vigawanyo vya Jaccard (vinavyowakilishwa kwenye mihimili ya y) vinakokotolewa kwa maneno N ya juu ambapo N inaanzia 1 hadi 200 (inayowakilishwa kwenye mihimili ya x). Zaidi ya hayo, data ya maneno ya kusimamisha imetolewa.
