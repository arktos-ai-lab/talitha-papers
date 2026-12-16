> Machine translation (sw) of "Where Are We at with Automatic Speech Recognition for the Bambara Language?" by Seydou Diallo, Yacouba Diarra, Mamadou K. Keita, Panga Azazia Kamaté, Adam Bouno Kampo, Aboubacar Ouattara, https://aclanthology.org/2026.africanlp-main.26/, licensed Creative Commons Attribution 4.0 International (https://creativecommons.org/licenses/by/4.0/). Translation by Ernst van Gassen (Arktos AI Lab), made with open models (fix-deepseek-v4-pro, fix-qwen3.5-397b, glossary, madlad-7b, opus-mt, qwen3.6-27b); checked against the original by automated review, and sentences with errors were replaced by another open-model translation; not reviewed by a human; changes were made.

## Tunaenda Wapi Tukitambua Lugha ya Bambara kwa Njia ya Automatiki?

Seydou Diallo, Yacouba Diarra, Mamadou K. Keita, Panga Azazia Kamaté, Adam Bouno Kampo, Aboubacar Ouattara

**Taasisi**  
Seydou Diallo1,4,5, Yacouba Diarra1,2, Mamadou K. KEITA1,3,  
Panga Azazia Kamaté1,2, Adam Bouno Kampo1, Aboubacar Ouattara4  
1MALIBA-AI  
2RobotsMali AI4D Lab  
3Rochester Institute of Technology  
4DJELIA  
5Dakar American University of Science and Technology

## Muhtasari

Makala hii inatoa vigezo vya kwanza vya kupima utambulisho wa mazungumzo ya moja kwa moja (ASR) katika lugha ya Bambara, kwa kutumia saa moja ya maandishi ya katiba ya Mali yaliyorekodiwa kwa kitaalamu. Iliundwa kama seti ya kumbukumbu iliyodhibitiwa chini ya hali ya karibu ya sauti na lugha, kigezo kilitumiwa kutathmini mifano 37, kuanzia mifumo iliyofundishwa na Bambara hadi mifano ya kibiashara ya kiwango kikubwa. Matokeo yetu yanaonyesha kuwa utendaji wa ASR wa sasa bado uko chini sana ya viwango vya utekelezaji katika eneo la rasmi lenye mipaka; mfumo uliofanya vizuri zaidi kwa mujibu wa Kiwango cha Hitilafu ya Maneno (WER) ulifikia 46.76% na Kiwango cha Hitilafu ya Herufi (CER) bora cha 13.00% kiliwekwa na mfumo mwingine, wakati mifumo kadhaa maarufu ya lugha nyingi ilizidi WER ya 100%. Hata hivyo, matokeo haya yanadokeza kwamba mafunzo ya awali ya lugha nyingi na ukubwa wa mfano peke yake hayatoshi kwa lugha ambazo hazijawakilishwa ipasavyo. Zaidi ya hayo, kwa sababu seti hii ya data inawakilisha hali bora ya aina iliyorahisishwa na rasmi zaidi ya Kibambara kinachozungumzwa, takwimu hizi bado hazijapimwa dhidi ya mazingira ya vitendo na ya ulimwengu halisi. Tunatoa kiwango cha kulinganisha na ubao wa alama wa umma unaoungana nalo ili kuwezesha tathmini wazi na utafiti wa baadaye katika teknolojia ya hotuba ya Kibambara.

## 1 Utangulizi

Automatic Speech Recognition (ASR) kwa ajili ya Bambara imeona kuongezeka kwa maslahi katika miaka mitatu iliyopita. Tangu kutolewa kwa Jeli-ASR mwaka 2022 (Diarra et al., 2022), seti ya kwanza ya data ya ASR ya wazi kwa lugha, mifano mingi na seti za data zimeibuka kutoka maabara za utafiti na mipango ya jamii. Hata hivyo, ukuaji huu wa haraka unaleta wasiwasi kuhusu ubora na utumiaji, wasiwasi ambao hauwezi kushughulikiwa bila tathmini ya kiwango.

Ubora, linapokuja suala la lugha za Afrika zenye rasilimali chache, ni kitu cha mijadala mikali miongoni mwa jamii ya NLP ya Afrika kutokana na aina ya lahaja, mifumo ya kuandika, na viwango (Hussen et al., 2025), lakini pia utata wa uzushi wa mawasiliano kati ya lugha za Afrika na lugha za magharibi, yaani kubadilisha nambari.

