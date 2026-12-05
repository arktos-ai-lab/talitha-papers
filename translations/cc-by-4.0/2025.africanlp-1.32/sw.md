> Machine translation (sw) of "Multilingual NLP for African Healthcare: Bias, Translation, and Explainability Challenges" by Ugochi Okafor, https://aclanthology.org/2025.africanlp-1.32/, licensed Creative Commons Attribution 4.0 International (https://creativecommons.org/licenses/by/4.0/). Translation by Ernst van Gassen (Arktos AI Lab), made with open models (fix-deepseek-v4-pro, glossary, madlad-7b, opus-mt, qwen3.6-27b); checked against the original by automated review, and sentences with errors were replaced by another open-model translation; not reviewed by a human; changes were made.

## NLP ya Lugha Nyingi kwa Afya ya Afrika: Changamoto za Upendeleo, Tafsiri, na Uwezo wa Kuelezea

Ugochi Okafor

**Taasisi**  
Ugochi Okafor  
Data Science Nigeria

## Muhtasari

Teknolojia za lugha zimeendelea kwa kiasi kikubwa, lakini lugha za Afrika bado hazijawakilishwa ipasavyo katika usindikaji wa lugha asilia (NLP) na tafsiri ya mashine (MT) kutokana na uhaba wa data, utata wa lugha, na vikwazo vya kompyuta. Miundo mikubwa kama vile No Language Left Behind (NLLB-200) na Flores-200 imepiga hatua katika kupanua tafsiri ya mashine kwa lugha zenye rasilimali chache, lakini bado kuna changamoto kubwa katika kuibadilisha kwa ajili ya huduma za afya na matumizi maalum ya kikoa katika mazingira ya Afrika.

Makala hii inachunguza NLP ya lugha nyingi na mifano ya tafsiri katika huduma za afya barani Afrika, na kutathmini mbinu kama vile Masakhane-MT kwa tafsiri, Masakhane-NER kwa utambuzi wa huluki zenye majina (NER), na AfromT kwa kubadili uwanja. Kuzingatia lugha kama vile Kiswahili, Yoruba, na Hausa, tathmini inaonyesha upendeleo, ukosefu wa usawa wa lugha, na tofauti za utendaji kupitia tathmini ya fasihi na uchambuzi wa mifano iliyopo.

Matumizi halisi kama vile uchambuzi wa kilio cha mtoto mchanga wa Ubenwa kwa ajili ya utambuzi wa kukosa hewa wakati wa kuzaliwa na mifano ya tafsiri iliyofunzwa kwenye seti za data za kigezo cha Flores-200 yanaonyesha uwezo na vikwazo katika matumizi ya ulimwengu halisi. Matokeo yetu yanasisitiza haja ya mifumo ya AI inayoeleweka kiutamaduni ambayo inaunganisha utofauti wa lugha, kanuni za maadili ya AI, na ukusanyaji wa data unaoongozwa na jamii. Mipaka ni pamoja na wasiwasi wa ubora wa seti ya data, upendeleo katika korasi za mafunzo, na ukosefu wa vigezo maalum vya huduma za afya kwa lugha za Afrika. Tunapendekeza mikakati ya kupunguza ubaguzi, kuboresha uwakilishi wa seti ya data, na mifano ya NLP iliyounganishwa kiutamaduni, kwa kuzingatia upatikanaji wa data, uadilifu, na usambazaji wa haki wa AI katika huduma za afya barani Afrika.

## 1 Utangulizi

Uwakilishi mdogo wa lugha za Afrika katika NLP na MT unabaki kuwa kizuizi kikubwa kwa maendeleo sawa ya teknolojia za lugha zinazoendeshwa na AI. Licha ya kuongezeka kwa mifano ya lugha nyingi kwa kiwango kikubwa, idadi kubwa ya lugha za Afrika hazina rasilimali, data za mafunzo, na miundombinu ya kompyuta inayohitajika kwa programu za NLP zenye ubora wa juu. Mradi wa Masakhane, juhudi za jumuiya za kujenga rasilimali za NLP kwa ajili ya lugha za Kiafrika, umeonesha maendeleo makubwa katika MT na NER (Orife et al., 2020). Hata hivyo, changamoto kama vile kukosekana kwa nyaraka, ugawanyaji wa maneno duni, na ugumu wa kubadilisha mifano kwa maeneo maalum kama vile huduma za afya bado ni vikwazo kwa maendeleo.

Jukwaa la Lanfrica limetengenezwa ili kusaidia watafiti kupata na kutumia seti za data za lugha za Afrika, lakini kazi zaidi zinahitajika kuhakikisha seti hizi za data zinapatikana kwa upana na zimefafanuliwa vizuri (Emezue na Dossou, 2020). Kushughulikia matatizo haya ni muhimu kwa kupanua matumizi ya NLP katika nyanja muhimu kama vile afya, ambapo tafsiri sahihi na mifano inayojua muktadha ni muhimu kwa usalama wa wagonjwa na mawasiliano ya kliniki yanayofaa.

Makala hii inaangalia mifano iliyopo ya lugha nyingi ya NLP, na kutathmini ufanisi wake katika matumizi ya huduma za afya barani Afrika. Kwa kulinganisha Masakhane-MT, Masakhane-NER, AfromT, na NLLB, utafiti huu unaangazia tofauti katika usahihi wa tafsiri, utambuzi wa huluki zenye majina, na urekebishaji wa modeli kwa miundo ya lugha za Kiafrika. Aidha, utafiti unatambua pengo muhimu katika usawa wa AI, uwazi, na kueleweka katika maombi ya matibabu ya AI, kupendekeza mikakati ya kupunguza upendeleo na uboreshaji wa mfano maalum wa uwanja.

## 2 Mapitio ya Maandiko

## 2.1 NLP ya Lugha Nyingi na Afya ya Kiafrika

