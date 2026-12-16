> Machine translation (sw) of "Real-Time Spoken Instruction Following and Translation in Ugandan Languages" by Benjamin Akera, Tim Wenjie Hu, Patrick Walukagga, Evelyn Nafula Ouma, Yiga Gilbert, Ernest Tonny Mwebaze, John Quinn, https://aclanthology.org/2026.africanlp-main.20/, licensed Creative Commons Attribution 4.0 International (https://creativecommons.org/licenses/by/4.0/). Translation by Ernst van Gassen (Arktos AI Lab), made with open models (fix-deepseek-v4-pro, glossary, madlad-7b, opus-mt, qwen3.6-27b); checked against the original by automated review, and sentences with errors were replaced by another open-model translation; not reviewed by a human; changes were made.

## Kufuatilia na kutafsiri maelekezo kwa lugha za Uganda kwa wakati halisi

Benjamin Akera, Tim Wenjie Hu, Patrick Walukagga, Evelyn Nafula Ouma, Yiga Gilbert, Ernest Tonny Mwebaze, John Quinn

**Taasisi**  
Benjamin Akera, Tim Wenjie Hu, Patrick Walukagga, Evelyn Nafula Ouma,  
Gilbert Yiga, Engineer Bainomugisha, Ernest Tonny Mwebaze and John Quinn  
Sunbird AI, Kampala, Uganda  
Corresponding Authors: (info, bakera)@sunbird.ai

## Muhtasari

Lugha nyingi husemwa hasa badala ya kuandikwa, na ili kuleta manufaa ya LLM kwa wasemaji wa lugha hizo, ni muhimu kwamba mifano ishughulikie hali ya sauti. Njia ya kawaida ni kuchanganya mifano ya ASR, LLM na TTS pamoja, ingawa hii husababisha mifumo yenye latensi ya juu, na kuifanya isifaae kwa mwingiliano wa asili, wa wakati halisi. Tunaelezea matokeo ya kuchukua sehemu ya kisimbuzi ya mfano unaotegemea Whisper uliofundishwa kutambua lugha kumi za kawaida nchini Uganda, na kutumia usanifu wa Ultravox kukadiria matokeo yake moja kwa moja kwenye nafasi ya upachikaji wa ingizo la mfano wa maandishi unaotegemea Qwen 3 32B, pia uliofundishwa kuwa na ufahamu wa lugha hizo. Matokeo ni LLM ya sauti yenye usahihi wa juu na ucheleweshaji mdogo sana. Kwa maingizo mengi ya usemi, tunaweza kuanza kutiririsha jibu la maandishi ndani ya milisekunde 50 tu, na jibu la sauti ndani ya takriban sekunde moja, na kufanya mwingiliano wa usemi wa wakati halisi na LLM uwezekane kwa mara ya kwanza katika lugha hizi. Mfano huo unapatikana kama programu huria kwenye Hugging Face.

## 1 Utangulizi

LLM za hotuba ni muhimu sana kwa lugha ambazo hutumiwa hasa kwa kusema badala ya kuandikwa. Wakati matumizi ya vitendo yanahitaji ingizo la hotuba kwa LLM katika lugha yenye rasilimali chache, njia ya kawaida zaidi ni kufunza tofauti mfumo wa kutambua hotuba (ASR) na kwa hiari mfumo wa tafsiri ya mashine (MT), kisha kuunganisha pamoja ili maandishi yafikishwe kama ingizo kwa LLM. Mapungufu ya njia hii ni kwamba (1) ucheleweshaji ni wa juu, kwani mifumo ya ASR na MT lazima ikamilie kutengeneza alama kabla LLM inaweza kuanza; (2) makosa huongezeka katika mfululizo wa mifumo, mara nyingi kusababisha pato lisilo na maana katika hali ya lugha zenye rasilimali chache.

p01-01.png

Kielelezo 1: Usanifu wa LLM ya hotuba ya mtindo wa Ultravox: Hali za kisimbuzi cha Whisper zinageuzwa na projekta inayoweza kufundishwa ndani ya nafasi ya upachikaji ya ingizo ya modeli ya maandishi, ili maingizo ya hotuba na maandishi yaweze kuunganishwa. TTS ni hiari.

