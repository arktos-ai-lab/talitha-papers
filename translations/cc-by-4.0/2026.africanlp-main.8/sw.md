> Machine translation (sw) of "ÒWE-Voice: An Evaluation of Monolingual and Multilingual ASR Model Using Yoruba Proverb Speech Dataset" by Daud Abolade, https://aclanthology.org/2026.africanlp-main.8/, licensed Creative Commons Attribution 4.0 International (https://creativecommons.org/licenses/by/4.0/). Translation by Ernst van Gassen (Arktos AI Lab), made with open models (fix-deepseek-v4-pro, glossary, madlad-7b, opus-mt, qwen3.6-27b); checked against the original by automated review, and sentences with errors were replaced by another open-model translation; not reviewed by a human; changes were made.

## ÒWE-Voice: Tathmini ya Mifumo ya ASR ya Lugha Moja na Lugha Nyingi Kwa Kutumia Seti ya Data ya Hotuba za Methali za Kiyoruba

Daud Abolade

**Taasisi**  
Daud Abolade  
Masakhane  
NITHUB, University of Lagos  
NKANDA  


## Muhtasari

Kutokana na maendeleo ya teknolojia mbalimbali za akili bandia (AI) katika karne ya 21, Utambuzi wa Kiotomatiki wa Lugha (ASR) una jukumu muhimu katika mwingiliano wa binadamu na mashine na hutumika kama kiolesura kwa matumizi mbalimbali. Maendeleo ya teknolojia hizi zenye ufanisi mkubwa, zenye nguvu na zenye manufaa yanaendelea kupata umakini zaidi katika lugha zenye rasilimali nyingi kutokana na upatikanaji mkubwa wa data za lugha, ushindani wa faida ya soko na upatikanaji wa fedha na mipango ya utafiti ikilinganishwa na lugha zilizotengwa zenye rasilimali chache. Licha ya juhudi za kuendeleza mifumo ya ASR kwa lugha za Afrika, bado kuna changamoto nyingi kutokana na seti ndogo za data za mazungumzo, utata wa toni na tofauti za lahaja. Katika utafiti huu, tulitengeneza seti ya data ya sauti maalum ya eneo kwa moja ya fasihi za Yoruba za mdomo, methali, ambazo zina mwelekeo mkubwa wa kitamaduni. Tulitumia programu ya kurekodi lugha ya Yoruba iliyotengenezwa kwa ajili ya mradi wa Iroyin-speech kurekodi masaa 6 ya sentensi za methali za lugha ya Yoruba. Mfumo wa NCAIR1/Yoruba-ASR ambao ulibadilishwa kwa makini kwenye Open AI Whisper Small na Massively Multilingual Speech, mfumo wa sauti wa lugha nyingi unaotumia lugha zenye rasilimali chache ikiwemo lugha ya Yoruba ulithibitishwa kwa kutumia methali za Yoruba zilizorekodiwa. Uchunguzi ulifanywa kwa kutegemea Kiwango cha Makosa ya Neno (WER) na Kiwango cha Makosa cha Tone (TER). Matokeo yetu yanaonyesha kuwa mifumo ya sasa ya ASR inayounga mkono Kiyoruba haichukui tofauti fiche za kitamaduni. Matokeo haya yanaonyesha haja ya haraka ya kukusanya data za lugha zenye nguvu zaidi ambazo ni za kitamaduni kwa lugha zenye rasilimali chache na katika kesi hii hasa, lugha ya Yoruba ili kujenga zana za kiteknolojia ambazo zinahifadhi utamaduni, lugha na utambulisho wa Afrika.

## 1 Utangulizi

Kabla ya kuenea sana kwa elimu ya kusoma na kuandika katika Afrika, mifumo ya ujuzi ilipitishwa hasa kupitia mapokeo ya mdomo. Katika mila hizi, methali ni moja ya aina muhimu zaidi za maarifa ya kitamaduni. Methali, pamoja na hadithi za watu, mashairi ya kumwaga sifa na korasi ya kusema ya Ifa, ni zaidi ya maneno ya ubunifu tu. Hutumika kama zana ya akili kwa kufundisha, kutatua matatizo, kufikiria na kuhifadhi lugha na utambulisho wa kitamaduni. Usemaji ni urithi wa Afrika, kupitia uchunguzi wa kijamii methali zinazaliwa. Katika utamaduni wa Kiyoruba, methali zina nafasi maalum kwa sababu huwasilisha maadili, mawazo, mantiki, misemo, na uzoefu kwa lugha ya kitamathali ambayo inafanya iwe vigumu kwa wasio wazungumzaji asilia na wazungumzaji asilia ambao hawajakita mizizi vizuri katika lugha hiyo kufafanua maana yake (Olusanya et al., 2025). Maana yao mara nyingi inategemea mantiki ya kimantiki ambayo inafanya iwe changamoto kwa watu na mashine.

