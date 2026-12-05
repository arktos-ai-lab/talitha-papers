> Machine translation (sw) of "Automatic Speech Recognition for African Low-Resource Languages: Challenges and Future Directions" by Sukairaj Hafiz Imam, Babangida Sani, Dawit Ketema Gete, Bedru Yimam Ahmed, Ibrahim Said Ahmad, Idris Abdulmumin, Seid Muhie Yimam, Muhammad Yahuza Bello, Shamsuddeen Hassan Muhammad, https://aclanthology.org/2025.africanlp-1.13/, licensed Creative Commons Attribution 4.0 International (https://creativecommons.org/licenses/by/4.0/). Translation by Ernst van Gassen (Arktos AI Lab), made with open models (fix-deepseek-v4-pro, glossary, madlad-7b, opus-mt, qwen3.6-27b); checked against the original by automated review, and sentences with errors were replaced by another open-model translation; not reviewed by a human; changes were made.

## Utambuzi wa Kiotomatiki wa Usemi kwa Lugha za Kiafrika zenye Rasilimali Chache: Changamoto na Maelekezo ya Baadaye

Sukairaj Hafiz Imam, Babangida Sani, Dawit Ketema Gete, Bedru Yimam Ahmed, Ibrahim Said Ahmad, Idris Abdulmumin, Seid Muhie Yimam, Muhammad Yahuza Bello, Shamsuddeen Hassan Muhammad

**Taasisi**  
Sukairaj Hafiz Imam1,10, Babangida Sani2,10, Dawit Ketema Gete3,  
Bedru Yimam Ahamed4, Ibrahim Said Ahmad1,5,10, Idris Abdulmumin6,10,  
Seid Muhie Yimam7,9, Muhammad Yahuza Bello1, Shamsuddeen Hassan Muhammad1,8,10  
1Bayero University, Kano, 2Kalinga University, 3Debre Birhan University, 4Wollo University,  
5Northeastern University, 6University of Pretoria, 7University of Hamburg, 8Imperial College London,  
9EthioNLP, 10HausaNLP

## Muhtasari

Teknolojia ya kutambua maneno kiotomatiki (ASR) imebadilisha mawasiliano kati ya binadamu na kompyuta; hata hivyo, lugha zenye rasilimali chache barani Afrika bado hazijawakilishwa ipasavyo katika utafiti na matumizi ya vitendo. Uchunguzi huu unachunguza changamoto kubwa zinazozuia maendeleo ya mifumo ya ASR katika lugha hizo, ambazo zinatia ndani uhaba wa data, utata wa lugha, uwezo mdogo wa hesabu, kubadilika kwa sauti, na mahangaiko ya kimaadili yanayohusiana na ubaguzi na faragha. Lengo kuu ni kuchambua kwa makini vizuizi hivi na kutambua mikakati ya vitendo na ya kujumuisha ili kuendeleza teknolojia za ASR ndani ya muktadha wa Afrika. Maendeleo ya hivi karibuni na tafiti kifani yanasisitiza mikakati yenye matumaini kama vile ukusanyaji wa data unaoendeshwa na jamii, ujifunzaji wa kujisimamia na wa lugha nyingi, usanifu wa miundo nyepesi, na mbinu zinazotanguliza faragha. Ushahidi kutokana na miradi ya majaribio inayohusisha lugha mbalimbali za Afrika unaonyesha uwezekano na athari za suluhisho zilizoboreshwa, ambazo zinajumuisha muundo unaotegemea mofimu na maombi maalum ya ASR katika sekta kama vile huduma za afya na elimu. Matokeo yanaangazia umuhimu wa ushirikiano wa kati ya masomo na uwekezaji endelevu ili kushughulikia changamoto za lugha na za miundombinu zinazokabiliwa na bara. Utafiti huu unatoa ramani ya maendeleo ya kuunda mifumo ya ASR ya maadili, yenye ufanisi, na ya kujumuisha ambayo si tu kulinda utofauti wa lugha bali pia kuboresha ufikivu wa kidijitali na kuendeleza ushiriki wa kiuchumi na kijamii kwa wasemaji wa lugha za Afrika.

## 1 Utangulizi

