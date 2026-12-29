> Machine translation (sw) of "AfriVox: Probing Multilingual and Accent Robustness of Speech LLMs" by Busayo Awobade, Mardhiyah Sanni, Tassallah Abdullahi, Chibuzor Okocha, Kelechi Ezema, Devendra Deepak Kayande, Lukman Enegi Ismaila, Tobi Olatunji, Gloria Ashiya Katuka, https://aclanthology.org/2026.eacl-long.122/, licensed Creative Commons Attribution 4.0 International (https://creativecommons.org/licenses/by/4.0/). Translation by Ernst van Gassen (Arktos AI Lab), made with open models (fix-deepseek-v4-pro, fix-qwen3.6-27b, glossary, madlad-7b, opus-mt, qwen3.6-27b); checked against the original by automated review, and sentences with errors were replaced by another open-model translation; not reviewed by a human; changes were made.

## AfriVox: Kuchunguza Uthabiti wa Lafudhi na Lugha Nyingi wa LLM za Usemi

Busayo Awobade, Mardhiyah Sanni, Tassallah Abdullahi, Chibuzor Okocha, Kelechi Ezema, Devendra Deepak Kayande, Lukman Enegi Ismaila, Tobi Olatunji, Gloria Ashiya Katuka

**Taasisi**  
Busayo Awobade1,9, Mardhiyah Sanni1,7,9, Tassallah Abdullahi2,9, Chibuzor Okocha3,9,  
Kelechi Ezema4,9, Devendra Deepak Kayande5,9, Lukman E. Ismaila6,9, Tobi Olatunji 1,8,9,  
Gloria Ashiya Katuka9  
1Intron, 2Brown University, 3University of Florida, 4University of Colorado Boulder,  
5IIIT Allahabad, 6John Hopkins University,  
7University of Edinburgh, 8Georgia Tech, 9BioRAMP.  
, 

## Muhtasari

Maendeleo ya hivi karibuni katika modeli kubwa za lugha (LLMs) zinazotegemea usemi na multimodal yametoa uwezo wa kushangaza wa utambuzi wa usemi, tafsiri, uelewevu, na kujibu maswali kwa lugha zenye rasilimali nyingi. Hata hivyo, lugha za Afrika na lafudhi za Kifaransa au Kiingereza ambazo si za asili bado hazijawakilishwa kwa kiasi kikubwa katika vipimo linganishi, na hii inazuia uelewa na matumizi ya LLM bora kwa watumiaji milioni kadhaa wa Kifaransa na Kiingereza katika mazingira yenye rasilimali chache. Tunawasilisha AfriVox, kipimo linganishi cha programu huria (ikiwa na seti za data mpya za eneo maalum na za mazungumzo yasiyoandaliwa) katika lugha 20 za Afrika, Kifaransa chenye lafudhi ya Afrika, Kiarabu, na lafudhi zaidi ya 100 za Kiingereza za Afrika, ikilinganisha LLM za usemi multimodal bora na modeli za zamani za unukuzi wa usemi wa kiotomatiki (ASR) na tafsiri (AST) za unimodal. Uchambuzi wetu unaonyesha tofauti kubwa katika ufunikaji wa lugha, ongezeko la ajabu katika utendaji wa tafsiri ya LLM (k.m. Gemini), wasiwasi wa uthabiti kwa usemi usioandaliwa, na tofauti kubwa za utendaji kwa lugha "zinazoungwa mkono" za Afrika. Tunachanganua nguvu, vikwazo, na msaada wa lugha wa kila modeli, na kufanya uboreshaji wa kwanza wa lengo maalum wa LLM ya usemi ya kisasa (Qwen2.5-Omni) kwa lugha tatu za Nigeria, ikizidi SOTA, na kupunguza WER kwa kiasi linganifu hadi 54% na faida kubwa za BLEU, ikitoa mwongozo wa vitendo kwa watekelezaji wanaotaka kuhudumia watumiaji wa lugha za ndani.

## 1 Utangulizi

Athari ya mageuzi ya LLMs katika teknolojia ya kimataifa - hasa LLMs ya usemi na multimodal - imefungua mipaka mipya kwa mwingiliano wa binadamu-kompyuta (AlSaad et al., 2024). Mafanikio makubwa ya hivi karibuni, kama vile GPT-4o ya OpenAI (Hurst et al., 2024), Google Gemini (Google DeepMind, 2024), na SeamlessM4T ya Meta (Barrault et al., 2023), yamewezesha programu za sauti ambazo zinaahidi kufanya habari na huduma kuwa rahisi zaidi, hasa katika mikoa ambapo elimu ya maandishi na ujuzi wa lugha za rasilimali za juu zinaweza kuwa vikwazo (Peng et al., 2025).

Katika bara la Afrika, mifumo inayotumia LLM imeanza kutumika katika sekta kama vile afya, kilimo, na ujumuishaji wa kifedha, ikifanya kazi katika lugha kubwa kupitia mawasiliano ya maandishi (Olatunji et al., 2023; Nazi na Peng, 2024; Al-Garadi et al., 2025). Hata hivyo, kadiri LLM za sauti asilia na za lugha nyingi zinavyoboreshwa kwa kasi (Bai et al., 2024; Google DeepMind, 2024), watendaji wa teknolojia kote Afrika wana hamu ya kugeuka kwenda kwenye violesura angavu vinavyoendeshwa na usemi ambavyo ni asili zaidi, vinavyoweza kuhusishwa, na vinavyoonyesha kwa kweli upendeleo wa lugha za watumiaji na utofauti wa lugha (Sanni et al., 2025).

Licha ya mahitaji haya, hakuna kipimo linganishi cha jumla kinachopatikana ambacho kinakadiria kwa utaratibu LLM za usemi za kisasa katika lugha za Afrika na lafudhi (Adelani et al., 2025; Ojo et al., 2025). Vipimo vinavyotumika sasa kama MLS, mSTEB, NaijaVoices, na ML-SUPERB 2.0 vina ufunikaji mdogo sana wa lugha za Kiafrika na havina usemi usioandaliwa wa hivi karibuni, wa ulimwengu halisi, na maalum kwa sekta, hasa kwa miundo mipya ya LLM (Pratap et al., 2020a; Beyene et al., 2025; Emezue et al., 2025; Shi et al., 2024). Madai mengi ya utendaji yanategemea lugha zenye rasilimali nyingi, na kutoa mwongozo mdogo wa vitendo kwa timu za teknolojia za Afrika zinazoamua kama wanapaswa kuamini LLM kwa matumizi ya ndani (Reid et al., 2021).

Ili kufunga pengo hili, tunatangaza AfriVox, seti ya kipimo iliyounganishwa inayokusanya na kupanua seti nyingi za data za usemi za Afrika na kutoa seti mbili mpya za data chini ya leseni ya CC-BY-NC-SA ikiwa na (1) Afrispeech-Parliamentary–usemi wa bunge kutoka nchi 4, na (2) Afrivox-Medical–mazungumzo yanayolenga afya katika lugha 20 za Afrika. Zaidi ya hayo, tunafanya tathmini ya kwanza ya kimfumo na inayoweza kurudiwa ya LLM za usemi za hali ya sasa na mifumo ya unimodal katika lugha 20 na lafudhi zaidi ya 100 za Kiingereza, Kifaransa, na Kiarabu.

Tunatumia AfriVox kujibu maswali mawili muhimu kwa watendaji: (1) Ni LLM za sauti zipi zinazounga mkono lugha fulani za Afrika kwa uaminifu na (2) Je, LLM za multimodal zinazongoza zinalinganishwaje na mifumo ya ASR/AST ya jadi inayongoza katika kuelewa sauti halisi za Afrika? Je, watendaji wanapaswa kubadilisha kutoka kwa mifumo ya ASR ya unimodal kwenda kwa LLM? Zaidi ya hayo, tunatoa uchambuzi wa makosa wa kina na mwongozo wa vitendo, ikiwa ni pamoja na majaribio ya uboreshaji na Qwen2.5-Omni kwenye lugha kuu za Nigeria kwa kutumia data ya wastani tu.

## 2 Kazi Zinazohusiana

Miaka ya hivi karibuni imeshuhudia maendeleo makubwa katika modeli kubwa za lugha za sauti na za multimodal (LLMs) (Yu et al.), yaliyoendeshwa na maendeleo katika kujifunza kwa kujitegemea, sheria za ukubwa, na mbinu za kujifunza kwa kuimarisha (Ghosh et al., 2024). Hata hivyo, uboreshaji huu umefaa zaidi lugha zenye rasilimali nyingi, huku lugha za Afrika bado zikiwa na uwakilishi mdogo katika mafunzo ya modeli na tathmini (Adelani et al., 2025; Ojo et al., 2025).

Vipimo linganishi vya usemi wa lugha nyingi: Vipimo kama vile MLS (Multilingual LibriSpeech) (Pratap et al., 2020a), mSTEB (Beyene et al., 2025), na ML-SUPERB 2.0 (Shi et al., 2024) vimetoa rasilimali muhimu za tathmini, lakini vina ufunikaji mdogo wa lugha za Afrika, na data yake ni hasa usemi uliosomwa au ya asili ya sintetiki. ML-SUPERB 2.0 na mSTEB hasa zimeboresha tathmini ya lugha nyingi, lakini inashughulikia lugha chache tu za Afrika na haina uwakilishi wa lafudhi mbalimbali na maeneo ya mazungumzo ya ulimwengu halisi (Pratap et al., 2020a). Kipimo chetu linganishi, AfriVox, kinashughulikia mapengo haya kwa kujumuisha (a) seti pana na ya kina zaidi ya lugha za Afrika na lafudhi, (b) sauti maalum ya eneo, ya ulimwengu halisi (k.m., vikao vya bunge, mazungumzo ya afya), na (c) tathmini wazi ya LLMs zote za unimodal na multimodal za hali ya sasa.

