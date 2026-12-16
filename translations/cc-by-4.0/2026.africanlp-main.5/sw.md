> Machine translation (sw) of "AfriCaption: Establishing a New Paradigm for Image Captioning in African Languages" by Mardiyyah Oduwole, Prince Mireku, Fatimo Adebanjo, Oluwatosin Olajide, Mahi Aminu Aliyu, Jekaterina Novikova, https://aclanthology.org/2026.africanlp-main.5/, licensed Creative Commons Attribution 4.0 International (https://creativecommons.org/licenses/by/4.0/). Translation by Ernst van Gassen (Arktos AI Lab), made with open models (fix-deepseek-v4-pro, fix-qwen3.5-397b, glossary, madlad-7b, opus-mt, qwen3.6-27b); checked against the original by automated review, and sentences with errors were replaced by another open-model translation; not reviewed by a human; changes were made.

## AFRICAPTION: Kuanzisha Mtindo Mpya wa Kutafsiri Picha kwa Lugha za Kiafrika

Mardiyyah Oduwole, Prince Mireku, Fatimo Adebanjo, Oluwatosin Olajide, Mahi Aminu Aliyu, Jekaterina Novikova

**Taasisi**  
Mardiyyah Oduwole1*  
Prince Mireku1,2*  
Fatimo Adebanjo1†  
Oluwatosin Olajide1† Mahi Aminu Aliyu1,3  
Jekaterina Novikova1‡  
1ML Collective  
2Ashesi University  
3Abubakar Tafawa Balewa University  


## Muhtasari

Utafiti wa Multimodal AI umezingatia sana lugha za hali ya juu, ukizuia maendeleo ya kidemokrasi katika nyanja hiyo. Ili kutatua hili, tunatoa AfriCaption, mfumo kamili wa kuandika maelezo ya picha kwa lugha nyingi katika lugha 20 za Afrika, na michango yetu ni mitatu: (i) mkusanyiko wa data ulioandaliwa uliojengwa kwenye Flickr8k, unaoonyesha vichwa vya habari vilivyopangwa kisemantiki vilivyotengenezwa kupitia mchakato wa uteuzi na tafsiri unaozingatia muktadha; (ii) mtiririko wenye nguvu unaohifadhi muktadha ambao unahakikisha ubora unaoendelea kupitia ukusanyaji wa mifano na ubadilishaji unaoweza kubadilika; na (iii) mfano wa AfriCaption, usanifu wa 0.5B parameter vision-to-text ambao unaunganisha SigLIP na NLLB200 kwa ajili ya uzalishaji wa vichwa vya habari katika lugha zisizowakilishwa ipasavyo. Mfumo huu uliounganishwa unahakikisha ubora endelevu wa data na kuanzisha rasilimali ya kwanza inayoweza kupanuliwa ya kuandika maelezo ya picha kwa lugha za Afrika zisizowakilishwa vya kutosha, ukiweka msingi wa AI ya multimodal yenye ushirikishwaji kamili.

## 1 Utangulizi

Utengano wa kidigitali katika AI ya multimodal ni dhahiri, na maendeleo mengi yamezingatia lugha chache za Kimagharibi zilizochaguliwa, na kuziacha lugha zisizo za Kimagharibi, hasa lugha za Kiafrika, zikiwakilishwa vibaya (Longpre et al., 2024). Uwakilishi mdogo huu unaendeleza mzunguko wa ubaguzi, ambapo mifumo ya kujifunza mashine hushindwa kujumlisha mazingira ya kimataifa na kufanya vibaya kwa wasemaji wa lugha za rasilimali za chini, na kuunda kizuizi kwa maendeleo ya AI ya pamoja.

Seti za data na mifano zote mbili zimekuwa nguzo mbili imara za ujifunzaji wa mashine tangu kuanzishwa kwake, ambapo utendaji wa mfano mzuri hautokani tu na usanifu wake au vigezo vya juu vya mafunzo bali pia na seti ya data ya msingi ambayo umefunzwa juu yake.

Mikusanyiko ya awali ya data kama vile ImageNet (Deng et al., 2009) ilileta mapinduzi katika kuona kwa kompyuta kwa kutoa picha zilizo na maelezo kwa kiwango kikubwa, na kuwezesha maendeleo ya mifano ya kujifunza kwa kina. Vilevile, MS COCO (Lin et al., 2014), Flickr8k (Hodosh et al., 2013), na Visual Genome (Krishna et al., 2016) zilitoa viunganishi mbalimbali vya picha na maandishi, kuwezesha maendeleo katika kazi za lugha ya kuona kama vile maelezo ya picha na kujibu maswali ya kuona. Hata hivyo, seti hizi za data ni za lugha moja kwa kiasi kikubwa, hasa kwa Kiingereza, na kuakisi upendeleo uliopo katika utafiti wa AI (Gebru et al., 2018). Matokeo ya mchanganyiko huu wa lugha ni kushindwa kwa kujumlisha mifano ya AI katika mazingira yasiyo ya Magharibi, kupunguza matumizi yao na uadilifu (Bender et al., 2021).

Kwa lengo hili, tunatanguliza AFRICAPTION: mfumo wa kuelezea picha na seti ya data kwa lugha za Afrika. AFRICAPTION inatoa seti ya data ya jozi za picha na maandishi na mfumo wa kuelezea picha ambao, kwa ziada ya Kiingereza, unajumuisha lugha 20 za Afrika, zikisambaa katika familia kadhaa za lugha na maeneo. Kwa ujuzi wetu, huu ni mfano wa kwanza wa kutoa maelezo ya picha na korasi iliyoratibiwa ya maelezo ya picha ya kiwango hiki iliyojengwa kwa lugha za Afrika. Michango muhimu ya kazi yetu ni pamoja na:

Seti ya data ya AFRICAPTION yenye maelezo ya lugha nyingi mbalimbali: Tunaunda korasi ya maelezo yanayoweza kusomwa na binadamu katika lugha za Afrika zenye utofauti wa lugha, ikijumuisha Igbo, Hausa, Ewe, Yoruba, Luganda, Kinyarwanda, na nyingine zinazojumuisha familia za Afro-Asiatic, lugha za Kiniger-Kongo, na Nilo-Saharan. AFRICAPTION inashughulikia ukosefu wa upatikanaji wa lugha za Afrika zenye rasilimali chache, kutengeneza fursa za mafunzo na kutathmini mifano huku ikihakikisha uwakilishi wa lugha za AI (Sehemu ya 5).

p02-01.png

Picha 1: Mfumo wa mchakato unaobadilika na kuhifadhi muktadha, kuhakikisha ubora wa data wa hali ya juu na ukuaji endelevu.

Mfumo unaohifadhi muktadha: Tunawasilisha mchakato mpya wa kutafsiri maneno ya picha ili kuhakikisha kuwa maneno ya lugha za Afrika yanabaki kuwa sahihi kwa semantiki za picha (Picha 1 na Sehemu 4).

Mfano wa utoaji maelezo ya picha wa AFRICAPTION: Tunawasilisha mfano wa kwanza wa utoaji maelezo ya picha ulioundwa kuzalisha maelezo katika anuwai pana ya lugha za Afrika. Ni wa kwanza kusaidia kuandika maelezo ya picha kwa idadi kubwa ya lugha 20 za Afrika zilizofunikwa katika seti yetu ya data. Mfano huu unaunganisha enkoda ya maono (SIGLIP) na dekoda ya maandishi ya lugha nyingi (NLLB) ili kuzalisha vichwa vya habari katika lugha hizi (Sehemu ya 6).