Maendeleo ya hivi karibuni katika NLP ya lugha nyingi yameboresha kwa kiasi kikubwa tafsiri na uelewa wa lugha katika mazingira mbalimbali ya lugha.

Hata hivyo, maboresho haya yanaendelea kujikita katika lugha zenye rasilimali nyingi, na kuziacha lugha za Afrika zikiwa na uwakilishi duni kutokana na uhaba wa data, udhaifu wa ugawanyaji wa maneno, na upendeleo katika miundo ya AI (Joshi et al., 2020; Nekoto et al., 2020).

Miundo mikubwa kama vile mT5, DeepSeek, LLaMA 3, na No Language Left Behind (NLLB) ya Meta AI imepanua usaidizi kwa lugha zenye rasilimali chache, hata hivyo utendaji wake unabaki chini ya kiwango bora kwa lugha za Afrika, hasa katika nyanja maalum kama vile huduma za afya.

## 2.2 Mifumo ya Dhana ya NLP Iliyochunguzwa na Matumizi Yake

Majaribio na mipango kadhaa ya utafiti wa NLP yamejikita kwenye lugha za Afrika, ikichangia uboreshaji wa mifumo ya tafsiri na mifumo ya usindikaji wa maandishi. Hata hivyo, licha ya maendeleo haya, changamoto muhimu bado zipo, hasa katika uwanja wa matibabu. Sehemu zifuatazo zinachunguza fremu muhimu na jinsi zinavyohusiana na utunzaji wa afya.

## 2.2.1 Masakhane NLP: Tafsiri ya mashine inayoendeshwa na jamii

Masakhane NLP ni mpango wa utafiti wa chanzo wazi ambao unaendeleza mifano ya tafsiri ya mashine kwa lugha za Afrika kupitia juhudi za ushirikiano (Nekoto et al., 2020). Kwa kutumia seti za data kama vile JW300, Masakhane imeunda mifano ya tafsiri kwa lugha zaidi ya 30 za Afrika (Orife et al., 2020). Licha ya mafanikio yake katika kuchochea utafiti na uundaji wa seti za data, changamoto bado zinaendelea:

Matokeo ya BLEU kwa lugha za Kiafrika yanaendelea kuwa chini ya 25, chini sana kuliko lugha za Ulaya (Orife et al., 2020).

Mifano inakabiliwa na utata wa mofolojia na tofauti za lahaja, na hivyo kusababisha tafsiri isiyo sahihi.

Kuna ukosefu wa seti za data maalum za uwanja, hasa katika nyanja za matibabu na kisayansi, zinazozuia matumizi katika huduma ya afya.

Kwa mfano, chatbot ya lugha ya Kiswahili iliyofundishwa kwenye mifano ya Masakhane ilikabiliwa na maneno ya kimatibabu, na kusababisha tafsiri mbaya za dawa zinazoweza kusababisha madhara (Adelani et al., 2021).

## 2.2.2 No Language Left Behind (NLLB): Kupanua Tafsiri kwa Lugha zenye Rasilimali Chache

Mradi wa No Language Left Behind (NLLB) wa Meta AI unalenga kuboresha tafsiri kwa lugha zenye rasilimali chache, kuanzisha NLLB-Seed na kigezo cha Flores-200 (Costa-jussà, 2022). Ingawa imepata uboreshaji wa 40% katika alama za BLEU ikilinganishwa na mifumo ya awali, NLLB-200 bado inakabiliwa na changamoto:

Katika tafsiri za huduma za afya, NLLB-200 ilionyesha makosa makubwa, kama vile kutafsiri vibaya maelekezo ya dawa kwa Kiswahili, ambayo yanaweza kusababisha matumizi ya dawa zisizo salama (Iyamu, 2024).

Mfano huo ulionyesha kukabiliana vibaya na utofauti wa lahaja, na kusababisha taarifa potofu katika ujumbe wa afya ya umma.

Ugunduzi wa kiotomatiki wa sumu ulikuwa na upendeleo, ukiashiria kwa kiwango kisicho na uwiano tafsiri za lugha za Kiafrika kama zisizo salama (Shirika la Afya Duniani, 2024).

Matokeo haya hapo juu yanaonyesha pengo kati ya vipimo vya ubora wa tafsiri na uwezekano wa kutumika katika ulimwengu halisi, hasa katika muktadha wa matibabu ambapo usahihi ni muhimu.

Pengo moja mashuhuri ni kutokuwepo kwa korasi sambamba za programu huria, maalum kwa huduma za afya, katika lugha za Afrika. Ingawa Masakhane-NER inajumuisha ufafanuzi mdogo unaohusiana na afya, na AfromT inatangaza korasi ya tafsiri inayolingana na utibabu, hizi bado ziko katika awamu ya awali. Seti ya data ya Ubenwa inayotumika kwa uchambuzi wa kilio cha watoto wachanga ni mojawapo ya rasilimali chache zilizothibitishwa kimatibabu, lakini inategemea sauti na ina ukomo katika utofauti wa lugha. Uchache wa seti za data za kimaandishi za huduma za afya huzuia mafunzo imara ya modeli, ulinganishaji wa utendaji baina ya lugha, na uzalishaji tena katika NLP ya kimatibabu. Upatikanaji wa umma wa korasi za matibabu zinazowakilisha tamaduni bado ni muhimu kwa kuendeleza uwanja huu.

## 2.2.3 AfromT: Tafsiri ya Mashine Maalum ya Eneo

AfromT ni mfumo wa tafsiri maalum wa eneo uliobuniwa ili kuboresha tafsiri za kisayansi na tiba kwa lugha za Afrika (Iyamu, 2024). Licha ya uboreshaji wa 19% ikilinganishwa na Google Translate, bado ilifanya kazi vibaya kwa asilimia 25 ikilinganishwa na mifano iliyofunzwa kwa lugha zenye rasilimali nyingi. Vikwazo muhimu ni pamoja na:

AfromT ilishindwa na istilahi za kiufundi za matibabu, jambo ambalo lilisababisha kiwango cha makosa kuwa juu kwa asilimia 25 katika tafsiri za matibabu kwa Kiswahili na Kihausa ikilinganishwa na Kiingereza na Kifaransa (Bapna na Firat, 2022).

Mfano huo haukuwa na ufanisi kwa lugha zenye lahaja nyingi kama Kiigbo, ambapo kutokuwepo kwa viini vya lugha kulibadilisha maana ya kimatibabu.

Katika kazi zilizochunguzwa, uwakilishi wa lugha unabaki kuwa na upendeleo. Masakhane-MT na NER kimsingi hushughulikia lugha zinazozungumzwa sana kama vile Kiswahili, Hausa, Yoruba, na Amharic. Lugha zenye rasilimali chache kama Kifon, Kitigrinya, na Kikrio hazijawakilishwa vya kutosha au zimetengwa kabisa. NLLB-200 na Flores-200 huboresha upana kwa lugha zaidi ya 40 za Afrika, hata hivyo hata seti hizi za data hazina ubora sawa na upatikanaji mdogo. Ukosefu huu wa ulinganifu unazuia utendaji sawa wa modeli, hasa kwa lugha zinazozungumzwa na watu waliotengwa au wanaoishi vijijini.

## 2.3 Masuala ya upendeleo na usawa katika NLP ya Kiafrika

Ubaguzi katika mifano ya NLP iliyofundishwa kwenye seti za data za Magharibi husababisha hatari kubwa inapotumika kwa lugha za Kiafrika, hasa katika huduma za afya (Bommasani et al., 2021). Utafiti umegundua:

Boti za gumzo za kimatibabu zilizofunzwa kwa korasi za matibabu za Magharibi zilitambua vibaya dalili kwa mara 30% zaidi zilipotumika katika lugha za Afrika (Khanuja, 2023).

Mifano ya tafsiri ilishindwa kutoa maneno ya utambuzi kwa usahihi, na kuongeza uwezekano wa taarifa potofu za matibabu (Shirika la Afya Duniani, 2024).

Juhudi za kupunguza upendeleo huu ni pamoja na kurejesha sampuli ya data, mafunzo ya ufahamu wa usawa, na mbinu za kukabiliana na ubaguzi. Hata hivyo, mbinu hizi zinahitaji korasi kubwa za lugha za Kiafrika, ambazo bado ni chache.

## 2.4 Changamoto za Uwekaji Ishara na Ufanisi wa NLP

Ukosefu wa ufanisi wa uchanganuzi wa vipashio huathiri kwa kiasi kikubwa matumizi ya NLP katika huduma za afya barani Afrika. Lugha za Afrika, hasa zile zenye miundo ya kiambatanishi, huhitaji vipashio msingi zaidi kwa kila sentensi kuliko Kiingereza, zikiongeza gharama za kimahesabu na kupunguza ufasaha wa kutafsiri (Gallegos et al., 2024). Matokeo muhimu ni pamoja na:

Tathmini ya Masakhane-MT iligundua kuwa modeli ya mT5 ya Google iligawanya vibaya maandishi ya kitabibu ya Kiswahili, ikishusha alama za BLEU kwa 18% (Orife et al., 2020).

Ugawaji wa vitengo vya neno (subword tokenisation) wa AfromT ulikuwa na kiwango cha makosa cha ugawaji kilichokuwa juu kwa asilimia 23 kwa istilahi za matibabu za Afrika ikilinganishwa na lugha zenye rasilimali nyingi.

Tafsiri za NLLB-Seed kwa Kiyoruba na Kiigbo zilionyesha makosa ya ugawaji wa maneno yaliyo juu kwa asilimia 36 kuliko Kiingereza na Kifaransa, hali iliyopunguza utumikaji wake kwa uchakataji wa maandishi ya kimatibabu (Costa-jussà, 2022).

Makosa haya huchangia kutokuwa na ufanisi kwa miundo ya AI, hatimaye kuathiri matumizi halisi ya huduma za afya.

## 2.5 Uwakilishi wa Lugha katika Mifano Inayopo

Ingawa mifano ya hivi karibuni ya lugha nyingi imeboresha usaidizi kwa lugha za Afrika, bado kuna utegemezi mkubwa kwenye kikundi kidogo—hasa Kiswahili, Kiyoruba, Kihausa, na Kiamhariki. Uchambuzi huu unaangazia kwamba hata lugha hizi zinazowakilishwa vizuri zinakabiliwa na upungufu wa istilahi za kimatibabu, masuala ya urekebishaji wa kikoa, na makosa ya ugawaji wa ishara. Wakati huohuo, makumi ya lugha zinazosemwa sana, kama vile Shona, Krio, Tigrinya, na Luganda, ama hazipo au hazihudumiwi vizuri na modeli na korasi za sasa. Juhudi za kuongeza utofauti wa seti ya data zinapaswa kwenda zaidi ya hesabu ya lugha ili kujumuisha uwakilishi wa uwiano na eneo maalum katika mikoa na jamii.

## 2.6 Matukio ya Matumizi: AI katika Huduma za Afya Afrika:

Matumizi ya NLP yanayoendeshwa na AI katika huduma za afya barani Afrika yana ahadi lakini yanahitaji marekebisho kwa muktadha wa lugha na utamaduni. Mifano muhimu ni pamoja na:

Uchunguzi Kifani: Ubenwa AI – Uchambuzi wa Kilio cha Mtoto Mchanga kwa Ajili ya Asfiksia ya Kuzaliwa: Ubenwa AI, kampuni changa ya Nigeria, hutumia ujifunzaji wa mashine kuchambua vilio vya watoto wachanga kwa ajili ya utambuzi wa mapema wa asfiksia ya kuzaliwa, kisababishi kikuu cha vifo vya watoto wachanga. Mfano wa AI, uliofunzwa kwenye seti ya data ya kesi zaidi ya 2,000 zilizotambuliwa kwa kliniki, ulifikia unyeti wa 85% na umaalumu wa 89% (Onu et al., 2017). Hata hivyo:

Utendaji ulipungua kwa kiasi kikubwa wakati wa kuchambua vilio katika Pidgin ya Nigeria na Hausa kutokana na mafunzo ya NLP ya Kiingereza.

Ukosefu wa utofauti wa lugha katika data ya mafunzo umepunguza ufanisi wake katika idadi ya watu wenye lugha nyingi barani Afrika.

Hii inasisitiza haja ya mifano ya AI iliyobadilishwa kiutamaduni katika huduma za afya.

Tafsiri ya Mashine katika Maandishi ya Matibabu Tafsiri ya mashine inacheza jukumu muhimu katika kueneza maarifa ya matibabu katika jamii za lugha za Afrika. Hata hivyo:

Tathmini za alama za BLEU zilionyesha pengo la 44% katika utendaji wa tafsiri za matibabu kwa lugha za Afrika ikilinganishwa na lugha za Ulaya (Costa-jussà, 2022).

AfromT iliboresha usahihi wa tafsiri, lakini bado ilikuwa na kiwango cha makosa cha asilimia 25 zaidi kwa istilahi ngumu za matibabu kuliko lugha zenye rasilimali nyingi (Iyamu, 2024).

Uchunguzi Kifani: Kushindwa kwa Tafsiri katika Ujumbe wa Afya ya Jamii Wakati wa mlipuko wa Ebola (2014–2016) na janga la COVID-19, makosa ya tafsiri katika taarifa za afya yalisababisha habari potofu:

Wakati wa mlipuko wa Ebola (2014–2016) na janga la COVID-19, vizuizi vya lugha vilizuia kwa kiasi kikubwa mawasiliano yenye ufanisi. Translators without Borders iliripoti kuwa zaidi ya lugha 90 zilizungumzwa katika maeneo yaliyoathirika, ikihitaji tafsiri sahihi ya ujumbe wa afya katika lugha za mitaa kama vile Krio, Hausa, na Themne (without Borders, 2015). Ingawa zana za tafsiri ya mashine kama vile Google Translate zilitumika, vikwazo vyao na lugha za ndani mara nyingi vilisababisha matatizo. Ili kupunguza hili, Translators without Borders na washirika walitafsiri zaidi ya vifaa 100 vinavyohusiana na Ebola katika lugha 30 za mitaa, kuboresha uwazi na umuhimu wa kitamaduni katika kampeni za afya (without Borders, 2015).

Ushauri wa afya wa COVID-19 uliotafsiriwa kwa mT5 katika Kiigbo ulikuwa na asilimia 29 ya makosa ya kimsamiati, na hivyo kuathiri uelewa wa umma wa hatua za usalama (Orife et al., 2020).

Mapungufu haya yanaangazia umuhimu wa urekebishaji mahususi wa kikoa katika mifano ya NLP.

## 2.7 Muhtasari na Maelekezo ya Baadaye

Makala haya yanaangazia maendeleo na changamoto zinazoendelea katika NLP ya lugha nyingi kwa ajili ya huduma za afya barani Afrika. Matokeo muhimu ni pamoja na:

Mifumo ya NLP ya Afrika (Masakhane, NLLB, AfromT) imeboresha tafsiri ya lugha lakini bado haitoshi kwa maombi ya huduma za afya kutokana na vikwazo vya seti ya data.

Udhaifu wa ugawanyaji wa maneno na upendeleo wa seti ya data huzuia usahihi wa tafsiri na utendaji wa AI katika miktadha ya matibabu.

Matumizi ya AI kama vile Ubenwa na boti za gumzo za kimatibabu yanaonyesha ahadi lakini yanahitaji urekebishaji wa kilugha na kiutamaduni ili kutumika kwa ufanisi.

Utafiti wa baadaye lazima uweke kipaumbele:

Kupanua seti za data za matibabu maalum kwa lugha za Afrika.

Kuendeleza mbinu za utokenishaji zilizorekebishwa kwa miundo ya lugha za Kiafrika.

Kuboresha mifumo ya usawa katika akili unde na uwezo wa kuelezeka kwa AI ya huduma ya afya.

Kwa kushughulikia vikwazo hivi, NLP inaweza kusaidia suluhisho za usawa na za kuaminika za huduma za afya zinazoendeshwa na AI kote Afrika.

## 3 Mbinu

## 3.1 Njia ya Utafiti na Masafa Yake

Utafiti huu unatumia mapitio ya kitaalamu ya fasihi na tathmini ya kiuhalisia ili kutathmini utendaji, usawa katika akili unde, na ufafanuzi wa mifano ya lugha nyingi ya NLP inayotumika katika huduma za afya barani Afrika. Lengo kuu ni kukabiliana na changamoto za uwakilishi wa lugha, usahihi wa tafsiri, na mabadiliko ya uwanja kwa lugha za Afrika zenye rasilimali chache.

Ili kufanikisha hili, tulichambua zaidi ya makala 30 zilizopitiwa na wenzao, ripoti za kiufundi, na seti za data zinazohusiana na NLP ya lugha nyingi, upunguzaji wa upendeleo, na uundaji wa modeli za lugha maalum kwa kikoa katika huduma za afya. Utafiti huu unachunguza maeneo matatu muhimu:

Bias and Fairness in NLP for African Languages: Kuchunguza kutokuwa na usawa katika seti ya data, masuala ya utambulisho, na tofauti za lugha zinazoathiri matumizi ya AI katika sekta ya afya.

