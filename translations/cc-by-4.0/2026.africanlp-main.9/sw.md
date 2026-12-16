> Machine translation (sw) of "Language Choice in Nigerian Social Media Hate Speech" by Nneoma C Udeze, Rob Voigt, https://aclanthology.org/2026.africanlp-main.9/, licensed Creative Commons Attribution 4.0 International (https://creativecommons.org/licenses/by/4.0/). Translation by Ernst van Gassen (Arktos AI Lab), made with open models (fix-deepseek-v4-pro, fix-qwen3.5-397b, glossary, madlad-7b, opus-mt, qwen3.6-27b); checked against the original by automated review, and sentences with errors were replaced by another open-model translation; not reviewed by a human; changes were made.

## Uchaguzi wa Lugha katika Mitandao ya Kijamii ya Nigeria

Nneoma C Udeze, Rob Voigt

**Taasisi**  
Nneoma C. Udeze  
Rob Voigt  
Northwestern University  
University of California, Davis  
  


## Muhtasari

Uchaguzi wa lugha katika jamii zenye lugha nyingi ni nadra kuwa wa hiari. Katika Nigeria, Kiingereza, Pidgin ya Nigeria (NP) na lugha za asili hutumiwa kwa mkakati katika mazungumzo ya mtandaoni, lakini hakuna kinachojulikana kuhusu jinsi zinavyofanya kazi katika mazingira ya uadui. Hapa tunaendesha uchambuzi wa kwanza wa kimfumo wa NP katika lugha ya chuki mtandaoni kwenye majukwaa mawili, Twitter na Instagram. Kwa kutumia mpango wa ufafanuzi ulioboreshwa kwa lugha, tunaweka lebo kila chapisho kwa darasa, kikundi kinacholengwa, aina ya lugha, na aina ya chuki. Matokeo yetu yanaonyesha kwamba NP inatumiwa kwa njia tofauti kabisa katika mazungumzo yenye kuudhi na chuki, hasa dhidi ya Hausa, wanawake, na makundi ya LGBTQ+, na kwamba matusi ndiyo mbinu kuu ya chuki. Tathmini ya kuvuka vikoa inaonyesha zaidi kwamba viainishaji vilivyofunzwa kwenye Twitter hutabiri kupita kiasi chuki kwenye Instagram, ikionyesha changamoto za uhamishaji wa vikoa. Matokeo haya yanasisitiza jukumu la NP kama rasilimali ya lugha kwa ajili ya uadui na umuhimu wake wa kijamii-lugha katika kukuza dhana potofu na hisia. Kwa NLP, kazi hii inaonyesha uhitaji wa nyenzo mahususi kwa NP, usikivu kwa mbinu za kitamathali, na ugeuzaji wa kikoa kwenye majukwaa. Kwa kuunganisha sosholojia ya lugha na muundo wa kompyuta, utafiti huu unachangia ushahidi mpya juu ya jinsi uchaguzi wa lugha unavyoathiri matamshi ya chuki mtandaoni katika muktadha wa lugha nyingi barani Afrika.

## 1 Utangulizi

Uchaguzi wa lugha katika mazingira ya lugha nyingi kama vile Nigeria mara chache huwa wa kubahatisha. Inaonyesha mwelekeo wa kijamii, msimamo wa kiitikadi, na nia ya kimkakati. Kati ya lugha zinazozungumzwa nchini Nigeria, Pidgin ya Nigeria (NP), pidgin / creole inayotokana na Kiingereza, ni lugha inayozungumzwa sana licha ya kukosa hadhi rasmi ya kisiasa ya serikali (Faraclas, 2021; Soneye, 2019). Ingawa NP imekuwa ikichunguzwa kwa muda mrefu kwa majukumu yake katika hali isiyo rasmi, mshikamano, na uelezaji wa utambulisho, hasa katika utamaduni wa kidijitali na vijana (Osoba, 2014; Agantiem na Alagbe, 2023; Usoro na Nsit, 2024; Nweke et al., 2024; Adegbija, 2004; Oluyinka Adebayo, 2023), jukumu lake katika mazungumzo yanayoongozwa na migogoro bado halijachunguzwa. Ni sehemu ya maisha ya kila siku na ina jukumu kama nguvu ya kuunganisha katika jamii ya kiutamaduni ya Nigeria, ikifanya kazi kama lugha ya barabara na lugha ya nyumbani, inayothaminiwa kwa ucheshi na hadithi. Maneno ya chuki huongeza tabaka la utata katika uchambuzi wake wa kijamii-lugha. Utafiti uliopo mara nyingi unalenga maudhui ya chuki au muktadha wa kisiasa, lakini unatoa umakini mdogo kwa aina maalum za lugha ambazo chuki inaelezewa kupitia. Katika mazingira ya kidigitali ya Nigeria yenye lugha nyingi, watumiaji wanaonekana kubadilishana kati ya Kiingereza, NP, na lugha za asili kwa njia ambazo zinaweza kutafsiriwa kama kutengeneza uadui, kuimarisha hisia, au kuhifadhi ujumbe wa kikundi. Takwimu zilizokusanywa hapo awali (Muhammad et al., 2025) zinaonyesha kwamba matamshi ya chuki kwa lugha mbalimbali ni ya kawaida na udhibiti wa matamshi ya chuki kwa kiwango kikubwa na yaliyokusudiwa bado ni mdogo kutokana na uhaba wa takwimu zenye ubora wa juu katika lugha za mitaa na kutengwa kwa jamii za mitaa kutokana na ukusanyaji wa takwimu, maelezo, na juhudi za udhibiti.

Kwa hiyo, utafiti huu unachunguza muktadha wa maneno ya chuki mtandaoni ili kuuliza kama chaguo la lugha lina umuhimu, hasa matumizi ya Pidgin ya Nigeria. Swali hili ni muhimu kwa sababu chaguo la lugha katika jamii yenye lugha nyingi kama Nigeria kamwe halina upande wowote; linaonyesha utambulisho wa kijamii, mahusiano ya nguvu, na mwelekeo wa kiitikadi. Kipidgin cha Nigeria, hasa, hufanya kazi kama lugha ya pili inayounganisha na kama alama ya ukweli, umoja, na utulivu. Matumizi yake katika hotuba ya chuki mtandaoni kwa hivyo yanatoa kioo cha jinsi wasemaji wanavyotumia rasilimali za lugha kuweka muktadho wa uadui, kueleza msimamo, na kuashiria uanachama wa kikundi.

Ingawa mifano ya kompyuta imeanza kujumuisha NP katika mifumo ya utambuzi wa chuki (Adegoke et al., 2024), mbinu hizi zinaweza kupuuza kazi za mazungumzo na kijamii-kiitikadi za NP katika kueleza sumu. Matokeo yake, jukumu la NP katika kutengeneza uadui, kuimarisha fikra potofu, na kuchora mipaka ya ndani ya kikundi bado haieleweki vizuri. Ili kushughulikia pengo hili, tunatoa maswali ya utafiti haya:

1. Je, lugha ya Pidgin ya Nigeria hutumiwa mara kwa mara zaidi katika maudhui yanayokera na ya chuki kuliko katika maudhui ya daraja lisiloegemea upande wowote ndani ya muktadha wa mitandao ya kijamii ya Nigeria yenye lugha nyingi?

2. Je, kuna makundi maalum ya kijamii ambayo mara nyingi hulengwa na Pidgin ya Nigeria katika mazungumzo ya mtandaoni?

3. Ni mifumo gani ya msamiati na ya maneno mengi inayohusishwa na aina mbalimbali za chuki (matusi, uondoaji utu, ushetani, uchochezi wa vurugu) na ni makundi gani mara nyingi hulengwa kwa aina maalum za chuki?