Kwa kazi hii, tunatumaini kupanua upeo wa utafiti na kufanya AI iwe ya umma, kuhakikisha kuwa teknolojia za kisasa zinafaidisha jamii ya kimataifa badala ya wasemaji wa lugha zenye rasilimali nyingi pekee.

## 2 Kazi Zinazohusiana

Kumekuwa na juhudi za hivi karibuni za kushughulikia uwakilishi mdogo wa lugha mbalimbali katika AI ya multimodal. Mfano mkuu ni mfano wa CLIP wa OpenAI (Radford et al., 2021), ambao unaunganisha maandishi na picha kwa kutumia seti kubwa za data hasa katika lugha za rasilimali za juu kama vile Kiingereza. Ingawa CLIP imeonyesha uwezo wa kushangaza wa kujifunza, inajitahidi kujumlisha katika mazingira mbalimbali ya lugha, hasa kwa lugha zisizowakilishwa, kama zile zinazozungumzwa kote Afrika. Vilevile, mifano ya lugha nyingi kama vile mBERT (Devlin et al., 2019), XLM-R (Conneau et al., 2020), na M2M-100 (Fan et al., 2020; Schwenk et al., 2019; El-Kishky et al., 2019) imeonyesha uwezekano wa kufunza mifumo ya AI katika lugha nyingi, lakini utegemezi wao wa korasi za maandishi ambazo mara nyingi hazijumuishi lugha zenye rasilimali chache husababisha utendaji usio bora kwa lugha za Afrika (Kakwani et al., 2020).

Moja ya juhudi za hivi karibuni za kuziba pengo hili ni AViLaMa (Timu, 2024), mtindo mkubwa wa mafunzo ya awali ya mtazamo wa maandishi ya chanzo wazi unaolenga hasa lugha za Afrika. AViLaMa inaunganisha usimamizi kutoka lugha kadhaa za Afrika, ikiwa ni pamoja na Kiswahili, Hausa, Yoruba, Igbo, Zulu, Shona, Kiarabu, na Kiamhari, pamoja na lugha za Magharibi, kama vile Kiingereza, Kifaransa, na Kireno.

licha ya maendeleo haya, kikwazo kikuu bado kinabaki: seti nyingi za data na mifano hii inazingatia kwa kiasi kikubwa sehemu ndogo ya lugha za Kiafrika zinazozungumzwa sana, mara nyingi ikishindwa kuzingatia lugha zenye rasilimali chache ambazo ni muhimu sawa kwa ajili ya udemokrasia wa AI. Zaidi ya hayo, mifano mingi ya multimodal kimsingi inalenga usawa wa maandishi-maono bila kushughulikia wigo kamili wa utofauti wa lugha za Afrika katika maandishi ya picha na mipangilio mingine ya multimodal. Ingawa seti za data kama Multi30k (Elliott et al., 2016) na CrissCrossed Captions Dataset (CxC) (Parekh et al., 2020) zimepanua uwakilishi wa lugha nyingi, bado hazina ujumuishaji wa kutosha wa lugha za Kiafrika.

Katika kazi yetu, lengo letu ni kuchangia ujumuishaji wa lugha za Afrika katika maendeleo katika uwanja wa multimodal kwa kuanzisha AFRICAPTION, mfano wa kwanza wa maandishi ya picha na seti ya data ambayo inapanua wigo wa lugha na inajumuisha lugha 20 za Afrika. Hii inahakikisha uwakilishi wa pana, hasa kwa lugha ambazo hazijawakilishwa vya kutosha. Tofauti na juhudi zilizopita ambazo zinalenga tu kwenye usawa wa maandishi-maono, seti yetu ya data inaunganisha maandishi na picha kutoka kwa seti ya data inayojulikana ya Flickr8k (Hodosh et al., 2013), na mfano wetu unaunganisha SigLIP's (Zhai et al., 2023) vision encoder na NLLB's decoder (Costa-Jussà et al., 2022), kutoa rasilimali tajiri zaidi ya multimodal. Pia tunatoa kipaumbele na ujumuishaji wa lugha kwa kuhakikisha vichwa vya habari vinahusiana na muktadha wa kila lugha, kukuza mwingiliano na makundi mbalimbali ya lugha. Lengo letu ni kurahisisha utafiti katika lugha nyingi za AI kwa lugha zenye rasilimali chache na kuwezesha mifano kujumlisha vizuri zaidi katika lugha tofauti, kuchangia mazingira ya AI ya kimataifa yenye ujumuishaji zaidi.

## 3 Usuli

Afrika ni mojawapo ya maeneo yenye lugha nyingi zaidi ulimwenguni. Makadirio yanaonyesha kwamba bara hilo lina lugha tofauti 1,500 hadi 2,000 (Simons na Fennig, 2022)<sup>1</sup>. Lugha hizi zinajumuisha familia kuu kadhaa, zikiwemo za Kiniger-Kongo, Kiafro-Asia, Kinilo-Sahara, na Khoisan, na zinaonyesha aina mbalimbali za miundo ya kimofolojia. Katika lugha nyingi za Afrika, hasa katika familia za lugha za Kiafrika-Kiasia na Kinigeria-Kikongo, muundo wa maneno unaweza kuwa mgumu sana.

Lugha nyingi za Afrika hazipo katika korasi licha ya kuwa zinazungumzwa na makumi ya mamilioni ya watu na hii imesababisha changamoto ya pengo kubwa katika rasilimali za ujifunzaji wa mashine (ML). Kwa mfano, wakati lugha kama Yoruba, Hausa, na Igbo, ambazo kwa pamoja zina idadi ya wasemaji wa takriban milioni 20 hadi 50, zimejumuishwa katika baadhi ya seti za data za ML, idadi kubwa ya lugha za Afrika zinapata umakini mdogo au hakuna kabisa (Toure, 2025; EqualyzAI, 2025).

## 3.1 Madhara ya Upotoshaji

Uwakilishi mdogo wa lugha za Afrika katika seti za data na mifano ya ML una athari kubwa za kiufundi na kijamii. Kutokana na mtazamo wa kiufundi, mifano iliyofundishwa hasa katika lugha zenye rasilimali nyingi hushindwa kujumlisha miundo ya kisarufi ya kipekee na mazingira yanayopatikana katika lugha nyingi za Afrika. Hii inaweza kusababisha utendaji duni, tafsiri mbaya ya misemo ya lugha, na hatimaye, matokeo yasiyo sahihi wakati mifano hii inatumika katika mazingira ya ulimwengu halisi. Tatizo hili linasababishwa na utata wa mofolojia wa lugha nyingi za Afrika, ambazo zinahitaji mifano ya lugha iliyoundwa ambayo inaweza kukamata nuances za kugeuza na tofauti za toni (Kandybowicz et al., 2018). Hata hivyo, madhara hayo yanazidi kwa mbali kasoro za kiufundi. Wakati lugha zinazosemwa na mamilioni zinapotengwa katika utafiti wa AI, wasemaji wa lugha hizo hawafaidiki na tekinolojia ya kisasa.