Pamoja na upanuzi wa haraka wa teknolojia ya mazungumzo duniani kote, ukosefu wa mifumo sahihi na ya kitamaduni ya kutambua mazungumzo (ASR) kwa lugha za Afrika unaleta kizuizi kikubwa kwa uhifadhi wa kidijitali wa maarifa ya asili na hivyo kuchangia katika mgawanyiko wa kidijitali. Moja ya suluhisho kuu ni kuunda seti za data zenye mwelekeo wa kitamaduni na kuziingiza katika mifano ili kuongeza ujumuishaji. Ingawa kumekuwa na mfululizo wa maendeleo katika kujenga mifumo ya usanisi wa usemi na utambuzi wa usemi wa matumizi ya jumla ambayo yamesababisha kuzaliwa kwa bidhaa za kidijitali kama vile Siri, Alexa, Gemini ya Google, na Cortana ya Microsoft kwa lugha zenye rasilimali nyingi, lugha za Afrika bado zinatatizika kufikia kiwango hiki kutokana na kiasi kidogo cha korasi za usemi zenye ubora. Inapaswa kutajwa kuwa mila nyingi za mdomo za Kiafrika ziko hatarini kutokana na miji inayokua kwa kasi, mabadiliko ya lugha, na kupungua kwa uhamisho wa maarifa ya asili kati ya vizazi. Maendeleo ya hivi karibuni katika mifano ya usemi wa lugha nyingi kama vile Whisper, MMS na SeamlessM4T yanaonyesha fursa zinazoahidi kwa lugha nyingi zenye rasilimali chache (Radford et al., 2022; Pratap et al., 2023; Communication et al., 2023). Hata hivyo, utendaji wao kwenye seti ya data yenye nyakati za utamaduni bado haijauchunguzwa na fasihi ya mdomo ya Kiafrika bado ni changamoto kwa mifumo ya ASR kwa sababu mara nyingi inatoka kwenye mifumo ya mazungumzo ya kila siku, ina vitu vya istilahi visivyo kawaida na inategemea sana usahihi wa toni ili kuhifadhi maana ya semantiki. Kumekuwa na juhudi za kukusanya data za mazungumzo ili kufundisha, kutathmini na kuboresha mchanganyiko wa mazungumzo na mifano ya utambuzi wa mazungumzo kwa lugha zenye rasilimali ndogo, (Junczyk, 2024; Emezue et al., 2025; Oliveira et al., 2023) hata hivyo, data hizi mara nyingi hupuuza maudhui ya fasihi ya mdomo ya Afrika ambayo ni msingi wa utamaduni tajiri wa Afrika.

Ili kukabiliana na changamoto hii, utafiti huu unawasilisha Òwe-voice, seti ya data ya usemi ya methali za Kiyoruba ya masaa 6 pamoja na majaribio ya mifano miwili ya hali ya juu ya ASR, iliyotathminiwa kwenye seti ya data ya usemi inayozingatia utamaduni ya methali 1,250 za Kiyoruba zilizorekodiwa. Tunathmini NCAIR1/Yoruba-ASR ambayo ni mfano maalum wa Kiyoruba na MMS-1b-all kwa kutumia WER na TER.

## 2 Lugha ya Yoruba

