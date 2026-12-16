> Machine translation (sw) of "Eyaa-Tom 26, Yodi-Mantissa and Lom Bench: A Community Benchmark for TTS in Local Languages" by Bakoubolo Essowe Justin, Catherine Nana Nyaah Essuman, Messan Agbobli, Ahoefa Kansiwer, Eli Jean Doumeyan, Julie Pato, Notou Your Timibe, Emile KOGBEDJI Agossou, Guedela Bakouya, https://aclanthology.org/2026.africanlp-main.28/, licensed Creative Commons Attribution 4.0 International (https://creativecommons.org/licenses/by/4.0/). Translation by Ernst van Gassen (Arktos AI Lab), made with open models (fix-deepseek-v4-pro, fix-qwen3.5-397b, glossary, madlad-7b, opus-mt, qwen3.6-27b); checked against the original by automated review, and sentences with errors were replaced by another open-model translation; not reviewed by a human; changes were made.

## Eyaa-Tom 26, Yodi - Mantissa na Lom Bench: Kipimo cha Kijamii cha TTS katika Lugha za Kienyeji

Bakoubolo Essowe Justin, Catherine Nana Nyaah Essuman, Messan Agbobli, Ahoefa Kansiwer, Eli Jean Doumeyan, Julie Pato, Notou Your Timibe, Emile KOGBEDJI Agossou, Guedela Bakouya

**Taasisi**  
Justin E. Bakoubolo1 Catherine N. N. Essuman1 Messan Agbobli1,2  
Ahoefa Kansiwer1,2 Eli Jean DOUMEYAN1 Julie PATO1  
Notou Your Timibe1,3 Agossou1,4 Guedela Bakouya1,2 and al.  
1Umbaji, Lomé, Togo  
2University of Lomé, Togo  
3University of Kara, Togo  
4UCAO  


## Muhtasari

Tunawasilisha upanuzi wa kazi yetu ya awali kuhusu NLP ya lugha nyingi kwa lugha za Togo kwa kuanzisha seti mpya za data, mifano iliyoboreshwa, na kigezo cha tathmini kinachoendeshwa na jamii kwa ajili ya maandishi-hadi-usemi (TTS). Tunapanua korasi ya lugha nyingi ya Eyaa-Tom kwa data za ziada za usemi za rekodi zipatazo 26.9k (saa 30.9) katika lugha 10 za kienyeji, na tumejumuisha vipande 64.6k (saa 46.6) vya michango ya Mozilla Common Voice kwa ajili ya Adja, Nawdm, Mina, na Tem ili kuimarisha Utambuzi wa Usemi Kiotomatiki (ASR) na usanisi wa usemi. Tunaelezea kwa undani jinsi washiriki wa jamii - ikiwa ni pamoja na ushirikiano na mwandishi wa habari wa kitaifa wa TV - walisaidia kukusanya na kuthibitisha maandishi ya Kabyè na Kifaransa, na mfano wa fidia ya maadili. Tunaboresha mifano ya hali ya juu: OpenAI Whisper na faster-whisper, na mfano wa NLLB-200 wa Meta kwa tafsiri ya mashine katika lugha 11 (kupata alama 19.4 BLEU kwa Kifaransa→Ewe na alama 26.1 BLEU kwa Kabyè→Kifaransa). Tunatanguliza pia Lom Bench, benchmark ya kijamii ambapo wazungumzaji asilia hukadiria matokeo ya TTS, ikionyesha matokeo ya awali yenye matumaini katika Mina na Kifaransa kama lugha ya mawasiliano ya Togo ingawa data zaidi inahitajika. Tunatoa uchambuzi wa kulinganisha wa matokeo yetu na mifumo ya hivi karibuni ya lugha nyingi, ikiwa ni pamoja na Simba, ASR ya Omnilingual ya Meta, na UBC Toucan. Kazi yetu inasisitiza njia za vitendo na jinsi utafutaji wa data ya FAIR na ushiriki wa jamii unavyoweza kusukuma maendeleo endelevu ya NLP kwa lugha ambazo hazipati huduma ya kutosha.

## 1 Utangulizi

Togo ni nyumbani kwa lugha zaidi ya arobaini, ikiwa ni pamoja na lugha maarufu za Niger-Kongo kama vile Ewe, Kabyè, Tem (Kotokoli) na Adja, pamoja na Moba, Losso, Mina na nyingine. Licha ya umuhimu wao wa kitamaduni, lugha hizi bado hazijawakilishwa vya kutosha katika rasilimali za NLP: kuna korasi sambamba chache, seti za data za usemi au tafsiri zenye ubora wa juu na mifano ya usemi. Ukosefu huu wa data unazuia maendeleo ya teknolojia za ujumuishaji kwa ajili ya usambazaji wa habari, elimu, na upatikanaji. Kazi yetu ya awali YodiV3, ilichukua hatua ya kwanza kwa kutoa seti ya data ya Eyaa-Tom na mifumo ya msingi ya ASR/MT kwa lugha kumi za Togo na kuanzisha metriki ya Lom ili kutathmini utayari wa lugha (Bakoubolo et al., 2024).