Kwa kuwa Kiwango cha Hitilafu ya Maneno (WER) kinatumika tu tunapofafanua na kupima ubora wa seti ya tathmini tayari, ubora unamaanisha nini kwa mtu yeyote, baadhi ya watafiti wanapendekeza kutumia tathmini ya binadamu na wasemaji asilia (Lau et al., 2025; Tall, 2025). Hata hivyo, mchakato huu unachukua muda na ni ghali, zaidi ya hayo, vipimo vya umbali wa hariri kama WER au Kiwango cha Hitilafu ya Herufi (CER) bado vinafaa kwenye benchimaki iliyochaguliwa na sanifu.

Hata hivyo, hakuna kiwango cha kurejelea kama hicho kilichopo kwa ajili ya kutathmini mifumo ya ASR ya Kibambara, na mifumo mingi iliyotolewa kwa uhuru inaripoti thamani za WER na CER kwenye seti za majaribio za ndani. Ili kutatua tatizo hili na kutoa seti ya majaribio ya marejeleo, tunachapisha kiwango cha kwanza cha ASR cha Kibambara na ubao wa nyota lenye transcriptions zilizothibitishwa na wataalamu.

Kadiri mipango ya ukusanyaji wa data kwa ajili ya lugha za Afrika inavyoongezeka, mara nyingi ikiwa na kanuni kali za kukamata lugha na muktadha rahisi, kama vile kutokuwa na slang, kutokuwa na kubadilisha kodhi, kutokuwa na kelele za nyuma n.k, tumeelekeza benchimki hii ya kwanza kuwakilisha toleo "safi" sawa la lugha ya Bambara. Matokeo duni ya tathmini ya mifano iliyofundishwa kwa lugha ya kisasa na inayopatikana zaidi ya Bambara (angalia sehemu ya 3) yanaleta maswali kuhusu uwakilishi na utumiaji wa lugha iliyorahisishwa kwa maombi ya ulimwengu halisi ambapo data ya asili mara nyingi hujumuisha kelele, masharti yasiyo rasmi, na mabadiliko ya kanuni. Kwa hiyo, tunatarajia kwamba benchmark hii itakuwa miongoni mwa seti ngumu zaidi za majaribio kwa mifumo ya sasa ya Bambara ASR, ikijumuisha kikoa maalumu na rasmi sana, na tunabishania tafsiri yake kama seti ya majaribio ya kumbukumbu kwa Kibambara safi.

p02-01.png

Kielelezo 1: Models pamoja utendaji juu ya Bambara Benchmark. Chini ni bora.

## 2 Tabia za Benchmark

Toleo hili la kwanza la seti ya tathmini linajumuisha masaa 1 ya kurekodi toleo la tafsiri ya kitaalamu ya katiba ya Mali, iliyotafsiriwa na kurekodiwa na Idara ya Kitaifa ya Elimu isiyo rasmi na Lugha za Kitaifa (DNENF-LN) chini ya hali ya studio, ikionyesha sauti moja ya kiume ya mtu mzima.

Kwa mada ya maandishi ya kisheria ya kwanza ya Mali, seti ya data ina maneno rasmi na mbalimbali sana yanayoelezea vipengele vingi vya utaratibu wa jamii ya Mali, sheria, taasisi, haki na majukumu, yote yakiandikwa kwa herufi za Kilatini za Kibambara kwa kutumia tahajia sanifu na bila kubadilisha lugha. Habari hizo pia zina maana ya tarakimu, kwa kuwa katiba ina makala 191 kufikia Julai 2023, 160 kati yazo zikionyeshwa waziwazi katika rekodi, hususani katika namna za maandishi.

Tulifanya ugawaji wa mkono na usawazishaji wa sauti na maandishi kwa kutumia programu ya Audacity (Audacity Team, 2024). Kisha tulifanya hatua ya mwisho ya uhakiki wa ubora ambapo matamshi yaliyosawazishwa yalipitiwa ili kurekebisha tofauti zilizotokana na asili ya usemi wa kusoma (READ) wa korasi, hasa kushughulikia matukio ambapo mzungumzaji alieleza kwa maneno mengine au kufasiri maandishi badala ya kutoa usomaji halisi. Mchakato huu ulisababisha maneno 500 ya sauti yenye urefu tofautitofauti kuanzia ms 600 hadi sekunde 46, na muda wa wastani wa sekunde 7.57. Kutokana na utofauti huu, vigezo hivi vinalenga kupima uwezo wa mifano katika uandishi wa fomu fupi na fomu ndefu.