LLM za Usemi na Multimodal: Miundo mikubwa ya aina moja kama vile Whisper (Radford et al., 2023a), MMS (Denisov and Vu, 2024), na Parakeet (Galvez et al., 2024) imeonyesha utendaji thabiti wa utambuzi wa usemi katika mazingira yenye rasilimali nyingi, lakini uaminifu wake katika kazi za lugha za Kiafrika bado unategemea kwa kiasi kikubwa visa vichache (Ojo et al., 2025). Mifano ya hivi karibuni ya multimodal—ikiwa ni pamoja na Google AudioPaLM (Rubenstein et al., 2023), Meta SeamlessM4T (Barrault et al., 2023), Qwen-Audio (Chu et al., 2024), na Gemini (Google DeepMind, 2024)—zinaahidi kuunganisha kazi za hotuba, maandishi, na tafsiri, lakini bado hazijapimwa kwa utaratibu kwenye data za Afrika (Adelani et al., 2025).

Uboreshaji Wenye Ufanisi wa Vigezo (PEFT): Kupanua LLM kwa ajili ya kazi zinazofuata katika mazingira yenye rasilimali chache kunaweza kuwa gharama kubwa sana. Njia za PEFT kama vile LoRA (Karimi Mahabadi et al., 2021), Adapta (Han et al., 2024), na QLoRA (Dettmers et al., 2023) zinawezesha urekebishaji wa mfano unaofaa kwa kufunza sehemu ndogo tu ya vigezo. Hata hivyo, tafiti nyingi za awali zimeangazia lugha zenye rasilimali nyingi au lugha za Asia (Bai et al., 2024); kuna maarifa machache kuhusu athari zao kwenye LLM za sauti kwa muktadha wa Afrika (Emezue et al., 2025).

Seti za Data za Usemi wa Kiafrika: Korasi za umma za usemi wa Kiafrika ikiwa ni pamoja na NCHLT (Barnard et al., 2014), CommonVoice (Ardila et al., 2020), na FLEURS (Conneau et al., 2023) zimecheza jukumu muhimu, lakini ufunikaji, utofauti wa lafudhi, na uhusiano wa eneo bado ni mdogo. Seti za data za hivi karibuni kama AfriSpeech (Olatunji et al., 2025) na NaijaVoices (Emezue et al., 2025) zimeanza kushughulikia changamoto hizi. Kazi yetu inajenga na kupanua juhudi hizi, ikichangia seti mpya za data na kipimo linganishi kilichounganishwa kwa ajili ya tathmini kamili, inayoweza kurudiwa.

Kwa ujuzi wetu, AfriVox ndiyo ya kwanza kukusanya na kulinganisha LLMs za sauti zote za unimodal na multimodal katika lugha 20+ za Afrika na lafudhi 100+ za Kiingereza, ikitoa mwongozo wa vitendo, ulioongozwa na data kwa watendaji juu ya ufaafu wa LLMs dhidi ya ASR ya jadi kwa matumizi ya ndani

## 3 Mbinu

p02-01.png

Jedwali 1: Muhtasari wa seti za data za hotuba ya Kiingereza yenye lafudhi ya Kiafrika.

p03-01.png

Jedwali 2: Muhtasari wa seti za data za hotuba ya lugha nyingi.

p03-02.png

Jedwali 3: Seti za Data za Hotuba ya Lugha Nyingi: Lugha, eneo, familia, na idadi ya wasemaji.

## 3.1 Muundo wa Kipimo linganishi na Seti za Data

Tunasanifu kipimo cha AfriVox ili kutathmini LLM za sauti na mifumo ya ASR/AST katika matumizi halisi ya lugha na lafudhi za Kiafrika. Kipimo linganishi hiki huunganisha na kupanua korasi zilizopo, kikiwa na seti za data mpya na za umma ili kuongeza ufunikaji na umuhimu.

## 3.1.1 Usemi wa Kiingereza wenye lafudhi ya Kiafrika (AES)

Afrivox-AES inachanganya NCHLT (Barnard et al., 2014), AfriSpeech-200 (Olatunji et al., 2025), Common Voice 17 (Ardila et al., 2020) (iliyochujwa kwa matamshi ya Kiafrika), na seti ya data ya AfriSpeech-Parl iliyotayarishwa hivi karibuni na kujumuisha yaliyonakiliwa na binadamu ya Vikao vya Bunge (vinavyopatikana kwa umma) kutoka nchi 4 za Afrika (Ghana, Kenya, Nigeria, na Afrika Kusini). Usemi ulinakiliwa na wasemaji wenyeji. AES ni zaidi ya masaa 63, na wasemaji zaidi ya 2,000 kutoka nchi 12, na lafudhi 108 tofauti za Kiingereza cha Afrika (Jedwali 1).

Uchaguzi na Udhibiti wa Ubora: Common Voice ilichujwa kwa lafudhi za Kiafrika kwa kutumia metadata ya msemaji inayopatikana na uthibitishaji wa lafudhi kwa mikono. Rekodi za Bunge zilizonakiliwa zilikaguliwa ubora na wasemaji asilia wa ngazi ya shahada ya juu. Vile vile kama Common Voice (Ardila et al., 2020), wakaguzi walisikiliza sauti na kuthibitisha kwamba nakala zilikuwa sahihi na kutoa alama chanya (thumbs up) au hasi (thumbs down) kwa kila jozi ya sauti-nakala. Wakaguzi walipima kwa mkono 10-20% ya vipande kwa kila mchangiaji, wakikataa sampuli kwa sababu ya lugha isiyolingana, makosa ya maudhui, au kutokuweza kueleweka. Wachangiaji pekee wenye kiwango cha usahihi kilichothibitishwa kinachozidi asilimia 80 kutoka kwa wasahihishaji ndio waliojumuishwa katika toleo hili ili kuhakikisha uaminifu wa kipimo linganishi.

## 3.1.2 Hotuba ya Kiafrika ya Lugha Nyingi (MLS)

Afrivox-MLS inajumuisha seti za data za programu huria za unukuzi zilizopo–NCHLT, Common Voice 17 (zilizochujwa kwa lugha za Afrika), FLEURS (Conneau et al., 2023), OpenSLR, BibleTTS (Meyer et al., 2022), FISD (Asamoah Owusu na Omane Boateng, 2022), NaijaVoices (Emezue et al., 2025)–na AfriVox-Medical iliyoundwa hivi karibuni, seti ya data ya lugha nyingi ya tafsiri na unukuzi wa usemi uliosomwa unaohusiana na afya na mazungumzo ya maandishi ya simulisho katika lugha 20.

Ili kuunda Afrivox-Medical tulichukua zaidi ya kauli 40,000 kutoka kwa seti za data maarufu za programu huria za maandishi za mazungumzo ya daktari na mgonjwa (Korfiatis et al., 2022; Fareez et al., 2022; He et al., 2020), na tukawa na wazungumzaji asilia wa lugha mbili kuzitafsiri kwa lugha za Afrika na kusoma kwa sauti tafsiri ya maandishi katika lugha yao asilia, na hivyo kuunda seti ya data sambamba ya maandishi ya Kiingereza, maandishi ya lugha ya ndani, na sauti ya lugha ya ndani, ikitoa data za unukuzi na tafsiri.

Kwa tafsiri, tunajumuisha FLEURS (Conneau et al., 2023), CoVoST (Wang et al., 2020), NaijaVoices (Emezue et al., 2025), IWSLT-LRST (Cettolo et al., 2017), na AfriVox-Medical.

MLS inawakilisha lugha 20 katika seti 8 za data, wasemaji zaidi ya 3,000, masaa 81.5 ya sauti (Jedwali 3 na 2). Ufunikaji unajumuisha lugha zenye idadi ya watu kubwa na lugha zenye rasilimali chache, na una vipengele vya familia za lugha mbalimbali (Kiniger-Kongo, Afro-Asiatic, n.k.). Maelezo kuhusu idadi ya masaa kwa kila lugha yamejumuishwa katika Jedwali la Kiambatisho 9.

## Usindikaji wa baada ya mchakato, Maadili na Udhibiti wa Ubora:

Faili zote za sauti ni za mkondo mmoja WAV kwa 16kHz. Taarifa zote ama ni za wazi ama zinakusanywa kwa idhini ya wazi. Kwa kutumia jukwaa lile lile na mchakato ulioelezwa kwa Afrispeech Parl hapo juu, QC kwa Afrivox-Medical ulifanywa na wasemaji wa asili, na washiriki pekee walio na tafsiri na rekodi sahihi 80% walijumuishwa katika seti ya mwisho ya data. Wachangiaji wote na wakaguzi walilipwa kwa usawa kupitia jukwaa la umati wa kompyuta.

Sifa za wafafanuzi na maagizo zimejumuishwa katika sehemu ya Kiambatisho A.1.

## 3.2 Mifano Iliyotathminiwa