Maendeleo ya hivi karibuni katika NLP ya lugha nyingi yanatoa fursa ya kufunga pengo hilo. Mradi wa No Language Left Behind (NLLB) wa Meta ulifunza modeli za tafsiri zinazofunika lugha 200 kwa kutumia Mchanganyiko wa Wataalamu wenye ufinyu (Team, 2022), na Massively Multilingual Speech (MMS) ilipanua modeli za sauti hadi zaidi ya lugha 1,000 kwa kutumia mafunzo ya awali ya kujisimamia (Pratap et al., 2023a). ASR ya Omnilingual inapanua zaidi wigo wa ASR hadi lugha 1,600 kwa kuchanganya rasilimali za umma na data zilizotolewa na jamii na kuongeza hadi vigezo 7B (Keren et al., 2025). Modeli za Toucan za Chuo Kikuu cha British Columbia zinaboresha LM kubwa zilizofunzwa awali ili kusaidia jozi 156 za lugha za Kiafrika na kuanzisha AfroLingua-MT (Elmadany et al., 2024), ikionyesha ubora wa juu wa tafsiri kwa lugha kama vile Ewè na Kabyè. Maendeleo haya yanaonyesha kwamba mifano ya rasilimali nyingi inaweza kubadilishwa kwa lugha zenye rasilimali chache inapoongezewa na data iliyoandaliwa kwa makini, lakini mara nyingi hupuuza lahaja za mitaa au kushindwa kunasa matamshi ya kikanda na majina sahihi.

Makala hii inawasilisha Yodi-Mantissa, sasisho kamili linalounganisha ukusanyaji wa data unaoendeshwa na jamii na kufidiwa, uboreshaji na tathmini inayozingatia binadamu. Tunapanua Eyaa-Tom kwa maandishi sambamba mapya na usemi uliorekodiwa, kuunganisha data ya Common Voice na korasi za ziada za lugha moja, na kuunda jukwaa la jamii ili kushirikisha wachangiaji kwa maadili. Tunaboresha modeli za NLLB, Whisper na TTS kwenye rasilimali hizi, tukifikia maboresho makubwa. Ili kutathmini usemi sintetiki, tunatumia kiwango cha Lom ambapo wazungumzaji asilia hukadiria matokeo ya TTS. Kazi yetu inasisitiza uwezo wa kuzalisha matokeo tena, maadili ya data na uchambuzi linganishi na miundo ya hivi karibuni (k.m., Omnilingual ASR, SimbaBench na Toucan). Tunatumaini kuonyesha njia ya vitendo kwa lugha zisizohudumiwa vya kutosha ili kufaidika kutokana na maendeleo ya kimataifa huku tukiweka sauti za wenyeji katikati.

## 2 Kazi Zinazohusiana

Utafiti wa lugha za Afrika umeongezeka kasi katika miaka ya hivi karibuni. Mipango inayoendeshwa na jamii kama Masakhane imewahamasisha watafiti kuunda seti za data na mifano kwa lugha nyingi za Afrika kupitia mbinu shirikishi. Kwa mfano, mradi wa Masakhane MT ulitengeneza viwango vya tafsiri kwa jozi kadhaa za lugha za Afrika, na MasakhaNER ya (Adelani et al., 2021) ilitoa data ya Utambuzi wa Huluki Zenye Majina (NER) kwa lugha 10. Juhudi hizi zinaonyesha nguvu ya ushirikiano wa wananchi, falsafa ambayo tumeikumbatia (Bakoubolo et al., 2024) kwa kuwashirikisha wataalamu wa lugha za mitaa na wafanyakazi wa kujitolea katika ukusanyaji na uthibitishaji wa data. Tafiti kama vile NLP nchini Kenya kama (Amol et al., 2024), na kwa lugha za Ethiopia kama (Tonja et al., 2023) zinaonyesha kuwa lugha nyingi za Afrika bado zinakabiliwa na uhaba mkubwa wa data na changamoto za kiufundi (k.mf. tahajia changamano, toni). Kazi yetu inafanana kwa dhamira, ikilenga lugha za Togo ambazo nyingi ni za familia ya lugha za Kiniger-Kongo (zenye mifumo ya toni) na zina rasilimali chache zaidi zilizopo. Kwa maarifa yetu, kabla ya (Bakoubolo et al., 2024) hakukuwa na kipimo kamili cha NLP au seti ya data iliyojitolea kwa lugha za Togo, na hivyo kuifanya korasi yetu iliyopanuliwa ya Eyaa-Tom kuwa rasilimali ya kwanza ya aina yake.