Tulihesabu Uwiano wa Ishara kwa kelele (SNR) kama makadirio ya usafi wa sauti wa kiwango cha kumbukumbu (thamani ya juu ni bora). Tulitumia utekelezaji na mipaka ya uainishaji inayotegemea utambuzi wa shughuli ya sauti sawa na Diarra et al. lakini tulihesabu SNR kwenye maneno yaliyogawanyika, kwa sababu rekodi asilia ina sifa za muziki wa mpito na kimya marefu ambavyo vingepunguza usahihi wa makadirio kwa sababu sehemu yoyote isiyo ya mazungumzo inachukuliwa kwa makadirio ya Nguvu ya Kelele katika utekelezaji huu (Diarra et al., 2025; Vondrasek and Pollák, 2005). Tunaendelea kuweka sehemu 8 za kimya/muziki hizi katika kipimo cha mwisho ili kujaribu uthabiti wa mifumo, hasa mwelekeo wa "kuchanganya" tokeni kadiri kimya kinavyoenea wakati hakuna mazungumzo yoyote. Jedwali 1 inaonyesha usambazaji wa SNR kwa vipande 492 vilivyobaki vya mazungumzo.

p03-01.png

Jedwali 1: Usambazaji wa maneno ya sauti kwa kulingana na kategoria ya Uwiano wa Ishara kwa kelele.

Tunaona kwamba asilimia 99 ya maneno hayo yameorodheshwa kuwa hayana kelele. Hii ni hatua muhimu kwa tafsiri ya matokeo yetu: benchmark hii inawakilisha karibu-optimal acoustic hali. Utekelezaji wowote wa uzalishangaji utakabiliwa na ubora wa sauti unaogusa changamoto kubwa zaidi, kwa hivyo matokeo haya yanapaswa kutafsiriwa kwa uangalifu kulingana na asili maalum ya seti ya majaribio ya marejeleo na usafi wake wa akustiki.

## 3 Ubao wa Kiongozi na Matokeo ya Mifumo ya ASR ya Bambara Iliyofunguliwa

Tumeshaa mifumo 37 ya ASR inayopatikana kwa umma kwenye benchmark yetu, ikiwa ni pamoja na mifumo ya ASR ya lugha moja, mifumo ya milugha yenye usaidizi wa Kibambara, na mifumo ya biashara ya ASR ya kiwango kikubwa. Jedwali 2 linaonyesha orodha kamili ya viongozi iliyopangwa kwa wastani uliopimwa wa alama za WER na CER (50% WER + 50% CER). Ulinganisho huu sawa unaakisi msimamo usio na upendeleo ambao hauhimizi usahihi wa kiwango cha maneno wala wa kiwango cha herufi, tukichukulia yote mawili kuwa na habari sawa kwa kushughulikia ubora wa uandishi. Tunakubali kuwa uzito bora unaweza kutegemea mahitaji ya matumizi ya baadaye; kwa mfano, programu zinazohisi usahihi wa maana zinaweza kumpa kipaumbele WER, huku zile zinazoridhika na makosa ya mipaka ya maneno zikifurahia CER. Ili kutatua hili, orodha yetu ya viongozi inayopatikana kwa umma inaruhusu watumiaji kurekebisha uzito huu kulingana na mahitaji yao maalum, na tuna ripoti uchambuzi wa utegemezi chini ya uzito mbadala katika Jedwali 5. Tathmini zote zilifanyika kwa kutumia maandishi ya kawaida (maandishi madogo, hakuna alama za nyakati na nafasi nyeupe mfululizo) ili kuhakikisha ulinganisho wa haki kati ya mifano.

## 3.1 Tathmini

Ufunuo mkuu wa tathmini hii ni kwamba mifumo ya ASR ya Bambara ya siku hizi bado haijafikia viwango vinavyokubalika kwa kawaida vya ukoaji wa uzalishaji katika eneo la mwembamba lililowakilishwa katika seti yeti ya majaribio. Chini ya kipimo chetu cha tathmini kilichochanganywa, mfano ulio na kiwango cha juu zaidi unafikia kiwango cha makosa ya maneno cha 47.50%, ikionyesha karibu nusu ya maneno yote yameandikwa vibaya.

Kwa muktadha, mifumo ya ASR ya kiwango cha uzalishaji kwa lugha zenye rasilimali za kutosha kwa kawaida hufikia viwango vya makosa ya neno katika kiwango cha 5-15% (Nahabwe et al., 2025). Kwa hiyo, maonyesho ya sasa ya Bambara ASR yanabaki takribani asilimia 30-40 chini ya viwango hivi, yakidokeza pengo kubwa litakalohitaji maendeleo makubwa katika data, uigaji, na ukadiriaji ili kufungwa.

Lugha halisi ya Bambara inaleta changamoto zaidi: ubora wa simu au rekodi za mazingira, wasemaji wengi wenye lafudhi na lahaja tofautitofauti, ubadilishaji wa nambari za Kifaransa, maneno yasiyo rasmi, vifaa tofautitofauti vya kurekodi, na kelele za nyuma. Kwa hiyo, kigezo hiki hutoa ufahamu mdogo katika utendaji wa mifano hii na kweli naturalistic hotuba.

## 3.2 Model-Maalum Matokeo