Ili kufikia hili, tunaangalia data mbili za mazungumzo ya mtandaoni: sampuli iliyochorwa upya kutoka kwa NaijaHate Twitter Corpus (Tonneau et al., 2024) na data mpya ya maoni ya Instagram yaliyochukuliwa kutoka Instablog9ja (kutoka Julai-Sep. 2024). Tunaunganisha uainishaji wa kompyuta na maelezo ya lugha ya mwongozo ili kutambua lugha zinazotumika, kutenga lugha zinazoonyesha sumu, na kuainisha aina za maneno ya chuki. Michango yetu ni kama ifuatavyo:

1. Uchambuzi wa majukwaa mbalimbali wa Pidgin ya Nigeria katika matamshi ya chuki mtandaoni: Tunatoa uchunguzi wa kwanza wa kimfumo wa NP kwenye Twitter na Instagram, tukichunguza jinsi uchaguzi wa lugha unavyotofautiana kulingana na daraja (neutral, offensive, hateful) na kundi lililolengwa.

2. Mfumo wa ufafanuzi ulioboreshwa kwa lugha kwa ajili ya hotuba za chuki: Tunaendeleza na kutekeleza mpango wa ufafanuzi ambao unakusanya sio tu lebo za tabaka na makundi yaliyolengwa, lakini pia aina za chuki (matusi, upunguzaji utu, ushetani, na uchochezi wa vurugu) na chaguo la lugha, ili kuwezesha utengenezaji wa mifano ya kiasi na uchambuzi wa ubora.

3. Maarifa ya kijarabati na kikokotozi kuhusu utambuzi wa chuki katika lugha nyingi: Kupitia uchambuzi wa makosa kati ya nyanja na uundaji wa mfumo wa urejeshaji, tunaonyesha jinsi NP inavyosimba uhasama kwa kiasi kikubwa, na tunaangazia athari zake kwa ajili ya kujenga mifumo ya utambuzi wa hotuba za chuki inayozingatia utamaduni.

Uchambuzi wa kimfumo wa jukumu la Kipidgin cha Nigeria katika kujenga uhasama kwenye majukwaa mbalimbali ni muhimu kwa sababu viainishaji vya hotuba ya chuki vilivyofunzwa kwenye jukwaa moja au kwenye data ya lugha ya wengi (k.mf. Kiingereza) vinaweza kushindwa wakati vinapotumika kwenye majukwaa mengine au kwenye aina za lugha za ndani. Makala hii inashughulikia pengo hili kwa kutoa uchambuzi wa NP katika lugha ya chuki, kwa kuchanganya muundo wa kompyuta na maelezo mazuri ya chaguo la lugha, aina ya chuki, na makundi yaliyolengwa. Kwa kufanya hivyo, tunachangia ushahidi mpya wa kimajaribio kwa sosholojia ya lugha na NLP, tukionyesha jinsi chaguo la lugha linavyofanya kazi kama utaratibu wa kimkakati katika uadui mtandaoni.

## 2 Mazingira ya Utafiti

Utafiti kuhusu uchaguzi wa lugha katika jamii za lugha nyingi unaonyesha kwamba wasemaji hubadilisha msimbo ili kueleza utambulisho, mshikamano, mamlaka, au hali isiyo rasmi (Ifukor, 2011; Oduma na Gomwalk, 1986; Igboanusi, 2008a). Ubadilishaji wa lugha katika majukwaa ya kidijitali na mazungumzo ya kibiashara mara nyingi hutumikia malengo ya kisanaa, yakionyesha matumizi ya kimkakati ya lugha ambayo yanafaa zaidi kwa hadhira inayolengwa (Ifukor, 2011; Dalamu, 2017; Doğruöz et al., 2021). Kiingereza mara nyingi huonyesha mamlaka, wakati Pidgin ya Nigeria huonyesha kutokuwa rasmi na mshikamano, hasa katika mawasiliano yasiyo rasmi (Oluyinka Adebayo, 2023; Balogun, 2013; Taiwo, 2010). Mara nyingi hupendelewa kwa sababu ya kutokuwa na upendeleo kwake na uelewa wake mpana katika mazingira mbalimbali ya umma yenye lugha nyingi kama vile masoko, magereza, au mikusanyiko baina ya makabila. Katika mitandao ya kijamii, NP huonekana mara nyingi kwa ajili ya maoni yenye nguvu, alama za utambulisho, na athari za balagha (Taiwo, 2010; Oluyinka Adebayo, 2023).

licha ya mwili huu wa utafiti tajiri, kidogo kinajulikana kuhusu jinsi NP inavyofanya kazi katika mazungumzo ya adui. Utafiti mwingi wa kijamii unalenga matumizi ya NP katika mazingira chanya au yasiyo na upande wowote (Akande na Salami, 2010; Osoba, 2014; Balogun, 2013), wakati utafiti wa kompyuta hivi karibuni umeanza kujumuisha NP katika utambuzi wa lugha ya chuki (Adegoke et al., 2024). Hotuba ya chuki inaweka tabaka la ziada la ugumu kwenye utafiti wa uchaguzi wa lugha. Wakati sehemu kubwa ya maandiko yaliyopo yanalenga maudhui ya semantiki au msukumo wa kiitikadi wa ujumbe wa chuki (AYENI, 2018, 2024; Adepoju na Kalu, 2022; Ononye na Nwachukwu, 2019), umakini mdogo umetolewa kwa mikakati ya lugha (kama vile chaguo la lugha na aina za chuki) ambazo maudhui hayo yamewekwa na kupelekwa.

Ugunduzi na sifa za lugha ya chuki zimechunguzwa kwa kina katika mazingira yenye rasilimali nyingi (Zannettou et al., 2020; ElSherief et al., 2018; Warner na Hirschberg, 2012) na, kwa ongezeko, katika mazingira yenye lugha nyingi na rasilimali chache kwa kutumia seti maalum za data na mifano (Vargas et al., 2022; Geleta et al., 2023; Muhammad et al., 2025; Ayele et al., 2023). Kwa ajili ya utafiti huu, tunachukua ufafanuzi wa maneno ya chuki uliopendekezwa na Umoja wa Mataifa na kutumika na Tonneau et al. (2024), kama "aina yoyote ya mawasiliano katika hotuba, maandishi au tabia, ambayo hushambulia au hutumia lugha ya kudhalilisha au ubaguzi kwa kutaja mtu au kikundi kwa misingi ya nani wao ni, kwa maneno mengine, kulingana na dini yao, kabila, utaifa, rangi, asili, jinsia au kigezo kingine cha utambulisho" (Umoja wa Mataifa, 2019). Hotuba za chuki kama ilivyotajwa na Waseem et al. (2017) zinaweza kuonekana katika umbo la wazi na lisilo wazi (Talat et al., 2017). Maelezo ya wazi ya chuki kwa kawaida hujumuisha lugha ya kukera, matusi, au vitisho, na kuifanya iwe rahisi kutambulika kupitia mbinu za utambuzi wa kiotomatiki (Talat et al., 2017). Maneno ya chuki yasiyo ya moja kwa moja, kwa upande mwingine, mara nyingi hutolewa kwa njia ya dhihaka, kejeli, au lugha iliyofichwa, na inahitaji ufahamu mkubwa wa muktadha kutambua, ikileta changamoto kubwa kwa wafafanuzi wa kibinadamu na mifano ya ujifunzaji wa mashine. Papcunová et al. (2023) wanachangia zaidi katika utekelezaji wa matamshi ya chuki kwa kupendekeza seti iliyopangwa ya viashiria (Papcunová et al., 2023). Haya ni pamoja na matamshi yanayokuza vurugu, kukataa haki za binadamu, kuchochea mtazamo hasi, kutumia mashambulizi ya ad hominem, au kubadilisha ukweli wa kihistoria. Viashiria hivyo hutoa muundo unaoweza kupimika kwa ajili ya ufafanuzi na ugunduzi.