Ukusanyaji wa data shirikishi. Mradi wa Masakhane wa Nekoto et al. mwaka 2020 ulionyesha kwamba juhudi zinazoongozwa na jamii zinaweza kuzalisha seti za data za tafsiri na viwango vya upimaji kwa lugha zaidi ya thelathini za Afrika, na kuthibitisha uwezekano wa utafiti shirikishi. Sisi hujenga juu ya falsafa hiyo kwa kuwaandikisha wasemaji wenyeji kupitia Data Hub na kuwalipia michango yao.

Mifumo ya tafsiri ya lugha nyingi. Mradi wa NLLB wa Meta ulianzisha mfano wa MT wa lugha 200 kwa kutumia Mchanganyiko wa Wataalamu wenye milango michache na tathmini inayomlenga binadamu (Team, 2022). Toucan ya UBC inapanua kazi hii kwa kuboresha modeli kubwa za LM ili kuunda mfumo wa wingi-kwa-wengi unaofunika jozi 156 za lugha za Afrika (Elmadany et al., 2024).

Toucan hufunza kwenye benchmark ya AfroLingu-MT na inafikia utendaji imara kwenye jozi za lugha ikiwemo Kifaransa-Ewè na Kifaransa-Kabyè. Makala yetu inaboresha NLLB katika lugha kumi na moja za Togo na Kifaransa, ikitoa matokeo mapya ya tathmini na kulinganisha na mifumo iliyopo.

Vigezo vya Tathmini na Miundo ya Usemi ya Afrika Whisper ya Radford et al. (2022) na MMS ya Pratap et al. (2023b) ni mifumo mikubwa ya ASR iliyofunzwa kwa data yenye usimamizi hafifu. Whisper inasaidia takriban lugha 100 na inaweza kufanyiwa uboreshaji kwa usemi wenye lafudhi na majina sahihi, wakati MMS inapanua ufikiaji hadi zaidi ya lugha 1,000. ASR ya Omnilingual ya Meta inapanua wigo hadi lugha 1,600+ kwa kuongeza mafunzo ya awali ya kujisimamia hadi vigezo 7B na kujumuisha data inayotolewa na jamii (Keren et al., 2025). SimbaBench ya Elmadany na wenzake (2025) hutoa miundo bora ya kisasa ya usemi na vigezo vya upimaji katika lugha za Afrika. Vigezo hivi ni muhimu kwa ufuatiliaji wa maendeleo; katika muktadha wetu, tunakusanya vilevile Lom Bench ili kutathmini ubora wa TTS mfululizo. Kwa TTS, mfumo wa TTS wa kujifunza-meta wa Meta hufunza sauti kwa zaidi ya lugha 7,000 (Lux et al., 2024). Tunatumia Whisper na Faster-Whisper kwa ASR na tunalinganisha na MMS na Omnilingual ASR inapowezekana.

Juhudi nyingine inayojulikana ni kazi ya RobotsMali ya ASR ya Kibambara (Diarra et al., 2025), ambapo walikusanya saa 612 za usemi wa papo hapo katika Kibambara na kufunza mifano midogo kabisa kwa lugha hiyo ya mazungumzo. Utafiti wao wa "Hard Facts" unatoa miongozo ya vitendo kwa ajili ya ukusanyaji wa data za uwandani na umeonyesha kwamba uboreshaji pamoja na unukuzi unaohusisha binadamu unaweza kuleta upungufu mkubwa wa WER. Zaidi ya hayo, (Tapo et al., 2025) waliunda Bayelemabaga, korasi sambamba ya sentensi 47k za Kifaransa→Bambara, na kuonyesha kwamba kuongeza data zilizopo na data mpya zilizoratibiwa kunaweza kuboresha utendaji wa MT kwa +4.5 BLEU kwenye Bambara. Tunapata msukumo kutoka kwenye kazi hizi. Kama Bambara, lugha nyingi za Togo ni za mdomo kwanza na hufaidika kutokana na uratibu makini; na kama Simba, tunalenga tathmini pana ya kazi nyingi (inayojumuisha tafsiri, ASR, TTS, nk. kwa kila lugha). Miundo yetu bado si ya hali ya juu kama mifumo bora ya Simba au kisimbuzi cha vigezo bilioni 7 cha Omnilingual, lakini mbinu yetu ya uboreshaji na tathmini ya jamii husaidia kupunguza pengo kwa kesi zetu maalum za matumizi.