Katika kazi hii, tunatumia matokeo ya hivi karibuni katika kuunganisha mifano ya ASR na LLM katika ngazi ya kina zaidi kuliko alama za maandishi kwa mazingira ya rasilimali ya chini, hasa lugha za Uganda na Afrika Mashariki. Usanifu wa Ultravox (Fixie AI, 2024) ni projekta ya mstari ya aina nyingi inayochukua upachikaji wa vipimo vingi kutoka sehemu ya kisimbuzi ya mfano wa ASR na kuuelekeza kwenye vipimo vya ingizo la LLM. Mtindo wa LLM unaotokana na hotuba iliyounganishwa hufundishwa ili matokeo yawe sawa bila kujali kama maagizo yanaingizwa kama maandishi au kusoma kama hotuba.

Kuanzia na mafunzo ya mfano wa ASR na maandishi ya lugha nyingi LLM kwa lugha zetu za maslahi (Luganda, Runyankore, Acholi, Ateso na Lugbara) kisha tunatumia mbinu hii ya multimodal projector kuunda mfano mmoja wa usemi ambao unaweza kujibu maagizo ya sauti moja kwa moja, bila kuhitaji hatua ya ASR tofauti. Tunathibitisha kuwa hii inasababisha mfumo ambao una latency ya chini sana na usahihi wa juu kwa tafsiri ya sauti na kufuata maagizo.

Mchango wa makala hii ni:

Tunaelezea uundaji wa modeli ya kwanza ya LLM ya sauti, kwa ufahamu wetu, yenye uwezo wa kutafsiri kwa wakati halisi na kutoa majibu kwa maagizo ya kusemwa katika baadhi ya lugha za Afrika.

Badala ya kuongeza adapter ya Ultravox kwenye LLM iliyotengenezwa tayari kama Gemma au Llama, tunaonyesha jinsi hii inavyoweza kutumika kwenye LLM yenye lugha nyingi na mifumo ya ASR ambayo imetengenezwa peke yake ili kuwa na uelewa wa lugha mpya kadhaa.

Tunapanua mnyororo wa mafunzo wa Ultravox, hasa kwa kutumia Group Relative Policy Optimisation kwa mafunzo ya baadaye ya LLM.

Zaidi ya hayo, tunafanya mfano huo upatikane hadharani, ambao tunatumaini utaleta maendeleo kuelekea matumizi muhimu ya usemi, kwa mfano katika elimu, huduma za afya na tafsiri ya wakati halisi.

## 2 Kazi Zinazohusiana

Mifumo ya Lugha ya Hotuba: Kazi ya hivi karibuni imeenda zaidi ya mistari ya ASR-LLM iliyopangwa kuelekea uelewa wa hotuba kutoka mwanzo hadi mwisho. Qwen Audio (Chu et al., 2023) na Qwen2-Audio (Chu et al., 2024) hupanua familia ya Qwen LLM kwa vichunguzi vya sauti vinavyoonyesha utendaji imara katika kazi za kutambua hotuba, tafsiri na hoja za sauti katika lugha kadhaa. Moshi anaanzisha mfumo wa mazungumzo ya kuzungumza kikamilifu unaoweza kusikiliza na kuzungumza kwa wakati mmoja na latency chini ya 200ms (Défossez et al., 2024). Zinazohusiana zaidi na kazi yetu, Ultravox (Fixie AI, 2024) inapeleka matokeo ya encoder ya Whisper moja kwa moja ndani ya nafasi ya embedding ya LLM kupitia projector ya multimodal nyepesi, ikiepuka transkripsi ya wazi huku ikihifadhi uwezo wa kutumia msingi wowote wa LLM wenye uzito wazi. Tunachukua usanifu huu kwa sababu ya uwezo wake wa kugawanyika kwa moduli: kisimbuzi cha sauti na LLM vinaweza kufunzwa kwa kujitegemea na kisha kusawazishwa kupitia projekta pekee.