Ndani ya kazi iliyolenga Nigeria, mikusanyiko kadhaa ya data na mifumo ya kompyuta imeibuka (Ilevbare et al., 2024; Adegoke et al., 2024; Aliyu et al., 2022; Tonneau et al., 2024; Asogwa et al., 2022; Nkemdilim na Somtochukwu, 2024), lakini wengi hutoa kipaumbele kwa tathmini ya mfano na utendaji badala ya uchambuzi wa lugha ya matamshi ya chuki. Tafiti za hivi karibuni zinaonyesha kuwa maudhui ya matusi mara nyingi yanaenea zaidi katika Kiyoruba, Pijini ya Nigeria, na ujumbe wa mchanganyiko wa msimbo kuliko katika Kiingereza Sanifu katika miktadha ya kisiasa (Ilevbare et al., 2024). Hata hivyo, utafiti huu mara nyingi huwa unapuuza mwingiliano wa kina kati ya umbo la lugha, aina ya chuki, na aina ya lugha. Kwa hiyo, kazi yetu inaunganisha sosholojia ya lugha na NLP kwa kupima moja kwa moja kuenea kwa NP katika muktadha wa chuki, kuchunguza matamshi ya chuki katika ngazi ya maneno na misemo, na kuainisha malengo yao maalum ya kikundi, na kutoa michango iliyotajwa hapo juu.

## 3 Ukusanyaji na Uchambuzi wa Data

## 3.1 Seti za Data

Utafiti huu unategemea data mbili za mitandao ya kijamii: Twitter na Instagram. Seti ya data msingi ni Korasi ya Twitter ya NaijaHate (Tonneau et al., 2024), mkusanyiko uliochaguliwa kwa uangalifu wa takriban twiti 36,000 zilizokusanywa kati ya Julai 2021 na Julai 2023, zilizofafanuliwa kwa daraja la twiti (lisiloegemea upande wowote, la kukera, la chuki) na makundi yanayolengwa. Kutoka kwenye korasi ya NaijaHate Twitter, tulichukua sampuli iliyopangwa kwa matabaka ya tweeti 6,000 (2,000 kwa kila darasa) ili kusaidia uchambuzi wa kulinganisha uliosawazishwa. Ili kulinganisha tabia kati ya vikoa, tulichukua Instablog9ja, akaunti ya Instagram ya Nigeria yenye trafiki kubwa, kwa kutumia Instaloader (Instaloader Developers, 2024) na tukakusanya maoni 35,000 ya umma kati ya Julai na Septemba 2024. Kiainishaji cha NaijaXLM-T, mfano uliopo wa XLM-R uliofunzwa mapema na kurekebishwa kwenye korasi ya Twitter ya NaijaHate, awali kiliainisha maoni ya Instagram yaliyopakuliwa. Kutoka kwenye seti ya uainishaji, tulichagua sampuli iliyosawazishwa ya maoni 1,500 (500 kwa kila daraja) kwa ajili ya uchambuzi na ufafanuzi upya wa kibinadamu. Tulitumia kipima kilichofunzwa kwa NaijaHate kutengeneza lebo za lugha na lebo ya daraja ya awali kwa Instagram. Uchanganuzi mwingine wote ulioripotiwa hapa unategemea utaratibu wa mikono ili kuhakikisha upatano wa vibandiko kwenye majukwaa.

## 3.2 Mpangilio wa uainishaji