## 3 Seti za Data

## 3.1 Upanuzi wa Eyaa-Tom

Korasi iliyopo ya awali ina takriban masaa 8 ya data ya hotuba na sentensi 30k zinazolingana katika lugha kumi za Togo na Kifaransa (Bakoubolo et al., 2024). Seti ya data ya kazi ya awali ilitolewa kwa sehemu chini ya leseni ya programu huria. (Bakoubolo et al., 2025) Kwa ajili ya kazi hii, twapanua andiko na usemi. Kwa kushirikiana na mwandishi wa habari wa televisheni ya kitaifa, tunapanua kazi ya awali, kwa kukusanya na kuthibitisha maandishi ya Kabyè-Kifaransa katika maeneo kama vile habari na mawasiliano ya umma, kwa kuongeza zaidi ya jozi 3000 mpya za sentensi. Pia tulikusanya maandishi ya ziada ya kikoa maalum kwa ajili ya Ewè, Nawdm, Mina na lugha nyingine kutoka vyanzo vya hali ya hewa, huduma za afya na fedha. Kwa ujumla kila lugha sasa ina angalau sentensi mpya 5000 zinazolingana. Eyaa-Tom 26 sasa inajumuisha:

1. +2000 sentensi za tafsiri za NMT kwa Kabyè, Ewè, Nawdem, Lama

2. +5000 sentensi za tafsiri za NMT kwa Tem, Mina

Kwa usemi, tuliandaa kampeni za kurekodi kwenye Yodi Data Hub yetu. Wachangiaji walirekodi maingizo katika lugha zao za asili na Kifaransa. Kupitia lugha kumi tulikusanya rekodi 26,909 zilizothibitishwa zenye jumla ya masaa 30.9. Picha 1 inaonyesha usambazaji wa urekodi kwa lugha; Nawdm ina saa nyingi zaidi (8.6h), wakati Ewè, Adja, Bassar, Mina, Kabyè, Lamba na Moba kila moja ilichangia saa 2-5.

p03-01.png

Picha 1: Idadi ya rekodi na jumla ya masaa kwa lugha katika korasi ya usemi ya Eyaa-Tom iliyopanuliwa. Nguzo zinaonyesha idadi ya rekodi (mhimili y), zikiwa na lebo za masaa juu ya kila nguzo (k.m., 8.6 h kwa Nawdm). Jumla ya rekodi kwa lugha zote ni 26,909 (30.9 h).

## 3.2 Mozilla Common Voice na Maandishi ya Lugha Moja

Ili kuongeza data yetu ya mafunzo ya sauti, tuliingiza rekodi zilizothibitishwa kutoka kwa Mozilla Common Voice kwa lugha nne za Togo: Adja (Foundation, 2025a), Nawdm (Foundation, 2025c), Mina (Foundation, 2025d) na Kotokoli (Foundation, 2025b). Kupitia kampeni za jamii zilizoandaliwa na timu yetu na Mozilla, lugha hizi kwa pamoja zilichangia vipande 64,580 (saa 46.6) (Ardila et al., 2020), kwa wastani wa urefu wa kipande cha sekunde 2.6. Picha 2 inafafanua usambazaji wa masaa na vipande kwa kila lugha. Data hii ya hotuba inatoa wigo safi wa kiakustika na inakamilisha rekodi za korasi iliyopo zenye tofauti zaidi.

p03-02.png

Kielelezo 2: Michango ya Common Voice kwa lugha za Togo. Kila nguzo inaonyesha jumla ya masaa (lebo ya juu) na idadi ya vipande vilivyothibitishwa vilivyokusanywa. Adja, Nawdm, Mina na Kotokoli zinatoa jumla ya masaa 46.6 (vipande 64,580).

## 3.3 Jukwaa la Yodi Data Hub

Yodi Data Hub ni jukwaa letu la mtandaoni kwa ajili ya kukusanya sauti na maandishi kwa malipo ya haki. Kielelezo 3 kinaonyesha kiolesura. Wachangiaji huingia, kuchagua lugha yao na kusoma au kutafsiri maingizo. Kila kipindi cha kurekodi huonyesha maendeleo na hutoa chaguo la kuongeza tafsiri za Kifaransa wakati ambapo hazikupatikana. Vipande vilivyotumwa huingia kwenye foleni ya uthibitisho ambapo wanaojitolea wengine huthibitisha matamshi na unukuzi. Mfumo wa tuzo hutoa pointi kwa ajili ya kurekodi na kuthibitisha, na washiriki wanaweza kuomba malipo wanapofikia kiwango fulani. Dashibodi inaonyesha takwimu za jumla za korasi (mfano, klipu 60,650 zilizokusanywa, wachangiaji 415 kutoka nchi sita) na ramani ya usambazaji wa wachangiaji. Ushiriki wa kimaadili unasisitizwa kupitia sera inayoonekana ya data na makubaliano ya mtumiaji.

