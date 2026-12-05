> Machine translation (sw) of "YodiV3: NLP for Togolese Languages with Eyaa-Tom Dataset and the Lom Metric" by Justin E. Bakoubolo, Catherine Nana Nyaah Essuman, Messan Agbobli, Ahoefa Kansiwer, Kpona Sekpane Kpatika, Notou Your Timibe, Agossou, Guedela Bakouya, Bruno Koukoudjoe, Samuel Kossi Mawouena Afola, et al., https://aclanthology.org/2025.africanlp-1.20/, licensed Creative Commons Attribution 4.0 International (https://creativecommons.org/licenses/by/4.0/). Translation by Ernst van Gassen (Arktos AI Lab), made with open models (fix-deepseek-v4-pro, glossary, madlad-7b, opus-mt, qwen3.6-27b); checked against the original by automated review, and sentences with errors were replaced by another open-model translation; not reviewed by a human; changes were made.

## YodiV3: NLP kwa Lugha za Kitogo kwa Seti ya Data ya Eyaa-Tom na Kipimo cha Lom

Justin E. Bakoubolo, Catherine Nana Nyaah Essuman, Messan Agbobli, Ahoefa Kansiwer, Kpona Sekpane Kpatika, Notou Your Timibe, Agossou, Guedela Bakouya, Bruno Koukoudjoe, Samuel Kossi Mawouena Afola, et al.

**Taasisi**  
Justin E. Bakoubolo1, Catherine Nana Nyaah Essuman1, Messan Agbobli, PhD1,2,  
Ahoefa Kansiwer, PhD1,2, Kpona Sekpane Kpatika1, Notou Your Timibe, PhD1,3,  
Agossou, PhD1,4, Guedela Bakouya, PhD1,2,  
Bruno Koukoudjoe, PhD1,2, Samuel Kossi Mawouena Afola1 et al.1  
1Umbaji  
2University of Lomé  
3University of Kara  
4UCAO-UUT

## Muhtasari

Idadi kubwa ya lugha 40+ zinazozungumzwa nchini Togo zinawakilishwa vibaya katika rasilimali za Usindikaji wa Lugha za Asili (NLP). Tunawasilisha YodiV3, mbinu kamili ya kuendeleza NLP kwa lugha kumi za Togo (pamoja na lugha mbili kuu za mawasiliano) inayojumuisha tafsiri ya mashine, utambuzi wa usemi, ubadilishaji wa maandishi kuwa sauti, na utambuzi wa lugha. Tunatangaza Eyaa-Tom, korasi mpya sambamba ya vikoa vingi (dini, afya, fedha, n.k.) kwa lugha hizi. Pia tunapendekeza kipimo cha Lom, mfumo wa kutoa alama wa kiasi cha tayari kwa AI cha kila lugha kwa mujibu wa rasilimali zinazopatikana. Majaribio yetu yanaonyesha kuwa kutumia mifumo mikubwa iliyofunzwa awali (k.m. NLLB kwa tafsiri, MMS kwa sauti) pamoja na YodiV3 husababisha uboreshaji mkubwa katika kazi za tafsiri na sauti za rasilimali ndogo. Kazi hii inaangazia athari za kuunganisha vyanzo mbalimbali vya data na mifano ya mafunzo ya awali ili kuanzisha NLP kwa lugha zisizohudumiwa vya kutosha, na inaelezea hatua za baadaye za kupanua wigo na uwezo.

## 1 Utangulizi

Togo ni nyumba ya lugha nyingi, ikiwa ni pamoja na Ewè, Kabyè, Tem (Kotokoli), na nyinginezo nyingi zinazozungumzwa na watu milioni kadhaa kwa jumla. Hata hivyo, nyingi za lugha hizi hukosa data na vifaa vihitajiwavyo kwa maombi ya kisasa ya NLP. Ukosefu wa mifumo ya tafsiri ya mashine (MT), teknolojia za sauti, na hata rasilimali za msingi za lugha (k.mf. kamusi za kidijitali) unazuia upatikanaji wa habari na ujumuishaji wa teknolojia kwa jamii zinazohusika. Maendeleo ya hivi karibuni katika NLP ya lugha nyingi yameanza kujumuisha lugha chache za Togo—kwa mfano, mradi wa No Language Left Behind (NLLB) wa Facebook AI ulitoa mifano ya MT kwa Ewè na Kabyè [Team et al., 2022], na mpango wao wa Massively Multilingual Speech (MMS) ulizalisha mifano ya utambuzi wa usemi na usanisi inayoshughulikia lugha hizo [Pratap et al., 2023]. Hata hivyo, mifano hii mara nyingi huwa na changamoto katika maudhui maalum ya uwanja na lugha nyingine za ndani ambazo hazijafunikwa katika mafunzo.