## 4 Mfumo wa Kuhifadhi Muktadha

Mfumo wa kujitolea na wa kuaminika wa kupata takwimu za ubora katika muktadha wa NLP ya Afrika ni mada ambayo haijachunguzwa sana. Hii ni matokeo ya baadhi ya MTs kufanya vizuri zaidi katika lugha fulani na vibaya katika nyingine. Kwa lengo hili, tunaweka mstari wa mchakato rahisi na wenye ufanisi (Picha 1) unaohakikisha ubora wa data na sasisho endelevu kupitia njia ya kuunganisha na kubadilisha mifumo.

Tunaanza kwa kutumia seti ya data ya Flickr8k (Hodosh et al., 2013) kama pembejeo kwa mifano kadhaa ya tafsiri ya mashine (MT) inayopatikana kwa umma na kujenga mtiririko wa ensembles ambapo kila mfano una uwezo wa kutafsiri angalau lugha moja ya Kiafrika. Tunazalisha na kutathmini ufanano kati ya upachikaji kwa kutumia BERT isiyo na lugha maalum (LaBSE) (Feng et al., 2020), ikilinganishwa na njia nyingine kama vile tafsiri nyuma kutoka lugha lengwa hadi Kiingereza, inapunguza hitaji la rasilimali ghali za kihesabu.

Kwa lugha zinazowekwa na mifano mingi, tunapima ufanano wa kosini kati ya tafsiri zao na kutunza toleo lenye alama ya juu zaidi katika seti ya data ya mwisho. Ili kuhakikisha ubora unaendelea, tunatangaza mfumo wa kubadilisha wa kasi: wakati mifano mpya inapozidi ile ya zamani, yaani, kutoa alama za ufanano za juu, tafsiri zinazolingana hubadilishwa kwa mujibu wake. Ujuzi wa mbinu yetu upo katika unyumbufu wa mfumo wetu, ambao unaruhusu kubadilisha tafsiri za lugha lengwa wakati mifano yenye utendaji bora inapatikana, kuhakikisha uboreshaji endelevu bila kuzidi usahihi wa data.

Kama hatua ya mwisho ili kuhakikisha ubora wa seti ya data, tulitumia vichujio vya heuristiki kuchuja tafsiri zinazoshuku. Tukihamasishwa na kazi ya awali juu ya transformer ya maandishi-kwa-maandishi yaliyounwa (Raffel et al., 2020) na kazi ya kutengeneza vichujio vya heuristiki kupitia ukaguzi wa data (Penedo et al., 2025), tumetengeneza mifumo ya kuchagua tafsiri zinazokaribia usahihi. Tunatekeleza njia ya ukaguzi wa mkono na kuondoa tafsiri zinazoshuka chini ya kiwango kilichowekwa. Kutokana na uchunguzi katika lugha zilizotafsiriwa, tathmini ya kibinadamu katika sampuli ilionyesha tafsiri ambazo zinaelezea kwa usahihi picha bila kupoteza muktadha, zilikuwa na alama za ulinganifu wa cosine juu ya 0.53. Kisha tulitumia hii kama kiwango cha kuchagua tafsiri bora.

p04-01.png

Jedwali 1: Ulinganisho wa datazenzi za picha na maandishi za lugha nyingi kuhusu ufikio wa lugha za Afrika. AFRICAPTION (Yetu) ndiyo datazenzi pekee inayounga mkono wazi lugha 20 za Afrika, ikitoa ufikio mpana kuliko viwango vilivyopo.

Kwa seti yetu ya data, mkusanyiko wa mwisho D unajumuisha tafsiri t ambapo alama ya mfanano d(t) ipo katika kipindi [0.53, 0.98]:

p04-02.png

Njia hii inaruhusu uhakiki wa ubora wa data hata kwa lugha ambazo zina ufikiaji mdogo wa watafiti wa binadamu, jambo ambalo ni muhimu sana katika kuunda seti za data za lugha ambazo hazijawakilishwa vya kutosha na zina rasilimali chache.

## 5 Seti ya Data ya AFRICAPTION

## 5.1 Uchaguzi wa Data na Tafsiri

Flickr8k dataset, ambayo inajumuisha picha 8,000, kila moja ikiambatana na vichwa vya habari vitano vilivyotengenezwa na binadamu, ilichaguliwa hasa kwa sababu ya vichwa vya habari vyake vikali baada ya tathmini ya binadamu ya sampuli chache.

Chaguo la Maelezo Ili kupunguza seti ya data hadi kiwango cha chini zaidi, maelezo moja yalipaswa kuchaguliwa kati ya matano ili kuwakilisha picha moja. Tunadhani kwamba maelezo bora yatakuwa na mifanano ya maana wakati yanapolinganishwa na kila mmoja. Tunahesabu alama ya mfanano wa kosini kati ya jozi zote za maelezo, na maelezo yenye alama ya juu zaidi yanachaguliwa ili kuepuka upendeleo unaoweza kuwepo katika njia yoyote ya uchaguzi mmoja. Ili kuhakikisha uhifadhi wa muktadha, ambao ni muhimu kwa kazi za lugha nyingi, tunatumia mfano wa Sentence-BERT uliofunzwa kutoka kwa transformer ya sentensi (Reimers na Gurevych, 2019) ili kuzalisha uwakilishi wa vector wa vichwa vya habari.

Mchakato wa Tafsiri Ukizingatia uwezo wa mtafsiri binafsi wa matafsiri ya mashine mengi, tulifanya majaribio na mifano ya hali ya juu (SoTA) inayounga mkono lugha za Afrika, ambayo imethibitishwa na fasihi kuwa na utendaji sawa. Jaribio letu lilitumia NLLB200 (Team et al., 2022), M2M100 (Fan et al., 2020) na Azure Translate (Microsoft, 2023), ambapo miwili ya kwanza ni mifano inayopatikana kwa umma.

## 5.2 Uhakika wa Ubora

Ili kutathmini ubora wa tafsiri katika AFRICAPTION, tulitumia njia mbili: (1) tathmini ya kiotomatiki ya kufanana kwa kutumia mbinu ya kutafsiri tena na (2) tathmini ya kibinadamu ili kuhakikisha uaminifu wa muktadha.

Tathmini Otomatiki Mchakato wa otomatiki ulitumia mkakati wa kutafsiri nyuma kwa kutumia mfano wa MT wa NLLB200 (Team et al., 2022). Tulitafsiri maelezo kutoka Kiingereza hadi lugha lengwa, kisha tukayatafsiri tena kurejea Kiingereza. Alama ya mfanano wa kosine kati ya maelezo ya awali na maelezo yaliyotafsiriwa nyuma ilikokotolewa kati ya upachikaji wa maelezo ya awali na yale yaliyotafsiriwa. Ili kuhifadhi muktadha, upachikaji ulitengenezwa kwa kutumia mfano wa Sentence-BERT kama ilivyoelezwa katika mchakato wetu wa uteuzi wa maelezo 5.1.

