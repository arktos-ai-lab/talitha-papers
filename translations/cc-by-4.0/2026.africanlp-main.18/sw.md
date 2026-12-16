> Machine translation (sw) of "Kunnafonidilaw ka Cadeau: an ASR dataset of present-day Bambara" by Yacouba Diarra, Panga Azazia Kamaté, Nouhoum Souleymane Coulibaly, Michael Leventhal, https://aclanthology.org/2026.africanlp-main.18/, licensed Creative Commons Attribution 4.0 International (https://creativecommons.org/licenses/by/4.0/). Translation by Ernst van Gassen (Arktos AI Lab), made with open models (fix-deepseek-v4-pro, glossary, madlad-7b, opus-mt, qwen3.6-27b); checked against the original by automated review, and sentences with errors were replaced by another open-model translation; not reviewed by a human; changes were made.

## Kunnafonidilaw ka Cadeau: seti ya data ya ASR ya Bambara ya siku za leo

Yacouba Diarra, Panga Azazia Kamaté, Nouhoum Souleymane Coulibaly, Michael Leventhal

**Taasisi**  
Yacouba Diarra, Panga Azazia Kamaté,  
Nouhoum Souleymane Coulibaly, Michael Leventhal  
RobotsMali AI4D Lab, Bamako, Mali; Correspondence: 

## Muhtasari

Tunawasilisha Kunkado, seti ya data ya masaa 160 ya Bambara ASR iliyokusanywa kutoka kwa kumbukumbu za redio za Mali ili kukamata usemi wa kisasa usioandaliwa katika mada mbalimbali. Inajumuisha ubadilishaji msimbo, mikwamo ya usemi, kelele za chinichini, na spika zinazopishana ambazo mifumo ya ASR ya vitendo hukutana nazo katika matumizi ya ulimwengu halisi. Tuliboresha miundo inayotegemea Parakeet kwenye kikundi kidogo kilichopitiwa na binadamu cha saa 33.47 na tukatumia usawazishaji wa maandishi kwa vitendo ili kupunguza tofauti katika uumbizaji wa namba, vitambulisho, na ufafanuzi wa mchanganyiko wa lugha. Ikikaguliwa kwenye seti mbili za majaribio halisi, uboreshaji kwa kutumia Kunkado hupunguza WER kutoka 44.47% hadi 37.12% kwenye moja na kutoka 36.07% hadi 32.33% kwenye nyingine. Katika tathmini ya kibinadamu, mfano uliopatikana pia hufanya vizuri kuliko mfumo wa kulinganisha na usanifu huo huo uliofundishwa kwa masaa 98 ya usemi safi, usio wa kweli. Tunatoa data na mifano ili kusaidia ASR thabiti kwa lugha ambazo zinaelezwa kwa kiasi kikubwa kwa mdomo.

## 1 Utangulizi

Upatikanaji wa data kwa utambuzi wa kiotomatiki wa sauti (ASR) kwa lugha ya Bambara umepanda kwa kiasi kikubwa mwaka huu. Kwa takriban miaka mitatu, Jeli-ASR (Diarra et al., 2022), ambayo ni seti ya data ya saa 30 za hadithi za wazee walioandikwa, ilikuwa seti ya data ya ASR wazi pekee kwa lugha ya Bambara, lakini mwishoni mwa mwaka 2025, timu katika RobotsMali AI4D Lab ilitoa seti ya data ya saa 612 kama sehemu ya mradi wa African Next Voices (ANV) (Diarra et al., 2025a), na kuongeza kiasi cha data wazi iliyopatikana kwa kuzidisha mara 20. Katika visa vyote viwili, sauti hiyo ilirekodiwa wakati wa mradi huo katika mazingira yaliyodhibitiwa kwa kadiri fulani na yenye udhibiti mzuri kabla ya kunakili.