Tafsiri ya Mashine na Utambuzi wa Huluki Zenye Majina (NER): Kutathmini utendaji wa Masakhane-MT, Masakhane-NER, AfromT, na NLLB-Seed katika usindikaji wa maandishi ya matibabu kwa lugha za Afrika.

Ufafanuzi na Uaminifu katika Huduma za Afya zinazoendeshwa na AI: Uchambuzi wa mbinu za ufasiri zinazotegemea SHAP na uwezo wake wa kutumika katika NLP ya afya kwa miktadha ya Kiafrika.

Utafiti huu haukuanzisha mifano mipya au seti za data lakini unakusanya matokeo kutoka kwa maandiko yaliyopo na tathmini ili kutoa muhtasari wa jumla wa zana za lugha nyingi za NLP katika huduma za afya barani Afrika. Kwa kutambua vikwazo vya sasa na uboreshaji unaowezekana, inatoa maarifa ya kivitendo ambayo yanaarifu vipaumbele vya utafiti wa baadaye, hasa kuhusu uundaji wa seti ya data na maendeleo ya mfano shirikishi yaliyoundwa mahsusi kwa nyanja maalum za huduma za afya na lugha.

## 3.2 Ukusanyaji wa Data na Uchaguzi wa Mfano wa NLP

Ili kutathmini mifano ya NLP ya lugha nyingi kwa ajili ya maombi ya huduma za afya, tunachambua seti za data zinazopatikana kwa umma na matokeo ya benchmark kutoka kwa mipango inayoongoza ya utafiti wa AI na NLP. Utafiti huu unajumuisha mifano ya lengo la jumla na ya uwanja maalum.

## 3.2.1 Mifano ya NLP ya Lugha Nyingi Iliyotathminiwa

Mifano ifuatayo ilichaguliwa kwa kuzingatia umuhimu wake kwa usindikaji wa lugha za Afrika na maombi ya huduma za afya:

Meta AI's No Language Left Behind (NLLB-Seed na NLLB-MD): Ilitathminiwa kwa kutumia benchmark ya Flores-200, ikilenga ubora wa tafsiri na usawa katika akili unde (Costa-jussà, 2022).

Masakhane-MT: Mradi unaoendeshwa na jamii kwa ajili ya kuboresha tafsiri ya mashine ya Kiafrika, uliotathminiwa kwa ajili ya urekebishaji wa matini za kimatibabu (Orife et al., 2020).

Masakhane-NER: Mpango wa utambuzi wa huluki zenye majina (NER) uliotathminiwa kwa ajili ya kutoa maneno ya matibabu kwa Kiswahili, Kiyoruba, na Kihausa (Adelani et al., 2021).

AfromT: Mfumo wa tafsiri maalum kwa kikoa uliotengenezwa ili kuboresha tafsiri za kiafrika za kimatibabu na kisayansi (Iyamu, 2024).

mT5 na DeepSeek: Mifano ya matumizi ya jumla ya lugha nyingi iliyochunguzwa kwa ufanisi wake katika tafsiri za huduma za afya barani Afrika (Bapna na Firat, 2022).

## 3.2.2 Seti za Data Zilizotumika

Tathmini inatumia seti za data zilizopo za NLP zinazoshughulikia lugha za Kiafrika, kwa kuzingatia matumizi ya kimatibabu na kisayansi:

Flores-200: Seti ya data ya tathmini ya lugha nyingi inayoshughulikia mielekeo zaidi ya 40,000 ya tafsiri, ikijumuisha lugha za Afrika (Costa-jussà, 2022).

NLLB-Seed: Seti ya data iliyoundwa kwa ajili ya mafunzo ya miundo ya MT yenye rasilimali chache, ikijumuisha maandishi ya kiafrika ya kimatibabu yaliyotafsiriwa na binadamu (Costa-jussà, 2022).

Korasi ya Masakhane-NER: Seti za data zilizofafanuliwa kwa utambuzi wa huluki zenye majina katika Kiswahili, Kihausa, na Kiyoruba, zinazotumika kwa tathmini za matibabu za NLP (Adelani et al., 2021).

Korasi Sambamba ya AfromT: Seti ya data ya tafsiri ya kimatibabu iliyotengenezwa kwa ajili ya utafiti wa NLP wa huduma za afya barani Afrika (Iyamu, 2024).

Toxicity-200: Seti ya data iliyobuniwa kutambua na kutathmini tafsiri zenye sumu katika lugha 200, kuhakikisha utekelezaji wa AI wenye maadili katika afya ya Afrika (Costa-jussà, 2022).

Mikusanyiko hii ya data inayopatikana kwa umma inaruhusu kulinganisha mifano mbalimbali kwa kuonyesha makosa ya tafsiri, ubaguzi wa lugha, na pengo la mabadiliko ya uwanja katika NLP ya matibabu ya Afrika. Tathmini hasa inalenga matumizi ya kimatibabu na kisayansi, huku Kiswahili, Yoruba, na Hausa zikiwa lugha zilizofanyiwa majaribio mengi kutokana na upatikanaji wa korasi zilizo na maelezo. Miongoni mwa hizi, Kiswahili ndicho kinachowakilishwa kwa uthabiti zaidi katika benchi zote.

## 3.3 Vigezo vya Tathmini na Mfumo wa Uchambuzi

Utafiti huu unatumia muundo wa uchambuzi wa kina na wenye vipengele vitatu ili kutathmini mifano ya NLP kwa matumizi ya huduma za afya barani Afrika. Mfumo huo unalenga:

Ubora wa Tafsiri: Hupimwa kwa kutumia alama za BLEU ili kutathmini usahihi wa mifano kama vile NLLB-Seed, AfromT, na Masakhane-MT.

Ubaguzi na uadilifu: ulitathminiwa kupitia viwango vya uainishaji wa makosa, kutokuwa na usawa wa data, na alama za sumu katika lugha za Kiafrika.