Ili kunasa tofauti ndogo za lugha na itikadi, tulitumia muundo wa ufafanuzi uliopanuliwa kulingana na Bahador (2020) (Bahador, 2020) (kielelezo 1). Badala ya utofautishaji wa namna mbili, tunaweka maelezo ya darasa (lisiloegemea upande wowote, la kukera, la chuki), aina ya lugha (Kiingereza, Pijini ya Nigeria, Kiyoruba, Kiigbo, Kihausa), makundi yanayolengwa (Wanawake, Waigbo, Wahausa, Wayoruba, Wakristo, Waislamu, LGBTQ+, Wakazi wa Kaskazini, Wakazi wa Kusini, Wafulani, Wachunga Ng'ombe, Wengine), na aina ya chuki. Aina za chuki zinajumuisha:

Matukano: Sifa hasi za kikundi (k.m. 'wapumbavu', 'wavivu').

Kutoa utu: Kulinganisha kundi na viumbe visivyo na utu (k.m. 'panya', 'nguruwe').

p04-01.png

Kielelezo 1: Mfumo wa Ufafanuzi wa Kihierarkia kwa Madarasa, Lugha, Aina za Chuki, na Vikundi Lengwa

Kudhalilisha: Kuonyesha kundi kama tishio la kuwepo (k.mf. 'mazimwi', 'magonjwa').

Uchochezi wa vurugu: Wito wa kusababisha madhara kwa kikundi.

Makundi yote mawili ya lengo na maelezo ya aina ya chuki ni ya lebo nyingi; maoni moja yanaweza kulenga makundi mengi na kutumia mikakati mingi ya chuki.

## 3.3 Waandishi wa Maelezo

Maelezo hayo yalifanywa na mwandishi mwenye kuongoza na mwanafunzi aliyehitimu katika lugha. Sampuli ya NaijaHate ilifafanuliwa upya kwa ajili ya aina ya lebo ya chapisho, kundi lililolengwa, lugha iliyotumika, na aina ya chuki. Sampuli inayopishana ya 20% (twiti 1,200) ilitumika kukokotoa makubaliano baina ya waainishaji kwa darasa la usemi pekee. Upatanifu ulikuwa wa juu (Cohen's Kappa = 0.88), na tofauti nyingi zilitokea kati ya darasa la kukera na darasa la chuki, ikionyesha utata wao wa asili.

## 4 Utendaji wa NaijaHate Cross-Domain

Tumepima mfumo wa NaijaHate uliofundishwa na Twitter kwenye dataset ya Instagram iliyoandikwa upya kwa mikono ili kupima uwezo wake wa kubadilika. Hii ilionyesha usambazaji usio sawa wa darasa katika sampuli ya Instagram, ikisisitiza tofauti kati ya utabiri wa mfano na alama za binadamu. Modeli ilifikia usahihi wa jumla wa asilimia 63.3 ilipotathminiwa dhidi ya ufafanuzi wa binadamu (N = 1,396). Kielelezo 2 kinaonyesha matrix ya mkanganyiko inayolinganisha utabiri wa mfano na lebo za binadamu.

Tunaona upendeleo ulio wazi kuelekea uainishaji wa chuki, na modeli inaonyesha kumbuko tambuzi la juu sana kwa darasa la chuki (94.1%) kwa gharama ya ushabaha wa chini sana (38.0%). Ubaguzi huu ni tatizo kwa mifumo ya usimamizi wa kiotomatiki kwa sababu ina hatari ya kupandisha viwango vya matokeo chanya ya uongo, ambayo inaweza kusababisha upigaji marufuku usio halali wa maudhui yasiyo ya upande wowote au ya kukera. Kwa kulinganisha, mfano unaonyesha tabia ya kihafidhina zaidi kwa maudhui yasiyo na upande wowote, kufikia ushabaha wa juu (84.6%) lakini kumbuko tambuzi ya wastani (63.2%), ikionyesha kwamba inatambua maudhui yasiyo na upande wowote kwa usahihi inapotabiriwa, lakini inakosa sehemu kubwa ya matukio yasiyo na upande wowote.

p04-02.png

Picha 2: Matrix ya kuchanganyikiwa ikipima utendaji wa mfano wa NaijaHate dhidi ya maelezo ya binadamu

Kwanza tulidhani kwamba utendaji mbaya wa mfano wa NaijaHate kwenye data ya Instagram unaweza kuhusishwa na kuenea kwa lugha ya Pidgin ya Nigeria, lugha ambayo haionekani kwa kiasi kikubwa kwenye mafunzo ya Twitter lakini inawakilisha sehemu kubwa ya mazungumzo ya Instagram.

Hata hivyo, kinyume na matarajio haya, uainishaji katika maoni ya Pidgin ya Nigeria ulionyesha utendaji bora wa uainishaji katika vipimo vyote. Maoni yaliyokuwa na NP pekee yalifikia alama ya juu zaidi ya F1 ya darasa la chuki (0.67), yakizidi kwa kiasi kikubwa yaliyoandikwa kwa Kiingereza pekee (F1 = 0.57) ingawa Kiingereza ndicho lugha kuu ya mafunzo. Mchanganyiko wa lugha wa Kiingereza-NP ulitoa alama ya F1 ya 0.61.

Matokeo yetu yanaonyesha tofauti za msingi kati ya majukwaa katika kuonyesha maneno ya chuki badala ya changamoto za uainishaji wa lugha maalum. Utendaji duni wa mfano kwenye maudhui ya Kiingereza unapendekeza kwamba Kiingereza cha Twitter na Kiingereza cha Instagram vinaweza kuwakilisha maeneo tofauti ya mawasiliano yenye mikakati tofauti ya kihisoria ya kuonyesha sumu. Utendaji bora wa maudhui ya NP unamaanisha kwamba Pidgin ya Nigeria hutumia mikakati ya moja kwa moja zaidi ya maneno ambayo yanalingana vizuri na mifumo ya kujifunza ya mfano, wakati mjadala wa Kiingereza kwenye Instagram unaweza kutumia mikakati ya lugha ya kisasa zaidi ambayo hutofautiana na mifumo ya mafunzo ya Twitter. Hii inafichua hitaji la urekebishaji unaozingatia kikoa au mikakati ya kuzuia ujumlishaji kupita kiasi wenye madhara.

## 5 Uchambuzi na majadiliano ya chaguo la lugha katika hotuba ya chuki

Uchambuzi wa matumizi ya lugha ndani ya seti za data za Instagram na Twitter ulionyesha usambazaji tofauti katika madaraja matatu (neutral, offensive, na hateful). Kiingereza na Pidgin ya Nigeria hutawala maudhui yasiyo na upande wowote na yenye madhara; lugha za asili (Yoruba, Igbo na Hausa) hutokea mara chache. Picha 3 na 4 zinaonyesha usambazaji wa lugha kwa daraja la maoni na tweet katika data za Instagram na Twitter.

Miongoni mwa lugha za asili, Wayoruba huonekana mara nyingi zaidi, na maneno mengi yenye kuathiri watu katika NP huazimwa kutoka Kiyoruba. Wakati maneno hayo ya mkopo yanapotokea ndani ya muundo wa kisarufi wa Pidgin, yanajulikana kama Pidgin ya Nigeria; wakati yanapojitokeza peke yake, yanaelezwa kama Yoruba, kuonyesha mipaka ya mtiririko na changamoto za kuelezea. Mwingiliano huu unaleta utata wa ufafanuzi ambao una athari za moja kwa moja kwa uundaji wa kazi zinazofuata. Katika uainishaji unaosimamiwa, matumizi ya mchanganyiko kama huo kwa ufanisi huanzisha kelele ya lebo, kama vitu vya maneno vinavyohusiana na Yoruba vinaweza kuonekana katika visa vilivyoandikwa kama Pidgin ya Nigeria na kinyume chake. Kwa matokeo hayo, mifano inayotegemea vipengele vya neno vya uso au dhana za utambuzi wa lugha inaweza kuchanganya uanachama wa lugha na nguvu ya hisia, ikiongeza au kuficha athari maalum za lugha. Changamoto hizi zinaashiria kuwa mifano ya kikokotozi inayotumika kwenye mitandao ya kijamii ya Nigeria inapaswa kwenda zaidi ya kategoria za lugha zilizo tofauti kabisa na badala yake kukubali uwakilishi wa lugha mchanganyiko, kwa mfano, kupitia uigaji wa sehemu za maneno, upachikaji wa kimuktadha, au uwekaji wa lebo nyingi za lugha. Kutambua waziwazi na kutengeneza mifano ya kuingiliana kwa lugha ni muhimu kwa ufanisi wa utabiri na ufafanuzi wa matokeo ya sosholojia ya lugha.

Kutokana na takwimu hizo, tumepanga uchambuzi wetu kwa kuzunguka maswali matatu makuu ya utafiti ambayo yanalenga kutatua pengo muhimu katika tafiti zilizopo kuhusu kauli za chuki nchini Nigeria. Matokeo ya uchambuzi huu yanatoa ufahamu wa namna NP inavyofanya kazi ndani ya lugha ya chuki mtandaoni na inachangia ufahamu mpya katika msukumo wa kijamii-lugha wa mazungumzo ya kidigitali nchini Nigeria.

p05-01.png

Kielelezo 3: Usambazaji wa Lugha kwa Daraja la Maoni katika Data ya Instagram

p05-02.png

Kielelezo 4: Usambazaji wa Lugha kwa Daraja la Maoni katika Data ya Twitter

## 5.1 RQ1: Je, lugha ya Pidgin ya Nigeria hutumiwa zaidi katika maoni ya kukera na chuki kuliko katika maudhui yasiyo na upande wowote?

Katika takwimu 5 & 6, tunaona kwamba Pidgin ya Nigeria (inayotumika peke yake na iliyochanganywa) hutumiwa zaidi katika data ya Instagram kuliko katika data ya Twitter. Miundo miwili ya urejeshi ilikadiriwa kwenye 1) seti kamili ya data ili kubainisha uhusiano wa NP na maoni sumu na twiti, na 2) sehemu ndogo ya seti kamili ya data ili kujaribu ikiwa athari ilisababishwa hasa na matumizi ya lugha moja tu (NP) au lugha iliyochanganywa (NP iliyochanganywa na lugha nyingine).

Ili kujibu RQ1, modeli ya urejeleaji ilisawazishwa kwa kutumia mfumo wa modeli ya mstari wa jumla (GLM) katika R ili kutabiri uwezekano kwamba maoni yameandikwa katika Pidgin ya Nigeria kama kazi ya darasa, ikidhibiti kwa jukwaa na hadhi ya mchanganyiko wa msimbo. Ilikadiriwa kwamba kulikuwa na mifano miwili: 1) kwenye seti ya data kamili ili kutathmini uhusiano wa lugha-na-darasa; 2) kwenye sehemu inayochunguza NP ya lugha moja dhidi ya NP katika mazingira ya mchanganyiko wa lugha.