Lugha ya Kiyoruba inazungumzwa katika majimbo 10 kusini-magharibi mwa Nigeria na katika baadhi ya jamii za lugha katika jamhuri za Benin na Togo ikiwa na zaidi ya wazungumzaji asilia milioni 40. Lugha ambayo ni ya familia ya Niger-Congo, ina lahaja 20 hivi na ni moja ya lugha za taifa za Naijeria ambazo pia zinazungumzwa katika nchi nyingine kama vile Ghana, Côte d'Ivoire, Sierra Leone, Cuba na Brazil (Owolabi, 2006) ambazo zinaifanya kuwa mojawapo ya lugha maarufu na zinazozungumzwa zaidi katika Afrika duniani. Lugha hiyo ina herufi 25 za alfabeti ya Kilatini ikiwa ni pamoja na herufi za ziada zenye alama za chini, kama vile (e., gb, ṣ, na o.). Yoruba ni lugha ya sauti, maana yake ina viwango vitatu tofauti vya sauti-kubwa, kati, na chini ambavyo ni muhimu katika kutofautisha maneno. Tone za juu na za chini zimeonyeshwa kwa alama za acute (´) na grave (') mtawalia, ilhali tone la kati kwa kawaida halionyeshiwi katika mwandiko wa kawaida. Matamshi sahihi hutegemea sana alama za toni na alama za subdots. Yoruba ni lugha yenye utamaduni mkubwa ambayo ina njia yake maalum ya kuhifadhi na kupitisha maarifa ya mdomo kabla ya ukoloni.

## 3 Kazi Zinazohusiana

Utafiti kadhaa umebainisha haja ya kiasi kikubwa cha data ya maandishi na mazungumzo ili kujenga mifano ya ASR. Awali kazi yake ililenga kuunda dataset ya jumla ya mazungumzo katika lugha tatu kuu za Nigeria (Igbo, Hausa na Yoruba). (Ogunremi et al., 2024) Ulianzishwa kwa muda wa saa 42 hivi za data za usemi zilizorekodiwa na wajitoleaji 80, na saa 6 za rekodi zilizohalalishwa za habari na uandishi wa ubunifu. (Meyer et al., 2022) Seti ya data ya eneo la kidini yenye masaa 86 ya seti ya data ya sauti wazi kwa lugha kumi zinazozungumzwa katika Afrika ya Kusini mwa Jangwa la Sahara ambapo walifunza mfano wa usanisi wa sauti wa VITS kutoka mwanzo hadi mwisho. (van Niekerk et al., 2015) seti hii ya data ilidaiwa kuwa imeandaliwa kwa utafiti wa kutambua sauti, takriban wasemaji 33 mbalimbali wa kiume na kike. Korasi kubwa zaidi ya usemi kwa sasa kwa lugha za Hausa, Igbo na Yoruba ni (Emezue et al., 2025), ambapo mchakato wa uundaji wa seti ya data unaojulikana kama kilimo cha data ulitekelezwa ili kuratibu masaa 1839 ya rekodi za usemi katika maeneo kadhaa. (Ahia et al., 2024) walianzisha korasi sambamba ya maandishi na usemi ya Kiyoruba sanifu na lahaja zake ili kutekeleza kazi ya tafsiri ya mashine, utambuzi wa usemi wa kiotomatiki, na tafsiri ya usemi-kwa-maandishi.

Ingawa tafiti hizi zote zimechunguza sana ukusanyaji wa data za mazungumzo kwa njia tofauti, kiasi kikubwa cha data za mazungumzo ili kufundisha mifano ya ASR kwa lugha za Nigeria na lugha zingine za Afrika zenye rasilimali chache bado ni mdogo.

## 4 ÒWE-Voice Dataset

## 4.1 Maandalizi ya Data ya Maandishi

Maandishi ya methali yaliyotumika katika kuendeleza Òwe-Voice, Yoruba Proverb Speech Dataset yalipatikana kutoka vyanzo viwili tofauti. Chanzo chetu kikuu cha maandishi kilikuwa Òwe-Yor, seti ya data ya uainishaji wa maandishi ya Kiyoruba yenye sentensi za kimethali na zisizo za kimethali (Olusanya et al., 2025). Tulichuja seti ya data ili kutenganisha maandishi yaliyomo methali pekee. Ili kupanua wigo wa seti ya data zaidi ya mikusanyo inayotokana na korasi, tulifanya kazi ya uwandani katika Lagos na Jimbo la Ogun. Tuliwashirikisha wazee na pia wasemaji wenyeji wachanga ambao wanaonyesha ujuzi mwingi wa kitamaduni na uwezo wa mapokeo ya mdomo. Kupitia mkutano mfupi wa mahojiano uliofanyika, tulikusanya methali 70 za ziada. Kazi ya uwanja ilikubaliwa ili kukamata methali ambazo hazionekani katika seti za data za methali zinazopo. Usafishaji wa mikono na uhakiki wa tahajia, ukifuata tahajia sanifu ya Kiyoruba yenye alama sahihi za toni ulifanywa kwenye data zilizokusanywa.