Ufafanuzi: Inatathminiwa kwa kuchunguza uwezo wa mbinu zinazotegemea SHAP ili kuboresha uwazi na uaminifu katika NLP ya kimatibabu.

Matokeo ya kina na uchambuzi wa kulinganisha kulingana na mfumo huu yametolewa katika Sehemu ya 5.

## 3.4 Mipaka ya Utafiti

Ingawa utafiti huu unatoa ufahamu muhimu kuhusu matumizi ya NLP ya lugha nyingi katika afya ya Afrika, kuna vikwazo kadhaa vinavyobaki:

Mapungufu ya Seti ya Data: Seti za data za NLP za kimatibabu za Kiafrika ni chache, huku chini ya asilimia 1 ya korasi zinazopatikana kwa umma zikishughulikia maandishi ya kimatibabu ya Kiafrika (Nekoto et al., 2020).

Vikwazo vya Kikokotozi: Ufikiaji mdogo wa vikundi vya GPU unazuia mafunzo ya LLM kwenye lugha za Afrika zenye rasilimali chache (Khanuja, 2023).

Mipaka ya Maadili na Sera: Mifumo iliyopo ya utawala wa AI haishughulikii kikamilifu usawa wa lugha katika maombi ya AI ya matibabu ya Afrika (Birhane, 2021).

Utafiti wa siku zijazo unapaswa kuzingatia kupanua korasi maalum za kikoa, kuboresha mbinu za utokenishaji, na kuunganisha mifumo ya uelezekaji ili kuongeza uaminifu katika matumizi ya afya yanayoendeshwa na AI.

## 4 Hitimisho

Mbinu hii inatoa njia iliyopangwa kwa utaratibu ya kutathmini mifumo ya NLP yenye lugha nyingi kwa ajili ya afya Afrika. Kwa kuchambua upendeleo, usahihi wa tafsiri, na uwezo wa kuelezea katika mifano mbalimbali na seti za data, utafiti unatambua pengo muhimu na unapendekeza mwelekeo wa baadaye wa kuboresha suluhisho za huduma za afya zinazoendeshwa na AI kwa lugha za Afrika zenye rasilimali chache.

## 5 Tathmini na Matokeo

## 5.1 Muhtasari wa Utendaji wa MT na NER

Muhtasari wa utendaji wa mfano wa MT na NER umetolewa katika Jedwali A1 (angalia Kiunganishi 5.4). Muhtasari huu unatokana na alama za BLEU, viwango vya uainishaji wa makosa, na vikwazo maalum vya uwanja, na inashughulikia mifano ya Masakhane-MT, NLLB-Seed, AfromT, na Masakhane-NER. Ufafanuzi wa kina unaofuata utapatikana katika sehemu ndogo zilizo hapa chini.

## 5.2 Vigezo vya Tathmini na Uchambuzi

Ili kutathmini utendaji, uadilifu, na uwazi wa mifano ya lugha nyingi ya NLP katika huduma za afya barani Afrika, tulitumia mfumo wa vipimo vingi. Hii inajumuisha tathmini ya ubora wa tafsiri kwa kutumia alama za BLEU, ukaguzi wa upendeleo katika matokeo ya mfumo, na uwezekano wa kueleweka kupitia njia za kueleza zinazotegemea SHAP. Jedwali A1 katika Kiambatisho 5.4 hutoa muhtasari wa kulinganisha wa utendaji wa mfano, ukizingatia Masakhane-MT, NLLB-Seed, AfromT, na Masakhane-NER katika Kiswahili, Kihausa, Kiyoruba, na Kiigbo.

Zaidi ya hayo, ukosefu wa miundombinu ya kikanda ya kufunza mifumo mikubwa inaendelea kuzuia ubunifu. Taasisi nyingi za utafiti barani Afrika hazina upatikanaji wa vikundi vya GPU au nguvu za kutosha za kompyuta ili kuboresha au hata kutathmini mifano mikubwa ya lugha kwenye data za huduma za afya. Huduma za wingu bado ni ghali mno katika nchi nyingi. Aidha, mifumo ya maadili kwa ajili ya maendeleo na matumizi ya NLP katika huduma za afya bado ni duni. Ukosefu wa sera za maadili ya AI ngazi ya kitaifa ambazo huzingatia ujumuishaji wa lugha na usawa wa huduma za afya huongeza hatari ya matumizi ya mfano usiofaa. Upungufu huu katika sera na utekelezaji unadhoofisha imani ya umma na kuzuia matumizi makubwa ya zana zinazoendeshwa na AI katika mazingira ya kliniki ya Afrika.

## 5.2.1 Ubora wa Tafsiri na Matokeo ya BLEU

Usahihi wa tafsiri ni muhimu katika mazingira ya matibabu, ambapo makosa yanaweza kusababisha utambuzi mbaya au matibabu yasiyofaa. Mifano iliyotathmini inaonyesha tofauti kubwa katika utendaji:

NLLB-Seed ilipata alama ya BLEU iliyo chini kwa asilimia 44 kwa maandishi ya matibabu ya Kiafrika ikilinganishwa na matokeo ya lugha za Ulaya, ikionyesha changamoto katika ugeuzaji wa kikoa na usikivu wa lahaja (Costa-jussà, 2022).

AfromT ilifanya kazi vizuri zaidi kuliko Google Translate kwa asilimia 19 katika kutafsiri maandishi ya matibabu kwa Kiswahili, Kihausa, na Kigbo, lakini bado ilifanya kazi vibaya kwa asilimia 25 ikilinganishwa na marejeleo ya binadamu, hasa kwa istilahi ngumu za matibabu (Iyamu, 2024).

Masakhane-MT ilirekodi alama za BLEU chini ya 25, ikikabiliwa na utata wa mofolojia na maneno maalum katika kazi za tafsiri za huduma za afya (Orife et al., 2020).