Uchunguzi wa takwimu ulibaini athari kubwa kwa darasa la kukera ikilinganishwa na lisiloegemea upande wowote (p < 0.005) katika Instagram na Twitter, ikionyesha maudhui ya kukera yana uwezekano zaidi wa kuandikwa katika NP kuliko maudhui yasiyoegemea upande wowote. Kwa darasa la chuki, athari zilikuwa ndogo kwenye Instagram (b = -0.234, p = 0.059) na hazikuwa na umuhimu kwenye Twitter (b = -2.234, p = 0.083), zikionyesha mwelekeo lakini nguvu iliyopungua kutokana na matukio machache ya chuki na athari zinazowezekana za udhibiti kabla ya kukusanya data. Mifumo hii inapaswa kutafsiriwa kwa kuzingatia ukosefu wa usawa wa tabaka, kama maudhui ya chuki yaliunda sehemu ndogo sana ya seti ya data ikilinganishwa na maoni ya uchochezi na yasiyo na upande wowote. Upungufu huu hupunguza nguvu ya takwimu kwa kupandisha makosa ya kawaida kwa makadirio maalum ya darasa, na kuifanya iwe vigumu zaidi kutambua athari muhimu za takwimu hata wakati mwelekeo wa msingi upo. Kwa sababu hiyo, vigawo vinavyohusishwa na darasa la chuki kimsingi havina uthabiti na ni nyeti zaidi kwa utofauti wa sampuli. Kwa maudhui yaliyoonyeshwa kwa NP pekee ikilinganishwa na mchanganyiko wa lugha na Kiingereza au lugha nyingine, hakuna daraja la uhasiri wala la uadui lililonyesha athari muhimu zinazosababisha uhusiano wa NP katika daraja hizi kwa Instagram na Twitter (p > 0.05). Hilo ladokeza kwamba uhusiano kati ya usemi wa NP na usemi wenye kudhuru huenda usiongozwe na kisehemu kimoja cha matumizi ya NP pekee. Badala yake, athari inaonekana kutoka kwa ushawishi uliopo pamoja wa maoni ya NP ya lugha moja na maoni yaliyochanganya lugha.

p06-01.png

Kielelezo 5: Usambazaji wa Matumizi ya Pidgin ya Nigeria katika Maoni ya Upande Wowote, ya Kukera, na ya Kuchukiza katika Takwimu za Instagram

p06-02.png

Kielelezo 7: Usambazaji wa lugha ya Pidgin ya Nigeria katika hotuba za chuki kulingana na kundi lililolengwa katika takwimu za Instagram

p06-03.png

Picha 6: Usambazaji wa matumizi ya lugha ya Pidgin ya Nigeria katika maoni yasiyo na msimamo, ya uchochezi na ya chuki katika takwimu za Twitter

Kutokana na mtazamo wa kijamii-lugha, hii ni sambamba na kazi ya awali inayoonyesha kwamba NP hufanya kazi kama kanuni isiyo rasmi na ya hisia inayotumiwa kueleza ucheshi, ukosoaji, na umoja (Oluyinka Adebayo, 2023). Hata hivyo, katika mazingira yenye uadui, sifa hizi hizi za kipragmatiki hufanya NP kuwa chombo cha asili cha matusi na dhihaka. Ukweli kwamba NP ina uwezo zaidi wa kutabiri mazungumzo ya kukera kuliko yale yasiyoegemea upande wowote unaangazia matumizi yake ya kimkakati katika mwingiliano wenye hisia kali. Mwelekeo ulioonekana katika daraja la chuki unahitaji uchunguzi zaidi na seti ya data iliyosawazika zaidi, kwani inaweza kuonyesha kama NP pia inafanya kazi kimfumo kama lugha ya hotuba ya chuki, zaidi ya usemi wa ofensi.

## 5.2 RQ2: Ni makundi gani yanalengwa zaidi na Pidgin ya Nigeria?

Picha 7 na 8 zinaonyesha uwiano wa maoni ya chuki na tweets (ambayo ni asilimia ya maoni na tweets katika NP ikilinganishwa na lugha nyingine zinazoonekana katika seti ya data) iliyotolewa katika Pidgin ya Nigeria katika makundi yaliyolengwa, iliyoandaliwa kwa vikundi vya mada (utambulisho, mkoa, dini, na kabila).

NP hutumiwa kupita kiasi wakati wa kulenga makundi fulani, hasa Hausa, wanawake, na watu wa LGBTQ + kwenye Instagram. Kwa upande mwingine, wasio Wanigeria ('wengine') walipata chuki ndogo iliyoonyeshwa katika NP. Hii inapendekeza kwamba NP inakusanywa kimkakati katika uhasama mtandaoni ambapo mzungumzaji anatafuta mwangwi ndani ya hadhira ya kikundi cha ndani. Kwenye Twitter, uwiano wa jumla ni mdogo kwa makundi yote. Ng'ambo ya majukwaa hayo mawili, makundi ya Hausa na LGBTQ+ ndiyo shabaha kuu ya NP. Kwa hivyo, matumizi ya uteuzi wa NP huonyesha kwamba chaguo la lugha katika hotuba ya chuki ni nyeti kwa hadhira.

p07-01.png

Kielelezo 8: Usambazaji wa lugha ya Pidgin ya Nigeria katika hotuba za chuki kulingana na kundi lililolengwa katika takwimu za Twitter

Kisa cha Hausa ni chenye kutokeza hasa. Kama kundi linalolengwa mara nyingi zaidi kwenye majukwaa yote mawili ya mitandao ya kijamii katika NP, umaarufu wao unapendekeza kwamba lugha hiyo inatumiwa kistratijia kuhusiana na kundi la Hausa, na huenda ikaimarisha ubaguzi wao. Vilevile, matumizi ya mara kwa mara ya NP katika chuki iliyoelekezwa kwa wanawake na makundi ya LGBTQ + inaonyesha nguvu yake ya kuathirika katika kupanua kejeli na uadui ndani ya watazamaji wa kundi hili. Kipidgini cha Nigeria kilitumika mara chache zaidi katika maoni makali yanayoelekezwa kwa watu wasio wa Nigeria. Badala yake, Kiingereza kilikuwa kiongozi katika hali hizi. Hii inaonyesha kuwa NP inahifadhiwa hasa kwa ajili ya ulengaji wa ndani ya nchi, ambapo inafikia mwingiliano mkubwa wa hisia ndani ya jamii ya lugha ya ndani. Hii inathibitisha daa la Osoba (2015: 138) kwamba NP inaweza kutazamwa kama lugha isiyo rasmi yenye utajiri mkubwa ambapo "maono na mawazo yenye ujasiri, ukali, msingi, na asili zaidi ya kutokujali pamoja na mwelekeo wa kiwango cha chini sana cha hisia zinazohusisha uhusiano wa kibinadamu zinaweza kuonekana kuwa na umuhimu zaidi" kuliko lugha yoyote iliyorekodiwa katika seti ya data. Kwa hivyo, matumizi ya uteuzi wa NP huonyesha kwamba chaguo la lugha katika hotuba ya chuki ni nyeti kwa hadhira. Wazungumzaji wanaonekana kuchagua NP wanapozungumza na Wanaigeria wenzao, wakiongeza uhasama kupitia lugha inayobeba maana kubwa ya pamoja ya kitamaduni, huku wakigeukia Kiingereza wanapozungumza na watu wa nje. Matokeo haya yanaonyesha kwamba utambuzi wa chuki hauwezi kutegemea tu misamiati ya jumla ya NP. Mifano inapaswa kuzingatia matumizi maalum ya lengo. Mafunzo ya kutambua upendeleo na mipango ya kuandika maelezo yanayozingatia makundi yanahitajika ili kupunguza uainishaji mbaya na ugunduzi wa chini wa madhara.

## 5.3 Swali la 3: Ni mbinu gani za lugha zinazojitokeza katika hotuba za chuki za NP?