## 4.2 Urekodi wa Data ya Hotuba

Ili kutengeneza seti za data za sauti zenye ubora wa juu za ÒWE-Voice, tulifuata mchakato uliotumika kutengeneza Iroyin-Speech. Wazungumzaji asili wa lugha ya Yoruba ambao ni wanafunzi wa lugha katika Chuo Kikuu cha Lagos walijitolea na walipimwa ili kuthibitisha na kuthibitisha uwezo wao wa kusoma lugha ya Yoruba. Jumla ya vipaji vya sauti 12 vilishiriki, wakiwakilisha wazungumzaji wa kiume na wa kike ili kuhakikisha utofauti wa sauti. Rekodi ilifanywa katika mazingira yaliyodhibitiwa kwa kutumia mikrofoni ya Audio-Technical AT2020USB-X na mpangilio wa studio ya kimya ili kupunguza kelele za nyuma. Yorùbá Voice SpeechRecorder iliyotengenezwa kwa ajili ya sauti ya Iroyin (Orife et al., 2022) programu inasindikiza faili ya maandishi, kwa kawaida ikiwa na sentensi 250, kwa kuonyesha kila mstari mfululizo kwa ingizo la sauti. Utendaji unajumuisha: urekodi, uchezaji upya, usimamizi na uondoshaji wa faili, katika hali ya urekodi wa mara nyingi. Ili kuweka viwango vya protokoli ya urekodi tulichukua baadhi ya modality ambazo ni:

p03-01.png

Jedwali 1: Seti ya data iliyotengenezwa kupitia Òwe Corpus na Ujumuishaji wa Utafiti wa Uwanja.

p03-02.png

Picha 1: Mchoro unaonyesha mpangilio wa mazingira na jinsi Òwe-Voice ilivyotayarishwa.

1) Kila msemaji alipokea methali 250.

2) Sentensi zilionyeshwa kwa alama sahihi ya sauti na mwandiko wake wa kawaida.

3) Sauti zote zilirekodiwa kwa 48 kHz, katika muundo wa WAV wa biti 16.

4) Vipaji vya sauti viliongozwa na mtayarishaji ambaye alikuwa mtaalamu wa lugha na mtaalamu wa ufundi katika uendeshaji wa Yorùbá Voice SpeechRecorder.

Seti ya mwisho ya data ina sampuli za masaa 6 za sauti za methali za Yoruba, kila moja ikiwa na nakala yake.

## 5 Jaribio na Matokeo

Katika utafiti huu, tulifanya tathmini ya sifuri-shot ya mifano ya ASR iliyopo ifuatayo kwenye dataset ya Òwe-Voice. Tulichukua sampuli ya asilimia 25 ya matamko kutoka kwa wasemaji wote kwa ajili ya tathmini, na kuhakikisha kwamba kila msemaji aliwakilishwa katika kipande cha tathmini. Asilimia 75 iliyobaki ya data ilihifadhiwa kwa ajili ya majaribio ya uboreshaji yanayowezekana.

p04-01.png

Jedwali 2: Matokeo ya mifano iliyotathminiwa kwenye seti ya data Òwe-Voice ya 25%

NCAIR1/Yoruba-ASR-v1.0 (Awarri Technologies & National Centre for Artificial Intelligence and Robotics (NCAIR), 2025): Hii ni mfano wa kutambua maneno moja kwa moja (ASR) uliotengenezwa kwa muundo wa Whisper Small, hasa kwa lugha ya Yoruba ambayo inatarajiwa kukamata mifumo ya lugha na kanuni za kisarufi.

MMS (Pratap et al., 2023): Hii ni muundo wa programu huria wa Meta wenye vigezo bilioni 1 wa usanifu wa wav2-vec2 (Baevski et al., 2020), unaosaidia lugha 1162, ikiwemo lugha ya Yoruba.

Kulinganisha NCAIR1/Yoruba-ASR na MMS-1b-all kunatuwezesha kuchunguza hali ya sasa ya matokeo ya muundo huu katika dataset ya usemi wa methali za Yoruba kama sehemu ya maarifa ya asili ya mdomo ya watu wa Yoruba.

