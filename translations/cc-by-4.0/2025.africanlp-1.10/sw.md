> Machine translation (sw) of "Exploring Transliteration-Based Zero-Shot Transfer for Amharic ASR" by Hellina Hailu Nigatu, Hanan Aldarmaki, https://aclanthology.org/2025.africanlp-1.10/, licensed Creative Commons Attribution 4.0 International (https://creativecommons.org/licenses/by/4.0/). Translation by Ernst van Gassen (Arktos AI Lab), made with open models (fix-deepseek-v4-pro, glossary, madlad-7b, opus-mt, qwen3.6-27b); checked against the original by automated review, and sentences with errors were replaced by another open-model translation; not reviewed by a human; changes were made.

## Kuchunguza Uhamisho wa Zero-Shot Unaotegemea Transliteresheni kwa ASR ya Kiamhari

Hellina Hailu Nigatu, Hanan Aldarmaki

**Taasisi**  
Hellina Hailu Nigatu  
  
UC Berkeley  
USA, CA  
Hanan Aldarmaki  
  
MBZUAI  
UAE, Abu Dhabi

## Muhtasari

Utendaji wa Utambuzi wa Usemi Kiotomatiki (ASR) unategemea upatikanaji wa seti za data za usemi zilizonakiliwa—mara nyingi ni haba au hazipo kabisa kwa lugha nyingi za dunia. Utafiti huu unachunguza mikakati mbadala ya kuziba pengo la data kwa kutumia uhamisho wa lugha ya zero-shot, kwa kutumia transliteration kama njia ya kutumia data kutoka lugha nyingine. Tunajaribu transliteration kutoka kwa lugha mbalimbali za chanzo na kuonyesha utendaji wa ASR katika lugha yenye rasilimali chache, Amharic. Tunagundua kuwa data za chanzo zinazolingana na usambazaji wa herufi wa data za majaribio zinapatikana na utendaji bora, bila kujali familia ya lugha. Pia tunajaribu uboreshaji kwa data chache zilizonakiliwa katika lugha lengwa. Matokeo yetu yanaonyesha kwamba transliteresheni, hasa inapounganishwa na chaguo la kimkakati la lugha chanzo, ni njia inayofaa ya kuboresha ASR katika mazingira ya zero-shot na ya chini ya rasilimali.

## 1 Utangulizi

Utambuzi wa Usemi Kiotomatiki (ASR) ni teknolojia muhimu inayotumika katika ufikivu wa kidijitali, uandishi wa manukuu ya video, na wasaidizi pepe. Utendaji wa mifano ya ASR unategemea upatikanaji wa data kubwa ya hotuba iliyonakiliwa kwa ajili ya mafunzo yaliyosimamiwa; hata hivyo, data kama hiyo inakosekana kwa wingi wa lugha za dunia. Majaribio ya kushughulikia pengo hili la rasilimali za data ni pamoja na mbinu za ujalizaji data kupitia mafunzo ya kujitegemea na usanisi wa hotuba (Bartelds et al., 2023; Kahn et al.), ujifunzaji hamishi kwa mafunzo ya awali ya lugha nyingi pamoja na lugha zenye rasilimali nyingi (Radford et al., 2022), au uhamisho wa zero-shot (Żelasko et al., 2020; Feng et al., 2021). Mbinu za zero-shot zinavutia hasa katika mazingira yenye rasilimali chache kwani zinaondoa hitaji la data iliyopangiliwa katika lugha lengwa.

Lugha hutumia maandishi tofauti; kwa hiyo, huenda isiwezekane kuhamisha moja kwa moja kwa njia ya zero-shot hadi kwenye mfumo wa kuandika wa lugha lengwa. Kazi zilizotangulia zilishughulikia changamoto hii kwa kutegemea maandishi ya fonetiki, yaani Alfabeti ya Fonetiki ya Kimataifa (IPA), kama mfumo wa kimataifa ambao unaweza kutumika kwa lugha zisizoonekana (mfano Feng et al., 2021). Ingawa uwakilishi wa IPA una manufaa kwa kujenga mifumo ya utambuzi wa usemi isiyotumia maandishi kwa lugha zisizoandikwa, haifai kwa matumizi ambapo watumiaji huingiliana moja kwa moja na matokeo ya ASR, kama vile uamrishaji wa kiotomatiki au uwekaji wa maelezo kwenye video, kwani watu wengi hawawezi kusimbua IPA. Changamoto nyingine katika ASR bila mafunzo ni kwamba lugha zina usambazaji tofauti wa fonetiki. Katika mazingira kama hayo ya lugha nyingi, uchunguzi wa kina wa chaguo la lugha za uhamisho unaweza kuboresha utendaji (Do et al., 2022; Khare et al., 2021).

Tunachunguza jinsi ya kutumia vyema transliteresheni kama utaratibu wa uhamishaji wa ASR bila mafunzo ya moja kwa moja. Tunalenga lugha moja yenye rasilimali chache, Kiamhari, kama lugha lengwa, na kufanya majaribio na Kiarabu, Kixhosa, Kifaransa, na Kihispania kama lugha zetu za uhamishaji. Tulichagua Kiarabu na Kixhosa kulingana na familia ya lugha na usambazaji wa fonetiki unaoshiriki (§3.1), na Kifaransa na Kihispania kama lugha zenye rasilimali nyingi lakini zisizo na uhusiano. Tunafanya transliteresheni ya kiotomatiki ya manukuu ya lugha za uhamisho hadi katika hati ya lugha yetu lengwa na kufanya majaribio na uhamisho wa zero-shot kwa kutumia wav2vec2 XLS-R na mifano ya GMM-HMM (§3.3). Ingawa utambuzi wa usemi wa zero-shot kwa ujumla una viwango vya juu vya makosa (Gao et al., 2021), mbinu yetu inaonyesha maboresho juu ya kazi za awali na kutoa maarifa kuhusu mazoea bora ya uhamisho wa kati ya lugha.

Michango Matokeo yetu yanaonyesha jinsi transliteresheni inavyoweza kutumika kwa uhamisho wa sifuri-shot wenye ufanisi hata wakati lugha chanzo haifunika kikamilifu fonimu za lugha lengwa (§5.2). Kwa kutumia data ya saa 22 pekee kutoka lugha za uhamishaji—ambayo ni asilimia 4 tu ya ukubwa wa data iliyotumika katika kazi za awali—uhamishaji wa sifuri kupitia transliteresheni husababisha faida za utendaji juu ya misingi ya sasa (§5.3). Zaidi ya hayo, kwa kutumia data ya lugha lengwa ya dakika 10 hadi saa moja, tunagundua kuwa transliteresheni inatoa njia yenye ufanisi ya ujalizaji data, ikisababisha kupunguzwa kwa CER kwa asilimia takriban 30 ikilinganishwa na ujalizaji kwa kutumia herufi za lugha chanzo (§5.4).

## 2 Kazi Zinazohusiana