ASR imeibuka kama teknolojia ya ubunifu, inayoruhusu mwingiliano wa asili kati ya binadamu na kompyuta katika matumizi mbalimbali, ikiwa ni pamoja na wasaidizi wa virtual, huduma za uandishi, kujifunza lugha, na zana za ufikivu. Hata hivyo, maendeleo ya mifumo ya ASR yamejikita hasa kwenye lugha zenye rasilimali nyingi kama vile Kiingereza na Kichina cha Mandarin, na hivyo kuziacha nyuma lugha za Afrika, ambazo zinazungumzwa na mamia ya mamilioni ya watu kote barani Afrika. Kutengwa huku kwa kidijitali hakuzuii tu ufikiaji wa teknolojia muhimu bali pia kunaweka hatarini uhifadhi wa urithi wa lugha na utamaduni. (Abate et al., 2020a; Alibi et al., 2024).

Lugha za Kiafrika ni ngumu, zinazoelezewa na utajiri wa mofolojia, tofauti za toni, na utofauti mkubwa wa lahaja. Vipengele hivi, pamoja na ukosefu mkubwa wa data za usemi zilizo na maelezo, miundombinu finyu ya kikompyuta, na zana za lugha zisizoendelezwa, huunda changamoto kubwa kwa maendeleo ya ASR. Zaidi ya hayo, wasiwasi wa maadili, kama vile upendeleo wa algorithmic, uwakilishi mdogo wa lahaja fulani, na ulinzi wa faragha usiotosha, unavuruga zaidi maendeleo. Ukosefu wa maendeleo ya ASR kwa lugha za Afrika unawakilisha pengo la kiteknolojia na upendeleo wa kijamii-lugha ambao lazima ushughulikiwe kwa haraka na kwa uangalifu (Nzeyimana, 2023; Tachbelie na Abate, 2023; Martin na Wright, 2023; Jacobs et al., 2023; Gutkin et al., 2020; Sirora na Mutandavari, 2024).

Lengo la makala hii ni kuchunguza kwa makini changamoto za msingi ambazo zinazuia maendeleo ya ASR kwa lugha za Afrika zenye rasilimali chache na pia kutambua mikakati inayojitokeza ambayo hutoa njia zinazofaa za kusonga mbele. Malengo maalum yanajumuisha (i) kuchanganua vizuizi vya lugha, kiufundi, na maadili kwa maendeleo ya ASR, (ii) kuchunguza suluhisho za sasa ikiwa ni pamoja na kujifunza kwa kujitegemea, mipango ya data inayoongozwa na jamii, na uundaji wa mfumo mwepesi, na (iii) kupendekeza mwelekeo wa siku zijazo unaosaidia uundaji wa mifumo ya ASR yenye ujumuishaji, ufanisi, na uelewa wa muktadha inayofaa kwa kutumika katika lugha mbalimbali za Afrika zenye rasilimali chache.

Sehemu iliyobaki ya makala hii imepangwa kama ifuatavyo: Sehemu ya 2 hutoa habari za msingi na hupitia maandiko yanayohusiana. Sehemu ya 3 inachunguza changamoto kubwa zinazokabili maendeleo ya utambuzi wa kiotomatiki wa usemi (ASR) kwa lugha za Afrika, huku Sehemu ya 4 ikiangazia mielekeo ya siku zijazo yenye matumaini. Makala hii inahitimisha katika Sehemu ya 5 na tafakari za mwisho na mawazo kuhusu athari pana za maendeleo ya ASR.

## 2 Historia na Uchambuzi wa Fasihi

Teknolojia za Utambuzi wa Usemi Kiotomatiki zimepata maendeleo makubwa katika miaka ya hivi karibuni. Uwanja umeendelea kutoka mbinu za jadi, kama vile Hidden Markov Models (HMMs), hadi mbinu za ubunifu zaidi ambazo hutumia kujifunza kwa kina na usanifu wa msingi wa transfoma. Ubadilishaji huu unaashiria mabadiliko muhimu katika mazingira ya utambuzi wa hotuba. Ingawa HMMs ziliweka kanuni za msingi kwa kutumia mbinu za takwimu kufasiri lugha inayozungumzwa, hazitoshi kushughulikia utata uliopo katika mifumo ya kisasa ya usemi (El Ouahabi et al., 2023; Badji et al., 2020).