ASR ya lugha za Kiafrika na lugha zenye rasilimali chache: Ingawa mifano mikubwa kama vile Whisper (Radford et al., 2023) na MMS (Pratap et al., 2024) inajumuisha baadhi ya lugha za Kiafrika, upatikanaji wake bado ni mdogo na ufanisi wake ni mdogo sana ukilinganisha na lugha zenye rasilimali nyingi. Juhudi za hivi karibuni zimezalisha seti za data zinazolenga kama vile SALT (Owomugisha et al., 2023; Nakatumba-Nabende et al., 2024), Commonvoice (Ardila et al., 2020), Flores na Mradi wa NLLB (Pratap et al., 2024) zinazowezesha mifano iliyoboreshwa na usahihi ulioboreshwa sana. Hata hivyo, maendeleo haya katika ASR hayajaambatana na LLM zenye uwezo wa kuelewa na kutokeza maandishi katika lugha hizo. Kwa maarifa yetu, hakuna kazi ya awali iliyotumia miundo ya LLM za sauti asilia kwa lugha za kikanda za Afrika. LLM za Sauti zinazopo zinaangazia hasa lugha zenye rasilimali nyingi au kutegemea tafsiri kwa Kiingereza kama hatua ya kati. Tunaunganisha vipengele vilivyofunzwa kivyake: enkoder ya Whisper iliyotengenezwa kwa lugha 10 za Uganda na LLM yenye ufahamu wa asili wa lugha hizo, ikiwezesha mawasiliano ya moja kwa moja bila makosa ya mtiririko au matatizo ya tafsiri. Mfumo wetu unafikia usahihi sawa na njia ya mfululizo, lakini na ucheleweshaji mdogo sana wa hadi 50ms hadi token ya kwanza.

## 3 Mfano

Muundo wetu (Kielelezo 1) unafuata muundo wa Ultravox (Fixie AI, 2024), ukijumuisha vipengele vitatu: (1) enkodi ya sauti inayobadilisha hotuba kuwa maelezo endelevu, (2) mpangaji wa multimodal unaopanga maelezo haya ndani ya nafasi ya upachikaji ya LLM, na (3) modeli kubwa ya lugha inayozalisha maandishi kulingana na sauti iliyopangwa. Kufuatia tasonomia ya hivi karibuni (Arora et al., 2025), mfumo wetu unaweza kuelezwa kama modeli ya lugha yenye uelewa wa hotuba: LLM iliyoboreshwa na enkodi ya hotuba inayochakata sauti moja kwa moja, badala ya kutegemea ASR iliyopangwa mfululizo.

Kisimbuzi cha sauti. Tunatumia kisimbuzi kutoka kwa mfano wa Whisper Large V3 (Radford et al., 2023) ulioboreshwa kwa lugha kumi za Uganda. Kwa kuzingatia sauti ya ingizo, encoder hutoa mfuatano wa hali zilizofichwa h ∈ RT ×1280, ambapo T inategemea muda wa sauti. Sehemu ya kifumbuzi ya mfano wa Whisper imetupiliwa mbali; LLM kubwa zaidi ya lugha nyingi tunayoiongeza hapa chini inakuwa kifumbuzi kipya. Encoder hupokea sauti ya 16 KHz, inayotumika kuhesabu spektrogramu ya log Mel yenye vipimo 80 kwenye dirisha la ms 25 kwa hatua ya ms 10. Tabaka za encoder za Whisper hupunguza kipimo cha wakati kwa kigawo cha 2, ili kila fremu ya encoding inayotokana naayo iwakilishe sauti ya ms 20.

Projekta ya aina nyingi. Projekta hiyo inaunganisha nafasi za uwakilishi wa sauti na maandishi. Kufuatia Ultravox, kwanza tunatumia operesheni ya kupangilia inayounganisha fremu 8 zilizo karibu, ikipunguza urefu wa mfuatano hadi fremu 6.25 kwa sekunde huku ikiongeza vipimo hadi 1280 × 8 = 10240. Hii ni muhimu kwa ufanisi: matokeo ghafi ya kisimbuzi yangetoa vinginevyo mfuatano mrefu usiokubalika kwa umakini wa LLM. Vipengele vilivyopangwa vinapita kupitia MLP yenye tabaka mbili yenye uwezo wa SwiGLU na usawa wa RMS, ikitoa embeddings zinazolingana na kipimo cha ndani cha LLM.

Kipangaji kinapimwa ili kupunguza hasara ya entropi ya mchanganyiko kwenye tokeni za uandishi. Zaidi ya hayo, tunatumia mkengeuko wa KL ili kuhimiza upachikaji wa sauti uliokadiriwa ulingane na upachikaji wa maandishi wa unukuzi sawa, hivyo kuhakikisha upatanishi wa namna za data. Lengo la mafunzo haya ni kwamba LLM inapaswa kutoa logiti zinazofanana kwa maudhui fulani ya prompt, bila kujali kama maneno hayo yako katika umbo la maandishi au la kusemwa.