Katika kazi hii, tunashughulikia mapengo hayo hapo juu kwa kukuza mnyororo wa NLP wa mwisho hadi mwisho kwa lugha 10 muhimu za Togo. Kwanza, tulikusanya seti ya data mpya inayoitwa Eyaa-tom inayojumuisha maandishi sambamba (na sauti) katika nyanja nyingi kama vile maandishi ya kidini, afya, na shughuli za kifedha. Kwa kutumia data hii, tunafunza YodiV3, mfano wa lugha nyingi unaounga mkono tafsiri, pamoja na vipengele vya utambuzi wa sauti (ASR) na maandishi-hadi-sauti (TTS) kwa lugha zilizochaguliwa.

Aidha, tunaanzisha kipimo cha Lom ("lom" maana yake "score" katika Nawdm) ili kuhesabu hali ya utayari wa teknolojia ya lugha kwa kila lugha. Metriki ya Lom inakusanya upatikanaji wa rasilimali za msingi kama vile Biblia au maandishi ya liturujia, kamusi, MT, ASR, TTS, utambuzi wa lugha, na mifano ya OCR. Hii inatoa muhtasari wa haraka wa lugha ambazo zina vifaa vya kidigitali zaidi na ambazo zinahitaji umakini zaidi.

Tunaripoti majaribio yanayoonyesha kuwa YodiV3 inaboresha ubora wa tafsiri na hotuba katika mazingira yenye rasilimali chache kwa kutumia data maalum ya kikoa na pia mifano mikubwa iliyoboreshwa. Pia tunawasilisha alama za Lom kwa lugha kumi, zinazoonyesha tofauti kubwa: kwa mfano, Ewè na Kabyè zinaongoza kwa alama za juu zaidi, wakati lugha kama Mina zinahitaji rasilimali zaidi. Matokeo yetu yanasisitiza umuhimu wa ukusanyaji wa data unaolenga na ujumuishaji wa mifano iliyopo kuunga mkono lugha za "mita ya mwisho". Tunamalizisha kwa mipango yetu ya kuunganisha seti zaidi za data na kueneza ufikivu hadi lugha nyingine za Togo, zikiziba zaidi pengo la NLP.

Tunawasilisha seti ya data ya kwanza ya NLP yenye vikoa vingi kwa lugha 10 za Kitogo, ikijumuisha sehemu 20k+ za sauti-na-maandishi sambamba na rasilimali za ziada zilizowekwa maelezo.

Sisi kuendeleza na kutathmini mifano msingi kwa ajili ya ASR, TTS, NMT, na lugha utambulisho (LID) juu ya lugha hizi, kuonyesha uwezekano wa NLP na rasilimali ndogo.

Tunaorodhesha kipimo cha Lom, ambacho hupanga vigezo mbalimbali vya rasilimali kuwa alama moja kwa kila lugha, na kuonyesha tofauti na kuongoza kazi za siku zijazo.

## 2 Kazi Zinazohusiana

Utafiti wa NLP kwa lugha zenye rasilimali chache umepata kasi katika miaka ya hivi karibuni. Miradi kama Masakhane imetumia mbinu za ushirikishaji ili kuunda seti za data za tafsiri na mifano kwa lugha nyingi za Afrika [Nekoto et al., 2020]. Kwa upande wa sauti, mradi wa Mozilla Common Voice ulitoa korasi za sauti zilizokusanywa kwa umati kwa lugha kama Kiswahili, Kiganda, na Kikabyle [Ardila et al., 2020], ukitoa msingi wa ASR katika baadhi ya lugha za Afrika. Hata hivyo, lugha nyingi za Afrika Magharibi haziwakilishwi ipasavyo katika mipango hii.