p04-01.png

Kielelezo 3: Picha za skrini za Data Hub yetu. Juu: kiolesura cha kurekodi kinachoonyesha ingizo la Kabyè, kitufe cha kurekodi na upau wa maendeleo. Kati: menyu ya mchangiaji kufuatilia michango na kuomba malipo. Chini: dashibodi inayotoa muhtasari wa klipu zilizokusanywa, idadi ya wachangiaji, lugha zinazotumika na usambazaji wa kijiografia.

## 4 Mbinu

## 4.1 Utambuzi wa Usemi wa Kiotomatiki

Tulichagua Whisper ya (Radford et al., 2022) kama msingi wetu wa ASR kwa sababu ya utendaji wake imara wa lugha nyingi. Tulitathmini modeli ndogo iliyopo tayari kwenye Kifaransa chenye lafudhi ya Togo, kisha tukaifanyia marekebisho maalum kwa mchanganyiko wa saa 8 za Kifaransa chenye lafudhi, zikiwemo nakala za maandishi zilizopokelewa kutoka kwa waandishi wa habari, na tukatumia mbinu hiyohiyo kwa seti ya data ya Mozilla lakini kwa MMS-1b kwa kulinganisha. Uboreshaji ulitumia Adam kwa kiwango cha kujifunza cha 1e-5 kwa epoki 3. Tulisambaza pia modeli kwa kutumia Faster-Whisper, injini ya makisio iliyoboreshwa inayofanya kazi karibu kwa wakati halisi kwenye CPU. Kiwango cha makosa ya maneno (WER), kiwango cha makosa ya herufi (CER) na mtihani wa kutambua majina sahihi vilihesabiwa.

## 4.2 Utafsiri wa Mashine

Tulifanya uboreshaji wa pande mbili kwa mfumo wa NLLB-medium wenye vigezo 600M kwenye korasi yetu ya lugha kumi na moja zinazolingana (lugha kumi za ndani pamoja na Kifaransa). Kila seti ya data ilikuwa na jozi ya sentensi ya awali ya takriban 5000, ambazo ziliongezwa kwa transliteresheni na uondoaji diakritiki ili kuunda takriban jozi 14,000 za sentensi kwa uboreshaji kwa mgawanyiko wa mafunzo-majaribio wa 80/20, kiwango cha kujifunza cha 3e-5 kilichofanywa kwa epoki 8. Tathmini ilitumia BLEU na METEOR kwenye seti za majaribio zilizohifadhiwa kwa kila mwelekeo wa jozi ya lugha. Tunalinganisha matokeo yetu na NLLB ya msingi na modeli ya tafsiri ya Toucan ya UBC (Team, 2022; Elmadany et al., 2024) pale inapowezekana.

## 4.3 Text-to-Speech na Lom Bench

Kwa ajili ya TTS, tulifanya majaribio na vifaa viwili vya zana: sauti zilizofunzwa awali za MMS za Meta na Simba (Elmadany et al., 2024).

Tumeanzisha Lom Bench, jukwaa la tathmini ya jamii iliyounganishwa katika Data Hub yetu 3.3. Tunarekodi Alama za Maoni ya Wastani (MOS) zilizorekebishwa kwa mazingira yenye rasilimali chache na kukusanya unukuzi za uelewekaji kutoka kwa watumiaji kulingana na vigezo fulani; Ubora, Uasilia, na Matamshi. Jukwaa kwa sasa linaunga mkono lugha ya Mina na Kifaransa kinachotumika kama lingua franca nchini Togo. Tathmini bado inaendelea kwa lengo la kuthibitisha na idadi kubwa ya wasemaji wa asili, na takriban wataalamu 10 na washiriki wa jamii ambao wamepima ubora wa TTS hadi sasa.

## 5 Tathmini

## 5.1 Matokeo ya ASR

Jedwali 1 linaelezea WER na CER kwenye seti za majaribio za Kifaransa ya Togo na lugha nyingine za Togo, pamoja na usahihi kwenye orodha ya majina sahihi. Uboreshaji wa Whisper unapunguza WER kutoka 50% hadi 10% kwenye Kifaransa. Utambuzi wa majina sahihi huboreshwa kutoka 18% hadi 68% baada ya uboreshaji. Faster-Whisper inatoa usahihi sawa lakini makisio ya haraka zaidi.