Tathmini ya Binadamu Ili kuzidi tathmini ya kiotomatiki, tulifanya utafiti wa tathmini ya binadamu katika lugha nne: Yoruba, Igbo, Hausa, na Ewe. Tulichagua lugha hizi kulingana na ukaribu na jamii ambapo lugha hizi zinazungumzwa na kufunika mchanganyiko wa hali za rasilimali kubwa dhidi ya ndogo. Lugha za Yoruba na Hausa huzungumzwa sana na zina msaada mzuri wa MT (tulitumia Azure na NLLB kwa lugha ya Yoruba, NLLB kwa lugha ya Hausa), wakati lugha za Igbo na Ewe zina msaada mdogo (zote mbili zilitumia NLLB; lugha ya Ewe hasa ina rasilimali chache).

Tulikusanya majibu kutoka kwa wasemaji asilia wa lugha hizi. Kwa jumla, viwango 102 vya Yoruba, 38 vya Igbo, 37 vya Hausa, na 2 vya Ewe vilikusanywa. Tuliondoa hesabu ndogo ya majibu ambayo kwa wazi hayakuwa sahihi (e.g., waliohojiwa walitoa majibu yote ya 1 au yote 10 bila ugeugeu, ambayo tulishuku hayakuwa ya kweli).

## 5.3 Matokeo

Jedwali 2 linaonyesha juhuzi zetu za kutathmini tafsiri za kiotomatiki kwa kutumia BLEU, ambazo ni vipimo vinavyotumika kwa kawaida katika MT (Papineni et al., 2002; Popović, 2015). Ingawa vigezo hivi vinaonyesha mwelekeo mpana wa ubora, tunaona tofauti kubwa katika ubora wa tafsiri katika lugha mbalimbali tunapopima kwa kutumia BLEU (baadhi ya lugha zinapata alama za juu wakati zingine zinabaki chini). Kipengele muhimu ni kwamba mifumo mingi ya tafsari ya mashine inafanya kazi vizuri zaidi katika mwelekeo wa mbele (Eng → lengo) kuliko katika mwelekeo wa nyuma (lengo → Eng). Kwa hiyo, mbinu yetu ya kutafsiri nyuma inaweza kutoa alama za chini sana, hasa kwa lugha ambazo ni ngumu kimaumbo au zenye rasilimali chache sana (Graham et al., 2019). Kwa hiyo tunaongeza BLEU na ukaguzi wa ulinganifu wa semantiki na tathmini za binadamu kwa tathmini thabiti zaidi ya ubora.

p05-01.png

Jedwali 2: Matokeo ya BLEU kwa dataset ya AfriCaption katika lugha 20 za Afrika. Vitambulisho vya lugha vinafuata viwango vya ISO 639-3.

Uchambuzi wa tathmini ya binadamu Tuligundua kwamba lugha ya Yoruba ina ubora wa juu zaidi wa tafsiri kulingana na tathmini ya binadamu, huku lugha ya Hausa ikiwa mbaya zaidi, na lugha za Igbo na Ewe zikiwa kati (Kielelezo 3, kushoto). Mkengeuko wa wastani wa alama ulikuwa takriban 2.5-3.0 kwa wote, ukionyesha tofauti kubwa ya maoni au ubora unaochangamka kwenye maelezo mbalimbali.

Yoruba ilionyesha usawa wa juu zaidi, na wastani wa ICC wa 0.68 (makubaliano ya wastani). Igbo na Hausa zilionyesha makubaliano ya chini, na ICCs ya 0.52 na 0.41, mtawalia. Upatanifu wa kategoria uliakisi mielekeo ya ICC. Yoruba ilikiza kappa ya Fleiss κ = 0.32 (ya wastani), wakati Igbo na Hausa walipata κ = 0.32 na κ = 0.32, mtawalia.

Upatanifu wa wastani kwa Kiyoruba unalingana na misururu yake thabiti ya tafsiri ya mashine (MT) (NLLB na Azure Translate) na usahili wa kisintaksia. Kwa mfano, maneno "red-seated swing" yalitafsiriwa kwa urahisi kama "ìyípadà ìjókòó pupa" (Yoruba), na kupokea asilimia 78 ya alama nzuri. Kinyume chake, upatanifu mdogo wa Kihausa unahusiana na makosa ya kisarufi (k.m., "kayaks" ikitafsiriwa vibaya kama "teku," neno la jumla kwa "bahari") na data zoezi finyu za MT (Costa-Jussa et al., 2022). Alama za bimodal za Kiigbo huenda zikatokana na utunzi hafifu wa misemo ya nahau, kama vile "taking a swing" iliyotafsiriwa neno kwa neno kama "ewere swing" (Kiigbo), ambayo 41% ya wakadiriaji waliiona kuwa ya Ubora Hafifu.

Tafsiri ya Yoruba ilitafsiri vibaya "kuchukua swing"; idiom ngumu, inayosababisha mkanganyiko. Vilevile katika lugha ya Hausa, "Watu watatu wanashiriki katika kupanda mlima." ilipata wastani wa chini wa 4.4; tafsiri ya lugha ya Hausa inaonekana kupoteza wazo la "kupanda mlima" (labda kwa tafsiri halisi kwa njia ya ajabu). Kwa upande mwingine, wachunguzi wa lugha ya Hausa waliipa alama 8.6 kwa wastani kwa "Wanawake wakitembea barabarani.", ikionyesha kwamba maelezo rahisi yalishughulikiwa vizuri. Lugha ya Kiigbo ilionyesha mwelekeo uliogawanyika: baadhi ya vichwa vya habari vilipewa alama ya juu sana (∼8.0-8.3) lakini vichache vilipewa alama ya chini (∼4.6-5.4). Hilo ladokeza Igbo MT nyakati nyingine ilitokeza matokeo mazuri na nyakati nyingine kushindwa, labda kwa sababu ya habari za mafunzo zisizopatana kuhusu msamiati fulani. Takwimu za Kiewe ni chache mno kuweza kutoa hitimisho la uhakika, lakini cha kushangaza, wachunguzi wawili wa Kiewe hawakukubaliana juu ya vitu vingi (mmoja alitoa alama ya chini kuliko mwingine), jambo linaloashiria kutokuwa na uhakika au pengine tofauti katika lahaja. Tathmini ya binadamu iliyofanywa inathibitisha kuwa maelezo yaliyotafsiriwa na mashine ya AFRICAPTION kwa ujumla yanaeleweka na yanafaa kwa muktadha, ingawa hayana makosa. Wanatoa eneo la majaribio halisi: mifano iliyofundishwa au kutathmini dhidi ya maneno haya itakutana na "kelele" au makosa kama ilivyothibitishwa katika pato la mfano wetu.

## 6 Mfumo wa AFRICAPTION

Mfumo wa AFRICAPTION ni mfumo wa encoder ya maono-decoder ya maandishi unaochanganya encoder ya maono iliyofundishwa awali na decoder ya mfumo wa lugha wa mfuatano-kwa-mfuatano uliofundishwa awali (Picha 2), uliobuniwa hasa kwa ajili ya kuandika maelezo ya picha kwa lugha nyingi katika lugha za Afrika zenye rasilimali chache. Kwa kuzingatia picha ya ingizo na msimbo wa lugha ulioagizwa, AFRICAPTION huzalisha maelezo kwa njia ya autoregressive, ikitoa maandishi katika lugha lengwa iliyobainishwa. Mfumo wetu una uwezo wa kuzalisha maelezo katika lugha za Kiafrika hadi 20 zilizoorodheshwa katika Sehemu 5, hivyo kukidhi pengo muhimu katika kuandika maelezo ya picha kwa lugha zenye rasilimali chini. AFRICAPTION ina vipengele vitatu: SigLIP's Vision Encoder, NLLB Decoder na linear projector.