Kwa ukaribu zaidi, Tonja et al. alichunguza NLP kwa ajili ya lugha za Ethiopia, akikazia magumu ya data chache na utata wa uchapishaji. Kazi yetu inafanana kwa dhamira, lakini inalenga lugha za Togo, ambazo zina sifa bainifu za kiisimu (nyingi ni lugha za Kiniger-Kongo zenye mifumo ya toni) na rasilimali zilizopo chache zaidi. Kwa ujuzi wetu, hakuna seti ya data kamili ya NLP au vigezo vya upimaji vilivyokuwapo kwa ajili ya lugha za Togo kabla ya kazi hii. Pia, uchunguzi wa kina wa hali ya sasa ya Uchakataji wa Lugha Asilia (NLP) nchini Kenya umewasilishwa katika makala yenye kichwa "State of NLP in Kenya: A Survey" na Cynthia Jayne Amol et al. Utafiti huu unachunguza juhudi zinazoendelea katika uundaji wa seti za data, tafsiri ya mashine, uchambuzi wa hisia, na utambuzi wa hotuba kwa lugha za Kenya kama vile Kiswahili, Dholuo, Kikuyu, na Luhya. Licha ya maendeleo haya, waandishi wanasisitiza kwamba maendeleo ya NLP nchini Kenya bado yanazuiwa na rasilimali na zana chache, na hivyo kusababisha lugha nyingi za Kenya kutowakilishwa vyema katika maeneo ya kidijitali. Makala hii inachunguza kwa kina seti za data zilizopo na mifano ya NLP iliyopo, ikisisitiza haja ya mifano ya lugha ya kiwango kikubwa na uwakilishi bora wa lugha za Kenya. Aidha, inachunguza maombi muhimu ya NLP yaliyoundwa kulingana na mahitaji ya lugha za mitaa na kuchunguza utawala, sera, na kanuni zinazounda siku zijazo za AI na NLP nchini Kenya, ikipendekeza ramani ya kimkakati kuongoza utafiti wa siku zijazo na juhudi za maendeleo.

Katika uwanja wa hotuba, maendeleo ya hivi karibuni katika kujifunza bila usimamizi yameonyesha matumaini kwa ASR yenye rasilimali chache; kwa mfano, mafunzo ya awali ya wav2vec 2.0 [Baevski et al., 2020] yanaweza kupunguza kwa kiasi kikubwa data inayohitajika kufunza vitambuzi vya hotuba. Tunatumia faida ya maendeleo hayo katika mifano yetu ya ASR. Kwa TTS, ingawa usanifu wa kawaida wa kujirudia kama Tacotron 2 [Shen et al., 2018] huzalisha usemi wa ubora wa juu, unaweza kuwa haufai kwa data na uwezo mdogo wa kukokotoa. Miundo isiyo ya autoregressive kama Glow-TTS [Kim et al., 2020] inatoa usanisi wa haraka na wenye ufanisi zaidi wa data, ambao tunachunguza katika mazingira yetu. Kazi yetu inaunganisha nyuzi hizi pamoja kwa kujenga mkondo kamili wa uchakataji (ASR → NMT → TTS, pamoja na LID) kwa lugha nyingi zenye rasilimali chache za kweli.

Utambuzi wa Lugha za Kiafrika na Mifano. Jitihada ya msingi moja kwa NLP ya Kiafrika ni utambuzi wa lugha (LID). Adebara et al. walianzisha AfroLID, zana ya LID ya neva inayoshughulikia lugha 517 za Afrika, ambayo inashinda kwa kiasi kikubwa zana za awali za LID kwenye lugha nyingi za Afrika. Kikua kwenye rasilimali kama hizo, [Adebara et al., 2023] walitengeneza SERENGETI, mfano wa lugha wenye lugha nyingi sana kwa lugha 517 za Afrika. Kazi hizi, zikiongozwa na kikundi cha UBC NLP, zinaonyesha uwezekano wa mifano yenye wigo mpana kwa lugha za Afrika, zikiwemo zile za Togo. Hata hivyo, LID na mifano ya lugha peke yake haitoi moja kwa moja tafsiri au teknolojia ya mazungumzo, ambayo ni lengo letu.

Mipango ya Masakhane na NLP ya Kiafrika. Jumuiya ya utafiti ya Masakhane imeongoza miradi ya ushirikiano ya NLP kwa lugha za Kiafrika. Kwa mfano, mradi wa Masakhane MT uliunguza watafiti kuunda data na msingi wa tafsiri ya mashine kwa lugha nyingi za Afrika [Orife et al., 2020]. Vilevile, MasakhaNER ilitoa data ya utambuzi wa huluki zenye majina yenye ubora wa juu kwa lugha kumi za Afrika [Adelani et al., 2021] ikiwa ni pamoja na Ewè. Kazi yetu inatokana na juhudi hizi zinazoendeshwa na jamii, na tunaendeleza roho ya Masakhane hadi Togo kwa kuzingatia lugha na kazi za ndani (MT, ASR, TTS) ambazo zina matumizi ya haraka katika ulimwengu halisi (k.m. usambazaji wa habari za afya).