Sisi kupata kwamba maalumu fine-tunes kutoka Djelia na RobotsMali kwa kiasi kikubwa outperform toleo yao ya msingi (parakeet, whisper) na mifano yote mengine kutoka mipango kubwa lugha nyingi.

Mifano ya lugha nyingi inaonyesha viwango vya juu vya makosa. Aina zote za OpenAI Whisper zilizotathminiwa zinaonyesha WER inayozidi 100%, ikionyesha kuwa mifano inazalisha vipashio msingi zaidi kuliko vilivyopo kwenye sauti ya marejeleo, hali ya halusinesheni. Muundo huu ni thabiti katika ukubwa wote wa mifano: whisper-tiny (112.72%), whisper-small (109.97%), whisper-medium (123.18%), whisper-large-v2 (106.84%), na whisper-large-v3 (121.06%). NVIDIA's Parakeet-tdt-0.6b-v3 (100.06% WER) na Canary-1b-v2 (111.64% WER) zinaonyesha tabia inayofanana.

Matokeo haya yanaendana na matokeo kwamba mifano ya ASR ya lugha nyingi inayopatikana sokoni inahitaji kubadilishwa kulingana na lugha husika ili kufanya vizuri katika lugha zisizowakilishwa vizuri (Nahabwe et al., 2025). Ni muhimu kutambua kwamba, ingawa lugha nyingi, matoleo ya msingi ya Whisper na Canary, pamoja na mifano ya Nvidia's monolingual Parakeet, iliyojumuishwa katika utafiti huu, haikujumuisha Bambara katika seti zao za mafunzo. Hata hivyo, kuyathibitisha yaliyotokana na uchunguzi huu iliruhusu kutoa dhana kwamba uzoefu mkubwa wa milugha nyingi unaweza kuongeza utendaji kwenye lugha za Kiafrika ambazo hazijachunguzwa na hazijawakilishwa vizuri kama vile Bambara kupitia kujifunza kwa usafirishaji. Kwa upande mwingine, utendaji bora zaidi kutoka kwa mifano ya Omnilingual ASR na MMS ya Meta inaonyesha kwamba hata kiasi kidogo cha data ya Bambara katika seti ya mafunzo inaweza kubadilisha sana takwimu hizi.

p04-01.png

Jedwali 2: Bambara ASR Benchmark Leaderboard. Combined Score = 0.5 × WER + 0.5 × CER. Matokeo ya chini yanaonyesha utendaji bora.

Kipimo cha mfano hakiwezi kulipia upungufu wa data. Familia ya omniASR ya Meta inatoa ufahamu juu ya athari za ukubwa. Mfano wa CTC wenye vigezo 7B (WER 74.65%) unafanya kazi vibaya kuliko toleo la LLM la vigezo 300M (WER 63.32%), na wote wawili wanafuata nyuma ya mifano ya soloni ya lugha moja yenye vigezo 114M (WER 48.32%).

Usahihi wa kiwango cha herufi unazidi usahihi wa kiwango cha neno. CER matokeo ni hasa bora kuliko WER katika mifano yote, na bora kufikia 13.00% (djelia / ASR-v1). Hii inapendekeza kwamba mifano inachukua mifano ya fonetiki kwa ufanisi zaidi kuliko mipaka ya neno na kamusi, mfano unaolingana na changamoto za lugha zenye utajiri wa mofolojia ambapo maneno ya mchanganyiko na agglutination ni ya mara kwa mara.

## 3.3 Uchambuzi wa Hitilafu kwa Njia ya Kina

Ili kuonyesha vizuri zaidi hali za kushindwa kwa mfano, tunatoa mifano inayowakilisha kutoka kwenye tathmini yetu.

Halusinesheni katika mifano ya lugha nyingi. Jedwali 3 linaonyesha halusinesheni kali katika mifano ya Whisper, ambapo matokeo yake huwa na hati zisizohusiana kabisa na Bambara.

p05-01.png

Jedwali 3: Halusinesheni katika mifano ya lugha nyingi: kuzalisha vipashio msingi kutoka kwa lugha tofauti, isiyo na uhusiano.

Makosa ya mipaka ya maneno na utata wa kimorfolojia. Jedwali 4 linaonyesha hali ambazo usahihi wa kiwango cha herufi ni wa juu lakini usahihi wa kiwango cha neno ni wa chini. Mtindo huu unaonyesha changamoto za mofolojia ya agglutinative ya Bambara, ambapo maneno ya mchanganyiko ni ya kawaida.

p05-02.png

Jedwali 4: Makosa ya mipaka ya maneno: CER ya chini lakini WER ya juu kutokana na ugawaji wa maneno mchanganyiko.