## 6.1 Encoder

Kwa kisimbuzi chetu cha picha, tunatumia lahaja ya lugha nyingi inayopatikana kwa umma ya kisimbuzi cha picha cha SigLIP (Zhai et al., 2023), ambacho kimeundwa kusaidia lugha nyingi. Mfumo huu hutumia hasara ya sigmoid badala ya hasara ya softmax kwa mafunzo ya awali ya picha na jozi za maandishi kwa mlinganyo, na kuonyesha utendaji wa hali ya sota, hasa ikizingatiwa ukubwa wake mdogo.

p06-01.png

Jedwali 3: Ubora wa tafsiri katika lugha mbalimbali uliopimwa kwa kutumia alama za BLEU na ChrF++. Nambari za lugha (mfano, amh kwa ajili ya Kiamhari, afr kwa ajili ya Kiafrikana, nk.) zinafuata viwango vya ISO 639-3. Ufafanuzi kamili wa lugha umetolewa katika Kiunganishi 6.

p06-02.png

Kielelezo 2: Muundo wa mfano wa AFRICAPTION.

## 6.2 Decoder

Kwa decoder yetu ya maandishi, tunatumia checkpoint ya NLLB (Costa-Jussà et al., 2022) inayopatikana kwa umma, ambayo inajumuisha lugha 200 zinazozungumzwa duniani (20 ambazo AFRICAPTION inazilenga). Katika mpangilio wetu, kifumbuzi cha NLLB huzalisha mfuatano wa vipashio msingi vya wordpiece vinavyotegemea sifa za kuona zilizochukuliwa na kisimbuzi cha SigLIP. Decoder ya NLLB huzalisha matokeo ya mfululizo na hutumia utaratibu wa masking wa tahadhari ambao unazuia kila ishara iliyozalishwa kuhudhuria tu ishara zilizozalishwa hapo awali, na hivyo kuhakikisha mchakato wa kizazi cha autoregressive. Tokenizer ya NLLB inashughulikia tokenization maalum ya lugha.

## 6.3 Muunganisho wa Vision-Encoder-Text-Decoder

Encoderi ya picha na decoderi ya maandishi zimeunganishwa kwa kutumia toleo lililobadilishwa la darasa la VisionEncoderDecoderModel la Hugging Face. Vipengele vya kuona vinavyozalishwa na kisimbuzi hupangwa kwa mstari ili kuendana na ukubwa uliofichwa wa kifumbuzi, kuhakikisha upatanifu wakati wa kutekeleza usikivu mtambuka wa kisimbuzi-kifumbuzi. Wakati wa mafunzo, mfumo unatayarisha ingizo la decoderi kwa kusogeza mlolongo wa lengo kulia—kuhakikisha kwamba kila tokeni ya pato inazingatia tu tokeni zinazotangulia, kama inavyohitajika katika kujifunza kutoka mlolongo hadi mlolongo. Hatimaye, tabaka la mstari la lm_head linatumika kuelekeza hali fiche za kifumbuzi hadi ukubwa wa msamiati, na utendakazi wa softmax hutoa usambazaji wa uwezekano juu ya vipashio msingi vya lengo. Muundo huu unaruhusu makiniko mtambuka bila mshono kati ya kisimbuzi na kifumbuzi na mafunzo ya mwisho-hadi-mwisho, na ni muhimu kwa kazi yetu ya kuchagua, uwekaji maelezo kwenye picha.

## 6.4 Mafunzo

Mafunzo ya AFRICAPTION yanafuata mbinu ya mafunzo ya kurekebisha kwa hatua mbili, ambayo tunaielezea kwa undani katika sehemu hii.

Hatua ya 0: Tabaka la uteuzi kabla ya mafunzo Kwanza, tunachukua vituo vya ukaguzi vilivyopo kwa umma vya mifano ya mafunzo ya awali na kuviunganisha kwa kutumia darasa la Hugging Face Vision-Encoder-TextDecoder ili kujumuisha LM Head katika safu ya mwisho ya NLLB decoder (Costa-Jussà et al., 2022). Tunafunza tabaka la mwisho la mfumo wa encoder ya picha pamoja na tabaka la upanuzi wa mstari kwa lengo la kulinganisha modaliti za picha na maandishi. SigLIP (Zhai et al., 2023) kwa kawaida hutumia mfano wa lugha ya encoder; hata hivyo, mifano mingi ya lugha yenye uwezo wa kutafsiri lugha za Kiafrika ni ama transformers za decoder tu au mifano ya lugha ya encoder-decoder. Tunachagua decoder ya NLLB, kwani ina uwezo mzuri wa kutafsiri lugha za Afrika ikilinganishwa na mifumo mingine ya lugha ya nchi nyingi. Tunafunza kwa epoki 40, tukitumia lr ya 2.0e-5 na ukubwa wa batch wa 16 kwenye GPU ya L4.

Hatua ya 1: Mafunzo ya Awali ya Multimodal Katika hatua hii, tunafunza awali modeli inayotokana na Hatua ya 1 kwa kazi ya kuandika maelezo ya picha. Lengo ni kuwa na modeli ambayo imepata ujuzi wa kuandika maelezo ya picha na kuweza kuzalisha maelezo sahihi ya picha katika lugha 20 za Afrika. Hatugandishi tabaka lolote katika mifano yetu kama tulivyofanya katika hatua ya kwanza. Ni desturi ya kawaida kuacha encoder ya picha ikiwa imefungwa wakati wa hatua hii kutokana na uchunguzi katika LiT [132], ambao unaripoti kuwa urekebishaji wa multimodal wa encoder za picha zilizofunzwa awali unapunguza maonyesho yao. Utafiti kama CapPa (Tschannen et al., 2023) na (Wan et al., 2024) umethibitisha kuwa kazi za kutoa maelezo zinaweza kutoa ishara muhimu kwa encoder za picha, zikiwawezesha kujifunza uwezo wa kuelewa nafasi na uhusiano ambao mifano ya kulinganisha kama CLIP au SigLIP kwa kawaida haina. Kwa hiyo, hatugandishi kisimbuzi cha picha. Tunatumia ongezeko la polepole la mstari kwa kiwango chetu cha kujifunza na kushuka kwa mzizi wa kinyume baada ya hatua ya kuanzishwa, ambayo inasaidia kwanza kusaidia mafunzo (kupitia kuanzishwa) na kisha kudumisha kiwango cha kujifunza kinachopungua polepole ili kuruhusu mfano kujifunza vigezo vyake kwa muda. Tunafunza kwa epoki 30 tukitumia lr ya 2.0e-5 na ukubwa wa batch wa 16 kwenye GPU ya L4.

## 6.5 Matokeo na Uchambuzi

Mfumo ulionyesha uboreshaji thabiti katika vipindi vya mafunzo, kama ilivyothibitishwa na kupungua kwa hatua kwa hatua kwa makosa ya mafunzo na makosa ya uthibitishaji, ikionyesha uboreshaji wa jumla wa ujasiri wa mfumo na uwezo wake wa ujumuishaji.

p07-01.png

Jedwali 4: Ulinganisho wa utendaji kati ya Pangea na AFRICAPTION kwa lugha.