Lugha za Afrika zinaonyesha utofauti mkubwa, zikibainishwa na muundo changamano wa kimorfolojia, tofauti za kina za sauti, na aina nyingi za lahaja. Kwa mfano, Kiyoruba na Kiwolaitta ni lugha mbili maarufu za toni zinazotumia mabadiliko ya kiwango cha toni; hata mabadiliko madogo ya toni yanaweza kubadilisha kabisa maana ya kirai (Caubrière and Gauthier, 2024; Abdou Mohamed et al., 2024). Amharic na Tigrinya zinaonyesha urithi wa utamaduni wa wasemaji wake, zikibainishwa na utata wao wa kimorfolojia. Lugha hizi zina mifumo migumu ya uunganishi na ubadilishaji, ambayo huchangia uhai wao na uwezo wao wa kujieleza (Koffi, 2020; Tachbelie et al., 2020; Ibrahim et al., 2022).

Ili kuboresha utendaji wa mifumo ya ASR kwa lugha za Afrika, utafiti wa hivi karibuni umegundua mbinu za kisasa kama vile kujifunza kwa kujisimamia (SSL), mafunzo ya lugha nyingi, na uboreshaji data unaobadilika (Ejigu na Asfaw, 2024; Caubrière na Gauthier, 2024). Licha ya maendeleo makubwa katika uwanja huu, maendeleo mara nyingi hupunguzwa na uhaba wa seti za data za ubora wa juu na upatikanaji mdogo wa rasilimali za kompyuta. Sababu hizi zinaleta changamoto kubwa kwa utafiti katika eneo hili la masomo (Shamore et al., 2023; Nzeyimana, 2023).

Kwa upande mwingine, kuna wasiwasi mwingi wa maadili kuhusu utafiti wa sasa wa ASR. Kwa mfano, wasemaji wa lahaja zisizowakilishwa kwa kiasi cha kutosha mara nyingi hupitia upendeleo dhidi ya lugha zao, jambo linalohatarisha uaminifu na usahihi wa mifumo hii. Pia, wasiwasi kuhusu uvamizi wa faragha unabaki kuwa tatizo, hasa wakati teknolojia ya ASR inatumiwa kwa maombi nyeti, kama vile katika mazingira ya kisheria au ya matibabu (Martin na Wright, 2023; Jimerson et al., 2023).

## 3 Changamoto katika ASR kwa lugha za Afrika zenye rasilimali chache

Licha ya kuongezeka kwa maslahi katika ASR kwa lugha za Afrika zenye rasilimali chache, changamoto kadhaa zinazoendelea zinavuruga maendeleo ya mifumo yenye ufanisi na ujumuishaji. Mivurugano hii inatokea katika miktadha ya kiufundi na ya kijamii-kisimu na ni lazima ishughulikiwe kwa utaratibu ili kuhakikisha upatikanaji sawa wa teknolojia za usemi kote barani.

## 3.1 Uhaba wa Data

Changamoto kubwa katika kuendeleza mifumo ya ASR kwa lugha za Afrika ni uhaba wa seti za data za usemi zilizofafanuliwa zenye ubora wa juu. Ingawa mipango kama Mozilla Common Voice inatoa rasilimali muhimu, tofauti katika hali ya urekodi, uwakilishi wa wasemaji, na ubora wa sauti zinaweza kudhoofisha utumiaji na uwakilishi wa jumla wa data. Zaidi ya hayo, kutokuwepo kwa seti za data maalum za uwanja na uwiano hupunguza uwezo wa mifano ya kujumlisha kwa ufanisi katika mazingira mbalimbali ya usemi na idadi ya watumiaji. (Abubakar et al., 2024; Azunre na Ibrahim, 2023).

## 3.2 Utata wa lugha

Lugha za Kiafrika zina utajiri wa utofauti wa lugha, unaotambuliwa na miundo tata ya kimaumbo na vipengele vya toni ambavyo husababisha changamoto kubwa kwa mifumo ya ASR. Katika lugha zenye toni kama Yoruba na Wolaitta, hata mabadiliko madogo ya mstari wa sauti yanaweza kubadilisha kikamilifu maana ya neno na hii itasababisha matatizo katika usahihi. Vile vile, lugha kama Amharic na Tigrinya zinaonyesha uenezaji na utengenezaji wa maneno kwa kiasi kikubwa, na kusababisha viwango vya juu vya maneno yasiyo katika kamusi (OOV) na kufanya iwe changamoto kwa mifumo ya ASR kuchakata umbo la maneno ambayo hayakutana wakati wa mafunzo. (Koffi, 2020; Abate et al., 2020b).

## 3.3 Rasilimali za Kihesabu Zilizopungua