Tafsiri na Usemi wa Lugha Mbalimbali wa Big Tech. NLLB (Hakuna Lugha iliyoachwa nyuma) na Meta AI ilitoa mifano ya MT kwa lugha zaidi ya 200, ikiwa ni pamoja na Ewè na Kabyè, na kufanikisha ufikiaji usiokuwa wa kawaida [Team et al., 2022]. Hii ilionyesha kwamba lugha za rasilimali za chini zinaweza kushughulikiwa ndani ya mfano mmoja mkubwa uliopewa data ya kutosha ya mafunzo na hesabu. Wakati huohuo, mradi wa MMS wa Meta (Massively Multilingual Speech) ulipanua teknolojia ya usemi (ASR, TTS, na LID) hadi lugha zaidi ya 1,000 [Pratap et al., 2023] ikiwa ni pamoja na idadi kubwa ya lugha zilizotajwa katika kazi hii. MMS ilijumuisha mifumo ya ASR/TTS kwa Ewè na Kabyè, ambayo tunatumia kama pointi za kuanzia. Kazi yetu inatofautiana kwa kuwa tunajenga usanifu mpya unaotegemea usanifu wa Transformer na kujumuisha baadhi ya tabaka mpya za upunguzaji wa neva (ili kupunguza gharama) na kurekebisha miundo hii mikubwa kwenye seti zetu za data za Kitogo zilizoratibiwa, tukizingatia vikoa maalum (kama vile mazungumzo ya kidini au ya kifedha) ambapo utendaji wa NLLB/MMS wa moja kwa moja unaweza kuwa duni. Pia tunashughulikia lugha ambazo hazijafunikwa na NLLB/MMS (mfano Adja), kwa kutumia mchanganyiko wa kuongeza data na mifano midogo ya neva.

## 3 Uundaji wa Seti ya Data: Eyaa-Tom

Ili kuwezesha mafunzo na tathmini ya mifano ya NLP kwa lugha za Kitogo, tulijenga seti ya data ya Eyaa-Tom. Eyaa-Tom ina maandishi ya sambamba (na sauti) katika lugha za mitaa 10 za Togo, na tafsiri kwa Kifaransa na Kiingereza. Lugha zinazofunikwa ni: Ewè, Kabyè, Adja, Tem (Kotokoli), Moba, Lamba (Togo), Konkomba, Mina (Gen), Bassar, Nawdm. Ingawa baadhi yao wanaonekana kuwa na uhusiano, baadhi ya lahaja zimebadilika na sasa huchukuliwa kama lugha, (k.mf. Mina ina alfabeti yake mwenyewe na sarufi licha ya uhusiano mkubwa na Ewè). Seti ya data inaonyesha utenganisho wazi kati ya lahaja na lugha kwa nia ya kuboresha ubora wa huduma na kufanikisha utafiti zaidi.

Maelezo ya jumla ya maudhui ya dataset kwa kila lugha inaweza kuonekana katika Jedwali 1.

Kama ilivyooneshwa kwenye Jedwali 1, kila lugha ina angalau sentensi 2,000 za jozi za lugha sambamba kutoka kwenye maandishi ya kidini pamoja na lugha nyingine. Hizi zilitolewa kutoka kwa tafsiri zinazopatikana kwa umma. Lugha nyingi hizi pia zilikuwa na rekodi za sauti zilizokusanywa (kupitia jukwaa la michango ya jamii kwa maneno maalum na ya huduma). Tulipanga kwa mkono sehemu ya sauti hii pamoja na maandishi ili kutumia kwa mafunzo ya ASR, tafsiri ya usemi, na TTS. Mbali na kikoa cha kidini, tulikusanya korasi sambamba katika vikoa vingine kwa kikundi kidogo cha lugha. Kwa mfano, tunafanya kazi na jamii kutafsiri sentensi za huduma za kifedha na afya. Zaidi ya hayo, tulitengeneza orodha ya majina zaidi ya 1,500 ya majina ya watu wa Togo na maeneo, katika lugha kadhaa kusaidia kazi za NER.

Seti ya data iliundwa kwa mchanganyiko wa mbinu:

Michango ya Jumuiya: Sehemu kubwa ya data ilikusanywa kupitia Jukwaa la Michango ya Jumuiya ya Umbaji—jukwaa la mtandaoni lililotengenezwa na jumuiya ya Umbaji mahsusi kwa ajili ya kukusanya seti za data kwa lugha za Afrika. Jukwaa hili liliwawezesha wafanyakazi wa kujitolea na wasemaji asilia kuchangia maandishi na sauti katika lugha zao za asili, kuhakikisha uwakilishi mpana na wa kweli wa data za lugha.

Utafiti wa Nyanjani: Sehemu nyingine kubwa ya seti ya data inakusanywa kupitia kazi ya nyanjani inayofanywa na wanaisimu wetu. Wanatembelea maeneo ya vijijini na kufanya kazi kwa karibu na jamii za mitaa, ikiwa ni pamoja na wakuu wa jadi, ili kukusanya maandishi, historia ya mdomo, mashairi, na vifaa vingine muhimu vya utamaduni katika lugha za mitaa. Njia hii inahakikisha ujumuishaji wa sifa na muktadha mbalimbali wa lugha ambazo huenda hazipatikani katika umbo la maandishi.