## 5.2 Matokeo ya MT

Jedwali 2 orodhesha alama za BLEU/METEOR kwa tafsiri kati ya Kifaransa na kila lugha ya ndani. Modeli yetu iliyoboreshwa inafikia 19.4 BLEU na 0.45 METEOR kwa Kifaransa→Ewè na 24.8 BLEU / 0.53 METEOR kwa Ewè→Kifaransa. Kabyè→Kifaransa inafikia 26.1 BLEU. Matokeo ya Adja, Tem (Kotokoli), Moba na lugha zingine ni ya chini (9-14 BLEU), ikionyesha seti zao ndogo za mafunzo. Kwa ujumla, uboreshaji unatoa uboreshaji wa kiasi wa 50-60% ikilinganishwa na NLLB ya msingi. Tunalinganisha na matokeo yaliyoripotiwa na Toucan ambapo yanapatikana (Elmadany et al., 2024); matokeo yetu ya Ewè na Kabyè ni ya ushindani ingawa Toucan inapata faida kutokana na data kubwa ya mafunzo na ukubwa wa mfano.

p05-01.png

Jedwali 1: Utendaji wa ASR kutoka ripoti zilizotolewa. Kwa Umbaji/Eyaa-Tom (Whisper), WER na CER zimeripotiwa. Kwa Mina/Adja/Kotokoli/Losso (MMS), WER pekee imeripotiwa katika ripoti (CER haikutolewa). Chini ni bora.

## 6 Maadili na Utawala wa Data

Tulifuata kanuni za maadili katika mradi huu wote. Wachangiaji wote walikubaliana na sera ya data inayoelezea madhumuni ya utafiti, haki za matumizi (CC-BY) na marufuku ya maudhui nyeti ya kibinafsi. Rekodi zilithibitishwa na angalau mzungumzaji mwingine mmoja kwa ajili ya udhibiti wa ubora. Washiriki wanapata alama kwa kurekodi, uthibitisho na tafsiri, zinazoweza kubadilishwa kwa malipo madogo, kuhakikisha malipo sawa. Mfumo wa data unatoa takwimu za wazi na viashiria vya maendeleo, na kuhamasisha uwajibikaji. Tunajitahidi kuweka uwiano wa upatikanaji wa wazi na umiliki wa jamii, unaohakikishiwa na mfumo wa Leseni ya Nwulite Obodo (NOODL).

## 7 Hitimisho

Yodi-Mantissa inaboresha rasilimali na mifano ya NLP kwa lugha za Togo kwa kuchanganya ukusanyaji wa data unaongozwa na jamii, uboreshaji modeli na tathmini shirikishi. Tulipanua korasi iliyopo ya lugha nyingi, tuliunganisha Common Voice na maandishi ya lugha moja, na tulitekeleza jukwaa la michango la FAIR na la maadili. Miundo yetu iliyorekebishwa ya NLLB na Whisper inatoa utendaji bora wa tafsiri na ASR, na sauti zetu za majaribio za TTS zinaonyesha uwezekano wa usanisi wa Mina. Utangulizi wa Lom Bench unatoa njia mpya ya kutathmini usemi sintetiki na wazungumzaji asilia. Tunalinganisha Yodi-Mantissa na mifumo ya lugha nyingi ya kisasa zaidi na kuangazia usaidianaji.

## 8 Mipaka na Kazi ya Baadaye

Sehemu ya TTS ya kazi hii bado iko katika hatua zake za awali, na hivyo hatutoi maelezo yoyote kuhusu upande wa tathmini kama ilivyofanywa na njia nyingine. Kazi ya kina juu ya tathmini ya mbinu ya TTS ikiwa ni pamoja na MOS itapatikana katika machapisho ya baadaye.

Kazi ya siku zijazo itapanua wigo hadi kwenye mbinu ya TTS, lugha zaidi, kuimarisha vipimo vilivyopo kwa toleo jipya la seti ya data, kutoa vipimo kwa seti nyingine za data zilizopo, kuweka benchmark kwa miundo ya lugha za Afrika na kuendelea kuboresha Lom Bench. Tunatumaini seti zetu za data wazi, mifano na benchmark zitasaidia maendeleo ya AI yenye ujumuishaji kwa lugha zenye rasilimali chache na kuhamasisha miradi inayofanana yenye msingi wa jamii duniani kote.

p06-01.png