## 5.1 Kiwango cha Makosa ya Maneno

Kiwango cha makosa ya neno (WER) kilitumika kama kipimo cha msingi cha kuhesabu usahihi wa uandishi katika ngazi ya maneno. Mfano wa NCAIR1/YorubaASR ulifikia WER ya 72.45% ambayo inafanya kazi vizuri zaidi kuliko mfano wa sauti wa lugha nyingi. Ingawa kiwango cha juu cha makosa kilichoonyeshwa katika matokeo haya kinaonyesha kwamba mfano bado unapambana na misemo ya methali hata ingawa mfano ulikuwa umeboreshwa hasa kwa lugha ya Kiyoruba. Kwa upande mwingine, MMS ilitengeneza WER ya juu sana ya 95.42%. Matokeo haya yanathibitisha kwamba mifano ya usemi wa lugha nyingi, licha ya ukubwa wake wa mafunzo, haina uwakilishi wa kutosha wa ortografia ya Yoruba. Mfano huo ulitambua vibaya vitu vya kawaida vya kileksika vya Yoruba na kuzalisha makosa makubwa ya kuondolewa na kubadilishwa. Kwa ujumla, uchambuzi wa WER unaonyesha kuwa mifano yote miwili inakabiliwa na matatizo makubwa katika kuandika maneno ya methali za Kiyoruba, na mfano maalum wa Kiyoruba unatoa uboreshaji wa sehemu tu wakati mfano wa lugha nyingi kwa kiasi kikubwa hauwezi kujumlisha. Matokeo haya yanaonyesha ugumu wa ASR kwa lugha za toni zenye rasilimali chache.

p04-02.png

Kielelezo 2: Visualization ya WER na TER alama

## 5.2 Kiwango cha Makosa ya Toni

Kuzidi uchunguzi wa istilahi, tulihakiki usahihi wa sauti kwa kutumia TER, kipimo kinacholinganisha mfululizo wa sauti zilizotabiriwa na mfululizo wa sauti za marejeleo zilizochotwa kutoka kwenye transkripti iliyotabiriwa ya mfano na transkripti ya marejeleo iliyotengenezwa pamoja na seti ya data ya hotuba. TER inatoa ufahamu wa uwezo wa mfano wa kuhifadhi tofauti za prosodi za Kiyoruba ambayo ni jambo muhimu kwa sababu tofauti za toni mara nyingi huashiria maana tofauti katika misemo ya methali. Mfano wa NCAIR1/Yoruba-ASR ulionyesha matokeo ya chini ya TER kuliko MMS, ikionyesha kwamba mfano huo unachukua mifano ya sauti za Yoruba vizuri zaidi kuliko mfano wa MMS. Hata hivyo, usahihi wake wa jumla wa sauti ulibaki kuwa changamoto. Makosa mengi ya sauti yalifanyika hata wakati transkripti ya sehemu ilikuwa sahihi, ikionyesha kuwa mfano unaweza kutabiri neno sahihi lakini kushindwa kuweka sauti sahihi. Mfano wa MMS ulionyesha TER ya juu sana, ikionyesha ujumuishaji duni sana wa sauti. Hii inatarajiwa kwa sababu mafunzo ya lugha nyingi kwa kawaida hayasisitizi habari za toni, na MMS haionyeshi wazi toni za Yoruba. Kwa jumla, matokeo ya TER yanaonyesha kwamba makosa ya toni bado ni kikwazo kikubwa kwa lugha ya Yoruba katika utendaji wa muundo wa ASR.

## 6 Zaidi ya majaribio

Kutokana na seti ya data ya methali za Kiyoruba kwa kushiriki katika Speech Hackathon ambapo tulitengeneza programu ya mtandao ya Usanisi wa Sauti kutoka Maandishi ya Methali za Kiyoruba iliyolenga kutathmini utendaji wa modeli ya Spitch TTS, modeli ya kibiashara ya teknolojia ya usemi iliyojengwa na kampuni ya teknolojia ya lugha nchini Nigeria. Programu ya wavuti iliundwa ili kutoa methali za Yoruba zilizosemwa moja kwa moja kutoka kwa maandishi na kutoa kiolesura ambacho watumiaji wanaweza kuingiliana na mfano.

p05-01.png

Kielelezo 3

p05-02.png