Matokeo haya yanathibitisha kuwa mifano ya sasa inahitaji uboreshaji mahususi wa kikoa ili kuboresha uaminifu wa tafsiri katika muktadha wa huduma za afya barani Afrika.

## 5.2.2 Tathmini za Upendeleo na Haki

Ubaguzi katika mifano ya NLP iliyofundishwa katika seti za data za Magharibi husababisha hatari kubwa kwa maombi ya huduma za afya barani Afrika. Uchunguzi muhimu ni pamoja na:

Masakhane-NER iligawanya vibaya asilimia 42 ya huluki za matibabu katika Kiswahili, Kiyoruba, na Kihausa kutokana na upungufu wa korasi zilizoelezewa na uwekaji lebo usiolingana wa huluki (Adelani et al., 2021).

Mifumo ya AI ya uchunguzi iliyofunzwa kwenye seti za data za Kiingereza ilionyesha kiwango cha juu cha 30% cha utambuzi mbaya ilipokuwa ikitumika katika lugha za Afrika, ikionyesha pengo muhimu la usawa (Khanuja, 2023).

Utaratibu wa kugundua sumu wa NLLB ulionyesha tafsiri za lugha za Kiafrika kama zisizo salama, ikionyesha upendeleo wa kiutamaduni na lugha katika vipimo vya tathmini (Shirika la Afya Duniani, 2024).

Ili kukabiliana na tofauti hizi, ni muhimu kujumuisha mbinu za mafunzo zinazozingatia haki, mazoea ya ufafanuzi yanayoendana na utamaduni, na seti za data zinazowakilisha Afrika katika mafunzo ya mfano na tathmini.

## 5.2.3 Vipimo vya Ufafanuliwa na Uaminifu

Katika mazingira ya kliniki, uwezo wa kueleweka ni muhimu sana kwa kujenga uaminifu katika maamuzi yanayosaidiwa na AI. Hata hivyo, mifumo mingi ya NLP inafanya kazi kama mifumo ya sanduku jeusi yenye uwazi mdogo. Matokeo yetu yanaonyesha:

Mifumo ya ufasirikaji inayotegemea SHAP inaweza kuongeza uaminifu wa mifano, lakini matumizi yake kwa lugha za Afrika bado hayajafanyiwa majaribio ya kutosha na yameboreshwa kwa lugha lengwa vibaya (Lundberg, 2017).

Boti za gumzo za kimatibabu zilizofunzwa kwenye seti za data za Kiingereza zilishindwa vigezo 50% vya tathmini ya uaminifu wakati wa kujibu kwa lugha za Afrika kama Igbo na Nigerian Pidgin, mara nyingi zikishindwa kufafanua jinsi hitimisho za utambuzi zilivyofikiwa (Khanuja, 2023).

Licha ya kufikia asilimia 85 ya usikivu na asilimia 89 ya usahihi, chombo cha Ubenwa cha uchambuzi wa vilio vya watoto wachanga kilikabiliwa na kukataliwa na madaktari katika baadhi ya hospitali za Nigeria kutokana na mantiki yake isiyo wazi ya uamuzi na ukosefu wa maelezo ya muktadha (Onu et al., 2017).

Matokeo yanaimarisha umuhimu wa kuendeleza mifumo ya uwazi iliyolengwa kwa lugha za Afrika, kama vile mifumo ya ufafanuzi iliyorekebishwa kwa lugha, ili kuhakikisha kuwa mapendekezo ya matibabu yanayotokana na AI yanaweza kuaminiwa na wataalamu wa afya.

## 5.3 Mipaka ya Utafiti

Licha ya ufahamu wa thamani kutokana na tathmini ya mifano ya lugha nyingi ya NLP katika huduma za afya barani Afrika, bado kuna vikwazo kadhaa muhimu:

Mapengo ya Seti ya Data: Chini ya 1% ya korasi za NLP zinazopatikana kwa umma zina maandiko ya matibabu ya Afrika, jambo linalozuia mafunzo na tathmini bora za mifano (Nekoto et al., 2020).

Vikwazo vya Kompyuta: Taasisi nyingi za Afrika hazina ufikiaji thabiti wa rasilimali za kompyuta za utendaji wa juu zinazohitajika kwa mafunzo na uboreshaji wa modeli kubwa za lugha nyingi. Utegemezi wa huduma za nje za wingu unazalisha wasiwasi kuhusu gharama, usalama wa data, na uhuru wa taifa (Khanuja, 2023).

Mapungufu ya Kimaadili na Kisera: Mifumo ya ndani ya utawala wa AI inayoshughulikia usawa katika akili unde, ridhaa ya data, na uwajibikaji katika NLP ya huduma ya afya haijaendelezwa. Upungufu huu wa usimamizi hufanya kuwa vigumu kutumia suluhisho za AI katika mazingira nyeti ya matibabu (Birhane, 2021).

Kukabiliana na changamoto hizi inahitaji kupanua seti za data za matibabu kwa lugha za Kiafrika, kuboresha upatikanaji wa miundombinu ya kompyuta, na kuendeleza mifumo ya maadili na sera maalumu kwa muktadha wa huduma za afya na utofauti wa lugha barani.

## 5.4 Matokeo Muhimu na Maelekezo ya Utafiti wa Baadaye

Tathmini hii inasisitiza fursa na changamoto katika kutumia lugha nyingi za NLP katika huduma za afya barani Afrika. Matokeo muhimu ni pamoja na:

Miundo ya sasa ya NLP inaonyesha makosa makubwa ya tafsiri katika miktadha ya matibabu ya Afrika, ikihitaji uboreshaji maalum wa kikoa.

Upendeleo katika seti za data za mafunzo husababisha tofauti katika usahihi wa utambuzi na uaminifu wa tafsiri, jambo linalohitaji mfumo wa NLP unaotambua haki.