Tulilinganisha mchanganyiko wa mifano ya unimodal na multimodal: ASR ya Unimodal: Canary (Puvvada et al., 2024), Parakeet (NeMo na Suno.ai, 2023), Whisper (Medium/Kubwa) (Radford et al., 2023b), MMS (na/bila adapta za lugha) (Pratap et al., 2024), Sahara-v2* (modeli ya onyesho la awali la utafiti). AST ya Unimodal [X->En]: Whisper, MMS. LLM za Multimodal: Google Gemini-2.0-Flash (Google DeepMind, 2024), Google Gemini-3.0-Flash, OpenAI GPT-4o (OpenAI et al., 2024), Alibaba Qwen2.5-Omni (Chu et al., 2024), Meta SeamlessM4T (Aharoni et al., 2019), Meta Omnilingual ASR (team et al., 2025), zote zikikidhi vigezo vya LLM (wachangiaji wa Wikipedia, 2025)–zinazotambuliwa na (a) uzalishaji wa maandishi, (b) data zoezi kubwa, (c) ukubwa mkubwa wa vigezo–na kuunga mkono angalau hali moja ya ziada (k.m. hotuba, picha) zaidi ya maandishi.

Lugha zinazoungwa mkono kwa kila mfano zimeonyeshwa katika Jedwali 6. "Lugha zilizofunikwa" hufafanuliwa ama na nyaraka za mfano wa lugha zinazoungwa mkono (mfano MMS, Whisper), kazi ya awali (Beyene et al., 2025; Adelani et al., 2025), au majaribio ya mikono kwa uzalishaji wa maandishi na kujibu maswali katika lugha za mitaa (mfano GPT-4, Gemini) ambapo LLMs huonyesha uelewa wazi wa lugha ya mitaa na inaweza kuzungumza kwa ufasaha katika lugha za Afrika (mfano Yoruba, Kinyarwanda, Kiswahili, nk) kama ilivyoonyeshwa katika (Beyene et al., 2025; Adelani et al., 2025).

Mifano ilichaguliwa kwa sababu ya utendaji wake wa hali ya juu ulioripotiwa, upatikanaji wake kwa umma, ufunikaji wa lugha (kuunga mkono lugha moja au zaidi za Afrika), au umuhimu wake kwa matumizi ya ulimwengu halisi barani Afrika. Mifano yote ilitumika katika hali yake ya awali, bila kubadilishwa, isipokuwa ikiwa imeelezwa vinginevyo.

## 3.3 Uboreshaji

Ili kuonyesha faida ya seti za data za eneo kwa kurekebisha LLM za sauti kwa lugha za Afrika, tulifanya uboreshaji wa Qwen2.5-Omni (Chu et al., 2024) kwenye seti ya data NaijaVoices–saa 1,800, wasemaji 5,000+, iliyosawazishwa kwa jinsia na umri, ikiwa na lugha tatu za Nigeria– Hausa, Igbo, na Yoruba. Qwen2.5-Omni ni LLM ya multimodal na ya lugha nyingi yenye vigezo 10B iliyochaguliwa kwa ajili ya PEFT kutokana na upatikanaji wake wa programu huria, msaada wake wa lugha nyingi, na ukubwa wake mdogo kidogo (ukosefu wa rasilimali za kompyuta).

Uboreshaji: Tumeboresha kwenye GPU nne za NVIDIA 3090 kwa takriban masaa 280 ya hotuba kwa kila lugha, tukitumia LoRA (daraja 8, alfa 32) iliyotumika kwenye tabaka zote za mstari huku tukigandisha kisimbaji cha maono. Tulifunza kwa epoki tatu tukitumia kiwango cha kujifunza cha 1e-4 na uwiano wa kupasha joto wa 0.05 kwa ushabaha wa bfloat16, na ukubwa wa kundi wa 256. Uumbizaji wa ingizo umejumuishwa katika Kiambatisho A

## 3.4 Tathmini

Kazi ni pamoja na (1) Utambuzi wa Kiotomatiki wa Usemi (ASR) ambapo sauti ilinakiliwa katika maandishi ya asili, (2) Tafsiri ya Kiotomatiki ya Usemi (AST), na kutafsiri sauti za lugha za mitaa katika maandishi ya Kiingereza.

Mifano yote ilijaribiwa kwa kufuata maagizo ya kawaida (udokezaji bila mfano na kwa mifano) kwa usawa na uwezekano wa kurudiwa (angalia Kiambatisho A kwa maelezo zaidi). Matokeo ya modeli yalisawazishwa kwa ajili ya uakifishaji, matumizi ya herufi kubwa, na kuondoa alama za diacritic ili kuhakikisha ulinganifu.

Msimbo wote, mipangilio ya modeli, na data mpya zitakuwa wazi kwa umma; matokeo yanaripotiwa kwa majaribio ya mara moja.

## 3.4.1 Vipimo na Tathmini ya Kibinadamu

Unukuzi ulitathminiwa kwa kutumia kiwango cha makosa ya maneno (WER), wakati tafsiri zilitathminiwa kwa kutumia BLEU (Papineni et al., 2002), chrF (Popović, 2015), na AfriCOMET-STL (Wang et al., 2023).

Tathmini ya binadamu ya tafsiri ni mchakato wa gharama kubwa na wa muda mrefu. Kwa kuwa kazi za awali zimekubali ufanisi wa vipimo vya kiotomatiki vya hivi karibuni kama vile COMET (Rei et al., 2020; Wang et al., 2023), lengo letu lilikuwa ni kuamua kama vipimo hivyo vya kiotomatiki vya SOTA vilivyochapishwa vilikuwa vya kuaminika kwa uchambuzi wetu. Wasemaji asilia wa ngazi ya chuo kikuu walichunguza na kutoa alama kwa mikono kwa tafsiri 50 za mifano zilizochaguliwa kwa nasibu kwa kila lugha kwa ajili ya Ufasaha na Utoshelevu. Tunadhani kuwa vipimo ni vya kuaminika pale ambapo, kwa kila lugha, uhusiano ni chanya wa wastani hadi mkali (Jedwali la Ziada 19).

## 3.4.2 Kushughulikia Uchafuzi wa vipimo linganishi

Tunabainisha na kuchambua uwezekano wa seti za data za umma za zamani kuonekana katika mafunzo ya awali ya mfano, na tunatofautisha wazi kati ya data "za zamani" (NCHLT, CommonVoice) na data "mpya" (AfriSpeech-200, Afrispeech-Parl) katika uchambuzi ili kupima ujumlishaji halisi.

## 4 Matokeo na Uchambuzi

p05-01.png

Jedwali 4: Viwango vya Makosa ya Maneno (WER) katika vyanzo vya data za hotuba za Kiingereza zenye lafudhi za Kiafrika na Librispeech test-clean [Lib] (Panayotov et al., 2015). Af: Afrispeech, NC: NCHLT, CV: Common Voice, Parl: Parliamentary Proceedings. Mifano katika sehemu ya juu ni ASR za unimodal huku zile chini zikiwa ni LLM za multimodal.

Jedwali 4 na 5 yanawasilisha matokeo ya unukuzi kwenye seti za data za Usemi wa Kiingereza wenye Lafudhi ya Kiafrika na Usemi wa Kiafrika wa lugha nyingi. Matokeo yaliyotolewa ni kwa ajili ya jaribio moja. Matokeo yanaonyesha kwamba, katika kesi nyingi, mifano ya unimodal ilifanya vizuri zaidi kuliko mifano ya multimodal. Ingawa Jedwali 6 linaonyesha faida za mifumo ya multimodal juu ya mifumo ya unimodal katika kazi ya tafsiri ya hotuba. Zaidi ya hayo, Jedwali 8 linaonyesha kulinganisha kati ya matokeo ya mfumo wa Qwen 2.5 Omni wa msingi na ule ulioboreshwa. Mchanganuo wa kina wa matokeo kwa kila lugha unatolewa katika Kiambatisho A. Tunatoa uchambuzi ufuatao kulingana na matokeo ya majaribio yetu:

## 4.1 Tofauti kubwa katika utendaji na uungaji mkono wa lugha na lafudhi za Kiafrika

Jedwali 4 na 5 zinaonyesha kwamba, licha ya maendeleo ya hivi karibuni na ufunikaji bora wa lugha za Afrika, mifano ya usemi ya unimodal na multimodal inaonyesha pengo kubwa la utendaji katika lugha za Afrika na lafudhi za Kiingereza zisizo za asili ikilinganishwa na lugha kubwa na lafudhi za asili (Multilingual Librispeech). Tofauti kubwa ndani ya mifumo ipo, ikionekana zaidi na Seamless na Whisper kwa lugha zinazoungwa mkono. Kulingana na madai ya lugha nyingi kwenye nyaraka zake, Gemini inafanya vizuri zaidi kuliko GPT-4o kwa kiasi kikubwa wakati mwingine ikiwa na WER bora mara 2-4.

Viwango Vikubwa vya Makosa Yasiyo ya Kawaida kwa Lugha Zinazoungwa Mkono: Katika Kiingereza chenye lafudhi ya Kiafrika, mifano ya kisasa ya ASR yenye muundo mmoja (k.m., Whisper Large-v3) inaonyesha ongezeko la mara 10–15 katika Kiwango cha Makosa ya Maneno (WER) ikilinganishwa na vipimo linganishi vya kawaida—kwa mfano, WER hupanda kutoka 2.0% (LibriSpeech) hadi 26–38% (AfriSpeech, NCHLT) (Jedwali 4). Kwa lugha za Afrika, WERs mara nyingi huzidi asilimia 50 na kwa baadhi ya lugha (mfano, Yoruba, Hausa, Kiswahili), huzidi asilimia 100, licha ya "uungaji mkono" ulioripotiwa kwa lugha hizi (Jedwali 5), ikionyesha matokeo yasiyoeleweka. Matokeo haya yanapendekeza kwamba kujumuisha tu data ya Afrika katika mafunzo ya awali hakutoi dhamana za utendaji.