Kielelezo 4: Ukurasa wa kutua wa programu ya mtandao ya usanisi wa usemi (kutoka maandishi hadi usemi) ya methali za Kiyoruba

Sababu ya msingi nyuma ya hackathon hii ilikuwa ya aina mbili. Kwanza, ilitoa fursa ya kivitendo ya kutathmini jinsi ambavyo modeli ya TTS ya kiwango cha viwanda inavyoweza kushughulikia utata wa kiimbo wa lugha ya Kiyoruba, hasa semi za methali, kwa kuwa tuna kampuni changa za teknolojia ya lugha zinazoibuka nchini Nigeria. Pili, ililingana na dhamira yetu ya kuhifadhi maarifa ya mdomo ya Yoruba kupitia teknolojia.

## 7 Hitimisho na Kazi za Baadaye

Kazi hii ilianzisha Òwe-Voice, seti ya data ya usemi wa methali za Kiyoruba na seti hiyo ya data ilitumika kutathmini utendaji wa mifano ya ASR ya lugha moja na ya lugha nyingi kwenye nyenzo za kiisimu zenye utajiri wa kitamaduni na zenye rasilimali chache. Methali za Yoruba zina muundo mgumu ambao unazifanya kuwa changamoto kwa mifano ya ASR iliyofundishwa katika hotuba ya jumla. Kwa sababu ya ukosefu wa rasilimali za kutosha na upatikanaji wa GPU, hatukuweza kurekebisha kwa usahihi mifumo hiyo. Tathmini yetu ilionyesha kuwa mfano wa NCAIR1/Yoruba-ASR wa lugha moja ulifanya vizuri kuliko mfano wa MMS, kwa kuwa na kiwango cha chini cha makosa ya maneno (WER) na kiwango cha makosa ya sauti (TER). Kutokana na kazi hii, tuna mpango wa kupanua dataset ya methali kwa lugha nyingine za Kiafrika na pia kuratibu masaa mengi ya dataset za mazungumzo ili kufundisha mifumo ya sasa ya ASR, ikiwa ni pamoja na mifumo mikubwa ya mazungumzo inayotegemea mifano ya lugha kama vile GPT-4o/GPT-5-style multimodal models, Qwen3-ASR, Whisper variants, na ASR APIs za kibiashara. Pia tunakusudia kujenga seti nyingine za data ambazo zinalenga maarifa ya mdomo ya Kiafrika kama vile mashairi ya sifa, mila na desturi na kurekebisha programu ya mtandao ya usemi wa Yoruba. Òwe-Voice pia inaweza kuchunguzwa katika masomo mengi mengine kama vile tafsiri ya hotuba.

## Mapungufu

Kuna vikwazo kadhaa katika utafiti huu. Kwanza, kwa sababu ya vikwazo vya rasilimali za kompyuta, tulishindwa kurekebisha kwa usahihi mifano iliyotathmini kabla ya tathmini. Pili, wigo wa dataset ilikuwa mdogo kutokana na changamoto zinazokabiliwa katika kukusanya dataset. Ingawa kulikuwa na lengo la kutafuta methali za kiutamaduni za Yoruba, muda, usafirishaji, na vikwazo vya bajeti vilifanya iwe vigumu kukusanya idadi kubwa ya data za mazungumzo. Vikwazo hivi pia vilizuia upanuzi wa seti ya data kwa lugha nyingine za Afrika ambazo zina fasihi ya mdomo yenye utajiri.

Hivyo, ingawa seti ya data ya Òwe-Voice ni rasilimali muhimu ambayo inaruhusu mtu kutathmini kwa makini mifano ya ASR juu ya nuances za utamaduni wa Yoruba, corpus bado haijaandika vyema mfumo wa maarifa ya mdomo wa Afrika kwa ujumla.

## Maelezo

1 https://github.com/Holuwasege/ OWE-Voice-Evaluation

2 https://orature.vercel.app/

## Marejeo

Orevaoghene Ahia, Anuoluwapo Aremu, Diana Abagyan, Hila Gonen, David Ifeoluwa Adelani, Daud Abolade, Noah A. Smith, and Yulia Tsvetkov. 2024. Voices unheard: Nlp resources and models for yorùbá regional dialects. Preprint, arXiv:2406.19564.

Awarri Technologies & National Centre for Artificial Intelligence and Robotics (NCAIR). 2025. Yoruba-asr v1.0: Automatic speech recognition for yoruba language. Hugging Face Model Hub. Accessed: 2025-12-09.