Gharama na changamoto za ukusanyaji wa data uwanjani zimesababisha mipango mingi inayolenga kuongeza data ya sauti kwa lugha zenye rasilimali chache (LRLs) ili ama kusawazisha data ambayo tayari imerekodiwa, kama vile usomaji wa Biblia (Black, 2019; Pratap et al., 2023), au kutumia mbinu za uzalishaji sintetiki (DeRenzi et al., 2025). Ya kwanza inahitaji modeli ya akustiki iliyofunzwa awali ili kutoa upatanishi kati ya vipengele vya akustiki na fonimu zinazolingana katika transkripti ndefu (Tsoukala et al., 2023) au seti iliyopangwa tayari ili kufunza kisanisi cha usemi kutengeneza fonimu kutoka kwa transkripti na kupata fonimu hizo kwenye sauti (Black, 2019). Data ya mazungumzo ya bandia inaweza kuwa na manufaa kwa mafunzo ya nguvu lakini thamani yake ni ya chini sana kuliko ile ya mazungumzo halisi. Pia huongeza hatari ya kusambaza upendeleo katika usambazaji unaozalisha data katika modeli zilizofundishwa (Rosenberg et al., 2019; Moslem, 2024).

Jinsia na umri kwa kawaida ni masuala makuu yanayohusiana na uwakilishi wa seti ya data. Uasilia katika usemi wa kujitokea mara nyingi hupuuzwa ingawa ni jambo muhimu vivyo hivyo katika kuunda seti ya data inayowakilisha usemi kikweli katika vipimo vyake vyote. Miradi mingi hukusanya data kwa kufuata miongozo ambayo huzuia ukamataji wa mazungumzo ya hiari, kutafuta kupunguza au kupiga marufuku mchanganyiko wa lugha, kelele za nyuma, misimu, na miundo isiyo ya kisarufi. Miongozo kama hiyo hupunguza uwezekano wa kutumia mifano kwa matukio halisi ya matumizi (Diarra et al., 2025a), kwa sababu matukio haya yanaonyesha hali halisi ya mwingiliano wa kila siku na mageuzi ya lugha ya lugha nyingi zenye rasilimali chache. Mazungumzo ya kila siku katika lugha nyingi za Afrika yana viwango vya juu vya mabadiliko ya lugha kati ya sentensi na ndani ya sentensi, yakiwemo mabadiliko kati ya lugha za Afrika na lugha za kikoloni zenye rasilimali nyingi. Ubadilishaji msimbo unaweza kuwezesha mifano kutumia lugha yenye rasilimali nyingi inayoonekana mara kwa mara katika sentensi na mazungumzo ili kuboresha usahihi kwenye LRL.

Miongoni mwa LRL, lugha zenye utamaduni wa mdomo (POL) hujumuisha kundi kubwa ambapo usemi, kwa karibu kutokuwepo kabisa kwa maandishi, umekuwa na bado ndio njia kuu ya usambazaji wa maarifa. Bambara pamoja na lugha nyingi za Afrika, ni POL. Kwa lugha nyingi kati ya hizo, chombo pekee cha mawasiliano asilia kinachopatikana kwa urahisi ni matangazo ya redio na televisheni. Rasilimali hii inajumuisha muziki wa nyuma na wa mbele, aina mbalimbali za kelele, na simu za simu ambazo watazamaji huingia katika mazungumzo, na kuleta aina mbalimbali za lafudhi na lahaja (Doumbouya et al., 2021). Chanzo hiki chenye data nyingi hakitumiki mara nyingi kwa sababu ya changamoto nyingi za kuandika mazungumzo hayo yasiyotarajiwa na kwa sababu inamaanisha kuacha udhibiti wa mada na ubora wa sauti.

Katika makala hii, tunatanguliza Kunkado, seti ya data ya ASR iliyonakiliwa ya masaa 160 iliyokusanywa kutoka kwenye kumbukumbu za redio. Jina la gazeti hili, Kunnafonidilaw ka cadeau linaweza kutafsiriwa kama "Zawadi ya Vyombo vya Habari". Pia ni mfano mzuri wa ubadilishaji msimbo wa kila siku katika Kibambara, neno cadeau likiwa ni mkopo wa moja kwa moja kutoka Kifaransa. Seti yote ya data ilinakiliwa kiotomatiki, huku 25% ikisahihishwa na binadamu. Tunaripoti juu ya tathmini ya binadamu iliyofanywa kwenye mfano uliofunzwa kwa kutumia sehemu iliyopitishwa ya Kunkado, tukilinganisha matokeo haya na hayo ya mfano huo huo uliofunzwa kwa kiasi kikubwa zaidi cha data iliyochaguliwa. (angalia Sehemu 4). Katika sehemu inayofuata, tunashiriki ufahamu juu ya ushughulikiaji wa ubadilishaji msimbo na nambari na jinsi usawazishaji unavyoweza kufanywa kati ya uthabiti na urahisi katika unukuzi.