Jedwali 4 linaonyesha ulinganisho wa utendaji kati ya mfumo wa AFRICAPTION na mfumo wa Pangea, mfumo wa hali ya sanaa, wenye uzito wazi, wa lugha nyingi na wa multimodal, katika vipimo vya BLEU, CIDEr, na SPICE. Jedwali 5 linaonyesha matokeo ya mifano yetu na kwa ufanisi inachukua muktadha wa picha na kuzalisha sentensi kamili. Katika baadhi ya matukio, inazalisha maneno yanayofanana kimaana na yale yaliyo katika maelezo ya ukweli halisi, huku katika mengine, ikiacha neno moja au mawili ndani ya maelezo hayo. Kwa tafsiri ya Kiingereza, tunasisitiza maneno yaliyokosewa au yasiyohusiana kwa rangi nyekundu, ikionyesha kwamba hayaendani na picha au maelezo ya ukweli wa msingi. Maneno yanayofanana kimuktadha kama vile tofauti za njeo za kitenzi (k.mf., kitenzi cha njeo ya sasa katika ukweli msingi kikitokea katika njeo ya wakati uliopita katika matokeo ya mfano) yamewekwa alama ya rangi ya njano ili kuonyesha ulinganifu wao wa karibu katika maana.

## 7 Mjadala

Matokeo yetu yanaonyesha kuwa mfano huu una uwezo wa kuzalisha maelezo ya picha katika lugha mbalimbali za Afrika, na kufikia matokeo yenye ubora wa juu katika baadhi ya kesi huku ukikabiliwa na changamoto katika zingine. Inazidi kwa uthabiti mfano wa Pangea katika lugha mbili zinazopishana; tazama jedwali la kina katika Jedwali 4. Hata hivyo, utendaji bado unatofautiana, na kuonyesha vikwazo vya jumla katika zana zilizopo kwa ajili ya usindikaji wa lugha za Kiafrika. Magunduzi haya yanakazia uhitaji unaoendelea wa mifumo imara zaidi ya lugha AI, hususani kwa mazingira yasiyo na vifaa vya kutosha.

Sababu kuu inayochangia tofauti hii ni uwakilishi usio sawa wa lugha za Afrika katika mifano ya sasa ya "lugha nyingi" ya MT. Lugha kama vile Hausa na Yoruba, ambazo zina uwepo mkali zaidi wa kidijitali na huenda ziliwakilishwa vizuri zaidi katika data za mafunzo, zilitoa matokeo bora ikilinganishwa na lugha kama vile Ewe au Dinka. Hii inaonyesha kwamba si lugha zote za Afrika zinafaidika sawa na mifano kama hiyo, na kuimarisha haja ya seti za data za mafunzo zinazojumuisha zaidi na zilizo na uwiano. Hii inaweka swali muhimu: tunaweza kutengeneza tafsiri bora zaidi kwa kutumia lugha zinazohusiana karibu? Kwa mfano, utendaji imara katika Luganda, lugha ya Bantu, unaashiria uwezo wa kuboresha maneno ya maelezo kwa lugha nyingine za Bantu kama Zulu au Xhosa ikiwa zitapanuliwa hadi lugha hizo. Seti yetu ya data inatoa kiwango cha kurejelea kwa uchunguzi kama huo, ikitoa msingi wa kujaribu mifano ya MT iliyorekebishwa kwa kina katika shughuli za kuandika maneno ya maelezo katika lugha mbalimbali za Afrika.

## 8 Hitimisho

Tumeanzisha AFRICAPTION, familia ya muundo wa lugha nyingi unaozalisha maelezo ya picha katika lugha 20 za Afrika na seti ya data inayojumuisha sampuli 8k za picha-maandishi katika lugha 20 za Afrika na Kiingereza. Pamoja, mfano na seti ya data inashughulikia tatizo la kutengwa kwa lugha za Afrika katika uwanja wa lugha ya kuona, kuweka msingi kwa ujumuishaji mpana katika AI ya multimodal. AfriCaption inafanya kazi kama msingi wa utafiti wa baadaye katika uandishi wa maelezo ya picha ya lugha nyingi na kujifunza kwa kimuungano. Tunafanya seti yetu ya data na modeli zipatikane hadharani kwenye Hugging Face na tunatumaini kwamba hili linachochea uundaji wa modeli zaidi za AI jumuishi zinazoweza kuelewa na kuandika maelezo ya picha katika lugha zinazozungumzwa na jamii mbalimbali barani Afrika.

Kuelekea mbele, tuna mpango wa kutumia mbinu ya ushirikiano, sawa na Masakhane, kuboresha na kuthibitisha vichwa vya habari. Pia tunatetea ujumuishaji wa picha na maelezo maalumu ya kitamaduni ili kuhakikisha kuwa mifano inaendana na mazingira mbalimbali ya Afrika. Hatimaye, AFRICaption ni hatua muhimu kuelekea kuziba pengo la rasilimali za namna mbalimbali na kukuza mifumo ya AI yenye usawa na lugha nyingi.

## 9 Mapungufu

Wakati AFRICAPTION kwa kiasi kikubwa inakuza ujumuishaji wa lugha nyingi za AI, pia inaonyesha pengo la mfumo katika utafiti wa lugha za rasilimali ndogo. Ubora wa tafsiri unabaki kuwa usio sawa, kwa mfano, Yoruba inafanya vizuri zaidi kuliko lugha kama Hausa, Ewe, au Dinka kutokana na uwakilishi wa kidijitali unaotia nguvu, na vipimo vya kawaida vya tathmini ya tafsiri ya nyuma (k.m., BLEU) mara nyingi havipati mienendo ya maana katika lugha zenye umbo gumu. Zaidi ya hayo, ushiriki mdogo wa jamii katika tathmini ya binadamu unaweza kushindwa kugundua makosa yasiyo ya wazi yenye mienendo ya kitamaduni.

Mbali na upungufu huu wa mbinu, kazi hii pia inakosa ufahamu wa kitamaduni. Ingawa dataset na mifano yetu inawakilisha hatua kuelekea kuwezesha maelezo ya picha katika lugha za Kiafrika kwa ajili ya mazungumzo ya msingi ya kila siku, bado hawajaweza kukamata muktadha wa kina wa kitamaduni ulio ndani ya matumizi ya lugha, kama vile misemo, kanuni za kijamii, au marejeo maalum ya kitamaduni. Marudio ya baadaye ya kazi hii yatanufaika kutokana na uunganishaji wenye nguvu zaidi wa mitazamo ya kitamaduni, yakihakikisha kwamba maelezo yanaakisi si tu usahihi wa lugha bali pia uhalisi wa maisha ya jamii za Kiafrika.

## Maelezo

* Mchango sawa.

† Mchango sawa.

‡ Msimamizi.

1 Ethnologue inaripoti idadi sawa, ingawa idadi inatofautiana kulingana na utafiti mpya.

## Marejeo

Emily M. Bender, Timnit Gebru, Angelina McMillanMajor, and Shmargaret Shmitchell. 2021. On the dangers of stochastic parrots: Can language models be too big? . In Proceedings of the 2021 ACM Conference on Fairness, Accountability, and Transparency, FAccT '21, page 610-623, New York, NY, USA. Association for Computing Machinery.