Ushirikiano na Sauti ya Mozilla:

Tulishirikiana na Mozilla Common Voice, tukichangia zaidi ya sampuli za sauti 2,000 zilizothibitishwa kwa angalau lugha nne katika seti yetu ya data. Ushirikiano huu ulisaidia kupanua sehemu ya data inayozungumzwa na kuiunganisha na viwango vya kimataifa vya seti za data za lugha za chanzo wazi.[Mozilla, 2025a][Mozilla, 2025d][Mozilla, 2025b][Mozilla, 2025c]

Katika mchakato huu, washirika wa jamii walihusishwa kwa ufanisi, na ridhaa ya kufahamishwa ilipatikana kabla ya kushiriki, pamoja na haki za kukuza michango. Aidha, wataalamu wa lugha walilipwa vyema kwa ujuzi wao, ili kuhakikisha kuwa data za lugha zina ubora wa hali ya juu. Ili kukuza ujumuishaji, tumeweka kipaumbele uwakilishi wa jinsia kwa kuajiri idadi kubwa ya wanawake kwa makusudi, kuimarisha ahadi yetu kwa mazoea ya usawa wa ukusanyaji wa takwimu.

Kwa ujumla, Eyaa-Tom hutoa mchanganyiko wa kipekee wa data maalum ya uwanja iliyoundwa kwa kesi za matumizi ya ulimwengu halisi nchini Togo. Ingawa ukubwa wake ni mdogo ikilinganishwa na vigezo vya rasilimali za juu, ni wa kwanza kutoa data kamili ya sambamba na inayozungumzwa katika lugha nyingi za Togo. Ubora wa data unahakikishwa kupitia mapitio ya jamii na tahajia thabiti.

p04-01.png

Jedwali 1: Takwimu za seti ya data ya Eyaa-Tom: idadi ya jozi za sentensi sambamba kwa uwanja kwa kila lugha ya Togo. "Kidini" inamaanisha hasa maandiko na maandiko ya liturujia (mara nyingi na sauti inayolingana). "Nyingine" inajumuisha maeneo ya kidunia (huduma za afya, fedha, huduma za umma) na orodha za ziada za huluki zenye jina.

Ushirikiano na Hugging Face : Sehemu ya dataset pia huhifadhiwa kwenye Hugging Face, na kuifanya iwe rahisi kwa jamii ya utafiti wa kujifunza kwa mashine na NLP.[Umbaji, 2025]

## 4 Mfano: YodiV3

Tumeunda YodiV3, usanifu wa muundo wenye nyuso nyingi unaoshughulikia kazi za maandishi na sauti kwa lugha kumi. YodiV3 ina vipengele kadhaa:

Tafsiri ya Mashine (MT). YodiV3 inajumuisha mfano wa neva wa tafsiri wa kisimbuzi-kifumbuzi ambao unaweza kutafsiri kati ya kila lugha ya Togo na Kifaransa/Kiingereza.

Utambuzi wa Usemi wa Kiotomatiki (ASR). Tunachunguza mbinu mbili: (1) modeli ya kawaida ya autoregressive ya Transformer inayozalisha tafsiri tokeni moja kwa wakati, na (2) modeli isiyo ya autoregressive (NAR) inayolenga inferensi ya haraka na isiyohitaji nguvu kubwa za kikokotoo. Sehemu ya ASR ya YodiV3 kwa sasa ina uwezo wa kutambua hotuba katika angalau lugha kuu mbili (Ewè, Kabyè) kwa usahihi wa kutosha (kama ilivyonyeshwa katika Sehemu 6), na inatoa mifano ya msingi kwa wengine ambayo inaweza kuboreshwa kwa data zaidi.

Maandishi-kwa-Hotuba (TTS). Vilevile, tulijenga mfumo wa TTS hasa kwa Ewè (kwa sababu Ewè ina data nyingi zaidi kwa mafunzo). Zaidi ya hayo, tulitengeneza mbinu ya kunakili sauti kwa Kifaransa na Kiingereza chenye lafudhi ya Kitogo: kimsingi, tulifanyia marekebisho maalum mfano wa TTS wa Kiingereza/Kifaransa kwenye seti ndogo ya rekodi kutoka kwa wazungumzaji wa Kitogo, ili Kifaransa/Kiingereza kilichosanisishwa kidumishe sifa za lafudhi. Hii ni muhimu kwa ajili ya matangazo ya huduma ya umma ambapo code-switching hutokea. Moduli ya TTS ya YodiV3 inaweza hivyo kuzungumza kwa Kiewè, Kikabyè, na Kifaransa/Kiingereza chenye lafudhi ya Kitogo. Upanuzi wa TTS kwa lugha nyingine ni kazi ya baadaye, uwezekano wa kuhitaji juhudi kubwa zaidi za kurekodi.