Uwezekano wa uchafuzi wa vipimo linganishi: Kama ilivyoonyeshwa katika Jedwali 4, utendaji juu ya seti mpya za data uko chini sana kuliko "Old" ikionyesha uwezekano wa mifano hiyo kufunuliwa kwa vipimo linganishi vilivyopo.

Ufunikaji wa Lugha wa Modeli za Multimodal: LLM za multimodal (k.m., Gemini, SeamlessM4T, GPT-4o) zinasaidia lugha zaidi za Afrika kuliko modeli nyingi za ASR/AST za unimodal na zinaweza kupromptiwa bila lebo za lugha zilizo wazi, lakini usahihi wake mara nyingi unafuata nyuma ya modeli za unimodal kwa unukuzi. SeamlessM4Tv2, kwa mfano, inaonyesha matokeo mazuri hasa kwa lugha za Afrika ya Kusini na Mashariki, ikitoa vidokezo kuhusu usambazaji wa lugha katika data yake ya mafunzo.

## 4.2 Unukuzi dhidi ya Tafsiri: Mwelekeo wa Mifano ya Unimodal na Multimodal

Unukuzi (ASR): Kama ilivyonyeshwa kwenye Jedwali 5, mifumo ya unimodal, hasa Sahara v2* na mfumo wa Omni-ASR, inafanya vizuri zaidi kuliko LLM za multimodal kwa unukuzi sahihi katika lugha nyingi za Afrika. Gemini inajitokeza, ikifanya vizuri zaidi kuliko mifumo yote miwili katika lugha 4, ikionyesha maendeleo kuelekea LLMs za multimodal zinazojumuisha zaidi. Hata hivyo, kwa kuwa WER bado ziko juu ya 20% kwa lugha kadhaa na usemi wenye lafudhi, mifumo bora ya ASR na LLMs bado inatatizika na utofauti wa lafudhi/lugha na usemi wenye kelele au usiopangwa.

p06-01.png

Jedwali 5: WER (%) kwa mfumo na lugha kwenye seti ya data ya unukuzi wa Hotuba ya Kiafrika ya Lugha Nyingi. Thamani zilizo na herufi nzito zinaashiria WER ya chini (bora) kwa kila lugha. "-" inamaanisha hakuna matokeo yaliyopatikana. Sehemu ya kwanza ya jedwali inaonyesha utendaji wa msingi kwenye Multilingual LibriSpeech (Pratap et al., 2020b)

p06-02.png

Kielelezo 1: WER kwa mifano bora ya utendaji katika seti ya data ya usemi ya Kiafrika yenye lugha nyingi

Tafsiri (AST): Modeli za aina nyingi (Jedwali 6), hasa Gemini na SeamlessM4T, zinashinda kwa kiasi kikubwa baseline za aina moja katika tafsiri ya sauti-kwa-Kiingereza ya lugha za Kiafrika zenye rasilimali chache. Hizo hupata alama za juu za BLEU na AfriCOMET-STL, na hutoa tafsiri zinazozingatia maana zaidi, hasa katika matamshi ya muda mrefu, yaliyo na muktadha. Jedwali la Kiambatisho 19 linaonyesha uhusiano wa AfriCOMET-STL na tathmini ya kibinadamu.

p07-01.png

Jedwali 6: Alama za AfriComet-STL katika lugha mbalimbali kwa kila mfano. "–" inamaanisha kuwa lugha hiyo haiungwi mkono na mfano. Alama zilizoangaziwa ni alama bora kwa kila lugha.

p07-02.png

Jedwali 7: Asilimia ya WER ya unukuzi kwa kila jozi ya mfumo–lugha kwenye sehemu ya NaijaVoices ya seti ya data ya unukuzi wa hotuba ya lugha nyingi ya Afrika; WER ya chini zaidi (bora) kwa kila lugha imeonyeshwa kwa herufi nzito. "-" inamaanisha kuwa lugha hiyo haiungwi mkono na mfumo.

p07-03.png

Jedwali 8: Utendaji wa Qwen-Omni2 ASR (alama ya WER) na AST (AfriComet-STL) Kabla na Baada ya Uboreshaji

## 4.3 Uthabiti dhidi ya Hotuba ya Dunia Halisi

Hali Halisi Zenye Kelele: Kama ilivyoonyeshwa katika Jedwali 4, wakati wa kulinganishwa na seti za data "Za Zamani", mifumo yote inafanya kazi kwa asilimia 7-70 vibaya zaidi kwenye seti ya data ya mikutano ya bunge, ambayo ina kelele kubwa za mazingira, wasemaji wanaoingiliana, na hotuba ya papo kwa papo yenye lafudhi halisi. Hapa, WER za hata mifumo bora zaidi huongezeka mara mbili ikilinganishwa na usemi safi na uliosomwa. MMS inajulikana zaidi katika suala hili, ikiwa na anguko la mara 5 katika WER, ikiwezekana ikionyesha utegemezi mwingi wa usemi safi/uliosomwa wakati wa mafunzo.

Tofauti za Lafudhi na Lahaja: Kama ilivyonyeshwa katika mazingira safi (Afrispeech) na yenye kelele (Parl) (4), unukuzi wa hotuba ya Kiingereza yenye lafudhi bado ni tatizo lisilo na suluhisho. Kazi za awali (Radford et al., 2023a; Galvez et al., 2024; Puvvada et al., 2024) na ubao wa viongozi wa umma (Srivastav et al., 2023) zinaonyesha kuwa mifano iliyochaguliwa inafanya kazi hadi asilimia 50 vizuri zaidi kwenye hotuba ya asili ya Kiingereza yenye kelele, kwa mfano Vox-populi (Bunge) (Wang et al., 2021), AMI (mikutano) (von Platen et al., 2019), na Earnings-21 (Del Rio et al., 2021).

Kifaransa chenye lafudhi (Jedwali 5) kinathibitisha zaidi uchunguzi kwamba utendaji unapungua kwa lafudhi na lahaja zisizowakilishwa vya kutosha hata zaidi ya Kiingereza. Ujumuishaji wa data yenye lafudhi mbalimbali huonyesha udhaifu katika karibu mifano yote, na WER kushuka kwa takriban 2x.

## 4.4 Uboreshaji waleta faida kubwa

Uboreshaji Wenye Ufanisi wa Vigezo (PEFT): Jedwali ?? inaangazia utendaji wa mfano kwa lugha 3 zilizochaguliwa kwa uboreshaji. Ingawa lugha zote 3 hazikuungwa mkono na Qwen2.5-Omni, Jedwali 8 linatuonyesha kuwa uboreshaji wenye ufanisi wa vigezo kwa saa 280 tu kwa kila lugha kutoka NaijaVoices hutoa kupungua kwa asilimia 54 katika WER na faida hadi pointi 21 katika BLEU kwa Igbo, Hausa, na Yoruba, zikizidi SOTA (MMS) kwenye Igbo. Ingawa matokeo yanaonekana yanatarajiwa, hii ni moja ya LLM za multimodal za programu huria za kwanza kusaidia lugha hizi 3 za Afrika. Utendaji wa tafsiri wa AfriCOMET-STL uliongezeka zaidi ya mara mbili kwa lugha zote tatu, ukizidi SOTA (Gemini) katika lugha ya Igbo. Matokeo haya yanaonyesha kuwa, hata na data ya wastani ya nyanja husika, LLM za sauti za programu huria zinaweza kubadilishwa haraka kwa lugha za Afrika kwa kutumia PEFT, zikitoa njia inayoweza kufikiwa kwa timu za ndani.

## 4.5 Uchambuzi wa Makosa

Neno kwa neno dhidi ya kufafanua upya: Mifano ya multimodal mara nyingi hufafanua upya au kutoa muhtasari badala ya kutoa unukuzi sahihi (Kielelezo 2), ambayo haifai kwa matumizi mengi ya ASR. Kinyume chake, mifano ya ASR ya unimodal ina uwezekano mkubwa wa kujaribu kutoa matokeo neno kwa neno, ingawa kuna viwango vikubwa vya makosa ya kuongeza na kubadilisha katika lugha zenye rasilimali chache.

p08-01.png

Kielelezo 2: Mifano ya kufafanua upya na maelezo ya sauti.

Halusinesheni: Kama ilivyo katika matokeo ya (Barański et al., 2025; Serai et al., 2022; Koenecke et al., 2024) kuhusu halusinesheni katika mifumo ya utambuzi wa usemi ya neva, zote mbili Whisper na Canary wakati mwingine hufanya halusinesheni ya maudhui—kukariri maandishi (Oscillations (Frieske and Shi, 2024)) au kujaza vipindi vya kimya kwa maneno yasiyohusiana kama ilivyonyeshwa katika Kielelezo 3. Mifano ya multimodal ina uwezekano wa ukamilishaji "wa kusaidia" (Kielelezo 3), kama vile kuzalisha majibu yanayowezekana kwa maswali ambayo hayapo katika sauti.

p08-02.png

Kielelezo 3: Mifano ya marudio, halusinesheni, ubadilishaji maneno, na kutofautiana kwa lugha katika matokeo ya ASR kutoka kwa mifumo ya unimodal na multimodal.