Matusi ndiyo mbinu kuu ya chuki inayovuka majukwaa na lugha mbalimbali. Uchambuzi wa mara kwa mara wa darasa la chuki ulionyesha kuwa maneno ya Pidgin ya Nigeria (NP) kama vile "mumu" (mjinga) na "ashawo" (kahaba) yalikuwa kati ya maneno 20 yanayotumiwa mara kwa mara. Vipengele hivi, vilivyorekodiwa katika rasilimali za mtandao kama vile Naija Lingo, vinaonyesha jinsi NP inavyofanya kazi kama rasilimali ya istilahi kwa maneno yenye mzigo wa kihisia. Ukubwa wao unadhihirisha jukumu la NP kama chombo muhimu ambacho kwa njia yake uadui na kudharauliwa kwa lugha huandikwa katika nafasi za kidijitali za Nigeria. Kwa kulinganisha, uchambuzi wa wingi wa maneno ya chuki katika data ya Twitter ulionyesha kuwa maneno ya Kiingereza kama vile "kijinga" na "bila manufaa" yalikuwa kati ya maneno 35 yanayotumiwa mara nyingi zaidi. Mtindo huu haushangazi, ikizingatiwa kuwa 8% tu ya dataset ya Twitter imeandikwa katika Pidgin ya Nigeria. Katika makundi yote mawili ya takwimu, wanawake waliibuka kama kundi linalolengwa mara nyingi zaidi na matusi.

Utegemezi wa NP kwa matusi lazima ueleweke ndani ya mazingira ya lugha nyingi ya Nigeria. Kama kreoli inayotegemea Kiingereza na kuundwa na lugha za asili, NP inachanganya uelewa wa pana na rejista isiyo rasmi na ya kihisia (Obi, 2014; Osoba et al., 2015). Utafiti wa awali unaonyesha kwamba wasemaji mara nyingi huchagua NP kuonyesha ucheshi, umoja, au ukosoaji (Affia, 2025; Oluyinka Adebayo, 2023). Hata hivyo, katika mazingira ya uadui, uwezo huu huo wa kubadilikabadilika unaruhusu NP kutumika kimkakati ili kuongeza matusi na kejeli, hasa dhidi ya makundi yaliyotengwa. Mitazamo isiyofaa kuelekea NP, ikiiona kuwa lugha ya hali ya chini na inayoshirikishwa na elimu ya chini, usemi mchafu, na ukosefu wa sifa (Osoba et al., 2018; Akande na Salami, 2010; Igboanisi, 2008b; Mann, 1996; Nwoda, 2023) inaimarisha zaidi daraka lake la kilugha la kuweka shabaha za hali ya chini ya kijamii.

Mbali na matusi, lugha isiyo ya kibinadamu ilionekana hasa dhidi ya kundi la Waislamu kwenye Instagram na wanawake kwenye Twitter. Mendelsohn & Budak (2025) wanaangazia jinsi tamathali za semi kama vile majanga ya asili (k.m. ‘mafuriko ya wahamiaji' au ‘uvamizi') zinavyofanya kazi katika kiwango cha mjadala ili kuimarisha itikadi za kutengwa na kuhalalisha sera za uadui dhidi ya wahamiaji. Katika muktadha wa Nigeria, ingawa metafora maalum hutofautiana, mantiki ya kutokuwa binadamu inabaki kuwa thabiti. Mifumo hii si ya maneno tu; ina athari za kimwili, kama vile mazungumzo yasiyo ya kibinadamu hupunguza viwango vya vurugu na hufanya madhara ya kijamii au ya kimwili kuwa halali (Haslam, 2006; Haslam na Stratemeyer, 2016). Kwa kuonyesha kwamba mazungumzo ya mtandaoni ya Wanigeria yanatumia uondoshaji utu kwa njia kama zile ambazo mazungumzo ya uhamiaji ya magharibi yanatumia tamathali za semi, tunatoa uthibitisho zaidi kwamba tamathali ya semi ni utaratibu ambao kwa njia yake uhasama hujengwa kilugha. Pia inasisitiza haja ya dharura ya mifano ya utambuzi wa lugha ya chuki ili kuhesabu lugha ya mfano na ya mfano, ambayo inaweza kuhifadhi uadui kwa undani zaidi kuliko matusi ya moja kwa moja lakini inaweza kuwa na nguvu sawa katika kuhalalisha vurugu.

Lugha ya kukashifu ilitumika dhidi ya makundi kadhaa, huku wanawake wakiwa ndio walengwa wa mara kwa mara kwenye Instagram, ikionyesha mazungumzo ya jumla yanayowaonyesha wanawake kama chanzo cha kuporomoka kwa jamii. Hata hivyo, ilitumika zaidi kulenga kundi la Fulani kwenye Twitter. Kwa mfano, uchochezi wa vurugu ulilenga dhidi ya wanawake pekee kwenye Instagram, ambapo mifano ya wazi ilihimiza madhara, mashambulizi, na hata kifo. Mitindo hii inaonyesha kwamba wanawake wana nafasi ya pekee katika mjadala wa chuki mtandaoni nchini Nigeria, ambao unalenga si tu kwa dharau bali pia kwa wito wa wazi wa vurugu. Katika Twitter, ilitumika katika malengo yote lakini kwa viwango vidogo sana.

## 6 Mjadala

Kwa pamoja, matokeo yetu yanaonyesha kuwa NP ina jukumu la kimfumo la kibalagha katika mazungumzo ya mtandaoni yenye uadui. NP hufanya kazi kama rasilimali ya kuelezea maana ya hisia katika njia ambazo Kiingereza mara nyingi hafanyi. Usambazaji wake wa kimkakati unaonyesha mifano pana ya kijamii-lugha ya chaguo la lugha katika jamii zenye lugha nyingi, ambapo kanuni zina maana za kiitikadi na za hisia (Igboanusi, 2008a; Ifukor, 2011). NP, mara nyingi hupuuzwa kama "hadhi ya chini," hutumiwa kuimarisha ngazi za kijamii na kuimarisha uadui dhidi ya makundi hatarishi. Jambo hili linaonekana wazi katika dataset, ambapo NP hutumiwa kwa maneno ya chuki yakilenga vikundi hususa. Kwa NLP, matokeo haya yanasisitiza umuhimu wa kujumuisha ufahamu wa kijamii-lugha katika mifano ya kompyuta. Hii ni kwa sababu matamshi ya chuki katika vyombo vya habari vya kijamii vya Nigeria yameundwa kwa kina na mazoea ya lugha za mitaa na maana za kijamii na kitamaduni ambazo mifano ya sasa ya NLP haiwezi kukamata. Utabiri wa juu wa NaijaHate unafunua matokeo ya vitendo: mifano iliyofundishwa kwenye data maalum ya jukwaa (Twitter) inaweza kugawanya vibaya maudhui katika mazingira mengine (Instagram), hasa ambapo matumizi ya lugha na kanuni za mazungumzo hutofautiana. Hii ina maana kwa ajili ya mifumo ya usimamizi na kwa ajili ya kuratibu dataset: mabadiliko ya uwanja na jukwaa-aware annotations ni muhimu. Kwa kimahesabu, matumizi ya NP (na mwingiliano wa NP na utohozi wa Kiyoruba) yanapendekeza kuwa usanifu wa modeli unahitaji kuwa makini kwa vipashio msingi vya mchanganyiko-msimbo, ushughulikiaji wa utohozi, na mbinu za tamathali za usemi. Upachikaji wa lugha nyingi, moduli za utambuzi wa sitiari, na vipimo vya ufahamu wa upendeleo vinaweza kusaidia, kama ilivyo kwa mazoea ya ufafanuzi ya mwanadamu uzioni ambayo hujumuisha utaalamu wa lugha za mitaa.

## 7 Hitimisho