Jedwali 2: Alama za BLEU na METEOR kwa jozi za lugha za Kifaransa na lugha za ndani. Uboreshaji wa NLLB kwenye data ya Yodi V3.1 hutoa uboreshaji mkubwa ikilinganishwa na modeli ya msingi. Ewè na Kabyè hupata alama za juu zaidi, wakati lugha zenye data ya mafunzo kidogo (k.mf., Mina na Konkomba) zinaendelea kuwa changamoto.

p06-02.png

Jedwali 3: Ulinganisho wa kina wa mifumo ya lugha nyingi inayofunika lugha za Togo (Ewe na Kabyè). Vipimo vinajumuisha WER (Kiwango cha Makosa ya Maneno), CER (Kiwango cha Makosa ya Herufi), na BLEU (ubora wa MT). Simba, NLLB, na Toucan hutoa alama za BLEU zilizochapishwa kwa Ewe/Kabyè; MMS huripoti WER/CER kwa usemi; YodiV3.1 inasaidia maandishi na usemi lakini inabaki kuwa ya umiliki.

## Marejeo

David Ifeoluwa Adelani, Jade Abbott, Graham Neubig, Daniel D'souza, Julia Kreutzer, Constantine Lignos, Chester Palen-Michel, Happy Buzaaba, Shruti Rijhwani, Sebastian Ruder, Stephen Mayhew, Israel Abebe Azime, Shamsuddeen Muhammad, Chris Chinenye Emezue, Joyce Nakatumba-Nabende, Perez Ogayo, Anuoluwapo Aremu, Catherine Gitau, Derguene Mbaye, and 42 others. 2021. Masakhaner: Named entity recognition for african languages. In Transactions of the Association for Computational Linguistics, volume 9, pages 167-184. MIT Press.

Cynthia Jayne Amol, Everlyn Asiko Chimoto, Rose Delilah Gesicho, Antony M. Gitau, Naome A. Etori, Caringtone Kinyanjui, Steven Ndung'u, Lawrence Moruye, Samson Otieno Ooko, Kavengi Kitonga, Brian Muhia, Catherine Gitau, Antony Ndolo, Lilian D. A. Wanzare, Albert Njoroge Kahira, and Ronald Tombe. 2024. State of nlp in kenya: A survey. Preprint, arXiv:2410.09948.

Rosana Ardila, Megan Branson, Kelly Huang, Will Wang, and 1 others. 2020. Common voice: A massively-multilingual speech corpus. In Proceedings of the 12th Language Resources and Evaluation Conference. Describes the Mozilla Common Voice corpus, a crowdsourced dataset of read speech across many languages.

Justin E. Bakoubolo, Catherine Nana Nyaah Essuman, Messan Agbobli, Ahoefa Kansiwer, Kpona Sekpane Kpatika, Notou Your Timibe, Agossou, Guedela Bakouya, Bruno Koukoudjoe, and Samuel Kossi Mawouena Afola. 2025. Eyaa-tom: A multidomain parallel corpus for togolese languages. https://huggingface.co/datasets/Umbaji/Eyaa-Tom.GitHub/Hugging Face repository.

Justin E. Bakoubolo, Catherine Nana Nyaah Essuman, Messan Agbobli, Ahoefa Kansiwer, Kpona Sekpane Kpatika, Notou Your Timibe, and 1 others. 2024. YodiV3: NLP for togolese languages with Eyaa-Tom dataset and the Lom metric. In Proceedings of the 2024 International Conference on Computational Linguistics. Introduces the Eyaa-Tom dataset for multiple Togolese languages, baseline ASR/MT models, and the Lom metric for assessing language readiness.

Sebastien Diarra, Allahsera Auguste Tapo, Nouhoum Coulibaly, Seydou Diallo, Christopher M Homan, Mamadou K Keita, and Michael Leventhal. 2025. Gaife: Using genai to improve literacy in low-resourced settings. In Findings of the Association for Computational Linguistics: NAACL 2025, pages 442-456. Association for Computational Linguistics.

AbdelRahim Elmadany, Ife Adebara, and Muhammad Abdul-Mageed. 2024. Toucan: Many-to-many translation for 150 african language pairs. In Findings of the Association for Computational Linguistics: ACL 2024, pages 13189-13206. Introduces Cheetah pretraining and fine-tunes it to create Toucan, a multilingual translation model covering 156 African language pairs including Ewè and Kabyè; describes the AfroLingu-MT benchmark.

AbdelRahim Elmadany, Ife Adebara, Stéphane Clemens, Geoffrey Bate, Michael Auli, and Muhammad Abdul-Mageed. 2025. Voice of a continent: Simba - mapping africa's speech technology frontier. In Proceedings of the 2025 Conference on Empirical Methods in Natural Language Processing. Presents SimbaBench and the Simba family of speech models for African languages, setting state-of-the-art results across ASR and TTS tasks.