## 2 Tabia za Kunkado

Kukusanya na kugawanya sauti: Tulipata takriban masaa 300 ya kurekodi matangazo kutoka vituo 4 vya redio vya Mali. Baada ya ugawaji, tulihifadhi tu vipande vilivyo kati ya milisekunde 600 na sekunde 45 kwa urefu. Tumetoa, kwenye Hugging Face, vipande 118,925 vinavyojumlisha masaa 161.15. Takriban asilimia 94 ya vipande ni chini ya sekunde 15 kwa urefu. Urefu wa wastani wa vipande ni sekunde 4.9.

Kwa ajili ya kugawanya sauti, tulitumia mbinu rahisi inayotegemea kiwango cha nishati iliyotekelezwa kupitia kazi ya split_on_silence kutoka kwa maktaba ya pydub (Robert, 2018). Kazi hii hufanya ugawaji kwa kuchambua nishati ya mzizi wa wastani wa mraba (RMS) ya sauti na kugawanya ishara pale ambapo nishati hushuka chini ya kizingiti kilichobainishwa awali cha sauti kamili. Hasa, tulitumia vigezo min_silence_len = 600 milisekunde na silence_thresh = -35 dBFS. Mpangilio huu ulihakikisha kuwa mtiririko wa sauti uligawanyika tu wakati nguvu ya ishara iliposhuka chini ya -35 dB ikilinganishwa na sauti ya juu zaidi inayowezekana kwa muda wa chini wa 600 milisekunde.

Ingawa aina hii ya ugawaji kwa kigezo cha kimya ni haraka zaidi kuliko mbinu za kisasa zinazotegemea utambuzi wa shughuli ya sauti na haitupi sehemu yoyote ya rekodi asilia—yaani, inatafuta tu sehemu za kugawanya kulingana na vigezo vilivyotolewa, na kutoa segments_duration = original_duration, pia inasababisha ugawaji mbaya zaidi na kukatwa kwa usemi. Tuliwakilisha vikato hivyo katika unukuzi (angalia Jedwali 1).

Makadirio ya kelele: Tunahesabu uwiano wa ishara-kwa-kelele (SNR) kama makadirio ya kiwango cha kelele/ishara isiyo ya kuzungumza katika seti ya data iliyogawanywa, tukitumia utekelezaji na mipaka ya uainishaji iliyofafanuliwa na Diarra et al.. 69.2% ya sehemu ziko juu ya kategoria ya SNR ya Juu (>15 dB). Ingawa zinaonyesha kiasi kikubwa cha habari za akustiki zisizo za usemi, kipimo hiki kizuri cha SNR kinaelezewa na ukweli kwamba sauti ya matukio hayo ni ya chini sana kuliko ile ya usemi, kwani matangazo yanarekodiwa kwa vifaa vya kitaalamu. Vipimo vinaonyesha kuwa data ya redio ni chanzo cha ubora wa kuunda seti za data za mazungumzo (Doumbouya et al., 2021). Picha 1 inaonyesha usambazaji wa msongamano wa thamani za SNR katika seti ya data.

p02-01.png

Picha 1: Usambazaji wa Msongamano wa thamani za Uwiano wa Ishara-kwa-Kelele katika Kunkado. Picha hii inajumuisha vikundi vyote viwili

Unukuzi: Tumebadilisha upya mchakato wa unukuzi, tukilenga kulinganisha vizuri zaidi mahitaji ya kazi na kiwango cha ujuzi wa wafafanuzi ambao walikuwepo kwetu na kuharakisha mchakato huo. Tulitumia mchakato ulioelezewa na Diarra et al., tukifasili upya ufafanuzi wa sehemu kama kazi ya ukaguzi wa kwanza ambapo lengo ni kurekebisha unukuzi wa kiotomatiki uliotengenezwa · · · na mfano wa ASR wa Kibambara wa RobotsMali/soloni-114m-tdt-ctc-v0 na kuhakikisha unalingana na mwongozo wetu.

p03-01.png

Jedwali 1: Lebo/Ufafanuzi kwa matukio ya akustiki na lugha yaliyochukuliwa katika Kunkado