Mfano wa lugha. Tunatumia Sunflower-32B (Akera et al., 2025), iliyojengwa kwa msingi wa Qwen 3 32B na kubadilishwa kwa ajili ya lugha za Uganda kupitia mafunzo ya awali ya kuendelea na urekebishaji wa maelekezo kwenye korasi ya data ya lugha za Uganda. Wakati wa makisio, upachikaji wa sauti uliokadiriwa huchukua nafasi ya vipashio msingi vya kishikilia nafasi katika mfuatano wa ingizo, na LLM huzalisha maandishi kwa njia ya autoregressive.

Text-to-speech. Matokeo ya maandishi-kwa-mazungumzo ni chaguo-msingi, lakini hupendelea kuruhusu mwingiliano kamili wa kuzungumza na mfano. Tunatumia toleo la SparkTTS lililoboreshwa kuzalisha sauti kwa Kiingereza cha Uganda, Luganda, Acholi, Lugbara, Runyankole na Ateso, na kisha kutumia uboreshaji wa makisio kutuma nyuma sauti sentensi kwa sentensi na ucheleweshaji wa milisekunde chache mia.

## 4 Mafunzo

Kila sehemu huzoezwa kwa kujitegemea kabla ya kufuata mpangilio wa projekta.

## 4.1 Kisimbuzi cha Usemi

Mfano wa Whisper Large V3 uliboreshwa kwenye seti ya data ya SALT (Owomugisha et al., 2023), ambayo hutoa usemi ulionakiliwa katika lugha kumi za kawaida nchini Uganda: Kiingereza, Luganda, Acholi, Lugbara, Ateso, Runyankole, Lumasaba, Lusoga, Kiswahili, na Kinyarwanda. Mafunzo yalijumuisha vipashio msingi maalum vya lugha, kuwezesha utambuzi unaozingatia lugha bila utambulisho wa wazi kama hatua ya uchakataji wa awali. Mfano unaotokana unafikia WER ya 1.8% kwenye Kiingereza, 14.2% kwenye Luganda, na 11.1% kwenye Kinyarwanda. Toleo lililoboreshwa kwa takriban saa 1,400 za hotuba ya Kinyarwanda lilipata WER ya 7.1%, na kushika nafasi ya kwanza katika shindano la Digital Umuganda ASR.

## 4.2 Mfano wa Lugha

Sunflower-32B (Akera et al., 2025) inajenga juu ya Qwen 3 kupitia mafunzo ya awali yanayoendelea kwa takribani herufi bilioni moja za maandishi ya lugha za Uganda, ikiwa ni pamoja na vitabu vilivyowekwa kidijitali, unukuzi, na korasi sambamba katika lugha 31. Mfano huo kisha hupitia uboreshaji unaosimamiwa kwa kutumia LoRA kwa ufuataji wa maagizo, ukisisitiza kazi za tafsiri, ukifuatiwa na kuimarisha mafunzo kupitia Direct Preference Optimization ili kupunguza halusinesheni. Kwenye vipimo vya tafsiri, Sunflower-32B inafikia utendaji wa kiwango cha juu kabisa cha sasa katika lugha 24 kati ya 31 za Uganda, ikizidi GPT-4o na Gemini 2.5 Pro katika mwelekeo wa xx→eng na eng→xx.

## 4.3 Upatanishi wa Projekta

Kwa encoder na LLM zikizimwa, tunafunza projector tu kwenye data ya pamoja ya hotuba-transcription kutoka SALT. Mafunzo yanafuata muundo wa msingi wa mazungumzo ambapo kila mfano umepangwa kama:

p03-01.png

Tunabadilisha njia ya mafunzo ya Ultravox kutumia kidokezo maalum kwa tafsiri ("Tafsiri kwa [lugha]: [maandishi yanayotafsiriwa]") ambayo inalingana na miundo ya kurekebisha maagizo ya LLM ya Sunflower. Hii inahakikisha LLM inatambua muundo wa kazi kutoka kwenye mafunzo yake ya awali, ikipunguza mzigo kwa projekta kujifunza upatanishi wa modi na ubainishaji wa kazi kwa wakati mmoja.

Nafasi ya <|audio|> hubadilishwa na viambatanishi vya sauti vilivyochorwa wakati wa upitishaji mbele.

Tunatumia maingizo yanayotambua lugha, tukiingiza jina la lugha iliyogunduliwa (k.m., "Luganda", "Acholi") ili kuipa modeli muktadha wa lugha ulio wazi.