Dhihaka The TTS and ASR project sikuzote hutumiwa na kudumishwa kupitia kile kikundi cha Whatsapp AI sogaot na michango ya kijamii.

## 5 Lom Metriki

Ili kukadiria hali ya usaidizi wa NLP kwa kila lugha, tunapendekeza kipimo cha Lom. Metriki hii inakusanya uwepo wa rasilimali mbalimbali za msingi na teknolojia kwa lugha fulani. Tunazingatia vipengele vinane: (1) upatikanaji wa korasi kuu ya WOG (Neno la Mungu, yaani, maandiko muhimu ya kidini kama vile Biblia), (2) Kamusi/leksikoni ya kidijitali, (3) mfumo wa NMT (Tafsiri ya Mashine ya Neva), (4) mfumo wa ASR, (5) mfumo wa TTS, (6) modeli ya LID ya usemi (SLID), (7) modeli ya LID ya maandishi (TLID), na (8) mfumo wa OCR kwa maandishi yaliyochapishwa. Kwa kila lugha, tunatoa alama 1 ikiwa rasilimali inapatikana (hata katika umbo la prototaiti), au 0 ikiwa hapana. Alama ya Lom (0–8) ni jumla ya pointi. Jedwali 2 linaonyesha hali ya lugha kumi katika utafiti wetu.

Kutoka kwenye Jedwali 2, tunaweza kuona Ewè na Kabyè wana alama ya juu zaidi ya Lom (7/8), ikionyesha kuwa wana Biblia, kamusi iliyochapishwa, na tumepanga au kutumia MT, ASR, TTS, na LID, kwa ajili yake.

Alama ya Lom ni metriki ya kiwango cha ubora pekee inayofaa kwa kuelekeza ugawaji wa rasilimali: lugha zenye alama za chini sana zinahitaji uundaji wa rasilimali za msingi (ukusanyaji wa data, usanifishaji wa tahajia), wakati zile zenye alama za kiwango cha kati zinaweza kufaidika kutokana na miradi maalum (k.m., kuendeleza TTS kwa Mina, au ASR kwa Adja). Pia inatoa njia rahisi ya kuwasiliana na wadau au wafadhili juu ya jinsi lugha inavyowekwa katika suala la utayari wa kidijitali.

## 6 majaribio na matokeo ya awali

Tulifanya majaribio ili kuchanganua utendaji wa YodiV3 katika kazi za kutafsiri na za usemi, tukitumia data ya Eya-Tom. Badala ya kurekebisha mifumo kwa ukamilifu, tunalenga kuangazia matokeo muhimu yanayoonyesha ufanisi wa njia yetu.

Ubora wa Tafsiri ya Mashine. Ufanisi uliobora katika kazi kama vile NER kwa majina ya Watogo ikilinganishwa na mifano yote iliyopimwa.

Tathmini ya Usemi-kwa-Maandishi na Maandishi-kwa-Usemi.

Mifano ya autoregressive inaonyesha usahihi ulioongezeka kwa ingizo la vipashio msingi vingi zaidi, lakini kwa ujumla, mifano inayojumuisha quantization ya neural isiyo ya autoregressive inahitaji uhesabuji mdogo lakini huwa na usahihi mdogo katika majaribio ya awali.

Hatimaye, majaribio yetu yanathibitisha upya ufahamu kutoka kazi za awali: data ya vikoa vingi ni muhimu kwa utendaji. Kwa mfano, wakati wa kutathmini tafsiri ya Ewè→Kifaransa hasa kwenye sentensi zinazohusiana na afya, mfano uliofundishwa na sehemu ya afya yetu ulipata alama ya 30+ BLEU, wakati mfano uliofundishwa tu kwenye maandishi ya kidini ulianguka chini ya alama ya 15 BLEU kwenye mtihani huo huo wa afya, kuonyesha umuhimu wa data katika uwanja. Hii inalingana na uchunguzi wa Team et al. [2022] kwamba mifano ya MT ya rasilimali ndogo inafaidika sana na data yoyote maalum ya eneo inayopatikana. Vilevile, matumizi yetu ya mifano iliyotayarishwa mapema inafanana na mafanikio ya Pratap et al. [2023] ya kuonyesha kuwa mafunzo mapema ya lugha nyingi kwa wingi yanaweza kuanzisha teknolojia ya sauti kwa lugha ambazo hazina data ya kutosha.

## 7 Hitimisho na Kazi za Baadaye