Miongozo yetu inawaelekeza wafafanuzi kunakili namba kwa tarakimu za Kihindu-Kiarabu, tofauti na mazoea ya kawaida ya ASR ambapo namba huandikwa kama maneno. Kuandika nambari huongeza kasi ya unukuzi, hupunguza uwezekano wa utata katika uchanganuzi wa kiasi, hurahisisha usindikaji wa kazi zinazofuata, na huthibitishwa kwa urahisi zaidi na wakaguzi binadamu. Pia tumetengeneza data kwa kulinganisha mbinu za uumbizaji wa nambari katika ASR kutoka mwanzo hadi mwisho—ambayo inabaki kuwa changamoto hata katika lugha zenye rasilimali nyingi (Huber and Waibel, 2025) Wafafanuzi walipewa maagizo ya kutumia lebo 13 kukusanya habari za kiakustika na za kiisimu iwezekanavyo. Ubadilishaji msimbo kwenda Kifaransa uliandikwa kwa kutumia tahajia ya Kifaransa, huku ikipuuzwa kuwepo kwa tahajia zilizofanywa Kibambara ambazo hutumiwa kwa kawaida, lakini bila uthabiti, kwa maneno na misemo mingi ya Kifaransa. Ubadilishaji msimbo kwenda Kiarabu pia ulifuata kanuni hii, ingawa uliandikwa kwa herufi za Kilatini. Kiwango cha transliteresheni hakikutekelezwa kwa sababu ya ujuzi maalumu uliohitajika na utata ambao ungeongezwa kwa kazi ya ufafanuzi. Wakati Kifaransa mara nyingi hutumiwa katika Bambara kwa njia mbalimbali, Kiarabu kwa ujumla hupunguzwa kwa seti ndogo ya misemo ya Kiislamu, ingawa hizi hutumiwa mara kwa mara. Jedwali 1 linaonyesha orodha kamili ya lebo na maana zao. Kanuni nyingine juu ya majina halisi, kifupisho na maneno yaliyoandikwa ni sawa na yale yaliyotumika katika mradi wa ANV Bambara (Diarra et al., 2025a). Ijapokuwa wafafanuzi hawakulazimishwa kufuata tahajia moja ya kawaida ya Kibambara, walitumia kamusi ya Bamadaba (Vydrin, 2022) kama marejeleo yao makuu. Wafafanuzi walitumia kiolesura kilekile cha ufafanuzi wa data kama kilivyoelezwa katika (Diarra et al., 2025a).

Licha ya utata ulioongezeka kuhusiana na uwekaji tagi na ubadilishaji msimbo, timu yetu ya wafafanuzi saba iliweza kusahihisha sehemu za saa 39.3 katika takriban saa 1260 za kazi ya kibinadamu, ikitoa uwiano wa 32x, kwa kasi kidogo zaidi ya kiwango cha rejeleo cha 36x kilichoripotiwa katika utafiti wa uchanganuzi wa gharama za unukuzi na (Diarra et al., 2025b) ambao ulitumia mfano huohuo kutengeneza unukuzi wa kiotomatiki. Tunakisia kuwa tahajia rahisi zaidi na matumizi ya namba badala ya namba zilizoandikwa kwa maneno vilichangia tofauti hii ya mara 4.

## 3 Majaribio ya ASR

Tuliboresha mifano mingi ya ASR ya Kibambara, iliyofunzwa awali kwenye Jeli-ASR (Diarra et al., 2022), kutoka kwenye majaribio ya msingi ya ASR ya RobotsMali. Mifumo hii inategemea familia ya Parakeet ya NVIDIA ya mifumo ya ASR ya Kiingereza ya lugha moja (Rekesh et al., 2023). Tulitathmini mifano yote kwenye seti ya majaribio ya saa 5 iliyochukuliwa kutoka kwa data ya Kunkado, na Nyana-Eval, seti ndogo ya data ya tathmini ya kibinadamu iliyotabakishwa yenye maingizo 45 tu yenye jumla ya muda wa dakika 3 (Diarra et al., 2025a). Tunaripoti katika Sehemu 4 matokeo ya tathmini ya kibinadamu na ya kiotomatiki kwa mifumo yote ya soloni ya RobotsMali, isipokuwa toleo la v3 ambalo tunaripoti tu faida za WER kwani haikuwa sehemu ya tathmini ya kibinadamu.