Hasara inahesabiwa tu kwenye alama za majibu ya msaada; alama za mfumo na mtumiaji zimefunikwa. Hii inaelekeza ujifunzaji kwenye kazi ya unukuzi badala ya ujenzi upya wa ingizo. Sampuli za sauti zinasafishwa hadi urefu wa muda kati ya sekunde 0.5 na 25.

Tunafunza kwa epoki 2 kwa ukubwa wa kundi 4 na uunganishaji wa gradient kwa hatua 8 (ukubwa wa kundi thabiti 32). Tunatumia AdamW kwa kiwango cha kujifunza 2 × 10-5, ratiba ya cosine ya kupungua, na hatua 500 za warmup.

Kwa hiari, tunatumia LoRA kwenye kisimbuzi na LLM kwa uboreshaji wa pamoja: daraja la matriki 32 kwa tabaka za umakini za kisimbuzi cha sauti, na daraja la matriki 64 kwa umakini wa LLM na makadirio ya feed-forward. Hii inaruhusu urekebishaji mdogo wa backbone zilizogandishwa huku ikidumisha gharama za kikokotozi katika kiwango kinachoweza kudhibitiwa.

## 4.4 Mafunzo ya Baada ya Awali ya LLM

LLM iliyoboreshwa kwa maagizo (Sehemu 4.2) mara kwa mara hujibu kwa mazungumzo kwa maingizo badala ya kufuata maagizo halisi ya kazi. Kwa mfano, ukipewa "Transcribe: Nisimulie hadithi kuhusu mbuzi", mfano unaweza kutengeneza hadithi badala ya kurudia maandishi ya ingizo. Tabia hii, ingawa ni asili kwa majibu ya maswali, hupunguza utendaji kazi kwa kazi za uandishi upya na tafsiri ambapo pato la neno kwa neno linahitajika. Tunashughulikia hili kupitia mafunzo ya baada ya awamu mbili. Kwanza, tunafanya uboreshaji unaosimamiwa kwenye mifano inayooanisha maingizo na matokeo halisi yanayotarajiwa. Hilo laanzisha tabia ya msingi ya kunakili. Pili, tunatumia Group Relative Policy Optimization (GRPO) (Guo et al., 2025) na kazi ya zawadi kulingana na umbali hasi wa kuhariri kati ya pato la mfano na uandishi unaotarajiwa. Kwa kila ingizo, tunazalisha ukamilishaji mwingi na kuwatuza wale walio na umbali mdogo wa Levenshtein kwa lengo, tukiadhibu mkengeuko hadi upeo wa herufi 100. Mchakato huu wa kujifunza kuimarisha unaimarisha utii wa mfano kwa uandishi halisi hata wakati pembejeo inafanana na swali au maagizo.

## 5 Matokeo

Tunatathmini unukuzi (WER) na tafsiri ya hotuba (BLEU) katika seti za majaribio za SALT, tukishughulikia jozi 10 za lugha kwa tafsiri (mielekeo 5 xx→eng na 5 eng→xx) na lugha 8 kwa unukuzi.

Jedwali 1: Ubora wa tafsiri ya hotuba (BLEU ↑). Yetu: mfano wa Ultravox. Mfuatano: unukuzi wa Whisper ukifuatiwa na tafsiri ya Sunflower. Maandishi pekee: Sunflower ikitafsiri maandishi sahihi (kikomo cha juu kabisa).

p04-01.png

Tafsiri ya hotuba. Jedwali 1 linailinganisha mfumo wetu wa Ultravox dhidi ya mifumo miwili ya msingi: (1) mfumo uliounganishwa unaoandika kwa kutumia Whisper kisha kutafsiri kwa kutumia Sunflower, na (2) orakuli inayotafsiri kutoka kwa maandishi ya ukweli wa msingi. Mfumo wetu unalingana na mfumo uliounganishwa wa msingi katika jozi nyingi za lugha (Jedwali 1), ukifikia 38.2 BLEU kwenye Luganda→Kiingereza ikilinganishwa na 38.3 kwa mfumo uliounganishwa. Kwa hiyo tunaweza kulingana na usahihi wa tafsiri ya mfumo uliounganishwa, lakini kwa ucheleweshaji mdogo sana, ukiwezesha tafsiri ya hotuba kwa wakati halisi katika lugha hizi kwa mara ya kwanza.