Kwa mfano, katika tamko 125, marejeleo yana muunganisho yɛrɛmahɔrɔya ("Uhuru/Ustawi"), ambayo mfumo wa MMS unagawanya kama yɛrɛma hɔrɔya, likiwa na tofauti ndogo sana kiwango cha herufi lakini likihesabiwa kama makosa mawili ya maneno. Vilevile, tamko 450 lina muunganisho: kiritigɛfanga ("nguvu ya mahakama") linakuwa kiritigɛ fanga. Tofauti hizi za ugawaji zinafafanua pengo kubwa kati ya CER (5.9%) na WER (85.7%).

Mtindo huu ambapo mifano inachukua mpangilio wa fonetiki kwa usahihi zaidi kuliko mipaka ya neno unaendana na changamoto zinazotolewa na lugha zenye utajiri wa mofolojia, ambapo agglutination na compounding hutokea mara kwa mara.

## 3.4 Unyeti kwa Uzito wa Vipimo

Ili kuelewa jinsi chaguo la kipimo kinavyoathiri mpangilio na tafsiri, tulichambua utendaji chini ya uzito tofauti wa WER na CER (Jedwali 5). Ingawa mpangilio wa jamaa unabadilika kidogo, uchunguzi wa msingi ni thabiti.

p05-03.png

Jedwali 5: Utendaji bora wa mfano chini ya vipimo tofauti vya WER/CER.

## 4 Mjadala

## 4.1 Pengo la Ukoaji Tayari kwa Utengenezaji

Matokeo yetu yanaonyesha kuwa ASR ya Bambara bado haijakuwa tayari kwa uwekaji wa uzalishaji. Ili kuelezea pengo hili, zingatia mahitaji ya kawaida ya uzalishaji katika programu tofauti:

Huduma za unukuzi (podikasti, mikutano, mashauri ya kisheria) kwa kawaida huhitaji WER chini ya 10%. Mifumo ya sasa ya Kibambara iko juu ya kiwango hiki kwa pointi za asilimia 35-40.

Wasaidizi wa sauti na mifumo ya mwingiliano kwa kawaida huhitaji WER chini ya 15% ili kufikia uzoefu wa mtumiaji unaokubalika. Mifumo ya sasa itasababisha karibu moja katika maneno mawili kutambuliwa vibaya.

Programu za ufikivu (maelezo ya maandishi, msaada wa kusikia) zina mahitaji makali ya usahihi ambayo mifumo ya sasa haiwezi kukidhi.

Sauti-kwa-maandishi input inahitaji karibu-kamilifu transcription kwa ajili ya matumizi ya vitendo. Kwa 47% WER, juhudi ya marekebisho inaweza kuzidi ile ya kuandika kwa mkono.

Ulinganisho huu unapendekeza kwamba Bambara ASR kwa sasa inahitaji maendeleo makubwa zaidi kabla ya kupelekwa katika maombi yanayokabili watumiaji.

## 4.2 Vigezo Vinachangia

Mambo kadhaa huchangia katika viwango vya sasa vya utendaji, kwa kupatana na changamoto zinazotambuliwa katika tathmini za hivi karibuni za ASR katika lugha ya Kiafrika (Imam et al., 2025):

Data ya mafunzo yaliyokoma. Bambara inabaki kuwa lugha yenye rasilimali chache kwa mujibu wa korasi za sauti zilizolebelwa. Ingawa mipango ya hivi karibuni ya ukusanyaji wa data imepanua upatikanaji wa data (Diarra et al., 2025), jumla ya data ya mazungumzo ya Bambara bado iko chini sana ya kiwango kinachohitajika kwa kawaida kwa mifumo ya ASR yenye ufanisi mkubwa. Kwa upande mwingine, mifano mikubwa ya lugha nyingi kama vile Whisper, ambayo inapata faida kutokana na data kubwa ya mafunzo ya lugha nyingi, inaonyesha utendaji mbaya kwa lugha zisizoonekana na zisizowakilishwa ipasavyo kama tunavyoonyesha katika 3.2. Uchunguzi wa vigezo unaonyesha kuwa utendaji wa ushindani wa ASR kwa ujumla unahitaji kiasi kikubwa cha data iliyoandikwa (Nahabwe et al., 2025).

Domain kutofautiana. Takwimu nyingi zinazopatikana za matamshi ya Bambara zinajumuisha matamshi yaliyorahisishwa kupita kiasi na maneno machache, yaliyorekodiwa chini ya hali zilizodhibitiwa (Diarra et al., 2025; Diarra et al., 2022). Hii husababisha kutofautiana kwa usambazaji wakati mifano inapokutana na kumbukumbu rasmi sana au kinyume chake isiyo rasmi sana, maneno maalum, au hali ngumu ya sauti (Tall, 2025). Kigezo chetu pia kinafichua pengo hili kupitia uwanja wake wa kisheria / kikatiba.