p04-01.png

Jedwali 2: Matokeo ya tathmini ya ASR: Tunatumia hatua zinazofanana za usawazishaji kama ilivyoelezwa katika Sehemu 3 na kuondoa tagi kutoka kwenye marejeleo na utabiri kabla ya kuhesabu WER na CER. Thamani zilizo na herufi nzito zinaonyesha utendaji bora kwa kila kipimo kwa kila benchmark.

Mpangilio wa majaribio: Tumetumia GPU 4 za NVIDIA A100 zenye VRAM 80GB kila moja kwa majaribio haya. Tumeboresha soloni-114m-tdt-ctc-v0 na soloni-114m-tdt-ctc-v2 katika utafiti huu. Mifumo miwili hiyo ina muundo mchanganyiko wenye encoder ya FastConformer (Rekesh et al., 2023) na dekoda mbili zilizofundishwa pamoja: dekoda ya TDT inayotegemea yenyewe, Token-and-Duration Transducer (Xu et al., 2023; Graves, 2012) na dekoda ya convolutional iliyofundishwa kwa kutumia kazi ya upotevu ya Connectionist Temporal Classification (CTC) (Graves et al., 2006). Tutaitaja mifumo hiyo kama soloni-v0 na soloni-v2. Toleo lililoboreshwa la mifumo hii limetambuliwa kwenye Hugging Face kama v1 na v3, mtawalia.

Data Zoezi: Tuliboresha modeli mbili kwenye seti ya mafunzo ya sehemu iliyopitiwa na binadamu ya Kunkado (masaa 33.47). Tulirahisisha mafunzo ya modeli ya ASR kwa kuondoa alama na diakritiki, na kufanya usawazishaji maalum wa nambari na Kibambara kwa kutumia pakiti yetu ya Python inayoitwa bambara-normalizer. Kisha tukaondoa alama za ubadilishaji msimbo (mistari miwili ya chini) na alama zote za uakifishaji. Tulibaki na seti iliyopunguzwa ya lebo za matukio ya akustiki (k.m., mwingiliano, sauti zisizo za kiisimu kama kicheko, na muziki), ambazo hufunzwa wakati wa mafunzo lakini hupuuzwa wakati wa tathmini. Tulitumia hatua hizi za usawazishaji baada ya kugundua kuwa, kwa data ya mafunzo ya zaidi ya masaa 30 tu, modeli zilikuwa zikikabiliwa na tofauti za ufafanuzi wa kibinadamu zilizopo kwenye transkripti za marejeleo. Modeli hizi hazikuwa zikiboreshwa zaidi ya 70% WER kwa sababu ya kutokuwa na ulinganifu katika nambari, lebo na ubadilishaji msimbo. Tulihitimisha kuwa ingehitaji data nyingi sana kwa modeli ya ASR kutoka mwanzo hadi mwisho kujifunza kazi asilia. Jedwali 3 lina mifano 3 ya jinsi usawazishaji huu unavyorahisisha kazi.

Mipangilio ya mafunzo: Tulifunza soloni-v0 kwa hatua 100k kwenye GPU 2, kwa ukubwa wa kundi 40, tukitumia optimizer ya AdamW na mpangiliaji wa Noam wenye kizidisho cha kiwango cha kujifunza cha 0.03 na uwiano wa 10% wa kupasha joto (Vaswani et al., 2017). Tulifunga encoder kwa hatua 7,000 za mwisho, tukifunza vigezo vilivyochanganywa 5M vya dekodari mbili pekee.

Kwa soloni-v2, iliyofundishwa kwa data nyingi zaidi kwa kutumia seti ya data ya ANV, tulifundisha vigezo vyote 114M kwa hatua 13k kwenye GPU 4, kwa ukubwa wa kundi wa 64 na kizidisho cha kurekebisha kiwango cha kujifunza cha 1 pamoja na hatua 3,000 za kupasha joto. Mifumo yote miwili ilifundishwa kwa usahihi wa float wa bf16.

## 4 Tathmini na Matokeo