Kufuata maagizo. Faida kuu ya usanifu wetu ni kwamba modeli hujumlisha kwa kawaida zaidi ya kazi za unukuzi na tafsiri zilizoonekana wakati wa mafunzo ya projekta. Tunapoacha maagizo yoyote ya maandishi na kuuelekeza mfano kwa ingizo la sauti pekee, hurejea kwenye tabia ya msaidizi wa mazungumzo, na hivyo kuruhusu mwingiliano huru wa sauti. Jedwali 2 linaonyesha mfano ambapo mfano unajibu swali la ukweli kwa lugha ya Luganda. Uwezo huu unaonekana kwa sababu tunafunza tu kwa kutumia tokeni za majibu, na kuruhusu uwezo wa LLM wa kufuata maagizo kusafirishwa moja kwa moja hadi kwenye modality ya sauti.

Unukuzi. Jedwali 3 linalinganisha mfumo wetu dhidi ya mfumo kamili wa Whisper encoder-decoder uliofunzwa kwa data sawa. Kwa unukuzi tupu, mfano wetu unafanya kazi duni kuliko Whisper, kama ilivyotarajiwa: tunatupa kifumbuzi cha Whisper (kilichoboreshwa kwa ajili ya unukuzi) na badala yake kutumia LLM ya matumizi ya jumla inayowezesha uwezo mpana zaidi. Tunapoangalia muundo wa makosa, viwango vya juu vya makosa ya maneno vinatokana na sababu mbili. Kwanza, mfano una uwezekano wa kujibu kwa mazungumzo unapoulizwa kunukuu hotuba iliyo na swali au kitu kinachosikika kama maagizo. Pili, modeli mara nyingi hufafanua kwa maneno mengine maana ya kile kilichosemwa katika maandishi, badala ya unukuzi halisi wa neno kwa neno. Majaribio ya awali tuliyofanya na Group Relative Policy Optimisation yanaonyesha kuwa pengo hili linaweza kupunguzwa, ambayo itakuwa lengo la kazi ya siku zijazo.

Jedwali 2: Mfano wa jibu la mfano wakati wa kupewa maagizo ya sauti kwa lugha ya Luganda. Wakati wa kupewa maagizo ya sauti na hakuna maagizo ya maandishi, mfano hujibu kama msaidizi wa mazungumzo. Jibu linazalishwa moja kwa moja kutoka kwa sauti, bila hatua yoyote tofauti ya ASR.

p05-01.png

Jedwali 3: Ubora wa unukuzi (WER ↓, wastani %). Thamani za Whisper zinatoka kwa mfano wa kawaida wa kisimbuzi-kifumbuzi uliofunzwa kwenye data ileile. Mfano wetu unabadilisha usahihi wa unukuzi ili kuwa na uwezo wa kusaidia kazi tofauti na kupunguza ucheleweshaji.

p05-02.png

Ucheleweshaji. Jedwali 4 linaripoti ucheleweshaji wa makisio uliopimwa kwenye GPU ya A100-80GB kwa kutumia vLLM. Mfano wetu unafikia wastani wa kati wa muda-hadi-tokeni-ya-kwanza (TTFT) wa 55ms baada ya kupasha joto, hivyo kuwezesha matokeo sikivu ya mtiririko. Ombi la kwanza baada ya kuanzisha baridi linasababisha ucheleweshaji wa ∼8s kutokana na kupakia mfano na uanzishaji wa hifadhi ya KV; maombi yanayofuata yanapata faida kutoka kwa uhifadhi wa kiambishi awali (kiwango cha kupatikana kwenye akiba >85%).

Jedwali 4: Ucheleweshaji kwenye A100-80GB. Muda hadi kipashio msingi cha kwanza (TTFT) hupima ucheleweshaji wa upande wa seva kutoka kwa kupokea ombi hadi kipashio msingi cha kwanza kilichotengenezwa. Mfumo uliounganishwa hauwezi kutoa matokeo hadi Whisper itakapokamilika, na hivyo kuifanya TTFT halisi isiwe na ufafanuzi. Haijumuishi uanzishaji wa awali (cold start) (∼8s).

p05-03.png

Msingi wa mfuatano hauwezi kusambaza matokeo hadi Whisper ikamilishe unukuzi kamili. Usanifu wa kisimbuzi-kifumbuzi wa Whisper huchakata muktadha mzima wa sauti kwa kutumia sehemu zote za sauti ikiwemo zile za baadaye, hivyo kuzuia matokeo ya nyongeza (Radford et al., 2023). Kizuizi hiki cha usanifu husababisha ucheleweshaji unaozidi sekunde moja kwa matamshi ya kawaida, mara kumi polepole kuliko mfano wetu wa mwisho-kwa-mwisho. Tofauti hii ni muhimu kwa maombi ya wakati halisi kama vile tafsiri ya moja kwa moja na wasaidizi wa sauti.