Tofauti za orthographic na za lahaja. Kubainisha Bambara ya maandishi ni utafiti wa hivi karibuni (Konta na Vydrin, 2014; Vydrin, 2022), licha ya uundaji wa taasisi maalum—Académie Malienne des Langues (AMALAN)—tahajia ya hivi karibuni haijakubaliwa kwa ujumla, na tofauti za lahaja kati ya mikoa huongeza ugumu zaidi (Imam et al., 2025). Zaidi ya hayo, maandishi ya Kibambara yanayopatikana kwenye mtandao mara nyingi yanaonyesha kutokuwa na usawa, viwango vya zamani na vichanganyiko, na mifano iliyopimwa kwenye toleo moja inaweza kuwa na shida na vingine, na kusababisha mgawanyiko wa hazina ya data ambayo tayari ni mdogo.

Ugumu wa mofolojia. Mofolojia ya Bambara inayojumlisha maneno huifanya utambuzi wa mipaka ya maneno kuwa changamoto asili. Tofauti kati ya CER na WER katika mifano tofauti inaonyesha changamoto hii; muundo wa sauti unashikiliwa kwa mafanikio zaidi kuliko muundo wa maneno.

## 4.3 Athari kwa Utafiti na Maendeleo

Matokeo yetu yana maana kadhaa:

Standardized benchmarking inasaidia maendeleo. Uwanja hufaidika na tathmini kali dhidi ya viwango vya kawaida. Tunapendekeza watafiti kuripoti matokeo kwenye seti za majaribio sanifu pamoja na tathmini za ndani.

Ukusanyaji wa data unapaswa kutoa kipaumbele kwa utofauti. Jitihada za sasa za kukusanya data, ingawa na thamani, zinaweza kutokuwa na uwezo wa kuandaa mifano kwa uwekaji katika ulimwengu halisi. Juhudi za baadaye zinapaswa kuzingatia usemi wa asili, mabadiliko ya kanuni, tofauti za lahaja, na hali tofauti za sauti.

Utafiti wa usanifu inaweza kuhitajika. Upungufu unaoendelea wa utendaji wa mifano ya lugha nyingi unadokeza kwamba miundo iliyopo inaweza isifanane vyema na matukio ya rasilimali za chini. Utafiti wa miundo iliyobuniwa kwa mazingira yenye ukosefu wa data inaweza kuonyesha thamani.

Uhamisho wa lugha nyingi una mipaka. Utendaji duni wa Whisper na mifumo inayofanana unaonyesha kuwa mafunzo ya awali ya lugha nyingi hayahamishwi moja kwa moja kwa lugha zisizowakilishwa vya kutosha. Utawala wa mifano ya lugha moja ya RobotsMali unaonyesha kwamba, kwa Bambara na lugha zinazofanana, maendeleo yaliyolenga yanaonekana kuwa na ufanisi zaidi kuliko kutegemea uhamisho kutoka kwa mafunzo makubwa ya lugha nyingi.

## 4.4 Maelekezo kwa Maendeleo

Licha ya vizuizi vya sasa, matokeo yetu yanadokeza miongozo yenye kutia matumaini:

Mafanikio ya mifano midogo maalum ya Kibambara (vigezo 114M-600M) ikilinganishwa na mifumo mikubwa ya lugha nyingi inaonyesha kuwa maendeleo yenye lengo maalum hutoa matokeo bora kuliko ukubwa pekee. Kupungua kwa pengo kati ya suluhisho za kibinafsi na za chanzo wazi kunapendekeza kwamba maendeleo yanayoongozwa na jamii yanaweza kuzalisha mifumo ya ushindani. Utendaji wa CER unaokubalika (13-15% kwa mifano bora) unaonyesha kuwa uigaji wa sauti ni rahisi zaidi kuliko uandishi wa kiwango cha neno, na kuashiria kuwa uboreshaji katika uigaji wa lugha na usimamizi wa istilari kupitia usindikaji wa baadaye kunaweza kutoa faida kubwa.

Kuziba pengo la utayari wa uzalishaji kutahitaji uwekezaji endelevu katika ukusanyaji wa data, utafiti wa usanifu, na miundombinu ya tathmini katika viwango ambavyo kwa sasa havipo kwa lugha za Bambara na zile zinazofanana nazo.

## 5 Hitimisho

Tunawasilisha kipimo sanifu cha kwanza cha kutathmini mifumo ya Utambuzi wa Usemi Kiotomatiki ya Bambara na kutoa jibu la kimajaribio kwa swali lililoulizwa kwenye kichwa chetu: mifumo ya sasa ya ASR ya Bambara bado haijawa tayari kwa kutumika katika uzalishaji.