Taasisi nyingi za utafiti na wabunifu wa Afrika wanakumbana na changamoto za miundombinu, hasa wakati wa kupata rasilimali za kompyuta za utendaji wa juu. Kufunza na kuboresha modeli za ASR za kisasa, hasa hizo zinazotumia miundo mikubwa ya Transformer, mara nyingi huhitaji GPU zenye nguvu na kumbukumbu ya kutosha. Katika maeneo yenye miundombinu ya kiufundi iliyopungua, hii husababisha vikwazo vikubwa kwa ubunifu wa ndani na majaribio na mbinu za hali ya sasa. (Abubakar et al., 2024; Zellou na Lahrouchi, 2024; Kivaisi et al., 2023).

## 3.4 Kelele za Mazingira na Tofauti za Lahaja

Utumiaji wa mifumo ya ASR katika lugha za Afrika zenye rasilimali chache duniani kama ilivyo mara nyingi huhusisha hali za akustiki zinazobadilika sana. Sauti za nyuma, mazungumzo yanayochanganyika, na mitindo ya kuzungumza isiyo rasmi, hasa katika nafasi za umma kama masoko, shule, na kliniki, zinaweza kupunguza kwa kiasi kikubwa usahihi wa kutambua. Zaidi ya hayo, anuwai kubwa ya lahaja, sauti, na mitindo ya kuzungumza katika maeneo mbalimbali inaongeza ngazi nyingine ya utata. Mifumo mingi iliyopo ya ASR inajitahidi kukabiliana na utofauti huu kutokana na data ndogo ya mafunzo ambayo inachukua tofauti za ndani ya lugha (Ramanantsoa, 2023; Babatunde et al., 2023).

## 3.5 Maadili na Mawazo ya Kijamii

Teknolojia ya ASR inaendelea kuonyesha upendeleo uliomo katika seti za data ambazo zimefunzwa. Kwa lugha za Kiafrika zenye rasilimali chache, hii inaweza kusababisha utendaji usio na uwiano kati ya lahaja, makundi ya kijamii, na utambulisho wa kijinsia jambo ambalo linaweza kusababisha kutengwa kwa kimfumo au uwakilishi mbaya wa watumiaji fulani. Zaidi ya hayo, inapotumika katika maeneo nyeti kama vile huduma za afya, mifumo ya ASR inaleta wasiwasi mkubwa wa faragha, hasa katika hali ambapo sera za ulinzi wa data ni dhaifu au hazifuatwi. Ikiwa hatutazingatia kwa makini maadili, ushirikishwaji, na uaminifu wa watumiaji, teknolojia hizi zinaweza kuishia kuimarisha tofauti zilizopo badala ya kusaidia kuzitatua. (Martin na Wright, 2023; Afonja et al., 2024).

Kwa ufupi, maendeleo ya mifumo ya ASR kwa lugha za Kiafrika zenye rasilimali chache yanakabiliwa na changamoto kadhaa, ikiwa ni pamoja na uhaba wa data, utata wa lugha, vikwazo vya kikompyuta, tofauti za akustiki, na mazingatio ya kimaadili. Kushughulikia matatizo haya kunahitaji njia mbunifu na zinazozingatia muktadha ambazo zinaenda zaidi ya muundo wa ASR wa jadi. Sehemu ifuatayo inachunguza mwelekeo wa utafiti unaoibuka na mikakati ya vitendo inayolenga kushinda vikwazo hivi na kukuza maendeleo ya mifumo ya ASR inayojumuisha, yenye ufanisi na yenye maadili, hasa katika mazingira ya lugha mbalimbali ya Afrika.

## 4 Mwelekeo wa Baadaye

Ili kukabiliana na changamoto za kuendeleza mifumo ya ASR kwa lugha za Afrika zenye rasilimali chache, watafiti wanapaswa kutekeleza mikakati ya ubunifu na ujumuishaji. Maelekezo yafuatayo yanaelezea maeneo muhimu ya kazi za baadaye:

## 4.1 Kuongeza na Kutofautisha Seti za Data

Kuboresha seti za data za mazungumzo kupitia ushiriki wa jamii ni hatua ya msingi ya kwanza kuelekea mifumo bora ya ASR. Washiriki wa ndani wamekusanya kwa ufanisi data mbalimbali za sauti zinazowakilisha aina mbalimbali za lahaja, dialekti, na mazingira kwenye jukwaa kama Mozilla Common Voice. (Abubakar et al., 2024; Alabi et al., 2024; Ogunremi et al., 2023). Zaidi ya hayo, mbinu za kuzalisha data bandia, ikiwa ni pamoja na sindano ya kelele, tofauti ya kasi, na kuiga sauti, zinaweza kuboresha kwa kiasi kikubwa ubora wa seti ya data na uwezo wa mfano wa kujumlisha kwa ufanisi. (Ejigu na Asfaw, 2024).

