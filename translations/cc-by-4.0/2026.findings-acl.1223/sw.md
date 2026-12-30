> Machine translation (sw) of "Kumatigi: Quality-Driven Data Augmentation for Low-Resource Machine Translation" by Cheick Tidiani Cissé, https://aclanthology.org/2026.findings-acl.1223/, licensed Creative Commons Attribution 4.0 International (https://creativecommons.org/licenses/by/4.0/). Translation by Ernst van Gassen (Arktos AI Lab), made with open models (fix-deepseek-v4-pro, glossary, madlad-7b, qwen3.6-27b, rescue-deepseek-v4-pro); checked against the original by automated review, and sentences with errors were replaced by another open-model translation; not reviewed by a human; changes were made.

## Kumatigi: Ujalizaji Data Unaoongozwa na Ubora kwa Tafsiri ya Mashine ya Lugha zenye Rasilimali Chache

Cheick Tidiani Cissé

**Taasisi**  
Cheick Tidiani Cissé  
Orange Research  
  
*

## Muhtasari

Tafsiri ya mashine ya neva kwa lugha zenye rasilimali chache sana inakabiliwa na changamoto zinazojumuika: data sambamba adimu, kutofautiana kwa tahajia, na ukosefu wa metadata ya ubora kwa mafunzo yenye kanuni. Tunawasilisha Kumatigi, korasi ya Kifaransa-Kibambara iliyofafanuliwa ubora inayochanganya uratibu wa kimfumo na mikakati ya ujalizaji data iliyoundwa mahsusi kwa Kibambara. Tunatoa jozi 67k zilizopewa alama za ubora zinazowezesha uchujaji wa data unaolengwa na kushughulikia masuala yanayoenea ya usawazishaji wa tahajia katika rasilimali zilizopo. Mfumo wetu wa uzalishaji wa dataseti mbili unatumia kimkakati tafsiri ya kwenda na kurudi, ukizalisha jozi sintetiki kwa ajili ya uimarishaji wa ufasaha pamoja na jozi zilizotafsiriwa kinyumenyume zinazohifadhi msamiati halisi kwa upanuzi wa ufunikaji. Tunaanzisha zaidi mbinu za ujalizaji zinazoongozwa na isimu zinazoshughulikia utofauti wa tahajia wa Kibambara, kuboresha uthabiti wa modeli kwa maandishi ya ulimwengu halisi. Majaribio ya uboreshaji unaotegemea LoRA yanaonyesha maboresho thabiti katika vipimo otomatiki, huku mfumo wetu kamili ukifikia hadi +3–4 BLEU juu ya baseline imara. Mikakati ya uzalishaji data na ujalizaji inachangia +1-2 BLEU zaidi ya data sambamba ya ubora wa juu pekee. Tathmini ya kibinadamu na wazungumzaji asilia inathibitisha kuwa maboresho haya ya kiotomatiki yanawiana na mafanikio makubwa katika utoshelevu na ufasaha wa tafsiri, huku modeli yetu bora ikikaribia ubora wa tafsiri rejea ya binadamu. Mbinu yetu inatoa mfumo unaoweza kuzalishwa tena unaotumika kwa lugha nyingine zenye rasilimali chache zinazokabiliwa na changamoto sawa za data.

## 1 Utangulizi