Tathmini yetu ya mifano 37 ASR juu ya saa moja, studio-ubora vigezo inaonyesha kwamba:

Mfano bora katika vigezo vyetu ni djelia/asr-v2, iliyopata alama ya jumla ya 29.73 (WER 47.50%, CER 13.56%) chini ya hali bora.

Hakuna mfumo uliokaguliwa unaofikia kiwango cha WER cha 5-15% kinachotumika kawaida katika mifumo ya ASR inayotayariwa kwa matumizi ya uzalishaji.

Vigezo vyote vya OpenAI Whisper na mifumo ya kibiashara ya lugha nyingi (visivyochunguzwa kwa kutumia lugha ya Bambara) vinaonyesha kushindwa kwa kiwango cha hali ya dharau, na WER ikizidi 100%, hali mbaya kuliko jinsi mfumo ulioanzishwa kwa nasibu unavyoweza kufanya. Hii inapendekeza kwamba kujifunza kwa uhamisho hushindwa pale ambapo mfanano kati ya lugha lengwa na lugha za mafunzo unapohamishwa.

Matokeo haya yanapaswa kuelezea matarajio ya kuanzishwa kwa Bambara ASR. Mifumo ya sasa inaweza kuwa inafaa kwa ajili ya utafiti na maendeleo, lakini usambazaji katika maombi ya uzalishaji ambapo watumiaji hutegemea transcription sahihi inapaswa kushughulikiwa kwa tahadhari.

Kigezo na leaderboard ni inapatikana kwa umma kusaidia maendeleo ya kuendelea na kuruhusu ulinganisho mkali wa mifumo ya baadaye. Tunatumaini rasilimali hii itachangia tathmini ya kweli ya maendeleo na kuhamasisha uwekezaji endelevu unaohitajika kufikia ASR ya Bambara inayotayariwa kwa uzalishaji.

## 6 Mapungufu

Kipimo hiki kina vikwazo kadhaa:

Masharti ya tathmini yaliyorahisishwa. Kiwango chetu cha kurejelea kinawakilisha hali za akustiki karibu na bora: rekodi ya studio, mzungumzaji wa kitaalamu, SNR ya juu, na imani ya maandishi sanifu. Ingawa tunaadhani kuwa vipimo vilivyotangazwa hapa viko karibu na kipeo cha juu cha utendaji katika ulimwengu halisi, hoja hii inaweza kutokuwa sahihi ikiwa baadhi ya mifano ambayo tunatathmini imetengenezwa kwa data asilia zaidi. Kwa maneno mengine, hoja kinyume kwamba mifano iliyotengenezwa kwa data asilia inaweza kukumbana na changamoto zaidi kwenye kiwango hiki cha kurejelea pia inaweza kuwa tafsiri sahihi.

Mzungumzaji mmoja na uwanja. Toleo la sasa lina rekodi za msemaji mmoja wa kiume anayesoma maandishi ya katiba. Hii inazuia tathmini ya tofauti za mzungumzaji na uwanja, ingawa pia inatoa mazingira ya tathmini yenye usawa na udhibiti.

Ukubwa ulio na mipaka. Saa moja ya audio ni kiwango cha chini. Hata hivyo, mifumo thabiti katika mifano 37 inapendekeza kwamba matokeo yatakuwa ya jumla kwa tathmini kubwa.

Mapungufu ya vipimo. WER na CER haziwezi kukamata vyema ubora wa uandishi kwa lugha zenye utajiri wa mofolojia. Kazi ya baadaye inaweza kuchunguza vipimo vya kiwango cha mofimu au vipimo vya ulinganifu wa semantiki.

Normalization unyeti. Tathmini yetu ilatumia ubadilishaji mdogo wa maandishi (herufi ndogo, kuondoa alama za uakifishaji, usawa wa nafasi nyeupe) ili kuhakikisha usawa wa kulinganisha. Hata hivyo, tahajia ya Kibambara inaruhusu tofauti kubwa halali ambazo ubadilishaji wetu haujafidia kikamilifu. Mifano ya maneno yaliyofupishwa kama b'a ikilinganishwa na bɛ a, au k'a ambayo inaweza kuongezeka kwa haki kuwa ka a, kɛ a, au ko a kulingana na muktadha wa sarufi, inawakilisha transcriptions sawa ambazo zingadhimishwa kama makosa chini ya hesabu ya kawaida ya WER. Vilevile, kugawanyika kwa neno la mchanganyiko (yɛrɛmahɔrɔnya dhidi ya yɛrɛma hɔrɔnya) na aina za urithi wa kisarufi (è/ɛ, ny/ɲ) hutambulisha alama zisizohusiana na usahihi wa utambuzi. Mpangilio wa kawaida wa kisasa zaidi ambao unazingatia ulinganifu huu wa lugha unaweza kuzalisha viwango tofauti na vyenye maana zaidi vya makosa. Kazi ya baadaye inapaswa kuchunguza mikakati ya kawaida ambayo hutofautisha makosa halisi ya utambuzi kutoka kwa mabadiliko halali au yaliyopitwa na wakati ya kisarufi.