## 4.2 Kushughulikia Utata wa Lugha

Utata wa mofolojia na utofauti wa toni katika lugha nyingi za Kiafrika hutoa vikwazo vikubwa katika ujumlisho wa mifano, kwa hivyo, mifano ya baadaye inapaswa kutumia uwakilishi wa ngazi ya chini ya neno, kama vile uundaji wa mifano unaotegemea mofimu, ili kushughulikia kwa ufanisi mifumo mikubwa ya inflection na derivation. Aidha, maendeleo katika mbinu za kubadili grafemu-kwa-fonemu (G2P) ni muhimu kwa kulinganisha kwa usahihi mawakilishi yaliyoandikwa na matamshi yao husika, hasa katika lugha za toni. (Emiru na wengine, 2021; Abubakar na wengine, 2024; Ogunremi na wengine, 2023).

## 4.3 Kuboresha Ufanisi wa Hesabu

Mipaka ya rasilimali katika mikoa mbalimbali ya Afrika inahitaji kubuni mifano nyepesi ya ASR. Kwa kuboresha muundo wa mfumo na kupunguza idadi ya vigezo, inawezekana kudumisha utendaji wakati wa kupunguza mahitaji ya hesabu. Zaidi ya hayo, mbinu kama vile kujifunza kwa uhamisho na kurekebisha mifumo iliyojifunza mapema zinaweza kupunguza zaidi muda wa mafunzo na matumizi ya nishati, na kufanya maendeleo ya ASR yawezekane hata katika mazingira yenye rasilimali chache (Olatunji et al., 2023; Afonja et al., 2024; Nzeyimana, 2023).

## 4.4 Mifumo ya ASR ya Kimaadili na Jumuishi

Ili kukuza uadilifu, mifumo ya utambuzi wa mazungumzo ya baadaye (ASR) inapaswa kufundishwa kwenye seti za data mbalimbali na zinazowakilisha. Ujumuishaji huu ni muhimu sana kwa kupunguza upendeleo, hasa kwa wasemaji wa lahaja na sauti ambazo zimekuwa chini ya uwakilishi kwa kawaida. Zaidi ya hayo, kujumuisha mbinu za kuhifadhi faragha, kama vile kujifunza kwa ushirikiano, huwezesha mifano kujifunza kutoka kwa data iliyosambazwa huku ikilinda faragha ya mtumiaji. Mikakati hii ni muhimu hasa katika maeneo nyeti kama vile huduma za afya. (Martin na Wright, 2023; Afonja et al., 2024)

## 4.5 Matumizi katika Miktadha ya Ulimwengu Halisi

Kuboresha uthabiti wa kelele ni mahitaji muhimu kwa utekelezaji wa mafanikio wa mifumo ya ASR katika mazingira halisi yenye utofauti wa akustiki. Kwa kutumia mbinu za hali ya juu za usindikaji wa ishara na algoriti za kufuta kelele, mifano ya ASR inaweza kudumisha utendaji wa juu hata katika mazingira changamoto kama vituo vya afya vilivyo na watu wengi na nafasi za elimu zinazobadilika (El Ouahabi et al., 2023). Ushahidi wa kisayansi unathibitisha uwezo huu; kwa mfano, katika maeneo ya vijijini ya Ghana, mfumo wa ASR unaotumia lugha ya Twi uliotumika katika mazingira ya kliniki ulipata kuridhishwa kwa asilimia 85 ya madaktari, licha ya kupungua kidogo kwa usahihi katika wodi zenye kelele nyingi. Vilevile, programu ya kielimu inayotumia Kishona nchini Zimbabwe ilisababisha kupungua kwa asilimia 30 ya viwango vya makosa ya matamshi na kuongezeka maradufu kwa ushiriki wa wanafunzi. Matokeo haya yanaonyesha ufanisi wa kina na umuhimu wa muktadha wa teknolojia za ASR zinazotegemea eneo na zinazostahimili kelele katika kukidhi mahitaji yasiyo ya kawaida ya jamii za Afrika. (Doumbouya et al., 2021; El Ouahabi et al., 2023; Sirora na Mutandavari, 2024).