Katika sehemu hii, tunaelezea kazi za awali kuhusu ASR ya zero-shot, matumizi ya transliteresheni kwa ajili ya uhamishaji wa ASR, ASR ya Kiamhari, na athari ya uteuzi wa lugha ya uhamishaji katika ASR kati ya lugha.

ASR ya Zero-Shot: Kazi ya awali imechunguza ASR ya zero-shot kati ya lugha, hasa kwa kutegemea manukuu yanayotegemea IPA na kupima Viwango vya Makosa ya Fonimu (PER) (Xu et al., 2022) au Viwango vya Makosa ya Tokeni za Kifonetiki (PTER) (Żelasko et al., 2020). Mazingira ya kati ya lugha huhusisha mifumo ya akustiki inayoshirikiwa iliyofunzwa kwa lugha moja au nyingi na kupimwa kwa lugha ambayo haijaonekana. Hata hivyo, utendaji katika mazingira haya ya zero-shot una viwango vya juu vya makosa, katika kiwango cha 70-90% (Gao et al., 2021). Kazi ya awali imetegemea maarifa ya lugha ili kuboresha ASR ya sifuri-shot chini ya vikwazo hivi: Xu et al. (2022) walipanga fonimu kati ya lugha za uhamisho na lugha lengwa kulingana na umbali wa urekebishaji kati ya sifa za utamka ili kukamata fonimu za nje ya msamiati (OOV) katika lugha lengwa. Gao et al. (2021) wameboresha ASR ya sifuri-shot kwa kuongeza embeddings za lugha ili kukamata "ufanano wa phylogenetic na hazina ya fonimu" ya lugha lengwa, pamoja na kufunika tokeni za fonetiki ambazo hazipo katika lugha lengwa. Hata hivyo, ASR ya kati ya lugha inayotegemea IPA inahitaji kupangwa tena kwenda kwenye tahajia asilia ya lugha lengwa inapotumika katika matumizi yanayokabiliwa na mtumiaji. Aidha, PER na PTER hazionyeshi utendaji katika ngazi ya neno, ambayo ni kitengo cha msingi kwa lugha nyingi.

ASR ya Kiamhari: Kazi za awali zimechunguza mifumo ya ASR isiyo na mafunzo ya moja kwa moja na yenye usimamizi kwa Kiamhari. Tachbelie et al. (2014) waligundua kwamba kutumia mofimu katika uundaji wa maneno na lugha kulipelekea kuboreshwa kwa ufanisi wa lugha ya Kiamhari kwa kutumia mifano ya GMM-HMM. Katika mazingira ya lugha nyingi, Whisper (Radford et al., 2022) ambayo ina masaa 32 ya hotuba ya Kiamharic na tafsiri ya Kiingereza inaripoti WER ya 140%. MMS (Pratap et al., 2023) iliyo na data ya hotuba ya Kiamhari ilifikia WER ya asilimia 52.9 ikiwa na usimbuaji wa CTC na WER ya asilimia 30.1 ikiwa na modeli ya lugha ya nje kwa ajili ya Kiamhari. Kazi ya awali (Feng et al., 2021) ilijumuisha Kiamhari katika mazingira ya kati ya lugha na iligundua kwamba, wakati wa kutumia mfano wa lugha ya gramu 3 ya lugha moja kwa dekodi, PER kwa Kiamhari ilikuwa 74.8% kwenye data ya Babel (Gales et al., 2014). Żelasko et al. (2020) walipata matokeo sawa kwa Kiamhari katika uhamisho wa lugha kwa lugha kwa PTER ya 75.2% kwenye seti ya data ya Babeli.

Uchaguzi wa Lugha ya Uhamisho: Kazi ya awali ilionyesha kuwa mfanano wa sauti kati ya lugha za uhamisho na lengo huimarisha utendaji (Khare et al., 2021; Tachbelie et al., 2020a). Fonimu ambazo hazishirikishwi kati ya lugha ya uhamishaji na lugha lengwa huathirika katika ASR kati ya lugha (Li et al., 2022; Khare et al., 2021). Do et al. (2022) waligundua kwamba lugha zilizokuwa na alama za juu zaidi za Ufanano wa Pembe wa Masafa ya Fonimu (ASPF) zilikuwa lugha bora zaidi za kuhamishia kwa ajili ya TTS kati ya lugha ikilinganishwa na kuchagua lugha ya kuhamishia kulingana na familia ya lugha. Tachbelie et al. (2020b) walitumia kuingiliana kwa fonetiki ili kuchagua lugha ya kuhamisha kwa mafunzo ya mfano wa sauti na kupima utendaji wa ASR kwenye lugha ya lengo. Hata hivyo, Tachbelie et al. (2020b) walitumia kamusi ya sauti na modeli ya lugha katika lugha ya lengo.

Transliteresheni: Wakati tahajia ya lugha inayohamishwa inatofautiana na lugha lengwa, suluhisho moja linalowezekana ni kutumia transliteresheni. Kwa kutransliteri nakala zote katika mazingira ya lugha nyingi kwa mfumo mmoja wa kuandika, mifano inaweza kufaidika kutokana na uhamisho kati ya lugha kwa ufanisi zaidi (Datta et al.). Transliteresheni pia imetumika kama mkakati wa ujalizaji data: Khare et al. (2021) waligundua kuwa mafunzo ya awali ya ziada ya modeli kwenye data ya Kiingereza iliyotumia transliteresheni kabla ya uboreshaji modeli kwenye data ya lugha lengwa iliboresha utendaji kwa lugha zote katika majaribio yao isipokuwa Kiamhari. Kwa ufahamu wetu wote, uhamishaji wa zero-shot kwa kutumia transliteresheni haujachunguzwa.

## 3 ASR ya Sifuri-Shot Inayotegemea Transliteresheni kwa Kiamhari

Kama ilivyoelezwa katika sehemu iliyotangulia, kazi nyingi za awali kuhusu ASR ya sifuri-shot zinategemea unukuzi wa kifonetiki, jambo ambalo linapunguza utumikaji wa mfumo wa ASR unaotokana. Zaidi ya hayo, kazi za awali zinaonyesha utendaji duni kiasi katika ASR ya Kiamhari isiyo na mafunzo ya moja kwa moja, hata kama inavyopimwa kwa viwango vya makosa ya fonimu, ikilinganishwa na lugha nyingine. Tunatumia transliteresheni kama njia ya kufikia ASR ya zero-shot moja kwa moja katika tahajia ya lugha lengwa. Zaidi ya hayo, tunajaribu na lugha nne za uhamisho, tukichunguza ufikivu wa fonetiki na makadirio kupitia uandishi upya. Tunafanya majaribio ya uboreshaji wa mfano wa XLS-R kwa ajili ya ASR ya zero-shot. Zaidi ya hayo, tunajaribu na modeli za GMM-HMM zenye Modeli ya Lugha (LM) iliyofundishwa kwa data ya lugha lengwa. Tunaripoti utendaji kwa suala la Kiwango cha Makosa ya Maneno (WER), Kiwango cha Makosa ya Herufi (CER), na Kiwango cha Makosa ya Aina za Fonimu (PTER).