Alexis Conneau, Kartikay Khandelwal, Naman Goyal, Vishrav Chaudhary, Guillaume Wenzek, Francisco Guzmán, Edouard Grave, Myle Ott, Luke Zettlemoyer, and Veselin Stoyanov. 2020. Unsupervised cross-lingual representation learning at scale. Preprint, arXiv:1911.02116.

Marta R Costa-Jussà, James Cross, OnurÇelebi, Maha Elbayad, Kenneth Heafield, Kevin Heffernan, Elahe Kalbassi, Janice Lam, Daniel Licht, Jean Maillard, and 1 others. 2022. No language left behind: Scaling human-centered machine translation. arXiv preprint arXiv:2207.04672.

Jia Deng, Wei Dong, Richard Socher, Li-Jia Li, Kai Li, and Li Fei-Fei. 2009. Imagenet: A large-scale hierarchical image database. In 2009 IEEE Conference on Computer Vision and Pattern Recognition, pages 248-255.

Jacob Devlin, Ming-Wei Chang, Kenton Lee, and Kristina Toutanova. 2019. BERT: Pre-training of deep bidirectional transformers for language understanding. In Proceedings of the 2019 Conference of the North American Chapter of the Association for Computational Linguistics: Human Language Technologies, Volume 1 (Long and Short Papers), pages 4171-4186. Association for Computational Linguistics.

Ahmed El-Kishky, Vishrav Chaudhary, Francisco Guzman, and Philipp Koehn. 2019. A massive collection of cross-lingual web-document pairs. arXiv preprint arXiv:1911.06154.

Desmond Elliott, Stella Frank, Khalil Sima'an, and Lucia Specia. 2016. Multi30k: Multilingual english-german image descriptions. CoRR, abs/1605.00459.

EqualyzAI. 2025. Training language models (llms) for low-resource african languages.

Angela Fan, Shruti Bhosale, Holger Schwenk, Zhiyi Ma, Ahmed El-Kishky, Siddharth Goyal, Mandeep Baines, Onur Celebi, Guillaume Wenzek, Vishrav Chaudhary, Naman Goyal, Tom Birch, Vitaliy Liptchinsky, Sergey Edunov, Edouard Grave, Michael Auli, and Armand Joulin. 2020. Beyond english-centric multilingual machine translation. Preprint, arXiv:2010.11125.

Fangxiaoyu Feng, Yinfei Yang, Daniel Cer, Naveen Arivazhagan, and Wei Wang. 2020. Language-agnostic bert sentence embedding. arXiv preprint arXiv:2007.01852.

Timnit Gebru, Jamie Morgenstern, Briana Vecchione, Jennifer Wortman Vaughan, Hanna M. Wallach, Hal Daumé III, and Kate Crawford. 2018. Datasheets for datasets. CoRR, abs/1803.09010.

Yvette Graham, Barry Haddow, and Philipp Koehn. 2019. Translationese in machine translation evaluation. Preprint, arXiv:1906.09833.

Micah Hodosh, Peter Young, and Julia Hockenmaier. 2013. Framing image description as a ranking task: Data, models and evaluation metrics. Journal of Artificial Intelligence Research, 47:853-899.

Divyanshu Kakwani, Anoop Kunchukuttan, Satish Golla, Gokul N.C., Avik Bhattacharyya, Mitesh M. Khapra, and Pratyush Kumar. 2020. Indicnlpsuite: Monolingual corpora, evaluation benchmarks and pre-trained multilingual language models for indian languages. In Findings of the Association for Computational Linguistics: EMNLP 2020, pages 4948-4961, Online. Association for Computational Linguistics.

Jason Kandybowicz, Travis Major, Harold Torrence, and Philip T Duncan. 2018. African linguistics on the prairie: Selected papers from the 45th Annual Conference on African Linguistics. Language Science Press.

Ranjay Krishna, Yuke Zhu, Oliver Groth, Justin Johnson, Kenji Hata, Joshua Kravitz, Stephanie Chen, Yannis Kalantidis, Li-Jia Li, David A. Shamma, Michael S. Bernstein, and Li Fei-Fei. 2016. Visual genome: Connecting language and vision using crowdsourced dense image annotations. CoRR, abs/1602.07332.

Xirong Li, Chaoxi Xu, Xiaoxu Wang, Weiyu Lan, Zhengxiong Jia, Gang Yang, and Jieping Xu. 2019. Coco-cn for cross-lingual image tagging, captioning and retrieval. Preprint, arXiv:1805.08661.

Tsung-Yi Lin, Michael Maire, Serge J. Belongie, Lubomir D. Bourdev, Ross B. Girshick, James Hays, Pietro Perona, Deva Ramanan, Piotr Dollár, and C. Lawrence Zitnick. 2014. Microsoft COCO: common objects in context. CoRR, abs/1405.0312.

Shayne Longpre, Nikhil Singh, Manuel Cherep, Kushagra Tiwary, Joanna Materzynska, William Brannon, Robert Mahari, Naana Obeng-Marnu, Manan Dey, Mohammed Hamdy, and 1 others. 2024. Bridging the data provenance gap across text, speech and video. arXiv preprint arXiv:2412.17847.

Microsoft. 2023. Azure translator. Accessed: 2024-03-22.

Youssef Mohamed, Runjia Li, Ibrahim Said Ahmad, Kilichbek Haydarov, Philip Torr, Kenneth Ward Church, and Mohamed Elhoseiny. 2024. No culture left behind: Artelingo-28, a benchmark of wikiart with captions in 28 languages. Preprint, arXiv:2411.03769.

Kishore Papineni, Salim Roukos, Todd Ward, and WeiJing Zhu. 2002. Bleu: a method for automatic evaluation of machine translation. In Annual Meeting of the Association for Computational Linguistics.

Zarana Parekh, Jason Baldridge, Daniel Cer, Austin Waters, and Yinfei Yang. 2020. Crisscrossed captions: Extended intramodal and intermodal semantic similarity judgments for MS-COCO. CoRR, abs/2004.15020.

Guilherme Penedo, Hynek Kydlíček, Anton Lozhkov, Margaret Mitchell, Colin A Raffel, Leandro Von Werra, Thomas Wolf, and 1 others. 2025. The fineweb datasets: Decanting the web for the finest text data at scale. Advances in Neural Information Processing Systems, 37:30811-30849.

Maja Popović. 2015. chrF: character n-gram F-score for automatic MT evaluation. In Proceedings of the Tenth Workshop on Statistical Machine Translation, pages 392-395, Lisbon, Portugal. Association for Computational Linguistics.

Alec Radford, Jong Wook Kim, Chris Hallacy, Aditya Ramesh, Gabriel Goh, Sandhini Agarwal, Girish Sastry, Amanda Askell, Pamela Mishkin, Jack Clark, Gretchen Krueger, and Ilya Sutskever. 2021. Learning transferable visual models from natural language supervision. CoRR, abs/2103.00020.

Colin Raffel, Noam Shazeer, Adam Roberts, Katherine Lee, Sharan Narang, Michael Matena, Yanqi Zhou, Wei Li, and Peter J Liu. 2020. Exploring the limits of transfer learning with a unified text-to-text transformer. Journal of machine learning research, 21(140):1-67.