Tumepima kiwango cha makosa ya maneno (WER) na kiwango cha makosa ya herufi (CER) ya mifano iliyopatikana, na pia tumeripoti matokeo ya tathmini ya binadamu iliyofanyika wakati wa mradi wa Bambara ANV (Diarra et al., 2025a, Tall, 2025). Jedwali la 2 linawasilisha WER na CER za miundo miwili kabla na baada ya majaribio yetu ya uboreshaji; maneno yaliyo kwenye mabano yanawakilisha seti ya data ambayo matoleo yasiyoboreshwa yalifunzwa na vitambulisho vya toleo lake kwenye Hugging Face. Kwa kuwa mifano hii ina vifumbuzi viwili, tunaripoti alama bora pekee; vipimo vya kina kwa kila kifumbuzi vinapatikana kwenye kadi zao za mifano husika. Matoleo yote mawili yaliyoboreshwa yanapunguza WER kwenye seti ya majaribio ya Kunkado. Soloni-v3, mfano wetu wa hivi karibuni ulioboreshwa, unafikia matokeo bora zaidi kwenye vipimo vyote viwili.

Katika ripoti ya kina ya uchambuzi wa kulinganisha ya Tall kuhusu mifano kadhaa ya RobotsMali ASR, tuligundua kuwa soloni-v1 ilipata alama ya juu zaidi ya tathmini ya kibinadamu kwenye Nyana-Eval (59.5 kati ya 135), ikishinda soloni-v2, ambayo ilifunzwa kwa saa 98 za ziada kutoka seti ya data ya African Next Voices Bambara. Tall alitathmini matokeo ya mfano kwa kipimo cha 0-3, ambapo 0 ilionyesha unukuzi usioeleweka vizuri wenye makosa mengi na 3 ilionyesha unukuzi sahihi kimaana na kimsamiati. Alama zilitolewa kwa kutumia vigezo kama vile uaminifu wa semantiki na msamiati, ushughulikiaji wa ubadilishaji msimbo na mikwamo ya usemi, na utambuzi sahihi wa majina ya kipekee. Kulingana na Tall, soloni-v1 inaonyesha mafanikio ya wazi katika kushughulikia dosari za usemi, majina ya kipekee, ubadilishaji msimbo, na matukio ya usemi yenye kelele au yanayopishana ambayo ni ya kawaida katika mazungumzo ya asilia ya Kibambara (Tall, 2025). Miundo ya v3 haikujumuishwa katika ripoti hiyo kwa sababu iliboreshwa kutoka kwa v2 baada ya ripoti hiyo kuchapishwa; hata hivyo, uboreshaji mkubwa wa WER katika soloni-v3 (32.33% dhidi ya 36.07%) unadokeza kuwa uboreshaji wa sawia katika alama za binadamu unawezekana. Picha 2 (kutoka ripoti ya uchambuzi wa kulinganisha) inapanga mifano kwa alama za binadamu na WER. Mifano yote hii, pamoja na toleo lao la v3, inapatikana kwenye wasifu wa Hugging Face wa RobotsMali.

p05-01.png

Jedwali 3: Sampuli za nakala za Kunkado kabla na baada ya usawazishaji

p05-02.png

Picha 2: WER dhidi ya tathmini ya kibinadamu. Picha kutoka (Tall, 2025)

## 5 Hitimisho