## 4.6 Majaribio ya Uwanja na Vigezo vya Utendaji

Mipango ya data inayosimamiwa na jamii imeonyesha uwezo mkubwa katika kuboresha ASR kwa lugha za Kiafrika. Mradi wa Yorùbá kwa kutumia Mozilla Common Voice ulikusanya zaidi ya masaa 120 ya data ya mazungumzo kutoka kwa kundi la wazungumzaji 250. Mchakato wa udhibiti ubora wa hatua mbili ulifikia kiwango cha kukubalika kwa vipande cha 92%. Uboreshaji wa mfano wa Wav2Vec2 kwenye data hii ulipunguza kiwango cha makosa ya maneno kwa kiasi kikubwa, kutoka 28% hadi 17%, na kusisitiza ufanisi wa ukusanyaji wa data msingi kwa lugha za toni.

Mfano wa ASR wenye ufanisi mkubwa kwa vifaa vya kingo uliendelezwa na (Nzeyimana, 2023), ambao ulitumia quantization na pruning kwenye muundo uliobuniwa kulingana na transformer ili kupunguza ukubwa wake kutoka 300 MB hadi 50 MB. Uboreshaji huu uliruhusu makisio ya wakati halisi kwenye Raspberry Pi 4 kwa kipengele cha wakati halisi cha 0.8×, na kuongeza kidogo WER kutoka 22% hadi 25%, huku bado ukidumisha latensi na matumizi ya CPU yanayokubalika. Matokeo yanaonyesha uwezekano wa kutumia mifumo ya ASR ya hali ya juu katika mazingira yenye rasilimali zilizopungua.

(Olatunji et al., 2023) inasisitiza umuhimu wa utofauti kwa kukusanya hotuba (seti ya data ya Pan-Africa) kutoka kwa wasemaji 200 katika nyanja za kikliniki na za kawaida. Mfano wa Wav2Vec2 unaojifunza bila usimamizi ulirekebishwa kwa makini, na kusababisha kupungua kwa zaidi ya 10% kwa kiwango cha makosa ya maneno (WER) katika kazi za unukuzi wa kimatibabu, na kuonyesha jinsi seti za data maalum kwa matumizi zinavyoweza kuboresha uthabiti wa ASR.

Korasi ya "Iroyinspeech", iliyotengenezwa na (Ogunremi et al., 2023), inajumuisha idadi kubwa ya matamshi ya Kiyorùbá kutoka lahaja za mijini na vijijini. Wakati inapotumika katika mfumo wa kurekebisha kwa lugha nyingi, seti hii ya data iliyopanuka ilipunguza viwango vya makosa ya maneno (WER) kwenye hotuba yenye lahaja ya vijiji kwa takriban 15%, ikionyesha umuhimu wa utofauti wa lahaja na ushiriki wa jamii katika maendeleo ya ASR.

(Ramanantsoa, 2023) inaonyesha uwezekano wa kutumia kumbukumbu za sauti zilizopo ili kuboresha usahihi wa uandishi. Watafiti walipata usahihi wa zaidi ya asilimia 80 katika kuandika matangazo ya redio ya ulimwengu halisi kwa njia ya kuvuna na kuongeza kelele. Hii inaonyesha kuwa hata lugha zinazokosa rasilimali zinaweza kufaidika na matumizi ya kimkakati ya sauti inayopatikana kwa umma ili kukuza mifano ya ASR yenye ufanisi.

Jedwali 1 linaonyesha muhtasari wa changamoto zinazovuruga maendeleo ya ASR na kuelezea mwelekeo unaowezekana wa siku zijazo.

## 5 Hitimisho