p08-03.png

Kielelezo 4: Mifano ya matokeo ya AST yenye maana iliyobadilishwa kutokana na mifano ya unimodal na multimodal.

Tafsiri Mbaya za Kimuktadha: Katika kazi za AST, mifano ya multimodal mara kwa mara hubadilisha maneno kwa visawe au kusahau maneno muhimu (Kielelezo 4), na kuzalisha tafsiri zinazoweza kuaminika katika muktadha fulani lakini si tafsiri halisi – kama ilivyoonyeshwa na AfriCOMET-STL (Jedwali 6, ambalo linaonyesha utoshelevu zaidi kuliko BLEU peke yake.

Unyeti kwa Kelele: Mifumo yote inakumbwa na matokeo yaliyoharibika chini ya usemi unaopishana na kelele za ulimwengu halisi, ikiwa na kushindwa mara kwa mara kutenganisha wasemaji au kuchuja sauti za mandhari, jambo linaloashiria kushindwa kwa mfumo kujumlisha kwa kutosha kwa usemi wa ulimwengu halisi usiopangwa.

## 4.6 Athari kwa Teknolojia ya Sauti ya Ujumuishaji

Matokeo yetu yana athari wazi kwa watendaji, watafiti, na timu za bidhaa:

Chaguo la Mfano: Katika matumizi yanayohitaji unukuzi sahihi—kama vile rekodi za kisheria au za matibabu—mifano ya ASR ya unimodal bado inapendelewa pale inapounga mkono lugha lengwa. Hata hivyo, kwa violesura vya mazungumzo au kazi za tafsiri, mifano ya hivi karibuni ya LLM ya multimodal (k.m. Gemini) inatoa ufunikaji wa lugha unaopanuka na tafsiri bora ya semantiki, hata katika mazingira yenye rasilimali chache.

Thamani ya uboreshaji: Maboresho makubwa yaliyofikiwa na uboreshaji wa PEFT kwenye Qwen2.5-Omni (Jedwali 8) yanaonyesha njia yenye matumaini kwa wataalamu wa NLP wa Afrika. Seti za data za wastani, maalum kwa eneo husika, zinaweza kufungua faida kubwa, na kufanya LLM za programu huria kuwa za vitendo zaidi kwa uwekaji wa ndani.

Umuhimu wa vipimo linganishi: Uchambuzi wetu unasisitiza haja ya vipimo linganishi vya kisasa na vya kiwakilishi kama AfriVox. Matokeo kwenye seti za data za zamani (k.m., CommonVoice, NCHLT) mara nyingi hukadiria kupita kiasi utendaji wa mfano kutokana na uwezekano wa uchafuzi wa vipimo linganishi; seti za data mpya, zenye changamoto zaidi kama AfriSpeech-200 na Afrispeech-Parliamentary huonyesha pengo la ujumlishaji halisi.

Kipaumbele cha lugha na lafudhi: mifumo ya makosa inaonyesha kwamba mifumo inafaidika na data ya mafunzo na tathmini yenye usawa na lafudhi mbalimbali. Watengenezaji wanapaswa kuweka kipaumbele kupanua ufunikaji wa lahaja na mazungumzo ya papo kwa papo, si tu lugha kubwa.

## 5 Hitimisho

Kazi hii inatambulisha AfriVox, kipimo linganishi kamili cha kwanza kilichobuniwa kutathmini LLM za sauti za unimodal na multimodal kwenye lugha za Afrika na Kiingereza chenye lafudhi, ikishughulikia moja kwa moja hitaji la dharura la mwongozo unaotegemea ushahidi kadiri AI zinazoendeshwa kwa sauti zinavyoenea barani Afrika. Ulinganisho wetu wa mifumo ya hali ya sasa unaonyesha kuwa, licha ya maendeleo ya hivi karibuni, pengo kubwa bado linapatikana katika usahihi wa mifumo, msaada wa lugha, na uthabiti—hasa kwa usemi wa papo kwa papo, lahaja mbalimbali, na hali za ulimwengu halisi.

## Mapungufu

Ingawa AfriVox inachukua hatua muhimu kuelekea ulinganishi wa kina na wa jumuishi kwa teknolojia za mazungumzo ya Afrika, vikwazo kadhaa vya mbinu vinapaswa kuzingatiwa:

Uwakilishaji wa Seti ya Data: Ingawa AfriVox inajumuisha lugha na lafudhi zaidi za Afrika kuliko kazi za awali, lugha nyingi za Afrika zaidi ya 2,000 bado hazijawakilishwa au zimejumuishwa kwa idadi ndogo ya sampuli. Utofauti wa lahaja na usemi wa papo kwa papo bado haujakamilika.

Uchafuzi wa Vipimo Linganishi: Seti za data za umma za zamani (k.m., CommonVoice, NCHLT) zinaweza kuingiliana na data ya mafunzo ya awali kwa mifano maarufu, na huenda zikiongeza uonekano wa utendaji wa mfano ikilinganishwa na sauti ambazo hazijakutana na hazipo ndani ya eneo. Matokeo yetu juu ya seti mpya za data zilizoratibiwa ni ya kuaminika zaidi lakini bado yanazuiwa na ukubwa na wigo.

Wigo wa Tathmini: Tathmini nyingi zinazingatia unukuzi na tafsiri moja kwa moja kutoka sauti hadi Kiingereza. Hatupimi uwezo wote wa multimodal wa LLM za usemi (k.m., mazungumzo, kujibu maswali kwa sauti), wala hatupimi kwa ukamilifu mbinu tofauti za ingizo au mipangilio ya kazi kutokana na vikwazo vya uwezo wa kukokotoa.

Majaribio ya uboreshaji: Uboreshaji wetu wenye ufanisi wa vigezo umewekewa mipaka kwa lugha tatu za Nigeria, ukitumia kiasi cha wastani (si cha chini kabisa) cha data iliyowekewa lebo. Matokeo huenda yasijumlishwe kwa lugha zenye rasilimali ndogo sana au maeneo yenye data inayopatikana kidogo sana.

Upimaji wa Kelele na Ulimwengu Halisi: Ingawa AfriVox inajumuisha sauti zenye changamoto za ulimwengu halisi, uchambuzi wetu wa uthabiti si kamili. Kazi zaidi inapaswa kuchunguza kelele za hasimu, kubadilisha msimbo, na mazungumzo ya wasemaji wengi kwa kina zaidi.

Licha ya vikwazo hivi, AfriVox inaanzisha mpango wa vitendo na unaoweza kupanuliwa kwa ajili ya tathmini inayoendelea na uboreshaji wa LLM za usemi na maandishi barani Afrika. Tunatumaini kazi hii itasababisha utoaji zaidi wa data wazi, tathmini inayotegemea jamii, na maendeleo ya mifumo ya AI ya sauti ambayo inatumikia kwa ukweli utofauti wa lugha wa Afrika.

## Maelezo

1 https://huggingface.co/datasets/naijavoices/naijavoices-dataset

2 https://github.com/Ashesi-Org/Financial-Inclusion-Speech-Dataset

3 https://huggingface.co/datasets/intronhealth/afrivox

4 https://huggingface.co/datasets/intronhealth/afrispeech-parliament

5 https://speech.intron.health/

6 https://www.intron.io/

7 https://gemini.google.com/app

## Marejeo

David Ifeoluwa Adelani, Jessica Ojo, Israel Abebe Azime, Jian Yun Zhuang, Jesujoba O. Alabi, Xuanli He, Millicent Ochieng, Sara Hooker, Andiswa Bukula, En-Shiun Annie Lee, Chiamaka Chukwuneke, Happy Buzaaba, Blessing Sibanda, Godson Kalipe, Jonathan Mukiibi, Salomon Kabongo, Foutse Yuehgoh, Mmasibidi Setaka, Lolwethu Ndolela, and 8 others. 2025. IrokoBench: A New Benchmark for African Languages in the Age of Large Language Models. arXiv preprint. ArXiv:2406.03368 [cs].

Roee Aharoni, Melvin Johnson, and Orhan Firat. 2019. Massively multilingual neural machine translation. In Proceedings of the 2019 Conference of the North American Chapter of the Association for Computational Linguistics: Human Language Technologies, Volume 1 (Long and Short Papers), pages 3874–3884, Minneapolis, Minnesota. Association for Computational Linguistics.

Mohammed Al-Garadi, Tushar Mungle, Abdulaziz Ahmed, Abeed Sarker, Zhuqi Miao, and Michael E. Matheny. 2025. Large Language Models in Healthcare. arXiv preprint. ArXiv:2503.04748 [cs].

Rawan AlSaad, Alaa Abd-alrazaq, Sabri Boughorbel, Arfan Ahmed, Max-Antoine Renault, Rafat Damseh, and Javaid Sheikh. 2024. Multimodal Large Language Models in Health Care: Applications, Challenges, and Future Outlook. Journal of Medical Internet Research, 26(1):e59505. Company: Journal of Medical Internet Research Distributor: Journal of Medical Internet Research Institution: Journal of Medical Internet Research Label: Journal of Medical Internet Research Publisher: JMIR Publications Inc., Toronto, Canada.

Rosana Ardila, Megan Branson, Kelly Davis, Michael Kohler, Josh Meyer, Michael Henretty, Reuben Morais, Lindsay Saunders, Francis Tyers, and Gregor Weber. 2020. Common voice: A massively-multilingual speech corpus. In Proceedings of the Twelfth Language Resources and Evaluation Conference, pages 4218–4222, Marseille, France. European Language Resources Association.

Korsah A. Quartey B. Nwolley Jnr. S. Sampah D. Adjepon-Yamoah D. Asamoah Owusu, D. and L. Omane Boateng. 2022. GitHub - AshesiOrg/Financial-Inclusion-Speech-Dataset: A speech dataset to support financial inclusion created by Ashesi University and Nokwary Technologies with funding from Lacuna Fund. [link].

Ye Bai, Jingping Chen, Jitong Chen, Wei Chen, Zhuo Chen, Chuang Ding, Linhao Dong, Qianqian Dong, Yujiao Du, Kepan Gao, and 1 others. 2024. Seedasr: Understanding diverse speech and contexts with llm-based speech recognition. arXiv preprint arXiv:2407.04675.

Mateusz Barański, Jan Jasiński, Julitta Bartolewska, Stanisław Kacprzak, Marcin Witkowski, and Konrad Kowalczyk. 2025. Investigation of whisper asr hallucinations induced by non-speech audio. In ICASSP 2025-2025 IEEE International Conference on Acoustics, Speech and Signal Processing (ICASSP), pages 1–5. IEEE.

Etienne Barnard, Marelie H. Davel, Charl van Heerden, Febe de Wet, and Jaco Badenhorst. 2014. The nchlt speech corpus of the south african languages. In 4th Workshop on Spoken Language Technologies for Under-Resourced Languages (SLTU 2014), pages 194–200.

Loïc Barrault, Yu-An Chung, Mariano Cora Meglioli, David Dale, Ning Dong, Paul-Ambroise Duquenne, Hady Elsahar, Hongyu Gong, Kevin Heffernan, John Hoffman, and 1 others. 2023. Seamlessm4tmassively multilingual & multimodal machine translation. arXiv preprint arXiv:2308.11596.

Luel Hagos Beyene, Vivek Verma, Min Ma, Jesujoba O Alabi, Fabian David Schmidt, Joyce Nakatumba-Nabende, and David Ifeoluwa Adelani. 2025. msteb: Massively multilingual evaluation of llms on speech and text tasks. arXiv preprint arXiv:2506.08400.

Mauro Cettolo, Marcello Federico, Luisa Bentivogli, Jan Niehues, Sebastian Stüker, Katsuhito Sudoh, Koichiro Yoshino, and Christian Federmann. 2017. Overview of the IWSLT 2017 evaluation campaign. In Proceedings of the 14th International Conference on Spoken Language Translation, pages 2–14, Tokyo, Japan. International Workshop on Spoken Language Translation.

Yunfei Chu, Jin Xu, Qian Yang, Haojie Wei, Xipin Wei, Zhifang Guo, Yichong Leng, Yuanjun Lv, Jinzheng He, Junyang Lin, Chang Zhou, and Jingren Zhou. 2024. Qwen2-audio technical report. Preprint, arXiv:2407.10759.

Alexis Conneau, Min Ma, Simran Khanuja, Yu Zhang, Vera Axelrod, Siddharth Dalmia, Jason Riesa, Clara Rivera, and Ankur Bapna. 2023. Fleurs: Few-shot learning evaluation of universal representations of speech. In 2022 IEEE Spoken Language Technology Workshop (SLT), pages 798–805. IEEE.

Miguel Del Rio, Natalie Delworth, Ryan Westerman, Michelle Huang, Nishchal Bhandari, Joseph Palakapilly, Quinten McNamara, Joshua Dong, Piotr Zelasko, and Miguel Jetté. 2021. Earnings-21: A practical benchmark for asr in the wild. arXiv preprint arXiv:2104.11348.

Pavel Denisov and Ngoc Thang Vu. 2024. Teaching a multilingual large language model to understand multilingual speech via multi-instructional training. arXiv preprint arXiv:2404.10922.

Tim Dettmers, Artidoro Pagnoni, Ari Holtzman, and Luke Zettlemoyer. 2023. Qlora: Efficient finetuning of quantized llms. Advances in neural information processing systems, 36:10088–10115.

Chris Emezue, NaijaVoices Community, Busayo Awobade, Abraham Owodunni, Sewade Ogun, Handel Emezue, Gloria Monica Tobechukwu Emezue, Nefertiti Nneoma Emezue, Bunmi Akinremi, David Adelani, and Chris Pal. 2025. The naijavoices dataset: Cultivating large-scale, high-quality, culturally-rich speech data for african languages.

Faiha Fareez, Tishya Parikh, Christopher Wavell, Saba Shahab, Meghan Chevalier, Scott Good, Isabella De Blasi, Rafik Rhouma, Christopher McMahon, Jean-Paul Lam, and 1 others. 2022. A dataset of simulated patient-physician medical interviews with a focus on respiratory cases. Scientific Data, 9(1):313.

Rita Frieske and Bertram E Shi. 2024. Hallucinations in neural automatic speech recognition: Identifying errors and hallucinatory models. arXiv preprint arXiv:2401.01572.

Daniel Galvez, Vladimir Bataev, Hainan Xu, and Tim Kaldewey. 2024. Speed of light exact greedy decoding for rnn-t speech recognition models on gpu. arXiv preprint arXiv:2406.03791.

Sreyan Ghosh, Sonal Kumar, Ashish Seth, Chandra Kiran Reddy Evuru, Utkarsh Tyagi, S. Sakshi, Oriol Nieto, Ramani Duraiswami, and Dinesh Manocha. 2024. GAMA: A Large Audio-Language Model with Advanced Audio Understanding and Complex Reasoning Abilities. arXiv preprint. ArXiv:2406.11768 [cs].

Google DeepMind. 2024. Gemini 2.0 flash: Built for the agentic era.

Zeyu Han, Chao Gao, Jinyang Liu, Jeff Zhang, and Sai Qian Zhang. 2024. Parameter-efficient fine-tuning for large models: A comprehensive survey. arXiv preprint arXiv:2403.14608.

Xuehai He, Shu Chen, Zeqian Ju, Xiangyu Dong, Hongchao Fang, Sicheng Wang, Yue Yang, Jiaqi Zeng, Ruisi Zhang, Ruoyu Zhang, and 1 others. 2020. Meddialog: Two large-scale medical dialogue datasets. arXiv preprint arXiv:2004.03329.

Aaron Hurst, Adam Lerer, Adam P Goucher, Adam Perelman, Aditya Ramesh, Aidan Clark, AJ Ostrow, Akila Welihinda, Alan Hayes, Alec Radford, and 1 others. 2024. Gpt-4o system card. arXiv preprint arXiv:2410.21276.

Rabeeh Karimi Mahabadi, James Henderson, and Sebastian Ruder. 2021. Compacter: Efficient low-rank hypercomplex adapter layers. Advances in Neural Information Processing Systems, 34:1022–1035.

Allison Koenecke, Anna Seo Gyeong Choi, Katelyn X Mei, Hilke Schellmann, and Mona Sloane. 2024. Careless whisper: Speech-to-text hallucination harms. In Proceedings of the 2024 ACM Conference on Fairness, Accountability, and Transparency, pages 1672–1681.

Alex Papadopoulos Korfiatis, Francesco Moramarco, Radmila Sarac, and Aleksandar Savkov. 2022. Primock57: A dataset of primary care mock consultations. arXiv preprint arXiv:2204.00333.

Josh Meyer, David Ifeoluwa Adelani, Edresson Casanova, Alp Öktem, Daniel Whitenack Julian Weber, Salomon Kabongo, Elizabeth Salesky, Iroro Orife, Colin Leong, Perez Ogayo, and 1 others. 2022. Bibletts: a large, high-fidelity, multilingual, and uniquely african speech corpus. arXiv preprint arXiv:2207.03546.

Zabir Al Nazi and Wei Peng. 2024. Large language models in healthcare and medical domain: A review. In Informatics, volume 11, page 57. MDPI. Issue: 3.

NVIDIA NeMo and Suno.ai. 2023. Parakeet tdt 1.1b: An asr model with fastconformer and tdt decoder.

Jessica Ojo, Odunayo Ogundepo, Akintunde Oladipo, Kelechi Ogueji, Jimmy Lin, Pontus Stenetorp, and David Ifeoluwa Adelani. 2025. AfroBench: How Good are Large Language Models on African Languages? arXiv preprint. ArXiv:2311.07978 [cs].

Tobi Olatunji, Tejumade Afonja, Aditya Yadavalli, Chris Chinenye Emezue, Sahib Singh, Bonaventure F. P. Dossou, Joanne Osuchukwu, Salomey Osei, Atnafu Lambebo Tonja, Naome Etori, and Clinton Mbataku. 2023. AfriSpeech-200: Pan-African accented speech dataset for clinical and general domain ASR. Transactions of the Association for Computational Linguistics, 11:1669–1685.

Tobi Olatunji, Charles Nimo, Abraham Owodunni, Tassallah Abdullahi, Emmanuel Ayodele, Mardhiyah Sanni, Chinemelu Aka, Folafunmi Omofoye, Foutse Yuehgoh, Timothy Faniran, Bonaventure F. P. Dossou, Moshood Yekini, Jonas Kemp, Katherine Heller, Jude Chidubem Omeke, Chidi Asuzu MD, Naome A. Etori, Aimérou Ndiaye, Ifeoma Okoh, and 7 others. 2025. AfriMed-QA: A Pan-African, Multi-Specialty, Medical Question-Answering Benchmark Dataset. arXiv preprint. ArXiv:2411.15640 [cs].

OpenAI, Aaron Hurst, Adam Lerer, Adam P. Goucher, Adam Perelman, Aditya Ramesh, Aidan Clark, A. J. Ostrow, Akila Welihinda, Alan Hayes, Alec Radford, Aleksander M ądry, Alex Baker-Whitcomb, Alex Beutel, Alex Borzunov, Alex Carney, Alex Chow, Alex Kirillov, Alex Nichol, and 400 others. 2024. GPT-4o System Card. arXiv preprint. ArXiv:2410.21276 [cs].

Vassil Panayotov, Guoguo Chen, Daniel Povey, and Sanjeev Khudanpur. 2015. Librispeech: An asr corpus based on public domain audio books. In 2015 IEEE International Conference on Acoustics, Speech and Signal Processing (ICASSP), pages 5206–5210.

Kishore Papineni, Salim Roukos, Todd Ward, and Wei-Jing Zhu. 2002. Bleu: a method for automatic evaluation of machine translation. In Proceedings of the 40th annual meeting of the Association for Computational Linguistics, pages 311–318.

Jing Peng, Yucheng Wang, Yu Xi, Xu Li, Xizhuo Zhang, and Kai Yu. 2025. A Survey on Speech Large Language Models. arXiv preprint. ArXiv:2410.18908 [eess] version: 3.

Maja Popović. 2015. chrf: character n-gram f-score for automatic mt evaluation. In Proceedings of the tenth workshop on statistical machine translation, pages 392–395.

Vineel Pratap, Andros Tjandra, Bowen Shi, Paden Tomasello, Arun Babu, Sayani Kundu, Ali Elkahky, Zhaoheng Ni, Apoorv Vyas, Maryam Fazel-Zarandi, Alexei Baevski, Yossi Adi, Xiaohui Zhang, Wei-Ning Hsu, Alexis Conneau, and Michael Auli. 2024. Scaling speech technology to 1,000+ languages. Journal of Machine Learning Research, 25(97):1–52.

Vineel Pratap, Qiantong Xu, Anuroop Sriram, Gabriel Synnaeve, and Ronan Collobert. 2020a. MLS: A Large-Scale Multilingual Dataset for Speech Research. ArXiv:2012.03411 [eess].

Vineel Pratap, Qiantong Xu, Anuroop Sriram, Gabriel Synnaeve, and Ronan Collobert. 2020b. Mls: A large-scale multilingual dataset for speech research. In Interspeech 2020, pages 2757–2761.

Krishna C. Puvvada, Piotr Żelasko, He Huang, Oleksii Hrinchuk, Nithin Rao Koluguri, Kunal Dhawan, Somshubra Majumdar, Elena Rastorgueva, Zhehuai Chen, Vitaly Lavrukhin, Jagadeesh Balam, and Boris Ginsburg. 2024. Less is more: Accurate speech recognition & translation without web-scale data. In Interspeech 2024, pages 3964–3968.

Alec Radford, Jong Wook Kim, Tao Xu, Greg Brockman, Christine McLeavey, and Ilya Sutskever. 2023a. Robust speech recognition via large-scale weak supervision. In International conference on machine learning, pages 28492–28518. PMLR.

Alec Radford, Jong Wook Kim, Tao Xu, Greg Brockman, Christine McLeavey, and Ilya Sutskever. 2023b. Robust speech recognition via large-scale weak supervision. In Proceedings of the 40th International Conference on Machine Learning, ICML'23. JMLR.org.

Ricardo Rei, Craig Stewart, Ana C Farinha, and Alon Lavie. 2020. Comet: A neural framework for mt evaluation. arXiv preprint arXiv:2009.09025.

Machel Reid, Junjie Hu, Graham Neubig, and Yutaka Matsuo. 2021. AfroMT: Pretraining Strategies and Reproducible Benchmarks for Translation of 8 African Languages. arXiv preprint. ArXiv:2109.04715 [cs].

Paul K Rubenstein, Chulayuth Asawaroengchai, Duc Dung Nguyen, Ankur Bapna, Zalán Borsos, Félix de Chaumont Quitry, Peter Chen, Dalia El Badawy, Wei Han, Eugene Kharitonov, and 1 others. 2023. Audiopalm: A large language model that can speak and listen. arXiv preprint arXiv:2306.12925.

Mardhiyah Sanni, Tassallah Abdullahi, Devendra D. Kayande, Emmanuel Ayodele, Naome A. Etori, Michael S. Mollel, Moshood Yekini, Chibuzor Okocha, Lukman E. Ismaila, Folafunmi Omofoye, Boluwatife A. Adewale, and Tobi Olatunji. 2025. Afrispeech-Dialog: A Benchmark Dataset for Spontaneous English Conversations in Healthcare and Beyond. arXiv preprint. ArXiv:2502.03945 [cs].

Prashant Serai, Vishal Sunder, and Eric Fosler-Lussier. 2022. Hallucination of speech recognition errors with sequence to sequence learning. IEEE/ACM Transactions on Audio, Speech, and Language Processing, 30:890–900.

Jiatong Shi, Shih-Heng Wang, William Chen, Martijn Bartelds, Vanya Bannihatti Kumar, Jinchuan Tian, Xuankai Chang, Dan Jurafsky, Karen Livescu, Hung-yi Lee, and Shinji Watanabe. 2024. ML-SUPERB 2.0: Benchmarking Multilingual Speech Models Across Modeling Constraints, Languages, and Datasets. arXiv preprint. ArXiv:2406.08641 [cs].

Vaibhav Srivastav, Somshubra Majumdar, Nithin Koluguri, Adel Moumen, Sanchit Gandhi, and 1 others. 2023. Open automatic speech recognition leaderboard. https://huggingface.co/spaces/hf-audio/open_asr_leaderboard.

Omnilingual ASR team, Gil Keren, Artyom Kozhevnikov, Yen Meng, Christophe Ropers, Matthew Setzler, Skyler Wang, Ife Adebara, Michael Auli, Can Balioglu, Kevin Chan, Chierh Cheng, Joe Chuang, Caley Droof, Mark Duppenthaler, Paul-Ambroise Duquenne, Alexander Erben, Cynthia Gao, Gabriel Mejia Gonzalez, and 14 others. 2025. Omnilingual asr: Open-source multilingual speech recognition for 1600+ languages. Preprint, arXiv:2511.09690.

Patrick von Platen, Chao Zhang, and Philip Woodland. 2019. Multi-span acoustic modelling using raw waveform signals. arXiv preprint arXiv:1906.11047.

Changhan Wang, Juan Pino, Anne Wu, and Jiatao Gu. 2020. Covost: A diverse multilingual speech-to-text translation corpus. arXiv preprint arXiv:2002.01320.

Changhan Wang, Morgane Riviere, Ann Lee, Anne Wu, Chaitanya Talnikar, Daniel Haziza, Mary Williamson, Juan Pino, and Emmanuel Dupoux. 2021. Vox-populi: A large-scale multilingual speech corpus for representation learning, semi-supervised learning and interpretation. arXiv preprint arXiv:2101.00390.

Jiayi Wang, David Ifeoluwa Adelani, Sweta Agrawal, Marek Masiak, Ricardo Rei, Eleftheria Briakou, Marine Carpuat, Xuanli He, Sofia Bourhim, Andiswa Bukula, and 1 others. 2023. Afrimte and africomet: Enhancing comet to embrace under-resourced african languages. arXiv preprint arXiv:2311.09828.

Wikipedia contributors. 2025. Large language model - Wikipedia, the free encyclopedia. [Online; accessed 6-October-2025].

Wenyi Yu, Siyin Wang, Xiaoyu Yang, Xianzhao Chen, Xiaohai Tian, Jun Zhang, Guangzhi Sun, Lu Lu, Yuxuan Wang, and Chao Zhang. Salmonn-omni: A speech understanding and generation llm in a codecfree full-duplex framework.

## A Kiambatisho

## A.1 Sifa za Wafafanuzi na Maelekezo

Wafafanuzi walikuwa wazungumzaji asilia wenye shahada kati ya umri wa miaka 22-40 waliopo katika nchi husika mfano Nigeria, Ghana, Kenya, Afrika Kusini.

Wafafanuzi wa unukuzi waliagizwa kunakili faili za sauti kwa ukamilifu, wakizingatia huluki zenye majina na maneno mengine maalum ya uwanja, kuongeza alama za msemaji mahali ambapo kuna wasemaji wengi, na kupuuza sehemu zilizo na maneno yasiyoeleweka au yanayoingiliana, huku wakipuuza kusitasita na maneno yenye kujaza.

Jedwali 9: Muhtasari wa Seti ya Data kwa Lugha na Nyanja

p13-01.png

Watafsiri walipewa maagizo ya kutafsiri kwa uwezo wao bora, ikiwa ni pamoja na sehemu zisizokamilika au zisizoeleweka, huku wakiepuka kuongeza maana ya maandishi ya chanzo. Maneno yaliyobadilisha msimbo au hayapo katika lugha lengwa yalipaswa kutumika katika umbo la chanzo. Nambari, tarehe, na misemo mingine isiyo ya maandishi ilipaswa kutafsiriwa kwa namna iliyo karibu zaidi katika lugha lengwa.

## A.2 Utambuzi wa Kiotomatiki wa Usemi

## A.2.1 Vidokezo vya ASR

Kwa utambuzi wa usemi wa kiotomatiki (ASR), tunatathmini mbinu tatu za ingizo. Ya kwanza hutumia maagizo rahisi: "Transcribe this audio." Ya pili inajumuisha utambulisho maalum wa lugha: "Transcribe the entire audio in {source_language}." Ya tatu ni toleo la mifano michache la ingizo la pili, ambalo hutoa mifano miwili ya unukuzi wa sauti kama maonyesho ya kuongoza matokeo ya mfano.

## A.3 Tafsiri ya Othomatiki ya Hotuba

## A.3.1 Mbinu za uandaaji wa ingizo za AST

Tunatathmini mikakati mitatu ya uandaaji wa ingizo ya AST:

1. Tafsiri bila mifano:

"Given audio in {source_language}, translate to English."

2. Unukuzi na tafsiri bila mifano:

"Given audio in {source_language}, first transcribe the speech, then translate the transcript into English."

3. Matoleo ya mifano michache:

Kwa kila moja ya ingizo hizi, tunaongeza jozi mbili za mfano wa sauti–tafsiri ili kutoa mifano ya muktadha ya tabia inayotakwa.

Tuligundua kuwa unukuzi na tafsiri bila mifano hutoa matokeo bora zaidi kwani inamhimiza modeli kuelewa sauti kwa kwanza kuandika transkripsheni, kabla ya kujaribu kutafsiri.

## A.3.2 Utendaji Miongoni mwa Vyanzo

p14-01.png

Jedwali 10: WER % kwa kila jozi ya mfumo–lugha kwenye sehemu ya FLEURS ya seti ya data ya unukuzi wa hotuba ya lugha nyingi ya Afrika; WER ya chini zaidi (bora) kwa kila lugha imeonyeshwa kwa herufi nzito. "-" inamaanisha kuwa lugha hiyo haiungwi mkono na mfumo.

p14-02.png

Jedwali 11: WER % kwa kila jozi ya mfumo–lugha kwenye sehemu ya Intron-AfriVox ya seti ya data ya unukuzi wa hotuba ya lugha nyingi ya Afrika; WER ya chini zaidi (bora) kwa kila lugha imeonyeshwa kwa herufi nzito. "-" inamaanisha kuwa lugha haiungwi mkono na mfumo.

p14-03.png

Jedwali 12: WER % kwa kila jozi ya mfumo–lugha kwenye sehemu ya ALFFA ya seti ya data ya unukuzi wa hotuba ya lugha nyingi ya Afrika; WER ya chini zaidi (bora) kwa kila lugha imeonyeshwa kwa herufi nzito. "-" inamaanisha kuwa lugha hiyo haiungwi mkono na mfumo.

p14-04.png

Jedwali 13: WER % kwa kila jozi ya mfumo–lugha kwenye sehemu ya OpenSLR ya seti ya data ya unukuzi wa hotuba ya lugha nyingi ya Afrika; WER ya chini zaidi (bora) kwa kila lugha imeonyeshwa kwa herufi nzito. "-" inamaanisha kuwa lugha haiungwi mkono na mfumo.

p15-01.png

Jedwali 14: WER % kwa kila jozi ya mfumo–lugha kwenye sehemu ya Ashesi Financial Inclusion ya seti ya data ya unukuzi wa hotuba ya lugha nyingi ya Afrika; WER ya chini zaidi (bora) kwa kila lugha imeonyeshwa kwa herufi nzito. "-" inamaanisha kuwa lugha haiungwi mkono na mfumo.

p15-02.png

Jedwali 15: WER % kwa kila jozi ya mfumo–lugha kwenye sehemu ya Common Voice ya seti ya data ya unukuzi wa hotuba ya lugha nyingi ya Afrika; WER ya chini zaidi (bora) kwa kila lugha imeonyeshwa kwa herufi nzito. "-" inamaanisha kuwa lugha haiungwi mkono na mfumo.

p15-03.png

Jedwali 16: WER % kwa kila jozi ya mfumo–lugha kwenye sehemu ya NCHLT ya seti ya data ya unukuzi wa hotuba ya lugha nyingi ya Afrika; WER ya chini zaidi (bora) kwa kila lugha imeonyeshwa kwa herufi nzito. "-" inamaanisha kuwa lugha hiyo haiungwi mkono na mfumo.

p15-04.png

Jedwali 17: WER % kwa kila jozi ya mfumo–lugha kwenye sehemu ya NaijaVoices ya seti ya data ya unukuzi wa hotuba ya lugha nyingi ya Afrika; WER ya chini zaidi (bora) kwa kila lugha imeonyeshwa kwa herufi nzito. "-" inamaanisha kuwa lugha haiungwi mkono na mfumo.

p15-05.png

Jedwali 18: WER % kwa kila jozi ya mfumo–lugha kwenye sehemu ya BibleTTS ya seti ya data ya unukuzi wa hotuba ya lugha nyingi ya Afrika; WER ya chini zaidi (bora) kwa kila lugha imeonyeshwa kwa herufi nzito. "-" inamaanisha kuwa lugha hiyo haiungwi mkono na mfumo.

p16-01.png

Jedwali 19: Uhusiano wa Pearson (r) kati ya vipimo vya kiotomatiki na tathmini za kibinadamu za ufasaha na utoshelevu kwa tafsiri ya kiotomatiki ya hotuba.

p16-02.png

Jedwali 20: Alama za BLEU kwa kila jozi ya mfumo–lugha kwenye seti ya data ya tafsiri ya Hotuba ya Kiafrika ya Lugha Nyingi; alama ya juu zaidi (bora) ya BLEU kwa kila lugha imeonyeshwa kwa herufi nzito. "-" inamaanisha kuwa lugha hiyo haiungwi mkono na mfumo.

p17-01.png

Jedwali 21: Alama za CHrF kwa kila jozi ya mfumo–lugha kwenye seti ya data ya tafsiri ya hotuba ya Kiafrika ya lugha nyingi; alama ya juu zaidi (bora) ya CHrF kwa kila lugha imeonyeshwa kwa herufi nzito. "-" inamaanisha kuwa lugha hiyo haiungwi mkono na mfumo.

p17-02.png

Jedwali 22: Alama za BLEU na CHrF kwa kila jozi ya mfumo na lugha kwenye sehemu ya FLEURS ya seti ya data ya tafsiri ya Hotuba ya Lugha nyingi za Afrika; alama ya juu zaidi (bora) ya BLEU na CHrF kwa kila lugha imeonyeshwa kwa herufi nzito na alama ya CHrF pia imetiwa mstari chini. "-" inaonyesha kuwa lugha haiungwi mkono na mfumo.

p18-01.png

Jedwali 23: Alama za BLEU & CHrF kwa kila jozi ya mfumo na lugha kwenye sehemu ya Intron-AfriVox ya seti ya data ya tafsiri ya Hotuba ya Kiafrika ya Lugha Nyingi; alama ya juu zaidi (bora) ya BLEU & CHrF kwa kila lugha inaonyeshwa kwa herufi nzito na alama ya CHrF pia imetiwa mstari chini. "-" inaonyesha kuwa lugha haiungwi mkono na mfumo.

p18-02.png

Jedwali 23: Alama za BLEU & CHrF kwa kila jozi ya mfumo na lugha kwenye sehemu ya Intron-AfriVox ya seti ya data ya tafsiri ya Hotuba ya Kiafrika ya Lugha nyingi; alama ya juu zaidi (bora) ya BLEU & CHrF kwa kila lugha inaonyeshwa kwa herufi nzito na alama ya CHrF pia imetiwa mstari chini. "-" inaonyesha kuwa lugha haiungwi mkono na mfumo.

p18-03.png

Jedwali 24: Alama za BLEU na ChrF kwa kila jozi ya mfumo na lugha katika sehemu ya NaijaVoices ya seti ya data ya Tafsiri ya Hotuba ya Kiafrika ya Lugha Nyingi. Alama ya juu zaidi (bora) ya BLEU na ChrF kwa kila lugha imeonyeshwa kwa herufi nzito, na alama ya ChrF pia imetiwa mstari chini. “–” inaonyesha kuwa lugha haiungwi mkono na mfumo.

p19-01.png

Jedwali 25: Alama za BLEU & CHrF kwa kila jozi ya mfumo na lugha kwenye sehemu ya IWSLT_LRST ya seti ya data ya tafsiri ya Hotuba ya Lugha nyingi za Afrika; alama ya juu (bora) ya BLEU & CHrF kwa kila lugha imeonyeshwa kwa herufi nzito na alama ya CHrF pia imetiwa mstari chini. "-" inaonyesha kuwa lugha haiungwi mkono na mfumo.

p19-02.png

Jedwali 26: Alama za BLEU na chrF kwa kila jozi ya mfumo–lugha kwenye sehemu ya Covost ya seti ya data ya tafsiri ya hotuba ya Kiafrika ya lugha nyingi; alama ya juu (bora) ya BLEU na chrF kwa kila lugha imeonyeshwa kwa herufi nzito na alama ya chrF pia ikiwa imepigiwa mstari chini. "-" inamaanisha kuwa lugha haiungwi mkono na mfumo.

p19-03.png

Jedwali 26: Alama za BLEU na chrF kwa kila jozi ya mfumo–lugha kwenye sehemu ya Covost ya seti ya data ya tafsiri ya hotuba ya Kiafrika ya lugha nyingi; alama ya juu (bora) ya BLEU na chrF kwa kila lugha imeonyeshwa kwa herufi nzito na alama ya chrF pia ikiwa imepigiwa mstari chini. "-" inamaanisha kuwa lugha haiungwi mkono na mfumo.