Katika kazi hii, tunawasilisha Kunkado, seti ya data ya saa 160 ya Bambara ASR iliyokusanywa kutoka kwa kumbukumbu za redio za Mali, "Zawadi ya Vyombo vya Habari" kwa LRL Bambara NLP, na iliyoundwa ili kuakisi vyema usemi wa kisasa, unaotokea kwa kawaida. Kwa kuhama kutoka nyenzo za chanzo zilizochaguliwa na hali za kurekodi zilizodhibitiwa kuelekea maudhui ya utangazaji yenye ubadilishaji msimbo, dosari za usemi, kelele za chinichini, na usemi unaopishana, tunashughulikia chanzo kikuu cha kutolingana kwa kikoa ambacho mara nyingi huzalisha mifano inayofanya vizuri kwenye data iliyochaguliwa kwa kutumia vipimo vya kawaida lakini vibaya kwenye data na matumizi ya ulimwengu halisi. Majaribio yetu yanaonyesha kwamba uboreshaji kwenye masaa 33.47 ya data ya Kunkado iliyopitiwa na binadamu hutoa faida kubwa, na usanidi wenye utendaji bora zaidi (soloni-v3) huboresha WER kwenye data zote mbili za mtihani wa Kunkado na Nyana-Eval ikilinganishwa na mwenzake bila uboreshaji. Matokeo haya yanasaidia hitimisho la jumla kwamba, kwa Bambara, uwakilishi na ukweli wa lugha vinaweza kuwa muhimu vile vile (au zaidi kuliko) masaa ya msingi pale lengo likiwa ni matumizi ya ulimwengu halisi. Wakati huo huo, utajiri wa lugha wa hotuba ya kujitokea huongeza ugumu wa ufafanuzi na uundaji wa mfano, kuchochea miongozo ya kivitendo ya unukuzi na uchaguzi wa usawazishaji, pamoja na uwekezaji endelevu katika ukaguzi wa binadamu. Tunatoa Kunkado na mifano inayohusiana ili kuhamasisha utafiti, viwango vya ubora vinavyoongozwa na jamii na kuongozwa na wazungumzaji asilia, na kazi ya baadaye ya tathmini inayozingatia ubadilishaji msimbo na ukusanyaji wa data na mafunzo kutoka kwa rasilimali kubwa kama vile matangazo ya redio kwa lugha zenye rasilimali chache, hasa za mdomo.

## Mapungufu

Muundo wa korasi ya Kunkado ulilenga kimakusudi uhalisi wa lugha ya Kibambara. Hasa, data inaakisi rejista ya kawaida na ya kisasa zaidi ya Kibambara inayozungumzwa, inayotambuliwa na vipengele vya asili vya mazingira ya mazungumzo ya asili (k.m., podikasti, vipindi vya televisheni, na midahalo). Vipengele hivi ni pamoja na ubadilishaji msimbo wa mara kwa mara, matumizi ya lugha ya mtaani yaliyoenea, na dosari za usemi za moja kwa moja za mara kwa mara—vipengele ambavyo sheria za msingi za mradi wa African Next Voices zilitulazimisha kuviondoa kutoka kwenye seti ya data. (Diarra et al., 2025a)

Majaribio yetu ya ASR yalionyesha kuwa changamoto hizi za ziada za lugha zinahitaji kiasi kikubwa zaidi cha data na uhandisi wa hali ya juu wa mifumo ili kufikia utendaji imara. Ingawa matangazo ya redio, katika eneo la Afrika Magharibi, yanawakilisha chanzo cha data kinachozalishwa kila siku na kisichokwisha kabisa, vikwazo vya rasilimali viliweka mipaka juhudi zetu za kuweka lebo hadi takriban masaa 40 pekee ndani ya mipaka ya mradi huu, tukitegemea tu ufadhili wa ndani ulio na kikomo.

Matokeo ya kusadikisha kutoka kwa tathmini ya kibinadamu yanaonyesha kuwa ufafanuzi na maendeleo endelevu kwenye data zaidi halisi kunaweza kuharakisha kwa kiasi kikubwa usambazaji wa programu za sauti za ulimwengu halisi zenye uaminifu wa hali ya juu kwa wasemaji wa Kibambara. Kwa siku zijazo, tunapendekeza mkakati wa kubuni seti ya data unaoendeshwa na jamii ambapo viwango vya ubora vinafafanuliwa kwa asili kwa ushiriki imara wa wasemaji wa asili.

## Shukrani

Tunataka kutoa shukrani zetu kwa Radio Benkouma, Mousso TV, ORTM na Radio Sahel FM kwa kushiriki kwa ukarimu nyaraka zao nasi na kuturuhusu kutoa data hiyo chini ya leseni ya programu huria.

## Maelezo

1 Seti kamili ya data imetolewa chini ya CC BY-SA 4.0 katika RobotsMali/kunkado kwenye HF

2 Bado tunatoa modeli zote zingine pamoja na alama zinazolingana za WER. hf.co/RobotsMali/models

3 Kumbuka kuwa, kwa sababu theluthi moja ya Nyana-Eval (mifano 15) inatokana na seti ya majaribio ya Kunkado, kuna makutano madogo kati ya seti hizo mbili za majaribio

## Marejeo

Alan W Black. 2019. Cmu wilderness multilingual speech dataset. In ICASSP 2019 - 2019 IEEE International Conference on Acoustics, Speech and Signal Processing (ICASSP), pages 5971-5975.