## 6 Mapungufu

Baadhi ya vikwazo vinahitaji majadiliano. Kwanza, usahihi wa unukuzi unafuata nyuma ya mfumo wa Whisper pekee, na kuonyesha usawazishaji kati ya ucheleweshaji na uaminifu wakati wa kutupa kifumbuzi. Hatua zinazoweza kupunguza athari hizi ni pamoja na kuongeza kisimbuzi kingine cha sauti, kwa mfano kinachotegemea Wav2Vec2, na kuunganisha upachikaji wa ingizo pamoja ili kupata uwakilishi bora wa sauti ya ingizo. Pili, mara kwa mara mfano huo hufafanua kwa maneno mengine matamshi au hujibu kwa mazungumzo maswali badala ya kunukuu neno kwa neno. Tabia hizi zimerithiwa kutoka kwa LLM iliyoboreshwa kwa maagizo na zinaweza kupunguzwa kwa sehemu kupitia kuimarisha mafunzo, kama inavyoonyeshwa katika Jedwali 3. Hatimaye, tathmini yetu inalenga katika kutafsiri na kuandika; uwezo wa mfano kwa maagizo magumu zaidi yaliyosemwa (mfano, mazungumzo ya mzunguko, kufikiria juu ya sauti) bado haijachunguzwa.

Masuala ya ufanisi. Mfumo wetu unahitaji GPU ya A100-80GB kwa makisio, jambo linalozuia upatikanaji katika mazingira yenye rasilimali chache. Njia kadhaa zipo kwa ajili ya kuboresha ufanisi:

1. Quantization kupitia GPTQ au AWQ inaweza kupunguza mahitaji ya kumbukumbu hadi GB 20 (quantization ya biti 4) kukiwa na upotevu mdogo wa ubora.

2. Backbones ndogo: usanifu modular inaruhusu kujitegemea scaling ya kila sehemu. Kutumia Whisper Small au Medium pamoja na LLM ya 7B-14B kungepunguza mahitaji ya kumbukumbu kutoka 80GB hadi chini ya 20GB, kukiwa na usawazishaji unaotarajiwa kati ya faida na hasara katika usahihi wa unukuzi kwa lugha zenye rasilimali chache.

3. Distillation: Projekta ya usemi inaweza kuhamishiwa kwa LLM ndogo ya mwanafunzi. Tunaacha tathmini ya utaratibu ya mabadilishano haya ya ufanisi kwa kazi ya baadaye, lakini tunaona kwamba muundo wa moduli wa usanifu wetu hufanya marekebisho hayo kuwa rahisi.

## 7 Hitimisho

Tuliwasilisha modeli ya kwanza kubwa ya lugha asilia ya usemi kwa lugha za Uganda, ikichanganya kisimbuzi cha Whisper kilichoboreshwa kwenye SALT na modeli ya lugha ya Sunflower-32B kupitia projekta ya aina nyingi ya Ultravox. Mfano wetu hujibu maagizo ya usemi huru na hulingana na ubora wa tafsiri wa mfuatano wa Whisper→LLM huku ukipunguza muda-hadi-tokeni-ya-kwanza kutoka zaidi ya sekunde moja hadi milisekunde 55, ukiwezesha matumizi ya utiririshaji wa wakati halisi kwa mara ya kwanza katika lugha hizi. Tathmini yetu inalenga katika kuandika na kutafsiri kwa mzunguko mmoja; mazungumzo ya mzunguko mwingi, kujibu maswali kwa kuzungumza, na kufuata maagizo yaliyozuiliwa bado yanahitaji kutathminiwa kwa utaratibu, kwa kusubiri maendeleo ya vigezo vilivyojengwa kwa lengo la lugha za Uganda. Hata hivyo, ushahidi wa ubora unaonyesha kuwa uwezo wa mazungumzo wa LLM unahamishwa kwa ufanisi hadi kwenye modality ya sauti.

Kazi ya baadaye itapanua upatikanaji wa lugha za Afrika, kuboresha uaminifu wa uandishi kwa njia ya kujifunza kuimarisha, na kupunguza latency ya TTS ili kuwezesha mazungumzo ya full-duplex. Tunatoa mifano yetu ili kusaidia utafiti zaidi juu ya LLMs za asili ya sauti kwa lugha za rasilimali ndogo.