Alexei Baevski, Henry Zhou, Abdelrahman Mohamed, and Michael Auli. 2020. wav2vec 2.0: A framework for self-supervised learning of speech representations. Preprint, arXiv:2006.11477.

Seamless Communication, Loïc Barrault, YuAn Chung, Mariano Coria Meglioli, David Dale, Ning Dong, Mark Duppenthaler, PaulAmbroise Duquenne, Brian Ellis, Hady Elsahar, Justin Haaheim, John Hoffman, MinJae Hwang, Hirofumi Inaguma, Christopher Klaiber, Ilia Kulikov, Pengwei Li, Daniel Licht, Jean Maillard, and 46 others. 2023. Seamless: Multilingual expressive and streaming speech translation. Preprint, arXiv:2312.05187.

Chris Emezue, NaijaVoices Community, Busayo Awobade, Abraham Owodunni, Handel Emezue, Gloria Monica Tobechukwu Emezue, Nefertiti Nneoma Emezue, Sewade Ogun, Bunmi Akinremi, David Ifeoluwa Adelani, and Chris Pal. 2025. The naijavoices dataset: Cultivating large-scale, high-quality, culturally-rich speech data for african languages. Preprint, arXiv:2505.20564.

Michał Junczyk. 2024. Framework for curating speech datasets and evaluating asr systems: A case study for polish. Preprint, arXiv:2408.00005.

Josh Meyer, David Ifeoluwa Adelani, Edresson Casanova, Alp Öktem, Daniel Whitenack Julian Weber, Salomon Kabongo, Elizabeth Salesky, Iroro Orife, Colin Leong, Perez Ogayo, Chris Emezue, Jonathan Mukiibi, Salomey Osei, Apelete Agbolo, Victor Akinode, Bernard Opoku, Samuel Olanrewaju, Jesujoba Alabi, and Shamsuddeen Muhammad. 2022. Bibletts: a large, high-fidelity, multilingual, and uniquely african speech corpus. Preprint, arXiv:2207.03546.

Tolulope Ogunremi, Kola Tubosun, Anuoluwapo Aremu, Iroro Orife, and David Ifeoluwa Adelani. 2024. Ìròyìnspeech: A multi-purpose yorùbá speech corpus. Preprint, arXiv:2307.16071.

Frederico S. Oliveira, Edresson Casanova, Arnaldo Cândido Júnior, Anderson S. Soares, and Arlindo R. Galvão Filho. 2023. Cmltts a multilingual dataset for speech synthesis in low-resource languages. Preprint, arXiv:2306.10097.

Joy Olusanya, NLP Masakhane, and Daud Abolade. 2025. Owe-yor: Leveraging transformer based models for yoruba proverb classification. In Proceedings of the Conference.

Iroro Orife, Aremu Anuoluwapo, Kọ́lá Túbọ̀sún, , David Ifeoluwa Adelani, and Tolúlọpẹ́ Ógúnrẹ̀mí. 2022. Yorùbá voice speech recorder.

K. Owolabi. 2006. Yoruba. In Keith Brown, editor, Encyclopedia of Language&Linguistics (Second Edition), second edition edition, pages 735-738. Elsevier, Oxford.

Vineel Pratap, Andros Tjandra, Bowen Shi, Paden Tomasello, Arun Babu, Sayani Kundu, Ali Elkahky, Zhaoheng Ni, Apoorv Vyas, Maryam Fazel-Zarandi, Alexei Baevski, Yossi Adi, Xiaohui Zhang, WeiNing Hsu, Alexis Conneau, and Michael Auli. 2023. Scaling speech technology to 1,000+ languages. Preprint, arXiv:2305.13516.

Alec Radford, Jong Wook Kim, Tao Xu, Greg Brockman, Christine McLeavey, and Ilya Sutskever. 2022. Robust speech recognition via large-scale weak supervision. Preprint, arXiv:2212.04356.

Daniel van Niekerk, Etienne Barnard, Oluwapelumi Giwa, and Azeez Sosimi. 2015. Lagos-NWU yoruba speech corpus. SADiLaR Language Resource Repository, License: Creative Commons Attribution 2.5 South Africa License: http://creativecommons.org/licenses/by/2.5/za/legalcode.