Teknolojia ya ASR ilitoa ahadi kubwa ya kuboresha upatikanaji wa kidijitali, kuhifadhi urithi wa lugha, na kukuza ujumuishaji wa kijamii na kiuchumi kwa lugha zenye rasilimali ndogo barani Afrika. Hata hivyo, changamoto kama vile seti za data zilizo na maelezo finyu, miundo tata ya lugha, na mazingatio ya kimaadili zinavuruga maendeleo. Ili kuboresha utendaji wa ASR, suluhisho kama kujifunza kwa kujisimamia, uundaji wa mifano ya lugha nyingi, na uzalishaji wa data za sintetiki zimependekezwa. Utafiti wa baadaye unapaswa kusisitiza maendeleo ya seti za data zenye ubora wa juu kupitia mipango inayoongozwa na jamii na maendeleo ya mifano inayoweza kushughulikia tofauti za toni na utata wa mofolojia katika lugha za Afrika. Ni muhimu sana kutumia mbinu za kuhifadhi faragha kwa ajili ya matumizi ya maadili, hasa katika mazingira nyeti. Usanifu nyepesi wa ASR utawezesha matumizi katika mazingira yenye ukomo wa rasilimali. Kupata maendeleo yenye maana hufanya iwe lazima kuwe na ushirikiano miongoni mwa wataalamu wa lugha, wataalamu wa tekinolojia, watengeneza sera, na jumuiya za wenyeji kuhakikisha kwamba lugha za Kiafrika zinaungwa mkono na kuhifadhiwa katika enzi ya kidijitali.

p05-01.png

Jedwali 1: Changamoto na Maelekezo ya Baadaye katika Utafiti wa ASR

## Marejeo

Solomon Teferra Abate, Martha Yifiru Tachbelie, and Tanja Schultz. 2020a. Deep neural networks based automatic speech recognition for four ethiopian languages. In ICASSP 2020-2020 IEEE International Conference on Acoustics, Speech and Signal Processing (ICASSP), pages 8274–8278. IEEE.

Solomon Teferra Abate, Martha Yifiru Tachbelie, and Tanja Schultz. 2020b. Multilingual acoustic and language modeling for ethio-semitic languages. In Interspeech, pages 1047–1051.

Naira Abdou Mohamed, Anass Allak, Kamel Gaanoun, Imade Benelallam, Zakarya Erraji, and Abdessalam Bahafid. 2024. Multilingual speech recognition initiative for african languages. International Journal of Data Science and Analytics, pages 1–16.

Abdulqahar Mukhtar Abubakar, Deepa Gupta, and Susmitha Vekkot. 2024. Development of a diacritic-aware large vocabulary automatic speech recognition for hausa language. International Journal of Speech Technology, 27(3):687–700.

Tejumade Afonja, Tobi Olatunji, Sewade Ogun, Naome A Etori, Abraham Owodunni, and Moshood Yekini. 2024. Performant asr models for medical entities in accented speech. arXiv preprint arXiv:2406.12387.

Jesujoba O Alabi, Xuechen Liu, Dietrich Klakow, and Junichi Yamagishi. 2024. Afrihubert: A self-supervised speech representation model for african languages. arXiv preprint arXiv:2409.20201.

Paul Azunre and Naafi Dasana Ibrahim. 2023. Breaking the low-resource barrier for dagbani asr: From data collection to modeling. In 4th Workshop on African Natural Language Processing.

Oreoluwa Boluwatife Babatunde, Emmanuel Akeweje, Sharon Ibejih, Victor Tolulope Olufemi, and Sakinat Oluwabukonla Folorunso. 2023. Automatic speech recognition for nigerian-accented english. In Deep Learning Indaba 2023.

Aliou Badji, Youssou Dieng, Ibrahima Diop, Papa Alioune Cisse, and Boubacar Diouf. 2020. Automatic speaker recognition (asr) application in the monitoring of plhiv in the cross-border area between the gambia, guinea-bissau and senegal. In Proceedings of the 10th International Conference on Information Systems and Technologies, pages 1–9.

Antoine Caubrière and Elodie Gauthier. 2024. Africa-centric self-supervised pre-training for multilingual speech representation in a sub-saharan context. arXiv preprint arXiv:2404.02000.

Moussa Doumbouya, Lisa Einstein, and Chris Piech. 2021. Using radio archives for low-resource speech recognition: towards an intelligent virtual assistant for illiterate users. In Proceedings of the AAAI Conference on Artificial Intelligence, volume 35, pages 14757–14765.

Yohannes Ayana Ejigu and Tesfa Tegegne Asfaw. 2024. Large scale speech recognition for low resource language amharic, an end-to-end approach.

Safâa El Ouahabi, Sara El Ouahabi, and Mohamed Atounti. 2023. Comparative study of amazigh speech recognition systems based on different toolkits and approaches. In E3S Web of Conferences, volume 412, page 01064. EDP Sciences.

Eshete Derb Emiru, Shengwu Xiong, Yaxing Li, Awet Fesseha, and Moussa Diallo. 2021. Improving amharic speech recognition system using connectionist temporal classification with attention model and phoneme-based byte-pair-encodings. Information, 12(2):62.