Makala hii ilitoa uchambuzi wa kwanza wa kimfumo wa Pidgin ya Nigeria katika matamshi ya chuki mtandaoni kupitia Twitter na Instagram. Kwa kuunganisha ufafanuzi wa mwongozo na uchambuzi wa makosa wa kiainishaji kilichofunzwa kwenye korasi ya Twitter ya NaijaHate, tunaonyesha kwamba NP hutumiwa kwa kiasi kikubwa katika mazingira ya kukera na ni chombo muhimu kwa matusi na mikakati mingine ya mfano ya chuki, hasa inayolenga Wahausa, wanawake na makundi ya LGBTQ+. Matokeo yetu yanapendekeza kwamba NP si tu kanuni isiyo rasmi, lakini rasilimali ya lugha iliyotumiwa kimkakati kuimarisha ubaguzi na kuimarisha uadui. Uhusiano wa kijamii wa NP na heshima ndogo unafanya iwe na nguvu hasa katika kuweka makundi kama ya chini, wakati uelewa wake wa pana unahakikisha mwingiliano wa hisia katika mazingira ya mtandaoni yenye makabila mengi. Tathmini ya vikoa mtambuka pia inafichua kwamba viainishaji vilivyozoezwa kwenye Twitter vinatabiri chuki kupita kiasi kwenye Instagram, jambo linalosisitiza haja ya urekebishaji wa kikoa.

Kwa NLP, matokeo haya yanasisitiza athari tatu muhimu. Kwanza, utambuzi wa chuki katika muktadha wa Nigeria na mwingine wa lugha nyingi unahitaji rasilimali maalum za NP, ikiwa ni pamoja na misamiati, upachikaji, na korasi zenye ufafanuzi. Pili, mifano inapaswa kuwa nyeti kwa mikakati ya kisanaa na ya kimetafora, ambayo huonyesha uadui kwa njia nyepesi zaidi kuliko matusi ya moja kwa moja. Tatu, mabadiliko ya uwanja katika majukwaa ni muhimu, kama matumizi ya lugha inatofautiana kwa kiasi kikubwa kati ya Twitter na Instagram. Kwa kuangazia mitazamo ya kijamii-linguistiki na ya kompyuta, kazi hii inaziba pengo muhimu na kutoa msingi wa kujenga mifumo bora zaidi ya kutambua uhasama yenye maarifa ya utamaduni.

## 8 Kazi za Baadaye

Utafiti wa siku zijazo unapaswa kuongeza ukubwa na usawa wa seti za data zilizo na ufafanuzi, hasa kwa darasa la chuki, ili kuboresha nguvu ya takwimu na uthabiti wa kiainishaji. Pia wanapaswa kuongeza uchanganuzi wa demografia ili kuelezea chaguo la lugha. Upanuzi wa uchambuzi zaidi ya Instagram na Twitter kwa majukwaa kama vile TikTok au WhatsApp ingeweza kupima uhamishaji wa mifano katika mazingira tofauti zaidi ya kidijitali. Kujumuisha upachikaji wa lugha nyingi, moduli za utambuzi wa tamathali za semi, na vipimo vya tathmini vinavyozingatia upendeleo itakuwa muhimu kwa kunasa njia fiche, zinazotegemea muktadha ambazo uhasama hurekodiwa. Hatimaye, ushirikiano na wataalamu wa lugha, wanasosholojia, na jamii za mitaa unaweza kusaidia kuhakikisha kuwa mbinu za kompyuta zinabaki kuwa nyeti kwa utamaduni na siasa za chaguo la lugha nchini Nigeria na jamii zingine zenye lugha nyingi.

## Mapungufu

Kazi hii ina vikwazo. Seti za data hazina demografia ya watumiaji, hali inayozuia uwekaji muktadha wa kijamii-lugha. Bado ni isiyo wazi kama athari ya kihisia ya NP inasafirishwa na maneno maalum au kwa matumizi ya lugha kamili katika muktadha wa mchanganyiko wa kodhi ikilinganishwa na muktadha wa lugha moja; kazi ya majaribio inahitajika kwa sababu matokeo hapa ni ya kuelezea kwa kiasi kikubwa. Mapungufu ya rasilimali yalimaanisha kuwa waandishi hawakuwa wataalamu wa kitaalamu, ambao wanaweza kuathiri ubora wa lebo. Kutofautisha kategoria za kukera dhidi ya chuki bado ni changamoto.

## Maelezo

1 Dataset ya NaijaHate na NaijaXLM-T classifier inaweza kupatikana hapa https://github.com/worldbank/NaijaHate

2 Seti ya data ya Instagram iliyochorwa inaweza kupatikana hapa https://github.com/Nneoma-Udeze/Language-Choice-In-Nigerian-Social-Media-Hate-Speech

## Marejeo

Efurosibina E Adegbija. 2004. Multilingualism: A Nigerian case study. Africa World Press.

Folake Oluwatoyin Adegoke, Bashir Tenuche, and Eneh Agozie. 2024. Development of pidgin english hate speech classification system for social media. American Journal of Information Science and Technology, 8(2):34-44.

B Adepoju and T Kalu. 2022. An ideological analysis of hate speech comments on selected online new reports.

Precious Isaac Affia. 2025. Nigerian pidgin: The identity of a nigerian away from home.

AA Agantiem and Joseph O Alagbe. 2023. A comparative study of nigerian english pidgin usage among students in federal university of lafia. Ansu Journal of Language and Literary Studies, 2(3).

Akinmade T Akande and L Oladipo Salami. 2010. Use and attitudes towards nigerian pidgin english among nigerian university students. In Marginal Dialects: Scotland, Ireland and Beyond. Aberdeen: Forum for Research on the Languages of Scotland and Ireland, pages 1-79.

Saminu Mohammad Aliyu, Gregory Maksha Wajiga, Muhammad Murtala, Shamsuddeen Hassan Muhammad, Idris Abdulmumin, and Ibrahim Said Ahmad. 2022. Herdphobia: A dataset for hate speech against fulani in nigeria. arXiv preprint arXiv:2211.15262.

Doris Chinedu Asogwa, Chiamaka Ijeoma Chukwuneke, CC Ngene, and GN Anigbogu. 2022. Hate speech classification using svm and naive bayes. arXiv preprint arXiv:2204.07057.

Abinew Ali Ayele, Skadi Dinter, Seid Muhie Yimam, and Chris Biemann. 2023. Multilingual racial hate speech detection using transfer learning. In Proceedings of the 14th International Conference on Recent Advances in Natural Language Processing, pages 41-48.

ABIODUN COMFORT AYENI. 2018. Sociopragmatic analysis of online hate speeches in nigeria.

ABIODUN COMFORT AYENI. 2024. Pragmatic Analysis of Hate Rhetoric on Selected Social Media Platforms in Nigeria. Ph.D. thesis, Doctoral dissertation, Federal University Lokoja.

Babak Bahador. 2020. Classifying and identifying the intensity of hate speech. Social Science Research Council. https://items. ssrc. org/disinformationdemocracy-and-conflictprevention/classifying-and-identifying-the-intensity-of-hate-speech.

Temitope Abiodun Balogun. 2013. In defense of nigerian pidgin. Journal of languages and culture, 4(5):90-98.

Taofeek Olaiwola Dalamu. 2017. A discourse analysis of language choice in MTN® and Etisalat® advertisements in Nigeria. University of Lagos (Nigeria).

A Seza Doğruöz, Sunayana Sitaram, Barbara Bullock, and Almeida Jacqueline Toribio. 2021. A survey of code-switching: Linguistic and social perspectives for language technologies. In Proceedings of the 59th Annual Meeting of the Association for Computational Linguistics and the 11th International Joint Conference on Natural Language Processing (Volume 1: Long Papers), pages 1654-1666.