## 3.1 Chanzo na Lugha Zinazolengwa

Kuna mbinu kadhaa za kuchagua lugha za kuhamisha katika mifumo ya mazungumzo ya lugha nyingi, kama vile kutumia ulinganifu katika ugawaji wa fonetiki wa upekee kwa ASR (Khare et al., 2021), au Angular Similarity of Phoneme Frequencies (ASPF) (Do et al., 2022). Kutofautiana katika orodha za fonetiki kati ya lugha ya chanzo na lugha inayolengwa kunaleta changamoto kwa ASR ya zero-shot ya lugha nyingi, ambayo hupunguza ufanisi (§2). Tunajaribu lugha ya uhamishaji (1) kutoka kwa familia ileile ya lugha (Kiarabu) (2) ufikivu wa juu zaidi wa fonetiki ya unigram (Kixhosa), na (3) lugha zisizo na uhusiano zenye rasilimali nyingi zaidi (Kihispania na Kifaransa).

Lugha Lengo: Amhariki ni lugha ya Afro-Semiti inayozungumzwa Ethiopia. Imeandikwa kwa kutumia alfabeti ya Kige'ez (Adugna, 2023) na ina mfumo wa uandishi wa Abugida, ambao unajumuisha mfuatano wa konsonanti na vokali zinazoandikwa kama kitengo kimoja. Kiamhari ina fonimu 38 (konsonanti 31 na irabu 7) (Leslau, 2000). Inajumuisha sauti za glottalized au ejectives ambazo hazipatikani katika lugha nyingi zenye rasilimali kubwa (Tachbelie et al., 2014).

Lugha chanzo: Kiarabu ni lugha ya Kiafro-Semiti, ambayo ni familia ya lugha ileile kama Kiamhari. Lugha ya Kiarabu ina irabu tatu tu zenye matoleo marefu na mafupi (ara, 2023) na irabu fupi haziandikwi kila mara kwa maandishi kwani ziko katika umbo la alama za matamshi (Contributors to Wikimedia projects, 2023).