Tessfu Geteye Fantaye, Junqing Yu, and Tulu Tilahun Hailu. 2020. Investigation of automatic speech recognition systems via the multilingual deep neural network modeling methods for a very low-resource language, chaha. Journal of Signal and Information Processing, 11(1):1–21.

A. Gutkin, I. Demirsahin, O. Kjartansson, C. Rivera, and K. Túbòsún. 2020. Developing an open-source corpus of Yoruba speech. In Proceedings of the Annual Conference of the International Speech Communication Association, INTERSPEECH, volume 2020-Octob, pages 404–408.

U. A. Ibrahim, M. M. Boukar, and M. A. Suleiman. 2022. Development of Hausa acoustic model for speech recognition. International Journal of Advanced Computer Science and Applications, 13(5):503–508.

C. Jacobs, N. C. Rakotonirina, E. A. Chimoto, B. A. Bassett, and H. Kamper. 2023. Towards hate speech detection in low-resource languages: Comparing ASR to acoustic word embeddings on Wolof and Swahili. In Proceedings of the Annual Conference of the International Speech Communication Association, INTERSPEECH, volume 2023-Augus, pages 436–440.

R. Jimerson, Z. Liu, and E. Prud'hommeaux. 2023. An (unhelpful) guide to selecting the right ASR architecture for your under-resourced language. In Proceedings of the Annual Meeting of the Association for Computational Linguistics, volume 2, pages 1008–1016.

Alexander R Kivaisi, Qingjie Zhao, and Jimmy T Mbelwa. 2023. Swahili speech dataset development and improved pre-training method for spoken digit recognition. ACM Transactions on Asian and Low-Resource Language Information Processing, 22(7):1–24.

Ettien Koffi. 2020. A tutorial on acoustic phonetic feature extraction for automatic speech recognition (asr) and text-to-speech (tts) applications in african languages. Linguistic Portfolios, 9(1):11.

Joshua L Martin and Kelly Elizabeth Wright. 2023. Bias in automatic speech recognition: The case of african american language. Applied Linguistics, 44(4):613–630.

Antoine Nzeyimana. 2023. Kinspeak: Improving speech recognition for kinyarwanda via semi-supervised learning methods. arXiv preprint arXiv:2308.11863.

Tolulope Ogunremi, Kola Tubosun, Anuoluwapo Aremu, Iroro Orife, and David Ifeoluwa Adelani. 2023. \{I} r\{o} y\{i} nspeech: A multi-purpose yor\{u} b\'{a} speech corpus. arXiv preprint arXiv:2307.16071.

Tobi Olatunji, Tejumade Afonja, Aditya Yadavalli, Chris Chinenye Emezue, Sahib Singh, Bonaventure FP Dossou, Joanne Osuchukwu, Salomey Osei, Atnafu Lambebo Tonja, Naome Etori, et al. 2023. Afrispeech-200: Pan-african accented speech dataset for clinical and general domain asr. Transactions of the Association for Computational Linguistics, 11:1669–1685.

Falia Ramanantsoa. 2023. Voxmg: An automatic speech recognition dataset for malagasy. In 4th Workshop on African Natural Language Processing.

Selamu Shamore, Amin Tuni Gure, and Mohammed Abebe Yimer. 2023. Hadiyyissa automatic speech recognition using deep learning approach. In 2023 International Conference on Information and Communication Technology for Development for Africa (ICT4DA), pages 144–149. IEEE.

L. W. Sirora and M. Mutandavari. 2024. A deep learning automatic speech recognition model for shona language. International Journal of Innovative Research in Computer and Communication Engineering, 12(9).

Martha Yifiru Tachbelie and Solomon Teferra Abate. 2023. Lexical modeling for the development of amharic automatic speech recognition systems. Language Resources and Evaluation, 57(3):963–984.

Martha Yifiru Tachbelie, Solomon Teferra Abate, and Tanja Schultz. 2020. Dnn-based multilingual automatic speech recognition for wolaytta using oromo speech. In Proceedings of the 1st Joint Workshop on Spoken Language Technologies for Under-resourced languages (SLTU) and Collaboration and Computing for Under-Resourced Languages (CCURL), pages 265–270.

Georgia Zellou and Mohamed Lahrouchi. 2024. Linguistic disparities in cross-language automatic speech recognition transfer from arabic to tashlhiyt. Scientific Reports, 14(1):313.