Nils Reimers and Iryna Gurevych. 2019. Sentence-bert: Sentence embeddings using siamese bert-networks. In Proceedings of the 2019 Conference on Empirical Methods in Natural Language Processing. Association for Computational Linguistics.

Holger Schwenk, Guillaume Wenzek, Sergey Edunov, Edouard Grave, and Armand Joulin. 2019. Ccmatrix: Mining billions of high-quality parallel sentences on the web. arXiv preprint arXiv:1911.04944.

Gary F. Simons and Charles D. Fennig, editors. 2022. Ethnologue: Languages of the World (25th ed.). SIL International, Dallas, TX.

Shivalika Singh, Freddie Vargus, Daniel Dsouza, Börje F Karlsson, Abinaya Mahendiran, Wei-Yin Ko, Herumb Shandilya, Jay Patel, Deividas Mataciunas, Laura OMahony, and 1 others. 2024. Aya dataset: An open-access collection for multilingual instruction tuning. arXiv preprint arXiv:2402.06619.

Krishna Srinivasan, Karthik Raman, Jiecao Chen, Michael Bendersky, and Marc Najork. 2021. Wit: Wikipedia-based image text dataset for multimodal multilingual machine learning. Preprint, arXiv:2103.01913.

NLLB Team, Marta R. Costa-jussà, James Cross, OnurÇelebi, Maha Elbayad, Kenneth Heafield, Kevin Heffernan, Elahe Kalbassi, Janice Lam, Daniel Licht, Jean Maillard, Anna Sun, Skyler Wang, Guillaume Wenzek, Al Youngblood, Bapi Akula, Loic Barrault, Gabriel Mejia Gonzalez, Prangthip Hansanti, and 20 others. 2022. No language left behind: Scaling human-centered machine translation. Preprint, arXiv:2207.04672.

Sartify LLC Research Team. 2024. Avilama: Learning visual concepts directly from african languages supervision. To be inserted.

Ashish V. Thapliyal, Jordi Pont-Tuset, Xi Chen, and Radu Soricut. 2022. Crossmodal-3600: A massively multilingual multimodal evaluation dataset. Preprint, arXiv:2205.12522.

Matene Toure. 2025. AI for the world, or just the West? How researchers are tackling Big Tech's global gaps - zdnet.com. [Accessed 27-03-2025].

Michael Tschannen, Manoj Kumar, Andreas Steiner, Xiaohua Zhai, Neil Houlsby, and Lucas Beyer. 2023. Image captioners are scalable vision learners too. Advances in Neural Information Processing Systems, 36:46830-46855.

Bo Wan, Michael Tschannen, Yongqin Xian, Filip Pavetic, Ibrahim M Alabdulmohsin, Xiao Wang, André Susano Pinto, Andreas Steiner, Lucas Beyer, and Xiaohua Zhai. 2024. Locca: Visual pre-training with location-aware captioners. Advances in Neural Information Processing Systems, 37:116355-116387.

Xiaohua Zhai, Basil Mustafa, Alexander Kolesnikov, and Lucas Beyer. 2023. Sigmoid loss for language image pre-training. In Proceedings of the IEEE/CVF international conference on computer vision, pages 11975-11986.

## A Kiambatisho

## Utafiti wa Seti ya Data - Tathmini ya Binadamu

p10-01.png

Kielelezo 3: Ramani ya alama ya wastani ya binadamu kwa lugha na mistari ya makosa inayoashiria tofauti ya kawaida.

Tuliunda tafiti za tathmini ambapo wazungumzaji asilia walipewa maelezo ya awali ya Kiingereza na maelezo yaliyotafsiriwa katika lugha yao. Kwa kila jozi ya kichwa cha habari, tuliuliza watathmini kupima ukamilifu wa tafsiri katika kiwango cha 1 hadi 10, kwa maelekezo kwamba 1 inamaanisha "tafsiri mbaya kabisa," 5 inamaanisha "kiini kinachoeleweka lakini na makosa," na 10 inamaanisha "tafsiri kamili ambayo inahifadhi maana kamili." Pia tuliwaomba wabainishe makosa yoyote makubwa, kama vile wakati tafsiri inaposema jambo lililo tofauti kabisa na maelezo ya awali.

Ubora wa Data Unaotajwa dhidi ya Urefu wa Wastani: Kielelezo 5 kinalinganisha idadi ya wastani ya maneno kwa kila maelezo ya lugha katika seti yetu ya data. Inaonyesha kuwa seti yetu ya data inafikia uwiano unaofaa katika urefu wa maelezo katika lugha 20 za Afrika, huku maelezo ya Kiingereza yakitoa msingi. Idadi thabiti ya wastani ya maneno inapendekeza kuwa tafsiri hazifupi sana wala hazirefu sana, zikihifadhi habari muhimu huku zikihakikisha usomaji. Kulingana na utafiti uliopita (Singh et al., 2024), urefu sawa wa maelezo ni kipengele muhimu katika kuzuia upendeleo wa mfano na kuboresha uwezo wa kueleweka. Kipengele hiki kinafanya seti yetu ya data ifae vyema kwa mafunzo ya mifano inayohitaji kujumlisha katika miktadha mbalimbali ya lugha.

p10-02.png

Kielelezo 5: Wastani wa idadi ya maneno kwa lugha katika seti ya data ya AFRICaption. Mchoro huu unaangazia tofauti katika urefu wa maneno ya maelezo kati ya lugha tofauti.

p11-01.png

Jedwali 5: Ulinganisho wa tafsiri za groundtruth na matokeo ya mfano wetu kwa lugha 3 za Afrika

p11-02.png

Kielelezo 4: Usambazaji wa alama kwa Kiyoruba, Kiigbo, na Kihausa. Tunaona kuwa zaidi ya 50% ya alama za Kiyoruba zilikuwa 8 au zaidi, na ∼20% zilikuwa alama kamili za 10. Usambazaji wa Kihausa ni bapa zaidi, na modi karibu na 10 (16% ya alama zilikuwa 10) lakini pia sehemu kubwa ya alama za chini (alama 1-4 zilichukua ∼35% ya majibu ya Kihausa, ikilinganishwa na ∼18% tu kwa Kiyoruba). Usambazaji wa Kiigbo una modi mbili - una uwepo mkubwa wa alama 9-10 (takriban theluthi moja ya alama za Kiigbo zilikuwa 9 au 10, sawa na Kiyoruba) na sehemu inayoonekana ya alama za chini sana (1, 2, 3 zilichangia ∼21% katika Kiigbo, dhidi ya ∼9% katika Kiyoruba). Hali hii ya modi mbili inalingana na uchunguzi wa awali wa tafsiri za Kiigbo kuwa na matokeo ya kubahatisha.

p12-01.png

Jedwali 6: Lugha na ufafanuzi wao.

p12-02.png

Jedwali 7: Muhtasari wa takwimu wa sifa za lugha. Kodhi za lugha: afr (Afrikaans), amh (Amharic), bem (Bemba), cjk (Chokwe), dik (Dinka), dyu (Dyula), ewe (Ewe), fuv (Fulfulde), hau (Hausa), ibo (Igbo), kik (Kikuyu), kab (Kabyle), kam (Kamba), kon (Kongo), kmb (Kimbundu), lua (Luba-Katanga), lug (Luganda), lin (Lingala), kin (Kinyarwanda), yor (Yoruba).