Tuliwasilisha YodiV3 na seti ya data ya Eyaa-Tom kama hatua kuelekea NLP jumuishi kwa lugha za Togo. Majaribio yetu yanaonyesha kwamba kuchanganya data iliyochaguliwa kwa makini na mifano mikubwa iliyoandaliwa mapema inaweza kuzalisha tafsiri inayofanya kazi na mifumo ya usemi hata kwa lugha zenye rasilimali chache sana. Tulianzisha pia kipimo cha Lom, ambacho kilifunua jinsi rasilimali zinavyosambazwa kwa namna isiyo na ulinganifu katika lugha mbalimbali, kikitoa ramani ya njia kwa ajili ya maendeleo ya rasilimali za baadaye.

Wakati ujao, tunapanga kuunganisha habari na mifano mingine iliyopo ili kuboresha na kupanua gazeti la YodiV3. Hii inajumuisha kujumuisha matoleo mapya kutoka kwa miradi kama Masakhane (mfano, seti yoyote ya data ya NLP ya Togo) au sasisho kutoka kwa timu za NLLB / MMS. Tunalenga kupanua korasi ya Eyaa-Tom kwa lugha zaidi za Togo (kama vile Akebu, Ikposso, na nyinginezo) ili hatimaye kufikia makundi yote makuu ya lugha nchini humo.

Zaidi ya hayo, tutachunguza mbinu za ujifunzaji nusu-simamiwa na ujifunzaji amilifu ili kutumia vizuri data chache, na kuendelea kuboresha kipimo cha Lom (labda kwa kuzipa uzito makundi kulingana na umuhimu au ugumu).

Mfano wa AR unategemea muundo wa Transformers unaofanana na mBART. Mfano wa NAR hutumia muundo wa lugha wenye vinyago vya masharti (k.m., Levenshtein Transformer) ambao tunauzoeza kuanzia mwanzo kwenye data zetu. Mifano yote miwili imefundishwa kwenye maandishi ya Eyaa-Tom sambamba. Tuligundua kuwa uboreshaji modeli wa NLLB uliofunzwa awali husaidia sana utulivu wa mafunzo kwa lugha zenye rasilimali chache na kutoa ubora wa tafsiri bora.

Hizi zingetuwezesha kuchapisha kazi yetu ya mwisho na kulinganisha na mifumo na kazi zilizopo.

Mwelekeo muhimu mwingine wa siku zijazo ni utekelezaji: tunalenga kutoa API ili kufanya kazi na mashirika ya ndani kwa ajili ya kutumia uwezo wa tafsiri na TTS wa YodiV3 katika mazingira ya ulimwengu halisi (k.mf., vituo vya afya vijijini au redio ya jamii). Utekelezaji huo utatoa maoni ya kuelekeza utafiti zaidi (kwa mfano, kutambua makosa gani ni muhimu zaidi kurekebisha). Tunatarajia pia kupanua tathmini yetu ili kujumuisha tathmini ya kibinadamu na wazungumzaji asilia kwa ajili ya ubora wa tafsiri na ukubalifu wa mtumiaji wa TTS na ASR. Kazi ya baadaye pia ingejumuisha ulinganisho wa kisayansi kati ya lugha zinazohusiana katika Togo na kufanana kati yao. Kwa kuendelea kuboresha data, mifano, na vipimo vya tathmini, tunatarajia kuimarisha matokeo ya Lom kwa lugha zote za Togo, kuhakikisha hakuna anayeachwa nyuma katika mapinduzi ya NLP.

p06-01.png

Jedwali la 2: Tathmini ya kipimo cha Lom kwa lugha za Kitogo kufikia 2024. "Y" inaonyesha rasilimali/teknolojia inapatikana (angalau katika mfumo wa majaribio), "N" inaonyesha bado haipatikani. WOG = uwepo wa korasi muhimu ya maandishi ya kidini; Dict. = kamusi ya kidijitali au orodha ya maneno; NMT = tafsiri ya mashine; ASR = utambuzi wa usemi; TTS = usanisi wa usemi; SLID = utambuzi wa lugha ya usemi; TLID = utambuzi wa lugha ya maandishi; OCR = utambuzi wa herufi za macho. Alama ya mwisho ya Lom ni kati ya 1.

p06-02.png

Jedwali 3: Utendaji wa miundo mingi katika kazi na lugha kwenye seti ya data ya Eyaa-Tom. Jedwali hili ni historia ya Yodi na utendaji wake. Kwa kila kazi, linajumuisha usahihi. Tafsiri inapimwa kutoka na kwenda Kifaransa. Pia linajumuisha maboresho yaliyofanywa tangu uchapishaji wa mwisho. SNER inasimamia Utambuzi wa Jina la Taarifa ya Kuzungumzwa. YodiV1,zindi ni toleo la mwisho la V1, ambalo halikufunzwa kwenye Eyaa-Tom, hata hivyo, lililotengenezwa kutokana na shindano kwenye zindi na linatoa utendaji bora.