Mai ElSherief, Vivek Kulkarni, Dana Nguyen, William Yang Wang, and Elizabeth Belding. 2018. Hate lingo: A target-based linguistic analysis of hate speech in social media. In Proceedings of the international AAAI conference on web and social media, volume 12.

Nicholas Faraclas. 2021. Naija: A language of the future. Current trends in Nigerian Pidgin English: A sociolinguistic perspective, pages 9-38.

Raisa Romanov Geleta, Klaus Eckelt, Emilia ParadaCabaleiro, and Markus Schedl. 2023. Exploring intensities of hate speech on social media: A case study on explaining multilingual models with xai. In Proceedings of the 4th Conference on Language, Data and Knowledge, pages 532-537.

Nick Haslam. 2006. Dehumanization: An integrative review. Personality and social psychology review, 10(3):252-264.

Nick Haslam and Michelle Stratemeyer. 2016. Recent research on dehumanization. Current Opinion in Psychology, 11:25-29.

Presley Ifukor. 2011. Linguistic marketing in ". . . a marketplace of ideas": language choice and intertextuality in a nigerian virtual community. Pragmatics and Society, 2(1):110-147.

Herbert Igboanusi. 2008a. Changing trends in language choice in nigeria. Sociolinguistic Studies, 2(2):251-269.

Herbert Igboanusi. 2008b. Empowering nigerian pidgin: A challenge for status planning? World Englishes, 27(1):68-82.

Comfort Ilevbare, Jesujoba Alabi, David Ifeoluwa Adelani, Firdous Bakare, Oluwatoyin Abiola, and Oluwaseyi Adeyemo. 2024. Ekohate: Abusive language and hate speech detection for code-switched political discussions on nigerian twitter. In Proceedings of the 8th Workshop on Online Abuse and Harms (WOAH 2024), pages 28-37.

Instaloader Developers. 2024. Instaloader: Download instagram photos and metadata. urlhttps://instaloader.github.io/.

Charles C Mann. 1996. 10 anglo-nigerian pidgin in nigerian education: A survey of policy. Language, Education, and Society in a Changing World, page 93.

Shamsuddeen Hassan Muhammad, Idris Abdulmumin, Abinew Ali Ayele, David Ifeoluwa Adelani, Ibrahim Sa'id Ahmad, Saminu Mohammad Aliyu, Paul Röttger, Abigail Oppong, Andiswa Bukula, Chiamaka Ijeoma Chukwuneke, and 1 others. 2025. Afrihate: A multilingual collection of hate speech and abusive language datasets for african languages. In Proceedings of the 2025 Conference of the Nations of the Americas Chapter of the Association for Computational Linguistics: Human Language Technologies (Volume 1: Long Papers), pages 1854-1871.

Mbeledogu Njideka Nkemdilim and IkeOkonkwo Mishael Somtochukwu. 2024. Navigating the dark web of hate: Supervised machine learning paradigm and nlp for detecting online hate speeches. International Journal of Advanced Engineering Research and Science, 11:3.

Ogochukwu C Nweke, Koryoe Anim-Wright, and Bukola Towuru. 2024. The influence of pidgin english in nigerian media and its societal impact: A systematic literature review. Journal of Humanities, Arts and Social Science, 8(12).

Chinazor Nwoda. 2023. Attitudes regarding the use of nigerian pidgin english among nigerian students at coventry university. SCHOOL OF LANGUAGES, CULTURES AND LINGUISTICS SOAS UNIVERSITY OF LONDON, page 46.

Edith Ifeyinwa Obi. 2014. Language attitude and nigerian pidgin. AFRREV IJAH: An International Journal of Arts and Humanities, 3(4):34-46.

A Oduma and V Gomwalk. 1986. Towards a typology of variation in nigerian english: A critique of some existing frameworks of analysis. In 17th NESA Conference. University of Lagos.

Mosunmola Oluyinka Adebayo. 2023. Exploring the meaning of pidgin english on social media: A sociolinguistic analysis of nigerian pidgin hashtags as adapted speech. , 4(2):68-87.

Chuka Fred Ononye and Nkechinyere Juliana Nwachukwu. 2019. Metalinguistic evaluators and pragmatic strategies in selected hate-inducing speeches in nigeria. Indonesian Journal of Applied Linguistics, 9(1):48-57.

Joseph Babasola Osoba. 2014. The use of nigerian pidgin in media adverts. International Journal of English Linguistics, 4(2):26.

Joseph Babasola Osoba and 1 others. 2015. Analysis of discourse in nigerian pidgin. Journal of universal language, 16(1):131-159.

Joseph Babasola Osoba and 1 others. 2018. Power in nigerian pidgin (np) discourse. Journal of Universal Language, 19(1):1-32.

Jana Papcunová, Marcel Martončik, Denisa Fedáková, Michal Kentoš, Miroslava Bozogáňová, Ivan Srba, Robert Moro, Matúš Pikuliak, Marián Šimko, and Matúš Adamkovič. 2023. Hate speech operationalization: a preliminary examination of hate speech indicators and their structure. Complex & intelligent systems, 9(3):2827-2842.

Taiwo Soneye. 2019. David jowitt: Nigerian english.

Rotimi Taiwo. 2010. The dynamics of language mixing in nigerian digital communication. In Handbook of research on discourse behavior and digital communication: Language structures and social interaction, pages 180-190. IGI Global Scientific Publishing.

Zeerak Talat, Thomas Davidson, Dana Warmsley, and Ingmar Weber. 2017. Understanding abuse: A typology of abusive language detection subtasks. In Proceedings of the first workshop on abusive language online, pages 78-84.

Manuel Tonneau, Pedro Quinta De Castro, Karim Lasri, Ibrahim Farouq, Lakshmi Subramanian, Victor Orozco-Olvera, and Samuel Fraiberger. 2024. Naijahate: Evaluating hate speech detection on nigerian twitter using representative data. In Proceedings of the 62nd Annual Meeting of the Association for Computational Linguistics (Volume 1: Long Papers), pages 9020-9040.

United Nations. 2019. United Nations Strategy and Plan of Action on Hate Speech. https://www.un.org/en/genocideprevention/documents/UN%20Strategy%20and%20Plan%20of%20Action%20on%20Hate%20Speech%2018%20June%20SYNOPSIS.pdf. Accessed on [Date you accessed the document].

Donatus George Usoro and Afaha Nsit. 2024. The status of nigerian pidgin in nigeria's linguistic landscape: Another examination. Erudite Compendiums in Education, pages 89-100.

Francielle Vargas, Isabelle Carvalho, Fabiana Rodrigues de Góes, Thiago Pardo, and Fabrício Benevenuto. 2022. Hatebr: A large expert annotated corpus of brazilian instagram comments for offensive language and hate speech detection. In Proceedings of the Thirteenth Language Resources and Evaluation Conference, pages 7174-7183.

William Warner and Julia Hirschberg. 2012. Detecting hate speech on the world wide web. In Proceedings of the second workshop on language in social media, pages 19-26.

Savvas Zannettou, Mai ElSherief, Elizabeth Belding, Shirin Nilizadeh, and Gianluca Stringhini. 2020. Measuring and characterizing hate speech on news websites. In Proceedings of the 12th ACM conference on web science, pages 125-134.

## Nyongeza: Mifano ya Usemi wa Chuki Iliyofafanuliwa

p12-01.png

## Nyongeza: Mifano ya Usemi wa Chuki Yaliyofafanuliwa

p13-01.png

## Nyongeza: Mifano ya Usemi wa Chuki Iliyofafanuliwa

p14-01.png

## Nyongeza: Mifano ya Usemi wa Chuki Yaliyofafanuliwa

p15-01.png