Changamoto za uwezo wa kufafanua matokeo huzuia utumiaji wa zana za afya zinazotegemea AI, na kuashiria hitaji la mbinu za ufasiri zilizobadilishwa kwa lugha na utamaduni.

Kupanua tathmini na maendeleo kwa lugha za Afrika ambazo hazijawakilishwa ipasavyo kama vile Fon, Krio, Wolof, na Tigrinya, zaidi ya Kiswahili na Yoruba, ili kuboresha ujumla na ujumuishaji wa mifumo ya NLP.

Utafiti wa baadaye unapaswa kuzingatia:

Upanuzi wa seti za data za kimatibabu za lugha ya Kiafrika ili kuboresha mafunzo ya NLP.

Kukuza mikakati ya kupunguza upendeleo inayoshughulikia tofauti za lugha katika mifano ya AI.

Kubuni mifumo ya uwazi ya AI iliyobadilishwa kiutamaduni ili kujenga imani katika maombi ya matibabu ya NLP.

Kwa kushughulikia changamoto hizi, NLP ina uwezo wa kuboresha kwa kiasi kikubwa upatikanaji wa huduma za afya na usawa katika jamii mbalimbali za lugha za Afrika.

## Marejeo

David Ifeoluwa Adelani, Jade Abbott, Graham Neubig, Daniel D'souza, Julia Kreutzer, Constantine Lignos, Chester Palen-Michel, Happy Buzaaba, Shruti Rijhwani, Sebastian Ruder, Stephen Mayhew, Israel Abebe Azime, Shamsuddeen Muhammad, Chris Chinenye Emezue, Joyce Nakatumba-Nabende, Perez Ogayo, Anuoluwapo Aremu, Catherine Gitau, Derguene Mbaye, and 42 others. 2021. Masakhaner: Named entity recognition for african languages. AfricaNLP Workshop at EACL 2021.

Ankur Bapna and Orhan Firat. 2022. Scaling large multilingual models: Tokenization challenges and data scarcity. arXiv preprint arXiv:2202.04017.

Abeba Birhane. 2021. Algorithmic injustice: A relational ethics approach. Patterns, 2(2):100205.

Rishi Bommasani, Drew A. Hudson, Ehsan Adeli, Russ Altman, Simran Arora, Sydney von Arx, Michael S. Bernstein, Jeannette Bohg, Antoine Bosselut, Emma Brunskill, Erik Brynjolfsson, Shyamal Buch, Dallas Card, Rodrigo Castellon, Niladri Chatterji, Annie Chen, Kathleen Creel, Jared Quincy Davis, Dora Demszky, and 96 others. 2021. On the opportunities and risks of foundation models. Center for Research on Foundation Models.

Marta R. et al. Costa-jussà. 2022. No language left behind: Scaling human-centered machine translation. Preprint, arXiv:2207.04672.

Chris C. Emezue and Bonaventure F. P. Dossou. 2020. Lanfrica: A participatory approach to documenting machine translation research on african languages. arXiv preprint, arXiv:2008.07302.

Isabel O. Gallegos, Ryan A. Rossi, Joe Barrow, Md Mehrab Tanjim, Sungchul Kim, Franck Dernoncourt, Tong Yu, Ruiyi Zhang, and Nesreen K. Ahmed. 2024. Bias and fairness in large language models: A survey. Computational Linguistics, 50(3):1097–1179.

Raphael Iyamu. 2024. Machine translation and nlp tools: Developing and refining language technologies for african languages. International Journal for Multidisciplinary Research (IJFMR). University of Florida.

Pratik Joshi, Sebastin Santy, Amar Budhiraja, Kalika Bali, and Monojit Choudhury. 2020. The state and fate of linguistic diversity and inclusion in the nlp world. In Proceedings of the 58th Annual Meeting of the Association for Computational Linguistics, pages 6282–6293, Online. Association for Computational Linguistics.

Talukdar Khanuja, Ruder. 2023. Evaluating the diversity, equity and inclusion of nlp technology: A case study for indian languages. Findings of the Association for Computational Linguistics: EACL.

Lee Lundberg. 2017. A unified approach to interpreting model predictions. In Proceedings of the 31st Conference on Neural Information Processing Systems.

Wilhelmina Nekoto, Vukosi Marivate, Tshinondiwa Matsila, Timi Fasubaa, and 1 others. 2020. Participatory research for low-resourced machine translation: A case study in african languages. In Findings of the Association for Computational Linguistics: EMNLP 2020.

Charles C. Onu, Innocent Udeogu, Eyenimi Ndiomu, Urbain Kengni, Doina Precup, and Guilherme M. Sant'Anna a. 2017. Ubenwa: Cry-based diagnosis of birth asphyxia. In Proceedings of the 31st Conference on Neural Information Processing Systems.

Iroro Fred Orife, Julia Kreutzer, Blessing Sibanda, Daniel Whitenack, Kathleen Siminyu, Laura Martinus, Jamiil Toure Ali, Jade Abbott, Vukosi Marivate, Salomon Kabongo, Musie Meressa, Espoir Murhabazi, Orevaoghene Ahia, Elan van Biljon, Arshath Ramkilowan, Adewale Akinfaderin, Alp Öktem, Wole Akin, Ghollah Kioko, and 6 others. 2020. Masakhane - machine translation for africa. In Proceedings of the International Conference on Learning Representations.

Translators without Borders. 2015. Words of relief – ebola crisis learning review.

World Health Organization. 2024. Who ethics and governance of artificial intelligence for health: Guidance on large multi-modal models.

## Nyongeza A. Muhtasari wa Utendaji wa Miundo ya MT na NER

Jedwali A1: Ulinganifu wa utendaji wa mifano ya MT na NER katika seti za data za huduma za afya barani Afrika.

p09-01.png

Jedwali A1: Ulinganifu wa utendaji wa mifano ya MT na NER katika seti za data za huduma za afya barani Afrika.