## Shukrani

Tunatambua wataalamu wa lugha, walimu, na watafsiri kutoka Chuo Kikuu cha Makerere ambao uzoefu wao uliwezesha ukusanyaji wa data hii. Twashukuru timu ya Ultravox kwa kazi yao kubwa ya kuchapisha, na wapitiaji wasiojulikana ambao maoni yao yaliboresha karatasi hiyo.

## Maelezo

1 https://www.kaggle.com/competitions/kinyarwanda-automatic-speech-recognition-track-b

## Marejeo

Benjamin Akera, Evelyn Nafula Ouma, Gilbert Yiga, Patrick Walukagga, Phionah Natukunda, Trevor Saaka, Solomon Nsumba, Lilian Teddy Nabukeera, Joel Muhanguzi, Imran Sekalala, and 1 others. 2025. Sunflower: A new approach to expanding coverage of african languages in large language models. arXiv preprint arXiv:2510.07203.

Rosana Ardila, Megan Branson, Kelly Davis, Michael Kohler, Josh Meyer, Michael Henretty, Reuben Morais, Lindsay Saunders, Francis Tyers, and Gregor Weber. 2020. Common voice: A massively-multilingual speech corpus. In Proceedings of the twelfth language resources and evaluation conference, pages 4218-4222.

Siddhant Arora, Kai-Wei Chang, Chung-Ming Chien, Yifan Peng, Haibin Wu, Yossi Adi, Emmanuel Dupoux, Hung-Yi Lee, Karen Livescu, and Shinji Watanabe. 2025. On the landscape of spoken language models: A comprehensive survey. arXiv preprint arXiv:2504.08528.

Yunfei Chu, Jin Xu, Qian Yang, Haojie Wei, Xipin Wei, Zhifang Guo, Yichong Leng, Yuanjun Lv, Jinzheng He, Junyang Lin, and 1 others. 2024. Qwen2-audio technical report. arXiv preprint arXiv:2407.10759.

Yunfei Chu, Jin Xu, Xiaohuan Zhou, Qian Yang, Shiliang Zhang, Zhijie Yan, Chang Zhou, and Jingren Zhou. 2023. Qwen-audio: Advancing universal audio understanding via unified large-scale audio-language models. arXiv preprint arXiv:2311.07919.

Alexandre Défossez, Laurent Mazaré, Manu Orsini, Amélie Royer, Patrick Pérez, Hervé Jégou, Edouard Grave, and Neil Zeghidour. 2024. Moshi: a speech-text foundation model for real-time dialogue. arXiv preprint arXiv:2410.00037.

Fixie AI. 2024. Ultravox: A fast multimodal llm for real-time voice. https://github.com/fixie-ai/ultravox. Accessed: 2025-12-19.

Daya Guo, Dejian Yang, Haowei Zhang, Junxiao Song, Ruoyu Zhang, Runxin Xu, Qihao Zhu, Shirong Ma, Peiyi Wang, Xiao Bi, and 1 others. 2025. Deepseek-r1: Incentivizing reasoning capability in llms via reinforcement learning. arXiv preprint arXiv:2501.12948.

Joyce Nakatumba-Nabende, Claire Babirye, Peter Nabende, Jeremy Francis Tusubira, Jonathan Mukiibi, Eric Peter Wairagala, Chodrine Mutebi, Tobius Saul Bateesa, Alvin Nahabwe, Hewitt Tusiime, and 1 others. 2024. Building text and speech benchmark datasets and models for low-resourced east african languages: experiences and lessons. Applied AI Letters, 5(2):e92.

Isaac Owomugisha, Benjamin Akera, Ernest Tonny Mwebaze, and John Quinn. 2023. Multilingual model and data resources for text-to-speech in ugandan languages. In 4th Workshop on African Natural Language Processing.

Vineel Pratap, Andros Tjandra, Bowen Shi, Paden Tomasello, Arun Babu, Sayani Kundu, Ali Elkahky, Zhaoheng Ni, Apoorv Vyas, Maryam Fazel-Zarandi, and 1 others. 2024. Scaling speech technology to 1,000+ languages. Journal of Machine Learning Research, 25(97):1-52.

Alec Radford, Jong Wook Kim, Tao Xu, Greg Brockman, Christine McLeavey, and Ilya Sutskever. 2023. Robust speech recognition via large-scale weak supervision. In International conference on machine learning, pages 28492-28518. PMLR.