## Maelezo

1 Eyaa-tom inamaanisha "People words'" katika Kabyè.

## Marejeo

Ife Adebara, AbdelRahim Elmadany, Muhammad Abdul-Mageed, and Alcides Alcoba Inciarte. 2022. Afrolid: A neural language identification tool for african languages. In Proceedings of LREC 2022, pages 2540–2547, Marseille, France.

Ife Adebara, AbdelRahim Elmadany, Muhammad Abdul-Mageed, and Alcides Alcoba Inciarte. 2023. Serengeti: Massively multilingual language models for africa. arXiv preprint.

D. I. Adelani, J. Abbott, G. Neubig, D. D'souza, J. Kreutzer, C. Lignos, C. Palen-Michel, H. Buzaaba, S. Rijhwani, S. Ruder, S. Mayhew, I. A. Azime, S. H. Muhammad, C. C. Emezue, J. Nakatumba-Nabende, P. Ogayo, A. Diallo, A. Akinfaderin, T. Marengereke, and 2 others. 2021. Masakhaner: Named entity recognition for african languages. Transactions of the Association for Computational Linguistics, 9:1116–1131.

R. Ardila, M. Branson, and K. Davis et al. 2020. Common voice: A massively-multilingual speech corpus. In Proceedings of LREC 2020.

A. Baevski, Y. Zhou, A. Mohamed, and M. Auli. 2020. wav2vec 2.0: A framework for self-supervised learning of speech representations. In NeurIPS 2020.

J. Kim, S. Kim, J. Kong, and S. Yoon. 2020. Glow-tts: A generative flow for text-to-speech via monotonic alignment search. In NeurIPS 2020.

Mozilla. 2025a. Common voice dataset for ajg.

Mozilla. 2025b. Common voice dataset for gej.

Mozilla. 2025c. Common voice dataset for kdh.

Mozilla. 2025d. Common voice dataset for nmz.

Wilhelmina Nekoto, Vukosi Marivate, Tshinondiwa Matsila, Timi Fasubaa, Taiwo Fagbohungbe, Solomon Oluwole Akinola, Shamsuddeen Muhammad, Salomon Kabongo Kabenamualu, Salomey Osei, Freshia Sackey, Rubungo Andre Niyongabo, Ricky Macharm, Perez Ogayo, Orevaoghene Ahia, Musie Meressa Berhe, Mofetoluwa Adeyemi, Masabata Mokgesi-Selinga, Lawrence Okegbemi, Laura Martinus, and 28 others. 2020. Participatory research for low-resourced machine translation: A case study in African languages. In Findings of the Association for Computational Linguistics: EMNLP 2020, pages 2144–2160, Online. Association for Computational Linguistics.

I. Orife, D. I. Adelani, J. O. Alabi, K. Amponsah-Kaakyire, I. A. Azime, T. S. Bateesa, H. Buzaaba, C. Chukwuneke, A. Diallo, B. F. P. Dossou, R. Eiselen, C. C. Emezue, A. Faye, D. Gebreyohannes, T. R. Gwadabe, M. A. Hedderich, . O. Ishola, M. Katusiime, D. Klakow, and 13 others. 2020. Masakhane – machine translation for africa. arXiv preprint.

V. Pratap, E. Adjaye, T. D. Nguyen, A. Babu, T. Likhomanenko, P. Andrews, C. Fuegen, and R. Collobert. 2023. Mms: Scaling speech technology to 1,000+ languages. In Proceedings of EMNLP 2023.

J. Shen, R. Pang, and R. Weiss et al. 2018. Natural tts synthesis by conditioning wavenet on mel spectrogram predictions. In Proceedings of ICASSP 2018.

NLLB Team, Marta R. Costa-jussà, James Cross, Onur Çelebi, Maha Elbayad, Kenneth Heafield, Kevin Heffernan, Elahe Kalbassi, Janice Lam, Daniel Licht, Jean Maillard, Anna Sun, Skyler Wang, Guillaume Wenzek, Al Youngblood, Bapi Akula, Loic Barrault, Gabriel Mejia Gonzalez, Prangthip Hansanti, and 20 others. 2022. No language left behind: Scaling human-centered machine translation. Preprint, arXiv:2207.04672.

A. L. Tonja, T. D. Belay, and I. A. Azime et al. 2023. Natural language processing in ethiopian languages: Current state, challenges, and opportunities. In Proceedings of RAIL 2023.

Umbaji. 2025. Eyaa-tom dataset.