Lugha ya Chanzo: Xhosa ni lugha ya Niger-Congo inayozungumzwa Afrika Kusini. Kinatumia maandishi ya Kilatini na kinajulikana kwa kuwa na konsonanti nyingi za kubofya. Xhosa ina fonimu 30 za kawaida na Amharic, hifadhi ya juu zaidi kutoka kwa lugha zetu zingine zote za uhamisho. Hasa, Kixhosa inafunika zile fonimu 5 za ejective (k', p', t', /t͡s'/, /t͡ʃ'/) katika Kiamhari ambazo hazipatikani katika lugha yoyote kati ya zile lugha nyingine tatu za uhamisho.

Lugha Chanzo: Kihispania ni lugha ya Kihindi-Kiulaya inayotumia maandishi ya Kilatini. Ina vokali 5 na konsonanti chini ya 20 (Hualde, 2005); inafunika 21 tu kati ya fonemi 38 za Kiamhari. Kihispania kinahesabiwa kuwa lugha yenye rasilimali nyingi kutokana na upatikanaji wa data, idadi ya wasemaji, na upatikanaji wa teknolojia ya lugha.

Lugha ya Chanzo: Kifaransa ni lugha ya Indo-Ulaya ambayo pia hutumia herufi za Kilatini. Pia inachukuliwa kuwa lugha yenye rasilimali nyingi. Kifaransa hufunika 23 ya fonemi 38 za Kiamhari.

## 3.2 Transliteresheni

Tunafanya transliteresheni ya maandishi ya lugha ya uhamishaji kwenda kwenye mfumo wa maandishi wa lugha lengwa. Hakuna lugha yoyote inayofunika kikamilifu fonimu zote za lugha lengwa (tazama Jedwali 2). Pia kuna fonimu katika lugha chanzo ambazo hazipo katika Kiamhari. Katika visa vyote viwili, mchakato wa transliteresheni unakadiria fonimu kwa lugha lengwa kwa namna inayoongeza ufunikaji; kwa mfano, herufi ya Kiarabu ‘غ' /ɣ/ inatranslitereshwa kuwa ‘ግ'/g/ ya Kige'ez. Kwa Kixhosa, Kifaransa, na Kihispania tulitumia google-transliteration-api na kwa Kiarabu, tuliunda kibadilishaji cha herufi kinachotegemea kanuni.

p03-02.png

Jedwali 1: Sampuli za viingilio vya msamiati kwa mafunzo (Kiarabu na Kixhosa) na majaribio (Kiamhari). Tunaonyesha unukuzi wa asilia na wa IPA kwa urahisi wa kusoma.

## 3.3 Modeli

GMM-HMM ni mifano ya jadi ya ASR, ambapo usambazaji wa sifa za akustika katika kila hatua ya wakati unachorwa kama Miundo ya Mchanganyiko wa Gaussian (GMMs), na mabadiliko kati ya fonimu (au fonimu ndogo) yanachorwa kwa kutumia HMMs. Kwa makisio, transducer ya sarufi ya kiwango cha neno G, msamiati wa matamshi L, grafu ya utegemezi wa muktadha C, na hali za HMM H zilizojifunza hutumika kuunda grafu ya WFST kwa ajili ya dekodi. Ili kutumia usanifu huu katika uhamishaji wa zero-shot, tunaunda msamiati wa mafunzo kwa kutumia maneno yaliyofanyiwa transliteresheni kutoka lugha zetu za uhamishaji. Kila ingizo katika msamiati huu linajumuisha neno la lugha chanzo lililohamishwa kwa herufi, pamoja na mfuatano wa herufi za Ge'ez ambao tunautumia badala ya fonimu. Kwa msamiati wa matamshi, tunagawanya mifuatano ya konsonanti-na-vokali ya maandishi ya Ge'ez ili kila herufi inayotokana na hiyo iwakilishe fonimu moja. Jedwali 1 linaonyesha mifano ya vingizo vya kamusi. Kwa usimbuaji, tunatumia msamiati wa Kiamhari na modeli ya lugha. Kwa hivyo, grafu za L na G wakati wa jaribio zinajumuisha maneno katika lugha lengwa, ambayo yanaunganishwa na grafu za H na C zilizofunzwa kwenye data ya lugha ya uhamishaji iliyotoholewa ili kuunda grafu yetu ya usimbuaji. Kwa njia hii, modeli inasaidiwa na maarifa ya lugha ya lengo bila hitaji la data ya hotuba iliyolinganishwa.

XLS-R-53 ni mfumo wa neva wa akustiki wa mwisho hadi mwisho unaojifunza peke yake uliofunzwa awali kwa masaa 56k ya lugha 53 (Conneau et al., 2021). Mfano huu unaweza kurekebishwa kwa utambuzi wa usemi kwa kuongeza tabaka la makadirio ya mstari na kuliboresha kwa kutumia hasara ya CTC (Conneau et al., 2021). Kwa pendekezo letu la ASR ya hatua sifuri inayotegemea transliteresheni, tunatumia sauti na nakala zilizotafsiriwa kwa transliteresheni kutoka lugha chanzo ili kuboresha mfano wa XLS-R. Kwa hiyo, mfumo huo hufunzwa kutabiri moja kwa moja grafemi za lugha yetu lengwa.

## 4 Mipangilio ya majaribio

Katika sehemu hii, tunaelezea seti za data tulizotumia kwa majaribio yetu, mipangilio ya mafunzo ya mifano yetu na mchanganyiko za lugha tulizojaribu.

## 4.1 Seti za Data

Jedwali 2 linaonyesha seti za data tulizotumia kwa kila moja ya lugha zetu za uhamisho. Kwa Kiarabu, idadi kubwa ya seti za data za usemi hazina alama za diacritics (Aldarmaki na Ghannam, 2023), ambayo ni upungufu ambao unaweza kuathiri vibaya ufanisi wa transliteresheni. Kwa hiyo, tulitumia seti ya data ya ClArTTS (Kulkarni et al., 2023), ambayo inajumuisha hotuba iliyosomwa na msemaji mmoja wa kiume katika Kiarabu cha Kale na imeandikwa kwa alama kamili. Ili kudhibiti athari ya ukubwa wa data kwenye utendaji, tunapunguza sampuli za seti zote za mafunzo ili kulingana na ukubwa wa seti ndogo zaidi, ambayo ni takriban masaa 12.

Kwa Kiamhari, tunatumia seti mbili za data zinazopatikana kwa umma: FLEURS (Conneau et al., 2022) na ALFFA (Tachbelie et al., 2014). FLEURS ni korasi ya kusoma sambamba ya njia 102 ya sentensi zilizotafsiriwa kutoka Wikipedia ya Kiingereza na takriban masaa 12 ya hotuba kwa lugha. Seti ya majaribio ya Kiamhari ya FLEURS inajumuisha matamshi 516. Katika majaribio yetu yote kwa seti ya majaribio ya FLEURS, tuliendesha nadharia na utabiri kupitia kifanya usahihishaji cha Whisper. ALFFA ina takriban masaa 20 ya hotuba ya Kiamhari kutoka kwenye kikoa cha habari. Transcriptions za ALFFA zimesegmentiwa kwa kutumia Morfessor (Creutz na Lagus, 2005) ili kupata morphemes; tulirejesha kwa mkono transcriptions za seti ya majaribio, ambayo ina hotuba 359, kwa sababu tunavutiwa na utendaji wa kiwango cha neno. Tulitumia pia seti ya data ya Babel (Gales et al., 2014), ambayo ina data ya mazungumzo ya simu yaliyoandaliwa kwa maandishi, ili kulinganisha na kazi ya awali. Tulibadilisha sampuli za data zote kuwa 16 kHz.

## 4.2 GMM-HMM mfano

Mafunzo Tulifundisha mifano ya triphone GMM-HMM kwa kutumia Kaldi toolkit kwenye data za Kiarabu na Kixhosa zilizotoholewa. Kama ilivyoelezwa katika §3, tulitumia maneno yaliyotoholewa katika lugha mbili ili kuunda msamiati wa mafunzo. Kwa ajili ya dekodi katika Kiamhari, tuliunda msamiati kwa kutumia data ya maandishi katika lugha ya Kiamhari kutoka (Azime na Mohammed, 2021). Kwa majaribio yanayotumia lugha chanzo moja kwa mafunzo, tulitumia msamiati uleule wa mafunzo wenye maneno yaliyotoholewa kutoka lugha zote mbili ili kuepuka herufi za OOV wakati wa usimbuaji. Kwa hiyo, fonemi ambazo hazipo katika Kiarabu lakini ziko katika Kixhosa, kwa mfano, zingeanzishwa lakini hazifundishwi.

Uhamisho wa Lugha Moja dhidi ya Lugha Nyingi Kwa majaribio yetu ya GMM-HMM, tulichagua lugha zenye ufunikaji wa fonetiki wa juu na wa chini zaidi na lugha yetu lengwa: Kiarabu na Kixhosa. Tulifunza mifano ya lugha moja kwa kutumia data kutoka kila lugha na mifano ya uhamisho wa lugha nyingi kwa kutumia data iliyochanganywa kutoka kwa lugha hizo mbili.

## 4.3 wav2vec2 XLS-R

Mafunzo Kama ilivyoelezwa katika §3, tunaboresha XLS-R kwa kutumia data zilizofanyiwa transliteresheni kutoka kwa lugha zetu za uhamisho. Tumetumia mfumo wa XLS-R 53 (Conneau et al., 2021) ambao una vigezo 317M. Mfano huo ulitayarishwa kwa jumla ya saa 56K za data kutoka lugha 53, ambazo zinatia ndani Kiarabu, Kifaransa, na Kihispania lakini si Kiamhari au Kixhosa. Tulifanya majaribio na viwango tofauti vya kujifunza [3e-5, 1e-4, 1e-6, 3e-4] na kutumia mpangiliaji wa kiwango cha kujifunza cha mstari kwa hatua 500 kama kupasha joto. Tulifunza kwa upeo wa hatua 18.5K, na kusitisha mapema kulingana na utendaji kwenye seti ya uthibitisho. Majaribio yetu yote yalifanywa kwenye 24GB Titan RTX GPUs pamoja na CUDA Version 11.2.

p05-01.png

Jedwali 2: Ulinganisho wa mwingiliano wa fonemu na seti za data zilizotumika kwa lugha za uhamisho. Xhosa ina idadi kubwa zaidi ya fonemu za pamoja na Amharic, huku Kihispania ikiwa na idadi ndogo zaidi. Seti za data hutofautiana kwa eneo na muda, na seti ya data ya Kihispania ikionyesha idadi ya masaa yaliyothibitishwa. Seti zote za data zilipunguzwa sampuli ili kulingana na ukubwa wa seti ya data ya Kiarabu kwa usawa.

p05-02.png

Picha 1: Masafa ya logariti ya herufi katika seti za mafunzo (njano) ikilinganishwa na seti ya majaribio ya FLEURS (bluu). Herufi pekee ambazo zina masafa ya kiasi cha angalau 0.01 katika seti zote zimejumuishwa katika muonekano huu.

p05-03.png

Jedwali 3: Utendaji wa sifuri-shot kwenye seti za majaribio kwa Kiamhari kwa kutumia mifano ya GMM-HMM na XLS-R Tunaripoti utendaji katika mafunzo kwa kutumia data ya Kiarabu pekee, Kixhosa pekee, au zote mbili (pamoja).

Uhamisho wa Lugha Moja dhidi ya Lugha Nyingi Tunafanya majaribio ya uhamisho wa lugha moja ambapo tunafunza kwa kiasi sawa cha data iliyofanyiwa transliteresheni kutoka kila lugha ya uhamisho kivyake. Hii ina matokeo katika mifano minne iliyofundishwa kwenye nakala zilizotoholewa na data ya usemi katika kila moja ya lugha za uhamisho. Kisha, tulifunza kwa jozi za lugha hizo nne zilizotoa jozi 6 za kipekee kwa ajili ya uhamishaji wa lugha nyingi.

Kulinganisha na mifano ya GMM-HMM Ili kulinganisha na mifano ya GMM-HMM, tulitumia data kutoka (Azime na Mohammed, 2021) kufundisha mfano wa lugha ya trigram kwa decoding kwa kutumia SIRLM toolkit. Muunganisho wa juujuu na LM hii ya nje hutumika tu katika ulinganisho na utendaji wa GMM-HMM, kuhakikisha matokeo yetu katika mipangilio mingine ni ya zero-shot kabisa.

## 5 Matokeo

Katika sehemu hii, tunaoripoti matokeo ya mipangilio mbalimbali ya majaribio iliyoelezwa hapo juu.

## 5.1 Uhamisho kwa kutumia GMM-HMM

Kama inavyoonekana kwenye Jedwali 3, tunagundua kuwa mifano ya GMM-HMM inafanya vizuri zaidi kuliko mifano ya XLS-R katika hali za zero-shot kwa mujibu wa WER. Kwa upande mwingine, mfano wa XLS-R ulifikia CER sawa au kidogo bora, lakini WER kubwa zaidi, kwani mfano haukuweza kutabiri maneno sahihi katika lugha lengwa. Katika mpangilio wa GMM-HMM, tunatekeleza muundo wa lugha wakati wa majaribio kupitia msamiati wa Kiamhari na LM ya Kiamhari. Kuongeza LM ya nje kwa decoding na mfano XLS-R iliboresha WER lakini kidogo tu, ambayo inaonyesha faida ya mfano wa HMM ambapo muundo wa lugha ya lengo unaweza kujumuishwa wakati wa decoding. Tunaona mifumo hii katika mifano kwa seti zote mbili za mtihani kwa kutumia mfano wa Kiarabu-Xhosa uliochanganywa katika Kielelezo 2. Ingawa sentensi kamili hazina maana, tunaona maneno kamili yaliyochongwa kwa rangi ya kijani ambayo yalishikiliwa na mfumo wa GMM-HMM. Katika mfano wa ALFFA katika Kielelezo 2, tunaona neno la kwanza lililoangaziwa kwa rangi nyekundu likiwa na sauti inayofanana na neno katika dhana lakini likiwa na maana isiyo na uhusiano wowote: neno katika dhana linasema "ye biraw" likimaanisha "Bia" wakati neno katika utabiri linasema "ye birow" likimaanisha "Ofisi." Jedwali 3 pia linaonyesha matokeo kwa kutumia data za Kiarabu pekee na Kixhosa pekee kwa ajili ya mafunzo; tumegundua kuwa mifano ya Kixhosa pekee hufanya vizuri zaidi kuliko mifano ya Kiarabu pekee. Hii inaweza kuwa kutokana na ufunikaji wa juu zaidi wa fonimu za Kiamhari katika Kixhosa ikilinganishwa na Kiarabu.

Utendaji bora zaidi unapatikana wakati lugha zote mbili zinapochanganywa.

p06-01.png

Jedwali 4: Utendaji wa mifano iliyofundishwa katika mazingira ya lugha moja na lugha nyingi. Mifano iliyofundishwa kwa data ya Kihispania na Kixhosa inazidi kwa kiasi kikubwa mifano iliyofundishwa kwa Kiarabu na Kifaransa. Kuunganisha lugha za uhamisho zenye utendaji mdogo na zile zenye utendaji bora huboresha utendaji.

p06-02.png

Jedwali 5: Asilimia ya herufi ambazo hazipatikani katika seti za majaribio lakini zinapatikana katika seti ya mafunzo ya data iliyotoholewa. Kila asilimia inapima asilimia ngapi ya jumla ya idadi ya herufi katika seti ya mafunzo yote ambayo herufi tofauti zinawakilisha.

p06-03.png

Picha 2: Mifano inayoonyesha utabiri wa mfumo wa GMM-HMM uliofunzwa kwa kutumia data ya Kiarabu-Kixhosa. Ingawa sentensi kamili za utabiri hazina maana, maneno na herufi ambazo mfumo ulitabiri kwa usahihi zimeangaziwa kwa rangi ya kijani.

## 5.2 Uhamisho kwa kutumia XLS-R

Uhamisho wa Lugha Moja Tunagundua kuwa mfano wa XLS-R wa lugha moja uliofunzwa kwa Xhosa unafanya kazi vizuri zaidi kuliko mifano yote mingine kwa data zote mbili, isipokuwa CER kwenye data ya ALFFA ambapo mfano uliofunzwa kwa Kihispania unafanya kazi vizuri zaidi (angalia Jedwali 4). Mfano wa Kifaransa ni mfano wenye utendaji mdogo zaidi katika mazingira yote mawili kupitia vipimo vyote viwili. Kwa ajabu, Kifaransa hufanya kazi vibaya kuliko Kihispania licha ya kuwa na mwingiliano mkubwa zaidi na foneme za Kiamhari. Tunadhani kuwa utendaji mzuri wa mfano wa Xhosa unaweza kuelezewa na kufunika kwa 30 kati ya 38 ya foneme za Kiamhari na Xhosa. Zaidi ya hayo, kwa sababu tulifanya makadirio laini kupitia transliteresheni (§3.2), tunadhani kuwa hata kama fonimu haipo katika lugha, transliteresheni bado inaweza kukadirisha herufi inayowakilisha fonimu hiyo.

p07-01.png

Jedwali 6: Ulinganisho wa mifano yetu ya juu miwili bora ya kufanya kazi na kazi ya awali iliyoripotiwa. Kwa 4% tu ya ukubwa wa data ya mafunzo na lugha mbili za uhamisho, mfano wetu bora wa kufanya kazi unazidi PTER iliyoripotiwa katika ASR ya zero-shot kwa Amharic.

Ili kuelewa pengo la utendaji zaidi, tuliangalia usambazaji wa herufi katika seti za mtihani na data zoezi zilizotoholewa za kila lugha. Picha 1 inaonyesha michoro ya rada ya kila usambazaji kwa suala la masafa ya logariti (logariti inatumika kuruhusu muonekano unaoweza kueleweka wa usambazaji wa nguvu wa herufi). Kwa sababu ya idadi kubwa ya herufi mchanganyiko katika herufi ya Kiamhari, tunaonyesha herufi tu ambazo zina masafa ya kawaida yanayolinganishwa ya chini ya 0.01 katika kila seti. Michoro hiyo inaonyesha muundo wazi: seti zote mbili za mafunzo za Kixhosa na Kihispania zina ufikiaji bora wa herufi zinazotokea mara nyingi katika seti ya majaribio. Kiarabu kinakosa herufi nyingi zinazotokea mara nyingi, na Kifaransa kinajumuisha masafa ya juu yanayolinganishwa ya herufi ambazo hazitokei mara nyingi katika seti ya majaribio. Kama inavyoonyeshwa na Jedwali 5, zote Kifaransa na Kiarabu zina herufi ambazo hazipatikani katika seti ya majaribio ambazo zinawakilisha asilimia kubwa ya jumla ya idadi yao ya herufi. Kwa mfano, herufi ambazo zipo katika seti ya mafunzo ya Kifaransa cha transliteresheni lakini hazipo katika seti ya majaribio ya ALFFA zinawakilisha 11.23% ya jumla. Kwa upande mwingine, kwa seti zote mbili za mafunzo za Kihispania na Kixhosa, herufi ambazo zipo katika seti ya mafunzo lakini hazipo katika seti ya majaribio zinawakilisha chini ya 4% ya jumla. Uchambuzi huu unapendekeza kwamba usambazaji wa herufi una jukumu kubwa zaidi kuliko ufunikaji wa fonimu katika utendaji wa zero-shot.

Kuhama kwa lugha mbalimbali katika kujaribu na violezo vinavyozoezwa kwa kuunganisha lugha mbili, twapata kwamba muungano wa Kihispania na Xhosa hutoa wonyesho bora zaidi, ambao unatarajiwa kwa kuwa lugha hizo mbili zilikuwa na maonyesho mawili bora zaidi katika mazingira ya lugha moja. Mchanganyiko wa mifano yenye utendaji mdogo zaidi ulisababisha uboreshaji wa utendaji katika lugha yoyote yake pekee kwa ALFFA (86.67% kwa Kiarabu pekee na 87.29% kwa Kifaransa pekee hadi 85.57% kwa mchanganyiko wa Kifaransa-Kiarabu). Hata hivyo, kwa FLEURS, utendaji ulipungua, na kuongezeka kwa asilimia 3 kwa CER kutoka kwenye mfano wa Kifaransa pekee na kuongezeka kwa asilimia 5 kwa CER kutoka kwenye mfano wa Kiarabu pekee. Pia tunagundua kuwa kuunganisha lugha za uhamisho zinazofanya kazi vibaya zaidi na lugha zinazofanya kazi vizuri zaidi huboresha utendaji kwenye mifano ya lugha moja: kuunganisha data ya Kiarabu na Kixhosa kupunguza CER kutoka kwa mfano wa Kiarabu pekee kwa kushuka kwa asilimia 10 kwa seti zote mbili za majaribio.

## 5.3 Kulinganisha na Vigezo vya Msingi

Tunalinganisha na kazi mbili za awali zinazofanya majaribio na Kiamhari katika hali ya zero-shot: Feng et al. (2021) walifunza miundo mseto ya DNN-HMM kwa data zoezi kutoka lugha 12 zenye anuwai ya kifonetiki na kujaribu kwa lugha mtambuka kwenye Kiamhari. Żelasko et al. (2020) walifunza mfumo wa ASR wa mwisho hadi mwisho wenye hasara ya CTC kwa lugha 12 na kufanya majaribio kwa Kiamhari. Kazi zote mbili hufundisha mifano kwa unukuzi wa IPA na kuripoti Kiwango cha Makosa ya Foni (PER) na Kiwango cha Makosa ya Kipashio Msingi cha Foni (PTER) mtawalia kwenye seti ya data ya Babel. Katika Jedwali 6, tunaonyesha matokeo yaliyoripotiwa kwa ajili ya mifano yetu mbili bora juu ya Babeli na kulinganisha yao na viwango vya msingi. Kwa kuwa modeli zetu zimefunzwa kutabiri grafimu za lugha lengwa, tunatumia kigeuzi cha grafimu-hadi-sauti (g2p) cha LanguageNet, ambacho pia kinatumika katika (Żelasko et al., 2020), kubadilisha utabiri wa modeli zetu na dhana ya Babel kuwa IPA. Kisha tunahesabu PTER kwenye transcriptions za IPA. Kwa kutumia asilimia 4 tu ya ukubwa wa data ya mafunzo ikilinganishwa na kazi za awali, mfumo wetu bora zaidi uliofunzwa kwa kutumia lugha mbili tu unazidi viwango vya msingi.

## 5.4 Uboreshaji kwa Mifano Michache

Kama ilivyobainishwa katika Sehemu ya 2, utendaji katika ASR ya zero-shot kati ya lugha kwa kawaida huwa na viwango vya juu vya makosa, hata katika kiwango cha fonimu. Kwa hiyo, tunachunguza utendaji wa mafunzo zaidi ya mifano ya ASR katika mazingira ya rasilimali ndogo, ambapo tunatumia dakika 10 hadi saa 1 tu ya data ya lugha lengwa. Katika mpangilio huu, data iliyotoholewa hutumika kama aina ya ujalizaji data, ambapo mfano hurekebishwa kwanza kwenye lugha chanzo, kisha kuboreshwa zaidi kwenye lugha lengwa. Kwa majaribio haya, tulitumia mpangaji wa kiwango cha kujifunza cha mstari wa mstari wa hatua 100 kama kupasha joto na tulifundisha mifumo kwa hatua ndogo zaidi kulingana na ukubwa wa data ili kuepuka kuzidi kufaa. Kwa kulinganisha, tulifanya (1) kuboresha moja kwa moja XLS-R kwenye data ya Kiamhari ya lengo na (2) kuboresha XLS-R na data ya lugha ya uhamisho bila transliteresheni kisha kuboresha zaidi kwenye data ya Kiamhari. Matokeo yameonyeshwa katika Jedwali 7.

p08-01.png

Jedwali 7: Utendaji wa XLS-R ulioboreshwa zaidi kwa kiasi kidogo cha data ya Kiamhari, kutoka dakika 10 hadi saa 1. Tulilinganisha uboreshaji wa moja kwa moja kwenye data ya Kiamhari, dhidi ya uboreshaji kwanza kwa kutumia data ya lugha ya uhamisho, maandishi asilia, au maandishi ya transliteresheni.

Tunasema jinsi urekebishaji zaidi kwa kiasi kidogo cha data iliyosimamiwa katika lugha ya lengo inavyosababisha uboreshaji mkubwa wa utendaji. Tukiwa na dakika 20 au zaidi, twaona mapunguo makubwa katika viwango vya makosa. Tunaona kuwa mfano uliofunzwa kwenye data iliyotoholewa unafanya vizuri zaidi kuliko mfano uliofunzwa kwenye manukuu ya asili ya chanzo (hadi kupungua kwa asilimia 30 kamili katika CER) pamoja na mfano uliorekebishwa moja kwa moja kwenye data ya Amharic pekee. Pengo la utendaji kati ya mipangilio mitatu linajitokeza zaidi kadiri data inavyokuwa ndogo, ikionyesha faida za kutumia transliteresheni na lugha za uhamisho zilizochaguliwa kwa uangalifu kwa ASR ya rasilimali ndogo. Kulinganisha na zero-shot, tunaona takriban 40% na 10% kupungua kabisa katika CER na WER, kulingana na dakika 30 za data ya Kiamhari.

## 6 Mjadala

Majaribio yetu yanaonyesha jinsi ya kutumia transliteresheni kwa uhamisho wa sifuri-shot katika mazingira yenye rasilimali chache. Kwa sehemu ndogo tu ya ukubwa wa data zoezi ikilinganishwa na kazi za awali, modeli yetu yenye utendaji bora inazidi utendaji ulioripotiwa kwa Kiamhari katika mazingira ya sifuri-shot. Zaidi ya hayo, kwa kufunza kwenye data iliyofanyiwa transliteresheni, tunatabiri moja kwa moja katika tahajia ya lugha lengwa.

Viwango vya makosa katika ASR ya zero-shot kwa ujumla ni vya juu kwa matumizi ya moja kwa moja ya mifumo (Gao et al., 2021). Hata hivyo, mbinu sifuri-picha kutupatia ufahamu wa jinsi bora kuchagua lugha ya kuhamisha wakati tuna data mdogo inapatikana. Kulingana na kazi za awali, tunagundua kuwa lugha zenye ufikivu wa juu wa fonetiki ya unigram na lugha lengwa ni lugha bora za uhamisho. Zaidi ya hayo, tunagundua kuwa kupitia makadirio laini kupitia transliteration, hata lugha ambazo hazina ufikivu wa juu wa fonetiki zinaweza kuwa lugha nzuri za uhamisho. Uchambuzi wetu unaonyesha kuwa lugha za uhamisho zenye kiwango cha chini kabisa cha herufi zilizo nje ya msamiati (OOV) baada ya transliteration katika seti ya majaribio ya lengwa hufanya kazi vizuri zaidi kama lugha za uhamisho, bila kujali familia yao ya lugha au kiwango cha ufikivu wa asili wa fonetiki.

Katika mipangilio ya zero-shot, mifano ya GMM-HMM husababisha WER ya chini sana, ambayo inahusishwa na ukweli kwamba mifano inajumuisha msamiati wa lugha lengwa katika dekodi, tofauti na mifano ya mwisho hadi mwisho ambayo haina ujuzi wa lugha kama hiyo bila mafunzo yaliyosimamiwa. Hata hivyo, CER ni ya chini sana kwa kutumia mfano wa XLS-R. Katika mazingira ya rasilimali ndogo, na dakika 10 hadi saa 1 ya data zoezi katika lugha lengwa, transliteresheni inaboresha utendaji ikilinganishwa na uboreshaji wa moja kwa moja kwenye lugha lengwa au kutumia lugha za uhamisho bila transliteresheni.

## 7 Hitimisho

Katika utafiti huu, tulichunguza matumizi ya transliteresheni kwa uhamishaji wa ASR kati ya lugha usio na mfano na wenye rasilimali chache. Tunagundua kuwa, kwa kuchagua lugha chanzo kwa makini, kwa kutumia takriban masaa 22 ya data ya chanzo, tunaweza kujenga mifumo ya ASR ya sifuri-shot inayoweza kuandika maneno moja kwa moja katika tahajia ya lugha lengwa. Kwa kiasi kidogo cha data iliyonakiliwa katika lugha lengwa, kupunguzwa kwa kiwango cha makosa kwa kiasi kikubwa kunaweza kufikiwa kwa kutumia transliteresheni kwa ajili ya ujalizaji data.

## Mapungufu

Wakati matokeo yetu yanaonyesha matokeo yenye matumaini kwa uhamisho wa zero-shot kwa Amharic, kuna njia kadhaa za kuboresha. Kwanza, data ya Kiarabu na Kifaransa ina mada chache. Data za Kiarabu zinabanwa zaidi kwa kuwa na msemaji mmoja. Kama ilivyojadiliwa katika Sehemu 4.1, hatukuweza kupata data ya uwanja mbalimbali wa wasemaji wengi yenye alama za diacritic kwa Kiarabu. Ingawa hii ni kikwazo, pia inaonyesha hali halisi ya kujenga teknolojia ya lugha kwa ajili ya lugha zenye rasilimali chache. Kazi yetu ya sasa inachunguza ni mbali gani tunaweza kwenda na data na zana ambazo kwa sasa zinapatikana kwetu katika mazingira ya chini ya rasilimali. Kwa kazi ya siku zijazo, tutachunguza kutumia mbinu za kiotomatiki za kuongeza alama za diacritic kwenye data za Kiarabu zinazopo. Zaidi ya hayo, tulilazimika kujiwekea mipaka ya kujaribu uhamisho wa lugha nyingi kwa lugha mbili tu za uhamisho kutokana na vikwazo vya rasilimali za kukokotoa. Hata hivyo, matokeo yetu bado yanaonyesha kwamba mbinu yetu inayotegemea transliteresheni inazidi ufanisi ulioripotiwa hapo awali kwa ASR ya zero-shot kwa Kiamhari. Kazi za baadaye zinaweza kuchunguza kuongeza lugha zaidi na kujaribu michanganyiko zaidi ya lugha katika mazingira ya lugha nyingi. Aidha, kazi yetu ililenga lugha moja tu ya lengo; kazi ya baadaye inaweza kuchunguza mbinu yetu kwa lugha zaidi.

## Maelezo

1 Data, kanuni na mifano itakuwa aviable katika https://github.com/hhnigatu/ASR-via-Translitration

2 https://www.omniglot.com/writing/ethiopic.htm

3 https://wals.info/chapter/7

4 https://www.omniglot.com/writing/xhosa.htm

5 pypi.org/project/google-transliteration-api

6 Kwa mfano, ራ /ra/ inagawanywa kuwa herufi za ር /r/ na ኣ /a/.

7 Tulifanya majaribio ya awali bila alama za diakritiki na tulipata utendaji duni.

8 https://pypi.org/project/whisper-normalizer

9 https://kaldi-asr.org

10 Tulijaribu kujifunza lugha mpya (SAT), lakini tulipata kwamba vikuza - sauti vya kinena - sauti vya aina ya jedrect vinavyotumia mawimbi ya sauti huwa na matokeo mazuri zaidi. Hii inalingana na kazi za awali (Rouhe et al., 2022) zinazotumia lugha zenye rasilimali chache kwa kutumia GMM-HMM.

11 Mfano huo unatia ndani habari za Kiarabu kutoka kwa Sauti ya Kawaida. Ingawa Kixhosa haijajumuishwa, data za mafunzo za XLS-R zinajumuisha Kizulu, lugha inayohusiana na inayoeleweka kwa pamoja na Kixhosa (Spiegler et al., 2010).

12 http://www.speech.sri.com/projects/srilm

13 https://github.com/uiuc-sst/g2ps

## Marejeo

The Arabic Alphabet: Vowels. [Online; accessed 14. Dec. 2023].

Gabe Adugna. 2023. Research: Language Learning - Amharic: Home. [Online; accessed 14. Dec. 2023].

Hanan Aldarmaki and Ahmad Ghannam. 2023. Diacritic Recognition Performance in Arabic ASR. In Proc. INTERSPEECH 2023, pages 361–365.

Rosana Ardila, Megan Branson, Kelly Davis, Michael Kohler, Josh Meyer, Michael Henretty, Reuben Morais, Lindsay Saunders, Francis Tyers, and Gregor Weber. 2020. Common voice: A massively-multilingual speech corpus. In Proceedings of the Twelfth Language Resources and Evaluation Conference, pages 4218–4222, Marseille, France. European Language Resources Association.

Israel Abebe Azime and Nebil Mohammed. 2021. An amharic news text classification dataset. In AfricaNLP.

Martijn Bartelds, Nay San, Bradley McDonnell, Dan Jurafsky, and Martijn Wieling. 2023. Making More of Little Data: Improving Low-Resource Automatic Speech Recognition Using Data Augmentation. ACL Anthology, pages 715–729.

Alexis Conneau, Alexei Baevski, Ronan Collobert, Abdelrahman Mohamed, and Michael Auli. 2021. Unsupervised Cross-Lingual Representation Learning for Speech Recognition.

Alexis Conneau, Min Ma, Simran Khanuja, Yu Zhang, Vera Axelrod, Siddharth Dalmia, Jason Riesa, Clara Rivera, and Ankur Bapna. 2022. FLEURS: Few-shot Learning Evaluation of Universal Representations of Speech. arXiv.

Contributors to Wikimedia projects. 2023. Arabic diacritics - Wikipedia. [Online; accessed 14. Dec. 2023].

Mathias Creutz and K. Lagus. 2005. Unsupervised morpheme segmentation and morphology induction from text corpora using morfessor 1.0.

Arindrima Datta, Bhuvana Ramabhadran, Jesse Emond, Anjuli Kannan, and Brian Roark. Language-Agnostic Multilingual Modeling. In ICASSP 2020 - 2020 IEEE International Conference on Acoustics, Speech and Signal Processing (ICASSP), pages 04–08. IEEE.

Nic J. de Vries, Marelie H. Davel, Jaco Badenhorst, Willem D. Basson, Febe de Wet, Etienne Barnard, and Alta de Waal. 2014. A smartphone-based ASR data collection tool for under-resourced languages. Speech Communication, 56:119–131.

Phat Do, Matt Coler, Jelske Dijkstra, and Esther Klabbers. 2022. Text-to-Speech for Under-Resourced Languages: Phoneme Mapping and Source Language Selection in Transfer Learning. ACL Anthology, pages 16–22.

Siyuan Feng, Piotr Żelasko, Laureano Moro-Velázquez, Ali Abavisani, Mark Hasegawa-Johnson, Odette Scharenborg, and Najim Dehak. 2021. How Phonotactics Affect Multilingual and Zero-Shot ASR Performance.

M. Gales, K. Knill, A. Ragni, and S. Rath. 2014. Speech recognition and keyword spotting for low-resource languages: Babel project research at CUED. Workshop on Spoken Language Technologies for Under-resourced Languages.

Heting Gao, Junrui Ni, Yang Zhang, Kaizhi Qian, Shiyu Chang, and Mark Hasegawa-Johnson. 2021. Zero-Shot Cross-Lingual Phonetic Recognition with External Language Embedding.

José Ignacio Hualde. 2005. The sounds of spanish.

Jacob Kahn, Ann Lee, and Awni Hannun. Self-Training for End-to-End Speech Recognition. In ICASSP 2020 - 2020 IEEE International Conference on Acoustics, Speech and Signal Processing (ICASSP), pages 04–08. IEEE.

Shreya Khare, Ashish R. Mittal, Anuj Diwan, Sunita Sarawagi, P. Jyothi, and Samarth Bharadwaj. 2021. Low Resource ASR: The Surprising Effectiveness of High Resource Transliteration. Interspeech.

Ajinkya Kulkarni, Atharva Kulkarni, Sara Abedalmon'em Mohammad Shatnawi, and Hanan Aldarmaki. 2023. ClArTTS: An Open-Source Classical Arabic Text-to-Speech Corpus. In Proc. INTERSPEECH 2023, pages 5511–5515.

Wolf Leslau. 2000. Introductory grammar of Amharic, volume 21. Otto Harrassowitz Verlag.

Xinjian Li, Florian Metze, David R. Mortensen, Alan W. Black, and Shinji Watanabe. 2022. ASR2K: Speech Recognition for Around 2000 Languages without Audio.

Vineel Pratap, Andros Tjandra, Bowen Shi, Paden Tomasello, Arun Babu, Sayani Kundu, Ali Elkahky, Zhaoheng Ni, Apoorv Vyas, Maryam Fazel-Zarandi, Alexei Baevski, Yossi Adi, Xiaohui Zhang, Wei-Ning Hsu, Alexis Conneau, and Michael Auli. 2023. Scaling Speech Technology to 1,000+ Languages. arXiv.

Alec Radford, Jong Wook Kim, Tao Xu, Greg Brockman, Christine McLeavey, and Ilya Sutskever. 2022. Robust Speech Recognition via Large-Scale Weak Supervision. arXiv.

Aku Rouhe, Anja Virkkunen, Juho Leinonen, and Mikko Kurimo. 2022. Low Resource Comparison of Attention-based and Hybrid ASR Exploiting wav2vec 2.0. In Proc. Interspeech 2022, pages 3543–3547.

Sebastian Spiegler, Andrew van der Spuy, and Peter A. Flach. 2010. Ukwabelana - An open-source morphological Zulu corpus. ACL Anthology, pages 1020–1028.

Martha Yifiru Tachbelie, Solomon Teferra Abate, and Laurent Besacier. 2014. Using different acoustic, lexical and language modeling units for ASR of an under-resourced language – Amharic. Speech Communication, 56:181–194.

Martha Yifiru Tachbelie, Solomon Teferra Abate, and Tanja Schultz. 2020a. Analysis of GlobalPhone and Ethiopian languages speech corpora for multilingual ASR. In Proceedings of the Twelfth Language Resources and Evaluation Conference, pages 4152–4156, Marseille, France. European Language Resources Association.

Martha Yifiru Tachbelie, Solomon Teferra Abate, and Tanja Schultz. 2020b. DNN-based multilingual automatic speech recognition for Wolaytta using Oromo speech. In Proceedings of the 1st Joint Workshop on Spoken Language Technologies for Under-resourced languages (SLTU) and Collaboration and Computing for Under-Resourced Languages (CCURL), pages 265–270, Marseille, France. European Language Resources association.

Changhan Wang, Morgane Riviere, Ann Lee, Anne Wu, Chaitanya Talnikar, Daniel Haziza, Mary Williamson, Juan Pino, and Emmanuel Dupoux. 2021. VoxPopuli: A large-scale multilingual speech corpus for representation learning, semi-supervised learning and interpretation. In Proceedings of the 59th Annual Meeting of the Association for Computational Linguistics and the 11th International Joint Conference on Natural Language Processing (Volume 1: Long Papers), pages 993–1003, Online. Association for Computational Linguistics.

Qiantong Xu, Alexei Baevski, and Michael Auli. 2022. Simple and Effective Zero-shot Cross-lingual Phoneme Recognition.

Piotr Żelasko, Laureano Moro-Velázquez, Mark Hasegawa-Johnson, Odette Scharenborg, and Najim Dehak. 2020. That Sounds Familiar: An Analysis of Phonetic Representations Transfer Across Languages.