Mozilla Foundation. 2025a. Common voice scripted speech 24.0 - adja (ajg). https://datacollective.mozillafoundation.org/datasets/cmj8u3orn000hnxxbz6440x52. Mozilla Data Collective, CC0 license.

Mozilla Foundation. 2025b. Common voice scripted speech 24.0 - kotokoli (kdh). https://datacollective.mozillafoundation.org/datasets/cmj8u3paz00d9nxxb5gc0lfgm. Mozilla Data Collective, CC0 license.

Mozilla Foundation. 2025c. Common voice scripted speech 24.0 - losso (nmz). https://datacollective.mozillafoundation.org/datasets/cmj8u3pk800jlnxxbz1hvhe7u. Mozilla Data Collective, CC0 license.

Mozilla Foundation. 2025d. Common voice scripted speech 24.0 - mina (gej). https://datacollective.mozillafoundation.org/datasets/cmj8u3p4p0091nxxb1nbd3uzd. Mozilla Data Collective, CC0 license.

Gil Keren, Artyom Kozhevnikov, Yen Meng, Christophe Ropers, Matthew Setzler, Skyler Wang, Ife Adebara, Michael Auli, Can Balioglu, Kevin Chan, and 1 others. 2025. Omnilingual ASR: Open-source multilingual speech recognition for 1600+ languages. arXiv preprint arXiv:2511.09690. Introduces Omnilingual ASR, a 7B-parameter encoder-decoder ASR system that covers over 1,600 languages by combining public and community-sourced data, enabling communities to add new languages with limited data.

Hannes Lux, Daniel Eonghin, John Peters, Marcella Cornia, Antje Kruger, Sebastian Müller, and 1 others. 2024. Meta learning text-to-speech synthesis in over 7000 languages. In Proceedings of the 35th International Conference on Neural Information Processing Systems. Presents a meta-learning approach to train TTS models across 7,000+ languages, enabling zero-shot synthesis and releasing code and data.

Wilhelmina Nekoto, Vukosi Marivate, Carel Van Niekerk, Oluwafemi Fagbohungbe, Kabelo Mohale, René Niyongabo, Malte Onyango, and 1 others. 2020. Participatory research for low-resource machine translation: A case study of african languages. In Proceedings of the 58th Annual Meeting of the Association for Computational Linguistics. Highlights the Masakhane initiative and demonstrates the feasibility of participatory MT research for African languages.

Vineel Pratap, Jacob Kahn, Qiantong Xu, Pasquale Tomasello, Tatiana Likhomanenko, Awni Hannun, Wei-Ning Hsu, Michael Auli, Vitaly Liptchinsky, and Gabriel Synnaeve. 2023a. Massively multilingual speech. Preprint, arXiv:2305.13516.

Vineel Pratap, Kaushik Ram Sadagopan, Jean Maillard, Peter Liu, Michael Auli, and 1 others. 2023b. Scaling speech technology to 1,000+ languages. In Proceedings of Interspeech 2023. Presents the Massively Multilingual Speech project, building ASR and TTS models for over 1,000 languages using self-supervised pretraining and Bible readings.

Alec Radford, Jong Wook Kim, Christopher Hallacy, Rachel McDowell, Aditya Ramesh, Gabriel Lawson, Jeff Clark, Chris Krueger, Alejandro Jay, Girish Prabhu, and 1 others. 2022. Robust speech recognition via large-scale weak supervision. OpenAI Technical Report. Introduces Whisper, a multilingual ASR model trained on 680,000 hours of weakly supervised data.

Allahsera Auguste Tapo, Nouhoum Coulibaly, Seydou Diallo, Sebastien Diarra, Christopher M Homan, Mamadou K Keita, and Michael Leventhal. 2025. Gaife: Using genai to improve literacy in low-resourced settings. In Findings of the Association for Computational Linguistics: NAACL 2025, pages 442-456. Association for Computational Linguistics.

NLLB Team. 2022. No Language Left Behind: Scaling human-centered machine translation. In Proceedings of the 2022 Conference of the North American Chapter of the Association for Computational Linguistics. Introduces a 200-language translation model using sparsely gated mixture-of-experts and evaluates it on the FLORES benchmark.

Atnafu Lambebo Tonja, Tadesse Destaw Belay, Israel Abebe Azime, Abinew Ali Ayele, Moges Ahmed Mehamed, Olga Kolesnikova, and Seid Muhie Yimam. 2023. Natural language processing in ethiopian languages: Current state, challenges, and opportunities. Preprint, arXiv:2303.14406.