Ubadilishaji wa kanuni. Usemi halisi wa Bambara mara nyingi hutia ndani Kifaransa, hasa katika hali za mjini lakini pia hali rasmi, mara nyingi sana. Hata hivyo, kigezo hiki cha kwanza hakina taarifa juu ya uwezo wa mfano wa kushughulikia mabadiliko ya kanuni kama kipengele hiki kimeondolewa kwa makusudi kutoka kwa data.

Tunachukua kiwango hiki kama msingi wa maendeleo endelevu, na toleo la siku zijazo litajumuisha utofauti wa wasemaji, tofauti ya eneo, mazungumzo ya asili, na kubadilishana lugha.

## Upatikanaji wa Data na Msimbo

Seti ya data ya kiwango cha kurejelea, msimbo wa tathmini, na ubao wa alama wa umma vinapatikana ili kusaidia uwezekano wa kurudia matokeo na utafiti wa siku zijazo:

Benchmark Dataset :

https://huggingface.co/datasets/MALIBA-AI/bambara-asr-benchmark

## Kiongozi wa Umma :

https://huggingface.co/spaces/MALIBA-AI/bambara-asr-leaderboard

https://github.com/MALIBA-AI/bambara-asr-leaderboard

Twawatia moyo watafiti wapeleke matokeo yao ya kigezo kwa ubao wa kuongoza na kuripoti juu ya utendaji wa alama hii ya msingi katika vichapo vya wakati ujao.

## Maelezo

1 hf.co/facebook; facebookresearch/omnilingual-asr; hf.co/asr-africa; hf.co/MALIBA-AI; hf.co/RobotsMali; hf.co/djelia

2 DNENF-LN ni shirika lililoanzishwa na serikali lenye jukumu la kutoa mafunzo ya kuandika na kusoma na kutafsiri nyaraka rasmi katika lugha zote 13 za kitaifa za Mali: https://dnenfln.ml/

3 Katika toleo la baadaye, tutakusanya data katika nyanja mbalimbali chini ya hali tofauti za urekodi, kujaribu kuongeza uainifu na uwakilishi wa ulimwengu halisi badala ya usafi.

## Marejeo

Audacity Team. 2024. Audacity(r). Free software distributed under the terms of the GNU General Public License (GPL). Accessed: February, 2025.

Sebastien Diarra, Michael Leventhal, and Allahsera Auguste Tapo. 2022. Robotsmali griots speech dataset, and asr. https://github.com/robotsmali-ai/jeli-asr/.

Yacouba Diarra, Nouhoum Souleymane Coulibaly, Panga Azazia Kamaté, Madani Amadou Tall, Emmanuel Élisé Koné, Aymane Dembélé, and Michael Leventhal. 2025. Dealing with the hard facts of low-resource african nlp. Preprint, arXiv:2511.18557.

Kedir Yassin Hussen, Walelign Tewabe Sewunetie, Abinew Ali Ayele, Sukairaj Hafiz Imam, Shamsuddeen Hassan Muhammad, and Seid Muhie Yimam. 2025. The state of large language models for african languages: Progress and challenges. Preprint, arXiv:2506.02280.

Sukairaj Hafiz Imam and 1 others. 2025. Automatic speech recognition (asr) for african low-resource languages: A systematic literature review. arXiv preprint arXiv:2510.01145.

Mamadou Konta and Valentin Vydrin. 2014. Propositions pour l'orthographe du bamanankan. Mandenkan, (52):3-38.

Mingfei Lau, Qian Chen, Yeming Fang, Tingting Xu, Tongzhou Chen, and Pavel Golik. 2025. Data quality issues in multilingual speech datasets: The need for sociolinguistic awareness and proactive language planning. Preprint, arXiv:2506.17525.

Alvin Nahabwe and 1 others. 2025. Benchmarking automatic speech recognition models for african languages. arXiv preprint arXiv:2512.10968.

Madani Amadou Tall. 2025. Analyse comparative humaine des modèles asr bambara de robotsmali.

Martin Vondrasek and Petr Pollák. 2005. Methods for speech snr estimation: Evaluation tool and analysis of vad dependency. Radioengineering, 14.

Valentin Feodosievich Vydrin. 2022. Vers un dictionnaire orthographique bambara. Mandenkan : Bulletin Semestriel d'Études Linguistiques Mandé, (68):59-82.