Lugha zenye rasilimali chache mno huleta changamoto za kipekee kwa tafsiri ya mashine ya neva (NMT): korasi sambamba chache, maandishi ya lugha moja adimu, kutofautiana kwa tahajia, na leseni zenye vikwazo. Changamoto hizi ni kali hasa kwa lugha za Afrika, ambapo uhaba wa data unahusiana na uwekaji kidijitali mdogo, ubora wa ufafanuzi unaobadilika, na juhudi zisizo thabiti za usanifishaji. Kibambara, lugha ya Kimande yenye mofolojia tajiri inayozungumzwa na watu milioni 30-40 kote Mali na maeneo jirani, inadhihirisha vikwazo hivi. Licha ya mipango kutoka Masakhane (Orife et al., 2020) na taasisi kama AMALAN na INALCO, data sambamba bado ni chache sana. Kibambara pia kinakabiliwa na hati nyingi (Kilatini, Kiadjami, N'ko), herufi maalum (k.m. ɛ, ɔ, ɲ) ambazo mara nyingi hubadilishwa na makadirio ya ASCII, na leseni za maudhui zenye vikwazo (Costa-Jussà et al., 2022) zinazozuia usambazaji wa rasilimali.

Kazi ya hivi karibuni ya (Tapo et al., 2025) ilichangia korasi ya kwanza kubwa sambamba (jozi 47k za Kifaransa-Kibambara), lakini mapungufu muhimu yanasalia: rasilimali zilizopo hazina metadata ya ubora na hivyo kuwalazimisha watendaji kuchukulia sampuli zote kwa usawa, unyonyaji wa kimfumo wa data nyingi ya lugha moja kupitia uongezaji wa kimsingi bado haujachunguzwa vya kutosha, na tathmini kwa ujumla inalenga seti moja ya data ya ndani ya kikoa.

Tunashughulikia changamoto hizi kupitia Kumatigi, mbinu ya kimfumo ya uundaji wa korasi katika mazingira yenye uhaba mkubwa wa rasilimali. Kazi yetu inajibu maswali yafuatayo ya utafiti:

RQ1 Tunawezaje kuunda korasi zenye ufafanuzi wa ubora zinazowezesha uteuzi wa data kwa kanuni na ufafanuzi uliopewa kipaumbele?

RQ2 Ni mikakati gani ya uongezaji inayoweza kutumika ili kutumia kwa ufanisi data nyingi ya lugha moja kwa NMT ya rasilimali chache?

RQ3 Tunahakikishaje uthabiti dhidi ya tofauti za tahajia na kelele za ulimwengu halisi?

RQ4 Je, uboreshaji wa ubora kutokana na uongezaji wa data unajidhihirisha kwa uthabiti katika tathmini za kiotomatiki na tathmini ya kibinadamu?

Michango ya makala hii inajumuisha: korasi mpya ya Kifaransa-Kibambara yenye ufafanuzi wa ubora (67k), mfumo wa uzalishaji na uteuzi wa seti mbili za data unaoongozwa na ubora, uongezaji unaozingatia tahajia na unaotokana na isimu ulioundwa mahsusi kwa changamoto za mofolojia na tahajia za Kibambara, matokeo mapya ya kijarabati kuhusu tafsiri-nyuma isiyo na tagi au yenye tagi kwa kuchagua (mseto) na tathmini ya kina kupitia vipimo vya kiotomatiki na tathmini ya kibinadamu.

## 2 Kazi Zinazohusiana

## 2.1 NLP ya Lugha za Kiafrika na Rasilimali za Kibambara

NLP ya lugha za Kiafrika imepata msukumo mkubwa kupitia mipango kama vile MasakhaNER (Adelani et al., 2021), AfriMTE (Wang et al., 2024), na AfroMT (Reid et al., 2021), lakini modeli za lugha nyingi (Costa-Jussà et al., 2022) zinaendelea kufanya vibaya katika lugha ya Bambara kutokana na data zoezi chache. Hivi karibuni, Tapo et al. (2025) wamechangia korasi sambamba ya kwanza kubwa yenye jozi 47k za Kifaransa-Bambara (36k katika mafunzo), wakati Korasi ya Marejeleo ya Bambara (Vydrin et al., 2011) inatoa maandishi mengi ya lugha moja katika nyanja nyingi. Licha ya maendeleo, changamoto zinaendelea: kutofautiana kwa tahajia, ufunikaji mdogo wa nyanja, na mifumo ya ufafanuzi isiyo endelevu (Nekoto et al., 2020). Kwa umuhimu, seti za data zilizopo hazina metadata ya ubora, na hivyo kuwalazimisha watendaji kuchukulia sampuli zote kwa usawa au kutumia uchujaji hafifu. Aidha, ujalizaji data wa kimfumo na utumiaji wa data ya lugha moja kupitia tafsiri-nyuma bado haujachunguzwa kwa Kibambara (Sennrich et al., 2016), licha ya ufanisi wake uliothibitishwa wakati data sambamba ni haba.

## 2.2 Kuongeza data kwa NMT zenye rasilimali chache

Mbinu za uchimbaji wa maandishi-mbili (Schwenk, 2018; Schwenk et al., 2021) zimewezesha ujenzi wa korasi sambamba kwa kiwango kikubwa, lakini bado ni changamoto kuzitumia kwa ufanisi kwa lugha zenye rasilimali chache mno kama vile Kibambara. Kwa upande wetu, Kibambara kina uwepo finyu sana mtandaoni na mchanganyiko wa mara kwa mara wa msimbo na Kifaransa, jambo ambalo linapunguza ufanisi wa uchimbaji unaotegemea mtandao. Hata hivyo, mbinu za uchimbaji zinazotegemea mbegu zilizojikita kwenye LASER (Language-Agnostic SEntence Representations) bado zinaweza kuwa muhimu, kwa mfano, kuchuja jozi zilizotafsiriwa kinyume au kupatanisha korasi zilizopo. Tafsiri-nyuma (BT) (Sennrich et al., 2016) huzalisha jozi bandia sambamba kwa kutafsiri maandishi lengwa ya lugha moja kurudi kwenye lugha chanzo, ikitengeneza jozi zenye maandishi lengwa halisi na vyanzo vilivyozalishwa na modeli. Ingawa inafanya kazi hadi uwiano wa 1:1 wa data bandia na halisi (Poncelas et al., 2018), BT inategemea sana ubora wa modeli ya kurudi nyuma—data isiyo ya kikoa inaweza kusababisha halusinesheni (Wang and Sennrich, 2020), na kusababisha maandishi chanzo yenye kelele. Maboresho ya BT yanajumuisha mikakati ya sampuli au kelele (Edunov et al., 2018), uchujaji wa ubora, na tafsiri-nyuma iliyotambulishwa (Caswell et al., 2019) ambayo ilionyesha maboresho. Mbinu nyingine za uongezaji data zinajumuisha ubadilishaji wa msamiati (Fadaee et al., 2017) na uzalishaji wa data kwa kutumia modeli za Lugha Zalishi (Oh et al., 2023) kwa kufafanua kwa mfano. Hata hivyo, mengi ya maongezaji haya hayazingatii lugha maalum na yanapuuza sifa za kimofolojia. Kwa lugha zenye mofolojia tajiri kama Kibambara, maongezaji mahususi ya lugha (uondoshaji irabu, visawe n.k.) yanaweza kutoa uwezo ambao haujatumika kama inavyowasilishwa katika utafiti huu.

## 2.3 Tathmini na Uteuzi wa Ubora wa Data

Ubora wa data ni muhimu hasa katika mazingira yenye rasilimali chache ambapo kila sampuli ya mafunzo huathiri tabia ya modeli kwa kiwango kikubwa. Mbinu za ukadiriaji ubora (QE) (Zerva et al., 2022) hutabiri ubora wa tafsiri bila tafsiri rejea, hivyo kuwezesha uchujaji wa data sambamba yenye kelele (Koehn et al., 2018), huku uchujaji unaotegemea entropia mtambuka ukitoa alama za BLEU zilizoboreshwa kwa kiasi kikubwa (Junczys-Dowmunt, 2018). Vipimo vya hivi karibuni vya QE vya neva huboresha modeli zilizofunzwa awali za kati ya lugha ili kutabiri alama za ubora. COMET (Rei et al., 2020) ilianzisha dhana hii, huku AfriCOMET (Wang et al., 2024) ikipanua ufunikaji hadi lugha 21 za Afrika lakini ikiacha wazi Bambara. Uwekaji alama mbadala unaotegemea kutokuwa na uhakika (Wang et al., 2019) huwezesha mafunzo yanayozingatia ubora na mikakati ya ujifunzaji amilifu (Settles, 2009). Ingawa maendeleo haya yanatoa mifumo muhimu, mbinu za kivitendo za kuunda korasi zilizo na ufafanuzi wa ubora bado ni chache kwa lugha zenye rasilimali chache sana. Tunashughulikia mapengo haya kupitia Kumatigi na mchakato wake wa uratibu wa data, ulioelezwa hapa chini.

## 3 Seti ya Data ya Kumatigi

Sehemu hii inawasilisha Kumatigi, korasi yetu ya Kifaransa-Kibambara iliyofafanuliwa ubora, ikielezea vyanzo vya data, masuala ya leseni, na mbinu za uundaji. Tunatofautisha kati ya data inayoweza kutolewa kwa umma na data ya mafunzo pekee ili kuhakikisha utiifu wa mahitaji ya leseni huku tukiongeza matumizi ya utafiti.

## 3.1 Mkakati wa Ukusanyaji wa Data na Leseni

Uundaji wa korasi yetu ulifuata mkabala wa ngazi mbili kulingana na vikwazo vya leseni:

Ngazi ya 1: Data Inayoweza Kutolewa kwa Umma inajumuisha nyenzo zenye leseni ruhusu zinazoruhusu usambazaji upya. Ngazi hii inaunda msingi wa toleo letu la umma.

Ngazi ya 2: Data ya Mafunzo Pekee inajumuisha nyenzo chini ya leseni zenye vikwazo. Hizi hutumika kwa mafunzo ya modeli na urekebishaji wa jozi ya lugha pekee lakini hazisambazwi upya.

## 3.1.1 Msingi: Korasi ya Bayelemabaga

Kazi yetu inajenga juu ya Bayelemabaga (Tapo et al., 2025), korasi kubwa zaidi ya awali ya Kifaransa-Kibambara yenye jozi za sentensi 47k (train, dev, test). Ijapokuwa Bayelemabaga iliwakilisha hatua muhimu, uchambuzi wetu ulifunua vikwazo muhimu: (1) makosa ya mara kwa mara ya tahajia katika uwakilishi wa herufi maalum (ɛ→e, ɔ→o, ɲ→ny,), na (2) kutokuwepo kwa metadata ya ubora inayofanya iwe vigumu kutofautisha jozi za ubora wa juu kutoka kwa mifano yenye kelele, huku upangaji mbaya ukitarajiwa kutokana na uchimbaji wa kiotomatiki.

## 3.1.2 Usahihishaji na Usanifishaji wa Korasi

Kibambara hutumia herufi maalum muhimu kwa utofautishaji wa msamiati—k.m., fɛɛrɛ (mkakati) dhidi ya feere (kuuza); nɔgɔ (uchafu) dhidi ya nogo (utumbo). Tulitumia usahihishaji wa kimfumo kwa kutumia: (1) kanuni za kiotomatiki zenye msingi wa muundo kwa kesi za uhakika wa juu, na (2) uthibitishaji wa mikono kwa miktadha isiyoeleweka ambapo uamuzi wa mzungumzaji asilia ulihitajika. Aidha, tuliboresha kwa mikono takriban jozi 1k zenye masuala ya semantiki.

Kwa seti ya majaribio, tuliongeza tafsiri mbadala 245 za Kibambara ambapo viwiano vingi halali vipo, na kuunda seti ya majaribio ya Kumatigi—toleo lililoboreshwa la seti ya majaribio ya awali ya Bayelemabaga lenye ufunikaji ulioboreshwa wa tofauti za tafsiri. Korasi ya Bayelemabaga iliyosahihishwa ni sehemu ya seti ya data ya Kumatigi na itatolewa chini ya CC BY-SA, kwa kupatana na leseni ya awali ya korasi.

## 3.1.3 Vyanzo vya Data Vinavyoweza Kutolewa kwa Umma

Tafsiri za Project Gutenberg: Tulitumia maandishi ya kifasihi ya Kifaransa kutoka Project Gutenberg, ambayo yako katika uwanja wa umma na hayana vikwazo vya hakimiliki. Kwa kutumia modeli ya NLLB-200-600M iliyobadilishwa kwa kikoa, tulitafsiri takriban sentensi 280k za Kifaransa kwenda Kibambara, na kutengeneza data ya sintetiki kwa kiasi, kila moja ikipokea alama ya ubora kama ilivyoelezwa katika Sehemu ya 3.2.4. Kikundi kidogo cha jozi 8k kilipitia tathmini ya ubora ya mikono na wazungumzaji asilia. Hii inaunda sehemu kuu ya toleo letu la umma, ikiwapa watafiti data sambamba ya ubora wa juu, inayoweza kusambazwa kisheria inayojumuisha vikoa vya kifasihi na simulizi.

Maudhui ya Jamii ya Kisasa: Tulikusanya takriban jozi 1,250 kutoka kwa uchunguzi wa kila siku wa Kibambara kilichoandikwa na kuzungumzwa, tukizingatia misemo muhimu ya kitamaduni, msamiati wa kisasa, na visa vya tafsiri vyenye changamoto. Msisitizo uliwekwa kwenye sentensi zenye marejeleo ya kitamaduni au istilahi mpya zinazokosekana katika korasi zilizopo. Zaidi ya hayo, tulizalisha jozi 1,640 kwa kutoa viingizo kutoka kamusi ya Kifaransa-Kibambara na kuunda sentensi za mfano zinazofaa kimuktadha, kuhakikisha ufunikaji wa msamiati wa msingi wenye mifumo asilia ya matumizi.

Nyaraka za Kihistoria: Tumebadilisha kuwa digitali maandishi, magazeti, na nyenzo za elimu za Kibambara kutoka Korasi ya Marejeleo ya Kibambara kwa kutumia modeli ya OCR iliyobuniwa kulingana na Mistral. Uchimbaji ghafi ulitoa zaidi ya sentensi 110k za lugha moja huku 105k zikihifadhiwa baada ya kuchuja (nakala rudufu, sentensi fupi, n.k.). Maandiko haya (1970–2020) yana msamiati mahususi wa kitamaduni, misemo ya nahau, na methali zinazowakilisha mifumo halisi ya kiisimu inayozidi kuwa adimu katika matumizi ya kisasa, na kuyafanya kuwa ya thamani lakini yenye changamoto kutafsiri hata kwa wazungumzaji asilia. Matokeo ya OCR yalionyesha makosa ya kimfumo ya utambuzi wa herufi, hasa kwa herufi maalum (k.m. ɛ→c, ɔ→o n.k.). Tulitofautisha kati ya makosa ya wazi na yale yasiyo wazi wakati wa uchakataji baada ya mchakato. Makosa ya wazi yanahusiana na makosa ya kimfumo, yanayotabirika ya OCR au makadirio ya ASCII yanayosababishwa na vikwazo vya kibodi, ambayo hufuata mifumo thabiti na kwa hiyo yanaweza kusahihishwa kwa jumla katika visa vya uhakika wa juu. Makosa yasiyo wazi ni utata unaotegemea muktadha, ambapo umbo linaweza kuakisi aidha kibadala halali cha tahajia au kosa la OCR. Visa hivi vilihitaji uthibitishaji wa mikono na wazungumzaji asilia ili kuamua kama tofauti hiyo inapaswa kuhifadhiwa kama umbo la lahaja/ya tahajia au kusahihishwa. Kwa ujumla, maandishi yaliyotolewa yalipitia usindikaji wa baadae wa mikono wa kina na uliochukua muda mrefu, ukipunguza kwa kiasi kikubwa makosa ya OCR.

## 3.1.4 Vyanzo vya Data vya Mafunzo Pekee

Maudhui Yaliyochimbwa Mtandaoni: Tulikusanya takriban sentensi 12k za lugha moja za Kibambara kutoka tovuti za lugha ya Kibambara, machapisho ya serikali (Mali), na vyanzo vya habari. Kutokana na vikwazo vya hakimiliki au ukosefu wa idhini ya wazi ya kusambaza tena, sentensi hizi zinatumika tu kwa mafunzo ya modeli na urekebishaji wa jozi ya lugha. Tunatoa URL za chanzo na mihuri ya wakati wa ukusanyaji kama metadata ili kuwawezesha wengine kujadili ufikiaji au kuunda upya seti za data zinazofanana kwa kujitegemea.

Ujumuishaji wa Seti ya Data ya NLLB: Tulijumuisha jozi za Kifaransa-Kibambara kutoka seti ya data ya NLLB (Costa-Jussà et al., 2022), ambayo inaruhusu matumizi kwa utafiti na mafunzo lakini si usambazaji tena. Korasi ilionyesha kelele kubwa ikiwemo tahajia isiyo thabiti, makosa ya upatanishaji, na vizalia vya uchimbaji, ikihitaji mapitio ya kimfumo ya mikono. Takriban sentensi 4k zimefafanuliwa na binadamu kwa alama za ubora. Hizi zinatumika kwa ajili ya mafunzo ya modeli zetu pekee; watafiti wanapaswa kupata data ya NLLB moja kwa moja kutoka kwa toleo rasmi la Meta AI.

Kupitia juhudi hizi, na zaidi ya msingi uliorekebishwa na kusahihishwa wa Bayelemabaga, tuliongeza takriban jozi 21k mpya za sentensi zilizofafanuliwa/kukaguliwa kabisa na binadamu na zaidi ya jozi 360k za sintetiki/zilizotafsiriwa kinyume.

## 3.2 Ujalizaji Data wa Kimkakati kupitia Uchimbaji wa Maarifa

Ukusanyaji wetu wa data ulitoa takriban jozi 67k za ubora wa juu sambamba pamoja na zaidi ya sentensi 360k za lugha moja. Ukosefu huu wa usawa, data nyingi ya lugha moja lakini usimamizi finyu sambamba, ni sifa ya mazingira ya rasilimali chache na unaleta changamoto na pia fursa ya upanuzi wa korasi kwa kanuni.

## 3.2.1 Motisha na Mfumo

Mfumo wetu unatumia uhakika wa modeli, kushindwa kama ishara zenye taarifa ili kutambua mapengo ya maarifa na kuboresha juhudi za ufafanuzi. Tunatumia ishara hizi kwa utaratibu kupitia hatua tatu: (1) urekebishaji wa jozi ya lugha ili kuunda modeli msingi yenye maarifa, (2) uzalishaji wa dataseti mbili kupitia tafsiri ya mzunguko, na (3) uchujaji na uwekaji vipaumbele kwa kuzingatia ubora kwa ajili ya ufafanuzi wa kibinadamu uliolengwa.

## 3.2.2 Hatua ya 1: Urekebishaji wa Jozi ya Lugha

Tunaboresha NLLB-200-600M (Costa-Jussà et al., 2022) kwenye jozi zetu 57k za mafunzo zenye ubora wa juu, na kuunda modeli iliyorekebishwa kwa jozi ya lugha ambayo husimba mifumo ya msamiati, kisintaksia, na kitamaduni mahususi kwa tafsiri ya Kifaransa-Kibambara. Modeli hii iliyorekebishwa hutumikia malengo mawili: mtafsiri kwa ujalizaji data na kichimbua maarifa kinachofichua mapengo ya msamiati kupitia tabia yake ya tafsiri.

## 3.2.3 Hatua ya 2: Uzalishaji wa Dataseti Mbili

Kwa kutumia maandishi ya lugha moja ya Kibambara BM<sub>orig</sub>, tunafanya tafsiri ya mzunguko (RTT): tafsiri ya mbele inazalisha Kifaransa (BM<sub>orig</sub> → FR<sub>trans</sub>), ikifuatiwa na tafsiri ya kurudi kwa Kibambara (FR<sub>trans</sub> → BM<sub>back</sub>). Mchakato huu unazalisha aina mbili tofauti za jozi za mafunzo:

Jozi sintetiki (FR<sub>trans</sub>, BM<sub>back</sub>): Pande zote mbili zimezalishwa na modeli, zikiwakilisha mifumo ya tafsiri iliyojifunza ya modeli na uthabiti wa ndani. Jozi hizi huimarisha maarifa yaliyopo na kutoa mifano fasaha na thabiti ndani ya usambazaji uliojifunza wa modeli. Katika hali nyingi, zinawakilisha fasili za maudhui asili, zikichangia ufasaha wa upande wa lengwa na uthabiti kwa tofauti ya msamiati. Aidha, jozi sintetiki hutumika kama utaratibu wa udhibiti wakati wa uboreshaji kwenye data ya nusu-simamiwa, zikisaidia kupunguza usahaulifu wa janga wa maarifa ya awali ya modeli.

Jozi zilizotafsiriwa kwa kurudi nyuma (FR<sub>trans</sub>, BM<sub>orig</sub>): Lengwa huhifadhi maandishi halisi ya lugha moja huku chanzo kikizalishwa na modeli. Jozi hizi ni za thamani hasa kwa sababu zinafichua msamiati, misemo, na mifumo ambayo inaweza kukosekana katika usambazaji uliojifunza wa modeli. Kwa umuhimu, wakati FR<sub>trans</sub> haijapangiliwa kisemantiki na BM<sub>orig</sub>, tofauti kati ya BM<sub>back</sub> na BM<sub>orig</sub> inaashiria mahali ambapo maarifa ya modeli hayajakamilika, ambapo usimamizi unahitajika zaidi.

Kwa sentensi za Kifaransa za lugha moja, tunatumia tafsiri ya mbele FR<sub>orig</sub> → BM<sub>trans</sub>, tukitengeneza jozi zenye alama za uaminifu kama ilivyoelezwa katika Sehemu ya 3.2.4. Ushughulikiaji huu usio na ulinganifu unaakisi lengo letu kuu la kupanua ufunikaji wa msamiati wa Kibambara na kuboresha tafsiri ya Kifaransa kwenda Kibambara. Maelezo zaidi katika kiambatisho A.

## 3.2.4 Hatua ya 3: Ukadiriaji wa Ubora na Uwekaji Kipaumbele

Tunagawa alama kwa jozi sintetiki na zilizotafsiriwa kwa kurudi nyuma kwa kukadiria alama za uaminifu kulingana na aina ya jozi na maarifa ya ndani ya modeli.

Jozi sintetiki hupokea alama kulingana na sampuli ya Monte Carlo dropout (Wang et al., 2019): tunazalisha tafsiri K huku dropout ikiwa imewezeshwa na kukokotoa vipimo vya kutokuwa na uhakika ikijumuisha wastani wa uaminifu (matarajio), tofauti, mgawo wa tofauti, na uenezi wa min-max kwa kutumia uwezekano wa kipashio msingi. Vipimo hivi vinaunganishwa kuwa alama ya uaminifu kama ifuatavyo:

p05-01.png

ambapo S = 1/(1 + CoV) na C = 1 - uenezi.

Jozi zilizotafsiriwa kwa kurudi nyuma zinaunganisha alama za uaminifu (BM<sub>orig</sub> → FR<sub>trans</sub>) na ufanano wa safari ya kurudi ukilinganisha BM<sub>orig</sub> na BM<sub>back</sub> kupitia ufanano wa herufi (difflib python library). Alama ya mwisho inachanganya ishara zote mbili:

p05-02.png

α imewekwa kwa njia ya kimajaribio kuwa 0.6 ili kusawazisha alama.

Alama zote za kiotomatiki hupangwa hadi [0.25, 0.68] ili kuzitofautisha na data zilizopitiwa na binadamu (≥ 0.7). Upangaji huu wa alama za ubora una faida tatu: (1) uchujaji wa ubora ili kubakiza tu jozi zilizo juu ya kiwango cha chini kwa ajili ya mafunzo, (2) sampuli za kutokuwa na uhakika ili kutanguliza jozi zenye alama za chini kwa ajili ya marekebisho ya binadamu ambapo thamani ya kujifunza ni kubwa zaidi, na (3) uboreshaji endelevu kadri rasilimali za ufafanuzi zinavyoruhusu.

## 3.3 Ujalizaji Data Kiisimu

Ili kuboresha uthabiti dhidi ya kelele za ulimwengu halisi, makosa ya uchapaji, vizalia vya OCR, tofauti za tahajia, tunatumia ujalizaji data kwa uwezekano p<sub>i</sub> wakati wa mafunzo. Ujalizaji wote unalenga maandishi ya chanzo pekee, huku ukihifadhi lengo safi.

## Ujalizaji Maalum wa Kibambara

Matukio matatu ya kawaida katika maandishi asilia ya Kibambara yanaigwa: (1) elisioni (ka a → k'a, ye a → y'a), (2) ubadilishaji wa herufi maalum (ɛ → {e, è, ë}, ɔ → {o, ò, ô}, ɲ → {ny, ni}, ŋ → {ng, n}), unaoakisi vikwazo vya kibodi na makosa ya usimbaji na (3) vibadala vya kimofolojia (mɔgɔ ↔ maa "mtu"), kwa kutumia asili ya Kibambara ya kuambatanisha viambishi.

## Ujalizaji Maalum wa Kifaransa

Tunaondoa au kuharibu alama za lafudhi kwa nasibu (à → a, é → e, ç → c), tukiiga maandishi yasiyo rasmi, yanayojulikana katika maudhui ya kidijitali ya Kifaransa.

## Ujalizaji Usiojali Lugha

Kategoria nne zinazojitenga kwa pande zote huiga uharibifu wa jumla wa maandishi: (1) kiwango cha herufi: makosa ya uchapaji, ubadilishaji wa vitufe vya karibu, kelele za kibodi; (2) mkanganyiko wa kuona: ubadilishaji unaofanana na OCR (O↔0, l↔1, I↔1); (3) kiwango cha neno: kuacha maneno ya maudhui (kuhifadhi maneno ya kazi); (4) uumbizaji: uondoaji wa alama ya uakifishaji, mabadiliko ya herufi kubwa na ndogo, utofauti wa nafasi nyeupe. Zaidi ya hayo, ubadilishaji wa herufi kubwa na ndogo hutumiwa kwa chanzo na lengwa kwa uwezekano mdogo baada ya kuona ubora wa chini wa utabiri kwenye pembejeo za herufi kubwa.

## Mfano

p05-03.png

Mkakati huu wa ujalizaji unachanganya maarifa ya kiisimu (mahususi ya Kibambara/Kifaransa) na kelele isiyojali lugha, ukiandaa modeli kwa utofauti wa tahajia uliopo katika maandishi ya lugha yenye rasilimali chache ambapo usanifishaji haujakamilika.

## 3.4 Uchambuzi wa Korasi

Jedwali la 1 na 2 linawasilisha takwimu za kina zikilinganisha Kumatigi na rasilimali zilizopo za Kifaransa-Kibambara. Kwa ulinganisho wa haki, takwimu zinakokotolewa tu kwa jozi za ubora wa juu, zilizopitiwa na binadamu (q ≥ 0.7) kutoka korasi yetu. Faida za Kumatigi zinadhihirika zaidi wakati wa kujumuisha seti ya data kamili yenye jozi sintetiki na zilizotafsiriwa kinyume (q < 0.7), ambazo zinapanua kwa kiasi kikubwa ufunikaji wa msamiati na utofauti wa kikoa.

## 3.4.1 Takwimu na Ulinganisho

Jedwali la 1 linaonyesha ulinganisho wa korasi, ikijumuisha misamiati iliyokokotolewa kwa kutumia kipasua maneno cha NLLB-200 kwa uchanganuaji wa maneno. Kumatigi inatoa jozi 57k za mafunzo ya ubora wa juu, ongezeko la 58% juu ya jozi 36k za Bayelemabaga. Kumatigi na Bayelemabaga zote zinaonyesha urefu wa wastani wa sentensi unaofanana (vipashio msingi 18-23), wakati FLORES-200+ ina sentensi ndefu zaidi (vipashio msingi 38-40), ikionyesha mkazo wake kwenye maandishi rasmi, ya kitaalamu yaliyoandikwa. Tofauti hii ya urefu ina athari muhimu kwa tathmini: sentensi ndefu kwa kawaida huleta changamoto kubwa zaidi za utafsiri kutokana na kuongezeka kwa uchangamano wa kisintaksia na utofauti wa msamiati.

p06-01.png

Jedwali la 1: Ulinganisho wa korasi sambamba za FR-BM. BM=Bambara, FR=Kifaransa.

## 3.4.2 Uchambuzi wa Ufunikaji wa Msamiati

Ili kutathmini ukamilishano kati ya seti za data, tunakokotoa viwango vya nje-ya-msamiati (OOV) vinavyopima ni kiasi gani cha msamiati katika seti za data za majaribio hakionekani katika seti za data za marejeleo (Jedwali la 2). Korasi zote mbili zilisawazishwa kwa Unicode, kubadilishwa kuwa herufi ndogo, na kugawanywa katika vipashio katika kiwango cha neno. Alama za uakifishaji za mipaka na maumbo ya nambari vilisawazishwa ili kupunguza tofauti za tahajia. Viwango vya OOV vya kiwango cha neno vilikokotolewa ili kukadiria ubunifu wa msamiati ulioletwa na korasi mpya. Hii inafichua kama data mpya inaleta msamiati mpya au inaunganisha tu uliopo.

p06-02.png

Jedwali la 2: Viwango vya nje ya msamiati kati ya seti za data.

Jedwali la 2 linaonyesha viwango vya juu vya OOV wakati wa kutumia Bayelemabaga kama marejeleo na Kumatigi kama jaribio (27% BM, 22% FR). Hii inaonyesha kwamba korasi yetu inaleta msamiati mpya mwingi zaidi ya usanifishaji wa tahajia. Kinyume chake, kiwango cha chini cha OOV cha Kumatigi kwenye Bayelemabaga (1%) kinaonyesha ufunikaji kamili wa kazi za awali. Uchambuzi huu unathibitisha kwamba Kumatigi inatoa maudhui yanayosaidia badala ya yale yanayorudia. Kwa upande mwingine, mtu anaweza kuona viwango vya juu vya OOV wakati FLORES-200+ inatumiwa kama seti ya majaribio kwa seti zote mbili za data, ikitoa dalili ya mabadiliko ya kikoa. Zaidi ya hayo, OOV ya juu zaidi kwa Bambara inathibitisha asili ya kimofolojia tajiri ya Bambara.

## 4 Majaribio

Ili kuonyesha manufaa ya korasi na ufanisi wa mbinu za kuzalisha/kuongeza data, tulifanya majaribio ya kina kwa kulinganisha modeli za tafsiri zilizofunzwa kwenye sehemu tofauti za Kumatigi ikilinganishwa na seti nyingine za data zilizopo.

## 4.1 Mpangilio wa Majaribio

Tunaboresha NLLB-200-distilled-600M (Costa-Jussà et al., 2022), modeli yenye vigezo milioni 600 inayosaidia Bambara miongoni mwa lugha 200, tukisawazisha utendaji na ufanisi wa kikompyuta. Tunatumia LoRA (Hu et al., 2022) yenye cheo r = 32 inayotumika kwa tabaka zote za umakini na za kusambaza mbele, kuwezesha urekebishaji bora huku tukihifadhi uwezo wa lugha nyingi wa modeli iliyofunzwa awali. Inafaa kuzingatiwa kuwa modeli inafunzwa kwa pande zote mbili kabla ya tathmini ya mwisho. Tulichagua NLLB-200 kwa kuzingatia ushahidi wa awali na mazingatio ya kivitendo. Kazi ya awali ya kulinganisha (Tapo et al., 2025) ilionyesha kuwa NLLB-200 ina utendaji bora kuliko mbadala kama vile mBART, mT5, na M2M-100 kwa tafsiri ya mashine ya Kibambara katika mipangilio ya zero-shot na iliyofanyiwa fine-tuning. Usaidizi wake wa moja kwa moja kwa Kibambara pia ni muhimu, kwani modeli nyingi za lugha nyingi hazijumuishi lugha hiyo. Aidha, mafunzo kutoka mwanzo hayatekelezeki katika mazingira yetu yenye rasilimali chache, na majaribio yetu ya awali yalithibitisha kuwa NLLB-200 inatoa utendaji imara kwa usanisi wa data na tafsiri ya mwisho. Kuchunguza usanifu mwingine kunabaki kuwa kazi ya baadaye.

Ili kuhakikisha tathmini thabiti, majaribio yote yanafanywa kwa mikondo mitatu huru kwa kutumia mbegu tofauti za nasibu, kuwezesha upimaji wa umuhimu wa kitakwimu kupitia jaribio la t la jozi. Tunachagua vituo vya ukaguzi kulingana na BLEU bora ya uthibitishaji na kuripoti alama za wastani pamoja na mkengeuko wa kawaida. Jedwali la 3 linafupisha usanidi wetu wa mafunzo. Hesabu zimefanywa kwenye GPU moja ya L40S (48GB).

## 4.1.1 Mfumo wa tathmini

Mfumo wa tathmini umegawanywa katika sehemu 2: tathmini ya kiotomatiki inayotegemea vipimo na tathmini ya kibinadamu. Ili kuzingatia usambazaji wa data wa ndani ya kikoa, nje ya kikoa, na tofauti, tulitumia seti 3 za majaribio: Seti ya majaribio ya Kumatigi ambayo iko ndani ya kikoa, seti ya majaribio ya FLORES-200+ ambayo ni seti za data za nje ya kikoa zinazotumika kwa vipimo vya kulinganisha na seti ya majaribio ya Bayelemabaga iliyotumika katika kazi za awali. Kama ilivyo katika kazi zilizopo, tunatumia BLEU (Papineni et al., 2002), chrF++ (Popović, 2017), TER (Snover et al., 2006) kama vipimo vya kiotomatiki ili kupata matokeo ya kiasi. BLEU ni kipimo kinacholenga ushabaha ambacho hupima mwingiliano wa n-gramu (n=1..4). Licha ya vikwazo vinavyojulikana, BLEU inabaki kuwa kiwango cha kulinganisha. chrF++ (Alama-F ya kiwango cha herufi) hujumuisha n-gramu za herufi na n-gramu za neno. Ina uwezekano wa kustahimili zaidi tofauti za kimofolojia kuliko BLEU, jambo ambalo ni muhimu hasa kwa sifa za Kibambara za kuambatanisha viambishi. TER (Kiwango cha Uhariri wa Tafsiri) hupima uhariri wa chini kabisa (uingizaji, ufutaji, ubadilishaji, uhamishaji) ili kubadilisha matokeo kuwa rejeleo. Jedwali 4 hutoa muhtasari wa mfumo wa tathmini.

p07-01.png

Jedwali 3: Vigezo vya mafunzo kwa majaribio yote.

p07-02.png

Jedwali la 4: Seti za majaribio ya tathmini na vipimo.

## 4.2 Matokeo

Sehemu hii imegawanywa katika sehemu mbili: utendaji wa jumla na linganishi na tathmini ya kibinadamu.

## 4.2.1 Utendaji wa Jumla wa Tafsiri

Matokeo katika Jedwali 5 yanaonyesha maboresho thabiti katika vipimo vyote na seti za majaribio wakati wa kufunza kwa jozi za Kumatigi. Kwa undani zaidi, mtu anaweza kuona faida za hadi +3–4 BLEU juu ya modeli zilizofunzwa kwenye korasi ya Bayelemabaga. Kujumuisha jozi sintetiki na zilizotafsiriwa kinyume huleta BLEU ya ziada ya +2, ikithibitisha kwamba utumiaji wa kimkakati wa data ya lugha moja unaweza kuongeza utendaji wa tafsiri kwa gharama ya chini kiasi. Athari ya ujalizaji data wa kiisimu inaonekana zaidi kwenye mwelekeo wa Bambara kwenda Kifaransa. Kwa hakika, inakuja na maboresho ya +1 BLEU kwenye seti ya majaribio ya Kumatigi, Bayelemabaga. Hata hivyo, hii si hali kwa seti ya majaribio ya FLORES-200+, ikipendekeza tofauti chache. Katika hali halisi za upelekaji, ambapo pembejeo zinaonyesha kutofautiana kwa herufi kwa kiasi kikubwa, ubadilikaji na kelele za unukuzi, tunaona uthabiti wa tafsiri bora kwa ubora.

Kwa upande mwingine, vipimo kwenye seti ya majaribio ya FLORES-200+ ni vya chini dhahiri katika usanidi wote. Kama ilivyojadiliwa katika Sehemu ya 3.4.2, seti hii ya data iko nje ya kikoa ikiwa na viwango vya juu vya OOV na sentensi ndefu, jambo linaloweza kuelezea alama zilizopungua. Hata hivyo, hata kwenye seti hii ngumu ya majaribio, utendaji umeongezeka kwa kiasi kikubwa ikilinganishwa na linganishi. Jambo lingine muhimu ni kwamba vipimo ni bora (+2 BLEU) kwenye seti ya majaribio ya Kumatigi ikilinganishwa na ile ya Bayelemabaga, hata kwenye zero-shot. Hii inatokana hasa na marekebisho ya tahajia na usawazishaji uliotumika kwenye seti ya majaribio ya Bayelemabaga ili kutoa seti ya majaribio ya Kumatigi, ikifichua athari za mchakato huo.

## 4.2.2 Tathmini ya Kibinadamu

Ili kuthibitisha kwamba maboresho ya kiasi yanaonyesha faida halisi za ubora wa tafsiri, wazungumzaji watatu wa asili wa Kibambara walitathmini kwa kujitegemea tafsiri 120 zilizogawanywa kwa seti ya majaribio (60 kutoka Kumatigi, 60 kutoka FLORES-200+) na utofauti wa tafsiri. Tulitumia sampuli za msingi wa robo (25% kutoka kila robo ya utofauti), kuhakikisha ufunikaji katika viwango tofauti vya ugumu. Utofauti ulikokotolewa kwa kutumia umbali wa cosine wa TF-IDF kati ya matokeo ya mifumo. Kwa kufuata miongozo ya Tathmini ya Moja kwa Moja (Barrault et al., 2020), wafafanuzi walikadiria utoshelevu (uhifadhi wa maana) na ufasaha (uasilia wa kisarufi) kwa vipimo vya alama 3 (1=mbaya, 2=ya kutosha, 3=timilifu), wakiwa wamefichwa utambulisho wa mfumo. Tafsiri rejea zilijumuishwa kama mfumo wa ziada ili kuweka muktadha wa utendaji wa MT. Tulilinganisha mifumo minne: Bayelemabaga (linganishi kutoka kazi ya awali), Kumatigi HQ (iliyofunzwa kwa jozi zilizoandikwa na binadamu pekee), Kumatigi SB (jozi zilizoandikwa na binadamu pamoja na jozi sintetiki na zilizotafsiriwa kinyume), na rejea.

Matokeo (Jedwali 6) yanathibitisha kwamba maboresho ya vipimo otomatiki yanahusiana na uamuzi wa kibinadamu: Kumatigi SB inapata alama za juu zaidi katika seti zote mbili za majaribio, ikiwa na mafanikio makubwa juu ya Bayelemabaga ya +15% kwenye Kumatigi (+0.34 utoshelevu, +0.22 ufasaha) na +23% kwenye FLORES (+0.35 utoshelevu, +0.35 ufasaha). Uwiano huu kati ya tathmini otomatiki na ya kibinadamu unathibitisha kwamba jozi sintetiki na zilizotafsiriwa kinyume zinaleta mafanikio halisi. Mpangilio wa mifumo kwa tathmini ya kibinadamu unaakisi kikamilifu vipimo otomatiki: Kumatigi SB > Kumatigi HQ > Bayelemabaga katika utoshelevu na ufasaha. Hasa, Kumatigi SB inapata alama zinazolingana na au kuzidi tafsiri rejea za kibinadamu kwenye data ya ndani ya kikoa (2.59 dhidi ya 2.34 utoshelevu kwenye Kumatigi). Katika maamuzi ya upendeleo wa jozi, rejea ilipendekezwa mara nyingi zaidi (23.1%), ikifuatiwa na Kumatigi SB (16.7%), Kumatigi HQ (11.4%), na Bayelemabaga (10.3%). Ilipolinganishwa moja kwa moja na tafsiri rejea, Kumatigi SB ilionyesha utoshelevu bora katika asilimia 33.6 ya visa dhidi ya asilimia 30.7 kwa Kumatigi HQ na asilimia 25.8 kwa Bayelemabaga, pamoja na mwelekeo sawa kwa ufasaha. Kutokana na uchunguzi wa haraka wa matokeo ya mifumo, rejea inazishinda mifumo mingine hasa kwenye rejesta za kisayansi na kiufundi zenye OOV. Uchunguzi huu unahusu hasa seti ya majaribio ya FLORES-200+ na ulitarajiwa kama ilivyochambuliwa katika 3.4.2.

p08-01.png

Jedwali 5: Matokeo makuu katika seti za majaribio. "SB Augmentation" inajumuisha jozi sintetiki na zilizotafsiriwa kinyume. "L Augmentation" ni ya uongezaji unaochochewa kiisimu. Herufi nzito inaonyesha utendaji bora. Umuhimu wa kitakwimu ulikokotolewa kupitia jaribio la t wa jozi: ∗ p < 0.05, † p < 0.01, ‡ p < 0.001.

p08-02.png

Jedwali 6: Alama za tathmini ya kibinadamu (wastani±std). Upatanifu baina ya wafafanuzi: Krippendorff's α=0.39 (utoshelevu), 0.40 (ufasaha)

p08-03.png

Jedwali 7: Tathmini ya kibinadamu iliyopangwa kulingana na tofauti za tafsiri.

Jedwali 7 linaonyesha kuwa faida ya Kumatigi SB inakua kwa utaratibu na ugumu wa tafsiri: katika visa vya tofauti ndogo (Q1), mifumo yote inafanya kazi sawa (utoshelevu 2.30-2.33), lakini katika visa vya tofauti kubwa (Q4), Kumatigi SB inazishinda nyingine kwa kiasi kikubwa (+0.27 utoshelevu juu ya Kumatigi HQ, +0.65 juu ya Bayelemabaga). Hii inaonyesha kuwa data sintetiki inaboresha hasa uthabiti kwenye tafsiri zenye changamoto ambapo mifumo hutofautiana zaidi.

Kwa ujumla, tathmini ya kibinadamu inathibitisha matokeo makuu matatu: (1) vipimo otomatiki vinalingana na hukumu za ubora wa kibinadamu, (2) ujalizaji data sintetiki hutoa maboresho yanayopimika katika utoshelevu na ufasaha, na (3) mafanikio haya yanaonekana zaidi kwa tafsiri ngumu, ikipendekeza mbinu yetu inashughulikia kwa mafanikio changamoto nyingi za tafsiri katika mazingira yenye rasilimali chache. Sampuli za ubora pamoja na maelezo zinaweza kupatikana katika kiambatisho B.

## 5 Hitimisho

Kazi hii ilianzisha Kumatigi, korasi kubwa zaidi ya Kifaransa-Kibambara (67k ya ubora wa juu) pamoja na mbinu ya ujalizaji data/uzalishaji, ikifikia utendaji wa tafsiri wa hali ya juu (+3–4 BLEU juu ya kazi za awali), sanjari na tathmini ya kibinadamu. Tulipendekeza kichocheo cha utaratibu cha uundaji wa korasi yenye rasilimali chache kwa kutumia tafsiri ya mzunguko ili kuzalisha seti mbili tofauti za data-jozi sintetiki kamili kwa uchimbaji wa maarifa, marekebisho na jozi zilizotafsiriwa kinyumenyume zikihifadhi malengo halisi ya lugha moja kwa upanuzi wa msamiati. Mbinu yetu inatoa mchanganyiko wa data wa kimkakati (jozi sintetiki kamili, zilizotafsiriwa kinyumenyume) na alama sahihi (alama ya uaminifu, ufanano wa mzunguko) na ufafanuzi uliolengwa kupitia sampuli ya kutokuwa na uhakika, ikibadilisha kikwazo cha kawaida cha rasilimali chache (nyingi za lugha moja, chache sambamba) kuwa faida. Matokeo yanaonyesha maboresho ya wazi kwa jozi za ubora wa juu za Kumatigi na kipengele cha ujalizaji data. Ingawa mbinu yetu ya ukusanyaji wa data, ufafanuzi na upanuzi imeundwa katika muktadha wa tafsiri ya Kifaransa kwenda Kibambara, inabaki kuwa mwongozo wa kimbinu unaotumika kwa lugha nyingine za Afrika zenye rasilimali chache zinazokabiliwa na changamoto sawa za uhaba wa data.

## Kazi za baadaye

Kazi ya baadaye inajumuisha kuendelea kuboresha, kupanua korasi ya Kumatigi. Tunakusudia kuitunza, kuitoa kwa umma kwa kuweka matoleo kadri inavyokua, katika mfumo wa uboreshaji wa seti ya data kwa kurudia. Zaidi ya hayo, tunaamini kwamba alama za ubora zinaweza kutumiwa kusanidi au kuunganisha Kibambara kwenye AfriCOMET, ambayo kwa sasa haijumuishi Kibambara.

## Shukrani

Kazi hii ilifanywa kama mpango huru wa utafiti nje ya majukumu ya kitaaluma ya mwandishi katika Orange. Tunashukuru sana kwa uongozi wa Orange kwa kutoa kwa ukarimu ufikiaji wa miundombinu ya GPU ambayo ilifanya utafiti huu uwezekane. Asante kwa Moussa Albert Cissé ambaye alishiriki kikamilifu katika mchakato wa uratibu wa data. Shukrani nyingi kwa wenzake kwa maoni muhimu kuhusu rasimu za muswada.

## Mapungufu

Ingawa uratibu wetu wa seti ya data, mfumo wa uzalishaji na mbinu ya alama za ubora hauzingatii lugha maalum, kazi hii inalenga hasa tafsiri ya Kifaransa-Kibambara. Ujumlishaji kwa jozi nyingine za lugha zenye rasilimali chache zilizo na sifa tofauti za kitipolojia (kwa mfano, mofolojia isiyoambatanisha, toni dhidi ya isiyo na toni) unahitaji uthibitisho wa kijarabati. Alama zetu za ubora zinaonyesha uamuzi wa mzungumzaji asilia mmoja kwa kutumia rubriki thabiti. Kazi ya baadaye inapaswa kuchunguza upatanifu kati ya wafafanuzi na ujumlishaji wa alama za wafafanuzi wengi. Korasi inaonyesha mwelekeo wa kikoa kuelekea maandishi ya kifasihi, rejista za mazungumzo, habari, nyenzo za kidini, na hati za kihistoria, ikiwa na ufunikaji mdogo wa rejista za kiufundi na kisayansi. Majaribio yetu yanatumia pekee uboreshaji wa NLLB-200, ambao unaweza kuimarisha upendeleo uliopo katika modeli iliyofunzwa awali badala ya kujifunza mifumo mahususi ya lugha kutoka mwanzo. Hatimaye, mikakati yetu ya uongezaji inashughulikia utofauti wa tahajia lakini haisuluhishi changamoto za msingi za usanifishaji katika tahajia ya Bambara.

## Masuala ya Kimaadili

Utafiti huu ulifanywa kwa uangalifu mkubwa kwa mazingatio ya kimaadili:

Upatikanaji wa data: Vyanzo vyote vya data vinahifadhiwa pamoja na URLs na metadata, kuruhusu utofautishaji kamili na uchambuzi wa kina.

Manufaa kwa jamii: Zaidi ya mchango wa kitaaluma, kazi hii inalenga kuwezesha matumizi ya vitendo kwa wazungumzaji wa Kibambara: teknolojia ya elimu, mawasiliano ya serikali, uhifadhi wa utamaduni, na ufikiaji wa kidijitali.

Ufikiaji wazi: Utoaji wa umma chini ya leseni ruhusu huhakikisha jamii zinazozungumza Kibambara na watafiti duniani kote wanaweza kufaidika na rasilimali hizi bila vikwazo vya kifedha.

Usimamizi wa data: Baadhi ya nyenzo zenye hakimiliki zilitumika kwa muda kwa ajili ya urekebishaji wa jozi ya lugha wakati wa mafunzo. Nyenzo hizi hazitasambazwa tena. Seti zote za data zilizotolewa ni sintetiki kwa sehemu au kabisa au zimetokana na vyanzo visivyo na hakimiliki.

## Maelezo

* Kazi hii ilifanywa kwa kujitegemea nje ya majukumu ya kitaaluma. Rasilimali za kikompyuta zilitolewa kwa ukarimu na Orange Research.

1 Institut national des langues et civilisations orientales: https://www.inalco.fr/

2 Sehemu ya mpango wa Corpora Mandeica: http://cormand.huma-num.fr/

## Marejeo

David Ifeoluwa Adelani, Jade Abbott, Graham Neubig, Daniel D'souza, Julia Kreutzer, Constantine Lignos, Chester Palen-Michel, Happy Buzaaba, Shruti Rijhwani, Sebastian Ruder, and 1 others. 2021. Masakhaner: Named entity recognition for african languages. Transactions of the Association for Computational Linguistics, 9:1116–1131.

Loïc Barrault, Magdalena Biesialska, Ondřej Bojar, Marta R. Costa-jussà, Christian Federmann, Yvette Graham, Roman Grundkiewicz, Barry Haddow, Matthias Huck, Eric Joanis, Tom Kocmi, Philipp Koehn, Chi-kiu Lo, Nikola Ljubešić, Christof Monz, Makoto Morishita, Masaaki Nagata, Toshiaki Nakazawa, Santanu Pal, and 2 others. 2020. Findings of the 2020 conference on machine translation (WMT20). In Proceedings of the Fifth Conference on Machine Translation, pages 1–55, Online. Association for Computational Linguistics.

Isaac Caswell, Ciprian Chelba, and David Grangier. 2019. Tagged back-translation. arXiv preprint arXiv:1906.06442.

Marta R Costa-Jussà, James Cross, Onur Çelebi, Maha Elbayad, Kenneth Heafield, Kevin Heffernan, Elahe Kalbassi, Janice Lam, Daniel Licht, Jean Maillard, and 1 others. 2022. No language left behind: Scaling human-centered machine translation. arXiv preprint arXiv:2207.04672.

Sergey Edunov, Myle Ott, Michael Auli, and David Grangier. 2018. Understanding back-translation at scale. arXiv preprint arXiv:1808.09381.

Marzieh Fadaee, Arianna Bisazza, and Christof Monz. 2017. Data augmentation for low-resource neural machine translation. arXiv preprint arXiv:1705.00440.

Edward J Hu, Yelong Shen, Phillip Wallis, Zeyuan Allen-Zhu, Yuanzhi Li, Shean Wang, Lu Wang, Weizhu Chen, and 1 others. 2022. Lora: Low-rank adaptation of large language models. ICLR, 1(2):3.

Marcin Junczys-Dowmunt. 2018. Dual conditional cross-entropy filtering of noisy parallel corpora. In Proceedings of the Third Conference on Machine Translation: Shared Task Papers, pages 888–895, Belgium, Brussels. Association for Computational Linguistics.

Philipp Koehn, Huda Khayrallah, Kenneth Heafield, and Mikel L Forcada. 2018. Findings of the wmt 2018 shared task on parallel corpus filtering. In EMNLP 2018 Third Conference on Machine Translation (WMT18), pages 726–739. Association for Computational Linguistics.

Wilhelmina Nekoto, Vukosi Marivate, Tshinondiwa Matsila, Timi Fasubaa, Taiwo Fagbohungbe, Solomon Oluwole Akinola, Shamsuddeen Muhammad, Salomon Kabongo Kabenamualu, Salomey Osei, Freshia Sackey, and 1 others. 2020. Participatory research for low-resourced machine translation: A case study in african languages. In Findings of the Association for Computational Linguistics: EMNLP 2020, pages 2144–2160.

Seokjin Oh, Su Ah Lee, and Woohwan Jung. 2023. Data augmentation for neural machine translation using generative language model. arXiv preprint arXiv:2307.16833.

Iroro Orife, Julia Kreutzer, Blessing Sibanda, Daniel Whitenack, Kathleen Siminyu, Laura Martinus, Jamiil Toure Ali, Jade Abbott, Vukosi Marivate, Salomon Kabongo, and 1 others. 2020. Masakhane–machine translation for africa. arXiv preprint arXiv:2003.11529.

Kishore Papineni, Salim Roukos, Todd Ward, and Wei-Jing Zhu. 2002. Bleu: a method for automatic evaluation of machine translation. In Proceedings of the 40th annual meeting of the Association for Computational Linguistics, pages 311–318.

Alberto Poncelas, Dimitar Shterionov, Andy Way, Gideon Maillette de Buy Wenniger, and Peyman Passban. 2018. Investigating backtranslation in neural machine translation. In Proceedings of the 21st Annual Conference of the European Association for Machine Translation, pages 269–278, Alicante, Spain.

Maja Popović. 2017. chrf++: words helping character n-grams. In Proceedings of the second conference on machine translation, pages 612–618.

Ricardo Rei, Craig Stewart, Ana C Farinha, and Alon Lavie. 2020. Comet: A neural framework for mt evaluation. arXiv preprint arXiv:2009.09025.

Machel Reid, Junjie Hu, Graham Neubig, and Yutaka Matsuo. 2021. Afromt: Pretraining strategies and reproducible benchmarks for translation of 8 african languages. arXiv preprint arXiv:2109.04715.

Holger Schwenk. 2018. Filtering and mining parallel data in a joint multilingual space. In Proceedings of the 56th annual meeting of the association for computational linguistics (volume 2: Short papers), pages 228–234.

Holger Schwenk, Guillaume Wenzek, Sergey Edunov, Edouard Grave, Armand Joulin, and Angela Fan. 2021. Ccmatrix: Mining billions of high-quality parallel sentences on the web. In Proceedings of the 59th Annual Meeting of the Association for Computational Linguistics and the 11th International Joint Conference on Natural Language Processing (Volume 1: Long Papers), pages 6490–6500.

Rico Sennrich, Barry Haddow, and Alexandra Birch. 2016. Improving neural machine translation models with monolingual data. In Proceedings of the 54th Annual Meeting of the Association for Computational Linguistics (Volume 1: Long Papers), pages 86–96, Berlin, Germany. Association for Computational Linguistics.

Burr Settles. 2009. Active learning literature survey.

Matthew Snover, Bonnie Dorr, Richard Schwartz, Linnea Micciulla, and John Makhoul. 2006. A study of translation edit rate with targeted human annotation. In Proceedings of the 7th Conference of the Association for Machine Translation in the Americas: Technical Papers, pages 223–231.

Allahsera Auguste Tapo, Kevin Assogba, Christopher M Homan, M Mustafa Rafique, and Marcos Zampieri. 2025. Bayelemabaga: Creating resources for bambara nlp. In Proceedings of the 2025 Conference of the Nations of the Americas Chapter of the Association for Computational Linguistics: Human Language Technologies (Volume 1: Long Papers), pages 12060–12070.

Valentin Vydrin, Kirill Maslinsky, Jean-Jacques Méric, and Andrij Rovenchak. 2011. Corpus bambara de référence.

Chaojun Wang and Rico Sennrich. 2020. On exposure bias, hallucination and domain shift in neural machine translation. In Proceedings of the 58th Annual Meeting of the Association for Computational Linguistics, pages 3544–3552, Online. Association for Computational Linguistics.

Jiayi Wang, David Adelani, Sweta Agrawal, Marek Masiak, Ricardo Rei, Eleftheria Briakou, Marine Carpuat, Xuanli He, and 1 others. 2024. AfriMTE and AfriCOMET: Enhancing COMET to embrace under-resourced African languages. In Proceedings of the 2024 Conference of the North American Chapter of the Association for Computational Linguistics: Human Language Technologies (Volume 1: Long Papers), pages 5997–6023, Mexico City, Mexico. Association for Computational Linguistics.

Shuo Wang, Yang Liu, Chao Wang, Huanbo Luan, and Maosong Sun. 2019. Improving back-translation with uncertainty-based confidence estimation. arXiv preprint arXiv:1909.00157.

Chrysoula Zerva, Frédéric Blain, Ricardo Rei, Piyawat Lertvittayakumjorn, José GC De Souza, Steffen Eger, Diptesh Kanojia, Duarte Alves, Constantin Orasan, Marina Fomicheva, and 1 others. 2022. Findings of the wmt 2022 shared task on quality estimation. In Proceedings of the Seventh Conference on Machine Translation (WMT), pages 69–99.

## A Miongozo na Mchakato wa Ufafanuzi

Mchakato wa ufafanuzi ulifanywa na wazungumzaji wawili asilia wa Kibambara. Tulitumia mfumo wa ufafanuzi wa kurudia ambao ulibadilika kutoka wa mikono hadi wa nusu-kisimamiwa kadri ubora wa modeli ulivyoboreshwa.

## A.1 Mtiririko wa Kazi wa Ufafanuzi

## Awamu ya 1: Ufafanuzi wa Mikono (Mizunguko 1–2)

Awali, baada ya kuchakata sentensi (kuchuja, kusanifisha n.k.), wafafanuzi walioneshwa sentensi za chanzo (Kifaransa au Kibambara) na kutoa tafsiri kwa mkono. Awamu hii ilianzisha viwango vya msingi vya ubora na ikazalisha seti ya mafunzo ya awali.

## Awamu ya 2: Ufafanuzi wa Nusu-Kusimamiwa (Mizunguko 3+)

Baada ya uboreshaji wa modeli ya awali, tulihamia mfumo wa nusu-kisimamiwa. Wafafanuzi walipewa sentensi za chanzo pamoja na tafsiri zilizozalishwa na modeli na alama za uhakika zinazohusiana. Kazi yao ilihamia kwenye uthibitishaji na usahihishaji badala ya kutafsiri kutoka mwanzo, hivyo kupunguza kwa kiasi kikubwa mzigo wa kiakili na muda wa ufafanuzi.

Alama ya uhakika ya modeli ilitumika kama ishara ya kipaumbele na wafafanuzi walizingatia utabiri wa uhakika wa chini, ambapo makosa yalikuwa ya mara kwa mara zaidi. Hata hivyo, alama ya uhakika ilikuwa ya ushauri tu; wafafanuzi walihukumu ubora kwa kujitegemea na kusahihisha makosa ya uhakika wa juu yalipotambuliwa. Hii iliunda kitanzi fiche cha ujifunzaji amilifu: kadiri ufafanuzi ulivyoendelea, utendaji wa modeli uliboreshwa kwenye visa vilivyokuwa na matatizo hapo awali, na wafafanuzi walizidi kuzingatia mifano migumu iliyobaki.

## Uboreshaji na Upanuzi wa Kurudia

Katika marudio matatu ya ufafanuzi, tuliona maboresho ya kimaendeleo katika ubora wa modeli na tukakuza hisia kuhusu mifumo ya makosa ya kimfumo (k.m., msamiati adimu, misemo ya kitamaduni, vibadala vya tahajia). Ilipofaa, wafafanuzi walitumia modeli kubwa za lugha (GPT-4, Claude Haiku 4.5) kufafanua upya sentensi za chanzo za Kifaransa kwa ufasaha na utofauti ulioongezeka, wakipanua ufunikaji wa tofauti za lugha asilia.

Baada ya kukamilisha marudio matatu kwa ubora wa kutosha wa modeli, tulitumia kituo cha ukaguzi bora kutafsiri kiotomatiki data zote zilizobaki za lugha moja kupitia tafsiri-nyuma na tafsiri-mbele. Jozi hizi zilizozalishwa na modeli zilipewa alama za ubora katika masafa q ∈ [0.25, 0.68] ili kuzitofautisha na tafsiri za kibinadamu zilizokubalika (q ≥ 0.70). Mkakati huu wa alama unawezesha: (1) utenganishaji wa data sintetiki na halisi wakati wa mafunzo, (2) majaribio ya uchujaji kulingana na ubora, na (3) kupewa kipaumbele kwa mapitio ya baadaye ya kibinadamu. Ufafanuzi unapoendelea, jozi zilizozalishwa na modeli zitapitiwa na kusahihishwa hatua kwa hatua na wafafanuzi, huku alama zikisasishwa ili kuakisi uamuzi wa kibinadamu.

## Miundombinu ya Ufafanuzi

Ufafanuzi ulifanywa kupitia programu maalum ya wavuti iliyojengwa kwa Next.js, huku modeli yetu ya NLLB iliyorekebishwa vizuri ikitumika kama mfumo wa nyuma wa ufafanuzi wa awali. Kiolesura kilionyesha maandishi chanzi, utabiri wa modeli, alama za uhakika, na kuwaruhusu wafafanuzi kuhariri tafsiri na kugawa alama za ubora kwa ufanisi. Miundombinu hii iliwezesha urudiaji wa haraka na udhibiti wa ubora katika mchakato wote wa ufafanuzi.

## A.2 Rubriki ya Kugawa Alama za Ubora

Wafafanuzi waligawa kila tafsiri alama ya ubora q ∈ [0, 1] kulingana na vigezo vifuatavyo:

0.00–0.25: Tafsiri isiyoweza kutumika. Makosa makubwa ya semantiki au matokeo yasiyoeleweka. Mfafanuzi anaweza kukosa maarifa ya kikoa licha ya kuelewa chanzo.

0.25–0.50: Maana ya msingi imehifadhiwa lakini kuna makosa makubwa ya msamiati. Inahitaji marekebisho makubwa.

0.50–0.70: Tafsiri inayokubalika yenye masuala madogo ya msamiati au kisarufi. Inaweza kutumika kwa mafunzo.

0.70–0.90: Tafsiri ya ubora mzuri. Maboresho madogo ya kimtindo yanawezekana lakini sahihi kimaana.

0.90–1.00: Tafsiri karibu-kamilifu hadi kamilifu. Asilia, fasaha, na sahihi.

Tafsiri nyingi halali ziliruhusiwa wakati mbadala zinazokubalika zilipokuwepo.

## B Mifano ya Ubora

Ili kuelewa kwa undani zaidi muundo wa makosa, dosari za vipimo, tunachanganua mifumo ya tafsiri ambapo alama za vipimo na hukumu za binadamu zinaweza kutofautiana (Jedwali la 8). Ref, Bayel, Ku, KuSB zinalingana mtawalia na mifumo ya: rejea, bayelemaga, kumatigi, kumatigi (Jozi za Sintetiki + Zilizotafsiriwa Kinyume). Jedwali la 8 linaonyesha baadhi ya mifano pamoja na alama za chrF. Mtu anaweza kugundua kuwa kipimo otomatiki (chrF++) kinaweza kupotosha kwani mfumo bora unaopendelewa na binadamu si mara zote unao alama bora. Muhimu zaidi, mpangilio umeharibika. Zaidi ya hatua hii, kwa ujumla mifumo yote inaelekea kutoa tafsiri nzuri au inayokubalika isipokuwa katika visa vya OOV ambapo makosa yanaweza kuwa makubwa.

## C Utafiti wa Uondoaji Vipengele

Ili kuelewa mchango wa kila kipengele katika mfumo wetu wa ujalizaji data, tunafanya uondoaji vipengele wa kimfumo tukibadilisha aina za seti ya data (sintetiki, zilizotafsiriwa kinyume), vizingiti vya ubora, na mikakati ya kuweka tagi. Kwa kufuata Caswell et al. (2019), tulijaribu pia tafsiri kinyume iliyowekwa tagi ili kusaidia modeli kutofautisha vyanzo vya data. Sentensi zilizotafsiriwa kinyume (chanzo sintetiki, lengo halisi) zinawekwa tagi kama [BT] SRC<sub>text</sub> [/BT], huku jozi sintetiki kabisa zinawekwa tagi ya [SYN]. Tagi hizi zinapaswa kuwezesha modeli kutumia ufasaha halisi wa upande wa lengo kutoka kwa data iliyotafsiriwa kinyume huku ikitambua sifa za chanzo sintetiki. Mkataba wetu wa kutaja: H70_S70_BB70_BF70 unaonyesha vizingiti vya ubora ambapo H = jozi sambamba za ubora wa juu (za pande mbili), S = jozi sintetiki, BB = zilizotafsiriwa kinyume kwa malengo halisi ya Kibambara, BF = zilizotafsiriwa kinyume kwa malengo halisi ya Kifaransa. Nambari zinaonyesha alama za chini za ubora (k.m., 70 = alama ≥ 0.7). Kumbuka kuwa alama za jozi sintetiki na zilizotafsiriwa kinyume ambazo bado hazijakaguliwa zinajumuishwa katika [0.25, 0.68].

## C.1 Matokeo Muhimu

Tafsiri-nyuma inashinda data sintetiki. Kulinganisha mistari ya 1 na 3 (kuongeza sintetiki: +0.30 BLEU) dhidi ya mistari ya 1 na 5 (kupunguza kizingiti cha tafsiri-nyuma: +1.13 BLEU) kunaonyesha kwamba jozi za tafsiri-nyuma hutoa faida kubwa zaidi kuliko jozi sintetiki. Hii inapendekeza kwamba hata tafsiri-nyuma zisizo kamili zenye maandishi halisi ya upande wa lengwa ni za thamani zaidi kuliko jozi sintetiki kamili, labda kwa sababu zinahifadhi mifumo halisi ya lugha ya Kibambara.

Mafunzo yasiyo na tagi yanashinda kwa kiasi kikubwa yale yenye tagi. Mkakati wa II (mistari 7-8) unafikia +2.49 BLEU juu ya linganishi, ukizidi kwa mbali +1.17 BLEU ya Mkakati wa I (mstari 6). Matokeo haya yasiyo ya kawaida yanapendekeza kwamba kwa MT ya rasilimali chache, kutibu data zote zilizoongezwa kama halisi huruhusu ujumlishaji bora kuliko kuashiria kwa uwazi vyanzo sintetiki. Modeli inaonekana kunufaika kutokana na data iliyoongezeka katika pande zote mbili.

Mkakati mseto unatoa matokeo bora zaidi. Mkakati wa III (mstari wa 11) unafikia +2.56 BLEU, ukizidi kidogo mafunzo safi yasiyo na tagi. Kwa kuweka tagi kwenye jozi za ubora wa chini pekee (alama < 0.55) huku tukichukulia jozi za ubora wa juu kama halisi, tunatumia faida za mbinu zote mbili: tagi husaidia modeli kushughulikia vyanzo vyenye kelele huku ikihifadhi malengo halisi kwa ajili ya kujifunza, ilhali jozi za ubora wa juu hufunzwa bila viashirio vya bandia. Mbinu hii yenye utambuzi wa kina inatekeleza kwa ufanisi mafunzo ya mtaala yanayotegemea ubora kwa njia isiyo ya moja kwa moja.

p13-01.png

Jedwali la 8: Mifano ya tafsiri inapata ufahamu kuhusu ubora wa mifumo pamoja na alama za chrF.

Vizingiti vya chini huboresha Fr→Bm zaidi ya Bm→Fr. Kulegeza vizingiti vya tafsiri-ya-nyuma (BB70→BB50, mistari 1→5) kunatoa +1.13 BLEU kwa Fr→Bm lakini faida ndogo kwa Bm→Fr. Hali hii ya kutokuwa na ulinganifu inaonyesha kuwa mwelekeo wa Kifaransa→Kibambara unanufaika zaidi kutokana na wingi kuliko ubora katika malengo halisi ya Kibambara, jambo linalopatana na hali ya Kibambara kuwa upande wenye rasilimali chache ambapo kukabiliwa na mifumo mbalimbali halisi ni muhimu zaidi.

## C.2 Athari

Uondoaji vipengele wetu unapinga hekima ya kawaida kuhusu tafsiri-nyuma iliyotambulishwa kwa MT ya rasilimali chache. Ingawa utambulishaji husaidia katika mazingira ya rasilimali nyingi (Caswell et al., 2019), hali za rasilimali chache hunufaika kwa kuchukulia data iliyoongezwa kwa usawa, kwa utambulishaji wa kuchagua tu kwa jozi zenye ubora wa chini unaoonekana. Hii inapendekeza kazi ya baadaye ichunguze mikakati ya utambulishaji inayobadilika kulingana na upatikanaji wa rasilimali na mgawanyo wa ubora wa data.

## D Ujalizaji Data Kiisimu

Jedwali la 10 linawasilisha uwezekano p<sub>i</sub> uliotumika kwa kila mbinu ya ujalizaji katika majaribio yetu. Ujalizaji usiojali lugha unatumika ndani ya vikundi vinavyotengana. Kwa maneno mengine, kwa maandishi chanzi, ujalizaji mmoja tu huchaguliwa kwa nasibu kwa kila kikundi. Ujalizaji mahususi wa lugha hutumiwa kwa kujitegemea. Ujalizaji wa ukubwa wa herufi, hasa, unatumika kwa chanzi na lengwa. Majaribio zaidi yanapaswa kufanywa ili kupata vigezo bora zaidi vya juu.

## E Utoaji wa Data

Tutatoa hadharani korasi ya Kumatigi (leseni ya CC BY-SA 4.0) baada ya kukubalika kwa makala ili kuhakikisha utafiti unaoweza kuzalishwa tena na manufaa kwa jamii. Seti ya data itapangishwa kwenye Hugging Face Hub ikiwa na nyaraka kamili na metadata.

## E.1 Mkakati wa Utoaji

Toleo letu linafuata mbinu ya toleo la hatua kwa hatua:

Awamu ya 1: Kumatigi HQ (alama za ubora q ≥ 0.7) zenye jozi 67k sambamba za ubora wa juu

Awamu ya 2-K: Matoleo ya nyongeza kadri ufafanuzi unavyoendelea, yakiwa na udhibiti wazi wa toleo na kumbukumbu za mabadiliko

p14-01.png

Jedwali la 9: Uondoaji vipengele wa kimfumo kwenye seti ya majaribio ya Kumatigi. Linganishi (Zero-shot): BLEU=10.90 (Fr→Bm). Mkakati wa III unafikia +2.56 BLEU juu ya linganishi (mstari wa 1).

p14-02.png

Jedwali la 10: Thamani za uwezekano kwa majaribio yote.

## E.2 Usambazaji wa Alama

Kielelezo cha 1 kinaonyesha usambazaji wa alama za ubora katika korasi yetu iliyofafanuliwa. Jozi zilizopitiwa na binadamu (q ≥ 0.7) ni chache sana kuliko jozi za sintetiki/zilizotafsiriwa kinyume (q ∈ [0.25, 0.68]). Upangaji alama huu unawezesha uchujaji wa data wenye kanuni na uwekaji kipaumbele wa ufafanuzi unaolengwa.

p14-03.png

Kielelezo cha 1: Usambazaji wa alama za ubora