Brian DeRenzi, Anna Dixon, Mohamed Aymane Farhi, and Christian Resch. 2025. Synthetic voice data for automatic speech recognition in african languages. Preprint, arXiv:2507.17578.

Sebastien Diarra, Michael Leventhal, and Allahsera Auguste Tapo. 2022. Robotsmali griots speech dataset, and asr. https://github.com/robotsmali-ai/jeli-asr/.

Yacouba Diarra, Nouhoum Souleymane Coulibaly, Panga Azazia Kamaté, Madani Amadou Tall, Emmanuel Élisé Koné, Aymane Dembélé, and Michael Leventhal. 2025a. Dealing with the hard facts of low-resource african nlp. Preprint, arXiv:2511.18557.

Yacouba Diarra, Nouhoum Souleymane Coulibaly, and Michael Leventhal. 2025b. Cost analysis of human-corrected transcription for predominately oral languages. Preprint, arXiv:2510.12781.

Moussa Doumbouya, Lisa Einstein, and Chris Piech. 2021. Using radio archives for low-resource speech recognition: Towards an intelligent virtual assistant for illiterate users. In Proceedings of the AAAI Conference on Artificial Intelligence, volume 35.

Alex Graves. 2012. Sequence transduction with recurrent neural networks. Preprint, arXiv:1211.3711.

Alex Graves, Santiago Fernández, Faustino Gomez, and Jürgen Schmidhuber. 2006. Connectionist temporal classification: Labelling unsegmented sequence data with recurrent neural 'networks. In ICML 2006, volume 2006, pages 369-376.

Christian Huber and Alexander Waibel. 2025. Handling numeric expressions in automatic speech recognition. Preprint, arXiv:2408.00004.

Yasmin Moslem. 2024. Leveraging synthetic audio data for end-to-end low-resource speech translation. Preprint, arXiv:2406.17363.

Vineel Pratap, Andros Tjandra, Bowen Shi, Paden Tomasello, Arun Babu, Sayani Kundu, Ali Elkahky, Zhaoheng Ni, Apoorv Vyas, Maryam Fazel-Zarandi, Alexei Baevski, Yossi Adi, Xiaohui Zhang, Wei-Ning Hsu, Alexis Conneau, and Michael Auli. 2023. Scaling speech technology to 1,000+ languages. Preprint, arXiv:2305.13516.

Dima Rekesh, Nithin Rao Koluguri, Samuel Kriman, Somshubra Majumdar, Vahid Noroozi, He Huang, Oleksii Hrinchuk, Krishna Puvvada, Ankur Kumar, Jagadeesh Balam, and Boris Ginsburg. 2023. Fast conformer with linearly scalable attention for efficient speech recognition. Preprint, arXiv:2305.05084.

James Robert. 2018. Pydub: Manipulate audio with a simple and easy high level interface.

Andrew Rosenberg, Yu Zhang, Bhuvana Ramabhadran, Ye Jia, Pedro J. Moreno, Yonghui Wu, and Zelin Wu. 2019. Speech recognition with augmented synthesized speech. 2019 IEEE Automatic Speech Recognition and Understanding Workshop (ASRU), pages 996-1002.

Madani Amadou Tall. 2025. Analyse comparative humaine des modèles asr bambara de robotsmali.

Chara Tsoukala, Kosmas Kritsis, Ioannis Douros, Nikolaos Kokkas, Vasileios Arampatzakis, Vasileios Sevetlidis, Stella Markantonatou, and George Pavlidis. 2023. Asr pipeline for low-resourced languages: A case study on pomak. pages 40-45.

Ashish Vaswani, Noam Shazeer, Niki Parmar, Jakob Uszkoreit, Llion Jones, Aidan N. Gomez, Lukasz Kaiser, and Illia Polosukhin. 2017. Attention is all you need. Preprint, arXiv:1706.03762.

Valentin Feodosievich Vydrin. 2022. Vers un dictionnaire orthographique bambara. Mandenkan : Bulletin Semestriel d'Études Linguistiques Mandé, (68):59-82.

Hainan Xu, Fei Jia, Somshubra Majumdar, He Huang, Shinji Watanabe, and Boris Ginsburg. 2023. Efficient sequence transduction by jointly predicting tokens and durations. Preprint, arXiv:2304.06795.
